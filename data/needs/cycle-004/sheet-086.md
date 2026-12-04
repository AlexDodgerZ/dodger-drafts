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

## Moment of Triumph
{W} — Instant — common
Target creature gets +2/+2 until end of turn. You gain 2 life.

## Daru Mender
{W} — Creature — Human Cleric — 1/1 — uncommon
Morph {W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, regenerate target creature.

## Brought Back
{W}{W} — Instant — rare
Choose up to two target permanent cards in your graveyard that were put there from the battlefield this turn. Return them to the battlefield tapped.

## Spell Burst
{X}{U} — Instant — uncommon
Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
Counter target spell with mana value X.

## Possibility Technician
{2}{R} — Creature — Kavu Artificer — 3/3 — rare
Whenever this creature or another Kavu you control enters, exile the top card of your library. For as long as that card remains exiled, you may play it if you control a Kavu.
Warp {1}{R} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Hazel's Nocturne
{3}{B} — Instant — uncommon
Return up to two target creature cards from your graveyard to your hand. Each opponent loses 2 life and you gain 2 life.

## Ruinous Ultimatum
{R}{R}{W}{W}{W}{B}{B} — Sorcery — rare
Destroy all nonland permanents your opponents control.

## Master of Barbs
{1}{R} — Creature — Lizard Bard — 2/1 — rare
Menace
Whenever one or more opponents are dealt noncombat damage, creatures you control get +1/+0 until end of turn.

## Howling Moon
{2}{G} — Enchantment — rare
At the beginning of combat on your turn, target Wolf or Werewolf you control gets +2/+2 until end of turn.
Whenever an opponent casts their second spell each turn, create a 2/2 green Wolf creature token.

## Haliya, Ascendant Cadet
{2}{G}{W}{W} — Legendary Creature — Human Soldier — 3/3 — uncommon
Whenever Haliya enters or attacks, put a +1/+1 counter on target creature you control.
Whenever one or more creatures you control with +1/+1 counters on them deal combat damage to a player, draw a card.

## Vampiric Sliver
{3}{B} — Creature — Sliver — 3/3 — uncommon
All Sliver creatures have "Whenever a creature dealt damage by this creature this turn dies, put a +1/+1 counter on this creature."

## Scarred Vinebreeder
{1}{B} — Creature — Elf Shaman — 1/1 — common
{2}{B}, Exile an Elf card from your graveyard: This creature gets +3/+3 until end of turn.

## Insatiable Souleater
{4} — Artifact Creature — Phyrexian Beast — 5/1 — common
{G/P}: This creature gains trample until end of turn. ({G/P} can be paid with either {G} or 2 life.)

## Boros Battleshaper
{5}{R}{W} — Creature — Minotaur Soldier — 5/5 — rare
At the beginning of each combat, up to one target creature attacks or blocks this combat if able and up to one target creature can't attack or block this combat.

## Umbra Stalker
{4}{B}{B}{B} — Creature — Elemental — */* — rare
Chroma — Umbra Stalker's power and toughness are each equal to the number of black mana symbols in the mana costs of cards in your graveyard.

## Artifact Possession
{2}{B} — Enchantment — Aura — common
Enchant artifact
Whenever enchanted artifact becomes tapped or a player activates an ability of enchanted artifact without {T} in its activation cost, this Aura deals 2 damage to that artifact's controller.

## Prying Blade
{1} — Artifact — Equipment — common
Equipped creature gets +1/+0.
Whenever equipped creature deals combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Attended Socialite
{1}{G} — Creature — Elf Druid — 2/1 — common
Alliance — Whenever another creature you control enters, this creature gets +1/+1 until end of turn.

## Darklight Phoenix
{3}{B} — Creature — Phoenix — 3/2 — mythic
Flying, haste
At the beginning of combat on your turn, if two or more creatures died this turn, return this card from your graveyard to the battlefield.

## Sanguine Bond
{3}{B}{B} — Enchantment — rare
Whenever you gain life, target opponent loses that much life.

## Bazaar Trader
{1}{R} — Creature — Goblin — 1/1 — rare
{T}: Target player gains control of target artifact, creature, or land you control.

## Ragost, Deft Gastronaut
{R}{W} — Legendary Creature — Lobster Citizen — 2/2 — rare
Artifacts you control are Foods in addition to their other types and have "{2}, {T}, Sacrifice this artifact: You gain 3 life."
{1}, {T}, Sacrifice a Food: Ragost deals 3 damage to each opponent.
At the beginning of each end step, if you gained life this turn, untap Ragost.

## Sustenance
{1}{G} — Enchantment — uncommon
{1}, Sacrifice a land: Target creature gets +1/+1 until end of turn.

## Aven Battle Priest
{5}{W} — Creature — Bird Cleric — 3/3 — common
Flying (This creature can't be blocked except by creatures with flying or reach.)
When this creature enters, you gain 3 life.

## Pumpkin Bombs
{1}{R} — Artifact — rare
{T}, Discard two cards: Draw three cards, then put a fuse counter on this artifact. It deals damage equal to the number of fuse counters on it to target opponent. They gain control of this artifact.

## Jace, Wielder of Mysteries
{1}{U}{U}{U} — Legendary Planeswalker — Jace — rare
If you would draw a card while your library has no cards in it, you win the game instead.
+1: Target player mills two cards. Draw a card.
−8: Draw seven cards. Then if your library has no cards in it, you win the game.

## Ramunap Ruins
(no cost) — Land — Desert — uncommon
{T}: Add {C}.
{T}, Pay 1 life: Add {R}.
{2}{R}{R}, {T}, Sacrifice a Desert: This land deals 2 damage to each opponent.

## Prized Unicorn
{3}{G} — Creature — Unicorn — 2/2 — common
All creatures able to block this creature do so.

## Riverfall Mimic
{1}{U/R} — Creature — Shapeshifter — 2/1 — common
Whenever you cast a spell that's both blue and red, this creature has base power and toughness 3/3 until end of turn and can't be blocked this turn.

## Breeches, the Blastmaker
{1}{U}{R} — Legendary Creature — Goblin Pirate — 3/3 — rare
Menace
Whenever you cast your second spell each turn, you may sacrifice an artifact. If you do, flip a coin. When you win the flip, copy that spell. You may choose new targets for the copy. When you lose the flip, Breeches deals damage equal to that spell's mana value to any target.

## Pardic Miner
{1}{R} — Creature — Dwarf — 1/1 — rare
Sacrifice this creature: Target player can't play lands this turn.

## Trystan's Command
{4}{B}{G} — Kindred Sorcery — Elf — rare
Choose two —
• Create a token that's a copy of target Elf you control.
• Return one or two target permanent cards from your graveyard to your hand.
• Destroy target creature or enchantment.
• Creatures target player controls get +3/+3 until end of turn. Untap them.

## Clockwork Servant
{3} — Artifact Creature — Gnome — 2/3 — uncommon
Adamant — When this creature enters, if at least three mana of the same color was spent to cast it, draw a card.

## Viper's Kiss
{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -1/-1, and its activated abilities can't be activated.

## Timesifter
{5} — Artifact — rare
At the beginning of each upkeep, each player exiles the top card of their library. The player who exiled the card with the greatest mana value takes an extra turn after this one. If two or more players' cards are tied for greatest, the tied players repeat this process until the tie is broken.

## Mowu, Loyal Companion
{3}{G} — Legendary Creature — Dog — 3/3 — uncommon
Vigilance, trample
If one or more +1/+1 counters would be put on Mowu, that many plus one +1/+1 counters are put on it instead.

## Yavimaya Sojourner
{7}{G} — Creature — Treefolk — 4/6 — common
Domain — This spell costs {1} less to cast for each basic land type among lands you control.

## Eerie Soultender
{2}{B} — Creature — Spirit Cleric — 3/1 — common
When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
{4}{B}, Exile this card from your graveyard: Return another target creature card from your graveyard to your hand.

## Ondu Knotmaster // Throw a Line
{2}{W}{B} // {W}{B} — Creature — Kor Rogue // Sorcery — Adventure — 2/2 — uncommon
Lifelink
Whenever another modified creature you control dies, put two +1/+1 counters on this creature. // Distribute two +1/+1 counters among one or two target creatures. (Then exile this card. You may cast the creature later from exile.)

## Zhao, the Moon Slayer
{1}{R} — Legendary Creature — Human Soldier — 2/2 — rare
Menace
Nonbasic lands enter tapped.
{7}: Put a conqueror counter on Zhao.
As long as Zhao has a conqueror counter on him, nonbasic lands are Mountains. (They lose all other land types and abilities and have "{T}: Add {R}.")

## Linden, the Steadfast Queen
{W}{W}{W} — Legendary Creature — Human Noble — 3/3 — rare
Vigilance (Attacking doesn't cause this creature to tap.)
Whenever a white creature you control attacks, you gain 1 life.

## Heroes' Bane
{3}{G}{G} — Creature — Hydra — 0/0 — rare
This creature enters with four +1/+1 counters on it.
{2}{G}{G}: Put X +1/+1 counters on this creature, where X is its power.

## Blizzard Strix
{4}{U} — Snow Creature — Bird — 3/2 — uncommon
Flash
Flying
When this creature enters, if you control another snow permanent, exile target permanent other than this creature. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Seton's Scout
{1}{G} — Creature — Centaur Druid Scout Archer — 2/1 — uncommon
Reach (This creature can block creatures with flying.)
Threshold — This creature gets +2/+2 as long as there are seven or more cards in your graveyard.

## Trapjaw Tyrant
{3}{W}{W} — Creature — Dinosaur — 5/5 — mythic
Enrage — Whenever this creature is dealt damage, exile target creature an opponent controls until this creature leaves the battlefield.

## Contractual Safeguard
{2}{W} — Instant — rare
Addendum — If you cast this spell during your main phase, put a shield counter on a creature you control. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)
Choose a kind of counter on a creature you control. Put a counter of that kind on each other creature you control.

## Gideon of the Trials
{1}{W}{W} — Legendary Planeswalker — Gideon — mythic
+1: Until your next turn, prevent all damage target permanent would deal.
0: Until end of turn, Gideon becomes a 4/4 Human Soldier creature with indestructible that's still a planeswalker. Prevent all damage that would be dealt to him this turn.
0: You get an emblem with "As long as you control a Gideon planeswalker, you can't lose the game and your opponents can't win the game."

## Shadow in the Warp
{1}{R}{G} — Enchantment — rare
The first creature spell you cast each turn costs {2} less to cast.
Whenever an opponent casts their first noncreature spell each turn, this enchantment deals 2 damage to that player.

## Lagonna-Band Storyteller
{3}{W} — Creature — Centaur Advisor — 3/4 — uncommon
When this creature enters, you may put target enchantment card from your graveyard on top of your library. If you do, you gain life equal to its mana value.

## Viashino Branchrider
{R} — Creature — Lizard Warrior — 1/1 — common
Kicker {2}{G} (You may pay an additional {2}{G} as you cast this spell.)
Haste
If this creature was kicked, it enters with two +1/+1 counters on it.
{2}{R}: This creature gets +2/+0 until end of turn.

## Scarwood Treefolk
{3}{G} — Creature — Treefolk — 3/5 — common
This creature enters tapped.

## Violent Outburst
{1}{R}{G} — Instant — common
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
Creatures you control get +1/+0 until end of turn.

## Niv-Mizzet, Dracogenius
{2}{U}{U}{R}{R} — Legendary Creature — Dragon Wizard — 5/5 — rare
Flying
Whenever Niv-Mizzet deals damage to a player, you may draw a card.
{U}{R}: Niv-Mizzet deals 1 damage to any target.

## Curse of Silence
{W} — Enchantment — Aura Curse — rare
Enchant player
As this Aura enters, choose a card name.
Spells with the chosen name enchanted player casts cost {2} more to cast.
Whenever enchanted player casts a spell with the chosen name, you may sacrifice this Aura. If you do, draw a card.

## Lorthos, the Tidemaker
{5}{U}{U}{U} — Legendary Creature — Octopus — 8/8 — rare
Whenever Lorthos attacks, you may pay {8}. If you do, tap up to eight target permanents. Those permanents don't untap during their controllers' next untap steps.

## Profane Transfusion
{6}{B}{B}{B} — Sorcery — mythic
Two target players exchange life totals. You create an X/X colorless Horror artifact creature token, where X is the difference between those players' life totals.

## Mox Amber
{0} — Legendary Artifact — mythic
{T}: Add one mana of any color among legendary creatures and planeswalkers you control.

## Rally the Troops
{W} — Instant — uncommon
Cast this spell only during the declare attackers step and only if you've been attacked this step.
Untap all creatures you control.

## Ant-Man, Scott Lang
{1}{W} — Legendary Creature — Human Hero — 2/2 — common
{4}: Put a +1/+1 counter on Ant-Man.

## Visara the Dreadful
{3}{B}{B}{B} — Legendary Creature — Gorgon — 5/5 — rare
Flying
{T}: Destroy target creature. It can't be regenerated.

## Eye of Singularity
{3}{W} — World Enchantment — rare
When this enchantment enters, destroy each permanent with the same name as another permanent, except for basic lands. They can't be regenerated.
Whenever a permanent other than a basic land enters, destroy all other permanents with that name. They can't be regenerated.

## Plain Walker
{2}{W} — Creature — Kithkin Rogue — 2/3 — rare
Plainswalk
Planeswalkerwalk (This creature can't be blocked as long as defending player controls a planeswalker.)
Whenever Plain Walker deals combat damage to a player or planeswalker, planeswalk. (If you're playing Planechase, proceed to the next plane.)

## Aragorn, the Uniter
{R}{G}{W}{U} — Legendary Creature — Human Noble — 5/5 — mythic
Whenever you cast a white spell, create a 1/1 white Human Soldier creature token.
Whenever you cast a blue spell, scry 2.
Whenever you cast a red spell, Aragorn deals 3 damage to target opponent.
Whenever you cast a green spell, target creature gets +4/+4 until end of turn.

## Midnight Guard
{2}{W} — Creature — Human Soldier — 2/3 — common
Whenever another creature enters, untap this creature.

## Teachings of the Archaics
{2}{U} — Sorcery — Lesson — rare
If an opponent has more cards in hand than you, draw two cards. Draw three cards instead if an opponent has at least four more cards in hand than you.

## Daily Regimen
{W} — Enchantment — Aura — uncommon
Enchant creature
{1}{W}: Put a +1/+1 counter on enchanted creature.

## Firefright Mage
{R} — Creature — Goblin Spellshaper — 1/1 — common
{1}{R}, {T}, Discard a card: Target creature can't be blocked this turn except by artifact creatures and/or red creatures.

## Drag to the Roots
{2}{B}{G} — Instant — uncommon
Delirium — This spell costs {2} less to cast as long as there are four or more card types among cards in your graveyard.
Destroy target nonland permanent.

## Kinsbaile Aspirant
{W} — Creature — Kithkin Citizen — 2/1 — uncommon
As an additional cost to cast this spell, behold a Kithkin or pay {2}. (To behold a Kithkin, choose a Kithkin you control or reveal a Kithkin card from your hand.)
Whenever another creature you control enters, this creature gets +1/+1 until end of turn.

## Serpent of Yawning Depths
{4}{U}{U} — Enchantment Creature — Serpent — 6/6 — rare
Krakens, Leviathans, Octopuses, and Serpents you control can't be blocked except by Krakens, Leviathans, Octopuses, and Serpents.

## Torch Fiend
{1}{R} — Creature — Devil — 2/1 — common
{R}, Sacrifice this creature: Destroy target artifact.

## Eyekite
{1}{U} — Creature — Drake — 1/2 — common
Flying
This creature gets +2/+0 as long as you've drawn two or more cards this turn.

## Purple Pentapus
{B} — Creature — Octopus Starfish — 1/1 — common
When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
{2}{B}, Tap an untapped creature you control: Return this card from your graveyard to the battlefield tapped.

## Benthic Infiltrator
{2}{U} — Creature — Eldrazi Drone — 1/4 — common
Devoid (This card has no color.)
Ingest (Whenever this creature deals combat damage to a player, that player exiles the top card of their library.)
This creature can't be blocked.

## Elvish Mariner
{2}{U} — Creature — Elf Pilot — 3/2 — rare
Whenever this creature attacks, scry 1.
Whenever you scry, tap up to X target nonland permanents, where X is the number of cards looked at while scrying this way.

## Brigid, Who's Seen Some Stuff
{2}{W}{W} — Legendary Creature — Kithkin Archer — 3/3 — rare
Vigilance
Nimble (This creature can't be blocked by creatures with power 3 or greater.)
Kithkin you control have thoughtweft. (A creature with thoughtweft has all printed keyword abilities of other creatures you control with thoughtweft.)

## Ragged Playmate
{1}{R} — Artifact Creature — Toy — 2/2 — common
{1}, {T}: Target creature with power 2 or less can't be blocked this turn.

## Collateral Damage
{R} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Collateral Damage deals 3 damage to any target.

## Ichor Elixir
{4} — Artifact — rare
If you would roll one or more planar dice, instead roll that many planar dice plus one and ignore one.
{T}: Add {C}{C}.

## Hook Swords
{2}{R/W} — Artifact — Equipment — uncommon
When this Equipment enters, create a 1/1 white Ally creature token, then attach this Equipment to it.
During your turn, equipped creature gets +1/+1 and has first strike.
Equip {3}

## Rug of Smothering
{3} — Artifact Creature — Construct — 1/3 — uncommon
Flying
Whenever a player casts a spell, they lose 1 life for each spell they've cast this turn.

## Gix's Command
{3}{B}{B} — Sorcery — rare
Choose two —
• Put two +1/+1 counters on up to one creature. It gains lifelink until end of turn.
• Destroy each creature with power 2 or less.
• Return up to two creature cards from your graveyard to your hand.
• Each opponent sacrifices a creature with the greatest power among creatures they control.

## Moonmist
{1}{G} — Instant — common
Transform all Humans. Prevent all combat damage that would be dealt this turn by creatures other than Werewolves and Wolves. (Only double-faced cards can be transformed.)

## Lorescale Coatl
{1}{G}{U} — Creature — Snake — 2/2 — uncommon
Whenever you draw a card, put a +1/+1 counter on this creature.

## Stark's Ingenuity
{2}{U} — Enchantment — Aura — rare
Enchant creature you control
When this Aura enters, you may pay {X}. If you do, draw X cards.
Whenever you draw a card, put a +1/+1 counter on enchanted creature.

## The Spot's Portal
{2}{B} — Instant — uncommon
Put target creature on the bottom of its owner's library. You lose 2 life unless you control a Villain.

## Frenetic Raptor
{5}{R} — Creature — Dinosaur Beast — 6/6 — uncommon
Beasts can't block.

## Child of the Pack // Savage Packmate
{2}{R}{G} — Creature — Human Werewolf // Creature — Werewolf — 2/5 — uncommon
{2}{R}{G}: Create a 2/2 green Wolf creature token.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Trample
Other creatures you control get +1/+0.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Riveteers Confluence
{2}{B}{R}{G} — Sorcery — rare
Choose three. You may choose the same mode more than once.
• You draw a card and you lose 1 life.
• Riveteers Confluence deals 1 damage to each creature and planeswalker you don't control.
• You may put a land card from your hand or graveyard onto the battlefield tapped.

## Beetle, Legacy Criminal
{3}{U} — Legendary Creature — Human Rogue Villain — 3/3 — common
Flying
{1}{U}, Exile this card from your graveyard: Put a +1/+1 counter on target creature. It gains flying until end of turn. Activate only as a sorcery.

## Volatile Claws
{2}{R} — Instant — common
Until end of turn, creatures you control get +2/+0 and gain all creature types.

## Mabel, Heir to Cragflame
{1}{R}{W} — Legendary Creature — Mouse Soldier — 3/3 — rare
Other Mice you control get +1/+1.
When Mabel enters, create Cragflame, a legendary colorless Equipment artifact token with "Equipped creature gets +1/+1 and has vigilance, trample, and haste" and equip {2}.

## Nissa, Vastwood Seer // Nissa, Sage Animist
{2}{G} — Legendary Creature — Elf Scout // Legendary Planeswalker — Nissa — 2/2 — mythic
When Nissa enters, you may search your library for a basic Forest card, reveal it, put it into your hand, then shuffle.
Whenever a land you control enters, if you control seven or more lands, exile Nissa, then return her to the battlefield transformed under her owner's control. // +1: Reveal the top card of your library. If it's a land card, put it onto the battlefield. Otherwise, put it into your hand.
−2: Create Ashaya, the Awoken World, a legendary 4/4 green Elemental creature token.
−7: Untap up to six target lands. They become 6/6 Elemental creatures. They're still lands.

## Simplify
{G} — Sorcery — common
Each player sacrifices an enchantment of their choice.

## The Third Doctor
{2}{G}{U} — Legendary Creature — Time Lord Doctor — 2/2 — rare
Trample
The Third Doctor gets +1/+1 for each noncreature token you control.
When The Third Doctor enters, create your choice of a Clue token, a Food token, or a Treasure token.

## Open the Armory
{1}{W} — Sorcery — uncommon
Search your library for an Aura or Equipment card, reveal it, put it into your hand, then shuffle.

## Pacesetter Paragon
{2}{R} — Creature — Human Pilot — 2/3 — uncommon
Exhaust — {2}{R}: Put a +1/+1 counter on this creature. It gains double strike until end of turn. (Activate each exhaust ability only once.)

## Twisted Sewer-Witch
{3}{B}{B} — Creature — Human Warlock — 3/4 — uncommon
When this creature enters, create a 1/1 black Rat creature token with "This creature can't block." Then for each Rat you control, create a Wicked Role token attached to that Rat. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1. When this token is put into a graveyard, each opponent loses 1 life.)

## Blot Out
{2}{B} — Instant — uncommon
Target opponent exiles a creature or planeswalker they control with the greatest mana value among creatures and planeswalkers they control.

## Reweave
{5}{U} — Instant — Arcane — rare
Target permanent's controller sacrifices it. If the player does, they reveal cards from the top of their library until they reveal a permanent card that shares a card type with the sacrificed permanent, put that card onto the battlefield, then shuffle.
Splice onto Arcane {2}{U}{U} (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Siege Veteran
{2}{W} — Creature — Human Soldier — 2/2 — rare
At the beginning of combat on your turn, put a +1/+1 counter on target creature you control.
Whenever another nontoken Soldier you control dies, create a 1/1 colorless Soldier artifact creature token.

## Dryad's Revival
{2}{G} — Sorcery — uncommon
Return target card from your graveyard to your hand.
Flashback {4}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Stony-Voiced Goblins
{1}{B} — Creature — Goblin Bard — 1/1 — common
When this creature enters, each opponent discards a card.

## Data, Exploring Humanity
{4}{U} — Legendary Artifact Creature — Android Scientist — 4/4 — rare
Seek out — Whenever you draw your second card each turn, discover 4. (Exile cards from the top of your library until you exile a nonland card with mana value 4 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Reach of Shadows
{4}{B} — Instant — common
Destroy target creature that's one or more colors.

## Beanstalk Giant // Fertile Footsteps
{6}{G} // {2}{G} — Creature — Giant // Sorcery — Adventure — */* — uncommon
Beanstalk Giant's power and toughness are each equal to the number of lands you control. // Search your library for a basic land card, put it onto the battlefield, then shuffle. (Then exile this card. You may cast the creature later from exile.)

## Nature's Panoply
{G} — Instant — common
Strive — This spell costs {2}{G} more to cast for each target beyond the first.
Choose any number of target creatures. Put a +1/+1 counter on each of them.

## Decommission
{2}{W} — Instant — common
Destroy target artifact or enchantment.
Revolt — If a permanent left the battlefield under your control this turn, you gain 3 life.

## Plague Drone
{3}{B} — Creature — Demon — 3/3 — rare
Flying
Rot Fly — If an opponent would gain life, that player loses that much life instead.

## Regress
{2}{U} — Instant — common
Return target permanent to its owner's hand.

## Hideous Taskmaster
{6}{R} — Creature — Eldrazi — 7/2 — rare
Devoid (This card has no color.)
When you cast this spell, for each opponent, gain control of up to one target creature that player controls until end of turn. Untap those creatures. They gain trample, haste, and annihilator 1 until end of turn.
Trample, haste, annihilator 1 (Whenever this creature attacks, defending player sacrifices a permanent of their choice.)

## Arjun, the Shifting Flame
{4}{U}{R} — Legendary Creature — Sphinx Wizard — 5/5 — rare
Flying
Whenever you cast a spell, put the cards in your hand on the bottom of your library in any order, then draw that many cards.

## Kaya's Wrath
{W}{W}{B}{B} — Sorcery — rare
Destroy all creatures. You gain life equal to the number of creatures you controlled that were destroyed this way.

## Courier Bat
{2}{B} — Creature — Bat — 2/2 — common
Flying
When this creature enters, if you gained life this turn, return up to one target creature card from your graveyard to your hand.

## Thunderscape Familiar
{1}{R} — Creature — Kavu — 1/1 — common
First strike
Black spells and green spells you cast cost {1} less to cast.

## Preyseizer Dragon
{4}{R}{R} — Creature — Dragon — 4/4 — rare
Flying
Devour 2 (As this creature enters, you may sacrifice any number of creatures. It enters with twice that many +1/+1 counters on it.)
Whenever this creature attacks, it deals damage to any target equal to the number of +1/+1 counters on this creature.

## Nightshade Schemers
{4}{B} — Creature — Faerie Wizard — 3/2 — uncommon
Flying
Kinship — At the beginning of your upkeep, you may look at the top card of your library. If it shares a creature type with this creature, you may reveal it. If you do, each opponent loses 2 life.

## Gideon's Avenger
{1}{W}{W} — Creature — Human Soldier — 2/2 — rare
Whenever a creature an opponent controls becomes tapped, put a +1/+1 counter on this creature.

## Priest of Iroas
{R} — Creature — Human Cleric — 1/1 — common
{3}{W}, Sacrifice this creature: Destroy target enchantment.

## Moonrager's Slash
{2}{R} — Instant — common
This spell costs {2} less to cast if it's night.
Moonrager's Slash deals 3 damage to any target.

## Skilled Battlecarver
{1}{R} — Creature — Human Warrior — 2/1 — common
During your turn, this creature has first strike.
{1}{R}: This creature gets +1/+0 until end of turn.

## Raksha Golden Cub
{5}{W}{W} — Legendary Creature — Cat Soldier — 3/4 — rare
Vigilance
As long as Raksha Golden Cub is equipped, Cat creatures you control get +2/+2 and have double strike.

## Wily Bandar
{G} — Creature — Cat Monkey — 1/1 — common
{2}{G}: This creature gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Staff of the Sun Magus
{3} — Artifact — uncommon
Whenever you cast a white spell or a Plains you control enters, you gain 1 life.

## Portent
{U} — Sorcery — common
Look at the top three cards of target player's library, then put them back in any order. You may have that player shuffle.
Draw a card at the beginning of the next turn's upkeep.

## Siren Lookout
{2}{U} — Creature — Siren Pirate — 1/2 — common
Flying
When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Smallpox
{B}{B} — Sorcery — uncommon
Each player loses 1 life, discards a card, sacrifices a creature of their choice, then sacrifices a land of their choice.

## Desperate Futurescribe
{2}{W}{U} — Creature — Kor Scout — 3/4 — uncommon
Flying
At the beginning of combat on your turn, another target creature you control gets +1/+1 until end of turn. If you've scried or surveilled this turn, put a +1/+1 counter on that creature instead.

## Hallow
{W} — Instant — common
Prevent all damage target spell would deal this turn. You gain life equal to the damage prevented this way.

## Akroan Crusader
{R} — Creature — Human Soldier — 1/1 — common
Heroic — Whenever you cast a spell that targets this creature, create a 1/1 red Soldier creature token with haste. (It can attack and {T} as soon as it comes under your control.)

## Rescuer Sphinx
{2}{U}{U} — Creature — Sphinx — 3/2 — uncommon
Flying
As this creature enters, you may return a nonland permanent you control to its owner's hand. If you do, this creature enters with a +1/+1 counter on it.

## Mantle of Tides
{U} — Artifact — Equipment — common
Equipped creature gets +1/+2.
Whenever you draw your second card each turn, attach this Equipment to target creature you control.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Scuttling Butler
{3} — Artifact Creature — Construct — 4/1 — uncommon
At the beginning of combat on your turn, if you control two or more multicolored permanents, this creature gains double strike until end of turn.

## Cosi's Ravager
{3}{R} — Creature — Elemental — 2/2 — common
Landfall — Whenever a land you control enters, you may have this creature deal 1 damage to target player or planeswalker.

## Midnight Haunting
{2}{W} — Instant — uncommon
Create two 1/1 white Spirit creature tokens with flying.

## Sprouting Goblin
{1}{R} — Creature — Goblin Druid — 2/2 — uncommon
Kicker {G} (You may pay an additional {G} as you cast this spell.)
When this creature enters, if it was kicked, search your library for a land card with a basic land type, reveal it, put it into your hand, then shuffle.
{R}, {T}, Sacrifice a land: Draw a card.

## Maggot Carrier
{B} — Creature — Zombie — 1/1 — common
When this creature enters, each player loses 1 life.

## Unnatural Selection
{1}{U} — Enchantment — rare
{1}: Choose a creature type other than Wall. Target creature becomes that type until end of turn.

## Tibalt, Rakish Instigator
{2}{R} — Legendary Planeswalker — Tibalt — uncommon
Your opponents can't gain life.
−2: Create a 1/1 red Devil creature token with "When this token dies, it deals 1 damage to any target."

## Lashwrithe
{4} — Artifact — Equipment — rare
Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
Equipped creature gets +1/+1 for each Swamp you control.
Equip {B/P}{B/P} ({B/P} can be paid with either {B} or 2 life.)

## Insidious Roots
{B}{G} — Enchantment — uncommon
Creature tokens you control have "{T}: Add one mana of any color."
Whenever one or more creature cards leave your graveyard, create a 0/1 green Plant creature token, then put a +1/+1 counter on each Plant you control.

## Sanctum Prelate
{1}{W}{W} — Creature — Human Cleric — 2/2 — mythic
As this creature enters, choose a number.
Noncreature spells with mana value equal to the chosen number can't be cast.

## Lolth, Spider Queen
{3}{B}{B} — Legendary Planeswalker — Lolth — mythic
Whenever a creature you control dies, put a loyalty counter on Lolth.
0: You draw a card and you lose 1 life.
−3: Create two 2/1 black Spider creature tokens with reach and menace.
−8: You get an emblem with "Whenever an opponent is dealt combat damage by one or more creatures you control, if that player lost less than 8 life this turn, they lose life equal to the difference."

## Nature's Revolt
{3}{G}{G} — Enchantment — rare
All lands are 2/2 creatures that are still lands.

## Redoubled Stormsinger
{2}{R} — Creature — Orc Wizard — 3/3 — rare
First strike
Whenever this creature attacks, for each creature token you control that entered this turn, create a tapped and attacking token that's a copy of that token. At the beginning of the next end step, sacrifice those tokens.

## Bequeathal
{G} — Enchantment — Aura — common
Enchant creature
When enchanted creature dies, you draw two cards.

## Rysorian Badger
{2}{G} — Creature — Badger — 2/2 — rare
Whenever this creature attacks and isn't blocked, you may exile up to two target creature cards from defending player's graveyard. If you do, you gain 1 life for each card exiled this way and this creature assigns no combat damage this turn.

## Wild Magic Surge
{R}{R} — Instant — uncommon
Destroy target permanent an opponent controls. Its controller reveals cards from the top of their library until they reveal a permanent card that shares a card type with that permanent. They put that card onto the battlefield and the rest on the bottom of their library in a random order.

## Ob Nixilis's Cruelty
{2}{B} — Instant — common
Target creature gets -5/-5 until end of turn. If that creature would die this turn, exile it instead.

## Sanctified Charge
{4}{W} — Instant — common
Creatures you control get +2/+1 until end of turn. White creatures you control also gain first strike until end of turn. (They deal combat damage before creatures without first strike.)

## Harbor Serpent
{4}{U}{U} — Creature — Serpent — 5/5 — common
Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
This creature can't attack unless there are five or more Islands on the battlefield.

## Duskwielder
{B} — Creature — Elf Berserker — 1/2 — common
Boast — {1}: Target opponent loses 1 life and you gain 1 life. (Activate only if this creature attacked this turn and only once each turn.)

## Animate Dead
{1}{B} — Enchantment — Aura — uncommon
Enchant creature card in a graveyard
When this Aura enters, if it's on the battlefield, it loses "enchant creature card in a graveyard" and gains "enchant creature put onto the battlefield with this Aura." Return enchanted creature card to the battlefield under your control and attach this Aura to it. When this Aura leaves the battlefield, that creature's controller sacrifices it.
Enchanted creature gets -1/-0.

## Skyshroud Ranger
{G} — Creature — Elf Ranger — 1/1 — common
{T}: You may put a land card from your hand onto the battlefield. Activate only as a sorcery.

## Storm Fleet Pyromancer
{4}{R} — Creature — Human Pirate Wizard — 3/2 — common
Raid — When this creature enters, if you attacked this turn, this creature deals 2 damage to any target.

## Kaya, Orzhov Usurper
{1}{W}{B} — Legendary Planeswalker — Kaya — rare
+1: Exile up to two target cards from a single graveyard. You gain 2 life if at least one creature card was exiled this way.
−1: Exile target nonland permanent with mana value 1 or less.
−5: Kaya deals damage to target player equal to the number of cards that player owns in exile and you gain that much life.

## Cadaverous Knight
{2}{B} — Creature — Zombie Knight — 2/2 — common
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
{1}{B}{B}: Regenerate this creature.

## Encase in Ice
{1}{U} — Enchantment — Aura — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Enchant red or green creature
When this Aura enters, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.

## Crackling Emergence
{1}{R} — Enchantment — Aura — common
Enchant land you control
Enchanted land is a 3/3 red Spirit creature with haste. It's still a land.
If enchanted land would be destroyed, instead sacrifice this Aura and that land gains indestructible until end of turn.

## Relentless Rohirrim
{3}{R} — Creature — Human Knight — 4/3 — common
When this creature enters, the Ring tempts you.

## Elephant Ambush
{2}{G}{G} — Instant — common
Create a 3/3 green Elephant creature token.
Flashback {6}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Earthshaker Dreadmaw
{4}{G}{G} — Creature — Dinosaur — 6/6 — uncommon
Trample
When this creature enters, draw a card for each other Dinosaur you control.

## Transmogrifying Licid
{3} — Artifact Creature — Licid — 2/2 — uncommon
{1}, {T}: This creature loses this ability and becomes an Aura enchantment with enchant creature. Attach it to target creature. You may pay {1} to end this effect.
Enchanted creature gets +1/+1 and is an artifact in addition to its other types.

## Seasoned Hallowblade
{1}{W} — Creature — Human Warrior — 3/1 — uncommon
Discard a card: Tap this creature. It gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Sigardian Zealot
{4}{G} — Creature — Human Cleric — 3/3 — rare
At the beginning of combat on your turn, choose any number of creatures with different powers. Each of them gets +X/+X and gains vigilance until end of turn, where X is this creature's power.

## Hostile Investigator
{3}{B} — Creature — Ogre Rogue Detective — 4/3 — mythic
When this creature enters, target opponent discards a card.
Whenever one or more players discard one or more cards, investigate. This ability triggers only once each turn. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Hypnotic Siren
{U} — Enchantment Creature — Siren — 1/1 — rare
Bestow {5}{U}{U} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Flying
You control enchanted creature.
Enchanted creature gets +1/+1 and has flying.

## Seedship Agrarian
{3}{G} — Creature — Insect Scientist — 3/3 — uncommon
Whenever this creature becomes tapped, create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")
Landfall — Whenever a land you control enters, put a +1/+1 counter on this creature.

## Great Gilded Boat
{2}{U} — Artifact — Vehicle — 4/4 — rare
Whenever you attack, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Abyssal Horror
{4}{B}{B} — Creature — Horror — 2/2 — rare
Flying
When this creature enters, target player discards two cards.

## Turtles Forever
{3}{W} — Instant — rare
Search your library and/or outside the game for exactly four legendary creature cards you own with different names, then reveal those cards. An opponent chooses two of them. Put the chosen cards into your hand and shuffle the rest into your library.

## Summon: G.F. Cerberus
{2}{R}{R} — Enchantment Creature — Saga Dog — 3/3 — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
II — Double — When you next cast an instant or sorcery spell this turn, copy it. You may choose new targets for the copy.
III — Triple — When you next cast an instant or sorcery spell this turn, copy it twice. You may choose new targets for the copies.

## Clarion Ultimatum
{G}{G}{W}{W}{W}{U}{U} — Sorcery — rare
Choose five permanents you control. For each of those permanents, you may search your library for a card with the same name as that permanent. Put those cards onto the battlefield tapped, then shuffle.

## Dion, Bahamut's Dominant // Bahamut, Warden of Light
{3}{W} — Legendary Creature — Human Noble Knight // Legendary Enchantment Creature — Saga Dragon — 3/3 — rare
Dragonfire Dive — During your turn, Dion and other Knights you control have flying.
When Dion enters, create a 2/2 white Knight creature token.
{4}{W}{W}, {T}: Exile Dion, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery. // (As this Saga enters and after your draw step, add a lore counter.)
I, II — Wings of Light — Put a +1/+1 counter on each other creature you control. Those creatures gain flying until end of turn.
III — Gigaflare — Destroy target permanent. Exile Bahamut, then return it to the battlefield (front face up).
Flying

## Growing Dread
{G}{U} — Enchantment — uncommon
Flash
When this enchantment enters, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)
Whenever you turn a permanent face up, put a +1/+1 counter on it.

