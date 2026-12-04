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

## Ohran Viper
{1}{G}{G} — Snow Creature — Snake — 1/3 — rare
Whenever this creature deals combat damage to a creature, destroy that creature at end of combat.
Whenever this creature deals combat damage to a player, you may draw a card.

## Ethereal Haze
{W} — Instant — Arcane — common
Prevent all damage that would be dealt by creatures this turn.

## Sacred Excavation
{3}{U} — Sorcery — uncommon
Return up to two target cards with cycling from your graveyard to your hand.

## Benalish Veteran
{2}{W} — Creature — Human Soldier — 2/2 — common
Whenever this creature attacks, it gets +1/+1 until end of turn.

## Thunderblade Charge
{1}{R}{R} — Sorcery — rare
Thunderblade Charge deals 3 damage to any target.
Whenever one or more creatures you control deal combat damage to a player, if this card is in your graveyard, you may pay {2}{R}{R}{R}. If you do, you may cast it without paying its mana cost.

## Wreckage Wickerfolk
{1}{B} — Artifact Creature — Scarecrow — 1/3 — common
Flying
When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Witch's Mist
{2}{B} — Enchantment — uncommon
{2}{B}, {T}: Destroy target creature that was dealt damage this turn.

## Black Bolt, Inhuman King
{2}{W}{U} — Legendary Creature — Inhuman Noble Hero — 3/3 — rare
Flying
Whenever you cast a noncreature spell, Black Bolt gets +2/+2 until end of turn.
Lethal Voice — Whenever Black Bolt becomes the target of a spell or ability an opponent controls, destroy target nonland permanent that player controls.

## Accumulated Knowledge
{1}{U} — Instant — common
Draw a card, then draw cards equal to the number of cards named Accumulated Knowledge in all graveyards.

## Combat Thresher
{7} — Artifact Creature — Construct — 3/3 — uncommon
Prototype {2}{W} — 1/1 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
Double strike
When this creature enters, draw a card.

## Kaya's Onslaught
{2}{W} — Instant — uncommon
Target creature gets +1/+1 and gains double strike until end of turn.
Foretell {W} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Shadowfeed
{B} — Instant — common
Exile target card from a graveyard. You gain 3 life.

## Argivian Restoration
{2}{U}{U} — Sorcery — common
Return target artifact card from your graveyard to the battlefield.

## Avacyn's Judgment
{1}{R} — Sorcery — rare
Madness {X}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)
Avacyn's Judgment deals 2 damage divided as you choose among any number of targets. If this spell's madness cost was paid, it deals X damage divided as you choose among those permanents and/or players instead.

## True Conviction
{3}{W}{W}{W} — Enchantment — rare
Creatures you control have double strike and lifelink.

## Leonin Lightscribe
{1}{W} — Creature — Cat Cleric — 2/2 — rare
Magecraft — Whenever you cast or copy an instant or sorcery spell, creatures you control get +1/+1 until end of turn.

## Stream of Consciousness
{1}{U} — Instant — Arcane — uncommon
Target player shuffles up to four target cards from their graveyard into their library.

## Synchronized Strike
{2}{G} — Instant — uncommon
Untap up to two target creatures. They each get +2/+2 until end of turn.

## Ferocious Werefox // Guard Change
{3}{G} // {1}{G} — Creature — Elf Fox Warrior // Instant — Adventure — 4/3 — common
Trample // Create a Monster Role token attached to target creature you control. (Enchanted creature gets +1/+1 and has trample.)

## Jor Kadeen, First Goldwarden
{R}{W} — Legendary Creature — Human Rebel — 2/2 — rare
Trample
Whenever Jor Kadeen attacks, it gets +X/+X until end of turn, where X is the number of equipped creatures you control. Then if Jor Kadeen's power is 4 or greater, draw a card.

## Nissa's Judgment
{4}{G} — Sorcery — uncommon
Support 2. (Put a +1/+1 counter on each of up to two target creatures.)
Choose up to one target creature an opponent controls. Each creature you control with a +1/+1 counter on it deals damage equal to its power to that creature.

## Murder Investigation
{1}{W} — Enchantment — Aura — uncommon
Enchant creature you control
When enchanted creature dies, create X 1/1 white Soldier creature tokens, where X is its power.

## Vessel of Paramnesia
{1}{U} — Enchantment — common
{U}, Sacrifice this enchantment: Target player mills three cards. Draw a card.

## Avalanche of Sector 7
{2}{R} — Legendary Creature — Human Rebel — */3 — rare
Menace
Avalanche of Sector 7's power is equal to the number of artifacts your opponents control.
Whenever an opponent activates an ability of an artifact they control, Avalanche of Sector 7 deals 1 damage to that player.

## Glamorous Outlaw
{3}{U}{B}{R} — Creature — Vampire Rogue — 4/5 — common
When this creature enters, it deals 2 damage to each opponent and you scry 2.
{2}, Exile this card from your hand: Target land gains "{T}: Add {U}, {B}, or {R}" until this card is cast from exile. You may cast this card for as long as it remains exiled.

## Fathom Trawl
{3}{U}{U} — Sorcery — rare
Reveal cards from the top of your library until you reveal three nonland cards. Put the nonland cards revealed this way into your hand, then put the rest of the revealed cards on the bottom of your library in any order.

## Lasyd Prowler
{2}{G}{G} — Creature — Snake Ranger — 5/5 — rare
When this creature enters, you may mill cards equal to the number of lands you control.
Renew — {1}{G}, Exile this card from your graveyard: Put X +1/+1 counters on target creature, where X is the number of land cards in your graveyard. Activate only as a sorcery.

## Thran Power Suit
{2} — Artifact — Equipment — uncommon
Equipped creature gets +1/+1 for each Aura and Equipment attached to it and has ward {2}. (Whenever equipped creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Ixalan's Binding
{3}{W} — Enchantment — uncommon
When this enchantment enters, exile target nonland permanent an opponent controls until this enchantment leaves the battlefield.
Your opponents can't cast spells with the same name as the exiled card.

## Numai Outcast
{3}{B} — Creature — Human Samurai — 1/1 — uncommon
Bushido 2 (Whenever this creature blocks or becomes blocked, it gets +2/+2 until end of turn.)
{B}, Pay 5 life: Regenerate this creature.

## Scaldkin
{3}{U} — Creature — Elemental — 2/2 — common
Flying
{2}{R}, Sacrifice this creature: It deals 2 damage to any target.

## Priest of the Crossing
{3}{W} — Creature — Zombie Bird Cleric — 3/3 — rare
Flying
At the beginning of each end step, put X +1/+1 counters on each creature you control, where X is the number of creatures that died under your control this turn.

## Kitsune Mystic // Autumn-Tail, Kitsune Sage
{3}{W} — Creature — Fox Wizard // Legendary Creature — Fox Wizard — 2/3 — rare
At the beginning of the end step, if this creature is enchanted by two or more Auras, flip it. // {1}: Attach target Aura attached to a creature to another creature.

## Centaur Healer
{1}{G}{W} — Creature — Centaur Cleric — 3/3 — common
When this creature enters, you gain 3 life.

## Brass-Talon Chimera
{4} — Artifact Creature — Chimera — 2/2 — uncommon
First strike
Sacrifice this creature: Put a +2/+2 counter on target Chimera creature. It gains first strike. (This effect lasts indefinitely.)

## Aron, Benalia's Ruin
{W}{W}{B} — Legendary Creature — Phyrexian Human — 3/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
{W}{B}, {T}, Sacrifice another creature: Put a +1/+1 counter on each creature you control.

## Arno Dorian
{2}{B}{R} — Legendary Creature — Human Assassin — 3/3 — uncommon
Deathtouch
Other Assassins you control get +2/+0.
Disguise {B}{R} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

## Behemoth of Vault 0
{6} — Artifact Creature — Robot — 6/6 — uncommon
Trample
When this creature enters, you get {E}{E}{E}{E} (four energy counters).
When this creature dies, you may pay an amount of {E} equal to target nonland permanent's mana value. When you do, destroy that permanent.

## Ezzaroot Channeler
{5}{G} — Creature — Treefolk Druid — 4/6 — rare
Reach
Creature spells you cast cost {X} less to cast, where X is the amount of life you gained this turn.
{T}: You gain 2 life.

## Plagon, Lord of the Beach
{2}{U} — Legendary Creature — Starfish Wizard — 0/3 — rare
When Plagon enters, draw a card for each creature you control with toughness greater than its power.
{W/U}: Target creature you control assigns combat damage equal to its toughness rather than its power this turn.

## Spectral Cloak
{U}{U} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has shroud as long as it's untapped. (It can't be the target of spells or abilities.)

