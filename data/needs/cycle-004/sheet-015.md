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

## Lurking Skirge
{1}{B} — Enchantment — rare
When a creature is put into an opponent's graveyard from the battlefield, if this permanent is an enchantment, it becomes a 3/2 Phyrexian Imp creature with flying.

## Aim for the Head
{2}{B} — Sorcery — common
Choose one —
• Exile target Zombie.
• Target opponent exiles two cards from their hand.

## Balmor, Battlemage Captain
{U}{R} — Legendary Creature — Bird Wizard — 1/3 — uncommon
Flying
Whenever you cast an instant or sorcery spell, creatures you control get +1/+0 and gain trample until end of turn.

## Mystic Crusader
{1}{W}{W} — Creature — Human Nomad Mystic — 2/1 — rare
Protection from black and from red
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1 and has flying.

## Akroan Horse
{4} — Artifact Creature — Horse — 0/4 — rare
Defender
When this creature enters, an opponent gains control of it.
At the beginning of your upkeep, each opponent creates a 1/1 white Soldier creature token.

## Specter's Wail
{1}{B} — Sorcery — common
Target player discards a card at random.

## It of the Horrid Swarm
{8} — Creature — Eldrazi Insect — 4/4 — common
Emerge {6}{G} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When you cast this spell, create two 1/1 green Insect creature tokens.

## Lash Out
{1}{R} — Instant — common
Lash Out deals 3 damage to target creature. Clash with an opponent. If you win, Lash Out deals 3 damage to that creature's controller. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Mogg Fanatic
{R} — Creature — Goblin — 1/1 — common
Sacrifice this creature: It deals 1 damage to any target.

## Purple Dragon Punks
{1}{R} — Creature — Human Rogue — 2/2 — common
{T}: Add {R}. Spend this mana only to cast an artifact spell or to activate an ability.

## Subterranean Tremors
{X}{R} — Sorcery — mythic
Subterranean Tremors deals X damage to each creature without flying. If X is 4 or more, destroy all artifacts. If X is 8 or more, create an 8/8 red Lizard creature token.

## Aetherstream Leopard
{2}{G} — Creature — Cat — 2/3 — common
Trample
When this creature enters, you get {E} (an energy counter).
Whenever this creature attacks, you may pay {E}. If you do, it gets +2/+0 until end of turn.

## Spite of Mogis
{R} — Sorcery — uncommon
Spite of Mogis deals damage to target creature equal to the number of instant and sorcery cards in your graveyard. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Founding of Omashu
{2}{R} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Create two 1/1 white Ally creature tokens.
II — You may discard a card. If you do, draw a card.
III — Creatures you control get +1/+0 until end of turn.

## Benthic Djinn
{2}{U}{B} — Creature — Djinn — 5/3 — rare
Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
At the beginning of your upkeep, you lose 2 life.

## Goma Fada Vanguard
{1}{R} — Creature — Human Warrior — 2/2 — uncommon
Whenever this creature attacks, target creature an opponent controls with power less than or equal to the number of Warriors you control can't block this turn.

## Ley Line
{3}{G} — Enchantment — uncommon
At the beginning of each player's upkeep, that player may put a +1/+1 counter on target creature of their choice.

## Giant Opportunity
{2}{G} — Sorcery — uncommon
You may sacrifice two Foods. If you do, create a 7/7 green Giant creature token. Otherwise, create three Food tokens. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Gilraen, Dúnedain Protector
{2}{W} — Legendary Creature — Human Noble — 2/3 — rare
{2}, {T}: Exile another target creature you control. You may return that card to the battlefield under its owner's control. If you don't, at the beginning of the next end step, return that card to the battlefield under its owner's control with a vigilance counter and a lifelink counter on it.

## Necromancer's Stockpile
{1}{B} — Enchantment — rare
{1}{B}, Discard a creature card: Draw a card. If the discarded card was a Zombie card, create a tapped 2/2 black Zombie creature token.

## Immoral Bargain
{1}{B}{G} — Sorcery — rare
As an additional cost to cast this spell, sacrifice X creatures.
Destroy X target nonland permanents.

## Zell Dincht
{2}{R} — Legendary Creature — Human Monk — 0/3 — rare
You may play an additional land on each of your turns.
Zell Dincht gets +1/+0 for each land you control.
At the beginning of your end step, return a land you control to its owner's hand.

## Academy Manufactor
{3} — Artifact Creature — Assembly-Worker — 1/3 — rare
If you would create a Clue, Food, or Treasure token, instead create one of each.

## Mists of Littjara
{1}{U} — Enchantment — Aura — common
Flash
Enchant creature or Vehicle
Enchanted creature gets -3/-0.

## Sigurd, Jarl of Ravensthorpe
{R}{G}{W} — Legendary Creature — Human Warrior — 3/3 — rare
Vigilance, trample, lifelink
Boast — {1}: Put a lore counter on target Saga you control or remove one from it. (Activate only if this creature attacked this turn and only once each turn.)
Whenever you put a lore counter on a Saga you control, put a +1/+1 counter on up to one other target creature.

## Bellowing Saddlebrute
{3}{B} — Creature — Orc Warrior — 4/5 — uncommon
Raid — When this creature enters, you lose 4 life unless you attacked this turn.

## Tyranid Harridan
{4}{G}{U} — Creature — Tyranid — 4/4 — rare
Flying, ward {4}
Shrieking Gargoyles — Whenever this creature or another Tyranid you control deals combat damage to a player, create a 1/1 blue Tyranid Gargoyle creature token with flying.

## Deepfathom Skulker
{5}{U} — Creature — Eldrazi — 4/4 — rare
Devoid (This card has no color.)
Whenever a creature you control deals combat damage to a player, you may draw a card.
{3}{C}: Target creature can't be blocked this turn. ({C} represents colorless mana.)

## Fire at Will
{R/W}{R/W}{R/W} — Instant — common
Fire at Will deals 3 damage divided as you choose among one, two, or three target attacking or blocking creatures.

## Rathi Assassin
{2}{B}{B} — Creature — Phyrexian Zombie Mercenary Assassin — 2/2 — rare
{1}{B}{B}, {T}: Destroy target tapped nonblack creature.
{3}, {T}: Search your library for a Mercenary permanent card with mana value 3 or less, put it onto the battlefield, then shuffle.

## Pack Guardian
{2}{G}{G} — Creature — Wolf Spirit — 4/3 — uncommon
Flash
When this creature enters, you may discard a land card. If you do, create a 2/2 green Wolf creature token.

## Foul Imp
{B}{B} — Creature — Imp — 2/2 — common
Flying
When this creature enters, you lose 2 life.

## Roiling Terrain
{2}{R}{R} — Sorcery — common
Destroy target land, then Roiling Terrain deals damage to that land's controller equal to the number of land cards in that player's graveyard.

## Overgrown Zealot
{1}{G} — Creature — Elf Druid — 0/4 — uncommon
{T}: Add one mana of any color.
{T}: Add two mana of any one color. Spend this mana only to turn permanents face up.

## Panic Attack
{2}{R} — Sorcery — common
Up to three target creatures can't block this turn.

## Attrition
{1}{B}{B} — Enchantment — rare
{B}, Sacrifice a creature: Destroy target nonblack creature.

## Mardu Warshrieker
{3}{R} — Creature — Orc Shaman — 3/3 — common
Raid — When this creature enters, if you attacked this turn, add {R}{W}{B}.

## Hollowsage
{3}{B} — Creature — Merfolk Wizard — 2/2 — uncommon
Whenever this creature becomes untapped, you may have target player discard a card.

## Lyev Decree
{1}{W} — Sorcery — common
Detain up to two target creatures your opponents control. (Until your next turn, those creatures can't attack or block and their activated abilities can't be activated.)

## Ayesha Tanaka
{W}{W}{U}{U} — Legendary Creature — Human Artificer — 2/2 — rare
Banding (Any creatures with banding, and up to one without, can attack in a band. Bands are blocked as a group. If any creatures with banding you control are blocking or being blocked by a creature, you divide that creature's combat damage, not its controller, among any of the creatures it's being blocked by or is blocking.)
{T}: Counter target activated ability from an artifact source unless that ability's controller pays {W}. (Mana abilities can't be targeted.)

## Faerie Formation
{4}{U} — Creature — Faerie — 5/4 — rare
Flying
{3}{U}: Create a 1/1 blue Faerie creature token with flying. Draw a card.

