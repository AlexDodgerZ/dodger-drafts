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

## Peek
{U} — Instant — common
Look at target player's hand.
Draw a card.

## Entropic Specter
{3}{B}{B} — Creature — Specter Spirit — */* — rare
Flying
As this creature enters, choose an opponent.
Entropic Specter's power and toughness are each equal to the number of cards in the chosen player's hand.
Whenever this creature deals damage to a player, that player discards a card.

## Cleric of Chill Depths
{1}{U} — Creature — Merfolk Cleric — 1/3 — common
Whenever this creature blocks a creature, that creature doesn't untap during its controller's next untap step.

## Prison Barricade
{1}{W} — Creature — Wall — 1/3 — common
Defender (This creature can't attack.)
Kicker {1}{W} (You may pay an additional {1}{W} as you cast this spell.)
If this creature was kicked, it enters with a +1/+1 counter on it and with "This creature can attack as though it didn't have defender."

## Eliminate
{1}{B} — Instant — uncommon
Destroy target creature or planeswalker with mana value 3 or less.

## Assert Perfection
{1}{G} — Sorcery — common
Target creature you control gets +1/+0 until end of turn. It deals damage equal to its power to up to one target creature an opponent controls.

## Mistmeadow Council
{4}{G} — Creature — Kithkin Advisor — 4/3 — common
This spell costs {1} less to cast if you control a Kithkin.
When this creature enters, draw a card.

## Rally to Battle
{3}{W} — Instant — uncommon
Creatures you control get +1/+3 until end of turn. Untap them.

## Gideon's Sacrifice
{W} — Instant — common
Choose a creature or planeswalker you control. All damage that would be dealt this turn to you and permanents you control is dealt to the chosen permanent instead (if it's still on the battlefield).

## Bog Wreckage
(no cost) — Land — common
This land enters tapped.
{T}: Add {B}.
{T}, Sacrifice this land: Add one mana of any color.

## Brutal Hordechief
{3}{B} — Creature — Orc Warrior — 3/3 — mythic
Whenever a creature you control attacks, defending player loses 1 life and you gain 1 life.
{3}{R/W}{R/W}: Creatures your opponents control block this turn if able, and you choose how those creatures block.

## Zombie Scavengers
{2}{B} — Creature — Zombie — 3/1 — common
Exile the top creature card of your graveyard: Regenerate this creature.

## Jungle Patrol
{3}{G} — Creature — Human Soldier — 3/2 — rare
{1}{G}, {T}: Create a 0/1 green Wall creature token with defender named Wood.
Sacrifice a token named Wood: Add {R}.

## Feed the Swarm
{1}{B} — Sorcery — common
Destroy target creature or enchantment an opponent controls. You lose life equal to that permanent's mana value.

## Jolrael, Empress of Beasts
{3}{G}{G} — Legendary Creature — Human Spellshaper — 3/3 — special
{2}{G}, {T}, Discard two cards: All lands target player controls become 3/3 creatures until end of turn. They're still lands.

## Kami of False Hope
{W} — Creature — Spirit — 1/1 — common
Sacrifice this creature: Prevent all combat damage that would be dealt this turn.

## Tomb Tyrant
{3}{B} — Creature — Zombie Noble — 3/3 — rare
Other Zombies you control get +1/+1.
{2}{B}, {T}, Sacrifice a creature: Return a Zombie creature card at random from your graveyard to the battlefield. Activate only during your turn and only if there are at least three Zombie creature cards in your graveyard.

## Weird Harvest
{X}{G}{G} — Sorcery — rare
Each player may search their library for up to X creature cards, reveal those cards, put them into their hand, then shuffle.

## Delney, Streetwise Lookout
{2}{W} — Legendary Creature — Human Scout — 2/2 — mythic
Creatures you control with power 2 or less can't be blocked by creatures with power 3 or greater.
If a triggered ability of a creature you control with power 2 or less triggers, that ability triggers an additional time.

## Rocket-Powered Goblin Glider
{3} — Artifact — Equipment — rare
When this Equipment enters, if it was cast from your graveyard, attach it to target creature you control.
Equipped creature gets +2/+0 and has flying and haste.
Equip {2}
Mayhem {2}

## Eerie Gravestone
{2} — Artifact — common
When this artifact enters, draw a card.
{1}{B}, Sacrifice this artifact: Mill four cards. You may put a creature card from among them into your hand. (To mill four cards, put the top four cards of your library into your graveyard.)

## Koth of the Homestead
{2}{W} — Legendary Creature — Human Citizen — 2/3 — uncommon
Landfall — Whenever a land you control enters, you gain 1 life.
Whenever a Plains you control enters, put a +1/+1 counter on target creature.

## Swelter
{3}{R} — Sorcery — uncommon
Swelter deals 2 damage to each of two target creatures.

## Giant Ladybug
{2}{G} — Creature — Insect — 4/1 — common
Reach
When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

## Llanowar Elite
{G} — Creature — Elf — 1/1 — common
Kicker {8} (You may pay an additional {8} as you cast this spell.)
Trample
If this creature was kicked, it enters with five +1/+1 counters on it.

## Platypus-Bear
{1}{G/U} — Creature — Platypus Bear — 2/3 — common
Defender
When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)
As long as there is a Lesson card in your graveyard, this creature can attack as though it didn't have defender.

## Poet's Quill
{1}{B} — Artifact — Equipment — rare
When this Equipment enters, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)
Equipped creature gets +1/+1 and has lifelink.
Equip {1}{B}

## Abzan Battle Priest
{3}{W} — Creature — Human Cleric — 3/2 — uncommon
Outlast {W} ({W}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
Each creature you control with a +1/+1 counter on it has lifelink.

## Splinter
{2}{G}{G} — Sorcery — uncommon
Exile target artifact. Search its controller's graveyard, hand, and library for all cards with the same name as that artifact and exile them. Then that player shuffles.

## Reunion of the House
{5}{W}{W} — Sorcery — rare
Return any number of target creature cards with total power 10 or less from your graveyard to the battlefield. Exile Reunion of the House.

## Inexorable Tide
{3}{U}{U} — Enchantment — rare
Whenever you cast a spell, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Loxodon Gatekeeper
{2}{W}{W} — Creature — Elephant Soldier — 2/3 — rare
Artifacts, creatures, and lands your opponents control enter tapped.

## Might of Old Krosa
{G} — Instant — common
Target creature gets +2/+2 until end of turn. If you cast this spell during your main phase, that creature gets +4/+4 until end of turn instead.

## Take to the Streets
{4}{G} — Sorcery — uncommon
Creatures you control get +2/+2 until end of turn. Citizens you control get an additional +1/+1 and gain vigilance until end of turn.

## Arcum Dagsson
{3}{U} — Legendary Creature — Human Artificer — 2/2 — mythic
{T}: Target artifact creature's controller sacrifices it. That player may search their library for a noncreature artifact card, put it onto the battlefield, then shuffle.

## Befriending the Moths // Imperial Moth
{3}{W} — Enchantment — Saga // Enchantment Creature — Insect — common
(As this Saga enters and after your draw step, add a lore counter.)
I, II — Target creature you control gets +1/+1 and gains flying until end of turn.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Flying

## Knockout Blow
{2}{W} — Instant — uncommon
This spell costs {2} less to cast if it targets a red creature.
Knockout Blow deals 4 damage to target attacking or blocking creature and you gain 2 life.

## Creeping Chill
{3}{B} — Sorcery — uncommon
Creeping Chill deals 3 damage to each opponent and you gain 3 life.
When Creeping Chill is put into your graveyard from your library, you may exile it. If you do, Creeping Chill deals 3 damage to each opponent and you gain 3 life.

## Groundskeeper
{G} — Creature — Human Druid — 1/1 — uncommon
{1}{G}: Return target basic land card from your graveyard to your hand.

## Witch-Maw Nephilim
{G}{W}{U}{B} — Creature — Nephilim — 1/1 — rare
Whenever you cast a spell, you may put two +1/+1 counters on this creature.
Whenever this creature attacks, it gains trample until end of turn if its power is 10 or greater.

## Gorilla Pack
{2}{G} — Creature — Ape — 3/3 — common
This creature can't attack unless defending player controls a Forest.
When you control no Forests, sacrifice this creature.

## Steelclad Spirit
{1}{U} — Creature — Spirit — 3/3 — common
Defender
Whenever an enchantment you control enters, this creature can attack this turn as though it didn't have defender.

## Wanderer's Intervention
{1}{W} — Instant — common
Wanderer's Intervention deals 4 damage to target attacking or blocking creature.

## Ugin's Conjurant
{X} — Creature — Spirit Monk — 0/0 — uncommon
This creature enters with X +1/+1 counters on it.
If damage would be dealt to this creature while it has a +1/+1 counter on it, prevent that damage and remove that many +1/+1 counters from this creature.

## Glimmering Angel
{3}{W} — Creature — Angel — 2/2 — common
Flying
{U}: This creature gains shroud until end of turn. (It can't be the target of spells or abilities.)

## Khaaaaaaaaaaaannn!
{X}{R} — Instant — uncommon
Khaaaaaaaaaaaannn! deals twice X damage to target creature. If that creature would die this turn, exile it instead.

## Chimil, the Inner Sun
{6} — Legendary Artifact — mythic
Spells you control can't be countered.
At the beginning of your end step, discover 5. (Exile cards from the top of your library until you exile a nonland card with mana value 5 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Garruk's Uprising
{2}{G} — Enchantment — uncommon
When this enchantment enters, if you control a creature with power 4 or greater, draw a card.
Creatures you control have trample. (Each of those creatures can deal excess combat damage to the player or planeswalker it's attacking.)
Whenever a creature you control with power 4 or greater enters, draw a card.

## Dragon's Rage Channeler
{R} — Creature — Human Shaman — 1/1 — uncommon
Whenever you cast a noncreature spell, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)
Delirium — As long as there are four or more card types among cards in your graveyard, this creature gets +2/+2, has flying, and attacks each combat if able.

## Giant Cindermaw
{2}{R} — Creature — Dinosaur Beast — 4/3 — uncommon
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
Players can't gain life.

## Dazzling Lights
{U} — Instant — common
Target creature gets -3/-0 until end of turn.
Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Corpse Cobble
{U}{B} — Instant — uncommon
As an additional cost to cast this spell, sacrifice any number of creatures.
Create an X/X blue and black Zombie creature token with menace, where X is the total power of the sacrificed creatures.
Flashback {3}{U}{B} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

## Ensouled Scimitar
{3} — Artifact — Equipment — uncommon
{3}: This artifact becomes a 1/5 Spirit artifact creature with flying until end of turn. (Equipment that's a creature can't equip a creature.)
Equipped creature gets +1/+5.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Colossal Growth
{1}{G} — Instant — common
Kicker {R} (You may pay an additional {R} as you cast this spell.)
Target creature gets +3/+3 until end of turn. If this spell was kicked, instead that creature gets +4/+4 and gains trample and haste until end of turn.

## Gnottvold Hermit // Chrome Host Hulk
{3}{G} — Creature — Troll // Creature — Phyrexian Troll — 4/4 — uncommon
{5}{U/P}: Transform this creature. Activate only as a sorcery. ({U/P} can be paid with either {U} or 2 life.) // Whenever this creature attacks, up to one other target creature has base power and toughness 5/5 until end of turn.

## Seize the Initiative
{W} — Instant — common
Target creature gets +1/+1 and gains first strike until end of turn.

## Mirror-Sigil Sergeant
{5}{W} — Creature — Rhino Soldier — 4/4 — mythic
Trample
At the beginning of your upkeep, if you control a blue permanent, you may create a token that's a copy of this creature.

## Sisay's Ring
{4} — Artifact — common
{T}: Add {C}{C}.

## Ranger Class
{1}{G} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
When this Class enters, create a 2/2 green Wolf creature token.
{1}{G}: Level 2
Whenever you attack, put a +1/+1 counter on target attacking creature.
{3}{G}: Level 3
You may look at the top card of your library any time.
You may cast creature spells from the top of your library.

## Solid Ground
{3}{G} — Enchantment — uncommon
When this enchantment enters, earthbend 3. (Target land you control becomes a 0/0 creature with haste that's still a land. Put three +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)
If one or more +1/+1 counters would be put on a permanent you control, that many plus one +1/+1 counters are put on it instead.

## Oath of Kaya
{1}{W}{B} — Legendary Enchantment — rare
When Oath of Kaya enters, it deals 3 damage to any target and you gain 3 life.
Whenever an opponent attacks a planeswalker you control with one or more creatures, Oath of Kaya deals 2 damage to that player and you gain 2 life.

## Curse of Inertia
{2}{U} — Enchantment — Aura Curse — uncommon
Enchant player
Whenever a player attacks enchanted player with one or more creatures, that attacking player may tap or untap target permanent of their choice.

## Doc Ock's Tentacles
{1} — Artifact — Equipment — rare
Whenever a creature you control with mana value 5 or greater enters, you may attach this Equipment to it.
Equipped creature gets +4/+4.
Equip {5}

## Dreamstone Hedron
{6} — Artifact — uncommon
{T}: Add {C}{C}{C}.
{3}, {T}, Sacrifice this artifact: Draw three cards.

## A Good Day to Die
{B} — Instant — common
Target creature gets +2/+0 until end of turn. When that creature dies this turn, you draw a card.

## Metalwork Colossus
{11} — Artifact Creature — Construct — 10/10 — rare
This spell costs {X} less to cast, where X is the total mana value of noncreature artifacts you control.
Sacrifice two artifacts: Return this card from your graveyard to your hand.

## Salvage Drone
{U} — Creature — Eldrazi Drone — 1/1 — common
Devoid (This card has no color.)
Ingest (Whenever this creature deals combat damage to a player, that player exiles the top card of their library.)
When this creature dies, you may draw a card. If you do, discard a card.

## Disciple of the Vault
{B} — Creature — Human Cleric — 1/1 — uncommon
Whenever an artifact is put into a graveyard from the battlefield, you may have target opponent lose 1 life.

## Wand of the Elements
{4} — Artifact — rare
{T}, Sacrifice an Island: Create a 2/2 blue Elemental creature token with flying.
{T}, Sacrifice a Mountain: Create a 3/3 red Elemental creature token.

## Selfless Spirit
{1}{W} — Creature — Spirit Cleric — 2/1 — rare
Flying
Sacrifice this creature: Creatures you control gain indestructible until end of turn.

## Sandstorm Salvager
{2}{G} — Creature — Human Artificer — 1/1 — mythic
When this creature enters, create a 3/3 colorless Golem artifact creature token.
{2}, {T}: Put a +1/+1 counter on each creature token you control. They gain trample until end of turn.

## The Master, Transcendent
{1}{B}{G}{U} — Legendary Artifact Creature — Mutant — 2/4 — mythic
When The Master enters, target player gets two rad counters.
{T}: Put target creature card in a graveyard that was milled this turn onto the battlefield under your control. It's a green Mutant with base power and toughness 3/3. (It loses its other colors and creature types.)

## Mox Tantalite
(no cost) — Artifact — mythic
Suspend 3—{0} (Rather than cast this card from your hand, pay {0} and exile it with three time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)
{T}: Add one mana of any color.

## Free Borg Revolutionaries
{3}{W}{W} — Artifact Creature — Borg Rebel — 4/5 — common
When this creature enters, creatures you control get +1/+1 until end of turn.
Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Ob Nixilis, the Adversary
{1}{B}{R} — Legendary Planeswalker — Nixilis — mythic
Casualty X. The copy isn't legendary and has starting loyalty X. (As you cast this spell, you may sacrifice a creature with power X. When you do, copy this spell. The copy becomes a token.)
+1: Each opponent loses 2 life unless they discard a card. If you control a Demon or Devil, you gain 2 life.
−2: Create a 1/1 red Devil creature token with "When this token dies, it deals 1 damage to any target."
−7: Target player draws seven cards and loses 7 life.

## Ma Chao, Western Warrior
{3}{R}{R} — Legendary Creature — Human Soldier Warrior — 3/3 — rare
Horsemanship (This creature can't be blocked except by creatures with horsemanship.)
Whenever Ma Chao attacks alone, it can't be blocked this combat.

## Shower of Sparks
{R} — Instant — common
Shower of Sparks deals 1 damage to target creature and 1 damage to target player or planeswalker.

## Mesa Enchantress
{1}{W}{W} — Creature — Human Druid — 0/2 — rare
Whenever you cast an enchantment spell, you may draw a card.

## Rescue Leopard
{2}{R} — Creature — Cat — 4/2 — common
Whenever this creature becomes tapped, you may discard a card. If you do, draw a card.

## Psychic Trance
{2}{U}{U} — Instant — rare
Until end of turn, Wizards you control gain "{T}: Counter target spell."

## Soratami Savant
{2}{U}{U} — Creature — Moonfolk Wizard — 2/2 — uncommon
Flying
{3}, Return a land you control to its owner's hand: Counter target spell unless its controller pays {3}.

## Natural End
{2}{G} — Instant — common
Destroy target artifact or enchantment. You gain 3 life.

## Cloud, Ex-SOLDIER
{2}{R}{G}{W} — Legendary Creature — Human Soldier Mercenary — 4/4 — mythic
Haste
When Cloud enters, attach up to one target Equipment you control to it.
Whenever Cloud attacks, draw a card for each equipped attacking creature you control. Then if Cloud has power 7 or greater, create two Treasure tokens.

## Enduring Angel // Angelic Enforcer
{2}{W}{W}{W} — Creature — Angel // Creature — Angel — 3/3 — mythic
Flying, double strike
You have hexproof.
If your life total would be reduced to 0 or less, instead transform this creature and your life total becomes 3. Then if this creature didn't transform this way, you lose the game. // Flying
You have hexproof.
Angelic Enforcer's power and toughness are each equal to your life total.
Whenever this creature attacks, double your life total.

## Daggersail Aeronaut
{3}{R} — Creature — Goblin — 3/2 — common
During your turn, this creature has flying.

## Children of Korlis
{W} — Creature — Human Rebel Cleric — 1/1 — common
Sacrifice this creature: You gain life equal to the life you've lost this turn. (Damage causes loss of life.)

## Gyruda, Doom of Depths
{4}{U/B}{U/B} — Legendary Creature — Demon Kraken — 6/6 — rare
Companion — Your starting deck contains only cards with even mana values. (If this card is your chosen companion, you may put it into your hand from outside the game for {3} as a sorcery.)
When Gyruda enters, each player mills four cards. Put a creature card with an even mana value from among the milled cards onto the battlefield under your control.

## Thunder Strike
{1}{R} — Instant — common
Target creature gets +2/+0 and gains first strike until end of turn. (It deals combat damage before creatures without first strike.)

## Storm Fleet Spy
{2}{U} — Creature — Human Pirate — 2/2 — uncommon
Raid — When this creature enters, if you attacked this turn, draw a card.

## Slitherwisp
{U}{B}{B} — Creature — Elemental Nightmare — 3/2 — rare
Flash
Whenever you cast another spell that has flash, you draw a card and each opponent loses 1 life.

## Embrace the Unknown
{2}{R} — Sorcery — rare
Exile the top two cards of your library. Until the end of your next turn, you may play those cards.
Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

## War-Trained Slasher
{3}{R} — Creature — Wolverine Dinosaur — 4/3 — common
Menace (This creature can't be blocked except by two or more creatures.)
Whenever this creature attacks a battle, double its power until end of turn.

## Cinderheart Giant
{5}{R}{R} — Creature — Giant Berserker — 7/6 — common
Trample
When this creature dies, it deals 7 damage to a creature an opponent controls chosen at random.

## Spot, Felis catus
{2}{W} — Legendary Creature — Cat — 1/1 — rare
Whenever Spot or another nontoken legendary permanent you control enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
{4}, Sacrifice a Food: Destroy target artifact.

## Coordinated Clobbering
{G} — Sorcery — uncommon
Tap one or two target untapped creatures you control. They each deal damage equal to their power to target creature an opponent controls.

## Nissa's Renewal
{5}{G} — Sorcery — rare
Search your library for up to three basic land cards, put them onto the battlefield tapped, then shuffle. You gain 7 life.

## Scourge of the Nobilis
{2}{R/W} — Enchantment — Aura — common
Enchant creature
As long as enchanted creature is red, it gets +1/+1 and has "{R/W}: This creature gets +1/+0 until end of turn."
As long as enchanted creature is white, it gets +1/+1 and has lifelink. (Damage dealt by the creature also causes its controller to gain that much life.)

## Traveling Botanist
{1}{G} — Creature — Dog Scout — 2/3 — uncommon
Whenever this creature becomes tapped, look at the top card of your library. If it's a land card, you may reveal it and put it into your hand. If you don't put the card into your hand, you may put it into your graveyard.

## Treasure Hunter
{2}{W} — Creature — Human — 2/2 — uncommon
When this creature enters, you may return target artifact card from your graveyard to your hand.

## Axgard Braggart
{3}{W} — Creature — Dwarf Warrior — 3/3 — common
Boast — {1}{W}: Untap this creature. Put a +1/+1 counter on it. (Activate only if this creature attacked this turn and only once each turn.)

## Master of Diversion
{2}{W} — Creature — Human Scout — 2/2 — common
Whenever this creature attacks, tap target creature defending player controls.

## Relentless Dead
{B}{B} — Creature — Zombie — 2/2 — mythic
Menace (This creature can't be blocked except by two or more creatures.)
When this creature dies, you may pay {B}. If you do, return it to its owner's hand.
When this creature dies, you may pay {X}. If you do, return another target Zombie creature card with mana value X from your graveyard to the battlefield.

## Rending Flame
{2}{R} — Instant — uncommon
Rending Flame deals 5 damage to target creature or planeswalker. If that permanent is a Spirit, Rending Flame also deals 2 damage to that permanent's controller.

## Crumbling Colossus
{5} — Artifact Creature — Golem — 7/4 — uncommon
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
When this creature attacks, sacrifice it at end of combat.

## Cloud Pirates
{U} — Creature — Human Pirate — 1/1 — common
Flying
This creature can block only creatures with flying.

## Ultron the Annihilator
{3}{B}{B} — Legendary Artifact Creature — Robot Villain — 3/4 — mythic
Flying
Whenever Ultron enters or attacks, create a 2/2 colorless Robot Villain artifact creature token.
Whenever another artifact is put into your graveyard from the battlefield or an artifact card is put into your graveyard from anywhere other than the battlefield, each opponent loses 1 life.

## Restoration Seminar
{5}{W}{W} — Sorcery — Lesson — mythic
Return target nonland permanent card from your graveyard to the battlefield.
Paradigm (Then exile this spell. After you first resolve a spell with this name, you may cast a copy of it from exile without paying its mana cost at the beginning of each of your first main phases.)

## Nissa's Revelation
{5}{G}{G} — Sorcery — rare
Scry 5, then reveal the top card of your library. If it's a creature card, you draw cards equal to its power and you gain life equal to its toughness.

## Splash Portal
{U} — Sorcery — uncommon
Exile target creature you control, then return it to the battlefield under its owner's control. If that creature is a Bird, Frog, Otter, or Rat, draw a card.

## Jade Orb of Dragonkind
{2}{G} — Artifact — common
{T}: Add {G}. When you spend this mana to cast a Dragon creature spell, it enters with an additional +1/+1 counter on it and gains hexproof until your next turn. (It can't be the target of spells or abilities your opponents control.)

## Rush of Dread
{1}{B}{B} — Sorcery — rare
Spree (Choose one or more additional costs.)
+ {1} — Target opponent sacrifices half the creatures they control of their choice, rounded up.
+ {2} — Target opponent discards half the cards in their hand, rounded up.
+ {2} — Target opponent loses half their life, rounded up.

## Fugitive of the Judoon
{4}{G} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Create a 1/1 white Human creature token with ward {2} and a 4/4 white Alien Rhino creature token.
II — Investigate.
III — You may exile a Human you control and an artifact you control. If you do, search your library for a Doctor card, put it onto the battlefield, then shuffle.

## Penance Stare
{W} — Instant — uncommon
Destroy target attacking creature with mana value 3 or less.

## Tunnel Rats
{1}{B} — Creature — Rat — 2/2 — common
{4}{B}: Return this card from your graveyard to the battlefield tapped.

## Perigee Beckoner
{4}{B} — Creature — Horror — 4/5 — common
When this creature enters, until end of turn, another target creature you control gets +2/+0 and gains "When this creature dies, return it to the battlefield tapped under its owner's control."
Warp {1}{B} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Spincrusher
{2} — Artifact Creature — Construct — 0/2 — uncommon
Whenever this creature blocks, put a +1/+1 counter on it.
Remove a +1/+1 counter from this creature: This creature can't be blocked this turn.

## Historian's Wisdom
{2}{G} — Enchantment — Aura — uncommon
Enchant artifact or creature
When this Aura enters, if enchanted permanent is a creature with the greatest power among creatures on the battlefield, draw a card.
As long as enchanted permanent is a creature, it gets +2/+1.

## Shrivel
{1}{B} — Sorcery — common
All creatures get -1/-1 until end of turn.

## Narcissism
{2}{G} — Enchantment — uncommon
{G}, Discard a card: Target creature gets +2/+2 until end of turn.
{G}, Sacrifice this enchantment: Target creature gets +2/+2 until end of turn.

## The Birth of Meletis
{1}{W} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Search your library for a basic Plains card, reveal it, put it into your hand, then shuffle.
II — Create a 0/4 colorless Wall artifact creature token with defender.
III — You gain 2 life.

## Relic Runner
{1}{U} — Creature — Human Rogue — 2/1 — common
This creature can't be blocked if you've cast a historic spell this turn. (Artifacts, legendaries, and Sagas are historic.)

## Indomitable Will
{1}{W} — Enchantment — Aura — common
Flash (You may cast this spell any time you could cast an instant.)
Enchant creature
Enchanted creature gets +1/+2.

## Troubling Tribbles
{2}{W} — Creature — Tribble — 0/1 — rare
This creature can't block.
At the beginning of your upkeep, create a token that's a copy of this creature.

## Parapet
{1}{W} — Enchantment — common
You may cast this spell as though it had flash. If you cast it any time a sorcery couldn't have been cast, the controller of the permanent it becomes sacrifices it at the beginning of the next cleanup step.
Creatures you control get +0/+1.

## Beast Mode
{1}{G} — Instant — common
Teamwork 1 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 1 or more.)
Target creature gets +2/+2 and gains trample until end of turn. Also put a +1/+1 counter on that creature if this spell was cast using teamwork.

## Flamewave Invoker
{2}{R} — Creature — Goblin Mutant — 2/2 — uncommon
{7}{R}: This creature deals 5 damage to target player or planeswalker.

## Armaggon, Future Shark
{6}{B}{B} — Legendary Creature — Shark Horror Mutant — 9/6 — rare
Flash
When Armaggon enters, destroy up to three target creatures.

## Lightning Javelin
{3}{R} — Sorcery — common
Lightning Javelin deals 3 damage to any target. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## The Cauldron of Eternity
{10}{B}{B} — Legendary Artifact — mythic
This spell costs {2} less to cast for each creature card in your graveyard.
Whenever a creature you control dies, put it on the bottom of its owner's library.
{2}{B}, {T}, Pay 2 life: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.

## Vault 101: Birthday Party
{3}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Create a 1/1 white Human Soldier creature token and a Food token. (A Food token is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
II, III — You may put an Aura or Equipment card from your hand or graveyard onto the battlefield. If an Equipment is put onto the battlefield this way, you may attach it to a creature you control.

## Kessig Wolf
{2}{R} — Creature — Wolf — 3/1 — common
{1}{R}: This creature gains first strike until end of turn.

## The Face of Boe
{1}{U}{R}{W} — Legendary Creature — Alien Advisor — 0/4 — rare
{T}: You may cast a spell with suspend from your hand. If you do, pay its suspend cost rather than its mana cost. Activate only as a sorcery.

## The Akroan War
{3}{R} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Gain control of target creature for as long as this Saga remains on the battlefield.
II — Until your next turn, creatures your opponents control attack each combat if able.
III — Each tapped creature deals damage to itself equal to its power.

## Wight of the Reliquary
{B}{G} — Creature — Zombie Knight — 2/2 — rare
Vigilance
This creature gets +1/+1 for each creature card in your graveyard.
{T}, Sacrifice another creature: Search your library for a land card, put it onto the battlefield tapped, then shuffle.

## Alacrian Jaguar
{4}{G} — Creature — Cat Mount — 4/4 — common
Vigilance
Whenever this creature attacks while saddled, it gets +2/+2 until end of turn.
Saddle 1 (Tap any number of other creatures you control with total power 1 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Guul Draz Vampire
{B} — Creature — Vampire Rogue — 1/1 — common
As long as an opponent has 10 or less life, this creature gets +2/+1 and has intimidate. (It can't be blocked except by artifact creatures and/or creatures that share a color with it.)

## Inquisition of Kozilek
{B} — Sorcery — uncommon
Target player reveals their hand. You choose a nonland card from it with mana value 3 or less. That player discards that card.

## Revenge of Ravens
{3}{B} — Enchantment — uncommon
Whenever a creature attacks you or a planeswalker you control, that creature's controller loses 1 life and you gain 1 life.

## Pack's Favor
{2}{G} — Instant — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Target creature gets +3/+3 until end of turn.

## Kessig Cagebreakers
{4}{G} — Creature — Human Rogue — 3/4 — rare
Whenever this creature attacks, create a 2/2 green Wolf creature token that's tapped and attacking for each creature card in your graveyard.

## Bitterblade Warrior
{1}{G} — Creature — Jackal Warrior — 2/2 — common
You may exert this creature as it attacks. When you do, it gets +1/+0 and gains deathtouch until end of turn. (An exerted creature won't untap during your next untap step.)

## Rift Sower
{2}{G} — Creature — Elf Druid — 1/3 — common
{T}: Add one mana of any color.
Suspend 2—{G} (Rather than cast this card from your hand, you may pay {G} and exile it with two time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)

## Courser of Kruphix
{1}{G}{G} — Enchantment Creature — Centaur — 2/4 — rare
Play with the top card of your library revealed.
You may play lands from the top of your library.
Landfall — Whenever a land you control enters, you gain 1 life.

## Scent of Nightshade
{1}{B} — Instant — common
Reveal any number of black cards in your hand. Target creature gets -X/-X until end of turn, where X is the number of cards revealed this way.

## Laquatus's Disdain
{1}{U} — Instant — uncommon
Counter target spell cast from a graveyard.
Draw a card.

## Dose of Dawnglow
{4}{B} — Instant — uncommon
Return target creature card from your graveyard to the battlefield. Then if it isn't your main phase, blight 2. (Put two -1/-1 counters on a creature you control.)

## Muldrotha, the Gravetide
{3}{B}{G}{U} — Legendary Creature — Elemental Avatar — 6/6 — mythic
During each of your turns, you may play a land and cast a permanent spell of each permanent type from your graveyard. (If a card has multiple permanent types, choose one as you play it.)

## Metallic Mastery
{2}{R} — Sorcery — uncommon
Gain control of target artifact until end of turn. Untap that artifact. It gains haste until end of turn.

## Lazotep Sliver
{3}{B} — Creature — Zombie Sliver — 4/4 — rare
Sliver creatures you control have afflict 2. (Whenever a creature with afflict 2 becomes blocked, defending player loses 2 life.)
Whenever a nontoken Sliver you control dies, amass Slivers 2. (Put two +1/+1 counters on an Army you control. It's also a Sliver. If you don't control an Army, create a 0/0 black Sliver Army creature token first.)

## Patch Up
{2}{W} — Sorcery — uncommon
Return up to three target creature cards with total mana value 3 or less from your graveyard to the battlefield.

## Multiclass Baldric
{1} — Artifact — Equipment — rare
Equipped creature has lifelink if you control a Cleric, deathtouch if you control a Rogue, haste if you control a Warrior, and flying if you control a Wizard.
As long as you have a full party, prevent all damage that would be dealt to equipped creature.
Equip {2}

## Aid from the Cowl
{3}{G}{G} — Enchantment — rare
Revolt — At the beginning of your end step, if a permanent left the battlefield under your control this turn, reveal the top card of your library. If it's a permanent card, you may put it onto the battlefield. Otherwise, you may put it on the bottom of your library.

## Boartusk Liege
{1}{R/G}{R/G}{R/G} — Creature — Goblin Knight — 3/4 — rare
Trample
Other red creatures you control get +1/+1.
Other green creatures you control get +1/+1.

## Radha's Firebrand
{1}{R} — Creature — Human Warrior — 3/1 — rare
Whenever this creature attacks, target creature defending player controls with power less than this creature's power can't block this turn.
Domain — {5}{R}: This creature gets +2/+2 until end of turn. This ability costs {1} less to activate for each basic land type among lands you control. Activate only once each turn.

## Captain Kathryn Janeway
{3}{G} — Legendary Creature — Human Officer — 2/3 — mythic
You may play an additional land on each of your turns.
Whenever Captain Janeway or another creature you control enters, that creature explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on the creature, then put the card back or put it into your graveyard.)

## Brink of Disaster
{2}{B}{B} — Enchantment — Aura — common
Enchant creature or land
When enchanted permanent becomes tapped, destroy it.

## Expansion Algorithm
{X}{U}{U} — Sorcery — rare
Proliferate X times. (To proliferate, choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Drinker of Sorrow
{2}{B} — Creature — Horror — 5/3 — rare
This creature can't block.
Whenever this creature deals combat damage, sacrifice a permanent.

## Torment
{1}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -3/-0.

## Thorin Oakenshield
{R}{W} — Legendary Creature — Dwarf Noble — 3/2 — uncommon
Trample
Storied (If you control three or more artifacts, legendaries, and/or Sagas, you have an enduring story for the rest of the game.)
As long as you have an enduring story, artifacts and creatures you control have ward {1}.

## Lorehold, the Historian
{3}{R}{W} — Legendary Creature — Elder Dragon — 5/5 — mythic
Flying, haste
Each instant and sorcery card in your hand has miracle {2}. (You may cast a card for its miracle cost when you draw it if it's the first card you drew this turn.)
At the beginning of each opponent's upkeep, you may discard a card. If you do, draw a card.

## Ultimate Price
{1}{B} — Instant — uncommon
Destroy target monocolored creature.

## Spell Shrivel
{2}{U} — Instant — common
Devoid (This card has no color.)
Counter target spell unless its controller pays {4}. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.

## Fractal Mascot
{4}{G}{U} — Creature — Fractal Elk — 6/6 — common
Trample
When this creature enters, tap target creature an opponent controls. Put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Pitiless Pontiff
{W}{B} — Creature — Vampire Cleric — 2/2 — uncommon
{1}, Sacrifice another creature: This creature gains deathtouch and indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Revoke Privileges
{2}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack, block, or crew Vehicles.

## Rabid Bloodsucker
{4}{B} — Creature — Vampire — 3/2 — common
Flying (This creature can't be blocked except by creatures with flying or reach.)
When this creature enters, each player loses 2 life.

## Ruin Grinder
{5}{R} — Artifact Creature — Construct — 7/4 — rare
Menace
When this creature dies, each player may discard their hand and draw seven cards.
Mountaincycling {2} ({2}, Discard this card: Search your library for a Mountain card, reveal it, put it into your hand, then shuffle.)

## Big Bertha
{X}{G} — Legendary Creature — Mutant Hero — 1/1 — uncommon
Vigilance
Big Bertha enters with X +1/+1 counters on her.
{1}{G}, {T}: Put a +1/+1 counter on Big Bertha.

## Arnyn, Deathbloom Botanist
{2}{B} — Legendary Creature — Vampire Druid — 2/2 — uncommon
Deathtouch
Whenever a creature you control with power or toughness 1 or less dies, target opponent loses 2 life and you gain 2 life.

## Champion of Rhonas
{3}{G} — Creature — Jackal Warrior — 3/3 — rare
You may exert this creature as it attacks. When you do, you may put a creature card from your hand onto the battlefield. (An exerted creature won't untap during your next untap step.)

## Inexorable Blob
{2}{G} — Creature — Ooze — 3/3 — rare
Delirium — Whenever this creature attacks, if there are four or more card types among cards in your graveyard, create a 3/3 green Ooze creature token that's tapped and attacking.

## They Went This Way
{2}{G} — Sorcery — common
Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Shared Triumph
{1}{W} — Enchantment — rare
As this enchantment enters, choose a creature type.
Creatures of the chosen type get +1/+1.

## Epic Confrontation
{1}{G} — Sorcery — common
Target creature you control gets +1/+2 until end of turn. It fights target creature you don't control. (Each deals damage equal to its power to the other.)

## Stronghold Gambit
{1}{R} — Sorcery — rare
Each player chooses a card in their hand. Then each player reveals their chosen card. The owner of each creature card revealed this way with the lowest mana value puts it onto the battlefield.

## Ancient Cornucopia
{2}{G} — Artifact — mythic
Whenever you cast a spell that's one or more colors, you may gain 1 life for each of that spell's colors. Do this only once each turn.
{T}: Add one mana of any color.

## Cosmogoyf
{B}{G} — Creature — Elemental Lhurgoyf — */1+* — rare
Cosmogoyf's power is equal to the number of cards you own in exile and its toughness is equal to that number plus 1.

