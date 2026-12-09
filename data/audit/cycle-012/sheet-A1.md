# Pairing audit cycle-012, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-012/A1.txt.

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

### C021
**Geistflame Reservoir** {2}{R} — Artifact
> Whenever you cast an instant or sorcery spell, put a charge counter on this artifact.
> {1}{R}, {T}, Remove any number of charge counters from this artifact: It deals that much damage to any target.
> {1}{R}, {T}: Exile the top card of your library. You may play that card this turn.

The engine says it looks for: `spells`

**P021a** — for `spells` the engine would bring:
**Glimpse the Impossible** {2}{R} — Sorcery
> Exile the top three cards of your library. You may play those cards this turn. At the beginning of the next end step, if any of those cards remain exiled, put them into your graveyard, then create a 0/1 colorless Eldrazi Spawn creature token for each card put into your graveyard this way. Those tokens have "Sacrifice this token: Add {C}."

**P021b** — for `spells` the engine would bring:
**Riveteers Charm** {B}{R}{G} — Instant
> Choose one —
> • Target opponent sacrifices a creature or planeswalker they control with the greatest mana value among creatures and planeswalkers they control.
> • Exile the top three cards of your library. Until your next end step, you may play those cards.
> • Exile target player's graveyard.

---

### C022
**Waterlogged Teachings // Inundated Archive** {3}{U/B} — Instant // Land
> Search your library for an instant card or a card with flash, reveal it, put it into your hand, then shuffle. // This land enters tapped.
> {T}: Add {U} or {B}.

The engine says it looks for: `has:card+flash`, `flash`

**P022a** — for `flash` the engine would bring:
**Out of Air** {2}{U}{U} — Instant
> This spell costs {2} less to cast if it targets a creature spell.
> Counter target spell.

**P022b** — for `flash` the engine would bring:
**Wesley Crusher, Starfleet Cadet** {2}{U}{U} — Legendary Creature — Human Officer 2/2
> Flash
> When Wesley Crusher enters, choose two —
> • Counter target noncreature spell unless its controller pays {2}.
> • Return target creature with mana value 2 or less to its owner's hand.
> • Target creature can't be blocked this turn.
> • Target player draws two cards, then discards two cards.

**P022c** — for `has:card+flash` the engine would bring:
**Gush** {4}{U} — Instant
> You may return two Islands you control to their owner's hand rather than pay this spell's mana cost.
> Draw two cards.

**P022d** — for `has:card+flash` the engine would bring:
**Not Dead After All** {B} — Instant
> Until end of turn, target creature you control gains "When this creature dies, return it to the battlefield tapped under its owner's control, then create a Wicked Role token attached to it." (Enchanted creature gets +1/+1. When this token is put into a graveyard, each opponent loses 1 life.)

---

### C023
**Pompous Battlemage // Improvised Act** {R} // {R} — Creature — Goblin Sorcerer // Sorcery 1/1
> Prowess
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // You may discard a card. If you do, draw a card.

The engine says it looks for: `noncreature`

**P023a** — for `noncreature` the engine would bring:
**Guidelight Matrix** {2} — Artifact
> When this artifact enters, draw a card.
> {2}, {T}: Target Mount you control becomes saddled until end of turn. Activate only as a sorcery.
> {2}, {T}: Target Vehicle you control becomes an artifact creature until end of turn.

**P023b** — for `noncreature` the engine would bring:
**K'Vort-Class Raider** {4} — Artifact — Spacecraft 5/3
> During your turn, this Spacecraft and creatures you control have hexproof.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 4+.)
> 4+ | Flying, menace, haste

---

### C024
**Drivnod, Carnage Dominus** {3}{B}{B} — Legendary Creature — Phyrexian Horror 8/3
> If a creature dying causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.
> {B/P}{B/P}, Exile three creature cards from your graveyard: Put an indestructible counter on Drivnod. ({B/P} can be paid with either {B} or 2 life.)

The engine says it looks for: `graveyard`, `sacrifice`, `death-trigger`, `sac-outlet`, `mill`

**P024a** — for `sac-outlet` the engine would bring:
**Spontaneous Combustion** {1}{B}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Spontaneous Combustion deals 3 damage to each creature.

**P024b** — for `sac-outlet` the engine would bring:
**Sidequest: Hunt the Mark // Yiazmat, Ultimate Mark** {3}{B}{B} — Enchantment // Legendary Creature — Dragon
> When this enchantment enters, destroy up to one target creature.
> At the beginning of your end step, if a creature died under an opponent's control this turn, create a Treasure token. Then if you control three or more Treasures, transform this enchantment. // {1}{B}, Sacrifice another creature or artifact: Yiazmat gains indestructible until end of turn. Tap it.

**P024c** — for `sacrifice` the engine would bring:
**Shambling Goblin** {B} — Creature — Zombie Goblin 1/1
> When this creature dies, target creature an opponent controls gets -1/-1 until end of turn.

**P024d** — for `sacrifice` the engine would bring:
**Start // Finish** {2}{W} // {2}{B} — Instant // Sorcery
> Create two 1/1 white Warrior creature tokens with vigilance. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> As an additional cost to cast this spell, sacrifice a creature.
> Destroy target creature.

**P024e** — for `mill` the engine would bring:
**One Ring to Rule Them All** {2}{B}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — The Ring tempts you, then each player mills cards equal to your Ring-bearer's power.
> II — Destroy all nonlegendary creatures.
> III — Each opponent loses 1 life for each creature card in that player's graveyard.

**P024f** — for `mill` the engine would bring:
**Shadow Prophecy** {2}{B} — Instant
> Domain — Look at the top X cards of your library, where X is the number of basic land types among lands you control. Put up to two of them into your hand and the rest into your graveyard. You lose 2 life.

---

### C025
**Conversion Apparatus** {3} — Artifact
> {T}: Add {C}.
> {3}, {T}: You get {E}{E}{E} (three energy counters).
> {T}, Pay {E}{E}{E}: Add three mana in any combination of colors.

The engine says it looks for: `energy`

**P025a** — for `energy` the engine would bring:
**Robobrain War Mind** {3}{U} — Artifact Creature — Robot */5
> Robobrain War Mind's power is equal to the number of cards in your hand.
> When this creature enters, you get an amount of {E} (energy counters) equal to the number of artifact creatures you control.
> Whenever this creature attacks, you may pay {E}{E}{E}. If you do, draw a card.

**P025b** — for `energy` the engine would bring:
**Brotherhood Scribe** {1}{W} — Creature — Human Artificer 1/3
> Metalcraft — {T}: You get {E} (an energy counter). Activate only if you control three or more artifacts.
> Whenever you get one or more {E} during your turn, creatures you control get +1/+1 until end of turn.

---

### C026
**Otrimi, the Ever-Playful** {3}{B}{G}{U} — Legendary Creature — Nightmare Beast 6/6
> Mutate {1}{B}{G}{U} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
> Trample
> Whenever this creature deals combat damage to a player, return target creature card with mutate from your graveyard to your hand.

The engine says it looks for: `evasion-granting`, `discard`, `mill`

