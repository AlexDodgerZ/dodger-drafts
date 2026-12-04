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

## Phyrexian Awakening
{2}{W} — Enchantment — uncommon
When this enchantment enters, incubate 4. (Create an Incubator token with four +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
Phyrexians you control have vigilance.

## Esgaroth Garrison
{4}{W} — Creature — Human Soldier — */5 — common
Esgaroth Garrison's power is equal to the number of creatures you control.
When this creature enters, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

## Spear of Heliod
{1}{W}{W} — Legendary Enchantment Artifact — rare
Creatures you control get +1/+1.
{1}{W}{W}, {T}: Destroy target creature that dealt damage to you this turn.

## Saheeli, Sublime Artificer
{1}{U/R}{U/R} — Legendary Planeswalker — Saheeli — uncommon
Whenever you cast a noncreature spell, create a 1/1 colorless Servo artifact creature token.
−2: Target artifact you control becomes a copy of another target artifact or creature you control until end of turn, except it's an artifact in addition to its other types.

## Nick Valentine, Private Eye
{2}{U} — Legendary Artifact Creature — Synth Detective — 2/2 — rare
Nick Valentine can't be blocked except by artifact creatures.
Whenever Nick Valentine or another artifact creature you control dies, you may investigate. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Wisdom of Ages
{4}{U}{U}{U} — Sorcery — rare
Return all instant and sorcery cards from your graveyard to your hand. You have no maximum hand size for the rest of the game.
Exile Wisdom of Ages.

## Shrine of Limitless Power
{3} — Artifact — uncommon
At the beginning of your upkeep and whenever you cast a black spell, put a charge counter on this artifact.
{4}, {T}, Sacrifice this artifact: Target player discards a card for each charge counter on this artifact.

## Curse of Conformity
{4}{W} — Enchantment — Aura Curse — rare
Enchant player
Nonlegendary creatures enchanted player controls have base power and toughness 3/3 and lose all creature types.

## Black Carriage
{3}{B}{B} — Creature — Horse — 4/4 — rare
Trample
This creature doesn't untap during your untap step.
Sacrifice a creature: Untap this creature. Activate only during your upkeep.

## Threads of Disloyalty
{1}{U}{U} — Enchantment — Aura — rare
Enchant creature with mana value 2 or less
You control enchanted creature.

## Sphinx's Revelation
{X}{W}{U}{U} — Instant — rare
You gain X life and draw X cards.

## Kami of Restless Shadows
{4}{B} — Creature — Spirit — 3/3 — common
When this creature enters, choose one —
• Return up to one target Ninja or Rogue creature card from your graveyard to your hand.
• Put target creature card from your graveyard on top of your library.

## Hold at Bay
{1}{W} — Instant — common
Prevent the next 7 damage that would be dealt to any target this turn.

## Incremental Blight
{3}{B}{B} — Sorcery — uncommon
Put a -1/-1 counter on target creature, two -1/-1 counters on another target creature, and three -1/-1 counters on a third target creature.

## Eyetwitch
{B} — Creature — Eye Bat — 1/1 — uncommon
Flying
When this creature dies, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

## Syr Konrad, the Grim
{3}{B}{B} — Legendary Creature — Human Knight — 5/4 — uncommon
Whenever another creature dies, or a creature card is put into a graveyard from anywhere other than the battlefield, or a creature card leaves your graveyard, Syr Konrad deals 1 damage to each opponent.
{1}{B}: Each player mills a card. (They each put the top card of their library into their graveyard.)

## Loxodon Anchorite
{2}{W}{W} — Creature — Elephant Cleric — 2/3 — common
{T}: Prevent the next 2 damage that would be dealt to any target this turn.

## Pride of Lions
{3}{G}{G} — Creature — Cat — 4/4 — uncommon
You may have this creature assign its combat damage as though it weren't blocked.

## Delif's Cone
{0} — Artifact — common
{T}, Sacrifice this artifact: This turn, when target creature you control attacks and isn't blocked, you may gain life equal to its power. If you do, it assigns no combat damage this turn.

## Winds of Qal Sisma
{1}{G} — Instant — uncommon
Prevent all combat damage that would be dealt this turn.
Ferocious — If you control a creature with power 4 or greater, instead prevent all combat damage that would be dealt this turn by creatures your opponents control.

## Kithkin Zealot
{1}{W} — Creature — Kithkin Cleric — 1/3 — common
When this creature enters, you gain 1 life for each black and/or red permanent target opponent controls.

## Blighted Shaman
{1}{B} — Creature — Human Cleric Shaman — 1/1 — uncommon
{T}, Sacrifice a Swamp: Target creature gets +1/+1 until end of turn.
{T}, Sacrifice a creature: Target creature gets +2/+2 until end of turn.

## Soar
{1}{U} — Enchantment — Aura — common
You may cast this spell as though it had flash. If you cast it any time a sorcery couldn't have been cast, the controller of the permanent it becomes sacrifices it at the beginning of the next cleanup step.
Enchant creature
Enchanted creature gets +0/+1 and has flying.

## Deathbonnet Sprout // Deathbonnet Hulk
{G} — Creature — Fungus // Creature — Fungus Horror — 1/1 — uncommon
At the beginning of your upkeep, mill a card. Then if there are three or more creature cards in your graveyard, transform this creature. (To mill a card, put the top card of your library into your graveyard.) // At the beginning of your upkeep, you may exile a card from a graveyard. If a creature card was exiled this way, put a +1/+1 counter on this creature.

## Hydra Broodmaster
{4}{G}{G} — Creature — Hydra — 7/7 — rare
{X}{X}{G}: Monstrosity X. (If this creature isn't monstrous, put X +1/+1 counters on it and it becomes monstrous.)
When this creature becomes monstrous, create X X/X green Hydra creature tokens.

## Slave of Bolas
{3}{U/R}{B} — Sorcery — uncommon
Gain control of target creature. Untap that creature. It gains haste until end of turn. Sacrifice it at the beginning of the next end step.

## Rite of the Serpent
{4}{B}{B} — Sorcery — common
Destroy target creature. If that creature had a +1/+1 counter on it, create a 1/1 green Snake creature token.

## Viashino Grappler
{2}{R} — Creature — Lizard — 3/1 — common
{G}: This creature gains trample until end of turn.

## Restricted Office // Lecture Hall
{2}{W}{W} // {5}{U}{U} — Enchantment — Room // Enchantment — Room — rare
When you unlock this door, destroy all creatures with power 3 or greater.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Other permanents you control have hexproof.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Misery Charm
{B} — Instant — common
Choose one —
• Destroy target Cleric.
• Return target Cleric card from your graveyard to your hand.
• Target player loses 2 life.

## Elderscale Wurm
{4}{G}{G}{G} — Creature — Wurm — 7/7 — mythic
Trample
When this creature enters, if your life total is less than 7, your life total becomes 7.
As long as you have 7 or more life, damage that would reduce your life total to less than 7 reduces it to 7 instead.

## Kyoshi Island Plaza
{3}{G} — Legendary Enchantment — Shrine — uncommon
When Kyoshi Island Plaza enters, search your library for up to X basic land cards, where X is the number of Shrines you control. Put those cards onto the battlefield tapped, then shuffle.
Whenever another Shrine you control enters, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Wumpus Aberration
{3}{G} — Creature — Eldrazi Beast — 6/6 — uncommon
Devoid (This card has no color.)
When you cast this spell, if {C} wasn't spent to cast it, target opponent may put a creature card from their hand onto the battlefield.
Trample

## Allies at Last
{2}{G} — Instant — uncommon
Affinity for Allies (This spell costs {1} less to cast for each Ally you control.)
Up to two target creatures you control each deal damage equal to their power to target creature an opponent controls.

## Archpriest of Shadows
{3}{B}{B} — Creature — Human Warlock — 4/4 — rare
Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following abilities until end of turn.)
Deathtouch
Whenever this creature deals combat damage to a player or battle, return target creature card from your graveyard to the battlefield.

## Vandalblast
{R} — Sorcery — uncommon
Destroy target artifact you don't control.
Overload {4}{R} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Infectious Host
{2}{B} — Creature — Zombie — 1/1 — common
When this creature dies, target player loses 2 life.

## Scroll of Griselbrand
{1} — Artifact — common
{1}, Sacrifice this artifact: Target opponent discards a card. If you control a Demon, that player loses 3 life.

## Gruul Charm
{R}{G} — Instant — uncommon
Choose one —
• Creatures without flying can't block this turn.
• Gain control of all permanents you own.
• Gruul Charm deals 3 damage to each creature with flying.

## Firemantle Mage
{2}{R} — Creature — Human Shaman Ally — 2/2 — uncommon
Rally — Whenever this creature or another Ally you control enters, creatures you control gain menace until end of turn. (A creature with menace can't be blocked except by two or more creatures.)

## Custodi Soulbinders
{3}{W} — Creature — Human Cleric — 0/0 — rare
This creature enters with X +1/+1 counters on it, where X is the number of other creatures on the battlefield.
{2}{W}, Remove a +1/+1 counter from this creature: Create a 1/1 white Spirit creature token with flying.

## Glorious Decay
{1}{G} — Instant — common
Choose one —
• Destroy target artifact.
• Glorious Decay deals 4 damage to target creature with flying.
• Exile target card from a graveyard. Draw a card.

## Persuasive Interrogators
{4}{B}{B} — Creature — Gorgon Detective — 5/6 — uncommon
When this creature enters, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Whenever you sacrifice a Clue, target opponent gets two poison counters. (A player with ten or more poison counters loses the game.)

## Hungry Spriggan
{2}{G} — Creature — Goblin Warrior — 1/1 — common
Trample
Whenever this creature attacks, it gets +3/+3 until end of turn.

## Rewind
{2}{U}{U} — Instant — uncommon
Counter target spell. Untap up to four lands.

## Curse of Disturbance
{2}{B} — Enchantment — Aura Curse — uncommon
Enchant player
Whenever enchanted player is attacked, create a 2/2 black Zombie creature token. Each opponent attacking that player does the same.

## Vraan, Executioner Thane
{1}{B} — Legendary Creature — Phyrexian Vampire — 2/2 — rare
Whenever one or more other creatures you control die, each opponent loses 2 life and you gain 2 life. This ability triggers only once each turn.

## Hour of Eternity
{X}{X}{U}{U}{U} — Sorcery — rare
Exile X target creature cards from your graveyard. For each card exiled this way, create a token that's a copy of that card, except it's a 4/4 black Zombie.

## Quantum Misalignment
{4}{U} — Sorcery — rare
Create a token that's a copy of target creature you control, except it isn't legendary.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Defiant Stand
{1}{W} — Instant — uncommon
Cast this spell only during the declare attackers step and only if you've been attacked this step.
Target creature gets +1/+3 until end of turn. Untap that creature.

## Blazing Crescendo
{1}{R} — Instant — common
Target creature gets +3/+1 until end of turn.
Exile the top card of your library. Until the end of your next turn, you may play that card.

## Squall Drifter
{1}{W} — Snow Creature — Elemental — 1/1 — common
Flying
{W}, {T}: Tap target creature.

## Weftblade Enhancer
{5}{W} — Creature — Drix Artificer — 3/4 — common
When this creature enters, put a +1/+1 counter on each of up to two target creatures.
Warp {2}{W} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Arwen Undómiel
{G}{U} — Legendary Creature — Elf Noble — 2/2 — uncommon
Whenever you scry, put a +1/+1 counter on target creature.
{4}{G}{U}: Scry 2.

## Violent Urge
{R} — Instant — uncommon
Target creature gets +1/+0 and gains first strike until end of turn.
Delirium — If there are four or more card types among cards in your graveyard, that creature gains double strike until end of turn.

## Focus Fire
{W} — Instant — common
Focus Fire deals X damage to target attacking or blocking creature, where X is 2 plus the number of creatures and/or Spacecraft you control.

## Defiant Falcon
{1}{W} — Creature — Rebel Bird — 1/1 — common
Flying
{4}, {T}: Search your library for a Rebel permanent card with mana value 3 or less, put it onto the battlefield, then shuffle.

## Sorcerer's Wand
{1} — Artifact — Equipment — uncommon
Equipped creature has "{T}: This creature deals 1 damage to target player or planeswalker. If this creature is a Wizard, it deals 2 damage instead."
Equip {3}

## Feral Deathgorger // Dusk Sight
{5}{B} // {1}{B} — Creature — Dragon // Sorcery — Omen — 3/5 — common
Flying, deathtouch
When this creature enters, exile up to two target cards from a single graveyard. // Put a +1/+1 counter on up to one target creature. Draw a card. (Then shuffle this card into its owner's library.)

## Highway Robbery
{1}{R} — Sorcery — common
You may discard a card or sacrifice a land. If you do, draw two cards.
Plot {1}{R} (You may pay {1}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Beanstalk Wurm // Plant Beans
{4}{G} // {1}{G} — Creature — Plant Wurm // Sorcery — Adventure — 5/4 — common
Reach // You may play an additional land this turn. (Then exile this card. You may cast the creature later from exile.)

## Jungle Troll
{1}{R}{G} — Creature — Troll — 2/1 — uncommon
{R}: Regenerate this creature.
{G}: Regenerate this creature.

## Stalwarts of Osgiliath
{4}{W} — Creature — Human Soldier — 4/3 — common
When this creature enters, the Ring tempts you.
Whenever you draw your second card each turn, put a +1/+1 counter on this creature.

## Mind Whip
{2}{B}{B} — Enchantment — Aura — rare
Enchant creature
At the beginning of the upkeep of enchanted creature's controller, that player may pay {3}. If they don't, this Aura deals 2 damage to that player and you tap that creature.

## Return to the Ranks
{X}{W}{W} — Sorcery — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Return X target creature cards with mana value 2 or less from your graveyard to the battlefield.

## Return to the Earth
{3}{G} — Instant — common
Destroy target artifact, enchantment, or creature with flying.

## Ovinize
{1}{U} — Instant — common
Until end of turn, target creature loses all abilities and has base power and toughness 0/1.

## Land's Edge
{1}{R}{R} — World Enchantment — rare
Discard a card: If the discarded card was a land card, this enchantment deals 2 damage to target player or planeswalker. Any player may activate this ability.

## Sulam Djinn
{5}{G} — Creature — Djinn — 6/6 — uncommon
Trample
This creature gets -2/-2 as long as green is the most common color among all permanents or is tied for most common.

## Birthday Escape
{U} — Sorcery — common
Draw a card. The Ring tempts you.

## Aetherjacket
{3} — Artifact Creature — Thopter — 2/1 — common
Flying, vigilance
{2}, {T}, Sacrifice this creature: Destroy another target artifact. Activate only as a sorcery.

## Demonlord of Ashmouth
{2}{B}{B} — Creature — Demon — 5/4 — rare
Flying
When this creature enters, exile it unless you sacrifice another creature.
Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

## Squad Commander
{3}{W} — Creature — Kor Warrior — 3/3 — rare
When this creature enters, create a 1/1 white Kor Warrior creature token for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)
At the beginning of combat on your turn, if you have a full party, creatures you control get +1/+0 and gain indestructible until end of turn.

## Summon the School
{3}{W} — Kindred Sorcery — Merfolk — uncommon
Create two 1/1 blue Merfolk Wizard creature tokens.
Tap four untapped Merfolk you control: Return this card from your graveyard to your hand.

## Acceptable Losses
{3}{R} — Sorcery — common
As an additional cost to cast this spell, discard a card at random.
Acceptable Losses deals 5 damage to target creature.

## Faerie Mechanist
{3}{U} — Artifact Creature — Faerie Artificer — 2/2 — common
Flying
When this creature enters, look at the top three cards of your library. You may reveal an artifact card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

## Smaug the Impenetrable
{5}{B}{R} — Legendary Creature — Dragon — 8/7 — rare
Flying, indestructible, haste
Whenever Smaug is dealt noncombat damage, create that many Treasure tokens.

## Goblin Fireleaper
{1}{R} — Creature — Goblin Warrior — 1/1 — uncommon
{1}{R}: This creature gets +1/+0 until end of turn.
When this creature dies, it deals damage equal to its power to target creature an opponent controls.

## Curse of Leeches // Leeching Lurker
{2}{B} — Enchantment — Aura Curse // Creature — Leech Horror — rare
Enchant player
As this permanent transforms into Curse of Leeches, attach it to a player.
At the beginning of enchanted player's upkeep, they lose 1 life and you gain 1 life.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Lifelink
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Seizures
{1}{B} — Enchantment — Aura — common
Enchant creature
Whenever enchanted creature becomes tapped, this Aura deals 3 damage to that creature's controller unless that player pays {3}.

## Mu Yanling, Sky Dancer
{1}{U}{U} — Legendary Planeswalker — Yanling — mythic
+2: Until your next turn, up to one target creature gets -2/-0 and loses flying.
−3: Create a 4/4 blue Elemental Bird creature token with flying.
−8: You get an emblem with "Islands you control have '{T}: Draw a card.'"

## Intrepid Provisioner
{3}{G} — Creature — Human Scout — 3/3 — common
Trample
When this creature enters, another target Human you control gets +2/+2 until end of turn.

## Healing Grace
{W} — Instant — common
Prevent the next 3 damage that would be dealt to any target this turn by a source of your choice. You gain 3 life.

## Ezuri's Archers
{G} — Creature — Elf Archer — 1/2 — common
Reach (This creature can block creatures with flying.)
Whenever this creature blocks a creature with flying, this creature gets +3/+0 until end of turn.

## Ishkanah, Grafwidow
{4}{G} — Legendary Creature — Spider — 3/5 — mythic
Reach
Delirium — When Ishkanah enters, if there are four or more card types among cards in your graveyard, create three 1/2 green Spider creature tokens with reach.
{6}{B}: Target opponent loses 1 life for each Spider you control.

## Beacon Behemoth
{3}{G}{G} — Creature — Beast — 5/3 — common
{1}: Target creature with power 5 or greater gains vigilance until end of turn.

## Estrid's Invocation
{2}{U} — Enchantment — rare
You may have this enchantment enter as a copy of an enchantment you control, except it has "At the beginning of your upkeep, you may exile this enchantment. If you do, return it to the battlefield under its owner's control."

## Pilgrim of Virtue
{2}{W} — Creature — Human Cleric — 1/3 — common
Protection from black
{W}, Sacrifice this creature: The next time a black source of your choice would deal damage this turn, prevent that damage.

## Flame Sweep
{2}{R} — Instant — uncommon
Flame Sweep deals 2 damage to each creature except for creatures you control with flying.

## Rootborn Defenses
{2}{W} — Instant — common
Populate. Creatures you control gain indestructible until end of turn. (To populate, create a token that's a copy of a creature token you control.)

## Masked Meower
{R} — Creature — Spider Cat Hero — 1/1 — common
Haste
Discard a card, Sacrifice this creature: Draw a card.

## Force of Despair
{1}{B}{B} — Instant — rare
If it's not your turn, you may exile a black card from your hand rather than pay this spell's mana cost.
Destroy all creatures that entered this turn.

## Ghost-Lit Redeemer
{W} — Creature — Spirit — 1/1 — uncommon
{W}, {T}: You gain 2 life.
Channel — {1}{W}, Discard this card: You gain 4 life.

## Last March of the Ents
{6}{G}{G} — Sorcery — mythic
This spell can't be countered.
Draw cards equal to the greatest toughness among creatures you control, then put any number of creature cards from your hand onto the battlefield.

## Obelisk of Bant
{3} — Artifact — common
{T}: Add {G}, {W}, or {U}.

## Back in Town
{X}{2}{B} — Sorcery — rare
Return X target outlaw creature cards from your graveyard to the battlefield. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)

## Soldevi Steam Beast
{5} — Artifact Creature — Beast — 4/2 — common
Whenever this creature becomes tapped, target opponent gains 2 life.
{2}: Regenerate this creature.

## Gutterbones
{B} — Creature — Skeleton Warrior — 2/1 — rare
This creature enters tapped.
{1}{B}: Return this card from your graveyard to your hand. Activate only during your turn and only if an opponent lost life this turn.

## Luminate Primordial
{5}{W}{W} — Creature — Avatar — 4/7 — rare
Vigilance
When this creature enters, for each opponent, exile up to one target creature that player controls and that player gains life equal to its power.

## Dirge Bat
{2}{B}{B} — Creature — Bat — 3/3 — rare
Mutate {4}{B}{B} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Flash
Flying
Whenever this creature mutates, destroy target creature or planeswalker an opponent controls.

## Unlikely Alliance
{1}{W} — Enchantment — uncommon
{1}{W}: Target nonattacking, nonblocking creature gets +0/+2 until end of turn.

## Eye of Doom
{4} — Artifact — rare
When this artifact enters, each player chooses a nonland permanent and puts a doom counter on it.
{2}, {T}, Sacrifice this artifact: Destroy each permanent with a doom counter on it.

## Flutterfox
{1}{W} — Creature — Fox — 2/2 — common
As long as you control an artifact or enchantment, this creature has flying.

## Nine Lives
{1}{W}{W} — Enchantment — rare
Hexproof
If a source would deal damage to you, prevent that damage and put an incarnation counter on this enchantment.
When there are nine or more incarnation counters on this enchantment, exile it.
When this enchantment leaves the battlefield, you lose the game.

## Skittering Monstrosity
{3}{B}{B} — Creature — Horror — 5/5 — uncommon
When you cast a creature spell, sacrifice this creature.

## Swift Warden
{1}{G}{G} — Creature — Merfolk Warrior — 3/3 — uncommon
Flash
When this creature enters, target Merfolk you control gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)

## Temur Runemark
{2}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2.
Enchanted creature has trample as long as you control a blue or red permanent.

## Karlov of the Ghost Council
{W}{B} — Legendary Creature — Spirit Advisor — 2/2 — mythic
Whenever you gain life, put two +1/+1 counters on Karlov.
{W}{B}, Remove six +1/+1 counters from Karlov: Exile target creature.

## Dive Down
{U} — Instant — common
Target creature you control gets +0/+3 and gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)

