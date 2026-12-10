# Pairing audit cycle-014, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-014/A3.txt.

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
**Spirit Mantle** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has protection from creatures.

The engine says it looks for: `saboteur`

**P001a** — for `saboteur` the engine would bring:
**Numot, the Devastator** {3}{U}{R}{W} — Legendary Creature — Dragon 6/6
> Flying
> Whenever Numot deals combat damage to a player, you may pay {2}{R}. If you do, destroy up to two target lands.

**P001b** — for `saboteur` the engine would bring:
**Elsha, Threefold Master** {U}{R}{W} — Legendary Creature — Djinn Monk 1/1
> Trample
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever Elsha deals combat damage to a player, create that many 1/1 white Monk creature tokens with prowess.

---

### C002
**Kolaghan, the Storm's Fury** {3}{B}{R} — Legendary Creature — Dragon 4/5
> Flying
> Whenever a Dragon you control attacks, creatures you control get +1/+0 until end of turn.
> Dash {3}{B}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

The engine says it looks for: `tribe-dragon`

**P002a** — for `tribe-dragon` the engine would bring:
**Feral Deathgorger // Dusk Sight** {5}{B} // {1}{B} — Creature — Dragon // Sorcery — Omen 3/5
> Flying, deathtouch
> When this creature enters, exile up to two target cards from a single graveyard. // Put a +1/+1 counter on up to one target creature. Draw a card. (Then shuffle this card into its owner's library.)

**P002b** — for `tribe-dragon` the engine would bring:
**Bone Devourer** {3}{B} — Creature — Dragon 2/2
> Flash
> Flying
> This creature enters with a number of +1/+1 counters on it equal to the number of creatures that died this turn.
> When this creature dies, you draw X cards and you lose X life, where X is the number of +1/+1 counters on it.

---

### C003
**Waves of Aggression** {3}{R/W}{R/W} — Sorcery
> Untap all creatures that attacked this turn. After this main phase, there is an additional combat phase followed by an additional main phase.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

The engine says it looks for: `discard`, `mill`, `attack-trigger`

**P003a** — for `attack-trigger` the engine would bring:
**Appa, Aang's Companion** {3}{W} — Legendary Creature — Bison Ally 2/4
> Flying (This creature can't be blocked except by creatures with flying or reach.)
> Whenever Appa attacks, another target attacking creature without flying gains flying until end of turn.

**P003b** — for `attack-trigger` the engine would bring:
**Burrenton Shield-Bearers** {4}{W} — Creature — Kithkin Soldier 3/3
> Whenever this creature attacks, target creature gets +0/+3 until end of turn.

**P003c** — for `discard` the engine would bring:
**Currency Converter** {1} — Artifact
> Whenever you discard a card, you may exile that card from your graveyard.
> {2}, {T}: Draw a card, then discard a card.
> {T}: Put a card exiled with this artifact into its owner's graveyard. If it's a land card, create a Treasure token. If it's a nonland card, create a 2/2 black Rogue creature token.

**P003d** — for `discard` the engine would bring:
**Big Wheel** {2}{R} — Artifact — Vehicle 4/4
> Trample
> When this Vehicle enters, you may discard a card. If you do, draw a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P003e** — for `mill` the engine would bring:
**Maestros Charm** {U}{B}{R} — Instant
> Choose one —
> • Look at the top five cards of your library. Put one of those cards into your hand and the rest into your graveyard.
> • Each opponent loses 3 life and you gain 3 life.
> • Maestros Charm deals 5 damage to target creature or planeswalker.

**P003f** — for `mill` the engine would bring:
**Firja, Judge of Valor** {2}{W}{B}{B} — Legendary Creature — Angel Cleric 2/4
> Flying, lifelink
> Whenever you cast your second spell each turn, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

---

### C004
**Point the Way** {G} — Enchantment
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {3}{G}, Sacrifice this enchantment: Search your library for up to X basic land cards, where X is your speed. Put those cards onto the battlefield tapped, then shuffle.

The engine says it looks for: `drain`

**P004a** — for `drain` the engine would bring:
**Retributive Wand** {3} — Artifact
> {3}, {T}: This artifact deals 1 damage to any target.
> When this artifact is put into a graveyard from the battlefield, it deals 5 damage to any target.

**P004b** — for `drain` the engine would bring:
**Ugin, the Spirit Dragon** {8} — Legendary Planeswalker — Ugin
> +2: Ugin deals 3 damage to any target.
> −X: Exile each permanent with mana value X or less that's one or more colors.
> −10: You gain 7 life, draw seven cards, then put up to seven permanent cards from your hand onto the battlefield.

---

### C005
**Patron of the Nezumi** {5}{B}{B} — Legendary Creature — Spirit 6/6
> Rat offering (You may cast this spell any time you could cast an instant by sacrificing a Rat and paying the difference in mana costs between this and the sacrificed Rat. Mana cost includes color.)
> Whenever a permanent is put into an opponent's graveyard, that player loses 1 life.

The engine says it looks for: `tribe-rat`

**P005a** — for `tribe-rat` the engine would bring:
**Skeletal Changeling** {1}{B} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> {1}{B}: Regenerate this creature.

**P005b** — for `tribe-rat` the engine would bring:
**Old Flitterfang** {4}{B} — Legendary Creature — Rat Faerie 3/4
> Flying
> At the beginning of each end step, if a creature died this turn, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}{B}, Sacrifice another creature or artifact: Old Flitterfang gets +2/+2 until end of turn.

---

