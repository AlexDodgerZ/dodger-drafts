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

## Ghoul's Feast
{1}{B} — Instant — uncommon
Target creature gets +X/+0 until end of turn, where X is the number of creature cards in your graveyard.

## Magmatic Sprinter
{2}{R} — Creature — Phyrexian Warrior — 3/2 — uncommon
Haste
When this creature enters, put two oil counters on target artifact or creature you control.
At the beginning of your end step, return this creature to its owner's hand unless you remove two oil counters from it.

## Shire Terrace
(no cost) — Land — common
{T}: Add {C}.
{1}, {T}, Sacrifice this land: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Worthy Cause
{W} — Instant — uncommon
Buyback {2} (You may pay an additional {2} as you cast this spell. If you do, put this card into your hand as it resolves.)
As an additional cost to cast this spell, sacrifice a creature.
You gain life equal to the sacrificed creature's toughness.

## Leo's Guidance
{2}{W} — Instant — uncommon
Put a +1/+1 counter on each of up to three target creatures. Untap them.

## Incremental Growth
{3}{G}{G} — Sorcery — uncommon
Put a +1/+1 counter on target creature, two +1/+1 counters on another target creature, and three +1/+1 counters on a third target creature.

## Field-Tested Frying Pan
{2}{W} — Artifact — Equipment — rare
When this Equipment enters, create a Food token, then create a 1/1 white Halfling creature token and attach this Equipment to it.
Equipped creature has "Whenever you gain life, this creature gets +X/+X until end of turn, where X is the amount of life you gained."
Equip {2}

## Eon Hub
{5} — Artifact — rare
Players skip their upkeep steps.

## Pardic Firecat
{3}{R} — Creature — Elemental Cat — 2/3 — common
Haste
If this card is in a graveyard, effects from spells named Flame Burst count it as a card named Flame Burst.

## Captain of Umbar
{2}{U} — Creature — Human Pirate — 2/3 — common
{1}, {T}: Draw a card, then discard a card.

## Pest Summoning
{1}{B/G}{B/G} — Sorcery — Lesson — common
Create two 1/1 black and green Pest creature tokens with "When this token dies, you gain 1 life."

## Tale of Katara and Toph
{2}{G} — Enchantment — rare
Creatures you control have "Whenever this creature becomes tapped for the first time during each of your turns, put a +1/+1 counter on it."

## Rending Vines
{1}{G}{G} — Instant — Arcane — common
Destroy target artifact or enchantment if its mana value is less than or equal to the number of cards in your hand.
Draw a card.

## Lin Sivvi, Defiant Hero
{1}{W}{W} — Legendary Creature — Human Rebel — 1/3 — rare
{X}, {T}: Search your library for a Rebel permanent card with mana value X or less, put it onto the battlefield, then shuffle.
{3}: Put target Rebel card from your graveyard on the bottom of your library.

## Ori, Plate Stacker
{5}{W}{W} — Legendary Creature — Dwarf Bard — 3/3 — rare
When Ori enters, destroy all artifacts and enchantments your opponents control. You gain 1 life for each permanent destroyed this way.

## Peppersmoke
{B} — Kindred Instant — Faerie — common
Target creature gets -1/-1 until end of turn. If you control a Faerie, draw a card.

## Fatehold Chronologist // Peer Review
{1}{W/U} // {2}{W/U} — Creature — Bird Wizard // Sorcery — 1/2 — common
Flying
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Create a 2/2 colorless Wizard Soldier creature token named Cadet. Surveil 1.

## Skewer the Critics
{2}{R} — Sorcery — common
Spectacle {R} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.)
Skewer the Critics deals 3 damage to any target.

## Evil Twin
{2}{U}{B} — Creature — Shapeshifter — 0/0 — rare
You may have this creature enter as a copy of any creature on the battlefield, except it has "{U}{B}, {T}: Destroy target creature with the same name as this creature."

## Stone Retrieval Unit
{4} — Artifact Creature — Construct — 2/3 — common
When this creature enters, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

## Archfiend of the Dross
{2}{B}{B} — Creature — Phyrexian Demon — 6/6 — rare
Flying
This creature enters with four oil counters on it.
At the beginning of your upkeep, remove an oil counter from this creature. Then if it has no oil counters on it, you lose the game.
Whenever a creature an opponent controls dies, its controller loses 2 life.

## Jace, Ingenious Mind-Mage
{4}{U}{U} — Legendary Planeswalker — Jace — mythic
+1: Draw a card.
+1: Untap all creatures you control.
−9: Gain control of up to three target creatures.

## The Great Henge
{7}{G}{G} — Legendary Artifact — mythic
This spell costs {X} less to cast, where X is the greatest power among creatures you control.
{T}: Add {G}{G}. You gain 2 life.
Whenever a nontoken creature you control enters, put a +1/+1 counter on it and draw a card.

## Viridian Zealot
{G}{G} — Creature — Elf Warrior — 2/1 — rare
{1}{G}, Sacrifice this creature: Destroy target artifact or enchantment.

## Malachite Talisman
{2} — Artifact — uncommon
Whenever a player casts a green spell, you may pay {3}. If you do, untap target permanent.

## Aura Gnarlid
{2}{G} — Creature — Beast — 2/2 — common
Creatures with power less than this creature's power can't block it.
This creature gets +1/+1 for each Aura on the battlefield.

## Scornful Aether-Lich
{3}{U} — Artifact Creature — Zombie Wizard — 2/4 — uncommon
{W}{B}: This creature gains fear and vigilance until end of turn. (Attacking doesn't cause it to tap, and it can't be blocked except by artifact creatures and/or black creatures.)

## Courageous Outrider
{3}{W} — Creature — Human Scout — 3/4 — uncommon
When this creature enters, look at the top four cards of your library. You may reveal a Human card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

## Triplicate Titan
{9} — Artifact Creature — Golem — 9/9 — rare
Flying, vigilance, trample
When this creature dies, create a 3/3 colorless Golem artifact creature token with flying, a 3/3 colorless Golem artifact creature token with vigilance, and a 3/3 colorless Golem artifact creature token with trample.

## Zendikar Resurgent
{5}{G}{G} — Enchantment — rare
Whenever you tap a land for mana, add one mana of any type that land produced. (The types of mana are white, blue, black, red, green, and colorless.)
Whenever you cast a creature spell, draw a card.

## Duplicity
{3}{U}{U} — Enchantment — rare
When this enchantment enters, exile the top five cards of your library face down.
At the beginning of your upkeep, you may exile all cards from your hand face down. If you do, put all other cards you own exiled with this enchantment into your hand.
At the beginning of your end step, discard a card.
When you lose control of this enchantment, put all cards exiled with this enchantment into their owner's graveyard.

## Ghost Council of Orzhova
{W}{W}{B}{B} — Legendary Creature — Spirit — 4/4 — rare
When Ghost Council of Orzhova enters, target opponent loses 1 life and you gain 1 life.
{1}, Sacrifice a creature: Exile Ghost Council of Orzhova. Return it to the battlefield under its owner's control at the beginning of the next end step.

## Healing Salve
{W} — Instant — common
Choose one —
• Target player gains 3 life.
• Prevent the next 3 damage that would be dealt to any target this turn.

## Cabaretti Ascendancy
{R}{G}{W} — Enchantment — rare
At the beginning of your upkeep, look at the top card of your library. If it's a creature or planeswalker card, you may reveal it and put it into your hand. If you don't put the card into your hand, you may put it on the bottom of your library.

## Laelia, the Blade Reforged
{2}{R} — Legendary Creature — Spirit Warrior — 2/2 — rare
Haste
Whenever Laelia attacks, exile the top card of your library. You may play that card this turn.
Whenever one or more cards are put into exile from your library and/or your graveyard, put a +1/+1 counter on Laelia.

## Curse of Death's Hold
{3}{B}{B} — Enchantment — Aura Curse — rare
Enchant player
Creatures enchanted player controls get -1/-1.

