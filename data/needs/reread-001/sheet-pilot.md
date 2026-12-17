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

## Immoral Bargain
{1}{B}{G} — Sorcery — rare
As an additional cost to cast this spell, sacrifice X creatures.
Destroy X target nonland permanents.

## Arcane Melee
{4}{U} — Enchantment — rare
Instant and sorcery spells cost {2} less to cast.

## Tyrant Guard
{X}{2}{G} — Creature — Tyranid — 3/3 — rare
Ravenous (This creature enters with X +1/+1 counters on it. If X is 5 or more, draw a card when it enters.)
Shieldwall — Sacrifice this creature: Creatures you control with counters on them gain hexproof and indestructible until end of turn.

## Blightbelly Rat
{1}{B} — Creature — Phyrexian Rat — 2/2 — common
Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Fluxcharger
{2}{U}{R} — Creature — Weird — 1/5 — uncommon
Flying
Whenever you cast an instant or sorcery spell, you may switch this creature's power and toughness until end of turn.

## Clamavus
{4}{G} — Creature — Human Tyranid Artificer — 3/3 — rare
Proclamator Hailer — Each creature you control gets +1/+1 for each +1/+1 counter on it.

## Arbiter of Woe
{4}{B}{B} — Creature — Demon — 5/4 — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Flying
When this creature enters, each opponent discards a card and loses 2 life. You draw a card and gain 2 life.

## Nightmares and Daydreams
{2}{U} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I, II, III — Until your next turn, whenever you cast an instant or sorcery spell, target player mills cards equal to that spell's mana value.
IV — Draw a card. If a graveyard has twenty or more cards in it, draw three cards instead.

## Gurmag Drowner
{3}{U} — Creature — Snake Wizard — 2/4 — common
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard.

## Aid from the Cowl
{3}{G}{G} — Enchantment — rare
Revolt — At the beginning of your end step, if a permanent left the battlefield under your control this turn, reveal the top card of your library. If it's a permanent card, you may put it onto the battlefield. Otherwise, you may put it on the bottom of your library.

## Fiery Conclusion
{1}{R} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Fiery Conclusion deals 5 damage to target creature.

## Torgaar, Famine Incarnate
{6}{B}{B} — Legendary Creature — Avatar — 7/6 — rare
As an additional cost to cast this spell, you may sacrifice any number of creatures. This spell costs {2} less to cast for each creature sacrificed this way.
When Torgaar enters, up to one target player's life total becomes half their starting life total, rounded down.

## Turntimber Sower
{2}{G} — Creature — Elf Druid — 3/3 — rare
Whenever one or more land cards are put into your graveyard from anywhere, create a 0/1 green Plant creature token.
{G}, Sacrifice three creatures: Return target land card from your graveyard to your hand.

## High Sentinels of Arashin
{3}{W} — Creature — Bird Soldier — 3/4 — rare
Flying
This creature gets +1/+1 for each other creature you control with a +1/+1 counter on it.
{3}{W}: Put a +1/+1 counter on target creature.

## Abiding Grace
{2}{W} — Enchantment — uncommon
At the beginning of your end step, choose one —
• You gain 1 life.
• Return target creature card with mana value 1 from your graveyard to the battlefield.

## Smothering Abomination
{2}{B}{B} — Creature — Eldrazi — 4/3 — rare
Devoid (This card has no color.)
Flying
At the beginning of your upkeep, sacrifice a creature.
Whenever you sacrifice a creature, draw a card.

## Tarrian's Soulcleaver
{1} — Legendary Artifact — Equipment — rare
Equipped creature has vigilance.
Whenever another artifact or creature is put into a graveyard from the battlefield, put a +1/+1 counter on equipped creature.
Equip {2}

## Lampad of Death's Vigil
{1}{B} — Enchantment Creature — Nymph — 1/3 — common
{1}, Sacrifice a creature: Each opponent loses 1 life and you gain 1 life.

## Turtles in Time
{5}{U}{U} — Sorcery — mythic
Return all creatures to their owners' hands. Each player may shuffle their hand and graveyard into their library, then each player who does draws seven cards.
Exile Turtles in Time.

## Khan, Vengeful Heart
{2}{B}{B} — Legendary Creature — Human Warrior — 5/3 — mythic
When Khan enters, you may sacrifice another creature or artifact. If you do, draw two cards.
You may cast this card from exile.

## Metallurgic Summonings
{3}{U}{U} — Enchantment — mythic
Whenever you cast an instant or sorcery spell, create an X/X colorless Construct artifact creature token, where X is that spell's mana value.
{3}{U}{U}, Exile this enchantment: Return all instant and sorcery cards from your graveyard to your hand. Activate only if you control six or more artifacts.

