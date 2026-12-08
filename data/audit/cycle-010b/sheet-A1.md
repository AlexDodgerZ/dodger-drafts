# Pairing audit cycle-010b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-010b/A1.txt.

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

### C021
**Boros Strike-Captain** {1}{R/W}{R/W} — Creature — Minotaur Soldier 3/3
> Battalion — Whenever this creature and at least two other creatures attack, exile the top card of your library. During any turn you attacked with three or more creatures, you may play that card.

The engine says it looks for: `tokens`

**P021a** — for `tokens` the engine would bring:
**Spider-Slayer, Hatred Honed** {2} — Legendary Artifact Creature — Human Villain 2/1
> Whenever Spider-Slayer deals damage to a Spider, destroy that creature.
> {6}, Exile this card from your graveyard: Create two tapped 1/1 colorless Robot artifact creature tokens with flying.

**P021b** — for `tokens` the engine would bring:
**Patient Instructor** {2}{W/U} — Creature — Human Citizen 2/2
> Vigilance
> When this creature enters, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

---

### C022
**Heavyweight Demolisher** {7} — Artifact Creature — Construct 8/6
> Menace
> At the beginning of your upkeep, tap this creature unless you pay {3}.
> Unearth {6}{R}{R} ({6}{R}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

The engine says it looks for: `discard`, `mill`

**P022a** — for `mill` the engine would bring:
**The Fifteenth Doctor** {2}{U}{R} — Legendary Creature — Time Lord Doctor 3/3
> Whenever The Fifteenth Doctor enters or attacks, mill three cards. You may put an artifact card with mana value 2 or 3 from among them into your hand.
> The first nonartifact spell you cast each turn has improvise. (Your artifacts can help cast that spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)

**P022b** — for `mill` the engine would bring:
**Codex Shredder** {1} — Artifact
> {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> {5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

**P022c** — for `discard` the engine would bring:
**Flowstone Channeler** {2}{R} — Creature — Human Spellshaper 2/2
> {1}{R}, {T}, Discard a card: Target creature gets +1/-1 and gains haste until end of turn.

**P022d** — for `discard` the engine would bring:
**Cait, Cage Brawler** {R}{G} — Legendary Creature — Human Warrior 1/1
> During your turn, Cait has indestructible.
> Whenever Cait attacks, you and defending player each draw a card, then discard a card. Put two +1/+1 counters on Cait if you discarded the card with the greatest mana value among those cards or tied for greatest.

---

### C023
**Hauntwoods Shrieker** {1}{G}{G} — Creature — Beast Mutant 3/3
> Whenever this creature attacks, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)
> {1}{G}: Reveal target face-down permanent. If it's a creature card, you may turn it face up.

The engine says it looks for: `morph`

**P023a** — for `morph` the engine would bring:
**Aveline de Grandpré** {2}{G}{G} — Legendary Creature — Human Assassin 3/3
> Deathtouch
> Whenever a creature you control with deathtouch deals combat damage to a player, put that many +1/+1 counters on that creature.
> Disguise {B}{G} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

**P023b** — for `morph` the engine would bring:
**Segmented Krotiq** {5}{G} — Creature — Insect 6/5
> Megamorph {6}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)

---

### C024
**Maestros Initiate** {2}{B} — Creature — Human Citizen 3/1
> {4}{U/R}, Exile this card from your graveyard: Draw two cards, then discard a card.

The engine says it looks for: `discard`, `mill`

**P024a** — for `mill` the engine would bring:
**Codex Shredder** {1} — Artifact
> {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> {5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

**P024b** — for `mill` the engine would bring:
**Yathan Roadwatcher** {1}{W}{B}{G} — Creature — Human Scout 3/3
> When this creature enters, if you cast it, mill four cards. When you do, return target creature card with mana value 3 or less from your graveyard to the battlefield.

**P024c** — for `discard` the engine would bring:
**Trading Post** {4} — Artifact
> {1}, {T}, Discard a card: You gain 4 life.
> {1}, {T}, Pay 1 life: Create a 0/1 white Goat creature token.
> {1}, {T}, Sacrifice a creature: Return target artifact card from your graveyard to your hand.
> {1}, {T}, Sacrifice an artifact: Draw a card.

**P024d** — for `discard` the engine would bring:
**Shriek, Treblemaker** {2}{B/R} — Legendary Creature — Mutant Villain 2/3
> At the beginning of your first main phase, you may discard a card. When you do, target creature can't block this turn.
> Sonic Blast — Whenever a creature an opponent controls dies, Shriek deals 1 damage to that player.

---

### C025
**Formless Genesis** {2}{G} — Kindred Sorcery — Shapeshifter
> Changeling (This card is every creature type.)
> Create an X/X colorless Shapeshifter creature token with changeling and deathtouch, where X is the number of land cards in your graveyard.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

The engine says it looks for: `graveyard`, `discard`, `mill`

**P025a** — for `graveyard` the engine would bring:
**Lunatic Pandora** {1} — Legendary Artifact
> {2}, {T}: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {6}, {T}, Sacrifice Lunatic Pandora: Destroy target nonland permanent.

**P025b** — for `graveyard` the engine would bring:
**Fangkeeper's Familiar** {1}{B}{G}{U} — Creature — Snake 3/3
> Flash
> When this creature enters, choose one —
> • You gain 3 life and surveil 3. (Look at the top three cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> • Destroy target enchantment.
> • Counter target creature spell.

**P025c** — for `discard` the engine would bring:
**Elaborate Firecannon** {2} — Artifact
> This artifact doesn't untap during your untap step.
> {4}, {T}: This artifact deals 2 damage to any target.
> At the beginning of your upkeep, you may discard a card. If you do, untap this artifact.

**P025d** — for `discard` the engine would bring:
**Collector's Vault** {2} — Artifact
> {2}, {T}: Draw a card, then discard a card. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C026
**Resolute Blademaster** {3}{R}{W} — Creature — Human Soldier Ally 2/2
> Rally — Whenever this creature or another Ally you control enters, creatures you control gain double strike until end of turn.

The engine says it looks for: `tribe-ally`

**P026a** — for `tribe-ally` the engine would bring:
**Lantern Scout** {2}{W} — Creature — Human Scout Ally 3/2
> Rally — Whenever this creature or another Ally you control enters, creatures you control gain lifelink until end of turn.

**P026b** — for `tribe-ally` the engine would bring:
**Longshot, Rebel Bowman** {3}{R} — Legendary Creature — Human Rebel Ally 3/3
> Reach (This creature can block creatures with flying.)
> Noncreature spells you cast cost {1} less to cast.
> Whenever you cast a noncreature spell, Longshot deals 2 damage to each opponent.

---

### C027
**Heroes of the Revel** {4}{R} — Creature — Satyr Soldier 4/4
> When this creature enters, create a 1/1 red Satyr creature token with "This token can't block."
> Whenever you cast a spell that targets this creature, creatures you control get +1/+0 until end of turn.

The engine says it looks for: `heroic`

**P027a** — for `heroic` the engine would bring:
**Unnatural Moonrise** {R}{G} — Sorcery
> It becomes night. Until end of turn, target creature gets +1/+0 and gains trample and "Whenever this creature deals combat damage to a player, draw a card."
> Flashback {2}{R}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P027b** — for `heroic` the engine would bring:
**Splinter Twin** {2}{R}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature has "{T}: Create a token that's a copy of this creature, except it has haste. Exile that token at the beginning of the next end step."

---

### C028
**Astelli Reclaimer** {3}{W}{W} — Creature — Angel Warrior 5/4
> Flying
> When this creature enters, return target noncreature, nonland permanent card with mana value X or less from your graveyard to the battlefield, where X is the amount of mana spent to cast this creature.
> Warp {2}{W}

The engine says it looks for: `graveyard`, `mill`, `discard`, `artifacts`

**P028a** — for `graveyard` the engine would bring:
**Senate Guildmage** {W}{U} — Creature — Human Wizard 2/2
> {W}, {T}: You gain 2 life.
> {U}, {T}: Draw a card, then discard a card.

**P028b** — for `graveyard` the engine would bring:
**Icatian Crier** {2}{W} — Creature — Human Spellshaper 1/1
> {1}{W}, {T}, Discard a card: Create two 1/1 white Citizen creature tokens.

**P028c** — for `mill` the engine would bring:
**Yathan Roadwatcher** {1}{W}{B}{G} — Creature — Human Scout 3/3
> When this creature enters, if you cast it, mill four cards. When you do, return target creature card with mana value 3 or less from your graveyard to the battlefield.

**P028d** — for `mill` the engine would bring:
**Grindstone** {1} — Artifact
> {3}, {T}: Target player mills two cards. If two cards that share a color were milled this way, repeat this process.

---

### C029
**Arcade Gannon** {2}{W}{U} — Legendary Creature — Human Doctor 2/3
> {T}: Draw a card, then discard a card. Put a quest counter on Arcade Gannon.
> For Auld Lang Syne — Once during each of your turns, you may cast an artifact or Human spell from your graveyard with mana value less than or equal to the number of quest counters on Arcade Gannon.

The engine says it looks for: `artifacts`, `has:human`, `graveyard-ability`

**P029a** — for `has:human` the engine would bring:
**Magus of the Moat** {2}{W}{W} — Creature — Human Wizard 0/3
> Creatures without flying can't attack.

**P029b** — for `has:human` the engine would bring:
**Daily Bugle Reporters** {3}{W} — Creature — Human Citizen 2/3
> When this creature enters, choose one —
> • Puff Piece — Put a +1/+1 counter on each of up to two target creatures.
> • Investigative Journalism — Return target creature card with mana value 2 or less from your graveyard to your hand.

**P029c** — for `artifacts` the engine would bring:
**Manriki-Gusari** {2} — Artifact — Equipment
> Equipped creature gets +1/+2 and has "{T}: Destroy target Equipment."
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P029d** — for `artifacts` the engine would bring:
**Watchful Automaton** {3} — Artifact Creature — Construct 2/2
> {2}{U}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

---

### C030
**Troyan, Gutsy Explorer** {1}{G}{U} — Legendary Creature — Vedalken Scout 1/3
> {T}: Add {G}{U}. Spend this mana only to cast spells with mana value 5 or greater or spells with {X} in their mana costs.
> {U}, {T}: Draw a card, then discard a card.

The engine says it looks for: `has:card+mv>=5`, `x-spells`, `graveyard-ability`

**P030a** — for `graveyard-ability` the engine would bring:
**Silvan Reveler** {2}{G}{U} — Creature — Elf Citizen 3/2
> When this creature enters, draw a card, then discard a card. If you discard a land card this way, put it from your graveyard onto the battlefield tapped.
> Landfall — Whenever a land you control enters, you may pay {1}{G}{U}. If you do, return this card from your graveyard to your hand.

**P030b** — for `graveyard-ability` the engine would bring:
**Bookwurm** {7}{G} — Creature — Wurm 7/7
> Trample
> When this creature enters, you gain 3 life and draw a card.
> {2}{G}: Put this card from your graveyard into your library third from the top.

**P030c** — for `x-spells` the engine would bring:
**Breakthrough** {X}{U} — Sorcery
> Draw four cards, then choose X cards in your hand and discard the rest.

**P030d** — for `x-spells` the engine would bring:
**Savage Twister** {X}{R}{G} — Sorcery
> Savage Twister deals X damage to each creature.

---

### C031
**Frilled Cave-Wurm** {3}{U} — Creature — Salamander Wurm 2/5
> Descend 4 — This creature gets +2/+0 as long as there are four or more permanent cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P031a** — for `discard` the engine would bring:
**Dreamscape Artist** {1}{U} — Creature — Human Spellshaper 1/1
> {2}{U}, {T}, Discard a card, Sacrifice a land: Search your library for up to two basic land cards, put them onto the battlefield, then shuffle.

**P031b** — for `discard` the engine would bring:
**Psychatog** {1}{U}{B} — Creature — Atog 1/2
> Discard a card: This creature gets +1/+1 until end of turn.
> Exile two cards from your graveyard: This creature gets +1/+1 until end of turn.

**P031c** — for `mill` the engine would bring:
**Surrounded by Orcs** {3}{U} — Sorcery
> Amass Orcs 3, then target player mills X cards, where X is the amassed Army's power. (To amass Orcs 3, put three +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

**P031d** — for `mill` the engine would bring:
**Mental Note** {U} — Instant
> Mill two cards.
> Draw a card.

---

### C032
**Sanctum Lurker** {2}{B} — Creature — Horror 3/2
> When this creature enters, empower Jace 1.
> Planeswalkers you control aren't put into their owners' graveyards for having 0 loyalty.
> Planeswalkers you control have "[+2]: This planeswalker deals 1 damage to each opponent and you gain 1 life."

The engine says it looks for: `planeswalkers`

**P032a** — for `planeswalkers` the engine would bring:
**Ob Nixilis, the Hate-Twisted** {3}{B}{B} — Legendary Planeswalker — Nixilis
> Whenever an opponent draws a card, Ob Nixilis deals 1 damage to that player.
> −2: Destroy target creature. Its controller draws two cards.

**P032b** — for `planeswalkers` the engine would bring:
**Kaito Shizuki** {1}{U}{B} — Legendary Planeswalker — Kaito
> At the beginning of your end step, if Kaito entered this turn, he phases out.
> +1: Draw a card. Then discard a card unless you attacked this turn.
> −2: Create a 1/1 blue Ninja creature token with "This token can't be blocked."
> −7: You get an emblem with "Whenever a creature you control deals combat damage to a player, search your library for a blue or black creature card, put it onto the battlefield, then shuffle."

---

### C033
**The Meathook Massacre** {X}{B}{B} — Legendary Enchantment
> When The Meathook Massacre enters, each creature gets -X/-X until end of turn.
> Whenever a creature you control dies, each opponent loses 1 life.
> Whenever a creature an opponent controls dies, you gain 1 life.

The engine says it looks for: `removal`, `sac-outlet`, `tokens`

**P033a** — for `tokens` the engine would bring:
**Cogwork Assembler** {3} — Artifact Creature — Assembly-Worker 2/3
> {7}: Create a token that's a copy of target artifact. That token gains haste. Exile it at the beginning of the next end step.

**P033b** — for `tokens` the engine would bring:
**Necromaster Dragon** {3}{U}{B} — Creature — Dragon 4/4
> Flying
> Whenever this creature deals combat damage to a player, you may pay {2}. If you do, create a 2/2 black Zombie creature token and each opponent mills two cards.

**P033c** — for `sac-outlet` the engine would bring:
**Pyre of Heroes** {2} — Artifact
> {2}, {T}, Sacrifice a creature: Search your library for a creature card that shares a creature type with the sacrificed creature and has mana value equal to 1 plus that creature's mana value. Put that card onto the battlefield, then shuffle. Activate only as a sorcery.

**P033d** — for `sac-outlet` the engine would bring:
**Vampire Aristocrat** {2}{B} — Creature — Vampire Rogue Noble 2/2
> Sacrifice a creature: This creature gets +2/+2 until end of turn.

---

### C034
**Oona's Grace** {2}{U} — Instant
> Target player draws a card.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

The engine says it looks for: `discard`, `mill`

**P034a** — for `discard` the engine would bring:
**Thrór's Map** {2} — Legendary Artifact
> When Thrór's Map enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}: Draw a card, then discard a card.

**P034b** — for `discard` the engine would bring:
**Silvergill Peddler** {2}{U} — Creature — Merfolk Citizen 2/3
> Whenever this creature becomes tapped, draw a card, then discard a card.

**P034c** — for `mill` the engine would bring:
**Inspiration from Beyond** {2}{U} — Sorcery
> Mill three cards, then return an instant or sorcery card from your graveyard to your hand.
> Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P034d** — for `mill` the engine would bring:
**Mindeye Drake** {4}{U} — Creature — Drake 2/5
> Flying
> When this creature dies, target player mills five cards.

---

### C035
**Thriving Rhino** {2}{G} — Creature — Rhino 2/3
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, put a +1/+1 counter on it.

The engine says it looks for: `energy`

**P035a** — for `energy` the engine would bring:
**Aetherstream Leopard** {2}{G} — Creature — Cat 2/3
> Trample
> When this creature enters, you get {E} (an energy counter).
> Whenever this creature attacks, you may pay {E}. If you do, it gets +2/+0 until end of turn.

**P035b** — for `energy` the engine would bring:
**Electrostatic Pummeler** {3} — Artifact Creature — Construct 1/1
> When this creature enters, you get {E}{E}{E} (three energy counters).
> Pay {E}{E}{E}: This creature gets +X/+X until end of turn, where X is its power.

---

### C036
**Silumgar's Scorn** {U}{U} — Instant
> As an additional cost to cast this spell, you may reveal a Dragon card from your hand.
> Counter target spell unless its controller pays {1}. If you revealed a Dragon card or controlled a Dragon as you cast this spell, counter that spell instead.

The engine says it looks for: `has:dragon`

**P036a** — for `has:dragon` the engine would bring:
**Dragonfly Swarm** {1}{U}{R} — Creature — Dragon Insect */3
> Flying, ward {1} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
> This creature's power is equal to the number of noncreature, nonland cards in your graveyard.
> When this creature dies, if there's a Lesson card in your graveyard, draw a card.

**P036b** — for `has:dragon` the engine would bring:
**Juvenile Mist Dragon** {3}{U}{U} — Creature — Dragon 4/3
> Flying
> Confounding Clouds — When this creature enters, for each opponent, tap up to one target creature that player controls. Each of those creatures doesn't untap during its controller's next untap step.

---

### C037
**Bellowing Mauler** {4}{B} — Creature — Ogre Warrior 4/6
> At the beginning of your end step, each player loses 4 life unless they sacrifice a nontoken creature of their choice.

The engine says it looks for: `tokens`, `death-trigger`

**P037a** — for `death-trigger` the engine would bring:
**Gleaming Barrier** {2} — Artifact Creature — Wall 0/4
> Defender
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P037b** — for `death-trigger` the engine would bring:
**Vengeful Strangler // Strangling Grasp** {1}{B} — Creature — Human Rogue // Enchantment — Aura 2/1
> This creature can't block.
> When this creature dies, return it to the battlefield transformed under your control attached to target creature or planeswalker an opponent controls. // Enchant creature or planeswalker an opponent controls
> At the beginning of your upkeep, enchanted permanent's controller sacrifices a nonland permanent of their choice, then that player loses 1 life.

**P037c** — for `tokens` the engine would bring:
**Nuisance Engine** {3} — Artifact
> {2}, {T}: Create a 0/1 colorless Pest artifact creature token.

**P037d** — for `tokens` the engine would bring:
**At Knifepoint** {1}{B}{R} — Enchantment
> During your turn, outlaws you control have first strike. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)
> Whenever you commit a crime, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery." This ability triggers only once each turn.

---

### C038
**Sanctum Weaver** {1}{G} — Enchantment Creature — Dryad 0/2
> {T}: Add X mana of any one color, where X is the number of enchantments you control.

The engine says it looks for: `enchantments`

**P038a** — for `enchantments` the engine would bring:
**Feral Invocation** {2}{G} — Enchantment — Aura
> Flash (You may cast this spell any time you could cast an instant.)
> Enchant creature
> Enchanted creature gets +2/+2.

**P038b** — for `enchantments` the engine would bring:
**Eusocial Engineering** {3}{G}{G} — Enchantment
> Landfall — Whenever a land you control enters, create a 2/2 colorless Robot artifact creature token.
> Warp {1}{G} (You may cast this card from your hand for its warp cost. Exile this enchantment at the beginning of the next end step, then you may cast it from exile on a later turn.)

---

### C039
**Yotian Frontliner** {1} — Artifact Creature — Soldier 1/1
> Whenever this creature attacks, another target creature you control gets +1/+1 until end of turn.
> Unearth {W} ({W}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

The engine says it looks for: `discard`, `mill`

**P039a** — for `mill` the engine would bring:
**Grindstone** {1} — Artifact
> {3}, {T}: Target player mills two cards. If two cards that share a color were milled this way, repeat this process.

**P039b** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

**P039c** — for `discard` the engine would bring:
**Icatian Crier** {2}{W} — Creature — Human Spellshaper 1/1
> {1}{W}, {T}, Discard a card: Create two 1/1 white Citizen creature tokens.

**P039d** — for `discard` the engine would bring:
**Bag of Holding** {1} — Artifact
> Whenever you discard a card, exile that card from your graveyard.
> {2}, {T}: Draw a card, then discard a card.
> {4}, {T}, Sacrifice this artifact: Return all cards exiled with this artifact to their owner's hand.

---

### C040
**Shepherd of the Clouds** {4}{W} — Creature — Pegasus 4/3
> Flying, vigilance
> When this creature enters, return target permanent card with mana value 3 or less from your graveyard to your hand. Return that card to the battlefield instead if you control a Mount.

The engine says it looks for: `graveyard`, `tribe-mount`, `mill`

**P040a** — for `mill` the engine would bring:
**Stirring Honormancer** {2}{W}{W/B}{B} — Creature — Rhino Bard 4/5
> When this creature enters, look at the top X cards of your library, where X is the number of creatures you control. Put one of those cards into your hand and the rest into your graveyard.

**P040b** — for `mill` the engine would bring:
**Millikin** {2} — Artifact Creature — Construct 0/1
> {T}, Mill a card: Add {C}. (Activate only as an instant. To mill a card, put the top card of your library into your graveyard.)

**P040c** — for `tribe-mount` the engine would bring:
**Changeling Wayfinder** {3} — Creature — Shapeshifter 1/2
> Changeling (This card is every creature type.)
> When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

**P040d** — for `tribe-mount` the engine would bring:
**Prideful Feastling** {2}{W/B} — Creature — Shapeshifter 2/3
> Changeling (This card is every creature type.)
> Lifelink

---

### C041
**Helvault** {3} — Legendary Artifact
> {1}, {T}: Exile target creature you control.
> {7}, {T}: Exile target creature you don't control.
> When Helvault is put into a graveyard from the battlefield, return all cards exiled with it to the battlefield under their owners' control.

The engine says it looks for: `etb`

**P041a** — for `etb` the engine would bring:
**Phyrexian Ingester** {6}{U} — Creature — Phyrexian Beast 3/3
> Imprint — When this creature enters, you may exile target nontoken creature.
> This creature gets +X/+Y, where X is the exiled creature card's power and Y is its toughness.

**P041b** — for `etb` the engine would bring:
**Faerie Harbinger** {3}{U} — Creature — Faerie Wizard 2/2
> Flash
> Flying
> When this creature enters, you may search your library for a Faerie card, reveal it, then shuffle and put that card on top.

---

### C042
**Martyr for the Cause** {1}{W} — Creature — Human Soldier 2/2
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`, `sac-outlet`

**P042a** — for `counters` the engine would bring:
**Twilight Drover** {2}{W} — Creature — Spirit 1/1
> Whenever a creature token leaves the battlefield, put a +1/+1 counter on this creature.
> {2}{W}, Remove a +1/+1 counter from this creature: Create two 1/1 white Spirit creature tokens with flying.

**P042b** — for `counters` the engine would bring:
**Reputable Merchant** {2/W}{2/B}{2/G} — Creature — Human Citizen 2/2
> When this creature enters or dies, put a +1/+1 counter on target creature you control.

**P042c** — for `sac-outlet` the engine would bring:
**Martyred Rusalka** {W} — Creature — Spirit 1/1
> {W}, Sacrifice a creature: Target creature can't attack this turn.

**P042d** — for `sac-outlet` the engine would bring:
**Helm of Possession** {4} — Artifact
> You may choose not to untap this artifact during your untap step.
> {2}, {T}, Sacrifice a creature: Gain control of target creature for as long as you control this artifact and this artifact remains tapped.

---

### C043
**Hell's Caretaker** {3}{B} — Creature — Horror 1/1
> {T}, Sacrifice a creature: Return target creature card from your graveyard to the battlefield. Activate only during your upkeep.

The engine says it looks for: `etb`, `graveyard`, `death-trigger`, `tokens`, `discard`, `mill`

**P043a** — for `discard` the engine would bring:
**Elusive Tormentor // Insidious Mist** {2}{B}{B} — Creature — Vampire Wizard // Creature — Elemental 4/4
> {1}, Discard a card: Transform this creature. // Hexproof, indestructible
> This creature can't block and can't be blocked.
> Whenever this creature attacks and isn't blocked, you may pay {2}{B}. If you do, transform it.

**P043b** — for `discard` the engine would bring:
**Network Terminal** {3} — Artifact
> {T}: Add one mana of any color.
> {1}, {T}, Tap another untapped artifact you control: Draw a card, then discard a card.

**P043c** — for `mill` the engine would bring:
**Nashi, Searcher in the Dark** {U}{B} — Legendary Creature — Rat Ninja Wizard 2/2
> Menace
> Whenever Nashi deals combat damage to a player, you mill that many cards. You may put any number of legendary and/or enchantment cards from among them into your hand. If you put no cards into your hand this way, put a +1/+1 counter on Nashi.

**P043d** — for `mill` the engine would bring:
**Mindwrack Harpy** {3}{B} — Enchantment Creature — Harpy 3/2
> Flying
> At the beginning of combat on your turn, each player mills three cards.

---

### C044
**Dovin's Dismissal** {2}{W}{U} — Instant
> Put up to one target tapped creature on top of its owner's library. You may search your library and/or graveyard for a card named Dovin, Architect of Law, reveal it, and put it into your hand. If you search your library this way, shuffle.

The engine says it looks for: `card:Dovin,_Architect_of_Law`, `tapper`

**P044a** — for `tapper` the engine would bring:
**Mysterious Tome // Chilling Chronicle** {2}{U} — Artifact — Book // Artifact — Book
> {2}, {T}: Draw a card. Transform this artifact. // {1}, {T}: Tap target nonland permanent. Transform this artifact.

**P044b** — for `tapper` the engine would bring:
**Permafrost Trap** {2}{U}{U} — Instant — Trap
> If an opponent had a green creature enter the battlefield under their control this turn, you may pay {U} rather than pay this spell's mana cost.
> Tap up to two target creatures. Those creatures don't untap during their controller's next untap step.

**P044c** — for `card:Dovin,_Architect_of_Law` the engine would bring:
**Dovin, Architect of Law** {4}{W}{U} — Legendary Planeswalker — Dovin
> +1: You gain 2 life and draw a card.
> −1: Tap target creature. It doesn't untap during its controller's next untap step.
> −9: Tap all permanents target opponent controls. That player skips their next untap step.

---

### C045
**Devouring Swarm** {1}{B}{B} — Creature — Insect 2/1
> Flying
> Sacrifice a creature: This creature gets +1/+1 until end of turn.

The engine says it looks for: `death-trigger`, `tokens`

**P045a** — for `tokens` the engine would bring:
**Bloodsoaked Altar** {4}{B}{B} — Artifact
> {T}, Pay 2 life, Discard a card, Sacrifice a creature: Create a 5/5 black Demon creature token with flying. Activate only as a sorcery.

**P045b** — for `tokens` the engine would bring:
**Ghoulish Procession** {1}{B} — Enchantment
> Whenever one or more nontoken creatures die, create a 2/2 black Zombie creature token with decayed. This ability triggers only once each turn. (A creature with decayed can't block. When it attacks, sacrifice it at end of combat.)

**P045c** — for `death-trigger` the engine would bring:
**Guardian Automaton** {4} — Artifact Creature — Construct 3/3
> When this creature dies, you gain 3 life.

**P045d** — for `death-trigger` the engine would bring:
**Workshop Assistant** {3} — Artifact Creature — Construct 1/2
> When this creature dies, return another target artifact card from your graveyard to your hand.

---

### C046
**Astral Slide** {2}{W} — Enchantment
> Whenever a player cycles a card, you may exile target creature. If you do, return that card to the battlefield under its owner's control at the beginning of the next end step.

The engine says it looks for: `cycling`, `etb`

**P046a** — for `cycling` the engine would bring:
**Djeru's Resolve** {W} — Instant
> Untap target creature. Prevent all damage that would be dealt to it this turn.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P046b** — for `cycling` the engine would bring:
**Shimmering Barrier** {1}{W} — Creature — Wall 1/3
> Defender (This creature can't attack.)
> First strike
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P046c** — for `etb` the engine would bring:
**Earth Kingdom Soldier** {4}{G/W} — Creature — Human Soldier 3/4
> Vigilance
> When this creature enters, put a +1/+1 counter on each of up to two target creatures you control.

**P046d** — for `etb` the engine would bring:
**Loxodon Hierarch** {2}{G}{W} — Creature — Elephant Cleric 4/4
> When this creature enters, you gain 4 life.
> {G}{W}, Sacrifice this creature: Regenerate each creature you control.

---

### C047
**Goblin Furrier** {1}{R} — Creature — Goblin Warrior 2/2
> Prevent all damage that this creature would deal to snow creatures.

The engine says it looks for: `has:creature+snow`

**P047a** — for `has:creature+snow` the engine would bring:
**Karplusan Wolverine** {R} — Snow Creature — Wolverine Beast 1/1
> Whenever this creature becomes blocked, you may have it deal 1 damage to any target.

**P047b** — for `has:creature+snow` the engine would bring:
**Svella, Ice Shaper** {1}{R}{G} — Legendary Snow Creature — Troll Warrior 2/4
> {3}, {T}: Create a colorless snow artifact token named Icy Manalith with "{T}: Add one mana of any color."
> {6}{R}{G}, {T}: Look at the top four cards of your library. You may cast a spell from among them without paying its mana cost. Put the rest on the bottom of your library in a random order.

---

### C048
**Magnivore** {2}{R}{R} — Creature — Lhurgoyf */*
> Haste (This creature can attack and {T} as soon as it comes under your control.)
> Magnivore's power and toughness are each equal to the number of sorcery cards in all graveyards.

The engine says it looks for: `has:sorcery`, `mill`

**P048a** — for `has:sorcery` the engine would bring:
**Wreck and Rebuild** {1}{R}{G} — Sorcery
> Choose one —
> • Destroy target artifact or enchantment.
> • Mill five cards, then you may put a land card from your graveyard onto the battlefield tapped.
> Flashback {3}{R}{G}

**P048b** — for `has:sorcery` the engine would bring:
**Pyrotechnics** {4}{R} — Sorcery
> Pyrotechnics deals 4 damage divided as you choose among any number of targets.

**P048c** — for `mill` the engine would bring:
**Excavated Wall** {1} — Artifact Creature — Wall 0/4
> Defender
> {1}, {T}: Mill a card. (Put the top card of your library into your graveyard.)

**P048d** — for `mill` the engine would bring:
**Heretic's Punishment** {4}{R} — Enchantment
> {3}{R}: Choose any target, then mill three cards. This enchantment deals damage to that permanent or player equal to the greatest mana value among the milled cards.

---

### C049
**Leap of Flame** {U}{R} — Instant
> Replicate {U}{R} (When you cast this spell, copy it for each time you paid its replicate cost. You may choose new targets for the copies.)
> Target creature gets +1/+0 and gains flying and first strike until end of turn.

The engine says it looks for: `saboteur`

**P049a** — for `saboteur` the engine would bring:
**Screeching Silcaw** {1}{U} — Creature — Bird 1/2
> Flying
> Metalcraft — Whenever this creature deals combat damage to a player, if you control three or more artifacts, that player mills four cards.

**P049b** — for `saboteur` the engine would bring:
**Rapacious One** {5}{R} — Creature — Eldrazi Drone 5/4
> Trample
> Whenever this creature deals combat damage to a player, create that many 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."

---

### C050
**Archetype of Aggression** {1}{R}{R} — Enchantment Creature — Human Warrior 3/2
> Creatures you control have trample.
> Creatures your opponents control lose trample and can't have or gain trample.

The engine says it looks for: `buff`

**P050a** — for `buff` the engine would bring:
**Inferno Fist** {1}{R} — Enchantment — Aura
> Enchant creature you control
> Enchanted creature gets +2/+0.
> {R}, Sacrifice this Aura: This Aura deals 2 damage to any target.

**P050b** — for `buff` the engine would bring:
**Storm Strike** {R} — Instant
> Target creature gets +1/+0 and gains first strike until end of turn. Scry 1.

---

### C051
**Family's Favor** {2}{G} — Enchantment
> Whenever you attack, put a shield counter on target attacking creature. Until end of turn, it gains "Whenever this creature deals combat damage to a player, remove a shield counter from it. If you do, draw a card." (If a creature with a shield counter on it would be dealt damage or destroyed, remove a shield counter from it instead.)

The engine says it looks for: `fliers`, `evasion-granting`

**P051a** — for `evasion-granting` the engine would bring:
**Skinwing** {4} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +2/+2 and has flying.
> Equip {6}

**P051b** — for `evasion-granting` the engine would bring:
**Glaive of the Guildpact** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 for each Gate you control and has vigilance and menace. (A creature with menace can't be blocked except by two or more creatures.)
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P051c** — for `fliers` the engine would bring:
**Drakewing Krasis** {1}{G}{U} — Creature — Lizard Drake 3/1
> Flying, trample

**P051d** — for `fliers` the engine would bring:
**Arashin Sovereign** {5}{G}{W} — Creature — Dragon 6/6
> Flying
> When this creature dies, you may put it on your choice of the top or bottom of its owner's library.

---

### C052
**Coalstoke Gearhulk** {1}{B}{B}{R}{R} — Artifact Creature — Construct 5/4
> Menace, deathtouch
> When this creature enters, put target creature card with mana value 4 or less from a graveyard onto the battlefield under your control with a finality counter on it. That creature gains menace, deathtouch, and haste. At the beginning of your next end step, exile that creature.

The engine says it looks for: `mill`

**P052a** — for `mill` the engine would bring:
**One Ring to Rule Them All** {2}{B}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — The Ring tempts you, then each player mills cards equal to your Ring-bearer's power.
> II — Destroy all nonlegendary creatures.
> III — Each opponent loses 1 life for each creature card in that player's graveyard.

**P052b** — for `mill` the engine would bring:
**Tyvar, Jubilant Brawler** {1}{B}{G} — Legendary Planeswalker — Tyvar
> You may activate abilities of creatures you control as though those creatures had haste.
> +1: Untap up to one target creature.
> −2: Mill three cards, then you may return a creature card with mana value 2 or less from your graveyard to the battlefield.

---

### C053
**Foot Chopper** {1}{B} — Artifact — Equipment
> When this Equipment enters, create a 1/1 black Ninja creature token, then attach this Equipment to it.
> Equipped creature has flying.
> Whenever equipped creature deals combat damage to a player, you may sacrifice it. If you do, draw cards equal to its power.
> Equip {2}

The engine says it looks for: `saboteur`

**P053a** — for `saboteur` the engine would bring:
**Snooping Page** {1}{W}{B} — Creature — Human Cleric 2/3
> Repartee — Whenever you cast an instant or sorcery spell that targets a creature, this creature can't be blocked this turn.
> Whenever this creature deals combat damage to a player, you draw a card and lose 1 life.

**P053b** — for `saboteur` the engine would bring:
**Hoard Robber** {1}{B} — Creature — Tiefling Rogue 1/3
> Whenever this creature deals combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C054
**Mirror March** {5}{R} — Enchantment
> Whenever a nontoken creature you control enters, flip a coin until you lose a flip. For each flip you won, create a token that's a copy of that creature. Those tokens gain haste. Exile them at the beginning of the next end step.

The engine says it looks for: `etb`

**P054a** — for `etb` the engine would bring:
**Adder-Staff Boggart** {1}{R} — Creature — Goblin Warrior 2/1
> When this creature enters, clash with an opponent. If you win, put a +1/+1 counter on this creature. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

**P054b** — for `etb` the engine would bring:
**Myr Kinsmith** {4} — Artifact Creature — Myr 3/1
> When this creature enters, you may search your library for a Myr card, reveal it, put it into your hand, then shuffle.

---

### C055
**Cradle of Vitality** {3}{W} — Enchantment
> Whenever you gain life, you may pay {1}{W}. If you do, put a +1/+1 counter on target creature for each 1 life you gained.

The engine says it looks for: `lifegain`

**P055a** — for `lifegain` the engine would bring:
**Serra Ascendant** {W} — Creature — Human Monk 1/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> As long as you have 30 or more life, this creature gets +5/+5 and has flying.

**P055b** — for `lifegain` the engine would bring:
**Shuttle Ace** {4}{W} — Creature — Kelpien Pilot 4/4
> During your turn, this creature has flying.
> Whenever this creature becomes tapped, you gain 2 life.

---

### C056
**The War Doctor** {2}{R}{W} — Legendary Creature — Time Lord Doctor 3/5
> Whenever one or more other permanents phase out and whenever one or more other cards are put into exile from anywhere, put a time counter on The War Doctor.
> Whenever The War Doctor attacks, it deals damage equal to the number of time counters on it to any target. If a creature dealt damage this way would die this turn, exile it instead.

The engine says it looks for: `opp-exile`

**P056a** — for `opp-exile` the engine would bring:
**Kefka, Dancing Mad** {5}{B}{R} — Legendary Creature — Human Wizard 6/6
> During your turn, Kefka has indestructible.
> At the beginning of your end step, exile a card at random from each opponent's graveyard. You may cast any number of spells from among cards exiled this way without paying their mana costs. Then each player who owns a spell you cast this way loses life equal to its mana value.

**P056b** — for `opp-exile` the engine would bring:
**Revoke Existence** {1}{W} — Sorcery
> Exile target artifact or enchantment.

---

### C057
**Paragon of Modernity** {4} — Artifact Creature — Angel Warrior 2/2
> Flying
> {3}: This creature gets +1/+1 until end of turn. If exactly three colors of mana were spent to activate this ability, put a +1/+1 counter on it instead.

The engine says it looks for: `mana-sink`

**P057a** — for `mana-sink` the engine would bring:
**Oscorp Research Team** {3}{U} — Creature — Human Scientist 1/5
> {6}{U}: Draw two cards.

**P057b** — for `mana-sink` the engine would bring:
**Temporal Aperture** {2} — Artifact
> {5}, {T}: Shuffle your library, then reveal the top card. Until end of turn, for as long as that card remains on top of your library, play with the top card of your library revealed and you may play that card without paying its mana cost. (If it has X in its mana cost, X is 0.)

---

### C058
**Ogre Slumlord** {3}{B}{B} — Creature — Ogre Rogue 3/3
> Whenever another nontoken creature dies, you may create a 1/1 black Rat creature token.
> Rats you control have deathtouch.

The engine says it looks for: `sacrifice`, `tribe-rat`, `sac-outlet`

**P058a** — for `sacrifice` the engine would bring:
**Goblin Plate Mail** {1}{B/R} — Artifact — Equipment
> When this Equipment enters, amass Goblins 1, then attach this Equipment to the amassed Army. (To amass Goblins 1, put a +1/+1 counter on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)
> Equipped creature gets +1/+0 and has menace.
> Equip {4}

**P058b** — for `sacrifice` the engine would bring:
**Ultron Drone** {3} — Artifact Creature — Robot Villain 2/3
> Power-up — {6}: Put two +1/+1 counters on this creature and create a 2/2 colorless Robot Villain artifact creature token. (Activate each power-up ability only once. Reduce the cost by its mana cost if it entered this turn.)

**P058c** — for `sac-outlet` the engine would bring:
**Hungry Ghoul** {1}{B} — Creature — Zombie 2/2
> {1}, Sacrifice another creature: Put a +1/+1 counter on this creature.

**P058d** — for `sac-outlet` the engine would bring:
**Nita, Forum Conciliator** {1}{W}{B} — Legendary Creature — Human Advisor 2/3
> Whenever you cast a spell you don't own, put a +1/+1 counter on each creature you control.
> {2}, Sacrifice another creature: Exile target instant or sorcery card from an opponent's graveyard. You may cast it this turn, and mana of any type can be spent to cast that spell. If that spell would be put into a graveyard, exile it instead. Activate only as a sorcery.

---

### C059
**Took Reaper** {1}{W} — Creature — Halfling Peasant 2/1
> When this creature dies, the Ring tempts you.

The engine says it looks for: `sac-outlet`, `ring`

**P059a** — for `sac-outlet` the engine would bring:
**Pious Evangel // Wayward Disciple** {2}{W} — Creature — Human Cleric // Creature — Human Cleric 2/2
> Whenever this creature or another creature you control enters, you gain 1 life.
> {2}, {T}, Sacrifice another permanent: Transform this creature. // Whenever this creature or another creature you control dies, target opponent loses 1 life and you gain 1 life.

**P059b** — for `sac-outlet` the engine would bring:
**Ayli, Eternal Pilgrim** {W}{B} — Legendary Creature — Kor Cleric 2/3
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> {1}, Sacrifice another creature: You gain life equal to the sacrificed creature's toughness.
> {1}{W}{B}, Sacrifice another creature: Exile target nonland permanent. Activate only if you have at least 10 life more than your starting life total.

**P059c** — for `ring` the engine would bring:
**Slip On the Ring** {1}{W} — Instant
> Exile target creature you own, then return it to the battlefield under your control. The Ring tempts you.

**P059d** — for `ring` the engine would bring:
**Now for Wrath, Now for Ruin!** {3}{W} — Sorcery
> Put a +1/+1 counter on each creature you control. They gain vigilance until end of turn. The Ring tempts you.

---

### C060
**Forsaken Monument** {5} — Legendary Artifact
> Colorless creatures you control get +2/+2.
> Whenever you tap a permanent for {C}, add an additional {C}.
> Whenever you cast a colorless spell, you gain 2 life.

The engine says it looks for: `artifacts`, `colorless`, `colorless-mana`

**P060a** — for `colorless-mana` the engine would bring:
**Tower Worker** {3} — Artifact Creature — Assembly-Worker 1/3
> Reach
> {T}: Add {C}. If you control creatures named Mine Worker and Power Plant Worker, add {C}{C}{C} instead.

**P060b** — for `colorless-mana` the engine would bring:
**Palladium Myr** {3} — Artifact Creature — Myr 2/2
> {T}: Add {C}{C}.

**P060c** — for `colorless` the engine would bring:
**Lembas** {2} — Artifact — Food
> When this artifact enters, scry 1, then draw a card.
> {2}, {T}, Sacrifice this artifact: You gain 3 life.
> When this artifact is put into a graveyard from the battlefield, its owner shuffles it into their library.

**P060d** — for `colorless` the engine would bring:
**Opaline Unicorn** {3} — Artifact Creature — Unicorn 1/2
> {T}: Add one mana of any color.

---

### C061
**Fuel for the Cause** {2}{U}{U} — Instant
> Counter target spell, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`

**P061a** — for `counters` the engine would bring:
**Arsenal Thresher** {2}{W/B}{U} — Artifact Creature — Construct 2/2
> As this creature enters, you may reveal any number of other artifact cards from your hand. This creature enters with a +1/+1 counter on it for each card revealed this way.

**P061b** — for `counters` the engine would bring:
**Untethered Express** {4} — Artifact — Vehicle 4/4
> Trample
> Whenever this Vehicle attacks, put a +1/+1 counter on it.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C062
**Nobody** {1}{U/R}{U/R} — Artifact Creature — Human Hero 3/2
> When this creature enters, return up to one other target artifact you control to its owner's hand. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

The engine says it looks for: `artifacts`, `etb`

**P062a** — for `artifacts` the engine would bring:
**Samurai's Katana** {2}{R} — Artifact — Equipment
> Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
> Equipped creature gets +2/+2, has trample and haste, and is a Samurai in addition to its other types.
> Murasame — Equip {5}

**P062b** — for `artifacts` the engine would bring:
**Obsidian Battle-Axe** {3} — Kindred Artifact — Warrior Equipment
> Equipped creature gets +2/+1 and has haste.
> Whenever a Warrior creature enters, you may attach this Equipment to it.
> Equip {3}

**P062c** — for `etb` the engine would bring:
**Ivora, Insatiable Heir** {1}{R} — Legendary Creature — Vampire Warrior 1/1
> Trample
> When Ivora enters and whenever it deals combat damage to a player, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever you discard a card, put a +1/+1 counter on Ivora.

**P062d** — for `etb` the engine would bring:
**General Traag, Heart of Stone** {3}{R}{R} — Legendary Artifact Creature — Elemental Soldier 4/3
> Trample
> When General Traag enters, you may sacrifice another artifact. When you do, General Traag deals 4 damage to target creature.

---

### C063
**Vedalken Infiltrator** {1}{U} — Creature — Vedalken Rogue 1/3
> This creature can't be blocked.
> Metalcraft — This creature gets +1/+0 as long as you control three or more artifacts.

The engine says it looks for: `artifacts`

**P063a** — for `artifacts` the engine would bring:
**Paleontologist's Pick-Axe // Dinosaur Headdress** {2} — Artifact — Equipment // Artifact — Equipment
> Whenever equipped creature attacks, draw a card, then discard a card.
> Equip {1}
> Craft with one or more creatures {5} ({5}, Exile this artifact, Exile one or more creatures you control and/or creature cards from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // When this Equipment enters, attach it to target creature you control.
> As this Equipment becomes attached to a creature, choose an exiled creature card used to craft this Equipment.
> Equipped creature is a copy of the last chosen card.
> Equip {2}

**P063b** — for `artifacts` the engine would bring:
**Untethered Express** {4} — Artifact — Vehicle 4/4
> Trample
> Whenever this Vehicle attacks, put a +1/+1 counter on it.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C064
**Vraska, the Silencer** {1}{B}{G} — Legendary Creature — Gorgon Assassin 3/3
> Deathtouch
> Whenever a nontoken creature an opponent controls dies, you may pay {1}. If you do, return that card to the battlefield tapped under your control. It's a Treasure artifact with "{T}, Sacrifice this artifact: Add one mana of any color," and it loses all other card types.

The engine says it looks for: `removal`

**P064a** — for `removal` the engine would bring:
**Giltspire Avenger** {G}{W}{U} — Creature — Human Soldier 2/2
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
> {T}: Destroy target creature that dealt damage to you this turn.

**P064b** — for `removal` the engine would bring:
**Over the Edge** {1}{G} — Sorcery
> Choose one —
> • Destroy target artifact or enchantment.
> • Target creature you control explores, then it explores again. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on that creature, then put the card back or put it into your graveyard. Then repeat this process.)

---

### C065
**Grim Captain's Call** {2}{B} — Sorcery
> Return a Pirate card from your graveyard to your hand, then do the same for Vampire, Dinosaur, and Merfolk.

The engine says it looks for: `tribe-pirate|vampire|dinosaur|merfolk`, `discard`, `mill`

**P065a** — for `mill` the engine would bring:
**Ravenous Gigamole** {3}{B} — Creature — Mole Horror 2/3
> When this creature enters, mill three cards. You may put a creature card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

**P065b** — for `mill` the engine would bring:
**Scavenger's Talent** {B} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> Whenever one or more creatures you control die, create a Food token. This ability triggers only once each turn.
> {1}{B}: Level 2
> Whenever you sacrifice a permanent, target player mills two cards.
> {2}{B}: Level 3
> At the beginning of your end step, you may sacrifice three other nonland permanents. If you do, return a creature card from your graveyard to the battlefield with a finality counter on it.

**P065c** — for `discard` the engine would bring:
**Shriek, Treblemaker** {2}{B/R} — Legendary Creature — Mutant Villain 2/3
> At the beginning of your first main phase, you may discard a card. When you do, target creature can't block this turn.
> Sonic Blast — Whenever a creature an opponent controls dies, Shriek deals 1 damage to that player.

**P065d** — for `discard` the engine would bring:
**Mindless Automaton** {4} — Artifact Creature — Construct 0/0
> This creature enters with two +1/+1 counters on it.
> {1}, Discard a card: Put a +1/+1 counter on this creature.
> Remove two +1/+1 counters from this creature: Draw a card.

---

### C066
**Spitting Hydra** {3}{R}{R} — Creature — Hydra 0/0
> This creature enters with four +1/+1 counters on it.
> {1}{R}, Remove a +1/+1 counter from this creature: It deals 1 damage to target creature.

The engine says it looks for: `proliferate`

**P066a** — for `proliferate` the engine would bring:
**Contagion Clasp** {2} — Artifact
> When this artifact enters, put a -1/-1 counter on target creature.
> {4}, {T}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P066b** — for `proliferate` the engine would bring:
**Volt Charge** {2}{R} — Instant
> Volt Charge deals 3 damage to any target. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C067
**Soldevi Machinist** {1}{U} — Creature — Human Wizard Artificer 1/1
> {T}: Add {C}{C}. Spend this mana only to activate abilities of artifacts.

The engine says it looks for: `artifacts`, `activated-ability`

**P067a** — for `artifacts` the engine would bring:
**Arcanist's Owl** {W/U}{W/U}{W/U}{W/U} — Artifact Creature — Bird 3/3
> Flying
> When this creature enters, look at the top four cards of your library. You may reveal an artifact or enchantment card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

**P067b** — for `artifacts` the engine would bring:
**Silent Dart** {1} — Artifact
> {4}, {T}, Sacrifice this artifact: It deals 3 damage to target creature.

**P067c** — for `activated-ability` the engine would bring:
**Dathon, His Heart Open** {G}{U}{R} — Legendary Creature — Tamarian Officer 3/3
> Whenever you cast an enchantment spell, draw a card. If it's a Saga spell, Dathon deals 2 damage to each opponent.
> {2}: Choose a counter on target enchantment you control. Put another counter of that kind on it. Activate only as a sorcery.

**P067d** — for `activated-ability` the engine would bring:
**Impossible Man** {2}{U} — Legendary Creature — Alien Shapeshifter 1/4
> Flying
> {2}{U}: Impossible Man becomes a copy of another target permanent until end of turn, except his name is Impossible Man.

---

### C068
**Istvan, Butcher of Eln** {1}{B}{B}{B} — Legendary Creature — Human 1/3
> Istvan attacks each combat if able.
> Prevent all damage that would be dealt to Istvan by creatures.
> Whenever a creature an opponent controls dies, put two +1/+1 counters on Istvan.

The engine says it looks for: `sacrifice`, `removal`

**P068a** — for `removal` the engine would bring:
**Grixis Charm** {U}{B}{R} — Instant
> Choose one —
> • Return target permanent to its owner's hand.
> • Target creature gets -4/-4 until end of turn.
> • Creatures you control get +2/+0 until end of turn.

**P068b** — for `removal` the engine would bring:
**Grim Contest** {1}{B}{G} — Instant
> Choose target creature you control and target creature an opponent controls. Each of those creatures deals damage equal to its toughness to the other.

**P068c** — for `sacrifice` the engine would bring:
**Transmogrant Altar** {3} — Artifact
> {B}, {T}, Sacrifice a creature: Add {C}{C}{C}.
> {2}, {T}, Sacrifice a creature: Create a 3/3 colorless Zombie artifact creature token. Activate only as a sorcery.

**P068d** — for `sacrifice` the engine would bring:
**Recursive Recruitment** {2}{U}{B} — Sorcery
> Create two 2/2 colorless Wizard Soldier creature tokens named Cadet. If this spell was cast from a graveyard, put a +1/+1 counter on each of them for every three cards in your graveyard.
> Flashback {6}{U}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C069
**Loading Zone** {3}{G} — Enchantment
> If one or more counters would be put on a creature, Spacecraft, or Planet you control, twice that many of each of those kinds of counters are put on it instead.
> Warp {G} (You may cast this card from your hand for its warp cost. Exile this enchantment at the beginning of the next end step, then you may cast it from exile on a later turn.)

The engine says it looks for: `counters`

**P069a** — for `counters` the engine would bring:
**Beastie Beatdown** {R}{G} — Sorcery
> Choose target creature you control and target creature an opponent controls.
> Delirium — If there are four or more card types among cards in your graveyard, put two +1/+1 counters on the creature you control.
> The creature you control deals damage equal to its power to the creature an opponent controls.

**P069b** — for `counters` the engine would bring:
**Kumena, Tyrant of Orazca** {1}{G}{U} — Legendary Creature — Merfolk Shaman 2/4
> Tap another untapped Merfolk you control: Kumena can't be blocked this turn.
> Tap three untapped Merfolk you control: Draw a card.
> Tap five untapped Merfolk you control: Put a +1/+1 counter on each Merfolk you control.

---

### C070
**Up the Beanstalk** {1}{G} — Enchantment
> When this enchantment enters and whenever you cast a spell with mana value 5 or greater, draw a card.

The engine says it looks for: `has:card+mv>=5`

**P070a** — for `has:card+mv>=5` the engine would bring:
**Skeletal Swarming** {3}{B}{G} — Enchantment
> Each Skeleton you control has trample, attacks each combat if able, and gets +X/+0, where X is the number of other Skeletons you control.
> At the beginning of your end step, create a tapped 1/1 black Skeleton creature token. If a creature died this turn, create two of those tokens instead.

**P070b** — for `has:card+mv>=5` the engine would bring:
**Engineered Might** {3}{G}{W} — Sorcery
> Choose one —
> • Target creature gets +5/+5 and gains trample until end of turn.
> • Creatures you control get +2/+2 and gain vigilance until end of turn.