## Turn into a Pumpkin
{3}{U} — Instant — uncommon
Return target nonland permanent to its owner's hand. Draw a card.
Adamant — If at least three blue mana was spent to cast this spell, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Deathleaper, Terror Weapon
{2}{R}{G} — Legendary Creature — Tyranid — 3/3 — rare
Flash
Haste
Flesh Hooks — Creatures you control that entered this turn have double strike.

## Join Forces
{2}{W} — Instant — uncommon
Untap up to two target creatures. They each get +2/+2 until end of turn.

## Skyscythe Engulfer
{5}{G} — Creature — Phyrexian Beast — 6/5 — common
Reach, trample
This creature can't be blocked by creatures with flying.

## Ancestor's Chosen
{5}{W}{W} — Creature — Human Cleric — 4/4 — uncommon
First strike (This creature deals combat damage before creatures without first strike.)
When this creature enters, you gain 1 life for each card in your graveyard.

## Forebear's Blade
{3} — Artifact — Equipment — uncommon
Equipped creature gets +3/+0 and has vigilance and trample.
Whenever equipped creature dies, attach this Equipment to target creature you control.
Equip {3}

## Dreadful Apathy
{2}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block.
{2}{W}: Exile enchanted creature.

## Repel the Abominable
{1}{W} — Instant — uncommon
Prevent all damage that would be dealt this turn by non-Human sources.