## Core Prowler
{4} — Artifact Creature — Phyrexian Horror — 2/2 — uncommon
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Death's Oasis
{W}{B}{G} — Enchantment — rare
Whenever a nontoken creature you control dies, mill two cards. Then return a creature card with lesser mana value than the creature that died from your graveyard to your hand.
{1}, Sacrifice this enchantment: You gain life equal to the greatest mana value among creatures you control.

## Undead Sprinter
{B}{R} — Creature — Zombie — 2/2 — rare
Trample, haste
You may cast this card from your graveyard if a non-Zombie creature died this turn. If you do, this creature enters with a +1/+1 counter on it.

## Fire Servant
{3}{R}{R} — Creature — Elemental — 4/3 — uncommon
If a red instant or sorcery spell you control would deal damage, it deals double that damage instead.

## Thanos, Death's Consort
{2}{B}{B} — Legendary Creature — Eternal Villain — 3/3 — rare
Lifelink
Whenever another creature dies, put a +1/+1 counter on Thanos.

## Defiant Salvager
{2}{B} — Creature — Aetherborn Artificer — 2/2 — common
Sacrifice an artifact or creature: Put a +1/+1 counter on this creature. Activate only as a sorcery.

## Identity Thief
{2}{U}{U} — Creature — Shapeshifter — 0/3 — rare
Whenever this creature attacks, you may exile another target nontoken creature. If you do, this creature becomes a copy of that creature until end of turn. Return the exiled card to the battlefield under its owner's control at the beginning of the next end step.

## Nissa's Pilgrimage
{2}{G} — Sorcery — common
Search your library for up to two basic Forest cards, reveal those cards, and put one onto the battlefield tapped and the rest into your hand. Then shuffle.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, search your library for up to three basic Forest cards instead of two.

## Danny Pink
{3}{U} — Legendary Creature — Human Soldier Advisor — 4/3 — rare
Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
Creatures you control have "Whenever one or more counters are put on this creature for the first time each turn, draw a card."

## Mausoleum Harpy
{4}{B} — Creature — Harpy — 3/3 — uncommon
Flying
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
Whenever another creature you control dies, if you have the city's blessing, put a +1/+1 counter on this creature.

## Pyromancer's Swath
{2}{R} — Enchantment — rare
If an instant or sorcery source you control would deal damage to a permanent or player, it deals that much damage plus 2 to that permanent or player instead.
At the beginning of each end step, discard your hand.

## Compy Swarm
{1}{B}{G} — Creature — Dinosaur — 2/2 — rare
At the beginning of your end step, if a creature died this turn, create a tapped token that's a copy of this creature.

## The Eternal Wanderer
{4}{W}{W} — Legendary Planeswalker — rare
No more than one creature can attack The Eternal Wanderer each combat.
+1: Exile up to one target artifact or creature. Return that card to the battlefield under its owner's control at the beginning of that player's next end step.
0: Create a 2/2 white Samurai creature token with double strike.
−4: For each player, choose a creature that player controls. Each player sacrifices all creatures they control not chosen this way.

## Rewrite History
{2}{U} — Enchantment — Plan — uncommon
Whenever one or more creatures you control become tapped, draw a card, then discard a card and put a plan counter on this enchantment.
When the fourth plan counter is put on this enchantment, sacrifice it. When you do, return up to two target instant and/or sorcery cards from your graveyard to your hand.

