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

## Spelltwine
{5}{U} — Sorcery — rare
Exile target instant or sorcery card from your graveyard and target instant or sorcery card from an opponent's graveyard. Copy those cards. Cast the copies if able without paying their mana costs. Exile Spelltwine.

## Rishkar, Peema Renegade
{2}{G} — Legendary Creature — Elf Druid — 2/2 — rare
When Rishkar enters, put a +1/+1 counter on each of up to two target creatures.
Each creature you control with a counter on it has "{T}: Add {G}."

## Kodama of the West Tree
{2}{G} — Legendary Creature — Spirit — 3/3 — mythic
Reach
Modified creatures you control have trample. (Equipment, Auras you control, and counters are modifications.)
Whenever a modified creature you control deals combat damage to a player, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Zuko, Seeking Honor
{2}{B/R} — Legendary Creature — Human Noble — 2/2 — uncommon
Firebending 1 (Whenever this creature attacks, add {R}. This mana lasts until end of combat.)
Whenever you cast a noncreature spell, Zuko gains first strike until end of turn.
Whenever Zuko deals combat damage to a player, put a +1/+1 counter on him.

## Norin, Swift Survivalist
{R} — Legendary Creature — Human Coward — 2/1 — uncommon
Norin can't block.
Whenever a creature you control becomes blocked, you may exile it. You may play that card from exile this turn.

## Solid Ground
{3}{G} — Enchantment — uncommon
When this enchantment enters, earthbend 3. (Target land you control becomes a 0/0 creature with haste that's still a land. Put three +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)
If one or more +1/+1 counters would be put on a permanent you control, that many plus one +1/+1 counters are put on it instead.

## Arcane Endeavor
{5}{U}{U} — Sorcery — rare
Roll two d8 and choose one result. Draw cards equal to that result. Then you may cast an instant or sorcery spell with mana value less than or equal to the other result from your hand without paying its mana cost.

## Cursed Wombat
{B}{G} — Creature — Nightmare Wombat — 2/3 — uncommon
{2}{B}{G}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)
Permanents you control have "Whenever one or more +1/+1 counters are put on this permanent, put an additional +1/+1 counter on it. This ability triggers only once each turn."

## Wing Shards
{1}{W}{W} — Instant — uncommon
Target player sacrifices an attacking creature of their choice.
Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

## Soul Foundry
{4} — Artifact — rare
Imprint — When this artifact enters, you may exile a creature card from your hand.
{X}, {T}: Create a token that's a copy of the exiled card. X is the mana value of that card.

## Iron Lad, Young Avenger
{2}{U/R} — Legendary Artifact Creature — Human Hero — 2/2 — uncommon
Flying (This creature can't be blocked except by creatures with flying or reach.)
Noncreature spells you cast cost {1} less to cast.

## Ziatora, the Incinerator
{3}{B}{R}{G} — Legendary Creature — Demon Dragon — 6/6 — mythic
Flying
At the beginning of your end step, you may sacrifice another creature. When you do, Ziatora deals damage equal to that creature's power to any target and you create three Treasure tokens.

## Mirror Mockery
{1}{U} — Enchantment — Aura — rare
Enchant creature
Whenever enchanted creature attacks, you may create a token that's a copy of that creature. Exile that token at end of combat.

## Lithoform Engine
{4} — Legendary Artifact — mythic
{2}, {T}: Copy target activated or triggered ability you control. You may choose new targets for the copy.
{3}, {T}: Copy target instant or sorcery spell you control. You may choose new targets for the copy.
{4}, {T}: Copy target permanent spell you control. (The copy becomes a token.)

## Cacophony Scamp
{R} — Creature — Phyrexian Goblin Warrior — 1/1 — uncommon
Whenever this creature deals combat damage to a player, you may sacrifice it. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
When this creature dies, it deals damage equal to its power to any target.

## Kels, Fight Fixer
{2}{B}{B} — Legendary Creature — Azra Warlock — 4/3 — rare
Menace
Whenever you sacrifice a creature, you may pay {U/B}. If you do, draw a card. ({U/B} can be paid with either {U} or {B}.)
{1}, Sacrifice a creature: Kels gains indestructible until end of turn.

## Fell Beast of Mordor
{2}{B}{B} — Creature — Drake Beast — 3/3 — rare
Flying
Devour 1 (As this creature enters, you may sacrifice any number of creatures. It enters with that many +1/+1 counters on it.)
Whenever this creature enters or attacks, target opponent loses X life and you gain X life, where X is the number of +1/+1 counters on it.

## Sphinx of Forgotten Lore
{2}{U}{U} — Creature — Sphinx — 3/3 — mythic
Flash (You may cast this spell any time you could cast an instant.)
Flying
Whenever this creature attacks, target instant or sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to that card's mana cost. (You may cast that card from your graveyard for its flashback cost. Then exile it.)

## Diver Skaab
{3}{U}{U} — Creature — Zombie — 3/5 — uncommon
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, target creature's owner puts it on their choice of the top or bottom of their library.

## Stature, Young Avenger
{1}{R/G} — Legendary Creature — Human Hero — 2/2 — uncommon
Reach (This creature can block creatures with flying.)
Whenever you cast a noncreature spell, Stature has base power and toughness 4/4 until end of turn.

## Chandra's Emberling
{2}{R} — Creature — Gremlin Elemental — 2/2 — common
Haste
Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

## Marchesa, Dealer of Death
{U}{B}{R} — Legendary Creature — Human Rogue — 3/4 — rare
Whenever you commit a crime, you may pay {1}. If you do, look at the top two cards of your library. Put one of them into your hand and the other into your graveyard. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## Massimo, the Magician
{U}{R}{W} — Legendary Creature — Cat Wizard — 3/2 — rare
Whenever Massimo or another creature you control enters, exile up to one target instant or sorcery card with mana value 1 from your graveyard. If a card is exiled this way, that creature gains "Whenever this creature deals combat damage to a player, copy the exiled card. You may cast the copy without paying its mana cost."

## Liege of the Pit
{5}{B}{B}{B} — Creature — Demon — 7/7 — rare
Flying, trample
At the beginning of your upkeep, sacrifice a creature other than this creature. If you can't, this creature deals 7 damage to you.
Morph {B}{B}{B}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Lord of the Nazgûl
{3}{U}{B} — Legendary Creature — Wraith Noble — 4/3 — rare
Flying
Wraiths you control have protection from Ring-bearers.
Whenever you cast an instant or sorcery spell, create a 3/3 black Wraith creature token with menace. Then if you control nine or more Wraiths, Wraiths you control have base power and toughness 9/9 until end of turn.

## Appa, Loyal Sky Bison
{4}{W}{W} — Legendary Creature — Bison Ally — 4/4 — uncommon
Flying
Whenever Appa enters or attacks, choose one —
• Target creature you control gains flying until end of turn.
• Airbend another target nonland permanent you control. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)

