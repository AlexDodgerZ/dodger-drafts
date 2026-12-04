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

## Tezzeret's Betrayal
{3}{U}{B} — Sorcery — rare
Destroy target creature. You may search your library and/or graveyard for a card named Tezzeret, Master of Metal, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Fight Rigging
{2}{G} — Enchantment — rare
Hideaway 5 (When this enchantment enters, look at the top five cards of your library, exile one face down, then put the rest on the bottom in a random order.)
At the beginning of combat on your turn, put a +1/+1 counter on target creature you control. Then if you control a creature with power 7 or greater, you may play the exiled card without paying its mana cost.

## Vassal's Duty
{3}{W} — Enchantment — rare
{1}: The next 1 damage that would be dealt to target legendary creature you control this turn is dealt to you instead.

## Dwarven Bloodboiler
{R}{R}{R} — Creature — Dwarf — 2/2 — rare
Tap an untapped Dwarf you control: Target creature gets +2/+0 until end of turn.

## Tuktuk Scrapper
{3}{R} — Creature — Goblin Artificer Ally — 2/2 — uncommon
Whenever this creature or another Ally you control enters, you may destroy target artifact. If that artifact is put into a graveyard this way, this creature deals damage to that artifact's controller equal to the number of Allies you control.

## Hanabi Blast
{1}{R}{R} — Instant — uncommon
Hanabi Blast deals 2 damage to any target. Return Hanabi Blast to its owner's hand, then discard a card at random.

## Full Bore
{R} — Instant — uncommon
Target creature you control gets +3/+2 until end of turn. If that creature was cast for its warp cost, it also gains trample and haste until end of turn.

## Bell Borca, Spectral Sergeant
{2}{R}{W} — Legendary Creature — Spirit Soldier — */5 — rare
Note the mana value of each card as it's put into exile.
Bell Borca's power is equal to the greatest number noted for it this turn.
At the beginning of your upkeep, exile the top card of your library. You may play that card this turn.

## Big Score
{3}{R} — Instant — common
As an additional cost to cast this spell, discard a card.
Draw two cards and create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

## Countersquall
{U}{B} — Instant — uncommon
Counter target noncreature spell. Its controller loses 2 life.

## Mairsil, the Pretender
{1}{U}{B}{R} — Legendary Creature — Human Wizard — 4/4 — mythic
When Mairsil enters, you may exile an artifact or creature card from your hand or graveyard and put a cage counter on it.
Mairsil has all activated abilities of all cards you own in exile with cage counters on them. You may activate each of those abilities only once each turn.

## Mishra's War Machine
{7} — Artifact Creature — Juggernaut — 5/5 — rare
Banding (Any creatures with banding, and up to one without, can attack in a band. Bands are blocked as a group. If any creatures with banding you control are blocking or being blocked by a creature, you divide that creature's combat damage, not its controller, among any of the creatures it's being blocked by or is blocking.)
At the beginning of your upkeep, this creature deals 3 damage to you unless you discard a card. If it deals damage to you this way, tap it.

## Myojin of Night's Reach
{5}{B}{B}{B} — Legendary Creature — Spirit — 5/2 — rare
Myojin of Night's Reach enters with a divinity counter on it if you cast it from your hand.
Myojin of Night's Reach has indestructible as long as it has a divinity counter on it.
Remove a divinity counter from Myojin of Night's Reach: Each opponent discards their hand.

## Perpetual Timepiece
{2} — Artifact — uncommon
{T}: Mill two cards. (Put the top two cards of your library into your graveyard.)
{2}, Exile this artifact: Shuffle any number of target cards from your graveyard into your library.

## Zuko, Seeking Honor
{2}{B/R} — Legendary Creature — Human Noble — 2/2 — uncommon
Firebending 1 (Whenever this creature attacks, add {R}. This mana lasts until end of combat.)
Whenever you cast a noncreature spell, Zuko gains first strike until end of turn.
Whenever Zuko deals combat damage to a player, put a +1/+1 counter on him.

## Solemn Offering
{2}{W} — Sorcery — uncommon
Destroy target artifact or enchantment. You gain 4 life.

## Master Skald
{4}{W} — Creature — Dwarf Warrior — 4/4 — common
When this creature enters, you may exile a creature card from your graveyard. If you do, return target artifact or enchantment card from your graveyard to your hand.

## Vines of the Recluse
{G} — Instant — common
Target creature gets +1/+2 and gains reach until end of turn. Untap it. (A creature with reach can block creatures with flying.)

## Twinferno
{1}{R} — Instant — uncommon
Choose one —
• When you cast your next instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.
• Target creature you control gains double strike until end of turn. (It deals both first-strike and regular combat damage.)

## Sea Gate Stormcaller
{1}{U} — Creature — Human Wizard — 2/1 — mythic
Kicker {4}{U}
When this creature enters, copy the next instant or sorcery spell with mana value 2 or less you cast this turn when you cast it. If this creature was kicked, copy that spell twice instead. You may choose new targets for the copies.

## Prototype Portal
{4} — Artifact — rare
Imprint — When this artifact enters, you may exile an artifact card from your hand.
{X}, {T}: Create a token that's a copy of the exiled card. X is the mana value of that card.

## Deathrite Shaman
{B/G} — Creature — Elf Shaman — 1/2 — rare
{T}: Exile target land card from a graveyard. Add one mana of any color. (Activate only as an instant.)
{B}, {T}: Exile target instant or sorcery card from a graveyard. Each opponent loses 2 life.
{G}, {T}: Exile target creature card from a graveyard. You gain 2 life.

## Common Goal
{1}{G} — Sorcery — common
One or two target creatures you control each deal damage equal to their power to target creature an opponent controls.

## Taborax, Hope's Demise
{2}{B} — Legendary Creature — Demon Cleric — 2/2 — rare
Flying
Taborax has lifelink as long as it has five or more +1/+1 counters on it.
Whenever another nontoken creature you control dies, put a +1/+1 counter on Taborax. If that creature was a Cleric, you may draw a card. If you do, you lose 1 life.

## Mirrorshell Crab
{5}{U}{U} — Artifact Creature — Crab — 5/7 — common
Ward {3} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {3}.)
Channel — {2}{U}, Discard this card: Counter target spell or ability unless its controller pays {3}.

## Jukai Naturalist
{G}{W} — Enchantment Creature — Human Monk — 2/2 — uncommon
Lifelink
Enchantment spells you cast cost {1} less to cast.

## Bishop of Wings
{W}{W} — Creature — Human Cleric — 1/4 — rare
Whenever an Angel you control enters, you gain 4 life.
Whenever an Angel you control dies, create a 1/1 white Spirit creature token with flying.

## Tumble Magnet
{3} — Artifact — common
This artifact enters with three charge counters on it.
{T}, Remove a charge counter from this artifact: Tap target artifact or creature.

## Containment Priest
{1}{W} — Creature — Human Cleric — 2/2 — rare
Flash
If a nontoken creature would enter and it wasn't cast, exile it instead.

## This Is How It Ends
{3}{B} — Instant — rare
Target creature's owner shuffles it into their library, then faces a villainous choice — They lose 5 life, or they shuffle another creature they own into their library.

## TVA Bureaucrat
{1}{U} — Creature — Human Advisor — 1/3 — common
Whenever you cast a noncreature spell, this creature gets +1/+0 until end of turn and can't be blocked this turn.

## Wondrous Crucible
{7} — Artifact — rare
Permanents you control have ward {2}.
At the beginning of your end step, mill two cards, then exile a nonland card at random from your graveyard. Copy it. You may cast the copy without paying its mana cost. (A copy of a permanent spell becomes a token.)

## Blur of Heroism
{2}{W} — Enchantment — uncommon
When this enchantment enters, draw a card.
You may cast Hero spells as though they had flash.

## Carrot Cake
{1}{W} — Artifact — Food — common
When this artifact enters and when you sacrifice it, create a 1/1 white Rabbit creature token and scry 1. (Look at the top card of your library. You may put that card on the bottom.)
{2}, {T}, Sacrifice this artifact: You gain 3 life.