## Neurok Prodigy
{2}{U} — Creature — Human Wizard — 2/1 — common
Flying
Discard an artifact card: Return this creature to its owner's hand.

## Raven's Run Dragoon
{2}{G/W}{G/W} — Creature — Elf Knight — 3/3 — common
This creature can't be blocked by black creatures.

## Isengard Unleashed
{2}{R}{R}{R} — Sorcery — rare
Damage can't be prevented this turn. If a source you control would deal damage this turn to an opponent or a permanent an opponent controls, it deals triple that damage instead.
Flashback {4}{R}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Samut, Vizier of Naktamun
{1}{R}{G} — Legendary Creature — Human Warrior Cleric — 2/3 — mythic
First strike, vigilance, haste
Whenever a creature you control deals combat damage to a player, if that creature entered this turn, draw a card.

## Sightless Brawler
{1}{W} — Enchantment Creature — Human Warrior — 3/2 — uncommon
Bestow {4}{W} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
This creature can't attack alone.
Enchanted creature gets +3/+2 and can't attack alone.

## Storm Fleet Aerialist
{1}{U} — Creature — Human Pirate — 1/2 — uncommon
Flying
Raid — This creature enters with a +1/+1 counter on it if you attacked this turn.

## Mardu Charm
{R}{W}{B} — Instant — uncommon
Choose one —
• Mardu Charm deals 4 damage to target creature.
• Create two 1/1 white Warrior creature tokens. They gain first strike until end of turn.
• Target opponent reveals their hand. You choose a noncreature, nonland card from it. That player discards that card.

