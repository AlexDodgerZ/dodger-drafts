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

## Putrefax
{3}{G}{G} — Creature — Phyrexian Horror — 5/3 — rare
Trample, haste
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
At the beginning of the end step, sacrifice this creature.

## Invert // Invent
{U/R} // {4}{U}{R} — Instant // Instant — uncommon
Switch the power and toughness of each of up to two target creatures until end of turn. // Search your library for an instant card and/or a sorcery card, reveal them, put them into your hand, then shuffle.

## Ferrovore
{2}{R} — Creature — Beast — 2/2 — common
{R}, Sacrifice an artifact: This creature gets +3/+0 until end of turn.

## Grave Sifter
{5}{G} — Creature — Elemental Beast — 5/7 — rare
When this creature enters, each player chooses a creature type and returns any number of cards of that type from their graveyard to their hand.

## Planeswalker's Mischief
{2}{U} — Enchantment — rare
{3}{U}: Target opponent reveals a card at random from their hand. If it's an instant or sorcery card, exile it. You may cast it without paying its mana cost for as long as it remains exiled. At the beginning of the next end step, if you haven't cast it, return it to its owner's hand. Activate only as a sorcery.

## Darkblade Agent
{1}{U}{B} — Creature — Human Assassin — 2/3 — common
As long as you've surveilled this turn, this creature has deathtouch and "Whenever this creature deals combat damage to a player, you draw a card."

## Sibylline Soothsayer
{2}{R} — Creature — Human Warlock — 3/2 — uncommon
Temporal Foresight — When this creature enters, reveal cards from the top of your library until you reveal a nonland card with mana value 3 or greater. Exile that card with three time counters on it. If it doesn't have suspend, it gains suspend. Put the rest of the revealed cards on the bottom of your library in a random order.

## Tale's End
{1}{U} — Instant — rare
Counter target activated ability, triggered ability, or legendary spell.

## Master of the Wild Hunt
{2}{G}{G} — Creature — Human Shaman — 3/3 — mythic
At the beginning of your upkeep, create a 2/2 green Wolf creature token.
{T}: Tap all untapped Wolf creatures you control. Each Wolf tapped this way deals damage equal to its power to target creature. That creature deals damage equal to its power divided as its controller chooses among any number of those Wolves.

## Rock Basilisk
{4}{R}{G} — Creature — Basilisk — 4/5 — rare
Whenever this creature blocks or becomes blocked by a non-Wall creature, destroy that creature at end of combat.

## Zimone, Paradox Sculptor
{2}{G}{U} — Legendary Creature — Human Wizard — 1/4 — mythic
At the beginning of combat on your turn, put a +1/+1 counter on each of up to two target creatures you control.
{G}{U}, {T}: Double the number of each kind of counter on up to two target creatures and/or artifacts you control.

## Jetting Glasskite
{4}{U}{U} — Creature — Spirit — 4/4 — uncommon
Flying
Whenever this creature becomes the target of a spell or ability for the first time each turn, counter that spell or ability.

## Builder's Talent
{1}{W} — Enchantment — Class — uncommon
(Gain the next level as a sorcery to add its ability.)
When this Class enters, create a 0/4 white Wall creature token with defender.
{W}: Level 2
Whenever one or more noncreature, nonland permanents you control enter, put a +1/+1 counter on target creature you control.
{4}{W}: Level 3
When this Class becomes level 3, return target noncreature, nonland permanent card from your graveyard to the battlefield.

## Axgard Artisan
{1}{R} — Creature — Dwarf Artificer — 2/1 — uncommon
Whenever one or more +1/+1 counters are put on this creature for the first time each turn, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Ixalli's Lorekeeper
{G} — Creature — Human Druid — 1/1 — uncommon
{T}: Add one mana of any color. Spend this mana only to cast a Dinosaur spell or activate an ability of a Dinosaur source.

## Boon of Emrakul
{2}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +3/-3.

## Conqueror's Flail
{2} — Artifact — Equipment — rare
Equipped creature gets +1/+1 for each color among permanents you control.
As long as this Equipment is attached to a creature, your opponents can't cast spells during your turn.
Equip {2}

