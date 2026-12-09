# Pairing audit cycle-012, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-012/A2.txt.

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

### C071
**Dragonshift** {1}{U}{R} — Instant
> Until end of turn, target creature you control becomes a blue and red Dragon with base power and toughness 4/4, loses all abilities, and gains flying.
> Overload {3}{U}{U}{R}{R} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

The engine says it looks for: `saboteur`

**P071a** — for `saboteur` the engine would bring:
**Jaws, Relentless Predator** {3}{R}{R} — Legendary Creature — Shark 5/5
> Trample, haste
> Whenever Jaws deals combat damage to a player, create that many Blood tokens. (They're artifacts with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever a noncreature artifact is sacrificed or destroyed, Jaws deals 1 damage to each opponent.

**P071b** — for `saboteur` the engine would bring:
**Zephyr Winder** {1}{U} — Creature — Elemental 2/1
> Flying
> Whenever this creature deals combat damage to a player, untap up to one target creature.

---

### C072
**Arcbound Reclaimer** {4} — Artifact Creature — Golem 0/0
> Remove a +1/+1 counter from this creature: Put target artifact card from your graveyard on top of your library.
> Modular 2 (This creature enters with two +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

The engine says it looks for: `artifacts`

**P072a** — for `artifacts` the engine would bring:
**Bladed Battle-Fan** {1}{B} — Artifact — Equipment
> Flash
> When this Equipment enters, attach it to target creature you control. That creature gains indestructible until end of turn.
> Equipped creature gets +1/+0.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P072b** — for `artifacts` the engine would bring:
**Helm of Possession** {4} — Artifact
> You may choose not to untap this artifact during your untap step.
> {2}, {T}, Sacrifice a creature: Gain control of target creature for as long as you control this artifact and this artifact remains tapped.

---

### C073
**Cavalier of Night** {2}{B}{B}{B} — Creature — Elemental Knight 4/5
> Lifelink
> When this creature enters, you may sacrifice another creature. When you do, destroy target creature an opponent controls.
> When this creature dies, return target creature card with mana value 3 or less from your graveyard to the battlefield.

The engine says it looks for: `tokens`, `sac-outlet`, `death-trigger`

**P073a** — for `tokens` the engine would bring:
**Traumatic Revelation** {1}{B} — Sorcery
> Target opponent reveals their hand. You may choose a creature or battle card from it. If you do, that player discards that card. If you don't, incubate 3. (Create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

**P073b** — for `tokens` the engine would bring:
**Rukarumel, Biologist** {W}{U}{B}{R}{G} — Legendary Creature — Human Wizard 3/3
> As Rukarumel enters, choose a creature type.
> Slivers you control and nontoken creatures you control are the chosen type in addition to their other creature types. The same is true for creature spells you control and creature cards you own that aren't on the battlefield.
> {3}, {T}: Create a 1/1 colorless Sliver creature token.

**P073c** — for `sac-outlet` the engine would bring:
**Final Strike** {2}{B}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Final Strike deals damage to target opponent or planeswalker equal to the sacrificed creature's power.

**P073d** — for `sac-outlet` the engine would bring:
**Catapult Fodder // Catapult Captain** {2}{B} — Creature — Zombie // Creature — Zombie 1/5
> At the beginning of combat on your turn, if you control three or more creatures that each have toughness greater than their power, transform this creature. // {2}{B}, {T}, Sacrifice another creature: Target opponent loses life equal to the sacrificed creature's toughness.

**P073e** — for `death-trigger` the engine would bring:
**Friendly Teddy** {2} — Artifact Creature — Bear Toy 2/2
> When this creature dies, each player draws a card.

**P073f** — for `death-trigger` the engine would bring:
**Edgar, Charmed Groom // Edgar Markov's Coffin** {2}{W}{B} — Legendary Creature — Vampire Noble // Legendary Artifact 4/4
> Other Vampires you control get +1/+1.
> When Edgar dies, return it to the battlefield transformed under its owner's control. // At the beginning of your upkeep, create a 1/1 white and black Vampire creature token with lifelink and put a bloodline counter on Edgar Markov's Coffin. Then if there are three or more bloodline counters on it, remove those counters and transform it.

---

### C074
**Lychguard** {2}{B} — Artifact Creature — Necron 2/3
> Guardian Protocols — {3}{B}, Sacrifice this creature: Return all legendary creature cards from your graveyard to your hand.

The engine says it looks for: `mill`, `discard`

**P074a** — for `mill` the engine would bring:
**Madame Hydra, Reanimated** {3}{B} — Legendary Creature — Human Horror Villain 2/2
> Menace (This creature can't be blocked except by two or more creatures.)
> Madame Hydra gets +1/+1 for each creature card in your graveyard.
> Whenever Madame Hydra enters or attacks, mill two cards. (Put the top two cards of your library into your graveyard.)

**P074b** — for `mill` the engine would bring:
**Testament Bearer** {3}{B} — Creature — Phyrexian Warrior 4/1
> When this creature dies, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

**P074c** — for `discard` the engine would bring:
**Isolinear Processor** {2} — Artifact
> {T}: Add {C}. Spend this mana only to cast an artifact spell or activate an ability of an artifact source.
> {2}, {T}: Draw a card, then discard a card.

**P074d** — for `discard` the engine would bring:
**Markov Dreadknight** {3}{B}{B} — Creature — Vampire Knight 3/3
> Flying
> {2}{B}, Discard a card: Put two +1/+1 counters on this creature.

---

### C075
**Sphinx of Uthuun** {5}{U}{U} — Creature — Sphinx 5/6
> Flying
> When this creature enters, reveal the top five cards of your library. An opponent separates those cards into two piles. Put one pile into your hand and the other into your graveyard.

The engine says it looks for: `graveyard-ability`

**P075a** — for `graveyard-ability` the engine would bring:
**Chameleon, Master of Disguise** {3}{U} — Legendary Creature — Human Shapeshifter Villain 2/3
> You may have Chameleon enter as a copy of a creature you control, except his name is Chameleon, Master of Disguise.
> Mayhem {2}{U} (You may cast this card from your graveyard for {2}{U} if you discarded it this turn. Timing rules still apply.)

**P075b** — for `graveyard-ability` the engine would bring:
**Reduce // Rubble** {2}{U} // {2}{R} — Instant // Sorcery
> Counter target spell unless its controller pays {3}. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Up to three target lands don't untap during their controller's next untap step.

---

### C076
**Ruthless Deathfang** {4}{U}{B} — Creature — Dragon 4/4
> Flying
> Whenever you sacrifice a creature, target opponent sacrifices a creature of their choice.

The engine says it looks for: `tokens`, `sac-outlet`

**P076a** — for `sac-outlet` the engine would bring:
**Ahriman** {2}{B} — Creature — Eye Horror 2/2
> Flying, deathtouch
> {3}, Sacrifice another creature or artifact: Draw a card.

**P076b** — for `sac-outlet` the engine would bring:
**Qarsi High Priest** {B} — Creature — Human Cleric 0/2
> {1}{B}, {T}, Sacrifice another creature: Manifest the top card of your library. (Put that card onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

**P076c** — for `tokens` the engine would bring:
**Serpentine Curve** {3}{U} — Sorcery
> Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it, where X is one plus the total number of instant and sorcery cards you own in exile and in your graveyard.

**P076d** — for `tokens` the engine would bring:
**Joo Dee, One of Many** {1}{B} — Creature — Human Advisor 2/2
> {B}, {T}: Surveil 1. Create a token that's a copy of this creature, then sacrifice an artifact or creature. Activate only as a sorcery. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)

---

### C077
**Gary Clone** {1}{W} — Creature — Human Citizen 1/3
> Squad {2} (As an additional cost to cast this spell, you may pay {2} any number of times. When this creature enters, create that many tokens that are copies of it.)
> Whenever this creature attacks, each creature you control named Gary Clone gets +1/+0 until end of turn.

The engine says it looks for: `tokens`, `card:Gary_Clone`

(no card in the pool supplies `card:Gary_Clone`)

**P077c** — for `tokens` the engine would bring:
**Angel of Indemnity** {5}{W} — Creature — Angel Warrior 5/5
> Flying, lifelink
> When this creature enters, return target permanent card with mana value 4 or less from your graveyard to the battlefield.
> Encore {6}{W}{W} ({6}{W}{W}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

**P077d** — for `tokens` the engine would bring:
**Call to the Feast** {2}{W}{B} — Sorcery
> Create three 1/1 white Vampire creature tokens with lifelink.

---

### C078
**Garenbrig Squire** {1}{G} — Creature — Human Soldier 2/2
> Whenever you cast a creature spell that has an Adventure, this creature gets +1/+1 until end of turn. (It doesn't need to have gone on the adventure first.)

The engine says it looks for: `adventure`

**P078a** — for `adventure` the engine would bring:
**Oakhame Ranger // Bring Back** {G/W}{G/W}{G/W}{G/W} // {G/W}{G/W}{G/W}{G/W} — Creature — Elf Knight Ranger // Sorcery — Adventure 2/2
> {T}: Creatures you control get +1/+1 until end of turn. // Create two 1/1 white Human creature tokens. (Then exile this card. You may cast the creature later from exile.)

**P078b** — for `adventure` the engine would bring:
**Dread Linnorm // Scale Deflection** {6}{G} // {3}{G} — Creature — Snake Dragon // Instant — Adventure 7/6
> This creature can't be blocked by creatures with power 3 or less. // Put two +1/+1 counters on target creature and untap it. It gains hexproof until end of turn. (Then exile this card. You may cast the creature later from exile.)

---

### C079
**Sanctum of Calm Waters** {3}{U} — Legendary Enchantment — Shrine
> At the beginning of your first main phase, you may draw X cards, where X is the number of Shrines you control. If you do, discard a card.

The engine says it looks for: `tribe-shrine`, `graveyard-ability`

**P079a** — for `graveyard-ability` the engine would bring:
**Retrieve the Esper** {3}{U} — Sorcery
> Create a 3/3 blue Robot Warrior artifact creature token. Then if this spell was cast from a graveyard, put two +1/+1 counters on that token.
> Flashback {5}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P079b** — for `graveyard-ability` the engine would bring:
**Dematerialize** {3}{U} — Sorcery
> Return target permanent to its owner's hand.
> Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P079c** — for `tribe-shrine` the engine would bring:
**Honden of Seeing Winds** {4}{U} — Legendary Enchantment — Shrine
> At the beginning of your upkeep, draw a card for each Shrine you control.

**P079d** — for `tribe-shrine` the engine would bring:
**The Spirit Oasis** {2}{U} — Legendary Enchantment — Shrine
> When The Spirit Oasis enters, draw a card for each Shrine you control.
> Whenever another Shrine you control enters, draw a card.

---

### C080
**Gerrard, Weatherlight Hero** {2}{R}{W} — Legendary Creature — Human Soldier 3/3
> First strike
> When Gerrard dies, exile it and return to the battlefield all artifact and creature cards in your graveyard that were put there from the battlefield this turn.

The engine says it looks for: `graveyard`, `sac-outlet`

**P080a** — for `graveyard` the engine would bring:
**Stormshriek Feral // Flush Out** {4}{R} // {1}{R} — Creature — Dragon // Sorcery — Omen 3/3
> Flying, haste
> {1}{R}: This creature gets +1/+0 until end of turn. // Discard a card. If you do, draw two cards. (Then shuffle this card into its owner's library.)

**P080b** — for `graveyard` the engine would bring:
**Glimpse the Impossible** {2}{R} — Sorcery
> Exile the top three cards of your library. You may play those cards this turn. At the beginning of the next end step, if any of those cards remain exiled, put them into your graveyard, then create a 0/1 colorless Eldrazi Spawn creature token for each card put into your graveyard this way. Those tokens have "Sacrifice this token: Add {C}."

**P080c** — for `sac-outlet` the engine would bring:
**The Ever-Changing 'Dane** {W}{U}{B} — Legendary Creature — Shapeshifter 3/3
> {1}, Sacrifice another creature: The Ever-Changing 'Dane becomes a copy of the sacrificed creature, except it has this ability.

**P080d** — for `sac-outlet` the engine would bring:
**Improvised Club** {1}{R} — Instant
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Improvised Club deals 4 damage to any target.

---

### C081
**Self-Reflection** {4}{U}{U} — Sorcery
> Create a token that's a copy of target creature you control.
> Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `graveyard`, `discard`, `mill`, `etb`

**P081a** — for `mill` the engine would bring:
**Nashi, Searcher in the Dark** {U}{B} — Legendary Creature — Rat Ninja Wizard 2/2
> Menace
> Whenever Nashi deals combat damage to a player, you mill that many cards. You may put any number of legendary and/or enchantment cards from among them into your hand. If you put no cards into your hand this way, put a +1/+1 counter on Nashi.

**P081b** — for `mill` the engine would bring:
**Wall of Lost Thoughts** {1}{U} — Creature — Wall 0/4
> Defender (This creature can't attack.)
> When this creature enters, target player mills four cards. (They put the top four cards of their library into their graveyard.)

**P081c** — for `discard` the engine would bring:
**Kang, Temporal Tyrant** {2}{U}{B} — Legendary Creature — Human Villain 3/4
> Whenever Kang attacks, he connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> Whenever you draw your second card each turn, each opponent loses 1 life and you gain 1 life.

**P081d** — for `discard` the engine would bring:
**Mary Read and Anne Bonny** {1}{U}{R} — Legendary Creature — Human Assassin Pirate 3/3
> Haste
> {T}: Draw a card, then discard a card.
> Whenever you discard an Island, Pirate, or Vehicle card, create a tapped Treasure token.

**P081e** — for `etb` the engine would bring:
**Somnomancer** {1}{W/U} — Creature — Kithkin Wizard 2/1
> When this creature enters, you may tap target creature.

**P081f** — for `etb` the engine would bring:
**Burdened Aerialist** {2}{U} — Creature — Human Pirate 3/1
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Whenever you sacrifice a token, this creature gains flying until end of turn.

---

### C082
**Adéwalé, Breaker of Chains** {1}{U}{B} — Legendary Creature — Human Assassin Pirate 4/1
> When Adéwalé enters, reveal the top six cards of your library. Put an Assassin, Pirate, or Vehicle card from among them into your hand and the rest on the bottom of your library in a random order.
> Whenever a Vehicle you control deals combat damage to a player, you may return this card from your graveyard to your hand.

The engine says it looks for: `discard`, `mill`, `vehicles`, `tribe-assassin|pirate`

**P082a** — for `discard` the engine would bring:
**Revel Ruiner** {3}{B} — Creature — Octopus Rogue 3/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P082b** — for `discard` the engine would bring:
**Furtive Courier** {2}{U} — Creature — Merfolk Advisor 3/2
> This creature can't be blocked as long as you've sacrificed an artifact this turn.
> Whenever this creature attacks, draw a card, then discard a card.

**P082c** — for `vehicles` the engine would bring:
**Golden Argosy** {4} — Legendary Artifact — Vehicle 3/6
> Whenever Golden Argosy attacks, exile each creature that crewed it this turn. Return them to the battlefield tapped under their owner's control at the beginning of the next end step.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P082d** — for `vehicles` the engine would bring:
**Invasion Submersible** {2}{U} — Artifact — Vehicle 0/0
> When this Vehicle enters, return up to one other target nonland permanent to its owner's hand.
> Exhaust — Waterbend {3}: This Vehicle becomes an artifact creature. Put three +1/+1 counters on it. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}. Activate each exhaust ability only once.)

**P082e** — for `mill` the engine would bring:
**Gray Slaad // Entropic Decay** {2}{B} // {1}{B} — Creature — Frog Horror // Sorcery — Adventure 4/1
> As long as there are four or more creature cards in your graveyard, this creature has menace and deathtouch. // Mill four cards. (Then exile this card. You may cast the creature later from exile.)

**P082f** — for `mill` the engine would bring:
**Watcher of the Wayside** {3} — Artifact Creature — Golem 3/2
> When this creature enters, target player mills two cards. You gain 2 life. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

---

### C083
**Barrin, Master Wizard** {1}{U}{U} — Legendary Creature — Human Wizard 1/1
> {2}, Sacrifice a permanent: Return target creature to its owner's hand.

The engine says it looks for: `sacrifice`, `death-trigger`

**P083a** — for `sacrifice` the engine would bring:
**Hornet Cannon** {4} — Artifact
> {3}, {T}: Create a 1/1 colorless Insect artifact creature token with flying and haste named Hornet. Destroy it at the beginning of the next end step.

**P083b** — for `sacrifice` the engine would bring:
**Eldrazi Skyspawner** {2}{U} — Creature — Eldrazi Drone 2/1
> Devoid (This card has no color.)
> Flying
> When this creature enters, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."

**P083c** — for `death-trigger` the engine would bring:
**Living Lies of Loki** {1}{U} — Creature — Illusion Villain 1/3
> This creature gets +1/+0 for each other Illusion you control.
> When this creature dies, draw a card.

**P083d** — for `death-trigger` the engine would bring:
**Chasm Skulker** {2}{U} — Creature — Squid Horror 1/1
> Whenever you draw a card, put a +1/+1 counter on this creature.
> When this creature dies, create X 1/1 blue Squid creature tokens with islandwalk, where X is the number of +1/+1 counters on this creature. (They can't be blocked as long as defending player controls an Island.)

---

### C084
**Demonic Covenant** {4}{B}{B} — Kindred Enchantment — Demon
> Whenever one or more Demons you control attack a player, you draw a card and lose 1 life.
> At the beginning of your end step, create a 5/5 black Demon creature token with flying, then mill two cards. If two cards that share all their card types were milled this way, sacrifice this enchantment.

The engine says it looks for: `tribe-demon`, `graveyard-ability`

**P084a** — for `graveyard-ability` the engine would bring:
**Revenge of the Rats** {2}{B}{B} — Sorcery
> Create a tapped 1/1 black Rat creature token for each creature card in your graveyard.
> Flashback {2}{B}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P084b** — for `graveyard-ability` the engine would bring:
**Jack-o'-Lantern** {1} — Artifact
> {1}, {T}, Sacrifice this artifact: Exile up to one target card from a graveyard. Draw a card.
> {1}, Exile this card from your graveyard: Add one mana of any color.

**P084c** — for `tribe-demon` the engine would bring:
**Venomous Changeling** {2}{B} — Creature — Shapeshifter 1/3
> Changeling (This card is every creature type.)
> Deathtouch

**P084d** — for `tribe-demon` the engine would bring:
**Rooftop Percher** {5} — Creature — Shapeshifter 3/3
> Changeling (This card is every creature type.)
> Flying
> When this creature enters, exile up to two target cards from graveyards. You gain 3 life.

---

### C085
**Hero of Bretagard** {2}{W} — Creature — Human Warrior 1/1
> Whenever one or more cards are put into exile from your hand or a spell or ability you control exiles one or more permanents from the battlefield, put that many +1/+1 counters on this creature.
> As long as this creature has five or more counters on it, it has flying and is an Angel in addition to its other types.
> As long as this creature has ten or more counters on it, it has indestructible and is a God in addition to its other types.

The engine says it looks for: `opp-exile`

**P085a** — for `opp-exile` the engine would bring:
**Buy Your Silence** {4}{W} — Sorcery
> Exile target nonland permanent. Its controller creates a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P085b** — for `opp-exile` the engine would bring:
**Citizen's Arrest** {1}{W}{W} — Enchantment
> When this enchantment enters, exile target creature or planeswalker an opponent controls until this enchantment leaves the battlefield.

---

### C086
**Priest of the Haunted Edge** {1}{B} — Snow Creature — Zombie Cleric 0/4
> {T}, Sacrifice this creature: Target creature gets -X/-X until end of turn, where X is the number of snow lands you control. Activate only as a sorcery.

The engine says it looks for: `has:land+snow`

(no card in the pool supplies `has:land+snow`)

---

### C087
**Midnight Scavengers** {4}{B} — Creature — Human Rogue 3/3
> When this creature enters, you may return target creature card with mana value 3 or less from your graveyard to your hand.
> (Melds with Graf Rats.)

The engine says it looks for: `card:Graf_Rats`, `discard`, `mill`

**P087a** — for `discard` the engine would bring:
**Merciless Eternal** {2}{B} — Creature — Zombie Cleric 2/2
> Afflict 2 (Whenever this creature becomes blocked, defending player loses 2 life.)
> {2}{B}, Discard a card: This creature gets +2/+2 until end of turn.

**P087b** — for `discard` the engine would bring:
**Notorious Assassin** {3}{B} — Creature — Human Spellshaper Assassin 2/2
> {2}{B}, {T}, Discard a card: Destroy target nonblack creature. It can't be regenerated.

**P087c** — for `mill` the engine would bring:
**Bitter Revelation** {3}{B} — Sorcery
> Look at the top four cards of your library. Put two of them into your hand and the rest into your graveyard. You lose 2 life.

**P087d** — for `mill` the engine would bring:
**Demonic Covenant** {4}{B}{B} — Kindred Enchantment — Demon
> Whenever one or more Demons you control attack a player, you draw a card and lose 1 life.
> At the beginning of your end step, create a 5/5 black Demon creature token with flying, then mill two cards. If two cards that share all their card types were milled this way, sacrifice this enchantment.

**P087e** — for `card:Graf_Rats` the engine would bring:
**Graf Rats** {1}{B} — Creature — Rat 2/1
> At the beginning of combat on your turn, if you both own and control this creature and a creature named Midnight Scavengers, exile them, then meld them into Chittering Host.

---

### C088
**Silvar, Devourer of the Free** {3}{B}{R} — Legendary Creature — Cat Nightmare 4/2
> Partner with Trynn, Champion of Freedom (When this creature enters, target player may put Trynn into their hand from their library, then shuffle.)
> Menace
> Sacrifice a Human: Put a +1/+1 counter on Silvar. It gains indestructible until end of turn.

The engine says it looks for: `tribe-human`, `card:Trynn,_Champion_of_Freedom`

**P088a** — for `card:Trynn,_Champion_of_Freedom` the engine would bring:
**Trynn, Champion of Freedom** {3}{W} — Legendary Creature — Human Soldier 3/3
> Partner with Silvar, Devourer of the Free (When this creature enters, target player may put Silvar into their hand from their library, then shuffle.)
> At the beginning of your end step, if you attacked this turn, create a 1/1 white Human Soldier creature token.

**P088c** — for `tribe-human` the engine would bring:
**Professor Zei, Anthropologist** {U/R}{U/R} — Legendary Creature — Human Advisor Ally 0/3
> {T}, Discard a card: Draw a card.
> {1}, {T}, Sacrifice Professor Zei: Return target instant or sorcery card from your graveyard to your hand. Activate only during your turn.

**P088d** — for `tribe-human` the engine would bring:
**Hagra Sharpshooter** {2}{B} — Creature — Human Assassin Ally 2/2
> {4}{B}: Target creature gets -1/-1 until end of turn.

---

### C089
**Arisen Gorgon** {1}{B}{B} — Creature — Zombie Gorgon 3/3
> This creature has deathtouch as long as you control a Liliana planeswalker. (Any amount of damage this deals to a creature is enough to destroy it.)

The engine says it looks for: `has:planeswalker+liliana`

**P089a** — for `has:planeswalker+liliana` the engine would bring:
**Liliana, Death Mage** {4}{B}{B} — Legendary Planeswalker — Liliana
> +1: Return up to one target creature card from your graveyard to your hand.
> −3: Destroy target creature. Its controller loses 2 life.
> −7: Target opponent loses 2 life for each creature card in their graveyard.

**P089b** — for `has:planeswalker+liliana` the engine would bring:
**Liliana, Waker of the Dead** {2}{B}{B} — Legendary Planeswalker — Liliana
> +1: Each player discards a card. Each opponent who can't loses 3 life.
> −3: Target creature gets -X/-X until end of turn, where X is the number of cards in your graveyard.
> −7: You get an emblem with "At the beginning of combat on your turn, put target creature card from a graveyard onto the battlefield under your control. It gains haste."

---

### C090
**Fecund Greenshell** {3}{G}{G} — Creature — Elemental Turtle 4/6
> Reach
> As long as you control ten or more lands, creatures you control get +2/+2.
> Whenever this creature or another creature you control with toughness greater than its power enters, look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped. Otherwise, put it into your hand.

The engine says it looks for: `high-toughness`

**P090a** — for `high-toughness` the engine would bring:
**Tajuru Stalwart** {2}{G} — Creature — Elf Scout Ally 0/1
> Converge — This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.

**P090b** — for `high-toughness` the engine would bring:
**Nemata, Primeval Warden** {2}{B}{G} — Legendary Creature — Treefolk 3/4
> Reach
> If a creature an opponent controls would die, exile it instead. When you do, create a 1/1 green Saproling creature token.
> {G}, Sacrifice a Saproling: Nemata gets +2/+2 until end of turn.
> {1}{B}, Sacrifice two Saprolings: Draw a card.

---

### C091
**Lion Vulture** {3}{B} — Creature — Cat Bird 2/2
> Flying (This creature can't be blocked except by creatures with flying or reach.)
> At the beginning of your end step, if an opponent lost life this turn, put a +1/+1 counter on this creature and draw a card. (Damage causes loss of life.)

The engine says it looks for: `saboteur`

**P091a** — for `saboteur` the engine would bring:
**Shadow Stinger** {2}{B} — Creature — Vampire Rogue 1/4
> Tap another untapped Rogue you control: This creature gains deathtouch until end of turn.
> Whenever this creature deals combat damage to a player, that player mills three cards. (They put the top three cards of their library into their graveyard.)

**P091b** — for `saboteur` the engine would bring:
**Bebop, Skull & Crossbones** {1}{B} — Legendary Creature — Boar Mutant 2/1
> Partner with Rocksteady, Mutant Marauder (When this creature enters, target player may put Rocksteady into their hand from their library, then shuffle.)
> Deathtouch
> Whenever Bebop deals combat damage to a player, you may draw X cards, where X is the number of counters on Bebop. If you do, you lose X life.

---

### C092
**Redemptor Dreadnought** {5} — Artifact Creature — Astartes Dreadnought 4/4
> Fallen Warrior — As an additional cost to cast this spell, you may exile a creature card from your graveyard.
> Trample
> Plasma Incinerator — Whenever this creature attacks, if a card is exiled with it, it gets +X/+X until end of turn, where X is the power of the exiled card.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P092a** — for `graveyard` the engine would bring:
**Sultai Ascendancy** {B}{G}{U} — Enchantment
> At the beginning of your upkeep, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P092b** — for `graveyard` the engine would bring:
**Divining Duelist** {2}{U} — Creature — Merfolk Wizard 3/2
> Flash
> When this creature enters, choose one —
> • Tap target creature.
> • Untap target creature.
> • Draw a card, then discard a card.

**P092c** — for `mill` the engine would bring:
**Vessel of Nascency** {G} — Enchantment
> {1}{G}, Sacrifice this enchantment: Reveal the top four cards of your library. You may put an artifact, creature, enchantment, land, or planeswalker card from among them into your hand. Put the rest into your graveyard.

**P092d** — for `mill` the engine would bring:
**Vedalken Entrancer** {3}{U} — Creature — Vedalken Wizard 1/4
> {U}, {T}: Target player mills two cards.

**P092e** — for `discard` the engine would bring:
**Jeskai Elder** {1}{U} — Creature — Human Monk 1/2
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.

**P092f** — for `discard` the engine would bring:
**The Mountain-king's Return** {2}{W} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)
> II — Return target creature card with mana value 3 or less from your graveyard to the battlefield.
> III — Put a +1/+1 counter on up to one target creature.

---

### C093
**Havoc Sower** {3}{B} — Creature — Eldrazi Drone 3/3
> Devoid (This card has no color.)
> {1}{C}: This creature gets +2/+1 until end of turn. ({C} represents colorless mana.)

The engine says it looks for: `colorless-mana`

**P093a** — for `colorless-mana` the engine would bring:
**Stonespeaker Crystal** {4} — Artifact
> {T}: Add {C}{C}.
> {2}, {T}, Sacrifice this artifact: Exile any number of target players' graveyards. Draw a card.

**P093b** — for `colorless-mana` the engine would bring:
**Talisman of Dominance** {2} — Artifact
> {T}: Add {C}.
> {T}: Add {U} or {B}. This artifact deals 1 damage to you.

---

### C094
**Mirror Mockery** {1}{U} — Enchantment — Aura
> Enchant creature
> Whenever enchanted creature attacks, you may create a token that's a copy of that creature. Exile that token at end of combat.

The engine says it looks for: `etb`, `attack-trigger`

**P094a** — for `attack-trigger` the engine would bring:
**Afterthought Sentry** {2} — Artifact Creature — Gargoyle 2/2
> {2}: This creature gains flying until end of turn.
> Whenever this creature attacks, exile up to one target card from a graveyard.

**P094b** — for `attack-trigger` the engine would bring:
**Atlantean Skirmisher** {1}{U} — Creature — Merfolk Rogue 1/2
> Whenever this creature attacks, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P094c** — for `etb` the engine would bring:
**Homarid Explorer** {3}{U} — Creature — Homarid Scout 3/3
> When this creature enters, target player mills four cards.

**P094d** — for `etb` the engine would bring:
**Cloudkin Seer** {2}{U} — Creature — Elemental Wizard 2/1
> Flying
> When this creature enters, draw a card.

---

### C095
**Alhammarret's Archive** {5} — Legendary Artifact
> If you would gain life, you gain twice that much life instead.
> If you would draw a card except the first one you draw in each of your draw steps, draw two cards instead.

The engine says it looks for: `lifegain`

**P095a** — for `lifegain` the engine would bring:
**Reservoir Walker** {5} — Artifact Creature — Construct 3/3
> When this creature enters, you gain 3 life and get {E}{E}{E} (three energy counters).

**P095b** — for `lifegain` the engine would bring:
**Kiss of Death** {4}{B}{B} — Sorcery
> Kiss of Death deals 4 damage to target opponent or planeswalker. You gain 4 life.

---

### C096
**Plumecreed Mentor** {1}{W}{U} — Creature — Bird Scout 2/3
> Flying
> Whenever this creature or another creature you control with flying enters, put a +1/+1 counter on target creature you control without flying.

The engine says it looks for: `fliers`

**P096a** — for `fliers` the engine would bring:
**Moon Heron** {3}{U} — Creature — Spirit Bird 3/2
> Flying

**P096b** — for `fliers` the engine would bring:
**Faerie Mastermind** {1}{U} — Creature — Faerie Rogue 2/1
> Flash
> Flying
> Whenever an opponent draws their second card each turn, you draw a card.
> {3}{U}: Each player draws a card.

---

### C097
**Sickbay** {5} — Artifact
> Whenever a creature you control enters, you gain 1 life.
> At the beginning of combat on your turn, put X +1/+1 counters on target creature you control, where X is one plus the amount of life you gained this turn.

The engine says it looks for: `lifegain`, `tokens`

**P097a** — for `lifegain` the engine would bring:
**Aang's Journey** {2} — Sorcery — Lesson
> Kicker {2} (You may pay an additional {2} as you cast this spell.)
> Search your library for a basic land card. If this spell was kicked, instead search your library for a basic land card and a Shrine card. Reveal those cards, put them into your hand, then shuffle.
> You gain 2 life.

**P097b** — for `lifegain` the engine would bring:
**Swarm Guildmage** {B}{G} — Creature — Elf Shaman 2/2
> {4}{B}, {T}: Creatures you control get +1/+0 and gain menace until end of turn. (They can't be blocked except by two or more creatures.)
> {1}{G}, {T}: You gain 2 life.

**P097c** — for `tokens` the engine would bring:
**Ochre Jelly** {X}{G} — Creature — Ooze 0/0
> Trample
> This creature enters with X +1/+1 counters on it.
> Split — When this creature dies, if it had two or more +1/+1 counters on it, create a token that's a copy of it at the beginning of the next end step. The token enters with half that many +1/+1 counters on it, rounded down.

**P097d** — for `tokens` the engine would bring:
**The Earth King** {3}{G} — Legendary Creature — Human Noble Ally 2/2
> When The Earth King enters, create a 4/4 green Bear creature token.
> Whenever one or more creatures you control with power 4 or greater attack, search your library for up to that many basic land cards, put them onto the battlefield tapped, then shuffle.

---

### C098
**Firmament Sage** {3}{U} — Creature — Human Wizard 2/3
> If it's neither day nor night, it becomes day as this creature enters.
> Whenever day becomes night or night becomes day, draw a card.

The engine says it looks for: `transform`, `has:creature+daybound`

**P098a** — for `transform` the engine would bring:
**Brine Comber // Brinebound Gift** {1}{W}{U} — Creature — Spirit // Enchantment — Aura 1/1
> Whenever this creature enters or becomes the target of an Aura spell, create a 1/1 white Spirit creature token with flying.
> Disturb {W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Whenever this Aura enters or enchanted creature becomes the target of an Aura spell, create a 1/1 white Spirit creature token with flying.
> If this Aura would be put into a graveyard from anywhere, exile it instead.

**P098b** — for `transform` the engine would bring:
**Oko, Lorwyn Liege // Oko, Shadowmoor Scion** {2}{U} — Legendary Planeswalker — Oko // Legendary Planeswalker — Oko
> At the beginning of your first main phase, you may pay {G}. If you do, transform Oko.
> +2: Up to one target creature gains all creature types. (This effect doesn't end.)
> +1: Target creature gets -2/-0 until your next turn. // At the beginning of your first main phase, you may pay {U}. If you do, transform Oko.
> −1: Mill three cards. You may put a permanent card from among them into your hand.
> −3: Create two 3/3 green Elk creature tokens.
> −6: Choose a creature type. You get an emblem with "Creatures you control of the chosen type get +3/+3 and have vigilance and hexproof."

**P098c** — for `has:creature+daybound` the engine would bring:
**Burly Breaker // Dire-Strain Demolisher** {3}{G}{G} — Creature — Human Werewolf // Creature — Werewolf 6/5
> Ward {1} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Ward {3} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {3}.)
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P098d** — for `has:creature+daybound` the engine would bring:
**Fangblade Brigand // Fangblade Eviscerator** {3}{R} — Creature — Human Werewolf // Creature — Werewolf 3/4
> {1}{R}: This creature gets +1/+0 and gains first strike until end of turn.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // {1}{R}: This creature gets +1/+0 and gains first strike until end of turn.
> {4}{R}: Creatures you control get +2/+0 until end of turn.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

---

### C099
**Graceful Reprieve** {1}{W} — Instant
> When target creature dies this turn, return that card to the battlefield under its owner's control.

The engine says it looks for: `etb`

**P099a** — for `etb` the engine would bring:
**Starling, Aerial Ally** {4}{W} — Legendary Creature — Human Hero 3/4
> Flying
> When Starling enters, another target creature you control gains flying until end of turn.

**P099b** — for `etb` the engine would bring:
**Raffine's Informant** {1}{W} — Creature — Human Wizard 2/1
> When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

---

### C100
**Tribal Forcemage** {1}{G} — Creature — Elf Wizard 1/1
> Morph {1}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
> When this creature is turned face up, creatures of the creature type of your choice get +2/+2 and gain trample until end of turn.

The engine says it looks for: `tribe-any`

**P100a** — for `tribe-any` the engine would bring:
**Balamb T-Rexaur** {4}{G}{G} — Creature — Dinosaur 6/6
> Trample
> When this creature enters, you gain 3 life.
> Forestcycling {2} ({2}, Discard this card: Search your library for a Forest card, reveal it, put it into your hand, then shuffle.)

**P100b** — for `tribe-any` the engine would bring:
**Aura Gnarlid** {2}{G} — Creature — Beast 2/2
> Creatures with power less than this creature's power can't block it.
> This creature gets +1/+1 for each Aura on the battlefield.

---

### C101
**Snow Villiers** {2}{W} — Legendary Creature — Human Rebel Monk */3
> Vigilance
> Snow Villiers's power is equal to the number of creatures you control.

The engine says it looks for: `tokens`

**P101a** — for `tokens` the engine would bring:
**Haunted Library** {1}{W} — Enchantment
> Whenever a creature an opponent controls dies, you may pay {1}. If you do, create a 1/1 white Spirit creature token with flying.

**P101b** — for `tokens` the engine would bring:
**Heron-Blessed Geist** {4}{W} — Creature — Spirit 3/3
> Flying
> {3}{W}, Exile this card from your graveyard: Create two 1/1 white Spirit creature tokens with flying. Activate only if you control an enchantment and only as a sorcery.

---

### C102
**Lucky the Pizza Dog** {1}{G} — Legendary Creature — Dog 2/2
> Whenever you cast a Cat, Dog, or Hero spell, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> At the beginning of each end step, if you gained life this turn, put a +1/+1 counter on Lucky.

The engine says it looks for: `lifegain`, `tribe-cat|dog|hero`

**P102a** — for `tribe-cat|dog|hero` the engine would bring:
**Knight of Wundagore** {1}{G} — Creature — Cat Knight Villain 2/1
> Trample
> Whenever you put a +1/+1 counter on another creature, put a +1/+1 counter on this creature. This ability triggers only once each turn.

**P102b** — for `tribe-cat|dog|hero` the engine would bring:
**Long-Bodied Grey Dog** {3} — Creature — Dog 2/2
> Flash
> Reach
> When this creature enters, create a tapped Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P102c** — for `lifegain` the engine would bring:
**Sacred White Deer** {1}{G} — Creature — Elk 2/2
> {3}{G}, {T}: You gain 4 life. Activate only if you control a Yanggu planeswalker.

**P102d** — for `lifegain` the engine would bring:
**Witch's Oven** {1} — Artifact
> {T}, Sacrifice a creature: Create a Food token. If the sacrificed creature's toughness was 4 or greater, create two Food tokens instead. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C103
**Kiora of Salt and Sand** {1}{G}{U} — Legendary Creature — Merfolk Noble 2/4
> Whenever you attack, if you've activated a loyalty ability this turn, untap target attacking creature. It can't be blocked this turn.
> Planeswalkers you control have "[−8]: Create an 8/8 blue Leviathan creature token with hexproof."

The engine says it looks for: `planeswalkers`, `saboteur`

**P103a** — for `planeswalkers` the engine would bring:
**Vraska, Swarm's Eminence** {2}{B/G}{B/G} — Legendary Planeswalker — Vraska
> Whenever a creature you control with deathtouch deals damage to a player or planeswalker, put a +1/+1 counter on that creature.
> −2: Create a 1/1 black Assassin creature token with deathtouch and "Whenever this token deals damage to a planeswalker, destroy that planeswalker."

**P103b** — for `planeswalkers` the engine would bring:
**Ashiok, Dream Render** {1}{U/B}{U/B} — Legendary Planeswalker — Ashiok
> Spells and abilities your opponents control can't cause their controller to search their library.
> −1: Target player mills four cards. Then exile each opponent's graveyard.

**P103c** — for `saboteur` the engine would bring:
**Undercover Crocodelf** {4}{G}{U} — Creature — Elf Crocodile Detective 5/5
> Whenever this creature deals combat damage to a player, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Disguise {3}{G/U}{G/U} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

**P103d** — for `saboteur` the engine would bring:
**Jeskai Shrinekeeper** {2}{U}{R}{W} — Creature — Dragon 3/3
> Flying, haste
> Whenever this creature deals combat damage to a player, you gain 1 life and draw a card.

---

### C104
**Mayael's Aria** {R}{G}{W} — Enchantment
> At the beginning of your upkeep, put a +1/+1 counter on each creature you control if you control a creature with power 5 or greater. Then you gain 10 life if you control a creature with power 10 or greater. Then you win the game if you control a creature with power 20 or greater.

The engine says it looks for: `has:creature+pow>=5`

**P104a** — for `has:creature+pow>=5` the engine would bring:
**Blast-Furnace Hellkite** {7}{R}{R} — Creature — Dragon 5/5
> Artifact offering (You may cast this spell as though it had flash by sacrificing an artifact and paying the difference in mana costs between this and the sacrificed artifact. Mana cost includes color.)
> Flying, double strike
> Creatures attacking your opponents have double strike.

**P104b** — for `has:creature+pow>=5` the engine would bring:
**The Squadron Sinister** {5}{U}{R} — Legendary Creature — Human Villain 5/5
> Flying, haste
> Other Villains you control get +2/+2 and have flying and haste.
> Mayhem {3}{U}{R} (You may cast this card from your graveyard for {3}{U}{R} if you discarded it this turn. Timing rules still apply.)

---

### C105
**Dross Harvester** {1}{B}{B} — Creature — Horror 4/4
> Protection from white
> At the beginning of your end step, you lose 4 life.
> Whenever a creature dies, you gain 2 life.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P105a** — for `sac-outlet` the engine would bring:
**Undercity Necrolisk** {3}{B} — Creature — Zombie Lizard 3/3
> {1}, Sacrifice another creature: Put a +1/+1 counter on this creature. It gains menace until end of turn. Activate only as a sorcery. (It can't be blocked except by two or more creatures.)

**P105b** — for `sac-outlet` the engine would bring:
**Kingpin's Enforcers** {2}{B} — Creature — Human Villain 2/3
> Lifelink
> {2}{B}, Sacrifice an artifact or creature: Draw a card.

**P105c** — for `sacrifice` the engine would bring:
**Insidious Roots** {B}{G} — Enchantment
> Creature tokens you control have "{T}: Add one mana of any color."
> Whenever one or more creature cards leave your graveyard, create a 0/1 green Plant creature token, then put a +1/+1 counter on each Plant you control.

**P105d** — for `sacrifice` the engine would bring:
**Mardu Charm** {R}{W}{B} — Instant
> Choose one —
> • Mardu Charm deals 4 damage to target creature.
> • Create two 1/1 white Warrior creature tokens. They gain first strike until end of turn.
> • Target opponent reveals their hand. You choose a noncreature, nonland card from it. That player discards that card.

---

### C106
**Thoughtbound Phantasm** {U} — Creature — Spirit 2/2
> Defender
> Whenever you surveil, put a +1/+1 counter on this creature.
> As long as this creature has three or more +1/+1 counters on it, it can attack as though it didn't have defender.

The engine says it looks for: `has:card+surveil`

**P106a** — for `has:card+surveil` the engine would bring:
**Falcon, Winged Wonder** {4}{U} — Legendary Creature — Human Hero 3/4
> Flying
> Avian Telepathy — When Falcon enters, create Redwing, a legendary 1/1 blue Bird Scout creature token with flying and "Whenever Redwing attacks, surveil 1." (Look at the top card of your library. You may put it into your graveyard.)

**P106b** — for `has:card+surveil` the engine would bring:
**Found Footage** {1} — Artifact — Clue
> You may look at face-down creatures your opponents control any time.
> {2}, Sacrifice this artifact: Surveil 2, then draw a card. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

---

### C107
**Monoskelion** {2} — Artifact Creature — Construct 1/1
> This creature enters with a +1/+1 counter on it.
> {1}, Remove a +1/+1 counter from this creature: It deals 1 damage to any target.

The engine says it looks for: `counters`, `proliferate`

**P107a** — for `proliferate` the engine would bring:
**Martyr for the Cause** {1}{W} — Creature — Human Soldier 2/2
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P107b** — for `proliferate` the engine would bring:
**Scheming Aspirant** {1}{B} — Creature — Phyrexian Advisor 1/3
> Whenever you proliferate, each opponent loses 2 life and you gain 2 life.

**P107c** — for `counters` the engine would bring:
**Gryffwing Cavalry** {3}{W} — Creature — Human Knight 2/2
> Flying
> Training (Whenever this creature attacks with another creature with greater power, put a +1/+1 counter on this creature.)
> Whenever this creature attacks, you may pay {1}{W}. If you do, target attacking creature without flying gains flying until end of turn.

**P107d** — for `counters` the engine would bring:
**Arcbound Whelp** {3}{R} — Artifact Creature — Dragon 0/0
> Flying
> {R}: This creature gets +1/+0 until end of turn.
> Modular 2 (This creature enters with two +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

---

### C108
**Desert's Due** {1}{B} — Instant
> Target creature gets -2/-2 until end of turn. It gets an additional -1/-1 until end of turn for each Desert you control.

The engine says it looks for: `has:desert`

(no card in the pool supplies `has:desert`)

---

### C109
**Cherished Hatchling** {1}{G} — Creature — Dinosaur 2/1
> When this creature dies, you may cast Dinosaur spells this turn as though they had flash, and whenever you cast a Dinosaur spell this turn, it gains "When this creature enters, you may have it fight another target creature."

The engine says it looks for: `has:dinosaur`, `sac-outlet`

**P109a** — for `sac-outlet` the engine would bring:
**Orochi Eggwatcher // Shidako, Broodmistress** {2}{G} — Creature — Snake Shaman // Legendary Creature — Snake Shaman 1/1
> {2}{G}, {T}: Create a 1/1 green Snake creature token. If you control ten or more creatures, flip this creature. // {G}, Sacrifice a creature: Target creature gets +3/+3 until end of turn.

**P109b** — for `sac-outlet` the engine would bring:
**Relic Vial** {3} — Artifact
> {2}, {T}, Sacrifice a creature: Draw a card.
> As long as you control a Cleric, this artifact has "Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life."

**P109c** — for `has:dinosaur` the engine would bring:
**Gladewalker Ritualist** {2}{G} — Creature — Shapeshifter 3/3
> Changeling (This card is every creature type.)
> Whenever another creature you control named Gladewalker Ritualist enters, draw a card.

**P109d** — for `has:dinosaur` the engine would bring:
**Terrian, World Tyrant** {2}{G}{G}{G} — Legendary Creature — Dinosaur Ooze 9/7
> 

---

### C110
**Champions of the Perfect** {3}{G} — Creature — Elf Warrior 6/6
> As an additional cost to cast this spell, behold an Elf and exile it. (Exile an Elf you control or an Elf card from your hand.)
> Whenever you cast a creature spell, draw a card.
> When this creature leaves the battlefield, return the exiled card to its owner's hand.

The engine says it looks for: `tribe-elf`

**P110a** — for `tribe-elf` the engine would bring:
**Eclipsed Elf** {B/G}{B/G}{B/G} — Creature — Elf Scout 3/2
> When this creature enters, look at the top four cards of your library. You may reveal an Elf, Swamp, or Forest card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

**P110b** — for `tribe-elf` the engine would bring:
**Greenseeker** {G} — Creature — Elf Spellshaper 1/1
> {G}, {T}, Discard a card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.

---

### C111
**Monk of the Open Hand** {W} — Creature — Elf Monk 1/1
> Flurry of Blows — Whenever you cast your second spell each turn, put a +1/+1 counter on this creature.

The engine says it looks for: `second-spell`

**P111a** — for `second-spell` the engine would bring:
**Lorehold Charm** {R}{W} — Instant
> Choose one —
> • Each opponent sacrifices a nontoken artifact of their choice.
> • Return target artifact or creature card with mana value 2 or less from your graveyard to the battlefield.
> • Creatures you control get +1/+1 and gain trample until end of turn.

**P111b** — for `second-spell` the engine would bring:
**Adamant Will** {1}{W} — Instant
> Target creature gets +2/+2 and gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

---

### C112
**Raka Disciple** {R} — Creature — Minotaur Wizard 1/1
> {W}, {T}: Prevent the next 1 damage that would be dealt to any target this turn.
> {U}, {T}: Target creature gains flying until end of turn.

The engine says it looks for: `saboteur`

**P112a** — for `saboteur` the engine would bring:
**Havengul Vampire** {3}{R} — Creature — Vampire 2/2
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.
> Whenever another creature dies, put a +1/+1 counter on this creature.

**P112b** — for `saboteur` the engine would bring:
**Grotag Night-Runner** {2}{R} — Creature — Goblin Rogue 2/3
> Whenever this creature deals combat damage to a player, exile the top card of your library. You may play that card this turn.

---

### C113
**Dredging Claw** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has menace. (It can't be blocked except by two or more creatures.)
> Whenever a creature enters from your graveyard, you may attach this Equipment to it.
> Equip {1}{B} ({1}{B}: Attach to target creature you control. Equip only as a sorcery.)

The engine says it looks for: `graveyard`, `saboteur`, `reanimation`

**P113a** — for `reanimation` the engine would bring:
**Claim // Fame** {B} // {1}{R} — Sorcery // Sorcery
> Return target creature card with mana value 2 or less from your graveyard to the battlefield. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Target creature gets +2/+0 and gains haste until end of turn.

**P113b** — for `reanimation` the engine would bring:
**Whisper, Blood Liturgist** {3}{B} — Legendary Creature — Human Cleric 2/2
> {T}, Sacrifice two creatures: Return target creature card from your graveyard to the battlefield.

**P113c** — for `saboteur` the engine would bring:
**Headless Specter** {1}{B}{B} — Creature — Specter 2/2
> Flying
> Hellbent — Whenever this creature deals combat damage to a player, if you have no cards in hand, that player discards a card at random.

**P113d** — for `saboteur` the engine would bring:
**Yuan-Ti Fang-Blade** {2}{B} — Creature — Snake Rogue 2/2
> Deathtouch
> Whenever this creature deals combat damage to a player, venture into the dungeon. (Enter the first room or advance to the next room.)

**P113e** — for `graveyard` the engine would bring:
**Sludge Titan** {4}{B/G}{B/G} — Creature — Zombie Giant 6/6
> Trample
> Whenever this creature enters or attacks, mill five cards. You may put a creature card and/or a land card from among them into your hand.

**P113f** — for `graveyard` the engine would bring:
**Evangel of Synthesis** {U}{B} — Creature — Phyrexian Human Cleric 2/3
> When this creature enters, draw a card, then discard a card.
> As long as you've drawn two or more cards this turn, this creature gets +1/+0 and has menace.

---

### C114
**Collision Course** {1}{W} — Sorcery
> Choose one —
> • Collision Course deals X damage to target creature, where X is the number of permanents you control that are creatures and/or Vehicles.
> • Destroy target artifact.

The engine says it looks for: `vehicles`

**P114a** — for `vehicles` the engine would bring:
**Midnight Crusader Shuttle** {4} — Artifact — Vehicle 3/4
> Midnight Entity — Whenever this Vehicle attacks, defending player faces a villainous choice — That player sacrifices a creature of their choice, or you gain control of a creature of your choice that player controls until end of turn. If you gain control of a creature this way, tap it, and it's attacking that player.
> Crew 2

**P114b** — for `vehicles` the engine would bring:
**Adventurer's Airship** {3} — Artifact — Vehicle 3/2
> Flying
> Whenever this Vehicle attacks, draw a card, then discard a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C115
**Swashbuckler Extraordinaire** {2}{R} — Creature — Dragon Rogue Warrior 2/2
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Whenever you attack, you may sacrifice one or more Treasures. When you do, up to that many target creatures gain double strike until end of turn.

The engine says it looks for: `treasure`

**P115a** — for `treasure` the engine would bring:
**Piggy Bank** {1}{R} — Artifact Creature — Boar Toy 3/2
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P115b** — for `treasure` the engine would bring:
**Goblin Glasswright // Craft with Pride** {1}{R} // {R} — Creature — Goblin Sorcerer // Sorcery 2/2
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C116
**Maw of Kozilek** {3}{R} — Creature — Eldrazi Drone 2/5
> Devoid (This card has no color.)
> {C}: This creature gets +2/-2 until end of turn. ({C} represents colorless mana.)

The engine says it looks for: `colorless`, `colorless-mana`

**P116a** — for `colorless` the engine would bring:
**Boulderborn Dragon** {5} — Artifact Creature — Dragon 3/3
> Flying, vigilance
> Whenever this creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P116b** — for `colorless` the engine would bring:
**Silver Deputy** {2} — Artifact Creature — Mercenary 1/2
> When this creature enters, you may search your library for a basic land card or a Desert card, reveal it, then shuffle and put it on top.
> {T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery.

**P116c** — for `colorless-mana` the engine would bring:
**Ichor Elixir** {4} — Artifact
> If you would roll one or more planar dice, instead roll that many planar dice plus one and ignore one.
> {T}: Add {C}{C}.

**P116d** — for `colorless-mana` the engine would bring:
**Guardian Idol** {2} — Artifact
> This artifact enters tapped.
> {T}: Add {C}.
> {2}: This artifact becomes a 2/2 Golem artifact creature until end of turn.

---

### C117
**Glistening Sphere** {3} — Artifact
> This artifact enters tapped.
> When this artifact enters, proliferate.
> {T}: Add one mana of any color.
> Corrupted — {T}: Add three mana of any one color. Activate only if an opponent has three or more poison counters.

The engine says it looks for: `counters`, `poison`

**P117a** — for `poison` the engine would bring:
**Dune Mover** {2} — Artifact Creature — Phyrexian Golem 2/1
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

**P117b** — for `poison` the engine would bring:
**Viridian Corrupter** {1}{G}{G} — Creature — Phyrexian Elf Shaman 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature enters, destroy target artifact.

**P117c** — for `counters` the engine would bring:
**Dragonscale Boon** {3}{G} — Instant
> Put two +1/+1 counters on target creature and untap it.

**P117d** — for `counters` the engine would bring:
**Arcbound Reclaimer** {4} — Artifact Creature — Golem 0/0
> Remove a +1/+1 counter from this creature: Put target artifact card from your graveyard on top of your library.
> Modular 2 (This creature enters with two +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

---

### C118
**Druid of the Spade** {2}{G} — Creature — Rabbit Druid 2/3
> As long as you control a token, this creature gets +2/+0 and has trample.

The engine says it looks for: `tokens`

**P118a** — for `tokens` the engine would bring:
**Pet Avengers** {3}{G} — Creature — Dragon Cat Dog Bird Frog Hero 4/4
> Reach
> Power-up — {6}{G}: Put a +1/+1 counter on this creature and create a 3/2 white Hero creature token with vigilance. (Activate each power-up ability only once. Reduce the cost by its mana cost if it entered this turn.)

**P118b** — for `tokens` the engine would bring:
**Arboreal Alliance** {X}{G}{G} — Enchantment
> When this enchantment enters, create an X/X green Treefolk creature token.
> Whenever you attack with one or more Elves, populate. (Create a token that's a copy of a creature token you control.)

---

### C119
**Reconnaissance Partition** {4} — Artifact Creature — Borg 3/3
> This creature enters with two charge counters on it.
> {T}, Remove a counter from this creature: Choose one —
> • Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> • Draw a card.

The engine says it looks for: `proliferate`

**P119a** — for `proliferate` the engine would bring:
**Maulfist Revolutionary** {1}{G}{G} — Creature — Human Warrior 3/3
> Trample
> When this creature enters or dies, for each kind of counter on target permanent or player, give that permanent or player another counter of that kind.

**P119b** — for `proliferate` the engine would bring:
**Venser, Corpse Puppet** {U}{B} — Legendary Creature — Phyrexian Zombie Wizard 1/3
> Lifelink, toxic 1
> Whenever you proliferate, choose one —
> • If you don't control a creature named The Hollow Sentinel, create The Hollow Sentinel, a legendary 3/3 colorless Phyrexian Golem artifact creature token.
> • Target artifact creature you control gains flying and lifelink until end of turn.

---

### C120
**Danitha, Spear of Agony** {2}{B} — Legendary Creature — Human Knight 2/2
> First strike
> Whenever you cast a spell that targets an opponent or a creature an opponent controls, put a +1/+1 counter on Danitha.

The engine says it looks for: `spells`, `interaction`

**P120a** — for `interaction` the engine would bring:
**Flaying Tendrils** {1}{B}{B} — Sorcery
> Devoid (This card has no color.)
> All creatures get -2/-2 until end of turn. If a creature would die this turn, exile it instead.

**P120b** — for `interaction` the engine would bring:
**Undercity Plague** {4}{B}{B} — Sorcery
> Target player loses 1 life, discards a card, then sacrifices a permanent of their choice.
> Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

**P120c** — for `spells` the engine would bring:
**Chain of Smog** {1}{B} — Sorcery
> Target player discards two cards. That player may copy this spell and may choose a new target for that copy.

**P120d** — for `spells` the engine would bring:
**Path of Peril** {1}{B}{B} — Sorcery
> Cleave {4}{W}{B} (You may cast this spell for its cleave cost. If you do, remove the words in square brackets.)
> Destroy all creatures [with mana value 2 or less].