## Chaos Channeler
{2}{R}{R} — Creature — Human Shaman — 4/3 — uncommon
Wild Magic Surge — Whenever this creature attacks, roll a d20.
1—9 | Exile the top card of your library. You may play it this turn.
10—19 | Exile the top two cards of your library. You may play them this turn.
20 | Exile the top three cards of your library. You may play them this turn.

## Dragonlord's Prerogative
{4}{U}{U} — Instant — rare
As an additional cost to cast this spell, you may reveal a Dragon card from your hand.
If you revealed a Dragon card or controlled a Dragon as you cast this spell, this spell can't be countered.
Draw four cards.

## Alley Assailant
{2}{B} — Creature — Vampire Rogue — 3/3 — common
This creature enters tapped.
Disguise {4}{B}{B} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
When this creature is turned face up, target opponent loses 3 life and you gain 3 life.

## Rough // Tumble
{1}{R} // {5}{R} — Sorcery // Sorcery — uncommon
Rough deals 2 damage to each creature without flying. // Tumble deals 6 damage to each creature with flying.

## Turntimber Ranger
{3}{G}{G} — Creature — Elf Scout Ranger Ally — 2/2 — rare
Whenever this creature or another Ally you control enters, you may create a 2/2 green Wolf creature token. If you do, put a +1/+1 counter on this creature.

