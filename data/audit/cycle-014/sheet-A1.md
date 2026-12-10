# Pairing audit cycle-014, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-014/A1.txt.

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

### C021
**Alphinaud Leveilleur** {3}{U} — Legendary Creature — Elf Wizard 2/4
> Partner with Alisaie Leveilleur (When this creature enters, target player may put Alisaie Leveilleur into their hand from their library, then shuffle.)
> Vigilance
> Eukrasia — Whenever you cast your second spell each turn, draw a card.

The engine says it looks for: `second-spell`, `card:Alisaie_Leveilleur`

**P021a** — for `second-spell` the engine would bring:
**Perilous Voyage** {1}{U} — Instant
> Return target nonland permanent you don't control to its owner's hand. If its mana value was 2 or less, scry 2.

**P021b** — for `second-spell` the engine would bring:
**Cryogenic Stasis** {1}{U} — Instant
> Tap target creature and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
> Draw a card.

**P021c** — for `card:Alisaie_Leveilleur` the engine would bring:
**Alisaie Leveilleur** {2}{W} — Legendary Creature — Elf Wizard 3/2
> Partner with Alphinaud Leveilleur (When this creature enters, target player may put Alphinaud Leveilleur into their hand from their library, then shuffle.)
> First strike
> Dualcast — The second spell you cast each turn costs {2} less to cast.

---

### C022
**Hero of Iroas** {1}{W} — Creature — Human Soldier 2/2
> Aura spells you cast cost {1} less to cast.
> Heroic — Whenever you cast a spell that targets this creature, put a +1/+1 counter on this creature.

The engine says it looks for: `heroic`, `auras`

**P022a** — for `heroic` the engine would bring:
**Sunbond** {3}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature has "Whenever you gain life, put that many +1/+1 counters on this creature."

**P022b** — for `heroic` the engine would bring:
**Aerial Boost** {1}{W} — Instant
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Target creature gets +2/+2 and gains flying until end of turn.

**P022c** — for `auras` the engine would bring:
**Chained to the Rocks** {W} — Enchantment — Aura
> Enchant Mountain you control
> When this Aura enters, exile target creature an opponent controls until this Aura leaves the battlefield. (That creature returns under its owner's control.)

**P022d** — for `auras` the engine would bring:
**Felidar Umbra** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature has lifelink.
> {1}{W}: Attach this Aura to target creature you control.
> Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

---

### C023
**Lambholt Raconteur // Lambholt Ravager** {3}{R} — Creature — Human Werewolf // Creature — Werewolf 2/4
> Whenever you cast a noncreature spell, this creature deals 1 damage to each opponent.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever you cast a noncreature spell, this creature deals 2 damage to each opponent.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

The engine says it looks for: `noncreature`, `day-night`

**P023a** — for `day-night` the engine would bring:
**Into the Night** {3}{R} — Sorcery
> It becomes night. Discard any number of cards, then draw that many cards plus one.

**P023b** — for `day-night` the engine would bring:
**Vadrik, Astral Archmage** {1}{U}{R} — Legendary Creature — Human Wizard 1/2
> If it's neither day nor night, it becomes day as Vadrik enters.
> Instant and sorcery spells you cast cost {X} less to cast, where X is Vadrik's power.
> Whenever day becomes night or night becomes day, put a +1/+1 counter on Vadrik.

**P023c** — for `noncreature` the engine would bring:
**Thornbite Staff** {2} — Kindred Artifact — Shaman Equipment
> Equipped creature has "{2}, {T}: This creature deals 1 damage to any target" and "Whenever a creature dies, untap this creature."
> Whenever a Shaman creature enters, you may attach this Equipment to it.
> Equip {4}

**P023d** — for `noncreature` the engine would bring:
**Phyrexian Atlas** {3} — Artifact
> {T}: Add one mana of any color.
> Corrupted — Whenever this artifact becomes tapped, each opponent who has three or more poison counters loses 1 life.

---

### C024
**Geralf, Visionary Stitcher** {2}{U} — Legendary Creature — Human Wizard 1/4
> Zombies you control have flying.
> {U}, {T}, Sacrifice another nontoken creature: Create an X/X blue Zombie creature token, where X is the sacrificed creature's toughness.

The engine says it looks for: `tokens`, `tribe-zombie`, `high-toughness`, `death-trigger`

**P024a** — for `high-toughness` the engine would bring:
**Wee Dragonauts** {1}{U}{R} — Creature — Faerie Wizard 1/3
> Flying
> Whenever you cast an instant or sorcery spell, this creature gets +2/+0 until end of turn.

**P024b** — for `high-toughness` the engine would bring:
**Kathari Remnant** {2}{U}{B} — Creature — Bird Skeleton 0/1
> Flying
> {B}: Regenerate this creature.
> Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)

**P024c** — for `death-trigger` the engine would bring:
**Solemn Simulacrum** {4} — Artifact Creature — Golem 2/2
> When this creature enters, you may search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.
> When this creature dies, you may draw a card.

**P024d** — for `death-trigger` the engine would bring:
**Palace Familiar** {1}{U} — Creature — Bird 1/1
> Flying
> When this creature dies, draw a card.

**P024e** — for `tokens` the engine would bring:
**Enchanted Carriage** {5} — Artifact — Vehicle 4/4
> When this Vehicle enters, create two 1/1 white Mouse creature tokens.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P024f** — for `tokens` the engine would bring:
**Kozilek's Unsealing** {2}{U} — Enchantment
> Devoid (This card has no color.)
> Whenever you cast a creature spell with mana value 4, 5, or 6, create two 0/1 colorless Eldrazi Spawn creature tokens with "Sacrifice this token: Add {C}."
> Whenever you cast a creature spell with mana value 7 or greater, draw three cards.

---

### C025
**Nazgûl** {2}{B} — Creature — Wraith Knight 1/2
> Deathtouch
> When this creature enters, the Ring tempts you.
> Whenever the Ring tempts you, put a +1/+1 counter on each Wraith you control.
> A deck can have up to nine cards named Nazgûl.

The engine says it looks for: `card:Nazgûl`, `tribe-wraith`, `ring`

**P025a** — for `ring` the engine would bring:
**Sauron's Ransom** {1}{U}{B} — Instant
> Choose an opponent. They look at the top four cards of your library and separate them into a face-down pile and a face-up pile. Put one pile into your hand and the other into your graveyard. The Ring tempts you.

**P025b** — for `ring` the engine would bring:
**Uruk-hai Berserker** {2}{B} — Creature — Orc Berserker 3/2
> When this creature enters, the Ring tempts you.

(no card in the pool supplies `card:Nazgûl`)

**P025e** — for `tribe-wraith` the engine would bring:
**Changeling Outcast** {B} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> This creature can't block and can't be blocked.

**P025f** — for `tribe-wraith` the engine would bring:
**Amorphous Axe** {2} — Artifact — Equipment
> Equipped creature gets +3/+0 and is every creature type.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

---

### C026
**Iron Lad, Diverging Destiny** {2}{U} — Legendary Artifact Creature — Human Hero 2/2
> Flying, vigilance
> You may look at the top card of your library any time.
> {T}: Reveal the top card of your library. If it's an artifact card, draw a card.

The engine says it looks for: `artifacts`, `top-manipulation`

**P026a** — for `top-manipulation` the engine would bring:
**Dazzling Lights** {U} — Instant
> Target creature gets -3/-0 until end of turn.
> Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P026b** — for `top-manipulation` the engine would bring:
**Unexplained Vision** {4}{U} — Sorcery
> Draw three cards.
> Adamant — If at least three blue mana was spent to cast this spell, scry 3.

**P026c** — for `artifacts` the engine would bring:
**Jalum Tome** {3} — Artifact — Book
> {2}, {T}: Draw a card, then discard a card.

