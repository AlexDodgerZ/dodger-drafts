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

## Massive Raid
{1}{R}{R} — Instant — common
Massive Raid deals damage to any target equal to the number of creatures you control.

## Conclave Sledge-Captain
{5}{G} — Creature — Elephant Soldier — 4/4 — rare
Backup 1, backup 1, backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following abilities until end of turn. Each backup ability triggers separately.)
Trample
Whenever this creature deals combat damage to a player, put that many +1/+1 counters on it.

## Wicked Guardian
{3}{B} — Creature — Human Noble — 4/2 — common
When this creature enters, you may have it deal 2 damage to another creature you control. If you do, draw a card.

## Vibrant Outburst
{U}{R} — Instant — uncommon
Vibrant Outburst deals 3 damage to any target. Tap up to one target creature.

## Thrashing Wumpus
{3}{B}{B} — Creature — Beast — 3/3 — rare
{B}: This creature deals 1 damage to each creature and each player.

## Virtuous Variant
{2}{W} — Creature — Spider Human Hero — 1/2 — common
Flying (This creature can't be blocked except by creatures with flying or reach.)
When this creature enters, put a +1/+1 counter on target creature you control.

## Ancient Imperiosaur
{5}{G}{G} — Creature — Dinosaur — 6/6 — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Trample, ward {2}
This creature enters with two +1/+1 counters on it for each creature that convoked it.

## Mouth of the Storm
{6}{U} — Creature — Elemental — 6/6 — uncommon
Flying
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
When this creature enters, creatures your opponents control get -3/-0 until your next turn.

## Flash
{1}{U} — Instant — rare
You may put a creature card from your hand onto the battlefield. If you do, sacrifice it unless you pay its mana cost reduced by {2}.

## Mental Agony
{3}{B} — Sorcery — common
Target player discards two cards and loses 2 life.

## Rishadan Dockhand
{U} — Creature — Merfolk — 1/2 — rare
Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
{1}, {T}: Tap target land.

## Gigadrowse
{U} — Instant — common
Replicate {U} (When you cast this spell, copy it for each time you paid its replicate cost. You may choose new targets for the copies.)
Tap target permanent.

## Harvester of Misery
{3}{B}{B} — Creature — Spirit — 5/4 — mythic
Menace
When this creature enters, other creatures get -2/-2 until end of turn.
{1}{B}, Discard this card: Target creature gets -2/-2 until end of turn.

## Hurler Cyclops
{3}{R}{R} — Creature — Cyclops — 5/4 — uncommon
{1}, Sacrifice another creature: This creature deals 1 damage to any target.

## Hooded Hydra
{X}{G}{G} — Creature — Snake Hydra — 0/0 — mythic
This creature enters with X +1/+1 counters on it.
When this creature dies, create a 1/1 green Snake creature token for each +1/+1 counter on it.
Morph {3}{G}{G}
As this creature is turned face up, put five +1/+1 counters on it.

## Cloudshredder Sliver
{R}{W} — Creature — Sliver — 1/1 — rare
Sliver creatures you control have flying and haste.

## Rooting Kavu
{2}{G}{G} — Creature — Kavu — 4/3 — uncommon
When this creature dies, you may exile it. If you do, shuffle all creature cards from your graveyard into your library.

## Journey of Discovery
{2}{G} — Sorcery — common
Choose one —
• Search your library for up to two basic land cards, reveal them, put them into your hand, then shuffle.
• You may play up to two additional lands this turn.
Entwine {2}{G} (Choose both if you pay the entwine cost.)

## Flayer Drone
{1}{B}{R} — Creature — Eldrazi Drone — 3/1 — uncommon
Devoid (This card has no color.)
First strike
Whenever another colorless creature you control enters, target opponent loses 1 life.

## Birds of Paradise
{G} — Creature — Bird — 0/1 — rare
Flying
{T}: Add one mana of any color.

## Bloodshot Trainee
{3}{R} — Creature — Goblin Warrior — 2/3 — uncommon
{T}: This creature deals 4 damage to target creature. Activate only if this creature's power is 4 or greater.

## Skeletal Vampire
{4}{B}{B} — Creature — Vampire Skeleton — 3/3 — rare
Flying
When this creature enters, create two 1/1 black Bat creature tokens with flying.
{3}{B}{B}, Sacrifice a Bat: Create two 1/1 black Bat creature tokens with flying.
Sacrifice a Bat: Regenerate this creature.

## Sea-Dasher Octopus
{1}{U}{U} — Creature — Octopus — 2/2 — rare
Mutate {1}{U} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Flash
Whenever this creature deals combat damage to a player, draw a card.

## Phantatog
{1}{W}{U} — Creature — Atog — 1/2 — uncommon
Sacrifice an enchantment: This creature gets +1/+1 until end of turn.
Discard a card: This creature gets +1/+1 until end of turn.

## Tricks of the Trade
{3}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+0 and can't be blocked.

## Dragon Whisperer
{R}{R} — Creature — Human Shaman — 2/2 — mythic
{R}: This creature gains flying until end of turn.
{1}{R}: This creature gets +1/+0 until end of turn.
Formidable — {4}{R}{R}: Create a 4/4 red Dragon creature token with flying. Activate only if creatures you control have total power 8 or greater.

## Gilded Drake
{1}{U} — Creature — Drake — 3/3 — rare
Flying
When this creature enters, exchange control of this creature and up to one target creature an opponent controls. If you don't or can't make an exchange, sacrifice this creature. This ability still resolves if its target becomes illegal.

## Toofer, Keeper of the Full Grip
{1}{B} — Legendary Creature — Human Gamer — 2/1 — rare
Whenever a spell you control causes you to gain card advantage, each opponent loses 2 life. (You gain card advantage each time a spell you control resolves and you end up having more cards relative to your opponents than before that spell resolved. Divination, Annihilate, and Wrath of God can all be card advantage. And remember: tokens aren't cards!)

## Smiting Helix
{3}{B} — Sorcery — uncommon
Smiting Helix deals 3 damage to any target and you gain 3 life.
Flashback {R}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Whipgrass Entangler
{2}{W} — Creature — Human Cleric — 1/3 — common
{1}{W}: Until end of turn, target creature gains "This creature can't attack or block unless its controller pays {1} for each Cleric on the battlefield."

## Merfolk Seer
{2}{U} — Creature — Merfolk Wizard — 2/2 — common
When this creature dies, you may pay {1}{U}. If you do, draw a card.

## Blinding Spray
{4}{U} — Instant — uncommon
Creatures your opponents control get -4/-0 until end of turn.
Draw a card.

## Shrewd Hatchling
{3}{U/R} — Creature — Elemental — 6/6 — uncommon
This creature enters with four -1/-1 counters on it.
{U/R}: Target creature can't block this creature this turn.
Whenever you cast a blue spell, remove a -1/-1 counter from this creature.
Whenever you cast a red spell, remove a -1/-1 counter from this creature.

## Winged Hive Tyrant
{3}{U}{R} — Creature — Tyranid — 4/4 — rare
Flying, haste
The Will of the Hive Mind — Other creatures you control with counters on them have flying and haste.

## Manakin
{2} — Artifact Creature — Construct — 1/1 — common
{T}: Add {C}.

## Necromancer's Familiar
{3}{B} — Creature — Bird Spirit — 3/1 — uncommon
Flying
Hellbent — This creature has lifelink as long as you have no cards in hand.
{B}, Discard a card: This creature gains indestructible until end of turn. Tap it.

## Born to Drive
{2}{W} — Enchantment — Aura — uncommon
Enchant artifact or creature
As long as enchanted permanent is a creature, it gets +1/+1 for each creature and/or Vehicle you control.
Channel — {2}{W}, Discard this card: Create two 1/1 colorless Pilot creature tokens with "This token crews Vehicles as though its power were 2 greater."

## Slagstone Refinery
{4} — Artifact — uncommon
Whenever this artifact or another nontoken artifact you control is put into a graveyard from the battlefield or is put into exile from the battlefield, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

## Martyr's Cause
{2}{W} — Enchantment — uncommon
Sacrifice a creature: The next time a source of your choice would deal damage to any target this turn, prevent that damage.

## Salvager of Ruin
{3} — Artifact Creature — Construct — 2/1 — uncommon
Sacrifice this creature: Choose target permanent card in your graveyard that was put there from the battlefield this turn. Return it to your hand.

## Blade-Tribe Berserkers
{3}{R} — Creature — Human Berserker — 3/3 — common
Metalcraft — When this creature enters, if you control three or more artifacts, this creature gets +3/+3 and gains haste until end of turn.

## Goblin Medics
{2}{R} — Creature — Goblin Shaman — 1/1 — common
Whenever this creature becomes tapped, it deals 1 damage to any target.

## Leonin Bola
{1} — Artifact — Equipment — common
Equipped creature has "{T}, Unattach Leonin Bola: Tap target creature."
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Demigod of Revenge
{B/R}{B/R}{B/R}{B/R}{B/R} — Creature — Spirit Avatar — 5/4 — rare
When you cast this spell, return all cards named Demigod of Revenge from your graveyard to the battlefield.
Flying, haste

## Kheru Dreadmaw
{4}{B} — Creature — Zombie Crocodile — 4/4 — common
Defender
{1}{G}, Sacrifice another creature: You gain life equal to the sacrificed creature's toughness.

## Righteous Blow
{W} — Instant — common
Righteous Blow deals 2 damage to target attacking or blocking creature.

## Self-Inflicted Wound
{1}{B} — Sorcery — uncommon
Target opponent sacrifices a green or white creature of their choice. If that player does, they lose 2 life.

## Mohiam, Imperial Truthsayer
{1}{U}{B} — Legendary Creature — Human Advisor — 1/3 — mythic
{T}: Look at the top card of target player's library. You may put it into their graveyard.
At the beginning of your end step, you may pay {2}. When you do, exile the top card of two target players' libraries. For each nonland card exiled this way, its owner loses life equal to its mana value and it becomes plotted. (Its owner may cast it as a sorcery on a later turn without paying its mana cost.)

## Dyadrine, Synthesis Amalgam
{X}{G}{W} — Legendary Artifact Creature — Construct — 0/1 — rare
Trample
Dyadrine enters with a number of +1/+1 counters on it equal to the amount of mana spent to cast it.
Whenever you attack, you may remove a +1/+1 counter from each of two creatures you control. If you do, draw a card and create a 2/2 colorless Robot artifact creature token.

## Lambholt Harrier
{1}{R} — Creature — Wolf — 2/2 — common
{3}{R}: Target creature can't block this turn.

## Kadena, Slinking Sorcerer
{1}{B}{G}{U} — Legendary Creature — Snake Wizard Sorcerer — 3/3 — mythic
The first face-down creature spell you cast each turn costs {3} less to cast.
Whenever a face-down creature you control enters, draw a card.

## Mu Yanling
{4}{U}{U} — Legendary Planeswalker — Yanling — mythic
+2: Target creature can't be blocked this turn.
−3: Draw two cards.
−10: Tap all creatures your opponents control. You take an extra turn after this one.

## Lightning Prowess
{2}{R} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has haste and "{T}: This creature deals 1 damage to any target."

## Highland Berserker
{1}{R} — Creature — Human Berserker Ally — 2/1 — common
Whenever this creature or another Ally you control enters, you may have Ally creatures you control gain first strike until end of turn.

## Zombie Infestation
{1}{B} — Enchantment — uncommon
Discard two cards: Create a 2/2 black Zombie creature token.

## Brainstone
{1} — Artifact — uncommon
{2}, {T}, Sacrifice this artifact: Draw three cards, then put two cards from your hand on top of your library in any order.

## Ambush Commander
{3}{G}{G} — Creature — Elf — 2/2 — rare
Forests you control are 1/1 green Elf creatures that are still lands.
{1}{G}, Sacrifice an Elf: Target creature gets +3/+3 until end of turn.

## Puppet Conjurer
{1}{B} — Artifact Creature — Human Wizard — 1/2 — uncommon
{U}, {T}: Create a 0/1 blue Homunculus artifact creature token.
At the beginning of your upkeep, sacrifice a Homunculus.

## Pippin, Warden of Isengard
{B}{G} — Legendary Creature — Halfling Advisor — 2/2 — rare
Partner with Merry, Warden of Isengard (When this creature enters, target player may put Merry into their hand from their library, then shuffle.)
{1}, {T}: Create a Food token.
{T}, Sacrifice four Foods: Other creatures you control get +3/+3 and gain haste until end of turn. Activate only as a sorcery.

## Silver-Inlaid Dagger
{1} — Artifact — Equipment — uncommon
Equipped creature gets +2/+0.
As long as equipped creature is a Human, it gets an additional +1/+0.
Equip {2}

## Trostani Discordant
{3}{G}{W} — Legendary Creature — Dryad — 1/4 — mythic
Other creatures you control get +1/+1.
When Trostani enters, create two 1/1 white Soldier creature tokens with lifelink.
At the beginning of your end step, each player gains control of all creatures they own.

## Super-Adaptoid
{2} — Legendary Artifact Creature — Robot Villain — */2 — rare
Super-Adaptoid's power is equal to the number of legendary creatures you control.
Whenever Super-Adaptoid enters or attacks, choose another target creature. If that creature has haste and Super-Adaptoid doesn't, put a haste counter on Super-Adaptoid. Do the same for flying, first strike, double strike, deathtouch, indestructible, lifelink, menace, reach, trample, and vigilance.

## Elvish Harbinger
{2}{G} — Creature — Elf Druid — 1/2 — uncommon
When this creature enters, you may search your library for an Elf card, reveal it, then shuffle and put that card on top.
{T}: Add one mana of any color.

## Hordeling Outburst
{1}{R}{R} — Sorcery — common
Create three 1/1 red Goblin creature tokens.

## Drana, Kalastria Bloodchief
{3}{B}{B} — Legendary Creature — Vampire Shaman — 4/4 — rare
Flying
{X}{B}{B}: Target creature gets -0/-X until end of turn and Drana gets +X/+0 until end of turn.

## Fungus Elemental
{3}{G} — Creature — Fungus Elemental — 3/3 — rare
{G}, Sacrifice a Forest: Put a +2/+2 counter on this creature. Activate only if this creature entered this turn.

## Novice Inspector
{W} — Creature — Human Detective — 1/2 — common
When this creature enters, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Corruption of Towashi
{4}{U} — Enchantment — uncommon
When this enchantment enters, incubate 4. (Create an Incubator token with four +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
Whenever a permanent you control transforms or a permanent you control enters transformed, you may draw a card. Do this only once each turn.

## Aberrant
{X}{1}{G} — Creature — Tyranid Mutant — 0/0 — uncommon
Ravenous (This creature enters with X +1/+1 counters on it. If X is 5 or more, draw a card when it enters.)
Trample
Heavy Power Hammer — Whenever this creature deals combat damage to a player, destroy target artifact or enchantment that player controls.

## Exploration Broodship
{G} — Artifact — Spacecraft — 4/4 — rare
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 8+.)
3+ | You may play an additional land on each of your turns.
8+ | Flying
Once during each of your turns, you may cast a permanent spell from your graveyard by sacrificing a land in addition to paying its other costs.

## Gnaw to the Bone
{2}{G} — Instant — common
You gain 2 life for each creature card in your graveyard.
Flashback {2}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Iridescent Blademaster
{1}{G} — Creature — Elf Warrior — 2/2 — common
{3}{G}: This creature gets +2/+2 until end of turn.

## Staggering Size
{1}{G} — Instant — common
Target creature gets +3/+3 and gains trample until end of turn.

## Spaceshift
{1}{U} — Instant — common
Exile target artifact or creature, then return that card to the battlefield under its owner's control with a +1/+1 counter on it.

## Mogg Toady
{1}{R} — Creature — Goblin — 2/2 — common
This creature can't attack unless you control more creatures than defending player.
This creature can't block unless you control more creatures than attacking player.

## Shiko and Narset, Unified
{1}{U}{R}{W} — Legendary Creature — Human Spirit Dragon — 4/4 — mythic
Flying, vigilance
Flurry — Whenever you cast your second spell each turn, copy that spell if it targets a permanent or player, and you may choose new targets for the copy. If you don't copy a spell this way, draw a card.

## Tokka & Rahzar, Terrible Twos
{B/R}{B/R} — Legendary Creature — Turtle Wolf Mutant — 3/2 — rare
This spell can't be countered.
Menace
Whenever a player casts a spell, if the amount of mana spent to cast it was less than its mana value, Tokka & Rahzar deal 3 damage to that player.

## Lumengrid Sentinel
{2}{U} — Creature — Human Wizard — 1/2 — uncommon
Flying
Whenever an artifact you control enters, you may tap target permanent.

## Citanul Stalwart
{G} — Creature — Elf Druid Soldier — 1/1 — common
{T}, Tap an untapped artifact or creature you control: Add one mana of any color.

## Mass Production
{5}{W} — Sorcery — uncommon
Create four 1/1 colorless Soldier artifact creature tokens.

## Rain of Blades
{W} — Instant — uncommon
Rain of Blades deals 1 damage to each attacking creature.

## Rain of Rust
{3}{R}{R} — Instant — common
Choose one —
• Destroy target artifact.
• Destroy target land.
Entwine {3}{R} (Choose both if you pay the entwine cost.)

## Tangle Asp
{1}{G} — Creature — Snake — 1/2 — common
Whenever this creature blocks or becomes blocked by a creature, destroy that creature at end of combat.

## Faller's Faithful
{2}{B} — Creature — Human Wizard — 3/1 — uncommon
When this creature enters, destroy up to one other target creature. If that creature wasn't dealt damage this turn, its controller draws two cards.

## Cetavolver
{1}{U} — Creature — Volver — 1/1 — rare
Kicker {1}{R} and/or {G} (You may pay an additional {1}{R} and/or {G} as you cast this spell.)
If this creature was kicked with its {1}{R} kicker, it enters with two +1/+1 counters on it and with first strike.
If this creature was kicked with its {G} kicker, it enters with a +1/+1 counter on it and with trample.

## Inversion Behemoth
{2}{C}{C} — Creature — Eldrazi — 2/9 — rare
At the beginning of combat on your turn, switch the power and toughness of each of any number of target creatures until end of turn.

## Two-Headed Hunter // Twice the Rage
{4}{R} // {1}{R} — Creature — Giant // Instant — Adventure — 5/4 — uncommon
Menace (This creature can't be blocked except by two or more creatures.) // Target creature gains double strike until end of turn. (Then exile this card. You may cast the creature later from exile.)

## Urabrask // The Great Work
{2}{R}{R} — Legendary Creature — Phyrexian Praetor // Enchantment — Saga — 4/4 — mythic
First strike
Whenever you cast an instant or sorcery spell, Urabrask deals 1 damage to target opponent. Add {R}.
{R}: Exile Urabrask, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery and only if you've cast three or more instant and/or sorcery spells this turn. // (As this Saga enters and after your draw step, add a lore counter.)
I — This Saga deals 3 damage to target opponent and each creature they control.
II — Create three Treasure tokens.
III — Until end of turn, you may cast instant and sorcery spells from any graveyard. If a spell cast this way would be put into a graveyard, exile it instead. Exile this Saga, then return it to the battlefield (front face up).

## Phantom Blade
{4}{B} — Artifact — Equipment — uncommon
When this Equipment enters, attach it to up to one target creature you control. Destroy up to one other target creature.
Equipped creature gets +1/+1 and has menace. (It can't be blocked except by two or more creatures.)
Equip {2}

## Manifold Key
{1} — Artifact — uncommon
{1}, {T}: Untap another target artifact.
{3}, {T}: Target creature can't be blocked this turn.

## Stormscale Anarch
{2}{R}{R} — Creature — Lizard Shaman — 2/2 — rare
{2}{R}, Discard a card at random: This creature deals 2 damage to any target. If the discarded card was multicolored, this creature deals 4 damage instead.

## Jungle Basin
(no cost) — Land — uncommon
This land enters tapped.
When this land enters, sacrifice it unless you return an untapped Forest you control to its owner's hand.
{T}: Add {C}{G}.

## Devout Decree
{1}{W} — Sorcery — uncommon
Exile target creature or planeswalker that's black or red. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Selhoff Entomber
{1}{U} — Creature — Zombie — 1/3 — common
{T}, Discard a creature card: Draw a card.

## Dark Supplicant
{B} — Creature — Human Cleric — 1/1 — uncommon
{T}, Sacrifice three Clerics: Search your graveyard, hand, and/or library for a card named Scion of Darkness and put it onto the battlefield. If you search your library this way, shuffle.

## Twinning Glass
{4} — Artifact — rare
{1}, {T}: You may cast a spell from your hand without paying its mana cost if it has the same name as a spell that was cast this turn.

## Erode
{W} — Instant — rare
Destroy target creature or planeswalker. Its controller may search their library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Mutant Surveyor
{2}{B} — Creature — Mutant Scout — 2/3 — common
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
{2}: This creature gets +1/+1 until end of turn.
Max speed — {3}, Exile this card from your graveyard: Draw a card.

## Shu Grain Caravan
{2}{W} — Creature — Human Soldier — 2/2 — common
When this creature enters, you gain 2 life.

## Starfleet Spanner Jockey
{1}{U} — Creature — Human Artificer — 3/3 — common
Defender
As long as you've cast a noncreature spell this turn, this creature can attack as though it didn't have defender.

## Guise of Fire
{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/-1 and attacks each combat if able.

## Sulfurous Blast
{2}{R}{R} — Instant — common
Sulfurous Blast deals 2 damage to each creature and each player. If you cast this spell during your main phase, Sulfurous Blast deals 3 damage to each creature and each player instead.

## Feast of Dreams
{1}{B} — Instant — common
Destroy target enchanted creature or enchantment creature.

## Heroic Reinforcements
{2}{R}{W} — Sorcery — uncommon
Create two 1/1 white Soldier creature tokens. Until end of turn, creatures you control get +1/+1 and gain haste. (They can attack and {T} this turn.)

## Diamond Kaleidoscope
{4} — Artifact — rare
{3}, {T}: Create a 0/1 colorless Prism artifact creature token.
Sacrifice a Prism token: Add one mana of any color.

## Mortal's Resolve
{1}{G} — Instant — common
Target creature gets +1/+1 and gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Backwoods Survivalists
{3}{G} — Creature — Human Warrior — 4/3 — common
Delirium — This creature gets +1/+1 and has trample as long as there are four or more card types among cards in your graveyard.

## Mausoleum Secrets
{1}{B} — Instant — rare
Undergrowth — Search your library for a black card with mana value less than or equal to the number of creature cards in your graveyard, reveal it, put it into your hand, then shuffle.

## Whispers of Emrakul
{1}{B} — Sorcery — uncommon
Target opponent discards a card at random.
Delirium — If there are four or more card types among cards in your graveyard, that player discards two cards at random instead.

## Witches' Eye
{1} — Artifact — Equipment — uncommon
Equipped creature has "{1}, {T}: Scry 1." (To scry 1, look at the top card of your library, then you may put that card on the bottom.)
Equip {1}

## Acorn Catapult
{4} — Artifact — rare
{1}, {T}: This artifact deals 1 damage to any target. That permanent's controller or that player creates a 1/1 green Squirrel creature token.

## Avengers Assemble!
{4}{W} — Enchantment — mythic
Flash
Heroes you control get +2/+2.
At the beginning of each end step, if you attacked with a Hero this turn or a Hero entered the battlefield under your control this turn, draw a card.

## Spike Rogue
{1}{G}{G} — Creature — Spike — 0/0 — uncommon
This creature enters with two +1/+1 counters on it.
{2}, Remove a +1/+1 counter from this creature: Put a +1/+1 counter on target creature.
{2}, Remove a +1/+1 counter from a creature you control: Put a +1/+1 counter on this creature.

## Bastion of Remembrance
{2}{B} — Enchantment — uncommon
When this enchantment enters, create a 1/1 white Human Soldier creature token.
Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.

## Silumgar Butcher
{4}{B} — Creature — Zombie Djinn — 3/3 — common
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, target creature gets -3/-3 until end of turn.

## Scare Tactics
{B} — Instant — common
Creatures you control get +1/+0 until end of turn.

## Lady Sun
{1}{U}{U} — Legendary Creature — Human Advisor — 1/1 — rare
{T}: Return Lady Sun and another target creature to their owners' hands. Activate only during your turn, before attackers are declared.

## Stern Mentor
{3}{U} — Creature — Human Wizard — 2/2 — uncommon
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as this creature is paired with another creature, each of those creatures has "{T}: Target player mills two cards."

## Patchwork Banner
{3} — Artifact — uncommon
As this artifact enters, choose a creature type.
Creatures you control of the chosen type get +1/+1.
{T}: Add one mana of any color.

## Don & Leo, Problem Solvers
{3}{W/U}{W/U} — Legendary Creature — Mutant Ninja Turtle — 4/6 — rare
Vigilance
At the beginning of your end step, exile up to one target artifact you control and up to one target creature you control. Then return them to the battlefield under their owners' control.

## Captain Howler, Sea Scourge
{2}{U}{R} — Legendary Creature — Shark Pirate — 5/4 — rare
Ward—{2}, Pay 2 life.
Whenever you discard one or more cards, target creature gets +2/+0 until end of turn for each card discarded this way. Whenever that creature deals combat damage to a player this turn, you draw a card.

## Azula, On the Hunt
{3}{B} — Legendary Creature — Human Noble — 4/3 — uncommon
Firebending 2 (Whenever this creature attacks, add {R}{R}. This mana lasts until end of combat.)
Whenever Azula attacks, you lose 1 life and create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Inscription of Insight
{3}{U} — Sorcery — rare
Kicker {2}{U}{U}
Choose one. If this spell was kicked, choose any number instead.
• Return up to two target creatures to their owners' hands.
• Scry 2, then draw two cards.
• Target player creates an X/X blue Illusion creature token, where X is the number of cards in their hand.

## Wallop
{1}{G} — Sorcery — uncommon
Destroy target blue or black creature with flying.

## Defiled Crypt // Cadaver Lab
{3}{B} // {B} — Enchantment — Room // Enchantment — Room — uncommon
Whenever one or more cards leave your graveyard, create a 2/2 black Horror enchantment creature token. This ability triggers only once each turn.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, return target creature card from your graveyard to your hand.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Nurgle's Rot
{B} — Enchantment — Aura — uncommon
Enchant creature an opponent controls
When enchanted creature dies, return this card to its owner's hand and you create a 1/3 black Demon creature token named Plaguebearer of Nurgle.

## Black Waltz No. 3
{2}{B}{R} — Legendary Creature — Wizard — 2/2 — uncommon
Flying, deathtouch
Whenever you cast a noncreature spell, Black Waltz No. 3 deals 2 damage to each opponent.

## Herald of Amity
{3}{W} — Creature — Griffin — 2/2 — rare
Flying
When this creature enters, exile the top eight cards of your library. You may cast an Aura spell from among them without paying its mana cost. Then put the rest on the bottom of your library in a random order.
Whenever this creature attacks, it gets +X/+X until end of turn, where X is the number of Auras you control.

## Corrupt Court Official
{1}{B} — Creature — Human Advisor — 1/1 — common
When this creature enters, target opponent discards a card.

## Vito, Thorn of the Dusk Rose
{2}{B} — Legendary Creature — Vampire Cleric — 1/3 — rare
Whenever you gain life, target opponent loses that much life.
{3}{B}{B}: Creatures you control gain lifelink until end of turn.

## Will, Scion of Peace
{1}{W}{U} — Legendary Creature — Human Wizard — 2/4 — mythic
Vigilance
{T}: Spells you cast this turn that are white and/or blue cost {X} less to cast, where X is the amount of life you gained this turn. Activate only as a sorcery.

## Serum Visionary
{2}{U} — Creature — Vedalken Wizard — 2/2 — common
When this creature enters, draw a card, then scry 2.

## Honed Khopesh
{1} — Artifact — Equipment — common
Equipped creature gets +1/+1.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Buster Sword
{3} — Artifact — Equipment — mythic
Equipped creature gets +3/+2.
Whenever equipped creature deals combat damage to a player, draw a card, then you may cast a spell from your hand with mana value less than or equal to that damage without paying its mana cost.
Equip {2}

## Fauna Shaman
{1}{G} — Creature — Elf Shaman — 2/2 — rare
{G}, {T}, Discard a creature card: Search your library for a creature card, reveal it, put it into your hand, then shuffle.

## Goblin Welder
{R} — Creature — Goblin Artificer — 1/1 — rare
{T}: Choose target artifact a player controls and target artifact card in that player's graveyard. If both targets are still legal as this ability resolves, that player simultaneously sacrifices the artifact and returns the artifact card to the battlefield.

## Scheming Aspirant
{1}{B} — Creature — Phyrexian Advisor — 1/3 — uncommon
Whenever you proliferate, each opponent loses 2 life and you gain 2 life.

## Wistful Thinking
{2}{U} — Sorcery — common
Target player draws two cards, then discards four cards.

## Charitable Levy
{1}{W} — Enchantment — uncommon
Noncreature spells cost {1} more to cast.
Whenever a player casts a noncreature spell, put a collection counter on this enchantment. Then if there are three or more collection counters on it, sacrifice it. If you do, draw a card, then you may search your library for a Plains card, put it onto the battlefield tapped, then shuffle.

## There's Coffee in that Nebula
{1}{W} — Sorcery — uncommon
Look at the top five cards of your library. You may reveal a Plains card or nonland permanent card with mana value 3 or less from among them and put it into your hand. Put the rest on the bottom in a random order.
Beam me up {2}{W} (You may cast this card from your graveyard for {2}{W} if you also return a creature you control to its owner's hand. Then exile this spell.)

## Die Young
{1}{B} — Sorcery — common
Choose target creature. You get {E}{E} (two energy counters), then you may pay any amount of {E}. The creature gets -1/-1 until end of turn for each {E} paid this way.

## Wibbly-wobbly, Timey-wimey
{1}{U} — Sorcery — common
Time travel. (For each suspended card you own and each permanent you control with a time counter on it, you may add or remove a time counter.)
Draw a card.

## Tolls of War
{W}{B} — Enchantment — uncommon
When this enchantment enters, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Whenever you sacrifice a permanent during your turn, create a 1/1 white Ally creature token. This ability triggers only once each turn.

## Tibalt, the Fiend-Blooded
{R}{R} — Legendary Planeswalker — Tibalt — mythic
+1: Draw a card, then discard a card at random.
−4: Tibalt deals damage equal to the number of cards in target player's hand to that player.
−6: Gain control of all creatures until end of turn. Untap them. They gain haste until end of turn.

## Skyship Weatherlight
{4} — Legendary Artifact — rare
When Skyship Weatherlight enters, search your library for any number of artifact and/or creature cards, exile them, then shuffle.
{4}, {T}: Choose a card at random that was exiled with Skyship Weatherlight. Put that card into its owner's hand.

## Warren Instigator
{R}{R} — Creature — Goblin Berserker — 1/1 — mythic
Double strike
Whenever this creature deals damage to an opponent, you may put a Goblin creature card from your hand onto the battlefield.

## Thijarian Witness
{1}{G} — Creature — Alien Cleric — 0/4 — uncommon
Flash
Bear Witness — Whenever another creature dies, if it was attacking or blocking alone, exile it and investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Discord, Lord of Disharmony
{2}{B}{R} — Legendary Creature — Chimera — 3/5 — mythic
Flying
At the beginning of your end step, choose a random nonland Magic card name. Until your next end step, you may cast a copy of a spell with that name, and mana of any type can be spent to cast it. If you cast a spell this way, copy this ability if Discord is on the battlefield.

## Collective Resistance
{1}{G} — Instant — uncommon
Escalate {G} (Pay this cost for each mode chosen beyond the first.)
Choose one or more —
• Destroy target artifact.
• Destroy target enchantment.
• Target creature gains hexproof and indestructible until end of turn.

## Mystic Zealot
{3}{W} — Creature — Human Nomad Mystic — 2/4 — common
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1 and has flying.

## Prideful Parent
{2}{W} — Creature — Cat — 2/2 — common
Vigilance (Attacking doesn't cause this creature to tap.)
When this creature enters, create a 1/1 white Cat creature token.

## Bogardan Firefiend
{2}{R} — Creature — Elemental Spirit — 2/1 — common
When this creature dies, it deals 2 damage to target creature.

## Thorin, Company's Leader
{4}{R} — Legendary Creature — Dwarf Warrior — 4/5 — mythic
Whenever a Dwarf you control deals combat damage to a player or battle, create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")
{10}: Creatures you control gain double strike until end of turn.

## Haazda Shield Mate
{2}{W} — Creature — Human Soldier — 1/1 — rare
At the beginning of your upkeep, sacrifice this creature unless you pay {W}{W}.
{W}: The next time a source of your choice would deal damage to you this turn, prevent that damage.

## Savvy Trader
{3}{G} — Creature — Human Citizen — 3/3 — rare
When this creature enters, exile target permanent card from your graveyard. You may play that card for as long as it remains exiled.
Spells you cast from anywhere other than your hand cost {1} less to cast.

## She-Hulk, Attorney-at-Law
{2}{G/W} — Legendary Creature — Gamma Advisor Hero — 3/3 — uncommon
Vigilance
Power-up — {6}{G/W}: Put a +1/+1 counter on She-Hulk. Then double the number of +1/+1 counters on each creature you control. (Activate each power-up ability only once. Reduce the cost by her mana cost if she entered this turn.)

## Agate Instigator
{1}{R} — Creature — Lizard Rogue — 1/3 — rare
Offspring {1}{R} (You may pay an additional {1}{R} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
Whenever another creature you control enters, this creature deals 1 damage to each opponent.

## Urdnan, Dromoka Warrior
{1}{W} — Legendary Creature — Human Warrior — 1/1 — uncommon
When Urdnan enters, put a +1/+1 counter on target creature.
Whenever you attack, target attacking creature with a +1/+1 counter on it gains first strike until end of turn. If that creature has two or more +1/+1 counters on it, it gains double strike until end of turn instead.

## Mystic Archaeologist
{1}{U} — Creature — Human Wizard — 2/1 — rare
{3}{U}{U}: Draw two cards.

## Restless Bones
{2}{B} — Creature — Skeleton — 1/1 — common
{3}{B}, {T}: Target creature gains swampwalk until end of turn. (It can't be blocked as long as defending player controls a Swamp.)
{1}{B}: Regenerate this creature.

## Merchant Raiders
{3}{U} — Creature — Human Pirate — 2/4 — uncommon
Whenever this creature or another Pirate you control enters, tap up to one target creature. That creature doesn't untap during its controller's untap step for as long as you control this creature.

## Duskborne Skymarcher
{W} — Creature — Vampire Cleric — 1/1 — uncommon
Flying
{W}, {T}: Target attacking Vampire gets +1/+1 until end of turn.

## Jeong Jeong, the Deserter
{2}{R} — Legendary Creature — Human Rebel Ally — 2/3 — uncommon
Firebending 1 (Whenever this creature attacks, add {R}. This mana lasts until end of combat.)
Exhaust — {3}: Put a +1/+1 counter on Jeong Jeong. When you next cast a Lesson spell this turn, copy it and you may choose new targets for the copy. (Activate each exhaust ability only once.)

## Tinder Farm
(no cost) — Land — common
This land enters tapped.
{T}: Add {G}.
{T}, Sacrifice this land: Add {R}{W}.

## Evasive Maneuvers
{W} — Instant — common
Target blocking creature you control gets +2/+2 until end of turn.
Draw a card.

## Who's That Praetor?
{6} — Sorcery — rare
Choose one at random. Create a token that's a copy of the chosen card.
• Elesh Norn, Mother of Machines
• Jin-Gitaxias, Progress Tyrant
• Sheoldred, the Apocalypse
• Urabrask, Heretic Praetor
• Vorinclex, Monstrous Raider
• Ebon Praetor

## Tapestry of the Ages
{4} — Artifact — uncommon
{2}, {T}: Draw a card. Activate only if you've cast a noncreature spell this turn.

## Trickster's Stratagem
{3}{U} — Sorcery — common
The owner of target creature an opponent controls puts it into their library second from the top or on the bottom. Then up to one target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

## Mister Fantastic
{2}{U} — Legendary Creature — Human Scientist Hero — 2/4 — mythic
Reach, vigilance
At the beginning of combat on your turn, if you've cast a noncreature spell this turn, draw a card.
{R}{G}{W}{U}, {T}: Copy target triggered ability you control twice. You may choose new targets for the copies.

## Cao Cao, Lord of Wei
{3}{B}{B} — Legendary Creature — Human Soldier — 3/3 — rare
{T}: Target opponent discards two cards. Activate only during your turn, before attackers are declared.

## Emeritus of Abundance // Regrowth
{2}{G} // {1}{G} — Creature — Elf Druid // Sorcery — 3/4 — mythic
Vigilance
This creature enters prepared.
Whenever this creature attacks, if you control eight or more lands, this creature becomes prepared. // Return target card from your graveyard to your hand.

## Sepulchral Primordial
{5}{B}{B} — Creature — Avatar — 5/4 — rare
Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
When this creature enters, for each opponent, you may put up to one target creature card from that player's graveyard onto the battlefield under your control.

## Captain's Tutelage
{1}{R} — Enchantment — Aura — common
Flash
Enchant creature
When this Aura enters, enchanted creature gains first strike until end of turn.
Enchanted creature gets +2/+0.

## Cleaving Sliver
{3}{R} — Creature — Sliver — 2/2 — common
Sliver creatures you control get +2/+0.

## Wall of Shadows
{1}{B}{B} — Creature — Wall — 0/1 — common
Defender (This creature can't attack.)
Prevent all damage that would be dealt to this creature by creatures it's blocking.
This creature can't be the target of spells that can target only Walls or of abilities that can target only Walls.

## Creative Outburst
{3}{U}{U}{R}{R} — Instant — uncommon
Creative Outburst deals 5 damage to any target. Look at the top five cards of your library. Put one of them into your hand and the rest on the bottom of your library in a random order.
{U/R}{U/R}, Discard this card: Create a Treasure token.

## Immersturm Raider
{1}{R} — Creature — Demon Berserker — 2/1 — common
When this creature enters, you may discard a card. If you do, draw a card.

## Yukora, the Prisoner
{2}{B}{B} — Legendary Creature — Demon Spirit — 5/5 — rare
When Yukora leaves the battlefield, sacrifice all non-Ogre creatures you control.

## Lifestream's Blessing
{4}{G}{G} — Instant — rare
Draw X cards, where X is the greatest power among creatures you controlled as you cast this spell. If this spell was cast from exile, you gain twice X life.
Foretell {4}{G} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Symmetry Matrix
{4} — Artifact — uncommon
Whenever a creature you control with power equal to its toughness enters, you may pay {1}. If you do, draw a card.

## Ancestor's Prophet
{4}{W} — Creature — Human Cleric — 1/5 — rare
Tap five untapped Clerics you control: You gain 10 life.

## Okk
{1}{R} — Creature — Goblin — 4/4 — rare
This creature can't attack unless a creature with greater power also attacks.
This creature can't block unless a creature with greater power also blocks.

## Fortify
{2}{W} — Instant — common
Choose one —
• Creatures you control get +2/+0 until end of turn.
• Creatures you control get +0/+2 until end of turn.

## Thickest in the Thicket
{3}{G}{G} — Enchantment — rare
When this enchantment enters, put X +1/+1 counters on target creature, where X is that creature's power.
At the beginning of your end step, draw two cards if you control the creature with the greatest power or tied for the greatest power.

## Dragon's Claw
{2} — Artifact — uncommon
Whenever a player casts a red spell, you may gain 1 life.

## Ultima, Origin of Oblivion
{5} — Legendary Creature — God — 4/4 — rare
Flying
Whenever Ultima attacks, put a blight counter on target land. For as long as that land has a blight counter on it, it loses all land types and abilities and has "{T}: Add {C}."
Whenever you tap a land for {C}, add an additional {C}.

## Divining Duelist
{2}{U} — Creature — Merfolk Wizard — 3/2 — common
Flash
When this creature enters, choose one —
• Tap target creature.
• Untap target creature.
• Draw a card, then discard a card.

## Psionic Blast
{2}{U} — Instant — special
Psionic Blast deals 4 damage to any target and 2 damage to you.

## Early Frost
{1}{U} — Instant — common
Tap up to three target lands.

## Goblin Engineer
{1}{R} — Creature — Goblin Artificer — 1/2 — rare
When this creature enters, you may search your library for an artifact card, put it into your graveyard, then shuffle.
{R}, {T}, Sacrifice an artifact: Return target artifact card with mana value 3 or less from your graveyard to the battlefield.

## Undead Leotau
{5}{B} — Creature — Zombie Cat — 3/4 — common
{R}: This creature gets +1/-1 until end of turn.
Unearth {2}{B} ({2}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Resilient Khenra
{1}{G} — Creature — Jackal Wizard — 2/2 — rare
When this creature enters, you may have target creature get +X/+X until end of turn, where X is this creature's power.
Eternalize {4}{G}{G} ({4}{G}{G}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Jackal Wizard with no mana cost. Eternalize only as a sorcery.)

## Domineer
{1}{U}{U} — Enchantment — Aura — uncommon
Enchant artifact creature
You control enchanted artifact creature.

## Defend the Hearth
{1}{G} — Instant — common
Prevent all combat damage that would be dealt to players this turn.

## Alexios, Deimos of Kosmos
{3}{R} — Legendary Creature — Human Berserker — 4/4 — uncommon
Trample
Alexios attacks each combat if able, can't be sacrificed, and can't attack its owner.
At the beginning of each player's upkeep, that player gains control of Alexios, untaps it, and puts a +1/+1 counter on it. It gains haste until end of turn.

## Alpharael, Stonechosen
{3}{B}{B} — Legendary Creature — Human Cleric — 3/3 — mythic
Ward—Discard a card at random.
Void — Whenever Alpharael attacks, if a nonland permanent left the battlefield this turn or a spell was warped this turn, defending player loses half their life, rounded up.

## Wooden Cane
{3}{W} — Artifact — Equipment — uncommon
When this Equipment enters, create a 2/2 red Mutant creature token, then attach this Equipment to it.
Equipped creature gets +2/+1.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Spike Soldier
{2}{G}{G} — Creature — Spike Soldier — 0/0 — uncommon
This creature enters with three +1/+1 counters on it.
{2}, Remove a +1/+1 counter from this creature: Put a +1/+1 counter on target creature.
Remove a +1/+1 counter from this creature: This creature gets +2/+2 until end of turn.

## Chocobo Racetrack
{3}{G}{G} — Artifact — uncommon
Landfall — Whenever a land you control enters, create a 2/2 green Bird creature token with "Whenever a land you control enters, this token gets +1/+0 until end of turn."

## Crush Underfoot
{1}{R} — Kindred Instant — Giant — common
Choose a Giant creature you control. It deals damage equal to its power to target creature.

## Arashi, the Sky Asunder
{3}{G}{G} — Legendary Creature — Spirit — 5/5 — rare
{X}{G}, {T}: Arashi deals X damage to target creature with flying.
Channel — {X}{G}{G}, Discard this card: It deals X damage to each creature with flying.

## Rip, Spawn Hunter
{2}{G}{W} — Legendary Creature — Human Survivor — 4/4 — rare
Survival — At the beginning of your second main phase, if Rip is tapped, reveal the top X cards of your library, where X is its power. Put any number of creature and/or Vehicle cards with different powers from among them into your hand. Put the rest on the bottom of your library in a random order.

## Ire of Kaminari
{3}{R} — Instant — Arcane — common
Ire of Kaminari deals damage to any target equal to the number of Arcane cards in your graveyard.

## Tatyova, Benthic Druid
{3}{G}{U} — Legendary Creature — Merfolk Druid — 3/3 — uncommon
Landfall — Whenever a land you control enters, you gain 1 life and draw a card.

## Goldhound
{R} — Artifact Creature — Treasure Dog — 1/1 — common
First strike
Menace (This creature can't be blocked except by two or more creatures.)
{T}, Sacrifice this creature: Add one mana of any color.

## Boros Signet
{2} — Artifact — uncommon
{1}, {T}: Add {R}{W}.

## Gargoyle Castle
(no cost) — Land — rare
{T}: Add {C}.
{5}, {T}, Sacrifice this land: Create a 3/4 colorless Gargoyle artifact creature token with flying.

## Pyroceratops
{3}{R} — Creature — Elemental Dinosaur — 2/3 — common
Trample
Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

## Hell to Pay
{X}{R} — Sorcery — rare
Hell to Pay deals X damage to target creature. Create a number of tapped Treasure tokens equal to the amount of excess damage dealt to that creature this way.

## Into the Fae Court
{3}{U}{U} — Sorcery — common
Draw three cards. Create a 1/1 blue Faerie creature token with flying and "This token can block only creatures with flying."

## Zilortha, Strength Incarnate
{3}{R}{G} — Legendary Creature — Dinosaur — 7/3 — rare
Trample
Lethal damage dealt to creatures you control is determined by their power rather than their toughness.

## Head of the Hunt
{2}{B}{B} — Creature — Wolf — 4/3 — rare
Flash
If a creature an opponent controls would die, exile it instead. When you do, create a 2/2 green Wolf creature token.

## Prophet of Kruphix
{3}{G}{U} — Creature — Human Wizard — 2/3 — rare
Untap all creatures and lands you control during each other player's untap step.
You may cast creature spells as though they had flash.

## Ixalli's Keeper
{1}{G} — Creature — Human Shaman — 2/2 — common
{7}{G}, {T}, Sacrifice this creature: Target creature gets +5/+5 and gains trample until end of turn.

## Struggle // Survive
{2}{R} // {1}{G} — Instant // Sorcery — uncommon
Struggle deals damage to target creature equal to the number of lands you control. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Each player shuffles their graveyard into their library.

## Scab-Clan Berserker
{1}{R}{R} — Creature — Human Berserker — 2/2 — rare
Haste
Renown 1 (When this creature deals combat damage to a player, if it isn't renowned, put a +1/+1 counter on it and it becomes renowned.)
Whenever an opponent casts a noncreature spell, if this creature is renowned, this creature deals 2 damage to that player.

## Torrent Elemental
{4}{U} — Creature — Elemental — 3/5 — mythic
Flying
Whenever this creature attacks, tap all creatures defending player controls.
{3}{B/G}{B/G}: Put this card from exile onto the battlefield tapped. Activate only as a sorcery.

## Azure Beastbinder
{1}{U} — Creature — Rat Rogue — 1/3 — rare
Vigilance
This creature can't be blocked by creatures with power 2 or greater.
Whenever this creature attacks, up to one target artifact, creature, or planeswalker an opponent controls loses all abilities until your next turn. If it's a creature, it also has base power and toughness 2/2 until your next turn.

## The Mimeoplasm
{2}{B}{G}{U} — Legendary Creature — Ooze — 0/0 — rare
As The Mimeoplasm enters, you may exile two creature cards from graveyards. If you do, it enters as a copy of one of those cards with a number of additional +1/+1 counters on it equal to the power of the other card.

## Tivash, Gloom Summoner
{4}{B} — Legendary Creature — Human Warlock — 4/4 — rare
Lifelink
At the beginning of your end step, if you gained life this turn, you may pay X life, where X is the amount of life you gained this turn. If you do, create an X/X black Demon creature token with flying.

## Reverent Mantra
{3}{W} — Instant — rare
You may exile a white card from your hand rather than pay this spell's mana cost.
Choose a color. All creatures gain protection from the chosen color until end of turn.

## Unstable Shapeshifter
{3}{U} — Creature — Shapeshifter — 0/1 — rare
Whenever another creature enters, this creature becomes a copy of that creature, except it has this ability.

## Loki, Lord of Misrule
{3}{U} — Legendary Creature — God Sorcerer Villain — 3/4 — mythic
{U}, {T}: Choose target creature you control. Each creature you control other than the chosen creature becomes a copy of that creature until end of turn, except it isn't legendary. Activate only as a sorcery.

## Blades of Velis Vel
{1}{R} — Kindred Instant — Shapeshifter — common
Changeling (This card is every creature type.)
Up to two target creatures each get +2/+0 and gain all creature types until end of turn.

## Mister Fantastic, Reed Richards
{3}{U} — Legendary Creature — Human Scientist Hero — 2/4 — uncommon
Reach
Whenever one or more tokens you control enter, you may draw a card.

## Yusri, Fortune's Flame
{1}{U}{R} — Legendary Creature — Efreet — 2/3 — rare
Flying
Whenever Yusri attacks, choose a number between 1 and 5. Flip that many coins. For each flip you win, draw a card. For each flip you lose, Yusri deals 2 damage to you. If you won five flips this way, you may cast spells from your hand this turn without paying their mana costs.

## Nameless One
{3}{U} — Creature — Wizard Avatar — */* — uncommon
Nameless One's power and toughness are each equal to the number of Wizards on the battlefield.
Morph {2}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Campaign of Vengeance
{3}{W}{B} — Enchantment — uncommon
Whenever a creature you control attacks, defending player loses 1 life and you gain 1 life.

## Pop Quiz
{2}{U} — Instant — common
Draw a card.
Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

## Kishla Skimmer
{G}{U} — Creature — Bird Scout — 2/2 — uncommon
Flying
Whenever a card leaves your graveyard during your turn, draw a card. This ability triggers only once each turn.

## Sandstone Needle
(no cost) — Land — common
This land enters tapped with two depletion counters on it.
{T}, Remove a depletion counter from this land: Add {R}{R}. If there are no depletion counters on this land, sacrifice it.

## Rooting Moloch
{4}{R} — Creature — Lizard — 4/4 — uncommon
When this creature enters, exile target card with a cycling ability from your graveyard. Until the end of your next turn, you may play that card.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Underworld Sentinel
{3}{B}{B} — Creature — Skeleton Soldier — 4/5 — rare
Whenever this creature attacks, exile target creature card from your graveyard.
When this creature dies, put all cards exiled with it onto the battlefield.

## Jinxed Choker
{3} — Artifact — rare
At the beginning of your end step, target opponent gains control of this artifact and puts a charge counter on it.
At the beginning of your upkeep, this artifact deals damage to you equal to the number of charge counters on it.
{3}: Put a charge counter on this artifact or remove one from it.

## Colleen Wing, Street Samurai
{1}{W} — Legendary Creature — Human Samurai Hero — 2/2 — uncommon
Whenever you cast a spell that targets a creature you control, put a +1/+1 counter on Colleen Wing. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Steward of the Harvest
{3}{G} — Creature — Human Druid — 3/3 — rare
When this creature enters, exile up to three target land cards from your graveyard.
Creatures you control have all activated abilities of all land cards exiled with this creature.

## Veloheart Bike
{2}{G} — Artifact — Vehicle — 4/2 — common
When this Vehicle enters, you gain 2 life.
{T}: Add one mana of any color.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Eyes of the Watcher
{2}{U} — Enchantment — uncommon
Whenever you cast an instant or sorcery spell, you may pay {1}. If you do, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Sin Collector
{1}{W}{B} — Creature — Human Cleric — 2/1 — uncommon
When this creature enters, target opponent reveals their hand. You choose an instant or sorcery card from it and exile that card.

## Aspect of Mongoose
{1}{G} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has shroud. (It can't be the target of spells or abilities.)
When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

## Kataki, War's Wage
{1}{W} — Legendary Creature — Spirit — 2/1 — rare
All artifacts have "At the beginning of your upkeep, sacrifice this artifact unless you pay {1}."

## Threats Undetected
{2}{G} — Sorcery — rare
Search your library for up to four creature cards with different powers and reveal them. An opponent chooses two of those cards. Shuffle the chosen cards into your library and put the rest into your hand.

## Chambered Nautilus
{2}{U} — Creature — Nautilus Beast — 2/2 — uncommon
Whenever this creature becomes blocked, you may draw a card.

## Camouflage
{G} — Instant — uncommon
Cast this spell only during your declare attackers step.
This turn, instead of declaring blockers, each defending player chooses any number of creatures they control and divides them into a number of piles equal to the number of attacking creatures for whom that player is the defending player. Creatures those players control that can block additional creatures may likewise be put into additional piles. Assign each pile to a different one of those attacking creatures at random. Each creature in a pile that can block the creature that pile is assigned to does so. (Piles can be empty.)

## Sewer Crocodile
{5}{U} — Creature — Crocodile — 4/6 — common
{3}{U}: This creature can't be blocked this turn. This ability costs {3} less to activate if there are five or more mana values among cards in your graveyard.

## Insatiable Avarice
{B} — Sorcery — rare
Spree (Choose one or more additional costs.)
+ {2} — Search your library for a card, then shuffle and put that card on top.
+ {B}{B} — Target player draws three cards and loses 3 life.

## Proctor's Gaze
{2}{G}{U} — Instant — uncommon
Return up to one target nonland permanent to its owner's hand. Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Platoon Dispenser
{5} — Artifact Creature — Construct — 4/6 — mythic
At the beginning of your end step, if you control two or more other creatures, draw a card.
{3}{W}: Create a 1/1 colorless Soldier artifact creature token.
Unearth {2}{W}{W}

## Warpath
{3}{R} — Instant — uncommon
Warpath deals 3 damage to each blocking creature and each blocked creature.

## Ghostway
{2}{W} — Instant — rare
Exile each creature you control. Return those cards to the battlefield under their owner's control at the beginning of the next end step.

## Predatory Advantage
{3}{R}{G} — Enchantment — rare
At the beginning of each opponent's end step, if that player didn't cast a creature spell this turn, create a 2/2 green Lizard creature token.

## Tragic Arrogance
{3}{W}{W} — Sorcery — rare
For each player, you choose from among the permanents that player controls an artifact, a creature, an enchantment, and a planeswalker. Then each player sacrifices all other nonland permanents they control.

## Skyshroud Behemoth
{5}{G}{G} — Creature — Beast — 10/10 — rare
Fading 2 (This creature enters with two fade counters on it. At the beginning of your upkeep, remove a fade counter from it. If you can't, sacrifice it.)
This creature enters tapped.

## Zuko's Conviction
{B} — Instant — uncommon
Kicker {4} (You may pay an additional {4} as you cast this spell.)
Return target creature card from your graveyard to your hand. If this spell was kicked, instead put that card onto the battlefield tapped.

## Refocus
{1}{U} — Instant — common
Untap target creature.
Draw a card.

## Sorin's Vengeance
{4}{B}{B}{B} — Sorcery — rare
Sorin's Vengeance deals 10 damage to target player or planeswalker and you gain 10 life.

## Barrage of Boulders
{2}{R} — Sorcery — common
Barrage of Boulders deals 1 damage to each creature you don't control.
Ferocious — If you control a creature with power 4 or greater, creatures can't block this turn.

## Bone Shredder
{2}{B} — Creature — Phyrexian Minion — 1/1 — uncommon
Flying
Echo {2}{B} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature enters, destroy target nonartifact, nonblack creature.

## Xenograft
{4}{U} — Enchantment — rare
As this enchantment enters, choose a creature type.
Each creature you control is the chosen type in addition to its other types.

## Chandra, Fire of Kaladesh // Chandra, Roaring Flame
{1}{R}{R} — Legendary Creature — Human Shaman // Legendary Planeswalker — Chandra — 2/2 — mythic
Whenever you cast a red spell, untap Chandra.
{T}: Chandra deals 1 damage to target player or planeswalker. If Chandra has dealt 3 or more damage this turn, exile her, then return her to the battlefield transformed under her owner's control. // +1: Chandra deals 2 damage to target player or planeswalker.
−2: Chandra deals 2 damage to target creature.
−7: Chandra deals 6 damage to each opponent. Each player dealt damage this way gets an emblem with "At the beginning of your upkeep, this emblem deals 3 damage to you."

## Overlord of the Mistmoors
{5}{W}{W} — Enchantment Creature — Avatar Horror — 6/6 — mythic
Impending 4—{2}{W}{W} (If you cast this spell for its impending cost, it enters with four time counters and isn't a creature until the last is removed. At the beginning of your end step, remove a time counter from it.)
Whenever this permanent enters or attacks, create two 2/1 white Insect creature tokens with flying.

## Tributary Vaulter
{2}{W} — Creature — Merfolk Warrior — 1/3 — common
Flying
Whenever this creature becomes tapped, another target Merfolk you control gets +2/+0 until end of turn.

## Barbed Batterfist
{1}{R} — Artifact — Equipment — common
For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.)
Equipped creature gets +1/-1.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Cloistered Telepath
{1}{U} — Creature — Talosian Advisor — 2/1 — common
Flash
When this creature enters, draw a card, then discard a card.

## Surrak Dragonclaw
{2}{G}{U}{R} — Legendary Creature — Human Warrior — 6/6 — mythic
Flash
This spell can't be countered.
Creature spells you control can't be countered.
Other creatures you control have trample.

## Cavalry Pegasus
{1}{W} — Creature — Pegasus — 1/1 — common
Flying
Whenever this creature attacks, each attacking Human gains flying until end of turn.

## Trigon of Corruption
{4} — Artifact — uncommon
This artifact enters with three charge counters on it.
{B}{B}, {T}: Put a charge counter on this artifact.
{2}, {T}, Remove a charge counter from this artifact: Put a -1/-1 counter on target creature.

## Shambling Cie'th
{2}{B} — Creature — Mutant Horror — 3/3 — uncommon
This creature enters tapped.
Whenever you cast a noncreature spell, you may pay {B}. If you do, return this card from your graveyard to your hand.

## Vuzzle Spaceship
{4}{R}{R} — Artifact Creature — Construct — 0/0 — rare
Spaceship 6 (This creature enters with six +1/+1 counters. If it would be dealt damage, remove that many +1/+1 counters instead. Its abilities are active as long as it has at least that many +1/+1 counters.)
Thrusters [6] → Flying
Lasers [3] → Whenever Vuzzle Spaceship attacks, it deals 1 damage to any target.

## Mighty Servant of Leuk-o
{3} — Artifact — Vehicle — 6/6 — rare
Trample
Ward—Discard a card.
Whenever this Vehicle becomes crewed for the first time each turn, if it was crewed by exactly two creatures, it gains "Whenever this creature deals combat damage to a player, draw two cards" until end of turn.
Crew 4

## Flight-Deck Coordinator
{2}{W} — Creature — Human Soldier — 3/3 — common
At the beginning of your end step, if you control two or more tapped creatures, you gain 2 life.

## Unstoppable Ash
{3}{G} — Creature — Treefolk Warrior — 5/5 — rare
Trample
Champion a Treefolk or Warrior (When this enters, sacrifice it unless you exile another Treefolk or Warrior you control. When this leaves the battlefield, that card returns to the battlefield.)
Whenever a creature you control becomes blocked, it gets +0/+5 until end of turn.

## Pia, Determined Rebuilder
{2}{R} — Legendary Creature — Human Artificer — 2/2 — uncommon
When Pia enters, create a 1/1 colorless Thopter artifact creature token with flying.
{5}{R}: Target creature gets +X/+0 until end of turn, where X is the number of artifacts you control.

## Archmage Emeritus
{2}{U}{U} — Creature — Human Wizard — 2/2 — rare
Magecraft — Whenever you cast or copy an instant or sorcery spell, draw a card.

## Nissa, Steward of Elements
{X}{G}{U} — Legendary Planeswalker — Nissa — mythic
+2: Scry 2.
0: Look at the top card of your library. If it's a land card or a creature card with mana value less than or equal to the number of loyalty counters on Nissa, you may put that card onto the battlefield.
−6: Untap up to two target lands you control. They become 5/5 Elemental creatures with flying and haste until end of turn. They're still lands.

## Rise of the Witch-king
{2}{B}{G} — Sorcery — uncommon
Each player sacrifices a creature of their choice. If you sacrificed a creature this way, you may return another permanent card from your graveyard to the battlefield.

## Iron Man, Titan of Innovation
{3}{U}{R} — Legendary Artifact Creature — Human Hero — 4/4 — mythic
Flying, haste
Genius Industrialist — Whenever Iron Man attacks, create a Treasure token, then you may sacrifice a noncreature artifact. If you do, search your library for an artifact card with mana value equal to 1 plus the sacrificed artifact's mana value, put it onto the battlefield tapped, then shuffle.

## Eshki Dragonclaw
{1}{G}{U}{R} — Legendary Creature — Human Warrior — 4/4 — rare
Vigilance, trample, ward {1}
At the beginning of combat on your turn, if you've cast both a creature spell and a noncreature spell this turn, draw a card and put two +1/+1 counters on Eshki Dragonclaw.

## Hovel Hurler
{3}{R/W}{R/W} — Creature — Giant Warrior — 6/7 — uncommon
This creature enters with two -1/-1 counters on it.
{R/W}{R/W}, Remove a counter from this creature: Another target creature you control gets +1/+0 and gains flying until end of turn. Activate only as a sorcery.

## Galadhrim Ambush
{3}{G} — Instant — rare
Create X 1/1 green Elf Warrior creature tokens, where X is the number of attacking creatures.
Prevent all combat damage that would be dealt this turn by non-Elf creatures.

## Omnath, Locus of Creation
{R}{G}{W}{U} — Legendary Creature — Elemental — 4/4 — mythic
When Omnath enters, draw a card.
Landfall — Whenever a land you control enters, you gain 4 life if this is the first time this ability has resolved this turn. If it's the second time, add {R}{G}{W}{U}. If it's the third time, Omnath deals 4 damage to each opponent and each planeswalker you don't control.

## The Eighth Doctor
{4}{W}{U} — Legendary Creature — Time Lord Doctor — 4/4 — rare
When The Eighth Doctor enters, mill three cards.
Once during each of your turns, you may play a historic land or cast a historic permanent spell from your graveyard. If you do, it gains "If this permanent would leave the battlefield, exile it instead of putting it anywhere else."

## Dragonstorm
{8}{R} — Sorcery — rare
Search your library for a Dragon permanent card, put it onto the battlefield, then shuffle.
Storm (When you cast this spell, copy it for each spell cast before it this turn.)

## Oni of Wild Places
{5}{R} — Creature — Demon Spirit — 6/5 — uncommon
Haste
At the beginning of your upkeep, return a red creature you control to its owner's hand.

## Volt Charge
{2}{R} — Instant — common
Volt Charge deals 3 damage to any target. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Reckless Detective
{1}{R} — Creature — Devil Detective — 0/3 — uncommon
Whenever this creature attacks, you may sacrifice an artifact or discard a card. If you do, draw a card and this creature gets +2/+0 until end of turn.

## Kianne, Corrupted Memory
{2}{G}{U} — Legendary Creature — Illusion — 2/2 — mythic
As long as Kianne's power is even, you may cast noncreature spells as though they had flash.
As long as Kianne's power is odd, you may cast creature spells as though they had flash.
Whenever you draw a card, put a +1/+1 counter on Kianne.

## Bringer of the Black Dawn
{7}{B}{B} — Creature — Bringer — 5/5 — rare
You may pay {W}{U}{B}{R}{G} rather than pay this spell's mana cost.
Trample
At the beginning of your upkeep, you may pay 2 life. If you do, search your library for a card, then shuffle and put that card on top.

## Messenger Drake
{3}{U}{U} — Creature — Drake — 3/3 — common
Flying
When this creature dies, draw a card.

## Annie Flash, the Veteran
{3}{R}{G}{W} — Legendary Creature — Human Rogue — 4/5 — mythic
Flash
When Annie Flash enters, if you cast it, return target permanent card with mana value 3 or less from your graveyard to the battlefield tapped.
Whenever Annie Flash becomes tapped, exile the top two cards of your library. You may play those cards this turn.

## Drown in the Loch
{U}{B} — Instant — uncommon
Choose one —
• Counter target spell with mana value less than or equal to the number of cards in its controller's graveyard.
• Destroy target creature with mana value less than or equal to the number of cards in its controller's graveyard.

## Spider-Byte, Web Warden
{2}{U} — Legendary Creature — Spider Avatar Hero — 2/2 — uncommon
When Spider-Byte enters, return up to one target nonland permanent to its owner's hand.

## Storm of Souls
{4}{W}{W} — Sorcery — rare
Return all creature cards from your graveyard to the battlefield. Each of them is a 1/1 Spirit with flying in addition to its other types. Exile Storm of Souls.

## Enlarge
{3}{G}{G} — Sorcery — uncommon
Target creature gets +7/+7 and gains trample until end of turn. It must be blocked this turn if able. (A creature with trample can deal excess combat damage to the player or planeswalker it's attacking.)

## Power Pack
{1}{R}{G}{W}{U} — Legendary Creature — Human Hero — 4/4 — rare
Flying, vigilance, trample, haste
Whenever Power Pack deals combat damage to a player, exile target instant or sorcery card from your graveyard chosen at random. At the beginning of your next upkeep, you may cast that card without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

## Xenagos, God of Revels
{3}{R}{G} — Legendary Enchantment Creature — God — 6/5 — mythic
Indestructible
As long as your devotion to red and green is less than seven, Xenagos isn't a creature.
At the beginning of combat on your turn, another target creature you control gains haste and gets +X/+X until end of turn, where X is that creature's power.

## Auntie Ool, Cursewretch
{1}{B}{R}{G} — Legendary Creature — Goblin Warlock — 4/4 — mythic
Ward—Blight 2. (To blight 2, a player puts two -1/-1 counters on a creature they control.)
Whenever one or more -1/-1 counters are put on a creature, draw a card if you control that creature. If you don't control it, its controller loses 1 life.

## Valentina Allegra de Fontaine
{2}{B} — Legendary Creature — Human Spy Villain — 2/3 — uncommon
Other Villains you control are Heroes in addition to their other types.
{T}: Target Hero you control connives. Activate only as a sorcery. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

## Carefree Swinemaster
{2}{G} — Creature — Gnome Ranger — 1/4 — common
Whenever this creature attacks, you may pay {1}{G}. If you do, create a 2/2 green Boar creature token that's tapped and attacking.

## Mirrorform
{4}{U}{U} — Instant — mythic
Each nonland permanent you control becomes a copy of target non-Aura permanent.