## Test of Loyalty
{B} — Sorcery — uncommon
Choose one —
• Plain, Simple Garak — Exile target card from a graveyard. Draw a card.
• Of the Obsidian Order — Return target creature card from your graveyard to your hand.

## Slith Ascendant
{1}{W}{W} — Creature — Slith — 1/1 — common
Flying
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

## Katara, Heroic Healer
{4}{W} — Legendary Creature — Human Warrior Ally — 2/3 — uncommon
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
When Katara enters, put a +1/+1 counter on each other creature you control.

## Spring-Leaf Avenger
{3}{G}{G} — Creature — Insect Ninja — 6/5 — rare
Ninjutsu {3}{G} ({3}{G}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever this creature deals combat damage to a player, return target permanent card from your graveyard to your hand.

## Paladin of Atonement
{1}{W} — Creature — Vampire Knight — 1/1 — rare
At the beginning of each upkeep, if you lost life last turn, put a +1/+1 counter on this creature.
When this creature dies, you gain life equal to its toughness.

## Apothecary White
{3}{W} — Legendary Creature — Human Cleric — 3/4 — rare
Vigilance
Whenever you attack, you create a Food token for each player being attacked. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
{W}, {T}, Tap X untapped Foods you control: Create X 1/1 white Human creature tokens.

## Oreskos Sun Guide
{1}{W} — Creature — Cat Monk — 2/2 — common
Inspired — Whenever this creature becomes untapped, you gain 2 life.

## Phyrexian Revoker
{2} — Artifact Creature — Phyrexian Horror — 2/1 — rare
As this creature enters, choose a nonland card name.
Activated abilities of sources with the chosen name can't be activated.

## Footbottom Feast
{2}{B} — Instant — common
Put any number of target creature cards from your graveyard on top of your library.
Draw a card.

## Anikthea, Hand of Erebos
{2}{W}{B}{G} — Legendary Enchantment Creature — Demigod — 4/4 — mythic
Menace
Other enchantment creatures you control have menace.
Whenever Anikthea enters or attacks, exile up to one target non-Aura enchantment card from your graveyard. Create a token that's a copy of that card, except it's a 3/3 black Zombie creature in addition to its other types.

## Bark-Knuckle Boxer
{1}{G} — Creature — Raccoon Berserker — 3/2 — uncommon
Whenever you expend 4, this creature gains indestructible until end of turn. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)

## Magebane Lizard
{1}{R} — Creature — Lizard — 1/4 — uncommon
Whenever a player casts a noncreature spell, this creature deals damage to that player equal to the number of noncreature spells they've cast this turn.

## Damping Engine
{4} — Artifact — rare
A player who controls more permanents than each other player can't play lands or cast artifact, creature, or enchantment spells. That player may sacrifice a permanent of their choice for that player to ignore this effect until end of turn.

## Drownyard Explorers
{3}{U} — Creature — Human Wizard — 2/4 — common
When this creature enters, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Ant-Man, Elusive Avenger
{1}{U}{R} — Legendary Creature — Human Rogue Hero — 1/2 — rare
Ant-Man can't be blocked by creatures with greater power.
Whenever Ant-Man deals combat damage to a player, create that many Treasure tokens.

## Goblin Goon
{3}{R} — Creature — Goblin Mutant — 6/6 — rare
This creature can't attack unless you control more creatures than defending player.
This creature can't block unless you control more creatures than attacking player.

## Reflecting Mirror
{4} — Artifact — uncommon
{X}, {T}: Change the target of target spell with a single target if that target is you. The new target must be a player. X is twice the mana value of that spell.

## Hypnotic Grifter
{U} — Creature — Human Rogue — 1/2 — uncommon
{3}: This creature connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

## Eternity Snare
{5}{U} — Enchantment — Aura — uncommon
Enchant creature
When this Aura enters, draw a card.
Enchanted creature doesn't untap during its controller's untap step.

## Gut Shot
{R/P} — Instant — common
({R/P} can be paid with either {R} or 2 life.)
Gut Shot deals 1 damage to any target.