**P026a** — for `evasion-granting` the engine would bring:
**Phantom Blade** {4}{B} — Artifact — Equipment
> When this Equipment enters, attach it to up to one target creature you control. Destroy up to one other target creature.
> Equipped creature gets +1/+1 and has menace. (It can't be blocked except by two or more creatures.)
> Equip {2}

**P026b** — for `evasion-granting` the engine would bring:
**New Prahv Guildmage** {W}{U} — Creature — Human Wizard 2/2
> {W}{U}: Target creature gains flying until end of turn.
> {3}{W}{U}: Detain target nonland permanent an opponent controls. (Until your next turn, that permanent can't attack or block and its activated abilities can't be activated.)

**P026c** — for `mill` the engine would bring:
**Malevolent Rumble** {1}{G} — Sorcery
> Reveal the top four cards of your library. You may put a permanent card from among them into your hand. Put the rest into your graveyard. Create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

**P026d** — for `mill` the engine would bring:
**Sage's Row Denizen** {2}{U} — Creature — Vedalken Wizard 2/3
> Whenever another blue creature you control enters, target player mills two cards.

**P026e** — for `discard` the engine would bring:
**Kasmina, Enigmatic Mentor** {3}{U} — Legendary Planeswalker — Kasmina
> Spells your opponents cast that target a creature or planeswalker you control cost {2} more to cast.
> −2: Create a 2/2 blue Wizard creature token. Draw a card, then discard a card.

**P026f** — for `discard` the engine would bring:
**Cryptbreaker** {B} — Creature — Zombie 1/1
> {1}{B}, {T}, Discard a card: Create a 2/2 black Zombie creature token.
> Tap three untapped Zombies you control: You draw a card and lose 1 life.

---

### C027
**The Spear of Leonidas** {2}{R} — Legendary Artifact — Equipment
> Whenever equipped creature attacks, choose one —
> • Bull Rush — It gains double strike until end of turn.
> • Summon — Create Phobos, a legendary 3/2 red Horse creature token.
> • Revelation — Discard two cards, then draw two cards.
> Equip {2}

The engine says it looks for: `graveyard-ability`

**P027a** — for `graveyard-ability` the engine would bring:
**Fires of Undeath** {2}{R} — Instant
> Fires of Undeath deals 2 damage to any target.
> Flashback {5}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P027b** — for `graveyard-ability` the engine would bring:
**Abandon the Post** {1}{R} — Sorcery
> Up to two target creatures can't block this turn.
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C028
**Cyberdrive Awakener** {5}{U} — Artifact Creature — Construct 4/4
> Flying
> Other artifact creatures you control have flying.
> When this creature enters, each noncreature artifact you control becomes a 4/4 artifact creature until end of turn.

The engine says it looks for: `artifacts`, `has:artifact+creature`

**P028a** — for `artifacts` the engine would bring:
**Rotating Fireplace** {3} — Artifact
> This artifact enters tapped with a time counter on it.
> {T}: Add an amount of {C} equal to the number of time counters on this artifact.
> {4}, {T}: Time travel. Activate only as a sorcery. (For each suspended card you own and each permanent you control with a time counter on it, you may add or remove a time counter.)

**P028b** — for `artifacts` the engine would bring:
**Spider-Mobile** {3} — Artifact — Vehicle 3/3
> Trample
> Whenever this Vehicle attacks or blocks, it gets +1/+1 until end of turn for each Spider you control.
> Crew 2

**P028c** — for `has:artifact+creature` the engine would bring:
**Karn, Gilded Guardian** {2/W}{2/U}{2/B}{2/R}{2/G} — Legendary Artifact Creature — Golem 5/5
> Vigilance, trample
> When Karn enters, draw a card for each color among other artifacts you control.

**P028d** — for `has:artifact+creature` the engine would bring:
**Ornithopter of Paradise** {2} — Artifact Creature — Thopter 0/2
> Flying
> {T}: Add one mana of any color.

---

### C029
**Calix, Guided by Fate** {1}{G}{W} — Legendary Enchantment Creature — Human Druid 2/2
> Constellation — Whenever Calix or another enchantment you control enters, put a +1/+1 counter on target creature.
> Whenever Calix or an enchanted creature you control deals combat damage to a player, you may create a token that's a copy of a nonlegendary enchantment you control. Do this only once each turn.

The engine says it looks for: `enchantments`

**P029a** — for `enchantments` the engine would bring:
**Marked by Honor** {3}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 and has vigilance. (Attacking doesn't cause it to tap.)

**P029b** — for `enchantments` the engine would bring:
**Ephara's Enlightenment** {1}{W}{U} — Enchantment — Aura
> Enchant creature
> When this Aura enters, put a +1/+1 counter on enchanted creature.
> Enchanted creature has flying.
> Whenever a creature you control enters, you may return this Aura to its owner's hand.

---

### C030
**Tablet of Compleation** {2} — Artifact
> {T}: Put an oil counter on this artifact.
> {T}: Add {C}. Activate only if this artifact has two or more oil counters on it.
> {1}, {T}: Draw a card. Activate only if this artifact has five or more oil counters on it.

The engine says it looks for: `proliferate`

**P030a** — for `proliferate` the engine would bring:
**Dramatist's Puppet** {4} — Artifact Creature — Construct 2/4
> When this creature enters, for each kind of counter on target permanent, put another counter of that kind on it or remove one from it.

**P030b** — for `proliferate` the engine would bring:
**Scheming Aspirant** {1}{B} — Creature — Phyrexian Advisor 1/3
> Whenever you proliferate, each opponent loses 2 life and you gain 2 life.

---

### C031
**Nirkana Assassin** {2}{B} — Creature — Vampire Assassin Ally 2/3
> Whenever you gain life, this creature gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy it.)

The engine says it looks for: `lifegain`

**P031a** — for `lifegain` the engine would bring:
**Shattered Seraph** {4}{W}{U}{B} — Creature — Angel Rogue 4/4
> Flying
> When this creature enters, you gain 3 life.
> {2}, Exile this card from your hand: Target land gains "{T}: Add {W}, {U}, or {B}" until this card is cast from exile. You may cast this card for as long as it remains exiled.

**P031b** — for `lifegain` the engine would bring:
**Witch's Cauldron** {B} — Artifact
> {1}{B}, {T}, Sacrifice a creature: You gain 1 life and draw a card.

---

### C032
**Kurkesh, Onakke Ancient** {2}{R}{R} — Legendary Creature — Ogre Spirit 4/3
> Whenever you activate an ability of an artifact, if it isn't a mana ability, you may pay {R}. If you do, copy that ability. You may choose new targets for the copy.

The engine says it looks for: `artifacts`, `activated-ability`

**P032a** — for `activated-ability` the engine would bring:
**Professor Zei, Anthropologist** {U/R}{U/R} — Legendary Creature — Human Advisor Ally 0/3
> {T}, Discard a card: Draw a card.
> {1}, {T}, Sacrifice Professor Zei: Return target instant or sorcery card from your graveyard to your hand. Activate only during your turn.

**P032b** — for `activated-ability` the engine would bring:
**Goblin Bangchuckers** {2}{R}{R} — Creature — Goblin Warrior 2/2
> {T}: Flip a coin. If you win the flip, this creature deals 2 damage to any target. If you lose the flip, this creature deals 2 damage to itself.

**P032c** — for `artifacts` the engine would bring:
**Tamiyo's Journal** {5} — Legendary Artifact — Book
> At the beginning of your upkeep, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> {T}, Sacrifice three Clues: Search your library for a card, put that card into your hand, then shuffle.

**P032d** — for `artifacts` the engine would bring:
**Mirran Banesplitter** {R} — Artifact — Equipment
> Flash
> When this Equipment enters, attach it to target creature you control.
> Equipped creature gets +2/+0.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

---

### C033
**The Indomitable** {2}{U}{U} — Legendary Artifact — Vehicle 6/6
> Trample
> Whenever a creature you control deals combat damage to a player, draw a card.
> Crew 3
> You may cast this card from your graveyard as long as you control three or more tapped Pirates and/or Vehicles.

The engine says it looks for: `vehicles`, `discard`, `mill`, `tribe-pirate`

**P033a** — for `discard` the engine would bring:
**Enclave Cryptologist** {U} — Creature — Merfolk Wizard 0/1
> Level up {1}{U} ({1}{U}: Put a level counter on this. Level up only as a sorcery.)
> LEVEL 1-2
> 0/1
> {T}: Draw a card, then discard a card.
> LEVEL 3+
> 0/1
> {T}: Draw a card.

**P033b** — for `discard` the engine would bring:
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

**P033c** — for `mill` the engine would bring:
**Ashiok, Dream Render** {1}{U/B}{U/B} — Legendary Planeswalker — Ashiok
> Spells and abilities your opponents control can't cause their controller to search their library.
> −1: Target player mills four cards. Then exile each opponent's graveyard.

**P033d** — for `mill` the engine would bring:
**Scattered Thoughts** {3}{U} — Instant
> Look at the top four cards of your library. Put two of those cards into your hand and the rest into your graveyard.

**P033e** — for `vehicles` the engine would bring:
**Meldweb Strider** {4}{U} — Artifact — Vehicle 5/5
> Vigilance
> This Vehicle enters with an oil counter on it.
> Remove an oil counter from this Vehicle: It becomes an artifact creature until end of turn.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P033f** — for `vehicles` the engine would bring:
**Guidelight Pathmaker** {4}{W}{U} — Artifact — Vehicle 6/5
> Vigilance
> When this Vehicle enters, you may search your library for an artifact card and reveal it. Put it onto the battlefield if its mana value is 2 or less. Otherwise, put it into your hand. If you search your library this way, shuffle.
> Crew 2

---

### C034
**Glacial Dragonhunt** {U}{R} — Sorcery
> Draw a card, then you may discard a card. When you discard a nonland card this way, Glacial Dragonhunt deals 3 damage to target creature.
> Harmonize {4}{U}{R} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

The engine says it looks for: `discard`, `mill`, `graveyard-ability`

**P034a** — for `discard` the engine would bring:
**Unstable Experiment** {1}{U} — Instant
> Target player draws a card, then up to one target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P034b** — for `discard` the engine would bring:
**Blood Servitor** {3} — Artifact Creature — Construct 2/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P034c** — for `mill` the engine would bring:
**Laboratory Brute** {3}{U} — Creature — Zombie Horror 3/3
> When this creature enters, mill four cards.

**P034d** — for `mill` the engine would bring:
**Diligent Excavator** {1}{U} — Creature — Human Artificer 1/3
> Whenever you cast a historic spell, target player mills two cards. (Artifacts, legendaries, and Sagas are historic.)

**P034e** — for `graveyard-ability` the engine would bring:
**Pyrewild Shaman** {2}{R} — Creature — Goblin Shaman 3/1
> Bloodrush — {1}{R}, Discard this card: Target attacking creature gets +3/+1 until end of turn.
> Whenever one or more creatures you control deal combat damage to a player, if this card is in your graveyard, you may pay {3}. If you do, return this card to your hand.

**P034f** — for `graveyard-ability` the engine would bring:
**Jund 'Em Out** {B}{R}{G} — Sorcery
> Retrace (Sorry, no room for reminder text.)
> Choose one at random. Create a copy of the chosen card. You may cast the copy without paying its mana cost.
> • Abrupt Decay
> • Blightning
> • Bloodbraid Elf
> • Lightning Bolt
> • Liliana of the Veil
> • Tarmogoyf

---

### C035
**Goldberry, River-Daughter** {1}{U} — Legendary Creature — Nymph 1/3
> {T}: Move a counter of each kind not on Goldberry from another target permanent you control onto Goldberry.
> {U}, {T}: Move one or more counters from Goldberry onto another target permanent you control. If you do, draw a card.

The engine says it looks for: `counters`

**P035a** — for `counters` the engine would bring:
**Riku of Many Paths** {G}{U}{R} — Legendary Creature — Human Wizard 3/3
> Whenever you cast a modal spell, choose up to X, where X is the number of times you chose a mode for that spell —
> • Exile the top card of your library. Until the end of your next turn, you may play it.
> • Put a +1/+1 counter on Riku. It gains trample until end of turn.
> • Create a 1/1 blue Bird creature token with flying.

**P035b** — for `counters` the engine would bring:
**Textbook Tabulator** {2}{U} — Creature — Frog Wizard 0/3
> Increment (Whenever you cast a spell, if the amount of mana you spent is greater than this creature's power or toughness, put a +1/+1 counter on this creature.)
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

---

### C036
**Phyresis** {1}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature has infect. (It deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

The engine says it looks for: `poison`

**P036a** — for `poison` the engine would bring:
**Kinzu of the Bleak Coven** {4}{B} — Legendary Creature — Phyrexian Vampire 5/4
> Flying
> Whenever another nontoken creature you control dies, you may pay 2 life and exile it. If you do, create a token that's a copy of that creature, except it's 1/1 and has toxic 1. (Players dealt combat damage by it also get a poison counter.)

**P036b** — for `poison` the engine would bring:
**Necropede** {2} — Artifact Creature — Phyrexian Insect 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, you may put a -1/-1 counter on target creature.

---

### C037
**Ohran Yeti** {3}{R} — Snow Creature — Yeti 3/3
> {2}{S}: Target snow creature gains first strike until end of turn. ({S} can be paid with one mana from a snow source.)

The engine says it looks for: `snow`, `has:land+snow`, `has:creature+snow`

**P037a** — for `snow` the engine would bring:
**Thermopod** {4}{R} — Snow Creature — Slug 4/3
> {S}: This creature gains haste until end of turn. ({S} can be paid with one mana from a snow source.)
> Sacrifice a creature: Add {R}.

**P037b** — for `snow` the engine would bring:
**Coldsteel Heart** {2} — Snow Artifact
> This artifact enters tapped.
> As this artifact enters, choose a color.
> {T}: Add one mana of the chosen color.

(no card in the pool supplies `has:land+snow`)

**P037e** — for `has:creature+snow` the engine would bring:
**Phyrexian Soulgorger** {3} — Snow Artifact Creature — Phyrexian Construct 8/8
> Cumulative upkeep—Sacrifice a creature. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)

**P037f** — for `has:creature+snow` the engine would bring:
**Alpine Guide** {2}{R} — Snow Creature — Human Scout 3/3
> When this creature enters, you may search your library for a Mountain card, put that card onto the battlefield tapped, then shuffle.
> This creature attacks each combat if able.
> When this creature leaves the battlefield, sacrifice a Mountain.

---

### C038
**Wandermare** {1}{G}{W} — Creature — Horse 3/3
> Whenever you cast a creature spell that has an Adventure, put a +1/+1 counter on this creature. (It doesn't need to have gone on the adventure first.)

The engine says it looks for: `adventure`

**P038a** — for `adventure` the engine would bring:
**Thranduil, Sindarin Liege // Silvan Rally** {2}{G/U}{G/U} // {1}{G/U}{G/U} — Legendary Creature — Elf Noble // Sorcery — Adventure 2/3
> Other Elves you control get +1/+1.
> Landfall — Whenever a land you control enters, create a 1/1 green Elf creature token. // Mill four cards, then put up to two land cards from among them into your hand. (Then exile this card. You may cast the creature later from exile.)

**P038b** — for `adventure` the engine would bring:
**Rosethorn Acolyte // Seasonal Ritual** {2}{G} // {G} — Creature — Elf Druid // Sorcery — Adventure 2/3
> {T}: Add one mana of any color. // Add one mana of any color. (Then exile this card. You may cast the creature later from exile.)

---

### C039
**Ossuary Rats** {5}{B} — Creature — Rat 3/2
> When this creature enters, it deals X damage to target creature or planeswalker an opponent controls, where X is the number of creature cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P039a** — for `mill` the engine would bring:
**Tribune of Rot** {1}{B/G}{B/G} — Creature — Elf Shaman 3/3
> Whenever this creature attacks, mill two cards. For each creature card milled this way, create a 1/1 green Saproling creature token.

**P039b** — for `mill` the engine would bring:
**Invasion of Amonkhet // Lazotep Convert** {1}{U}{B} — Battle — Siege // Creature — Zombie
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, each player mills three cards, then each opponent discards a card and you draw a card. (To mill three cards, a player puts the top three cards of their library into their graveyard.) // You may have this creature enter as a copy of any creature card in a graveyard, except it's a 4/4 black Zombie in addition to its other colors and types.

**P039c** — for `discard` the engine would bring:
**The Death of Gwen Stacy** {2}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Destroy target creature.
> II — Each player may discard a card. Each player who doesn't loses 3 life.
> III — Exile any number of target players' graveyards.

**P039d** — for `discard` the engine would bring:
**Pumpkin Bombardment** {B/R} — Sorcery
> As an additional cost to cast this spell, discard a card or pay {2}.
> Pumpkin Bombardment deals 3 damage to target creature.

**P039e** — for `graveyard` the engine would bring:
**Leyline Dowser** {2} — Artifact
> {1}, {T}: Mill a card. You may put an instant or sorcery card milled this way into your hand.
> Tap an untapped legendary creature you control: Untap this artifact.

**P039f** — for `graveyard` the engine would bring:
**Diamond Lion** {2} — Artifact Creature — Cat 2/2
> {T}, Discard your hand, Sacrifice this creature: Add three mana of any one color. Activate only as an instant.

---

### C040
**Key to the City** {2} — Artifact
> {T}, Discard a card: Up to one target creature can't be blocked this turn.
> Whenever this artifact becomes untapped, you may pay {2}. If you do, draw a card.

The engine says it looks for: `saboteur`, `untap`, `graveyard-ability`

**P040a** — for `untap` the engine would bring:
**Niblis of the Breath** {2}{U} — Creature — Spirit 2/1
> Flying
> {U}, {T}: You may tap or untap target creature.

**P040b** — for `untap` the engine would bring:
**T-45 Power Armor** {2} — Artifact — Equipment
> When this Equipment enters, you get {E}{E} (two energy counters).
> Equipped creature gets +3/+3 and doesn't untap during its controller's untap step.
> At the beginning of your upkeep, you may pay {E}. If you do, untap equipped creature, then put your choice of a menace, trample, or lifelink counter on it.
> Equip {3}

**P040c** — for `saboteur` the engine would bring:
**Peema Trailblazer** {2}{G} — Creature — Elephant Warrior 3/3
> Trample
> Whenever this creature deals combat damage to a player, you get that many {E} (energy counters).
> Exhaust — Pay six {E}: Put two +1/+1 counters on this creature. Then draw cards equal to the greatest power among creatures you control. (Activate each exhaust ability only once.)

**P040d** — for `saboteur` the engine would bring:
**Moon-Circuit Hacker** {1}{U} — Enchantment Creature — Human Ninja 2/1
> Ninjutsu {U} ({U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card unless this creature entered this turn.

**P040e** — for `graveyard-ability` the engine would bring:
**Bestial Incursion** {3}{G} — Sorcery
> Create a 4/4 green Beast creature token with trample.
> Flashback {5}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P040f** — for `graveyard-ability` the engine would bring:
**Bump in the Night** {B} — Sorcery
> Target opponent loses 3 life.
> Flashback {5}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C041
**Yarus, Roar of the Old Gods** {2}{R}{G} — Legendary Creature — Centaur Druid 4/4
> Other creatures you control have haste.
> Whenever one or more face-down creatures you control deal combat damage to a player, draw a card.
> Whenever a face-down creature you control dies, return it to the battlefield face down under its owner's control if it's a permanent card, then turn it face up.

The engine says it looks for: `morph`

**P041a** — for `morph` the engine would bring:
**Gathan Raiders** {3}{R}{R} — Creature — Human Warrior 3/3
> Hellbent — This creature gets +2/+2 as long as you have no cards in hand.
> Morph—Discard a card. (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P041b** — for `morph` the engine would bring:
**Burning Cloak** {R} — Sorcery
> Target creature gets +2/+0 until end of turn. Burning Cloak deals 2 damage to that creature.

---

### C042
**Phyrexian Juggernaut** {6} — Artifact Creature — Phyrexian Juggernaut 5/5
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> This creature attacks each combat if able.

The engine says it looks for: `poison`

**P042a** — for `poison` the engine would bring:
**Cystbearer** {2}{G} — Creature — Phyrexian Beast 2/3
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P042b** — for `poison` the engine would bring:
**Melira, Sylvok Outcast** {1}{G} — Legendary Creature — Human Scout 2/2
> You can't get poison counters.
> Creatures you control can't have -1/-1 counters put on them.
> Creatures your opponents control lose infect.

---

### C043
**United Battlefront** {3}{W} — Sorcery
> Look at the top seven cards of your library. Put up to two noncreature, nonland permanent cards with mana value 3 or less from among them onto the battlefield. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `artifacts`, `enchantments`

**P043a** — for `artifacts` the engine would bring:
**Pardic Wanderer** {6} — Artifact Creature — Golem 5/5
> Trample

**P043b** — for `artifacts` the engine would bring:
**Oxidda Golem** {6} — Artifact Creature — Golem 3/2
> Affinity for Mountains (This spell costs {1} less to cast for each Mountain you control.)
> Haste

**P043c** — for `enchantments` the engine would bring:
**Journey to Nowhere** {1}{W} — Enchantment
> When this enchantment enters, exile target creature.
> When this enchantment leaves the battlefield, return the exiled card to the battlefield under its owner's control.

**P043d** — for `enchantments` the engine would bring:
**Compulsory Rest** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't attack or block.
> Enchanted creature has "{2}, Sacrifice this creature: You gain 2 life."

---

### C044
**MACH-1, Swooping Scoundrel** {1}{B} — Legendary Artifact Creature — Human Villain 1/3
> Flying
> When MACH-1 enters and whenever you gain life, surveil 1. This ability triggers only once each turn. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)

The engine says it looks for: `lifegain`

**P044a** — for `lifegain` the engine would bring:
**Savor** {1}{B} — Instant
> Target creature gets -2/-2 until end of turn. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P044b** — for `lifegain` the engine would bring:
**Leech Fanatic** {1}{B} — Creature — Human Warlock 2/2
> During your turn, this creature has lifelink.

---

### C045
**Towering Titan** {4}{G}{G} — Creature — Giant 0/0
> This creature enters with X +1/+1 counters on it, where X is the total toughness of other creatures you control.
> Sacrifice a creature with defender: All creatures gain trample until end of turn.

The engine says it looks for: `death-trigger`, `tokens`, `high-toughness`, `defender`

**P045a** — for `high-toughness` the engine would bring:
**Black Tom Cassidy** {1}{G} — Legendary Creature — Mutant Villain 1/3
> {T}: Add {G}. If you control another Mutant, you gain 1 life.

**P045b** — for `high-toughness` the engine would bring:
**Streetwise Negotiator** {1}{G} — Creature — Cat Citizen 0/2
> Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
> This creature assigns combat damage equal to its toughness rather than its power.

**P045c** — for `tokens` the engine would bring:
**Basking Broodscale** {1}{G} — Creature — Eldrazi Lizard 2/2
> Devoid (This card has no color.)
> {1}{G}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
> Whenever one or more +1/+1 counters are put on this creature, you may create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

**P045d** — for `tokens` the engine would bring:
**Druid of Horns** {3}{G} — Creature — Human Druid 2/3
> Whenever you cast an Aura spell that targets this creature, create a 3/3 green Beast creature token.

**P045e** — for `defender` the engine would bring:
**Sparring Dummy** {1}{G} — Artifact Creature — Scarecrow 1/3
> Defender
> {T}: Mill a card. You may put a land card milled this way into your hand. You gain 2 life if a Lesson card is milled this way. (To mill a card, put the top card of your library into your graveyard.)

**P045f** — for `defender` the engine would bring:
**Wall of Junk** {2} — Artifact Creature — Wall 0/7
> Defender (This creature can't attack.)
> When this creature blocks, return it to its owner's hand at end of combat. (Return it only if it's on the battlefield.)

---

### C046
**Dose of Dawnglow** {4}{B} — Instant
> Return target creature card from your graveyard to the battlefield. Then if it isn't your main phase, blight 2. (Put two -1/-1 counters on a creature you control.)

The engine says it looks for: `graveyard`, `mill`, `discard`

**P046a** — for `discard` the engine would bring:
**Bloodcrazed Socialite** {3}{B} — Creature — Vampire 3/3
> Menace
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever this creature attacks, you may sacrifice a Blood token. If you do, it gets +2/+2 until end of turn.

**P046b** — for `discard` the engine would bring:
**Ghoulsteed** {4}{B} — Creature — Zombie Horse 4/4
> {2}{B}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

**P046c** — for `mill` the engine would bring:
**Returned Centaur** {3}{B} — Creature — Zombie Centaur 2/4
> When this creature enters, target player mills four cards.

**P046d** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

**P046e** — for `graveyard` the engine would bring:
**Urborg Syphon-Mage** {2}{B} — Creature — Human Spellshaper 2/2
> {2}{B}, {T}, Discard a card: Each other player loses 2 life. You gain life equal to the life lost this way.

**P046f** — for `graveyard` the engine would bring:
**Osseous Sticktwister** {1}{B} — Artifact Creature — Scarecrow 2/2
> Lifelink
> Delirium — At the beginning of your end step, if there are four or more card types among cards in your graveyard, each opponent may sacrifice a nonland permanent of their choice or discard a card. Then this creature deals damage equal to its power to each opponent who didn't sacrifice a permanent or discard a card this way.

---

### C047
**Espers to Magicite** {3}{B} — Instant
> Exile each opponent's graveyard. When you do, choose up to one target creature card exiled this way. Create a token that's a copy of that card, except it's an artifact and it loses all other card types.

The engine says it looks for: `opp-mill`

**P047a** — for `opp-mill` the engine would bring:
**Soaring Thought-Thief** {U}{B} — Creature — Human Rogue 1/3
> Flash
> Flying
> As long as an opponent has eight or more cards in their graveyard, Rogues you control get +1/+0.
> Whenever one or more Rogues you control attack, each opponent mills two cards.

**P047b** — for `opp-mill` the engine would bring:
**Atrocious Experiment** {2}{B} — Sorcery
> Target player mills two cards, draws two cards, and loses 2 life. (To mill a card, a player puts the top card of their library into their graveyard.)

---

### C048
**Lurking Chupacabra** {3}{B} — Creature — Beast Horror 2/3
> Whenever a creature you control explores, target creature an opponent controls gets -2/-2 until end of turn.

The engine says it looks for: `explore`

**P048a** — for `explore` the engine would bring:
**Seekers' Squire** {1}{B} — Creature — Human Scout 1/2
> When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

**P048b** — for `explore` the engine would bring:
**Fanatical Offering** {1}{B} — Instant
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Draw two cards and create a Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")

---

### C049
**Huatli, the Sun's Heart** {2}{G/W} — Legendary Planeswalker — Huatli
> Each creature you control assigns combat damage equal to its toughness rather than its power.
> −3: You gain life equal to the greatest toughness among creatures you control.

The engine says it looks for: `high-toughness`

**P049a** — for `high-toughness` the engine would bring:
**Trostani Discordant** {3}{G}{W} — Legendary Creature — Dryad 1/4
> Other creatures you control get +1/+1.
> When Trostani enters, create two 1/1 white Soldier creature tokens with lifelink.
> At the beginning of your end step, each player gains control of all creatures they own.

**P049b** — for `high-toughness` the engine would bring:
**Munda, Ambush Leader** {2}{R}{W} — Legendary Creature — Kor Ally 3/4
> Haste
> Rally — Whenever Munda or another Ally you control enters, you may look at the top four cards of your library. If you do, reveal any number of Ally cards from among them, then put those cards on top of your library in any order and the rest on the bottom in any order.

---

### C050
**Hammer of Nazahn** {4} — Legendary Artifact — Equipment
> Whenever Hammer of Nazahn or another Equipment you control enters, you may attach that Equipment to target creature you control.
> Equipped creature gets +2/+0 and has indestructible.
> Equip {4}

The engine says it looks for: `equipment`

**P050a** — for `equipment` the engine would bring:
**Skateboard** {1} — Artifact — Equipment
> When this Equipment enters, tap target permanent.
> Equipped creature gets +1/+0 and has haste.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P050b** — for `equipment` the engine would bring:
**Summoning Materia** {2}{G} — Artifact — Equipment
> You may look at the top card of your library any time.
> As long as this Equipment is attached to a creature, you may cast creature spells from the top of your library.
> Equipped creature gets +2/+2 and has vigilance and "{T}: Add {G}."
> Equip {2}

---

### C051
**Hateful Eidolon** {B} — Enchantment Creature — Spirit 1/2
> Lifelink
> Whenever an enchanted creature dies, draw a card for each Aura you controlled that was attached to it.

The engine says it looks for: `auras`

**P051a** — for `auras` the engine would bring:
**Molting Snakeskin** {B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+0 and has "{2}{B}: Regenerate this creature."

**P051b** — for `auras` the engine would bring:
**Underworld Connections** {1}{B}{B} — Enchantment — Aura
> Enchant land
> Enchanted land has "{T}, Pay 1 life: Draw a card."

---

### C052
**Moonblade Shinobi** {3}{U} — Creature — Human Ninja 3/2
> Ninjutsu {2}{U} ({2}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, create a 1/1 blue Illusion creature token with flying.

The engine says it looks for: `evasion-granting`, `etb`, `fliers`

**P052a** — for `evasion-granting` the engine would bring:
**Flight Spellbomb** {1} — Artifact
> {T}, Sacrifice this artifact: Target creature gains flying until end of turn.
> When this artifact is put into a graveyard from the battlefield, you may pay {U}. If you do, draw a card.

**P052b** — for `evasion-granting` the engine would bring:
**Venser, Corpse Puppet** {U}{B} — Legendary Creature — Phyrexian Zombie Wizard 1/3
> Lifelink, toxic 1
> Whenever you proliferate, choose one —
> • If you don't control a creature named The Hollow Sentinel, create The Hollow Sentinel, a legendary 3/3 colorless Phyrexian Golem artifact creature token.
> • Target artifact creature you control gains flying and lifelink until end of turn.

**P052c** — for `fliers` the engine would bring:
**Lightning Stormkin** {U}{R} — Creature — Elemental Wizard 2/2
> Flying
> Haste (This creature can attack and {T} as soon as it comes under your control.)

**P052d** — for `fliers` the engine would bring:
**Gilded Drake** {1}{U} — Creature — Drake 3/3
> Flying
> When this creature enters, exchange control of this creature and up to one target creature an opponent controls. If you don't or can't make an exchange, sacrifice this creature. This ability still resolves if its target becomes illegal.

**P052e** — for `etb` the engine would bring:
**Armored Skaab** {2}{U} — Creature — Zombie Warrior 1/4
> When this creature enters, mill four cards.

**P052f** — for `etb` the engine would bring:
**Mechanozoa** {4}{U}{U} — Artifact Creature — Robot Jellyfish 5/5
> When this creature enters, tap target artifact or creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
> Warp {2}{U} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

---

### C053
**Deep Reconnaissance** {2}{G} — Sorcery
> Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.
> Flashback {4}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`

**P053a** — for `mill` the engine would bring:
**Benefaction of Rhonas** {2}{G} — Sorcery
> Reveal the top five cards of your library. You may put a creature card and/or an enchantment card from among them into your hand. Put the rest into your graveyard.

**P053b** — for `mill` the engine would bring:
**Vigean Intuition** {3}{G}{U} — Instant
> Choose a card type, then reveal the top four cards of your library. Put all cards of the chosen type revealed this way into your hand and the rest into your graveyard. (Artifact, battle, creature, enchantment, instant, kindred, land, planeswalker, and sorcery are card types.)

**P053c** — for `discard` the engine would bring:
**Thrór's Map** {2} — Legendary Artifact
> When Thrór's Map enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}: Draw a card, then discard a card.

**P053d** — for `discard` the engine would bring:
**Sparkhunter Masticore** {3} — Artifact Creature — Masticore 3/4
> As an additional cost to cast this spell, discard a card.
> Protection from planeswalkers
> {1}: This creature deals 1 damage to target planeswalker.
> {3}: This creature gains indestructible until end of turn.

---

### C054
**Jor Kadeen, First Goldwarden** {R}{W} — Legendary Creature — Human Rebel 2/2
> Trample
> Whenever Jor Kadeen attacks, it gets +X/+X until end of turn, where X is the number of equipped creatures you control. Then if Jor Kadeen's power is 4 or greater, draw a card.

The engine says it looks for: `equipment`

**P054a** — for `equipment` the engine would bring:
**Ring of Kalonia** {2} — Artifact — Equipment
> Equipped creature has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)
> At the beginning of your upkeep, put a +1/+1 counter on equipped creature if it's green.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P054b** — for `equipment` the engine would bring:
**True-Faith Censer** {2} — Artifact — Equipment
> Equipped creature gets +1/+1 and has vigilance.
> As long as equipped creature is a Human, it gets an additional +1/+0.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C055
**Scuttletide** {1}{U} — Enchantment
> {1}, Discard a card: Create a 0/3 blue Crab creature token.
> Delirium — Crabs you control get +1/+1 as long as there are four or more card types among cards in your graveyard.

The engine says it looks for: `graveyard`, `tribe-crab`, `graveyard-ability`

**P055a** — for `graveyard-ability` the engine would bring:
**Mirrorhall Mimic // Ghastly Mimicry** {3}{U} — Creature — Spirit // Enchantment — Aura 0/0
> You may have this creature enter as a copy of any creature on the battlefield, except it's a Spirit in addition to its other types.
> Disturb {3}{U}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> At the beginning of your upkeep, create a token that's a copy of enchanted creature, except it's a Spirit in addition to its other types.
> If Ghastly Mimicry would be put into a graveyard from anywhere, exile it instead.

**P055b** — for `graveyard-ability` the engine would bring:
**Dreams of Laguna** {1}{U} — Instant
> Surveil 1, then draw a card. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)
> Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P055c** — for `graveyard` the engine would bring:
**Halimar Excavator** {1}{U} — Creature — Human Wizard Ally 1/3
> Whenever this creature or another Ally you control enters, target player mills X cards, where X is the number of Allies you control.

**P055d** — for `graveyard` the engine would bring:
**A.I.M. Scientists** {3}{U} — Creature — Human Scientist Villain 3/3
> When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P055e** — for `tribe-crab` the engine would bring:
**Mirrorshell Crab** {5}{U}{U} — Artifact Creature — Crab 5/7
> Ward {3} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {3}.)
> Channel — {2}{U}, Discard this card: Counter target spell or ability unless its controller pays {3}.

**P055f** — for `tribe-crab` the engine would bring:
**Scuttlegator** {4}{G/U}{G/U} — Creature — Crab Turtle Crocodile 6/6
> Defender
> {6}{G/U}{G/U}: Adapt 3. (If this creature has no +1/+1 counters on it, put three +1/+1 counters on it.)
> As long as this creature has a +1/+1 counter on it, it can attack as though it didn't have defender.

---

### C056
**Pensive Professor** {1}{U}{U} — Creature — Human Wizard 0/2
> Increment (Whenever you cast a spell, if the amount of mana you spent is greater than this creature's power or toughness, put a +1/+1 counter on this creature.)
> Whenever one or more +1/+1 counters are put on this creature, draw a card.

The engine says it looks for: `spells`, `counter-giver`

**P056a** — for `counter-giver` the engine would bring:
**Iron Bully** {3} — Artifact Creature — Golem 1/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, put a +1/+1 counter on target creature.

**P056b** — for `counter-giver` the engine would bring:
**SP//dr, Piloted by Peni** {3}{W}{U} — Legendary Artifact Creature — Spider Hero 4/4
> Vigilance
> When SP//dr enters, put a +1/+1 counter on target creature.
> Whenever a modified creature you control deals combat damage to a player, draw a card. (Equipment, Auras you control, and counters are modifications.)

**P056c** — for `spells` the engine would bring:
**Uncovered Clues** {2}{U} — Sorcery
> Look at the top four cards of your library. You may reveal up to two instant and/or sorcery cards from among them and put the revealed cards into your hand. Put the rest on the bottom of your library in any order.

**P056d** — for `spells` the engine would bring:
**Thwart** {2}{U}{U} — Instant
> You may return three Islands you control to their owner's hand rather than pay this spell's mana cost.
> Counter target spell.

---

### C057
**Mossborn Hydra** {2}{G} — Creature — Elemental Hydra 0/0
> Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
> This creature enters with a +1/+1 counter on it.
> Landfall — Whenever a land you control enters, double the number of +1/+1 counters on this creature.

The engine says it looks for: `landfall`

**P057a** — for `landfall` the engine would bring:
**Scaled Herbalist** {1}{G} — Creature — Lizard Druid 1/3
> {T}: You may put a land card from your hand onto the battlefield.

**P057b** — for `landfall` the engine would bring:
**Summon: Fenrir** {2}{G} — Enchantment Creature — Saga Wolf 3/2
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Crescent Fang — Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> II — Heavenward Howl — When you next cast a creature spell this turn, that creature enters with an additional +1/+1 counter on it.
> III — Ecliptic Growl — Draw a card if you control the creature with the greatest power or tied for the greatest power.

---

### C058
**Lotus Cobra** {1}{G} — Creature — Snake 2/1
> Landfall — Whenever a land you control enters, add one mana of any color.

The engine says it looks for: `landfall`

**P058a** — for `landfall` the engine would bring:
**Map the Wastes** {2}{G} — Sorcery
> Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. Bolster 1. (Choose a creature with the least toughness among creatures you control and put a +1/+1 counter on it.)

**P058b** — for `landfall` the engine would bring:
**Oashra Cultivator** {G} — Creature — Human Druid 0/3
> {2}{G}, {T}, Sacrifice this creature: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

---

### C059
**Invigorating Hot Spring** {1}{R}{G} — Enchantment
> This enchantment enters with four +1/+1 counters on it.
> Modified creatures you control have haste. (Equipment, Auras you control, and counters are modifications.)
> Remove a +1/+1 counter from this enchantment: Put a +1/+1 counter on target creature you control. Activate only as a sorcery and only once each turn.

The engine says it looks for: `equipment`

**P059a** — for `equipment` the engine would bring:
**Crystal Slipper** {1}{R} — Artifact — Equipment
> Equipped creature gets +1/+0 and has haste.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P059b** — for `equipment` the engine would bring:
**Kaldra Compleat** {7} — Legendary Artifact — Equipment
> Living weapon
> Indestructible
> Equipped creature gets +5/+5 and has first strike, trample, indestructible, haste, and "Whenever this creature deals combat damage to a creature, exile that creature."
> Equip {7}

---

### C060
**Jetmir, Nexus of Revels** {1}{R}{G}{W} — Legendary Creature — Cat Demon 5/4
> Creatures you control get +1/+0 and have vigilance as long as you control three or more creatures.
> Creatures you control also get +1/+0 and have trample as long as you control six or more creatures.
> Creatures you control also get +1/+0 and have double strike as long as you control nine or more creatures.

The engine says it looks for: `tokens`

**P060a** — for `tokens` the engine would bring:
**Inexorable Blob** {2}{G} — Creature — Ooze 3/3
> Delirium — Whenever this creature attacks, if there are four or more card types among cards in your graveyard, create a 3/3 green Ooze creature token that's tapped and attacking.

**P060b** — for `tokens` the engine would bring:
**Earthshaker Khenra** {1}{R} — Creature — Jackal Warrior 2/1
> Haste
> When this creature enters, target creature with power less than or equal to this creature's power can't block this turn.
> Eternalize {4}{R}{R} ({4}{R}{R}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Jackal Warrior with no mana cost. Eternalize only as a sorcery.)

---

### C061
**Bant Sureblade** {G/U}{W} — Creature — Human Soldier 2/1
> As long as you control another multicolored permanent, this creature gets +1/+1 and has first strike.

The engine says it looks for: `gold`

**P061a** — for `gold` the engine would bring:
**Hadana's Climb // Winged Temple of Orazca** {1}{G}{U} — Legendary Enchantment // Legendary Land
> At the beginning of combat on your turn, put a +1/+1 counter on target creature you control. Then if that creature has three or more +1/+1 counters on it, transform Hadana's Climb. // (Transforms from Hadana's Climb.)
> {T}: Add one mana of any color.
> {1}{G}{U}, {T}: Target creature you control gains flying and gets +X/+X until end of turn, where X is its power.

**P061b** — for `gold` the engine would bring:
**Mystic Genesis** {2}{G}{U}{U} — Instant
> Counter target spell. Create an X/X green Ooze creature token, where X is that spell's mana value.

---

### C062
**Tawnos's Tinkering** {3}{G} — Instant
> Put two +1/+1 counters on target artifact, creature, or land you control. Untap that permanent. If it isn't a creature, it becomes a 0/0 creature in addition to its other types.

The engine says it looks for: `tap-ability`

**P062a** — for `tap-ability` the engine would bring:
**Vilespawn Spider** {G}{U} — Creature — Spider 2/3
> Reach
> At the beginning of your upkeep, mill a card. (Put the top card of your library into your graveyard.)
> {2}{G}{U}, {T}, Sacrifice this creature: Create a 1/1 green Insect creature token for each creature card in your graveyard. Activate only as a sorcery.

**P062b** — for `tap-ability` the engine would bring:
**Satsuki, the Living Lore** {G}{W} — Legendary Creature — Human Druid 1/3
> {T}: Put a lore counter on each Saga you control. Activate only as a sorcery.
> When Satsuki dies, choose up to one —
> • Return target Saga or enchantment creature you control to its owner's hand.
> • Return target Saga card from your graveyard to your hand.

---

### C063
**Moorland Drifter** {1}{W} — Creature — Spirit 2/2
> Delirium — This creature has flying as long as there are four or more card types among cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P063a** — for `graveyard` the engine would bring:
**Conqueror's Galleon // Conqueror's Foothold** {4} — Artifact — Vehicle // Land 2/10
> When this Vehicle attacks, exile it at end of combat, then return it to the battlefield transformed under your control.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.) // (Transforms from Conqueror's Galleon.)
> {T}: Add {C}.
> {2}, {T}: Draw a card, then discard a card.
> {4}, {T}: Draw a card.
> {6}, {T}: Return target card from your graveyard to your hand.

**P063b** — for `graveyard` the engine would bring:
**Mask of Memory** {2} — Artifact — Equipment
> Whenever equipped creature deals combat damage to a player, you may draw two cards. If you do, discard a card.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P063c** — for `mill` the engine would bring:
**Necron Monolith** {7} — Artifact — Vehicle 7/7
> Flying, indestructible
> Eternity Gate — Whenever this Vehicle attacks, mill three cards. For each creature card milled this way, create a 2/2 black Necron Warrior artifact creature token.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

**P063d** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

**P063e** — for `discard` the engine would bring:
**Fodder Tosser** {3} — Artifact
> {T}, Discard a card: This artifact deals 2 damage to target player or planeswalker.

**P063f** — for `discard` the engine would bring:
**Fleeting Spirit** {1}{W} — Creature — Spirit 3/1
> {W}, Exile three cards from your graveyard: This creature gains first strike until end of turn.
> Discard a card: Exile this creature. Return it to the battlefield under its owner's control at the beginning of the next end step.

---

### C064
**Frodo, Sauron's Bane** {W} — Legendary Creature — Halfling Citizen 1/2
> {W/B}{W/B}: If Frodo is a Citizen, it becomes a Halfling Scout with base power and toughness 2/3 and lifelink.
> {B}{B}{B}: If Frodo is a Scout, it becomes a Halfling Rogue with "Whenever this creature deals combat damage to a player, that player loses the game if the Ring has tempted you four or more times this game. Otherwise, the Ring tempts you."

The engine says it looks for: `ring`

**P064a** — for `ring` the engine would bring:
**Stalwarts of Osgiliath** {4}{W} — Creature — Human Soldier 4/3
> When this creature enters, the Ring tempts you.
> Whenever you draw your second card each turn, put a +1/+1 counter on this creature.

**P064b** — for `ring` the engine would bring:
**Sam's Desperate Rescue** {B} — Sorcery
> Return target creature card from your graveyard to your hand. The Ring tempts you.

---

### C065
**Floral Evoker** {2}{G} — Creature — Snake Druid 2/3
> Landfall — Whenever a land you control enters, put a +1/+1 counter on this creature.
> {G}, Discard a creature card: Return target land card from your graveyard to the battlefield tapped.

The engine says it looks for: `landfall`, `graveyard-ability`

**P065a** — for `graveyard-ability` the engine would bring:
**Bestial Incursion** {3}{G} — Sorcery
> Create a 4/4 green Beast creature token with trample.
> Flashback {5}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P065b** — for `graveyard-ability` the engine would bring:
**Bookwurm** {7}{G} — Creature — Wurm 7/7
> Trample
> When this creature enters, you gain 3 life and draw a card.
> {2}{G}: Put this card from your graveyard into your library third from the top.

**P065c** — for `landfall` the engine would bring:
**Cavalier of Thorns** {2}{G}{G}{G} — Creature — Elemental Knight 5/6
> Reach
> When this creature enters, reveal the top five cards of your library. Put a land card from among them onto the battlefield and the rest into your graveyard.
> When this creature dies, you may exile it. If you do, put another target card from your graveyard on top of your library.

**P065d** — for `landfall` the engine would bring:
**Scout the Wilderness** {2}{G} — Sorcery
> Kicker {1}{W} (You may pay an additional {1}{W} as you cast this spell.)
> Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. If this spell was kicked, create two 1/1 white Soldier creature tokens.

---

### C066
**Sift Through Sands** {1}{U}{U} — Instant — Arcane
> Draw two cards, then discard a card.
> If you've cast a spell named Peer Through Depths and a spell named Reach Through Mists this turn, you may search your library for a card named The Unspeakable, put it onto the battlefield, then shuffle.

The engine says it looks for: `card:Peer_Through_Depths`, `card:Reach_Through_Mists`, `card:The_Unspeakable`, `graveyard-ability`

**P066a** — for `card:Peer_Through_Depths` the engine would bring:
**Peer Through Depths** {1}{U} — Instant — Arcane
> Look at the top five cards of your library. You may reveal an instant or sorcery card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

**P066c** — for `graveyard-ability` the engine would bring:
**Screaming Swarm** {5}{U} — Creature — Bird Horror 4/4
> Flying
> Whenever you attack with one or more creatures, target player mills that many cards. (To mill a card, a player puts the top card of their library into their graveyard.)
> {2}{U}: Put this card from your graveyard into your library second from the top.

**P066d** — for `graveyard-ability` the engine would bring:
**Kathari Screecher** {2}{U} — Creature — Bird Soldier 2/2
> Flying
> Unearth {2}{U} ({2}{U}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P066e** — for `card:Reach_Through_Mists` the engine would bring:
**Reach Through Mists** {U} — Instant — Arcane
> Draw a card.

---

### C067
**Vadrik, Astral Archmage** {1}{U}{R} — Legendary Creature — Human Wizard 1/2
> If it's neither day nor night, it becomes day as Vadrik enters.
> Instant and sorcery spells you cast cost {X} less to cast, where X is Vadrik's power.
> Whenever day becomes night or night becomes day, put a +1/+1 counter on Vadrik.

The engine says it looks for: `spells`, `buff`, `has:creature+daybound`

**P067a** — for `buff` the engine would bring:
**Jet, Freedom Fighter** {2}{R/W}{R/W}{R/W} — Legendary Creature — Human Rebel Ally 3/1
> When Jet enters, he deals damage equal to the number of creatures you control to target creature an opponent controls.
> When Jet dies, put a +1/+1 counter on each of up to two target creatures.

**P067b** — for `buff` the engine would bring:
**Well-Worn Spatula** {1} — Artifact — Equipment
> When this Equipment enters, you gain 2 life.
> Equipped creature gets +1/+1.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P067c** — for `has:creature+daybound` the engine would bring:
**Village Watch // Village Reavers** {4}{R} — Creature — Human Werewolf // Creature — Werewolf 4/3
> Haste
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Wolves and Werewolves you control have haste.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P067d** — for `has:creature+daybound` the engine would bring:
**Fearful Villager // Fearsome Werewolf** {2}{R} — Creature — Human Werewolf // Creature — Werewolf 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Menace (This creature can't be blocked except by two or more creatures.)
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P067e** — for `spells` the engine would bring:
**Engulf the Shore** {3}{U} — Instant
> Return to their owners' hands all creatures with toughness less than or equal to the number of Islands you control.

**P067f** — for `spells` the engine would bring:
**Sonic Assault** {1}{U}{R} — Instant
> Tap target creature. Sonic Assault deals 2 damage to that creature's controller.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

---

### C068
**Sparring Dummy** {1}{G} — Artifact Creature — Scarecrow 1/3
> Defender
> {T}: Mill a card. You may put a land card milled this way into your hand. You gain 2 life if a Lesson card is milled this way. (To mill a card, put the top card of your library into your graveyard.)

The engine says it looks for: `lessons`, `graveyard-ability`

**P068a** — for `lessons` the engine would bring:
**Bumi's Feast Lecture** {1}{G} — Sorcery — Lesson
> Create a Food token. Then earthbend X, where X is twice the number of Foods you control. (A Food token is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life." To earthbend X, target land you control becomes a 0/0 creature with haste that's still a land. Put X +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

**P068b** — for `lessons` the engine would bring:
**Zuko's Exile** {5} — Instant — Lesson
> Exile target artifact, creature, or enchantment. Its controller creates a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P068c** — for `graveyard-ability` the engine would bring:
**Path to the Festival** {2}{G} — Sorcery
> Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle. Then if there are three or more basic land types among lands you control, scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> Flashback {4}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P068d** — for `graveyard-ability` the engine would bring:
**Talons of Wildwood** {1}{G} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)
> {2}{G}: Return this card from your graveyard to your hand.

---

### C069
**Bladewing the Risen** {3}{B}{B}{R}{R} — Legendary Creature — Zombie Dragon 4/4
> Flying
> When Bladewing enters, you may return target Dragon permanent card from your graveyard to the battlefield.
> {B}{R}: Dragon creatures get +1/+1 until end of turn.

The engine says it looks for: `tribe-dragon`, `discard`

**P069a** — for `discard` the engine would bring:
**Dismissive Pyromancer** {1}{R} — Creature — Human Wizard 2/2
> {R}, {T}, Discard a card: Draw a card.
> {2}{R}, {T}, Sacrifice this creature: It deals 4 damage to target creature.

**P069b** — for `discard` the engine would bring:
**Falkenrath Pit Fighter** {R} — Creature — Vampire Warrior 2/1
> {1}{R}, Discard a card, Sacrifice a Vampire: Draw two cards. Activate only if an opponent lost life this turn.

**P069c** — for `tribe-dragon` the engine would bring:
**War-Spike Changeling** {3}{R} — Creature — Shapeshifter 3/3
> Changeling (This card is every creature type.)
> {R}: This creature gains first strike until end of turn.

**P069d** — for `tribe-dragon` the engine would bring:
**Goro-Goro and Satoru** {U}{B}{R} — Legendary Creature — Goblin Human 3/4
> Whenever one or more creatures you control that entered this turn deal combat damage to a player, create a 5/5 red Dragon Spirit creature token with flying.
> {1}{R}: Creatures you control gain haste until end of turn.

---

### C070
**Walltop Sentries** {2}{G} — Creature — Human Soldier Ally 2/3
> Reach, deathtouch
> When this creature dies, if there's a Lesson card in your graveyard, you gain 2 life.

The engine says it looks for: `sac-outlet`, `lessons`

**P070a** — for `lessons` the engine would bring:
**Introduction to Annihilation** {5} — Sorcery — Lesson
> Exile target nonland permanent. Its controller draws a card.

**P070b** — for `lessons` the engine would bring:
**Introduction to Prophecy** {3} — Sorcery — Lesson
> Scry 2, then draw a card.

**P070c** — for `sac-outlet` the engine would bring:
**Fodder Cannon** {4} — Artifact
> {4}, {T}, Sacrifice a creature: This artifact deals 4 damage to target creature.

**P070d** — for `sac-outlet` the engine would bring:
**Ravenous Amulet** {2} — Artifact
> {1}, {T}, Sacrifice a creature: Draw a card and put a soul counter on this artifact. Activate only as a sorcery.
> {4}, {T}, Sacrifice this artifact: Each opponent loses life equal to the number of soul counters on this artifact.
