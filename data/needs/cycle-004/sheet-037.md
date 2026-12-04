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

## Rakshasa's Secret
{2}{B} — Sorcery — common
Target opponent discards two cards. You mill two cards.

## Oculus Whelp
{3}{U} — Creature — Phyrexian Dragon — 3/2 — common
Flying
As long as you control a transformed permanent, this creature has "When this creature dies, draw a card."

## Winota, Joiner of Forces
{2}{R}{W} — Legendary Creature — Human Warrior — 4/4 — mythic
Whenever a non-Human creature you control attacks, look at the top six cards of your library. You may put a Human creature card from among them onto the battlefield tapped and attacking. It gains indestructible until end of turn. Put the rest of the cards on the bottom of your library in a random order.

## Chromescale Drake
{6}{U}{U}{U} — Creature — Drake — 3/4 — rare
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
Flying
When this creature enters, reveal the top three cards of your library. Put all artifact cards revealed this way into your hand and the rest into your graveyard.

## Vanquish the Weak
{2}{B} — Instant — common
Destroy target creature with power 3 or less.

## Well of Knowledge
{3} — Artifact — rare
{2}: Draw a card. Any player may activate this ability but only during their draw step.

## In Bolas's Clutches
{4}{U}{U} — Legendary Enchantment — Aura — uncommon
Enchant permanent
You control enchanted permanent.
Enchanted permanent is legendary.

## Sneaky Homunculus
{1}{U} — Creature — Homunculus Illusion — 1/1 — common
This creature can't block or be blocked by creatures with power 2 or greater.

## Shore Keeper
{U} — Creature — Trilobite — 0/3 — common
{7}{U}, {T}, Sacrifice this creature: Draw three cards.

## Hidden Spider
{G} — Enchantment — common
When an opponent casts a creature spell with flying, if this permanent is an enchantment, it becomes a 3/5 Spider creature with reach. (It can block creatures with flying.)