## Courageous Goblin
{1}{R} — Creature — Goblin — 2/2 — common
Whenever this creature attacks while you control a creature with power 4 or greater, this creature gets +1/+0 and gains menace until end of turn. (It can't be blocked except by two or more creatures.)

## Greedy Freebooter
{B} — Creature — Human Pirate — 1/1 — common
When this creature dies, scry 1 and create a Treasure token. (To scry 1, look at the top card of your library. You may put that card on the bottom. A Treasure token is an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Spiteful Sliver
{2}{R} — Creature — Sliver — 2/2 — rare
Sliver creatures you control have "Whenever this creature is dealt damage, it deals that much damage to target player or planeswalker."

## Food Fight
{1}{R} — Enchantment — rare
Artifacts you control have "{2}, Sacrifice this artifact: It deals damage to any target equal to 1 plus the number of permanents named Food Fight you control."

## Last One Standing
{1}{B}{R} — Sorcery — rare
Choose a creature at random, then destroy the rest.

## Brazen Collector
{1}{R} — Creature — Raccoon Rogue — 2/1 — uncommon
First strike
Whenever this creature attacks, add {R}. Until end of turn, you don't lose this mana as steps and phases end.

## Cooped Up
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block.
{2}{W}: Exile enchanted creature.

## Illusory Gains
{3}{U}{U} — Enchantment — Aura — rare
Enchant creature
You control enchanted creature.
Whenever a creature an opponent controls enters, attach this Aura to that creature.

## Heartfire Immolator
{1}{R} — Creature — Human Wizard — 2/2 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
{R}, Sacrifice this creature: It deals damage equal to its power to target creature or planeswalker.

## Planeswalker's Scorn
{2}{B} — Enchantment — rare
{3}{B}: Target opponent reveals a card at random from their hand. Target creature gets -X/-X until end of turn, where X is the revealed card's mana value. Activate only as a sorcery.

## Jace Beleren
{1}{U}{U} — Legendary Planeswalker — Jace — mythic
+2: Each player draws a card.
−1: Target player draws a card.
−10: Target player mills twenty cards.

## Gisa's Bidding
{2}{B}{B} — Sorcery — common
Create two 2/2 black Zombie creature tokens.
Madness {2}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Hope and Glory
{1}{W} — Instant — uncommon
Untap two target creatures. Each of them gets +1/+1 until end of turn.

## Iona's Blessing
{3}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2, has vigilance, and can block an additional creature each combat.

## Insatiable Frugivore
{3}{B} — Creature — Rat Berserker — 2/4 — rare
When this creature enters, create a Food token, then you may exile three cards from your graveyard. If you do, repeat this process.
{3}{B}, Sacrifice X Foods: Creatures you control get +X/+0 and gain menace until end of turn.

## Frozen Solid
{1}{U}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature doesn't untap during its controller's untap step.
When enchanted creature is dealt damage, destroy it.

## Part the Veil
{3}{U} — Instant — Arcane — rare
Return all creatures you control to their owner's hand.

## Swarm Surge
{2}{B} — Sorcery — common
Devoid (This card has no color.)
Creatures you control get +2/+0 until end of turn. Colorless creatures you control also gain first strike until end of turn.

## Pirate Ship
{4}{U} — Creature — Human Pirate — 4/3 — special
This creature can't attack unless defending player controls an Island.
{T}: This creature deals 1 damage to any target.
When you control no Islands, sacrifice this creature.

## Sidewinder Naga
{2}{G} — Creature — Snake Warrior — 3/2 — common
As long as you control a Desert or there is a Desert card in your graveyard, this creature gets +1/+0 and has trample.

## Broodspinner
{B}{G} — Creature — Spider — 2/3 — uncommon
Reach
When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
{4}{B}{G}, {T}, Sacrifice this creature: Create a number of 1/1 black and green Insect creature tokens with flying equal to the number of card types among cards in your graveyard.

## Slickshot Show-Off
{1}{R} — Creature — Bird Wizard — 1/2 — rare
Flying, haste
Whenever you cast a noncreature spell, this creature gets +2/+0 until end of turn.
Plot {1}{R} (You may pay {1}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Conflux
{3}{W}{U}{B}{R}{G} — Sorcery — rare
Search your library for a white card, a blue card, a black card, a red card, and a green card. Reveal those cards, put them into your hand, then shuffle.

## Rotting Rats
{1}{B} — Creature — Zombie Rat — 1/1 — common
When this creature enters, each player discards a card.
Unearth {1}{B} ({1}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Displacer Kitten
{3}{U} — Creature — Cat Beast — 2/2 — rare
Avoidance — Whenever you cast a noncreature spell, exile up to one target nonland permanent you control, then return that card to the battlefield under its owner's control.

## Wake the Past
{5}{R}{W} — Sorcery — rare
Return all artifact cards from your graveyard to the battlefield. They gain haste until end of turn.

## Earthbender Ascension
{2}{G} — Enchantment — rare
When this enchantment enters, earthbend 2. Then search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
Landfall — Whenever a land you control enters, put a quest counter on this enchantment. When you do, if it has four or more quest counters on it, put a +1/+1 counter on target creature you control. It gains trample until end of turn.

## Organic Extinction
{8}{W}{W} — Sorcery — rare
Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
Destroy all nonartifact creatures.

## Warped Devotion
{2}{B} — Enchantment — rare
Whenever a permanent is returned to a player's hand, that player discards a card.

## Kelsien, the Plague
{R}{W}{B} — Legendary Creature — Human Assassin — 2/2 — mythic
Vigilance, haste
Kelsien gets +1/+1 for each experience counter you have.
{T}: Kelsien deals 1 damage to target creature you don't control. When that creature dies this turn, you get an experience counter.

## Lord of Extinction
{3}{B}{G} — Creature — Elemental — */* — mythic
Lord of Extinction's power and toughness are each equal to the number of cards in all graveyards.

## Together as One
{6} — Sorcery — rare
Converge — Target player draws X cards, Together as One deals X damage to any target, and you gain X life, where X is the number of colors of mana spent to cast this spell.

## Galadhrim Brigade
{2}{G} — Creature — Elf Soldier — 2/2 — rare
Squad {1}{G} (As an additional cost to cast this spell, you may pay {1}{G} any number of times. When this creature enters, create that many tokens that are copies of it.)
Other Elves you control get +1/+1.

## Silent Attendant
{2}{W} — Creature — Human Cleric — 0/2 — common
{T}: You gain 1 life.

## Cateran Summons
{B} — Sorcery — uncommon
Search your library for a Mercenary card, reveal that card, put it into your hand, then shuffle.

## Shimmerwilds Growth
{1}{G} — Enchantment — Aura — uncommon
Enchant land
As this Aura enters, choose a color.
Enchanted land is the chosen color.
Whenever enchanted land is tapped for mana, its controller adds an additional one mana of the chosen color.

## Sourbread Auntie
{2}{R}{R} — Creature — Goblin Warrior — 4/3 — uncommon
When this creature enters, you may blight 2. If you do, create two 1/1 black and red Goblin creature tokens. (To blight 2, put two -1/-1 counters on a creature you control.)

## Wose Pathfinder
{1}{G} — Creature — Human Shaman — 1/1 — common
{T}: Add one mana of any color.
{6}{G}, {T}: Another target creature gets +3/+3 and gains trample until end of turn.

## Hunter's Blowgun
{1} — Artifact — Equipment — common
Equipped creature gets +1/+1.
Equipped creature has deathtouch during your turn. Otherwise, it has reach.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Aatchik, Emerald Radian
{3}{B}{B}{G} — Legendary Creature — Insect Druid — 3/3 — rare
When Aatchik enters, create a 1/1 green Insect creature token for each artifact and/or creature card in your graveyard.
Whenever another Insect you control dies, put a +1/+1 counter on Aatchik. Each opponent loses 1 life.

## Karn, Argent Defender
{2} — Legendary Artifact Creature — Golem — 1/3 — rare
Artifacts and creatures entering the battlefield don't cause abilities to trigger.

## The Regalia
{4} — Legendary Artifact — Vehicle — 4/4 — rare
Haste
Whenever The Regalia attacks, reveal cards from the top of your library until you reveal a land card. Put that card onto the battlefield tapped and the rest on the bottom of your library in a random order.
Crew 1

## Raging Gorilla
{2}{R} — Creature — Ape — 2/3 — common
Whenever this creature blocks or becomes blocked, it gets +2/-2 until end of turn.

## Progenitor's Icon
{3} — Artifact — rare
As this artifact enters, choose a creature type.
{T}: Add one mana of any color.
{T}: The next spell of the chosen type you cast this turn can be cast as though it had flash.

## Tangleclaw Werewolf // Fibrous Entangler
{2}{G}{G} — Creature — Werewolf Horror // Creature — Eldrazi Werewolf — 2/4 — uncommon
This creature can block an additional creature each combat.
{6}{G}: Transform this creature. // Vigilance
This creature must be blocked if able.
This creature can block an additional creature each combat.

## Molten Note
{X}{R}{W} — Sorcery — uncommon
Molten Note deals damage to target creature equal to the amount of mana spent to cast this spell. Untap all creatures you control.
Flashback {6}{R}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Auspicious Starrix
{4}{G} — Creature — Elk Beast — 6/6 — uncommon
Mutate {5}{G} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Whenever this creature mutates, exile cards from the top of your library until you exile X permanent cards, where X is the number of times this creature has mutated. Put those permanent cards onto the battlefield.

## Champion of the Hareish
{W} — Creature — Rabbit Soldier — 1/1 — rare
Buddy list (As this creature enters, if any of its creature types isn't on your buddy list, write one of them on your buddy list.)
Whenever another creature enters the battlefield under your control, put a +1/+1 counter on Champion of the Hareish if one of that creature's creature types is on your buddy list. Otherwise, write one of its creature types on your buddy list.

## Jeleva, Nephalia's Scourge
{1}{U}{B}{R} — Legendary Creature — Vampire Wizard — 1/3 — mythic
Flying
When Jeleva enters, each player exiles the top X cards of their library, where X is the amount of mana spent to cast Jeleva.
Whenever Jeleva attacks, you may cast an instant or sorcery spell from among cards exiled with Jeleva without paying its mana cost.

## Psionic Sliver
{4}{U} — Creature — Sliver — 2/2 — rare
All Sliver creatures have "{T}: This creature deals 2 damage to any target and 3 damage to itself."

## Paragon of Open Graves
{3}{B} — Creature — Skeleton Warrior — 2/2 — uncommon
Other black creatures you control get +1/+1.
{2}{B}, {T}: Another target black creature you control gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy it.)

## Xyris, the Writhing Storm
{2}{G}{U}{R} — Legendary Creature — Snake Leviathan — 3/5 — mythic
Flying
Whenever an opponent draws a card except the first one they draw in each of their draw steps, create a 1/1 green Snake creature token.
Whenever Xyris deals combat damage to a player, you and that player each draw that many cards.

## Magmatic Force
{5}{R}{R}{R} — Creature — Elemental — 7/7 — rare
At the beginning of each upkeep, this creature deals 3 damage to any target.

## Predatory Wurm
{3}{G} — Creature — Wurm — 4/4 — uncommon
Vigilance (Attacking doesn't cause this creature to tap.)
This creature gets +2/+2 as long as you control a Garruk planeswalker.

## Gran Pulse Ochu
{G} — Creature — Plant Beast — 1/1 — common
Deathtouch
{8}: Until end of turn, this creature gets +1/+1 for each permanent card in your graveyard.

## Hero of Goma Fada
{4}{W} — Creature — Human Knight Ally — 4/3 — rare
Rally — Whenever this creature or another Ally you control enters, creatures you control gain indestructible until end of turn.

## Judge's Familiar
{W/U} — Creature — Bird — 1/1 — common
Flying
Sacrifice this creature: Counter target instant or sorcery spell unless its controller pays {1}.

## Beorn, Reluctant Host // Till and Tend
{4}{G} // {1}{G} — Legendary Creature — Human Bear Shapeshifter // Sorcery — Adventure — 5/5 — common
Trample // You may play an additional land this turn. (Then exile this card. You may cast the creature later from exile.)

## Ghor-Clan Bloodscale
{3}{R} — Creature — Lizard Warrior — 2/1 — uncommon
First strike
{3}{G}: This creature gets +2/+2 until end of turn. Activate only once each turn.

## Merrow Reejerey
{2}{U} — Creature — Merfolk Soldier — 2/2 — uncommon
Other Merfolk creatures you control get +1/+1.
Whenever you cast a Merfolk spell, you may tap or untap target permanent.

## Sumala Sentry
{G}{W} — Creature — Elf Archer — 1/3 — uncommon
Reach
Whenever a face-down permanent you control is turned face up, put a +1/+1 counter on it and a +1/+1 counter on this creature.

## The Prydwen, Steel Flagship
{4}{W}{W} — Legendary Artifact — Vehicle — 6/6 — rare
Flying
Whenever another nontoken artifact you control enters, create a 2/2 white Human Knight creature token with "This token gets +2/+2 as long as an artifact entered the battlefield under your control this turn."
Crew 2

## Reckless Reveler
{1}{R} — Creature — Satyr — 2/1 — common
{R}, Sacrifice this creature: Destroy target artifact.

## Byway Barterer
{2}{R} — Creature — Raccoon Rogue — 3/3 — rare
Menace
Whenever you expend 4, you may discard your hand. If you do, draw two cards. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)

## Dance with Devils
{3}{R} — Instant — uncommon
Create two 1/1 red Devil creature tokens. They have "When this token dies, it deals 1 damage to any target."

## Wall Crawl
{3}{G} — Enchantment — uncommon
When this enchantment enters, create a 2/1 green Spider creature token with reach, then you gain 1 life for each Spider you control.
Spiders you control get +1/+1 and can't be blocked by creatures with defender.

## Scour for Scrap
{3}{U} — Instant — uncommon
Choose one or both —
• Search your library for an artifact card, reveal it, put it into your hand, then shuffle.
• Return target artifact card from your graveyard to your hand.

## Ambassador K'Ehleyr
{2}{W} — Legendary Creature — Klingon Human Advisor — 2/2 — rare
Vigilance
Parley — At the beginning of combat on your turn, each player reveals the top card of their library, then draws a card. For each nonland card revealed this way, put a +1/+1 counter on Ambassador K'Ehleyr.

## Domineering Will
{3}{U} — Instant — rare
Target player gains control of up to three target nonattacking creatures until end of turn. Untap those creatures. They block this turn if able.

## Sand Scout
{1}{W} — Creature — Human Scout — 2/2 — rare
When this creature enters, if an opponent controls more lands than you, search your library for a Desert card, put it onto the battlefield tapped, then shuffle.
Whenever one or more land cards are put into your graveyard from anywhere, create a 1/1 red, green, and white Sand Warrior creature token. This ability triggers only once each turn.

## Scholar of Stars
{3}{U} — Creature — Human Artificer — 3/2 — common
When this creature enters, if you control an artifact, draw a card.

## Kyren Sniper
{2}{R} — Creature — Goblin — 1/1 — common
At the beginning of your upkeep, you may have this creature deal 1 damage to target player or planeswalker.

## Eidolon of the Great Revel
{R}{R} — Enchantment Creature — Spirit — 2/2 — rare
Whenever a player casts a spell with mana value 3 or less, this creature deals 2 damage to that player.

## Clever Impersonator
{2}{U}{U} — Creature — Shapeshifter — 0/0 — mythic
You may have this creature enter as a copy of any nonland permanent on the battlefield.

## Word of Binding
{X}{B}{B} — Sorcery — common
Tap X target creatures.

## Lady Spider, Maybelle Reilly
{1}{R} — Legendary Creature — Spider Human Hero — 1/3 — uncommon
Reach
Whenever you discard a card, put a +1/+1 counter on target Spider you control.

## Deep Water
{U}{U} — Enchantment — common
{U}: Until end of turn, if you tap a land you control for mana, it produces {U} instead of any other type.

## Purphoros's Intervention
{X}{R} — Sorcery — rare
Choose one —
• Create an X/1 red Elemental creature token with trample and haste. Sacrifice it at the beginning of the next end step.
• Purphoros's Intervention deals twice X damage to target creature or planeswalker.

## Requiting Hex
{B} — Instant — uncommon
As an additional cost to cast this spell, you may blight 1. (You may put a -1/-1 counter on a creature you control.)
Destroy target creature with mana value 2 or less. If this spell's additional cost was paid, you gain 2 life.

## Choice of Damnations
{5}{B} — Sorcery — Arcane — rare
Target opponent chooses a number. You may have that player lose that much life. If you don't, that player sacrifices all but that many permanents of their choice.

## Ravenous Rats
{1}{B} — Creature — Rat — 1/1 — common
When this creature enters, target opponent discards a card.

## Gandalf, Goblins' Bane // Flameshape
{2}{R} // {1}{R} — Legendary Creature — Avatar Wizard // Sorcery — Adventure — 2/3 — mythic
Whenever you cast a noncreature spell, Gandalf gets +1/+1 until end of turn and deals 1 damage to each opponent. // Look at the top two cards of your library and exile them face down. For as long as they remain exiled, you may play them if you control a Wizard.

## Jennika, Bad Apple Big Sister
{4}{W} — Legendary Creature — Mutant Ninja Turtle — 3/3 — common
When Jennika enters, create a 2/2 red Mutant creature token.
Plainscycling {2} ({2}, Discard this card: Search your library for a Plains card, reveal it, put it into your hand, then shuffle.)

## Scarlet Witch, Chaotic Avenger
{2}{U}{R} — Legendary Creature — Mutant Warlock Hero — 3/3 — rare
Flying
Whenever Scarlet Witch deals combat damage to a player, look at the top two cards of your library, then exile them face down. Then you may cast a Hero or noncreature spell from among cards exiled with Scarlet Witch without paying its mana cost.

## Arcane Savant
{3}{U}{U} — Creature — Human Wizard — 3/3 — rare
Before you shuffle your deck to start the game, you may reveal this card from your deck and exile an instant or sorcery card you drafted that isn't in your deck.
When this creature enters, copy a card you exiled with cards named Arcane Savant. You may cast the copy without paying its mana cost.

## Summary Judgment
{1}{W} — Instant — common
Summary Judgment deals 3 damage to target tapped creature.
Addendum — If you cast this spell during your main phase, it deals 5 damage instead.

## Cast Out
{3}{W} — Enchantment — uncommon
Flash
When this enchantment enters, exile target nonland permanent an opponent controls until this enchantment leaves the battlefield.
Cycling {W} ({W}, Discard this card: Draw a card.)

## Dragonfly Swarm
{1}{U}{R} — Creature — Dragon Insect — */3 — uncommon
Flying, ward {1} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
This creature's power is equal to the number of noncreature, nonland cards in your graveyard.
When this creature dies, if there's a Lesson card in your graveyard, draw a card.

## Lord Skitter, Sewer King
{2}{B} — Legendary Creature — Rat Noble — 3/3 — rare
Whenever another Rat you control enters, exile up to one target card from an opponent's graveyard.
At the beginning of combat on your turn, create a 1/1 black Rat creature token with "This token can't block."

## Spectra Ward
{3}{W}{W} — Enchantment — Aura — rare
Enchant creature
Enchanted creature gets +2/+2 and has protection from each color. This effect doesn't remove Auras. (It can't be blocked, targeted, or dealt damage by anything that's white, blue, black, red, or green.)

## Escaped Null
{3}{B} — Creature — Zombie Berserker — 1/2 — uncommon
Lifelink
Whenever this creature blocks or becomes blocked, it gets +5/+0 until end of turn.

## Jabs, Mistress of Mockery
{2}{R} — Legendary Creature — Human Rogue — 2/3 — rare
If a triggered ability of a permanent you control but don't own triggers, that ability triggers an additional time.

## Shocker, Unshakable
{4}{R}{R} — Legendary Creature — Human Rogue Villain — 5/5 — uncommon
During your turn, Shocker has first strike.
Vibro-Shock Gauntlets — When Shocker enters, he deals 2 damage to target creature and 2 damage to that creature's controller.

## Toby, Beastie Befriender
{2}{W} — Legendary Creature — Human Wizard — 1/1 — rare
When Toby enters, create a 4/4 white Beast creature token with "This token can't attack or block alone."
As long as you control four or more creature tokens, creature tokens you control have flying.

## Farewell
{4}{W}{W} — Sorcery — rare
Choose one or more —
• Exile all artifacts.
• Exile all creatures.
• Exile all enchantments.
• Exile all graveyards.

## Stonewood Invocation
{3}{G} — Instant — rare
Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
Target creature gets +5/+5 and gains shroud until end of turn. (It can't be the target of spells or abilities.)

## Anger
{3}{R} — Creature — Incarnation — 2/2 — uncommon
Haste
As long as this card is in your graveyard and you control a Mountain, creatures you control have haste.

## Hollow Warrior
{4} — Artifact Creature — Golem Warrior — 4/4 — uncommon
This creature can't attack or block unless you tap an untapped creature you control not declared as an attacking or blocking creature this combat. (This cost is paid as attackers or blockers are declared.)

## Oboro Envoy
{3}{U} — Creature — Moonfolk Wizard — 1/3 — uncommon
Flying
{2}, Return a land you control to its owner's hand: Target creature gets -X/-0 until end of turn, where X is the number of cards in your hand.

## Fatal Attraction
{2}{R} — Enchantment — Aura — common
Enchant creature
When this Aura enters, it deals 2 damage to enchanted creature.
At the beginning of your upkeep, this Aura deals 4 damage to enchanted creature.

## Mind Roots
{1}{B}{G} — Sorcery — uncommon
Target player discards two cards. Put up to one land card discarded this way onto the battlefield tapped under your control.

## Spark of Creativity
{R} — Sorcery — uncommon
Choose target creature. Exile the top card of your library. You may have Spark of Creativity deal damage to that creature equal to the exiled card's mana value. If you don't, you may play that card until end of turn.

## Chaotic Goo
{2}{R}{R} — Creature — Ooze — 0/0 — rare
This creature enters with three +1/+1 counters on it.
At the beginning of your upkeep, you may flip a coin. If you win the flip, put a +1/+1 counter on this creature. If you lose the flip, remove a +1/+1 counter from this creature.

## Blinding Flare
{R} — Sorcery — uncommon
Strive — This spell costs {R} more to cast for each target beyond the first.
Any number of target creatures can't block this turn.

## Shire Scarecrow
{2} — Artifact Creature — Scarecrow — 0/3 — common
Defender
{1}: Add one mana of any color. Activate only once each turn.

## Myojin of Towering Might
{5}{G}{G}{G} — Legendary Creature — Spirit — 8/8 — rare
Myojin of Towering Might enters with an indestructible counter on it if you cast it from your hand.
Remove an indestructible counter from Myojin of Towering Might: Distribute eight +1/+1 counters among any number of target creatures you control. They gain trample until end of turn.

## Patron of the Orochi
{6}{G}{G} — Legendary Creature — Spirit — 7/7 — rare
Snake offering (You may cast this spell any time you could cast an instant by sacrificing a Snake and paying the difference in mana costs between this and the sacrificed Snake. Mana cost includes color.)
{T}: Untap all Forests and all green creatures. Activate only once each turn.

## Fell Gravship
{2}{B} — Artifact — Spacecraft — 3/2 — uncommon
When this Spacecraft enters, mill three cards, then return a creature or Spacecraft card from your graveyard to your hand.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 8+.)
8+ | Flying, lifelink

## The Colossal Dreadmaw
{4}{G}{G} — Legendary Creature — Dinosaur — 6/6 — rare
Trample
You may cast creature cards from your hand as though they were the card Colossal Dreadmaw. (They become Colossal Dreadmaws.)

## Dredge the Mire
{3}{B} — Sorcery — rare
Each opponent chooses a creature card in their graveyard. Put those cards onto the battlefield under your control.

## Baru, Wurmspeaker
{2}{G}{G} — Legendary Creature — Human Druid — 3/3 — rare
Wurms you control get +2/+2 and have trample.
{7}{G}, {T}: Create a 4/4 green Wurm creature token. This ability costs {X} less to activate, where X is the greatest power among Wurms you control.

## Hazoret the Fervent
{3}{R} — Legendary Creature — God — 5/4 — mythic
Indestructible, haste
Hazoret can't attack or block unless you have one or fewer cards in hand.
{2}{R}, Discard a card: Hazoret deals 2 damage to each opponent.

## Increasing Vengeance
{R}{R} — Instant — rare
Copy target instant or sorcery spell you control. If this spell was cast from a graveyard, copy that spell twice instead. You may choose new targets for the copies.
Flashback {3}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Cloud of Darkness
{2}{B}{G}{G} — Legendary Creature — Avatar — 3/3 — uncommon
Flying
Particle Beam — When Cloud of Darkness enters, target creature an opponent controls gets -X/-X until end of turn, where X is the number of permanent cards in your graveyard.

## Scholar of Athreos
{2}{W} — Creature — Human Cleric — 1/4 — common
{2}{B}: Each opponent loses 1 life. You gain life equal to the life lost this way.

## Catharsis
{4}{R/W}{R/W} — Creature — Elemental Incarnation — 3/4 — mythic
When this creature enters, if {W}{W} was spent to cast it, create two 1/1 green and white Kithkin creature tokens.
When this creature enters, if {R}{R} was spent to cast it, creatures you control get +1/+1 and gain haste until end of turn.
Evoke {R/W}{R/W} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Glasswing Grace // Age-Graced Chapel
{3}{W/B}{W/B} — Enchantment — Aura // Land — uncommon
Enchant creature
Enchanted creature gets +2/+2 and has flying and lifelink. // This land enters tapped.
{T}: Add {W} or {B}.

## Brazen Cannonade
{3}{R} — Enchantment — rare
Whenever an attacking creature you control dies, this enchantment deals 2 damage to each opponent.
Raid — At the beginning of each of your postcombat main phases, if you attacked this turn, exile the top card of your library. Until end of combat on your next turn, you may play that card.

## Stab Wound
{2}{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets -2/-2.
At the beginning of the upkeep of enchanted creature's controller, that player loses 2 life.

## Geordi La Forge, Innovator
{2}{U} — Legendary Creature — Human Artificer — 2/3 — rare
Geordi La Forge can't be blocked if you control a Spacecraft.
Whenever Geordi La Forge deals combat damage to a player, draw a card.

## Infernal Sovereign
{4}{B}{B} — Creature — Demon — 6/6 — mythic
Flying, trample
Skip your draw step.
Whenever you play a land or cast a spell, you draw a card and you lose 1 life.

## Sea Gate Loremaster
{4}{U} — Creature — Merfolk Wizard Ally — 1/3 — rare
{T}: Draw a card for each Ally you control.

## Final Strike
{2}{B}{B} — Sorcery — rare
As an additional cost to cast this spell, sacrifice a creature.
Final Strike deals damage to target opponent or planeswalker equal to the sacrificed creature's power.

## Flowstone Giant
{2}{R}{R} — Creature — Giant — 3/3 — common
{R}: This creature gets +2/-2 until end of turn.

## Warrior's Oath
{R}{R} — Sorcery — mythic
Take an extra turn after this one. At the beginning of that turn's end step, you lose the game.

## Daring Thief
{2}{U} — Creature — Human Rogue — 2/3 — rare
Inspired — Whenever this creature becomes untapped, you may exchange control of target nonland permanent you control and target permanent an opponent controls that shares a card type with it.

## Skithiryx, the Blight Dragon
{3}{B}{B} — Legendary Creature — Phyrexian Dragon Skeleton — 4/4 — mythic
Flying
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
{B}: Skithiryx gains haste until end of turn.
{B}{B}: Regenerate Skithiryx.

## Lost Isle Calling
{1}{U} — Enchantment — rare
Whenever you scry, put a verse counter on this enchantment.
{4}{U}{U}, Exile this enchantment: Draw a card for each verse counter on this enchantment. If it had seven or more verse counters on it, take an extra turn after this one. Activate only as a sorcery.

## Waterbender Ascension
{1}{U} — Enchantment — rare
Whenever a creature you control deals combat damage to a player, put a quest counter on this enchantment. Then if it has four or more quest counters on it, draw a card.
Waterbend {4}: Target creature can't be blocked this turn. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

## Prismatic Strands
{2}{W} — Instant — common
Prevent all damage that sources of the color of your choice would deal this turn.
Flashback—Tap an untapped white creature you control. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Scrap Mastery
{3}{R}{R} — Sorcery — rare
Each player exiles all artifact cards from their graveyard, then sacrifices all artifacts they control, then puts all cards they exiled this way onto the battlefield.

## Quarry Hauler
{3}{G} — Creature — Camel — 4/3 — common
When this creature enters, for each kind of counter on target permanent, put another counter of that kind on it or remove one from it.

## Mass Manipulation
{X}{X}{U}{U}{U}{U} — Sorcery — rare
Gain control of X target creatures and/or planeswalkers.

## Farsight Adept
{2}{W} — Creature — Kor Wizard — 3/3 — common
When this creature enters, you and target opponent each draw a card.

## Confirm Suspicions
{3}{U}{U} — Instant — rare
Counter target spell.
Investigate three times. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Angel of the Ruins
{5}{W}{W} — Artifact Creature — Angel — 5/7 — rare
Flying
When this creature enters, exile up to two target artifacts and/or enchantments.
Plainscycling {2} ({2}, Discard this card: Search your library for a Plains card, reveal it, put it into your hand, then shuffle.)

## Toxin Sliver
{3}{B} — Creature — Sliver — 3/3 — rare
Whenever a Sliver deals combat damage to a creature, destroy that creature. It can't be regenerated.

## Drag Down
{2}{B} — Instant — common
Domain — Target creature gets -1/-1 until end of turn for each basic land type among lands you control.

## Plan the Heist
{2}{U}{U} — Sorcery — uncommon
Surveil 3 if you have no cards in hand. Then draw three cards. (To surveil 3, look at the top three cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
Plot {3}{U} (You may pay {3}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Dryad Greenseeker
{1}{G} — Creature — Dryad — 1/3 — uncommon
{T}: Look at the top card of your library. If it's a land card, you may reveal it and put it into your hand.

## Judgment Bolt
{3}{R} — Instant — rare
Judgment Bolt deals 5 damage to target creature and X damage to that creature's controller, where X is the number of Equipment you control.

## Olinda the Oblivious
{3}{B} — Legendary Creature — Skunk Rogue — 3/3 — rare
Whenever Olinda enters or attacks, for each opponent, put an odor counter on up to one target creature that player controls without an odor counter on it. Each of those creatures has "At the beginning of your upkeep, you lose 2 life" for as long as it has an odor counter on it. (They continue to smell after Olinda has left the battlefield.)

## Earth Rift
{3}{R} — Sorcery — common
Destroy target land.
Flashback {5}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Colossus of Akros
{8} — Artifact Creature — Golem — 10/10 — rare
Defender, indestructible
{10}: Monstrosity 10. (If this creature isn't monstrous, put ten +1/+1 counters on it and it becomes monstrous.)
As long as this creature is monstrous, it has trample and can attack as though it didn't have defender.

## Mystic Snake
{1}{G}{U}{U} — Creature — Snake — 2/2 — rare
Flash
When this creature enters, counter target spell.

## Dutiful Thrull
{W} — Creature — Thrull — 1/1 — common
{B}: Regenerate this creature.

## Slum Reaper
{3}{B} — Creature — Horror — 4/2 — common
When this creature enters, each player sacrifices a creature of their choice.

## Gather Courage
{G} — Instant — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Target creature gets +2/+2 until end of turn.

## Mirrorhall Mimic // Ghastly Mimicry
{3}{U} — Creature — Spirit // Enchantment — Aura — 0/0 — rare
You may have this creature enter as a copy of any creature on the battlefield, except it's a Spirit in addition to its other types.
Disturb {3}{U}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
At the beginning of your upkeep, create a token that's a copy of enchanted creature, except it's a Spirit in addition to its other types.
If Ghastly Mimicry would be put into a graveyard from anywhere, exile it instead.

## Monk Realist
{1}{W} — Creature — Human Monk Cleric — 1/1 — common
When this creature enters, destroy target enchantment.

## Dusk Charger
{3}{B} — Creature — Horse — 3/3 — common
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
This creature gets +2/+2 as long as you have the city's blessing.

## Dusk Mangler
{5}{B}{B} — Creature — Horror — 5/4 — uncommon
As an additional cost to cast this spell, sacrifice a creature, discard a card, or pay 4 life.
When this creature enters, each opponent sacrifices a creature of their choice, discards a card, and loses 4 life.

## Evolving Wilds
(no cost) — Land — common
{T}, Sacrifice this land: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Gagh Slinger
{2}{R} — Creature — Klingon Warrior — 3/2 — rare
Klingon spells and Warrior spells you cast cost {1} less to cast.
Whenever another Klingon or Warrior you control enters, this creature deals 1 damage to each opponent.

## Crimson Roc
{4}{R} — Creature — Bird — 2/2 — uncommon
Flying
Whenever this creature blocks a creature without flying, this creature gets +1/+0 and gains first strike until end of turn.

## Tsabo's Assassin
{2}{B}{B} — Creature — Phyrexian Zombie Assassin — 1/1 — rare
{T}: Destroy target creature if it shares a color with the most common color among all permanents or a color tied for most common. A creature destroyed this way can't be regenerated.

## Skizzik
{3}{R} — Creature — Elemental — 5/3 — uncommon
Kicker {R} (You may pay an additional {R} as you cast this spell.)
Trample, haste
At the beginning of the end step, if this creature wasn't kicked, sacrifice it.

## Deathgorge Scavenger
{2}{G} — Creature — Dinosaur — 3/2 — rare
Whenever this creature enters or attacks, you may exile target card from a graveyard. If a creature card is exiled this way, you gain 2 life. If a noncreature card is exiled this way, this creature gets +1/+1 until end of turn.

## Erebor Flamesmith
{1}{R} — Creature — Dwarf Artificer — 2/1 — common
Whenever you cast an instant or sorcery spell, this creature deals 1 damage to each opponent.

## Shivan Sand-Mage
{2}{R}{R} — Creature — Lizard Shaman — 3/2 — uncommon
When this creature enters, choose one —
• Remove two time counters from target permanent or suspended card.
• Put two time counters on target permanent with a time counter on it or suspended card.
Suspend 4—{R}

## Startling Development
{1}{U} — Instant — common
Until end of turn, target creature becomes a blue Serpent with base power and toughness 4/4.
Cycling {1} ({1}, Discard this card: Draw a card.)

## C.A.M.P.
{3} — Artifact — Fortification — uncommon
Whenever fortified land is tapped for mana, put a +1/+1 counter on target creature you control. If that creature shares a color with the mana that land produced, create a Junk token. (It's an artifact with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")
Fortify {3} ({3}: Attach to target land you control. Fortify only as a sorcery.)

## Mm'menon, the Right Hand
{3}{U}{U} — Legendary Creature — Jellyfish Advisor — 3/4 — rare
Flying
You may look at the top card of your library any time.
You may cast artifact spells from the top of your library.
Artifacts you control have "{T}: Add {U}. Spend this mana only to cast a spell from anywhere other than your hand."

## Crown of Vigor
{1}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1.
Sacrifice this Aura: Enchanted creature and other creatures that share a creature type with it get +1/+1 until end of turn.

## Apathy
{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature doesn't untap during its controller's untap step.
At the beginning of the upkeep of enchanted creature's controller, that player may discard a card at random. If the player does, untap that creature.

## Thermal Flux
{U} — Instant — common
Choose one —
• Target nonsnow permanent becomes snow until end of turn.
• Target snow permanent isn't snow until end of turn.
Draw a card at the beginning of the next turn's upkeep.

## Drag Under
{2}{U} — Sorcery — common
Return target creature to its owner's hand.
Draw a card.

## Geist of the Lonely Vigil
{1}{W} — Creature — Spirit Cleric — 2/3 — uncommon
Defender, flying
Delirium — This creature can attack as though it didn't have defender as long as there are four or more card types among cards in your graveyard.

## Form a Posse
{X}{R}{W} — Sorcery — uncommon
Create X 1/1 red Mercenary creature tokens with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."

## Mandroid Squadron
{1}{W} — Artifact Creature — Human Soldier — 0/4 — common
When this creature enters, you gain 2 life.

## Diresight
{2}{B} — Sorcery — common
Surveil 2, then draw two cards. You lose 2 life. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Marvin, Murderous Mimic
{2} — Legendary Artifact Creature — Toy — 2/2 — rare
Marvin has all activated abilities of creatures you control that don't have the same name as this creature.

## Broodguard Elite
{X}{G}{G} — Creature — Insect Knight — 0/0 — uncommon
This creature enters with X +1/+1 counters on it.
When this creature leaves the battlefield, put its counters on target creature you control.
Warp {X}{G} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Manic Vandal
{2}{R} — Creature — Human Warrior — 2/2 — common
When this creature enters, destroy target artifact.

## Crashing Centaur
{4}{G}{G} — Creature — Centaur — 3/4 — uncommon
{G}, Discard a card: This creature gains trample until end of turn.
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +2/+2 and has shroud. (It can't be the target of spells or abilities.)

## Bombur, Gentle Dreamer
{2}{R} — Legendary Creature — Dwarf Bard — 5/3 — uncommon
Storied (If you control three or more artifacts, legendaries, and/or Sagas, you have an enduring story for the rest of the game.)
Bombur doesn't untap during your untap step unless you have an enduring story.

## Bat Whisperer
{3}{B} — Creature — Vampire — 4/2 — common
When this creature enters, if an opponent lost life this turn, create a 1/1 black Bat creature token with flying.

## Sheoldred's Restoration
{3}{B} — Sorcery — uncommon
Kicker {2}{W} (You may pay an additional {2}{W} as you cast this spell.)
Return target creature card from your graveyard to the battlefield. If this spell was kicked, you gain life equal to that card's mana value. Otherwise, you lose that much life.
Exile Sheoldred's Restoration.

## Gaseous Form
{2}{U} — Enchantment — Aura — common
Enchant creature
Prevent all combat damage that would be dealt to and dealt by enchanted creature.

## Seething Pathblazer
{2}{R} — Creature — Elemental Warrior — 2/2 — common
Sacrifice an Elemental: This creature gets +2/+0 and gains first strike until end of turn.

## Okiba-Gang Shinobi
{3}{B}{B} — Creature — Rat Ninja — 3/2 — common
Ninjutsu {3}{B} ({3}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever this creature deals combat damage to a player, that player discards two cards.

## The Speed Demon
{3}{B}{B} — Legendary Creature — Demon — 5/5 — mythic
Flying, trample
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
At the beginning of your end step, you draw X cards and lose X life, where X is your speed.

## Park Heights Pegasus
{G}{W} — Creature — Pegasus — 2/1 — rare
Flying, trample
Whenever this creature deals combat damage to a player, draw a card if you had two or more creatures enter the battlefield under your control this turn.

## Angelic Gift
{1}{W} — Enchantment — Aura — common
Enchant creature
When this Aura enters, draw a card.
Enchanted creature has flying.

## Mirror of the Forebears
{2} — Artifact — uncommon
As this artifact enters, choose a creature type.
{1}: Until end of turn, this artifact becomes a copy of target creature you control of the chosen type, except it's an artifact in addition to its other types.

## Radiant Essence
{1}{G}{W} — Creature — Spirit — 2/3 — uncommon
This creature gets +1/+2 as long as an opponent controls a black permanent.

## Skyclave Cleric // Skyclave Basilica
{1}{W} — Creature — Kor Cleric // Land — 1/3 — uncommon
When this creature enters, you gain 2 life. // This land enters tapped.
{T}: Add {W}.

## Strategic Intervention
{1}{W} — Enchantment — uncommon
Whenever a creature you control attacks alone, it gets +1/+1 until end of turn. Tap up to one target creature defending player controls.

## So Tiny
{U} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature gets -2/-0. It gets -6/-0 instead as long as its controller has seven or more cards in their graveyard.

## Town Gossipmonger // Incited Rabble
{W} — Creature — Human // Creature — Human — 1/1 — uncommon
{T}, Tap an untapped creature you control: Transform this creature. // This creature attacks each combat if able.
{2}: This creature gets +1/+0 until end of turn.

## Mind Sludge
{4}{B} — Sorcery — uncommon
Target player discards a card for each Swamp you control.

## Bloodline Pretender
{3} — Artifact Creature — Shapeshifter — 2/2 — uncommon
Changeling (This card is every creature type.)
As this creature enters, choose a creature type.
Whenever another creature you control of the chosen type enters, put a +1/+1 counter on this creature.

## Baseball Bat
{G}{W} — Artifact — Equipment — uncommon
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +1/+1.
Whenever equipped creature attacks, tap up to one target creature.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Edgewall Inn
(no cost) — Land — uncommon
This land enters tapped.
As this land enters, choose a color.
{T}: Add one mana of the chosen color.
{3}, {T}, Sacrifice this land: Return target card that has an Adventure from your graveyard to your hand.

## Inferno
{5}{R}{R} — Instant — rare
Inferno deals 6 damage to each creature and each player.

## Urgent Exorcism
{1}{W} — Instant — common
Destroy target Spirit or enchantment.

## Sunscorch Regent
{3}{W}{W} — Creature — Dragon — 4/3 — rare
Flying
Whenever an opponent casts a spell, put a +1/+1 counter on this creature and you gain 1 life.

## Endless Detour
{G}{W}{U} — Instant — rare
The owner of target spell, nonland permanent, or card in a graveyard puts it on their choice of the top or bottom of their library.

## Tome Blast
{1}{R} — Sorcery — common
Tome Blast deals 2 damage to any target.
Flashback {4}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Skirk Ridge Exhumer
{1}{B} — Creature — Zombie Spellshaper — 1/1 — uncommon
{B}, {T}, Discard a card: Create a 1/1 black Zombie Goblin creature token named Festering Goblin. It has "When this token dies, target creature gets -1/-1 until end of turn."

## Divinity of Pride
{W/B}{W/B}{W/B}{W/B}{W/B} — Creature — Spirit Avatar — 4/4 — rare
Flying, lifelink
This creature gets +4/+4 as long as you have 25 or more life.

## Drivnod, Carnage Dominus
{3}{B}{B} — Legendary Creature — Phyrexian Horror — 8/3 — mythic
If a creature dying causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.
{B/P}{B/P}, Exile three creature cards from your graveyard: Put an indestructible counter on Drivnod. ({B/P} can be paid with either {B} or 2 life.)

## Ellie and Alan, Paleontologists
{2}{G}{W}{U} — Legendary Creature — Human Scientist — 2/5 — rare
{T}, Exile a creature card from your graveyard: Discover X, where X is the mana value of the exiled card. Activate only as a sorcery. (Exile cards from the top of your library until you exile a nonland card with that mana value or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Engineered Might
{3}{G}{W} — Sorcery — uncommon
Choose one —
• Target creature gets +5/+5 and gains trample until end of turn.
• Creatures you control get +2/+2 and gain vigilance until end of turn.

## Spelltwine
{5}{U} — Sorcery — rare
Exile target instant or sorcery card from your graveyard and target instant or sorcery card from an opponent's graveyard. Copy those cards. Cast the copies if able without paying their mana costs. Exile Spelltwine.

## Krosan Drover
{3}{G} — Creature — Elf — 2/2 — common
Creature spells you cast with mana value 6 or greater cost {2} less to cast.

## Goblin Dynamo
{5}{R}{R} — Creature — Goblin Mutant — 4/4 — uncommon
{T}: This creature deals 1 damage to any target.
{X}{R}, {T}, Sacrifice this creature: It deals X damage to any target.

## Dreamstealer
{2}{B} — Creature — Human Wizard — 1/2 — rare
Menace
Whenever this creature deals combat damage to a player, that player discards that many cards.
Eternalize {4}{B}{B} ({4}{B}{B}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Human Wizard with no mana cost. Eternalize only as a sorcery.)

## Tideforce Elemental
{2}{U} — Creature — Elemental — 2/1 — uncommon
{U}, {T}: You may tap or untap another target creature.
Landfall — Whenever a land you control enters, you may untap this creature.

## Twisted Justice
{4}{U}{B} — Sorcery — uncommon
Target player sacrifices a creature of their choice. You draw cards equal to that creature's power.

## Bant Panorama
(no cost) — Land — common
{T}: Add {C}.
{1}, {T}, Sacrifice this land: Search your library for a basic Forest, Plains, or Island card, put it onto the battlefield tapped, then shuffle.

## Fugitive Listener
{2}{B} — Creature — El-Aurian Scout — 3/1 — common
When this creature enters, each opponent discards a card.

## Uncovered Clues
{2}{U} — Sorcery — common
Look at the top four cards of your library. You may reveal up to two instant and/or sorcery cards from among them and put the revealed cards into your hand. Put the rest on the bottom of your library in any order.

## Ent-Draught Basin
{2} — Artifact — uncommon
{X}, {T}: Put a +1/+1 counter on target creature with power X. Activate only as a sorcery.

## Prickly Pair
{2}{R} — Creature — Plant Mercenary — 2/2 — common
When this creature enters, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."

## Persistent Marshstalker
{1}{B} — Creature — Rat Berserker — 3/1 — uncommon
This creature gets +1/+0 for each other Rat you control.
Threshold — Whenever you attack with one or more Rats, if there are seven or more cards in your graveyard, you may pay {2}{B}. If you do, return this card from your graveyard to the battlefield tapped and attacking.

## Genju of the Spires
{R} — Enchantment — Aura — uncommon
Enchant Mountain
{2}: Enchanted Mountain becomes a 6/1 red Spirit creature until end of turn. It's still a land.
When enchanted Mountain is put into a graveyard, you may return this card from your graveyard to your hand.

## Ethersworn Canonist
{1}{W} — Artifact Creature — Human Cleric — 2/2 — rare
Each player who has cast a nonartifact spell this turn can't cast additional nonartifact spells.

## Omnath, Locus of Mana
{2}{G} — Legendary Creature — Elemental — 1/1 — mythic
You don't lose unspent green mana as steps and phases end.
Omnath gets +1/+1 for each unspent green mana you have.

## Abeyance
{1}{W} — Instant — rare
Until end of turn, target player can't cast instant or sorcery spells, and that player can't activate abilities that aren't mana abilities.
Draw a card.

## Marshdrinker Giant
{3}{G}{G} — Creature — Giant Warrior — 4/3 — uncommon
When this creature enters, destroy target Island or Swamp an opponent controls.

## Rampage of the Clans
{3}{G} — Instant — rare
Destroy all artifacts and enchantments. For each permanent destroyed this way, its controller creates a 3/3 green Centaur creature token.

## Energy Field
{1}{U} — Enchantment — rare
Prevent all damage that would be dealt to you by sources you don't control.
When a card is put into your graveyard from anywhere, sacrifice this enchantment.

## Stitch Together
{B}{B} — Sorcery — uncommon
Return target creature card from your graveyard to your hand.
Threshold — Return that card from your graveyard to the battlefield instead if there are seven or more cards in your graveyard.

## Shelob's Ambush
{B} — Instant — common
Target creature gets +1/+2 and gains deathtouch until end of turn. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Guardian of the Great Conduit
{3}{G} — Creature — Elemental — 2/4 — uncommon
Reach (This creature can block creatures with flying.)
As long as you control a Nissa planeswalker, this creature gets +2/+0 and has vigilance. (Attacking doesn't cause it to tap.)

## Kardur's Vicious Return
{2}{B}{R} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — You may sacrifice a creature. When you do, this Saga deals 3 damage to any target.
II — Each player discards a card.
III — Return target creature card from your graveyard to the battlefield. Put a +1/+1 counter on it. It gains haste until your next turn.

## Punish Ignorance
{W}{U}{U}{B} — Instant — rare
Counter target spell. Its controller loses 3 life and you gain 3 life.

## Icewind Stalwart
{3}{W} — Creature — Tiefling Warrior — 3/3 — common
Protection Fighting Style — When this creature enters, exile up to one target non-Warrior creature you control, then return it to the battlefield under its owner's control.

## Battlegrace Angel
{3}{W}{W} — Creature — Angel — 4/4 — rare
Flying
Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
Whenever a creature you control attacks alone, it gains lifelink until end of turn.

## Radiant's Judgment
{2}{W} — Instant — common
Destroy target creature with power 4 or greater.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Lumbering Laundry
{5} — Artifact Creature — Golem — 4/5 — uncommon
{2}: Until end of turn, you may look at face-down creatures you don't control any time.
Disguise {5} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

## Gravecrawler
{B} — Creature — Zombie — 2/1 — rare
This creature can't block.
You may cast this card from your graveyard as long as you control a Zombie.

## Dr. Beverly Crusher
{2}{W} — Legendary Creature — Human Doctor — 2/2 — mythic
If you gaining life causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.
Whenever you gain life, put a +1/+1 counter on Dr. Crusher.

## Agent of Stromgald
{R} — Creature — Human Knight — 1/1 — common
{R}: Add {B}.

## Flowerfoot Swordmaster
{W} — Creature — Mouse Soldier — 1/2 — uncommon
Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, Mice you control get +1/+0 until end of turn.

## Mouser Attack!
{1}{R} — Instant — common
Choose one —
• Create a 1/1 colorless Robot artifact creature token.
• Target creature gets +3/+0 and gains first strike until end of turn.

## Long Feng, Grand Secretariat
{1}{B/G}{B/G} — Legendary Creature — Human Advisor — 2/3 — uncommon
Whenever another creature you control or a land you control is put into a graveyard from the battlefield, put a +1/+1 counter on target creature you control.

## Defiant Survivor
{2}{G} — Creature — Human Survivor — 3/2 — uncommon
Survival — At the beginning of your second main phase, if this creature is tapped, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

## Barrier Breach
{2}{G} — Instant — uncommon
Exile up to three target enchantments.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Zendikar's Roil
{3}{G}{G} — Enchantment — uncommon
Landfall — Whenever a land you control enters, create a 2/2 green Elemental creature token.

## Mystical Teachings
{3}{U} — Instant — uncommon
Search your library for an instant card or a card with flash, reveal it, put it into your hand, then shuffle.
Flashback {5}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Monk of the Open Hand
{W} — Creature — Elf Monk — 1/1 — uncommon
Flurry of Blows — Whenever you cast your second spell each turn, put a +1/+1 counter on this creature.

## Messenger's Speed
{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature has trample and haste.

## Isolation at Orthanc
{3}{U} — Instant — common
Put target creature into its owner's library second from the top.

## Ancient Gold Dragon
{5}{W}{W} — Creature — Elder Dragon — 7/10 — mythic
Flying
Whenever this creature deals combat damage to a player, roll a d20. You create a number of 1/1 blue Faerie Dragon creature tokens with flying equal to the result.