## Wilderland Scrounger
{4}{G} — Creature — Wolf — 3/6 — uncommon
Ferocious — Whenever this creature attacks while you control a creature with power 4 or greater, put a +1/+1 counter on each creature you control.

## Alandra, Sky Dreamer
{2}{U}{U} — Legendary Creature — Merfolk Wizard — 2/4 — rare
Whenever you draw your second card each turn, create a 2/2 blue Drake creature token with flying.
Whenever you draw your fifth card each turn, Alandra and Drakes you control each get +X/+X until end of turn, where X is the number of cards in your hand.

## Hama, the Bloodbender
{2}{U/B}{U/B}{U/B} — Legendary Creature — Human Warlock — 3/3 — uncommon
When Hama enters, target opponent mills three cards. Exile up to one noncreature, nonland card from that player's graveyard. For as long as you control Hama, you may cast the exiled card during your turn by waterbending {X} rather than paying its mana cost, where X is its mana value. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

## Unbreakable Bond
{4}{B} — Sorcery — uncommon
Return target creature card from your graveyard to the battlefield with a lifelink counter on it.

## Dragonmaster Outcast
{R} — Creature — Human Shaman — 1/1 — mythic
At the beginning of your upkeep, if you control six or more lands, create a 5/5 red Dragon creature token with flying.

