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

## Namor the Sub-Mariner
{1}{U}{U} — Legendary Creature — Mutant Merfolk Villain — */4 — mythic
Flying
Namor's power is equal to the number of Merfolk you control.
Whenever you cast a noncreature spell with one or more blue mana symbols in its mana cost, create that many 1/1 blue Merfolk creature tokens.

## Elvish Archivist
{1}{G} — Creature — Elf Artificer — 0/1 — rare
Whenever one or more artifacts you control enter, put two +1/+1 counters on this creature. This ability triggers only once each turn.
Whenever one or more enchantments you control enter, draw a card. This ability triggers only once each turn.

## Spellgorger Weird
{2}{R} — Creature — Weird — 2/2 — common
Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

## The Fourth Doctor
{2}{G}{U} — Legendary Creature — Time Lord Doctor — 4/4 — mythic
You may look at the top card of your library any time.
Would You Like A...? — Once each turn, you may play a historic land or cast a historic spell from the top of your library. When you do, create a Food token. (Artifacts, legendaries, and Sagas are historic.)

## Jarad's Orders
{2}{B}{G} — Sorcery — rare
Search your library for up to two creature cards and reveal them. Put one into your hand and the other into your graveyard. Then shuffle.

## Storm Cauldron
{5} — Artifact — rare
Each player may play an additional land during each of their turns.
Whenever a land is tapped for mana, return it to its owner's hand.

## Rankle's Prank
{2}{B}{B} — Sorcery — rare
Choose one or more —
• Each player discards two cards.
• Each player loses 4 life.
• Each player sacrifices two creatures of their choice.

## Frontier Guide
{1}{G} — Creature — Elf Scout — 1/1 — uncommon
{3}{G}, {T}: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Rousing Read
{2}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, draw two cards, then discard a card.
Enchanted creature gets +1/+1 and has flying.

## Legion Warboss
{2}{R} — Creature — Goblin Soldier — 2/2 — rare
Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
At the beginning of combat on your turn, create a 1/1 red Goblin creature token. That token gains haste until end of turn and attacks this combat if able.

## Hold the Line
{1}{W}{W} — Instant — rare
Blocking creatures get +7/+7 until end of turn.

## Dark Confidant
{1}{B} — Creature — Human Wizard — 2/1 — mythic
At the beginning of your upkeep, reveal the top card of your library and put that card into your hand. You lose life equal to its mana value.

## Stronghold Rats
{2}{B} — Creature — Rat — 2/1 — uncommon
Shadow (This creature can block or be blocked by only creatures with shadow.)
Whenever this creature deals combat damage to a player, each player discards a card.

## Dispense Justice
{2}{W} — Instant — uncommon
Target player sacrifices an attacking creature of their choice.
Metalcraft — That player sacrifices two attacking creatures of their choice instead if you control three or more artifacts.

