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

## Crippling Chill
{2}{U} — Instant — common
Tap target creature. It doesn't untap during its controller's next untap step.
Draw a card.

## Shriek of Dread
{1}{B} — Instant — common
Target creature gains fear until end of turn. (It can't be blocked except by artifact creatures and/or black creatures.)

## Thrash // Threat
{R/G}{R/G} // {2}{R}{G} — Instant // Sorcery — rare
Target creature you control deals damage equal to its power to target creature or planeswalker you don't control. // Create a 4/4 red and green Beast creature token with trample.

## Promising Vein
(no cost) — Land — Cave — common
{T}: Add {C}.
{1}, {T}, Sacrifice this land: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## All Will Be One
{3}{R}{R} — Enchantment — mythic
Whenever you put one or more counters on a permanent or player, this enchantment deals that much damage to target opponent, creature an opponent controls, or planeswalker an opponent controls.

## Ancestral Blade
{1}{W} — Artifact — Equipment — common
When this Equipment enters, create a 1/1 white Soldier creature token, then attach this Equipment to it.
Equipped creature gets +1/+1.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Invasion of Theros // Ephara, Ever-Sheltering
{2}{W} — Battle — Siege // Legendary Enchantment Creature — God — rare
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, search your library for an Aura, God, or Demigod card, reveal it, put it into your hand, then shuffle. // Ephara has lifelink and indestructible as long as you control at least three other enchantments.
Whenever another enchantment you control enters, draw a card.

## Dwarfhold Champion
{1}{W} — Creature — Dwarf Warrior — 3/1 — common
As long as this creature is equipped, it gets +0/+2.

## Soltari Visionary
{1}{W}{W} — Creature — Soltari Cleric — 2/2 — common
Shadow (This creature can block or be blocked by only creatures with shadow.)
Whenever this creature deals damage to a player, destroy target enchantment that player controls.

## Architect of the Untamed
{2}{G} — Creature — Elf Artificer Druid — 2/3 — rare
Landfall — Whenever a land you control enters, you get {E} (an energy counter).
Pay eight {E}: Create a 6/6 colorless Beast artifact creature token.

## Blaster Hulk
{6}{R}{R} — Artifact Creature — Pirate — 8/8 — rare
This spell costs {1} less to cast for each {E} (energy counter) you've paid or lost this turn.
Haste
Whenever this creature attacks, you get {E}{E}, then you may pay eight {E}. When you do, this creature deals 8 damage divided as you choose among up to eight targets.

## Butterbur, Bree Innkeeper
{2}{G}{W} — Legendary Creature — Human Peasant — 3/3 — uncommon
At the beginning of your end step, if you don't control a Food, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Nick Fury, Spymaster
{4}{W} — Legendary Creature — Human Spy Hero — 4/4 — rare
First strike
Whenever a creature you control attacks alone, draw a card. Then you may put a creature card with mana value 3 or less from your hand onto the battlefield. It enters tapped and attacking and gains indestructible until end of turn.

## Alaborn Zealot
{W} — Creature — Human Soldier — 1/1 — uncommon
When this creature blocks a creature, destroy both creatures.

## Mjölnir's Might
{3}{R} — Sorcery — common
Mjölnir's Might deals 4 damage to target player.
Exile the top card of your library. Until the end of your next turn, you may play that card.

## Tower of Champions
{4} — Artifact — rare
{8}, {T}: Target creature gets +6/+6 until end of turn.

## Kinsbaile Balloonist
{3}{W} — Creature — Kithkin Soldier — 2/2 — common
Flying
Whenever this creature attacks, you may have target creature gain flying until end of turn.

## Shauku, Endbringer
{5}{B}{B} — Legendary Creature — Vampire — 5/5 — rare
Flying
Shauku can't attack if there's another creature on the battlefield.
At the beginning of your upkeep, you lose 3 life.
{T}: Exile target creature and put a +1/+1 counter on Shauku.

## Embargo
{3}{U} — Enchantment — rare
Nonland permanents don't untap during their controllers' untap steps.
At the beginning of your upkeep, you lose 2 life.

## Quest for Pure Flame
{R} — Enchantment — uncommon
Whenever a source you control deals damage to an opponent, you may put a quest counter on this enchantment.
Remove four quest counters from this enchantment and sacrifice it: If any source you control would deal damage to a permanent or player this turn, it deals double that damage to that permanent or player instead.

## Vampire Lacerator
{B} — Creature — Vampire Warrior — 2/2 — common
At the beginning of your upkeep, you lose 1 life unless an opponent has 10 or less life.

## Myr Superion
{2} — Artifact Creature — Myr — 5/6 — rare
Spend only mana produced by creatures to cast this spell.

## Pyretic Ritual
{1}{R} — Instant — common
Add {R}{R}{R}.

## Valor in Akros
{3}{W} — Enchantment — uncommon
Whenever a creature you control enters, creatures you control get +1/+1 until end of turn.

## Summon: Valefor
{4}{U} — Enchantment Creature — Saga Drake — 5/4 — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I — Sonic Wings — Each opponent chooses a creature with the greatest mana value among creatures they control. Return those creatures to their owners' hands.
II, III, IV — Tap up to one target creature and put a stun counter on it.
Flying

## Ossification
{1}{W} — Enchantment — Aura — uncommon
Enchant basic land you control
When this Aura enters, exile target creature or planeswalker an opponent controls until this Aura leaves the battlefield.

## Niv-Mizzet, Guildpact
{W}{U}{B}{R}{G} — Legendary Creature — Dragon Avatar — 6/6 — rare
Flying, hexproof from multicolored
Whenever Niv-Mizzet deals combat damage to a player, it deals X damage to any target, target player draws X cards, and you gain X life, where X is the number of different color pairs among permanents you control that are exactly two colors.

## Orochi Soul-Reaver
{5}{B} — Creature — Snake Ninja Rogue — 5/4 — rare
Ninjutsu {3}{B} ({3}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever one or more creatures you control deal combat damage to a player, create a Treasure token and manifest the top card of that player's library. (Put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

## Within Range
{3}{B} — Enchantment — rare
When this enchantment enters, create two 1/1 red Warrior creature tokens.
Whenever you attack, each opponent loses life equal to the number of creatures attacking them.

## Cinder Seer
{3}{R} — Creature — Human Wizard — 1/1 — uncommon
{2}{R}, {T}: Reveal any number of red cards in your hand. This creature deals X damage to any target, where X is the number of cards revealed this way.

## Branching Evolution
{2}{G} — Enchantment — rare
If one or more +1/+1 counters would be put on a creature you control, twice that many +1/+1 counters are put on that creature instead.

## Stolen Uniform
{U} — Instant — uncommon
Choose target creature you control and target Equipment. Gain control of that Equipment until end of turn. Attach it to the chosen creature. When you lose control of that Equipment this turn, if it's attached to a creature you control, unattach it.

## Treasure Map // Treasure Cove
{2} — Artifact // Land — rare
{1}, {T}: Scry 1. Put a landmark counter on this artifact. Then if there are three or more landmark counters on it, remove those counters, transform this artifact, and create three Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.") // (Transforms from Treasure Map.)
{T}: Add {C}.
{T}, Sacrifice a Treasure: Draw a card.

## Cathodion
{3} — Artifact Creature — Construct — 3/3 — common
When this creature dies, add {C}{C}{C}.

## Ogre Arsonist
{4}{R} — Creature — Ogre — 3/3 — uncommon
When this creature enters, destroy target land.

## Vivid Revival
{4}{G} — Sorcery — rare
Return up to three target multicolored cards from your graveyard to your hand. Exile Vivid Revival.

## Druid of the Emerald Grove
{3}{G} — Creature — Dwarf Druid — 2/2 — common
When this creature enters, search your library for up to two basic land cards and reveal them, then roll a d20.
9 or less | Put those cards into your hand, then shuffle.
10—19 | Put one of those cards onto the battlefield tapped and the other into your hand, then shuffle.
20+ | Put those cards onto the battlefield tapped, then shuffle.

## Hydrolash
{2}{U} — Instant — uncommon
Attacking creatures get -2/-0 until end of turn.
Draw a card.

## Ostracize
{B} — Sorcery — common
Target opponent reveals their hand. You choose a creature card from it. That player discards that card.

## Thaumatic Compass // Spires of Orazca
{2} — Artifact // Land — rare
{3}, {T}: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
At the beginning of your end step, if you control seven or more lands, transform this artifact. // (Transforms from Thaumatic Compass.)
{T}: Add {C}.
{T}: Untap target attacking creature an opponent controls and remove it from combat.

## Storm Shaman
{2}{R} — Creature — Human Cleric Shaman — 0/4 — uncommon
{R}: This creature gets +1/+0 until end of turn.

## Balthor the Stout
{1}{R}{R} — Legendary Creature — Dwarf Barbarian — 2/2 — rare
Other Barbarian creatures get +1/+1.
{R}: Another target Barbarian creature gets +1/+0 until end of turn.

## Elesh Norn, Grand Cenobite
{5}{W}{W} — Legendary Creature — Phyrexian Praetor — 4/7 — mythic
Vigilance
Other creatures you control get +2/+2.
Creatures your opponents control get -2/-2.

## Aligned Heart
{2}{W} — Enchantment — rare
Flurry — Whenever you cast your second spell each turn, put a rally counter on this enchantment. Then create a 1/1 white Monk creature token with prowess for each rally counter on it. (Whenever you cast a noncreature spell, the token gets +1/+1 until end of turn.)

## Setessan Champion
{2}{G} — Creature — Human Warrior — 1/3 — rare
Constellation — Whenever an enchantment you control enters, put a +1/+1 counter on this creature and draw a card.

## Myojin of Grim Betrayal
{5}{B}{B}{B} — Legendary Creature — Spirit — 5/2 — rare
Myojin of Grim Betrayal enters with an indestructible counter on it if you cast it from your hand.
Remove an indestructible counter from Myojin of Grim Betrayal: Put onto the battlefield under your control all creature cards in all graveyards that were put there from anywhere this turn.

## Martyrdom
{1}{W}{W} — Instant — common
Until end of turn, target creature you control gains "{0}: The next 1 damage that would be dealt to target creature, planeswalker, or player this turn is dealt to this creature instead." Only you may activate this ability.

## Remote Farm
(no cost) — Land — common
This land enters tapped with two depletion counters on it.
{T}, Remove a depletion counter from this land: Add {W}{W}. If there are no depletion counters on this land, sacrifice it.

## Expendable Lackey
{U} — Creature — Human Citizen — 1/1 — common
{1}{U}, Exile this card from your graveyard: Create a 1/1 blue Fish creature token with "This token can't be blocked." Activate only as a sorcery.

## Bathe in Light
{1}{W} — Instant — uncommon
Radiance — Choose a color. Target creature and each other creature that shares a color with it gain protection from the chosen color until end of turn.

## Barrin, Master Wizard
{1}{U}{U} — Legendary Creature — Human Wizard — 1/1 — rare
{2}, Sacrifice a permanent: Return target creature to its owner's hand.

## Phalanx Vanguard
{1}{W} — Creature — Human Soldier — 2/2 — common
Vigilance
Whenever an artifact you control enters, this creature gets +1/+0 until end of turn.

## Windstorm Drake
{4}{U} — Creature — Drake — 3/3 — uncommon
Flying
Other creatures you control with flying get +1/+0.

## Release to the Wind
{2}{U} — Instant — rare
Exile target nonland permanent. For as long as that card remains exiled, its owner may cast it without paying its mana cost.

## Lavaleaper
{3}{R} — Creature — Elemental — 4/4 — rare
All creatures have haste.
Whenever a player taps a basic land for mana, that player adds one mana of any type that land produced.

## Raging Regisaur
{2}{R}{G} — Creature — Dinosaur — 4/4 — uncommon
Whenever this creature attacks, it deals 1 damage to any target.

## Snow Hound
{2}{W} — Creature — Dog — 1/1 — uncommon
{1}, {T}: Return this creature and target green or blue creature you control to their owner's hand.

## Field of Reality
{2}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't be blocked by Spirits.
{1}{U}: Return this Aura to its owner's hand.

## Sea Scryer
{1}{U} — Creature — Merfolk Wizard — 1/1 — common
{T}: Add {C}.
{1}, {T}: Add {U}.

## Ayli, Eternal Pilgrim
{W}{B} — Legendary Creature — Kor Cleric — 2/3 — rare
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
{1}, Sacrifice another creature: You gain life equal to the sacrificed creature's toughness.
{1}{W}{B}, Sacrifice another creature: Exile target nonland permanent. Activate only if you have at least 10 life more than your starting life total.

## Contract Killing
{3}{B}{B} — Sorcery — common
Destroy target creature. Create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

## Wakeroot Elemental
{4}{G}{G} — Creature — Elemental — 5/5 — rare
{G}{G}{G}{G}{G}: Untap target land you control. It becomes a 5/5 Elemental creature with haste. It's still a land. (This effect lasts as long as that land remains on the battlefield.)

## Excommunicate
{2}{W} — Sorcery — common
Put target creature on top of its owner's library.

## Cabal Executioner
{2}{B}{B} — Creature — Human Cleric — 2/2 — uncommon
Whenever this creature deals combat damage to a player, that player sacrifices a creature of their choice.
Morph {3}{B}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Archaeomancer
{2}{U}{U} — Creature — Human Wizard — 1/2 — common
When this creature enters, return target instant or sorcery card from your graveyard to your hand.

## Ukkima, Stalking Shadow
{1}{U}{B} — Legendary Creature — Whale Wolf — 2/2 — mythic
Partner with Cazur, Ruthless Stalker (When this creature enters, target player may put Cazur into their hand from their library, then shuffle.)
Ukkima can't be blocked.
When Ukkima leaves the battlefield, it deals X damage to target player and you gain X life, where X is its power.

## Weaver of Currents
{1}{G}{U} — Creature — Snake Druid — 2/2 — uncommon
{T}: Add {C}{C}.

## Charging Hooligan
{3}{R} — Creature — Human Peasant — 3/3 — uncommon
Whenever this creature attacks, it gets +1/+0 until end of turn for each attacking creature. If a Rat is attacking, this creature gains trample until end of turn.

## Deathbellow Raider
{1}{R} — Creature — Minotaur Berserker — 2/3 — common
This creature attacks each combat if able.
{2}{B}: Regenerate this creature.

## Shai-Hulud
{6}{G}{G}{G} — Creature — Wurm — 12/12 — mythic
Trample, indestructible
When this creature enters, destroy all artifacts and enchantments. For each player who controlled a permanent destroyed this way, search your library for a basic land card or a Desert card. Put those cards onto the battlefield tapped, then shuffle.

## Skull Raid
{3}{B} — Sorcery — common
Target opponent discards two cards. If fewer than two cards were discarded this way, you draw cards equal to the difference.
Foretell {1}{B} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Valakut Predator
{2}{R} — Creature — Elemental — 2/2 — common
Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.

## Purity
{3}{W}{W}{W} — Creature — Elemental Incarnation — 6/6 — rare
Flying
If noncombat damage would be dealt to you, prevent that damage. You gain life equal to the damage prevented this way.
When Purity is put into a graveyard from anywhere, shuffle it into its owner's library.

## Kashi-Tribe Warriors
{3}{G}{G} — Creature — Snake Warrior — 2/4 — common
Whenever this creature deals combat damage to a creature, tap that creature and it doesn't untap during its controller's next untap step.

## Rise to the Challenge
{1}{R} — Instant — common
Target creature gets +2/+0 and gains first strike until end of turn.

## Fires of Invention
{3}{R} — Enchantment — rare
You can cast spells only during your turn and you can cast no more than two spells each turn.
You may cast spells with mana value less than or equal to the number of lands you control without paying their mana costs.

## Indulging Patrician
{1}{W}{B} — Creature — Vampire Noble — 1/4 — uncommon
Flying
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
At the beginning of your end step, if you gained 3 or more life this turn, each opponent loses 3 life.

## Terashi's Cry
{3}{W} — Sorcery — Arcane — common
Tap up to three target creatures.

## Light of Sanction
{1}{W}{W} — Enchantment — rare
Prevent all damage that would be dealt to creatures you control by sources you control.

## Treacherous Terrain
{6}{R}{G} — Sorcery — uncommon
Treacherous Terrain deals damage to each opponent equal to the number of lands that player controls.
Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Odric, Blood-Cursed
{1}{R}{W} — Legendary Creature — Vampire Soldier — 3/3 — rare
When Odric enters, create X Blood tokens, where X is the number of abilities from among flying, first strike, double strike, deathtouch, haste, hexproof, indestructible, lifelink, menace, reach, trample, and vigilance found among creatures you control. (Count each ability only once.)

## Hidden Path
{2}{G}{G}{G}{G} — Enchantment — rare
Green creatures have forestwalk. (They can't be blocked as long as defending player controls a Forest.)

## Ghost-Lit Warder
{1}{U} — Creature — Spirit — 1/1 — uncommon
{3}{U}, {T}: Counter target spell unless its controller pays {2}.
Channel — {3}{U}, Discard this card: Counter target spell unless its controller pays {4}.

## Orcrist, Goblin-cleaver
{3} — Legendary Artifact — Equipment — mythic
Equipped creature gets +2/+2 and has trample.
Whenever equipped creature deals combat damage to a player, choose a creature type. Create a Treasure token for each creature you control of that type.
Equip {3}

## Tar Pit Warrior
{2}{B} — Creature — Cyclops Warrior — 3/4 — common
When this creature becomes the target of a spell or ability, sacrifice it.

## Lifelink
{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature has lifelink. (Damage dealt by the creature also causes its controller to gain that much life.)

## Mantle of Leadership
{1}{W} — Enchantment — Aura — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Enchant creature
Whenever a creature enters, enchanted creature gets +2/+2 until end of turn.

## Death's Oasis
{W}{B}{G} — Enchantment — rare
Whenever a nontoken creature you control dies, mill two cards. Then return a creature card with lesser mana value than the creature that died from your graveyard to your hand.
{1}, Sacrifice this enchantment: You gain life equal to the greatest mana value among creatures you control.

## Tocasia, Dig Site Mentor
{1}{G}{W}{U} — Legendary Creature — Human Artificer — 4/3 — rare
Creatures you control have vigilance and "{T}: Surveil 1." (To surveil 1, look at the top card of your library. You may put that card into your graveyard.)
{2}{G}{G}{W}{W}{U}{U}, Exile this card from your graveyard: Return any number of target artifact cards with total mana value 10 or less from your graveyard to the battlefield. Activate only as a sorcery.

## An-Havva Inn
{1}{G}{G} — Sorcery — uncommon
You gain X plus 1 life, where X is the number of green creatures on the battlefield.

## Dread Charge
{3}{B} — Sorcery — rare
Black creatures you control can't be blocked this turn except by black creatures.

## Bolg, Erebor's Reckoning
{4}{B}{R} — Legendary Creature — Goblin Soldier — 6/6 — mythic
Trample
At the beginning of each combat, other Goblins and Orcs you control get +2/+2 until end of turn. Creatures your opponents control get -1/-1 until end of turn.

## Unstable Obelisk
{3} — Artifact — common
{T}: Add {C}.
{7}, {T}, Sacrifice this artifact: Destroy target permanent.

## Slithering Cryptid
{2}{G/U} — Creature — Fish Mutant — 2/3 — common
When this creature enters, create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")

## Cryptek
{3}{B} — Artifact Creature — Necron Wizard — 3/3 — rare
{1}{B}, {T}: Choose another target artifact creature you control. When that creature dies this turn, return it to the battlefield tapped under your control.

## Loyal Fire Sage
{2}{R} — Creature — Human Cleric Ally — 3/3 — uncommon
Firebending 1 (Whenever this creature attacks, add {R}. This mana lasts until end of combat.)
{5}: Create a 1/1 white Ally creature token.

## Hellkite Punisher
{5}{R}{R} — Creature — Dragon — 6/6 — uncommon
Flying
{R}: This creature gets +1/+0 until end of turn.

## Contamination
{2}{B} — Enchantment — rare
At the beginning of your upkeep, sacrifice this enchantment unless you sacrifice a creature.
If a land is tapped for mana, it produces {B} instead of any other type and amount.

## Sindbad
{1}{U} — Creature — Human — 1/1 — special
{T}: Draw a card and reveal it. If it isn't a land card, discard it.

## Granulate
{2}{R}{R} — Sorcery — rare
Destroy each nonland artifact with mana value 4 or less.

## Sandblast
{2}{W} — Instant — common
Sandblast deals 5 damage to target attacking or blocking creature.

## Mycoid Shepherd
{1}{G}{G}{W} — Creature — Fungus — 5/4 — rare
Whenever this creature or another creature you control with power 5 or greater dies, you may gain 5 life.

## Ghen, Arcanum Weaver
{R}{W}{B} — Legendary Creature — Human Wizard — 2/3 — rare
{R}{W}{B}, {T}, Sacrifice an enchantment: Return target enchantment card from your graveyard to the battlefield.

## Hamlet Captain
{1}{G} — Creature — Human Warrior — 2/2 — uncommon
Whenever this creature attacks or blocks, other Humans you control get +1/+1 until end of turn.

## Storm the Vault // Vault of Catlacan
{2}{U}{R} — Legendary Enchantment // Legendary Land — rare
Whenever one or more creatures you control deal combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
At the beginning of your end step, if you control five or more artifacts, transform Storm the Vault. // (Transforms from Storm the Vault.)
{T}: Add one mana of any color.
{T}: Add {U} for each artifact you control.

## Harmonious Archon
{4}{W}{W} — Creature — Archon — 4/5 — mythic
Flying
Non-Archon creatures have base power and toughness 3/3.
When this creature enters, create two 1/1 white Human creature tokens.

## Haunting Apparition
{1}{U}{B} — Creature — Spirit — 1+*/2 — uncommon
Flying
As this creature enters, choose an opponent.
Haunting Apparition's power is equal to 1 plus the number of green creature cards in the chosen player's graveyard.

## Slimy Dualleech
{3}{B} — Creature — Leech — 2/4 — uncommon
At the beginning of combat on your turn, target creature you control with power 2 or less gets +1/+0 and gains deathtouch until end of turn.

## Blazing Archon
{6}{W}{W}{W} — Creature — Archon — 5/6 — rare
Flying
Creatures can't attack you.

## Cudgel Troll
{2}{G}{G} — Creature — Troll — 4/3 — uncommon
{G}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Pinecone Strike
{1}{R} — Instant — common
Choose one or both —
• Pinecone Strike deals 3 damage to target creature. If that creature would die this turn, exile it instead.
• Destroy target artifact token.

## Minion of the Mighty
{R} — Creature — Kobold — 0/1 — rare
Menace
Pack tactics — Whenever this creature attacks, if you attacked with creatures with total power 6 or greater this combat, you may put a Dragon creature card from your hand onto the battlefield tapped and attacking.

## Profound Journey
{5}{W}{W} — Sorcery — rare
Return target permanent card from your graveyard to the battlefield.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Unmoored Ego
{1}{U}{B} — Sorcery — rare
Choose a card name. Search target opponent's graveyard, hand, and library for up to four cards with that name and exile them. That player shuffles, then draws a card for each card exiled from their hand this way.

## Activated Sleeper
{2}{B} — Creature — Phyrexian Shapeshifter — 0/0 — rare
Flash
You may have this creature enter as a copy of any creature card in a graveyard that was put there from the battlefield this turn, except it's a Phyrexian in addition to its other types.

## Kaleidoscorch
{1}{R} — Sorcery — uncommon
Converge — Kaleidoscorch deals X damage to any target, where X is the number of colors of mana spent to cast this spell.
Flashback {4}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Beacon of Destiny
{1}{W} — Creature — Human Cleric — 1/3 — rare
{T}: The next time a source of your choice would deal damage to you this turn, that damage is dealt to this creature instead.

## Emergency Regeneration
{1}{W} — Instant — rare
Artifacts you control gain hexproof and indestructible until end of turn.

## Lofty Denial
{1}{U} — Instant — common
Counter target spell unless its controller pays {1}. If you control a creature with flying, counter that spell unless its controller pays {4} instead.

## The Huntsman's Redemption
{2}{G} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Create a 3/3 green Beast creature token.
II — You may sacrifice a creature. If you do, search your library for a creature or basic land card, reveal it, put it into your hand, then shuffle.
III — Up to two target creatures each get +2/+2 and gain trample until end of turn.

## Pursuit of Knowledge
{3}{W} — Enchantment — rare
If you would draw a card, you may put a study counter on this enchantment instead.
Remove three study counters from this enchantment, Sacrifice this enchantment: Draw seven cards.

## Baloth Pup
{1}{G} — Creature — Beast — 3/1 — uncommon
This creature has trample as long as it has a +1/+1 counter on it.

## Horizon of Progress
(no cost) — Land — rare
{T}, Pay 1 life: Add one mana of any type that a land you control could produce.
{3}, {T}: You may put a land card from your hand onto the battlefield tapped.
{1}, {T}, Sacrifice this land: Draw a card.

## Pathrazer of Ulamog
{11} — Creature — Eldrazi — 9/9 — uncommon
Annihilator 3 (Whenever this creature attacks, defending player sacrifices three permanents of their choice.)
This creature can't be blocked except by three or more creatures.

## Blood Pact
{2}{B} — Instant — common
Target player draws two cards and loses 2 life.

## Piranha Fly
{1}{U} — Creature — Fish Insect — 2/1 — common
Flying
This creature enters tapped.

## Security Detail
{3}{W} — Enchantment — rare
{W}{W}: Create a 1/1 white Soldier creature token. Activate only if you control no creatures and only once each turn.

## Ecological Appreciation
{X}{2}{G} — Sorcery — mythic
Search your library and graveyard for up to four creature cards with different names that each have mana value X or less and reveal them. An opponent chooses two of those cards. Shuffle the chosen cards into your library and put the rest onto the battlefield. Exile Ecological Appreciation.

## Nova Flame
{X}{2}{R}{R} — Sorcery — rare
Put X +1/+1 counters on target creature you control. It deals damage equal to its power to each other creature.

## Ojer Pakpatiq, Deepest Epoch // Temple of Cyclical Time
{2}{U}{U} — Legendary Creature — God // Land — 4/3 — mythic
Flying
Whenever you cast an instant spell from your hand, it gains rebound. (Exile it as it resolves. At the beginning of your next upkeep, you may cast it from exile without paying its mana cost.)
When Ojer Pakpatiq dies, return it to the battlefield tapped and transformed under its owner's control with three time counters on it. // (Transforms from Ojer Pakpatiq, Deepest Epoch.)
{T}: Add {U}. Remove a time counter from this land.
{2}{U}, {T}: Transform this land. Activate only if it has no time counters on it and only as a sorcery.

## Mardu Devotee
{W} — Creature — Human Scout — 1/2 — common
When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
{1}: Add {R}, {W}, or {B}. Activate only once each turn.

## Lictor
{3}{G} — Creature — Tyranid — 3/3 — rare
Flash
Pheromone Trail — When this creature enters, if a creature entered the battlefield under an opponent's control this turn, create a 3/3 green Tyranid Warrior creature token with trample.

## Academic Dispute
{R} — Instant — uncommon
Target creature blocks this turn if able. You may have it gain reach until end of turn.
Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

## Rootha, Mastering the Moment
{2}{U}{R} — Legendary Creature — Orc Sorcerer — 3/4 — mythic
At the beginning of combat on your turn, if you've cast an instant or sorcery spell this turn, create an X/X blue and red Elemental creature token with flying and haste, where X is the greatest mana value among instant and sorcery spells you've cast this turn.

## Downhill Charge
{2}{R} — Instant — common
You may sacrifice a Mountain rather than pay this spell's mana cost.
Target creature gets +X/+0 until end of turn, where X is the number of Mountains you control.

## Agents of S.H.I.E.L.D.
{2}{W} — Creature — Human Spy Hero — 2/4 — common
Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.

## Pestilent Kathari
{2}{B} — Creature — Bird Warrior — 1/1 — common
Flying
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
{2}{R}: This creature gains first strike until end of turn.

## Traveling Minister
{W} — Creature — Human Cleric — 1/1 — common
{T}: Target creature gets +1/+0 until end of turn. You gain 1 life. Activate only as a sorcery.

## See the Truth
{1}{U} — Sorcery — rare
Look at the top three cards of your library. Put one of those cards into your hand and the rest on the bottom of your library in any order. If this spell was cast from anywhere other than your hand, put each of those cards into your hand instead.

## Miracle Worker
{W} — Creature — Human Cleric — 1/1 — common
{T}: Destroy target Aura attached to a creature you control.

## Chiss-Goria, Forge Tyrant
{6}{R}{R}{R} — Legendary Creature — Dragon — 5/4 — mythic
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
Flying, haste
Whenever Chiss-Goria attacks, exile the top five cards of your library. You may cast an artifact spell from among them this turn. If you do, it has affinity for artifacts.

## Boomerang Basics
{U} — Sorcery — Lesson — uncommon
Return target nonland permanent to its owner's hand. If you controlled that permanent, draw a card.

## Skeleton Archer
{3}{B} — Creature — Skeleton Archer — 3/3 — common
When this creature enters, it deals 1 damage to any target.

## Maestros Initiate
{2}{B} — Creature — Human Citizen — 3/1 — common
{4}{U/R}, Exile this card from your graveyard: Draw two cards, then discard a card.

## Vile Aggregate
{2}{R} — Creature — Eldrazi Drone — */5 — uncommon
Devoid (This card has no color.)
Vile Aggregate's power is equal to the number of colorless creatures you control.
Trample
Ingest (Whenever this creature deals combat damage to a player, that player exiles the top card of their library.)

## Primal Bellow
{G} — Instant — uncommon
Target creature gets +1/+1 until end of turn for each Forest you control.

## Anavolver
{3}{G} — Creature — Volver — 3/3 — rare
Kicker {1}{U} and/or {B} (You may pay an additional {1}{U} and/or {B} as you cast this spell.)
If this creature was kicked with its {1}{U} kicker, it enters with two +1/+1 counters on it and with flying.
If this creature was kicked with its {B} kicker, it enters with a +1/+1 counter on it and with "Pay 3 life: Regenerate this creature."

## Auntie's Snitch
{2}{B} — Creature — Goblin Rogue — 3/1 — uncommon
This creature can't block.
Prowl {1}{B} (You may cast this for its prowl cost if you dealt combat damage to a player this turn with a Goblin or Rogue.)
Whenever a Goblin or Rogue you control deals combat damage to a player, if this card is in your graveyard, you may return this card to your hand.

## Hunger of the Howlpack
{G} — Instant — common
Put a +1/+1 counter on target creature.
Morbid — Put three +1/+1 counters on that creature instead if a creature died this turn.

## Littjara Kinseekers
{3}{U} — Creature — Shapeshifter — 2/4 — common
Changeling (This card is every creature type.)
When this creature enters, if you control three or more creatures that share a creature type, put a +1/+1 counter on this creature, then scry 1.

## Riftsweeper
{1}{G} — Creature — Elf Shaman — 2/2 — uncommon
When this creature enters, choose target face-up exiled card. Its owner shuffles it into their library.

## Strength of the Tajuru
{X}{G}{G} — Instant — rare
Multikicker {1} (You may pay an additional {1} any number of times as you cast this spell.)
Choose target creature, then choose another target creature for each time this spell was kicked. Put X +1/+1 counters on each of them.

## Evolution Witness
{2}{G} — Creature — Elf Shaman Mutant — 2/1 — common
{1}{G}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)
Whenever one or more +1/+1 counters are put on this creature, return target permanent card from your graveyard to your hand.

## Merrow Levitator
{3}{U} — Creature — Merfolk Wizard — 2/3 — common
{T}: Target creature gains flying until end of turn.
Whenever you cast a blue spell, you may untap this creature.

## Panoptic Mirror
{5} — Artifact — rare
Imprint — {X}, {T}: You may exile an instant or sorcery card with mana value X from your hand.
At the beginning of your upkeep, you may copy a card exiled with this artifact. If you do, you may cast the copy without paying its mana cost.

## Honorable Scout
{W} — Creature — Human Soldier Scout — 1/1 — common
When this creature enters, you gain 2 life for each black and/or red creature target opponent controls.

## Enduring Ideal
{5}{W}{W} — Sorcery — rare
Search your library for an enchantment card, put it onto the battlefield, then shuffle.
Epic (For the rest of the game, you can't cast spells. At the beginning of each of your upkeeps, copy this spell except for its epic ability.)

## Abbey Matron
{2}{W} — Creature — Human Cleric — 1/3 — common
{W}, {T}: This creature gets +0/+3 until end of turn.

## Coalition Relic
{3} — Artifact — rare
{T}: Add one mana of any color.
{T}: Put a charge counter on this artifact.
At the beginning of your first main phase, remove all charge counters from this artifact. Add one mana of any color for each charge counter removed this way.

## Telepathic Spies
{2}{U} — Creature — Human Wizard — 2/2 — common
When this creature enters, look at target opponent's hand.

## Stinging Vitriol
{B}{R} — Sorcery — rare
Stinging Vitriol deals 2 damage to target opponent. That player reveals their hand. You choose a nonland card from it. They discard that card.

## Mesmerizing Dose
{1}{U}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
Enchanted creature doesn't untap during its controller's untap step.

## The Echoverse Fulcrum
{2} — Legendary Artifact — mythic
When The Echoverse Fulcrum enters, draw a card, then discard a card.
{5}, {T}, Exile The Echoverse Fulcrum: Destroy all creatures. Activate only as a sorcery.

## Floodhound
{U} — Creature — Elemental Dog — 1/2 — common
{3}, {T}: Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Goblin Firebug
{1}{R} — Creature — Goblin — 2/2 — common
When this creature leaves the battlefield, sacrifice a land.

## Alabaster Wall
{2}{W} — Creature — Wall — 0/4 — common
Defender (This creature can't attack.)
{T}: Prevent the next 1 damage that would be dealt to any target this turn.

## Boreal Druid
{G} — Snow Creature — Elf Druid — 1/1 — common
{T}: Add {C}.

## Ragged Veins
{1}{B} — Enchantment — Aura — common
Flash
Enchant creature
Whenever enchanted creature is dealt damage, its controller loses that much life.

## Wildvine Pummeler
{6}{G} — Creature — Giant Berserker — 6/5 — common
Vivid — This spell costs {1} less to cast for each color among permanents you control.
Reach, trample

## Vraska, Betrayal's Sting
{4}{B}{B/P} — Legendary Planeswalker — Vraska — mythic
Compleated ({B/P} can be paid with {B} or 2 life. If life was paid, this planeswalker enters with two fewer loyalty counters.)
0: You draw a card and lose 1 life. Proliferate.
−2: Target creature becomes a Treasure artifact with "{T}, Sacrifice this artifact: Add one mana of any color" and loses all other card types and abilities.
−9: If target player has fewer than nine poison counters, they get a number of poison counters equal to the difference.

## Warbriar Blessing
{1}{G} — Enchantment — Aura — common
Enchant creature you control
When this Aura enters, enchanted creature fights up to one target creature you don't control. (Each deals damage equal to its power to the other.)
Enchanted creature gets +0/+2.

## Lionheart Glimmer
{3}{W}{W} — Enchantment Creature — Cat Glimmer — 2/5 — uncommon
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
Whenever you attack, creatures you control get +1/+1 until end of turn.

## Timin, Youthful Geist
{4}{U} — Legendary Creature — Spirit — 3/4 — rare
Partner with Rhoda, Geist Avenger (When this creature enters, target player may put Rhoda into their hand from their library, then shuffle.)
Flying
At the beginning of each combat, tap up to one target creature.

## Blessed Breath
{W} — Instant — Arcane — common
Target creature you control gains protection from the color of your choice until end of turn.
Splice onto Arcane {W} (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Infuse with the Elements
{3}{G} — Instant — uncommon
Converge — Put X +1/+1 counters on target creature, where X is the number of colors of mana spent to cast this spell. That creature gains trample until end of turn.

## Cityscape Leveler
{8} — Artifact Creature — Construct — 8/8 — mythic
Trample
When you cast this spell and whenever this creature attacks, destroy up to one target nonland permanent. Its controller creates a tapped Powerstone token.
Unearth {8}

## Wonderscape Sage
{1}{U} — Creature — Moonfolk Wizard — 1/3 — rare
Flying
{T}, Return a land you control to its owner's hand: Draw a card. Then discard a card unless that land had a nonbasic land type.

## Ral's Staticaster
{2}{U}{R} — Creature — Lizard Wizard — 3/3 — uncommon
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
Whenever this creature attacks, if you control a Ral planeswalker, this creature gets +1/+0 for each card in your hand until end of turn.

## Duskmourn's Domination
{4}{U}{U} — Enchantment — Aura — uncommon
Enchant creature
You control enchanted creature.
Enchanted creature gets -3/-0 and loses all abilities.

## Hissing Miasma
{1}{B}{B} — Enchantment — uncommon
Whenever a creature attacks you, its controller loses 1 life.

## Shaun & Rebecca, Agents
{1}{G}{W}{U} — Legendary Creature — Human Assassin Scientist — 4/4 — rare
Vigilance
When Shaun & Rebecca enters, search your graveyard, hand, and library for a card named The Animus and put it onto the battlefield, then shuffle.
{T}: Add {C}. When you do, mill two cards.

## Dead // Gone
{R} // {2}{R} — Instant // Instant — common
Dead deals 2 damage to target creature. // Return target creature you don't control to its owner's hand.

## Cataclysmic Prospecting
{X}{R}{R} — Sorcery — rare
Cataclysmic Prospecting deals X damage to each creature. For each mana from a Desert spent to cast this spell, create a tapped Treasure token.

## Pendrell Flux
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature has "At the beginning of your upkeep, sacrifice this creature unless you pay its mana cost."

## Cadaverous Bloom
{3}{B}{G} — Enchantment — rare
Exile a card from your hand: Add {B}{B} or {G}{G}.

## The Fifteenth Doctor
{2}{U}{R} — Legendary Creature — Time Lord Doctor — 3/3 — rare
Whenever The Fifteenth Doctor enters or attacks, mill three cards. You may put an artifact card with mana value 2 or 3 from among them into your hand.
The first nonartifact spell you cast each turn has improvise. (Your artifacts can help cast that spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)

## Mirror Golem
{6} — Artifact Creature — Golem — 3/4 — uncommon
Imprint — When this creature enters, you may exile target card from a graveyard.
This creature has protection from each of the exiled card's card types. (Artifact, battle, creature, enchantment, instant, kindred, land, planeswalker, and sorcery are card types.)

## Ambitious Augmenter
{G} — Creature — Turtle Wizard — 1/1 — rare
Increment (Whenever you cast a spell, if the amount of mana you spent is greater than this creature's power or toughness, put a +1/+1 counter on this creature.)
When this creature dies, if it had one or more counters on it, create a 0/0 green and blue Fractal creature token, then put this creature's counters on that token.

## Dreams of Steel and Oil
{B} — Sorcery — uncommon
Target opponent reveals their hand. You choose an artifact or creature card from it, then choose an artifact or creature card from their graveyard. Exile the chosen cards.

## Inventor's Apprentice
{R} — Creature — Human Artificer — 1/2 — uncommon
This creature gets +1/+1 as long as you control an artifact.

## Blood Tribute
{4}{B}{B} — Sorcery — rare
Kicker—Tap an untapped Vampire you control. (You may tap a Vampire you control in addition to any other costs as you cast this spell.)
Target opponent loses half their life, rounded up. If this spell was kicked, you gain life equal to the life lost this way.

## Mindbender Spores
{2}{G} — Creature — Fungus Wall — 0/1 — rare
Defender (This creature can't attack.)
Flying
Whenever this creature blocks a creature, put four fungus counters on that creature. The creature gains "This creature doesn't untap during your untap step if it has a fungus counter on it" and "At the beginning of your upkeep, remove a fungus counter from this creature."

## Elvish Vatkeeper
{1}{B}{G} — Creature — Phyrexian Elf — 3/3 — uncommon
When this creature enters, incubate 2. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
{5}: Transform target Incubator token you control. Double the number of +1/+1 counters on it.

## Furious Forebear
{1}{W} — Creature — Spirit Warrior — 3/1 — uncommon
Whenever a creature you control dies while this card is in your graveyard, you may pay {1}{W}. If you do, return this card from your graveyard to your hand.

## Cinder Storm
{6}{R} — Sorcery — common
Cinder Storm deals 7 damage to any target.

## Elsha of the Infinite
{2}{U}{R}{W} — Legendary Creature — Djinn Monk — 3/3 — rare
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
You may look at the top card of your library any time.
You may cast noncreature spells from the top of your library. If you cast a spell this way, you may cast it as though it had flash.

## Go-Shintai of Shared Purpose
{3}{W} — Legendary Enchantment Creature — Shrine — 1/3 — uncommon
Vigilance
At the beginning of your end step, you may pay {1}. If you do, create a 1/1 colorless Spirit creature token for each Shrine you control.

## Midnight Banshee
{3}{B}{B}{B} — Creature — Spirit — 5/5 — rare
Wither (This deals damage to creatures in the form of -1/-1 counters.)
At the beginning of your upkeep, put a -1/-1 counter on each nonblack creature.

## Okiba Reckoner Raid // Nezumi Road Captain
{B} — Enchantment — Saga // Enchantment Creature — Rat Rogue — common
(As this Saga enters and after your draw step, add a lore counter.)
I, II — Each opponent loses 1 life and you gain 1 life.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Menace
Vehicles you control have menace. (They can't be blocked except by two or more creatures.)

## Exotic Curse
{2}{B} — Enchantment — Aura — common
Enchant creature
Domain — Enchanted creature gets -1/-1 for each basic land type among lands you control.

## Dissension in the Ranks
{3}{R}{R} — Instant — uncommon
Target blocking creature fights another target blocking creature.

## Merrow Bonegnawer
{B} — Creature — Merfolk Rogue — 1/1 — common
{T}: Target player exiles a card from their graveyard.
Whenever you cast a black spell, you may untap this creature.

## Poison Arrow
{4}{B}{B} — Sorcery — uncommon
Destroy target nonblack creature. You gain 3 life.

## Dwindle
{2}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -6/-0.
When enchanted creature blocks, destroy it. (The attacking creature remains blocked.)

## Case of the Uneaten Feast
{W} — Enchantment — Case — rare
Whenever a creature you control enters, you gain 1 life.
To solve — You've gained 5 or more life this turn. (If unsolved, solve at the beginning of your end step.)
Solved — Sacrifice this Case: Creature cards in your graveyard gain "You may cast this card from your graveyard" until end of turn.

## Devout Chaplain
{2}{W} — Creature — Human Cleric — 2/2 — uncommon
{T}, Tap two untapped Humans you control: Exile target artifact or enchantment.

## Yip Yip!
{W} — Instant — Lesson — common
Target creature you control gets +2/+2 until end of turn. If that creature is an Ally, it also gains flying until end of turn.

## Wakandan Royal Guard
{4}{G} — Creature — Human Soldier Hero — 4/4 — common
Vigilance
When this creature enters, put a +1/+1 counter on target creature. If that creature is another Hero, put two +1/+1 counters on it instead.

## Dawning Angel
{4}{W} — Creature — Angel — 3/2 — common
Flying
When this creature enters, you gain 4 life.

## Consuming Fervor
{R} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +3/+3 and has "At the beginning of your upkeep, put a -1/-1 counter on this creature."

## Planetary Bombardment
{R} — Sorcery — common
Planetary Bombardment deals 2 damage to target creature. Planetary Bombardment deals 4 damage to that creature instead if a creature died this turn.

## Toph, Greatest Earthbender
{2}{R}{G} — Legendary Creature — Human Warrior Ally — 3/3 — rare
When Toph enters, earthbend X, where X is the amount of mana spent to cast her.
Land creatures you control have double strike.

## Cackling Witch
{1}{B} — Creature — Human Spellshaper — 1/1 — uncommon
{X}{B}, {T}, Discard a card: Target creature gets +X/+0 until end of turn.

## Unworthy Dead
{1}{B} — Creature — Phyrexian Skeleton — 1/1 — common
{B}: Regenerate this creature.

## Prying Questions
{2}{B} — Sorcery — uncommon
Target opponent loses 3 life and puts a card from their hand on top of their library.

## Headhunter
{1}{B} — Creature — Human Cleric — 1/1 — uncommon
Whenever this creature deals combat damage to a player, that player discards a card.
Morph {B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Keeper of the Nine Gales
{2}{U} — Creature — Bird Wizard — 1/2 — rare
Flying
{T}, Tap two untapped Birds you control: Return target permanent to its owner's hand.

## Sadistic Glee
{B} — Enchantment — Aura — common
Enchant creature
Whenever a creature dies, put a +1/+1 counter on enchanted creature.

## Nightstalker Engine
{4}{B} — Creature — Nightstalker — */3 — rare
Nightstalker Engine's power is equal to the number of creature cards in your graveyard.

## Feed the Serpent
{2}{B}{B} — Instant — common
Exile target creature or planeswalker.

## Spring // Mind
{2}{G} // {4}{U}{U} — Sorcery // Instant — uncommon
Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Draw two cards.

## Sivvi's Valor
{2}{W} — Instant — rare
If you control a Plains, you may tap an untapped creature you control rather than pay this spell's mana cost.
All damage that would be dealt to target creature this turn is dealt to you instead.

## Clattering Augur
{1}{B} — Creature — Skeleton Shaman — 1/1 — uncommon
This creature can't block.
When this creature enters, you draw a card and you lose 1 life.
{2}{B}{B}: Return this card from your graveyard to your hand.

## Strix Lookout
{1}{U} — Creature — Bird — 1/2 — common
Flying, vigilance (Attacking doesn't cause this creature to tap.)
{1}{U}, {T}: Draw a card, then discard a card.

## Mindsparker
{1}{R}{R} — Creature — Elemental — 3/2 — uncommon
First strike (This creature deals combat damage before creatures without first strike.)
Whenever an opponent casts a white or blue instant or sorcery spell, this creature deals 2 damage to that player.

## Thoughtbound Primoc
{2}{R} — Creature — Bird Beast — 2/3 — uncommon
Flying
At the beginning of your upkeep, if a player controls more Wizards than each other player, the player who controls the most Wizards gains control of this creature.

## Frost Augur
{U} — Snow Creature — Human Wizard — 1/2 — uncommon
{S}, {T}: Look at the top card of your library. If it's a snow card, you may reveal it and put it into your hand. ({S} can be paid with one mana from a snow source.)

## Barbed Spike
{1}{W} — Artifact — Equipment — uncommon
When this Equipment enters, create a 1/1 colorless Thopter artifact creature token with flying, then attach this Equipment to it.
Equipped creature gets +1/+0.
Equip {2}

## Vigorbloom Vanguard // Seed Suture
{1}{G/W} // {G/W} — Creature — Troll Druid // Sorcery — 2/2 — uncommon
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
Each creature you control with a +1/+1 counter on it has vigilance. // Put a +1/+1 counter on target creature. You gain 1 life.

## Gift of Doom
{4}{B} — Enchantment — Aura — rare
Enchant creature
Enchanted creature has deathtouch and indestructible.
Morph—Sacrifice another creature. (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
As this Aura is turned face up, you may attach it to a creature.

## Johan
{3}{R}{G}{W} — Legendary Creature — Human Wizard — 5/4 — rare
At the beginning of combat on your turn, you may have Johan gain "Johan can't attack" until end of combat. If you do, attacking doesn't cause creatures you control to tap this combat if Johan is untapped.

## Virulent Emissary
{G} — Creature — Elf Assassin — 1/1 — uncommon
Deathtouch
Whenever another creature you control enters, you gain 1 life.

## Kestia, the Cultivator
{1}{G}{W}{U} — Legendary Enchantment Creature — Nymph — 4/4 — mythic
Bestow {3}{G}{W}{U} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Enchanted creature gets +4/+4.
Whenever an enchanted creature or enchantment creature you control attacks, draw a card.

## Team Transmitter
{3} — Artifact — uncommon
Whenever a Hero you control enters, you gain 1 life.
{T}: Add one mana of any color.

## Suicidal Charge
{3}{B}{R} — Enchantment — common
Sacrifice this enchantment: Creatures your opponents control get -1/-1 until end of turn. Those creatures attack this turn if able.

## South Wind Avatar
{3}{B} — Creature — Snake Spirit Avatar — 3/4 — rare
Deathtouch
Whenever another creature you control dies, you gain life equal to its toughness.
Whenever you gain life, each opponent loses 1 life.

## Tainted Observer
{1}{G}{U} — Creature — Phyrexian Bird — 2/3 — uncommon
Flying
Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
Whenever another creature you control enters, you may pay {2}. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Master of the Veil
{2}{U}{U} — Creature — Human Wizard — 2/3 — uncommon
Morph {2}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, you may turn target creature with a morph ability face down.

## Overload
{R} — Instant — common
Kicker {2} (You may pay an additional {2} as you cast this spell.)
Destroy target artifact if its mana value is 2 or less. If this spell was kicked, destroy that artifact if its mana value is 5 or less instead.

## Grim Tutor
{1}{B}{B} — Sorcery — mythic
Search your library for a card, put that card into your hand, then shuffle. You lose 3 life.

## Atsushi, the Blazing Sky
{2}{R}{R} — Legendary Creature — Dragon Spirit — 4/4 — mythic
Flying, trample
When Atsushi dies, choose one —
• Exile the top two cards of your library. Until the end of your next turn, you may play those cards.
• Create three Treasure tokens.

## Ral's Reinforcements
{1}{R} — Sorcery — common
Create two 1/1 blue and red Elemental creature tokens.

## Magnetic Mine
{4} — Artifact — rare
Whenever another artifact is put into a graveyard from the battlefield, this artifact deals 2 damage to that artifact's controller.

## Failed Inspection
{2}{U}{U} — Instant — common
Counter target spell. Draw a card, then discard a card.

## Misty Knight, Hero for Hire
{1}{R} — Legendary Creature — Human Detective Hero — 3/1 — uncommon
{2}, {T}, Discard a card: Draw a card for each card you've discarded this turn.

## Motivated Pony
{4}{G} — Creature — Horse — 3/3 — rare
Trample, haste
Whenever this creature attacks, attacking creatures get +1/+1 until end of turn. If a Food entered the battlefield under your control this turn, untap those creatures and they get an additional +2/+2 until end of turn.

## Feudkiller's Verdict
{4}{W}{W} — Kindred Sorcery — Giant — uncommon
You gain 10 life. Then if you have more life than an opponent, create a 5/5 white Giant Warrior creature token.

## Tel-Jilad Lifebreather
{4}{G} — Creature — Troll Shaman — 3/2 — common
{G}, {T}, Sacrifice a Forest: Regenerate target creature.

## Cast Through Time
{4}{U}{U}{U} — Enchantment — mythic
Instant and sorcery spells you control have rebound. (Exile the spell as it resolves if you cast it from your hand. At the beginning of your next upkeep, you may cast that card from exile without paying its mana cost.)

## Short Circuit
{1}{U} — Enchantment — Aura — common
Flash
Enchant artifact or creature
As long as enchanted permanent is a creature, it gets -3/-0 and loses flying.

## Slip On the Ring
{1}{W} — Instant — common
Exile target creature you own, then return it to the battlefield under your control. The Ring tempts you.

## Sunscour
{5}{W}{W} — Sorcery — rare
You may exile two white cards from your hand rather than pay this spell's mana cost.
Destroy all creatures.

## Traverse the Outlands
{4}{G} — Sorcery — rare
Search your library for up to X basic land cards, where X is the greatest power among creatures you control. Put those cards onto the battlefield tapped, then shuffle.

## Icatian Javelineers
{W} — Creature — Human Soldier — 1/1 — common
This creature enters with a javelin counter on it.
{T}, Remove a javelin counter from this creature: It deals 1 damage to any target.

## Kodama of the West Tree
{2}{G} — Legendary Creature — Spirit — 3/3 — mythic
Reach
Modified creatures you control have trample. (Equipment, Auras you control, and counters are modifications.)
Whenever a modified creature you control deals combat damage to a player, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Ancient Animus
{1}{G} — Instant — common
Put a +1/+1 counter on target creature you control if it's legendary. Then it fights target creature an opponent controls. (Each deals damage equal to its power to the other.)

## Sanctum of Stone Fangs
{1}{B} — Legendary Enchantment — Shrine — uncommon
At the beginning of your first main phase, each opponent loses X life and you gain X life, where X is the number of Shrines you control.

## Ob Nixilis, the Fallen
{3}{B}{B} — Legendary Creature — Demon — 3/3 — mythic
Landfall — Whenever a land you control enters, you may have target player lose 3 life. If you do, put three +1/+1 counters on Ob Nixilis.

## Hand That Feeds
{1}{R} — Creature — Mutant — 2/2 — common
Delirium — Whenever this creature attacks while there are four or more card types among cards in your graveyard, it gets +2/+0 and gains menace until end of turn. (It can't be blocked except by two or more creatures.)

## Inevitable Defeat
{1}{R}{W}{B} — Instant — rare
This spell can't be countered.
Exile target nonland permanent. Its controller loses 3 life and you gain 3 life.

## Price of Fame
{3}{B} — Instant — uncommon
This spell costs {2} less to cast if it targets a legendary creature.
Destroy target creature.
Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Hindervines
{2}{G} — Instant — uncommon
Prevent all combat damage that would be dealt this turn by creatures with no +1/+1 counters on them.

## Fly
{U} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has flying and "Whenever this creature deals combat damage to a player, venture into the dungeon." (Enter the first room or advance to the next room.)

## Multani's Presence
{G} — Enchantment — uncommon
Whenever a spell you've cast is countered, draw a card.

## Everdawn Champion
{1}{W}{W} — Creature — Human Soldier — 2/2 — uncommon
Prevent all combat damage that would be dealt to this creature.

## Hylderblade
{B} — Artifact — Equipment — uncommon
Equipped creature gets +3/+1.
Void — At the beginning of your end step, if a nonland permanent left the battlefield this turn or a spell was warped this turn, attach this Equipment to target creature you control.
Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

## Trial of Solidarity
{2}{W} — Enchantment — uncommon
When this enchantment enters, creatures you control get +2/+1 and gain vigilance until end of turn.
When a Cartouche you control enters, return this enchantment to its owner's hand.

## Aurora Eidolon
{3}{W} — Creature — Spirit — 2/2 — common
{W}, Sacrifice this creature: Prevent the next 3 damage that would be dealt to any target this turn.
Whenever you cast a multicolored spell, you may return this card from your graveyard to your hand.

## Flesh Burrower
{1}{G} — Creature — Insect — 2/2 — common
Deathtouch
Whenever this creature attacks, another target creature you control gains deathtouch until end of turn.

## Mirko Vosk, Mind Drinker
{3}{U}{B} — Legendary Creature — Vampire — 2/4 — rare
Flying
Whenever Mirko Vosk deals combat damage to a player, that player reveals cards from the top of their library until they reveal four land cards, then puts those cards into their graveyard.

## Defile
{B} — Instant — common
Target creature gets -1/-1 until end of turn for each Swamp you control.

## Gilder Bairn
{1}{G/U}{G/U} — Creature — Ouphe — 1/3 — uncommon
{2}{G/U}, {Q}: Double the number of each kind of counter on target permanent. ({Q} is the untap symbol.)

## Rundvelt Hordemaster
{1}{R} — Creature — Goblin Warrior — 1/1 — rare
Other Goblins you control get +1/+1.
Whenever this creature or another Goblin you control dies, exile the top card of your library. If it's a Goblin creature card, you may cast that card until the end of your next turn.

## Oracle's Insight
{3}{U} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has "{T}: Scry 1, then draw a card." (To scry 1, look at the top card of your library, then you may put that card on the bottom.)

## Funnel-Web Recluse
{4}{G} — Creature — Spider — 3/5 — common
Reach
Morbid — When this creature enters, if a creature died this turn, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Aetherblade Agent // Gitaxian Mindstinger
{1}{B} — Creature — Human Rogue // Creature — Phyrexian Rogue — 1/1 — common
Deathtouch
{4}{U/P}: Transform this creature. Activate only as a sorcery. ({U/P} can be paid with either {U} or 2 life.) // Deathtouch
Whenever this creature deals combat damage to a player or battle, draw a card.

## Processor Assault
{1}{R} — Sorcery — uncommon
Devoid (This card has no color.)
As an additional cost to cast this spell, put a card an opponent owns from exile into that player's graveyard.
Processor Assault deals 5 damage to target creature.

## Molten Vortex
{R} — Enchantment — rare
{R}, Discard a land card: This enchantment deals 2 damage to any target.

## Fume Spitter
{B} — Creature — Phyrexian Horror — 1/1 — common
Sacrifice this creature: Put a -1/-1 counter on target creature.

## Crack the Earth
{R} — Sorcery — Arcane — common
Each player sacrifices a permanent of their choice.

## Faerie Impostor
{U} — Creature — Faerie Rogue — 2/1 — uncommon
Flying
When this creature enters, sacrifice it unless you return another creature you control to its owner's hand.

## Creepy Crawler
{3}{B} — Creature — Spider — 2/4 — rare
Menace, reach
Whenever Creepy Crawler deals combat damage to a player who is afraid of you, that player discards a card and you draw a card. (An opponent is afraid of you if a Horror, Nightmare, enchantment, or face-down creature you control entered the battlefield or attacked them this turn.)

## Long Rest
{X}{G}{G}{G} — Sorcery — rare
Return X target cards with different mana values from your graveyard to your hand. If eight or more cards were returned to your hand this way, your life total becomes equal to your starting life total. Exile Long Rest.

## Glacial Crasher
{4}{U}{U} — Creature — Elemental — 5/5 — common
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
This creature can't attack unless there is a Mountain on the battlefield.

## Enter the Unknown
{G} — Sorcery — uncommon
Target creature you control explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on the creature, then put the card back or put it into your graveyard.)
You may play an additional land this turn.

## Killian, Ink Duelist
{W}{B} — Legendary Creature — Human Warlock — 2/2 — uncommon
Lifelink
Menace (This creature can't be blocked except by two or more creatures.)
Spells you cast that target a creature cost {2} less to cast.

## Jaya, Fiery Negotiator
{2}{R}{R} — Legendary Planeswalker — Jaya — mythic
+1: Create a 1/1 red Monk creature token with prowess.
−1: Exile the top two cards of your library. Choose one of them. You may play that card this turn.
−2: Choose target creature an opponent controls. Whenever you attack this turn, Jaya deals damage equal to the number of attacking creatures to that creature.
−8: You get an emblem with "Whenever you cast a red instant or sorcery spell, copy it twice. You may choose new targets for the copies."

## Leap of Faith
{2}{W} — Instant — common
Target creature gains flying until end of turn. Prevent all damage that would be dealt to that creature this turn.

## Momo's Heist
{2}{R} — Sorcery — rare
Gain control of target artifact. Untap it. It gains haste. At the beginning of the next end step, sacrifice it.

## Benalish Emissary
{2}{W} — Creature — Human Wizard — 1/4 — uncommon
Kicker {1}{G} (You may pay an additional {1}{G} as you cast this spell.)
When this creature enters, if it was kicked, destroy target land.

## Coralhelm Chronicler
{2}{U} — Creature — Merfolk Wizard — 2/2 — rare
Whenever you cast a kicked spell, draw a card, then discard a card.
When this creature enters, look at the top five cards of your library. You may reveal a card with a kicker ability from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## War Machine, Legacy of Iron
{2}{R/W} — Legendary Artifact Creature — Human Hero — 1/3 — uncommon
Flying
At the beginning of combat on your turn, another target creature you control gets +X/+0 until end of turn, where X is War Machine's power.

## Cunning Evasion
{1}{U} — Enchantment — uncommon
Whenever a creature you control becomes blocked, you may return it to its owner's hand.

## Blistering Firecat
{1}{R}{R}{R} — Creature — Elemental Cat — 7/1 — rare
Trample, haste
At the beginning of the end step, sacrifice this creature.
Morph {R}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Merciless Javelineer
{2}{B}{R} — Creature — Minotaur Warrior — 4/2 — uncommon
{2}, Discard a card: Put a -1/-1 counter on target creature. That creature can't block this turn.

## Gamble
{R} — Sorcery — rare
Search your library for a card, put that card into your hand, discard a card at random, then shuffle.

## Mage Slayer
{1}{R}{G} — Artifact — Equipment — uncommon
Whenever equipped creature attacks, it deals damage equal to its power to the player or planeswalker it's attacking.
Equip {3}

## Launch Party
{3}{B} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Destroy target creature. Its controller loses 2 life.

## Damia, Sage of Stone
{4}{B}{G}{U} — Legendary Creature — Gorgon Wizard — 4/4 — mythic
Deathtouch
Skip your draw step.
At the beginning of your upkeep, if you have fewer than seven cards in hand, draw cards equal to the difference.

## Owlin Shieldmage
{3}{W}{B} — Creature — Bird Warlock — 3/3 — common
Flying
Ward—Pay 3 life. (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays 3 life.)
