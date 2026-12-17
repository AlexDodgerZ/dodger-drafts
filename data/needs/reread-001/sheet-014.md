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

## Hei Bai, Spirit of Balance
{2}{W/B}{W/B} — Legendary Creature — Bear Spirit — 3/3 — uncommon
Whenever Hei Bai enters or attacks, you may sacrifice another creature or artifact. If you do, put two +1/+1 counters on Hei Bai.
When Hei Bai leaves the battlefield, put its counters on target creature you control.

## Kiki-Jiki, Mirror Breaker
{2}{R}{R}{R} — Legendary Creature — Goblin Shaman — 2/2 — mythic
Haste
{T}: Create a token that's a copy of target nonlegendary creature you control, except it has haste. Sacrifice it at the beginning of the next end step.

## Somberwald Spider
{4}{G} — Creature — Spider — 2/4 — common
Reach (This creature can block creatures with flying.)
Morbid — This creature enters with two +1/+1 counters on it if a creature died this turn.

## Ruthless Disposal
{4}{B} — Sorcery — uncommon
As an additional cost to cast this spell, discard a card and sacrifice a creature.
Two target creatures each get -13/-13 until end of turn.

## Demilich
{U}{U}{U}{U} — Creature — Skeleton Wizard — 4/3 — mythic
This spell costs {U} less to cast for each instant and sorcery spell you've cast this turn.
Whenever this creature attacks, exile up to one target instant or sorcery card from your graveyard. Copy it. You may cast the copy.
You may cast this card from your graveyard by exiling four instant and/or sorcery cards from your graveyard in addition to paying its other costs.

## Hungry Ghoul
{1}{B} — Creature — Zombie — 2/2 — common
{1}, Sacrifice another creature: Put a +1/+1 counter on this creature.

## Pristine Angel
{4}{W}{W} — Creature — Angel — 4/4 — mythic
Flying
As long as this creature is untapped, it has protection from artifacts and from each color.
Whenever you cast a spell, you may untap this creature.

## Sanar, Unfinished Genius // Wild Idea
{U}{R} // {3}{U}{R} — Legendary Creature — Goblin Sorcerer // Sorcery — 0/4 — uncommon
Sanar enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
{T}: Create a Treasure token. Activate only if you've cast an instant or sorcery spell this turn. // Search your library for an instant or sorcery card, reveal it, put it into your hand, then shuffle.

## Ral, Crackling Wit
{2}{U}{R} — Legendary Planeswalker — Ral — mythic
Whenever you cast a noncreature spell, put a loyalty counter on Ral.
+1: Create a 1/1 blue and red Otter creature token with prowess.
−3: Draw three cards, then discard two cards.
−10: Draw three cards. You get an emblem with "Instant and sorcery spells you cast have storm." (Whenever you cast an instant or sorcery spell, copy it for each spell cast before it this turn.)

## Shredder's Armor
{1}{B} — Artifact — Equipment — uncommon
Equipped creature gets +2/+1.
When this Equipment enters, attach it to target creature you control.
Equip—Sacrifice another nonland permanent. Activate only once each turn.

## Ecstatic Electromancer
{1}{U/R}{U/R} — Creature — Goblin Wizard — 2/3 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever this creature enters or attacks, you may discard a card. If you do, draw a card.

## Tetsuo, Imperial Champion
{U}{B}{R} — Legendary Creature — Human Samurai — 3/3 — mythic
Whenever Tetsuo attacks, if it's equipped, choose one —
• Tetsuo deals damage equal to the greatest mana value among Equipment attached to it to any target.
• You may cast an instant or sorcery spell from your hand with mana value less than or equal to the greatest mana value among Equipment attached to Tetsuo without paying its mana cost.

## Mavinda, Students' Advocate
{2}{W} — Legendary Creature — Bird Advisor — 2/3 — mythic
Flying
{0}: You may cast target instant or sorcery card from your graveyard this turn. If that spell doesn't target a creature you control, it costs {8} more to cast this way. If that spell would be put into your graveyard, exile it instead. Activate only once each turn. (You still pay the spell's costs. Timing rules for the spell still apply.)

## Pyromancer's Assault
{3}{R} — Enchantment — uncommon
Whenever you cast your second spell each turn, this enchantment deals 2 damage to any target.

## Perigee Beckoner
{4}{B} — Creature — Horror — 4/5 — common
When this creature enters, until end of turn, another target creature you control gets +2/+0 and gains "When this creature dies, return it to the battlefield tapped under its owner's control."
Warp {1}{B} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Vesuvan Duplimancy
{3}{U} — Enchantment — mythic
Whenever you cast a spell that targets only a single artifact or creature you control, create a token that's a copy of that artifact or creature, except it's not legendary.