## The Ooze
{2} — Legendary Artifact — rare
Whenever a creature you control with a +1/+1 counter on it leaves the battlefield, create a Mutagen token for each +1/+1 counter on it. (A Mutagen token is an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")
{T}: Exile target card from a graveyard. Create a Mutagen token.

## Seraph of New Capenna // Seraph of New Phyrexia
{2}{W} — Creature — Angel Soldier // Creature — Phyrexian Angel — 2/2 — uncommon
Flying
{4}{B/P}: Transform this creature. Activate only as a sorcery. ({B/P} can be paid with either {B} or 2 life.) // Flying
Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, this creature gets +2/+1 until end of turn.

## Reluctant Role Model
{1}{W} — Creature — Human Survivor — 2/2 — rare
Survival — At the beginning of your second main phase, if this creature is tapped, put a flying, lifelink, or +1/+1 counter on it.
Whenever this creature or another creature you control dies, if it had counters on it, put those counters on up to one target creature.

## Faerie Impostor
{U} — Creature — Faerie Rogue — 2/1 — uncommon
Flying
When this creature enters, sacrifice it unless you return another creature you control to its owner's hand.

## Daring Waverider
{4}{U}{U} — Creature — Otter Wizard — 4/4 — uncommon
When this creature enters, you may cast target instant or sorcery card with mana value 4 or less from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

## Volt Charge
{2}{R} — Instant — common
Volt Charge deals 3 damage to any target. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Shepherd of the Flock // Usher to Safety
{1}{W} // {W} — Creature — Human Peasant // Instant — Adventure — 3/1 — uncommon
// Return target permanent you control to its owner's hand. (Then exile this card. You may cast the creature later from exile.)

## Moira, Urborg Haunt
{2}{B} — Legendary Creature — Spirit Wizard — 3/2 — rare
Menace
Whenever Moira deals combat damage to a player, return to the battlefield target creature card in your graveyard that was put there from the battlefield this turn.

## Vela the Night-Clad
{4}{U}{B} — Legendary Creature — Human Wizard — 4/4 — mythic
Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
Other creatures you control have intimidate.
Whenever Vela or another creature you control leaves the battlefield, each opponent loses 1 life.

## Sanguinary Priest
{3}{B} — Creature — Astartes Cleric — 2/4 — uncommon
Lifelink
Blood Chalice — Whenever another creature you control dies, this creature deals 1 damage to any target.

## Chittering Skitterling
{2}{B} — Creature — Phyrexian Rat — 1/4 — uncommon
Corrupted — Sacrifice an artifact or creature: Draw a card. Activate only if an opponent has three or more poison counters and only once each turn.

## Biblioplex Assistant
{4} — Artifact Creature — Gargoyle — 2/1 — common
Flying
When this creature enters, put up to one target instant or sorcery card from your graveyard on top of your library.

## Zombie Ogre
{3}{B}{B} — Creature — Zombie Ogre — 3/5 — common
At the beginning of your end step, if a creature died this turn, venture into the dungeon. (Enter the first room or advance to the next room.)

## Skull Skaab
{U}{B} — Creature — Zombie — 2/2 — uncommon
Exploit (When this creature enters, you may sacrifice a creature.)
Whenever a creature you control exploits a nontoken creature, create a 2/2 black Zombie creature token.

## Ral, Storm Conduit
{2}{U}{R} — Legendary Planeswalker — Ral — rare
Whenever you cast or copy an instant or sorcery spell, Ral deals 1 damage to target opponent or planeswalker.
+2: Scry 1.
−2: When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.

## Resourceful Defense
{2}{W} — Enchantment — rare
Whenever a permanent you control leaves the battlefield, if it had counters on it, put those counters on target permanent you control.
{4}{W}: Move any number of counters from target permanent you control onto a second target permanent you control.

## Shipwreck Dowser
{3}{U}{U} — Creature — Merfolk Wizard — 3/3 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, return target instant or sorcery card from your graveyard to your hand.

## Corrupted Conviction
{B} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Draw two cards.

## Great Hall of the Biblioplex
(no cost) — Land — rare
{T}: Add {C}.
{T}, Pay 1 life: Add one mana of any color. Spend this mana only to cast an instant or sorcery spell.
{5}: If this land isn't a creature, it becomes a 2/4 Wizard creature with "Whenever you cast an instant or sorcery spell, this creature gets +1/+0 until end of turn." It's still a land.

## Brain in a Jar
{2} — Artifact — rare
{1}, {T}: Put a charge counter on this artifact, then you may cast an instant or sorcery spell with mana value equal to the number of charge counters on this artifact from your hand without paying its mana cost.
{3}, {T}, Remove X charge counters from this artifact: Scry X.

## Earth Kingdom General
{3}{G} — Creature — Human Soldier Ally — 2/2 — uncommon
When this creature enters, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)
Whenever you put one or more +1/+1 counters on a creature, you may gain that much life. Do this only once each turn.

## Kitsa, Otterball Elite
{1}{U} — Legendary Creature — Otter Wizard — 1/3 — mythic
Vigilance
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
{T}: Draw a card, then discard a card.
{2}, {T}: Copy target instant or sorcery spell you control. You may choose new targets for the copy. Activate only if Kitsa's power is 3 or greater.

## Hunger of the Howlpack
{G} — Instant — common
Put a +1/+1 counter on target creature.
Morbid — Put three +1/+1 counters on that creature instead if a creature died this turn.

## Turncoat Kunoichi
{2}{W} — Creature — Mutant Ninja Fox — 3/2 — rare
Sneak {2}{W}{B} (You may cast this spell for {2}{W}{B} if you also return an unblocked attacker you control to hand during the declare blockers step. It enters tapped and attacking.)
When this creature enters, choose target creature an opponent controls. Exile that creature until this creature leaves the battlefield. If this creature's sneak cost was paid, instead exile the chosen creature.

