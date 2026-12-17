# Needs reading sheet

Read docs/needs-brief.md first. One answer line per card, in this order:

    Card Name | need: tag, tag | want: tag, tag | n: 1, 3, 5 or 7 | test: what the other card must be or do | yes: Card; Card | no: Card; Card | why: a short clause

## Tags the engine can match

- `tokens`: Creature tokens (a wide board, creatures to sacrifice).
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
- `scry`: Scry sources, for payoffs that trigger on scry.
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
- `mana-sink`: Makes more mana than a hand can use and wants somewhere to put it (Axebane Guardian).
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
- `auras`: Auras: cards that count, fetch or reward Auras (computed from the type line).
- `cycling`: Cycling cards (payoffs for cycling or discarding them).
- `treasure`: Treasure makers (cards that count or spend Treasures).
- `defender`: Creatures with defender (payoffs that count them or let them attack).
- `gold`: Multicolored cards (payoffs for casting or controlling them).
- `colorless`: Colorless spells and creatures ("colorless spells you cast", "another colorless creature").
- `untap`: Ways to untap it (inspired, "whenever this becomes untapped").
- `flash`: Instants and flash cards ("whenever you cast a spell during an opponent's turn").
- `activated-ability`: Creatures with activated abilities (cost reducers, "whenever you activate an ability").
- `dice`: Cards that roll dice ("whenever you roll one or more dice").
- `counter-giver`: Counters put on this card ("whenever one or more +1/+1 counters are put on this creature"). A creature that only grows itself does not help; `counters
- `time-counters`: Moves time counters on other things (Rift Elemental, Timecrafting, Jhoira's Timebug): wants cards that carry them.
- `clues`: Wants Clues without making them: "sacrifice a Clue", "whenever you investigate" (Daring Sleuth, Erdwal Illuminator).
- `blood`: Spends Blood tokens without making them: "sacrifice a Blood token" (Wedding Security).
- `prepare`: Prepares other creatures, or copies prepared spells, and is no prepare creature itself (Skycoach Waypoint, Codie, Ravenous Codex).
- `opp-mill`: Counts or uses an opponent's graveyard and not its own (Nihilith, Expedition Lookout, Geth).
- `modal`: Rewards choosing modes: "you face a dilemma as you choose modes" (Captain Benjamin Sisko, Seven of Nine, Elim Garak).
- `day-night`: Day and night cards: a card that asks whether it is day or night, and the daybound cards themselves (like with like).
- `attacks-alone`: More rewards for attacking alone (like with like: they all land on one attacker).
- `drain`: Ways to make the opponent lose life: cards that check whether an opponent lost life this turn (spectacle, bloodthirst, speed).
- `top-manipulation`: Ways to set up the top of your library: miracles, and cards that play or reveal the top card.
- `extra-draw`: Extra card draw: cards that count the cards drawn in a turn ('your second card each turn', 'for each card you've drawn this turn', 'whenever you draw 
- `charge-counters`: Charge counters: the few cards that put charge counters on other things or count them; all charge-counter cards also like proliferate.
- `death-payoff`: Rewards for creatures dying: asked for by sacrifice outlets, which already ask for things worth sacrificing.
- `empty-hand`: Wants your hand empty or nearly so: hellbent, "no cards in hand" (computed from the words). Like with like.
- `artifact-tokens`: Cards that make artifact tokens (for cards that count or reward artifact tokens, not artifacts in general).
- `lands-in-graveyard`: Ways to put your own lands into the graveyard (for cards that count, return or reward land cards there).
- `vigilance`: Creatures and Vehicles with vigilance, their own or one they give themselves under a condition (computed from the keyword).
- `double-strike`: Creatures and Vehicles with double strike, their own or one they give themselves under a condition (computed from the keyword).
- `first-strike`: Creatures and Vehicles with first strike, their own or one they give themselves under a condition (computed from the keyword).
- `deathtouch`: Creatures and Vehicles with deathtouch, their own or one they give themselves under a condition (computed from the keyword).
- `haste`: Creatures and Vehicles with haste, their own or one they give themselves under a condition (computed from the keyword).
- `hexproof`: Creatures and Vehicles with hexproof, their own or one they give themselves under a condition (computed from the keyword).
- `indestructible`: Creatures and Vehicles with indestructible, their own or one they give themselves under a condition (computed from the keyword).
- `lifelink`: Creatures and Vehicles with lifelink, their own or one they give themselves under a condition (computed from the keyword).
- `menace`: Creatures and Vehicles with menace, their own or one they give themselves under a condition (computed from the keyword).
- `reach`: Creatures and Vehicles with reach, their own or one they give themselves under a condition (computed from the keyword).
- `trample`: Creatures and Vehicles with trample, their own or one they give themselves under a condition (computed from the keyword).
- `ward`: Creatures and Vehicles with ward, their own or one they give themselves under a condition (computed from the keyword).
- `discounted-highcost`: A card with mana value 4 or more that has a way to cost less: delve, affinity, convoke, improvise, emerge, evoke, madness, suspend, "this spell costs 
- `freeze`: Keeps an opposing permanent tapped past this turn: stun counters, "doesn't untap during its controller's next untap step" (computed). A freeze that do
- `land-creatures`: Lands that become creatures, for cards that reward "land creatures you control".
- `mutate`: Has mutate or rewards mutating (computed from the keyword). Mutate cards want each other and a non-Human creature to mutate onto (`has:creature+not:hu
- `targeted-ability`: Permanents with an activated or triggered ability that targets, for "becomes the target of an ability you control" (Loki, God of Mischief).
- `taps-own`: Ways to tap your own creatures, for "whenever this creature becomes tapped" and untap-symbol costs.
- `pays-life`: Cards that cost you life, for "whenever you lose life" and low-life payoffs (Death's Shadow).
- `self-damage`: Ways to damage your own creatures, for enrage and "whenever this creature is dealt damage".
- `sacrifice`: Fodder of any kind to sacrifice: tokens, Treasure, Food, creatures that die well. A card that says "sacrifice a creature" asks for `tokens` and `death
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
- `removal`: Removal that kills ("whenever a creature an opponent controls dies"); supplied by the removal role.
- `noncreature`: Noncreature spells of any kind: instants, sorceries, Auras, Equipment, artifacts (prowess, "whenever you cast a noncreature spell"). A card that says 
- `evasion`: A creature that gets past blockers, by any means: flying, menace, trample, shadow, fear, intimidate, skulk, horsemanship, or "can't be blocked". The p
- `fixing`: Mana fixing: lands and mana sources that make two or more colors. Asked for by gold cards with three or more colored mana symbols (hybrid symbols not 
- `tribe-<type>`, `card:Exact_Name`, `has:type+mv<=N`, `devotion-W/U/B/R/G`; anything else after a question mark: `?plain words`

# Cards

## Vermin Gorger
{1}{B} — Creature — Vampire — 2/2 — common
{T}, Sacrifice another creature: Each opponent loses 2 life and you gain 2 life.

## Hammerhead, Maggia Boss
{1}{B} — Legendary Creature — Human Rogue Villain — 2/1 — uncommon
Sacrifice another creature or artifact: Put a +1/+1 counter on Hammerhead.

## Mockingbird
{X}{U} — Creature — Bird Bard — 1/1 — rare
Flying
You may have this creature enter as a copy of any creature on the battlefield with mana value less than or equal to the amount of mana spent to cast this creature, except it's a Bird in addition to its other types and it has flying.

## Pyre of Heroes
{2} — Artifact — rare
{2}, {T}, Sacrifice a creature: Search your library for a creature card that shares a creature type with the sacrificed creature and has mana value equal to 1 plus that creature's mana value. Put that card onto the battlefield, then shuffle. Activate only as a sorcery.

## Lagrella, the Magpie
{G}{W}{U} — Legendary Creature — Human Soldier — 2/3 — uncommon
When Lagrella enters, exile any number of other target creatures controlled by different players until Lagrella leaves the battlefield. When an exiled card enters under your control this way, put two +1/+1 counters on it.

## Iceman and Firestar
{2}{U/R}{U/R} — Legendary Creature — Mutant Hero — 3/3 — uncommon
Flying
Whenever you cast a blue spell, tap up to one target creature.
Whenever you cast a red spell, you may discard a card. If you do, draw a card.

## Press the Enemy
{2}{U}{U} — Instant — rare
Return target spell or nonland permanent an opponent controls to its owner's hand. You may cast an instant or sorcery spell with equal or lesser mana value from your hand without paying its mana cost.

## Silver Surfer, Cosmic Voyager
{4}{U}{U} — Legendary Creature — Alien Hero — 5/5 — rare
Flash
Flying
When Silver Surfer enters, exile any number of other target permanents you control. Return those cards to the battlefield under their owner's control at the beginning of the next end step. If a land enters this way, it enters tapped.

## D'Ghor Bloodletter
{2}{B} — Creature — Klingon Assassin — 2/2 — uncommon
When this creature enters, choose one —
• All other creatures get -1/-1 until end of turn.
• Each player sacrifices a creature of their choice.

## Lilysplash Mentor
{2}{G}{U} — Creature — Frog Druid — 4/4 — uncommon
Reach
{1}{G}{U}: Exile another target creature you control, then return it to the battlefield under its owner's control with a +1/+1 counter on it. Activate only as a sorcery.

## The Fugitive Doctor
{3}{R}{G} — Legendary Creature — Time Lord Doctor — 4/4 — rare
When The Fugitive Doctor enters, investigate.
Whenever The Fugitive Doctor attacks, you may sacrifice a Clue. When you do, target instant or sorcery card in your graveyard gains flashback {2}{R}{G} until end of turn. (You may cast that card from your graveyard for its flashback cost. Then exile it.)

## Romulan Bird-of-Prey
{1}{U} — Artifact — Spacecraft — 4/4 — rare
Cloaking Device — As long as this Spacecraft isn't a creature, it has hexproof.
Whenever you cast a noncreature spell, if this Spacecraft isn't a creature, put two charge counters on it.
Station
8+ | Flying

## Mikey & Leo, Chaos & Order
{G/W}{G/W} — Legendary Creature — Mutant Ninja Turtle — 2/2 — rare
Whenever you put a counter on a creature you control, draw a card. This ability triggers only once each turn.

## Bloodshot Trainee
{3}{R} — Creature — Goblin Warrior — 2/3 — uncommon
{T}: This creature deals 4 damage to target creature. Activate only if this creature's power is 4 or greater.

## Ore-Rich Stalactite // Cosmium Catalyst
{1}{R} — Artifact // Artifact — rare
{T}: Add {R}. Spend this mana only to cast an instant or sorcery spell.
Craft with four or more red instant and/or sorcery cards {3}{R}{R} ({3}{R}{R}, Exile this artifact, Exile the four or more from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // {1}{R}, {T}: Choose an exiled card used to craft this artifact at random. You may cast that card without paying its mana cost.

## Hearth Elemental // Stoke Genius
{5}{R} // {1}{R} — Creature — Elemental // Sorcery — Adventure — 4/5 — uncommon
This spell costs {X} less to cast, where X is the number of cards in your graveyard that are instant cards, sorcery cards, and/or have an Adventure. // Discard your hand, then draw two cards. (Then exile this card. You may cast the creature later from exile.)

## Culling Dais
{2} — Artifact — uncommon
{T}, Sacrifice a creature: Put a charge counter on this artifact.
{1}, Sacrifice this artifact: Draw a card for each charge counter on this artifact.

## Relic Vial
{3} — Artifact — uncommon
{2}, {T}, Sacrifice a creature: Draw a card.
As long as you control a Cleric, this artifact has "Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life."

## Blitz of the Thunder-Raptor
{1}{R} — Instant — uncommon
Blitz of the Thunder-Raptor deals damage to target creature or planeswalker equal to the number of instant and sorcery cards in your graveyard. If that creature or planeswalker would die this turn, exile it instead.

## Garza's Assassin
{B}{B}{B} — Creature — Human Assassin — 2/2 — rare
Sacrifice this creature: Destroy target nonblack creature.
Recover—Pay half your life, rounded up. (When another creature is put into your graveyard from the battlefield, you may pay half your life, rounded up. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

## Sigarda's Summons
{4}{W}{W} — Enchantment — rare
Creatures you control with +1/+1 counters on them have base power and toughness 4/4, have flying, and are Angels in addition to their other types.

## Old Flitterfang
{4}{B} — Legendary Creature — Rat Faerie — 3/4 — uncommon
Flying
At the beginning of each end step, if a creature died this turn, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
{2}{B}, Sacrifice another creature or artifact: Old Flitterfang gets +2/+2 until end of turn.

## Victimize
{2}{B} — Sorcery — uncommon
Choose two target creature cards in your graveyard. Sacrifice a creature. If you do, return the chosen cards to the battlefield tapped.

## Weatherlight Compleated
{2} — Legendary Artifact — Vehicle — 5/5 — mythic
Flying
As long as Weatherlight Compleated has four or more phyresis counters on it, it's a Phyrexian creature in addition to its other types.
Whenever a creature you control dies, put a phyresis counter on Weatherlight Compleated. Then draw a card if it has seven or more phyresis counters on it. If it doesn't, scry 1.

## Volcanic Vision
{5}{R}{R} — Sorcery — rare
Return target instant or sorcery card from your graveyard to your hand. Volcanic Vision deals damage equal to that card's mana value to each creature your opponents control. Exile Volcanic Vision.

## Vivisurgeon's Insight
{3}{U}{U} — Sorcery — common
Draw three cards. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Pestilent Spirit
{2}{B} — Creature — Spirit — 3/2 — rare
Menace, deathtouch
Instant and sorcery spells you control have deathtouch. (Any amount of damage they deal to a creature is enough to destroy it.)

## Doublecast
{R}{R} — Sorcery — uncommon
When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.

## Arcane Bombardment
{4}{R}{R} — Enchantment — mythic
Whenever you cast your first instant or sorcery spell each turn, exile an instant or sorcery card at random from your graveyard. Then copy each card exiled with this enchantment. You may cast any number of the copies without paying their mana costs.

## Melek, Izzet Paragon
{4}{U}{R} — Legendary Creature — Weird Wizard — 2/4 — uncommon
Play with the top card of your library revealed.
You may cast instant and sorcery spells from the top of your library.
Whenever you cast an instant or sorcery spell from your library, copy it. You may choose new targets for the copy.

## Aetherplasm
{2}{U}{U} — Creature — Illusion — 1/1 — uncommon
Whenever this creature blocks a creature, you may return this creature to its owner's hand. If you do, you may put a creature card from your hand onto the battlefield blocking that creature.

## Heartfire Immolator
{1}{R} — Creature — Human Wizard — 2/2 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
{R}, Sacrifice this creature: It deals damage equal to its power to target creature or planeswalker.

## Boneyard Desecrator
{3}{B} — Creature — Zombie Mercenary — 3/4 — common
Menace
{1}{B}, Sacrifice another creature: Put a +1/+1 counter on this creature. If an outlaw was sacrificed this way, create a Treasure token. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)

## Ob Nixilis, Unshackled
{4}{B}{B} — Legendary Creature — Demon — 4/4 — rare
Flying, trample
Whenever an opponent searches their library, that player sacrifices a creature of their choice and loses 10 life.
Whenever another creature dies, put a +1/+1 counter on Ob Nixilis.

## Bushmaster, Coiled Henchman
{1}{G} — Legendary Creature — Snake Human Villain — 2/1 — common
Deathtouch
Each other creature you control with a +1/+1 counter on it has deathtouch.

## Thallid Soothsayer
{3}{B} — Creature — Fungus — 2/3 — uncommon
{2}, Sacrifice a creature: Draw a card.

## Academy Elite
{3}{U} — Creature — Human Wizard — 0/0 — rare
This creature enters with X +1/+1 counters on it, where X is the number of instant and sorcery cards in all graveyards.
{2}{U}, Remove a +1/+1 counter from this creature: Draw a card, then discard a card.

## Grizzly Ghoul
{2}{B}{G} — Creature — Zombie Bear — 4/3 — uncommon
Trample
This creature enters with a +1/+1 counter on it for each creature that died this turn.

## The Fire Crystal
{2}{R}{R} — Legendary Artifact — rare
Red spells you cast cost {1} less to cast.
Creatures you control have haste.
{4}{R}{R}, {T}: Create a token that's a copy of target creature you control. Sacrifice it at the beginning of the next end step.

## Arclight Phoenix
{3}{R} — Creature — Phoenix — 3/2 — rare
Flying, haste
At the beginning of combat on your turn, if you've cast three or more instant and sorcery spells this turn, return this card from your graveyard to the battlefield.

## Torrent Sculptor // Flamethrower Sonata
{2}{U}{U} — Creature — Merfolk Wizard // Sorcery — 2/2 — rare
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
When this creature enters, exile an instant or sorcery card from your graveyard. Put a number of +1/+1 counters on this creature equal to half that card's mana value, rounded up. // Discard a card, then draw a card. When you discard an instant or sorcery card this way, Flamethrower Sonata deals damage equal to that card's mana value to target creature or planeswalker you don't control.

## Topplegeist
{W} — Creature — Spirit — 1/1 — uncommon
Flying
When this creature enters, tap target creature an opponent controls.
Delirium — At the beginning of each opponent's upkeep, if there are four or more card types among cards in your graveyard, tap target creature that player controls.

## Shrewd Hatchling
{3}{U/R} — Creature — Elemental — 6/6 — uncommon
This creature enters with four -1/-1 counters on it.
{U/R}: Target creature can't block this creature this turn.
Whenever you cast a blue spell, remove a -1/-1 counter from this creature.
Whenever you cast a red spell, remove a -1/-1 counter from this creature.

## Giant Fly
{2}{B} — Creature — Insect — 2/2 — common
Flying
Whenever you sacrifice another permanent, this creature gets +1/+0 until end of turn.

## Songcrafter Mage
{G}{U}{R} — Creature — Human Bard — 3/2 — rare
Flash
When this creature enters, target instant or sorcery card in your graveyard gains harmonize until end of turn. Its harmonize cost is equal to its mana cost. (You may cast that card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile the spell.)

## Raiding Schemes
{3}{R}{G} — Enchantment — rare
Each noncreature spell you cast has conspire. (As you cast a noncreature spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose new targets for the copy. A copy of a permanent spell becomes a token.)

## Infernal Offering
{4}{B} — Sorcery — rare
Choose an opponent. You and that player each sacrifice a creature. Each player who sacrificed a creature this way draws two cards.
Choose an opponent. Return a creature card from your graveyard to the battlefield, then that player returns a creature card from their graveyard to the battlefield.

## Tamiyo, Inquisitive Student // Tamiyo, Seasoned Scholar
{U} — Legendary Creature — Moonfolk Wizard // Legendary Planeswalker — Tamiyo — 0/3 — mythic
Flying
Whenever Tamiyo attacks, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
When you draw your third card in a turn, exile Tamiyo, then return her to the battlefield transformed under her owner's control. // +2: Until your next turn, whenever a creature attacks you or a planeswalker you control, it gets -1/-0 until end of turn.
−3: Return target instant or sorcery card from your graveyard to your hand. If it's a green card, add one mana of any color.
−7: Draw cards equal to half the number of cards in your library, rounded up. You get an emblem with "You have no maximum hand size."

## Harvester of Souls
{4}{B}{B} — Creature — Demon — 5/5 — rare
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
Whenever another nontoken creature dies, you may draw a card.

## Rite of Oblivion
{W}{B} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice a nonland permanent.
Exile target nonland permanent.
Flashback {2}{W}{B} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

## Smell Fear
{1}{G} — Sorcery — common
Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
Target creature you control fights up to one target creature you don't control.

## Managorger Hydra
{2}{G} — Creature — Hydra — 1/1 — rare
Trample
Whenever a player casts a spell, put a +1/+1 counter on this creature.

## Arcbound Fiend
{6} — Artifact Creature — Horror — 0/0 — uncommon
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
At the beginning of your upkeep, you may move a +1/+1 counter from target creature onto this creature.
Modular 3 (This creature enters with three +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

## Ravenous Necrotitan
{2}{B}{B} — Creature — Phyrexian Horror — 6/6 — uncommon
Corrupted — When this creature enters, sacrifice a creature unless an opponent has three or more poison counters.

## Sutured Ghoul
{4}{B}{B}{B} — Creature — Zombie — */* — rare
Trample
As this creature enters, exile any number of creature cards from your graveyard.
Sutured Ghoul's power is equal to the total power of the exiled cards and its toughness is equal to their total toughness.

## Monastery Loremaster
{3}{U} — Creature — Djinn Wizard — 3/2 — common
Megamorph {5}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
When this creature is turned face up, return target noncreature, nonland card from your graveyard to your hand.

## Lockjaw, Slobbering Teleporter
{1}{U} — Legendary Creature — Inhuman Dog Hero — 1/1 — rare
Vigilance
At the beginning of combat on your turn, if you've cast a noncreature spell this turn, put a +1/+1 counter on Lockjaw. When you do, Lockjaw and up to one other target creature you control can't be blocked this turn.

## Edgar, Moonlit Sovereign
{3}{G}{G} — Legendary Creature — Werewolf Noble — 4/4 — uncommon
Flash
At the beginning of your end step, if you didn't cast a spell this turn, put two +1/+1 counters on Edgar.
{4}{G}: Put a +1/+1 counter on each creature you control with a +1/+1 counter on it.

## Monica Rambeau // Photon, Living Light
{2}{W} — Legendary Creature — Human Hero // Legendary Creature — Elemental Hero — 3/3 — mythic
Flying, prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
{2}{R}{W}{W}: Transform Monica Rambeau. Activate only as a sorcery. // Flying, hexproof, prowess
Whenever you cast a noncreature spell, put a +1/+1 counter on each other creature you control.

## Spectacle Mage
{1}{U}{R} — Creature — Bird Shaman — 2/2 — common
Flying
Instant and sorcery spells you cast with mana value 5 or greater cost {1} less to cast.

## Dawnhand Dissident
{B} — Creature — Elf Warlock — 1/2 — rare
{T}, Blight 1: Surveil 1.
{T}, Blight 2: Exile target card from a graveyard.
During your turn, you may cast creature spells from among cards you own exiled with this creature by removing three counters from among creatures you control in addition to paying their other costs.

## Silundi Vision // Silundi Isle
{2}{U} — Instant // Land — uncommon
Look at the top six cards of your library. You may reveal an instant or sorcery card from among them and put it into your hand. Put the rest on the bottom of your library in a random order. // This land enters tapped.
{T}: Add {U}.

## Ty Lee, Chi Blocker
{2}{U} — Legendary Creature — Human Performer Ally — 2/1 — rare
Flash
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When Ty Lee enters, tap up to one target creature. It doesn't untap during its controller's untap step for as long as you control Ty Lee.

## Revolutionist
{5}{R} — Creature — Human Wizard — 3/3 — common
When this creature enters, return target instant or sorcery card from your graveyard to your hand.
Madness {3}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Mysterious Limousine
{3}{W}{W} — Artifact — Vehicle — 4/4 — rare
Whenever this Vehicle enters or attacks, exile up to one other target creature until this Vehicle leaves the battlefield. If a creature is put into exile this way, return each other card exiled with this Vehicle to the battlefield under its owner's control.
Crew 2

## Lunarch Mantle
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2 and has "{1}, Sacrifice a permanent: This creature gains flying until end of turn."

## Cling to Dust
{B} — Instant — uncommon
Exile target card from a graveyard. If it was a creature card, you gain 3 life. Otherwise, you draw a card.
Escape—{3}{B}, Exile five other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

## Woebringer Demon
{3}{B}{B} — Creature — Demon — 4/4 — uncommon
Flying
At the beginning of each player's upkeep, that player sacrifices a creature of their choice. If the player can't, sacrifice this creature.

## Nightmare Shepherd
{2}{B}{B} — Enchantment Creature — Demon — 4/4 — rare
Flying
Whenever another nontoken creature you control dies, you may exile it. If you do, create a token that's a copy of that creature, except it's 1/1 and it's a Nightmare in addition to its other types.

## Barrin, Tolarian Archmage
{1}{U}{U} — Legendary Creature — Human Wizard — 2/2 — rare
When Barrin enters, return up to one other target creature or planeswalker to its owner's hand.
At the beginning of your end step, if a permanent was put into your hand from the battlefield this turn, draw a card.

## Hurler Cyclops
{3}{R}{R} — Creature — Cyclops — 5/4 — uncommon
{1}, Sacrifice another creature: This creature deals 1 damage to any target.

## Shapers of Nature
{1}{G}{U} — Creature — Merfolk Shaman — 3/3 — uncommon
{3}{G}: Put a +1/+1 counter on target creature.
{2}{U}, Remove a +1/+1 counter from a creature you control: Draw a card.

## Dusk Legion Duelist
{1}{W} — Creature — Vampire Soldier — 2/2 — rare
Vigilance
Whenever one or more +1/+1 counters are put on this creature, draw a card. This ability triggers only once each turn.

## Roll-Roll-Roll-Roll
{2}{U} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I, II, III, IV — Exile up to one target creature or land you control. If you do, return it to the battlefield under its owner's control at the beginning of the next end step.

## Splash Portal
{U} — Sorcery — uncommon
Exile target creature you control, then return it to the battlefield under its owner's control. If that creature is a Bird, Frog, Otter, or Rat, draw a card.

## Scorched Rusalka
{R} — Creature — Spirit — 1/1 — common
{R}, Sacrifice a creature: This creature deals 1 damage to target player or planeswalker.

## Promise of Aclazotz // Foul Rebirth
{1}{B} // {2}{B} — Enchantment // Sorcery — Adventure — rare
At the beginning of your end step, you may sacrifice a non-Demon creature. If you do, populate. (Create a token that's a copy of a creature token you control.) // Sacrifice a non-Demon creature. If you do, create a 4/3 white and black Vampire Demon creature token with flying.

## Sage of Fables
{2}{U} — Creature — Merfolk Wizard — 2/2 — uncommon
Each other Wizard creature you control enters with an additional +1/+1 counter on it.
{2}, Remove a +1/+1 counter from a creature you control: Draw a card.

## Guildpact Informant
{2}{U} — Creature — Faerie Rogue — 1/1 — common
Flying
Whenever this creature deals combat damage to a player or planeswalker, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Spectral Shepherd
{2}{W} — Creature — Spirit — 2/2 — uncommon
Flying
{1}{U}: Return target Spirit you control to its owner's hand.

## Reverberate
{R}{R} — Instant — rare
Copy target instant or sorcery spell. You may choose new targets for the copy.

## Finale of Promise
{X}{R}{R} — Sorcery — mythic
You may cast up to one target instant card and/or up to one target sorcery card from your graveyard each with mana value X or less without paying their mana costs. If a spell cast this way would be put into your graveyard, exile it instead. If X is 10 or more, copy each of those spells twice. You may choose new targets for the copies.

## No Rest for the Wicked
{1}{B} — Enchantment — uncommon
Sacrifice this enchantment: Return to your hand all creature cards in your graveyard that were put there from the battlefield this turn.

## Alchemist's Retrieval
{U} — Instant — common
Cleave {1}{U} (You may cast this spell for its cleave cost. If you do, remove the words in square brackets.)
Return target nonland permanent [you control] to its owner's hand.

## Haunting Figment
{1}{U} — Creature — Illusion — 2/1 — common
Vigilance
This creature can't be blocked as long as you've cast an instant or sorcery spell this turn.

## Lambholt Raconteur // Lambholt Ravager
{3}{R} — Creature — Human Werewolf // Creature — Werewolf — 2/4 — uncommon
Whenever you cast a noncreature spell, this creature deals 1 damage to each opponent.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever you cast a noncreature spell, this creature deals 2 damage to each opponent.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Makeshift Munitions
{1}{R} — Enchantment — common
{1}, Sacrifice an artifact or creature: This enchantment deals 1 damage to any target.

## Benevolent Hydra
{X}{G}{G} — Creature — Hydra — 1/1 — rare
This creature enters with X +1/+1 counters on it.
If one or more +1/+1 counters would be put on another creature you control, that many plus one +1/+1 counters are put on it instead.
{T}, Remove a +1/+1 counter from this creature: Put a +1/+1 counter on another target creature you control.

## Ashnod's Altar
{3} — Artifact — uncommon
Sacrifice a creature: Add {C}{C}.

## Thornvault Forager
{1}{G} — Creature — Squirrel Ranger — 2/2 — rare
{T}: Add {G}.
{T}, Forage: Add two mana in any combination of colors. (To forage, exile three cards from your graveyard or sacrifice a Food.)
{3}{G}, {T}: Search your library for a Squirrel card, reveal it, put it into your hand, then shuffle.

## Pyrogoyf
{3}{R} — Creature — Lhurgoyf — */1+* — rare
Pyrogoyf's power is equal to the number of card types among cards in all graveyards and its toughness is equal to that number plus 1.
Whenever this creature or another Lhurgoyf creature you control enters, that creature deals damage equal to its power to any target.

## Spider-Man India
{3}{G}{W} — Legendary Creature — Spider Human Hero — 4/4 — uncommon
Web-slinging {1}{G}{W} (You may cast this spell for {1}{G}{W} if you also return a tapped creature you control to its owner's hand.)
Pavitr's Sevā — Whenever you cast a creature spell, put a +1/+1 counter on target creature you control. It gains flying until end of turn.

## The Mighty Thor, Jane Foster
{1}{W}{U} — Legendary Creature — Human God Hero — 3/3 — rare
Flying
Whenever The Mighty Thor attacks, exile up to one target nontoken artifact or creature, then return that card to the battlefield tapped under its owner's control.
Whenever an Equipment you control enters, draw a card.

## Zethi, Arcane Blademaster
{1}{W}{U} — Legendary Creature — Human Soldier — 3/3 — rare
Multikicker {W/U}
When Zethi, Arcane Blademaster enters, exile up to X target instant cards from your graveyard, where X is the number of times Zethi was kicked. Put a kick counter on each of them.
Whenever Zethi attacks, copy each exiled card you own with a kick counter on it. You may cast the copies.

## Radiant Scrollwielder
{2}{R}{W} — Creature — Dwarf Cleric — 2/4 — rare
Instant and sorcery spells you control have lifelink.
At the beginning of your upkeep, exile an instant or sorcery card at random from your graveyard. You may cast it this turn. If a spell cast this way would be put into your graveyard, exile it instead.

## Wiccan, Rising Magician
{4}{U} — Legendary Creature — Mutant Warlock Hero — 4/4 — uncommon
Flying
Whenever you cast a noncreature spell, exile another target nonland, nontoken permanent. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Merchant of Truth
{2}{W}{W} — Creature — Angel Detective — 2/5 — rare
Flying
Whenever a nontoken creature you control dies, investigate.
Clues you control have exalted. (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn for each instance of exalted among permanents you control.)

## Rage Thrower
{5}{R} — Creature — Human Shaman — 4/2 — uncommon
Whenever another creature dies, this creature deals 2 damage to target player or planeswalker.

## Final Vengeance
{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature or enchantment.
Exile target creature.

## Devastating Onslaught
{X}{X}{R} — Sorcery — mythic
Create X tokens that are copies of target artifact or creature you control. Those tokens gain haste until end of turn. Sacrifice them at the beginning of the next end step.

## Power Conduit
{2} — Artifact — uncommon
{T}, Remove a counter from a permanent you control: Choose one —
• Put a charge counter on target artifact.
• Put a +1/+1 counter on target creature.

## Pelargir Survivor
{1}{U} — Creature — Human Peasant — 1/3 — common
{T}: Add one mana of any color. Spend this mana only to cast an instant or sorcery spell.
{5}{U}, {T}: Target player mills three cards. (They put the top three cards of their library into their graveyard.)

## Morbid Curiosity
{1}{B}{B} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice an artifact or creature.
Draw cards equal to the mana value of the sacrificed permanent.

## Continue?
{1}{W} — Instant — rare
Choose up to four target creature cards in your graveyard that were put there from the battlefield this turn. Return them to the battlefield.

## Fable of the Mirror-Breaker // Reflection of Kiki-Jiki
{2}{R} — Enchantment — Saga // Enchantment Creature — Goblin Shaman — rare
(As this Saga enters and after your draw step, add a lore counter.)
I — Create a 2/2 red Goblin Shaman creature token with "Whenever this token attacks, create a Treasure token."
II — You may discard up to two cards. If you do, draw that many cards.
III — Exile this Saga, then return it to the battlefield transformed under your control. // {1}, {T}: Create a token that's a copy of another target nonlegendary creature you control, except it has haste. Sacrifice it at the beginning of the next end step.

## Summon: Esper Ramuh
{2}{R}{R} — Enchantment Creature — Saga Wizard — 3/3 — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Judgment Bolt — This creature deals damage equal to the number of noncreature, nonland cards in your graveyard to target creature an opponent controls.
II, III — Wizards you control get +1/+0 until end of turn.

## Increasing Vengeance
{R}{R} — Instant — rare
Copy target instant or sorcery spell you control. If this spell was cast from a graveyard, copy that spell twice instead. You may choose new targets for the copies.
Flashback {3}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Loki, God of Lies
{1}{R}{R} — Legendary Creature — God Sorcerer Villain — 3/3 — rare
Whenever you cast a spell that targets only a single creature, gain control of that creature until end of turn. If it's your turn, untap that creature and it gains haste until end of turn.

## Daemogoth Woe-Eater
{1}{B}{B/G}{G} — Creature — Demon — 7/6 — uncommon
At the beginning of your upkeep, sacrifice a creature.
When you sacrifice this creature, each opponent discards a card, you draw a card, and you gain 2 life.

## La Forge, Thoughtful as Ever
{3}{U} — Legendary Creature — Human Artificer — 2/4 — rare
{T}: For each permanent you control that you've put a counter on this turn, create a 1/1 blue Faerie creature token with flying.

## Spread the Sickness
{4}{B} — Sorcery — uncommon
Destroy target creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Courage in Crisis
{2}{G} — Sorcery — common
Put a +1/+1 counter on target creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Ogre Battlecaster
{2}{R} — Creature — Ogre Shaman — 3/3 — rare
First strike
Whenever this creature attacks, you may cast target instant or sorcery card from your graveyard by paying {R}{R} in addition to its other costs. If that spell would be put into a graveyard, exile it instead. When you cast that spell, this creature gets +X/+0 until end of turn, where X is that spell's mana value.

## Henry Wu, InGen Geneticist
{B}{G}{U} — Legendary Creature — Human Scientist — 1/4 — rare
Henry Wu and other Human creatures you control have exploit. (When a creature with exploit enters, you may sacrifice a creature.)
Whenever a creature you control exploits a non-Human creature, draw a card. If the exploited creature had power 3 or greater, create a Treasure token.

## Terminal Velocity
{4}{R}{R} — Sorcery — rare
You may put an artifact or creature card from your hand onto the battlefield. That permanent gains haste, "When this permanent leaves the battlefield, it deals damage equal to its mana value to each creature," and "At the beginning of your end step, sacrifice this permanent."

## Scotty, Miracle Worker
{1}{U}{U} — Legendary Creature — Human Artificer — 2/3 — mythic
During your main phase, each card in your graveyard has beam me up. The beam me up cost is equal to that spell's mana cost. Scotty can't be beamed up to cast a spell this way. (Only instant and sorcery spells can be cast this way. You may cast a card from your graveyard for its beam me up cost if you also return another creature you control to its owner's hand. Then exile that spell.)

## Academy Instructor
{2}{R} — Creature — Bolian Officer — 0/3 — uncommon
This creature gets +1/+0 for each Officer token you control.
Whenever you cast a noncreature spell, create a 1/1 red Officer creature token.

## Minthara, Merciless Soul
{2}{W}{B} — Legendary Creature — Elf Cleric — 2/2 — uncommon
Minthara has ward {X}, where X is the number of experience counters you have.
At the beginning of your end step, if a permanent you controlled left the battlefield this turn, you get an experience counter.
Creatures you control get +1/+0 for each experience counter you have.

## Cloudstone Curio
{3} — Artifact — mythic
Whenever a nonartifact permanent you control enters, you may return another permanent you control that shares a permanent type with it to its owner's hand.

## Sautekh Immortal
{2}{B} — Artifact Creature — Necron — 2/2 — uncommon
Flash
Elite Troops — This creature enters with a +1/+1 counter on it for each creature that died this turn.

## Followed Footsteps
{3}{U}{U} — Enchantment — Aura — rare
Enchant creature
At the beginning of your upkeep, create a token that's a copy of enchanted creature.

## Evolution Sage
{2}{G} — Creature — Elf Druid — 3/2 — uncommon
Landfall — Whenever a land you control enters, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Judge Magister Gabranth
{W}{B} — Legendary Creature — Human Advisor Knight — 2/2 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Whenever another creature or artifact you control dies, put a +1/+1 counter on Judge Magister Gabranth.

## Shu Yun, the Silent Tempest
{2}{U} — Legendary Creature — Human Monk — 3/2 — rare
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever you cast a noncreature spell, you may pay {R/W}{R/W}. If you do, target creature gains double strike until end of turn.

## The Howling Abomination
{3}{R}{G} — Legendary Creature — Human Beast Warrior — 5/5 — rare
Haste
The Howling Abomination has trample as long as you've cast three or more spells this turn.
Whenever The Howling Abomination becomes the target of a spell, it gets +2/+2 until end of turn and deals 2 damage to each opponent.

## Fireblade Artist
{B}{R} — Creature — Human Shaman — 2/2 — common
Haste
At the beginning of your upkeep, you may sacrifice a creature. When you do, this creature deals 2 damage to target opponent or planeswalker.

## Aziza, Mage Tower Captain
{R}{W} — Legendary Creature — Djinn Sorcerer — 2/2 — rare
Whenever you cast an instant or sorcery spell, you may tap three untapped creatures you control. If you do, copy that spell. You may choose new targets for the copy.

## Zealous Lorecaster
{5}{R} — Creature — Giant Sorcerer — 4/4 — common
When this creature enters, return target instant or sorcery card from your graveyard to your hand.

## Stalking Vengeance
{5}{R}{R} — Creature — Avatar — 5/5 — uncommon
Haste
Whenever another creature you control dies, it deals damage equal to its power to target player or planeswalker.

## Dirgur Focusmage // Braingeyser
{2}{U} // {X}{U}{U} — Creature — Djinn Monk // Sorcery — 1/4 — rare
Instant and sorcery spells you cast cost {1} less to cast.
Whenever you cast an instant or sorcery spell with mana value 5 or greater from your hand, this creature becomes prepared. // Target player draws X cards.

## Exemplar of Light
{2}{W}{W} — Creature — Angel — 3/3 — rare
Flying
Whenever you gain life, put a +1/+1 counter on this creature.
Whenever you put one or more +1/+1 counters on this creature, draw a card. This ability triggers only once each turn.

## Map to Lorthos's Temple
{U} — Enchantment — Quest — rare
Whenever you complete one of the following objectives, check it off. If all three are checked off, sacrifice Map to Lorthos's Temple. If you do, create a Lorthos, the Tidemaker token.
☐ Diving Gear — An artifact enters the battlefield under your control.
☐ Merfolk — A Merfolk enters the battlefield under your control.
☐ Ritual — You cast an instant or sorcery spell.

## Exalted Flamer of Tzeentch
{2}{U}{R} — Creature — Demon — 2/4 — rare
Sorcerous Inspiration — At the beginning of your upkeep, return an instant or sorcery card at random from your graveyard to your hand.
Fire of Tzeentch — Whenever you cast an instant or sorcery spell, this creature deals 1 damage to each opponent.

## Enduring Scalelord
{4}{G}{W} — Creature — Dragon — 4/4 — uncommon
Flying
Whenever one or more +1/+1 counters are put on another creature you control, you may put a +1/+1 counter on this creature.

## Echoing Assault
{4}{R} — Enchantment — rare
Creature tokens you control have menace.
Whenever you attack a player, choose target nontoken creature that's attacking that player. Create a token that's a copy of that creature, except it's 1/1. The token enters tapped and attacking that player. Sacrifice it at the beginning of the next end step.

## Invisible Woman
{2}{W} — Legendary Creature — Human Hero — 3/3 — mythic
At the beginning of combat on your turn, if you've cast a noncreature spell this turn, create a 0/3 colorless Wall creature token with defender and reach.
Whenever you attack, you may pay {R}{G}{W}{U}. When you do, target creature gets +1/+0 until end of turn for each creature you control and can't be blocked this turn.

## Carrion Feeder
{B} — Creature — Zombie — 1/1 — uncommon
This creature can't block.
Sacrifice a creature: Put a +1/+1 counter on this creature.

## Hide on the Ceiling
{X}{U} — Instant — rare
Exile X target artifacts and/or creatures. Return the exiled cards to the battlefield under their owners' control at the beginning of the next end step.

## Melira, the Living Cure
{G}{W} — Legendary Creature — Human Scout — 3/3 — rare
If you would get one or more poison counters, instead you get one poison counter and you can't get additional poison counters this turn.
Exile Melira: Choose another target creature or artifact. When it's put into a graveyard this turn, return that card to the battlefield under its owner's control.

## Primal Vigor
{4}{G} — Enchantment — rare
If one or more tokens would be created, twice that many of those tokens are created instead.
If one or more +1/+1 counters would be put on a creature, twice that many +1/+1 counters are put on that creature instead.

## Tragic Banshee
{4}{B} — Creature — Spirit — 5/3 — uncommon
Morbid — When this creature enters, target creature an opponent controls gets -1/-1 until end of turn. If a creature died this turn, that creature gets -13/-13 until end of turn instead.

## Sidisi, Regent of the Mire
{1}{B} — Legendary Creature — Zombie Snake Warlock — 1/3 — rare
{T}, Sacrifice a creature you control with mana value X other than Sidisi: Return target creature card with mana value X plus 1 from your graveyard to the battlefield. Activate only as a sorcery.

## Aang, A Lot to Learn
{2}{G/W} — Legendary Creature — Human Avatar Ally — 3/2 — uncommon
Aang has vigilance as long as there's a Lesson card in your graveyard.
Whenever another creature you control dies, put a +1/+1 counter on Aang.

## Swarm of Bloodflies
{4}{B} — Creature — Insect — 0/0 — uncommon
Flying
This creature enters with two +1/+1 counters on it.
Whenever another creature dies, put a +1/+1 counter on this creature.

## Experiment Kraj
{2}{G}{G}{U}{U} — Legendary Creature — Ooze Mutant — 4/6 — rare
Experiment Kraj has all activated abilities of each other creature with a +1/+1 counter on it.
{T}: Put a +1/+1 counter on target creature.

## Robot Domination
{3}{B} — Enchantment — Plan — uncommon
Whenever one or more creature cards are put into your graveyard from anywhere, you draw a card, lose 1 life, and put a plan counter on this enchantment.
When the third plan counter is put on this enchantment, sacrifice it and create three 2/2 colorless Robot Villain artifact creature tokens.

## Rising Populace
{2}{W} — Creature — Human — 2/2 — common
Whenever another creature or planeswalker you control dies, put a +1/+1 counter on this creature.

## Jeleva, Nephalia's Scourge
{1}{U}{B}{R} — Legendary Creature — Vampire Wizard — 1/3 — mythic
Flying
When Jeleva enters, each player exiles the top X cards of their library, where X is the amount of mana spent to cast Jeleva.
Whenever Jeleva attacks, you may cast an instant or sorcery spell from among cards exiled with Jeleva without paying its mana cost.

## Rite of Consumption
{1}{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature.
Rite of Consumption deals damage equal to the sacrificed creature's power to target player or planeswalker. You gain life equal to the damage dealt this way.

## Najal, the Storm Runner
{2}{U}{U}{R} — Legendary Creature — Efreet Wizard — 5/4 — uncommon
You may cast sorcery spells as though they had flash.
Whenever Najal attacks, you may pay {2}. If you do, when you next cast an instant or sorcery spell this turn, copy it. You may choose new targets for the copy.

## Quake, Agent of S.H.I.E.L.D.
{2}{W} — Legendary Creature — Inhuman Spy Hero — 3/3 — uncommon
Seismic Takedown — Whenever you cast a noncreature spell, tap target creature or land.

## Magmatic Sinkhole
{5}{R} — Instant — common
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Magmatic Sinkhole deals 5 damage to target creature or planeswalker.

## Field of Souls
{2}{W}{W} — Enchantment — uncommon
Whenever a nontoken creature is put into your graveyard from the battlefield, create a 1/1 white Spirit creature token with flying.

## Dusk Rose Reliquary
{W} — Artifact — uncommon
As an additional cost to cast this spell, sacrifice an artifact or creature.
Ward {2}
When this artifact enters, exile target artifact or creature an opponent controls until this artifact leaves the battlefield.

## Marsh Crocodile
{2}{U}{B} — Creature — Crocodile — 4/4 — uncommon
When this creature enters, return a blue or black creature you control to its owner's hand.
When this creature enters, each player discards a card.

## Ghitu Amplifier
{1}{R} — Creature — Human Wizard — 1/2 — common
Kicker {2}{U} (You may pay an additional {2}{U} as you cast this spell.)
When this creature enters, if it was kicked, return target creature an opponent controls to its owner's hand.
Whenever you cast an instant or sorcery spell, this creature gets +2/+0 until end of turn.

## Hadana's Climb // Winged Temple of Orazca
{1}{G}{U} — Legendary Enchantment // Legendary Land — rare
At the beginning of combat on your turn, put a +1/+1 counter on target creature you control. Then if that creature has three or more +1/+1 counters on it, transform Hadana's Climb. // (Transforms from Hadana's Climb.)
{T}: Add one mana of any color.
{1}{G}{U}, {T}: Target creature you control gains flying and gets +X/+X until end of turn, where X is its power.

## Lightning Coils
{3} — Artifact — rare
Whenever a nontoken creature you control dies, put a charge counter on this artifact.
At the beginning of your upkeep, if this artifact has five or more charge counters on it, remove all of them from it and create that many 3/1 red Elemental creature tokens with haste. Exile them at the beginning of the next end step.

## Twining Twins // Swift Spiral
{2}{U}{U} // {1}{W} — Creature — Faerie Wizard // Instant — Adventure — 4/4 — rare
Flying, vigilance, ward {1} // Exile target nontoken creature. Return it to the battlefield under its owner's control at the beginning of the next end step.

## Double Vision
{3}{R}{R} — Enchantment — rare
Whenever you cast your first instant or sorcery spell each turn, copy that spell. You may choose new targets for the copy.

## Pink Horror
{3}{U}{R} — Creature — Demon Horror — 4/4 — rare
Coruscating Flames — Whenever you cast an instant or sorcery spell, this creature deals 2 damage to any target.
Split — When this creature dies, create two 2/2 blue and red Demon Horror creature tokens named Blue Horror with "Whenever you cast an instant or sorcery spell, this token deals 1 damage to any target."

## Flashback
{R} — Instant — rare
Target instant or sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost. (You may cast that card from your graveyard for its flashback cost. Then exile it.)

## Graf Reaver
{1}{B} — Creature — Zombie Warrior — 3/3 — rare
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, destroy target planeswalker.
At the beginning of your upkeep, this creature deals 1 damage to you.

## Doomgape
{4}{B/G}{B/G}{B/G} — Creature — Elemental — 10/10 — rare
Trample
At the beginning of your upkeep, sacrifice a creature. You gain life equal to that creature's toughness.

## Thundering Raiju
{2}{R}{R} — Creature — Spirit — 3/3 — rare
Haste
Whenever this creature attacks, put a +1/+1 counter on target creature you control. Then this creature deals X damage to each opponent, where X is the number of modified creatures you control other than this creature. (Equipment, Auras you control, and counters are modifications.)

## Geistblast
{2}{R} — Instant — uncommon
Geistblast deals 2 damage to any target.
{2}{U}, Exile this card from your graveyard: Copy target instant or sorcery spell you control. You may choose new targets for the copy.

## Moku, Meandering Drummer
{1}{R} — Legendary Creature — Human Bard Ally — 2/2 — uncommon
Whenever you cast a noncreature spell, you may pay {1}. If you do, Moku gets +2/+1 and creatures you control gain haste until end of turn.

## Undercity Scavenger
{3}{B} — Creature — Ogre Warrior — 3/3 — common
When this creature enters, you may sacrifice another creature. If you do, put two +1/+1 counters on this creature, then scry 2.

## Gogo, Master of Mimicry
{2}{U} — Legendary Creature — Wizard — 2/4 — mythic
{X}{X}, {T}: Copy target activated or triggered ability you control X times. You may choose new targets for the copies. This ability can't be copied and X can't be 0. (Mana abilities can't be targeted.)

## Choreographed Sparks
{R}{R} — Instant — rare
This spell can't be copied.
Choose one or both —
• Copy target instant or sorcery spell you control. You may choose new targets for the copy.
• Copy target creature spell you control. The copy gains haste and "At the beginning of the end step, sacrifice this token."

## Cult Conscript
{B} — Creature — Skeleton Warrior — 2/1 — uncommon
This creature enters tapped.
{1}{B}: Return this card from your graveyard to the battlefield. Activate only if a non-Skeleton creature died under your control this turn.

## Fae Offering
{2}{G} — Enchantment — uncommon
At the beginning of each end step, if you've cast both a creature spell and a noncreature spell this turn, create a Clue token, a Food token, and a Treasure token.

## Lethal Exploit
{1}{B} — Instant — common
Target creature gets -2/-2 until end of turn. It gets an additional -1/-1 until end of turn for each modified creature you controlled as you cast this spell. (Equipment, Auras you control, and counters are modifications.)

## Tanazir Quandrix
{3}{G}{U} — Legendary Creature — Elder Dragon — 4/4 — mythic
Flying, trample
When Tanazir Quandrix enters, double the number of +1/+1 counters on target creature you control.
Whenever Tanazir Quandrix attacks, you may have the base power and toughness of other creatures you control become equal to Tanazir Quandrix's power and toughness until end of turn.

## Lord of Extinction
{3}{B}{G} — Creature — Elemental — */* — mythic
Lord of Extinction's power and toughness are each equal to the number of cards in all graveyards.

## Sifter of Skulls
{3}{B} — Creature — Eldrazi — 4/3 — rare
Devoid (This card has no color.)
Whenever another nontoken creature you control dies, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}." ({C} represents colorless mana.)

## Arcane Proxy
{7} — Artifact Creature — Wizard — 4/3 — mythic
Prototype {1}{U}{U} — 2/1 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
When this creature enters, if you cast it, exile target instant or sorcery card with mana value less than or equal to this creature's power from your graveyard. Copy that card. You may cast the copy without paying its mana cost.

## Forge Boss
{2}{B}{R} — Creature — Human Warrior — 3/4 — uncommon
Whenever you sacrifice one or more other creatures, this creature deals 2 damage to each opponent. This ability triggers only once each turn.

## Dualcaster Mage
{1}{R}{R} — Creature — Human Wizard — 2/2 — rare
Flash
When this creature enters, copy target instant or sorcery spell. You may choose new targets for the copy.

## Muse Seeker
{1}{U} — Creature — Elf Wizard — 1/2 — uncommon
Opus — Whenever you cast an instant or sorcery spell, draw a card. Then discard a card unless five or more mana was spent to cast that spell.

## Mizzium Tank
{1}{R}{R} — Artifact — Vehicle — 3/2 — rare
Trample
Whenever you cast a noncreature spell, this Vehicle becomes an artifact creature and gets +1/+1 until end of turn.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Ertai, the Corrupted
{2}{W}{U}{B} — Legendary Creature — Phyrexian Human Wizard — 3/4 — rare
{U}, {T}, Sacrifice a creature or enchantment: Counter target spell.

## The Vision
{4} — Legendary Artifact Creature — Robot Hero — 2/5 — rare
Flying, vigilance
Whenever you cast a noncreature spell, choose one that hasn't been chosen this turn —
• Solar Beam — The Vision gains double strike until end of turn.
• Density Control — The Vision gains indestructible until end of turn.
• Technopathy — Draw a card.

## Kosei, Penitent Warlord
{1}{G}{G} — Legendary Creature — Ogre Samurai — 0/5 — rare
As long as Kosei is enchanted, equipped, and has a counter on it, Kosei has "Whenever Kosei deals combat damage to an opponent, you draw that many cards and Kosei deals that much damage to each other opponent."

## Foundry Hornet
{3}{B} — Creature — Insect — 2/3 — uncommon
Flying
When this creature enters, if you control a creature with a +1/+1 counter on it, creatures your opponents control get -1/-1 until end of turn.

## Jhessian Thief
{2}{U} — Creature — Human Rogue — 1/3 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever this creature deals combat damage to a player, draw a card.

## Worthy Cost
{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature.
Exile target creature or planeswalker.

## Nefarious Imp
{2}{B} — Creature — Imp — 2/1 — common
Flying
Whenever one or more permanents you control leave the battlefield, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Seeker of Insight
{1}{U} — Creature — Human Wizard — 1/3 — common
{T}: Draw a card, then discard a card. Activate only if you've cast a noncreature spell this turn.

## Forum Necroscribe
{5}{B} — Creature — Troll Warlock — 5/4 — uncommon
Ward—Discard a card.
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, return target creature card from your graveyard to the battlefield.

## Blisterspit Gremlin
{R} — Creature — Gremlin — 1/1 — common
{1}, {T}: This creature deals 1 damage to each opponent.
Whenever you cast a noncreature spell, untap this creature.

## Thunder Drake
{3}{U} — Creature — Elemental Drake — 2/3 — common
Flying
Whenever you cast your second spell each turn, put a +1/+1 counter on this creature.

## Elemental Mascot
{1}{U}{R} — Creature — Elemental Bird — 1/4 — common
Flying, vigilance
Opus — Whenever you cast an instant or sorcery spell, this creature gets +1/+0 until end of turn. If five or more mana was spent to cast that spell, exile the top card of your library. You may play that card until the end of your next turn.

## Essenceknit Scholar
{B}{B/G}{G} — Creature — Dryad Warlock — 3/1 — uncommon
When this creature enters, create a 1/1 black and green Pest creature token with "Whenever this token attacks, you gain 1 life."
At the beginning of your end step, if a creature died under your control this turn, draw a card.

## Duskshell Crawler
{1}{G} — Creature — Insect — 0/3 — common
When this creature enters, put a +1/+1 counter on target creature.
Each creature you control with a +1/+1 counter on it has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Donatello's Technique
{2}{U} — Sorcery — uncommon
Sneak {U} (You may cast this spell for {U} if you also return an unblocked attacker you control to hand during the declare blockers step.)
Draw two cards.

## Winter, Tormented Loner
{2}{B} — Legendary Creature — Human Warlock — 0/3 — uncommon
When Winter enters, you may sacrifice a creature or planeswalker. When you do, each opponent sacrifices a creature of their choice.
Winter gets +1/+0 for each creature and planeswalker card in your graveyard.

## Maester Seymour
{2}{G} — Legendary Creature — Human Elf Cleric — 1/3 — rare
At the beginning of combat on your turn, put a number of +1/+1 counters equal to Maester Seymour's power on another target creature you control.
{3}{G}{G}: Monstrosity X, where X is the number of counters among creatures you control. (If this creature isn't monstrous, put X +1/+1 counters on it and it becomes monstrous.)

## The Sibsig Ceremony
{B}{B}{B} — Legendary Enchantment — rare
Creature spells you cast cost {2} less to cast.
Whenever a creature you control enters, if you cast it, destroy that creature, then create a 2/2 black Zombie Druid creature token.

## Lumberknot
{2}{G}{G} — Creature — Treefolk — 1/1 — uncommon
Hexproof (This creature can't be the target of spells or abilities your opponents control.)
Whenever a creature dies, put a +1/+1 counter on this creature.

## Phyrexian Seedling
{2}{G} — Creature — Phyrexian Plant — 0/0 — rare
Phyrexian Seedling enters the battlefield with a +1/+1 counter on it.
Proliferatelink (Damage dealt by this creature also causes you to proliferate that many times. You proliferate before checking for lethal damage on creatures.)