## Darba
{3}{G} — Creature — Bird Beast — 5/4 — uncommon
At the beginning of your upkeep, sacrifice this creature unless you pay {G}{G}.

## Stormkeld Vanguard // Bear Down
{4}{G}{G} // {1}{G} — Creature — Giant Warrior // Sorcery — Adventure — 6/7 — uncommon
This creature can't be blocked by creatures with power 2 or less. // Destroy target artifact or enchantment. (Then exile this card. You may cast the creature later from exile.)

## Den of the Bugbear
(no cost) — Land — rare
If you control two or more other lands, this land enters tapped.
{T}: Add {R}.
{3}{R}: Until end of turn, this land becomes a 3/2 red Goblin creature with "Whenever this creature attacks, create a 1/1 red Goblin creature token that's tapped and attacking." It's still a land.

## Careful Consideration
{2}{U}{U} — Instant — uncommon
Target player draws four cards, then discards three cards. If you cast this spell during your main phase, instead that player draws four cards, then discards two cards.

## Runeboggle
{2}{U} — Instant — common
Counter target spell unless its controller pays {1}.
Draw a card.

## Waker of the Wilds
{2}{G}{G} — Creature — Merfolk Shaman — 3/3 — rare
{X}{G}{G}: Put X +1/+1 counters on target land you control. That land becomes a 0/0 Elemental creature with haste. It's still a land.

