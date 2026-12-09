# Pairing audit cycle-012, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-012/A3.txt.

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
- `opp-mill`: Counts or uses an opponent's graveyard and not its own (Nihilith, Expedition Lookout, Geth).
- `modal`: Rewards choosing modes: "you face a dilemma as you choose modes" (Captain Benjamin Sisko, Seven of Nine, Elim Garak).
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
**Amy Pond** {2}{R} — Legendary Creature — Human 2/2
> Partner with Rory Williams (When this creature enters, target player may put Rory into their hand from their library, then shuffle.)
> Whenever Amy Pond deals combat damage to a player, choose a suspended card you own and remove that many time counters from it.
> Doctor's companion (You can have two commanders if the other is the Doctor.)

The engine says it looks for: `evasion-granting`, `card:Rory_Williams`, `time-counters`

**P001a** — for `time-counters` the engine would bring:
**Glimpse of Tomorrow**  — Sorcery
> Suspend 3—{R}{R}
> Shuffle all permanents you own into your library, then reveal that many cards from the top of your library. Put all non-Aura permanent cards revealed this way onto the battlefield, then do the same for Aura cards, then put the rest on the bottom of your library in a random order.

**P001b** — for `time-counters` the engine would bring:
**Soultether Golem** {2} — Artifact Creature — Golem 3/3
> Vanishing 1 (This creature enters with a time counter on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
> Whenever another creature you control enters, put a time counter on this creature.

**P001c** — for `evasion-granting` the engine would bring:
**Subterranean Scout** {1}{R} — Creature — Goblin Scout 2/1
> When this creature enters, target creature with power 2 or less can't be blocked this turn.

**P001d** — for `evasion-granting` the engine would bring:
**Cosmotronic Wave** {3}{R} — Sorcery
> Cosmotronic Wave deals 1 damage to each creature your opponents control. Creatures your opponents control can't block this turn.

**P001e** — for `card:Rory_Williams` the engine would bring:
**Rory Williams** {W}{U} — Legendary Creature — Human Soldier 3/3
> Partner with Amy Pond
> First strike, lifelink
> The Last Centurion — When you cast this spell from anywhere other than exile, exile it with three time counters on it. It gains suspend. Then investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

---

### C002
**Syrix, Carrier of the Flame** {2}{B}{R} — Legendary Creature — Phoenix 3/3
> Flying, haste
> At the beginning of each end step, if a creature card left your graveyard this turn, target Phoenix you control deals damage equal to its power to any target.
> Whenever another Phoenix you control dies, you may cast this card from your graveyard.

The engine says it looks for: `reanimation`, `discard`, `mill`, `tribe-phoenix`

**P002a** — for `reanimation` the engine would bring:
**Altar of Bhaal // Bone Offering** {1}{B} // {2}{B} — Artifact // Sorcery — Adventure
> {2}{B}, {T}, Exile a creature you control: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery. // Create a tapped 4/1 black Skeleton creature token with menace. (Then exile this card. You may cast the artifact later from exile.)

**P002b** — for `reanimation` the engine would bring:
**Rewrite Regrets** {3}{B} — Sorcery
> Return target creature or planeswalker card with mana value 6 or less from your graveyard to the battlefield.
> Empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

**P002c** — for `mill` the engine would bring:
**Necron Monolith** {7} — Artifact — Vehicle 7/7
> Flying, indestructible
> Eternity Gate — Whenever this Vehicle attacks, mill three cards. For each creature card milled this way, create a 2/2 black Necron Warrior artifact creature token.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

**P002d** — for `mill` the engine would bring:
**Tenured Oilcaster** {3}{B} — Creature — Phyrexian Wizard 2/4
> Menace (This creature can't be blocked except by two or more creatures.)
> This creature gets +3/+0 as long as an opponent has eight or more cards in their graveyard.
> Whenever this creature attacks or blocks, each player mills a card.

**P002e** — for `discard` the engine would bring:
**Dihada's Ploy** {1}{U}{B} — Instant
> Draw two cards, then discard a card. You gain life equal to the number of cards you've discarded this turn.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P002f** — for `discard` the engine would bring:
**Akoum Flameseeker** {2}{R} — Creature — Human Shaman Ally 3/2
> Cohort — {T}, Tap an untapped Ally you control: Discard a card. If you do, draw a card.

---

### C003
**Grafted Exoskeleton** {4} — Artifact — Equipment
> Equipped creature gets +2/+2 and has infect. (It deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Whenever this Equipment becomes unattached from a permanent, sacrifice that permanent.
> Equip {2}

The engine says it looks for: `poison`

**P003a** — for `poison` the engine would bring:
**Crawling Chorus** {W} — Creature — Phyrexian Horror 1/1
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature dies, create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block."

**P003b** — for `poison` the engine would bring:
**Duelist of Deep Faith** {1}{W} — Creature — Phyrexian Soldier 2/2
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> During your turn, this creature has first strike.

---

### C004
**Woe Strider** {2}{B} — Creature — Horror 3/2
> When this creature enters, create a 0/1 white Goat creature token.
> Sacrifice another creature: Scry 1.
> Escape—{3}{B}{B}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
> This creature escapes with two +1/+1 counters on it.

The engine says it looks for: `death-trigger`, `discard`, `mill`, `tokens`

**P004a** — for `discard` the engine would bring:
**Elusive Tormentor // Insidious Mist** {2}{B}{B} — Creature — Vampire Wizard // Creature — Elemental 4/4
> {1}, Discard a card: Transform this creature. // Hexproof, indestructible
> This creature can't block and can't be blocked.
> Whenever this creature attacks and isn't blocked, you may pay {2}{B}. If you do, transform it.

**P004b** — for `discard` the engine would bring:
**Toluz, Clever Conductor** {W/U}{U}{U/B} — Legendary Creature — Human Rogue 3/1
> When Toluz enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> Whenever you discard one or more cards, exile them from your graveyard.
> When Toluz dies, put the cards exiled with it into their owner's hand.

**P004c** — for `mill` the engine would bring:
**Snooping Newsie** {U}{B} — Creature — Human Rogue 2/2
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)
> As long as there are five or more mana values among cards in your graveyard, this creature gets +1/+1 and has lifelink.

**P004d** — for `mill` the engine would bring:
**Resentful Revelation** {1}{B} — Sorcery
> Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> Flashback {6}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P004e** — for `death-trigger` the engine would bring:
**Black Cat** {1}{B} — Creature — Zombie Cat 1/1
> When this creature dies, target opponent discards a card at random.

**P004f** — for `death-trigger` the engine would bring:
**Hobbling Zombie** {2}{B} — Creature — Zombie 2/2
> Deathtouch
> When this creature dies, create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)

---

### C005
**Bloated Processor** {2}{B} — Creature — Phyrexian 3/2
> Sacrifice another Phyrexian: Put a +1/+1 counter on this creature.
> When this creature dies, incubate X, where X is its power. (Create an Incubator token with X +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

The engine says it looks for: `tribe-phyrexian`, `sac-outlet`

**P005a** — for `tribe-phyrexian` the engine would bring:
**Ichorclaw Myr** {2} — Artifact Creature — Phyrexian Myr 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Whenever this creature becomes blocked, it gets +2/+2 until end of turn.

**P005b** — for `tribe-phyrexian` the engine would bring:
**Unworthy Dead** {1}{B} — Creature — Phyrexian Skeleton 1/1
> {B}: Regenerate this creature.

**P005c** — for `sac-outlet` the engine would bring:
**Mutual Destruction** {B} — Sorcery
> This spell has flash as long as you control a permanent with flash.
> As an additional cost to cast this spell, sacrifice a creature.
> Destroy target creature.

**P005d** — for `sac-outlet` the engine would bring:
**Ravenous Amulet** {2} — Artifact
> {1}, {T}, Sacrifice a creature: Draw a card and put a soul counter on this artifact. Activate only as a sorcery.
> {4}, {T}, Sacrifice this artifact: Each opponent loses life equal to the number of soul counters on this artifact.

---

### C006
**Harness by Force** {1}{R}{R} — Sorcery
> Strive — This spell costs {2}{R} more to cast for each target beyond the first.
> Gain control of any number of target creatures until end of turn. Untap those creatures. They gain haste until end of turn.

The engine says it looks for: `sac-outlet`

**P006a** — for `sac-outlet` the engine would bring:
**Blasting Station** {3} — Artifact
> {T}, Sacrifice a creature: This artifact deals 1 damage to any target.
> Whenever a creature enters, you may untap this artifact.

**P006b** — for `sac-outlet` the engine would bring:
**Thud** {R} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Thud deals damage equal to the sacrificed creature's power to any target.

---

### C007
**King of the Oathbreakers** {2}{W}{B} — Legendary Creature — Spirit Noble 3/3
> Flying
> Whenever King of the Oathbreakers or another Spirit you control becomes the target of a spell, it phases out. (Treat it and anything attached to it as though they don't exist until your next turn.)
> Whenever King of the Oathbreakers or another Spirit you control phases in, create a tapped 1/1 white Spirit creature token with flying.

The engine says it looks for: `tribe-spirit`, `heroic`

**P007a** — for `heroic` the engine would bring:
**Sugar Rush** {1}{B} — Instant
> Target creature gets +3/+0 until end of turn.
> Draw a card.

**P007b** — for `heroic` the engine would bring:
**Solid Footing** {W} — Enchantment — Aura
> Flash
> Enchant creature
> Enchanted creature gets +1/+1.
> As long as enchanted creature has vigilance, it assigns combat damage equal to its toughness rather than its power.

**P007c** — for `tribe-spirit` the engine would bring:
**Beckoning Will-o'-Wisp** {2}{W} — Creature — Spirit 1/3
> Flying
> Lure the Unwary — At the beginning of combat on your turn, choose an opponent.
> Creatures attacking the last chosen player get +1/+0.

**P007d** — for `tribe-spirit` the engine would bring:
**Kaya the Inexorable** {3}{W}{B} — Legendary Planeswalker — Kaya
> +1: Put a ghostform counter on up to one target nontoken creature. It gains "When this creature dies or is put into exile, return it to its owner's hand and create a 1/1 white Spirit creature token with flying."
> −3: Exile target nonland permanent.
> −7: You get an emblem with "At the beginning of your upkeep, you may cast a legendary spell from your hand, from your graveyard, or from among cards you own in exile without paying its mana cost."

---

### C008
**Bolrac-Clan Crusher** {3}{R}{G} — Creature — Ogre Warrior 4/4
> {T}, Remove a +1/+1 counter from a creature you control: This creature deals 2 damage to any target.

The engine says it looks for: `counters`

**P008a** — for `counters` the engine would bring:
**Faithful Watchdog** {G}{W} — Creature — Dog 0/0
> Vigilance
> This creature enters with three +1/+1 counters on it.

**P008b** — for `counters` the engine would bring:
**Marchesa, the Black Rose** {1}{U}{B}{R} — Legendary Creature — Human Wizard 3/3
> Dethrone (Whenever this creature attacks the player with the most life or tied for most life, put a +1/+1 counter on it.)
> Other creatures you control have dethrone.
> Whenever a creature you control with a +1/+1 counter on it dies, return that card to the battlefield under your control at the beginning of the next end step.

---

### C009
**Assassin Gauntlet** {2}{U} — Artifact — Equipment
> When this Equipment enters, attach it to up to one target creature you control. Tap all creatures target opponent controls.
> Equipped creature gets +1/+1 and has "Whenever this creature deals combat damage to a player, draw a card, then discard a card."
> Equip {2}

The engine says it looks for: `evasion-granting`, `graveyard-ability`

**P009a** — for `graveyard-ability` the engine would bring:
**Mammoth Bellow** {2}{G}{U}{R} — Sorcery
> Create a 5/5 green Elephant creature token.
> Harmonize {5}{G}{U}{R} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

**P009b** — for `graveyard-ability` the engine would bring:
**Geistblast** {2}{R} — Instant
> Geistblast deals 2 damage to any target.
> {2}{U}, Exile this card from your graveyard: Copy target instant or sorcery spell you control. You may choose new targets for the copy.

**P009c** — for `evasion-granting` the engine would bring:
**Hypnotic Siren** {U} — Enchantment Creature — Siren 1/1
> Bestow {5}{U}{U} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
> Flying
> You control enchanted creature.
> Enchanted creature gets +1/+1 and has flying.

**P009d** — for `evasion-granting` the engine would bring:
**Suspicious Bookcase** {2} — Artifact Creature — Wall 0/4
> Defender
> {3}, {T}: Target creature can't be blocked this turn.

---

### C010
**Splashy Spellcaster** {3}{U} — Creature — Elemental Wizard 2/4
> Whenever you cast an instant or sorcery spell, create a Sorcerer Role token attached to up to one other target creature you control. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1 and has "Whenever this creature attacks, scry 1.")

The engine says it looks for: `spells`

**P010a** — for `spells` the engine would bring:
**Retrieve the Esper** {3}{U} — Sorcery
> Create a 3/3 blue Robot Warrior artifact creature token. Then if this spell was cast from a graveyard, put two +1/+1 counters on that token.
> Flashback {5}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P010b** — for `spells` the engine would bring:
**Scour from Existence** {7} — Instant
> Exile target permanent.

---

### C011
**Vazi, Keen Negotiator** {2}{B}{R}{G} — Legendary Creature — Human Advisor 3/3
> Haste
> {T}: Target opponent creates X Treasure tokens, where X is the number of Treasure tokens you created this turn.
> Whenever an opponent casts a spell or activates an ability, if mana from a Treasure was spent to cast it or activate it, put a +1/+1 counter on target creature, then draw a card.

The engine says it looks for: `treasure`

**P011a** — for `treasure` the engine would bring:
**Misfortune Teller** {3}{B} — Creature — Human Warlock 3/1
> Deathtouch
> Whenever this creature enters or deals combat damage to a player, exile target card from a graveyard. If it was a creature card, create a 2/2 black Rogue creature token. If it was a land card, create a Treasure token. Otherwise, you gain 3 life.

**P011b** — for `treasure` the engine would bring:
**Noggle Robber** {1}{R/G}{R/G} — Creature — Noggle Rogue 3/3
> When this creature enters or dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C012
**It That Heralds the End** {1}{C} — Creature — Eldrazi Drone 2/2
> Colorless spells you cast with mana value 7 or greater cost {1} less to cast.
> Other colorless creatures you control get +1/+1.

The engine says it looks for: `colorless-mana`, `has:card+mv>=7`, `colorless`

**P012a** — for `colorless-mana` the engine would bring:
**Talisman of Unity** {2} — Artifact
> {T}: Add {C}.
> {T}: Add {G} or {W}. This artifact deals 1 damage to you.

**P012b** — for `colorless-mana` the engine would bring:
**Pawn of Ulamog** {1}{B}{B} — Creature — Vampire Shaman 2/2
> Whenever this creature or another nontoken creature you control dies, you may create a 0/1 colorless Eldrazi Spawn creature token. It has "Sacrifice this token: Add {C}."

**P012c** — for `has:card+mv>=7` the engine would bring:
**Hornet Queen** {4}{G}{G}{G} — Creature — Insect 2/2
> Flying, deathtouch
> When this creature enters, create four 1/1 green Insect creature tokens with flying and deathtouch.

**P012d** — for `has:card+mv>=7` the engine would bring:
**Soulfire Eruption** {6}{R}{R}{R} — Sorcery
> Choose any number of target creatures, planeswalkers, and/or players. For each of them, exile the top card of your library, then Soulfire Eruption deals damage equal to that card's mana value to that permanent or player. You may play the exiled cards until the end of your next turn.

**P012e** — for `colorless` the engine would bring:
**Obelisk of Urd** {6} — Artifact
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> As this artifact enters, choose a creature type.
> Creatures you control of the chosen type get +2/+2.

**P012f** — for `colorless` the engine would bring:
**Hoverstone Pilgrim** {5} — Artifact Creature — Golem 2/5
> Flying
> Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
> {2}: Put target card from a graveyard on the bottom of its owner's library.

---

### C013
**Onakke Oathkeeper** {1}{W} — Creature — Ogre Spirit 0/4
> Creatures can't attack planeswalkers you control unless their controller pays {1} for each creature they control that's attacking a planeswalker you control.
> {4}{W}{W}, Exile this card from your graveyard: Return target planeswalker card from your graveyard to the battlefield.

The engine says it looks for: `graveyard`, `discard`, `mill`, `planeswalkers`

**P013a** — for `planeswalkers` the engine would bring:
**Kaya, Intangible Slayer** {3}{W}{W}{B}{B} — Legendary Planeswalker — Kaya
> Hexproof
> +2: Each opponent loses 3 life and you gain 3 life.
> 0: You draw two cards. Then each opponent may scry 1.
> −3: Exile target creature or enchantment. If it wasn't an Aura, create a token that's a copy of it, except it's a 1/1 white Spirit creature with flying in addition to its other types.

**P013b** — for `planeswalkers` the engine would bring:
**Ugin, the Ineffable** {6} — Legendary Planeswalker — Ugin
> Colorless spells you cast cost {2} less to cast.
> +1: Exile the top card of your library face down and look at it. Create a 2/2 colorless Spirit creature token. When that token leaves the battlefield, put the exiled card into your hand.
> −3: Destroy target permanent that's one or more colors.

**P013c** — for `discard` the engine would bring:
**Faithful Mending** {W}{U} — Instant
> You gain 2 life, draw two cards, then discard two cards.
> Flashback {1}{W}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P013d** — for `discard` the engine would bring:
**Jalum Tome** {3} — Artifact — Book
> {2}, {T}: Draw a card, then discard a card.

**P013e** — for `mill` the engine would bring:
**Rex, Cyber-Hound** {1}{W}{U} — Legendary Artifact Creature — Robot Dog 2/2
> Whenever Rex deals combat damage to a player, they mill two cards and you get {E}{E} (two energy counters).
> Pay {E}{E}: Choose target creature card in a graveyard. Exile it with a brain counter on it. Activate only as a sorcery.
> Rex has all activated abilities of all cards in exile with brain counters on them.

**P013f** — for `mill` the engine would bring:
**Eivor, Wolf-Kissed** {3}{R}{G}{W} — Legendary Creature — Human Assassin Warrior 7/6
> Trample, haste
> Whenever Eivor deals combat damage to a player, you mill that many cards. You may put a Saga card and/or a land card from among them onto the battlefield.

---

### C014
**Sand Strangler** {3}{R} — Creature — Beast 3/3
> When this creature enters, if you control a Desert or there is a Desert card in your graveyard, you may have this creature deal 3 damage to target creature.

The engine says it looks for: `has:desert`

(no card in the pool supplies `has:desert`)

---

### C015
**Localized Destruction** {3}{W}{W} — Sorcery
> You get {E} (an energy counter), then you may pay one or more {E}. If you do, each creature you control with power equal to the amount of {E} paid this way gains indestructible until end of turn.
> Destroy all creatures.

The engine says it looks for: `energy`

**P015a** — for `energy` the engine would bring:
**Sentry Bot** {4}{W} — Artifact Creature — Robot 2/5
> Flash
> This spell costs {1} less to cast for each creature attacking you.
> When this creature enters, you get {E} for each creature attacking you.
> At the beginning of combat on your turn, you may pay {E}{E}{E}. If you do, put a +1/+1 counter on each creature you control.

**P015b** — for `energy` the engine would bring:
**Reservoir Walker** {5} — Artifact Creature — Construct 3/3
> When this creature enters, you gain 3 life and get {E}{E}{E} (three energy counters).

---

### C016
**Tidings of War** {R} — Sorcery
> Amass Goblins 1. If this spell was cast from a graveyard, amass Goblins 3 instead. (To amass Goblins X, put X +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`

**P016a** — for `mill` the engine would bring:
**Reito Sentinel** {3} — Artifact Creature — Construct 3/3
> Defender
> When this creature enters, target player mills three cards. (They put the top three cards of their library into their graveyard.)
> {3}: Put target card from a graveyard on the bottom of its owner's library.

**P016b** — for `mill` the engine would bring:
**Maestros Charm** {U}{B}{R} — Instant
> Choose one —
> • Look at the top five cards of your library. Put one of those cards into your hand and the rest into your graveyard.
> • Each opponent loses 3 life and you gain 3 life.
> • Maestros Charm deals 5 damage to target creature or planeswalker.

**P016c** — for `discard` the engine would bring:
**Hazoret's Monument** {3} — Legendary Artifact
> Red creature spells you cast cost {1} less to cast.
> Whenever you cast a creature spell, you may discard a card. If you do, draw a card.

**P016d** — for `discard` the engine would bring:
**Wild Guess** {R}{R} — Sorcery
> As an additional cost to cast this spell, discard a card.
> Draw two cards.

---

### C017
**Henchbots** {4} — Artifact Creature — Robot 2/3
> When this creature enters, exile target tapped creature an opponent controls until this creature leaves the battlefield.

The engine says it looks for: `tapper`

**P017a** — for `tapper` the engine would bring:
**Mysterious Tome // Chilling Chronicle** {2}{U} — Artifact — Book // Artifact — Book
> {2}, {T}: Draw a card. Transform this artifact. // {1}, {T}: Tap target nonland permanent. Transform this artifact.

**P017b** — for `tapper` the engine would bring:
**Kitesail Cleric** {W} — Creature — Kor Cleric 1/1
> Kicker {2}{W} (You may pay an additional {2}{W} as you cast this spell.)
> Flying
> When this creature enters, if it was kicked, tap up to two target creatures.

---

### C018
**Verazol, the Split Current** {X}{G}{U} — Legendary Creature — Serpent 0/0
> Verazol enters with a +1/+1 counter on it for each mana spent to cast it.
> Whenever you cast a kicked spell, you may remove two +1/+1 counters from Verazol. If you do, copy that spell. You may choose new targets for the copy. (A copy of a permanent spell becomes a token.)

The engine says it looks for: `kicker`

**P018a** — for `kicker` the engine would bring:
**Untamed Kavu** {1}{G} — Creature — Kavu 2/2
> Kicker {3} (You may pay an additional {3} as you cast this spell.)
> Vigilance, trample
> If this creature was kicked, it enters with three +1/+1 counters on it.

**P018b** — for `kicker` the engine would bring:
**Colossal Growth** {1}{G} — Instant
> Kicker {R} (You may pay an additional {R} as you cast this spell.)
> Target creature gets +3/+3 until end of turn. If this spell was kicked, instead that creature gets +4/+4 and gains trample and haste until end of turn.

---

### C019
**Obstinate Gargoyle** {1}{W}{B} — Artifact Creature — Gargoyle 2/2
> This creature has flying as long as it's modified. (Equipment, Auras you control, and counters are modifications.)
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

The engine says it looks for: `counters`, `sac-outlet`, `equipment`

**P019a** — for `counters` the engine would bring:
**Bloodline Pretender** {3} — Artifact Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> As this creature enters, choose a creature type.
> Whenever another creature you control of the chosen type enters, put a +1/+1 counter on this creature.

**P019b** — for `counters` the engine would bring:
**Rosecot Knight** {4}{W} — Creature — Human Knight 3/4
> Vigilance
> When this creature enters, look at the top six cards of your library. You may reveal an artifact or enchantment card from among them and put it into your hand. Put the rest on the bottom of your library in a random order. If you didn't put a card into your hand this way, put a +1/+1 counter on this creature.

**P019c** — for `equipment` the engine would bring:
**Ninja's Kunai** {1} — Artifact — Equipment
> Equipped creature has "{1}, {T}, Sacrifice Ninja's Kunai: Ninja's Kunai deals 3 damage to any target."
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P019d** — for `equipment` the engine would bring:
**Surestrike Trident** {2} — Artifact — Equipment
> Equipped creature has first strike and "{T}, Unattach Surestrike Trident: This creature deals damage equal to its power to target player or planeswalker."
> Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

**P019e** — for `sac-outlet` the engine would bring:
**Blazing Hellhound** {2}{B}{R} — Creature — Elemental Dog 4/3
> {1}, Sacrifice another creature: This creature deals 1 damage to any target.

**P019f** — for `sac-outlet` the engine would bring:
**Attrition** {1}{B}{B} — Enchantment
> {B}, Sacrifice a creature: Destroy target nonblack creature.

---

### C020
**Dreadful as the Storm** {2}{U} — Instant
> Target creature has base power and toughness 5/5 until end of turn. The Ring tempts you.

The engine says it looks for: `ring`

**P020a** — for `ring` the engine would bring:
**Bilbo, Retired Burglar** {1}{U}{R} — Legendary Creature — Halfling Rogue 1/3
> When Bilbo enters or leaves the battlefield, the Ring tempts you.
> Whenever Bilbo deals combat damage to a player, create a Treasure token.

**P020b** — for `ring` the engine would bring:
**Horses of the Bruinen** {3}{U}{U} — Sorcery
> Return up to two target creatures to their owners' hands. Scry 1. The Ring tempts you.

---

### C121
**Citanul Hierophants** {3}{G} — Creature — Human Druid 3/2
> Creatures you control have "{T}: Add {G}."

The engine says it looks for: `mana-sink`

**P121a** — for `mana-sink` the engine would bring:
**Urtet, Remnant of Memnarch** {3} — Legendary Artifact Creature — Myr 2/2
> Whenever you cast a Myr spell, create a 1/1 colorless Myr artifact creature token.
> At the beginning of combat on your turn, untap each Myr you control.
> {W}{U}{B}{R}{G}, {T}: Put three +1/+1 counters on each Myr you control. Activate only during your turn.

**P121b** — for `mana-sink` the engine would bring:
**Journey to Eternity // Atzal, Cave of Eternity** {1}{B}{G} — Legendary Enchantment — Aura // Legendary Land
> Enchant creature you control
> When enchanted creature dies, return it to the battlefield under your control, then return this card to the battlefield transformed under your control. // (Transforms from Journey to Eternity.)
> {T}: Add one mana of any color.
> {3}{B}{G}, {T}: Return target creature card from your graveyard to the battlefield.

---

### C122
**Resourceful Return** {1}{B} — Sorcery
> Return target creature card from your graveyard to your hand. If you control an artifact, draw a card.

The engine says it looks for: `artifacts`, `graveyard`, `discard`, `mill`

**P122a** — for `artifacts` the engine would bring:
**Ronin Warclub** {3} — Artifact — Equipment
> Equipped creature gets +2/+1.
> Whenever a creature you control enters, attach this Equipment to that creature.
> Equip {5} ({5}: Attach to target creature you control. Equip only as a sorcery.)

**P122b** — for `artifacts` the engine would bring:
**Renegade Freighter** {3} — Artifact — Vehicle 4/3
> Whenever this Vehicle attacks, it gets +1/+1 and gains trample until end of turn.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P122c** — for `graveyard` the engine would bring:
**Undertaker** {1}{B} — Creature — Human Spellshaper 1/1
> {B}, {T}, Discard a card: Return target creature card from your graveyard to your hand.

**P122d** — for `graveyard` the engine would bring:
**Ransack the Lab** {1}{B} — Sorcery
> Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

**P122e** — for `discard` the engine would bring:
**Elaborate Firecannon** {2} — Artifact
> This artifact doesn't untap during your untap step.
> {4}, {T}: This artifact deals 2 damage to any target.
> At the beginning of your upkeep, you may discard a card. If you do, untap this artifact.

**P122f** — for `discard` the engine would bring:
**Undead Gladiator** {1}{B}{B} — Creature — Zombie Barbarian 3/1
> {1}{B}, Discard a card: Return this card from your graveyard to your hand. Activate only during your upkeep.
> Cycling {1}{B} ({1}{B}, Discard this card: Draw a card.)

---

### C123
**Viv Vision, Teen Synthezoid** {3} — Legendary Artifact Creature — Robot Hero 2/2
> Flying
> Cybernetic Senses — Whenever Viv Vision attacks, draw a card if her power is 4 or greater.
> Power-up — {7}: Put two +1/+1 counters on Viv Vision. (Activate each power-up ability only once. Reduce the cost by her mana cost if she entered this turn.)

The engine says it looks for: `buff`

**P123a** — for `buff` the engine would bring:
**Vanquisher's Axe** {1} — Artifact — Equipment
> Equipped creature gets +2/+0.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P123b** — for `buff` the engine would bring:
**Fungal Behemoth** {3}{G} — Creature — Fungus */*
> Fungal Behemoth's power and toughness are each equal to the number of +1/+1 counters on creatures you control.
> Suspend X—{X}{G}{G}. X can't be 0. (Rather than cast this card from your hand, you may pay {X}{G}{G} and exile it with X time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)
> Whenever a time counter is removed from this card while it's exiled, you may put a +1/+1 counter on target creature.

---

### C124
**Bilbo, Thief in the Night** {1}{U} — Legendary Creature — Halfling Rogue 2/2
> Spells you cast from anywhere other than your hand cost {1} less to cast.
> Whenever Bilbo attacks, you may cast an artifact, instant, or sorcery spell from your graveyard. If an instant or sorcery spell cast this way would be put into your graveyard, exile it instead.

The engine says it looks for: `spells`, `cast-from-exile`, `artifacts`, `mill`

**P124a** — for `artifacts` the engine would bring:
**Futurist Forge** {1}{U} — Artifact
> When this artifact enters, draw a card.
> {3}{U}, Sacrifice this artifact: Draw two cards.

**P124b** — for `artifacts` the engine would bring:
**Opaline Bracers** {4} — Artifact — Equipment
> Sunburst (This artifact enters with a charge counter on it for each color of mana spent to cast it.)
> Equipped creature gets +X/+X, where X is the number of charge counters on this Equipment.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P124c** — for `spells` the engine would bring:
**Tyrant's Scorn** {U}{B} — Instant
> Choose one —
> • Destroy target creature with mana value 3 or less.
> • Return target creature to its owner's hand.

**P124d** — for `spells` the engine would bring:
**Temporal Fissure** {4}{U} — Sorcery
> Return target permanent to its owner's hand.
> Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

**P124e** — for `mill` the engine would bring:
**Pieces of the Puzzle** {2}{U} — Sorcery
> Reveal the top five cards of your library. Put up to two instant and/or sorcery cards from among them into your hand and the rest into your graveyard.

**P124f** — for `mill` the engine would bring:
**Inverted Iceberg // Iceberg Titan** {1}{U} — Artifact // Artifact Creature — Golem
> When this artifact enters, mill a card, then draw a card. (To mill a card, put the top card of your library into your graveyard.)
> Craft with artifact {4}{U}{U} ({4}{U}{U}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Whenever this creature attacks, you may tap or untap target artifact or creature.

---

### C125
**Halo Forager** {1}{U}{B} — Creature — Faerie Rogue 3/1
> Flying
> When this creature enters, you may pay {X}. When you do, you may cast target instant or sorcery card with mana value X from a graveyard without paying its mana cost. If that spell would be put into a graveyard, exile it instead.

The engine says it looks for: `spells`, `mill`

**P125a** — for `mill` the engine would bring:
**Enter the God-Eternals** {2}{U}{U}{B} — Sorcery
> Enter the God-Eternals deals 4 damage to target creature and you gain life equal to the damage dealt this way. Target player mills four cards. Amass Zombies 4. (Put four +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

**P125b** — for `mill` the engine would bring:
**Master's Councillors** {1}{U} — Creature — Human Advisor 1/3
> Vigilance
> This creature gets +2/+0 for each graveyard with seven or more cards in it.
> Whenever you draw your second card each turn, target player mills three cards. (They put the top three cards of their library into their graveyard.)

**P125c** — for `spells` the engine would bring:
**Reverent Howl** {2}{B} — Instant
> Choose one —
> • Target player draws two cards and loses 2 life.
> • Target creature gets +2/+2 and gains lifelink until end of turn.

**P125d** — for `spells` the engine would bring:
**Decree of Pain** {6}{B}{B} — Sorcery
> Destroy all creatures. They can't be regenerated. Draw a card for each creature destroyed this way.
> Cycling {3}{B}{B} ({3}{B}{B}, Discard this card: Draw a card.)
> When you cycle this card, all creatures get -2/-2 until end of turn.

---

### C126
**Aether Inspector** {3}{W} — Creature — Dwarf Artificer 2/3
> Vigilance
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, create a 1/1 colorless Servo artifact creature token.

The engine says it looks for: `energy`

**P126a** — for `energy` the engine would bring:
**Emissary of Soulfire** {1}{W}{U} — Creature — Djinn Monk 1/4
> When this creature enters, you get {E}{E}{E} (three energy counters).
> Pay {E}{E}: Put an exalted counter on target creature you control. Activate only as a sorcery. (Whenever a creature you control attacks alone, it gets +1/+1 until end of turn for each instance of exalted among permanents you control.)

**P126b** — for `energy` the engine would bring:
**Solstice Zealot** {2}{W} — Creature — Rhino Cleric 2/3
> When this creature enters, you get {E}{E} (two energy counters).
> {T}, Pay {E}: Tap target creature.

---

### C127
**Yahenni, Undying Partisan** {2}{B} — Legendary Creature — Aetherborn Vampire 2/2
> Haste
> Whenever a creature an opponent controls dies, put a +1/+1 counter on Yahenni.
> Sacrifice another creature: Yahenni gains indestructible until end of turn.

The engine says it looks for: `death-trigger`, `tokens`, `removal`

**P127a** — for `death-trigger` the engine would bring:
**Greedy Freebooter** {B} — Creature — Human Pirate 1/1
> When this creature dies, scry 1 and create a Treasure token. (To scry 1, look at the top card of your library. You may put that card on the bottom. A Treasure token is an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P127b** — for `death-trigger` the engine would bring:
**Front Porch Sentries** {1}{B} — Creature — Goblin Soldier 2/2
> When this creature dies, target creature an opponent controls gets -1/-1 until end of turn.

**P127c** — for `tokens` the engine would bring:
**Dying to Serve** {2}{B} — Enchantment
> Whenever you discard one or more cards, create a tapped 2/2 black Zombie creature token. This ability triggers only once each turn.

**P127d** — for `tokens` the engine would bring:
**Revenge of the Rats** {2}{B}{B} — Sorcery
> Create a tapped 1/1 black Rat creature token for each creature card in your graveyard.
> Flashback {2}{B}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P127e** — for `removal` the engine would bring:
**Throttle** {4}{B} — Instant
> Target creature gets -4/-4 until end of turn.

**P127f** — for `removal` the engine would bring:
**Eldrazi Ravager** {5}{C} — Creature — Eldrazi 6/6
> Annihilator 1 (Whenever this creature attacks, defending player sacrifices a permanent of their choice.)
> Sacrifice two Eldrazi: Return this card from your graveyard to your hand.
> Cycling {2} ({2}, Discard this card: Draw a card.)

---

### C128
**Living End**  — Sorcery
> Suspend 3—{2}{B}{B}
> Each player exiles all creature cards from their graveyard, then sacrifices all creatures they control, then puts all cards they exiled this way onto the battlefield.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P128a** — for `graveyard` the engine would bring:
**Cauldron's Gift** {4}{B} — Sorcery
> Adamant — If at least three black mana was spent to cast this spell, mill four cards.
> You may choose a creature card in your graveyard. If you do, return it to the battlefield with an additional +1/+1 counter on it.

**P128b** — for `graveyard` the engine would bring:
**Madame Hydra, Reanimated** {3}{B} — Legendary Creature — Human Horror Villain 2/2
> Menace (This creature can't be blocked except by two or more creatures.)
> Madame Hydra gets +1/+1 for each creature card in your graveyard.
> Whenever Madame Hydra enters or attacks, mill two cards. (Put the top two cards of your library into your graveyard.)

**P128c** — for `discard` the engine would bring:
**Hell Mongrel** {3}{B} — Creature — Nightmare Dog 4/3
> Discard a card: This creature gets +1/+1 until end of turn.
> Madness {2}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P128d** — for `discard` the engine would bring:
**Mask of Memory** {2} — Artifact — Equipment
> Whenever equipped creature deals combat damage to a player, you may draw two cards. If you do, discard a card.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P128e** — for `mill` the engine would bring:
**Underrealm Lich** {3}{B}{G} — Creature — Zombie Elf Shaman 4/3
> If you would draw a card, instead look at the top three cards of your library, then put one into your hand and the rest into your graveyard.
> Pay 4 life: This creature gains indestructible until end of turn. Tap it.

**P128f** — for `mill` the engine would bring:
**Tyvar, Jubilant Brawler** {1}{B}{G} — Legendary Planeswalker — Tyvar
> You may activate abilities of creatures you control as though those creatures had haste.
> +1: Untap up to one target creature.
> −2: Mill three cards, then you may return a creature card with mana value 2 or less from your graveyard to the battlefield.

---

### C129
**Pattern of Rebirth** {3}{G} — Enchantment — Aura
> Enchant creature
> When enchanted creature dies, that creature's controller may search their library for a creature card, put that card onto the battlefield, then shuffle.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P129a** — for `sacrifice` the engine would bring:
**Verdant Command** {1}{G} — Instant
> Choose two —
> • Target player creates two tapped 1/1 green Squirrel creature tokens.
> • Counter target loyalty ability of a planeswalker.
> • Exile target card from a graveyard.
> • Target player gains 3 life.

**P129b** — for `sacrifice` the engine would bring:
**Master of the Wild Hunt** {2}{G}{G} — Creature — Human Shaman 3/3
> At the beginning of your upkeep, create a 2/2 green Wolf creature token.
> {T}: Tap all untapped Wolf creatures you control. Each Wolf tapped this way deals damage equal to its power to target creature. That creature deals damage equal to its power divided as its controller chooses among any number of those Wolves.

**P129c** — for `sac-outlet` the engine would bring:
**Scarland Thrinax** {B}{R}{G} — Creature — Lizard 2/2
> Sacrifice a creature: Put a +1/+1 counter on this creature.

**P129d** — for `sac-outlet` the engine would bring:
**Ravenous Squirrel** {B/G} — Creature — Squirrel 1/1
> Whenever you sacrifice an artifact or creature, put a +1/+1 counter on this creature.
> {1}{B}{G}, Sacrifice an artifact or creature: You gain 1 life and draw a card.

---

### C130
**Buzzard-Wasp Colony** {3}{B} — Creature — Bird Insect 2/2
> Flying
> When this creature enters, you may sacrifice an artifact or creature. If you do, draw a card.
> Whenever another creature you control dies, if it had counters on it, put its counters on this creature.

The engine says it looks for: `sacrifice`, `sac-outlet`, `tokens`, `counters`, `has:card+treasure|food|clues`

**P130a** — for `sacrifice` the engine would bring:
**Rufus Shinra** {1}{W}{B} — Legendary Creature — Human Noble 2/4
> Whenever Rufus Shinra attacks, if you don't control a creature named Darkstar, create Darkstar, a legendary 2/2 white and black Dog creature token.

**P130b** — for `sacrifice` the engine would bring:
**Glimmerlight** {2} — Artifact — Equipment
> When this Equipment enters, create a 1/1 white Glimmer enchantment creature token.
> Equipped creature gets +1/+1.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P130c** — for `counters` the engine would bring:
**Moxite Refinery** {2} — Artifact
> {2}, {T}, Remove X counters from an artifact or creature you control: Choose one. Activate only as a sorcery.
> • Put X charge counters on target artifact.
> • Put X +1/+1 counters on target creature.

**P130d** — for `counters` the engine would bring:
**Armament Corps** {2}{W}{B}{G} — Creature — Human Soldier 4/4
> When this creature enters, distribute two +1/+1 counters among one or two target creatures you control.

**P130e** — for `tokens` the engine would bring:
**Bitterblossom** {1}{B} — Kindred Enchantment — Faerie
> At the beginning of your upkeep, you lose 1 life and create a 1/1 black Faerie Rogue creature token with flying.

**P130f** — for `tokens` the engine would bring:
**Hobbling Zombie** {2}{B} — Creature — Zombie 2/2
> Deathtouch
> When this creature dies, create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)

---

### C131
**Coat of Arms** {5} — Artifact
> Each creature gets +1/+1 for each other creature on the battlefield that shares at least one creature type with it. (For example, if two Goblin Warriors and a Goblin Shaman are on the battlefield, each gets +2/+2.)

The engine says it looks for: `tribe-any`, `tokens`

**P131a** — for `tribe-any` the engine would bring:
**Piru, the Volatile** {2}{R}{R}{W}{W}{B}{B} — Legendary Creature — Elder Dragon 7/7
> Flying, lifelink
> At the beginning of your upkeep, sacrifice Piru unless you pay {R}{W}{B}.
> When Piru dies, it deals 7 damage to each nonlegendary creature.

**P131b** — for `tribe-any` the engine would bring:
**Tyrranax Atrocity** {3}{G}{G} — Creature — Phyrexian Dinosaur 4/4
> Haste
> Toxic 3 (Players dealt combat damage by this creature also get three poison counters.)

**P131c** — for `tokens` the engine would bring:
**Feed the Pack** {5}{G} — Enchantment
> At the beginning of your end step, you may sacrifice a nontoken creature. If you do, create X 2/2 green Wolf creature tokens, where X is the sacrificed creature's toughness.

**P131d** — for `tokens` the engine would bring:
**Quest for the Gravelord** {B} — Enchantment
> Whenever a creature dies, you may put a quest counter on this enchantment.
> Remove three quest counters from this enchantment and sacrifice it: Create a 5/5 black Zombie Giant creature token.

---

### C132
**Great Train Heist** {R} — Instant
> Spree (Choose one or more additional costs.)
> + {2}{R} — Untap all creatures you control. If it's your combat phase, there is an additional combat phase after this phase.
> + {2} — Creatures you control get +1/+0 and gain first strike until end of turn.
> + {R} — Choose target opponent. Whenever a creature you control deals combat damage to that player this turn, create a tapped Treasure token.

The engine says it looks for: `attack-trigger`

**P132a** — for `attack-trigger` the engine would bring:
**Dire Fleet Captain** {B}{R} — Creature — Orc Pirate 2/2
> Whenever this creature attacks, it gets +1/+1 until end of turn for each other attacking Pirate.

**P132b** — for `attack-trigger` the engine would bring:
**Akroan Hoplite** {R}{W} — Creature — Human Soldier 1/2
> Whenever this creature attacks, it gets +X/+0 until end of turn, where X is the number of attacking creatures you control.

---

### C133
**Gifts Ungiven** {3}{U} — Instant
> Search your library for up to four cards with different names and reveal them. Target opponent chooses two of those cards. Put the chosen cards into your graveyard and the rest into your hand. Then shuffle.

The engine says it looks for: `graveyard-ability`, `reanimation`

**P133a** — for `reanimation` the engine would bring:
**Obsessive Stitcher** {1}{U}{B} — Creature — Human Wizard 0/3
> {T}: Draw a card, then discard a card.
> {2}{U}{B}, {T}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield.

**P133b** — for `reanimation` the engine would bring:
**Nicol Bolas, the Ravager // Nicol Bolas, the Arisen** {1}{U}{B}{R} — Legendary Creature — Elder Dragon // Legendary Planeswalker — Bolas 4/4
> Flying
> When Nicol Bolas enters, each opponent discards a card.
> {4}{U}{B}{R}: Exile Nicol Bolas, then return him to the battlefield transformed under his owner's control. Activate only as a sorcery. // +2: Draw two cards.
> −3: Nicol Bolas deals 10 damage to target creature or planeswalker.
> −4: Put target creature or planeswalker card from a graveyard onto the battlefield under your control.
> −12: Exile all but the bottom card of target player's library.

**P133c** — for `graveyard-ability` the engine would bring:
**Uchbenbak, the Great Mistake** {3}{U}{B} — Legendary Creature — Skeleton Horror 6/4
> Vigilance, menace
> Descend 8 — {4}{U}{B}: Return this card from your graveyard to the battlefield with a finality counter on it. Activate only if there are eight or more permanent cards in your graveyard and only as a sorcery. (If a creature with a finality counter on it would die, exile it instead.)

**P133d** — for `graveyard-ability` the engine would bring:
**Ureni's Rebuff** {1}{U} — Sorcery
> Return target creature to its owner's hand.
> Harmonize {5}{U} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

---

### C134
**Shilgengar, Sire of Famine** {3}{B}{B} — Legendary Creature — Elder Demon 6/6
> Flying
> Sacrifice another creature: Create a Blood token. If you sacrificed an Angel this way, create a number of Blood tokens equal to its toughness instead.
> {W/B}{W/B}{W/B}, Sacrifice six Blood tokens: Return each creature card from your graveyard to the battlefield with a finality counter on it. Those creatures are Vampires in addition to their other types.

The engine says it looks for: `death-trigger`, `tokens`, `tribe-angel`

**P134a** — for `tokens` the engine would bring:
**Thraben Doomsayer** {1}{W}{W} — Creature — Human Cleric 2/2
> {T}: Create a 1/1 white Human creature token.
> Fateful hour — As long as you have 5 or less life, other creatures you control get +2/+2.

**P134b** — for `tokens` the engine would bring:
**Nomads' Assembly** {4}{W}{W} — Sorcery
> Create a 1/1 white Kor Soldier creature token for each creature you control.
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

**P134c** — for `death-trigger` the engine would bring:
**Conclave Cavalier** {G}{G}{W}{W} — Creature — Centaur Knight 4/4
> Vigilance
> When this creature dies, create two 2/2 green and white Elf Knight creature tokens with vigilance.

**P134d** — for `death-trigger` the engine would bring:
**Undying Beast** {3}{B} — Creature — Beast 3/2
> When this creature dies, put it on top of its owner's library.

**P134e** — for `tribe-angel` the engine would bring:
**Flock Impostor** {2}{W} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> Flash
> Flying
> When this creature enters, return up to one other target creature you control to its owner's hand.

**P134f** — for `tribe-angel` the engine would bring:
**Sigarda, Heron's Grace** {3}{G}{W} — Legendary Creature — Angel 4/5
> Flying
> You and Humans you control have hexproof.
> {2}, Exile a card from your graveyard: Create a 1/1 white Human Soldier creature token.

---

### C135
**Ertha Jo, Frontier Mentor** {2}{R}{W} — Legendary Creature — Kor Advisor 2/4
> When Ertha Jo enters, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."
> Whenever you activate an ability that targets a creature or player, copy that ability. You may choose new targets for the copy.

The engine says it looks for: `activated-ability`, `tap-ability`

**P135a** — for `activated-ability` the engine would bring:
**Arctic Aven** {2}{U} — Creature — Bird Wizard 2/1
> Flying
> This creature gets +1/+1 as long as you control a Plains.
> {W}: This creature gains lifelink until end of turn. (Damage dealt by this creature also causes you to gain that much life.)

**P135b** — for `activated-ability` the engine would bring:
**Greasewrench Goblin** {R} — Creature — Goblin Artificer 2/1
> Exhaust — {2}{R}: Discard up to two cards, then draw that many cards. Put a +1/+1 counter on this creature. (Activate each exhaust ability only once.)

**P135c** — for `tap-ability` the engine would bring:
**Crowd of True Believers** {W} — Creature — Human Citizen 1/2
> {T}: Target creature you control that's attacking alone gets +1/+0 until end of turn. You gain 1 life.

**P135d** — for `tap-ability` the engine would bring:
**Raccoon Rallier** {1}{R} — Creature — Raccoon Bard 2/2
> {T}: Target creature you control gains haste until end of turn. Activate only as a sorcery.

---

### C136
**Rescue Retriever** {3}{W}{W} — Creature — Dog Soldier 3/3
> Flash
> When this creature enters, put a +1/+1 counter on each other Soldier you control.
> Prevent all damage that would be dealt to other attacking Soldiers you control.

The engine says it looks for: `tribe-soldier`

**P136a** — for `tribe-soldier` the engine would bring:
**Brightspear Zealot** {2}{W} — Creature — Human Soldier 2/4
> Vigilance
> This creature gets +2/+0 as long as you've cast two or more spells this turn.

**P136b** — for `tribe-soldier` the engine would bring:
**Militia's Pride** {1}{W} — Kindred Enchantment — Kithkin
> Whenever a nontoken creature you control attacks, you may pay {W}. If you do, create a 1/1 white Kithkin Soldier creature token that's tapped and attacking.

---

### C137
**Broadside Bombardiers** {2}{R} — Creature — Goblin Pirate 2/2
> Menace, haste
> Boast — Sacrifice another creature or artifact: This creature deals damage equal to 2 plus the sacrificed permanent's mana value to any target. (Activate only if this creature attacked this turn and only once each turn.)

The engine says it looks for: `death-trigger`, `tokens`, `artifacts`

**P137a** — for `tokens` the engine would bring:
**News Helicopter** {3} — Artifact Creature — Construct 1/1
> Flying
> When this creature enters, create a 1/1 green and white Human Citizen creature token.

**P137b** — for `tokens` the engine would bring:
**Mardu Ascendancy** {R}{W}{B} — Enchantment
> Whenever a nontoken creature you control attacks, create a 1/1 red Goblin creature token that's tapped and attacking.
> Sacrifice this enchantment: Creatures you control get +0/+3 until end of turn.

**P137c** — for `death-trigger` the engine would bring:
**Clone Shell** {5} — Artifact Creature — Shapeshifter 2/2
> Imprint — When this creature enters, look at the top four cards of your library, exile one face down, then put the rest on the bottom of your library in any order.
> When this creature dies, turn the exiled card face up. If it's a creature card, put it onto the battlefield under your control.

**P137d** — for `death-trigger` the engine would bring:
**Colossus of the Blood Age** {4}{R}{W} — Artifact Creature — Construct 6/6
> When this creature enters, it deals 3 damage to each opponent and you gain 3 life.
> When this creature dies, discard any number of cards, then draw that many cards plus one.

**P137e** — for `artifacts` the engine would bring:
**Carnelian Orb of Dragonkind** {2}{R} — Artifact
> {T}: Add {R}. If that mana is spent on a Dragon creature spell, it gains haste until end of turn.

**P137f** — for `artifacts` the engine would bring:
**Foreboding Statue // Forsaken Thresher** {3} — Artifact Creature — Construct // Artifact Creature — Construct 1/2
> {T}: Add one mana of any color. Put an omen counter on this creature.
> At the beginning of your end step, if there are three or more omen counters on this creature, untap it, then transform it. // At the beginning of your first main phase, add one mana of any color.

---

### C138
**Alela, Artful Provocateur** {1}{W}{U}{B} — Legendary Creature — Faerie Warlock 2/3
> Flying, deathtouch, lifelink
> Other creatures you control with flying get +1/+0.
> Whenever you cast an artifact or enchantment spell, create a 1/1 blue Faerie creature token with flying.

The engine says it looks for: `artifacts`, `enchantments`, `fliers`

**P138a** — for `enchantments` the engine would bring:
**De-evolve** {1}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets -4/-0, can't block, and is a Salamander. (It loses all other creature types.)
> Threshold — At the beginning of each upkeep, if there are seven or more cards in your graveyard, exile enchanted creature.

**P138b** — for `enchantments` the engine would bring:
**Skywise Teachings** {3}{U} — Enchantment
> Whenever you cast a noncreature spell, you may pay {1}{U}. If you do, create a 2/2 blue Djinn Monk creature token with flying.

**P138c** — for `fliers` the engine would bring:
**Iron Man, Futurist Paragon** {4}{U}{U} — Legendary Artifact Creature — Human Hero 5/5
> Flying
> At the beginning of combat on your turn, target artifact or creature becomes an artifact creature with base power and toughness 5/5 and gains flying.

**P138d** — for `fliers` the engine would bring:
**Voice of the Provinces** {4}{W}{W} — Creature — Angel 3/3
> Flying
> When this creature enters, create a 1/1 white Human creature token.

**P138e** — for `artifacts` the engine would bring:
**Metalhead** {4}{U} — Legendary Artifact Creature — Robot Turtle 4/4
> When Metalhead enters, return up to one other target artifact or creature to its owner's hand.
> {R}, Sacrifice another artifact: Put a +1/+1 counter on Metalhead. He gains menace and haste until end of turn.

**P138f** — for `artifacts` the engine would bring:
**Darksteel Reactor** {4} — Artifact
> Indestructible (Effects that say "destroy" don't destroy this artifact.)
> At the beginning of your upkeep, you may put a charge counter on this artifact.
> When this artifact has twenty or more charge counters on it, you win the game.

---

### C139
**Forging the Tyrite Sword** {1}{R}{W} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I, II — Create a Treasure token.
> III — Search your library for a card named Halvar, God of Battle or an Equipment card, reveal it, put it into your hand, then shuffle.

The engine says it looks for: `equipment`, `card:Halvar,_God_of_Battle`

**P139a** — for `card:Halvar,_God_of_Battle` the engine would bring:
**Halvar, God of Battle // Sword of the Realms** {2}{W}{W} — Legendary Creature — God // Legendary Artifact — Equipment 4/4
> Creatures you control that are enchanted or equipped have double strike.
> At the beginning of each combat, you may attach target Aura or Equipment attached to a creature you control to target creature you control. // Equipped creature gets +2/+0 and has vigilance.
> Whenever equipped creature dies, return it to its owner's hand.
> Equip {1}{W}

**P139c** — for `equipment` the engine would bring:
**Doc Ock's Tentacles** {1} — Artifact — Equipment
> Whenever a creature you control with mana value 5 or greater enters, you may attach this Equipment to it.
> Equipped creature gets +4/+4.
> Equip {5}

**P139d** — for `equipment` the engine would bring:
**Gorgon's Head** {1} — Artifact — Equipment
> Equipped creature has deathtouch.
> Equip {2}

---

### C140
**Hellkite Hatchling** {2}{R}{G} — Creature — Dragon 2/2
> Devour 1 (As this creature enters, you may sacrifice any number of creatures. It enters with that many +1/+1 counters on it.)
> This creature has flying and trample if it devoured a creature.

The engine says it looks for: `sacrifice`, `tokens`, `death-trigger`

**P140a** — for `sacrifice` the engine would bring:
**Jolene, Plundering Pugilist** {1}{R}{G} — Legendary Creature — Human Mercenary 4/2
> Whenever you attack with one or more creatures with power 4 or greater, create a Treasure token.
> {1}{R}, Sacrifice a Treasure: Jolene deals 1 damage to any target.

**P140b** — for `sacrifice` the engine would bring:
**Ghired's Belligerence** {X}{R}{R} — Sorcery
> Ghired's Belligerence deals X damage divided as you choose among any number of target creatures. Whenever a creature dealt damage this way dies this turn, populate. (Create a token that's a copy of a creature token you control.)

**P140c** — for `death-trigger` the engine would bring:
**Steampath Charger** {1}{R} — Creature — Lizard Warlock 2/1
> Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
> When this creature dies, it deals 1 damage to target player.

**P140d** — for `death-trigger` the engine would bring:
**Grakmaw, Skyclave Ravager** {1}{B}{G} — Legendary Creature — Hydra Horror 0/0
> Grakmaw enters with three +1/+1 counters on it.
> Whenever another creature you control dies, if it had a +1/+1 counter on it, put a +1/+1 counter on Grakmaw.
> When Grakmaw dies, create an X/X black and green Hydra creature token, where X is the number of +1/+1 counters on Grakmaw.

**P140e** — for `tokens` the engine would bring:
**Kyoshi Battle Fan** {2} — Artifact — Equipment
> When this Equipment enters, create a 1/1 white Ally creature token, then attach this Equipment to it.
> Equipped creature gets +1/+0.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P140f** — for `tokens` the engine would bring:
**Lorehold Excavation** {R}{W} — Enchantment
> At the beginning of your end step, mill a card. If a land card was milled this way, you gain 1 life. Otherwise, this enchantment deals 1 damage to each opponent. (To mill a card, put the top card of your library into your graveyard.)
> {5}, Exile a creature card from your graveyard: Create a tapped 3/2 red and white Spirit creature token.

---

### C141
**Gravelgill Axeshark** {4}{U/B} — Creature — Merfolk Soldier 3/3
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

The engine says it looks for: `sac-outlet`

**P141a** — for `sac-outlet` the engine would bring:
**Corpse Traders** {3}{B} — Creature — Human Rogue 3/3
> {2}{B}, Sacrifice a creature: Target opponent reveals their hand. You choose a card from it. That player discards that card. Activate only as a sorcery.

**P141b** — for `sac-outlet` the engine would bring:
**Scrounge for Eternity** {2}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Return target creature or Spacecraft card with mana value 5 or less from your graveyard to the battlefield. Then create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")

---

### C142
**Ravenous Amulet** {2} — Artifact
> {1}, {T}, Sacrifice a creature: Draw a card and put a soul counter on this artifact. Activate only as a sorcery.
> {4}, {T}, Sacrifice this artifact: Each opponent loses life equal to the number of soul counters on this artifact.

The engine says it looks for: `death-trigger`, `tokens`

**P142a** — for `death-trigger` the engine would bring:
**Fireblade Charger** {R} — Creature — Goblin Warrior 1/1
> As long as this creature is equipped, it has haste.
> When this creature dies, it deals damage equal to its power to any target.

**P142b** — for `death-trigger` the engine would bring:
**Citywatch Sphinx** {5}{U} — Creature — Sphinx 5/4
> Flying
> When this creature dies, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P142c** — for `tokens` the engine would bring:
**Hunted Witness** {W} — Creature — Human 1/1
> When this creature dies, create a 1/1 white Soldier creature token with lifelink.

**P142d** — for `tokens` the engine would bring:
**Tolsimir Wolfblood** {4}{G}{W} — Legendary Creature — Elf Warrior 3/4
> Other green creatures you control get +1/+1.
> Other white creatures you control get +1/+1.
> {T}: Create Voja, a legendary 2/2 green and white Wolf creature token.

---

### C143
**Slickshot Show-Off** {1}{R} — Creature — Bird Wizard 1/2
> Flying, haste
> Whenever you cast a noncreature spell, this creature gets +2/+0 until end of turn.
> Plot {1}{R} (You may pay {1}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `noncreature`, `plot`

**P143a** — for `plot` the engine would bring:
**Longhorn Sharpshooter** {2}{R} — Creature — Minotaur Rogue 3/3
> Reach
> When this card becomes plotted, it deals 2 damage to any target.
> Plot {3}{R} (You may pay {3}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P143b** — for `plot` the engine would bring:
**Brimstone Roundup** {1}{R} — Enchantment
> Whenever you cast your second spell each turn, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."
> Plot {2}{R} (You may pay {2}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P143c** — for `noncreature` the engine would bring:
**Gruul Charm** {R}{G} — Instant
> Choose one —
> • Creatures without flying can't block this turn.
> • Gain control of all permanents you own.
> • Gruul Charm deals 3 damage to each creature with flying.

**P143d** — for `noncreature` the engine would bring:
**Clout of the Dominus** {U/R} — Enchantment — Aura
> Enchant creature
> As long as enchanted creature is blue, it gets +1/+1 and has shroud. (It can't be the target of spells or abilities.)
> As long as enchanted creature is red, it gets +1/+1 and has haste.

---

### C144
**Oil-Gorger Troll** {3}{G}{G} — Creature — Phyrexian Troll Warrior 3/4
> When this creature enters, you gain 3 life. Then if you control a permanent with an oil counter on it, draw a card.

The engine says it looks for: `oil`

**P144a** — for `oil` the engine would bring:
**Rustvine Cultivator** {G} — Creature — Phyrexian Elf Druid 1/2
> {T}: Put an oil counter on this creature.
> {T}, Remove an oil counter from this creature: Untap target land.

**P144b** — for `oil` the engine would bring:
**Atraxa's Skitterfang** {3} — Artifact Creature — Phyrexian Insect 2/2
> This creature enters with three oil counters on it.
> At the beginning of combat on your turn, you may remove an oil counter from this creature. When you do, target creature you control gains your choice of flying, vigilance, deathtouch, or lifelink until end of turn.

---

### C145
**Firion, Wild Rose Warrior** {2}{R} — Legendary Creature — Human Rebel Warrior 3/3
> Equipped creatures you control have haste.
> Whenever a nontoken Equipment you control enters, create a token that's a copy of it, except it has "This Equipment's equip abilities cost {2} less to activate." Sacrifice that token at the beginning of the next upkeep.

The engine says it looks for: `equipment`

**P145a** — for `equipment` the engine would bring:
**Meteoric Mace** {4}{R}{R} — Artifact — Equipment
> Equipped creature gets +4/+0 and has trample.
> Equip {4}
> Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)

**P145b** — for `equipment` the engine would bring:
**Goblin Morningstar** {1}{R} — Artifact — Equipment
> Equipped creature gets +1/+0 and has trample.
> Equip {1}{R}
> When this Equipment enters, roll a d20.
> 1—9 | Create a 1/1 red Goblin creature token.
> 10—20 | Create a 1/1 red Goblin creature token, then attach this Equipment to it.

---

### C146
**Cloistered Telepath** {1}{U} — Creature — Talosian Advisor 2/1
> Flash
> When this creature enters, draw a card, then discard a card.

The engine says it looks for: `graveyard-ability`

**P146a** — for `graveyard-ability` the engine would bring:
**Adéwalé, Breaker of Chains** {1}{U}{B} — Legendary Creature — Human Assassin Pirate 4/1
> When Adéwalé enters, reveal the top six cards of your library. Put an Assassin, Pirate, or Vehicle card from among them into your hand and the rest on the bottom of your library in a random order.
> Whenever a Vehicle you control deals combat damage to a player, you may return this card from your graveyard to your hand.

**P146b** — for `graveyard-ability` the engine would bring:
**Sleep of the Dead** {U} — Sorcery
> Tap target creature. It doesn't untap during its controller's next untap step.
> Escape—{2}{U}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

---

### C147
**Aragorn and Arwen, Wed** {4}{G}{W} — Legendary Creature — Human Elf Noble 3/6
> Vigilance
> Whenever Aragorn and Arwen enters or attacks, put a +1/+1 counter on each other creature you control. You gain 1 life for each other creature you control.

The engine says it looks for: `tokens`

**P147a** — for `tokens` the engine would bring:
**Lluwen, Imperfect Naturalist** {B/G}{B/G} — Legendary Creature — Elf Druid 1/3
> When Lluwen enters, mill four cards, then you may put a creature or land card from among the milled cards on top of your library.
> {2}{B/G}{B/G}{B/G}, {T}, Discard a land card: Create a 1/1 black and green Worm creature token for each land card in your graveyard.

**P147b** — for `tokens` the engine would bring:
**Dino DNA** {1} — Artifact
> Imprint — {1}, {T}: Exile target creature card from a graveyard. Activate only as a sorcery.
> {6}: Create a token that's a copy of target creature card exiled with this artifact, except it's a 6/6 green Dinosaur creature with trample. Activate only as a sorcery.

---

### C148
**Automated Artificer** {2} — Artifact Creature — Artificer 1/3
> {T}: Add {C}. Spend this mana only to activate an ability or cast an artifact spell.

The engine says it looks for: `artifacts`

**P148a** — for `artifacts` the engine would bring:
**Goring Warplow** {6} — Artifact Creature — Construct 5/4
> Prototype {1}{B} — 1/1 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
> Deathtouch

**P148b** — for `artifacts` the engine would bring:
**Voyager Quickwelder** {2}{W} — Artifact Creature — Robot Artificer 2/4
> Artifact spells you cast cost {1} less to cast.

---

### C149
**Cut // Ribbons** {1}{R} // {X}{B}{B} — Sorcery // Sorcery
> Cut deals 4 damage to target creature. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Each opponent loses X life.

The engine says it looks for: `discard`, `mill`

**P149a** — for `discard` the engine would bring:
**Thunderhead Gunner** {4}{R} — Creature — Shark Pirate 4/5
> Reach
> Discard a card: Draw a card. Activate only as a sorcery and only once each turn.

**P149b** — for `discard` the engine would bring:
**Flaring Cinder** {1}{U/R}{U/R} — Creature — Elemental Sorcerer 3/2
> When this creature enters and whenever you cast a spell with mana value 4 or greater, you may discard a card. If you do, draw a card.

**P149c** — for `mill` the engine would bring:
**Stirring Honormancer** {2}{W}{W/B}{B} — Creature — Rhino Bard 4/5
> When this creature enters, look at the top X cards of your library, where X is the number of creatures you control. Put one of those cards into your hand and the rest into your graveyard.

**P149d** — for `mill` the engine would bring:
**Flayed One** {2}{B} — Artifact Creature — Necron 4/1
> Lifelink
> Flesh Flayer — When this creature enters, mill three cards.

---

### C150
**Favor of the Overbeing** {1}{G/U} — Enchantment — Aura
> Enchant creature
> As long as enchanted creature is green, it gets +1/+1 and has vigilance.
> As long as enchanted creature is blue, it gets +1/+1 and has flying.

The engine says it looks for: `saboteur`

**P150a** — for `saboteur` the engine would bring:
**Sure-Footed Infiltrator** {3}{U} — Creature — Merfolk Rogue 2/3
> Tap another untapped Rogue you control: This creature can't be blocked this turn.
> Whenever this creature deals combat damage to a player, draw a card.

**P150b** — for `saboteur` the engine would bring:
**Geordi La Forge, Innovator** {2}{U} — Legendary Creature — Human Artificer 2/3
> Geordi La Forge can't be blocked if you control a Spacecraft.
> Whenever Geordi La Forge deals combat damage to a player, draw a card.

---

### C151
**Kemba, Kha Enduring** {1}{W} — Legendary Creature — Cat Cleric 2/2
> Whenever Kemba or another Cat you control enters, attach up to one target Equipment you control to that creature.
> Equipped creatures you control get +1/+1.
> {3}{W}{W}: Create a 2/2 white Cat creature token.

The engine says it looks for: `equipment`, `tribe-cat`

**P151a** — for `tribe-cat` the engine would bring:
**Loam Lion** {W} — Creature — Cat 1/1
> This creature gets +1/+2 as long as you control a Forest.

**P151b** — for `tribe-cat` the engine would bring:
**Arahbo, the First Fang** {2}{W} — Legendary Creature — Cat Avatar 2/2
> Other Cats you control get +1/+1.
> Whenever Arahbo or another nontoken Cat you control enters, create a 1/1 white Cat creature token.

**P151c** — for `equipment` the engine would bring:
**Hedgewitch's Mask** {W} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Equipped creature can't be blocked by creatures with power 4 or greater.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P151d** — for `equipment` the engine would bring:
**Infested Fleshcutter** {1}{W} — Artifact — Equipment
> Equipped creature gets +2/+0.
> Whenever equipped creature attacks, create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block." (Players dealt combat damage by it also get a poison counter.)
> Equip {2}{W}

---

### C152
**Contract Hero** {2}{R} — Creature — Human Mercenary Hero 2/3
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Whenever this creature attacks, you may sacrifice an artifact or discard a card. If you do, this creature gets +2/+0 until end of turn.

The engine says it looks for: `artifacts`, `sacrifice`, `graveyard-ability`, `has:card+treasure|food|clues`

**P152a** — for `has:card+treasure|food|clues` the engine would bring:
**Fire Nation Warship** {3} — Artifact — Vehicle 4/4
> Reach
> When this Vehicle dies, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P152b** — for `has:card+treasure|food|clues` the engine would bring:
**Wily Goblin** {R}{R} — Creature — Goblin Pirate 1/1
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P152c** — for `artifacts` the engine would bring:
**Jar of Eyeballs** {3} — Artifact
> Whenever a creature you control dies, put two eyeball counters on this artifact.
> {3}, {T}, Remove all eyeball counters from this artifact: Look at the top X cards of your library, where X is the number of eyeball counters removed this way. Put one of them into your hand and the rest on the bottom of your library in any order.

**P152d** — for `artifacts` the engine would bring:
**Bubbling Cauldron** {2} — Artifact
> {1}, {T}, Sacrifice a creature: You gain 4 life.
> {1}, {T}, Sacrifice a creature named Festering Newt: Each opponent loses 4 life. You gain life equal to the life lost this way.

**P152e** — for `graveyard-ability` the engine would bring:
**Tasha Yar, Out of Time** {1}{R} — Legendary Creature — Human Officer 2/1
> Haste
> When Tasha Yar dies, exile the top card of your library. Until the end of your next turn, you may play that card.
> {2}{R}, Exile this card from your graveyard: Create a token that's a copy of this card. Sacrifice it at the beginning of the next end step. Activate only as a sorcery.

**P152f** — for `graveyard-ability` the engine would bring:
**Detective's Phoenix** {2}{R} — Enchantment Creature — Phoenix 2/2
> Bestow—{R}, Collect evidence 6. (To pay this bestow cost, pay {R} and exile cards with total mana value 6 or greater from your graveyard.)
> Flying, haste
> Enchanted creature gets +2/+2 and has flying and haste.
> You may cast this card from your graveyard using its bestow ability.

---

### C153
**Ulasht, the Hate Seed** {2}{R}{G} — Legendary Creature — Hellion Hydra 0/0
> Ulasht enters with a +1/+1 counter on it for each other red creature you control and a +1/+1 counter on it for each other green creature you control.
> {1}, Remove a +1/+1 counter from Ulasht: Choose one —
> • Ulasht deals 1 damage to target creature.
> • Create a 1/1 green Saproling creature token.

The engine says it looks for: `has:creature+red`, `has:creature+green`

**P153a** — for `has:creature+red` the engine would bring:
**Skirk Commando** {1}{R}{R} — Creature — Goblin 2/1
> Whenever this creature deals combat damage to a player, you may have it deal 2 damage to target creature that player controls.
> Morph {2}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P153b** — for `has:creature+red` the engine would bring:
**Gruul Guildmage** {R/G}{R/G} — Creature — Human Shaman 2/2
> ({R/G} can be paid with either {R} or {G}.)
> {3}{R}, Sacrifice a land: This creature deals 2 damage to target player or planeswalker.
> {3}{G}: Target creature gets +2/+2 until end of turn.

**P153c** — for `has:creature+green` the engine would bring:
**Sarinth Steelseeker** {1}{G} — Creature — Human Artificer Scout 1/2
> Whenever an artifact you control enters, look at the top card of your library. If it's a land card, you may reveal it and put it into your hand. If you don't put the card into your hand, you may put it into your graveyard.

**P153d** — for `has:creature+green` the engine would bring:
**Spined Sliver** {R}{G} — Creature — Sliver 2/2
> Whenever a Sliver becomes blocked, that Sliver gets +1/+1 until end of turn for each creature blocking it.

---

### C154
**Tezzeret, Master of the Bridge** {4}{U}{B} — Legendary Planeswalker — Tezzeret
> Creature and planeswalker spells you cast have affinity for artifacts. (They cost {1} less to cast for each artifact you control.)
> +2: Tezzeret deals X damage to each opponent, where X is the number of artifacts you control. You gain X life.
> −3: Return target artifact card from your graveyard to your hand.
> −8: Exile the top ten cards of your library. Put all artifact cards from among them onto the battlefield.

The engine says it looks for: `artifacts`, `graveyard`

**P154a** — for `artifacts` the engine would bring:
**Magitek Scythe** {4} — Artifact — Equipment
> A Test of Your Reflexes! — When this Equipment enters, you may attach it to target creature you control. If you do, that creature gains first strike until end of turn and must be blocked this turn if able.
> Equipped creature gets +2/+1.
> Equip {2}

**P154b** — for `artifacts` the engine would bring:
**Bomat Bazaar Barge** {4} — Artifact — Vehicle 5/5
> When this Vehicle enters, draw a card.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P154c** — for `graveyard` the engine would bring:
**Surge Mare** {U}{U} — Creature — Horse Fish 0/5
> This creature can't be blocked by green creatures.
> Whenever this creature deals damage to an opponent, you may draw a card. If you do, discard a card.
> {1}{U}: This creature gets +2/-2 until end of turn.

**P154d** — for `graveyard` the engine would bring:
**Osseous Sticktwister** {1}{B} — Artifact Creature — Scarecrow 2/2
> Lifelink
> Delirium — At the beginning of your end step, if there are four or more card types among cards in your graveyard, each opponent may sacrifice a nonland permanent of their choice or discard a card. Then this creature deals damage equal to its power to each opponent who didn't sacrifice a permanent or discard a card this way.

---

### C155
**Aerith Gainsborough** {2}{W} — Legendary Creature — Human Cleric 2/2
> Lifelink
> Whenever you gain life, put a +1/+1 counter on Aerith Gainsborough.
> When Aerith Gainsborough dies, put X +1/+1 counters on each legendary creature you control, where X is the number of +1/+1 counters on Aerith Gainsborough.

The engine says it looks for: `lifegain`, `sac-outlet`

**P155a** — for `sac-outlet` the engine would bring:
**Bound by Moonsilver** {2}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't attack, block, or transform.
> Sacrifice another permanent: Attach this Aura to target creature. Activate only as a sorcery and only once each turn.

**P155b** — for `sac-outlet` the engine would bring:
**Phyrexian Altar** {3} — Artifact
> Sacrifice a creature: Add one mana of any color.

**P155c** — for `lifegain` the engine would bring:
**Clay-Fired Bricks // Cosmium Kiln** {1}{W} — Artifact // Artifact
> When this artifact enters, search your library for a basic Plains card, reveal it, put it into your hand, then shuffle. You gain 2 life.
> Craft with artifact {5}{W}{W} ({5}{W}{W}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // When this artifact enters, create two 1/1 colorless Gnome artifact creature tokens.
> Creatures you control get +1/+1.

**P155d** — for `lifegain` the engine would bring:
**Ruin-Lurker Bat** {W} — Creature — Bat 1/1
> Flying, lifelink
> At the beginning of your end step, if you descended this turn, scry 1. (You descended if a permanent card was put into your graveyard from anywhere.)

---

### C156
**Phoenix Fleet Airship** {2}{B}{B} — Artifact — Vehicle 4/4
> Flying
> At the beginning of your end step, if you sacrificed a permanent this turn, create a token that's a copy of this Vehicle.
> As long as you control eight or more permanents named Phoenix Fleet Airship, this Vehicle is an artifact creature.
> Crew 1

The engine says it looks for: `sacrifice`, `card:Phoenix_Fleet_Airship`, `sac-outlet`, `food`

**P156a** — for `food` the engine would bring:
**Bake into a Pie** {2}{B}{B} — Instant
> Destroy target creature. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P156b** — for `food` the engine would bring:
**Shelob's Ambush** {B} — Instant
> Target creature gets +1/+2 and gains deathtouch until end of turn. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

(no card in the pool supplies `card:Phoenix_Fleet_Airship`)

**P156e** — for `sacrifice` the engine would bring:
**Chief Warg's Company** {1}{B}{G} — Creature — Wolf 5/3
> Trample
> This creature can't attack unless you control two or more other Wolves.
> At the beginning of your upkeep, create a 2/2 green Wolf creature token.

**P156f** — for `sacrifice` the engine would bring:
**Iron Apprentice** {1} — Artifact Creature — Construct 0/0
> This creature enters with a +1/+1 counter on it.
> When this creature dies, if it had counters on it, put those counters on target creature you control.

---

### C157
**Paragon of Open Graves** {3}{B} — Creature — Skeleton Warrior 2/2
> Other black creatures you control get +1/+1.
> {2}{B}, {T}: Another target black creature you control gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy it.)

The engine says it looks for: `has:creature+black`

**P157a** — for `has:creature+black` the engine would bring:
**Acolyte of Affliction** {2}{B}{G} — Creature — Human Cleric 2/3
> When this creature enters, mill two cards, then you may return a permanent card from your graveyard to your hand.

**P157b** — for `has:creature+black` the engine would bring:
**Sly Requisitioner** {4}{B} — Creature — Human Artificer 2/2
> Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
> Whenever a nontoken artifact you control is put into a graveyard from the battlefield, create a 1/1 colorless Servo artifact creature token.

---

### C158
**Storm, Force of Nature** {1}{G}{U}{R} — Legendary Creature — Mutant Hero 3/4
> Flying, vigilance
> Ceaseless Tempest — Whenever Storm deals combat damage to a player, the next instant or sorcery spell you cast this turn has storm. (When you cast it, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

The engine says it looks for: `spells`

**P158a** — for `spells` the engine would bring:
**Ponder** {U} — Sorcery
> Look at the top three cards of your library, then put them back in any order. You may shuffle.
> Draw a card.

**P158b** — for `spells` the engine would bring:
**Sudden Storm** {3}{U} — Instant
> Tap up to two target creatures. Those creatures don't untap during their controllers' next untap steps. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

---

### C159
**This Town Ain't Big Enough** {4}{U} — Instant
> This spell costs {3} less to cast if it targets a permanent you control.
> Return up to two target nonland permanents to their owners' hands.

The engine says it looks for: `etb`

**P159a** — for `etb` the engine would bring:
**Whisper Agent** {1}{U/B}{U/B} — Creature — Human Rogue 3/2
> Flash
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P159b** — for `etb` the engine would bring:
**Automatic Librarian** {3} — Artifact Creature — Construct 3/2
> When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

---

### C160
**Saruman the White** {4}{U} — Legendary Creature — Avatar Wizard 4/4
> Ward {2}
> Whenever you cast your second spell each turn, amass Orcs 2. (Put two +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

The engine says it looks for: `second-spell`

**P160a** — for `second-spell` the engine would bring:
**Scatter Ray** {1}{U} — Instant
> Counter target artifact or creature spell unless its controller pays {4}.

**P160b** — for `second-spell` the engine would bring:
**Wild Unraveling** {U}{U} — Instant
> As an additional cost to cast this spell, blight 2 or pay {1}. (To blight 2, put two -1/-1 counters on a creature you control.)
> Counter target spell.

---

### C161
**Loki Laufeyson** {1}{R} — Legendary Creature — God Sorcerer Villain 2/1
> {1}, {T}: When you next cast an instant or sorcery spell with mana value less than or equal to Loki's power this turn, copy that spell. You may choose new targets for the copy.
> Power-up — {4}{R}: Put two +1/+1 counters on Loki. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

The engine says it looks for: `spells`, `second-spell`

**P161a** — for `second-spell` the engine would bring:
**Galvanize** {1}{R} — Instant
> Galvanize deals 3 damage to target creature. If you've drawn two or more cards this turn, Galvanize deals 5 damage to that creature instead.

**P161b** — for `second-spell` the engine would bring:
**Reckless Rage** {R} — Instant
> Reckless Rage deals 4 damage to target creature you don't control and 2 damage to target creature you control.

**P161c** — for `spells` the engine would bring:
**Twinned Vision** {1}{U/R} — Instant
> Draw a card. If this spell wasn't cast from your hand, draw two cards instead.
> Flashback—{1}{U/R}{U/R}, Discard a card. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P161d** — for `spells` the engine would bring:
**Volcanic Hammer** {1}{R} — Sorcery
> Volcanic Hammer deals 3 damage to any target.

---

### C162
**Blacksnag Buzzard** {2}{B} — Creature — Bird 2/1
> Flying
> This creature enters with a +1/+1 counter on it if a creature died this turn.
> Plot {1}{B} (You may pay {1}{B} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `plot`, `sac-outlet`

**P162a** — for `plot` the engine would bring:
**Pitiless Carnage** {3}{B} — Sorcery
> Sacrifice any number of permanents you control, then draw that many cards.
> Plot {1}{B}{B} (You may pay {1}{B}{B} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P162b** — for `plot` the engine would bring:
**Unscrupulous Contractor** {2}{B} — Creature — Human Assassin 3/2
> When this creature enters, you may sacrifice a creature. When you do, target player draws two cards and loses 2 life.
> Plot {2}{B} (You may pay {2}{B} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P162c** — for `sac-outlet` the engine would bring:
**Sidequest: Hunt the Mark // Yiazmat, Ultimate Mark** {3}{B}{B} — Enchantment // Legendary Creature — Dragon
> When this enchantment enters, destroy up to one target creature.
> At the beginning of your end step, if a creature died under an opponent's control this turn, create a Treasure token. Then if you control three or more Treasures, transform this enchantment. // {1}{B}, Sacrifice another creature or artifact: Yiazmat gains indestructible until end of turn. Tap it.

**P162d** — for `sac-outlet` the engine would bring:
**Krav, the Unredeemed** {4}{B} — Legendary Creature — Demon 3/3
> Partner with Regna, the Redeemer (When this creature enters, target player may put Regna into their hand from their library, then shuffle.)
> {B}, Sacrifice X creatures: Target player draws X cards and gains X life. Put X +1/+1 counters on Krav.

---

### C163
**Ugin, the Ineffable** {6} — Legendary Planeswalker — Ugin
> Colorless spells you cast cost {2} less to cast.
> +1: Exile the top card of your library face down and look at it. Create a 2/2 colorless Spirit creature token. When that token leaves the battlefield, put the exiled card into your hand.
> −3: Destroy target permanent that's one or more colors.

The engine says it looks for: `colorless`

**P163a** — for `colorless` the engine would bring:
**Cybership** {6} — Artifact — Vehicle 8/8
> Flying
> Whenever this Vehicle deals combat damage to a player, put the top two cards of that player's library onto the battlefield face down under your control. They're 2/2 Cyberman artifact creatures.
> Crew 4

**P163b** — for `colorless` the engine would bring:
**Component Pouch** {3} — Artifact
> {T}, Remove a component counter from this artifact: Add two mana of different colors.
> {T}: Roll a d20.
> 1—9 | Put a component counter on this artifact.
> 10—20 | Put two component counters on this artifact.

---

### C164
**Covert Technician** {2}{U} — Artifact Creature — Human Ninja 2/4
> Ninjutsu {1}{U} ({1}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, you may put an artifact card with mana value less than or equal to that damage from your hand onto the battlefield.

The engine says it looks for: `artifacts`, `evasion-granting`, `fliers`

**P164a** — for `fliers` the engine would bring:
**Vulture, Feathered Fiend** {2}{U}{U} — Legendary Creature — Human Artificer Villain 2/4
> Flying
> Whenever one or more creatures you control with flying deal combat damage to a player, put a +1/+1 counter on each of those creatures and draw a card.

**P164b** — for `fliers` the engine would bring:
**Spectacular Skywhale** {2}{U}{R} — Creature — Elemental Whale 1/4
> Flying
> Opus — Whenever you cast an instant or sorcery spell, this creature gets +3/+0 until end of turn. If five or more mana was spent to cast that spell, put three +1/+1 counters on this creature instead.

**P164c** — for `artifacts` the engine would bring:
**Emergency Holographic Crew** {3}{U} — Artifact Creature — Illusion Officer 3/4
> When this creature enters, choose one —
> • Return target Spacecraft card from your graveyard to your hand.
> • Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P164d** — for `artifacts` the engine would bring:
**Obsidian Battle-Axe** {3} — Kindred Artifact — Warrior Equipment
> Equipped creature gets +2/+1 and has haste.
> Whenever a Warrior creature enters, you may attach this Equipment to it.
> Equip {3}

**P164e** — for `evasion-granting` the engine would bring:
**Cursed Windbreaker** {2}{U} — Artifact — Equipment
> When this Equipment enters, manifest dread, then attach this Equipment to that creature. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)
> Equipped creature has flying.
> Equip {3}

**P164f** — for `evasion-granting` the engine would bring:
**Falcon's Wing Harness** {1}{U} — Artifact — Equipment
> When this Equipment enters, attach it to target creature you control.
> Equipped creature gets +1/+1 and has flying and ward {1}. (Whenever equipped creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
> Equip {2}{U} ({2}{U}: Attach to target creature you control. Equip only as a sorcery.)

---

### C165
**Keeper of Secrets** {5}{R} — Creature — Demon 6/4
> First strike, haste
> Symphony of Pain — Whenever you cast a spell from anywhere other than your hand, this creature deals damage equal to that spell's mana value to target opponent.

The engine says it looks for: `cast-from-exile`, `graveyard-ability`

**P165a** — for `graveyard-ability` the engine would bring:
**Decaying Time Loop** {3}{R} — Instant
> Discard all the cards in your hand, then draw that many cards.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

**P165b** — for `graveyard-ability` the engine would bring:
**Buried Treasure** {2} — Artifact — Treasure
> {T}, Sacrifice this artifact: Add one mana of any color.
> {5}, Exile this card from your graveyard: Discover 5. Activate only as a sorcery. (Exile cards from the top of your library until you exile a nonland card with mana value 5 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

**P165c** — for `cast-from-exile` the engine would bring:
**Magmatic Channeler** {1}{R} — Creature — Human Wizard 1/3
> As long as there are four or more instant and/or sorcery cards in your graveyard, this creature gets +3/+1.
> {T}, Discard a card: Exile the top two cards of your library, then choose one of them. You may play that card this turn.

**P165d** — for `cast-from-exile` the engine would bring:
**Stromkirk Occultist** {2}{R} — Creature — Vampire Horror 3/2
> Trample
> Whenever this creature deals combat damage to a player, exile the top card of your library. Until end of turn, you may play that card.
> Madness {1}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

---

### C166
**Rubble Rouser** {2}{R} — Creature — Dwarf Sorcerer 1/4
> When this creature enters, you may discard a card. If you do, draw a card.
> {T}, Exile a card from your graveyard: Add {R}. When you do, this creature deals 1 damage to each opponent.

The engine says it looks for: `mill`, `graveyard`

**P166a** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

**P166b** — for `mill` the engine would bring:
**The Warring Triad** {3} — Legendary Artifact Creature — God 5/5
> Flying, trample, haste
> As long as there are fewer than eight cards in your graveyard, The Warring Triad isn't a creature.
> {T}, Mill a card: Target player adds one mana of any color. (Activate only as an instant.)

**P166c** — for `graveyard` the engine would bring:
**Reverberating Summons** {1}{R} — Enchantment
> At the beginning of each combat, if you've cast two or more spells this turn, this enchantment becomes a 3/3 Monk creature with haste in addition to its other types until end of turn.
> {1}{R}, Discard your hand, Sacrifice this enchantment: Draw two cards.

**P166d** — for `graveyard` the engine would bring:
**Yuyan Archers** {1}{R} — Creature — Human Archer 3/1
> Reach
> When this creature enters, you may discard a card. If you do, draw a card.

---

### C167
**Glava, Five-Advents Mage** {5}{G}{G} — Legendary Creature — Human Wizard 5/5
> Whenever you cast a permanent spell with {X} in its mana cost or activate an ability with {X} in its activation cost that isn't a mana ability, you may have the value of X become 5. Do this only once each turn.

The engine says it looks for: `x-spells`

**P167a** — for `x-spells` the engine would bring:
**Heaven // Earth** {X}{G} // {X}{R}{R} — Instant // Sorcery
> Heaven deals X damage to each creature with flying. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Earth deals X damage to each creature without flying.

**P167b** — for `x-spells` the engine would bring:
**Long Rest** {X}{G}{G}{G} — Sorcery
> Return X target cards with different mana values from your graveyard to your hand. If eight or more cards were returned to your hand this way, your life total becomes equal to your starting life total. Exile Long Rest.

---

### C168
**Cloudhoof Kirin** {3}{U}{U} — Legendary Creature — Kirin Spirit 4/4
> Flying
> Whenever you cast a Spirit or Arcane spell, you may have target player mill X cards, where X is that spell's mana value.

The engine says it looks for: `has:spirit`, `has:arcane`

**P168a** — for `has:spirit` the engine would bring:
**Barkform Harvester** {3} — Artifact Creature — Shapeshifter 2/3
> Changeling (This card is every creature type.)
> Reach
> {2}: Put target card from your graveyard on the bottom of your library.

**P168b** — for `has:spirit` the engine would bring:
**Erratic Apparition** {2}{U} — Creature — Spirit 1/3
> Flying, vigilance
> Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, this creature gets +1/+1 until end of turn.

**P168c** — for `has:arcane` the engine would bring:
**Peer Through Depths** {1}{U} — Instant — Arcane
> Look at the top five cards of your library. You may reveal an instant or sorcery card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

**P168d** — for `has:arcane` the engine would bring:
**Sift Through Sands** {1}{U}{U} — Instant — Arcane
> Draw two cards, then discard a card.
> If you've cast a spell named Peer Through Depths and a spell named Reach Through Mists this turn, you may search your library for a card named The Unspeakable, put it onto the battlefield, then shuffle.

---

### C169
**Suspicious Shambler** {3}{B} — Creature — Zombie 4/2
> {4}{B}{B}, Exile this card from your graveyard: Create two 2/2 black Zombie creature tokens. Activate only as a sorcery.

The engine says it looks for: `discard`, `mill`

**P169a** — for `discard` the engine would bring:
**Scorpion, Seething Striker** {3}{B} — Legendary Creature — Scorpion Human Villain 3/3
> Deathtouch
> At the beginning of your end step, if a creature died this turn, target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P169b** — for `discard` the engine would bring:
**Daily Bugle Newspaper** {2} — Artifact
> {2}, {T}: Draw a card, then discard a card. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P169c** — for `mill` the engine would bring:
**Liliana's Indignation** {X}{B} — Sorcery
> Mill X cards. Target player loses 2 life for each creature card put into your graveyard this way.

**P169d** — for `mill` the engine would bring:
**Returned Reveler** {1}{B} — Creature — Zombie Satyr 1/3
> When this creature dies, each player mills three cards.

---

### C170
**Tato Farmer** {2}{G} — Creature — Zombie Mutant Peasant 1/4
> Landfall — Whenever a land you control enters, you may get two rad counters.
> {T}: Put target land card in a graveyard that was milled this turn onto the battlefield tapped under your control.

The engine says it looks for: `mill`, `landfall`

**P170a** — for `landfall` the engine would bring:
**Heaped Harvest** {2}{G} — Artifact — Food
> When this artifact enters and when you sacrifice it, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> {2}, {T}, Sacrifice this artifact: You gain 3 life.

**P170b** — for `landfall` the engine would bring:
**Scout the Wilderness** {2}{G} — Sorcery
> Kicker {1}{W} (You may pay an additional {1}{W} as you cast this spell.)
> Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. If this spell was kicked, create two 1/1 white Soldier creature tokens.

**P170c** — for `mill` the engine would bring:
**Thranduil, Sindarin Liege // Silvan Rally** {2}{G/U}{G/U} // {1}{G/U}{G/U} — Legendary Creature — Elf Noble // Sorcery — Adventure 2/3
> Other Elves you control get +1/+1.
> Landfall — Whenever a land you control enters, create a 1/1 green Elf creature token. // Mill four cards, then put up to two land cards from among them into your hand. (Then exile this card. You may cast the creature later from exile.)

**P170d** — for `mill` the engine would bring:
**Crawling Infestation** {2}{G} — Enchantment
> At the beginning of your upkeep, you may mill two cards. (You may put the top two cards of your library into your graveyard.)
> Whenever one or more creature cards are put into your graveyard from anywhere during your turn, create a 1/1 green Insect creature token. This ability triggers only once each turn.