## Professor Hojo
{1}{G} — Legendary Creature — Human Scientist — 2/2 — rare
The first activated ability you activate during your turn that targets a creature you control costs {2} less to activate.
Whenever one or more creatures you control become the target of an activated ability, draw a card. This ability triggers only once each turn.

## Bog Rats
{B} — Creature — Rat — 1/1 — common
This creature can't be blocked by Walls.

## Citadel of Pain
{2}{R} — Enchantment — uncommon
At the beginning of each player's end step, this enchantment deals X damage to that player, where X is the number of untapped lands they control.

## Syr Faren, the Hengehammer
{G}{G} — Legendary Creature — Human Knight — 2/2 — uncommon
Whenever Syr Faren attacks, another target attacking creature gets +X/+X until end of turn, where X is Syr Faren's power.

## Skyhunter Cub
{2}{W} — Creature — Cat Knight — 2/2 — common
As long as this creature is equipped, it gets +1/+1 and has flying.

## Unassuming Sage
{1}{W} — Creature — Human Peasant Wizard — 2/2 — common
When this creature enters, you may pay {2}. If you do, create a Sorcerer Role token attached to it. (Enchanted creature gets +1/+1 and has "Whenever this creature attacks, scry 1.")

## Symbiote Spider-Man
{2}{U/B} — Legendary Creature — Symbiote Spider Hero — 2/4 — rare
Whenever this creature deals combat damage to a player, look at that many cards from the top of your library. Put one of them into your hand and the rest into your graveyard.
Find New Host — {2}{U/B}, Exile this card from your graveyard: Put a +1/+1 counter on target creature you control. It gains this card's other abilities. Activate only as a sorcery.

## Break Open
{1}{R} — Instant — common
Turn target face-down creature an opponent controls face up.

## Razor Pendulum
{4} — Artifact — rare
At the beginning of each player's end step, if that player has 5 or less life, this artifact deals 2 damage to that player.

## Scalding Devil
{1}{R} — Creature — Devil — 1/1 — common
{2}{R}: This creature deals 1 damage to target player or planeswalker.

## Arcbound Whelp
{3}{R} — Artifact Creature — Dragon — 0/0 — uncommon
Flying
{R}: This creature gets +1/+0 until end of turn.
Modular 2 (This creature enters with two +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

## Ajani, Inspiring Leader
{4}{W}{W} — Legendary Planeswalker — Ajani — mythic
+2: You gain 2 life. Put two +1/+1 counters on up to one target creature.
−3: Exile target creature. Its controller gains 2 life.
−10: Creatures you control gain flying and double strike until end of turn.

## Treetop Rangers
{2}{G} — Creature — Elf Ranger — 2/2 — common
This creature can't be blocked except by creatures with flying.

## Civic Saber
{1} — Artifact — Equipment — uncommon
Equipped creature gets +1/+0 for each of its colors.
Equip {1}

## Helm of Awakening
{2} — Artifact — rare
Spells cost {1} less to cast.

## Soul Sear
{2}{R} — Instant — uncommon
Soul Sear deals 5 damage to target creature or planeswalker. That permanent loses indestructible until end of turn.

## The Brute
{1}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+0.
{R}{R}{R}: Regenerate enchanted creature.

## Longtusk Cub
{1}{G} — Creature — Cat — 2/2 — uncommon
Whenever this creature deals combat damage to a player, you get {E}{E} (two energy counters).
Pay {E}{E}: Put a +1/+1 counter on this creature.

## Kels, Fight Fixer
{2}{B}{B} — Legendary Creature — Azra Warlock — 4/3 — rare
Menace
Whenever you sacrifice a creature, you may pay {U/B}. If you do, draw a card. ({U/B} can be paid with either {U} or {B}.)
{1}, Sacrifice a creature: Kels gains indestructible until end of turn.

## Engineered Plague
{2}{B} — Enchantment — uncommon
As this enchantment enters, choose a creature type.
All creatures of the chosen type get -1/-1.

## H.E.R.B.I.E., Lovable Robot
{2} — Legendary Artifact Creature — Robot Scout — 1/1 — rare
Flying
At the beginning of combat on your turn, if you've cast a noncreature spell this turn, surveil 1.
{T}: Add {C}.
{1}, {T}: Add one mana of any color.

## Nightshade Seer
{3}{B} — Creature — Human Wizard — 1/1 — uncommon
{2}{B}, {T}: Reveal any number of black cards in your hand. Target creature gets -X/-X until end of turn, where X is the number of cards revealed this way.

## Orcish Siegemaster
{2}{R} — Creature — Orc Soldier — 0/5 — rare
Trample
Other Orcs and Goblins you control have trample.
Whenever this creature attacks, it gets +X/+0 until end of turn, where X is the greatest power among creatures you control.

## Goblin Rock Sled
{1}{R} — Creature — Goblin — 3/1 — common
Trample
This creature doesn't untap during your untap step if it attacked during your last turn.
This creature can't attack unless defending player controls a Mountain.

## Catalog
{2}{U} — Instant — common
Draw two cards, then discard a card.

## Abstruse Interference
{2}{U} — Instant — common
Devoid (This card has no color.)
Counter target spell unless its controller pays {1}. You create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}." ({C} represents colorless mana.)

## Heroes' Hangout
{R} — Sorcery — uncommon
Choose one —
• Date Night — Exile the top two cards of your library. Choose one of them. Until the end of your next turn, you may play that card.
• Patrol Night — One or two target creatures each get +1/+0 and gain first strike until end of turn.

## Polymorphous Rush
{2}{U} — Instant — rare
Strive — This spell costs {1}{U} more to cast for each target beyond the first.
Choose a creature on the battlefield. Any number of target creatures you control each become a copy of that creature until end of turn.

## Kwia Vigorbloom
{3}{G}{W}{W} — Legendary Creature — Elder Sphinx — 6/6 — mythic
Flying, vigilance, lifelink, ward {2}
Whenever you gain life, create a colorless artifact token named Lotus with "{T}, Sacrifice this token: Add three mana of any one color." This ability triggers only once each turn.

## Frantic Search
{2}{U} — Instant — common
Draw two cards, then discard two cards. Untap up to three lands.

## Gravebreaker Lamia
{4}{B} — Enchantment Creature — Snake Lamia — 4/4 — rare
Lifelink
When this creature enters, search your library for a card, put it into your graveyard, then shuffle.
Spells you cast from your graveyard cost {1} less to cast.

