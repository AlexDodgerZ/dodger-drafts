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

## Shilgengar, Sire of Famine
{3}{B}{B} — Legendary Creature — Elder Demon — 6/6 — rare
Flying
Sacrifice another creature: Create a Blood token. If you sacrificed an Angel this way, create a number of Blood tokens equal to its toughness instead.
{W/B}{W/B}{W/B}, Sacrifice six Blood tokens: Return each creature card from your graveyard to the battlefield with a finality counter on it. Those creatures are Vampires in addition to their other types.

## Clever Conjurer
{2}{U} — Creature — Gnome Wizard — 2/3 — common
Mage Hand — {T}: Untap target permanent not named Clever Conjurer. Activate only as a sorcery.

## Ill-Tempered Loner // Howlpack Avenger
{2}{R}{R} — Creature — Human Werewolf // Creature — Werewolf — 3/3 — rare
Whenever this creature is dealt damage, it deals that much damage to any target.
{1}{R}: This creature gets +2/+0 until end of turn.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever a permanent you control is dealt damage, this creature deals that much damage to any target.
{1}{R}: This creature gets +2/+0 until end of turn.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Ghostly Possession
{2}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature has flying.
Prevent all combat damage that would be dealt to and dealt by enchanted creature.

## Commander's Authority
{4}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has "At the beginning of your upkeep, create a 1/1 white Human creature token."

## Unholy Officiant
{W} — Creature — Vampire Cleric — 1/2 — common
Vigilance
{4}{W}: Put a +1/+1 counter on this creature.

## Outlaws' Fury
{2}{R} — Instant — common
Creatures you control get +2/+0 until end of turn. If you control an outlaw, exile the top card of your library. Until the end of your next turn, you may play that card. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)