## Leering Emblem
{2} — Artifact — Equipment — rare
Whenever you cast a spell, equipped creature gets +2/+2 until end of turn.
Equip {2}

## Waterwind Scout
{2}{U} — Creature — Merfolk Scout — 2/2 — common
Flying
When this creature enters, create a Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")

## Sire of Stagnation
{4}{U}{B} — Creature — Eldrazi — 5/7 — mythic
Devoid (This card has no color.)
Whenever a land an opponent controls enters, that player exiles the top two cards of their library and you draw two cards.

## Blightsteel Colossus
{12} — Artifact Creature — Phyrexian Golem — 11/11 — mythic
Trample, infect, indestructible
If Blightsteel Colossus would be put into a graveyard from anywhere, reveal Blightsteel Colossus and shuffle it into its owner's library instead.

## Many Partings
{G} — Sorcery — common
Search your library for a basic land card, reveal it, put it into your hand, then shuffle. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## The Warring Triad
{3} — Legendary Artifact Creature — God — 5/5 — rare
Flying, trample, haste
As long as there are fewer than eight cards in your graveyard, The Warring Triad isn't a creature.
{T}, Mill a card: Target player adds one mana of any color. (Activate only as an instant.)

## Rite of the Moth
{1}{W}{B}{B} — Sorcery — uncommon
Return target creature card from your graveyard to the battlefield with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)
Flashback {3}{W}{W}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Tortured Existence
{B} — Enchantment — common
{B}, Discard a creature card: Return target creature card from your graveyard to your hand.