## Anthem of Rakdos
{2}{B}{R}{R} — Enchantment — rare
Whenever a creature you control attacks, it gets +2/+0 until end of turn and this enchantment deals 1 damage to you.
Hellbent — As long as you have no cards in hand, if a source you control would deal damage to a permanent or player, it deals double that damage to that permanent or player instead.

## Exotic Pets
{1}{W}{U} — Instant — uncommon
Create two 1/1 blue Fish creature tokens with "This token can't be blocked." Then for each kind of counter among creatures you control, put a counter of that kind on either of those tokens.

## Nalia de'Arnise
{1}{W}{B} — Legendary Creature — Human Rogue — 3/3 — mythic
You may look at the top card of your library any time.
You may cast Cleric, Rogue, Warrior, and Wizard spells from the top of your library.
At the beginning of combat on your turn, if you have a full party, put a +1/+1 counter on each creature you control and those creatures gain deathtouch until end of turn.

## Atlantean Skirmisher
{1}{U} — Creature — Merfolk Rogue — 1/2 — uncommon
Whenever this creature attacks, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

## Palace Familiar
{1}{U} — Creature — Bird — 1/1 — common
Flying
When this creature dies, draw a card.

## Fall to Earth
{4}{W} — Instant — common
Exile target creature. Each player gains 3 life.
Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Quintorius Kand
{3}{R}{W} — Legendary Planeswalker — Quintorius — mythic
Whenever you cast a spell from exile, Quintorius Kand deals 2 damage to each opponent and you gain 2 life.
+1: Create a 3/2 red and white Spirit creature token.
−3: Discover 4.
−6: Exile any number of target cards from your graveyard. Add {R} for each card exiled this way. You may play those cards this turn.

## Lys Alana Informant
{1}{G} — Creature — Elf Scout — 3/1 — common
When this creature enters or dies, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Dosan the Falling Leaf
{1}{G}{G} — Legendary Creature — Human Monk — 2/2 — rare
Players can cast spells only during their own turns.

## Memorial to Glory
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {W}.
{3}{W}, {T}, Sacrifice this land: Create two 1/1 white Soldier creature tokens.

## Meditation Puzzle
{3}{W}{W} — Instant — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
You gain 8 life.

## Mystic Familiar
{1}{W} — Creature — Bird — 1/2 — common
Flying
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1 and has protection from black.

## Cast Down
{1}{B} — Instant — uncommon
Destroy target nonlegendary creature.

## Centaur Rootcaster
{3}{G} — Creature — Centaur Druid — 2/2 — common
Whenever this creature deals combat damage to a player, you may search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

## Kitsune Loreweaver
{1}{W} — Creature — Fox Cleric — 2/1 — common
{1}{W}: This creature gets +0/+X until end of turn, where X is the number of cards in your hand.