## Luxknight Breacher
{3}{W} — Creature — Human Knight — 2/2 — common
This creature enters with a +1/+1 counter on it for each other creature and/or artifact you control.

## Starfield Vocalist
{3}{U} — Creature — Human Bard — 3/4 — rare
If a permanent entering the battlefield causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.
Warp {1}{U} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Twinning Staff
{3} — Artifact — rare
If you would copy a spell one or more times, instead copy it that many times plus an additional time. You may choose new targets for the additional copy.
{7}, {T}: Copy target instant or sorcery spell you control. You may choose new targets for the copy.

## Master of Winds
{2}{U}{U} — Creature — Sphinx Wizard — 1/4 — rare
Flying
When this creature enters, draw two cards, then discard a card.
Whenever you cast an instant, sorcery, or Wizard spell, you may have this creature's base power and toughness become 4/1 or 1/4 until end of turn.

## Steel Leaf Paladin
{4}{G}{W} — Creature — Elf Knight — 4/4 — common
First strike
When this creature enters, return a green or white creature you control to its owner's hand.

## Glamdring, Foe-hammer // Gleam of Death
{2} // {3}{U} — Legendary Artifact — Equipment // Sorcery — Adventure — rare
Instant and sorcery spells you cast cost {X} less to cast, where X is equipped creature's power.
Equip {2} // Mill six cards, then put all instant and sorcery cards from among them into your hand. (Then exile this card. You may cast the artifact later from exile.)

## Omnispell Adept
{4}{U} — Creature — Human Wizard — 3/4 — rare
{2}{U}, {T}: You may cast an instant or sorcery spell from your hand without paying its mana cost.

## Legion Vanguard
{1}{B} — Creature — Vampire Soldier — 2/2 — common
{1}, Sacrifice another creature: This creature explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Namor the Sub-Mariner
{1}{U}{U} — Legendary Creature — Mutant Merfolk Villain — */4 — mythic
Flying
Namor's power is equal to the number of Merfolk you control.
Whenever you cast a noncreature spell with one or more blue mana symbols in its mana cost, create that many 1/1 blue Merfolk creature tokens.

## Jaya, Fiery Negotiator
{2}{R}{R} — Legendary Planeswalker — Jaya — mythic
+1: Create a 1/1 red Monk creature token with prowess.
−1: Exile the top two cards of your library. Choose one of them. You may play that card this turn.
−2: Choose target creature an opponent controls. Whenever you attack this turn, Jaya deals damage equal to the number of attacking creatures to that creature.
−8: You get an emblem with "Whenever you cast a red instant or sorcery spell, copy it twice. You may choose new targets for the copies."

## Battle of Hoover Dam
{3}{W} — Enchantment — rare
As this enchantment enters, choose NCR or Legion.
• NCR — At the beginning of your end step, return target creature card with mana value 3 or less from your graveyard to the battlefield with a finality counter on it.
• Legion — Whenever a creature you control dies, put two +1/+1 counters on target creature you control.

## Quandrix Apprentice
{G}{U} — Creature — Human Wizard — 2/2 — uncommon
Magecraft — Whenever you cast or copy an instant or sorcery spell, look at the top three cards of your library. You may reveal a land card from among them and put that card into your hand. Put the rest on the bottom of your library in any order.

## Tarrian's Journal // The Tomb of Aclazotz
{1}{B} — Legendary Artifact — Book // Legendary Land — Cave — rare
{T}, Sacrifice another artifact or creature: Draw a card. Activate only as a sorcery.
{2}, {T}, Discard your hand: Transform Tarrian's Journal. // (Transforms from Tarrian's Journal.)
{T}: Add {B}.
{T}: You may cast a creature spell from your graveyard this turn. If you do, it enters with a finality counter on it and is a Vampire in addition to its other types. (If a creature with a finality counter on it would die, exile it instead.)

## Eviscerator's Insight
{1}{B} — Instant — common
As an additional cost to cast this spell, sacrifice an artifact or creature.
Draw two cards.
Flashback {4}{B} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

## Papalymo Totolymo
{W}{B} — Legendary Creature — Dwarf Wizard — 1/2 — rare
Whenever you cast a noncreature spell, Papalymo Totolymo deals 1 damage to each opponent and you gain 1 life.
{4}, {T}, Sacrifice Papalymo Totolymo: Each opponent who lost life this turn sacrifices a creature with the greatest power among creatures they control.

