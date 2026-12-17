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

## Teferi, Time Raveler
{1}{W}{U} — Legendary Planeswalker — Teferi — mythic
Each opponent can cast spells only any time they could cast a sorcery.
+1: Until your next turn, you may cast sorcery spells as though they had flash.
−3: Return up to one target artifact, creature, or enchantment to its owner's hand. Draw a card.

## Ardent Dustspeaker
{4}{R} — Creature — Minotaur Shaman — 3/4 — uncommon
Whenever this creature attacks, you may put an instant or sorcery card from your graveyard on the bottom of your library. If you do, exile the top two cards of your library. You may play those cards this turn.

## Queen Brahne
{2}{R} — Legendary Creature — Human Noble — 2/1 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever Queen Brahne attacks, create a 0/1 black Wizard creature token with "Whenever you cast a noncreature spell, this token deals 1 damage to each opponent."

## Adaptive Training Post
{2}{U} — Artifact — rare
Whenever you cast an instant or sorcery spell, if this artifact has fewer than three charge counters on it, put a charge counter on it.
Remove three charge counters from this artifact: When you next cast an instant or sorcery spell this turn, copy it and you may choose new targets for the copy.

## Trading Post
{4} — Artifact — rare
{1}, {T}, Discard a card: You gain 4 life.
{1}, {T}, Pay 1 life: Create a 0/1 white Goat creature token.
{1}, {T}, Sacrifice a creature: Return target artifact card from your graveyard to your hand.
{1}, {T}, Sacrifice an artifact: Draw a card.

## Dreadmobile
{2}{B} — Artifact — Vehicle — 3/3 — uncommon
Menace
{1}, Sacrifice another artifact or creature: Put a +1/+1 counter on this Vehicle.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Thorned Moloch
{2}{R} — Creature — Lizard — 2/2 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
This creature has first strike as long as it's attacking.

## Skyward Spider
{W/U}{W/U} — Creature — Spider Human Hero — 2/2 — common
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
This creature has flying as long as it's modified. (Equipment, Auras you control, and counters are modifications.)

## Fatal Push
{B} — Instant — uncommon
Destroy target creature if it has mana value 2 or less.
Revolt — Destroy that creature if it has mana value 4 or less instead if a permanent left the battlefield under your control this turn.

## Tablet of Discovery
{2}{R} — Artifact — uncommon
When this artifact enters, mill a card. You may play that card this turn. (To mill a card, put the top card of your library into your graveyard.)
{T}: Add {R}.
{T}: Add {R}{R}. Spend this mana only to cast instant and sorcery spells.

## Black Mage's Rod
{1}{B} — Artifact — Equipment — common
Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
Equipped creature gets +1/+0, has "Whenever you cast a noncreature spell, this creature deals 1 damage to each opponent," and is a Wizard in addition to its other types.
Equip {3}

## Flaming Fist Officer
{2}{W} — Creature — Gnome Soldier — 2/2 — common
Whenever another creature you control leaves the battlefield, put a +1/+1 counter on this creature.

## Flood of Recollection
{U}{U} — Sorcery — common
Return target instant or sorcery card from your graveyard to your hand. Exile Flood of Recollection.

## Run Away Together
{1}{U} — Instant — common
Choose two target creatures controlled by different players. Return those creatures to their owners' hands.

## Pyromancer's Goggles
{5} — Legendary Artifact — mythic
{T}: Add {R}. When that mana is spent to cast a red instant or sorcery spell, copy that spell and you may choose new targets for the copy.

## Launch Party
{3}{B} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Destroy target creature. Its controller loses 2 life.

## Reaper of Flight Moonsilver
{3}{W}{W} — Creature — Angel — 3/3 — uncommon
Flying
Delirium — Sacrifice another creature: This creature gets +2/+1 until end of turn. Activate only if there are four or more card types among cards in your graveyard.

## Multiversal Incursion
{5}{U}{U} — Sorcery — mythic
For each nontoken creature you control, create a token that's a copy of that creature, except it isn't legendary.

## Pipsqueak, Rebel Strongarm
{2}{W} — Legendary Creature — Human Rebel Ally — 4/4 — uncommon
Pipsqueak can't attack alone unless he has a +1/+1 counter on him.

## Beifong's Bounty Hunters
{2}{B}{G} — Creature — Human Mercenary — 4/4 — rare
Whenever a nonland creature you control dies, earthbend X, where X is that creature's power. (Target land you control becomes a 0/0 creature with haste that's still a land. Put X +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

## Pharaoh Rama-Tut
{4}{U} — Legendary Creature — Human Noble Villain — 4/4 — uncommon
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
Whenever you cast a noncreature spell, Pharaoh Rama-Tut connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