## Shore Snapper
{2}{B} — Creature — Beast — 2/2 — common
{U}: This creature gains islandwalk until end of turn. (It can't be blocked as long as defending player controls an Island.)

## Tibalt's Trickery
{1}{R} — Instant — rare
Counter target spell. Choose 1, 2, or 3 at random. Its controller mills that many cards, then exiles cards from the top of their library until they exile a nonland card with a different name than that spell. They may cast that card without paying its mana cost. Then they put the exiled cards on the bottom of their library in a random order.

## Timber Paladin
{1}{G} — Artifact Creature — Knight — 1/1 — rare
As long as this creature is enchanted by exactly one Aura, it has base power and toughness 3/3.
As long as this creature is enchanted by exactly two Auras, it has base power and toughness 5/5 and vigilance.
As long as this creature is enchanted by three or more Auras, it has base power and toughness 10/10, vigilance, and trample.

## Gogo, Mysterious Mime
{3}{R} — Legendary Creature — Wizard — 2/2 — rare
At the beginning of combat on your turn, you may have Gogo become a copy of another target creature you control until end of turn, except its name is Gogo, Mysterious Mime. If you do, Gogo and that creature each get +2/+0 and gain haste until end of turn and attack this turn if able.

## Pay No Heed
{W} — Instant — common
Prevent all damage a source of your choice would deal this turn.

## Themberchaud
{4}{R}{R}{R} — Legendary Creature — Dragon — 5/5 — rare
Trample
When Themberchaud enters, he deals X damage to each other creature without flying and each player, where X is the number of Mountains you control.
You may exert Themberchaud as he attacks. When you do, he gains flying until end of turn. (An exerted creature won't untap during your next untap step.)

## Siren Stormtamer
{U} — Creature — Siren Pirate Wizard — 1/1 — uncommon
Flying
{U}, Sacrifice this creature: Counter target spell or ability that targets you or a creature you control.

## Circle of Power
{3}{B} — Sorcery — uncommon
You draw two cards and you lose 2 life. Create a 0/1 black Wizard creature token with "Whenever you cast a noncreature spell, this token deals 1 damage to each opponent."
Wizards you control get +1/+0 and gain lifelink until end of turn.

## Bonded Construct
{1} — Artifact Creature — Construct — 2/1 — common
This creature can't attack alone.

## Boss Uramon, Shadow's Reach
{3}{B} — Legendary Creature — Human Rogue — 2/2 — rare
Shadow (This creature can block or be blocked by only creatures with shadow.)
Attacking Ninjas and Rogues you control have deathtouch.
Whenever one or more Ninjas and/or Rogues you control deal combat damage to a player, create a 1/1 black Rat Rogue creature token.

## Charge of the Mites
{2}{W} — Instant — common
Choose one —
• Charge of the Mites deals damage equal to the number of creatures you control to target creature or planeswalker.
• Create two 1/1 colorless Phyrexian Mite artifact creature tokens with toxic 1 and "This token can't block." (Players dealt combat damage by them also get a poison counter.)

## Bone to Ash
{2}{U}{U} — Instant — common
Counter target creature spell.
Draw a card.

## The Caretaker
{5}{U} — Legendary Creature — Elemental — 5/6 — rare
Vigilance, ward {2}
At the beginning of each end step, if you faced a dilemma this turn, target opponent exiles cards from the top of their library until they exile a nonland card. You may cast that card without paying its mana cost. (You face a dilemma as you choose one or more modes for a spell or ability.)

## Timeline Inquiry
{3}{U} — Instant — uncommon
Teamwork 2 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 2 or more.)
Draw three cards. Then discard a card unless this spell was cast using teamwork.

## Dwarven Pony
{R} — Creature — Horse — 1/1 — rare
{1}{R}, {T}: Target Dwarf creature gains mountainwalk until end of turn. (It can't be blocked as long as defending player controls a Mountain.)

## Broodmate Dragon
{3}{B}{R}{G} — Creature — Dragon — 4/4 — rare
Flying
When this creature enters, create a 4/4 red Dragon creature token with flying.

## Yavimaya Bloomsage // Channel
{2}{G} // {G}{G} — Creature — Dryad Druid // Sorcery — 2/2 — rare
At the beginning of your end step, put a +1/+1 counter on target creature you control. Then if that creature has power 7 or greater, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Until end of turn, any time you could activate a mana ability, you may pay 1 life. If you do, add {C}.

## Conquering Manticore
{4}{R}{R} — Creature — Manticore — 5/5 — rare
Flying
When this creature enters, gain control of target creature an opponent controls until end of turn. Untap that creature. It gains haste until end of turn.

## Shattered Perception
{2}{R} — Sorcery — uncommon
Discard all the cards in your hand, then draw that many cards.
Flashback {5}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Mathemagics
{X}{X}{U}{U} — Sorcery — mythic
Target player draws 2ˣ cards. (2⁰ = 1, 2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16, 2⁵ = 32, and so on.)

## Goblin Bird-Grabber
{1}{R} — Creature — Goblin — 2/1 — common
{R}: This creature gains flying until end of turn. Activate only if you control a creature with flying.

## Permeating Mass
{G} — Creature — Spirit — 1/3 — rare
Whenever this creature deals combat damage to a creature, that creature becomes a copy of this creature.

## Kuldotha Ringleader
{4}{R} — Creature — Giant Berserker — 4/4 — common
Battle cry (Whenever this creature attacks, each other attacking creature gets +1/+0 until end of turn.)
This creature attacks each combat if able.

## Jund Sojourners
{B}{R}{G} — Creature — Lizard Shaman — 3/2 — common
When you cycle this card and when this creature dies, you may have it deal 1 damage to any target.
Cycling {2}{R} ({2}{R}, Discard this card: Draw a card.)

## Arboreal Grazer
{G} — Creature — Sloth Beast — 0/3 — common
Reach
When this creature enters, you may put a land card from your hand onto the battlefield tapped.

## Cackling Prowler
{3}{G} — Creature — Hyena Rogue — 4/3 — common
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
Morbid — At the beginning of your end step, if a creature died this turn, put a +1/+1 counter on this creature.

## Krark-Clan Shaman
{R} — Creature — Goblin Shaman — 1/1 — common
Sacrifice an artifact: This creature deals 1 damage to each creature without flying.

## Lifecrafter's Gift
{3}{G} — Instant — common
Put a +1/+1 counter on target creature, then put a +1/+1 counter on each creature you control with a +1/+1 counter on it.

## Conclave Mentor
{G}{W} — Creature — Centaur Cleric — 2/2 — uncommon
If one or more +1/+1 counters would be put on a creature you control, that many plus one +1/+1 counters are put on that creature instead.
When this creature dies, you gain life equal to its power.

## Diamond Knight
{3} — Artifact Creature — Knight — 1/1 — uncommon
Vigilance (Attacking doesn't cause this creature to tap.)
As this creature enters, choose a color.
Whenever you cast a spell of the chosen color, put a +1/+1 counter on this creature.

## Wondrous Revival
{4}{W}{W} — Sorcery — rare
Return up to three target Hero creature cards from your graveyard to the battlefield.

## Char
{2}{R} — Instant — rare
Char deals 4 damage to any target and 2 damage to you.

## Transcendence
{3}{W}{W}{W} — Enchantment — rare
You don't lose the game for having 0 or less life.
When you have 20 or more life, you lose the game.
Whenever you lose life, you gain 2 life for each 1 life you lost. (Damage dealt to you causes you to lose life.)

## Press the Advantage
{2}{G}{G} — Instant — uncommon
Up to two target creatures each get +2/+2 and gain trample until end of turn.

## Coastal Hornclaw
{4}{U} — Creature — Bird — 3/3 — common
Sacrifice a land: This creature gains flying until end of turn.

## Malevolent Hermit // Benevolent Geist
{1}{U} — Creature — Human Wizard // Creature — Spirit Wizard — 2/1 — rare
{U}, Sacrifice this creature: Counter target noncreature spell unless its controller pays {3}.
Disturb {2}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
Noncreature spells you control can't be countered.
If Benevolent Geist would be put into a graveyard from anywhere, exile it instead.

## Wick's Patrol
{4}{B}{B} — Creature — Rat Warlock — 5/3 — uncommon
When this creature enters, mill three cards. When you do, target creature an opponent controls gets -X/-X until end of turn, where X is the greatest mana value among cards in your graveyard.

## Bronzehide Lion
{G}{W} — Creature — Cat — 3/3 — rare
{G}{W}: This creature gains indestructible until end of turn.
When this creature dies, return it to the battlefield. It's an Aura enchantment with enchant creature you control and "{G}{W}: Enchanted creature gains indestructible until end of turn," and it loses all other abilities.

## Bloodletter of Aclazotz
{1}{B}{B}{B} — Creature — Vampire Demon — 2/4 — mythic
Flying
If an opponent would lose life during your turn, they lose twice that much life instead. (Damage causes loss of life.)

## Nine-Ringed Bo
{3} — Artifact — uncommon
{T}: This artifact deals 1 damage to target Spirit creature. If that creature would die this turn, exile it instead.

## Bog Serpent
{5}{B} — Creature — Serpent — 5/5 — common
This creature can't attack unless defending player controls a Swamp.
When you control no Swamps, sacrifice this creature.

## Jarl of the Forsaken
{3}{B} — Creature — Zombie Cleric — 3/2 — common
Flash
When this creature enters, destroy target creature or planeswalker an opponent controls that was dealt damage this turn.
Foretell {1}{B} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Flowstone Shambler
{2}{R} — Creature — Beast — 2/2 — common
{R}: This creature gets +1/-1 until end of turn.

## Flare of Fortitude
{2}{W}{W} — Instant — rare
You may sacrifice a nontoken white creature rather than pay this spell's mana cost.
Until end of turn, your life total can't change, and permanents you control gain hexproof and indestructible.

## Onyx Goblet
{2}{B} — Artifact — common
{T}: Target player loses 1 life.

## Rootwise Survivor
{3}{G}{G} — Creature — Human Survivor — 3/4 — uncommon
Haste
Survival — At the beginning of your second main phase, if this creature is tapped, put three +1/+1 counters on up to one target land you control. That land becomes a 0/0 Elemental creature in addition to its other types. It gains haste until your next turn.

## Unburden
{1}{B}{B} — Sorcery — common
Target player discards two cards.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Drana, Liberator of Malakir
{1}{B}{B} — Legendary Creature — Vampire Ally — 2/3 — mythic
Flying, first strike
Whenever Drana deals combat damage to a player, put a +1/+1 counter on each attacking creature you control.

## Hidden Cataract
(no cost) — Land — Cave — common
This land enters tapped.
{T}: Add {U}.
{4}{U}, {T}, Sacrifice this land: Discover 4. Activate only as a sorcery. (Exile cards from the top of your library until you exile a nonland card with mana value 4 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Deepwood Ghoul
{2}{B} — Creature — Zombie — 2/1 — common
Pay 2 life: Regenerate this creature.

## Ishi-Ishi, Akki Crackshot
{1}{R} — Legendary Creature — Goblin Warrior — 1/1 — rare
Whenever an opponent casts a Spirit or Arcane spell, Ishi-Ishi deals 2 damage to that player.

## Infiltrator's Magemark
{2}{U} — Enchantment — Aura — common
Enchant creature
Creatures you control that are enchanted get +1/+1 and can't be blocked except by creatures with defender.

## Izzet Cluestone
{3} — Artifact — common
{T}: Add {U} or {R}.
{U}{R}, {T}, Sacrifice this artifact: Draw a card.

## Vraska, Regal Gorgon
{5}{B}{G} — Legendary Planeswalker — Vraska — mythic
+2: Put a +1/+1 counter on up to one target creature. That creature gains menace until end of turn.
−3: Destroy target creature.
−10: For each creature card in your graveyard, put a +1/+1 counter on each creature you control.

## Mysterio's Phantasm
{1}{U} — Creature — Illusion Villain — 1/3 — common
Flying, vigilance
Whenever this creature attacks, mill a card. (Put the top card of your library into your graveyard.)

## Forsworn Paladin
{B} — Creature — Human Knight — 1/1 — rare
Menace
{1}{B}, {T}, Pay 1 life: Create a Treasure token.
{2}{B}: Target creature gets +2/+0 until end of turn. If mana from a Treasure was spent to activate this ability, that creature also gains deathtouch until end of turn.

## Gideon Jura
{3}{W}{W} — Legendary Planeswalker — Gideon — mythic
+2: During target opponent's next turn, creatures that player controls attack Gideon Jura if able.
−2: Destroy target tapped creature.
0: Until end of turn, Gideon Jura becomes a 6/6 Human Soldier creature that's still a planeswalker. Prevent all damage that would be dealt to him this turn.

## Eivor, Battle-Ready
{3}{R}{W} — Legendary Creature — Human Assassin Warrior — 5/5 — mythic
Vigilance (Attacking doesn't cause this creature to tap.)
Haste (This creature can attack as soon as it comes under your control.)
Whenever Eivor attacks, it deals damage equal to the number of Equipment you control to each opponent.

## Graveyard Shovel
{2} — Artifact — uncommon
{2}, {T}: Target player exiles a card from their graveyard. If it's a creature card, you gain 2 life.

## Baral's Expertise
{3}{U}{U} — Sorcery — rare
Return up to three target artifacts and/or creatures to their owners' hands.
You may cast a spell with mana value 4 or less from your hand without paying its mana cost.

## Pieces of the Puzzle
{2}{U} — Sorcery — common
Reveal the top five cards of your library. Put up to two instant and/or sorcery cards from among them into your hand and the rest into your graveyard.

## Overgrown Estate
{W}{B}{G} — Enchantment — rare
Sacrifice a land: You gain 3 life.

## Tourach's Gate
{1}{B}{B} — Enchantment — Aura — rare
Enchant land you control
Sacrifice a Thrull: Put three time counters on this Aura.
At the beginning of your upkeep, remove a time counter from this Aura. If there are no time counters on this Aura, sacrifice it.
Tap enchanted land: Attacking creatures you control get +2/-1 until end of turn. Activate only if enchanted land is untapped.

## Loreseeker's Stone
{6} — Artifact — uncommon
{3}, {T}: Draw three cards. This ability costs {1} more to activate for each card in your hand.

## Wipe Clean
{1}{W} — Instant — common
Exile target enchantment.
Cycling {3} ({3}, Discard this card: Draw a card.)

## Juniper Order Ranger
{3}{G}{W} — Creature — Human Knight Ranger — 2/4 — uncommon
Whenever another creature you control enters, put a +1/+1 counter on that creature and a +1/+1 counter on this creature.

## Technomancer
{5}{B}{B} — Artifact Creature — Necron Wizard — 5/1 — rare
When this creature enters, mill three cards, then return any number of artifact creature cards with total mana value 6 or less from your graveyard to the battlefield.

## Traitorous Blood
{1}{R}{R} — Sorcery — common
Gain control of target creature until end of turn. Untap it. It gains trample and haste until end of turn.

## Yuna, Hope of Spira
{3}{G}{W} — Legendary Creature — Human Cleric — 3/5 — mythic
During your turn, Yuna and enchantment creatures you control have trample, lifelink, and ward {2}.
At the beginning of your end step, return up to one target enchantment card from your graveyard to the battlefield with a finality counter on it. (If a permanent with a finality counter on it would be put into a graveyard from the battlefield, exile it instead.)

## Craterhoof Behemoth
{5}{G}{G}{G} — Creature — Beast — 5/5 — mythic
Haste
When this creature enters, creatures you control gain trample and get +X/+X until end of turn, where X is the number of creatures you control.

## Stinging Barrier
{2}{U}{U} — Creature — Wall — 0/4 — common
Defender (This creature can't attack.)
{U}, {T}: This creature deals 1 damage to any target.

## Grim Poppet
{7} — Artifact Creature — Scarecrow — 4/4 — rare
This creature enters with three -1/-1 counters on it.
Remove a -1/-1 counter from this creature: Put a -1/-1 counter on another target creature.

## Clever Lumimancer
{W} — Creature — Human Wizard — 0/1 — uncommon
Magecraft — Whenever you cast or copy an instant or sorcery spell, this creature gets +2/+2 until end of turn.

## Demon's Disciple
{2}{B} — Creature — Human Cleric — 3/1 — common
When this creature enters, each player sacrifices a creature or planeswalker of their choice.

## Lead-Belly Chimera
{4} — Artifact Creature — Chimera — 2/2 — uncommon
Trample
Sacrifice this creature: Put a +2/+2 counter on target Chimera creature. It gains trample. (This effect lasts indefinitely.)

## Agent of Masks
{3}{W}{B} — Creature — Human Advisor — 2/3 — uncommon
At the beginning of your upkeep, each opponent loses 1 life. You gain life equal to the life lost this way.

## Denry Klin, Editor in Chief
{2}{W}{U} — Legendary Creature — Cat Advisor — 2/2 — rare
Denry Klin enters with your choice of a +1/+1, first strike, or vigilance counter on it.
Whenever a nontoken creature you control enters, if Denry Klin has counters on it, put the same number of each kind of counter on that creature.

## Pulsating Illusion
{4}{U} — Creature — Illusion — 0/1 — uncommon
Flying
Discard a card: This creature gets +4/+4 until end of turn. Activate only once each turn.

## Teacher's Pest
{B}{G} — Creature — Skeleton Pest — 1/1 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Whenever this creature attacks, you gain 1 life.
{B}{G}: Return this card from your graveyard to the battlefield tapped.

## Rampage of the Valkyries
{3}{W}{B} — Enchantment — uncommon
When this enchantment enters, create a 4/4 white Angel creature token with flying and vigilance.
Whenever an Angel you control dies, each other player sacrifices a creature of their choice.

## King Narfi's Betrayal
{1}{U}{B} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Each player mills four cards. Then you may exile a creature or planeswalker card from each graveyard.
II, III — Until end of turn, you may cast spells from among cards exiled with this Saga, and you may spend mana as though it were mana of any color to cast those spells.

## Culvert Ambusher
{3}{G}{G} — Creature — Wurm Horror — 4/5 — uncommon
When this creature enters or is turned face up, target creature blocks this turn if able.
Disguise {4}{G} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

## Bonfire of the Damned
{X}{X}{R} — Sorcery — mythic
Bonfire of the Damned deals X damage to target player or planeswalker and each creature that player or that planeswalker's controller controls.
Miracle {X}{R} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

## Khârn the Betrayer
{3}{R} — Legendary Creature — Astartes Berserker — 5/1 — rare
Berzerker — Khârn the Betrayer attacks or blocks each combat if able.
Sigil of Corruption — When you lose control of Khârn the Betrayer, draw two cards.
The Betrayer — If damage would be dealt to Khârn the Betrayer, prevent that damage and an opponent of your choice gains control of it.

## Blighted Fen
(no cost) — Land — uncommon
{T}: Add {C}.
{4}{B}, {T}, Sacrifice this land: Target opponent sacrifices a creature of their choice.

## Fighting Chance
{R} — Instant — rare
For each blocking creature, flip a coin. If you win the flip, prevent all combat damage that would be dealt by that creature this turn.

## Lightning Axe
{R} — Instant — uncommon
As an additional cost to cast this spell, discard a card or pay {5}.
Lightning Axe deals 5 damage to target creature.

## Giant Slug
{1}{B} — Creature — Slug — 1/1 — common
{5}: At the beginning of your next upkeep, choose a basic land type. This creature gains landwalk of the chosen type until the end of that turn. (It can't be blocked as long as defending player controls a land of that type.)

## Tezzeret, Agent of Bolas
{2}{U}{B} — Legendary Planeswalker — Tezzeret — mythic
+1: Look at the top five cards of your library. You may reveal an artifact card from among them and put it into your hand. Put the rest on the bottom of your library in any order.
−1: Target artifact becomes an artifact creature with base power and toughness 5/5.
−4: Target player loses X life and you gain X life, where X is twice the number of artifacts you control.

## Kjeldoran Knight
{W}{W} — Creature — Human Knight — 1/1 — rare
Banding (Any creatures with banding, and up to one without, can attack in a band. Bands are blocked as a group. If any creatures with banding you control are blocking or being blocked by a creature, you divide that creature's combat damage, not its controller, among any of the creatures it's being blocked by or is blocking.)
{1}{W}: This creature gets +1/+0 until end of turn.
{W}{W}: This creature gets +0/+2 until end of turn.

## Lithomantic Barrage
{R} — Sorcery — uncommon
This spell can't be countered.
Lithomantic Barrage deals 1 damage to target creature or planeswalker. It deals 5 damage instead if that target is white and/or blue.

## Elemental Teachings
{4}{G} — Instant — Lesson — rare
Search your library for up to four land cards with different names and reveal them. An opponent chooses two of those cards. Put the chosen cards into your graveyard and the rest onto the battlefield tapped, then shuffle.

## Flamespeaker's Will
{R} — Enchantment — Aura — common
Enchant creature you control
Enchanted creature gets +1/+1.
Whenever enchanted creature deals combat damage to a player, you may sacrifice this Aura. If you do, destroy target artifact.

## Scoria Wurm
{4}{R} — Creature — Wurm — 7/7 — rare
At the beginning of your upkeep, flip a coin. If you lose the flip, return this creature to its owner's hand.

## Cybermat
{2} — Artifact Creature — Robot — 2/1 — uncommon
Skulk (This creature can't be blocked by creatures with greater power.)
Whenever this creature attacks and isn't blocked, it gets +X/+0 until end of turn, where X is the number of attacking artifact creatures.

## Mavinda, Students' Advocate
{2}{W} — Legendary Creature — Bird Advisor — 2/3 — mythic
Flying
{0}: You may cast target instant or sorcery card from your graveyard this turn. If that spell doesn't target a creature you control, it costs {8} more to cast this way. If that spell would be put into your graveyard, exile it instead. Activate only once each turn. (You still pay the spell's costs. Timing rules for the spell still apply.)

## Whiskerquill Scribe
{1}{R} — Creature — Mouse Citizen — 2/2 — common
Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, you may discard a card. If you do, draw a card.

## Fear of Being Hunted
{1}{R}{R} — Enchantment Creature — Nightmare — 4/2 — uncommon
Haste
This creature must be blocked if able.

## Verdant Automaton
{2} — Artifact Creature — Construct — 1/2 — common
{3}{G}: Put a +1/+1 counter on this creature.

## Dire Wolves
{2}{G} — Creature — Wolf — 2/2 — common
This creature has banding as long as you control a Plains. (Any creatures with banding, and up to one without, can attack in a band. Bands are blocked as a group. If any creatures with banding you control are blocking or being blocked by a creature, you divide that creature's combat damage, not its controller, among any of the creatures it's being blocked by or is blocking.)

## Spidery Grasp
{2}{G} — Instant — common
Untap target creature. It gets +2/+4 and gains reach until end of turn. (It can block creatures with flying.)

## Subgoyf
{1}{U} — Artifact Creature — Lhurgoyf — */1+* — rare
Subgoyf's power and toughness are each equal to the number of different subtypes other than creature types among cards in all graveyards and its toughness is equal to that number plus 1. (Subtypes include but are absolutely not limited to: Plains, Equipment, Aura, Arcane, Jace, Curse, Urza's, Ulamog's, etc.)

## Headless Rider
{2}{B} — Creature — Zombie — 3/1 — rare
Whenever this creature or another nontoken Zombie you control dies, create a 2/2 black Zombie creature token.

## Complete Disregard
{2}{B} — Instant — common
Devoid (This card has no color.)
Exile target creature with power 3 or less.

## Garza Zol, Plague Queen
{4}{U}{B}{R} — Legendary Creature — Vampire Noble — 5/5 — rare
Flying, haste
Whenever a creature dealt damage by Garza Zol this turn dies, put a +1/+1 counter on Garza Zol.
Whenever Garza Zol deals combat damage to a player, you may draw a card.

## Ghitu Slinger
{2}{R} — Creature — Human Nomad — 2/2 — uncommon
Echo {2}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature enters, it deals 2 damage to any target.

## Bonepicker Skirge
{2}{B} — Creature — Phyrexian Imp — 2/2 — common
Flying
Corrupted — As long as an opponent has three or more poison counters, this creature has deathtouch and lifelink.

## Talisman of Conviction
{2} — Artifact — uncommon
{T}: Add {C}.
{T}: Add {R} or {W}. This artifact deals 1 damage to you.

## Sunrise Sovereign
{5}{R} — Creature — Giant Warrior — 5/5 — rare
Other Giant creatures you control get +2/+2 and have trample.

## Soulscour
{7}{W}{W}{W} — Sorcery — rare
Destroy all nonartifact permanents.

## Mirko, Obsessive Theorist
{1}{U}{B} — Legendary Creature — Vampire Detective — 1/3 — mythic
Flying, vigilance
Whenever you surveil, put a +1/+1 counter on Mirko.
At the beginning of your end step, you may return target creature card with power less than Mirko's from your graveyard to the battlefield with a finality counter on it. (If it would die, exile it instead.)

## Sylvan Yeti
{2}{G}{G} — Creature — Yeti — */4 — rare
Sylvan Yeti's power is equal to the number of cards in your hand.

## Tzaangor Shaman
{2}{U}{R} — Creature — Mutant Shaman — 3/3 — rare
Flying
Sorcerous Elixir — Whenever this creature deals combat damage to a player, copy the next instant or sorcery spell you cast this turn when you cast it. You may choose new targets for the copy.

## Groundbreaker
{G}{G}{G} — Creature — Elemental — 6/1 — rare
Trample, haste
At the beginning of the end step, sacrifice this creature.

## Gilt-Blade Prowler
{2}{B} — Creature — Human Rogue — 2/3 — common
{1}, {T}, Pay 1 life: Draw a card. Activate only if you've discarded a card this turn.

## Baloth Cage Trap
{3}{G}{G} — Instant — Trap — uncommon
If an opponent had an artifact enter the battlefield under their control this turn, you may pay {1}{G} rather than pay this spell's mana cost.
Create a 4/4 green Beast creature token.

## Goro-Goro and Satoru
{U}{B}{R} — Legendary Creature — Goblin Human — 3/4 — mythic
Whenever one or more creatures you control that entered this turn deal combat damage to a player, create a 5/5 red Dragon Spirit creature token with flying.
{1}{R}: Creatures you control gain haste until end of turn.

## Tooth of Chiss-Goria
{3} — Artifact — common
Flash
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
{T}: Target creature gets +1/+0 until end of turn.

## Blood Reckoning
{3}{B} — Enchantment — uncommon
Whenever a creature attacks you or a planeswalker you control, that creature's controller loses 1 life.

## Kurbis, Harvest Celebrant
{X}{G}{G} — Legendary Creature — Treefolk — 0/0 — rare
Kurbis enters with a number of +1/+1 counters on it equal to the amount of mana spent to cast it.
Remove a +1/+1 counter from Kurbis: Prevent all damage that would be dealt this turn to another target creature with a +1/+1 counter on it.

## Read the Tides
{5}{U} — Sorcery — common
Choose one —
• Draw three cards.
• Return up to two target creatures to their owners' hands.

## Warren Warleader
{2}{W}{W} — Creature — Rabbit Knight — 4/4 — mythic
Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
Whenever you attack, choose one —
• Create a 1/1 white Rabbit creature token that's tapped and attacking.
• Attacking creatures you control get +1/+1 until end of turn.

## Sky Hussar
{3}{W}{U} — Creature — Human Knight — 4/3 — uncommon
Flying
When this creature enters, untap all creatures you control.
Forecast — Tap two untapped white and/or blue creatures you control, Reveal this card from your hand: Draw a card. (Activate only during your upkeep and only once each turn.)

## Red Room Recruit
{1}{B} — Creature — Human Spy Villain — 1/2 — common
When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

## The Mana Rig
{3} — Legendary Artifact — mythic
Whenever you cast a multicolored spell, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
{X}{X}{X}, {T}: Look at the top X cards of your library. Put up to two of them into your hand and the rest on the bottom of your library in a random order.

## Puppeteer Clique
{3}{B}{B} — Creature — Faerie Wizard — 3/2 — rare
Flying
When this creature enters, put target creature card from an opponent's graveyard onto the battlefield under your control. It gains haste. At the beginning of your next end step, exile it.
Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Neurok Replica
{3} — Artifact Creature — Wizard — 1/4 — common
{1}{U}, Sacrifice this creature: Return target creature to its owner's hand.

## Hawkeye's Bow
{R} — Artifact — Equipment — common
Equipped creature gets +1/+0 and has reach.
Whenever equipped creature becomes tapped, it deals 1 damage to each opponent.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Grimoire Thief
{U}{U} — Creature — Merfolk Rogue — 2/2 — rare
Whenever this creature becomes tapped, exile the top three cards of target opponent's library face down.
You may look at cards exiled with this creature.
{U}, Sacrifice this creature: Turn all cards exiled with this creature face up. Counter all spells with those names.

## Madame Null, Power Broker
{2}{B} — Legendary Creature — Demon Advisor — 1/3 — rare
Deathtouch
Whenever another creature you control enters, you may pay life equal to its power. If you do, put that many +1/+1 counters on it.

## Valorous Charge
{1}{W}{W} — Sorcery — uncommon
White creatures get +2/+0 until end of turn.

## Collective Drone
{1}{B} — Artifact Creature — Borg — */2 — uncommon
Collective Drone's power is equal to the number of artifact creatures you control.

## Braids, Arisen Nightmare
{1}{B}{B} — Legendary Creature — Nightmare — 3/3 — rare
At the beginning of your end step, you may sacrifice an artifact, creature, enchantment, land, or planeswalker. If you do, each opponent may sacrifice a permanent of their choice that shares a card type with it. For each opponent who doesn't, that player loses 2 life and you draw a card.

## Trap Essence
{G}{U}{R} — Instant — rare
Counter target creature spell. Put two +1/+1 counters on up to one target creature.

## Pyromancer Ascension
{1}{R} — Enchantment — rare
Whenever you cast an instant or sorcery spell that has the same name as a card in your graveyard, you may put a quest counter on this enchantment.
Whenever you cast an instant or sorcery spell while this enchantment has two or more quest counters on it, you may copy that spell. You may choose new targets for the copy.

## Mages' Contest
{1}{R}{R} — Instant — rare
You and target spell's controller bid life. You start the bidding with a bid of 1. In turn order, each player may top the high bid. The bidding ends if the high bid stands. The high bidder loses life equal to the high bid. If you win the bidding, counter that spell.

## Whirler Rogue
{2}{U}{U} — Creature — Human Rogue Artificer — 2/2 — uncommon
When this creature enters, create two 1/1 colorless Thopter artifact creature tokens with flying.
Tap two untapped artifacts you control: Target creature can't be blocked this turn.

## Blossom Prancer
{3}{G}{G} — Creature — Spirit — 4/4 — uncommon
Reach
When this creature enters, look at the top five cards of your library. You may reveal a creature or enchantment card from among them and put it into your hand. Put the rest on the bottom of your library in a random order. If you didn't put a card into your hand this way, you gain 4 life.

## Phoenix Fleet Airship
{2}{B}{B} — Artifact — Vehicle — 4/4 — mythic
Flying
At the beginning of your end step, if you sacrificed a permanent this turn, create a token that's a copy of this Vehicle.
As long as you control eight or more permanents named Phoenix Fleet Airship, this Vehicle is an artifact creature.
Crew 1

## Summons of Saruman
{X}{U}{R} — Sorcery — rare
Amass Orcs X. Mill X cards. You may cast an instant or sorcery spell with mana value X or less from among them without paying its mana cost. (To amass Orcs X, put X +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)
Flashback—{3}{U}{R}, Exile X cards from your graveyard.

## Arcane Infusion
{U}{R} — Instant — uncommon
Look at the top four cards of your library. You may reveal an instant or sorcery card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
Flashback {3}{U}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Patchwork Gnomes
{3} — Artifact Creature — Gnome — 2/1 — uncommon
Discard a card: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Burning Oil
{1}{R} — Instant — uncommon
Burning Oil deals 3 damage to target attacking or blocking creature.
Flashback {3}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Ambuscade Shaman
{2}{B} — Creature — Orc Shaman — 2/2 — uncommon
Whenever this creature or another creature you control enters, that creature gets +2/+2 until end of turn.
Dash {3}{B} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

## Jace's Projection
{2}{U}{U} — Creature — Wizard Illusion — 2/2 — uncommon
Whenever you draw a card, put a +1/+1 counter on this creature.
{3}{U}: Put a loyalty counter on target Jace planeswalker.

## Miasma Demon
{4}{B}{B} — Creature — Demon — 5/4 — uncommon
Flying
When this creature enters, you may discard any number of cards. When you do, up to that many target creatures each get -2/-2 until end of turn.

## Wheel and Deal
{3}{U} — Instant — rare
Any number of target opponents each discard their hands, then draw seven cards.
Draw a card.

## Spoils of Evil
{2}{B} — Instant — rare
For each artifact or creature card in target opponent's graveyard, add {C} and you gain 1 life.

## Regal Bloodlord
{3}{W}{B} — Creature — Vampire Soldier — 2/4 — uncommon
Flying
At the beginning of each end step, if you gained life this turn, create a 1/1 black Bat creature token with flying.

## Dimir Signet
{2} — Artifact — uncommon
{1}, {T}: Add {U}{B}.

## Trailtracker Scout
{1}{G} — Creature — Raccoon Scout — 1/3 — rare
{T}: Add one mana of any color.
Whenever you expend 8, return up to one target permanent card from your graveyard to your hand. (You expend 8 as you spend your eighth total mana to cast spells during a turn.)

## Swift Justice
{W} — Instant — common
Until end of turn, target creature gets +1/+0 and gains first strike and lifelink.

## Sonic Shrieker
{2}{R}{W}{B} — Creature — Dragon — 4/4 — uncommon
Flying
When this creature enters, it deals 2 damage to any target and you gain 2 life. If a player is dealt damage this way, they discard a card.

## Brine Comber // Brinebound Gift
{1}{W}{U} — Creature — Spirit // Enchantment — Aura — 1/1 — uncommon
Whenever this creature enters or becomes the target of an Aura spell, create a 1/1 white Spirit creature token with flying.
Disturb {W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
Whenever this Aura enters or enchanted creature becomes the target of an Aura spell, create a 1/1 white Spirit creature token with flying.
If this Aura would be put into a graveyard from anywhere, exile it instead.

## Forbidden Alchemy
{2}{U} — Instant — common
Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard.
Flashback {6}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Orbs of Warding
{5} — Artifact — rare
You have hexproof. (You can't be the target of spells or abilities your opponents control.)
If a creature would deal damage to you, prevent 1 of that damage.

## Eiganjo Free-Riders
{3}{W} — Creature — Human Soldier — 3/4 — uncommon
Flying
At the beginning of your upkeep, return a white creature you control to its owner's hand.

## Coastal Wizard
{2}{U}{U} — Creature — Human Wizard — 1/1 — rare
{T}: Return this creature and another target creature to their owners' hands. Activate only during your turn, before attackers are declared.

## Inescapable Brute
{5}{R} — Creature — Giant Warrior — 3/3 — common
Wither (This deals damage to creatures in the form of -1/-1 counters.)
This creature must be blocked if able.

## Nuka-Nuke Launcher
{2} — Artifact — Equipment — rare
Equipped creature gets +3/+0 and has intimidate. (It can't be blocked except by artifact creatures and/or creatures that share a color with it.)
Whenever equipped creature attacks, until the end of defending player's next turn, that player gets two rad counters whenever they cast a spell.
Equip {3}

## Righteousness
{W} — Instant — uncommon
Target blocking creature gets +7/+7 until end of turn.

## Elspeth, Undaunted Hero
{2}{W}{W}{W} — Legendary Planeswalker — Elspeth — mythic
+2: Put a +1/+1 counter on each of up to two target creatures.
−2: Search your library and/or graveyard for a card named Sunlit Hoplite and put it onto the battlefield. If you search your library this way, shuffle.
−8: Until end of turn, creatures you control gain flying and get +X/+X, where X is your devotion to white.

## Herald of Anguish
{5}{B}{B} — Creature — Demon — 5/5 — mythic
Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
Flying
At the beginning of your end step, each opponent discards a card.
{1}{B}, Sacrifice an artifact: Target creature gets -2/-2 until end of turn.

## Boon of Safety
{W} — Instant — common
Put a shield counter on target creature. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)
Scry 1.

## Play with Fire
{R} — Instant — uncommon
Play with Fire deals 2 damage to any target. If a player is dealt damage this way, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Pack's Betrayal
{2}{R} — Sorcery — common
Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. If you control a Wolf or Werewolf, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Cower in Fear
{1}{B}{B} — Instant — common
Creatures your opponents control get -1/-1 until end of turn.

## Brain Gorgers
{3}{B} — Creature — Zombie — 4/2 — common
When you cast this spell, any player may sacrifice a creature of their choice. If a player does, counter Brain Gorgers.
Madness {1}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Leyline of Resonance
{2}{R}{R} — Enchantment — rare
If this card is in your opening hand, you may begin the game with it on the battlefield.
Whenever you cast an instant or sorcery spell that targets only a single creature you control, copy that spell. You may choose new targets for the copy.

## Runed Halo
{W}{W} — Enchantment — rare
As this enchantment enters, choose a card name.
You have protection from the chosen card name. (You can't be targeted, dealt damage, or enchanted by anything with that name.)

## Seize the Secrets
{2}{U} — Sorcery — common
This spell costs {1} less to cast if you've committed a crime this turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)
Draw two cards.

## Utopia Sprawl
{G} — Enchantment — Aura — uncommon
Enchant Forest
As this Aura enters, choose a color.
Whenever enchanted Forest is tapped for mana, its controller adds an additional one mana of the chosen color.

## Kashi-Tribe Elite
{1}{G}{G} — Creature — Snake Warrior — 2/3 — uncommon
Legendary Snakes you control have shroud. (They can't be the targets of spells or abilities.)
Whenever this creature deals combat damage to a creature, tap that creature and it doesn't untap during its controller's next untap step.

## Sorcerous Squall
{6}{U}{U}{U} — Sorcery — rare
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Target opponent mills nine cards, then you may cast an instant or sorcery spell from that player's graveyard without paying its mana cost. If that spell would be put into a graveyard, exile it instead.

## Jenova, Ancient Calamity
{2}{B}{G} — Legendary Creature — Alien — 1/5 — rare
At the beginning of combat on your turn, put a number of +1/+1 counters equal to Jenova's power on up to one other target creature. That creature becomes a Mutant in addition to its other types.
Whenever a Mutant you control dies during your turn, you draw cards equal to its power.

## Drowned Secrets
{1}{U} — Enchantment — rare
Whenever you cast a blue spell, target player mills two cards.

## Skeleton Crew
{3}{B} — Creature — Skeleton Pirate — 3/3 — rare
Each other creature you control that's a Skeleton or Pirate gets +1/+1.
Whenever one or more creature cards leave your graveyard, create a 2/2 black Skeleton Pirate creature token. (This ability triggers only from the battlefield.)
{5}{B}: Return this card from your graveyard to the battlefield tapped.

## Explosive Revelation
{3}{R}{R} — Sorcery — uncommon
Choose any target. Reveal cards from the top of your library until you reveal a nonland card. Explosive Revelation deals damage equal to that card's mana value to that permanent or player. Put the nonland card into your hand and the rest on the bottom of your library in any order.

## Temporal Isolation
{1}{W} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature has shadow. (It can block or be blocked by only creatures with shadow.)
Prevent all damage that would be dealt by enchanted creature.

## Back for More
{4}{B}{G} — Instant — uncommon
Return target creature card from your graveyard to the battlefield. When you do, it fights up to one target creature you don't control. (Each deals damage equal to its power to the other.)

## Fulminator Mage
{1}{B/R}{B/R} — Creature — Elemental Shaman — 2/2 — rare
Sacrifice this creature: Destroy target nonbasic land.

## Weight of the Underworld
{3}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -3/-2.

## Haunting Imitation
{2}{U} — Sorcery — rare
Each player reveals the top card of their library. For each creature card revealed this way, create a token that's a copy of that card, except it's 1/1, it's a Spirit in addition to its other types, and it has flying. If no creature cards were revealed this way, return Haunting Imitation to its owner's hand.

## Topan Ascetic
{2}{G} — Creature — Human Monk — 2/2 — uncommon
Tap an untapped creature you control: This creature gets +1/+1 until end of turn.

## Kilnmouth Dragon
{5}{R}{R} — Creature — Dragon — 5/5 — rare
Amplify 3 (As this creature enters, put three +1/+1 counters on it for each Dragon card you reveal in your hand.)
Flying
{T}: This creature deals damage equal to the number of +1/+1 counters on it to any target.

## Plaxmanta
{1}{U} — Creature — Beast — 2/2 — uncommon
Flash
When this creature enters, creatures you control gain shroud until end of turn. (They can't be the targets of spells or abilities.)
When this creature enters, sacrifice it unless {G} was spent to cast it.

## Eternal Dominion
{7}{U}{U}{U} — Sorcery — rare
Search target opponent's library for an artifact, creature, enchantment, or land card. Put that card onto the battlefield under your control. Then that player shuffles.
Epic (For the rest of the game, you can't cast spells. At the beginning of each of your upkeeps, copy this spell except for its epic ability. You may choose a new target for the copy.)

## Smuggler's Surprise
{G} — Instant — rare
Spree (Choose one or more additional costs.)
+ {2} — Mill four cards. You may put up to two creature and/or land cards from among the milled cards into your hand.
+ {4}{G} — You may put up to two creature cards from your hand onto the battlefield.
+ {1} — Creatures you control with power 4 or greater gain hexproof and indestructible until end of turn.

## Nine-Tail White Fox
{2}{U} — Creature — Fox Spirit — 2/2 — common
Whenever this creature deals combat damage to a player, draw a card.

## Arrow Volley Trap
{3}{W}{W} — Instant — Trap — uncommon
If four or more creatures are attacking, you may pay {1}{W} rather than pay this spell's mana cost.
Arrow Volley Trap deals 5 damage divided as you choose among any number of target attacking creatures.

## White Lotus Reinforcements
{1}{G}{W} — Creature — Human Soldier Ally — 2/3 — uncommon
Vigilance
Other Allies you control get +1/+1.

## Nyxborn Eidolon
{1}{B} — Enchantment Creature — Spirit — 2/1 — common
Bestow {4}{B} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Enchanted creature gets +2/+1.

## Gamma Grotesque
{2}{G} — Creature — Gamma Horror Villain — 3/3 — rare
Vigilance (Attacking doesn't cause this creature to tap.)
Power-up — {4}{G}{G}: Put three +1/+1 counters on this creature. Then draw a card for each creature you control with a counter on it. (Activate each power-up ability only once. Reduce the cost by its mana cost if it entered this turn.)

## Strefan, Maurer Progenitor
{2}{B}{R} — Legendary Creature — Vampire Noble — 3/2 — mythic
Flying
At the beginning of your end step, create a Blood token for each player who lost life this turn.
Whenever Strefan attacks, you may sacrifice two Blood tokens. If you do, you may put a Vampire card from your hand onto the battlefield tapped and attacking. It gains indestructible until end of turn.

## Virtue of Courage // Embereth Blaze
{3}{R}{R} // {1}{R} — Enchantment // Instant — Adventure — mythic
Whenever a source you control deals noncombat damage to an opponent, you may exile that many cards from the top of your library. You may play those cards this turn. // Embereth Blaze deals 2 damage to any target. (Then exile this card. You may cast the enchantment later from exile.)

## Angel of Salvation
{6}{W}{W} — Creature — Angel — 5/5 — rare
Flash; convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Flying
When this creature enters, prevent the next 5 damage that would be dealt this turn to any number of targets, divided as you choose.

## Caverns of Despair
{2}{R}{R} — World Enchantment — rare
No more than two creatures can attack each combat.
No more than two creatures can block each combat.

## Dire Fleet Captain
{B}{R} — Creature — Orc Pirate — 2/2 — uncommon
Whenever this creature attacks, it gets +1/+1 until end of turn for each other attacking Pirate.

## Path of Annihilation
{3}{G} — Enchantment — uncommon
Devoid (This card has no color.)
When this enchantment enters, create two 0/1 colorless Eldrazi Spawn creature tokens with "Sacrifice this token: Add {C}."
Eldrazi you control have "{T}: Add one mana of any color."
Whenever you cast a creature spell with mana value 7 or greater, you gain 4 life.

## Cavalcade of Calamity
{1}{R} — Enchantment — uncommon
Whenever a creature you control with power 1 or less attacks, this enchantment deals 1 damage to the player or planeswalker that creature is attacking.

## Temple Thief
{1}{B} — Creature — Human Rogue — 2/2 — common
This creature can't be blocked by enchanted creatures or enchantment creatures.

## Animal Attendant
{1}{G} — Creature — Human Citizen — 2/2 — uncommon
{T}: Add one mana of any color. If that mana is spent to cast a non-Human creature spell, that creature enters with an additional +1/+1 counter on it.

## Headstone
{1}{B} — Instant — common
Exile target card from a graveyard.
Draw a card at the beginning of the next turn's upkeep.

## Dorothea, Vengeful Victim // Dorothea's Retribution
{W}{U} — Legendary Creature — Spirit // Enchantment — Aura — 4/4 — rare
Flying
When Dorothea attacks or blocks, sacrifice it at end of combat.
Disturb {1}{W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
Enchanted creature has "Whenever this creature attacks, create a 4/4 white Spirit creature token with flying that's tapped and attacking. Sacrifice that token at end of combat."
If Dorothea's Retribution would be put into a graveyard from anywhere, exile it instead.

## Scourge of Kher Ridges
{6}{R}{R} — Creature — Dragon — 6/6 — rare
Flying
{1}{R}: This creature deals 2 damage to each creature without flying.
{5}{R}: This creature deals 6 damage to each other creature with flying.

## Bonds of Mortality
{1}{G} — Enchantment — uncommon
When this enchantment enters, draw a card.
{G}: Creatures your opponents control lose hexproof and indestructible until end of turn.

## Hive Mind
{5}{U} — Enchantment — rare
Whenever a player casts an instant or sorcery spell, each other player copies that spell. Each of those players may choose new targets for their copy.

## Rosecot Knight
{4}{W} — Creature — Human Knight — 3/4 — common
Vigilance
When this creature enters, look at the top six cards of your library. You may reveal an artifact or enchantment card from among them and put it into your hand. Put the rest on the bottom of your library in a random order. If you didn't put a card into your hand this way, put a +1/+1 counter on this creature.

## Melira, Sylvok Outcast
{1}{G} — Legendary Creature — Human Scout — 2/2 — rare
You can't get poison counters.
Creatures you control can't have -1/-1 counters put on them.
Creatures your opponents control lose infect.

## Prismatic Omen
{1}{G} — Enchantment — rare
Lands you control are every basic land type in addition to their other types.

## Xathrid Slyblade
{2}{B} — Creature — Human Assassin — 2/1 — uncommon
Hexproof (This creature can't be the target of spells or abilities your opponents control.)
{3}{B}: Until end of turn, this creature loses hexproof and gains first strike and deathtouch. (It deals combat damage before creatures without first strike. Any amount of damage it deals to a creature is enough to destroy it.)

## Palladium Myr
{3} — Artifact Creature — Myr — 2/2 — uncommon
{T}: Add {C}{C}.

## Mage Duel
{2}{G} — Sorcery — common
This spell costs {2} less to cast if you've cast another instant or sorcery spell this turn.
Target creature you control gets +1/+2 until end of turn. Then it fights target creature you don't control. (Each deals damage equal to its power to the other.)

## Goblin Brigand
{1}{R} — Creature — Goblin Warrior — 2/2 — common
This creature attacks each combat if able.

## Abandon Hope
{X}{1}{B} — Sorcery — uncommon
As an additional cost to cast this spell, discard X cards.
Look at target opponent's hand and choose X cards from it. That player discards those cards.

## Drifting Shade
{3}{B} — Creature — Shade — 1/1 — common
Flying
{B}: This creature gets +1/+1 until end of turn.

## Wall of Pine Needles
{3}{G} — Creature — Plant Wall — 3/3 — uncommon
Defender (This creature can't attack.)
{G}: Regenerate this creature.

## Thrumming Stone
{5} — Legendary Artifact — rare
Spells you cast have ripple 4. (Whenever you cast a spell, you may reveal the top four cards of your library. You may cast spells with the same name as that spell from among the revealed cards without paying their mana costs. Put the rest on the bottom of your library.)

## Phyrexian Seedling
{2}{G} — Creature — Phyrexian Plant — 0/0 — rare
Phyrexian Seedling enters the battlefield with a +1/+1 counter on it.
Proliferatelink (Damage dealt by this creature also causes you to proliferate that many times. You proliferate before checking for lethal damage on creatures.)

## Giant-Sized Flying Ant
{3}{U} — Creature — Insect — 3/2 — common
Flash
Flying
When this creature enters, choose one —
• Tap target nonland permanent.
• Untap target nonland permanent.

## A Realm Reborn
{4}{G}{G} — Enchantment — rare
Other permanents you control have "{T}: Add one mana of any color."

## Lightwielder Paladin
{3}{W}{W} — Creature — Human Knight — 4/4 — rare
First strike (This creature deals combat damage before creatures without first strike.)
Whenever this creature deals combat damage to a player, you may exile target black or red permanent that player controls.

## Oasis Gardener
{3} — Artifact Creature — Scarecrow — 2/2 — common
When this creature enters, you gain 2 life.
{T}: Add one mana of any color.

## Autumnal Gloom // Ancient of the Equinox
{2}{G} — Enchantment // Creature — Treefolk — uncommon
{B}: Mill a card.
Delirium — At the beginning of your end step, if there are four or more card types among cards in your graveyard, transform this enchantment. // Trample, hexproof

## Mana Short
{2}{U} — Instant — rare
Tap all lands target player controls and that player loses all unspent mana.

## Gruesome Deformity
{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature has intimidate. (It can't be blocked except by artifact creatures and/or creatures that share a color with it.)

## Mercurial Chemister
{3}{U}{R} — Creature — Human Wizard — 2/3 — rare
{U}, {T}: Draw two cards.
{R}, {T}, Discard a card: This creature deals damage to target creature equal to the discarded card's mana value.

## Merciful Mandate
{1}{W} — Instant — rare
Untap all creatures you control. If it's a combat phase, you may end the combat phase. (Remove all attackers and blockers from combat. Exile all spells and abilities from the stack, including this spell.)

## Lavabelly Sliver
{1}{R}{W} — Creature — Sliver — 2/2 — uncommon
Sliver creatures you control have "When this creature enters, it deals 1 damage to target player or planeswalker and you gain 1 life."

## Howling Mine
{2} — Artifact — rare
At the beginning of each player's draw step, if this artifact is untapped, that player draws an additional card.

## Narcolepsy
{1}{U} — Enchantment — Aura — common
Enchant creature
At the beginning of each upkeep, if enchanted creature is untapped, tap it.

## Kelsinko Ranger
{W} — Creature — Human Ranger — 1/1 — common
{1}{W}: Target green creature gains first strike until end of turn.

## Unflinching Courage
{1}{G}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2 and has trample and lifelink. (Damage dealt by the creature also causes its controller to gain that much life.)

## Might of the Meek
{R} — Instant — common
Target creature gains trample until end of turn. It also gets +1/+0 until end of turn if you control a Mouse.
Draw a card.

## Brigid, Hero of Kinsbaile
{2}{W}{W} — Legendary Creature — Kithkin Archer — 2/3 — rare
First strike
{T}: Brigid deals 2 damage to each attacking or blocking creature target player controls.

## Icatian Infantry
{W} — Creature — Human Soldier — 1/1 — common
{1}: This creature gains first strike until end of turn.
{1}: This creature gains banding until end of turn. (Any creatures with banding, and up to one without, can attack in a band. Bands are blocked as a group. If any creatures with banding you control are blocking or being blocked by a creature, you divide that creature's combat damage, not its controller, among any of the creatures it's being blocked by or is blocking.)

## Simic Manipulator
{1}{U}{U} — Creature — Mutant Wizard — 0/1 — rare
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
{T}, Remove one or more +1/+1 counters from this creature: Gain control of target creature with power less than or equal to the number of +1/+1 counters removed this way.

## Luminescent Rain
{2}{G} — Instant — common
Choose a creature type. You gain 2 life for each permanent you control of that type.

## Fiery Temper
{1}{R}{R} — Instant — uncommon
Fiery Temper deals 3 damage to any target.
Madness {R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Combustion Man
{3}{R}{R} — Legendary Creature — Human Assassin — 4/6 — uncommon
Whenever Combustion Man attacks, destroy target permanent unless its controller has Combustion Man deal damage to them equal to his power.

## Identity Thief
{2}{U}{U} — Creature — Shapeshifter — 0/3 — rare
Whenever this creature attacks, you may exile another target nontoken creature. If you do, this creature becomes a copy of that creature until end of turn. Return the exiled card to the battlefield under its owner's control at the beginning of the next end step.

## Deep Freeze
{2}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature has base power and toughness 0/4, has defender, loses all other abilities, and is a blue Wall in addition to its other colors and types.

## The Fire Crystal
{2}{R}{R} — Legendary Artifact — rare
Red spells you cast cost {1} less to cast.
Creatures you control have haste.
{4}{R}{R}, {T}: Create a token that's a copy of target creature you control. Sacrifice it at the beginning of the next end step.

## Twisted Experiment
{1}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +3/-1.

## Sacellum Godspeaker
{2}{G} — Creature — Elf Druid — 2/2 — rare
{T}: Reveal any number of creature cards with power 5 or greater from your hand. Add {G} for each card revealed this way.

## Opaline Sliver
{1}{W}{U} — Creature — Sliver — 2/2 — uncommon
All Slivers have "Whenever this permanent becomes the target of a spell an opponent controls, you may draw a card."

## Opera Love Song
{1}{R} — Instant — uncommon
Choose one —
• Exile the top two cards of your library. You may play those cards until your next end step.
• One or two target creatures each get +2/+0 until end of turn.

## Darkblast
{B} — Instant — uncommon
Target creature gets -1/-1 until end of turn.
Dredge 3 (If you would draw a card, you may mill three cards instead. If you do, return this card from your graveyard to your hand.)

## Deprive
{U}{U} — Instant — common
As an additional cost to cast this spell, return a land you control to its owner's hand.
Counter target spell.

## Blitzball
{3} — Artifact — common
{T}: Add one mana of any color.
GOOOOAAAALLL! — {T}, Sacrifice this artifact: Draw two cards. Activate only if an opponent was dealt combat damage by a legendary creature this turn.

## Pyrophobia
{1}{R} — Sorcery — common
Pyrophobia deals 3 damage to target creature. Cowards can't block this turn.

## Renewed Faith
{2}{W} — Instant — common
You gain 6 life.
Cycling {1}{W} ({1}{W}, Discard this card: Draw a card.)
When you cycle this card, you may gain 2 life.

## Greatsword
{3} — Artifact — Equipment — uncommon
Equipped creature gets +3/+0.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Keening Apparition
{1}{W} — Creature — Spirit — 2/2 — common
Sacrifice this creature: Destroy target enchantment.

## Surrakar Spellblade
{1}{U}{U} — Creature — Surrakar — 2/1 — rare
Whenever you cast an instant or sorcery spell, you may put a charge counter on this creature.
Whenever this creature deals combat damage to a player, you may draw X cards, where X is the number of charge counters on it.

## Scale the Heights
{2}{G} — Sorcery — common
Put a +1/+1 counter on up to one target creature. You gain 2 life. You may play an additional land this turn.
Draw a card.

## Skycat Sovereign
{W}{U} — Creature — Elemental Cat — 1/1 — rare
Flying
This creature gets +1/+1 for each other creature you control with flying.
{2}{W}{U}: Create a 1/1 white Cat Bird creature token with flying.

## Golgari Raiders
{3}{G} — Creature — Elf Warrior — 0/0 — uncommon
Haste
Undergrowth — This creature enters with a +1/+1 counter on it for each creature card in your graveyard.

## Bola Slinger
{3}{W} — Creature — Cat Soldier — 2/2 — common
Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
Whenever this creature attacks, tap target artifact or creature an opponent controls.

## Bamboo Grove Archer
{1}{G} — Enchantment Creature — Snake Archer — 3/3 — common
Defender, reach
Channel — {4}{G}, Discard this card: Destroy target creature with flying.

## Undercity Necrolisk
{3}{B} — Creature — Zombie Lizard — 3/3 — uncommon
{1}, Sacrifice another creature: Put a +1/+1 counter on this creature. It gains menace until end of turn. Activate only as a sorcery. (It can't be blocked except by two or more creatures.)

## Manifest Dread
{1}{G} — Sorcery — common
Manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

## Spirit Mantle
{1}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +1/+1 and has protection from creatures.

## Night Scythe
{3} — Artifact — Vehicle — 3/1 — uncommon
Flying
Invasion Beams — When this Vehicle enters, create a 2/2 black Necron Warrior artifact creature token.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Case the Joint
{3}{U} — Instant — common
Draw two cards, then look at the top card of each player's library.

## Goblin Chieftain
{1}{R}{R} — Creature — Goblin — 2/2 — rare
Haste (This creature can attack and {T} as soon as it comes under your control.)
Other Goblin creatures you control get +1/+1 and have haste.

## Gandalf, White Rider
{3}{W} — Legendary Creature — Avatar Wizard — 3/3 — rare
Vigilance
Whenever you cast a spell, creatures you control get +1/+0 until end of turn. Scry 1.
When Gandalf dies, you may put it into its owner's library fifth from the top.

## Urbis Protector
{4}{W}{W} — Creature — Human Cleric — 1/1 — uncommon
When this creature enters, create a 4/4 white Angel creature token with flying.

## Ravenous Gigantotherium
{5}{G}{G} — Creature — Beast — 3/3 — rare
Devour 3 (As this creature enters, you may sacrifice any number of creatures. It enters with three times that many +1/+1 counters on it.)
When this creature enters, it deals X damage divided as you choose among up to X target creatures, where X is its power. Each of those creatures deals damage equal to its power to this creature.

## Locthwain Paladin
{3}{B} — Creature — Human Knight — 3/2 — common
Menace (This creature can't be blocked except by two or more creatures.)
Adamant — If at least three black mana was spent to cast this spell, this creature enters with a +1/+1 counter on it.

## Goblin Lore
{1}{R} — Sorcery — uncommon
Draw four cards, then discard three cards at random.

## Revival Experiment
{4}{B}{G} — Sorcery — rare
For each permanent type, return up to one card of that type from your graveyard to the battlefield. You lose 3 life for each card returned this way. Exile Revival Experiment.

## Dormant Volcano
(no cost) — Land — uncommon
This land enters tapped.
When this land enters, sacrifice it unless you return an untapped Mountain you control to its owner's hand.
{T}: Add {C}{R}.

## Kangee's Lieutenant
{2}{W} — Creature — Bird Soldier — 1/1 — uncommon
Flying
Whenever this creature attacks, attacking creatures with flying get +1/+1 until end of turn.
Encore {5}{W} ({5}{W}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Michelangelo, Mutant BFF
{2}{G}{G} — Legendary Creature — Mutant Ninja Turtle — 4/4 — uncommon
Each creature you control with a counter on it can't be blocked by more than one creature.
Whenever Michelangelo enters or attacks, create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")

## Balan, Wandering Knight
{2}{W}{W} — Legendary Creature — Cat Knight — 3/3 — rare
First strike
Balan has double strike as long as two or more Equipment are attached to it.
{1}{W}: Attach all Equipment you control to Balan.

## Cruel Witness
{2}{U}{U} — Creature — Bird Horror — 3/3 — common
Flying
Whenever you cast a noncreature spell, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Okina Nightwatch
{4}{G} — Creature — Human Monk — 4/3 — common
As long as you have more cards in hand than each opponent, this creature gets +3/+3.

## Vow to Erebor
{1}{W} — Instant — common
Untap target creature you control. It gets +2/+2 until end of turn. If it's a Dwarf, you may attach an Equipment you control to it.

## Hobbit's Sting
{1}{W} — Instant — common
Hobbit's Sting deals X damage to target creature, where X is the number of creatures you control plus the number of Foods you control.

## Jaded Analyst
{1}{U} — Creature — Human Detective — 3/2 — common
Defender
Whenever you draw your second card each turn, this creature loses defender and gains vigilance until end of turn.

## Primordial Ooze
{R} — Creature — Ooze — 1/1 — uncommon
This creature attacks each combat if able.
At the beginning of your upkeep, put a +1/+1 counter on this creature. Then you may pay {X}, where X is the number of +1/+1 counters on it. If you don't, tap this creature and it deals X damage to you.

## Bar the Door
{2}{W} — Instant — common
Creatures you control get +0/+4 until end of turn.

## Indulge // Excess
{2}{R} // {1}{R} — Sorcery // Sorcery — rare
Whenever a creature you control attacks this turn, create a 1/1 green and white Citizen creature token that's tapped and attacking. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Create a Treasure token for each creature you controlled that dealt combat damage to a player this turn.

## Anthousa, Setessan Hero
{3}{G}{G} — Legendary Creature — Human Warrior — 4/5 — rare
Heroic — Whenever you cast a spell that targets Anthousa, up to three target lands you control each become 2/2 Warrior creatures until end of turn. They're still lands.

## Quagmire Lamprey
{2}{B} — Creature — Fish — 1/1 — uncommon
Whenever this creature becomes blocked by a creature, put a -1/-1 counter on that creature.