## Boarding Action
{1}{R} — Sorcery — common
Create a 2/1 red Klingon Warrior creature token with haste.
Beam me up {2}{R} (You may cast this card from your graveyard for {2}{R} if you also return a creature you control to its owner's hand. Then exile this spell.)

## Bothersome Noisemaker
{1}{R} — Creature — Goblin Bard — 2/2 — uncommon
Whenever you cast a noncreature spell, amass Goblins 1. (Put a +1/+1 counter on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

## Adversary by Algorithm
{2}{G} — Sorcery — uncommon
Create a 3/3 colorless Illusion artifact creature token.
Beam me up {3}{G} (You may cast this card from your graveyard for {3}{G} if you also return a creature you control to its owner's hand. Then exile this spell.)

## Hibernation Sliver
{U}{B} — Creature — Sliver — 2/2 — uncommon
All Slivers have "Pay 2 life: Return this permanent to its owner's hand."

## Warren Soultrader
{2}{B} — Creature — Zombie Goblin Wizard — 3/3 — rare
Pay 1 life, Sacrifice another creature: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Aether Tradewinds
{2}{U} — Instant — common
Return target permanent you control and target permanent you don't control to their owners' hands.

## Powerstone Fracture
{1}{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice an artifact or creature.
Destroy target creature or planeswalker.

## Recurring Nightmare
{2}{B} — Enchantment — rare
Sacrifice a creature, Return this enchantment to its owner's hand: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.

## Apocalypse Demon
{4}{B}{B} — Creature — Demon — */* — rare
Flying
Apocalypse Demon's power and toughness are each equal to the number of cards in your graveyard.
At the beginning of your upkeep, tap this creature unless you sacrifice another creature.

## Kaza, Roil Chaser
{U}{R} — Legendary Creature — Human Wizard — 1/2 — rare
Flying, haste
{T}: The next instant or sorcery spell you cast this turn costs {X} less to cast, where X is the number of Wizards you control as this ability resolves.

## Necroduality
{3}{U} — Enchantment — mythic
Whenever a nontoken Zombie you control enters, create a token that's a copy of that creature.

## Mica, Reader of Ruins
{3}{R} — Legendary Creature — Human Artificer — 4/4 — uncommon
Ward—Pay 3 life. (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays 3 life.)
Whenever you cast an instant or sorcery spell, you may sacrifice an artifact. If you do, copy that spell and you may choose new targets for the copy.

## Deluge Virtuoso
{2}{U} — Creature — Human Wizard — 2/2 — common
When this creature enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Opus — Whenever you cast an instant or sorcery spell, this creature gets +1/+1 until end of turn. If five or more mana was spent to cast that spell, this creature gets +2/+2 until end of turn instead.

## Foster
{2}{G}{G} — Enchantment — rare
Whenever a creature you control dies, you may pay {1}. If you do, reveal cards from the top of your library until you reveal a creature card. Put that card into your hand and the rest into your graveyard.

## Phyrexian Warhorse
{3}{B} — Creature — Phyrexian Horse — 3/3 — common
Kicker {W} (You may pay an additional {W} as you cast this spell.)
When this creature enters, if it was kicked, create a 1/1 white Soldier creature token.
{1}, Sacrifice another creature: This creature gets +2/+1 until end of turn.

## Anhelo, the Painter
{U}{B}{R} — Legendary Creature — Vampire Assassin — 1/3 — mythic
Deathtouch
The first instant or sorcery spell you cast each turn has casualty 2. (As you cast that spell, you may sacrifice a creature with power 2 or greater. When you do, copy the spell and you may choose new targets for the copy.)

## She-Hulk, Attorney-at-Law
{2}{G/W} — Legendary Creature — Gamma Advisor Hero — 3/3 — uncommon
Vigilance
Power-up — {6}{G/W}: Put a +1/+1 counter on She-Hulk. Then double the number of +1/+1 counters on each creature you control. (Activate each power-up ability only once. Reduce the cost by her mana cost if she entered this turn.)

## It of the Horrid Swarm
{8} — Creature — Eldrazi Insect — 4/4 — common
Emerge {6}{G} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When you cast this spell, create two 1/1 green Insect creature tokens.

## Exotic Pets
{1}{W}{U} — Instant — uncommon
Create two 1/1 blue Fish creature tokens with "This token can't be blocked." Then for each kind of counter among creatures you control, put a counter of that kind on either of those tokens.

## Firemaw Kavu
{5}{R} — Creature — Kavu — 4/2 — uncommon
Echo {5}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature enters, it deals 2 damage to target creature.
When this creature leaves the battlefield, it deals 4 damage to target creature.

## Mesmerizing Dose
{1}{U}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
Enchanted creature doesn't untap during its controller's untap step.

## Adaptive Sporesinger
{2}{G} — Creature — Phyrexian Druid — 2/2 — common
Vigilance
When this creature enters, choose one —
• Target creature gets +2/+2 and gains vigilance until end of turn.
• Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Mutual Destruction
{B} — Sorcery — common
This spell has flash as long as you control a permanent with flash.
As an additional cost to cast this spell, sacrifice a creature.
Destroy target creature.

## Minotaur, Roxxon CEO
{4}{B}{B} — Legendary Creature — Minotaur Villain — 4/4 — rare
Whenever Minotaur, Roxxon CEO or another nontoken creature dies, you create a 2/1 black Villain creature token with menace. (It can't be blocked except by two or more creatures.)

## Ardent Elementalist
{3}{R} — Creature — Human Shaman — 2/1 — common
When this creature enters, return target instant or sorcery card from your graveyard to your hand.

## Deepmuck Desperado
{2}{U} — Creature — Homarid Mercenary — 2/4 — uncommon
Whenever you commit a crime, each opponent mills three cards. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## Sage of the Fang
{2}{G} — Creature — Human Druid — 2/2 — uncommon
When this creature enters, put a +1/+1 counter on target creature.
Renew — {3}{G}, Exile this card from your graveyard: Put a +1/+1 counter on target creature, then double the number of +1/+1 counters on that creature. Activate only as a sorcery.

## Fanatical Offering
{1}{B} — Instant — common
As an additional cost to cast this spell, sacrifice an artifact or creature.
Draw two cards and create a Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")

## Unburied Earthcarver
{1}{B} — Creature — Human Warrior — 2/2 — common
{2}, Sacrifice another creature: Put a +1/+1 counter on this creature.

## Shrapnel Slinger
{1}{R} — Artifact Creature — Phyrexian Beast — 2/2 — common
When this creature enters, you may sacrifice a creature. When you do, destroy target artifact an opponent controls.

## Korvold, Gleeful Glutton
{5}{B}{R}{G} — Legendary Creature — Dragon Noble — 4/4 — mythic
This spell costs {1} less to cast for each card type among permanents you've sacrificed this turn.
Flying, trample, haste
Whenever Korvold deals combat damage to a player, put X +1/+1 counters on Korvold and draw X cards, where X is the number of permanent types among cards in your graveyard.

## Grim Reaper's Scythe
{2}{B} — Legendary Artifact — rare
Whenever one or more creature cards leave your graveyard, create a 2/2 black Zombie creature token.
{3}{B}, {T}, Sacrifice two creatures: Return target creature card from your graveyard to the battlefield with a finality counter on it. Activate only as a sorcery. (If a creature with a finality counter on it would die, exile it instead.)

## Goblin Bombardment
{1}{R} — Enchantment — rare
Sacrifice a creature: This enchantment deals 1 damage to any target.

## Peer Through Depths
{1}{U} — Instant — Arcane — common
Look at the top five cards of your library. You may reveal an instant or sorcery card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

## Runechanter's Pike
{2} — Artifact — Equipment — rare
Equipped creature has first strike and gets +X/+0, where X is the number of instant and sorcery cards in your graveyard.
Equip {2}

## Boggart Shenanigans
{2}{R} — Kindred Enchantment — Goblin — uncommon
Whenever another Goblin you control is put into a graveyard from the battlefield, you may have this enchantment deal 1 damage to target player or planeswalker.

## Postmortem Lunge
{X}{B/P} — Sorcery — uncommon
({B/P} can be paid with either {B} or 2 life.)
Return target creature card with mana value X from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step.

## Dynavolt Tower
{3} — Artifact — rare
Whenever you cast an instant or sorcery spell, you get {E}{E} (two energy counters).
{T}, Pay {E}{E}{E}{E}{E}: This artifact deals 3 damage to any target.

## Airbending Lesson
{2}{W} — Instant — Lesson — common
Airbend target nonland permanent. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)
Draw a card.

## The Magic Mirror
{6}{U}{U}{U} — Legendary Artifact — mythic
This spell costs {1} less to cast for each instant and sorcery card in your graveyard.
You have no maximum hand size.
At the beginning of your upkeep, put a knowledge counter on The Magic Mirror, then draw a card for each knowledge counter on The Magic Mirror.

## Proud Pack-Rhino
{2}{W} — Creature — Rhino — 3/3 — uncommon
When this creature enters, choose one —
• Put a shield counter on target permanent. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)
• Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Slickshot Vault-Buster
{2}{U} — Creature — Human Rogue — 1/4 — common
Vigilance
This creature gets +2/+0 as long as you've committed a crime this turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## Improvised Club
{1}{R} — Instant — common
As an additional cost to cast this spell, sacrifice an artifact or creature.
Improvised Club deals 4 damage to any target.

## Monastery Messenger
{2/U}{2/R}{2/W} — Creature — Bird Scout — 2/3 — common
Flying, vigilance
When this creature enters, put up to one target noncreature, nonland card from your graveyard on top of your library.

## Mischievous Chimera
{U}{R} — Enchantment Creature — Chimera — 2/2 — uncommon
Flying
Whenever you cast your first spell during each opponent's turn, this creature deals 1 damage to each opponent. Scry 1.

## Forum Familiar
{W} — Creature — Cat — 1/1 — uncommon
Disguise {1}{W} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
When this creature is turned face up, return another target permanent you control to its owner's hand and put a +1/+1 counter on this creature.

## Sephiroth, Fabled SOLDIER // Sephiroth, One-Winged Angel
{2}{B} — Legendary Creature — Human Avatar Soldier // Legendary Creature — Angel Nightmare Avatar — 3/3 — mythic
Whenever Sephiroth enters or attacks, you may sacrifice another creature. If you do, draw a card.
Whenever another creature dies, target opponent loses 1 life and you gain 1 life. If this is the fourth time this ability has resolved this turn, transform Sephiroth. // Flying
Super Nova — As this creature transforms into Sephiroth, One-Winged Angel, you get an emblem with "Whenever a creature dies, target opponent loses 1 life and you gain 1 life."
Whenever Sephiroth attacks, you may sacrifice any number of other creatures. If you do, draw that many cards.

## Ghoulcaller Gisa
{3}{B}{B} — Legendary Creature — Human Wizard — 3/4 — rare
{B}, {T}, Sacrifice another creature: Create X 2/2 black Zombie creature tokens, where X is the sacrificed creature's power.

## Hamza, Guardian of Arashin
{4}{G}{W} — Legendary Creature — Elephant Warrior — 5/5 — uncommon
This spell costs {1} less to cast for each creature you control with a +1/+1 counter on it.
Creature spells you cast cost {1} less to cast for each creature you control with a +1/+1 counter on it.

## Unbounded Potential
{1}{W} — Instant — common
Choose one —
• Put a +1/+1 counter on each of up to two target creatures.
• Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
Entwine {3}{W} (Choose both if you pay the entwine cost.)

## Branching Evolution
{2}{G} — Enchantment — rare
If one or more +1/+1 counters would be put on a creature you control, twice that many +1/+1 counters are put on that creature instead.

## Wispweaver Angel
{4}{W}{W} — Creature — Angel — 4/4 — uncommon
Flying
When this creature enters, you may exile another target creature you control, then return that card to the battlefield under its owner's control.

## Fire Urchin
{1}{R} — Creature — Elemental — 1/3 — common
Trample
Whenever you cast an instant or sorcery spell, this creature gets +1/+0 until end of turn.

## Runescale Stormbrood // Chilling Screech
{3}{R} // {1}{U} — Creature — Dragon // Instant — Omen — 2/4 — uncommon
Flying
Whenever you cast a noncreature spell or a Dragon spell, this creature gets +2/+0 until end of turn. // Counter target spell with mana value 2 or less. (Then shuffle this card into its owner's library.)

## Jaxis, the Troublemaker
{3}{R} — Legendary Creature — Human Warrior — 2/3 — rare
{R}, {T}, Discard a card: Create a token that's a copy of another target creature you control. It gains haste and "When this token dies, draw a card." Sacrifice it at the beginning of the next end step. Activate only as a sorcery.
Blitz {1}{R} (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)

## Devoted Duelist
{1}{R} — Creature — Goblin Monk — 2/1 — common
Haste
Flurry — Whenever you cast your second spell each turn, this creature deals 1 damage to each opponent.

## Saheeli, Jewel of Avishkar
{2}{U}{R} — Legendary Creature — Human Artificer — 2/4 — uncommon
Thopters you control have haste.
Whenever you cast a noncreature spell, create a 1/1 colorless Thopter artifact creature token with flying.

## Feldon of the Third Path
{1}{R}{R} — Legendary Creature — Human Artificer — 2/3 — mythic
{2}{R}, {T}: Create a token that's a copy of target creature card in your graveyard, except it's an artifact in addition to its other types. It gains haste. Sacrifice it at the beginning of the next end step.

## Delver of Secrets // Insectile Aberration
{U} — Creature — Human Wizard // Creature — Human Insect — 1/1 — common
At the beginning of your upkeep, look at the top card of your library. You may reveal that card. If an instant or sorcery card is revealed this way, transform this creature. // Flying

## Temur Sabertooth
{2}{G}{G} — Creature — Cat — 4/3 — uncommon
{1}{G}: You may return another creature you control to its owner's hand. If you do, this creature gains indestructible until end of turn.

## Madame Web, Clairvoyant
{4}{U}{U} — Legendary Creature — Mutant Advisor — 4/4 — uncommon
You may look at the top card of your library any time.
You may cast Spider spells and noncreature spells from the top of your library.
Whenever you attack, you may mill a card. (You may put the top card of your library into your graveyard.)

## Riku of Two Reflections
{2}{G}{U}{R} — Legendary Creature — Human Wizard — 2/2 — mythic
Whenever you cast an instant or sorcery spell, you may pay {U}{R}. If you do, copy that spell. You may choose new targets for the copy.
Whenever another nontoken creature you control enters, you may pay {G}{U}. If you do, create a token that's a copy of that creature.

## Grazilaxx, Illithid Scholar
{1}{U}{U} — Legendary Creature — Horror — 3/2 — rare
Whenever a creature you control becomes blocked, you may return it to its owner's hand.
Whenever one or more creatures you control deal combat damage to a player, draw a card.

## Excavating Anurid
{4}{G} — Creature — Frog Beast — 4/4 — common
When this creature enters, you may sacrifice a land. If you do, draw a card.
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1 and has vigilance.

## Dual Casting
{1}{R} — Enchantment — Aura — rare
Enchant creature
Enchanted creature has "{R}, {T}: Copy target instant or sorcery spell you control. You may choose new targets for the copy."

## Hexavus
{6} — Artifact Creature — Construct — 0/0 — rare
Flying
This creature enters with six +1/+1 counters on it.
{1}, Remove a +1/+1 counter from this creature: Put a flying counter on another target creature.
{1}, Remove a counter from another creature you control: Put a +1/+1 counter on this creature.

## Neoform
{G}{U} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Search your library for a creature card with mana value equal to 1 plus the sacrificed creature's mana value, put that card onto the battlefield with an additional +1/+1 counter on it, then shuffle.

## Prehistoric Pet
{W} — Creature — Dinosaur Ninja — 1/2 — rare
This creature can't be blocked by creatures with greater power.
{1}{W}, {T}: Return another target creature you control to its owner's hand. Activate only during your turn.

## Caller of the Claw
{2}{G} — Creature — Elf — 2/2 — rare
Flash
When this creature enters, create a 2/2 green Bear creature token for each nontoken creature put into your graveyard from the battlefield this turn.

## Vashta Nerada
{2}{B} — Creature — Alien Horror — 1/1 — rare
Indestructible
Shadow (This creature can block or be blocked by only creatures with shadow.)
Morbid — At the beginning of each end step, if a creature died this turn, put a +1/+1 counter on this creature.

## Necrotic Fumes
{1}{B}{B} — Sorcery — Lesson — uncommon
As an additional cost to cast this spell, exile a creature you control.
Exile target creature or planeswalker.

## Scorpion, Seething Striker
{3}{B} — Legendary Creature — Scorpion Human Villain — 3/3 — uncommon
Deathtouch
At the beginning of your end step, if a creature died this turn, target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

## Boomerang Basics
{U} — Sorcery — Lesson — uncommon
Return target nonland permanent to its owner's hand. If you controlled that permanent, draw a card.

## Kuja, Genome Sorcerer // Trance Kuja, Fate Defied
{2}{B}{R} — Legendary Creature — Human Mutant Wizard // Legendary Creature — Avatar Wizard — 3/4 — rare
At the beginning of your end step, create a tapped 0/1 black Wizard creature token with "Whenever you cast a noncreature spell, this token deals 1 damage to each opponent." Then if you control four or more Wizards, transform Kuja. // Flare Star — If a Wizard you control would deal damage to a permanent or player, it deals double that damage instead.

## Cloaked Cadet
{4}{G} — Creature — Human Ranger — 2/4 — uncommon
Training (Whenever this creature attacks with another creature with greater power, put a +1/+1 counter on this creature.)
Whenever one or more +1/+1 counters are put on one or more Humans you control, draw a card. This ability triggers only once each turn.

## Return the Past
{4}{R}{R} — Enchantment — rare
During your turn, each instant and sorcery card in your graveyard has flashback. Its flashback cost is equal to its mana cost.