## Encouraging Aviator // Jump
{2}{U} // {U} — Creature — Bird Wizard // Instant — 2/3 — uncommon
Flying
Whenever this creature attacks, it becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Target creature gains flying until end of turn.

## Korvold, Fae-Cursed King
{2}{B}{R}{G} — Legendary Creature — Dragon Noble — 4/4 — mythic
Flying
Whenever Korvold enters or attacks, sacrifice another permanent.
Whenever you sacrifice a permanent, put a +1/+1 counter on Korvold and draw a card.

## Godsend
{1}{W}{W} — Legendary Artifact — Equipment — mythic
Equipped creature gets +3/+3.
Whenever equipped creature blocks or becomes blocked by one or more creatures, you may exile one of those creatures.
Your opponents can't cast spells with the same name as a card exiled with Godsend.
Equip {3}

## Thing in the Ice // Awoken Horror
{1}{U} — Creature — Horror // Creature — Kraken Horror — 0/4 — rare
Defender
This creature enters with four ice counters on it.
Whenever you cast an instant or sorcery spell, remove an ice counter from this creature. Then if it has no ice counters on it, transform it. // When this creature transforms into Awoken Horror, return all non-Horror creatures to their owners' hands.

## Forge Devil
{R} — Creature — Devil — 1/1 — common
When this creature enters, it deals 1 damage to target creature and 1 damage to you.

