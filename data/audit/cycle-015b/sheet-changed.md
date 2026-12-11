# Pairing audit cycle-015b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-015b/A1.txt.

## What the tags mean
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
- `graveyard-ability`: Does something from your own graveyard: cast from there (flashback, escape, disturb), returns by itself (unearth, embalm), or has an ability that works there (Beetle, Legacy Criminal).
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
- `counter-giver`: Counters put on this card ("whenever one or more +1/+1 counters are put on this creature"). A creature that only grows itself does not help; `counters` is for cards that want creatures with counters on them.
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
- `extra-draw`: Extra card draw: cards that count the cards drawn in a turn ('your second card each turn', 'for each card you've drawn this turn', 'whenever you draw a card'). Plain card-draw stays a generic want.
- `charge-counters`: Charge counters: the few cards that put charge counters on other things or count them; all charge-counter cards also like proliferate.
- `death-payoff`: Rewards for creatures dying: asked for by sacrifice outlets, which already ask for things worth sacrificing.
- `empty-hand`: Wants your hand empty or nearly so: hellbent, "no cards in hand" (computed from the words). Like with like.
- `sacrifice`: Fodder of any kind to sacrifice: tokens, Treasure, Food, creatures that die well. A card that says "sacrifice a creature" asks for `tokens` and `death-trigger` instead (cycle 006).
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
- `noncreature`: Noncreature spells of any kind: instants, sorceries, Auras, Equipment, artifacts (prowess, "whenever you cast a noncreature spell"). A card that says "instant or sorcery" asks for `spells` instead.
- `tribe-x`: creatures of that type (changelings and makers of such tokens count). `has:...`: any card matching every condition. `card:Name`: that card.

## Cards

### C001
**Nested Shambler** {B} — Creature — Zombie 1/1
> When this creature dies, create X tapped 1/1 green Squirrel creature tokens, where X is this creature's power.

The engine says it looks for: `sac-outlet`, `buff`

**P001a** — for `buff` the engine would bring:
**Abzan Ascendancy** {W}{B}{G} — Enchantment
> When this enchantment enters, put a +1/+1 counter on each creature you control.
> Whenever a nontoken creature you control dies, create a 1/1 white Spirit creature token with flying.

**P001b** — for `buff` the engine would bring:
**Destined // Lead** {1}{B} // {3}{G} — Instant // Sorcery
> Target creature gets +1/+0 and gains indestructible until end of turn. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> All creatures able to block target creature this turn do so.

**P001c** — for `sac-outlet` the engine would bring:
**Fleshtaker** {W}{B} — Creature — Human Assassin 2/2
> Whenever you sacrifice another creature, you gain 1 life and scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> {1}, Sacrifice another creature: This creature gets +2/+2 until end of turn.

**P001d** — for `sac-outlet` the engine would bring:
**Blood for Bones** {3}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Return a creature card from your graveyard to the battlefield, then return another creature card from your graveyard to your hand.

---

### C002
**The Scarlet Witch** {2}{R} — Legendary Creature — Mutant Warlock Hero 2/3
> Instant and sorcery spells you cast with mana value 4 or greater cost {X} less to cast, where X is The Scarlet Witch's power.

The engine says it looks for: `spells`, `has:instant|sorcery+mv>=4`

**P002a** — for `has:instant|sorcery+mv>=4` the engine would bring:
**Skull Rend** {3}{B}{R} — Sorcery
> Skull Rend deals 2 damage to each opponent. Those players each discard two cards at random.

**P002b** — for `has:instant|sorcery+mv>=4` the engine would bring:
**Giant's Ire** {3}{R} — Kindred Sorcery — Giant
> Giant's Ire deals 4 damage to target player or planeswalker. If you control a Giant, draw a card.

**P002c** — for `spells` the engine would bring:
**Blazing Crescendo** {1}{R} — Instant
> Target creature gets +3/+1 until end of turn.
> Exile the top card of your library. Until the end of your next turn, you may play that card.

**P002d** — for `spells` the engine would bring:
**Renegade Tactics** {R} — Sorcery
> Target creature can't block this turn.
> Draw a card.

---

### C032
**Elementalist's Palette** {3} — Artifact
> Whenever you cast a spell with {X} in its mana cost, put two charge counters on this artifact.
> {T}: Add one mana of any color.
> {T}: Add {C} for each charge counter on this artifact. Spend this mana only on costs that contain {X}.

The engine says it looks for: `x-spells`, `mana-sink`, `proliferate`

**P032a** — for `x-spells` the engine would bring:
**Rocco, Cabaretti Caterer** {X}{R}{G}{W} — Legendary Creature — Elf Druid 3/1
> When Rocco enters, if you cast it, you may search your library for a creature card with mana value X or less, put it onto the battlefield, then shuffle.

**P032b** — for `x-spells` the engine would bring:
**Black Sun's Zenith** {X}{B}{B} — Sorcery
> Put X -1/-1 counters on each creature. Shuffle Black Sun's Zenith into its owner's library.

**P032c** — for `proliferate` the engine would bring:
**Vivisurgeon's Insight** {3}{U}{U} — Sorcery
> Draw three cards. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P032d** — for `proliferate` the engine would bring:
**Contentious Plan** {1}{U} — Sorcery
> Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Draw a card.

**P032e** — for `mana-sink` the engine would bring:
**Stromgald Crusader** {B}{B} — Creature — Zombie Knight 2/1
> Protection from white
> {B}: This creature gains flying until end of turn.
> {B}{B}: This creature gets +1/+0 until end of turn.

**P032f** — for `mana-sink` the engine would bring:
**Demon Wall** {1}{B} — Artifact Creature — Demon Wall 3/3
> Defender
> Menace (This creature can't be blocked except by two or more creatures.)
> As long as this creature has a counter on it, it can attack as though it didn't have defender.
> {5}{B}: Put two +1/+1 counters on this creature.

---

### C066
**Ukkima, Stalking Shadow** {1}{U}{B} — Legendary Creature — Whale Wolf 2/2
> Partner with Cazur, Ruthless Stalker (When this creature enters, target player may put Cazur into their hand from their library, then shuffle.)
> Ukkima can't be blocked.
> When Ukkima leaves the battlefield, it deals X damage to target player and you gain X life, where X is its power.

The engine says it looks for: `sac-outlet`, `card:Cazur,_Ruthless_Stalker`, `buff`

**P066a** — for `buff` the engine would bring:
**Nim Deathmantle** {2} — Artifact — Equipment
> Equipped creature gets +2/+2, has intimidate, and is a black Zombie. (A creature with intimidate can't be blocked except by artifact creatures and/or creatures that share a color with it.)
> Whenever a nontoken creature is put into your graveyard from the battlefield, you may pay {4}. If you do, return that card to the battlefield and attach this Equipment to it.
> Equip {4}

**P066b** — for `buff` the engine would bring:
**Golgari Guildmage** {B/G}{B/G} — Creature — Elf Shaman 2/2
> {4}{B}, Sacrifice a creature: Return target creature card from your graveyard to your hand.
> {4}{G}: Put a +1/+1 counter on target creature.

**P066c** — for `card:Cazur,_Ruthless_Stalker` the engine would bring:
**Cazur, Ruthless Stalker** {3}{G} — Legendary Creature — Human Warrior 3/3
> Partner with Ukkima, Stalking Shadow (When this creature enters, target player may put Ukkima into their hand from their library, then shuffle.)
> Whenever a creature you control deals combat damage to a player, put a +1/+1 counter on that creature.

**P066e** — for `sac-outlet` the engine would bring:
**Dai Li Censor** {1}{B} — Creature — Human Soldier Advisor 2/1
> {1}, Sacrifice another creature: This creature gets +2/+2 until end of turn. Activate only once each turn.

**P066f** — for `sac-outlet` the engine would bring:
**Eviscerator's Insight** {1}{B} — Instant
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Draw two cards.
> Flashback {4}{B} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

---

### C096
**Cryptic Trilobite** {X}{X} — Creature — Trilobite 0/0
> This creature enters with X +1/+1 counters on it.
> Remove a +1/+1 counter from this creature: Add {C}{C}. Spend this mana only to activate abilities.
> {1}, {T}: Put a +1/+1 counter on this creature.

The engine says it looks for: `mana-sink`

**P096a** — for `mana-sink` the engine would bring:
**Molten Ravager** {2}{R} — Creature — Elemental 0/4
> {R}: This creature gets +1/+0 until end of turn.

**P096b** — for `mana-sink` the engine would bring:
**Ursine Champion** {1}{G} — Creature — Human Berserker 2/2
> {5}{G}: This creature gets +3/+3 and becomes a Bear Berserker until end of turn. Activate only once each turn.

---

### C142
**Orcrist, Goblin-cleaver** {3} — Legendary Artifact — Equipment
> Equipped creature gets +2/+2 and has trample.
> Whenever equipped creature deals combat damage to a player, choose a creature type. Create a Treasure token for each creature you control of that type.
> Equip {3}

The engine says it looks for: `tribe-any`, `fliers`

**P142a** — for `tribe-any` the engine would bring:
**Mushroom Watchdogs** {1}{G} — Creature — Dog 2/2
> Sacrifice a Food: Put a +1/+1 counter on this creature. It gains vigilance until end of turn. Activate only as a sorcery.

**P142b** — for `tribe-any` the engine would bring:
**Sorcerer of the Fang** {1}{B} — Creature — Human Wizard Sorcerer 1/3
> {5}{B}, {T}: This creature deals 2 damage to target opponent or planeswalker.

**P142c** — for `fliers` the engine would bring:
**Silver Raven** {U} — Artifact Creature — Bird 1/1
> Flying
> When this creature enters, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P142d** — for `fliers` the engine would bring:
**Scythe Specter** {4}{B}{B} — Creature — Specter 4/4
> Flying
> Whenever this creature deals combat damage to a player, each opponent discards a card. Each player who discarded a card with the greatest mana value among cards discarded this way loses life equal to that mana value.

---

### C154
**Sword of Hearth and Home** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has protection from green and from white.
> Whenever equipped creature deals combat damage to a player, exile up to one target creature you own, then search your library for a basic land card. Put both cards onto the battlefield under your control, then shuffle.
> Equip {2}

The engine says it looks for: `etb`, `fliers`

**P154a** — for `etb` the engine would bring:
**Kin-Tree Nurturer** {2}{B} — Creature — Human Druid 2/1
> Lifelink
> When this creature enters, it endures 1. (Put a +1/+1 counter on it or create a 1/1 white Spirit creature token.)

**P154b** — for `etb` the engine would bring:
**Spitting Dilophosaurus** {2}{B} — Creature — Dinosaur 3/2
> Whenever this creature enters or attacks, put a -1/-1 counter on up to one target creature.
> Creatures your opponents control with -1/-1 counters on them can't block.

**P154c** — for `fliers` the engine would bring:
**Thieving Magpie** {2}{U}{U} — Creature — Bird 1/3
> Flying (This creature can't be blocked except by creatures with flying or reach.)
> Whenever this creature deals damage to an opponent, draw a card.

**P154d** — for `fliers` the engine would bring:
**Karmic Guide** {3}{W}{W} — Creature — Angel Spirit 2/2
> Flying, protection from black
> Echo {3}{W}{W} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
> When this creature enters, return target creature card from your graveyard to the battlefield.