## Harper Recruiter
{2}{W} — Creature — Human Warrior — 3/1 — rare
Flying
Whenever this creature attacks, look at the top four cards of your library. You may reveal a Cleric card, a Rogue card, a Warrior card, and/or a Wizard card from among them and put those cards into your hand. Put the rest on the bottom of your library in a random order.

## Akroan Hoplite
{R}{W} — Creature — Human Soldier — 1/2 — uncommon
Whenever this creature attacks, it gets +X/+0 until end of turn, where X is the number of attacking creatures you control.

## Wild-Field Scarecrow
{3} — Artifact Creature — Scarecrow — 1/4 — common
Defender
{2}, Sacrifice this creature: Search your library for up to two basic land cards, reveal them, put them into your hand, then shuffle.

## Oros, the Avenger
{3}{R}{W}{B} — Legendary Creature — Dragon — 6/6 — rare
Flying
Whenever Oros deals combat damage to a player, you may pay {2}{W}. If you do, Oros deals 3 damage to each nonwhite creature.

## Fully Grown
{2}{G} — Instant — common
Target creature gets +3/+3 until end of turn. Put a trample counter on it.

## Overeager Apprentice
{2}{B} — Creature — Human Minion — 1/2 — common
Discard a card, Sacrifice this creature: Add {B}{B}{B}.

## Flamekin Bladewhirl
{R} — Creature — Elemental Warrior — 2/1 — uncommon
As an additional cost to cast this spell, reveal an Elemental card from your hand or pay {3}.

## Shizuko, Caller of Autumn
{1}{G}{G} — Legendary Creature — Snake Shaman — 2/3 — rare
At the beginning of each player's upkeep, that player adds {G}{G}{G}. Until end of turn, they don't lose this mana as steps and phases end.

