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

## Cinderhaze Wretch
{4}{B} — Creature — Elemental Shaman — 3/2 — common
{T}: Target player discards a card. Activate only during your turn.
Put a -1/-1 counter on this creature: Untap this creature.

## Renet, Temporal Apprentice
{3}{U}{U} — Legendary Creature — Human Wizard — 4/3 — rare
Flash
When Renet enters, return each other nonland permanent that entered this turn to its owner's hand.

## Kor Halberd
{W} — Artifact — Equipment — common
Equipped creature gets +1/+1 and has vigilance.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Auspicious Arrival
{1}{W} — Instant — common
Target creature gets +2/+2 until end of turn. Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Epic Downfall
{1}{B} — Sorcery — uncommon
Exile target creature with mana value 3 or greater.

## Unsparing Boltcaster
{2}{R} — Creature — Ogre Wizard — 3/3 — uncommon
When this creature enters, it deals 5 damage to target creature an opponent controls that was dealt damage this turn.

## Riddlekeeper
{2}{U} — Creature — Homunculus — 1/4 — rare
Whenever a creature attacks you or a planeswalker you control, that creature's controller mills two cards.

## Grappling Kraken
{4}{U}{U} — Creature — Kraken — 5/6 — uncommon
Landfall — Whenever a land you control enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Probe
{2}{U} — Sorcery — common
Kicker {1}{B} (You may pay an additional {1}{B} as you cast this spell.)
Draw three cards, then discard two cards. If this spell was kicked, target player discards two cards.

## Silumgar's Scorn
{U}{U} — Instant — uncommon
As an additional cost to cast this spell, you may reveal a Dragon card from your hand.
Counter target spell unless its controller pays {1}. If you revealed a Dragon card or controlled a Dragon as you cast this spell, counter that spell instead.

## Widow's Bite
{1}{B} — Instant — common
Teamwork 3 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 3 or more.)
Choose one. If this spell was cast using teamwork, choose both instead.
• Target creature gains deathtouch until end of turn.
• Target creature gets -2/-2 until end of turn.

