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

## Cyclonic Rift
{1}{U} — Instant — mythic
Return target nonland permanent you don't control to its owner's hand.
Overload {6}{U} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Mystic Remora
{U} — Enchantment — rare
Cumulative upkeep {1} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
Whenever an opponent casts a noncreature spell, you may draw a card unless that player pays {4}.

## Nutrient Block
{1} — Artifact — Food — common
Indestructible (Effects that say "destroy" don't destroy this artifact.)
{2}, {T}, Sacrifice this artifact: You gain 3 life.
When this artifact is put into a graveyard from the battlefield, draw a card.

## Cemetery Desecrator
{4}{B}{B} — Creature — Zombie — 4/4 — mythic
Menace
When this creature enters or dies, exile another card from a graveyard. When you do, choose one —
• Remove X counters from target permanent, where X is the mana value of the exiled card.
• Target creature an opponent controls gets -X/-X until end of turn, where X is the mana value of the exiled card.

## Kaya's Guile
{1}{W}{B} — Instant — rare
Choose two —
• Each opponent sacrifices a creature of their choice.
• Exile all opponents' graveyards.
• Create a 1/1 white and black Spirit creature token with flying.
• You gain 4 life.
Entwine {3} (Choose all if you pay the entwine cost.)

## Contaminated Ground
{1}{B} — Enchantment — Aura — common
Enchant land
Enchanted land is a Swamp.
Whenever enchanted land becomes tapped, its controller loses 2 life.

## Reckless Velocitaur
{3}{R} — Creature — Minotaur Pilot — 3/3 — uncommon
Whenever this creature saddles a Mount or crews a Vehicle during your main phase, that Mount or Vehicle gets +2/+0 and gains trample until end of turn.

## Sporecrown Thallid
{1}{G} — Creature — Fungus — 2/2 — uncommon
Each other creature you control that's a Fungus or Saproling gets +1/+1.

## Restless Bloodseeker // Bloodsoaked Reveler
{1}{B} — Creature — Vampire // Creature — Vampire — 1/3 — uncommon
At the beginning of your end step, if you gained life this turn, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
Sacrifice two Blood tokens: Transform this creature. Activate only as a sorcery. // At the beginning of your end step, if you gained life this turn, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
{4}{B}: Each opponent loses 2 life and you gain 2 life.

## Lavaspur Boots
{1} — Artifact — Equipment — uncommon
Equipped creature gets +1/+0 and has haste and ward {1}. (Whenever it becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
Equip {1}

## Rockalanche
{2}{G} — Sorcery — Lesson — uncommon
Earthbend X, where X is the number of Forests you control. (Target land you control becomes a 0/0 creature with haste that's still a land. Put X +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)
Flashback {5}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Skull of Ramos
{3} — Artifact — rare
{T}: Add {B}.
Sacrifice this artifact: Add {B}.

## Master of Pearls
{1}{W} — Creature — Human Monk — 2/2 — rare
Morph {3}{W}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, creatures you control get +2/+2 until end of turn.

## Orim's Touch
{W} — Instant — common
Kicker {1} (You may pay an additional {1} as you cast this spell.)
Prevent the next 2 damage that would be dealt to any target this turn. If this spell was kicked, prevent the next 4 damage that would be dealt to that permanent or player this turn instead.

## Aberrant Mind Sorcerer
{4}{U} — Creature — Human Elf Shaman Sorcerer — 3/4 — uncommon
Psionic Spells — When this creature enters, choose target instant or sorcery card in your graveyard, then roll a d20.
1—9 | You may put that card on top of your library.
10—20 | Return that card to your hand.

## Utility Knife
{1} — Artifact — Equipment — common
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +1/+1.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Trudge Garden
{2}{G} — Enchantment — rare
Whenever you gain life, you may pay {2}. If you do, create a 4/4 green Fungus Beast creature token with trample.

## Hezrou // Demonic Stench
{5}{B}{B} // {B} — Creature — Frog Demon // Instant — Adventure — 6/6 — common
Whenever one or more creatures you control become blocked, each blocking creature gets -1/-1 until end of turn. // Each creature that blocked this turn gets -1/-1 until end of turn. (Then exile this card. You may cast the creature later from exile.)

## Pitiless Vizier
{3}{B} — Creature — Minotaur Cleric — 4/2 — common
Whenever you cycle or discard a card, this creature gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it. If its toughness is 0 or less, it still dies.)

## Join the Collective
{5}{W}{W} — Sorcery — rare
Destroy all creatures. Create X 1/1 colorless Borg artifact creature tokens, where X is the number of nonartifact creatures destroyed this way.

## Virtue of Persistence // Locthwain Scorn
{5}{B}{B} // {1}{B} — Enchantment // Sorcery — Adventure — mythic
At the beginning of your upkeep, put target creature card from a graveyard onto the battlefield under your control. // Target creature gets -3/-3 until end of turn. You gain 2 life.

## Malamet War Scribe
{3}{W}{W} — Creature — Cat Warrior — 4/3 — uncommon
When this creature enters, creatures you control get +2/+1 until end of turn.

## Firebrand Ranger
{1}{R} — Creature — Human Soldier Ranger — 2/1 — uncommon
{G}, {T}: You may put a basic land card from your hand onto the battlefield.

## Dead Man's Chest
{1}{B} — Enchantment — Aura — rare
Enchant creature an opponent controls
When enchanted creature dies, exile cards equal to its power from the top of its owner's library. You may cast spells from among those cards for as long as they remain exiled, and mana of any type can be spent to cast them.

## Morningtide's Light
{3}{W} — Sorcery — mythic
Exile any number of target creatures. At the beginning of the next end step, return those cards to the battlefield tapped under their owners' control.
Until your next turn, prevent all damage that would be dealt to you.
Exile Morningtide's Light.

## Final Judgment
{4}{W}{W} — Sorcery — rare
Exile all creatures.

## Colossal Badger // Dig Deep
{5}{G} // {1}{G} — Creature — Badger // Sorcery — Adventure — 6/5 — common
When this creature enters, you gain 3 life. // Choose target creature. Mill four cards, then put a +1/+1 counter on that creature for each creature card milled this way.

## Brainstealer Dragon
{5}{B}{B} — Creature — Dragon Horror — 6/6 — rare
Flying
At the beginning of your end step, exile the top card of each opponent's library. You may play those cards for as long as they remain exiled. If you cast a spell this way, you may spend mana as though it were mana of any color to cast it.
Whenever a nonland permanent an opponent owns enters the battlefield under your control, they lose life equal to its mana value.

## Wylie Duke, Atiin Hero
{1}{G}{W} — Legendary Creature — Human Ranger — 4/2 — rare
Vigilance
Whenever Wylie Duke becomes tapped, you gain 1 life and draw a card.

## The Black Arrow
{3} — Legendary Artifact — Equipment — uncommon
Flash
When The Black Arrow enters, it deals 1 damage to any target. If a Dragon is dealt damage this way, destroy it.
Equipped creature gets +1/+1 and has reach.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Draco
{16} — Artifact Creature — Dragon — 9/9 — rare
Domain — This spell costs {2} less to cast for each basic land type among lands you control.
Flying
Domain — At the beginning of your upkeep, sacrifice this creature unless you pay {10}. This cost is reduced by {2} for each basic land type among lands you control.

## Umara Wizard // Umara Skyfalls
{4}{U} — Creature — Merfolk Wizard // Land — 4/3 — uncommon
Whenever you cast an instant, sorcery, or Wizard spell, this creature gains flying until end of turn. // This land enters tapped.
{T}: Add {U}.

## High Ground
{W} — Enchantment — uncommon
Each creature you control can block an additional creature each combat.

## Silvergill Douser
{1}{U} — Creature — Merfolk Wizard — 1/1 — common
{T}: Target creature gets -X/-0 until end of turn, where X is the number of Merfolk and/or Faeries you control.

## Plasma Jockey
{3}{R} — Creature — Lizard Warrior — 3/1 — common
Whenever this creature attacks, target creature an opponent controls can't block this turn.
Blitz {2}{R} (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)

## Grixis Battlemage
{2}{B} — Creature — Human Wizard — 2/2 — uncommon
{U}, {T}: Draw a card, then discard a card.
{R}, {T}: Target creature can't block this turn.

## Foxfire Oak
{5}{G} — Creature — Treefolk Shaman — 3/6 — common
{R/G}{R/G}{R/G}: This creature gets +3/+0 until end of turn.

## Bolas's Citadel
{3}{B}{B}{B} — Legendary Artifact — rare
You may look at the top card of your library any time.
You may play lands and cast spells from the top of your library. If you cast a spell this way, pay life equal to its mana value rather than pay its mana cost.
{T}, Sacrifice ten nonland permanents: Each opponent loses 10 life.

## Bosh, Iron Golem
{8} — Legendary Artifact Creature — Golem — 6/7 — rare
Trample
{3}{R}, Sacrifice an artifact: Bosh deals damage equal to the sacrificed artifact's mana value to any target.

## Cathedral Acolyte
{1}{G} — Creature — Human Cleric — 1/2 — uncommon
Each creature you control with a counter on it has ward {1}. (Whenever it becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
{T}: Put a +1/+1 counter on target creature that entered this turn.

## Welding Sparks
{2}{R} — Instant — common
Welding Sparks deals X damage to target creature, where X is 3 plus the number of artifacts you control.

## Soul Diviner
{U}{B} — Creature — Zombie Wizard — 2/3 — rare
{T}, Remove a counter from an artifact, creature, land, or planeswalker you control: Draw a card.

## Chain of Smog
{1}{B} — Sorcery — uncommon
Target player discards two cards. That player may copy this spell and may choose a new target for that copy.

## Teleport
{U}{U}{U} — Instant — rare
Cast this spell only during the declare attackers step.
Target creature can't be blocked this turn.

## Kraum, Violent Cacophony
{2}{U}{R} — Legendary Creature — Zombie Horror — 2/3 — uncommon
Flying
Whenever you cast your second spell each turn, put a +1/+1 counter on Kraum and draw a card.

## Glimmerdust Nap
{2}{U} — Enchantment — Aura — common
Enchant tapped creature
Enchanted creature doesn't untap during its controller's untap step.

## Goblin Brawler
{2}{R} — Creature — Goblin Warrior — 2/2 — common
First strike
This creature can't be equipped.

## Hobbit Hole
(no cost) — Land — common
{T}, Sacrifice this land: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
Halflingcycling {4} ({4}, Discard this card: Search your library for a Halfling card, reveal it, put it into your hand, then shuffle.)

## Chieftain en-Dal
{1}{W}{W} — Creature — Human Knight — 2/2 — uncommon
Whenever this creature attacks, attacking creatures gain first strike until end of turn.

## Hymn to Tourach
{B}{B} — Sorcery — uncommon
Target player discards two cards at random.

## Titania, Nature's Force
{4}{G}{G} — Legendary Creature — Elemental — 6/6 — mythic
You may play Forests from your graveyard.
Whenever a Forest you control enters, create a 5/3 green Elemental creature token.
Whenever an Elemental you control dies, you may mill three cards.

## Split the Party
{3}{U}{U} — Sorcery — uncommon
Choose target player. Return half the creatures they control to their owner's hand, rounded up.

## Confiscate
{4}{U}{U} — Enchantment — Aura — uncommon
Enchant permanent
You control enchanted permanent.

## Skysovereign, Consul Flagship
{5} — Legendary Artifact — Vehicle — 6/5 — mythic
Flying
Whenever Skysovereign enters or attacks, it deals 3 damage to target creature or planeswalker an opponent controls.
Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

## Volley Veteran
{3}{R} — Creature — Goblin Warrior — 4/2 — uncommon
When this creature enters, it deals damage to target creature an opponent controls equal to the number of Goblins you control.

## Ichor Drinker
{B} — Creature — Phyrexian Vampire — 1/1 — common
Lifelink
{B}, Exile this card from your graveyard: Incubate 2. Activate only as a sorcery. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

## Slobad, Iron Goblin
{2}{R} — Legendary Creature — Phyrexian Goblin Artificer — 3/3 — rare
{T}, Sacrifice an artifact: Add an amount of {R} equal to the sacrificed artifact's mana value. Spend this mana only to cast artifact spells or activate abilities of artifacts.

## Plunge into Darkness
{1}{B} — Instant — rare
Choose one —
• Sacrifice any number of creatures. You gain 3 life for each creature sacrificed this way.
• Pay any amount of life, then look at that many cards from the top of your library. Put one of those cards into your hand and exile the rest.
Entwine {B} (Choose both if you pay the entwine cost.)

## Amber Prison
{4} — Artifact — rare
You may choose not to untap this artifact during your untap step.
{4}, {T}: Tap target artifact, creature, or land. That permanent doesn't untap during its controller's untap step for as long as this artifact remains tapped.

## Intrepid Outlander
{1}{G} — Creature — Orc Ranger — 2/3 — uncommon
Reach
Pack tactics — Whenever this creature attacks, if you attacked with creatures with total power 6 or greater this combat, venture into the dungeon. (Enter the first room or advance to the next room.)

## Surgical Skullbomb
{1} — Artifact — common
{1}, Sacrifice this artifact: Draw a card.
{2}{U}, Sacrifice this artifact: Return target creature to its owner's hand. Draw a card. Activate only as a sorcery.

## Herald of Torment
{1}{B}{B} — Enchantment Creature — Demon — 3/3 — rare
Bestow {3}{B}{B} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Flying
At the beginning of your upkeep, you lose 1 life.
Enchanted creature gets +3/+3 and has flying.

## Foundry Helix
{1}{R}{W} — Instant — common
As an additional cost to cast this spell, sacrifice a permanent.
Foundry Helix deals 4 damage to any target. If the sacrificed permanent was an artifact, you gain 4 life.

## Geth's Summons
{2}{B}{B} — Sorcery — rare
Return up to one target creature card from your graveyard to the battlefield.
Corrupted — For each opponent who has three or more poison counters as you cast this spell, put up to one target creature card from that player's graveyard onto the battlefield under your control.

## Spring of Eternal Peace
{3}{G}{G} — Sorcery — common
You gain 8 life.

## Spellstutter Sprite
{1}{U} — Creature — Faerie Wizard — 1/1 — common
Flash
Flying
When this creature enters, counter target spell with mana value X or less, where X is the number of Faeries you control.

## Septic Rats
{1}{B}{B} — Creature — Phyrexian Rat — 2/2 — uncommon
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
Whenever this creature attacks, if defending player is poisoned, it gets +1/+1 until end of turn.

## Friendly Teddy
{2} — Artifact Creature — Bear Toy — 2/2 — common
When this creature dies, each player draws a card.

## Xathrid Gorgon
{5}{B} — Creature — Gorgon — 3/6 — rare
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
{2}{B}, {T}: Put a petrification counter on target creature. It gains defender and becomes a colorless artifact in addition to its other types. Its activated abilities can't be activated. (A creature with defender can't attack.)

## Revolutionary Rebuff
{1}{U} — Instant — common
Counter target nonartifact spell unless its controller pays {2}.

## Balshan Collaborator
{3}{U} — Creature — Bird Soldier — 2/2 — uncommon
Flying
{B}: This creature gets +1/+1 until end of turn.

## Thorncaster Sliver
{4}{R} — Creature — Sliver — 2/2 — rare
Sliver creatures you control have "Whenever this creature attacks, it deals 1 damage to any target."

## Warden of Geometries
{4} — Creature — Eldrazi Drone — 2/3 — common
Vigilance
{T}: Add {C}. ({C} represents colorless mana.)

## Vinebred Brawler
{2}{G} — Creature — Elf Berserker — 4/2 — uncommon
This creature must be blocked if able.
Whenever this creature attacks, another target Elf you control gets +2/+1 until end of turn.

## Powerstone Engineer
{1}{W} — Creature — Human Artificer — 2/1 — common
When this creature dies, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

## April, Reporter of the Weird
{2}{U} — Legendary Creature — Human Detective — 2/2 — uncommon
Whenever April deals combat damage to a player, draw that many cards, then discard a card.

## Heartless Act
{1}{B} — Instant — uncommon
Choose one —
• Destroy target creature with no counters on it.
• Remove up to three counters from target creature.

## Ezio, Brash Novice
{1}{R/W} — Legendary Creature — Human — 1/1 — uncommon
Whenever Ezio attacks, put a +1/+1 counter on it.
As long as Ezio has two or more counters on it, it has first strike and is an Assassin in addition to its other types.

## Shinen of Fear's Chill
{4}{B} — Creature — Spirit — 3/2 — common
This creature can't block.
Channel — {1}{B}, Discard this card: Target creature can't block this turn.

## Terra Eternal
{2}{W} — Enchantment — rare
All lands have indestructible.

## Unholy Indenture
{2}{B} — Enchantment — Aura — common
Enchant creature
When enchanted creature dies, return that card to the battlefield under your control with a +1/+1 counter on it.

## Ignorant Bliss
{1}{R} — Instant — uncommon
Exile all cards from your hand face down. At the beginning of the next end step, return those cards to your hand, then draw a card.

## Vengeful Rebel
{2}{B} — Creature — Aetherborn Warrior — 3/2 — uncommon
Revolt — When this creature enters, if a permanent left the battlefield under your control this turn, target creature an opponent controls gets -3/-3 until end of turn.

## Mantis Engine
{5} — Artifact Creature — Insect — 3/3 — uncommon
{2}: This creature gains flying until end of turn. (It can't be blocked except by creatures with flying or reach.)
{2}: This creature gains first strike until end of turn. (It deals combat damage before creatures without first strike.)

## Lórien Revealed
{3}{U}{U} — Sorcery — common
Draw three cards.
Islandcycling {1} ({1}, Discard this card: Search your library for an Island card, reveal it, put it into your hand, then shuffle.)

## Bonny Pall, Clearcutter
{3}{G}{U}{U} — Legendary Creature — Giant Scout — 6/5 — rare
Reach
When Bonny Pall enters, create Beau, a legendary blue Ox creature token with "Beau's power and toughness are each equal to the number of lands you control."
Whenever you attack, draw a card, then you may put a land card from your hand or graveyard onto the battlefield.

## Faerie Miscreant
{U} — Creature — Faerie Rogue — 1/1 — common
Flying
When this creature enters, if you control another creature named Faerie Miscreant, draw a card.

## Mazirek, Kraul Death Priest
{3}{B}{G} — Legendary Creature — Insect Shaman — 2/2 — rare
Flying
Whenever a player sacrifices another permanent, put a +1/+1 counter on each creature you control.

## Veil of Birds
{U} — Enchantment — common
When an opponent casts a spell, if this permanent is an enchantment, it becomes a 1/1 Bird creature with flying.

## Imodane, the Pyrohammer
{2}{R}{R} — Legendary Creature — Human Knight — 4/4 — rare
Whenever an instant or sorcery spell you control that targets only a single creature deals damage to that creature, Imodane deals that much damage to each opponent.

## Agate Assault
{2}{R} — Sorcery — common
Choose one —
• Agate Assault deals 4 damage to target creature. If that creature would die this turn, exile it instead.
• Exile target artifact.

## Subterranean Spirit
{3}{R}{R} — Creature — Elemental Spirit — 3/3 — rare
Protection from red
{T}: This creature deals 1 damage to each creature without flying.

## Grim Strider
{3}{B} — Creature — Horror — 6/6 — uncommon
This creature gets -1/-1 for each card in your hand.

## That Which Was Taken
{5} — Legendary Artifact — rare
{4}, {T}: Put a divinity counter on target permanent other than That Which Was Taken.
Each permanent with a divinity counter on it has indestructible.

## Riot Piker
{1}{R} — Creature — Goblin Berserker — 2/1 — common
First strike
This creature attacks each combat if able.

## Golem Artisan
{5} — Artifact Creature — Golem — 3/3 — uncommon
{2}: Target artifact creature gets +1/+1 until end of turn.
{2}: Target artifact creature gains your choice of flying, trample, or haste until end of turn.

## Outmaneuver
{X}{R} — Instant — uncommon
X target blocked creatures assign their combat damage this turn as though they weren't blocked.

## Evidence Examiner
{G}{U} — Creature — Merfolk Detective — 2/2 — uncommon
At the beginning of combat on your turn, you may collect evidence 4. (Exile cards with total mana value 4 or greater from your graveyard.)
Whenever you collect evidence, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Breathe Your Last
{1}{B}{B} — Instant — common
Destroy target creature or planeswalker. You gain 1 life for each of its colors.

## Sigil of Myrkul
{2}{B} — Enchantment — uncommon
At the beginning of combat on your turn, mill a card. When you do, if there are four or more creature cards in your graveyard, put a +1/+1 counter on target creature you control and it gains deathtouch until end of turn. (To mill a card, put the top card of your library into your graveyard.)

## Chitterspitter
{2}{G} — Artifact — rare
At the beginning of your upkeep, you may sacrifice a token. If you do, put an acorn counter on this artifact.
Squirrels you control get +1/+1 for each acorn counter on this artifact.
{G}, {T}: Create a 1/1 green Squirrel creature token.

## Dragonlord Ojutai
{3}{W}{U} — Legendary Creature — Elder Dragon — 5/4 — mythic
Flying
Dragonlord Ojutai has hexproof as long as it's untapped.
Whenever Dragonlord Ojutai deals combat damage to a player, look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

## Nissa, Resurgent Animist
{2}{G} — Legendary Creature — Elf Scout — 3/3 — mythic
Landfall — Whenever a land you control enters, add one mana of any color. Then if this is the second time this ability has resolved this turn, reveal cards from the top of your library until you reveal an Elf or Elemental card. Put that card into your hand and the rest on the bottom of your library in a random order.

## Neutralizing Blast
{1}{U} — Instant — uncommon
Counter target multicolored spell.

## Tezzeret's Touch
{1}{U}{B} — Enchantment — Aura — uncommon
Enchant artifact
Enchanted artifact is a creature with base power and toughness 5/5 in addition to its other types.
When enchanted artifact is put into a graveyard, return that card to its owner's hand.

## Sensei's Divining Top
{1} — Artifact — rare
{1}: Look at the top three cards of your library, then put them back in any order.
{T}: Draw a card, then put this artifact on top of its owner's library.

## Squirrel Sovereign
{1}{G} — Creature — Squirrel Noble — 2/2 — uncommon
Other Squirrels you control get +1/+1.

## Scour the Laboratory
{4}{U}{U} — Instant — uncommon
Delirium — This spell costs {2} less to cast if there are four or more card types among cards in your graveyard.
Draw three cards.

## Disciple of the Ring
{3}{U}{U} — Creature — Human Wizard — 3/4 — rare
{1}, Exile an instant or sorcery card from your graveyard: Choose one —
• Counter target noncreature spell unless its controller pays {2}.
• This creature gets +1/+1 until end of turn.
• Tap target creature.
• Untap target creature.

## Vren, the Relentless
{2}{U}{B} — Legendary Creature — Rat Rogue — 3/4 — rare
Ward {2}
If a creature an opponent controls would die, exile it instead.
At the beginning of each end step, create X 1/1 black Rat creature tokens with "This token gets +1/+1 for each other Rat you control," where X is the number of creatures that were exiled under your opponents' control this turn.

## Echoes of Eternity
{3}{C}{C}{C} — Kindred Enchantment — Eldrazi — rare
If a triggered ability of a colorless spell you control or another colorless permanent you control triggers, that ability triggers an additional time.
Whenever you cast a colorless spell, copy it. You may choose new targets for the copy. (A copy of a permanent spell becomes a token.)

## Dismantle
{2}{R} — Sorcery — uncommon
Destroy target artifact. If that artifact had counters on it, put that many +1/+1 counters or charge counters on an artifact you control.

## Contradict
{3}{U}{U} — Instant — common
Counter target spell.
Draw a card.

## Stronghold Discipline
{2}{B}{B} — Sorcery — common
Each player loses 1 life for each creature they control.

## Wickersmith's Tools
{3} — Artifact — rare
Whenever one or more -1/-1 counters are put on a creature, put a charge counter on this artifact.
{T}: Add one mana of any color.
{5}, {T}, Sacrifice this artifact: Create X tapped 2/2 colorless Scarecrow artifact creature tokens, where X is the number of charge counters on this artifact.

## Waterlogged Hulk // Watertight Gondola
{U} — Artifact // Artifact — Vehicle — uncommon
{T}: Mill a card. (Put the top card of your library into your graveyard.)
Craft with Island {3}{U} ({3}{U}, Exile this artifact, Exile an Island you control or an Island card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Vigilance
Descend 8 — This Vehicle can't be blocked as long as there are eight or more permanent cards in your graveyard.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Uugguu, the Omniplasm
{B}{G}{U} — Legendary Creature — Ooze — 2/2 — rare
Whenever another nontoken Ooze creature you control dies, create two tokens that are copies of that creature, except they're 2/2 and they aren't legendary.

## Priest of Gix
{2}{B} — Creature — Phyrexian Human Cleric Minion — 2/1 — uncommon
When this creature enters, add {B}{B}{B}.

## Dauntless Cathar
{2}{W} — Creature — Human Soldier — 3/2 — common
{1}{W}, Exile this card from your graveyard: Create a 1/1 white Spirit creature token with flying. Activate only as a sorcery.

## Pelt Collector
{G} — Creature — Elf Warrior — 1/1 — rare
Whenever another creature you control enters or dies, if that creature's power is greater than this creature's, put a +1/+1 counter on this creature.
As long as this creature has three or more +1/+1 counters on it, it has trample.

## Zuko's Offense
{R} — Sorcery — common
Zuko's Offense deals 2 damage to any target.

## Rose Room Treasurer
{3}{R} — Creature — Ogre Warrior — 4/3 — rare
Alliance — Whenever another creature you control enters, create a Treasure token if this is the first or second time this ability has resolved this turn. Otherwise, you may pay {X}. When you do, this creature deals X damage to any target.

## Cyclops Tyrant
{5}{R} — Creature — Cyclops — 3/4 — common
Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
This creature can't block creatures with power 2 or less.

## Hit the Mother Lode
{4}{R}{R}{R} — Sorcery — rare
Discover 10. If the discovered card's mana value is less than 10, create a number of tapped Treasure tokens equal to the difference. (To discover 10, exile cards from the top of your library until you exile a nonland card with mana value 10 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Bloodstone Goblin
{1}{R} — Creature — Goblin Warrior — 2/2 — common
Whenever you cast a spell, if that spell was kicked, this creature gets +1/+1 and gains menace until end of turn. (It can't be blocked except by two or more creatures.)

## Uncaged Fury
{2}{R} — Instant — uncommon
Target creature gets +1/+1 and gains double strike until end of turn.

## Opposition
{2}{U}{U} — Enchantment — rare
Tap an untapped creature you control: Tap target artifact, creature, or land.

## Dominion Supervisor
{2}{G} — Creature — Vorta Doctor — 3/1 — common
When this creature enters, put a +1/+1 counter on target creature.
Creatures you control with counters on them have trample.

## Spider-Man, Hometown Hero
{4}{R} — Legendary Creature — Spider Human Hero — 5/4 — common
Reach (This creature can block creatures with flying.)
When Spider-Man enters, target creature with power 2 or less can't be blocked this turn.

## Wrath of the Bloodmane
{2}{R} — Instant — common
This spell costs {1} less to cast if you control a legendary creature.
Wrath of the Bloodmane deals 4 damage to target creature or planeswalker.

## Forerunner of the Empire
{3}{R} — Creature — Human Soldier — 1/3 — uncommon
When this creature enters, you may search your library for a Dinosaur card, reveal it, then shuffle and put that card on top.
Whenever a Dinosaur you control enters, you may have this creature deal 1 damage to each creature.

## Deadly Riposte
{1}{W} — Instant — common
Deadly Riposte deals 3 damage to target tapped creature and you gain 2 life.

## Chainer, Dementia Master
{3}{B}{B} — Legendary Creature — Human Minion — 3/3 — rare
All Nightmares get +1/+1.
{B}{B}{B}, Pay 3 life: Put target creature card from a graveyard onto the battlefield under your control. That creature is black and is a Nightmare in addition to its other creature types.
When Chainer leaves the battlefield, exile all Nightmares.

## Saheeli, Radiant Creator
{1}{G}{U}{R} — Legendary Creature — Human Artificer — 4/4 — mythic
Whenever you cast an Artificer or artifact spell, you get {E} (an energy counter).
At the beginning of combat on your turn, you may pay {E}{E}{E}. When you do, create a token that's a copy of target permanent you control, except it's a 5/5 artifact creature in addition to its other types and has haste. Sacrifice it at the beginning of the next end step.

## Apostle of Invasion
{4}{W}{W} — Creature — Phyrexian Angel — 4/4 — uncommon
Flying
Corrupted — As long as an opponent has three or more poison counters, this creature has double strike.

## Anchor to the Aether
{2}{U} — Sorcery — uncommon
Put target creature on top of its owner's library. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Choking Restraints
{2}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block.
{3}{W}{W}, Sacrifice this Aura: Exile enchanted creature.

## Jandor's Ring
{6} — Artifact — rare
{2}, {T}, Discard the last card you drew this turn: Draw a card.

## Kuldotha Flamefiend
{4}{R}{R} — Creature — Elemental — 4/4 — uncommon
When this creature enters, you may sacrifice an artifact. If you do, this creature deals 4 damage divided as you choose among any number of targets.

## Primal Growth
{2}{G} — Sorcery — common
Kicker—Sacrifice a creature. (You may sacrifice a creature in addition to any other costs as you cast this spell.)
Search your library for a basic land card, put that card onto the battlefield, then shuffle. If this spell was kicked, instead search your library for up to two basic land cards, put them onto the battlefield, then shuffle.

## Alrund's Epiphany
{5}{U}{U} — Sorcery — mythic
Create two 1/1 blue Bird creature tokens with flying. Take an extra turn after this one. Exile Alrund's Epiphany.
Foretell {4}{U}{U} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Deface
{R} — Sorcery — common
Choose one —
• Destroy target artifact.
• Destroy target creature with defender.

## Hedge Troll
{2}{G} — Creature — Troll Cleric — 2/2 — uncommon
This creature gets +1/+1 as long as you control a Plains.
{W}: Regenerate this creature.

## Peregrination
{3}{G} — Sorcery — uncommon
Search your library for up to two basic land cards, reveal those cards, and put one onto the battlefield tapped and the other into your hand. Shuffle, then scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Helm of Chatzuk
{1} — Artifact — rare
{1}, {T}: Target creature gains banding until end of turn. (Any creatures with banding, and up to one without, can attack in a band. Bands are blocked as a group. If any creatures with banding a player controls are blocking or being blocked by a creature, that player divides that creature's combat damage, not its controller, among any of the creatures it's being blocked by or is blocking.)

## Traxos, Academy Guardian
{3}{U} — Legendary Artifact Creature — Dragon Construct — 1/5 — uncommon
This spell costs {2} less to cast if you've cast a noncreature spell this turn.
Flying, vigilance
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)

## Zanam Djinn
{5}{U} — Creature — Djinn — 5/6 — uncommon
Flying
This creature gets -2/-2 as long as blue is the most common color among all permanents or is tied for most common.

## Shoot Down
{3}{G} — Sorcery — common
Exile target artifact, enchantment, or creature with flying.

## Dampening Pulse
{3}{U} — Enchantment — uncommon
Creatures your opponents control get -1/-0.

## Vedalken Mesmerist
{1}{U} — Creature — Vedalken Wizard — 2/1 — common
Whenever this creature attacks, target creature an opponent controls gets -2/-0 until end of turn.

## Vibranium Mining Mech
{4} — Artifact — Vehicle — 6/6 — rare
Trample
Whenever this Vehicle enters or attacks, create a tapped Vibranium token. (It's an artifact with indestructible and "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
{2}: This Vehicle gets +1/+0 until end of turn.
Crew 2

## Pyre-Sledge Arsonist
{2}{R} — Creature — Lizard Shaman — 2/2 — uncommon
{1}, {T}: This creature deals X damage to any target, where X is the number of permanents you've sacrificed this turn.

## Acidic Soil
{2}{R} — Sorcery — uncommon
Acidic Soil deals damage to each player equal to the number of lands they control.

## Heron's Grace Champion
{2}{G}{W} — Creature — Human Knight — 3/3 — rare
Flash
Lifelink
When this creature enters, other Humans you control get +1/+1 and gain lifelink until end of turn.

## Burning-Tree Bloodscale
{2}{R}{G} — Creature — Lizard Berserker — 2/2 — common
Bloodthirst 1 (If an opponent was dealt damage this turn, this creature enters with a +1/+1 counter on it.)
{2}{R}: Target creature can't block this creature this turn.
{2}{G}: Target creature blocks this creature this turn if able.

## Beskir Shieldmate
{1}{W} — Creature — Human Warrior — 2/1 — common
When this creature dies, create a 1/1 white Human Warrior creature token.

## Illvoi Infiltrator
{2}{U} — Creature — Jellyfish Rogue — 1/3 — uncommon
This creature can't be blocked if you've cast two or more spells this turn.
Whenever this creature deals combat damage to a player, draw a card.

## Future Flight
{2}{U}{U} — Enchantment — Aura — rare
Enchant creature
When this Aura enters, draw two cards.
Enchanted creature gets +2/+0 and has flying. (It can't be blocked except by creatures with flying or reach.)

## Moira Brown, Guide Author
{1}{R}{W} — Legendary Creature — Human Citizen — 2/3 — rare
When Moira Brown enters, create a colorless Book Equipment artifact token named Wasteland Survival Guide with "Equipped creature gets +1/+1 for each quest counter among permanents you control" and equip {1}.
Whenever you attack, put a quest counter on target nonland permanent you control.

## Vodalian Wave-Knight
{2}{W}{U} — Creature — Merfolk Knight — 3/3 — rare
Whenever you draw a card, put a +1/+1 counter on each other Merfolk and/or Knight you control.

## Hindering Light
{W}{U} — Instant — common
Counter target spell that targets you or a permanent you control.
Draw a card.

## Memory Worm
{1}{R} — Creature — Alien Worm — 1/1 — uncommon
Paradox — Whenever you cast a spell from anywhere other than your hand, this creature deals 2 damage to target player. That player discards a card, then draws a card. Put a +1/+1 counter on this creature.

## Ring of Unity
{7} — Artifact — mythic
Artifacts you control have "{T}: Add {C}{C}."

## Grave Strength
{1}{B} — Sorcery — uncommon
Choose target creature. Mill three cards, then put a +1/+1 counter on that creature for each creature card in your graveyard. (To mill three cards, put the top three cards of your library into your graveyard.)

## Aerial Formation
{U} — Instant — common
Strive — This spell costs {2}{U} more to cast for each target beyond the first.
Any number of target creatures each get +1/+1 and gain flying until end of turn.

## Angelic Intervention
{1}{W} — Instant — common
Target creature or planeswalker you control gains protection from colorless or from the color of your choice until end of turn. If it's a creature, put a +1/+1 counter on it. (It can't be blocked, targeted, dealt damage, enchanted, or equipped by anything with that quality.)

## Tall as a Beanstalk
{3}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +3/+3, has reach, and is a Giant in addition to its other types.

## Mardu Shadowspear
{B} — Creature — Human Warrior — 1/1 — uncommon
Whenever this creature attacks, each opponent loses 1 life.
Dash {1}{B} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

## Lokhust Heavy Destroyer
{1}{B}{B}{B} — Artifact Creature — Necron — 3/2 — rare
Flying
Enmitic Exterminator — When this creature enters, each player sacrifices a creature of their choice.
Unearth {5}{B}{B}{B} ({5}{B}{B}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Chillerpillar
{3}{U} — Snow Creature — Insect — 3/3 — common
{4}{S}{S}: Monstrosity 2. (If this creature isn't monstrous, put two +1/+1 counters on it and it becomes monstrous. {S} can be paid with one mana from a snow source.)
As long as this creature is monstrous, it has flying.

## Selfless Police Captain
{1}{W} — Creature — Human Detective — 1/1 — common
This creature enters with a +1/+1 counter on it.
When this creature leaves the battlefield, put its +1/+1 counters on target creature you control.

## Bottomless Pool // Locker Room
{U} // {4}{U} — Enchantment — Room // Enchantment — Room — uncommon
When you unlock this door, return up to one target creature to its owner's hand.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Whenever one or more creatures you control deal combat damage to a player, draw a card.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Sakashima's Protege
{4}{U}{U} — Creature — Shapeshifter — 3/1 — rare
Flash
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
You may have this creature enter as a copy of any permanent that entered this turn.

## Blisterspit Gremlin
{R} — Creature — Gremlin — 1/1 — common
{1}, {T}: This creature deals 1 damage to each opponent.
Whenever you cast a noncreature spell, untap this creature.

## Reflexes
{R} — Enchantment — Aura — common
Enchant creature (Target a creature as you cast this. This card enters attached to that creature.)
Enchanted creature has first strike. (It deals combat damage before creatures without first strike.)

## Mindspring Merfolk
{U} — Creature — Merfolk Wizard — 1/1 — rare
Exhaust — {X}{U}{U}, {T}: Draw X cards. Put a +1/+1 counter on each Merfolk creature you control. (Activate each exhaust ability only once.)

## Spiketail Drakeling
{1}{U}{U} — Creature — Drake — 2/2 — common
Flying
Sacrifice this creature: Counter target spell unless its controller pays {2}.

## Fervent Cathar
{2}{R} — Creature — Human Knight — 2/1 — common
Haste
When this creature enters, target creature can't block this turn.

## Fireblast
{4}{R}{R} — Instant — uncommon
You may sacrifice two Mountains rather than pay this spell's mana cost.
Fireblast deals 4 damage to any target.

## Ballyrush Banneret
{1}{W} — Creature — Kithkin Soldier — 2/1 — common
Kithkin spells and Soldier spells you cast cost {1} less to cast.

## Mary Read and Anne Bonny
{1}{U}{R} — Legendary Creature — Human Assassin Pirate — 3/3 — rare
Haste
{T}: Draw a card, then discard a card.
Whenever you discard an Island, Pirate, or Vehicle card, create a tapped Treasure token.

## Phyrexian Unlife
{2}{W} — Enchantment — rare
You don't lose the game for having 0 or less life.
As long as you have 0 or less life, all damage is dealt to you as though its source had infect. (Damage is dealt to you in the form of poison counters.)

## Insubordination
{B}{B} — Enchantment — Aura — common
Enchant creature
At the beginning of the end step of enchanted creature's controller, this Aura deals 2 damage to that player unless that creature attacked this turn.

## Auron's Inspiration
{2}{W} — Instant — uncommon
Attacking creatures get +2/+0 until end of turn.
Flashback {2}{W}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Jaddi Lifestrider
{4}{G} — Creature — Elemental — 2/8 — uncommon
When this creature enters, you may tap any number of untapped creatures you control. You gain 2 life for each creature tapped this way.

## Sword of the Squeak
{2} — Artifact — Equipment — rare
Equipped creature gets +1/+1 for each creature you control with base power or toughness 1.
Whenever a Hamster, Mouse, Rat, or Squirrel you control enters, you may attach this Equipment to that creature.
Equip {2}

## Flame of Anor
{1}{U}{R} — Instant — rare
Choose one. If you control a Wizard as you cast this spell, you may choose two instead.
• Target player draws two cards.
• Destroy target artifact.
• Flame of Anor deals 5 damage to target creature.

## Thalia's Geistcaller
{2}{W} — Creature — Human Cleric — 3/1 — rare
Lifelink
Whenever you cast a spell from your graveyard, create a 1/1 white Spirit creature token with flying.
Sacrifice a Spirit: This creature gains indestructible until end of turn.

## Zombie Trailblazer
{B}{B}{B} — Creature — Zombie Scout — 2/2 — uncommon
Tap an untapped Zombie you control: Target land becomes a Swamp until end of turn.
Tap an untapped Zombie you control: Target creature gains swampwalk until end of turn. (It can't be blocked as long as defending player controls a Swamp.)

## Midnight Entourage
{2}{B}{B} — Creature — Aetherborn Rogue — 3/3 — rare
Other Aetherborn you control get +1/+1.
Whenever this creature or another Aetherborn you control dies, you draw a card and you lose 1 life.

## U.S.S. Discovery, at Black Alert
{3}{G}{G} — Legendary Artifact — Spacecraft — 5/5 — rare
Whenever U.S.S. Discovery enters or attacks, discover 5. (Exile cards from the top of your library until you exile a nonland card with mana value 5 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)
Station
6+ | Flying

## Pestered Wellguard
{3}{U} — Creature — Merfolk Soldier — 3/2 — uncommon
Whenever this creature becomes tapped, create a 1/1 blue and black Faerie creature token with flying.

## Towering Viewpoint
{2} — Artifact Creature — Wall — 0/4 — uncommon
Defender, reach
Leap of Faith — {3}: Target creature gains flying until end of turn.

## Warstorm Surge
{5}{R} — Enchantment — rare
Whenever a creature you control enters, it deals damage equal to its power to any target.

## Merciless Repurposing
{4}{B}{B} — Instant — uncommon
Exile target creature. Incubate 3. (Create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

## Waste Not
{1}{B} — Enchantment — rare
Whenever an opponent discards a creature card, create a 2/2 black Zombie creature token.
Whenever an opponent discards a land card, add {B}{B}.
Whenever an opponent discards a noncreature, nonland card, draw a card.

## Glistening Dawn
{2}{G}{G} — Sorcery — rare
Incubate X twice, where X is the number of lands you control. (To incubate X, create an Incubator token with X +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

## Sinister Cryologist
{2}{U} — Creature — Jellyfish Wizard — 2/3 — common
When this creature enters, target creature an opponent controls gets -3/-0 until end of turn.
Warp {U} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Blood Hypnotist
{2}{R} — Creature — Vampire — 3/3 — uncommon
This creature can't block.
Whenever you sacrifice one or more Blood tokens, target creature can't block this turn. This ability triggers only once each turn.

## Millicent, Restless Revenant
{5}{W}{U} — Legendary Creature — Spirit Soldier — 4/4 — mythic
Affinity for Spirits (This spell costs {1} less to cast for each Spirit you control.)
Flying
Whenever Millicent or another nontoken Spirit you control dies or deals combat damage to a player, create a 1/1 white Spirit creature token with flying.

## Myojin of Seeing Winds
{7}{U}{U}{U} — Legendary Creature — Spirit — 3/3 — rare
Myojin of Seeing Winds enters with a divinity counter on it if you cast it from your hand.
Myojin of Seeing Winds has indestructible as long as it has a divinity counter on it.
Remove a divinity counter from Myojin of Seeing Winds: Draw a card for each permanent you control.

## Dreamscape Artist
{1}{U} — Creature — Human Spellshaper — 1/1 — common
{2}{U}, {T}, Discard a card, Sacrifice a land: Search your library for up to two basic land cards, put them onto the battlefield, then shuffle.

## Encroaching Wastes
(no cost) — Land — uncommon
{T}: Add {C}.
{4}, {T}, Sacrifice this land: Destroy target nonbasic land.

## In Oketra's Name
{1}{W} — Instant — common
Zombies you control get +2/+1 until end of turn. Other creatures you control get +1/+1 until end of turn.

## Revoke Existence
{1}{W} — Sorcery — common
Exile target artifact or enchantment.

## Depala, Pilot Exemplar
{1}{R}{W} — Legendary Creature — Dwarf Pilot — 3/3 — rare
Other Dwarves you control get +1/+1.
Each Vehicle you control gets +1/+1 as long as it's a creature.
Whenever Depala becomes tapped, you may pay {X}. If you do, reveal the top X cards of your library, put all Dwarf and Vehicle cards from among them into your hand, then put the rest on the bottom of your library in a random order.

## Roast
{1}{R} — Sorcery — uncommon
Roast deals 5 damage to target creature without flying.

## Ori, Keeper of Songs
{2}{W} — Legendary Creature — Dwarf Bard — 3/3 — common
Storied (If you control three or more artifacts, legendaries, and/or Sagas, you have an enduring story for the rest of the game.)
As long as you have an enduring story, Ori gets +1/+0 and has vigilance.

## Blade Sliver
{2}{R} — Creature — Sliver — 2/2 — uncommon
All Sliver creatures get +1/+0.

## Sneering Shadewriter
{4}{B} — Creature — Vampire Warlock — 3/3 — common
Flying
When this creature enters, each opponent loses 2 life and you gain 2 life.

## Patient Rebuilding
{3}{U}{U} — Enchantment — rare
At the beginning of your upkeep, target opponent mills three cards, then you draw a card for each land card put into their graveyard this way.

## Sabin, Master Monk
{4}{R} — Legendary Creature — Human Noble Monk — 4/3 — rare
Double strike
Blitz—{2}{R}{R}, Discard a card. (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)
You may cast this card from your graveyard using its blitz ability.

## Resilient Wanderer
{2}{W}{W} — Creature — Human Nomad — 2/3 — uncommon
First strike
Discard a card: This creature gains protection from the color of your choice until end of turn.

## Command Decision
{1}{W} — Sorcery — common
Choose one —
• Destroy target creature with power 4 or greater.
• Draw a card.

## Reins of the Vinesteed
{3}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2.
When enchanted creature dies, you may return this card from your graveyard to the battlefield attached to a creature that shares a creature type with that creature.

## Mona Lisa, Science Geek
{2}{G} — Legendary Creature — Lizard Mutant — 1/3 — uncommon
Reach
{T}: Add X mana of any one color, where X is Mona Lisa's power.

## Doubling Season
{4}{G} — Enchantment — mythic
If an effect would create one or more tokens under your control, it creates twice that many of those tokens instead.
If an effect would put one or more counters on a permanent you control, it puts twice that many of those counters on that permanent instead.

## Tyrant of Discord
{4}{R}{R}{R} — Creature — Elemental — 7/7 — rare
When this creature enters, target opponent chooses a permanent they control at random and sacrifices it. If a nonland permanent is sacrificed this way, repeat this process.

## Two-Handed Axe // Sweeping Cleave
{2}{R} // {1}{R} — Artifact — Equipment // Instant — Adventure — uncommon
Whenever equipped creature attacks, double its power until end of turn.
Equip {1}{R} // Target creature you control gains double strike until end of turn. (Then exile this card. You may cast the artifact later from exile.)

## Lost Auramancers
{2}{W}{W} — Creature — Human Wizard — 3/3 — uncommon
Vanishing 3 (This creature enters with three time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
When this creature dies, if it had no time counters on it, you may search your library for an enchantment card, put it onto the battlefield, then shuffle.

## Volcanic Hammer
{1}{R} — Sorcery — common
Volcanic Hammer deals 3 damage to any target.

## Chief of the Scale
{W}{B} — Creature — Human Warrior — 2/3 — uncommon
Other Warrior creatures you control get +0/+1.

## Reya Dawnbringer
{6}{W}{W}{W} — Legendary Creature — Angel — 4/6 — rare
Flying
At the beginning of your upkeep, you may return target creature card from your graveyard to the battlefield.

## Spare Dagger
{1} — Artifact — Equipment — common
Equipped creature gets +1/+0 and has "Whenever this creature attacks, you may sacrifice Spare Dagger. When you do, this creature deals 1 damage to any target."
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Pharaoh Rama-Tut
{4}{U} — Legendary Creature — Human Noble Villain — 4/4 — uncommon
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
Whenever you cast a noncreature spell, Pharaoh Rama-Tut connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

## Tranquil Frillback
{2}{G} — Creature — Dinosaur — 3/3 — rare
When this creature enters, you may pay {G} up to three times. When you pay this cost one or more times, choose up to that many —
• Destroy target artifact or enchantment.
• Exile target player's graveyard.
• You gain 4 life.

## Deification
{1}{W} — Enchantment — rare
As this enchantment enters, choose a planeswalker type.
Planeswalkers you control of the chosen type have hexproof.
As long as you control a creature, if damage dealt to a planeswalker you control of the chosen type would result in all loyalty counters on it being removed, instead all but one of those counters are removed.

## Fell the Mighty
{4}{W} — Sorcery — rare
Destroy all creatures with power greater than target creature's power.

## Broodwarden
{3}{G}{G} — Creature — Eldrazi Drone — 4/4 — uncommon
Eldrazi Spawn creatures you control get +2/+1.

## Picard, Steadfast Captain
{4}{W}{W} — Legendary Creature — Human Officer — 4/4 — mythic
Whenever Picard enters or attacks, put two +1/+1 counters on another target creature you control.

## Shipwreck Sifters
{1}{U} — Creature — Spirit — 1/2 — common
When this creature enters, draw a card, then discard a card.
Whenever you discard a Spirit card or a card with disturb, put a +1/+1 counter on this creature.

## Endurance
{1}{G}{G} — Creature — Elemental Incarnation — 3/4 — mythic
Flash
Reach
When this creature enters, up to one target player puts all the cards from their graveyard on the bottom of their library in a random order.
Evoke—Exile a green card from your hand.

## Skewer Slinger
{1}{R} — Creature — Dwarf Knight — 1/3 — common
Reach
Whenever this creature blocks or becomes blocked by a creature, this creature deals 1 damage to that creature.

## Updraft
{1}{U} — Instant — common
Target creature gains flying until end of turn.
Draw a card at the beginning of the next turn's upkeep.

## Rakish Heir
{2}{R} — Creature — Vampire — 2/2 — uncommon
Whenever a Vampire you control deals combat damage to a player, put a +1/+1 counter on it.

## Hagi Mob
{4}{R} — Creature — Troll Berserker — 5/4 — common
Boast — {1}{R}: This creature deals 1 damage to any target. (Activate only if this creature attacked this turn and only once each turn.)

## Personify
{1}{W} — Instant — uncommon
Exile target creature you control, then return that card to the battlefield under its owner's control. Create a 1/1 colorless Shapeshifter creature token with changeling. (It's every creature type.)

## Bazaar of Wonders
{3}{U}{U} — World Enchantment — rare
When this enchantment enters, exile all graveyards.
Whenever a player casts a spell, counter it if a card with the same name is in a graveyard or a nontoken permanent with the same name is on the battlefield.

## Azure Mage
{1}{U} — Creature — Human Wizard — 2/1 — uncommon
{3}{U}: Draw a card.

## Dismal Failure
{2}{U}{U} — Instant — uncommon
Counter target spell. Its controller discards a card.

## Undergrowth
{G} — Instant — common
As an additional cost to cast this spell, you may pay {2}{R}.
Prevent all combat damage that would be dealt this turn. If this spell's additional cost was paid, this effect doesn't affect combat damage that would be dealt by red creatures.

## Errant Minion
{2}{U} — Enchantment — Aura — common
Enchant creature
At the beginning of the upkeep of enchanted creature's controller, that player may pay any amount of mana. This Aura deals 2 damage to that player. Prevent X of that damage, where X is the amount of mana that player paid this way.

## Enduring Vitality
{1}{G}{G} — Enchantment Creature — Elk Glimmer — 3/3 — rare
Vigilance
Creatures you control have "{T}: Add one mana of any color."
When Enduring Vitality dies, if it was a creature, return it to the battlefield under its owner's control. It's an enchantment. (It's not a creature.)

## Jedit's Dragoons
{5}{W} — Creature — Cat Soldier — 2/5 — common
Vigilance
When this creature enters, you gain 4 life.

## Ramosian Greatsword
{4}{R} — Artifact — Equipment — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Equipped creature gets +3/+1 and has trample.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Reckless Crew
{3}{R} — Sorcery — rare
Create X 2/1 red Dwarf Berserker creature tokens, where X is the number of Vehicles you control plus the number of Equipment you control. For each of those tokens, you may attach an Equipment you control to it.

## Sweet Oblivion
{1}{U} — Sorcery — uncommon
Target player mills four cards.
Escape—{3}{U}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

## Hunted Bonebrute
{2}{B} — Creature — Skeleton Beast — 6/2 — rare
Menace
When this creature enters, target opponent creates two 1/1 white Dog creature tokens.
When this creature dies, each opponent loses 3 life.
Disguise {1}{B}

## Lady Octopus, Inspired Inventor
{U} — Legendary Creature — Human Scientist Villain — 0/2 — rare
Whenever you draw your first or second card each turn, put an ingenuity counter on Lady Octopus.
{T}: You may cast an artifact spell from your hand with mana value less than or equal to the number of ingenuity counters on Lady Octopus without paying its mana cost.

## Bottle Gnomes
{3} — Artifact Creature — Gnome — 1/3 — uncommon
Sacrifice this creature: You gain 3 life.

## Charisma Bobblehead
{3} — Artifact — Bobblehead — uncommon
{T}: Add one mana of any color.
{4}, {T}: Create X 1/1 white Soldier creature tokens, where X is the number of Bobbleheads you control. Activate only as a sorcery.

## Hot Springs
{1}{G} — Enchantment — Aura — rare
Enchant land you control
Enchanted land has "{T}: Prevent the next 1 damage that would be dealt to any target this turn."

## Uthros Research Craft
{2}{U} — Artifact — Spacecraft — 0/8 — rare
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 12+.)
3+ | Whenever you cast an artifact spell, draw a card. Put a charge counter on this Spacecraft.
12+ | Flying
This Spacecraft gets +1/+0 for each artifact you control.

## Invading Manticore
{5}{R} — Creature — Zombie Manticore — 4/5 — common
When this creature enters, amass Zombies 2. (Put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

## Pinnacle Kill-Ship
{7} — Artifact — Spacecraft — 7/7 — common
When this Spacecraft enters, it deals 10 damage to up to one target creature.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 7+.)
7+ | Flying

## Khan, Vengeful Heart
{2}{B}{B} — Legendary Creature — Human Warrior — 5/3 — mythic
When Khan enters, you may sacrifice another creature or artifact. If you do, draw two cards.
You may cast this card from exile.

## Skill Borrower
{2}{U} — Artifact Creature — Human Wizard — 1/3 — rare
Play with the top card of your library revealed.
As long as the top card of your library is an artifact or creature card, this creature has all activated abilities of that card. (If any of the abilities use that card's name, use this creature's name instead.)

## Little Bear
{2}{G} — Creature — Bear — 3/2 — common
Flash
When this creature enters, untap another target creature you control. If that creature is a Bear, put a +1/+1 counter on it.

## Wizard's Staff
{1}{U} — Artifact — Equipment — rare
Equipped creature has prowess. (Whenever its controller casts a noncreature spell, that creature gets +1/+1 until end of turn.)
If a triggered ability of equipped creature triggers, that ability triggers an additional time.
Equip Wizard {1}
Equip {3}

## Protector of the Wastes
{4}{W}{W} — Creature — Dragon — 5/5 — rare
Flying
When this creature enters or becomes monstrous, exile up to two target artifacts and/or enchantments controlled by different players.
{4}{W}: Monstrosity 3. (If this creature isn't monstrous, put three +1/+1 counters on it and it becomes monstrous.)

## Dragon Appeasement
{3}{B}{R}{G} — Enchantment — uncommon
Skip your draw step.
Whenever you sacrifice a creature, you may draw a card.

## Frost Fair Lure Fish
{5}{U}{R} — Creature — Fish — 7/7 — rare
When this creature enters, create two 1/1 blue Fish creature tokens and create two tapped Treasure tokens.
Fish you control have haste and can't be blocked by Humans.
Foretell {3}{U}{R}

## Simic Signet
{2} — Artifact — uncommon
{1}, {T}: Add {G}{U}.

## Murasa Sproutling
{2}{G} — Creature — Plant Elemental — 3/3 — uncommon
Kicker {1}{G} (You may pay an additional {1}{G} as you cast this spell.)
When this creature enters, if it was kicked, return target card with a kicker ability from your graveyard to your hand.

## Omen of the Hunt
{2}{G} — Enchantment — common
Flash
When this enchantment enters, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
{2}{G}, Sacrifice this enchantment: Scry 2.

## Madcap Experiment
{3}{R} — Sorcery — rare
Reveal cards from the top of your library until you reveal an artifact card. Put that card onto the battlefield and the rest on the bottom of your library in a random order. Madcap Experiment deals damage to you equal to the number of cards revealed this way.

## Burst of Speed
{R} — Sorcery — common
Creatures you control gain haste until end of turn. (They can attack and {T} even if they just came under your control.)

## White Lotus Tile
{4} — Artifact — mythic
This artifact enters tapped.
{T}: Add X mana of any one color, where X is the greatest number of creatures you control that have a creature type in common.

## Dragon Wings
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature has flying.
Cycling {1}{U} ({1}{U}, Discard this card: Draw a card.)
When a creature with mana value 6 or greater enters, you may return this card from your graveyard to the battlefield attached to that creature.

## Samite Blessing
{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature has "{T}: The next time a source of your choice would deal damage to target creature this turn, prevent that damage."

## Consuming Tide
{2}{U}{U} — Sorcery — rare
Each player chooses a nonland permanent they control. Return all nonland permanents not chosen this way to their owners' hands. Then you draw a card for each opponent who has more cards in their hand than you.

## The Vision
{4} — Legendary Artifact Creature — Robot Hero — 2/5 — rare
Flying, vigilance
Whenever you cast a noncreature spell, choose one that hasn't been chosen this turn —
• Solar Beam — The Vision gains double strike until end of turn.
• Density Control — The Vision gains indestructible until end of turn.
• Technopathy — Draw a card.

## The Mindskinner
{U}{U}{U} — Legendary Enchantment Creature — Nightmare — 10/1 — rare
The Mindskinner can't be blocked.
If a source you control would deal damage to an opponent, prevent that damage and each opponent mills that many cards.

## Pack's Disdain
{1}{B} — Instant — common
Choose a creature type. Target creature gets -1/-1 until end of turn for each permanent of the chosen type you control.

## Faith Unbroken
{3}{W} — Enchantment — Aura — uncommon
Enchant creature you control
When this Aura enters, exile target creature an opponent controls until this Aura leaves the battlefield.
Enchanted creature gets +2/+2.

## Quicksilver, Brash Blur
{R} — Legendary Creature — Mutant Hero — 1/1 — rare
If Quicksilver, Brash Blur is in your opening hand, you may begin the game with him on the battlefield.
Haste
Power-up — {4}{R}: Put a +1/+1 counter and a double strike counter on Quicksilver. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

## Assembly-Worker
{3} — Artifact Creature — Assembly-Worker — 2/2 — common
{T}: Target Assembly-Worker creature gets +1/+1 until end of turn.

## Universal Solvent
{1} — Artifact — common
{7}, {T}, Sacrifice this artifact: Destroy target permanent.

## Notion Rain
{1}{U}{B} — Sorcery — common
Surveil 2, then draw two cards. Notion Rain deals 2 damage to you. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Malevolent Witchkite
{4}{B}{B} — Creature — Dragon Warlock — 5/4 — rare
Flying
When this creature enters, sacrifice any number of artifacts, enchantments, and/or tokens, then draw that many cards.

## Fake Your Own Death
{1}{B} — Instant — common
Until end of turn, target creature gets +2/+0 and gains "When this creature dies, return it to the battlefield tapped under its owner's control and you create a Treasure token." (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Rubble Reading
{3}{R} — Sorcery — common
Destroy target land. Scry 2.

## Call the Gatewatch
{2}{W} — Sorcery — rare
Search your library for a planeswalker card, reveal it, put it into your hand, then shuffle.

## Charge Across the Araba
{4}{W} — Instant — Arcane — uncommon
Sweep — Return any number of Plains you control to their owner's hand. Creatures you control get +1/+1 until end of turn for each Plains returned this way.

## Stature, Young Avenger
{1}{R/G} — Legendary Creature — Human Hero — 2/2 — uncommon
Reach (This creature can block creatures with flying.)
Whenever you cast a noncreature spell, Stature has base power and toughness 4/4 until end of turn.

## Irencrag Pyromancer
{2}{R} — Creature — Human Wizard — 0/4 — rare
Whenever you draw your second card each turn, this creature deals 3 damage to any target.

## Hero's Resolve
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+5.

## Troop of Ponies
{2} — Creature — Horse — 2/1 — uncommon
{2}, {T}, Sacrifice this creature: Search your library for up to two basic land cards, reveal them, put one onto the battlefield tapped and the other into your hand, then shuffle.

## Winnower Patrol
{2}{G} — Creature — Elf Warrior — 3/2 — common
Kinship — At the beginning of your upkeep, you may look at the top card of your library. If it shares a creature type with this creature, you may reveal it. If you do, put a +1/+1 counter on this creature.

## Third Path Savant
{2}{U} — Creature — Human Wizard — 2/3 — common
{7}: Draw two cards.

## Shell of the Last Kappa
{3} — Legendary Artifact — rare
{3}, {T}: Exile target instant or sorcery spell that targets you. (The spell has no effect.)
{3}, {T}, Sacrifice Shell of the Last Kappa: You may cast a spell from among cards exiled with Shell of the Last Kappa without paying its mana cost.

## Keldon Flamesage
{2}{R} — Creature — Human Shaman — 2/3 — rare
Enlist
Whenever this creature attacks, look at the top X cards of your library, where X is this creature's power. You may exile an instant or sorcery card with mana value X or less from among them. Put the rest on the bottom of your library in a random order. You may cast the exiled card without paying its mana cost.

## Aisling Leprechaun
{G} — Creature — Faerie — 1/1 — common
Whenever this creature blocks or becomes blocked by a creature, that creature becomes green. (This effect lasts indefinitely.)

## Web-Warriors
{4}{G/W} — Creature — Spider Hero — 4/3 — uncommon
When this creature enters, put a +1/+1 counter on each other creature you control.

## Omarthis, Ghostfire Initiate
{X}{X} — Legendary Creature — Spirit Snake — 0/0 — mythic
Omarthis enters with X +1/+1 counters on it.
Whenever you put one or more +1/+1 counters on another colorless creature, you may put a +1/+1 counter on Omarthis.
When Omarthis dies, manifest a number of cards from the top of your library equal to the number of counters on it.

## Dark Apostle
{3}{R} — Creature — Astartes Warlock — 3/3 — rare
Gift of Chaos — {3}, {T}: The next noncreature spell you cast this turn has cascade. (When you cast that spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)

## Runebound Wolf
{1}{R} — Creature — Wolf — 2/2 — uncommon
{3}{R}, {T}: This creature deals damage equal to the number of Wolves and Werewolves you control to target opponent.

## Dwalin, Weaponmaster
{1}{R/W} — Legendary Creature — Dwarf Warrior — 2/1 — rare
First strike
Whenever Dwalin enters or attacks, put a hone counter on each Equipment you control. (Each hone counter on an Equipment grants +1/+0 to equipped creature.)

## Bioshift
{G/U} — Instant — common
Move any number of +1/+1 counters from target creature onto another target creature with the same controller.

## Captain America, Team Leader
{R}{W}{U} — Legendary Creature — Human Soldier Hero — 3/3 — mythic
Whenever another Hero you control enters, it gains vigilance and haste until end of turn. Put a +1/+1 counter on that Hero and a +1/+1 counter on Captain America.