### C006
**Sheer Drop** {2}{W} — Sorcery
> Destroy target tapped creature.
> Awaken 3—{5}{W} (If you cast this spell for {5}{W}, also put three +1/+1 counters on target land you control and it becomes a 0/0 Elemental creature with haste. It's still a land.)

The engine says it looks for: `tapper`

**P006a** — for `tapper` the engine would bring:
**Greatsword of Tyr** {1}{W} — Artifact — Equipment
> Whenever equipped creature attacks, put a +1/+1 counter on it and tap up to one target creature defending player controls.
> Equip {W} ({W}: Attach to target creature you control. Equip only as a sorcery.)

**P006b** — for `tapper` the engine would bring:
**Silkbind Faerie** {2}{W/U} — Creature — Faerie Rogue 1/3
> Flying
> {1}{W/U}, {Q}: Tap target creature. ({Q} is the untap symbol.)

---

### C007
**Frostwalla** {2}{G} — Snow Creature — Lizard 2/2
> {S}: This creature gets +2/+2 until end of turn. Activate only once each turn. ({S} can be paid with one mana from a snow source.)

The engine says it looks for: `has:land+snow`

(no card in the pool supplies `has:land+snow`)

---

### C008
**Paradox Surveyor** {G}{G/U}{U} — Creature — Elf Druid 3/3
> Reach
> When this creature enters, look at the top five cards of your library. You may reveal a land card or a card with {X} in its mana cost from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `x-spells`

**P008a** — for `x-spells` the engine would bring:
**Hour of Eternity** {X}{X}{U}{U}{U} — Sorcery
> Exile X target creature cards from your graveyard. For each card exiled this way, create a token that's a copy of that card, except it's a 4/4 black Zombie.

**P008b** — for `x-spells` the engine would bring:
**Condescend** {X}{U} — Instant
> Counter target spell unless its controller pays {X}. Scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

---

### C009
**Professor of Symbology** {1}{W} — Creature — Kor Cleric 2/1
> When this creature enters, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

The engine says it looks for: `lessons`

**P009a** — for `lessons` the engine would bring:
**Spirit Summoning** {1}{R/W}{R/W} — Sorcery — Lesson
> Create a 3/2 red and white Spirit creature token.

**P009b** — for `lessons` the engine would bring:
**Mascot Exhibition** {7} — Sorcery — Lesson
> Create a 2/1 white and black Inkling creature token with flying, a 3/2 red and white Spirit creature token, and a 4/4 blue and red Elemental creature token.

---

### C010
**Angel's Tomb** {3} — Artifact
> Whenever a creature you control enters, you may have this artifact become a 3/3 white Angel artifact creature with flying until end of turn.

The engine says it looks for: `artifacts`, `tokens`

**P010a** — for `artifacts` the engine would bring:
**Tezzeret's Simulacrum** {3} — Artifact Creature — Golem 2/3
> {T}: Target opponent loses 1 life. If you control a Tezzeret planeswalker, that player loses 3 life instead.

**P010b** — for `artifacts` the engine would bring:
**Talisman of Hierarchy** {2} — Artifact
> {T}: Add {C}.
> {T}: Add {W} or {B}. This artifact deals 1 damage to you.

**P010c** — for `tokens` the engine would bring:
**Tura Kennerüd, Skyknight** {2}{W}{U}{U} — Legendary Creature — Human Knight 3/3
> Flying
> Whenever you cast an instant or sorcery spell, create a 1/1 white Soldier creature token.

**P010d** — for `tokens` the engine would bring:
**Aspiring Aeronaut** {3}{U} — Creature — Human Artificer 1/2
> Flying (This creature can't be blocked except by creatures with flying or reach.)
> When this creature enters, create a 1/1 colorless Thopter artifact creature token with flying.

---

### C011
**Dreg Recycler** {1}{B} — Creature — Phyrexian Beast 2/2
> {T}, Sacrifice an artifact or creature: Each opponent loses 1 life and you gain 1 life.

The engine says it looks for: `death-trigger`, `tokens`, `has:card+treasure|food|clues`

**P011a** — for `tokens` the engine would bring:
**Gemini Engine** {6} — Artifact Creature — Construct 3/4
> Whenever this creature attacks, create a colorless Construct artifact creature token named Twin that's attacking. Its power is equal to this creature's power and its toughness is equal to this creature's toughness. Sacrifice the token at end of combat.

**P011b** — for `tokens` the engine would bring:
**Corpse Cobble** {U}{B} — Instant
> As an additional cost to cast this spell, sacrifice any number of creatures.
> Create an X/X blue and black Zombie creature token with menace, where X is the total power of the sacrificed creatures.
> Flashback {3}{U}{B} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

**P011c** — for `death-trigger` the engine would bring:
**Flitting Guerrilla** {2}{B} — Creature — Faerie Rogue 2/2
> Flying
> When this creature dies, each player mills two cards. Then you may exile this card. When you do, put target creature or battle card from your graveyard on top of your library. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

**P011d** — for `death-trigger` the engine would bring:
**Filigree Familiar** {3} — Artifact Creature — Fox 2/2
> When this creature enters, you gain 2 life.
> When this creature dies, draw a card.

**P011e** — for `has:card+treasure|food|clues` the engine would bring:
**Toxin Analysis** {B} — Instant
> Target creature gains deathtouch and lifelink until end of turn. Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P011f** — for `has:card+treasure|food|clues` the engine would bring:
**Inquisitor Greyfax** {1}{W}{U}{B} — Legendary Creature — Human Inquisitor 3/3
> Vigilance
> Unquestionable Wisdom — Other creatures you control get +1/+0 and have vigilance.
> Hunt for Heresy — {1}, {T}: Tap target creature an opponent controls. Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

---

### C012
**Treachery** {3}{U}{U} — Enchantment — Aura
> Enchant creature
> When this Aura enters, untap up to five lands.
> You control enchanted creature.

The engine says it looks for: `sac-outlet`

**P012a** — for `sac-outlet` the engine would bring:
**Louisoix's Sacrifice** {U} — Instant
> As an additional cost to cast this spell, sacrifice a legendary creature or pay {2}.
> Counter target activated ability, triggered ability, or noncreature spell.

**P012b** — for `sac-outlet` the engine would bring:
**Drowned Rusalka** {U} — Creature — Spirit 1/1
> {U}, Sacrifice a creature: Discard a card, then draw a card.

---

### C013
**Fire Nation Sentinels** {3}{B}{B} — Creature — Human Soldier 4/4
> Whenever a nontoken creature an opponent controls dies, put a +1/+1 counter on each creature you control.

The engine says it looks for: `removal`

**P013a** — for `removal` the engine would bring:
**Night Clubber** {1}{B}{B} — Creature — Human Warrior 2/2
> When this creature enters, creatures your opponents control get -1/-1 until end of turn.
> Blitz {2}{B} (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)

**P013b** — for `removal` the engine would bring:
**Necrotic Sliver** {1}{W}{B} — Creature — Sliver 2/2
> All Slivers have "{3}, Sacrifice this permanent: Destroy target permanent."

---

### C014
**Cultivator Drone** {2}{U} — Creature — Eldrazi Drone 2/3
> Devoid (This card has no color.)
> {T}: Add {C}. Spend this mana only to cast a colorless spell, activate an ability of a colorless permanent, or pay a cost that contains {C}. ({C} represents colorless mana.)

The engine says it looks for: `colorless`

**P014a** — for `colorless` the engine would bring:
**Myr Sire** {2} — Artifact Creature — Phyrexian Myr 1/1
> When this creature dies, create a 1/1 colorless Phyrexian Myr artifact creature token.

**P014b** — for `colorless` the engine would bring:
**Victor Mancha, Runaway** {5} — Legendary Artifact Creature — Human Hero 4/4
> When Victor Mancha enters, exile target card from your graveyard. You may play it for as long as you control Victor Mancha.

---

### C015
**Crusher Zendikon** {2}{R} — Enchantment — Aura
> Enchant land
> Enchanted land is a 4/2 red Beast creature with trample. It's still a land.
> When enchanted land dies, return that card to its owner's hand.

The engine says it looks for: `landfall`

**P015a** — for `landfall` the engine would bring:
**Bitterthorn, Nissa's Animus** {3} — Legendary Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +1/+1.
> Whenever equipped creature attacks, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> Equip {3}

**P015b** — for `landfall` the engine would bring:
**Exploding Borders** {2}{R}{G} — Sorcery
> Domain — Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle. Exploding Borders deals X damage to target player or planeswalker, where X is the number of basic land types among lands you control.

---

### C016
**Virtus the Veiled** {2}{B} — Legendary Creature — Azra Assassin 1/1
> Partner with Gorm the Great (When this creature enters, target player may put Gorm into their hand from their library, then shuffle.)
> Deathtouch
> Whenever Virtus deals combat damage to a player, that player loses half their life, rounded up.

The engine says it looks for: `evasion-granting`, `card:Gorm_the_Great`

**P016a** — for `card:Gorm_the_Great` the engine would bring:
**Gorm the Great** {3}{G} — Legendary Creature — Giant Warrior 2/7
> Partner with Virtus the Veiled (When this creature enters, target player may put Virtus into their hand from their library, then shuffle.)
> Vigilance
> Gorm must be blocked if able, and Gorm must be blocked by two or more creatures if able.

**P016c** — for `evasion-granting` the engine would bring:
**Skeleton Key** {1} — Artifact — Equipment
> Equipped creature has skulk. (It can't be blocked by creatures with greater power.)
> Whenever equipped creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Equip {2}

**P016d** — for `evasion-granting` the engine would bring:
**Neurok Hoversail** {1} — Artifact — Equipment
> Equipped creature has flying.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C017
**Tocasia's Onulet** {5} — Artifact Creature — Construct 4/4
> When this creature leaves the battlefield, you gain 2 life.
> Unearth {3}{W} ({3}{W}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

The engine says it looks for: `sac-outlet`, `discard`, `mill`

**P017a** — for `sac-outlet` the engine would bring:
**Angelic Purge** {2}{W} — Sorcery
> As an additional cost to cast this spell, sacrifice a permanent.
> Exile target artifact, creature, or enchantment.

**P017b** — for `sac-outlet` the engine would bring:
**Foundry Helix** {1}{R}{W} — Instant
> As an additional cost to cast this spell, sacrifice a permanent.
> Foundry Helix deals 4 damage to any target. If the sacrificed permanent was an artifact, you gain 4 life.

**P017c** — for `discard` the engine would bring:
**Odric, Blood-Cursed** {1}{R}{W} — Legendary Creature — Vampire Soldier 3/3
> When Odric enters, create X Blood tokens, where X is the number of abilities from among flying, first strike, double strike, deathtouch, haste, hexproof, indestructible, lifelink, menace, reach, trample, and vigilance found among creatures you control. (Count each ability only once.)

**P017d** — for `discard` the engine would bring:
**Professor of Symbology** {1}{W} — Creature — Kor Cleric 2/1
> When this creature enters, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P017e** — for `mill` the engine would bring:
**Codex Shredder** {1} — Artifact
> {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> {5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

**P017f** — for `mill` the engine would bring:
**Necron Monolith** {7} — Artifact — Vehicle 7/7
> Flying, indestructible
> Eternity Gate — Whenever this Vehicle attacks, mill three cards. For each creature card milled this way, create a 2/2 black Necron Warrior artifact creature token.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C018
**Bloodthirster** {5}{R} — Creature — Demon 6/6
> Flying, trample
> Whenever this creature deals combat damage to a player, untap it. After this phase, there is an additional combat phase.
> This creature can't attack a player it has already attacked this turn.

The engine says it looks for: `attack-trigger`

**P018a** — for `attack-trigger` the engine would bring:
**Hammer Dropper** {2}{R}{W} — Creature — Giant Soldier 5/2
> Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)

**P018b** — for `attack-trigger` the engine would bring:
**Gilded Cerodon** {4}{R} — Creature — Beast 4/4
> Whenever this creature attacks, if you control a Desert or there is a Desert card in your graveyard, target creature can't block this turn.

---

### C019
**Feasting Hobbit** {1}{G} — Creature — Halfling Citizen 2/2
> Devour Food 3 (As this creature enters, you may sacrifice any number of Foods. It enters with three times that many +1/+1 counters on it.)
> Creatures with power less than this creature's power can't block it.

The engine says it looks for: `artifacts`, `food`

**P019a** — for `food` the engine would bring:
**Oko, Thief of Crowns** {1}{G}{U} — Legendary Planeswalker — Oko
> +2: Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> +1: Target artifact or creature loses all abilities and becomes a green Elk creature with base power and toughness 3/3.
> −5: Exchange control of target artifact or creature you control and target creature an opponent controls with power 3 or less.

**P019b** — for `food` the engine would bring:
**Hot Dog Cart** {3} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {T}: Add one mana of any color.

**P019c** — for `artifacts` the engine would bring:
**Wall of Tanglecord** {2} — Artifact Creature — Wall 0/6
> Defender
> {G}: This creature gains reach until end of turn. (It can block creatures with flying.)

**P019d** — for `artifacts` the engine would bring:
**Cloak and Dagger** {2} — Kindred Artifact — Rogue Equipment
> Equipped creature gets +2/+0 and has shroud. (It can't be the target of spells or abilities.)
> Whenever a Rogue creature enters, you may attach this Equipment to it.
> Equip {3}

---

### C020
**Cyclops Superconductor** {1}{U}{R} — Creature — Cyclops Wizard 2/2
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> When this creature enters, you get {E}{E}{E} (three energy counters).
> When this creature dies, you may pay {E}{E}{E}. When you do, this creature deals damage equal to its power to any target.

The engine says it looks for: `noncreature`, `sac-outlet`

**P020a** — for `noncreature` the engine would bring:
**Seismic Shift** {3}{R} — Sorcery
> Destroy target land. Up to two target creatures can't block this turn.

**P020b** — for `noncreature` the engine would bring:
**Colossal Might** {R}{G} — Instant
> Target creature gets +4/+2 and gains trample until end of turn.

**P020c** — for `sac-outlet` the engine would bring:
**Sawblade Skinripper** {1}{B}{R} — Creature — Human Assassin 3/2
> Menace
> {2}, Sacrifice another creature or enchantment: Put a +1/+1 counter on this creature.
> At the beginning of your end step, if you sacrificed one or more permanents this turn, this creature deals that much damage to any target.

**P020d** — for `sac-outlet` the engine would bring:
**Kykar, Wind's Fury** {1}{U}{R}{W} — Legendary Creature — Bird Wizard 3/3
> Flying
> Whenever you cast a noncreature spell, create a 1/1 white Spirit creature token with flying.
> Sacrifice a Spirit: Add {R}.

---

### C121
**Gitaxian Anatomist** {3}{U} — Creature — Phyrexian Wizard 2/5
> When this creature enters, you may tap it. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`, `poison`, `minus-counters`

**P121a** — for `poison` the engine would bring:
**Myr Convert** {2} — Artifact Creature — Phyrexian Myr 2/1
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> {T}, Pay 2 life: Add one mana of any color.

**P121b** — for `poison` the engine would bring:
**Prologue to Phyresis** {1}{U} — Instant
> Each opponent gets a poison counter.
> Draw a card.

**P121c** — for `counters` the engine would bring:
**Donatello, Way with Machines** {2}{U} — Legendary Creature — Mutant Ninja Turtle 1/2
> Flying
> Whenever an artifact you control enters, put a +1/+1 counter on Donatello.

**P121d** — for `counters` the engine would bring:
**Storm Fleet Aerialist** {1}{U} — Creature — Human Pirate 1/2
> Flying
> Raid — This creature enters with a +1/+1 counter on it if you attacked this turn.

**P121e** — for `minus-counters` the engine would bring:
**Serrated Biskelion** {3} — Artifact Creature — Construct 2/2
> {T}: Put a -1/-1 counter on this creature and a -1/-1 counter on target creature.

**P121f** — for `minus-counters` the engine would bring:
**Loch Mare** {1}{U} — Creature — Horse Serpent 4/5
> This creature enters with three -1/-1 counters on it.
> {1}{U}, Remove a counter from this creature: Draw a card.
> {2}{U}, Remove two counters from this creature: Tap target creature. Put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

---

### C122
**Eldrazi Displacer** {2}{W} — Creature — Eldrazi 3/3
> Devoid (This card has no color.)
> {2}{C}: Exile another target creature, then return it to the battlefield tapped under its owner's control. ({C} represents colorless mana.)

The engine says it looks for: `colorless-mana`, `etb`

**P122a** — for `colorless-mana` the engine would bring:
**Guardian Idol** {2} — Artifact
> This artifact enters tapped.
> {T}: Add {C}.
> {2}: This artifact becomes a 2/2 Golem artifact creature until end of turn.

**P122b** — for `colorless-mana` the engine would bring:
**Warden of Geometries** {4} — Creature — Eldrazi Drone 2/3
> Vigilance
> {T}: Add {C}. ({C} represents colorless mana.)

**P122c** — for `etb` the engine would bring:
**Benalish Sleeper** {1}{W} — Creature — Phyrexian Human Soldier 3/1
> Kicker {B} (You may pay an additional {B} as you cast this spell.)
> When this creature enters, if it was kicked, each player sacrifices a creature of their choice.

**P122d** — for `etb` the engine would bring:
**Cleric of the Forward Order** {1}{W} — Creature — Human Cleric 2/2
> When this creature enters, you gain 2 life for each creature you control named Cleric of the Forward Order.

---

### C123
**Kaya, Ghost Assassin** {2}{W}{B} — Legendary Planeswalker — Kaya
> 0: Exile Kaya or up to one target creature. Return that card to the battlefield under its owner's control at the beginning of your next upkeep. You lose 2 life.
> −1: Each opponent loses 2 life and you gain 2 life.
> −2: Each opponent discards a card and you draw a card.

The engine says it looks for: `etb`

**P123a** — for `etb` the engine would bring:
**Eager Construct** {2} — Artifact Creature — Construct 2/2
> When this creature enters, each player may scry 1. (To scry 1, look at the top card of your library, then you may put that card on the bottom.)

**P123b** — for `etb` the engine would bring:
**Rank Rat** {1}{B} — Creature — Zombie Rat 1/1
> When this creature enters, each opponent discards a card.

---

### C124
**Vanille, Cheerful l'Cie** {3}{G} — Legendary Creature — Human Cleric 3/2
> When Vanille enters, mill two cards, then return a permanent card from your graveyard to your hand.
> At the beginning of your first main phase, if you both own and control Vanille and a creature named Fang, Fearless l'Cie, you may pay {3}{B}{G}. If you do, exile them, then meld them into Ragnarok, Divine Deliverance.

The engine says it looks for: `graveyard`, `card:Fang,_Fearless_l'Cie`, `graveyard-ability`

**P124a** — for `card:Fang,_Fearless_l'Cie` the engine would bring:
**Fang, Fearless l'Cie** {2}{B} — Legendary Creature — Human Warrior 2/3
> Whenever one or more cards leave your graveyard, you draw a card and you lose 1 life. This ability triggers only once each turn.
> (Melds with Vanille, Cheerful l'Cie.)

**P124c** — for `graveyard-ability` the engine would bring:
**Corpse Cobble** {U}{B} — Instant
> As an additional cost to cast this spell, sacrifice any number of creatures.
> Create an X/X blue and black Zombie creature token with menace, where X is the total power of the sacrificed creatures.
> Flashback {3}{U}{B} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

**P124d** — for `graveyard-ability` the engine would bring:
**Etherium Abomination** {3}{U}{B} — Artifact Creature — Horror 4/3
> Unearth {1}{U}{B} ({1}{U}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P124e** — for `graveyard` the engine would bring:
**Tempest Hart // Scan the Clouds** {3}{G} // {1}{U} — Creature — Elemental Elk // Instant — Adventure 3/4
> Trample
> Whenever you cast a spell with mana value 5 or greater, put a +1/+1 counter on this creature. // Draw two cards, then discard two cards. (Then exile this card. You may cast the creature later from exile.)

**P124f** — for `graveyard` the engine would bring:
**Ridged Kusite** {B} — Creature — Horror Spellshaper 1/1
> {1}{B}, {T}, Discard a card: Target creature gets +1/+0 and gains first strike until end of turn.

---

### C125
**Scroll of the Masters** {2} — Artifact
> Whenever you cast a noncreature spell, put a lore counter on this artifact.
> {3}, {T}: Target creature you control gets +1/+1 until end of turn for each lore counter on this artifact.

The engine says it looks for: `noncreature`

**P125a** — for `noncreature` the engine would bring:
**Grave Endeavor** {5}{B}{B} — Instant
> Roll two d10 and choose one result. Return a creature card from your graveyard to the battlefield with a number of +1/+1 counters on it equal to that result. Then each opponent loses X life and you gain X life, where X is the other result.

**P125b** — for `noncreature` the engine would bring:
**Unfinished Business** {3}{W}{W} — Sorcery
> Return target creature card from your graveyard to the battlefield, then return up to two target Aura and/or Equipment cards from your graveyard to the battlefield attached to that creature. (If the Auras can't enchant that creature, they remain in your graveyard.)

---

### C126
**Wake to Slaughter** {3}{B}{R} — Sorcery
> Choose up to two target creature cards in your graveyard. An opponent chooses one of them. Return that card to your hand. Return the other to the battlefield under your control. It gains haste. Exile it at the beginning of the next end step.
> Flashback {4}{B}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `graveyard`, `discard`, `mill`

**P126a** — for `mill` the engine would bring:
**Venomous Hierophant** {3}{B} — Creature — Gorgon Cleric 3/3
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)

**P126b** — for `mill` the engine would bring:
**Glowspore Shaman** {B}{G} — Creature — Elf Shaman 3/1
> When this creature enters, mill three cards. You may put a land card from your graveyard on top of your library. (To mill a card, put the top card of your library into your graveyard.)

**P126c** — for `graveyard` the engine would bring:
**Eyetwitch** {B} — Creature — Eye Bat 1/1
> Flying
> When this creature dies, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P126d** — for `graveyard` the engine would bring:
**Stinkweed Imp** {2}{B} — Creature — Imp 1/2
> Flying
> Whenever this creature deals combat damage to a creature, destroy that creature.
> Dredge 5 (If you would draw a card, you may mill five cards instead. If you do, return this card from your graveyard to your hand.)

**P126e** — for `discard` the engine would bring:
**Soul Ransom** {2}{U}{B} — Enchantment — Aura
> Enchant creature
> You control enchanted creature.
> Discard two cards: This Aura's controller sacrifices it, then draws two cards. Only your opponents may activate this ability.

**P126f** — for `discard` the engine would bring:
**Elaborate Firecannon** {2} — Artifact
> This artifact doesn't untap during your untap step.
> {4}, {T}: This artifact deals 2 damage to any target.
> At the beginning of your upkeep, you may discard a card. If you do, untap this artifact.

---

### C127
**Mindreaver** {U}{U} — Creature — Human Wizard 2/1
> Heroic — Whenever you cast a spell that targets this creature, exile the top three cards of target player's library.
> {U}{U}, Sacrifice this creature: Counter target spell with the same name as a card exiled with this creature.

The engine says it looks for: `heroic`

**P127a** — for `heroic` the engine would bring:
**Rousing Read** {2}{U} — Enchantment — Aura
> Enchant creature
> When this Aura enters, draw two cards, then discard a card.
> Enchanted creature gets +1/+1 and has flying.

**P127b** — for `heroic` the engine would bring:
**Essence Flux** {U} — Instant
> Exile target creature you control, then return that card to the battlefield under its owner's control. If it's a Spirit, put a +1/+1 counter on it.

---

### C128
**Gixian Infiltrator** {1}{B} — Creature — Phyrexian Human 2/1
> Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P128a** — for `sacrifice` the engine would bring:
**Feign Death** {B} — Instant
> Until end of turn, target creature gains "When this creature dies, return it to the battlefield tapped under its owner's control with a +1/+1 counter on it."

**P128b** — for `sacrifice` the engine would bring:
**Evin, Waterdeep Opportunist** {3}{B} — Legendary Creature — Human Rogue 2/4
> Menace
> Ward—Sacrifice a creature.
> Evin gets +2/+0 for each Treasure you control.
> Whenever one or more players sacrifice one or more creatures, you create a tapped Treasure token. This ability triggers only once each turn.

**P128c** — for `sac-outlet` the engine would bring:
**Fodder Cannon** {4} — Artifact
> {4}, {T}, Sacrifice a creature: This artifact deals 4 damage to target creature.

**P128d** — for `sac-outlet` the engine would bring:
**Thallid Omnivore** {3}{B} — Creature — Fungus 3/3
> {1}, Sacrifice another creature: This creature gets +2/+2 until end of turn. If a Saproling was sacrificed this way, you gain 2 life.

---

### C129
**Tendrils of Agony** {2}{B}{B} — Sorcery
> Target player loses 2 life and you gain 2 life.
> Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

The engine says it looks for: `second-spell`

**P129a** — for `second-spell` the engine would bring:
**Urge to Feed** {B}{B} — Instant
> Target creature gets -3/-3 until end of turn. You may tap any number of untapped Vampire creatures you control. If you do, put a +1/+1 counter on each of those Vampires.

**P129b** — for `second-spell` the engine would bring:
**Marsh Casualties** {B}{B} — Sorcery
> Kicker {3} (You may pay an additional {3} as you cast this spell.)
> Creatures target player controls get -1/-1 until end of turn. If this spell was kicked, those creatures get -2/-2 until end of turn instead.

---

### C130
**Pyrewild Shaman** {2}{R} — Creature — Goblin Shaman 3/1
> Bloodrush — {1}{R}, Discard this card: Target attacking creature gets +3/+1 until end of turn.
> Whenever one or more creatures you control deal combat damage to a player, if this card is in your graveyard, you may pay {3}. If you do, return this card to your hand.

The engine says it looks for: `discard`, `mill`

**P130a** — for `mill` the engine would bring:
**Wreck and Rebuild** {1}{R}{G} — Sorcery
> Choose one —
> • Destroy target artifact or enchantment.
> • Mill five cards, then you may put a land card from your graveyard onto the battlefield tapped.
> Flashback {3}{R}{G}

**P130b** — for `mill` the engine would bring:
**Wondrous Crucible** {7} — Artifact
> Permanents you control have ward {2}.
> At the beginning of your end step, mill two cards, then exile a nonland card at random from your graveyard. Copy it. You may cast the copy without paying its mana cost. (A copy of a permanent spell becomes a token.)

**P130c** — for `discard` the engine would bring:
**Famished Foragers** {3}{R} — Creature — Vampire 4/3
> When this creature enters, if an opponent lost life this turn, add {R}{R}{R}.
> {2}{R}, Discard a card: Draw a card.

**P130d** — for `discard` the engine would bring:
**Hoarder's Overflow** {1}{R} — Enchantment
> When this enchantment enters and whenever you expend 4, put a stash counter on it. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)
> {1}{R}, Sacrifice this enchantment: Discard your hand, then draw cards equal to the number of stash counters on this enchantment.

---

### C131
**Wavecrash Triton** {2}{U} — Creature — Merfolk Wizard 1/4
> Heroic — Whenever you cast a spell that targets this creature, tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.

The engine says it looks for: `heroic`

**P131a** — for `heroic` the engine would bring:
**Elder Mastery** {3}{U}{B}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +3/+3 and has flying.
> Whenever enchanted creature deals damage to a player, that player discards two cards.

**P131b** — for `heroic` the engine would bring:
**Pemmin's Aura** {1}{U}{U} — Enchantment — Aura
> Enchant creature
> {U}: Untap enchanted creature.
> {U}: Enchanted creature gains flying until end of turn.
> {U}: Enchanted creature gains shroud until end of turn. (It can't be the target of spells or abilities.)
> {1}: Enchanted creature gets +1/-1 or -1/+1 until end of turn.

---

### C132
**Freestrider Lookout** {2}{G} — Creature — Human Rogue 3/3
> Reach
> Whenever you commit a crime, look at the top five cards of your library. You may put a land card from among them onto the battlefield tapped. Put the rest on the bottom of your library in a random order. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

The engine says it looks for: `interaction`

**P132a** — for `interaction` the engine would bring:
**Lothlórien Blade** {3} — Artifact — Equipment
> Whenever equipped creature attacks, it deals damage equal to its power to target creature defending player controls.
> Equip Elf {2}
> Equip {5}

**P132b** — for `interaction` the engine would bring:
**Horrific Assault** {G} — Sorcery
> Target creature you control deals damage equal to its power to target creature or planeswalker you don't control. If you control an Eldrazi, you gain 3 life.

---

### C133
**Rootha, Mastering the Moment** {2}{U}{R} — Legendary Creature — Orc Sorcerer 3/4
> At the beginning of combat on your turn, if you've cast an instant or sorcery spell this turn, create an X/X blue and red Elemental creature token with flying and haste, where X is the greatest mana value among instant and sorcery spells you've cast this turn.

The engine says it looks for: `spells`

**P133a** — for `spells` the engine would bring:
**Pigment Storm** {3}{R}{R} — Sorcery
> Pigment Storm deals 5 damage to target creature. Excess damage is dealt to that creature's controller instead.

**P133b** — for `spells` the engine would bring:
**Reckless Air Strike** {R} — Sorcery
> Choose one —
> • Reckless Air Strike deals 3 damage to target creature with flying.
> • Destroy target artifact.

---

### C134
**Soldevi Adnate** {1}{B} — Creature — Human Cleric 1/2
> {T}, Sacrifice a black or artifact creature: Add an amount of {B} equal to the sacrificed creature's mana value.

The engine says it looks for: `sacrifice`, `death-trigger`, `mana-sink`

**P134a** — for `sacrifice` the engine would bring:
**Nine-Lives Familiar** {1}{B}{B} — Creature — Cat 1/1
> This creature enters with eight revival counters on it if you cast it.
> When this creature dies, if it had a revival counter on it, return it to the battlefield with one fewer revival counter on it at the beginning of the next end step.

**P134b** — for `sacrifice` the engine would bring:
**Mari, the Killing Quill** {1}{B}{B} — Legendary Creature — Vampire Assassin 3/2
> Whenever a creature an opponent controls dies, exile it with a hit counter on it.
> Assassins, Mercenaries, and Rogues you control have deathtouch and "Whenever this creature deals combat damage to a player, you may remove a hit counter from a card that player owns in exile. If you do, draw a card and create two Treasure tokens."

**P134c** — for `death-trigger` the engine would bring:
**Su-Chi** {4} — Artifact Creature — Construct 4/4
> When this creature dies, add {C}{C}{C}{C}.

**P134d** — for `death-trigger` the engine would bring:
**Cathodion** {3} — Artifact Creature — Construct 3/3
> When this creature dies, add {C}{C}{C}.

**P134e** — for `mana-sink` the engine would bring:
**Ninja of the Hand** {2}{B} — Creature — Human Ninja Villain 2/2
> Deathtouch
> Power-up — {4}{B}: Each opponent discards a card. Put a +1/+1 counter on this creature. (Activate each power-up ability only once. Reduce the cost by its mana cost if it entered this turn.)

**P134f** — for `mana-sink` the engine would bring:
**Demonspine Whip** {B}{R} — Artifact — Equipment
> {X}: Equipped creature gets +X/+0 until end of turn.
> Equip {1}

---

### C135
**Starving Revenant** {2}{B}{B} — Creature — Spirit Horror 4/4
> When this creature enters, surveil 2. Then for each card you put on top of your library, you draw a card and you lose 3 life.
> Descend 8 — Whenever you draw a card, if there are eight or more permanent cards in your graveyard, target opponent loses 1 life and you gain 1 life.

The engine says it looks for: `graveyard`, `mill`, `discard`, `extra-draw`

**P135a** — for `graveyard` the engine would bring:
**Seer of Stolen Sight** {2}{B} — Creature — Phyrexian Warlock 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever one or more artifacts and/or creatures you control are put into a graveyard from the battlefield, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

**P135b** — for `graveyard` the engine would bring:
**Ancient Excavation** {2}{U}{B} — Instant
> Draw cards equal to the number of cards in your hand, then discard a card for each card drawn this way.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P135c** — for `extra-draw` the engine would bring:
**Disinformation Campaign** {1}{U}{B} — Enchantment
> When this enchantment enters, you draw a card and each opponent discards a card.
> Whenever you surveil, return this enchantment to its owner's hand.

**P135d** — for `extra-draw` the engine would bring:
**Alchemist's Vial** {2} — Artifact
> When this artifact enters, draw a card.
> {1}, {T}, Sacrifice this artifact: Target creature can't attack or block this turn.

**P135e** — for `discard` the engine would bring:
**Chainer, Nightmare Adept** {2}{B}{R} — Legendary Creature — Human Minion 3/2
> Discard a card: You may cast a creature spell from your graveyard this turn. Activate only once each turn.
> Whenever a nontoken creature you control enters, if you didn't cast it from your hand, it gains haste until your next turn.

**P135f** — for `discard` the engine would bring:
**Bloodtithe Harvester** {B}{R} — Creature — Vampire 3/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {T}, Sacrifice this creature: Target creature gets -X/-X until end of turn, where X is twice the number of Blood tokens you control. Activate only as a sorcery.

---

### C136
**Rhoda, Geist Avenger** {3}{W} — Legendary Creature — Human Soldier 3/3
> Partner with Timin, Youthful Geist (When this creature enters, target player may put Timin into their hand from their library, then shuffle.)
> Vigilance
> Whenever a creature an opponent controls becomes tapped, if it isn't being declared as an attacker, put a +1/+1 counter on Rhoda.

The engine says it looks for: `card:Timin,_Youthful_Geist`, `tapper`

**P136a** — for `tapper` the engine would bring:
**Tumble Magnet** {3} — Artifact
> This artifact enters with three charge counters on it.
> {T}, Remove a charge counter from this artifact: Tap target artifact or creature.

**P136b** — for `tapper` the engine would bring:
**Nomad Decoy** {2}{W} — Creature — Human Nomad 1/2
> {W}, {T}: Tap target creature.
> Threshold — {W}{W}, {T}: Tap two target creatures. Activate only if there are seven or more cards in your graveyard.

**P136c** — for `card:Timin,_Youthful_Geist` the engine would bring:
**Timin, Youthful Geist** {4}{U} — Legendary Creature — Spirit 3/4
> Partner with Rhoda, Geist Avenger (When this creature enters, target player may put Rhoda into their hand from their library, then shuffle.)
> Flying
> At the beginning of each combat, tap up to one target creature.

---

### C137
**Tangle Angler** {3}{G} — Creature — Phyrexian Horror 1/5
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> {G}: Target creature blocks this creature this turn if able.

The engine says it looks for: `poison`

**P137a** — for `poison` the engine would bring:
**Plague Myr** {2} — Artifact Creature — Phyrexian Myr 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> {T}: Add {C}.

**P137b** — for `poison` the engine would bring:
**Glissa's Retriever** {5}{G} — Creature — Phyrexian Beast 6/6
> Haste, toxic 3 (Players dealt combat damage by this creature also get three poison counters.)
> This creature can't be blocked by creatures with power 2 or less.
> Corrupted — When this creature dies, exile it. When you do, return up to X target cards from your graveyard to your hand, where X is the number of opponents who have three or more poison counters.

---

### C138
**Rise of the Dread Marn** {2}{B} — Instant
> Create X 2/2 black Zombie Berserker creature tokens, where X is the number of nontoken creatures that died this turn.
> Foretell {B} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

The engine says it looks for: `sac-outlet`

**P138a** — for `sac-outlet` the engine would bring:
**Gollum the Abandoned** {1}{B} — Legendary Creature — Halfling Horror 2/2
> Gollum can't block.
> When Gollum enters, exile up to one target card from an opponent's graveyard. Each opponent loses 2 life.
> {2}, Sacrifice an artifact or creature: Return this card from your graveyard to your hand. Activate only as a sorcery.

**P138b** — for `sac-outlet` the engine would bring:
**Compleated Huntmaster** {2}{B} — Creature — Phyrexian Elf Warrior 2/3
> {1}, {T}, Sacrifice another creature or artifact: Incubate 3. (Create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

---

### C139
**Gavi, Nest Warden** {2}{U}{R}{W} — Legendary Creature — Human Shaman 2/5
> You may pay {0} rather than pay the cycling cost of the first card you cycle each turn.
> Whenever you draw your second card each turn, create a 2/2 red and white Dinosaur Cat creature token.

The engine says it looks for: `discard`, `cycling`, `extra-draw`

**P139a** — for `discard` the engine would bring:
**Vexing Sphinx** {1}{U}{U} — Creature — Sphinx 4/4
> Flying
> Cumulative upkeep—Discard a card. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
> When this creature dies, draw a card for each age counter on it.

**P139b** — for `discard` the engine would bring:
**Pop Quiz** {2}{U} — Instant
> Draw a card.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P139c** — for `cycling` the engine would bring:
**Shimmering Barrier** {1}{W} — Creature — Wall 1/3
> Defender (This creature can't attack.)
> First strike
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P139d** — for `cycling` the engine would bring:
**Splendor Mare** {2}{W} — Creature — Elk Unicorn 3/3
> Lifelink
> Cycling {1}{W} ({1}{W}, Discard this card: Draw a card.)
> When you cycle this card, put a lifelink counter on target creature you control.

**P139e** — for `extra-draw` the engine would bring:
**Your Temple Is Under Attack** {2}{W} — Instant
> Choose one —
> • Pray for Protection — Creatures you control gain indestructible until end of turn.
> • Strike a Deal — You and target opponent each draw two cards.

**P139f** — for `extra-draw` the engine would bring:
**Energy Refractor** {2} — Artifact
> When this artifact enters, draw a card.
> {2}: Add one mana of any color.

---

### C140
**The Kami War // O-Kagachi Made Manifest** {1}{W}{U}{B}{R}{G} — Enchantment — Saga // Enchantment Creature — Dragon Spirit
> (As this Saga enters and after your draw step, add a lore counter.)
> I — Exile target nonland permanent an opponent controls.
> II — Return up to one other target nonland permanent to its owner's hand. Then each opponent discards a card.
> III — Exile this Saga, then return it to the battlefield transformed under your control. // O-Kagachi Made Manifest is all colors.
> Flying, trample
> Whenever this creature attacks, defending player chooses a nonland card in your graveyard. Return that card to your hand. This creature gets +X/+0 until end of turn, where X is the mana value of that card.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P140a** — for `graveyard` the engine would bring:
**Banishing Betrayal** {1}{U} — Instant
> Return target nonland permanent to its owner's hand. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P140b** — for `graveyard` the engine would bring:
**Glimpse the Future** {2}{U} — Sorcery
> Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

**P140c** — for `discard` the engine would bring:
**Spider-Gwen, Free Spirit** {2}{R} — Legendary Creature — Spider Human Hero 2/3
> Reach
> Whenever Spider-Gwen becomes tapped, you may discard a card. If you do, draw a card.

**P140d** — for `discard` the engine would bring:
**Battlewing Mystic** {1}{U} — Creature — Bird Wizard 2/1
> Kicker {R} (You may pay an additional {R} as you cast this spell.)
> Flying
> When this creature enters, if it was kicked, discard your hand, then draw two cards.

**P140e** — for `mill` the engine would bring:
**Jace, Wielder of Mysteries** {1}{U}{U}{U} — Legendary Planeswalker — Jace
> If you would draw a card while your library has no cards in it, you win the game instead.
> +1: Target player mills two cards. Draw a card.
> −8: Draw seven cards. Then if your library has no cards in it, you win the game.

**P140f** — for `mill` the engine would bring:
**Ainok Wayfarer** {1}{G} — Creature — Dog Scout 1/1
> When this creature enters, mill three cards. You may put a land card from among them into your hand. If you don't, put a +1/+1 counter on this creature. (To mill three cards, put the top three cards of your library into your graveyard.)

---

### C141
**Karolina Dean, Runaway** {3}{R} — Legendary Creature — Alien Hero 3/3
> Flying
> At the beginning of your first main phase, add {W}{U}{B}{R}{G}. This mana can't be spent to cast spells from your hand.

The engine says it looks for: `mana-sink`, `graveyard-ability`, `cast-from-exile`

**P141a** — for `cast-from-exile` the engine would bring:
**The Flux** {2}{R}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after VI.)
> I — This Saga deals 4 damage to target creature an opponent controls.
> II, III, IV, V — Exile the top card of your library. You may play that card this turn.
> VI — Add six {R}.

**P141b** — for `cast-from-exile` the engine would bring:
**Tuskeri Firewalker** {2}{R} — Creature — Human Berserker 3/2
> Boast — {1}: Exile the top card of your library. You may play that card this turn. (Activate only if this creature attacked this turn and only once each turn.)

**P141c** — for `mana-sink` the engine would bring:
**Olivia Voldaren** {2}{B}{R} — Legendary Creature — Vampire 3/3
> Flying
> {1}{R}: Olivia Voldaren deals 1 damage to another target creature. That creature becomes a Vampire in addition to its other types. Put a +1/+1 counter on Olivia Voldaren.
> {3}{B}{B}: Gain control of target Vampire for as long as you control Olivia Voldaren.

**P141d** — for `mana-sink` the engine would bring:
**Nightfire Giant** {4}{B} — Creature — Zombie Giant 4/3
> This creature gets +1/+1 as long as you control a Mountain.
> {4}{R}: This creature deals 2 damage to any target.

**P141e** — for `graveyard-ability` the engine would bring:
**Tidings of War** {R} — Sorcery
> Amass Goblins 1. If this spell was cast from a graveyard, amass Goblins 3 instead. (To amass Goblins X, put X +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P141f** — for `graveyard-ability` the engine would bring:
**Relentless X-ATM092** {6} — Artifact Creature — Robot Spider 6/5
> This creature can't be blocked except by three or more creatures.
> {8}: Return this card from your graveyard to the battlefield tapped with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)

---

### C142
**Blastoneuron** {3}{B} — Creature — Jellyfish Leech 2/2
> Flying
> When this creature enters, exile target creature card with mana value 3 or less from your graveyard. Create a token that's a copy of it. That token gains haste. Sacrifice it at the beginning of the next end step.
> Whenever one or more cards leave your graveyard, each opponent loses 1 life and you gain 1 life.

The engine says it looks for: `graveyard`, `mill`, `discard`, `graveyard-ability`

**P142a** — for `graveyard` the engine would bring:
**Garland, Knight of Cornelia // Chaos, the Endless** {B}{R} — Legendary Creature — Human Knight // Legendary Creature — Demon 3/2
> Whenever you cast a noncreature spell, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {3}{B}{B}{R}{R}: Return this card from your graveyard to the battlefield transformed. Activate only as a sorcery. // Flying
> When Chaos dies, put it on the bottom of its owner's library.

**P142b** — for `graveyard` the engine would bring:
**Psychatog** {1}{U}{B} — Creature — Atog 1/2
> Discard a card: This creature gets +1/+1 until end of turn.
> Exile two cards from your graveyard: This creature gets +1/+1 until end of turn.

**P142c** — for `graveyard-ability` the engine would bring:
**Rags // Riches** {2}{B}{B} // {5}{U}{U} — Sorcery // Sorcery
> All creatures get -2/-2 until end of turn. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Each opponent chooses a creature they control. You gain control of those creatures.

**P142d** — for `graveyard-ability` the engine would bring:
**Auntie's Snitch** {2}{B} — Creature — Goblin Rogue 3/1
> This creature can't block.
> Prowl {1}{B} (You may cast this for its prowl cost if you dealt combat damage to a player this turn with a Goblin or Rogue.)
> Whenever a Goblin or Rogue you control deals combat damage to a player, if this card is in your graveyard, you may return this card to your hand.

**P142e** — for `discard` the engine would bring:
**Cabal Initiate** {1}{B} — Creature — Human Warlock 2/1
> Discard a card: This creature gains lifelink until end of turn.
> Threshold — This creature gets +1/+2 as long as there are seven or more cards in your graveyard.

**P142f** — for `discard` the engine would bring:
**Call the Bloodline** {1}{B} — Enchantment
> {1}, Discard a card: Create a 1/1 black Vampire Knight creature token with lifelink. Activate only once each turn.

---

### C143
**Concord with the Kami** {3}{G} — Enchantment
> At the beginning of your end step, choose one or more —
> • Put a +1/+1 counter on target creature with a counter on it.
> • Draw a card if you control an enchanted creature.
> • Create a 1/1 colorless Spirit creature token if you control an equipped creature.

The engine says it looks for: `counters`, `equipment`, `heroic`

**P143a** — for `counters` the engine would bring:
**Strangleroot Geist** {G}{G} — Creature — Spirit 2/1
> Haste
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

**P143b** — for `counters` the engine would bring:
**Servant of the Scale** {G} — Creature — Human Soldier 0/0
> This creature enters with a +1/+1 counter on it.
> When this creature dies, put X +1/+1 counters on target creature you control, where X is the number of +1/+1 counters on this creature.

**P143c** — for `equipment` the engine would bring:
**Hot Soup** {1} — Artifact — Equipment
> Equipped creature can't be blocked.
> Whenever equipped creature is dealt damage, destroy it.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P143d** — for `equipment` the engine would bring:
**Harvest Hand // Scrounged Scythe** {3} — Artifact Creature — Scarecrow // Artifact — Equipment 2/2
> When this creature dies, return it to the battlefield transformed under your control. // Equipped creature gets +1/+1.
> As long as equipped creature is a Human, it has menace. (It can't be blocked except by two or more creatures.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P143e** — for `heroic` the engine would bring:
**Collision // Colossus** {1}{R/G} // {R}{G} — Instant // Instant
> Collision deals 6 damage to target creature with flying. // Target creature gets +4/+2 and gains trample until end of turn.

**P143f** — for `heroic` the engine would bring:
**Declare Dominance** {3}{G}{G} — Sorcery
> Target creature gets +3/+3 until end of turn. All creatures able to block it this turn do so.

---

### C144
**Caught in the Brights** {2}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't attack or block.
> When a Vehicle you control attacks, exile enchanted creature.

The engine says it looks for: `vehicles`

**P144a** — for `vehicles` the engine would bring:
**Detention Chariot** {4}{W}{W} — Artifact — Vehicle 6/6
> When this Vehicle enters, exile target artifact or creature an opponent controls until this Vehicle leaves the battlefield.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)
> Cycling {W} ({W}, Discard this card: Draw a card.)

**P144b** — for `vehicles` the engine would bring:
**Aerial Surveyor** {2}{W} — Artifact — Vehicle 3/4
> Flying
> Whenever this Vehicle attacks, if defending player controls more lands than you, search your library for a basic Plains card, put it onto the battlefield tapped, then shuffle.
> Crew 2

---

### C145
**Fear of Sleep Paralysis** {5}{U} — Enchantment Creature — Nightmare 6/6
> Flying
> Eerie — Whenever this creature or another enchantment you control enters and whenever you fully unlock a Room, tap up to one target creature and put a stun counter on it.
> Stun counters can't be removed from permanents your opponents control. (They won't untap if they have stun counters.)

The engine says it looks for: `enchantments`, `has:room`

**P145a** — for `enchantments` the engine would bring:
**Prism Array** {4}{U} — Enchantment
> Converge — This enchantment enters with a crystal counter on it for each color of mana spent to cast it.
> Remove a crystal counter from this enchantment: Tap target creature.
> {W}{U}{B}{R}{G}: Scry 3.

**P145b** — for `enchantments` the engine would bring:
**Cloudform** {1}{U}{U} — Enchantment
> When this enchantment enters, it becomes an Aura with enchant creature. Manifest the top card of your library and attach this enchantment to it. (To manifest a card, put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)
> Enchanted creature has flying and hexproof.

**P145c** — for `has:room` the engine would bring:
**Underwater Tunnel // Slimy Aquarium** {U} // {3}{U} — Enchantment — Room // Enchantment — Room
> When you unlock this door, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, manifest dread, then put a +1/+1 counter on that creature.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

**P145d** — for `has:room` the engine would bring:
**Meat Locker // Drowned Diner** {2}{U} // {3}{U}{U} — Enchantment — Room // Enchantment — Room
> When you unlock this door, tap up to one target creature and put two stun counters on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, draw three cards, then discard a card.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

---

### C146
**Rise from the Wreck** {2}{G} — Sorcery
> Return up to one target creature card, up to one target Mount card, up to one target Vehicle card, and up to one target creature card with no abilities from your graveyard to your hand.

The engine says it looks for: `graveyard`, `vehicles`, `has:mount`, `mill`, `discard`

**P146a** — for `vehicles` the engine would bring:
**Enchanted Carriage** {5} — Artifact — Vehicle 4/4
> When this Vehicle enters, create two 1/1 white Mouse creature tokens.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P146b** — for `vehicles` the engine would bring:
**Brute Suit** {3} — Artifact — Vehicle 4/3
> Vigilance
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P146c** — for `discard` the engine would bring:
**Matzalantli, the Great Door // The Core** {3} — Legendary Artifact // Legendary Land
> {T}: Draw a card, then discard a card.
> {4}, {T}: Transform Matzalantli. Activate only if there are four or more permanent types among cards in your graveyard. (Artifact, battle, creature, enchantment, land, and planeswalker are permanent types.) // (Transforms from Matzalantli.)
> Fathomless descent — {T}: Add X mana of any one color, where X is the number of permanent cards in your graveyard.

**P146d** — for `discard` the engine would bring:
**Faldorn, Dread Wolf Herald** {1}{R}{G} — Legendary Creature — Human Druid 3/3
> Whenever you cast a spell from exile or a land you control enters from exile, create a 2/2 green Wolf creature token.
> {1}, {T}, Discard a card: Exile the top card of your library. You may play it this turn.

**P146e** — for `graveyard` the engine would bring:
**D'Vana Tendi, Optimistic Ensign** {1}{G/U}{G/U} — Legendary Creature — Orion Scientist 2/4
> {T}: Untap another target permanent.
> {3}: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P146f** — for `graveyard` the engine would bring:
**Vivien's Arkbow** {1}{G} — Legendary Artifact
> {X}, {T}, Discard a card: Look at the top X cards of your library. You may put a creature card with mana value X or less from among them onto the battlefield. Put the rest on the bottom of your library in a random order.

---

### C147
**Bioessence Hydra** {3}{G}{U} — Creature — Hydra Mutant 4/4
> Trample
> This creature enters with a +1/+1 counter on it for each loyalty counter on planeswalkers you control.
> Whenever one or more loyalty counters are put on planeswalkers you control, put that many +1/+1 counters on this creature.

The engine says it looks for: `planeswalkers`

**P147a** — for `planeswalkers` the engine would bring:
**Kasmina, Enigmatic Mentor** {3}{U} — Legendary Planeswalker — Kasmina
> Spells your opponents cast that target a creature or planeswalker you control cost {2} more to cast.
> −2: Create a 2/2 blue Wizard creature token. Draw a card, then discard a card.

**P147b** — for `planeswalkers` the engine would bring:
**Kiora, Master of the Depths** {2}{G}{U} — Legendary Planeswalker — Kiora
> +1: Untap up to one target creature and up to one target land.
> −2: Reveal the top four cards of your library. You may put a creature card and/or a land card from among them into your hand. Put the rest into your graveyard.
> −8: You get an emblem with "Whenever a creature you control enters, you may have it fight target creature." Then create three 8/8 blue Octopus creature tokens.

---

### C148
**Bull's Strength** {1}{G} — Instant
> Target creature gets +2/+2 and gains trample until end of turn. Untap it.

The engine says it looks for: `tap-ability`

**P148a** — for `tap-ability` the engine would bring:
**Llanowar Tribe** {G}{G}{G} — Creature — Elf Druid 3/3
> {T}: Add {G}{G}{G}.

**P148b** — for `tap-ability` the engine would bring:
**Scuttlemutt** {3} — Artifact Creature — Scarecrow 2/2
> {T}: Add one mana of any color.
> {T}: Target creature becomes the color or colors of your choice until end of turn.

---

### C149
**Venerated Stormsinger** {3}{B} — Creature — Orc Cleric 3/3
> Mobilize 1 (Whenever this creature attacks, create a tapped and attacking 1/1 red Warrior creature token. Sacrifice it at the beginning of the next end step.)
> Whenever this creature or another creature you control dies, each opponent loses 1 life and you gain 1 life.

The engine says it looks for: `tokens`, `sac-outlet`

**P149a** — for `sac-outlet` the engine would bring:
**Undercity Necrolisk** {3}{B} — Creature — Zombie Lizard 3/3
> {1}, Sacrifice another creature: Put a +1/+1 counter on this creature. It gains menace until end of turn. Activate only as a sorcery. (It can't be blocked except by two or more creatures.)

**P149b** — for `sac-outlet` the engine would bring:
**Plagued Rusalka** {B} — Creature — Spirit 1/1
> {B}, Sacrifice a creature: Target creature gets -1/-1 until end of turn.

**P149c** — for `tokens` the engine would bring:
**Oona, Queen of the Fae** {3}{U/B}{U/B}{U/B} — Legendary Creature — Faerie Wizard 5/5
> Flying
> {X}{U/B}: Choose a color. Target opponent exiles the top X cards of their library. For each card of the chosen color exiled this way, create a 1/1 blue and black Faerie Rogue creature token with flying.

**P149d** — for `tokens` the engine would bring:
**Infinite Guideline Station** {W}{U}{B}{R}{G} — Legendary Artifact — Spacecraft 7/15
> When Infinite Guideline Station enters, create a tapped 2/2 colorless Robot artifact creature token for each multicolored permanent you control.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 12+.)
> 12+ | Flying
> Whenever Infinite Guideline Station attacks, draw a card for each multicolored permanent you control.

---

### C150
**Chandra's Firemaw** {3}{R}{R} — Creature — Hellion 4/2
> Haste
> When this creature enters, you may search your library and/or graveyard for a card named Chandra, Flame's Catalyst, reveal it, and put it into your hand. If you search your library this way, shuffle.

The engine says it looks for: `card:Chandra,_Flame's_Catalyst`

**P150a** — for `card:Chandra,_Flame's_Catalyst` the engine would bring:
**Chandra, Flame's Catalyst** {4}{R}{R} — Legendary Planeswalker — Chandra
> +1: Chandra deals 3 damage to each opponent.
> −2: You may cast target red instant or sorcery card from your graveyard. If that spell would be put into your graveyard, exile it instead.
> −8: Discard your hand, then draw seven cards. Until end of turn, you may cast spells from your hand without paying their mana costs.

---

### C151
**Mindwhisker** {2}{U} — Creature — Rat Wizard 3/2
> At the beginning of your upkeep, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> Threshold — As long as there are seven or more cards in your graveyard, creatures your opponents control get -1/-0.

The engine says it looks for: `graveyard`, `mill`

**P151a** — for `mill` the engine would bring:
**Halo-Charged Skaab** {4}{U} — Creature — Zombie 4/4
> When this creature enters, each player mills two cards. Then you may put an instant, sorcery, or battle card from your graveyard on top of your library. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

**P151b** — for `mill` the engine would bring:
**Monstrous War-Leech** {3}{B} — Creature — Leech Horror */*
> Kicker {U} (You may pay an additional {U} as you cast this spell.)
> As this creature enters, if it was kicked, mill four cards. (To mill a card, put the top card of your library into your graveyard.)
> Monstrous War-Leech's power and toughness are each equal to the greatest mana value among cards in your graveyard.

**P151c** — for `graveyard` the engine would bring:
**Anthropological Mission** {2}{U} — Enchantment
> Whenever you cast a noncreature spell, put a quest counter on this enchantment. Draw a card. Then discard a card unless this enchantment has three or more quest counters on it.

**P151d** — for `graveyard` the engine would bring:
**Alexi, Zephyr Mage** {3}{U}{U} — Legendary Creature — Human Spellshaper 3/3
> {X}{U}, {T}, Discard two cards: Return X target creatures to their owners' hands.

---

### C152
**Marut** {8} — Artifact Creature — Construct 7/7
> Trample
> When this creature enters, if mana from a Treasure was spent to cast it, create a Treasure token for each mana from a Treasure spent to cast it. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

The engine says it looks for: `treasure`

**P152a** — for `treasure` the engine would bring:
**Hit the Mother Lode** {4}{R}{R}{R} — Sorcery
> Discover 10. If the discovered card's mana value is less than 10, create a number of tapped Treasure tokens equal to the difference. (To discover 10, exile cards from the top of your library until you exile a nonland card with mana value 10 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

**P152b** — for `treasure` the engine would bring:
**Luck Bobblehead** {3} — Artifact — Bobblehead
> {T}: Add one mana of any color.
> {1}, {T}: Roll X six-sided dice, where X is the number of Bobbleheads you control. Create a tapped Treasure token for each even result. If you rolled 6 exactly seven times, you win the game.

---

### C153
**Neglected Heirloom // Ashmouth Blade** {1} — Artifact — Equipment // Artifact — Equipment
> Equipped creature gets +1/+1.
> When equipped creature transforms, transform this Equipment.
> Equip {1} // Equipped creature gets +3/+3 and has first strike.
> Equip {3}

The engine says it looks for: `has:creature+transform`, `transform`

**P153a** — for `transform` the engine would bring:
**The Modern Age // Vector Glider** {1}{U} — Enchantment — Saga // Enchantment Creature — Spirit
> (As this Saga enters and after your draw step, add a lore counter.)
> I, II — Draw a card, then discard a card.
> III — Exile this Saga, then return it to the battlefield transformed under your control. // Flying

**P153b** — for `transform` the engine would bring:
**Lambholt Pacifist // Lambholt Butcher** {1}{G} — Creature — Human Shaman Werewolf // Creature — Werewolf 3/3
> This creature can't attack unless you control a creature with power 4 or greater.
> At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

**P153c** — for `has:creature+transform` the engine would bring:
**Convicted Killer // Branded Howler** {2}{R} — Creature — Human Werewolf // Creature — Werewolf 2/2
> At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

**P153d** — for `has:creature+transform` the engine would bring:
**Infected Defector** {4}{W} — Creature — Phyrexian Knight 4/3
> When this creature dies, incubate 3. (Create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

---

### C154
**Festival of Embers** {4}{R} — Enchantment
> During your turn, you may cast instant and sorcery spells from your graveyard by paying 1 life in addition to their other costs.
> If a card or token would be put into your graveyard from anywhere, exile it instead.
> {1}{R}: Sacrifice this enchantment.

The engine says it looks for: `spells`, `mill`, `discard`

**P154a** — for `discard` the engine would bring:
**Hallway Heckler // Vicious Verse** {2}{R} // {B/R} — Creature — Elemental Sorcerer // Sorcery 2/3
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> {T}, Discard a card: Draw a card. // Vicious Verse deals 1 damage to target opponent.

**P154b** — for `discard` the engine would bring:
**Axiom Engraver** {1}{R} — Creature — Phyrexian Wizard 1/3
> This creature enters with two oil counters on it.
> {T}, Remove an oil counter from this creature, Discard a card: Draw a card.

**P154c** — for `mill` the engine would bring:
**Watcher of the Wayside** {3} — Artifact Creature — Golem 3/2
> When this creature enters, target player mills two cards. You gain 2 life. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

**P154d** — for `mill` the engine would bring:
**Corpse Appraiser** {U}{B}{R} — Creature — Vampire Rogue 3/3
> When this creature enters, exile up to one target creature card from a graveyard. If a card is put into exile this way, look at the top three cards of your library, then put one of those cards into your hand and the rest into your graveyard.

**P154e** — for `spells` the engine would bring:
**Scorching Spear** {R} — Sorcery
> Scorching Spear deals 1 damage to any target.

**P154f** — for `spells` the engine would bring:
**Reckless Handling** {1}{R} — Sorcery
> Search your library for an artifact card, reveal it, put it into your hand, shuffle, then discard a card at random. If an artifact card was discarded this way, Reckless Handling deals 2 damage to each opponent.

---

### C155
**Danitha, Sword of Hope** {2}{W} — Legendary Creature — Human Knight 2/2
> First strike
> Whenever you cast an Equipment spell or a spell that targets a creature you control, draw a card. This ability triggers only once each turn.

The engine says it looks for: `equipment`, `heroic`

**P155a** — for `equipment` the engine would bring:
**Trepanation Blade** {3} — Artifact — Equipment
> Whenever equipped creature attacks, defending player reveals cards from the top of their library until they reveal a land card. The creature gets +1/+0 until end of turn for each card revealed this way. That player puts the revealed cards into their graveyard.
> Equip {2}

**P155b** — for `equipment` the engine would bring:
**Skeleton Key** {1} — Artifact — Equipment
> Equipped creature has skulk. (It can't be blocked by creatures with greater power.)
> Whenever equipped creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Equip {2}

**P155c** — for `heroic` the engine would bring:
**Improvised Armor** {3}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+5.
> Cycling {3} ({3}, Discard this card: Draw a card.)

**P155d** — for `heroic` the engine would bring:
**Homestead Courage** {W} — Sorcery
> Put a +1/+1 counter on target creature you control. It gains vigilance until end of turn.
> Flashback {W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C156
**Scourge of Nel Toth** {5}{B}{B} — Creature — Zombie Dragon 6/6
> Flying
> You may cast this creature from your graveyard by paying {B}{B} and sacrificing two creatures rather than paying its mana cost.

The engine says it looks for: `tokens`, `discard`, `mill`, `sacrifice`

**P156a** — for `mill` the engine would bring:
**Grisly Salvage** {B}{G} — Instant
> Reveal the top five cards of your library. You may put a creature or land card from among them into your hand. Put the rest into your graveyard.

**P156b** — for `mill` the engine would bring:
**Theorix Charm** {U}{B} — Instant
> Choose one —
> • Counter target noncreature spell unless its controller pays {2}.
> • Target creature gets -2/-2 until end of turn.
> • Mill three cards, then draw a card. (To mill three cards, put the top three cards of your library into your graveyard.)

**P156c** — for `sacrifice` the engine would bring:
**Necron Monolith** {7} — Artifact — Vehicle 7/7
> Flying, indestructible
> Eternity Gate — Whenever this Vehicle attacks, mill three cards. For each creature card milled this way, create a 2/2 black Necron Warrior artifact creature token.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

**P156d** — for `sacrifice` the engine would bring:
**Caesar, Legion's Emperor** {1}{R}{W}{B} — Legendary Creature — Human Soldier 4/4
> Whenever you attack, you may sacrifice another creature. When you do, choose two —
> • Create two 1/1 red and white Soldier creature tokens with haste that are tapped and attacking.
> • You draw a card and you lose 1 life.
> • Caesar deals damage equal to the number of creature tokens you control to target opponent.

**P156e** — for `discard` the engine would bring:
**Undertaker** {1}{B} — Creature — Human Spellshaper 1/1
> {B}, {T}, Discard a card: Return target creature card from your graveyard to your hand.

**P156f** — for `discard` the engine would bring:
**Baron Strucker, HYDRA Overlord** {2}{B} — Legendary Creature — Human Villain 2/2
> Villain spells you cast cost {1} less to cast.
> Whenever another Villain you control enters, you may have it connive. Do this only once each turn. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

---

### C157
**Basking Broodscale** {1}{G} — Creature — Eldrazi Lizard 2/2
> Devoid (This card has no color.)
> {1}{G}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
> Whenever one or more +1/+1 counters are put on this creature, you may create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

The engine says it looks for: `counter-giver`, `proliferate`

**P157a** — for `counter-giver` the engine would bring:
**Tales of Master Seshiro // Seshiro's Living Legacy** {4}{G} — Enchantment — Saga // Enchantment Creature — Snake Warrior
> (As this Saga enters and after your draw step, add a lore counter.)
> I, II — Put a +1/+1 counter on target creature or Vehicle you control. It gains vigilance until end of turn.
> III — Exile this Saga, then return it to the battlefield transformed under your control. // Vigilance, haste

**P157b** — for `counter-giver` the engine would bring:
**Vinelasher Adept** {4}{G}{G} — Creature — Rhino Soldier 2/4
> Reach
> When this creature enters, put three +1/+1 counters on target creature.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P157c** — for `proliferate` the engine would bring:
**Bloom Hulk** {3}{G} — Creature — Plant Elemental 4/4
> When this creature enters, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P157d** — for `proliferate` the engine would bring:
**Plaguemaw Beast** {3}{G}{G} — Creature — Phyrexian Beast 4/3
> {T}, Sacrifice a creature: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C158
**Grell Philosopher** {2}{U} — Creature — Horror Wizard 1/4
> Aberrant Tinkering — When this creature enters and at the beginning of your upkeep, each Horror you control gains all activated abilities of target artifact an opponent controls until end of turn. You may spend blue mana as though it were mana of any color to activate those abilities.

The engine says it looks for: `tribe-horror`

**P158a** — for `tribe-horror` the engine would bring:
**Changeling Wayfinder** {3} — Creature — Shapeshifter 1/2
> Changeling (This card is every creature type.)
> When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

**P158b** — for `tribe-horror` the engine would bring:
**Drownyard Amalgam** {4}{U} — Creature — Zombie Horror 3/6
> When this creature enters, target player mills three cards. (They put the top three cards of their library into their graveyard.)
> {2}{U}: This creature can't be blocked this turn.

---

### C159
**Cartouche of Zeal** {R} — Enchantment — Aura Cartouche
> Enchant creature you control
> When this Aura enters, target creature can't block this turn.
> Enchanted creature gets +1/+1 and has haste. (It can attack and {T} no matter when it came under your control.)

The engine says it looks for: `saboteur`

**P159a** — for `saboteur` the engine would bring:
**Seifer Almasy** {3}{R} — Legendary Creature — Human Knight 3/4
> Whenever a creature you control attacks alone, it gains double strike until end of turn.
> Fire Cross — Whenever Seifer Almasy deals combat damage to a player, you may cast target instant or sorcery card with mana value 3 or less from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

**P159b** — for `saboteur` the engine would bring:
**Mordant Dragon** {3}{R}{R}{R} — Creature — Dragon 5/5
> Flying
> {1}{R}: This creature gets +1/+0 until end of turn.
> Whenever this creature deals combat damage to a player, you may have it deal that much damage to target creature that player controls.

---

### C160
**Containment Membrane** {2}{U} — Enchantment — Aura
> Surge {U} (You may cast this spell for its surge cost if you or a teammate has cast another spell this turn.)
> Enchant creature
> Enchanted creature doesn't untap during its controller's untap step.

The engine says it looks for: `second-spell`

**P160a** — for `second-spell` the engine would bring:
**Peel from Reality** {1}{U} — Instant
> Return target creature you control and target creature you don't control to their owners' hands.

**P160b** — for `second-spell` the engine would bring:
**Protect the Negotiators** {1}{U} — Instant
> Kicker {W} (You may pay an additional {W} as you cast this spell.)
> If this spell was kicked, create a 1/1 white Soldier creature token.
> Counter target spell unless its controller pays {1} for each creature you control.

---

### C161
**Hog-Monkey** {2}{B} — Creature — Boar Monkey 3/2
> At the beginning of combat on your turn, target creature you control with a +1/+1 counter on it gains menace until end of turn. (It can't be blocked except by two or more creatures.)
> Exhaust — {5}: Put two +1/+1 counters on this creature. (Activate each exhaust ability only once.)

The engine says it looks for: `counters`, `saboteur`

**P161a** — for `saboteur` the engine would bring:
**Shadow Stinger** {2}{B} — Creature — Vampire Rogue 1/4
> Tap another untapped Rogue you control: This creature gains deathtouch until end of turn.
> Whenever this creature deals combat damage to a player, that player mills three cards. (They put the top three cards of their library into their graveyard.)

**P161b** — for `saboteur` the engine would bring:
**Korvold, Gleeful Glutton** {5}{B}{R}{G} — Legendary Creature — Dragon Noble 4/4
> This spell costs {1} less to cast for each card type among permanents you've sacrificed this turn.
> Flying, trample, haste
> Whenever Korvold deals combat damage to a player, put X +1/+1 counters on Korvold and draw X cards, where X is the number of permanent types among cards in your graveyard.

**P161c** — for `counters` the engine would bring:
**Shadewing Laureate** {W}{W/B}{B} — Creature — Human Warlock 2/2
> Flying
> Whenever another creature you control with flying dies, put a +1/+1 counter on target creature you control.

**P161d** — for `counters` the engine would bring:
**Dreadmobile** {2}{B} — Artifact — Vehicle 3/3
> Menace
> {1}, Sacrifice another artifact or creature: Put a +1/+1 counter on this Vehicle.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C162
**Felhide Spiritbinder** {3}{R} — Creature — Minotaur Shaman 3/4
> Inspired — Whenever this creature becomes untapped, you may pay {1}{R}. If you do, create a token that's a copy of another target creature, except it's an enchantment in addition to its other types. It gains haste. Exile it at the beginning of the next end step.

The engine says it looks for: `etb`, `untap`

**P162a** — for `untap` the engine would bring:
**Molten Note** {X}{R}{W} — Sorcery
> Molten Note deals damage to target creature equal to the amount of mana spent to cast this spell. Untap all creatures you control.
> Flashback {6}{R}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P162b** — for `untap` the engine would bring:
**Fear of Missing Out** {1}{R} — Enchantment Creature — Nightmare 2/3
> When this creature enters, discard a card, then draw a card.
> Delirium — Whenever this creature attacks for the first time each turn, if there are four or more card types among cards in your graveyard, untap target creature. After this phase, there is an additional combat phase.

**P162c** — for `etb` the engine would bring:
**Redcap Gutter-Dweller** {2}{R}{R} — Creature — Goblin Warrior 3/3
> Menace
> When this creature enters, create two 1/1 black Rat creature tokens with "This token can't block."
> At the beginning of your upkeep, you may sacrifice another creature. If you do, put a +1/+1 counter on this creature and exile the top card of your library. You may play that card this turn.

**P162d** — for `etb` the engine would bring:
**Emrakul's Hatcher** {4}{R} — Creature — Eldrazi Drone 3/3
> When this creature enters, create three 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."

---

### C163
**Bejeweled Warg** {1}{G} — Creature — Wolf 3/2
> Trample
> Whenever this creature deals combat damage to a player, choose one —
> • Put a +1/+1 counter on target Wolf you control.
> • Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

The engine says it looks for: `evasion-granting`, `tribe-wolf`

**P163a** — for `evasion-granting` the engine would bring:
**Sonic Screwdriver** {3} — Artifact
> {T}: Add one mana of any color.
> {1}, {T}: Untap another target artifact.
> {2}, {T}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> {3}, {T}: Target creature can't be blocked this turn.

**P163b** — for `evasion-granting` the engine would bring:
**Wedding Invitation** {2} — Artifact
> When this artifact enters, draw a card.
> {T}, Sacrifice this artifact: Target creature can't be blocked this turn. If it's a Vampire, it also gains lifelink until end of turn.

**P163c** — for `tribe-wolf` the engine would bring:
**Ambush Wolf** {2}{G} — Creature — Wolf 4/2
> Flash (You may cast this spell any time you could cast an instant.)
> When this creature enters, exile up to one target card from a graveyard.

**P163d** — for `tribe-wolf` the engine would bring:
**Sacred Wolf** {2}{G} — Creature — Wolf 3/1
> Hexproof (This creature can't be the target of spells or abilities your opponents control.)

---

### C164
**Grim Harvest** {1}{B} — Instant
> Return target creature card from your graveyard to your hand.
> Recover {2}{B} (When a creature is put into your graveyard from the battlefield, you may pay {2}{B}. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

The engine says it looks for: `graveyard`, `discard`, `mill`

**P164a** — for `mill` the engine would bring:
**Coerced Confession** {4}{U/B} — Sorcery
> Target player mills four cards. You draw a card for each creature card put into their graveyard this way.

**P164b** — for `mill` the engine would bring:
**Leyline Dowser** {2} — Artifact
> {1}, {T}: Mill a card. You may put an instant or sorcery card milled this way into your hand.
> Tap an untapped legendary creature you control: Untap this artifact.

**P164c** — for `discard` the engine would bring:
**The Deck of Many Things** {5} — Legendary Artifact
> {2}, {T}: Roll a d20 and subtract the number of cards in your hand. If the result is 0 or less, discard your hand.
> 1—9 | Return a card at random from your graveyard to your hand.
> 10—19 | Draw two cards.
> 20 | Put a creature card from any graveyard onto the battlefield under your control. When that creature dies, its owner loses the game.

**P164d** — for `discard` the engine would bring:
**Moonstone Eulogist** {3}{B}{B} — Creature — Bat Warlock 4/4
> Flying
> Whenever a creature an opponent controls dies, you create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever you sacrifice an artifact, put a +1/+1 counter on this creature and you gain 1 life.

**P164e** — for `graveyard` the engine would bring:
**Jalum Tome** {3} — Artifact — Book
> {2}, {T}: Draw a card, then discard a card.

**P164f** — for `graveyard` the engine would bring:
**Locke Cole** {1}{U}{B} — Legendary Creature — Human Rogue 2/3
> Deathtouch, lifelink
> Whenever Locke Cole deals combat damage to a player, draw a card, then discard a card.

---

### C165
**Last March of the Ents** {6}{G}{G} — Sorcery
> This spell can't be countered.
> Draw cards equal to the greatest toughness among creatures you control, then put any number of creature cards from your hand onto the battlefield.

The engine says it looks for: `high-toughness`

**P165a** — for `high-toughness` the engine would bring:
**Kujar Seedsculptor** {1}{G} — Creature — Elf Druid 1/2
> When this creature enters, put a +1/+1 counter on target creature you control.

**P165b** — for `high-toughness` the engine would bring:
**Arctic Wolves** {3}{G}{G} — Creature — Wolf 4/5
> Cumulative upkeep {2} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
> When this creature enters, draw a card.

---

### C166
**Progenitor Mimic** {4}{G}{U} — Creature — Shapeshifter 0/0
> You may have this creature enter as a copy of any creature on the battlefield, except it has "At the beginning of your upkeep, if this creature isn't a token, create a token that's a copy of this creature."

The engine says it looks for: `etb`

**P166a** — for `etb` the engine would bring:
**Aven Fogbringer** {3}{U} — Creature — Bird Wizard 2/1
> Flying
> When this creature enters, return target land to its owner's hand.

**P166b** — for `etb` the engine would bring:
**S.H.I.E.L.D. Deployment Drone** {2}{U} — Artifact Creature — Robot 2/2
> Flying
> When this creature enters, create a 1/1 white Soldier creature token.

---

### C167
**Beetle-Headed Merchants** {4}{B} — Creature — Human Citizen 5/4
> Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, draw a card and put a +1/+1 counter on this creature.

The engine says it looks for: `artifacts`, `tokens`, `death-trigger`

**P167a** — for `death-trigger` the engine would bring:
**Treacherous Pit-Dweller** {B}{B} — Creature — Demon 4/3
> When this creature enters from a graveyard, target opponent gains control of it.
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

**P167b** — for `death-trigger` the engine would bring:
**Raffine's Silencer** {2}{B} — Creature — Human Assassin 1/1
> When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> When this creature dies, target creature an opponent controls gets -X/-X until end of turn, where X is this creature's power.

**P167c** — for `tokens` the engine would bring:
**In the Pale Moonlight** {3}{B}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Each opponent sacrifices a nontoken creature of their choice.
> II — Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> III — You may sacrifice an artifact or creature. If you do, create two 2/2 black Romulan creature tokens.

**P167d** — for `tokens` the engine would bring:
**Rufus Shinra** {1}{W}{B} — Legendary Creature — Human Noble 2/4
> Whenever Rufus Shinra attacks, if you don't control a creature named Darkstar, create Darkstar, a legendary 2/2 white and black Dog creature token.

**P167e** — for `artifacts` the engine would bring:
**Anrakyr the Traveller** {4}{B} — Legendary Artifact Creature — Necron 4/4
> Lord of the Pyrrhian Legions — Whenever Anrakyr the Traveller attacks, you may cast an artifact spell from your hand or graveyard by paying life equal to its mana value rather than paying its mana cost.

**P167f** — for `artifacts` the engine would bring:
**Sonic Screwdriver** {3} — Artifact
> {T}: Add one mana of any color.
> {1}, {T}: Untap another target artifact.
> {2}, {T}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> {3}, {T}: Target creature can't be blocked this turn.

---

### C168
**Drivnod, Carnage Dominus** {3}{B}{B} — Legendary Creature — Phyrexian Horror 8/3
> If a creature dying causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.
> {B/P}{B/P}, Exile three creature cards from your graveyard: Put an indestructible counter on Drivnod. ({B/P} can be paid with either {B} or 2 life.)

The engine says it looks for: `graveyard`, `death-trigger`, `sac-outlet`, `mill`

**P168a** — for `death-trigger` the engine would bring:
**Shambling Ghast** {B} — Creature — Zombie 1/1
> When this creature dies, choose one —
> • Target creature an opponent controls gets -1/-1 until end of turn.
> • Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P168b** — for `death-trigger` the engine would bring:
**Definitely Not a Turtle** {3} — Creature — Mutant Ninja Turtle 3/2
> When this creature dies, look at the top six cards of your library. You may reveal a land or legendary Turtle card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

**P168c** — for `sac-outlet` the engine would bring:
**Spontaneous Combustion** {1}{B}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Spontaneous Combustion deals 3 damage to each creature.

**P168d** — for `sac-outlet` the engine would bring:
**Sidequest: Hunt the Mark // Yiazmat, Ultimate Mark** {3}{B}{B} — Enchantment // Legendary Creature — Dragon
> When this enchantment enters, destroy up to one target creature.
> At the beginning of your end step, if a creature died under an opponent's control this turn, create a Treasure token. Then if you control three or more Treasures, transform this enchantment. // {1}{B}, Sacrifice another creature or artifact: Yiazmat gains indestructible until end of turn. Tap it.

**P168e** — for `mill` the engine would bring:
**One Ring to Rule Them All** {2}{B}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — The Ring tempts you, then each player mills cards equal to your Ring-bearer's power.
> II — Destroy all nonlegendary creatures.
> III — Each opponent loses 1 life for each creature card in that player's graveyard.

**P168f** — for `mill` the engine would bring:
**Shadow Prophecy** {2}{B} — Instant
> Domain — Look at the top X cards of your library, where X is the number of basic land types among lands you control. Put up to two of them into your hand and the rest into your graveyard. You lose 2 life.

---

### C169
**Entropic Battlecruiser** {3}{B} — Artifact — Spacecraft 3/10
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 8+.)
> 1+ | Whenever an opponent discards a card, they lose 3 life.
> 8+ | Flying, deathtouch
> Whenever this Spacecraft attacks, each opponent discards a card. Each opponent who can't loses 3 life.

The engine says it looks for: `opp-discard`

**P169a** — for `opp-discard` the engine would bring:
**Augur of Skulls** {1}{B} — Creature — Skeleton Wizard 1/1
> {1}{B}: Regenerate this creature.
> Sacrifice this creature: Target player discards two cards. Activate only during your upkeep.

**P169b** — for `opp-discard` the engine would bring:
**Unburden** {1}{B}{B} — Sorcery
> Target player discards two cards.
> Cycling {2} ({2}, Discard this card: Draw a card.)

---

### C170
**Silkbind Faerie** {2}{W/U} — Creature — Faerie Rogue 1/3
> Flying
> {1}{W/U}, {Q}: Tap target creature. ({Q} is the untap symbol.)

The engine says it looks for: `tap-ability`

**P170a** — for `tap-ability` the engine would bring:
**Dragonstorm Forecaster** {U} — Creature — Human Scout 0/3
> {2}, {T}: Search your library for a card named Dragonstorm Globe or Boulderborn Dragon, reveal it, put it into your hand, then shuffle.

**P170b** — for `tap-ability` the engine would bring:
**Shaun & Rebecca, Agents** {1}{G}{W}{U} — Legendary Creature — Human Assassin Scientist 4/4
> Vigilance
> When Shaun & Rebecca enters, search your graveyard, hand, and library for a card named The Animus and put it onto the battlefield, then shuffle.
> {T}: Add {C}. When you do, mill two cards.