## Wall of Vipers
{2}{B} — Creature — Snake Wall — 2/4 — uncommon
Defender (This creature can't attack.)
{3}: Destroy this creature and target creature it's blocking. Any player may activate this ability.

## Seething Song
{2}{R} — Instant — common
Add {R}{R}{R}{R}{R}.

## Rocket Launcher
{4} — Artifact — rare
{2}: This artifact deals 1 damage to any target. Destroy this artifact at the beginning of the next end step. Activate only if you've controlled this artifact continuously since the beginning of your most recent turn.

## Runaway Boulder
{6} — Artifact — common
Flash
When this artifact enters, it deals 6 damage to target creature an opponent controls.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Stolen by the Fae
{X}{U}{U} — Sorcery — rare
Return target creature with mana value X to its owner's hand. You create X 1/1 blue Faerie creature tokens with flying.

## Lotus Vale
(no cost) — Land — rare
If this land would enter, sacrifice two untapped lands instead. If you do, put this land onto the battlefield. If you don't, put it into its owner's graveyard.
{T}: Add three mana of any one color.

## Phyrexian Scriptures
{2}{B}{B} — Enchantment — Saga — mythic
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Put a +1/+1 counter on up to one target creature. That creature becomes an artifact in addition to its other types.
II — Destroy all nonartifact creatures.
III — Exile all opponents' graveyards.

## Song of Totentanz
{X}{R} — Sorcery — rare
Create X 1/1 black Rat creature tokens with "This token can't block." Creatures you control gain haste until end of turn.

## The Crystal's Chosen
{5}{W}{W} — Sorcery — uncommon
Create four 1/1 colorless Hero creature tokens. Then put a +1/+1 counter on each creature you control.

## Elvish Reclaimer
{G} — Creature — Elf Warrior — 1/2 — rare
This creature gets +2/+2 as long as there are three or more land cards in your graveyard.
{2}, {T}, Sacrifice a land: Search your library for a land card, put it onto the battlefield tapped, then shuffle.

## Saiba Trespassers
{4}{U} — Artifact Creature — Moonfolk Rogue — 3/5 — common
Channel — {3}{U}, Discard this card: Tap up to two target creatures you don't control. Those creatures don't untap during their controller's next untap step.

## Nyxathid
{1}{B}{B} — Creature — Elemental — 7/7 — rare
As this creature enters, choose an opponent.
This creature gets -1/-1 for each card in the chosen player's hand.

## Commence the Endgame
{4}{U}{U} — Instant — rare
This spell can't be countered.
Draw two cards, then amass Zombies X, where X is the number of cards in your hand. (Put X +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

## Growth Spasm
{2}{G} — Sorcery — common
Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. Create a 0/1 colorless Eldrazi Spawn creature token. It has "Sacrifice this token: Add {C}."

## Night of the Flying Merfolk
{2}{U} — Enchantment — Saga — rare
Bedtime story (Don't put a lore counter on this Saga as it enters. Put a lore counter on it at the beginning of your end step rather than your main phase. Sacrifice after III.)
I — Create two 1/1 blue Merfolk creature tokens.
II — Put a flying counter on each tapped creature you control.
III — Draw a card for each creature you control that dealt combat damage to a player this turn.

## Pet Avengers
{3}{G} — Creature — Dragon Cat Dog Bird Frog Hero — 4/4 — common
Reach
Power-up — {6}{G}: Put a +1/+1 counter on this creature and create a 3/2 white Hero creature token with vigilance. (Activate each power-up ability only once. Reduce the cost by its mana cost if it entered this turn.)

## Rampaging Geoderm
{2}{R}{G} — Creature — Dinosaur Beast — 3/3 — uncommon
Trample, haste
Whenever you attack, target attacking creature gets +1/+1 until end of turn. If it's attacking a battle, put a +1/+1 counter on it instead.

## Study the Classics
{2}{G} — Sorcery — uncommon
Put a +1/+1 counter on target creature, then double the number of +1/+1 counters on it. You gain life equal to the number of +1/+1 counters on that creature.

## Treasure Cruise
{7}{U} — Sorcery — common
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Draw three cards.

## Rallying Roar
{2}{W} — Instant — uncommon
Creatures you control get +1/+1 until end of turn. Untap them.

## Thorned Moloch
{2}{R} — Creature — Lizard — 2/2 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
This creature has first strike as long as it's attacking.

## Forge Anew
{2}{W} — Enchantment — rare
When this enchantment enters, return target Equipment card from your graveyard to the battlefield.
During your turn, you may activate equip abilities any time you could cast an instant.
You may pay {0} rather than pay the equip cost of the first equip ability you activate during each of your turns.

## Surrak and Goreclaw
{4}{G}{G} — Legendary Creature — Human Bear — 6/5 — rare
Trample
Other creatures you control have trample.
Whenever another nontoken creature you control enters, put a +1/+1 counter on it. It gains haste until end of turn.

## Drogskol Reaver
{5}{W}{U} — Creature — Spirit — 3/5 — rare
Flying
Double strike (This creature deals both first-strike and regular combat damage.)
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
Whenever you gain life, draw a card.

## Venerated Loxodon
{4}{W} — Creature — Elephant Cleric — 4/4 — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
When this creature enters, put a +1/+1 counter on each creature that convoked it.

## Ouphe Vandals
{2}{G} — Creature — Ouphe Rogue — 2/2 — uncommon
{G}, Sacrifice this creature: Counter target activated ability from an artifact source and destroy that artifact if it's on the battlefield. (Mana abilities can't be targeted.)

## Louisoix's Sacrifice
{U} — Instant — rare
As an additional cost to cast this spell, sacrifice a legendary creature or pay {2}.
Counter target activated ability, triggered ability, or noncreature spell.

## Rune Snag
{1}{U} — Instant — common
Counter target spell unless its controller pays {2} plus an additional {2} for each card named Rune Snag in each graveyard.

## Jiang Yanggu
{4}{G} — Legendary Planeswalker — Yanggu — mythic
+1: Target creature gets +2/+2 until end of turn.
−1: If you don't control a creature named Mowu, create Mowu, a legendary 3/3 green Dog creature token.
−5: Until end of turn, target creature gains trample and gets +X/+X, where X is the number of lands you control.

## Wirewood Elf
{1}{G} — Creature — Elf Druid — 1/2 — common
{T}: Add {G}.

## Gilded Cerodon
{4}{R} — Creature — Beast — 4/4 — common
Whenever this creature attacks, if you control a Desert or there is a Desert card in your graveyard, target creature can't block this turn.

## Inkling Mascot
{W}{B} — Creature — Inkling Cat — 2/2 — common
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, this creature gains flying until end of turn. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Ana Sanctuary
{2}{G} — Enchantment — uncommon
At the beginning of your upkeep, if you control a blue or black permanent, target creature gets +1/+1 until end of turn. If you control a blue permanent and a black permanent, that creature gets +5/+5 until end of turn instead.

## Immard, the Stormcleaver
{1}{U}{R}{W} — Legendary Creature — Human Soldier — 4/4 — rare
Whenever Immard, the Stormcleaver enters or attacks, put a charge counter on it or remove one from it. When you remove a counter this way, choose one —
• Immard deals 4 damage to any target.
• Immard gains lifelink and indestructible until end of turn.

## Fungusaur
{3}{G} — Creature — Fungus Dinosaur — 2/2 — rare
Whenever this creature is dealt damage, put a +1/+1 counter on it.

## Lord Xander, the Collector
{4}{U}{B}{R} — Legendary Creature — Vampire Demon Noble — 6/6 — mythic
When Lord Xander enters, target opponent discards half the cards in their hand, rounded down.
Whenever Lord Xander attacks, defending player mills half their library, rounded down.
When Lord Xander dies, target opponent sacrifices half the nonland permanents they control of their choice, rounded down.

## Talara's Bane
{1}{B} — Sorcery — common
Target opponent reveals their hand. You choose a green or white creature card from it. You gain life equal to that creature card's toughness, then that player discards that card.

## Aleatory
{1}{R} — Instant — uncommon
Cast this spell only during combat after blockers are declared.
Flip a coin. If you win the flip, target creature gets +1/+1 until end of turn.
Draw a card at the beginning of the next turn's upkeep.

## Sandstorm Crasher
{3}{R} — Creature — Minotaur Berserker Wizard — 3/4 — rare
Trample
You may exert this creature as it attacks. When you do, create a tapped and attacking token that's a copy of target creature you control. Sacrifice the token at the beginning of the next end step. (An exerted creature won't untap during your next untap step.)

## Out of Time
{1}{W}{W} — Enchantment — rare
When this enchantment enters, untap all creatures, then those creatures phase out until this enchantment leaves the battlefield. Put a time counter on this enchantment for each creature that phased out this way.
Vanishing (At the beginning of your upkeep, remove a time counter from this enchantment. When the last is removed, sacrifice it.)

## Minecart Daredevil // Ride the Rails
{2}{R} // {1}{R} — Creature — Dwarf Knight // Instant — Adventure — 4/2 — common
// Target creature gets +2/+1 until end of turn. (Then exile this card. You may cast the creature later from exile.)

## Elvish Visionary
{1}{G} — Creature — Elf Shaman — 1/1 — common
When this creature enters, draw a card.

## Yisan, the Wanderer Bard
{2}{G} — Legendary Creature — Human Rogue Bard — 2/3 — rare
{2}{G}, {T}, Put a verse counter on Yisan: Search your library for a creature card with mana value equal to the number of verse counters on Yisan, put it onto the battlefield, then shuffle.

## Inspiring Captain
{3}{W} — Creature — Human Knight — 3/3 — common
When this creature enters, creatures you control get +1/+1 until end of turn.

## Dancing from Dark to Dawn
{3}{G}{G} — Enchantment — mythic
Whenever you cast a creature spell, put X +1/+1 counters on target creature you control, where X is that spell's mana value.
Landfall — Whenever a land you control enters, create a 2/2 green Bear creature token.

## Zameck Guildmage
{G}{U} — Creature — Elf Wizard — 2/2 — uncommon
{G}{U}: This turn, each creature you control enters with an additional +1/+1 counter on it.
{G}{U}, Remove a +1/+1 counter from a creature you control: Draw a card.

## Cavern Whisperer
{4}{B} — Creature — Nightmare — 4/4 — common
Mutate {3}{B} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Menace (This creature can't be blocked except by two or more creatures.)
Whenever this creature mutates, each opponent discards a card.

## Intervention Pact
{0} — Instant — rare
The next time a source of your choice would deal damage to you this turn, prevent that damage. You gain life equal to the damage prevented this way.
At the beginning of your next upkeep, pay {1}{W}{W}. If you don't, you lose the game.

## Lae'zel's Acrobatics
{3}{W} — Instant — rare
Exile all nontoken creatures you control, then roll a d20.
1—9 | Return those cards to the battlefield under their owner's control at the beginning of the next end step.
10—20 | Return those cards to the battlefield under their owner's control, then exile them again. Return those cards to the battlefield under their owner's control at the beginning of the next end step.

## Uril, the Miststalker
{2}{R}{G}{W} — Legendary Creature — Beast — 5/5 — mythic
Hexproof (This creature can't be the target of spells or abilities your opponents control.)
Uril gets +2/+2 for each Aura attached to it.

## Ral and the Implicit Maze
{3}{R}{R} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — This Saga deals 2 damage to each creature and planeswalker your opponents control.
II — You may discard a card. If you do, exile the top two cards of your library. You may play them until the end of your next turn.
III — Create a Spellgorger Weird token. (It's a {2}{R} 2/2 Weird creature with "Whenever you cast a noncreature spell, put a +1/+1 counter on Spellgorger Weird.")

## Wanderguard Sentry
{4}{U} — Creature — Drone — 3/3 — common
When this creature enters, look at target opponent's hand.

## Syndicate Infiltrator
{2}{U}{B} — Creature — Vampire Wizard — 3/3 — uncommon
Flying
As long as there are five or more mana values among cards in your graveyard, this creature gets +2/+2.

## Crackling Perimeter
{1}{R} — Enchantment — uncommon
Tap an untapped Gate you control: This enchantment deals 1 damage to each opponent.

## Embodiment of Fury
{3}{R} — Creature — Elemental — 4/3 — uncommon
Trample
Land creatures you control have trample.
Landfall — Whenever a land you control enters, you may have target land you control become a 3/3 Elemental creature with haste until end of turn. It's still a land.

## Witherbloom, the Balancer
{6}{B}{G} — Legendary Creature — Elder Dragon — 5/5 — mythic
Affinity for creatures (This spell costs {1} less to cast for each creature you control.)
Flying, deathtouch
Instant and sorcery spells you cast have affinity for creatures.

## Chandra's Revolution
{3}{R} — Sorcery — common
Chandra's Revolution deals 4 damage to target creature. Tap target land. That land doesn't untap during its controller's next untap step.

## Scarlet Spider, Ben Reilly
{1}{R}{G} — Legendary Creature — Spider Human Hero — 4/3 — rare
Web-slinging {R}{G} (You may cast this spell for {R}{G} if you also return a tapped creature you control to its owner's hand.)
Trample
Sensational Save — If Scarlet Spider was cast using web-slinging, he enters with X +1/+1 counters on him, where X is the mana value of the returned creature.

## Outcaster Greenblade
{2}{G} — Creature — Human Mercenary — 1/2 — uncommon
When this creature enters, search your library for a basic land card or a Desert card, reveal it, put it into your hand, then shuffle.
This creature gets +1/+1 for each Desert you control.

## Thunder of Hooves
{3}{R} — Sorcery — uncommon
Thunder of Hooves deals X damage to each creature without flying and each player, where X is the number of Beasts on the battlefield.

## Skulduggery
{B} — Instant — common
Until end of turn, target creature you control gets +1/+1 and target creature an opponent controls gets -1/-1.

## Epiphany Storm
{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature has "{R}, {T}, Discard a card: Draw a card."

## Serum Raker
{2}{U}{U} — Creature — Phyrexian Drake — 3/2 — common
Flying
When this creature dies, each player discards a card.

## Qal Sisma Behemoth
{2}{R} — Creature — Ogre Warrior — 5/5 — uncommon
This creature can't attack or block unless you pay {2}.

## Rofellos's Gift
{G} — Sorcery — common
Reveal any number of green cards in your hand. Return an enchantment card from your graveyard to your hand for each card revealed this way.

## Maggot Therapy
{2}{B} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature gets +2/-2.

## Sabotage Strategist
{2}{U}{U} — Creature — Vedalken Ranger — 2/2 — uncommon
Flying, vigilance
Whenever one or more creatures attack you, those creatures get -1/-0 until end of turn.
Exhaust — {5}{U}{U}: Put three +1/+1 counters on this creature. (Activate each exhaust ability only once.)

## Armorer Guildmage
{R} — Creature — Human Wizard — 1/1 — common
{B}, {T}: Target creature gets +1/+0 until end of turn.
{G}, {T}: Target creature gets +0/+1 until end of turn.

## Amulet of Vigor
{1} — Artifact — rare
Whenever a permanent you control enters tapped, untap it.

## Mind Transfer Protocol
{2}{U} — Instant — common
Until end of turn, target artifact or creature becomes an artifact creature with base power and toughness 4/5.
Draw a card.

## Wing Puncture
{G} — Instant — common
Target creature you control deals damage equal to its power to target creature with flying.

## Crocodile of the Crossing
{3}{G} — Creature — Crocodile — 5/4 — uncommon
Haste
When this creature enters, put a -1/-1 counter on target creature you control.

## Bloodroot Apothecary
{2}{G} — Creature — Squirrel Druid — 3/3 — rare
Toxic 2 (Players dealt combat damage by this creature also get two poison counters. A player with ten or more poison counters loses the game.)
When this creature enters, you and target opponent each create a Treasure token.
Whenever an opponent sacrifices a noncreature token, that player gets two poison counters.

## East-Mark Cavalier
{1}{W} — Creature — Human Knight — 2/2 — common
Vigilance
Whenever this creature deals damage to a Goblin or Orc, destroy that creature.

## Life Goes On
{G} — Instant — common
You gain 4 life. If a creature died this turn, you gain 8 life instead.

## Femeref Knight
{2}{W} — Creature — Human Knight — 2/2 — common
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
{W}: This creature gains vigilance until end of turn.

## Spineless Thug
{1}{B} — Creature — Phyrexian Zombie Mercenary — 2/2 — common
This creature can't block.

## Flame Burst
{1}{R} — Instant — common
Flame Burst deals X damage to any target, where X is 2 plus the number of cards named Flame Burst in all graveyards.

## Requisition Raid
{W} — Sorcery — uncommon
Spree (Choose one or more additional costs.)
+ {1} — Destroy target artifact.
+ {1} — Destroy target enchantment.
+ {1} — Put a +1/+1 counter on each creature target player controls.

## Time Warp
{3}{U}{U} — Sorcery — rare
Target player takes an extra turn after this one.

## Season of the Bold
{3}{R}{R} — Sorcery — mythic
Choose up to five {P} worth of modes. You may choose the same mode more than once.
{P} — Create a tapped Treasure token.
{P}{P} — Exile the top two cards of your library. Until the end of your next turn, you may play them.
{P}{P}{P} — Until the end of your next turn, whenever you cast a spell, Season of the Bold deals 2 damage to up to one target creature.

## Rustler Rampage
{W} — Instant — uncommon
Spree (Choose one or more additional costs.)
+ {1} — Untap all creatures target player controls.
+ {1} — Target creature gains double strike until end of turn.

## Repeal
{X}{U} — Instant — common
Return target nonland permanent with mana value X to its owner's hand.
Draw a card.

## Sidequest: Catch a Fish // Cooking Campsite
{2}{W} — Enchantment // Land — uncommon
At the beginning of your upkeep, look at the top card of your library. If it's an artifact or creature card, you may reveal it and put it into your hand. If you put a card into your hand this way, create a Food token and transform this enchantment. // {T}: Add {W}.
{3}, {T}, Sacrifice an artifact: Put a +1/+1 counter on each creature you control. Activate only as a sorcery.

## Ensnaring Bridge
{3} — Artifact — mythic
Creatures with power greater than the number of cards in your hand can't attack.

## Grave Defiler
{3}{B} — Creature — Zombie — 2/1 — uncommon
When this creature enters, reveal the top four cards of your library. Put all Zombie cards revealed this way into your hand and the rest on the bottom of your library in any order.
{1}{B}: Regenerate this creature.

## Paragon of Eternal Wilds
{3}{G} — Creature — Human Druid — 2/2 — uncommon
Other green creatures you control get +1/+1.
{G}, {T}: Another target green creature you control gains trample until end of turn. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Grunn, the Lonely King
{4}{G}{G} — Legendary Creature — Ape Warrior — 5/5 — uncommon
Kicker {3} (You may pay an additional {3} as you cast this spell.)
If Grunn was kicked, it enters with five +1/+1 counters on it.
Whenever Grunn attacks alone, double its power and toughness until end of turn.

## Bootleggers' Stash
{5}{G} — Artifact — mythic
Lands you control have "{T}: Create a Treasure token."

## Al Bhed Salvagers
{2}{B} — Creature — Human Artificer Warrior — 2/3 — uncommon
Whenever this creature or another creature or artifact you control dies, target opponent loses 1 life and you gain 1 life.

## Goblin Commando
{4}{R} — Creature — Goblin — 2/2 — uncommon
When this creature enters, it deals 2 damage to target creature.

## Writhing Chrysalis
{2}{R}{G} — Creature — Eldrazi Drone — 2/3 — common
Devoid (This card has no color.)
When you cast this spell, create two 0/1 colorless Eldrazi Spawn creature tokens with "Sacrifice this token: Add {C}."
Reach
Whenever you sacrifice another Eldrazi, put a +1/+1 counter on this creature.

## Mogg Cannon
{2} — Artifact — uncommon
{T}: Target creature you control gets +1/+0 and gains flying until end of turn. Destroy that creature at the beginning of the next end step.

## Phantom General
{3}{W} — Creature — Spirit Soldier — 2/3 — uncommon
Creature tokens you control get +1/+1.

## Abyssal Hunter
{3}{B} — Creature — Human Assassin — 1/1 — rare
{B}, {T}: Tap target creature. This creature deals damage equal to its power to that creature.

## Deadbridge Shaman
{2}{B} — Creature — Elf Shaman — 3/1 — common
When this creature dies, target opponent discards a card.

## Silence the Believers
{2}{B}{B} — Instant — rare
Strive — This spell costs {2}{B} more to cast for each target beyond the first.
Exile any number of target creatures and all Auras attached to them.

## Sproutback Trudge
{7}{G}{G} — Creature — Fungus Beast — 9/7 — rare
This spell costs {X} less to cast, where X is the amount of life you gained this turn.
Trample
At the beginning of your end step, if you gained life this turn, you may cast this creature from your graveyard.

## Magister Sphinx
{4}{W}{U}{B} — Artifact Creature — Sphinx — 5/5 — rare
Flying
When this creature enters, target player's life total becomes 10.

## Troll Negotiations
{2}{G}{G} — Sorcery — uncommon
Put two +1/+1 counters on target creature you control. Then it fights target creature an opponent controls. (Each deals damage equal to its power to the other.)

## Foul Renewal
{3}{B} — Instant — rare
Return target creature card from your graveyard to your hand. Target creature gets -X/-X until end of turn, where X is the toughness of the card returned this way.

## Phyrexian Scuta
{3}{B} — Creature — Phyrexian Zombie — 3/3 — uncommon
Kicker—Pay 3 life. (You may pay 3 life in addition to any other costs as you cast this spell.)
If this creature was kicked, it enters with two +1/+1 counters on it.

## Pious Kitsune
{2}{W} — Creature — Fox Cleric — 1/2 — common
At the beginning of your upkeep, put a devotion counter on this creature. Then if a creature named Eight-and-a-Half-Tails is on the battlefield, you gain 1 life for each devotion counter on this creature.
{T}, Remove a devotion counter from this creature: You gain 1 life.

## Aether Burst
{1}{U} — Instant — common
Return up to X target creatures to their owners' hands, where X is one plus the number of cards named Aether Burst in all graveyards as you cast this spell.

## Rouse the Mob
{R} — Instant — common
Strive — This spell costs {2}{R} more to cast for each target beyond the first.
Any number of target creatures each get +2/+0 and gain trample until end of turn.

## Liberated Dwarf
{R} — Creature — Dwarf — 1/1 — common
{R}, Sacrifice this creature: Target green creature gets +1/+0 and gains first strike until end of turn.

## Muck Drubb
{3}{B}{B} — Creature — Beast — 3/3 — uncommon
Flash
When this creature enters, change the target of target spell that targets only a single creature to this creature.
Madness {2}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Empyrean Eagle
{1}{W}{U} — Creature — Bird Spirit — 2/3 — uncommon
Flying
Other creatures you control with flying get +1/+1.

## Rain of Riches
{3}{R}{R} — Enchantment — rare
When this enchantment enters, create two Treasure tokens.
The first spell you cast each turn that mana from a Treasure was spent to cast has cascade. (When you cast the spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)

## Villagers of Estwald // Howlpack of Estwald
{2}{G} — Creature — Human Werewolf // Creature — Werewolf — 2/3 — common
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Ultron, Artificial Malevolence
{3} — Legendary Artifact Creature — Robot Villain — 2/4 — mythic
Whenever another nontoken artifact you control enters, you may pay {2}. If you do, create a token that's a copy of it. If the token isn't a creature, it becomes a 2/2 Robot Villain creature in addition to its other types.

## MJ, Rising Star
{2}{W} — Legendary Creature — Human Performer — 2/3 — uncommon
Vigilance (Attacking doesn't cause this creature to tap.)
Whenever you gain life, put a +1/+1 counter on MJ.

## Titan of Littjara
{4}{U}{U} — Creature — Illusion — 6/6 — rare
As this creature enters, choose a creature type.
This creature is the chosen type in addition to its other types.
Whenever this creature enters or attacks, you may draw a card for each other creature you control that shares a creature type with it. If you do, discard a card.

## Oath of Chandra
{1}{R} — Legendary Enchantment — rare
When Oath of Chandra enters, it deals 3 damage to target creature an opponent controls.
At the beginning of each end step, if a planeswalker entered the battlefield under your control this turn, Oath of Chandra deals 2 damage to each opponent.

## Akki Avalanchers
{R} — Creature — Goblin Warrior — 1/1 — common
Sacrifice a land: This creature gets +2/+0 until end of turn. Activate only once each turn.

## Curse of Obsession
{4}{R} — Enchantment — Aura Curse — rare
Enchant player
At the beginning of enchanted player's draw step, that player draws two additional cards.
At the beginning of enchanted player's end step, that player discards their hand.

## Spitting Earth
{1}{R} — Sorcery — common
Spitting Earth deals damage to target creature equal to the number of Mountains you control.

## Growth Curve
{G}{U} — Sorcery — uncommon
Put a +1/+1 counter on target creature you control, then double the number of +1/+1 counters on that creature.

## Fangren Pathcutter
{4}{G}{G} — Creature — Beast — 4/6 — uncommon
Whenever this creature attacks, attacking creatures gain trample until end of turn.

## Unspeakable Symbol
{1}{B}{B} — Enchantment — uncommon
Pay 3 life: Put a +1/+1 counter on target creature.

## Prismari Charm
{U}{R} — Instant — uncommon
Choose one —
• Surveil 2, then draw a card.
• Prismari Charm deals 1 damage to each of one or two targets.
• Return target nonland permanent to its owner's hand.

## Feldon of the Third Path
{1}{R}{R} — Legendary Creature — Human Artificer — 2/3 — mythic
{2}{R}, {T}: Create a token that's a copy of target creature card in your graveyard, except it's an artifact in addition to its other types. It gains haste. Sacrifice it at the beginning of the next end step.

## Compulsive Research
{2}{U} — Sorcery — common
Target player draws three cards. Then that player discards two cards unless they discard a land card.

## Keldon Warcaller
{1}{R} — Creature — Human Warrior — 2/2 — common
Whenever this creature attacks, put a lore counter on target Saga you control.

## Prismari Pledgemage
{U/R}{U/R} — Creature — Orc Wizard — 3/3 — common
Defender
Magecraft — Whenever you cast or copy an instant or sorcery spell, this creature can attack this turn as though it didn't have defender.

## General Kreat, the Boltbringer
{2}{R} — Legendary Creature — Goblin Soldier — 2/2 — uncommon
Whenever one or more Goblins you control attack, create a 1/1 red Goblin creature token that's tapped and attacking.
Whenever another creature you control enters, General Kreat deals 1 damage to each opponent.

## Make Disappear
{1}{U} — Instant — common
Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell and you may choose a new target for the copy.)
Counter target spell unless its controller pays {2}.

## Clinquant Skymage
{3}{U} — Creature — Bird Wizard — 1/1 — uncommon
Flying
Whenever you draw a card, put a +1/+1 counter on this creature.

## Chandra's Outburst
{3}{R}{R} — Sorcery — rare
Chandra's Outburst deals 4 damage to target player or planeswalker.
Search your library and/or graveyard for a card named Chandra, Bold Pyromancer, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Tallowisp
{1}{W} — Creature — Spirit — 1/3 — uncommon
Whenever you cast a Spirit or Arcane spell, you may search your library for an Aura card with enchant creature, reveal it, put it into your hand, then shuffle.

## Patched Plaything
{2}{W} — Artifact Creature — Toy — 4/3 — uncommon
Double strike
This creature enters with two -1/-1 counters on it if you cast it from your hand.

## Ghitu Lavarunner
{R} — Creature — Human Wizard — 1/2 — common
As long as there are two or more instant and/or sorcery cards in your graveyard, this creature gets +1/+0 and has haste. (It can attack and {T} as soon as it comes under your control.)

## Glacierwood Siege
{1}{G}{U} — Enchantment — rare
As this enchantment enters, choose Temur or Sultai.
• Temur — Whenever you cast an instant or sorcery spell, target player mills four cards.
• Sultai — You may play lands from your graveyard.

## Gavony Ironwright
{2}{W} — Creature — Human Soldier — 1/4 — uncommon
Fateful hour — As long as you have 5 or less life, other creatures you control get +1/+4.

## Balthier and Fran
{1}{R}{G} — Legendary Creature — Human Rabbit — 4/3 — rare
Reach
Vehicles you control get +1/+1 and have reach and vigilance.
Whenever a Vehicle crewed by Balthier and Fran this turn attacks, if it's the first combat phase of the turn, you may pay {1}{R}{G}. If you do, after this phase, there is an additional combat phase.

## Alesha's Legacy
{1}{B} — Instant — common
Target creature you control gains deathtouch and indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Null Profusion
{4}{B}{B} — Enchantment — rare
Skip your draw step.
Whenever you play a card, draw a card.
Your maximum hand size is two.

## Crackling Club
{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+0.
Sacrifice this Aura: It deals 1 damage to target creature.

## Silverglade Pathfinder
{1}{G} — Creature — Dryad Spellshaper — 1/1 — uncommon
{1}{G}, {T}, Discard a card: Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

## Chainsaw
{1}{R} — Artifact — Equipment — rare
When this Equipment enters, it deals 3 damage to up to one target creature.
Whenever one or more creatures die, put a rev counter on this Equipment.
Equipped creature gets +X/+0, where X is the number of rev counters on this Equipment.
Equip {3}

## Goblin-town
(no cost) — Land — common
This land enters tapped.
{T}: Add {B} or {R}.
{2}{B}{R}, {T}, Sacrifice this land: Put two +1/+1 counters on target Goblin or Orc you control. Activate only as a sorcery.

## Smelting Vat
{4} — Artifact — rare
{1}, {T}, Sacrifice another artifact: Reveal the top eight cards of your library. Put up to two noncreature artifact cards with total mana value less than or equal to the sacrificed artifact's mana value from among them onto the battlefield and the rest on the bottom of your library in a random order.

## Angel's Grace
{W} — Instant — rare
Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
You can't lose the game this turn and your opponents can't win the game this turn. Until end of turn, damage that would reduce your life total to less than 1 reduces it to 1 instead.

## Blinding Mage
{1}{W} — Creature — Human Wizard — 1/2 — common
{W}, {T}: Tap target creature.

## Boggart Mischief
{2}{B} — Kindred Enchantment — Goblin — uncommon
When this enchantment enters, you may blight 1. If you do, create two 1/1 black and red Goblin creature tokens. (To blight 1, put a -1/-1 counter on a creature you control.)
Whenever a Goblin creature you control dies, each opponent loses 1 life and you gain 1 life.

## Flatline
{2}{U} — Instant — rare
Creatures your opponents control have base power and toughness 0/1 until end of turn.

## Bramble Sovereign
{2}{G}{G} — Creature — Dryad — 4/4 — mythic
Whenever another nontoken creature enters, you may pay {1}{G}. If you do, that creature's controller creates a token that's a copy of that creature.

## Cogworker's Puzzleknot
{2} — Artifact — common
When this artifact enters, create a 1/1 colorless Servo artifact creature token.
{1}{W}, Sacrifice this artifact: Create a 1/1 colorless Servo artifact creature token.

## Renegade Freighter
{3} — Artifact — Vehicle — 4/3 — common
Whenever this Vehicle attacks, it gets +1/+1 and gains trample until end of turn.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Stonehewer Giant
{3}{W}{W} — Creature — Giant Warrior — 4/4 — rare
Vigilance
{1}{W}, {T}: Search your library for an Equipment card, put it onto the battlefield, attach it to a creature you control, then shuffle.

## Bioengineered Future
{1}{G}{G} — Enchantment — rare
When this enchantment enters, create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")
Each creature you control enters with an additional +1/+1 counter on it for each land that entered the battlefield under your control this turn.

## Sage of Fables
{2}{U} — Creature — Merfolk Wizard — 2/2 — uncommon
Each other Wizard creature you control enters with an additional +1/+1 counter on it.
{2}, Remove a +1/+1 counter from a creature you control: Draw a card.

## Nettlevine Blight
{4}{B}{B} — Enchantment — Aura — rare
Enchant creature or land
Enchanted permanent has "At the beginning of your end step, sacrifice this permanent and attach Nettlevine Blight to a creature or land you control."

## Conservatory
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {G} or {W}.
{4}, {T}: Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Static Net
{3}{W} — Enchantment — uncommon
When this enchantment enters, exile target nonland permanent an opponent controls until this enchantment leaves the battlefield.
When this enchantment enters, you gain 2 life and create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

## Knight of the Last Breath
{5}{W}{B} — Creature — Giant Knight — 4/4 — uncommon
{3}, Sacrifice another nontoken creature: Create a 1/1 white and black Spirit creature token with flying.
Afterlife 3 (When this creature dies, create three 1/1 white and black Spirit creature tokens with flying.)

## Bontu's Monument
{3} — Legendary Artifact — uncommon
Black creature spells you cast cost {1} less to cast.
Whenever you cast a creature spell, each opponent loses 1 life and you gain 1 life.

## Tale of Tinúviel
{3}{W}{W} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Target creature you control gains indestructible for as long as you control this Saga.
II — Return target creature card from your graveyard to the battlefield.
III — Up to two target creatures you control each gain lifelink until end of turn.

## Spellpyre Phoenix
{3}{R}{R} — Creature — Phoenix — 4/2 — rare
Flying
When this creature enters, you may return target instant or sorcery card with a cycling ability from your graveyard to your hand.
At the beginning of each end step, if you cycled two or more cards this turn, return this card from your graveyard to your hand.

## Drudge Spell
{B}{B} — Enchantment — uncommon
{B}, Exile two creature cards from your graveyard: Create a 1/1 black Skeleton creature token. It has "{B}: Regenerate this token."
When this enchantment leaves the battlefield, destroy all Skeleton tokens. They can't be regenerated.

## Ragavan, Nimble Pilferer
{R} — Legendary Creature — Monkey Pirate — 2/1 — mythic
Whenever Ragavan deals combat damage to a player, create a Treasure token and exile the top card of that player's library. Until end of turn, you may cast that card.
Dash {1}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

## Forger's Foundry
{2}{U} — Artifact — rare
{T}: Add {U}. When you spend this mana to cast an instant or sorcery spell with mana value 3 or less, you may exile that spell instead of putting it into its owner's graveyard as it resolves.
{3}{U}{U}, {T}: You may cast any number of spells from among cards exiled with this artifact without paying their mana costs. Activate only as a sorcery.

## Broken Ambitions
{X}{U} — Instant — common
Counter target spell unless its controller pays {X}. Clash with an opponent. If you win, that spell's controller mills four cards. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Hubris
{1}{U} — Instant — common
Return target creature and all Auras attached to it to their owners' hands.

## Executioner's Capsule
{B} — Artifact — common
{1}{B}, {T}, Sacrifice this artifact: Destroy target nonblack creature.

## Expedition Skulker
{1}{B} — Creature — Vampire Rogue — 2/2 — common
This creature has deathtouch as long as you control another Rogue. (Any amount of damage it deals to a creature is enough to destroy it.)

## Squire's Devotion
{2}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1 and has lifelink.
When this Aura enters, create a 1/1 white Vampire creature token with lifelink.

## Prismatic Lace
{U} — Instant — rare
Target permanent becomes the color or colors of your choice. (This effect lasts indefinitely.)

## History of Benalia
{1}{W}{W} — Enchantment — Saga — mythic
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Create a 2/2 white Knight creature token with vigilance.
III — Knights you control get +2/+1 until end of turn.

## Soltari Crusader
{2}{W} — Creature — Soltari Knight — 2/1 — uncommon
Shadow (This creature can block or be blocked by only creatures with shadow.)
{1}{W}: This creature gets +1/+0 until end of turn.

## Tenth District Hero
{1}{W} — Creature — Human — 2/3 — rare
{1}{W}, Collect evidence 2: This creature becomes a Human Detective with base power and toughness 4/4 and gains vigilance.
{2}{W}, Collect evidence 4: If this creature is a Detective, it becomes a legendary creature named Mileva, the Stalwart, it has base power and toughness 5/5, and it gains "Other creatures you control have indestructible."

## Serra Avenger
{W}{W} — Creature — Angel — 3/3 — rare
You can't cast Serra Avenger during your first, second, or third turns of the game.
Flying, vigilance

## Arrest
{2}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block, and its activated abilities can't be activated.

## Slith Strider
{1}{U}{U} — Creature — Slith — 1/1 — uncommon
Whenever this creature becomes blocked, draw a card.
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

## Gremlin Mine
{1} — Artifact — common
{1}, {T}, Sacrifice this artifact: It deals 4 damage to target artifact creature.
{1}, {T}, Sacrifice this artifact: Remove up to four charge counters from target noncreature artifact.

## Jaya Ballard
{2}{R}{R}{R} — Legendary Planeswalker — Jaya — mythic
+1: Add {R}{R}{R}. Spend this mana only to cast instant or sorcery spells.
+1: Discard up to three cards, then draw that many cards.
−8: You get an emblem with "You may cast instant and sorcery spells from your graveyard. If a spell cast this way would be put into your graveyard, exile it instead."

## King Darien XLVIII
{1}{G}{W} — Legendary Creature — Human Soldier — 2/3 — rare
Other creatures you control get +1/+1.
{3}{G}{W}: Put a +1/+1 counter on King Darien and create a 1/1 white Soldier creature token.
Sacrifice King Darien: Creature tokens you control gain hexproof and indestructible until end of turn.

## Fumiko the Lowblood
{2}{R}{R} — Legendary Creature — Human Samurai — 3/2 — rare
Fumiko has bushido X, where X is the number of attacking creatures. (Whenever this creature blocks or becomes blocked, it gets +X/+X until end of turn.)
Creatures your opponents control attack each combat if able.

## Gempalm Polluter
{5}{B} — Creature — Zombie — 4/3 — common
Cycling {B}{B} ({B}{B}, Discard this card: Draw a card.)
When you cycle this card, you may have target player lose life equal to the number of Zombies on the battlefield.

## Eye of Vecna
{2} — Legendary Artifact — rare
When Eye of Vecna enters, you draw a card and you lose 2 life.
At the beginning of your upkeep, you may pay {2}. If you do, you draw a card and you lose 2 life.

## Kuon, Ogre Ascendant // Kuon's Essence
{B}{B}{B} — Legendary Creature — Ogre Monk // Legendary Enchantment — 2/4 — rare
At the beginning of the end step, if three or more creatures died this turn, flip Kuon. // At the beginning of each player's upkeep, that player sacrifices a creature of their choice.

## Garruk, Curse Breaker
{3}{G}{G} — Legendary Planeswalker — Garruk — mythic
Whenever a creature you control with power 4 or greater enters, draw a card.
+2: Untap up to two target lands.
−3: Create a 4/4 green Beast creature token with trample.
−4: Until your next turn, whenever one or more creatures attack one of your opponents, those creatures get +2/+2 and gain trample until end of turn.

## Shadow Lance
{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has first strike.
{1}{B}: Enchanted creature gets +2/+2 until end of turn.

## Bane of Bala Ged
{7} — Creature — Eldrazi — 7/5 — uncommon
Whenever this creature attacks, defending player exiles two permanents they control.

## Keys to the House
{1} — Artifact — uncommon
{1}, {T}, Sacrifice this artifact: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
{3}, {T}, Sacrifice this artifact: Lock or unlock a door of target Room you control. Activate only as a sorcery.

## Eunuchs' Intrigues
{2}{R} — Sorcery — uncommon
Target opponent chooses a creature they control. Other creatures they control can't block this turn.

## Deathmask Nezumi
{2}{B} — Creature — Rat Shaman — 2/2 — common
As long as you have seven or more cards in hand, this creature gets +2/+1 and has fear. (It can't be blocked except by artifact creatures and/or black creatures.)

## Moorland Inquisitor
{1}{W} — Creature — Human Soldier — 2/2 — common
{2}{W}: This creature gains first strike until end of turn. (It deals combat damage before creatures without first strike.)

## Karador, Ghost Chieftain
{5}{W}{B}{G} — Legendary Creature — Centaur Spirit — 3/4 — rare
This spell costs {1} less to cast for each creature card in your graveyard.
Once during each of your turns, you may cast a creature spell from your graveyard.

## Markov Purifier
{1}{W}{B} — Creature — Vampire Cleric — 2/3 — uncommon
Lifelink
At the beginning of your end step, if you gained life this turn, you may pay {2}. If you do, draw a card.

## Salvage Scout
{W} — Creature — Human Scout — 1/1 — common
{W}, Sacrifice this creature: Return target artifact card from your graveyard to your hand.

## Wall of Limbs
{2}{B} — Creature — Zombie Wall — 0/3 — uncommon
Defender (This creature can't attack.)
Whenever you gain life, put a +1/+1 counter on this creature.
{5}{B}{B}, Sacrifice this creature: Target player loses X life, where X is this creature's power.

## Bloodletter Quill
{3} — Artifact — rare
{2}, {T}, Put a blood counter on this artifact: Draw a card, then you lose 1 life for each blood counter on this artifact.
{U}{B}: Remove a blood counter from this artifact.

## Quirion Explorer
{1}{G} — Creature — Elf Druid Scout — 1/1 — common
{T}: Add one mana of any color that a land an opponent controls could produce.

## Summit Sentinel
{1}{U} — Creature — Elemental Soldier — 1/3 — common
When this creature dies, draw a card.

## Resplendent Griffin
{1}{W}{U} — Creature — Griffin — 2/2 — uncommon
Flying
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
Whenever this creature attacks, if you have the city's blessing, put a +1/+1 counter on it.

## Sunbringer's Touch
{2}{G}{G} — Sorcery — rare
Bolster X, where X is the number of cards in your hand. Each creature you control with a +1/+1 counter on it gains trample until end of turn. (To bolster X, choose a creature with the least toughness among creatures you control and put X +1/+1 counters on it.)

## Chief Warg's Company
{1}{B}{G} — Creature — Wolf — 5/3 — rare
Trample
This creature can't attack unless you control two or more other Wolves.
At the beginning of your upkeep, create a 2/2 green Wolf creature token.

## Voyager Drake
{3}{U} — Creature — Drake — 3/3 — uncommon
Multikicker {U} (You may pay an additional {U} any number of times as you cast this spell.)
Flying
When this creature enters, up to X target creatures gain flying until end of turn, where X is the number of times this creature was kicked.

## Solstice Revelations
{2}{R} — Instant — Lesson — uncommon
Exile cards from the top of your library until you exile a nonland card. You may cast that card without paying its mana cost if the spell's mana value is less than the number of Mountains you control. If you don't cast that card this way, put it into your hand.
Flashback {6}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Chromeshell Crab
{4}{U} — Creature — Crab Beast — 3/3 — rare
Morph {4}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, you may exchange control of target creature you control and target creature an opponent controls.

## Burr Grafter
{3}{G} — Creature — Spirit — 2/2 — common
Sacrifice this creature: Target creature gets +2/+2 until end of turn.
Soulshift 3 (When this creature dies, you may return target Spirit card with mana value 3 or less from your graveyard to your hand.)

## Ajani's Presence
{W} — Instant — common
Strive — This spell costs {2}{W} more to cast for each target beyond the first.
Any number of target creatures each get +1/+1 and gain indestructible until end of turn. (Damage and effects that say "destroy" don't destroy them.)

## Weapons Manufacturing
{1}{R} — Enchantment — rare
Whenever a nontoken artifact you control enters, create a colorless artifact token named Munitions with "When this token leaves the battlefield, it deals 2 damage to any target."

## Breathless Knight
{1}{W}{B} — Creature — Spirit Knight — 2/2 — common
Flying, lifelink
Whenever this creature or another creature you control enters, if that creature entered from a graveyard or you cast it from a graveyard, put a +1/+1 counter on this creature.

## Rusted Relic
{4} — Artifact — common
Metalcraft — This artifact is a 5/5 Golem artifact creature as long as you control three or more artifacts.

## Dreamdew Entrancer
{2}{G}{U} — Creature — Frog Wizard — 3/4 — rare
Reach
When this creature enters, tap up to one target creature and put three stun counters on it. If you control that creature, draw two cards.

## Black Panther, Vanguard
{2}{G}{W} — Legendary Creature — Human Warrior Hero — 4/4 — uncommon
Whenever another nontoken Hero you control enters, choose one —
• Create a 1/1 white Soldier creature token.
• Creatures you control get +1/+1 until end of turn.

## Network Terminal
{3} — Artifact — common
{T}: Add one mana of any color.
{1}, {T}, Tap another untapped artifact you control: Draw a card, then discard a card.

## Blight-Breath Catoblepas
{4}{B}{B} — Creature — Beast — 3/2 — common
When this creature enters, target creature an opponent controls gets -X/-X until end of turn, where X is your devotion to black. (Each {B} in the mana costs of permanents you control counts toward your devotion to black.)

## Witherbloom Apprentice
{B}{G} — Creature — Human Druid — 2/2 — uncommon
Magecraft — Whenever you cast or copy an instant or sorcery spell, each opponent loses 1 life and you gain 1 life.

## Katilda, Dawnhart Martyr // Katilda's Rising Dawn
{1}{W}{W} — Legendary Creature — Spirit Warlock // Legendary Enchantment — Aura — */* — rare
Flying, lifelink, protection from Vampires
Katilda's power and toughness are each equal to the number of permanents you control that are Spirits and/or enchantments.
Disturb {3}{W}{W} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
Enchanted creature has flying, lifelink, and protection from Vampires, and it gets +X/+X, where X is the number of permanents you control that are Spirits and/or enchantments.
If Katilda's Rising Dawn would be put into a graveyard from anywhere, exile it instead.

## Elixir
{1} — Artifact — uncommon
This artifact enters tapped.
{5}, {T}, Exile this artifact: Shuffle all nonland cards from your graveyard into your library. You gain life equal to the number of cards shuffled into your library this way.

## Eager Construct
{2} — Artifact Creature — Construct — 2/2 — common
When this creature enters, each player may scry 1. (To scry 1, look at the top card of your library, then you may put that card on the bottom.)

## House Guildmage
{U}{B} — Creature — Human Wizard — 2/2 — uncommon
{1}{U}, {T}: Target creature doesn't untap during its controller's next untap step.
{2}{B}, {T}: Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Nettletooth Djinn
{3}{G} — Creature — Djinn — 4/4 — uncommon
At the beginning of your upkeep, this creature deals 1 damage to you.

## Meneldor, Swift Savior
{3}{U} — Legendary Creature — Bird Soldier — 3/3 — uncommon
Flying
Whenever Meneldor deals combat damage to a player, exile up to one target creature you own, then return it to the battlefield under your control.

## Starlit Sanctum
(no cost) — Land — uncommon
{T}: Add {C}.
{W}, {T}, Sacrifice a Cleric creature: You gain life equal to the sacrificed creature's toughness.
{B}, {T}, Sacrifice a Cleric creature: Target player loses life equal to the sacrificed creature's power.

## Rogue Kavu
{1}{R} — Creature — Kavu — 1/1 — common
Whenever this creature attacks alone, it gets +2/+0 until end of turn.

## Squall Line
{X}{G}{G} — Instant — rare
Squall Line deals X damage to each creature with flying and each player.

## Infernal Offering
{4}{B} — Sorcery — rare
Choose an opponent. You and that player each sacrifice a creature. Each player who sacrificed a creature this way draws two cards.
Choose an opponent. Return a creature card from your graveyard to the battlefield, then that player returns a creature card from their graveyard to the battlefield.

## Loading Zone
{3}{G} — Enchantment — rare
If one or more counters would be put on a creature, Spacecraft, or Planet you control, twice that many of each of those kinds of counters are put on it instead.
Warp {G} (You may cast this card from your hand for its warp cost. Exile this enchantment at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Imperial Recruiter
{2}{R} — Creature — Human Advisor — 1/1 — mythic
When this creature enters, search your library for a creature card with power 2 or less, reveal it, put it into your hand, then shuffle.

## Burn, Burn, Tree and Fern
{3}{R} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I — This Saga deals 6 damage to target creature an opponent controls.
II — Destroy target artifact an opponent controls.
III, IV — Add {R}.

## Canopy Tactician
{3}{G} — Creature — Elf Warrior — 3/3 — rare
Other Elves you control get +1/+1.
{T}: Add {G}{G}{G}.

## Herald of the Forgotten
{6}{W}{W} — Creature — Cat Beast — 6/6 — rare
Flying
When this creature enters, if you cast it, return any number of target permanent cards with cycling abilities from your graveyard to the battlefield.

## Daughter of the Deep
{1}{U} — Creature — Merfolk Noble — 2/1 — uncommon
Whenever you draw your second card each turn, create a 1/1 blue Merfolk creature token.
{U}, {T}: Target Merfolk can't be blocked this turn.

## Disenchant
{1}{W} — Instant — common
Destroy target artifact or enchantment.

## Time to Reflect
{W} — Instant — uncommon
Exile target creature that blocked or was blocked by a Zombie this turn.

## Sanctum Custodian
{2}{W} — Creature — Human Cleric — 1/2 — common
{T}: Prevent the next 2 damage that would be dealt to any target this turn.

## Soulgorger Orgg
{3}{R}{R} — Creature — Nightmare Orgg — 6/6 — uncommon
Trample
When this creature enters, you lose all but 1 life.
When this creature leaves the battlefield, you gain life equal to the life you lost when it entered.

## Formidable Speaker
{2}{G} — Creature — Elf Druid — 2/4 — rare
When this creature enters, you may discard a card. If you do, search your library for a creature card, reveal it, put it into your hand, then shuffle.
{1}, {T}: Untap another target permanent.

## Grim Reaper's Sprint
{4}{R} — Enchantment — Aura — rare
Morbid — This spell costs {3} less to cast if a creature died this turn.
Enchant creature
When this Aura enters, untap each creature you control. If it's your main phase, there is an additional combat phase after this phase.
Enchanted creature gets +2/+2 and has haste.

## Norn's Annex
{3}{W/P}{W/P} — Artifact — rare
({W/P} can be paid with either {W} or 2 life.)
Creatures can't attack you or planeswalkers you control unless their controller pays {W/P} for each of those creatures.

## Spellbook
{0} — Artifact — Book — uncommon
You have no maximum hand size.

## The Ruinous Powers
{2}{B}{R} — Enchantment — rare
At the beginning of your upkeep, choose an opponent at random. Exile the top card of that player's library. Until end of turn, you may play that card and you may spend mana as though it were mana of any color to cast it. When you cast a spell this way, its owner loses life equal to its mana value.

## Impassioned Orator
{1}{W} — Creature — Human Cleric — 2/2 — common
Whenever another creature you control enters, you gain 1 life.

## Wild Instincts
{3}{G} — Sorcery — common
Target creature you control gets +2/+2 until end of turn. It fights target creature an opponent controls. (Each deals damage equal to its power to the other.)

## Heartstring Puller
{3}{R} — Creature — Elf Sorcerer — 3/1 — common
Trample
When this creature enters, create a 2/2 colorless Wizard Soldier creature token named Cadet.

## Transwarp Hub
{2}{U} — Artifact — Spacecraft — rare
When this Spacecraft enters, mill five cards. You may put up to two artifact cards from among them into your hand.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery.)
3+ | {T}: Target creature can't be blocked this turn.

## Ursine Champion
{1}{G} — Creature — Human Berserker — 2/2 — common
{5}{G}: This creature gets +3/+3 and becomes a Bear Berserker until end of turn. Activate only once each turn.

## Nakaya Shade
{1}{B} — Creature — Shade — 1/1 — uncommon
{B}: This creature gets +1/+1 until end of turn unless any player pays {2}.

## The First Doctor
{1}{W}{U} — Legendary Creature — Time Lord Doctor — 2/2 — rare
When The First Doctor enters, search your library and/or graveyard for a card named TARDIS, reveal it, and put it into your hand. If you search your library this way, shuffle.
Whenever you cast a spell with cascade, put a +1/+1 counter on target artifact or creature.

## Intrepid Hero
{2}{W} — Creature — Human Soldier — 1/1 — rare
{T}: Destroy target creature with power 4 or greater.

## Wall of Reverence
{3}{W} — Creature — Spirit Wall — 1/6 — rare
Defender, flying
At the beginning of your end step, you may gain life equal to the power of target creature you control.

## Crushing Pain
{1}{R} — Instant — Arcane — common
Crushing Pain deals 6 damage to target creature that was dealt damage this turn.

## Radagast the Brown
{2}{G}{G} — Legendary Creature — Avatar Wizard — 2/5 — mythic
Whenever Radagast or another nontoken creature you control enters, look at the top X cards of your library, where X is that creature's mana value. You may reveal a creature card that doesn't share a creature type with a creature you control from among those cards and put it into your hand. Put the rest on the bottom of your library in a random order.

## Tel-Jilad Justice
{1}{G} — Instant — uncommon
Destroy target artifact. Scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Blighted Woodland
(no cost) — Land — uncommon
{T}: Add {C}.
{3}{G}, {T}, Sacrifice this land: Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

## Bogardan Dragonheart
{2}{R} — Creature — Human Shaman — 2/2 — common
Sacrifice another creature: Until end of turn, this creature becomes a Dragon with base power and toughness 4/4, flying, and haste.

## Mikey & Mona, Mutant Sitters
{2}{G} — Legendary Creature — Mutant Ninja Turtle Lizard — 2/2 — rare
When Mikey & Mona enter, choose one or both. Each mode must target a different player.
• Target player chooses a creature they control and puts two +1/+1 counters on it.
• Target player returns a creature or land card from their graveyard to their hand.
