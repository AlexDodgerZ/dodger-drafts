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

## Underworld Dreams
{B}{B}{B} — Enchantment — uncommon
Whenever an opponent draws a card, this enchantment deals 1 damage to that player.

## Nantuko Cultivator
{3}{G} — Creature — Insect Druid — 2/2 — uncommon
When this creature enters, you may discard any number of land cards. Put that many +1/+1 counters on this creature and draw that many cards.

## Lindblum, Industrial Regency // Mage Siege
{2}{R} — Land — Town // Instant — Adventure — rare
This land enters tapped.
{T}: Add {R}. // Create a 0/1 black Wizard creature token with "Whenever you cast a noncreature spell, this token deals 1 damage to each opponent."

## Devil's Play
{X}{R} — Sorcery — rare
Devil's Play deals X damage to any target.
Flashback {X}{R}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Pygmy Kavu
{3}{G} — Creature — Kavu — 1/2 — common
When this creature enters, draw a card for each black creature your opponents control.

## Jalira, Master Polymorphist
{3}{U} — Legendary Creature — Human Wizard — 2/2 — uncommon
{2}{U}, {T}, Sacrifice another creature: Reveal cards from the top of your library until you reveal a nonlegendary creature card. Put that card onto the battlefield and the rest on the bottom of your library in a random order.

## Twin-Silk Spider
{2}{G} — Creature — Spider — 1/2 — common
Reach
When this creature enters, create a 1/2 green Spider creature token with reach.

## Goblin Boom Keg
{4} — Artifact — uncommon
At the beginning of your upkeep, sacrifice this artifact.
When this artifact is put into a graveyard from the battlefield, it deals 3 damage to any target.

## Shinestriker
{4}{U}{U} — Creature — Elemental — 3/3 — uncommon
Flying
Vivid — When this creature enters, draw cards equal to the number of colors among permanents you control.

## Azami, Lady of Scrolls
{2}{U}{U}{U} — Legendary Creature — Human Wizard — 0/2 — rare
Tap an untapped Wizard you control: Draw a card.

## Right of Vengeance
{3}{W} — Instant — rare
Until end of turn, whenever a creature deals combat damage to you, destroy that creature and create a 2/1 red Klingon Warrior creature token with haste.

## Messenger Hawk
{2}{U/B} — Creature — Bird Scout — 1/2 — common
Flying
When this creature enters, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")
This creature gets +2/+0 as long as you've drawn two or more cards this turn.

## Irreverent Revelers
{2}{R} — Creature — Satyr — 2/2 — common
When this creature enters, choose one —
• Destroy target artifact.
• This creature gains haste until end of turn.

## Glitch Interpreter
{2}{U} — Creature — Human Wizard — 2/3 — rare
When this creature enters, if you control no face-down permanents, return this creature to its owner's hand and manifest dread.
Whenever one or more colorless creatures you control deal combat damage to a player, draw a card.

## Warcry Phoenix
{3}{R} — Creature — Phoenix — 2/2 — uncommon
Flying, haste
Whenever you attack with three or more creatures, you may pay {2}{R}. If you do, return this card from your graveyard to the battlefield tapped and attacking.

## Parasitic Strix
{2}{U} — Artifact Creature — Bird — 2/2 — common
Flying
When this creature enters, if you control a black permanent, target player loses 2 life and you gain 2 life.

## Jungle Creeper
{1}{B}{G} — Creature — Elemental — 3/3 — uncommon
{3}{B}{G}: Return this card from your graveyard to your hand.

## Dying Wish
{1}{B} — Enchantment — Aura — uncommon
Enchant creature you control
When enchanted creature dies, target player loses X life and you gain X life, where X is its power.

## Senate Guildmage
{W}{U} — Creature — Human Wizard — 2/2 — uncommon
{W}, {T}: You gain 2 life.
{U}, {T}: Draw a card, then discard a card.

## Stone Haven Medic
{1}{W} — Creature — Kor Cleric — 1/3 — common
{W}, {T}: You gain 1 life.

## Maniacal Rage
{1}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2 and can't block.

## Skystinger
{2}{G} — Creature — Insect Warrior — 3/3 — common
Reach
Whenever this creature blocks a creature with flying, this creature gets +5/+0 until end of turn.

## Hologram Stalker
{4}{G}{G} — Creature — Hirogen Warrior — 2/2 — uncommon
When this creature enters, return target permanent card from your graveyard to your hand.
Whenever a card leaves your graveyard, create a 3/3 colorless Illusion artifact creature token. This ability triggers only once each turn.

## Shorikai, Genesis Engine
{2}{W}{U} — Legendary Artifact — Vehicle — 8/8 — mythic
{1}, {T}: Draw two cards, then discard a card. Create a 1/1 colorless Pilot creature token with "This token crews Vehicles as though its power were 2 greater."
Crew 8 (Tap any number of creatures you control with total power 8 or more: This Vehicle becomes an artifact creature until end of turn.)

## Starscape Cleric
{1}{B} — Creature — Bat Cleric — 2/1 — uncommon
Offspring {2}{B} (You may pay an additional {2}{B} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
Flying
This creature can't block.
Whenever you gain life, each opponent loses 1 life.

## Reckless Stormseeker // Storm-Charged Slasher
{2}{R} — Creature — Human Werewolf // Creature — Werewolf — 2/3 — rare
At the beginning of combat on your turn, target creature you control gets +1/+0 and gains haste until end of turn.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // At the beginning of combat on your turn, target creature you control gets +2/+0 and gains trample and haste until end of turn.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Tarrian's Journal // The Tomb of Aclazotz
{1}{B} — Legendary Artifact — Book // Legendary Land — Cave — rare
{T}, Sacrifice another artifact or creature: Draw a card. Activate only as a sorcery.
{2}, {T}, Discard your hand: Transform Tarrian's Journal. // (Transforms from Tarrian's Journal.)
{T}: Add {B}.
{T}: You may cast a creature spell from your graveyard this turn. If you do, it enters with a finality counter on it and is a Vampire in addition to its other types. (If a creature with a finality counter on it would die, exile it instead.)

## Landbind Ritual
{3}{W}{W} — Sorcery — uncommon
You gain 2 life for each Plains you control.

## Fungal Rebirth
{2}{G} — Instant — uncommon
Return target permanent card from your graveyard to your hand. If a creature died this turn, create two 1/1 green Saproling creature tokens.

## Playful Shove
{1}{R} — Sorcery — uncommon
Playful Shove deals 1 damage to any target.
Draw a card.

## Silvanus's Invoker
{2}{G} — Creature — Dragon Druid — 3/2 — common
Conjure Elemental — {8}: Untap target land you control. It becomes an 8/8 Elemental creature with trample and haste until end of turn. It's still a land.

## Dovin's Veto
{W}{U} — Instant — uncommon
This spell can't be countered.
Counter target noncreature spell.

## False Cure
{B}{B} — Instant — rare
Until end of turn, whenever a player gains life, that player loses 2 life for each 1 life they gained.

## Sorin, Grim Nemesis
{4}{W}{B} — Legendary Planeswalker — Sorin — mythic
+1: Reveal the top card of your library and put that card into your hand. Each opponent loses life equal to its mana value.
−X: Sorin deals X damage to target creature or planeswalker and you gain X life.
−9: Create a number of 1/1 black Vampire Knight creature tokens with lifelink equal to the highest life total among all players.

## False Peace
{W} — Sorcery — uncommon
Target player skips all combat phases of their next turn.

## Battlewand Oak
{2}{G} — Creature — Treefolk Warrior — 1/3 — common
Whenever a Forest you control enters, this creature gets +2/+2 until end of turn.
Whenever you cast a Treefolk spell, this creature gets +2/+2 until end of turn.

## Knight of the Stampede
{3}{G} — Creature — Human Knight — 2/4 — common
Dinosaur spells you cast cost {2} less to cast.

## Essence Backlash
{2}{U}{R} — Instant — common
Counter target creature spell. Essence Backlash deals damage equal to that spell's power to its controller.

## Illusion Spinners
{4}{U} — Creature — Faerie Wizard — 4/3 — uncommon
You may cast this spell as though it had flash if you control a Faerie.
Flying
This creature has hexproof as long as it's untapped. (It can't be the target of spells or abilities your opponents control.)