## Fateful Absence
{1}{W} — Instant — rare
Destroy target creature or planeswalker. Its controller investigates. (They create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Cracked Skull
{2}{B} — Enchantment — Aura — common
Enchant creature
When this Aura enters, look at target player's hand. You may choose a nonland card from it. That player discards that card.
When enchanted creature is dealt damage, destroy it.

## Linvala, the Preserver
{4}{W}{W} — Legendary Creature — Angel — 5/5 — mythic
Flying
When Linvala enters, if an opponent has more life than you, you gain 5 life.
When Linvala enters, if an opponent controls more creatures than you, create a 3/3 white Angel creature token with flying.

## Dire Fleet Hoarder
{1}{B} — Creature — Human Pirate — 2/1 — common
When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Gingerbread Cabin
(no cost) — Land — Forest — common
({T}: Add {G}.)
This land enters tapped unless you control three or more other Forests.
When this land enters untapped, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Seized from Slumber
{4}{W} — Instant — common
This spell costs {3} less to cast if it targets a tapped creature.
Destroy target creature.

## Stealer of Secrets
{2}{U} — Creature — Human Rogue — 2/2 — common
Whenever this creature deals combat damage to a player, draw a card.

## Culling Ritual
{2}{B}{G} — Sorcery — rare
Destroy each nonland permanent with mana value 2 or less. Add {B} or {G} for each permanent destroyed this way.

## Kratos, God of War
{R}{R}{R} — Legendary Creature — God Warrior — 2/3 — mythic
Double strike
All creatures have haste.
At the beginning of each player's end step, Kratos deals damage to that player equal to the number of creatures that player controls that didn't attack this turn.

## Rimefur Reindeer
{3}{W} — Creature — Elk — 3/4 — common
Whenever an enchantment you control enters, tap target creature an opponent controls.

## Order of Succession
{3}{U} — Sorcery — rare
Choose left or right. Starting with you and proceeding in the chosen direction, each player chooses a creature controlled by the next player in that direction. Each player gains control of the creature they chose.

## Call the Mountain Chocobo
{3}{R} — Sorcery — common
Search your library for a Mountain card, reveal it, put it into your hand, then shuffle. Create a 2/2 green Bird creature token with "Whenever a land you control enters, this token gets +1/+0 until end of turn."
Flashback {5}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Magma Phoenix
{3}{R}{R} — Creature — Phoenix — 3/3 — rare
Flying
When this creature dies, it deals 3 damage to each creature and each player.
{3}{R}{R}: Return this card from your graveyard to your hand.

## The Spirit Oasis
{2}{U} — Legendary Enchantment — Shrine — uncommon
When The Spirit Oasis enters, draw a card for each Shrine you control.
Whenever another Shrine you control enters, draw a card.

## Rocky Tar Pit
(no cost) — Land — uncommon
This land enters tapped.
{T}, Sacrifice this land: Search your library for a Swamp or Mountain card, put it onto the battlefield, then shuffle.

## Celestus Sanctifier
{2}{W} — Creature — Human Cleric — 3/2 — common
If it's neither day nor night, it becomes day as this creature enters.
Whenever day becomes night or night becomes day, look at the top two cards of your library. Put one of them into your graveyard.

## Conclave's Blessing
{3}{W} — Enchantment — Aura — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Enchant creature
Enchanted creature gets +0/+2 for each other creature you control.

## Bloodfire Dwarf
{R} — Creature — Dwarf — 1/1 — common
{R}, Sacrifice this creature: It deals 1 damage to each creature without flying.

## Loxodon Warhammer
{3} — Artifact — Equipment — rare
Equipped creature gets +3/+0 and has trample and lifelink.
Equip {3}

## Fuss // Bother
{2}{R/W} // {4}{W/U}{W/U} — Instant // Sorcery — uncommon
Put a +1/+1 counter on each attacking creature you control. // Create three 1/1 colorless Thopter artifact creature tokens with flying. Surveil 2.

## Sycorax Commander
{2}{B}{R} — Creature — Alien Soldier — 4/2 — rare
First strike, haste
Sanctified Rules of Combat — When this creature enters, each opponent faces a villainous choice — That opponent discards all the cards in their hand, then draws that many cards minus one, or this creature deals damage to that player equal to the number of cards in their hand.

## Archfiend's Vessel
{B} — Creature — Human Cleric — 1/1 — uncommon
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
When this creature enters, if it entered from your graveyard or you cast it from your graveyard, exile it. If you do, create a 5/5 black Demon creature token with flying.

## Hunted Ghoul
{B} — Creature — Zombie — 1/2 — common
This creature can't block Humans.

## Zurgo Helmsmasher
{2}{R}{W}{B} — Legendary Creature — Orc Warrior — 7/2 — mythic
Haste
Zurgo attacks each combat if able.
During your turn, Zurgo has indestructible.
Whenever a creature dealt damage by Zurgo this turn dies, put a +1/+1 counter on Zurgo.

## Solphim, Mayhem Dominus
{2}{R}{R} — Legendary Creature — Phyrexian Horror — 5/4 — mythic
If a source you control would deal noncombat damage to an opponent or a permanent an opponent controls, it deals double that damage to that player or permanent instead.
{1}{R/P}{R/P}, Discard two cards: Put an indestructible counter on Solphim. ({R/P} can be paid with either {R} or 2 life.)

## Pack Leader
{1}{W} — Creature — Dog — 2/2 — rare
Other Dogs you control get +1/+1.
Whenever this creature attacks, prevent all combat damage that would be dealt this turn to Dogs you control.

## Giant Fly
{2}{B} — Creature — Insect — 2/2 — common
Flying
Whenever you sacrifice another permanent, this creature gets +1/+0 until end of turn.

## Retreat to Kazandu
{2}{G} — Enchantment — uncommon
Landfall — Whenever a land you control enters, choose one —
• Put a +1/+1 counter on target creature.
• You gain 2 life.

## Hapatra's Mark
{G} — Instant — uncommon
Target creature you control gains hexproof until end of turn. Remove all -1/-1 counters from it. (A creature with hexproof can't be the target of spells or abilities your opponents control.)

## Vedalken Shackles
{3} — Artifact — mythic
You may choose not to untap this artifact during your untap step.
{2}, {T}: Gain control of target creature with power less than or equal to the number of Islands you control for as long as this artifact remains tapped.

## Asmodeus the Archfiend
{4}{B}{B} — Legendary Creature — Devil God — 6/6 — rare
Binding Contract — If you would draw a card, exile the top card of your library face down instead.
{B}{B}{B}: Draw seven cards.
{B}: Return all cards exiled with Asmodeus to their owner's hand and you lose that much life.

## Cult of Skaro
{1}{U}{B}{R} — Legendary Artifact Creature — Dalek — 4/4 — rare
Whenever Cult of Skaro attacks, choose one at random —
• Thay — Put a +1/+1 counter on each artifact creature you control.
• Caan — Draw two cards.
• Sec — Create a 3/3 black Dalek artifact creature token with menace.
• Jast — Each opponent loses 4 life.

## Rampart Crawler
{B} — Creature — Lizard Mercenary — 1/1 — common
This creature can't be blocked by Walls.

## Class-F Shuttlecraft
{3} — Artifact — Spacecraft — 2/4 — common
{T}: Add one mana of any color.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 6+.)
6+ | Flying, vigilance

## Bronzebeak Foragers
{3}{W} — Creature — Dinosaur — 3/4 — rare
When this creature enters, for each opponent, exile up to one target nonland permanent that player controls until this creature leaves the battlefield.
{X}{W}: Put target card with mana value X exiled with this creature into its owner's graveyard. You gain X life.

## Seismic Tutelage
{3}{G} — Enchantment — Aura — rare
Enchant creature
When this Aura enters, put a +1/+1 counter on enchanted creature.
Whenever enchanted creature attacks, double the number of +1/+1 counters on it.

## Glassdust Hulk
{3}{W}{U} — Artifact Creature — Golem — 3/4 — uncommon
Whenever another artifact you control enters, this creature gets +1/+1 until end of turn and can't be blocked this turn.
Cycling {W/U} ({W/U}, Discard this card: Draw a card.)

## Sunset Pyramid
{2} — Artifact — uncommon
This artifact enters with three brick counters on it.
{2}, {T}, Remove a brick counter from this artifact: Draw a card.
{2}, {T}: Scry 1.

## Leafdrake Roost
{3}{G}{U} — Enchantment — Aura — uncommon
Enchant land
Enchanted land has "{G}{U}, {T}: Create a 2/2 green and blue Drake creature token with flying."

## Vernal Equinox
{3}{G} — Enchantment — rare
Any player may cast creature and enchantment spells as though they had flash.

## Karolina Dean, Runaway
{3}{R} — Legendary Creature — Alien Hero — 3/3 — uncommon
Flying
At the beginning of your first main phase, add {W}{U}{B}{R}{G}. This mana can't be spent to cast spells from your hand.

## Crimson Acolyte
{1}{W} — Creature — Human Cleric — 1/1 — common
Protection from red
{W}: Target creature gains protection from red until end of turn.

## Avenger en-Dal
{1}{W} — Creature — Human Spellshaper — 1/1 — rare
{2}{W}, {T}, Discard a card: Exile target attacking creature. Its controller gains life equal to its toughness.

## Tsagan, Raider Warlord
{R}{W}{B} — Legendary Creature — Dinosaur Berserker — 1/4 — rare
Double strike
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
Whenever Tsagan attacks, creatures you control get +1/+0 until end of turn for each creature you control with first strike or double strike.
Max speed — Tsagan has deathtouch and other creatures you control have first strike.

## Thunderous Debut
{6}{G}{G} — Sorcery — rare
Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
Look at the top twenty cards of your library. You may reveal up to two creature cards from among them. If this spell was bargained, put the revealed cards onto the battlefield. Otherwise, put the revealed cards into your hand. Then shuffle.

## Dictate of Erebos
{3}{B}{B} — Enchantment — rare
Flash
Whenever a creature you control dies, each opponent sacrifices a creature of their choice.

## Flowstone Wall
{2}{R} — Creature — Wall — 0/6 — common
Defender (This creature can't attack.)
{R}: This creature gets +1/-1 until end of turn.

## Patchwork Beastie
{G} — Artifact Creature — Beast — 3/3 — uncommon
Delirium — This creature can't attack or block unless there are four or more card types among cards in your graveyard.
At the beginning of your upkeep, you may mill a card. (You may put the top card of your library into your graveyard.)

## Leonin Sun Standard
{2} — Artifact — rare
{1}{W}: Creatures you control get +1/+1 until end of turn.

## Rakdos Ringleader
{4}{B}{R} — Creature — Skeleton Warrior — 3/1 — uncommon
First strike
Whenever this creature deals combat damage to a player, that player discards a card at random.
{B}: Regenerate this creature.

## Cephalopod Sentry
{2}{W}{U} — Artifact Creature — Phyrexian Squid — */5 — uncommon
Flying
Cephalopod Sentry's power is equal to the number of artifacts you control.

## Sanctum Gargoyle
{3}{W} — Artifact Creature — Gargoyle — 2/3 — common
Flying
When this creature enters, you may return target artifact card from your graveyard to your hand.

## Serene Sunset
{X}{G} — Instant — uncommon
Prevent all combat damage X target creatures would deal this turn.

## Helium Squirter
{4}{U} — Creature — Beast Mutant — 0/0 — common
Graft 3 (This creature enters with three +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
{1}: Target creature with a +1/+1 counter on it gains flying until end of turn.

## Innocent Blood
{B} — Sorcery — common
Each player sacrifices a creature of their choice.

## Crescent Island Temple
{3}{R} — Legendary Enchantment — Shrine — uncommon
When Crescent Island Temple enters, for each Shrine you control, create a 1/1 red Monk creature token with prowess. (Whenever you cast a noncreature spell, it gets +1/+1 until end of turn.)
Whenever another Shrine you control enters, create a 1/1 red Monk creature token with prowess.

## Snarl Song
{5}{G} — Sorcery — uncommon
Converge — Create two 0/0 green and blue Fractal creature tokens. Put X +1/+1 counters on each of them and you gain X life, where X is the number of colors of mana spent to cast this spell.

## Emrakul's Hatcher
{4}{R} — Creature — Eldrazi Drone — 3/3 — common
When this creature enters, create three 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."

## Pentavus
{7} — Artifact Creature — Construct — 0/0 — rare
This creature enters with five +1/+1 counters on it.
{1}, Remove a +1/+1 counter from this creature: Create a 1/1 colorless Pentavite artifact creature token with flying.
{1}, Sacrifice a Pentavite: Put a +1/+1 counter on this creature.

## Zuko, Avatar Hunter
{3}{R}{R} — Legendary Creature — Human Noble — 4/5 — rare
Reach (This creature can block creatures with flying.)
Whenever you cast a red spell, create a 2/2 red Soldier creature token.

## Compleat Devotion
{1}{W} — Instant — common
Target creature you control gets +2/+2 until end of turn. If that creature has toxic, draw a card.

## Loki's Scepter
{2}{R} — Legendary Artifact — rare
When Loki's Scepter enters, gain control of target creature until end of turn. Untap that creature. Until end of turn, it becomes a Villain in addition to its other types and gains haste.
{T}: Add one mana of any color.

## Pain for All
{2}{R} — Enchantment — Aura — rare
Enchant creature you control
When this Aura enters, enchanted creature deals damage equal to its power to any other target.
Whenever enchanted creature is dealt damage, it deals that much damage to each opponent.

## Trumpeting Armodon
{3}{G} — Creature — Elephant — 3/3 — uncommon
{1}{G}: Target creature blocks this creature this turn if able.

## Thunderwave
{2}{R}{R} — Sorcery — uncommon
Roll a d20.
1—9 | Thunderwave deals 3 damage to each creature.
10—19 | You may choose a creature. Thunderwave deals 3 damage to each creature not chosen this way.
20 | Thunderwave deals 6 damage to each creature your opponents control.

## Gnarling Targ
{4}{R} — Creature — Boar — 4/5 — rare
Trample
Whenever you attack, Klingons and Warriors you control get +2/+0 and gain trample until end of turn.

## Mind Ravel
{2}{B} — Sorcery — common
Target player discards a card.
Draw a card at the beginning of the next turn's upkeep.

## Fire // Ice
{1}{R} // {1}{U} — Instant // Instant — uncommon
Fire deals 2 damage divided as you choose among one or two targets. // Tap target permanent.
Draw a card.

## Silkenfist Fighter
{1}{W} — Creature — Kor Soldier — 1/3 — common
Whenever this creature becomes blocked, untap it.

## Minotaur Explorer
{1}{R} — Creature — Minotaur Scout — 3/3 — uncommon
When this creature enters, sacrifice it unless you discard a card at random.

## Possessed Barbarian
{2}{R}{R} — Creature — Human Barbarian Horror — 3/3 — rare
First strike
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1, is black, and has "{2}{B}, {T}: Destroy target red creature."

## Brain Maggot
{1}{B} — Enchantment Creature — Insect — 1/1 — uncommon
When this creature enters, target opponent reveals their hand and you choose a nonland card from it. Exile that card until this creature leaves the battlefield.

## Testament Bearer
{3}{B} — Creature — Phyrexian Warrior — 4/1 — common
When this creature dies, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

## Tidal Surge
{1}{U} — Sorcery — common
Tap up to three target creatures without flying.

## Smashing Spree
{1}{R} — Instant — common
Target attacking creature gets +3/+3 and gains trample until end of turn. (It can deal excess combat damage to the player it's attacking.)

## Psemilla, Meletian Poet
{2}{W} — Legendary Creature — Human Bard — 1/1 — uncommon
Whenever you cast your first enchantment spell each turn, create a 2/2 white Nymph enchantment creature token.
At the beginning of each combat, if you control five or more enchantments, Psemilla gets +4/+4 and gains lifelink until end of turn. (Damage dealt by this creature also causes you to gain that much life.)

## Cabaretti Initiate
{G} — Creature — Raccoon Citizen — 1/2 — common
{2}{R/W}: This creature gains double strike until end of turn.

## Vine Trellis
{1}{G} — Creature — Plant Wall — 0/4 — common
Defender (This creature can't attack.)
{T}: Add {G}.

## Niblis of the Breath
{2}{U} — Creature — Spirit — 2/1 — uncommon
Flying
{U}, {T}: You may tap or untap target creature.

## Yarok's Fenlurker
{B}{B} — Creature — Horror — 1/1 — uncommon
When this creature enters, each opponent exiles a card from their hand.
{2}{B}: This creature gets +1/+1 until end of turn.

## Sunfrill Imitator
{2}{G} — Creature — Dinosaur — 3/3 — rare
Whenever this creature attacks, you may have it become a copy of another target Dinosaur you control, except its name is Sunfrill Imitator and it has this ability.

## Coastal Drake
{2}{U} — Creature — Drake — 2/1 — common
Flying
{1}{U}, {T}: Return target Kavu to its owner's hand.

## Rite of the Dragoncaller
{4}{R}{R} — Enchantment — mythic
Whenever you cast an instant or sorcery spell, create a 5/5 red Dragon creature token with flying.

## Swell of Growth
{1}{G} — Instant — common
Target creature gets +2/+2 until end of turn. You may put a land card from your hand onto the battlefield.

## Splinter & Leo, Father & Son
{2}{W} — Legendary Creature — Mutant Ninja Rat Turtle — 2/2 — rare
When Splinter & Leo enter, choose one or both. Each mode must target a different player.
• Target player creates a 2/2 red Mutant creature token.
• Put a +1/+1 counter on each other creature target player controls.

## Laboratory Brute
{3}{U} — Creature — Zombie Horror — 3/3 — common
When this creature enters, mill four cards.

## Resistance Fighter
{W} — Creature — Human Soldier — 1/1 — common
Sacrifice this creature: Prevent all combat damage target creature would deal this turn.

## Oketra's Monument
{3} — Legendary Artifact — uncommon
White creature spells you cast cost {1} less to cast.
Whenever you cast a creature spell, create a 1/1 white Warrior creature token with vigilance.

## Dazzling Angel
{2}{W} — Creature — Angel — 2/3 — common
Flying
Whenever another creature you control enters, you gain 1 life.

## Devastating Dreams
{R}{R} — Sorcery — rare
As an additional cost to cast this spell, discard X cards at random.
Each player sacrifices X lands of their choice. Devastating Dreams deals X damage to each creature.

## Deceptive Landscape
(no cost) — Land — common
{T}: Add {C}.
{T}, Sacrifice this land: Search your library for a basic Plains, Swamp, or Forest card, put it onto the battlefield tapped, then shuffle.
Cycling {W}{B}{G} ({W}{B}{G}, Discard this card: Draw a card.)

## Inscription of Ruin
{2}{B} — Sorcery — rare
Kicker {2}{B}{B}
Choose one. If this spell was kicked, choose any number instead.
• Target opponent discards two cards.
• Return target creature card with mana value 2 or less from your graveyard to the battlefield.
• Destroy target creature with mana value 3 or less.

## Scholar of New Horizons
{1}{W} — Creature — Human Scout — 1/1 — rare
This creature enters with a +1/+1 counter on it.
{T}, Remove a counter from a permanent you control: Search your library for a Plains card and reveal it. If an opponent controls more lands than you, you may put that card onto the battlefield tapped. If you don't put the card onto the battlefield, put it into your hand. Then shuffle.

## Warrant // Warden
{W/U}{W/U} // {3}{W}{U} — Instant // Sorcery — rare
Put target attacking or blocking creature on top of its owner's library. // Create a 4/4 white and blue Sphinx creature token with flying and vigilance.

## Angelsong
{1}{W} — Instant — common
Prevent all combat damage that would be dealt this turn.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Bloodrite Invoker
{2}{B} — Creature — Vampire Shaman — 3/1 — common
{8}: Target player loses 3 life and you gain 3 life.

## Éowyn, Lady of Rohan
{2}{W} — Legendary Creature — Human Noble — 2/4 — uncommon
At the beginning of combat on your turn, target creature gains your choice of first strike or vigilance until end of turn. If that creature is equipped, it gains first strike and vigilance until end of turn instead.
Equip abilities you activate cost {1} less to activate.

## Earth Kingdom Soldier
{4}{G/W} — Creature — Human Soldier — 3/4 — common
Vigilance
When this creature enters, put a +1/+1 counter on each of up to two target creatures you control.

## Rogue Refiner
{1}{G}{U} — Creature — Human Rogue — 3/2 — uncommon
When this creature enters, draw a card and you get {E}{E} (two energy counters).

## Belisarius Cawl
{2}{W}{U} — Legendary Artifact Creature — Human — 2/4 — rare
Ultima Founding — {T}, Tap two untapped artifacts you control: Create a 2/2 white Astartes Warrior creature token with vigilance.
Master of Machines — {T}, Tap X untapped creatures you control: Look at the top X cards of your library. You may reveal an artifact card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Black Widow, Deadly Hunter
{2}{B} — Legendary Creature — Human Assassin Hero — 3/3 — rare
Deathtouch
Whenever a creature you control with deathtouch deals combat damage to a player, you draw a card and lose 1 life.

## Epicure of Blood
{4}{B} — Creature — Vampire — 4/4 — common
Whenever you gain life, each opponent loses 1 life.

## Mundungu
{1}{U}{B} — Creature — Human Wizard — 1/1 — uncommon
{T}: Counter target spell unless its controller pays {1} and 1 life.

## Gaze of the Gorgon
{3}{B/G} — Instant — common
({B/G} can be paid with either {B} or {G}.)
Regenerate target creature. At this turn's next end of combat, destroy all creatures that blocked or were blocked by it this turn.

## Reckless One
{3}{R} — Creature — Goblin Avatar — */* — uncommon
Haste
Reckless One's power and toughness are each equal to the number of Goblins on the battlefield.

## Burrog Befuddler
{1}{U} — Creature — Frog Wizard — 2/1 — common
Flash (You may cast this spell any time you could cast an instant.)
When this creature enters, target creature an opponent controls gets -1/-0 until end of turn.

## Trostani, Three Whispers
{G}{G/W}{W} — Legendary Creature — Dryad — 4/4 — mythic
{1}{G}: Target creature gains deathtouch until end of turn.
{G/W}: Target creature gains vigilance until end of turn.
{2}{W}: Target creature gains double strike until end of turn.

## Saving Grasp
{U} — Instant — common
Return target creature you own to your hand.
Flashback {W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Spark Rupture
{2}{W} — Enchantment — rare
When this enchantment enters, draw a card.
Each planeswalker with one or more loyalty counters on it loses all abilities and is a creature with power and toughness each equal to the number of loyalty counters on it.

## Chalice of the Void
{X}{X} — Artifact — mythic
This artifact enters with X charge counters on it.
Whenever a player casts a spell with mana value equal to the number of charge counters on this artifact, counter that spell.

## Organ Hoarder
{3}{U} — Creature — Zombie — 3/2 — common
When this creature enters, look at the top three cards of your library, then put one of them into your hand and the rest into your graveyard.

## Kyscu Drake
{3}{G} — Creature — Drake — 2/2 — uncommon
Flying
{G}: This creature gets +0/+1 until end of turn. Activate only once each turn.
Sacrifice this creature and a creature named Spitting Drake: Search your library for a card named Viashivan Dragon, put that card onto the battlefield, then shuffle.

## Abuna Acolyte
{1}{W} — Creature — Cat Cleric — 1/1 — uncommon
{T}: Prevent the next 1 damage that would be dealt to any target this turn.
{T}: Prevent the next 2 damage that would be dealt to target artifact creature this turn.

## Caustic Hound
{5}{B} — Creature — Phyrexian Dog — 4/4 — common
When this creature dies, each player loses 4 life.

## Tune the Narrative
{U} — Instant — common
Draw a card. You get {E}{E} (two energy counters).

## Mossborn Hydra
{2}{G} — Creature — Elemental Hydra — 0/0 — rare
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
This creature enters with a +1/+1 counter on it.
Landfall — Whenever a land you control enters, double the number of +1/+1 counters on this creature.

## Allied Strategies
{4}{U} — Sorcery — uncommon
Domain — Target player draws a card for each basic land type among lands they control.

## Reckless Charge
{R} — Sorcery — common
Target creature gets +3/+0 and gains haste until end of turn.
Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Sanctuary Raptor
{3} — Artifact Creature — Bird — 2/1 — uncommon
Flying
Whenever this creature attacks, if you control three or more tokens, this creature gets +2/+0 and gains first strike until end of turn.

## Foreshadow
{1}{U} — Instant — uncommon
Choose a card name, then target opponent mills a card. If a card with the chosen name was milled this way, you draw a card.
Draw a card at the beginning of the next turn's upkeep.

## Darklit Gargoyle
{1}{W} — Artifact Creature — Gargoyle — 1/2 — common
Flying
{B}: This creature gets +2/-1 until end of turn.

## Heart of a Duelist
{1}{U} — Enchantment — rare
You may draw cards from anywhere in your library. (You don't get to look at them or reorder them while doing so.)
When Heart of a Duelist enters the battlefield, draw a card.

## Spitemare
{2}{R/W}{R/W} — Creature — Elemental — 3/3 — uncommon
Whenever this creature is dealt damage, it deals that much damage to any target.

## Mindculling
{5}{U} — Sorcery — uncommon
You draw two cards and target opponent discards two cards.

## Unbury
{1}{B} — Instant — uncommon
Choose one —
• Return target creature card from your graveyard to your hand.
• Return two target creature cards that share a creature type from your graveyard to your hand.

## Hexmark Destroyer
{4}{B}{B} — Artifact Creature — Necron — 6/6 — uncommon
Multi-threat Eliminator — This creature can't be blocked except by six or more creatures.
Unearth {4}{B}{B} ({4}{B}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Built to Smash
{R} — Instant — common
Target attacking creature gets +3/+3 until end of turn. If it's an artifact creature, it gains trample until end of turn.

## Coveted Prize
{4}{B} — Sorcery — rare
This spell costs {1} less to cast for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)
Search your library for a card, put it into your hand, then shuffle. If you have a full party, you may cast a spell with mana value 4 or less from your hand without paying its mana cost.

## Fyndhorn Elves
{G} — Creature — Elf Druid — 1/1 — common
{T}: Add {G}.

## Vulshok Morningstar
{2} — Artifact — Equipment — uncommon
Equipped creature gets +2/+2.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Lotus Blossom
{2} — Artifact — rare
At the beginning of your upkeep, you may put a petal counter on this artifact.
{T}, Sacrifice this artifact: Add X mana of any one color, where X is the number of petal counters on this artifact.

## Vitaspore Thallid
{1}{G} — Creature — Fungus — 1/1 — common
At the beginning of your upkeep, put a spore counter on this creature.
Remove three spore counters from this creature: Create a 1/1 green Saproling creature token.
Sacrifice a Saproling: Target creature gains haste until end of turn.

## Ring of Valkas
{2} — Artifact — Equipment — uncommon
Equipped creature has haste. (It can attack and {T} no matter when it came under your control.)
At the beginning of your upkeep, put a +1/+1 counter on equipped creature if it's red.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Subversion
{3}{B}{B} — Enchantment — rare
At the beginning of your upkeep, each opponent loses 1 life. You gain life equal to the life lost this way.

## Lavaborn Muse
{3}{R} — Creature — Spirit — 3/3 — rare
At the beginning of each opponent's upkeep, if that player has two or fewer cards in hand, this creature deals 3 damage to that player.

## Life's Legacy
{1}{G} — Sorcery — rare
As an additional cost to cast this spell, sacrifice a creature.
Draw cards equal to the sacrificed creature's power.

## Chancellor Gorkon
{3}{W}{B} — Legendary Creature — Klingon Noble — 5/3 — rare
Vigilance
When Chancellor Gorkon dies, exile up to two target creatures.

## Entropic Eidolon
{3}{B} — Creature — Spirit — 2/2 — common
{B}, Sacrifice this creature: Target player loses 1 life and you gain 1 life.
Whenever you cast a multicolored spell, you may return this card from your graveyard to your hand.

## Scout the Wilderness
{2}{G} — Sorcery — common
Kicker {1}{W} (You may pay an additional {1}{W} as you cast this spell.)
Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. If this spell was kicked, create two 1/1 white Soldier creature tokens.

## Flummoxed Cyclops
{3}{R} — Creature — Cyclops — 4/4 — common
Reach
Whenever two or more creatures your opponents control attack, this creature can't block this combat.

## Bone Harvest
{2}{B} — Instant — common
Put any number of target creature cards from your graveyard on top of your library.
Draw a card at the beginning of the next turn's upkeep.

## Seasoned Cryomancer
{1}{U}{U} — Creature — Human Wizard — 2/2 — mythic
When this creature enters, draw two cards, then discard two cards. When you discard one or more nonland cards this way, tap up to that many target creatures and put a stun counter on each of them.
{3}{U}{U}, Exile this card from your graveyard: Draw two cards.

## Steel Wrecking Ball
{5} — Artifact — common
When this artifact enters, it deals 5 damage to target creature.
{1}{R}, Discard this card: Destroy target artifact.

## Kassandra, Eagle Bearer
{1}{R}{W} — Legendary Creature — Human Assassin Warrior — 2/2 — mythic
Haste
When Kassandra enters, search your graveyard, hand, and library for a card named The Spear of Leonidas, put it onto the battlefield, then shuffle.
Whenever a creature you control with a legendary Equipment attached to it deals combat damage to a player, draw a card.

## Cloak and Phaser
{8}{U} — Sorcery — uncommon
Strange new worlds — This spell costs {X} less to cast, where X is the number of differently named lands you control.
Create two 2/2 black Romulan creature tokens. Draw two cards, then discard a card.

## Cutthroat il-Dal
{3}{B} — Creature — Human Rogue — 4/1 — common
Hellbent — This creature has shadow as long as you have no cards in hand. (It can block or be blocked by only creatures with shadow.)

## Restless Anchorage
(no cost) — Land — rare
This land enters tapped.
{T}: Add {W} or {U}.
{1}{W}{U}: Until end of turn, this land becomes a 2/3 white and blue Bird creature with flying. It's still a land.
Whenever this land attacks, create a Map token.

## Gitaxian Probe
{U/P} — Sorcery — common
({U/P} can be paid with either {U} or 2 life.)
Look at target player's hand.
Draw a card.

## Snapsail Glider
{3} — Artifact Creature — Construct — 2/2 — common
Metalcraft — This creature has flying as long as you control three or more artifacts.

## Yuriko, Hope from the Shadows
{U} — Legendary Creature — Human Ninja — 1/1 — uncommon
Flash
When Yuriko enters, choose one —
• Target creature gets -X/-0 until end of turn, where X is the number of cards in your graveyard.
• Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Wanderbrine Rootcutters
{2}{U/B}{U/B} — Creature — Merfolk Rogue — 3/3 — common
This creature can't be blocked by green creatures.

## Curious Obsession
{U} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +1/+1 and has "Whenever this creature deals combat damage to a player, you may draw a card."
At the beginning of your end step, if you didn't attack with a creature this turn, sacrifice this Aura.

## Ravaged Highlands
(no cost) — Land — common
This land enters tapped.
{T}: Add {R}.
{T}, Sacrifice this land: Add one mana of any color.

## Thornwatch Scarecrow
{6} — Artifact Creature — Scarecrow — 4/4 — common
This creature has wither as long as you control a green creature. (It deals damage to creatures in the form of -1/-1 counters.)
This creature has vigilance as long as you control a white creature.

## Marshals' Pathcruiser
{3} — Artifact — Vehicle — 6/5 — uncommon
When this Vehicle enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
Exhaust — {W}{U}{B}{R}{G}: This Vehicle becomes an artifact creature. Put two +1/+1 counters on it. (Activate each exhaust ability only once.)
Crew 5

## Sylvia Brightspear
{2}{W} — Legendary Creature — Human Knight — 2/2 — rare
Partner with Khorvath Brightflame (When this creature enters, target player may put Khorvath into their hand from their library, then shuffle.)
Double strike
Dragons your team controls have double strike.

## Ravine Raider
{B} — Creature — Lizard Rogue — 1/1 — common
Menace (This creature can't be blocked except by two or more creatures.)
{1}{B}: This creature gets +1/+1 until end of turn.

## Captain Pike, Fullness of Time
{1}{G}{G} — Legendary Creature — Human Officer Scout — */* — rare
Strange new worlds — Captain Pike's power and toughness are each equal to the number of differently named lands you control.
You may look at the top card of your library any time.
You may play lands from the top of your library.

## Spined Tyrranax
{4}{G} — Creature — Dinosaur Beast — 5/5 — uncommon
At the beginning of combat on your turn, you may pay {2}{G}. When you do, put a +1/+1 counter on target creature. That creature gains trample until end of turn. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Triceraton Regenta
{2}{W} — Creature — Dinosaur Noble — 2/3 — common
Vigilance (Attacking doesn't cause this creature to tap.)
Whenever this creature attacks, untap up to one other target creature.

## Another Chance
{2}{B} — Instant — common
You may mill two cards. Then return up to two creature cards from your graveyard to your hand. (To mill two cards, put the top two cards of your library into your graveyard.)

## Restock
{3}{G}{G} — Sorcery — uncommon
Return two target cards from your graveyard to your hand. Exile Restock.

## Leaf Arrow
{G} — Instant — common
Leaf Arrow deals 3 damage to target creature with flying.

## Toxic Nim
{4}{B}{B} — Creature — Phyrexian Zombie — 4/1 — common
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
{B}: Regenerate this creature.

## Ravenous Necrotitan
{2}{B}{B} — Creature — Phyrexian Horror — 6/6 — uncommon
Corrupted — When this creature enters, sacrifice a creature unless an opponent has three or more poison counters.

## Bladehold War-Whip
{1}{R}{W} — Artifact — Equipment — uncommon
For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.)
Equip abilities you activate of other Equipment cost {1} less to activate.
Equipped creature has double strike.
Equip {3}{R}{W}

## Auntie's Sentence
{1}{B} — Sorcery — common
Choose one —
• Target opponent reveals their hand. You choose a nonland permanent card from it. That player discards that card.
• Target creature gets -2/-2 until end of turn.

## Paroxysm
{1}{R} — Enchantment — Aura — uncommon
Enchant creature
At the beginning of the upkeep of enchanted creature's controller, that player reveals the top card of their library. If that card is a land card, destroy that creature. Otherwise, it gets +3/+3 until end of turn.

## Jihad
{W}{W}{W} — Enchantment — rare
As this enchantment enters, choose a color and an opponent.
White creatures get +2/+1 as long as the chosen player controls a nontoken permanent of the chosen color.
When the chosen player controls no nontoken permanents of the chosen color, sacrifice this enchantment.

## Stensian Sanguinist // Exsanguinate
{1}{B} // {X}{B}{B} — Creature — Vampire Cleric // Sorcery — 2/2 — rare
Whenever you attack, target creature gains deathtouch until end of turn. Whenever that creature deals combat damage to a player this combat, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Each opponent loses X life. You gain life equal to the life lost this way.

## Raving Oni-Slave
{1}{B} — Creature — Ogre Warrior — 3/3 — common
When this creature enters or leaves the battlefield, you lose 3 life if you don't control a Demon.

## Slice in Twain
{2}{G}{G} — Instant — uncommon
Destroy target artifact or enchantment.
Draw a card.

## Gearseeker Serpent
{5}{U}{U} — Creature — Serpent — 5/6 — common
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
{5}{U}: This creature can't be blocked this turn.

## Fists of the Demigod
{1}{B/R} — Enchantment — Aura — common
Enchant creature
As long as enchanted creature is black, it gets +1/+1 and has wither. (It deals damage to creatures in the form of -1/-1 counters.)
As long as enchanted creature is red, it gets +1/+1 and has first strike.

## Cunning Giant
{5}{R} — Creature — Giant — 4/4 — rare
If this creature is unblocked, you may have it assign its combat damage to a creature defending player controls.

## The Eternity Elevator
{5} — Legendary Artifact — Spacecraft — rare
{T}: Add {C}{C}{C}.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery.)
20+ | {T}: Add X mana of any one color, where X is the number of charge counters on The Eternity Elevator.

## Welcoming Vampire
{2}{W} — Creature — Vampire — 2/3 — rare
Flying
Whenever one or more other creatures you control with power 2 or less enter, draw a card. This ability triggers only once each turn.

## Illicit Auction
{3}{R}{R} — Sorcery — rare
Each player may bid life for control of target creature. You start the bidding with a bid of 0. In turn order, each player may top the high bid. The bidding ends if the high bid stands. The high bidder loses life equal to the high bid and gains control of the creature. (This effect lasts indefinitely.)

## Siren Song Lyre
{2} — Artifact — Equipment — uncommon
Equipped creature has "{2}, {T}: Tap target creature."
Equip {2}

## Enter the Avatar State
{W} — Instant — Lesson — uncommon
Until end of turn, target creature you control becomes an Avatar in addition to its other types and gains flying, first strike, lifelink, and hexproof. (A creature with hexproof can't be the target of spells or abilities your opponents control.)

## Minn, Wily Illusionist
{1}{U}{U} — Legendary Creature — Gnome Wizard — 1/3 — rare
Whenever you draw your second card each turn, create a 1/1 blue Illusion creature token with "This token gets +1/+0 for each other Illusion you control."
Whenever an Illusion you control dies, you may put a permanent card with mana value less than or equal to that creature's power from your hand onto the battlefield.

## Armistice
{2}{W} — Enchantment — rare
{3}{W}{W}: You draw a card and target opponent gains 3 life.

## Mystery Key
{1}{U} — Artifact — Equipment — uncommon
When equipped creature deals combat damage to a player, sacrifice this Equipment. If you do, draw three cards.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Foundation Breaker
{3}{G} — Creature — Elemental — 2/2 — uncommon
When this creature enters, you may destroy target artifact or enchantment.
Evoke {1}{G} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Tiana, Ship's Caretaker
{3}{R}{W} — Legendary Creature — Angel Artificer — 3/3 — uncommon
Flying, first strike
Whenever an Aura or Equipment you control is put into a graveyard from the battlefield, you may return that card to its owner's hand at the beginning of the next end step.

## Thoughtweft Gambit
{4}{W/U}{W/U} — Instant — uncommon
Tap all creatures your opponents control and untap all creatures you control.

## Screeching Phoenix
{4}{R}{R} — Creature — Phoenix — 4/4 — rare
Flying
{2}{R}: Creatures you control get +1/+0 until end of turn.

## Evangel of Synthesis
{U}{B} — Creature — Phyrexian Human Cleric — 2/3 — uncommon
When this creature enters, draw a card, then discard a card.
As long as you've drawn two or more cards this turn, this creature gets +1/+0 and has menace.

## Temporal Intervention
{2}{B} — Sorcery — common
Void — This spell costs {2} less to cast if a nonland permanent left the battlefield this turn or a spell was warped this turn.
Target opponent reveals their hand. You choose a nonland card from it. That player discards that card.

## Shinen of Flight's Wings
{4}{U} — Creature — Spirit — 3/3 — common
Flying
Channel — {U}, Discard this card: Target creature gains flying until end of turn.

## Lonesome Unicorn // Rider in Need
{4}{W} // {2}{W} — Creature — Unicorn // Sorcery — Adventure — 3/3 — common
Vigilance // Create a 2/2 white Knight creature token with vigilance. (Then exile this card. You may cast the creature later from exile.)

## Mogg Squad
{1}{R} — Creature — Goblin — 3/3 — uncommon
This creature gets -1/-1 for each other creature on the battlefield.

## Sword of Forge and Frontier
{3} — Artifact — Equipment — mythic
Equipped creature gets +2/+2 and has protection from red and from green.
Whenever equipped creature deals combat damage to a player, exile the top two cards of your library. You may play those cards this turn. You may play an additional land this turn.
Equip {2}

## Everglove Courier
{2}{G} — Creature — Elf — 2/1 — uncommon
You may choose not to untap this creature during your untap step.
{2}{G}, {T}: Target Elf creature gets +2/+2 and has trample for as long as this creature remains tapped.

## Figure of Fable
{G/W} — Creature — Kithkin — 1/1 — rare
{G/W}: This creature becomes a Kithkin Scout with base power and toughness 2/3.
{1}{G/W}{G/W}: If this creature is a Scout, it becomes a Kithkin Soldier with base power and toughness 4/5.
{3}{G/W}{G/W}{G/W}: If this creature is a Soldier, it becomes a Kithkin Avatar with base power and toughness 7/8 and protection from each of your opponents.

## Emmara, Soul of the Accord
{G}{W} — Legendary Creature — Elf Cleric — 2/2 — rare
Whenever Emmara becomes tapped, create a 1/1 white Soldier creature token with lifelink.

## Venom, Deadly Devourer
{2}{B}{G} — Legendary Creature — Symbiote Villain — 4/4 — rare
Vigilance, menace
{3}: Exile target creature card from a graveyard. When you do, put X +1/+1 counters on target Symbiote, where X is the exiled card's toughness.

## Lord of the Void
{4}{B}{B}{B} — Creature — Demon — 7/7 — mythic
Flying
Whenever this creature deals combat damage to a player, exile the top seven cards of that player's library, then put a creature card from among them onto the battlefield under your control.

## Provoke the Trolls
{3}{R} — Instant — uncommon
Provoke the Trolls deals 3 damage to any target. If a creature is dealt damage this way, it gets +5/+0 until end of turn.

## Planar Overlay
{2}{U} — Sorcery — rare
Each player chooses a land they control of each basic land type. Return those lands to their owners' hands.

## Wily Goblin
{R}{R} — Creature — Goblin Pirate — 1/1 — uncommon
When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Ugin's Nexus
{5} — Legendary Artifact — mythic
If a player would begin an extra turn, that player skips that turn instead.
If Ugin's Nexus would be put into a graveyard from the battlefield, instead exile it and take an extra turn after this one.

## Battlegate Mimic
{1}{R/W} — Creature — Shapeshifter — 2/1 — common
Whenever you cast a spell that's both red and white, this creature has base power and toughness 4/2 until end of turn and gains first strike until end of turn.

## Crumbling Sanctuary
{5} — Artifact — rare
If damage would be dealt to a player, that player exiles that many cards from the top of their library instead.

## Vampire Soulcaller
{4}{B} — Creature — Vampire Warlock — 3/2 — common
Flying
This creature can't block.
When this creature enters, return target creature card from your graveyard to your hand.

## Tree of Perdition
{3}{B} — Creature — Plant — 0/13 — mythic
Defender
{T}: Exchange target opponent's life total with this creature's toughness.

## Fallen Ideal
{2}{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has flying and "Sacrifice a creature: This creature gets +2/+1 until end of turn."
When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

## Edgewalker
{1}{W}{B} — Creature — Human Cleric — 2/2 — uncommon
Cleric spells you cast cost {W}{B} less to cast. This effect reduces only the amount of colored mana you pay. (For example, if you cast a Cleric spell with mana cost {1}{W}, it costs {1} to cast.)

## Unyielding Krumar
{3}{B} — Creature — Orc Warrior — 3/3 — common
{1}{W}: This creature gains first strike until end of turn.

## Perfected Theory
{U} — Instant — uncommon
Choose one —
• Target creature has base power and toughness 1/1 until end of turn.
• Target creature has base power and toughness 4/5 until end of turn.

## Killing Wave
{X}{B} — Sorcery — uncommon
For each creature, its controller sacrifices it unless they pay X life.

## Flesh Reaver
{1}{B} — Creature — Phyrexian Horror — 4/4 — uncommon
Whenever this creature deals damage to a creature or opponent, this creature deals that much damage to you.

## Nahiri, Heir of the Ancients
{2}{R}{W} — Legendary Planeswalker — Nahiri — mythic
+1: Create a 1/1 white Kor Warrior creature token. You may attach an Equipment you control to it.
−2: Look at the top six cards of your library. You may reveal a Warrior or Equipment card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
−3: Nahiri deals damage to target creature or planeswalker equal to twice the number of Equipment you control.

## Nadier's Nightblade
{2}{B} — Creature — Elf Warrior — 1/3 — uncommon
Whenever a token you control leaves the battlefield, each opponent loses 1 life and you gain 1 life.

## Purelace
{W} — Instant — rare
Target spell or permanent becomes white. (Mana symbols on that permanent remain unchanged.)

## Abomination of Llanowar
{1}{B}{G} — Legendary Creature — Elf Horror — */* — uncommon
Vigilance; menace (This creature can't be blocked except by two or more creatures.)
Abomination of Llanowar's power and toughness are each equal to the number of Elves you control plus the number of Elf cards in your graveyard.

## Galvanic Bombardment
{R} — Instant — common
Galvanic Bombardment deals X damage to target creature, where X is 2 plus the number of cards named Galvanic Bombardment in your graveyard.

## Dwarven Mauler
{R} — Creature — Dwarf Warrior — 2/1 — uncommon
Equip abilities you activate that target this creature cost {2} less to activate.

## Ephara's Radiance
{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature has "{1}{W}, {T}: You gain 3 life."

## Strategic Planning
{1}{U} — Sorcery — common
Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

## Diligent Zookeeper
{3}{G} — Creature — Human Citizen Ally — 4/4 — rare
Each non-Human creature you control gets +1/+1 for each of its creature types, to a maximum of 10.

## Izoni, Thousand-Eyed
{2}{B}{B}{G}{G} — Legendary Creature — Elf Shaman — 2/3 — rare
Undergrowth — When Izoni enters, create a 1/1 black and green Insect creature token for each creature card in your graveyard.
{B}{G}, Sacrifice another creature: You gain 1 life and draw a card.

## Startle
{1}{U} — Instant — common
Target creature gets -2/-0 until end of turn. Create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)
Draw a card.

## Apprentice Wizard
{1}{U}{U} — Creature — Human Wizard — 0/1 — common
{U}, {T}: Add {C}{C}{C}.

## Stone-Tongue Basilisk
{4}{G}{G}{G} — Creature — Basilisk — 4/5 — rare
Whenever this creature deals combat damage to a creature, destroy that creature at end of combat.
Threshold — As long as there are seven or more cards in your graveyard, all creatures able to block this creature do so.

## Sabotender
{1}{R} — Creature — Plant — 2/1 — common
Reach
Landfall — Whenever a land you control enters, this creature deals 1 damage to each opponent.

## Vorel of the Hull Clade
{1}{G}{U} — Legendary Creature — Human Merfolk — 1/4 — rare
{G}{U}, {T}: Double the number of each kind of counter on target artifact, creature, or land.

## Storm, Shaker of Skies
{4}{G}{G} — Legendary Creature — Mutant Hero — 4/3 — uncommon
Flying
When Storm enters, destroy up to one target artifact, enchantment, or creature with flying.

## Battle of Frost and Fire
{3}{U}{R} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — This Saga deals 4 damage to each non-Giant creature and each planeswalker.
II — Scry 3.
III — Whenever you cast a spell with mana value 5 or greater this turn, draw two cards, then discard a card.

## Goldberry, River-Daughter
{1}{U} — Legendary Creature — Nymph — 1/3 — rare
{T}: Move a counter of each kind not on Goldberry from another target permanent you control onto Goldberry.
{U}, {T}: Move one or more counters from Goldberry onto another target permanent you control. If you do, draw a card.

## Cyclical Evolution
{3}{G}{G} — Sorcery — uncommon
Target creature gets +3/+3 until end of turn. Exile Cyclical Evolution with three time counters on it.
Suspend 3—{2}{G} (Rather than cast this card from your hand, you may pay {2}{G} and exile it with three time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

## Angel of Flight Alabaster
{4}{W} — Creature — Angel — 4/4 — rare
Flying
At the beginning of your upkeep, return target Spirit card from your graveyard to your hand.

## Mark of Mutiny
{2}{R} — Sorcery — common
Gain control of target creature until end of turn. Put a +1/+1 counter on it and untap it. That creature gains haste until end of turn. (It can attack and {T} this turn.)

## Inspired Fire
{3}{R} — Instant — common
This spell costs {1} less to cast for each card you've drawn this turn.
Inspired Fire deals 4 damage to target creature.

## Angrath's Ambusher
{2}{B} — Creature — Orc Pirate — 2/3 — uncommon
This creature gets +2/+0 as long as you control an Angrath planeswalker.

## Sharktocrab
{2}{G}{U} — Creature — Shark Octopus Crab — 4/4 — uncommon
{2}{G}{U}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
Whenever one or more +1/+1 counters are put on this creature, tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.

## Midvast Protector
{3}{W} — Creature — Human Wizard — 2/3 — common
When this creature enters, target creature you control gains protection from the color of your choice until end of turn.

## Blitz Leech
{5}{B} — Creature — Leech — 5/2 — common
Flash
When this creature enters, target creature an opponent controls gets -2/-2 until end of turn. Remove all counters from that creature.

## Crypt Ripper
{2}{B}{B} — Creature — Shade — 2/2 — common
Haste
{B}: This creature gets +1/+1 until end of turn.

## Shade's Form
{1}{B}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature has "{B}: This creature gets +1/+1 until end of turn."
When enchanted creature dies, return that card to the battlefield under your control.

## Honor Guard
{W} — Creature — Human Soldier — 1/1 — common
{W}: This creature gets +0/+1 until end of turn.

## Kitchen Finks
{1}{G/W}{G/W} — Creature — Ouphe — 3/2 — uncommon
When this creature enters, you gain 2 life.
Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Abigale, Eloquent First-Year
{W/B}{W/B} — Legendary Creature — Bird Bard — 1/1 — rare
Flying, first strike, lifelink
When Abigale enters, up to one other target creature loses all abilities. Put a flying counter, a first strike counter, and a lifelink counter on that creature.

## Hagra Crocodile
{3}{B} — Creature — Crocodile — 3/1 — common
This creature can't block.
Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.

## Yotia Declares War
{1}{R} — Enchantment — Saga — uncommon
Read ahead (Choose a chapter and start with that many lore counters. Add one after your draw step. Skipped chapters don't trigger. Sacrifice after III.)
I — Create a 0/2 colorless Thopter artifact creature token with flying named Ornithopter.
II — Tap any number of untapped artifacts you control. When you do, this Saga deals that much damage to target creature or planeswalker.
III — Up to one target artifact you control becomes an artifact creature with base power and toughness 4/4 until end of turn.

## Venerated Rotpriest
{G} — Creature — Phyrexian Druid — 1/2 — rare
Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
Whenever a creature you control becomes the target of a spell, target opponent gets a poison counter.

## Riptide Gearhulk
{1}{W}{W}{U}{U} — Artifact Creature — Construct — 2/5 — mythic
Double strike
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, for each opponent, put up to one target nonland permanent that player controls into its owner's library third from the top.

## Geosurge
{R}{R}{R}{R} — Sorcery — uncommon
Add {R}{R}{R}{R}{R}{R}{R}. Spend this mana only to cast artifact or creature spells.

## Infernal Vessel
{2}{B} — Creature — Human Cleric — 2/1 — uncommon
When this creature dies, if it wasn't a Demon, return it to the battlefield under its owner's control with two +1/+1 counters on it. It's a Demon in addition to its other types.

## Myr Matrix
{5} — Artifact — rare
Indestructible (Effects that say "destroy" don't destroy this artifact.)
Myr creatures get +1/+1.
{5}: Create a 1/1 colorless Myr artifact creature token.

## Gimli's Axe
{2}{R} — Artifact — Equipment — common
Equipped creature gets +3/+0.
As long as equipped creature is legendary, it has menace. (It can't be blocked except by two or more creatures.)
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Stirring Address
{1}{W} — Instant — common
Target creature you control gets +2/+2 until end of turn.
Overload {5}{W} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Uhura, Xenolinguist
{4}{U} — Legendary Creature — Human Officer — 3/4 — rare
Whenever a non-Human creature enters, you may pay {1}. If you do, draw a card.

## Hate Weaver
{1}{B} — Creature — Zombie Wizard — 2/1 — uncommon
{2}: Target blue or red creature gets +1/+0 until end of turn.

## Throne of the Grim Captain // The Grim Captain
{2} — Legendary Artifact // Legendary Creature — Skeleton Spirit Pirate — rare
{T}: Mill two cards.
Craft with a Dinosaur, a Merfolk, a Pirate, and a Vampire {4} ({4}, Exile this artifact, Exile the four from among permanents you control and/or cards in your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Menace, trample, lifelink, hexproof
Whenever The Grim Captain attacks, each opponent sacrifices a nonland permanent of their choice. Then you may put an exiled creature card used to craft The Grim Captain onto the battlefield under your control tapped and attacking.

## Gravel Slinger
{3}{W} — Creature — Human Soldier — 1/3 — common
{T}: This creature deals 1 damage to target attacking or blocking creature.
Morph {1}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Serpent's Gift
{2}{G} — Instant — common
Target creature gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy it.)

## Fuel for the Cause
{2}{U}{U} — Instant — common
Counter target spell, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Gerrard's Verdict
{W}{B} — Sorcery — uncommon
Target player discards two cards. You gain 3 life for each land card discarded this way.

## Hypnotic Specter
{1}{B}{B} — Creature — Specter — 2/2 — rare
Flying
Whenever this creature deals damage to an opponent, that player discards a card at random.

## Aerial Assault
{2}{W} — Sorcery — common
Destroy target tapped creature. You gain 1 life for each creature you control with flying.

## Demolish
{3}{R} — Sorcery — common
Destroy target artifact or land.

## Death Pit Offering
{2}{B}{B} — Enchantment — rare
When this enchantment enters, sacrifice all creatures you control.
Creatures you control get +2/+2.

## Leech Fanatic
{1}{B} — Creature — Human Warlock — 2/2 — common
During your turn, this creature has lifelink.

## Billowing Shriekmass
{3}{B} — Creature — Spirit — 2/3 — uncommon
Flying
When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
Threshold — This creature gets +2/+1 as long as there are seven or more cards in your graveyard.

## Inspired Tinkering
{4}{R} — Sorcery — uncommon
Exile the top three cards of your library. Until the end of your next turn, you may play those cards.
Create three Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

## Vantress Paladin
{3}{U} — Creature — Human Knight — 2/2 — common
Flying
Adamant — If at least three blue mana was spent to cast this spell, this creature enters with a +1/+1 counter on it.

## Iridescent Tiger
{4}{R} — Creature — Cat — 3/4 — uncommon
When this creature enters, if you cast it, add {W}{U}{B}{R}{G}.

## Soul Collector
{3}{B}{B} — Creature — Vampire — 3/4 — special
Flying
Whenever a creature dealt damage by this creature this turn dies, return that card to the battlefield under your control.
Morph {B}{B}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Mocking Sprite
{2}{U} — Creature — Faerie Rogue — 2/1 — common
Flying
Instant and sorcery spells you cast cost {1} less to cast.

## Conduit of Ruin
{6} — Creature — Eldrazi — 5/5 — rare
When you cast this spell, you may search your library for a colorless creature card with mana value 7 or greater, reveal it, then shuffle and put that card on top.
The first creature spell you cast each turn costs {2} less to cast.

## Cobra Trap
{4}{G}{G} — Instant — Trap — uncommon
If a noncreature permanent under your control was destroyed this turn by a spell or ability an opponent controlled, you may pay {G} rather than pay this spell's mana cost.
Create four 1/1 green Snake creature tokens.

## Immovable Rod
{W} — Artifact — rare
You may choose not to untap this artifact during your untap step.
Whenever this artifact becomes untapped, venture into the dungeon.
{3}{W}, {T}: For as long as this artifact remains tapped, another target permanent loses all abilities and can't attack or block.

## Inspired Tethermage
{2}{G} — Creature — Elf Warrior — 3/2 — common
Whenever you put one or more loyalty counters on a planeswalker, put a +1/+1 counter on this creature.
{6}: Empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

## Chira, All In
{3}{R} — Legendary Creature — Human Rogue — 3/3 — rare
Whenever you discard one or more cards at random, select one or more targets at random, choose one or more modes at random, flip one or more coins, or roll one or more dice, put a +1/+1 counter on Chira and create a tapped Treasure token.

## The Mightstone and Weakstone
{5} — Legendary Artifact — Powerstone — rare
When The Mightstone and Weakstone enters, choose one —
• Draw two cards.
• Target creature gets -5/-5 until end of turn.
{T}: Add {C}{C}. This mana can't be spent to cast nonartifact spells.
(Melds with Urza, Lord Protector.)

## Crumble to Dust
{3}{R} — Sorcery — uncommon
Devoid (This card has no color.)
Exile target nonbasic land. Search its controller's graveyard, hand, and library for any number of cards with the same name as that land and exile them. Then that player shuffles.

## True Love's Kiss
{2}{W}{W} — Instant — common
Exile target artifact or enchantment.
Draw a card.

## Shadowbeast Sighting
{3}{G} — Sorcery — common
Create a 4/4 green Beast creature token.
Flashback {6}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Necromancy
{2}{B} — Enchantment — uncommon
You may cast this spell as though it had flash. If you cast it any time a sorcery couldn't have been cast, the controller of the permanent it becomes sacrifices it at the beginning of the next cleanup step.
When this enchantment enters, if it's on the battlefield, it becomes an Aura with "enchant creature put onto the battlefield with Necromancy." Put target creature card from a graveyard onto the battlefield under your control and attach this enchantment to it. When this enchantment leaves the battlefield, that creature's controller sacrifices it.

## Getaway Glamer
{W} — Instant — uncommon
Spree (Choose one or more additional costs.)
+ {1} — Exile target nontoken creature. Return it to the battlefield under its owner's control at the beginning of the next end step.
+ {2} — Destroy target creature if no other creature has greater power.

## Perilous Shadow
{2}{B}{B} — Creature — Insect Shade — 0/4 — common
{1}{B}: This creature gets +2/+2 until end of turn.

## Grim Repriser
{B}{R} — Creature — Zombie Bard — 2/2 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
{B}{R}: Return this card from your graveyard to the battlefield with a finality counter on it. Activate only if an opponent has been dealt noncombat damage this turn. (If a creature with a finality counter on it would die, exile it instead.)
