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

## Rancid Earth
{1}{B}{B} — Sorcery — common
Destroy target land.
Threshold — If there are seven or more cards in your graveyard, instead destroy that land and Rancid Earth deals 1 damage to each creature and each player.

## Katara, Water Tribe's Hope
{2}{W}{U}{U} — Legendary Creature — Human Warrior Ally — 3/3 — rare
Vigilance
When Katara enters, create a 1/1 white Ally creature token.
Waterbend {X}: Creatures you control have base power and toughness X/X until end of turn. X can't be 0. Activate only during your turn. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

## Plasm Capture
{G}{G}{U}{U} — Instant — rare
Counter target spell. At the beginning of your next first main phase, add X mana in any combination of colors, where X is that spell's mana value.

## Orbital Plunge
{3}{R} — Sorcery — common
Orbital Plunge deals 6 damage to target creature. If excess damage was dealt this way, create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")

## Vraska, Relic Seeker
{4}{B}{G} — Legendary Planeswalker — Vraska — mythic
+2: Create a 2/2 black Pirate creature token with menace.
−3: Destroy target artifact, creature, or enchantment. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
−10: Target player's life total becomes 1.

## Forgehammer Centurion
{2}{R} — Creature — Phyrexian Warrior — 3/2 — common
Whenever another creature or artifact you control is put into a graveyard from the battlefield, put an oil counter on this creature.
Whenever this creature attacks, you may remove two oil counters from it. When you do, target creature can't block this turn.

## Thundermare
{5}{R} — Creature — Elemental Horse — 5/5 — rare
Haste (This creature can attack and {T} as soon as it comes under your control.)
When this creature enters, tap all other creatures.

## Moonsnare Prototype
{U} — Artifact — common
{T}, Tap an untapped artifact or creature you control: Add {C}.
Channel — {4}{U}, Discard this card: The owner of target nonland permanent puts it on their choice of the top or bottom of their library.

## Hall of Gemstone
{1}{G}{G} — World Enchantment — rare
At the beginning of each player's upkeep, that player chooses a color. Until end of turn, lands tapped for mana produce mana of the chosen color instead of any other color.

## Orthodoxy Enforcer
{3}{W} — Creature — Phyrexian Cleric — 2/4 — common
Vigilance
This creature gets +2/+0 as long as you control two or more artifacts.

## Snake Basket
{4} — Artifact — rare
{X}, Sacrifice this artifact: Create X 1/1 green Snake creature tokens. Activate only as a sorcery.

## Stoneskin
{2}{W} — Enchantment — Aura — uncommon
Flash
Enchant creature
Enchanted creature gets +0/+10.

## Adaptive Sporesinger
{2}{G} — Creature — Phyrexian Druid — 2/2 — common
Vigilance
When this creature enters, choose one —
• Target creature gets +2/+2 and gains vigilance until end of turn.
• Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Power Fist
{1}{G} — Artifact — Equipment — rare
Equipped creature has trample and "Whenever this creature deals combat damage to a player, put that many +1/+1 counters on it."
Equip {2}

## Lifespring Druid
{2}{G} — Creature — Elf Druid — 2/1 — common
{T}: Add one mana of any color.

## Turn the Earth
{G} — Instant — uncommon
Choose up to three target cards in graveyards. The owners of those cards shuffle them into their libraries. You gain 2 life.
Flashback {1}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Soilshaper
{1}{G} — Creature — Spirit — 1/1 — uncommon
Whenever you cast a Spirit or Arcane spell, target land becomes a 3/3 creature until end of turn. It's still a land.

## Govern the Guildless
{5}{U} — Sorcery — rare
Gain control of target monocolored creature.
Forecast — {1}{U}, Reveal this card from your hand: Target creature becomes the color or colors of your choice until end of turn. (Activate only during your upkeep and only once each turn.)

## Dragonstorm Globe
{3} — Artifact — common
Each Dragon you control enters with an additional +1/+1 counter on it.
{T}: Add one mana of any color.

## Augur il-Vec
{1}{W} — Creature — Human Cleric — 1/3 — common
Shadow (This creature can block or be blocked by only creatures with shadow.)
Sacrifice this creature: You gain 4 life. Activate only during your upkeep.

## Reins of Power
{2}{U}{U} — Instant — rare
Untap all creatures you control and all creatures target opponent controls. You and that opponent each gain control of all creatures the other controls until end of turn. Those creatures gain haste until end of turn.

## Storm of Memories
{2}{R}{R}{R} — Sorcery — rare
Storm (When you cast this spell, copy it for each spell cast before it this turn.)
Exile an instant or sorcery card with mana value 3 or less from your graveyard at random. You may cast it without paying its mana cost. If that spell would be put into a graveyard, exile it instead.

## Fear of Falling
{3}{U}{U} — Enchantment Creature — Nightmare — 4/4 — uncommon
Flying
Whenever this creature attacks, target creature defending player controls gets -2/-0 and loses flying until your next turn.

## Trigon of Infestation
{4} — Artifact — uncommon
This artifact enters with three charge counters on it.
{G}{G}, {T}: Put a charge counter on this artifact.
{2}, {T}, Remove a charge counter from this artifact: Create a 1/1 green Phyrexian Insect creature token with infect.

## Latulla, Keldon Overseer
{3}{R}{R} — Legendary Creature — Human Spellshaper — 3/3 — rare
{X}{R}, {T}, Discard two cards: Latulla deals X damage to any target.

## Kitesail Freebooter
{1}{B} — Creature — Human Pirate — 1/2 — uncommon
Flying
When this creature enters, target opponent reveals their hand. You choose a noncreature, nonland card from it. Exile that card until this creature leaves the battlefield.

## Spark Harvest
{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature or pay {3}{B}.
Destroy target creature or planeswalker.

## Kozilek's Pathfinder
{6} — Creature — Eldrazi — 5/5 — common
{C}: Target creature can't block this creature this turn. ({C} represents colorless mana.)

## Witchstalker Frenzy
{3}{R} — Instant — uncommon
This spell costs {1} less to cast for each creature that attacked this turn.
Witchstalker Frenzy deals 5 damage to target creature.

## Bloom Tender
{1}{G} — Creature — Elf Druid — 1/1 — mythic
Vivid — {T}: For each color among permanents you control, add one mana of that color.

## Nightmare Void
{3}{B} — Sorcery — uncommon
Target player reveals their hand. You choose a card from it. That player discards that card.
Dredge 2 (If you would draw a card, you may mill two cards instead. If you do, return this card from your graveyard to your hand.)

## Failed Conversion
{4}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -4/-4.
When enchanted creature dies, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## U.S.S. Excelsior, Cutting Edge
{3}{W} — Legendary Artifact — Spacecraft — 4/4 — uncommon
When U.S.S. Excelsior enters, destroy target tapped creature an opponent controls.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 8+.)
8+ | Flying

## Rumbling Sentry
{3}{W}{W} — Creature — Giant — 3/6 — common
When this creature enters, scry 1.

## Skittering Horror
{2}{B} — Creature — Phyrexian Horror — 4/3 — common
When you cast a creature spell, sacrifice this creature.

## Roar of the Kha
{1}{W} — Instant — uncommon
Choose one —
• Creatures you control get +1/+1 until end of turn.
• Untap all creatures you control.
Entwine {1}{W} (Choose both if you pay the entwine cost.)

## Irrigation Ditch
(no cost) — Land — common
This land enters tapped.
{T}: Add {W}.
{T}, Sacrifice this land: Add {G}{U}.

## Extinction Event
{3}{B} — Sorcery — rare
Choose odd or even. Exile each creature with mana value of the chosen quality. (Zero is even.)

## Dovin, Architect of Law
{4}{W}{U} — Legendary Planeswalker — Dovin — mythic
+1: You gain 2 life and draw a card.
−1: Tap target creature. It doesn't untap during its controller's next untap step.
−9: Tap all permanents target opponent controls. That player skips their next untap step.