**P026d** — for `artifacts` the engine would bring:
**Cauldron of Souls** {5} — Artifact
> {T}: Choose any number of target creatures. Each of those creatures gains persist until end of turn. (When it dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

---

### C027
**Harvester Troll** {3}{G} — Creature — Troll 2/3
> When this creature enters, you may sacrifice a creature or land. If you do, put two +1/+1 counters on this creature.

The engine says it looks for: `tokens`

**P027a** — for `tokens` the engine would bring:
**Abzan Ascendancy** {W}{B}{G} — Enchantment
> When this enchantment enters, put a +1/+1 counter on each creature you control.
> Whenever a nontoken creature you control dies, create a 1/1 white Spirit creature token with flying.

**P027b** — for `tokens` the engine would bring:
**Rebuild the City** {3}{B}{R}{G} — Sorcery
> Choose target land. Create three tokens that are copies of it, except they're 3/3 creatures in addition to their other types and they have vigilance and menace. (They're affected by summoning sickness.)

---

### C028
**Frostwind Invoker** {4}{U} — Creature — Merfolk Wizard 3/3
> Flying
> {8}: Creatures you control gain flying until end of turn.

The engine says it looks for: `saboteur`

**P028a** — for `saboteur` the engine would bring:
**Aurora Shifter** {1}{U} — Creature — Shapeshifter 1/3
> Whenever this creature deals combat damage to a player, you get that many {E}.
> At the beginning of combat on your turn, you may pay {E}{E}. When you do, this creature becomes a copy of another target creature you control, except it has this ability and "Whenever this creature deals combat damage to a player, you get that many {E}."

**P028b** — for `saboteur` the engine would bring:
**Elsha, Threefold Master** {U}{R}{W} — Legendary Creature — Djinn Monk 1/1
> Trample
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever Elsha deals combat damage to a player, create that many 1/1 white Monk creature tokens with prowess.

---

### C029
**Lilah, Undefeated Slickshot** {1}{U}{R} — Legendary Creature — Human Rogue 3/3
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever you cast a multicolored instant or sorcery spell from your hand, exile that spell instead of putting it into your graveyard as it resolves. If you do, it becomes plotted. (You may cast it as a sorcery on a later turn without paying its mana cost.)

The engine says it looks for: `spells`, `gold`

**P029a** — for `gold` the engine would bring:
**Stormbind** {1}{R}{G} — Enchantment
> {2}, Discard a card at random: This enchantment deals 2 damage to any target.

**P029b** — for `gold` the engine would bring:
**Ordruun Mentor** {2}{R/W} — Creature — Minotaur Soldier 3/2
> Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
> Whenever you attack a player, target creature that's attacking that player gains first strike until end of turn.

**P029c** — for `spells` the engine would bring:
**Burn Trail** {3}{R} — Sorcery
> Burn Trail deals 3 damage to any target.
> Conspire (As you cast this spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose a new target for the copy.)

**P029d** — for `spells` the engine would bring:
**Lunge** {2}{R} — Instant
> Lunge deals 2 damage to target creature and 2 damage to target player or planeswalker.

---

### C030
**Avenger of Zendikar** {5}{G}{G} — Creature — Elemental 5/5
> When this creature enters, create a 0/1 green Plant creature token for each land you control.
> Landfall — Whenever a land you control enters, you may put a +1/+1 counter on each Plant creature you control.

The engine says it looks for: `landfall`, `tribe-plant`

**P030a** — for `tribe-plant` the engine would bring:
**Ilysian Caryatid** {1}{G} — Creature — Plant 1/1
> {T}: Add one mana of any color. If you control a creature with power 4 or greater, add two mana of any one color instead.

**P030b** — for `tribe-plant` the engine would bring:
**Beanstalk Wurm // Plant Beans** {4}{G} // {1}{G} — Creature — Plant Wurm // Sorcery — Adventure 5/4
> Reach // You may play an additional land this turn. (Then exile this card. You may cast the creature later from exile.)

**P030c** — for `landfall` the engine would bring:
**Choco, Seeker of Paradise** {1}{G}{W}{U} — Legendary Creature — Bird 3/5
> Whenever one or more Birds you control attack, look at that many cards from the top of your library. You may put one of them into your hand. Then put any number of land cards from among them onto the battlefield tapped and the rest into your graveyard.
> Landfall — Whenever a land you control enters, Choco gets +1/+0 until end of turn.

**P030d** — for `landfall` the engine would bring:
**Jefferies Tube** {1} — Artifact
> {2}, {T}: Put two charge counters on target artifact.
> {3}, {T}: Target creature you control can't be blocked this turn.
> {4}, {T}: Draw a card. You may put a land card from your hand onto the battlefield tapped.

---

### C031
**Carnage, Crimson Chaos** {2}{B}{R} — Legendary Creature — Symbiote Villain 4/3
> Trample
> When Carnage enters, return target creature card with mana value 3 or less from your graveyard to the battlefield. It gains "This creature attacks each combat if able" and "When this creature deals combat damage to a player, sacrifice it."
> Mayhem {B}{R}

The engine says it looks for: `discard`, `mill`, `has:creature+mv<=3`

**P031a** — for `discard` the engine would bring:
**Urza's Tome** {2} — Artifact — Book
> {3}, {T}: Draw a card. Then discard a card unless you exile a historic card from your graveyard. (Artifacts, legendaries, and Sagas are historic.)

**P031b** — for `discard` the engine would bring:
**Moonstone Eulogist** {3}{B}{B} — Creature — Bat Warlock 4/4
> Flying
> Whenever a creature an opponent controls dies, you create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever you sacrifice an artifact, put a +1/+1 counter on this creature and you gain 1 life.

