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

## Retaliate
{2}{W}{W} — Instant — rare
Destroy all creatures that dealt damage to you this turn.

## Spiteful Motives
{3}{R} — Enchantment — Aura — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Enchant creature
Enchanted creature gets +3/+0 and has first strike.

## Barbed Battlegear
{3} — Artifact — Equipment — uncommon
Equipped creature gets +4/-1.
Equip {2}

## Scab-Clan Charger
{3}{G} — Creature — Centaur Warrior — 2/4 — common
Bloodrush — {1}{G}, Discard this card: Target attacking creature gets +2/+4 until end of turn.

## Spawn of Thraxes
{5}{R}{R} — Creature — Dragon — 5/5 — rare
Flying
When this creature enters, it deals damage to any target equal to the number of Mountains you control.

## Short Sword
{1} — Artifact — Equipment — common
Equipped creature gets +1/+1.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Timely Interference
{U} — Instant — common
Kicker {1}{R} (You may pay an additional {1}{R} as you cast this spell.)
Target creature gets -1/-0 until end of turn. If this spell was kicked, that creature blocks this turn if able.
Draw a card.

## Sparring Mummy
{3}{W} — Creature — Zombie — 3/3 — common
When this creature enters, untap target creature.

## Scampering Surveyor
{4} — Artifact Creature — Gnome — 3/2 — uncommon
When this creature enters, search your library for a basic land card or Cave card, put it onto the battlefield tapped, then shuffle.

## Miren, the Moaning Well
(no cost) — Legendary Land — rare
{T}: Add {C}.
{3}, {T}, Sacrifice a creature: You gain life equal to the sacrificed creature's toughness.

## Lammastide Weave
{1}{G} — Instant — uncommon
Choose a card name, then target player mills a card. If a card with the chosen name was milled this way, you gain life equal to its mana value.
Draw a card.

## Siren's Call
{U} — Instant — uncommon
Cast this spell only during an opponent's turn, before attackers are declared.
Creatures the active player controls attack this turn if able.
At the beginning of the next end step, destroy all non-Wall creatures that player controls that didn't attack this turn. Ignore this effect for each creature the player didn't control continuously since the beginning of the turn.

## Heed the Mists
{3}{U}{U} — Sorcery — Arcane — uncommon
Mill a card, then draw cards equal to the milled card's mana value.

## Dragon's Desire
{2}{R}{R} — Sorcery — rare
Add {R} for each artifact your opponents control.

## Chamber of Manipulation
{2}{U}{U} — Enchantment — Aura — uncommon
Enchant land
Enchanted land has "{T}, Discard a card: Gain control of target creature until end of turn."

## Inundate
{3}{U}{U}{U} — Sorcery — rare
Return all nonblue creatures to their owners' hands.

## Eyeless Watcher
{3}{G} — Creature — Eldrazi Drone — 1/1 — common
Devoid (This card has no color.)
When this creature enters, create two 1/1 colorless Eldrazi Scion creature tokens. They have "Sacrifice this token: Add {C}."

## Jenara, Asura of War
{G}{W}{U} — Legendary Creature — Angel — 3/3 — mythic
Flying
{1}{W}: Put a +1/+1 counter on Jenara.

## Tezzeret the Schemer
{2}{U}{B} — Legendary Planeswalker — Tezzeret — mythic
+1: Create a colorless artifact token named Etherium Cell with "{T}, Sacrifice this token: Add one mana of any color."
−2: Target creature gets +X/-X until end of turn, where X is the number of artifacts you control.
−7: You get an emblem with "At the beginning of combat on your turn, target artifact you control becomes an artifact creature with base power and toughness 5/5."

## Knighted Myr
{2}{W} — Artifact Creature — Myr Knight — 2/2 — common
{2}{W}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
Whenever one or more +1/+1 counters are put on this creature, it gains double strike until end of turn.

## Mystic Reflection
{1}{U} — Instant — rare
Choose target nonlegendary creature. The next time one or more creatures or planeswalkers enter this turn, they enter as copies of the chosen creature.
Foretell {U} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Stand United
{1}{G/W} — Instant — common
Target creature gets +2/+2 until end of turn. If it's an Ally, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## The Boulder, Ready to Rumble
{3}{G} — Legendary Creature — Human Warrior Performer — 4/4 — uncommon
Whenever The Boulder attacks, earthbend X, where X is the number of creatures you control with power 4 or greater. (Target land you control becomes a 0/0 creature with haste that's still a land. Put X +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

## Celestial Prism
{3} — Artifact — uncommon
{2}, {T}: Add one mana of any color.

## Urza's Filter
{4} — Artifact — rare
Multicolored spells cost {2} less to cast.

## Djeru's Renunciation
{1}{W} — Instant — common
Tap up to two target creatures.
Cycling {W} ({W}, Discard this card: Draw a card.)

## Ajani, Valiant Protector
{4}{G}{W} — Legendary Planeswalker — Ajani — mythic
+2: Put two +1/+1 counters on up to one target creature.
+1: Reveal cards from the top of your library until you reveal a creature card. Put that card into your hand and the rest on the bottom of your library in a random order.
−11: Put X +1/+1 counters on target creature, where X is your life total. That creature gains trample until end of turn.

## Test of Identity
{1}{R} — Instant — uncommon
Choose one —
• I Am Klingon — Target Klingon gets +1/+1 and gains double strike until end of turn.
• I Am Starfleet — Discard a card. If you do, draw two cards.

## Katilda and Lier
{G}{W}{U} — Legendary Creature — Human — 3/3 — mythic
Whenever you cast a Human spell, target instant or sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost. (You may cast that card from your graveyard for its flashback cost. Then exile it.)

## Toymaker
{2} — Artifact Creature — Spellshaper — 1/1 — uncommon
{1}, {T}, Discard a card: Target noncreature artifact becomes an artifact creature with power and toughness each equal to its mana value until end of turn. (It retains its abilities.)

## Soundwave, Sonic Spy // Soundwave, Superior Captain
{1}{W}{U}{B} — Legendary Artifact Creature — Robot // Legendary Artifact — 5/4 — mythic
More Than Meets the Eye {2}{W}{U}{B} (You may cast this card converted for {2}{W}{U}{B}.)
Whenever one or more creature tokens you control deal combat damage to a player, exile target instant or sorcery card with mana value equal to the damage dealt from their graveyard. Copy it. You may cast the copy without paying its mana cost. If you do, convert Soundwave. // Whenever you cast a spell with an odd mana value, convert Soundwave. If you do, create Ravage, a legendary 3/3 black Robot artifact creature token with menace and deathtouch.
Whenever you cast a spell with an even mana value, convert Soundwave. If you do, create Laserbeak, a legendary 2/2 blue Robot artifact creature token with flying and hexproof.

## Galadhrim Guide
{3}{G} — Creature — Elf Scout — 3/4 — common
When this creature enters, scry 2.

## Screaming Seahawk
{4}{U} — Creature — Bird — 2/2 — common
Flying
When this creature enters, you may search your library for a card named Screaming Seahawk, reveal it, put it into your hand, then shuffle.

## Tilonalli's Skinshifter
{2}{R} — Creature — Human Shaman — 0/1 — rare
Haste
Whenever this creature attacks, it becomes a copy of another target nonlegendary attacking creature until end of turn.

## Power Word Kill
{1}{B} — Instant — uncommon
Destroy target non-Angel, non-Demon, non-Devil, non-Dragon creature.

## Borg Cube
{5}{W}{B} — Artifact — Spacecraft — 6/6 — mythic
Affinity for artifact creatures
Whenever this Spacecraft enters or attacks, assimilate a creature card exiled with it. If you can't, exile up to one target creature. (To assimilate a card, put it onto the battlefield under your control with a +1/+1 counter. It's a Borg artifact creature and loses all other creature types.)
Station
12+ | Artifact creatures you control have flying.

## Gallant Pie-Wielder
{2}{W} — Creature — Dwarf Knight — 2/3 — uncommon
First strike
Celebration — This creature has double strike as long as two or more nonland permanents entered the battlefield under your control this turn.