## Finale of Revelation
{X}{U}{U} — Sorcery — mythic
Draw X cards. If X is 10 or more, instead shuffle your graveyard into your library, draw X cards, untap up to five lands, and you have no maximum hand size for the rest of the game.
Exile Finale of Revelation.

## Fleshgrafter
{2}{B} — Creature — Human Warrior — 2/2 — common
Discard an artifact card: This creature gets +2/+2 until end of turn.

## Benefactor's Draught
{1}{G} — Instant — rare
Untap all creatures. Until end of turn, whenever a creature an opponent controls blocks, draw a card.
Draw a card.

## Into the Maw of Hell
{4}{R}{R} — Sorcery — uncommon
Destroy target land. Into the Maw of Hell deals 13 damage to target creature.

## Sazacap's Brew
{1}{R} — Instant — common
Gift a tapped Fish (You may promise an opponent a gift as you cast this spell. If you do, they create a tapped 1/1 blue Fish creature token before its other effects.)
As an additional cost to cast this spell, discard a card.
Target player draws two cards. If the gift was promised, target creature you control gets +2/+0 until end of turn.

## Academy Drake
{2}{U} — Creature — Drake — 2/2 — common
Kicker {4} (You may pay an additional {4} as you cast this spell.)
Flying
If this creature was kicked, it enters with two +1/+1 counters on it.