## Thrakkus the Butcher
{3}{R}{G} — Legendary Creature — Dragon Peasant — 3/4 — uncommon
Trample
Whenever Thrakkus attacks, double the power of each Dragon you control until end of turn.

## Scrap Compactor
{1} — Artifact — common
{3}, {T}, Sacrifice this artifact: It deals 3 damage to target creature.
{6}, {T}, Sacrifice this artifact: Destroy target creature or Vehicle.

## Spotcycle Scouter
{1}{W} — Artifact — Vehicle — 3/2 — common
When this Vehicle enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Cauldron Familiar
{B} — Creature — Cat — 1/1 — common
When this creature enters, each opponent loses 1 life and you gain 1 life.
Sacrifice a Food: Return this card from your graveyard to the battlefield.

## Tarmogoyf
{1}{G} — Creature — Lhurgoyf — */1+* — mythic
Tarmogoyf's power is equal to the number of card types among cards in all graveyards and its toughness is equal to that number plus 1.

## Warleader's Helix
{2}{R}{W} — Instant — uncommon
Warleader's Helix deals 4 damage to any target and you gain 4 life.

## Everbark Shaman
{4}{G} — Creature — Treefolk Shaman — 3/5 — common
{T}, Exile a Treefolk card from your graveyard: Search your library for up to two Forest cards, put them onto the battlefield tapped, then shuffle.

## Wretched Doll
{1}{B} — Artifact Creature — Toy — 3/1 — uncommon
{B}, {T}: Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

## Mabel, Bitter Recluse
{B} — Legendary Creature — Mouse Warlock — 1/1 — uncommon
Deathtouch
When Mabel enters, remove up to three counters from another target creature or planeswalker.

## Glorfindel, Dauntless Rescuer
{2}{G} — Legendary Creature — Elf Noble — 3/2 — uncommon
Whenever you scry, choose one and Glorfindel gets +1/+1 until end of turn.
• Glorfindel must be blocked this turn if able.
• Glorfindel can't be blocked by more than one creature each combat this turn.

## Armory of Iroas
{2} — Artifact — Equipment — common
Whenever equipped creature attacks, put a +1/+1 counter on it.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Counterflux
{U}{U}{R} — Instant — rare
This spell can't be countered.
Counter target spell you don't control.
Overload {1}{U}{U}{R} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Asmoranomardicadaistinaculdacar
(no cost) — Legendary Creature — Human Wizard — 3/3 — rare
As long as you've discarded a card this turn, you may pay {B/R} to cast this spell.
When Asmoranomardicadaistinaculdacar enters, you may search your library for a card named The Underworld Cookbook, reveal it, put it into your hand, then shuffle.
Sacrifice two Foods: Target creature deals 6 damage to itself.

## Body of Research
{G}{G}{G}{U}{U}{U} — Sorcery — mythic
Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it, where X is the number of cards in your library.

## Obliterate
{6}{R}{R} — Sorcery — rare
This spell can't be countered.
Destroy all artifacts, creatures, and lands. They can't be regenerated.

## Captivating Glance
{2}{U} — Enchantment — Aura — uncommon
Enchant creature
At the beginning of your end step, clash with an opponent. If you win, gain control of enchanted creature. Otherwise, that player gains control of enchanted creature. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Orzhov Signet
{2} — Artifact — common
{1}, {T}: Add {W}{B}.

## The Fourteenth Doctor
{R/G}{W}{U} — Legendary Creature — Time Lord Doctor — 3/4 — rare
When you cast this spell, reveal the top fourteen cards of your library. Put all Doctor cards revealed this way into your graveyard and the rest on the bottom of your library in a random order.
You may have The Fourteenth Doctor enter as a copy of a Doctor card in your graveyard that was put there from your library this turn. If you do, it gains haste until end of turn.

## Javelin of Lightning
{1}{R} — Artifact — Equipment — common
Flash
When this Equipment enters, attach it to target creature you control.
During your turn, equipped creature gets +2/+0 and has first strike.
Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

## Eusocial Engineering
{3}{G}{G} — Enchantment — uncommon
Landfall — Whenever a land you control enters, create a 2/2 colorless Robot artifact creature token.
Warp {1}{G} (You may cast this card from your hand for its warp cost. Exile this enchantment at the beginning of the next end step, then you may cast it from exile on a later turn.)

## King's Assassin
{1}{B}{B} — Creature — Human Assassin — 1/1 — rare
{T}: Destroy target tapped creature. Activate only during your turn, before attackers are declared.

## Stasis Snare
{1}{W}{W} — Enchantment — uncommon
Flash (You may cast this spell any time you could cast an instant.)
When this enchantment enters, exile target creature an opponent controls until this enchantment leaves the battlefield.

## Razormane Masticore
{5} — Artifact Creature — Masticore — 5/5 — rare
First strike (This creature deals combat damage before creatures without first strike.)
At the beginning of your upkeep, sacrifice this creature unless you discard a card.
At the beginning of your draw step, you may have this creature deal 3 damage to target creature.

## Conciliator's Duelist
{W}{W}{B}{B} — Creature — Kor Warlock — 4/3 — rare
When this creature enters, draw a card. Each player loses 1 life.
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, exile up to one target creature. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Chain Lightning
{R} — Sorcery — common
Chain Lightning deals 3 damage to any target. Then that player or that permanent's controller may pay {R}{R}. If the player does, they may copy this spell and may choose a new target for that copy.

## Vorinclex, Voice of Hunger
{6}{G}{G} — Legendary Creature — Phyrexian Praetor — 7/6 — mythic
Trample
Whenever you tap a land for mana, add one mana of any type that land produced.
Whenever an opponent taps a land for mana, that land doesn't untap during its controller's next untap step.

## Roll-Roll-Roll-Roll
{2}{U} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I, II, III, IV — Exile up to one target creature or land you control. If you do, return it to the battlefield under its owner's control at the beginning of the next end step.

## Bitter Triumph
{1}{B} — Instant — uncommon
As an additional cost to cast this spell, discard a card or pay 3 life.
Destroy target creature or planeswalker.

## Sol Ring
{1} — Artifact — uncommon
{T}: Add {C}{C}.

## Phantom Warrior
{1}{U}{U} — Creature — Illusion Warrior — 2/2 — common
This creature can't be blocked.

## Rishadan Brigand
{4}{U} — Creature — Human Pirate — 3/2 — rare
Flying
When this creature enters, each opponent sacrifices a permanent of their choice unless they pay {3}.
This creature can block only creatures with flying.

## River Kelpie
{3}{U}{U} — Creature — Beast — 3/3 — rare
Whenever this creature or another permanent enters from a graveyard, draw a card.
Whenever a player casts a spell from a graveyard, draw a card.
Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Dogpile
{3}{R} — Instant — common
Dogpile deals damage to any target equal to the number of attacking creatures you control.

## Gravegouger
{2}{B} — Creature — Nightmare Horror — 2/2 — common
When this creature enters, exile up to two target cards from a single graveyard.
When this creature leaves the battlefield, return the exiled cards to their owner's graveyard.

## Rootrider Faun
{1}{G} — Creature — Satyr Scout — 1/3 — common
{T}: Add {G}.
{1}, {T}: Add one mana of any color.

## Razzle-Dazzler
{1}{U} — Creature — Human Wizard — 1/2 — common
Whenever you cast your second spell each turn, put a +1/+1 counter on this creature. It can't be blocked this turn.

## Leinore, Autumn Sovereign
{2}{G}{W} — Legendary Creature — Human Noble — 0/4 — mythic
Coven — At the beginning of combat on your turn, put a +1/+1 counter on up to one target creature you control. Then if you control three or more creatures with different powers, draw a card.

## Sculpting Steel
{3} — Artifact — rare
You may have this artifact enter as a copy of any artifact on the battlefield.

## Stonesplitter Bolt
{X}{R} — Instant — uncommon
Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
Stonesplitter Bolt deals X damage to target creature or planeswalker. If this spell was bargained, it deals twice X damage to that permanent instead.

