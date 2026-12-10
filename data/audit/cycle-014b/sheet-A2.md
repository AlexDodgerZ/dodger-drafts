# Pairing audit cycle-014b, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-014b/A2.txt.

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

The engine says it looks for: `death-trigger`, `tokens`, `has:card+treasure|food|clues`, `death-payoff`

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

**P011e** — for `death-payoff` the engine would bring:
**Vein Ripper** {3}{B}{B}{B} — Creature — Vampire Assassin 6/5
> Flying
> Ward—Sacrifice a creature.
> Whenever a creature dies, target opponent loses 2 life and you gain 2 life.

**P011f** — for `death-payoff` the engine would bring:
**Black Market** {3}{B}{B} — Enchantment
> Whenever a creature dies, put a charge counter on this enchantment.
> At the beginning of your first main phase, add {B} for each charge counter on this enchantment.

---

### C012
**Treachery** {3}{U}{U} — Enchantment — Aura
> Enchant creature
> When this Aura enters, untap up to five lands.
> You control enchanted creature.

The engine says it looks for: nothing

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
**Scorched Rusalka** {R} — Creature — Spirit 1/1
> {R}, Sacrifice a creature: This creature deals 1 damage to target player or planeswalker.

---

### C071
**Elven Chorus** {3}{G} — Enchantment
> You may look at the top card of your library any time.
> You may cast creature spells from the top of your library.
> Creatures you control have "{T}: Add one mana of any color."

The engine says it looks for: `top-manipulation`

**P071a** — for `top-manipulation` the engine would bring:
**Wary Farmer** {1}{G/W}{G/W} — Creature — Kithkin Citizen 3/3
> At the beginning of your end step, if another creature entered the battlefield under your control this turn, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P071b** — for `top-manipulation` the engine would bring:
**Piercing Exhale** {1}{G} — Instant
> As an additional cost to cast this spell, you may behold a Dragon. (You may choose a Dragon you control or reveal a Dragon card from your hand.)
> Target creature you control deals damage equal to its power to target creature or planeswalker. If a Dragon was beheld, surveil 2.

---

### C072
**Fireglass Mentor** {B}{R} — Creature — Lizard Warlock 2/1
> At the beginning of your second main phase, if an opponent lost life this turn, exile the top two cards of your library. Choose one of them. Until end of turn, you may play that card.

The engine says it looks for: `speed`, `drain`

**P072a** — for `speed` the engine would bring:
**Mutant Surveyor** {2}{B} — Creature — Mutant Scout 2/3
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {2}: This creature gets +1/+1 until end of turn.
> Max speed — {3}, Exile this card from your graveyard: Draw a card.

**P072b** — for `speed` the engine would bring:
**Walking Sarcophagus** {2} — Artifact Creature — Zombie Cat 2/1
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — This creature gets +1/+2.

**P072c** — for `drain` the engine would bring:
**Northern Air Temple** {B} — Legendary Enchantment — Shrine
> When Northern Air Temple enters, each opponent loses X life and you gain X life, where X is the number of Shrines you control.
> Whenever another Shrine you control enters, each opponent loses 1 life and you gain 1 life.

**P072d** — for `drain` the engine would bring:
**Maximum Carnage** {4}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Until your next turn, each creature attacks each combat if able and attacks a player other than you if able.
> II — Add {R}{R}{R}.
> III — This Saga deals 5 damage to each opponent.

---

### C073
**Season of Weaving** {4}{U}{U} — Sorcery
> Choose up to five {P} worth of modes. You may choose the same mode more than once.
> {P} — Draw a card.
> {P}{P} — Choose an artifact or creature you control. Create a token that's a copy of it.
> {P}{P}{P} — Return each nonland, nontoken permanent to its owner's hand.

The engine says it looks for: `etb`

**P073a** — for `etb` the engine would bring:
**Protocol Knight** {3}{U} — Creature — Human Knight 3/4
> When this creature enters, tap target creature an opponent controls. Put a stun counter on that creature if you control another Knight. (If a permanent with a stun counter would become untapped, remove one from it instead.)

**P073b** — for `etb` the engine would bring:
**Hoshi Sato, Exolinguist** {4}{U} — Legendary Creature — Human Scientist 3/3
> Federation — When Hoshi Sato enters, look at the top X cards of your library, where X is the number of creature types among non-Borg creatures you control. Put one of them into your hand and the rest on the bottom of your library in a random order.

---

### C074
**Harrier Strix** {U} — Creature — Bird 1/1
> Flying
> When this creature enters, tap target permanent.
> {2}{U}: Draw a card, then discard a card.

The engine says it looks for: `graveyard-ability`

**P074a** — for `graveyard-ability` the engine would bring:
**Arcane Infusion** {U}{R} — Instant
> Look at the top four cards of your library. You may reveal an instant or sorcery card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
> Flashback {3}{U}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P074b** — for `graveyard-ability` the engine would bring:
**Binding Geist // Spectral Binding** {2}{U} — Creature — Spirit // Enchantment — Aura 3/1
> Whenever this creature attacks, target creature an opponent controls gets -2/-0 until end of turn.
> Disturb {1}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Enchanted creature gets -2/-0.
> If Spectral Binding would be put into a graveyard from anywhere, exile it instead.

---

### C075
**Mondo Gecko** {1}{U}{U} — Legendary Creature — Lizard Mutant 2/3
> {1}, Discard a card: Until end of turn, Mondo Gecko becomes the color of your choice and gains hexproof from that color.
> Whenever Mondo Gecko deals combat damage to a player, draw a card for each color among permanents you control.

The engine says it looks for: `evasion-granting`, `graveyard-ability`

