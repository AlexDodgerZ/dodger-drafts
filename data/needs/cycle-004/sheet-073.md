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

## Finale of Devastation
{X}{G}{G} — Sorcery — mythic
Search your library and/or graveyard for a creature card with mana value X or less and put it onto the battlefield. If you search your library this way, shuffle. If X is 10 or more, creatures you control get +X/+X and gain haste until end of turn.

## Siegecraft
{3}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+4.

## Mirrorpool
(no cost) — Land — mythic
This land enters tapped.
{T}: Add {C}.
{2}{C}, {T}, Sacrifice this land: Copy target instant or sorcery spell you control. You may choose new targets for the copy.
{4}{C}, {T}, Sacrifice this land: Create a token that's a copy of target creature you control.

## Steel Leaf Champion
{G}{G}{G} — Creature — Elf Knight — 5/4 — rare
This creature can't be blocked by creatures with power 2 or less.

## Echoing Courage
{1}{G} — Instant — common
Target creature and all other creatures with the same name as that creature get +2/+2 until end of turn.

## Digsite Conservator
{2} — Artifact Creature — Gnome — 2/1 — uncommon
Sacrifice this creature: Exile up to four target cards from a single graveyard. Activate only as a sorcery.
When this creature dies, you may pay {4}. If you do, discover 4. (Exile cards from the top of your library until you exile a nonland card with mana value 4 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## White Sun's Zenith
{X}{W}{W}{W} — Instant — rare
Create X 2/2 white Cat creature tokens. Shuffle White Sun's Zenith into its owner's library.

## Syphon Fuel
{4}{B} — Instant — common
Target creature gets -6/-6 until end of turn. You gain 2 life.

## Select for Inspection
{U} — Instant — common
Return target tapped creature to its owner's hand. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## U.S.S. Enterprise-C, Time-Tossed
{5} — Legendary Artifact — Spacecraft — 6/6 — rare
When U.S.S. Enterprise-C enters or dies, you may discard your hand. If you do, draw a card for each card discarded this way.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 3+.)
3+ | Flying

## Monstrosity of the Lake
{4}{U} — Legendary Creature — Kraken — 4/6 — rare
When Monstrosity of the Lake enters, you may pay {5}. If you do, tap all creatures your opponents control, then put a stun counter on each of those creatures. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Islandcycling {2} ({2}, Discard this card: Search your library for an Island card, reveal it, put it into your hand, then shuffle.)

## Reap What Is Sown
{1}{G}{W} — Instant — uncommon
Put a +1/+1 counter on each of up to three target creatures.

## Paragon of Modernity
{4} — Artifact Creature — Angel Warrior — 2/2 — common
Flying
{3}: This creature gets +1/+1 until end of turn. If exactly three colors of mana were spent to activate this ability, put a +1/+1 counter on it instead.

## Canyon Jerboa
{2}{W} — Creature — Mouse — 1/2 — uncommon
Landfall — Whenever a land you control enters, creatures you control get +1/+1 until end of turn.

## Grilka, Widowed Warrior
{5}{R} — Legendary Creature — Klingon Warrior — 5/5 — rare
When Grilka enters, gain control of target creature an opponent controls until end of turn. Untap it. Until end of turn, it gains trample, haste, and "Whenever this creature deals combat damage to a player, create that many tapped Treasure tokens."

## Demystify
{W} — Instant — common
Destroy target enchantment.

## Endoskeleton
{2} — Artifact — uncommon
You may choose not to untap this artifact during your untap step.
{2}, {T}: Target creature gets +0/+3 for as long as this artifact remains tapped.