## Infernal Rebirth
{3}{B} — Instant — common
Return one or two target creature cards from your graveyard to your hand.
Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Odunos River Trawler
{2}{B} — Creature — Zombie — 2/2 — uncommon
When this creature enters, return target enchantment creature card from your graveyard to your hand.
{W}, Sacrifice this creature: Return target enchantment creature card from your graveyard to your hand.

## Peacewalker Colossus
{3} — Artifact — Vehicle — 6/6 — rare
{1}{W}: Another target Vehicle you control becomes an artifact creature until end of turn.
Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

## Waterspout Warden
{2}{U} — Creature — Frog Soldier — 3/2 — common
Whenever this creature attacks, if another creature entered the battlefield under your control this turn, this creature gains flying until end of turn.

## Grafted Growth
{2}{G} — Enchantment — Aura — common
Enchant land
When this Aura enters, put a +1/+1 counter on target creature or Vehicle you control.
Enchanted land has "{T}: Add two mana of any one color."

## Mystic Veil
{1}{U} — Enchantment — Aura — common
You may cast this spell as though it had flash. If you cast it any time a sorcery couldn't have been cast, the controller of the permanent it becomes sacrifices it at the beginning of the next cleanup step.
Enchant creature
Enchanted creature has shroud. (It can't be the target of spells or abilities.)

## Kruphix, God of Horizons
{3}{G}{U} — Legendary Enchantment Creature — God — 4/7 — mythic
Indestructible
As long as your devotion to green and blue is less than seven, Kruphix isn't a creature.
You have no maximum hand size.
If you would lose unspent mana, that mana becomes colorless instead.

## U.S.S. Enterprise-D, Galaxy-Class
{3} — Legendary Artifact — Spacecraft — 4/5 — rare
Whenever one or more charge counters are put on U.S.S. Enterprise-D for the first time each turn, exile the top card of your library. You may play that card this turn.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 7+.)
7+ | Flying, vigilance

## Run Amok
{1}{R} — Instant — common
Target attacking creature gets +3/+3 and gains trample until end of turn.

## Scourge of Fleets
{5}{U}{U} — Creature — Kraken — 6/6 — rare
When this creature enters, return each creature your opponents control with toughness X or less to its owner's hand, where X is the number of Islands you control.

## Hand of Vecna
{3} — Legendary Artifact — Equipment — rare
At the beginning of combat on your turn, equipped creature or a creature you control named Vecna gets +X/+X until end of turn, where X is the number of cards in your hand.
Equip—Pay 1 life for each card in your hand.
Equip {2}

## Angrath, the Flame-Chained
{3}{B}{R} — Legendary Planeswalker — Angrath — mythic
+1: Each opponent discards a card and loses 2 life.
−3: Gain control of target creature until end of turn. Untap it. It gains haste until end of turn. Sacrifice it at the beginning of the next end step if it has mana value 3 or less.
−8: Each opponent loses life equal to the number of cards in their graveyard.

## Ognis, the Dragon's Lash
{1}{B/R}{R}{R/G} — Legendary Creature — Lizard Warrior — 3/3 — rare
Haste
Whenever a creature you control with haste attacks, create a tapped Treasure token.

## Spectrum Sentinel
{1} — Artifact Creature — Soldier — 1/2 — uncommon
Protection from multicolored (This creature can't be blocked, targeted, dealt damage, enchanted, or equipped by anything multicolored.)
Whenever a nonbasic land an opponent controls enters, you gain 1 life.

## Marauding Knight
{2}{B}{B} — Creature — Phyrexian Zombie Knight — 2/2 — rare
Protection from white
This creature gets +1/+1 for each Plains your opponents control.

## Spiritual Focus
{1}{W} — Enchantment — rare
Whenever a spell or ability an opponent controls causes you to discard a card, you gain 2 life and you may draw a card.

## Flickerwisp
{1}{W}{W} — Creature — Elemental — 3/1 — uncommon
Flying
When this creature enters, exile another target permanent. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Eternal Witness
{1}{G}{G} — Creature — Human Shaman — 2/1 — uncommon
When this creature enters, you may return target card from your graveyard to your hand.

## Leafkin Avenger
{2}{R}{G} — Creature — Elemental Druid — 4/3 — uncommon
{T}: Add {G} for each creature with power 4 or greater you control.
{7}{R}: This creature deals damage equal to its power to target player or planeswalker.

## Kami of Industry
{4}{R} — Creature — Spirit — 3/6 — common
When this creature enters, return target artifact card with mana value 3 or less from your graveyard to the battlefield. It gains haste. Sacrifice it at the beginning of the next end step.

## Cathar Commando
{1}{W} — Creature — Human Soldier — 3/1 — common
Flash
{1}, Sacrifice this creature: Destroy target artifact or enchantment.

## Deadly Plot
{3}{B} — Instant — uncommon
Choose one —
• Destroy target creature or planeswalker.
• Return target Zombie creature card from your graveyard to the battlefield tapped.

## Remember the Fallen
{2}{W} — Sorcery — common
Choose one or both —
• Return target creature card from your graveyard to your hand.
• Return target artifact card from your graveyard to your hand.

## Bribe Taker
{5}{G} — Creature — Rhino Warrior — 6/6 — rare
Trample
When this creature enters, for each kind of counter on permanents you control, you may put your choice of a +1/+1 counter or a counter of that kind on this creature.

## Chronatog
{1}{U} — Creature — Atog — 1/2 — rare
{0}: This creature gets +3/+3 until end of turn. You skip your next turn. Activate only once each turn.

## Dune Drifter
{X}{W}{B} — Artifact — Vehicle — 3/3 — uncommon
When this Vehicle enters, return target artifact or creature card with mana value X or less from your graveyard to the battlefield.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Domesticated Hydra
{2}{G}{G} — Creature — Hydra — 3/3 — uncommon
{X}{G}{G}{G}: Monstrosity X. (If this creature isn't monstrous, put X +1/+1 counters on it and it becomes monstrous.)
As long as this creature is monstrous, it has trample.

## Deny the Divine
{2}{U} — Instant — common
Counter target creature or enchantment spell. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.

## Lowland Oaf
{3}{R} — Creature — Giant Warrior — 3/3 — common
{T}: Target Goblin creature you control gets +1/+0 and gains flying until end of turn. Sacrifice that creature at the beginning of the next end step.

## Craig Boone, Novac Guard
{1}{R}{W} — Legendary Creature — Human Soldier — 3/3 — uncommon
Reach, lifelink
One for My Baby — Whenever you attack with two or more creatures, put two quest counters on Craig Boone. When you do, Craig Boone deals damage equal to the number of quest counters on it to up to one target creature unless that creature's controller has Craig Boone deal that much damage to them.

## Pheres-Band Brawler
{4}{G}{G} — Creature — Centaur Warrior — 4/4 — uncommon
When this creature enters, it fights up to one target creature you don't control. (Each deals damage equal to its power to the other.)

## Zimone's Hypothesis
{3}{U}{U} — Instant — rare
You may put a +1/+1 counter on a creature. Then choose odd or even. Return each creature with power of the chosen quality to its owner's hand. (Zero is even.)

## Jungle Wayfinder
{2}{G} — Creature — Elf Warrior — 3/3 — common
When this creature enters, each player may search their library for a basic land card, reveal it, put it into their hand, then shuffle.

## Gate Smasher
{3} — Artifact — Equipment — uncommon
This Equipment can be attached only to a creature with toughness 4 or greater.
Equipped creature gets +3/+0 and has trample.
Equip {3}

## Crystal Carapace
{3}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +3/+3 and has ward {2}.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Strength of Solidarity
{G} — Sorcery — common
Choose target creature you control. Put a +1/+1 counter on it for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

## The Seriema
{1}{W}{W} — Legendary Artifact — Spacecraft — 5/5 — rare
When The Seriema enters, search your library for a legendary creature card, reveal it, put it into your hand, then shuffle.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 7+.)
7+ | Flying
Other tapped legendary creatures you control have indestructible.

## Near-Death Experience
{2}{W}{W}{W} — Enchantment — rare
At the beginning of your upkeep, if you have exactly 1 life, you win the game.

## Detective of the Month
{2}{U} — Creature — Human Detective — 2/3 — rare
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
As long as you have the city's blessing, Detectives you control can't be blocked.
Whenever you draw your second card each turn, create a 2/2 white and blue Detective creature token.

## Skirk Alarmist
{1}{R} — Creature — Human Wizard — 1/2 — rare
Haste
{T}: Turn target face-down creature you control face up. At the beginning of the next end step, sacrifice it.

## Abhorrent Oculus
{2}{U} — Creature — Eye — 5/5 — mythic
As an additional cost to cast this spell, exile six cards from your graveyard.
Flying
At the beginning of each opponent's upkeep, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

## Pirate Peddlers
{2}{B} — Creature — Human Pirate — 2/2 — common
Deathtouch
Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.

## Singer of Swift Rivers
{1}{G}{U} — Creature — Merfolk Shaman — 3/2 — rare
Flash
When this creature enters, put a shield counter on another target creature you control. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)
You may cast Merfolk spells as though they had flash.

