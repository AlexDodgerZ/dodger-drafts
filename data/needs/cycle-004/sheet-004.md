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

## Sage-Eye Avengers
{4}{U}{U} — Creature — Djinn Monk — 4/5 — rare
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever this creature attacks, you may return target creature to its owner's hand if its power is less than this creature's power.

## Yavimaya Elder
{1}{G}{G} — Creature — Human Druid — 2/1 — common
When this creature dies, you may search your library for up to two basic land cards, reveal them, put them into your hand, then shuffle.
{2}, Sacrifice this creature: Draw a card.

## Mizzix of the Izmagnus
{2}{U}{R} — Legendary Creature — Goblin Wizard — 2/2 — rare
Whenever you cast an instant or sorcery spell with mana value greater than the number of experience counters you have, you get an experience counter.
Instant and sorcery spells you cast cost {1} less to cast for each experience counter you have.

## Whip Silk
{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature has reach. (It can block creatures with flying.)
{G}: Return this Aura to its owner's hand.

## Selvala's Charge
{4}{G} — Sorcery — uncommon
Parley — Each player reveals the top card of their library. For each nonland card revealed this way, you create a 3/3 green Elephant creature token. Then each player draws a card.

## Sewer-veillance Cam
{U} — Artifact — common
Flash
When this artifact enters or leaves the battlefield, you may tap or untap target creature.
{3}{U}, Sacrifice this artifact: Draw two cards.

## Standardize
{U}{U} — Instant — rare
Choose a creature type other than Wall. Each creature becomes that type until end of turn.

## The Legend of Yangchen // Avatar Yangchen
{3}{W}{W} — Enchantment — Saga // Legendary Creature — Avatar — mythic
(As this Saga enters and after your draw step, add a lore counter.)
I — Starting with you, each player chooses up to one permanent with mana value 3 or greater from among permanents your opponents control. Exile those permanents.
II — You may have target opponent draw three cards. If you do, draw three cards.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Flying
Whenever you cast your second spell each turn, airbend up to one other target nonland permanent. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)

## Shadow Prophecy
{2}{B} — Instant — common
Domain — Look at the top X cards of your library, where X is the number of basic land types among lands you control. Put up to two of them into your hand and the rest into your graveyard. You lose 2 life.

## Nemesis of Reason
{3}{U}{B} — Creature — Leviathan Horror — 3/7 — rare
Whenever this creature attacks, defending player mills ten cards.

## Hedron Alignment
{2}{U} — Enchantment — rare
Hexproof
At the beginning of your upkeep, you may reveal your hand. If you do, you win the game if you own a card named Hedron Alignment in exile, in your hand, in your graveyard, and on the battlefield.
{1}{U}: Scry 1.

## Wax-Wane Witness
{3}{W} — Creature — Bat Cleric — 2/4 — common
Flying, vigilance
Whenever you gain or lose life during your turn, this creature gets +1/+0 until end of turn.

## Automated Artificer
{2} — Artifact Creature — Artificer — 1/3 — common
{T}: Add {C}. Spend this mana only to activate an ability or cast an artifact spell.

## Grounded
{1}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature loses flying.

## Soulfire Grand Master
{1}{W} — Creature — Human Monk — 2/2 — mythic
Lifelink
Instant and sorcery spells you control have lifelink.
{2}{U/R}{U/R}: The next time you cast an instant or sorcery spell from your hand this turn, put that card into your hand instead of into your graveyard as it resolves.

## Battlefield Scrounger
{3}{G}{G} — Creature — Centaur — 3/3 — common
Threshold — Put three cards from your graveyard on the bottom of your library: This creature gets +3/+3 until end of turn. Activate only once each turn and only if there are seven or more cards in your graveyard.

## Mirror-Style Master
{4}{R}{R} — Creature — Human Warrior — 3/3 — rare
Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
Whenever this creature attacks, for each attacking modified creature you control, create a tapped and attacking token that's a copy of that creature. Exile those tokens at end of combat. (Equipment, Auras you control, and counters are modifications.)

## Glimpse of Tomorrow
(no cost) — Sorcery — rare
Suspend 3—{R}{R}
Shuffle all permanents you own into your library, then reveal that many cards from the top of your library. Put all non-Aura permanent cards revealed this way onto the battlefield, then do the same for Aura cards, then put the rest on the bottom of your library in a random order.

## Whip Vine
{2}{G} — Creature — Plant Wall — 1/4 — common
Defender; reach (This creature can block creatures with flying.)
You may choose not to untap this creature during your untap step.
{T}: Tap target creature with flying blocked by this creature. That creature doesn't untap during its controller's untap step for as long as this creature remains tapped.

## Elder Mastery
{3}{U}{B}{R} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +3/+3 and has flying.
Whenever enchanted creature deals damage to a player, that player discards two cards.

## Cloudkin Seer
{2}{U} — Creature — Elemental Wizard — 2/1 — common
Flying
When this creature enters, draw a card.

## Prophet of the Scarab
{4}{U} — Creature — Zombie Wizard — 3/4 — rare
Vigilance
When this creature enters, draw cards equal to the number of Zombies you control or the number of Zombie cards in your graveyard, whichever is greater.

## Most Wanted
{2}{G} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature gets +2/+1.
When enchanted creature dies, create two Treasure tokens.

## Soldier of the Grey Host
{3}{W} — Creature — Spirit Soldier — 2/2 — common
Flash
Flying
When this creature enters, target creature gets +2/+0 until end of turn.

## Long River Lurker
{2}{U} — Creature — Frog Scout — 2/3 — uncommon
Ward {1}
Other Frogs you control have ward {1}.
When this creature enters, target creature you control can't be blocked this turn. Whenever that creature deals combat damage this turn, you may exile it. If you do, return it to the battlefield under its owner's control.

## Stratus Walk
{1}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, draw a card.
Enchanted creature has flying. (It can't be blocked except by creatures with flying or reach.)
Enchanted creature can block only creatures with flying.

## Slick Imitator
{1}{U} — Creature — Ooze — 1/3 — uncommon
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
Max speed — {1}, Sacrifice this creature: Copy target spell you control. You may choose new targets for the copy. (A copy of a permanent spell becomes a token.)

## Thurid, Mare of Destiny
{2}{W}{W} — Legendary Creature — Pegasus — 2/4 — mythic
Flying, lifelink
Whenever you cast a Pegasus, Unicorn, or Horse creature spell, copy it. (The copy becomes a token.)
Other Pegasi, Unicorns, and Horses you control get +1/+1.

## The Dawning Archaic
{10} — Legendary Creature — Avatar — 7/7 — mythic
This spell costs {1} less to cast for each instant and sorcery card in your graveyard.
Reach
Whenever The Dawning Archaic attacks, you may cast target instant or sorcery card from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

## Skitter Eel
{3}{U} — Creature — Fish Crab — 3/3 — common
{2}{U}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)

## Angrath, Minotaur Pirate
{4}{B}{R} — Legendary Planeswalker — Angrath — mythic
+2: Angrath deals 1 damage to target opponent or planeswalker and each creature that player or that planeswalker's controller controls.
−3: Return target Pirate card from your graveyard to the battlefield.
−11: Destroy all creatures target opponent controls. Angrath deals damage to that player equal to their total power.

## Protective Parents
{2}{W} — Creature — Human Peasant — 3/2 — common
When this creature dies, create a Young Hero Role token attached to up to one target creature you control. (If you control another Role on it, put that one into the graveyard. Enchanted creature has "Whenever this creature attacks, if its toughness is 3 or less, put a +1/+1 counter on it.")

## Ultima
{3}{W}{W} — Sorcery — rare
Destroy all artifacts and creatures. End the turn. (Exile all spells and abilities from the stack, including this card. The player whose turn it is discards down to their maximum hand size. Damage wears off, and "this turn" and "until end of turn" effects end.)

## Battle-Rage Blessing
{1}{B} — Instant — common
Target creature gains deathtouch and indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Feast of Worms
{3}{G}{G} — Sorcery — Arcane — uncommon
Destroy target land. If that land was legendary, its controller sacrifices another land of their choice.