## Topaz Dragon // Entropic Cloud
{4}{B}{B} // {1}{B} — Creature — Dragon // Instant — Adventure — 4/4 — uncommon
Flying, deathtouch // Creatures you control gain deathtouch until end of turn. (Then exile this card. You may cast the creature later from exile.)

## Invasion of Mercadia // Kyren Flamewright
{1}{R} — Battle — Siege // Creature — Goblin Spellshaper — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, you may discard a card. If you do, draw two cards. // {2}{R}, {T}, Discard a card: Create two 1/1 blue and red Elemental creature tokens. Creatures you control get +1/+0 and gain haste until end of turn.

## Wave Goodbye
{2}{U}{U} — Sorcery — rare
Return each creature without a +1/+1 counter on it to its owner's hand.

## Spider Umbra
{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1 and has reach. (It can block creatures with flying.)
Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

## Maestros Ascendancy
{U}{B}{R} — Enchantment — rare
Once during each of your turns, you may cast an instant or sorcery spell from your graveyard by sacrificing a creature in addition to paying its other costs. If a spell cast this way would be put into your graveyard, exile it instead.

## Disciple of Phenax
{2}{B}{B} — Creature — Human Cleric — 1/3 — common
When this creature enters, target player reveals a number of cards from their hand equal to your devotion to black. You choose one of them. That player discards that card. (Each {B} in the mana costs of permanents you control counts toward your devotion to black.)

## Mage Hunters' Onslaught
{2}{B}{B} — Sorcery — common
Destroy target creature or planeswalker.
Whenever a creature blocks this turn, its controller loses 1 life.

## Rikku, Resourceful Guardian
{2}{U} — Legendary Creature — Human Artificer — 2/3 — rare
Whenever you put one or more counters on a creature, until end of turn, that creature can't be blocked by creatures your opponents control.
Steal — {1}, {T}: Move a counter from target creature an opponent controls onto target creature you control. Activate only as a sorcery.

## Celestial Regulator
{1}{W}{U} — Creature — Angel Advisor — 2/3 — common
Flying
When this creature enters, choose target creature you don't control and tap it. If you control a creature with a counter on it, the chosen creature doesn't untap during its controller's next untap step.

## Sandcrafter Mage
{2}{W} — Creature — Human Wizard — 2/2 — common
When this creature enters, bolster 1. (Choose a creature with the least toughness among creatures you control and put a +1/+1 counter on it.)

## Mouse Trapper
{2}{W} — Creature — Mouse Soldier — 3/2 — uncommon
Flash
Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, tap target creature an opponent controls.

## Prosperity Tycoon
{3}{W} — Creature — Human Noble — 4/2 — uncommon
When this creature enters, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."
{2}, Sacrifice a token: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it.)

## The Gaffer
{2}{W} — Legendary Creature — Halfling Peasant — 2/3 — rare
At the beginning of each end step, if you gained 3 or more life this turn, draw a card.

## Encampment Keeper
{W} — Creature — Dog — 1/1 — common
First strike
{7}{W}, {T}, Sacrifice this creature: Creatures you control get +2/+2 until end of turn.

## Evil Eye of Urborg
{4}{B} — Creature — Eye — 6/3 — uncommon
Non-Eye creatures you control can't attack.
Whenever this creature becomes blocked by a creature, destroy that creature.

## Bioessence Hydra
{3}{G}{U} — Creature — Hydra Mutant — 4/4 — rare
Trample
This creature enters with a +1/+1 counter on it for each loyalty counter on planeswalkers you control.
Whenever one or more loyalty counters are put on planeswalkers you control, put that many +1/+1 counters on this creature.

## Suq'Ata Assassin
{1}{B}{B} — Creature — Human Assassin — 1/1 — uncommon
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
Whenever this creature attacks and isn't blocked, defending player gets a poison counter. (A player with ten or more poison counters loses the game.)

## Iceberg Cancrix
{1}{U} — Snow Creature — Crab — 0/4 — common
Whenever another snow permanent you control enters, you may have target player mill two cards.

## Kor Castigator
{1}{W} — Creature — Kor Wizard Ally — 3/1 — common
This creature can't be blocked by Eldrazi Scions.