## Ice Magic
{1}{U} — Instant — common
Tiered (Choose one additional cost.)
• Blizzard — {0} — Return target creature to its owner's hand.
• Blizzara — {2} — Target creature's owner puts it on their choice of the top or bottom of their library.
• Blizzaga — {5}{U} — Target creature's owner shuffles it into their library.

## Chandra, Dressed to Kill
{1}{R}{R} — Legendary Planeswalker — Chandra — mythic
+1: Add {R}. Chandra deals 1 damage to up to one target player or planeswalker.
+1: Exile the top card of your library. If it's red, you may cast it this turn.
−7: Exile the top five cards of your library. You may cast red spells from among them this turn. You get an emblem with "Whenever you cast a red spell, this emblem deals X damage to any target, where X is the amount of mana spent to cast that spell."

## Self-Assembler
{5} — Artifact Creature — Assembly-Worker — 4/4 — common
When this creature enters, you may search your library for an Assembly-Worker creature card, reveal it, put it into your hand, then shuffle.

## High Fae Negotiator
{3}{B}{B} — Creature — Faerie Warlock — 3/5 — uncommon
Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
Flying
When this creature enters, if it was bargained, each opponent loses 3 life and you gain 3 life.

## Emergent Growth
{3}{G} — Sorcery — uncommon
Target creature gets +5/+5 until end of turn and must be blocked this turn if able.

## Wall of Shards
{1}{W} — Snow Creature — Wall — 1/8 — uncommon
Defender, flying
Cumulative upkeep—An opponent gains 1 life. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)

## Suncrusher
{9} — Artifact Creature — Construct — 3/3 — rare
Sunburst (This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.)
{4}, {T}, Remove a +1/+1 counter from this creature: Destroy target creature.
{2}, Remove a +1/+1 counter from this creature: Return this creature to its owner's hand.

## Curse of the Nightly Hunt
{2}{R} — Enchantment — Aura Curse — uncommon
Enchant player
Creatures enchanted player controls attack each combat if able.

## Spark Spray
{R} — Instant — common
Spark Spray deals 1 damage to any target.
Cycling {R} ({R}, Discard this card: Draw a card.)

## Rupture Spire
(no cost) — Land — common
This land enters tapped.
When this land enters, sacrifice it unless you pay {1}.
{T}: Add one mana of any color.

## Betor, Ancestor's Voice
{2}{W}{B}{G} — Legendary Creature — Spirit Dragon — 3/5 — mythic
Flying, lifelink
At the beginning of your end step, put a number of +1/+1 counters on up to one other target creature you control equal to the amount of life you gained this turn. Return up to one target creature card with mana value less than or equal to the amount of life you lost this turn from your graveyard to the battlefield.

## Pendelhaven Elder
{1}{G} — Creature — Elf Shaman — 1/1 — uncommon
{T}: Each 1/1 creature you control gets +1/+2 until end of turn.

## Jiang Yanggu, Alone
{4}{R} — Legendary Creature — Human Berserker — 4/4 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Whenever a creature you control attacks a player alone, discard a card, then draw a card. Then put a +1/+1 counter on that creature for each card you've discarded this turn.

## Desmond Miles
{1}{B} — Legendary Creature — Human Assassin — 1/3 — rare
Menace
Desmond Miles gets +1/+0 for each other Assassin you control and each Assassin card in your graveyard.
Whenever Desmond Miles deals combat damage to a player, surveil X, where X is the amount of damage it dealt to that player.

## Double Major
{G}{U} — Instant — rare
Copy target creature spell you control, except it isn't legendary if the spell is legendary. (A copy of a creature spell becomes a token.)

## Final Parting
{3}{B}{B} — Sorcery — uncommon
Search your library for two cards. Put one into your hand and the other into your graveyard. Then shuffle.

## In Too Deep
{U}{U} — Enchantment — Aura — rare
Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
Enchant creature, planeswalker, or Clue
Enchanted permanent is a colorless Clue artifact with "{2}, Sacrifice this artifact: Draw a card" and loses all other abilities. (It's no longer a creature or planeswalker.)

## Grim Javelineer
{2}{B} — Creature — Human Warrior — 3/2 — common
Whenever you attack, target attacking creature gets +1/+0 until end of turn. When that creature dies this turn, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

## Penumbra Kavu
{4}{G} — Creature — Kavu — 3/3 — uncommon
When this creature dies, create a 3/3 black Kavu creature token.

## Inspiring Overseer
{2}{W} — Creature — Angel Cleric — 2/1 — common
Flying
When this creature enters, you gain 1 life and draw a card.

## Winter Orb
{2} — Artifact — rare
As long as this artifact is untapped, players can't untap more than one land during their untap steps.

## Yue, the Moon Spirit
{3}{U} — Legendary Creature — Spirit Ally — 3/3 — rare
Flying, vigilance
Waterbend {5}, {T}: You may cast a noncreature spell from your hand without paying its mana cost. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

## Dreams of Laguna
{1}{U} — Instant — common
Surveil 1, then draw a card. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)
Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Stitcher Geralf
{3}{U}{U} — Legendary Creature — Human Wizard — 3/4 — rare
{2}{U}, {T}: Each player mills three cards. Exile up to two creature cards put into graveyards this way. Create an X/X blue Zombie creature token, where X is the total power of the cards exiled this way.

## Battering Sliver
{5}{R} — Creature — Sliver — 4/4 — common
All Sliver creatures have trample.

## Vashta Nerada
{2}{B} — Creature — Alien Horror — 1/1 — rare
Indestructible
Shadow (This creature can block or be blocked by only creatures with shadow.)
Morbid — At the beginning of each end step, if a creature died this turn, put a +1/+1 counter on this creature.

## Loyal Cathar // Unhallowed Cathar
{W}{W} — Creature — Human Soldier // Creature — Zombie Soldier — 2/2 — common
Vigilance
When this creature dies, return it to the battlefield transformed under your control at the beginning of the next end step. // This creature can't block.

## Leave in the Dust
{3}{U} — Instant — common
Return target nonland permanent to its owner's hand.
Draw a card.

