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

## Palace Siege
{3}{B}{B} — Enchantment — rare
As this enchantment enters, choose Khans or Dragons.
• Khans — At the beginning of your upkeep, return target creature card from your graveyard to your hand.
• Dragons — At the beginning of your upkeep, each opponent loses 2 life and you gain 2 life.

## Airbending Lesson
{2}{W} — Instant — Lesson — common
Airbend target nonland permanent. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)
Draw a card.

## Crowded Crypt
{2}{B} — Artifact — rare
{T}: Add {B}.
Whenever a creature you control dies, put a corpse counter on this artifact.
{4}{B}{B}, {T}, Sacrifice this artifact: Create a 2/2 black Zombie creature token with decayed for each corpse counter on this artifact. (A creature with decayed can't block. When it attacks, sacrifice it at end of combat.)

## Abiding Grace
{2}{W} — Enchantment — uncommon
At the beginning of your end step, choose one —
• You gain 1 life.
• Return target creature card with mana value 1 from your graveyard to the battlefield.

## Fiery Bombardment
{1}{R} — Enchantment — rare
Chroma — {2}, Sacrifice a creature: This enchantment deals damage to any target equal to the number of red mana symbols in the sacrificed creature's mana cost.

## Batwing Brume
{1}{W/B} — Instant — uncommon
Prevent all combat damage that would be dealt this turn if {W} was spent to cast this spell. Each player loses 1 life for each attacking creature they control if {B} was spent to cast this spell. (Do both if {W}{B} was spent.)

## Cathar's Call
{2}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has vigilance and "At the beginning of your end step, create a 1/1 white Human creature token."

## Misstep
{1}{U} — Sorcery — common
Creatures target player controls don't untap during that player's next untap step.

## Squee, Goblin Nabob
{2}{R} — Legendary Creature — Goblin — 1/1 — uncommon
At the beginning of your upkeep, you may return this card from your graveyard to your hand.

## Retrofitter Foundry
{1} — Artifact — rare
{3}: Untap this artifact.
{2}, {T}: Create a 1/1 colorless Servo artifact creature token.
{1}, {T}, Sacrifice a Servo: Create a 1/1 colorless Thopter artifact creature token with flying.
{T}, Sacrifice a Thopter: Create a 4/4 colorless Construct artifact creature token.

## Moment of Silence
{W} — Instant — common
Target player skips their next combat phase this turn.

## Havengul Lich
{3}{U}{B} — Creature — Zombie Wizard — 4/4 — mythic
{1}: You may cast target creature card in a graveyard this turn. When you cast it this turn, this creature gains all activated abilities of that card until end of turn.

## Shu Defender
{2}{W} — Creature — Human Soldier — 2/2 — common
Whenever this creature blocks, it gets +0/+2 until end of turn.

## Rise of the Eldrazi
{9}{C}{C}{C} — Sorcery — rare
This spell can't be countered.
Destroy target permanent. Target player draws four cards. Take an extra turn after this one.
Exile Rise of the Eldrazi.

## Paradox Zone
{4}{G} — Enchantment — rare
This enchantment enters with a growth counter on it.
At the beginning of your end step, double the number of growth counters on this enchantment. Then create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it, where X is the number of growth counters on this enchantment.

## Sharding Sphinx
{4}{U}{U} — Artifact Creature — Sphinx — 4/4 — rare
Flying
Whenever an artifact creature you control deals combat damage to a player, you may create a 1/1 blue Thopter artifact creature token with flying.

## Stinging Lionfish
{1}{U} — Enchantment Creature — Fish — 2/1 — uncommon
Whenever you cast your first spell during each opponent's turn, you may tap or untap target nonland permanent.

## Treasure Chest
{3} — Artifact — rare
{4}, Sacrifice this artifact: Roll a d20.
1 | Trapped! — You lose 3 life.
2—9 | Create five Treasure tokens.
10—19 | You gain 3 life and draw three cards.
20 | Search your library for a card. If it's an artifact card, you may put it onto the battlefield. Otherwise, put that card into your hand. Then shuffle.

## Pattern Buffer Preservation
{1}{B} — Sorcery — common
Look at the top two cards of your library. Put one of them into your hand and the other into your graveyard.
Beam me up {1}{B} (You may cast this card from your graveyard for {1}{B} if you also return a creature you control to its owner's hand. Then exile this spell.)

## Waxen Shapethief
{3}{U} — Creature — Shapeshifter — 0/0 — rare
Flash
You may have this creature enter as a copy of an artifact or creature you control.
Cycling {2} ({2}, Discard this card: Draw a card.)

## First Contact
{1}{G} — Instant — common
Mill four cards. You may put a permanent card from among them into your hand. If this spell is the first spell you've cast this game, you gain 2 life. (To mill four cards, put the top four cards of your library into your graveyard.)

## Luxknight Breacher
{3}{W} — Creature — Human Knight — 2/2 — common
This creature enters with a +1/+1 counter on it for each other creature and/or artifact you control.

## Ancestral Knowledge
{1}{U} — Enchantment — rare
Cumulative upkeep {1} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
When this enchantment enters, look at the top ten cards of your library, then exile any number of them and put the rest back on top of your library in any order.
When this enchantment leaves the battlefield, shuffle your library.

## Lutri, the Spellchaser
{1}{U/R}{U/R} — Legendary Creature — Elemental Otter — 3/2 — rare
Companion — Each nonland card in your starting deck has a different name. (If this card is your chosen companion, you may put it into your hand from outside the game for {3} as a sorcery.)
Flash
When Lutri enters, if you cast it, copy target instant or sorcery spell you control. You may choose new targets for the copy.

## Destructive Revelry
{R}{G} — Instant — uncommon
Destroy target artifact or enchantment. Destructive Revelry deals 2 damage to that permanent's controller.

## Rhystic Circle
{2}{W}{W} — Enchantment — common
{1}: Any player may pay {1}. If no one does, the next time a source of your choice would deal damage to you this turn, prevent that damage.

## Mardu Siegebreaker
{1}{R}{W}{B} — Creature — Human Warrior — 4/4 — rare
Deathtouch, haste
When this creature enters, exile up to one other target creature you control until this creature leaves the battlefield.
Whenever this creature attacks, for each opponent, create a tapped token that's a copy of the exiled card attacking that opponent. At the beginning of your next end step, sacrifice those tokens.

## Lady of Laughter
{3}{W}{W} — Creature — Faerie Noble — 4/5 — rare
Flying
Celebration — At the beginning of your end step, if two or more nonland permanents entered the battlefield under your control this turn, draw a card.

## Airborne Aid
{3}{U} — Sorcery — common
Draw a card for each Bird on the battlefield.

## Soulstinger
{3}{B} — Creature — Scorpion Demon — 4/5 — common
When this creature enters, put two -1/-1 counters on target creature you control.
When this creature dies, you may put a -1/-1 counter on target creature for each -1/-1 counter on this creature.

## Chief of the Foundry
{3} — Artifact Creature — Construct — 2/3 — uncommon
Other artifact creatures you control get +1/+1.

## Ritual of Hope
{1}{W} — Instant — uncommon
Creatures you control get +1/+1 until end of turn.
Coven — If you control three or more creatures with different powers, creatures you control get +2/+1 until end of turn instead.

## Malevolent Rumble
{1}{G} — Sorcery — common
Reveal the top four cards of your library. You may put a permanent card from among them into your hand. Put the rest into your graveyard. Create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

## Audacious Infiltrator
{1}{W} — Creature — Dwarf Rogue — 3/1 — common
This creature can't be blocked by artifact creatures.

## Notorious Assassin
{3}{B} — Creature — Human Spellshaper Assassin — 2/2 — rare
{2}{B}, {T}, Discard a card: Destroy target nonblack creature. It can't be regenerated.

## Dictate of the Twin Gods
{3}{R}{R} — Enchantment — rare
Flash
If a source would deal damage to a permanent or player, it deals double that damage to that permanent or player instead.

## Lose Focus
{1}{U} — Instant — common
Replicate {U} (When you cast this spell, copy it for each time you paid its replicate cost. You may choose new targets for the copies.)
Counter target spell unless its controller pays {2}.

## Concealing Curtains // Revealing Eye
{B} — Creature — Wall // Creature — Eye Horror — 0/4 — rare
Defender
{2}{B}: Transform this creature. Activate only as a sorcery. // Menace
When this creature transforms into Revealing Eye, target opponent reveals their hand. You may choose a nonland card from it. If you do, that player discards that card, then draws a card.

## Scarred Puma
{R} — Creature — Cat — 2/1 — common
This creature can't attack unless a black or green creature also attacks.

## Jet, Rebel Leader
{3}{W} — Legendary Creature — Human Rebel Ally — 3/4 — rare
Whenever Jet attacks, look at the top five cards of your library. You may put a creature card with mana value 3 or less from among them onto the battlefield tapped and attacking. Put the rest on the bottom of your library in a random order.

## Seedglaive Mentor
{1}{R}{W} — Creature — Mouse Soldier — 3/2 — uncommon
Vigilance, haste
Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, put a +1/+1 counter on it.

## Vectis Silencers
{2}{U} — Artifact Creature — Human Rogue — 1/2 — common
{2}{B}: This creature gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy that creature.)

## Cremate
{B} — Instant — common
Exile target card from a graveyard.
Draw a card.

## Bearer of Glory
{1}{W} — Creature — Human Soldier — 2/1 — common
During your turn, this creature has first strike.
{4}{W}: Creatures you control get +1/+1 until end of turn.

## Shao Jun
{1}{U}{R} — Legendary Creature — Human Assassin — 3/3 — uncommon
Leap Strike — During your turn, Shao Jun has flying and first strike.
Rope Dart — Tap two untapped artifacts you control: Shao Jun deals 1 damage to each opponent.

## The Wind Crystal
{2}{W}{W} — Legendary Artifact — rare
White spells you cast cost {1} less to cast.
If you would gain life, you gain twice that much life instead.
{4}{W}{W}, {T}: Creatures you control gain flying and lifelink until end of turn.

## Flamescroll Celebrant // Revel in Silence
{1}{R} — Creature — Human Shaman // Instant — 2/1 — rare
Whenever an opponent activates an ability that isn't a mana ability, this creature deals 1 damage to that player.
{1}{R}: This creature gets +2/+0 until end of turn. // Your opponents can't cast spells or activate planeswalkers' loyalty abilities this turn.
Exile Revel in Silence.

## Hypochondria
{1}{W} — Enchantment — uncommon
{W}, Discard a card: Prevent the next 3 damage that would be dealt to any target this turn.
{W}, Sacrifice this enchantment: Prevent the next 3 damage that would be dealt to any target this turn.

## Thirsting Bloodlord
{2}{B}{B} — Creature — Vampire — 3/3 — uncommon
Other Vampires you control get +1/+1.

## Daybreak Combatants
{2}{R} — Creature — Human Warrior — 2/2 — common
Haste (This creature can attack and {T} as soon as it comes under your control.)
When this creature enters, target creature gets +2/+0 until end of turn.

## Bristling Boar
{3}{G} — Creature — Boar — 4/3 — common
This creature can't be blocked by more than one creature.

## Illusory Demon
{1}{U}{B} — Creature — Demon Illusion — 4/3 — uncommon
Flying
When you cast a spell, sacrifice this creature.

## Dawnfluke
{3}{W} — Creature — Elemental — 0/3 — common
Flash
When this creature enters, prevent the next 3 damage that would be dealt to any target this turn.
Evoke {W} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Dwarven Thaumaturgist
{2}{R} — Creature — Dwarf Shaman — 1/2 — rare
{T}: Switch target creature's power and toughness until end of turn.

## Tainted Treats
{1}{B}{G} — Instant — uncommon
Destroy target artifact or creature. If its mana value was 4 or less, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Windwright Mage
{W}{U}{B} — Artifact Creature — Human Wizard — 2/2 — common
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
This creature has flying as long as an artifact card is in your graveyard.

## Glaring Spotlight
{1} — Artifact — rare
Creatures your opponents control with hexproof can be the targets of spells and abilities you control as though they didn't have hexproof.
{3}, Sacrifice this artifact: Creatures you control gain hexproof until end of turn and can't be blocked this turn.

## Guardian Zendikon
{2}{W} — Enchantment — Aura — common
Enchant land
Enchanted land is a 2/6 white Wall creature with defender. It's still a land.
When enchanted land dies, return that card to its owner's hand.

## Grim Return
{2}{B} — Instant — rare
Choose target creature card in a graveyard that was put there from the battlefield this turn. Put that card onto the battlefield under your control.

## Lyla, Holographic Assistant
{3}{U} — Legendary Artifact Creature — Illusion Advisor — 2/2 — uncommon
Whenever you draw a card, put a +1/+1 counter on target creature.

## Gnarlwood Dryad
{G} — Creature — Dryad Horror — 1/1 — uncommon
Deathtouch
Delirium — This creature gets +2/+2 as long as there are four or more card types among cards in your graveyard.

## Tanglesap
{1}{G} — Instant — common
Prevent all combat damage that would be dealt this turn by creatures without trample.

## Wear Down
{1}{G} — Sorcery — uncommon
Gift a card (You may promise an opponent a gift as you cast this spell. If you do, they draw a card before its other effects.)
Destroy target artifact or enchantment. If the gift was promised, instead destroy two target artifacts and/or enchantments.

## Fleshmad Steed
{1}{B} — Creature — Horse — 2/2 — common
Whenever another creature dies, tap this creature.

## Necravolver
{2}{B} — Creature — Volver — 2/2 — rare
Kicker {1}{G} and/or {W} (You may pay an additional {1}{G} and/or {W} as you cast this spell.)
If this creature was kicked with its {1}{G} kicker, it enters with two +1/+1 counters on it and with trample.
If this creature was kicked with its {W} kicker, it enters with a +1/+1 counter on it and with "Whenever this creature deals damage, you gain that much life."

## Orcish Mine
{1}{R}{R} — Enchantment — Aura — uncommon
Enchant land
This Aura enters with three ore counters on it.
At the beginning of your upkeep and whenever enchanted land becomes tapped, remove an ore counter from this Aura.
When the last ore counter is removed from this Aura, destroy enchanted land and this Aura deals 2 damage to that land's controller.

## Tiller Engine
{2} — Artifact Creature — Construct — 1/3 — rare
Whenever a land you control enters tapped, choose one —
• Untap that land.
• Tap target nonland permanent an opponent controls.

## Blaze Commando
{3}{R}{W} — Creature — Minotaur Soldier — 5/3 — uncommon
Whenever an instant or sorcery spell you control deals damage, create two 1/1 red and white Soldier creature tokens with haste.

## Assassin's Strike
{4}{B}{B} — Sorcery — uncommon
Destroy target creature. Its controller discards a card.

## Boseiju, Who Endures
(no cost) — Legendary Land — rare
{T}: Add {G}.
Channel — {1}{G}, Discard this card: Destroy target artifact, enchantment, or nonbasic land an opponent controls. That player may search their library for a land card with a basic land type, put it onto the battlefield, then shuffle. This ability costs {1} less to activate for each legendary creature you control.

## Outflank
{W} — Instant — common
Outflank deals damage to target attacking or blocking creature equal to the number of creatures you control.

## Greataxe
{1} — Artifact — Equipment — common
Equipped creature gets +4/+0.
Equip {5} ({5}: Attach to target creature you control. Equip only as a sorcery.)

## Éomer of the Riddermark
{4}{R} — Legendary Creature — Human Knight — 5/4 — uncommon
Haste
Whenever Éomer attacks, if you control a creature with the greatest power among creatures on the battlefield, create a 1/1 white Human Soldier creature token.

## Jumbo Cactuar
{5}{G}{G} — Creature — Plant — 1/7 — rare
10,000 Needles — Whenever this creature attacks, it gets +9999/+0 until end of turn.

## Exhume
{1}{B} — Sorcery — uncommon
Each player puts a creature card from their graveyard onto the battlefield.

## Noise Marine
{4}{R} — Creature — Astartes Warrior — 3/2 — uncommon
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
Sonic Blaster — When this creature enters, it deals damage equal to the number of spells you've cast this turn to any target.

## Georgiou, Terran Emperor
{4}{B}{B} — Legendary Creature — Human Rogue Noble — 4/6 — mythic
You don't lose the game for having 0 or less life.
At the beginning of your end step, you lose 3 life and draw a card. Then if your life total is 0 or less, create ten 1/1 red Officer creature tokens.

## Relic Axe
{2} — Artifact — Equipment — uncommon
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +1/+1. If it's a Warrior, it gets +2/+1 instead.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Cartouche of Solidarity
{W} — Enchantment — Aura Cartouche — common
Enchant creature you control
When this Aura enters, create a 1/1 white Warrior creature token with vigilance.
Enchanted creature gets +1/+1 and has first strike. (It deals combat damage before creatures without first strike.)

## Greenweaver Druid
{2}{G} — Creature — Elf Druid — 1/1 — uncommon
{T}: Add {G}{G}.

## Turn to Frog
{1}{U} — Instant — uncommon
Until end of turn, target creature loses all abilities and becomes a blue Frog with base power and toughness 1/1.

## Ninja's Blades
{2}{B} — Artifact — Equipment — rare
Job select
Equipped creature gets +1/+1, is a Ninja in addition to its other types, and has "Whenever this creature deals combat damage to a player, draw a card, then discard a card. That player loses life equal to the discarded card's mana value."
Mutsunokami — Equip {2}

## Sultai Soothsayer
{2}{B}{G}{U} — Creature — Snake Shaman — 2/5 — uncommon
When this creature enters, look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard.

## Ghitu Fire
{X}{R} — Sorcery — rare
You may cast this spell as though it had flash if you pay {2} more to cast it. (You may cast it any time you could cast an instant.)
Ghitu Fire deals X damage to any target.

## Chain of Vapor
{U} — Instant — uncommon
Return target nonland permanent to its owner's hand. Then that permanent's controller may sacrifice a land of their choice. If the player does, they may copy this spell and may choose a new target for that copy.

## Shagrat, Loot Bearer
{2}{B}{R} — Legendary Creature — Orc Soldier — 4/4 — rare
Whenever Shagrat attacks, attach up to one target Equipment to it. Then amass Orcs X, where X is the number of Equipment attached to Shagrat. (Control of the Equipment doesn't change. To amass Orcs X, put X +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

## Kitesail
{2} — Artifact — Equipment — common
Equipped creature gets +1/+0 and has flying.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Kinscaer Harpoonist
{3}{U} — Creature — Kithkin Soldier — 2/2 — common
Flying
Whenever this creature attacks, you may have target creature lose flying until end of turn.

## Eaten Alive
{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature or pay {3}{B}.
Exile target creature or planeswalker.

## Graywater's Fixer
{2}{B}{R} — Creature — Lizard Mercenary — 4/4 — rare
Each outlaw creature card in your graveyard has encore {X}, where X is its mana value. (Exile it and pay its encore cost: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Wall of Deceit
{1}{U} — Creature — Wall — 0/5 — uncommon
Defender (This creature can't attack.)
{3}: Turn this creature face down.
Morph {U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Ragged Short Spear
{1}{R} — Artifact — Equipment — common
When this Equipment enters, you may discard a card. If you do, draw two cards.
Equipped creature gets +2/+0.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Summon: Good King Mog XII
{4}{W} — Enchantment Creature — Saga Moogle — 4/4 — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I — Create two 1/2 white Moogle creature tokens with lifelink.
II, III — Whenever you cast a noncreature spell this turn, create a token that's a copy of a non-Saga token you control.
IV — Put two +1/+1 counters on each other Moogle you control.
Flying, lifelink

## Tattoo Ward
{2}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +1/+1 and has protection from enchantments. This effect doesn't remove this Aura.
Sacrifice this Aura: Destroy target enchantment.

## The Great Goblin
{1}{B/R}{B/R} — Legendary Creature — Goblin Noble — 3/2 — rare
Whenever you put one or more counters on a Goblin, Orc, or Army you control, The Great Goblin deals 2 damage to target opponent.
Whenever another Goblin, Orc, or Army you control dies, exile the top card of your library. You may play it until the end of your next turn.

## Desert Were-Worm
{4}{R}{R} — Creature — Dragon Wurm — 0/5 — rare
This creature gets +2/+0 for each Mountain you control.
Whenever you attack with creatures with total power 12 or greater for the first time each turn, untap all attacking creatures. After this phase, there is an additional combat phase.

## Repair and Recharge
{3}{W}{W} — Sorcery — uncommon
Return target artifact, enchantment, or planeswalker card from your graveyard to the battlefield. Create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

## Angelic Aberration
{5}{W} — Creature — Eldrazi Angel — 4/4 — rare
Devoid (This card has no color.)
Flying, vigilance
When this creature enters, sacrifice any number of creatures each with base power or toughness 1 or less. Create that many 4/4 colorless Eldrazi Angel creature tokens with flying and vigilance.

## Knight of the Holy Nimbus
{W}{W} — Creature — Human Rebel Knight — 2/2 — uncommon
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
If this creature would be destroyed, regenerate it. (Tap it, remove it from combat, and heal all damage on it.)
{2}: This creature can't be regenerated this turn. Only your opponents may activate this ability.

## Fire Nation Engineer
{2}{B} — Creature — Human Artificer — 2/3 — uncommon
Raid — At the beginning of your end step, if you attacked this turn, put a +1/+1 counter on another target creature or Vehicle you control.

## Air Marshal
{1}{U} — Creature — Human Soldier — 2/1 — common
{3}: Target Soldier gains flying until end of turn.

## Valgavoth, Terror Eater
{6}{B}{B}{B} — Legendary Creature — Elder Demon — 9/9 — mythic
Flying, lifelink
Ward—Sacrifice three nonland permanents.
If a card you didn't control would be put into an opponent's graveyard from anywhere, exile it instead.
During your turn, you may play cards exiled with Valgavoth. If you cast a spell this way, pay life equal to its mana value rather than pay its mana cost.

## Mystic Skyfish
{2}{U} — Creature — Fish — 3/1 — common
Whenever you draw your second card each turn, this creature gains flying until end of turn.

## Seymour Flux
{4}{B} — Legendary Creature — Spirit Avatar — 5/5 — rare
At the beginning of your upkeep, you may pay 1 life. If you do, draw a card and put a +1/+1 counter on Seymour Flux.

## Sulfur Elemental
{2}{R} — Creature — Elemental — 3/2 — uncommon
Flash
Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
White creatures get +1/-1.

## Zhulodok, Void Gorger
{5}{C} — Legendary Creature — Eldrazi — 7/4 — mythic
Colorless spells you cast from your hand with mana value 7 or greater have "Cascade, cascade." (When you cast one, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order. Then do it again.)

## Luke Cage, Power Man
{3}{W} — Legendary Creature — Human Hero — 2/5 — uncommon
Unbreakable Skin — Whenever Luke Cage attacks alone, he gets +2/+0 and gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy him.)

## Bumi, Eclectic Earthbender
{3}{G}{G} — Legendary Creature — Human Noble Ally — 4/4 — rare
When Bumi enters, earthbend 1. (Target land you control becomes a 0/0 creature with haste that's still a land. Put a +1/+1 counter on it. When it dies or is exiled, return it to the battlefield tapped.)
Whenever Bumi attacks, put two +1/+1 counters on each land creature you control.

## Dimension X Pizzasaur
{3}{B} — Artifact Creature — Food Alien Mutant — 2/1 — rare
When this creature enters, put two +1/+1 counters on target creature. When you do, destroy up to one target creature with mana value less than or equal to the number of counters among permanents you control.
{2}, {T}, Sacrifice this creature: You gain 3 life and each opponent loses 3 life.

## Adventuring Gear
{1} — Artifact — Equipment — uncommon
Landfall — Whenever a land you control enters, equipped creature gets +2/+2 until end of turn.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Geralf, Visionary Stitcher
{2}{U} — Legendary Creature — Human Wizard — 1/4 — rare
Zombies you control have flying.
{U}, {T}, Sacrifice another nontoken creature: Create an X/X blue Zombie creature token, where X is the sacrificed creature's toughness.

## Flesh Carver
{2}{B} — Creature — Human Wizard — 2/2 — rare
Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
{1}{B}, Sacrifice another creature: Put two +1/+1 counters on this creature.
When this creature dies, create an X/X black Horror creature token, where X is this creature's power.

## Crystalline Crawler
{4} — Artifact Creature — Construct — 1/1 — rare
Converge — This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.
Remove a +1/+1 counter from this creature: Add one mana of any color.
{T}: Put a +1/+1 counter on this creature.

## Emergency Eject
{2}{W} — Instant — uncommon
Destroy target nonland permanent. Its controller creates a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")

## Molten-Core Maestro
{1}{R} — Creature — Goblin Bard — 2/2 — rare
Menace
Opus — Whenever you cast an instant or sorcery spell, put a +1/+1 counter on this creature. If five or more mana was spent to cast that spell, add an amount of {R} equal to this creature's power.

## Lightning Strike
{1}{R} — Instant — common
Lightning Strike deals 3 damage to any target.

## Ajani Fells the Godsire
{3}{W}{W} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Exile target creature an opponent controls with power 3 or greater.
II — Create a 2/1 white Cat Warrior creature token, then put a vigilance counter on a creature you control.
III — Target creature you control gains double strike until end of turn.

## Sawtooth Ogre
{2}{R}{R} — Creature — Ogre — 3/3 — common
Whenever this creature blocks or becomes blocked by a creature, this creature deals 1 damage to that creature at end of combat.

## Fencer Clique
{2}{U}{U} — Creature — Faerie Soldier — 3/2 — common
Flying
{U}: Put this creature on top of its owner's library.

## Frostbridge Guard
{1}{W} — Creature — Elemental Soldier — 2/2 — common
{2}{W}, {T}: Tap target creature.

## Supreme Verdict
{1}{W}{W}{U} — Sorcery — rare
This spell can't be countered.
Destroy all creatures.

## Mordor on the March
{3}{B}{R} — Sorcery — rare
Exile a creature card from your graveyard. Create a token that's a copy of it. It gains haste until end of turn. Exile it at the beginning of the next end step.
Storm (When you cast this spell, copy it for each spell cast before it this turn.)

## Moonsilver Spear
{4} — Artifact — Equipment — rare
Equipped creature has first strike.
Whenever equipped creature attacks, create a 4/4 white Angel creature token with flying.
Equip {4}

## Knight Luminary
{3}{W} — Creature — Human Knight — 3/2 — common
When this creature enters, create a 1/1 white Human Soldier creature token.
Warp {1}{W} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Interstellar Effigy
{4}{U} — Artifact Creature — Construct — 4/3 — common
When this creature enters, return target creature an opponent controls to its owner's hand.

## Buried Treasure
{2} — Artifact — Treasure — common
{T}, Sacrifice this artifact: Add one mana of any color.
{5}, Exile this card from your graveyard: Discover 5. Activate only as a sorcery. (Exile cards from the top of your library until you exile a nonland card with mana value 5 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Heroic Sacrifice
{1}{W} — Instant — rare
Choose target creature you control. Until end of turn, all damage that would be dealt to you and creatures you control is dealt to the chosen creature instead (if it's still on the battlefield). When that creature dies this turn, put its counters on up to one target creature you control and draw a card.

## Sauron's Ransom
{1}{U}{B} — Instant — rare
Choose an opponent. They look at the top four cards of your library and separate them into a face-down pile and a face-up pile. Put one pile into your hand and the other into your graveyard. The Ring tempts you.

## Prophet of Distortion
{U} — Creature — Eldrazi Drone — 1/2 — uncommon
Devoid (This card has no color.)
{3}{C}: Draw a card. ({C} represents colorless mana.)

## Goblin War Cry
{2}{R} — Sorcery — uncommon
Target opponent chooses a creature they control. Other creatures they control can't block this turn.

## Chainer's Edict
{1}{B} — Sorcery — uncommon
Target player sacrifices a creature of their choice.
Flashback {5}{B}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Kor Celebrant
{2}{W} — Creature — Kor Cleric — 1/4 — common
Whenever this creature or another creature you control enters, you gain 1 life.

## Inner-Flame Acolyte
{1}{R}{R} — Creature — Elemental Shaman — 2/2 — common
When this creature enters, target creature gets +2/+0 and gains haste until end of turn.
Evoke {R} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Magus of the Moon
{2}{R} — Creature — Human Wizard — 2/2 — rare
Nonbasic lands are Mountains.

## Ticket Booth // Tunnel of Hate
{2}{R} // {4}{R}{R} — Enchantment — Room // Enchantment — Room — common
When you unlock this door, manifest dread.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Whenever you attack, target attacking creature gains double strike until end of turn.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Forced Worship
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack.
{2}{W}: Return this Aura to its owner's hand.

## Brion Stoutarm
{2}{R}{W} — Legendary Creature — Giant Warrior — 4/4 — rare
Lifelink
{R}, {T}, Sacrifice another creature: Brion Stoutarm deals damage equal to the sacrificed creature's power to target player or planeswalker.

## Curse of Verbosity
{2}{U} — Enchantment — Aura Curse — uncommon
Enchant player
Whenever enchanted player is attacked, you draw a card. Each opponent attacking that player does the same.

## Esper Charm
{W}{U}{B} — Instant — uncommon
Choose one —
• Destroy target enchantment.
• Draw two cards.
• Target player discards two cards.

## Capricious Sorcerer
{2}{U} — Creature — Human Wizard Sorcerer — 1/1 — rare
{T}: This creature deals 1 damage to any target. Activate only during your turn, before attackers are declared.

## Kykar, Zephyr Awakener
{2}{W}{U} — Legendary Creature — Bird Wizard — 3/4 — rare
Flying
Whenever you cast a noncreature spell, choose one —
• Exile another target creature you control. Return that card to the battlefield under its owner's control at the beginning of the next end step.
• Create a 1/1 white Spirit creature token with flying.

## Gift of the Deity
{4}{B/G} — Enchantment — Aura — common
Enchant creature
As long as enchanted creature is black, it gets +1/+1 and has deathtouch. (Any amount of damage it deals to a creature is enough to destroy that creature.)
As long as enchanted creature is green, it gets +1/+1 and all creatures able to block it do so.

## Leonardo da Vinci
{2}{U} — Legendary Creature — Human Artificer — 3/3 — mythic
{3}{U}{U}: Until end of turn, Thopters you control have base power and toughness X/X, where X is the number of cards in your hand.
{2}{U}, {T}: Draw a card, then discard a card. If the discarded card was an artifact card, exile it from your graveyard. If you do, create a token that's a copy of it, except it's a 0/2 Thopter artifact creature with flying in addition to its other types.

## Latchkey Faerie
{3}{U} — Creature — Faerie Rogue — 3/1 — common
Flying
Prowl {2}{U} (You may cast this for its prowl cost if you dealt combat damage to a player this turn with a Faerie or Rogue.)
When this creature enters, if its prowl cost was paid, draw a card.

## Expendable Troops
{1}{W} — Creature — Human Soldier — 2/1 — common
{T}, Sacrifice this creature: It deals 2 damage to target attacking or blocking creature.

## Dockside Chef
{B} — Enchantment Creature — Human Citizen — 1/2 — uncommon
{1}{B}, Sacrifice an artifact or creature: Draw a card.

## Tendrils of Corruption
{3}{B} — Instant — common
Tendrils of Corruption deals X damage to target creature and you gain X life, where X is the number of Swamps you control.

## Arguel's Blood Fast // Temple of Aclazotz
{1}{B} — Legendary Enchantment // Legendary Land — rare
{1}{B}, Pay 2 life: Draw a card.
At the beginning of your upkeep, if you have 5 or less life, you may transform Arguel's Blood Fast. // (Transforms from Arguel's Blood Fast.)
{T}: Add {B}.
{T}, Sacrifice a creature: You gain life equal to the sacrificed creature's toughness.

## Generous Gift
{2}{W} — Instant — uncommon
Destroy target permanent. Its controller creates a 3/3 green Elephant creature token.

## Wall of Corpses
{1}{B} — Creature — Wall — 0/2 — common
Defender (This creature can't attack.)
{B}, Sacrifice this creature: Destroy target creature this creature is blocking.

## Jayemdae Tome
{4} — Artifact — Book — uncommon
{4}, {T}: Draw a card.

## Homicide Investigator
{1}{B} — Creature — Human Detective — 2/2 — rare
Whenever one or more nontoken creatures you control die, investigate. This ability triggers only once each turn. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Yixlid Jailer
{1}{B} — Creature — Zombie Wizard — 2/1 — uncommon
Cards in graveyards lose all abilities.

## Gruff Triplets
{3}{G}{G}{G} — Creature — Satyr Warrior — 3/3 — rare
Trample
When this creature enters, if it isn't a token, create two tokens that are copies of it.
When this creature dies, put a number of +1/+1 counters equal to its power on each creature you control named Gruff Triplets.

## Phantasmal Image
{1}{U} — Creature — Illusion — 0/0 — rare
You may have this creature enter as a copy of any creature on the battlefield, except it's an Illusion in addition to its other types and it has "When this creature becomes the target of a spell or ability, sacrifice it."

## Skyblade's Boon
{1}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +1/+1 and has flying.
{2}{W}: Return Skyblade's Boon to its owner's hand. Activate only if Skyblade's Boon is on the battlefield or in your graveyard.

## Wall of Blossoms
{1}{G} — Creature — Plant Wall — 0/4 — uncommon
Defender
When this creature enters, draw a card.

## Another Round
{X}{X}{2}{W} — Sorcery — rare
Exile any number of creatures you control, then return them to the battlefield under their owner's control. Then repeat this process X more times.

## Gouged Zealot
{3}{R} — Creature — Cyclops Berserker — 4/3 — common
Reach
Delirium — Whenever this creature attacks, if there are four or more card types among cards in your graveyard, this creature deals 1 damage to each creature defending player controls.

## Etrata, Deadly Fugitive
{1}{U}{B} — Legendary Creature — Vampire Assassin — 1/4 — mythic
Deathtouch
Face-down creatures you control have "{2}{U}{B}: Turn this creature face up. If you can't, exile it, then you may cast the exiled card without paying its mana cost."
Whenever an Assassin you control deals combat damage to an opponent, cloak the top card of that player's library.

## Harvest Wurm
{1}{G} — Creature — Wurm — 3/2 — common
When this creature enters, sacrifice it unless you return a basic land card from your graveyard to your hand.

## The Fantasticar
{3} — Legendary Artifact — Vehicle — 4/4 — rare
Flying
Whenever you cast a noncreature spell, you may have The Fantasticar become an artifact creature until end of turn.
Whenever you cast your fourth noncreature spell each turn, you may sacrifice The Fantasticar. If you do, create four 4/4 colorless Construct artifact creature tokens with flying and haste.

## Vow of Malice
{2}{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2, has intimidate, and can't attack you or planeswalkers you control. (A creature with intimidate can't be blocked except by artifact creatures and/or creatures that share a color with it.)

## Contempt
{1}{U} — Enchantment — Aura — common
Enchant creature
When enchanted creature attacks, return it and this Aura to their owners' hands at end of combat.

## Teremko Griffin
{3}{W} — Creature — Griffin — 2/2 — common
Flying; banding (Any creatures with banding, and up to one without, can attack in a band. Bands are blocked as a group. If any creatures with banding you control are blocking or being blocked by a creature, you divide that creature's combat damage, not its controller, among any of the creatures it's being blocked by or is blocking.)

## Imprison
{B} — Enchantment — Aura — rare
Enchant creature
Whenever a player activates an ability of enchanted creature with {T} in its activation cost that isn't a mana ability, you may pay {1}. If you do, counter that ability. If you don't, destroy this Aura.
Whenever enchanted creature attacks or blocks, you may pay {1}. If you do, tap the creature, remove it from combat, and creatures it was blocking that had become blocked by only that creature this combat become unblocked. If you don't, destroy this Aura.

## Dramatic Finale
{W/B}{W/B}{W/B}{W/B} — Enchantment — rare
Creature tokens you control get +1/+1.
Whenever one or more nontoken creatures you control die, create a 2/1 white and black Inkling creature token with flying. This ability triggers only once each turn.

## Pale Recluse
{4}{G}{W} — Creature — Spider — 4/5 — common
Reach (This creature can block creatures with flying.)
Forestcycling {2}, plainscycling {2} ({2}, Discard this card: Search your library for a Forest or Plains card, reveal it, put it into your hand, then shuffle.)

## Blind Obedience
{1}{W} — Enchantment — rare
Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)
Artifacts and creatures your opponents control enter tapped.

## Desynchronize
{4}{U} — Instant — common
Target nonland permanent's owner puts it on their choice of the top or bottom of their library. Scry 2.

## Haazda Marshal
{W} — Creature — Human Soldier — 1/1 — uncommon
Whenever this creature and at least two other creatures attack, create a 1/1 white Soldier creature token with lifelink.

## Nahiri's Resolve
{3}{R}{W} — Enchantment — rare
Creatures you control get +1/+0 and have haste.
At the beginning of your end step, exile any number of nontoken artifacts and/or creatures you control. Return those cards to the battlefield under their owner's control at the beginning of your next upkeep.

## Harrier Strix
{U} — Creature — Bird — 1/1 — common
Flying
When this creature enters, tap target permanent.
{2}{U}: Draw a card, then discard a card.

## Kokusho, the Evening Star
{4}{B}{B} — Legendary Creature — Dragon Spirit — 5/5 — rare
Flying
When Kokusho dies, each opponent loses 5 life. You gain life equal to the life lost this way.

## Elvish Pathcutter
{3}{G} — Creature — Elf Scout — 1/2 — common
{2}{G}: Target Elf creature gains forestwalk until end of turn. (It can't be blocked as long as defending player controls a Forest.)

## Back on Track
{4}{B} — Sorcery — uncommon
Return target creature or Vehicle card from your graveyard to the battlefield. Create a 1/1 colorless Pilot creature token with "This token saddles Mounts and crews Vehicles as though its power were 2 greater."

## Mimic
{2} — Artifact — Treasure — common
{T}, Sacrifice this artifact: Add one mana of any color.
{2}: This artifact becomes a Shapeshifter artifact creature with base power and toughness 3/3 until end of turn.

## Wreck and Rebuild
{1}{R}{G} — Sorcery — uncommon
Choose one —
• Destroy target artifact or enchantment.
• Mill five cards, then you may put a land card from your graveyard onto the battlefield tapped.
Flashback {3}{R}{G}

## Ral, Crackling Wit
{2}{U}{R} — Legendary Planeswalker — Ral — mythic
Whenever you cast a noncreature spell, put a loyalty counter on Ral.
+1: Create a 1/1 blue and red Otter creature token with prowess.
−3: Draw three cards, then discard two cards.
−10: Draw three cards. You get an emblem with "Instant and sorcery spells you cast have storm." (Whenever you cast an instant or sorcery spell, copy it for each spell cast before it this turn.)

## Shriveling Rot
{2}{B}{B} — Instant — rare
Choose one —
• Until end of turn, whenever a creature is dealt damage, destroy it.
• Until end of turn, whenever a creature dies, that creature's controller loses life equal to its toughness.
Entwine {2}{B} (Choose both if you pay the entwine cost.)

## Cursed Recording
{2}{R}{R} — Artifact — rare
Whenever you cast an instant or sorcery spell, put a time counter on this artifact. Then if there are seven or more time counters on it, remove those counters and it deals 20 damage to you.
{T}: When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.

## World-Weary
{3}{B}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -4/-4.
Basic landcycling {1}{B} ({1}{B}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Fall of the Hammer
{1}{R} — Instant — common
Target creature you control deals damage equal to its power to another target creature.

## Almost Perfect
{4}{G}{W} — Enchantment — Aura — rare
Enchant creature
Enchanted creature has base power and toughness 9/10 and has indestructible.

## Inferno Elemental
{4}{R}{R} — Creature — Elemental — 4/4 — uncommon
Whenever this creature blocks or becomes blocked by a creature, this creature deals 3 damage to that creature.

## Displacer Beast
{2}{U} — Creature — Cat Beast — 3/2 — uncommon
When this creature enters, venture into the dungeon. (Enter the first room or advance to the next room.)
Displacement — {3}{U}: Return this creature to its owner's hand.

## Vexing Shusher
{R/G}{R/G} — Creature — Goblin Shaman — 2/2 — rare
This spell can't be countered.
{R/G}: Target spell can't be countered.

## Leyline of Abundance
{2}{G}{G} — Enchantment — rare
If this card is in your opening hand, you may begin the game with it on the battlefield.
Whenever you tap a creature for mana, add an additional {G}.
{6}{G}{G}: Put a +1/+1 counter on each creature you control.

## Wilt-Leaf Liege
{1}{G/W}{G/W}{G/W} — Creature — Elf Knight — 4/4 — rare
({G/W} can be paid with either {G} or {W}.)
Other green creatures you control get +1/+1.
Other white creatures you control get +1/+1.
If a spell or ability an opponent controls causes you to discard this card, put it onto the battlefield instead of putting it into your graveyard.

## Light the Way
{W} — Instant — common
Choose one —
• Put a +1/+1 counter on target creature or Vehicle. Untap it.
• Return target permanent you control to its owner's hand.

## Hell-Bent Raider
{1}{R}{R} — Creature — Human Barbarian — 2/2 — rare
First strike, haste
Discard a card at random: This creature gains protection from white until end of turn.

## Sword of Hearth and Home
{3} — Artifact — Equipment — mythic
Equipped creature gets +2/+2 and has protection from green and from white.
Whenever equipped creature deals combat damage to a player, exile up to one target creature you own, then search your library for a basic land card. Put both cards onto the battlefield under your control, then shuffle.
Equip {2}

## Woebearer
{4}{B} — Creature — Zombie — 2/3 — uncommon
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
Whenever this creature deals combat damage to a player, you may return target creature card from your graveyard to your hand.

## Warden of the Beyond
{2}{W} — Creature — Human Wizard — 2/2 — uncommon
Vigilance (Attacking doesn't cause this creature to tap.)
This creature gets +2/+2 as long as an opponent owns a card in exile.

## Blazing Bomb
{R} — Creature — Elemental — 1/1 — common
Whenever you cast a noncreature spell, if at least four mana was spent to cast it, put a +1/+1 counter on this creature.
Blow Up — {T}, Sacrifice this creature: It deals damage equal to its power to target creature. Activate only as a sorcery.

## Gluttonous Guest
{2}{B} — Creature — Vampire — 1/4 — common
When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
Whenever you sacrifice a Blood token, you gain 1 life.

## Boxing Ring
{1}{G} — Artifact — rare
Whenever a creature you control enters, it fights up to one target creature you don't control with the same mana value.
{T}: Create a Treasure token. Activate only if you control a creature that fought this turn.

## Treefolk Harbinger
{G} — Creature — Treefolk Druid — 0/3 — uncommon
When this creature enters, you may search your library for a Treefolk or Forest card, reveal it, then shuffle and put that card on top.

## Lava Runner
{1}{R}{R} — Creature — Lizard — 2/2 — rare
Haste
Whenever this creature becomes the target of a spell or ability, that spell or ability's controller sacrifices a land of their choice.

## Boros Challenger
{R}{W} — Creature — Human Soldier — 2/3 — uncommon
Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
{2}{R}{W}: This creature gets +1/+1 until end of turn.