## Master's Guide-Mural // Master's Manufactory
{3}{W}{U} — Artifact // Artifact — uncommon
When this artifact enters, create a 4/4 white and blue Golem artifact creature token.
Craft with artifact {4}{W}{W}{U} ({4}{W}{W}{U}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // {T}: Create a 4/4 white and blue Golem artifact creature token. Activate only if this artifact or another artifact entered the battlefield under your control this turn.

## Expose the Culprit
{1}{R} — Instant — uncommon
Choose one or both —
• Turn target face-down creature face up.
• Exile any number of face-up creatures you control with disguise in a face-down pile, shuffle that pile, then cloak them. (To cloak a card, put it onto the battlefield face down as a 2/2 creature with ward {2}. Turn it face up any time for its mana cost if it's a creature card.)

## Óin the Brave
{1}{R} — Legendary Creature — Dwarf Warrior — 1/3 — common
Storied (If you control three or more artifacts, legendaries, and/or Sagas, you have an enduring story for the rest of the game.)
As long as you have an enduring story, Óin gets +1/+0 and has haste.
{1}, {T}, Discard a card: Draw a card.

## Inspired Idea
{2}{U} — Sorcery — rare
Cleave {3}{U}{U} (You may cast this spell for its cleave cost. If you do, remove the words in square brackets.)
Draw three cards. [Your maximum hand size is reduced by three for the rest of the game.]

## Kragma Butcher
{2}{R} — Creature — Minotaur Warrior — 2/3 — common
Inspired — Whenever this creature becomes untapped, it gets +2/+0 until end of turn.

## Drake Hatchling
{2}{U} — Creature — Drake — 1/3 — common
Flying
{U}: This creature gets +1/+0 until end of turn. Activate only once each turn.

## Judge Magister Gabranth
{W}{B} — Legendary Creature — Human Advisor Knight — 2/2 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Whenever another creature or artifact you control dies, put a +1/+1 counter on Judge Magister Gabranth.

## Vicious Rivalry
{2}{B}{G} — Sorcery — rare
As an additional cost to cast this spell, pay X life.
Destroy all artifacts and creatures with mana value X or less.

## Cave Sense
{1}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1 and has mountainwalk. (It can't be blocked as long as defending player controls a Mountain.)

## Bant Sojourners
{1}{G}{W}{U} — Creature — Human Soldier — 2/4 — common
When you cycle this card and when this creature dies, you may create a 1/1 white Soldier creature token.
Cycling {2}{W} ({2}{W}, Discard this card: Draw a card.)

## Rite of Ruin
{5}{R}{R} — Sorcery — rare
Choose an order for artifacts, creatures, and lands. Each player sacrifices one permanent of their choice of the first type, sacrifices two of their choice of the second type, then sacrifices three of their choice of the third type.

## Lochmere Serpent
{4}{U}{B} — Creature — Serpent — 7/7 — rare
Flash
{U}, Sacrifice an Island: This creature can't be blocked this turn.
{B}, Sacrifice a Swamp: You gain 1 life and draw a card.
{U}{B}: Exile five target cards from an opponent's graveyard. Return this card from your graveyard to your hand. Activate only as a sorcery.

## The Book of Vile Darkness
{B}{B}{B} — Legendary Artifact — Book — mythic
At the beginning of your end step, if you lost 2 or more life this turn, create a 2/2 black Zombie creature token.
{T}, Exile The Book of Vile Darkness and artifacts you control named Eye of Vecna and Hand of Vecna: Create Vecna, a legendary 8/8 black Zombie God creature token with indestructible and all triggered abilities of the exiled cards.

## Scroll Thief
{2}{U} — Creature — Merfolk Rogue — 1/3 — common
Whenever this creature deals combat damage to a player, draw a card.

## Consuming Ferocity
{1}{R} — Enchantment — Aura — uncommon
Enchant non-Wall creature
Enchanted creature gets +1/+0.
At the beginning of your upkeep, put a +1/+0 counter on enchanted creature. If that creature has three or more +1/+0 counters on it, it deals damage equal to its power to its controller, then destroy that creature and it can't be regenerated.

## Dramatic Accusation
{2}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.
{U}{U}: Shuffle enchanted creature into its owner's library.

## Stymied Hopes
{1}{U} — Instant — common
Counter target spell unless its controller pays {1}. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Basking Broodscale
{1}{G} — Creature — Eldrazi Lizard — 2/2 — common
Devoid (This card has no color.)
{1}{G}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
Whenever one or more +1/+1 counters are put on this creature, you may create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

## Farfinder
{3} — Creature — Fox — 1/1 — common
Vigilance
When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

## Hawkeye, Bowslinger
{2}{W} — Legendary Creature — Human Archer Hero — 3/3 — rare
Reach, vigilance
Whenever you cast a spell that targets a creature, put a +1/+1 counter on Hawkeye. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Anvil of Bogardan
{2} — Artifact — rare
Players have no maximum hand size.
At the beginning of each player's draw step, that player draws an additional card, then discards a card.

## Disciple of Tevesh Szat
{2}{B}{B} — Creature — Human Cleric — 3/1 — common
{T}: Target creature gets -1/-1 until end of turn.
{4}{B}{B}, {T}, Sacrifice this creature: Target creature gets -6/-6 until end of turn.

## Thalia, the Survivor
{3}{W} — Legendary Creature — Human Soldier — 3/4 — uncommon
Lifelink
Noncreature spells your opponents cast cost {1} more to cast.

## Kaito, Bane of Nightmares
{2}{U}{B} — Legendary Planeswalker — Kaito — mythic
Ninjutsu {1}{U}{B} ({1}{U}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
During your turn, as long as Kaito has one or more loyalty counters on him, he's a 3/4 Ninja creature and has hexproof.
+1: You get an emblem with "Ninjas you control get +1/+1."
0: Surveil 2. Then draw a card for each opponent who lost life this turn.
−2: Tap target creature. Put two stun counters on it.

## Despoil
{3}{B} — Sorcery — common
Destroy target land. Its controller loses 2 life.

## Hold for Questioning
{3}{U} — Enchantment — Aura — uncommon
Enchant creature or planeswalker
When this Aura enters, tap enchanted permanent and investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Enchanted permanent doesn't untap during its controller's untap step and its activated abilities can't be activated.

## Tempted by the Oriq
{1}{U}{U}{U} — Sorcery — rare
For each opponent, gain control of up to one target creature or planeswalker that player controls with mana value 3 or less.

## Rappelling Scouts
{2}{W}{W} — Creature — Human Rebel Scout — 1/4 — rare
Flying
{2}{W}: This creature gains protection from the color of your choice until end of turn.

## Charmed Pendant
{4} — Artifact — rare
{T}, Mill a card: For each colored mana symbol in the milled card's mana cost, add one mana of that color. (Activate only as an instant. For example, if the card's mana cost is {3}{U}{U}{B}, you add {U}{U}{B}.)

## Leeching Licid
{1}{B} — Creature — Licid — 1/1 — uncommon
{B}, {T}: This creature loses this ability and becomes an Aura enchantment with enchant creature. Attach it to target creature. You may pay {B} to end this effect.
At the beginning of the upkeep of enchanted creature's controller, this creature deals 1 damage to that player.

## Nimble Innovator
{3}{U} — Creature — Vedalken Artificer — 2/2 — common
When this creature enters, draw a card.

## Hundred-Talon Strike
{W} — Instant — Arcane — common
Target creature gets +1/+0 and gains first strike until end of turn.
Splice onto Arcane—Tap an untapped white creature you control. (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Darigaaz, the Igniter
{3}{B}{R}{G} — Legendary Creature — Dragon — 6/6 — rare
Flying
Whenever Darigaaz deals combat damage to a player, you may pay {2}{R}. If you do, choose a color, then that player reveals their hand and Darigaaz deals damage to the player equal to the number of cards of that color revealed this way.

## Deathmark Prelate
{3}{B} — Creature — Human Cleric — 2/3 — uncommon
{2}{B}, {T}, Sacrifice a Zombie: Destroy target non-Zombie creature. It can't be regenerated. Activate only as a sorcery.

## Bloodsoaked Altar
{4}{B}{B} — Artifact — uncommon
{T}, Pay 2 life, Discard a card, Sacrifice a creature: Create a 5/5 black Demon creature token with flying. Activate only as a sorcery.

## Evershrike
{3}{W/B}{W/B} — Creature — Elemental Spirit — 2/2 — rare
Flying
This creature gets +2/+2 for each Aura attached to it.
{X}{W/B}{W/B}: Return this card from your graveyard to the battlefield. You may put an Aura card with mana value X or less from your hand onto the battlefield attached to it. If you don't, exile this creature.

## Game Plan
{5}{U} — Sorcery — rare
Assist (Another player can pay up to {5} of this spell's cost.)
Each player shuffles their hand and graveyard into their library, then draws seven cards. Exile Game Plan.

## Shieldmage Advocate
{2}{W} — Creature — Human Cleric — 1/3 — common
{T}: Return target card from an opponent's graveyard to their hand. Prevent all damage that would be dealt to any target this turn by a source of your choice.

## Sylvan Offering
{X}{G} — Sorcery — rare
Choose an opponent. You and that player each create an X/X green Treefolk creature token.
Choose an opponent. You and that player each create X 1/1 green Elf Warrior creature tokens.

## Zephyr Scribe
{2}{U} — Creature — Human Monk — 2/1 — common
{U}, {T}: Draw a card, then discard a card.
Whenever you cast a noncreature spell, untap this creature.

## Wild Evocation
{5}{R} — Enchantment — rare
At the beginning of each player's upkeep, that player reveals a card at random from their hand. If it's a land card, the player puts it onto the battlefield. Otherwise, the player casts it without paying its mana cost if able.

## Giant Caterpillar
{3}{G} — Creature — Insect — 3/3 — common
{G}, Sacrifice this creature: Create a 1/1 green Insect creature token with flying named Butterfly at the beginning of the next end step.

## Saurian Explorer
{3}{G} — Creature — Dinosaur Scout — 4/3 — common
Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.
{6}: Create a tapped Planet land token named New Planet with "{T}: Add one mana of any color." Activate only as a sorcery.

## Team Avatar
{2}{W} — Enchantment — uncommon
Whenever a creature you control attacks alone, it gets +X/+X until end of turn, where X is the number of creatures you control.
{2}{W}, Discard this card: It deals damage equal to the number of creatures you control to target creature.

## Moorland Drifter
{1}{W} — Creature — Spirit — 2/2 — common
Delirium — This creature has flying as long as there are four or more card types among cards in your graveyard.

## Firemind Vessel
{4} — Artifact — common
This artifact enters tapped.
{T}: Add two mana of different colors.

## Goblin Spymaster
{2}{R} — Creature — Goblin Rogue — 2/1 — rare
First strike
At the beginning of each opponent's end step, that player creates a 1/1 red Goblin creature token with "Creatures you control attack each combat if able."

## Plasma Caster
{1}{R} — Artifact — Equipment — rare
Equipped creature gets +1/+1.
Whenever equipped creature attacks, you get {E}{E} (two energy counters).
Pay {E}{E}: Choose target creature that's blocking equipped creature. Flip a coin. If you win the flip, exile the chosen creature. Otherwise, this Equipment deals 1 damage to it.
Equip {2}

## Dreadhorde Twins
{3}{R} — Creature — Zombie Jackal Warrior — 2/2 — uncommon
When this creature enters, amass Zombies 2. (Put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)
Zombie tokens you control have trample.

## Reverent Hunter
{2}{G} — Creature — Human Archer — 1/1 — rare
When this creature enters, put a number of +1/+1 counters on it equal to your devotion to green. (Each {G} in the mana costs of permanents you control counts toward your devotion to green.)

## Eureka Moment
{2}{G}{U} — Instant — common
Draw two cards. You may put a land card from your hand onto the battlefield.

## Fractal Harness
{X}{2}{G} — Artifact — Equipment — rare
When this Equipment enters, create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it and attach this Equipment to it.
Whenever equipped creature attacks, double the number of +1/+1 counters on it.
Equip {2}

## Howling Giant
{5}{G}{G} — Creature — Giant Druid — 5/5 — uncommon
Reach (This creature can block creatures with flying.)
When this creature enters, create two 2/2 green Wolf creature tokens.

## Vigean Intuition
{3}{G}{U} — Instant — uncommon
Choose a card type, then reveal the top four cards of your library. Put all cards of the chosen type revealed this way into your hand and the rest into your graveyard. (Artifact, battle, creature, enchantment, instant, kindred, land, planeswalker, and sorcery are card types.)

## Fendeep Summoner
{4}{B} — Creature — Treefolk Shaman — 3/5 — rare
{T}: Up to two target Swamps each become 3/5 Treefolk Warrior creatures in addition to their other types until end of turn.

## Quintessential Katana
{W} — Artifact — Equipment — uncommon
Equipped creature gets +1/+1 and has "Whenever this creature deals combat damage, untap it and you gain 2 life."
Whenever a Ninja you control enters, you may attach this Equipment to it.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Curator of Mysteries
{2}{U}{U} — Creature — Sphinx — 4/4 — rare
Flying
Whenever you cycle or discard another card, scry 1.
Cycling {U} ({U}, Discard this card: Draw a card.)

## Dune Diviner
{2}{G} — Creature — Snake Cleric — 2/3 — uncommon
{1}, Tap an untapped Desert you control: You gain 1 life.

## Talisman of Progress
{2} — Artifact — uncommon
{T}: Add {C}.
{T}: Add {W} or {U}. This artifact deals 1 damage to you.

## Battlefield Medic
{1}{W} — Creature — Human Cleric — 1/1 — common
{T}: Prevent the next X damage that would be dealt to target creature this turn, where X is the number of Clerics on the battlefield.

## Demonlord Belzenlok
{4}{B}{B} — Legendary Creature — Elder Demon — 6/6 — rare
Flying, trample
When Demonlord Belzenlok enters, exile cards from the top of your library until you exile a nonland card, then put that card into your hand. If the card's mana value is 4 or greater, repeat this process. Demonlord Belzenlok deals 1 damage to you for each card put into your hand this way.

## Blood Oath
{3}{R} — Instant — rare
Choose a card type. Target opponent reveals their hand. Blood Oath deals 3 damage to that player for each card of the chosen type revealed this way. (Artifact, battle, creature, enchantment, instant, kindred, land, planeswalker, and sorcery are card types.)

## Intangible Vibes
{1}{W} — Enchantment — rare
All creatures are tokens. (They're considered tokens for spells and abilities. After a creature leaves the battlefield, it ceases to exist.)

## Disciple of Freyalise // Garden of Freyalise
{3}{G}{G}{G} — Creature — Elf Druid // Land — 3/3 — uncommon
When this creature enters, you may sacrifice another creature. If you do, you gain X life and draw X cards, where X is that creature's power. // As this land enters, you may pay 3 life. If you don't, it enters tapped.
{T}: Add {G}.

## Aether Membrane
{1}{R}{R} — Creature — Wall — 0/5 — uncommon
Defender; reach (This creature can block creatures with flying.)
Whenever this creature blocks a creature, return that creature to its owner's hand at end of combat.

## Foe-Razer Regent
{5}{G}{G} — Creature — Dragon — 4/5 — rare
Flying
When this creature enters, you may have it fight target creature you don't control.
Whenever a creature you control fights, put two +1/+1 counters on it at the beginning of the next end step.

## Leyline of Lightning
{2}{R}{R} — Enchantment — rare
If this card is in your opening hand, you may begin the game with it on the battlefield.
Whenever you cast a spell, you may pay {1}. If you do, this enchantment deals 1 damage to target player or planeswalker.

## Cruel Edict
{1}{B} — Sorcery — uncommon
Target opponent sacrifices a creature of their choice.

## Excavation Mole
{2}{G} — Creature — Mole — 3/3 — common
Trample
When this creature enters, mill three cards.

## Mandibular Kite
{W} — Artifact — Equipment — common
Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
Equipped creature gets +1/+1 and has flying.
Equip {3}{W}

## Myr Scrapling
{1} — Artifact Creature — Myr — 1/1 — common
Sacrifice this creature: Put a +1/+1 counter on target creature.

## Niblis of Frost
{2}{U}{U} — Creature — Spirit — 3/3 — rare
Flying
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever you cast an instant or sorcery spell, tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.

## Clifftop Lookout
{2}{G} — Creature — Frog Scout — 1/2 — uncommon
Reach
When this creature enters, reveal cards from the top of your library until you reveal a land card. Put that card onto the battlefield tapped and the rest on the bottom of your library in a random order.

## Forgeborn Oreads
{2}{R}{R} — Enchantment Creature — Nymph — 4/2 — uncommon
Constellation — Whenever this creature or another enchantment you control enters, this creature deals 1 damage to any target.

## Stuffed Bear
{2} — Artifact — common
{2}: This artifact becomes a 4/4 green Bear artifact creature until end of turn.

## Fyndhorn Brownie
{2}{G} — Creature — Ouphe — 1/1 — common
{2}{G}, {T}: Untap target creature.

## Fear of Isolation
{1}{U} — Enchantment Creature — Nightmare — 2/3 — uncommon
As an additional cost to cast this spell, return a permanent you control to its owner's hand.
Flying

## Gather the Townsfolk
{1}{W} — Sorcery — common
Create two 1/1 white Human creature tokens.
Fateful hour — If you have 5 or less life, create five of those tokens instead.

## Accomplished Alchemist
{3}{G} — Creature — Elf Druid — 2/5 — rare
{T}: Add one mana of any color.
{T}: Add X mana of any one color, where X is the amount of life you gained this turn.

## Naya Sojourners
{2}{R}{G}{W} — Creature — Elf Shaman — 5/3 — common
When you cycle this card and when this creature dies, you may put a +1/+1 counter on target creature.
Cycling {2}{G} ({2}{G}, Discard this card: Draw a card.)

## Mastermind's Acquisition
{2}{B}{B} — Sorcery — rare
Choose one —
• Search your library for a card, put it into your hand, then shuffle.
• Put a card you own from outside the game into your hand.

## Havengul Runebinder
{2}{U}{U} — Creature — Human Wizard — 2/2 — rare
{2}{U}, {T}, Exile a creature card from your graveyard: Create a 2/2 black Zombie creature token, then put a +1/+1 counter on each Zombie creature you control.

## Skateboard
{1} — Artifact — Equipment — uncommon
When this Equipment enters, tap target permanent.
Equipped creature gets +1/+0 and has haste.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Heaven // Earth
{X}{G} // {X}{R}{R} — Instant // Sorcery — rare
Heaven deals X damage to each creature with flying. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Earth deals X damage to each creature without flying.

## Nihil Spellbomb
{1} — Artifact — common
{T}, Sacrifice this artifact: Exile target player's graveyard.
When this artifact is put into a graveyard from the battlefield, you may pay {B}. If you do, draw a card.

## Liliana's Devotee
{2}{B} — Creature — Human Warlock — 2/3 — uncommon
Zombies you control get +1/+0.
At the beginning of your end step, if a creature died this turn, you may pay {1}{B}. If you do, create a 2/2 black Zombie creature token.

## Barrel Down Sokenzan
{2}{R} — Instant — Arcane — common
Sweep — Return any number of Mountains you control to their owner's hand. Barrel Down Sokenzan deals damage to target creature equal to twice the number of Mountains returned this way.

## Seasoned Tactician
{2}{W} — Creature — Human Advisor — 1/3 — uncommon
{3}, Exile the top four cards of your library: The next time a source of your choice would deal damage to you this turn, prevent that damage.

## Peema Aether-Seer
{3}{G} — Creature — Elf Druid — 3/2 — uncommon
When this creature enters, you get an amount of {E} (energy counters) equal to the greatest power among creatures you control.
Pay {E}{E}{E}: Target creature blocks this turn if able.

## Prowler, Misguided Mentor
{2}{G} — Legendary Creature — Human Rogue Villain — 3/3 — uncommon
Prowler can't be blocked by creatures with power 2 or less.
Whenever Prowler deals combat damage to a player, put a +1/+1 counter on another target creature you control.

## Empyrial Plate
{2} — Artifact — Equipment — rare
Equipped creature gets +1/+1 for each card in your hand.
Equip {2}

## Infestation Sage
{B} — Creature — Elf Warlock — 1/1 — common
When this creature dies, create a 1/1 black and green Insect creature token with flying.

## Call Damage Control
{1}{G} — Sorcery — common
Choose up to two. Return those cards from your graveyard to your hand.
• Target artifact card.
• Target creature card.
• Target enchantment card.
• Target land card.

## Hunting Pack
{5}{G}{G} — Instant — uncommon
Create a 4/4 green Beast creature token.
Storm (When you cast this spell, copy it for each spell cast before it this turn.)

## Essence Anchor
{2}{U} — Artifact — uncommon
At the beginning of your upkeep, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
{T}: Create a 2/2 black Zombie Druid creature token. Activate only during your turn and only if a card left your graveyard this turn.

## Witness Protection
{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature loses all abilities and is a green and white Citizen creature with base power and toughness 1/1 named Legitimate Businessperson. (It loses all other colors, card types, creature types, and names.)

## Into the North
{1}{G} — Sorcery — common
Search your library for a snow land card, put it onto the battlefield tapped, then shuffle.

## Decode Transmissions
{2}{B} — Sorcery — common
You draw two cards and lose 2 life.
Void — If a nonland permanent left the battlefield this turn or a spell was warped this turn, instead you draw two cards and each opponent loses 2 life.

## Stormtide Leviathan
{5}{U}{U}{U} — Creature — Leviathan — 8/8 — rare
Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
All lands are Islands in addition to their other types.
Creatures without flying or islandwalk can't attack.

## Volcanic Torrent
{4}{R} — Sorcery — uncommon
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
Volcanic Torrent deals X damage to each creature and planeswalker your opponents control, where X is the number of spells you've cast this turn.

## Trap Digger
{3}{W} — Creature — Human Soldier — 1/3 — rare
{2}{W}, {T}: Put a trap counter on target land you control.
Sacrifice a land with a trap counter on it: This creature deals 3 damage to target attacking creature without flying.

## Dark Salvation
{X}{X}{B} — Sorcery — rare
Target player creates X 2/2 black Zombie creature tokens, then up to one target creature gets -1/-1 until end of turn for each Zombie that player controls.

## Divebomber Griffin
{3}{W}{W} — Creature — Griffin — 3/2 — uncommon
Flying
{T}, Sacrifice this creature: It deals 3 damage to target attacking or blocking creature.

## War-Name Aspirant
{1}{R} — Creature — Human Warrior — 2/1 — uncommon
Raid — This creature enters with a +1/+1 counter on it if you attacked this turn.
This creature can't be blocked by creatures with power 1 or less.

## Last Breath
{1}{W} — Instant — common
Exile target creature with power 2 or less. Its controller gains 4 life.

## Crop Rotation
{G} — Instant — uncommon
As an additional cost to cast this spell, sacrifice a land.
Search your library for a land card, put that card onto the battlefield, then shuffle.

## Dauntless Bodyguard
{W} — Creature — Human Knight — 2/1 — uncommon
As this creature enters, choose another creature you control.
Sacrifice this creature: The chosen creature gains indestructible until end of turn.

## Magnificent End
{4}{W} — Instant — common
This spell costs {3} less to cast if it targets a tapped creature.
Magnificent End deals 5 damage to target creature.

## Ribskiff
{4} — Artifact — Vehicle — 4/4 — uncommon
Toxic 2 (Players dealt combat damage by this creature also get two poison counters.)
When this Vehicle enters, draw a card.
Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

## Super Speed
{R} — Enchantment — Aura — common
Flash
Enchant creature
When this Aura enters, enchanted creature gains first strike until end of turn.
Enchanted creature gets +1/+0 and has haste.

## Vito, Fanatic of Aclazotz
{2}{W}{B} — Legendary Creature — Vampire Demon — 4/4 — mythic
Flying
Whenever you sacrifice another permanent, you gain 2 life if this is the first time this ability has resolved this turn. If it's the second time, each opponent loses 2 life. If it's the third time, create a 4/3 white and black Vampire Demon creature token with flying.

## Enduring Courage
{2}{R}{R} — Enchantment Creature — Dog Glimmer — 3/3 — rare
Whenever another creature you control enters, it gets +2/+0 and gains haste until end of turn.
When Enduring Courage dies, if it was a creature, return it to the battlefield under its owner's control. It's an enchantment. (It's not a creature.)

## Theorix Metamage // Omit Variables
{2}{U/B} // {U/B} — Creature — Shade Wizard // Sorcery — 2/3 — common
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
Threshold — This creature gets +1/+0 and has flying as long as there are seven or more cards in your graveyard. // Mill three cards. (Put the top three cards of your library into your graveyard.)

## Goramou the Coral-Taken
{1}{R}{G} — Legendary Creature — Shark — 3/4 — rare
When Goramou enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
Whenever you discard one or more land cards, you may exile one of them from your graveyard. If you do, put that card onto the battlefield tapped at the beginning of the next end step.

## Lumengrid Augur
{3}{U} — Creature — Vedalken Wizard — 2/2 — rare
{1}, {T}: Target player draws a card, then discards a card. If that player discards an artifact card this way, untap this creature.

## Professor Zei, Anthropologist
{U/R}{U/R} — Legendary Creature — Human Advisor Ally — 0/3 — uncommon
{T}, Discard a card: Draw a card.
{1}, {T}, Sacrifice Professor Zei: Return target instant or sorcery card from your graveyard to your hand. Activate only during your turn.

## Horned Loch-Whale // Lagoon Breach
{4}{U}{U} // {1}{U} — Creature — Whale // Instant — Adventure — 6/6 — rare
Flash
Ward {2}
This creature enters tapped unless it's your turn. // The owner of target attacking creature you don't control puts it on their choice of the top or bottom of their library.

## Reiver Demon
{4}{B}{B}{B}{B} — Creature — Demon — 6/6 — rare
Flying
When this creature enters, if you cast it from your hand, destroy all nonartifact, nonblack creatures. They can't be regenerated.

## Cosmic Crucible
{4}{G}{U} — Enchantment — rare
At the beginning of your first main phase, add four mana in any combination of colors.
Whenever you cast a noncreature spell, you may copy it. You may choose new targets for the copy. Do this only once each turn. (A copy of a permanent spell becomes a token.)

## Shoal Kraken
{4}{U} — Creature — Kraken — 3/5 — uncommon
Constellation — Whenever an enchantment you control enters, you may draw a card. If you do, discard a card.

## Titans' Nest
{1}{B}{G}{U} — Enchantment — rare
At the beginning of your upkeep, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)
Exile a card from your graveyard: Add {C}. Spend this mana only to cast a spell that's one or more colors without {X} in its mana cost.

## Brigid, Clachan's Heart // Brigid, Doun's Mind
{2}{W} — Legendary Creature — Kithkin Warrior // Legendary Creature — Kithkin Soldier — 3/2 — rare
Whenever this creature enters or transforms into Brigid, Clachan's Heart, create a 1/1 green and white Kithkin creature token.
At the beginning of your first main phase, you may pay {G}. If you do, transform Brigid. // {T}: Add X {G} or X {W}, where X is the number of other creatures you control.
At the beginning of your first main phase, you may pay {W}. If you do, transform Brigid.

## Calamitous Cave-In
{3}{R} — Sorcery — uncommon
Calamitous Cave-In deals X damage to each creature and each planeswalker, where X is the number of Caves you control plus the number of Cave cards in your graveyard.

## Cantankerous Captain
{2}{R} — Creature — Tellarite Officer — 2/3 — common
At the beginning of combat on your turn, target creature you control gets +1/+0 until end of turn. Then that creature gains menace until end of turn if creatures you control have total power 8 or greater. (It can't be blocked except by two or more creatures.)

## Alarum
{1}{W} — Instant — common
Untap target nonattacking creature. It gets +1/+3 until end of turn.

## Tribute to the Wild
{1}{G} — Instant — uncommon
Each opponent sacrifices an artifact or enchantment of their choice.

## Spawnbroker
{2}{U} — Creature — Human Wizard — 1/1 — rare
When this creature enters, you may exchange control of target creature you control and target creature with power less than or equal to that creature's power an opponent controls.

## Clay Champion
{X}{4} — Artifact Creature — Construct — 2/2 — mythic
This creature enters with three +1/+1 counters on it for each {G}{G} spent to cast it.
When this creature enters, choose up to two other target creatures you control. For each {W}{W} spent to cast this creature, put a +1/+1 counter on each of them.

## Murk Strider
{3}{U} — Creature — Eldrazi Processor — 3/2 — common
Devoid (This card has no color.)
When this creature enters, you may put a card an opponent owns from exile into that player's graveyard. If you do, return target creature to its owner's hand.

## Gabriel Lorca, Mirror Menace
{4}{B} — Legendary Creature — Human Rogue Officer — 5/4 — uncommon
Menace
Whenever you face a dilemma, you may pay {B}. If you do, return this card from your graveyard to your hand. (You face a dilemma as you choose one or more modes for a spell or ability.)

## Grave Pact
{1}{B}{B}{B} — Enchantment — mythic
Whenever a creature you control dies, each other player sacrifices a creature of their choice.

## Balthor the Defiled
{2}{B}{B} — Legendary Creature — Zombie Dwarf — 2/2 — rare
Minion creatures get +1/+1.
{B}{B}{B}, Exile Balthor: Each player returns all black and all red creature cards from their graveyard to the battlefield.

## Flayer of Loyalties
{8}{C}{C} — Creature — Eldrazi — 10/10 — rare
When you cast this spell, gain control of target creature until end of turn. Untap that creature. Until end of turn, it has base power and toughness 10/10 and gains trample, annihilator 2, and haste.
Annihilator 2 (Whenever this creature attacks, defending player sacrifices two permanents of their choice.)
Trample

## Biorganic Carapace
{2}{W}{U} — Artifact — Equipment — rare
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +2/+2 and has "Whenever this creature deals combat damage to a player, draw a card for each modified creature you control." (Equipment, Auras you control, and counters are modifications.)
Equip {2}

## Cunning Strike
{3}{U}{R} — Instant — common
Cunning Strike deals 2 damage to target creature and 2 damage to target player or planeswalker.
Draw a card.

## Baffling End
{1}{W} — Enchantment — uncommon
When this enchantment enters, exile target creature an opponent controls with mana value 3 or less.
When this enchantment leaves the battlefield, target opponent creates a 3/3 green Dinosaur creature token with trample.

## Fang, Fearless l'Cie
{2}{B} — Legendary Creature — Human Warrior — 2/3 — uncommon
Whenever one or more cards leave your graveyard, you draw a card and you lose 1 life. This ability triggers only once each turn.
(Melds with Vanille, Cheerful l'Cie.)

## Sphinx of Clear Skies
{3}{U}{U} — Creature — Sphinx — 5/5 — mythic
Flying, ward {2}
Domain — Whenever this creature deals combat damage to a player, reveal the top X cards of your library, where X is the number of basic land types among lands you control. An opponent separates those cards into two piles. Put one pile into your hand and the other into your graveyard. (Piles can be empty.)

## Flanking Troops
{2}{W}{W} — Creature — Human Soldier — 2/2 — uncommon
Whenever this creature attacks, you may tap target creature.

## Herigast, Erupting Nullkite
{9} — Legendary Creature — Eldrazi Dragon — 6/6 — mythic
Emerge {6}{R}{R} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When you cast this spell, you may exile your hand. If you do, draw three cards.
Flying
Each creature spell you cast has emerge. The emerge cost is equal to its mana cost.

## Gregor, Shrewd Magistrate
{1}{W}{U} — Legendary Creature — Human Advisor — 1/3 — mythic
Skulk (This creature can't be blocked by creatures with greater power.)
Whenever Gregor, Shrewd Magistrate deals combat damage to a player, draw cards equal to its power.

## Postmortem Professor
{1}{B} — Creature — Zombie Warlock — 2/2 — rare
This creature can't block.
Whenever this creature attacks, each opponent loses 1 life and you gain 1 life.
{1}{B}, Exile an instant or sorcery card from your graveyard: Return this card from your graveyard to the battlefield.

## Vnwxt, Verbose Host
{1}{U} — Legendary Creature — Homunculus — 0/4 — rare
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
You have no maximum hand size.
Max speed — If you would draw a card, draw two cards instead.

## Irencrag Feat
{1}{R}{R}{R} — Sorcery — rare
Add seven {R}. You can cast only one more spell this turn.

## Time of Need
{1}{G} — Sorcery — uncommon
Search your library for a legendary creature card, reveal it, put it into your hand, then shuffle.

## Thrashing Frontliner
{1}{R} — Creature — Phyrexian Lizard — 2/2 — common
Trample
Whenever this creature attacks a battle, it gets +1/+1 until end of turn.

## Invigorating Surge
{2}{G} — Instant — uncommon
Put a +1/+1 counter on target creature you control, then double the number of +1/+1 counters on that creature.

## Sakiko, Mother of Summer
{4}{G}{G} — Legendary Creature — Snake Shaman — 3/3 — rare
Whenever a creature you control deals combat damage to a player, add that much {G}. Until end of turn, you don't lose this mana as steps and phases end.

## Kry Shield
{2} — Artifact — uncommon
{2}, {T}: Prevent all damage that would be dealt this turn by target creature you control. That creature gets +0/+X until end of turn, where X is its mana value.

## Brimstone Volley
{2}{R} — Instant — uncommon
Brimstone Volley deals 3 damage to any target.
Morbid — Brimstone Volley deals 5 damage instead if a creature died this turn.

## Velomachus Lorehold
{5}{R}{W} — Legendary Creature — Elder Dragon — 5/5 — mythic
Flying, vigilance, haste
Whenever Velomachus Lorehold attacks, look at the top seven cards of your library. You may cast an instant or sorcery spell with mana value less than or equal to Velomachus Lorehold's power from among them without paying its mana cost. Put the rest on the bottom of your library in a random order.

## Asgardian Inspiration
{R} — Sorcery — uncommon
Exile the top card of your library. You may play it this turn.
Whenever a source you control deals noncombat damage to an opponent, you may pay {2}. If you do, return this card from your graveyard to your hand.

## Headless Skaab
{2}{U} — Creature — Zombie Warrior — 3/6 — common
As an additional cost to cast this spell, exile a creature card from your graveyard.
This creature enters tapped.

## Holo-Engineer
{2}{G}{G} — Creature — Human Artificer — 3/3 — rare
When this creature enters, create a 3/3 colorless Illusion artifact creature token.
If one or more tokens would be created under your control, that many 3/3 colorless Illusion artifact creature tokens are created instead.

## Drana's Silencer
{5}{B} — Creature — Vampire Rogue — 3/2 — common
When this creature enters, target creature an opponent controls gets -X/-X until end of turn, where X is the number of creatures in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

## Rakish Crew
{2}{B} — Enchantment — uncommon
When this enchantment enters, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."
Whenever an outlaw you control dies, each opponent loses 1 life and you gain 1 life. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)

## Towering Gibbon
{3}{G} — Creature — Ape — */4 — uncommon
Reach
Towering Gibbon's power is equal to the greatest mana value among creatures you control.

## Lie in Wait
{B}{G}{U} — Sorcery — uncommon
Return target creature card from your graveyard to your hand. Lie in Wait deals damage equal to that card's power to target creature.

## Emry, Lurker of the Loch
{2}{U} — Legendary Creature — Merfolk Wizard — 1/2 — rare
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
When Emry enters, mill four cards.
{T}: Choose target artifact card in your graveyard. You may cast that card this turn. (You still pay its costs. Timing rules still apply.)

## Adventurous Eater // Have a Bite
{2}{B} // {B} — Creature — Human Warlock // Sorcery — 3/2 — common
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Put a +1/+1 counter on target creature. You gain 1 life.

## Blood Tithe
{3}{B} — Sorcery — common
Each opponent loses 3 life. You gain life equal to the life lost this way.

## Emmara Tandris
{5}{G}{W} — Legendary Creature — Elf Shaman — 5/7 — rare
Prevent all damage that would be dealt to creature tokens you control.

## Dark-Dweller Oracle
{1}{R} — Creature — Goblin Shaman — 2/2 — common
{1}, Sacrifice a creature: Exile the top card of your library. You may play that card this turn. (You still pay its costs. You can play a land this way only if you have an available land play remaining.)

## Aura Blast
{1}{W} — Instant — common
Destroy target enchantment.
Draw a card.

## Raph & Mikey, Troublemakers
{5}{R/G}{R/G} — Legendary Creature — Mutant Ninja Turtle — 7/7 — rare
Trample, haste
Whenever Raph & Mikey attack, reveal cards from the top of your library until you reveal a creature card. Put that card onto the battlefield tapped and attacking and the rest on the bottom of your library in a random order.

## Fury Sliver
{5}{R} — Creature — Sliver — 3/3 — uncommon
All Sliver creatures have double strike.

## Walker of the Grove
{6}{G}{G} — Creature — Elemental — 7/7 — common
When this creature leaves the battlefield, create a 4/4 green Elemental creature token.
Evoke {4}{G} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Nightfire Giant
{4}{B} — Creature — Zombie Giant — 4/3 — uncommon
This creature gets +1/+1 as long as you control a Mountain.
{4}{R}: This creature deals 2 damage to any target.

## Drumbellower
{2}{W} — Creature — Spirit — 2/1 — rare
Flying
Untap all creatures you control during each other player's untap step.

## Nantuko Elder
{2}{G} — Creature — Insect Druid — 1/2 — uncommon
{T}: Add {C}{G}.

## Oxidize
{G} — Instant — uncommon
Destroy target artifact. It can't be regenerated.

## Man-o'-War
{2}{U} — Creature — Jellyfish — 2/2 — common
When this creature enters, return target creature to its owner's hand.

## Phyrexian Ingester
{6}{U} — Creature — Phyrexian Beast — 3/3 — uncommon
Imprint — When this creature enters, you may exile target nontoken creature.
This creature gets +X/+Y, where X is the exiled creature card's power and Y is its toughness.

## Succumb to Temptation
{1}{B}{B} — Instant — common
You draw two cards and you lose 2 life.

## Torment of Venom
{2}{B}{B} — Instant — common
Put three -1/-1 counters on target creature. Its controller loses 3 life unless they sacrifice another nonland permanent of their choice or discard a card.

## Aphetto Alchemist
{1}{U} — Creature — Human Wizard — 1/2 — uncommon
{T}: Untap target artifact or creature.
Morph {U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Rite of Flame
{R} — Sorcery — common
Add {R}{R}, then add {R} for each card named Rite of Flame in each graveyard.

## Lose Hope
{B} — Instant — common
Target creature gets -1/-1 until end of turn. Scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Bruna, Light of Alabaster
{3}{W}{W}{U} — Legendary Creature — Angel — 5/5 — mythic
Flying, vigilance
Whenever Bruna attacks or blocks, you may attach to it any number of Auras on the battlefield and you may put onto the battlefield attached to it any number of Aura cards that could enchant it from your graveyard and/or hand.

## Dominating Licid
{1}{U}{U} — Creature — Licid — 1/1 — rare
{1}{U}{U}, {T}: This creature loses this ability and becomes an Aura enchantment with enchant creature. Attach it to target creature. You may pay {U} to end this effect.
You control enchanted creature.

## A.I.M. Synthoids
{2} — Artifact Creature — Robot Villain — 1/3 — common
When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Biting Rain
{2}{B}{B} — Sorcery — uncommon
All creatures get -2/-2 until end of turn.
Madness {2}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Feral Lightning
{3}{R}{R}{R} — Sorcery — uncommon
Create three 3/1 red Elemental creature tokens with haste. Exile them at the beginning of the next end step.

## Akoum Boulderfoot
{4}{R}{R} — Creature — Giant Warrior — 4/5 — uncommon
When this creature enters, it deals 1 damage to any target.

## Hookhand Mariner // Riphook Raider
{3}{G} — Creature — Human Werewolf // Creature — Werewolf — 4/4 — common
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // This creature can't be blocked by creatures with power 2 or less.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Glowcap Lantern
{G} — Artifact — Equipment — uncommon
Equipped creature has "You may look at the top card of your library any time" and "Whenever this creature attacks, it explores." (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on that creature, then put the card back or put it into your graveyard.)
Equip {2}

## Geralf's Mindcrusher
{4}{U}{U} — Creature — Zombie Horror — 5/5 — rare
When this creature enters, target player mills five cards.
Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

## Untamed Kavu
{1}{G} — Creature — Kavu — 2/2 — uncommon
Kicker {3} (You may pay an additional {3} as you cast this spell.)
Vigilance, trample
If this creature was kicked, it enters with three +1/+1 counters on it.

## Sunfire Balm
{2}{W} — Instant — uncommon
Prevent the next 4 damage that would be dealt to any target this turn.
Cycling {1}{W} ({1}{W}, Discard this card: Draw a card.)
When you cycle this card, you may prevent the next 1 damage that would be dealt to any target this turn.

## Madcap Skills
{1}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +3/+0 and has menace.

## Saw
{2} — Artifact — Equipment — uncommon
Equipped creature gets +2/+0.
Whenever equipped creature attacks, you may sacrifice a permanent other than that creature or this Equipment. If you do, draw a card.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Gilded Pinions
{2} — Artifact — Equipment — common
When this Equipment enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Equipped creature has flying.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Tunnel Surveyor
{2}{U} — Creature — Human Detective — 2/2 — common
When this creature enters, create a 1/1 white Glimmer enchantment creature token.

## Endrider Catalyzer
{1}{R} — Creature — Human Warrior — 3/1 — common
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
Max speed — {T}: Add {R}{R}.

## Deep Gnome Terramancer
{1}{W} — Creature — Gnome Wizard — 2/2 — rare
Flash
Mold Earth — Whenever one or more lands enter under an opponent's control without being played, you may search your library for a Plains card, put it onto the battlefield tapped, then shuffle. Do this only once each turn.

## Nightmare Incursion
{5}{B} — Sorcery — rare
Search target player's library for up to X cards, where X is the number of Swamps you control, and exile them. Then that player shuffles.

## Synapse Necromage
{2}{B} — Creature — Fungus Wizard — 3/1 — uncommon
When this creature dies, create two 1/1 black Fungus creature tokens with "This token can't block."

## Harbinger of the Seas
{1}{U}{U} — Creature — Merfolk Wizard — 2/2 — rare
Nonbasic lands are Islands.

## Pearl-Ear, Imperial Advisor
{1}{W}{W} — Legendary Creature — Fox Advisor — 3/4 — rare
Lifelink
Enchantment spells you cast have affinity for Auras. (They cost {1} less to cast for each Aura you control.)
Whenever you cast an Aura spell that targets a modified permanent you control, draw a card. (Equipment, Auras you control, and counters are modifications.)

## Obzedat's Aid
{3}{W}{B} — Sorcery — rare
Return target permanent card from your graveyard to the battlefield.

## Hero of Bretagard
{2}{W} — Creature — Human Warrior — 1/1 — rare
Whenever one or more cards are put into exile from your hand or a spell or ability you control exiles one or more permanents from the battlefield, put that many +1/+1 counters on this creature.
As long as this creature has five or more counters on it, it has flying and is an Angel in addition to its other types.
As long as this creature has ten or more counters on it, it has indestructible and is a God in addition to its other types.

## Orochi Merge-Keeper
{1}{G} — Creature — Snake Druid — 1/1 — uncommon
{T}: Add {G}.
As long as this creature is modified, it has "{T}: Add {G}{G}." (Equipment, Auras you control, and counters are modifications.)

## Herald of Anafenza
{W} — Creature — Human Soldier — 1/2 — rare
Outlast {2}{W} ({2}{W}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
Whenever you activate this creature's outlast ability, create a 1/1 white Warrior creature token.

## Ainok Guide
{1}{G} — Creature — Dog Scout — 1/1 — common
When this creature enters, choose one —
• Put a +1/+1 counter on this creature.
• Search your library for a basic land card, reveal it, then shuffle and put that card on top.

## Vertigo
{R} — Instant — uncommon
Vertigo deals 2 damage to target creature with flying. That creature loses flying until end of turn.

## Vesuvan Shapeshifter
{3}{U}{U} — Creature — Shapeshifter — 0/0 — rare
As this creature enters or is turned face up, you may choose another creature on the battlefield. If you do, until this creature is turned face down, it becomes a copy of that creature, except it has "At the beginning of your upkeep, you may turn this creature face down."
Morph {1}{U}

## Cateran Overlord
{4}{B}{B}{B} — Creature — Horror Mercenary — 7/5 — rare
Sacrifice a creature: Regenerate this creature.
{6}, {T}: Search your library for a Mercenary permanent card with mana value 6 or less, put it onto the battlefield, then shuffle.

## Akki War Paint
{R} — Enchantment — Aura — common
Enchant artifact or creature
As long as enchanted permanent is a creature, it gets +2/+1.

## Alrund, God of the Cosmos // Hakka, Whispering Raven
{3}{U}{U} — Legendary Creature — God // Legendary Creature — Bird — 1/1 — mythic
Alrund gets +1/+1 for each card in your hand and each foretold card you own in exile.
At the beginning of your end step, choose a card type, then reveal the top two cards of your library. Put all cards of the chosen type revealed this way into your hand and the rest on the bottom of your library in any order. // Flying
Whenever Hakka deals combat damage to a player, return it to its owner's hand, then scry 2.

## Lay Down Arms
{W} — Sorcery — uncommon
Exile target creature with mana value less than or equal to the number of Plains you control. Its controller gains 3 life.

## Varina, Lich Queen
{1}{W}{U}{B} — Legendary Creature — Zombie Wizard — 4/4 — rare
Whenever you attack with one or more Zombies, draw that many cards, then discard that many cards. You gain that much life.
{2}, Exile two cards from your graveyard: Create a tapped 2/2 black Zombie creature token.

## Cyclone Sire
{4}{U} — Creature — Elemental — 3/4 — uncommon
Flying
When this creature dies, you may put three +1/+1 counters on target land you control. If you do, that land becomes a 0/0 Elemental creature with haste that's still a land.

## Deadly Brew
{B}{G} — Sorcery — uncommon
Each player sacrifices a creature or planeswalker of their choice. If you sacrificed a permanent this way, you may return another permanent card from your graveyard to your hand.

## Sprinting Warbrute
{4}{R} — Creature — Ogre Berserker — 5/4 — common
This creature attacks each combat if able.
Dash {3}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

## Skyway Sniper
{G} — Creature — Elf Archer — 1/2 — uncommon
Reach (This creature can block creatures with flying.)
{2}{G}: This creature deals 1 damage to target creature with flying.

## Hagra Constrictor
{2}{B} — Creature — Snake — 0/0 — common
This creature enters with two +1/+1 counters on it.
Each creature you control with a +1/+1 counter on it has menace. (A creature with menace can't be blocked except by two or more creatures.)

## Dead of Winter
{2}{B} — Sorcery — rare
All nonsnow creatures get -X/-X until end of turn, where X is the number of snow permanents you control.

## Wring Flesh
{B} — Instant — common
Target creature gets -3/-1 until end of turn.

## The Prima Vista
{4}{U} — Legendary Artifact — Vehicle — 5/3 — uncommon
Flying
Whenever you cast a noncreature spell, if at least four mana was spent to cast it, The Prima Vista becomes an artifact creature until end of turn.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Indrik Umbra
{4}{G}{W} — Enchantment — Aura — rare
Enchant creature
Enchanted creature gets +4/+4 and has first strike, and all creatures able to block it do so.
Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

## Katsumasa, the Animator
{2}{U}{U} — Legendary Creature — Moonfolk Artificer — 3/3 — rare
Flying
{2}{U}: Until end of turn, target noncreature artifact you control becomes an artifact creature and gains flying. If it's not a Vehicle, it has base power and toughness 1/1 until end of turn.
At the beginning of your upkeep, put a +1/+1 counter on each of up to three target noncreature artifacts.

## Myr Landshaper
{3} — Artifact Creature — Myr — 1/1 — common
{T}: Target land becomes an artifact in addition to its other types until end of turn.

## Treacherous Pit-Dweller
{B}{B} — Creature — Demon — 4/3 — rare
When this creature enters from a graveyard, target opponent gains control of it.
Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

## Arcbound Crusher
{4} — Artifact Creature — Juggernaut — 0/0 — uncommon
Trample
Whenever another artifact enters, put a +1/+1 counter on this creature.
Modular 1 (This creature enters with a +1/+1 counter on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

## Accursed Marauder
{1}{B} — Creature — Zombie Warrior — 2/1 — common
When this creature enters, each player sacrifices a nontoken creature of their choice.

## Galvanic Iteration
{U}{R} — Instant — rare
When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.
Flashback {1}{U}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Winged Words
{2}{U} — Sorcery — common
This spell costs {1} less to cast if you control a creature with flying.
Draw two cards.

## Purifying Dragon
{3}{R}{R} — Creature — Dragon — 4/3 — uncommon
Flying
Whenever this creature attacks, it deals 1 damage to target creature defending player controls. If that creature is a Zombie, this creature deals 2 damage to it instead.

## Winterflame
{1}{U}{R} — Instant — uncommon
Choose one or both —
• Tap target creature.
• Winterflame deals 2 damage to target creature.

## Coat with Venom
{B} — Instant — common
Target creature gets +1/+2 and gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy it.)

## Samite Censer-Bearer
{W} — Creature — Human Rebel Cleric — 1/1 — common
{W}, Sacrifice this creature: Prevent the next 1 damage that would be dealt to each creature you control this turn.

## Stone Haven Outfitter
{1}{W} — Creature — Kor Artificer Ally — 2/2 — rare
Equipped creatures you control get +1/+1.
Whenever an equipped creature you control dies, draw a card.

## Krark's Thumb
{2} — Legendary Artifact — rare
If you would flip a coin, instead flip two coins and ignore one.

## Vampires' Vengeance
{2}{R} — Instant — uncommon
Vampires' Vengeance deals 2 damage to each non-Vampire creature. Create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

## Doctor Octopus, Master Planner
{5}{U}{B} — Legendary Creature — Human Scientist Villain — 4/8 — mythic
Other Villains you control get +2/+2.
Your maximum hand size is eight.
At the beginning of your end step, if you have fewer than eight cards in hand, draw cards equal to the difference.

## Merfolk Coralsmith
{2}{U} — Creature — Merfolk — 2/3 — common
{1}: This creature gets +1/-1 until end of turn.
When this creature dies, scry 2.

## Offering to Asha
{2}{W}{U} — Instant — common
Counter target spell unless its controller pays {4}. You gain 4 life.

## Oildeep Gearhulk
{U}{U}{B}{B} — Artifact Creature — Construct — 4/4 — mythic
Lifelink, ward {1}
When this creature enters, look at target player's hand. You may choose a card from it. If you do, that player discards that card, then draws a card.

## Kes, Evolving Telepath
{4}{U} — Legendary Creature — Ocampa Advisor — 2/6 — rare
At the beginning of your end step, put a time counter on Kes, then draw X cards, where X is the number of time counters on her. Then if she has nine or more time counters on her, sacrifice her.

## Chill Haunting
{1}{B} — Instant — uncommon
As an additional cost to cast this spell, exile X creature cards from your graveyard.
Target creature gets -X/-X until end of turn.

## Smash to Smithereens
{1}{R} — Instant — common
Destroy target artifact. Smash to Smithereens deals 3 damage to that artifact's controller.

## Doctor Strange, Master of Magic
{2}{W}{U} — Legendary Creature — Human Sorcerer Hero — 2/3 — rare
Flying, vigilance, prowess
{T}: Draw a card. Activate only if you've cast a noncreature spell this turn.

## Stalwart Successor
{1}{B}{G} — Creature — Human Warrior — 3/2 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Whenever one or more counters are put on a creature you control, if it's the first time counters have been put on that creature this turn, put a +1/+1 counter on that creature.

## Balduvian Rage
{X}{R} — Instant — common
Target attacking creature gets +X/+0 until end of turn.
Draw a card at the beginning of the next turn's upkeep.

## Brightstone Ritual
{R} — Instant — common
Add {R} for each Goblin on the battlefield.

## Smoky Lounge // Misty Salon
{2}{R} // {3}{U} — Enchantment — Room // Enchantment — Room — uncommon
At the beginning of your first main phase, add {R}{R}. Spend this mana only to cast Room spells and unlock doors.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, create an X/X blue Spirit creature token with flying, where X is the number of unlocked doors among Rooms you control.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Errant and Giada
{1}{W}{U} — Legendary Creature — Human Angel — 2/3 — rare
Flash
Flying
You may look at the top card of your library any time.
You may cast spells with flash or flying from the top of your library.

## Hammerhead Tyrant
{4}{U}{U} — Creature — Dragon — 6/6 — rare
Flying
Whenever you cast a spell, return up to one target nonland permanent an opponent controls with mana value less than or equal to that spell's mana value to its owner's hand.

## Dungeon Crawler
{B} — Creature — Zombie — 2/1 — uncommon
This creature enters tapped.
Whenever you complete a dungeon, you may return this card from your graveyard to your hand.

## Dissection Practice
{B} — Instant — uncommon
Target opponent loses 1 life and you gain 1 life.
Up to one target creature gets +1/+1 until end of turn.
Up to one target creature gets -1/-1 until end of turn.

## Patron of the Arts
{2}{R} — Creature — Dragon Noble — 3/1 — common
When this creature enters or dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Bumi, King of Three Trials
{5}{G} — Legendary Creature — Human Noble Ally — 4/4 — uncommon
When Bumi enters, choose up to X, where X is the number of Lesson cards in your graveyard —
• Put three +1/+1 counters on Bumi.
• Target player scries 3.
• Earthbend 3. (Target land you control becomes a 0/0 creature with haste that's still a land. Put three +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

## Woodborn Behemoth
{3}{G}{G} — Creature — Elemental — 4/4 — uncommon
As long as you control eight or more lands, this creature gets +4/+4 and has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Expressive Firedancer
{1}{R} — Creature — Human Sorcerer — 2/2 — common
Opus — Whenever you cast an instant or sorcery spell, this creature gets +1/+1 until end of turn. If five or more mana was spent to cast that spell, this creature also gains double strike until end of turn.

## Runed Crown
{3} — Artifact — Equipment — uncommon
When this Equipment enters, you may search your library, hand, and/or graveyard for a Rune card and put it onto the battlefield attached to this Equipment. If you search your library this way, shuffle.
Equipped creature gets +1/+1.
Equip {2}

## Vraska's Conquistador
{1}{B} — Creature — Vampire Soldier — 2/1 — uncommon
Whenever this creature attacks or blocks, if you control a Vraska planeswalker, target opponent loses 2 life and you gain 2 life.

## Map the Frontier
{3}{G} — Sorcery — uncommon
Search your library for up to two basic land cards and/or Desert cards, put them onto the battlefield tapped, then shuffle.

## Mirage Mockery
{2}{U} — Sorcery — rare
Choose one —
• Create a token that's a copy of target artifact creature you control.
• Create a token that's a copy of target nonartifact creature you control.
Entwine {2}{U} (Choose both if you pay the entwine cost.)

## Gulping Scraptrap
{4}{B} — Creature — Phyrexian Horror — 4/4 — common
When this creature enters or dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Hope Against Hope
{2}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +1/+1 for each creature you control.
As long as enchanted creature is a Human, it has first strike.

## Make Your Move
{2}{W} — Instant — common
Destroy target artifact, enchantment, or creature with power 4 or greater.

## Mana Skimmer
{3}{B} — Creature — Leech — 2/2 — common
Flying
Whenever this creature deals damage to a player, tap target land that player controls. That land doesn't untap during its controller's next untap step.

## Dubious Challenge
{3}{G} — Sorcery — rare
Look at the top ten cards of your library, exile up to two creature cards from among them, then shuffle. Target opponent may choose one of the exiled cards and put it onto the battlefield under their control. Put the rest onto the battlefield under your control.

## Dark Withering
{4}{B}{B} — Instant — uncommon
Destroy target nonblack creature.
Madness {B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Whir of Invention
{X}{U}{U}{U} — Instant — rare
Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
Search your library for an artifact card with mana value X or less, put it onto the battlefield, then shuffle.

## Chrome Companion
{2} — Artifact Creature — Dog — 2/1 — common
Whenever this creature becomes tapped, you gain 1 life.
{2}, {T}: Put target card from a graveyard on the bottom of its owner's library.

## Citizen's Crowbar
{1}{W} — Artifact — Equipment — uncommon
When this Equipment enters, create a 1/1 green and white Citizen creature token, then attach this Equipment to it.
Equipped creature gets +1/+1 and has "{W}, {T}, Sacrifice Citizen's Crowbar: Destroy target artifact or enchantment."
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Naga Vitalist
{1}{G} — Creature — Snake Druid — 1/2 — common
{T}: Add one mana of any type that a land you control could produce.

## Coruscation Mage
{1}{R} — Creature — Otter Wizard — 2/2 — uncommon
Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
Whenever you cast a noncreature spell, this creature deals 1 damage to each opponent.

## Helica Glider
{2}{W} — Creature — Nightmare Squirrel — 2/2 — common
This creature enters with your choice of a flying counter or a first strike counter on it.

## Vivid Flying Fish
{1}{U} — Creature — Fish Lizard — 1/1 — common
This creature has flying as long as it's attacking. (It can't be blocked except by creatures with flying or reach.)

## Goblin Flotilla
{2}{R} — Creature — Goblin — 2/2 — rare
Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
At the beginning of each combat, unless you pay {R}, whenever this creature blocks or becomes blocked by a creature this combat, that creature gains first strike until end of turn.

## Jungle Barrier
{2}{G}{U} — Creature — Plant Wall — 2/6 — uncommon
Defender (This creature can't attack.)
When this creature enters, draw a card.

## Quest for the Holy Relic
{W} — Enchantment — uncommon
Whenever you cast a creature spell, you may put a quest counter on this enchantment.
Remove five quest counters from this enchantment and sacrifice it: Search your library for an Equipment card, put it onto the battlefield, attach it to a creature you control, then shuffle.

## Voracious Bibliophile
{3}{U} — Creature — Dragon — 3/3 — rare
Flying, vigilance
Whenever you cast a spell with one or more targets, draw that many cards.

## Myrkul's Edict
{1}{B} — Sorcery — common
Roll a d20.
1—9 | Choose an opponent. That player sacrifices a creature of their choice.
10—19 | Each opponent sacrifices a creature of their choice.
20 | Each opponent sacrifices a creature with the greatest power among creatures that player controls.

## Bring to Trial
{2}{W} — Sorcery — common
Exile target creature with power 4 or greater.

## Serene Offering
{1}{W} — Instant — uncommon
Destroy target enchantment. You gain life equal to its mana value.

## Early Harvest
{1}{G}{G} — Instant — rare
Target player untaps all basic lands they control.

## Thoughtlace
{U} — Instant — rare
Target spell or permanent becomes blue. (Mana symbols on that permanent remain unchanged.)

## Ferocious Pup
{2}{G} — Creature — Wolf — 0/1 — common
When this creature enters, create a 2/2 green Wolf creature token.

## Sea Gate Colossus
{7} — Artifact Creature — Golem Warrior — 7/5 — common
This spell costs {1} less to cast for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

## Avacyn, Angel of Hope
{5}{W}{W}{W} — Legendary Creature — Angel — 8/8 — mythic
Flying, vigilance, indestructible
Other permanents you control have indestructible.

## Flowering Lumberknot
{3}{G} — Creature — Treefolk — 5/5 — common
This creature can't attack or block unless it's paired with a creature with soulbond.

## Essence Burn
{1}{R} — Instant — uncommon
Essence Burn deals 5 damage to target black or green creature or planeswalker. If that permanent would die this turn, exile it instead.

## Phyrexian Rebirth
{4}{W}{W} — Sorcery — rare
Destroy all creatures, then create an X/X colorless Phyrexian Horror artifact creature token, where X is the number of creatures destroyed this way.

## Words of Waste
{2}{B} — Enchantment — rare
{1}: The next time you would draw a card this turn, each opponent discards a card instead.

## Kabira Takedown // Kabira Plateau
{1}{W} — Instant // Land — uncommon
Kabira Takedown deals damage equal to the number of creatures you control to target creature or planeswalker. // This land enters tapped.
{T}: Add {W}.

## Brawn, Amadeus Cho
{1}{G/U} — Legendary Creature — Gamma Scientist Hero — 1/1 — uncommon
When Brawn enters, draw a card.
Power-up — {4}{G/U}: Put a +1/+1 counter on Brawn for each card in your hand. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)