**P031c** — for `mill` the engine would bring:
**Codex Shredder** {1} — Artifact
> {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> {5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

**P031d** — for `mill` the engine would bring:
**Ceti Eel** {3}{B} — Creature — Worm 2/2
> When this creature enters, mill two cards, then put a +1/+1 counter on this creature for each artifact and/or creature card in your graveyard. (To mill two cards, put the top two cards of your library into your graveyard.)

**P031e** — for `has:creature+mv<=3` the engine would bring:
**Breathless Knight** {1}{W}{B} — Creature — Spirit Knight 2/2
> Flying, lifelink
> Whenever this creature or another creature you control enters, if that creature entered from a graveyard or you cast it from a graveyard, put a +1/+1 counter on this creature.

**P031f** — for `has:creature+mv<=3` the engine would bring:
**Clockwork Droid** {2} — Artifact Creature — Robot 3/1
> You may exert this creature as it attacks. When you do, it can't be blocked this turn and you scry 1. (An exerted creature won't untap during your next untap step. To scry 1, look at the top card of your library. You may put that card on the bottom.)

---

### C032
**Deepmuck Desperado** {2}{U} — Creature — Homarid Mercenary 2/4
> Whenever you commit a crime, each opponent mills three cards. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

The engine says it looks for: `interaction`

**P032a** — for `interaction` the engine would bring:
**Dead-Iron Sledge** {1} — Artifact — Equipment
> Whenever equipped creature blocks or becomes blocked by a creature, destroy both creatures.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P032b** — for `interaction` the engine would bring:
**Mystical Dispute** {2}{U} — Instant
> This spell costs {2} less to cast if it targets a blue spell.
> Counter target spell unless its controller pays {3}.

---

### C033
**Goblin Shortcutter** {1}{R} — Creature — Goblin Scout 2/1
> When this creature enters, target creature can't block this turn.

The engine says it looks for: `saboteur`

**P033a** — for `saboteur` the engine would bring:
**Book Devourer** {5}{R} — Creature — Beast 4/5
> Trample
> Whenever this creature deals combat damage to a player, you may discard all the cards in your hand. If you do, draw that many cards.

**P033b** — for `saboteur` the engine would bring:
**Niv-Mizzet, Dracogenius** {2}{U}{U}{R}{R} — Legendary Creature — Dragon Wizard 5/5
> Flying
> Whenever Niv-Mizzet deals damage to a player, you may draw a card.
> {U}{R}: Niv-Mizzet deals 1 damage to any target.

---

### C034
**Doomgape** {4}{B/G}{B/G}{B/G} — Creature — Elemental 10/10
> Trample
> At the beginning of your upkeep, sacrifice a creature. You gain life equal to that creature's toughness.

The engine says it looks for: `tokens`, `high-toughness`

**P034a** — for `high-toughness` the engine would bring:
**Gluttonous Guest** {2}{B} — Creature — Vampire 1/4
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a Blood token, you gain 1 life.

**P034b** — for `high-toughness` the engine would bring:
**Teferi's Sentinel** {5} — Artifact Creature — Golem 2/6
> As long as you control a Teferi planeswalker, this creature gets +4/+0.

**P034c** — for `tokens` the engine would bring:
**Rangers' Aetherhive** {1}{G}{U} — Artifact — Vehicle 3/5
> Vigilance
> Whenever you activate an exhaust ability, create a 1/1 colorless Thopter artifact creature token with flying.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P034d** — for `tokens` the engine would bring:
**Phylath, World Sculptor** {4}{R}{G} — Legendary Creature — Elemental 5/5
> When Phylath enters, create a 0/1 green Plant creature token for each basic land you control.
> Landfall — Whenever a land you control enters, put four +1/+1 counters on target Plant you control.

---

### C035
**Rejoin the Fight** {5}{B} — Sorcery
> Mill three cards. Then starting with the next opponent in turn order, each opponent chooses a creature card in your graveyard that hasn't been chosen. Return each card chosen this way to the battlefield under your control.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P035a** — for `graveyard` the engine would bring:
**Gorging Vulture** {2}{B} — Creature — Bird 2/2
> Flying
> When this creature enters, mill four cards. You gain 1 life for each creature card milled this way. (To mill four cards, put the top four cards of your library into your graveyard.)

**P035b** — for `graveyard` the engine would bring:
**Shambling Shell** {1}{B}{G} — Creature — Plant Zombie 3/1
> Sacrifice this creature: Put a +1/+1 counter on target creature.
> Dredge 3 (If you would draw a card, you may mill three cards instead. If you do, return this card from your graveyard to your hand.)

**P035c** — for `discard` the engine would bring:
**Captive Audience** {5}{B}{R} — Enchantment
> This enchantment enters under the control of an opponent of your choice.
> At the beginning of your upkeep, choose one that hasn't been chosen —
> • Your life total becomes 4.
> • Discard your hand.
> • Each opponent creates five 2/2 black Zombie creature tokens.

**P035d** — for `discard` the engine would bring:
**Starting Column** {3} — Artifact
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {T}: Add one mana of any color.
> Max speed — {T}, Sacrifice this artifact: Draw two cards, then discard a card.

**P035e** — for `mill` the engine would bring:
**Tayam, Luminous Enigma** {1}{W}{B}{G} — Legendary Creature — Nightmare Beast 3/3
> Each other creature you control enters with an additional vigilance counter on it.
> {3}, Remove three counters from among creatures you control: Mill three cards, then return a permanent card with mana value 3 or less from your graveyard to the battlefield.

**P035f** — for `mill` the engine would bring:
**Flotsam // Jetsam** {1}{G/U} // {4}{U/B}{U/B} — Instant // Sorcery
> Mill three cards. Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.") // Each opponent mills three cards, then you may cast a spell from each opponent's graveyard without paying its mana cost. If a spell cast this way would be put into a graveyard, exile it instead.

---

### C036
**Liberated Livestock** {5}{W} — Creature — Cat Bird Ox 4/6
> When this creature dies, create a 1/1 white Cat creature token with lifelink, a 1/1 white Bird creature token with flying, and a 2/4 white Ox creature token. For each of those tokens, you may put an Aura card from your hand and/or graveyard onto the battlefield attached to it.

The engine says it looks for: `sac-outlet`, `auras`

**P036a** — for `auras` the engine would bring:
**Conviction** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+3.
> {W}: Return this Aura to its owner's hand.

**P036b** — for `auras` the engine would bring:
**Ossification** {1}{W} — Enchantment — Aura
> Enchant basic land you control
> When this Aura enters, exile target creature or planeswalker an opponent controls until this Aura leaves the battlefield.

**P036c** — for `sac-outlet` the engine would bring:
**Culling Dais** {2} — Artifact
> {T}, Sacrifice a creature: Put a charge counter on this artifact.
> {1}, Sacrifice this artifact: Draw a card for each charge counter on this artifact.

**P036d** — for `sac-outlet` the engine would bring:
**Etchings of the Chosen** {1}{W}{B} — Enchantment
> As this enchantment enters, choose a creature type.
> Creatures you control of the chosen type get +1/+1.
> {1}, Sacrifice a creature of the chosen type: Target creature you control gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

---

### C037
**Desdemona, Freedom's Edge** {2}{R}{W} — Legendary Creature — Human Rogue 3/4
> Vigilance
> Whenever Desdemona attacks, target creature card in your graveyard that's an artifact or that has mana value 3 or less gains escape until end of turn. The escape cost is equal to its mana cost plus exile two other cards from your graveyard. (You may cast it from your graveyard for its escape cost this turn.)

The engine says it looks for: `artifacts`, `graveyard`, `mill`, `discard`

**P037a** — for `graveyard` the engine would bring:
**Hangar Scrounger** {2}{R} — Creature — Dwarf Pilot 2/1
> Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
> Whenever this creature becomes tapped, you may discard a card. If you do, draw a card.

**P037b** — for `graveyard` the engine would bring:
**Gristle Glutton** {1}{R} — Creature — Goblin Scout 1/3
> {T}, Blight 1: Discard a card. If you do, draw a card. (To blight 1, put a -1/-1 counter on a creature you control.)

**P037c** — for `mill` the engine would bring:
**Lorehold Excavation** {R}{W} — Enchantment
> At the beginning of your end step, mill a card. If a land card was milled this way, you gain 1 life. Otherwise, this enchantment deals 1 damage to each opponent. (To mill a card, put the top card of your library into your graveyard.)
> {5}, Exile a creature card from your graveyard: Create a tapped 3/2 red and white Spirit creature token.

**P037d** — for `mill` the engine would bring:
**Glimpse the Impossible** {2}{R} — Sorcery
> Exile the top three cards of your library. You may play those cards this turn. At the beginning of the next end step, if any of those cards remain exiled, put them into your graveyard, then create a 0/1 colorless Eldrazi Spawn creature token for each card put into your graveyard this way. Those tokens have "Sacrifice this token: Add {C}."

**P037e** — for `discard` the engine would bring:
**Tireless Tribe** {W} — Creature — Human Nomad 1/1
> Discard a card: This creature gets +0/+4 until end of turn.

**P037f** — for `discard` the engine would bring:
**Oread of Mountain's Blaze** {1}{R} — Enchantment Creature — Nymph 1/3
> {2}{R}, Discard a card: Draw a card.

---

### C038
**Sage of the Unknowable** {1}{U} — Creature — Human Wizard 0/4
> {T}: Add {C}. Spend this mana only to cast a colorless spell or to activate an ability.

The engine says it looks for: `colorless`, `mana-sink`

**P038a** — for `colorless` the engine would bring:
**Dino DNA** {1} — Artifact
> Imprint — {1}, {T}: Exile target creature card from a graveyard. Activate only as a sorcery.
> {6}: Create a token that's a copy of target creature card exiled with this artifact, except it's a 6/6 green Dinosaur creature with trample. Activate only as a sorcery.

**P038b** — for `colorless` the engine would bring:
**Darksteel Juggernaut** {5} — Artifact Creature — Juggernaut */*
> Indestructible
> Darksteel Juggernaut's power and toughness are each equal to the number of artifacts you control.
> This creature attacks each combat if able.

**P038c** — for `mana-sink` the engine would bring:
**Entrancing Lyre** {3} — Artifact
> You may choose not to untap this artifact during your untap step.
> {X}, {T}: Tap target creature with power X or less. It doesn't untap during its controller's untap step for as long as this artifact remains tapped.

**P038d** — for `mana-sink` the engine would bring:
**Oscorp Research Team** {3}{U} — Creature — Human Scientist 1/5
> {6}{U}: Draw two cards.

---

### C039
**Dragonrage** {2}{R} — Instant
> Add {R} for each attacking creature you control. Until end of turn, attacking creatures you control gain "{R}: This creature gets +1/+0 until end of turn."

The engine says it looks for: `mana-sink`

**P039a** — for `mana-sink` the engine would bring:
**Leafkin Avenger** {2}{R}{G} — Creature — Elemental Druid 4/3
> {T}: Add {G} for each creature with power 4 or greater you control.
> {7}{R}: This creature deals damage equal to its power to target player or planeswalker.

**P039b** — for `mana-sink` the engine would bring:
**Viv Vision, Teen Synthezoid** {3} — Legendary Artifact Creature — Robot Hero 2/2
> Flying
> Cybernetic Senses — Whenever Viv Vision attacks, draw a card if her power is 4 or greater.
> Power-up — {7}: Put two +1/+1 counters on Viv Vision. (Activate each power-up ability only once. Reduce the cost by her mana cost if she entered this turn.)

---

### C040
**Gavony Dawnguard** {1}{W}{W} — Creature — Human Soldier 3/3
> Ward {1}
> If it's neither day nor night, it becomes day as this creature enters.
> Whenever day becomes night or night becomes day, look at the top four cards of your library. You may reveal a creature card with mana value 3 or less from among them and put it into your hand. Put the rest on the bottom of your library in any order.

The engine says it looks for: `day-night`, `has:creature+daybound`

**P040a** — for `day-night` the engine would bring:
**Sunrise Cavalier** {1}{R}{W} — Creature — Human Knight 3/3
> Trample, haste
> If it's neither day nor night, it becomes day as this creature enters.
> Whenever day becomes night or night becomes day, put a +1/+1 counter on target creature you control.

**P040b** — for `day-night` the engine would bring:
**Celestus Sanctifier** {2}{W} — Creature — Human Cleric 3/2
> If it's neither day nor night, it becomes day as this creature enters.
> Whenever day becomes night or night becomes day, look at the top two cards of your library. Put one of them into your graveyard.

**P040c** — for `has:creature+daybound` the engine would bring:
**Tavern Ruffian // Tavern Smasher** {3}{R} — Creature — Human Warrior Werewolf // Creature — Werewolf 2/5
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P040d** — for `has:creature+daybound` the engine would bring:
**Village Watch // Village Reavers** {4}{R} — Creature — Human Werewolf // Creature — Werewolf 4/3
> Haste
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Wolves and Werewolves you control have haste.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

---

### C041
**Battlewise Hoplite** {W}{U} — Creature — Human Soldier 2/2
> Heroic — Whenever you cast a spell that targets this creature, put a +1/+1 counter on this creature, then scry 1. (To scry 1, look at the top card of your library, then you may put that card on the bottom.)

The engine says it looks for: `heroic`

**P041a** — for `heroic` the engine would bring:
**Sky Tether** {W} — Enchantment — Aura
> Enchant creature
> Enchanted creature has defender and loses flying.

**P041b** — for `heroic` the engine would bring:
**Bonds of Faith** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 as long as it's a Human. Otherwise, it can't attack or block.

---

### C042
**Reclamation Specialist** {2}{B} — Artifact Creature — Borg 2/2
> {1}, Sacrifice an artifact creature: Draw a card.

The engine says it looks for: `artifacts`, `has:artifact+creature`, `death-trigger`, `has:card+treasure|food|clues`

**P042a** — for `has:artifact+creature` the engine would bring:
**Venomcrawler** {3}{B} — Artifact Creature — Demon 2/2
> Lifelink
> Devourer of Souls — Whenever another creature dies, put a +1/+1 counter on this creature.

**P042b** — for `has:artifact+creature` the engine would bring:
**Forgotten Sentinel** {4} — Artifact Creature — Golem 4/3
> This creature enters tapped.

**P042c** — for `death-trigger` the engine would bring:
**Pretending Poxbearers** {1}{W/B} — Creature — Human Citizen Ally 2/1
> When this creature dies, create a 1/1 white Ally creature token.

**P042d** — for `death-trigger` the engine would bring:
**Drainpipe Vermin** {B} — Creature — Rat 1/1
> When this creature dies, you may pay {B}. If you do, target player discards a card.

**P042e** — for `has:card+treasure|food|clues` the engine would bring:
**Prying Blade** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature deals combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P042f** — for `has:card+treasure|food|clues` the engine would bring:
**Grim Hireling** {3}{B} — Creature — Tiefling Rogue 3/2
> Whenever one or more creatures you control deal combat damage to a player, create two Treasure tokens.
> {B}, Sacrifice X Treasures: Target creature gets -X/-X until end of turn. Activate only as a sorcery.

---

### C043
**Byrke, Long Ear of the Law** {4}{G}{W} — Legendary Creature — Rabbit Soldier 4/4
> Vigilance
> When Byrke enters, put a +1/+1 counter on each of up to two target creatures.
> Whenever a creature you control with a +1/+1 counter on it attacks, double the number of +1/+1 counters on it.

The engine says it looks for: `counters`

**P043a** — for `counters` the engine would bring:
**Enduring Sliver** {1}{W} — Creature — Sliver 2/2
> Outlast {2} ({2}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
> Other Sliver creatures you control have outlast {2}.

**P043b** — for `counters` the engine would bring:
**Unflinching Hortimancer** {1}{W} — Creature — Human Cleric 2/1
> Ward {1} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
> Whenever you gain life, put a +1/+1 counter on this creature.

---

### C044
**Banon, the Returners' Leader** {R}{W} — Legendary Creature — Human Cleric Rebel 1/3
> Pray — Once during each of your turns, you may cast a creature spell from among cards in your graveyard that were put there from anywhere other than the battlefield this turn.
> Whenever you attack, you may pay {1} and discard a card. If you do, draw a card.

The engine says it looks for: `graveyard`, `graveyard-ability`

**P044a** — for `graveyard` the engine would bring:
**Thunderhead Gunner** {4}{R} — Creature — Shark Pirate 4/5
> Reach
> Discard a card: Draw a card. Activate only as a sorcery and only once each turn.

**P044b** — for `graveyard` the engine would bring:
**Artist's Talent** {1}{R} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> Whenever you cast a noncreature spell, you may discard a card. If you do, draw a card.
> {2}{R}: Level 2
> Noncreature spells you cast cost {1} less to cast.
> {2}{R}: Level 3
> If a source you control would deal noncombat damage to an opponent or a permanent an opponent controls, it deals that much damage plus 2 instead.

**P044c** — for `graveyard-ability` the engine would bring:
**Jaya's Phoenix** {4}{R} — Creature — Phoenix 3/3
> Flying, haste
> Whenever this creature deals combat damage to a player or planeswalker, copy the next loyalty ability you activate this turn when you activate it. You may choose new targets for the copy.
> Whenever you cast a planeswalker spell, you may return this card from your graveyard to the battlefield.

**P044d** — for `graveyard-ability` the engine would bring:
**Underworld Rage-Hound** {1}{R} — Creature — Elemental Dog 3/1
> This creature attacks each combat if able.
> Escape—{3}{R}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
> This creature escapes with a +1/+1 counter on it.

---

### C045
**Tom Paris, Risk-Taker** {4}{U}{R} — Legendary Creature — Human Pilot 4/4
> Seek out — Whenever you draw your second card each turn, creatures you control gain flying, double strike, vigilance, and haste until end of turn.

The engine says it looks for: `saboteur`, `extra-draw`

**P045a** — for `extra-draw` the engine would bring:
**Keep Watch** {2}{U} — Instant
> Draw a card for each attacking creature.

**P045b** — for `extra-draw` the engine would bring:
**Rook Turret** {3}{U} — Artifact Creature — Construct 3/3
> Flying
> Whenever another artifact you control enters, you may draw a card. If you do, discard a card.

**P045c** — for `saboteur` the engine would bring:
**Iymrith, Desert Doom** {3}{U}{U} — Legendary Creature — Dragon 5/5
> Flying
> Iymrith has ward {4} as long as it's untapped.
> Whenever Iymrith deals combat damage to a player, draw a card. Then if you have fewer than three cards in hand, draw cards equal to the difference.

**P045d** — for `saboteur` the engine would bring:
**Dream Pillager** {5}{R}{R} — Creature — Dragon 4/4
> Flying
> Whenever this creature deals combat damage to a player, exile that many cards from the top of your library. Until end of turn, you may cast spells from among those exiled cards.

---

### C046
**Alisaie Leveilleur** {2}{W} — Legendary Creature — Elf Wizard 3/2
> Partner with Alphinaud Leveilleur (When this creature enters, target player may put Alphinaud Leveilleur into their hand from their library, then shuffle.)
> First strike
> Dualcast — The second spell you cast each turn costs {2} less to cast.

The engine says it looks for: `card:Alphinaud_Leveilleur`, `second-spell`

**P046a** — for `second-spell` the engine would bring:
**Hamato Ninpō** {1}{W} — Instant
> Hamato Ninpō deals 4 damage to target attacking or blocking creature.

**P046b** — for `second-spell` the engine would bring:
**Airbender's Reversal** {1}{W} — Instant — Lesson
> Choose one —
> • Destroy target attacking creature.
> • Airbend target creature you control. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)

**P046c** — for `card:Alphinaud_Leveilleur` the engine would bring:
**Alphinaud Leveilleur** {3}{U} — Legendary Creature — Elf Wizard 2/4
> Partner with Alisaie Leveilleur (When this creature enters, target player may put Alisaie Leveilleur into their hand from their library, then shuffle.)
> Vigilance
> Eukrasia — Whenever you cast your second spell each turn, draw a card.

---

### C047
**Nissa, Resurgent Animist** {2}{G} — Legendary Creature — Elf Scout 3/3
> Landfall — Whenever a land you control enters, add one mana of any color. Then if this is the second time this ability has resolved this turn, reveal cards from the top of your library until you reveal an Elf or Elemental card. Put that card into your hand and the rest on the bottom of your library in a random order.

The engine says it looks for: `landfall`, `tribe-elf|elemental`

**P047a** — for `landfall` the engine would bring:
**Arboreal Grazer** {G} — Creature — Sloth Beast 0/3
> Reach
> When this creature enters, you may put a land card from your hand onto the battlefield tapped.

**P047b** — for `landfall` the engine would bring:
**Threats Around Every Corner** {3}{G} — Enchantment
> When this enchantment enters, manifest dread.
> Whenever a face-down permanent you control enters, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

**P047c** — for `tribe-elf|elemental` the engine would bring:
**Frontier Guide** {1}{G} — Creature — Elf Scout 1/1
> {3}{G}, {T}: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

**P047d** — for `tribe-elf|elemental` the engine would bring:
**Tajuru Blightblade** {G} — Creature — Elf Rogue 1/1
> Deathtouch

---

### C048
**Kardur's Vicious Return** {2}{B}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — You may sacrifice a creature. When you do, this Saga deals 3 damage to any target.
> II — Each player discards a card.
> III — Return target creature card from your graveyard to the battlefield. Put a +1/+1 counter on it. It gains haste until your next turn.

The engine says it looks for: `graveyard`, `tokens`, `graveyard-ability`, `mill`

**P048a** — for `graveyard` the engine would bring:
**Koma's Faithful** {2}{B} — Creature — Elf Cleric 3/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> When this creature dies, each player mills three cards. (They each put the top three cards of their library into their graveyard.)

**P048b** — for `graveyard` the engine would bring:
**Burning-Fist Minotaur** {1}{R} — Creature — Minotaur Wizard 2/1
> First strike
> {1}{R}, Discard a card: This creature gets +2/+0 until end of turn.

**P048c** — for `tokens` the engine would bring:
**Krenko's Command** {1}{R} — Sorcery
> Create two 1/1 red Goblin creature tokens.

**P048d** — for `tokens` the engine would bring:
**Aether Poisoner** {1}{B} — Creature — Human Artificer 1/1
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, create a 1/1 colorless Servo artifact creature token.

**P048e** — for `mill` the engine would bring:
**Liliana, Untouched by Death** {2}{B}{B} — Legendary Planeswalker — Liliana
> +1: Mill three cards. If at least one Zombie card is milled this way, each opponent loses 2 life and you gain 2 life.
> −2: Target creature gets -X/-X until end of turn, where X is the number of Zombies you control.
> −3: You may cast Zombie spells from your graveyard this turn.

**P048f** — for `mill` the engine would bring:
**Gurmag Nightwatch** {2/B}{2/G}{2/U} — Creature — Human Ranger 3/3
> When this creature enters, look at the top three cards of your library. You may put one of those cards back on top of your library. Put the rest into your graveyard.

---

### C049
**Swooping Pteranodon** {3}{R}{W} — Creature — Dinosaur 3/3
> Flying, haste
> Whenever this creature or another Dinosaur you control with flying enters, gain control of target creature an opponent controls until end of turn. Untap that creature. It gains flying and haste until end of turn. At the beginning of the next end step, target land deals 3 damage to that creature.

The engine says it looks for: `sac-outlet`, `saboteur`, `tribe-dinosaur`

**P049a** — for `saboteur` the engine would bring:
**Tempest Hawk** {2}{W} — Creature — Bird 2/2
> Flying
> Whenever this creature deals combat damage to a player, you may search your library for a card named Tempest Hawk, reveal it, put it into your hand, then shuffle.
> A deck can have any number of cards named Tempest Hawk.

**P049b** — for `saboteur` the engine would bring:
**Crimson Caravaneer** {2}{R} — Creature — Human Scout 1/2
> Double strike, trample
> Whenever this creature deals combat damage to a player, create a Junk token. (It's an artifact with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")

**P049c** — for `tribe-dinosaur` the engine would bring:
**Panicked Altisaur** {4}{R} — Creature — Dinosaur 4/5
> Reach
> {T}: This creature deals 2 damage to each opponent.

**P049d** — for `tribe-dinosaur` the engine would bring:
**Prideful Feastling** {2}{W/B} — Creature — Shapeshifter 2/3
> Changeling (This card is every creature type.)
> Lifelink

**P049e** — for `sac-outlet` the engine would bring:
**Butcher of the Horde** {1}{R}{W}{B} — Creature — Demon 5/4
> Flying
> Sacrifice another creature: This creature gains your choice of vigilance, lifelink, or haste until end of turn.

**P049f** — for `sac-outlet` the engine would bring:
**Scarecrone** {3} — Artifact Creature — Scarecrow 1/2
> {1}, Sacrifice a Scarecrow: Draw a card.
> {4}, {T}: Return target artifact creature card from your graveyard to the battlefield.

---

### C050
**Merchant of Truth** {2}{W}{W} — Creature — Angel Detective 2/5
> Flying
> Whenever a nontoken creature you control dies, investigate.
> Clues you control have exalted. (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn for each instance of exalted among permanents you control.)

The engine says it looks for: `sac-outlet`

**P050a** — for `sac-outlet` the engine would bring:
**Extricator of Sin // Extricator of Flesh** {2}{W} — Creature — Human Cleric // Creature — Eldrazi Horror 0/3
> When this creature enters, you may sacrifice another permanent. If you do, create a 3/2 colorless Eldrazi Horror creature token.
> Delirium — At the beginning of your upkeep, if there are four or more card types among cards in your graveyard, transform this creature. // Eldrazi you control have vigilance.
> {2}, {T}, Sacrifice a non-Eldrazi creature: Create a 3/2 colorless Eldrazi Horror creature token.

**P050b** — for `sac-outlet` the engine would bring:
**Elesh Norn // The Argent Etchings** {2}{W}{W} — Legendary Creature — Phyrexian Praetor // Enchantment — Saga 3/5
> Vigilance
> Whenever a source an opponent controls deals damage to you or a permanent you control, that source's controller loses 2 life unless they pay {1}.
> {2}{W}, Sacrifice three other creatures: Exile Elesh Norn, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery. // (As this Saga enters and after your draw step, add a lore counter.)
> I — Incubate 2 five times, then transform all Incubator tokens you control.
> II — Creatures you control get +1/+1 and gain double strike until end of turn.
> III — Destroy all other permanents except for artifacts, lands, and Phyrexians. Exile this Saga, then return it to the battlefield (front face up).

---

### C051
**Back for More** {4}{B}{G} — Instant
> Return target creature card from your graveyard to the battlefield. When you do, it fights up to one target creature you don't control. (Each deals damage equal to its power to the other.)

The engine says it looks for: `graveyard`, `mill`, `discard`

**P051a** — for `graveyard` the engine would bring:
**Purple Pentapus** {B} — Creature — Octopus Starfish 1/1
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {2}{B}, Tap an untapped creature you control: Return this card from your graveyard to the battlefield tapped.

**P051b** — for `graveyard` the engine would bring:
**Avatar of Burgeoning Echoes** {G}{U} — Creature — Avatar 2/3
> Landfall — Whenever a land you control enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
> Planeswalkers you control have "[−10]: Put a +1/+1 counter on target creature for each land you control."

**P051c** — for `discard` the engine would bring:
**Skirk Ridge Exhumer** {1}{B} — Creature — Zombie Spellshaper 1/1
> {B}, {T}, Discard a card: Create a 1/1 black Zombie Goblin creature token named Festering Goblin. It has "When this token dies, target creature gets -1/-1 until end of turn."

**P051d** — for `discard` the engine would bring:
**Daily Bugle Newspaper** {2} — Artifact
> {2}, {T}: Draw a card, then discard a card. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P051e** — for `mill` the engine would bring:
**Gorging Vulture** {2}{B} — Creature — Bird 2/2
> Flying
> When this creature enters, mill four cards. You gain 1 life for each creature card milled this way. (To mill four cards, put the top four cards of your library into your graveyard.)

**P051f** — for `mill` the engine would bring:
**Carrion Grub** {3}{B} — Creature — Insect 0/5
> This creature gets +X/+0, where X is the greatest power among creature cards in your graveyard.
> When this creature enters, mill four cards. (Put the top four cards of your library into your graveyard.)

---

### C052
**Contagion Clasp** {2} — Artifact
> When this artifact enters, put a -1/-1 counter on target creature.
> {4}, {T}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `minus-counters`, `counters`

**P052a** — for `minus-counters` the engine would bring:
**Instill Infection** {3}{B} — Instant
> Put a -1/-1 counter on target creature.
> Draw a card.

**P052b** — for `minus-counters` the engine would bring:
**Gnarlbark Elm** {2}{B} — Creature — Treefolk Warlock 3/4
> This creature enters with two -1/-1 counters on it.
> {2}{B}, Remove two counters from this creature: Target creature gets -2/-2 until end of turn. Activate only as a sorcery.

**P052c** — for `counters` the engine would bring:
**Show of Confidence** {1}{W} — Instant
> When you cast this spell, copy it for each other instant and sorcery spell you've cast this turn. You may choose new targets for the copies.
> Put a +1/+1 counter on target creature. It gains vigilance until end of turn.

**P052d** — for `counters` the engine would bring:
**Wall of Resurgence** {2}{W} — Creature — Wall 0/6
> Defender
> When this creature enters, you may put three +1/+1 counters on target land you control. If you do, that land becomes a 0/0 Elemental creature with haste that's still a land.

---

### C053
**Frodo Baggins** {G}{W} — Legendary Creature — Halfling Scout 1/3
> Whenever Frodo Baggins or another legendary creature you control enters, the Ring tempts you.
> As long as Frodo Baggins is your Ring-bearer, it must be blocked if able.

The engine says it looks for: `ring`

**P053a** — for `ring` the engine would bring:
**Frodo, Adventurous Hobbit** {W}{B} — Legendary Creature — Halfling Scout 1/3
> Partner with Sam, Loyal Attendant
> Vigilance
> Whenever Frodo attacks, if you gained 3 or more life this turn, the Ring tempts you. Then if Frodo is your Ring-bearer and the Ring has tempted you two or more times this game, draw a card.

**P053b** — for `ring` the engine would bring:
**Faramir, Field Commander** {3}{W} — Legendary Creature — Human Soldier 3/3
> At the beginning of your end step, if a creature died under your control this turn, draw a card.
> Whenever the Ring tempts you, if you chose a creature other than Faramir as your Ring-bearer, create a 1/1 white Human Soldier creature token.

---

### C054
**Squall, SeeD Mercenary** {2}{W}{B} — Legendary Creature — Human Knight Mercenary 3/4
> Rough Divide — Whenever a creature you control attacks alone, it gains double strike until end of turn.
> Whenever Squall deals combat damage to a player, return target permanent card with mana value 3 or less from your graveyard to the battlefield.

The engine says it looks for: `graveyard`, `evasion-granting`, `mill`, `discard`, `attacks-alone`

**P054a** — for `attacks-alone` the engine would bring:
**Black Widow, Double Agent** {1}{W}{B} — Legendary Creature — Human Hero Villain 3/2
> Deathtouch
> Whenever a creature you control attacks alone, it gains first strike and menace until end of turn. (It can't be blocked except by two or more creatures.)

**P054b** — for `attacks-alone` the engine would bring:
**Waveskimmer Aven** {2}{G}{W}{U} — Creature — Bird Soldier 2/4
> Flying
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)

**P054c** — for `mill` the engine would bring:
**Grisly Salvage** {B}{G} — Instant
> Reveal the top five cards of your library. You may put a creature or land card from among them into your hand. Put the rest into your graveyard.

**P054d** — for `mill` the engine would bring:
**Liliana the Repentant** {1}{B} — Legendary Creature — Human Warlock 2/2
> Whenever another creature or planeswalker you control enters, mill two cards.
> Exhaust — {5}{B}: Return target creature or planeswalker card from your graveyard to the battlefield. Put a +1/+1 counter on Liliana. Activate only as a sorcery. (Activate each exhaust ability only once.)

**P054e** — for `evasion-granting` the engine would bring:
**Storm, Windrider** {1}{G}{W}{W} — Legendary Creature — Mutant Hero 4/4
> Flying
> Creatures with flying can't attack you or block creatures you control.
> Whenever you cast a spell that targets one or more creatures, those creatures gain flying until end of turn.

**P054f** — for `evasion-granting` the engine would bring:
**Killer's Mask** {2}{B} — Artifact — Equipment
> When this Equipment enters, manifest dread, then attach this Equipment to that creature. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)
> Equipped creature has menace.
> Equip {2}

---

### C055
**Search Elemental** {U} — Creature — Elemental 1/1
> Whenever you search your library, scry 1.
> Scryfall — Whenever you scry, put a +1/+1 counter on Search Elemental. It can't be blocked this turn.

The engine says it looks for: `scry`

**P055a** — for `scry` the engine would bring:
**Mazemind Tome** {2} — Artifact — Book
> {T}, Put a page counter on this artifact: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> {2}, {T}, Put a page counter on this artifact: Draw a card.
> When there are four or more page counters on this artifact, exile it. If you do, you gain 4 life.

**P055b** — for `scry` the engine would bring:
**Giant's Boulder** {1} — Artifact
> When this artifact enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
> {1}, {T}: Add one mana of any color.
> {7}, {T}, Sacrifice this artifact: Destroy target permanent.

---

### C056
**Ogre Slumlord** {3}{B}{B} — Creature — Ogre Rogue 3/3
> Whenever another nontoken creature dies, you may create a 1/1 black Rat creature token.
> Rats you control have deathtouch.

The engine says it looks for: `tribe-rat`, `sac-outlet`

**P056a** — for `sac-outlet` the engine would bring:
**Silence the Echo** {1}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or planeswalker or pay {3}.
> Destroy target creature or planeswalker.

**P056b** — for `sac-outlet` the engine would bring:
**Corpse Traders** {3}{B} — Creature — Human Rogue 3/3
> {2}{B}, Sacrifice a creature: Target opponent reveals their hand. You choose a card from it. That player discards that card. Activate only as a sorcery.

**P056c** — for `tribe-rat` the engine would bring:
**Rat Colony** {1}{B} — Creature — Rat 2/1
> This creature gets +1/+0 for each other Rat you control.
> A deck can have any number of cards named Rat Colony.

**P056d** — for `tribe-rat` the engine would bring:
**Ichor Rats** {1}{B}{B} — Creature — Phyrexian Rat 2/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature enters, each player gets a poison counter.

---

### C057
**Teysa, Orzhov Scion** {1}{W}{B} — Legendary Creature — Human Advisor 2/3
> Sacrifice three white creatures: Exile target creature.
> Whenever another black creature you control dies, create a 1/1 white Spirit creature token with flying.

The engine says it looks for: `tokens`, `death-trigger`, `has:creature+black`

**P057a** — for `tokens` the engine would bring:
**Warchanter Skald** {2}{W} — Creature — Dwarf Cleric 2/3
> Whenever this creature becomes tapped, if it's enchanted or equipped, create a 2/1 red Dwarf Berserker creature token.

**P057b** — for `tokens` the engine would bring:
**Grim Reaper's Scythe** {2}{B} — Legendary Artifact
> Whenever one or more creature cards leave your graveyard, create a 2/2 black Zombie creature token.
> {3}{B}, {T}, Sacrifice two creatures: Return target creature card from your graveyard to the battlefield with a finality counter on it. Activate only as a sorcery. (If a creature with a finality counter on it would die, exile it instead.)

**P057c** — for `has:creature+black` the engine would bring:
**Marvo, Deep Operative** {3}{U}{B} — Legendary Creature — Octopus Rogue 1/8
> Whenever Marvo attacks, clash with defending player. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)
> Whenever you win a clash, draw a card. Then you may cast a spell from your hand with mana value 8 or less without paying its mana cost.

**P057d** — for `has:creature+black` the engine would bring:
**Starscape Cleric** {1}{B} — Creature — Bat Cleric 2/1
> Offspring {2}{B} (You may pay an additional {2}{B} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
> Flying
> This creature can't block.
> Whenever you gain life, each opponent loses 1 life.

**P057e** — for `death-trigger` the engine would bring:
**Crawling Chorus** {W} — Creature — Phyrexian Horror 1/1
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature dies, create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block."

**P057f** — for `death-trigger` the engine would bring:
**Festering Goblin** {B} — Creature — Zombie Goblin 1/1
> When this creature dies, target creature gets -1/-1 until end of turn.

---

### C058
**Stonybrook Angler** {1}{U} — Creature — Merfolk Wizard 1/2
> {1}{U}, {T}: You may tap or untap target creature.

The engine says it looks for: `tap-ability`

**P058a** — for `tap-ability` the engine would bring:
**Echo, Perceptive Prodigy** {2}{U} — Legendary Creature — Human Hero 1/4
> Vigilance
> {1}, {T}: Copy target activated or triggered ability you control from a creature source. You may choose new targets for the copy. (Mana abilities can't be targeted.)

**P058b** — for `tap-ability` the engine would bring:
**Kelpie Guide** {2}{U} — Creature — Beast 2/2
> {T}: Untap another target permanent you control.
> {T}: Tap target permanent. Activate only if you control eight or more lands.

---

### C059
**Hellish Sideswipe** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Destroy target creature or Vehicle. If the sacrificed permanent was a Vehicle, draw a card.

The engine says it looks for: `death-trigger`, `tokens`, `vehicles`, `has:card+treasure|food|clues`

**P059a** — for `vehicles` the engine would bring:
**Dune Drifter** {X}{W}{B} — Artifact — Vehicle 3/3
> When this Vehicle enters, return target artifact or creature card with mana value X or less from your graveyard to the battlefield.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P059b** — for `vehicles` the engine would bring:
**Sleek Schooner** {3} — Artifact — Vehicle 4/3
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P059c** — for `has:card+treasure|food|clues` the engine would bring:
**Foreboding Fruit** {2}{B} — Sorcery
> Target player draws two cards and loses 2 life.
> Adamant — If at least three black mana was spent to cast this spell, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P059d** — for `has:card+treasure|food|clues` the engine would bring:
**Bake into a Pie** {2}{B}{B} — Instant
> Destroy target creature. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P059e** — for `tokens` the engine would bring:
**Dramatic Finale** {W/B}{W/B}{W/B}{W/B} — Enchantment
> Creature tokens you control get +1/+1.
> Whenever one or more nontoken creatures you control die, create a 2/1 white and black Inkling creature token with flying. This ability triggers only once each turn.

**P059f** — for `tokens` the engine would bring:
**Dark Knight's Greatsword** {2}{B} — Artifact — Equipment
> Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
> Equipped creature gets +3/+0 and is a Knight in addition to its other types.
> Chaosbringer — Equip—Pay 3 life. Activate only once each turn.

---

### C060
**Honored Dreyleader** {2}{G} — Creature — Squirrel Warrior 1/1
> Trample
> When this creature enters, put a +1/+1 counter on it for each other Squirrel and/or Food you control.
> Whenever another Squirrel or Food you control enters, put a +1/+1 counter on this creature.

The engine says it looks for: `tribe-squirrel`, `food`

**P060a** — for `tribe-squirrel` the engine would bring:
**Masked Vandal** {1}{G} — Creature — Shapeshifter 1/3
> Changeling (This card is every creature type.)
> When this creature enters, you may exile a creature card from your graveyard. If you do, exile target artifact or enchantment an opponent controls.

**P060b** — for `tribe-squirrel` the engine would bring:
**Deranged Hermit** {3}{G}{G} — Creature — Elf 1/1
> Echo {3}{G}{G} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
> When this creature enters, create four 1/1 green Squirrel creature tokens.
> Squirrel creatures get +1/+1.

**P060c** — for `food` the engine would bring:
**Generous Ent** {5}{G} — Creature — Treefolk 5/7
> Reach
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Forestcycling {1} ({1}, Discard this card: Search your library for a Forest card, reveal it, put it into your hand, then shuffle.)

**P060d** — for `food` the engine would bring:
**Provisions Merchant** {2}{G}{G} — Creature — Beast Peasant 3/3
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Whenever this creature attacks, you may sacrifice a Food. If you do, attacking creatures get +1/+1 and gain trample until end of turn.

---

### C061
**Urabrask's Anointer** {3}{R} — Artifact Creature — Phyrexian Wizard 4/2
> When this creature enters, it deals X damage to any target, where X is the number of permanents you control with oil counters on them.

The engine says it looks for: `oil`

**P061a** — for `oil` the engine would bring:
**Atraxa's Skitterfang** {3} — Artifact Creature — Phyrexian Insect 2/2
> This creature enters with three oil counters on it.
> At the beginning of combat on your turn, you may remove an oil counter from this creature. When you do, target creature you control gains your choice of flying, vigilance, deathtouch, or lifelink until end of turn.

**P061b** — for `oil` the engine would bring:
**Sawblade Scamp** {R} — Creature — Phyrexian Beast 1/1
> Haste
> Whenever you cast a noncreature spell, put an oil counter on this creature.
> {T}, Remove an oil counter from this creature: It deals 1 damage to each opponent.

---

### C062
**Horror of the Broken Lands** {4}{B} — Creature — Horror 4/4
> Whenever you cycle or discard another card, this creature gets +2/+1 until end of turn.
> Cycling {B} ({B}, Discard this card: Draw a card.)

The engine says it looks for: `discard`, `cycling`

**P062a** — for `cycling` the engine would bring:
**Malboro** {4}{B}{B} — Creature — Plant Horror 4/4
> Bad Breath — When this creature enters, each opponent discards a card, loses 2 life, and exiles the top three cards of their library.
> Swampcycling {2} ({2}, Discard this card: Search your library for a Swamp card, reveal it, put it into your hand, then shuffle.)

**P062b** — for `cycling` the engine would bring:
**Wander in Death** {2}{B} — Sorcery
> Return up to two target creature cards from your graveyard to your hand.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P062c** — for `discard` the engine would bring:
**Locke Cole** {1}{U}{B} — Legendary Creature — Human Rogue 2/3
> Deathtouch, lifelink
> Whenever Locke Cole deals combat damage to a player, draw a card, then discard a card.

**P062d** — for `discard` the engine would bring:
**Grafted Skullcap** {4} — Artifact
> At the beginning of your draw step, draw an additional card.
> At the beginning of your end step, discard your hand.

---

### C063
**Sage-Eye Avengers** {4}{U}{U} — Creature — Djinn Monk 4/5
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever this creature attacks, you may return target creature to its owner's hand if its power is less than this creature's power.

The engine says it looks for: `noncreature`

**P063a** — for `noncreature` the engine would bring:
**Refute** {1}{U}{U} — Instant
> Counter target spell. Draw a card, then discard a card.

**P063b** — for `noncreature` the engine would bring:
**Unagi's Spray** {U} — Instant
> Target creature gets -4/-0 until end of turn. If you control a Fish, Octopus, Otter, Seal, Serpent, or Whale, draw a card.

---

### C064
**Photon, Mighty Marvel** {3}{R} — Legendary Creature — Human Hero 2/4
> Flying
> Whenever Photon deals combat damage to a player, add that much mana of any one color. Until end of turn, you don't lose this mana as steps and phases end.

The engine says it looks for: `mana-sink`

**P064a** — for `mana-sink` the engine would bring:
**Tovolar, Dire Overlord // Tovolar, the Midnight Scourge** {1}{R}{G} — Legendary Creature — Human Werewolf // Legendary Creature — Werewolf 3/3
> Whenever a Wolf or Werewolf you control deals combat damage to a player, draw a card.
> At the beginning of your upkeep, if you control three or more Wolves and/or Werewolves, it becomes night. Then transform any number of Human Werewolves you control.
> Daybound // Whenever a Wolf or Werewolf you control deals combat damage to a player, draw a card.
> {X}{R}{G}: Target Wolf or Werewolf you control gets +X/+0 and gains trample until end of turn.
> Nightbound

**P064b** — for `mana-sink` the engine would bring:
**Angry Rabble** {1}{R} — Creature — Human Citizen 2/2
> Trample
> Whenever you cast a spell with mana value 4 or greater, this creature deals 1 damage to each opponent.
> {5}{R}: Put two +1/+1 counters on this creature. Activate only as a sorcery.

---

### C065
**Stormwing Entity** {3}{U}{U} — Creature — Elemental 3/3
> This spell costs {2}{U} less to cast if you've cast an instant or sorcery spell this turn.
> Flying
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> When this creature enters, scry 2.

The engine says it looks for: `spells`

**P065a** — for `spells` the engine would bring:
**Dominate** {X}{1}{U}{U} — Instant
> Gain control of target creature with mana value X or less.

**P065b** — for `spells` the engine would bring:
**Otherworldly Gaze** {U} — Instant
> Surveil 3. (Look at the top three cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> Flashback {1}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C066
**Tenacious Hunter** {2}{G}{G} — Creature — Crocodile 4/4
> As long as a creature has a -1/-1 counter on it, this creature has vigilance and deathtouch.

The engine says it looks for: `minus-counters`

**P066a** — for `minus-counters` the engine would bring:
**Defiant Greatmaw** {2}{G} — Creature — Hippo 4/5
> When this creature enters, put two -1/-1 counters on target creature you control.
> Whenever you put one or more -1/-1 counters on this creature, remove a -1/-1 counter from another target creature you control.

**P066b** — for `minus-counters` the engine would bring:
**Necropede** {2} — Artifact Creature — Phyrexian Insect 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, you may put a -1/-1 counter on target creature.

---

### C067
**Bandit's Talent** {1}{B} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> When this Class enters, each opponent discards two cards unless they discard a nonland card.
> {B}: Level 2
> At the beginning of each opponent's upkeep, if that player has one or fewer cards in hand, they lose 2 life.
> {3}{B}: Level 3
> At the beginning of your draw step, draw an additional card for each opponent who has one or fewer cards in hand.

The engine says it looks for: `opp-discard`

**P067a** — for `opp-discard` the engine would bring:
**Strands of Undeath** {3}{B} — Enchantment — Aura
> Enchant creature
> When this Aura enters, target player discards two cards.
> {B}: Regenerate enchanted creature.

**P067b** — for `opp-discard` the engine would bring:
**Soul Search** {W}{B} — Sorcery
> Target opponent reveals their hand. You choose a nonland card from it. Exile that card. If the card's mana value is 1 or less, create a 1/1 white and black Spirit creature token with flying.

---

### C068
**Fable of the Mirror-Breaker // Reflection of Kiki-Jiki** {2}{R} — Enchantment — Saga // Enchantment Creature — Goblin Shaman
> (As this Saga enters and after your draw step, add a lore counter.)
> I — Create a 2/2 red Goblin Shaman creature token with "Whenever this token attacks, create a Treasure token."
> II — You may discard up to two cards. If you do, draw that many cards.
> III — Exile this Saga, then return it to the battlefield transformed under your control. // {1}, {T}: Create a token that's a copy of another target nonlegendary creature you control, except it has haste. Sacrifice it at the beginning of the next end step.

The engine says it looks for: `etb`, `graveyard-ability`

**P068a** — for `graveyard-ability` the engine would bring:
**Goblin Surveyor** {2}{R} — Creature — Goblin Scout 3/2
> Trample
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — {3}, Exile this card from your graveyard: Draw a card.

**P068b** — for `graveyard-ability` the engine would bring:
**Squee, Goblin Nabob** {2}{R} — Legendary Creature — Goblin 1/1
> At the beginning of your upkeep, you may return this card from your graveyard to your hand.

**P068c** — for `etb` the engine would bring:
**Charming Scoundrel** {1}{R} — Creature — Human Rogue 1/1
> Haste
> When this creature enters, choose one —
> • Discard a card, then draw a card.
> • Create a Treasure token.
> • Create a Wicked Role token attached to target creature you control.

**P068d** — for `etb` the engine would bring:
**Vampire Socialite** {B}{R} — Creature — Vampire Noble 2/2
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, if an opponent lost life this turn, put a +1/+1 counter on each other Vampire you control.
> As long as an opponent lost life this turn, each other Vampire you control enters with an additional +1/+1 counter on it.

---

### C069
**Black Waltz No. 3** {2}{B}{R} — Legendary Creature — Wizard 2/2
> Flying, deathtouch
> Whenever you cast a noncreature spell, Black Waltz No. 3 deals 2 damage to each opponent.

The engine says it looks for: `noncreature`

**P069a** — for `noncreature` the engine would bring:
**Doom Blade** {1}{B} — Instant
> Destroy target nonblack creature.

**P069b** — for `noncreature` the engine would bring:
**Feebleness** {1}{B} — Enchantment — Aura
> Flash
> Enchant creature
> Enchanted creature gets -2/-1.

---

### C070
**Ojer Pakpatiq, Deepest Epoch // Temple of Cyclical Time** {2}{U}{U} — Legendary Creature — God // Land 4/3
> Flying
> Whenever you cast an instant spell from your hand, it gains rebound. (Exile it as it resolves. At the beginning of your next upkeep, you may cast it from exile without paying its mana cost.)
> When Ojer Pakpatiq dies, return it to the battlefield tapped and transformed under its owner's control with three time counters on it. // (Transforms from Ojer Pakpatiq, Deepest Epoch.)
> {T}: Add {U}. Remove a time counter from this land.
> {2}{U}, {T}: Transform this land. Activate only if it has no time counters on it and only as a sorcery.

The engine says it looks for: `has:instant`, `sac-outlet`

**P070a** — for `has:instant` the engine would bring:
**String of Disappearances** {U} — Instant
> Return target creature to its owner's hand. Then that creature's controller may pay {U}{U}. If the player does, they may copy this spell and may choose a new target for that copy.

**P070b** — for `has:instant` the engine would bring:
**Galestrike** {2}{U} — Instant
> Return target tapped creature to its owner's hand.
> Draw a card.

**P070c** — for `sac-outlet` the engine would bring:
**Relic Vial** {3} — Artifact
> {2}, {T}, Sacrifice a creature: Draw a card.
> As long as you control a Cleric, this artifact has "Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life."

**P070d** — for `sac-outlet` the engine would bring:
**Grafted Identity** {2}{U}{U} — Enchantment — Aura
> As an additional cost to cast this spell, sacrifice a creature.
> Enchant creature
> You control enchanted creature.
> Enchanted creature gets +1/+1.