## Zombie Ogre
{3}{B}{B} — Creature — Zombie Ogre — 3/5 — common
At the beginning of your end step, if a creature died this turn, venture into the dungeon. (Enter the first room or advance to the next room.)

## Goblin War Paint
{1}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2 and has haste.

## Salvage Slasher
{1}{B} — Artifact Creature — Human Rogue — 1/1 — common
This creature gets +1/+0 for each artifact card in your graveyard.

## Prowling Serpopard
{1}{G}{G} — Creature — Cat Snake — 4/3 — rare
This spell can't be countered.
Creature spells you control can't be countered.

## Runaway Steam-Kin
{1}{R} — Creature — Elemental — 1/1 — rare
Whenever you cast a red spell, if this creature has fewer than three +1/+1 counters on it, put a +1/+1 counter on this creature.
Remove three +1/+1 counters from this creature: Add {R}{R}{R}.

## Resonating Lute
{2}{U}{R} — Artifact — rare
Lands you control have "{T}: Add two mana of any one color. Spend this mana only to cast instant and sorcery spells."
{T}: Draw a card. Activate only if you have seven or more cards in your hand.

## Veiling Oddity
{3}{U} — Creature — Illusion — 2/3 — common
Suspend 4—{1}{U} (Rather than cast this card from your hand, you may pay {1}{U} and exile it with four time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)
When the last time counter is removed from this card while it's exiled, creatures can't be blocked this turn.

## Territorial Aetherkite
{4}{R}{R} — Creature — Cat Dragon — 6/5 — rare
Flying, haste
When this creature enters, you get {E}{E} (two energy counters). Then you may pay one or more {E}. When you do, this creature deals that much damage to each other creature.

## Sphinx's Decree
{1}{W} — Sorcery — rare
Each opponent can't cast instant or sorcery spells during that player's next turn.

## Gravitational Shift
{3}{U}{U} — Enchantment — rare
Creatures with flying get +2/+0.
Creatures without flying get -2/-0.

## Orysa, Tide Choreographer
{4}{U} — Legendary Creature — Merfolk Bard — 2/2 — uncommon
This spell costs {3} less to cast if creatures you control have total toughness 10 or greater.
When Orysa enters, draw two cards.

## Hellkite Hatchling
{2}{R}{G} — Creature — Dragon — 2/2 — uncommon
Devour 1 (As this creature enters, you may sacrifice any number of creatures. It enters with that many +1/+1 counters on it.)
This creature has flying and trample if it devoured a creature.

## Red Dragon
{4}{R}{R} — Creature — Dragon — 4/4 — uncommon
Flying
Fire Breath — When this creature enters, it deals 4 damage to each opponent.

## Keen-Eared Sentry
{1}{W} — Creature — Human Soldier — 2/1 — uncommon
You have hexproof. (You can't be the target of spells or abilities your opponents control.)
Each opponent can't venture into the dungeon more than once each turn.

## Juntu Stakes
{2} — Artifact — rare
Creatures with power 1 or less don't untap during their controllers' untap steps.

## Circle of the Moon Druid
{2}{G} — Creature — Human Elf Druid — 2/4 — common
Bear Form — During your turn, this creature is a Bear with base power and toughness 4/2. (It loses all other creature types.)

## Vantress Transmuter // Croaking Curse
{3}{U} // {1}{U} — Creature — Human Wizard // Sorcery — Adventure — 3/4 — common
// Tap target creature. Create a Cursed Role token attached to it. (Enchanted creature is 1/1.)

## Storvald, Frost Giant Jarl
{4}{G}{W}{U} — Legendary Creature — Giant — 7/7 — mythic
Ward {3}
Other creatures you control have ward {3}.
Whenever Storvald enters or attacks, choose one or both —
• Target creature has base power and toughness 7/7 until end of turn.
• Target creature has base power and toughness 1/1 until end of turn.

## Resurrection Orb
{2} — Artifact — Equipment — rare
Equipped creature has lifelink.
Whenever equipped creature dies, return that card to the battlefield under its owner's control at the beginning of the next end step.
Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

## Recuperate
{3}{W} — Instant — common
Choose one —
• You gain 6 life.
• Prevent the next 6 damage that would be dealt to target creature this turn.

## Belt of Giant Strength
{1}{G} — Artifact — Equipment — rare
Equipped creature has base power and toughness 10/10.
Equip {10}. This ability costs {X} less to activate, where X is the power of the creature it targets.

## Aegis Angel
{4}{W}{W} — Creature — Angel — 5/5 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.)
When this creature enters, another target permanent gains indestructible for as long as you control this creature. (Effects that say "destroy" don't destroy it. A creature with indestructible can't be destroyed by damage.)

## By Invitation Only
{3}{W}{W} — Sorcery — rare
Choose a number between 0 and 13. Each player sacrifices that many creatures of their choice.

