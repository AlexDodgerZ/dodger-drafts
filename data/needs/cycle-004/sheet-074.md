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

## Chronomantic Escape
{4}{W}{W} — Sorcery — uncommon
Until your next turn, creatures can't attack you. Exile Chronomantic Escape with three time counters on it.
Suspend 3—{2}{W} (Rather than cast this card from your hand, you may pay {2}{W} and exile it with three time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

## Sphinx of Uthuun
{5}{U}{U} — Creature — Sphinx — 5/6 — rare
Flying
When this creature enters, reveal the top five cards of your library. An opponent separates those cards into two piles. Put one pile into your hand and the other into your graveyard.

## Infernal Denizen
{7}{B} — Creature — Demon — 5/7 — rare
At the beginning of your upkeep, sacrifice two Swamps. If you can't, tap this creature, and an opponent may gain control of a creature you control of their choice for as long as this creature remains on the battlefield.
{T}: Gain control of target creature for as long as this creature remains on the battlefield.

## Brightglass Gearhulk
{G}{G}{W}{W} — Artifact Creature — Construct — 4/4 — mythic
First strike, trample
When this creature enters, you may search your library for up to two artifact, creature, and/or enchantment cards with mana value 1 or less, reveal them, put them into your hand, then shuffle.

## Jodah's Codex
{5} — Artifact — Book — uncommon
Domain — {5}, {T}: Draw a card. This ability costs {1} less to activate for each basic land type among lands you control.

## Tidus, Blitzball Star
{1}{W}{U} — Legendary Creature — Human Warrior — 2/1 — uncommon
Whenever an artifact you control enters, put a +1/+1 counter on Tidus.
Whenever Tidus attacks, tap target creature an opponent controls.

## Wall of Blood
{2}{B} — Creature — Wall — 0/2 — uncommon
Defender (This creature can't attack.)
Pay 1 life: This creature gets +1/+1 until end of turn.

## Declare Dominance
{3}{G}{G} — Sorcery — uncommon
Target creature gets +3/+3 until end of turn. All creatures able to block it this turn do so.

## Stony Strength
{G} — Instant — common
Put a +1/+1 counter on target creature you control. Untap that creature.

## Sacred Knight
{3}{W} — Creature — Human Knight — 3/2 — common
This creature can't be blocked by black and/or red creatures.

## Inquisitor Exarch
{W}{W} — Creature — Phyrexian Cleric — 2/2 — uncommon
When this creature enters, choose one —
• You gain 2 life.
• Target opponent loses 2 life.

## Ramosian Sergeant
{W} — Creature — Human Rebel — 1/1 — common
{3}, {T}: Search your library for a Rebel permanent card with mana value 2 or less, put it onto the battlefield, then shuffle.

## Gigastorm Titan
{4}{U} — Creature — Elemental — 4/4 — uncommon
This spell costs {3} less to cast if you've cast another spell this turn.

## Nightshade Stinger
{B} — Creature — Faerie Rogue — 1/1 — common
Flying
This creature can't block.

## Smite the Deathless
{1}{R} — Instant — common
Smite the Deathless deals 3 damage to target creature. That creature loses indestructible until end of turn. If that creature would die this turn, exile it instead.

## Midnight Recovery
{3}{B} — Sorcery — common
Return target creature card from your graveyard to your hand.
Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

## Behold the Multiverse
{3}{U} — Instant — common
Scry 2, then draw two cards.
Foretell {1}{U} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Sagittars' Volley
{2}{G} — Instant — common
Destroy target creature with flying. Sagittars' Volley deals 1 damage to each creature with flying your opponents control.

## Gyre Sage
{1}{G} — Creature — Elf Druid — 1/2 — rare
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
{T}: Add {G} for each +1/+1 counter on this creature.

## Twisted Fates
{2}{W}{W}{B} — Sorcery — uncommon
Destroy target nonland permanent. Put a +1/+1 counter on each creature target player controls.

## Misfortune Teller
{3}{B} — Creature — Human Warlock — 3/1 — rare
Deathtouch
Whenever this creature enters or deals combat damage to a player, exile target card from a graveyard. If it was a creature card, create a 2/2 black Rogue creature token. If it was a land card, create a Treasure token. Otherwise, you gain 3 life.

## Knightfisher
{3}{U}{U} — Creature — Bird Knight — 4/5 — uncommon
Flying
Whenever another nontoken Bird you control enters, create a 1/1 blue Fish creature token.

## Shellshock
{X}{R} — Instant — rare
For each opponent, choose up to one target creature that player controls. Shellshock deals X damage to each of those creatures. You create a Mutagen token for each creature dealt damage this way. (They're artifacts with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")

## Victory's Envoy
{3}{W}{W} — Creature — Human Cleric — 3/3 — rare
At the beginning of your upkeep, put a +1/+1 counter on each other creature you control.

## Phyrexian Warhorse
{3}{B} — Creature — Phyrexian Horse — 3/3 — common
Kicker {W} (You may pay an additional {W} as you cast this spell.)
When this creature enters, if it was kicked, create a 1/1 white Soldier creature token.
{1}, Sacrifice another creature: This creature gets +2/+1 until end of turn.

## Thunder Totem
{3} — Artifact — uncommon
{T}: Add {W}.
{1}{W}{W}: This artifact becomes a 2/2 white Spirit artifact creature with flying and first strike until end of turn.

## Skophos Warleader
{4}{R} — Creature — Minotaur Warrior — 4/5 — common
{R}, Sacrifice another creature or an enchantment: This creature gets +1/+0 and gains menace until end of turn. (It can't be blocked except by two or more creatures.)

## Enterprise NX-01
{3}{U} — Legendary Artifact — Spacecraft — 4/3 — uncommon
When Enterprise NX-01 enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 6+.)
6+ | Flying, vigilance

## Voracious Vermin
{2}{B} — Creature — Rat — 2/1 — common
When this creature enters, create a 1/1 black Rat creature token with "This token can't block."
Whenever another creature you control dies, put a +1/+1 counter on this creature.

## Primeval Spawn
{5}{W}{U}{B}{R}{G} — Creature — Avatar — 10/10 — rare
If this creature would enter and it wasn't cast or no mana was spent to cast it, exile it instead.
Vigilance, trample, lifelink
When this creature leaves the battlefield, exile the top ten cards of your library. You may cast any number of spells with total mana value 10 or less from among them without paying their mana costs.

## Drana, the Last Bloodchief
{3}{B}{B} — Legendary Creature — Vampire Cleric — 4/4 — mythic
Flying
Whenever Drana attacks, defending player chooses a nonlegendary creature card in your graveyard. You return that card to the battlefield with an additional +1/+1 counter on it. The creature is a Vampire in addition to its other types.

## Exploration
{G} — Enchantment — rare
You may play an additional land on each of your turns.

## Mind Sculpt
{1}{U} — Sorcery — common
Target opponent mills seven cards.

## Foriysian Brigade
{3}{W} — Creature — Human Soldier — 2/4 — uncommon
This creature can block an additional creature each combat.

## Summon Undead
{4}{B} — Sorcery — common
You may mill three cards. Then return a creature card from your graveyard to the battlefield. (To mill a card, put the top card of your library into your graveyard.)

## Blood Burglar
{1}{B} — Creature — Vampire Rogue — 2/2 — common
During your turn, this creature has lifelink.(Damage dealt by this creature also causes you to gain that much life.)

## Bloodline Culling
{1}{B}{B} — Instant — rare
Choose one —
• Target creature gets -5/-5 until end of turn.
• Creature tokens get -2/-2 until end of turn.

## Gifts Ungiven
{3}{U} — Instant — rare
Search your library for up to four cards with different names and reveal them. Target opponent chooses two of those cards. Put the chosen cards into your graveyard and the rest into your hand. Then shuffle.

## Bring Down
{3}{W} — Sorcery — uncommon
Assist (Another player can pay up to {3} of this spell's cost.)
Destroy target creature with power 4 or greater.

## Concentrated Fire
{3}{R} — Instant — common
Concentrated Fire deals 5 damage to target creature.

## Bloodthirsty Adversary
{1}{R} — Creature — Vampire — 2/2 — mythic
Haste
When this creature enters, you may pay {2}{R} any number of times. When you pay this cost one or more times, put that many +1/+1 counters on this creature, then exile up to that many target instant and/or sorcery cards with mana value 3 or less from your graveyard and copy them. You may cast any number of the copies without paying their mana costs.

## Ray of Frost
{1}{U} — Enchantment — Aura — uncommon
Flash
Enchant creature
When this Aura enters, if enchanted creature is red, tap it.
As long as enchanted creature is red, it loses all abilities.
Enchanted creature doesn't untap during its controller's untap step.

## Tenuous Truce
{1}{W} — Enchantment — Aura — rare
Enchant opponent
At the beginning of enchanted opponent's end step, you and that player each draw a card.
When you attack enchanted opponent or a planeswalker they control or when they attack you or a planeswalker you control, sacrifice this Aura.

## Malik, Grim Manipulator
{2}{R}{W}{B} — Legendary Creature — Human Rogue — 4/3 — mythic
When Malik, Grim Manipulator enters, you and target opponent each secretly choose a creature that player controls. Then those choices are revealed, and that player sacrifices those creatures.
Whenever an opponent sacrifices a creature, you create a Treasure token.

## Tattered Ratter
{1}{R} — Creature — Human Peasant — 2/2 — uncommon
Whenever a Rat you control becomes blocked, it gets +2/+0 until end of turn.

## Consume the Meek
{3}{B}{B} — Instant — rare
Destroy each creature with mana value 3 or less. They can't be regenerated.

## Lys Alana Scarblade
{2}{B} — Creature — Elf Assassin — 1/1 — uncommon
{T}, Discard an Elf card: Target creature gets -X/-X until end of turn, where X is the number of Elves you control.

## Brood Birthing
{1}{R} — Sorcery — common
If you control an Eldrazi Spawn, create three 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}." Otherwise, create one of those tokens.

## Serum Visions
{U} — Sorcery — common
Draw a card. Scry 2.

## Torch Drake
{3}{U} — Creature — Drake — 2/2 — common
Flying
{1}{R}: This creature gets +1/+0 until end of turn.

## Rowan's Stalwarts
{4}{R} — Creature — Human Knight — 5/2 — rare
When this creature enters, you may search your library and/or graveyard for a card named Rowan, Fearless Sparkmage, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Zada's Commando
{1}{R} — Creature — Goblin Archer Ally — 2/1 — common
First strike
Cohort — {T}, Tap an untapped Ally you control: This creature deals 1 damage to target opponent or planeswalker.

## Earnest Fellowship
{1}{W} — Enchantment — rare
Each creature has protection from each of its colors.

## Replenish
{3}{W} — Sorcery — rare
Return all enchantment cards from your graveyard to the battlefield. (Auras with nothing to enchant remain in your graveyard.)

## Inspirit
{2}{W} — Instant — uncommon
Untap target creature. It gets +2/+4 until end of turn.

## Kiora of Salt and Sand
{1}{G}{U} — Legendary Creature — Merfolk Noble — 2/4 — uncommon
Whenever you attack, if you've activated a loyalty ability this turn, untap target attacking creature. It can't be blocked this turn.
Planeswalkers you control have "[−8]: Create an 8/8 blue Leviathan creature token with hexproof."

## Sapling Nursery
{6}{G}{G} — Enchantment — rare
Affinity for Forests (This spell costs {1} less to cast for each Forest you control.)
Landfall — Whenever a land you control enters, create a 3/4 green Treefolk creature token with reach.
{1}{G}, Exile this enchantment: Treefolk and Forests you control gain indestructible until end of turn.

## Ashen Firebeast
{6}{R}{R} — Creature — Elemental Beast — 6/6 — rare
{1}{R}: This creature deals 1 damage to each creature without flying.

## Retributive Wand
{3} — Artifact — uncommon
{3}, {T}: This artifact deals 1 damage to any target.
When this artifact is put into a graveyard from the battlefield, it deals 5 damage to any target.

## Curator Beastie
{4}{G}{G} — Creature — Beast — 6/6 — rare
Reach
Colorless creatures you control enter with two additional +1/+1 counters on them.
Whenever this creature enters or attacks, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

## You Meet in a Tavern
{2}{G}{G} — Sorcery — common
Choose one —
• Form a Party — Look at the top five cards of your library. You may reveal any number of creature cards from among them and put them into your hand. Put the rest on the bottom of your library in a random order.
• Start a Brawl — Creatures you control get +2/+2 until end of turn.

## Raging Ravine
(no cost) — Land — rare
This land enters tapped.
{T}: Add {R} or {G}.
{2}{R}{G}: Until end of turn, this land becomes a 3/3 red and green Elemental creature with "Whenever this creature attacks, put a +1/+1 counter on it." It's still a land.

## Battle-Scarred Survivalist
{1}{B} — Creature — Klingon Scout — 1/1 — common
Menace (This creature can't be blocked except by two or more creatures.)
Whenever another creature dies, put a +1/+1 counter on this creature. This ability triggers only once each turn.

## Shape of the Wiitigo
{3}{G}{G}{G} — Enchantment — Aura — rare
Enchant creature
When this Aura enters, put six +1/+1 counters on enchanted creature.
At the beginning of your upkeep, put a +1/+1 counter on enchanted creature if it attacked or blocked since your last upkeep. Otherwise, remove a +1/+1 counter from it.

## Vinereap Mentor
{B}{G} — Creature — Squirrel Druid — 3/2 — uncommon
When this creature enters or dies, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Ring of Thune
{2} — Artifact — Equipment — uncommon
Equipped creature has vigilance. (Attacking doesn't cause it to tap.)
At the beginning of your upkeep, put a +1/+1 counter on equipped creature if it's white.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Take the Fall
{U} — Instant — common
Target creature gets -1/-0 until end of turn. It gets -4/-0 until end of turn instead if you control an outlaw. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)
Draw a card.

## Patagia Viper
{3}{G} — Creature — Snake — 2/1 — uncommon
Flying
When this creature enters, create two 1/1 green and blue Snake creature tokens.
When this creature enters, sacrifice it unless {U} was spent to cast it.

## Cephalid Facetaker
{2}{U} — Creature — Octopus Rogue — 1/4 — rare
This creature can't be blocked.
At the beginning of combat on your turn, you may have this creature become a copy of another target creature until end of turn, except it's 1/4 and has "This creature can't be blocked."

## Molten Monstrosity
{7}{R} — Creature — Hellion — 5/5 — common
This spell costs {X} less to cast, where X is the greatest power among creatures you control.
Trample

## Runed Terror
{6} — Artifact Creature — Elemental Champion — 6/6 — rare
Instead of taking turns as normal, players take their phases sequentially. (For example, you take your beginning phase as the active player, then the next player in turn order becomes the active player and takes their beginning phase. After each player had a beginning phase, do the same for first main, combat phase, second main, ending phase, and then beginning phase again. If this creature leaves the battlefield, the active player continues their turn as normal.)

## Daxos's Torment
{3}{B} — Enchantment — rare
Constellation — Whenever this enchantment or another enchantment you control enters, this enchantment becomes a 5/5 Demon creature with flying and haste in addition to its other types until end of turn.

## Daunting Defender
{4}{W} — Creature — Human Cleric — 3/3 — common
If a source would deal damage to a Cleric creature you control, prevent 1 of that damage.

## Princess Yue
{2}{U} — Legendary Creature — Human Noble Ally — 3/2 — uncommon
When Princess Yue dies, if she was a nonland creature, return this card to the battlefield tapped under your control. She's a land named Moon. She gains "{T}: Add {C}." (She's still legendary.)
{T}: Scry 2.

## Excise
{X}{W} — Instant — common
Exile target attacking creature unless its controller pays {X}.

## Essence of Antiquity
{3}{W}{W} — Artifact Creature — Golem — 1/10 — uncommon
Disguise {2}{W} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
When this creature is turned face up, creatures you control gain hexproof until end of turn. Untap them.

## Pursue Glory
{3}{R} — Instant — common
Attacking creatures get +2/+0 until end of turn.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Crystal Spray
{2}{U} — Instant — rare
Change the text of target spell or permanent by replacing all instances of one color word with another or one basic land type with another until end of turn.
Draw a card.

## Ancestral Statue
{4} — Artifact Creature — Golem — 3/4 — common
When this creature enters, return a nonland permanent you control to its owner's hand.

## Catti-brie of Mithral Hall
{G}{W} — Legendary Creature — Human Archer — 2/2 — rare
Reach, first strike
Whenever Catti-brie attacks, put a +1/+1 counter on it for each Equipment attached to it.
{1}, Remove all +1/+1 counters from Catti-brie: It deals X damage to target attacking or blocking creature an opponent controls, where X is the number of counters removed this way.

## Pain's Reward
{2}{B} — Sorcery — rare
Each player may bid life. You start the bidding with a bid of any number. In turn order, each player may top the high bid. The bidding ends if the high bid stands. The high bidder loses life equal to the high bid and draws four cards.

## Stingerfling Spider
{4}{G} — Creature — Spider — 2/5 — uncommon
Reach
When this creature enters, you may destroy target creature with flying.

## Renewal
{2}{G} — Sorcery — common
As an additional cost to cast this spell, sacrifice a land.
Search your library for a basic land card, put that card onto the battlefield, then shuffle.
Draw a card at the beginning of the next turn's upkeep.

## Village Bell-Ringer
{2}{W} — Creature — Human Scout — 1/4 — common
Flash (You may cast this spell any time you could cast an instant.)
When this creature enters, untap all creatures you control.

## Dwarven Provisioner
{1}{W} — Creature — Dwarf Citizen — 2/2 — common
{3}{W}: Creatures you control get +1/+1 until end of turn.

## Paralyzing Grasp
{2}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature doesn't untap during its controller's untap step.

## Victim of Night
{B}{B} — Instant — common
Destroy target non-Vampire, non-Werewolf, non-Zombie creature.

## Mire Kavu
{3}{R} — Creature — Kavu — 3/2 — common
This creature gets +1/+1 as long as you control a Swamp.

## Generous Pup
{1}{W} — Creature — Dog — 2/2 — rare
Vigilance
Whenever one or more +1/+1 counters are put on this creature, put a +1/+1 counter on each other creature you control. This ability triggers only once each turn.

## Waterwhirl
{4}{U}{U} — Instant — uncommon
Return up to two target creatures to their owners' hands.

## Trick Shot
{4}{R} — Instant — common
Trick Shot deals 6 damage to target creature and 2 damage to up to one other target creature token.

## Rise of Eagles
{4}{U}{U} — Sorcery — common
Create two 2/2 blue Bird enchantment creature tokens with flying. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Tide Skimmer
{3}{U} — Creature — Drake — 2/3 — uncommon
Flying
Whenever you attack with two or more creatures with flying, draw a card.

## Wretched Gryff
{7} — Creature — Eldrazi Hippogriff — 3/4 — common
Emerge {5}{U} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When you cast this spell, draw a card.
Flying

## Viashino Bladescout
{1}{R}{R} — Creature — Lizard Scout — 2/1 — common
Flash (You may cast this spell any time you could cast an instant.)
When this creature enters, target creature gains first strike until end of turn.

## Sheer Drop
{2}{W} — Sorcery — common
Destroy target tapped creature.
Awaken 3—{5}{W} (If you cast this spell for {5}{W}, also put three +1/+1 counters on target land you control and it becomes a 0/0 Elemental creature with haste. It's still a land.)

## Origin of Black Widow
{2}{B} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Each opponent sacrifices a creature of their choice.
II — Creatures you control gain deathtouch until end of turn.
III — Each opponent loses 1 life for each creature card in their graveyard.

## Gideon, Champion of Justice
{2}{W}{W} — Legendary Planeswalker — Gideon — mythic
+1: Put a loyalty counter on Gideon for each creature target opponent controls.
0: Until end of turn, Gideon becomes a Human Soldier creature with power and toughness each equal to the number of loyalty counters on him and gains indestructible. He's still a planeswalker. Prevent all damage that would be dealt to him this turn.
−15: Exile all other permanents.

## Wizard Mentor
{2}{U} — Creature — Human Wizard — 2/2 — common
{T}: Return this creature and target creature you control to their owner's hand.

## Galadriel, Light of Valinor
{2}{G}{W}{U} — Legendary Creature — Elf Noble — 3/3 — mythic
Alliance — Whenever another creature you control enters, choose one that hasn't been chosen this turn —
• Add {G}{G}{G}.
• Put a +1/+1 counter on each creature you control.
• Scry 2, then draw a card.

## Mind Grind
{X}{U}{B} — Sorcery — rare
Each opponent reveals cards from the top of their library until they reveal X land cards, then puts all cards revealed this way into their graveyard. X can't be 0.

## Joust
{1}{R} — Sorcery — uncommon
Choose target creature you control and target creature you don't control. The creature you control gets +2/+1 until end of turn if it's a Knight. Then those creatures fight each other. (Each deals damage equal to its power to the other.)

## Count on Luck
{R}{R}{R} — Enchantment — rare
At the beginning of your upkeep, exile the top card of your library. You may play that card this turn.

## Spider-Man, To the Rescue
{2}{G/W} — Legendary Creature — Spider Human Hero — 3/2 — uncommon
Flash
Reach, vigilance
No One Dies! — When Spider-Man enters, you may tap him. When you do, another target nonattacking creature you control gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Grim Backwoods
(no cost) — Land — rare
{T}: Add {C}.
{2}{B}{G}, {T}, Sacrifice a creature: Draw a card.

## Jack-o'-Lantern
{1} — Artifact — common
{1}, {T}, Sacrifice this artifact: Exile up to one target card from a graveyard. Draw a card.
{1}, Exile this card from your graveyard: Add one mana of any color.

## Verdant Confluence
{4}{G}{G} — Sorcery — rare
Choose three. You may choose the same mode more than once.
• Put two +1/+1 counters on target creature.
• Return target permanent card from your graveyard to your hand.
• Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Hunted Lammasu
{2}{W}{W} — Creature — Lammasu — 5/5 — rare
Flying
When this creature enters, target opponent creates a 4/4 black Horror creature token.

## Pheres-Band Raiders
{5}{G} — Creature — Centaur Warrior — 5/5 — uncommon
Inspired — Whenever this creature becomes untapped, you may pay {2}{G}. If you do, create a 3/3 green Centaur enchantment creature token.

## Muxus, Goblin Grandee
{4}{R}{R} — Legendary Creature — Goblin Noble — 4/4 — rare
When Muxus enters, reveal the top six cards of your library. Put all Goblin creature cards with mana value 5 or less from among them onto the battlefield and the rest on the bottom of your library in a random order.
Whenever Muxus attacks, it gets +1/+1 until end of turn for each other Goblin you control.

## Quirion Elves
{1}{G} — Creature — Elf Druid — 1/1 — common
As this creature enters, choose a color.
{T}: Add {G}.
{T}: Add one mana of the chosen color.

## Invasion of Ikoria // Zilortha, Apex of Ikoria
{X}{G}{G} — Battle — Siege // Legendary Creature — Dinosaur — rare
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, search your library and/or graveyard for a non-Human creature card with mana value X or less and put it onto the battlefield. If you search your library this way, shuffle. // Reach
For each non-Human creature you control, you may have that creature assign its combat damage as though it weren't blocked.

## Manifold Insights
{2}{U} — Sorcery — rare
Reveal the top ten cards of your library. Starting with the next opponent in turn order, each opponent chooses a different nonland card from among them. Put the chosen cards into your hand and the rest on the bottom of your library in a random order.

## Meek Attack
{2}{R} — Enchantment — mythic
{1}{R}: You may put a creature card with total power and toughness 5 or less from your hand onto the battlefield. That creature gains haste. At the beginning of the next end step, sacrifice that creature.

## Imperial Edict
{1}{B} — Sorcery — common
Target opponent chooses a creature they control. Destroy that creature.

## Flow of Knowledge
{4}{U} — Instant — uncommon
Draw a card for each Island you control, then discard two cards.

## Mirrormade
{1}{U}{U} — Enchantment — rare
You may have this enchantment enter as a copy of any artifact or enchantment on the battlefield.

## Sigarda's Aid
{W} — Enchantment — rare
You may cast Aura and Equipment spells as though they had flash.
Whenever an Equipment you control enters, you may attach it to target creature you control.

## Vicious Offering
{1}{B} — Instant — common
Kicker—Sacrifice a creature. (You may sacrifice a creature in addition to any other costs as you cast this spell.)
Target creature gets -2/-2 until end of turn. If this spell was kicked, that creature gets -5/-5 until end of turn instead.

## Nymris, Oona's Trickster
{3}{U}{B} — Legendary Creature — Faerie Knight — 1/6 — rare
Flash
Flying
Whenever you cast your first spell during each opponent's turn, look at the top two cards of your library. Put one of those cards into your hand and the other into your graveyard.

## Rest for the Weary
{1}{W} — Instant — common
Target player gains 4 life.
Landfall — If you had a land enter the battlefield under your control this turn, that player gains 8 life instead.

## Chancellor of Tales
{3}{U} — Creature — Faerie Advisor — 2/3 — uncommon
Flying
Whenever you cast an Adventure spell, you may copy it. You may choose new targets for the copy.

## Mardu Hateblade
{W} — Creature — Human Warrior — 1/1 — common
{B}: This creature gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy it.)

## Dirgur Island Dragon // Skimming Strike
{5}{U} // {1}{U} — Creature — Dragon // Instant — Omen — 4/4 — common
Flying
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.) // Tap up to one target creature. Draw a card. (Then shuffle this card into its owner's library.)

## Conclave Phalanx
{4}{W} — Creature — Human Soldier — 2/4 — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
When this creature enters, you gain 1 life for each creature you control.

## Doomed Artisan
{2}{W} — Creature — Human Artificer — 1/1 — rare
Sculptures you control can't attack or block.
At the beginning of your end step, create a colorless Sculpture artifact creature token with "This token's power and toughness are each equal to the number of Sculptures you control."

## Veyran, Voice of Duality
{1}{U}{R} — Legendary Creature — Efreet Wizard — 2/2 — mythic
Magecraft — Whenever you cast or copy an instant or sorcery spell, Veyran gets +1/+1 until end of turn.
If you casting or copying an instant or sorcery spell causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.

## Spaghetti Junction
(no cost) — Land — rare
{T}: Add {C}.
{4}, {T}: Create a 3/2 colorless Vehicle artifact token with crew 1.
Whenever a Vehicle you control attacks, put a traffic counter on this land.
When this land has eight traffic counters on it, sacrifice it. If you do, create Atlantakul, a legendary 20/20 colorless Eldrazi creature token with annihilator 2.

## Tectonic Edge
(no cost) — Land — uncommon
{T}: Add {C}.
{1}, {T}, Sacrifice this land: Destroy target nonbasic land. Activate only if an opponent controls four or more lands.

## Cindering Cutthroat
{2}{B/R} — Creature — Lizard Assassin — 3/2 — common
This creature enters with a +1/+1 counter on it if an opponent lost life this turn.
{1}{B/R}: This creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)

## Ulna Alley Shopkeep
{2}{B} — Creature — Goblin Warlock — 2/3 — common
Menace (This creature can't be blocked except by two or more creatures.)
Infusion — This creature gets +2/+0 as long as you gained life this turn.

## Barbarian Guides
{2}{R} — Creature — Human Barbarian — 1/2 — common
{2}{R}, {T}: Choose a land type. Target creature you control gains snow landwalk of the chosen type until end of turn. Return that creature to its owner's hand at the beginning of the next end step. (It can't be blocked as long as defending player controls a snow land of that type.)

## Aryel, Knight of Windgrace
{2}{W}{B} — Legendary Creature — Human Knight — 4/4 — uncommon
Vigilance
{2}{W}, {T}: Create a 2/2 white Knight creature token with vigilance.
{B}, {T}, Tap X untapped Knights you control: Destroy target creature with power X or less.

## Spawnsire of Ulamog
{10} — Creature — Eldrazi — 7/11 — rare
Annihilator 1 (Whenever this creature attacks, defending player sacrifices a permanent of their choice.)
{4}: Create two 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."
{20}: Cast any number of Eldrazi spells from among cards you own outside the game without paying their mana costs.

## Akim, the Soaring Wind
{2}{U}{R}{W} — Legendary Creature — Bird Dinosaur — 3/4 — mythic
Flying
Whenever you create one or more tokens for the first time each turn, create a 1/1 white Bird creature token with flying.
{3}{U}{R}{W}: Creature tokens you control gain double strike until end of turn.

## Vile Rebirth
{B} — Instant — common
Exile target creature card from a graveyard. Create a 2/2 black Zombie creature token.

## Buzzard-Wasp Colony
{3}{B} — Creature — Bird Insect — 2/2 — uncommon
Flying
When this creature enters, you may sacrifice an artifact or creature. If you do, draw a card.
Whenever another creature you control dies, if it had counters on it, put its counters on this creature.

## Aberrant Researcher // Perfected Form
{3}{U} — Creature — Human Insect // Creature — Insect Horror — 3/2 — uncommon
Flying
At the beginning of your upkeep, mill a card. If an instant or sorcery card was milled this way, transform this creature. (To mill a card, put the top card of your library into your graveyard.) // Flying

## Shock
{R} — Instant — common
Shock deals 2 damage to any target.

## A Girl and Her Dogs
{4}{W} — Creature — Human — 3/3 — rare
When A Girl and Her Dogs enters the battlefield and at the beginning of your upkeep, create a 1/1 white legendary Dog creature token and name it.
Whenever A Girl and Her Dogs attacks, it gets +1/+1 until end of turn for each legendary creature you control.

## Glint-Nest Crane
{1}{U} — Creature — Bird — 1/3 — uncommon
Flying
When this creature enters, look at the top four cards of your library. You may reveal an artifact card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

## Vedalken Heretic
{G}{U} — Creature — Vedalken Rogue — 1/1 — rare
Whenever this creature deals damage to an opponent, you may draw a card.

## Misdirection
{3}{U}{U} — Instant — rare
You may exile a blue card from your hand rather than pay this spell's mana cost.
Change the target of target spell with a single target.

## Entomber Exarch
{2}{B}{B} — Creature — Phyrexian Cleric — 2/2 — uncommon
When this creature enters, choose one —
• Return target creature card from your graveyard to your hand.
• Target opponent reveals their hand. You choose a noncreature card from it. That player discards that card.

## Scourge of Nel Toth
{5}{B}{B} — Creature — Zombie Dragon — 6/6 — rare
Flying
You may cast this creature from your graveyard by paying {B}{B} and sacrificing two creatures rather than paying its mana cost.

## Soul Barrier
{2}{U} — Enchantment — common
Whenever an opponent casts a creature spell, this enchantment deals 2 damage to that player unless they pay {2}.

## Malicious Eclipse
{1}{B}{B} — Sorcery — uncommon
All creatures get -2/-2 until end of turn. If a creature an opponent controls would die this turn, exile it instead.

## Woodwraith Corrupter
{3}{B}{B}{G} — Creature — Elemental Horror — 3/6 — rare
{1}{B}{G}, {T}: Target Forest becomes a 4/4 black and green Elemental Horror creature. It's still a land.

## Stingerback Terror
{2}{R}{R} — Creature — Scorpion Dragon — 7/7 — rare
Flying, trample
This creature gets -1/-1 for each card in your hand.
Plot {2}{R} (You may pay {2}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Freeze in Place
{1}{U} — Sorcery — common
Tap target creature an opponent controls and put three stun counters on it. Scry 2. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Resurgent Belief
(no cost) — Sorcery — rare
Suspend 2—{1}{W} (Rather than cast this card from your hand, pay {1}{W} and exile it with two time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)
Return all enchantment cards from your graveyard to the battlefield. (Auras with nothing to enchant remain in your graveyard.)

## Channel Harm
{5}{W} — Instant — uncommon
Prevent all damage that would be dealt to you and permanents you control this turn by sources you don't control. If damage is prevented this way, you may have Channel Harm deal that much damage to target creature.

## Dark Hatchling
{4}{B}{B} — Creature — Horror — 3/3 — rare
Flying
When this creature enters, destroy target nonblack creature. It can't be regenerated.

## Keep Out
{1}{W} — Instant — common
Choose one —
• Keep Out deals 4 damage to target tapped creature.
• Destroy target enchantment.

## Thunderclap Wyvern
{2}{W}{U} — Creature — Drake — 2/3 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Flying
Other creatures you control with flying get +1/+1.

## Mangara, the Diplomat
{3}{W} — Legendary Creature — Human Cleric — 2/4 — rare
Lifelink
Whenever an opponent attacks with creatures, if two or more of those creatures are attacking you and/or planeswalkers you control, draw a card.
Whenever an opponent casts their second spell each turn, draw a card.

## Grixis Slavedriver
{5}{B} — Creature — Zombie Giant — 4/4 — common
When this creature leaves the battlefield, create a 2/2 black Zombie creature token.
Unearth {3}{B} ({3}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Benevolent Bodyguard
{W} — Creature — Human Cleric — 1/1 — common
Sacrifice this creature: Target creature you control gains protection from the color of your choice until end of turn.

## Indestructibility
{3}{W} — Enchantment — Aura — rare
Enchant permanent
Enchanted permanent has indestructible. (Effects that say "destroy" don't destroy that permanent. A creature with indestructible can't be destroyed by damage.)

## Skullscorch
{R}{R} — Sorcery — rare
Target player discards two cards at random unless that player has Skullscorch deal 4 damage to them.

## Shakedown Heavy
{2}{B} — Creature — Ogre Warrior — 6/4 — rare
Menace
Whenever this creature attacks, defending player may have you draw a card. If they do, untap this creature and remove it from combat.

## Circle of the Land Druid
{1}{G} — Creature — Gnome Druid — 1/1 — common
When this creature enters, you may mill four cards. (You may put the top four cards of your library into your graveyard.)
Natural Recovery — When this creature dies, return target land card from your graveyard to your hand.

## Shimmerwing Chimera
{3}{U} — Enchantment Creature — Chimera — 3/2 — uncommon
Flying
At the beginning of your upkeep, return up to one other target enchantment you control to its owner's hand.

## Reality Shift
{1}{U} — Instant — uncommon
Exile target creature. Its controller manifests the top card of their library. (That player puts the top card of their library onto the battlefield face down as a 2/2 creature. If it's a creature card, it can be turned face up any time for its mana cost.)

## Invasion of Kaladesh // Aetherwing, Golden-Scale Flagship
{U}{R} — Battle — Siege // Legendary Artifact — Vehicle — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, create a 1/1 colorless Thopter artifact creature token with flying. // Flying
Aetherwing's power is equal to the number of artifacts you control.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Tyrant's Machine
{2} — Artifact — common
{4}, {T}: Tap target creature.

## Dripping-Tongue Zubera
{1}{G} — Creature — Zubera Spirit — 1/2 — common
When this creature dies, create a 1/1 colorless Spirit creature token for each Zubera that died this turn.

## Season of the Burrow
{3}{W}{W} — Sorcery — mythic
Choose up to five {P} worth of modes. You may choose the same mode more than once.
{P} — Create a 1/1 white Rabbit creature token.
{P}{P} — Exile target nonland permanent. Its controller draws a card.
{P}{P}{P} — Return target permanent card with mana value 3 or less from your graveyard to the battlefield with an indestructible counter on it.

## Autonomous Assembler
{5} — Artifact Creature — Assembly-Worker — 4/5 — rare
Prototype {1}{W} — 2/2 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
Vigilance
{1}, {T}: Put a +1/+1 counter on target Assembly-Worker you control.

## Cave People
{1}{R}{R} — Creature — Human — 1/4 — uncommon
Whenever this creature attacks, it gets +1/-2 until end of turn.
{1}{R}{R}, {T}: Target creature gains mountainwalk until end of turn. (It can't be blocked as long as defending player controls a Mountain.)

## Trumpeting Gnarr
{1}{G}{U} — Creature — Beast — 3/3 — uncommon
Mutate {3}{G/U}{G/U} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Whenever this creature mutates, create a 3/3 green Beast creature token.

## Cemetery Illuminator
{1}{U}{U} — Creature — Spirit — 2/3 — mythic
Flying
Whenever this creature enters or attacks, exile a card from a graveyard.
You may look at the top card of your library any time.
Once each turn, you may cast a spell from the top of your library if it shares a card type with a card exiled with this creature.

## Patrician Geist
{2}{U} — Creature — Spirit Knight — 2/2 — rare
Flying
Other Spirits you control get +1/+1.
Spells you cast from your graveyard cost {1} less to cast.

## Greater Tanuki
{4}{G}{G} — Enchantment Creature — Dog — 6/5 — common
Trample
Channel — {2}{G}, Discard this card: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Pillage the Bog
{B}{G} — Sorcery — rare
Look at the top X cards of your library, where X is twice the number of lands you control. Put one of them into your hand and the rest on the bottom of your library in a random order.
Plot {1}{B}{G} (You may pay {1}{B}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Ironscale Hydra
{3}{G}{G} — Creature — Hydra — 5/5 — rare
If a creature would deal combat damage to this creature, prevent that damage and put a +1/+1 counter on this creature.

## Run Ashore
{4}{U}{U} — Instant — common
Choose one or both —
• The owner of target nonland permanent puts it on their choice of the top or bottom of their library.
• Return target nonland permanent to its owner's hand.

## Teferi's Moat
{3}{W}{U} — Enchantment — special
As this enchantment enters, choose a color.
Creatures of the chosen color without flying can't attack you.

## Spawn of Mayhem
{2}{B}{B} — Creature — Demon — 4/4 — mythic
Spectacle {1}{B}{B} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.)
Flying, trample
At the beginning of your upkeep, this creature deals 1 damage to each player. Then if you have 10 or less life, put a +1/+1 counter on this creature.

## Master Trinketeer
{2}{W} — Creature — Dwarf Artificer — 3/2 — rare
Servos and Thopters you control get +1/+1.
{3}{W}: Create a 1/1 colorless Servo artifact creature token.

## Tavern Swindler
{1}{B} — Creature — Human Rogue — 2/2 — uncommon
{T}, Pay 3 life: Flip a coin. If you win the flip, you gain 6 life.

## Scouting Trek
{1}{G} — Sorcery — uncommon
Search your library for any number of basic land cards, reveal those cards, then shuffle and put them on top.

## Sage of the Unknowable
{1}{U} — Creature — Human Wizard — 0/4 — common
{T}: Add {C}. Spend this mana only to cast a colorless spell or to activate an ability.

## Gravedig
{1}{B} — Sorcery — common
Choose one —
• Target player creates a 2/2 black Zombie creature token.
• Return target creature card from your graveyard to your hand.
Entwine {2} (Choose both if you pay the entwine cost.)

## Bulwark Giant
{5}{W} — Creature — Giant Soldier — 3/6 — common
When this creature enters, you gain 5 life.

## Graceblade Artisan
{2}{W} — Creature — Human Monk — 2/3 — uncommon
This creature gets +2/+2 for each Aura attached to it.

## Hunt for Specimens
{1}{B} — Sorcery — common
Create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."
Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

## Windswift Slice
{2}{G} — Instant — rare
Target creature you control deals damage equal to its power to target creature you don't control. Create a number of 1/1 green Elf Warrior creature tokens equal to the amount of excess damage dealt this way.

## Chained to the Rocks
{W} — Enchantment — Aura — rare
Enchant Mountain you control
When this Aura enters, exile target creature an opponent controls until this Aura leaves the battlefield. (That creature returns under its owner's control.)

## Hoverguard Sweepers
{6}{U}{U} — Creature — Drone — 5/6 — rare
Flying
When this creature enters, you may return up to two target creatures to their owners' hands.

## Rustvine Cultivator
{G} — Creature — Phyrexian Elf Druid — 1/2 — common
{T}: Put an oil counter on this creature.
{T}, Remove an oil counter from this creature: Untap target land.

## Aquastrand Spider
{1}{G} — Creature — Spider Mutant — 0/0 — common
Graft 2 (This creature enters with two +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
{G}: Target creature with a +1/+1 counter on it gains reach until end of turn. (It can block creatures with flying.)

## Essence of Orthodoxy
{3}{W}{W} — Creature — Phyrexian — 3/3 — rare
Flying
Whenever this creature or another Phyrexian you control enters, incubate 2. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

## Lotus-Eye Mystics
{3}{W} — Creature — Human Monk — 3/2 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, return target enchantment card from your graveyard to your hand.

## Eaten by Piranhas
{1}{U} — Enchantment — Aura — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Enchant creature
Enchanted creature loses all abilities and is a black Skeleton creature with base power and toughness 1/1. (It loses all other colors, card types, and creature types.)

## Flaring Pain
{1}{R} — Instant — common
Damage can't be prevented this turn.
Flashback {R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Fate of the Sun-Cryst
{4}{W} — Instant — common
This spell costs {2} less to cast if it targets a tapped creature.
Destroy target nonland permanent.

## Vogar, Necropolis Tyrant
{3}{B}{B} — Legendary Creature — Zombie Giant — 4/4 — mythic
Menace
Whenever another creature dies during your turn, put a +1/+1 counter on Vogar.
When Vogar dies, draw a card for each +1/+1 counter on it.

## Borrowed Grace
{2}{W} — Instant — common
Escalate {1}{W} (Pay this cost for each mode chosen beyond the first.)
Choose one or both —
• Creatures you control get +2/+0 until end of turn.
• Creatures you control get +0/+2 until end of turn.

## Kozilek, the Broken Reality
{9} — Legendary Creature — Eldrazi — 9/9 — mythic
When you cast this spell, up to two target players each manifest two cards from their hands. For each card manifested this way, you draw a card. (To manifest a card, put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)
Other colorless creatures you control get +3/+2.

## Grim Harvest
{1}{B} — Instant — common
Return target creature card from your graveyard to your hand.
Recover {2}{B} (When a creature is put into your graveyard from the battlefield, you may pay {2}{B}. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

## Jade Leech
{2}{G}{G} — Creature — Leech — 5/5 — rare
Green spells you cast cost {G} more to cast.

## Blazing Firesinger // Seething Song
{2}{R} // {2}{R} — Creature — Dwarf Bard // Instant — 2/3 — uncommon
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Add {R}{R}{R}{R}{R}.

## Gravelgill Scoundrel
{1}{U} — Creature — Merfolk Rogue — 1/3 — common
Vigilance
Whenever this creature attacks, you may tap another untapped creature you control. If you do, this creature can't be blocked this turn.

## Extremis Elite
{1}{R} — Creature — Human Mercenary Villain — 2/2 — common
Power-up — {4}{R}: Put two +1/+1 counters on this creature. It deals 1 damage to any target. (Activate each power-up ability only once. Reduce the cost by its mana cost if it entered this turn.)

## Osgood, Operation Double
{2}{U}{U} — Legendary Creature — Human Alien Shapeshifter — 2/2 — rare
When you cast this spell, create a token that's a copy of it, except it isn't legendary.
{T}: Add {C}. Spend this mana only to cast an artifact spell or activate an ability of an artifact.
Paradox — Whenever you cast a spell from anywhere other than your hand, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Slate of Ancestry
{4} — Artifact — rare
{4}, {T}, Discard your hand: Draw a card for each creature you control.

## Mondrak, Glory Dominus
{2}{W}{W} — Legendary Creature — Phyrexian Horror — 4/4 — mythic
If one or more tokens would be created under your control, twice that many of those tokens are created instead.
{1}{W/P}{W/P}, Sacrifice two other artifacts and/or creatures: Put an indestructible counter on Mondrak. ({W/P} can be paid with either {W} or 2 life.)

## Goblin Chainwhirler
{R}{R}{R} — Creature — Goblin Warrior — 3/3 — rare
First strike
When this creature enters, it deals 1 damage to each opponent and each creature and planeswalker they control.

## Boonweaver Giant
{6}{W} — Creature — Giant Monk — 4/4 — uncommon
When this creature enters, you may search your graveyard, hand, and/or library for an Aura card and put it onto the battlefield attached to this creature. If you search your library this way, shuffle.

## Stormwatch Eagle
{3}{U} — Creature — Bird — 2/1 — common
Flying
Sacrifice a land: Return this creature to its owner's hand.

## Settle the Wreckage
{2}{W}{W} — Instant — rare
Exile all attacking creatures target player controls. That player may search their library for that many basic land cards, put those cards onto the battlefield tapped, then shuffle.

## Temur Charger
{1}{G} — Creature — Horse — 3/1 — uncommon
Morph—Reveal a green card in your hand. (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, target creature gains trample until end of turn.

## Orcus, Prince of Undeath
{X}{2}{B}{R} — Legendary Creature — Demon — 5/3 — rare
Flying, trample
When Orcus enters, choose one —
• Each other creature gets -X/-X until end of turn. You lose X life.
• Return up to X target creature cards with total mana value X or less from your graveyard to the battlefield. They gain haste until end of turn.

## Kessig Forgemaster // Flameheart Werewolf
{1}{R} — Creature — Human Shaman Werewolf // Creature — Werewolf — 2/1 — uncommon
Whenever this creature blocks or becomes blocked by a creature, this creature deals 1 damage to that creature.
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Whenever this creature blocks or becomes blocked by a creature, this creature deals 2 damage to that creature.
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Undercity Informer
{2}{B} — Creature — Human Rogue — 2/3 — uncommon
{1}, Sacrifice a creature: Target player reveals cards from the top of their library until they reveal a land card, then puts those cards into their graveyard.

## Tectonic Hazard
{R} — Sorcery — common
Tectonic Hazard deals 1 damage to each opponent and each creature they control.

## Illness in the Ranks
{B} — Enchantment — uncommon
Creature tokens get -1/-1.

## Sandstorm Eidolon
{3}{R} — Creature — Spirit — 2/2 — common
{R}, Sacrifice this creature: Target creature can't block this turn.
Whenever you cast a multicolored spell, you may return this card from your graveyard to your hand.

## Walking Sarcophagus
{2} — Artifact Creature — Zombie Cat — 2/1 — common
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
Max speed — This creature gets +1/+2.

## Dread Linnorm // Scale Deflection
{6}{G} // {3}{G} — Creature — Snake Dragon // Instant — Adventure — 7/6 — common
This creature can't be blocked by creatures with power 3 or less. // Put two +1/+1 counters on target creature and untap it. It gains hexproof until end of turn. (Then exile this card. You may cast the creature later from exile.)

## Tyrant's Scorn
{U}{B} — Instant — uncommon
Choose one —
• Destroy target creature with mana value 3 or less.
• Return target creature to its owner's hand.

## Runes of the Deus
{4}{R/G} — Enchantment — Aura — common
Enchant creature
As long as enchanted creature is red, it gets +1/+1 and has double strike. (It deals both first-strike and regular combat damage.)
As long as enchanted creature is green, it gets +1/+1 and has trample.

## Crossway Vampire
{1}{R}{R} — Creature — Vampire — 3/2 — common
When this creature enters, target creature can't block this turn.

## Norn's Inquisitor
{1}{W} — Creature — Phyrexian Knight — 1/1 — uncommon
When this creature enters, incubate 2. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
Whenever a permanent you control transforms into a Phyrexian, put a +1/+1 counter on it.

## Heartwarming Redemption
{2}{R}{W} — Instant — uncommon
Discard all the cards in your hand, then draw that many cards plus one. You gain life equal to the number of cards in your hand.

## Mandate of Abaddon
{3}{B} — Sorcery — rare
Choose target creature you control. Destroy all creatures with power less than that creature's power.

## Arachnoid Adaptation
{G} — Instant — common
Target creature gets +2/+2 and gains reach until end of turn. Untap it.

## Secret Passage
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {U} or {B}.
{4}, {T}: Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Avatar's Wrath
{2}{W}{W} — Sorcery — rare
Choose up to one target creature, then airbend all other creatures. (Exile them. While each one is exiled, its owner may cast it for {2} rather than its mana cost.)
Until your next turn, your opponents can't cast spells from anywhere other than their hands.
Exile Avatar's Wrath.

## Pilgrim's Eye
{3} — Artifact Creature — Thopter — 1/1 — common
Flying
When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

## Dirge of Dread
{2}{B} — Sorcery — common
All creatures gain fear until end of turn. (They can't be blocked except by artifact creatures and/or black creatures.)
Cycling {1}{B} ({1}{B}, Discard this card: Draw a card.)
When you cycle this card, you may have target creature gain fear until end of turn.

## Rogue Class
{U}{B} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
Whenever a creature you control deals combat damage to a player, exile the top card of that player's library face down. You may look at it for as long as it remains exiled.
{1}{U}{B}: Level 2
Creatures you control have menace.
{2}{U}{B}: Level 3
You may play cards exiled with this Class, and you may spend mana as though it were mana of any color to cast those spells.

## Earth-Origin Yak
{3}{W} — Creature — Ox — 2/4 — common
When this creature enters, creatures you control get +1/+1 until end of turn.

## Raphael, Fiendish Savior
{3}{B}{R} — Legendary Creature — Devil Noble — 4/4 — rare
Flying
Other Demons, Devils, Imps, and Tieflings you control get +1/+1 and have lifelink.
At the beginning of each end step, if a creature card was put into your graveyard from anywhere this turn, create a 1/1 red Devil creature token with "When this token dies, it deals 1 damage to any target."

## Prophesied End
{1}{W} — Instant — uncommon
Destroy target creature. If it wasn't attacking, its controller draws a card.

## Dawnhart Geist
{1}{W} — Creature — Spirit Warlock — 1/3 — uncommon
Whenever you cast an enchantment spell, you gain 2 life.

## Wicker Warcrawler
{5} — Artifact Creature — Scarecrow — 6/6 — uncommon
Whenever this creature attacks or blocks, put a -1/-1 counter on it at end of combat.

## Shallow Grave
{1}{B} — Instant — rare
Return the top creature card of your graveyard to the battlefield. That creature gains haste until end of turn. Exile it at the beginning of the next end step.

## Tangled Colony
{1}{B} — Creature — Rat — 3/2 — rare
This creature can't block.
When this creature dies, create X 1/1 black Rat creature tokens with "This token can't block," where X is the amount of damage dealt to it this turn.

## Spirit Link
{W} — Enchantment — Aura — common
Enchant creature (Target a creature as you cast this. This card enters attached to that creature.)
Whenever enchanted creature deals damage, you gain that much life.

## Briar Shield
{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1.
Sacrifice this Aura: Enchanted creature gets +3/+3 until end of turn.

## Cancel
{1}{U}{U} — Instant — common
Counter target spell.

## Cryptic Caves
(no cost) — Land — uncommon
{T}: Add {C}.
{1}, {T}, Sacrifice this land: Draw a card. Activate only if you control five or more lands.

## Grinning Demon
{2}{B}{B} — Creature — Demon — 6/6 — rare
At the beginning of your upkeep, you lose 2 life.
Morph {2}{B}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Steel Overseer
{2} — Artifact Creature — Construct — 1/1 — rare
{T}: Put a +1/+1 counter on each artifact creature you control.

## Tsabo's Web
{2} — Artifact — rare
When this artifact enters, draw a card.
Each land with an activated ability that isn't a mana ability doesn't untap during its controller's untap step.

## Ruthless Disposal
{4}{B} — Sorcery — uncommon
As an additional cost to cast this spell, discard a card and sacrifice a creature.
Two target creatures each get -13/-13 until end of turn.

## Electrostatic Bolt
{R} — Instant — common
Electrostatic Bolt deals 2 damage to target creature. If it's an artifact creature, Electrostatic Bolt deals 4 damage to it instead.

## Withering Boon
{1}{B} — Instant — uncommon
As an additional cost to cast this spell, pay 3 life.
Counter target creature spell.

## Quicksand
(no cost) — Land — uncommon
{T}: Add {C}.
{T}, Sacrifice this land: Target attacking creature without flying gets -1/-2 until end of turn.

## Rhys the Exiled
{2}{G} — Legendary Creature — Elf Warrior — 3/2 — rare
Whenever Rhys attacks, you gain 1 life for each Elf you control.
{B}, Sacrifice an Elf: Regenerate Rhys.

## Cloister Gargoyle
{2}{W} — Artifact Creature — Gargoyle — 0/4 — uncommon
When this creature enters, venture into the dungeon. (Enter the first room or advance to the next room.)
As long as you've completed a dungeon, this creature gets +3/+0 and has flying.

## Pia Nalaar
{2}{R} — Legendary Creature — Human Artificer — 2/2 — rare
When Pia Nalaar enters, create a 1/1 colorless Thopter artifact creature token with flying.
{1}{R}: Target artifact creature gets +1/+0 until end of turn.
{1}, Sacrifice an artifact: Target creature can't block this turn.

## Thunder Magic
{R} — Instant — common
Tiered (Choose one additional cost.)
• Thunder — {0} — Thunder Magic deals 2 damage to target creature.
• Thundara — {3} — Thunder Magic deals 4 damage to target creature.
• Thundaga — {5}{R} — Thunder Magic deals 8 damage to target creature.

## Warden of the Inner Sky
{W} — Creature — Human Soldier — 1/2 — rare
As long as this creature has three or more counters on it, it has flying and vigilance.
Tap three untapped artifacts and/or creatures you control: Put a +1/+1 counter on this creature. Scry 1. Activate only as a sorcery.

## Yoshimaru, Scrappy Stray
{1}{G} — Legendary Creature — Dog — 1/1 — uncommon
When Yoshimaru enters, another target creature you control fights up to one target creature an opponent controls. (Each deals damage equal to its power to the other.)
{6}: Put a +1/+1 counter on target nonlegendary creature.

## Tilling Treefolk
{2}{G} — Creature — Treefolk Druid — 1/3 — common
When this creature enters, you may return up to two target land cards from your graveyard to your hand.

## Codie, Vociferous Codex
{3} — Legendary Artifact Creature — Book Construct — 1/4 — rare
You can't cast permanent spells.
{4}, {T}: Add {W}{U}{B}{R}{G}. When you next cast a spell this turn, exile cards from the top of your library until you exile an instant or sorcery card with lesser mana value. Until end of turn, you may cast that card without paying its mana cost. Put each other card exiled this way on the bottom of your library in a random order.

## Seismic Shift
{3}{R} — Sorcery — common
Destroy target land. Up to two target creatures can't block this turn.

## Felisa, Fang of Silverquill
{2}{W}{B} — Legendary Creature — Vampire Wizard — 3/2 — mythic
Flying
Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
Whenever a nontoken creature you control dies, if it had counters on it, create X tapped 2/1 white and black Inkling creature tokens with flying, where X is the number of counters it had on it.

## Anointed Peacekeeper
{2}{W} — Creature — Human Cleric — 3/3 — rare
Vigilance
As this creature enters, look at an opponent's hand, then choose any card name.
Spells your opponents cast with the chosen name cost {2} more to cast.
Activated abilities of sources with the chosen name cost {2} more to activate unless they're mana abilities.

## Gloom Surgeon
{1}{B} — Creature — Spirit — 2/1 — rare
If combat damage would be dealt to this creature, prevent that damage and exile that many cards from the top of your library.

## Kaho, Minamo Historian
{2}{U}{U} — Legendary Creature — Human Wizard — 2/2 — uncommon
When Kaho enters, search your library for up to three instant cards, exile them, then shuffle.
{X}, {T}: You may cast a spell with mana value X from among cards exiled with Kaho without paying its mana cost.

## Squirrel Wrangler
{2}{G}{G} — Creature — Human Druid — 2/2 — rare
{1}{G}, Sacrifice a land: Create two 1/1 green Squirrel creature tokens.
{1}{G}, Sacrifice a land: Squirrel creatures get +1/+1 until end of turn.

## Interdict
{1}{U} — Instant — uncommon
Counter target activated ability from an artifact, creature, enchantment, or land. That permanent's activated abilities can't be activated this turn. (Mana abilities can't be targeted.)
Draw a card.

## Deep Wood
{1}{G} — Instant — uncommon
Cast this spell only during the declare attackers step and only if you've been attacked this step.
Prevent all damage that would be dealt to you this turn by attacking creatures.

## Spock, Always Your Friend
{U}{R} — Legendary Creature — Vulcan Human Scientist — 2/2 — uncommon
When Spock enters, look at the top four cards of your library. You may reveal a noncreature, nonland card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

## Variable Chaser // Arc of Fortune
{2}{U} // {2}{U} — Creature — Human Wizard // Sorcery — 2/3 — rare
Flying, prowess
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Each player may discard their hand and draw seven cards.

## Hisoka's Defiance
{1}{U} — Instant — common
Counter target Spirit or Arcane spell.

## Rough Rhino Cavalry
{4}{R} — Creature — Human Mercenary — 5/5 — common
Firebending 2 (Whenever this creature attacks, add {R}{R}. This mana lasts until end of combat.)
Exhaust — {8}: Put two +1/+1 counters on this creature. It gains trample until end of turn. (Activate each exhaust ability only once.)

## Disdainful Stroke
{1}{U} — Instant — uncommon
Counter target spell with mana value 4 or greater.

## Struggle for Sanity
{2}{B}{B} — Sorcery — uncommon
Target opponent reveals their hand. That player exiles a card from it, then you exile a card from it. Repeat this process until all cards in that hand have been exiled. That player returns the cards they exiled this way to their hand and puts the rest into their graveyard.

## Vithian Renegades
{1}{R}{G} — Creature — Human Shaman — 3/2 — uncommon
When this creature enters, destroy target artifact.

## Veiled Serpent
{2}{U} — Enchantment — common
When an opponent casts a spell, if this permanent is an enchantment, it becomes a 4/4 Serpent creature with "This creature can't attack unless defending player controls an Island."
Cycling {2} ({2}, Discard this card: Draw a card.)

## Arisen Gorgon
{1}{B}{B} — Creature — Zombie Gorgon — 3/3 — uncommon
This creature has deathtouch as long as you control a Liliana planeswalker. (Any amount of damage this deals to a creature is enough to destroy it.)

## Pain Seer
{1}{B} — Creature — Human Wizard — 2/2 — rare
Inspired — Whenever this creature becomes untapped, reveal the top card of your library and put that card into your hand. You lose life equal to that card's mana value.

## Baron Bertram Graywater
{2}{W}{B} — Legendary Creature — Vampire Noble — 3/4 — uncommon
Whenever one or more tokens you control enter, create a 1/1 black Vampire Rogue creature token with lifelink. This ability triggers only once each turn.
{1}{B}, Sacrifice another creature or artifact: Draw a card.

## Pegasus Refuge
{3}{W} — Enchantment — rare
{2}, Discard a card: Create a 1/1 white Pegasus creature token with flying.

## Phantom Whelp
{1}{U} — Creature — Illusion Dog — 2/2 — common
When this creature attacks or blocks, return it to its owner's hand at end of combat. (Return it only if it's on the battlefield.)

## Mind Meanderer
{3}{G}{U}{U} — Creature — Bird Fish Illusion — 4/4 — uncommon
Flying
This creature has vigilance as long as you control a Jace planeswalker.
When this creature enters, it fights up to one target creature an opponent controls. (Each deals damage equal to its power to the other.)

## Elvish Fury
{G} — Instant — common
Buyback {4} (You may pay an additional {4} as you cast this spell. If you do, put this card into your hand as it resolves.)
Target creature gets +2/+2 until end of turn.

## The Battle of Bywater
{1}{W}{W} — Sorcery — rare
Destroy all creatures with power 3 or greater. Then create a Food token for each creature you control. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Chaos Imps
{4}{R}{R} — Creature — Imp — 6/5 — rare
Flying
Unleash (You may have this creature enter with a +1/+1 counter on it. It can't block as long as it has a +1/+1 counter on it.)
This creature has trample as long as it has a +1/+1 counter on it.

## Toxic Scorpion
{1}{G} — Creature — Scorpion — 1/1 — common
Deathtouch
When this creature enters, another target creature you control gains deathtouch until end of turn.

## Protean Hulk
{5}{G}{G} — Creature — Beast — 6/6 — mythic
When this creature dies, search your library for any number of creature cards with total mana value 6 or less, put them onto the battlefield, then shuffle.

## Burnished Hart
{3} — Artifact Creature — Elk — 2/2 — uncommon
{3}, Sacrifice this creature: Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

## Essence Vortex
{1}{U}{B} — Instant — uncommon
Destroy target creature unless its controller pays life equal to its toughness. A creature destroyed this way can't be regenerated.

## Wolfhunter's Quiver
{1} — Artifact — Equipment — uncommon
Equipped creature has "{T}: This creature deals 1 damage to any target" and "{T}: This creature deals 3 damage to target Werewolf creature."
Equip {5}

## Molten Blast
{2}{R} — Instant — common
Choose one —
• Molten Blast deals 2 damage to target creature or planeswalker.
• Destroy target artifact.

## Willbender
{1}{U} — Creature — Human Wizard — 1/2 — uncommon
Morph {1}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, change the target of target spell or ability with a single target.

## Herald of the Dreadhorde
{3}{B} — Creature — Zombie Warrior — 3/2 — common
When this creature dies, amass Zombies 2. (Put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

## Call Forth the Tempest
{5}{R}{R}{R} — Sorcery — rare
Cascade, cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom of your library in a random order. Then do it again.)
Call Forth the Tempest deals damage to each creature your opponents control equal to the total mana value of other spells you've cast this turn.

## Crackling Triton
{2}{U} — Creature — Merfolk Wizard — 2/3 — common
{2}{R}, Sacrifice this creature: It deals 2 damage to any target.

## Centaur Safeguard
{2}{G/W} — Creature — Centaur Warrior — 3/1 — common
({G/W} can be paid with either {G} or {W}.)
When this creature dies, you may gain 3 life.

## Song of Blood
{1}{R} — Sorcery — common
Mill four cards. Whenever a creature attacks this turn, it gets +1/+0 until end of turn for each creature card put into your graveyard this way.

## Myr Reservoir
{3} — Artifact — rare
{T}: Add {C}{C}. Spend this mana only to cast Myr spells or activate abilities of Myr.
{3}, {T}: Return target Myr card from your graveyard to your hand.

## Sun Droplet
{2} — Artifact — uncommon
Whenever you're dealt damage, put that many charge counters on this artifact.
At the beginning of each upkeep, you may remove a charge counter from this artifact. If you do, you gain 1 life.

## Silverstrike
{3}{W} — Instant — uncommon
Destroy target attacking creature. You gain 3 life.

## Grim Giganotosaurus
{5}{B}{G} — Creature — Dinosaur — 10/10 — rare
{10}{B}{G}: Monstrosity 10. This ability costs {1} less to activate for each creature with power 4 or greater your opponents control. (If this creature isn't monstrous, put ten +1/+1 counters on it and it becomes monstrous.)
When this creature becomes monstrous, destroy all artifacts and creatures other than this creature.