## Ancient Grudge
{1}{R} — Instant — common
Destroy target artifact.
Flashback {G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Vaultguard Trooper
{4}{R} — Creature — Kavu Soldier — 5/5 — uncommon
At the beginning of your end step, if you control two or more tapped creatures, you may discard your hand. If you do, draw two cards.

## The Day of the Doctor
{3}{R}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I, II, III — Exile cards from the top of your library until you exile a legendary card. You may play that card for as long as this Saga remains on the battlefield. Put the rest of those exiled cards on the bottom of your library in a random order.
IV — Choose up to three Doctors. You may exile all other creatures. If you do, this Saga deals 13 damage to you.

## Mask of Memory
{2} — Artifact — Equipment — uncommon
Whenever equipped creature deals combat damage to a player, you may draw two cards. If you do, discard a card.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Young Red Dragon // Bathe in Gold
{3}{R} // {1}{R} — Creature — Dragon // Instant — Adventure — 3/2 — common
Flying
This creature can't block. // Create a Treasure token. (Then exile this card. You may cast the creature later from exile.)

## Angel of Mercy
{4}{W} — Creature — Angel — 3/3 — common
Flying
When this creature enters, you gain 3 life.

## Light-Paws, Emperor's Voice
{1}{W} — Legendary Creature — Fox Advisor — 2/2 — rare
Whenever an Aura you control enters, if you cast it, you may search your library for an Aura card with mana value less than or equal to that Aura and with a different name than each Aura you control, put that card onto the battlefield attached to Light-Paws, then shuffle.

## Lightning Spear
{1}{R} — Artifact — Equipment — common
Equipped creature gets +1/+0 and has trample.
{2}{R}, Sacrifice this Equipment: It deals 3 damage to any target.
Equip {1}

## Felhide Brawler
{1}{B} — Creature — Minotaur — 2/2 — common
This creature can't block unless you control another Minotaur.

## Reidane, God of the Worthy // Valkmira, Protector's Shield
{2}{W} — Legendary Creature — God // Legendary Artifact — 2/3 — rare
Flying, vigilance
Snow lands your opponents control enter tapped.
Noncreature spells your opponents cast with mana value 4 or greater cost {2} more to cast. // If a source an opponent controls would deal damage to you or a permanent you control, prevent 1 of that damage.
Whenever you or another permanent you control becomes the target of a spell or ability an opponent controls, counter that spell or ability unless its controller pays {1}.

## Flowstone Flood
{3}{R} — Sorcery — uncommon
Buyback—Pay 3 life, Discard a card at random. (You may pay 3 life and discard a card at random in addition to any other costs as you cast this spell. If you do, put this card into your hand as it resolves.)
Destroy target land.

## Tough Cookie
{1}{G} — Artifact Creature — Food Golem — 2/2 — uncommon
When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
{2}{G}: Until end of turn, target noncreature artifact you control becomes a 4/4 artifact creature.
{2}, {T}, Sacrifice this creature: You gain 3 life.

## Chandra's Phoenix
{1}{R}{R} — Creature — Phoenix — 2/2 — rare
Flying
Haste (This creature can attack and {T} as soon as it comes under your control.)
Whenever an opponent is dealt damage by a red instant or sorcery spell you control or by a red planeswalker you control, return this card from your graveyard to your hand.

## Might of Murasa
{1}{G} — Instant — common
Kicker {2}{G} (You may pay an additional {2}{G} as you cast this spell.)
Target creature gets +3/+3 until end of turn. If this spell was kicked, that creature gets +5/+5 until end of turn instead.

## Arc Blade
{3}{R}{R} — Sorcery — uncommon
Arc Blade deals 2 damage to any target. Exile Arc Blade with three time counters on it.
Suspend 3—{2}{R} (Rather than cast this card from your hand, you may pay {2}{R} and exile it with three time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

## Captivating Gyre
{4}{U}{U} — Sorcery — uncommon
Return up to three target creatures to their owners' hands.

## Gathan Raiders
{3}{R}{R} — Creature — Human Warrior — 3/3 — common
Hellbent — This creature gets +2/+2 as long as you have no cards in hand.
Morph—Discard a card. (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Monstrous Carabid
{3}{B}{R} — Creature — Insect — 4/4 — common
This creature attacks each combat if able.
Cycling {B/R} ({B/R}, Discard this card: Draw a card.)

## Dawn of a New Age
{1}{W} — Enchantment — mythic
This enchantment enters with a hope counter on it for each creature you control.
At the beginning of your end step, remove a hope counter from this enchantment. If you do, draw a card. Then if this enchantment has no hope counters on it, sacrifice it and you gain 4 life.

## Borrowed Knowledge
{2}{R}{W} — Sorcery — uncommon
Choose one —
• Discard your hand, then draw cards equal to the number of cards in target opponent's hand.
• Discard your hand, then draw cards equal to the number of cards discarded this way.

## Leonin Shikari
{1}{W} — Creature — Cat Soldier — 2/2 — rare
You may activate equip abilities any time you could cast an instant.

## Hamza, Guardian of Arashin
{4}{G}{W} — Legendary Creature — Elephant Warrior — 5/5 — uncommon
This spell costs {1} less to cast for each creature you control with a +1/+1 counter on it.
Creature spells you cast cost {1} less to cast for each creature you control with a +1/+1 counter on it.

## Junkblade Bruiser
{3}{R/G}{R/G} — Creature — Raccoon Berserker — 4/5 — common
Trample
Whenever you expend 4, this creature gets +2/+1 until end of turn. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)

## Shivan Hellkite
{5}{R}{R} — Creature — Dragon — 5/5 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.)
{1}{R}: This creature deals 1 damage to any target.

## Mysteries of the Deep
{4}{U} — Instant — common
Draw two cards.
Landfall — If you had a land enter the battlefield under your control this turn, draw three cards instead.

## Charmed Clothier
{4}{W} — Creature — Faerie Advisor — 3/3 — common
Flying
When this creature enters, create a Royal Role token attached to another target creature you control. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1 and has ward {1}.)