## Panglacial Shinobi
{2}{U} — Creature — Wurm Ninja — 1/3 — rare
Library ninjutsu {1}{U} ({1}{U}, Shuffle an unblocked attacker you control into its owner's library: Put this card onto the battlefield from your library tapped and attacking. Activate only while searching your library.)
Whenever Panglacial Shinobi deals combat damage to a player, draw a card.

## Origin of Spider-Man
{1}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Create a 2/1 green Spider creature token with reach.
II — Put a +1/+1 counter on target creature you control. It becomes a legendary Spider Hero in addition to its other types.
III — Target creature you control gains double strike until end of turn.

## Alseid of Life's Bounty
{W} — Enchantment Creature — Nymph — 1/1 — uncommon
Lifelink
{1}, Sacrifice this creature: Target creature or enchantment you control gains protection from the color of your choice until end of turn.

## Roost of Drakes
{U} — Enchantment — uncommon
Kicker {2}{U} (You may pay an additional {2}{U} as you cast this spell.)
When this enchantment enters, if it was kicked, create a 2/2 blue Drake creature token with flying.
Whenever you cast a kicked spell, create a 2/2 blue Drake creature token with flying.

## Thunderous Velocipede
{1}{G}{G} — Artifact — Vehicle — 5/5 — mythic
Trample
Each other Vehicle and creature you control enters with an additional +1/+1 counter on it if its mana value is 4 or less. Otherwise, it enters with three additional +1/+1 counters on it.
Crew 3

## Knight of Old Benalia
{3}{W}{W} — Creature — Human Knight — 3/3 — common
Suspend 5—{W} (Rather than cast this card from your hand, you may pay {W} and exile it with five time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)
When this creature enters, other creatures you control get +1/+1 until end of turn.

## Flying Octobot
{1}{U} — Artifact Creature — Robot Villain — 1/1 — uncommon
Flying
Whenever another Villain you control enters, put a +1/+1 counter on this creature. This ability triggers only once each turn.

## Soul Transfer
{1}{B}{B} — Sorcery — rare
Choose one. If you control an artifact and an enchantment as you cast this spell, you may choose both instead.
• Exile target creature or planeswalker.
• Return target creature or planeswalker card from your graveyard to your hand.

## Staff of Nin
{6} — Artifact — rare
At the beginning of your upkeep, draw a card.
{T}: This artifact deals 1 damage to any target.

## Sureshot Sower
{1}{G} — Creature — Human Archer — 3/1 — common
Reach
{3}{G}, Discard this card: Destroy target creature with flying.

## Skull of Orm
{3} — Artifact — rare
{5}, {T}: Return target enchantment card from your graveyard to your hand.

## Coalition Victory
{3}{W}{U}{B}{R}{G} — Sorcery — special
You win the game if you control a land of each basic land type and a creature of each color.

## Deadly Grub
{2}{B} — Creature — Insect — 3/1 — common
Vanishing 3 (This creature enters with three time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
When this creature dies, if it had no time counters on it, create a 6/1 green Insect creature token with shroud. (It can't be the target of spells or abilities.)

## Apple of Eden, Isu Relic
{4} — Legendary Artifact — mythic
{T}, Pay 4 life, Sacrifice Apple of Eden: Look at target opponent's hand and exile those cards face down. You may play those cards this turn, and mana of any type can be spent to cast them. Until end of turn, whenever you play a land or cast a spell this way, its owner draws a card. At the beginning of the next end step, return the exiled cards to their owner's hand. Activate only as a sorcery.

## Sacellum Archers
{2}{G} — Creature — Elf Archer — 2/3 — uncommon
{R}{W}, {T}: This creature deals 2 damage to target attacking or blocking creature.

## Jace's Scrutiny
{1}{U} — Instant — common
Target creature gets -4/-0 until end of turn.
Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Lich's Caress
{3}{B}{B} — Sorcery — common
Destroy target creature. You gain 3 life.

## Dakra Mystic
{U} — Creature — Merfolk Wizard — 1/1 — uncommon
{U}, {T}: Each player reveals the top card of their library. You may put the revealed cards into their owners' graveyards. If you don't, each player draws a card.

## Shepherd of the Clouds
{4}{W} — Creature — Pegasus — 4/3 — uncommon
Flying, vigilance
When this creature enters, return target permanent card with mana value 3 or less from your graveyard to your hand. Return that card to the battlefield instead if you control a Mount.

## Somberwald Alpha
{3}{G} — Creature — Wolf — 3/2 — uncommon
Whenever a creature you control becomes blocked, it gets +1/+1 until end of turn.
{1}{G}: Target creature you control gains trample until end of turn. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Prismari Pianist
{1}{R}{R} — Creature — Djinn Bard — 2/1 — rare
Whenever you cast an instant or sorcery spell, create a 1/1 blue and red Elemental creature token. If that spell's mana value is 5 or greater, create three of those tokens instead.

## Mental Journey
{4}{U}{U} — Instant — common
Draw three cards.
Basic landcycling {1}{U} ({1}{U}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Warden of the Woods
{4}{G}{G} — Creature — Treefolk — 5/7 — uncommon
Vigilance (Attacking doesn't cause this creature to tap.)
Whenever this creature becomes the target of a spell or ability an opponent controls, you may draw two cards.

## Dragonscale General
{3}{W} — Creature — Human Warrior — 2/3 — rare
At the beginning of your end step, bolster X, where X is the number of tapped creatures you control. (Choose a creature with the least toughness among creatures you control and put X +1/+1 counters on it.)

## Fable of Wolf and Owl
{3}{G/U}{G/U}{G/U} — Enchantment — rare
Whenever you cast a green spell, you may create a 2/2 green Wolf creature token.
Whenever you cast a blue spell, you may create a 1/1 blue Bird creature token with flying.

## Seer's Vision
{2}{U}{B} — Enchantment — uncommon
Your opponents play with their hands revealed.
Sacrifice this enchantment: Look at target player's hand and choose a card from it. That player discards that card. Activate only as a sorcery.

## Hedron Crawler
{2} — Artifact Creature — Construct — 0/1 — common
{T}: Add {C}. ({C} represents colorless mana.)

## Char-Rumbler
{2}{R}{R} — Creature — Elemental — -1/3 — uncommon
Double strike
{R}: This creature gets +1/+0 until end of turn.

## Cackling Flames
{3}{R} — Instant — common
Cackling Flames deals 3 damage to any target.
Hellbent — Cackling Flames deals 5 damage instead if you have no cards in hand.

## Minion's Return
{2}{B} — Enchantment — Aura — uncommon
Flash
Enchant creature
When enchanted creature dies, return that card to the battlefield under your control.

## Bog Initiate
{1}{B} — Creature — Human Wizard — 1/1 — common
{1}: Add {B}.

## Wipe Away
{1}{U}{U} — Instant — uncommon
Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
Return target permanent to its owner's hand.

## Brooding Saurian
{2}{G}{G} — Creature — Lizard — 4/4 — rare
At the beginning of each end step, each player gains control of all nontoken permanents they own.

## Gnarled Professor
{2}{G}{G} — Creature — Treefolk Druid — 5/4 — rare
Trample
When this creature enters, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

## Breath of Malfegor
{3}{B}{R} — Instant — common
Breath of Malfegor deals 5 damage to each opponent.

## Thunder of Unity
{R}{W}{B} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — You draw two cards and you lose 2 life.
II, III — Whenever a creature you control enters this turn, each opponent loses 1 life and you gain 1 life.

## Yomiji, Who Bars the Way
{5}{W}{W} — Legendary Creature — Spirit — 4/4 — rare
Whenever a legendary permanent other than Yomiji is put into a graveyard from the battlefield, return that card to its owner's hand.

## Reckless Scholar
{2}{U} — Creature — Human Wizard — 2/1 — common
{T}: Target player draws a card, then discards a card.

## Electric Eel
{U} — Creature — Fish — 1/1 — uncommon
When this creature enters, it deals 1 damage to you.
{R}{R}: This creature gets +2/+0 until end of turn and deals 1 damage to you.

## Giant's Grasp
{2}{U}{U} — Enchantment — Aura — uncommon
Enchant Giant you control
When this Aura enters, gain control of target nonland permanent for as long as this Aura remains on the battlefield.

## Tragic Trajectory
{B} — Sorcery — uncommon
Target creature gets -2/-2 until end of turn.
Void — That creature gets -10/-10 until end of turn instead if a nonland permanent left the battlefield this turn or a spell was warped this turn.

## Sentinel of Lost Lore
{1}{G}{G} — Creature — Elf Knight — 3/4 — rare
When this creature enters, choose one or more —
• Return target card you own in exile that has an Adventure to your hand.
• Put target card you don't own in exile that has an Adventure on the bottom of its owner's library.
• Exile target player's graveyard.

## Vindictive Mob
{4}{B}{B} — Creature — Human Berserker — 5/5 — uncommon
When this creature enters, sacrifice a creature.
This creature can't be blocked by Saprolings.

## Tomik, Orzhov Lawmage
{1}{W} — Legendary Creature — Human Advisor — 2/1 — uncommon
Flying
Planeswalkers you control have "No more than one creature can attack this planeswalker each combat."
{T}: Target creature with a +1/+1 counter on it gains flying until end of turn.

## Rimefire Torque
{1}{U} — Artifact — rare
As this artifact enters, choose a creature type.
Whenever a permanent you control of the chosen type enters, put a charge counter on this artifact.
{T}, Remove three charge counters from this artifact: When you next cast an instant or sorcery spell this turn, copy it. You may choose new targets for the copy.

## Wind Zendikon
{U} — Enchantment — Aura — common
Enchant land
Enchanted land is a 2/2 blue Elemental creature with flying. It's still a land.
When enchanted land dies, return that card to its owner's hand.

## Terror
{1}{B} — Instant — common
Destroy target nonartifact, nonblack creature. It can't be regenerated.

## Endless Atlas
{2} — Artifact — rare
{2}, {T}: Draw a card. Activate only if you control three or more lands with the same name.

## Bringer of the Red Dawn
{7}{R}{R} — Creature — Bringer — 5/5 — rare
You may pay {W}{U}{B}{R}{G} rather than pay this spell's mana cost.
Trample
At the beginning of your upkeep, you may untap target creature and gain control of it until end of turn. That creature gains haste until end of turn.

## Clutch of the Undercity
{1}{U}{U}{B} — Instant — uncommon
Return target permanent to its owner's hand. Its controller loses 3 life.
Transmute {1}{U}{B} ({1}{U}{B}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

## Guardian Shield-Bearer
{1}{G} — Creature — Human Soldier — 2/1 — common
Megamorph {3}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
When this creature is turned face up, put a +1/+1 counter on another target creature you control.

## Gothmog, Morgul Lieutenant
{3}{B} — Legendary Creature — Human Soldier — 3/3 — uncommon
When Gothmog enters, amass Orcs 1. (Put a +1/+1 counter on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)
Creature tokens you control have deathtouch.

## Along the Crooked Way
{2}{B} — Enchantment — rare
When this enchantment enters, return target creature card from your graveyard to your hand.
Whenever a creature card leaves your graveyard, amass Goblins 1.
{1}{B}: Goblins and Orcs you control gain menace until end of turn.

## Sanctum of Shattered Heights
{2}{R} — Legendary Enchantment — Shrine — uncommon
{1}, Discard a land card or Shrine card: Sanctum of Shattered Heights deals X damage to target creature or planeswalker, where X is the number of Shrines you control.

## Tower of Murmurs
{4} — Artifact — rare
{8}, {T}: Target player mills eight cards.

## Pyrotechnic Performer
{1}{R} — Creature — Lizard Assassin — 3/2 — rare
Disguise {R} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
Whenever this creature or another creature you control is turned face up, that creature deals damage equal to its power to each opponent.

## Disciple of Bolas
{3}{B} — Creature — Human Wizard — 2/1 — rare
When this creature enters, sacrifice another creature. You gain X life and draw X cards, where X is that creature's power.

## Ghyrson Starn, Kelermorph
{1}{U}{R} — Legendary Creature — Tyranid Human — 3/2 — rare
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
Three Autostubs — Whenever another source you control deals exactly 1 damage to a permanent or player, Ghyrson Starn deals 2 damage to that permanent or player.

## Sanitarium Skeleton
{B} — Creature — Skeleton — 1/2 — common
{2}{B}: Return this card from your graveyard to your hand.

## Pull from Tomorrow
{X}{U}{U} — Instant — rare
Draw X cards, then discard a card.

## Somberwald Vigilante
{R} — Creature — Human Warrior — 1/1 — common
Whenever this creature becomes blocked by a creature, this creature deals 1 damage to that creature.

## Beluna Grandsquall // Seek Thrills
{G}{U}{R} // {2}{G}{U}{R} — Legendary Creature — Giant Noble // Instant — Adventure — 4/4 — mythic
Trample
Permanent spells you cast that have an Adventure cost {1} less to cast. // Mill seven cards. Then put all cards that have an Adventure from among the milled cards into your hand.

## Lambholt Pacifist // Lambholt Butcher
{1}{G} — Creature — Human Shaman Werewolf // Creature — Werewolf — 3/3 — uncommon
This creature can't attack unless you control a creature with power 4 or greater.
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Elven Bow
{G} — Artifact — Equipment — uncommon
When this Equipment enters, you may pay {2}. If you do, create a 1/1 green Elf Warrior creature token, then attach this Equipment to it.
Equipped creature gets +1/+2 and has reach.
Equip {3}

## Integrity // Intervention
{R/W} // {2}{R}{W} — Instant // Instant — uncommon
Target creature gets +2/+2 until end of turn. // Intervention deals 3 damage to any target and you gain 3 life.

## Cryptbreaker
{B} — Creature — Zombie — 1/1 — rare
{1}{B}, {T}, Discard a card: Create a 2/2 black Zombie creature token.
Tap three untapped Zombies you control: You draw a card and lose 1 life.

## Nature's Lore
{1}{G} — Sorcery — uncommon
Search your library for a Forest card, put that card onto the battlefield, then shuffle.

## Tethmos High Priest
{2}{W} — Creature — Cat Cleric — 2/3 — common
Heroic — Whenever you cast a spell that targets this creature, return target creature card with mana value 2 or less from your graveyard to the battlefield.

## Channeled Force
{2}{U}{R} — Instant — uncommon
As an additional cost to cast this spell, discard X cards.
Target player draws X cards. Channeled Force deals X damage to up to one target creature or planeswalker.

## Precinct Captain
{W}{W} — Creature — Human Soldier — 2/2 — rare
First strike
Whenever this creature deals combat damage to a player, create a 1/1 white Soldier creature token.

## Descendants' Fury
{3}{R} — Enchantment — rare
Whenever one or more creatures you control deal combat damage to a player, you may sacrifice one of them. If you do, reveal cards from the top of your library until you reveal a creature card that shares a creature type with the sacrificed creature. Put that card onto the battlefield and the rest on the bottom of your library in a random order.

## Sokka, Bold Boomeranger
{U}{R} — Legendary Creature — Human Warrior Ally — 1/1 — rare
When Sokka enters, discard up to two cards, then draw that many cards.
Whenever you cast an artifact or Lesson spell, put a +1/+1 counter on Sokka.

## Durkwood Tracker
{4}{G} — Creature — Giant — 4/3 — uncommon
{1}{G}, {T}: If this creature is on the battlefield, it deals damage equal to its power to target attacking creature. That creature deals damage equal to its power to this creature.

## Light 'Em Up
{1}{R} — Sorcery — common
Casualty 2 (As you cast this spell, you may sacrifice a creature with power 2 or greater. When you do, copy this spell and you may choose a new target for the copy.)
Light 'Em Up deals 2 damage to target creature or planeswalker.

## Universal Surveillance
{X}{U}{U}{U} — Sorcery — rare
Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
Draw X cards.

## Guardian of Ghirapur
{2}{W} — Creature — Angel — 3/3 — rare
Flying
When this creature enters, exile up to one other target creature or artifact you control. Return it to the battlefield under its owner's control at the beginning of the next end step.

## Ever After
{4}{B}{B} — Sorcery — rare
Return up to two target creature cards from your graveyard to the battlefield. Each of those creatures is a black Zombie in addition to its other colors and types. Put Ever After on the bottom of its owner's library.

## Blisterstick Shaman
{2}{R} — Creature — Goblin Shaman — 2/1 — common
When this creature enters, it deals 1 damage to any target.

## Sarcophagus, Ship of the Dead
{2}{R} — Legendary Artifact — Spacecraft — 4/4 — uncommon
Other creatures you control get +1/+0.
Whenever a creature dies, if Sarcophagus isn't a creature, put a charge counter on it.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 10+.)
10+ | Flying

## Valor
{3}{W} — Creature — Incarnation — 2/2 — special
First strike
As long as this card is in your graveyard and you control a Plains, creatures you control have first strike.

## Oblivion Sower
{6} — Creature — Eldrazi — 5/8 — mythic
When you cast this spell, target opponent exiles the top four cards of their library, then you may put any number of land cards that player owns from exile onto the battlefield under your control.

## Forge Boss
{2}{B}{R} — Creature — Human Warrior — 3/4 — uncommon
Whenever you sacrifice one or more other creatures, this creature deals 2 damage to each opponent. This ability triggers only once each turn.

## Ooze Spill
{1}{U}{U} — Instant — uncommon
Counter target spell. Create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")

## Psionic Entity
{4}{U} — Creature — Illusion — 2/2 — rare
{T}: This creature deals 2 damage to any target and 3 damage to itself.

## Straw Golem
{1} — Artifact Creature — Golem — 2/3 — uncommon
When an opponent casts a creature spell, sacrifice this creature.

## Wirewood Hivemaster
{1}{G} — Creature — Elf — 1/1 — uncommon
Whenever another nontoken Elf enters, you may create a 1/1 green Insect creature token.

## Stalactite Dagger
{2} — Artifact — Equipment — common
When this Equipment enters, create a 1/1 colorless Shapeshifter creature token with changeling. (It's every creature type.)
Equipped creature gets +1/+1 and is all creature types.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Invigorate
{2}{G} — Instant — uncommon
If you control a Forest, rather than pay this spell's mana cost, you may have an opponent gain 3 life.
Target creature gets +4/+4 until end of turn.

## Orzhov Guildmage
{W/B}{W/B} — Creature — Human Wizard — 2/2 — uncommon
{2}{W}: Target player gains 1 life.
{2}{B}: Each player loses 1 life.

## Cave-In
{3}{R}{R} — Sorcery — rare
You may exile a red card from your hand rather than pay this spell's mana cost.
Cave-In deals 2 damage to each creature and each player.

## Pick the Brain
{2}{B} — Sorcery — uncommon
Target opponent reveals their hand. You choose a nonland card from it and exile that card.
Delirium — If there are four or more card types among cards in your graveyard, search that player's graveyard, hand, and library for any number of cards with the same name as the exiled card, exile those cards, then that player shuffles.

## Impetuous Protege
{2}{R} — Creature — Human Warrior — 0/4 — uncommon
Partner with Proud Mentor (When this creature enters, target player may put Proud Mentor into their hand from their library, then shuffle.)
Whenever this creature attacks, it gets +X/+0 until end of turn, where X is the greatest power among tapped creatures your opponents control.

## Nowhere to Run
{1}{B} — Enchantment — uncommon
Flash
When this enchantment enters, target creature an opponent controls gets -3/-3 until end of turn.
Creatures your opponents control can be the targets of spells and abilities as though they didn't have hexproof. Ward abilities of those creatures don't trigger.

## Rowan's Grim Search
{2}{B} — Instant — common
Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
If this spell was bargained, look at the top four cards of your library, then put up to two of them back on top of your library in any order and the rest into your graveyard.
You draw two cards and you lose 2 life.

## Saddle of the Cavalier
{2}{G} — Artifact — Equipment — uncommon
Equipped creature gets +3/+3 and can't be blocked by creatures with power 3 or less.
Equip {3}

## Tah-Crop Elite
{3}{W} — Creature — Bird Warrior — 2/2 — common
Flying
You may exert this creature as it attacks. When you do, creatures you control get +1/+1 until end of turn. (An exerted creature won't untap during your next untap step.)

## Tireless Tribe
{W} — Creature — Human Nomad — 1/1 — common
Discard a card: This creature gets +0/+4 until end of turn.

## Erithizon
{2}{G}{G} — Creature — Beast — 4/4 — rare
Whenever this creature attacks, put a +1/+1 counter on target creature of defending player's choice.

## Esper Sentinel
{W} — Artifact Creature — Human Soldier — 1/1 — rare
Whenever an opponent casts their first noncreature spell each turn, draw a card unless that player pays {X}, where X is this creature's power.

## Adaptive Omnitool
{2} — Artifact — Equipment — rare
Equipped creature gets +1/+1 for each artifact you control.
Whenever equipped creature attacks, look at the top six cards of your library. You may reveal an artifact card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
Equip {3}

## Cavern-Hoard Dragon
{7}{R}{R} — Creature — Dragon — 6/6 — rare
This spell costs {X} less to cast, where X is the greatest number of artifacts an opponent controls.
Flying, trample, haste
Whenever this creature deals combat damage to a player, you create a Treasure token for each artifact that player controls.

## Lunk Errant
{5}{R} — Creature — Giant Warrior — 4/4 — common
Whenever this creature attacks alone, it gets +1/+1 and gains trample until end of turn.

## Season of Weaving
{4}{U}{U} — Sorcery — mythic
Choose up to five {P} worth of modes. You may choose the same mode more than once.
{P} — Draw a card.
{P}{P} — Choose an artifact or creature you control. Create a token that's a copy of it.
{P}{P}{P} — Return each nonland, nontoken permanent to its owner's hand.

## Smashing Success
{3}{R} — Instant — common
Destroy target artifact or land. If an artifact is destroyed this way, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Norwood Warrior
{2}{G} — Creature — Elf Warrior — 2/2 — common
Whenever this creature becomes blocked, it gets +1/+1 until end of turn.

## Urza's Command
{2}{U}{U} — Instant — rare
Choose two —
• Creatures you don't control get -2/-0 until end of turn.
• Create a tapped Powerstone token.
• Create a tapped 0/0 colorless Construct artifact creature token with "This token gets +1/+1 for each artifact you control."
• Scry 1, then draw a card.

## Diviner's Lockbox
{4} — Artifact — uncommon
{1}, {T}: Choose a card name, then reveal the top card of your library. If that card has the chosen name, sacrifice this artifact and draw three cards. Activate only as a sorcery.

## Boughside Wanderers
{4}{G}{G} — Creature — Elf Scout — 4/4 — common
When this creature enters, look at the top four cards of your library. You may reveal a permanent card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.

## The Cruelty of Gix
{3}{B}{B} — Enchantment — Saga — rare
Read ahead (Choose a chapter and start with that many lore counters. Add one after your draw step. Skipped chapters don't trigger. Sacrifice after III.)
I — Target opponent reveals their hand. You choose a creature or planeswalker card from it. That player discards that card.
II — Search your library for a card, put that card into your hand, then shuffle. You lose 3 life.
III — Put target creature card from a graveyard onto the battlefield under your control.

## Elbrus, the Binding Blade // Withengar Unbound
{7} — Legendary Artifact — Equipment // Legendary Creature — Demon — mythic
Equipped creature gets +1/+0.
When equipped creature deals combat damage to a player, unattach Elbrus, then transform it.
Equip {1} // Flying, intimidate, trample (A creature with intimidate can't be blocked except by artifact creatures and/or creatures that share a color with it.)
Whenever a player loses the game, put thirteen +1/+1 counters on Withengar Unbound.

## Lt. Arex, Ever-Adapting
{5}{G}{U} — Legendary Creature — Edosian Officer — */* — rare
Trample
Strange new worlds — Lt. Arex's power and toughness are each equal to the number of differently named lands you control.
When Lt. Arex enters, draw three cards. You may put up to three land cards from your hand onto the battlefield tapped.

## Walking Dream
{3}{U} — Creature — Illusion — 3/3 — uncommon
This creature can't be blocked.
This creature doesn't untap during your untap step if an opponent controls two or more creatures.

## Elixir of Immortality
{1} — Artifact — uncommon
{2}, {T}: You gain 5 life. Shuffle this artifact and your graveyard into their owner's library.

## Ignite Disorder
{1}{R} — Instant — uncommon
Ignite Disorder deals 3 damage divided as you choose among one, two, or three target white and/or blue creatures.

## Piper of the Swarm
{1}{B} — Creature — Human Warlock — 1/3 — rare
Rats you control have menace.
{1}{B}, {T}: Create a 1/1 black Rat creature token.
{2}{B}{B}, {T}, Sacrifice three Rats: Gain control of target creature.

## Gift of the Viper
{G} — Instant — common
Put a +1/+1 counter, a reach counter, and a deathtouch counter on target creature. Untap it.

## Beacon of Creation
{3}{G} — Sorcery — rare
Create a 1/1 green Insect creature token for each Forest you control. Shuffle Beacon of Creation into its owner's library.

## Vivien of the Arkbow
{4}{G}{G} — Legendary Planeswalker — Vivien — mythic
+2: Put two +1/+1 counters on up to one target creature.
−3: Target creature you control deals damage equal to its power to target creature you don't control.
−9: Creatures you control get +4/+4 and gain trample until end of turn.

## Settle Beyond Reality
{4}{W} — Sorcery — common
Choose one or both —
• Exile target creature you don't control.
• Exile target creature you control, then return it to the battlefield under its owner's control.

## Benefaction of Rhonas
{2}{G} — Sorcery — common
Reveal the top five cards of your library. You may put a creature card and/or an enchantment card from among them into your hand. Put the rest into your graveyard.

## Nexus of Becoming
{6} — Artifact — mythic
At the beginning of combat on your turn, draw a card. Then you may exile an artifact or creature card from your hand. If you do, create a token that's a copy of the exiled card, except it's a 3/3 Golem artifact creature in addition to its other types.

## Misleading Motes
{3}{U} — Instant — common
Target creature's owner puts it on their choice of the top or bottom of their library.

## Mer-Ek Nightblade
{3}{B} — Creature — Orc Assassin — 2/3 — uncommon
Outlast {B} ({B}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
Each creature you control with a +1/+1 counter on it has deathtouch.

## Speaker of the Heavens
{W} — Creature — Human Cleric — 1/1 — rare
Vigilance, lifelink (Attacking doesn't cause this creature to tap. Damage dealt by this creature also causes you to gain that much life.)
{T}: Create a 4/4 white Angel creature token with flying. Activate only if you have at least 7 life more than your starting life total and only as a sorcery.

## Relentless Advance
{3}{U} — Sorcery — common
Amass Zombies 3. (Put three +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

## Mishra's Domination
{1}{R} — Enchantment — Aura — common
Enchant creature
As long as you control enchanted creature, it gets +2/+2. Otherwise, it can't block.

## Wasteful Harvest
{2}{G} — Instant — common
Mill five cards. You may put a permanent card from among the cards milled this way into your hand. (To mill a card, put the top card of your library into your graveyard.)

## Angelic Captain
{3}{R}{W} — Creature — Angel Ally — 4/3 — rare
Flying
Whenever this creature attacks, it gets +1/+1 until end of turn for each other attacking Ally.

## Withering Torment
{2}{B} — Instant — uncommon
Destroy target creature or enchantment. You lose 2 life.

## Stream of Thought
{U} — Sorcery — common
Target player mills four cards. You shuffle up to four cards from your graveyard into your library.
Replicate {2}{U}{U} (When you cast this spell, copy it for each time you paid its replicate cost. You may choose new targets for the copies.)

## Glimpse the Unthinkable
{U}{B} — Sorcery — rare
Target player mills ten cards.

## Peel from Reality
{1}{U} — Instant — common
Return target creature you control and target creature you don't control to their owners' hands.

## Nightbird's Clutches
{1}{R} — Sorcery — common
Up to two target creatures can't block this turn.
Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Compelled Duel
{1}{G} — Sorcery — common
Target creature gets +3/+3 until end of turn and must be blocked this turn if able.

## Mistform Stalker
{1}{U} — Creature — Illusion — 1/1 — uncommon
{1}: This creature becomes the creature type of your choice until end of turn.
{2}{U}{U}: This creature gets +2/+2 and gains flying until end of turn.

## Unchecked Growth
{2}{G} — Instant — Arcane — uncommon
Target creature gets +4/+4 until end of turn. If it's a Spirit, it gains trample until end of turn.

## Goblinslide
{2}{R} — Enchantment — uncommon
Whenever you cast a noncreature spell, you may pay {1}. If you do, create a 1/1 red Goblin creature token with haste.

## Cecil, Dark Knight // Cecil, Redeemed Paladin
{B} — Legendary Creature — Human Knight // Legendary Creature — Human Knight — 2/3 — rare
Deathtouch
Darkness — Whenever Cecil deals damage, you lose that much life. Then if your life total is less than or equal to half your starting life total, untap Cecil and transform it. // Lifelink
Protect — Whenever Cecil attacks, other attacking creatures gain indestructible until end of turn.

## Rune of Protection: Artifacts
{1}{W} — Enchantment — uncommon
{W}: The next time an artifact source of your choice would deal damage to you this turn, prevent that damage.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Scrapbasket
{4} — Artifact Creature — Scarecrow — 3/2 — common
{1}: This creature becomes all colors until end of turn.

## Dauthi Ghoul
{1}{B} — Creature — Dauthi Zombie — 1/1 — uncommon
Shadow (This creature can block or be blocked by only creatures with shadow.)
Whenever a creature with shadow dies, put a +1/+1 counter on this creature.

## Nightshade Assassin
{2}{B}{B} — Creature — Human Assassin — 2/1 — uncommon
First strike
When this creature enters, you may reveal X black cards in your hand. If you do, target creature gets -X/-X until end of turn.
Madness {1}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Acquire
{3}{U}{U} — Sorcery — rare
Search target opponent's library for an artifact card and put that card onto the battlefield under your control. Then that player shuffles.

## Eivor, Wolf-Kissed
{3}{R}{G}{W} — Legendary Creature — Human Assassin Warrior — 7/6 — mythic
Trample, haste
Whenever Eivor deals combat damage to a player, you mill that many cards. You may put a Saga card and/or a land card from among them onto the battlefield.

## Wretched Camel
{1}{B} — Creature — Zombie Camel — 2/1 — common
When this creature dies, if you control a Desert or there is a Desert card in your graveyard, target player discards a card.

## Pulse Tracker
{B} — Creature — Vampire Rogue — 1/1 — common
Whenever this creature attacks, each opponent loses 1 life.

## Maw of the Obzedat
{3}{W}{B} — Creature — Thrull — 3/3 — uncommon
Sacrifice a creature: Creatures you control get +1/+1 until end of turn.

## Flash of Insight
{X}{1}{U} — Instant — uncommon
Look at the top X cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.
Flashback—{1}{U}, Exile X blue cards from your graveyard. (You may cast this card from your graveyard for its flashback cost, then exile it. You can't exile Flash of Insight to pay for its own flashback cost.)

## Inner Fire
{3}{R} — Sorcery — common
Add {R} for each card in your hand.

## Concentrate
{2}{U}{U} — Sorcery — uncommon
Draw three cards.

## Radiate
{3}{R}{R} — Instant — rare
Choose target instant or sorcery spell that targets only a single permanent or player. Copy that spell for each other permanent or player the spell could target. Each copy targets a different one of those permanents and players.

## Chemister's Insight
{3}{U} — Instant — uncommon
Draw two cards.
Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

## Remand
{1}{U} — Instant — uncommon
Counter target spell. If that spell is countered this way, put it into its owner's hand instead of into that player's graveyard.
Draw a card.

## Spitting Slug
{1}{G}{G} — Creature — Slug — 2/4 — special
Whenever this creature blocks or becomes blocked, you may pay {1}{G}. If you do, this creature gains first strike until end of turn. Otherwise, each creature blocking or blocked by this creature gains first strike until end of turn.

## Parallax Tide
{2}{U}{U} — Enchantment — rare
Fading 5 (This enchantment enters with five fade counters on it. At the beginning of your upkeep, remove a fade counter from it. If you can't, sacrifice it.)
Remove a fade counter from this enchantment: Exile target land.
When this enchantment leaves the battlefield, each player returns to the battlefield all cards they own exiled with it.

## Crackleburr
{1}{U/R}{U/R} — Creature — Elemental — 2/2 — rare
{U/R}{U/R}, {T}, Tap two untapped red creatures you control: This creature deals 3 damage to any target.
{U/R}{U/R}, {Q}, Untap two tapped blue creatures you control: Return target creature to its owner's hand. ({Q} is the untap symbol.)

## Gorilla Shaman
{R} — Creature — Ape Shaman — 1/1 — uncommon
{X}{X}{1}: Destroy target noncreature artifact with mana value X.

## Gravestorm
{B}{B}{B} — Enchantment — rare
At the beginning of your upkeep, target opponent may exile a card from their graveyard. If that player doesn't, you may draw a card.

## Cloudbound Moogle
{3}{W}{W} — Creature — Moogle — 2/3 — common
Flying
When this creature enters, put a +1/+1 counter on target creature.
Plainscycling {2} ({2}, Discard this card: Search your library for a Plains card, reveal it, put it into your hand, then shuffle.)

## Skullwinder
{2}{G} — Creature — Snake — 1/3 — uncommon
Deathtouch
When this creature enters, return target card from your graveyard to your hand, then choose an opponent. That player returns a card from their graveyard to their hand.

## Wanted Scoundrels
{1}{B} — Creature — Human Pirate — 4/3 — uncommon
When this creature dies, target opponent creates two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

## Oracle of Nectars
{2}{G/W} — Creature — Elf Cleric — 2/2 — rare
{X}, {T}: You gain X life.

## Interpret the Signs
{5}{U} — Sorcery — uncommon
Scry 3, then reveal the top card of your library. Draw cards equal to that card's mana value. (To scry 3, look at the top three cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Nyxbloom Ancient
{4}{G}{G}{G} — Enchantment Creature — Elemental — 5/5 — mythic
Trample
If you tap a permanent for mana, it produces three times as much of that mana instead.

## Rabid Gnaw
{1}{R} — Instant — uncommon
Target creature you control gets +1/+0 until end of turn. Then it deals damage equal to its power to target creature you don't control.

## Conservator
{4} — Artifact — uncommon
{3}, {T}: Prevent the next 2 damage that would be dealt to you this turn.

## Exalted Flamer of Tzeentch
{2}{U}{R} — Creature — Demon — 2/4 — rare
Sorcerous Inspiration — At the beginning of your upkeep, return an instant or sorcery card at random from your graveyard to your hand.
Fire of Tzeentch — Whenever you cast an instant or sorcery spell, this creature deals 1 damage to each opponent.

## Anti-Venom, Horrifying Healer
{W}{W}{W}{W}{W} — Legendary Creature — Symbiote Hero — 5/5 — mythic
When Anti-Venom enters, if he was cast, return target creature card from your graveyard to the battlefield.
If damage would be dealt to Anti-Venom, prevent that damage and put that many +1/+1 counters on him.

## Legion Angel
{2}{W}{W} — Creature — Angel Warrior — 4/3 — rare
Flying
When this creature enters, you may reveal a card you own named Legion Angel from outside the game and put it into your hand.

## Kinsbaile Cavalier
{3}{W} — Creature — Kithkin Knight — 2/2 — rare
Knight creatures you control have double strike.

## Woodlurker Mimic
{1}{B/G} — Creature — Shapeshifter — 2/1 — common
Whenever you cast a spell that's both black and green, this creature has base power and toughness 4/5 until end of turn and gains wither until end of turn. (It deals damage to creatures in the form of -1/-1 counters.)

## Svella, Ice Shaper
{1}{R}{G} — Legendary Snow Creature — Troll Warrior — 2/4 — uncommon
{3}, {T}: Create a colorless snow artifact token named Icy Manalith with "{T}: Add one mana of any color."
{6}{R}{G}, {T}: Look at the top four cards of your library. You may cast a spell from among them without paying its mana cost. Put the rest on the bottom of your library in a random order.

## Noxious Hatchling
{3}{B/G} — Creature — Elemental — 6/6 — uncommon
This creature enters with four -1/-1 counters on it.
Wither (This deals damage to creatures in the form of -1/-1 counters.)
Whenever you cast a black spell, remove a -1/-1 counter from this creature.
Whenever you cast a green spell, remove a -1/-1 counter from this creature.

## Arcum's Whistle
{3} — Artifact — uncommon
{3}, {T}: Choose target non-Wall creature the active player has controlled continuously since the beginning of the turn. That player may pay {X}, where X is that creature's mana value. If they don't pay, the creature attacks this turn if able, and at the beginning of the next end step, destroy it if it didn't attack this turn. Activate only before attackers are declared.

## Takenuma, Abandoned Mire
(no cost) — Legendary Land — rare
{T}: Add {B}.
Channel — {3}{B}, Discard this card: Mill three cards, then return a creature or planeswalker card from your graveyard to your hand. This ability costs {1} less to activate for each legendary creature you control.

## World War Hulk
{3}{G}{G} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — The next red or green creature spell you cast this turn can be cast without paying its mana cost.
II — Put three +1/+1 counters on target creature you control.
III — Choose target creature you control. Until end of turn, double its power and toughness and it gains trample.

## Master Pakku
{1}{U} — Legendary Creature — Human Advisor Ally — 1/3 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever Master Pakku becomes tapped, target player mills X cards, where X is the number of Lesson cards in your graveyard. (They put the top X cards of their library into their graveyard.)

## Bag of Devouring
{B} — Artifact — rare
Whenever you sacrifice another nontoken artifact or creature, exile it.
{2}, {T}, Sacrifice another artifact or creature: Draw a card.
{3}, {T}, Sacrifice this artifact: Roll a d10. Return up to X cards from among cards exiled with this artifact to their owners' hands, where X is the result.

## Vastwood Animist
{2}{G} — Creature — Elf Shaman Ally — 1/1 — uncommon
{T}: Target land you control becomes an X/X Elemental creature until end of turn, where X is the number of Allies you control. It's still a land.

## Imp's Mischief
{1}{B} — Instant — rare
Change the target of target spell with a single target. You lose life equal to that spell's mana value.

## The Swarmweaver
{2}{B}{G} — Legendary Artifact Creature — Scarecrow — 2/3 — rare
When The Swarmweaver enters, create two 1/1 black and green Insect creature tokens with flying.
Delirium — As long as there are four or more card types among cards in your graveyard, Insects and Spiders you control get +1/+1 and have deathtouch.

## Conspiracy Theorist
{1}{R} — Creature — Human Shaman — 2/2 — rare
Whenever this creature attacks, you may pay {1} and discard a card. If you do, draw a card.
Whenever you discard one or more nonland cards, you may exile one of them from your graveyard. If you do, you may cast it this turn.

## Afterburner Expert
{2}{G} — Creature — Goblin Artificer — 4/2 — rare
Exhaust — {2}{G}{G}: Put two +1/+1 counters on this creature. (Activate each exhaust ability only once.)
Whenever you activate an exhaust ability, return this card from your graveyard to the battlefield.

## The Guardian of Forever
{3} — Legendary Artifact Creature — Construct — 0/6 — rare
Defender
{4}, Sacrifice another nontoken creature: Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Sinkhole Surveyor
{1}{B} — Creature — Bird Scout — 1/3 — rare
Flying
Whenever this creature attacks, you lose 1 life and this creature endures 1. (Put a +1/+1 counter on it or create a 1/1 white Spirit creature token.)

## Deathbringer Liege
{2}{W/B}{W/B}{W/B} — Creature — Horror — 3/4 — rare
Other white creatures you control get +1/+1.
Other black creatures you control get +1/+1.
Whenever you cast a white spell, you may tap target creature.
Whenever you cast a black spell, you may destroy target creature if it's tapped.

## Splashy Spellcaster
{3}{U} — Creature — Elemental Wizard — 2/4 — uncommon
Whenever you cast an instant or sorcery spell, create a Sorcerer Role token attached to up to one other target creature you control. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1 and has "Whenever this creature attacks, scry 1.")

## Shredder, Shadow Master
{3}{B}{B} — Legendary Creature — Human Ninja — 5/5 — rare
Whenever Shredder attacks a player, for each other opponent, create a token that's a copy of Shredder tapped and attacking that player, except it isn't legendary. Sacrifice those tokens at end of combat.
Whenever Shredder deals combat damage to a player, that player loses half their life, rounded up.

## Mantle of the Ancients
{3}{W}{W} — Enchantment — Aura — rare
Enchant creature you control
When this Aura enters, return any number of target Aura and/or Equipment cards from your graveyard to the battlefield attached to enchanted creature.
Enchanted creature gets +1/+1 for each Aura and Equipment attached to it.

## Jace's Sanctum
{3}{U} — Enchantment — rare
Instant and sorcery spells you cast cost {1} less to cast.
Whenever you cast an instant or sorcery spell, scry 1.

## Veteran Ice Climber
{1}{U} — Creature — Human Scout — 1/3 — uncommon
Vigilance
This creature can't be blocked.
Whenever this creature attacks, up to one target player mills cards equal to this creature's power. (They put that many cards from the top of their library into their graveyard.)

## Synthesis Pod
{3}{U/P} — Artifact — rare
({U/P} can be paid with either {U} or 2 life.)
{1}{U/P}, {T}, Exile a spell you control: Target opponent reveals cards from the top of their library until they reveal a card with mana value equal to 1 plus the exiled spell's mana value. Exile that card, then that player shuffles. You may cast that exiled card without paying its mana cost.

## Graviton, Fundamental Force
{2}{U} — Legendary Creature — Human Villain — 3/3 — uncommon
Whenever you draw your second card each turn, choose one —
• Target creature gains flying until end of turn. (It can't be blocked except by creatures with flying or reach.)
• Tap target creature.

## Zephid's Embrace
{2}{U}{U} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2 and has flying and shroud. (It can't be the target of spells or abilities.)

## Downsize
{U} — Instant — common
Target creature you don't control gets -4/-0 until end of turn.
Overload {2}{U} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Sword of Wealth and Power
{3} — Artifact — Equipment — mythic
Equipped creature gets +2/+2 and has protection from instants and from sorceries.
Whenever equipped creature deals combat damage to a player, create a Treasure token. When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.
Equip {2}

## Revelsong Horn
{2} — Artifact — uncommon
{1}, {T}, Tap an untapped creature you control: Target creature gets +1/+1 until end of turn.

## Flowstone Strike
{1}{R} — Instant — common
Target creature gets +1/-1 and gains haste until end of turn.

## Oddric, Lunar Marquis
{2}{B} — Legendary Creature — Human Soldier — 3/3 — rare
At the beginning of each combat, creatures you control gain banding until end of turn if a creature you control has banding. The same is true for changeling, devoid, fear, flanking, horsemanship, ingest, intimidate, landwalk, shroud, tantrum, wither, and the activated ability "Sacrifice this creature: Add {C}."

## Defabricate
{1}{U} — Instant — uncommon
Choose one —
• Counter target artifact or enchantment spell. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.
• Counter target activated or triggered ability.

## Necra Disciple
{B} — Creature — Human Wizard — 1/1 — common
{G}, {T}: Add one mana of any color.
{W}, {T}: Prevent the next 1 damage that would be dealt to any target this turn.

## Oak Street Innkeeper
{2}{G} — Creature — Elf — 1/2 — uncommon
During turns other than yours, tapped creatures you control have hexproof.

## Cinder Giant
{3}{R} — Creature — Giant — 5/3 — uncommon
At the beginning of your upkeep, this creature deals 2 damage to each other creature you control.

## Hypothesizzle
{3}{U}{R} — Instant — common
Draw two cards. Then you may discard a nonland card. When you do, Hypothesizzle deals 4 damage to target creature.

## Ominous Roost
{2}{U} — Enchantment — uncommon
When this enchantment enters and whenever you cast a spell from your graveyard, create a 1/1 blue Bird creature token with flying and "This token can block only creatures with flying."

## Shanna, Sisay's Legacy
{G}{W} — Legendary Creature — Human Warrior — 0/0 — uncommon
Shanna can't be the target of abilities your opponents control.
Shanna gets +1/+1 for each creature you control.

## Ark of Hunger
{2}{R}{W} — Artifact — rare
Whenever one or more cards leave your graveyard, this artifact deals 1 damage to each opponent and you gain 1 life.
{T}: Mill a card. You may play that card this turn.

## Grisly Spectacle
{2}{B}{B} — Instant — common
Destroy target nonartifact creature. Its controller mills cards equal to that creature's power.

## The Many Deeds of Belzenlok
{1}{B} — Enchantment — Saga — rare
I — Exile up to one target Saga card from a graveyard. Copy its chapter I ability.
II — Exile up to one target Saga card from a graveyard. Copy its chapter II ability.
III — Exile up to one target Saga card from a graveyard. Copy its chapter III ability.

## Flight Spellbomb
{1} — Artifact — common
{T}, Sacrifice this artifact: Target creature gains flying until end of turn.
When this artifact is put into a graveyard from the battlefield, you may pay {U}. If you do, draw a card.

## La Forge, Perceptive Engineer
{1}{U} — Legendary Creature — Human Artificer — 1/4 — uncommon
Vigilance (Attacking doesn't cause this creature to tap.)
{T}: Add {U}. Spend this mana only to cast an artifact spell.

## The Archimandrite
{2}{U}{R}{W} — Legendary Creature — Human Advisor — 0/5 — rare
At the beginning of your upkeep, you gain X life, where X is the number of cards in your hand minus 4.
Whenever you gain life, each Advisor, Artificer, and Monk you control gains vigilance and gets +X/+0 until end of turn, where X is the amount of life you gained.
Tap three untapped Advisors, Artificers, and/or Monks you control: Draw a card.

## Mist Dragon
{4}{U}{U} — Creature — Dragon — 4/4 — rare
{0}: This creature gains flying. (This effect lasts indefinitely.)
{0}: This creature loses flying. (This effect lasts indefinitely.)
{3}{U}{U}: This creature phases out. (While it's phased out, it's treated as though it doesn't exist. It phases in before you untap during your next untap step.)

## Ignis Scientia
{1}{G}{U} — Legendary Creature — Human Advisor — 2/2 — uncommon
When Ignis Scientia enters, look at the top six cards of your library. You may put a land card from among them onto the battlefield tapped. Put the rest on the bottom of your library in a random order.
I've Come Up with a New Recipe! — {1}{G}{U}, {T}: Exile target card from a graveyard. If a creature card was exiled this way, create a Food token.

## Venomous Fangs
{2}{G} — Enchantment — Aura — common
Enchant creature
Whenever enchanted creature deals damage to a creature, destroy the other creature.

## Stampeding Serow
{2}{G}{G} — Creature — Antelope Beast — 5/4 — uncommon
Trample
At the beginning of your upkeep, return a green creature you control to its owner's hand.

## Gideon the Oathless
{2}{B} — Legendary Creature — Human Mercenary — 3/3 — rare
Ward—Discard a card.
Whenever a creature an opponent controls enters, Gideon deals 1 damage to that player.
Whenever an opponent activates a loyalty ability, Gideon deals 1 damage to that player.

## Territorial Kavu
{R}{G} — Creature — Kavu — */* — rare
Domain — Territorial Kavu's power and toughness are each equal to the number of basic land types among lands you control.
Whenever this creature attacks, choose one —
• Discard a card. If you do, draw a card.
• Exile up to one target card from a graveyard.

## Blade Banish
{3}{W} — Instant — common
Exile target creature with power 4 or greater.

## Urza's Guilt
{2}{U}{B} — Sorcery — rare
Each player draws two cards, then discards three cards, then loses 4 life.

## Goblin War Wagon
{4} — Artifact Creature — Juggernaut — 3/3 — common
This creature doesn't untap during your untap step.
At the beginning of your upkeep, you may pay {2}. If you do, untap this creature.

## Call for Blood
{4}{B} — Instant — Arcane — common
As an additional cost to cast this spell, sacrifice a creature.
Target creature gets -X/-X until end of turn, where X is the sacrificed creature's power.

## Scorpion, Seething Striker
{3}{B} — Legendary Creature — Scorpion Human Villain — 3/3 — uncommon
Deathtouch
At the beginning of your end step, if a creature died this turn, target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

## Kamahl's Sledge
{5}{R}{R} — Sorcery — common
Kamahl's Sledge deals 4 damage to target creature.
Threshold — If there are seven or more cards in your graveyard, instead Kamahl's Sledge deals 4 damage to that creature and 4 damage to that creature's controller.

## Halo Forager
{1}{U}{B} — Creature — Faerie Rogue — 3/1 — uncommon
Flying
When this creature enters, you may pay {X}. When you do, you may cast target instant or sorcery card with mana value X from a graveyard without paying its mana cost. If that spell would be put into a graveyard, exile it instead.

## Dream Beavers
{B} — Creature — Beaver Nightmare — 1/1 — uncommon
Flying
When this creature enters, each opponent loses 1 life and you gain 1 life. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Venomous Breath
{3}{G} — Instant — uncommon
Choose target creature. At this turn's next end of combat, destroy all creatures that blocked or were blocked by it this turn.

## Dust to Dust
{1}{W}{W} — Sorcery — uncommon
Exile two target artifacts.

## Smell Fear
{1}{G} — Sorcery — common
Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
Target creature you control fights up to one target creature you don't control.

## Azra Oddsmaker
{1}{B}{R} — Creature — Azra Warrior — 3/3 — uncommon
At the beginning of combat on your turn, you may discard a card. If you do, choose a creature. Whenever that creature deals combat damage to a player this turn, you draw two cards.

## Call the Bloodline
{1}{B} — Enchantment — uncommon
{1}, Discard a card: Create a 1/1 black Vampire Knight creature token with lifelink. Activate only once each turn.

## Garth One-Eye
{W}{U}{B}{R}{G} — Legendary Creature — Human Wizard — 5/5 — mythic
{T}: Choose a card name that hasn't been chosen from among Disenchant, Braingeyser, Terror, Shivan Dragon, Regrowth, and Black Lotus. Create a copy of the card with the chosen name. You may cast the copy. (You still pay its costs.)

## Travel Preparations
{1}{G} — Sorcery — uncommon
Put a +1/+1 counter on each of up to two target creatures.
Flashback {1}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Heliod's Intervention
{X}{W}{W} — Instant — rare
Choose one —
• Destroy X target artifacts and/or enchantments.
• Target player gains twice X life.

## Voracious Varmint
{1}{G} — Creature — Varmint — 2/2 — common
Vigilance
{1}, Sacrifice this creature: Destroy target artifact or enchantment.

## Pygmy Pyrosaur
{1}{R} — Creature — Lizard — 1/1 — common
This creature can't block.
{R}: This creature gets +1/+0 until end of turn.

## Silent-Chant Zubera
{1}{W} — Creature — Zubera Spirit — 1/2 — common
When this creature dies, you gain 2 life for each Zubera that died this turn.

## Renegade Firebrand
{2}{R} — Creature — Human Warrior — 3/2 — uncommon
As long as you control a Chandra planeswalker, this creature gets +1/+0 and has first strike. (It deals combat damage before creatures without first strike.)

## Jubilation
{5}{G} — Creature — Elemental Incarnation — 5/5 — rare
When this creature enters, creatures you control get +2/+2 and gain trample until end of turn.
Encore {7}{G}{G} ({7}{G}{G}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Merfolk Traders
{1}{U} — Creature — Merfolk — 1/2 — common
When this creature enters, draw a card, then discard a card.

## Vanguard's Shield
{2} — Artifact — Equipment — common
Equipped creature gets +0/+3 and can block an additional creature each combat.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Divine Favor
{1}{W} — Enchantment — Aura — common
Enchant creature
When this Aura enters, you gain 3 life.
Enchanted creature gets +1/+3.

## Fangkeeper's Familiar
{1}{B}{G}{U} — Creature — Snake — 3/3 — rare
Flash
When this creature enters, choose one —
• You gain 3 life and surveil 3. (Look at the top three cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
• Destroy target enchantment.
• Counter target creature spell.

## Keeper of Fables
{3}{G}{G} — Creature — Cat — 4/5 — uncommon
Whenever one or more non-Human creatures you control deal combat damage to a player, draw a card.

## Snorting Gahr
{2}{G}{G} — Creature — Rhino Beast — 3/3 — common
Whenever this creature becomes blocked, it gets +2/+2 until end of turn.

## Lay Bare the Heart
{1}{B} — Sorcery — uncommon
Target opponent reveals their hand. You choose a nonlegendary, nonland card from it. That player discards that card.

## Spider-Man, Peter Parker
{3}{W}{W} — Legendary Creature — Spider Human Hero — 4/4 — mythic
Flying (This creature can't be blocked except by creatures with flying or reach.)
Whenever you gain life, put a +1/+1 counter on target creature you control. It gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Deeproot Warrior
{1}{G} — Creature — Merfolk Warrior — 2/2 — common
Whenever this creature becomes blocked, it gets +1/+1 until end of turn.

## Marchesa, the Black Rose
{1}{U}{B}{R} — Legendary Creature — Human Wizard — 3/3 — rare
Dethrone (Whenever this creature attacks the player with the most life or tied for most life, put a +1/+1 counter on it.)
Other creatures you control have dethrone.
Whenever a creature you control with a +1/+1 counter on it dies, return that card to the battlefield under your control at the beginning of the next end step.

## Pavel Chekov, First Posting
{2}{G}{U} — Legendary Creature — Human Pilot — 1/4 — rare
If you would draw a card, you may instead choose land or nonland and reveal cards from the top of your library until you reveal a card of the chosen kind. Put that card into your hand and put all other cards revealed this way on the bottom of your library in a random order.

## Mogis's Favor
{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/-1.
Escape—{2}{B}, Exile two other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

## Chainer's Torment
{3}{B} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — This Saga deals 2 damage to each opponent and you gain 2 life.
III — Create an X/X black Nightmare Horror creature token, where X is half your life total, rounded up. It deals X damage to you.

## Skyblinder Staff
{1} — Artifact — Equipment — common
Equipped creature gets +1/+0 and can't be blocked by creatures with flying.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Boggart Sprite-Chaser
{1}{R} — Creature — Goblin Warrior — 1/2 — common
As long as you control a Faerie, this creature gets +1/+1 and has flying.

## Ember Island Production
{3}{U}{U} — Sorcery — uncommon
Choose one —
• Create a token that's a copy of target creature you control, except it's not legendary and it's a 4/4 Hero in addition to its other types.
• Create a token that's a copy of target creature an opponent controls, except it's not legendary and it's a 2/2 Coward in addition to its other types.

## Equipoise
{2}{W} — Enchantment — rare
At the beginning of your upkeep, for each land target player controls in excess of the number you control, choose a land that player controls, then the chosen permanents phase out. Repeat this process for artifacts and creatures. (While they're phased out, they're treated as though they don't exist. They phase in before that player untaps during their next untap step.)

## Siege Modification
{1}{R}{R} — Enchantment — Aura — uncommon
Enchant creature or Vehicle
As long as enchanted permanent is a Vehicle, it's a creature in addition to its other types.
Enchanted creature gets +3/+0 and has first strike.

## Nighthawk, Dark Defender
{1}{W} — Legendary Creature — Human Hero — 2/1 — uncommon
Flying
Whenever Nighthawk or another Hero you control enters, target creature gets +1/+1 until end of turn.

## Thought Courier
{1}{U} — Creature — Human Wizard — 1/1 — uncommon
{T}: Draw a card, then discard a card.

## Common Crook
{1}{B} — Creature — Human Rogue Villain — 2/2 — common
When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Forging the Anchor
{2}{U} — Sorcery — uncommon
Look at the top five cards of your library. You may reveal any number of artifact cards from among them and put the revealed cards into your hand. Put the rest on the bottom of your library in a random order.

## Shatter the Source
{5}{R} — Instant — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Choose one —
• Shatter the Source deals 6 damage to target creature, planeswalker, or battle.
• Destroy target artifact.

## Scent of Jasmine
{W} — Instant — common
Reveal any number of white cards in your hand. You gain 2 life for each card revealed this way.

## Ramosian Commander
{2}{W}{W} — Creature — Human Rebel — 2/4 — uncommon
{6}, {T}: Search your library for a Rebel permanent card with mana value 5 or less, put it onto the battlefield, then shuffle.

## Living Armor
{4} — Artifact — common
{T}, Sacrifice this artifact: Put X +0/+1 counters on target creature, where X is that creature's mana value.

## Aether Spike
{1}{U} — Instant — common
Choose target spell. You get {E}{E} (two energy counters), then you may pay any amount of {E}. Counter that spell unless its controller pays {1} for each {E} paid this way.

## Deeproot Wayfinder
{1}{G} — Creature — Merfolk Scout — 2/3 — rare
Whenever this creature deals combat damage to a player or battle, surveil 1, then you may return a land card from your graveyard to the battlefield tapped. (To surveil 1, look at the top card of your library. You may put that card into your graveyard.)

## Cramped Vents // Access Maze
{3}{B} // {5}{B}{B} — Enchantment — Room // Enchantment — Room — rare
When you unlock this door, this Room deals 6 damage to target creature an opponent controls. You gain life equal to the excess damage dealt this way.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Once during each of your turns, you may cast a spell from your hand by paying life equal to its mana value rather than paying its mana cost.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Thicket Crasher
{3}{G} — Creature — Elemental Rhino — 4/3 — common
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
Other Elementals you control have trample.

## Steeple Creeper
{2}{G} — Creature — Frog Snake — 4/2 — common
{3}{U}: This creature gains flying until end of turn.

## Mammoth Harness
{3}{G} — Enchantment — Aura — rare
Enchant creature
Enchanted creature loses flying.
Whenever enchanted creature blocks or becomes blocked by a creature, the other creature gains first strike until end of turn.

## Cliffside Lookout
{W} — Creature — Kor Scout Ally — 1/1 — common
{4}{W}: Creatures you control get +1/+1 until end of turn.

## Titania, Protector of Argoth
{3}{G}{G} — Legendary Creature — Elemental — 5/3 — mythic
When Titania enters, return target land card from your graveyard to the battlefield.
Whenever a land you control is put into a graveyard from the battlefield, create a 5/3 green Elemental creature token.

## Gerrard's Hourglass Pendant
{1} — Legendary Artifact — rare
Flash
If a player would begin an extra turn, that player skips that turn instead.
{4}, {T}, Exile Gerrard's Hourglass Pendant: Return to the battlefield tapped all artifact, creature, enchantment, and land cards in your graveyard that were put there from the battlefield this turn.

## Hour of Victory
{2}{B} — Enchantment — uncommon
Start your engines!
When this enchantment enters, create a 2/2 black Zombie creature token.
Max speed — {1}{B}, Sacrifice this enchantment: Search your library for a card, put it into your hand, then shuffle. Activate only as a sorcery.

## Locutus, the One Who Speaks
{W}{B} — Legendary Artifact Creature — Borg — 1/1 — uncommon
Artifact creatures you control get +1/+1.
{W}{B}, Discard this card: It deals 2 damage to target creature. You gain 2 life.

## Courier Griffin
{3}{W} — Creature — Griffin — 2/3 — common
Flying
When this creature enters, you gain 2 life.

## Waker of Waves
{5}{U}{U} — Creature — Whale — 7/7 — uncommon
Creatures your opponents control get -1/-0.
{1}{U}, Discard this card: Look at the top two cards of your library. Put one of them into your hand and the other into your graveyard.

## Winternight Stories
{2}{U} — Sorcery — rare
Draw three cards. Then discard two cards unless you discard a creature card.
Harmonize {4}{U} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

## Deception
{2}{B} — Sorcery — common
Target opponent discards two cards.

## Gutless Ghoul
{2}{B} — Snow Creature — Zombie — 2/2 — common
{1}, Sacrifice a creature: You gain 2 life.

## Tom Bombadil
{W}{U}{B}{R}{G} — Legendary Creature — God Bard — 4/4 — mythic
As long as there are four or more lore counters among Sagas you control, Tom Bombadil has hexproof and indestructible.
Whenever the final chapter ability of a Saga you control resolves, reveal cards from the top of your library until you reveal a Saga card. Put that card onto the battlefield and the rest on the bottom of your library in a random order. This ability triggers only once each turn.

## Chimeric Sphere
{3} — Artifact — uncommon
{2}: Until end of turn, this artifact becomes a 2/1 Construct artifact creature with flying.
{2}: Until end of turn, this artifact becomes a 3/2 Construct artifact creature and loses flying.

## Apprentice Sorcerer
{2}{U} — Creature — Human Wizard Sorcerer — 1/1 — uncommon
{T}: This creature deals 1 damage to any target. Activate only during your turn, before attackers are declared.

## Death's Caress
{3}{B}{B} — Sorcery — common
Destroy target creature. If that creature was a Human, you gain life equal to its toughness.

## Explorer's Cache
{1}{G} — Artifact — uncommon
This artifact enters with two +1/+1 counters on it.
Whenever a creature you control with a +1/+1 counter on it dies, put a +1/+1 counter on this artifact.
{T}: Move a +1/+1 counter from this artifact onto target creature. Activate only as a sorcery.

## Cyber Conversion
{U}{U} — Instant — rare
Turn target creature face down. It's a 2/2 Cyberman artifact creature.

## Ravenous Demon // Archdemon of Greed
{3}{B}{B} — Creature — Demon // Creature — Demon — 4/4 — rare
Sacrifice a Human: Transform this creature. Activate only as a sorcery. // Flying, trample
At the beginning of your upkeep, sacrifice a Human. If you can't, tap this creature and it deals 9 damage to you.

## Lotus Guardian
{7} — Artifact Creature — Dragon — 4/4 — rare
Flying
{T}: Add one mana of any color.

## Young Pyromancer
{1}{R} — Creature — Human Shaman — 2/1 — uncommon
Whenever you cast an instant or sorcery spell, create a 1/1 red Elemental creature token.