## Qarsi Sadist
{1}{B} — Creature — Human Cleric — 1/3 — common
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, target opponent loses 2 life and you gain 2 life.

## Elas il-Kor, Sadistic Pilgrim
{W}{B} — Legendary Creature — Phyrexian Kor Cleric — 2/2 — uncommon
Deathtouch
Whenever another creature you control enters, you gain 1 life.
Whenever another creature you control dies, each opponent loses 1 life.

## Elrond, Master of Healing
{2}{G}{U} — Legendary Creature — Elf Noble — 4/4 — rare
Whenever you scry, put a +1/+1 counter on each of up to X target creatures, where X is the number of cards looked at while scrying this way.
Whenever a creature you control with a +1/+1 counter on it becomes the target of a spell or ability an opponent controls, you may draw a card.

## Killian, Ink Duelist
{W}{B} — Legendary Creature — Human Warlock — 2/2 — uncommon
Lifelink
Menace (This creature can't be blocked except by two or more creatures.)
Spells you cast that target a creature cost {2} less to cast.

## Master Transmuter
{3}{U} — Artifact Creature — Human Artificer — 1/2 — rare
{U}, {T}, Return an artifact you control to its owner's hand: You may put an artifact card from your hand onto the battlefield.

## Liliana's Standard Bearer
{2}{B} — Creature — Zombie Knight — 3/1 — rare
Flash
When this creature enters, draw X cards, where X is the number of creatures that died under your control this turn.

## Clockwork Fox
{3} — Artifact Creature — Fox — 3/2 — common
When this creature leaves the battlefield, you draw two cards and each opponent draws a card.

## Enigma Drake
{1}{U}{R} — Creature — Drake — */4 — uncommon
Flying
Enigma Drake's power is equal to the number of instant and sorcery cards in your graveyard.

## Vish Kal, Blood Arbiter
{4}{W}{B}{B} — Legendary Creature — Vampire — 5/5 — rare
Flying, lifelink
Sacrifice a creature: Put X +1/+1 counters on Vish Kal, where X is the sacrificed creature's power.
Remove all +1/+1 counters from Vish Kal: Target creature gets -1/-1 until end of turn for each +1/+1 counter removed this way.

## Agent Frank Horrigan
{5}{B}{G} — Legendary Creature — Mutant Warrior — 8/6 — rare
Trample
Agent Frank Horrigan has indestructible as long as it attacked this turn.
Whenever Agent Frank Horrigan enters or attacks, proliferate twice. (To proliferate, choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Clarion Spirit
{1}{W} — Creature — Spirit — 2/2 — uncommon
Whenever you cast your second spell each turn, create a 1/1 white Spirit creature token with flying.

## Eiganjo Free-Riders
{3}{W} — Creature — Human Soldier — 3/4 — uncommon
Flying
At the beginning of your upkeep, return a white creature you control to its owner's hand.

## Ninth Bridge Patrol
{1}{W} — Creature — Dwarf Soldier — 1/1 — common
Whenever another creature you control leaves the battlefield, put a +1/+1 counter on this creature.

## Dark-Dweller Oracle
{1}{R} — Creature — Goblin Shaman — 2/2 — common
{1}, Sacrifice a creature: Exile the top card of your library. You may play that card this turn. (You still pay its costs. You can play a land this way only if you have an available land play remaining.)

## Manaform Hellkite
{2}{R}{R} — Creature — Dragon — 4/4 — mythic
Flying
Whenever you cast a noncreature spell, create an X/X red Dragon Illusion creature token with flying and haste, where X is the amount of mana spent to cast that spell. Exile that token at the beginning of the next end step.

## Hypersonic Dragon
{3}{U}{R} — Creature — Dragon — 4/4 — rare
Flying, haste
You may cast sorcery spells as though they had flash. (You may cast them any time you could cast an instant.)

## Kroxa and Kunoros
{3}{R}{W}{B} — Legendary Creature — Elder Giant Dog — 6/6 — mythic
Vigilance, menace, lifelink
Whenever Kroxa and Kunoros enters or attacks, you may exile five cards from your graveyard. When you do, return target creature card from your graveyard to the battlefield.

## Foundry Helix
{1}{R}{W} — Instant — common
As an additional cost to cast this spell, sacrifice a permanent.
Foundry Helix deals 4 damage to any target. If the sacrificed permanent was an artifact, you gain 4 life.

## Aligned Heart
{2}{W} — Enchantment — rare
Flurry — Whenever you cast your second spell each turn, put a rally counter on this enchantment. Then create a 1/1 white Monk creature token with prowess for each rally counter on it. (Whenever you cast a noncreature spell, the token gets +1/+1 until end of turn.)

## Gisa, the Hellraiser
{3}{B}{B} — Legendary Creature — Human Warlock — 4/4 — mythic
Ward—{2}, Pay 2 life.
Skeletons and Zombies you control get +1/+1 and have menace.
Whenever you commit a crime, create two tapped 2/2 blue and black Zombie Rogue creature tokens. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## Elesh Norn, Mother of Machines
{4}{W} — Legendary Creature — Phyrexian Praetor — 4/7 — mythic
Vigilance
If a permanent entering causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.
Permanents entering don't cause abilities of permanents your opponents control to trigger.

## Orca, Siege Demon
{5}{B}{R} — Legendary Creature — Demon — 5/5 — rare
Trample
Whenever another creature dies, put a +1/+1 counter on Orca.
When Orca dies, it deals damage equal to its power divided as you choose among any number of targets.

## Cateran Overlord
{4}{B}{B}{B} — Creature — Horror Mercenary — 7/5 — rare
Sacrifice a creature: Regenerate this creature.
{6}, {T}: Search your library for a Mercenary permanent card with mana value 6 or less, put it onto the battlefield, then shuffle.

## Grafted Identity
{2}{U}{U} — Enchantment — Aura — rare
As an additional cost to cast this spell, sacrifice a creature.
Enchant creature
You control enchanted creature.
Enchanted creature gets +1/+1.

## Kutzil's Flanker
{2}{W} — Creature — Cat Warrior — 3/1 — rare
Flash
When this creature enters, choose one —
• Put a +1/+1 counter on this creature for each creature that left the battlefield under your control this turn.
• You gain 2 life and scry 2.
• Exile target player's graveyard.

## Apprentice Necromancer
{1}{B} — Creature — Zombie Wizard — 1/1 — uncommon
{B}, {T}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield. That creature gains haste. At the beginning of the next end step, sacrifice it.

## Treacherous Greed
{1}{W}{B} — Instant — rare
As an additional cost to cast this spell, sacrifice a creature that dealt damage this turn.
Draw three cards. Each opponent loses 3 life and you gain 3 life.

## Lightless Evangel
{1}{B} — Creature — Vampire Cleric — 2/2 — uncommon
Whenever you sacrifice another creature or artifact, put a +1/+1 counter on this creature.

## Mystic Retrieval
{3}{U} — Sorcery — uncommon
Return target instant or sorcery card from your graveyard to your hand.
Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Stocking the Pantry
{G} — Enchantment — uncommon
Whenever you put one or more +1/+1 counters on a creature you control, put a supply counter on this enchantment.
{2}, Remove a supply counter from this enchantment: Draw a card.

## Kitsune's Technique
{4}{U}{U} — Instant — rare
Sneak {1}{U} (You may cast this spell for {1}{U} if you also return an unblocked attacker you control to hand during the declare blockers step.)
Target opponent mills half their library, rounded up.

## Shark Typhoon
{5}{U} — Enchantment — rare
Whenever you cast a noncreature spell, create an X/X blue Shark creature token with flying, where X is that spell's mana value.
Cycling {X}{1}{U} ({X}{1}{U}, Discard this card: Draw a card.)
When you cycle this card, create an X/X blue Shark creature token with flying.

## Simic Ascendancy
{G}{U} — Enchantment — rare
{1}{G}{U}: Put a +1/+1 counter on target creature you control.
Whenever one or more +1/+1 counters are put on a creature you control, put that many growth counters on this enchantment.
At the beginning of your upkeep, if this enchantment has twenty or more growth counters on it, you win the game.

## Unnatural Restoration
{1}{G} — Sorcery — uncommon
Return target permanent card from your graveyard to your hand. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Galloping Lizrog
{3}{G}{U} — Creature — Frog Lizard — 3/3 — uncommon
Trample
When this creature enters, you may remove any number of +1/+1 counters from among creatures you control. If you do, put twice that many +1/+1 counters on this creature.

## Sanctuary Warden
{4}{W}{W} — Creature — Angel Soldier — 5/5 — mythic
Flying
This creature enters with two shield counters on it.
Whenever this creature enters or attacks, you may remove a counter from a creature or planeswalker you control. If you do, draw a card and create a 1/1 green and white Citizen creature token.

## Glint Hawk
{W} — Creature — Bird — 2/2 — common
Flying
When this creature enters, sacrifice it unless you return an artifact you control to its owner's hand.

## Kessig Wolfrider
{R} — Creature — Human Knight — 1/2 — rare
Menace
{2}{R}, {T}, Exile three cards from your graveyard: Create a 3/2 red Wolf creature token.

## Shalai and Hallar
{1}{R}{G}{W} — Legendary Creature — Angel Elf — 3/3 — mythic
Flying, vigilance
Whenever one or more +1/+1 counters are put on a creature you control, Shalai and Hallar deals that much damage to target opponent.

## Rambling Possum
{2}{G} — Creature — Possum Mount — 3/3 — uncommon
Whenever this creature attacks while saddled, it gets +1/+2 until end of turn. Then you may return any number of creatures that saddled it this turn to their owner's hand.
Saddle 1 (Tap any number of other creatures you control with total power 1 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Dahar Master
{3}{R} — Creature — Klingon Warrior — 4/3 — common
When this creature enters, you may sacrifice another nonland permanent. When you do, this creature deals 2 damage to any target.

## Ceti Eel
{3}{B} — Creature — Worm — 2/2 — common
When this creature enters, mill two cards, then put a +1/+1 counter on this creature for each artifact and/or creature card in your graveyard. (To mill two cards, put the top two cards of your library into your graveyard.)

## Abstract Paintmage
{U}{U/R}{R} — Creature — Djinn Sorcerer — 2/2 — uncommon
At the beginning of your first main phase, add {U}{R}. Spend this mana only to cast instant and sorcery spells.

## Gríma Wormtongue
{2}{B} — Legendary Creature — Human Advisor — 1/4 — uncommon
Your opponents can't gain life.
{T}, Sacrifice another creature: Target player loses 1 life. If the sacrificed creature was legendary, amass Orcs 2.

## Bloodflow Connoisseur
{2}{B} — Creature — Vampire — 1/1 — common
Sacrifice a creature: Put a +1/+1 counter on this creature.

## Inkshape Demonstrator
{3}{W} — Creature — Elephant Cleric — 3/4 — uncommon
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, this creature gets +1/+0 and gains lifelink until end of turn.

## Glen Elendra Guardian
{2}{U} — Creature — Faerie Wizard — 3/4 — rare
Flash
Flying
This creature enters with a -1/-1 counter on it.
{1}{U}, Remove a counter from this creature: Counter target noncreature spell. Its controller draws a card.

## U.S.S. Farragut, Bold Explorer
{6} — Legendary Artifact — Spacecraft — 4/4 — rare
Landfall — Whenever a land you control enters, you may put a creature card from your hand onto the battlefield. That creature gains haste. At the beginning of the next end step, put it on the bottom of your library. When you do, draw a card.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 7+.)
7+ | Flying

## Chakram Retriever
{4}{U} — Creature — Elemental Dog — 2/4 — uncommon
Partner with Chakram Slinger (When this creature enters, target player may put Chakram Slinger into their hand from their library, then shuffle.)
Whenever you cast a spell during your turn, untap target creature.

## Moldgraf Scavenger
{1}{G} — Creature — Fungus — 0/4 — common
Delirium — This creature gets +3/+0 as long as there are four or more card types among cards in your graveyard.

## Bloodmist Infiltrator
{2}{B} — Creature — Vampire — 3/1 — uncommon
Whenever this creature attacks, you may sacrifice another creature. If you do, this creature can't be blocked this turn.

## Cordial Vampire
{B}{B} — Creature — Vampire — 1/1 — rare
Whenever this creature or another creature dies, put a +1/+1 counter on each Vampire you control.

## Lake-town Mariners // Gone Fishing
{4}{U}{U} // {3}{U} — Creature — Human Citizen // Instant — Adventure — 6/5 — uncommon
Vigilance
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.) // Exile two target creatures and/or lands you control, then return them to the battlefield under their owner's control.

## Dust Elemental
{2}{W}{W} — Creature — Elemental — 6/6 — rare
Flash (You may cast this spell any time you could cast an instant.)
Flying; fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
When this creature enters, return three creatures you control to their owner's hand.

## Circular Logic
{2}{U} — Instant — uncommon
Counter target spell unless its controller pays {1} for each card in your graveyard.
Madness {U} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Assault Intercessor
{1}{W}{B} — Creature — Astartes Warrior — 3/2 — rare
First strike, menace
Chainsword — Whenever a creature an opponent controls dies, that player loses 2 life.

## High Fae Trickster
{3}{U} — Creature — Faerie Wizard — 4/2 — rare
Flash (You may cast this spell any time you could cast an instant.)
Flying
You may cast spells as though they had flash.

## Lyzolda, the Blood Witch
{1}{B}{R} — Legendary Creature — Human Cleric — 3/1 — rare
{2}, Sacrifice a creature: Lyzolda deals 2 damage to any target if the sacrificed creature was red. Draw a card if the sacrificed creature was black.

## Harnesser of Storms
{2}{R} — Creature — Otter Wizard — 1/4 — uncommon
Whenever you cast a noncreature or Otter spell, you may exile the top card of your library. Until end of turn, you may play that card. This ability triggers only once each turn.

## Furious Forebear
{1}{W} — Creature — Spirit Warrior — 3/1 — uncommon
Whenever a creature you control dies while this card is in your graveyard, you may pay {1}{W}. If you do, return this card from your graveyard to your hand.

## Vizier of Deferment
{2}{W} — Creature — Human Cleric — 2/2 — uncommon
Flash
When this creature enters, you may exile target creature if it attacked or blocked this turn. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Scroll of the Masters
{2} — Artifact — rare
Whenever you cast a noncreature spell, put a lore counter on this artifact.
{3}, {T}: Target creature you control gets +1/+1 until end of turn for each lore counter on this artifact.

## March of Progress
{2}{U} — Sorcery — rare
Choose target artifact creature you control. For each creature chosen this way, create a token that's a copy of it.
Overload {6}{U} (You may cast this spell for its overload cost. If you do, change its text by replacing all instances of "target" with "each.")

## Sakashima the Impostor
{2}{U}{U} — Legendary Creature — Human Rogue — 3/1 — rare
You may have Sakashima the Impostor enter as a copy of any creature on the battlefield, except its name is Sakashima the Impostor, it's legendary in addition to its other types, and it has "{2}{U}{U}: Return Sakashima the Impostor to its owner's hand at the beginning of the next end step."

## Justice, Vance Astrovik
{2}{U} — Legendary Creature — Mutant Hero — 2/2 — uncommon
Flying
When Justice enters, return up to one target nonland, nontoken permanent to its owner's hand.
Whenever another nonland permanent you control is returned to its owner's hand, put a +1/+1 counter on Justice.

## Gravetiller Wurm
{5}{G} — Creature — Wurm — 4/4 — uncommon
Trample
Morbid — This creature enters with four +1/+1 counters on it if a creature died this turn.

## Pashalik Mons
{2}{R} — Legendary Creature — Goblin Warrior — 2/2 — rare
Whenever Pashalik Mons or another Goblin you control dies, Pashalik Mons deals 1 damage to any target.
{3}{R}, Sacrifice a Goblin: Create two 1/1 red Goblin creature tokens.

## Electro, Assaulting Battery
{1}{R}{R} — Legendary Creature — Human Villain — 2/3 — rare
Flying
You don't lose unspent red mana as steps and phases end.
Whenever you cast an instant or sorcery spell, add {R}.
When Electro leaves the battlefield, you may pay {X}. When you do, he deals X damage to target player.

## Quantum Entanglement
{1}{W} — Enchantment — rare
Flash
When this enchantment enters and at the beginning of your end step, you may pay {1}{W}. When you do, exile target creature you control, then return that card to the battlefield under its owner's control.

## Ahn-Crop Invader
{2}{R} — Creature — Zombie Minotaur Warrior — 2/2 — common
During your turn, this creature has first strike.
{1}, Sacrifice another creature: This creature gets +2/+0 until end of turn.

## Festerhide Boar
{3}{G} — Creature — Boar — 3/3 — common
Trample
Morbid — This creature enters with two +1/+1 counters on it if a creature died this turn.

## Professor Zei, Anthropologist
{U/R}{U/R} — Legendary Creature — Human Advisor Ally — 0/3 — uncommon
{T}, Discard a card: Draw a card.
{1}, {T}, Sacrifice Professor Zei: Return target instant or sorcery card from your graveyard to your hand. Activate only during your turn.

## Katilda and Lier
{G}{W}{U} — Legendary Creature — Human — 3/3 — mythic
Whenever you cast a Human spell, target instant or sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost. (You may cast that card from your graveyard for its flashback cost. Then exile it.)

## Whitemane Lion
{1}{W} — Creature — Cat — 2/2 — common
Flash
When this creature enters, return a creature you control to its owner's hand.

## Krosan Avenger
{2}{G} — Creature — Human Druid — 3/1 — common
Trample
Threshold — {1}{G}: Regenerate this creature. Activate only if there are seven or more cards in your graveyard.

## Lightwalker
{1}{W} — Creature — Human Warrior — 2/1 — common
This creature has flying as long as it has a +1/+1 counter on it.

## Zimone, Paradox Sculptor
{2}{G}{U} — Legendary Creature — Human Wizard — 1/4 — mythic
At the beginning of combat on your turn, put a +1/+1 counter on each of up to two target creatures you control.
{G}{U}, {T}: Double the number of each kind of counter on up to two target creatures and/or artifacts you control.

## Familiar's Ruse
{U}{U} — Instant — uncommon
As an additional cost to cast this spell, return a creature you control to its owner's hand.
Counter target spell.

## Renegade Doppelganger
{1}{U} — Creature — Shapeshifter — 0/1 — rare
Whenever another creature you control enters, you may have this creature become a copy of that creature until end of turn. (If it does, it loses this ability for the rest of the turn.)

## Lightshell Duo
{3}{U} — Creature — Rat Otter — 3/4 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## The Measure of a Man
{2}{W} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Exile up to one target nontoken artifact or creature.
II — Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
III — Return the exiled card to the battlefield under its owner's control. You gain 2 life.

## Dovin's Acuity
{1}{W}{U} — Enchantment — uncommon
When this enchantment enters, you gain 2 life and draw a card.
Whenever you cast an instant spell during your main phase, you may return this enchantment to its owner's hand.

## Saw in Half
{2}{B} — Instant — rare
Destroy target creature. If that creature dies this way, its controller creates two tokens that are copies of that creature, except their power is half that creature's power and their toughness is half that creature's toughness. Round up each time.

## Thunderdrum Soloist
{1}{R} — Creature — Dwarf Bard — 1/3 — uncommon
Reach
Opus — Whenever you cast an instant or sorcery spell, this creature deals 1 damage to each opponent. If five or more mana was spent to cast that spell, this creature deals 3 damage to each opponent instead.

## Anje, Maid of Dishonor
{2}{B}{R} — Legendary Creature — Vampire — 4/5 — rare
Whenever Anje and/or one or more other Vampires you control enter, create a Blood token. This ability triggers only once each turn. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
{2}, Sacrifice another creature or a Blood token: Each opponent loses 2 life and you gain 2 life.

## Cosmic Epiphany
{4}{U}{U} — Sorcery — rare
Draw cards equal to the number of instant and sorcery cards in your graveyard.

## The Ozolith
{1} — Legendary Artifact — rare
Whenever a creature you control leaves the battlefield, if it had counters on it, put those counters on The Ozolith.
At the beginning of combat on your turn, if The Ozolith has counters on it, you may move all counters from The Ozolith onto target creature.

## Hallowed Respite
{W}{U} — Sorcery — rare
Exile target nonlegendary creature, then return it to the battlefield under its owner's control. If it entered under your control, put a +1/+1 counter on it. Otherwise, tap it.
Flashback {1}{W}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Rise of the Dread Marn
{2}{B} — Instant — rare
Create X 2/2 black Zombie Berserker creature tokens, where X is the number of nontoken creatures that died this turn.
Foretell {B} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Experimental Augury
{1}{U} — Instant — common
Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Urborg Justice
{B}{B} — Instant — rare
Target opponent sacrifices a creature of their choice for each creature put into your graveyard from the battlefield this turn.

## Witherbloom Apprentice
{B}{G} — Creature — Human Druid — 2/2 — uncommon
Magecraft — Whenever you cast or copy an instant or sorcery spell, each opponent loses 1 life and you gain 1 life.

## Consuming Aberration
{3}{U}{B} — Creature — Horror — */* — rare
Consuming Aberration's power and toughness are each equal to the number of cards in your opponents' graveyards.
Whenever you cast a spell, each opponent reveals cards from the top of their library until they reveal a land card, then puts those cards into their graveyard.

## Funeral Room // Awakening Hall
{2}{B} // {6}{B}{B} — Enchantment — Room // Enchantment — Room — mythic
Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, return all creature cards from your graveyard to the battlefield.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Elvish Skysweeper
{G} — Creature — Elf Warrior — 1/1 — common
{4}{G}, Sacrifice a creature: Destroy target creature with flying.

## Copper Longlegs
{1}{G} — Creature — Phyrexian Spider — 1/3 — common
Reach
{1}{G}, Sacrifice this creature: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Ondu Knotmaster // Throw a Line
{2}{W}{B} // {W}{B} — Creature — Kor Rogue // Sorcery — Adventure — 2/2 — uncommon
Lifelink
Whenever another modified creature you control dies, put two +1/+1 counters on this creature. // Distribute two +1/+1 counters among one or two target creatures. (Then exile this card. You may cast the creature later from exile.)

## Cunning Evasion
{1}{U} — Enchantment — uncommon
Whenever a creature you control becomes blocked, you may return it to its owner's hand.

## Cryotheory Adept
{1}{U} — Creature — Human Wizard — 2/1 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
{3}{U}, Exile this card from your graveyard: Tap target creature and put a stun counter on it. Activate only as a sorcery. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Deathbringer Thoctar
{4}{B}{R} — Creature — Zombie Beast — 3/3 — rare
Whenever another creature dies, you may put a +1/+1 counter on this creature.
Remove a +1/+1 counter from this creature: It deals 1 damage to any target.

## Fallen Angel
{3}{B}{B} — Creature — Angel — 3/3 — uncommon
Flying
Sacrifice a creature: This creature gets +2/+1 until end of turn.

## Terrasymbiosis
{2}{G} — Enchantment — rare
Whenever you put one or more +1/+1 counters on a creature you control, you may draw that many cards. Do this only once each turn.

## Gorma, the Gullet
{1}{B}{G} — Legendary Creature — Pest Frog — 1/1 — mythic
Lifelink
Whenever another creature you control dies, put a +1/+1 counter on Gorma.
Nontoken creatures you control enter with an additional +1/+1 counter on them for each creature that died under your control this turn.

## Undergrowth Scavenger
{3}{G} — Creature — Fungus Horror — 0/0 — common
This creature enters with a number of +1/+1 counters on it equal to the number of creature cards in all graveyards.

## Mind's Desire
{4}{U}{U} — Sorcery — rare
Shuffle your library. Then exile the top card of your library. Until end of turn, you may play that card without paying its mana cost.
Storm (When you cast this spell, copy it for each spell cast before it this turn.)

## Lady Sun
{1}{U}{U} — Legendary Creature — Human Advisor — 1/1 — rare
{T}: Return Lady Sun and another target creature to their owners' hands. Activate only during your turn, before attackers are declared.

## Mantle of the Wolf
{3}{G} — Enchantment — Aura — rare
Enchant creature
Enchanted creature gets +4/+4.
When this Aura is put into a graveyard from the battlefield, create two 2/2 green Wolf creature tokens.

## Maelstrom Muse
{1}{U}{U/R}{R} — Creature — Djinn Wizard — 2/4 — uncommon
Flying
Whenever this creature attacks, the next instant or sorcery spell you cast this turn costs {X} less to cast, where X is this creature's power as this ability resolves.

## Bramblewood Paragon
{1}{G} — Creature — Elf Warrior — 2/2 — uncommon
Each other Warrior creature you control enters with an additional +1/+1 counter on it.
Each creature you control with a +1/+1 counter on it has trample.

## Etched Slith
{1}{B} — Artifact Creature — Phyrexian Slith — 1/1 — uncommon
Menace
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it. When you do, you may remove a counter from another target permanent or opponent.

## Altac Bloodseeker
{1}{R} — Creature — Human Berserker — 2/1 — uncommon
Whenever a creature an opponent controls dies, this creature gets +2/+0 and gains first strike and haste until end of turn. (It deals combat damage before creatures without first strike, and it can attack and {T} as soon as it comes under your control.)

## Heartflame Duelist // Heartflame Slash
{1}{W} // {2}{R} — Creature — Human Knight // Instant — Adventure — 3/1 — rare
Instant and sorcery spells you control have lifelink. // Heartflame Slash deals 3 damage to any target. (Then exile this card. You may cast the creature later from exile.)

## Rankle's Prank
{2}{B}{B} — Sorcery — rare
Choose one or more —
• Each player discards two cards.
• Each player loses 4 life.
• Each player sacrifices two creatures of their choice.

## Teleportation Circle
{3}{W} — Enchantment — rare
At the beginning of your end step, exile up to one target artifact or creature you control, then return that card to the battlefield under its owner's control.

## Trollbred Guardian
{4}{G} — Creature — Troll Frog Warrior — 5/5 — uncommon
{2}{G}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)
Each creature you control with a +1/+1 counter on it has trample.

## Spellbinder
{3} — Artifact — Equipment — rare
Imprint — When this Equipment enters, you may exile an instant card from your hand.
Whenever equipped creature deals combat damage to a player, you may copy the exiled card. If you do, you may cast the copy without paying its mana cost.
Equip {4}

## Mirkwood Nurturer
{2}{G/U} — Creature — Elf Ranger — 3/2 — common
When this creature enters, return up to one other target permanent you control to its owner's hand. If you do, put a +1/+1 counter on this creature.

## The Mind Stone
{1}{W} — Legendary Artifact — Infinity Stone — mythic
Indestructible
{T}: Add {W}.
{5}{W}, {T}: Harness The Mind Stone. (Once harnessed, its ∞ ability is active.)
∞ — At the beginning of your end step, exile up to one other target nonland permanent you control, then return that card to the battlefield under its owner's control.

## Countless Gears Renegade
{1}{W} — Creature — Dwarf Artificer — 2/2 — common
Revolt — When this creature enters, if a permanent left the battlefield under your control this turn, create a 1/1 colorless Servo artifact creature token.

## Call to Mind
{2}{U} — Sorcery — uncommon
Return target instant or sorcery card from your graveyard to your hand.

## Ingenuity Engine
{7} — Artifact — uncommon
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
{1}, {T}, Sacrifice an artifact: Return target artifact you control to its owner's hand.

## Totentanz, Swarm Piper
{1}{B}{R} — Legendary Creature — Human Warlock Bard — 2/3 — uncommon
Whenever Totentanz or another nontoken creature you control dies, create a 1/1 black Rat creature token with "This token can't block."
{1}{B}: Target attacking Rat you control gains deathtouch until end of turn.

## Simic Guildmage
{G/U}{G/U} — Creature — Elf Wizard — 2/2 — uncommon
({G/U} can be paid with either {G} or {U}.)
{1}{G}: Move a +1/+1 counter from target creature onto another target creature with the same controller.
{1}{U}: Attach target Aura attached to a permanent to another permanent with the same controller.

## Sword Coast Serpent // Capsizing Wave
{5}{U}{U} // {1}{U} — Creature — Serpent Dragon // Instant — Adventure — 6/6 — common
This creature can't be blocked as long as you've cast a noncreature spell this turn. // Return target creature to its owner's hand. (Then exile this card. You may cast the creature later from exile.)

## Progenitor Mimic
{4}{G}{U} — Creature — Shapeshifter — 0/0 — rare
You may have this creature enter as a copy of any creature on the battlefield, except it has "At the beginning of your upkeep, if this creature isn't a token, create a token that's a copy of this creature."

## Guardians of Koilos
{5} — Artifact Creature — Construct — 4/4 — common
When this creature enters, you may return another target historic permanent you control to its owner's hand. (Artifacts, legendaries, and Sagas are historic.)

## Wildwood Scourge
{X}{G} — Creature — Hydra — 0/0 — uncommon
This creature enters with X +1/+1 counters on it.
Whenever one or more +1/+1 counters are put on another non-Hydra creature you control, put a +1/+1 counter on this creature.

## Necropolis Fiend
{7}{B}{B} — Creature — Demon — 4/5 — rare
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Flying
{X}, {T}, Exile X cards from your graveyard: Target creature gets -X/-X until end of turn.

## Legolas, Master Archer
{1}{G}{G} — Legendary Creature — Elf Archer — 1/4 — rare
Reach
Whenever you cast a spell that targets Legolas, put a +1/+1 counter on Legolas.
Whenever you cast a spell that targets a creature you don't control, Legolas deals damage equal to its power to up to one target creature.

## Pious Evangel // Wayward Disciple
{2}{W} — Creature — Human Cleric // Creature — Human Cleric — 2/2 — uncommon
Whenever this creature or another creature you control enters, you gain 1 life.
{2}, {T}, Sacrifice another permanent: Transform this creature. // Whenever this creature or another creature you control dies, target opponent loses 1 life and you gain 1 life.

## Kaya's Ghostform
{B} — Enchantment — Aura — common
Enchant creature or planeswalker you control
When enchanted permanent dies or is put into exile, return that card to the battlefield under your control.

## Fated Infatuation
{U}{U}{U} — Instant — rare
Create a token that's a copy of target creature you control. If it's your turn, scry 2.

## Zameck Guildmage
{G}{U} — Creature — Elf Wizard — 2/2 — uncommon
{G}{U}: This turn, each creature you control enters with an additional +1/+1 counter on it.
{G}{U}, Remove a +1/+1 counter from a creature you control: Draw a card.

## Tresserhorn's Lord, Returned
{2}{U}{B}{R} — Legendary Creature — Zombie Noble — 10/4 — rare
Trample, indestructible
When Tresserhorn's Lord enters, sacrifice him unless you sacrifice three creatures, pay 3 life, and have target opponent draw three cards.
Whenever you sacrifice a creature, draw a card.

## Season of Weaving
{4}{U}{U} — Sorcery — mythic
Choose up to five {P} worth of modes. You may choose the same mode more than once.
{P} — Draw a card.
{P}{P} — Choose an artifact or creature you control. Create a token that's a copy of it.
{P}{P}{P} — Return each nonland, nontoken permanent to its owner's hand.

## Malakir Rebirth // Malakir Mire
{B} — Instant // Land — uncommon
Choose target creature. You lose 2 life. Until end of turn, that creature gains "When this creature dies, return it to the battlefield tapped under its owner's control." // This land enters tapped.
{T}: Add {B}.

## Electroduplicate
{2}{R} — Sorcery — rare
Create a token that's a copy of target creature you control, except it has haste and "At the beginning of the end step, sacrifice this token."
Flashback {2}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Thousand-Year Storm
{4}{U}{R} — Enchantment — rare
Whenever you cast an instant or sorcery spell, copy it for each other instant and sorcery spell you've cast before it this turn. You may choose new targets for the copies.

## Human Torch
{3}{R} — Legendary Creature — Human Hero — 3/2 — mythic
At the beginning of combat on your turn, if you've cast a noncreature spell this turn, Human Torch gains flying, double strike, and haste until end of turn.
Whenever Human Torch attacks, you may pay {R}{G}{W}{U}. If you do, until end of turn, whenever he deals combat damage to an opponent, he deals that much damage to each other opponent.

## Rassilon, the War President
{3}{U}{B} — Legendary Creature — Time Lord Noble — 3/4 — rare
At the beginning of your upkeep, you lose 2 life and exile the top card of your library. You may play that card for as long as it remains exiled.
Each noncreature spell you cast from exile has conspire. (As you cast that spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose new targets for the copy.)

## Fortune Teller's Talent
{U} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
You may look at the top card of your library any time.
{3}{U}: Level 2
As long as you've cast a spell this turn, you may play cards from the top of your library.
{2}{U}: Level 3
Spells you cast from anywhere other than your hand cost {2} less to cast.

## Gobbling Ooze
{4}{G} — Creature — Ooze — 3/3 — uncommon
{G}, Sacrifice another creature: Put a +1/+1 counter on this creature.

## Fuel for the Cause
{2}{U}{U} — Instant — common
Counter target spell, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Ember Island Production
{3}{U}{U} — Sorcery — uncommon
Choose one —
• Create a token that's a copy of target creature you control, except it's not legendary and it's a 4/4 Hero in addition to its other types.
• Create a token that's a copy of target creature an opponent controls, except it's not legendary and it's a 2/2 Coward in addition to its other types.

## Together Forever
{W}{W} — Enchantment — rare
When this enchantment enters, support 2. (Put a +1/+1 counter on each of up to two target creatures.)
{1}: Choose target creature with a counter on it. When that creature dies this turn, return that card to its owner's hand.

## Yarok, the Desecrated
{2}{B}{G}{U} — Legendary Creature — Elemental Horror — 3/5 — mythic
Deathtouch, lifelink
If a permanent entering causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.

## Voracious Bibliophile
{3}{U} — Creature — Dragon — 3/3 — rare
Flying, vigilance
Whenever you cast a spell with one or more targets, draw that many cards.

## Codie, Vociferous Codex
{3} — Legendary Artifact Creature — Book Construct — 1/4 — rare
You can't cast permanent spells.
{4}, {T}: Add {W}{U}{B}{R}{G}. When you next cast a spell this turn, exile cards from the top of your library until you exile an instant or sorcery card with lesser mana value. Until end of turn, you may cast that card without paying its mana cost. Put each other card exiled this way on the bottom of your library in a random order.

## Smelt-Ward Minotaur
{2}{R} — Creature — Minotaur Warrior — 2/3 — uncommon
Whenever you cast an instant or sorcery spell, target creature an opponent controls can't block this turn.

## Mistblade Shinobi
{2}{U} — Creature — Human Ninja — 1/1 — common
Ninjutsu {U} ({U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever this creature deals combat damage to a player, you may return target creature that player controls to its owner's hand.

## Kess, Dissident Mage
{1}{U}{B}{R} — Legendary Creature — Human Wizard — 3/4 — mythic
Flying
Once during each of your turns, you may cast an instant or sorcery spell from your graveyard. If a spell cast this way would be put into your graveyard, exile it instead.

## Squee's Embrace
{R}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2.
When enchanted creature dies, return that card to its owner's hand.

## Elvish Hydromancer
{2}{G} — Creature — Elf Wizard — 3/2 — uncommon
Kicker {3}{U} (You may pay an additional {3}{U} as you cast this spell.)
When this creature enters, if it was kicked, create a token that's a copy of target creature you control.

## Moonlit Lamenter
{2}{W} — Creature — Treefolk Cleric — 2/5 — uncommon
This creature enters with a -1/-1 counter on it.
{1}{W}, Remove a counter from this creature: Draw a card. Activate only as a sorcery.

## Dralnu, Lich Lord
{3}{U}{B} — Legendary Creature — Zombie Wizard — 3/3 — rare
If damage would be dealt to Dralnu, sacrifice that many permanents instead.
{T}: Target instant or sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost. (You may cast that card from your graveyard for its flashback cost. Then exile it.)

## Rowan, Scholar of Sparks // Will, Scholar of Frost
{2}{R} — Legendary Planeswalker — Rowan // Legendary Planeswalker — Will — mythic
Instant and sorcery spells you cast cost {1} less to cast.
+1: Rowan deals 1 damage to each opponent. If you've drawn three or more cards this turn, she deals 3 damage to each opponent instead.
−4: You get an emblem with "Whenever you cast an instant or sorcery spell, you may pay {2}. If you do, copy that spell. You may choose new targets for the copy." // Instant and sorcery spells you cast cost {1} less to cast.
+1: Up to one target creature has base power and toughness 0/2 until your next turn.
−3: Draw two cards.
−7: Exile up to five target permanents. For each permanent exiled this way, its controller creates a 4/4 blue and red Elemental creature token.

## Lokhust Heavy Destroyer
{1}{B}{B}{B} — Artifact Creature — Necron — 3/2 — rare
Flying
Enmitic Exterminator — When this creature enters, each player sacrifices a creature of their choice.
Unearth {5}{B}{B}{B} ({5}{B}{B}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Spinerock Tyrant
{3}{R}{R} — Creature — Dragon — 6/6 — mythic
Flying
Wither (This deals damage to creatures in the form of -1/-1 counters.)
Whenever you cast an instant or sorcery spell with a single target, you may copy it. If you do, those spells gain wither. You may choose new targets for the copy.

## Bond of Insight
{3}{U} — Sorcery — uncommon
Each player mills four cards. Return up to two instant and/or sorcery cards from your graveyard to your hand. Exile Bond of Insight.

## Krang & Shredder
{4}{U/B}{U/B} — Legendary Creature — Utrom Human Ninja — 6/7 — rare
Whenever Krang & Shredder enter or attack, each opponent exiles cards from the top of their library until they exile a nonland card.
Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, you may cast a card exiled with Krang & Shredder without paying its mana cost.

## Vile Mutilator
{5}{B}{B} — Creature — Demon — 6/5 — uncommon
As an additional cost to cast this spell, sacrifice a creature or enchantment.
Flying, trample
When this creature enters, each opponent sacrifices a nontoken enchantment of their choice, then sacrifices a nontoken creature of their choice.

## Aberrant Manawurm
{3}{G} — Creature — Wurm — 2/5 — uncommon
Trample
Whenever you cast an instant or sorcery spell, this creature gets +X/+0 until end of turn, where X is the amount of mana spent to cast that spell.

## Black Bolt, Inhuman King
{2}{W}{U} — Legendary Creature — Inhuman Noble Hero — 3/3 — rare
Flying
Whenever you cast a noncreature spell, Black Bolt gets +2/+2 until end of turn.
Lethal Voice — Whenever Black Bolt becomes the target of a spell or ability an opponent controls, destroy target nonland permanent that player controls.

## River Song's Diary
{3} — Artifact — Book — rare
Imprint — Whenever a player casts an instant or sorcery spell from their hand, exile it instead of putting it into a graveyard as it resolves.
At the beginning of your upkeep, if there are four or more cards exiled with this artifact, choose one of them at random. You may cast it without paying its mana cost.

## Unscrupulous Contractor
{2}{B} — Creature — Human Assassin — 3/2 — uncommon
When this creature enters, you may sacrifice a creature. When you do, target player draws two cards and loses 2 life.
Plot {2}{B} (You may pay {2}{B} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Splicer's Skill
{2}{W} — Sorcery — uncommon
Create a 3/3 colorless Phyrexian Golem artifact creature token.
Splice onto instant or sorcery {3}{W} (As you cast an instant or sorcery spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Circle of Power
{3}{B} — Sorcery — uncommon
You draw two cards and you lose 2 life. Create a 0/1 black Wizard creature token with "Whenever you cast a noncreature spell, this token deals 1 damage to each opponent."
Wizards you control get +1/+0 and gain lifelink until end of turn.

## Gnarlid Colony
{1}{G} — Creature — Beast — 2/2 — common
Kicker {2}{G} (You may pay an additional {2}{G} as you cast this spell.)
If this creature was kicked, it enters with two +1/+1 counters on it.
Each creature you control with a +1/+1 counter on it has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Elite Headhunter
{B/R}{B/R}{B/R}{B/R} — Creature — Human Knight — 2/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
{B/R}{B/R}{B/R}, Sacrifice another creature or an artifact: This creature deals 2 damage to target creature or planeswalker.

## Squirrel Nest
{1}{G}{G} — Enchantment — Aura — uncommon
Enchant land
Enchanted land has "{T}: Create a 1/1 green Squirrel creature token."

## Wake of Vultures
{3}{B} — Creature — Bird — 3/1 — common
Flying
{1}{B}, Sacrifice a creature: Regenerate this creature.

## Narset, Jeskai Waymaster
{U}{R}{W} — Legendary Creature — Human Monk — 3/4 — rare
At the beginning of your end step, you may discard your hand. If you do, draw cards equal to the number of spells you've cast this turn.

## Insectoid Exterminator
{2}{B} — Creature — Insect Mutant — 2/2 — common
Flying
Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Ghostway
{2}{W} — Instant — rare
Exile each creature you control. Return those cards to the battlefield under their owner's control at the beginning of the next end step.

## Jace, Vryn's Prodigy // Jace, Telepath Unbound
{1}{U} — Legendary Creature — Human Wizard // Legendary Planeswalker — Jace — 0/2 — mythic
{T}: Draw a card, then discard a card. If there are five or more cards in your graveyard, exile Jace, then return him to the battlefield transformed under his owner's control. // +1: Up to one target creature gets -2/-0 until your next turn.
−3: You may cast target instant or sorcery card from your graveyard this turn. If that spell would be put into your graveyard, exile it instead.
−9: You get an emblem with "Whenever you cast a spell, target opponent mills five cards."