## Easterling Vanguard
{1}{B} — Creature — Human Warrior — 2/1 — common
When this creature dies, amass Orcs 1. (Put a +1/+1 counter on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

## Helm of the Host
{4} — Legendary Artifact — Equipment — rare
At the beginning of combat on your turn, create a token that's a copy of equipped creature, except the token isn't legendary. That token gains haste.
Equip {5}

## Starship Enterprise
{5} — Legendary Artifact — Spacecraft — 4/6 — rare
Landfall — Whenever a land you control enters, put four charge counters on Starship Enterprise.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 16+.)
16+ | Flying
Whenever Starship Enterprise deals combat damage to a player, draw that many cards.

## Fury of the Horde
{5}{R}{R} — Sorcery — rare
You may exile two red cards from your hand rather than pay this spell's mana cost.
Untap all creatures that attacked this turn. After this main phase, there is an additional combat phase followed by an additional main phase.

## Twisted Riddlekeeper
{8} — Creature — Eldrazi Sphinx — 5/5 — uncommon
Emerge {5}{C}{U} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When you cast this spell, tap up to two target permanents. Put a stun counter on each of them. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Flying

## Fae of Wishes // Granted
{1}{U} // {3}{U} — Creature — Faerie Wizard // Sorcery — Adventure — 1/4 — rare
Flying
{1}{U}, Discard two cards: Return this creature to its owner's hand. // You may reveal a noncreature card you own from outside the game and put it into your hand.