## Mist Dancer
{4}{U} — Creature — Merfolk Wizard — 3/3 — rare
Flying
Other Merfolk you control get +1/+0 and have flying.
Encore {5}{U}{U} ({5}{U}{U}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Pore Over the Pages
{3}{U}{U} — Sorcery — uncommon
Draw three cards, untap up to two lands, then discard a card.

## Glorybringer
{3}{R}{R} — Creature — Dragon — 4/4 — rare
Flying, haste
You may exert this creature as it attacks. When you do, it deals 4 damage to target non-Dragon creature an opponent controls. (An exerted creature won't untap during your next untap step.)

## Inquisitorial Rosette
{2} — Artifact — Equipment — rare
Inquisition Agents — Whenever equipped creature attacks, create a 2/2 white Astartes Warrior creature token with vigilance that's attacking. Then attacking creatures gain menace until end of turn.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Serra Inquisitors
{4}{W} — Creature — Human Cleric — 3/3 — uncommon
Whenever this creature blocks or becomes blocked by one or more black creatures, this creature gets +2/+0 until end of turn.

## Rashmi and Ragavan
{1}{G}{U}{R} — Legendary Creature — Elf Monkey — 2/4 — mythic
Whenever you cast your first spell during each of your turns, exile the top card of target opponent's library and create a Treasure token. Then you may cast the exiled card without paying its mana cost if it's a spell with mana value less than the number of artifacts you control. If you don't cast it this way, you may cast it this turn.

## Venomous Brutalizer
{2}{G}{G} — Creature — Phyrexian Knight — 4/4 — uncommon
Toxic 3 (Players dealt combat damage by this creature also get three poison counters.)
When this creature enters, you may pay {1}{G}. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Siege Behemoth
{5}{G}{G} — Creature — Beast — 7/4 — rare
Hexproof
As long as this creature is attacking, for each creature you control, you may have that creature assign its combat damage as though it weren't blocked.

## Hand of Death
{2}{B} — Sorcery — common
Destroy target nonblack creature.

## Orim's Prayer
{1}{W}{W} — Enchantment — uncommon
Whenever one or more creatures attack you, you gain 1 life for each attacking creature.

## Quicksmith Spy
{3}{U} — Creature — Human Artificer — 2/3 — rare
When this creature enters, target artifact you control gains "{T}: Draw a card" for as long as you control this creature.

## Blackbloom Rogue // Blackbloom Bog
{2}{B} — Creature — Human Rogue // Land — 2/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
This creature gets +3/+0 as long as an opponent has eight or more cards in their graveyard. // This land enters tapped.
{T}: Add {B}.

## Malboro
{4}{B}{B} — Creature — Plant Horror — 4/4 — common
Bad Breath — When this creature enters, each opponent discards a card, loses 2 life, and exiles the top three cards of their library.
Swampcycling {2} ({2}, Discard this card: Search your library for a Swamp card, reveal it, put it into your hand, then shuffle.)

## Explosive Entry
{1}{R} — Sorcery — common
Destroy up to one target artifact. Put a +1/+1 counter on up to one target creature.

## Amplifire
{2}{R}{R} — Creature — Elemental — 1/1 — rare
At the beginning of your upkeep, reveal cards from the top of your library until you reveal a creature card. Until your next turn, this creature's base power becomes twice that card's power and its base toughness becomes twice that card's toughness. Put the revealed cards on the bottom of your library in a random order.

## Heap Gate
(no cost) — Land — Gate — common
{T}: Add {C}.
{1}, {T}: Add one mana of any color.
{1}, {T}, Tap an untapped Gate you control: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Scarecrow Guide
{2} — Artifact Creature — Scarecrow — 2/1 — common
Reach
{1}: Add one mana of any color. Activate only once each turn.

## Ancient Silver Dragon
{6}{U}{U} — Creature — Elder Dragon — 8/8 — mythic
Flying
Whenever this creature deals combat damage to a player, roll a d20. Draw cards equal to the result. You have no maximum hand size for the rest of the game.

## Shrapnel Blast
{1}{R} — Instant — uncommon
As an additional cost to cast this spell, sacrifice an artifact.
Shrapnel Blast deals 5 damage to any target.

## Pyromancer's Gauntlet
{5} — Artifact — rare
If a red instant or sorcery spell you control or a red planeswalker you control would deal damage to a permanent or player, it deals that much damage plus 2 to that permanent or player instead.

## Sphinx Ambassador
{5}{U}{U} — Creature — Sphinx — 5/5 — mythic
Flying
Whenever this creature deals combat damage to a player, search that player's library for a card, then that player chooses a card name. If you searched for a creature card that doesn't have that name, you may put it onto the battlefield under your control. Then that player shuffles.

## The World Spell
{5}{G}{G} — Enchantment — Saga — mythic
Read ahead (Choose a chapter and start with that many lore counters. Add one after your draw step. Skipped chapters don't trigger. Sacrifice after III.)
I, II — Look at the top seven cards of your library. You may reveal a non-Saga permanent card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
III — Put up to two non-Saga permanent cards from your hand onto the battlefield.

## Guiding Spirit
{1}{W}{U} — Creature — Angel Spirit — 1/2 — rare
Flying
{T}: If the top card of target player's graveyard is a creature card, put that card on top of that player's library.

## Sandsteppe Mastodon
{5}{G}{G} — Creature — Elephant — 5/5 — rare
Reach
When this creature enters, bolster 5. (Choose a creature with the least toughness among creatures you control and put five +1/+1 counters on it.)

## Wolfcaller's Howl
{3}{G} — Enchantment — rare
At the beginning of your upkeep, create X 2/2 green Wolf creature tokens, where X is the number of your opponents with four or more cards in hand.

## Deathcap Cultivator
{1}{G} — Creature — Human Druid — 2/1 — rare
{T}: Add {B} or {G}.
Delirium — This creature has deathtouch as long as there are four or more card types among cards in your graveyard.

## Abnormal Endurance
{1}{B} — Instant — common
Until end of turn, target creature gets +2/+0 and gains "When this creature dies, return it to the battlefield tapped under its owner's control."

## Planeswalkerificate
{2}{R}{R} — Enchantment — Aura — rare
Enchant creature you control
Enchanted creature is a planeswalker in addition to its other types. Its toughness becomes its loyalty. (You change its toughness to activate loyalty abilities. Damage lowers toughness. Toughness doesn't heal at end of turn.) It can't block and gains the following abilities —
+1: Add {R}{R}.
−1: Exile the top card of your library. You may play it this turn.
−X: This planeswalker deals X damage to any target.

## Quakefoot Cyclops
{4}{R} — Creature — Cyclops — 4/4 — common
When this creature enters, up to two target creatures can't block this turn.
Cycling {1}{R} ({1}{R}, Discard this card: Draw a card.)
When you cycle this card, target creature can't block this turn.

## Fleeting Aven
{1}{U}{U} — Creature — Bird Wizard — 2/2 — uncommon
Flying
Whenever a player cycles a card, return this creature to its owner's hand.

## Ghost of Illyria
{3}{W} — Creature — Elemental Spirit — 3/3 — uncommon
Flying
When this creature enters, exile up to one other target nonland permanent you control. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Carrion Crow
{2}{B} — Creature — Zombie Bird — 2/2 — common
Flying (This creature can't be blocked except by creatures with flying or reach.)
This creature enters tapped.

## Ferocity
{1}{G} — Enchantment — Aura — common
Enchant creature
Whenever enchanted creature blocks or becomes blocked, you may put a +1/+1 counter on it.

## Naturalize 2
{1}{G} — Instant — rare
Destroy target artifact, enchantment, emblem, or gameplay tracker. (Trackers include play aids such as dungeons, city's blessing, and monarch. When you destroy it, the associated object or designation is removed from the game.)

## Astelli Reclaimer
{3}{W}{W} — Creature — Angel Warrior — 5/4 — rare
Flying
When this creature enters, return target noncreature, nonland permanent card with mana value X or less from your graveyard to the battlefield, where X is the amount of mana spent to cast this creature.
Warp {2}{W}

## Fixer, Techno Terror
{1}{B} — Legendary Creature — Human Artificer Villain — 2/1 — uncommon
{T}, Pay 2 life: Draw a card. Activate only if an artifact entered the battlefield under your control this turn.

## Billiard Room
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {B} or {R}.
{4}, {T}: Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Canker Abomination
{2}{B/G}{B/G} — Creature — Treefolk Horror — 6/6 — common
As this creature enters, choose an opponent. This creature enters with a -1/-1 counter on it for each creature that player controls.

## Stensia Masquerade
{2}{R} — Enchantment — uncommon
Attacking creatures you control have first strike.
Whenever a Vampire you control deals combat damage to a player, put a +1/+1 counter on it.
Madness {2}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Dimir Keyrune
{3} — Artifact — uncommon
{T}: Add {U} or {B}.
{U}{B}: This artifact becomes a 2/2 blue and black Horror artifact creature until end of turn and can't be blocked this turn.

## Snag
{3}{G} — Instant — uncommon
You may discard a Forest card rather than pay this spell's mana cost.
Prevent all combat damage that would be dealt by unblocked creatures this turn.

## Hangarback Walker
{X}{X} — Artifact Creature — Construct — 0/0 — rare
This creature enters with X +1/+1 counters on it.
When this creature dies, create a 1/1 colorless Thopter artifact creature token with flying for each +1/+1 counter on this creature.
{1}, {T}: Put a +1/+1 counter on this creature.

## Borg Queen, Perfection Manifest
{4}{B}{B} — Legendary Artifact Creature — Borg Noble — 1/4 — mythic
Artifact creatures you control get +2/+0.
When Borg Queen enters, assimilate target creature card from an opponent's graveyard. (Put it onto the battlefield under your control with a +1/+1 counter. It's a Borg artifact creature and loses all other creature types.)

## Falcon and Redwing
{2}{W} — Legendary Creature — Human Bird Hero — 1/2 — rare
Flying
Whenever Falcon and Redwing deal combat damage to a player, create that many 1/1 white Bird creature tokens with flying, then put a +1/+1 counter on Falcon and Redwing.

## Astor, Bearer of Blades
{2}{R}{W} — Legendary Creature — Human Warrior — 4/4 — rare
When Astor enters, look at the top seven cards of your library. You may reveal an Equipment or Vehicle card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
Equipment you control have equip {1}.
Vehicles you control have crew 1.

## Ertha Jo, Frontier Mentor
{2}{R}{W} — Legendary Creature — Kor Advisor — 2/4 — uncommon
When Ertha Jo enters, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."
Whenever you activate an ability that targets a creature or player, copy that ability. You may choose new targets for the copy.

## Panther Pounce
{W} — Instant — common
Target player investigates. Target creature gets +1/+0 and gains flying until end of turn. Untap it. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## The Wanderer
{3}{W} — Legendary Planeswalker — uncommon
Prevent all noncombat damage that would be dealt to you and other permanents you control.
−2: Exile target creature with power 4 or greater.

## Auratouched Mage
{5}{W} — Creature — Human Wizard — 3/3 — uncommon
When this creature enters, search your library for an Aura card that could enchant it. If this creature is still on the battlefield, put that Aura card onto the battlefield attached to it. Otherwise, reveal the Aura card and put it into your hand. Then shuffle.

## The Fifth Doctor
{2}{W}{U} — Legendary Creature — Time Lord Doctor — 2/2 — rare
Peaceful Coexistence — At the beginning of your end step, put a +1/+1 counter on each creature you control that didn't attack or enter this turn. Untap those creatures.

## Kruphix's Insight
{2}{G} — Sorcery — common
Reveal the top six cards of your library. Put up to three enchantment cards from among them into your hand and the rest of the revealed cards into your graveyard.

## Applejack
{2}{G}{W} — Legendary Creature — Pony — 4/4 — mythic
Family Gathering — At the beginning of your end step, put a toy you own onto the battlefield as a 2/2 creature token with that toy's name, colors, and creature types. If the toy has wings, the token has flying. If the toy has a horn, scry 2. If it has neither, create a Food token.

## Sylvan Primordial
{5}{G}{G} — Creature — Avatar — 6/8 — rare
Reach
When this creature enters, for each opponent, destroy target noncreature permanent that player controls. Search your library for up to X Forest cards, where X is the number of permanents destroyed this way, put those cards onto the battlefield tapped, then shuffle.

## Wistful Selkie
{G/U}{G/U}{G/U} — Creature — Merfolk Wizard — 2/2 — uncommon
When this creature enters, draw a card.

## Midnight Reaper
{2}{B} — Creature — Zombie Knight — 3/2 — rare
Whenever a nontoken creature you control dies, this creature deals 1 damage to you and you draw a card.

## Bone Dancer
{1}{B}{B} — Creature — Zombie — 2/2 — rare
Whenever this creature attacks and isn't blocked, you may put the top creature card of defending player's graveyard onto the battlefield under your control. If you do, this creature assigns no combat damage this turn.

## Thassa's Bounty
{5}{U} — Sorcery — common
Draw three cards. Target player mills three cards.

## Forerunner of the Heralds
{3}{G} — Creature — Merfolk Scout — 3/2 — uncommon
When this creature enters, you may search your library for a Merfolk card, reveal it, then shuffle and put that card on top.
Whenever another Merfolk you control enters, put a +1/+1 counter on this creature.

## Bastion Mastodon
{5} — Artifact Creature — Elephant — 4/5 — common
{W}: This creature gains vigilance until end of turn.

## Slaughter
{2}{B}{B} — Instant — uncommon
Buyback—Pay 4 life. (You may pay 4 life in addition to any other costs as you cast this spell. If you do, put this card into your hand as it resolves.)
Destroy target nonblack creature. It can't be regenerated.

## Special Move
{2}{R} — Instant — rare
Choose two —
• Jump Kick — Destroy target artifact.
• Dash Attack — Put two +1/+1 counters on target attacking or blocking creature you control.
• Foot Toss — Target creature you control deals damage equal to its power to any other target. Then sacrifice it.

## The Super Hero Civil War
{3}{R}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Gain control of up to two target creatures with total mana value 6 or less for as long as this Saga remains on the battlefield.
II — Creatures you control get +1/+1 and gain vigilance until end of turn.
III — Target creature you control fights up to one other target creature.

## Amok
{1}{R} — Enchantment — rare
{1}, Discard a card at random: Put a +1/+1 counter on target creature.

## Storm Fleet Arsonist
{4}{R} — Creature — Orc Pirate — 4/4 — uncommon
Raid — When this creature enters, if you attacked this turn, target opponent sacrifices a permanent of their choice.

## Cragganwick Cremator
{2}{R}{R} — Creature — Giant Shaman — 5/4 — rare
When this creature enters, discard a card at random. If you discard a creature card this way, this creature deals damage equal to that card's power to target player or planeswalker.

## Galvanic Key
{2} — Artifact — common
Flash
{3}, {T}: Untap target artifact.

## Prepare // Fight
{1}{W} // {3}{G} — Instant // Sorcery — rare
Untap target creature. It gets +2/+2 and gains lifelink until end of turn. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Target creature you control fights target creature an opponent controls.

## Undercity Plague
{4}{B}{B} — Sorcery — rare
Target player loses 1 life, discards a card, then sacrifices a permanent of their choice.
Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

## Pyrostatic Pillar
{1}{R} — Enchantment — uncommon
Whenever a player casts a spell with mana value 3 or less, this enchantment deals 2 damage to that player.

## Vibrant Cityscape
(no cost) — Land — common
{T}, Sacrifice this land: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Vile Mutilator
{5}{B}{B} — Creature — Demon — 6/5 — uncommon
As an additional cost to cast this spell, sacrifice a creature or enchantment.
Flying, trample
When this creature enters, each opponent sacrifices a nontoken enchantment of their choice, then sacrifices a nontoken creature of their choice.

## One Last Job
{2}{W} — Sorcery — rare
Spree (Choose one or more additional costs.)
+ {2} — Return target creature card from your graveyard to the battlefield.
+ {1} — Return target Mount or Vehicle card from your graveyard to the battlefield.
+ {1} — Return target Aura or Equipment card from your graveyard to the battlefield attached to a creature you control.

## Webstrike Elite
{G}{G} — Creature — Insect Archer — 3/3 — rare
Reach
Cycling {X}{G}{G} ({X}{G}{G}, Discard this card: Draw a card.)
When you cycle this card, destroy up to one target artifact or enchantment with mana value X.

## Insolent Neonate
{R} — Creature — Vampire — 1/1 — common
Menace (This creature can't be blocked except by two or more creatures.)
Discard a card, Sacrifice this creature: Draw a card.

## Feast on the Fallen
{2}{B} — Enchantment — uncommon
At the beginning of each upkeep, if an opponent lost life last turn, put a +1/+1 counter on target creature you control.

## Junkyard Genius
{1}{B}{R} — Creature — Human Artificer — 2/2 — uncommon
When this creature enters, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
{1}{B}{R}, Sacrifice another creature or artifact: Until end of turn, other creatures you control get +1/+0 and gain menace and haste.

## Tax Collector
{1}{W} — Creature — Human Advisor — 2/2 — uncommon
When this creature enters, choose one —
• Tax — Until your next turn, spells your opponents cast cost {1} more to cast.
• Arrest — Detain target creature an opponent controls. (Until your next turn, that creature can't attack or block and its activated abilities can't be activated.)

## Nibelheim Aflame
{2}{R}{R} — Sorcery — mythic
Choose target creature you control. It deals damage equal to its power to each other creature. If this spell was cast from a graveyard, discard your hand and draw four cards.
Flashback {5}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Lathril, Blade of the Elves
{2}{B}{G} — Legendary Creature — Elf Noble — 2/3 — rare
Menace (This creature can't be blocked except by two or more creatures.)
Whenever Lathril deals combat damage to a player, create that many 1/1 green Elf Warrior creature tokens.
{T}, Tap ten untapped Elves you control: Each opponent loses 10 life and you gain 10 life.

## Foggy Swamp Visions
{1}{B}{B} — Sorcery — rare
As an additional cost to cast this spell, waterbend {X}. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)
Exile X target creature cards from graveyards. For each creature card exiled this way, create a token that's a copy of it. At the beginning of your next end step, sacrifice those tokens.

## Extended Absence
{3}{B} — Instant — common
Exile target creature or planeswalker. Extended Absence deals 1 damage to each opponent and you gain 1 life.

## Gloomdrifter
{3}{B} — Creature — Zombie Minion — 2/2 — uncommon
Flying
Threshold — As long as there are seven or more cards in your graveyard, this creature has "When this creature enters, nonblack creatures get -2/-2 until end of turn."

## Sage of the Skies
{2}{W} — Creature — Human Monk — 2/3 — rare
When you cast this spell, if you've cast another spell this turn, copy this spell. (The copy becomes a token.)
Flying, lifelink

## Excavation Elephant
{4}{W} — Creature — Elephant — 3/5 — common
Kicker {1}{W} (You may pay an additional {1}{W} as you cast this spell.)
When this creature enters, if it was kicked, return target artifact card from your graveyard to your hand.

## Sam's Desperate Rescue
{B} — Sorcery — common
Return target creature card from your graveyard to your hand. The Ring tempts you.

## Magmatic Insight
{R} — Sorcery — uncommon
As an additional cost to cast this spell, discard a land card.
Draw two cards.

## Thrór's Map
{2} — Legendary Artifact — uncommon
When Thrór's Map enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
{2}, {T}: Draw a card, then discard a card.

## Zinnia, Valley's Voice
{U}{R}{W} — Legendary Creature — Bird Bard — 1/3 — mythic
Flying
Zinnia gets +X/+0, where X is the number of other creatures you control with base power 1.
Creature spells you cast gain offspring {2} as you cast them. (You may pay an additional {2} as you cast a creature spell. If you do, when that creature enters, create a 1/1 token copy of it.)

## Trove Warden
{2}{W}{W} — Creature — Cat Beast — 3/4 — rare
Vigilance
Landfall — Whenever a land you control enters, exile target permanent card with mana value 3 or less from your graveyard.
When this creature dies, put each permanent card exiled with it onto the battlefield under the control of that card's owner.

## General Tazri
{4}{W} — Legendary Creature — Human Ally — 3/4 — mythic
When General Tazri enters, you may search your library for an Ally creature card, reveal it, put it into your hand, then shuffle.
{W}{U}{B}{R}{G}: Ally creatures you control get +X/+X until end of turn, where X is the number of colors among those creatures.

## Faultgrinder
{6}{R} — Creature — Elemental — 4/4 — common
Trample
When this creature enters, destroy target land.
Evoke {4}{R} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Shipwreck Dowser
{3}{U}{U} — Creature — Merfolk Wizard — 3/3 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, return target instant or sorcery card from your graveyard to your hand.

## Llanowar Vanguard
{2}{G} — Creature — Dryad — 1/1 — common
{T}: This creature gets +0/+4 until end of turn.

## Slaughter Cry
{2}{R} — Instant — common
Target creature gets +3/+0 and gains first strike until end of turn. (It deals combat damage before creatures without first strike.)

## Scarab Feast
{B} — Instant — common
Exile up to three target cards from a single graveyard.
Cycling {B} ({B}, Discard this card: Draw a card.)

## Azorius Knight-Arbiter
{3}{W}{U} — Creature — Human Knight — 2/5 — common
Vigilance
This creature can't be blocked.

## Humble Defector
{1}{R} — Creature — Human Rogue — 2/1 — uncommon
{T}: Draw two cards. Target opponent gains control of this creature. Activate only during your turn.

## Sunbird's Invocation
{5}{R} — Enchantment — rare
Whenever you cast a spell from your hand, reveal the top X cards of your library, where X is that spell's mana value. You may cast a spell with mana value X or less from among cards revealed this way without paying its mana cost. Put the rest on the bottom of your library in a random order.

## Commanding Presence
{3}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2 and has first strike and "Whenever this creature deals combat damage to a player, create a 1/1 white Human Soldier creature token."

## Padeem, Consul of Innovation
{3}{U} — Legendary Creature — Vedalken Artificer — 1/4 — rare
Artifacts you control have hexproof. (They can't be the targets of spells or abilities your opponents control.)
At the beginning of your upkeep, if you control the artifact with the greatest mana value or tied for the greatest mana value, draw a card.

## The Kami War // O-Kagachi Made Manifest
{1}{W}{U}{B}{R}{G} — Enchantment — Saga // Enchantment Creature — Dragon Spirit — mythic
(As this Saga enters and after your draw step, add a lore counter.)
I — Exile target nonland permanent an opponent controls.
II — Return up to one other target nonland permanent to its owner's hand. Then each opponent discards a card.
III — Exile this Saga, then return it to the battlefield transformed under your control. // O-Kagachi Made Manifest is all colors.
Flying, trample
Whenever this creature attacks, defending player chooses a nonland card in your graveyard. Return that card to your hand. This creature gets +X/+0 until end of turn, where X is the mana value of that card.

## Pyre Rhymer // Molten Tide
{1}{R}{R} // {R} — Creature — Elemental Sorcerer // Instant — 3/3 — rare
Prowess
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Until end of turn, whenever you tap a Mountain for mana, add an additional {R}.

## Armor Wars
{2}{U}{R} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — You may draw a card for each artifact you control. If you do, each opponent draws a card.
II — Artifact spells you cast this turn cost {1} less to cast.
III — This Saga deals X damage to target opponent, where X is the greatest mana value among artifacts you control.

## Rune of Speed
{1}{R} — Enchantment — Aura Rune — uncommon
Enchant permanent
When this Aura enters, draw a card.
As long as enchanted permanent is a creature, it gets +1/+0 and has haste.
As long as enchanted permanent is an Equipment, it has "Equipped creature gets +1/+0 and has haste."

## Entangler
{2}{W}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature can block any number of creatures.

## Exquisite Huntmaster
{3}{B} — Creature — Elf Warrior — 4/2 — common
When this creature dies, create a 1/1 green Elf Warrior creature token.
Encore {4}{B} ({4}{B}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Lethal Protection
{3}{B} — Sorcery — rare
Destroy target creature. Return up to one target creature card from your graveyard to your hand.

## Disorient
{3}{U} — Instant — common
Target creature gets -7/-0 until end of turn.

## Blightcaster
{3}{B} — Creature — Human Wizard — 2/3 — uncommon
Whenever you cast an enchantment spell, you may have target creature get -2/-2 until end of turn.

## M.O.D.O.K., Evil Intellect
{3}{B}{B} — Legendary Artifact Creature — Villain — 3/5 — rare
Flying
Whenever you draw your second card each turn, target opponent sacrifices a nontoken creature of their choice.

## Bladed Sentinel
{4} — Artifact Creature — Construct — 2/4 — common
{W}: This creature gains vigilance until end of turn.

## Bramble Elemental
{3}{G}{G} — Creature — Elemental — 4/4 — common
Whenever an Aura becomes attached to this creature, create two 1/1 green Saproling creature tokens.

## Crackle with Power
{X}{X}{X}{R}{R} — Sorcery — mythic
Crackle with Power deals five times X damage to each of up to X targets.

## Ingenuity Engine
{7} — Artifact — uncommon
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
{1}, {T}, Sacrifice an artifact: Return target artifact you control to its owner's hand.

## Secret Plans
{G}{U} — Enchantment — uncommon
Face-down creatures you control get +0/+1.
Whenever a permanent you control is turned face up, draw a card.

## Kessig Naturalist // Lord of the Ulvenwald
{R}{G} — Creature — Human Werewolf // Creature — Werewolf — 2/2 — uncommon
Whenever this creature attacks, add {R} or {G}. Until end of turn, you don't lose this mana as steps and phases end.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Other Wolves and Werewolves you control get +1/+1.
Whenever this creature attacks, add {R} or {G}. Until end of turn, you don't lose this mana as steps and phases end.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Reality Strobe
{4}{U}{U} — Sorcery — uncommon
Return target permanent to its owner's hand. Exile Reality Strobe with three time counters on it.
Suspend 3—{2}{U} (Rather than cast this card from your hand, you may pay {2}{U} and exile it with three time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

## Sulfuric Vapors
{3}{R} — Enchantment — rare
If a red spell would deal damage to a permanent or player, it deals that much damage plus 1 to that permanent or player instead.

## Drownyard Lurker
{7} — Creature — Eldrazi Trilobite — 7/7 — common
Vigilance
When you cast or cycle Drownyard Lurker, create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."
Cycling {2}{U} ({2}{U}, Discard this card: Draw a card.)

## Temporary Lockdown
{1}{W}{W} — Enchantment — rare
When this enchantment enters, exile each nonland permanent with mana value 2 or less until this enchantment leaves the battlefield.

## Auriok Replica
{3} — Artifact Creature — Cleric — 2/2 — common
{W}, Sacrifice this creature: Prevent all damage a source of your choice would deal to you this turn.

## Scroll Rack
{2} — Artifact — mythic
{1}, {T}: Exile any number of cards from your hand face down. Put that many cards from the top of your library into your hand. Then look at the exiled cards and put them on top of your library in any order.

## Vengevine
{2}{G}{G} — Creature — Elemental — 4/3 — mythic
Haste
Whenever you cast a spell, if it's the second creature spell you cast this turn, you may return this card from your graveyard to the battlefield.

## Meteor Sword
{7} — Artifact — Equipment — uncommon
When this Equipment enters, destroy target permanent.
Equipped creature gets +3/+3.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Insult // Injury
{2}{R} // {2}{R} — Sorcery // Sorcery — rare
Damage can't be prevented this turn. If a source you control would deal damage this turn, it deals double that damage instead. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Injury deals 2 damage to target creature and 2 damage to target player or planeswalker.