## Hooded Kavu
{2}{R} — Creature — Kavu — 2/2 — common
{B}: This creature gains fear until end of turn. (It can't be blocked except by artifact creatures and/or black creatures.)

## Hulkling, Young Avenger
{2}{R}{R} — Legendary Creature — Kree Skrull Hero — 4/4 — rare
Flying
Whenever you cast a noncreature spell, Hulkling becomes a copy of up to one other target creature until end of turn, except his name is Hulkling, Young Avenger, he's 4/4, and he has flying and this ability.

## Seize Opportunity
{2}{R} — Instant — common
Choose one —
• Exile the top two cards of your library. Until the end of your next turn, you may play those cards.
• Up to two target creatures each get +2/+1 until end of turn.

## Hushwing Gryff
{2}{W} — Creature — Hippogriff — 2/1 — rare
Flash
Flying
Creatures entering don't cause abilities to trigger.

## Icy Manipulator
{4} — Artifact — uncommon
{1}, {T}: Tap target artifact, creature, or land.

## Sporoloth Ancient
{3}{G}{G} — Creature — Fungus — 4/4 — common
At the beginning of your upkeep, put a spore counter on this creature.
Creatures you control have "Remove two spore counters from this creature: Create a 1/1 green Saproling creature token."

## Alien Symbiosis
{1}{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +1/+1, has menace, and is a Symbiote in addition to its other types.
You may cast this card from your graveyard by discarding a card in addition to paying its other costs.

## Gift of Growth
{1}{G} — Instant — common
Kicker {2} (You may pay an additional {2} as you cast this spell.)
Untap target creature. It gets +2/+2 until end of turn. If this spell was kicked, that creature gets +4/+4 until end of turn instead.

## Haste Magic
{1}{R} — Instant — common
Target creature gets +3/+1 and gains haste until end of turn. Exile the top card of your library. You may play it until your next end step.

## Giant Turtle
{1}{G}{G} — Creature — Turtle — 2/4 — common
This creature can't attack if it attacked during your last turn.

## Katilda, Dawnhart Prime
{G}{W} — Legendary Creature — Human Warlock — 1/1 — rare
Protection from Werewolves
Human creatures you control have "{T}: Add one mana of any of this creature's colors."
{4}{G}{W}, {T}: Put a +1/+1 counter on each creature you control.

## Sandsower
{3}{W} — Creature — Spirit — 1/3 — uncommon
Tap three untapped creatures you control: Tap target creature.

## Poison the Waters
{1}{B} — Sorcery — uncommon
Choose one —
• All creatures get -1/-1 until end of turn.
• Target player reveals their hand. You choose an artifact or creature card from it. That player discards that card.

## Dromoka Captain
{2}{W} — Creature — Human Soldier — 1/1 — uncommon
First strike
Whenever this creature attacks, bolster 1. (Choose a creature with the least toughness among creatures you control and put a +1/+1 counter on it.)

## Ayara's Oathsworn
{1}{B} — Creature — Human Knight — 2/2 — rare
Menace
Whenever this creature deals combat damage to a player, if it has fewer than four +1/+1 counters on it, put a +1/+1 counter on it. Then if it has exactly four +1/+1 counters on it, search your library for a card, put it into your hand, then shuffle.

## Mammoth Umbra
{4}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +3/+3 and has vigilance.
Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

## Thalakos Deceiver
{3}{U} — Creature — Thalakos Wizard — 1/1 — rare
Shadow (This creature can block or be blocked by only creatures with shadow.)
Whenever this creature attacks and isn't blocked, you may sacrifice it. If you do, gain control of target creature. (This effect lasts indefinitely.)

## Thunderheads
{2}{U} — Instant — uncommon
Replicate {2}{U} (When you cast this spell, copy it for each time you paid its replicate cost.)
Create a 3/3 blue Weird creature token with defender and flying. Exile it at the beginning of the next end step.

## Bitter Downfall
{3}{B} — Instant — uncommon
This spell costs {3} less to cast if it targets a creature that was dealt damage this turn.
Destroy target creature. Its controller loses 2 life.

## Rona, Sheoldred's Faithful
{1}{U}{B}{B} — Legendary Creature — Human Wizard — 3/4 — uncommon
Whenever you cast an instant or sorcery spell, each opponent loses 1 life.
You may cast this card from your graveyard by discarding two cards in addition to paying its other costs.

## Narset's Reversal
{U}{U} — Instant — rare
Copy target instant or sorcery spell, then return it to its owner's hand. You may choose new targets for the copy.

## Stay Hidden, Stay Silent
{1}{U} — Enchantment — Aura — uncommon
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.
{4}{U}{U}: Shuffle enchanted creature into its owner's library, then manifest dread. Activate only as a sorcery.

## Faerie Artisans
{3}{U} — Creature — Faerie Artificer — 2/2 — rare
Flying
Whenever a nontoken creature an opponent controls enters, create a token that's a copy of that creature except it's an artifact in addition to its other types. Then exile all other tokens created with this creature.

## Nahiri's Sacrifice
{1}{R} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice an artifact or creature with mana value X.
Nahiri's Sacrifice deals X damage divided as you choose among any number of target creatures.

## Ashling, Flame Dancer
{2}{R}{R} — Legendary Creature — Elemental Shaman — 4/4 — mythic
You don't lose unspent red mana as steps and phases end.
Magecraft — Whenever you cast or copy an instant or sorcery spell, discard a card, then draw a card. If this is the second time this ability has resolved this turn, Ashling deals 2 damage to each opponent and each creature they control. If it's the third time, add {R}{R}{R}{R}.

## Rageblood Shaman
{1}{R}{R} — Creature — Minotaur Shaman — 2/3 — rare
Trample
Other Minotaur creatures you control get +1/+1 and have trample.

## Involuntary Cooldown
{3}{U} — Sorcery — uncommon
Tap up to two target artifacts and/or creatures. Put two stun counters on each of them. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Griffin Protector
{3}{W} — Creature — Griffin — 2/3 — common
Flying
Whenever another creature you control enters, this creature gets +1/+1 until end of turn.

## Sterling Grove
{G}{W} — Enchantment — rare
Other enchantments you control have shroud. (They can't be the targets of spells or abilities.)
{1}, Sacrifice this enchantment: Search your library for an enchantment card, reveal it, then shuffle and put that card on top.

## Giant Ambush Beetle
{3}{B/G}{R} — Creature — Insect — 4/3 — uncommon
Haste
When this creature enters, you may have target creature block it this turn if able.

## Grismold, the Dreadsower
{1}{B}{G} — Legendary Creature — Troll Shaman — 3/3 — rare
Trample
At the beginning of your end step, each player creates a 1/1 green Plant creature token.
Whenever a creature token dies, put a +1/+1 counter on Grismold.

## Freestrider Lookout
{2}{G} — Creature — Human Rogue — 3/3 — rare
Reach
Whenever you commit a crime, look at the top five cards of your library. You may put a land card from among them onto the battlefield tapped. Put the rest on the bottom of your library in a random order. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## March of the World Ooze
{3}{G}{G}{G} — Enchantment — mythic
Creatures you control have base power and toughness 6/6 and are Oozes in addition to their other types.
Whenever an opponent casts a spell, if it's not their turn, you create a 3/3 green Elephant creature token.

## Realmbreaker's Grasp
{1}{W} — Enchantment — Aura — common
Enchant artifact or creature
Enchanted permanent can't attack or block, and its activated abilities can't be activated unless they're mana abilities.

## Baloth Woodcrasher
{4}{G}{G} — Creature — Beast — 4/4 — uncommon
Landfall — Whenever a land you control enters, this creature gets +4/+4 and gains trample until end of turn. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Lassoed by the Law
{3}{W} — Enchantment — uncommon
When this enchantment enters, exile target nonland permanent an opponent controls until this enchantment leaves the battlefield.
When this enchantment enters, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."

## Impetuous Devils
{2}{R}{R} — Creature — Devil — 6/1 — rare
Trample, haste
When this creature attacks, up to one target creature defending player controls blocks it this combat if able.
At the beginning of the end step, sacrifice this creature.

## Saddleback Lagac
{3}{G} — Creature — Lizard — 3/1 — common
When this creature enters, support 2. (Put a +1/+1 counter on each of up to two other target creatures.)

## Concussive Bolt
{3}{R}{R} — Sorcery — common
Concussive Bolt deals 4 damage to target player or planeswalker.
Metalcraft — If you control three or more artifacts, creatures controlled by that player or by that planeswalker's controller can't block this turn.

## Aquatic Incursion
{3}{U} — Enchantment — uncommon
When this enchantment enters, create two 1/1 blue Merfolk creature tokens with hexproof. (They can't be the targets of spells or abilities your opponents control.)
{3}{U}: Target Merfolk can't be blocked this turn.

## Myr Galvanizer
{3} — Artifact Creature — Myr — 2/2 — uncommon
Other Myr creatures you control get +1/+1.
{1}, {T}: Untap each other Myr you control.

## Yuna's Decision
{3}{G} — Sorcery — rare
Choose one —
• Continue the Pilgrimage — Sacrifice a creature. If you do, draw a card, then you may put a creature card and/or a land card from your hand onto the battlefield.
• Find Another Way — Return one or two target permanent cards from your graveyard to your hand.

## Pyre Charger
{R}{R} — Creature — Elemental Warrior — 1/1 — uncommon
Haste
{R}: This creature gets +1/+0 until end of turn.

## Ogre Jailbreaker
{3}{B} — Creature — Ogre Rogue — 4/4 — common
Defender
This creature can attack as though it didn't have defender as long as you control a Gate.

## Phantom Interference
{U} — Instant — common
Spree (Choose one or more additional costs.)
+ {3} — Create a 2/2 white Spirit creature token with flying.
+ {1} — Counter target spell unless its controller pays {2}.

## Vampire Slayer
{1}{W} — Creature — Human Soldier — 2/2 — common
Whenever this creature deals damage to a Vampire, destroy that creature.

## Rydia, Summoner of Mist
{R}{G} — Legendary Creature — Human Shaman — 1/2 — uncommon
Landfall — Whenever a land you control enters, you may discard a card. If you do, draw a card.
Summon — {X}, {T}: Return target Saga card with mana value X from your graveyard to the battlefield with a finality counter on it. It gains haste until end of turn. Activate only as a sorcery.

## Infernal Contract
{B}{B}{B} — Sorcery — rare
Draw four cards. You lose half your life, rounded up.

## Overwhelming Denial
{2}{U}{U} — Instant — rare
Surge {U}{U} (You may cast this spell for its surge cost if you or a teammate has cast another spell this turn.)
This spell can't be countered.
Counter target spell.

## Pulsar Squadron Ace
{1}{W} — Creature — Human Pilot — 1/2 — uncommon
When this creature enters, look at the top five cards of your library. You may reveal a Spacecraft card from among them and put it into your hand. Put the rest on the bottom of your library in a random order. If you didn't put a card into your hand this way, put a +1/+1 counter on this creature.

## Iron Man, Bleeding Edge
{3}{U}{U} — Legendary Artifact Creature — Human Hero — 3/5 — rare
Flying
Whenever you cast an artifact spell, you may copy it, except the copy isn't legendary. Do this only once each turn. (The copy becomes a token.)

## Emergency Holographic Crew
{3}{U} — Artifact Creature — Illusion Officer — 3/4 — common
When this creature enters, choose one —
• Return target Spacecraft card from your graveyard to your hand.
• Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Necrotic Sliver
{1}{W}{B} — Creature — Sliver — 2/2 — uncommon
All Slivers have "{3}, Sacrifice this permanent: Destroy target permanent."

## Vital Surge
{1}{G} — Instant — Arcane — common
You gain 3 life.
Splice onto Arcane {1}{G} (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Knowledge Pool
{6} — Artifact — rare
Imprint — When this artifact enters, each player exiles the top three cards of their library.
Whenever a player casts a spell from their hand, that player exiles it. If the player does, they may cast a spell from among other cards exiled with this artifact without paying its mana cost.

## Davriel, Rogue Shadowmage
{2}{B} — Legendary Planeswalker — Davriel — uncommon
At the beginning of each opponent's upkeep, if that player has one or fewer cards in hand, Davriel deals 2 damage to them.
−1: Target player discards a card.

## Slinn Voda, the Rising Deep
{6}{U}{U} — Legendary Creature — Leviathan — 8/8 — uncommon
Kicker {1}{U} (You may pay an additional {1}{U} as you cast this spell.)
When Slinn Voda enters, if it was kicked, return all creatures to their owners' hands except for Merfolk, Krakens, Leviathans, Octopuses, and Serpents.

## Toph, the Blind Bandit
{2}{G} — Legendary Creature — Human Warrior Ally — */3 — uncommon
When Toph enters, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)
Toph's power is equal to the number of +1/+1 counters on lands you control.

## Go Nuts!
{G} — Sorcery — common
Teamwork 3 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 3 or more.)
Choose one. If this spell was cast using teamwork, choose both instead.
• Put a +1/+1 counter on target creature.
• Target creature you control fights target creature an opponent controls.

## Kenessos, Priest of Thassa
{1}{U} — Legendary Creature — Merfolk Cleric — 1/3 — rare
If you would scry a number of cards, scry that many cards plus one instead.
{3}{G/U}: Look at the top card of your library. If it's a Kraken, Leviathan, Octopus, or Serpent creature card, you may put it onto the battlefield. If you don't put the card onto the battlefield, you may put it on the bottom of your library.

## Magus of the Vineyard
{G} — Creature — Human Wizard — 1/1 — rare
At the beginning of each player's first main phase, that player adds {G}{G}.

## Thor, Asgard's Avenger
{2}{R}{R} — Legendary Creature — God Warrior Hero — 4/4 — rare
Flying
If another source you control would deal damage to an opponent or a permanent an opponent controls, it deals that much damage plus 1 instead.

## Hive Mind Coprocessor
{4}{B} — Artifact Creature — Borg — 4/4 — uncommon
Artifact creatures you control have "Whenever this creature deals combat damage to a player, you may pay 1 life. If you do, draw a card."

## Lash of the Whip
{4}{B} — Instant — common
Target creature gets -4/-4 until end of turn.

## Lightning Greaves
{2} — Artifact — Equipment — uncommon
Equipped creature has haste and shroud. (It can't be the target of spells or abilities.)
Equip {0}

## Juniper Order Druid
{2}{G} — Creature — Human Cleric Druid — 1/1 — common
{T}: Untap target land.

## Inescapable Blaze
{4}{R}{R} — Instant — uncommon
This spell can't be countered.
Inescapable Blaze deals 6 damage to any target.

## Wasteland Raider
{2}{B}{B} — Creature — Human Mercenary — 4/3 — rare
Squad {2} (As an additional cost to cast this spell, you may pay {2} any number of times. When this creature enters, create that many tokens that are copies of it.)
When this creature enters, each player sacrifices a creature of their choice.

## Bladegriff Prototype
{5} — Artifact Creature — Griffin — 3/2 — rare
Flying
Whenever this creature deals combat damage to a player, destroy target nonland permanent of that player's choice that one of your opponents controls.

## Twitching Doll
{1}{G} — Artifact Creature — Spider Toy — 2/2 — rare
{T}: Add one mana of any color. Put a nest counter on this creature.
{T}, Sacrifice this creature: Create a 2/2 green Spider creature token with reach for each counter on this creature. Activate only as a sorcery.

## Shuttle Ace
{4}{W} — Creature — Kelpien Pilot — 4/4 — common
During your turn, this creature has flying.
Whenever this creature becomes tapped, you gain 2 life.

## Night Nurse, Healer of Heroes
{1}{W} — Legendary Creature — Human Doctor Hero — 2/1 — uncommon
Flash
Lifelink
When Night Nurse enters, choose target permanent card in your graveyard that was put there from anywhere this turn. Return it to your hand.

## Urborg Scavengers
{2}{B} — Creature — Spirit — 2/2 — rare
Whenever this creature enters or attacks, exile target card from a graveyard. Put a +1/+1 counter on this creature.
This creature has flying as long as a card exiled with it has flying. The same is true for first strike, double strike, deathtouch, haste, hexproof, indestructible, lifelink, menace, reach, trample, and vigilance.

## Sun-Crested Pterodon
{4}{W} — Creature — Dinosaur — 2/5 — common
Flying
This creature has vigilance as long as you control another Dinosaur.

## Kamahl, Fist of Krosa
{4}{G}{G} — Legendary Creature — Human Druid — 4/3 — mythic
{G}: Target land becomes a 1/1 creature until end of turn. It's still a land.
{2}{G}{G}{G}: Creatures you control get +3/+3 and gain trample until end of turn.

## Raven Guild Initiate
{2}{U} — Creature — Human Wizard — 1/4 — common
Morph—Return a Bird you control to its owner's hand. (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Spider Spawning
{4}{G} — Sorcery — uncommon
Create a 1/2 green Spider creature token with reach for each creature card in your graveyard.
Flashback {6}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Three Tree Scribe
{1}{G} — Creature — Frog Druid — 2/3 — uncommon
Whenever this creature or another creature you control leaves the battlefield without dying, put a +1/+1 counter on target creature you control.

## Change of Heart
{W} — Instant — common
Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
Target creature can't attack this turn.

## Spiritual Visit
{W} — Instant — Arcane — common
Create a 1/1 colorless Spirit creature token.
Splice onto Arcane {W} (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Death Match
{3}{B} — Enchantment — rare
Whenever a creature enters, that creature's controller may have target creature of their choice get -3/-3 until end of turn.

## Balduvian Berserker
{2}{R} — Creature — Kor Berserker — 1/3 — uncommon
Enlist (As this creature attacks, you may tap a nonattacking creature you control without summoning sickness. When you do, add its power to this creature's until end of turn.)
When this creature dies, it deals damage equal to its power to any target.

## Shimmer of Possibility
{1}{U} — Sorcery — common
Look at the top four cards of your library. Put one of them into your hand and the rest on the bottom of your library in a random order.

## Thallid
{G} — Creature — Fungus — 1/1 — common
At the beginning of your upkeep, put a spore counter on this creature.
Remove three spore counters from this creature: Create a 1/1 green Saproling creature token.

## Animating Faerie // Bring to Life
{2}{U} // {2}{U} — Creature — Faerie // Sorcery — Adventure — 2/2 — uncommon
Flying // Target noncreature artifact you control becomes a 0/0 artifact creature. Put four +1/+1 counters on it.

## Akoum Battlesinger
{1}{R} — Creature — Human Berserker Ally — 1/1 — common
Haste
Whenever this creature or another Ally you control enters, you may have Ally creatures you control get +1/+0 until end of turn.

## Shrike Harpy
{3}{B}{B} — Creature — Harpy — 2/2 — uncommon
Flying
Tribute 2 (As this creature enters, an opponent of your choice may put two +1/+1 counters on it.)
When this creature enters, if tribute wasn't paid, target opponent sacrifices a creature of their choice.

## Subspace Anomaly
(no cost) — Land — uncommon
{T}: Add {C}.
{4}{W}, {T}, Sacrifice this land: Create two 1/1 red Officer creature tokens. Create a tapped Planet land token named New Planet with "{T}: Add one mana of any color."

## Galvanic Discharge
{R} — Instant — common
Choose target creature or planeswalker. You get {E}{E}{E} (three energy counters), then you may pay any amount of {E}. Galvanic Discharge deals that much damage to that permanent.

## Primeval Herald
{3}{G} — Creature — Elf Scout — 3/1 — uncommon
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
Whenever this creature enters or attacks, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Spellscorn Coven // Take It Back
{3}{B} // {2}{U} — Creature — Faerie Warlock // Instant — Adventure — 2/3 — uncommon
Flying
When this creature enters, each opponent discards a card. // Return target spell to its owner's hand. (Then exile this card. You may cast the creature later from exile.)

## Golden-Tail Trainer
{1}{G}{W} — Creature — Fox Samurai — 1/3 — uncommon
Aura and Equipment spells you cast cost {X} less to cast, where X is this creature's power.
Whenever this creature attacks, other modified creatures you control get +X/+X until end of turn, where X is this creature's power. (Equipment, Auras you control, and counters are modifications.)

## Ghastbark Twins
{5}{G}{G} — Creature — Treefolk — 7/7 — uncommon
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
This creature can block an additional creature each combat.

## Splintering Wind
{2}{G}{G} — Enchantment — rare
{2}{G}: This enchantment deals 1 damage to target creature. Create a 1/1 green Splinter creature token. It has flying and "Cumulative upkeep {G}." When it leaves the battlefield, it deals 1 damage to you and each creature you control. (At the beginning of its controller's upkeep, that player puts an age counter on it, then sacrifices it unless they pay its upkeep cost for each age counter on it.)

## Nemata, Primeval Warden
{2}{B}{G} — Legendary Creature — Treefolk — 3/4 — rare
Reach
If a creature an opponent controls would die, exile it instead. When you do, create a 1/1 green Saproling creature token.
{G}, Sacrifice a Saproling: Nemata gets +2/+2 until end of turn.
{1}{B}, Sacrifice two Saprolings: Draw a card.

## Phyrexian Archivist
{6} — Artifact Creature — Phyrexian Construct — 4/5 — common
Reach
{2}, {T}: Put target card from a graveyard on the bottom of its owner's library.

## Sheltering Ancient
{1}{G} — Creature — Treefolk — 5/5 — uncommon
Trample
Cumulative upkeep—Put a +1/+1 counter on a creature an opponent controls. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)

## Clarion Conqueror
{2}{W} — Creature — Dragon — 3/3 — rare
Flying
Activated abilities of artifacts, creatures, and planeswalkers can't be activated.

## Moment of Craving
{1}{B} — Instant — common
Target creature gets -2/-2 until end of turn. You gain 2 life.

## Team Tactics
{1}{R} — Instant — uncommon
Teamwork 1 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 1 or more.)
Target creature gains double strike until end of turn. If this spell was cast using teamwork, that creature also gains trample until end of turn.

## Instigator
{1}{B} — Creature — Human Spellshaper — 1/1 — rare
{1}{B}{B}, {T}, Discard a card: Creatures target player controls attack this turn if able.

## Scheming Symmetry
{B} — Sorcery — rare
Choose two target players. Each of them searches their library for a card, then shuffles and puts that card on top.

## The Aetherspark
{4} — Legendary Artifact Planeswalker — Equipment — mythic
As long as The Aetherspark is attached to a creature, The Aetherspark can't be attacked and has "Whenever equipped creature deals combat damage during your turn, put that many loyalty counters on The Aetherspark."
+1: Attach The Aetherspark to up to one target creature you control. Put a +1/+1 counter on that creature.
−5: Draw two cards.
−10: Add ten mana of any one color.

## Sarkhan the Mad
{3}{B}{R} — Legendary Planeswalker — Sarkhan — mythic
0: Reveal the top card of your library and put it into your hand. Sarkhan deals damage to himself equal to that card's mana value.
−2: Target creature's controller sacrifices it, then that player creates a 5/5 red Dragon creature token with flying.
−4: Each Dragon creature you control deals damage equal to its power to target player or planeswalker.

## Inferno Trap
{3}{R} — Instant — Trap — uncommon
If you've been dealt damage by two or more creatures this turn, you may pay {R} rather than pay this spell's mana cost.
Inferno Trap deals 4 damage to target creature.

## Overmaster
{R} — Sorcery — rare
The next instant or sorcery spell you cast this turn can't be countered.
Draw a card.

## Yare
{2}{W} — Instant — rare
Target creature defending player controls gets +3/+0 until end of turn. That creature can block up to two additional creatures this turn.

## Legion Loyalist
{R} — Creature — Goblin Soldier — 1/1 — rare
Haste
Battalion — Whenever this creature and at least two other creatures attack, creatures you control gain first strike and trample until end of turn and can't be blocked by creature tokens this turn.

## Goblin Motivator
{R} — Creature — Goblin Warrior — 1/1 — common
{T}: Target creature gains haste until end of turn. (It can attack and {T} this turn.)

## Kyoshi Warriors
{3}{W} — Creature — Human Warrior Ally — 3/3 — common
When this creature enters, create a 1/1 white Ally creature token.

## Unfulfilled Desires
{1}{U}{B} — Enchantment — rare
{1}, Pay 1 life: Draw a card, then discard a card.

## Claim the Precious
{1}{B}{B} — Sorcery — common
Destroy target creature. The Ring tempts you.

## Remedy
{1}{W} — Instant — common
Prevent the next 5 damage that would be dealt this turn to any number of targets, divided as you choose.

## Gateway Sneak
{2}{U} — Creature — Vedalken Rogue — 1/3 — uncommon
Whenever a Gate you control enters, this creature can't be blocked this turn.
Whenever this creature deals combat damage to a player, draw a card.

## Mogg Bombers
{3}{R} — Creature — Goblin — 3/4 — common
When another creature enters, sacrifice this creature and it deals 3 damage to target player or planeswalker.

## Void
{3}{B}{R} — Sorcery — rare
Choose a number. Destroy all artifacts and creatures with mana value equal to that number. Then target player reveals their hand and discards all nonland cards with mana value equal to the number.

## Aku Djinn
{3}{B}{B} — Creature — Djinn — 5/6 — rare
Trample
At the beginning of your upkeep, put a +1/+1 counter on each creature each opponent controls.

## Elvish Hexhunter
{G/W} — Creature — Elf Shaman — 1/1 — common
{G/W}, {T}, Sacrifice this creature: Destroy target enchantment.

## Undermine
{U}{U}{B} — Instant — rare
Counter target spell. Its controller loses 3 life.

## Yidris, Maelstrom Wielder
{U}{B}{R}{G} — Legendary Creature — Ogre Wizard — 5/4 — mythic
Trample
Whenever Yidris deals combat damage to a player, as you cast spells from your hand this turn, they gain cascade. (When you cast the spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)

## Invasion of Karsus // Refraction Elemental
{2}{R}{R} — Battle — Siege // Creature — Elemental — rare
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, it deals 3 damage to each creature and each planeswalker. // Ward—Pay 2 life.
Whenever you cast a spell, this creature deals 2 damage to each opponent.

## Hungry Ghoul
{1}{B} — Creature — Zombie — 2/2 — common
{1}, Sacrifice another creature: Put a +1/+1 counter on this creature.

## Drill Bit
{2}{B} — Sorcery — uncommon
Spectacle {B} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.)
Target player reveals their hand. You choose a nonland card from it. That player discards that card.

## Brotherhood Spy
{1}{U} — Creature — Human Assassin — 1/3 — uncommon
At the beginning of combat on your turn, if you control a legendary Assassin, this creature gets +1/+0 until end of turn and can't be blocked this turn.

## Glyph Elemental
{1}{W} — Enchantment Creature — Elemental — 2/2 — uncommon
Bestow {1}{W} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Landfall — Whenever a land you control enters, put a +1/+1 counter on this permanent.
Enchanted creature gets +1/+1 for each +1/+1 counter on this Aura.

## Cryptic Command
{1}{U}{U}{U} — Instant — rare
Choose two —
• Counter target spell.
• Return target permanent to its owner's hand.
• Tap all creatures your opponents control.
• Draw a card.

## Umbral Juke
{2}{B} — Instant — uncommon
Choose one —
• Target player sacrifices a creature or planeswalker of their choice.
• Create a 2/1 white and black Inkling creature token with flying.

## Noxious Grasp
{1}{B} — Instant — uncommon
Destroy target creature or planeswalker that's green or white. You gain 1 life.

## Liliana, the Necromancer
{3}{B}{B} — Legendary Planeswalker — Liliana — mythic
+1: Target player loses 2 life.
−1: Return target creature card from your graveyard to your hand.
−7: Destroy up to two target creatures. Put up to two creature cards from graveyards onto the battlefield under your control.

## La'An Noonien-Singh, Security
{2}{R}{R} — Legendary Creature — Human Soldier — 4/3 — uncommon
Whenever you attack while creatures you control have total power 8 or greater, target creature can't block this turn.

## Cavalier of Thorns
{2}{G}{G}{G} — Creature — Elemental Knight — 5/6 — mythic
Reach
When this creature enters, reveal the top five cards of your library. Put a land card from among them onto the battlefield and the rest into your graveyard.
When this creature dies, you may exile it. If you do, put another target card from your graveyard on top of your library.

## Skulltap
{1}{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature.
Draw two cards.

## Tribal Flames
{1}{R} — Sorcery — common
Domain — Tribal Flames deals X damage to any target, where X is the number of basic land types among lands you control.

## Dragon Man, Reformed Robot
{2}{W}{U} — Legendary Artifact Creature — Dragon Robot — */5 — rare
Flying
Dragon Man's power is equal to the greatest mana value among noncreature permanents you control and noncreature cards in your graveyard.
You may cast this card from your graveyard by discarding a card in addition to paying its other costs.

## Cyclonus, the Saboteur // Cyclonus, Cybertronian Fighter
{2}{U}{B} — Legendary Artifact Creature — Robot // Legendary Artifact — Vehicle — 2/5 — mythic
More Than Meets the Eye {5}{U}{B} (You may cast this card converted for {5}{U}{B}.)
Flying
Whenever Cyclonus deals combat damage to a player, it connives. Then if Cyclonus's power is 5 or greater, convert it. (To have a creature connive, draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.) // Living metal (During your turn, this Vehicle is also a creature.)
Flying
Whenever Cyclonus deals combat damage to a player, convert it. If you do, there is an additional beginning phase after this phase. (The beginning phase includes the untap, upkeep, and draw steps.)

## Boltbender
{3}{R} — Creature — Goblin Wizard — 4/2 — rare
Disguise {1}{R} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
When this creature is turned face up, you may choose new targets for any number of other spells and/or abilities.

## Ethereal Elk
{3}{G}{G} — Creature — Elk Spirit — 3/3 — rare
Trample
When this creature enters, you may search your library and/or graveyard for a card named Vivien, Nature's Avenger, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Black Widow, Daring Operative
{4}{B} — Legendary Creature — Human Spy Hero — 3/4 — mythic
Menace (This creature can't be blocked except by two or more creatures.)
When Black Widow enters, mill three cards. (Put the top three cards of your library into your graveyard.)
Whenever Black Widow deals combat damage to a player, each opponent loses life equal to the number of creature cards in your graveyard.

## Devouring Tendrils
{1}{G} — Sorcery — uncommon
Target creature you control deals damage equal to its power to target creature or planeswalker you don't control. When the permanent you don't control dies this turn, you gain 2 life.

## Ashenmoor Cohort
{5}{B} — Creature — Elemental Warrior — 4/3 — common
This creature gets +1/+1 as long as you control another black creature.

## Kamber, the Plunderer
{3}{B} — Legendary Creature — Vampire Rogue — 3/4 — rare
Partner with Laurine, the Diversion (When this creature enters, target player may put Laurine into their hand from their library, then shuffle.)
Lifelink
Whenever a creature an opponent controls dies, you gain 1 life and create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

## Oath of Ajani
{G}{W} — Legendary Enchantment — rare
When Oath of Ajani enters, put a +1/+1 counter on each creature you control.
Planeswalker spells you cast cost {1} less to cast.

## Fire Navy Trebuchet
{2}{B} — Artifact Creature — Wall — 0/4 — uncommon
Defender, reach
Whenever you attack, create a 2/1 colorless Construct artifact creature token with flying named Ballistic Boulder that's tapped and attacking. Sacrifice that token at the beginning of the next end step.

## Chittering Witch
{3}{B} — Creature — Human Warlock — 2/2 — rare
When this creature enters, create a number of 1/1 black Rat creature tokens equal to the number of opponents you have.
{1}{B}, Sacrifice a creature: Target creature gets -2/-2 until end of turn.

## Junji, the Midnight Sky
{3}{B}{B} — Legendary Creature — Dragon Spirit — 5/5 — mythic
Flying, menace
When Junji dies, choose one —
• Each opponent discards two cards and loses 2 life.
• Put target non-Dragon creature card from a graveyard onto the battlefield under your control. You lose 2 life.

## Ordeal of Erebos
{1}{B} — Enchantment — Aura — uncommon
Enchant creature
Whenever enchanted creature attacks, put a +1/+1 counter on it. Then if it has three or more +1/+1 counters on it, sacrifice this Aura.
When you sacrifice this Aura, target player discards two cards.

## Blessing of Belzenlok
{B} — Instant — common
Target creature gets +2/+1 until end of turn. If it's legendary, it also gains lifelink until end of turn.

## Mystical Tutor
{U} — Instant — rare
Search your library for an instant or sorcery card, reveal it, then shuffle and put that card on top.

## Shark Typhoon
{5}{U} — Enchantment — rare
Whenever you cast a noncreature spell, create an X/X blue Shark creature token with flying, where X is that spell's mana value.
Cycling {X}{1}{U} ({X}{1}{U}, Discard this card: Draw a card.)
When you cycle this card, create an X/X blue Shark creature token with flying.

## Charming Prince
{1}{W} — Creature — Human Noble — 2/2 — rare
When this creature enters, choose one —
• Scry 2.
• You gain 3 life.
• Exile another target creature you own. Return it to the battlefield under your control at the beginning of the next end step.

## Spectral Arcanist
{3}{U} — Creature — Spirit Wizard — 3/2 — rare
Flying
When this creature enters, you may cast an instant or sorcery spell with mana value less than or equal to the number of Spirits you control from a graveyard without paying its mana cost. If that spell would be put into a graveyard, exile it instead.

## Thought Sponge
{3}{U} — Creature — Sponge — 1/1 — rare
Flash
This creature enters with a number of +1/+1 counters on it equal to the greatest number of cards an opponent has drawn this turn.
When this creature dies, draw cards equal to its power.

## Scheming Fence
{W}{U} — Creature — Human Citizen — 2/3 — rare
As this creature enters, you may choose a nonland permanent.
Activated abilities of the chosen permanent can't be activated.
This creature has all activated abilities of the chosen permanent except for loyalty abilities. You may spend mana as though it were mana of any color to activate those abilities.

## Spire Tracer
{G} — Creature — Elf Scout — 1/1 — common
This creature can't be blocked except by creatures with flying or reach.

## Ulvenwald Tracker
{G} — Creature — Human Shaman — 1/1 — rare
{1}{G}, {T}: Target creature you control fights another target creature.

## Midnight Angel Armor
{3}{W}{W} — Artifact — Equipment — rare
When this Equipment enters, create a 1/1 white Soldier creature token, then attach this Equipment to it.
Equipped creature gets +3/+3 and has flying and vigilance.
Equip {3}

## Locust Spray
{B} — Instant — uncommon
Target creature gets -1/-1 until end of turn.
Cycling {B} ({B}, Discard this card: Draw a card.)

## Spike Tiller
{3}{G}{G} — Creature — Spike — 0/0 — rare
This creature enters with three +1/+1 counters on it.
{2}, Remove a +1/+1 counter from this creature: Put a +1/+1 counter on target creature.
{2}, Remove a +1/+1 counter from this creature: Target land becomes a 2/2 creature that's still a land. Put a +1/+1 counter on it.

## Sickening Shoal
{X}{B}{B} — Instant — Arcane — rare
You may exile a black card with mana value X from your hand rather than pay this spell's mana cost.
Target creature gets -X/-X until end of turn.

## Argent Mutation
{2}{U} — Instant — uncommon
Target permanent becomes an artifact in addition to its other types until end of turn.
Draw a card.

## Pterodon Knight
{3}{W} — Creature — Human Knight — 3/3 — common
This creature has flying as long as you control a Dinosaur.

## Phyrexian Ghoul
{2}{B} — Creature — Phyrexian Zombie — 2/2 — common
Sacrifice a creature: This creature gets +2/+2 until end of turn.

## Brine Hag
{2}{U}{U} — Creature — Hag — 2/2 — uncommon
When this creature dies, the base power and toughness of each creature that dealt damage to it this turn become 0/2. (This effect lasts indefinitely.)

## Siona, Captain of the Pyleas
{1}{G}{W} — Legendary Creature — Human Soldier — 2/2 — uncommon
When Siona enters, look at the top seven cards of your library. You may reveal an Aura card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
Whenever an Aura you control becomes attached to a creature you control, create a 1/1 white Human Soldier creature token.

## Tendril of the Mycotyrant
{1}{G} — Creature — Fungus Wizard — 2/2 — uncommon
{5}{G}{G}: Put seven +1/+1 counters on target noncreature land you control. It becomes a 0/0 Fungus creature with haste. It's still a land.

## Mirror Match
{4}{U}{U} — Instant — uncommon
Cast this spell only during the declare blockers step.
For each creature attacking you or a planeswalker you control, create a token that's a copy of that creature and that's blocking that creature. Exile those tokens at end of combat.

## Mirrorweave
{2}{W/U}{W/U} — Instant — rare
Each other creature becomes a copy of target nonlegendary creature until end of turn.

## Ingenious Smith
{1}{W} — Creature — Human Artificer — 1/1 — uncommon
When this creature enters, look at the top four cards of your library. You may reveal an artifact card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
Whenever one or more artifacts you control enter, put a +1/+1 counter on this creature. This ability triggers only once each turn.

## RMS Titanic
{3}{R} — Legendary Artifact — Vehicle — 7/1 — rare
Flying, trample
When RMS Titanic deals combat damage to a player, sacrifice it and create that many Treasure tokens.
Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

## Una Chin-Riley, Number One
{4}{W} — Legendary Creature — Illyrian Officer — 4/5 — uncommon
Whenever you attack while creatures you control have total power 8 or greater, target attacking creature gets +2/+0 and gains first strike until end of turn.

## Persist
{1}{B} — Sorcery — rare
Return target nonlegendary creature card from your graveyard to the battlefield with a -1/-1 counter on it.

## Bane's Invoker
{1}{W} — Creature — Human Cleric — 2/2 — common
Wind Walk — {8}: Up to two target creatures each get +2/+2 and gain flying until end of turn.

## Augmenter Pugilist // Echoing Equation
{1}{G}{G} — Creature — Troll Druid // Sorcery — 3/3 — rare
Trample
As long as you control eight or more lands, this creature gets +5/+5. // Choose target creature you control. Each other creature you control becomes a copy of it until end of turn, except those creatures aren't legendary.

## Builder's Blessing
{3}{W} — Enchantment — uncommon
Untapped creatures you control get +0/+2.

## Toph, Earthbending Master
{3}{G} — Legendary Creature — Human Warrior Ally — 2/4 — mythic
Landfall — Whenever a land you control enters, you get an experience counter.
Whenever you attack, earthbend X, where X is the number of experience counters you have. (Target land you control becomes a 0/0 creature with haste that's still a land. Put X +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

## Fowl Strike
{1}{G} — Instant — common
Destroy target creature with flying.
Reinforce 2—{2}{G} ({2}{G}, Discard this card: Put two +1/+1 counters on target creature.)

## Grand Arbiter Augustin IV
{2}{W}{U} — Legendary Creature — Human Advisor — 2/3 — rare
White spells you cast cost {1} less to cast.
Blue spells you cast cost {1} less to cast.
Spells your opponents cast cost {1} more to cast.

## Amazing Alliance
{1}{W}{W} — Enchantment — rare
Creatures you control get +1/+1.
Whenever you attack with one or more legendary creatures, you gain that much life.

## Woeleecher
{5}{W} — Creature — Elemental — 3/5 — common
{W}, {T}: Remove a -1/-1 counter from target creature. If you do, you gain 2 life.

## Dizzying Gaze
{R} — Enchantment — Aura — common
Enchant creature you control
{R}: Enchanted creature deals 1 damage to target creature with flying.

## Ironfist Crusher
{4}{W} — Creature — Human Soldier — 2/4 — uncommon
This creature can block any number of creatures.
Morph {3}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Fleetfeather Cockatrice
{3}{G}{U} — Creature — Cockatrice — 3/3 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Flying, deathtouch
{5}{G}{U}: Monstrosity 3. (If this creature isn't monstrous, put three +1/+1 counters on it and it becomes monstrous.)

## Echoing Decay
{1}{B} — Instant — common
Target creature and all other creatures with the same name as that creature get -2/-2 until end of turn.

## Perplex
{1}{U}{B} — Instant — common
Counter target spell unless its controller discards their hand.
Transmute {1}{U}{B} ({1}{U}{B}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

## Caustic Caterpillar
{G} — Creature — Insect — 1/1 — common
{1}{G}, Sacrifice this creature: Destroy target artifact or enchantment.

## Papalymo Totolymo
{W}{B} — Legendary Creature — Dwarf Wizard — 1/2 — rare
Whenever you cast a noncreature spell, Papalymo Totolymo deals 1 damage to each opponent and you gain 1 life.
{4}, {T}, Sacrifice Papalymo Totolymo: Each opponent who lost life this turn sacrifices a creature with the greatest power among creatures they control.

## Sokka, Lateral Strategist
{1}{W/U}{W/U} — Legendary Creature — Human Warrior Ally — 2/4 — uncommon
Vigilance
Whenever Sokka and at least one other creature attack, draw a card.

## Flame Slash
{R} — Sorcery — common
Flame Slash deals 4 damage to target creature.

## Initiate's Companion
{1}{G} — Creature — Cat — 3/1 — common
Whenever this creature deals combat damage to a player, untap target creature or land.

## Abbot of Keral Keep
{1}{R} — Creature — Human Monk — 2/1 — rare
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, exile the top card of your library. Until end of turn, you may play that card.

## Mesmeric Orb
{2} — Artifact — rare
Whenever a permanent becomes untapped, that permanent's controller mills a card.

## Assimilate Essence
{1}{U} — Instant — common
Counter target creature or battle spell unless its controller pays {4}. If they do, you incubate 2. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

## Draugr Recruiter
{3}{B} — Creature — Zombie Cleric — 3/3 — common
Boast — {3}{B}: Return target creature card from your graveyard to your hand. (Activate only if this creature attacked this turn and only once each turn.)

## Crush Contraband
{3}{W} — Instant — uncommon
Choose one or both —
• Exile target artifact.
• Exile target enchantment.

## Volrath's Gardens
{1}{G} — Enchantment — rare
{2}, Tap an untapped creature you control: You gain 2 life. Activate only as a sorcery.

## Mantle of the Wolf
{3}{G} — Enchantment — Aura — rare
Enchant creature
Enchanted creature gets +4/+4.
When this Aura is put into a graveyard from the battlefield, create two 2/2 green Wolf creature tokens.

## Devastation Tide
{3}{U}{U} — Sorcery — rare
Return all nonland permanents to their owners' hands.
Miracle {1}{U} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

## Village Cannibals
{2}{B} — Creature — Human — 2/2 — uncommon
Whenever another Human creature dies, put a +1/+1 counter on this creature.

## Grand Ball Guest
{1}{R} — Creature — Human Peasant — 2/2 — common
Celebration — This creature gets +1/+1 and has trample as long as two or more nonland permanents entered the battlefield under your control this turn.

## Gate Colossus
{8} — Artifact Creature — Construct — 8/8 — uncommon
Affinity for Gates (This spell costs {1} less to cast for each Gate you control.)
This creature can't be blocked by creatures with power 2 or less.
Whenever a Gate you control enters, you may put this card from your graveyard on top of your library.

## Dwarven Driller
{3}{R} — Creature — Dwarf — 2/2 — uncommon
{T}: Destroy target land unless its controller has this creature deal 2 damage to them.

## Dreadlight Monstrosity
{4}{U}{U} — Creature — Crab Horror — 5/5 — common
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
{3}{U}{U}: This creature can't be blocked this turn. Activate only if you own a card in exile.

## Tajic, Legion's Edge
{1}{R}{W} — Legendary Creature — Human Soldier — 3/2 — rare
Haste
Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
Prevent all noncombat damage that would be dealt to other creatures you control.
{R}{W}: Tajic gains first strike until end of turn.

## Mister Gutsy
{2} — Artifact Creature — Robot Soldier — 1/1 — rare
Whenever you cast an Aura or Equipment spell, put a +1/+1 counter on this creature.
When this creature dies, create X Junk tokens, where X is the number of +1/+1 counters on it. (They're artifacts with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")

## Lumengrid Drake
{3}{U} — Creature — Drake — 2/2 — common
Flying
Metalcraft — When this creature enters, if you control three or more artifacts, return target creature to its owner's hand.

## Navigation Orb
{3} — Artifact — common
{2}, {T}, Sacrifice this artifact: Search your library for up to two basic land cards and/or Gate cards, reveal those cards, put one onto the battlefield tapped and the other into your hand, then shuffle.

## Skullmulcher
{4}{G} — Creature — Elemental — 3/3 — uncommon
Devour 1 (As this creature enters, you may sacrifice any number of creatures. It enters with that many +1/+1 counters on it.)
When this creature enters, draw a card for each creature it devoured.

## Realm-Cloaked Giant // Cast Off
{5}{W}{W} // {3}{W}{W} — Creature — Giant // Sorcery — Adventure — 7/7 — mythic
Vigilance // Destroy all non-Giant creatures. (Then exile this card. You may cast the creature later from exile.)

## Elven Farsight
{G} — Sorcery — common
Scry 3, then you may reveal the top card of your library. If a creature card is revealed this way, draw a card.

## Mycosynth Wellspring
{2} — Artifact — common
When this artifact enters or is put into a graveyard from the battlefield, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

## Wreck Remover
{4} — Artifact Creature — Construct — 3/4 — common
Whenever this creature enters or attacks, exile up to one target card from a graveyard. You gain 1 life.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Anurid Barkripper
{1}{G}{G} — Creature — Frog Beast — 2/2 — common
Threshold — This creature gets +2/+2 as long as there are seven or more cards in your graveyard.

## Cryptothrall
{4} — Artifact Creature — Construct — 3/3 — rare
Protector — Other artifact creatures you control have hexproof.

## Implode
{4}{R} — Sorcery — uncommon
Destroy target land.
Draw a card.

## Temporal Trespass
{8}{U}{U}{U} — Sorcery — mythic
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Take an extra turn after this one. Exile Temporal Trespass.

## Heroes' Podium
{5} — Legendary Artifact — rare
Each legendary creature you control gets +1/+1 for each other legendary creature you control.
{X}, {T}: Look at the top X cards of your library. You may reveal a legendary creature card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Chrome Dome
{2} — Artifact Creature — Robot Ninja — 1/3 — rare
Other artifact creatures you control get +1/+0.
{5}: Create a token that's a copy of another target artifact you control. That token gains haste. Sacrifice it at the beginning of the next end step.

## Strict Proctor
{1}{W} — Creature — Spirit Cleric — 1/3 — rare
Flying
Whenever a permanent entering causes a triggered ability to trigger, counter that ability unless its controller pays {2}.

## Captain's Defense
{W} — Instant — common
Target blocking creature gets +2/+2 until end of turn.
Draw a card.

## Ravenous Cosmozoan
{5}{R} — Creature — Fish — 3/3 — uncommon
This spell costs {1} less to cast for each noncreature, nonland card in your graveyard.
Flying, haste

## Stolen Vitality
{1}{R} — Instant — common
Target creature gets +3/+1 until end of turn. If it's your turn, that creature gains trample until end of turn. Otherwise, it gains first strike until end of turn. (A creature with trample can deal excess combat damage to the player or planeswalker it's attacking. A creature with first strike deals combat damage before creatures without first strike.)

## Inkfathom Witch
{1}{U/B} — Creature — Merfolk Wizard — 1/1 — uncommon
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
{2}{U}{B}: Each unblocked creature has base power and toughness 4/1 until end of turn.

## Juju Bubble
{1} — Artifact — uncommon
Cumulative upkeep {1} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
When you play a card, sacrifice this artifact.
{2}: You gain 1 life.

## Barrensteppe Siege
{2}{W}{B} — Enchantment — rare
As this enchantment enters, choose Abzan or Mardu.
• Abzan — At the beginning of your end step, put a +1/+1 counter on each creature you control.
• Mardu — At the beginning of your end step, if a creature died under your control this turn, each opponent sacrifices a creature of their choice.

## Soulbright Seeker
{R} — Creature — Elemental Sorcerer — 2/1 — uncommon
As an additional cost to cast this spell, behold an Elemental or pay {2}. (To behold an Elemental, choose an Elemental you control or reveal an Elemental card from your hand.)
{R}: Target creature you control gains trample until end of turn. If this is the third time this ability has resolved this turn, add {R}{R}{R}{R}.

## Metallurgeon
{1}{W} — Artifact Creature — Human Artificer — 1/2 — uncommon
{W}, {T}: Regenerate target artifact.

## Nezumi Cutthroat
{1}{B} — Creature — Rat Warrior — 2/1 — common
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
This creature can't block.

## Maelstrom Artisan // Rocket Volley
{1}{R}{R} // {1}{R} — Creature — Minotaur Sorcerer // Sorcery — 3/2 — rare
Haste
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Destroy target nonbasic land.

## Primordial Hydra
{X}{G}{G} — Creature — Hydra — 0/0 — mythic
This creature enters with X +1/+1 counters on it.
At the beginning of your upkeep, double the number of +1/+1 counters on this creature.
This creature has trample as long as it has ten or more +1/+1 counters on it.

## Mjölnir, Hammer of Thor
{3}{R} — Legendary Artifact — Equipment — mythic
When Mjölnir enters, it deals 4 damage to up to one target creature.
Double all damage equipped creature would deal.
Equip worthy {1} (A creature is worthy if it's a legendary non-Villain that's red and/or white.)
{2}{R}, Discard this card: It deals 2 damage to each creature.

## Font of Fertility
{G} — Enchantment — common
{1}{G}, Sacrifice this enchantment: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Fertile Ground
{1}{G} — Enchantment — Aura — common
Enchant land
Whenever enchanted land is tapped for mana, its controller adds an additional one mana of any color.

## Obscura Ascendancy
{W}{U}{B} — Enchantment — rare
Whenever you cast a spell, if its mana value is equal to 1 plus the number of soul counters on this enchantment, put a soul counter on this enchantment, then create a 2/2 white Spirit creature token with flying.
As long as there are five or more soul counters on this enchantment, Spirits you control get +3/+3.

## Squad Captain
{4}{W} — Creature — Human Soldier — 2/2 — common
Vigilance (Attacking doesn't cause this creature to tap.)
This creature enters with a +1/+1 counter on it for each other creature you control.

## Niambi, Faithful Healer
{1}{W}{U} — Legendary Creature — Human Cleric — 2/2 — rare
When Niambi enters, you may search your library and/or graveyard for a card named Teferi, Timebender, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Sequestered Stash
(no cost) — Land — uncommon
{T}: Add {C}.
{4}, {T}, Sacrifice this land: Mill five cards. Then you may put an artifact card from your graveyard on top of your library.

## Legion Conquistador
{2}{W} — Creature — Vampire Soldier — 2/2 — common
When this creature enters, you may search your library for any number of cards named Legion Conquistador, reveal them, put them into your hand, then shuffle.

## Lifegift
{2}{G} — Enchantment — rare
Whenever a land enters, you may gain 1 life.

## Glass Casket
{1}{W} — Artifact — uncommon
When this artifact enters, exile target creature an opponent controls with mana value 3 or less until this artifact leaves the battlefield.

## Charging Griffin
{3}{W} — Creature — Griffin — 2/2 — common
Flying (This creature can't be blocked except by creatures with flying or reach.)
Whenever this creature attacks, it gets +1/+1 until end of turn.

## Evendo Brushrazer
{2}{R} — Creature — Insect Warrior — 2/2 — rare
Whenever you sacrifice a nontoken permanent, exile the top card of your library.
During your turn, as long as you've sacrificed a nontoken permanent this turn, you may play cards exiled with this creature.
{T}, Sacrifice a land: Add {R}{R}.

## Stadium Vendors
{3}{R} — Creature — Goblin — 3/3 — common
When this creature enters, choose a player. That player adds two mana of any one color they choose.

## Order of the Mirror // Order of the Alabaster Host
{1}{U} — Creature — Human Knight // Creature — Phyrexian Knight — 2/1 — common
{3}{W/P}: Transform this creature. Activate only as a sorcery. ({W/P} can be paid with either {W} or 2 life.) // Whenever this creature becomes blocked by a creature, the blocking creature gets -1/-1 until end of turn.

## Kitsune Dawnblade
{4}{W} — Creature — Fox Samurai — 2/3 — common
Bushido 1 (Whenever this creature blocks or becomes blocked, it gets +1/+1 until end of turn.)
When this creature enters, you may tap target creature.

## Demonfire
{X}{R} — Sorcery — uncommon
Demonfire deals X damage to any target. If a creature dealt damage this way would die this turn, exile it instead.
Hellbent — If you have no cards in hand, this spell can't be countered and the damage can't be prevented.

## Trigon of Mending
{2} — Artifact — uncommon
This artifact enters with three charge counters on it.
{W}{W}, {T}: Put a charge counter on this artifact.
{2}, {T}, Remove a charge counter from this artifact: Target player gains 3 life.

## Mystic Repeal
{G} — Instant — uncommon
Put target enchantment on the bottom of its owner's library.

## Daredevil's Billy Club
{1}{R} — Artifact — Equipment — uncommon
When this Equipment enters, it deals 2 damage to any target and 1 damage to you.
Equipped creature gets +1/+0 and has menace. (It can't be blocked except by two or more creatures.)
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Vampire Envoy
{2}{B} — Creature — Vampire Cleric Ally — 1/4 — common
Flying
Whenever this creature becomes tapped, you gain 1 life.

## Glamermite
{2}{U} — Creature — Faerie Rogue — 2/2 — common
Flash
Flying
When this creature enters, choose one —
• Tap target creature.
• Untap target creature.

## Scythe Tiger
{G} — Creature — Cat — 3/2 — common
Shroud (This creature can't be the target of spells or abilities.)
When this creature enters, sacrifice it unless you sacrifice a land.

## Aegis of the Gods
{1}{W} — Enchantment Creature — Human Soldier — 2/1 — rare
You have hexproof. (You can't be the target of spells or abilities your opponents control.)

## Rune-Brand Juggler
{B}{R} — Creature — Human Shaman — 2/2 — uncommon
When this creature enters, suspect up to one target creature you control. (A suspected creature has menace and can't block.)
{3}{B}{R}, Sacrifice a suspected creature: Target creature gets -5/-5 until end of turn.

## Jadelight Spelunker
{X}{G} — Creature — Merfolk Scout — 1/1 — rare
When this creature enters, it explores X times. (To have it explore, reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on that creature, then put the card back or put it into your graveyard.)

## K'un-Lun Warrior
{1}{R} — Creature — Human Warrior Hero — 2/2 — common
When this creature enters, you may sacrifice an artifact or discard a card. If you do, draw a card.

## Plundering Predator
{4}{R} — Creature — Dragon — 3/3 — common
Flying
When this creature enters, you may discard a card. If you do, draw a card.

## Rakshasa Deathdealer
{B}{G} — Creature — Demon — 2/2 — rare
{B}{G}: This creature gets +2/+2 until end of turn.
{B}{G}: Regenerate this creature.

## Ob Nixilis, the Ascended
{5}{W}{W} — Legendary Creature — Angel — 4/4 — rare
Flying
When Ob Nixilis enters, destroy all tapped creatures your opponents control. You gain 1 life for each creature destroyed this way.
At the beginning of each end step, if you gained life this turn, create a 4/4 white Angel creature token with flying.

## Basilica Shepherd
{3}{W}{W} — Creature — Phyrexian Angel — 3/3 — common
Flying
When this creature enters, create two 1/1 colorless Phyrexian Mite artifact creature tokens with toxic 1 and "This token can't block." (Players dealt combat damage by them also get a poison counter.)

## Great Forest Druid
{1}{G} — Creature — Treefolk Druid — 0/4 — common
{T}: Add one mana of any color.

## Karfell Harbinger
{1}{U} — Creature — Zombie Wizard — 1/3 — common
{T}: Add {U}. Spend this mana only to foretell a card from your hand or cast an instant or sorcery spell.

## Anti-Magic Aura
{2}{U} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature can't be the target of spells and can't be enchanted by other Auras.

## Clay Revenant
{1} — Artifact Creature — Golem — 1/2 — common
This creature enters tapped.
{2}{B}: Return this card from your graveyard to your hand.

## Chariot of the Sun
{3} — Artifact — uncommon
{2}, {T}: Until end of turn, target creature you control gains flying and has base toughness 1.

## Sentry of the Underworld
{3}{W}{B} — Creature — Griffin Skeleton — 3/3 — uncommon
Flying, vigilance
{W}{B}, Pay 3 life: Regenerate this creature.

## Treacherous Greed
{1}{W}{B} — Instant — rare
As an additional cost to cast this spell, sacrifice a creature that dealt damage this turn.
Draw three cards. Each opponent loses 3 life and you gain 3 life.

## Cryoshatter
{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -5/-0.
When enchanted creature becomes tapped or is dealt damage, destroy it.

## Turbulent Dreams
{U}{U} — Sorcery — rare
As an additional cost to cast this spell, discard X cards.
Return X target nonland permanents to their owners' hands.

## Guardians of Oboro
{2}{U} — Creature — Moonfolk Samurai — 3/4 — common
Defender
Modified creatures you control can attack as though they didn't have defender. (Equipment, Auras you control, and counters are modifications.)

## Painful Lesson
{2}{B} — Sorcery — common
Target player draws two cards and loses 2 life.

## Toralf, God of Fury // Toralf's Hammer
{2}{R}{R} — Legendary Creature — God // Legendary Artifact — Equipment — 5/4 — mythic
Trample
Whenever a creature or planeswalker an opponent controls is dealt excess noncombat damage, Toralf deals damage equal to the excess to any target other than that permanent. // Equipped creature has "{1}{R}, {T}, Unattach Toralf's Hammer: It deals 3 damage to any target. Return Toralf's Hammer to its owner's hand."
Equipped creature gets +3/+0 as long as it's legendary.
Equip {1}{R}

## Slaughterhorn
{2}{G} — Creature — Beast — 3/2 — common
Bloodrush — {G}, Discard this card: Target attacking creature gets +3/+2 until end of turn.

## Wizard's Rockets
{1} — Artifact — common
This artifact enters tapped.
{X}, {T}, Sacrifice this artifact: Add X mana in any combination of colors.
When this artifact is put into a graveyard from the battlefield, draw a card.

## Ego Erasure
{2}{U} — Kindred Instant — Shapeshifter — uncommon
Changeling (This card is every creature type.)
Creatures target player controls get -2/-0 and lose all creature types until end of turn.

## Stinging Cave Crawler
{2}{B} — Creature — Insect Horror — 1/3 — uncommon
Deathtouch
Descend 4 — Whenever this creature attacks, if there are four or more permanent cards in your graveyard, you draw a card and you lose 1 life.

## Eradicator Valkyrie
{2}{B}{B} — Creature — Angel Berserker — 4/3 — mythic
Flying, lifelink, hexproof from planeswalkers
Boast — {1}{B}, Sacrifice a creature: Each opponent sacrifices a creature or planeswalker. (Activate only if this creature attacked this turn and only once each turn.)

## Etherium Pteramander
{B} — Artifact Creature — Salamander Drake — 1/1 — uncommon
Flying
This creature can block only creatures with flying.
{6}{B}: Adapt 4. This ability costs {1} less to activate for each other artifact you control. (If this creature has no +1/+1 counters on it, put four +1/+1 counters on it.)

## Temur War Shaman
{4}{G}{G} — Creature — Human Shaman — 4/5 — rare
When this creature enters, manifest the top card of your library. (Put that card onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)
Whenever a permanent you control is turned face up, if it's a creature, you may have it fight target creature you don't control.

## Doctor Doom, King of Latveria
{1}{U}{B}{R} — Legendary Creature — Human Noble Villain — 3/3 — mythic
Whenever you discard one or more land cards, each opponent loses 2 life.
At the beginning of combat on your turn, target Villain you control gains menace until end of turn. It connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

## Swerve
{U}{R} — Instant — uncommon
Change the target of target spell with a single target.

## Interceptor Mechan
{2}{B}{R} — Artifact Creature — Robot — 2/2 — uncommon
Flying
When this creature enters, return target artifact or creature card from your graveyard to your hand.
Void — At the beginning of your end step, if a nonland permanent left the battlefield this turn or a spell was warped this turn, put a +1/+1 counter on this creature.

## Council's Deliberation
{1}{U} — Instant — uncommon
Draw a card.
Whenever you scry, if you control an Island, you may exile this card from your graveyard. If you do, draw a card.

## Maestros' Totally Safe Hideout
(no cost) — Land — rare
Land casualty 2 (As this land enters, you may sacrifice a creature with power 2 or greater. If you do, create a token that's a copy of this land.)
Maestros' Totally Safe Hideout enters the battlefield tapped.
{T}: Add {U}, {B}, or {R}.