## Sporeback Troll
{3}{G} — Creature — Troll Mutant — 0/0 — common
Graft 2 (This creature enters with two +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
{1}{G}: Regenerate target creature with a +1/+1 counter on it.

## Stormsplitter
{3}{R} — Creature — Otter Wizard — 1/4 — mythic
Haste
Whenever you cast an instant or sorcery spell, create a token that's a copy of this creature. Exile that token at the beginning of the next end step.

## Evendo Brushrazer
{2}{R} — Creature — Insect Warrior — 2/2 — rare
Whenever you sacrifice a nontoken permanent, exile the top card of your library.
During your turn, as long as you've sacrificed a nontoken permanent this turn, you may play cards exiled with this creature.
{T}, Sacrifice a land: Add {R}{R}.

## Nahiri's Sacrifice
{1}{R} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice an artifact or creature with mana value X.
Nahiri's Sacrifice deals X damage divided as you choose among any number of target creatures.

## Niblis of Frost
{2}{U}{U} — Creature — Spirit — 3/3 — rare
Flying
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever you cast an instant or sorcery spell, tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.

## Hierophant Bio-Titan
{10}{G}{G} — Creature — Tyranid — 12/12 — rare
Frenzied Metabolism — As an additional cost to cast this spell, you may remove any number of +1/+1 counters from among creatures you control. This spell costs {2} less to cast for each counter removed this way.
Reach, vigilance, ward {2}
Titanic — This creature can't be blocked by creatures with power 2 or less.

## Hatchet Bully
{3}{R} — Creature — Goblin Warrior — 3/3 — uncommon
{2}{R}, {T}, Put a -1/-1 counter on a creature you control: This creature deals 2 damage to any target.

## Mystical Teachings
{3}{U} — Instant — uncommon
Search your library for an instant card or a card with flash, reveal it, put it into your hand, then shuffle.
Flashback {5}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Sedgemoor Witch
{2}{B} — Creature — Human Warlock — 3/2 — rare
Menace
Ward—Pay 3 life. (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays 3 life.)
Magecraft — Whenever you cast or copy an instant or sorcery spell, create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."

## Festival of Embers
{4}{R} — Enchantment — rare
During your turn, you may cast instant and sorcery spells from your graveyard by paying 1 life in addition to their other costs.
If a card or token would be put into your graveyard from anywhere, exile it instead.
{1}{R}: Sacrifice this enchantment.

## Leyline Dowser
{2} — Artifact — rare
{1}, {T}: Mill a card. You may put an instant or sorcery card milled this way into your hand.
Tap an untapped legendary creature you control: Untap this artifact.

## Expanding Ooze
{1}{B}{G} — Creature — Ooze — 3/3 — common
{B}{G}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
Whenever this creature attacks, put a +1/+1 counter on target modified creature you control. (Equipment, Auras you control, and counters are modifications.)

## Paradoxical Outcome
{3}{U} — Instant — rare
Return any number of target nonland, nontoken permanents you control to their owners' hands. Draw a card for each card returned to your hand this way.

## Thraxodemon
{1}{B} — Creature — Demon — 2/2 — common
{3}, {T}, Sacrifice another creature or artifact: Draw a card.

## Gather the Pack
{1}{G} — Sorcery — uncommon
Reveal the top five cards of your library. You may put a creature card from among them into your hand. Put the rest into your graveyard.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, put up to two creature cards from among the revealed cards into your hand instead of one.

## Displacement Wave
{X}{U}{U} — Sorcery — rare
Return all nonland permanents with mana value X or less to their owners' hands.

## Spell Satchel
{2} — Artifact — uncommon
Magecraft — Whenever you cast or copy an instant or sorcery spell, put a book counter on this artifact.
{T}, Remove a book counter from this artifact: Add {C}.
{3}, {T}, Remove three book counters from this artifact: Draw a card.

## Captain Marvel, Apex Avenger
{5}{R}{W} — Legendary Creature — Human Kree Hero — 4/4 — rare
Flying, double strike, indestructible
Whenever you put one or more counters on another creature, if it's not a Kree, you may put the same number and kind of counters on Captain Marvel.

## Whirlwind of Thought
{1}{U}{R}{W} — Enchantment — rare
Whenever you cast a noncreature spell, draw a card.

## Spider-UK
{3}{W} — Legendary Creature — Spider Human Hero — 3/4 — uncommon
Web-slinging {2}{W} (You may cast this spell for {2}{W} if you also return a tapped creature you control to its owner's hand.)
At the beginning of your end step, if two or more creatures entered the battlefield under your control this turn, you draw a card and gain 2 life.

## Desculpting Blast
{1}{U} — Instant — uncommon
Return target nonland permanent to its owner's hand. If it was attacking, create a 1/1 colorless Drone artifact creature token with flying and "This token can block only creatures with flying."

## Wisdom of Ages
{4}{U}{U}{U} — Sorcery — rare
Return all instant and sorcery cards from your graveyard to your hand. You have no maximum hand size for the rest of the game.
Exile Wisdom of Ages.

## Satyr Firedancer
{1}{R} — Enchantment Creature — Satyr — 1/1 — rare
Whenever an instant or sorcery spell you control deals damage to an opponent, this creature deals that much damage to target creature that player controls.

## Frantic Firebolt
{2}{R} — Instant — common
Frantic Firebolt deals X damage to target creature, where X is 2 plus the number of cards in your graveyard that are instant cards, sorcery cards, and/or have an Adventure.

## Revel in Riches
{4}{B} — Enchantment — rare
Whenever a creature an opponent controls dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
At the beginning of your upkeep, if you control ten or more Treasures, you win the game.

## Bloodsoaked Altar
{4}{B}{B} — Artifact — uncommon
{T}, Pay 2 life, Discard a card, Sacrifice a creature: Create a 5/5 black Demon creature token with flying. Activate only as a sorcery.

## Foot Mystic
{3}{B} — Creature — Human Ninja Warlock — 2/4 — common
Lifelink
Disappear — When this creature enters, if a permanent left the battlefield under your control this turn, create a 1/1 black Ninja creature token.

## Panharmonicon
{4} — Artifact — rare
If an artifact or creature entering causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.

## Mindsplice Apparatus
{3}{U} — Artifact — rare
Flash
At the beginning of your upkeep, put an oil counter on this artifact.
Instant and sorcery spells you cast cost {1} less to cast for each oil counter on this artifact.

## Mysterious Stranger
{2}{R}{R} — Creature — Human Rogue — 3/2 — rare
Flash
When this creature enters, for each graveyard with an instant or sorcery card in it, exile target instant or sorcery card from that graveyard. If two or more cards are exiled this way, choose one of them at random and copy it. You may cast the copy without paying its mana cost.

## Grakmaw, Skyclave Ravager
{1}{B}{G} — Legendary Creature — Hydra Horror — 0/0 — rare
Grakmaw enters with three +1/+1 counters on it.
Whenever another creature you control dies, if it had a +1/+1 counter on it, put a +1/+1 counter on Grakmaw.
When Grakmaw dies, create an X/X black and green Hydra creature token, where X is the number of +1/+1 counters on Grakmaw.

## Izoni, Thousand-Eyed
{2}{B}{B}{G}{G} — Legendary Creature — Elf Shaman — 2/3 — rare
Undergrowth — When Izoni enters, create a 1/1 black and green Insect creature token for each creature card in your graveyard.
{B}{G}, Sacrifice another creature: You gain 1 life and draw a card.

## Atog
{1}{R} — Creature — Atog — 1/2 — uncommon
Sacrifice an artifact: This creature gets +2/+2 until end of turn.

## Caged Zombie
{2}{B} — Creature — Zombie — 2/3 — common
{1}{B}, {T}: Each opponent loses 2 life. Activate only if a creature died this turn.

## Contagion Clasp
{2} — Artifact — uncommon
When this artifact enters, put a -1/-1 counter on target creature.
{4}, {T}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Akul the Unrepentant
{B}{B}{R}{R} — Legendary Creature — Scorpion Dragon Rogue — 5/5 — rare
Flying, trample
Sacrifice three other creatures: You may put a creature card from your hand onto the battlefield. Activate only as a sorcery and only once each turn.

## Magmablood Archaic
{2/R}{2/R}{2/R} — Creature — Avatar — 2/2 — rare
Reach, trample
Converge — This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.
Whenever you cast an instant or sorcery spell, creatures you control get +1/+0 until end of turn for each color of mana spent to cast that spell.

## High Market
(no cost) — Land — rare
{T}: Add {C}.
{T}, Sacrifice a creature: You gain 1 life.

## Fiery Impulse
{R} — Instant — common
Fiery Impulse deals 2 damage to target creature.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, Fiery Impulse deals 3 damage instead.

## Damning Verdict
{3}{W}{W} — Sorcery — rare
Destroy all creatures with no counters on them.

## Blur
{2}{U} — Instant — common
Exile target creature you control, then return that card to the battlefield under its owner's control.
Draw a card.

## Firemind's Research
{U}{R} — Enchantment — rare
Whenever you cast an instant or sorcery spell, put a charge counter on this enchantment.
{1}{U}, Remove two charge counters from this enchantment: Draw a card.
{1}{R}, Remove five charge counters from this enchantment: It deals 5 damage to any target.

## Elder Arthur Maxson
{1}{W}{B} — Legendary Creature — Human Knight — 4/2 — rare
Creature tokens you control have training. (Whenever a creature token you control attacks with another creature with greater power, put a +1/+1 counter on that token.)
Blind Betrayal — Sacrifice another creature: Elder Arthur Maxson gains indestructible until end of turn.

## Infuse with Vitality
{B}{G} — Instant — common
Until end of turn, target creature gains deathtouch and "When this creature dies, return it to the battlefield tapped under its owner's control."
You gain 2 life.

## Gulping Scraptrap
{4}{B} — Creature — Phyrexian Horror — 4/4 — common
When this creature enters or dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Upriser Renegade
{1}{R} — Creature — Human Samurai — 1/3 — uncommon
This creature gets +2/+0 for each other modified creature you control. (Equipment, Auras you control, and counters are modifications.)

## Deadly Cover-Up
{3}{B}{B} — Sorcery — rare
As an additional cost to cast this spell, you may collect evidence 6.
Destroy all creatures. If evidence was collected, exile a card from an opponent's graveyard. Then search its owner's graveyard, hand, and library for any number of cards with that name and exile them. That player shuffles, then draws a card for each card exiled from their hand this way.

## Geist of the Lonely Vigil
{1}{W} — Creature — Spirit Cleric — 2/3 — uncommon
Defender, flying
Delirium — This creature can attack as though it didn't have defender as long as there are four or more card types among cards in your graveyard.

## Gnostro, Voice of the Crags
{1}{U}{R}{W} — Legendary Creature — Chimera — 3/3 — rare
{T}: Choose one. X is the number of spells you've cast this turn.
• Scry X.
• Gnostro deals X damage to target creature.
• You gain X life.

## Salvation Swan
{3}{W} — Creature — Bird Cleric — 3/3 — rare
Flash
Flying
Whenever this creature or another Bird you control enters, exile up to one target creature you control without flying. Return it to the battlefield under its owner's control with a flying counter on it at the beginning of the next end step.

## Oath of Teferi
{3}{W}{U} — Legendary Enchantment — rare
When Oath of Teferi enters, exile another target permanent you control. Return it to the battlefield under its owner's control at the beginning of the next end step.
You may activate the loyalty abilities of planeswalkers you control twice each turn rather than only once.

## Elsha, Threefold Master
{U}{R}{W} — Legendary Creature — Djinn Monk — 1/1 — mythic
Trample
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever Elsha deals combat damage to a player, create that many 1/1 white Monk creature tokens with prowess.

## Nahiri, the Unforgiving
{1}{R}{R/W/P}{W} — Legendary Planeswalker — Nahiri — mythic
Compleated ({R/W/P} can be paid with {R}, {W}, or 2 life. If life was paid, this planeswalker enters with two fewer loyalty counters.)
+1: Until your next turn, up to one target creature attacks a player each combat if able.
+1: Discard a card, then draw a card.
0: Exile target creature or Equipment card with mana value less than Nahiri's loyalty from your graveyard. Create a token that's a copy of it. That token gains haste. Exile it at the beginning of the next end step.

## Victor Timely, Wily Tycoon
{4}{U} — Legendary Creature — Human Artificer Villain — 3/4 — uncommon
When Victor Timely enters, you may cast target artifact, instant, or sorcery card with mana value 4 or less from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

## Mardu Siegebreaker
{1}{R}{W}{B} — Creature — Human Warrior — 4/4 — rare
Deathtouch, haste
When this creature enters, exile up to one other target creature you control until this creature leaves the battlefield.
Whenever this creature attacks, for each opponent, create a tapped token that's a copy of the exiled card attacking that opponent. At the beginning of your next end step, sacrifice those tokens.

## Susurian Voidborn
{2}{B} — Creature — Vampire Soldier — 2/2 — uncommon
Whenever this creature or another creature or artifact you control dies, target opponent loses 1 life and you gain 1 life.
Warp {B} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Doc Samson, Super Psychiatrist
{4}{G} — Legendary Creature — Gamma Doctor Hero — 3/6 — uncommon
If you would put one or more counters on a permanent you control, put that many plus one of each of those kinds of counters on that permanent instead.
{T}: Add X mana of any one color, where X is Doc Samson's power.

## Hollowmurk Siege
{B}{G} — Enchantment — rare
As this enchantment enters, choose Sultai or Abzan.
• Sultai — Whenever a counter is put on a creature you control, draw a card. This ability triggers only once each turn.
• Abzan — Whenever you attack, put a +1/+1 counter on target attacking creature. It gains menace until end of turn.

## Emiel the Blessed
{2}{W}{W} — Legendary Creature — Unicorn — 4/4 — mythic
{3}: Exile another target creature you control, then return it to the battlefield under its owner's control.
Whenever another creature you control enters, you may pay {G/W}. If you do, put a +1/+1 counter on it. If it's a Unicorn, put two +1/+1 counters on it instead. ({G/W} can be paid with either {G} or {W}.)

## April O'Neil, Hacktivist
{3}{U} — Legendary Creature — Human Scientist — 1/5 — rare
At the beginning of your end step, draw a card for each card type among spells you've cast this turn.

## Dark Triumph
{4}{B} — Instant — uncommon
If you control a Swamp, you may sacrifice a creature rather than pay this spell's mana cost.
Creatures you control get +2/+0 until end of turn.

## Keymaster Rogue
{3}{U} — Creature — Human Rogue — 3/2 — common
This creature can't be blocked.
When this creature enters, return a creature you control to its owner's hand.

## Commissar Severina Raine
{1}{W}{B} — Legendary Creature — Human Soldier — 2/2 — rare
Leading from the Front — Whenever Commissar Severina Raine attacks, each opponent loses X life, where X is the number of other attacking creatures.
Summary Execution — {2}, Sacrifice another creature: You gain 2 life and draw a card.

## Thing in the Ice // Awoken Horror
{1}{U} — Creature — Horror // Creature — Kraken Horror — 0/4 — rare
Defender
This creature enters with four ice counters on it.
Whenever you cast an instant or sorcery spell, remove an ice counter from this creature. Then if it has no ice counters on it, transform it. // When this creature transforms into Awoken Horror, return all non-Horror creatures to their owners' hands.

## Urban Daggertooth
{2}{G}{G} — Creature — Dinosaur — 4/3 — common
Vigilance
Enrage — Whenever this creature is dealt damage, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Venomous Brutalizer
{2}{G}{G} — Creature — Phyrexian Knight — 4/4 — uncommon
Toxic 3 (Players dealt combat damage by this creature also get three poison counters.)
When this creature enters, you may pay {1}{G}. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Corpse Harvester
{3}{B}{B} — Creature — Zombie Wizard — 3/3 — uncommon
{1}{B}, {T}, Sacrifice a creature: Search your library for a Zombie card and a Swamp card, reveal them, put them into your hand, then shuffle.

## Thornbite Staff
{2} — Kindred Artifact — Shaman Equipment — uncommon
Equipped creature has "{2}, {T}: This creature deals 1 damage to any target" and "Whenever a creature dies, untap this creature."
Whenever a Shaman creature enters, you may attach this Equipment to it.
Equip {4}

## Morbid Opportunist
{2}{B} — Creature — Human Rogue — 1/3 — uncommon
Whenever one or more other creatures die, draw a card. This ability triggers only once each turn.

## Firespitter Whelp
{2}{R} — Creature — Dragon — 2/2 — uncommon
Flying
Whenever you cast a noncreature or Dragon spell, this creature deals 1 damage to each opponent.

## Mirrorpool
(no cost) — Land — mythic
This land enters tapped.
{T}: Add {C}.
{2}{C}, {T}, Sacrifice this land: Copy target instant or sorcery spell you control. You may choose new targets for the copy.
{4}{C}, {T}, Sacrifice this land: Create a token that's a copy of target creature you control.

## Vindictive Vampire
{3}{B} — Creature — Vampire — 2/3 — uncommon
Whenever another creature you control dies, this creature deals 1 damage to each opponent and you gain 1 life.

## Vincent's Limit Break
{1}{B} — Instant — common
Tiered (Choose one additional cost.)
Until end of turn, target creature you control gains "When this creature dies, return it to the battlefield tapped under its owner's control" and has the chosen base power and toughness.
• Galian Beast — {0} — 3/2.
• Death Gigas — {1} — 5/2.
• Hellmasker — {3} — 7/2.

## Flux Channeler
{2}{U} — Creature — Human Wizard — 2/2 — uncommon
Whenever you cast a noncreature spell, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Infinite Diversity
{7}{R}{R} — Sorcery — mythic
Federation — Exile target instant or sorcery card from your graveyard. Copy that card X times, where X is the number of creature types among non-Borg creatures you control. You may cast the copies without paying their mana costs. Exile Infinite Diversity.

## The Mechanist, Aerial Artisan
{2}{U} — Legendary Creature — Human Artificer Ally — 1/3 — rare
Whenever you cast a noncreature spell, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")
{T}: Until end of turn, target artifact token you control becomes a 3/1 Construct artifact creature with flying.

## Venus, Torn Between Worlds
{4}{G} — Legendary Creature — Mutant Frog Turtle — 5/5 — uncommon
Whenever Venus is dealt damage, put that many +1/+1 counters on her. (She must survive the damage to get the counters.)
Whenever a creature you control with a counter on it deals combat damage to a player, you may pay {U}. If you do, draw a card.

## Bloodthrone Vampire
{1}{B} — Creature — Vampire — 1/1 — common
Sacrifice a creature: This creature gets +2/+2 until end of turn.

## Acolyte of Aclazotz
{2}{B} — Creature — Vampire Cleric — 1/4 — common
{T}, Sacrifice another creature or artifact: Each opponent loses 1 life and you gain 1 life.

## Restoration Angel
{3}{W} — Creature — Angel — 3/4 — rare
Flash
Flying
When this creature enters, you may exile target non-Angel creature you control, then return that card to the battlefield under your control.

## Spinner of Souls
{2}{G} — Creature — Spider Spirit — 4/3 — rare
Reach
Whenever another nontoken creature you control dies, you may reveal cards from the top of your library until you reveal a creature card. Put that card into your hand and the rest on the bottom of your library in a random order.

## Hagra Constrictor
{2}{B} — Creature — Snake — 0/0 — common
This creature enters with two +1/+1 counters on it.
Each creature you control with a +1/+1 counter on it has menace. (A creature with menace can't be blocked except by two or more creatures.)

## Summon: Good King Mog XII
{4}{W} — Enchantment Creature — Saga Moogle — 4/4 — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I — Create two 1/2 white Moogle creature tokens with lifelink.
II, III — Whenever you cast a noncreature spell this turn, create a token that's a copy of a non-Saga token you control.
IV — Put two +1/+1 counters on each other Moogle you control.
Flying, lifelink

## Firesong and Sunspeaker
{4}{R}{W} — Legendary Creature — Minotaur Cleric — 4/6 — rare
Red instant and sorcery spells you control have lifelink.
Whenever a white instant or sorcery spell causes you to gain life, Firesong and Sunspeaker deals 3 damage to target creature or player.

## Glimmerpoint Stag
{2}{W}{W} — Creature — Elk — 3/3 — uncommon
Vigilance
When this creature enters, exile another target permanent. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Deathreap Ritual
{2}{B}{G} — Enchantment — uncommon
Morbid — At the beginning of each end step, if a creature died this turn, you may draw a card.

## Fin Fang Foom
{2}{R}{R} — Legendary Creature — Alien Dragon Villain — 3/5 — rare
Flying
Whenever you cast an instant or sorcery spell that targets an artifact or land, copy that spell. You may choose new targets for the copy. Put two +1/+1 counters on Fin Fang Foom.

## Dream Stalker
{1}{U} — Creature — Illusion — 1/5 — common
When this creature enters, return a permanent you control to its owner's hand.

## Archmage of Runes
{3}{U}{U} — Creature — Giant Wizard — 3/6 — rare
Instant and sorcery spells you cast cost {1} less to cast.
Whenever you cast an instant or sorcery spell, draw a card.

## Spined Fluke
{2}{B} — Creature — Worm Horror — 5/1 — uncommon
When this creature enters, sacrifice a creature.
{B}: Regenerate this creature.

## Sapphire Drake
{5}{U} — Creature — Drake — 4/4 — uncommon
Flying
Each creature you control with a +1/+1 counter on it has flying.

## Dreamdrinker Vampire
{1}{B} — Creature — Vampire — 2/1 — common
Lifelink
{1}{B}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
Whenever one or more +1/+1 counters are put on this creature, it gains menace until end of turn.

## Twinflame
{1}{R} — Sorcery — rare
Strive — This spell costs {2}{R} more to cast for each target beyond the first.
Choose any number of target creatures you control. For each of them, create a token that's a copy of that creature, except it has haste. Exile those tokens at the beginning of the next end step.

## Maestros Ascendancy
{U}{B}{R} — Enchantment — rare
Once during each of your turns, you may cast an instant or sorcery spell from your graveyard by sacrificing a creature in addition to paying its other costs. If a spell cast this way would be put into your graveyard, exile it instead.

## Eerie Ultimatum
{W}{W}{B}{B}{B}{G}{G} — Sorcery — rare
Return any number of permanent cards with different names from your graveyard to the battlefield.

## Brad Boimler, Eager Ensign
{1}{W} — Legendary Creature — Human Officer — 2/2 — uncommon
Lifelink
Whenever Brad Boimler becomes tapped, until end of turn, if one or more counters would be put on a permanent you control, that many plus one of each of those kinds of counters are put on that permanent instead.

## Longshot Squad
{3}{G} — Creature — Dog Archer — 3/3 — common
Outlast {1}{G} ({1}{G}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
Each creature you control with a +1/+1 counter on it has reach. (A creature with reach can block creatures with flying.)

## All Will Be One
{3}{R}{R} — Enchantment — mythic
Whenever you put one or more counters on a permanent or player, this enchantment deals that much damage to target opponent, creature an opponent controls, or planeswalker an opponent controls.

## Iron Fist, Hero for Hire
{1}{R} — Legendary Creature — Human Mercenary Hero — 2/2 — rare
Trample
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Power-up — {7}{R}: Iron Fist deals 5 damage divided as you choose among up to five targets. Put five +1/+1 counters on Iron Fist. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

## Mai, Jaded Edge
{1}{R} — Legendary Creature — Human Noble — 1/3 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Exhaust — {3}: Put a double strike counter on Mai. (Activate each exhaust ability only once.)

## Ruthless Deathfang
{4}{U}{B} — Creature — Dragon — 4/4 — uncommon
Flying
Whenever you sacrifice a creature, target opponent sacrifices a creature of their choice.

## Facevaulter
{B} — Creature — Goblin Warrior — 1/1 — common
{B}, Sacrifice a Goblin: This creature gets +2/+2 until end of turn.

## Spike Tiller
{3}{G}{G} — Creature — Spike — 0/0 — rare
This creature enters with three +1/+1 counters on it.
{2}, Remove a +1/+1 counter from this creature: Put a +1/+1 counter on target creature.
{2}, Remove a +1/+1 counter from this creature: Target land becomes a 2/2 creature that's still a land. Put a +1/+1 counter on it.

## Dragon Appeasement
{3}{B}{R}{G} — Enchantment — uncommon
Skip your draw step.
Whenever you sacrifice a creature, you may draw a card.

## Unforgiving One
{2}{B} — Creature — Spirit — 2/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Whenever this creature attacks, return target creature card with mana value X or less from your graveyard to the battlefield, where X is the number of modified creatures you control. (Equipment, Auras you control, and counters are modifications.)

## Excalbian Gamemaster
{5}{W} — Creature — Excalbian — 6/6 — mythic
Strange new worlds — When this creature enters, create X 1/1 red Officer creature tokens, where X is the number of differently named lands you control.
Whenever this creature or another creature you control dies, put a +1/+1 counter on target creature you control.

## Endless Sands
(no cost) — Land — Desert — rare
{T}: Add {C}.
{2}, {T}: Exile target creature you control.
{4}, {T}, Sacrifice this land: Return each creature card exiled with this land to the battlefield under its owner's control.

## Orochi Merge-Keeper
{1}{G} — Creature — Snake Druid — 1/1 — uncommon
{T}: Add {G}.
As long as this creature is modified, it has "{T}: Add {G}{G}." (Equipment, Auras you control, and counters are modifications.)

## Huatli's Raptor
{G}{W} — Creature — Dinosaur — 2/3 — uncommon
Vigilance
When this creature enters, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Sevinne, the Chronoclasm
{2}{U}{R}{W} — Legendary Creature — Human Wizard — 2/2 — mythic
Prevent all damage that would be dealt to Sevinne.
Whenever you cast your first instant or sorcery spell from your graveyard each turn, copy that spell. You may choose new targets for the copy.

## Shilgengar, Sire of Famine
{3}{B}{B} — Legendary Creature — Elder Demon — 6/6 — rare
Flying
Sacrifice another creature: Create a Blood token. If you sacrificed an Angel this way, create a number of Blood tokens equal to its toughness instead.
{W/B}{W/B}{W/B}, Sacrifice six Blood tokens: Return each creature card from your graveyard to the battlefield with a finality counter on it. Those creatures are Vampires in addition to their other types.

## Goblinslide
{2}{R} — Enchantment — uncommon
Whenever you cast a noncreature spell, you may pay {1}. If you do, create a 1/1 red Goblin creature token with haste.

## Crackling Cyclops
{2}{R} — Creature — Cyclops Wizard — 0/4 — common
Whenever you cast a noncreature spell, this creature gets +3/+0 until end of turn.

## Voracious Null
{2}{B} — Creature — Zombie — 2/2 — common
{1}{B}, Sacrifice another creature: Put two +1/+1 counters on this creature. Activate only as a sorcery.

## Wreck Hunter
{B}{B} — Creature — Human Artificer — 2/2 — rare
Flash
When this creature enters, choose target player. You create a tapped Powerstone token for each nonland card in that player's graveyard that was put there from the battlefield this turn. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

## Shang-Chi, Martial Mentor
{3}{G}{G} — Legendary Creature — Human Warrior Hero — 4/4 — rare
If one or more +1/+1 counters would be put on a creature you control, twice that many +1/+1 counters are put on that creature instead.
Power-up — {5}{G}{G}: Put three +1/+1 counters on Shang-Chi. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

## Miles Morales // Ultimate Spider-Man
{1}{G} — Legendary Creature — Human Citizen Hero // Legendary Creature — Spider Human Hero — 1/2 — mythic
When Miles Morales enters, put a +1/+1 counter on each of up to two target creatures.
{3}{R}{G}{W}: Transform Miles Morales. Activate only as a sorcery. // First strike, haste
Camouflage — {2}: Put a +1/+1 counter on Ultimate Spider-Man. He gains hexproof and becomes colorless until end of turn.
Whenever you attack, double the number of each kind of counter on each Spider and legendary creature you control.

## Pieces of the Puzzle
{2}{U} — Sorcery — common
Reveal the top five cards of your library. Put up to two instant and/or sorcery cards from among them into your hand and the rest into your graveyard.

## Duty Beyond Death
{1}{W} — Instant — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Creatures you control gain indestructible until end of turn. Put a +1/+1 counter on each creature you control. (Damage and effects that say "destroy" don't destroy those creatures.)

## Astral Slide
{2}{W} — Enchantment — uncommon
Whenever a player cycles a card, you may exile target creature. If you do, return that card to the battlefield under its owner's control at the beginning of the next end step.

## Dr. McCoy, Surly Surgeon
{2}{W}{W} — Legendary Creature — Human Doctor — 2/2 — uncommon
When Dr. McCoy enters, put a +1/+1 counter on another target creature you control.
If another creature you control with a +1/+1 counter on it would be destroyed, instead remove all +1/+1 counters from it and all damage already dealt to it is healed.

## Soul-Scar Mage
{R} — Creature — Human Wizard — 1/2 — rare
Prowess
If a source you control would deal noncombat damage to a creature an opponent controls, put that many -1/-1 counters on that creature instead.

## Trawler Drake
{2}{U} — Creature — Phyrexian Drake — 0/0 — uncommon
Flying
This creature enters with an oil counter on it.
This creature gets +1/+1 for each oil counter on it.
Whenever you cast a noncreature spell, put an oil counter on this creature.

## Necrosavant
{3}{B}{B}{B} — Creature — Zombie Giant — 5/5 — uncommon
{3}{B}{B}, Sacrifice a creature: Return this card from your graveyard to the battlefield. Activate only during your upkeep.

## Snapcaster Mage
{1}{U} — Creature — Human Wizard — 2/1 — mythic
Flash
When this creature enters, target instant or sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost. (You may cast that card from your graveyard for its flashback cost. Then exile it.)

## Eliminate the Competition
{4}{B} — Sorcery — rare
As an additional cost to cast this spell, sacrifice X creatures.
Destroy X target creatures.

## Graduation Day
{W} — Enchantment — uncommon
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, put a +1/+1 counter on target creature you control.

## Kraum, Violent Cacophony
{2}{U}{R} — Legendary Creature — Zombie Horror — 2/3 — uncommon
Flying
Whenever you cast your second spell each turn, put a +1/+1 counter on Kraum and draw a card.

## Dreadfeast Demon
{5}{B}{B} — Creature — Demon — 6/6 — rare
Flying
At the beginning of your end step, sacrifice a non-Demon creature. If you do, create a token that's a copy of this creature.

## Brood Butcher
{3}{B}{G} — Creature — Eldrazi Drone — 3/3 — rare
Devoid (This card has no color.)
When this creature enters, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."
{B}{G}, Sacrifice a creature: Target creature gets -2/-2 until end of turn.

## Open Communications
{U} — Sorcery — common
Draw a card.
Beam me up {2}{U} (You may cast this card from your graveyard for {2}{U} if you also return a creature you control to its owner's hand. Then exile this spell.)

## Aang, Airbending Master
{4}{W} — Legendary Creature — Human Avatar Ally — 4/4 — mythic
When Aang enters, airbend another target creature. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)
Whenever one or more creatures you control leave the battlefield without dying, you get an experience counter.
At the beginning of your upkeep, create a 1/1 white Ally creature token for each experience counter you have.

## Expand the Sphere
{3}{G} — Sorcery — uncommon
Look at the top six cards of your library. Put up to two land cards from among them onto the battlefield tapped and the rest on the bottom of your library in a random order. If you put fewer than two lands onto the battlefield this way, proliferate a number of times equal to the difference. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Diamond Weapon
{7}{G}{G} — Legendary Artifact Creature — Elemental — 8/8 — uncommon
This spell costs {1} less to cast for each permanent card in your graveyard.
Reach
Immune — Prevent all combat damage that would be dealt to Diamond Weapon.

## Viral Drake
{3}{U} — Creature — Phyrexian Drake — 1/4 — uncommon
Flying
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
{3}{U}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Ghost of Illyria
{3}{W} — Creature — Elemental Spirit — 3/3 — uncommon
Flying
When this creature enters, exile up to one other target nonland permanent you control. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Plumb the Forbidden
{1}{B} — Instant — uncommon
As an additional cost to cast this spell, you may sacrifice one or more creatures. When you do, copy this spell for each creature sacrificed this way.
You draw a card and lose 1 life.

## Sadistic Hypnotist
{3}{B}{B} — Creature — Human Minion — 2/2 — uncommon
Sacrifice a creature: Target player discards two cards. Activate only as a sorcery.

## Champion of Stray Souls
{4}{B}{B} — Creature — Skeleton Warrior — 4/4 — mythic
{3}{B}{B}, {T}, Sacrifice X other creatures: Return X target creature cards from your graveyard to the battlefield.
{5}{B}{B}: Put this card from your graveyard on top of your library.

## League Guildmage
{U}{R} — Creature — Human Wizard — 2/2 — uncommon
{3}{U}, {T}: Draw a card.
{X}{R}, {T}: Copy target instant or sorcery spell you control with mana value X. You may choose new targets for the copy.

## Bulwark Ox
{1}{W} — Creature — Ox Mount — 2/2 — rare
Whenever this creature attacks while saddled, put a +1/+1 counter on target creature.
Sacrifice this creature: Creatures you control with counters on them gain hexproof and indestructible until end of turn.
Saddle 1 (Tap any number of other creatures you control with total power 1 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Merciless Resolve
{2}{B} — Instant — common
As an additional cost to cast this spell, sacrifice a creature or land.
Draw two cards.

## Weather the Storm
{1}{G} — Instant — common
You gain 3 life.
Storm (When you cast this spell, copy it for each spell cast before it this turn.)

## Council of Reeds
{2}{U} — Legendary Creature — Human Scientist Hero — 2/2 — rare
The "legend rule" doesn't apply to creatures you control.
At the beginning of combat on your turn, if you've cast a noncreature spell this turn, create a token that's a copy of Council of Reeds.

## Animist's Awakening
{X}{G} — Sorcery — rare
Reveal the top X cards of your library. Put all land cards from among them onto the battlefield tapped and the rest on the bottom of your library in a random order.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, untap those lands.

## Vadrik, Astral Archmage
{1}{U}{R} — Legendary Creature — Human Wizard — 1/2 — rare
If it's neither day nor night, it becomes day as Vadrik enters.
Instant and sorcery spells you cast cost {X} less to cast, where X is Vadrik's power.
Whenever day becomes night or night becomes day, put a +1/+1 counter on Vadrik.

## Grim Lavamancer
{R} — Creature — Human Wizard — 1/1 — rare
{R}, {T}, Exile two cards from your graveyard: This creature deals 2 damage to any target.

## Merciless Executioner
{2}{B} — Creature — Orc Warrior — 3/1 — uncommon
When this creature enters, each player sacrifices a creature of their choice.

## Winter, Team Player
{4}{R} — Legendary Creature — Human Warrior — 3/3 — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Whenever you cast a noncreature spell, creatures you control get +1/+0 until end of turn.

## Sandstorm Crasher
{3}{R} — Creature — Minotaur Berserker Wizard — 3/4 — rare
Trample
You may exert this creature as it attacks. When you do, create a tapped and attacking token that's a copy of target creature you control. Sacrifice the token at the beginning of the next end step. (An exerted creature won't untap during your next untap step.)

## Mortuary
{3}{B} — Enchantment — rare
Whenever a creature is put into your graveyard from the battlefield, put that card on top of your library.

## Tekuthal, Inquiry Dominus
{2}{U}{U} — Legendary Creature — Phyrexian Horror — 3/5 — mythic
Flying
If you would proliferate, proliferate twice instead.
{1}{U/P}{U/P}, Remove three counters from among other artifacts, creatures, and planeswalkers you control: Put an indestructible counter on Tekuthal. ({U/P} can be paid with either {U} or 2 life.)

## Tesak, Judith's Hellhound
{3}{R} — Legendary Creature — Elemental Dog — 3/3 — rare
Unleash (You may have this creature enter with a +1/+1 counter on it. It can't block as long as it has a +1/+1 counter on it.)
Other Dogs you control have unleash.
Creatures you control with counters on them have haste.
Whenever Tesak attacks, add {R} for each attacking creature.

## Scrollshift
{2}{W} — Instant — common
Exile up to one target artifact, creature, or enchantment you control, then return it to the battlefield under its owner's control.
Draw a card.

## Xavier Sal, Infested Captain
{B}{G}{U} — Legendary Creature — Human Fungus Pirate — 3/3 — rare
{T}, Remove a counter from another permanent you control: Populate. Activate only as a sorcery. (Create a token that's a copy of a creature token you control.)
{T}, Sacrifice another creature: Proliferate. Activate only as a sorcery. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Kingpin's Enforcers
{2}{B} — Creature — Human Villain — 2/3 — common
Lifelink
{2}{B}, Sacrifice an artifact or creature: Draw a card.

## Morkrut Necropod
{5}{B} — Creature — Slug Horror — 7/7 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Whenever this creature attacks or blocks, sacrifice another creature or land.

## Viscera Seer
{B} — Creature — Vampire Wizard — 1/1 — common
Sacrifice a creature: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Ilharg, the Raze-Boar
{3}{R}{R} — Legendary Creature — Boar God — 6/6 — mythic
Trample
Whenever Ilharg attacks, you may put a creature card from your hand onto the battlefield tapped and attacking. Return that creature to your hand at the beginning of the next end step.
When Ilharg dies or is put into exile from the battlefield, you may put it into its owner's library third from the top.

## High Score
{2}{G} — Enchantment — rare
If one or more +1/+1 counters would be put on a creature you control, that many plus one +1/+1 counters are put on it instead.
At the beginning of your end step, draw a card if you control a creature with the greatest power among creatures on the battlefield.

## Saheeli Rai
{1}{U}{R} — Legendary Planeswalker — Saheeli — mythic
+1: Scry 1. Saheeli Rai deals 1 damage to each opponent.
−2: Create a token that's a copy of target artifact or creature you control, except it's an artifact in addition to its other types. That token gains haste. Exile it at the beginning of the next end step.
−7: Search your library for up to three artifact cards with different names, put them onto the battlefield, then shuffle.

## Aegis Sculptor
{3}{U} — Creature — Bird Wizard — 2/3 — uncommon
Flying
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
At the beginning of your upkeep, you may exile two cards from your graveyard. If you do, put a +1/+1 counter on this creature.

## Psychic Rebuttal
{1}{U} — Instant — uncommon
Counter target instant or sorcery spell that targets you.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, you may copy the spell countered this way. You may choose new targets for the copy.

## The Eagles Are Coming!
{1}{W} — Instant — rare
Kicker {2}{W}{W} (You may pay an additional {2}{W}{W} as you cast this spell.)
Choose target creature you own. If this spell was kicked, instead choose any number of target creatures you own. Return each chosen creature to your hand. At the beginning of the next upkeep, create a 4/4 white Bird Soldier creature token with flying for each creature returned to your hand this way.

## Parallax Wave
{2}{W}{W} — Enchantment — rare
Fading 5 (This enchantment enters with five fade counters on it. At the beginning of your upkeep, remove a fade counter from it. If you can't, sacrifice it.)
Remove a fade counter from this enchantment: Exile target creature.
When this enchantment leaves the battlefield, each player returns to the battlefield all cards they own exiled with it.

## Recoup
{1}{R} — Sorcery — uncommon
Target sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost. (Mana cost includes color.)
Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Faerie Slumber Party
{4}{U}{U} — Sorcery — rare
Return all creatures to their owners' hands. For each opponent who controlled a creature returned this way, you create two 1/1 blue Faerie creature tokens with flying and "This token can block only creatures with flying."

## Burnt Offering
{B} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Add X mana in any combination of {B} and/or {R}, where X is the sacrificed creature's mana value.

## Revenant
{4}{B} — Creature — Spirit — */* — uncommon
Flying
Revenant's power and toughness are each equal to the number of creature cards in your graveyard.

## Cirith Ungol Patrol
{4}{B} — Creature — Orc Soldier — 4/5 — common
{1}, {T}, Sacrifice another creature: Draw a card, then create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Ob Nixilis, the Adversary
{1}{B}{R} — Legendary Planeswalker — Nixilis — mythic
Casualty X. The copy isn't legendary and has starting loyalty X. (As you cast this spell, you may sacrifice a creature with power X. When you do, copy this spell. The copy becomes a token.)
+1: Each opponent loses 2 life unless they discard a card. If you control a Demon or Devil, you gain 2 life.
−2: Create a 1/1 red Devil creature token with "When this token dies, it deals 1 damage to any target."
−7: Target player draws seven cards and loses 7 life.

## Chronicler of Heroes
{1}{G}{W} — Creature — Centaur Wizard — 3/3 — common
When this creature enters, draw a card if you control a creature with a +1/+1 counter on it.

## Rhys, the Evermore
{1}{W} — Legendary Creature — Elf Warrior — 2/2 — rare
Flash
When Rhys enters, another target creature you control gains persist until end of turn. (When it dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)
{W}, {T}: Remove any number of counters from target creature you control. Activate only as a sorcery.

## Murmuring Mystic
{3}{U} — Creature — Human Wizard — 1/5 — uncommon
Whenever you cast an instant or sorcery spell, create a 1/1 blue Bird Illusion creature token with flying.

## Show of Confidence
{1}{W} — Instant — uncommon
When you cast this spell, copy it for each other instant and sorcery spell you've cast this turn. You may choose new targets for the copies.
Put a +1/+1 counter on target creature. It gains vigilance until end of turn.

## Rot-Tide Gargantua
{3}{B}{B} — Creature — Zombie Kraken — 5/4 — common
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, each opponent sacrifices a creature of their choice.

## Airbender's Reversal
{1}{W} — Instant — Lesson — uncommon
Choose one —
• Destroy target attacking creature.
• Airbend target creature you control. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)

## Marrow Chomper
{3}{B}{G} — Creature — Zombie Lizard — 3/3 — uncommon
Devour 2 (As this creature enters, you may sacrifice any number of creatures. It enters with twice that many +1/+1 counters on it.)
When this creature enters, you gain 2 life for each creature it devoured.

## Spiders-Man, Heroic Horde
{1}{G} — Legendary Creature — Spider Hero — 2/3 — uncommon
Web-slinging {4}{G}{G} (You may cast this spell for {4}{G}{G} if you also return a tapped creature you control to its owner's hand.)
When Spiders-Man enters, if they were cast using web-slinging, you gain 3 life and create two 2/1 green Spider creature tokens with reach.

## Falco Spara, Pactweaver
{1}{G}{W}{U} — Legendary Creature — Bird Demon — 3/3 — mythic
Flying, trample
Falco Spara enters with a shield counter on it.
You may look at the top card of your library any time.
You may cast spells from the top of your library by removing a counter from a creature you control in addition to paying their other costs.