## Kingpin's Enforcers
{2}{B} — Creature — Human Villain — 2/3 — common
Lifelink
{2}{B}, Sacrifice an artifact or creature: Draw a card.

## Horseshoe Crab
{2}{U} — Creature — Crab — 1/3 — common
{U}: Untap this creature.

## Seismic Sense
{G} — Sorcery — Lesson — uncommon
Look at the top X cards of your library, where X is the number of lands you control. You may reveal a creature or land card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Woodland Sleuth
{3}{G} — Creature — Human Scout — 2/3 — common
Morbid — When this creature enters, if a creature died this turn, return a creature card at random from your graveyard to your hand.

## Momo, Friendly Flier
{W} — Legendary Creature — Lemur Bat Ally — 1/1 — rare
Flying
The first non-Lemur creature spell with flying you cast during each of your turns costs {1} less to cast.
Whenever another creature you control with flying enters, Momo gets +1/+1 until end of turn.

## Kraken of the Straits
{5}{U}{U} — Creature — Kraken — 6/6 — uncommon
Creatures with power less than the number of Islands you control can't block this creature.

## Regal Bunnicorn
{1}{W} — Creature — Rabbit Unicorn — */* — rare
Regal Bunnicorn's power and toughness are each equal to the number of nonland permanents you control.

## Magmablood Archaic
{2/R}{2/R}{2/R} — Creature — Avatar — 2/2 — rare
Reach, trample
Converge — This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.
Whenever you cast an instant or sorcery spell, creatures you control get +1/+0 until end of turn for each color of mana spent to cast that spell.

## Everybody Lives!
{1}{W} — Instant — rare
All creatures gain hexproof and indestructible until end of turn. Players gain hexproof until end of turn. Players can't lose life this turn and players can't lose the game or win the game this turn.

## Force Spike
{U} — Instant — common
Counter target spell unless its controller pays {1}.

## Yarok's Wavecrasher
{3}{U} — Creature — Elemental — 4/4 — uncommon
When this creature enters, return another creature you control to its owner's hand.

## Corpse Lunge
{2}{B} — Instant — common
As an additional cost to cast this spell, exile a creature card from your graveyard.
Corpse Lunge deals damage equal to the exiled card's power to target creature.

## Herdchaser Dragon
{5}{G} — Creature — Dragon — 3/3 — uncommon
Flying, trample
Megamorph {5}{G}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
When this creature is turned face up, put a +1/+1 counter on each other Dragon creature you control.

## Belligerent Brontodon
{5}{G}{W} — Creature — Dinosaur — 4/6 — uncommon
Each creature you control assigns combat damage equal to its toughness rather than its power.

## Callous Oppressor
{1}{U}{U} — Creature — Octopus — 1/2 — rare
You may choose not to untap this creature during your untap step.
As this creature enters, an opponent chooses a creature type.
{T}: Gain control of target creature that isn't of the chosen type for as long as this creature remains tapped.

## Risen Necroregent
{4}{B} — Creature — Zombie Cat Knight — 5/4 — uncommon
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
Max speed — At the beginning of your end step, create a 2/2 black Zombie creature token.

## Bloodcrusher of Khorne
{3}{R} — Creature — Demon Knight — 3/3 — uncommon
Trample
Devastating Charge — Other creatures you control have trample.

## Escarpment Fortress
{4}{W} — Creature — Wall — 3/5 — rare
Defender (This creature can't attack.)
Reach (This creature can block creatures with flying.)
Other creatures you control get +1/+0.
Whenever you attack with two or more creatures, draw a card.

## Mirkwood Trapper
{1}{G}{U} — Creature — Elf Scout — 1/4 — rare
Whenever a player attacks you, target attacking creature gets -2/-0 until end of turn.
Whenever a player attacks, if they aren't attacking you, that player chooses an attacking creature. It gets +2/+0 until end of turn.

## Graveyard Shift
{4}{B} — Sorcery — uncommon
This spell has flash as long as there are five or more mana values among cards in your graveyard.
Return target creature card from your graveyard to the battlefield.

## Stone Catapult
{4}{B} — Creature — Human Soldier — 1/2 — rare
{T}: Destroy target tapped nonblack creature. Activate only during your turn, before attackers are declared.

## Paul Atreides, Ducal Heir
{1}{W} — Legendary Creature — Human Noble — 1/2 — mythic
Vigilance
Training (Whenever this creature attacks with another creature with greater power, put a +1/+1 counter on this creature.)
{T}: Put a +1/+1 counter on each other creature you control. Activate only if Paul Atreides's power is 4 or greater.

## Tide Drifter
{1}{U} — Creature — Eldrazi Drone — 0/5 — uncommon
Devoid (This card has no color.)
Other colorless creatures you control get +0/+1.

## Dominion Saboteur
{4}{U} — Creature — Shapeshifter — 3/3 — uncommon
You may have this creature enter as a copy of any artifact or creature on the battlefield, except it isn't legendary. If you do, it enters with additional counters on it equal to the same number and kinds of counters the copied permanent has on it.

## Ephara, God of the Polis
{2}{W}{U} — Legendary Enchantment Creature — God — 6/5 — mythic
Indestructible
As long as your devotion to white and blue is less than seven, Ephara isn't a creature.
At the beginning of each upkeep, if you had another creature enter the battlefield under your control last turn, draw a card.

## Vodalian Hexcatcher
{1}{U} — Creature — Merfolk Wizard — 1/1 — rare
Flash
Other Merfolk you control get +1/+1.
Sacrifice a Merfolk: Counter target noncreature spell unless its controller pays {1}.

## Staff of the Death Magus
{3} — Artifact — uncommon
Whenever you cast a black spell or a Swamp you control enters, you gain 1 life.

## Gustcloak Skirmisher
{3}{W} — Creature — Bird Soldier — 2/3 — uncommon
Flying
Whenever this creature becomes blocked, you may untap it and remove it from combat.

## Echoing Return
{B} — Sorcery — common
Return target creature card and all other cards with the same name as that card from your graveyard to your hand.

## Mongrel Pack
{3}{G} — Creature — Dog — 4/1 — rare
When this creature dies during combat, create four 1/1 green Dog creature tokens.

## Feebleness
{1}{B} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature gets -2/-1.

## Winds of Rebuke
{1}{U} — Instant — common
Return target nonland permanent to its owner's hand. Each player mills two cards.

## False Mourning
{G} — Sorcery — uncommon
Put target card from your graveyard on top of your library.

## Thalakos Dreamsower
{2}{U} — Creature — Thalakos Wizard — 1/1 — uncommon
Shadow (This creature can block or be blocked by only creatures with shadow.)
You may choose not to untap this creature during your untap step.
Whenever this creature deals damage to an opponent, tap target creature. That creature doesn't untap during its controller's untap step for as long as this creature remains tapped.

## Strixhaven Skycoach
{3} — Artifact — Vehicle — 3/2 — uncommon
Flying
When this Vehicle enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Meat Locker // Drowned Diner
{2}{U} // {3}{U}{U} — Enchantment — Room // Enchantment — Room — common
When you unlock this door, tap up to one target creature and put two stun counters on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, draw three cards, then discard a card.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Rhythmic Water Vortex
{3}{U}{U} — Sorcery — rare
Return up to two target creatures to their owner's hand.
Search your library and/or graveyard for a card named Mu Yanling, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Sunrise Seeker
{4}{W} — Creature — Human Scout — 3/3 — common
Vigilance
When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Bloated Contaminator
{2}{G} — Creature — Phyrexian Beast — 4/4 — rare
Trample
Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
Whenever this creature deals combat damage to a player, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Solfatara
{2}{R} — Instant — common
Target player can't play lands this turn.
Draw a card at the beginning of the next turn's upkeep.

## Alabaster Host Intercessor
{5}{W} — Creature — Phyrexian Samurai — 3/4 — common
When this creature enters, exile target creature an opponent controls until this creature leaves the battlefield.
Plainscycling {2} ({2}, Discard this card: Search your library for a Plains card, reveal it, put it into your hand, then shuffle.)

## Shaper Apprentice
{1}{U} — Creature — Merfolk Wizard — 2/1 — common
This creature has flying as long as you control another Merfolk.

## Psychotic Fury
{1}{R} — Instant — common
Target multicolored creature gains double strike until end of turn.
Draw a card.

## Oko, the Trickster
{4}{G}{U} — Legendary Planeswalker — Oko — mythic
+1: Put two +1/+1 counters on up to one target creature you control.
0: Until end of turn, Oko becomes a copy of target creature you control. Prevent all damage that would be dealt to him this turn.
−7: Until end of turn, each creature you control has base power and toughness 10/10 and gains trample.

## Terminal Velocity
{4}{R}{R} — Sorcery — rare
You may put an artifact or creature card from your hand onto the battlefield. That permanent gains haste, "When this permanent leaves the battlefield, it deals damage equal to its mana value to each creature," and "At the beginning of your end step, sacrifice this permanent."

## Cornered by Black Mages
{1}{B}{B} — Sorcery — common
Target opponent sacrifices a creature of their choice.
Create a 0/1 black Wizard creature token with "Whenever you cast a noncreature spell, this token deals 1 damage to each opponent."

## Reduce to Dreams
{3}{U}{U} — Sorcery — rare
Return all artifacts and enchantments to their owners' hands.

## Casey & Raph, Hotheads
{4}{R} — Legendary Creature — Mutant Ninja Human Turtle — 4/4 — rare
When Casey & Raph enter, choose one or both. Each mode must target a different player.
• Target player exiles the top card of their library. Until that player's next end step, they may play that card without paying its mana cost.
• Target player creates two Treasure tokens.

## Jeskai Ascendancy
{U}{R}{W} — Enchantment — rare
Whenever you cast a noncreature spell, creatures you control get +1/+1 until end of turn. Untap those creatures.
Whenever you cast a noncreature spell, you may draw a card. If you do, discard a card.

## Saproling Infestation
{1}{G} — Enchantment — rare
Whenever a player kicks a spell, you create a 1/1 green Saproling creature token.

## See Red
{1}{R} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+1 and has first strike.
At the beginning of your end step, if you didn't attack with a creature this turn, sacrifice this Aura.

## Karn, Living Legacy
{4} — Legendary Planeswalker — Karn — mythic
+1: Create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
−1: Pay any amount of mana. Look at that many cards from the top of your library, then put one of those cards into your hand and the rest on the bottom of your library in a random order.
−7: You get an emblem with "Tap an untapped artifact you control: This emblem deals 1 damage to any target."

## Squee's Revenge
{1}{U}{R} — Sorcery — uncommon
Choose a number. Flip a coin that many times or until you lose a flip, whichever comes first. If you win all the flips, draw two cards for each flip.

## Uktabi Orangutan
{2}{G} — Creature — Ape — 2/2 — uncommon
When this creature enters, destroy target artifact.

## Spoils of War
{X}{B} — Sorcery — rare
X is the number of artifact and/or creature cards in an opponent's graveyard as you cast this spell.
Distribute X +1/+1 counters among any number of target creatures.

## Embraal Gear-Smasher
{2}{R} — Creature — Human Warrior — 2/3 — common
{T}, Sacrifice an artifact: This creature deals 2 damage to each opponent.

## Shepherd of Heroes
{4}{W} — Creature — Angel Cleric — 3/4 — common
Flying
When this creature enters, you gain 2 life for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

## Shattering Blow
{1}{R/W} — Instant — common
Exile target artifact.

## Magitek Infantry
{W} — Artifact Creature — Robot Soldier — 1/1 — common
This creature gets +1/+0 as long as you control another artifact.
{2}{W}: Search your library for a card named Magitek Infantry, put it onto the battlefield tapped, then shuffle.

## Reasonable Doubt
{1}{U} — Instant — common
Counter target spell unless its controller pays {2}.
Suspect up to one target creature. (A suspected creature has menace and can't block.)

## Tolarian Sentinel
{3}{U} — Creature — Human Spellshaper — 1/3 — common
Flying
{U}, {T}, Discard a card: Return target permanent you control to its owner's hand.

## Bound in Gold
{2}{W} — Enchantment — Aura — common
Enchant permanent
Enchanted permanent can't attack, block, or crew Vehicles, and its activated abilities can't be activated unless they're mana abilities.

## Akoum Firebird
{2}{R}{R} — Creature — Phoenix — 3/3 — mythic
Flying, haste
This creature attacks each combat if able.
Landfall — Whenever a land you control enters, you may pay {4}{R}{R}. If you do, return this card from your graveyard to the battlefield.

## Nantuko Shaman
{2}{G} — Creature — Insect Shaman — 3/2 — common
When this creature enters, if you control no tapped lands, draw a card.
Suspend 1—{2}{G}{G} (Rather than cast this card from your hand, you may pay {2}{G}{G} and exile it with a time counter on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)

## Clattering Skeletons
{3}{B} — Creature — Skeleton — 4/3 — common
When this creature dies, venture into the dungeon. (Enter the first room or advance to the next room.)

## Stormkeld Prowler
{1}{U} — Creature — Human Rogue — 2/1 — common
Whenever you cast a spell with mana value 5 or greater, put two +1/+1 counters on this creature.

## Bonds of Quicksilver
{3}{U} — Enchantment — Aura — common
Flash (You may cast this spell any time you could cast an instant.)
Enchant creature
Enchanted creature doesn't untap during its controller's untap step.

## Kutzil, Malamet Exemplar
{1}{G}{W} — Legendary Creature — Cat Warrior — 3/3 — uncommon
Your opponents can't cast spells during your turn.
Whenever one or more creatures you control each with power greater than its base power deals combat damage to a player, draw a card.

## Nantuko Calmer
{2}{G}{G} — Creature — Insect Druid — 2/3 — common
{G}, {T}, Sacrifice this creature: Destroy target enchantment.
Threshold — This creature gets +1/+1 as long as there are seven or more cards in your graveyard.

## Weirding Shaman
{1}{B} — Creature — Goblin Shaman — 2/1 — rare
{3}{B}, Sacrifice a Goblin: Create two 1/1 black Goblin Rogue creature tokens.

## Hungering Yeti
{4}{R} — Creature — Yeti — 4/4 — uncommon
As long as you control a green or blue permanent, you may cast this spell as though it had flash. (You may cast it any time you could cast an instant.)

## Graven Abomination
{3} — Artifact Creature — Horror — 3/1 — common
Whenever this creature attacks, exile target card from defending player's graveyard.

## Gonti's Machinations
{B} — Enchantment — uncommon
Whenever you lose life for the first time each turn, you get {E}. (You get an energy counter. Damage causes loss of life.)
Pay {E}{E}, Sacrifice this enchantment: Each opponent loses 3 life. You gain life equal to the life lost this way.

## Wrap in Vigor
{1}{G} — Instant — common
Regenerate each creature you control.

## Soul Shepherd
{1}{W} — Creature — Human Cleric — 2/1 — common
{W}, Exile a creature card from your graveyard: You gain 1 life.

## Tenured Inkcaster
{4}{B} — Creature — Vampire Warlock — 2/2 — uncommon
When this creature enters, put a +1/+1 counter on target creature.
Whenever a creature you control with a +1/+1 counter on it attacks, each opponent loses 1 life and you gain 1 life.

## Avarice Amulet
{4} — Artifact — Equipment — rare
Equipped creature gets +2/+0 and has vigilance and "At the beginning of your upkeep, draw a card."
Whenever equipped creature dies, target opponent gains control of this Equipment.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Llanowar Tribe
{G}{G}{G} — Creature — Elf Druid — 3/3 — uncommon
{T}: Add {G}{G}{G}.

## Hulkbuster Armor
{4} — Legendary Artifact — Equipment — rare
Equipped creature has base power and toughness 9/9 and has flying.
Equip Hero {3}
Equip {6}

## Sentinel's Eyes
{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1 and has vigilance.
Escape—{W}, Exile two other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

## Shi'ar Soldier
{1}{U} — Creature — Shi'ar Soldier — 1/3 — uncommon
Flying
{U}, {T}: Return another target permanent you control to its owner's hand. Activate only during your turn.

## Awakened Amalgam
{4} — Artifact Creature — Golem — */* — rare
Awakened Amalgam's power and toughness are each equal to the number of differently named lands you control.