## Bridled Bighorn
{3}{W} — Creature — Sheep Mount — 3/4 — common
Vigilance
Whenever this creature attacks while saddled, create a 1/1 white Sheep creature token.
Saddle 2 (Tap any number of other creatures you control with total power 2 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Sphinx's Disciple
{3}{U}{U} — Creature — Human Wizard — 2/2 — common
Flying
Inspired — Whenever this creature becomes untapped, draw a card.

## Adarkar Windform
{4}{U} — Snow Creature — Illusion — 3/3 — uncommon
Flying
{1}{S}: Target creature loses flying until end of turn. ({S} can be paid with one mana from a snow source.)

## Bubbling Muck
{B} — Sorcery — common
Until end of turn, whenever a player taps a Swamp for mana, that player adds an additional {B}.

## Scrap Welder
{2}{R} — Creature — Goblin Artificer — 3/3 — rare
{T}, Sacrifice an artifact with mana value X: Return target artifact card with mana value less than X from your graveyard to the battlefield. It gains haste until end of turn.

## Merchant Scroll
{1}{U} — Sorcery — uncommon
Search your library for a blue instant card, reveal that card, put it into your hand, then shuffle.

## Wrexial, the Risen Deep
{3}{U}{U}{B} — Legendary Creature — Kraken — 5/8 — mythic
Islandwalk, swampwalk (This creature can't be blocked as long as defending player controls an Island or a Swamp.)
Whenever Wrexial deals combat damage to a player, you may cast target instant or sorcery card from that player's graveyard without paying its mana cost. If that spell would be put into a graveyard, exile it instead.

## Temporal Cascade
{5}{U}{U} — Sorcery — rare
Choose one —
• Each player shuffles their hand and graveyard into their library.
• Each player draws seven cards.
Entwine {2} (Choose both if you pay the entwine cost.)

## Gisela, the Broken Blade
{2}{W}{W} — Legendary Creature — Angel Horror — 4/3 — mythic
Flying, first strike, lifelink
At the beginning of your end step, if you both own and control Gisela and a creature named Bruna, the Fading Light, exile them, then meld them into Brisela, Voice of Nightmares.

## Baneblade Scoundrel // Baneclaw Marauder
{3}{B} — Creature — Human Rogue Werewolf // Creature — Werewolf — 4/3 — uncommon
Whenever this creature becomes blocked, each creature blocking it gets -1/-1 until end of turn.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever this creature becomes blocked, each creature blocking it gets -1/-1 until end of turn.
Whenever a creature blocking this creature dies, that creature's controller loses 1 life.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Captain America's Shield
{2} — Legendary Artifact — Equipment — rare
Indestructible
Equipped creature gets +0/+8 and has vigilance.
Whenever equipped creature attacks, tap target creature defending player controls.
Equip {2}

## Sharpshooter Elf
{2}{G} — Creature — Elf Ranger — */2 — uncommon
Reach
Sharpshooter Elf's power is equal to the number of creatures you control.
When this creature enters, it deals damage equal to its power to target creature with flying an opponent controls.

## Ajani Goldmane
{2}{W}{W} — Legendary Planeswalker — Ajani — mythic
+1: You gain 2 life.
−1: Put a +1/+1 counter on each creature you control. Those creatures gain vigilance until end of turn.
−6: Create a white Avatar creature token. It has "This token's power and toughness are each equal to your life total."

## Honest Work
{U} — Enchantment — Aura — uncommon
Enchant creature an opponent controls
When this Aura enters, tap enchanted creature and remove all counters from it.
Enchanted creature loses all abilities and is a Citizen with base power and toughness 1/1 and "{T}: Add {C}" named Humble Merchant. (It loses all other creature types and names.)

## Jeweled Torque
{2} — Artifact — uncommon
As this artifact enters, choose a color.
Whenever a player casts a spell of the chosen color, you may pay {2}. If you do, you gain 2 life.

## Land Tax
{W} — Enchantment — mythic
At the beginning of your upkeep, if an opponent controls more lands than you, you may search your library for up to three basic land cards, reveal them, put them into your hand, then shuffle.

## Doomsday Excruciator
{B}{B}{B}{B}{B}{B} — Creature — Demon — 6/6 — rare
Flying
When this creature enters, if it was cast, each player exiles all but the bottom six cards of their library face down.
At the beginning of your upkeep, draw a card.

## Arcanum Wings
{1}{U} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has flying.
Aura swap {2}{U} ({2}{U}: Exchange this Aura with an Aura card in your hand.)

## Thopter Mechanic
{1}{U} — Creature — Human Artificer — 2/1 — uncommon
Whenever you draw your second card each turn, put a +1/+1 counter on this creature.
When this creature dies, create a 1/1 colorless Thopter artifact creature token with flying.

## Mana Vault
{1} — Artifact — mythic
This artifact doesn't untap during your untap step.
At the beginning of your upkeep, you may pay {4}. If you do, untap this artifact.
At the beginning of your draw step, if this artifact is tapped, it deals 1 damage to you.
{T}: Add {C}{C}{C}.

## Sandworm
{4}{R} — Creature — Worm — 5/4 — uncommon
Haste
When this creature enters, destroy target land. Its controller may search their library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Vanquisher's Banner
{5} — Artifact — rare
As this artifact enters, choose a creature type.
Creatures you control of the chosen type get +1/+1.
Whenever you cast a creature spell of the chosen type, draw a card.

## Burn at the Stake
{2}{R}{R}{R} — Sorcery — rare
As an additional cost to cast this spell, tap any number of untapped creatures you control.
Burn at the Stake deals damage to any target equal to three times the number of creatures tapped this way.

## Flowstone Surge
{1}{R} — Enchantment — uncommon
Creatures you control get +1/-1.

## Naya Soulbeast
{6}{G}{G} — Creature — Beast — 0/0 — rare
When you cast this spell, each player reveals the top card of their library. This creature enters with X +1/+1 counters on it, where X is the total mana value of all cards revealed this way.
Trample

## Azorius Cluestone
{3} — Artifact — common
{T}: Add {W} or {U}.
{W}{U}, {T}, Sacrifice this artifact: Draw a card.

## Dig Site Inventory
{W} — Sorcery — common
Put a +1/+1 counter on target creature you control. It gains vigilance until end of turn.
Flashback {W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Aeronaut Admiral
{3}{W} — Creature — Human Pilot — 3/1 — uncommon
Flying
Vehicles you control have flying.

## Reaver Titan
{7} — Artifact — Vehicle — 10/10 — rare
Void Shields — Protection from mana value 3 or less
Gatling Blaster — Whenever this Vehicle attacks, it deals 5 damage to each opponent.
Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

## Town Greeter
{1}{G} — Creature — Human Citizen — 1/1 — common
When this creature enters, mill four cards. You may put a land card from among them into your hand. If you put a Town card into your hand this way, you gain 2 life. (To mill four cards, a player puts the top four cards of their library into their graveyard.)

## Aura Shards
{1}{G}{W} — Enchantment — uncommon
Whenever a creature you control enters, you may destroy target artifact or enchantment.

## Brightling
{1}{W}{W} — Creature — Shapeshifter — 3/3 — mythic
{W}: This creature gains vigilance until end of turn.
{W}: This creature gains lifelink until end of turn.
{W}: Return this creature to its owner's hand.
{1}: This creature gets +1/-1 or -1/+1 until end of turn.

## Raven Guild Master
{1}{U}{U} — Creature — Human Wizard Mutant — 1/1 — rare
Whenever this creature deals combat damage to a player, that player exiles the top ten cards of their library.
Morph {2}{U}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Gold-Forged Thopteryx
{W}{U} — Artifact Creature — Dinosaur Thopter — 1/3 — uncommon
Flying, lifelink
Each legendary permanent you control has ward {2}. (Whenever it becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)

## Oblivion Crown
{1}{B} — Enchantment — Aura — common
Flash (You may cast this spell any time you could cast an instant.)
Enchant creature
Enchanted creature has "Discard a card: This creature gets +1/+1 until end of turn."

## Zhalfirin Knight
{2}{W} — Creature — Human Knight — 2/2 — common
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
{W}{W}: This creature gains first strike until end of turn.

## Krenko, Mob Boss
{2}{R}{R} — Legendary Creature — Goblin Warrior — 3/3 — rare
{T}: Create X 1/1 red Goblin creature tokens, where X is the number of Goblins you control.

## Infinite Guideline Station
{W}{U}{B}{R}{G} — Legendary Artifact — Spacecraft — 7/15 — rare
When Infinite Guideline Station enters, create a tapped 2/2 colorless Robot artifact creature token for each multicolored permanent you control.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 12+.)
12+ | Flying
Whenever Infinite Guideline Station attacks, draw a card for each multicolored permanent you control.

## Urborg Phantom
{2}{B} — Creature — Spirit Minion — 3/1 — common
This creature can't block.
{U}: Prevent all combat damage that would be dealt to and dealt by this creature this turn.

## Admiral's Order
{1}{U}{U} — Instant — rare
Raid — If you attacked this turn, you may pay {U} rather than pay this spell's mana cost.
Counter target spell.

## Evolutionary Escalation
{1}{G} — Enchantment — uncommon
At the beginning of your upkeep, put three +1/+1 counters on target creature you control and three +1/+1 counters on target creature an opponent controls.

## Kavu Aggressor
{2}{R} — Creature — Kavu — 3/2 — common
Kicker {4} (You may pay an additional {4} as you cast this spell.)
This creature can't block.
If this creature was kicked, it enters with a +1/+1 counter on it.

## Spider Food
{2}{G} — Sorcery — common
Destroy up to one target artifact, enchantment, or creature with flying. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Xathrid Necromancer
{2}{B} — Creature — Human Wizard — 2/2 — rare
Whenever this creature or another Human creature you control dies, create a tapped 2/2 black Zombie creature token.

## Augusta, Order Returned
{2}{W} — Legendary Creature — Spirit Advisor — 1/3 — rare
Flying, vigilance
Whenever Augusta attacks, each player exiles a card from their graveyard. When one or more nonland cards are exiled this way, put that many +1/+1 counters on target attacking creature.

## Sootwalkers
{2}{B/R}{B/R} — Creature — Elemental Rogue — 3/3 — common
This creature can't be blocked by white creatures.

## Territorial Allosaurus
{2}{G}{G} — Creature — Dinosaur — 5/5 — rare
Kicker {2}{G} (You may pay an additional {2}{G} as you cast this spell.)
When this creature enters, if it was kicked, it fights another target creature.

## Treva, the Renewer
{3}{G}{W}{U} — Legendary Creature — Dragon — 6/6 — rare
Flying
Whenever Treva deals combat damage to a player, you may pay {2}{W}. If you do, choose a color, then you gain 1 life for each permanent of that color.

## Exiled Doomsayer
{1}{W} — Creature — Human Cleric — 1/2 — rare
All morph costs cost {2} more. (This doesn't affect the cost to cast creature spells face down.)

## Pestilent Haze
{1}{B}{B} — Sorcery — uncommon
Choose one —
• All creatures get -2/-2 until end of turn.
• Remove two loyalty counters from each planeswalker.

## Plated Pegasus
{2}{W} — Creature — Pegasus — 1/2 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Flying
If a spell would deal damage to a permanent or player, prevent 1 damage that spell would deal to that permanent or player.

## Empyreal Voyager
{1}{G}{U} — Creature — Vedalken Scout — 2/3 — uncommon
Flying, trample
Whenever this creature deals combat damage to a player, you get that many {E} (energy counters).

## Kitsune Healer
{3}{W} — Creature — Fox Cleric — 2/2 — common
{T}: Prevent the next 1 damage that would be dealt to any target this turn.
{T}: Prevent all damage that would be dealt to target legendary creature this turn.

## Ion Storm
{2}{R} — Enchantment — rare
{1}{R}, Remove a +1/+1 counter or a charge counter from a permanent you control: This enchantment deals 2 damage to any target.

## Unleash the Inferno
{1}{B}{R}{G} — Instant — rare
Unleash the Inferno deals 7 damage to target creature or planeswalker. When it deals excess damage this way, destroy target artifact or enchantment an opponent controls with mana value less than or equal to that amount of excess damage.

## Esquire of the King
{W} — Creature — Human Soldier — 1/1 — common
{4}{W}, {T}: Creatures you control get +1/+1 until end of turn. This ability costs {2} less to activate if you control a legendary creature.

## Rubblebelt Raiders
{1}{R/G}{R/G}{R/G} — Creature — Human Warrior — 3/3 — rare
Whenever this creature attacks, put a +1/+1 counter on it for each attacking creature you control.

## Blood Feud
{4}{R}{R} — Sorcery — uncommon
Target creature fights another target creature. (Each deals damage equal to its power to the other.)

## Surgespanner
{2}{U}{U} — Creature — Merfolk Wizard — 2/2 — rare
Whenever this creature becomes tapped, you may pay {1}{U}. If you do, return target permanent to its owner's hand.

## Whipflare
{1}{R} — Sorcery — uncommon
Whipflare deals 2 damage to each nonartifact creature.

## Field of Souls
{2}{W}{W} — Enchantment — uncommon
Whenever a nontoken creature is put into your graveyard from the battlefield, create a 1/1 white Spirit creature token with flying.

## Ruric Thar, the Unbowed
{4}{R}{G} — Legendary Creature — Ogre Warrior — 6/6 — rare
Reach, vigilance
Ruric Thar attacks each combat if able.
Whenever a player casts a noncreature spell, Ruric Thar deals 6 damage to that player.

## Krydle of Baldur's Gate
{U}{B} — Legendary Creature — Human Elf Rogue — 1/3 — uncommon
Whenever Krydle deals combat damage to a player, that player loses 1 life and mills a card, then you gain 1 life and scry 1.
Whenever you attack, you may pay {2}. If you do, target creature can't be blocked this turn.

## Cleansing Meditation
{1}{W}{W} — Sorcery — uncommon
Destroy all enchantments.
Threshold — If there are seven or more cards in your graveyard, instead destroy all enchantments, then return all cards in your graveyard destroyed this way to the battlefield.

## Thoughtbind
{2}{U} — Instant — common
Counter target spell with mana value 4 or less.

## Woolly Razorback
{2}{W}{W} — Creature — Boar Beast — 7/7 — rare
This creature enters with three ice counters on it.
As long as this creature has an ice counter on it, prevent all combat damage it would deal and it has defender.
Whenever this creature blocks, remove an ice counter from it.

## Meeting of Minds
{3}{U} — Instant — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Draw two cards.

## Narset, Parter of Veils
{1}{U}{U} — Legendary Planeswalker — Narset — uncommon
Each opponent can't draw more than one card each turn.
−2: Look at the top four cards of your library. You may reveal a noncreature, nonland card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Coward // Killer
{1}{R} // {2}{R}{R} — Sorcery // Sorcery — rare
Target creature can't block this turn and becomes a Coward in addition to its other types until end of turn.
Time travel. // Killer deals 3 damage to target creature and each other creature that shares a creature type with it.

## Culmination of Studies
{X}{U}{R} — Sorcery — rare
Exile the top X cards of your library. For each land card exiled this way, create a Treasure token. For each blue card exiled this way, draw a card. For each red card exiled this way, Culmination of Studies deals 1 damage to each opponent.

## Magmakin Artillerist
{2}{R} — Creature — Elemental Pirate — 1/4 — common
Whenever you discard one or more cards, this creature deals that much damage to each opponent.
Cycling {1}{R} ({1}{R}, Discard this card: Draw a card.)
When you cycle this card, it deals 1 damage to each opponent.

## The Lord of the Eagles
{7}{U}{U} — Legendary Creature — Bird Noble — 8/8 — rare
Flash
This spell costs {X} less to cast, where X is the total power of creatures you control with flying.
Flying

## Sarcomite Myr
{2}{U} — Artifact Creature — Phyrexian Myr — 2/1 — common
{2}: This creature gains flying until end of turn.
{2}, Sacrifice this creature: Draw a card.

## Saltblast
{3}{W}{W} — Sorcery — uncommon
Destroy target nonwhite permanent.

## Jenny Flint
{1}{U}{R} — Legendary Creature — Human Detective — 2/2 — rare
Partner with Madame Vastra
First strike
Training (Whenever this creature attacks with another creature with greater power, put a +1/+1 counter on this creature.)
Whenever you sacrifice a Clue or Food, put a +1/+1 counter on another target creature you control.

## Pilfer
{1}{B} — Sorcery — common
Target opponent reveals their hand. You choose a nonland card from it. That player discards that card.

## Arachnus Spinner
{5}{G} — Creature — Spider — 5/7 — uncommon
Reach
Tap an untapped Spider you control: Search your graveyard and/or library for a card named Arachnus Web and put it onto the battlefield attached to target creature. If you search your library this way, shuffle.

## Kirol, History Buff // Pack a Punch
{R}{W} // {1}{R}{W} — Legendary Creature — Vampire Cleric // Sorcery — 2/3 — uncommon
Whenever one or more cards leave your graveyard, Kirol becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Mill a card. Put two +1/+1 counters on target creature. It gains trample until end of turn.

## Graxiplon
{5}{U} — Creature — Beast — 3/4 — uncommon
This creature can't be blocked unless defending player controls three or more creatures that share a creature type.

## Ornery Dilophosaur
{3}{G} — Creature — Dinosaur — 2/2 — common
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
Whenever this creature attacks, if you control a creature with power 4 or greater, this creature gets +2/+2 until end of turn.

## Avacyn's Memorial
{5}{W}{W}{W} — Legendary Artifact — mythic
Indestructible
Other legendary permanents you control have indestructible.

## Soul Warden
{W} — Creature — Human Cleric — 1/1 — common
Whenever another creature enters, you gain 1 life.

## Grasping Longneck
{2}{G} — Enchantment Creature — Horror — 4/2 — common
Reach
When this creature dies, you gain 2 life.

## Meekstone
{1} — Artifact — rare
Creatures with power 3 or greater don't untap during their controllers' untap steps.

## Downpour
{1}{U} — Instant — common
Tap up to three target creatures.

## Black Panther, Claws of Bast
{2}{W} — Legendary Creature — Human Warrior Hero — 3/3 — mythic
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
Whenever a creature you control attacks alone, put a +1/+1 counter on it.

## Territorial Boar
{1}{G} — Creature — Boar — 2/2 — common
Whenever a creature you control with power 4 or greater enters, this creature gets +1/+1 and gains vigilance until end of turn.

## Ironclaw Curse
{R} — Enchantment — Aura — rare
Enchant creature
Enchanted creature gets -0/-1.
Enchanted creature can't block creatures with power equal to or greater than the enchanted creature's toughness.

## Giant Albatross
{1}{U} — Creature — Bird — 1/1 — common
Flying
When this creature dies, you may pay {1}{U}. If you do, for each creature that dealt damage to this creature this turn, destroy that creature unless its controller pays 2 life. A creature destroyed this way can't be regenerated.

## Corsair Captain
{2}{U} — Creature — Human Pirate — 2/2 — rare
When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Other Pirates you control get +1/+1.

## Warrior's Stand
{1}{W} — Instant — uncommon
Cast this spell only during the declare attackers step and only if you've been attacked this step.
Creatures you control get +2/+2 until end of turn.

## Amy Rose
{2}{R}{W} — Legendary Creature — Hedgehog Warrior — 3/3 — mythic
Haste
Whenever Amy Rose attacks, attach up to one target Equipment to her. Then up to one other target attacking creature gets +X/+0 until end of turn, where X is Amy Rose's power.

## Firemane Angel
{3}{R}{W}{W} — Creature — Angel — 4/3 — rare
Flying, first strike
At the beginning of your upkeep, if Firemane Angel is in your graveyard or on the battlefield, you may gain 1 life.
{6}{R}{R}{W}{W}: Return this card from your graveyard to the battlefield. Activate only during your upkeep.

## Callaphe, Beloved of the Sea
{1}{U}{U} — Legendary Enchantment Creature — Demigod — */3 — uncommon
Callaphe's power is equal to your devotion to blue. (Each {U} in the mana costs of permanents you control counts toward your devotion to blue.)
Creatures and enchantments you control have "Spells your opponents cast that target this permanent cost {1} more to cast."

## Vanish into Eternity
{2}{W} — Instant — common
This spell costs {3} more to cast if it targets a creature.
Exile target nonland permanent.

## Sludge Crawler
{B} — Creature — Eldrazi Drone — 1/1 — common
Devoid (This card has no color.)
Ingest (Whenever this creature deals combat damage to a player, that player exiles the top card of their library.)
{2}: This creature gets +1/+1 until end of turn.

## Scrapdiver Serpent
{5}{U}{U} — Creature — Serpent — 5/5 — common
This creature can't be blocked as long as defending player controls an artifact.

## Arid Mesa
(no cost) — Land — rare
{T}, Pay 1 life, Sacrifice this land: Search your library for a Mountain or Plains card, put it onto the battlefield, then shuffle.

## Mistblade Shinobi
{2}{U} — Creature — Human Ninja — 1/1 — common
Ninjutsu {U} ({U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever this creature deals combat damage to a player, you may return target creature that player controls to its owner's hand.

## Inner Calm, Outer Strength
{2}{G} — Instant — Arcane — common
Target creature gets +X/+X until end of turn, where X is the number of cards in your hand.

## Karn, Gilded Guardian
{2/W}{2/U}{2/B}{2/R}{2/G} — Legendary Artifact Creature — Golem — 5/5 — rare
Vigilance, trample
When Karn enters, draw a card for each color among other artifacts you control.

## Treasure Hunt
{1}{U} — Sorcery — common
Reveal cards from the top of your library until you reveal a nonland card, then put all cards revealed this way into your hand.

## Sultai Skullkeeper
{1}{U} — Creature — Snake Shaman — 2/1 — common
When this creature enters, mill two cards.

## Harmattan Efreet
{2}{U}{U} — Creature — Efreet — 2/2 — uncommon
Flying
{1}{U}{U}: Target creature gains flying until end of turn.

## Scourge of Valkas
{2}{R}{R}{R} — Creature — Dragon — 4/4 — mythic
Flying
Whenever this creature or another Dragon you control enters, it deals X damage to any target, where X is the number of Dragons you control.
{R}: This creature gets +1/+0 until end of turn.

## Wildfire Devils
{3}{R} — Creature — Devil — 4/2 — rare
When this creature enters and at the beginning of your upkeep, choose a player at random. That player exiles an instant or sorcery card from their graveyard. Copy that card. You may cast the copy without paying its mana cost.

## Grim Lavamancer
{R} — Creature — Human Wizard — 1/1 — rare
{R}, {T}, Exile two cards from your graveyard: This creature deals 2 damage to any target.

## Rite of Replication
{2}{U}{U} — Sorcery — rare
Kicker {5} (You may pay an additional {5} as you cast this spell.)
Create a token that's a copy of target creature. If this spell was kicked, create five of those tokens instead.

## Invasion Tactics
{4}{G} — Enchantment — uncommon
When this enchantment enters, creatures you control get +2/+2 until end of turn.
Whenever one or more Allies you control deal combat damage to a player, draw a card.

## Gladiolus Amicitia
{4}{R}{G} — Legendary Creature — Human Warrior — 6/6 — uncommon
When Gladiolus Amicitia enters, search your library for a land card, put it onto the battlefield tapped, then shuffle.
Landfall — Whenever a land you control enters, another target creature you control gets +2/+2 and gains trample until end of turn.

## Avenger of Zendikar
{5}{G}{G} — Creature — Elemental — 5/5 — mythic
When this creature enters, create a 0/1 green Plant creature token for each land you control.
Landfall — Whenever a land you control enters, you may put a +1/+1 counter on each Plant creature you control.

## Tomik, Distinguished Advokist
{W}{W} — Legendary Creature — Human Advisor — 2/3 — rare
Flying
Lands on the battlefield and land cards in graveyards can't be the targets of spells or abilities your opponents control.
Your opponents can't play land cards from graveyards.

## Tukatongue Thallid
{G} — Creature — Fungus — 1/1 — common
When this creature dies, create a 1/1 green Saproling creature token.

## The Soul Stone
{1}{B} — Legendary Artifact — Infinity Stone — mythic
Indestructible
{T}: Add {B}.
{6}{B}, {T}, Exile a creature you control: Harness The Soul Stone. (Once harnessed, its ∞ ability is active.)
∞ — At the beginning of your upkeep, return target creature card from your graveyard to the battlefield.

## Goblin Bangchuckers
{2}{R}{R} — Creature — Goblin Warrior — 2/2 — uncommon
{T}: Flip a coin. If you win the flip, this creature deals 2 damage to any target. If you lose the flip, this creature deals 2 damage to itself.

## Glorious Anthem
{1}{W}{W} — Enchantment — rare
Creatures you control get +1/+1.

## Aang, Air Nomad
{3}{W}{W} — Legendary Creature — Human Avatar Ally — 5/4 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.)
Vigilance (Attacking doesn't cause this creature to tap.)
Other creatures you control have vigilance.

## Gurmag Drowner
{3}{U} — Creature — Snake Wizard — 2/4 — common
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard.

## Dwarven Shrine
{1}{R}{R} — Enchantment — rare
Whenever a player casts a spell, this enchantment deals X damage to that player, where X is twice the number of cards in all graveyards with the same name as that spell.

## Counterpoint
{3}{U}{B} — Instant — rare
Counter target spell. You may cast a creature, instant, sorcery, or planeswalker spell from your graveyard with mana value less than or equal to that spell's mana value without paying its mana cost.

## Do or Die
{1}{B} — Sorcery — rare
Separate all creatures target player controls into two piles. Destroy all creatures in the pile of that player's choice. They can't be regenerated.

## Gruul War Chant
{2}{R}{G} — Enchantment — uncommon
Attacking creatures you control get +1/+0 and have menace.

## Comet Crawler
{2}{B} — Creature — Insect Horror — 2/3 — common
Lifelink
Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, this creature gets +2/+0 until end of turn.

## The Master, Gallifrey's End
{2}{B}{R} — Legendary Creature — Time Lord Rogue — 4/3 — rare
Make Them Pay — Whenever a nontoken artifact creature you control dies, you may exile it. If you do, choose an opponent with the most life among your opponents. That player faces a villainous choice — They lose 4 life, or you create a token that's a copy of that card.

## Monster Manual // Zoological Study
{3}{G} // {2}{G} — Artifact — Book // Sorcery — Adventure — rare
{1}{G}, {T}: You may put a creature card from your hand onto the battlefield. // Mill five cards, then return a creature card milled this way to your hand. (Then exile this card. You may cast the artifact later from exile.)

## Faerie Slumber Party
{4}{U}{U} — Sorcery — rare
Return all creatures to their owners' hands. For each opponent who controlled a creature returned this way, you create two 1/1 blue Faerie creature tokens with flying and "This token can block only creatures with flying."

## Dina's Guidance
{1}{B}{G} — Instant — rare
Search your library for a creature card, reveal it, put it into your hand or graveyard, then shuffle.

## Abhorrent Overlord
{5}{B}{B} — Creature — Demon — 6/6 — rare
Flying
When this creature enters, create a number of 1/1 black Harpy creature tokens with flying equal to your devotion to black. (Each {B} in the mana costs of permanents you control counts toward your devotion to black.)
At the beginning of your upkeep, sacrifice a creature.

## Veil of Assimilation
{1}{W} — Artifact — uncommon
Whenever this artifact or another artifact you control enters, target creature you control gets +1/+1 and gains vigilance until end of turn.

## Suffer the Past
{X}{B} — Instant — uncommon
Exile X target cards from target player's graveyard. For each card exiled this way, that player loses 1 life and you gain 1 life.

## Mind Bend
{U} — Instant — rare
Change the text of target permanent by replacing all instances of one color word with another or one basic land type with another. (For example, you may change "nonblack creature" to "nongreen creature" or "forestwalk" to "islandwalk." This effect lasts indefinitely.)

## Symmetry Sage
{U} — Creature — Human Wizard — 0/2 — uncommon
Flying
Magecraft — Whenever you cast or copy an instant or sorcery spell, target creature you control has base power 2 until end of turn.

## Earth's Mightiest Heroes
{4}{G}{G} — Sorcery — mythic
Teamwork 5 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 5 or more.)
Reveal the top eight cards of your library. You may put a creature card from among them onto the battlefield. If this spell was cast using teamwork, put any number of creature cards from among them onto the battlefield instead. Put the rest into your graveyard.

## Thraben Charm
{1}{W} — Instant — common
Choose one —
• Thraben Charm deals damage equal to twice the number of creatures you control to target creature.
• Destroy target enchantment.
• Exile any number of target players' graveyards.

## Picnic Ruiner // Stolen Goodies
{1}{R} // {3}{G} — Creature — Goblin Rogue // Sorcery — Adventure — 2/2 — uncommon
Whenever this creature attacks while you control a creature with power 4 or greater, this creature gains double strike until end of turn. // Distribute three +1/+1 counters among any number of target creatures you control.

## Veteran Explorer
{G} — Creature — Human Soldier Scout — 1/1 — uncommon
When this creature dies, each player may search their library for up to two basic land cards, put them onto the battlefield, then shuffle.

## Bottomless Vault
(no cost) — Land — rare
This land enters tapped.
You may choose not to untap this land during your untap step.
At the beginning of your upkeep, if this land is tapped, put a storage counter on it.
{T}, Remove any number of storage counters from this land: Add {B} for each storage counter removed this way.

## Mirror Strike
{3}{W} — Instant — uncommon
All combat damage that would be dealt to you this turn by target unblocked creature is dealt to its controller instead.

## Steelshaper Apprentice
{2}{W}{W} — Creature — Human Soldier — 1/3 — rare
{W}, {T}, Return this creature to its owner's hand: Search your library for an Equipment card, reveal that card, put it into your hand, then shuffle.

## Solitude
{3}{W}{W} — Creature — Elemental Incarnation — 3/2 — mythic
Flash
Lifelink
When this creature enters, exile up to one other target creature. That creature's controller gains life equal to its power.
Evoke—Exile a white card from your hand.

## Nantuko Vigilante
{3}{G} — Creature — Insect Druid Mutant — 3/2 — common
Morph {1}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, destroy target artifact or enchantment.

## Stamina
{2}{G} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has vigilance.
Sacrifice this Aura: Regenerate enchanted creature.

## Rousing of Souls
{2}{W} — Sorcery — common
Parley — Each player reveals the top card of their library. For each nonland card revealed this way, you create a 1/1 white Spirit creature token with flying. Then each player draws a card.

## Decimator Beetle
{3}{B}{G} — Creature — Insect — 4/5 — uncommon
When this creature enters, put a -1/-1 counter on target creature you control.
Whenever this creature attacks, remove a -1/-1 counter from target creature you control and put a -1/-1 counter on up to one target creature defending player controls.

## Lovestruck Beast // Heart's Desire
{2}{G} // {G} — Creature — Beast Noble // Sorcery — Adventure — 5/5 — rare
This creature can't attack unless you control a 1/1 creature. // Create a 1/1 white Human creature token. (Then exile this card. You may cast the creature later from exile.)

## Cagemail
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2 and can't attack.

## Divert Disaster
{1}{U} — Instant — common
Counter target spell unless its controller pays {2}. If they do, you create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")

## Royal Trooper
{2}{W} — Creature — Human Soldier — 2/2 — common
Whenever this creature blocks, it gets +2/+2 until end of turn.

## Cenn's Enlistment
{3}{W} — Sorcery — common
Create two 1/1 white Kithkin Soldier creature tokens.
Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

## Oran-Rief Hydra
{4}{G}{G} — Creature — Hydra — 5/5 — rare
Trample
Landfall — Whenever a land you control enters, put a +1/+1 counter on this creature. If that land is a Forest, put two +1/+1 counters on this creature instead.

## Dust of Moments
{2}{W} — Instant — uncommon
Choose one —
• Remove two time counters from each permanent and each suspended card.
• Put two time counters on each permanent with a time counter on it and each suspended card.

## Mana Clash
{R} — Sorcery — rare
You and target opponent each flip a coin. Mana Clash deals 1 damage to each player whose coin comes up tails. Repeat this process until both players' coins come up heads on the same flip.

## Glare of Subdual
{2}{G}{W} — Enchantment — rare
Tap an untapped creature you control: Tap target artifact or creature.

## Defiant Salvager
{2}{B} — Creature — Aetherborn Artificer — 2/2 — common
Sacrifice an artifact or creature: Put a +1/+1 counter on this creature. Activate only as a sorcery.

## Shield Broker
{3}{U}{U} — Creature — Octopus Advisor — 3/4 — rare
When this creature enters, put a shield counter on target noncommander creature you don't control. You gain control of that creature for as long as it has a shield counter on it. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)

## Dauthi Mindripper
{3}{B} — Creature — Dauthi Minion — 2/1 — uncommon
Shadow (This creature can block or be blocked by only creatures with shadow.)
Whenever this creature attacks and isn't blocked, you may sacrifice it. If you do, defending player discards three cards.

## Assault on Osgiliath
{X}{R}{R}{R} — Sorcery — rare
Amass Orcs X, then Goblins and Orcs you control gain double strike and haste until end of turn. (To amass Orcs X, put X +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

## Halo Scarab
{2} — Artifact Creature — Insect — 2/1 — common
{2}, Exile this card from your graveyard: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Condemn
{W} — Instant — uncommon
Put target attacking creature on the bottom of its owner's library. Its controller gains life equal to its toughness.

## Quartzwood Crasher
{2}{R}{R}{G} — Creature — Dinosaur Beast — 6/6 — rare
Trample
Whenever one or more creatures you control with trample deal combat damage to a player, create an X/X green Dinosaur Beast creature token with trample, where X is the amount of damage those creatures dealt to that player.

## Aboshan's Desire
{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature has flying.
Threshold — Enchanted creature has shroud as long as there are seven or more cards in your graveyard. (It can't be the target of spells or abilities.)

## Hungry Flames
{2}{R} — Instant — common
Hungry Flames deals 3 damage to target creature and 2 damage to target player or planeswalker.

## Jwari Shapeshifter
{1}{U} — Creature — Shapeshifter Ally — 0/0 — rare
You may have this creature enter as a copy of any Ally creature on the battlefield.

## Hero's Blade
{2} — Artifact — Equipment — uncommon
Equipped creature gets +3/+2.
Whenever a legendary creature you control enters, you may attach this Equipment to it.
Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

## Mad Ratter
{3}{R} — Creature — Goblin — 1/2 — uncommon
Whenever you draw your second card each turn, create two 1/1 black Rat creature tokens.

## Deceit
{4}{U/B}{U/B} — Creature — Elemental Incarnation — 5/5 — mythic
When this creature enters, if {U}{U} was spent to cast it, return up to one other target nonland permanent to its owner's hand.
When this creature enters, if {B}{B} was spent to cast it, target opponent reveals their hand. You choose a nonland card from it. That player discards that card.
Evoke {U/B}{U/B}

## Elder Spawn
{4}{U}{U}{U} — Creature — Spawn — 6/6 — rare
At the beginning of your upkeep, unless you sacrifice an Island, sacrifice this creature and it deals 6 damage to you.
This creature can't be blocked by red creatures.

## Tamiyo's Compleation
{3}{U} — Enchantment — Aura — common
Flash
Enchant artifact, creature, or planeswalker
When this Aura enters, tap enchanted permanent. If it's an Equipment, unattach it.
Enchanted permanent loses all abilities and doesn't untap during its controller's untap step.

## Undercity Scrounger
{2}{B} — Artifact Creature — Human Rogue — 1/4 — common
{T}: Create a Treasure token. Activate only if a creature died this turn. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Bind
{1}{G} — Instant — rare
Counter target activated ability. (Mana abilities can't be targeted.)
Draw a card.

## Doran, the Siege Tower
{W}{B}{G} — Legendary Creature — Treefolk Shaman — 0/5 — rare
Each creature assigns combat damage equal to its toughness rather than its power.

## Betrothed of Fire
{1}{R} — Enchantment — Aura — common
Enchant creature
Sacrifice an untapped creature: Enchanted creature gets +2/+0 until end of turn.
Sacrifice enchanted creature: Creatures you control get +2/+0 until end of turn.

## Rubblebelt Boar
{3}{R} — Creature — Boar — 3/3 — common
When this creature enters, target creature gets +2/+0 until end of turn.

## Consign to Dust
{2}{G} — Instant — uncommon
Strive — This spell costs {2}{G} more to cast for each target beyond the first.
Destroy any number of target artifacts and/or enchantments.

## Metallic Rebuke
{2}{U} — Instant — common
Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
Counter target spell unless its controller pays {3}.

## Migratory Route
{3}{W}{U} — Sorcery — uncommon
Create four 1/1 white Bird creature tokens with flying.
Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Quasiduplicate
{1}{U}{U} — Sorcery — rare
Create a token that's a copy of target creature you control.
Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

## Rionya, Fire Dancer
{3}{R}{R} — Legendary Creature — Human Wizard — 3/4 — rare
At the beginning of combat on your turn, create X tokens that are copies of another target creature you control, where X is one plus the number of instant and sorcery spells you've cast this turn. They gain haste. Exile them at the beginning of the next end step.

## Sharkey, Tyrant of the Shire
{2}{U}{B} — Legendary Creature — Avatar Rogue — 2/4 — rare
Activated abilities of lands your opponents control can't be activated unless they're mana abilities.
Sharkey has all activated abilities of lands your opponents control except mana abilities.
Mana of any type can be spent to activate Sharkey's abilities.

## Kor Scythemaster
{2}{W} — Creature — Kor Soldier Ally — 3/1 — common
This creature has first strike as long as it's attacking.

## Compost
{1}{G} — Enchantment — uncommon
Whenever a black card is put into an opponent's graveyard from anywhere, you may draw a card.

## Null Chamber
{3}{W} — World Enchantment — rare
As this enchantment enters, you and an opponent each choose a card name other than a basic land card name.
Spells with the chosen names can't be cast and lands with the chosen names can't be played.

## Black Panther, Most Dangerous
{2}{W} — Legendary Creature — Human Warrior Hero — 3/3 — rare
Whenever Black Panther is dealt damage, he deals that much damage to any other target.
Power-up — {5}{W}{W}: Put two +1/+1 counters on Black Panther. Other creatures you control get +2/+2 until end of turn. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

## Dark Offering
{4}{B}{B} — Sorcery — uncommon
Destroy target nonblack creature. You gain 3 life.

## Argothian Elder
{3}{G} — Creature — Elf Druid — 2/2 — uncommon
{T}: Untap two target lands.

## Dogmeat, Ever Loyal
{R}{G}{W} — Legendary Creature — Dog — 3/3 — mythic
When Dogmeat enters, mill five cards, then return an Aura or Equipment card from your graveyard to your hand.
Whenever a creature you control that's enchanted or equipped attacks, create a Junk token. (It's an artifact with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")

## Silent Submersible
{U}{U} — Artifact — Vehicle — 2/3 — rare
Whenever this Vehicle deals combat damage to a player or planeswalker, draw a card.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Clip Wings
{1}{G} — Instant — common
Each opponent sacrifices a creature of their choice with flying.

## Yuan Shao, the Indecisive
{4}{R} — Legendary Creature — Human Soldier — 2/3 — rare
Horsemanship (This creature can't be blocked except by creatures with horsemanship.)
Each creature you control can't be blocked by more than one creature.

## Intellectual Offering
{4}{U} — Instant — rare
Choose an opponent. You and that player each draw three cards.
Choose an opponent. Untap all nonland permanents you control and all nonland permanents that player controls.

## Shelter
{1}{W} — Instant — common
Target creature you control gains protection from the color of your choice until end of turn.
Draw a card.

## Slickshot Lockpicker
{2}{U} — Creature — Human Rogue — 2/3 — uncommon
When this creature enters, target instant or sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost. (You may cast that card from your graveyard for its flashback cost. Then exile it.)
Plot {2}{U} (You may pay {2}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Glint Hawk
{W} — Creature — Bird — 2/2 — common
Flying
When this creature enters, sacrifice it unless you return an artifact you control to its owner's hand.

## Alley Grifters
{1}{B}{B} — Creature — Human Mercenary — 2/2 — common
Whenever this creature becomes blocked, defending player discards a card.

## Marsh Viper
{3}{G} — Creature — Snake — 1/2 — common
Whenever this creature deals damage to a player, that player gets two poison counters. (A player with ten or more poison counters loses the game.)

## Arlinn, Voice of the Pack
{4}{G}{G} — Legendary Planeswalker — Arlinn — uncommon
Each creature you control that's a Wolf or a Werewolf enters with an additional +1/+1 counter on it.
−2: Create a 2/2 green Wolf creature token.

## Food Coma
{3}{W} — Enchantment — uncommon
When this enchantment enters, exile target creature an opponent controls until this enchantment leaves the battlefield. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Ogre Battledriver
{2}{R}{R} — Creature — Ogre Warrior — 3/3 — rare
Whenever another creature you control enters, that creature gets +2/+0 and gains haste until end of turn. (It can attack and {T} this turn.)

## Inspiring Roar
{3}{W} — Sorcery — common
Put a +1/+1 counter on each creature you control.

## Dubious Delicacy
{2}{B} — Artifact — Food — uncommon
Flash
When this artifact enters, up to one target creature gets -3/-3 until end of turn.
{2}, {T}, Sacrifice this artifact: You gain 3 life.
{2}, {T}, Sacrifice this artifact: Target opponent loses 3 life.

## Revitalizing Repast // Old-Growth Grove
{B/G} — Instant // Land — uncommon
Put a +1/+1 counter on target creature. It gains indestructible until end of turn. // This land enters tapped.
{T}: Add {B} or {G}.

## Dimir Machinations
{2}{B} — Sorcery — uncommon
Look at the top three cards of target player's library. Exile any number of those cards, then put the rest back in any order.
Transmute {1}{B}{B} ({1}{B}{B}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

## Mourner's Surprise
{1}{B} — Sorcery — common
Return up to one target creature card from your graveyard to your hand. Create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."

## Paladin of the Bloodstained
{3}{W} — Creature — Vampire Knight — 3/2 — common
When this creature enters, create a 1/1 white Vampire creature token with lifelink.

## Blight Grenade
{4}{B} — Sorcery — rare
Destroy target creature.
All creatures get -3/-3 until end of turn.

## Enterprising Scallywag
{1}{R} — Creature — Goblin Pirate — 2/2 — uncommon
At the beginning of your end step, if you descended this turn, create a Treasure token. (You descended if a permanent card was put into your graveyard from anywhere.)

## Power Surge
{R}{R} — Enchantment — rare
At the beginning of each player's upkeep, this enchantment deals X damage to that player, where X is the number of untapped lands they controlled at the beginning of this turn.

## Borg Scout Sphere
{2}{U} — Artifact — Spacecraft — 5/5 — rare
When this Spacecraft enters, draw a card.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 6+.)
6+ | Artifact creatures you control have flying.

## Foresight
{1}{U} — Sorcery — common
Search your library for three cards, exile them, then shuffle.
Draw a card at the beginning of the next turn's upkeep.

## Roc Hatchling
{R} — Creature — Bird — 0/1 — uncommon
This creature enters with four shell counters on it.
At the beginning of your upkeep, remove a shell counter from this creature.
As long as this creature has no shell counters on it, it gets +3/+2 and has flying.

## Ornery Tumblewagg
{2}{G} — Creature — Brushwagg Mount — 2/2 — rare
At the beginning of combat on your turn, put a +1/+1 counter on target creature.
Whenever this creature attacks while saddled, double the number of +1/+1 counters on target creature.
Saddle 2 (Tap any number of other creatures you control with total power 2 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Nimrodel Watcher
{1}{U} — Creature — Elf Scout — 2/1 — common
Whenever you scry, this creature gets +1/+0 until end of turn and can't be blocked this turn. This ability triggers only once each turn.

## Sisay, Weatherlight Captain
{2}{W} — Legendary Creature — Human Soldier — 2/2 — rare
Sisay gets +1/+1 for each color among other legendary permanents you control.
{W}{U}{B}{R}{G}: Search your library for a legendary permanent card with mana value less than Sisay's power, put that card onto the battlefield, then shuffle.

## Cloak of Invisibility
{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature has phasing and can't be blocked except by Walls. (It phases in or out before its controller untaps during each of their untap steps. While it's phased out, it's treated as though it doesn't exist.)

## Liberator, Urza's Battlethopter
{3} — Legendary Artifact Creature — Thopter — 1/2 — rare
Flash
Flying
You may cast colorless spells and artifact spells as though they had flash.
Whenever you cast a spell, if the amount of mana spent to cast that spell is greater than Liberator's power, put a +1/+1 counter on Liberator.

## Polluted Bonds
{3}{B}{B} — Enchantment — rare
Whenever a land an opponent controls enters, that player loses 2 life and you gain 2 life.

## Riku of Two Reflections
{2}{G}{U}{R} — Legendary Creature — Human Wizard — 2/2 — mythic
Whenever you cast an instant or sorcery spell, you may pay {U}{R}. If you do, copy that spell. You may choose new targets for the copy.
Whenever another nontoken creature you control enters, you may pay {G}{U}. If you do, create a token that's a copy of that creature.

## Mardu Outrider
{1}{B}{B} — Creature — Orc Warrior — 5/5 — rare
As an additional cost to cast this spell, discard a card.

## Two by Four
{1}{U} — Instant — rare
Choose one or both —
• Put a base power 4 counter on target creature.
• Put a base toughness 4 counter on target creature.

## An Unearthly Child
{1}{U}{U} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II, III — Reveal cards from the top of your library until you reveal a Doctor card, a card with doctor's companion, or a Vehicle card. Put that card into your hand and the rest on the bottom of your library in a random order.

## Mystic Penitent
{W} — Creature — Human Nomad Mystic — 1/1 — uncommon
Vigilance
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1 and has flying.

## Painwracker Oni
{3}{B}{B} — Creature — Demon Spirit — 5/4 — uncommon
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
At the beginning of your upkeep, sacrifice a creature if you don't control an Ogre.

## Extract Brain
{X}{U}{B} — Sorcery — rare
Target opponent chooses X cards from their hand. Look at those cards. You may cast a spell from among them without paying its mana cost.

## Smogsteed Rider
{2}{B}{B} — Creature — Human Wizard — 2/2 — uncommon
Whenever this creature attacks, each other attacking creature gains fear until end of turn. (They can't be blocked except by artifact creatures and/or black creatures.)

## Llanowar Stalker
{G} — Creature — Elf Warrior — 1/1 — common
Whenever another creature you control enters, this creature gets +1/+0 until end of turn.

## Boompile
{4} — Artifact — rare
{T}: Flip a coin. If you win the flip, destroy all nonland permanents.

## Loxodon Eavesdropper
{3}{G} — Creature — Elephant Detective — 3/3 — common
When this creature enters, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Whenever you draw your second card each turn, this creature gets +1/+1 and gains vigilance until end of turn.

## Svyelunite Priest
{1}{U} — Creature — Merfolk Cleric — 1/1 — uncommon
{U}{U}, {T}: Target creature gains shroud until end of turn. Activate only during your upkeep. (It can't be the target of spells or abilities.)

## Memorial Vault
{3}{R} — Artifact — rare
{T}, Sacrifice another artifact: Exile the top X cards of your library, where X is one plus the mana value of the sacrificed artifact. You may play those cards this turn.

## Expanding Ooze
{1}{B}{G} — Creature — Ooze — 3/3 — common
{B}{G}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
Whenever this creature attacks, put a +1/+1 counter on target modified creature you control. (Equipment, Auras you control, and counters are modifications.)

## Atalan Jackal
{1}{R}{G} — Creature — Human Tyranid Scout — 2/2 — rare
Trample, haste
Skilled Outrider — Whenever this creature deals combat damage to a player, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Evacuation
{3}{U}{U} — Instant — rare
Return all creatures to their owners' hands.

## Elemental Eruption
{4}{R}{R} — Sorcery — rare
Create a 4/4 red Dragon Elemental creature token with flying and prowess.
Storm (When you cast this spell, copy it for each spell cast before it this turn.)