## Briarblade Adept
{4}{B} — Creature — Elf Assassin — 3/4 — common
Whenever this creature attacks, target creature an opponent controls gets -1/-1 until end of turn.
Encore {3}{B} ({3}{B}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Waylaying Pirates
{3}{U} — Creature — Human Pirate — 3/3 — common
When this creature enters, if you control an artifact, tap target artifact or creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Sarkhan, Fireblood
{1}{R}{R} — Legendary Planeswalker — Sarkhan — mythic
+1: You may discard a card. If you do, draw a card.
+1: Add two mana in any combination of colors. Spend this mana only to cast Dragon spells.
−7: Create four 5/5 red Dragon creature tokens with flying.

## Mimic Vat
{3} — Artifact — rare
Imprint — Whenever a nontoken creature dies, you may exile that card. If you do, return each other card exiled with this artifact to its owner's graveyard.
{3}, {T}: Create a token that's a copy of a card exiled with this artifact. It gains haste. Exile it at the beginning of the next end step.

## Heedless One
{3}{G} — Creature — Elf Avatar — */* — uncommon
Trample
Heedless One's power and toughness are each equal to the number of Elves on the battlefield.

## Nature's Rhythm
{X}{G}{G} — Sorcery — rare
Search your library for a creature card with mana value X or less, put it onto the battlefield, then shuffle.
Harmonize {X}{G}{G}{G}{G} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by an amount of generic mana equal to its power. Then exile this spell.)

## Seht's Tiger
{2}{W}{W} — Creature — Cat — 3/3 — rare
Flash (You may cast this spell any time you could cast an instant.)
When this creature enters, you gain protection from the color of your choice until end of turn. (You can't be targeted, dealt damage, or enchanted by anything of the chosen color.)

## Fang Guardian
{3}{G} — Creature — Ape Druid — 4/2 — uncommon
Flash
When this creature enters, another target creature or Vehicle you control gets +2/+2 until end of turn.

## Skittering Cicada
{3} — Creature — Insect — 2/2 — rare
Flash
You may cast colorless spells as though they had flash.
Whenever you cast a colorless spell, until end of turn, this creature gains trample and gets +X/+X, where X is that spell's mana value.

## Swathcutter Giant
{4}{R}{W} — Creature — Giant Soldier — 5/5 — uncommon
Vigilance
Whenever this creature attacks, it deals 1 damage to each creature defending player controls.

## Tezzeret, Cruel Captain
{3} — Legendary Planeswalker — Tezzeret — mythic
Whenever an artifact you control enters, put a loyalty counter on Tezzeret.
0: Untap target artifact or creature. If it's an artifact creature, put a +1/+1 counter on it.
−3: Search your library for an artifact card with mana value 1 or less, reveal it, put it into your hand, then shuffle.
−7: You get an emblem with "At the beginning of combat on your turn, put three +1/+1 counters on target artifact you control. If it's not a creature, it becomes a 0/0 Robot artifact creature."

## Clarion Spirit
{1}{W} — Creature — Spirit — 2/2 — uncommon
Whenever you cast your second spell each turn, create a 1/1 white Spirit creature token with flying.

## Transguild Courier
{4} — Artifact Creature — Golem — 3/3 — uncommon
Transguild Courier is all colors.

## Heat Shimmer
{2}{R} — Sorcery — rare
Create a token that's a copy of target creature, except it has haste and "At the beginning of the end step, exile this token."

## God-Favored General
{1}{W} — Creature — Human Soldier — 1/1 — uncommon
Inspired — Whenever this creature becomes untapped, you may pay {2}{W}. If you do, create two 1/1 white Soldier enchantment creature tokens.

## Angelic Edict
{4}{W} — Sorcery — common
Exile target creature or enchantment.

## Prosperous Bandit
{2}{R} — Creature — Raccoon Rogue — 2/2 — rare
Offspring {1} (You may pay an additional {1} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
First strike
Whenever this creature deals combat damage to a player, create that many tapped Treasure tokens.

## Fear of the Dark
{4}{B} — Enchantment Creature — Nightmare — 5/5 — common
Whenever this creature attacks, if defending player controls no Glimmer creatures, it gains menace and deathtouch until end of turn. (A creature with menace can't be blocked except by two or more creatures.)

## Sudden Disappearance
{5}{W} — Sorcery — rare
Exile all nonland permanents target player controls. Return the exiled cards to the battlefield under their owner's control at the beginning of the next end step.

## Mindwhip Sliver
{2}{B} — Creature — Sliver — 2/2 — uncommon
All Slivers have "{2}, Sacrifice this permanent: Target player discards a card at random. Activate only as a sorcery."

## Cavalier of Flame
{2}{R}{R}{R} — Creature — Elemental Knight — 6/5 — mythic
{1}{R}: Creatures you control get +1/+0 and gain haste until end of turn.
When this creature enters, discard any number of cards, then draw that many cards.
When this creature dies, it deals X damage to each opponent and each planeswalker they control, where X is the number of land cards in your graveyard.

## Thallid Omnivore
{3}{B} — Creature — Fungus — 3/3 — common
{1}, Sacrifice another creature: This creature gets +2/+2 until end of turn. If a Saproling was sacrificed this way, you gain 2 life.

## Turn // Burn
{2}{U} // {1}{R} — Instant // Instant — uncommon
Until end of turn, target creature loses all abilities and becomes a red Weird with base power and toughness 0/1.
Fuse (You may cast one or both halves of this card from your hand.) // Burn deals 2 damage to any target.
Fuse (You may cast one or both halves of this card from your hand.)

## Laccolith Whelp
{R} — Creature — Beast — 1/1 — common
Whenever this creature becomes blocked, you may have it deal damage equal to its power to target creature. If you do, this creature assigns no combat damage this turn.

## Unholy Strength
{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+1.

## Artifact Mutation
{R}{G} — Instant — rare
Destroy target artifact. It can't be regenerated. Create X 1/1 green Saproling creature tokens, where X is that artifact's mana value.

## Thunderous Orator
{1}{W} — Creature — Kor Wizard — 2/2 — uncommon
Vigilance
Whenever this creature attacks, it gains flying until end of turn if you control a creature with flying. The same is true for first strike, double strike, deathtouch, indestructible, lifelink, menace, and trample.

## Maga, Traitor to Mortals
{X}{B}{B}{B} — Legendary Creature — Human Wizard — 0/0 — rare
Maga enters with X +1/+1 counters on it.
When Maga enters, target player loses life equal to the number of +1/+1 counters on it.

## Necrobite
{2}{B} — Instant — common
Target creature gains deathtouch until end of turn. Regenerate it. (The next time that creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Quick Sliver
{1}{G} — Creature — Sliver — 1/1 — common
Flash
Any player may cast Sliver spells as though they had flash.

## Essence Pulse
{3}{B} — Sorcery — rare
You gain 2 life. Each creature gets -X/-X until end of turn, where X is the amount of life you gained this turn.

## Foot Elite
{2}{W/B} — Creature — Human Ninja — 2/4 — common
Whenever this creature attacks, another target creature you control gets +1/+0 and gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Spit Flame
{2}{R} — Instant — rare
Spit Flame deals 4 damage to target creature.
Whenever a Dragon you control enters, you may pay {R}. If you do, return this card from your graveyard to your hand.

## Furious Resistance
{R} — Instant — common
Target blocking creature gets +3/+0 and gains first strike until end of turn.

## Molten Gatekeeper
{2}{R} — Artifact Creature — Golem — 2/3 — common
Whenever another creature you control enters, this creature deals 1 damage to each opponent.
Unearth {R} ({R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Jace, Reality Sculptor
{3}{U}{U} — Legendary Planeswalker — Jace — rare
+1: Empower Jace X, where X is the number of Islands you control.
−3: Until your next turn, whenever a creature attacks you or a planeswalker you control, it gets -5/-0 until end of turn.
0: Exile all but the bottom card of each opponent's library. Activate only if there are twenty-five or more loyalty counters among Jaces you control.

## Eloise, Nephalia Sleuth
{3}{U}{B} — Legendary Creature — Human Rogue — 4/4 — mythic
Whenever another creature you control dies, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Whenever you sacrifice a token, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

## Heaven's Gate
{W} — Instant — uncommon
One or more target creatures become white until end of turn.

## Boromir, Warden of the Tower
{2}{W} — Legendary Creature — Human Soldier — 3/3 — rare
Vigilance
Whenever an opponent casts a spell, if no mana was spent to cast it, counter that spell.
Sacrifice Boromir: Creatures you control gain indestructible until end of turn. The Ring tempts you.

## Havengul Skaab
{5}{U} — Creature — Zombie Horror — 4/5 — common
Whenever this creature attacks, return another creature you control to its owner's hand.

## Fisher's Talent
{2}{G}{U} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
At the beginning of your upkeep, look at the top card of your library. You may reveal it if it's a land card. Create a 1/1 blue Fish creature token if you revealed it this way. Then draw a card.
{G}{U}: Level 2
If you would create a Fish token, create a 3/3 blue Shark creature token instead.
{2}{G}{U}: Level 3
If you would create a Shark token, create an 8/8 blue Octopus creature token instead.

## Valduk, Keeper of the Flame
{2}{R} — Legendary Creature — Human Shaman — 3/2 — uncommon
At the beginning of combat on your turn, for each Aura and Equipment attached to Valduk, create a 3/1 red Elemental creature token with trample and haste. Exile those tokens at the beginning of the next end step.

## Angel of Destiny
{3}{W}{W} — Creature — Angel Cleric — 2/6 — mythic
Flying, double strike
Whenever a creature you control deals combat damage to a player, you and that player each gain that much life.
At the beginning of your end step, if you have at least 15 life more than your starting life total, each player this creature attacked this turn loses the game.

## Recruitment Drive
{2}{W} — Sorcery — common
Roll a d20.
1—9 | Create two 1/1 white Soldier creature tokens.
10—19 | Create two 2/2 white Knight creature tokens.
20 | Create three 2/2 white Knight creature tokens.

## Trading Post
{4} — Artifact — rare
{1}, {T}, Discard a card: You gain 4 life.
{1}, {T}, Pay 1 life: Create a 0/1 white Goat creature token.
{1}, {T}, Sacrifice a creature: Return target artifact card from your graveyard to your hand.
{1}, {T}, Sacrifice an artifact: Draw a card.

## Whispering Snitch
{1}{B} — Creature — Vampire Rogue — 1/3 — uncommon
Whenever you surveil for the first time each turn, this creature deals 1 damage to each opponent and you gain 1 life.

## Smoldering Efreet
{1}{R} — Creature — Efreet Monk — 2/2 — common
When this creature dies, it deals 2 damage to you.

## Penumbra Bobcat
{2}{G} — Creature — Cat — 2/1 — common
When this creature dies, create a 2/1 black Cat creature token.

## Bloodthirsty Aerialist
{1}{B}{B} — Creature — Vampire Rogue — 2/3 — uncommon
Flying
Whenever you gain life, put a +1/+1 counter on this creature.

## Lorehold Charm
{R}{W} — Instant — uncommon
Choose one —
• Each opponent sacrifices a nontoken artifact of their choice.
• Return target artifact or creature card with mana value 2 or less from your graveyard to the battlefield.
• Creatures you control get +1/+1 and gain trample until end of turn.

## Verdant Rebirth
{1}{G} — Instant — uncommon
Until end of turn, target creature gains "When this creature dies, return it to its owner's hand."
Draw a card.

## Mystic Redaction
{2}{U} — Enchantment — uncommon
At the beginning of your upkeep, scry 1.
Whenever you discard a card, each opponent mills two cards. (They put the top two cards of their library into their graveyard.)

## Ingenious Leonin
{4}{W} — Creature — Cat Soldier — 4/4 — uncommon
{3}{W}: Put a +1/+1 counter on another target attacking creature you control. If that creature is a Cat, it gains first strike until end of turn. (It deals combat damage before creatures without first strike.)

## Crested Herdcaller
{3}{G}{G} — Creature — Dinosaur — 3/3 — uncommon
Trample
When this creature enters, create a 3/3 green Dinosaur creature token with trample.

## Sylvan Echoes
{G} — Enchantment — uncommon
Whenever you clash and win, you may draw a card. (This ability triggers after the clash ends.)

## Discovery // Dispersal
{1}{U/B} // {3}{U}{B} — Sorcery // Instant — uncommon
Surveil 2, then draw a card. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.) // Each opponent returns a nonland permanent they control with the greatest mana value among permanents they control to its owner's hand, then discards a card.

## Rite of Consumption
{1}{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature.
Rite of Consumption deals damage equal to the sacrificed creature's power to target player or planeswalker. You gain life equal to the damage dealt this way.

## Violet Pall
{4}{B} — Kindred Instant — Faerie — common
Destroy target nonblack creature. Create a 1/1 black Faerie Rogue creature token with flying.

## Flame Discharge
{X}{R} — Instant — uncommon
Flame Discharge deals X damage to target creature or planeswalker. If you controlled a modified creature as you cast this spell, it deals X plus 2 damage instead. (Equipment, Auras you control, and counters are modifications.)

## Moonglove Changeling
{2}{B} — Creature — Shapeshifter — 2/2 — common
Changeling (This card is every creature type.)
{B}: This creature gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy that creature.)

## No Mercy
{2}{B}{B} — Enchantment — mythic
Whenever a creature deals damage to you, destroy it.

## Point the Way
{G} — Enchantment — uncommon
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
{3}{G}, Sacrifice this enchantment: Search your library for up to X basic land cards, where X is your speed. Put those cards onto the battlefield tapped, then shuffle.

## Repercussion
{1}{R}{R} — Enchantment — rare
Whenever a creature is dealt damage, this enchantment deals that much damage to that creature's controller.

## The Falcon, Airship Restored
{2}{B} — Legendary Artifact — Vehicle — 4/3 — rare
Flying
Whenever The Falcon deals combat damage to a player, you may sacrifice it. When you do, return target creature card from your graveyard to the battlefield.
{4}{B}: Return this card from your graveyard to the battlefield tapped.
Crew 2

## Ajani's Comrade
{1}{G} — Creature — Elf Soldier — 2/2 — uncommon
Trample
At the beginning of combat on your turn, if you control an Ajani planeswalker, put a +1/+1 counter on this creature.

## Dominate
{X}{1}{U}{U} — Instant — uncommon
Gain control of target creature with mana value X or less.

## Dwell on the Past
{G} — Sorcery — uncommon
Target player shuffles up to four target cards from their graveyard into their library.

## Shock Troops
{3}{R} — Creature — Human Soldier — 2/2 — common
Sacrifice this creature: It deals 2 damage to any target.

## Rhoda, Geist Avenger
{3}{W} — Legendary Creature — Human Soldier — 3/3 — rare
Partner with Timin, Youthful Geist (When this creature enters, target player may put Timin into their hand from their library, then shuffle.)
Vigilance
Whenever a creature an opponent controls becomes tapped, if it isn't being declared as an attacker, put a +1/+1 counter on Rhoda.

## At Knifepoint
{1}{B}{R} — Enchantment — uncommon
During your turn, outlaws you control have first strike. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)
Whenever you commit a crime, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery." This ability triggers only once each turn.

## Sailmonger
{3}{U} — Creature — Human Monger — 3/3 — uncommon
{2}: Target creature gains flying until end of turn. Any player may activate this ability.

## Chandra, Fire Artisan
{2}{R}{R} — Legendary Planeswalker — Chandra — rare
Whenever one or more loyalty counters are removed from Chandra, she deals that much damage to target opponent or planeswalker.
+1: Exile the top card of your library. You may play it this turn.
−7: Exile the top seven cards of your library. You may play them this turn.

## Sigil of Valor
{2} — Artifact — Equipment — uncommon
Whenever equipped creature attacks alone, it gets +1/+1 until end of turn for each other creature you control.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Axiom Engraver
{1}{R} — Creature — Phyrexian Wizard — 1/3 — common
This creature enters with two oil counters on it.
{T}, Remove an oil counter from this creature, Discard a card: Draw a card.

## Erase
{W} — Instant — common
Exile target enchantment.

## Erebos, Bleak-Hearted
{3}{B} — Legendary Enchantment Creature — God — 5/6 — mythic
Indestructible
As long as your devotion to black is less than five, Erebos isn't a creature.
Whenever another creature you control dies, you may pay 2 life. If you do, draw a card.
{1}{B}, Sacrifice another creature: Target creature gets -2/-1 until end of turn.

## Airship Crash
{2}{G} — Instant — common
Destroy target artifact, enchantment, or creature with flying.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Long River's Pull
{U}{U} — Instant — uncommon
Gift a card (You may promise an opponent a gift as you cast this spell. If you do, they draw a card before its other effects.)
Counter target creature spell. If the gift was promised, instead counter target spell.

## Preferred Selection
{2}{G}{G} — Enchantment — rare
At the beginning of your upkeep, look at the top two cards of your library. You may sacrifice this enchantment and pay {2}{G}{G}. If you do, put one of those cards into your hand. If you don't, put one of those cards on the bottom of your library.

## Mishra's Research Desk
{1} — Artifact — uncommon
{1}, {T}, Sacrifice this artifact: Exile the top two cards of your library. Choose one of them. Until the end of your next turn, you may play that card.
Unearth {1}{R} ({1}{R}: Return this card from your graveyard to the battlefield. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Nullpriest of Oblivion
{1}{B} — Creature — Vampire Cleric — 2/1 — rare
Kicker {3}{B} (You may pay an additional {3}{B} as you cast this spell.)
Lifelink
Menace (This creature can't be blocked except by two or more creatures.)
When this creature enters, if it was kicked, return target creature card from your graveyard to the battlefield.

## River Heralds' Boon
{1}{G} — Instant — common
Put a +1/+1 counter on target creature and a +1/+1 counter on up to one target Merfolk.

## Erstwhile Trooper
{1}{B}{G} — Creature — Zombie Soldier — 2/2 — common
Discard a creature card: This creature gets +2/+2 and gains trample until end of turn. Activate only once each turn.

## Force Bubble
{2}{W}{W} — Enchantment — rare
If damage would be dealt to you, put that many depletion counters on this enchantment instead.
When there are four or more depletion counters on this enchantment, sacrifice it.
At the beginning of each end step, remove all depletion counters from this enchantment.

## Switcheroo
{4}{U} — Sorcery — uncommon
Exchange control of two target creatures.

## Sheoldred, Whispering One
{5}{B}{B} — Legendary Creature — Phyrexian Praetor — 6/6 — mythic
Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
At the beginning of your upkeep, return target creature card from your graveyard to the battlefield.
At the beginning of each opponent's upkeep, that player sacrifices a creature of their choice.

## Colossal Heroics
{2}{G} — Instant — uncommon
Strive — This spell costs {1}{G} more to cast for each target beyond the first.
Any number of target creatures each get +2/+2 until end of turn. Untap those creatures.

## Acolyte of Aclazotz
{2}{B} — Creature — Vampire Cleric — 1/4 — common
{T}, Sacrifice another creature or artifact: Each opponent loses 1 life and you gain 1 life.

## Zariel, Archduke of Avernus
{2}{R}{R} — Legendary Planeswalker — Zariel — mythic
+1: Creatures you control get +1/+0 and gain haste until end of turn.
0: Create a 1/1 red Devil creature token with "When this token dies, it deals 1 damage to any target."
−6: You get an emblem with "At the end of the first combat phase on your turn, untap target creature you control. After this phase, there is an additional combat phase."

## Sangromancer
{2}{B}{B} — Creature — Vampire Shaman — 3/3 — rare
Flying
Whenever a creature an opponent controls dies, you may gain 3 life.
Whenever an opponent discards a card, you may gain 3 life.

## Planeswalker's Favor
{2}{G} — Enchantment — rare
{3}{G}: Target opponent reveals a card at random from their hand. Target creature gets +X/+X until end of turn, where X is the revealed card's mana value.

## Mudbutton Torchrunner
{2}{R} — Creature — Goblin Warrior — 1/1 — common
When this creature dies, it deals 3 damage to any target.

## Divest
{B} — Sorcery — common
Target player reveals their hand. You choose an artifact or creature card from it. That player discards that card.

## Displaced Dinosaurs
{5}{G}{G} — Creature — Dinosaur — 7/7 — uncommon
As a historic permanent you control enters, it becomes a 7/7 Dinosaur creature in addition to its other types. (Artifacts, legendaries, and Sagas are historic.)

## Federation Resupply
{1}{W} — Sorcery — rare
Search your library for an Aura, Equipment, or Spacecraft card, reveal it, put it into your hand, then shuffle.
Beam me up {3}{W} (You may cast this card from your graveyard for {3}{W} if you also return a creature you control to its owner's hand. Then exile this spell.)

## Ichor Rats
{1}{B}{B} — Creature — Phyrexian Rat — 2/1 — uncommon
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
When this creature enters, each player gets a poison counter.

## Bonder's Ornament
{3} — Artifact — common
{T}: Add one mana of any color.
{4}, {T}: Each player who controls a permanent named Bonder's Ornament draws a card.

## Station Monitor
{W}{U} — Creature — Lizard Artificer — 2/2 — uncommon
Whenever you cast your second spell each turn, create a 1/1 colorless Drone artifact creature token with flying and "This token can block only creatures with flying."

## Anje, Maid of Dishonor
{2}{B}{R} — Legendary Creature — Vampire — 4/5 — rare
Whenever Anje and/or one or more other Vampires you control enter, create a Blood token. This ability triggers only once each turn. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
{2}, Sacrifice another creature or a Blood token: Each opponent loses 2 life and you gain 2 life.

## Those Old Scientists
{2}{U} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw
step, add a lore counter. Sacrifice after III.)
I — Draw two cards, then discard two cards.
II — Return up to one target artifact, instant, or sorcery card from your graveyard to your hand.
III — Choose up to two target cards in graveyards. The owners of those cards shuffle them into their libraries.

## Jinx
{1}{U} — Instant — common
Target land becomes the basic land type of your choice until end of turn.
Draw a card at the beginning of the next turn's upkeep.

## Armguard Familiar
{1}{U} — Artifact Creature — Equipment Beast — 2/1 — common
Ward {2} (Whenever this permanent becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
Equipped creature gets +2/+1 and has ward {2}.
Reconfigure {4} ({4}: Attach to target creature you control; or unattach from a creature. Reconfigure only as a sorcery. While attached, this isn't a creature.)

## Teysa, Envoy of Ghosts
{5}{W}{B} — Legendary Creature — Human Advisor — 4/4 — rare
Vigilance, protection from creatures
Whenever a creature deals combat damage to you, destroy that creature. Create a 1/1 white and black Spirit creature token with flying.

## Apocalypse Hydra
{X}{R}{G} — Creature — Hydra — 0/0 — rare
This creature enters with X +1/+1 counters on it. If X is 5 or more, it enters with an additional X +1/+1 counters on it.
{1}{R}, Remove a +1/+1 counter from this creature: It deals 1 damage to any target.

## Chandra, Torch of Defiance
{2}{R}{R} — Legendary Planeswalker — Chandra — mythic
+1: Exile the top card of your library. You may cast that card. If you don't, Chandra deals 2 damage to each opponent.
+1: Add {R}{R}.
−3: Chandra deals 4 damage to target creature.
−7: You get an emblem with "Whenever you cast a spell, this emblem deals 5 damage to any target."

## Cooperation
{2}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature has banding. (Any creatures with banding, and up to one without, can attack in a band. Bands are blocked as a group. If any creatures with banding a player controls are blocking or being blocked by a creature, that player divides that creature's combat damage, not its controller, among any of the creatures it's being blocked by or is blocking.)

## Regisaur Alpha
{3}{R}{G} — Creature — Dinosaur — 4/4 — rare
Other Dinosaurs you control have haste.
When this creature enters, create a 3/3 green Dinosaur creature token with trample.

## Valleymaker
{5}{R/G} — Creature — Giant Shaman — 5/5 — rare
{T}, Sacrifice a Mountain: This creature deals 3 damage to target creature.
{T}, Sacrifice a Forest: Choose a player. That player adds {G}{G}{G}.

## Fathom Fleet Boarder
{2}{B} — Creature — Orc Pirate — 3/3 — common
When this creature enters, you lose 2 life unless you control another Pirate.

## Settlement Blacksmith
{2}{W} — Creature — Human Artificer — 3/3 — uncommon
When this creature enters, if you control an Equipment, draw a card.

## Vizier of the True
{3}{W} — Creature — Human Cleric — 3/2 — uncommon
You may exert this creature as it attacks. (It won't untap during your next untap step.)
Whenever you exert a creature, tap target creature an opponent controls.

## Joven
{3}{R}{R} — Legendary Creature — Human Rogue — 3/3 — common
{R}{R}{R}, {T}: Destroy target noncreature artifact.

## Unwilling Vessel
{2}{U} — Creature — Human Wizard — 3/2 — uncommon
Vigilance
Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, put a possession counter on this creature.
When this creature dies, create an X/X blue Spirit creature token with flying, where X is the number of counters on this creature.

## Avacyn, Angel of Horror
{5}{B}{B}{B} — Legendary Creature — Angel — 8/8 — rare
Flying, deathtouch
Whenever Avacyn or another nontoken creature you control dies, return that card to the battlefield under your control at the beginning of the next end step.

## Spellgyre
{2}{U}{U} — Instant — uncommon
Choose one —
• Counter target spell.
• Surveil 2, then draw two cards. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Mirror Gallery
{5} — Artifact — rare
The "legend rule" doesn't apply.

## Souls of the Faultless
{W}{B}{B} — Creature — Spirit — 0/4 — uncommon
Defender (This creature can't attack.)
Whenever this creature is dealt combat damage, you gain that much life and attacking player loses that much life.

## Bloodline Keeper // Lord of Lineage
{2}{B}{B} — Creature — Vampire // Creature — Vampire — 3/3 — mythic
Flying
{T}: Create a 2/2 black Vampire creature token with flying.
{B}: Transform this creature. Activate only if you control five or more Vampires. // Flying
Other Vampire creatures you control get +2/+2.
{T}: Create a 2/2 black Vampire creature token with flying.

## Dreadmobile
{2}{B} — Artifact — Vehicle — 3/3 — uncommon
Menace
{1}, Sacrifice another artifact or creature: Put a +1/+1 counter on this Vehicle.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Shaper Guildmage
{U} — Creature — Human Wizard — 1/1 — common
{W}, {T}: Target creature gains first strike until end of turn.
{B}, {T}: Target creature gets +1/+0 until end of turn.

## Serpent's Soul-Jar
{2}{B} — Artifact — rare
Whenever an Elf you control dies, exile it.
{T}, Pay 2 life: Until end of turn, you may cast a creature spell from among cards exiled with this artifact.

## Nissa, Nature's Artisan
{4}{G}{G} — Legendary Planeswalker — Nissa — mythic
+3: You gain 3 life.
−4: Reveal the top two cards of your library. Put all land cards from among them onto the battlefield and the rest into your hand.
−12: Creatures you control get +5/+5 and gain trample until end of turn.

## Orcish Librarian
{1}{R} — Creature — Orc — 1/1 — special
{R}, {T}: Look at the top eight cards of your library. Exile four of them at random, then put the rest on top of your library in any order.

## Tend the Sprigs
{2}{G} — Sorcery — common
Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. Then if you control seven or more lands and/or Treefolk, create a 3/4 green Treefolk creature token with reach. (It can block creatures with flying.)

## Anurid Brushhopper
{1}{G}{W} — Creature — Frog Beast — 3/4 — rare
Discard two cards: Exile this creature. Return it to the battlefield under its owner's control at the beginning of the next end step.

## Suppression Bonds
{3}{W} — Enchantment — Aura — common
Enchant nonland permanent
Enchanted permanent can't attack or block, and its activated abilities can't be activated.

## Pillardrop Warden
{3}{R} — Creature — Spirit Dwarf — 1/5 — common
Reach
{2}, {T}, Sacrifice this creature: Return target instant or sorcery card from your graveyard to your hand. Activate only as a sorcery.

## Thought-Knot Seer
{3}{C} — Creature — Eldrazi — 4/4 — rare
({C} represents colorless mana.)
When this creature enters, target opponent reveals their hand. You choose a nonland card from it and exile that card.
When this creature leaves the battlefield, target opponent draws a card.

## Redcap Raiders
{2}{R} — Creature — Goblin Warrior — 3/2 — common
Whenever this creature attacks, you may tap an untapped non-Human creature you control. If you do, this creature gets +1/+1 and gains trample until end of turn.

## Iroh, Grand Lotus
{3}{G}{U}{R} — Legendary Creature — Human Noble Ally — 5/5 — rare
Firebending 2
During your turn, each non-Lesson instant and sorcery card in your graveyard has flashback. The flashback cost is equal to that card's mana cost. (You may cast a card from your graveyard for its flashback cost. Then exile it.)
During your turn, each Lesson card in your graveyard has flashback {1}.

## Vicious Rumors
{B} — Sorcery — common
Vicious Rumors deals 1 damage to each opponent. Each opponent discards a card, then mills a card. You gain 1 life.

## Wistfulness
{3}{G/U}{G/U} — Creature — Elemental Incarnation — 6/5 — mythic
When this creature enters, if {G}{G} was spent to cast it, exile target artifact or enchantment an opponent controls.
When this creature enters, if {U}{U} was spent to cast it, draw two cards, then discard a card.
Evoke {G/U}{G/U} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Shared Animosity
{2}{R} — Enchantment — rare
Whenever a creature you control attacks, it gets +1/+0 until end of turn for each other attacking creature that shares a creature type with it.

## Owlin Spiralmancer
{3}{U} — Creature — Bird Wizard — 3/4 — rare
Flying, vigilance
Whenever you cast your first spell with {X} in its mana cost each turn, you may copy it. You may choose new targets for the copy. (A copy of a permanent spell becomes a token.)

## Veteran's Armaments
{2} — Kindred Artifact — Soldier Equipment — uncommon
Equipped creature has "Whenever this creature attacks or blocks, it gets +1/+1 until end of turn for each attacking creature."
Whenever a Soldier creature enters, you may attach this Equipment to it.
Equip {2}

## Whispering Wizard
{3}{U} — Creature — Human Wizard — 3/2 — uncommon
Whenever you cast a noncreature spell, create a 1/1 white Spirit creature token with flying. This ability triggers only once each turn.

## Odious Trow
{B/G} — Creature — Troll — 1/1 — common
{1}{B/G}: Regenerate this creature.

## Battlewise Hoplite
{W}{U} — Creature — Human Soldier — 2/2 — uncommon
Heroic — Whenever you cast a spell that targets this creature, put a +1/+1 counter on this creature, then scry 1. (To scry 1, look at the top card of your library, then you may put that card on the bottom.)

## Painful Truths
{2}{B} — Sorcery — rare
Converge — You draw X cards and lose X life, where X is the number of colors of mana spent to cast this spell.

## Grip of Desolation
{4}{B}{B} — Instant — uncommon
Devoid (This card has no color.)
Exile target creature and target land.

## Mysterio's Mirage
{2}{U} — Enchantment — rare
At the beginning of your end step, if you discarded a card this turn, create a 3/3 blue Illusion Villain creature token.

## Supernatural Stamina
{B} — Instant — common
Until end of turn, target creature gets +2/+0 and gains "When this creature dies, return it to the battlefield tapped under its owner's control."

## Pact Weapon
{3}{B} — Artifact — Equipment — mythic
As long as this Equipment is attached to a creature, you don't lose the game for having 0 or less life.
Whenever equipped creature attacks, draw a card and reveal it. The creature gets +X/+X until end of turn and you lose X life, where X is that card's mana value.
Equip—Discard a card.

## Fireforger's Puzzleknot
{2} — Artifact — common
When this artifact enters, it deals 1 damage to any target.
{2}{R}, Sacrifice this artifact: It deals 1 damage to any target.

## Spider-Man, New Champion
{2}{R} — Legendary Creature — Spider Human Hero — 3/3 — rare
Reach
Whenever you discard one or more cards, Spider-Man deals that much damage to any target.

## Crimestopper Sprite
{2}{U} — Creature — Faerie Detective — 2/2 — common
As an additional cost to cast this spell, you may collect evidence 6. (Exile cards with total mana value 6 or greater from your graveyard.)
Flying
When this creature enters, tap target creature. If evidence was collected, put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Evolving Door
{2}{G} — Artifact — rare
{1}, {T}, Sacrifice a creature: Count the colors of the sacrificed creature, then search your library for a creature card that's exactly that many colors plus one. Exile that card, then shuffle. You may cast the exiled card. Activate only as a sorcery.

## Wu Admiral
{4}{U} — Creature — Human Soldier — 3/3 — uncommon
This creature gets +1/+1 as long as an opponent controls an Island.

## Planeswalker's Fury
{2}{R} — Enchantment — rare
{3}{R}: Target opponent reveals a card at random from their hand. This enchantment deals damage equal to that card's mana value to that player. Activate only as a sorcery.

## Psychomancer
{1}{B} — Artifact Creature — Necron Wizard — 1/1 — uncommon
Flying
Harbinger of Despair — Whenever this creature or another nontoken artifact you control is put into a graveyard from the battlefield or is put into exile from the battlefield, target opponent loses 1 life and you gain 1 life.

## Grid Monitor
{4} — Artifact Creature — Construct — 4/6 — rare
You can't cast creature spells.

## Timberland Ruins
(no cost) — Land — common
This land enters tapped.
{T}: Add {G}.
{T}, Sacrifice this land: Add one mana of any color.

## Magmatic Chasm
{1}{R} — Sorcery — common
Creatures without flying can't block this turn.

## Spider-Girl, Legacy Hero
{G}{W} — Legendary Creature — Spider Human Hero — 2/2 — uncommon
During your turn, Spider-Girl has flying.
When Spider-Girl leaves the battlefield, create a 1/1 green and white Human Citizen creature token.

## The Thing
{5}{G} — Legendary Creature — Human Hero — 5/5 — mythic
Trample
At the beginning of combat on your turn, if you've cast a noncreature spell this turn, put four +1/+1 counters on The Thing.
Whenever The Thing attacks, you may pay {R}{G}{W}{U}. When you do, double the number of each kind of counter on any number of target permanents you control.

## Bot Bashing Time
{3}{R} — Sorcery — common
Bot Bashing Time deals 6 damage to target creature. If that creature would die this turn, exile it instead.

## Audience with Trostani
{2}{G} — Sorcery — rare
Create a 0/1 green Plant creature token, then draw cards equal to the number of differently named creature tokens you control.

## Seize the Soul
{2}{B}{B} — Instant — rare
Destroy target nonwhite, nonblack creature. Create a 1/1 white Spirit creature token with flying.
Haunt (When this spell card is put into a graveyard after resolving, exile it haunting target creature.)
When the creature this card haunts dies, destroy target nonwhite, nonblack creature. Create a 1/1 white Spirit creature token with flying.

## Harold and Bob, First Numens
{2}{G} — Legendary Creature — Treefolk Mutant — 3/3 — rare
Reach, vigilance
When Harold and Bob dies, if it was a creature, return it to the battlefield. It's an Aura enchantment with enchant Forest you control and "Enchanted Forest has '{T}: Add three mana of any one color. You get two rad counters.'" Harold and Bob loses all other abilities.

## Femeref Archers
{2}{G} — Creature — Human Archer — 2/2 — uncommon
{T}: This creature deals 4 damage to target attacking creature with flying.

## Victor, Valgavoth's Seneschal
{1}{W}{B} — Legendary Creature — Human Warlock — 3/3 — rare
Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, surveil 2 if this is the first time this ability has resolved this turn. If it's the second time, each opponent discards a card. If it's the third time, put a creature card from a graveyard onto the battlefield under your control.

## Discordant Spirit
{2}{B}{R} — Creature — Spirit — 2/2 — rare
At the beginning of each end step, if it's an opponent's turn, put a +1/+1 counter on this creature for each 1 damage dealt to you this turn.
At the beginning of your end step, remove all +1/+1 counters from this creature.

## Sheltering Landscape
(no cost) — Land — common
{T}: Add {C}.
{T}, Sacrifice this land: Search your library for a basic Mountain, Forest, or Plains card, put it onto the battlefield tapped, then shuffle.
Cycling {R}{G}{W} ({R}{G}{W}, Discard this card: Draw a card.)

## Trawler Drake
{2}{U} — Creature — Phyrexian Drake — 0/0 — uncommon
Flying
This creature enters with an oil counter on it.
This creature gets +1/+1 for each oil counter on it.
Whenever you cast a noncreature spell, put an oil counter on this creature.

## Death to Our Enemies
{2}{R} — Enchantment — Plan — uncommon
Whenever you cast a noncreature spell, create a tapped Treasure token and put a plan counter on this enchantment.
When the fourth plan counter is put on this enchantment, sacrifice it. When you do, it deals 7 damage divided as you choose among one or two targets.

## Wanderbrine Trapper
{W} — Creature — Merfolk Scout — 2/1 — uncommon
{1}, {T}, Tap another untapped creature you control: Tap target creature an opponent controls.

## Glitterfang
{R} — Creature — Spirit — 1/1 — common
Haste
At the beginning of the end step, return this creature to its owner's hand.

## Fang Skulkin
{2} — Artifact Creature — Scarecrow — 2/1 — common
{2}: Target black creature gains wither until end of turn. (It deals damage to creatures in the form of -1/-1 counters.)

## Hardlight Containment
{W} — Enchantment — Aura — rare
Enchant artifact you control
When this Aura enters, exile target creature an opponent controls until this Aura leaves the battlefield.
Enchanted permanent has ward {1}.

## Deny Entry
{2}{U} — Instant — common
Counter target creature spell. Draw a card, then discard a card.

## Mockingbird
{X}{U} — Creature — Bird Bard — 1/1 — rare
Flying
You may have this creature enter as a copy of any creature on the battlefield with mana value less than or equal to the amount of mana spent to cast this creature, except it's a Bird in addition to its other types and it has flying.

## Frantic Salvage
{3}{W} — Instant — common
Put any number of target artifact cards from your graveyard on top of your library.
Draw a card.

## Bounty Hunter
{2}{B}{B} — Creature — Human Archer Minion — 2/2 — rare
{T}: Put a bounty counter on target nonblack creature.
{T}: Destroy target creature with a bounty counter on it.

## Skoa, Embermage
{4}{R}{R} — Legendary Creature — Goblin Wizard — 4/4 — common
When Skoa enters, it deals 4 damage to any target.
Grandeur — Discard another card named Skoa, Embermage, Sacrifice two Mountains: Skoa deals 4 damage to any target.

## Perimeter Patrol
{2}{G} — Creature — Human Soldier — 3/3 — common
Whenever an artifact you control enters, this creature gets +1/+0 until end of turn.

## Venomous Dragonfly
{3}{G} — Creature — Insect — 1/1 — common
Flying
Whenever this creature blocks or becomes blocked by a creature, destroy that creature at end of combat.

## Polis Crusher
{2}{R}{G} — Creature — Cyclops — 4/4 — rare
Trample, protection from enchantments
{4}{R}{G}: Monstrosity 3. (If this creature isn't monstrous, put three +1/+1 counters on it and it becomes monstrous.)
Whenever this creature deals combat damage to a player, if this creature is monstrous, destroy target enchantment that player controls.

## Sprouting Thrinax
{B}{R}{G} — Creature — Lizard — 3/3 — uncommon
When this creature dies, create three 1/1 green Saproling creature tokens.

## Kjeldoran Royal Guard
{3}{W}{W} — Creature — Human Soldier — 2/5 — rare
{T}: All combat damage that would be dealt to you by unblocked creatures this turn is dealt to this creature instead.

## Workhorse
{6} — Artifact Creature — Horse — 0/0 — rare
This creature enters with four +1/+1 counters on it.
Remove a +1/+1 counter from this creature: Add {C}.

## Quantum Reduction
{1}{U} — Enchantment — Aura — common
Teamwork 2 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 2 or more.)
You may cast this spell as though it had flash if it's cast using teamwork.
Enchant creature
Enchanted creature gets -5/-0 and loses all abilities.

## Demonic Lore
{2}{B} — Enchantment — uncommon
When this enchantment enters, draw three cards.
At the beginning of your end step, you lose 2 life for each card in your hand.

## Liliana, Heretical Healer // Liliana, Defiant Necromancer
{1}{B}{B} — Legendary Creature — Human Cleric // Legendary Planeswalker — Liliana — 2/3 — mythic
Lifelink
Whenever another nontoken creature you control dies, exile Liliana, Heretical Healer, then return her to the battlefield transformed under her owner's control. If you do, create a 2/2 black Zombie creature token. // +2: Each player discards a card.
−X: Return target nonlegendary creature card with mana value X from your graveyard to the battlefield.
−8: You get an emblem with "Whenever a creature dies, return it to the battlefield under your control at the beginning of the next end step."

## Rakshasa Debaser
{4}{B}{B} — Creature — Demon — 6/6 — rare
Whenever this creature attacks, put target creature card from defending player's graveyard onto the battlefield under your control.
Encore {6}{B}{B} ({6}{B}{B}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Neko-Te
{3} — Artifact — Equipment — rare
Whenever equipped creature deals damage to a creature, tap that creature. That creature doesn't untap during its controller's untap step for as long as this Equipment remains on the battlefield.
Whenever equipped creature deals damage to a player, that player loses 1 life.
Equip {2}

## Ghost Tactician
{4}{W} — Creature — Spirit Spellshaper — 2/5 — common
{W}, {T}, Discard a card: Creatures you control get +1/+0 until end of turn.

## The Princess Takes Flight
{2}{W} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Exile up to one target creature.
II — Target creature you control gets +2/+2 and gains flying until end of turn.
III — Return the exiled card to the battlefield under its owner's control.

## Mornsong Aria
{1}{B}{B} — Legendary Enchantment — rare
Players can't draw cards or gain life.
At the beginning of each player's draw step, that player loses 3 life, searches their library for a card, puts it into their hand, then shuffles.

## And They Shall Know No Fear
{1}{W} — Instant — uncommon
Choose a creature type. Creatures you control of the chosen type get +1/+0 and gain indestructible until end of turn.

## Festering Newt
{B} — Creature — Salamander — 1/1 — common
When this creature dies, target creature an opponent controls gets -1/-1 until end of turn. That creature gets -4/-4 instead if you control a creature named Bogbrew Witch.

## Guard Gomazoa
{2}{U} — Creature — Jellyfish — 1/3 — uncommon
Defender, flying
Prevent all combat damage that would be dealt to this creature.

## Planar Outburst
{3}{W}{W} — Sorcery — rare
Destroy all nonland creatures.
Awaken 4—{5}{W}{W}{W} (If you cast this spell for {5}{W}{W}{W}, also put four +1/+1 counters on target land you control and it becomes a 0/0 Elemental creature with haste. It's still a land.)

## Pre-War Formalwear
{2}{W} — Artifact — Equipment — rare
When this Equipment enters, return target creature card with mana value 3 or less from your graveyard to the battlefield and attach this Equipment to it.
Equipped creature gets +2/+2 and has vigilance.
Equip {3}

## Mana Geyser
{3}{R}{R} — Sorcery — common
Add {R} for each tapped land your opponents control.

## Seasoned Consultant
{1}{W} — Creature — Human Detective — 1/3 — common
Whenever you attack with three or more creatures, this creature gets +2/+0 until end of turn.

## Shore Up
{U} — Instant — common
Target creature you control gets +1/+1 and gains hexproof until end of turn. Untap it. (It can't be the target of spells or abilities your opponents control.)

## Never Happened
{2}{B} — Sorcery — common
Target opponent reveals their hand. You choose a nonland card from that player's graveyard or hand and exile it.

## Amaranthine Wall
{4} — Artifact Creature — Wall — 0/6 — uncommon
Defender
{2}: This creature gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Promising Duskmage
{2}{B} — Creature — Human Warlock — 2/3 — common
When this creature dies, if it had a +1/+1 counter on it, draw a card.

## Inaction Injunction
{1}{U} — Sorcery — common
Detain target creature an opponent controls. (Until your next turn, that creature can't attack or block and its activated abilities can't be activated.)
Draw a card.

## Inventor's Goggles
{1} — Artifact — Equipment — common
Equipped creature gets +1/+2.
Whenever an Artificer you control enters, you may attach this Equipment to it.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Stingerquill Charm
{B}{R} — Instant — uncommon
Choose one —
• Stingerquill Charm deals 3 damage to any target.
• Target creature gains first strike and deathtouch until end of turn.
• Create a 2/2 colorless Wizard Soldier creature token named Cadet. It gains haste until end of turn.

## Spinal Embrace
{3}{U}{U}{B} — Instant — rare
Cast this spell only during combat.
Untap target creature you don't control and gain control of it. It gains haste until end of turn. At the beginning of the next end step, sacrifice it. If you do, you gain life equal to its toughness.

## Sparkhunter Masticore
{3} — Artifact Creature — Masticore — 3/4 — rare
As an additional cost to cast this spell, discard a card.
Protection from planeswalkers
{1}: This creature deals 1 damage to target planeswalker.
{3}: This creature gains indestructible until end of turn.

## Greven, Predator Captain
{3}{B}{R} — Legendary Creature — Phyrexian Human Warrior — 5/5 — mythic
Menace
Greven gets +X/+0, where X is the amount of life you've lost this turn.
Whenever Greven attacks, you may sacrifice another creature. If you do, you draw cards equal to that creature's power and you lose life equal to that creature's toughness.

## Tezzeret's Gambit
{3}{U/P} — Sorcery — uncommon
({U/P} can be paid with either {U} or 2 life.)
Draw two cards, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Heat Wave
{2}{R} — Enchantment — uncommon
Cumulative upkeep {R} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
Blue creatures can't block creatures you control.
Nonblue creatures can't block creatures you control unless their controller pays 1 life for each blocking creature they control.

## Tyrant of Valakut
{5}{R}{R} — Creature — Dragon — 5/4 — rare
Surge {3}{R}{R} (You may cast this spell for its surge cost if you or a teammate has cast another spell this turn.)
Flying
When this creature enters, if its surge cost was paid, it deals 3 damage to any target.

## Geology Enthusiast
{3}{U}{U} — Creature — Human Artificer — 2/5 — rare
At the beginning of your end step, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
{6}: Draw a card and put a +1/+1 counter on this creature.

## Howl of the Night Pack
{6}{G} — Sorcery — uncommon
Create a 2/2 green Wolf creature token for each Forest you control.

## Vivien on the Hunt
{4}{G}{G} — Legendary Planeswalker — Vivien — mythic
+2: You may sacrifice a creature. If you do, search your library for a creature card with mana value equal to 1 plus the sacrificed creature's mana value, put it onto the battlefield, then shuffle.
+1: Mill five cards, then put any number of creature cards milled this way into your hand.
−1: Create a 4/4 green Rhino Warrior creature token.

## Armasaur Guide
{4}{W} — Creature — Dinosaur — 4/4 — common
Vigilance (Attacking doesn't cause this creature to tap.)
Whenever you attack with three or more creatures, put a +1/+1 counter on target creature you control.

## Wicked Reward
{1}{B} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Target creature gets +4/+2 until end of turn.

## Bog Glider
{2}{B} — Creature — Human Mercenary — 1/1 — common
Flying
{T}, Sacrifice a land: Search your library for a Mercenary permanent card with mana value 2 or less, put it onto the battlefield, then shuffle.

## Cathars' Crusade
{3}{W}{W} — Enchantment — rare
Whenever a creature you control enters, put a +1/+1 counter on each creature you control.

## Silverchase Fox
{1}{W} — Creature — Fox — 2/2 — common
{1}{W}, Sacrifice this creature: Exile target enchantment.

## Setessan Starbreaker
{3}{G} — Creature — Human Warrior — 2/1 — common
When this creature enters, you may destroy target Aura.

## Nightveil Specter
{U/B}{U/B}{U/B} — Creature — Specter — 2/3 — rare
Flying
Whenever this creature deals combat damage to a player, that player exiles the top card of their library.
You may play lands and cast spells from among cards exiled with this creature.

## Raiyuu, Storm's Edge
{2}{R}{W} — Legendary Creature — Human Samurai — 3/3 — rare
First strike
Whenever a Samurai or Warrior you control attacks alone, untap it. If it's the first combat phase of the turn, there is an additional combat phase after this phase.

## Charm Peddler
{W} — Creature — Human Spellshaper — 1/1 — common
{W}, {T}, Discard a card: The next time a source of your choice would deal damage to target creature this turn, prevent that damage.

## Sigardian Savior
{3}{W}{W} — Creature — Angel — 3/3 — mythic
Flying
When this creature enters, if you cast it, return up to two target creature cards with mana value 2 or less from your graveyard to the battlefield.

## Skeleton Key
{1} — Artifact — Equipment — uncommon
Equipped creature has skulk. (It can't be blocked by creatures with greater power.)
Whenever equipped creature deals combat damage to a player, you may draw a card. If you do, discard a card.
Equip {2}

## Empowered Autogenerator
{4} — Artifact — rare
This artifact enters tapped.
{T}: Put a charge counter on this artifact. Add X mana of any one color, where X is the number of charge counters on this artifact.

## Oblivion Stone
{3} — Artifact — rare
{4}, {T}: Put a fate counter on target permanent.
{5}, {T}, Sacrifice this artifact: Destroy each nonland permanent without a fate counter on it, then remove all fate counters from all permanents.

## Shoal Serpent
{5}{U} — Creature — Serpent — 5/5 — common
Defender
Landfall — Whenever a land you control enters, this creature loses defender until end of turn.

## Testament of Faith
{W} — Enchantment — uncommon
{X}: This enchantment becomes an X/X Wall creature with defender in addition to its other types until end of turn.

## Harried Artisan // Phyrexian Skyflayer
{2}{R} — Creature — Human Artificer // Creature — Phyrexian Artificer — 2/3 — uncommon
Haste
{3}{W/P}: Transform this creature. Activate only as a sorcery. ({W/P} can be paid with either {W} or 2 life.) // Flying, haste

## Ready // Willing
{1}{G}{W} // {1}{W}{B} — Instant // Instant — rare
Creatures you control gain indestructible until end of turn. Untap each creature you control.
Fuse (You may cast one or both halves of this card from your hand.) // Creatures you control gain deathtouch and lifelink until end of turn.
Fuse (You may cast one or both halves of this card from your hand.)

## Jurati, Cordial Queen
{1}{W}{U} — Legendary Artifact Creature — Borg Scientist — 3/3 — rare
Whenever one or more artifact creatures you control deal combat damage to a player, create a token that's a copy of target artifact token you control.

## Skirmish Rhino
{W}{B}{G} — Creature — Rhino — 3/4 — uncommon
Trample
When this creature enters, each opponent loses 2 life and you gain 2 life.

## Tuskguard Captain
{2}{G} — Creature — Human Warrior — 2/3 — common
Outlast {G} ({G}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
Each creature you control with a +1/+1 counter on it has trample.

## Goblin Trenches
{1}{R}{W} — Enchantment — rare
{2}, Sacrifice a land: Create two 1/1 red and white Goblin Soldier creature tokens.

## Lurrus of the Dream-Den
{1}{W/B}{W/B} — Legendary Creature — Cat Nightmare — 3/2 — rare
Companion — Each permanent card in your starting deck has mana value 2 or less. (If this card is your chosen companion, you may put it into your hand from outside the game for {3} as a sorcery.)
Lifelink
Once during each of your turns, you may cast a permanent spell with mana value 2 or less from your graveyard.

## Frostburn Weird
{U/R}{U/R} — Creature — Weird — 1/4 — common
{U/R}: This creature gets +1/-1 until end of turn.

## Avabruck Caretaker // Hollowhenge Huntmaster
{4}{G}{G} — Creature — Human Werewolf // Creature — Werewolf — 4/4 — mythic
Hexproof
At the beginning of combat on your turn, put two +1/+1 counters on another target creature you control.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Hexproof
Other permanents you control have hexproof.
At the beginning of combat on your turn, put two +1/+1 counters on each creature you control.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Wake of Vultures
{3}{B} — Creature — Bird — 3/1 — common
Flying
{1}{B}, Sacrifice a creature: Regenerate this creature.

## Flickering Ward
{W} — Enchantment — Aura — uncommon
Enchant creature
As this Aura enters, choose a color.
Enchanted creature has protection from the chosen color. This effect doesn't remove this Aura.
{W}: Return this Aura to its owner's hand.

## Archon of the Triumvirate
{5}{W}{U} — Creature — Archon — 4/5 — rare
Flying
Whenever this creature attacks, detain up to two target nonland permanents your opponents control. (Until your next turn, those permanents can't attack or block and their activated abilities can't be activated.)

## Balshan Beguiler
{2}{U} — Creature — Human Wizard — 1/1 — uncommon
Whenever this creature deals combat damage to a player, that player reveals the top two cards of their library. You choose one of those cards and put it into their graveyard.

## Mycoloth
{3}{G}{G} — Creature — Fungus — 4/4 — rare
Devour 2 (As this creature enters, you may sacrifice any number of creatures. It enters with twice that many +1/+1 counters on it.)
At the beginning of your upkeep, create a 1/1 green Saproling creature token for each +1/+1 counter on this creature.

## Bill the Pony
{3}{W} — Legendary Creature — Horse — 1/4 — uncommon
When Bill the Pony enters, create two Food tokens. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Sacrifice a Food: Until end of turn, target creature you control assigns combat damage equal to its toughness rather than its power.

## Spell Snip
{2}{U} — Instant — common
Counter target spell unless its controller pays {1}.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Avaricious Dragon
{2}{R}{R} — Creature — Dragon — 4/4 — mythic
Flying
At the beginning of your draw step, draw an additional card.
At the beginning of your end step, discard your hand.

## Freestrider Commando
{2}{G} — Creature — Centaur Mercenary — 3/3 — common
This creature enters with two +1/+1 counters on it if it wasn't cast or no mana was spent to cast it.
Plot {3}{G} (You may pay {3}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Drake Haven
{2}{U} — Enchantment — rare
Whenever you cycle or discard a card, you may pay {1}. If you do, create a 2/2 blue Drake creature token with flying.

## Ramroller
{3} — Artifact Creature — Juggernaut — 2/3 — uncommon
This creature attacks each combat if able.
This creature gets +2/+0 as long as you control another artifact.

## Exquisite Archangel
{5}{W}{W} — Creature — Angel — 5/5 — mythic
Flying
If you would lose the game, instead exile this creature and your life total becomes equal to your starting life total.

## Parting Gust
{W}{W} — Instant — uncommon
Gift a tapped Fish (You may promise an opponent a gift as you cast this spell. If you do, they create a tapped 1/1 blue Fish creature token before its other effects.)
Exile target nontoken creature. If the gift wasn't promised, return that card to the battlefield under its owner's control with a +1/+1 counter on it at the beginning of the next end step.

## Ore Gorger
{3}{R}{R} — Creature — Spirit — 3/1 — uncommon
Whenever you cast a Spirit or Arcane spell, you may destroy target nonbasic land.

## Cram Session
{1}{B/G} — Sorcery — common
You gain 4 life.
Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

## Suture Spirit
{1}{W} — Creature — Spirit — 1/1 — uncommon
Flying
{W/B}{W/B}{W/B}: Regenerate target creature.

## Ormos, Archive Keeper
{4}{U}{U} — Legendary Creature — Sphinx — 5/5 — rare
Flying
If you would draw a card while your library has no cards in it, instead put five +1/+1 counters on Ormos.
{1}{U}{U}, Discard three cards with different names: Draw five cards.

## Power of Persuasion
{2}{U} — Sorcery — uncommon
Choose target creature an opponent controls, then roll a d20.
1—9 | Return it to its owner's hand.
10—19 | Its owner puts it on their choice of the top or bottom of their library.
20 | Gain control of it until the end of your next turn.

## Jet's Brainwashing
{R} — Sorcery — uncommon
Kicker {3} (You may pay an additional {3} as you cast this spell.)
Target creature can't block this turn. If this spell was kicked, gain control of that creature until end of turn, untap it, and it gains haste until end of turn.
Create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Cosmic Spider-Man
{W}{U}{B}{R}{G} — Legendary Creature — Spider Human Hero — 5/5 — mythic
Flying, first strike, trample, lifelink, haste
At the beginning of combat on your turn, other Spiders you control gain flying, first strike, trample, lifelink, and haste until end of turn.

## Sandbenders' Storm
{3}{W} — Instant — common
Choose one —
• Destroy target creature with power 4 or greater.
• Earthbend 3. (Target land you control becomes a 0/0 creature with haste that's still a land. Put three +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

## Gods Willing
{W} — Instant — common
Target creature you control gains protection from the color of your choice until end of turn. (It can't be blocked, targeted, dealt damage, enchanted, or equipped by anything of that color.)
Scry 1.

## Dolmen Gate
{2} — Artifact — rare
Prevent all combat damage that would be dealt to attacking creatures you control.

## Archelos, Lagoon Mystic
{1}{B}{G}{U} — Legendary Creature — Turtle Shaman — 2/4 — rare
As long as Archelos is tapped, other permanents enter tapped.
As long as Archelos is untapped, other permanents enter untapped.

## Squadron Hawk
{1}{W} — Creature — Bird — 1/1 — common
Flying
When this creature enters, you may search your library for up to three cards named Squadron Hawk, reveal them, put them into your hand, then shuffle.

## Elvish Warmaster
{1}{G} — Creature — Elf Warrior — 2/2 — rare
Whenever one or more other Elves you control enter, create a 1/1 green Elf Warrior creature token. This ability triggers only once each turn.
{5}{G}{G}: Elves you control get +2/+2 and gain deathtouch until end of turn.

## Genesis Hydra
{X}{G}{G} — Creature — Plant Hydra — 0/0 — rare
When you cast this spell, reveal the top X cards of your library. You may put a nonland permanent card with mana value X or less from among them onto the battlefield. Then shuffle the rest into your library.
This creature enters with X +1/+1 counters on it.

## Temporal Extortion
{B}{B}{B}{B} — Sorcery — rare
When you cast this spell, any player may pay half their life, rounded up. If a player does, counter Temporal Extortion.
Take an extra turn after this one.

## Molten Sentry
{3}{R} — Creature — Elemental — */* — rare
As this creature enters, flip a coin. If the coin comes up heads, this creature enters as a 5/2 creature with haste. If it comes up tails, this creature enters as a 2/5 creature with defender.

## Ghoulcaller's Accomplice
{1}{B} — Creature — Human Rogue — 2/2 — common
{3}{B}, Exile this card from your graveyard: Create a 2/2 black Zombie creature token. Activate only as a sorcery.

## Adrestia
{3} — Legendary Artifact — Vehicle — 4/3 — uncommon
Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
Whenever Adrestia attacks, if an Assassin crewed it this turn, draw a card. Adrestia becomes an Assassin in addition to its other types until end of turn.
Crew 1

## Gale's Redirection
{3}{U}{U} — Instant — rare
Exile target spell, then roll a d20 and add that spell's mana value.
1—14 | You may cast the exiled card for as long as it remains exiled, and you may spend mana as though it were mana of any color to cast that spell.
15+ | You may cast the exiled card without paying its mana cost for as long as it remains exiled.

## Lost in Memories
{1}{R} — Enchantment — Aura — rare
Flash
Enchant creature you control
Enchanted creature gets +1/+1 and has "Whenever this creature deals combat damage to a player, target instant or sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost." (You may cast that card from your graveyard for its flashback cost. Then exile it.)

## Three Tree Mascot
{2} — Artifact Creature — Shapeshifter — 2/1 — common
Changeling (This card is every creature type.)
{1}: Add one mana of any color. Activate only once each turn.

## Grounded for Life
{4}{W} — Instant — common
This spell costs {3} less to cast if it targets a tapped creature.
Destroy target creature.

## Sleep of the Dead
{U} — Sorcery — common
Tap target creature. It doesn't untap during its controller's next untap step.
Escape—{2}{U}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

## Aggressive Biomancy
{X}{X}{G}{U} — Sorcery — rare
Create X tokens that are copies of target creature you control, except they have "When this token enters, it fights up to one target creature you don't control."

## Desolation Angel
{3}{B}{B} — Creature — Angel — 5/4 — rare
Kicker {W}{W} (You may pay an additional {W}{W} as you cast this spell.)
Flying
When this creature enters, destroy all lands you control. If it was kicked, destroy all lands instead.

## Defensive Stance
{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -1/+1.

## Herald of Ilharg
{2}{R}{G} — Creature — Boar Beast — 3/3 — rare
Trample
Whenever you cast a creature spell, put two +1/+1 counters on this creature. If that spell has mana value 5 or greater, this creature deals damage equal to the number of counters on it to each opponent.

## Altaïr Ibn-La'Ahad
{R}{W}{B} — Legendary Creature — Human Assassin — 3/3 — mythic
First strike
Whenever Altaïr attacks, exile up to one target Assassin creature card from your graveyard with a memory counter on it. Then for each creature card you own in exile with a memory counter on it, create a tapped and attacking token that's a copy of it. Exile those tokens at end of combat.

## Arashin Foremost
{1}{W}{W} — Creature — Human Warrior — 2/2 — rare
Double strike
Whenever this creature enters or attacks, another target Warrior creature you control gains double strike until end of turn.

## Goblin Banneret
{R} — Creature — Goblin Soldier — 1/1 — uncommon
Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
{1}{R}: This creature gets +2/+0 until end of turn.

## Lurking Chupacabra
{3}{B} — Creature — Beast Horror — 2/3 — uncommon
Whenever a creature you control explores, target creature an opponent controls gets -2/-2 until end of turn.

## Sear
{1}{R} — Instant — uncommon
Sear deals 4 damage to target creature or planeswalker.

## Chishiro, the Shattered Blade
{2}{R}{G} — Legendary Creature — Snake Samurai — 4/4 — mythic
Whenever an Aura or Equipment you control enters, create a 2/2 red Spirit creature token with menace.
At the beginning of your end step, put a +1/+1 counter on each modified creature you control. (Equipment, Auras you control, and counters are modifications.)

## Jiwari, the Earth Aflame
{3}{R}{R} — Legendary Creature — Spirit — 3/3 — rare
{X}{R}, {T}: Jiwari deals X damage to target creature without flying.
Channel — {X}{R}{R}{R}, Discard this card: It deals X damage to each creature without flying.

## Purify the Grave
{W} — Instant — uncommon
Exile target card from a graveyard.
Flashback {W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Research Assistant
{1}{U} — Creature — Human Wizard — 1/3 — common
{3}{U}, {T}: Draw a card, then discard a card.

## Invasion of Gobakhan // Lightshield Array
{1}{W} — Battle — Siege // Enchantment — rare
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, look at target opponent's hand. You may exile a nonland card from it. For as long as that card remains exiled, its owner may play it. A spell cast this way costs {2} more to cast. // At the beginning of your end step, put a +1/+1 counter on each creature that attacked this turn.
Sacrifice this enchantment: Creatures you control gain hexproof and indestructible until end of turn.

## Tidespout Tyrant
{5}{U}{U}{U} — Creature — Djinn — 5/5 — rare
Flying
Whenever you cast a spell, return target permanent to its owner's hand.

## Erratic Explosion
{2}{R} — Sorcery — common
Choose any target. Reveal cards from the top of your library until you reveal a nonland card. Erratic Explosion deals damage equal to that card's mana value to that permanent or player. Put the revealed cards on the bottom of your library in any order.

## Trip Noose
{2} — Artifact — uncommon
{2}, {T}: Tap target creature.

## Stroke of Genius
{X}{2}{U} — Instant — rare
Target player draws X cards.

## Holy Mantle
{2}{W}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2 and has protection from creatures.

## Savage Silhouette
{2}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2 and has "{1}{G}: Regenerate this creature."

## Roiling Vortex
{1}{R} — Enchantment — rare
At the beginning of each player's upkeep, this enchantment deals 1 damage to them.
Whenever a player casts a spell, if no mana was spent to cast that spell, this enchantment deals 5 damage to that player.
{R}: Your opponents can't gain life this turn.

## Rukarumel, Biologist
{W}{U}{B}{R}{G} — Legendary Creature — Human Wizard — 3/3 — mythic
As Rukarumel enters, choose a creature type.
Slivers you control and nontoken creatures you control are the chosen type in addition to their other creature types. The same is true for creature spells you control and creature cards you own that aren't on the battlefield.
{3}, {T}: Create a 1/1 colorless Sliver creature token.