## Jade-Cast Sentinel
{4} — Artifact Creature — Ape Snake — 1/5 — common
Reach
{2}, {T}: Put target card from a graveyard on the bottom of its owner's library.

## Gruul Guildmage
{R/G}{R/G} — Creature — Human Shaman — 2/2 — uncommon
({R/G} can be paid with either {R} or {G}.)
{3}{R}, Sacrifice a land: This creature deals 2 damage to target player or planeswalker.
{3}{G}: Target creature gets +2/+2 until end of turn.

## Pale Rider of Trostad
{1}{B} — Creature — Spirit — 3/3 — uncommon
Skulk (This creature can't be blocked by creatures with greater power.)
When this creature enters, discard a card.

## Alloy Golem
{6} — Artifact Creature — Golem — 4/4 — uncommon
As this creature enters, choose a color.
This creature is the chosen color. (It's still an artifact.)

## Rhonas the Indomitable
{2}{G} — Legendary Creature — God — 5/5 — mythic
Deathtouch, indestructible
Rhonas can't attack or block unless you control another creature with power 4 or greater.
{2}{G}: Another target creature gets +2/+0 and gains trample until end of turn.

## Boros Keyrune
{3} — Artifact — uncommon
{T}: Add {R} or {W}.
{R}{W}: This artifact becomes a 1/1 red and white Soldier artifact creature with double strike until end of turn. (It deals both first-strike and regular combat damage.)

## Cutthroat Centurion
{2}{B} — Artifact Creature — Phyrexian Warrior — 2/2 — common
Sacrifice another artifact or creature: This creature gets +2/+2 until end of turn. Activate only once each turn.

## Hydroid Krasis
{X}{G}{U} — Creature — Jellyfish Hydra Beast — 0/0 — rare
When you cast this spell, you gain half X life and draw half X cards. Round down each time.
Flying, trample
This creature enters with X +1/+1 counters on it.

## Treetop Bracers
{1}{G} — Enchantment — Aura — common
Enchant creature (Target a creature as you cast this. This card enters attached to that creature.)
Enchanted creature gets +1/+1 and can't be blocked except by creatures with flying.

## Vivisection
{3}{U} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Draw three cards.

## Gleaming Geardrake
{U}{R} — Artifact Creature — Drake — 1/1 — uncommon
Flying
When this creature enters, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Whenever you sacrifice an artifact, put a +1/+1 counter on this creature.

## Golden Egg
{2} — Artifact — Food — common
When this artifact enters, draw a card.
{1}, {T}, Sacrifice this artifact: Add one mana of any color.
{2}, {T}, Sacrifice this artifact: You gain 3 life.

## Tanuki Transplanter
{3}{G} — Artifact Creature — Equipment Dog — 2/4 — rare
Whenever this creature or equipped creature attacks, add an amount of {G} equal to its power. Until end of turn, you don't lose this mana as steps and phases end.
Reconfigure {3} ({3}: Attach to target creature you control; or unattach from a creature. Reconfigure only as a sorcery. While attached, this isn't a creature.)

## Sephara, Sky's Blade
{4}{W}{W}{W} — Legendary Creature — Angel — 7/7 — rare
You may pay {W} and tap four untapped creatures you control with flying rather than pay this spell's mana cost.
Flying, lifelink
Other creatures you control with flying have indestructible. (Damage and effects that say "destroy" don't destroy them.)

## Zulaport Duelist
{U} — Creature — Human Rogue — 1/1 — common
Flash
When this creature enters, up to one target creature gets -2/-0 until end of turn. Its controller mills two cards. (They put the top two cards of their library into their graveyard.)

## Telekinetic Sliver
{2}{U}{U} — Creature — Sliver — 2/2 — uncommon
All Slivers have "{T}: Tap target permanent."

## Polymorph
{3}{U} — Sorcery — rare
Destroy target creature. It can't be regenerated. Its controller reveals cards from the top of their library until they reveal a creature card. The player puts that card onto the battlefield, then shuffles all other cards revealed this way into their library.

## Acorn Harvest
{3}{G} — Sorcery — common
Create two 1/1 green Squirrel creature tokens.
Flashback—{1}{G}, Pay 3 life. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Hajar, Loyal Bodyguard
{R}{G} — Legendary Creature — Human Soldier — 3/3 — rare
Sacrifice Hajar: Legendary creatures you control get +1/+0 and gain indestructible until end of turn.

## Banish into Fable
{4}{W}{U} — Instant — rare
When you cast this spell from your hand, copy it if you control an artifact, then copy it if you control an enchantment. You may choose new targets for the copies.
Return target nonland permanent to its owner's hand. You create a 2/2 white Knight creature token with vigilance.

## Taunt
{U} — Sorcery — rare
During target player's next turn, creatures that player controls attack you if able.

## Freelance Muscle
{4}{G} — Creature — Rhino Warrior — 4/4 — uncommon
Whenever this creature attacks or blocks, it gets +X/+X until end of turn, where X is the greatest power and/or toughness among other creatures you control.