## Marshland Bloodcaster
{4}{B} — Creature — Vampire Warlock — 3/5 — rare
Flying
{1}{B}, {T}: Rather than pay the mana cost of the next spell you cast this turn, you may pay life equal to that spell's mana value.

## Infernal Captor
{3}{R} — Creature — Devil Rogue — 3/3 — common
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, gain control of target artifact or creature until end of turn. Untap that permanent. It gains haste until end of turn.

## Giant Oyster
{2}{U}{U} — Creature — Oyster — 0/3 — special
You may choose not to untap this creature during your untap step.
{T}: For as long as this creature remains tapped, target tapped creature doesn't untap during its controller's untap step, and at the beginning of each of your draw steps, put a -1/-1 counter on that creature. When this creature leaves the battlefield or becomes untapped, remove all -1/-1 counters from the creature.

## Blessing
{W}{W} — Enchantment — Aura — uncommon
Enchant creature
{W}: Enchanted creature gets +1/+1 until end of turn.

## Crumbling Ashes
{1}{B} — Enchantment — uncommon
At the beginning of your upkeep, destroy target creature with a -1/-1 counter on it.

## Omnibian
{1}{G}{G}{U} — Creature — Frog — 3/3 — rare
{T}: Target creature becomes a Frog with base power and toughness 3/3 until end of turn.

## Biosynthic Burst
{1}{G} — Instant — common
Put a +1/+1 counter on target creature you control. It gains reach, trample, and indestructible until end of turn. Untap it. (Damage and effects that say "destroy" don't destroy it.)

## Kindly Customer
{1}{W} — Creature — Human Citizen — 1/1 — common
When this creature enters, draw a card.

## Sanguimancy
{4}{B} — Sorcery — uncommon
You draw X cards and you lose X life, where X is your devotion to black. (Each {B} in the mana costs of permanents you control counts toward your devotion to black.)

## Mercadian Atlas
{5} — Artifact — Book — rare
At the beginning of your end step, if you didn't play a land this turn, you may draw a card.

## Reclaim the Wastes
{G} — Sorcery — common
Kicker {3} (You may pay an additional {3} as you cast this spell.)
Search your library for a basic land card, reveal it, put it into your hand, then shuffle. If this spell was kicked, search your library for two basic land cards instead of one.

## Rage-Scarred Berserker
{4}{B} — Creature — Minotaur Berserker — 5/4 — common
When this creature enters, target creature you control gets +1/+0 and gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Cruel Calculations
{2}{U} — Sorcery — rare
Draw X cards, where X is the number of cards that were put into target player's graveyard from their library this turn.

## Kaust, Eyes of the Glade
{R/W}{G} — Legendary Creature — Dryad Detective — 2/2 — mythic
Whenever a creature you control that was turned face up this turn deals combat damage to a player, draw a card.
{T}: Turn target face-down attacking creature you control face up.

## Cogwork Archivist
{6} — Artifact Creature — Construct — 4/5 — common
Reach
{2}, {T}: Put target card from a graveyard on the bottom of its owner's library.

## Gruul Nodorog
{4}{G}{G} — Creature — Beast — 4/4 — common
{R}: This creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)

## Fyndhorn Elder
{2}{G} — Creature — Elf Druid — 1/1 — uncommon
{T}: Add {G}{G}.

## Tide Shaper
{U} — Creature — Merfolk Wizard — 1/1 — uncommon
Kicker {1} (You may pay an additional {1} as you cast this spell.)
When this creature enters, if it was kicked, target land becomes an Island for as long as this creature remains on the battlefield.
This creature gets +1/+1 as long as an opponent controls an Island.

## Magnifying Glass
{3} — Artifact — common
{T}: Add {C}.
{4}, {T}: Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Draugr Thought-Thief
{2}{U} — Creature — Zombie Rogue — 3/2 — common
When this creature enters, look at the top card of target player's library. You may put that card into their graveyard.

## Virulent Silencer
{3} — Artifact Creature — Robot Assassin — 2/3 — uncommon
Whenever a nontoken artifact creature you control deals combat damage to a player, that player gets two poison counters. (A player with ten or more poison counters loses the game.)

## Pacifism
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block.