**P075a** — for `evasion-granting` the engine would bring:
**Silver Shroud Costume** {2} — Artifact — Equipment
> Flash
> When this Equipment enters, attach it to target creature you control. That creature gains shroud until end of turn. (It can't be the target of spells or abilities.)
> Equipped creature can't be blocked.
> Equip {3}

**P075b** — for `evasion-granting` the engine would bring:
**Nazgûl Battle-Mace** {5} — Artifact — Equipment
> Equipped creature has menace, deathtouch, annihilator 1, and "Whenever an opponent sacrifices a nontoken permanent, put that card onto the battlefield under your control unless that player pays 3 life." (Whenever a creature with annihilator 1 attacks, defending player sacrifices a permanent of their choice.)
> Equip {3}

**P075c** — for `graveyard-ability` the engine would bring:
**Gutter Skulker // Gutter Shortcut** {3}{U} — Creature — Spirit // Enchantment — Aura 3/3
> This creature can't be blocked as long as it's attacking alone.
> Disturb {3}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Enchanted creature can't be blocked as long as it's attacking alone.
> If Gutter Shortcut would be put into a graveyard from anywhere, exile it instead.

**P075d** — for `graveyard-ability` the engine would bring:
**Brackwater Elemental** {2}{U} — Creature — Elemental 4/4
> When this creature attacks or blocks, sacrifice it at the beginning of the next end step.
> Unearth {2}{U} ({2}{U}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

---

### C076
**Apprentice Necromancer** {1}{B} — Creature — Zombie Wizard 1/1
> {B}, {T}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield. That creature gains haste. At the beginning of the next end step, sacrifice it.

The engine says it looks for: `graveyard`, `discard`, `mill`, `etb`, `has:creature+mv>=5`

**P076a** — for `graveyard` the engine would bring:
**Primal Witchstalker** {1}{B}{G} — Creature — Wolf 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill four cards. When you do, return target land card from your graveyard to the battlefield tapped. (To mill four cards, put the top four cards of your library into your graveyard.)

**P076b** — for `graveyard` the engine would bring:
**Urborg Syphon-Mage** {2}{B} — Creature — Human Spellshaper 2/2
> {2}{B}, {T}, Discard a card: Each other player loses 2 life. You gain life equal to the life lost this way.

**P076c** — for `discard` the engine would bring:
**Poet's Quill** {1}{B} — Artifact — Equipment
> When this Equipment enters, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)
> Equipped creature gets +1/+1 and has lifelink.
> Equip {1}{B}

**P076d** — for `discard` the engine would bring:
**Chainer, Nightmare Adept** {2}{B}{R} — Legendary Creature — Human Minion 3/2
> Discard a card: You may cast a creature spell from your graveyard this turn. Activate only once each turn.
> Whenever a nontoken creature you control enters, if you didn't cast it from your hand, it gains haste until your next turn.

**P076e** — for `mill` the engine would bring:
**Monstrous War-Leech** {3}{B} — Creature — Leech Horror */*
> Kicker {U} (You may pay an additional {U} as you cast this spell.)
> As this creature enters, if it was kicked, mill four cards. (To mill a card, put the top card of your library into your graveyard.)
> Monstrous War-Leech's power and toughness are each equal to the greatest mana value among cards in your graveyard.

**P076f** — for `mill` the engine would bring:
**Mire Triton** {1}{B} — Creature — Zombie Merfolk 2/1
> Deathtouch
> When this creature enters, mill two cards and you gain 2 life. (To mill two cards, put the top two cards of your library into your graveyard.)

---

### C077
**Embrace Oblivion** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Destroy target creature or Spacecraft.

The engine says it looks for: `death-trigger`, `tokens`, `has:card+treasure|food|clues`, `death-payoff`

**P077a** — for `death-trigger` the engine would bring:
**Hornet Harasser** {2}{B}{B} — Creature — Goblin Shaman 2/2
> When this creature dies, target creature gets -2/-2 until end of turn.

**P077b** — for `death-trigger` the engine would bring:
**Testament Bearer** {3}{B} — Creature — Phyrexian Warrior 4/1
> When this creature dies, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

**P077c** — for `has:card+treasure|food|clues` the engine would bring:
**Boneyard Desecrator** {3}{B} — Creature — Zombie Mercenary 3/4
> Menace
> {1}{B}, Sacrifice another creature: Put a +1/+1 counter on this creature. If an outlaw was sacrificed this way, create a Treasure token. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)

**P077d** — for `has:card+treasure|food|clues` the engine would bring:
**Fain, the Broker** {2}{B} — Legendary Creature — Human Warlock 3/3
> {T}, Sacrifice a creature: Put two +1/+1 counters on target creature.
> {T}, Remove a counter from a creature you control: Create a Treasure token.
> {T}, Sacrifice an artifact: Create a 2/1 white and black Inkling creature token with flying.
> {3}{B}: Untap Fain.

**P077e** — for `death-payoff` the engine would bring:
**Way of the Necromancer** {1}{B} — Legendary Enchantment
> When Way of the Necromancer enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
> Whenever a creature you control dies, put a loyalty counter on each planeswalker you control.

**P077f** — for `death-payoff` the engine would bring:
**Bastion of Remembrance** {2}{B} — Enchantment
> When this enchantment enters, create a 1/1 white Human Soldier creature token.
> Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.

---

### C078
**Qasali Pridemage** {G}{W} — Creature — Cat Wizard 2/2
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
> {1}, Sacrifice this creature: Destroy target artifact or enchantment.

The engine says it looks for: `attacks-alone`

**P078a** — for `attacks-alone` the engine would bring:
**Asari Captain** {3}{R}{W} — Creature — Human Samurai 4/3
> Haste
> Whenever a Samurai or Warrior you control attacks alone, it gets +1/+0 until end of turn for each Samurai or Warrior you control.

**P078b** — for `attacks-alone` the engine would bring:
**Intrepid Trufflesnout // Go Hog Wild** {1}{G} // {1}{G} — Creature — Boar // Instant — Adventure 3/1
> Whenever this creature attacks alone, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.") // Target creature gets +2/+2 until end of turn. (Then exile this card. You may cast the creature later from exile.)

---

### C079
**Mine Raider** {2}{R} — Creature — Human Rogue 3/2
> Trample
> When this creature enters, if you control another outlaw, create a Treasure token. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws. A Treasure token is an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

The engine says it looks for: `tribe-rogue|pirate|assassin|mercenary|warlock`

**P079a** — for `tribe-rogue|pirate|assassin|mercenary|warlock` the engine would bring:
**Swaggering Corsair** {2}{R} — Creature — Human Pirate 2/2
> Raid — This creature enters with a +1/+1 counter on it if you attacked this turn.

**P079b** — for `tribe-rogue|pirate|assassin|mercenary|warlock` the engine would bring:
**Glamorous Outlaw** {3}{U}{B}{R} — Creature — Vampire Rogue 4/5
> When this creature enters, it deals 2 damage to each opponent and you scry 2.
> {2}, Exile this card from your hand: Target land gains "{T}: Add {U}, {B}, or {R}" until this card is cast from exile. You may cast this card for as long as it remains exiled.

---

### C080
**Might of the Meek** {R} — Instant
> Target creature gains trample until end of turn. It also gets +1/+0 until end of turn if you control a Mouse.
> Draw a card.

The engine says it looks for: `tribe-mouse`

**P080a** — for `tribe-mouse` the engine would bring:
**Whiskerquill Scribe** {1}{R} — Creature — Mouse Citizen 2/2
> Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, you may discard a card. If you do, draw a card.

**P080b** — for `tribe-mouse` the engine would bring:
**Gangly Stompling** {2}{R/G} — Creature — Shapeshifter 4/2
> Changeling (This card is every creature type.)
> Trample

---

### C081
**Ravenous Gigantotherium** {5}{G}{G} — Creature — Beast 3/3
> Devour 3 (As this creature enters, you may sacrifice any number of creatures. It enters with three times that many +1/+1 counters on it.)
> When this creature enters, it deals X damage divided as you choose among up to X target creatures, where X is its power. Each of those creatures deals damage equal to its power to this creature.

The engine says it looks for: `tokens`, `death-trigger`

**P081a** — for `tokens` the engine would bring:
**Jungleborn Pioneer** {2}{G} — Creature — Merfolk Scout 2/2
> When this creature enters, create a 1/1 blue Merfolk creature token with hexproof. (It can't be the target of spells or abilities your opponents control.)

**P081b** — for `tokens` the engine would bring:
**Splitting Slime** {3}{G}{G} — Creature — Ooze 3/3
> {4}{G}{G}: Monstrosity 3. (If this creature isn't monstrous, put three +1/+1 counters on it and it becomes monstrous.)
> When this creature becomes monstrous, create a token that's a copy of this creature. (The token has no counters and isn't monstrous.)

**P081c** — for `death-trigger` the engine would bring:
**Perilous Myr** {2} — Artifact Creature — Phyrexian Myr 1/1
> When this creature dies, it deals 2 damage to any target.

**P081d** — for `death-trigger` the engine would bring:
**Jewel-Eyed Cobra** {2}{G} — Creature — Snake 3/1
> Deathtouch
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C082
**Advanced Reconstruction** {3}{R} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> At the beginning of your first main phase, mill a card, then exile a card from your graveyard at random. You may play the exiled card this turn.
> {1}{R}: Level 2
> Whenever one or more cards leave your graveyard, this Class deals 2 damage to each opponent.
> {1}{R}: Level 3
> Spells you cast from anywhere other than your hand cost {2} less to cast.

The engine says it looks for: `cast-from-exile`, `graveyard-ability`

**P082a** — for `cast-from-exile` the engine would bring:
**Furious Rise** {2}{R} — Enchantment
> At the beginning of your end step, if you control a creature with power 4 or greater, exile the top card of your library. You may play that card until you exile another card with this enchantment.

**P082b** — for `cast-from-exile` the engine would bring:
**Brimstone Roundup** {1}{R} — Enchantment
> Whenever you cast your second spell each turn, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."
> Plot {2}{R} (You may pay {2}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P082c** — for `graveyard-ability` the engine would bring:
**Recoup** {1}{R} — Sorcery
> Target sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost. (Mana cost includes color.)
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P082d** — for `graveyard-ability` the engine would bring:
**Runehorn Hellkite** {5}{R} — Creature — Dragon 5/5
> Flying
> {5}{R}, Exile this card from your graveyard: Each player discards their hand, then draws seven cards.

---

### C083
**Thopter Mechanic** {1}{U} — Creature — Human Artificer 2/1
> Whenever you draw your second card each turn, put a +1/+1 counter on this creature.
> When this creature dies, create a 1/1 colorless Thopter artifact creature token with flying.

The engine says it looks for: `sac-outlet`, `extra-draw`

**P083a** — for `sac-outlet` the engine would bring:
**Vivisection** {3}{U} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Draw three cards.

**P083b** — for `sac-outlet` the engine would bring:
**Culling Dais** {2} — Artifact
> {T}, Sacrifice a creature: Put a charge counter on this artifact.
> {1}, Sacrifice this artifact: Draw a card for each charge counter on this artifact.

**P083c** — for `extra-draw` the engine would bring:
**Fearless Swashbuckler** {1}{U}{R} — Creature — Fish Pirate 3/3
> Haste
> Vehicles you control have haste.
> Whenever you attack, if a Pirate and a Vehicle attacked this combat, draw three cards, then discard two cards.

**P083d** — for `extra-draw` the engine would bring:
**Glitch Ghost Surveyor** {2}{U} — Creature — Spirit Scout 2/2
> Flying
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — {3}, Exile this card from your graveyard: Draw a card.

---

### C084
**Accumulate Wisdom** {1}{U} — Instant — Lesson
> Look at the top three cards of your library. Put one of those cards into your hand and the rest on the bottom of your library in any order. Put each of those cards into your hand instead if there are three or more Lesson cards in your graveyard.

The engine says it looks for: `lessons`

**P084a** — for `lessons` the engine would bring:
**Abandon Attachments** {1}{U/R} — Instant — Lesson
> You may discard a card. If you do, draw two cards.

**P084b** — for `lessons` the engine would bring:
**It'll Quench Ya!** {1}{U} — Instant — Lesson
> Counter target spell unless its controller pays {2}.

---

### C085
**Guardian Scalelord** {4}{W} — Creature — Dragon 3/4
> Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following abilities until end of turn.)
> Flying
> Whenever this creature attacks, return target nonland permanent card with mana value X or less from your graveyard to the battlefield, where X is this creature's power.

The engine says it looks for: `graveyard`, `mill`, `discard`, `buff`

**P085a** — for `buff` the engine would bring:
**Burrenton Shield-Bearers** {4}{W} — Creature — Kithkin Soldier 3/3
> Whenever this creature attacks, target creature gets +0/+3 until end of turn.

**P085b** — for `buff` the engine would bring:
**Mortal Obstinacy** {W} — Enchantment — Aura
> Enchant creature you control
> Enchanted creature gets +1/+1.
> Whenever enchanted creature deals combat damage to a player, you may sacrifice this Aura. If you do, destroy target enchantment.

**P085c** — for `discard` the engine would bring:
**Argentum Masticore** {5} — Artifact Creature — Phyrexian Masticore 5/5
> First strike, protection from multicolored
> At the beginning of your upkeep, sacrifice this creature unless you discard a card. When you discard a card this way, destroy target nonland permanent an opponent controls with mana value less than or equal to the mana value of the discarded card.

**P085d** — for `discard` the engine would bring:
**The Underworld Cookbook** {1} — Artifact — Book
> {T}, Discard a card: Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {4}, {T}, Sacrifice this artifact: Return target creature card from your graveyard to your hand.

**P085e** — for `graveyard` the engine would bring:
**Leyline Dowser** {2} — Artifact
> {1}, {T}: Mill a card. You may put an instant or sorcery card milled this way into your hand.
> Tap an untapped legendary creature you control: Untap this artifact.

**P085f** — for `graveyard` the engine would bring:
**Seasoned Hallowblade** {1}{W} — Creature — Human Warrior 3/1
> Discard a card: Tap this creature. It gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

---

### C086
**Liesa, Forgotten Archangel** {2}{W}{W}{B} — Legendary Creature — Angel 4/5
> Flying, lifelink
> Whenever another nontoken creature you control dies, return that card to its owner's hand at the beginning of the next end step.
> If a creature an opponent controls would die, exile it instead.

The engine says it looks for: `sac-outlet`, `etb`

**P086a** — for `etb` the engine would bring:
**Cruel Grimnarch** {5}{B} — Creature — Phyrexian Cleric 5/5
> Deathtouch
> When this creature enters, each opponent discards a card. For each opponent who can't, you gain 4 life.

**P086b** — for `etb` the engine would bring:
**Airdrop Aeronauts** {3}{W}{W} — Creature — Dwarf Scout 4/3
> Flying
> Revolt — When this creature enters, if a permanent left the battlefield under your control this turn, you gain 5 life.

**P086c** — for `sac-outlet` the engine would bring:
**Titan Hunter** {4}{B} — Creature — Human Warrior 4/5
> At the beginning of each player's end step, if no creatures died this turn, this creature deals 4 damage to that player.
> {1}{B}, Sacrifice a creature: You gain 4 life.

**P086d** — for `sac-outlet` the engine would bring:
**Eaten Alive** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or pay {3}{B}.
> Exile target creature or planeswalker.

---

### C087
**Immovable Rod** {W} — Artifact
> You may choose not to untap this artifact during your untap step.
> Whenever this artifact becomes untapped, venture into the dungeon.
> {3}{W}, {T}: For as long as this artifact remains tapped, another target permanent loses all abilities and can't attack or block.

The engine says it looks for: `untap`, `tap-ability`

**P087a** — for `untap` the engine would bring:
**Aurelia, the Warleader** {2}{R}{R}{W}{W} — Legendary Creature — Angel 3/4
> Flying, vigilance, haste
> Whenever Aurelia attacks for the first time each turn, untap all creatures you control. After this phase, there is an additional combat phase.

**P087b** — for `untap` the engine would bring:
**Sky Hussar** {3}{W}{U} — Creature — Human Knight 4/3
> Flying
> When this creature enters, untap all creatures you control.
> Forecast — Tap two untapped white and/or blue creatures you control, Reveal this card from your hand: Draw a card. (Activate only during your upkeep and only once each turn.)

**P087c** — for `tap-ability` the engine would bring:
**Jhessian Balmgiver** {1}{W}{U} — Creature — Human Cleric 1/1
> {T}: Prevent the next 1 damage that would be dealt to any target this turn.
> {T}: Target creature can't be blocked this turn.

**P087d** — for `tap-ability` the engine would bring:
**Wanderbrine Trapper** {W} — Creature — Merfolk Scout 2/1
> {1}, {T}, Tap another untapped creature you control: Tap target creature an opponent controls.

---

### C088
**Vanguard of the Rose** {1}{W} — Creature — Vampire Knight 3/1
> {1}, Sacrifice another creature or artifact: This creature gains indestructible until end of turn. Tap it.

The engine says it looks for: `death-trigger`, `tokens`, `death-payoff`

**P088a** — for `tokens` the engine would bring:
**Captain's Call** {3}{W} — Sorcery
> Create three 1/1 white Soldier creature tokens.

**P088b** — for `tokens` the engine would bring:
**Keldon Strike Team** {2}{R} — Creature — Human Warrior 3/1
> Kicker {1}{W} (You may pay an additional {1}{W} as you cast this spell.)
> When this creature enters, if it was kicked, create two 1/1 white Soldier creature tokens.
> As long as this creature entered this turn, creatures you control have haste.

**P088c** — for `death-trigger` the engine would bring:
**Jötun Owl Keeper** {2}{W} — Creature — Giant 3/3
> Cumulative upkeep {W} or {U} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
> When this creature dies, create a 1/1 white Bird creature token with flying for each age counter on it.

**P088d** — for `death-trigger` the engine would bring:
**Protective Parents** {2}{W} — Creature — Human Peasant 3/2
> When this creature dies, create a Young Hero Role token attached to up to one target creature you control. (If you control another Role on it, put that one into the graveyard. Enchanted creature has "Whenever this creature attacks, if its toughness is 3 or less, put a +1/+1 counter on it.")

**P088e** — for `death-payoff` the engine would bring:
**Syr Vondam, Sunstar Exemplar** {W}{B} — Legendary Creature — Human Knight 2/2
> Vigilance, menace
> Whenever another creature you control dies or is put into exile, put a +1/+1 counter on Syr Vondam and you gain 1 life.
> When Syr Vondam dies or is put into exile while its power is 4 or greater, destroy up to one target nonland permanent.

**P088f** — for `death-payoff` the engine would bring:
**Thraben Sentry // Thraben Militia** {3}{W} — Creature — Human Soldier // Creature — Human Soldier 2/2
> Vigilance
> Whenever another creature you control dies, you may transform this creature. // Trample

---

### C089
**Glorfindel, Dauntless Rescuer** {2}{G} — Legendary Creature — Elf Noble 3/2
> Whenever you scry, choose one and Glorfindel gets +1/+1 until end of turn.
> • Glorfindel must be blocked this turn if able.
> • Glorfindel can't be blocked by more than one creature each combat this turn.

The engine says it looks for: `scry`

**P089a** — for `scry` the engine would bring:
**Mana Geode** {3} — Artifact
> When this artifact enters, scry 1.
> {T}: Add one mana of any color.

**P089b** — for `scry` the engine would bring:
**Crystal Ball** {3} — Artifact
> {1}, {T}: Scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

---

### C090
**Skyrider Patrol** {2}{G}{U} — Creature — Elf Scout 2/3
> Flying
> At the beginning of combat on your turn, you may pay {G}{U}. When you do, put a +1/+1 counter on another target creature you control, and that creature gains flying until end of turn.

The engine says it looks for: `saboteur`

**P090a** — for `saboteur` the engine would bring:
**Impaler Shrike** {2}{U}{U} — Creature — Phyrexian Bird 3/1
> Flying
> Whenever this creature deals combat damage to a player, you may sacrifice it. If you do, draw three cards.

**P090b** — for `saboteur` the engine would bring:
**Vorosh, the Hunter** {3}{B}{G}{U} — Legendary Creature — Dragon 6/6
> Flying
> Whenever Vorosh deals combat damage to a player, you may pay {2}{G}. If you do, put six +1/+1 counters on Vorosh.

---

### C091
**Zhang Liao, Hero of Hefei** {4}{B}{B} — Legendary Creature — Human Soldier 3/3
> Whenever Zhang Liao deals damage to an opponent, that opponent discards a card.

The engine says it looks for: `evasion-granting`

**P091a** — for `evasion-granting` the engine would bring:
**Arm-Mounted Anchor** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has menace.
> Whenever equipped creature deals combat damage to a player, draw two cards. Then discard two cards unless you discard a Pirate card.
> Equip {2}. This ability costs {2} less to activate if you have one or fewer cards in hand.

**P091b** — for `evasion-granting` the engine would bring:
**Likeness Looter** {U}{B} — Creature — Faerie Shapeshifter 1/1
> Flying
> {T}: Draw a card, then discard a card.
> {X}: This creature becomes a copy of target creature card in your graveyard with mana value X, except it has flying and this ability. Activate only as a sorcery.

---

### C092
**Stitched Drake** {1}{U}{U} — Creature — Zombie Drake 3/4
> As an additional cost to cast this spell, exile a creature card from your graveyard.
> Flying

The engine says it looks for: `graveyard`, `mill`, `discard`

**P092a** — for `graveyard` the engine would bring:
**Glacial Dragonhunt** {U}{R} — Sorcery
> Draw a card, then you may discard a card. When you discard a nonland card this way, Glacial Dragonhunt deals 3 damage to target creature.
> Harmonize {4}{U}{R} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

**P092b** — for `graveyard` the engine would bring:
**Waterfront Bouncer** {1}{U} — Creature — Merfolk Spellshaper 1/1
> {U}, {T}, Discard a card: Return target creature to its owner's hand.

**P092c** — for `mill` the engine would bring:
**Mental Note** {U} — Instant
> Mill two cards.
> Draw a card.

**P092d** — for `mill` the engine would bring:
**Excavated Wall** {1} — Artifact Creature — Wall 0/4
> Defender
> {1}, {T}: Mill a card. (Put the top card of your library into your graveyard.)

**P092e** — for `discard` the engine would bring:
**Seven of Nine, Tertiary Adjunct** {2}{U} — Legendary Artifact Creature — Borg 1/4
> That Is Irrelevant — {T}: Draw a card, then discard a card. When you discard a nonland card this way, put two charge counters on up to one target artifact.

**P092f** — for `discard` the engine would bring:
**Thrór's Map** {2} — Legendary Artifact
> When Thrór's Map enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}: Draw a card, then discard a card.

---

### C093
**Golbez, Crystal Collector** {U}{B} — Legendary Creature — Human Wizard 1/4
> Whenever an artifact you control enters, surveil 1.
> At the beginning of your end step, if you control four or more artifacts, return target creature card from your graveyard to your hand. Then if you control eight or more artifacts, each opponent loses life equal to that card's power.

The engine says it looks for: `artifacts`, `graveyard`

**P093a** — for `graveyard` the engine would bring:
**Grizzled Angler // Grisly Anglerfish** {2}{U} — Creature — Human // Creature — Eldrazi Fish 2/3
> {T}: Mill two cards. Then if there is a colorless creature card in your graveyard, transform this creature. (To mill two cards, put the top two cards of your library into your graveyard.) // {6}: Creatures your opponents control attack this turn if able.

**P093b** — for `graveyard` the engine would bring:
**Miasmic Mummy** {1}{B} — Creature — Zombie Jackal 2/2
> When this creature enters, each player discards a card.

**P093c** — for `artifacts` the engine would bring:
**Herald's Horn** {3} — Artifact
> As this artifact enters, choose a creature type.
> Creature spells you cast of the chosen type cost {1} less to cast.
> At the beginning of your upkeep, look at the top card of your library. If it's a creature card of the chosen type, you may reveal it and put it into your hand.

**P093d** — for `artifacts` the engine would bring:
**Voltaic Servant** {2} — Artifact Creature — Construct 1/3
> At the beginning of your end step, untap target artifact.

---

### C094
**Realm-Scorcher Hellkite** {4}{R}{R} — Creature — Dragon 4/6
> Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
> Flying, haste
> When this creature enters, if it was bargained, add four mana in any combination of colors.
> {1}{R}: This creature deals 1 damage to any target.

The engine says it looks for: `tokens`, `artifacts`, `enchantments`

**P094a** — for `enchantments` the engine would bring:
**Raid Bombardment** {2}{R} — Enchantment
> Whenever a creature you control with power 2 or less attacks, this enchantment deals 1 damage to the player or planeswalker that creature is attacking.

**P094b** — for `enchantments` the engine would bring:
**Racecourse Fury** {R} — Enchantment — Aura
> Enchant land
> Enchanted land has "{T}: Target creature gains haste until end of turn."

**P094c** — for `artifacts` the engine would bring:
**Adaptive Omnitool** {2} — Artifact — Equipment
> Equipped creature gets +1/+1 for each artifact you control.
> Whenever equipped creature attacks, look at the top six cards of your library. You may reveal an artifact card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
> Equip {3}

**P094d** — for `artifacts` the engine would bring:
**Gingerbrute** {1} — Artifact Creature — Food Golem 1/1
> Haste (This creature can attack and {T} as soon as it comes under your control.)
> {1}: This creature can't be blocked this turn except by creatures with haste.
> {2}, {T}, Sacrifice this creature: You gain 3 life.

**P094e** — for `tokens` the engine would bring:
**Queen Brahne** {2}{R} — Legendary Creature — Human Noble 2/1
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever Queen Brahne attacks, create a 0/1 black Wizard creature token with "Whenever you cast a noncreature spell, this token deals 1 damage to each opponent."

**P094f** — for `tokens` the engine would bring:
**Prickly Pair** {2}{R} — Creature — Plant Mercenary 2/2
> When this creature enters, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."

---

### C095
**Oath of Nissa** {G} — Legendary Enchantment
> When Oath of Nissa enters, look at the top three cards of your library. You may reveal a creature, land, or planeswalker card from among them and put it into your hand. Put the rest on the bottom of your library in any order.
> You may spend mana as though it were mana of any color to cast planeswalker spells.

The engine says it looks for: `planeswalkers`

**P095a** — for `planeswalkers` the engine would bring:
**Arlinn, Voice of the Pack** {4}{G}{G} — Legendary Planeswalker — Arlinn
> Each creature you control that's a Wolf or a Werewolf enters with an additional +1/+1 counter on it.
> −2: Create a 2/2 green Wolf creature token.

**P095b** — for `planeswalkers` the engine would bring:
**Vivien Reid** {3}{G}{G} — Legendary Planeswalker — Vivien
> +1: Look at the top four cards of your library. You may reveal a creature or land card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
> −3: Destroy target artifact, enchantment, or creature with flying.
> −8: You get an emblem with "Creatures you control get +2/+2 and have vigilance, trample, and indestructible."

---

### C096
**Scrapyard Steelbreaker** {3}{R} — Artifact Creature — Human Warrior 3/4
> {1}, Sacrifice another artifact: This creature gets +2/+1 until end of turn.

The engine says it looks for: `artifacts`, `has:card+treasure|food|clues`

**P096a** — for `artifacts` the engine would bring:
**Vulshok Splitter** {3}{R} — Artifact — Equipment
> For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.)
> Equipped creature gets +2/+0.
> Equip {2}{R} ({2}{R}: Attach to target creature you control. Equip only as a sorcery.)

**P096b** — for `artifacts` the engine would bring:
**Bounty Board** {3} — Artifact
> {T}: Add one mana of any color.
> {1}, {T}: Put a bounty counter on target creature. Activate only as a sorcery.
> Whenever a creature with a bounty counter on it dies, each of its controller's opponents draws a card and gains 2 life.

**P096c** — for `has:card+treasure|food|clues` the engine would bring:
**Riveteers Requisitioner** {1}{R} — Creature — Lizard Rogue 3/1
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Blitz {2}{R} (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)

**P096d** — for `has:card+treasure|food|clues` the engine would bring:
**Enterprising Scallywag** {1}{R} — Creature — Goblin Pirate 2/2
> At the beginning of your end step, if you descended this turn, create a Treasure token. (You descended if a permanent card was put into your graveyard from anywhere.)

---

### C097
**Defacing Duskmage // Vandal's Edit** {W}{B} // {1}{W}{B} — Creature — Dog Warlock // Instant 2/2
> Deathtouch
> Whenever an opponent draws their second card each turn, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Draw two cards. Each player loses 2 life.

The engine says it looks for: `extra-draw`

**P097a** — for `extra-draw` the engine would bring:
**Slitherwisp** {U}{B}{B} — Creature — Elemental Nightmare 3/2
> Flash
> Whenever you cast another spell that has flash, you draw a card and each opponent loses 1 life.

**P097b** — for `extra-draw` the engine would bring:
**Losheel, Clockwork Scholar** {2}{W} — Legendary Creature — Elephant Artificer 2/4
> Prevent all combat damage that would be dealt to attacking artifact creatures you control.
> Whenever one or more artifact creatures you control enter, draw a card. This ability triggers only once each turn.

---

### C098
**Ludevic, Necrogenius // Olag, Ludevic's Hubris** {U}{B} — Legendary Creature — Human Wizard // Legendary Creature — Zombie 2/3
> Whenever Ludevic enters or attacks, mill a card.
> {X}{U}{U}{B}{B}, Exile X creature cards from your graveyard: Transform Ludevic. X can't be 0. Activate only as a sorcery. // As this creature transforms into Olag, Ludevic's Hubris, it becomes a copy of a creature card exiled with it, except its name is Olag, Ludevic's Hubris, it's 4/4, and it's a legendary blue and black Zombie in addition to its other colors and types. Put a number of +1/+1 counters on Olag equal to the number of creature cards exiled with it.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P098a** — for `mill` the engine would bring:
**Mire Triton** {1}{B} — Creature — Zombie Merfolk 2/1
> Deathtouch
> When this creature enters, mill two cards and you gain 2 life. (To mill two cards, put the top two cards of your library into your graveyard.)

**P098b** — for `mill` the engine would bring:
**Ransack the Lab** {1}{B} — Sorcery
> Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

**P098c** — for `discard` the engine would bring:
**Olivia, Mobilized for War** {1}{B}{R} — Legendary Creature — Vampire Knight 3/3
> Flying
> Whenever another creature you control enters, you may discard a card. If you do, put a +1/+1 counter on that creature, it gains haste until end of turn, and it becomes a Vampire in addition to its other types.

**P098d** — for `discard` the engine would bring:
**Syphon Essence** {2}{U} — Instant
> Counter target creature or planeswalker spell. Create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P098e** — for `graveyard` the engine would bring:
**U.S.S. Enterprise-C, Time-Tossed** {5} — Legendary Artifact — Spacecraft 6/6
> When U.S.S. Enterprise-C enters or dies, you may discard your hand. If you do, draw a card for each card discarded this way.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 3+.)
> 3+ | Flying

**P098f** — for `graveyard` the engine would bring:
**Icewind Elemental** {4}{U} — Creature — Elemental 3/4
> Flying
> When this creature enters, draw a card, then discard a card.

---

### C099
**Mite Overseer** {3}{W} — Creature — Phyrexian Soldier 4/2
> First strike
> During your turn, creature tokens you control get +1/+0 and have first strike.
> {3}{W/P}: Create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block." (Players dealt combat damage by it also get a poison counter. {W/P} can be paid with either {W} or 2 life.)

The engine says it looks for: `tokens`

**P099a** — for `tokens` the engine would bring:
**S.H.I.E.L.D. Helicarrier** {4} — Artifact — Vehicle 4/5
> Flying
> When this Vehicle enters, create two 1/1 white Soldier creature tokens.
> Crew 6 (Tap any number of creatures you control with total power 6 or more: This Vehicle becomes an artifact creature until end of turn.)

**P099b** — for `tokens` the engine would bring:
**Aligned Heart** {2}{W} — Enchantment
> Flurry — Whenever you cast your second spell each turn, put a rally counter on this enchantment. Then create a 1/1 white Monk creature token with prowess for each rally counter on it. (Whenever you cast a noncreature spell, the token gets +1/+1 until end of turn.)

---

### C100
**Reunion of the House** {5}{W}{W} — Sorcery
> Return any number of target creature cards with total power 10 or less from your graveyard to the battlefield. Exile Reunion of the House.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P100a** — for `graveyard` the engine would bring:
**Zephyr Boots** {1} — Artifact — Equipment
> Equipped creature has flying.
> Whenever equipped creature deals combat damage to a player, draw a card, then discard a card.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P100b** — for `graveyard` the engine would bring:
**Imperious Inkmage** {1}{W}{B} — Creature — Orc Warlock 3/3
> Vigilance
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P100c** — for `mill` the engine would bring:
**Stirring Honormancer** {2}{W}{W/B}{B} — Creature — Rhino Bard 4/5
> When this creature enters, look at the top X cards of your library, where X is the number of creatures you control. Put one of those cards into your hand and the rest into your graveyard.

**P100d** — for `mill` the engine would bring:
**Airlift Chaplain** {2}{W} — Creature — Human Cleric 1/1
> Flying
> When this creature enters, mill three cards. You may put a Plains card or a creature card with mana value 3 or less from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

**P100e** — for `discard` the engine would bring:
**Professor of Symbology** {1}{W} — Creature — Kor Cleric 2/1
> When this creature enters, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P100f** — for `discard` the engine would bring:
**Raffine's Informant** {1}{W} — Creature — Human Wizard 2/1
> When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

---

### C101
**Transcendent Archaic** {7} — Creature — Avatar 6/6
> Vigilance
> Converge — When this creature enters, you may draw X cards, where X is the number of colors of mana spent to cast this spell. If you draw one or more cards this way, discard two cards.

The engine says it looks for: `graveyard-ability`

**P101a** — for `graveyard-ability` the engine would bring:
**Cling to Dust** {B} — Instant
> Exile target card from a graveyard. If it was a creature card, you gain 3 life. Otherwise, you draw a card.
> Escape—{3}{B}, Exile five other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

**P101b** — for `graveyard-ability` the engine would bring:
**Scrapwork Mutt** {2} — Artifact Creature — Dog 2/1
> When this creature enters, you may discard a card. If you do, draw a card.
> Unearth {1}{R} ({1}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

---

### C102
**Wickerfolk Indomitable** {3}{B} — Artifact Creature — Scarecrow 4/3
> You may cast this card from your graveyard by paying 2 life and sacrificing an artifact or creature in addition to paying its other costs.

The engine says it looks for: `sacrifice`, `discard`, `mill`

**P102a** — for `sacrifice` the engine would bring:
**Kathari Bomber** {1}{B}{R} — Creature — Bird Shaman 2/2
> Flying
> When this creature deals combat damage to a player, create two 1/1 red Goblin creature tokens and sacrifice this creature.
> Unearth {3}{B}{R} ({3}{B}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P102b** — for `sacrifice` the engine would bring:
**Ambitious Aetherborn** {4}{B} — Creature — Aetherborn Artificer 4/3
> Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)

**P102c** — for `mill` the engine would bring:
**Bloodcurdler** {1}{B} — Creature — Horror 1/1
> Flying
> At the beginning of your upkeep, mill a card.
> Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1 and has "At the beginning of your end step, exile two cards from your graveyard."

**P102d** — for `mill` the engine would bring:
**Coerced Confession** {4}{U/B} — Sorcery
> Target player mills four cards. You draw a card for each creature card put into their graveyard this way.

**P102e** — for `discard` the engine would bring:
**Molten-Tail Masticore** {4} — Artifact Creature — Masticore 4/4
> At the beginning of your upkeep, sacrifice this creature unless you discard a card.
> {4}, Exile a creature card from your graveyard: This creature deals 4 damage to any target.
> {2}: Regenerate this creature.

**P102f** — for `discard` the engine would bring:
**Cryptbreaker** {B} — Creature — Zombie 1/1
> {1}{B}, {T}, Discard a card: Create a 2/2 black Zombie creature token.
> Tap three untapped Zombies you control: You draw a card and lose 1 life.

---

### C103
**Displacer Beast** {2}{U} — Creature — Cat Beast 3/2
> When this creature enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> Displacement — {3}{U}: Return this creature to its owner's hand.

The engine says it looks for: `venture`

**P103a** — for `venture` the engine would bring:
**Fifty Feet of Rope** {1} — Artifact
> Climb Over — {T}: Target Wall can't block this turn.
> Tie Up — {3}, {T}: Target creature doesn't untap during its controller's next untap step.
> Rappel Down — {4}, {T}: Venture into the dungeon. Activate only as a sorcery. (Enter the first room or advance to the next room.)

**P103b** — for `venture` the engine would bring:
**Fly** {U} — Enchantment — Aura
> Enchant creature
> Enchanted creature has flying and "Whenever this creature deals combat damage to a player, venture into the dungeon." (Enter the first room or advance to the next room.)

---

### C104
**Fugitive of the Judoon** {4}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Create a 1/1 white Human creature token with ward {2} and a 4/4 white Alien Rhino creature token.
> II — Investigate.
> III — You may exile a Human you control and an artifact you control. If you do, search your library for a Doctor card, put it onto the battlefield, then shuffle.

The engine says it looks for: `tribe-human`, `has:doctor`

**P104a** — for `tribe-human` the engine would bring:
**Moritte of the Frost** {2}{G}{U}{U} — Legendary Snow Creature — Shapeshifter 0/0
> Changeling (This card is every creature type.)
> You may have Moritte enter as a copy of a permanent you control, except it's legendary and snow in addition to its other types and, if it's a creature, it enters with two additional +1/+1 counters on it and has changeling.

**P104b** — for `tribe-human` the engine would bring:
**Hans Eriksson** {2}{R}{G} — Legendary Creature — Human Scout 1/4
> Whenever Hans Eriksson attacks, reveal the top card of your library. If it's a creature card, put it onto the battlefield tapped and attacking defending player or a planeswalker they control. Otherwise, put that card into your hand. When you put a creature card onto the battlefield this way, it fights Hans Eriksson.

**P104c** — for `has:doctor` the engine would bring:
**Chameleon Colossus** {2}{G}{G} — Creature — Shapeshifter 4/4
> Changeling (This card is every creature type.)
> Protection from black
> {2}{G}{G}: This creature gets +X/+X until end of turn, where X is its power.

**P104d** — for `has:doctor` the engine would bring:
**Firdoch Core** {3} — Kindred Artifact — Shapeshifter
> Changeling (This card is every creature type.)
> {T}: Add one mana of any color.
> {4}: This artifact becomes a 4/4 artifact creature until end of turn.

---

### C105
**Innocuous Rat** {1}{B} — Creature — Rat 1/1
> When this creature dies, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

The engine says it looks for: `sac-outlet`

**P105a** — for `sac-outlet` the engine would bring:
**Devouring Swarm** {1}{B}{B} — Creature — Insect 2/1
> Flying
> Sacrifice a creature: This creature gets +1/+1 until end of turn.

**P105b** — for `sac-outlet` the engine would bring:
**Bone Splinters** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Destroy target creature.

---

### C106
**Wandering Champion** {1}{W} — Creature — Human Monk 3/1
> Whenever this creature deals combat damage to a player, if you control a blue or red permanent, you may discard a card. If you do, draw a card.

The engine says it looks for: `evasion-granting`, `graveyard-ability`

**P106a** — for `evasion-granting` the engine would bring:
**Ebony Fly** {2} — Artifact
> This artifact enters tapped.
> {T}: Add {C}.
> {4}: Roll a d6. Until end of turn, you may have this artifact become an X/X Insect artifact creature with flying, where X is the result.
> Whenever this artifact attacks, another target attacking creature gains flying until end of turn.

**P106b** — for `evasion-granting` the engine would bring:
**Aerial Boost** {1}{W} — Instant
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Target creature gets +2/+2 and gains flying until end of turn.

**P106c** — for `graveyard-ability` the engine would bring:
**Lightwheel Enhancements** {W} — Enchantment — Aura
> Enchant creature or Vehicle
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Enchanted permanent gets +1/+1 and has vigilance.
> Max speed — You may cast this card from your graveyard.

**P106d** — for `graveyard-ability` the engine would bring:
**Can't Stay Away** {W}{B} — Sorcery
> Return target creature card with mana value 3 or less from your graveyard to the battlefield. It gains "If this creature would die, exile it instead."
> Flashback {3}{W}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C107
**Long Feng, Grand Secretariat** {1}{B/G}{B/G} — Legendary Creature — Human Advisor 2/3
> Whenever another creature you control or a land you control is put into a graveyard from the battlefield, put a +1/+1 counter on target creature you control.

The engine says it looks for: `sac-outlet`

**P107a** — for `sac-outlet` the engine would bring:
**Stir Up Trouble** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice an artifact or creature or pay {4}.
> Destroy target creature.

**P107b** — for `sac-outlet` the engine would bring:
**Hidden Stockpile** {W}{B} — Enchantment
> Revolt — At the beginning of your end step, if a permanent left the battlefield under your control this turn, create a 1/1 colorless Servo artifact creature token.
> {1}, Sacrifice a creature: Scry 1.

---

### C108
**Spellrune Painter // Spellrune Howler** {2}{R} — Creature — Human Shaman Werewolf // Creature — Werewolf 2/3
> Whenever you cast an instant or sorcery spell, this creature gets +1/+1 until end of turn.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever you cast an instant or sorcery spell, this creature gets +2/+2 until end of turn.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

The engine says it looks for: `spells`, `day-night`

**P108a** — for `day-night` the engine would bring:
**Harvesttide Infiltrator // Harvesttide Assailant** {2}{R} — Creature — Human Werewolf // Creature — Werewolf 3/2
> Trample
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Trample
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P108b** — for `day-night` the engine would bring:
**Sunrise Cavalier** {1}{R}{W} — Creature — Human Knight 3/3
> Trample, haste
> If it's neither day nor night, it becomes day as this creature enters.
> Whenever day becomes night or night becomes day, put a +1/+1 counter on target creature you control.

**P108c** — for `spells` the engine would bring:
**Wake to Slaughter** {3}{B}{R} — Sorcery
> Choose up to two target creature cards in your graveyard. An opponent chooses one of them. Return that card to your hand. Return the other to the battlefield under your control. It gains haste. Exile it at the beginning of the next end step.
> Flashback {4}{B}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P108d** — for `spells` the engine would bring:
**Make Mischief** {2}{R} — Sorcery
> Make Mischief deals 1 damage to any target. Create a 1/1 red Devil creature token. It has "When this token dies, it deals 1 damage to any target."

---

### C109
**Triumphant Adventurer** {W}{B} — Creature — Human Knight 1/1
> Deathtouch
> During your turn, this creature has first strike.
> Whenever this creature attacks, venture into the dungeon. (Enter the first room or advance to the next room.)

The engine says it looks for: `venture`

**P109a** — for `venture` the engine would bring:
**Thorough Investigation** {2}{W} — Enchantment
> Whenever you attack, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a Clue, venture into the dungeon. (Enter the first room or advance to the next room.)

**P109b** — for `venture` the engine would bring:
**Midnight Pathlighter** {2}{W}{U} — Creature — Human Wizard 2/3
> Creatures you control can't be blocked except by legendary creatures.
> Whenever one or more creatures you control deal combat damage to a player, venture into the dungeon. (Enter the first room or advance to the next room.)

---

### C110
**Conciliator's Duelist** {W}{W}{B}{B} — Creature — Kor Warlock 4/3
> When this creature enters, draw a card. Each player loses 1 life.
> Repartee — Whenever you cast an instant or sorcery spell that targets a creature, exile up to one target creature. Return that card to the battlefield under its owner's control at the beginning of the next end step.

The engine says it looks for: `spells`, `etb`

**P110a** — for `etb` the engine would bring:
**Thought-Stalker Warlock** {2}{B} — Creature — Lizard Warlock 2/2
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, choose target opponent. If they lost life this turn, they reveal their hand, you choose a nonland card from it, and they discard that card. Otherwise, they discard a card.

**P110b** — for `etb` the engine would bring:
**Abyssal Gorestalker** {4}{B}{B} — Creature — Horror 6/6
> When this creature enters, each player sacrifices two creatures of their choice.

**P110c** — for `spells` the engine would bring:
**Disorder in the Court** {X}{W}{U} — Instant
> Exile X target creatures, then investigate X times. Return the exiled cards to the battlefield tapped under their owners' control at the beginning of the next end step. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P110d** — for `spells` the engine would bring:
**Cry of Contrition** {B} — Sorcery
> Target player discards a card.
> Haunt (When this spell card is put into a graveyard after resolving, exile it haunting target creature.)
> When the creature this card haunts dies, target player discards a card.

---

### C111
**Fell Shepherd** {5}{B}{B} — Creature — Avatar 8/6
> Whenever this creature deals combat damage to a player, you may return to your hand all creature cards that were put into your graveyard from the battlefield this turn.
> {B}, Sacrifice another creature: Target creature gets -2/-2 until end of turn.

The engine says it looks for: `death-trigger`, `evasion-granting`, `tokens`, `death-payoff`

**P111a** — for `evasion-granting` the engine would bring:
**Alien Symbiosis** {1}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1, has menace, and is a Symbiote in addition to its other types.
> You may cast this card from your graveyard by discarding a card in addition to paying its other costs.

**P111b** — for `evasion-granting` the engine would bring:
**Elder Mastery** {3}{U}{B}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +3/+3 and has flying.
> Whenever enchanted creature deals damage to a player, that player discards two cards.

**P111c** — for `tokens` the engine would bring:
**Lluwen, Imperfect Naturalist** {B/G}{B/G} — Legendary Creature — Elf Druid 1/3
> When Lluwen enters, mill four cards, then you may put a creature or land card from among the milled cards on top of your library.
> {2}{B/G}{B/G}{B/G}, {T}, Discard a land card: Create a 1/1 black and green Worm creature token for each land card in your graveyard.

**P111d** — for `tokens` the engine would bring:
**Underworld Hermit** {4}{B}{B} — Creature — Human Peasant 3/3
> When this creature enters, create a number of 1/1 green Squirrel creature tokens equal to your devotion to black. (Each {B} in the mana costs of permanents you control counts toward your devotion to black.)

**P111e** — for `death-trigger` the engine would bring:
**Butcher Ghoul** {1}{B} — Creature — Zombie 1/1
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

**P111f** — for `death-trigger` the engine would bring:
**Plague Spitter** {2}{B} — Creature — Phyrexian Horror 2/2
> At the beginning of your upkeep, this creature deals 1 damage to each creature and each player.
> When this creature dies, it deals 1 damage to each creature and each player.

---

### C112
**Voracious Bibliophile** {3}{U} — Creature — Dragon 3/3
> Flying, vigilance
> Whenever you cast a spell with one or more targets, draw that many cards.

The engine says it looks for: `spells`, `interaction`

**P112a** — for `interaction` the engine would bring:
**Bury in Books** {4}{U} — Instant
> This spell costs {2} less to cast if it targets an attacking creature.
> Put target creature into its owner's library second from the top.

**P112b** — for `interaction` the engine would bring:
**Dwindle** {2}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets -6/-0.
> When enchanted creature blocks, destroy it. (The attacking creature remains blocked.)

**P112c** — for `spells` the engine would bring:
**Tribute to Urborg** {1}{B} — Instant
> Kicker {1}{U} (You may pay an additional {1}{U} as you cast this spell.)
> Target creature gets -2/-2 until end of turn. If this spell was kicked, that creature gets an additional -1/-1 until end of turn for each instant and sorcery card in your graveyard.

**P112d** — for `spells` the engine would bring:
**Clutch of the Undercity** {1}{U}{U}{B} — Instant
> Return target permanent to its owner's hand. Its controller loses 3 life.
> Transmute {1}{U}{B} ({1}{U}{B}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

---

### C113
**Bloodsworn Squire // Bloodsworn Knight** {3}{B} — Creature — Vampire Soldier // Creature — Vampire Knight 3/3
> {1}{B}, Discard a card: This creature gains indestructible until end of turn. Tap it. Then if there are four or more creature cards in your graveyard, transform this creature. (Damage and effects that say "destroy" don't destroy it.) // Bloodsworn Knight's power and toughness are each equal to the number of creature cards in your graveyard.
> {1}{B}, Discard a card: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it.)

The engine says it looks for: `graveyard`, `mill`, `graveyard-ability`

**P113a** — for `mill` the engine would bring:
**Drown in Filth** {B}{G} — Sorcery
> Choose target creature. Mill four cards, then that creature gets -1/-1 until end of turn for each land card in your graveyard.

**P113b** — for `mill` the engine would bring:
**Overlord of the Balemurk** {3}{B}{B} — Enchantment Creature — Avatar Horror 5/5
> Impending 5—{1}{B} (If you cast this spell for its impending cost, it enters with five time counters and isn't a creature until the last is removed. At the beginning of your end step, remove a time counter from it.)
> Whenever this permanent enters or attacks, mill four cards, then you may return a non-Avatar creature card or a planeswalker card from your graveyard to your hand.

**P113c** — for `graveyard` the engine would bring:
**Funeral Rites** {2}{B} — Sorcery
> You draw two cards, lose 2 life, then mill two cards.

**P113d** — for `graveyard` the engine would bring:
**Lost Monarch of Ifnir** {3}{B} — Creature — Zombie Noble 4/4
> Afflict 3 (Whenever this creature becomes blocked, defending player loses 3 life.)
> Other Zombies you control have afflict 3.
> At the beginning of your second main phase, if a player was dealt combat damage by a Zombie this turn, mill three cards, then you may return a creature card from your graveyard to your hand.

**P113e** — for `graveyard-ability` the engine would bring:
**Grim Harvest** {1}{B} — Instant
> Return target creature card from your graveyard to your hand.
> Recover {2}{B} (When a creature is put into your graveyard from the battlefield, you may pay {2}{B}. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

**P113f** — for `graveyard-ability` the engine would bring:
**Resentful Revelation** {1}{B} — Sorcery
> Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> Flashback {6}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C114
**The Kingpin of Crime** {1}{W}{B} — Legendary Creature — Human Villain 1/5
> Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)
> Whenever you attack, you may pay 2 life. If you do, until end of turn, creatures you control with toughness greater than their power assign combat damage equal to their toughness rather than their power.

The engine says it looks for: `high-toughness`

**P114a** — for `high-toughness` the engine would bring:
**Lurking Informant** {1}{U/B} — Creature — Human Rogue 1/2
> ({U/B} can be paid with either {U} or {B}.)
> {2}, {T}: Look at the top card of target player's library. You may put that card into that player's graveyard.

**P114b** — for `high-toughness` the engine would bring:
**Lionheart Glimmer** {3}{W}{W} — Enchantment Creature — Cat Glimmer 2/5
> Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
> Whenever you attack, creatures you control get +1/+1 until end of turn.

---

### C115
**Dregscape Sliver** {1}{B} — Creature — Sliver 2/2
> Each Sliver creature card in your graveyard has unearth {2}.
> Unearth {2} ({2}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

The engine says it looks for: `discard`, `mill`, `has:sliver`

**P115a** — for `has:sliver` the engine would bring:
**Spitting Sliver** {4}{B} — Creature — Sliver 3/3
> All Sliver creatures have first strike.

**P115b** — for `has:sliver` the engine would bring:
**Skeletal Changeling** {1}{B} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> {1}{B}: Regenerate this creature.

**P115c** — for `discard` the engine would bring:
**Elusive Tormentor // Insidious Mist** {2}{B}{B} — Creature — Vampire Wizard // Creature — Elemental 4/4
> {1}, Discard a card: Transform this creature. // Hexproof, indestructible
> This creature can't block and can't be blocked.
> Whenever this creature attacks and isn't blocked, you may pay {2}{B}. If you do, transform it.

**P115d** — for `discard` the engine would bring:
**Grixis Battlemage** {2}{B} — Creature — Human Wizard 2/2
> {U}, {T}: Draw a card, then discard a card.
> {R}, {T}: Target creature can't block this turn.

**P115e** — for `mill` the engine would bring:
**Fell Gravship** {2}{B} — Artifact — Spacecraft 3/2
> When this Spacecraft enters, mill three cards, then return a creature or Spacecraft card from your graveyard to your hand.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 8+.)
> 8+ | Flying, lifelink

**P115f** — for `mill` the engine would bring:
**Grisly Salvage** {B}{G} — Instant
> Reveal the top five cards of your library. You may put a creature or land card from among them into your hand. Put the rest into your graveyard.

---

### C116
**Grappling Kraken** {4}{U}{U} — Creature — Kraken 5/6
> Landfall — Whenever a land you control enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

The engine says it looks for: `landfall`

**P116a** — for `landfall` the engine would bring:
**Pendant of Prosperity** {3} — Artifact
> This artifact enters under the control of an opponent of your choice.
> {2}, {T}: Draw a card, then you may put a land card from your hand onto the battlefield. This artifact's owner draws a card, then that player may put a land card from their hand onto the battlefield.

**P116b** — for `landfall` the engine would bring:
**Urban Evolution** {3}{G}{U} — Sorcery
> Draw three cards. You may play an additional land this turn.

---

### C117
**Make Your Own Luck** {3}{G}{U} — Sorcery
> Look at the top three cards of your library. You may exile a nonland card from among them. If you do, it becomes plotted. Put the rest into your hand. (You may cast it as a sorcery on a later turn without paying its mana cost.)

The engine says it looks for: `plot`

**P117a** — for `plot` the engine would bring:
**Freestrider Commando** {2}{G} — Creature — Centaur Mercenary 3/3
> This creature enters with two +1/+1 counters on it if it wasn't cast or no mana was spent to cast it.
> Plot {3}{G} (You may pay {3}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P117b** — for `plot` the engine would bring:
**Tumbleweed Rising** {1}{G} — Sorcery
> Create an X/X green Elemental creature token, where X is the greatest power among creatures you control.
> Plot {2}{G} (You may pay {2}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

---

### C118
**Writ of Return** {3}{B}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield tapped.
> Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:creature+mv>=5`

**P118a** — for `discard` the engine would bring:
**Merciless Eternal** {2}{B} — Creature — Zombie Cleric 2/2
> Afflict 2 (Whenever this creature becomes blocked, defending player loses 2 life.)
> {2}{B}, Discard a card: This creature gets +2/+2 until end of turn.

**P118b** — for `discard` the engine would bring:
**Heirloom Mirror // Inherited Fiend** {1}{B} — Artifact // Creature — Demon
> {1}, {T}, Pay 1 life, Discard a card: Draw a card, mill a card, then put a ritual counter on this artifact. Then if it has three or more ritual counters on it, remove them and transform it. Activate only as a sorcery. // Flying
> {2}{B}: Exile target creature card from a graveyard. Put a +1/+1 counter on this creature.

**P118c** — for `has:creature+mv>=5` the engine would bring:
**Shadow of Mortality** {13}{B}{B} — Creature — Avatar 7/7
> If your life total is less than your starting life total, this spell costs {X} less to cast, where X is the difference.

**P118d** — for `has:creature+mv>=5` the engine would bring:
**Kolaghan, the Storm's Fury** {3}{B}{R} — Legendary Creature — Dragon 4/5
> Flying
> Whenever a Dragon you control attacks, creatures you control get +1/+0 until end of turn.
> Dash {3}{B}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

**P118e** — for `graveyard` the engine would bring:
**Kagha, Shadow Archdruid** {2}{B}{G} — Legendary Creature — Elf Druid 1/4
> Whenever Kagha attacks, it gains deathtouch until end of turn. Mill two cards. (Put the top two cards of your library into your graveyard.)
> Once during each of your turns, you may play a land or cast a permanent spell from among cards in your graveyard that were put there from your library this turn.

**P118f** — for `graveyard` the engine would bring:
**Hallway Heckler // Vicious Verse** {2}{R} // {B/R} — Creature — Elemental Sorcerer // Sorcery 2/3
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> {T}, Discard a card: Draw a card. // Vicious Verse deals 1 damage to target opponent.

---

### C119
**Crown of Empires** {2} — Artifact
> {3}, {T}: Tap target creature. Gain control of that creature instead if you control artifacts named Scepter of Empires and Throne of Empires.

The engine says it looks for: `card:Scepter_of_Empires`, `card:Throne_of_Empires`

(no card in the pool supplies `card:Scepter_of_Empires`)

**P119c** — for `card:Throne_of_Empires` the engine would bring:
**Throne of Empires** {4} — Artifact
> {1}, {T}: Create a 1/1 white Soldier creature token. Create five of those tokens instead if you control artifacts named Crown of Empires and Scepter of Empires.

---

### C120
**Weaver of Blossoms // Blossom-Clad Werewolf** {2}{G} — Creature — Human Werewolf // Creature — Werewolf 2/3
> {T}: Add one mana of any color.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // {T}: Add two mana of any one color.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

The engine says it looks for: `day-night`

**P120a** — for `day-night` the engine would bring:
**Unnatural Moonrise** {R}{G} — Sorcery
> It becomes night. Until end of turn, target creature gets +1/+0 and gains trample and "Whenever this creature deals combat damage to a player, draw a card."
> Flashback {2}{R}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P120b** — for `day-night` the engine would bring:
**Howlpack Piper // Wildsong Howler** {3}{G} — Creature — Human Werewolf // Creature — Werewolf 2/2
> This spell can't be countered.
> {1}{G}, {T}: You may put a creature card from your hand onto the battlefield. If it's a Wolf or Werewolf, untap this creature. Activate only as a sorcery.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever this creature enters or transforms into Wildsong Howler, look at the top six cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)
