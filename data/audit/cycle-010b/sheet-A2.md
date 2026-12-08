# Pairing audit cycle-010b, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-010b/A2.txt.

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

### C071
**Sadistic Skymarcher** {2}{B} — Creature — Vampire Soldier 2/2
> As an additional cost to cast this spell, reveal a Vampire card from your hand or pay {1}.
> Flying, lifelink

The engine says it looks for: `has:vampire`

**P071a** — for `has:vampire` the engine would bring:
**Vicious Conquistador** {B} — Creature — Vampire Soldier 1/2
> Whenever this creature attacks, each opponent loses 1 life.

**P071b** — for `has:vampire` the engine would bring:
**Venomous Changeling** {2}{B} — Creature — Shapeshifter 1/3
> Changeling (This card is every creature type.)
> Deathtouch

---

### C072
**Nashi, Moon Sage's Scion** {1}{B}{B} — Legendary Creature — Rat Ninja 3/2
> Ninjutsu {3}{B} ({3}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever Nashi deals combat damage to a player, exile the top card of each player's library. Until end of turn, you may play one of those cards. If you cast a spell this way, pay life equal to its mana value rather than paying its mana cost.

The engine says it looks for: `evasion-granting`, `fliers`

**P072a** — for `evasion-granting` the engine would bring:
**Inner Demon** {2}{B}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2, has flying, and is a Demon in addition to its other types.
> When this Aura enters, all non-Demon creatures get -2/-2 until end of turn.

**P072b** — for `evasion-granting` the engine would bring:
**Gift of Orzhova** {1}{W/B}{W/B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has flying and lifelink.

**P072c** — for `fliers` the engine would bring:
**Carrion Imp** {3}{B} — Creature — Imp 2/3
> Flying
> When this creature enters, you may exile target creature card from a graveyard. If you do, you gain 2 life.

**P072d** — for `fliers` the engine would bring:
**Delta Bloodflies** {1}{B} — Creature — Insect 1/2
> Flying
> Whenever this creature attacks, if you control a creature with a counter on it, each opponent loses 1 life.

---

### C073
**Iceberg Cancrix** {1}{U} — Snow Creature — Crab 0/4
> Whenever another snow permanent you control enters, you may have target player mill two cards.

The engine says it looks for: `snow`, `has:permanent+snow`

**P073a** — for `snow` the engine would bring:
**Diamond Faerie** {2}{G}{W}{U} — Snow Creature — Faerie 3/3
> Flying
> {1}{S}: Snow creatures you control get +1/+1 until end of turn. ({S} can be paid with one mana from a snow source.)

**P073b** — for `snow` the engine would bring:
**Rimefeather Owl** {5}{U}{U} — Snow Creature — Bird */*
> Flying
> Rimefeather Owl's power and toughness are each equal to the number of snow permanents on the battlefield.
> {1}{S}: Put an ice counter on target permanent.
> Permanents with ice counters on them are snow.

**P073c** — for `has:permanent+snow` the engine would bring:
**Pilfering Hawk** {1}{U} — Snow Creature — Bird 1/2
> Flying
> {S}, {T}: Draw a card, then discard a card. ({S} can be paid with one mana from a snow source.)

**P073d** — for `has:permanent+snow` the engine would bring:
**Phyrexian Snowcrusher** {6} — Snow Artifact Creature — Phyrexian Juggernaut 6/5
> This creature attacks each combat if able.
> {1}{S}: This creature gets +1/+0 until end of turn. ({S} can be paid with one mana from a snow source.)

---

### C074
**Urgent Necropsy** {2}{B}{G} — Instant
> As an additional cost to cast this spell, collect evidence X, where X is the total mana value of the permanents this spell targets.
> Destroy up to one target artifact, up to one target creature, up to one target enchantment, and up to one target planeswalker.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P074a** — for `graveyard` the engine would bring:
**Tribune of Rot** {1}{B/G}{B/G} — Creature — Elf Shaman 3/3
> Whenever this creature attacks, mill two cards. For each creature card milled this way, create a 1/1 green Saproling creature token.

**P074b** — for `graveyard` the engine would bring:
**Forbidden Alchemy** {2}{U} — Instant
> Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard.
> Flashback {6}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P074c** — for `mill` the engine would bring:
**Shadow Prophecy** {2}{B} — Instant
> Domain — Look at the top X cards of your library, where X is the number of basic land types among lands you control. Put up to two of them into your hand and the rest into your graveyard. You lose 2 life.

**P074d** — for `mill` the engine would bring:
**Memory Sluice** {U/B} — Sorcery
> Target player mills four cards.
> Conspire (As you cast this spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose a new target for the copy.)

---

### C075
**Invasion of the Giants** {U}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Scry 2.
> II — Draw a card. Then you may reveal a Giant card from your hand. When you do, this Saga deals 2 damage to target opponent or planeswalker.
> III — The next Giant spell you cast this turn costs {2} less to cast.

The engine says it looks for: `has:giant`

**P075a** — for `has:giant` the engine would bring:
**Mischievous Sneakling** {1}{U/B} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> Flash

**P075b** — for `has:giant` the engine would bring:
**Barkform Harvester** {3} — Artifact Creature — Shapeshifter 2/3
> Changeling (This card is every creature type.)
> Reach
> {2}: Put target card from your graveyard on the bottom of your library.

---

### C076
**Emissary of the Sleepless** {4}{W} — Creature — Spirit 2/4
> Flying
> When this creature enters, if a creature died this turn, create a 1/1 white Spirit creature token with flying.

The engine says it looks for: `sac-outlet`

**P076a** — for `sac-outlet` the engine would bring:
**Carnage Altar** {2} — Artifact
> {3}, Sacrifice a creature: Draw a card.

**P076b** — for `sac-outlet` the engine would bring:
**Pious Evangel // Wayward Disciple** {2}{W} — Creature — Human Cleric // Creature — Human Cleric 2/2
> Whenever this creature or another creature you control enters, you gain 1 life.
> {2}, {T}, Sacrifice another permanent: Transform this creature. // Whenever this creature or another creature you control dies, target opponent loses 1 life and you gain 1 life.

---

### C077
**Hero of Bretagard** {2}{W} — Creature — Human Warrior 1/1
> Whenever one or more cards are put into exile from your hand or a spell or ability you control exiles one or more permanents from the battlefield, put that many +1/+1 counters on this creature.
> As long as this creature has five or more counters on it, it has flying and is an Angel in addition to its other types.
> As long as this creature has ten or more counters on it, it has indestructible and is a God in addition to its other types.

The engine says it looks for: `opp-exile`

**P077a** — for `opp-exile` the engine would bring:
**In the Trenches** {1}{W}{W} — Enchantment
> Creatures you control get +1/+1.
> {5}{W}: Exile target nonland permanent you don't control until this enchantment leaves the battlefield. Activate only as a sorcery and only once.

**P077b** — for `opp-exile` the engine would bring:
**Ride's End** {4}{W} — Instant
> This spell costs {3} less to cast if it targets a tapped permanent.
> Exile target creature or Vehicle.

---

### C078
**Ms. Bumbleflower** {1}{G}{W}{U} — Legendary Creature — Rabbit Citizen 1/5
> Vigilance
> Whenever you cast a spell, target opponent draws a card. Put a +1/+1 counter on target creature. It gains flying until end of turn. If this is the second time this ability has resolved this turn, you draw two cards.

The engine says it looks for: `spells`, `saboteur`, `second-spell`

**P078a** — for `spells` the engine would bring:
**Academic Ascent** {1}{W} — Instant
> Target creature gets +2/+2 and gains flying until end of turn.
> Empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

**P078b** — for `spells` the engine would bring:
**Struggle for Skemfar** {3}{G} — Sorcery
> Put a +1/+1 counter on target creature you control. Then that creature fights up to one target creature you don't control. (Each deals damage equal to its power to the other.)
> Foretell {G} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

**P078c** — for `saboteur` the engine would bring:
**Kappa Tech-Wrecker** {1}{G} — Creature — Turtle Ninja 1/3
> Ninjutsu {1}{G}
> This creature enters with a deathtouch counter on it.
> Whenever this creature deals combat damage to a player, you may remove a deathtouch counter from it. When you do, exile target artifact or enchantment that player controls.

**P078d** — for `saboteur` the engine would bring:
**Treva, the Renewer** {3}{G}{W}{U} — Legendary Creature — Dragon 6/6
> Flying
> Whenever Treva deals combat damage to a player, you may pay {2}{W}. If you do, choose a color, then you gain 1 life for each permanent of that color.

---

### C079
**Echo of Dusk** {1}{B} — Creature — Vampire Spirit 2/2
> Descend 4 — As long as there are four or more permanent cards in your graveyard, this creature gets +1/+1 and has lifelink.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P079a** — for `graveyard` the engine would bring:
**Cram Session** {1}{B/G} — Sorcery
> You gain 4 life.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P079b** — for `graveyard` the engine would bring:
**Uurg, Spawn of Turg** {B}{B}{G} — Legendary Creature — Frog Beast */5
> Uurg's power is equal to the number of land cards in your graveyard.
> At the beginning of your upkeep, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)
> {B}{G}, Sacrifice a land: You gain 2 life.

**P079c** — for `mill` the engine would bring:
**Witherbloom Command** {B}{G} — Sorcery
> Choose two —
> • Target player mills three cards, then you return a land card from your graveyard to your hand.
> • Destroy target noncreature, nonland permanent with mana value 2 or less.
> • Target creature gets -3/-1 until end of turn.
> • Target opponent loses 2 life and you gain 2 life.

**P079d** — for `mill` the engine would bring:
**Summon Undead** {4}{B} — Sorcery
> You may mill three cards. Then return a creature card from your graveyard to the battlefield. (To mill a card, put the top card of your library into your graveyard.)

---

### C080
**Fathom Mage** {2}{G}{U} — Creature — Human Wizard 1/1
> Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
> Whenever a +1/+1 counter is put on this creature, you may draw a card.

The engine says it looks for: `counter-giver`

**P080a** — for `counter-giver` the engine would bring:
**Dauntless Survivor** {1}{G} — Creature — Human Warrior 1/1
> When this creature enters, put a +1/+1 counter on target creature.

**P080b** — for `counter-giver` the engine would bring:
**Extruder** {4} — Artifact Creature — Juggernaut 4/3
> Echo {4} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
> Sacrifice an artifact: Put a +1/+1 counter on target creature.

---

### C081
**Putrid Pals** {2}{B/G}{B/G} — Creature — Human Ooze Mutant 3/3
> Deathtouch
> Disappear — This creature enters with two +1/+1 counters on it if a permanent left the battlefield under your control this turn.

The engine says it looks for: `food`

**P081a** — for `food` the engine would bring:
**Insatiable Frugivore** {3}{B} — Creature — Rat Berserker 2/4
> When this creature enters, create a Food token, then you may exile three cards from your graveyard. If you do, repeat this process.
> {3}{B}, Sacrifice X Foods: Creatures you control get +X/+0 and gain menace until end of turn.

**P081b** — for `food` the engine would bring:
**Orchard Strider** {4}{G}{G} — Creature — Treefolk 6/4
> When this creature enters, create two Food tokens. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Basic landcycling {1}{G} ({1}{G}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

---

### C082
**Wick, the Whorled Mind** {3}{B} — Legendary Creature — Rat Warlock 2/4
> Whenever Wick or another Rat you control enters, create a 1/1 black Snail creature token if you don't control a Snail. Otherwise, put a +1/+1 counter on a Snail you control.
> {U}{B}{R}, Sacrifice a Snail: Wick deals damage equal to the sacrificed creature's power to each opponent. Then draw cards equal to the sacrificed creature's power.

The engine says it looks for: `tribe-rat`

**P082a** — for `tribe-rat` the engine would bring:
**Nashi, Searcher in the Dark** {U}{B} — Legendary Creature — Rat Ninja Wizard 2/2
> Menace
> Whenever Nashi deals combat damage to a player, you mill that many cards. You may put any number of legendary and/or enchantment cards from among them into your hand. If you put no cards into your hand this way, put a +1/+1 counter on Nashi.

**P082b** — for `tribe-rat` the engine would bring:
**Innocuous Rat** {1}{B} — Creature — Rat 1/1
> When this creature dies, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

---

### C083
**Combustion Technique** {1}{R} — Instant — Lesson
> Combustion Technique deals damage equal to 2 plus the number of Lesson cards in your graveyard to target creature. If that creature would die this turn, exile it instead.

The engine says it looks for: `lessons`, `mill`

**P083a** — for `mill` the engine would bring:
**Codex Shredder** {1} — Artifact
> {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> {5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

**P083b** — for `mill` the engine would bring:
**Beluna Grandsquall // Seek Thrills** {G}{U}{R} // {2}{G}{U}{R} — Legendary Creature — Giant Noble // Instant — Adventure 4/4
> Trample
> Permanent spells you cast that have an Adventure cost {1} less to cast. // Mill seven cards. Then put all cards that have an Adventure from among the milled cards into your hand.

**P083c** — for `lessons` the engine would bring:
**How to Start a Riot** {2}{R} — Instant — Lesson
> Target creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)
> Creatures target player controls get +2/+0 until end of turn.

**P083d** — for `lessons` the engine would bring:
**Introduction to Prophecy** {3} — Sorcery — Lesson
> Scry 2, then draw a card.

---

### C084
**Item Shopkeep** {1}{R} — Creature — Human Citizen 2/2
> Whenever you attack, target attacking equipped creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)

The engine says it looks for: `equipment`, `saboteur`

**P084a** — for `saboteur` the engine would bring:
**Mordant Dragon** {3}{R}{R}{R} — Creature — Dragon 5/5
> Flying
> {1}{R}: This creature gets +1/+0 until end of turn.
> Whenever this creature deals combat damage to a player, you may have it deal that much damage to target creature that player controls.

**P084b** — for `saboteur` the engine would bring:
**Falkenrath Marauders** {3}{R}{R} — Creature — Vampire Warrior 2/2
> Flying
> Haste (This creature can attack and {T} as soon as it comes under your control.)
> Whenever this creature deals combat damage to a player, put two +1/+1 counters on it.

**P084c** — for `equipment` the engine would bring:
**Headsplitter** {1}{R} — Artifact — Equipment
> When this Equipment enters, create a 1/1 black Assassin creature token with menace, then attach this Equipment to it.
> Equipped creature gets +1/+0.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P084d** — for `equipment` the engine would bring:
**Specter's Shroud** {2} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature deals combat damage to a player, that player discards a card.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C085
**Unlucky Cabbage Merchant** {1}{G} — Creature — Human Citizen 2/2
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Whenever you sacrifice a Food, you may search your library for a basic land card and put it onto the battlefield tapped. If you search your library this way, put this creature on the bottom of its owner's library, then shuffle.

The engine says it looks for: `food`

**P085a** — for `food` the engine would bring:
**Provisions Merchant** {2}{G}{G} — Creature — Beast Peasant 3/3
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Whenever this creature attacks, you may sacrifice a Food. If you do, attacking creatures get +1/+1 and gain trample until end of turn.

**P085b** — for `food` the engine would bring:
**Welcome to Sweettooth** {1}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Create a 1/1 white Human creature token.
> II — Create a Food token.
> III — Put X +1/+1 counters on target creature you control, where X is one plus the number of Foods you control.

---

### C086
**Emrakul, the World Anew** {12} — Legendary Creature — Eldrazi 12/12
> When you cast this spell, gain control of all creatures target player controls.
> Flying, protection from spells and from permanents that were cast this turn
> When Emrakul leaves the battlefield, sacrifice all creatures you control.
> Madness—Pay six {C}.

The engine says it looks for: `discard`, `colorless-mana`

**P086a** — for `discard` the engine would bring:
**Merchant of the Vale // Haggle** {2}{R} // {R} — Creature — Human Peasant // Instant — Adventure 2/3
> {2}{R}, Discard a card: Draw a card. // You may discard a card. If you do, draw a card. (Then exile this card. You may cast the creature later from exile.)

**P086b** — for `discard` the engine would bring:
**Esgaroth Garrison** {4}{W} — Creature — Human Soldier */5
> Esgaroth Garrison's power is equal to the number of creatures you control.
> When this creature enters, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

**P086c** — for `colorless-mana` the engine would bring:
**Kozilek's Predator** {3}{G} — Creature — Eldrazi Drone 3/3
> When this creature enters, create two 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."

**P086d** — for `colorless-mana` the engine would bring:
**The Mightstone and Weakstone** {5} — Legendary Artifact — Powerstone
> When The Mightstone and Weakstone enters, choose one —
> • Draw two cards.
> • Target creature gets -5/-5 until end of turn.
> {T}: Add {C}{C}. This mana can't be spent to cast nonartifact spells.
> (Melds with Urza, Lord Protector.)

---

### C087
**Sokka, Bold Boomeranger** {U}{R} — Legendary Creature — Human Warrior Ally 1/1
> When Sokka enters, discard up to two cards, then draw that many cards.
> Whenever you cast an artifact or Lesson spell, put a +1/+1 counter on Sokka.

The engine says it looks for: `artifacts`, `lessons`, `graveyard-ability`

**P087a** — for `artifacts` the engine would bring:
**Ogre's Cleaver** {2} — Artifact — Equipment
> Equipped creature gets +5/+0.
> Equip {5}

**P087b** — for `artifacts` the engine would bring:
**Stone Idol Generator** {5} — Artifact
> Whenever a creature you control attacks, you get {E} (an energy counter).
> {T}, Pay six {E}: Create a 6/12 colorless Construct artifact creature token with trample. Activate only as a sorcery.

**P087c** — for `lessons` the engine would bring:
**Energybending** {2} — Instant — Lesson
> Lands you control gain all basic land types until end of turn.
> Draw a card.

**P087d** — for `lessons` the engine would bring:
**Environmental Sciences** {2} — Sorcery — Lesson
> Search your library for a basic land card, reveal it, put it into your hand, then shuffle. You gain 2 life.

---

### C088
**Drumhunter** {3}{G} — Creature — Human Druid Warrior 2/2
> At the beginning of your end step, if you control a creature with power 5 or greater, you may draw a card.
> {T}: Add {C}.

The engine says it looks for: `has:creature+pow>=5`

**P088a** — for `has:creature+pow>=5` the engine would bring:
**Snowhorn Rider** {3}{G}{U}{R} — Creature — Human Warrior 5/5
> Trample
> Morph {2}{G}{U}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P088b** — for `has:creature+pow>=5` the engine would bring:
**Ruric Thar, the Unbowed** {4}{R}{G} — Legendary Creature — Ogre Warrior 6/6
> Reach, vigilance
> Ruric Thar attacks each combat if able.
> Whenever a player casts a noncreature spell, Ruric Thar deals 6 damage to that player.

---

### C089
**Unbury** {1}{B} — Instant
> Choose one —
> • Return target creature card from your graveyard to your hand.
> • Return two target creature cards that share a creature type from your graveyard to your hand.

The engine says it looks for: `graveyard`, `tribe-any`, `discard`, `mill`

**P089a** — for `mill` the engine would bring:
**Barrowgoyf** {2}{B} — Creature — Lhurgoyf */1+*
> Deathtouch, lifelink
> Barrowgoyf's power is equal to the number of card types among cards in all graveyards and its toughness is equal to that number plus 1.
> Whenever this creature deals combat damage to a player, you may mill that many cards. If you do, you may put a creature card from among them into your hand.

**P089b** — for `mill` the engine would bring:
**Professor Onyx** {4}{B}{B} — Legendary Planeswalker — Liliana
> Magecraft — Whenever you cast or copy an instant or sorcery spell, each opponent loses 2 life and you gain 2 life.
> +1: You lose 1 life. Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> −3: Each opponent sacrifices a creature with the greatest power among creatures that player controls.
> −8: Each opponent may discard a card. If they don't, they lose 3 life. Repeat this process six more times.

**P089c** — for `discard` the engine would bring:
**Moria Scavenger** {1}{B}{R} — Creature — Orc Rogue 1/4
> Deathtouch, haste
> {T}, Discard a card: Draw a card. If the discarded card was a creature card, amass Orcs 1. (Put a +1/+1 counter on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

**P089d** — for `discard` the engine would bring:
**Urza's Tome** {2} — Artifact — Book
> {3}, {T}: Draw a card. Then discard a card unless you exile a historic card from your graveyard. (Artifacts, legendaries, and Sagas are historic.)

---

### C090
**Jubilant Skybonder** {1}{W/U}{W/U} — Creature — Human Wizard 2/2
> Flying
> Creatures you control with flying have "Spells your opponents cast that target this creature cost {2} more to cast."

The engine says it looks for: `fliers`

**P090a** — for `fliers` the engine would bring:
**Thousand Winds** {4}{U}{U} — Creature — Elemental 5/6
> Flying
> Morph {5}{U}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
> When this creature is turned face up, return all other tapped creatures to their owners' hands.

**P090b** — for `fliers` the engine would bring:
**Thundering Djinn** {3}{U}{R} — Creature — Djinn 3/4
> Flying
> Whenever this creature attacks, it deals damage to any target equal to the number of cards you've drawn this turn.

---

### C091
**Nyxbloom Ancient** {4}{G}{G}{G} — Enchantment Creature — Elemental 5/5
> Trample
> If you tap a permanent for mana, it produces three times as much of that mana instead.

The engine says it looks for: `mana-sink`, `x-spells`

**P091a** — for `x-spells` the engine would bring:
**The Crowd Goes Wild** {X}{G} — Sorcery
> Assist (Another player can pay up to {X} of this spell's cost. You choose the value of X.)
> Support X. (Put a +1/+1 counter on each of up to X target creatures.)
> Each creature with a +1/+1 counter on it gains trample until end of turn.

**P091b** — for `x-spells` the engine would bring:
**Green Sun's Zenith** {X}{G} — Sorcery
> Search your library for a green creature card with mana value X or less, put it onto the battlefield, then shuffle. Shuffle Green Sun's Zenith into its owner's library.

**P091c** — for `mana-sink` the engine would bring:
**Bramblefort Fink** {1}{G} — Creature — Ouphe 2/2
> {8}: This creature has base power and toughness 10/10 until end of turn. Activate only if you control an Oko planeswalker.

**P091d** — for `mana-sink` the engine would bring:
**Beorn's Hospitality** {1}{G} — Enchantment
> Landfall — Whenever a land you control enters, put a +1/+1 counter on target creature you control.
> {5}{G}{G}: This enchantment becomes a Bear creature in addition to its other types and gains "This creature's power and toughness are each equal to the number of lands you control." (This effect doesn't end.)

---

### C092
**Farsight Ritual** {2}{U}{U} — Instant
> Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
> Look at the top four cards of your library. If this spell was bargained, look at the top eight cards of your library instead. Put two of them into your hand and the rest on the bottom of your library in a random order.

The engine says it looks for: `sacrifice`, `tokens`, `artifacts`, `enchantments`

**P092a** — for `enchantments` the engine would bring:
**Ringing Strike Mastery** {U} — Enchantment — Aura
> Enchant creature
> When this Aura enters, tap enchanted creature.
> Enchanted creature doesn't untap during its controller's untap step.
> Enchanted creature has "{5}: Untap this creature."

**P092b** — for `enchantments` the engine would bring:
**Cryoshatter** {U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets -5/-0.
> When enchanted creature becomes tapped or is dealt damage, destroy it.

**P092c** — for `artifacts` the engine would bring:
**Decanter of Endless Water** {3} — Artifact
> You have no maximum hand size.
> {T}: Add one mana of any color.

**P092d** — for `artifacts` the engine would bring:
**Doc Ock's Tentacles** {1} — Artifact — Equipment
> Whenever a creature you control with mana value 5 or greater enters, you may attach this Equipment to it.
> Equipped creature gets +4/+4.
> Equip {5}

---

### C093
**The Mana Rig** {3} — Legendary Artifact
> Whenever you cast a multicolored spell, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
> {X}{X}{X}, {T}: Look at the top X cards of your library. Put up to two of them into your hand and the rest on the bottom of your library in a random order.

The engine says it looks for: `gold`, `artifacts`

**P093a** — for `artifacts` the engine would bring:
**Razorlash Transmogrant** {2} — Artifact Creature — Zombie 3/1
> This creature can't block.
> {4}{B}{B}: Return this card from your graveyard to the battlefield with a +1/+1 counter on it. This ability costs {4} less to activate if an opponent controls four or more nonbasic lands.

**P093b** — for `artifacts` the engine would bring:
**Nanoform Sentinel** {2}{U} — Artifact Creature — Robot 3/2
> Whenever this creature becomes tapped, untap another target permanent. This ability triggers only once each turn.

**P093c** — for `gold` the engine would bring:
**Catti-brie of Mithral Hall** {G}{W} — Legendary Creature — Human Archer 2/2
> Reach, first strike
> Whenever Catti-brie attacks, put a +1/+1 counter on it for each Equipment attached to it.
> {1}, Remove all +1/+1 counters from Catti-brie: It deals X damage to target attacking or blocking creature an opponent controls, where X is the number of counters removed this way.

**P093d** — for `gold` the engine would bring:
**Gilder Bairn** {1}{G/U}{G/U} — Creature — Ouphe 1/3
> {2}{G/U}, {Q}: Double the number of each kind of counter on target permanent. ({Q} is the untap symbol.)

---

### C094
**Dokuchi Silencer** {1}{B} — Creature — Human Ninja 2/1
> Ninjutsu {1}{B} ({1}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, you may discard a creature card. When you do, destroy target creature or planeswalker that player controls.

The engine says it looks for: `discard`, `evasion-granting`, `fliers`, `reanimation`

**P094a** — for `fliers` the engine would bring:
**Angel of Despair** {3}{W}{W}{B}{B} — Creature — Angel 5/5
> Flying
> When this creature enters, destroy target permanent.

**P094b** — for `fliers` the engine would bring:
**Order of Midnight // Alter Fate** {1}{B} // {1}{B} — Creature — Human Knight // Sorcery — Adventure 2/2
> Flying
> This creature can't block. // Return target creature card from your graveyard to your hand. (Then exile this card. You may cast the creature later from exile.)

**P094c** — for `reanimation` the engine would bring:
**Extract from Darkness** {3}{U}{B} — Sorcery
> Each player mills two cards. Then you put a creature card from a graveyard onto the battlefield under your control.

**P094d** — for `reanimation` the engine would bring:
**Fearsome Awakening** {4}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield. If it's a Dragon, put two +1/+1 counters on it.

---

### C095
**Ghostway** {2}{W} — Instant
> Exile each creature you control. Return those cards to the battlefield under their owner's control at the beginning of the next end step.

The engine says it looks for: `etb`

**P095a** — for `etb` the engine would bring:
**Ampryn Tactician** {2}{W}{W} — Creature — Human Soldier 3/3
> When this creature enters, creatures you control get +1/+1 until end of turn.

**P095b** — for `etb` the engine would bring:
**Daru Cavalier** {3}{W} — Creature — Human Soldier 2/2
> First strike
> When this creature enters, you may search your library for a card named Daru Cavalier, reveal it, put it into your hand, then shuffle.

---

### C096
**Inversion Behemoth** {2}{C}{C} — Creature — Eldrazi 2/9
> At the beginning of combat on your turn, switch the power and toughness of each of any number of target creatures until end of turn.

The engine says it looks for: `colorless-mana`, `high-toughness`

**P096a** — for `high-toughness` the engine would bring:
**Teroh's Faithful** {3}{W} — Creature — Human Cleric 1/4
> When this creature enters, you gain 4 life.

**P096b** — for `high-toughness` the engine would bring:
**Lavastep Raider** {R} — Creature — Goblin Warrior 1/2
> {2}{R}: This creature gets +2/+0 until end of turn.

**P096c** — for `colorless-mana` the engine would bring:
**Talisman of Creativity** {2} — Artifact
> {T}: Add {C}.
> {T}: Add {U} or {R}. This artifact deals 1 damage to you.

**P096d** — for `colorless-mana` the engine would bring:
**Konstrari Charm** {R}{G} — Instant
> Choose one —
> • Konstrari Charm deals 6 damage to target creature with flying.
> • Put two +1/+1 counters on target creature. It gains trample until end of turn.
> • Add {C}{C}{C}.

---

### C097
**Kumena, Tyrant of Orazca** {1}{G}{U} — Legendary Creature — Merfolk Shaman 2/4
> Tap another untapped Merfolk you control: Kumena can't be blocked this turn.
> Tap three untapped Merfolk you control: Draw a card.
> Tap five untapped Merfolk you control: Put a +1/+1 counter on each Merfolk you control.

The engine says it looks for: `tribe-merfolk`

**P097a** — for `tribe-merfolk` the engine would bring:
**Omni-Changeling** {3}{U}{U} — Creature — Shapeshifter 0/0
> Changeling (This card is every creature type.)
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> You may have this creature enter as a copy of any creature on the battlefield, except it has changeling.

**P097b** — for `tribe-merfolk` the engine would bring:
**Whirlpool Warrior** {2}{U} — Creature — Merfolk Warrior 2/2
> When this creature enters, shuffle the cards from your hand into your library, then draw that many cards.
> {R}, Sacrifice this creature: Each player shuffles the cards from their hand into their library, then draws that many cards.

---

### C098
**Ruxa, Patient Professor** {2}{G}{G} — Legendary Creature — Bear Druid 4/4
> Whenever Ruxa enters or attacks, return target creature card with no abilities from your graveyard to your hand.
> Creatures you control with no abilities get +1/+1.
> For each creature you control with no abilities, you may have that creature assign its combat damage as though it weren't blocked.

The engine says it looks for: `graveyard`

**P098a** — for `graveyard` the engine would bring:
**Kagha, Shadow Archdruid** {2}{B}{G} — Legendary Creature — Elf Druid 1/4
> Whenever Kagha attacks, it gains deathtouch until end of turn. Mill two cards. (Put the top two cards of your library into your graveyard.)
> Once during each of your turns, you may play a land or cast a permanent spell from among cards in your graveyard that were put there from your library this turn.

**P098b** — for `graveyard` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C099
**Tezzeret's Strider** {3} — Artifact Creature — Golem 3/1
> As long as you control a Tezzeret planeswalker, this creature has menace. (It can't be blocked except by two or more creatures.)

The engine says it looks for: `has:planeswalker+tezzeret`

**P099a** — for `has:planeswalker+tezzeret` the engine would bring:
**Tezzeret the Schemer** {2}{U}{B} — Legendary Planeswalker — Tezzeret
> +1: Create a colorless artifact token named Etherium Cell with "{T}, Sacrifice this token: Add one mana of any color."
> −2: Target creature gets +X/-X until end of turn, where X is the number of artifacts you control.
> −7: You get an emblem with "At the beginning of combat on your turn, target artifact you control becomes an artifact creature with base power and toughness 5/5."

**P099b** — for `has:planeswalker+tezzeret` the engine would bring:
**Tezzeret, Master of the Bridge** {4}{U}{B} — Legendary Planeswalker — Tezzeret
> Creature and planeswalker spells you cast have affinity for artifacts. (They cost {1} less to cast for each artifact you control.)
> +2: Tezzeret deals X damage to each opponent, where X is the number of artifacts you control. You gain X life.
> −3: Return target artifact card from your graveyard to your hand.
> −8: Exile the top ten cards of your library. Put all artifact cards from among them onto the battlefield.

---

### C100
**Pious Wayfarer** {W} — Creature — Human Scout 1/2
> Constellation — Whenever an enchantment you control enters, target creature gets +1/+1 until end of turn.

The engine says it looks for: `enchantments`

**P100a** — for `enchantments` the engine would bring:
**Dog Umbra** {1}{W} — Enchantment — Aura
> Flash
> Enchant creature
> As long as another player controls enchanted creature, it can't attack or block. Otherwise, this Aura has umbra armor. (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

**P100b** — for `enchantments` the engine would bring:
**Temporary Lockdown** {1}{W}{W} — Enchantment
> When this enchantment enters, exile each nonland permanent with mana value 2 or less until this enchantment leaves the battlefield.

---

### C101
**Kinjalli's Caller** {W} — Creature — Human Cleric 0/3
> Dinosaur spells you cast cost {1} less to cast.

The engine says it looks for: `has:dinosaur`

**P101a** — for `has:dinosaur` the engine would bring:
**Looming Altisaur** {3}{W} — Creature — Dinosaur 1/7
> 

**P101b** — for `has:dinosaur` the engine would bring:
**Flock Impostor** {2}{W} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> Flash
> Flying
> When this creature enters, return up to one other target creature you control to its owner's hand.

---

### C102
**Ezuri, Claw of Progress** {2}{G}{U} — Legendary Creature — Phyrexian Elf Warrior 3/3
> Whenever a creature you control with power 2 or less enters, you get an experience counter.
> At the beginning of combat on your turn, put X +1/+1 counters on another target creature you control, where X is the number of experience counters you have.

The engine says it looks for: `has:creature+pow<=2`, `tokens`

**P102a** — for `has:creature+pow<=2` the engine would bring:
**Forest Bear** {1}{G} — Creature — Bear 2/2
> 

**P102b** — for `has:creature+pow<=2` the engine would bring:
**Arbalest Engineers** {1}{R}{G} — Creature — Human Artificer 2/2
> When this creature enters, choose one —
> • This creature deals 1 damage to any target.
> • Put a +1/+1 counter on target creature. It gains trample and haste until end of turn.
> • Create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

**P102c** — for `tokens` the engine would bring:
**Invade the City** {1}{U}{R} — Sorcery
> Amass Zombies X, where X is the number of instant and sorcery cards in your graveyard. (Put X +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

**P102d** — for `tokens` the engine would bring:
**Runo Stromkirk // Krothuss, Lord of the Deep** {1}{U}{B} — Legendary Creature — Vampire Cleric // Legendary Creature — Kraken Horror 1/4
> Flying
> When Runo enters, put up to one target creature card from your graveyard on top of your library.
> At the beginning of your upkeep, look at the top card of your library. You may reveal that card. If a creature card with mana value 6 or greater is revealed this way, transform Runo. // Flying
> Whenever Krothuss attacks, create a tapped and attacking token that's a copy of another target attacking creature. If that creature is a Kraken, Leviathan, Octopus, or Serpent, create two of those tokens instead.

---

### C103
**Cairn Wanderer** {4}{B} — Creature — Shapeshifter 4/4
> Changeling (This card is every creature type.)
> As long as a creature card with flying is in a graveyard, this creature has flying. The same is true for fear, first strike, double strike, deathtouch, haste, landwalk, lifelink, protection, reach, trample, shroud, and vigilance.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P103a** — for `mill` the engine would bring:
**Visage of Dread // Dread Osseosaur** {1}{B} — Artifact // Creature — Dinosaur Skeleton Horror
> When this artifact enters, target opponent reveals their hand. You choose an artifact or creature card from it. That player discards that card.
> Craft with two creatures {5}{B} ({5}{B}, Exile this artifact, Exile the two from among creatures you control and/or creature cards in your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Menace
> Whenever this creature enters or attacks, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

**P103b** — for `mill` the engine would bring:
**Desperate Bloodseeker** {1}{B} — Creature — Vampire 2/2
> Lifelink
> When this creature enters, target player mills two cards. (They put the top two cards of their library into their graveyard.)

**P103c** — for `graveyard` the engine would bring:
**Probe** {2}{U} — Sorcery
> Kicker {1}{B} (You may pay an additional {1}{B} as you cast this spell.)
> Draw three cards, then discard two cards. If this spell was kicked, target player discards two cards.

**P103d** — for `graveyard` the engine would bring:
**Kardur's Vicious Return** {2}{B}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — You may sacrifice a creature. When you do, this Saga deals 3 damage to any target.
> II — Each player discards a card.
> III — Return target creature card from your graveyard to the battlefield. Put a +1/+1 counter on it. It gains haste until your next turn.

---

### C104
**Sprite Noble** {1}{U}{U} — Creature — Faerie Noble 2/2
> Flying
> Other creatures you control with flying get +0/+1.
> {T}: Other creatures you control with flying get +1/+0 until end of turn.

The engine says it looks for: `fliers`

**P104a** — for `fliers` the engine would bring:
**Moonfolk Puzzlemaker** {2}{U} — Artifact Creature — Moonfolk Wizard 1/4
> Flying
> Whenever this creature becomes tapped, scry 1.

**P104b** — for `fliers` the engine would bring:
**Stormchaser Chimera** {2}{U}{R} — Creature — Chimera 2/3
> Flying
> {2}{U}{R}: Scry 1, then reveal the top card of your library. This creature gets +X/+0 until end of turn, where X is that card's mana value. (To scry 1, look at the top card of your library, then you may put that card on the bottom.)

---

### C105
**Scotty, Chief Engineer** {3}{U} — Legendary Creature — Human Artificer 3/4
> Tap an untapped artifact you control: Target creature can't be blocked this turn.

The engine says it looks for: `artifacts`, `saboteur`

**P105a** — for `artifacts` the engine would bring:
**Cliffhaven Kitesail** {1} — Artifact — Equipment
> When this Equipment enters, attach it to target creature you control.
> Equipped creature has flying.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P105b** — for `artifacts` the engine would bring:
**Ancestral Statue** {4} — Artifact Creature — Golem 3/4
> When this creature enters, return a nonland permanent you control to its owner's hand.

**P105c** — for `saboteur` the engine would bring:
**Daring Sleuth // Bearer of Overwhelming Truths** {1}{U} — Creature — Human Rogue // Creature — Human Wizard 2/1
> When you sacrifice a Clue, transform this creature. // Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever this creature deals combat damage to a player, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P105d** — for `saboteur` the engine would bring:
**Piper Wright, Publick Reporter** {1}{U} — Legendary Creature — Human Detective 1/2
> Whenever Piper Wright deals combat damage to a player, investigate that many times. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a Clue, put a +1/+1 counter on target creature you control.

---

### C106
**Chainer, Nightmare Adept** {2}{B}{R} — Legendary Creature — Human Minion 3/2
> Discard a card: You may cast a creature spell from your graveyard this turn. Activate only once each turn.
> Whenever a nontoken creature you control enters, if you didn't cast it from your hand, it gains haste until your next turn.

The engine says it looks for: `graveyard`, `mill`, `graveyard-ability`

**P106a** — for `graveyard` the engine would bring:
**The Spear of Leonidas** {2}{R} — Legendary Artifact — Equipment
> Whenever equipped creature attacks, choose one —
> • Bull Rush — It gains double strike until end of turn.
> • Summon — Create Phobos, a legendary 3/2 red Horse creature token.
> • Revelation — Discard two cards, then draw two cards.
> Equip {2}

**P106b** — for `graveyard` the engine would bring:
**Eye of Jace** {1} — Artifact
> At the beginning of your upkeep, surveil 1. Then if there are seven or more cards in your graveyard, sacrifice this artifact, it deals 2 damage to each opponent, and you gain 2 life. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)

**P106c** — for `mill` the engine would bring:
**Psychic Drain** {X}{U}{B} — Sorcery
> Target player mills X cards and you gain X life.

**P106d** — for `mill` the engine would bring:
**Syr Konrad, the Grim** {3}{B}{B} — Legendary Creature — Human Knight 5/4
> Whenever another creature dies, or a creature card is put into a graveyard from anywhere other than the battlefield, or a creature card leaves your graveyard, Syr Konrad deals 1 damage to each opponent.
> {1}{B}: Each player mills a card. (They each put the top card of their library into their graveyard.)

---

### C107
**Vault 101: Birthday Party** {3}{W} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Create a 1/1 white Human Soldier creature token and a Food token. (A Food token is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> II, III — You may put an Aura or Equipment card from your hand or graveyard onto the battlefield. If an Equipment is put onto the battlefield this way, you may attach it to a creature you control.

The engine says it looks for: `equipment`, `auras`

**P107a** — for `auras` the engine would bring:
**Dog Umbra** {1}{W} — Enchantment — Aura
> Flash
> Enchant creature
> As long as another player controls enchanted creature, it can't attack or block. Otherwise, this Aura has umbra armor. (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

**P107b** — for `auras` the engine would bring:
**Call to Serve** {1}{W} — Enchantment — Aura
> Enchant nonblack creature
> Enchanted creature gets +1/+2, has flying, and is an Angel in addition to its other types.

**P107c** — for `equipment` the engine would bring:
**Citizen's Crowbar** {1}{W} — Artifact — Equipment
> When this Equipment enters, create a 1/1 green and white Citizen creature token, then attach this Equipment to it.
> Equipped creature gets +1/+1 and has "{W}, {T}, Sacrifice Citizen's Crowbar: Destroy target artifact or enchantment."
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P107d** — for `equipment` the engine would bring:
**Leyline Axe** {4} — Artifact — Equipment
> If this card is in your opening hand, you may begin the game with it on the battlefield.
> Equipped creature gets +1/+1 and has double strike and trample.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

---

### C108
**Magma Phoenix** {3}{R}{R} — Creature — Phoenix 3/3
> Flying
> When this creature dies, it deals 3 damage to each creature and each player.
> {3}{R}{R}: Return this card from your graveyard to your hand.

The engine says it looks for: `sac-outlet`, `discard`, `mill`

**P108a** — for `sac-outlet` the engine would bring:
**Magmaw** {3}{R}{R} — Creature — Elemental 4/4
> {1}, Sacrifice a nonland permanent: This creature deals 1 damage to any target.

**P108b** — for `sac-outlet` the engine would bring:
**Kazuul's Fury // Kazuul's Cliffs** {2}{R} — Instant // Land
> As an additional cost to cast this spell, sacrifice a creature.
> Kazuul's Fury deals damage equal to the sacrificed creature's power to any target. // This land enters tapped.
> {T}: Add {R}.

**P108c** — for `discard` the engine would bring:
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

**P108d** — for `discard` the engine would bring:
**Flamecache Gecko** {1}{R} — Creature — Lizard Warlock 2/2
> When this creature enters, if an opponent lost life this turn, add {B}{R}.
> {1}{R}, Discard a card: Draw a card.

---

### C109
**Cateran Overlord** {4}{B}{B}{B} — Creature — Horror Mercenary 7/5
> Sacrifice a creature: Regenerate this creature.
> {6}, {T}: Search your library for a Mercenary permanent card with mana value 6 or less, put it onto the battlefield, then shuffle.

The engine says it looks for: `death-trigger`, `tokens`, `has:mercenary+permanent+mv<=6`, `tribe-mercenary`

**P109a** — for `death-trigger` the engine would bring:
**Cyclopean Giant** {2}{B}{B} — Creature — Zombie Giant 4/2
> When this creature dies, target land becomes a Swamp. Exile this card.

**P109b** — for `death-trigger` the engine would bring:
**Puppeteer Clique** {3}{B}{B} — Creature — Faerie Wizard 3/2
> Flying
> When this creature enters, put target creature card from an opponent's graveyard onto the battlefield under your control. It gains haste. At the beginning of your next end step, exile it.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P109c** — for `tokens` the engine would bring:
**Camera Launcher** {3} — Artifact Creature — Construct 2/2
> Exhaust — {3}: Put a +1/+1 counter on this creature. Create a 1/1 colorless Thopter artifact creature token with flying. (Activate each exhaust ability only once.)

**P109d** — for `tokens` the engine would bring:
**Sinkhole Surveyor** {1}{B} — Creature — Bird Scout 1/3
> Flying
> Whenever this creature attacks, you lose 1 life and this creature endures 1. (Put a +1/+1 counter on it or create a 1/1 white Spirit creature token.)

---

### C110
**Cruel Somnophage // Can't Wake Up** {1}{B} // {1}{U} — Creature — Nightmare // Sorcery — Adventure */*
> Cruel Somnophage's power and toughness are each equal to the number of creature cards in all graveyards. // Target player mills four cards. (Then exile this card. You may cast the creature later from exile.)

The engine says it looks for: `graveyard`, `mill`, `discard`

**P110a** — for `discard` the engine would bring:
**Inspired Sprite** {3}{U} — Creature — Faerie Wizard 2/2
> Flash
> Flying
> Whenever you cast a Wizard spell, you may untap this creature.
> {T}: Draw a card, then discard a card.

**P110b** — for `discard` the engine would bring:
**Green Goblin, Revenant** {3}{B}{R} — Legendary Creature — Goblin Human Villain 3/3
> Flying, deathtouch
> Whenever Green Goblin attacks, discard a card. Then draw a card for each card you've discarded this turn.

**P110c** — for `mill` the engine would bring:
**Sibsig Host** {4}{B} — Creature — Zombie 2/6
> When this creature enters, each player mills three cards.

**P110d** — for `mill` the engine would bring:
**Summon Undead** {4}{B} — Sorcery
> You may mill three cards. Then return a creature card from your graveyard to the battlefield. (To mill a card, put the top card of your library into your graveyard.)

---

### C111
**Splashy Spellcaster** {3}{U} — Creature — Elemental Wizard 2/4
> Whenever you cast an instant or sorcery spell, create a Sorcerer Role token attached to up to one other target creature you control. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1 and has "Whenever this creature attacks, scry 1.")

The engine says it looks for: `spells`

**P111a** — for `spells` the engine would bring:
**Diminish** {U} — Instant
> Target creature has base power and toughness 1/1 until end of turn.

**P111b** — for `spells` the engine would bring:
**Consider the Prime Directive** {2}{U} — Instant
> Choose one —
> • Interfere — Counter target spell unless its controller pays {3}.
> • Observe — Tap up to one target creature and put a stun counter on it. Draw a card. (If a permanent with a stun counter would become untapped, remove one from it instead.)

---

### C112
**Sky Cycle** {4}{R} — Artifact — Vehicle 4/3
> Flying
> When this Vehicle enters, it deals X damage to up to one target creature, where X is twice the number of Vehicles you control.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

The engine says it looks for: `vehicles`

**P112a** — for `vehicles` the engine would bring:
**Honeymoon Hearse** {2}{R} — Artifact — Vehicle 5/5
> Trample
> Tap two untapped creatures you control: This Vehicle becomes an artifact creature until end of turn.

**P112b** — for `vehicles` the engine would bring:
**Funeral Longboat** {2} — Artifact — Vehicle 3/3
> Vigilance
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C113
**Ian the Reckless** {1}{R} — Legendary Creature — Human Warrior 2/1
> Whenever Ian the Reckless attacks, if it's modified, you may have it deal damage equal to its power to you and any target. (Equipment, Auras you control, and counters are modifications.)

The engine says it looks for: `equipment`, `counters`, `auras`

**P113a** — for `equipment` the engine would bring:
**Mortarpod** {2} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +0/+1 and has "Sacrifice this creature: This creature deals 1 damage to any target."
> Equip {2}

**P113b** — for `equipment` the engine would bring:
**Demonmail Hauberk** {4} — Artifact — Equipment
> Equipped creature gets +4/+2.
> Equip—Sacrifice a creature.

**P113c** — for `counters` the engine would bring:
**Hangar Scrounger** {2}{R} — Creature — Dwarf Pilot 2/1
> Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
> Whenever this creature becomes tapped, you may discard a card. If you do, draw a card.

**P113d** — for `counters` the engine would bring:
**Chaos Imps** {4}{R}{R} — Creature — Imp 6/5
> Flying
> Unleash (You may have this creature enter with a +1/+1 counter on it. It can't block as long as it has a +1/+1 counter on it.)
> This creature has trample as long as it has a +1/+1 counter on it.

---

### C114
**Abyssal Harvester** {1}{B}{B} — Creature — Demon Warlock 3/2
> {T}: Exile target creature card from a graveyard that was put there this turn. Create a token that's a copy of it, except it's a Nightmare in addition to its other types. Then exile all other Nightmare tokens you control.

The engine says it looks for: `graveyard`, `tribe-nightmare`, `interaction`, `sacrifice`

**P114a** — for `tribe-nightmare` the engine would bring:
**Necropanther** {1}{W}{B} — Creature — Cat Nightmare 3/3
> Mutate {2}{W/B}{W/B} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
> Whenever this creature mutates, return target creature card with mana value 3 or less from your graveyard to the battlefield.

**P114b** — for `tribe-nightmare` the engine would bring:
**Banehound** {B} — Creature — Nightmare Dog 1/1
> Lifelink, haste

**P114c** — for `graveyard` the engine would bring:
**Found Footage** {1} — Artifact — Clue
> You may look at face-down creatures your opponents control any time.
> {2}, Sacrifice this artifact: Surveil 2, then draw a card. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P114d** — for `graveyard` the engine would bring:
**Grave Researcher // Reanimate** {2}{B} // {B} — Creature — Troll Warlock // Sorcery 3/3
> At the beginning of your upkeep, surveil 1. Then if there are three or more creature cards in your graveyard, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Put target creature card from a graveyard onto the battlefield under your control. You lose life equal to that card's mana value.

---

### C115
**Angel of Indemnity** {5}{W} — Creature — Angel Warrior 5/5
> Flying, lifelink
> When this creature enters, return target permanent card with mana value 4 or less from your graveyard to the battlefield.
> Encore {6}{W}{W} ({6}{W}{W}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

The engine says it looks for: `graveyard`, `discard`, `mill`

**P115a** — for `mill` the engine would bring:
**Mole Module** {5} — Artifact — Vehicle 6/6
> Menace
> Whenever this Vehicle deals combat damage to a player, mill four cards. You may put a permanent card from among them onto the battlefield.
> Crew 2

**P115b** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

**P115c** — for `discard` the engine would bring:
**Ceremonial Knife** {1} — Artifact — Equipment
> Equipped creature gets +1/+0 and has "Whenever this creature deals combat damage, create a Blood token." (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P115d** — for `discard` the engine would bring:
**The Mountain-king's Return** {2}{W} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)
> II — Return target creature card with mana value 3 or less from your graveyard to the battlefield.
> III — Put a +1/+1 counter on up to one target creature.

---

### C116
**Tolarian Sentinel** {3}{U} — Creature — Human Spellshaper 1/3
> Flying
> {U}, {T}, Discard a card: Return target permanent you control to its owner's hand.

The engine says it looks for: `etb`, `graveyard-ability`

**P116a** — for `graveyard-ability` the engine would bring:
**Stitchwing Skaab** {3}{U} — Creature — Zombie Horror 3/1
> Flying
> {1}{U}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

**P116b** — for `graveyard-ability` the engine would bring:
**Mischievous Catgeist // Catlike Curiosity** {1}{U} — Creature — Cat Spirit // Enchantment — Aura 1/1
> Whenever this creature deals combat damage to a player, draw a card.
> Disturb {2}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Enchanted creature has "Whenever this creature deals combat damage to a player, draw a card."
> If Catlike Curiosity would be put into a graveyard from anywhere, exile it instead.

**P116c** — for `etb` the engine would bring:
**Watcher for Tomorrow** {1}{U} — Creature — Human Wizard 2/1
> Hideaway 4 (When this creature enters, look at the top four cards of your library, exile one face down, then put the rest on the bottom in a random order.)
> This creature enters tapped.
> When this creature leaves the battlefield, put the exiled card into its owner's hand.

**P116d** — for `etb` the engine would bring:
**Council of Advisors** {2}{U} — Creature — Human Advisor 1/1
> When this creature enters, draw a card.

---

### C117
**Syrix, Carrier of the Flame** {2}{B}{R} — Legendary Creature — Phoenix 3/3
> Flying, haste
> At the beginning of each end step, if a creature card left your graveyard this turn, target Phoenix you control deals damage equal to its power to any target.
> Whenever another Phoenix you control dies, you may cast this card from your graveyard.

The engine says it looks for: `reanimation`, `discard`, `mill`, `tribe-phoenix`

**P117a** — for `mill` the engine would bring:
**Eerie Soultender** {2}{B} — Creature — Spirit Cleric 3/1
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {4}{B}, Exile this card from your graveyard: Return another target creature card from your graveyard to your hand.

**P117b** — for `mill` the engine would bring:
**Coerced Confession** {4}{U/B} — Sorcery
> Target player mills four cards. You draw a card for each creature card put into their graveyard this way.

**P117c** — for `discard` the engine would bring:
**Mindless Automaton** {4} — Artifact Creature — Construct 0/0
> This creature enters with two +1/+1 counters on it.
> {1}, Discard a card: Put a +1/+1 counter on this creature.
> Remove two +1/+1 counters from this creature: Draw a card.

**P117d** — for `discard` the engine would bring:
**Rise of Extus** {4}{W/B}{W/B} — Sorcery
> Exile target creature. Exile up to one target instant or sorcery card from a graveyard.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

---

### C118
**Crypt Lurker** {3}{B} — Creature — Horror 3/4
> When this creature enters, you may sacrifice a creature or discard a creature card. If you do, draw a card.

The engine says it looks for: `tokens`, `death-trigger`, `graveyard-ability`

**P118a** — for `tokens` the engine would bring:
**Sauron, the Necromancer** {3}{B}{B} — Legendary Creature — Avatar Horror 4/4
> Menace
> Whenever Sauron attacks, exile target creature card from your graveyard. Create a tapped and attacking token that's a copy of that card, except it's a 3/3 black Wraith with menace. At the beginning of the next end step, exile that token unless Sauron is your Ring-bearer.

**P118b** — for `tokens` the engine would bring:
**Hidden Stockpile** {W}{B} — Enchantment
> Revolt — At the beginning of your end step, if a permanent left the battlefield under your control this turn, create a 1/1 colorless Servo artifact creature token.
> {1}, Sacrifice a creature: Scry 1.

**P118c** — for `death-trigger` the engine would bring:
**Scolding Administrator** {W}{B} — Creature — Dwarf Cleric 2/2
> Menace (This creature can't be blocked except by two or more creatures.)
> Repartee — Whenever you cast an instant or sorcery spell that targets a creature, put a +1/+1 counter on this creature.
> When this creature dies, if it had counters on it, put those counters on up to one target creature.

**P118d** — for `death-trigger` the engine would bring:
**Promising Duskmage** {2}{B} — Creature — Human Warlock 2/3
> When this creature dies, if it had a +1/+1 counter on it, draw a card.

---

### C119
**Shivan Sand-Mage** {2}{R}{R} — Creature — Lizard Shaman 3/2
> When this creature enters, choose one —
> • Remove two time counters from target permanent or suspended card.
> • Put two time counters on target permanent with a time counter on it or suspended card.
> Suspend 4—{R}

The engine says it looks for: `time-counters`

**P119a** — for `time-counters` the engine would bring:
**Shivan Meteor** {3}{R}{R} — Sorcery
> Shivan Meteor deals 13 damage to target creature.
> Suspend 2—{1}{R}{R} (Rather than cast this card from your hand, you may pay {1}{R}{R} and exile it with two time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

**P119b** — for `time-counters` the engine would bring:
**Rift Bolt** {2}{R} — Sorcery
> Rift Bolt deals 3 damage to any target.
> Suspend 1—{R} (Rather than cast this card from your hand, you may pay {R} and exile it with a time counter on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

---

### C120
**Treebeard, Gracious Host** {2}{G}{W} — Legendary Creature — Treefolk 0/5
> Trample, ward {2}
> When Treebeard enters, create two Food tokens.
> Whenever you gain life, put that many +1/+1 counters on target Halfling or Treefolk.

The engine says it looks for: `lifegain`, `tribe-halfling|treefolk`

**P120a** — for `tribe-halfling|treefolk` the engine would bring:
**Wickerbough Elder** {3}{G} — Creature — Treefolk Shaman 4/4
> This creature enters with a -1/-1 counter on it.
> {G}, Remove a -1/-1 counter from this creature: Destroy target artifact or enchantment.

**P120b** — for `tribe-halfling|treefolk` the engine would bring:
**Heartwood Treefolk** {2}{G}{G} — Creature — Treefolk 3/4
> Forestwalk (This creature can't be blocked as long as defending player controls a Forest.)

**P120c** — for `lifegain` the engine would bring:
**Dawning Angel** {4}{W} — Creature — Angel 3/2
> Flying
> When this creature enters, you gain 4 life.

**P120d** — for `lifegain` the engine would bring:
**Celestial Unicorn** {2}{W} — Creature — Unicorn 3/2
> Whenever you gain life, put a +1/+1 counter on this creature.