## Warg Rider
{4}{B} — Creature — Orc Warrior — 4/3 — rare
Menace
Other Orcs and Goblins you control have menace.
At the beginning of combat on your turn, amass Orcs 2. (Put two +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

## Goblin Instigator
{1}{R} — Creature — Goblin Rogue — 1/1 — common
When this creature enters, create a 1/1 red Goblin creature token.

## Foresee
{3}{U} — Sorcery — common
Scry 4, then draw two cards.

## Engulfing Eruption
{2}{R}{R} — Sorcery — common
Engulfing Eruption deals 5 damage to target creature.

## Vibranium Strike Gauntlets
{4} — Artifact — Equipment — rare
Flash
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +3/+0 and has trample and "Whenever this creature deals combat damage to a player, draw a card."
Equip {3}

## Pyromancer's Assault
{3}{R} — Enchantment — uncommon
Whenever you cast your second spell each turn, this enchantment deals 2 damage to any target.

## Elvish Clancaller
{G}{G} — Creature — Elf Druid — 1/1 — rare
Other Elves you control get +1/+1.
{4}{G}{G}, {T}: Search your library for a card named Elvish Clancaller, put it onto the battlefield, then shuffle.

## Codecracker Hound
{2}{U} — Creature — Dog — 2/1 — uncommon
When this creature enters, look at the top two cards of your library. Put one into your hand and the other into your graveyard.
Warp {2}{U} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Don't Make a Sound
{1}{U} — Instant — common
Counter target spell unless its controller pays {2}. If they do, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Dynaheir, Invoker Adept
{1}{U}{R}{W} — Legendary Creature — Human Wizard — 4/4 — rare
Haste
You may activate abilities of other creatures you control as though those creatures had haste.
{T}: When you next activate an ability that isn't a mana ability this turn by spending four or more mana to activate it, copy that ability. You may choose new targets for the copy.

## Gutter Grime
{4}{G} — Enchantment — rare
Whenever a nontoken creature you control dies, put a slime counter on this enchantment, then create a green Ooze creature token with "This token's power and toughness are each equal to the number of slime counters on Gutter Grime."

## Clockwork Dragon
{7} — Artifact Creature — Dragon — 0/0 — rare
Flying
This creature enters with six +1/+1 counters on it.
Whenever this creature attacks or blocks, remove a +1/+1 counter from it at end of combat.
{3}: Put a +1/+1 counter on this creature.

## Run Over
{1}{G} — Instant — common
This spell costs {1} less to cast if it targets a Mount or Vehicle you control.
Target creature you control deals damage equal to its power to target creature an opponent controls.

## Strangling Soot
{2}{B} — Instant — common
Destroy target creature with toughness 3 or less.
Flashback {5}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Stonecoil Serpent
{X} — Artifact Creature — Snake — 0/0 — rare
Reach, trample, protection from multicolored
This creature enters with X +1/+1 counters on it.

## Kithkin Armor
{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't be blocked by creatures with power 3 or greater.
Sacrifice this Aura: The next time a source of your choice would deal damage to enchanted creature this turn, prevent that damage.

## Breath of the Sleepless
{3}{U} — Enchantment — rare
You may cast Spirit spells as though they had flash.
Whenever you cast a creature spell during an opponent's turn, tap up to one target creature.

## Deathgreeter
{B} — Creature — Human Shaman — 1/1 — common
Whenever another creature dies, you may gain 1 life.

## Lookout's Dispersal
{2}{U} — Instant — uncommon
This spell costs {1} less to cast if you control a Pirate.
Counter target spell unless its controller pays {4}.

## Thraben Inspector
{W} — Creature — Human Soldier — 1/2 — common
When this creature enters, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Coalition Honor Guard
{3}{W} — Creature — Human Flagbearer — 2/4 — common
While an opponent is choosing targets as part of casting a spell they control or activating an ability they control, that player must choose at least one Flagbearer on the battlefield if able.

## Tori D'Avenant, Fury Rider
{1}{R}{R}{W} — Legendary Creature — Human Knight — 3/3 — uncommon
Vigilance, trample
Whenever Tori D'Avenant attacks, all other attacking creatures you control get +1/+1 until end of turn. Other red attacking creatures you control gain trample until end of turn. Untap each other white attacking creature you control.

## Ghost-Lit Raider
{2}{R} — Creature — Spirit — 2/1 — uncommon
{2}{R}, {T}: This creature deals 2 damage to target creature.
Channel — {3}{R}, Discard this card: It deals 4 damage to target creature.

## Barkform Harvester
{3} — Artifact Creature — Shapeshifter — 2/3 — common
Changeling (This card is every creature type.)
Reach
{2}: Put target card from your graveyard on the bottom of your library.

## Kaheera, the Orphanguard
{1}{G/W}{G/W} — Legendary Creature — Cat Beast — 3/2 — rare
Companion — Each creature card in your starting deck is a Cat, Elemental, Nightmare, Dinosaur, or Beast card. (If this card is your chosen companion, you may put it into your hand from outside the game for {3} as a sorcery.)
Vigilance
Each other creature you control that's a Cat, Elemental, Nightmare, Dinosaur, or Beast gets +1/+1 and has vigilance.

## Fortune Teller's Talent
{U} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
You may look at the top card of your library any time.
{3}{U}: Level 2
As long as you've cast a spell this turn, you may play cards from the top of your library.
{2}{U}: Level 3
Spells you cast from anywhere other than your hand cost {2} less to cast.

## Necroskitter
{1}{B}{B} — Creature — Elemental — 1/4 — rare
Wither (This deals damage to creatures in the form of -1/-1 counters.)
Whenever a creature an opponent controls with a -1/-1 counter on it dies, you may return that card to the battlefield under your control.

## Pongify
{U} — Instant — uncommon
Destroy target creature. It can't be regenerated. Its controller creates a 3/3 green Ape creature token.

## Summoning Trap
{4}{G}{G} — Instant — Trap — rare
If a creature spell you cast this turn was countered by a spell or ability an opponent controlled, you may pay {0} rather than pay this spell's mana cost.
Look at the top seven cards of your library. You may put a creature card from among them onto the battlefield. Put the rest on the bottom of your library in any order.

## Sea Gate Banneret
{W} — Creature — Kor Warrior — 1/2 — common
{4}{W}: Creatures you control get +1/+1 until end of turn.

## The Brothers' War
{3}{R} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Create two tapped Powerstone tokens.
II — Choose two target players. Until your next turn, each creature they control attacks the other chosen player each combat if able.
III — This Saga deals X damage to any target and X damage to any other target, where X is the number of artifacts you control.

## Bright Reprisal
{4}{W} — Instant — uncommon
Destroy target attacking creature.
Draw a card.

## Uvilda, Dean of Perfection // Nassari, Dean of Expression
{2}{U} — Legendary Creature — Djinn Wizard // Legendary Creature — Efreet Shaman — 2/2 — rare
{T}: You may exile an instant or sorcery card from your hand and put three refine counters on it. It gains "At the beginning of your upkeep, if this card is exiled, remove a refine counter from it" and "When the last refine counter is removed from this card, if it's exiled, you may cast it. It costs {4} less to cast this way." // At the beginning of your upkeep, exile the top card of each opponent's library. Until end of turn, you may cast spells from among those exiled cards, and you may spend mana as though it were mana of any color to cast those spells.
Whenever you cast a spell from exile, put a +1/+1 counter on Nassari.

## Tazri, Stalwart Survivor
{2}{W} — Legendary Creature — Human Warrior — 3/3 — rare
Each creature you control has "{T}: Add one mana of any of this creature's colors. Spend this mana only to activate an ability of a creature. Activate only if this creature has another activated ability."
{W}{U}{B}{R}{G}, {T}: Mill five cards. Put all creature cards with activated abilities that aren't mana abilities from among the milled cards into your hand.

## Dream Eater
{4}{U}{U} — Creature — Nightmare Sphinx — 4/3 — mythic
Flash
Flying
When this creature enters, surveil 4. When you do, you may return target nonland permanent an opponent controls to its owner's hand. (To surveil 4, look at the top four cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Frenetic Ogre
{4}{R} — Creature — Ogre — 2/3 — uncommon
{R}, Discard a card at random: This creature gets +3/+0 until end of turn.

## Dissolve
{1}{U}{U} — Instant — common
Counter target spell. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Garruk Relentless // Garruk, the Veil-Cursed
{3}{G} — Legendary Planeswalker — Garruk // Legendary Planeswalker — Garruk — mythic
When Garruk has two or fewer loyalty counters on him, transform him.
0: Garruk deals 3 damage to target creature. That creature deals damage equal to its power to him.
0: Create a 2/2 green Wolf creature token. // +1: Create a 1/1 black Wolf creature token with deathtouch.
−1: Sacrifice a creature. If you do, search your library for a creature card, reveal it, put it into your hand, then shuffle.
−3: Creatures you control gain trample and get +X/+X until end of turn, where X is the number of creature cards in your graveyard.

## Shake the Foundations
{2}{R} — Instant — uncommon
Shake the Foundations deals 1 damage to each creature without flying.
Draw a card.

## Pit Trap
{2} — Artifact — uncommon
{2}, {T}, Sacrifice this artifact: Destroy target attacking creature without flying. It can't be regenerated.

## Charging Rhino
{3}{G}{G} — Creature — Rhino — 4/4 — common
This creature can't be blocked by more than one creature.

## Izzet Generatorium
{U}{R} — Artifact — uncommon
If you would get one or more {E} (energy counters), you get that many plus one {E} instead.
{T}: Draw a card. Activate only if you've paid or lost four or more {E} this turn.

## Mitotic Slime
{4}{G} — Creature — Ooze — 4/4 — rare
When this creature dies, create two 2/2 green Ooze creature tokens. They have "When this token dies, create two 1/1 green Ooze creature tokens."

## Heroes in a Half Shell
{W}{U}{B}{R}{G} — Legendary Creature — Mutant Ninja Turtle — 5/5 — mythic
Vigilance, menace, trample, haste
Whenever one or more Mutants, Ninjas, and/or Turtles you control deal combat damage to a player, put a +1/+1 counter on each of those creatures and draw a card.

## Tendershoot Dryad
{4}{G} — Creature — Dryad — 2/2 — rare
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
At the beginning of each upkeep, create a 1/1 green Saproling creature token.
Saprolings you control get +2/+2 as long as you have the city's blessing.

## Fleshformer
{2}{B} — Creature — Human Wizard — 2/2 — uncommon
{W}{U}{B}{R}{G}: This creature gets +2/+2 and gains fear until end of turn. Target creature gets -2/-2 until end of turn. Activate only during your turn. (A creature with fear can't be blocked except by artifact creatures and/or black creatures.)

## Jaws of Defeat
{3}{B} — Enchantment — rare
Whenever a creature you control enters, target opponent loses life equal to the difference between that creature's power and its toughness.

## Summon: Magus Sisters
{4}{G} — Enchantment Creature — Saga Faerie — 5/5 — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II, III — Choose one at random —
• Combine Powers! — Put three +1/+1 counters on target creature.
• Defense! — Put a shield counter on target creature. You gain 3 life.
• Fight! — This creature fights up to one target creature an opponent controls.
Haste

## Scion of the Ur-Dragon
{W}{U}{B}{R}{G} — Legendary Creature — Dragon Avatar — 4/4 — rare
Flying
{2}: Search your library for a Dragon permanent card and put it into your graveyard. If you do, Scion of the Ur-Dragon becomes a copy of that card until end of turn. Then shuffle.

## Tuktuk the Explorer
{2}{R} — Legendary Creature — Goblin — 1/1 — rare
Haste
When Tuktuk the Explorer dies, create Tuktuk the Returned, a legendary 5/5 colorless Goblin Golem artifact creature token.

## Spider-Ham, Peter Porker
{1}{G} — Legendary Creature — Spider Boar Hero — 2/2 — rare
When Spider-Ham enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Animal May-Ham — Other Spiders, Boars, Bats, Bears, Birds, Cats, Dogs, Frogs, Jackals, Lizards, Mice, Otters, Rabbits, Raccoons, Rats, Squirrels, Turtles, and Wolves you control get +1/+1.

## Meteor Golem
{7} — Artifact Creature — Golem — 3/3 — uncommon
When this creature enters, destroy target nonland permanent an opponent controls.

## Zendikar Incarnate
{2}{R}{G} — Creature — Elemental — */4 — uncommon
Zendikar Incarnate's power is equal to the number of lands you control.

## Sunder the Gateway
{1}{W} — Sorcery — common
Choose one —
• Destroy target nontoken artifact or enchantment an opponent controls. Incubate 2. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
• Incubate 2, then transform an Incubator token you control.

## Honey Mammoth
{4}{G}{G} — Creature — Elephant — 6/6 — common
When this creature enters, you gain 4 life.

## Scion of Opulence
{2}{R} — Creature — Vampire Noble — 3/1 — rare
Whenever this creature or another nontoken Vampire you control dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
{R}, Sacrifice two artifacts: Exile the top card of your library. You may play that card this turn.

## Aerie Ouphes
{4}{G} — Creature — Ouphe — 3/3 — common
Sacrifice this creature: It deals damage equal to its power to target creature with flying.
Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Blessed Hippogriff // Tyr's Blessing
{3}{W} // {W} — Creature — Hippogriff // Instant — Adventure — 2/3 — common
Flying
Whenever this creature attacks, target attacking creature without flying gains flying until end of turn. // Target creature gains indestructible until end of turn. (Then exile this card. You may cast the creature later from exile.)

## Sapling of Colfenor
{3}{B/G}{B/G} — Legendary Creature — Treefolk Shaman — 2/5 — rare
Indestructible
Whenever Sapling of Colfenor attacks, reveal the top card of your library. If it's a creature card, you gain life equal to that card's toughness, lose life equal to its power, then put it into your hand.

## Remnant Elemental
{1}{R} — Creature — Elemental — 0/4 — uncommon
Reach
Landfall — Whenever a land you control enters, this creature gets +2/+0 until end of turn.

## Skittering Surveyor
{3} — Artifact Creature — Construct — 1/2 — common
When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

## The Cyber-Controller
{X}{U}{U}{B} — Legendary Artifact Creature — Cyberman — 3/3 — rare
When The Cyber-Controller enters, each opponent mills X cards. Put all creature cards milled this way onto the battlefield face down under your control. They're 2/2 Cyberman artifact creatures.
Other artifact creatures you control get +1/+1.

## Winter Eladrin
{2}{U} — Creature — Faerie Elf Wizard — 2/2 — common
Gust of Wind — When this creature enters, return up to one other target creature to its owner's hand.

## Crowd's Favor
{R} — Instant — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Target creature gets +1/+0 and gains first strike until end of turn. (It deals combat damage before creatures without first strike.)

## Blood Aspirant
{1}{R} — Creature — Satyr Berserker — 1/1 — common
Whenever you sacrifice a permanent, put a +1/+1 counter on this creature.
{1}{R}, {T}, Sacrifice a creature or enchantment: This creature deals 1 damage to target creature. That creature can't block this turn.

## Second Sight
{2}{U} — Instant — uncommon
Choose one —
• Look at the top five cards of target opponent's library, then put them back in any order.
• Look at the top five cards of your library, then put them back in any order.
Entwine {U} (Choose both if you pay the entwine cost.)

## Glimpse of Nature
{G} — Sorcery — rare
Whenever you cast a creature spell this turn, draw a card.

## Minthara, Merciless Soul
{2}{W}{B} — Legendary Creature — Elf Cleric — 2/2 — uncommon
Minthara has ward {X}, where X is the number of experience counters you have.
At the beginning of your end step, if a permanent you controlled left the battlefield this turn, you get an experience counter.
Creatures you control get +1/+0 for each experience counter you have.

## Shinen of Life's Roar
{1}{G} — Creature — Spirit — 1/2 — common
All creatures able to block this creature do so.
Channel — {2}{G}{G}, Discard this card: All creatures able to block target creature this turn do so.

## Duelcraft Trainer
{3}{W} — Creature — Human Soldier — 3/3 — uncommon
First strike
Coven — At the beginning of combat on your turn, if you control three or more creatures with different powers, target creature you control gains double strike until end of turn.

## Sudden Reclamation
{3}{G} — Instant — uncommon
Mill four cards, then return a creature card and a land card from your graveyard to your hand.

## Imposing Visage
{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature has menace. (It can't be blocked except by two or more creatures.)

## Organ Grinder
{2}{B} — Creature — Zombie — 3/1 — common
{T}, Exile three cards from your graveyard: Target player loses 3 life.

## Towering-Wave Mystic
{1}{U} — Creature — Merfolk Wizard — 2/1 — common
Whenever this creature deals damage, target player mills that many cards.

## Lord of the Undead
{1}{B}{B} — Creature — Zombie — 2/2 — rare
Other Zombie creatures get +1/+1.
{1}{B}, {T}: Return target Zombie card from your graveyard to your hand.

## Goldnight Castigator
{2}{R}{R} — Creature — Angel — 4/9 — mythic
Flying, haste
If a source would deal damage to you, it deals double that damage to you instead.
If a source would deal damage to this creature, it deals double that damage to this creature instead.

## Gravity Well
{1}{G}{G} — Enchantment — uncommon
Whenever a creature with flying attacks, it loses flying until end of turn.

## Synth Infiltrator
{3}{U}{U} — Artifact Creature — Synth — 0/0 — rare
Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
You may have this creature enter as a copy of any creature on the battlefield, except it's a Synth artifact creature in addition to its other types.

## Infernal Medusa
{3}{B}{B} — Creature — Gorgon — 2/4 — uncommon
Whenever this creature blocks a creature, destroy that creature at end of combat.
Whenever this creature becomes blocked by a non-Wall creature, destroy that creature at end of combat.

## Ersatz Gnomes
{3} — Artifact Creature — Gnome — 1/1 — uncommon
{T}: Target spell becomes colorless.
{T}: Target permanent becomes colorless until end of turn.

## Mire in Misery
{1}{B} — Sorcery — uncommon
Each opponent sacrifices a creature or enchantment of their choice.

## Sire of Insanity
{4}{B}{R} — Creature — Demon — 6/4 — rare
At the beginning of each end step, each player discards their hand.

## Disturbed Slumber
{1}{G} — Instant — common
Until end of turn, target land you control becomes a 4/4 Dinosaur creature with reach and haste. It's still a land. It must be blocked this turn if able.

## Giant Adephage
{5}{G}{G} — Creature — Insect — 7/7 — mythic
Trample
Whenever this creature deals combat damage to a player, create a token that's a copy of this creature.

## Elspeth's Talent
{2}{W}{W} — Enchantment — Aura — rare
Enchant planeswalker
Enchanted planeswalker has "[+1]: Create three 1/1 white Soldier creature tokens."
Whenever you activate a loyalty ability of enchanted planeswalker, creatures you control get +2/+2 and gain vigilance until end of turn.

## Fangren Firstborn
{1}{G}{G}{G} — Creature — Beast — 4/2 — rare
Whenever this creature attacks, put a +1/+1 counter on each attacking creature.

## Poison Dart Frog
{1}{G} — Creature — Frog — 1/1 — common
Reach
{T}: Add one mana of any color.
{2}: This creature gains deathtouch until end of turn.

## Seed Guardian
{2}{G}{G} — Creature — Elemental — 3/4 — uncommon
Reach
When this creature dies, create an X/X green Elemental creature token, where X is the number of creature cards in your graveyard.

## String of Disappearances
{U} — Instant — common
Return target creature to its owner's hand. Then that creature's controller may pay {U}{U}. If the player does, they may copy this spell and may choose a new target for that copy.

## Anointed Chorister
{W} — Creature — Human Cleric — 1/1 — common
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
{4}{W}: This creature gets +3/+3 until end of turn.

## Animal Friend
{1}{G} — Enchantment — Aura — rare
Enchant creature
Enchanted creature has "Whenever this creature attacks, create a 1/1 green Squirrel creature token. Put a +1/+1 counter on that token for each Aura and Equipment attached to this creature other than Animal Friend."

## Wielding the Green Dragon
{1}{G} — Sorcery — common
Target creature gets +4/+4 until end of turn.

## River Hoopoe
{G}{U} — Creature — Bird — 1/3 — uncommon
Flying
{3}{G}{U}: You gain 2 life and draw a card.

## Bloodlust Inciter
{R} — Creature — Human Warrior — 1/1 — common
{T}: Target creature gains haste until end of turn. (It can attack and {T} this turn.)

## Bonethorn Valesk
{4}{R} — Creature — Beast — 4/2 — common
Whenever a permanent is turned face up, this creature deals 1 damage to any target.

## Hulking Raptor
{2}{G}{G} — Creature — Dinosaur — 5/3 — rare
Ward {2}
At the beginning of your first main phase, add {G}{G}.

## Bant Battlemage
{2}{W} — Creature — Human Wizard — 2/2 — uncommon
{G}, {T}: Target creature gains trample until end of turn.
{U}, {T}: Target creature gains flying until end of turn.

## Aragorn and Arwen, Wed
{4}{G}{W} — Legendary Creature — Human Elf Noble — 3/6 — mythic
Vigilance
Whenever Aragorn and Arwen enters or attacks, put a +1/+1 counter on each other creature you control. You gain 1 life for each other creature you control.

## Daghatar the Adamant
{3}{W} — Legendary Creature — Human Warrior — 0/0 — rare
Vigilance
Daghatar enters with four +1/+1 counters on it.
{1}{B/G}{B/G}: Move a +1/+1 counter from target creature onto a second target creature.

## Lost in Space
{3}{U} — Instant — common
Target artifact or creature's owner puts it on their choice of the top or bottom of their library. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Vicious Kavu
{1}{B}{R} — Creature — Kavu — 2/2 — uncommon
Whenever this creature attacks, it gets +2/+0 until end of turn.

## Pulling Teeth
{1}{B} — Sorcery — common
Clash with an opponent. If you win, target player discards two cards. Otherwise, that player discards a card. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Benjamin Sisko, Besieged
{4}{G}{G} — Legendary Creature — Human Officer — 5/5 — mythic
Play with the top card of your library revealed.
You may play lands and cast creature spells from the top of your library.

## Battle Brawler
{1}{B} — Creature — Orc Warrior — 2/2 — uncommon
As long as you control a red or white permanent, this creature gets +1/+0 and has first strike.

## Ertai's Trickery
{U} — Instant — uncommon
Counter target spell if it was kicked.

## Raft Security Officer
{1}{W} — Creature — Human Soldier — 1/3 — common
{2}, {T}: Tap target creature. This ability costs {1} less to activate if it targets a creature with power 3 or less.

## Bygone Bishop
{2}{W} — Creature — Spirit Cleric — 2/3 — rare
Flying
Whenever you cast a creature spell with mana value 3 or less, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Shape Stealer
{U}{U} — Creature — Shapeshifter Spirit — 1/1 — uncommon
Whenever this creature blocks or becomes blocked by a creature, this creature's base power and toughness become equal to that creature's power and toughness until end of turn.

## Welkin Tern
{1}{U} — Creature — Bird — 2/1 — common
Flying (This creature can't be blocked except by creatures with flying or reach.)
This creature can block only creatures with flying.

## Fencer's Magemark
{2}{R} — Enchantment — Aura — common
Enchant creature
Creatures you control that are enchanted get +1/+1 and have first strike.

## Gust of Wind
{3}{U} — Sorcery — common
This spell costs {2} less to cast if you control a creature with flying.
Return target nonland permanent you don't control to its owner's hand.
Draw a card.

## Expanded Anatomy
{3} — Sorcery — Lesson — common
Put two +1/+1 counters on target creature. It gains vigilance until end of turn.

## Eldrazi Conscription
{8} — Kindred Enchantment — Eldrazi Aura — rare
Enchant creature
Enchanted creature gets +10/+10 and has trample and annihilator 2. (Whenever it attacks, defending player sacrifices two permanents of their choice.)

## Ragamuffyn
{2}{B} — Creature — Zombie Cleric — 2/2 — uncommon
Hellbent — {T}, Sacrifice a creature or land: Draw a card. Activate only if you have no cards in hand.

## Scurry Oak
{2}{G} — Creature — Treefolk — 1/2 — uncommon
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
Whenever one or more +1/+1 counters are put on this creature, you may create a 1/1 green Squirrel creature token.

## Swarm of Bloodflies
{4}{B} — Creature — Insect — 0/0 — uncommon
Flying
This creature enters with two +1/+1 counters on it.
Whenever another creature dies, put a +1/+1 counter on this creature.

## Knight of the Mists
{2}{U} — Creature — Human Knight — 2/2 — common
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
When this creature enters, you may pay {U}. If you don't, destroy target Knight and it can't be regenerated.

## Princess Irulan Corrino
{1}{W}{U}{B} — Legendary Creature — Human Noble Advisor — 3/3 — mythic
Whenever you draw your second card each turn, you gain 2 life.
Whenever an opponent draws their second card each turn, they lose 2 life.
{T}: You and target opponent each draw two cards.

## Destined Confrontation
{2}{W}{W} — Sorcery — uncommon
Each player chooses any number of creatures they control with total power 4 or less, then sacrifices all other creatures they control.

## Cartouche of Strength
{2}{G} — Enchantment — Aura Cartouche — common
Enchant creature you control
When this Aura enters, you may have enchanted creature fight target creature an opponent controls. (Each deals damage equal to its power to the other.)
Enchanted creature gets +1/+1 and has trample.

## Weight of Memory
{3}{U}{U} — Sorcery — uncommon
Draw three cards. Target player mills three cards.

## Fountain Watch
{3}{W}{W} — Creature — Human Cleric — 2/4 — rare
Artifacts and enchantments you control have shroud. (They can't be the targets of spells or abilities.)

## Sower of Temptation
{2}{U}{U} — Creature — Faerie Wizard — 2/2 — rare
Flying
When this creature enters, gain control of target creature for as long as this creature remains on the battlefield.

## Direct Hit
{2}{R} — Sorcery — common
Direct Hit deals 5 damage to target creature.

## Gerrard's Wisdom
{2}{W}{W} — Sorcery — uncommon
You gain 2 life for each card in your hand.

## Gleaming Splendor
{1}{W} — Enchantment — mythic
Whenever an opponent draws their second card each turn, you create a Treasure token.
{2}{W}: Two target players each draw a card.

## Oneirophage
{3}{U} — Creature — Squid Illusion — 1/2 — uncommon
Flying
Whenever you draw a card, put a +1/+1 counter on this creature.

## Distemper of the Blood
{1}{R} — Sorcery — common
Target creature gets +2/+2 and gains trample until end of turn.
Madness {R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Mossbridge Troll
{5}{G}{G} — Creature — Troll — 5/5 — rare
If this creature would be destroyed, regenerate it.
Tap any number of untapped creatures you control other than this creature with total power 10 or greater: This creature gets +20/+20 until end of turn.

## Woodland Bellower
{4}{G}{G} — Creature — Beast — 6/5 — mythic
When this creature enters, you may search your library for a nonlegendary green creature card with mana value 3 or less, put it onto the battlefield, then shuffle.

## Lunar Hatchling
{4}{G}{U} — Creature — Alien Beast — 6/6 — rare
Flying, trample
Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)
Escape—{4}{G}{U}, Exile a land you control, Exile five other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

## Mardu Blazebringer
{2}{R} — Creature — Ogre Warrior — 4/4 — uncommon
When this creature attacks or blocks, sacrifice it at end of combat.

## Remorseless Punishment
{3}{B}{B} — Sorcery — rare
Target opponent loses 5 life unless that player discards two cards or sacrifices a creature or planeswalker of their choice. Repeat this process once.

## Rakish Scoundrel
{2}{B}{G} — Creature — Elf Rogue — 3/3 — common
Deathtouch
When this creature enters or is turned face up, target creature gains indestructible until end of turn.
Disguise {4}{B/G}{B/G} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

## Mechanical Mobster
{3} — Artifact Creature — Human Robot Villain — 2/1 — common
When this creature enters, exile up to one target card from a graveyard. Target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

## Vraska's Finisher
{2}{B} — Creature — Gorgon Assassin — 3/2 — common
When this creature enters, destroy target creature or planeswalker an opponent controls that was dealt damage this turn.

## Hellrider
{2}{R}{R} — Creature — Devil — 3/3 — rare
Haste
Whenever a creature you control attacks, this creature deals 1 damage to the player or planeswalker it's attacking.

## Zada, Hedron Grinder
{3}{R} — Legendary Creature — Goblin Ally — 3/3 — rare
Whenever you cast an instant or sorcery spell that targets only Zada, copy that spell for each other creature you control that the spell could target. Each copy targets a different one of those creatures.

## Krond the Dawn-Clad
{G}{G}{G}{W}{W}{W} — Legendary Creature — Archon — 6/6 — mythic
Flying, vigilance
Whenever Krond attacks, if it's enchanted, exile target permanent.

## Fblthp, Lost on the Range
{1}{U}{U} — Legendary Creature — Homunculus — 1/1 — rare
Ward {2}
You may look at the top card of your library any time.
The top card of your library has plot. The plot cost is equal to its mana cost.
You may plot nonland cards from the top of your library.

## Risky Move
{3}{R}{R}{R} — Enchantment — rare
At the beginning of each player's upkeep, that player gains control of this enchantment.
When you gain control of this enchantment from another player, choose a creature you control and an opponent. Flip a coin. If you lose the flip, that opponent gains control of that creature.

## Feed the Clan
{1}{G} — Instant — common
You gain 5 life.
Ferocious — You gain 10 life instead if you control a creature with power 4 or greater.

## Soratami Mirror-Mage
{3}{U} — Creature — Moonfolk Wizard — 2/1 — uncommon
Flying
{3}, Return three lands you control to their owner's hand: Return target creature to its owner's hand.

## Ambuscade
{2}{G} — Instant — common
Target creature you control gets +1/+0 until end of turn. It deals damage equal to its power to target creature an opponent controls.

## Emet-Selch of the Third Seat
{2}{U}{B} — Legendary Creature — Elder Wizard — 3/4 — rare
Spells you cast from your graveyard cost {2} less to cast.
Whenever one or more opponents lose life, you may cast target instant or sorcery card from your graveyard. If that spell would be put into your graveyard, exile it instead. Do this only once each turn.

## Dense Canopy
{1}{G} — Enchantment — uncommon
Creatures with flying can block only creatures with flying.

## Karplusan Minotaur
{2}{R}{R} — Creature — Minotaur Warrior — 3/3 — rare
Cumulative upkeep—Flip a coin. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
Whenever you win a coin flip, this creature deals 1 damage to any target.
Whenever you lose a coin flip, this creature deals 1 damage to any target of an opponent's choice.

## Seedpod Squire
{3}{W/U} — Creature — Bird Scout — 3/3 — common
Flying
Whenever this creature attacks, target creature you control without flying gets +1/+1 until end of turn.

## Plumb the Forbidden
{1}{B} — Instant — uncommon
As an additional cost to cast this spell, you may sacrifice one or more creatures. When you do, copy this spell for each creature sacrificed this way.
You draw a card and lose 1 life.

## Elite Interceptor // Rejoinder
{W} // {1}{W} — Creature — Human Wizard // Sorcery — 1/2 — common
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // You may tap or untap target creature.
Draw a card.

## Solarion
{7} — Artifact Creature — Construct — 0/0 — rare
Sunburst (This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.)
{T}: Double the number of +1/+1 counters on this creature.

## Old Fat Spider
{4}{G}{G} — Creature — Spider — 6/7 — uncommon
Reach
This creature can't be blocked by creatures with power 2 or less.
Whenever this creature becomes the target of a spell or ability an opponent controls, draw a card.

## Lignify
{1}{G} — Kindred Enchantment — Treefolk Aura — common
Enchant creature
Enchanted creature is a Treefolk with base power and toughness 0/4 and loses all abilities.

## Turtle Tracks
{2}{G} — Sorcery — uncommon
Any number of target players may each search their library for a basic land card, put it onto the battlefield under their control, then shuffle.

## Take Out the Trash
{1}{R} — Instant — common
Take Out the Trash deals 3 damage to target creature or planeswalker. If you control a Raccoon, you may discard a card. If you do, draw a card.

## Draconic Intervention
{2}{R}{R} — Sorcery — rare
As an additional cost to cast this spell, exile an instant or sorcery card from your graveyard.
Draconic Intervention deals X damage to each non-Dragon creature, where X is the exiled card's mana value. If a creature dealt damage this way would die this turn, exile it instead.
Exile Draconic Intervention.

## Karn, the Great Creator
{4} — Legendary Planeswalker — Karn — mythic
Activated abilities of artifacts your opponents control can't be activated.
+1: Until your next turn, up to one target noncreature artifact becomes an artifact creature with power and toughness each equal to its mana value.
−2: You may reveal an artifact card you own from outside the game or choose a face-up artifact card you own in exile. Put that card into your hand.

## Desecration Plague
{3}{G} — Sorcery — common
Destroy target enchantment or land.

## Apothecary Initiate
{W} — Creature — Kithkin Cleric — 1/1 — common
Whenever a player casts a white spell, you may pay {1}. If you do, you gain 1 life.

## Blistergrub
{2}{B} — Creature — Phyrexian Horror — 2/2 — common
Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
When this creature dies, each opponent loses 2 life.

## Flowstone Salamander
{3}{R}{R} — Creature — Salamander — 3/4 — uncommon
{R}: This creature deals 1 damage to target creature blocking it.

## Dwarven Strike Force
{4}{R} — Creature — Dwarf Berserker — 4/3 — uncommon
Discard a card at random: This creature gains first strike and haste until end of turn.

## The War in Heaven
{3}{B}{B}{B} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — You draw three cards and you lose 3 life.
II — Mill three cards.
III — Choose up to three target creature cards with total mana value 8 or less in your graveyard. Return each of them to the battlefield with a necrodermis counter on it. They're artifacts in addition to their other types.

## Touch of Invisibility
{3}{U} — Sorcery — common
Target creature can't be blocked this turn.
Draw a card.

## Flamekin Harbinger
{R} — Creature — Elemental Shaman — 1/1 — uncommon
When this creature enters, you may search your library for an Elemental card, reveal it, then shuffle and put that card on top.

## Shadow-Rite Priest
{1}{B} — Creature — Human Cleric — 2/2 — rare
Other Clerics you control get +1/+1.
{3}{B}{B}, {T}, Sacrifice another Cleric: Search your library for a black creature card, put it onto the battlefield, then shuffle.

## Aethersnipe
{5}{U} — Creature — Elemental — 4/4 — common
When this creature enters, return target nonland permanent to its owner's hand.
Evoke {1}{U}{U} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Spiteful Banditry
{X}{R}{R} — Enchantment — mythic
When this enchantment enters, it deals X damage to each creature.
Whenever one or more creatures your opponents control die, you create a Treasure token. This ability triggers only once each turn.

## Reckless Rage
{R} — Instant — uncommon
Reckless Rage deals 4 damage to target creature you don't control and 2 damage to target creature you control.

## Perilous Predicament
{4}{B} — Instant — uncommon
Each opponent sacrifices an artifact creature and a nonartifact creature of their choice.

## Hobgoblin Captain
{1}{R} — Creature — Goblin Barbarian — 3/1 — common
Pack tactics — Whenever this creature attacks, if you attacked with creatures with total power 6 or greater this combat, this creature gains first strike until end of turn.

## Farideh's Fireball
{3}{R}{R} — Instant — common
Farideh's Fireball deals 5 damage to target creature or planeswalker. Roll a d20.
1—9 | Farideh's Fireball deals 2 damage to each player.
10—20 | Farideh's Fireball deals 2 damage to each opponent.

## Civil Servant
{G}{W} — Creature — Cat Citizen — 2/3 — common
Whenever this creature attacks, you may tap another untapped Citizen you control. If you do, this creature gets +1/+0 and gains lifelink until end of turn.

## Excavation Technique
{3}{W} — Sorcery — rare
Demonstrate (When you cast this spell, you may copy it. If you do, choose an opponent to also copy it. Players may choose new targets for their copies.)
Destroy target nonland permanent. Its controller creates two Treasure tokens.

## Nivea, Beloved Battlemage
{2}{W} — Legendary Creature — Human Wizard Warrior — 3/1 — rare
Whenever a creature you control becomes blocked, you may untap it and remove it from combat.
{5}{W}{W}{W}, Sacrifice Nivea: Create an Akroma, Angel of Wrath token. (She's a {5}{W}{W}{W} legendary 6/6 Angel creature with flying, first strike, vigilance, trample, haste, and protection from black and from red.)

## Insurrection
{5}{R}{R}{R} — Sorcery — mythic
Untap all creatures and gain control of them until end of turn. They gain haste until end of turn.

## Seed of Hope
{G} — Instant — common
Mill two cards. You may put a permanent card from among the milled cards into your hand. You gain 2 life. (To mill two cards, put the top two cards of your library into your graveyard.)

## Spinning Wheel Kick
{X}{X}{G}{G} — Sorcery — uncommon
Target creature you control deals damage equal to its power to each of X target creatures and/or planeswalkers.

## Soul Summons
{1}{W} — Sorcery — common
Manifest the top card of your library. (Put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

## Rashida Scalebane
{3}{W}{W} — Legendary Creature — Human Soldier — 3/4 — rare
{T}: Destroy target attacking or blocking Dragon. It can't be regenerated. You gain life equal to its power.

## TL;DR
{B}{B} — Instant — rare
Exile target creature if it has any abilities other than keywords. (Flying, protection, and partner are all keywords. See rule 702 for details. Landfall and scry aren't keywords; they're an ability word and a keyword action respectively. Yes, there's a difference.)

## Lim-Dûl's Hex
{1}{B} — Enchantment — uncommon
At the beginning of your upkeep, for each player, this enchantment deals 1 damage to that player unless they pay {B} or {3}.

## Knight of Valor
{2}{W} — Creature — Human Knight — 2/2 — common
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
{1}{W}: Each creature without flanking blocking this creature gets -1/-1 until end of turn. Activate only once each turn.

## Trystan, Callous Cultivator // Trystan, Penitent Culler
{2}{G} — Legendary Creature — Elf Druid // Legendary Creature — Elf Warlock — 3/4 — rare
Deathtouch
Whenever this creature enters or transforms into Trystan, Callous Cultivator, mill three cards. Then if there is an Elf card in your graveyard, you gain 2 life.
At the beginning of your first main phase, you may pay {B}. If you do, transform Trystan. // Deathtouch
Whenever this creature transforms into Trystan, Penitent Culler, mill three cards, then you may exile an Elf card from your graveyard. If you do, each opponent loses 2 life.
At the beginning of your first main phase, you may pay {G}. If you do, transform Trystan.

## Mercurial Transformation
{1}{U} — Sorcery — Lesson — uncommon
Until end of turn, target nonland permanent loses all abilities and becomes your choice of a blue Frog creature with base power and toughness 1/1 or a blue Octopus creature with base power and toughness 4/4.

## One Ring to Rule Them All
{2}{B}{B} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — The Ring tempts you, then each player mills cards equal to your Ring-bearer's power.
II — Destroy all nonlegendary creatures.
III — Each opponent loses 1 life for each creature card in that player's graveyard.

## Nahiri's Warcrafting
{1}{R}{R} — Sorcery — rare
Nahiri's Warcrafting deals 5 damage to target creature, planeswalker, or battle. Look at the top X cards of your library, where X is the excess damage dealt this way. You may exile one of those cards. Put the rest on the bottom of your library in a random order. You may play the exiled card this turn.

## Reap Intellect
{X}{2}{U}{B} — Sorcery — mythic
Target opponent reveals their hand. You choose up to X nonland cards from it and exile them. For each card exiled this way, search that player's graveyard, hand, and library for any number of cards with the same name as that card and exile them. Then that player shuffles.

## Cinder Shade
{1}{B}{R} — Creature — Shade — 1/1 — uncommon
{B}: This creature gets +1/+1 until end of turn.
{R}, Sacrifice this creature: It deals damage equal to its power to target creature.

## Scaleguard Sentinels
{G}{G} — Creature — Human Soldier — 2/3 — uncommon
As an additional cost to cast this spell, you may reveal a Dragon card from your hand.
This creature enters with a +1/+1 counter on it if you revealed a Dragon card or controlled a Dragon as you cast this spell.

## Nightwhorl Hermit
{2}{U} — Creature — Rat Rogue — 1/4 — common
Vigilance
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+0 and can't be blocked.

## Raucous Audience
{1}{G} — Creature — Human Citizen — 2/1 — common
{T}: Add {G}. If you control a creature with power 4 or greater, add {G}{G} instead.

## Alesha, Who Laughs at Fate
{1}{B}{R} — Legendary Creature — Human Warrior — 2/2 — rare
First strike
Whenever Alesha attacks, put a +1/+1 counter on it.
Raid — At the beginning of your end step, if you attacked this turn, return target creature card with mana value less than or equal to Alesha's power from your graveyard to the battlefield.

## Caravan Vigil
{G} — Sorcery — common
Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
Morbid — You may put that card onto the battlefield instead of putting it into your hand if a creature died this turn.

## Sapphire Dragon // Psionic Pulse
{5}{U}{U} // {2}{U} — Creature — Dragon // Instant — Adventure — 5/6 — uncommon
Flying
Whenever this creature attacks or blocks, scry 2. // Counter target noncreature spell. (Then exile this card. You may cast the creature later from exile.)

## Investigator's Journal
{2} — Artifact — Book Clue — rare
This artifact enters with a number of suspect counters on it equal to the greatest number of creatures a player controls.
{2}, {T}, Remove a suspect counter from this artifact: Draw a card.
{2}, Sacrifice this artifact: Draw a card.

## Relic Bind
{2}{U} — Enchantment — Aura — rare
Enchant artifact an opponent controls
Whenever enchanted artifact becomes tapped, choose one —
• This Aura deals 1 damage to target player or planeswalker.
• Target player gains 1 life.

## Auriok Survivors
{5}{W} — Creature — Human Soldier — 4/6 — uncommon
When this creature enters, you may return target Equipment card from your graveyard to the battlefield. If you do, you may attach it to this creature.

## Westfold Rider
{1}{W} — Creature — Human Knight — 3/1 — common
Sacrifice this creature: Destroy target artifact or enchantment. Activate only as a sorcery.

## Kosei, Penitent Warlord
{1}{G}{G} — Legendary Creature — Ogre Samurai — 0/5 — rare
As long as Kosei is enchanted, equipped, and has a counter on it, Kosei has "Whenever Kosei deals combat damage to an opponent, you draw that many cards and Kosei deals that much damage to each other opponent."

## Strax, Sontaran Nurse
{3}{R}{G} — Legendary Creature — Alien Cleric — 5/5 — rare
Vigilance, trample
Grenades! — {2}, {T}, Sacrifice an artifact: Choose a player at random. When you do, Strax fights another target creature that player controls.
Glory of Battle — Whenever Strax deals damage to a creature, put a +1/+1 counter on Strax.

## Return from Extinction
{1}{B} — Sorcery — common
Choose one —
• Return target creature card from your graveyard to your hand.
• Return two target creature cards that share a creature type from your graveyard to your hand.

## Kraven's Cats
{1}{G} — Creature — Cat Villain — 2/2 — common
{2}{G}: This creature gets +2/+2 until end of turn. Activate only once each turn.

## Hungering Puppetbeast
{3}{G}{G} — Artifact Creature — Beast Construct — 5/5 — rare
When this creature enters, create a Heartwood token. (It's a red and green artifact with "{T}: Add {R} or {G}.")
{1}, Sacrifice another artifact: Put a +1/+1 counter on this creature. It gains your choice of trample, hexproof, or haste until end of turn.

## Dragon Hunter
{W} — Creature — Human Warrior — 2/1 — uncommon
Protection from Dragons
This creature can block Dragons as though it had reach.

## Arachne, Psionic Weaver
{2}{W} — Legendary Creature — Spider Human Hero — 3/3 — rare
Web-slinging {W} (You may cast this spell for {W} if you also return a tapped creature you control to its owner's hand.)
As Arachne enters, look at an opponent's hand, then choose a card type other than creature.
Spells of the chosen type cost {1} more to cast.

## Flare of Malice
{2}{B}{B} — Instant — rare
You may sacrifice a nontoken black creature rather than pay this spell's mana cost.
Each opponent sacrifices a creature or planeswalker with the greatest mana value among creatures and planeswalkers they control.

## Radstorm
{3}{U} — Instant — rare
Storm (When you cast this spell, copy it for each spell cast before it this turn.)
Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Radiating Lightning
{3}{R} — Instant — common
Radiating Lightning deals 3 damage to target player and 1 damage to each creature that player controls.

## Aerial Guide
{2}{U} — Creature — Drake — 2/2 — common
Flying
Whenever this creature attacks, another target attacking creature gains flying until end of turn.

## Fry
{1}{R} — Instant — uncommon
This spell can't be countered.
Fry deals 5 damage to target creature or planeswalker that's white or blue.

## Gríma, Saruman's Footman
{2}{U}{B} — Legendary Creature — Human Advisor — 1/4 — rare
Gríma can't be blocked.
Whenever Gríma deals combat damage to a player, that player exiles cards from the top of their library until they exile an instant or sorcery card. You may cast that card without paying its mana cost. Then that player puts the exiled cards that weren't cast this way on the bottom of their library in a random order.

## Magma Opus
{6}{U}{R} — Instant — mythic
Magma Opus deals 4 damage divided as you choose among any number of targets. Tap two target permanents. Create a 4/4 blue and red Elemental creature token. Draw two cards.
{U/R}{U/R}, Discard this card: Create a Treasure token.

## Civic Stalwart
{3}{W} — Creature — Elephant Soldier — 3/3 — common
When this creature enters, creatures you control get +1/+1 until end of turn.

## Liquify
{2}{U} — Instant — common
Counter target spell with mana value 3 or less. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.

## Molting Skin
{2}{G} — Enchantment — uncommon
Return this enchantment to its owner's hand: Regenerate target creature.

## Smitten Swordmaster // Curry Favor
{1}{B} // {B} — Creature — Human Knight // Sorcery — Adventure — 2/1 — common
Lifelink // You gain X life and each opponent loses X life, where X is the number of Knights you control.

## Invasion of Moag // Bloomwielder Dryads
{2}{G}{W} — Battle — Siege // Creature — Dryad — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, put a +1/+1 counter on each creature you control. // Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
At the beginning of your end step, put a +1/+1 counter on target creature you control.

## Spire Winder
{3}{U} — Creature — Snake — 2/3 — common
Flying
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
This creature gets +1/+1 as long as you have the city's blessing.

## Kardur, Doomscourge
{2}{B}{R} — Legendary Creature — Demon Berserker — 4/3 — uncommon
When Kardur enters, until your next turn, creatures your opponents control attack each combat if able and attack a player other than you if able.
Whenever an attacking creature dies, each opponent loses 1 life and you gain 1 life.

## Spontaneous Combustion
{1}{B}{R} — Instant — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Spontaneous Combustion deals 3 damage to each creature.

## Stolen Goods
{3}{U} — Sorcery — rare
Target opponent exiles cards from the top of their library until they exile a nonland card. Until end of turn, you may cast that card without paying its mana cost.

## Aether Tide
{X}{U} — Sorcery — common
As an additional cost to cast this spell, discard X creature cards.
Return X target creatures to their owners' hands.

## Mistfire Weaver
{3}{U} — Creature — Djinn Wizard — 3/1 — uncommon
Flying
Morph {2}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, target creature you control gains hexproof until end of turn.

## Nahiri's Stoneblades
{1}{R} — Instant — common
Up to two target creatures each get +2/+0 until end of turn.

## Proud Pack-Rhino
{2}{W} — Creature — Rhino — 3/3 — uncommon
When this creature enters, choose one —
• Put a shield counter on target permanent. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)
• Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Bofur, Reliable Guardian // Concerted Care
{W} // {1}{W} — Legendary Creature — Dwarf Scout // Instant — Adventure — 1/1 — uncommon
Lifelink // Target artifact or creature you control gains hexproof and indestructible until end of turn. (Then exile this card. You may cast the creature later from exile.)

## Bloodfeather Phoenix
{1}{R} — Creature — Phoenix — 2/2 — rare
Flying
This creature can't block.
Whenever an instant or sorcery spell you control deals damage to an opponent or battle, you may pay {R}. If you do, return this card from your graveyard to the battlefield. It gains haste until end of turn.

## Intimidation Tactics
{B} — Sorcery — uncommon
Target opponent reveals their hand. You choose an artifact or creature card from it. Exile that card.
Cycling {3} ({3}, Discard this card: Draw a card.)

## Rainveil Rejuvenator
{3}{G} — Creature — Elephant Druid — 2/4 — uncommon
When this creature enters, you may mill three cards. (You may put the top three cards of your library into your graveyard.)
{T}: Add an amount of {G} equal to this creature's power.

## Riding Red Hare
{2}{W} — Sorcery — common
Target creature gets +3/+3 and gains horsemanship until end of turn. (It can't be blocked except by creatures with horsemanship.)

## Tyvar's Stand
{X}{G} — Instant — uncommon
Target creature you control gets +X/+X and gains hexproof and indestructible until end of turn. (It can't be the target of spells or abilities your opponents control. Damage and effects that say "destroy" don't destroy it.)

## Consulate Turret
{3} — Artifact — common
{T}: You get {E} (an energy counter).
{T}, Pay {E}{E}{E}: This artifact deals 2 damage to target player or planeswalker.

## Venomized Cat
{2}{B} — Creature — Symbiote Cat Villain — 2/3 — common
Deathtouch
When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)

## Obscura Charm
{W}{U}{B} — Instant — uncommon
Choose one —
• Return target multicolored permanent card with mana value 3 or less from your graveyard to the battlefield tapped.
• Counter target instant or sorcery spell.
• Destroy target creature or planeswalker with mana value 3 or less.

## Floating Shield
{2}{W} — Enchantment — Aura — common
Enchant creature
As this Aura enters, choose a color.
Enchanted creature has protection from the chosen color. This effect doesn't remove this Aura.
Sacrifice this Aura: Target creature gains protection from the chosen color until end of turn.

## Pyre Spawn
{4}{R}{R} — Creature — Elemental — 6/4 — common
When this creature dies, it deals 3 damage to any target.

## The Antiquities War
{3}{U} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Look at the top five cards of your library. You may reveal an artifact card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
III — Artifacts you control become artifact creatures with base power and toughness 5/5 until end of turn.

## Liquid Fire
{4}{R}{R} — Sorcery — uncommon
As an additional cost to cast this spell, choose a number between 0 and 5.
Liquid Fire deals X damage to target creature and 5 minus X damage to that creature's controller, where X is the chosen number.