## Gravelgill Duo
{2}{U/B} — Creature — Merfolk Rogue Warrior — 2/1 — common
Whenever you cast a blue spell, this creature gets +1/+1 until end of turn.
Whenever you cast a black spell, this creature gains fear until end of turn. (It can't be blocked except by artifact creatures and/or black creatures.)

## Flamewake Phoenix
{1}{R}{R} — Creature — Phoenix — 2/2 — rare
Flying, haste
This creature attacks each combat if able.
Ferocious — At the beginning of combat on your turn, if you control a creature with power 4 or greater, you may pay {R}. If you do, return this card from your graveyard to the battlefield.

## Micromancer
{3}{U} — Creature — Human Wizard — 3/3 — uncommon
When this creature enters, you may search your library for an instant or sorcery card with mana value 1, reveal it, put it into your hand, then shuffle.

## Stinging Shot
{G} — Instant — common
Put three -1/-1 counters on target creature with flying.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Mephitic Draught
{1}{B} — Artifact — common
When this artifact enters or is put into a graveyard from the battlefield, you draw a card and you lose 1 life.

## Collected Conjuring
{2}{U}{R} — Sorcery — rare
Exile the top six cards of your library. You may cast up to two sorcery spells with mana value 3 or less from among them without paying their mana costs. Put the exiled cards not cast this way on the bottom of your library in a random order.

## Pit Imp
{B} — Creature — Imp — 0/1 — common
Flying
{B}: This creature gets +1/+0 until end of turn. Activate no more than twice each turn.

## Wild Wanderer
{3}{G} — Creature — Elf Druid — 3/2 — common
When this creature enters, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Delver of Secrets // Insectile Aberration
{U} — Creature — Human Wizard // Creature — Human Insect — 1/1 — common
At the beginning of your upkeep, look at the top card of your library. You may reveal that card. If an instant or sorcery card is revealed this way, transform this creature. // Flying

## Merfolk Cave-Diver
{2}{U} — Creature — Merfolk Scout — 2/4 — uncommon
Whenever a creature you control explores, this creature gets +1/+0 until end of turn and can't be blocked this turn.

## Abyssal Persecutor
{2}{B}{B} — Creature — Demon — 6/6 — rare
Flying, trample
You can't win the game and your opponents can't lose the game.

## Avacyn's Collar
{1} — Artifact — Equipment — uncommon
Equipped creature gets +1/+0 and has vigilance.
Whenever equipped creature dies, if it was a Human, create a 1/1 white Spirit creature token with flying.
Equip {2}

## Smelt-Ward Ignus
{1}{R} — Creature — Elemental — 2/1 — uncommon
{2}{R}, Sacrifice this creature: Gain control of target creature with power 3 or less until end of turn. Untap that creature. It gains haste until end of turn. Activate only as a sorcery.

## Boneyard Mycodrax
{2}{B} — Creature — Fungus — */* — rare
Boneyard Mycodrax's power and toughness are each equal to the number of other creature cards in your graveyard.
Scavenge {4}{B} ({4}{B}, Exile this card from your graveyard: Put a number of +1/+1 counters equal to this card's power on target creature. Scavenge only as a sorcery.)

## Beetleback Chief
{2}{R}{R} — Creature — Goblin Warrior — 2/2 — uncommon
When this creature enters, create two 1/1 red Goblin creature tokens.

## Pigment Storm
{3}{R}{R} — Sorcery — common
Pigment Storm deals 5 damage to target creature. Excess damage is dealt to that creature's controller instead.

## Emeritus of Ideation // Ancestral Recall
{3}{U}{U} // {U} — Creature — Human Wizard // Instant — 5/5 — mythic
Flying, ward {2}
This creature enters prepared.
Whenever this creature attacks, you may exile eight cards from your graveyard. If you do, this creature becomes prepared. // Target player draws three cards.

## Roaming Throne
{4} — Artifact Creature — Golem — 4/4 — rare
Ward {2}
As this creature enters, choose a creature type.
This creature is the chosen type in addition to its other types.
If a triggered ability of another creature you control of the chosen type triggers, it triggers an additional time.

## Daru Warchief
{2}{W}{W} — Creature — Human Soldier — 1/1 — uncommon
Soldier spells you cast cost {1} less to cast.
Soldier creatures you control get +1/+2.

## Loam Dweller
{1}{G} — Creature — Spirit — 2/2 — uncommon
Whenever you cast a Spirit or Arcane spell, you may put a land card from your hand onto the battlefield tapped.

## Realmwalker
{2}{G} — Creature — Shapeshifter — 2/3 — rare
Changeling (This card is every creature type.)
As this creature enters, choose a creature type.
You may look at the top card of your library any time.
You may cast creature spells of the chosen type from the top of your library.

## Enslave
{4}{B}{B} — Enchantment — Aura — uncommon
Enchant creature
You control enchanted creature.
At the beginning of your upkeep, enchanted creature deals 1 damage to its owner.

## Curate
{1}{U} — Instant — common
Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
Draw a card.

## Intimidation Campaign
{1}{U}{B} — Enchantment — uncommon
When this enchantment enters, each opponent loses 1 life, you gain 1 life, and you draw a card.
Whenever you commit a crime, you may return this enchantment to its owner's hand. (It returns only from the battlefield. Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## Weapon Surge
{R} — Instant — common
Target creature you control gets +1/+0 and gains first strike until end of turn.
Overload {1}{R} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Nebelgast Herald
{2}{U} — Creature — Spirit — 2/1 — uncommon
Flash
Flying
Whenever this creature or another Spirit you control enters, tap target creature an opponent controls.

## Creeping Renaissance
{3}{G}{G} — Sorcery — rare
Choose a permanent type. Return all cards of the chosen type from your graveyard to your hand.
Flashback {5}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Littjara Glade-Warden
{3}{G} — Creature — Shapeshifter — 3/3 — uncommon
Changeling (This card is every creature type.)
{2}{G}, {T}, Exile a creature card from your graveyard: Put two +1/+1 counters on target creature. Activate only as a sorcery.

## Priest of the Haunted Edge
{1}{B} — Snow Creature — Zombie Cleric — 0/4 — common
{T}, Sacrifice this creature: Target creature gets -X/-X until end of turn, where X is the number of snow lands you control. Activate only as a sorcery.

## Chandra's Fury
{4}{R} — Instant — common
Chandra's Fury deals 4 damage to target player or planeswalker and 1 damage to each creature that player or that planeswalker's controller controls.

## Shell Shield
{U} — Instant — common
Kicker {1} (You may pay an additional {1} as you cast this spell.)
Target creature you control gets +0/+3 until end of turn. If this spell was kicked, that creature also gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)

## Duelist of the Mind
{1}{U} — Creature — Human Advisor — */3 — rare
Flying, vigilance
Duelist of the Mind's power is equal to the number of cards you've drawn this turn.
Whenever you commit a crime, you may draw a card. If you do, discard a card. This ability triggers only once each turn.

## Call to the Void
{4}{B} — Sorcery — rare
Each player secretly chooses a creature they control and a creature they don't control. Then those choices are revealed. Destroy each creature chosen this way.

## Elspeth, Knight-Errant
{2}{W}{W} — Legendary Planeswalker — Elspeth — mythic
+1: Create a 1/1 white Soldier creature token.
+1: Target creature gets +3/+3 and gains flying until end of turn.
−8: You get an emblem with "Artifacts, creatures, enchantments, and lands you control have indestructible."

## Glarb, Calamity's Augur
{B}{G}{U} — Legendary Creature — Frog Wizard Noble — 2/4 — mythic
Deathtouch
You may look at the top card of your library any time.
You may play lands and cast spells with mana value 4 or greater from the top of your library.
{T}: Surveil 2.

## Way of the Mentor
{2}{W} — Legendary Enchantment — uncommon
When Way of the Mentor enters, empower Jace 5. (Put five loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
Whenever you gain life, put a loyalty counter on each planeswalker you control.

## Argent Dais
{1}{W} — Artifact — rare
This artifact enters with two oil counters on it.
Whenever two or more creatures attack, put an oil counter on this artifact.
{2}, {T}, Remove two oil counters from this artifact: Exile another target nonland permanent. Its controller draws two cards.

## Frenetic Sliver
{1}{U}{R} — Creature — Sliver — 2/2 — uncommon
All Slivers have "{0}: If this permanent is on the battlefield, flip a coin. If you win the flip, exile this permanent and return it to the battlefield under its owner's control at the beginning of the next end step. If you lose the flip, sacrifice it."

## Skyward Spider
{W/U}{W/U} — Creature — Spider Human Hero — 2/2 — common
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
This creature has flying as long as it's modified. (Equipment, Auras you control, and counters are modifications.)

## Scion of Glaciers
{2}{U}{U} — Creature — Elemental — 2/5 — uncommon
{U}: This creature gets +1/-1 until end of turn.

## Quarantine Field
{X}{X}{W}{W} — Enchantment — mythic
This enchantment enters with X isolation counters on it.
When this enchantment enters, for each isolation counter on it, exile up to one target nonland permanent an opponent controls until this enchantment leaves the battlefield.

## Trailblazer's Boots
{2} — Artifact — Equipment — uncommon
Equipped creature has nonbasic landwalk. (It can't be blocked as long as defending player controls a nonbasic land.)
Equip {2}

## Gorgon's Head
{1} — Artifact — Equipment — uncommon
Equipped creature has deathtouch.
Equip {2}

## Syr Gwyn, Hero of Ashvale
{3}{R}{W}{B} — Legendary Creature — Human Knight — 5/5 — mythic
Vigilance, menace
Whenever an equipped creature you control attacks, you draw a card and you lose 1 life.
Equipment you control have equip Knight {0}.

## Invisibility
{U}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't be blocked except by Walls.

## Scorched Earth
{X}{R} — Sorcery — rare
As an additional cost to cast this spell, discard X land cards.
Destroy X target lands.

## Taigam, Master Opportunist
{1}{U} — Legendary Creature — Human Monk — 2/2 — mythic
Flurry — Whenever you cast your second spell each turn, copy it, then exile the spell you cast with four time counters on it. If it doesn't have suspend, it gains suspend. (At the beginning of its owner's upkeep, they remove a time counter. When the last is removed, they may play it without paying its mana cost. If it's a creature, it has haste.)

## Deploy the Gatewatch
{4}{W}{W} — Sorcery — mythic
Look at the top seven cards of your library. Put up to two planeswalker cards from among them onto the battlefield. Put the rest on the bottom of your library in a random order.

## Ozox, the Clattering King
{2}{B} — Legendary Creature — Skeleton Noble — 3/2 — uncommon
Ozox can't block.
When Ozox dies, create Jumblebones, a legendary 2/1 black Skeleton creature token with "Jumblebones can't block" and "When Jumblebones leaves the battlefield, return target card named Ozox, the Clattering King from your graveyard to your hand."

## Calibrated Blast
{2}{R} — Instant — rare
Reveal cards from the top of your library until you reveal a nonland card. Put the revealed cards on the bottom of your library in a random order. When you reveal a nonland card this way, Calibrated Blast deals damage equal to that card's mana value to any target.
Flashback {3}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Avenging Arrow
{2}{W} — Instant — common
Destroy target creature that dealt damage this turn.

## Death Pulse
{2}{B}{B} — Instant — uncommon
Target creature gets -4/-4 until end of turn.
Cycling {1}{B}{B} ({1}{B}{B}, Discard this card: Draw a card.)
When you cycle this card, you may have target creature get -1/-1 until end of turn.

## Horobi, Death's Wail
{2}{B}{B} — Legendary Creature — Spirit — 4/4 — rare
Flying
Whenever a creature becomes the target of a spell or ability, destroy that creature.

## Thopter Engineer
{2}{R} — Creature — Human Artificer — 1/3 — uncommon
When this creature enters, create a 1/1 colorless Thopter artifact creature token with flying.
Artifact creatures you control have haste. (They can attack and {T} as soon as they come under your control.)

## Terminal Agony
{2}{B}{R} — Sorcery — common
Destroy target creature.
Madness {B}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Clear the Stage
{4}{B} — Instant — uncommon
Target creature gets -3/-3 until end of turn. If you control a creature with power 4 or greater, you may return up to one target creature card from your graveyard to your hand.

## Nether Spirit
{1}{B}{B} — Creature — Spirit — 2/2 — rare
At the beginning of your upkeep, if this card is the only creature card in your graveyard, you may return this card to the battlefield.

## Horizon Explorer
{2}{G} — Creature — Insect Scout — 2/4 — rare
Lands you control enter untapped.
Whenever you attack a player, create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")

## Runehorn Hellkite
{5}{R} — Creature — Dragon — 5/5 — rare
Flying
{5}{R}, Exile this card from your graveyard: Each player discards their hand, then draws seven cards.

## Warkite Marauder
{1}{U} — Creature — Human Pirate — 2/1 — rare
Flying
Whenever this creature attacks, target creature defending player controls loses all abilities and has base power and toughness 0/1 until end of turn.

## Baron Helmut Zemo
{B}{B}{B} — Legendary Creature — Human Noble Villain — 3/3 — rare
Whenever you cast a black spell from your hand, Baron Helmut Zemo connives.
Boast — Exile any number of black cards from your graveyard with fifteen or more black mana symbols among their mana costs: Copy those exiled cards. You may cast up to three of the copies without paying their mana costs. (Activate only if this creature attacked this turn and only once each turn.)

## Joraga Visionary
{3}{G} — Creature — Elf Wizard — 3/2 — common
When this creature enters, draw a card.

## Skycoach Conductor // All Aboard
{2}{U} // {U} — Creature — Bird Pilot // Instant — 2/3 — rare
Flash
Flying, vigilance
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Exile target non-Pilot creature you control, then return that card to the battlefield under its owner's control.

## Cid, Freeflier Pilot
{1}{W} — Legendary Creature — Human Warrior Pilot — 2/2 — rare
Equipment and Vehicle spells you cast cost {1} less to cast.
Jump — During your turn, Cid has flying.
{2}, {T}: Return target Equipment or Vehicle card from your graveyard to your hand.

## Urban Burgeoning
{G} — Enchantment — Aura — common
Enchant land
Enchanted land has "Untap this land during each other player's untap step."

## God-Eternal Oketra
{3}{W}{W} — Legendary Creature — Zombie God — 3/6 — mythic
Double strike
Whenever you cast a creature spell, create a 4/4 black Zombie Warrior creature token with vigilance.
When God-Eternal Oketra dies or is put into exile from the battlefield, you may put it into its owner's library third from the top.

## Rootwater Hunter
{2}{U} — Creature — Merfolk — 1/1 — uncommon
{T}: This creature deals 1 damage to any target.

## Tranquilize
{1}{U} — Sorcery — common
Tap target creature an opponent controls and put three stun counters on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Fearless Pup
{R} — Creature — Wolf — 1/1 — common
First strike
Boast — {2}{R}: This creature gets +2/+0 until end of turn. (Activate only if this creature attacked this turn and only once each turn.)

## Ancient Craving
{3}{B} — Sorcery — uncommon
You draw three cards and you lose 3 life.

## Ajani's Aid
{2}{G}{W} — Enchantment — rare
When this enchantment enters, you may search your library and/or graveyard for a card named Ajani, Valiant Protector, reveal it, and put it into your hand. If you search your library this way, shuffle.
Sacrifice this enchantment: Prevent all combat damage a creature of your choice would deal this turn.

## Icingdeath, Frost Tyrant
{2}{W}{W} — Legendary Creature — Dragon — 4/3 — mythic
Flying, vigilance
When Icingdeath, Frost Tyrant dies, create Icingdeath, Frost Tongue, a legendary white Equipment artifact token with "Equipped creature gets +2/+0," "Whenever equipped creature attacks, tap target creature defending player controls," and equip {2}.

## Fearless Swashbuckler
{1}{U}{R} — Creature — Fish Pirate — 3/3 — rare
Haste
Vehicles you control have haste.
Whenever you attack, if a Pirate and a Vehicle attacked this combat, draw three cards, then discard two cards.

## Soul Enervation
{3}{B} — Enchantment — uncommon
Flash
When this enchantment enters, target creature gets -4/-4 until end of turn.
Whenever one or more creature cards leave your graveyard, each opponent loses 1 life and you gain 1 life.

## Stingmoggie
{3}{R} — Creature — Elemental — 0/0 — common
This creature enters with two +1/+1 counters on it.
{3}{R}, Remove a +1/+1 counter from this creature: Destroy target artifact or land.

## Exiled Boggart
{1}{B} — Creature — Goblin Rogue — 2/2 — common
When this creature dies, discard a card.

## Caretaker's Talent
{2}{W} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
Whenever one or more tokens you control enter, draw a card. This ability triggers only once each turn.
{W}: Level 2
When this Class becomes level 2, create a token that's a copy of target token you control.
{3}{W}: Level 3
Creature tokens you control get +2/+2.

## Torsten, Founder of Benalia
{5}{G}{W} — Legendary Creature — Human Soldier — 7/7 — mythic
When Torsten enters, reveal the top seven cards of your library. Put any number of creature and/or land cards from among them into your hand and the rest on the bottom of your library in a random order.
When Torsten dies, create seven 1/1 white Soldier creature tokens.

## Faith of the Devoted
{2}{B} — Enchantment — uncommon
Whenever you cycle or discard a card, you may pay {1}. If you do, each opponent loses 2 life and you gain 2 life.

## Bello, Bard of the Brambles
{1}{R}{G} — Legendary Creature — Raccoon Bard — 3/3 — mythic
During your turn, each non-Equipment artifact and non-Aura enchantment you control with mana value 4 or greater is a 4/4 Elemental creature in addition to its other types and has indestructible, haste, and "Whenever this creature deals combat damage to a player, draw a card."

## Red Mage's Rapier
{1}{R} — Artifact — Equipment — common
Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
Equipped creature has "Whenever you cast a noncreature spell, this creature gets +2/+0 until end of turn" and is a Wizard in addition to its other types.
Equip {3}

## Ember Shot
{6}{R} — Instant — common
Ember Shot deals 3 damage to any target.
Draw a card.

## Horned Kavu
{R}{G} — Creature — Kavu — 3/4 — common
When this creature enters, return a red or green creature you control to its owner's hand.

## Bloodmist Infiltrator
{2}{B} — Creature — Vampire — 3/1 — uncommon
Whenever this creature attacks, you may sacrifice another creature. If you do, this creature can't be blocked this turn.

## Prickleboar
{4}{R} — Creature — Boar — 3/3 — common
During your turn, this creature gets +2/+0 and has first strike. (It deals combat damage before creatures without first strike.)

## Dictate of Kruphix
{1}{U}{U} — Enchantment — rare
Flash (You may cast this spell any time you could cast an instant.)
At the beginning of each player's draw step, that player draws an additional card.

## Siren of the Fanged Coast
{3}{U}{U} — Creature — Siren — 1/1 — uncommon
Flying
Tribute 3 (As this creature enters, an opponent of your choice may put three +1/+1 counters on it.)
When this creature enters, if tribute wasn't paid, gain control of target creature.

## Redress Fate
{6}{W}{W} — Sorcery — rare
Return all artifact and enchantment cards from your graveyard to the battlefield.
Miracle {3}{W} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

## Nameless Inversion
{1}{B} — Kindred Instant — Shapeshifter — uncommon
Changeling (This card is every creature type.)
Target creature gets +3/-3 and loses all creature types until end of turn.

## Rampaging Yao Guai
{X}{G}{G}{G} — Creature — Bear Mutant — 2/2 — rare
Vigilance, trample
This creature enters with X +1/+1 counters on it.
When this creature enters, destroy any number of target artifacts and/or enchantments with total mana value X or less.

## Life from the Loam
{1}{G} — Sorcery — rare
Return up to three target land cards from your graveyard to your hand.
Dredge 3 (If you would draw a card, you may mill three cards instead. If you do, return this card from your graveyard to your hand.)

## Bloodcrazed Goblin
{R} — Creature — Goblin Berserker — 2/2 — common
This creature can't attack unless an opponent has been dealt damage this turn.

## Relive the Past
{5}{G}{W} — Sorcery — rare
Return up to one target artifact card, up to one target land card, and up to one target non-Aura enchantment card from your graveyard to the battlefield. They are 5/5 Elemental creatures in addition to their other types.

## Spontaneous Artist
{3}{R} — Creature — Human Rogue — 3/3 — common
When this creature enters, you get {E} (an energy counter).
Pay {E}: Target creature gains haste until end of turn.

## Squirrel Mob
{1}{G}{G} — Creature — Squirrel — 2/2 — rare
This creature gets +1/+1 for each other Squirrel on the battlefield.

## Supplant Form
{4}{U}{U} — Instant — rare
Return target creature to its owner's hand. You create a token that's a copy of that creature.

## Massacre Girl, Known Killer
{2}{B}{B} — Legendary Creature — Human Assassin — 4/4 — mythic
Menace
Creatures you control have wither. (They deal damage to creatures in the form of -1/-1 counters.)
Whenever a creature an opponent controls dies, if its toughness was less than 1, draw a card.

## Blood Clock
{4} — Artifact — rare
At the beginning of each player's upkeep, that player returns a permanent they control to its owner's hand unless they pay 2 life.

## Frantic Firebolt
{2}{R} — Instant — common
Frantic Firebolt deals X damage to target creature, where X is 2 plus the number of cards in your graveyard that are instant cards, sorcery cards, and/or have an Adventure.

## Territorial Gorger
{3}{R} — Creature — Gremlin — 2/2 — rare
Trample
Whenever you get one or more {E} (energy counters), this creature gets +2/+2 until end of turn.

## Take Down
{G} — Sorcery — common
Choose one —
• Take Down deals 4 damage to target creature with flying.
• Take Down deals 1 damage to each creature with flying.

## Taste for Mayhem
{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+0.
Hellbent — Enchanted creature gets an additional +2/+0 as long as you have no cards in hand.

## Illvoi Operative
{1}{U} — Creature — Jellyfish Rogue — 2/1 — common
Whenever you cast your second spell each turn, put a +1/+1 counter on this creature.

## Robber Fly
{2}{R} — Creature — Insect — 1/1 — uncommon
Flying
Whenever this creature becomes blocked, defending player discards all the cards in their hand, then draws that many cards.

## Creature Bond
{1}{U} — Enchantment — Aura — common
Enchant creature
When enchanted creature dies, this Aura deals damage equal to that creature's toughness to the creature's controller.

## Droning Bureaucrats
{3}{W} — Creature — Human Advisor — 1/4 — uncommon
{X}, {T}: Each creature with mana value X can't attack or block this turn.

## Lost in the Woods
{3}{G}{G} — Enchantment — rare
Whenever a creature attacks you or a planeswalker you control, reveal the top card of your library. If it's a Forest card, remove that creature from combat. Then put the revealed card on the bottom of your library.

## Rolling Thunder
{X}{R}{R} — Sorcery — uncommon
Rolling Thunder deals X damage divided as you choose among any number of targets.

## Case of the Trampled Garden
{2}{G} — Enchantment — Case — uncommon
When this Case enters, distribute two +1/+1 counters among one or two target creatures you control.
To solve — Creatures you control have total power 8 or greater. (If unsolved, solve at the beginning of your end step.)
Solved — Whenever you attack, put a +1/+1 counter on target attacking creature. It gains trample until end of turn.

## Metathran Zombie
{1}{U} — Creature — Metathran Zombie — 1/1 — common
{B}: Regenerate this creature.

## Containment Membrane
{2}{U} — Enchantment — Aura — common
Surge {U} (You may cast this spell for its surge cost if you or a teammate has cast another spell this turn.)
Enchant creature
Enchanted creature doesn't untap during its controller's untap step.

## Mu Yanling, Wind Rider
{2}{U}{U} — Legendary Creature — Human Wizard Pilot — 2/4 — mythic
When Mu Yanling enters, create a 3/2 colorless Vehicle artifact token with crew 1.
Vehicles you control have flying.
Whenever one or more creatures you control with flying deal combat damage to a player, draw a card.

## Lim-Dûl's Vault
{U}{B} — Instant — uncommon
Look at the top five cards of your library. As many times as you choose, you may pay 1 life, put those cards on the bottom of your library in any order, then look at the top five cards of your library. Then shuffle and put the last cards you looked at this way on top in any order.

## Abzan Charm
{W}{B}{G} — Instant — uncommon
Choose one —
• Exile target creature with power 3 or greater.
• You draw two cards and you lose 2 life.
• Distribute two +1/+1 counters among one or two target creatures.

## Kjeldoran Pride
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+2.
{2}{U}: Attach this Aura to target creature other than enchanted creature.

## Forgestoker Dragon
{4}{R}{R} — Creature — Dragon — 5/4 — rare
Flying
{1}{R}: This creature deals 1 damage to target creature. That creature can't block this combat. Activate only if this creature is attacking.

## Builder's Bane
{X}{X}{R} — Sorcery — common
Destroy X target artifacts. Builder's Bane deals damage to each player equal to the number of artifacts they controlled that were put into a graveyard this way.

## Great Oak Guardian
{5}{G} — Creature — Treefolk — 4/5 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Reach
When this creature enters, creatures target player controls get +2/+2 until end of turn. Untap them.

## Paradise Mantle
{0} — Artifact — Equipment — uncommon
Equipped creature has "{T}: Add one mana of any color."
Equip {1}

## Saheeli Rai
{1}{U}{R} — Legendary Planeswalker — Saheeli — mythic
+1: Scry 1. Saheeli Rai deals 1 damage to each opponent.
−2: Create a token that's a copy of target artifact or creature you control, except it's an artifact in addition to its other types. That token gains haste. Exile it at the beginning of the next end step.
−7: Search your library for up to three artifact cards with different names, put them onto the battlefield, then shuffle.

## Polymorphist's Jest
{1}{U}{U} — Instant — rare
Until end of turn, each creature target player controls loses all abilities and becomes a blue Frog with base power and toughness 1/1.

## Whack
{3}{B} — Sorcery — uncommon
This spell costs {3} less to cast if it targets a white creature.
Target creature gets -4/-4 until end of turn.

## Fiery Finish
{4}{R}{R} — Sorcery — uncommon
Fiery Finish deals 7 damage to target creature.

## Grab the Prize
{1}{R} — Sorcery — common
As an additional cost to cast this spell, discard a card.
Draw two cards. If the discarded card wasn't a land card, Grab the Prize deals 2 damage to each opponent.

## Vision of Love
{1}{R} — Instant — common
You may sacrifice an artifact or discard a card. If you do, draw two cards.

## Vigorbloom Charm
{G}{W} — Instant — uncommon
Choose one —
• Target permanent you control gains hexproof and indestructible until end of turn.
• You draw a card and gain 3 life.
• Put a +1/+1 counter on target creature you control. Then it fights target creature an opponent controls. (Each deals damage equal to its power to the other.)

## Glider Kids
{2}{W} — Creature — Human Pilot Ally — 2/3 — common
Flying
When this creature enters, scry 1. (Look at the top card of your library. You may put it on the bottom.)

## Brawl-Bash Ogre
{2}{B}{R} — Creature — Ogre Warrior — 3/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Whenever this creature attacks, you may sacrifice another creature. If you do, this creature gets +2/+2 until end of turn.

## Golgari Signet
{2} — Artifact — uncommon
{1}, {T}: Add {B}{G}.

## Fiery Conclusion
{1}{R} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Fiery Conclusion deals 5 damage to target creature.

## Sentry Oak
{4}{W} — Creature — Treefolk Warrior — 3/5 — uncommon
Defender
At the beginning of combat on your turn, you may clash with an opponent. If you win, this creature gets +2/+0 and loses defender until end of turn. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Sensor Splicer
{4}{W} — Creature — Phyrexian Artificer — 1/1 — common
When this creature enters, create a 3/3 colorless Phyrexian Golem artifact creature token.
Golem creatures you control have vigilance.

## Peer Pressure
{3}{U} — Sorcery — rare
Choose a creature type. If you control more creatures of that type than each other player, you gain control of all creatures of that type. (This effect lasts indefinitely.)

## Alchemax Slayer-Bots
{2}{U} — Artifact Creature — Robot Villain — 2/2 — common
When this creature enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Oxidda Scrapmelter
{3}{R} — Creature — Beast — 3/3 — uncommon
When this creature enters, destroy target artifact.

## Angel's Herald
{W} — Creature — Human Cleric — 1/1 — uncommon
{2}{W}, {T}, Sacrifice a green creature, a white creature, and a blue creature: Search your library for a card named Empyrial Archangel, put it onto the battlefield, then shuffle.

## Colossification
{5}{G}{G} — Enchantment — Aura — rare
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature gets +20/+20.

## Q, Your Illustrious Host
{W}{U}{B}{R}{G} — Legendary Creature — Q — 5/5 — rare
Tap three untapped Faeries you control: Exile cards from the top of your library until you exile a nonland card. You may cast that card without paying its mana cost.

## Brilliant Ultimatum
{W}{W}{U}{U}{U}{B}{B} — Sorcery — rare
Exile the top five cards of your library. An opponent separates those cards into two piles. You may play lands and cast spells from one of those piles. If you cast a spell this way, you cast it without paying its mana cost.

## Goblin Psychopath
{3}{R} — Creature — Goblin Mutant — 5/5 — uncommon
Whenever this creature attacks or blocks, flip a coin. If you lose the flip, the next time it would deal combat damage this turn, it deals that damage to you instead.

## Rampaging Baloths
{4}{G}{G} — Creature — Beast — 6/6 — rare
Trample
Landfall — Whenever a land you control enters, create a 4/4 green Beast creature token.

## Marauding Blight-Priest
{2}{B} — Creature — Vampire Cleric — 3/2 — common
Whenever you gain life, each opponent loses 1 life.

## Anthem of Champions
{G}{W} — Enchantment — rare
Creatures you control get +1/+1.

## Sins of the Past
{4}{B}{B} — Sorcery — rare
Until end of turn, you may cast target instant or sorcery card from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead. Exile Sins of the Past.

## Sleep Paralysis
{3}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.

## Lifeblood Hydra
{X}{G}{G}{G} — Creature — Hydra — 0/0 — rare
Trample
This creature enters with X +1/+1 counters on it.
When this creature dies, you gain life and draw cards equal to its power.

## Smothering Abomination
{2}{B}{B} — Creature — Eldrazi — 4/3 — rare
Devoid (This card has no color.)
Flying
At the beginning of your upkeep, sacrifice a creature.
Whenever you sacrifice a creature, draw a card.

## Myr Quadropod
{4} — Artifact Creature — Myr — 1/4 — common
{3}: Switch this creature's power and toughness until end of turn.

## Ironwright's Cleansing
{2}{W} — Sorcery — common
Exile target artifact or enchantment.

## Call to Mind
{2}{U} — Sorcery — uncommon
Return target instant or sorcery card from your graveyard to your hand.

## Ostiary Thrull
{3}{B} — Creature — Thrull — 2/2 — common
{W}, {T}: Tap target creature.

## Hierophant's Chalice
{3} — Artifact — common
When this artifact enters, target opponent loses 1 life and you gain 1 life.
{T}: Add {C}.

## Invisible Woman
{2}{W} — Legendary Creature — Human Hero — 3/3 — mythic
At the beginning of combat on your turn, if you've cast a noncreature spell this turn, create a 0/3 colorless Wall creature token with defender and reach.
Whenever you attack, you may pay {R}{G}{W}{U}. When you do, target creature gets +1/+0 until end of turn for each creature you control and can't be blocked this turn.

## Lightwalker
{1}{W} — Creature — Human Warrior — 2/1 — common
This creature has flying as long as it has a +1/+1 counter on it.