## Convincing Mirage
{1}{U} — Enchantment — Aura — common
Enchant land
As this Aura enters, choose a basic land type.
Enchanted land is the chosen type.

## Growth-Chamber Guardian
{1}{G} — Creature — Elf Crab Warrior — 2/2 — rare
{2}{G}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)
Whenever one or more +1/+1 counters are put on this creature, you may search your library for a card named Growth-Chamber Guardian, reveal it, put it into your hand, then shuffle.

## Thornvault Forager
{1}{G} — Creature — Squirrel Ranger — 2/2 — rare
{T}: Add {G}.
{T}, Forage: Add two mana in any combination of colors. (To forage, exile three cards from your graveyard or sacrifice a Food.)
{3}{G}, {T}: Search your library for a Squirrel card, reveal it, put it into your hand, then shuffle.

## Immersturm Skullcairn
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {B}.
{1}{B}{R}{R}, {T}, Sacrifice this land: It deals 3 damage to target player. That player discards a card. Activate only as a sorcery.

## Hedron-Field Purists
{2}{W} — Creature — Human Cleric — 0/3 — rare
Level up {2}{W} ({2}{W}: Put a level counter on this. Level up only as a sorcery.)
LEVEL 1-4
1/4
If a source would deal damage to you or a creature you control, prevent 1 of that damage.
LEVEL 5+
2/5
If a source would deal damage to you or a creature you control, prevent 2 of that damage.

## Wolfbat
{2}{B} — Creature — Wolf Bat — 2/2 — uncommon
Flying
Whenever you draw your second card each turn, you may pay {B}. If you do, return this card from your graveyard to the battlefield with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)

## Spider-Man, Web-Spinner
{3}{R} — Legendary Creature — Spider Human Hero — 2/3 — mythic
Double strike (This creature deals both first-strike and regular combat damage.)
Haste (This creature can attack and {T} as soon as he comes under your control.)
Whenever Spider-Man attacks, target creature can't block this turn.