## Grandmother Goby
{2}{U}{U} — Legendary Creature — Merfolk Wizard — 2/2 — rare
Whenever you cast a noncreature spell, counter that spell. Create a number of 1/1 blue Merfolk creature tokens equal to the amount of mana spent to cast that spell.

## Flight
{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature has flying.

## Dispelling Exhale
{1}{U} — Instant — common
As an additional cost to cast this spell, you may behold a Dragon. (You may choose a Dragon you control or reveal a Dragon card from your hand.)
Counter target spell unless its controller pays {2}. If a Dragon was beheld, counter that spell unless its controller pays {4} instead.

## Floodchaser
{5}{U} — Creature — Elemental — 0/0 — common
This creature enters with six +1/+1 counters on it.
This creature can't attack unless defending player controls an Island.
{U}, Remove a +1/+1 counter from this creature: Target land becomes an Island until end of turn.

## Grim Initiate
{R} — Creature — Zombie Warrior — 1/1 — common
First strike
When this creature dies, amass Zombies 1. (Put a +1/+1 counter on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

## Atlas, Sizable Stooge
{2}{B/G}{B/G} — Legendary Creature — Human Villain — 5/4 — uncommon
Reach (This creature can block creatures with flying.)
Whenever Atlas attacks or blocks, you gain 1 life for each creature you control with power 4 or greater.

## Massacre
{2}{B}{B} — Sorcery — uncommon
If an opponent controls a Plains and you control a Swamp, you may cast this spell without paying its mana cost.
All creatures get -2/-2 until end of turn.

## Indoctrination Attendant
{3}{W} — Creature — Phyrexian Cleric — 3/4 — common
Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
When this creature enters, you may return another permanent you control to its owner's hand. If you do, create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block."

## Lapis Lazuli Talisman
{2} — Artifact — uncommon
Whenever a player casts a blue spell, you may pay {3}. If you do, untap target permanent.

## Clockwork Droid
{2} — Artifact Creature — Robot — 3/1 — uncommon
You may exert this creature as it attacks. When you do, it can't be blocked this turn and you scry 1. (An exerted creature won't untap during your next untap step. To scry 1, look at the top card of your library. You may put that card on the bottom.)

## False Demise
{2}{U} — Enchantment — Aura — uncommon
Enchant creature
When enchanted creature dies, return that card to the battlefield under your control.

## Gearsmith Guardian
{5} — Artifact Creature — Construct — 3/5 — common
This creature gets +2/+0 as long as you control a blue creature.

## Necropouncer
{6} — Artifact — Equipment — uncommon
Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
Equipped creature gets +3/+1 and has haste.
Equip {2}

## Magma Spray
{R} — Instant — common
Magma Spray deals 2 damage to target creature. If that creature would die this turn, exile it instead.

## Desculpting Blast
{1}{U} — Instant — uncommon
Return target nonland permanent to its owner's hand. If it was attacking, create a 1/1 colorless Drone artifact creature token with flying and "This token can block only creatures with flying."

## Venerated Teacher
{2}{U} — Creature — Human Wizard — 2/2 — common
When this creature enters, put two level counters on each creature you control with level up.

## Magma Sliver
{3}{R} — Creature — Sliver — 3/3 — rare
All Slivers have "{T}: Target Sliver creature gets +X/+0 until end of turn, where X is the number of Slivers on the battlefield."

## Dragonsguard Elite
{1}{G} — Creature — Human Druid — 2/2 — rare
Magecraft — Whenever you cast or copy an instant or sorcery spell, put a +1/+1 counter on this creature.
{4}{G}{G}: Double the number of +1/+1 counters on this creature.

## Boss's Chauffeur
{4}{W} — Creature — Elf Citizen — 0/0 — rare
This creature enters with a number of +1/+1 counters on it equal to one plus the number of other creatures you control.
Alliance — Whenever another creature you control enters, put a +1/+1 counter on this creature.
When this creature dies, create a 1/1 green and white Citizen creature token for each +1/+1 counter on it.

## Circle of Elders
{2}{G}{G} — Creature — Human Shaman — 2/4 — uncommon
Vigilance
Formidable — {T}: Add {C}{C}{C}. Activate only if creatures you control have total power 8 or greater.

## Zof Consumption // Zof Bloodbog
{4}{B}{B} — Sorcery // Land — uncommon
Each opponent loses 4 life and you gain 4 life. // This land enters tapped.
{T}: Add {B}.

## Blood Tyrant
{4}{U}{B}{R} — Creature — Vampire — 5/5 — rare
Flying, trample
At the beginning of your upkeep, each player loses 1 life. Put a +1/+1 counter on this creature for each 1 life lost this way.
Whenever a player loses the game, put five +1/+1 counters on this creature.

## Somberwald Sage
{2}{G} — Creature — Human Druid — 0/1 — uncommon
{T}: Add three mana of any one color. Spend this mana only to cast creature spells.

## Reconnaissance
{W} — Enchantment — uncommon
{0}: Remove target attacking creature you control from combat and untap it. (If you activate during end of combat, the creature will untap after it deals combat damage.)

## Deluge
{2}{U} — Instant — uncommon
Tap all creatures without flying.

## Gornog, the Red Reaper
{2}{R} — Legendary Creature — Minotaur Warrior — 2/3 — rare
Haste
Cowards can't block Warriors.
Whenever one or more Warriors you control attack a player, target creature that player controls becomes a Coward.
Attacking Warriors you control get +X/+0, where X is the number of Cowards your opponents control.

## Shah of Naar Isle
{3}{R} — Creature — Efreet — 6/6 — rare
Trample
Echo {0} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature's echo cost is paid, each opponent may draw up to three cards.

## Jadzi, Oracle of Arcavios // Journey to the Oracle
{6}{U}{U} — Legendary Creature — Human Wizard // Sorcery — 5/5 — mythic
Discard a card: Return Jadzi to its owner's hand.
Magecraft — Whenever you cast or copy an instant or sorcery spell, reveal the top card of your library. If it's a nonland card, you may cast it by paying {1} rather than paying its mana cost. If it's a land card, put it onto the battlefield. // You may put any number of land cards from your hand onto the battlefield. Then if you control eight or more lands, you may discard a card. If you do, return Journey to the Oracle to its owner's hand.

## Pilfering Imp
{B} — Creature — Imp — 1/1 — uncommon
Flying
{1}{B}, {T}, Sacrifice this creature: Target opponent reveals their hand. You choose a nonland card from it. That player discards that card. Activate only as a sorcery.

## Repurposing Bay
{2}{U} — Artifact — rare
{2}, {T}, Sacrifice another artifact: Search your library for an artifact card with mana value equal to 1 plus the sacrificed artifact's mana value, put that card onto the battlefield, then shuffle. Activate only as a sorcery.

## Leech Gauntlet
{1}{B} — Artifact Creature — Equipment Leech — 2/2 — uncommon
Lifelink
Equipped creature has lifelink.
Reconfigure {4} ({4}: Attach to target creature you control; or unattach from a creature. Reconfigure only as a sorcery. While attached, this isn't a creature.)

## Mtenda Griffin
{3}{W} — Creature — Griffin — 2/2 — uncommon
Flying
{W}, {T}: Return this creature to its owner's hand and return target Griffin card from your graveyard to your hand. Activate only during your upkeep.

## Bumi's Feast Lecture
{1}{G} — Sorcery — Lesson — uncommon
Create a Food token. Then earthbend X, where X is twice the number of Foods you control. (A Food token is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life." To earthbend X, target land you control becomes a 0/0 creature with haste that's still a land. Put X +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

## Riveteers Initiate
{1}{R} — Creature — Lizard Citizen — 2/2 — common
{1}{B/G}: This creature gains deathtouch until end of turn.

## Ecstatic Awakener // Awoken Demon
{B} — Creature — Human Wizard // Creature — Demon — 1/1 — common
{2}{B}, Sacrifice another creature: Draw a card, then transform this creature. Activate only once each turn. //

## Skullknocker Ogre
{3}{R} — Creature — Ogre — 4/3 — uncommon
Whenever this creature deals damage to an opponent, that player discards a card at random. If the player does, they draw a card.

## Hijack
{1}{R}{R} — Sorcery — common
Gain control of target artifact or creature until end of turn. Untap it. It gains haste until end of turn.

## Fen Hauler
{6}{B} — Creature — Insect — 5/5 — common
Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
This creature can't be blocked by artifact creatures.

## Werefox Bodyguard
{1}{W}{W} — Creature — Elf Fox Knight — 2/2 — rare
Flash
When this creature enters, exile up to one other target non-Fox creature until this creature leaves the battlefield.
{1}{W}, Sacrifice this creature: You gain 2 life.

## Unforgiving Aim
{2}{G} — Instant — common
Choose one —
• Destroy target creature with flying.
• Destroy target enchantment.
• Create a 2/2 black and green Elf creature token.

## Implement of Improvement
{1} — Artifact — common
{W}, Sacrifice this artifact: You gain 2 life.
When this artifact is put into a graveyard from the battlefield, draw a card.

## Introduction to Annihilation
{5} — Sorcery — Lesson — common
Exile target nonland permanent. Its controller draws a card.

## Spider-Mobile
{3} — Artifact — Vehicle — 3/3 — uncommon
Trample
Whenever this Vehicle attacks or blocks, it gets +1/+1 until end of turn for each Spider you control.
Crew 2

## The First Tyrannic War
{2}{G}{U}{R} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — You may put a creature card from your hand onto the battlefield. If its mana cost contains {X}, it enters with a number of +1/+1 counters on it equal to the number of lands you control.
II, III — Double the number of each kind of counter on target creature you control.

## Trespassing Souleater
{3} — Artifact Creature — Phyrexian Construct — 2/2 — common
{U/P}: This creature can't be blocked this turn. ({U/P} can be paid with either {U} or 2 life.)

## Heartless Hidetsugu
{3}{R}{R} — Legendary Creature — Ogre Shaman — 4/3 — rare
{T}: Heartless Hidetsugu deals damage to each player equal to half that player's life total, rounded down.

## Caller of the Claw
{2}{G} — Creature — Elf — 2/2 — rare
Flash
When this creature enters, create a 2/2 green Bear creature token for each nontoken creature put into your graveyard from the battlefield this turn.

## Tectonic Giant
{2}{R}{R} — Creature — Elemental Giant — 3/4 — rare
Whenever this creature attacks or becomes the target of a spell an opponent controls, choose one —
• This creature deals 3 damage to each opponent.
• Exile the top two cards of your library. Choose one of them. Until the end of your next turn, you may play that card.

## Haughty Djinn
{1}{U}{U} — Creature — Djinn — */4 — rare
Flying
Haughty Djinn's power is equal to the number of instant and sorcery cards in your graveyard.
Instant and sorcery spells you cast cost {1} less to cast.

## Valeron Wardens
{2}{G} — Creature — Human Monk — 1/3 — uncommon
Renown 2 (When this creature deals combat damage to a player, if it isn't renowned, put two +1/+1 counters on it and it becomes renowned.)
Whenever a creature you control becomes renowned, draw a card.

## Darksteel Plate
{3} — Artifact — Equipment — rare
Indestructible
Equipped creature has indestructible.
Equip {2}

## Shelinda, Yevon Acolyte
{G}{W} — Legendary Creature — Human Cleric — 2/2 — rare
Lifelink
Whenever another creature you control enters, put a +1/+1 counter on that creature if its power is less than Shelinda's power. Otherwise, put a +1/+1 counter on Shelinda.

## Groom's Finery
{1}{B} — Artifact — Equipment — uncommon
Equipped creature gets +2/+0. It gets an additional +0/+2 and has deathtouch as long as an Equipment named Bride's Gown is attached to a creature you control.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Reki, the History of Kamigawa
{2}{G} — Legendary Creature — Human Shaman — 1/2 — rare
Whenever you cast a legendary spell, draw a card.

## Parallel Thoughts
{3}{U}{U} — Enchantment — rare
When this enchantment enters, search your library for seven cards, exile them in a face-down pile, and shuffle that pile. Then shuffle your library.
If you would draw a card, you may instead put the top card of the pile you exiled into your hand.

## Hashaton, Scarab's Fist
{W}{B} — Legendary Creature — Zombie Wizard — 1/3 — mythic
Whenever you discard a creature card, you may pay {2}{U}. If you do, create a tapped token that's a copy of that card, except it's a 4/4 black Zombie.

## Blinding Angel
{3}{W}{W} — Creature — Angel — 2/4 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.)
Whenever this creature deals combat damage to a player, that player skips their next combat phase.

## The Meathook Massacre
{X}{B}{B} — Legendary Enchantment — mythic
When The Meathook Massacre enters, each creature gets -X/-X until end of turn.
Whenever a creature you control dies, each opponent loses 1 life.
Whenever a creature an opponent controls dies, you gain 1 life.

## Ashling, the Extinguisher
{2}{B}{B} — Legendary Creature — Elemental Shaman — 4/4 — rare
Whenever Ashling deals combat damage to a player, choose target creature that player controls. The player sacrifices that creature.

## Doom's Time Platform
{4} — Artifact — rare
Whenever you attack, exile target nonland card from your graveyard with two time counters on it. If it doesn't have suspend, it gains suspend. (At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. If it's a creature, it has haste.)

## Academy Instructor
{2}{R} — Creature — Bolian Officer — 0/3 — uncommon
This creature gets +1/+0 for each Officer token you control.
Whenever you cast a noncreature spell, create a 1/1 red Officer creature token.

## Nimana Skydancer
{2}{B} — Creature — Human Rogue — 2/1 — common
Flash
Flying
When this creature enters, target opponent mills two cards. (They put the top two cards of their library into their graveyard.)

## Netherese Puzzle-Ward
{3}{U} — Enchantment — rare
Focus Beam — At the beginning of your upkeep, roll a d4. Scry X, where X is the result.
Perfect Illumination — Whenever you roll a die's highest natural result, draw a card.

## Sarkhan's Triumph
{2}{R} — Instant — uncommon
Search your library for a Dragon creature card, reveal it, put it into your hand, then shuffle.

## Rebuke
{2}{W} — Instant — common
Destroy target attacking creature.

## Zhuge Jin, Wu Strategist
{1}{U}{U} — Legendary Creature — Human Advisor — 1/1 — rare
{T}: Target creature can't be blocked this turn. Activate only during your turn, before attackers are declared.

## Fire Nation Attacks
{4}{R} — Instant — uncommon
Create two 2/2 red Soldier creature tokens with firebending 1. (Whenever a creature with firebending 1 attacks, add {R}. This mana lasts until end of combat.)
Flashback {8}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Festival of the Guildpact
{X}{W} — Instant — uncommon
Prevent the next X damage that would be dealt to you this turn.
Draw a card.

## Homarid Warrior
{4}{U} — Creature — Homarid Warrior — 3/3 — common
{U}: This creature gains shroud until end of turn and doesn't untap during your next untap step. Tap it. (A creature with shroud can't be the target of spells or abilities.)

## Disturbed Burial
{1}{B} — Sorcery — common
Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
Return target creature card from your graveyard to your hand.

## Dark Tutelage
{2}{B} — Enchantment — rare
At the beginning of your upkeep, reveal the top card of your library and put that card into your hand. You lose life equal to its mana value.

## Thorn Mammoth
{5}{G}{G} — Creature — Elephant — 6/6 — rare
Trample
Whenever this creature or another creature you control enters, this creature fights up to one target creature you don't control.

## Golgari Germination
{1}{B}{G} — Enchantment — uncommon
Whenever a nontoken creature you control dies, create a 1/1 green Saproling creature token.

## Ward of Bones
{6} — Artifact — rare
Each opponent who controls more creatures than you can't cast creature spells. The same is true for artifacts and enchantments.
Each opponent who controls more lands than you can't play lands.

## Overwhelming Splendor
{6}{W}{W} — Enchantment — Aura Curse — mythic
Enchant player
Creatures enchanted player controls lose all abilities and have base power and toughness 1/1.
Enchanted player can't activate abilities that aren't mana abilities or loyalty abilities.

## Void Helix
{4}{B}{B} — Instant — uncommon
Void Helix deals 5 damage to any target and you gain 5 life.

## Phial of Galadriel
{3} — Legendary Artifact — rare
If you would draw a card while you have no cards in hand, draw two cards instead.
If you would gain life while you have 5 or less life, you gain twice that much life instead.
{T}: Add one mana of any color.

## The Cave of Two Lovers
{3}{R} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Create two 1/1 white Ally creature tokens.
II — Search your library for a Mountain or Cave card, reveal it, put it into your hand, then shuffle.
III — Earthbend 3. (Target land you control becomes a 0/0 creature with haste that's still a land. Put three +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

## Cult Healer
{2}{W} — Creature — Human Doctor — 3/3 — common
Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, this creature gains lifelink until end of turn.

## Nova Hellkite
{3}{R}{R} — Creature — Dragon — 4/5 — rare
Flying, haste
When this creature enters, it deals 1 damage to target creature an opponent controls.
Warp {2}{R} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Startled Awake // Persistent Nightmare
{2}{U}{U} — Sorcery // Creature — Nightmare — mythic
Target opponent mills thirteen cards.
{3}{U}{U}: Put this card from your graveyard onto the battlefield transformed. Activate only as a sorcery. // Skulk (This creature can't be blocked by creatures with greater power.)
When this creature deals combat damage to a player, return it to its owner's hand.

## Kabira Vindicator
{3}{W} — Creature — Human Knight — 2/4 — uncommon
Level up {2}{W} ({2}{W}: Put a level counter on this. Level up only as a sorcery.)
LEVEL 2-4
3/6
Other creatures you control get +1/+1.
LEVEL 5+
4/8
Other creatures you control get +2/+2.

## Life's Finale
{4}{B}{B} — Sorcery — rare
Destroy all creatures, then search target opponent's library for up to three creature cards and put them into their graveyard. Then that player shuffles.

## Mudbrawler Cohort
{1}{R} — Creature — Goblin Warrior — 1/1 — common
Haste
This creature gets +1/+1 as long as you control another red creature.

## Ocelot Pride
{W} — Creature — Cat — 1/1 — mythic
First strike, lifelink
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
At the beginning of your end step, if you gained life this turn, create a 1/1 white Cat creature token. Then if you have the city's blessing, for each token you control that entered this turn, create a token that's a copy of it.

## Salt Road Quartermasters
{2}{G} — Creature — Human Soldier — 1/1 — uncommon
This creature enters with two +1/+1 counters on it.
{2}{G}, Remove a +1/+1 counter from this creature: Put a +1/+1 counter on target creature.

## Iroh, Tea Master
{1}{R}{W} — Legendary Creature — Human Citizen Ally — 2/2 — rare
When Iroh enters, create a Food token.
At the beginning of combat on your turn, you may have target opponent gain control of target permanent you control. When you do, create a 1/1 white Ally creature token. Put a +1/+1 counter on that token for each permanent you own that your opponents control.

## Wild Endeavor
{4}{G}{G} — Sorcery — rare
Roll two d4 and choose one result. Create a number of 3/3 green Beast creature tokens equal to that result. Then search your library for a number of basic land cards equal to the other result, put them onto the battlefield tapped, then shuffle.

## Hooded Blightfang
{2}{B} — Creature — Snake — 1/4 — rare
Deathtouch
Whenever a creature you control with deathtouch attacks, each opponent loses 1 life and you gain 1 life.
Whenever a creature you control with deathtouch deals damage to a planeswalker, destroy that planeswalker.

## Capture Sphere
{3}{U} — Enchantment — Aura — common
Flash (You may cast this spell any time you could cast an instant.)
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.

## Anoint with Affliction
{1}{B} — Instant — common
Exile target creature if it has mana value 3 or less.
Corrupted — Exile that creature instead if its controller has three or more poison counters.

## Soulcipher Board // Cipherbound Spirit
{1}{U} — Artifact // Creature — Spirit — uncommon
This artifact enters with three omen counters on it.
{1}{U}, {T}: Look at the top two cards of your library. Put one of them into your graveyard.
Whenever a creature card is put into your graveyard from anywhere, remove an omen counter from this artifact. Then if it has no omen counters on it, transform it. // Flying
This creature can block only creatures with flying.
{3}{U}: Draw two cards, then discard a card.

## Avatar of Might
{6}{G}{G} — Creature — Avatar — 8/8 — rare
If an opponent controls at least four more creatures than you, this spell costs {6} less to cast.
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)

## Cavalier of Dawn
{2}{W}{W}{W} — Creature — Elemental Knight — 4/6 — mythic
Vigilance
When this creature enters, destroy up to one target nonland permanent. Its controller creates a 3/3 colorless Golem artifact creature token.
When this creature dies, return target artifact or enchantment card from your graveyard to your hand.

## Undead Hand Ninja
{1}{B} — Creature — Zombie Ninja Villain — 2/1 — uncommon
Deathtouch
Whenever one or more creature cards leave your graveyard, each opponent loses 1 life and you gain 1 life.

## Keldon Battlewagon
{5} — Artifact Creature — Juggernaut — 0/3 — rare
Trample
This creature can't block.
When this creature attacks, sacrifice it at end of combat.
Tap an untapped creature you control: This creature gets +X/+0 until end of turn, where X is the power of the creature tapped this way.

## Disallow
{1}{U}{U} — Instant — rare
Counter target spell, activated ability, or triggered ability. (Mana abilities can't be targeted.)

## Steppe Glider
{4}{W} — Creature — Elemental — 2/4 — uncommon
Flying, vigilance
{1}{W}: Target creature with a +1/+1 counter on it gains flying and vigilance until end of turn.

## Viridescent Wisps
{G} — Instant — common
Target creature becomes green and gets +1/+0 until end of turn.
Draw a card.

## Trench Wurm
{3}{B} — Creature — Wurm — 3/3 — uncommon
{2}{R}, {T}: Destroy target nonbasic land.

## Maelstrom Djinn
{7}{U} — Creature — Djinn — 5/6 — rare
Flying
Morph {2}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, put two time counters on it and it gains vanishing. (At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)

## Plated Rootwalla
{4}{G} — Creature — Lizard — 3/3 — common
{2}{G}: This creature gets +3/+3 until end of turn. Activate only once each turn.

## Preposterous Proportions
{5}{G}{G} — Sorcery — rare
Creatures you control get +10/+10 and gain vigilance until end of turn.

## Gruesome Realization
{1}{B}{B} — Sorcery — uncommon
Choose one —
• You draw two cards and you lose 2 life.
• Creatures your opponents control get -1/-1 until end of turn.

## Aeronaut Tinkerer
{2}{U} — Creature — Human Artificer — 2/3 — common
This creature has flying as long as you control an artifact. (It can't be blocked except by creatures with flying or reach.)

## Chaotic Transformation
{5}{R} — Sorcery — rare
Exile up to one target artifact, up to one target creature, up to one target enchantment, up to one target planeswalker, and/or up to one target land. For each permanent exiled this way, its controller reveals cards from the top of their library until they reveal a card that shares a card type with it, puts that card onto the battlefield, then shuffles.

## Go-Shintai of Boundless Vigor
{1}{G} — Legendary Enchantment Creature — Shrine — 1/1 — uncommon
Trample
At the beginning of your end step, you may pay {1}. When you do, put a +1/+1 counter on target Shrine for each Shrine you control.

## Live Long and Prosper
{5}{W}{U} — Sorcery — rare
This spell can't be countered.
Double your life total. Draw cards equal to the number of cards in your hand. You have no maximum hand size until your next turn.

## Relic Seeker
{1}{W} — Creature — Human Soldier — 2/2 — rare
Renown 1 (When this creature deals combat damage to a player, if it isn't renowned, put a +1/+1 counter on it and it becomes renowned.)
When this creature becomes renowned, you may search your library for an Equipment card, reveal it, put it into your hand, then shuffle.

## Leader, Super-Genius
{2}{U}{U} — Legendary Creature — Gamma Scientist Villain — 1/3 — rare
If a creature you control would connive, instead you draw a card, then that creature connives.
At the beginning of combat on your turn, target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

## S.S. Botany Bay
{3} — Legendary Artifact — Spacecraft — 3/5 — rare
{T}: Each opponent exiles a card from their graveyard. You may exile a card from your graveyard.
Station
8+ | Flying
Whenever S.S. Botany Bay deals combat damage to a player, return each creature card you own exiled with it to the battlefield.

## Phantom Steed
{3}{U} — Creature — Horse Illusion — 4/3 — rare
Flash
When this creature enters, exile another target creature you control until this creature leaves the battlefield.
Whenever this creature attacks, create a tapped and attacking token that's a copy of the exiled card, except it's an Illusion in addition to its other types. Sacrifice that token at end of combat.

## Wall Off
{3}{W} — Instant — common
This spell costs {1} less to cast for each creature your opponents control.
Create a 0/4 colorless Wall creature token with defender. You gain 4 life.

## Crook of Condemnation
{2} — Artifact — uncommon
{1}, {T}: Exile target card from a graveyard.
{1}, Exile this artifact: Exile all graveyards.

## Waterspout Weavers
{3}{U}{U} — Creature — Merfolk Wizard — 3/3 — uncommon
Kinship — At the beginning of your upkeep, you may look at the top card of your library. If it shares a creature type with this creature, you may reveal it. If you do, each creature you control gains flying until end of turn.

## Ezuri, Claw of Progress
{2}{G}{U} — Legendary Creature — Phyrexian Elf Warrior — 3/3 — mythic
Whenever a creature you control with power 2 or less enters, you get an experience counter.
At the beginning of combat on your turn, put X +1/+1 counters on another target creature you control, where X is the number of experience counters you have.

## Call of the Conclave
{G}{W} — Sorcery — common
Create a 3/3 green Centaur creature token.

## Mikaeus, the Unhallowed
{3}{B}{B}{B} — Legendary Creature — Zombie Cleric — 5/5 — mythic
Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
Whenever a Human deals damage to you, destroy it.
Other non-Human creatures you control get +1/+1 and have undying. (When a creature with undying dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

## Haunted Library
{1}{W} — Enchantment — rare
Whenever a creature an opponent controls dies, you may pay {1}. If you do, create a 1/1 white Spirit creature token with flying.

## Kumano's Blessing
{2}{R} — Enchantment — Aura — common
Flash
Enchant creature
If a creature dealt damage by enchanted creature this turn would die, exile it instead.

## Mage-Ring Bully
{1}{R} — Creature — Human Warrior — 2/2 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
This creature attacks each combat if able.

## Inventors' Fair
(no cost) — Legendary Land — rare
At the beginning of your upkeep, if you control three or more artifacts, you gain 1 life.
{T}: Add {C}.
{4}, {T}, Sacrifice Inventors' Fair: Search your library for an artifact card, reveal it, put it into your hand, then shuffle. Activate only if you control three or more artifacts.

## Dimir Doppelganger
{1}{U}{B} — Creature — Shapeshifter — 0/2 — rare
{1}{U}{B}: Exile target creature card from a graveyard. This creature becomes a copy of that card, except it has this ability.

## Trained Arynx
{1}{W} — Creature — Cat Beast Mount — 3/1 — common
Whenever this creature attacks while saddled, it gains first strike until end of turn. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)
Saddle 2 (Tap any number of other creatures you control with total power 2 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Outland Liberator // Frenzied Trapbreaker
{1}{G} — Creature — Human Werewolf // Creature — Werewolf — 2/2 — uncommon
{1}, Sacrifice this creature: Destroy target artifact or enchantment.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // {1}, Sacrifice this creature: Destroy target artifact or enchantment.
Whenever this creature attacks, destroy target artifact or enchantment defending player controls.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Agonizing Demise
{3}{B} — Instant — common
Kicker {1}{R} (You may pay an additional {1}{R} as you cast this spell.)
Destroy target nonblack creature. It can't be regenerated. If this spell was kicked, Agonizing Demise deals damage equal to that creature's power to the creature's controller.

## Meteor Storm
{R}{G} — Enchantment — rare
{2}{R}{G}, Discard two cards at random: This enchantment deals 4 damage to any target.

## Dreadmalkin
{B} — Creature — Zombie Cat — 1/1 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
{2}{B}, Sacrifice another creature or planeswalker: Put two +1/+1 counters on this creature.

## Donatello, Turtle Techie
{3}{U} — Legendary Creature — Mutant Ninja Turtle — 3/4 — common
When Donatello enters, if you control an artifact, draw a card.

## The Immortal Sun
{6} — Legendary Artifact — mythic
Players can't activate planeswalkers' loyalty abilities.
At the beginning of your draw step, draw an additional card.
Spells you cast cost {1} less to cast.
Creatures you control get +1/+1.

## Wardscale Dragon
{4}{W}{W} — Creature — Dragon — 4/4 — uncommon
Flying
As long as this creature is attacking, defending player can't cast spells.

## Basim Ibn Ishaq
{U}{B} — Legendary Creature — Human Assassin — 2/2 — rare
Whenever you cast a historic spell, draw a card. Basim Ibn Ishaq can't be blocked this turn. This ability triggers only once each turn. (Artifacts, legendaries, and Sagas are historic.)
Whenever Basim Ibn Ishaq deals combat damage to a player, put a +1/+1 counter on it.

## Flamekin Gildweaver
{3}{R} — Creature — Elemental Sorcerer — 4/3 — common
Trample
When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Kaijin of the Vanishing Touch
{1}{U} — Creature — Spirit — 0/3 — uncommon
Defender (This creature can't attack.)
Whenever this creature blocks a creature, return that creature to its owner's hand at end of combat. (Return it only if it's on the battlefield.)

## Unexplained Disappearance
{1}{U} — Instant — common
Return target creature to its owner's hand.
Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

## Obyra's Attendants // Desperate Parry
{4}{U} // {1}{U} — Creature — Faerie Wizard // Instant — Adventure — 3/4 — common
Flying // Target creature gets -4/-0 until end of turn. (Then exile this card. You may cast the creature later from exile.)

## Flensing Raptor
{2}{W} — Creature — Phyrexian Bird — 2/2 — common
Flying
Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
When this creature enters, another target creature you control with toxic gets +1/+1 and gains flying until end of turn.

## Copy Enchantment
{2}{U} — Enchantment — rare
You may have this enchantment enter as a copy of any enchantment on the battlefield.

## Gush
{4}{U} — Instant — common
You may return two Islands you control to their owner's hand rather than pay this spell's mana cost.
Draw two cards.

## Aether Snap
{3}{B}{B} — Sorcery — rare
Remove all counters from all permanents and exile all tokens.

## Reverberation
{2}{U}{U} — Instant — rare
All damage that would be dealt this turn by target sorcery spell is dealt to that spell's controller instead.

## Wizard's Spellbook
{5}{U}{U} — Artifact — Book — rare
{T}: Exile target instant or sorcery card from a graveyard. Roll a d20. Activate only as a sorcery.
1—9 | Copy that card. You may cast the copy.
10—19 | Copy that card. You may cast the copy by paying {1} rather than paying its mana cost.
20 | Copy each card exiled with this artifact. You may cast any number of the copies without paying their mana costs.

## Spinning Wheel
{3} — Artifact — uncommon
{T}: Add one mana of any color.
{5}, {T}: Tap target creature.

## Razorgrass Invoker
{3}{G} — Creature — Elf Scout — 4/3 — common
Vigilance (Attacking doesn't cause this creature to tap.)
{8}: This creature and up to one other target creature each get +3/+3 until end of turn.

## Delightful Discovery
{4}{U} — Instant — uncommon
This spell costs {1} less to cast for each spell your opponents have cast this turn.
Scry 2, then draw two cards. (To scry 2, look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Inevitable Betrayal
(no cost) — Sorcery — rare
Suspend 3—{1}{U}{U} (Rather than cast this card from your hand, pay {1}{U}{U} and exile it with three time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)
Search target opponent's library for a creature card and put that card onto the battlefield under your control. Then that player shuffles.

## Memories Returning
{2}{U}{U} — Sorcery — rare
Reveal the top five cards of your library. Put one of them into your hand. Then choose an opponent. They put one on the bottom of your library. Then you put one into your hand. Then they put one on the bottom of your library. Put the other into your hand.
Flashback {7}{U}{U}

## Curiosity Crafter
{3}{U} — Creature — Bird Wizard — 3/3 — rare
Flying
You have no maximum hand size.
Whenever a creature token you control deals combat damage to a player, draw a card.

## Sun Clasp
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+3.
{W}: Return enchanted creature to its owner's hand.

## Binding Agony
{1}{B} — Enchantment — Aura — common
Enchant creature
Whenever enchanted creature is dealt damage, this Aura deals that much damage to that creature's controller.

## Synapse Sliver
{4}{U} — Creature — Sliver — 3/3 — rare
Whenever a Sliver deals combat damage to a player, its controller may draw a card.

## Shower of Arrows
{2}{G} — Instant — common
Destroy target artifact, enchantment, or creature with flying. Scry 1.

## Golgari Cluestone
{3} — Artifact — common
{T}: Add {B} or {G}.
{B}{G}, {T}, Sacrifice this artifact: Draw a card.

## Precognition Field
{3}{U} — Enchantment — rare
You may look at the top card of your library any time.
You may cast instant and sorcery spells from the top of your library.
{3}: Exile the top card of your library.

## Arcum's Astrolabe
{S} — Snow Artifact — common
({S} can be paid with one mana from a snow source.)
When this artifact enters, draw a card.
{1}, {T}: Add one mana of any color.

## Tattermunge Witch
{1}{R/G} — Creature — Goblin Shaman — 2/1 — uncommon
{R}{G}: Each blocked creature gets +1/+0 and gains trample until end of turn.

## Angler Turtle
{5}{U}{U} — Creature — Turtle — 5/7 — rare
Hexproof
Creatures your opponents control attack each combat if able.

## Botanical Brawler
{G}{W} — Creature — Elemental Warrior — 0/0 — uncommon
Trample
This creature enters with two +1/+1 counters on it.
Whenever one or more +1/+1 counters are put on another permanent you control, if it's the first time +1/+1 counters have been put on that permanent this turn, put a +1/+1 counter on this creature.

## Morality Shift
{5}{B}{B} — Sorcery — rare
Exchange your graveyard and library. Then shuffle your library.

## Thornscape Apprentice
{G} — Creature — Human Wizard — 1/1 — common
{R}, {T}: Target creature gains first strike until end of turn.
{W}, {T}: Tap target creature.

## Brilliant Spectrum
{3}{U} — Sorcery — common
Converge — Draw X cards, where X is the number of colors of mana spent to cast this spell. Then discard two cards.

## Chandra's Pyreling
{1}{R} — Creature — Elemental Lizard — 1/3 — uncommon
Whenever a source you control deals noncombat damage to an opponent, this creature gets +1/+0 and gains double strike until end of turn. (It deals both first-strike and regular combat damage.)

## Sokka, Tenacious Tactician
{1}{U}{R}{W} — Legendary Creature — Human Warrior Ally — 3/3 — rare
Menace, prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Other Allies you control have menace and prowess.
Whenever you cast a noncreature spell, create a 1/1 white Ally creature token.

## Triton Cavalry
{3}{U} — Creature — Merfolk Soldier — 2/4 — uncommon
Heroic — Whenever you cast a spell that targets this creature, you may return target enchantment to its owner's hand.

## Deem Worthy
{4}{R} — Instant — uncommon
Deem Worthy deals 7 damage to target creature.
Cycling {3}{R} ({3}{R}, Discard this card: Draw a card.)
When you cycle this card, you may have it deal 2 damage to target creature.

## Guardian of the Halls
{1}{G} — Creature — Elf Soldier — 2/2 — common
Trample
{5}{G}{G}: Put three +1/+1 counters on this creature.

## Taste of Death
{4}{B}{B} — Sorcery — rare
Each player sacrifices three creatures of their choice. You create three Food tokens. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Claim Jumper
{2}{W} — Creature — Rabbit Mercenary — 3/3 — rare
Vigilance
When this creature enters, if an opponent controls more lands than you, you may search your library for a Plains card and put it onto the battlefield tapped. Then if an opponent controls more lands than you, repeat this process once. If you search your library this way, shuffle.

## Ravaging Blaze
{X}{R}{R} — Instant — uncommon
Ravaging Blaze deals X damage to target creature.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, Ravaging Blaze also deals X damage to that creature's controller.

## Roaming Ghostlight
{3}{U}{U} — Creature — Spirit — 3/2 — common
Flying
When this creature enters, return up to one target non-Spirit creature to its owner's hand.

## Murasa Rootgrazer
{G}{W} — Creature — Beast — 2/3 — uncommon
Vigilance
{T}: You may put a basic land card from your hand onto the battlefield.
{T}: Return target basic land you control to its owner's hand.

## Vectis Dominator
{1}{W}{B} — Artifact Creature — Human Wizard — 0/2 — common
{T}: Tap target creature unless its controller pays 2 life.

## Legacy Weapon
{7} — Legendary Artifact — mythic
{W}{U}{B}{R}{G}: Exile target permanent.
If Legacy Weapon would be put into a graveyard from anywhere, reveal Legacy Weapon and shuffle it into its owner's library instead.

## Boulder Dash
{1}{R} — Sorcery — uncommon
Boulder Dash deals 2 damage to any target and 1 damage to any other target.

## Edgar, Ancient Bloodlord
{W}{B} — Legendary Creature — Vampire Noble — 2/3 — uncommon
Whenever another creature or planeswalker you control dies, you gain 1 life.
{2}, Sacrifice another creature or planeswalker: Put a +1/+1 counter on Edgar. He gains menace until end of turn. (He can't be blocked except by two or more creatures.)

## Hurricane
{X}{G} — Sorcery — rare
Hurricane deals X damage to each creature with flying and each player.

## Too Greedily, Too Deep
{5}{B}{R} — Sorcery — rare
Put target creature card from a graveyard onto the battlefield under your control. That creature deals damage equal to its power to each other creature.

## Queen's Commission
{2}{W} — Sorcery — common
Create two 1/1 white Vampire creature tokens with lifelink.

## Markov Warlord
{5}{R} — Creature — Vampire Warrior — 4/4 — uncommon
Haste (This creature can attack and {T} as soon as it comes under your control.)
When this creature enters, up to two target creatures can't block this turn.

## Azorius Locket
{3} — Artifact — common
{T}: Add {W} or {U}.
{W/U}{W/U}{W/U}{W/U}, {T}, Sacrifice this artifact: Draw two cards.

## Mind Rake
{2}{B} — Sorcery — common
Target player discards two cards.
Overload {1}{B} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Regal Imperiosaur
{1}{G}{G} — Creature — Dinosaur — 5/4 — rare
Other Dinosaurs you control get +1/+1.

## Mystic Visionary
{1}{W} — Creature — Human Nomad Mystic — 2/1 — common
Threshold — This creature has flying as long as there are seven or more cards in your graveyard.

## Foot Mystic
{3}{B} — Creature — Human Ninja Warlock — 2/4 — common
Lifelink
Disappear — When this creature enters, if a permanent left the battlefield under your control this turn, create a 1/1 black Ninja creature token.

## Patrol Signaler
{1}{W} — Creature — Kithkin Soldier — 1/1 — uncommon
{1}{W}, {Q}: Create a 1/1 white Kithkin Soldier creature token. ({Q} is the untap symbol.)

## Alaborn Cavalier
{2}{W}{W} — Creature — Human Knight — 2/2 — uncommon
Whenever this creature attacks, you may tap target creature.

## Slumbering Keepguard
{W} — Creature — Human Knight — 1/1 — common
Whenever an enchantment you control enters, scry 1.
{2}{W}: This creature gets +1/+1 until end of turn for each enchantment you control.

## Woodland Weavemaster
{1}{G} — Creature — Elf Druid — 1/2 — uncommon
Vigilance
Whenever another Elf you control enters, this creature gets +1/+1 until end of turn.
{T}: Add X mana of any one color, where X is this creature's power. Spend this mana only to cast Elf spells and activate abilities of Elf sources.

## Mycosynth Fiend
{2}{G} — Creature — Phyrexian Horror — 2/2 — uncommon
This creature gets +1/+1 for each poison counter your opponents have.

## Peer Past the Veil
{2}{R}{G} — Instant — rare
Discard your hand. Then draw X cards, where X is the number of card types among cards in your graveyard.

## Aether Helix
{3}{G}{U} — Sorcery — uncommon
Return target permanent to its owner's hand. Return target permanent card from your graveyard to your hand.

## Sage of Ancient Lore // Werewolf of Ancient Hunger
{4}{G} — Creature — Human Shaman Werewolf // Creature — Werewolf — */* — rare
Sage of Ancient Lore's power and toughness are each equal to the number of cards in your hand.
When this creature enters, draw a card.
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Vigilance, trample
Werewolf of Ancient Hunger's power and toughness are each equal to the total number of cards in all players' hands.
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Commune with Beavers
{G} — Sorcery — common
Look at the top three cards of your library. You may reveal an artifact, creature, or land card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

## Skyshroud Blessing
{1}{G} — Instant — uncommon
All lands gain shroud until end of turn. (They can't be the targets of spells or abilities.)
Draw a card.

## Insidious Dreams
{3}{B} — Instant — rare
As an additional cost to cast this spell, discard X cards.
Search your library for X cards, then shuffle and put those cards on top in any order.

## Second Breakfast
{2}{W} — Instant — common
Up to two target creatures each get +2/+1 until end of turn. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Syphon Soul
{2}{B} — Sorcery — common
Syphon Soul deals 2 damage to each other player. You gain life equal to the damage dealt this way.

## Witherbloom Pledgemage
{3}{B/G}{B/G} — Creature — Treefolk Warlock — 5/5 — common
Magecraft — Whenever you cast or copy an instant or sorcery spell, you gain 1 life.

## Aggressive Mammoth
{3}{G}{G}{G} — Creature — Elephant — 8/8 — rare
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
Other creatures you control have trample.

## Skittish Kavu
{1}{R} — Creature — Kavu — 1/1 — uncommon
This creature gets +1/+1 as long as no opponent controls a white or blue creature.

## Melee
{4}{R} — Instant — uncommon
Cast this spell only during combat on your turn before blockers are declared.
You choose which creatures block this combat and how those creatures block.
Whenever a creature attacks and isn't blocked this combat, untap it and remove it from combat.

## Harmless Offering
{2}{R} — Sorcery — rare
Target opponent gains control of target permanent you control.

## Crown of Empires
{2} — Artifact — uncommon
{3}, {T}: Tap target creature. Gain control of that creature instead if you control artifacts named Scepter of Empires and Throne of Empires.

## Planar Ally
{3}{W}{W} — Creature — Angel — 3/3 — common
Flying
Whenever this creature attacks, venture into the dungeon. (Enter the first room or advance to the next room.)

## Skeleton Shard
{3} — Artifact — uncommon
{3}, {T} or {B}, {T}: Return target artifact creature card from your graveyard to your hand.

## Rag Dealer
{B} — Creature — Human Rogue — 1/1 — common
{2}{B}, {T}: Exile up to three target cards from a single graveyard.

## Selesnya Sentry
{2}{W} — Creature — Elephant Soldier — 3/2 — common
{5}{G}: Regenerate this creature.

## Gonti, Canny Acquisitor
{2}{B}{G}{U} — Legendary Creature — Aetherborn Rogue — 5/5 — mythic
Spells you cast but don't own cost {1} less to cast.
Whenever one or more creatures you control deal combat damage to a player, look at the top card of that player's library, then exile it face down. You may play that card for as long as it remains exiled, and mana of any type can be spent to cast that spell.

## Gnarlback Rhino
{2}{G}{G} — Creature — Rhino — 4/4 — uncommon
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
Whenever you cast a spell that targets this creature, draw a card.

## Quickling
{1}{U} — Creature — Faerie Rogue — 2/2 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Flying
When this creature enters, sacrifice it unless you return another creature you control to its owner's hand.

## Mortis Dogs
{3}{B} — Creature — Phyrexian Dog — 2/2 — common
Whenever this creature attacks, it gets +2/+0 until end of turn.
When this creature dies, target player loses life equal to its power.

## Burning Sun's Avatar
{3}{R}{R}{R} — Creature — Dinosaur Avatar — 6/6 — rare
When this creature enters, it deals 3 damage to target opponent or planeswalker and 3 damage to up to one target creature.

## Encircling Fissure
{2}{W} — Instant — uncommon
Prevent all combat damage that would be dealt this turn by creatures target opponent controls.
Awaken 2—{4}{W} (If you cast this spell for {4}{W}, also put two +1/+1 counters on target land you control and it becomes a 0/0 Elemental creature with haste. It's still a land.)

## Aeronaut's Wings
{2} — Artifact — Equipment — common
Equipped creature gets +1/+0 and has flying.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Double Trouble
{4}{R} — Instant — rare
Double the power of each creature you control until end of turn.

## Paradigm Shift
{1}{U} — Sorcery — rare
Exile all cards from your library. Then shuffle your graveyard into your library.

## Spire Patrol
{2}{W}{U} — Creature — Human Soldier — 3/2 — uncommon
Flying
When this creature enters, tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.

## Riparian Tiger
{3}{G}{G} — Creature — Cat — 4/4 — common
Trample
When this creature enters, you get {E}{E} (two energy counters).
Whenever this creature attacks, you may pay {E}{E}. If you do, it gets +2/+2 until end of turn.

## Meddling Mage
{W}{U} — Creature — Human Wizard — 2/2 — rare
As this creature enters, choose a nonland card name.
Spells with the chosen name can't be cast.

## Spitting Dilophosaurus
{2}{B} — Creature — Dinosaur — 3/2 — rare
Whenever this creature enters or attacks, put a -1/-1 counter on up to one target creature.
Creatures your opponents control with -1/-1 counters on them can't block.

## Liability
{1}{B}{B} — Enchantment — rare
Whenever a nontoken permanent is put into a player's graveyard from the battlefield, that player loses 1 life.

## Warp World
{5}{R}{R}{R} — Sorcery — rare
Each player shuffles all permanents they own into their library, then reveals that many cards from the top of their library. Each player puts all artifact, creature, and land cards revealed this way onto the battlefield, then does the same for enchantment cards, then puts all cards revealed this way that weren't put onto the battlefield on the bottom of their library.

## Eland Umbra
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +0/+4.
Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

## Fledgling Imp
{2}{B} — Creature — Imp — 2/2 — common
{B}, Discard a card: This creature gains flying until end of turn.

## Honored Heirloom
{3} — Artifact — common
{T}: Add one mana of any color.
{2}, {T}: Exile target card from a graveyard.

## Kaya, Geist Hunter
{1}{W}{B} — Legendary Planeswalker — Kaya — mythic
+1: Creatures you control gain deathtouch until end of turn. Put a +1/+1 counter on up to one target creature token you control.
−2: Until end of turn, if one or more tokens would be created under your control, twice that many of those tokens are created instead.
−6: Exile all cards from all graveyards, then create a 1/1 white Spirit creature token with flying for each card exiled this way.

## Elder Brain
{5}{B}{B} — Creature — Horror — 6/6 — rare
Menace
Whenever this creature attacks a player, exile all cards from that player's hand, then they draw that many cards. You may play lands and cast spells from among the exiled cards for as long as they remain exiled. If you cast a spell this way, you may spend mana as though it were mana of any color to cast it.

## Ophiomancer
{2}{B} — Creature — Human Shaman — 2/2 — rare
At the beginning of each upkeep, if you control no Snakes, create a 1/1 black Snake creature token with deathtouch.

## Release the Ants
{1}{R} — Instant — uncommon
Release the Ants deals 1 damage to any target. Clash with an opponent. If you win, return Release the Ants to its owner's hand. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Covert Operative
{4}{U} — Creature — Human Wizard — 3/2 — common
This creature can't be blocked.

## Corsairs of Umbar
{3}{U} — Creature — Human Pirate — 3/3 — rare
{2}{U}: Target Goblin, Orc, or Pirate can't be blocked this turn.
Whenever this creature deals combat damage to a player, amass Orcs 3. (Put three +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

## Crackling Drake
{U}{U}{R}{R} — Creature — Drake — */4 — uncommon
Flying
Crackling Drake's power is equal to the total number of instant and sorcery cards you own in exile and in your graveyard.
When this creature enters, draw a card.

## Foundry Hornet
{3}{B} — Creature — Insect — 2/3 — uncommon
Flying
When this creature enters, if you control a creature with a +1/+1 counter on it, creatures your opponents control get -1/-1 until end of turn.

## Elemental Uprising
{1}{G} — Instant — common
Target land you control becomes a 4/4 Elemental creature with haste until end of turn. It's still a land. It must be blocked this turn if able.

## Diminish
{U} — Instant — common
Target creature has base power and toughness 1/1 until end of turn.

## Walk the Plank
{B}{B} — Sorcery — uncommon
Destroy target non-Merfolk creature.

## Shield Wall
{1}{W} — Instant — common
Creatures you control get +0/+2 until end of turn.

## Necrosquito
{3}{B} — Creature — Phyrexian Insect — 0/0 — uncommon
Flying
This creature enters with two oil counters on it.
This creature gets +1/+1 for each oil counter on it.
Whenever another creature or artifact you control is put into a graveyard from the battlefield, put an oil counter on this creature.

## Wedding Invitation
{2} — Artifact — common
When this artifact enters, draw a card.
{T}, Sacrifice this artifact: Target creature can't be blocked this turn. If it's a Vampire, it also gains lifelink until end of turn.

## Conjurer's Ban
{W}{B} — Sorcery — uncommon
Choose a card name. Until your next turn, spells with the chosen name can't be cast and lands with the chosen name can't be played.
Draw a card.

## Kruge, Genesis Seeker
{2}{R} — Legendary Creature — Klingon Officer — 2/2 — uncommon
Whenever Kruge attacks, attacking Klingons you control get +1/+1 until end of turn.

## Thunderkin Awakener
{1}{R} — Creature — Elemental Shaman — 1/2 — rare
Haste
Whenever this creature attacks, choose target Elemental creature card in your graveyard with toughness less than this creature's toughness. Return that card to the battlefield tapped and attacking. Sacrifice it at the beginning of the next end step.

## Infernal Phantom
{3}{R} — Creature — Spirit — 2/3 — uncommon
Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, this creature gets +2/+0 until end of turn.
When this creature dies, it deals damage equal to its power to any target.

## Hulldrifter
{3}{U}{U} — Artifact — Vehicle — 3/2 — common
Flying
When this Vehicle enters, draw two cards.
Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

## Ascendant Dustspeaker
{4}{W} — Creature — Orc Cleric — 3/4 — common
Flying
When this creature enters, put a +1/+1 counter on another target creature you control.
At the beginning of combat on your turn, exile up to one target card from a graveyard.

## Case of the Locked Hothouse
{3}{G} — Enchantment — Case — rare
You may play an additional land on each of your turns.
To solve — You control seven or more lands. (If unsolved, solve at the beginning of your end step.)
Solved — You may look at the top card of your library any time, and you may play lands and cast creature and enchantment spells from the top of your library.

## Elenda's Hierophant
{2}{W} — Creature — Vampire Cleric — 1/1 — rare
Flying
Whenever you gain life, put a +1/+1 counter on this creature.
When this creature dies, create X 1/1 white Vampire creature tokens with lifelink, where X is its power.

## Crystal Vein
(no cost) — Land — uncommon
{T}: Add {C}.
{T}, Sacrifice this land: Add {C}{C}.

## Redemption Choir
{2}{W}{W} — Creature — Vampire Cleric — 3/3 — rare
Lifelink
Coven — Whenever this creature enters or attacks, if you control three or more creatures with different powers, return target permanent card with mana value 3 or less from your graveyard to the battlefield.

## Serra's Guardian
{4}{W}{W} — Creature — Angel — 5/5 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.)
Vigilance (Attacking doesn't cause this creature to tap.)
Other creatures you control have vigilance.

## Templar Knight
{1}{W} — Creature — Human Knight — 3/1 — uncommon
Vigilance
{W}, Tap five untapped attacking creatures you control named Templar Knight: Search your library for a legendary artifact card, put it onto the battlefield, then shuffle.
A deck can have any number of cards named Templar Knight.

## Magma Burst
{3}{R} — Instant — common
Kicker—Sacrifice two lands. (You may sacrifice two lands in addition to any other costs as you cast this spell.)
Magma Burst deals 3 damage to any target. If this spell was kicked, it deals 3 damage to another target.

## Goldmeadow Stalwart
{W} — Creature — Kithkin Soldier — 2/2 — uncommon
As an additional cost to cast this spell, reveal a Kithkin card from your hand or pay {3}.

## Preening Champion
{2}{U} — Creature — Bird Knight — 2/2 — common
Flying
When this creature enters, create a 1/1 blue and red Elemental creature token.

## Change the Equation
{1}{U} — Instant — uncommon
Choose one —
• Counter target spell with mana value 2 or less.
• Counter target red or green spell with mana value 6 or less.

## Dreadbore
{B}{R} — Sorcery — rare
Destroy target creature or planeswalker.

## Static Prison
{W} — Enchantment — uncommon
When this enchantment enters, exile target nonland permanent an opponent controls until this enchantment leaves the battlefield. You get {E}{E} (two energy counters).
At the beginning of your first main phase, sacrifice this enchantment unless you pay {E}.

## Chain of Acid
{3}{G} — Sorcery — uncommon
Destroy target noncreature permanent. Then that permanent's controller may copy this spell and may choose a new target for that copy.

## Baleful Mastery
{3}{B} — Instant — rare
You may pay {1}{B} rather than pay this spell's mana cost.
If the {1}{B} cost was paid, an opponent draws a card.
Exile target creature or planeswalker.

## Earth Tremor
{3}{R} — Instant — common
Earth Tremor deals damage to target creature or planeswalker equal to the number of lands you control.

## Pennon Blade
{3} — Artifact — Equipment — uncommon
Equipped creature gets +1/+1 for each creature you control.
Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

## Infernal Tribute
{B}{B}{B} — Enchantment — rare
{2}, Sacrifice a nontoken permanent: Draw a card.

## Jin-Gitaxias // The Great Synthesis
{3}{U}{U} — Legendary Creature — Phyrexian Praetor // Enchantment — Saga — 5/5 — mythic
Ward {2}
Whenever you cast a noncreature spell with mana value 3 or greater, draw a card.
{3}{U}: Exile Jin-Gitaxias, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery and only if you have seven or more cards in hand. // (As this Saga enters and after your draw step, add a lore counter.)
I — Draw cards equal to the number of cards in your hand. You have no maximum hand size for as long as you control this Saga.
II — Return all non-Phyrexian creatures to their owners' hands.
III — You may cast any number of spells from your hand without paying their mana costs. Exile this Saga, then return it to the battlefield (front face up).
