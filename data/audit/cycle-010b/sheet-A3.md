# Pairing audit cycle-010b, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-010b/A3.txt.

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
- `mana-sink`: A permanent with a reusable ability costing five or more mana, or X: something to spend spare mana on late.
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
**Tiger Shark, Abyssal Hunter** {2}{U/B}{U/B} — Legendary Creature — Shark Human Villain 2/3
> Whenever Tiger Shark enters or attacks, he connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> {4}{U/B}: Tiger Shark can't be blocked this turn.

The engine says it looks for: `graveyard-ability`

**P001a** — for `graveyard-ability` the engine would bring:
**The Final Days** {2}{B}{B} — Sorcery
> Create two tapped 2/2 black Horror creature tokens. If this spell was cast from a graveyard, instead create X of those tokens, where X is the number of creature cards in your graveyard.
> Flashback {4}{B}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P001b** — for `graveyard-ability` the engine would bring:
**Devoted Grafkeeper // Departed Soulkeeper** {W}{U} — Creature — Human Peasant // Creature — Spirit 2/1
> When this creature enters, mill two cards.
> Whenever you cast a spell from your graveyard, tap target creature you don't control.
> Disturb {1}{W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> This creature can block only creatures with flying.
> If Departed Soulkeeper would be put into a graveyard from anywhere, exile it instead.

---

### C002
**Snare Tactician** {2}{W} — Creature — Human Soldier 2/3
> Whenever you cycle a card, tap target creature an opponent controls.

The engine says it looks for: `cycling`

**P002a** — for `cycling` the engine would bring:
**Akroma's Blessing** {2}{W} — Instant
> Choose a color. Creatures you control gain protection from the chosen color until end of turn.
> Cycling {W} ({W}, Discard this card: Draw a card.)

**P002b** — for `cycling` the engine would bring:
**Yoked Plowbeast** {5}{W}{W} — Creature — Beast 5/5
> Cycling {2} ({2}, Discard this card: Draw a card.)

---

### C003
**Superior Spider-Man** {2}{U}{B} — Legendary Creature — Spider Human Hero 4/4
> Mind Swap — You may have Superior Spider-Man enter as a copy of any creature card in a graveyard, except his name is Superior Spider-Man and he's a 4/4 Spider Human Hero in addition to his other types. When you do, exile that card.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P003a** — for `mill` the engine would bring:
**Dreadwaters** {3}{U} — Sorcery
> Target player mills X cards, where X is the number of lands you control.

**P003b** — for `mill` the engine would bring:
**Rowan's Grim Search** {2}{B} — Instant
> Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
> If this spell was bargained, look at the top four cards of your library, then put up to two of them back on top of your library in any order and the rest into your graveyard.
> You draw two cards and you lose 2 life.

**P003c** — for `discard` the engine would bring:
**Obsessive Stitcher** {1}{U}{B} — Creature — Human Wizard 0/3
> {T}: Draw a card, then discard a card.
> {2}{U}{B}, {T}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield.

**P003d** — for `discard` the engine would bring:
**Gutwrencher Oni** {3}{B}{B} — Creature — Demon Spirit 5/4
> Trample
> At the beginning of your upkeep, discard a card if you don't control an Ogre.

---

### C004
**Daring Waverider** {4}{U}{U} — Creature — Otter Wizard 4/4
> When this creature enters, you may cast target instant or sorcery card with mana value 4 or less from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

The engine says it looks for: `has:instant|sorcery+mv<=4`, `mill`

**P004a** — for `has:instant|sorcery+mv<=4` the engine would bring:
**Foil** {2}{U}{U} — Instant
> You may discard an Island card and another card rather than pay this spell's mana cost.
> Counter target spell.

**P004b** — for `has:instant|sorcery+mv<=4` the engine would bring:
**Maximize Altitude** {U} — Sorcery
> Target creature gets +1/+1 and gains flying until end of turn.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P004c** — for `mill` the engine would bring:
**The Mouth of Sauron** {3}{U}{B} — Legendary Creature — Human Advisor 3/4
> When The Mouth of Sauron enters, target player mills three cards. Then amass Orcs X, where X is the number of instant and sorcery cards in that player's graveyard. (Put X +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

**P004d** — for `mill` the engine would bring:
**Veteran Ice Climber** {1}{U} — Creature — Human Scout 1/3
> Vigilance
> This creature can't be blocked.
> Whenever this creature attacks, up to one target player mills cards equal to this creature's power. (They put that many cards from the top of their library into their graveyard.)

---

### C005
**Web-Warriors** {4}{G/W} — Creature — Spider Hero 4/3
> When this creature enters, put a +1/+1 counter on each other creature you control.

The engine says it looks for: `tokens`

**P005a** — for `tokens` the engine would bring:
**Cadira, Caller of the Small** {1}{G}{W} — Legendary Creature — Orc Ranger 3/3
> Trample
> Whenever Cadira deals combat damage to a player, for each token you control, create a 1/1 white Rabbit creature token.

**P005b** — for `tokens` the engine would bring:
**Group Project** {1}{W} — Sorcery
> Create a 2/2 red and white Spirit creature token.
> Flashback—Tap three untapped creatures you control. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C006
**Harbinger of the Hunt** {3}{R}{G} — Creature — Dragon 5/3
> Flying
> {2}{R}: This creature deals 1 damage to each creature without flying.
> {2}{G}: This creature deals 1 damage to each other creature with flying.

The engine says it looks for: `fliers`

**P006a** — for `fliers` the engine would bring:
**Dragon Whelp** {2}{R}{R} — Creature — Dragon 2/3
> Flying
> {R}: This creature gets +1/+0 until end of turn. If this ability has been activated four or more times this turn, sacrifice this creature at the beginning of the next end step.

**P006b** — for `fliers` the engine would bring:
**Patagia Viper** {3}{G} — Creature — Snake 2/1
> Flying
> When this creature enters, create two 1/1 green and blue Snake creature tokens.
> When this creature enters, sacrifice it unless {U} was spent to cast it.

---

### C007
**Charnel Troll** {1}{B}{G} — Creature — Troll 4/4
> Trample
> At the beginning of your upkeep, exile a creature card from your graveyard. If you do, put a +1/+1 counter on this creature. Otherwise, sacrifice it.
> {B}{G}, Discard a creature card: Put a +1/+1 counter on this creature.

The engine says it looks for: `graveyard`, `mill`, `graveyard-ability`

**P007a** — for `graveyard-ability` the engine would bring:
**Silvan Reveler** {2}{G}{U} — Creature — Elf Citizen 3/2
> When this creature enters, draw a card, then discard a card. If you discard a land card this way, put it from your graveyard onto the battlefield tapped.
> Landfall — Whenever a land you control enters, you may pay {1}{G}{U}. If you do, return this card from your graveyard to your hand.

**P007b** — for `graveyard-ability` the engine would bring:
**Centaur Vinecrasher** {3}{G} — Creature — Plant Centaur 1/1
> Trample
> This creature enters with a number of +1/+1 counters on it equal to the number of land cards in all graveyards.
> Whenever a land card is put into a graveyard from anywhere, you may pay {G}{G}. If you do, return this card from your graveyard to your hand.

**P007c** — for `mill` the engine would bring:
**Mole Module** {5} — Artifact — Vehicle 6/6
> Menace
> Whenever this Vehicle deals combat damage to a player, mill four cards. You may put a permanent card from among them onto the battlefield.
> Crew 2

**P007d** — for `mill` the engine would bring:
**Millikin** {2} — Artifact Creature — Construct 0/1
> {T}, Mill a card: Add {C}. (Activate only as an instant. To mill a card, put the top card of your library into your graveyard.)

---

### C008
**Angrath, Captain of Chaos** {2}{B/R}{B/R} — Legendary Planeswalker — Angrath
> Creatures you control have menace.
> −2: Amass Zombies 2. (Put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

The engine says it looks for: `saboteur`

**P008a** — for `saboteur` the engine would bring:
**Yuan-Ti Fang-Blade** {2}{B} — Creature — Snake Rogue 2/2
> Deathtouch
> Whenever this creature deals combat damage to a player, venture into the dungeon. (Enter the first room or advance to the next room.)

**P008b** — for `saboteur` the engine would bring:
**Dimir Cutpurse** {1}{U}{B} — Creature — Spirit 2/2
> Whenever this creature deals combat damage to a player, that player discards a card and you draw a card.

---

### C009
**Sokka and Suki** {U}{R}{W} — Legendary Creature — Human Warrior Ally 3/3
> Whenever Sokka and Suki or another Ally you control enters, attach up to one target Equipment you control to that creature.
> Whenever an Equipment you control enters, create a 1/1 white Ally creature token.

The engine says it looks for: `equipment`, `tribe-ally`

**P009a** — for `equipment` the engine would bring:
**Bonesplitter** {1} — Artifact — Equipment
> Equipped creature gets +2/+0.
> Equip {1}

**P009b** — for `equipment` the engine would bring:
**Vanquisher's Axe** {1} — Artifact — Equipment
> Equipped creature gets +2/+0.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P009c** — for `tribe-ally` the engine would bring:
**Makindi Aeronaut** {1}{W} — Creature — Kor Scout Ally 1/3
> Flying

**P009d** — for `tribe-ally` the engine would bring:
**Flock Impostor** {2}{W} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> Flash
> Flying
> When this creature enters, return up to one other target creature you control to its owner's hand.

---

### C010
**Finneas, Ace Archer** {G}{W} — Legendary Creature — Rabbit Archer 2/2
> Reach, vigilance
> Whenever Finneas attacks, put a +1/+1 counter on each other creature you control that's a token or a Rabbit. Then if creatures you control have total power 10 or greater, draw a card.

The engine says it looks for: `tokens`, `tribe-rabbit`

**P010a** — for `tribe-rabbit` the engine would bring:
**Littjara Glade-Warden** {3}{G} — Creature — Shapeshifter 3/3
> Changeling (This card is every creature type.)
> {2}{G}, {T}, Exile a creature card from your graveyard: Put two +1/+1 counters on target creature. Activate only as a sorcery.

**P010b** — for `tribe-rabbit` the engine would bring:
**Hazardroot Herbalist** {2}{G} — Creature — Rabbit Druid 1/4
> Whenever you attack, target creature you control gets +1/+0 until end of turn. If that creature is a token, it also gains deathtouch until end of turn.

**P010c** — for `tokens` the engine would bring:
**Saheeli, Consul of Oversight** {3}{W}{W} — Legendary Creature — Human Advisor 4/4
> Flying
> Whenever you scry or surveil, create a 1/1 colorless Thopter artifact creature token with flying. This ability triggers only once each turn.

**P010d** — for `tokens` the engine would bring:
**Sporemound** {3}{G}{G} — Creature — Fungus 3/3
> Landfall — Whenever a land you control enters, create a 1/1 green Saproling creature token.

---

### C011
**Nalfeshnee** {5}{R} — Creature — Beast Demon 4/6
> Flying
> Whenever you cast a spell from exile, copy it. You may choose new targets for the copy. If it's a permanent spell, the copy gains haste and "At the beginning of the end step, sacrifice this permanent." (A copy of a permanent spell becomes a token.)

The engine says it looks for: `adventure`, `cast-from-exile`, `plot`

**P011a** — for `cast-from-exile` the engine would bring:
**Hex Magic** {2}{R} — Sorcery — Arcane
> Exile all the cards from your hand, then draw that many cards. Until the end of your next turn, you may play cards exiled this way.

**P011b** — for `cast-from-exile` the engine would bring:
**Dual Strike** {R}{R} — Instant
> When you next cast an instant or sorcery spell with mana value 4 or less this turn, copy that spell. You may choose new targets for the copy.
> Foretell {R} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

**P011c** — for `plot` the engine would bring:
**Highway Robbery** {1}{R} — Sorcery
> You may discard a card or sacrifice a land. If you do, draw two cards.
> Plot {1}{R} (You may pay {1}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P011d** — for `plot` the engine would bring:
**Lilah, Undefeated Slickshot** {1}{U}{R} — Legendary Creature — Human Rogue 3/3
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever you cast a multicolored instant or sorcery spell from your hand, exile that spell instead of putting it into your graveyard as it resolves. If you do, it becomes plotted. (You may cast it as a sorcery on a later turn without paying its mana cost.)

---

### C012
**Cid, Timeless Artificer** {2}{W}{U} — Legendary Creature — Human Artificer 4/4
> Artifact creatures and Heroes you control get +1/+1 for each Artificer you control and each Artificer card in your graveyard.
> A deck can have any number of cards named Cid, Timeless Artificer.
> Cycling {W}{U} ({W}{U}, Discard this card: Draw a card.)

The engine says it looks for: `card:Cid,_Timeless_Artificer`, `tribe-artificer`, `tribe-hero`, `has:artifact+creature`

(no card in the pool supplies `card:Cid,_Timeless_Artificer`)

**P012c** — for `has:artifact+creature` the engine would bring:
**Hedron Scrabbler** {2} — Artifact Creature — Construct 1/1
> Landfall — Whenever a land you control enters, this creature gets +1/+1 until end of turn.

**P012d** — for `has:artifact+creature` the engine would bring:
**Omega, Heartless Evolution** {5}{G}{U} — Legendary Artifact Creature — Robot 8/8
> Wave Cannon — When Omega enters, for each opponent, tap up to one target nonland permanent that opponent controls. Put X stun counters on each of those permanents and you gain X life, where X is the number of nonbasic lands you control. (If a permanent with a stun counter would become untapped, remove one from it instead.)

---

### C013
**Azra Oddsmaker** {1}{B}{R} — Creature — Azra Warrior 3/3
> At the beginning of combat on your turn, you may discard a card. If you do, choose a creature. Whenever that creature deals combat damage to a player this turn, you draw two cards.

The engine says it looks for: `evasion-granting`, `fliers`, `graveyard-ability`

**P013a** — for `evasion-granting` the engine would bring:
**Goblin Rimerunner** {2}{R} — Snow Creature — Goblin Warrior 2/2
> {T}: Target creature can't block this turn.
> {S}: This creature gains haste until end of turn. ({S} can be paid with one mana from a snow source.)

**P013b** — for `evasion-granting` the engine would bring:
**Zephyr Boots** {1} — Artifact — Equipment
> Equipped creature has flying.
> Whenever equipped creature deals combat damage to a player, draw a card, then discard a card.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P013c** — for `fliers` the engine would bring:
**Crackling Drake** {U}{U}{R}{R} — Creature — Drake */4
> Flying
> Crackling Drake's power is equal to the total number of instant and sorcery cards you own in exile and in your graveyard.
> When this creature enters, draw a card.

**P013d** — for `fliers` the engine would bring:
**Rust Elemental** {4} — Artifact Creature — Elemental 4/4
> Flying
> At the beginning of your upkeep, sacrifice another artifact. If you can't, tap this creature and you lose 4 life.

---

### C014
**Starry-Eyed Skyrider** {2}{W} — Creature — Human Scout 1/3
> Flying
> Whenever this creature attacks, another target creature you control gains flying until end of turn.
> Attacking tokens you control have flying.

The engine says it looks for: `tokens`, `saboteur`

**P014a** — for `tokens` the engine would bring:
**Invasion of Alara // Awaken the Maelstrom** {W}{U}{B}{R}{G} — Battle — Siege // Sorcery
> When this Siege enters, exile cards from the top of your library until you exile two nonland cards with mana value 4 or less. You may cast one of those two cards without paying its mana cost. Put one of them into your hand. Then put the other cards exiled this way on the bottom of your library in a random order. // Awaken the Maelstrom is all colors.
> Target player draws two cards. You may put an artifact card from your hand onto the battlefield. Create a token that's a copy of a permanent you control. Distribute three +1/+1 counters among one, two, or three creatures you control. Destroy target permanent an opponent controls.

**P014b** — for `tokens` the engine would bring:
**Rith's Charm** {R}{G}{W} — Instant
> Choose one —
> • Destroy target nonbasic land.
> • Create three 1/1 green Saproling creature tokens.
> • Prevent all damage a source of your choice would deal this turn.

**P014c** — for `saboteur` the engine would bring:
**Risona, Asari Commander** {1}{R}{W} — Legendary Creature — Human Samurai 3/3
> Haste
> Whenever Risona deals combat damage to a player, if it doesn't have an indestructible counter on it, put an indestructible counter on it.
> Whenever combat damage is dealt to you, remove an indestructible counter from Risona.

**P014d** — for `saboteur` the engine would bring:
**Dragonlord Ojutai** {3}{W}{U} — Legendary Creature — Elder Dragon 5/4
> Flying
> Dragonlord Ojutai has hexproof as long as it's untapped.
> Whenever Dragonlord Ojutai deals combat damage to a player, look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

---

### C015
**Quistis Trepe** {2}{U} — Legendary Creature — Human Wizard 2/2
> Blue Magic — When Quistis Trepe enters, you may cast target instant or sorcery card from a graveyard, and mana of any type can be spent to cast that spell. If that spell would be put into a graveyard, exile it instead.

The engine says it looks for: `spells`, `mill`

**P015a** — for `spells` the engine would bring:
**Haunting Imitation** {2}{U} — Sorcery
> Each player reveals the top card of their library. For each creature card revealed this way, create a token that's a copy of that card, except it's 1/1, it's a Spirit in addition to its other types, and it has flying. If no creature cards were revealed this way, return Haunting Imitation to its owner's hand.

**P015b** — for `spells` the engine would bring:
**Absorb** {W}{U}{U} — Instant
> Counter target spell. You gain 3 life.

**P015c** — for `mill` the engine would bring:
**Organ Hoarder** {3}{U} — Creature — Zombie 3/2
> When this creature enters, look at the top three cards of your library, then put one of them into your hand and the rest into your graveyard.

**P015d** — for `mill` the engine would bring:
**Monstrous War-Leech** {3}{B} — Creature — Leech Horror */*
> Kicker {U} (You may pay an additional {U} as you cast this spell.)
> As this creature enters, if it was kicked, mill four cards. (To mill a card, put the top card of your library into your graveyard.)
> Monstrous War-Leech's power and toughness are each equal to the greatest mana value among cards in your graveyard.

---

### C016
**Thraben Foulbloods** {2}{B} — Creature — Zombie Dog 3/2
> Delirium — This creature gets +1/+1 and has menace as long as there are four or more card types among cards in your graveyard. (A creature with menace can't be blocked except by two or more creatures.)

The engine says it looks for: `graveyard`, `mill`, `discard`

**P016a** — for `discard` the engine would bring:
**Hallway Heckler // Vicious Verse** {2}{R} // {B/R} — Creature — Elemental Sorcerer // Sorcery 2/3
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> {T}, Discard a card: Draw a card. // Vicious Verse deals 1 damage to target opponent.

**P016b** — for `discard` the engine would bring:
**Undertaker** {1}{B} — Creature — Human Spellshaper 1/1
> {B}, {T}, Discard a card: Return target creature card from your graveyard to your hand.

**P016c** — for `mill` the engine would bring:
**Wick's Patrol** {4}{B}{B} — Creature — Rat Warlock 5/3
> When this creature enters, mill three cards. When you do, target creature an opponent controls gets -X/-X until end of turn, where X is the greatest mana value among cards in your graveyard.

**P016d** — for `mill` the engine would bring:
**Aven Heartstabber** {U}{B} — Creature — Bird Assassin 1/1
> Flying
> As long as there are five or more mana values among cards in your graveyard, this creature gets +2/+2 and has deathtouch.
> When this creature dies, mill two cards, then draw a card.

---

### C017
**Raging Battle Mouse** {1}{R} — Creature — Mouse 2/1
> The second spell you cast each turn costs {1} less to cast.
> Celebration — At the beginning of combat on your turn, if two or more nonland permanents entered the battlefield under your control this turn, target creature you control gets +1/+1 until end of turn.

The engine says it looks for: `spells`, `second-spell`, `tokens`

**P017a** — for `spells` the engine would bring:
**Energybending** {2} — Instant — Lesson
> Lands you control gain all basic land types until end of turn.
> Draw a card.

**P017b** — for `spells` the engine would bring:
**Bedevil** {B}{B}{R} — Instant
> Destroy target artifact, creature, or planeswalker.

**P017c** — for `tokens` the engine would bring:
**Titan Forge** {3} — Artifact
> {3}, {T}: Put a charge counter on this artifact.
> {T}, Remove three charge counters from this artifact: Create a 9/9 colorless Golem artifact creature token.

**P017d** — for `tokens` the engine would bring:
**Xira, the Golden Sting** {1}{B}{R}{G} — Legendary Creature — Insect Assassin 3/3
> Flying, haste
> Whenever Xira attacks, put an egg counter on another target creature without an egg counter on it. When that creature dies, if it has an egg counter on it, draw a card and create a 1/1 black Insect creature token with flying.

---

### C018
**Alpharael, Stonechosen** {3}{B}{B} — Legendary Creature — Human Cleric 3/3
> Ward—Discard a card at random.
> Void — Whenever Alpharael attacks, if a nonland permanent left the battlefield this turn or a spell was warped this turn, defending player loses half their life, rounded up.

The engine says it looks for: `sac-outlet`, `interaction`

**P018a** — for `sac-outlet` the engine would bring:
**Golgari Rotwurm** {3}{B}{G} — Creature — Zombie Wurm 5/4
> {B}, Sacrifice a creature: Target player loses 1 life.

**P018b** — for `sac-outlet` the engine would bring:
**Loot, the Anomaly** {2}{B} — Legendary Creature — Beast Horror -2/4
> If Loot's power is negative, he assigns combat damage as though his power were positive.
> Threshold — Sacrifice another creature or planeswalker: Loot gets -2/-0 until end of turn. Activate only if there are seven or more cards in your graveyard.

**P018c** — for `interaction` the engine would bring:
**Suicidal Charge** {3}{B}{R} — Enchantment
> Sacrifice this enchantment: Creatures your opponents control get -1/-1 until end of turn. Those creatures attack this turn if able.

**P018d** — for `interaction` the engine would bring:
**Multiply by Zero** {1}{B} — Instant
> Target creature has base power and toughness 0/0 until end of turn.

---

### C019
**Arabella, Abandoned Doll** {R}{W} — Legendary Artifact Creature — Toy 1/3
> Whenever Arabella attacks, it deals X damage to each opponent and you gain X life, where X is the number of creatures you control with power 2 or less.

The engine says it looks for: `tokens`, `has:creature+pow<=2`

**P019a** — for `tokens` the engine would bring:
**Raise the Alarm** {1}{W} — Instant
> Create two 1/1 white Soldier creature tokens.

**P019b** — for `tokens` the engine would bring:
**Zektar Shrine Expedition** {1}{R} — Enchantment
> Landfall — Whenever a land you control enters, you may put a quest counter on this enchantment.
> Remove three quest counters from this enchantment and sacrifice it: Create a 7/1 red Elemental creature token with trample and haste. Exile it at the beginning of the next end step.

**P019c** — for `has:creature+pow<=2` the engine would bring:
**Ceaseless Searblades** {3}{R} — Creature — Elemental Warrior 2/4
> Whenever you activate an ability of an Elemental, this creature gets +1/+0 until end of turn.

**P019d** — for `has:creature+pow<=2` the engine would bring:
**Rhox Veteran** {3}{W} — Creature — Rhino Soldier 2/4
> Battle cry (Whenever this creature attacks, each other attacking creature gets +1/+0 until end of turn.)
> Whenever this creature attacks, tap target creature an opponent controls.

---

### C020
**Baylen, the Haymaker** {R}{G}{W} — Legendary Creature — Rabbit Warrior 4/3
> Tap two untapped tokens you control: Add one mana of any color.
> Tap three untapped tokens you control: Draw a card.
> Tap four untapped tokens you control: Put three +1/+1 counters on Baylen. It gains trample until end of turn.

The engine says it looks for: `tokens`

**P020a** — for `tokens` the engine would bring:
**Myrsmith** {1}{W} — Creature — Human Artificer 2/1
> Whenever you cast an artifact spell, you may pay {1}. If you do, create a 1/1 colorless Myr artifact creature token.

**P020b** — for `tokens` the engine would bring:
**Elvish Promenade** {3}{G} — Kindred Sorcery — Elf
> Create a 1/1 green Elf Warrior creature token for each Elf you control.

---

### C121
**The Magic Mirror** {6}{U}{U}{U} — Legendary Artifact
> This spell costs {1} less to cast for each instant and sorcery card in your graveyard.
> You have no maximum hand size.
> At the beginning of your upkeep, put a knowledge counter on The Magic Mirror, then draw a card for each knowledge counter on The Magic Mirror.

The engine says it looks for: `graveyard`, `spells`

**P121a** — for `spells` the engine would bring:
**Ego Erasure** {2}{U} — Kindred Instant — Shapeshifter
> Changeling (This card is every creature type.)
> Creatures target player controls get -2/-0 and lose all creature types until end of turn.

**P121b** — for `spells` the engine would bring:
**Clutch of the Undercity** {1}{U}{U}{B} — Instant
> Return target permanent to its owner's hand. Its controller loses 3 life.
> Transmute {1}{U}{B} ({1}{U}{B}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

**P121c** — for `graveyard` the engine would bring:
**Seeker of Insight** {1}{U} — Creature — Human Wizard 1/3
> {T}: Draw a card, then discard a card. Activate only if you've cast a noncreature spell this turn.

**P121d** — for `graveyard` the engine would bring:
**Hazoret's Monument** {3} — Legendary Artifact
> Red creature spells you cast cost {1} less to cast.
> Whenever you cast a creature spell, you may discard a card. If you do, draw a card.

---

### C122
**Daredevil's Billy Club** {1}{R} — Artifact — Equipment
> When this Equipment enters, it deals 2 damage to any target and 1 damage to you.
> Equipped creature gets +1/+0 and has menace. (It can't be blocked except by two or more creatures.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

The engine says it looks for: `saboteur`

**P122a** — for `saboteur` the engine would bring:
**Rapacious One** {5}{R} — Creature — Eldrazi Drone 5/4
> Trample
> Whenever this creature deals combat damage to a player, create that many 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."

**P122b** — for `saboteur` the engine would bring:
**Jeskai Shrinekeeper** {2}{U}{R}{W} — Creature — Dragon 3/3
> Flying, haste
> Whenever this creature deals combat damage to a player, you gain 1 life and draw a card.

---

### C123
**Dawnhand Dissident** {B} — Creature — Elf Warlock 1/2
> {T}, Blight 1: Surveil 1.
> {T}, Blight 2: Exile target card from a graveyard.
> During your turn, you may cast creature spells from among cards you own exiled with this creature by removing three counters from among creatures you control in addition to paying their other costs.

The engine says it looks for: `counters`

**P123a** — for `counters` the engine would bring:
**Tizerus Charger** {2}{B} — Creature — Pegasus 3/2
> Escape—{4}{B}, Exile five other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
> This creature escapes with your choice of a +1/+1 counter or a flying counter on it.

**P123b** — for `counters` the engine would bring:
**Scurrilous Sentry** {3}{B} — Creature — Human Knight Rogue 2/3
> Menace
> Whenever this creature enters or attacks, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

---

### C124
**Feed the Pack** {5}{G} — Enchantment
> At the beginning of your end step, you may sacrifice a nontoken creature. If you do, create X 2/2 green Wolf creature tokens, where X is the sacrificed creature's toughness.

The engine says it looks for: `high-toughness`, `death-trigger`

**P124a** — for `high-toughness` the engine would bring:
**Towering Viewpoint** {2} — Artifact Creature — Wall 0/4
> Defender, reach
> Leap of Faith — {3}: Target creature gains flying until end of turn.

**P124b** — for `high-toughness` the engine would bring:
**Rydia, Summoner of Mist** {R}{G} — Legendary Creature — Human Shaman 1/2
> Landfall — Whenever a land you control enters, you may discard a card. If you do, draw a card.
> Summon — {X}, {T}: Return target Saga card with mana value X from your graveyard to the battlefield with a finality counter on it. It gains haste until end of turn. Activate only as a sorcery.

**P124c** — for `death-trigger` the engine would bring:
**Highland Game** {1}{G} — Creature — Elk 2/1
> When this creature dies, you gain 2 life.

**P124d** — for `death-trigger` the engine would bring:
**Core Prowler** {4} — Artifact Creature — Phyrexian Horror 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C125
**Tocasia's Welcome** {2}{W} — Enchantment
> Whenever one or more creatures you control with mana value 3 or less enter, draw a card. This ability triggers only once each turn.

The engine says it looks for: `has:creature+mv<=3`

**P125a** — for `has:creature+mv<=3` the engine would bring:
**Stockpiling Celebrant** {2}{W} — Creature — Dwarf Knight 3/2
> When this creature enters, you may return another target nonland permanent you control to its owner's hand. If you do, scry 2.

**P125b** — for `has:creature+mv<=3` the engine would bring:
**Halo Hopper** {3} — Artifact Creature — Frog 3/2
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)

---

### C126
**Consecrated by Blood** {2}{B}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 and has flying and "Sacrifice two other creatures: Regenerate this creature." (The next time the creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

The engine says it looks for: `saboteur`, `tokens`

**P126a** — for `tokens` the engine would bring:
**Salt Road Skirmish** {3}{B} — Sorcery
> Destroy target creature. Create two 1/1 red Warrior creature tokens. They gain haste until end of turn. Sacrifice them at the beginning of the next end step.

**P126b** — for `tokens` the engine would bring:
**Nested Shambler** {B} — Creature — Zombie 1/1
> When this creature dies, create X tapped 1/1 green Squirrel creature tokens, where X is this creature's power.

**P126c** — for `saboteur` the engine would bring:
**Lightning Skelemental** {B}{R}{R} — Creature — Elemental Skeleton 6/1
> Trample, haste
> Whenever this creature deals combat damage to a player, that player discards two cards.
> At the beginning of the end step, sacrifice this creature.

**P126d** — for `saboteur` the engine would bring:
**Drider** {4}{B} — Creature — Elf Spider 4/3
> Reach
> Whenever this creature deals combat damage to a player, create a 2/1 black Spider creature token with reach and menace.

---

### C127
**Glissa Sunslayer** {1}{B}{G} — Legendary Creature — Phyrexian Zombie Elf 3/3
> First strike, deathtouch
> Whenever Glissa Sunslayer deals combat damage to a player, choose one —
> • You draw a card and lose 1 life.
> • Destroy target enchantment.
> • Remove up to three counters from target permanent.

The engine says it looks for: `evasion-granting`

**P127a** — for `evasion-granting` the engine would bring:
**Smoke Bomb** {3} — Artifact
> Flash
> All creatures have shroud. (They can't be the targets of spells or abilities.)
> At the beginning of your upkeep, sacrifice this artifact. When you do, target creature you control can't be blocked this turn.

**P127b** — for `evasion-granting` the engine would bring:
**Traitor's Clutch** {4}{B} — Instant
> Target creature gets +1/+0, becomes black, and gains shadow until end of turn. (It can block or be blocked by only creatures with shadow.)
> Flashback {1}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C128
**Animation Module** {1} — Artifact
> Whenever one or more +1/+1 counters are put on a permanent you control, you may pay {1}. If you do, create a 1/1 colorless Servo artifact creature token.
> {3}, {T}: Choose a counter on target permanent or player. Give that permanent or player another counter of that kind.

The engine says it looks for: `counters`, `proliferate`

**P128a** — for `counters` the engine would bring:
**Placid Rottentail** {G} — Creature — Fungus Rabbit 1/1
> Vigilance
> {2}{G}, Exile this card from your graveyard: Put two +1/+1 counters on target creature. Activate only as a sorcery.

**P128b** — for `counters` the engine would bring:
**Knickknack Ouphe** {X}{G} — Creature — Ouphe 1/1
> This creature enters with X +1/+1 counters on it.
> When this creature enters, reveal the top X cards of your library. You may put any number of Aura cards with mana value X or less from among them onto the battlefield. Then put all cards revealed this way that weren't put onto the battlefield on the bottom of your library in a random order.

**P128c** — for `proliferate` the engine would bring:
**Carnivorous Canopy** {2}{G} — Sorcery
> Destroy target artifact, enchantment, or creature with flying. If that permanent's mana value was 3 or less, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P128d** — for `proliferate` the engine would bring:
**Scheming Aspirant** {1}{B} — Creature — Phyrexian Advisor 1/3
> Whenever you proliferate, each opponent loses 2 life and you gain 2 life.

---

### C129
**Michelangelo, Improviser** {3}{G} — Legendary Creature — Mutant Ninja Turtle 4/4
> Sneak {2}{G}{G} (You may cast this spell for {2}{G}{G} if you also return an unblocked attacker you control to hand during the declare blockers step. He enters tapped and attacking.)
> Whenever Michelangelo deals combat damage to a player, you may put a creature card and/or a land card from your hand onto the battlefield.

The engine says it looks for: `evasion-granting`

**P129a** — for `evasion-granting` the engine would bring:
**Kitesail** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has flying.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P129b** — for `evasion-granting` the engine would bring:
**Wings of Hubris** {2} — Artifact — Equipment
> Equipped creature has flying.
> Sacrifice this Equipment: Equipped creature can't be blocked this turn. Sacrifice it at the beginning of the next end step.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C130
**Infinite Guideline Station** {W}{U}{B}{R}{G} — Legendary Artifact — Spacecraft 7/15
> When Infinite Guideline Station enters, create a tapped 2/2 colorless Robot artifact creature token for each multicolored permanent you control.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 12+.)
> 12+ | Flying
> Whenever Infinite Guideline Station attacks, draw a card for each multicolored permanent you control.

The engine says it looks for: `gold`

**P130a** — for `gold` the engine would bring:
**Riders of Rohan** {3}{R}{W} — Creature — Human Knight 4/4
> When this creature enters, create two 2/2 red Human Knight creature tokens with trample and haste.
> Dash {4}{R}{W} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

**P130b** — for `gold` the engine would bring:
**Joraga Auxiliary** {1}{G}{W} — Creature — Elf Soldier Ally 2/3
> {4}{G}{W}: Support 2. (Put a +1/+1 counter on each of up to two other target creatures.)

---

### C131
**Gravewaker** {4}{B}{B} — Creature — Bird Spirit 5/5
> Flying (This creature can't be blocked except by creatures with flying or reach.)
> {5}{B}{B}: Return target creature card from your graveyard to the battlefield tapped.

The engine says it looks for: `mill`, `discard`

**P131a** — for `discard` the engine would bring:
**Skirk Ridge Exhumer** {1}{B} — Creature — Zombie Spellshaper 1/1
> {B}, {T}, Discard a card: Create a 1/1 black Zombie Goblin creature token named Festering Goblin. It has "When this token dies, target creature gets -1/-1 until end of turn."

**P131b** — for `discard` the engine would bring:
**Toluz, Clever Conductor** {W/U}{U}{U/B} — Legendary Creature — Human Rogue 3/1
> When Toluz enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> Whenever you discard one or more cards, exile them from your graveyard.
> When Toluz dies, put the cards exiled with it into their owner's hand.

**P131c** — for `mill` the engine would bring:
**Doombot Harbinger** {2}{B} — Artifact Creature — Robot Villain 2/1
> Flying
> When this creature enters, you may mill four cards. (You may put the top four cards of your library into your graveyard.)
> When this creature dies, you may exile this card. When you do, return target creature card from your graveyard to your hand.

**P131d** — for `mill` the engine would bring:
**Zask, Skittering Swarmlord** {3}{G}{G} — Legendary Creature — Insect 5/5
> You may play lands and cast Insect spells from your graveyard.
> Whenever another Insect you control dies, put it on the bottom of its owner's library, then mill two cards. (Put the top two cards of your library into your graveyard.)
> {1}{B/G}: Target Insect gets +1/+0 and gains deathtouch until end of turn. ({B/G} can be paid with either {B} or {G}.)

---

### C132
**Sky Scourer** {1}{B} — Creature — Eldrazi Drone 1/2
> Devoid (This card has no color.)
> Flying
> Whenever you cast a colorless spell, this creature gets +1/+0 until end of turn.

The engine says it looks for: `colorless`

**P132a** — for `colorless` the engine would bring:
**Biblioplex Tomekeeper** {4} — Artifact Creature — Construct 3/4
> When this creature enters, choose up to one —
> • Target creature becomes prepared. (Only creatures with prepare spells can become prepared.)
> • Target creature becomes unprepared.

**P132b** — for `colorless` the engine would bring:
**Sol Ring** {1} — Artifact
> {T}: Add {C}{C}.

---

### C133
**Glacial Dragonhunt** {U}{R} — Sorcery
> Draw a card, then you may discard a card. When you discard a nonland card this way, Glacial Dragonhunt deals 3 damage to target creature.
> Harmonize {4}{U}{R} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

The engine says it looks for: `discard`, `mill`, `graveyard-ability`

**P133a** — for `graveyard-ability` the engine would bring:
**Expendable Lackey** {U} — Creature — Human Citizen 1/1
> {1}{U}, Exile this card from your graveyard: Create a 1/1 blue Fish creature token with "This token can't be blocked." Activate only as a sorcery.

**P133b** — for `graveyard-ability` the engine would bring:
**Conflagrate** {X}{X}{R} — Sorcery
> Conflagrate deals X damage divided as you choose among any number of targets.
> Flashback—{R}{R}, Discard X cards. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P133c** — for `mill` the engine would bring:
**Scattered Thoughts** {3}{U} — Instant
> Look at the top four cards of your library. Put two of those cards into your hand and the rest into your graveyard.

**P133d** — for `mill` the engine would bring:
**Theorix Charm** {U}{B} — Instant
> Choose one —
> • Counter target noncreature spell unless its controller pays {2}.
> • Target creature gets -2/-2 until end of turn.
> • Mill three cards, then draw a card. (To mill three cards, put the top three cards of your library into your graveyard.)

---

### C134
**Firebender Ascension** {1}{R} — Enchantment
> When this enchantment enters, create a 2/2 red Soldier creature token with firebending 1.
> Whenever a creature you control attacking causes a triggered ability of that creature to trigger, put a quest counter on this enchantment. Then if it has four or more quest counters on it, you may copy that ability. You may choose new targets for the copy.

The engine says it looks for: `attack-trigger`

**P134a** — for `attack-trigger` the engine would bring:
**Queen Brahne** {2}{R} — Legendary Creature — Human Noble 2/1
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever Queen Brahne attacks, create a 0/1 black Wizard creature token with "Whenever you cast a noncreature spell, this token deals 1 damage to each opponent."

**P134b** — for `attack-trigger` the engine would bring:
**Ty Lee, Artful Acrobat** {2}{R} — Legendary Creature — Human Performer 3/2
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever Ty Lee attacks, you may pay {1}. When you do, target creature can't block this turn.

---

### C135
**Vohar, Vodalian Desecrator** {U}{B} — Legendary Creature — Phyrexian Merfolk Wizard 1/2
> {T}: Draw a card, then discard a card. If you discarded an instant or sorcery card this way, each opponent loses 1 life and you gain 1 life.
> {2}, Sacrifice Vohar: You may cast target instant or sorcery card from your graveyard this turn. If that spell would be put into your graveyard, exile it instead. Activate only as a sorcery.

The engine says it looks for: `spells`, `graveyard-ability`

**P135a** — for `graveyard-ability` the engine would bring:
**Daniels, Temporal Agent** {2}{B/G}{B/G} — Legendary Creature — Human Advisor 3/1
> When Daniels enters, return target creature card from your graveyard to your hand.
> {2}, Put this card from your graveyard on the bottom of your library: You gain 2 life.

**P135b** — for `graveyard-ability` the engine would bring:
**Glitch Ghost Surveyor** {2}{U} — Creature — Spirit Scout 2/2
> Flying
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — {3}, Exile this card from your graveyard: Draw a card.

**P135c** — for `spells` the engine would bring:
**Ertai's Scorn** {1}{U}{U} — Instant
> This spell costs {U} less to cast if an opponent cast two or more spells this turn.
> Counter target spell.

**P135d** — for `spells` the engine would bring:
**Skulduggery** {B} — Instant
> Until end of turn, target creature you control gets +1/+1 and target creature an opponent controls gets -1/-1.

---

### C136
**Sumala Sentry** {G}{W} — Creature — Elf Archer 1/3
> Reach
> Whenever a face-down permanent you control is turned face up, put a +1/+1 counter on it and a +1/+1 counter on this creature.

The engine says it looks for: `morph`

**P136a** — for `morph` the engine would bring:
**War Behemoth** {5}{W} — Creature — Beast 3/6
> Morph {4}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P136b** — for `morph` the engine would bring:
**Essence of Antiquity** {3}{W}{W} — Artifact Creature — Golem 1/10
> Disguise {2}{W} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
> When this creature is turned face up, creatures you control gain hexproof until end of turn. Untap them.

---

### C137
**Tetzin, Gnome Champion // The Golden-Gear Colossus** {U}{R}{W} — Legendary Artifact Creature — Gnome // Legendary Artifact Creature — Gnome 2/2
> Whenever Tetzin or another double-faced artifact you control enters, mill three cards. You may put an artifact card from among them into your hand.
> Craft with six artifacts {4} ({4}, Exile this artifact, Exile the six from among other permanents you control and/or cards from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Vigilance, trample
> Whenever The Golden-Gear Colossus enters or attacks, transform up to one other target double-faced artifact you control. Create two 1/1 colorless Gnome artifact creature tokens.

The engine says it looks for: `artifacts`, `graveyard`

**P137a** — for `graveyard` the engine would bring:
**Ultimecia, Time Sorceress // Ultimecia, Omnipotent** {3}{U}{B} — Legendary Creature — Human Warlock // Legendary Creature — Nightmare Warlock 4/5
> Whenever Ultimecia enters or attacks, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> At the beginning of your end step, you may pay {4}{U}{U}{B}{B} and exile eight cards from your graveyard. If you do, transform Ultimecia. // Menace (This creature can't be blocked except by two or more creatures.)
> Time Compression — When this creature transforms into Ultimecia, Omnipotent, take an extra turn after this one.

**P137b** — for `graveyard` the engine would bring:
**Gristle Glutton** {1}{R} — Creature — Goblin Scout 1/3
> {T}, Blight 1: Discard a card. If you do, draw a card. (To blight 1, put a -1/-1 counter on a creature you control.)

**P137c** — for `artifacts` the engine would bring:
**Rock Soldiers** {3}{R} — Artifact Creature — Elemental Soldier 4/3
> When this creature enters, destroy up to one target noncreature artifact.

**P137d** — for `artifacts` the engine would bring:
**Cogwork Wrestler** {U} — Artifact Creature — Gnome 1/2
> Flash
> When this creature enters, target creature an opponent controls gets -2/-0 until end of turn.

---

### C138
**Sydri, Galvanic Genius** {W}{U}{B} — Legendary Creature — Human Artificer 2/2
> {U}: Target noncreature artifact becomes an artifact creature with power and toughness each equal to its mana value until end of turn.
> {W}{B}: Target artifact creature gains deathtouch and lifelink until end of turn.

The engine says it looks for: `artifacts`

**P138a** — for `artifacts` the engine would bring:
**Conjurer's Bauble** {1} — Artifact
> {T}, Sacrifice this artifact: Put up to one target card from your graveyard on the bottom of your library. Draw a card.

**P138b** — for `artifacts` the engine would bring:
**Nuisance Engine** {3} — Artifact
> {2}, {T}: Create a 0/1 colorless Pest artifact creature token.

---

### C139
**Grim Physician** {B} — Creature — Zombie 1/1
> When this creature dies, target creature an opponent controls gets -1/-1 until end of turn.

The engine says it looks for: `sac-outlet`

**P139a** — for `sac-outlet` the engine would bring:
**Mutual Destruction** {B} — Sorcery
> This spell has flash as long as you control a permanent with flash.
> As an additional cost to cast this spell, sacrifice a creature.
> Destroy target creature.

**P139b** — for `sac-outlet` the engine would bring:
**Morkrut Behemoth** {4}{B} — Creature — Zombie Giant 7/6
> As an additional cost to cast this spell, sacrifice a creature or pay {1}{B}.
> Menace (This creature can't be blocked except by two or more creatures.)

---

### C140
**Strongarm Monk** {4}{W} — Creature — Human Monk 3/3
> Whenever you cast a noncreature spell, creatures you control get +1/+1 until end of turn.

The engine says it looks for: `noncreature`

**P140a** — for `noncreature` the engine would bring:
**The Wanderer** {3}{W} — Legendary Planeswalker
> Prevent all noncombat damage that would be dealt to you and other permanents you control.
> −2: Exile target creature with power 4 or greater.

**P140b** — for `noncreature` the engine would bring:
**Pure Energy** {1}{W} — Sorcery
> Distribute two +1/+1 counters among one or two target creatures.
> Beam me up {2}{W} (You may cast this card from your graveyard for {2}{W} if you also return a creature you control to its owner's hand. Then exile this spell.)

---

### C141
**Siege Modification** {1}{R}{R} — Enchantment — Aura
> Enchant creature or Vehicle
> As long as enchanted permanent is a Vehicle, it's a creature in addition to its other types.
> Enchanted creature gets +3/+0 and has first strike.

The engine says it looks for: `vehicles`

**P141a** — for `vehicles` the engine would bring:
**Demolition Stomper** {6} — Artifact — Vehicle 10/7
> This Vehicle can't be blocked by creatures with power 2 or less.
> Crew 5 (Tap any number of creatures you control with total power 5 or more: This Vehicle becomes an artifact creature until end of turn.)

**P141b** — for `vehicles` the engine would bring:
**Ribskiff** {4} — Artifact — Vehicle 4/4
> Toxic 2 (Players dealt combat damage by this creature also get two poison counters.)
> When this Vehicle enters, draw a card.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C142
**Longtusk Cub** {1}{G} — Creature — Cat 2/2
> Whenever this creature deals combat damage to a player, you get {E}{E} (two energy counters).
> Pay {E}{E}: Put a +1/+1 counter on this creature.

The engine says it looks for: `evasion-granting`, `energy`

**P142a** — for `evasion-granting` the engine would bring:
**Doorman** {1}{G} — Legendary Creature — Mutant Hero 2/3
> {T}: Until end of turn, target creature can't be blocked by creatures with power 2 or less and/or Walls.

**P142b** — for `evasion-granting` the engine would bring:
**Favor of the Overbeing** {1}{G/U} — Enchantment — Aura
> Enchant creature
> As long as enchanted creature is green, it gets +1/+1 and has vigilance.
> As long as enchanted creature is blue, it gets +1/+1 and has flying.

**P142c** — for `energy` the engine would bring:
**Primal Prayers** {2}{G}{G} — Enchantment
> When this enchantment enters, you get {E}{E} (two energy counters).
> You may cast creature spells with mana value 3 or less by paying {E} rather than paying their mana costs. If you cast a spell this way, you may cast it as though it had flash.

**P142d** — for `energy` the engine would bring:
**Attune with Aether** {G} — Sorcery
> Search your library for a basic land card, reveal it, put it into your hand, then shuffle. You get {E}{E} (two energy counters).

---

### C143
**Dreadful as the Storm** {2}{U} — Instant
> Target creature has base power and toughness 5/5 until end of turn. The Ring tempts you.

The engine says it looks for: `ring`

**P143a** — for `ring` the engine would bring:
**Gandalf, Friend of the Shire** {3}{U} — Legendary Creature — Avatar Wizard 2/4
> Flash
> You may cast sorcery spells as though they had flash.
> Whenever the Ring tempts you, if you chose a creature other than Gandalf as your Ring-bearer, draw a card.

**P143b** — for `ring` the engine would bring:
**Ringsight** {1}{U}{B} — Sorcery
> The Ring tempts you. Search your library for a card that shares a color with a legendary creature you control, reveal it, put it into your hand, then shuffle.

---

### C144
**Iron-Fist Pulverizer** {4}{R} — Creature — Giant Warrior 4/5
> Reach
> Whenever you cast your second spell each turn, this creature deals 2 damage to target opponent. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

The engine says it looks for: `second-spell`

**P144a** — for `second-spell` the engine would bring:
**Furious Resistance** {R} — Instant
> Target blocking creature gets +3/+0 and gains first strike until end of turn.

**P144b** — for `second-spell` the engine would bring:
**Savage Twister** {X}{R}{G} — Sorcery
> Savage Twister deals X damage to each creature.

---

### C145
**Brainstealer Dragon** {5}{B}{B} — Creature — Dragon Horror 6/6
> Flying
> At the beginning of your end step, exile the top card of each opponent's library. You may play those cards for as long as they remain exiled. If you cast a spell this way, you may spend mana as though it were mana of any color to cast it.
> Whenever a nonland permanent an opponent owns enters the battlefield under your control, they lose life equal to its mana value.

The engine says it looks for: `steal`

**P145a** — for `steal` the engine would bring:
**In Thrall to the Pit** {3}{R} — Sorcery
> Kicker {2}{B} (You may pay an additional {2}{B} as you cast this spell.)
> Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. If this spell was kicked, sacrifice that creature at the beginning of the next end step.

**P145b** — for `steal` the engine would bring:
**Sliver Overlord** {W}{U}{B}{R}{G} — Legendary Creature — Sliver Mutant 7/7
> {3}: Search your library for a Sliver card, reveal that card, put it into your hand, then shuffle.
> {3}: Gain control of target Sliver. (This effect lasts indefinitely.)

---

### C146
**Moonsnare Specialist** {3}{U} — Creature — Human Ninja 2/2
> Ninjutsu {2}{U} ({2}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> When this creature enters, return up to one target creature to its owner's hand.

The engine says it looks for: `etb`, `fliers`

**P146a** — for `fliers` the engine would bring:
**Glamer Spinners** {4}{W/U} — Creature — Faerie Wizard 2/4
> Flash
> Flying
> When this creature enters, attach all Auras enchanting target permanent to another permanent with the same controller.

**P146b** — for `fliers` the engine would bring:
**Valkyrie Aerial Unit** {5}{U}{U} — Artifact Creature — Construct 5/4
> Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
> Flying
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P146c** — for `etb` the engine would bring:
**Floodpits Drowner** {1}{U} — Creature — Merfolk 2/1
> Flash
> Vigilance
> When this creature enters, tap target creature an opponent controls and put a stun counter on it.
> {1}{U}, {T}: Shuffle this creature and target creature with a stun counter on it into their owners' libraries.

**P146d** — for `etb` the engine would bring:
**Subcommander T'Pol** {2}{U} — Legendary Creature — Vulcan Scientist 3/1
> Flash
> When Subcommander T'Pol enters, choose one —
> • Counter target activated or triggered ability.
> • Tap up to one target artifact or creature. Put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

---

### C147
**Wanda's Vision** {3}{R}{R} — Enchantment
> Whenever you cast your second spell each turn, exile cards from the top of your library until you exile a nonland card. You may cast that card without paying its mana cost.

The engine says it looks for: `second-spell`

**P147a** — for `second-spell` the engine would bring:
**Wrenn's Resolve** {1}{R} — Sorcery
> Exile the top two cards of your library. Until the end of your next turn, you may play those cards.

**P147b** — for `second-spell` the engine would bring:
**Quick Draw** {R} — Instant
> Target creature you control gets +1/+1 and gains first strike until end of turn. Creatures target opponent controls lose first strike and double strike until end of turn.

---

### C148
**Rimefeather Owl** {5}{U}{U} — Snow Creature — Bird */*
> Flying
> Rimefeather Owl's power and toughness are each equal to the number of snow permanents on the battlefield.
> {1}{S}: Put an ice counter on target permanent.
> Permanents with ice counters on them are snow.

The engine says it looks for: `snow`, `has:land+snow`, `has:permanent+snow`

**P148a** — for `has:permanent+snow` the engine would bring:
**Arcum's Astrolabe** {S} — Snow Artifact
> ({S} can be paid with one mana from a snow source.)
> When this artifact enters, draw a card.
> {1}, {T}: Add one mana of any color.

**P148b** — for `has:permanent+snow` the engine would bring:
**Narfi, Betrayer King** {3}{U}{B} — Legendary Snow Creature — Zombie Wizard 4/3
> Other snow and Zombie creatures you control get +1/+1.
> {S}{S}{S}: Return this card from your graveyard to the battlefield tapped. ({S} can be paid with one mana from a snow source.)

**P148c** — for `snow` the engine would bring:
**Narfi, Betrayer King** {3}{U}{B} — Legendary Snow Creature — Zombie Wizard 4/3
> Other snow and Zombie creatures you control get +1/+1.
> {S}{S}{S}: Return this card from your graveyard to the battlefield tapped. ({S} can be paid with one mana from a snow source.)

**P148d** — for `snow` the engine would bring:
**Winter's Rest** {1}{U} — Snow Enchantment — Aura
> Enchant creature
> When this Aura enters, tap enchanted creature.
> As long as you control another snow permanent, enchanted creature doesn't untap during its controller's untap step.

---

### C149
**Jace, Cunning Castaway** {1}{U}{U} — Legendary Planeswalker — Jace
> +1: Whenever one or more creatures you control deal combat damage to a player this turn, draw a card, then discard a card.
> −2: Create a 2/2 blue Illusion creature token with "When this token becomes the target of a spell, sacrifice it."
> −5: Create two tokens that are copies of Jace, except they're not legendary.

The engine says it looks for: `graveyard-ability`

**P149a** — for `graveyard-ability` the engine would bring:
**Dihada's Ploy** {1}{U}{B} — Instant
> Draw two cards, then discard a card. You gain life equal to the number of cards you've discarded this turn.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P149b** — for `graveyard-ability` the engine would bring:
**Wonder** {3}{U} — Creature — Incarnation 2/2
> Flying
> As long as this card is in your graveyard and you control an Island, creatures you control have flying.

---

### C150
**Diminisher Witch** {2}{U} — Creature — Human Warlock 3/2
> Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
> When this creature enters, if it was bargained, create a Cursed Role token attached to target creature an opponent controls. (If you control another Role on it, put that one into the graveyard. Enchanted creature is 1/1.)

The engine says it looks for: `sacrifice`, `tokens`, `artifacts`, `enchantments`

**P150a** — for `sacrifice` the engine would bring:
**Aerie Worshippers** {3}{U} — Creature — Human Cleric 2/4
> Inspired — Whenever this creature becomes untapped, you may pay {2}{U}. If you do, create a 2/2 blue Bird enchantment creature token with flying.

**P150b** — for `sacrifice` the engine would bring:
**Erdwal Illuminator** {1}{U} — Creature — Spirit 1/3
> Flying
> Whenever you investigate for the first time each turn, investigate an additional time.

**P150c** — for `tokens` the engine would bring:
**Fuss // Bother** {2}{R/W} // {4}{W/U}{W/U} — Instant // Sorcery
> Put a +1/+1 counter on each attacking creature you control. // Create three 1/1 colorless Thopter artifact creature tokens with flying. Surveil 2.

**P150d** — for `tokens` the engine would bring:
**Long Lake Nuisance** {3}{U} — Creature — Bird 3/1
> Flying
> When this creature enters, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

---

### C151
**Fetid Gargantua** {4}{B} — Creature — Horror 4/4
> {2}{B}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)
> Whenever one or more +1/+1 counters are put on this creature, you may draw two cards. If you do, you lose 2 life.

The engine says it looks for: `counter-giver`, `proliferate`

**P151a** — for `proliferate` the engine would bring:
**Scheming Aspirant** {1}{B} — Creature — Phyrexian Advisor 1/3
> Whenever you proliferate, each opponent loses 2 life and you gain 2 life.

**P151b** — for `proliferate` the engine would bring:
**Contagion Clasp** {2} — Artifact
> When this artifact enters, put a -1/-1 counter on target creature.
> {4}, {T}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P151c** — for `counter-giver` the engine would bring:
**Extruder** {4} — Artifact Creature — Juggernaut 4/3
> Echo {4} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
> Sacrifice an artifact: Put a +1/+1 counter on target creature.

**P151d** — for `counter-giver` the engine would bring:
**Cruel Sadist** {B} — Creature — Human Assassin 1/1
> {B}, {T}, Pay 1 life: Put a +1/+1 counter on this creature.
> {2}{B}, {T}, Remove X +1/+1 counters from this creature: It deals X damage to target creature.

---

### C152
**Mazzy, Truesword Paladin** {1}{R}{G}{W} — Legendary Creature — Halfling Knight 3/4
> Whenever an enchanted creature attacks one of your opponents, it gets +2/+0 and gains trample until end of turn.
> Whenever an Aura you control is put into your graveyard from the battlefield, exile it. Until the end of your next turn, you may cast that card.

The engine says it looks for: `auras`

**P152a** — for `auras` the engine would bring:
**Find the Path** {2}{G} — Enchantment — Aura
> Enchant land
> When this Aura enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> Enchanted land has "{T}: Add {G}{G}."

**P152b** — for `auras` the engine would bring:
**Fists of the Demigod** {1}{B/R} — Enchantment — Aura
> Enchant creature
> As long as enchanted creature is black, it gets +1/+1 and has wither. (It deals damage to creatures in the form of -1/-1 counters.)
> As long as enchanted creature is red, it gets +1/+1 and has first strike.

---

### C153
**Ruthless Radrat** {1}{B}{B} — Creature — Rat Mutant 2/2
> Squad—Exile four cards from your graveyard. (As an additional cost to cast this spell, you may pay its squad cost any number of times. When this creature enters, create that many tokens that are copies of it.)
> Menace (This creature can't be blocked except by two or more creatures.)

The engine says it looks for: `graveyard`, `mill`

**P153a** — for `graveyard` the engine would bring:
**Coastal Bulwark** {2} — Artifact Creature — Wall 1/3
> Defender
> This creature gets +2/+0 as long as you control an Island.
> {2}, {T}: Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

**P153b** — for `graveyard` the engine would bring:
**Tricorder** {1} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Whenever equipped creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P153c** — for `mill` the engine would bring:
**Bitter Revelation** {3}{B} — Sorcery
> Look at the top four cards of your library. Put two of them into your hand and the rest into your graveyard. You lose 2 life.

**P153d** — for `mill` the engine would bring:
**Ransack the Lab** {1}{B} — Sorcery
> Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

---

### C154
**Nimble-Blade Khenra** {1}{R} — Creature — Jackal Warrior 1/3
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)

The engine says it looks for: `noncreature`

**P154a** — for `noncreature` the engine would bring:
**Burn Bright** {2}{R} — Instant
> Creatures you control get +2/+0 until end of turn.

**P154b** — for `noncreature` the engine would bring:
**Haunted Screen** {3} — Artifact
> {T}: Add {W} or {B}.
> {T}, Pay 1 life: Add {G}, {U}, or {R}.
> {7}: Put seven +1/+1 counters on this artifact. It becomes a 0/0 Spirit creature in addition to its other types. Activate only once.

---

### C155
**Mindreaver** {U}{U} — Creature — Human Wizard 2/1
> Heroic — Whenever you cast a spell that targets this creature, exile the top three cards of target player's library.
> {U}{U}, Sacrifice this creature: Counter target spell with the same name as a card exiled with this creature.

The engine says it looks for: `heroic`

**P155a** — for `heroic` the engine would bring:
**Fae Flight** {1}{U} — Enchantment — Aura
> Flash
> Enchant creature
> When this Aura enters, enchanted creature gains hexproof until end of turn.
> Enchanted creature gets +1/+0 and has flying.

**P155b** — for `heroic` the engine would bring:
**Hypervolt Grasp** {2}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature has "{T}: This creature deals 1 damage to any target."
> {1}{U}: Return this Aura to its owner's hand.

---

### C156
**Kitsa, Otterball Elite** {1}{U} — Legendary Creature — Otter Wizard 1/3
> Vigilance
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> {T}: Draw a card, then discard a card.
> {2}, {T}: Copy target instant or sorcery spell you control. You may choose new targets for the copy. Activate only if Kitsa's power is 3 or greater.

The engine says it looks for: `spells`, `graveyard-ability`

**P156a** — for `graveyard-ability` the engine would bring:
**Momentary Blink** {1}{W} — Instant
> Exile target creature you control, then return it to the battlefield under its owner's control.
> Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P156b** — for `graveyard-ability` the engine would bring:
**Self-Reflection** {4}{U}{U} — Sorcery
> Create a token that's a copy of target creature you control.
> Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P156c** — for `spells` the engine would bring:
**Protect // Serve** {2}{W} // {1}{U} — Instant // Instant
> Target creature gets +2/+4 until end of turn.
> Fuse (You may cast one or both halves of this card from your hand.) // Target creature gets -6/-0 until end of turn.
> Fuse (You may cast one or both halves of this card from your hand.)

**P156d** — for `spells` the engine would bring:
**Saw It Coming** {1}{U}{U} — Instant
> Counter target spell.
> Foretell {1}{U} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

---

### C157
**Winter, Cynical Opportunist** {2}{B}{G} — Legendary Creature — Human Warlock 2/5
> Deathtouch
> Whenever Winter attacks, mill three cards.
> Delirium — At the beginning of your end step, you may exile any number of cards from your graveyard with four or more card types among them. If you do, put a permanent card from among them onto the battlefield with a finality counter on it.

The engine says it looks for: `mill`

**P157a** — for `mill` the engine would bring:
**Shadow Prophecy** {2}{B} — Instant
> Domain — Look at the top X cards of your library, where X is the number of basic land types among lands you control. Put up to two of them into your hand and the rest into your graveyard. You lose 2 life.

**P157b** — for `mill` the engine would bring:
**Tymaret Calls the Dead** {2}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I, II — Mill three cards. Then you may exile a creature or enchantment card from your graveyard. If you do, create a 2/2 black Zombie creature token.
> III — You gain X life and scry X, where X is the number of Zombies you control.

---

### C158
**Bearer of Memory** {2}{G} — Enchantment Creature — Human Monk 3/2
> {5}{G}: Put a +1/+1 counter on target enchantment creature. It gains trample until end of turn.

The engine says it looks for: `has:enchantment+creature`

**P158a** — for `has:enchantment+creature` the engine would bring:
**Greater Tanuki** {4}{G}{G} — Enchantment Creature — Dog 6/5
> Trample
> Channel — {2}{G}, Discard this card: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

**P158b** — for `has:enchantment+creature` the engine would bring:
**Fang of Shigeki** {G} — Enchantment Creature — Snake Ninja 1/1
> Deathtouch

---

### C159
**Soulblade Corrupter** {4}{B} — Creature — Human Warrior 3/3
> Partner with Soulblade Renewer (When this creature enters, target player may put Soulblade Renewer into their hand from their library, then shuffle.)
> Deathtouch
> Whenever a creature with a +1/+1 counter on it attacks one of your opponents, that creature gains deathtouch until end of turn.

The engine says it looks for: `counters`, `card:Soulblade_Renewer`

**P159a** — for `counters` the engine would bring:
**Recon Craft Theta** {4} — Artifact — Vehicle 4/4
> Flying
> When this Vehicle enters, create a 0/0 blue Alien creature token. Put a +1/+1 counter on it.
> Whenever this Vehicle attacks, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Crew 2

**P159b** — for `counters` the engine would bring:
**Extruder** {4} — Artifact Creature — Juggernaut 4/3
> Echo {4} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
> Sacrifice an artifact: Put a +1/+1 counter on target creature.

**P159c** — for `card:Soulblade_Renewer` the engine would bring:
**Soulblade Renewer** {4}{G} — Creature — Elf Warrior 2/2
> Partner with Soulblade Corrupter (When this creature enters, target player may put Soulblade Corrupter into their hand from their library, then shuffle.)
> When this creature enters, support 2. (Put a +1/+1 counter on each of up to two other target creatures.)

---

### C160
**Assaultron Dominator** {1}{R} — Artifact Creature — Robot 2/2
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever an artifact creature you control attacks, you may pay {E}. If you do, put your choice of a +1/+1, first strike, or trample counter on that creature.

The engine says it looks for: `has:artifact+creature`, `energy`

**P160a** — for `energy` the engine would bring:
**Dr. Madison Li** {U}{R}{W} — Legendary Creature — Human Scientist 2/3
> Whenever you cast an artifact spell, you get {E} (an energy counter).
> {T}, Pay {E}: Target creature gets +1/+0 and gains trample and haste until end of turn.
> {T}, Pay {E}{E}{E}: Draw a card.
> {T}, Pay {E}{E}{E}{E}{E}: Return target artifact card from your graveyard to the battlefield tapped.

**P160b** — for `energy` the engine would bring:
**Scrapper Champion** {3}{R} — Creature — Human Artificer 2/2
> Double strike (This creature deals both first-strike and regular combat damage.)
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, put a +1/+1 counter on it.

**P160c** — for `has:artifact+creature` the engine would bring:
**Pierce Strider** {4} — Artifact Creature — Phyrexian Construct 3/3
> When this creature enters, target opponent loses 3 life.

**P160d** — for `has:artifact+creature` the engine would bring:
**Clockwork Condor** {4} — Artifact Creature — Bird 0/0
> Flying
> This creature enters with three +1/+1 counters on it.
> Whenever this creature attacks or blocks, remove a +1/+1 counter from it at end of combat.

---

### C161
**Shimmerwing Chimera** {3}{U} — Enchantment Creature — Chimera 3/2
> Flying
> At the beginning of your upkeep, return up to one other target enchantment you control to its owner's hand.

The engine says it looks for: `enchantments`, `etb`

**P161a** — for `etb` the engine would bring:
**Thaumaturge's Familiar** {3} — Artifact Creature — Bird 1/3
> Flying
> When this creature enters, scry 1.

**P161b** — for `etb` the engine would bring:
**Sidisi's Faithful** {U} — Creature — Snake Wizard 0/4
> Exploit (When this creature enters, you may sacrifice a creature.)
> When this creature exploits a creature, return target creature to its owner's hand.

**P161c** — for `enchantments` the engine would bring:
**Noggle the Mind** {1}{U} — Enchantment — Aura
> Flash
> Enchant creature
> Enchanted creature loses all abilities and is a colorless Noggle with base power and toughness 1/1. (It loses all colors and all other creature types.)

**P161d** — for `enchantments` the engine would bring:
**Sinking Feeling** {2}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature doesn't untap during its controller's untap step.
> Enchanted creature has "{1}, Put a -1/-1 counter on this creature: Untap this creature."

---

### C162
**Last March of the Ents** {6}{G}{G} — Sorcery
> This spell can't be countered.
> Draw cards equal to the greatest toughness among creatures you control, then put any number of creature cards from your hand onto the battlefield.

The engine says it looks for: `high-toughness`

**P162a** — for `high-toughness` the engine would bring:
**Juniper Order Ranger** {3}{G}{W} — Creature — Human Knight Ranger 2/4
> Whenever another creature you control enters, put a +1/+1 counter on that creature and a +1/+1 counter on this creature.

**P162b** — for `high-toughness` the engine would bring:
**Diamond Mare** {2} — Artifact Creature — Horse 1/3
> As this creature enters, choose a color.
> Whenever you cast a spell of the chosen color, you gain 1 life.

---

### C163
**Remember the Fallen** {2}{W} — Sorcery
> Choose one or both —
> • Return target creature card from your graveyard to your hand.
> • Return target artifact card from your graveyard to your hand.

The engine says it looks for: `mill`, `discard`, `artifacts`

**P163a** — for `artifacts` the engine would bring:
**Obsidian Battle-Axe** {3} — Kindred Artifact — Warrior Equipment
> Equipped creature gets +2/+1 and has haste.
> Whenever a Warrior creature enters, you may attach this Equipment to it.
> Equip {3}

**P163b** — for `artifacts` the engine would bring:
**Nightmare Lash** {4} — Artifact — Equipment
> Equipped creature gets +1/+1 for each Swamp you control.
> Equip—Pay 3 life. (Pay 3 life: Attach to target creature you control. Equip only as a sorcery.)

**P163c** — for `discard` the engine would bring:
**Currency Converter** {1} — Artifact
> Whenever you discard a card, you may exile that card from your graveyard.
> {2}, {T}: Draw a card, then discard a card.
> {T}: Put a card exiled with this artifact into its owner's graveyard. If it's a land card, create a Treasure token. If it's a nonland card, create a 2/2 black Rogue creature token.

**P163d** — for `discard` the engine would bring:
**Stern Constable** {W} — Creature — Human Soldier 1/1
> {T}, Discard a card: Tap target creature.

---

### C164
**Astral Drift** {2}{W} — Enchantment
> Whenever you cycle this card or cycle another card while this enchantment is on the battlefield, you may exile target creature. If you do, return that card to the battlefield under its owner's control at the beginning of the next end step.
> Cycling {2}{W} ({2}{W}, Discard this card: Draw a card.)

The engine says it looks for: `cycling`, `etb`

**P164a** — for `cycling` the engine would bring:
**Angel of the God-Pharaoh** {4}{W}{W} — Creature — Angel 4/4
> Flying
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P164b** — for `cycling` the engine would bring:
**Glassdust Hulk** {3}{W}{U} — Artifact Creature — Golem 3/4
> Whenever another artifact you control enters, this creature gets +1/+1 until end of turn and can't be blocked this turn.
> Cycling {W/U} ({W/U}, Discard this card: Draw a card.)

**P164c** — for `etb` the engine would bring:
**Dwalin, Weaponmaster** {1}{R/W} — Legendary Creature — Dwarf Warrior 2/1
> First strike
> Whenever Dwalin enters or attacks, put a hone counter on each Equipment you control. (Each hone counter on an Equipment grants +1/+0 to equipped creature.)

**P164d** — for `etb` the engine would bring:
**Kyodai, Soul of Kamigawa** {3}{W} — Legendary Creature — Dragon Spirit 3/3
> Flash
> Flying
> When Kyodai enters, another target permanent gains indestructible for as long as you control Kyodai.
> {W}{U}{B}{R}{G}: Kyodai gets +5/+5 until end of turn.

---

### C165
**Feywild Trickster** {2}{U} — Creature — Gnome Warlock 2/2
> Whenever you roll one or more dice, create a 1/1 blue Faerie Dragon creature token with flying.

The engine says it looks for: `dice`

**P165a** — for `dice` the engine would bring:
**Cone of Cold** {3}{U} — Sorcery
> Roll a d20.
> 1—9 | Tap all creatures your opponents control.
> 10—19 | Tap all creatures your opponents control. Those creatures don't untap during their controllers' next untap steps.
> 20 | Tap all creatures your opponents control. Those creatures don't untap during their controllers' next untap steps. Until your next turn, creatures your opponents control enter tapped.

**P165b** — for `dice` the engine would bring:
**Wizard's Spellbook** {5}{U}{U} — Artifact — Book
> {T}: Exile target instant or sorcery card from a graveyard. Roll a d20. Activate only as a sorcery.
> 1—9 | Copy that card. You may cast the copy.
> 10—19 | Copy that card. You may cast the copy by paying {1} rather than paying its mana cost.
> 20 | Copy each card exiled with this artifact. You may cast any number of the copies without paying their mana costs.

---

### C166
**Mortality Spear** {2}{B}{G} — Instant
> This spell costs {2} less to cast if you gained life this turn.
> Destroy target nonland permanent.

The engine says it looks for: `lifegain`

**P166a** — for `lifegain` the engine would bring:
**Glint Weaver** {5}{G}{G} — Creature — Spider 3/3
> Reach
> When this creature enters, distribute three +1/+1 counters among one, two, or three target creatures, then you gain life equal to the greatest toughness among creatures you control.

**P166b** — for `lifegain` the engine would bring:
**Generous Ent** {5}{G} — Creature — Treefolk 5/7
> Reach
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Forestcycling {1} ({1}, Discard this card: Search your library for a Forest card, reveal it, put it into your hand, then shuffle.)

---

### C167
**Changeling Outcast** {B} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> This creature can't block and can't be blocked.

The engine says it looks for: `tribe-any`

**P167a** — for `tribe-any` the engine would bring:
**Farfinder** {3} — Creature — Fox 1/1
> Vigilance
> When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

**P167b** — for `tribe-any` the engine would bring:
**Ostiary Thrull** {3}{B} — Creature — Thrull 2/2
> {W}, {T}: Tap target creature.

---

### C168
**Tablet of Compleation** {2} — Artifact
> {T}: Put an oil counter on this artifact.
> {T}: Add {C}. Activate only if this artifact has two or more oil counters on it.
> {1}, {T}: Draw a card. Activate only if this artifact has five or more oil counters on it.

The engine says it looks for: `proliferate`

**P168a** — for `proliferate` the engine would bring:
**Brimaz, Blight of Oreskos** {2}{W}{B} — Legendary Creature — Phyrexian Cat 3/4
> Whenever you cast a Phyrexian creature or artifact creature spell, incubate X, where X is that spell's mana value. (Create an Incubator token with X +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
> At the beginning of each end step, if a Phyrexian died under your control this turn, proliferate.

**P168b** — for `proliferate` the engine would bring:
**Steady Progress** {2}{U} — Instant
> Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Draw a card.

---

### C169
**Roar of the Kha** {1}{W} — Instant
> Choose one —
> • Creatures you control get +1/+1 until end of turn.
> • Untap all creatures you control.
> Entwine {1}{W} (Choose both if you pay the entwine cost.)

The engine says it looks for: `tap-ability`

**P169a** — for `tap-ability` the engine would bring:
**Starport Security** {W} — Artifact Creature — Robot Soldier 1/1
> {3}{W}, {T}: Tap another target creature. This ability costs {2} less to activate if you control a creature with a +1/+1 counter on it.

**P169b** — for `tap-ability` the engine would bring:
**Oasis Gardener** {3} — Artifact Creature — Scarecrow 2/2
> When this creature enters, you gain 2 life.
> {T}: Add one mana of any color.

---

### C170
**Harvest Pyre** {1}{R} — Instant
> As an additional cost to cast this spell, exile X cards from your graveyard.
> Harvest Pyre deals X damage to target creature.

The engine says it looks for: `graveyard`, `mill`

**P170a** — for `graveyard` the engine would bring:
**Zoyowa Lava-Tongue** {B}{R} — Legendary Creature — Goblin Warlock 2/2
> Deathtouch
> At the beginning of your end step, if you descended this turn, each opponent may discard a card or sacrifice a permanent of their choice. Zoyowa deals 3 damage to each opponent who didn't. (You descended if a permanent card was put into your graveyard from anywhere.)

**P170b** — for `graveyard` the engine would bring:
**Null Group Biological Assets** {2}{R} — Creature — Mutant Mercenary 3/1
> During your turn, this creature has first strike.
> Whenever this creature attacks, you may discard a card. If you do, draw a card.

**P170c** — for `mill` the engine would bring:
**Wondrous Crucible** {7} — Artifact
> Permanents you control have ward {2}.
> At the beginning of your end step, mill two cards, then exile a nonland card at random from your graveyard. Copy it. You may cast the copy without paying its mana cost. (A copy of a permanent spell becomes a token.)

**P170d** — for `mill` the engine would bring:
**Heretic's Punishment** {4}{R} — Enchantment
> {3}{R}: Choose any target, then mill three cards. This enchantment deals damage to that permanent or player equal to the greatest mana value among the milled cards.