## Furystoke Giant
{3}{R}{R} — Creature — Giant Warrior — 3/3 — rare
When this creature enters, other creatures you control gain "{T}: This creature deals 2 damage to any target" until end of turn.
Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Deadly Allure
{B} — Sorcery — uncommon
Target creature gains deathtouch until end of turn and must be blocked this turn if able.
Flashback {G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## The Mouth of Sauron
{3}{U}{B} — Legendary Creature — Human Advisor — 3/4 — uncommon
When The Mouth of Sauron enters, target player mills three cards. Then amass Orcs X, where X is the number of instant and sorcery cards in that player's graveyard. (Put X +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

## Deathless Angel
{4}{W}{W} — Creature — Angel — 5/7 — rare
Flying
{W}{W}: Target creature gains indestructible until end of turn.

## Cunning Sparkmage
{2}{R} — Creature — Human Shaman — 0/1 — uncommon
Haste
{T}: This creature deals 1 damage to any target.

## Treefolk Healer
{4}{G} — Creature — Treefolk Cleric — 2/3 — uncommon
{2}{W}, {T}: Prevent the next 2 damage that would be dealt to any target this turn.

## Thinking Cap
{1} — Artifact — Equipment — common
Equipped creature gets +1/+2.
Equip Detective {1}
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Herbal Poultice
{0} — Artifact — common
{3}, Sacrifice this artifact: Regenerate target creature.

## Jasmine Boreal of the Seven
{1}{G}{W} — Legendary Creature — Human Druid — 2/4 — uncommon
{T}: Add {G}{W}. Spend this mana only to cast creature spells with no abilities.
Creatures you control with no abilities can't be blocked by creatures with abilities.

## Extra Arms
{4}{R} — Enchantment — Aura — uncommon
Enchant creature
Whenever enchanted creature attacks, it deals 2 damage to any target.

## Primal Druid
{1}{G} — Creature — Human Druid — 0/3 — common
When this creature dies, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Rune-Tail, Kitsune Ascendant // Rune-Tail's Essence
{2}{W} — Legendary Creature — Fox Monk // Legendary Enchantment — 2/2 — rare
When you have 30 or more life, flip Rune-Tail. // Prevent all damage that would be dealt to creatures you control.

## Abuna's Chant
{3}{W} — Instant — common
Choose one —
• You gain 5 life.
• Prevent the next 5 damage that would be dealt to target creature this turn.
Entwine {2} (Choose both if you pay the entwine cost.)

## Favor of the Overbeing
{1}{G/U} — Enchantment — Aura — common
Enchant creature
As long as enchanted creature is green, it gets +1/+1 and has vigilance.
As long as enchanted creature is blue, it gets +1/+1 and has flying.

## Kozilek's Predator
{3}{G} — Creature — Eldrazi Drone — 3/3 — common
When this creature enters, create two 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."

## Oracle's Attendants
{3}{W} — Creature — Human Soldier — 1/5 — rare
{T}: All damage that would be dealt to target creature this turn by a source of your choice is dealt to this creature instead.

## Korvold and the Noble Thief
{3}{R} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
III — Exile the top three cards of target opponent's library. You may play those cards this turn.

## Jeskai Devotee
{1}{R} — Creature — Orc Monk — 2/2 — common
Flurry — Whenever you cast your second spell each turn, this creature gets +1/+1 until end of turn.
{1}: Add {U}, {R}, or {W}. Activate only once each turn.

## Rom and Leeta, Unlikely Pair
{3}{R} — Legendary Creature — Ferengi Bajoran — 4/3 — rare
Seek out — Whenever you draw your second card each turn, create two tapped Treasure tokens.

## Callous Giant
{4}{R}{R} — Creature — Giant — 4/4 — rare
If a source would deal 3 or less damage to this creature, prevent that damage.

## Skitterbeam Battalion
{9} — Artifact Creature — Construct — 4/4 — mythic
Prototype {3}{R}{R} — 2/2 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
Trample, haste
When this creature enters, if you cast it, create two tokens that are copies of it.

## Algae Gharial
{3}{G} — Creature — Crocodile — 1/1 — uncommon
Shroud (This creature can't be the target of spells or abilities.)
Whenever another creature dies, you may put a +1/+1 counter on this creature.

## Temur Ascendancy
{G}{U}{R} — Enchantment — rare
Creatures you control have haste.
Whenever a creature you control with power 4 or greater enters, you may draw a card.

## Rhox Faithmender
{3}{W} — Creature — Rhino Monk — 1/5 — rare
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
If you would gain life, you gain twice that much life instead.

## Shiko, Paragon of the Way
{2}{U}{R}{W} — Legendary Creature — Spirit Dragon — 4/5 — mythic
Flying, vigilance
When Shiko enters, exile target nonland card with mana value 3 or less from your graveyard. Copy it, then you may cast the copy without paying its mana cost. (A copy of a permanent spell becomes a token.)

## Ratcatcher Trainee // Pest Problem
{1}{R} // {2}{R} — Creature — Human Peasant // Instant — Adventure — 2/1 — common
During your turn, this creature has first strike. // Create two 1/1 black Rat creature tokens with "This token can't block." (Then exile this card. You may cast the creature later from exile.)

## Abzan Skycaptain
{3}{W} — Creature — Bird Soldier — 2/2 — common
Flying
When this creature dies, bolster 2. (Choose a creature with the least toughness among creatures you control and put two +1/+1 counters on it.)

## Make Mischief
{2}{R} — Sorcery — common
Make Mischief deals 1 damage to any target. Create a 1/1 red Devil creature token. It has "When this token dies, it deals 1 damage to any target."

## One With the Wind
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2 and has flying.

## Spell Snare
{U} — Instant — uncommon
Counter target spell with mana value 2.

## Worm Harvest
{2}{B/G}{B/G}{B/G} — Sorcery — rare
Create a 1/1 black and green Worm creature token for each land card in your graveyard.
Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

## Umezawa's Charm
{1}{B} — Instant — common
Choose one —
• Target creature gets +2/+2 until end of turn.
• Target creature gets -1/-1 until end of turn.
• You gain 2 life.

## Nature's Resurgence
{2}{G}{G} — Sorcery — rare
Each player draws a card for each creature card in their graveyard.

## Shrewd Storyteller
{1}{G}{W} — Creature — Human Survivor — 3/3 — uncommon
Survival — At the beginning of your second main phase, if this creature is tapped, put a +1/+1 counter on target creature.

## Dinosaur Hunter
{1}{B} — Creature — Human Pirate — 2/2 — common
Whenever this creature deals damage to a Dinosaur, destroy that creature.

## Ertai's Familiar
{1}{U} — Creature — Illusion — 2/2 — rare
Phasing (This phases in or out before you untap during each of your untap steps. While it's phased out, it's treated as though it doesn't exist.)
When this creature phases out or leaves the battlefield, mill three cards.
{U}: Until your next upkeep, this creature can't phase out.

## Guul Draz Specter
{2}{B}{B} — Creature — Specter — 2/2 — rare
Flying
This creature gets +3/+3 as long as an opponent has no cards in hand.
Whenever this creature deals combat damage to a player, that player discards a card.

## Armed and Armored
{1}{W} — Instant — uncommon
Vehicles you control become artifact creatures until end of turn. Choose a Dwarf you control. Attach any number of Equipment you control to it.

## Pillardrop Rescuer
{4}{W} — Creature — Spirit Cleric — 2/2 — common
Flying
When this creature enters, return target creature card with mana value 3 or less from your graveyard to your hand.

## Solar Tide
{4}{W}{W} — Sorcery — rare
Choose one —
• Destroy all creatures with power 2 or less.
• Destroy all creatures with power 3 or greater.
Entwine—Sacrifice two lands. (Choose both if you pay the entwine cost.)

## Haldir, Lórien Lieutenant
{X}{G} — Legendary Creature — Elf Soldier — 0/0 — rare
Haldir enters with X +1/+1 counters on it.
Vigilance
{5}{G}: Until end of turn, other Elves you control gain vigilance and get +1/+1 for each +1/+1 counter on Haldir.

## Emeritus of Truce // Swords to Plowshares
{1}{W}{W} // {W} — Creature — Cat Cleric // Instant — 3/3 — mythic
When this creature enters, target player creates a 1/1 white and black Inkling creature token with flying. Then if an opponent controls more creatures than you, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Exile target creature. Its controller gains life equal to its power.

## Worldly Counsel
{1}{U} — Instant — common
Domain — Look at the top X cards of your library, where X is the number of basic land types among lands you control. Put one of those cards into your hand and the rest on the bottom of your library in any order.

## Sigardian Paladin
{2}{G}{W} — Creature — Human Knight — 4/4 — uncommon
As long as you've put one or more +1/+1 counters on a creature this turn, this creature has trample and lifelink.
{1}{G}{W}: Target creature you control with a +1/+1 counter on it gains trample and lifelink until end of turn.

## Nethroi, Apex of Death
{2}{W}{B}{G} — Legendary Creature — Cat Nightmare Beast — 5/5 — mythic
Mutate {4}{G/W}{B}{B} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Deathtouch, lifelink
Whenever this creature mutates, return any number of target creature cards with total power 10 or less from your graveyard to the battlefield.

## Fortune's Favor
{3}{U} — Instant — uncommon
Target opponent looks at the top four cards of your library and separates them into a face-down pile and a face-up pile. Put one pile into your hand and the other into your graveyard.

## Lightning Runner
{3}{R}{R} — Creature — Human Warrior — 2/2 — mythic
Double strike, haste
Whenever this creature attacks, you get {E}{E} (two energy counters), then you may pay eight {E}. If you pay, untap all creatures you control, and after this phase, there is an additional combat phase.

## Restoration Gearsmith
{2}{W}{B} — Creature — Human Artificer — 3/3 — uncommon
When this creature enters, return target artifact or creature card from your graveyard to your hand.

## Sunbaked Canyon
(no cost) — Land — rare
{T}, Pay 1 life: Add {R} or {W}.
{1}, {T}, Sacrifice this land: Draw a card.

## Blurred Mongoose
{1}{G} — Creature — Mongoose — 2/1 — rare
This spell can't be countered.
Shroud (This creature can't be the target of spells or abilities.)

## Piercing Rays
{1}{W} — Sorcery — common
Exile target tapped creature.
Forecast — {2}{W}, Reveal this card from your hand: Tap target untapped creature. (Activate this ability only during your upkeep and only once each turn.)

## Murdock's Crusade
{1}{W} — Sorcery — common
Teamwork 4 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 4 or more.)
Choose one. If this spell was cast using teamwork, choose both instead.
• Street Justice — Exile target creature with toughness 4 or greater.
• Legal Justice — Exile target enchantment with mana value 4 or greater.

## Saheeli, Consul of Oversight
{3}{W}{W} — Legendary Creature — Human Advisor — 4/4 — uncommon
Flying
Whenever you scry or surveil, create a 1/1 colorless Thopter artifact creature token with flying. This ability triggers only once each turn.

## Rot Farm Skeleton
{2}{B}{G} — Creature — Plant Skeleton — 4/1 — uncommon
This creature can't block.
{2}{B}{G}, Mill four cards: Return this card from your graveyard to the battlefield. Activate only as a sorcery.

## Leaden Myr
{2} — Artifact Creature — Myr — 1/1 — common
{T}: Add {B}.

## Search for Tomorrow
{2}{G} — Sorcery — common
Search your library for a basic land card, put it onto the battlefield, then shuffle.
Suspend 2—{G} (Rather than cast this card from your hand, you may pay {G} and exile it with two time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

## Gempalm Strider
{1}{G} — Creature — Elf — 2/2 — uncommon
Cycling {2}{G}{G} ({2}{G}{G}, Discard this card: Draw a card.)
When you cycle this card, Elf creatures get +2/+2 until end of turn.

## Ignoble Hierarch
{G} — Creature — Goblin Shaman — 0/1 — rare
Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
{T}: Add {B}, {R}, or {G}.

## Scour the Desert
{3}{W}{W} — Sorcery — uncommon
Exile target creature card from your graveyard. Create X 1/1 white Bird creature tokens with flying, where X is the exiled card's toughness.

## Zurgo, Thunder's Decree
{R}{W}{B} — Legendary Creature — Orc Warrior — 2/4 — rare
Mobilize 2 (Whenever this creature attacks, create two tapped and attacking 1/1 red Warrior creature tokens. Sacrifice them at the beginning of the next end step.)
During your end step, Warrior tokens you control have "This token can't be sacrificed."

## Grisly Survivor
{2}{B} — Creature — Minotaur Warrior — 2/3 — common
Whenever you cycle or discard a card, this creature gets +2/+0 until end of turn.

## Sunspine Lynx
{2}{R}{R} — Creature — Elemental Cat — 5/4 — rare
Players can't gain life.
Damage can't be prevented.
When this creature enters, it deals damage to each player equal to the number of nonbasic lands that player controls.

## Blight Pile
{1}{B} — Creature — Phyrexian — 3/3 — uncommon
Defender
{2}{B}, {T}: Each opponent loses X life, where X is the number of creatures with defender you control.

## Chaos Dragon
{1}{R}{R} — Creature — Dragon — 4/4 — rare
Flying, haste
This creature attacks each combat if able.
At the beginning of combat on your turn, each player rolls a d20. If one or more opponents had the highest result, this creature can't attack those players or planeswalkers they control this combat.

## Stony Silence
{1}{W} — Enchantment — rare
Activated abilities of artifacts can't be activated.

## Village Watch // Village Reavers
{4}{R} — Creature — Human Werewolf // Creature — Werewolf — 4/3 — uncommon
Haste
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Wolves and Werewolves you control have haste.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Wrecking Gecko
{4}{G} — Artifact Creature — Lizard Construct — 5/5 — common
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
{6}{G}{G}: This creature gets +4/+4 and gains trample until end of turn.

## Necrogen Scudder
{2}{B} — Creature — Phyrexian Horror — 3/3 — uncommon
Flying
When this creature enters, you lose 3 life.

## Museum Nightwatch
{3}{W} — Creature — Centaur Soldier — 3/2 — common
When this creature dies, create a 2/2 white and blue Detective creature token.
Disguise {1}{W} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

## Kuroki, Thief of Talents
{4}{B} — Legendary Creature — Spirit — 4/4 — rare
Menace
At the beginning of your end step, target opponent may draw four cards. If they do, look at that player's hand and you may cast a spell from their hand without paying its mana cost. If they don't, put two +1/+1 counters on Kuroki.

## Diregraf Escort
{G} — Creature — Human Cleric — 1/1 — common
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as this creature is paired with another creature, both creatures have protection from Zombies.

## Ethereal Absolution
{4}{W}{B} — Enchantment — rare
Creatures you control get +1/+1.
Creatures your opponents control get -1/-1.
{2}{W}{B}: Exile target card from an opponent's graveyard. If it was a creature card, you create a 1/1 white and black Spirit creature token with flying.

## Cut In
{3}{R} — Sorcery — common
Cut In deals 4 damage to target creature.
Create a Young Hero Role token attached to up to one target creature you control. (If you control another Role on it, put that one into the graveyard. Enchanted creature has "Whenever this creature attacks, if its toughness is 3 or less, put a +1/+1 counter on it.")

## Cephalid Constable
{1}{U}{U} — Creature — Octopus Wizard — 1/1 — rare
Whenever this creature deals combat damage to a player, return up to that many target permanents that player controls to their owner's hand.

## Mourner's Shield
{4} — Artifact — uncommon
Imprint — When this artifact enters, you may exile target card from a graveyard.
{2}, {T}: Prevent all damage that would be dealt this turn by a source of your choice that shares a color with the exiled card.

## Swashbuckling
{1}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2 and has haste.

## Vitality Charm
{G} — Instant — common
Choose one —
• Create a 1/1 green Insect creature token.
• Target creature gets +1/+1 and gains trample until end of turn.
• Regenerate target Beast.

## Ground Assault
{R}{G} — Sorcery — common
Ground Assault deals damage to target creature equal to the number of lands you control.

## Harvestguard Alseids
{2}{W} — Enchantment Creature — Nymph — 2/3 — common
Constellation — Whenever this creature or another enchantment you control enters, prevent all damage that would be dealt to target creature this turn.

## Consuming Ashes
{2}{B}{B} — Instant — common
Exile target creature. If it had mana value 3 or less, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Saprazzan Legate
{3}{U} — Creature — Merfolk Soldier — 1/3 — uncommon
If an opponent controls a Mountain and you control an Island, you may cast this spell without paying its mana cost.
Flying

## Wildfire Elemental
{2}{R}{R} — Creature — Elemental — 3/3 — common
Whenever an opponent is dealt noncombat damage, creatures you control get +1/+0 until end of turn.
