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

## Servant of the Stinger
{1}{B} — Creature — Human Warlock — 1/3 — uncommon
Deathtouch
Whenever this creature deals combat damage to a player, if you've committed a crime this turn, you may sacrifice this creature. If you do, search your library for a card, put it into your hand, then shuffle. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## Reckless Bushwhacker
{2}{R} — Creature — Goblin Warrior Ally — 2/1 — uncommon
Surge {1}{R} (You may cast this spell for its surge cost if you or a teammate has cast another spell this turn.)
Haste
When this creature enters, if its surge cost was paid, other creatures you control get +1/+0 and gain haste until end of turn.

## Divine Gambit
{W}{W} — Sorcery — uncommon
Exile target artifact, creature, or enchantment an opponent controls. That player may put a permanent card from their hand onto the battlefield.

## Dryad's Favor
{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature has forestwalk. (It can't be blocked as long as defending player controls a Forest.)

## Regal Caracal
{3}{W}{W} — Creature — Cat — 3/3 — rare
Other Cats you control get +1/+1 and have lifelink. (Damage dealt by those creatures also causes you to gain that much life.)
When this creature enters, create two 1/1 white Cat creature tokens with lifelink.

## Samut, the Driving Force
{3}{R}{G}{W} — Legendary Creature — Human Warrior Cleric — 4/5 — rare
First strike, vigilance, haste
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
Other creatures you control get +X/+0, where X is your speed.
Noncreature spells you cast cost {X} less to cast, where X is your speed.

## Aisha of Sparks and Smoke
{1}{R}{R} — Legendary Creature — Human Warrior — 4/2 — rare
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
{R/W}: Aisha of Sparks and Smoke gains first strike until end of turn.
Whenever Aisha deals combat damage, you may cast a sorcery spell from your hand with mana value less than or equal to that damage without paying its mana cost.

## Shinen of Stars' Light
{2}{W} — Creature — Spirit — 2/1 — common
First strike
Channel — {1}{W}, Discard this card: Target creature gains first strike until end of turn.

## Hidden Predators
{G} — Enchantment — rare
When an opponent controls a creature with power 4 or greater, if this permanent is an enchantment, it becomes a 4/4 Beast creature.

## Spell Crumple
{1}{U}{U} — Instant — uncommon
Counter target spell. If that spell is countered this way, put it on the bottom of its owner's library instead of into that player's graveyard. Put Spell Crumple on the bottom of its owner's library.

## Gaea's Liege
{3}{G}{G}{G} — Creature — Avatar — */* — special
As long as Gaea's Liege isn't attacking, its power and toughness are each equal to the number of Forests you control. As long as Gaea's Liege is attacking, its power and toughness are each equal to the number of Forests defending player controls.
{T}: Target land becomes a Forest until this creature leaves the battlefield.

## Greasewrench Goblin
{R} — Creature — Goblin Artificer — 2/1 — uncommon
Exhaust — {2}{R}: Discard up to two cards, then draw that many cards. Put a +1/+1 counter on this creature. (Activate each exhaust ability only once.)

## Armageddon
{3}{W} — Sorcery — mythic
Destroy all lands.

## Serra's Hymn
{W} — Enchantment — uncommon
At the beginning of your upkeep, you may put a verse counter on this enchantment.
Sacrifice this enchantment: Prevent the next X damage that would be dealt this turn to any number of targets, divided as you choose, where X is the number of verse counters on this enchantment.

## M.O.D.O.K.
{3}{B}{B} — Legendary Artifact Creature — Villain — 2/2 — mythic
Flying, lifelink
Mental Organism — Pay 3 life: M.O.D.O.K. connives. Activate only during your turn. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
Designed Only for Killing — Creatures your opponents control get -1/-1.

## Waterspout Elemental
{3}{U}{U} — Creature — Elemental — 3/4 — rare
Kicker {U} (You may pay an additional {U} as you cast this spell.)
Flying
When this creature enters, if it was kicked, return all other creatures to their owners' hands and you skip your next turn.

## Mirkwood Spider
{G} — Creature — Spider — 1/1 — common
Deathtouch
Whenever this creature attacks, target legendary creature you control gains deathtouch until end of turn.

## Stonefare Crocodile
{2}{G} — Creature — Crocodile — 3/2 — common
{2}{B}: This creature gains lifelink until end of turn. (Damage dealt by this creature also causes you to gain that much life.)

## Hostile Hostel // Creeping Inn
(no cost) — Land // Artifact Creature — Horror Construct — mythic
{T}: Add {C}.
{1}, {T}, Sacrifice a creature: Put a soul counter on this land. Then if there are three or more soul counters on it, remove those counters, transform it, then untap it. Activate only as a sorcery. // Whenever this creature attacks, you may exile a creature card from your graveyard. If you do, each opponent loses X life and you gain X life, where X is the number of creature cards exiled with this creature.
{4}: This creature phases out.

## Blinding Fog
{2}{G} — Instant — common
Prevent all damage that would be dealt to creatures this turn. Creatures you control gain hexproof until end of turn. (They can't be the targets of spells or abilities your opponents control.)

## Wild Cantor
{R/G} — Creature — Human Druid — 1/1 — common
({R/G} can be paid with either {R} or {G}.)
Sacrifice this creature: Add one mana of any color.

## Elder Gargaroth
{3}{G}{G} — Creature — Beast — 6/6 — mythic
Reach, vigilance, trample
Whenever this creature attacks or blocks, choose one —
• Create a 3/3 green Beast creature token.
• You gain 3 life.
• Draw a card.

## Defensive Formation
{W} — Enchantment — uncommon
Rather than the attacking player, you assign the combat damage of each creature attacking you. You can divide that creature's combat damage as you choose among any of the creatures blocking it.

## Negative Zone Portal
{2} — Artifact — rare
{2}, {T}: Exile target card from an opponent's graveyard. If it's a creature card, draw a card.
At the beginning of your upkeep, if there are four or more creature cards exiled with this artifact, flip a coin. If you lose the flip, sacrifice this artifact and return a card exiled with it at random to its owner's hand.

## Follow the Bodies
{2}{U} — Sorcery — rare
Gravestorm (When you cast this spell, copy it for each permanent put into a graveyard from the battlefield this turn.)
Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Honor's Reward
{2}{W} — Instant — uncommon
You gain 4 life. Bolster 2. (Choose a creature with the least toughness among creatures you control and put two +1/+1 counters on it.)

## Vraska's Final Mercy
{B}{B} — Sorcery — rare
Choose one —
• You lose 2 life. Destroy target creature or planeswalker.
• You lose 2 life. Empower Jace 6. (Put six loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

## Sunrise Cavalier
{1}{R}{W} — Creature — Human Knight — 3/3 — uncommon
Trample, haste
If it's neither day nor night, it becomes day as this creature enters.
Whenever day becomes night or night becomes day, put a +1/+1 counter on target creature you control.

## Relic of Progenitus
{1} — Artifact — uncommon
{T}: Target player exiles a card from their graveyard.
{1}, Exile this artifact: Exile all graveyards. Draw a card.

## Aethergeode Miner
{1}{W} — Creature — Dwarf Scout — 3/1 — rare
Whenever this creature attacks, you get {E}{E} (two energy counters).
Pay {E}{E}: Exile this creature, then return it to the battlefield under its owner's control.

## Raccoon Rallier
{1}{R} — Creature — Raccoon Bard — 2/2 — common
{T}: Target creature you control gains haste until end of turn. Activate only as a sorcery.

## Gulf Squid
{3}{U} — Creature — Squid Beast — 2/2 — common
When this creature enters, tap all lands target player controls.

## Tuktuk Grunts
{4}{R} — Creature — Goblin Warrior Ally — 2/2 — common
Haste
Whenever this creature or another Ally you control enters, you may put a +1/+1 counter on this creature.

## Tameshi, Reality Architect
{2}{U} — Legendary Creature — Moonfolk Wizard — 2/3 — rare
Whenever one or more noncreature permanents are returned to hand, draw a card. This ability triggers only once each turn.
{X}{W}, Return a land you control to its owner's hand: Return target artifact or enchantment card with mana value X or less from your graveyard to the battlefield. Activate only as a sorcery.

## Forerunner of the Legion
{2}{W} — Creature — Vampire Knight — 2/2 — uncommon
When this creature enters, you may search your library for a Vampire card, reveal it, then shuffle and put that card on top.
Whenever another Vampire you control enters, target creature gets +1/+1 until end of turn.

## Mogg Mob
{R}{R}{R} — Creature — Goblin — 3/3 — uncommon
Sacrifice this creature: It deals 3 damage divided as you choose among one, two, or three targets.

## Ironclad Slayer
{2}{W} — Creature — Human Warrior — 3/2 — common
When this creature enters, you may return target Aura or Equipment card from your graveyard to your hand.

## Cunning Survivor
{1}{U} — Creature — Human Warrior — 1/3 — common
Whenever you cycle or discard a card, this creature gets +1/+0 until end of turn and can't be blocked this turn.

## Wheel of Fate
(no cost) — Sorcery — mythic
Suspend 4—{1}{R} (Rather than cast this card from your hand, pay {1}{R} and exile it with four time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)
Each player discards their hand, then draws seven cards.

## Hypnotic Cloud
{1}{B} — Sorcery — common
Kicker {4} (You may pay an additional {4} as you cast this spell.)
Target player discards a card. If this spell was kicked, that player discards three cards instead.

## Thancred Waters
{4}{W} — Legendary Creature — Human Warrior — 3/5 — rare
Flash
Royal Guard — When Thancred Waters enters, another target legendary permanent you control gains indestructible for as long as you control Thancred Waters.
Whenever you cast a noncreature spell, Thancred Waters gains indestructible until end of turn.

## Homing Sliver
{2}{R} — Creature — Sliver — 2/2 — common
Each Sliver card in each player's hand has slivercycling {3}.
Slivercycling {3} ({3}, Discard this card: Search your library for a Sliver card, reveal it, put it into your hand, then shuffle.)

## Acidic Dagger
{4} — Artifact — rare
{4}, {T}: Whenever target creature deals combat damage to a non-Wall creature this turn, destroy that non-Wall creature. When the targeted creature leaves the battlefield this turn, sacrifice this artifact. Activate only before blockers are declared.

## Spirit Cairn
{2}{W} — Enchantment — uncommon
Whenever a player discards a card, you may pay {W}. If you do, create a 1/1 white Spirit creature token with flying.

## Watchwing Scarecrow
{4} — Artifact Creature — Scarecrow — 2/4 — common
This creature has vigilance as long as you control a white creature.
This creature has flying as long as you control a blue creature.

## Devkarin Dissident
{1}{G} — Creature — Elf Warrior — 2/2 — common
{4}{G}: This creature gets +2/+2 until end of turn.

## Gauntlet of Power
{5} — Artifact — mythic
As this artifact enters, choose a color.
Creatures of the chosen color get +1/+1.
Whenever a basic land is tapped for mana of the chosen color, its controller adds an additional one mana of that color.

## Arc Mage
{2}{R} — Creature — Human Spellshaper — 2/2 — uncommon
{2}{R}, {T}, Discard a card: This creature deals 2 damage divided as you choose among one or two targets.

## Rebuking Ceremony
{3}{G}{G} — Sorcery — rare
Put two target artifacts on top of their owners' libraries.

## Vineweft
{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1.
{4}{G}: Return this card from your graveyard to your hand.

## Sting-Slinger
{2}{R} — Creature — Goblin Warrior — 3/3 — uncommon
{1}{R}, {T}, Blight 1: This creature deals 2 damage to each opponent. (To blight 1, put a -1/-1 counter on a creature you control.)

## Giant Space Amoeba
{4}{U} — Creature — Germ — 3/3 — rare
Flying
Whenever this creature attacks, target creature defending player controls gets -3/-0 until end of turn, then create a token that's a copy of this creature.

## Azor's Elocutors
{3}{W/U}{W/U} — Creature — Human Advisor — 3/5 — rare
At the beginning of your upkeep, put a filibuster counter on this creature. Then if this creature has five or more filibuster counters on it, you win the game.
Whenever a source deals damage to you, remove a filibuster counter from this creature.

## Breeding Pit
{3}{B} — Enchantment — uncommon
At the beginning of your upkeep, sacrifice this enchantment unless you pay {B}{B}.
At the beginning of your end step, create a 0/1 black Thrull creature token.

## Changing Loyalty
{1}{B} — Enchantment — Aura — rare
Flash
Replicate {2} (When you cast this spell, copy it for each time you paid its replicate cost. You may choose new targets for the copies. Copies become tokens.)
Enchant creature
When enchanted creature dies, return it to the battlefield under your control.

## Krark-Clan Stoker
{2}{R} — Creature — Goblin Shaman — 2/2 — common
{T}, Sacrifice an artifact: Add {R}{R}.

## Profaner of the Dead
{3}{U} — Creature — Snake Wizard — 3/3 — rare
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, return to their owners' hands all creatures your opponents control with toughness less than the exploited creature's toughness.

## Raging Battle Mouse
{1}{R} — Creature — Mouse — 2/1 — rare
The second spell you cast each turn costs {1} less to cast.
Celebration — At the beginning of combat on your turn, if two or more nonland permanents entered the battlefield under your control this turn, target creature you control gets +1/+1 until end of turn.

## Blood Money
{5}{B}{B} — Sorcery — mythic
Destroy all creatures. For each nontoken creature destroyed this way, you create a tapped Treasure token.

## Mahadi, Emporium Master
{1}{B}{R} — Legendary Creature — Devil — 3/3 — uncommon
At the beginning of your end step, create a Treasure token for each creature that died this turn. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Gavony Trapper
{W} — Creature — Human Soldier — 0/2 — common
{2}, {T}: Tap target creature.

## Rural Recruit
{3}{G} — Creature — Human Peasant — 1/1 — common
Training (Whenever this creature attacks with another creature with greater power, put a +1/+1 counter on this creature.)
When this creature enters, create a 3/1 green Boar creature token.

## Weapons Vendor
{3}{W} — Creature — Human Artificer — 2/2 — common
When this creature enters, draw a card.
At the beginning of combat on your turn, if you control an Equipment, you may pay {1}. When you do, attach target Equipment you control to target creature you control.

## Casting of Bones
{2}{B} — Enchantment — Aura — common
Enchant creature
When enchanted creature dies, draw three cards, then discard one of them.

## Enigma Eidolon
{3}{U} — Creature — Spirit — 2/2 — common
{U}, Sacrifice this creature: Target player mills three cards.
Whenever you cast a multicolored spell, you may return this card from your graveyard to your hand.

## Portable Hole
{W} — Artifact — uncommon
When this artifact enters, exile target nonland permanent an opponent controls with mana value 2 or less until this artifact leaves the battlefield.

## Ambassador Laquatus
{1}{U}{U} — Legendary Creature — Merfolk Wizard — 1/3 — rare
{3}: Target player mills three cards.

## Enraged Huorn
{4}{G} — Creature — Treefolk — 4/5 — common
Trample
When this creature enters, the Ring tempts you.

## Piggy Bank
{1}{R} — Artifact Creature — Boar Toy — 3/2 — uncommon
When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Talons of Falkenrath
{1}{R} — Enchantment — Aura — common
Flash (You may cast this spell any time you could cast an instant.)
Enchant creature
Enchanted creature has "{1}{R}: This creature gets +2/+0 until end of turn."

## Parallel Evolution
{3}{G}{G} — Sorcery — rare
For each creature token on the battlefield, its controller creates a token that's a copy of that creature.
Flashback {4}{G}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Graft Surgeon
{2}{W} — Creature — Human Cleric — 2/2 — common
This creature enters with a +1/+1 counter on it.
When this creature dies, put its counters on up to one target creature you control.

## Data, New Life
{1}{U} — Legendary Artifact Creature — Android Scientist — 0/1 — uncommon
Whenever you draw a card, put a +1/+1 counter on Data.

## Bruce Banner // The Incredible Hulk
{U} — Legendary Creature — Human Scientist Hero // Legendary Creature — Gamma Berserker Hero — 1/1 — mythic
{X}{X}, {T}: Draw X cards. Activate only as a sorcery.
{2}{R}{R}{G}{G}: Transform Bruce Banner. Activate only as a sorcery. // Reach, trample
Enrage — Whenever The Incredible Hulk is dealt damage, put a +1/+1 counter on him. If he's attacking, untap him and there is an additional combat phase after this phase.

## Primeval Protector
{10}{G} — Creature — Avatar — 10/10 — rare
This spell costs {1} less to cast for each creature your opponents control.
When this creature enters, put a +1/+1 counter on each other creature you control.

## Hearth Kami
{1}{R} — Creature — Spirit — 2/1 — common
{X}, Sacrifice this creature: Destroy target artifact with mana value X.

## L'Rell, Fierce Visionary
{1}{B}{R} — Legendary Creature — Klingon Warrior — 1/4 — uncommon
At the beginning of combat on your turn, create a 2/1 red Klingon Warrior creature token with haste. Sacrifice it at the beginning of the next end step.
{2}, Sacrifice another creature or artifact: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Cyclopean Giant
{2}{B}{B} — Creature — Zombie Giant — 4/2 — common
When this creature dies, target land becomes a Swamp. Exile this card.

## An Unexpected Party // At the Door
{2}{W}{W} // {X}{2}{W} — Enchantment // Sorcery — Adventure — rare
As this enchantment enters, choose a creature type.
Creatures you control of the chosen type get +2/+2. // Create X 2/2 red Dwarf creature tokens. (Then exile this card. You may cast the enchantment later from exile.)

## Mask of the Mimic
{U} — Instant — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Search your library for a card with the same name as target nontoken creature, put that card onto the battlefield, then shuffle.

## Voyager Glidecar
{W} — Artifact — Vehicle — 2/3 — rare
When this Vehicle enters, scry 1.
Tap three other untapped creatures you control: Until end of turn, this Vehicle becomes an artifact creature and gains flying. Put a +1/+1 counter on it.
Crew 1

## Storm Fleet Negotiator
{2}{U} — Creature — Siren Pirate — 2/2 — rare
Flying
Parley — Whenever this creature attacks, each player reveals the top card of their library. For each nonland card revealed this way, you create a Map token. Then each player draws a card. (A Map token is an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")

## Dragon's Approach
{2}{R} — Sorcery — common
Dragon's Approach deals 3 damage to each opponent. You may exile this spell and four cards named Dragon's Approach from your graveyard. If you do, search your library for a Dragon creature card, put it onto the battlefield, then shuffle.
A deck can have any number of cards named Dragon's Approach.

## Arm with Aether
{2}{U} — Sorcery — uncommon
Until end of turn, creatures you control gain "Whenever this creature deals damage to an opponent, you may return target creature that player controls to its owner's hand."

## Call of the Nightwing
{2}{U}{B} — Sorcery — uncommon
Create a 1/1 blue and black Horror creature token with flying.
Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

## Golgari Locket
{3} — Artifact — common
{T}: Add {B} or {G}.
{B/G}{B/G}{B/G}{B/G}, {T}, Sacrifice this artifact: Draw two cards.

## Daredevil, Man Without Fear
{2}{R}{W} — Legendary Creature — Human Hero — 3/4 — rare
Vigilance, haste
Radar Sense — You may look at the top card of your library any time.
Whenever you attack, you may exile the top card of your library. If that card is a Hero card, Daredevil gets +2/+1 until end of turn. You may play that card this turn.

## Ronin Warclub
{3} — Artifact — Equipment — uncommon
Equipped creature gets +2/+1.
Whenever a creature you control enters, attach this Equipment to that creature.
Equip {5} ({5}: Attach to target creature you control. Equip only as a sorcery.)

## The Red Terror
{3}{R} — Legendary Creature — Tyranid — 4/3 — rare
Advanced Species — Whenever a red source you control deals damage to one or more permanents and/or players, put a +1/+1 counter on The Red Terror.

## Staunch Crewmate
{1}{U} — Creature — Human Pirate — 2/1 — uncommon
When this creature enters, look at the top four cards of your library. You may reveal an artifact or Pirate card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Embereth Veteran
{R} — Creature — Human Knight — 2/1 — uncommon
{1}, Sacrifice this creature: Create a Young Hero Role token attached to another target creature. (If you control another Role on it, put that one into the graveyard. Enchanted creature has "Whenever this creature attacks, if its toughness is 3 or less, put a +1/+1 counter on it.")

## Machine God's Effigy
{4} — Artifact — rare
You may have this artifact enter as a copy of any creature on the battlefield, except it's an artifact and it has "{T}: Add {U}." (It's not a creature.)
{T}: Add {U}.

## Zombie Musher
{3}{B} — Snow Creature — Zombie — 2/3 — common
Snow landwalk (This creature can't be blocked as long as defending player controls a snow land.)
{S}: Regenerate this creature. ({S} can be paid with one mana from a snow source.)

## Brimstone Roundup
{1}{R} — Enchantment — uncommon
Whenever you cast your second spell each turn, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."
Plot {2}{R} (You may pay {2}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Formless Nurturing
{3}{G} — Sorcery — common
Manifest the top card of your library, then put a +1/+1 counter on it. (To manifest a card, put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

## Tuya Bearclaw
{1}{R}{G} — Legendary Creature — Human Warrior — 2/2 — uncommon
Whenever Tuya Bearclaw attacks, it gets +X/+X until end of turn, where X is the greatest power among other creatures you control.

## Quagmire Druid
{2}{B} — Creature — Zombie Druid — 2/2 — common
{G}, {T}, Sacrifice a creature: Destroy target enchantment.

## Dark Depths
(no cost) — Legendary Snow Land — mythic
Dark Depths enters with ten ice counters on it.
{3}: Remove an ice counter from Dark Depths.
When Dark Depths has no ice counters on it, sacrifice it. If you do, create Marit Lage, a legendary 20/20 black Avatar creature token with flying and indestructible.

## Renegade Bull
{4}{R} — Creature — Ox — 0/5 — rare
Trample
Whenever you cast an instant or sorcery spell, this creature gets +X/+0 until end of turn, where X is that spell's mana value.
Whenever this creature attacks, exile up to one target instant or sorcery card from your graveyard and copy it. You may cast the copy without paying its mana cost.

## Bounty Board
{3} — Artifact — rare
{T}: Add one mana of any color.
{1}, {T}: Put a bounty counter on target creature. Activate only as a sorcery.
Whenever a creature with a bounty counter on it dies, each of its controller's opponents draws a card and gains 2 life.

## Accursed Witch // Infectious Curse
{3}{B} — Creature — Human Shaman // Enchantment — Aura Curse — 4/2 — uncommon
Spells your opponents cast that target this creature cost {1} less to cast.
When this creature dies, return it to the battlefield transformed under your control attached to target opponent. // Enchant player
Spells you cast that target enchanted player cost {1} less to cast.
At the beginning of enchanted player's upkeep, that player loses 1 life and you gain 1 life.

## Spider-Man No More
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature is a Citizen with base power and toughness 1/1. It has defender and loses all other abilities. (It also loses all other creature types.)

## Mystic Retrieval
{3}{U} — Sorcery — uncommon
Return target instant or sorcery card from your graveyard to your hand.
Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Master of Winds
{2}{U}{U} — Creature — Sphinx Wizard — 1/4 — rare
Flying
When this creature enters, draw two cards, then discard a card.
Whenever you cast an instant, sorcery, or Wizard spell, you may have this creature's base power and toughness become 4/1 or 1/4 until end of turn.

## Berserk Murlodont
{4}{G} — Creature — Beast — 3/3 — common
Whenever a Beast becomes blocked, it gets +1/+1 until end of turn for each creature blocking it.

## Loyal Retainers
{2}{W} — Creature — Human Advisor — 1/1 — mythic
Sacrifice this creature: Return target legendary creature card from your graveyard to the battlefield. Activate only during your turn, before attackers are declared.

## Favorable Destiny
{1}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +1/+2 as long as it's white.
Enchanted creature has shroud as long as its controller controls another creature. (It can't be the target of spells or abilities.)

## Ryusei, the Falling Star
{5}{R} — Legendary Creature — Dragon Spirit — 5/5 — rare
Flying
When Ryusei dies, it deals 5 damage to each creature without flying.

## Swashbuckler's Whip
{1} — Artifact — Equipment — uncommon
Equipped creature has reach, "{2}, {T}: Tap target artifact or creature," and "{8}, {T}: Discover 10." (Exile cards from the top of your library until you exile a nonland card with mana value 10 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)
Equip {1}

## Kami of the Waning Moon
{2}{B} — Creature — Spirit — 1/1 — common
Flying
Whenever you cast a Spirit or Arcane spell, target creature gains fear until end of turn. (It can't be blocked except by artifact creatures and/or black creatures.)

## View from Above
{1}{U} — Instant — uncommon
Target creature gains flying until end of turn. If you control a white permanent, return View from Above to its owner's hand.

## Renegade Tactics
{R} — Sorcery — common
Target creature can't block this turn.
Draw a card.

## Cactusfolk Sureshot
{2}{R}{G} — Creature — Plant Mercenary — 4/4 — uncommon
Reach
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
At the beginning of combat on your turn, other creatures you control with power 4 or greater gain trample and haste until end of turn.

## Scarblade's Malice
{B} — Instant — common
Target creature you control gains deathtouch and lifelink until end of turn. When that creature dies this turn, create a 2/2 black and green Elf creature token.

## Doom Weaver
{4}{B}{B} — Creature — Spider Horror — 1/8 — rare
Reach
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as Doom Weaver is paired with another creature, each of those creatures has "When this creature dies, draw cards equal to its power."

## Wakka, Devoted Guardian
{2}{G}{W} — Legendary Creature — Human Warrior — 4/4 — rare
Reach, trample
Whenever Wakka deals combat damage to a player, destroy up to one target artifact that player controls and put a +1/+1 counter on Wakka.
Blitzball Captain — At the beginning of your end step, if a counter was put on Wakka this turn, put a +1/+1 counter on each other creature you control.

## Guardian Angel
{X}{W} — Instant — common
Prevent the next X damage that would be dealt to any target this turn. Until end of turn, you may pay {1} any time you could cast an instant. If you do, prevent the next 1 damage that would be dealt to that permanent or player this turn.

## Glory
{3}{W}{W} — Creature — Incarnation — 3/3 — rare
Flying
{2}{W}: Choose a color. Creatures you control gain protection from the chosen color until end of turn. Activate only if this card is in your graveyard.

## Chandra, Spark Hunter
{3}{R} — Legendary Planeswalker — Chandra — mythic
At the beginning of combat on your turn, choose up to one target Vehicle you control. Until end of turn, it becomes an artifact creature and gains haste.
+2: You may sacrifice an artifact or discard a card. If you do, draw a card.
0: Create a 3/2 colorless Vehicle artifact token with crew 1.
−7: You get an emblem with "Whenever an artifact you control enters, this emblem deals 3 damage to any target."

## Tuinvale Guide
{3}{W} — Creature — Faerie Scout — 2/3 — common
Flying
Celebration — This creature gets +1/+0 and has lifelink as long as two or more nonland permanents entered the battlefield under your control this turn.

## Atzocan Seer
{1}{G}{W} — Creature — Human Druid — 2/3 — uncommon
{T}: Add one mana of any color.
Sacrifice this creature: Return target Dinosaur card from your graveyard to your hand.

## Erkenbrand, Lord of Westfold
{3}{R} — Legendary Creature — Human Soldier — 3/3 — uncommon
Whenever Erkenbrand or another Human you control enters, creatures you control get +1/+0 until end of turn.

## Kami of the Tended Garden
{3}{G} — Creature — Spirit — 4/4 — uncommon
At the beginning of your upkeep, sacrifice this creature unless you pay {G}.
Soulshift 3 (When this creature dies, you may return target Spirit card with mana value 3 or less from your graveyard to your hand.)

## Carnival // Carnage
{B/R} // {2}{B}{R} — Instant // Sorcery — uncommon
Carnival deals 1 damage to target creature or planeswalker and 1 damage to that permanent's controller. // Carnage deals 3 damage to target opponent. That player discards two cards.

## Monstrous Emergence
{1}{G} — Sorcery — common
As an additional cost to cast this spell, choose a creature you control or reveal a creature card from your hand.
Monstrous Emergence deals damage equal to the power of the creature you chose or the card you revealed to target creature.

## Darksteel Ingot
{3} — Artifact — uncommon
Indestructible (Effects that say "destroy" don't destroy this artifact.)
{T}: Add one mana of any color.

## Dreaded Bat-Cloud
{4}{B} — Creature — Bat — 4/2 — uncommon
This spell costs {3} less to cast if a creature died this turn.
Flying, deathtouch

## Cavalry Drillmaster
{1}{W} — Creature — Human Knight — 2/1 — common
When this creature enters, target creature gets +2/+0 and gains first strike until end of turn. (It deals combat damage before creatures without first strike.)

## Standard Bearer
{1}{W} — Creature — Human Flagbearer — 1/1 — common
While an opponent is choosing targets as part of casting a spell they control or activating an ability they control, that player must choose at least one Flagbearer on the battlefield if able.

## Bloodcurdling Scream
{X}{B} — Sorcery — uncommon
Target creature gets +X/+0 until end of turn.

## Katara, Waterbending Master
{1}{U} — Legendary Creature — Human Warrior Ally — 1/3 — mythic
Whenever you cast a spell during an opponent's turn, you get an experience counter.
Whenever Katara attacks, you may draw a card for each experience counter you have. If you do, discard a card.

## Magus of the Bazaar
{1}{U} — Creature — Human Wizard — 0/1 — rare
{T}: Draw two cards, then discard three cards.

## Metamorphosis
{G} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature.
Add X mana of any one color, where X is 1 plus the sacrificed creature's mana value. Spend this mana only to cast creature spells.

## Trapped in the Screen
{2}{W} — Enchantment — common
Ward {2} (Whenever this enchantment becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
When this enchantment enters, exile target artifact, creature, or enchantment an opponent controls until this enchantment leaves the battlefield.

## Immolating Gyre
{4}{R}{R} — Sorcery — mythic
Immolating Gyre deals X damage to each creature and planeswalker you don't control, where X is the number of instant and sorcery cards in your graveyard.

## Dust Corona
{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+0 and can't be blocked by creatures with flying.

## Awaken the Ancient
{1}{R}{R}{R} — Enchantment — Aura — rare
Enchant Mountain
Enchanted Mountain is a 7/7 red Giant creature with haste. It's still a land.

## Rakdos, Patron of Chaos
{4}{B}{R} — Legendary Creature — Demon — 6/6 — mythic
Flying, trample
At the beginning of your end step, target opponent may sacrifice two nonland, nontoken permanents of their choice. If they don't, you draw two cards.

## Gemrazer
{3}{G} — Creature — Beast — 4/4 — rare
Mutate {1}{G}{G} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Reach, trample
Whenever this creature mutates, destroy target artifact or enchantment an opponent controls.

## Shining Armor
{1}{W} — Artifact — Equipment — common
Flash
When this Equipment enters, attach it to target Knight you control.
Equipped creature gets +0/+2 and has vigilance.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Ravenous Leucrocota
{3}{G} — Creature — Beast — 2/4 — common
Vigilance
{6}{G}: Monstrosity 3. (If this creature isn't monstrous, put three +1/+1 counters on it and it becomes monstrous.)

## Phyrexian Grimoire
{3} — Artifact — Book — rare
{4}, {T}: Target opponent chooses one of the top two cards of your graveyard. Exile that card and put the other one into your hand.

## Distracting Geist // Clever Distraction
{2}{W} — Creature — Spirit // Enchantment — Aura — 2/1 — uncommon
Whenever this creature attacks, tap target creature defending player controls.
Disturb {4}{W} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
Enchanted creature has "Whenever this creature attacks, tap target creature defending player controls."
If Clever Distraction would be put into a graveyard from anywhere, exile it instead.

## Master of Etherium
{2}{U} — Artifact Creature — Vedalken Wizard — */* — rare
Master of Etherium's power and toughness are each equal to the number of artifacts you control.
Other artifact creatures you control get +1/+1.

## Haliya, Guided by Light
{2}{W} — Legendary Creature — Human Soldier — 3/3 — rare
Whenever Haliya or another creature or artifact you control enters, you gain 1 life.
At the beginning of your end step, draw a card if you've gained 3 or more life this turn.
Warp {W} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Noxious Assault
{3}{G}{G} — Sorcery — uncommon
Creatures you control get +2/+2 until end of turn. Whenever a creature blocks this turn, its controller gets a poison counter.

## Obscura Confluence
{1}{W}{U}{B} — Instant — rare
Choose three. You may choose the same mode more than once.
• Until end of turn, target creature loses all abilities and has base power and toughness 1/1.
• Target creature connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)
• Target player returns a creature card from their graveyard to their hand.

## Mending Touch
{G} — Instant — common
Regenerate target creature.

## Celebrate the Harvest
{3}{G} — Sorcery — rare
Search your library for up to X basic land cards, where X is the number of different powers among creatures you control. Put those cards onto the battlefield tapped, then shuffle.

## Mirkwood Elk
{5}{G} — Creature — Elk — 6/6 — rare
Trample
Whenever this creature enters or attacks, return target Elf card from your graveyard to your hand. You gain life equal to that card's power.

## Goblin Lyre
{3} — Artifact — rare
Sacrifice this artifact: Flip a coin. If you win the flip, this artifact deals damage to target opponent or planeswalker equal to the number of creatures you control. If you lose the flip, this artifact deals damage to you equal to the number of creatures that opponent or that planeswalker's controller controls.

## Delif's Cube
{1} — Artifact — rare
{2}, {T}: This turn, when target creature you control attacks and isn't blocked, it assigns no combat damage this turn and you put a cube counter on this artifact.
{2}, Remove a cube counter from this artifact: Regenerate target creature.

## Silkenfist Order
{3}{W}{W} — Creature — Kor Soldier — 3/5 — uncommon
Whenever this creature becomes blocked, untap it.

## Devoted Druid
{1}{G} — Creature — Elf Druid — 0/2 — uncommon
{T}: Add {G}.
Put a -1/-1 counter on this creature: Untap this creature.

## Penregon Strongbull
{2}{R} — Creature — Minotaur — 2/3 — common
{1}, Sacrifice an artifact: This creature gets +1/+1 until end of turn and deals 1 damage to each opponent.

## Gemini Engine
{6} — Artifact Creature — Construct — 3/4 — rare
Whenever this creature attacks, create a colorless Construct artifact creature token named Twin that's attacking. Its power is equal to this creature's power and its toughness is equal to this creature's toughness. Sacrifice the token at end of combat.

## Icefall Regent
{3}{U}{U} — Creature — Dragon — 4/3 — rare
Flying
When this creature enters, tap target creature an opponent controls. That creature doesn't untap during its controller's untap step for as long as you control this creature.
Spells your opponents cast that target this creature cost {2} more to cast.

## Growing Rites of Itlimoc // Itlimoc, Cradle of the Sun
{2}{G} — Legendary Enchantment // Legendary Land — rare
When Growing Rites of Itlimoc enters, look at the top four cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest on the bottom of your library in any order.
At the beginning of your end step, if you control four or more creatures, transform Growing Rites of Itlimoc. // (Transforms from Growing Rites of Itlimoc.)
{T}: Add {G}.
{T}: Add {G} for each creature you control.

## Dapper Shieldmate
{3}{W} — Creature — Human Soldier — 2/2 — common
This creature enters with a shield counter on it. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)
During your turn, this creature gets +2/+0.