## Scarlet Spider, Ben Reilly
{1}{R}{G} — Legendary Creature — Spider Human Hero — 4/3 — rare
Web-slinging {R}{G} (You may cast this spell for {R}{G} if you also return a tapped creature you control to its owner's hand.)
Trample
Sensational Save — If Scarlet Spider was cast using web-slinging, he enters with X +1/+1 counters on him, where X is the mana value of the returned creature.

## Roalesk, Apex Hybrid
{2}{G}{G}{U} — Legendary Creature — Human Mutant — 4/5 — mythic
Flying, trample
When Roalesk enters, put two +1/+1 counters on another target creature you control.
When Roalesk dies, proliferate, then proliferate again. (Choose any number of permanents and/or players, then give each another counter of each kind already there. Then do it again.)

## Noyan Dar, Roil Shaper
{3}{W}{U} — Legendary Creature — Merfolk Ally — 4/4 — rare
Whenever you cast an instant or sorcery spell, you may put three +1/+1 counters on target land you control. If you do, that land becomes a 0/0 Elemental creature with haste that's still a land.

## Prismari, the Inspiration
{5}{U}{R} — Legendary Creature — Elder Dragon — 7/7 — mythic
Flying
Ward—Pay 5 life.
Instant and sorcery spells you cast have storm. (Whenever you cast an instant or sorcery spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

## Old Man Willow
{2}{B}{G} — Legendary Creature — Treefolk — */* — uncommon
Old Man Willow's power and toughness are each equal to the number of lands you control.
Whenever Old Man Willow attacks, you may sacrifice another creature or a token. When you do, target creature an opponent controls gets -2/-2 until end of turn.

## Gruesome Discovery
{2}{B}{B} — Sorcery — common
Target player discards two cards.
Morbid — If a creature died this turn, instead that player reveals their hand, you choose two cards from it, then that player discards those cards.

## Elrond, Moon-Reader
{2}{U} — Legendary Creature — Elf Noble — 3/3 — mythic
Whenever you activate an ability of a creature, draw a card. This ability triggers only once each turn.
{5}{U}{U}: Exile up to two other target nonland permanents you control. Return those cards to the battlefield under their owner's control at the beginning of the next end step.

## Talrand, Sky Summoner
{2}{U}{U} — Legendary Creature — Merfolk Wizard — 2/2 — rare
Whenever you cast an instant or sorcery spell, create a 2/2 blue Drake creature token with flying.

## Steal the Show
{2}{R} — Sorcery — rare
Choose one or both —
• Target player discards any number of cards, then draws that many cards.
• Steal the Show deals damage equal to the number of instant and sorcery cards in your graveyard to target creature or planeswalker.

## Sidisi's Faithful
{U} — Creature — Snake Wizard — 0/4 — common
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, return target creature to its owner's hand.

## Electrostatic Field
{1}{R} — Creature — Wall — 0/4 — uncommon
Defender
Whenever you cast an instant or sorcery spell, this creature deals 1 damage to each opponent.

## Churning Reservoir
{R} — Artifact — uncommon
At the beginning of your upkeep, put an oil counter on another target nontoken artifact or creature you control.
{2}, {T}: Create a 1/1 red Phyrexian Goblin creature token. Activate only if an oil counter was removed from a permanent you controlled this turn or a permanent with an oil counter on it was put into a graveyard this turn.

## Filigree Vector
{3}{W} — Artifact Creature — Phyrexian Construct — 1/1 — rare
When this creature enters, put a +1/+1 counter on each of any number of target creatures and a charge counter on each of any number of target artifacts.
{1}, {T}, Sacrifice another artifact: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Havengul Vampire
{3}{R} — Creature — Vampire — 2/2 — uncommon
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.
Whenever another creature dies, put a +1/+1 counter on this creature.

## Disciple of the Ring
{3}{U}{U} — Creature — Human Wizard — 3/4 — rare
{1}, Exile an instant or sorcery card from your graveyard: Choose one —
• Counter target noncreature spell unless its controller pays {2}.
• This creature gets +1/+1 until end of turn.
• Tap target creature.
• Untap target creature.

## Luminous Broodmoth
{2}{W}{W} — Creature — Insect — 3/4 — mythic
Flying
Whenever a creature you control without flying dies, return it to the battlefield under its owner's control with a flying counter on it.

## Zuko, Firebending Master
{1}{R} — Legendary Creature — Human Noble Ally — 2/2 — mythic
First strike
Firebending X, where X is the number of experience counters you have. (Whenever this creature attacks, add X {R}. This mana lasts until end of combat.)
Whenever you cast a spell during combat, you get an experience counter.

## Akki Battle Squad
{5}{R} — Creature — Goblin Samurai — 6/6 — rare
Whenever one or more modified creatures you control attack, untap all modified creatures you control. After this phase, there is an additional combat phase. This ability triggers only once each turn. (Equipment, Auras you control, and counters are modifications.)

## Touch the Spirit Realm
{2}{W} — Enchantment — uncommon
When this enchantment enters, exile up to one target artifact or creature until this enchantment leaves the battlefield.
Channel — {1}{W}, Discard this card: Exile target artifact or creature. Return it to the battlefield under its owner's control at the beginning of the next end step.

## Bramble Sovereign
{2}{G}{G} — Creature — Dryad — 4/4 — mythic
Whenever another nontoken creature enters, you may pay {1}{G}. If you do, that creature's controller creates a token that's a copy of that creature.

## Altered Ego
{X}{2}{G}{U} — Creature — Shapeshifter — 0/0 — rare
This spell can't be countered.
You may have this creature enter as a copy of any creature on the battlefield, except it enters with X additional +1/+1 counters on it.

## The Needs of the Many
{1}{W} — Instant — rare
As an additional cost to cast this spell, sacrifice a creature.
Creatures you control gain hexproof and indestructible until end of turn. You gain hexproof until end of turn. Prevent all damage that would be dealt to you this turn. Exile The Needs of the Many.

## Michelangelo's Technique
{4}{G} — Sorcery — rare
Sneak {3}{G} (You may cast this spell for {3}{G} if you also return an unblocked attacker you control to hand during the declare blockers step.)
Look at the top eight cards of your library. Put up to two creature cards with total mana value 6 or less from among them onto the battlefield and the rest on the bottom of your library in a random order.

## Synth Infiltrator
{3}{U}{U} — Artifact Creature — Synth — 0/0 — rare
Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
You may have this creature enter as a copy of any creature on the battlefield, except it's a Synth artifact creature in addition to its other types.

## Witch's Cauldron
{B} — Artifact — common
{1}{B}, {T}, Sacrifice a creature: You gain 1 life and draw a card.

## Hydro-Channeler
{1}{U} — Creature — Merfolk Wizard — 1/3 — common
{T}: Add {U}. Spend this mana only to cast an instant or sorcery spell.
{1}, {T}: Add one mana of any color. Spend this mana only to cast an instant or sorcery spell.

## Triad of Fates
{2}{W}{B} — Legendary Creature — Human Wizard — 3/3 — rare
{1}, {T}: Put a fate counter on another target creature.
{W}, {T}: Exile target creature that has a fate counter on it, then return it to the battlefield under its owner's control.
{B}, {T}: Exile target creature that has a fate counter on it. Its controller draws two cards.

## Orthion, Hero of Lavabrink
{3}{R} — Legendary Creature — Human Soldier — 3/3 — rare
{1}{R}, {T}: Create a token that's a copy of another target creature you control. It gains haste. Sacrifice it at the beginning of the next end step. Activate only as a sorcery.
{6}{R}{R}{R}, {T}: Create five tokens that are copies of another target creature you control. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.

## Phelia, Exuberant Shepherd
{1}{W} — Legendary Creature — Dog — 2/2 — rare
Flash
Whenever Phelia attacks, exile up to one other target nonland permanent. At the beginning of the next end step, return that card to the battlefield under its owner's control. If it entered under your control, put a +1/+1 counter on Phelia.

## Ragefire Hellkite
{4}{R}{R} — Creature — Dragon — 5/3 — rare
Flying
Whenever this creature attacks, you may sacrifice another creature. If you do, this creature gains double strike until end of turn.

## Hollowhenge Scavenger
{3}{G}{G} — Creature — Elemental — 4/5 — uncommon
Morbid — When this creature enters, if a creature died this turn, you gain 5 life.

## Fungal Fortitude
{1}{B} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature gets +2/+0.
When enchanted creature dies, return it to the battlefield tapped under its owner's control.

## Nucklavee
{4}{U/R}{U/R} — Creature — Beast — 4/4 — uncommon
When this creature enters, you may return target red sorcery card from your graveyard to your hand.
When this creature enters, you may return target blue instant card from your graveyard to your hand.

## Poised Practitioner
{2}{W} — Creature — Human Monk — 2/3 — common
Flurry — Whenever you cast your second spell each turn, put a +1/+1 counter on this creature. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Steady Progress
{2}{U} — Instant — common
Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
Draw a card.

## Clay Revenant
{1} — Artifact Creature — Golem — 1/2 — common
This creature enters tapped.
{2}{B}: Return this card from your graveyard to your hand.

## Vigorbloom Vanguard // Seed Suture
{1}{G/W} // {G/W} — Creature — Troll Druid // Sorcery — 2/2 — uncommon
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
Each creature you control with a +1/+1 counter on it has vigilance. // Put a +1/+1 counter on target creature. You gain 1 life.

## Rootwire Amalgam
{5} — Artifact Creature — Golem — 5/5 — mythic
Prototype {1}{G} — 2/3 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
{3}{G}{G}, Sacrifice this creature: Create an X/X colorless Golem artifact creature token, where X is three times this creature's power. It gains haste until end of turn. Activate only as a sorcery.

## Ollenbock Escort
{W} — Creature — Human Cleric — 1/1 — uncommon
Vigilance
Sacrifice this creature: Target creature you control with a +1/+1 counter on it gains lifelink and indestructible until end of turn.

## Greed's Gambit
{3}{B} — Enchantment — mythic
When this enchantment enters, you draw three cards, gain 6 life, and create three 2/1 black Bat creature tokens with flying.
At the beginning of your end step, you discard a card, lose 2 life, and sacrifice a creature.
When this enchantment leaves the battlefield, you discard three cards, lose 6 life, and sacrifice three creatures.

## Myojin of Cryptic Dreams
{5}{U}{U}{U} — Legendary Creature — Spirit — 3/3 — rare
Myojin of Cryptic Dreams enters with an indestructible counter on it if you cast it from your hand.
Remove an indestructible counter from Myojin of Cryptic Dreams: Copy target permanent spell you control three times. (The copies become tokens.)

## Funnel-Web Recluse
{4}{G} — Creature — Spider — 3/5 — common
Reach
Morbid — When this creature enters, if a creature died this turn, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Harness Infinity
{1}{B}{B}{B}{G}{G}{G} — Instant — mythic
Exchange your hand and graveyard.
Exile Harness Infinity.

## The Thing
{5}{G} — Legendary Creature — Human Hero — 5/5 — mythic
Trample
At the beginning of combat on your turn, if you've cast a noncreature spell this turn, put four +1/+1 counters on The Thing.
Whenever The Thing attacks, you may pay {R}{G}{W}{U}. When you do, double the number of each kind of counter on any number of target permanents you control.

## Third Path Iconoclast
{U}{R} — Creature — Human Monk — 2/1 — uncommon
Whenever you cast a noncreature spell, create a 1/1 colorless Soldier artifact creature token.

## Faith's Reward
{3}{W} — Instant — rare
Return to the battlefield all permanent cards in your graveyard that were put there from the battlefield this turn.

## Rumbling Ruin
{5}{R} — Creature — Elemental — 6/6 — uncommon
When this creature enters, count the number of +1/+1 counters on creatures you control. Creatures your opponents control with power less than or equal to that number can't block this turn.

## Karok Wrangler
{4}{G} — Creature — Elf Druid — 3/3 — uncommon
Magecraft — Whenever you cast or copy an instant or sorcery spell, put a +1/+1 counter on target creature you control.

## Inferno Project
{6}{R} — Creature — Elemental — 0/0 — rare
Trample
This creature enters with X +1/+1 counters on it, where X is the total mana value of instant and sorcery cards in your graveyard.

## Complete the Circuit
{5}{U} — Instant — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
You may cast sorcery spells this turn as though they had flash.
When you next cast an instant or sorcery spell this turn, copy that spell twice. You may choose new targets for the copies.

## Servo Schematic
{2} — Artifact — uncommon
When this artifact enters or is put into a graveyard from the battlefield, create a 1/1 colorless Servo artifact creature token.

## Lilah, Undefeated Slickshot
{1}{U}{R} — Legendary Creature — Human Rogue — 3/3 — rare
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever you cast a multicolored instant or sorcery spell from your hand, exile that spell instead of putting it into your graveyard as it resolves. If you do, it becomes plotted. (You may cast it as a sorcery on a later turn without paying its mana cost.)

## Yedora, Grave Gardener
{4}{G} — Legendary Creature — Treefolk Druid — 5/5 — uncommon
Whenever another nontoken creature you control dies, you may return it to the battlefield face down under its owner's control. It's a Forest land. (It has no other types or abilities.)

## Frolicking Familiar // Blow Off Steam
{2}{U} // {R} — Creature — Otter Wizard // Instant — Adventure — 2/2 — uncommon
Flying
Whenever you cast an instant or sorcery spell, this creature gets +1/+1 until end of turn. // Blow Off Steam deals 1 damage to any target. (Then exile this card. You may cast the creature later from exile.)

## Jadzi, Oracle of Arcavios // Journey to the Oracle
{6}{U}{U} — Legendary Creature — Human Wizard // Sorcery — 5/5 — mythic
Discard a card: Return Jadzi to its owner's hand.
Magecraft — Whenever you cast or copy an instant or sorcery spell, reveal the top card of your library. If it's a nonland card, you may cast it by paying {1} rather than paying its mana cost. If it's a land card, put it onto the battlefield. // You may put any number of land cards from your hand onto the battlefield. Then if you control eight or more lands, you may discard a card. If you do, return Journey to the Oracle to its owner's hand.

## The Last Ronin's Technique
{3}{W} — Instant — uncommon
Sneak {1}{W} (You may cast this spell for {1}{W} if you also return an unblocked attacker you control to hand during the declare blockers step.)
Create three 1/1 white Ninja Turtle Spirit creature tokens. If this spell's sneak cost was paid, they enter tapped and attacking.

## Monastery Mentor
{2}{W} — Creature — Human Monk — 2/2 — mythic
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever you cast a noncreature spell, create a 1/1 white Monk creature token with prowess.

## Page, Loose Leaf
{2} — Legendary Artifact Creature — Construct — 0/2 — common
{T}: Add {C}.
Grandeur — Discard another card named Page, Loose Leaf: Reveal cards from the top of your library until you reveal an instant or sorcery card. Put that card into your hand and the rest on the bottom of your library in a random order.

## Thoughtweft Trio
{2}{W}{W} — Creature — Kithkin Soldier — 5/5 — rare
First strike, vigilance
Champion a Kithkin (When this enters, sacrifice it unless you exile another Kithkin you control. When this leaves the battlefield, that card returns to the battlefield.)
This creature can block any number of creatures.

## Psionic Ritual
{4}{U}{U} — Sorcery — rare
Replicate—Tap an untapped Horror you control. (When you cast this spell, copy it for each time you paid its replicate cost. You may choose new targets for the copies.)
Exile target instant or sorcery card from a graveyard and copy it. You may cast the copy without paying its mana cost.
Exile Psionic Ritual.

## Stonecloaker
{2}{W} — Creature — Gargoyle — 3/2 — uncommon
Flash
Flying
When this creature enters, return a creature you control to its owner's hand.
When this creature enters, exile target card from a graveyard.

## Hostile Hostel // Creeping Inn
(no cost) — Land // Artifact Creature — Horror Construct — mythic
{T}: Add {C}.
{1}, {T}, Sacrifice a creature: Put a soul counter on this land. Then if there are three or more soul counters on it, remove those counters, transform it, then untap it. Activate only as a sorcery. // Whenever this creature attacks, you may exile a creature card from your graveyard. If you do, each opponent loses X life and you gain X life, where X is the number of creature cards exiled with this creature.
{4}: This creature phases out.

## Salvager of Secrets
{3}{U}{U} — Creature — Merfolk Wizard — 2/2 — common
When this creature enters, return target instant or sorcery card from your graveyard to your hand.

## Icefeather Aven
{G}{U} — Creature — Bird Shaman — 2/2 — uncommon
Flying
Morph {1}{G}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, you may return another target creature to its owner's hand.

## Riptide Chimera
{2}{U} — Enchantment Creature — Chimera — 3/4 — uncommon
Flying
At the beginning of your upkeep, return an enchantment you control to its owner's hand.

## Trail of Evidence
{2}{U} — Enchantment — uncommon
Whenever you cast an instant or sorcery spell, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Rediscover the Way
{U}{R}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.
III — Whenever you cast a noncreature spell this turn, target creature you control gains double strike until end of turn.

## Gandalf, White Rider
{3}{W} — Legendary Creature — Avatar Wizard — 3/3 — rare
Vigilance
Whenever you cast a spell, creatures you control get +1/+0 until end of turn. Scry 1.
When Gandalf dies, you may put it into its owner's library fifth from the top.

## Ashnod the Uncaring
{2}{U}{B}{R} — Legendary Creature — Human Artificer — 1/4 — mythic
Deathtouch
Whenever you activate an ability of an artifact or creature that isn't a mana ability, if one or more permanents were sacrificed to activate it, you may copy that ability. You may choose new targets for the copy. (Sacrificing an artifact for mana to activate an ability doesn't count.)

## Emil, Vastlands Roamer
{2}{G} — Legendary Creature — Elf Druid — 3/3 — uncommon
Creatures you control with +1/+1 counters on them have trample.
{4}{G}, {T}: Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it, where X is the number of differently named lands you control.

## Ray Fillet, Wave Warrior
{2}{U} — Legendary Creature — Fish Mutant — 0/2 — rare
Flying
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
Whenever a creature you control with a counter on it deals combat damage to a player, draw a card.

## Hazardous Conditions
{2}{B}{G} — Sorcery — uncommon
Creatures with no counters on them get -2/-2 until end of turn.

## Northampton Farm
(no cost) — Land — rare
{T}: Add {C}.
{1}, {T}: Exile target creature you own.
{2}, {T}, Sacrifice this land: Return a creature card exiled with this land to the battlefield under your control. Return each other card exiled with this land to its owner's hand.

## Stone Drake
{3}{U}{B} — Creature — Drake — 4/4 — rare
Flying
When Stone Drake enters the battlefield, choose one —
• Distract — Tap target land. Draw a card.
• Enthrall — Target player discards a card for each spell you've cast this turn.

## Grisly Sigil
{B} — Sorcery — uncommon
Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell and you may choose a new target for the copy.)
Choose target creature or planeswalker. If it was dealt noncombat damage this turn, Grisly Sigil deals 3 damage to it and you gain 3 life. Otherwise, Grisly Sigil deals 1 damage to it and you gain 1 life.

## Young Pyromancer
{1}{R} — Creature — Human Shaman — 2/1 — uncommon
Whenever you cast an instant or sorcery spell, create a 1/1 red Elemental creature token.

## Against All Odds
{3}{W} — Sorcery — uncommon
Choose one or both —
• Exile target artifact or creature you control, then return it to the battlefield under its owner's control.
• Return target artifact or creature card with mana value 3 or less from your graveyard to the battlefield.

## Winding Constrictor
{B}{G} — Creature — Snake — 2/3 — uncommon
If one or more counters would be put on an artifact or creature you control, that many plus one of each of those kinds of counters are put on that permanent instead.
If you would get one or more counters, you get that many plus one of each of those kinds of counters instead.

## Reckless Abandon
{R} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature.
Reckless Abandon deals 4 damage to any target.

## Meathook Massacre II
{X}{X}{B}{B}{B}{B} — Legendary Enchantment — mythic
When Meathook Massacre II enters, each player sacrifices X creatures of their choice.
Whenever a creature you control dies, you may pay 3 life. If you do, return that card under your control with a finality counter on it.
Whenever a creature an opponent controls dies, they may pay 3 life. If they don't, return that card under your control with a finality counter on it.

## High Perfect Morcant
{2}{B}{G} — Legendary Creature — Elf Noble — 4/4 — rare
Whenever High Perfect Morcant or another Elf you control enters, each opponent blights 1. (They each put a -1/-1 counter on a creature they control.)
Tap three untapped Elves you control: Proliferate. Activate only as a sorcery. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Mauhúr, Uruk-hai Captain
{B}{R} — Legendary Creature — Orc Soldier — 2/2 — uncommon
Menace
If one or more +1/+1 counters would be put on an Army, Goblin, or Orc you control, that many plus one +1/+1 counters are put on it instead.

## Crimson Operative
{3}{R} — Artifact Creature — Human Villain — 3/2 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, exile the top card of your library. Until the end of your next turn, you may play that card.

## Muster the Departed
{2}{W} — Enchantment — uncommon
When this enchantment enters, create a 1/1 white Spirit creature token with flying.
Morbid — At the beginning of your end step, if a creature died this turn, populate. (Create a token that's a copy of a creature token you control.)

## Ethereal Forager
{4}{U}{U} — Creature — Elemental Whale — 3/3 — rare
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Flying
Whenever this creature attacks, you may return an instant or sorcery card exiled with this creature to its owner's hand.

## Supernatural Stamina
{B} — Instant — common
Until end of turn, target creature gets +2/+0 and gains "When this creature dies, return it to the battlefield tapped under its owner's control."

## Seismic Tutelage
{3}{G} — Enchantment — Aura — rare
Enchant creature
When this Aura enters, put a +1/+1 counter on enchanted creature.
Whenever enchanted creature attacks, double the number of +1/+1 counters on it.

## Dina, Soul Steeper
{B}{G} — Legendary Creature — Dryad Druid — 1/3 — uncommon
Whenever you gain life, each opponent loses 1 life.
{1}, Sacrifice another creature: Dina gets +X/+0 until end of turn, where X is the sacrificed creature's power.

## Tome Shredder
{2}{R} — Creature — Wolf — 2/2 — common
Haste
{T}, Exile an instant or sorcery card from your graveyard: Put a +1/+1 counter on this creature.

## Invasion of Vryn // Overloaded Mage-Ring
{3}{U} — Battle — Siege // Artifact — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, draw three cards, then discard a card. // {1}, {T}, Sacrifice this artifact: Copy target spell you control. You may choose new targets for the copy. (A copy of a permanent spell becomes a token.)

## Anthropological Mission
{2}{U} — Enchantment — uncommon
Whenever you cast a noncreature spell, put a quest counter on this enchantment. Draw a card. Then discard a card unless this enchantment has three or more quest counters on it.

## Silver Sable, Mercenary Leader
{2}{W} — Legendary Creature — Human Mercenary Hero — 2/3 — uncommon
When Silver Sable enters, put a +1/+1 counter on another target creature.
Whenever Silver Sable attacks, target modified creature you control gains lifelink until end of turn. (Equipment, Auras you control, and counters are modifications.)

## Herigast, Erupting Nullkite
{9} — Legendary Creature — Eldrazi Dragon — 6/6 — mythic
Emerge {6}{R}{R} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When you cast this spell, you may exile your hand. If you do, draw three cards.
Flying
Each creature spell you cast has emerge. The emerge cost is equal to its mana cost.

## Morkrut Banshee
{3}{B}{B} — Creature — Spirit — 4/4 — uncommon
Morbid — When this creature enters, if a creature died this turn, target creature gets -4/-4 until end of turn.

## Minion Reflector
{5} — Artifact — rare
Whenever a nontoken creature you control enters, you may pay {2}. If you do, create a token that's a copy of that creature, except it has haste and "At the beginning of the end step, sacrifice this permanent."

## Possessed Nomad
{2}{W}{W} — Creature — Human Nomad Horror — 3/3 — rare
Vigilance
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1, is black, and has "{2}{B}, {T}: Destroy target white creature."

## Pyre Hound
{3}{R} — Creature — Elemental Dog — 2/3 — common
Trample
Whenever you cast an instant or sorcery spell, put a +1/+1 counter on this creature.

## Orzhov Charm
{W}{B} — Instant — uncommon
Choose one —
• Return target creature you control and all Auras you control attached to it to their owner's hand.
• Destroy target creature and you lose life equal to its toughness.
• Return target creature card with mana value 1 or less from your graveyard to the battlefield.

## Lumbering Battlement
{4}{W} — Creature — Beast — 4/5 — rare
Vigilance
When this creature enters, exile any number of other nontoken creatures you control until it leaves the battlefield.
This creature gets +2/+2 for each card exiled with it.

## Renegade Rallier
{1}{G}{W} — Creature — Human Warrior — 3/2 — uncommon
Revolt — When this creature enters, if a permanent left the battlefield under your control this turn, return target permanent card with mana value 2 or less from your graveyard to the battlefield.

## Danitha, Spear of Agony
{2}{B} — Legendary Creature — Human Knight — 2/2 — uncommon
First strike
Whenever you cast a spell that targets an opponent or a creature an opponent controls, put a +1/+1 counter on Danitha.

## Gilraen, Dúnedain Protector
{2}{W} — Legendary Creature — Human Noble — 2/3 — rare
{2}, {T}: Exile another target creature you control. You may return that card to the battlefield under its owner's control. If you don't, at the beginning of the next end step, return that card to the battlefield under its owner's control with a vigilance counter and a lifelink counter on it.

## Infernal Captor
{3}{R} — Creature — Devil Rogue — 3/3 — common
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, gain control of target artifact or creature until end of turn. Untap that permanent. It gains haste until end of turn.

## Silverquill, the Disputant
{2}{W}{B} — Legendary Creature — Elder Dragon — 4/4 — mythic
Flying, vigilance
Each instant and sorcery spell you cast has casualty 1. (As you cast that spell, you may sacrifice a creature with power 1 or greater. When you do, copy the spell and you may choose new targets for the copy.)

## Lash of the Balrog
{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature or pay {4}.
Destroy target creature.

## Returned Pastcaller
{3}{R}{R/W}{W} — Creature — Spirit Cleric — 4/2 — uncommon
Flying
When this creature enters, return target Spirit, instant, or sorcery card from your graveyard to your hand.

## Waxen Shapethief
{3}{U} — Creature — Shapeshifter — 0/0 — rare
Flash
You may have this creature enter as a copy of an artifact or creature you control.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Plaguecrafter
{2}{B} — Creature — Human Shaman — 3/2 — uncommon
When this creature enters, each player sacrifices a creature or planeswalker of their choice. Each player who can't discards a card.

## Deadly Precision
{B} — Sorcery — common
As an additional cost to cast this spell, pay {4} or sacrifice an artifact or creature.
Destroy target creature.

## Grave Pact
{1}{B}{B}{B} — Enchantment — mythic
Whenever a creature you control dies, each other player sacrifices a creature of their choice.

## Getaway Glamer
{W} — Instant — uncommon
Spree (Choose one or more additional costs.)
+ {1} — Exile target nontoken creature. Return it to the battlefield under its owner's control at the beginning of the next end step.
+ {2} — Destroy target creature if no other creature has greater power.

## Shattergang Brothers
{1}{B}{R}{G} — Legendary Creature — Goblin Artificer — 3/3 — rare
{2}{B}, Sacrifice a creature: Each other player sacrifices a creature.
{2}{R}, Sacrifice an artifact: Each other player sacrifices an artifact.
{2}{G}, Sacrifice an enchantment: Each other player sacrifices an enchantment.

## Bushmeat Poacher
{3}{B} — Creature — Human Soldier — 2/4 — common
{1}, {T}, Sacrifice another creature: You gain life equal to the sacrificed creature's toughness. Draw a card.

## Weaver of Lightning
{2}{R} — Creature — Human Shaman — 1/4 — uncommon
Reach (This creature can block creatures with flying.)
Whenever you cast an instant or sorcery spell, this creature deals 1 damage to target creature an opponent controls.

## Tormented Thoughts
{2}{B} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Target player discards a number of cards equal to the sacrificed creature's power.

## Crystal Shard
{3} — Artifact — uncommon
{3}, {T} or {U}, {T}: Return target creature to its owner's hand unless its controller pays {1}.

## Haruspex
{3}{G} — Creature — Tyranid — 2/2 — rare
Rapacious Hunger — Whenever another creature dies, put a +1/+1 counter on this creature.
Devouring Monster — {T}, Remove X +1/+1 counters from this creature: Add X mana of any one color.

## Oriq Loremage
{2}{B}{B} — Creature — Human Warlock — 3/3 — rare
{T}: Search your library for a card, put it into your graveyard, then shuffle. If it's an instant or sorcery card, put a +1/+1 counter on this creature.

## Tomb Tyrant
{3}{B} — Creature — Zombie Noble — 3/3 — rare
Other Zombies you control get +1/+1.
{2}{B}, {T}, Sacrifice a creature: Return a Zombie creature card at random from your graveyard to the battlefield. Activate only during your turn and only if there are at least three Zombie creature cards in your graveyard.

## Irenicus's Vile Duplication
{3}{U} — Sorcery — uncommon
Create a token that's a copy of target creature you control, except the token has flying and it isn't legendary.

## Pitiless Plunderer
{3}{B} — Creature — Human Pirate — 1/4 — uncommon
Whenever another creature you control dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Otterball Antics
{1}{U} — Sorcery — uncommon
Create a 1/1 blue and red Otter creature token with prowess. If this spell was cast from anywhere other than your hand, put a +1/+1 counter on that creature. (Whenever you cast a noncreature spell, a creature with prowess gets +1/+1 until end of turn.)
Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Ashnod's Intervention
{B} — Instant — common
Until end of turn, target creature gets +2/+0 and gains "When this creature dies or is put into exile from the battlefield, return it to its owner's hand."

## Unyielding Gatekeeper
{1}{W} — Creature — Elephant Cleric — 3/2 — rare
Disguise {1}{W} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
When this creature is turned face up, exile another target nonland permanent. If you controlled it, return it to the battlefield tapped. Otherwise, its controller creates a 2/2 white and blue Detective creature token.

## Krav, the Unredeemed
{4}{B} — Legendary Creature — Demon — 3/3 — rare
Partner with Regna, the Redeemer (When this creature enters, target player may put Regna into their hand from their library, then shuffle.)
{B}, Sacrifice X creatures: Target player draws X cards and gains X life. Put X +1/+1 counters on Krav.

## Kytheon's Tactics
{1}{W}{W} — Sorcery — common
Creatures you control get +2/+1 until end of turn.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, those creatures also gain vigilance until end of turn. (Attacking doesn't cause them to tap.)

## Cytoplast Root-Kin
{2}{G}{G} — Creature — Elemental Mutant — 0/0 — uncommon
Graft 4 (This creature enters with four +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
When this creature enters, put a +1/+1 counter on each other creature you control with a +1/+1 counter on it.
{2}: Move a +1/+1 counter from target creature you control onto this creature.

## Archmage's Newt
{1}{U} — Creature — Salamander Mount — 2/2 — rare
Whenever this creature deals combat damage to a player, target instant or sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost. That card gains flashback {0} until end of turn instead if this creature is saddled. (You may cast that card from your graveyard for its flashback cost. Then exile it.)
Saddle 3

## Tazeem Roilmage
{1}{U} — Creature — Merfolk Wizard — 2/1 — common
Kicker {4} (You may pay an additional {4} as you cast this spell.)
When this creature enters, if it was kicked, return target instant or sorcery card from your graveyard to your hand.

## Tolarian Terror
{6}{U} — Creature — Serpent — 5/5 — common
This spell costs {1} less to cast for each instant and sorcery card in your graveyard.
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)

## Reject Imperfection
{1}{U}{U} — Instant — uncommon
Counter target spell. If that spell's mana value was 3 or less, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Sawtooth Loon
{2}{W}{U} — Creature — Bird — 2/2 — uncommon
Flying
When this creature enters, return a white or blue creature you control to its owner's hand.
When this creature enters, draw two cards, then put two cards from your hand on the bottom of your library.

## Geothermal Kami
{3}{G} — Creature — Spirit — 4/3 — common
When this creature enters, you may return an enchantment you control to its owner's hand. If you do, you gain 3 life.

## Roaring Primadox
{3}{G} — Creature — Beast — 4/4 — uncommon
At the beginning of your upkeep, return a creature you control to its owner's hand.

## Accursed Centaur
{B} — Creature — Zombie Centaur — 2/2 — common
When this creature enters, sacrifice a creature.

## Station Monitor
{W}{U} — Creature — Lizard Artificer — 2/2 — uncommon
Whenever you cast your second spell each turn, create a 1/1 colorless Drone artifact creature token with flying and "This token can block only creatures with flying."

## Mnemonic Deluge
{6}{U}{U}{U} — Sorcery — mythic
Exile target instant or sorcery card from a graveyard. Copy that card three times. You may cast the copies without paying their mana costs. Exile Mnemonic Deluge.

## Yannik, Scavenging Sentinel
{2}{G}{W} — Legendary Creature — Hyena Beast — 3/3 — mythic
Partner with Nikara, Lair Scavenger
Vigilance
When Yannik enters, exile another creature you control until Yannik leaves the battlefield. When you do, distribute X +1/+1 counters among any number of target creatures, where X is the exiled creature's power.

## Elda, Conjurer of Spectacle
{2}{G}{W} — Legendary Creature — Human Wizard — 2/2 — rare
The first nonlegendary creature spell you cast each turn has demonstrate. (When you cast that spell, you may copy it. If you do, choose an opponent to also copy it. Each copy becomes a token.)

## Littjara Mirrorlake
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {U}.
{2}{G}{G}{U}, {T}, Sacrifice this land: Create a token that's a copy of target creature you control, except it enters with an additional +1/+1 counter on it. Activate only as a sorcery.

## Vicious Offering
{1}{B} — Instant — common
Kicker—Sacrifice a creature. (You may sacrifice a creature in addition to any other costs as you cast this spell.)
Target creature gets -2/-2 until end of turn. If this spell was kicked, that creature gets -5/-5 until end of turn instead.

## Drix Fatemaker
{3}{G} — Creature — Drix Wizard — 3/2 — common
When this creature enters, put a +1/+1 counter on target creature.
Each creature you control with a +1/+1 counter on it has trample.
Warp {1}{G} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Sothera, the Supervoid
{2}{B}{B} — Legendary Enchantment — mythic
Whenever a creature you control dies, each opponent chooses a creature they control and exiles it.
At the beginning of your end step, if a player controls no creatures, sacrifice Sothera, then put a creature card exiled with it onto the battlefield under your control with two additional +1/+1 counters on it.

## Butcher of the Horde
{1}{R}{W}{B} — Creature — Demon — 5/4 — rare
Flying
Sacrifice another creature: This creature gains your choice of vigilance, lifelink, or haste until end of turn.

## Demonlord of Ashmouth
{2}{B}{B} — Creature — Demon — 5/4 — rare
Flying
When this creature enters, exile it unless you sacrifice another creature.
Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

## Chekov and McCoy
{3}{G}{U} — Legendary Creature — Human Pilot Doctor — 3/3 — rare
Whenever you put one or more +1/+1 counters on Chekov and McCoy, you may draw that many cards. Do this only once each turn.

## Vampire Gourmand
{1}{B} — Creature — Vampire — 2/2 — uncommon
Whenever this creature attacks, you may sacrifice another creature. If you do, draw a card and this creature can't be blocked this turn.

## Brazen Cannonade
{3}{R} — Enchantment — rare
Whenever an attacking creature you control dies, this enchantment deals 2 damage to each opponent.
Raid — At the beginning of each of your postcombat main phases, if you attacked this turn, exile the top card of your library. Until end of combat on your next turn, you may play that card.

## Kheru Dreadmaw
{4}{B} — Creature — Zombie Crocodile — 4/4 — common
Defender
{1}{G}, Sacrifice another creature: You gain life equal to the sacrificed creature's toughness.

## Stormfront Riders
{4}{W} — Creature — Human Soldier — 4/3 — uncommon
Flying
When this creature enters, return two creatures you control to their owner's hand.
Whenever this creature or another creature is returned to your hand from the battlefield, create a 1/1 white Soldier creature token.

## God-Eternal Kefnet
{2}{U}{U} — Legendary Creature — Zombie God — 4/5 — mythic
Flying
You may reveal the first card you draw each turn as you draw it. Whenever you reveal an instant or sorcery card this way, copy that card and you may cast the copy. That copy costs {2} less to cast.
When God-Eternal Kefnet dies or is put into exile from the battlefield, you may put it into its owner's library third from the top.

## Gallia, the Merrymaker
{1}{R} — Legendary Creature — Satyr — 2/1 — uncommon
Haste
Each other creature you control with a +1/+1 counter on it has haste.
{1}{R}, {T}: Put a +1/+1 counter on target creature that entered this turn.

## Baral and Kari Zev
{1}{U}{R} — Legendary Creature — Human — 2/4 — rare
First strike, menace
Whenever you cast your first instant or sorcery spell each turn, you may cast a spell with lesser mana value that shares a card type with it from your hand without paying its mana cost. If you don't, create First Mate Ragavan, a legendary 2/1 red Monkey Pirate creature token. It gains haste until end of turn.

## Sage of the Inward Eye
{2}{U}{R}{W} — Creature — Djinn Wizard — 3/4 — rare
Flying
Whenever you cast a noncreature spell, creatures you control gain lifelink until end of turn.

## Midnight Reaper
{2}{B} — Creature — Zombie Knight — 3/2 — rare
Whenever a nontoken creature you control dies, this creature deals 1 damage to you and you draw a card.

## Transpose
{2}{B} — Instant — rare
Draw a card, then discard a card. You lose 1 life. If this spell was cast from your hand, create a 0/1 black Wizard creature token with "Whenever you cast a noncreature spell, this token deals 1 damage to each opponent."
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Pyre-Sledge Arsonist
{2}{R} — Creature — Lizard Shaman — 2/2 — uncommon
{1}, {T}: This creature deals X damage to any target, where X is the number of permanents you've sacrificed this turn.

## Kalamax, the Stormsire
{1}{G}{U}{R} — Legendary Creature — Elemental Dinosaur — 4/4 — mythic
Whenever you cast your first instant spell each turn, if Kalamax is tapped, copy that spell. You may choose new targets for the copy.
Whenever you copy an instant spell, put a +1/+1 counter on Kalamax.

## Blitzball Stadium
{X}{U} — Artifact — rare
When this artifact enters, support X. (Put a +1/+1 counter on each of up to X target creatures.)
Go for the Goal! — {3}, {T}: Until end of turn, target creature gains "Whenever this creature deals combat damage to a player, draw a card for each kind of counter on it" and it can't be blocked this turn.

## Vraska, the Silencer
{1}{B}{G} — Legendary Creature — Gorgon Assassin — 3/3 — mythic
Deathtouch
Whenever a nontoken creature an opponent controls dies, you may pay {1}. If you do, return that card to the battlefield tapped under your control. It's a Treasure artifact with "{T}, Sacrifice this artifact: Add one mana of any color," and it loses all other card types.

## Chrome Host Seedshark
{2}{U} — Creature — Phyrexian Shark — 2/4 — rare
Flying
Whenever you cast a noncreature spell, incubate X, where X is that spell's mana value. (Create an Incubator token with X +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

## Ashling, Flame Dancer
{2}{R}{R} — Legendary Creature — Elemental Shaman — 4/4 — mythic
You don't lose unspent red mana as steps and phases end.
Magecraft — Whenever you cast or copy an instant or sorcery spell, discard a card, then draw a card. If this is the second time this ability has resolved this turn, Ashling deals 2 damage to each opponent and each creature they control. If it's the third time, add {R}{R}{R}{R}.

## Reg Barclay, Fidgety Fantasist
{2}{U}{R} — Legendary Creature — Human Artificer — 1/5 — rare
Seek out — Whenever you draw your second card each turn, create a token that's a copy of another target creature you control, except it isn't legendary, it's an Illusion artifact in addition to its other types, and it has haste. Exile that token at the beginning of the next end step.

## Crowned Ceratok
{3}{G} — Creature — Rhino — 4/3 — common
Trample
Each creature you control with a +1/+1 counter on it has trample.

## Ruthless Lawbringer
{1}{W}{B} — Creature — Vampire Assassin — 3/2 — uncommon
When this creature enters, you may sacrifice another creature. When you do, destroy target nonland permanent.

## Rod of Absorption
{2}{U} — Artifact — rare
Whenever a player casts an instant or sorcery spell, exile it instead of putting it into a graveyard as it resolves.
{X}, {T}, Sacrifice this artifact: You may cast any number of spells from among cards exiled with this artifact with total mana value X or less without paying their mana costs.

## Roaming Throne
{4} — Artifact Creature — Golem — 4/4 — rare
Ward {2}
As this creature enters, choose a creature type.
This creature is the chosen type in addition to its other types.
If a triggered ability of another creature you control of the chosen type triggers, it triggers an additional time.

## Storm-Kiln Artist
{3}{R} — Creature — Dwarf Shaman — 2/2 — uncommon
This creature gets +1/+0 for each artifact you control.
Magecraft — Whenever you cast or copy an instant or sorcery spell, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Stormwing Entity
{3}{U}{U} — Creature — Elemental — 3/3 — rare
This spell costs {2}{U} less to cast if you've cast an instant or sorcery spell this turn.
Flying
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, scry 2.

## Corpsejack Menace
{2}{B}{G} — Creature — Fungus — 4/4 — rare
If one or more +1/+1 counters would be put on a creature you control, twice that many +1/+1 counters are put on it instead.

## Whisper, Blood Liturgist
{3}{B} — Legendary Creature — Human Cleric — 2/2 — uncommon
{T}, Sacrifice two creatures: Return target creature card from your graveyard to the battlefield.

## Simic Manipulator
{1}{U}{U} — Creature — Mutant Wizard — 0/1 — rare
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
{T}, Remove one or more +1/+1 counters from this creature: Gain control of target creature with power less than or equal to the number of +1/+1 counters removed this way.

## Slaughter Specialist
{1}{B} — Creature — Vampire Warrior — 3/3 — rare
When this creature enters, each opponent creates a 1/1 white Human creature token.
Whenever a creature an opponent controls dies, put a +1/+1 counter on this creature.

## Thermo-Alchemist
{1}{R} — Creature — Human Shaman — 0/3 — uncommon
Defender
{T}: This creature deals 1 damage to each opponent.
Whenever you cast an instant or sorcery spell, untap this creature.

## Snowslope Hunter
{2}{R} — Creature — Goblin Ranger — 2/3 — uncommon
Sacrifice another creature or artifact: Exile the top card of your library. You may play it until the end of your next turn. Activate only during your turn and only once each turn.

## Cori-Steel Cutter
{1}{R} — Artifact — Equipment — rare
Equipped creature gets +1/+1 and has trample and haste.
Flurry — Whenever you cast your second spell each turn, create a 1/1 white Monk creature token with prowess. You may attach this Equipment to it. (Whenever you cast a noncreature spell, the token gets +1/+1 until end of turn.)
Equip {1}{R}

## Reveillark
{4}{W} — Creature — Elemental — 4/3 — rare
Flying
When this creature leaves the battlefield, return up to two target creature cards with power 2 or less from your graveyard to the battlefield.
Evoke {5}{W} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Salvage
{G} — Sorcery — common
Put target card from your graveyard on top of your library.

## Rat King, Pale Piper
{3}{B} — Legendary Creature — Rat Avatar — 3/3 — rare
Menace
Whenever Rat King or another nontoken creature you control leaves the battlefield, create a 1/1 black Rat creature token.
{2}, Sacrifice a token: Draw a card.

## Abzan Falconer
{2}{W} — Creature — Human Soldier — 2/3 — uncommon
Outlast {W} ({W}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
Each creature you control with a +1/+1 counter on it has flying.

## Nikara, Lair Scavenger
{2}{B} — Legendary Creature — Human Cleric — 2/2 — mythic
Partner with Yannik, Scavenging Sentinel (When this creature enters, target player may put Yannik into their hand from their library, then shuffle.)
Menace
Whenever another creature you control leaves the battlefield, if it had one or more counters on it, you draw a card and you lose 1 life.

## Village Rites
{B} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Draw two cards.

## Hoverguard Sweepers
{6}{U}{U} — Creature — Drone — 5/6 — rare
Flying
When this creature enters, you may return up to two target creatures to their owners' hands.

## Final Flare
{2}{R} — Instant — common
As an additional cost to cast this spell, sacrifice a creature or enchantment.
Final Flare deals 5 damage to target creature.

## Battlefield Scrounger
{3}{G}{G} — Creature — Centaur — 3/3 — common
Threshold — Put three cards from your graveyard on the bottom of your library: This creature gets +3/+3 until end of turn. Activate only once each turn and only if there are seven or more cards in your graveyard.
