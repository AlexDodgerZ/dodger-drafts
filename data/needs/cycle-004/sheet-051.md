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

## Duct Crawler
{R} — Creature — Insect — 1/1 — common
{1}{R}: Target creature can't block this creature this turn.

## Otterball Antics
{1}{U} — Sorcery — uncommon
Create a 1/1 blue and red Otter creature token with prowess. If this spell was cast from anywhere other than your hand, put a +1/+1 counter on that creature. (Whenever you cast a noncreature spell, a creature with prowess gets +1/+1 until end of turn.)
Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Ocular Halo
{3}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature has "{T}: Draw a card."
{W}: Enchanted creature gains vigilance until end of turn.

## Hound Tamer // Untamed Pup
{2}{G} — Creature — Human Werewolf // Creature — Werewolf — 3/3 — uncommon
Trample
{3}{G}: Put a +1/+1 counter on target creature.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Trample
Other Wolves and Werewolves you control have trample.
{3}{G}: Put a +1/+1 counter on target creature.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## J. Jonah Jameson
{2}{R} — Legendary Creature — Human Citizen — 2/2 — rare
When J. Jonah Jameson enters, suspect up to one target creature. (A suspected creature has menace and can't block.)
Whenever a creature you control with menace attacks, create a Treasure token.

## Channeler Initiate
{1}{G} — Creature — Human Druid — 3/4 — rare
When this creature enters, put three -1/-1 counters on target creature you control.
{T}, Remove a -1/-1 counter from this creature: Add one mana of any color.

## Altar of the Goyf
{5} — Kindred Artifact — Lhurgoyf — uncommon
Whenever a creature you control attacks alone, it gets +X/+X until end of turn, where X is the number of card types among cards in all graveyards.
Lhurgoyf creatures you control have trample.

## Glorious Purpose
{1}{U} — Enchantment — Plan — rare
Whenever a creature you control connives, put a +1/+1 counter on that creature and a plan counter on this enchantment.
When the sixth plan counter is put on this enchantment, sacrifice it. If you do, exile the top four cards of your library. You may cast any number of spells from among them without paying their mana costs. Put the rest into your hand.

## Wall of Tombstones
{1}{B} — Creature — Wall — 0/1 — uncommon
Defender (This creature can't attack.)
At the beginning of your upkeep, this creature's base toughness becomes equal to 1 plus the number of creature cards in your graveyard. (This effect lasts indefinitely.)

## Fiery Justice
{R}{G}{W} — Sorcery — rare
Fiery Justice deals 5 damage divided as you choose among any number of targets. Target opponent gains 5 life.

## Fight to the Death
{R}{W} — Instant — rare
Destroy all blocking creatures and all blocked creatures.

## Deathbloom Ritualist
{3}{B}{G} — Creature — Elf Warlock — 3/5 — rare
{T}: Add X mana of any one color, where X is the number of creature cards in your graveyard.

## Bazaar Trademage
{2}{U} — Creature — Human Wizard — 3/4 — rare
Flying
When this creature enters, draw two cards, then discard three cards.

## Tel-Jilad Wolf
{2}{G} — Creature — Wolf — 2/2 — common
Whenever this creature becomes blocked by an artifact creature, this creature gets +3/+3 until end of turn.

## Greel, Mind Raker
{3}{B}{B} — Legendary Creature — Horror Spellshaper — 3/3 — rare
{X}{B}, {T}, Discard two cards: Target player discards X cards at random.

## Elrond, Moon-Reader
{2}{U} — Legendary Creature — Elf Noble — 3/3 — mythic
Whenever you activate an ability of a creature, draw a card. This ability triggers only once each turn.
{5}{U}{U}: Exile up to two other target nonland permanents you control. Return those cards to the battlefield under their owner's control at the beginning of the next end step.

## Whisper Squad
{B} — Creature — Human Soldier — 1/1 — common
{1}{B}: Search your library for a card named Whisper Squad, put it onto the battlefield tapped, then shuffle.

## Blaster, Combat DJ // Blaster, Morale Booster
{3}{R}{G} — Legendary Artifact Creature — Robot // Legendary Artifact — 3/3 — mythic
More Than Meets the Eye {1}{R}{G} (You may cast this card converted for {1}{R}{G}.)
Other nontoken artifact creatures and Vehicles you control have modular 1. (They enter with an additional +1/+1 counter on them. When they die, you may put their +1/+1 counters on target artifact creature.)
Whenever you put one or more +1/+1 counters on Blaster, convert it. // Modular 3
{X}, {T}: Move X +1/+1 counters from Blaster onto another target artifact. That artifact gains haste until end of turn. If Blaster has no +1/+1 counters on it, convert it. Activate only as a sorcery.

## Hearthborn Battler
{2}{R} — Creature — Lizard Warlock — 2/3 — rare
Haste
Whenever a player casts their second spell each turn, this creature deals 2 damage to target opponent.

## Savior of the Sleeping
{2}{W} — Creature — Human Knight — 2/3 — common
Vigilance
Whenever an enchantment you control is put into a graveyard from the battlefield, put a +1/+1 counter on this creature.

## Fleeting Distraction
{U} — Instant — common
Target creature gets -1/-0 until end of turn.
Draw a card.

## Hercules, Prince of Power
{2}{G} — Legendary Creature — Demigod Warrior Hero — 3/3 — uncommon
Power-up — {4}{G}: Put a +1/+1 counter on Hercules. He gains vigilance, indestructible, and haste until end of turn. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

## Gift of Compleation
{1}{B} — Enchantment — uncommon
When this enchantment enters, incubate 3. (Create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
Whenever a Phyrexian you control dies, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

## Zo-Zu the Punisher
{1}{R}{R} — Legendary Creature — Goblin Warrior — 2/2 — rare
Whenever a land enters, Zo-Zu deals 2 damage to that land's controller.

## Mouth // Feed
{2}{G} // {3}{G} — Sorcery // Sorcery — rare
Create a 3/3 green Hippo creature token. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Draw a card for each creature you control with power 3 or greater.

## Tidal Visionary
{U} — Creature — Merfolk Wizard — 1/1 — common
{T}: Target creature becomes the color of your choice until end of turn.

## Dwarven Weaponsmith
{1}{R} — Creature — Dwarf Artificer — 1/1 — uncommon
{T}, Sacrifice an artifact: Put a +1/+1 counter on target creature. Activate only during your upkeep.

## Road Rage
{R} — Instant — uncommon
Road Rage deals X damage to target creature or planeswalker, where X is 2 plus the number of Mounts and Vehicles you control.

## Lazav, Familiar Stranger
{1}{U}{B} — Legendary Creature — Shapeshifter — 1/4 — uncommon
Whenever you commit a crime, put a +1/+1 counter on Lazav. Then you may exile a card from a graveyard. If a creature card was exiled this way, you may have Lazav become a copy of that card until end of turn. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## Samut, the Tested
{2}{R}{G} — Legendary Planeswalker — Samut — mythic
+1: Up to one target creature gains double strike until end of turn.
−2: Samut deals 2 damage divided as you choose among one or two targets.
−7: Search your library for up to two creature and/or planeswalker cards, put them onto the battlefield, then shuffle.

## Caught Red-Handed
{4}{R} — Instant — uncommon
This spell can't be countered. (This includes by the ward ability.)
Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. Suspect it. (It has menace and can't block.)

## Greater Sandwurm
{5}{G}{G} — Creature — Wurm — 7/7 — common
This creature can't be blocked by creatures with power 2 or less.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Mine Raider
{2}{R} — Creature — Human Rogue — 3/2 — common
Trample
When this creature enters, if you control another outlaw, create a Treasure token. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws. A Treasure token is an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Glaze Fiend
{1}{B} — Artifact Creature — Illusion — 0/1 — common
Flying
Whenever another artifact you control enters, this creature gets +2/+2 until end of turn.

## Duelist's Heritage
{2}{W} — Enchantment — rare
Whenever one or more creatures attack, you may have target attacking creature gain double strike until end of turn.

## Goldvein Hydra
{X}{G} — Creature — Hydra — 0/0 — mythic
Vigilance, trample, haste
This creature enters with X +1/+1 counters on it.
When this creature dies, create a number of tapped Treasure tokens equal to its power.

## Shattered Crypt
{X}{B}{B} — Sorcery — common
Return X target creature cards from your graveyard to your hand. You lose X life.

## Seifer Almasy
{3}{R} — Legendary Creature — Human Knight — 3/4 — rare
Whenever a creature you control attacks alone, it gains double strike until end of turn.
Fire Cross — Whenever Seifer Almasy deals combat damage to a player, you may cast target instant or sorcery card with mana value 3 or less from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

## Daemogoth Woe-Eater
{1}{B}{B/G}{G} — Creature — Demon — 7/6 — uncommon
At the beginning of your upkeep, sacrifice a creature.
When you sacrifice this creature, each opponent discards a card, you draw a card, and you gain 2 life.

## Strength of the Coalition
{G} — Instant — uncommon
Kicker {2}{W} (You may pay an additional {2}{W} as you cast this spell.)
Target creature you control gets +2/+2 until end of turn. If this spell was kicked, put a +1/+1 counter on each creature you control.

## Gustcloak Savior
{4}{W} — Creature — Bird Soldier — 3/4 — rare
Flying
Whenever a creature you control becomes blocked, you may untap that creature and remove it from combat.

## Stone-Seeder Hierophant
{2}{G}{G} — Creature — Human Druid — 1/1 — common
Landfall — Whenever a land you control enters, untap this creature.
{T}: Untap target land.

## Metalhead
{4}{U} — Legendary Artifact Creature — Robot Turtle — 4/4 — uncommon
When Metalhead enters, return up to one other target artifact or creature to its owner's hand.
{R}, Sacrifice another artifact: Put a +1/+1 counter on Metalhead. He gains menace and haste until end of turn.

## Iron Verdict
{2}{W} — Instant — common
Iron Verdict deals 5 damage to target tapped creature.
Foretell {W} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Shimmering Mirage
{1}{U} — Instant — common
Target land becomes the basic land type of your choice until end of turn.
Draw a card.

## Ghoulish Procession
{1}{B} — Enchantment — uncommon
Whenever one or more nontoken creatures die, create a 2/2 black Zombie creature token with decayed. This ability triggers only once each turn. (A creature with decayed can't block. When it attacks, sacrifice it at end of combat.)

## Monstrous Vortex
{3}{G} — Enchantment — uncommon
Whenever you cast a creature spell with power 5 or greater, discover X, where X is that spell's mana value. (Exile cards from the top of your library until you exile a nonland card with that mana value or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Feed the Pack
{5}{G} — Enchantment — rare
At the beginning of your end step, you may sacrifice a nontoken creature. If you do, create X 2/2 green Wolf creature tokens, where X is the sacrificed creature's toughness.

## Rise from the Tides
{5}{U} — Sorcery — uncommon
Create a tapped 2/2 black Zombie creature token for each instant and sorcery card in your graveyard.

## Bound by Moonsilver
{2}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack, block, or transform.
Sacrifice another permanent: Attach this Aura to target creature. Activate only as a sorcery and only once each turn.

## Commandeer
{5}{U}{U} — Instant — rare
You may exile two blue cards from your hand rather than pay this spell's mana cost.
Gain control of target noncreature spell. You may choose new targets for it. (If that spell is an artifact, enchantment, or planeswalker, the permanent enters under your control.)

## Eagle of Deliverance
{4}{W}{W} — Creature — Bird Soldier — 5/5 — rare
Flying
When this creature enters, put an indestructible counter on another target creature you control. Draw a card if that creature's power is 2 or less.

## Dispel
{U} — Instant — common
Counter target instant spell.

## Shrieking Mogg
{1}{R} — Creature — Goblin — 1/1 — rare
Haste
When this creature enters, tap all other creatures.

## Balustrade Spy
{3}{B} — Creature — Vampire Rogue — 2/3 — common
Flying
When this creature enters, target player reveals cards from the top of their library until they reveal a land card, then puts those cards into their graveyard.

## Eruth, Tormented Prophet
{1}{U}{R} — Legendary Creature — Human Wizard — 2/4 — rare
If you would draw a card, exile the top two cards of your library instead. You may play those cards this turn.

## Retreat to Hagra
{2}{B} — Enchantment — uncommon
Landfall — Whenever a land you control enters, choose one —
• Target creature gets +1/+0 and gains deathtouch until end of turn.
• Each opponent loses 1 life and you gain 1 life.

## Selfless Safewright
{3}{G}{G} — Creature — Elf Warrior — 4/2 — rare
Flash
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
When this creature enters, choose a creature type. Other permanents you control of that type gain hexproof and indestructible until end of turn.

## Keral Keep Disciples
{2}{R}{R} — Creature — Human Monk — 4/3 — uncommon
Whenever you activate a loyalty ability of a Chandra planeswalker, this creature deals 1 damage to each opponent.

## Rok-Tahk, Budding Scientist
{4}{G}{G} — Legendary Creature — Brikar Scientist — 5/5 — mythic
Creatures you control have "{T}: Add {G}{G}."
When Rok-Tahk enters, create Murf, a legendary 0/1 green Ooze Slug creature token with indestructible.

## Fatestitcher
{3}{U} — Creature — Zombie Wizard — 1/2 — uncommon
{T}: You may tap or untap another target permanent.
Unearth {U} ({U}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## The Torment of Gollum
{3}{B} — Sorcery — common
Target opponent reveals their hand. You choose a nonland card from it. That player discards that card.
Amass Orcs 2. (Put two +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

## Cruel Sadist
{B} — Creature — Human Assassin — 1/1 — rare
{B}, {T}, Pay 1 life: Put a +1/+1 counter on this creature.
{2}{B}, {T}, Remove X +1/+1 counters from this creature: It deals X damage to target creature.

## Kranioceros
{4}{R} — Creature — Beast — 5/2 — common
{1}{W}: This creature gets +0/+3 until end of turn.

## Crazed Armodon
{2}{G}{G} — Creature — Elephant — 3/3 — rare
{G}: This creature gets +3/+0 and gains trample until end of turn. Destroy this creature at the beginning of the next end step. Activate only once each turn.

## Arachnus Web
{2}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block, and its activated abilities can't be activated.
At the beginning of the end step, if enchanted creature's power is 4 or greater, destroy this Aura.

## Amoeboid Changeling
{1}{U} — Creature — Shapeshifter — 1/1 — common
Changeling (This card is every creature type.)
{T}: Target creature gains all creature types until end of turn.
{T}: Target creature loses all creature types until end of turn.

## The Bloodsky Massacre
{1}{B}{R} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Create a 2/3 red Demon Berserker creature token with menace.
II — Whenever a Berserker attacks this turn, you draw a card and you lose 1 life.
III — Add {R} for each Berserker you control. Until end of turn, you don't lose this mana as steps and phases end.

## Bucknard's Everfull Purse
{2} — Artifact — uncommon
{1}, {T}: Roll a d4 and create a number of Treasure tokens equal to the result. The player to your right gains control of this artifact.

## Godhunter Octopus
{5}{U} — Creature — Octopus — 5/5 — common
This creature can't attack unless defending player controls an enchantment or an enchanted permanent.

## Graduation Day
{W} — Enchantment — uncommon
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, put a +1/+1 counter on target creature you control.

## Satyr Wayfinder
{1}{G} — Creature — Satyr — 1/1 — common
When this creature enters, reveal the top four cards of your library. You may put a land card from among them into your hand. Put the rest into your graveyard.

## Fire Urchin
{1}{R} — Creature — Elemental — 1/3 — common
Trample
Whenever you cast an instant or sorcery spell, this creature gets +1/+0 until end of turn.

## Give // Take
{2}{G} // {2}{U} — Sorcery // Sorcery — uncommon
Put three +1/+1 counters on target creature.
Fuse (You may cast one or both halves of this card from your hand.) // Remove all +1/+1 counters from target creature you control. Draw that many cards.
Fuse (You may cast one or both halves of this card from your hand.)

## Wormhole Warp
{2}{R} — Instant — rare
Exile target creature an opponent controls. That player reveals cards from their sideboard at random until they reveal a nonland card. They may cast that card without paying its mana cost.

## Yorion, Sky Nomad
{3}{W/U}{W/U} — Legendary Creature — Bird Serpent — 4/5 — rare
Companion — Your starting deck contains at least twenty cards more than the minimum deck size. (If this card is your chosen companion, you may put it into your hand from outside the game for {3} as a sorcery.)
Flying
When Yorion enters, exile any number of other nonland permanents you own and control. Return those cards to the battlefield at the beginning of the next end step.

## Woodvine Elemental
{4}{G}{W} — Creature — Elemental — 4/4 — uncommon
Trample
Parley — Whenever this creature attacks, each player reveals the top card of their library. For each nonland card revealed this way, attacking creatures you control get +1/+1 until end of turn. Then each player draws a card.

## Agent of Treachery
{5}{U}{U} — Creature — Human Rogue — 2/3 — rare
When this creature enters, gain control of target permanent.
At the beginning of your end step, if you control three or more permanents you don't own, draw three cards.

## Moon-Circuit Hacker
{1}{U} — Enchantment Creature — Human Ninja — 2/1 — common
Ninjutsu {U} ({U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card unless this creature entered this turn.

## Unexplained Vision
{4}{U} — Sorcery — common
Draw three cards.
Adamant — If at least three blue mana was spent to cast this spell, scry 3.

## Necrotic Fumes
{1}{B}{B} — Sorcery — Lesson — uncommon
As an additional cost to cast this spell, exile a creature you control.
Exile target creature or planeswalker.

## Snarling Undorak
{2}{G}{G} — Creature — Beast — 3/3 — common
{2}{G}: Target Beast creature gets +1/+1 until end of turn.
Morph {1}{G}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## On Thin Ice
{W} — Snow Enchantment — Aura — rare
Enchant snow land you control
When this Aura enters, exile target creature an opponent controls until this Aura leaves the battlefield.

## Bant Charm
{G}{W}{U} — Instant — uncommon
Choose one —
• Destroy target artifact.
• Put target creature on the bottom of its owner's library.
• Counter target instant spell.

## Stern Constable
{W} — Creature — Human Soldier — 1/1 — common
{T}, Discard a card: Tap target creature.

## Daggerclaw Imp
{2}{B} — Creature — Imp — 3/1 — uncommon
Flying
This creature can't block.

## Runner's Bane
{1}{U} — Enchantment — Aura — common
Enchant creature with power 3 or less
When this Aura enters, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.

## Guiding Bolt
{2}{W} — Instant — common
Destroy target creature with power 4 or greater.
Scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Last Thoughts
{3}{U} — Sorcery — common
Draw a card.
Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

## Vedalken Plotter
{2}{U} — Creature — Vedalken Wizard — 1/1 — uncommon
When this creature enters, exchange control of target land you control and target land an opponent controls.

## Wavebreak Hippocamp
{2}{U} — Enchantment Creature — Horse Fish — 2/2 — rare
Whenever you cast your first spell during each opponent's turn, draw a card.

## Hooded Horror
{4}{B} — Creature — Horror — 4/4 — uncommon
This creature can't be blocked as long as defending player controls the most creatures or is tied for the most.

## Greener Pastures
{2}{G} — Enchantment — rare
At the beginning of each player's upkeep, if that player controls more lands than each other player, the player creates a 1/1 green Saproling creature token.

## Skyway Robber
{3}{U} — Creature — Bird Rogue — 3/3 — rare
Flying
Escape—{3}{U}, Exile five other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
This creature escapes with "Whenever this creature deals combat damage to a player, you may cast an artifact, instant, or sorcery spell from among cards exiled with this creature without paying its mana cost."

## Vampiric Embrace
{2}{B}{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2 and has flying.
Whenever a creature dealt damage by enchanted creature this turn dies, put a +1/+1 counter on that creature.

## Qilin's Blessing
{W} — Instant — common
Target creature gets +2/+2 until end of turn.

## Colorstorm Stallion
{1}{U}{R} — Creature — Elemental Horse — 3/3 — rare
Ward {1}, haste
Opus — Whenever you cast an instant or sorcery spell, this creature gets +1/+1 until end of turn. If five or more mana was spent to cast that spell, create a token that's a copy of this creature.

## Glissa, the Traitor
{B}{G}{G} — Legendary Creature — Phyrexian Zombie Elf — 3/3 — mythic
First strike, deathtouch
Whenever a creature an opponent controls dies, you may return target artifact card from your graveyard to your hand.

## Living Destiny
{3}{G} — Instant — common
As an additional cost to cast this spell, reveal a creature card from your hand.
You gain life equal to the revealed card's mana value.

## Recumbent Bliss
{2}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block.
At the beginning of your upkeep, you may gain 1 life.

## Zurgo's Vanguard
{2}{R} — Creature — Dog Soldier — */3 — uncommon
Mobilize 1 (Whenever this creature attacks, create a tapped and attacking 1/1 red Warrior creature token. Sacrifice it at the beginning of the next end step.)
Zurgo's Vanguard's power is equal to the number of creatures you control.

## Battle at the Bridge
{X}{B} — Sorcery — rare
Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
Target creature gets -X/-X until end of turn. You gain X life.

## Pet Sehlat
{2}{W} — Creature — Bear — 4/3 — common
This creature can't attack alone.

## Breaching Hippocamp
{3}{U} — Creature — Horse Fish — 3/2 — common
Flash (You may cast this spell any time you could cast an instant.)
When this creature enters, untap another target creature you control.

## Spatial Contortion
{1}{C} — Instant — uncommon
({C} represents colorless mana.)
Target creature gets +3/-3 until end of turn.

## Michelangelo, Game Master
{2}{G} — Legendary Creature — Mutant Ninja Turtle — 3/3 — common
Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, put a +1/+1 counter on Michelangelo.

## Swift Demise
{2}{B} — Instant — rare
Swift Demise deals 1 damage to target creature. Then destroy each creature you don't control that was dealt damage this turn.

## Goblin Clearcutter
{3}{R} — Creature — Goblin — 3/3 — uncommon
{T}, Sacrifice a Forest: Add three mana in any combination of {R} and/or {G}.

## Fulminous Forte
{2}{R} — Instant — uncommon
Choose one —
• Fulminous Forte deals 1 damage to each creature and planeswalker your opponents control.
• Fulminous Forte deals 5 damage to target creature or planeswalker.

## Diplomatic Immunity
{1}{U} — Enchantment — Aura — common
Enchant creature
Shroud (A permanent with shroud can't be the target of spells or abilities.)
Enchanted creature has shroud.

## Aang and Katara
{3}{G}{W}{U} — Legendary Creature — Human Avatar Ally — 5/5 — rare
Whenever Aang and Katara enter or attack, create X 1/1 white Ally creature tokens, where X is the number of tapped artifacts and/or creatures you control.

## Emperor's Vanguard
{3}{G} — Creature — Human Scout — 4/3 — rare
Whenever this creature deals combat damage to a player, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Serpent Assassin
{3}{B}{B} — Creature — Snake Assassin — 2/2 — uncommon
When this creature enters, you may destroy target nonblack creature.

## Pretending Poxbearers
{1}{W/B} — Creature — Human Citizen Ally — 2/1 — common
When this creature dies, create a 1/1 white Ally creature token.

## Dauntless Survivor
{1}{G} — Creature — Human Warrior — 1/1 — common
When this creature enters, put a +1/+1 counter on target creature.

## Waste Away
{4}{B} — Instant — common
As an additional cost to cast this spell, discard a card.
Target creature gets -5/-5 until end of turn.

## Antagonism
{3}{R} — Enchantment — rare
At the beginning of each player's end step, this enchantment deals 2 damage to that player unless one of their opponents was dealt damage this turn.

## Distended Mindbender
{8} — Creature — Eldrazi Insect — 5/5 — rare
Emerge {5}{B}{B} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When you cast this spell, target opponent reveals their hand. You choose from it a nonland card with mana value 3 or less and a card with mana value 4 or greater. That player discards those cards.

## Merry Bards
{2}{R} — Creature — Human Bard — 3/2 — common
When this creature enters, you may pay {1}. When you do, create a Young Hero Role token attached to target creature you control. (If you control another Role on it, put that one into the graveyard. Enchanted creature has "Whenever this creature attacks, if its toughness is 3 or less, put a +1/+1 counter on it.")

## Soulreaper of Mogis
{2}{B} — Enchantment Creature — Minotaur Shaman — 2/3 — common
{2}{B}, Sacrifice a creature: Draw a card.

## Maw of Kozilek
{3}{R} — Creature — Eldrazi Drone — 2/5 — common
Devoid (This card has no color.)
{C}: This creature gets +2/-2 until end of turn. ({C} represents colorless mana.)

## Huatli, Dinosaur Knight
{4}{R}{W} — Legendary Planeswalker — Huatli — mythic
+2: Put two +1/+1 counters on up to one target Dinosaur you control.
−3: Target Dinosaur you control deals damage equal to its power to target creature you don't control.
−7: Dinosaurs you control get +4/+4 until end of turn.

## East Wind Avatar
{3}{W} — Creature — Bird Spirit Avatar — 2/4 — common
Flying, vigilance
Alliance — Whenever another creature you control enters, this creature gets +1/+0 until end of turn.

## Aggressive Instinct
{1}{G} — Sorcery — common
Target creature you control deals damage equal to its power to target creature you don't control.

## Wizened Cenn
{W}{W} — Creature — Kithkin Cleric — 2/2 — uncommon
Other Kithkin creatures you control get +1/+1.

## General's Enforcer
{W}{B} — Creature — Human Soldier — 2/3 — uncommon
Legendary Humans you control have indestructible.
{2}{W}{B}: Exile target card from a graveyard. If it was a creature card, create a 1/1 white Human Soldier creature token.

## Krark-Clan Ogre
{3}{R}{R} — Creature — Ogre — 3/3 — common
{R}, Sacrifice an artifact: Target creature can't block this turn.

## The Long Reach of Night // Animus of Night's Reach
{3}{B} — Enchantment — Saga // Enchantment Creature — Spirit — uncommon
(As this Saga enters and after your draw step, add a lore counter.)
I, II — Each opponent sacrifices a creature of their choice unless they discard a card.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Menace (This creature can't be blocked except by two or more creatures.)
Whenever this creature attacks, it gets +X/+0 until end of turn, where X is the number of creature cards in defending player's graveyard.

## Seal of Doom
{2}{B} — Enchantment — uncommon
Sacrifice this enchantment: Destroy target nonblack creature. It can't be regenerated.

## Goblin Furrier
{1}{R} — Creature — Goblin Warrior — 2/2 — common
Prevent all damage that this creature would deal to snow creatures.

## Let the Galaxy Burn
{X}{5}{R} — Sorcery — rare
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
Let the Galaxy Burn deals X plus 2 damage to each creature that didn't enter this turn.

## Martial Coup
{X}{W}{W} — Sorcery — rare
Create X 1/1 white Soldier creature tokens. If X is 5 or more, destroy all other creatures.

## Assassinate
{2}{B} — Sorcery — common
Destroy target tapped creature.

## Treasured Find
{B}{G} — Sorcery — uncommon
Return target card from your graveyard to your hand. Exile Treasured Find.

## Mole Module
{5} — Artifact — Vehicle — 6/6 — rare
Menace
Whenever this Vehicle deals combat damage to a player, mill four cards. You may put a permanent card from among them onto the battlefield.
Crew 2

## Commissar Severina Raine
{1}{W}{B} — Legendary Creature — Human Soldier — 2/2 — rare
Leading from the Front — Whenever Commissar Severina Raine attacks, each opponent loses X life, where X is the number of other attacking creatures.
Summary Execution — {2}, Sacrifice another creature: You gain 2 life and draw a card.

## Visions of Villainy
{2}{B} — Instant — common
This spell costs {1} less to cast if you control a Villain.
You draw two cards and lose 2 life.

## Natural Obsolescence
{1}{G} — Instant — common
Put target artifact on the bottom of its owner's library.

## Thraben Watcher
{2}{W}{W} — Creature — Angel — 2/2 — uncommon
Flying, vigilance
Other nontoken creatures you control get +1/+1 and have vigilance.

## Torrent of Stone
{3}{R} — Instant — Arcane — common
Torrent of Stone deals 4 damage to target creature.
Splice onto Arcane—Sacrifice two Mountains. (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Myr Mindservant
{1} — Artifact Creature — Myr — 1/1 — uncommon
{2}, {T}: Shuffle your library.

## Gixian Puppeteer
{3}{B} — Creature — Phyrexian Warlock — 4/3 — rare
Whenever you draw your second card each turn, each opponent loses 2 life and you gain 2 life.
When this creature dies, return another target creature card with mana value 3 or less from your graveyard to the battlefield.

## Reptilian Reflection
{2}{R} — Enchantment — uncommon
Whenever you cycle a card, you may have this enchantment become a 5/4 Dinosaur creature with trample and haste in addition to its other types until end of turn.

## Ashen Powder
{2}{B}{B} — Sorcery — rare
Put target creature card from an opponent's graveyard onto the battlefield under your control.

## Bloodthorn Flail
{B} — Artifact — Equipment — uncommon
Equipped creature gets +2/+1.
Equip—Pay {3} or discard a card.

## Elven Riders
{3}{G}{G} — Creature — Elf — 3/3 — uncommon
This creature can't be blocked except by Walls and/or creatures with flying.

## Mindshrieker
{1}{U} — Creature — Spirit Bird — 1/1 — rare
Flying
{2}: Target player mills a card. This creature gets +X/+X until end of turn, where X is the milled card's mana value.

## Siege Smash
{1}{R} — Instant — common
Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
Choose one —
• Destroy target artifact.
• Target creature gets +3/+2 and gains trample until end of turn.

## Hired Hexblade
{1}{B} — Creature — Elf Warlock — 2/2 — common
When this creature enters, if mana from a Treasure was spent to cast it, you draw a card and you lose 1 life.

## Skulking Fugitive
{2}{B} — Creature — Horror Mercenary — 3/4 — common
When this creature becomes the target of a spell or ability, sacrifice it.

## Lore Broker
{1}{U} — Creature — Human Rogue — 1/2 — uncommon
{T}: Each player draws a card, then discards a card.

## Natural Selection
{G} — Instant — rare
Look at the top three cards of target player's library, then put them back in any order. You may have that player shuffle.

## Allied Reinforcements
{3}{W} — Sorcery — uncommon
Create two 2/2 white Knight Ally creature tokens.

## Cease-Fire
{2}{W} — Instant — common
Target player can't cast creature spells this turn.
Draw a card.

## Elena, Turk Recruit
{2}{W} — Legendary Creature — Human Assassin — 1/4 — rare
When Elena enters, return target non-Assassin historic card from your graveyard to your hand. (Artifacts, legendaries, and Sagas are historic.)
Whenever you cast a historic spell, put a +1/+1 counter on Elena.

## Winter Soldier, Reborn Avenger
{4}{W} — Legendary Creature — Human Soldier Hero — 3/5 — rare
Whenever Winter Soldier attacks, return target creature card with mana value less than or equal to Winter Soldier's power from your graveyard to the battlefield. If a Hero enters this way, it enters with an additional +1/+1 counter on it.

## Delta Bloodflies
{1}{B} — Creature — Insect — 1/2 — common
Flying
Whenever this creature attacks, if you control a creature with a counter on it, each opponent loses 1 life.

## Machinist's Arsenal
{4}{W} — Artifact — Equipment — rare
Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
Equipped creature gets +2/+2 for each artifact you control and is an Artificer in addition to its other types.
Machina — Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

## Legion Extruder
{1}{R} — Artifact — mythic
When this artifact enters, it deals 2 damage to any target.
{2}, {T}, Sacrifice another artifact: Create a 3/3 colorless Golem artifact creature token.

## Fracturing Gust
{2}{G/W}{G/W}{G/W} — Instant — rare
Destroy all artifacts and enchantments. You gain 2 life for each permanent destroyed this way.

## Blade Splicer
{2}{W} — Creature — Phyrexian Human Artificer — 1/1 — rare
When this creature enters, create a 3/3 colorless Phyrexian Golem artifact creature token.
Golems you control have first strike.

## Urborg Repossession
{B} — Sorcery — common
Kicker {1}{G} (You may pay an additional {1}{G} as you cast this spell.)
Return target creature card from your graveyard to your hand. You gain 2 life. If this spell was kicked, return another target permanent card from your graveyard to your hand.

## Awakening
{2}{G}{G} — Enchantment — rare
At the beginning of each upkeep, untap all creatures and lands.

## Predation Steward
{1}{G} — Creature — Phyrexian Elf Warrior — 2/2 — common
This creature enters with two oil counters on it.
{2}{G}, {T}, Remove an oil counter from this creature: Target creature gets +2/+2 until end of turn. Activate only as a sorcery.

## Jagged Lightning
{3}{R}{R} — Sorcery — uncommon
Jagged Lightning deals 3 damage to each of two target creatures.

## Fervent Champion
{R} — Creature — Human Knight — 1/1 — rare
First strike, haste
Whenever this creature attacks, another target attacking Knight you control gets +1/+0 until end of turn.
Equip abilities you activate that target this creature cost {3} less to activate.

## Into the Night
{3}{R} — Sorcery — uncommon
It becomes night. Discard any number of cards, then draw that many cards plus one.

## Rocco, Cabaretti Caterer
{X}{R}{G}{W} — Legendary Creature — Elf Druid — 3/1 — uncommon
When Rocco enters, if you cast it, you may search your library for a creature card with mana value X or less, put it onto the battlefield, then shuffle.

## Bone Mask
{4} — Artifact — rare
{2}, {T}: The next time a source of your choice would deal damage to you this turn, prevent that damage. Exile cards from the top of your library equal to the damage prevented this way.

## Faerie Guidemother // Gift of the Fae
{W} // {1}{W} — Creature — Faerie // Sorcery — Adventure — 1/1 — common
Flying // Target creature gets +2/+1 and gains flying until end of turn. (Then exile this card. You may cast the creature later from exile.)

## Marwyn, the Preserver
{1}{G} — Legendary Creature — Elf Druid — 3/2 — uncommon
Lands you control have hexproof. (They can't be the targets of spells or abilities your opponents control.)
{2}: Return target land card from your graveyard to your hand.

## Predatory Rampage
{3}{G}{G} — Sorcery — uncommon
Creatures you control get +3/+3 until end of turn. Each creature your opponents control blocks this turn if able.

## Renewed Solidarity
{2}{W} — Enchantment — rare
As this enchantment enters, choose a creature type.
Creatures you control of the chosen type get +1/+0.
At the beginning of your end step, for each token you control of the chosen type that entered this turn, create a token that's a copy of it.

## Visage of Bolas
{4} — Artifact — rare
When this artifact enters, you may search your library and/or graveyard for a card named Nicol Bolas, the Deceiver, reveal it, and put it into your hand. If you search your library this way, shuffle.
{T}: Add {U}, {B}, or {R}.

## Sink into Takenuma
{3}{B} — Sorcery — Arcane — common
Sweep — Return any number of Swamps you control to their owner's hand. Target player discards a card for each Swamp returned this way.

## Enclave Elite
{2}{U} — Creature — Merfolk Soldier — 2/2 — common
Multikicker {1}{U} (You may pay an additional {1}{U} any number of times as you cast this spell.)
Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
This creature enters with a +1/+1 counter on it for each time it was kicked.

## Overflowing Insight
{4}{U}{U}{U} — Sorcery — mythic
Target player draws seven cards.

## Coral Colony
{1}{U} — Creature — Wall — 1/4 — uncommon
Defender
{1}{U}, {T}: Target player mills X cards, where X is the number of creatures you control with defender. (To mill a card, a player puts the top card of their library into their graveyard.)

## Yotian Tactician
{2}{W}{U} — Creature — Human Soldier — 3/4 — uncommon
Other Soldiers you control get +1/+1.

## Putrefy
{1}{B}{G} — Instant — uncommon
Destroy target artifact or creature. It can't be regenerated.

## Blazing Shoal
{X}{R}{R} — Instant — Arcane — rare
You may exile a red card with mana value X from your hand rather than pay this spell's mana cost.
Target creature gets +X/+0 until end of turn.

## Brass Squire
{3} — Artifact Creature — Myr — 1/3 — uncommon
{T}: Attach target Equipment you control to target creature you control.

## Countervailing Winds
{2}{U} — Instant — common
Counter target spell unless its controller pays {1} for each card in your graveyard.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Veteran Cathar
{1}{G} — Creature — Human Soldier — 2/2 — uncommon
{3}{W}: Target Human gains double strike until end of turn.

## Twisted Image
{U} — Instant — uncommon
Switch target creature's power and toughness until end of turn.
Draw a card.

## Fatal Push
{B} — Instant — uncommon
Destroy target creature if it has mana value 2 or less.
Revolt — Destroy that creature if it has mana value 4 or less instead if a permanent left the battlefield under your control this turn.

## Shipwreck Moray
{3}{U} — Creature — Fish — 0/5 — common
When this creature enters, you get {E}{E}{E}{E} (four energy counters).
Pay {E}: This creature gets +2/-2 until end of turn.

## The Duras Sisters
{B/R}{B/R} — Legendary Creature — Klingon Warrior — 3/2 — uncommon
When The Duras Sisters die, create a 2/1 red Klingon Warrior creature token with haste.

## Attercop
{1}{G} — Creature — Spider — 2/1 — common
Reach, deathtouch
Landfall — Whenever a land you control enters, this creature gets +1/+1 until end of turn.

## Silent Clearing
(no cost) — Land — rare
{T}, Pay 1 life: Add {W} or {B}.
{1}, {T}, Sacrifice this land: Draw a card.

## Gustcloak Sentinel
{2}{W}{W} — Creature — Human Soldier — 3/3 — uncommon
Whenever this creature becomes blocked, you may untap it and remove it from combat.

## Reflex Sliver
{3}{G} — Creature — Sliver — 2/2 — common
All Sliver creatures have haste.

## Teething Wurmlet
{G} — Creature — Wurm — 1/1 — rare
This creature has deathtouch as long as you control three or more artifacts.
Whenever an artifact you control enters, you gain 1 life. If this is the first time this ability has resolved this turn, put a +1/+1 counter on this creature.

## Barbed Bloodletter
{1}{B} — Artifact — Equipment — common
Flash
When this Equipment enters, attach it to target creature you control. That creature gains wither until end of turn. (It deals damage to creatures in the form of -1/-1 counters.)
Equipped creature gets +1/+2.
Equip {2}

## Goblin Arsonist
{R} — Creature — Goblin Shaman — 1/1 — common
When this creature dies, you may have it deal 1 damage to any target.

## Lithobraking
{2}{R} — Instant — uncommon
Create a Lander token. Then you may sacrifice an artifact. When you do, Lithobraking deals 2 damage to each creature. (A Lander token is an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")

## Convalescent Care
{1}{W}{W} — Enchantment — rare
At the beginning of your upkeep, if you have 5 or less life, you gain 3 life and draw a card.

## True Identity
{1}{W} — Enchantment — rare
Whenever this enchantment or another permanent you control is turned face up, scry 1, then draw a card. This ability triggers only once each turn.
Disguise {W} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

## Cursed Monstrosity
{4}{B} — Creature — Horror — 4/3 — rare
Flying
Whenever this creature becomes the target of a spell or ability, sacrifice it unless you discard a land card.

## Ankle Shanker
{2}{R}{W}{B} — Creature — Goblin Berserker — 2/2 — rare
Haste
Whenever this creature attacks, creatures you control gain first strike and deathtouch until end of turn.

## Alchemist's Retrieval
{U} — Instant — common
Cleave {1}{U} (You may cast this spell for its cleave cost. If you do, remove the words in square brackets.)
Return target nonland permanent [you control] to its owner's hand.

## Viashino Sandsprinter
{1}{R}{R} — Creature — Lizard Warrior — 4/1 — common
Trample, haste
At the beginning of the end step, return this creature to its owner's hand. (Return it only if it's on the battlefield.)
Cycling {R} ({R}, Discard this card: Draw a card.)

## Psychic Symbiont
{4}{U}{B} — Creature — Nightmare Horror — 3/3 — uncommon
Flying
When this creature enters, target opponent discards a card and you draw a card.

## Spawning Bed
(no cost) — Land — uncommon
{T}: Add {C}.
{6}, {T}, Sacrifice this land: Create three 1/1 colorless Eldrazi Scion creature tokens. They have "Sacrifice this token: Add {C}."

## Global Ruin
{4}{W} — Sorcery — rare
Each player chooses from the lands they control a land of each basic land type, then sacrifices the rest.

## Silent Hallcreeper
{1}{U} — Enchantment Creature — Horror — 1/1 — rare
This creature can't be blocked.
Whenever this creature deals combat damage to a player, choose one that hasn't been chosen —
• Put two +1/+1 counters on this creature.
• Draw a card.
• This creature becomes a copy of another target creature you control.

## Gempalm Sorcerer
{2}{U} — Creature — Human Wizard Sorcerer — 2/2 — uncommon
Cycling {2}{U} ({2}{U}, Discard this card: Draw a card.)
When you cycle this card, Wizard creatures gain flying until end of turn.

## Regenerate
{1}{G} — Instant — common
Regenerate target creature. (The next time that creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Hushbringer
{1}{W} — Creature — Faerie — 1/2 — rare
Flying, lifelink
Creatures entering or dying don't cause abilities to trigger.

## Skizzik Surger
{4}{R}{R} — Creature — Elemental — 6/4 — uncommon
Haste
Echo—Sacrifice two lands. (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)

## Crawling Infestation
{2}{G} — Enchantment — common
At the beginning of your upkeep, you may mill two cards. (You may put the top two cards of your library into your graveyard.)
Whenever one or more creature cards are put into your graveyard from anywhere during your turn, create a 1/1 green Insect creature token. This ability triggers only once each turn.

## K't'inga-Class Battle Cruiser
{3} — Artifact — Spacecraft — 5/5 — rare
Whenever this Spacecraft enters or attacks, one or two target Klingons and/or Warriors you control gain flying until end of turn.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 4+.)
4+ | Flying

## Ochran Assassin
{1}{B}{G} — Creature — Elf Assassin — 1/1 — uncommon
Deathtouch
All creatures able to block this creature do so.

## Gau, Feral Youth
{1}{R} — Legendary Creature — Human Berserker — 2/2 — rare
Rage — Whenever Gau attacks, put a +1/+1 counter on it.
At the beginning of each end step, if a card left your graveyard this turn, Gau deals damage equal to its power to each opponent.

## Unstoppable Ogre
{2}{R} — Artifact Creature — Ogre Warrior — 4/1 — common
When this creature enters, target creature can't block this turn.

## Morlun, Devourer of Spiders
{X}{B}{B} — Legendary Creature — Vampire Villain — 2/1 — rare
Lifelink
Morlun enters with X +1/+1 counters on him.
When Morlun enters, he deals X damage to target opponent.

## Druid's Call
{1}{G} — Enchantment — Aura — uncommon
Enchant creature
Whenever enchanted creature is dealt damage, its controller creates that many 1/1 green Squirrel creature tokens.

## Natural Order
{2}{G}{G} — Sorcery — mythic
As an additional cost to cast this spell, sacrifice a green creature.
Search your library for a green creature card, put it onto the battlefield, then shuffle.

## Valkyrie's Sword
{1}{W} — Artifact — Equipment — uncommon
When this Equipment enters, you may pay {4}{W}. If you do, create a 4/4 white Angel Warrior creature token with flying and vigilance, then attach this Equipment to it.
Equipped creature gets +2/+1.
Equip {3}

## Unwanted Remake
{W} — Instant — uncommon
Destroy target creature. Its controller manifests dread. (That player looks at the top two cards of their library, then puts one onto the battlefield face down as a 2/2 creature and the other into their graveyard. If it's a creature card, it can be turned face up any time for its mana cost.)

## Aminatou's Augury
{6}{U}{U} — Sorcery — rare
Exile the top eight cards of your library. You may put a land card from among them onto the battlefield. Until end of turn, for each nonland card type, you may cast a spell of that type from among the exiled cards without paying its mana cost.

## Change of Fortune
{3}{R} — Sorcery — rare
Discard your hand, then draw a card for each card you've discarded this turn.

## Rats' Feast
{X}{B} — Sorcery — common
Exile X target cards from a single graveyard.

## Fairgrounds Trumpeter
{2}{G} — Creature — Elephant — 2/2 — common
At the beginning of each end step, if a +1/+1 counter was put on a permanent under your control this turn, put a +1/+1 counter on this creature.

## Defender of the Order
{3}{W} — Creature — Human Cleric — 2/4 — rare
Morph {W}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, creatures you control get +0/+2 until end of turn.

## Grim Physician
{B} — Creature — Zombie — 1/1 — common
When this creature dies, target creature an opponent controls gets -1/-1 until end of turn.

## Shriekdiver
{2}{B} — Creature — Zombie Bird Warrior — 2/1 — common
Flying
{1}: This creature gains haste until end of turn.

## Moroii
{2}{U}{B} — Creature — Vampire — 4/4 — uncommon
Flying
At the beginning of your upkeep, you lose 1 life.

## Isperia, Supreme Judge
{2}{W}{W}{U}{U} — Legendary Creature — Sphinx — 6/4 — mythic
Flying
Whenever a creature attacks you or a planeswalker you control, you may draw a card.

## Rivalry
{2}{R} — Enchantment — rare
At the beginning of each player's upkeep, if that player controls more lands than each other player, this enchantment deals 2 damage to them.

## Exsanguinator Cavalry
{2}{B} — Creature — Vampire Knight — 2/3 — rare
Menace, lifelink
Whenever a Knight you control deals combat damage to a player, put a +1/+1 counter on that creature and create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

## Clockwork Drawbridge
{W} — Artifact Creature — Wall — 0/3 — common
Defender
{2}{W}, {T}: Tap target creature.

## Talrand, Sky Summoner
{2}{U}{U} — Legendary Creature — Merfolk Wizard — 2/2 — rare
Whenever you cast an instant or sorcery spell, create a 2/2 blue Drake creature token with flying.

## Sandwurm Convergence
{6}{G}{G} — Enchantment — rare
Creatures with flying can't attack you or planeswalkers you control.
At the beginning of your end step, create a 5/5 green Wurm creature token.

## Zuko's Exile
{5} — Instant — Lesson — common
Exile target artifact, creature, or enchantment. Its controller creates a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## April O'Neil, Kunoichi Trainee
{1}{W} — Legendary Creature — Human Ninja — 2/2 — common
When April O'Neil enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
April O'Neil can't be blocked by creatures with power 3 or greater.

## Reverence
{2}{W}{W} — Enchantment — rare
Creatures with power 2 or less can't attack you.

## Honored Dreyleader
{2}{G} — Creature — Squirrel Warrior — 1/1 — uncommon
Trample
When this creature enters, put a +1/+1 counter on it for each other Squirrel and/or Food you control.
Whenever another Squirrel or Food you control enters, put a +1/+1 counter on this creature.

## Ominous Harvest
{2}{B} — Sorcery — rare
Gravestorm (When you cast this spell, copy it for each permanent put into a graveyard from the battlefield this turn.)
Target player draws a card and loses 1 life.

## Profit // Loss
{1}{W} // {2}{B} — Instant // Instant — uncommon
Creatures you control get +1/+1 until end of turn.
Fuse (You may cast one or both halves of this card from your hand.) // Creatures your opponents control get -1/-1 until end of turn.
Fuse (You may cast one or both halves of this card from your hand.)

## What Must Be Done
{3}{W}{W} — Sorcery — rare
Choose one —
• Let the World Burn — Destroy all artifacts and creatures.
• Release Juno — Return target historic permanent card from your graveyard to the battlefield. It enters with two additional +1/+1 counters on it if it's a creature. (Artifacts, legendaries, and Sagas are historic.)

## Mask of Law and Grace
{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature has protection from black and from red.

## Clive, Ifrit's Dominant // Ifrit, Warden of Inferno
{4}{R}{R} — Legendary Creature — Human Noble Warrior // Legendary Enchantment Creature — Saga Demon — 5/5 — mythic
When Clive enters, you may discard your hand, then draw cards equal to your devotion to red. (Each {R} in the mana costs of permanents you control counts toward your devotion to red.)
{4}{R}{R}, {T}: Exile Clive, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery. // (As this Saga enters and after your draw step, add a lore counter.)
I — Lunge — Ifrit fights up to one other target creature.
II, III — Brimstone — Add {R}{R}{R}{R}. If Ifrit has three or more lore counters on it, exile it, then return it to the battlefield (front face up).

## Flame Javelin
{2/R}{2/R}{2/R} — Instant — uncommon
({2/R} can be paid with any two mana or with {R}. This card's mana value is 6.)
Flame Javelin deals 4 damage to any target.

## Topple
{2}{W} — Sorcery — common
Exile target creature with the greatest power among creatures on the battlefield. (If two or more creatures are tied for greatest power, target any one of them.)

## Eardrum Rattler
{1}{R} — Creature — Human Bard — 2/2 — common
{1}, {T}: Another target creature you control with power 2 or less can't be blocked this turn.

## Rip Apart
{R}{W} — Sorcery — uncommon
Choose one —
• Rip Apart deals 3 damage to target creature or planeswalker.
• Destroy target artifact or enchantment.

## Hobgoblin, Mantled Marauder
{1}{R} — Legendary Creature — Goblin Human Villain — 1/2 — uncommon
Flying, haste
Whenever you discard a card, Hobgoblin gets +2/+0 until end of turn.

## Stormcatch Mentor
{U}{R} — Creature — Otter Wizard — 1/1 — uncommon
Haste
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Instant and sorcery spells you cast cost {1} less to cast.

## Magus of the Wheel
{2}{R} — Creature — Human Wizard — 3/3 — rare
{1}{R}, {T}, Sacrifice this creature: Each player discards their hand, then draws seven cards.

## Infinite Reflection
{5}{U} — Enchantment — Aura — rare
Enchant creature
When this Aura enters attached to a creature, each other nontoken creature you control becomes a copy of that creature.
Nontoken creatures you control enter as a copy of enchanted creature.

## Razorfield Rhino
{6} — Artifact Creature — Rhino — 4/4 — common
Metalcraft — This creature gets +2/+2 as long as you control three or more artifacts.

## Kyren Legate
{1}{R} — Creature — Goblin — 1/1 — uncommon
If an opponent controls a Plains and you control a Mountain, you may cast this spell without paying its mana cost.
Haste

## Akiri, Fearless Voyager
{1}{R}{W} — Legendary Creature — Kor Warrior — 3/3 — uncommon
Whenever you attack a player with one or more equipped creatures, draw a card.
{W}: You may unattach an Equipment from a creature you control. If you do, tap that creature and it gains indestructible until end of turn.

## Mischievous Mystic
{1}{U} — Creature — Human Wizard — 2/1 — uncommon
Flying
Whenever you draw your second card each turn, create a 1/1 blue Faerie creature token with flying.

## Quag Feast
{1}{B} — Sorcery — rare
Choose target creature, planeswalker, or Vehicle. Mill two cards, then destroy the chosen permanent if its mana value is less than or equal to the number of cards in your graveyard.

## Fae Flight
{1}{U} — Enchantment — Aura — uncommon
Flash
Enchant creature
When this Aura enters, enchanted creature gains hexproof until end of turn.
Enchanted creature gets +1/+0 and has flying.

## Niko Aris
{X}{W}{U}{U} — Legendary Planeswalker — Niko — mythic
When Niko Aris enters, create X Shard tokens. (They're enchantments with "{2}, Sacrifice this token: Scry 1, then draw a card.")
+1: Up to one target creature you control can't be blocked this turn. Whenever that creature deals damage this turn, return it to its owner's hand.
−1: Niko Aris deals 2 damage to target tapped creature for each card you've drawn this turn.
−1: Create a Shard token.

## Robot Domination
{3}{B} — Enchantment — Plan — uncommon
Whenever one or more creature cards are put into your graveyard from anywhere, you draw a card, lose 1 life, and put a plan counter on this enchantment.
When the third plan counter is put on this enchantment, sacrifice it and create three 2/2 colorless Robot Villain artifact creature tokens.

## Rocksteady, Crash Courser
{4}{G}{G} — Legendary Creature — Rhino Mutant — 7/7 — common
Rocksteady can't be blocked by more than one creature.
Boars you control can't be blocked by more than one creature.
Forestcycling {2} ({2}, Discard this card: Search your library for a Forest card, reveal it, put it into your hand, then shuffle.)

## High Score
{2}{G} — Enchantment — rare
If one or more +1/+1 counters would be put on a creature you control, that many plus one +1/+1 counters are put on it instead.
At the beginning of your end step, draw a card if you control a creature with the greatest power among creatures on the battlefield.

## Marauding Maulhorn
{2}{R}{R} — Creature — Beast — 5/3 — common
This creature attacks each combat if able unless you control a creature named Advocate of the Beast.

## Hedron Rover
{4} — Artifact Creature — Construct — 2/2 — common
Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.

## Ready to Rumble
{4}{R} — Sorcery — common
Choose one —
• Ready to Rumble deals 5 damage to target creature or planeswalker.
• Destroy target artifact.

## Fated Conflagration
{1}{R}{R}{R} — Instant — rare
Fated Conflagration deals 5 damage to target creature or planeswalker. If it's your turn, scry 2.

## Crackdown
{2}{W} — Enchantment — rare
Nonwhite creatures with power 3 or greater don't untap during their controllers' untap steps.

## Olag and Miau, New Friends
{W}{B}{G} — Legendary Creature — Zombie Cat — 3/3 — rare
Whenever another Zombie you control enters, put a +1/+1 counter on target Cat you control.
Whenever another Cat you control enters, put a +1/+1 counter on target Zombie you control.
At the beginning of your end step, each opponent loses life equal to the number of tapped Cats and/or Zombies you control.

## Witherbloom Charm
{B}{G} — Instant — uncommon
Choose one —
• You may sacrifice a permanent. If you do, draw two cards.
• You gain 5 life.
• Destroy target nonland permanent with mana value 2 or less.

## Slaughter Singer
{G}{W} — Creature — Phyrexian Cleric — 2/2 — uncommon
Toxic 2 (Players dealt combat damage by this creature also get two poison counters.)
Whenever another creature you control with toxic attacks, it gets +1/+1 until end of turn.

## Volcanic Geyser
{X}{R}{R} — Instant — uncommon
Volcanic Geyser deals X damage to any target.

## Butcher of Malakir
{5}{B}{B} — Creature — Vampire Warrior — 5/4 — rare
Flying
Whenever this creature or another creature you control dies, each opponent sacrifices a creature of their choice.

## Cut Down
{B} — Instant — uncommon
Destroy target creature with total power and toughness 5 or less.

## Mercenaries
{3}{W} — Creature — Human Mercenary — 3/3 — rare
{3}: The next time this creature would deal damage to you this turn, prevent that damage. Any player may activate this ability.

## Augury Adept
{1}{W/U}{W/U} — Creature — Kithkin Wizard — 2/2 — rare
Whenever this creature deals combat damage to a player, reveal the top card of your library and put that card into your hand. You gain life equal to its mana value.

## Paradox Engine
{5} — Legendary Artifact — mythic
Whenever you cast a spell, untap all nonland permanents you control.

## Nesting Wurm
{4}{G}{G} — Creature — Wurm — 4/3 — uncommon
Trample
When this creature enters, you may search your library for up to three cards named Nesting Wurm, reveal them, put them into your hand, then shuffle.

## Tribute Mage
{2}{U} — Creature — Human Wizard — 2/2 — uncommon
When this creature enters, you may search your library for an artifact card with mana value 2, reveal that card, put it into your hand, then shuffle.

## Inner Demon
{2}{B}{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2, has flying, and is a Demon in addition to its other types.
When this Aura enters, all non-Demon creatures get -2/-2 until end of turn.

## Barbed Wire
{3} — Artifact — uncommon
At the beginning of each player's upkeep, this artifact deals 1 damage to that player.
{2}: Prevent the next 1 damage that would be dealt by this artifact this turn.

## Nurturing Pixie
{W} — Creature — Faerie Rogue — 1/1 — uncommon
Flying
When this creature enters, return up to one target non-Faerie, nonland permanent you control to its owner's hand. If a permanent was returned this way, put a +1/+1 counter on this creature.

## The Lonely Mountain
(no cost) — Land — Mountain — rare
({T}: Add {R}.)
This land enters tapped unless you control an Equipment.
{4}{R}, {T}: Create a 2/2 red Dwarf creature token. This ability costs {1} less to activate for each Equipment you control. Activate only as a sorcery.

## HELIOS One
(no cost) — Land — rare
{T}: Add {C}.
{1}, {T}: You get {E} (an energy counter).
{3}, {T}, Pay X {E}, Sacrifice this land: Destroy target nonland permanent with mana value X. Activate only as a sorcery.

## Abundant Harvest
{G} — Sorcery — common
Choose land or nonland. Reveal cards from the top of your library until you reveal a card of the chosen kind. Put that card into your hand and the rest on the bottom of your library in a random order.

## Seraph of the Scales
{2}{W}{B} — Creature — Angel — 4/3 — mythic
Flying
{W}: This creature gains vigilance until end of turn.
{B}: This creature gains deathtouch until end of turn.
Afterlife 2 (When this creature dies, create two 1/1 white and black Spirit creature tokens with flying.)

## Hokori, Dust Drinker
{2}{W}{W} — Legendary Creature — Spirit — 2/2 — rare
Lands don't untap during their controllers' untap steps.
At the beginning of each player's upkeep, that player untaps a land they control.

## Transmutation
{1}{B} — Instant — common
Switch target creature's power and toughness until end of turn.

## Corpse Blockade
{2}{B} — Creature — Zombie — 1/4 — common
Defender
Sacrifice another creature: This creature gains deathtouch until end of turn.

## Sailor of Means
{2}{U} — Creature — Human Pirate — 1/4 — common
When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Robe of Stars
{1}{W} — Artifact — Equipment — rare
Equipped creature gets +0/+3.
Astral Projection — {1}{W}: Equipped creature phases out. (Treat it and anything attached to it as though they don't exist until its controller's next turn.)
Equip {1}

## Candlestick
{U} — Artifact — Clue Equipment — uncommon
Equipped creature gets +1/+1 and has "Whenever this creature attacks, surveil 2." (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
{2}, Sacrifice this Equipment: Draw a card.
Equip {2}

## Bloated Processor
{2}{B} — Creature — Phyrexian — 3/2 — rare
Sacrifice another Phyrexian: Put a +1/+1 counter on this creature.
When this creature dies, incubate X, where X is its power. (Create an Incubator token with X +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

## Scarring Memories
{3}{B} — Sorcery — Lesson — uncommon
You may cast this spell as though it had flash if you control an attacking legendary creature.
Target opponent sacrifices a creature of their choice, discards a card, and loses 3 life.

## Undead Sprinter
{B}{R} — Creature — Zombie — 2/2 — rare
Trample, haste
You may cast this card from your graveyard if a non-Zombie creature died this turn. If you do, this creature enters with a +1/+1 counter on it.

## Nurturer Initiate
{G} — Creature — Elf Shaman — 1/1 — common
Whenever a player casts a green spell, you may pay {1}. If you do, target creature gets +1/+1 until end of turn.

## Kavu Titan
{1}{G} — Creature — Kavu — 2/2 — rare
Kicker {2}{G} (You may pay an additional {2}{G} as you cast this spell.)
If this creature was kicked, it enters with three +1/+1 counters on it and with trample.

## Thwip!
{W} — Instant — common
Target creature gets +2/+2 and gains flying until end of turn. If it's a Spider, you gain 2 life.

## Toph, the First Metalbender
{1}{R}{G}{W} — Legendary Creature — Human Warrior Ally — 3/3 — rare
Nontoken artifacts you control are lands in addition to their other types. (They don't gain the ability to {T} for mana.)
At the beginning of your end step, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

## Cerebral Eruption
{2}{R}{R} — Sorcery — rare
Target opponent reveals the top card of their library. Cerebral Eruption deals damage equal to the revealed card's mana value to that player and each creature that player controls. If a land card is revealed this way, return Cerebral Eruption to its owner's hand.

## Bartered Cow
{3}{W} — Creature — Ox — 3/3 — common
When this creature dies and when you discard this card, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Dominion Assault Force
{3}{G} — Creature — Jem'Hadar Warrior — 4/4 — common
Vigilance
When this creature enters, choose one —
• Exile target card from a graveyard.
• Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