## Wormwood Dryad
{2}{G} — Creature — Dryad — 3/1 — common
{G}: This creature gains forestwalk until end of turn and deals 1 damage to you. (It can't be blocked as long as defending player controls a Forest.)
{B}: This creature gains swampwalk until end of turn and deals 1 damage to you. (It can't be blocked as long as defending player controls a Swamp.)

## Teeming Dragonstorm
{3}{W} — Enchantment — uncommon
When this enchantment enters, create two 2/2 white Soldier creature tokens.
When a Dragon you control enters, return this enchantment to its owner's hand.

## Rampaging War Mammoth
{5}{R}{R} — Creature — Elephant — 9/7 — rare
Trample
Cycling {X}{2}{R} ({X}{2}{R}, Discard this card: Draw a card.)
When you cycle this card, destroy up to X target artifacts.

## Ainok Bond-Kin
{1}{W} — Creature — Dog Soldier — 2/1 — common
Outlast {1}{W} ({1}{W}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
Each creature you control with a +1/+1 counter on it has first strike.

## Kazandu Nectarpot
{1}{G} — Creature — Insect — 1/3 — common
Landfall — Whenever a land you control enters, you gain 1 life.

## Oath of Gideon
{2}{W} — Legendary Enchantment — rare
When Oath of Gideon enters, create two 1/1 white Kor Ally creature tokens.
Each planeswalker you control enters with an additional loyalty counter on it.

## Emissary of Hope
{1}{W}{W} — Creature — Spirit — 2/1 — uncommon
Flying
Whenever this creature deals combat damage to a player, you gain 1 life for each artifact that player controls.

## Molten Birth
{1}{R}{R} — Sorcery — common
Create two 1/1 red Elemental creature tokens, then flip a coin. If you win the flip, return Molten Birth to its owner's hand.

## Molten Duplication
{1}{R} — Sorcery — mythic
Create a token that's a copy of target artifact or creature you control, except it's an artifact in addition to its other types. It gains haste until end of turn. Sacrifice it at the beginning of the next end step.

## Trustworthy Scout
{1}{W} — Creature — Human Scout — 2/2 — common
{1}{W}, Exile this card from your graveyard: Search your library for a card named Trustworthy Scout, reveal it, put it into your hand, then shuffle.

## Scrapwork Rager
{4} — Artifact Creature — Phyrexian Horror — 2/2 — common
When this creature enters, you draw a card and you lose 1 life.
Unearth {3}{B} ({3}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Realm-Scorcher Hellkite
{4}{R}{R} — Creature — Dragon — 4/6 — mythic
Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
Flying, haste
When this creature enters, if it was bargained, add four mana in any combination of colors.
{1}{R}: This creature deals 1 damage to any target.

## Whoosh!
{1}{U} — Instant — common
Kicker {1}{U} (You may pay an additional {1}{U} as you cast this spell.)
Return target nonland permanent to its owner's hand. If this spell was kicked, draw a card.

## Setessan Tactics
{1}{G} — Instant — rare
Strive — This spell costs {G} more to cast for each target beyond the first.
Until end of turn, any number of target creatures each get +1/+1 and gain "{T}: This creature fights another target creature."

## Casey Jones, Vigilante
{1}{R}{R} — Legendary Creature — Human Berserker — 4/3 — rare
When Casey Jones enters, draw three cards. At the beginning of your next upkeep, discard three cards at random.

## Bog Elemental
{3}{B}{B} — Creature — Elemental — 5/4 — rare
Protection from white
At the beginning of your upkeep, sacrifice this creature unless you sacrifice a land.

## Aethertide Whale
{4}{U}{U} — Creature — Whale — 6/4 — rare
Flying
When this creature enters, you get six {E} (energy counters).
Pay {E}{E}{E}{E}: Return this creature to its owner's hand.

## Locthwain Gargoyle
{1} — Artifact Creature — Gargoyle — 0/3 — common
{4}: This creature gets +2/+0 and gains flying until end of turn.

## Hakoda, Selfless Commander
{3}{W} — Legendary Creature — Human Warrior Ally — 3/5 — rare
Vigilance
You may look at the top card of your library any time.
You may cast Ally spells from the top of your library.
Sacrifice Hakoda: Creatures you control get +0/+5 and gain indestructible until end of turn.

## Markov Dreadknight
{3}{B}{B} — Creature — Vampire Knight — 3/3 — rare
Flying
{2}{B}, Discard a card: Put two +1/+1 counters on this creature.

## Vanishing Verse
{W}{B} — Instant — rare
Exile target monocolored permanent.

## Flames of the Raze-Boar
{5}{R} — Instant — uncommon
Flames of the Raze-Boar deals 4 damage to target creature an opponent controls. Then Flames of the Raze-Boar deals 2 damage to each other creature that player controls if you control a creature with power 4 or greater.

## Bloodhusk Ritualist
{2}{B} — Creature — Vampire Shaman — 2/2 — uncommon
Multikicker {B} (You may pay an additional {B} any number of times as you cast this spell.)
When this creature enters, target opponent discards a card for each time it was kicked.

## Adarkar Valkyrie
{4}{W}{W} — Snow Creature — Angel — 4/5 — rare
Flying, vigilance
{T}: When target creature other than this creature dies this turn, return that card to the battlefield under your control.

## Righteous Confluence
{3}{W}{W} — Sorcery — rare
Choose three. You may choose the same mode more than once.
• Create a 2/2 white Knight creature token with vigilance.
• Exile target enchantment.
• You gain 5 life.

## Caldaia Guardian
{3}{G} — Creature — Human Soldier — 4/3 — rare
Whenever this creature or another creature you control with mana value 4 or greater dies, create two 1/1 green and white Citizen creature tokens.
Blitz {2}{G} (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)

## Earth King's Lieutenant
{G}{W} — Creature — Human Soldier Ally — 1/1 — rare
Trample
When this creature enters, put a +1/+1 counter on each other Ally creature you control.
Whenever another Ally you control enters, put a +1/+1 counter on this creature.

## Fiend Binder
{3}{W} — Creature — Human Soldier — 3/2 — common
Whenever this creature attacks, tap target creature defending player controls.

## Mental Modulation
{1}{U} — Instant — common
This spell costs {1} less to cast during your turn.
Tap target artifact or creature.
Draw a card.

## Bitter Reunion
{1}{R} — Enchantment — common
When this enchantment enters, you may discard a card. If you do, draw two cards.
{1}, Sacrifice this enchantment: Creatures you control gain haste until end of turn.

## Offspring's Revenge
{2}{R}{W}{B} — Enchantment — rare
At the beginning of combat on your turn, exile target red, white, or black creature card from your graveyard. Create a token that's a copy of that card, except it's 1/1. It gains haste until your next turn.

## Storm Sculptor
{3}{U} — Creature — Merfolk Wizard — 3/2 — common
This creature can't be blocked.
When this creature enters, return a creature you control to its owner's hand.

## Electryte
{3}{R}{R} — Creature — Trilobite Beast — 3/3 — rare
Whenever this creature deals combat damage to defending player, it deals damage equal to its power to each blocking creature.

## Ranar the Ever-Watchful
{2}{W}{U} — Legendary Creature — Spirit Warrior — 2/3 — mythic
Flying, vigilance
The first card you foretell each turn costs {0} to foretell.
Whenever one or more cards are put into exile from your hand or a spell or ability you control exiles one or more permanents from the battlefield, create a 1/1 white Spirit creature token with flying.

## The Pride of Hull Clade
{10}{G} — Legendary Creature — Crocodile Elk Turtle — 2/15 — mythic
This spell costs {X} less to cast, where X is the total toughness of creatures you control.
Defender
{2}{U}{U}: Until end of turn, target creature you control gets +1/+0, gains "Whenever this creature deals combat damage to a player, draw cards equal to its toughness," and can attack as though it didn't have defender.

## Akuta, Born of Ash
{2}{B}{B} — Legendary Creature — Spirit — 3/2 — rare
Haste
At the beginning of your upkeep, if you have more cards in hand than each opponent, you may sacrifice a Swamp. If you do, return Akuta from your graveyard to the battlefield.

## Monologue Tax
{2}{W} — Enchantment — rare
Whenever an opponent casts their second spell each turn, you create a Treasure token.

## Sidequest: Hunt the Mark // Yiazmat, Ultimate Mark
{3}{B}{B} — Enchantment // Legendary Creature — Dragon — uncommon
When this enchantment enters, destroy up to one target creature.
At the beginning of your end step, if a creature died under an opponent's control this turn, create a Treasure token. Then if you control three or more Treasures, transform this enchantment. // {1}{B}, Sacrifice another creature or artifact: Yiazmat gains indestructible until end of turn. Tap it.

## Ruin Crab
{U} — Creature — Crab — 0/3 — uncommon
Landfall — Whenever a land you control enters, each opponent mills three cards. (To mill a card, a player puts the top card of their library into their graveyard.)

## Cathartic Adept
{U} — Creature — Human Wizard — 1/1 — common
{T}: Target player mills a card.

## Pemmin's Aura
{1}{U}{U} — Enchantment — Aura — uncommon
Enchant creature
{U}: Untap enchanted creature.
{U}: Enchanted creature gains flying until end of turn.
{U}: Enchanted creature gains shroud until end of turn. (It can't be the target of spells or abilities.)
{1}: Enchanted creature gets +1/-1 or -1/+1 until end of turn.

## Empty City Ruse
{W} — Sorcery — uncommon
Target opponent skips all combat phases of their next turn.

## Hum of the Radix
{2}{G}{G} — Enchantment — rare
Each artifact spell costs {1} more to cast for each artifact its controller controls.

## Lucky the Pizza Dog
{1}{G} — Legendary Creature — Dog — 2/2 — rare
Whenever you cast a Cat, Dog, or Hero spell, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
At the beginning of each end step, if you gained life this turn, put a +1/+1 counter on Lucky.

## Blood Beckoning
{B} — Sorcery — common
Kicker {3} (You may pay an additional {3} as you cast this spell.)
Return target creature card from your graveyard to your hand. If this spell was kicked, instead return two target creature cards from your graveyard to your hand.

## Hidetsugu's Second Rite
{3}{R} — Instant — uncommon
If target player has exactly 10 life, Hidetsugu's Second Rite deals 10 damage to that player.

## Hazoret's Undying Fury
{4}{R}{R} — Sorcery — rare
Shuffle your library, then exile the top four cards. You may cast any number of spells with mana value 5 or less from among them without paying their mana costs. Lands you control don't untap during your next untap step.

## Corpse Augur
{3}{B} — Creature — Zombie Wizard — 4/2 — uncommon
When this creature dies, you draw X cards and you lose X life, where X is the number of creature cards in target player's graveyard.

## Spiteful Prankster
{2}{R} — Creature — Devil — 3/2 — uncommon
During your turn, this creature has first strike.
Whenever another creature dies, this creature deals 1 damage to target player or planeswalker.

## Wurmcoil Larva
{3}{B}{B} — Artifact Creature — Phyrexian Wurm — 3/3 — uncommon
Deathtouch, lifelink
When this creature dies, create a 1/2 black Phyrexian Wurm artifact creature token with deathtouch and a 2/1 black Phyrexian Wurm artifact creature token with lifelink.

## Thran Lens
{2} — Artifact — rare
All permanents are colorless.

## Final Fortune
{R}{R} — Instant — rare
Take an extra turn after this one. At the beginning of that turn's end step, you lose the game.

## Ancient Lumberknot
{2}{B}{G} — Creature — Treefolk — 1/4 — uncommon
Each creature you control with toughness greater than its power assigns combat damage equal to its toughness rather than its power.

## Agonizing Remorse
{1}{B} — Sorcery — uncommon
Target opponent reveals their hand. You choose a nonland card from it or a card from their graveyard. Exile that card. You lose 1 life.

## Ark of Blight
{2} — Artifact — uncommon
{3}, {T}, Sacrifice this artifact: Destroy target land.

## Sin, Unending Cataclysm
{5}{G}{U} — Legendary Creature — Leviathan Avatar — 5/5 — rare
Flying, trample
As Sin enters, remove all counters from any number of artifacts, creatures, and enchantments. Sin enters with X +1/+1 counters on it, where X is twice the number of counters removed this way.
When Sin dies, put its counters on target creature you control, then shuffle this card into its owner's library.

## Leave No Trace
{1}{W} — Instant — common
Radiance — Destroy target enchantment and each other enchantment that shares a color with it.

## Fancy Footwork
{2}{W} — Instant — Lesson — uncommon
Untap one or two target creatures. They each get +2/+2 until end of turn.

## Experimental Lab // Staff Room
{3}{G} // {2}{G} — Enchantment — Room // Enchantment — Room — rare
When you unlock this door, manifest dread, then put two +1/+1 counters and a trample counter on that creature.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Whenever a creature you control deals combat damage to a player, turn that creature face up or put a +1/+1 counter on it.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Grothama, All-Devouring
{3}{G}{G} — Legendary Creature — Wurm — 10/8 — mythic
Other creatures have "Whenever this creature attacks, you may have it fight Grothama, All-Devouring."
When Grothama leaves the battlefield, each player draws cards equal to the amount of damage dealt to Grothama this turn by sources they controlled.

## Deepwood Tantiv
{4}{G} — Creature — Beast — 2/4 — uncommon
Whenever this creature becomes blocked, you gain 2 life.

## Sky Weaver
{1}{U} — Creature — Metathran Wizard — 2/1 — uncommon
{2}: Target white or black creature gains flying until end of turn. (It can't be blocked except by creatures with flying or reach.)

## Careless Celebrant
{1}{R} — Creature — Satyr Shaman — 2/1 — uncommon
When this creature dies, it deals 2 damage to target creature or planeswalker an opponent controls.

## Battle Hymn
{1}{R} — Instant — common
Add {R} for each creature you control.

## Ogre Geargrabber
{4}{R}{R} — Creature — Ogre Warrior — 4/4 — uncommon
Whenever this creature attacks, gain control of target Equipment an opponent controls until end of turn. Attach it to this creature. When you lose control of that Equipment, unattach it.

## Hobblefiend
{1}{R} — Creature — Devil — 2/1 — common
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
{1}, Sacrifice another creature: Put a +1/+1 counter on this creature.

## Vessel of Volatility
{1}{R} — Enchantment — common
{1}{R}, Sacrifice this enchantment: Add {R}{R}{R}{R}.

## Drach'Nyen
{4}{B}{R} — Legendary Artifact — Equipment — rare
Echo of the First Murder — When Drach'Nyen enters, exile up to one target creature.
Daemon Sword — Equipped creature has menace and gets +X/+0, where X is the exiled card's power.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Silklash Spider
{3}{G}{G} — Creature — Spider — 2/7 — rare
Reach
{X}{G}{G}: This creature deals X damage to each creature with flying.

## Melancholy
{2}{B} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.
At the beginning of your upkeep, sacrifice this Aura unless you pay {B}.

## Stitched Assistant
{2}{U} — Creature — Zombie — 3/2 — common
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, scry 1, then draw a card. (To scry 1, look at the top card of your library, then you may put that card on the bottom.)

## Renegade Reaper
{2}{B} — Creature — Angel Berserker — 2/3 — uncommon
Flying
When this creature enters, mill four cards. If at least one Angel card is milled this way, you gain 4 life. (To mill a card, put the top card of your library into your graveyard.)

## Night Dealings
{2}{B}{B} — Enchantment — rare
Whenever a source you control deals damage to another player, put that many theft counters on this enchantment.
{2}{B}{B}, Remove X theft counters from this enchantment: Search your library for a nonland card with mana value X, reveal it, put it into your hand, then shuffle.

## Watcher of the Spheres
{W}{U} — Creature — Bird Wizard — 2/2 — uncommon
Flying
Creature spells with flying you cast cost {1} less to cast.
Whenever another creature you control with flying enters, this creature gets +1/+1 until end of turn.

## Abzan Devotee
{1}{B} — Creature — Dog Cleric — 2/1 — common
{1}: Add {W}, {B}, or {G}. Activate only once each turn.
{2}{B}: Return this card from your graveyard to your hand.

## Ondu War Cleric
{1}{W} — Creature — Human Cleric Ally — 2/2 — common
Cohort — {T}, Tap an untapped Ally you control: You gain 2 life.

## Zoologist
{3}{G} — Creature — Human Druid — 1/2 — rare
{3}{G}, {T}: Reveal the top card of your library. If it's a creature card, put it onto the battlefield. Otherwise, put it into your graveyard.

## Kingfisher
{3}{U} — Creature — Bird — 2/2 — common
Flying
When this creature dies, draw a card.

## Kujar Seedsculptor
{1}{G} — Creature — Elf Druid — 1/2 — common
When this creature enters, put a +1/+1 counter on target creature you control.

## Flint Golem
{4} — Artifact Creature — Golem — 2/3 — uncommon
Whenever this creature becomes blocked, defending player mills three cards.

## Hellkite Whelp
{4}{R} — Creature — Dragon — 3/3 — uncommon
Flying
Whenever this creature attacks, it deals 1 damage to target creature defending player controls.

## Viridian Revel
{1}{G}{G} — Enchantment — uncommon
Whenever an artifact is put into an opponent's graveyard from the battlefield, you may draw a card.

## Akoum Stonewaker
{1}{R} — Creature — Human Shaman — 2/1 — uncommon
Landfall — Whenever a land you control enters, you may pay {2}{R}. If you do, create a 3/1 red Elemental creature token with trample and haste. Exile that token at the beginning of the next end step.

## Red Sun's Zenith
{X}{R} — Sorcery — rare
Red Sun's Zenith deals X damage to any target. If a creature dealt damage this way would die this turn, exile it instead. Shuffle Red Sun's Zenith into its owner's library.

## Burrowing
{R} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has mountainwalk. (It can't be blocked as long as defending player controls a Mountain.)

## Trestle Troll
{1}{B}{G} — Creature — Troll — 1/4 — common
Defender
Reach (This creature can block creatures with flying.)
{1}{B}{G}: Regenerate this creature.

## Too Evil to Stay Dead
{2}{B} — Sorcery — uncommon
Teamwork 4 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 4 or more.)
Choose target creature card in your graveyard with mana value 4 or less. If this spell was cast using teamwork, instead choose target creature card in your graveyard. Return the chosen card to the battlefield.

## Beetle-Headed Merchants
{4}{B} — Creature — Human Citizen — 5/4 — common
Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, draw a card and put a +1/+1 counter on this creature.

## Involuntary Employment
{3}{R} — Sorcery — common
Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Leyline of Combustion
{2}{R}{R} — Enchantment — rare
If this card is in your opening hand, you may begin the game with it on the battlefield.
Whenever you and/or at least one permanent you control becomes the target of a spell or ability an opponent controls, this enchantment deals 2 damage to that player.

## Empty the Pits
{X}{X}{B}{B}{B}{B} — Instant — mythic
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Create X tapped 2/2 black Zombie creature tokens.

## Torrential Gearhulk
{4}{U}{U} — Artifact Creature — Construct — 5/6 — rare
Flash
When this creature enters, you may cast target instant card from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

## Hotfoot Gnome
{2}{R} — Artifact Creature — Gnome — 3/1 — common
Haste
{T}: Another target creature gains haste until end of turn.

## Kami of Jealous Thirst
{2}{B} — Creature — Spirit — 1/3 — common
Deathtouch
{4}{B}: Each opponent loses 2 life and you gain 2 life. This ability costs {4}{B} less to activate if you've drawn three or more cards this turn. Activate only once each turn.

## Cabal Conditioning
{6}{B} — Sorcery — rare
Any number of target players each discard a number of cards equal to the greatest mana value among permanents you control.

## Wall of Dust
{2}{R} — Creature — Wall — 1/4 — uncommon
Defender (This creature can't attack.)
Whenever this creature blocks a creature, that creature can't attack during its controller's next turn.

## Lay Bare
{2}{U}{U} — Instant — common
Counter target spell. Look at its controller's hand.

## Fire Nation Turret
{2}{R} — Artifact — rare
At the beginning of combat on your turn, up to one target creature gets +2/+0 and gains firebending 2 until end of turn.
{R}: Put a charge counter on this artifact.
Remove fifty charge counters from this artifact: It deals 50 damage to any target.

## Calmwater Mentor
{2}{W}{W} — Creature — Seal Monk — 3/2 — mythic
When this creature enters, you may search your library for up to two creature cards with power 2 or less, reveal them, put them into your hand, then shuffle.

## Rebuff the Wicked
{W} — Instant — uncommon
Counter target spell that targets a permanent you control.

## Mirror Wall
{3}{U} — Creature — Wall — 3/4 — common
Defender (This creature can't attack.)
{W}: This creature can attack this turn as though it didn't have defender.

## Racers' Ring
(no cost) — Land — common
This land enters tapped.
{T}: Add {R} or {G}.
{2}{R}{G}, {T}, Sacrifice this land: Draw a card.

## Battletide Alchemist
{3}{W}{W} — Creature — Kithkin Cleric — 3/4 — rare
If a source would deal damage to a player, you may prevent X of that damage, where X is the number of Clerics you control.

## Whitewater Naiads
{3}{U}{U} — Enchantment Creature — Nymph — 4/4 — uncommon
Constellation — Whenever this creature or another enchantment you control enters, target creature can't be blocked this turn.

## Gigantoplasm
{3}{U} — Creature — Shapeshifter — 0/0 — rare
You may have this creature enter as a copy of any creature on the battlefield, except it has "{X}: This creature has base power and toughness X/X."

## Danitha, Sword of Hope
{2}{W} — Legendary Creature — Human Knight — 2/2 — uncommon
First strike
Whenever you cast an Equipment spell or a spell that targets a creature you control, draw a card. This ability triggers only once each turn.

## Hope of Ghirapur
{1} — Legendary Artifact Creature — Thopter — 1/1 — rare
Flying
Sacrifice Hope of Ghirapur: Until your next turn, target player who was dealt combat damage by Hope of Ghirapur this turn can't cast noncreature spells.

## Wild Wasteland
{2}{R} — Enchantment — rare
Skip your draw step.
At the beginning of your upkeep, exile the top two cards of your library. You may play those cards this turn.

## Ojutai's Summons
{3}{U}{U} — Sorcery — common
Create a 2/2 blue Djinn Monk creature token with flying.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Rampaging Classmate
{2}{R} — Creature — Lizard Berserker — 3/2 — common
Whenever this creature attacks, it gets +1/+0 until end of turn for each other attacking creature.

## Human Torch, Johnny Storm
{2}{R} — Legendary Creature — Human Hero — 2/2 — uncommon
Flying
Whenever you draw a card, if you control another Hero, Human Torch deals 1 damage to target opponent.
Power-up — {6}{R}: Put three +1/+1 counters on Human Torch. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

## Minister of Pain
{2}{B} — Creature — Human Shaman — 2/3 — uncommon
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, creatures your opponents control get -1/-1 until end of turn.

## Welding Jar
{0} — Artifact — uncommon
Sacrifice this artifact: Regenerate target artifact.

## Bloodrage Brawler
{1}{R} — Creature — Minotaur Warrior — 4/3 — uncommon
When this creature enters, discard a card.

## Deluge Virtuoso
{2}{U} — Creature — Human Wizard — 2/2 — common
When this creature enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Opus — Whenever you cast an instant or sorcery spell, this creature gets +1/+1 until end of turn. If five or more mana was spent to cast that spell, this creature gets +2/+2 until end of turn instead.

## Crux of Fate
{3}{B}{B} — Sorcery — rare
Choose one —
• Destroy all Dragon creatures.
• Destroy all non-Dragon creatures.

## Revered Dead
{1}{W} — Creature — Spirit Soldier — 1/1 — common
{W}: Regenerate this creature.

## Snow Day
{4}{U}{U} — Instant — uncommon
Tap up to two target creatures. Those creatures don't untap during their controller's next untap step.
Draw two cards, then discard a card.

## Parasitic Implant
{3}{B} — Enchantment — Aura — common
Enchant creature
At the beginning of your upkeep, enchanted creature's controller sacrifices it and you create a 1/1 colorless Phyrexian Myr artifact creature token.

## Faerie Squadron
{U} — Creature — Faerie — 1/1 — common
Kicker {3}{U} (You may pay an additional {3}{U} as you cast this spell.)
If this creature was kicked, it enters with two +1/+1 counters on it and with flying.

## River Herald Scout
{1}{U} — Creature — Merfolk Scout — 1/2 — common
When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Vintara Elephant
{4}{G} — Creature — Elephant — 4/3 — common
Trample
{3}: This creature loses trample until end of turn. Any player may activate this ability.

## Ox Drover
{3}{W} — Creature — Human Peasant — 4/4 — rare
Vigilance
This creature can't be blocked by Oxen.
Whenever this creature enters or attacks, target opponent creates a 2/4 white Ox creature token and you draw a card.

## Gravebane Zombie
{3}{B} — Creature — Zombie — 3/2 — uncommon
If this creature would die, put it on top of its owner's library instead.

## Steal Artifact
{2}{U}{U} — Enchantment — Aura — uncommon
Enchant artifact
You control enchanted artifact.

## Devotee of Strength
{2}{G} — Creature — Snake Wizard — 3/2 — uncommon
{4}{G}: Target creature gets +2/+2 until end of turn.

## Bargain
{2}{W} — Sorcery — uncommon
Target opponent draws a card.
You gain 7 life.

## Kambal, Consul of Allocation
{1}{W}{B} — Legendary Creature — Human Advisor — 2/3 — rare
Whenever an opponent casts a noncreature spell, that player loses 2 life and you gain 2 life.

## Agony Warp
{U}{B} — Instant — common
Target creature gets -3/-0 until end of turn.
Target creature gets -0/-3 until end of turn.

## Pyrokinesis
{4}{R}{R} — Instant — rare
You may exile a red card from your hand rather than pay this spell's mana cost.
Pyrokinesis deals 4 damage divided as you choose among any number of target creatures.

## Reverberate
{R}{R} — Instant — rare
Copy target instant or sorcery spell. You may choose new targets for the copy.

## Swarm of Rats
{1}{B} — Creature — Rat — */1 — uncommon
Swarm of Rats's power is equal to the number of Rats you control.

## Oasis Ritualist
{3}{G} — Creature — Snake Druid — 2/4 — common
{T}: Add one mana of any color.
{T}, Exert this creature: Add two mana of any one color. (An exerted creature won't untap during your next untap step.)

## Spiritualize
{2}{W} — Instant — uncommon
Until end of turn, whenever target creature deals damage, you gain that much life.
Draw a card.

## Arcane Spyglass
{4} — Artifact — common
{2}, {T}, Sacrifice a land: Draw a card and put a charge counter on this artifact.
Remove three charge counters from this artifact: Draw a card.

## You're Ambushed on the Road
{W} — Instant — common
Choose one —
• Make a Retreat — Return target creature you control to its owner's hand.
• Stand and Fight — Target creature gets +1/+3 until end of turn.

## Sunbeam Spellbomb
{1} — Artifact — common
{W}, Sacrifice this artifact: You gain 5 life.
{1}, Sacrifice this artifact: Draw a card.

## Bortuk Bonerattle
{4}{B}{G} — Legendary Creature — Troll Shaman — 4/4 — uncommon
Domain — When Bortuk Bonerattle enters, if you cast it, choose target creature card in your graveyard. Return that card to the battlefield if its mana value is less than or equal to the number of basic land types among lands you control. Otherwise, put it into your hand.

## Kura, the Boundless Sky
{3}{G}{G} — Legendary Creature — Dragon Spirit — 4/4 — mythic
Flying, deathtouch
When Kura dies, choose one —
• Search your library for up to three land cards, reveal them, put them into your hand, then shuffle.
• Create an X/X green Spirit creature token, where X is the number of lands you control.

## North Pole Gates
(no cost) — Land — common
This land enters tapped.
{T}: Add {W} or {U}.
{4}, {T}, Sacrifice this land: Draw a card.

## The Rack
{1} — Artifact — special
As this artifact enters, choose an opponent.
At the beginning of the chosen player's upkeep, this artifact deals X damage to that player, where X is 3 minus the number of cards in their hand.

## Slick Sequence
{U}{R} — Instant — uncommon
Slick Sequence deals 2 damage to any target. If you've cast another spell this turn, draw a card.

## Dueling Grounds
{1}{G}{W} — Enchantment — rare
No more than one creature can attack each combat.
No more than one creature can block each combat.

## Gale Swooper
{3}{W} — Creature — Griffin — 3/2 — common
Flying
When this creature enters, target creature gains flying until end of turn.

## Terra, Magical Adept // Esper Terra
{1}{R}{G} — Legendary Creature — Human Wizard Warrior // Legendary Enchantment Creature — Saga Wizard — 4/2 — mythic
When Terra enters, mill five cards. Put up to one enchantment card milled this way into your hand.
Trance — {4}{R}{G}, {T}: Exile Terra, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery. // (As this Saga enters and after your draw step, add a lore counter.)
I, II, III — Create a token that's a copy of target nonlegendary enchantment you control. It gains haste. If it's a Saga, put up to three lore counters on it. Sacrifice it at the beginning of your next end step.
IV — Add {W}{W}, {U}{U}, {B}{B}, {R}{R}, and {G}{G}. Exile Esper Terra, then return it to the battlefield (front face up).
Flying

## Crypt Lurker
{3}{B} — Creature — Horror — 3/4 — common
When this creature enters, you may sacrifice a creature or discard a creature card. If you do, draw a card.

## Bile Blight
{B}{B} — Instant — uncommon
Target creature and all other creatures with the same name as that creature get -3/-3 until end of turn.

## Bakersbane Duo
{1}{G} — Creature — Squirrel Raccoon — 2/2 — common
When this creature enters, create a Food token.
Whenever you expend 4, this creature gets +1/+1 until end of turn. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)

## Pedantic Learning
{U}{U} — Enchantment — rare
Whenever a land card is put into your graveyard from your library, you may pay {1}. If you do, draw a card.

## Nissa, Ascended Animist
{3}{G}{G}{G/P}{G/P} — Legendary Planeswalker — Nissa — mythic
Compleated ({G/P} can be paid with {G} or 2 life. For each {G/P} paid with life, this planeswalker enters with two fewer loyalty counters.)
+1: Create an X/X green Phyrexian Horror creature token, where X is Nissa's loyalty.
−1: Destroy target artifact or enchantment.
−7: Until end of turn, creatures you control get +1/+1 for each Forest you control and gain trample.

## Alms
{W} — Enchantment — common
{1}, Exile the top card of your graveyard: Prevent the next 1 damage that would be dealt to target creature this turn.

## Evangel of Heliod
{4}{W}{W} — Creature — Human Cleric — 1/3 — uncommon
When this creature enters, create a number of 1/1 white Soldier creature tokens equal to your devotion to white. (Each {W} in the mana costs of permanents you control counts toward your devotion to white.)

## Ajani, the Greathearted
{2}{G}{W} — Legendary Planeswalker — Ajani — rare
Creatures you control have vigilance.
+1: You gain 3 life.
−2: Put a +1/+1 counter on each creature you control and a loyalty counter on each other planeswalker you control.

## Evie Frye
{1}{U} — Legendary Creature — Human Assassin — 2/1 — rare
Partner with Jacob Frye (When this creature enters, target player may put Jacob into their hand from their library, then shuffle.)
{1}, {T}: Draw a card, then discard a card. When you discard a creature card this way, target creature you control can't be blocked this turn.

## Bloodfire Kavu
{2}{R}{R} — Creature — Kavu — 2/2 — uncommon
{R}, Sacrifice this creature: It deals 2 damage to each creature.

## Kindle the Inner Flame
{3}{R} — Kindred Sorcery — Elemental — uncommon
Create a token that's a copy of target creature you control, except it has haste and "At the beginning of the end step, sacrifice this token."
Flashback—{1}{R}, Behold three Elementals. (You may cast this card from your graveyard for its flashback cost. Then exile it. To behold an Elemental, choose an Elemental you control or reveal an Elemental card from your hand.)

## Wall of Mulch
{1}{G} — Creature — Wall — 0/4 — uncommon
Defender (This creature can't attack.)
{G}, Sacrifice a Wall: Draw a card.

## Plow Through Reito
{1}{W} — Instant — Arcane — common
Sweep — Return any number of Plains you control to their owner's hand. Target creature gets +1/+1 until end of turn for each Plains returned this way.

## Chandra's Flame Wave
{3}{R}{R} — Sorcery — rare
Chandra's Flame Wave deals 2 damage to target player and each creature that player controls. Search your library and/or graveyard for a card named Chandra, Flame's Fury, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Corrupting Licid
{2}{B} — Creature — Licid — 2/2 — uncommon
{B}, {T}: This creature loses this ability and becomes an Aura enchantment with enchant creature. Attach it to target creature. You may pay {B} to end this effect.
Enchanted creature has fear. (It can't be blocked except by artifact creatures and/or black creatures.)

## Rienne, Angel of Rebirth
{2}{R}{G}{W} — Legendary Creature — Angel — 5/4 — mythic
Flying
Other multicolored creatures you control get +1/+0.
Whenever another multicolored creature you control dies, return it to its owner's hand at the beginning of the next end step.

## Piston-Fist Cyclops
{1}{U/R}{U/R} — Creature — Cyclops — 4/3 — common
Defender
As long as you've cast an instant or sorcery spell this turn, this creature can attack as though it didn't have defender.

## Vitu-Ghazi Guildmage
{G}{W} — Creature — Dryad Shaman — 2/2 — uncommon
{4}{G}{W}: Create a 3/3 green Centaur creature token.
{2}{G}{W}: Populate. (Create a token that's a copy of a creature token you control.)

## Hexavus
{6} — Artifact Creature — Construct — 0/0 — rare
Flying
This creature enters with six +1/+1 counters on it.
{1}, Remove a +1/+1 counter from this creature: Put a flying counter on another target creature.
{1}, Remove a counter from another creature you control: Put a +1/+1 counter on this creature.

## Elvish Aberration
{5}{G} — Creature — Elf Mutant — 4/5 — common
{T}: Add {G}{G}{G}.
Forestcycling {2} ({2}, Discard this card: Search your library for a Forest card, reveal it, put it into your hand, then shuffle.)

## Nothic
{4}{B} — Creature — Horror — 4/3 — uncommon
Weird Insight — When this creature dies, roll a d20.
1—9 | You draw a card and you lose 1 life.
10—19 | You draw two cards and you lose 2 life.
20 | You draw seven cards and you lose 7 life.

## Crashing Footfalls
(no cost) — Sorcery — rare
Suspend 4—{G} (Rather than cast this card from your hand, pay {G} and exile it with four time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)
Create two 4/4 green Rhino creature tokens with trample.

## Whiptongue Hydra
{5}{G} — Creature — Lizard Hydra — 4/4 — rare
Reach
When this creature enters, destroy all creatures with flying. Put a +1/+1 counter on this creature for each creature destroyed this way.

## Djinn of Infinite Deceits
{4}{U}{U} — Creature — Djinn — 2/7 — rare
Flying
{T}: Exchange control of two target nonlegendary creatures. You can't activate this ability during combat.

## Moonshaker Cavalry
{5}{W}{W}{W} — Creature — Spirit Knight — 6/6 — mythic
Flying
When this creature enters, creatures you control gain flying and get +X/+X until end of turn, where X is the number of creatures you control.

## Arcane Laboratory
{2}{U} — Enchantment — uncommon
Each player can't cast more than one spell each turn.

## Umara Mystic
{1}{U}{R} — Creature — Merfolk Wizard — 1/3 — uncommon
Flying
Whenever you cast an instant, sorcery, or Wizard spell, this creature gets +2/+0 until end of turn.

## Guardian of Faith
{1}{W}{W} — Creature — Spirit Knight — 3/2 — rare
Flash
Vigilance
When this creature enters, any number of other target creatures you control phase out. (Treat them and anything attached to them as though they don't exist until their controller's next turn.)

## Soulsurge Elemental
{3}{R} — Creature — Elemental — */1 — uncommon
First strike
Soulsurge Elemental's power is equal to the number of creatures you control.

## Ichthyomorphosis
{2}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature loses all abilities and is a blue Fish with base power and toughness 0/1.

## Field of the Dead
(no cost) — Land — rare
This land enters tapped.
{T}: Add {C}.
Whenever this land or another land you control enters, if you control seven or more lands with different names, create a 2/2 black Zombie creature token.

## Swarm Shambler
{G} — Creature — Fungus Beast — 0/0 — rare
This creature enters with a +1/+1 counter on it.
Whenever a creature you control with a +1/+1 counter on it becomes the target of a spell an opponent controls, create a 1/1 green Insect creature token.
{1}, {T}: Put a +1/+1 counter on this creature.

## Haystack
{1}{W} — Artifact — uncommon
{2}, {T}: Target creature you control phases out. (Treat it and anything attached to it as though they don't exist until your next turn.)

## Null Champion
{1}{B} — Creature — Zombie Warrior — 1/1 — common
Level up {3} ({3}: Put a level counter on this. Level up only as a sorcery.)
LEVEL 1-3
4/2
LEVEL 4+
7/3
{B}: Regenerate this creature.

## Wandering Mind
{1}{U}{R} — Creature — Horror — 2/1 — uncommon
Flying
When this creature enters, look at the top six cards of your library. You may reveal a noncreature, nonland card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Enslaved Scout
{2}{R} — Creature — Goblin Scout — 2/2 — common
{2}: This creature gains mountainwalk until end of turn. (It can't be blocked as long as defending player controls a Mountain.)

## Waterbender's Restoration
{U}{U} — Instant — Lesson — rare
As an additional cost to cast this spell, waterbend {X}. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)
Exile X target creatures you control. Return those cards to the battlefield under their owner's control at the beginning of the next end step.

## Nested Ghoul
{3}{B}{B} — Creature — Phyrexian Zombie Warrior — 4/2 — uncommon
Whenever a source deals damage to this creature, create a 2/2 black Phyrexian Zombie creature token.

## Vampire Hexmage
{B}{B} — Creature — Vampire Shaman — 2/1 — uncommon
First strike
Sacrifice this creature: Remove all counters from target permanent.

## Maja, Bretagard Protector
{2}{G}{W}{W} — Legendary Creature — Human Warrior — 2/3 — uncommon
Other creatures you control get +1/+1.
Landfall — Whenever a land you control enters, create a 1/1 white Human Warrior creature token.

## Verdant Crescendo
{3}{G} — Sorcery — rare
Search your library for a basic land card and put it onto the battlefield tapped. Search your library and graveyard for a card named Nissa, Nature's Artisan, reveal it, put it into your hand, then shuffle.

## Telepathy
{U} — Enchantment — uncommon
Your opponents play with their hands revealed.

## Runic Shot
{W} — Sorcery — uncommon
Kicker {U} (You may pay an additional {U} as you cast this spell.)
Destroy target tapped creature. If this spell was kicked, scry 2.

## Conductor of Cacophony
{3}{B} — Creature — Demon — 2/1 — uncommon
This creature enters with two +1/+1 counters on it.
{B}, Remove a +1/+1 counter from this creature: It deals 1 damage to each other creature and each player.

## Sedris, the Traitor King
{3}{U}{B}{R} — Legendary Creature — Zombie Warrior — 5/5 — mythic
Each creature card in your graveyard has unearth {2}{B}. ({2}{B}: Return the card to the battlefield. The creature gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Nefashu
{4}{B}{B} — Creature — Zombie Mutant — 5/3 — rare
Whenever this creature attacks, up to five target creatures each get -1/-1 until end of turn.

## Pus Kami
{5}{B}{B} — Creature — Spirit — 3/3 — uncommon
{B}, Sacrifice this creature: Destroy target nonblack creature.
Soulshift 6 (When this creature dies, you may return target Spirit card with mana value 6 or less from your graveyard to your hand.)

## Caller of the Untamed
{3}{G} — Creature — Elf Shaman — 2/4 — rare
Before you shuffle your deck to start the game, you may reveal this card from your deck and exile a creature card you drafted that isn't in your deck.
{X}, {T}: Create a token that's a copy of a card you exiled with cards named Caller of the Untamed. X is the mana value of that card.

## Mana Seism
{1}{R} — Sorcery — uncommon
Sacrifice any number of lands, then add that much {C}.

## Renewing Touch
{G} — Sorcery — uncommon
Shuffle any number of target creature cards from your graveyard into your library.

## Emerald Dragon // Dissonant Wave
{4}{G}{G} // {2}{G} — Creature — Dragon // Instant — Adventure — 4/4 — uncommon
Flying, trample // Counter target activated or triggered ability from a noncreature source. (Then exile this card. You may cast the creature later from exile.)

## Carrier Thrall
{1}{B} — Creature — Vampire — 2/1 — common
When this creature dies, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."

## Rakdos, the Showstopper
{4}{B}{R} — Legendary Creature — Demon — 6/6 — mythic
Flying, trample
When Rakdos enters, flip a coin for each creature that isn't a Demon, Devil, or Imp. Destroy each creature whose coin comes up tails.

## Flotsam // Jetsam
{1}{G/U} // {4}{U/B}{U/B} — Instant // Sorcery — uncommon
Mill three cards. Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.") // Each opponent mills three cards, then you may cast a spell from each opponent's graveyard without paying its mana cost. If a spell cast this way would be put into a graveyard, exile it instead.

## Sundering Stroke
{6}{R} — Sorcery — rare
Sundering Stroke deals 7 damage divided as you choose among one, two, or three targets. If at least seven red mana was spent to cast this spell, instead Sundering Stroke deals 7 damage to each of those permanents and/or players.

## Scorching Spear
{R} — Sorcery — common
Scorching Spear deals 1 damage to any target.

## Preemptive Strike
{1}{U} — Instant — common
Counter target creature spell.

## Jeskai Infiltrator
{2}{U} — Creature — Human Monk — 2/3 — rare
This creature can't be blocked as long as you control no other creatures.
When this creature deals combat damage to a player, exile it and the top card of your library in a face-down pile, shuffle that pile, then manifest those cards. (To manifest a card, put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

## Purestrain Genestealer
{2}{G} — Creature — Tyranid — 1/1 — uncommon
This creature enters with two +1/+1 counters on it.
Vanguard Species — Whenever this creature attacks, you may remove a +1/+1 counter from it. If you do, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Rageform
{2}{R}{R} — Enchantment — uncommon
When this enchantment enters, it becomes an Aura with enchant creature. Manifest the top card of your library and attach this enchantment to it. (To manifest a card, put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)
Enchanted creature has double strike. (It deals both first-strike and regular combat damage.)

## Opal Gargoyle
{1}{W} — Enchantment — common
When an opponent casts a creature spell, if this permanent is an enchantment, it becomes a 2/2 Gargoyle creature with flying.

## Krovikan Elementalist
{B}{B} — Creature — Human Wizard — 1/1 — uncommon
{2}{R}: Target creature gets +1/+0 until end of turn.
{U}{U}: Target creature you control gains flying until end of turn. Sacrifice it at the beginning of the next end step.

## Betrayer's Bargain
{1}{R} — Instant — uncommon
As an additional cost to cast this spell, sacrifice a creature or enchantment or pay {2}.
Betrayer's Bargain deals 5 damage to target creature. If that creature would die this turn, exile it instead.

## Tal Shiar Operative
{1}{B} — Creature — Romulan Officer Spy — 2/2 — common
Whenever this creature attacks, choose one —
• Target creature you control gains deathtouch until end of turn.
• Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Merchant of Secrets
{2}{U} — Creature — Human Wizard — 1/1 — common
When this creature enters, draw a card.

## Captivating Cave
(no cost) — Land — Cave — common
{T}: Add {C}.
{1}, {T}: Add one mana of any color.
{4}, {T}, Sacrifice this land: Put two +1/+1 counters on target creature. Activate only as a sorcery.

## Sidisi, Undead Vizier
{3}{B}{B} — Legendary Creature — Zombie Snake — 4/6 — rare
Deathtouch
Exploit (When this creature enters, you may sacrifice a creature.)
When Sidisi exploits a creature, you may search your library for a card, put it into your hand, then shuffle.

## Talas Lookout
{2}{U}{U} — Creature — Human Pirate — 3/2 — common
Flying
When this creature dies, look at the top two cards of your library. Put one of them into your hand and the other into your graveyard.

## Pheres-Band Tromper
{3}{G} — Creature — Centaur Warrior — 3/3 — common
Inspired — Whenever this creature becomes untapped, put a +1/+1 counter on it.

## Obelisk Spider
{1}{B}{G} — Creature — Spider — 1/4 — uncommon
Reach
Whenever this creature deals combat damage to a creature, put a -1/-1 counter on that creature.
Whenever you put one or more -1/-1 counters on a creature, each opponent loses 1 life and you gain 1 life.

## Bull Aurochs
{1}{G} — Creature — Aurochs — 2/1 — common
Trample
Whenever this creature attacks, it gets +1/+0 until end of turn for each other attacking Aurochs.

## The Royal Scions
{1}{U}{R} — Legendary Planeswalker — Will Rowan — mythic
+1: Draw a card, then discard a card.
+1: Target creature gets +2/+0 and gains first strike and trample until end of turn.
−8: Draw four cards. When you do, The Royal Scions deals damage to any target equal to the number of cards in your hand.

## War Barge
{4} — Artifact — special
{3}: Target creature gains islandwalk until end of turn. When this artifact leaves the battlefield this turn, destroy that creature. A creature destroyed this way can't be regenerated. (A creature with islandwalk can't be blocked as long as defending player controls an Island.)

## Wooden Stake
{2} — Artifact — Equipment — common
Equipped creature gets +1/+0.
Whenever equipped creature blocks or becomes blocked by a Vampire, destroy that creature. It can't be regenerated.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Silumgar's Command
{3}{U}{B} — Instant — rare
Choose two —
• Counter target noncreature spell.
• Return target permanent to its owner's hand.
• Target creature gets -3/-3 until end of turn.
• Destroy target planeswalker.

## Massacre Girl, Most Wanted
{4}{B} — Legendary Creature — Human Assassin — 4/4 — uncommon
Whenever another creature or planeswalker you control dies, Massacre Girl deals 1 damage to target opponent and you gain 1 life.
Whenever an opponent is dealt noncombat damage, put a +1/+1 counter on Massacre Girl.

## Quakebringer
{3}{R}{R} — Creature — Giant Berserker — 5/4 — mythic
Your opponents can't gain life.
At the beginning of your upkeep, Quakebringer deals 2 damage to each opponent. This ability triggers only if Quakebringer is on the battlefield or if Quakebringer is in your graveyard and you control a Giant.
Foretell {2}{R}{R}

## Atalya, Samite Master
{3}{W}{W} — Legendary Creature — Human Cleric — 2/3 — rare
{X}, {T}: Choose one —
• Prevent the next X damage that would be dealt to target creature this turn. Spend only white mana on X.
• You gain X life. Spend only white mana on X.

## Crypt Rats
{2}{B} — Creature — Rat — 1/1 — uncommon
{X}: This creature deals X damage to each creature and each player. Spend only black mana on X.

## Depressurize
{1}{B} — Instant — common
Target creature gets -3/-0 until end of turn. Then if that creature's power is 0 or less, destroy it.

## Impulsive Maneuvers
{2}{R}{R} — Enchantment — rare
Whenever a creature attacks, flip a coin. If you win the flip, the next time that creature would deal combat damage this turn, it deals double that damage instead. If you lose the flip, the next time that creature would deal combat damage this turn, prevent that damage.

## Extraplanar Lens
{3} — Artifact — mythic
Imprint — When this artifact enters, you may exile target land you control.
Whenever a land with the same name as the exiled card is tapped for mana, its controller adds one mana of any type that land produced.

## Gigantic Big Bear
{5}{G}{G} — Creature — Bear — 10/7 — rare
This spell can't be countered.
Hexproof, haste

## Ith, High Arcanist
{5}{W}{U} — Legendary Creature — Human Wizard — 3/5 — rare
Vigilance
{T}: Untap target attacking creature. Prevent all combat damage that would be dealt to and dealt by that creature this turn.
Suspend 4—{W}{U}

## Asari Captain
{3}{R}{W} — Creature — Human Samurai — 4/3 — uncommon
Haste
Whenever a Samurai or Warrior you control attacks alone, it gets +1/+0 until end of turn for each Samurai or Warrior you control.

## Manticore of the Gauntlet
{4}{R} — Creature — Manticore — 5/4 — common
When this creature enters, put a -1/-1 counter on target creature you control. This creature deals 3 damage to target opponent or planeswalker.

## Stab
{B} — Instant — common
Target creature gets -2/-2 until end of turn.

## Yuyan Archers
{1}{R} — Creature — Human Archer — 3/1 — common
Reach
When this creature enters, you may discard a card. If you do, draw a card.

## Maturation Chamber
{1}{W} — Artifact — rare
Whenever you cast an artifact spell, put a charge counter on this artifact.
{4}, {T}: Create a 1/1 colorless Borg artifact creature token for each charge counter on this artifact. Activate only as a sorcery.

## Syphon Sliver
{2}{B} — Creature — Sliver — 2/2 — rare
Sliver creatures you control have lifelink. (Damage dealt by a Sliver creature you control also causes you to gain that much life.)

## Starstorm
{X}{R}{R} — Instant — rare
Starstorm deals X damage to each creature.
Cycling {3} ({3}, Discard this card: Draw a card.)

## Goblin Lookout
{1}{R} — Creature — Goblin — 1/2 — common
{T}, Sacrifice a Goblin: Goblin creatures get +2/+0 until end of turn.

## Hanged Executioner
{2}{W} — Creature — Spirit — 1/1 — rare
Flying
When this creature enters, create a 1/1 white Spirit creature token with flying.
{3}{W}, Exile this creature: Exile target creature.

## Hampering Snare
{1}{U} — Instant — common
Creatures your opponents control get -2/-0 until end of turn.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Codex Shredder
{1} — Artifact — uncommon
{T}: Target player mills a card. (They put the top card of their library into their graveyard.)
{5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

## Sengir Nosferatu
{3}{B}{B} — Creature — Vampire — 4/4 — rare
Flying
{1}{B}, Exile this creature: Create a 1/2 black Bat creature token with flying. It has "{1}{B}, Sacrifice this token: Return an exiled card named Sengir Nosferatu to the battlefield under its owner's control."

## Forethought Amulet
{5} — Artifact — rare
At the beginning of your upkeep, sacrifice this artifact unless you pay {3}.
If an instant or sorcery source would deal 3 or more damage to you, it deals 2 damage to you instead.

## The Fire Nation Drill
{2}{B}{B} — Legendary Artifact — Vehicle — 6/3 — rare
Trample
When The Fire Nation Drill enters, you may tap it. When you do, destroy target creature with power 4 or less.
{1}: Permanents your opponents control lose hexproof and indestructible until end of turn.
Crew 2

## Wild Ricochet
{2}{R}{R} — Instant — rare
You may choose new targets for target instant or sorcery spell. Then copy that spell. You may choose new targets for the copy.

## Furnace Gremlin
{1}{R} — Creature — Phyrexian Gremlin — 1/2 — uncommon
{1}{R}: This creature gets +1/+0 until end of turn.
When this creature dies, incubate X, where X is its power. (Create an Incubator token with X +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

## Felhide Petrifier
{2}{B} — Creature — Minotaur Warrior — 2/3 — uncommon
Deathtouch
Other Minotaur creatures you control have deathtouch.

## Power Conduit
{2} — Artifact — uncommon
{T}, Remove a counter from a permanent you control: Choose one —
• Put a charge counter on target artifact.
• Put a +1/+1 counter on target creature.

## Crown of Awe
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature has protection from black and from red.
Sacrifice this Aura: Enchanted creature and other creatures that share a creature type with it gain protection from black and from red until end of turn.

## Ghalta and Mavren
{3}{G}{G}{W}{W} — Legendary Creature — Dinosaur Vampire — 12/12 — rare
Trample
Whenever you attack, choose one —
• Create a tapped and attacking X/X green Dinosaur creature token with trample, where X is the greatest power among other attacking creatures.
• Create X 1/1 white Vampire creature tokens with lifelink, where X is the number of other attacking creatures.

## Healing Technique
{3}{G} — Sorcery — rare
Demonstrate (When you cast this spell, you may copy it. If you do, choose an opponent to also copy it. Players may choose new targets for their copies.)
Return target card from your graveyard to your hand. You gain life equal to that card's mana value. Exile Healing Technique.

## Glintwing Invoker
{4}{U} — Creature — Human Wizard Mutant — 3/3 — common
{7}{U}: This creature gets +3/+3 and gains flying until end of turn.

## Crack in Time
{3}{W} — Enchantment — rare
Vanishing 3 (This enchantment enters with three time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
When this enchantment enters and at the beginning of your first main phase, exile target creature an opponent controls until this enchantment leaves the battlefield.

## Eternal Student
{3}{B} — Creature — Zombie Warlock — 4/2 — uncommon
{1}{B}, Exile this card from your graveyard: Create two 1/1 white and black Inkling creature tokens with flying.

## Fact or Fiction
{3}{U} — Instant — uncommon
Reveal the top five cards of your library. An opponent separates those cards into two piles. Put one pile into your hand and the other into your graveyard.

## Utopia Vow
{1}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block.
Enchanted creature has "{T}: Add one mana of any color."

## The Raven's Warning
{1}{W}{U} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Create a 1/1 blue Bird creature token with flying. You gain 2 life.
II — Whenever one or more creatures you control with flying deal combat damage to a player this turn, look at that player's hand and draw a card.
III — You may put a card you own from outside the game on top of your library.

## Communal Brewing
{2}{G} — Enchantment — rare
When this enchantment enters, any number of target opponents each draw a card. Put an ingredient counter on this enchantment, then put an ingredient counter on it for each card drawn this way.
Whenever you cast a creature spell, that creature enters with X additional +1/+1 counters on it, where X is the number of ingredient counters on this enchantment.

## Unnatural Restoration
{1}{G} — Sorcery — uncommon
Return target permanent card from your graveyard to your hand. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