## Enduring Victory
{4}{W} — Instant — common
Destroy target attacking or blocking creature. Bolster 1. (Choose a creature with the least toughness among creatures you control and put a +1/+1 counter on it.)

## Fog Elemental
{2}{U} — Creature — Elemental — 4/4 — uncommon
Flying (This creature can't be blocked except by creatures with flying or reach.)
When this creature attacks or blocks, sacrifice it at end of combat.

## Aven Trooper
{3}{W} — Creature — Bird Soldier — 1/1 — common
Flying
{2}{W}, Discard a card: This creature gets +1/+2 until end of turn.

## Culber and Stamets, Star-Crossed
{3}{G} — Legendary Creature — Human Doctor Artificer — 3/4 — uncommon
When Culber and Stamets enter, choose one —
• Put a +1/+1 counter on target creature.
• Add two mana of any one color.

## Venerable Knight
{W} — Creature — Human Knight — 2/1 — uncommon
When this creature dies, put a +1/+1 counter on target Knight you control.

## Stensia Banquet
{2}{R} — Sorcery — common
Stensia Banquet deals damage to target opponent or planeswalker equal to the number of Vampires you control.
Draw a card.

## Invasion of Pyrulea // Gargantuan Slabhorn
{G}{U} — Battle — Siege // Creature — Beast — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, scry 3, then reveal the top card of your library. If it's a land or double-faced card, draw a card. // Trample, ward {2}
Other transformed permanents you control have trample and ward {2}.

## Skarrg Guildmage
{R}{G} — Creature — Human Shaman — 2/2 — uncommon
{R}{G}: Creatures you control gain trample until end of turn.
{1}{R}{G}: Target land you control becomes a 4/4 Elemental creature until end of turn. It's still a land.

## Indestructible Aura
{W} — Instant — common
Prevent all damage that would be dealt to target creature this turn.

## Hyalopterous Lemure
{4}{B} — Creature — Spirit — 4/3 — common
{0}: This creature gets -1/-0 and gains flying until end of turn.

## Twigwalker
{2}{G} — Creature — Insect — 2/2 — uncommon
{1}{G}, Sacrifice this creature: Two target creatures each get +2/+2 until end of turn.

## Flaming Gambit
{X}{R} — Instant — uncommon
Flaming Gambit deals X damage to target player or planeswalker. That player or that planeswalker's controller may choose a creature they control and have Flaming Gambit deal that damage to it instead.
Flashback {X}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Paleoloth
{4}{G}{G} — Creature — Beast — 5/5 — rare
Whenever another creature you control with power 5 or greater enters, you may return target creature card from your graveyard to your hand.

## Whipcorder
{W}{W} — Creature — Human Soldier Rebel — 2/2 — uncommon
{W}, {T}: Tap target creature.
Morph {W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Llanowar Druid
{1}{G} — Creature — Elf Druid — 1/2 — common
{T}, Sacrifice this creature: Untap all Forests.

## Resolute Survivors
{1}{R}{W} — Creature — Human Warrior — 3/3 — uncommon
You may exert this creature as it attacks. (It won't untap during your next untap step.)
Whenever you exert a creature, this creature deals 1 damage to each opponent and you gain 1 life.

## Coastline Chimera
{3}{U} — Creature — Chimera — 1/5 — common
Flying
{1}{W}: This creature can block an additional creature this turn.

## Lim-Dûl's Paladin
{2}{B}{R} — Creature — Human Knight — 0/3 — uncommon
Trample
At the beginning of your upkeep, you may discard a card. If you don't, sacrifice this creature and draw a card.
Whenever this creature becomes blocked, it gets +6/+3 until end of turn.
Whenever this creature attacks and isn't blocked, it assigns no combat damage this turn and defending player loses 4 life.

## Timeless Witness
{2}{G}{G} — Creature — Human Shaman — 2/1 — uncommon
When this creature enters, return target card from your graveyard to your hand.
Eternalize {5}{G}{G} ({5}{G}{G}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Human Shaman with no mana cost. Eternalize only as a sorcery.)

## Toluz, Clever Conductor
{W/U}{U}{U/B} — Legendary Creature — Human Rogue — 3/1 — rare
When Toluz enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
Whenever you discard one or more cards, exile them from your graveyard.
When Toluz dies, put the cards exiled with it into their owner's hand.

## Stirring Honormancer
{2}{W}{W/B}{B} — Creature — Rhino Bard — 4/5 — uncommon
When this creature enters, look at the top X cards of your library, where X is the number of creatures you control. Put one of those cards into your hand and the rest into your graveyard.

## The Book of Exalted Deeds
{W}{W}{W} — Legendary Artifact — Book — mythic
At the beginning of your end step, if you gained 3 or more life this turn, create a 3/3 white Angel creature token with flying.
{W}{W}{W}, {T}, Exile The Book of Exalted Deeds: Put an enlightened counter on target Angel. It gains "You can't lose the game and your opponents can't win the game." Activate only as a sorcery.

## Mishra, Eminent One
{2}{U}{B}{R} — Legendary Creature — Human Artificer — 5/4 — mythic
At the beginning of combat on your turn, create a token that's a copy of target noncreature artifact you control, except its name is Mishra's Warform and it's a 4/4 Construct artifact creature in addition to its other types. It gains haste until end of turn. Sacrifice it at the beginning of the next end step.

## Mindlash Sliver
{B} — Creature — Sliver — 1/1 — common
All Slivers have "{1}, Sacrifice this permanent: Each player discards a card."

## Lithatog
{1}{R}{G} — Creature — Atog — 1/2 — uncommon
Sacrifice an artifact: This creature gets +1/+1 until end of turn.
Sacrifice a land: This creature gets +1/+1 until end of turn.

## Walking Skyscraper
{8} — Artifact Creature — Construct — 8/8 — uncommon
This spell costs {1} less to cast for each modified creature you control. (Equipment, Auras you control, and counters are modifications.)
Trample
This creature has hexproof as long as it's untapped. (It can't be the target of spells or abilities your opponents control.)

## Toph, Hardheaded Teacher
{2}{R}{G} — Legendary Creature — Human Warrior Ally — 3/4 — rare
When Toph enters, you may discard a card. If you do, return target instant or sorcery card from your graveyard to your hand.
Whenever you cast a spell, earthbend 1. If that spell is a Lesson, put an additional +1/+1 counter on that land. (Target land you control becomes a 0/0 creature with haste that's still a land. Put a +1/+1 counter on it. When it dies or is exiled, return it to the battlefield tapped.)

## Jukai Trainee
{1}{G} — Creature — Human Samurai — 2/2 — common
Whenever this creature blocks or becomes blocked, it gets +1/+1 until end of turn.

## Ampryn Tactician
{2}{W}{W} — Creature — Human Soldier — 3/3 — common
When this creature enters, creatures you control get +1/+1 until end of turn.

## Hand of Emrakul
{9} — Creature — Eldrazi — 7/7 — common
You may sacrifice four Eldrazi Spawn rather than pay this spell's mana cost.
Annihilator 1 (Whenever this creature attacks, defending player sacrifices a permanent of their choice.)

## Xorn
{2}{R} — Creature — Elemental — 3/2 — rare
If you would create one or more Treasure tokens, instead create those tokens plus an additional Treasure token.

## Academy Raider
{2}{R} — Creature — Human Warrior — 1/1 — common
Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
Whenever this creature deals combat damage to a player, you may discard a card. If you do, draw a card.

## Haywire Mite
{1} — Artifact Creature — Insect — 1/1 — uncommon
When this creature dies, you gain 2 life.
{G}, Sacrifice this creature: Exile target noncreature artifact or noncreature enchantment.

## Nantuko Tracer
{1}{G} — Creature — Insect Druid — 2/1 — common
When this creature enters, you may put target card from a graveyard on the bottom of its owner's library.

## Tower Above
{2/G}{2/G}{2/G} — Sorcery — uncommon
({2/G} can be paid with any two mana or with {G}. This card's mana value is 6.)
Until end of turn, target creature gets +4/+4 and gains trample, wither, and "When this creature attacks, target creature blocks it this turn if able." (It deals damage to creatures in the form of -1/-1 counters.)

## Magmatic Channeler
{1}{R} — Creature — Human Wizard — 1/3 — rare
As long as there are four or more instant and/or sorcery cards in your graveyard, this creature gets +3/+1.
{T}, Discard a card: Exile the top two cards of your library, then choose one of them. You may play that card this turn.

## Fiendish Duo
{4}{R}{R} — Creature — Devil — 5/5 — mythic
First strike (This creature deals combat damage before creatures without first strike.)
If a source would deal damage to an opponent, it deals double that damage to that player instead.

## Suffocating Blast
{1}{U}{U}{R} — Instant — rare
Counter target spell and Suffocating Blast deals 3 damage to target creature.

## Voyaging Satyr
{1}{G} — Creature — Satyr Druid — 1/2 — common
{T}: Untap target land.

## Gilded Goose
{G} — Creature — Bird — 0/2 — rare
Flying
When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
{1}{G}, {T}: Create a Food token.
{T}, Sacrifice a Food: Add one mana of any color.

## Encrust
{1}{U}{U} — Enchantment — Aura — common
Enchant artifact or creature
Enchanted permanent doesn't untap during its controller's untap step and its activated abilities can't be activated.

## Hunting Kavu
{1}{R}{G} — Creature — Kavu — 2/3 — uncommon
{1}{R}{G}, {T}: Exile this creature and target creature without flying that's attacking you.

## Night Market Guard
{3} — Artifact Creature — Construct — 3/1 — common
This creature can block an additional creature each combat.

## Dwarven Demolition Team
{2}{R} — Creature — Dwarf — 1/1 — uncommon
{T}: Destroy target Wall.

## Tomb of Urami
(no cost) — Legendary Land — rare
{T}: Add {B}. Tomb of Urami deals 1 damage to you if you don't control an Ogre.
{2}{B}{B}, {T}, Sacrifice all lands you control: Create Urami, a legendary 5/5 black Demon Spirit creature token with flying.

## Greta, Sweettooth Scourge
{1}{B}{G} — Legendary Creature — Human Warrior — 3/3 — uncommon
When Greta enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
{G}, Sacrifice a Food: Put a +1/+1 counter on target creature. Activate only as a sorcery.
{1}{B}, Sacrifice a Food: You draw a card and you lose 1 life.

## Beastbond Outcaster
{2}{G} — Creature — Human Druid — 3/3 — uncommon
When this creature enters, if you control a creature with power 4 or greater, draw a card.
Plot {1}{G} (You may pay {1}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Glimmer Seeker
{2}{W} — Creature — Human Survivor — 3/3 — uncommon
Survival — At the beginning of your second main phase, if this creature is tapped, draw a card if you control a Glimmer creature. If you don't control a Glimmer creature, create a 1/1 white Glimmer enchantment creature token.

## Zurzoth, Chaos Rider
{2}{R} — Legendary Creature — Devil — 2/3 — rare
Whenever an opponent draws their first card each turn, if it's not their turn, you create a 1/1 red Devil creature token with "When this token dies, it deals 1 damage to any target."
Whenever one or more Devils you control attack one or more players, you and those players each draw a card, then discard a card at random.

## Atmosphere Surgeon
{1}{U} — Creature — Phyrexian Wizard — 2/1 — uncommon
Whenever you cast a noncreature spell, put an oil counter on this creature.
Remove an oil counter from this creature: Target creature gains flying until end of turn. Activate only as a sorcery.

## Suki, Kyoshi Warrior
{2}{G/W}{G/W} — Legendary Creature — Human Warrior Ally — */4 — uncommon
Suki's power is equal to the number of creatures you control.
Whenever Suki attacks, create a 1/1 white Ally creature token that's tapped and attacking.

## Seaside Haven
(no cost) — Land — uncommon
{T}: Add {C}.
{W}{U}, {T}, Sacrifice a Bird: Draw a card.

## Fire Whip
{1}{R} — Enchantment — Aura — special
Enchant creature you control
Enchanted creature has "{T}: This creature deals 1 damage to any target."
Sacrifice this Aura: It deals 1 damage to any target.

## Kang the Conqueror
{2}{U}{U} — Legendary Creature — Human Villain — 4/5 — mythic
Flying
Power-up — {5}{U}{U}{U}: Put a +1/+1 counter on Kang. Take an extra turn after this one. During that turn, power-up abilities can't be activated. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

## Molten Echoes
{2}{R}{R} — Enchantment — rare
As this enchantment enters, choose a creature type.
Whenever a nontoken creature you control of the chosen type enters, create a token that's a copy of that creature. That token gains haste. Exile it at the beginning of the next end step.

## Hela's Arcanum
{3}{B}{B} — Instant — Arcane — rare
Choose up to five {P} worth of modes. You may choose the same mode more than once.
{P} — Target creature gets +1/+0 and gains deathtouch until end of turn.
{P}{P} — Until end of turn, target creature gains "When this creature dies, return it to the battlefield tapped under its owner's control."
{P}{P}{P} — Destroy each non-Zombie creature with power 3 or less.

## Vile Entomber
{2}{B}{B} — Creature — Zombie Warlock — 2/2 — uncommon
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
When this creature enters, search your library for a card, put that card into your graveyard, then shuffle.

## Condescend
{X}{U} — Instant — uncommon
Counter target spell unless its controller pays {X}. Scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Schismotivate
{1}{U}{R} — Instant — uncommon
Target creature gets +4/+0 until end of turn. Another target creature gets -4/-0 until end of turn.

## Gallowbraid
{3}{B}{B} — Legendary Creature — Phyrexian Horror — 5/5 — rare
Trample
Cumulative upkeep—Pay 1 life. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)

## Jugan, the Rising Star
{3}{G}{G}{G} — Legendary Creature — Dragon Spirit — 5/5 — rare
Flying
When Jugan dies, you may distribute five +1/+1 counters among any number of target creatures.

## Skyknight Squire
{1}{W} — Creature — Cat Scout — 1/1 — rare
Whenever another creature you control enters, put a +1/+1 counter on this creature.
As long as this creature has three or more +1/+1 counters on it, it has flying and is a Knight in addition to its other types.

## Animist's Awakening
{X}{G} — Sorcery — rare
Reveal the top X cards of your library. Put all land cards from among them onto the battlefield tapped and the rest on the bottom of your library in a random order.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, untap those lands.

## Sisters of the Flame
{1}{R}{R} — Creature — Human Shaman — 2/2 — common
{T}: Add {R}.

## Kykar, Wind's Fury
{1}{U}{R}{W} — Legendary Creature — Bird Wizard — 3/3 — rare
Flying
Whenever you cast a noncreature spell, create a 1/1 white Spirit creature token with flying.
Sacrifice a Spirit: Add {R}.

## Sentry Bot
{4}{W} — Artifact Creature — Robot — 2/5 — rare
Flash
This spell costs {1} less to cast for each creature attacking you.
When this creature enters, you get {E} for each creature attacking you.
At the beginning of combat on your turn, you may pay {E}{E}{E}. If you do, put a +1/+1 counter on each creature you control.

## Lightning Shrieker
{4}{R} — Creature — Dragon — 5/5 — common
Flying, trample, haste
At the beginning of the end step, this creature's owner shuffles it into their library.

## Rustmouth Ogre
{4}{R}{R} — Creature — Ogre — 5/4 — uncommon
Whenever this creature deals combat damage to a player, you may destroy target artifact that player controls.

## Concealed Weapon
{1}{R} — Artifact — Equipment — uncommon
Equipped creature gets +3/+0.
Disguise {2}{R} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
When this Equipment is turned face up, attach it to target creature you control.
Equip {1}{R}

## Adéwalé, Breaker of Chains
{1}{U}{B} — Legendary Creature — Human Assassin Pirate — 4/1 — uncommon
When Adéwalé enters, reveal the top six cards of your library. Put an Assassin, Pirate, or Vehicle card from among them into your hand and the rest on the bottom of your library in a random order.
Whenever a Vehicle you control deals combat damage to a player, you may return this card from your graveyard to your hand.

## Academy Loremaster
{U}{U} — Creature — Human Wizard — 2/3 — rare
At the beginning of each player's draw step, that player may draw an additional card. If they do, spells they cast this turn cost {2} more to cast.

## Vinelasher Kudzu
{1}{G} — Creature — Plant — 1/1 — rare
Landfall — Whenever a land you control enters, put a +1/+1 counter on this creature.

## Revered Unicorn
{1}{W} — Creature — Unicorn — 2/3 — uncommon
Cumulative upkeep {1} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
When this creature leaves the battlefield, you gain life equal to the number of age counters on it.

## Capricious Efreet
{4}{R}{R} — Creature — Efreet — 6/4 — rare
At the beginning of your upkeep, choose target nonland permanent you control and up to two target nonland permanents you don't control. Destroy one of them at random.

## Blazing Blade Askari
{2}{R} — Creature — Human Knight — 2/2 — common
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
{2}: This creature becomes colorless until end of turn.

## Oran-Rief Invoker
{1}{G} — Creature — Human Shaman — 2/2 — common
{8}: This creature gets +5/+5 and gains trample until end of turn.

## Punishing Fire
{1}{R} — Instant — uncommon
Punishing Fire deals 2 damage to any target.
Whenever an opponent gains life, you may pay {R}. If you do, return this card from your graveyard to your hand.

## Inner-Flame Igniter
{2}{R} — Creature — Elemental Warrior — 2/2 — common
{2}{R}: Creatures you control get +1/+0 until end of turn. If this is the third time this ability has resolved this turn, creatures you control gain first strike until end of turn.

## Conductive Machete
{4} — Artifact — Equipment — uncommon
When this Equipment enters, manifest dread, then attach this Equipment to that creature. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)
Equipped creature gets +2/+1.
Equip {4}

## Unswerving Sloth
{3}{W}{W} — Creature — Sloth Mount — 5/5 — uncommon
Whenever this creature attacks while saddled, it gains indestructible until end of turn. Untap all creatures you control.
Saddle 4 (Tap any number of other creatures you control with total power 4 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Mortal Obstinacy
{W} — Enchantment — Aura — common
Enchant creature you control
Enchanted creature gets +1/+1.
Whenever enchanted creature deals combat damage to a player, you may sacrifice this Aura. If you do, destroy target enchantment.

## Ambitious Assault
{2}{R} — Instant — common
Creatures you control get +2/+0 until end of turn. If you control a modified creature, draw a card. (Equipment, Auras you control, and counters are modifications.)

## Indomitable Might
{3}{G} — Enchantment — Aura — rare
Flash
Enchant creature
Enchanted creature gets +3/+3.
Enchanted creature's controller may have it assign its combat damage as though it weren't blocked.

## Eager Glyphmage
{3}{W} — Creature — Cat Cleric — 3/3 — common
When this creature enters, create a 1/1 white and black Inkling creature token with flying.

## New Master of Arms
{2}{W} — Creature — Human Soldier — 2/2 — rare
First strike
Prevent all combat damage that would be dealt by blocking creatures that are tapped.
{1}{W}: Tap target creature blocking New Master of Arms.

## Cryptic Annelid
{3}{U} — Creature — Worm Beast — 1/4 — uncommon
When this creature enters, scry 1, then scry 2, then scry 3. (To scry X, look at the top X cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Hermit of the Natterknolls // Lone Wolf of the Natterknolls
{2}{G} — Creature — Human Werewolf // Creature — Werewolf — 2/3 — uncommon
Whenever an opponent casts a spell during your turn, draw a card.
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Whenever an opponent casts a spell during your turn, draw two cards.
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Rent Is Due
{W} — Enchantment — rare
At the beginning of your end step, you may tap two untapped creatures and/or Treasures you control. If you do, draw a card. Otherwise, sacrifice this enchantment.

## Caustic Crawler
{3}{B}{B} — Creature — Insect — 4/3 — uncommon
Landfall — Whenever a land you control enters, you may have target creature get -1/-1 until end of turn.

## Bifurcate
{3}{G} — Sorcery — rare
Search your library for a permanent card with the same name as target nontoken creature, put that card onto the battlefield, then shuffle.

## Artificer Class
{1}{U} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
The first artifact spell you cast each turn costs {1} less to cast.
{1}{U}: Level 2
When this Class becomes level 2, reveal cards from the top of your library until you reveal an artifact card. Put that card into your hand and the rest on the bottom of your library in a random order.
{5}{U}: Level 3
At the beginning of your end step, create a token that's a copy of target artifact you control.

## Eron the Relentless
{3}{R}{R} — Legendary Creature — Human Rogue — 5/2 — special
Haste
{R}{R}{R}: Regenerate Eron.

## Boros Mastiff
{1}{W} — Creature — Dog — 2/2 — common
Battalion — Whenever this creature and at least two other creatures attack, this creature gains lifelink until end of turn. (Damage dealt by a creature with lifelink also causes its controller to gain that much life.)

## Ghoulraiser
{1}{B}{B} — Creature — Zombie — 2/2 — common
When this creature enters, return a Zombie card at random from your graveyard to your hand.

## Loathsome Troll
{3}{G}{G} — Creature — Troll — 6/2 — uncommon
{3}{G}: Roll a d20. Activate only if this card is in your graveyard.
1—9 | Put this card on top of your library.
10—19 | Return this card to your hand.
20 | Return this card to the battlefield tapped.

## Hallowed Respite
{W}{U} — Sorcery — rare
Exile target nonlegendary creature, then return it to the battlefield under its owner's control. If it entered under your control, put a +1/+1 counter on it. Otherwise, tap it.
Flashback {1}{W}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Mishra's Self-Replicator
{5} — Artifact Creature — Assembly-Worker — 2/2 — rare
Whenever you cast a historic spell, you may pay {1}. If you do, create a token that's a copy of this creature. (Artifacts, legendaries, and Sagas are historic.)

## Wall of Resistance
{1}{W} — Creature — Wall — 0/3 — common
Defender (This creature can't attack.)
Flying
At the beginning of each end step, if this creature was dealt damage this turn, put a +0/+1 counter on it.

## Cleansing Beam
{4}{R} — Instant — uncommon
Radiance — Cleansing Beam deals 2 damage to target creature and each other creature that shares a color with it.

## Arcbound Shikari
{1}{R}{W} — Artifact Creature — Cat Soldier — 0/0 — uncommon
First strike
When this creature enters, put a +1/+1 counter on each other artifact creature you control.
Modular 2 (This creature enters with two +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

## Scrapyard Recombiner
{3} — Artifact Creature — Construct — 0/0 — rare
Modular 2 (This creature enters with two +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)
{T}, Sacrifice an artifact: Search your library for a Construct card, reveal it, put it into your hand, then shuffle.

## Platinum Emperion
{8} — Artifact Creature — Golem — 8/8 — mythic
Your life total can't change. (You can't gain or lose life. You can't pay any amount of life except 0.)

## Chimeric Staff
{4} — Artifact — rare
{X}: This artifact becomes an X/X Construct artifact creature until end of turn.

## Barbarian Riftcutter
{4}{R} — Creature — Human Barbarian — 3/3 — common
{R}, Sacrifice this creature: Destroy target land.

## Citadel Siege
{2}{W}{W} — Enchantment — rare
As this enchantment enters, choose Khans or Dragons.
• Khans — At the beginning of combat on your turn, put two +1/+1 counters on target creature you control.
• Dragons — At the beginning of combat on each opponent's turn, tap target creature that player controls.

## Ghost, Spectral Saboteur
{2}{U/B} — Legendary Creature — Human Rogue Villain — 2/2 — uncommon
Flash
Intangibility — Ghost can't be blocked.

## Bellowing Fiend
{4}{B} — Creature — Spirit — 3/3 — rare
Flying
Whenever this creature deals damage to a creature, this creature deals 3 damage to that creature's controller and 3 damage to you.

## Imotekh the Stormlord
{2}{B}{B} — Legendary Artifact Creature — Necron — 3/3 — mythic
Phaeron — Whenever one or more artifact cards leave your graveyard, create two 2/2 black Necron Warrior artifact creature tokens.
Grand Strategist — At the beginning of combat on your turn, another target artifact creature you control gets +2/+2 and gains menace until end of turn.

## Burning-Tree Emissary
{R/G}{R/G} — Creature — Human Shaman — 2/2 — common
When this creature enters, add {R}{G}.

## Ethereal Forager
{4}{U}{U} — Creature — Elemental Whale — 3/3 — rare
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Flying
Whenever this creature attacks, you may return an instant or sorcery card exiled with this creature to its owner's hand.

## Super Suit
{1}{U} — Artifact — Equipment — common
Flash
When this Equipment enters, attach it to target creature you control. Untap that creature.
Equipped creature gets +1/+2.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Goldmaw Champion
{2}{W} — Creature — Dwarf Warrior — 2/3 — common
Boast — {1}{W}: Tap target creature. (Activate only if this creature attacked this turn and only once each turn.)

## Oppressive Will
{2}{U} — Instant — common
Counter target spell unless its controller pays {1} for each card in your hand.

## Bladed Ambassador
{1}{W} — Creature — Phyrexian Soldier — 3/1 — uncommon
This creature enters with an oil counter on it.
{1}, Remove an oil counter from this creature: This creature gains indestructible until end of turn.

## Draconic Disciple
{1}{R}{G} — Creature — Human Shaman — 2/2 — uncommon
{T}: Add one mana of any color.
{7}, {T}, Sacrifice this creature: Create a 5/5 red Dragon creature token with flying.

## Crypt Ghast
{3}{B} — Creature — Spirit — 2/2 — rare
Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)
Whenever you tap a Swamp for mana, add an additional {B}.

## Vectis Gloves
{2} — Artifact — Equipment — uncommon
Equipped creature gets +2/+0 and has artifact landwalk. (It can't be blocked as long as defending player controls an artifact land.)
Equip {2}

## Boros Locket
{3} — Artifact — common
{T}: Add {R} or {W}.
{R/W}{R/W}{R/W}{R/W}, {T}, Sacrifice this artifact: Draw two cards.

## Aether Meltdown
{1}{U} — Enchantment — Aura — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Enchant creature or Vehicle
When this Aura enters, you get {E}{E} (two energy counters).
Enchanted creature gets -4/-0.

## Banishing Slash
{W}{W} — Sorcery — uncommon
Destroy up to one target artifact, enchantment, or tapped creature. Then if you control an artifact and an enchantment, create a 2/2 white Samurai creature token with vigilance.

## Ulvenwald Mysteries
{2}{G} — Enchantment — uncommon
Whenever a nontoken creature you control dies, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Whenever you sacrifice a Clue, create a 1/1 white Human Soldier creature token.

## Izzet Chemister
{2}{R} — Creature — Goblin Wizard — 1/3 — rare
Haste
{R}, {T}: Exile target instant or sorcery card from your graveyard.
{1}{R}, {T}, Sacrifice this creature: Cast any number of cards exiled with this creature without paying their mana costs.

## River Song
{1}{U}{R} — Legendary Creature — Human Time Lord Rogue — 2/2 — rare
Meet in Reverse — You draw cards from the bottom of your library rather than the top.
Spoilers — Whenever an opponent scries, surveils, or searches their library, put a +1/+1 counter on River Song. Then River Song deals damage to that player equal to its power.

## Seafloor Debris
(no cost) — Land — common
This land enters tapped.
{T}: Add {U}.
{T}, Sacrifice this land: Add one mana of any color.

## Go-Shintai of Hidden Cruelty
{3}{B} — Legendary Enchantment Creature — Shrine — 2/2 — uncommon
Deathtouch
At the beginning of your end step, you may pay {1}. When you do, destroy target creature with toughness X or less, where X is the number of Shrines you control.

## Mesmerizing Benthid
{3}{U}{U} — Creature — Octopus — 4/5 — mythic
When this creature enters, create two 0/2 blue Illusion creature tokens with "Whenever this token blocks a creature, that creature doesn't untap during its controller's next untap step."
This creature has hexproof as long as you control an Illusion.

## Sea Hag // Aquatic Ingress
{4}{U} // {2}{U} — Creature — Hag // Instant — Adventure — 3/5 — common
When this creature enters, creatures your opponents control get -4/-0 until end of turn. // Up to two target creatures each get +1/+0 until end of turn and can't be blocked this turn. (Then exile this card. You may cast the creature later from exile.)

## Etali, Primal Storm
{4}{R}{R} — Legendary Creature — Elder Dinosaur — 6/6 — rare
Whenever Etali attacks, exile the top card of each player's library, then you may cast any number of spells from among those cards without paying their mana costs.

## Sphere Grid
{1}{G} — Enchantment — rare
Whenever a creature you control deals combat damage to a player, put a +1/+1 counter on that creature.
Unlock Ability — Creatures you control with +1/+1 counters on them have reach and trample.

## Stangg, Echo Warrior
{2}{R}{G} — Legendary Creature — Human Warrior — 3/4 — rare
Whenever Stangg attacks, create Stangg Twin, a legendary 3/4 red and green Human Warrior creature token. It enters tapped and attacking. For each Aura and Equipment attached to Stangg, create a token that's a copy of it attached to Stangg Twin. Sacrifice all tokens created this way at the beginning of the next end step.

## Sigarda's Imprisonment
{2}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block.
{4}{W}: Exile enchanted creature. Create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

## Bag of Tricks
{1}{G} — Artifact — rare
{4}{G}, {T}: Roll a d8. Reveal cards from the top of your library until you reveal a creature card with mana value equal to the result. Put that card onto the battlefield and the rest on the bottom of your library in a random order.

## Stalwart Valkyrie
{3}{W} — Creature — Angel Warrior — 3/2 — common
You may pay {1}{W} and exile a creature card from your graveyard rather than pay this spell's mana cost.
Flying

## Intrepid Adversary
{1}{W} — Creature — Human Scout — 3/1 — mythic
Lifelink
When this creature enters, you may pay {1}{W} any number of times. When you pay this cost one or more times, put that many valor counters on this creature.
Creatures you control get +1/+1 for each valor counter on this creature.

## Touch the Spirit Realm
{2}{W} — Enchantment — uncommon
When this enchantment enters, exile up to one target artifact or creature until this enchantment leaves the battlefield.
Channel — {1}{W}, Discard this card: Exile target artifact or creature. Return it to the battlefield under its owner's control at the beginning of the next end step.

## Vona, Butcher of Magan
{3}{W}{B} — Legendary Creature — Vampire Knight — 4/4 — mythic
Vigilance, lifelink
{T}, Pay 7 life: Destroy target nonland permanent. Activate only during your turn.

## Goblin Rally
{3}{R}{R} — Sorcery — uncommon
Create four 1/1 red Goblin creature tokens.

## Give In to Violence
{1}{B} — Instant — common
Target creature gets +2/+2 and gains lifelink until end of turn.

## Unholy Hunger
{3}{B}{B} — Instant — common
Destroy target creature.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, you gain 2 life.

## Mai, Jaded Edge
{1}{R} — Legendary Creature — Human Noble — 1/3 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Exhaust — {3}: Put a double strike counter on Mai. (Activate each exhaust ability only once.)

## Combine Guildmage
{G}{U} — Creature — Merfolk Wizard — 2/2 — uncommon
{1}{G}, {T}: This turn, each creature you control enters with an additional +1/+1 counter on it.
{1}{U}, {T}: Move a +1/+1 counter from target creature you control onto another target creature you control.