## Valkyrior Skyrider
{4}{W} — Creature — God Warrior Hero — 3/4 — common
Flying (This creature can't be blocked except by creatures with flying or reach.)
When this creature enters, you gain 4 life.

## Phyrexian Negator
{2}{B} — Creature — Phyrexian Horror — 5/5 — mythic
Trample
Whenever this creature is dealt damage, sacrifice that many permanents.

## Academy Elite
{3}{U} — Creature — Human Wizard — 0/0 — rare
This creature enters with X +1/+1 counters on it, where X is the number of instant and sorcery cards in all graveyards.
{2}{U}, Remove a +1/+1 counter from this creature: Draw a card, then discard a card.

## Akoum Hellkite
{4}{R}{R} — Creature — Dragon — 4/4 — rare
Flying
Landfall — Whenever a land you control enters, this creature deals 1 damage to any target. If that land is a Mountain, this creature deals 2 damage instead.

## Trollhide
{2}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2 and has "{1}{G}: Regenerate this creature." (The next time the creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Cateran Slaver
{4}{B}{B} — Creature — Horror Mercenary — 5/5 — rare
Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
{5}, {T}: Search your library for a Mercenary permanent card with mana value 5 or less, put it onto the battlefield, then shuffle.

## Impelled Giant
{4}{R}{R} — Creature — Giant Warrior — 3/3 — uncommon
Trample
Tap an untapped red creature you control other than this creature: This creature gets +X/+0 until end of turn, where X is the power of the creature tapped this way.

## Dagger of the Worthy
{2} — Artifact — Equipment — uncommon
Equipped creature gets +2/+0 and has afflict 1. (Whenever it becomes blocked, defending player loses 1 life.)
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Dedicated Martyr
{W} — Creature — Human Cleric — 1/1 — common
{W}, Sacrifice this creature: You gain 3 life.

## Gates of Istfell
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {W}.
{2}{W}{U}{U}, {T}, Sacrifice this land: You gain 2 life and draw two cards.

## Embraal Bruiser
{1}{B} — Creature — Human Warrior — 3/1 — uncommon
This creature enters tapped.
This creature has menace as long as you control an artifact.

## Sprout Swarm
{1}{G} — Instant — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
Create a 1/1 green Saproling creature token.

## Snapping Creeper
{2}{G} — Creature — Plant — 2/3 — common
Landfall — Whenever a land you control enters, this creature gains vigilance until end of turn.

## Savage Smash
{1}{R}{G} — Sorcery — common
Target creature you control gets +2/+2 until end of turn. It fights target creature you don't control. (Each deals damage equal to its power to the other.)

## Entrails Feaster
{B} — Creature — Zombie Cat — 1/1 — rare
At the beginning of your upkeep, you may exile a creature card from a graveyard. If you do, put a +1/+1 counter on this creature. If you don't, tap this creature.

## Sonic Seizure
{R} — Instant — common
As an additional cost to cast this spell, discard a card at random.
Sonic Seizure deals 3 damage to any target.

## Mindwrack Demon
{2}{B}{B} — Creature — Demon — 4/5 — mythic
Flying, trample
When this creature enters, mill four cards.
Delirium — At the beginning of your upkeep, you lose 4 life unless there are four or more card types among cards in your graveyard.

## Champions of the Shoal
{3}{U} — Creature — Merfolk Soldier — 4/6 — rare
As an additional cost to cast this spell, behold a Merfolk and exile it. (Exile a Merfolk you control or a Merfolk card from your hand.)
Whenever this creature enters or becomes tapped, tap up to one target creature and put a stun counter on it.
When this creature leaves the battlefield, return the exiled card to its owner's hand.

## Centaur Nurturer
{3}{G} — Creature — Centaur Druid — 2/4 — common
When this creature enters, you gain 3 life.
{T}: Add one mana of any color.

## Sash and Waistcoat, Unmen
{1}{U} — Legendary Creature — Insect Rogue — 2/2 — rare
Whenever a face-down creature attacks one of your opponents, it can't be blocked this combat.
{3}: Manifest the top card of your library. Any player may activate this ability but only as a sorcery. (To manifest a card, put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

## The Shattered States Era // Nameless Conqueror
{4}{R} — Enchantment — Saga // Enchantment Creature — Human Samurai — common
(As this Saga enters and after your draw step, add a lore counter.)
I — Gain control of target creature until end of turn. Untap it. It gains haste until end of turn.
II — Creatures you control get +1/+0 until end of turn.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Trample, haste

## Sylvok Lifestaff
{1} — Artifact — Equipment — common
Equipped creature gets +1/+0.
Whenever equipped creature dies, you gain 3 life.
Equip {1}

## Serpent of the Pass
{5}{U}{U} — Creature — Serpent — 6/5 — uncommon
If there are three or more Lesson cards in your graveyard, you may cast this spell as though it had flash.
This spell costs {1} less to cast for each noncreature, nonland card in your graveyard.

## Waterfront District
(no cost) — Land — common
This land enters tapped.
{T}: Add {U} or {B}.
{2}{U}{B}, {T}, Sacrifice this land: Draw a card.

## Mardu Skullhunter
{1}{B} — Creature — Human Warrior — 2/1 — common
This creature enters tapped.
Raid — When this creature enters, if you attacked this turn, target opponent discards a card.

## Copy Catchers
{1}{U} — Creature — Faerie — 2/1 — rare
Flying
Whenever you surveil, you may pay {1}{U}. If you do, create a token that's a copy of this creature.

## You Compleat Me
{1}{B}{B} — Sorcery — rare
If your life total is greater than 10, it becomes 10. For the rest of the game, your maximum life total is 10. You get an emblem with "Pay 2 life: Add one mana of any color" and "At the beginning of your upkeep, you draw a card and you lose 1 life."

## Deeproot Historian
{3}{G} — Creature — Merfolk Druid — 3/3 — rare
Merfolk and Druid cards in your graveyard have retrace. (You may cast cards with retrace from your graveyard by discarding a land card in addition to paying their other costs.)

## School Daze
{3}{U}{U} — Instant — uncommon
Choose one —
• Do Homework — Draw three cards.
• Fight Crime — Counter target spell. Draw a card.

## Voice of All
{2}{W}{W} — Creature — Angel — 2/2 — uncommon
Flying
As this creature enters, choose a color.
This creature has protection from the chosen color.

## Cover of Winter
{2}{W} — Snow Enchantment — rare
Cumulative upkeep {S} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it. {S} can be paid with one mana from a snow source.)
If a creature would deal combat damage to you and/or one or more creatures you control, prevent X of that damage, where X is the number of age counters on this enchantment.
{S}: Put an age counter on this enchantment.

## Trickery Charm
{U} — Instant — common
Choose one —
• Target creature gains flying until end of turn.
• Target creature becomes the creature type of your choice until end of turn.
• Look at the top four cards of your library, then put them back in any order.

## Most Valuable Slayer
{3}{R} — Creature — Human Warrior — 2/4 — common
Whenever you attack, target attacking creature gets +1/+0 and gains first strike until end of turn.

## Steeling Stance
{1}{W}{W} — Instant — common
Creatures you control get +1/+1 until end of turn.
Forecast — {W}, Reveal this card from your hand: Target creature gets +1/+1 until end of turn. (Activate only during your upkeep and only once each turn.)

## Angelheart Protector
{2}{W} — Creature — Human Cleric — 3/2 — common
When this creature enters, target creature you control gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Myr Kinsmith
{4} — Artifact Creature — Myr — 3/1 — common
When this creature enters, you may search your library for a Myr card, reveal it, put it into your hand, then shuffle.

## Andradite Leech
{2}{B} — Creature — Leech — 2/2 — rare
Black spells you cast cost {B} more to cast.
{B}: This creature gets +1/+1 until end of turn.

## Vesuvan Drifter
{2}{U} — Creature — Shapeshifter — 2/4 — rare
Flying
You may look at the top card of your library any time.
At the beginning of each combat, you may reveal the top card of your library. If you reveal a creature card this way, this creature becomes a copy of that card until end of turn, except it has flying.

## Vicious Hunger
{B}{B} — Sorcery — common
Vicious Hunger deals 2 damage to target creature and you gain 2 life.

## Gutwrencher Oni
{3}{B}{B} — Creature — Demon Spirit — 5/4 — uncommon
Trample
At the beginning of your upkeep, discard a card if you don't control an Ogre.

## Vessel of Malignity
{1}{B} — Enchantment — common
{1}{B}, Sacrifice this enchantment: Target opponent exiles two cards from their hand. Activate only as a sorcery.

## Verdeloth the Ancient
{4}{G}{G} — Legendary Creature — Treefolk — 4/7 — rare
Kicker {X} (You may pay an additional {X} as you cast this spell.)
Saproling creatures and other Treefolk creatures get +1/+1.
When Verdeloth enters, if it was kicked, create X 1/1 green Saproling creature tokens.

## Boomer Scrapper
{1}{B}{R} — Creature — Human Soldier — 1/1 — rare
Whenever this creature enters or attacks, you lose 1 life and create a Junk token. (It's an artifact with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")
Whenever a token you control leaves the battlefield, put a +1/+1 counter on this creature.

## Mawloc
{X}{R}{G} — Creature — Tyranid — 2/2 — rare
Ravenous (This creature enters with X +1/+1 counters on it. If X is 5 or more, draw a card when it enters.)
Terror from the Deep — When this creature enters, it fights up to one target creature an opponent controls. If that creature would die this turn, exile it instead.

## Kessig Flamebreather
{1}{R} — Creature — Human Shaman — 1/3 — common
Whenever you cast a noncreature spell, this creature deals 1 damage to each opponent.

## Shredder, Unrelenting
{4}{B} — Legendary Creature — Human Ninja — 6/4 — uncommon
Sneak {3}{B} (You may cast this spell for {3}{B} if you also return an unblocked attacker you control to hand during the declare blockers step. He enters tapped and attacking.)
Deathtouch
Whenever Shredder enters or attacks, another target creature you control gains deathtouch until end of turn.

## Borderland Marauder
{1}{R} — Creature — Human Warrior — 1/2 — common
Whenever this creature attacks, it gets +2/+0 until end of turn.

## Planar Cleansing
{3}{W}{W}{W} — Sorcery — rare
Destroy all nonland permanents.

## Crystalline Entity
{8} — Artifact Creature — Elemental — 7/7 — mythic
Flying
When this creature enters, if you cast it, destroy all nonartifact creatures.

## Rooftop Nuisance
{2}{U} — Sorcery — common
Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell and you may choose a new target for the copy.)
Tap target creature. It doesn't untap during its controller's next untap step.
Draw a card.

## Brackwater Elemental
{2}{U} — Creature — Elemental — 4/4 — common
When this creature attacks or blocks, sacrifice it at the beginning of the next end step.
Unearth {2}{U} ({2}{U}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Twinblade Slasher
{G} — Creature — Elf Warrior — 1/1 — uncommon
Wither (This deals damage to creatures in the form of -1/-1 counters.)
{1}{G}: This creature gets +2/+2 until end of turn. Activate only once each turn.

## Dralnu's Pet
{1}{U}{U} — Creature — Shapeshifter — 2/2 — rare
Kicker—{2}{B}, Discard a creature card. (You may pay {2}{B} and discard a creature card in addition to any other costs as you cast this spell.)
If this creature was kicked, it enters with flying and with X +1/+1 counters on it, where X is the discarded card's mana value.

## Deathspore Thallid
{1}{B} — Creature — Zombie Fungus — 1/1 — common
At the beginning of your upkeep, put a spore counter on this creature.
Remove three spore counters from this creature: Create a 1/1 green Saproling creature token.
Sacrifice a Saproling: Target creature gets -1/-1 until end of turn.

## Byrke, Long Ear of the Law
{4}{G}{W} — Legendary Creature — Rabbit Soldier — 4/4 — mythic
Vigilance
When Byrke enters, put a +1/+1 counter on each of up to two target creatures.
Whenever a creature you control with a +1/+1 counter on it attacks, double the number of +1/+1 counters on it.

## Ravener
{X}{G}{U} — Creature — Tyranid — 0/0 — rare
Flash
Ravenous (This creature enters with X +1/+1 counters on it. If X is 5 or more, draw a card when it enters.)
When this creature enters, target creature attacks target opponent this turn if able.

## Monk Gyatso
{3}{W} — Legendary Creature — Human Monk — 3/3 — rare
Whenever another creature you control becomes the target of a spell or ability, you may airbend that creature. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)

## Razorgrass Screen
{1} — Artifact Creature — Wall — 2/1 — common
Defender (This creature can't attack.)
This creature blocks each combat if able.

## Choking Vines
{X}{G} — Instant — common
Cast this spell only during the declare blockers step.
X target attacking creatures become blocked. Choking Vines deals 1 damage to each of those creatures. (This spell works on creatures that can't be blocked.)

## Shimmercreep
{4}{B} — Creature — Elemental — 3/5 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Vivid — When this creature enters, each opponent loses X life and you gain X life, where X is the number of colors among permanents you control.

## Mammoth Bellow
{2}{G}{U}{R} — Sorcery — uncommon
Create a 5/5 green Elephant creature token.
Harmonize {5}{G}{U}{R} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

## Invasion of Segovia // Caetus, Sea Tyrant of Segovia
{2}{U} — Battle — Siege // Legendary Creature — Serpent — rare
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, create two 1/1 blue Kraken creature tokens with trample. // Noncreature spells you cast have convoke. (Your creatures can help cast those spells. Each creature you tap while casting a noncreature spell pays for {1} or one mana of that creature's color.)
At the beginning of your end step, untap up to four target creatures.

## The Nipton Lottery
{2}{B}{R} — Sorcery — rare
Choose a creature at random. You gain control of that creature until end of turn. Untap it. It gains haste until end of turn. Then destroy all other creatures.

## Elemental Mastery
{3}{R} — Enchantment — Aura — rare
Enchant creature
Enchanted creature has "{T}: Create X 1/1 red Elemental creature tokens with haste, where X is this creature's power. Exile them at the beginning of the next end step."

## Devouring Greed
{2}{B}{B} — Sorcery — Arcane — uncommon
As an additional cost to cast this spell, you may sacrifice any number of Spirits.
Target player loses 2 life plus 2 life for each Spirit sacrificed this way. You gain that much life.

## Krenko, Tin Street Kingpin
{2}{R} — Legendary Creature — Goblin — 1/2 — rare
Whenever Krenko attacks, put a +1/+1 counter on it, then create a number of 1/1 red Goblin creature tokens equal to Krenko's power.

## Myr Propagator
{3} — Artifact Creature — Myr — 1/1 — rare
{3}, {T}: Create a token that's a copy of this creature.

## Heckling Fiends
{2}{R} — Creature — Devil — 2/2 — uncommon
{2}{R}: Target creature attacks this turn if able.

## Itzquinth, Firstborn of Gishath
{R}{G} — Legendary Creature — Dinosaur — 2/3 — uncommon
Haste
When Itzquinth enters, you may pay {2}. When you do, target Dinosaur you control deals damage equal to its power to another target creature.

## Avalanche Riders
{3}{R} — Creature — Human Nomad — 2/2 — special
Haste
Echo {3}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature enters, destroy target land.

## Thopter Architect
{3}{W} — Creature — Human Artificer — 2/3 — uncommon
Whenever an artifact you control enters, target creature gains flying until end of turn.

## Zimone's Experiment
{3}{G} — Sorcery — uncommon
Look at the top five cards of your library. You may reveal up to two creature and/or land cards from among them, then put the rest on the bottom of your library in a random order. Put all land cards revealed this way onto the battlefield tapped and put all creature cards revealed this way into your hand.

## Thundering Sparkmage
{3}{R} — Creature — Human Wizard — 2/2 — uncommon
When this creature enters, it deals X damage to target creature or planeswalker, where X is the number of creatures in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

## Dosan's Oldest Chant
{4}{G} — Sorcery — common
You gain 6 life.
Draw a card.

## Thoughts of Ruin
{2}{R}{R} — Sorcery — rare
Each player sacrifices a land of their choice for each card in your hand.

## Dispersal Shield
{1}{U} — Instant — common
Counter target spell if its mana value is less than or equal to the greatest mana value among permanents you control.

## The Necrobloom
{1}{W}{B}{G} — Legendary Creature — Plant — 2/7 — rare
Landfall — Whenever a land you control enters, create a 0/1 green Plant creature token. If you control seven or more lands with different names, create a 2/2 black Zombie creature token instead.
Land cards in your graveyard have dredge 2. (You may return a land card from your graveyard to your hand and mill two cards instead of drawing a card.)

## Antiquities on the Loose
{1}{W}{W} — Sorcery — rare
Create two 2/2 red and white Spirit creature tokens. Then if this spell was cast from anywhere other than your hand, put a +1/+1 counter on each Spirit you control.
Flashback {4}{W}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Soul Seizer // Ghastly Haunting
{3}{U}{U} — Creature — Spirit // Enchantment — Aura — 1/3 — uncommon
Flying
When this creature deals combat damage to a player, you may transform it. If you do, attach it to target creature that player controls. // Enchant creature
You control enchanted creature.

## Gravetiller Wurm
{5}{G} — Creature — Wurm — 4/4 — uncommon
Trample
Morbid — This creature enters with four +1/+1 counters on it if a creature died this turn.

## Ainok Wayfarer
{1}{G} — Creature — Dog Scout — 1/1 — common
When this creature enters, mill three cards. You may put a land card from among them into your hand. If you don't, put a +1/+1 counter on this creature. (To mill three cards, put the top three cards of your library into your graveyard.)

## Voracious Fell Beast
{4}{B}{B} — Creature — Drake Beast — 4/4 — uncommon
Flying
When this creature enters, each opponent sacrifices a creature of their choice. Create a Food token for each creature sacrificed this way. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Farsight Ritual
{2}{U}{U} — Instant — rare
Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
Look at the top four cards of your library. If this spell was bargained, look at the top eight cards of your library instead. Put two of them into your hand and the rest on the bottom of your library in a random order.

## Shrieking Affliction
{B} — Enchantment — uncommon
At the beginning of each opponent's upkeep, if that player has one or fewer cards in hand, they lose 3 life.

## Return the Past
{4}{R}{R} — Enchantment — rare
During your turn, each instant and sorcery card in your graveyard has flashback. Its flashback cost is equal to its mana cost.

## Battlemage's Bracers
{2}{R} — Artifact — Equipment — rare
Equipped creature has haste.
Whenever an ability of equipped creature is activated, if it isn't a mana ability, you may pay {1}. If you do, copy that ability. You may choose new targets for the copy.
Equip {2}

## Foreboding Landscape
(no cost) — Land — common
{T}: Add {C}.
{T}, Sacrifice this land: Search your library for a basic Swamp, Forest, or Island card, put it onto the battlefield tapped, then shuffle.
Cycling {B}{G}{U} ({B}{G}{U}, Discard this card: Draw a card.)

## Sevinne's Reclamation
{2}{W} — Sorcery — rare
Return target permanent card with mana value 3 or less from your graveyard to the battlefield. If this spell was cast from a graveyard, you may copy this spell and may choose a new target for the copy.
Flashback {4}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Antler Skulkin
{5} — Artifact Creature — Scarecrow — 3/3 — common
{2}: Target white creature gains persist until end of turn. (When it dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Maulfist Revolutionary
{1}{G}{G} — Creature — Human Warrior — 3/3 — uncommon
Trample
When this creature enters or dies, for each kind of counter on target permanent or player, give that permanent or player another counter of that kind.

## Affectionate Indrik
{5}{G} — Creature — Beast — 4/4 — uncommon
When this creature enters, you may have it fight target creature you don't control. (Each deals damage equal to its power to the other.)

## Eris, Roar of the Storm
{8}{U}{R} — Legendary Creature — Elemental Warlock — 4/4 — mythic
This spell costs {2} less to cast for each different mana value among instant and sorcery cards in your graveyard.
Flying, prowess
Whenever you cast your second spell each turn, create a 4/4 red Dragon Elemental creature token with flying and prowess.

## Joshua, Phoenix's Dominant // Phoenix, Warden of Fire
{1}{R}{W} — Legendary Creature — Human Noble Wizard // Legendary Enchantment Creature — Saga Phoenix — 3/4 — rare
When Joshua enters, discard up to two cards, then draw that many cards.
{3}{R}{W}, {T}: Exile Joshua, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery. // (As this Saga enters and after your draw step, add a lore counter.)
I, II — Rising Flames — Phoenix deals 2 damage to each opponent.
III — Flames of Rebirth — Return any number of target creature cards with total mana value 6 or less from your graveyard to the battlefield. Exile Phoenix, then return it to the battlefield (front face up).
Flying, lifelink

## We Say Thee Nay!
{1}{U} — Instant — Arcane — common
Teamwork 2 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 2 or more.)
Counter target spell unless its controller pays {2}. Counter that spell unless its controller pays {4} instead if this spell was cast using teamwork.

## Ghost Ark
{4} — Artifact — Vehicle — 3/3 — rare
Flying
Repair Barge — Whenever this Vehicle becomes crewed, each artifact creature card in your graveyard gains unearth {3} until end of turn.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Coordinated Maneuver
{1}{W} — Instant — common
Choose one —
• Coordinated Maneuver deals damage equal to the number of creatures you control to target creature or planeswalker.
• Destroy target enchantment.

## Whirlwind, Killer Cyclone
{2}{R} — Legendary Creature — Mutant Villain — 2/3 — uncommon
Haste
Whenever one or more creatures you control that entered this turn attack a player, target creature that player controls can't block this turn.

## Lay Waste
{3}{R} — Sorcery — common
Destroy target land.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Jackdaw Savior
{2}{W} — Creature — Bird Cleric — 3/1 — rare
Flying
Whenever this creature or another creature you control with flying dies, return another target creature card with lesser mana value from your graveyard to the battlefield.

## Spirit Loop
{1}{W} — Enchantment — Aura — uncommon
Enchant creature you control
Whenever enchanted creature deals damage, you gain that much life.
When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

## Master of Waves
{3}{U} — Creature — Merfolk Wizard — 2/1 — mythic
Protection from red
Elemental creatures you control get +1/+1.
When this creature enters, create a number of 1/0 blue Elemental creature tokens equal to your devotion to blue. (Each {U} in the mana costs of permanents you control counts toward your devotion to blue.)

## Silkwrap
{1}{W} — Enchantment — uncommon
When this enchantment enters, exile target creature with mana value 3 or less an opponent controls until this enchantment leaves the battlefield. (That creature returns under its owner's control.)

## Incendiary
{R} — Enchantment — Aura — uncommon
Enchant creature
At the beginning of your upkeep, you may put a fuse counter on this Aura.
When enchanted creature dies, this Aura deals X damage to any target, where X is the number of fuse counters on this Aura.

## Reaper's Talisman
{B} — Artifact — Equipment — uncommon
Whenever equipped creature attacks, it gains deathtouch until end of turn.
Whenever equipped creature attacks alone, defending player loses 2 life and you gain 2 life.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Guild Thief
{1}{U} — Creature — Orc Rogue — 1/1 — uncommon
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.
Cunning Action — {3}{U}: This creature can't be blocked this turn.

## Guardian of the Ages
{7} — Artifact Creature — Golem — 7/7 — rare
Defender (This creature can't attack.)
When a creature attacks you or a planeswalker you control, if this creature has defender, it loses defender and gains trample.

## Sunweb
{3}{W} — Creature — Wall — 5/6 — rare
Defender (This creature can't attack.)
Flying
This creature can't block creatures with power 2 or less.

## Eye of Nowhere
{U}{U} — Sorcery — Arcane — common
Return target permanent to its owner's hand.

## Firescreamer
{3}{B} — Creature — Kavu — 2/2 — common
{R}: This creature gets +1/+0 until end of turn.

## Narset's Rebuke
{4}{R} — Instant — common
Narset's Rebuke deals 5 damage to target creature. Add {U}{R}{W}. If that creature would die this turn, exile it instead.

## Induce Despair
{2}{B} — Instant — common
As an additional cost to cast this spell, reveal a creature card from your hand.
Target creature gets -X/-X until end of turn, where X is the revealed card's mana value.

## Localized Destruction
{3}{W}{W} — Sorcery — rare
You get {E} (an energy counter), then you may pay one or more {E}. If you do, each creature you control with power equal to the amount of {E} paid this way gains indestructible until end of turn.
Destroy all creatures.

## Siren of the Silent Song
{1}{U}{B} — Creature — Zombie Siren — 2/1 — uncommon
Flying
Inspired — Whenever this creature becomes untapped, each opponent discards a card, then each opponent mills a card.

## Blood Speaker
{3}{B} — Creature — Ogre Shaman — 3/2 — uncommon
At the beginning of your upkeep, you may sacrifice this creature. If you do, search your library for a Demon card, reveal that card, put it into your hand, then shuffle.
Whenever a Demon you control enters, return this card from your graveyard to your hand.

## Contagious Vorrac
{2}{G} — Creature — Phyrexian Boar Beast — 3/3 — common
When this creature enters, look at the top four cards of your library. You may reveal a land card from among them and put it into your hand. Put the rest on the bottom of your library in a random order. If you didn't put a card into your hand this way, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Dakmor Ghoul
{2}{B}{B} — Creature — Zombie — 2/2 — uncommon
When this creature enters, target opponent loses 2 life and you gain 2 life.

## Biblioplex Tomekeeper
{4} — Artifact Creature — Construct — 3/4 — common
When this creature enters, choose up to one —
• Target creature becomes prepared. (Only creatures with prepare spells can become prepared.)
• Target creature becomes unprepared.

## Chronicle of Victory
{6} — Legendary Artifact — mythic
As Chronicle of Victory enters, choose a creature type.
Creatures you control of the chosen type get +2/+2 and have first strike and trample.
Whenever you cast a spell of the chosen type, draw a card.

## Bone Sabres
{2}{G} — Artifact — Equipment — rare
Whenever equipped creature attacks, put four +1/+1 counters on it.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Paladin of Prahv
{4}{W}{W} — Creature — Human Knight — 3/4 — uncommon
Whenever this creature deals damage, you gain that much life.
Forecast — {1}{W}, Reveal this card from your hand: Whenever target creature deals damage this turn, you gain that much life. (Activate only during your upkeep and only once each turn.)

## Phyrexian Tower
(no cost) — Legendary Land — mythic
{T}: Add {C}.
{T}, Sacrifice a creature: Add {B}{B}.

## Vronos, Masked Inquisitor
{3}{U}{U} — Legendary Planeswalker — Vronos — rare
+1: Up to two other target planeswalkers you control phase out at the beginning of the next end step. (Treat them and anything attached to them as though they don't exist until your next turn.)
−2: For each opponent, return up to one target nonland permanent that player controls to its owner's hand.
−7: Target artifact you control becomes a 9/9 Construct artifact creature and gains vigilance, indestructible, and "This creature can't be blocked."

## Reckless Handling
{1}{R} — Sorcery — uncommon
Search your library for an artifact card, reveal it, put it into your hand, shuffle, then discard a card at random. If an artifact card was discarded this way, Reckless Handling deals 2 damage to each opponent.

## Master's Councillors
{1}{U} — Creature — Human Advisor — 1/3 — uncommon
Vigilance
This creature gets +2/+0 for each graveyard with seven or more cards in it.
Whenever you draw your second card each turn, target player mills three cards. (They put the top three cards of their library into their graveyard.)

## Nimble Trapfinder
{1}{U} — Creature — Human Rogue — 2/1 — rare
This creature can't be blocked if you had another Cleric, Rogue, Warrior, or Wizard enter the battlefield under your control this turn.
At the beginning of combat on your turn, if you have a full party, creatures you control gain "Whenever this creature deals combat damage to a player, draw a card" until end of turn.

## Guardians' Pledge
{1}{W}{W} — Instant — common
White creatures you control get +2/+2 until end of turn.

## Skirsdag High Priest
{1}{B} — Creature — Human Cleric — 1/2 — rare
Morbid — {T}, Tap two untapped creatures you control: Create a 5/5 black Demon creature token with flying. Activate only if a creature died this turn.

## Arrows of Justice
{2}{R/W} — Instant — uncommon
Arrows of Justice deals 4 damage to target attacking or blocking creature.

## Stonecloaker
{2}{W} — Creature — Gargoyle — 3/2 — uncommon
Flash
Flying
When this creature enters, return a creature you control to its owner's hand.
When this creature enters, exile target card from a graveyard.

## Blightning
{1}{B}{R} — Sorcery — uncommon
Blightning deals 3 damage to target player or planeswalker. That player or that planeswalker's controller discards two cards.

## Picard, Leading by Example
{1}{W} — Legendary Creature — Human Officer — 2/2 — uncommon
{1}, {T}: Another target creature gets +X/+X until end of turn, where X is Picard's power. Activate only as a sorcery.

## Mist Raven
{2}{U}{U} — Creature — Bird — 2/2 — uncommon
Flying
When this creature enters, return target creature to its owner's hand.

## Ana Disciple
{G} — Creature — Human Wizard — 1/1 — common
{U}, {T}: Target creature gains flying until end of turn.
{B}, {T}: Target creature gets -2/-0 until end of turn.

## Dark Endurance
{1}{B} — Instant — common
This spell costs {1} less to cast if it targets a blocking creature.
Target creature gets +2/+0 and gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Fludge, Gunk Guardian
{3}{B}{G} — Legendary Creature — Slug Ooze — 5/5 — rare
Whenever Fludge, Gunk Guardian or another Slug, Ooze, Fungus, or Mutant enters the battlefield under your control, each opponent shuffles three Gunk cards into their library. (Gunk is a colorless sorcery card with no mana cost that has cycling {4}.)

## Paired Tactician
{2}{W} — Creature — Human Warrior — 3/2 — uncommon
Whenever this creature and at least one other Warrior attack, put a +1/+1 counter on this creature.

## Close Quarters
{2}{R}{R} — Enchantment — uncommon
Whenever a creature you control becomes blocked, this enchantment deals 1 damage to any target.

## Lunar Insight
{2}{U} — Sorcery — rare
Draw a card for each different mana value among nonland permanents you control.

## Hapatra, the Desert Fang
{2}{B}{B}{G} — Legendary Creature — Human Cleric — 3/3 — uncommon
When Hapatra enters, for each opponent, put X -1/-1 counters on up to one target creature that player controls, where X is the greatest mana value among cards in your graveyard.

## Efficient Construction
{3}{U} — Enchantment — uncommon
Whenever you cast an artifact spell, create a 1/1 colorless Thopter artifact creature token with flying.

## Tahngarth, First Mate
{2}{R}{G} — Legendary Creature — Minotaur Warrior — 5/5 — rare
Tahngarth can't be blocked by more than one creature.
Whenever an opponent attacks with one or more creatures, if Tahngarth is tapped, you may have that opponent gain control of Tahngarth until end of combat. If you do, choose a player or planeswalker that opponent is attacking. Tahngarth is attacking that player or planeswalker.

## Ashen Monstrosity
{5}{R}{R} — Creature — Spirit — 7/4 — uncommon
Haste
This creature attacks each combat if able.

## Explosive Growth
{G} — Instant — common
Kicker {5} (You may pay an additional {5} as you cast this spell.)
Target creature gets +2/+2 until end of turn. If this spell was kicked, that creature gets +5/+5 until end of turn instead.

## Silhana Starfletcher
{2}{G} — Creature — Elf Druid Archer — 1/3 — common
Reach (This creature can block creatures with flying.)
As this creature enters, choose a color.
{T}: Add one mana of the chosen color.

## Liliana the Repentant
{1}{B} — Legendary Creature — Human Warlock — 2/2 — rare
Whenever another creature or planeswalker you control enters, mill two cards.
Exhaust — {5}{B}: Return target creature or planeswalker card from your graveyard to the battlefield. Put a +1/+1 counter on Liliana. Activate only as a sorcery. (Activate each exhaust ability only once.)

## Aether Figment
{1}{U} — Creature — Illusion — 1/1 — uncommon
Kicker {3} (You may pay an additional {3} as you cast this spell.)
If this creature was kicked, it enters with two +1/+1 counters on it.
This creature can't be blocked.

## Zndrsplt, Eye of Wisdom
{4}{U} — Legendary Creature — Homunculus — 1/4 — rare
Partner with Okaun, Eye of Chaos (When this creature enters, target player may put Okaun into their hand from their library, then shuffle.)
At the beginning of combat on your turn, flip a coin until you lose a flip.
Whenever a player wins a coin flip, draw a card.

## Dai Li Agents
{3}{B}{G} — Creature — Human Soldier — 3/4 — uncommon
When this creature enters, earthbend 1, then earthbend 1. (To earthbend 1, target land you control becomes a 0/0 creature with haste that's still a land. Put a +1/+1 counter on it. When it dies or is exiled, return it to the battlefield tapped.)
Whenever this creature attacks, each opponent loses X life and you gain X life, where X is the number of creatures you control with +1/+1 counters on them.

## Viridian Harvest
{G} — Enchantment — Aura — common
Enchant artifact
When enchanted artifact is put into a graveyard, you gain 6 life.

## Ratchet, Field Medic // Ratchet, Rescue Racer
{2}{W} — Legendary Artifact Creature — Robot // Legendary Artifact — Vehicle — 2/4 — mythic
More Than Meets the Eye {1}{W} (You may cast this card converted for {1}{W}.)
Lifelink
Whenever you gain life, you may convert Ratchet. When you do, return target artifact card with mana value less than or equal to the amount of life you gained this turn from your graveyard to the battlefield tapped. // Living metal (During your turn, this Vehicle is also a creature.)
Lifelink
Whenever one or more nontoken artifacts you control are put into a graveyard from the battlefield, convert Ratchet. This ability triggers only once each turn.

## Verge Rangers
{2}{W} — Creature — Human Scout Ranger — 3/3 — rare
First strike
You may look at the top card of your library any time.
As long as an opponent controls more lands than you, you may play lands from the top of your library. (You can play a land this way only if you have an available land play remaining.)

## Winged Portent
{1}{U}{U} — Instant — rare
Cleave {4}{G}{U} (You may cast this spell for its cleave cost. If you do, remove the words in square brackets.)
Draw a card for each creature you control [with flying].

## Hunter's Ambush
{2}{G} — Instant — common
Prevent all combat damage that would be dealt by nongreen creatures this turn.

## Equilibrium Adept
{3}{R} — Creature — Dog Monk — 2/4 — uncommon
When this creature enters, exile the top card of your library. Until the end of your next turn, you may play that card.
Flurry — Whenever you cast your second spell each turn, this creature gains double strike until end of turn.

## Donatello, Mutant Mechanic
{3}{U} — Legendary Creature — Mutant Ninja Turtle — 3/5 — mythic
{T}: Put three +1/+1 counters on target artifact you control. If it isn't a creature, it becomes a 0/0 Robot creature in addition to its other types. Activate only as a sorcery.
Whenever an artifact you control is put into a graveyard from the battlefield, if it had counters on it, put those counters on up to one target artifact or creature you control.

## Zoyowa Lava-Tongue
{B}{R} — Legendary Creature — Goblin Warlock — 2/2 — uncommon
Deathtouch
At the beginning of your end step, if you descended this turn, each opponent may discard a card or sacrifice a permanent of their choice. Zoyowa deals 3 damage to each opponent who didn't. (You descended if a permanent card was put into your graveyard from anywhere.)

## Volatile Arsonist // Dire-Strain Anarchist
{3}{R}{R} — Creature — Human Werewolf // Creature — Werewolf — 4/4 — mythic
Menace, haste
Whenever this creature attacks, it deals 1 damage to each of up to one target creature, up to one target player, and/or up to one target planeswalker.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Menace, haste
Whenever this creature attacks, it deals 2 damage to each of up to one target creature, up to one target player, and/or up to one target planeswalker.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Cryptcaller Chariot
{3}{B} — Artifact — Vehicle — 5/5 — rare
Menace
Whenever you discard one or more cards, create that many tapped 2/2 black Zombie creature tokens.
Crew 2

## Mr. Orfeo, the Boulder
{1}{B}{R}{G} — Legendary Creature — Rhino Warrior — 2/4 — uncommon
Whenever you attack, double target creature's power until end of turn.

## Bottle-Cap Blast
{4}{R} — Instant — uncommon
Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
Bottle-Cap Blast deals 5 damage to any target. If excess damage was dealt to a permanent this way, create that many tapped Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

## Emberwilde Augur
{1}{R} — Creature — Goblin Shaman — 2/1 — common
Sacrifice this creature: It deals 3 damage to target player or planeswalker. Activate only during your upkeep.

## Déjà Vu
{2}{U} — Sorcery — common
Return target sorcery card from your graveyard to your hand.

## Oggyar Battle-Seer
{3}{U}{R} — Creature — Ogre Shaman — 3/4 — common
Haste
{T}: Scry 1.

## Withstand
{2}{W} — Instant — common
Prevent the next 3 damage that would be dealt to any target this turn.
Draw a card.

## Krenko, Baron of Tin Street
{2}{R} — Legendary Creature — Goblin — 3/3 — rare
Haste
{T}, Sacrifice an artifact: Put a +1/+1 counter on each Goblin you control.
Whenever an artifact is put into a graveyard from the battlefield, you may pay {R}. If you do, create a 1/1 red Goblin creature token. It gains haste until end of turn.

## Aggressive Urge
{1}{G} — Instant — common
Target creature gets +1/+1 until end of turn.
Draw a card.

## Bedeck // Bedazzle
{B/R}{B/R} // {4}{B}{R} — Instant // Instant — rare
Target creature gets +3/-3 until end of turn. // Destroy target nonbasic land. Bedazzle deals 2 damage to target opponent or planeswalker.

## Dance of Shadows
{3}{B}{B} — Sorcery — Arcane — uncommon
Creatures you control get +1/+0 and gain fear until end of turn. (They can't be blocked except by artifact creatures and/or black creatures.)

## Pictures of Spider-Man
{2}{G} — Artifact — uncommon
When this artifact enters, look at the top five cards of your library. You may reveal up to two creature cards from among them and put them into your hand. Put the rest on the bottom of your library in a random order.
{1}, {T}, Sacrifice this artifact: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Goblin Digging Team
{R} — Creature — Goblin — 1/1 — common
{T}, Sacrifice this creature: Destroy target Wall.

## Death in the Family
{1}{B} — Instant — uncommon
Exile target creature with mana value 3 or less.

## Whisk Away
{2}{U} — Instant — common
Put target attacking or blocking creature on top of its owner's library.

## Snowblind
{3}{G} — Enchantment — Aura — rare
Enchant creature
Enchanted creature gets -X/-Y. If that creature is attacking, X is the number of snow lands defending player controls. Otherwise, X is the number of snow lands its controller controls. Y is equal to X or to enchanted creature's toughness minus 1, whichever is smaller.

## Ultimate Green Goblin
{1}{B/R}{B/R} — Legendary Creature — Goblin Villain — 5/4 — rare
At the beginning of your upkeep, discard a card, then create a Treasure token.
Mayhem {2}{B/R} (You may cast this card from your graveyard for {2}{B/R} if you discarded it this turn. Timing rules still apply.)

## Frozen Aether
{3}{U} — Enchantment — uncommon
Artifacts, creatures, and lands your opponents control enter tapped.

## Brazen Blademaster
{2}{R} — Creature — Orc Pirate — 2/3 — common
Whenever this creature attacks while you control two or more artifacts, it gets +2/+1 until end of turn.

## Excavation Explosion
{2}{R} — Sorcery — common
Excavation Explosion deals 3 damage to any target. Create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

## MACO Strike Team
{G} — Creature — Human Soldier — 2/1 — rare
Whenever a creature you control becomes the target of a spell or ability an opponent controls, create a tapped 1/1 red Officer creature token.

## Stable Wormhole
{2}{G} — Enchantment — rare
Whenever you attack, create a tapped Planet land token named New Planet with "{T}: Add one mana of any color."

## Scarlet Spider, Kaine
{B}{R} — Legendary Creature — Spider Human Hero — 2/1 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
When Scarlet Spider enters, you may discard a card. If you do, put a +1/+1 counter on him.
Mayhem {B/R} (You may cast this card from your graveyard for {B/R} if you discarded it this turn. Timing rules still apply.)

## Expel the Interlopers
{3}{W}{W} — Sorcery — rare
Choose a number between 0 and 10. Destroy all creatures with power greater than or equal to the chosen number.

## Serra Advocate
{3}{W} — Creature — Angel — 2/2 — uncommon
Flying
{T}: Target attacking or blocking creature gets +2/+2 until end of turn.

## Rabaroo Troop
{3}{W}{W} — Creature — Rabbit Kangaroo — 3/5 — common
Landfall — Whenever a land you control enters, this creature gains flying until end of turn and you gain 1 life.
Plainscycling {2} ({2}, Discard this card: Search your library for a Plains card, reveal it, put it into your hand, then shuffle.)

## Merciless Resolve
{2}{B} — Instant — common
As an additional cost to cast this spell, sacrifice a creature or land.
Draw two cards.

## Geist Trappers
{4}{G} — Creature — Human Warrior — 3/5 — common
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as this creature is paired with another creature, both creatures have reach.

## Treasonous Ogre
{3}{R} — Creature — Ogre Shaman — 2/3 — uncommon
Dethrone (Whenever this creature attacks the player with the most life or tied for most life, put a +1/+1 counter on it.)
Pay 3 life: Add {R}.

## Soul Reap
{1}{B} — Sorcery — common
Destroy target nongreen creature. Its controller loses 3 life if you've cast another black spell this turn.

## Mesa Falcon
{1}{W} — Creature — Bird — 1/1 — common
Flying
{1}{W}: This creature gets +0/+1 until end of turn.

## Raffine, Scheming Seer
{W}{U}{B} — Legendary Creature — Sphinx Demon — 1/4 — mythic
Flying, ward {1}
Whenever you attack, target attacking creature connives X, where X is the number of attacking creatures. (Draw X cards, then discard X cards. Put a +1/+1 counter on that creature for each nonland card discarded this way.)

## Rakdos Charm
{B}{R} — Instant — uncommon
Choose one —
• Exile target player's graveyard.
• Destroy target artifact.
• Each creature deals 1 damage to its controller.

## Venom, Eddie Brock
{4}{B}{B} — Legendary Creature — Symbiote Villain — 6/4 — mythic
Menace (This creature can't be blocked except by two or more creatures.)
Whenever another creature dies, put a +1/+1 counter on Venom. If that creature was a Villain, draw a card.

## Run Away Together
{1}{U} — Instant — common
Choose two target creatures controlled by different players. Return those creatures to their owners' hands.

## Oath of Scholars
{3}{U} — Enchantment — rare
At the beginning of each player's upkeep, that player chooses target player who has more cards in hand than they do and is their opponent. The first player may discard their hand and draw three cards.

## Hit-Monkey
{3}{G} — Legendary Creature — Monkey Assassin — 3/3 — rare
This spell can't be countered.
Reach, vigilance, deathtouch, hexproof, haste

## Voltaic Construct
{4} — Artifact Creature — Golem Construct — 2/2 — uncommon
{2}: Untap target artifact creature.

## Pride of Conquerors
{1}{W} — Instant — uncommon
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
Creatures you control get +1/+1 until end of turn. If you have the city's blessing, those creatures get +2/+2 until end of turn instead.

## Danse Macabre
{3}{B}{B} — Sorcery — rare
Each player sacrifices a nontoken creature of their choice. Roll a d20 and add the toughness of the creature you sacrificed this way.
1—14 | Return a creature card put into a graveyard this way to the battlefield under your control.
15+ | Return up to two creature cards put into graveyards this way to the battlefield under your control.

## Lambholt Raconteur // Lambholt Ravager
{3}{R} — Creature — Human Werewolf // Creature — Werewolf — 2/4 — uncommon
Whenever you cast a noncreature spell, this creature deals 1 damage to each opponent.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever you cast a noncreature spell, this creature deals 2 damage to each opponent.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Gleeful Sabotage
{1}{G} — Sorcery — common
Destroy target artifact or enchantment.
Conspire (As you cast this spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose a new target for the copy.)

## Flame Jet
{1}{R} — Sorcery — common
Flame Jet deals 3 damage to target player or planeswalker.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Vulshok Factory
{2}{R} — Artifact — rare
{T}: Add {R}. Put a charge counter on this artifact.
{2}{R}, {T}, Sacrifice this artifact: Create an X/X colorless Golem artifact creature token with haste, where X is the number of charge counters on Vulshok Factory. Activate only as a sorcery.

## Atlantis Attacks
{5}{U}{U} — Sorcery — common
Teamwork 4 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 4 or more.)
Choose one. If this spell was cast using teamwork, choose both instead.
• Target player creates a 6/5 blue Leviathan creature token with hexproof.
• Return one or two target nonland permanents to their owners' hands.

## Flux Channeler
{2}{U} — Creature — Human Wizard — 2/2 — uncommon
Whenever you cast a noncreature spell, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Endling
{2}{B}{B} — Creature — Zombie Shapeshifter — 3/3 — rare
{B}: This creature gains menace until end of turn.
{B}: This creature gains deathtouch until end of turn.
{B}: This creature gains undying until end of turn. (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)
{1}: This creature gets +1/-1 or -1/+1 until end of turn.

## Manaweft Sliver
{1}{G} — Creature — Sliver — 1/1 — uncommon
Sliver creatures you control have "{T}: Add one mana of any color."

## Syr Elenora, the Discerning
{3}{U}{U} — Legendary Creature — Human Knight — */4 — uncommon
Syr Elenora's power is equal to the number of cards in your hand.
When Syr Elenora enters, draw a card.
Spells your opponents cast that target Syr Elenora cost {2} more to cast.

## Ruby Medallion
{2} — Artifact — rare
Red spells you cast cost {1} less to cast.

## Peacekeeper
{2}{W} — Creature — Human — 1/1 — rare
At the beginning of your upkeep, sacrifice this creature unless you pay {1}{W}.
Creatures can't attack.

## Hostility
{3}{R}{R}{R} — Creature — Elemental Incarnation — 6/6 — rare
Haste
If a spell you control would deal damage to an opponent, prevent that damage. Create a 3/1 red Elemental Shaman creature token with haste for each 1 damage prevented this way.
When Hostility is put into a graveyard from anywhere, shuffle it into its owner's library.

## Tahngarth, Talruum Hero
{3}{R}{R} — Legendary Creature — Minotaur Warrior — 4/4 — rare
Vigilance
{1}{R}, {T}: Tahngarth deals damage equal to its power to target creature. That creature deals damage equal to its power to Tahngarth.

## Aurelia, the Law Above
{3}{R}{W} — Legendary Creature — Angel — 4/4 — rare
Flying, vigilance, haste
Whenever a player attacks with three or more creatures, you draw a card.
Whenever a player attacks with five or more creatures, Aurelia deals 3 damage to each of your opponents and you gain 3 life.

## Necropotence
{B}{B}{B} — Enchantment — mythic
Skip your draw step.
Whenever you discard a card, exile that card from your graveyard.
Pay 1 life: Exile the top card of your library face down. Put that card into your hand at the beginning of your next end step.

## Vraska, Swarm's Eminence
{2}{B/G}{B/G} — Legendary Planeswalker — Vraska — uncommon
Whenever a creature you control with deathtouch deals damage to a player or planeswalker, put a +1/+1 counter on that creature.
−2: Create a 1/1 black Assassin creature token with deathtouch and "Whenever this token deals damage to a planeswalker, destroy that planeswalker."

## Mournwhelk
{6}{B} — Creature — Elemental — 3/3 — common
When this creature enters, target player discards two cards.
Evoke {3}{B} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Judge Unworthy
{1}{W} — Instant — common
Choose target attacking or blocking creature. Scry 3, then reveal the top card of your library. Judge Unworthy deals damage equal to that card's mana value to that creature.

## Serum Powder
{3} — Artifact — rare
{T}: Add {C}.
Any time you could mulligan and this card is in your hand, you may exile all the cards from your hand, then draw that many cards. (You can do this in addition to taking mulligans.)

## Wave of Reckoning
{4}{W} — Sorcery — rare
Each creature deals damage to itself equal to its power.

## Primal Clay
{4} — Artifact Creature — Shapeshifter — */* — common
As this creature enters, it becomes your choice of a 3/3 artifact creature, a 2/2 artifact creature with flying, or a 1/6 Wall artifact creature with defender in addition to its other types. (A creature with defender can't attack.)

## Magnetic Flux
{2}{U} — Instant — common
Artifact creatures you control gain flying until end of turn.

## Lord of Change
{6}{U} — Creature — Demon — 6/6 — rare
Flying, ward {3}
Architect of Deception — When this creature enters, draw three cards.

## Vampire Sovereign
{3}{B}{B} — Creature — Vampire Noble — 3/4 — common
Flying
When this creature enters, target opponent loses 3 life and you gain 3 life.

## Reaper of the Wilds
{2}{B}{G} — Creature — Gorgon — 4/5 — rare
Whenever another creature dies, scry 1.
{B}: This creature gains deathtouch until end of turn.
{1}{G}: This creature gains hexproof until end of turn.

## Cosmos Elixir
{4} — Artifact — rare
At the beginning of your end step, draw a card if your life total is greater than your starting life total. Otherwise, you gain 2 life.

## Ior Ruin Expedition
{1}{U} — Enchantment — common
Landfall — Whenever a land you control enters, you may put a quest counter on this enchantment.
Remove three quest counters from this enchantment and sacrifice it: Draw two cards.

## Descent into Avernus
{2}{R} — Enchantment — rare
At the beginning of your upkeep, put two descent counters on this enchantment. Then each player creates X Treasure tokens and this enchantment deals X damage to each player, where X is the number of descent counters on this enchantment.

## Illicit Shipment
{3}{B}{B} — Sorcery — uncommon
Casualty 3 (As you cast this spell, you may sacrifice a creature with power 3 or greater. When you do, copy this spell.)
Search your library for a card, put it into your hand, then shuffle.

## The Mechanist, Aerial Artisan
{2}{U} — Legendary Creature — Human Artificer Ally — 1/3 — rare
Whenever you cast a noncreature spell, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")
{T}: Until end of turn, target artifact token you control becomes a 3/1 Construct artifact creature with flying.

## Dockside Extortionist
{1}{R} — Creature — Goblin Pirate — 1/2 — mythic
When this creature enters, create X Treasure tokens, where X is the number of artifacts and enchantments your opponents control. (Treasure tokens are artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

## Origin of Thor
{2}{R} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — You may discard a card. If you do, draw two cards.
II — Whenever you cast a spell this turn, put a +1/+1 counter on target creature you control.
III — Target creature you control deals damage equal to its power to each opponent.

## Unquenchable Fury
{2}{R} — Enchantment — Aura — rare
Enchant creature
Enchanted creature has "Whenever this creature attacks, it deals X damage to defending player, where X is the number of cards in their hand."
When this Aura is put into your graveyard from the battlefield, return it to your hand.

## Staff of Domination
{3} — Artifact — rare
{1}: Untap this artifact.
{2}, {T}: You gain 1 life.
{3}, {T}: Untap target creature.
{4}, {T}: Tap target creature.
{5}, {T}: Draw a card.

## Tombstone, Career Criminal
{2}{B} — Legendary Creature — Human Villain — 2/2 — uncommon
When Tombstone enters, return target Villain card from your graveyard to your hand.
Villain spells you cast cost {1} less to cast.

## Entity Tracker
{2}{U} — Creature — Human Scout — 2/3 — rare
Flash
Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, draw a card.

## Virtue of Loyalty // Ardenvale Fealty
{3}{W}{W} // {1}{W} — Enchantment // Instant — Adventure — mythic
At the beginning of your end step, put a +1/+1 counter on each creature you control. Untap those creatures. // Create a 2/2 white Knight creature token with vigilance. (Then exile this card. You may cast the enchantment later from exile.)

## Wild-Magic Sorcerer
{3}{R} — Creature — Orc Shaman Sorcerer — 4/3 — rare
The first spell you cast from exile each turn has cascade. (When you cast your first spell from exile, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)

## Psychic Frog
{U}{B} — Creature — Frog — 1/2 — rare
Whenever this creature deals combat damage to a player or planeswalker, draw a card.
Discard a card: Put a +1/+1 counter on this creature.
Exile three cards from your graveyard: This creature gains flying until end of turn.

## Titania, Voice of Gaea
{1}{G}{G} — Legendary Creature — Elemental — 3/4 — mythic
Reach
Whenever one or more land cards are put into your graveyard from anywhere, you gain 2 life.
At the beginning of your upkeep, if there are four or more land cards in your graveyard and you both own and control Titania, Voice of Gaea and a land named Argoth, Sanctum of Nature, exile them, then meld them into Titania, Gaea Incarnate.

## Shipwreck Singer
{U}{B} — Creature — Siren — 1/2 — uncommon
Flying
{1}{U}: Target creature an opponent controls attacks this turn if able.
{1}{B}, {T}: Attacking creatures get -1/-1 until end of turn.

## Roaring Earth
{1}{G} — Enchantment — uncommon
Landfall — Whenever a land you control enters, put a +1/+1 counter on target creature or Vehicle you control.
Channel — {X}{G}{G}, Discard this card: Put X +1/+1 counters on target land you control. It becomes a 0/0 green Spirit creature with haste. It's still a land.

## Rohirrim Chargers
{2}{R}{W} — Creature — Human Knight — 4/4 — rare
You may exert this creature as it attacks. (It won't untap during your next untap step.)
Whenever you exert a creature, reveal cards from the top of your library until you reveal an Equipment card. Put that card onto the battlefield attached to that creature, then put the rest on the bottom of your library in a random order.

## Weapons Trainer
{R}{W} — Creature — Human Soldier Ally — 3/2 — uncommon
Other creatures you control get +1/+0 as long as you control an Equipment.

## Spellrune Painter // Spellrune Howler
{2}{R} — Creature — Human Shaman Werewolf // Creature — Werewolf — 2/3 — uncommon
Whenever you cast an instant or sorcery spell, this creature gets +1/+1 until end of turn.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever you cast an instant or sorcery spell, this creature gets +2/+2 until end of turn.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Ley Weaver
{3}{G} — Creature — Human Druid — 2/2 — uncommon
Partner with Lore Weaver (When this creature enters, target player may put Lore Weaver into their hand from their library, then shuffle.)
{T}: Untap two target lands.

## Balance of Terror
{2}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Destroy up to one other target artifact or enchantment.
II, III — Exile up to one other target permanent you control. Return that card to the battlefield under its owner's control at the beginning of the next end step.
