# Pairing audit cycle-010, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-010/A3.txt.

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
**Cryotheory Adept** {1}{U} — Creature — Human Wizard 2/1
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> {3}{U}, Exile this card from your graveyard: Tap target creature and put a stun counter on it. Activate only as a sorcery. (If a permanent with a stun counter would become untapped, remove one from it instead.)

**P001b** — for `graveyard-ability` the engine would bring:
**Eerie Soultender** {2}{B} — Creature — Spirit Cleric 3/1
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {4}{B}, Exile this card from your graveyard: Return another target creature card from your graveyard to your hand.

---

### C002
**Snare Tactician** {2}{W} — Creature — Human Soldier 2/3
> Whenever you cycle a card, tap target creature an opponent controls.

The engine says it looks for: `cycling`

**P002a** — for `cycling` the engine would bring:
**Yoked Plowbeast** {5}{W}{W} — Creature — Beast 5/5
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P002b** — for `cycling` the engine would bring:
**Djeru's Renunciation** {1}{W} — Instant
> Tap up to two target creatures.
> Cycling {W} ({W}, Discard this card: Draw a card.)

---

### C003
**Superior Spider-Man** {2}{U}{B} — Legendary Creature — Spider Human Hero 4/4
> Mind Swap — You may have Superior Spider-Man enter as a copy of any creature card in a graveyard, except his name is Superior Spider-Man and he's a 4/4 Spider Human Hero in addition to his other types. When you do, exile that card.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P003a** — for `mill` the engine would bring:
**Minister of Inquiries** {U} — Creature — Vedalken Advisor 1/2
> When this creature enters, you get {E}{E} (two energy counters).
> {T}, Pay {E}: Target player mills three cards.

**P003b** — for `mill` the engine would bring:
**Screaming Swarm** {5}{U} — Creature — Bird Horror 4/4
> Flying
> Whenever you attack with one or more creatures, target player mills that many cards. (To mill a card, a player puts the top card of their library into their graveyard.)
> {2}{U}: Put this card from your graveyard into your library second from the top.

**P003c** — for `discard` the engine would bring:
**Gluttonous Guest** {2}{B} — Creature — Vampire 1/4
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a Blood token, you gain 1 life.

**P003d** — for `discard` the engine would bring:
**Aquamoeba** {1}{U} — Creature — Elemental Beast 1/3
> Discard a card: Switch this creature's power and toughness until end of turn.

**P003e** — for `graveyard` the engine would bring:
**Coralhelm Chronicler** {2}{U} — Creature — Merfolk Wizard 2/2
> Whenever you cast a kicked spell, draw a card, then discard a card.
> When this creature enters, look at the top five cards of your library. You may reveal a card with a kicker ability from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

**P003f** — for `graveyard` the engine would bring:
**Enclave Cryptologist** {U} — Creature — Merfolk Wizard 0/1
> Level up {1}{U} ({1}{U}: Put a level counter on this. Level up only as a sorcery.)
> LEVEL 1-2
> 0/1
> {T}: Draw a card, then discard a card.
> LEVEL 3+
> 0/1
> {T}: Draw a card.

---

### C004
**Daring Waverider** {4}{U}{U} — Creature — Otter Wizard 4/4
> When this creature enters, you may cast target instant or sorcery card with mana value 4 or less from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

The engine says it looks for: `has:instant|sorcery+mv<=4`, `mill`

**P004a** — for `mill` the engine would bring:
**Sokka's Haiku** {3}{U}{U} — Instant — Lesson
> Counter target spell.
> Draw a card, then mill three cards.
> Untap target land.

**P004b** — for `mill` the engine would bring:
**Predict** {1}{U} — Instant
> Choose a card name, then target player mills a card. If a card with the chosen name was milled this way, you draw two cards. Otherwise, you draw a card.

**P004c** — for `has:instant|sorcery+mv<=4` the engine would bring:
**Mystic Denial** {1}{U}{U} — Instant
> Counter target creature or sorcery spell.

**P004d** — for `has:instant|sorcery+mv<=4` the engine would bring:
**Phantasmal Form** {2}{U} — Instant
> Until end of turn, up to two target creatures each have base power and toughness 3/3, gain flying, and become blue Illusions in addition to their other colors and types.
> Draw a card.

---

### C005
**Web-Warriors** {4}{G/W} — Creature — Spider Hero 4/3
> When this creature enters, put a +1/+1 counter on each other creature you control.

The engine says it looks for: `tokens`

**P005a** — for `tokens` the engine would bring:
**Sunset Revelry** {1}{W} — Sorcery
> If an opponent has more life than you, you gain 4 life.
> If an opponent controls more creatures than you, create two 1/1 white Human creature tokens.
> If an opponent has more cards in hand than you, draw a card.

**P005b** — for `tokens` the engine would bring:
**Hazel of the Rootbloom** {2}{B}{G} — Legendary Creature — Squirrel Druid 3/5
> {T}, Pay 2 life, Tap X untapped tokens you control: Add X mana in any combination of colors.
> At the beginning of your end step, create a token that's a copy of target token you control. If that token is a Squirrel, instead create two tokens that are copies of it.

---

### C006
**Harbinger of the Hunt** {3}{R}{G} — Creature — Dragon 5/3
> Flying
> {2}{R}: This creature deals 1 damage to each creature without flying.
> {2}{G}: This creature deals 1 damage to each other creature with flying.

The engine says it looks for: `fliers`

**P006a** — for `fliers` the engine would bring:
**Young Red Dragon // Bathe in Gold** {3}{R} // {1}{R} — Creature — Dragon // Instant — Adventure 3/2
> Flying
> This creature can't block. // Create a Treasure token. (Then exile this card. You may cast the creature later from exile.)

**P006b** — for `fliers` the engine would bring:
**Amethyst Dragon // Explosive Crystal** {4}{R}{R} // {4}{R} — Creature — Dragon // Sorcery — Adventure 4/4
> Flying, haste // Explosive Crystal deals 4 damage divided as you choose among any number of targets. (Then exile this card. You may cast the creature later from exile.)

---

### C007
**Charnel Troll** {1}{B}{G} — Creature — Troll 4/4
> Trample
> At the beginning of your upkeep, exile a creature card from your graveyard. If you do, put a +1/+1 counter on this creature. Otherwise, sacrifice it.
> {B}{G}, Discard a creature card: Put a +1/+1 counter on this creature.

The engine says it looks for: `graveyard`, `mill`, `graveyard-ability`

**P007a** — for `graveyard-ability` the engine would bring:
**Adéwalé, Breaker of Chains** {1}{U}{B} — Legendary Creature — Human Assassin Pirate 4/1
> When Adéwalé enters, reveal the top six cards of your library. Put an Assassin, Pirate, or Vehicle card from among them into your hand and the rest on the bottom of your library in a random order.
> Whenever a Vehicle you control deals combat damage to a player, you may return this card from your graveyard to your hand.

**P007b** — for `graveyard-ability` the engine would bring:
**Abzan Devotee** {1}{B} — Creature — Dog Cleric 2/1
> {1}: Add {W}, {B}, or {G}. Activate only once each turn.
> {2}{B}: Return this card from your graveyard to your hand.

**P007c** — for `graveyard` the engine would bring:
**Murderer's Axe** {4} — Artifact — Equipment
> Equipped creature gets +2/+2.
> Equip—Discard a card.

**P007d** — for `graveyard` the engine would bring:
**Prowler, Clawed Thief** {1}{U}{B} — Legendary Creature — Human Rogue Villain 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever another Villain you control enters, Prowler connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P007e** — for `mill` the engine would bring:
**Corpse Appraiser** {U}{B}{R} — Creature — Vampire Rogue 3/3
> When this creature enters, exile up to one target creature card from a graveyard. If a card is put into exile this way, look at the top three cards of your library, then put one of those cards into your hand and the rest into your graveyard.

**P007f** — for `mill` the engine would bring:
**Stubborn Burrowfiend** {1}{G} — Creature — Badger Beast Mount 2/2
> Whenever this creature becomes saddled for the first time each turn, mill two cards, then this creature gets +X/+X until end of turn, where X is the number of creature cards in your graveyard.
> Saddle 2 (Tap any number of other creatures you control with total power 2 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

---

### C008
**Angrath, Captain of Chaos** {2}{B/R}{B/R} — Legendary Planeswalker — Angrath
> Creatures you control have menace.
> −2: Amass Zombies 2. (Put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

The engine says it looks for: `saboteur`

**P008a** — for `saboteur` the engine would bring:
**Intet, the Dreamer** {3}{G}{U}{R} — Legendary Creature — Dragon 6/6
> Flying
> Whenever Intet deals combat damage to a player, you may pay {2}{U}. If you do, exile the top card of your library face down. You may look at that card for as long as it remains exiled. You may play that card without paying its mana cost for as long as Intet remains on the battlefield.

**P008b** — for `saboteur` the engine would bring:
**Falkenrath Forebear** {2}{B} — Creature — Vampire 3/1
> Flying
> This creature can't block.
> Whenever this creature deals combat damage to a player, create a Blood token.
> {B}, Sacrifice two Blood tokens: Return this card from your graveyard to the battlefield.

---

### C009
**Sokka and Suki** {U}{R}{W} — Legendary Creature — Human Warrior Ally 3/3
> Whenever Sokka and Suki or another Ally you control enters, attach up to one target Equipment you control to that creature.
> Whenever an Equipment you control enters, create a 1/1 white Ally creature token.

The engine says it looks for: `equipment`, `tribe-ally`

**P009a** — for `equipment` the engine would bring:
**Heart-Piercer Bow** {2} — Artifact — Equipment
> Whenever equipped creature attacks, this Equipment deals 1 damage to target creature defending player controls.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P009b** — for `equipment` the engine would bring:
**Cranial Ram** {B}{R} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +X/+1, where X is the number of artifacts you control.
> Equip {2}

**P009c** — for `tribe-ally` the engine would bring:
**Cliffhaven Vampire** {2}{W}{B} — Creature — Vampire Warrior Ally 2/4
> Flying
> Whenever you gain life, each opponent loses 1 life.

**P009d** — for `tribe-ally` the engine would bring:
**Flexible Waterbender** {3}{U} — Creature — Human Warrior Ally 2/5
> Vigilance
> Waterbend {3}: This creature has base power and toughness 5/2 until end of turn. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

---

### C010
**Finneas, Ace Archer** {G}{W} — Legendary Creature — Rabbit Archer 2/2
> Reach, vigilance
> Whenever Finneas attacks, put a +1/+1 counter on each other creature you control that's a token or a Rabbit. Then if creatures you control have total power 10 or greater, draw a card.

The engine says it looks for: `counters`, `tokens`, `tribe-rabbit`

**P010a** — for `counters` the engine would bring:
**Yotian Dissident** {G}{W} — Creature — Human Artificer 1/1
> Whenever an artifact you control enters, put a +1/+1 counter on target creature you control.

**P010b** — for `counters` the engine would bring:
**Shinewend** {1}{W} — Creature — Elemental 0/0
> Flying
> This creature enters with a +1/+1 counter on it.
> {1}{W}, Remove a +1/+1 counter from this creature: Destroy target enchantment.

**P010c** — for `tokens` the engine would bring:
**Regal Caracal** {3}{W}{W} — Creature — Cat 3/3
> Other Cats you control get +1/+1 and have lifelink. (Damage dealt by those creatures also causes you to gain that much life.)
> When this creature enters, create two 1/1 white Cat creature tokens with lifelink.

**P010d** — for `tokens` the engine would bring:
**Slimefoot, the Stowaway** {1}{B}{G} — Legendary Creature — Fungus 2/3
> Whenever a Saproling you control dies, Slimefoot deals 1 damage to each opponent and you gain 1 life.
> {4}: Create a 1/1 green Saproling creature token.

**P010e** — for `tribe-rabbit` the engine would bring:
**Hazardroot Herbalist** {2}{G} — Creature — Rabbit Druid 1/4
> Whenever you attack, target creature you control gets +1/+0 until end of turn. If that creature is a token, it also gains deathtouch until end of turn.

**P010f** — for `tribe-rabbit` the engine would bring:
**Loporrit Scout** {2}{G} — Creature — Rabbit Scout 3/2
> Whenever another creature you control enters, this creature gets +1/+1 until end of turn.

---

### C011
**Nalfeshnee** {5}{R} — Creature — Beast Demon 4/6
> Flying
> Whenever you cast a spell from exile, copy it. You may choose new targets for the copy. If it's a permanent spell, the copy gains haste and "At the beginning of the end step, sacrifice this permanent." (A copy of a permanent spell becomes a token.)

The engine says it looks for: `adventure`, `cast-from-exile`, `plot`

**P011a** — for `plot` the engine would bring:
**Slickshot Show-Off** {1}{R} — Creature — Bird Wizard 1/2
> Flying, haste
> Whenever you cast a noncreature spell, this creature gets +2/+0 until end of turn.
> Plot {1}{R} (You may pay {1}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P011b** — for `plot` the engine would bring:
**Brimstone Roundup** {1}{R} — Enchantment
> Whenever you cast your second spell each turn, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."
> Plot {2}{R} (You may pay {2}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P011c** — for `cast-from-exile` the engine would bring:
**Hex Magic** {2}{R} — Sorcery — Arcane
> Exile all the cards from your hand, then draw that many cards. Until the end of your next turn, you may play cards exiled this way.

**P011d** — for `cast-from-exile` the engine would bring:
**Dark-Dweller Oracle** {1}{R} — Creature — Goblin Shaman 2/2
> {1}, Sacrifice a creature: Exile the top card of your library. You may play that card this turn. (You still pay its costs. You can play a land this way only if you have an available land play remaining.)

**P011e** — for `adventure` the engine would bring:
**Amethyst Dragon // Explosive Crystal** {4}{R}{R} // {4}{R} — Creature — Dragon // Sorcery — Adventure 4/4
> Flying, haste // Explosive Crystal deals 4 damage divided as you choose among any number of targets. (Then exile this card. You may cast the creature later from exile.)

**P011f** — for `adventure` the engine would bring:
**Heartflame Duelist // Heartflame Slash** {1}{W} // {2}{R} — Creature — Human Knight // Instant — Adventure 3/1
> Instant and sorcery spells you control have lifelink. // Heartflame Slash deals 3 damage to any target. (Then exile this card. You may cast the creature later from exile.)

---

### C012
**Cid, Timeless Artificer** {2}{W}{U} — Legendary Creature — Human Artificer 4/4
> Artifact creatures and Heroes you control get +1/+1 for each Artificer you control and each Artificer card in your graveyard.
> A deck can have any number of cards named Cid, Timeless Artificer.
> Cycling {W}{U} ({W}{U}, Discard this card: Draw a card.)

The engine says it looks for: `card:Cid,_Timeless_Artificer`, `tribe-artificer`, `tribe-hero`, `has:artifact+creature`

(no card in the pool supplies `card:Cid,_Timeless_Artificer`)

**P012c** — for `tribe-hero` the engine would bring:
**Speedball, New Warrior** {2}{U/R} — Legendary Creature — Human Hero 2/2
> Whenever a player casts a spell that targets Speedball, he gets +2/+2 until end of turn. You may choose new targets for that spell.

**P012d** — for `tribe-hero` the engine would bring:
**Hawkeye, Clint Barton** {3}{W} — Legendary Creature — Human Archer Hero 3/5
> Vigilance (Attacking doesn't cause this creature to tap.)

**P012e** — for `has:artifact+creature` the engine would bring:
**Riddle Gate Gargoyle** {W}{U} — Artifact Creature — Gargoyle 2/2
> Flying
> When this creature enters, you get {E}{E}{E} (three energy counters).
> Whenever you attack, you may pay {E}{E}. When you do, target creature you control gains lifelink until end of turn.

**P012f** — for `has:artifact+creature` the engine would bring:
**Foraging Wickermaw** {2} — Artifact Creature — Scarecrow 1/3
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {1}: Add one mana of any color. This creature becomes that color until end of turn. Activate only once each turn.

---

### C013
**Azra Oddsmaker** {1}{B}{R} — Creature — Azra Warrior 3/3
> At the beginning of combat on your turn, you may discard a card. If you do, choose a creature. Whenever that creature deals combat damage to a player this turn, you draw two cards.

The engine says it looks for: `evasion-granting`, `fliers`, `graveyard-ability`

**P013a** — for `fliers` the engine would bring:
**Fledgling Djinn** {1}{B} — Creature — Djinn 2/2
> Flying
> At the beginning of your upkeep, this creature deals 1 damage to you.

**P013b** — for `fliers` the engine would bring:
**Reckless Imp** {2}{B} — Creature — Imp 2/2
> Flying
> This creature can't block.
> Dash {1}{B} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

**P013c** — for `graveyard-ability` the engine would bring:
**Alien Symbiosis** {1}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1, has menace, and is a Symbiote in addition to its other types.
> You may cast this card from your graveyard by discarding a card in addition to paying its other costs.

**P013d** — for `graveyard-ability` the engine would bring:
**Cauldron Familiar** {B} — Creature — Cat 1/1
> When this creature enters, each opponent loses 1 life and you gain 1 life.
> Sacrifice a Food: Return this card from your graveyard to the battlefield.

**P013e** — for `evasion-granting` the engine would bring:
**Firefist Striker** {1}{R} — Creature — Human Soldier 2/1
> Battalion — Whenever this creature and at least two other creatures attack, target creature can't block this turn.

**P013f** — for `evasion-granting` the engine would bring:
**Item Shopkeep** {1}{R} — Creature — Human Citizen 2/2
> Whenever you attack, target attacking equipped creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)

---

### C014
**Starry-Eyed Skyrider** {2}{W} — Creature — Human Scout 1/3
> Flying
> Whenever this creature attacks, another target creature you control gains flying until end of turn.
> Attacking tokens you control have flying.

The engine says it looks for: `tokens`, `saboteur`

**P014a** — for `saboteur` the engine would bring:
**Medomai the Ageless** {4}{W}{U} — Legendary Creature — Sphinx 4/4
> Flying
> Whenever Medomai deals combat damage to a player, take an extra turn after this one.
> Medomai can't attack during extra turns.

**P014b** — for `saboteur` the engine would bring:
**Tempest Hawk** {2}{W} — Creature — Bird 2/2
> Flying
> Whenever this creature deals combat damage to a player, you may search your library for a card named Tempest Hawk, reveal it, put it into your hand, then shuffle.
> A deck can have any number of cards named Tempest Hawk.

**P014c** — for `tokens` the engine would bring:
**Martial Coup** {X}{W}{W} — Sorcery
> Create X 1/1 white Soldier creature tokens. If X is 5 or more, destroy all other creatures.

**P014d** — for `tokens` the engine would bring:
**Eyes in the Skies** {3}{W} — Instant
> Create a 1/1 white Bird creature token with flying, then populate. (Create a token that's a copy of a creature token you control.)

---

### C015
**Quistis Trepe** {2}{U} — Legendary Creature — Human Wizard 2/2
> Blue Magic — When Quistis Trepe enters, you may cast target instant or sorcery card from a graveyard, and mana of any type can be spent to cast that spell. If that spell would be put into a graveyard, exile it instead.

The engine says it looks for: `spells`, `mill`

**P015a** — for `mill` the engine would bring:
**Merfolk Secretkeeper // Venture Deeper** {U} // {U} — Creature — Merfolk Wizard // Sorcery — Adventure 0/4
>  // Target player mills four cards. (Then exile this card. You may cast the creature later from exile.)

**P015b** — for `mill` the engine would bring:
**Master's Councillors** {1}{U} — Creature — Human Advisor 1/3
> Vigilance
> This creature gets +2/+0 for each graveyard with seven or more cards in it.
> Whenever you draw your second card each turn, target player mills three cards. (They put the top three cards of their library into their graveyard.)

**P015c** — for `spells` the engine would bring:
**Incubation // Incongruity** {G/U} // {1}{G}{U} — Sorcery // Instant
> Look at the top five cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest on the bottom of your library in a random order. // Exile target creature. That creature's controller creates a 3/3 green Frog Lizard creature token.

**P015d** — for `spells` the engine would bring:
**Capsize** {1}{U}{U} — Instant
> Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
> Return target permanent to its owner's hand.

---

### C016
**Thraben Foulbloods** {2}{B} — Creature — Zombie Dog 3/2
> Delirium — This creature gets +1/+1 and has menace as long as there are four or more card types among cards in your graveyard. (A creature with menace can't be blocked except by two or more creatures.)

The engine says it looks for: `graveyard`, `mill`, `discard`

**P016a** — for `discard` the engine would bring:
**Key to the City** {2} — Artifact
> {T}, Discard a card: Up to one target creature can't be blocked this turn.
> Whenever this artifact becomes untapped, you may pay {2}. If you do, draw a card.

**P016b** — for `discard` the engine would bring:
**Inner Demons Gangsters** {3}{B} — Creature — Human Rogue Villain 3/4
> Discard a card: This creature gets +1/+0 and gains menace until end of turn. Activate only as a sorcery. (It can't be blocked except by two or more creatures.)

**P016c** — for `mill` the engine would bring:
**Tyvar, Jubilant Brawler** {1}{B}{G} — Legendary Planeswalker — Tyvar
> You may activate abilities of creatures you control as though those creatures had haste.
> +1: Untap up to one target creature.
> −2: Mill three cards, then you may return a creature card with mana value 2 or less from your graveyard to the battlefield.

**P016d** — for `mill` the engine would bring:
**Atrocious Experiment** {2}{B} — Sorcery
> Target player mills two cards, draws two cards, and loses 2 life. (To mill a card, a player puts the top card of their library into their graveyard.)

**P016e** — for `graveyard` the engine would bring:
**Gurmag Nightwatch** {2/B}{2/G}{2/U} — Creature — Human Ranger 3/3
> When this creature enters, look at the top three cards of your library. You may put one of those cards back on top of your library. Put the rest into your graveyard.

**P016f** — for `graveyard` the engine would bring:
**Sterling Hound** {3} — Artifact Creature — Dog 3/2
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

---

### C017
**Raging Battle Mouse** {1}{R} — Creature — Mouse 2/1
> The second spell you cast each turn costs {1} less to cast.
> Celebration — At the beginning of combat on your turn, if two or more nonland permanents entered the battlefield under your control this turn, target creature you control gets +1/+1 until end of turn.

The engine says it looks for: `spells`, `second-spell`, `tokens`

**P017a** — for `tokens` the engine would bring:
**Goblin Gathering** {2}{R} — Sorcery
> Create a number of 1/1 red Goblin creature tokens equal to two plus the number of cards named Goblin Gathering in your graveyard.

**P017b** — for `tokens` the engine would bring:
**Maskwood Nexus** {4} — Artifact
> Creatures you control are every creature type. The same is true for creature spells you control and creature cards you own that aren't on the battlefield.
> {3}, {T}: Create a 2/2 blue Shapeshifter creature token with changeling. (It is every creature type.)

**P017c** — for `spells` the engine would bring:
**Hate Mirage** {3}{R} — Sorcery
> Choose up to two target creatures you don't control. For each of those creatures, create a token that's a copy of that creature. Those tokens gain haste. Exile them at the beginning of the next end step.

**P017d** — for `spells` the engine would bring:
**Rousing Refrain** {3}{R}{R} — Sorcery
> Add {R} for each card in target opponent's hand. Until end of turn, you don't lose this mana as steps and phases end. Exile Rousing Refrain with three time counters on it.
> Suspend 3—{1}{R} (Rather than cast this card from your hand, you may pay {1}{R} and exile it with three time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

**P017e** — for `second-spell` the engine would bring:
**Flowstone Infusion** {R} — Instant
> Target creature gets +2/-2 until end of turn.

**P017f** — for `second-spell` the engine would bring:
**Burn from Within** {X}{R} — Sorcery
> Burn from Within deals X damage to any target. If a creature is dealt damage this way, it loses indestructible until end of turn. If that creature would die this turn, exile it instead.

---

### C018
**Alpharael, Stonechosen** {3}{B}{B} — Legendary Creature — Human Cleric 3/3
> Ward—Discard a card at random.
> Void — Whenever Alpharael attacks, if a nonland permanent left the battlefield this turn or a spell was warped this turn, defending player loses half their life, rounded up.

The engine says it looks for: `sacrifice`, `interaction`

**P018a** — for `interaction` the engine would bring:
**Sorcerer's Wand** {1} — Artifact — Equipment
> Equipped creature has "{T}: This creature deals 1 damage to target player or planeswalker. If this creature is a Wizard, it deals 2 damage instead."
> Equip {3}

**P018b** — for `interaction` the engine would bring:
**Captivating Vampire** {1}{B}{B} — Creature — Vampire 2/2
> Other Vampire creatures you control get +1/+1.
> Tap five untapped Vampires you control: Gain control of target creature. It becomes a Vampire in addition to its other types.

**P018c** — for `sacrifice` the engine would bring:
**Back on Track** {4}{B} — Sorcery
> Return target creature or Vehicle card from your graveyard to the battlefield. Create a 1/1 colorless Pilot creature token with "This token saddles Mounts and crews Vehicles as though its power were 2 greater."

**P018d** — for `sacrifice` the engine would bring:
**Tenacious Dead** {B} — Creature — Skeleton Warrior 1/1
> When this creature dies, you may pay {1}{B}. If you do, return it to the battlefield tapped under its owner's control.

---

### C019
**Arabella, Abandoned Doll** {R}{W} — Legendary Artifact Creature — Toy 1/3
> Whenever Arabella attacks, it deals X damage to each opponent and you gain X life, where X is the number of creatures you control with power 2 or less.

The engine says it looks for: `tokens`, `has:creature+pow<=2`

**P019a** — for `has:creature+pow<=2` the engine would bring:
**Felidar Savior** {3}{W} — Creature — Cat Beast 2/3
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> When this creature enters, put a +1/+1 counter on each of up to two other target creatures you control.

**P019b** — for `has:creature+pow<=2` the engine would bring:
**Minthara, Merciless Soul** {2}{W}{B} — Legendary Creature — Elf Cleric 2/2
> Minthara has ward {X}, where X is the number of experience counters you have.
> At the beginning of your end step, if a permanent you controlled left the battlefield this turn, you get an experience counter.
> Creatures you control get +1/+0 for each experience counter you have.

**P019c** — for `tokens` the engine would bring:
**Lake-town Lookout** {W} — Creature — Human Scout 1/1
> When this creature dies, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

**P019d** — for `tokens` the engine would bring:
**Baron Bertram Graywater** {2}{W}{B} — Legendary Creature — Vampire Noble 3/4
> Whenever one or more tokens you control enter, create a 1/1 black Vampire Rogue creature token with lifelink. This ability triggers only once each turn.
> {1}{B}, Sacrifice another creature or artifact: Draw a card.

---

### C020
**Baylen, the Haymaker** {R}{G}{W} — Legendary Creature — Rabbit Warrior 4/3
> Tap two untapped tokens you control: Add one mana of any color.
> Tap three untapped tokens you control: Draw a card.
> Tap four untapped tokens you control: Put three +1/+1 counters on Baylen. It gains trample until end of turn.

The engine says it looks for: `tokens`

**P020a** — for `tokens` the engine would bring:
**Farmer Cotton** {X}{G}{W} — Legendary Creature — Halfling Peasant 1/1
> When this creature enters, create X 1/1 white Halfling creature tokens and X Food tokens. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P020b** — for `tokens` the engine would bring:
**Yotia Declares War** {1}{R} — Enchantment — Saga
> Read ahead (Choose a chapter and start with that many lore counters. Add one after your draw step. Skipped chapters don't trigger. Sacrifice after III.)
> I — Create a 0/2 colorless Thopter artifact creature token with flying named Ornithopter.
> II — Tap any number of untapped artifacts you control. When you do, this Saga deals that much damage to target creature or planeswalker.
> III — Up to one target artifact you control becomes an artifact creature with base power and toughness 4/4 until end of turn.

---

### C121
**The Magic Mirror** {6}{U}{U}{U} — Legendary Artifact
> This spell costs {1} less to cast for each instant and sorcery card in your graveyard.
> You have no maximum hand size.
> At the beginning of your upkeep, put a knowledge counter on The Magic Mirror, then draw a card for each knowledge counter on The Magic Mirror.

The engine says it looks for: `graveyard`, `spells`

**P121a** — for `spells` the engine would bring:
**Run Ashore** {4}{U}{U} — Instant
> Choose one or both —
> • The owner of target nonland permanent puts it on their choice of the top or bottom of their library.
> • Return target nonland permanent to its owner's hand.

**P121b** — for `spells` the engine would bring:
**Illuminate** {X}{R} — Sorcery
> Kicker {2}{R} and/or {3}{U} (You may pay an additional {2}{R} and/or {3}{U} as you cast this spell.)
> Illuminate deals X damage to target creature. If this spell was kicked with its {2}{R} kicker, it deals X damage to that creature's controller. If this spell was kicked with its {3}{U} kicker, you draw X cards.

**P121c** — for `graveyard` the engine would bring:
**Doc Ock's Henchmen** {2}{U} — Creature — Human Villain 2/1
> Flash
> Whenever this creature attacks, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P121d** — for `graveyard` the engine would bring:
**Tamiyo Meets the Story Circle** {1}{U} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Until your next turn, whenever a creature attacks you or a planeswalker you control, it gets -2/-0 until end of turn.
> II — Discard any number of cards, then investigate twice for each card discarded this way.
> III — Shuffle up to three target cards from your graveyard into your library.

---

### C122
**Daredevil's Billy Club** {1}{R} — Artifact — Equipment
> When this Equipment enters, it deals 2 damage to any target and 1 damage to you.
> Equipped creature gets +1/+0 and has menace. (It can't be blocked except by two or more creatures.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

The engine says it looks for: `saboteur`

**P122a** — for `saboteur` the engine would bring:
**Bladegriff Prototype** {5} — Artifact Creature — Griffin 3/2
> Flying
> Whenever this creature deals combat damage to a player, destroy target nonland permanent of that player's choice that one of your opponents controls.

**P122b** — for `saboteur` the engine would bring:
**Azra Oddsmaker** {1}{B}{R} — Creature — Azra Warrior 3/3
> At the beginning of combat on your turn, you may discard a card. If you do, choose a creature. Whenever that creature deals combat damage to a player this turn, you draw two cards.

---

### C123
**Dawnhand Dissident** {B} — Creature — Elf Warlock 1/2
> {T}, Blight 1: Surveil 1.
> {T}, Blight 2: Exile target card from a graveyard.
> During your turn, you may cast creature spells from among cards you own exiled with this creature by removing three counters from among creatures you control in addition to paying their other costs.

The engine says it looks for: `counters`

**P123a** — for `counters` the engine would bring:
**Merciless Repurposing** {4}{B}{B} — Instant
> Exile target creature. Incubate 3. (Create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

**P123b** — for `counters` the engine would bring:
**Greta, Sweettooth Scourge** {1}{B}{G} — Legendary Creature — Human Warrior 3/3
> When Greta enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {G}, Sacrifice a Food: Put a +1/+1 counter on target creature. Activate only as a sorcery.
> {1}{B}, Sacrifice a Food: You draw a card and you lose 1 life.

---

### C124
**Feed the Pack** {5}{G} — Enchantment
> At the beginning of your end step, you may sacrifice a nontoken creature. If you do, create X 2/2 green Wolf creature tokens, where X is the sacrificed creature's toughness.

The engine says it looks for: `tokens`, `high-toughness`, `death-trigger`

**P124a** — for `tokens` the engine would bring:
**Kin-Tree Invocation** {B}{G} — Sorcery
> Create an X/X black and green Spirit Warrior creature token, where X is the greatest toughness among creatures you control.

**P124b** — for `tokens` the engine would bring:
**Insidious Roots** {B}{G} — Enchantment
> Creature tokens you control have "{T}: Add one mana of any color."
> Whenever one or more creature cards leave your graveyard, create a 0/1 green Plant creature token, then put a +1/+1 counter on each Plant you control.

**P124c** — for `death-trigger` the engine would bring:
**Treasure Keeper** {4} — Artifact Creature — Construct 3/3
> When this creature dies, reveal cards from the top of your library until you reveal a nonland card with mana value 3 or less. You may cast that card without paying its mana cost. Put all revealed cards not cast this way on the bottom of your library in a random order.

**P124d** — for `death-trigger` the engine would bring:
**Arctic Nishoba** {5}{G} — Creature — Cat Warrior 6/6
> Trample
> Cumulative upkeep {G} or {W} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
> When this creature dies, you gain 2 life for each age counter on it.

**P124e** — for `high-toughness` the engine would bring:
**Earthbending Student** {2}{G} — Creature — Human Warrior Ally 1/3
> When this creature enters, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)
> Land creatures you control have vigilance. (Attacking doesn't cause them to tap.)

**P124f** — for `high-toughness` the engine would bring:
**Tenacious Pup** {G} — Creature — Wolf 1/2
> When this creature enters, you gain 1 life. You get a one-time boon with "When you cast a creature spell, that creature enters with an additional +1/+1 counter, trample counter, and vigilance counter on it."

---

### C125
**Tocasia's Welcome** {2}{W} — Enchantment
> Whenever one or more creatures you control with mana value 3 or less enter, draw a card. This ability triggers only once each turn.

The engine says it looks for: `has:creature+mv<=3`

**P125a** — for `has:creature+mv<=3` the engine would bring:
**Seasoned Consultant** {1}{W} — Creature — Human Detective 1/3
> Whenever you attack with three or more creatures, this creature gets +2/+0 until end of turn.

**P125b** — for `has:creature+mv<=3` the engine would bring:
**Fleet-Footed Monk** {1}{W} — Creature — Human Monk 1/1
> This creature can't be blocked by creatures with power 2 or greater.

---

### C126
**Consecrated by Blood** {2}{B}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 and has flying and "Sacrifice two other creatures: Regenerate this creature." (The next time the creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

The engine says it looks for: `saboteur`, `tokens`

**P126a** — for `saboteur` the engine would bring:
**Dreadhorde Butcher** {B}{R} — Creature — Zombie Warrior 1/1
> Haste
> Whenever this creature deals combat damage to a player or planeswalker, put a +1/+1 counter on this creature.
> When this creature dies, it deals damage equal to its power to any target.

**P126b** — for `saboteur` the engine would bring:
**Dreamstealer** {2}{B} — Creature — Human Wizard 1/2
> Menace
> Whenever this creature deals combat damage to a player, that player discards that many cards.
> Eternalize {4}{B}{B} ({4}{B}{B}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Human Wizard with no mana cost. Eternalize only as a sorcery.)

**P126c** — for `tokens` the engine would bring:
**Rampage of the Valkyries** {3}{W}{B} — Enchantment
> When this enchantment enters, create a 4/4 white Angel creature token with flying and vigilance.
> Whenever an Angel you control dies, each other player sacrifices a creature of their choice.

**P126d** — for `tokens` the engine would bring:
**Inkling Summoning** {1}{W/B}{W/B} — Sorcery — Lesson
> Create a 2/1 white and black Inkling creature token with flying.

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
**Iron Man Armor** {3} — Artifact — Equipment
> When this Equipment enters, attach it to target creature you control.
> Equipped creature gets +2/+1 and has flying.
> {2}: If this Equipment isn't a creature, it becomes a 0/0 Construct Hero artifact creature with flying and "This creature gets +1/+1 for each artifact you control" until end of turn.
> Equip {2}

**P127b** — for `evasion-granting` the engine would bring:
**Evolution Charm** {1}{G} — Instant
> Choose one —
> • Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> • Return target creature card from your graveyard to your hand.
> • Target creature gains flying until end of turn.

---

### C128
**Animation Module** {1} — Artifact
> Whenever one or more +1/+1 counters are put on a permanent you control, you may pay {1}. If you do, create a 1/1 colorless Servo artifact creature token.
> {3}, {T}: Choose a counter on target permanent or player. Give that permanent or player another counter of that kind.

The engine says it looks for: `counters`, `proliferate`

**P128a** — for `proliferate` the engine would bring:
**Contagion Clasp** {2} — Artifact
> When this artifact enters, put a -1/-1 counter on target creature.
> {4}, {T}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P128b** — for `proliferate` the engine would bring:
**Grim Affliction** {2}{B} — Instant
> Put a -1/-1 counter on target creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P128c** — for `counters` the engine would bring:
**Ichor Shade** {2}{B} — Creature — Phyrexian Shade 2/3
> At the beginning of your end step, if an artifact or creature was put into a graveyard from the battlefield this turn, put a +1/+1 counter on this creature.

**P128d** — for `counters` the engine would bring:
**Tributary Instructor** {3}{G} — Creature — Merfolk Shaman 4/4
> Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
> Whenever a creature you control with a +1/+1 counter on it dies, draw a card.

---

### C129
**Michelangelo, Improviser** {3}{G} — Legendary Creature — Mutant Ninja Turtle 4/4
> Sneak {2}{G}{G} (You may cast this spell for {2}{G}{G} if you also return an unblocked attacker you control to hand during the declare blockers step. He enters tapped and attacking.)
> Whenever Michelangelo deals combat damage to a player, you may put a creature card and/or a land card from your hand onto the battlefield.

The engine says it looks for: `evasion-granting`

**P129a** — for `evasion-granting` the engine would bring:
**Gilded Pinions** {2} — Artifact — Equipment
> When this Equipment enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Equipped creature has flying.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P129b** — for `evasion-granting` the engine would bring:
**Bog Badger** {2}{G} — Creature — Badger 3/3
> Kicker {B} (You may pay an additional {B} as you cast this spell.)
> When this creature enters, if it was kicked, creatures you control gain menace until end of turn. (A creature with menace can't be blocked except by two or more creatures.)

---

### C130
**Infinite Guideline Station** {W}{U}{B}{R}{G} — Legendary Artifact — Spacecraft 7/15
> When Infinite Guideline Station enters, create a tapped 2/2 colorless Robot artifact creature token for each multicolored permanent you control.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 12+.)
> 12+ | Flying
> Whenever Infinite Guideline Station attacks, draw a card for each multicolored permanent you control.

The engine says it looks for: `gold`

**P130a** — for `gold` the engine would bring:
**Vish Kal, Blood Arbiter** {4}{W}{B}{B} — Legendary Creature — Vampire 5/5
> Flying, lifelink
> Sacrifice a creature: Put X +1/+1 counters on Vish Kal, where X is the sacrificed creature's power.
> Remove all +1/+1 counters from Vish Kal: Target creature gets -1/-1 until end of turn for each +1/+1 counter removed this way.

**P130b** — for `gold` the engine would bring:
**Scolding Administrator** {W}{B} — Creature — Dwarf Cleric 2/2
> Menace (This creature can't be blocked except by two or more creatures.)
> Repartee — Whenever you cast an instant or sorcery spell that targets a creature, put a +1/+1 counter on this creature.
> When this creature dies, if it had counters on it, put those counters on up to one target creature.

---

### C131
**Gravewaker** {4}{B}{B} — Creature — Bird Spirit 5/5
> Flying (This creature can't be blocked except by creatures with flying or reach.)
> {5}{B}{B}: Return target creature card from your graveyard to the battlefield tapped.

The engine says it looks for: `mill`, `discard`

**P131a** — for `discard` the engine would bring:
**Call the Bloodline** {1}{B} — Enchantment
> {1}, Discard a card: Create a 1/1 black Vampire Knight creature token with lifelink. Activate only once each turn.

**P131b** — for `discard` the engine would bring:
**Scarlet Spider, Kaine** {B}{R} — Legendary Creature — Spider Human Hero 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When Scarlet Spider enters, you may discard a card. If you do, put a +1/+1 counter on him.
> Mayhem {B/R} (You may cast this card from your graveyard for {B/R} if you discarded it this turn. Timing rules still apply.)

**P131c** — for `mill` the engine would bring:
**Unseal the Necropolis** {2}{B} — Instant
> Each player mills three cards. Then you return up to two creature cards from your graveyard to your hand. (To mill three cards, a player puts the top three cards of their library into their graveyard.)

**P131d** — for `mill` the engine would bring:
**Windgrace Acolyte** {4}{B} — Creature — Cat Warrior 3/2
> Flying
> When this creature enters, mill three cards and you gain 3 life.

---

### C132
**Sky Scourer** {1}{B} — Creature — Eldrazi Drone 1/2
> Devoid (This card has no color.)
> Flying
> Whenever you cast a colorless spell, this creature gets +1/+0 until end of turn.

The engine says it looks for: `colorless`

**P132a** — for `colorless` the engine would bring:
**Grid Monitor** {4} — Artifact Creature — Construct 4/6
> You can't cast creature spells.

**P132b** — for `colorless` the engine would bring:
**Ferropede** {3} — Artifact Creature — Insect 1/1
> This creature can't be blocked.
> Whenever this creature deals combat damage to a player, you may remove a counter from target permanent.

---

### C133
**Glacial Dragonhunt** {U}{R} — Sorcery
> Draw a card, then you may discard a card. When you discard a nonland card this way, Glacial Dragonhunt deals 3 damage to target creature.
> Harmonize {4}{U}{R} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

The engine says it looks for: `discard`, `mill`, `graveyard-ability`

**P133a** — for `mill` the engine would bring:
**Sage of Days** {2}{U} — Creature — Human Wizard 3/2
> When this creature enters, look at the top three cards of your library. You may put one of those cards back on top of your library. Put the rest into your graveyard.

**P133b** — for `mill` the engine would bring:
**Platypus-Bear** {1}{G/U} — Creature — Platypus Bear 2/3
> Defender
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)
> As long as there is a Lesson card in your graveyard, this creature can attack as though it didn't have defender.

**P133c** — for `discard` the engine would bring:
**Viashino Lashclaw** {1}{R} — Creature — Lizard Warrior 2/2
> {T}, Discard a card: Creatures you control gain haste until end of turn.

**P133d** — for `discard` the engine would bring:
**Flux** {2}{U} — Sorcery
> Each player discards any number of cards, then draws that many cards.
> Draw a card.

**P133e** — for `graveyard-ability` the engine would bring:
**Abandon the Post** {1}{R} — Sorcery
> Up to two target creatures can't block this turn.
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P133f** — for `graveyard-ability` the engine would bring:
**Goblin Surveyor** {2}{R} — Creature — Goblin Scout 3/2
> Trample
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — {3}, Exile this card from your graveyard: Draw a card.

---

### C134
**Firebender Ascension** {1}{R} — Enchantment
> When this enchantment enters, create a 2/2 red Soldier creature token with firebending 1.
> Whenever a creature you control attacking causes a triggered ability of that creature to trigger, put a quest counter on this enchantment. Then if it has four or more quest counters on it, you may copy that ability. You may choose new targets for the copy.

The engine says it looks for: `attack-trigger`

**P134a** — for `attack-trigger` the engine would bring:
**Thriving Skyclaw** {2}{R}{R} — Creature — Cat Dragon 3/2
> Flying
> When this creature enters, you get {E}{E}{E} (three energy counters).
> Whenever this creature attacks, you may pay {E}{E}{E}. If you do, put a +1/+1 counter on it.

**P134b** — for `attack-trigger` the engine would bring:
**Keldon Warcaller** {1}{R} — Creature — Human Warrior 2/2
> Whenever this creature attacks, put a lore counter on target Saga you control.

---

### C135
**Vohar, Vodalian Desecrator** {U}{B} — Legendary Creature — Phyrexian Merfolk Wizard 1/2
> {T}: Draw a card, then discard a card. If you discarded an instant or sorcery card this way, each opponent loses 1 life and you gain 1 life.
> {2}, Sacrifice Vohar: You may cast target instant or sorcery card from your graveyard this turn. If that spell would be put into your graveyard, exile it instead. Activate only as a sorcery.

The engine says it looks for: `spells`, `graveyard-ability`

**P135a** — for `spells` the engine would bring:
**Daring Demolition** {2}{B}{B} — Sorcery
> Destroy target creature or Vehicle.

**P135b** — for `spells` the engine would bring:
**Schismotivate** {1}{U}{R} — Instant
> Target creature gets +4/+0 until end of turn. Another target creature gets -4/-0 until end of turn.

**P135c** — for `graveyard-ability` the engine would bring:
**Sonic Assault** {1}{U}{R} — Instant
> Tap target creature. Sonic Assault deals 2 damage to that creature's controller.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P135d** — for `graveyard-ability` the engine would bring:
**Moss-Pit Skeleton** {B}{G} — Creature — Plant Skeleton 2/2
> Kicker {3} (You may pay an additional {3} as you cast this spell.)
> If this creature was kicked, it enters with three +1/+1 counters on it.
> Whenever one or more +1/+1 counters are put on a creature you control, if this card is in your graveyard, you may put this card on top of your library.

---

### C136
**Sumala Sentry** {G}{W} — Creature — Elf Archer 1/3
> Reach
> Whenever a face-down permanent you control is turned face up, put a +1/+1 counter on it and a +1/+1 counter on this creature.

The engine says it looks for: `morph`

**P136a** — for `morph` the engine would bring:
**Arashin War Beast** {5}{G}{G} — Creature — Beast 6/6
> Whenever this creature deals combat damage to one or more blocking creatures, manifest the top card of your library. (Put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

**P136b** — for `morph` the engine would bring:
**Daru Sanctifier** {3}{W} — Creature — Human Cleric 1/4
> Morph {1}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
> When this creature is turned face up, destroy target enchantment.

---

### C137
**Tetzin, Gnome Champion // The Golden-Gear Colossus** {U}{R}{W} — Legendary Artifact Creature — Gnome // Legendary Artifact Creature — Gnome 2/2
> Whenever Tetzin or another double-faced artifact you control enters, mill three cards. You may put an artifact card from among them into your hand.
> Craft with six artifacts {4} ({4}, Exile this artifact, Exile the six from among other permanents you control and/or cards from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Vigilance, trample
> Whenever The Golden-Gear Colossus enters or attacks, transform up to one other target double-faced artifact you control. Create two 1/1 colorless Gnome artifact creature tokens.

The engine says it looks for: `artifacts`, `graveyard`

**P137a** — for `artifacts` the engine would bring:
**Dramatist's Puppet** {4} — Artifact Creature — Construct 2/4
> When this creature enters, for each kind of counter on target permanent, put another counter of that kind on it or remove one from it.

**P137b** — for `artifacts` the engine would bring:
**Hedron Matrix** {4} — Artifact — Equipment
> Equipped creature gets +X/+X, where X is its mana value.
> Equip {4}

**P137c** — for `graveyard` the engine would bring:
**Firefright Mage** {R} — Creature — Goblin Spellshaper 1/1
> {1}{R}, {T}, Discard a card: Target creature can't be blocked this turn except by artifact creatures and/or red creatures.

**P137d** — for `graveyard` the engine would bring:
**Mad Prophet** {3}{R} — Creature — Human Shaman 2/2
> Haste
> {T}, Discard a card: Draw a card.

---

### C138
**Sydri, Galvanic Genius** {W}{U}{B} — Legendary Creature — Human Artificer 2/2
> {U}: Target noncreature artifact becomes an artifact creature with power and toughness each equal to its mana value until end of turn.
> {W}{B}: Target artifact creature gains deathtouch and lifelink until end of turn.

The engine says it looks for: `artifacts`

**P138a** — for `artifacts` the engine would bring:
**Paladin Danse, Steel Maverick** {2}{W} — Legendary Artifact Creature — Synth Knight 3/3
> Vigilance, lifelink
> Exile Paladin Danse: Each creature you control that's an artifact or Human gains indestructible until end of turn.

**P138b** — for `artifacts` the engine would bring:
**Serrated Arrows** {4} — Artifact
> This artifact enters with three arrowhead counters on it.
> At the beginning of your upkeep, if there are no arrowhead counters on this artifact, sacrifice it.
> {T}, Remove an arrowhead counter from this artifact: Put a -1/-1 counter on target creature.

---

### C139
**Grim Physician** {B} — Creature — Zombie 1/1
> When this creature dies, target creature an opponent controls gets -1/-1 until end of turn.

The engine says it looks for: `sac-outlet`

**P139a** — for `sac-outlet` the engine would bring:
**Nim Shambler** {2}{B}{B} — Creature — Zombie 2/1
> This creature gets +1/+0 for each artifact you control.
> Sacrifice a creature: Regenerate this creature.

**P139b** — for `sac-outlet` the engine would bring:
**Nantuko Husk** {2}{B} — Creature — Zombie Insect 2/2
> Sacrifice a creature: This creature gets +2/+2 until end of turn.

---

### C140
**Strongarm Monk** {4}{W} — Creature — Human Monk 3/3
> Whenever you cast a noncreature spell, creatures you control get +1/+1 until end of turn.

The engine says it looks for: `noncreature`

**P140a** — for `noncreature` the engine would bring:
**Spiked Pit Trap** {1} — Artifact
> Flash
> {5}, {T}, Sacrifice this artifact: Choose target creature, then roll a d20.
> 1—9 | This artifact deals 5 damage to that creature.
> 10—20 | This artifact deals 5 damage to that creature. Create a Treasure token.

**P140b** — for `noncreature` the engine would bring:
**Altar of the Pantheon** {3} — Artifact
> Your devotion to each color and each combination of colors is increased by one.
> {T}: Add one mana of any color. If you control a God, a Demigod, or a legendary enchantment, you gain 1 life.

---

### C141
**Siege Modification** {1}{R}{R} — Enchantment — Aura
> Enchant creature or Vehicle
> As long as enchanted permanent is a Vehicle, it's a creature in addition to its other types.
> Enchanted creature gets +3/+0 and has first strike.

The engine says it looks for: `vehicles`

**P141a** — for `vehicles` the engine would bring:
**Honeymoon Hearse** {2}{R} — Artifact — Vehicle 5/5
> Trample
> Tap two untapped creatures you control: This Vehicle becomes an artifact creature until end of turn.

**P141b** — for `vehicles` the engine would bring:
**Marauding Dreadship** {2}{R} — Artifact — Vehicle 4/1
> Haste
> When this Vehicle enters, incubate 2. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C142
**Longtusk Cub** {1}{G} — Creature — Cat 2/2
> Whenever this creature deals combat damage to a player, you get {E}{E} (two energy counters).
> Pay {E}{E}: Put a +1/+1 counter on this creature.

The engine says it looks for: `evasion-granting`, `energy`

**P142a** — for `energy` the engine would bring:
**Decoction Module** {2} — Artifact
> Whenever a creature you control enters, you get {E} (an energy counter).
> {4}, {T}: Return target creature you control to its owner's hand.

**P142b** — for `energy` the engine would bring:
**Deadlock Trap** {3} — Artifact
> This artifact enters tapped.
> When this artifact enters, you get {E}{E} (two energy counters).
> {T}, Pay {E}: Tap target creature or planeswalker. Its activated abilities can't be activated this turn.

**P142c** — for `evasion-granting` the engine would bring:
**Psychic Paper** {2} — Artifact — Equipment
> As this Equipment becomes attached to a creature, choose a creature card name and a creature type.
> Equipped creature has ward {1}, it can't be blocked, and its name and creature type are the last chosen name and creature type.
> Equip {2}

**P142d** — for `evasion-granting` the engine would bring:
**Thunderhawk Gunship** {6} — Artifact — Vehicle 6/6
> Flying
> When this Vehicle enters, create two 2/2 white Astartes Warrior creature tokens with vigilance.
> Whenever this Vehicle attacks, attacking creatures you control gain flying until end of turn.
> Crew 2

---

### C143
**Dreadful as the Storm** {2}{U} — Instant
> Target creature has base power and toughness 5/5 until end of turn. The Ring tempts you.

The engine says it looks for: `ring`

**P143a** — for `ring` the engine would bring:
**Bilbo, Retired Burglar** {1}{U}{R} — Legendary Creature — Halfling Rogue 1/3
> When Bilbo enters or leaves the battlefield, the Ring tempts you.
> Whenever Bilbo deals combat damage to a player, create a Treasure token.

**P143b** — for `ring` the engine would bring:
**Elrond, Lord of Rivendell** {2}{U} — Legendary Creature — Elf Noble 3/2
> Whenever Elrond or another creature you control enters, scry 1. If this is the second time this ability has resolved this turn, the Ring tempts you.

---

### C144
**Iron-Fist Pulverizer** {4}{R} — Creature — Giant Warrior 4/5
> Reach
> Whenever you cast your second spell each turn, this creature deals 2 damage to target opponent. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

The engine says it looks for: `second-spell`

**P144a** — for `second-spell` the engine would bring:
**Blinding Flare** {R} — Sorcery
> Strive — This spell costs {R} more to cast for each target beyond the first.
> Any number of target creatures can't block this turn.

**P144b** — for `second-spell` the engine would bring:
**Roku's Mastery** {X}{R}{R} — Instant
> Roku's Mastery deals X damage to target creature. If X is 4 or more, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

---

### C145
**Brainstealer Dragon** {5}{B}{B} — Creature — Dragon Horror 6/6
> Flying
> At the beginning of your end step, exile the top card of each opponent's library. You may play those cards for as long as they remain exiled. If you cast a spell this way, you may spend mana as though it were mana of any color to cast it.
> Whenever a nonland permanent an opponent owns enters the battlefield under your control, they lose life equal to its mana value.

The engine says it looks for: `steal`

**P145a** — for `steal` the engine would bring:
**Slave of Bolas** {3}{U/R}{B} — Sorcery
> Gain control of target creature. Untap that creature. It gains haste until end of turn. Sacrifice it at the beginning of the next end step.

**P145b** — for `steal` the engine would bring:
**Rags // Riches** {2}{B}{B} // {5}{U}{U} — Sorcery // Sorcery
> All creatures get -2/-2 until end of turn. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Each opponent chooses a creature they control. You gain control of those creatures.

---

### C146
**Moonsnare Specialist** {3}{U} — Creature — Human Ninja 2/2
> Ninjutsu {2}{U} ({2}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> When this creature enters, return up to one target creature to its owner's hand.

The engine says it looks for: `etb`, `fliers`

**P146a** — for `etb` the engine would bring:
**Thriving Turtle** {U} — Creature — Turtle 0/3
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, put a +1/+1 counter on it.

**P146b** — for `etb` the engine would bring:
**Exclusion Mage** {2}{U} — Creature — Human Wizard 2/2
> When this creature enters, return target creature an opponent controls to its owner's hand.

**P146c** — for `fliers` the engine would bring:
**Elenda and Azor** {3}{W}{U}{B} — Legendary Creature — Vampire Knight Sphinx 6/6
> Flying, ward {2}
> Whenever Elenda and Azor attacks, you may pay {X}{W}{U}{B}. If you do, draw X cards.
> At the beginning of each end step, you may pay 4 life. If you do, create a number of 1/1 black Vampire Knight creature tokens with lifelink equal to the number of cards you've drawn this turn.

**P146d** — for `fliers` the engine would bring:
**Djinn of the Fountain** {4}{U}{U} — Creature — Djinn 4/4
> Flying
> Whenever you cast an instant or sorcery spell, choose one —
> • This creature gets +1/+1 until end of turn.
> • Exile this creature. Return it to the battlefield under its owner's control at the beginning of the next end step.
> • Scry 1.

---

### C147
**Wanda's Vision** {3}{R}{R} — Enchantment
> Whenever you cast your second spell each turn, exile cards from the top of your library until you exile a nonland card. You may cast that card without paying its mana cost.

The engine says it looks for: `second-spell`

**P147a** — for `second-spell` the engine would bring:
**Gruul Charm** {R}{G} — Instant
> Choose one —
> • Creatures without flying can't block this turn.
> • Gain control of all permanents you own.
> • Gruul Charm deals 3 damage to each creature with flying.

**P147b** — for `second-spell` the engine would bring:
**Chandra's Triumph** {1}{R} — Instant
> Chandra's Triumph deals 3 damage to target creature or planeswalker an opponent controls. Chandra's Triumph deals 5 damage instead if you control a Chandra planeswalker.

---

### C148
**Rimefeather Owl** {5}{U}{U} — Snow Creature — Bird */*
> Flying
> Rimefeather Owl's power and toughness are each equal to the number of snow permanents on the battlefield.
> {1}{S}: Put an ice counter on target permanent.
> Permanents with ice counters on them are snow.

The engine says it looks for: `snow`, `has:land+snow`, `has:permanent+snow`

**P148a** — for `snow` the engine would bring:
**Frost Raptor** {2}{U} — Snow Creature — Bird 2/2
> Flying
> {S}{S}: This creature gains shroud until end of turn. ({S} can be paid with one mana from a snow source. A creature with shroud can't be the target of spells or abilities.)

**P148b** — for `snow` the engine would bring:
**Phyrexian Ironfoot** {3} — Snow Artifact Creature — Phyrexian Construct 3/4
> This creature doesn't untap during your untap step.
> {1}{S}: Untap this creature. ({S} can be paid with one mana from a snow source.)

(no card in the pool supplies `has:land+snow`)

**P148e** — for `has:permanent+snow` the engine would bring:
**Adarkar Windform** {4}{U} — Snow Creature — Illusion 3/3
> Flying
> {1}{S}: Target creature loses flying until end of turn. ({S} can be paid with one mana from a snow source.)

**P148f** — for `has:permanent+snow` the engine would bring:
**Chillerpillar** {3}{U} — Snow Creature — Insect 3/3
> {4}{S}{S}: Monstrosity 2. (If this creature isn't monstrous, put two +1/+1 counters on it and it becomes monstrous. {S} can be paid with one mana from a snow source.)
> As long as this creature is monstrous, it has flying.

---

### C149
**Jace, Cunning Castaway** {1}{U}{U} — Legendary Planeswalker — Jace
> +1: Whenever one or more creatures you control deal combat damage to a player this turn, draw a card, then discard a card.
> −2: Create a 2/2 blue Illusion creature token with "When this token becomes the target of a spell, sacrifice it."
> −5: Create two tokens that are copies of Jace, except they're not legendary.

The engine says it looks for: `graveyard-ability`

**P149a** — for `graveyard-ability` the engine would bring:
**Reconstructed Thopter** {3} — Artifact Creature — Thopter 2/1
> Flying
> Unearth {2} ({2}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P149b** — for `graveyard-ability` the engine would bring:
**Agent of Kotis** {1}{U} — Creature — Human Rogue 2/1
> Renew — {3}{U}, Exile this card from your graveyard: Put two +1/+1 counters on target creature. Activate only as a sorcery.

---

### C150
**Diminisher Witch** {2}{U} — Creature — Human Warlock 3/2
> Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
> When this creature enters, if it was bargained, create a Cursed Role token attached to target creature an opponent controls. (If you control another Role on it, put that one into the graveyard. Enchanted creature is 1/1.)

The engine says it looks for: `sacrifice`, `tokens`, `artifacts`, `enchantments`

**P150a** — for `artifacts` the engine would bring:
**Arcbound Overseer** {8} — Artifact Creature — Golem 0/0
> At the beginning of your upkeep, put a +1/+1 counter on each creature you control with modular.
> Modular 6 (This creature enters with six +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

**P150b** — for `artifacts` the engine would bring:
**Candlestick** {U} — Artifact — Clue Equipment
> Equipped creature gets +1/+1 and has "Whenever this creature attacks, surveil 2." (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> {2}, Sacrifice this Equipment: Draw a card.
> Equip {2}

**P150c** — for `enchantments` the engine would bring:
**Cradle of Safety** {1}{U} — Enchantment — Aura
> Flash
> Enchant creature you control
> When this Aura enters, enchanted creature gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)
> Enchanted creature gets +1/+1.

**P150d** — for `enchantments` the engine would bring:
**Ominous Seas** {1}{U} — Enchantment
> Whenever you draw a card, put a foreshadow counter on this enchantment.
> Remove eight foreshadow counters from this enchantment: Create an 8/8 blue Kraken creature token.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P150e** — for `tokens` the engine would bring:
**Hornet Cannon** {4} — Artifact
> {3}, {T}: Create a 1/1 colorless Insect artifact creature token with flying and haste named Hornet. Destroy it at the beginning of the next end step.

**P150f** — for `tokens` the engine would bring:
**Inquisitive Puppet** {1} — Artifact Creature — Construct 0/2
> When this creature enters, scry 1.
> Exile this creature: Create a 1/1 white Human creature token.

---

### C151
**Fetid Gargantua** {4}{B} — Creature — Horror 4/4
> {2}{B}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)
> Whenever one or more +1/+1 counters are put on this creature, you may draw two cards. If you do, you lose 2 life.

The engine says it looks for: `counter-giver`, `proliferate`

**P151a** — for `counter-giver` the engine would bring:
**Bloodcrazed Hoplite** {1}{B} — Creature — Human Soldier 2/1
> Heroic — Whenever you cast a spell that targets this creature, put a +1/+1 counter on it.
> Whenever a +1/+1 counter is put on this creature, remove a +1/+1 counter from target creature an opponent controls.

**P151b** — for `counter-giver` the engine would bring:
**Intermediate Chirography** {1}{B} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> When this Class enters, create a 2/1 white and black Inkling creature token with flying.
> {1}{B}: Level 2
> Whenever you lose life for the first time each turn, put a +1/+1 counter on target creature you control.
> {2}{B}: Level 3
> At the beginning of each end step, if a modified creature died under your control this turn, create a 2/1 white and black Inkling creature token with flying. (Equipment, Auras you control, and counters are modifications.)

**P151c** — for `proliferate` the engine would bring:
**Grim Affliction** {2}{B} — Instant
> Put a -1/-1 counter on target creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P151d** — for `proliferate` the engine would bring:
**Gulping Scraptrap** {4}{B} — Creature — Phyrexian Horror 4/4
> When this creature enters or dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C152
**Mazzy, Truesword Paladin** {1}{R}{G}{W} — Legendary Creature — Halfling Knight 3/4
> Whenever an enchanted creature attacks one of your opponents, it gets +2/+0 and gains trample until end of turn.
> Whenever an Aura you control is put into your graveyard from the battlefield, exile it. Until the end of your next turn, you may cast that card.

The engine says it looks for: `auras`

**P152a** — for `auras` the engine would bring:
**Warbriar Blessing** {1}{G} — Enchantment — Aura
> Enchant creature you control
> When this Aura enters, enchanted creature fights up to one target creature you don't control. (Each deals damage equal to its power to the other.)
> Enchanted creature gets +0/+2.

**P152b** — for `auras` the engine would bring:
**Feral Invocation** {2}{G} — Enchantment — Aura
> Flash (You may cast this spell any time you could cast an instant.)
> Enchant creature
> Enchanted creature gets +2/+2.

---

### C153
**Ruthless Radrat** {1}{B}{B} — Creature — Rat Mutant 2/2
> Squad—Exile four cards from your graveyard. (As an additional cost to cast this spell, you may pay its squad cost any number of times. When this creature enters, create that many tokens that are copies of it.)
> Menace (This creature can't be blocked except by two or more creatures.)

The engine says it looks for: `graveyard`, `mill`

**P153a** — for `graveyard` the engine would bring:
**Cryptex** {2} — Artifact
> {T}, Collect evidence 3: Add one mana of any color. Put an unlock counter on this artifact. (To collect evidence 3, exile cards with total mana value 3 or greater from your graveyard.)
> Sacrifice this artifact: Surveil 3, then draw three cards. Activate only if this artifact has five or more unlock counters on it.

**P153b** — for `graveyard` the engine would bring:
**Anje, Maid of Dishonor** {2}{B}{R} — Legendary Creature — Vampire 4/5
> Whenever Anje and/or one or more other Vampires you control enter, create a Blood token. This ability triggers only once each turn. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {2}, Sacrifice another creature or a Blood token: Each opponent loses 2 life and you gain 2 life.

**P153c** — for `mill` the engine would bring:
**Testament Bearer** {3}{B} — Creature — Phyrexian Warrior 4/1
> When this creature dies, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

**P153d** — for `mill` the engine would bring:
**Visage of Dread // Dread Osseosaur** {1}{B} — Artifact // Creature — Dinosaur Skeleton Horror
> When this artifact enters, target opponent reveals their hand. You choose an artifact or creature card from it. That player discards that card.
> Craft with two creatures {5}{B} ({5}{B}, Exile this artifact, Exile the two from among creatures you control and/or creature cards in your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Menace
> Whenever this creature enters or attacks, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

---

### C154
**Nimble-Blade Khenra** {1}{R} — Creature — Jackal Warrior 1/3
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)

The engine says it looks for: `noncreature`

**P154a** — for `noncreature` the engine would bring:
**Vibranium Energy Daggers** {1} — Artifact — Equipment
> Indestructible (Effects that say "destroy" don't destroy this Equipment.)
> Equipped creature gets +2/+2.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P154b** — for `noncreature` the engine would bring:
**Ral, Caller of Storms** {4}{U}{R} — Legendary Planeswalker — Ral
> +1: Draw a card.
> −2: Ral deals 3 damage divided as you choose among one, two, or three targets.
> −7: Draw seven cards. Ral deals 7 damage to each creature your opponents control.

---

### C155
**Mindreaver** {U}{U} — Creature — Human Wizard 2/1
> Heroic — Whenever you cast a spell that targets this creature, exile the top three cards of target player's library.
> {U}{U}, Sacrifice this creature: Counter target spell with the same name as a card exiled with this creature.

The engine says it looks for: `heroic`

**P155a** — for `heroic` the engine would bring:
**You Come to a River** {1}{U} — Instant
> Choose one —
> • Fight the Current — Return target nonland permanent to its owner's hand.
> • Find a Crossing — Target creature gets +1/+0 until end of turn and can't be blocked this turn.

**P155b** — for `heroic` the engine would bring:
**Essence Flux** {U} — Instant
> Exile target creature you control, then return that card to the battlefield under its owner's control. If it's a Spirit, put a +1/+1 counter on it.

---

### C156
**Kitsa, Otterball Elite** {1}{U} — Legendary Creature — Otter Wizard 1/3
> Vigilance
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> {T}: Draw a card, then discard a card.
> {2}, {T}: Copy target instant or sorcery spell you control. You may choose new targets for the copy. Activate only if Kitsa's power is 3 or greater.

The engine says it looks for: `spells`, `graveyard-ability`

**P156a** — for `spells` the engine would bring:
**Overwhelming Intellect** {4}{U}{U} — Instant
> Counter target creature spell. Draw cards equal to that spell's mana value.

**P156b** — for `spells` the engine would bring:
**Spell Shrivel** {2}{U} — Instant
> Devoid (This card has no color.)
> Counter target spell unless its controller pays {4}. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.

**P156c** — for `graveyard-ability` the engine would bring:
**Mystical Teachings** {3}{U} — Instant
> Search your library for an instant card or a card with flash, reveal it, put it into your hand, then shuffle.
> Flashback {5}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P156d** — for `graveyard-ability` the engine would bring:
**Glimpse of Freedom** {1}{U} — Instant
> Draw a card.
> Escape—{2}{U}, Exile five other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

---

### C157
**Winter, Cynical Opportunist** {2}{B}{G} — Legendary Creature — Human Warlock 2/5
> Deathtouch
> Whenever Winter attacks, mill three cards.
> Delirium — At the beginning of your end step, you may exile any number of cards from your graveyard with four or more card types among them. If you do, put a permanent card from among them onto the battlefield with a finality counter on it.

The engine says it looks for: `mill`

**P157a** — for `mill` the engine would bring:
**Cauldron's Gift** {4}{B} — Sorcery
> Adamant — If at least three black mana was spent to cast this spell, mill four cards.
> You may choose a creature card in your graveyard. If you do, return it to the battlefield with an additional +1/+1 counter on it.

**P157b** — for `mill` the engine would bring:
**Necron Monolith** {7} — Artifact — Vehicle 7/7
> Flying, indestructible
> Eternity Gate — Whenever this Vehicle attacks, mill three cards. For each creature card milled this way, create a 2/2 black Necron Warrior artifact creature token.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C158
**Bearer of Memory** {2}{G} — Enchantment Creature — Human Monk 3/2
> {5}{G}: Put a +1/+1 counter on target enchantment creature. It gains trample until end of turn.

The engine says it looks for: `has:enchantment+creature`

**P158a** — for `has:enchantment+creature` the engine would bring:
**Humbler of Mortals** {4}{G}{G} — Enchantment Creature — Elemental 5/5
> Constellation — Whenever this creature or another enchantment you control enters, creatures you control gain trample until end of turn.

**P158b** — for `has:enchantment+creature` the engine would bring:
**Nyx Herald** {2}{G} — Enchantment Creature — Centaur Shaman 2/3
> At the beginning of combat on your turn, target enchanted creature or enchantment creature you control gets +1/+1 and gains trample until end of turn.

---

### C159
**Soulblade Corrupter** {4}{B} — Creature — Human Warrior 3/3
> Partner with Soulblade Renewer (When this creature enters, target player may put Soulblade Renewer into their hand from their library, then shuffle.)
> Deathtouch
> Whenever a creature with a +1/+1 counter on it attacks one of your opponents, that creature gains deathtouch until end of turn.

The engine says it looks for: `counters`, `card:Soulblade_Renewer`

**P159a** — for `card:Soulblade_Renewer` the engine would bring:
**Soulblade Renewer** {4}{G} — Creature — Elf Warrior 2/2
> Partner with Soulblade Corrupter (When this creature enters, target player may put Soulblade Corrupter into their hand from their library, then shuffle.)
> When this creature enters, support 2. (Put a +1/+1 counter on each of up to two other target creatures.)

**P159c** — for `counters` the engine would bring:
**Render Speechless** {2}{W}{B} — Sorcery
> Target opponent reveals their hand. You choose a nonland card from it. That player discards that card.
> Put two +1/+1 counters on up to one target creature.

**P159d** — for `counters` the engine would bring:
**Crawl from the Cellar** {B} — Sorcery
> Return target creature card from your graveyard to your hand. Put a +1/+1 counter on up to one target Zombie you control.
> Flashback {3}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C160
**Assaultron Dominator** {1}{R} — Artifact Creature — Robot 2/2
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever an artifact creature you control attacks, you may pay {E}. If you do, put your choice of a +1/+1, first strike, or trample counter on that creature.

The engine says it looks for: `has:artifact+creature`, `energy`

**P160a** — for `energy` the engine would bring:
**The Motherlode, Excavator** {3}{R}{R} — Legendary Artifact Creature — Robot 5/5
> When The Motherlode enters, choose target opponent. You get an amount of {E} (energy counters) equal to the number of nonbasic lands that player controls.
> Whenever The Motherlode attacks, you may pay {E}{E}{E}{E}. When you do, destroy target nonbasic land defending player controls, and creatures that player controls without flying can't block this turn.

**P160b** — for `energy` the engine would bring:
**Synth Eradicator** {2}{R} — Artifact Creature — Synth Soldier 3/3
> Haste
> Whenever this creature attacks, exile the top card of your library. You may get {E}{E} (two energy counters). If you don't, you may play that card this turn.
> {T}, Pay {E}{E}{E}: This creature deals 3 damage to any target.

**P160c** — for `has:artifact+creature` the engine would bring:
**Howling Golem** {3} — Artifact Creature — Golem 2/3
> Whenever this creature attacks or blocks, each player draws a card.

**P160d** — for `has:artifact+creature` the engine would bring:
**Reconstructed Thopter** {3} — Artifact Creature — Thopter 2/1
> Flying
> Unearth {2} ({2}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

---

### C161
**Shimmerwing Chimera** {3}{U} — Enchantment Creature — Chimera 3/2
> Flying
> At the beginning of your upkeep, return up to one other target enchantment you control to its owner's hand.

The engine says it looks for: `enchantments`, `etb`

**P161a** — for `enchantments` the engine would bring:
**Rune of Flight** {1}{U} — Enchantment — Aura Rune
> Enchant permanent
> When this Aura enters, draw a card.
> As long as enchanted permanent is a creature, it has flying.
> As long as enchanted permanent is an Equipment, it has "Equipped creature has flying."

**P161b** — for `enchantments` the engine would bring:
**Zoetic Glyph** {2}{U} — Enchantment — Aura
> Enchant artifact
> Enchanted artifact is a Golem creature with base power and toughness 5/4 in addition to its other types.
> When this Aura is put into a graveyard from the battlefield, discover 3.

**P161c** — for `etb` the engine would bring:
**Mindseeker Oculus** {2}{U} — Creature — Homunculus 2/1
> When this creature enters, empower Jace 4. (Put four loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

**P161d** — for `etb` the engine would bring:
**Noggle Hedge-Mage** {2}{U/R} — Creature — Noggle Wizard 2/2
> When this creature enters, if you control two or more Islands, you may tap two target permanents.
> When this creature enters, if you control two or more Mountains, you may have this creature deal 2 damage to target player or planeswalker.

---

### C162
**Last March of the Ents** {6}{G}{G} — Sorcery
> This spell can't be countered.
> Draw cards equal to the greatest toughness among creatures you control, then put any number of creature cards from your hand onto the battlefield.

The engine says it looks for: `high-toughness`

**P162a** — for `high-toughness` the engine would bring:
**Utopia Mycon** {G} — Creature — Fungus 0/2
> At the beginning of your upkeep, put a spore counter on this creature.
> Remove three spore counters from this creature: Create a 1/1 green Saproling creature token.
> Sacrifice a Saproling: Add one mana of any color.

**P162b** — for `high-toughness` the engine would bring:
**Tajuru Snarecaster** {2}{G} — Creature — Elf Rogue 1/4
> Reach

---

### C163
**Remember the Fallen** {2}{W} — Sorcery
> Choose one or both —
> • Return target creature card from your graveyard to your hand.
> • Return target artifact card from your graveyard to your hand.

The engine says it looks for: `mill`, `discard`, `artifacts`

**P163a** — for `mill` the engine would bring:
**Grindstone** {1} — Artifact
> {3}, {T}: Target player mills two cards. If two cards that share a color were milled this way, repeat this process.

**P163b** — for `mill` the engine would bring:
**Devoted Grafkeeper // Departed Soulkeeper** {W}{U} — Creature — Human Peasant // Creature — Spirit 2/1
> When this creature enters, mill two cards.
> Whenever you cast a spell from your graveyard, tap target creature you don't control.
> Disturb {1}{W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> This creature can block only creatures with flying.
> If Departed Soulkeeper would be put into a graveyard from anywhere, exile it instead.

**P163c** — for `artifacts` the engine would bring:
**Mjölnir, Storm Hammer** {4} — Legendary Artifact — Equipment
> When Mjölnir enters, attach it to target legendary creature you control.
> Whenever equipped creature attacks, tap target creature defending player controls and put a stun counter on it. Then Mjölnir deals damage to each opponent equal to the number of tapped creatures that opponent controls.
> Equip {4}

**P163d** — for `artifacts` the engine would bring:
**Voltaic Construct** {4} — Artifact Creature — Golem Construct 2/2
> {2}: Untap target artifact creature.

**P163e** — for `discard` the engine would bring:
**Celebrate the Mountain-king** {3}{W} — Enchantment
> When this enchantment enters, for each opponent, exile up to one target nonland permanent that player controls until this enchantment leaves the battlefield.
> When this enchantment enters, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

**P163f** — for `discard` the engine would bring:
**Vikya, Scorching Stalwart** {2}{W} — Legendary Creature — Human Warrior 2/4
> Training (Whenever this creature attacks with another creature with greater power, put a +1/+1 counter on this creature.)
> {4}{R}, {Q}, Discard a card: Vikya, Scorching Stalwart deals damage equal to its power to any target. If excess damage was dealt to a creature this way, draw a card. ({Q} is the untap symbol.)

---

### C164
**Astral Drift** {2}{W} — Enchantment
> Whenever you cycle this card or cycle another card while this enchantment is on the battlefield, you may exile target creature. If you do, return that card to the battlefield under its owner's control at the beginning of the next end step.
> Cycling {2}{W} ({2}{W}, Discard this card: Draw a card.)

The engine says it looks for: `cycling`, `etb`

**P164a** — for `cycling` the engine would bring:
**Alabaster Host Intercessor** {5}{W} — Creature — Phyrexian Samurai 3/4
> When this creature enters, exile target creature an opponent controls until this creature leaves the battlefield.
> Plainscycling {2} ({2}, Discard this card: Search your library for a Plains card, reveal it, put it into your hand, then shuffle.)

**P164b** — for `cycling` the engine would bring:
**Djeru's Renunciation** {1}{W} — Instant
> Tap up to two target creatures.
> Cycling {W} ({W}, Discard this card: Draw a card.)

**P164c** — for `etb` the engine would bring:
**Sunscourge Champion** {2}{W} — Creature — Human Wizard 2/3
> When this creature enters, you gain life equal to its power.
> Eternalize—{2}{W}{W}, Discard a card. ({2}{W}{W}, Discard a card, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Human Wizard with no mana cost. Eternalize only as a sorcery.)

**P164d** — for `etb` the engine would bring:
**Thancred Waters** {4}{W} — Legendary Creature — Human Warrior 3/5
> Flash
> Royal Guard — When Thancred Waters enters, another target legendary permanent you control gains indestructible for as long as you control Thancred Waters.
> Whenever you cast a noncreature spell, Thancred Waters gains indestructible until end of turn.

---

### C165
**Feywild Trickster** {2}{U} — Creature — Gnome Warlock 2/2
> Whenever you roll one or more dice, create a 1/1 blue Faerie Dragon creature token with flying.

The engine says it looks for: `dice`

**P165a** — for `dice` the engine would bring:
**Arcane Investigator** {1}{U} — Creature — Elf Wizard 2/1
> Search the Room — {5}{U}: Roll a d20.
> 1—9 | Draw a card.
> 10—20 | Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

**P165b** — for `dice` the engine would bring:
**Pixie Guide** {1}{U} — Creature — Faerie 1/3
> Flying
> Grant an Advantage — If you would roll one or more dice, instead roll that many dice plus one and ignore the lowest roll.

---

### C166
**Mortality Spear** {2}{B}{G} — Instant
> This spell costs {2} less to cast if you gained life this turn.
> Destroy target nonland permanent.

The engine says it looks for: `lifegain`

**P166a** — for `lifegain` the engine would bring:
**Syphon Fuel** {4}{B} — Instant
> Target creature gets -6/-6 until end of turn. You gain 2 life.

**P166b** — for `lifegain` the engine would bring:
**Bloodthirsty Aerialist** {1}{B}{B} — Creature — Vampire Rogue 2/3
> Flying
> Whenever you gain life, put a +1/+1 counter on this creature.

---

### C167
**Changeling Outcast** {B} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> This creature can't block and can't be blocked.

The engine says it looks for: `tribe-any`

**P167a** — for `tribe-any` the engine would bring:
**Shambling Shell** {1}{B}{G} — Creature — Plant Zombie 3/1
> Sacrifice this creature: Put a +1/+1 counter on target creature.
> Dredge 3 (If you would draw a card, you may mill three cards instead. If you do, return this card from your graveyard to your hand.)

**P167b** — for `tribe-any` the engine would bring:
**Graveyard Trespasser // Graveyard Glutton** {2}{B} — Creature — Human Werewolf // Creature — Werewolf 3/3
> Ward—Discard a card.
> Whenever this creature enters or attacks, exile up to one target card from a graveyard. If a creature card was exiled this way, each opponent loses 1 life and you gain 1 life.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Ward—Discard a card.
> Whenever this creature enters or attacks, exile up to two target cards from graveyards. For each creature card exiled this way, each opponent loses 1 life and you gain 1 life.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

---

### C168
**Tablet of Compleation** {2} — Artifact
> {T}: Put an oil counter on this artifact.
> {T}: Add {C}. Activate only if this artifact has two or more oil counters on it.
> {1}, {T}: Draw a card. Activate only if this artifact has five or more oil counters on it.

The engine says it looks for: `proliferate`

**P168a** — for `proliferate` the engine would bring:
**Venomous Brutalizer** {2}{G}{G} — Creature — Phyrexian Knight 4/4
> Toxic 3 (Players dealt combat damage by this creature also get three poison counters.)
> When this creature enters, you may pay {1}{G}. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P168b** — for `proliferate` the engine would bring:
**Pollenbright Druid** {1}{G} — Creature — Elf Druid 1/1
> When this creature enters, choose one —
> • Put a +1/+1 counter on target creature.
> • Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C169
**Roar of the Kha** {1}{W} — Instant
> Choose one —
> • Creatures you control get +1/+1 until end of turn.
> • Untap all creatures you control.
> Entwine {1}{W} (Choose both if you pay the entwine cost.)

The engine says it looks for: `tap-ability`

**P169a** — for `tap-ability` the engine would bring:
**Errant Doomsayers** {1}{W} — Creature — Human Rebel 1/1
> {T}: Tap target creature with toughness 2 or less.

**P169b** — for `tap-ability` the engine would bring:
**Prehistoric Pet** {W} — Creature — Dinosaur Ninja 1/2
> This creature can't be blocked by creatures with greater power.
> {1}{W}, {T}: Return another target creature you control to its owner's hand. Activate only during your turn.

---

### C170
**Harvest Pyre** {1}{R} — Instant
> As an additional cost to cast this spell, exile X cards from your graveyard.
> Harvest Pyre deals X damage to target creature.

The engine says it looks for: `graveyard`, `mill`

**P170a** — for `mill` the engine would bring:
**Wreck and Rebuild** {1}{R}{G} — Sorcery
> Choose one —
> • Destroy target artifact or enchantment.
> • Mill five cards, then you may put a land card from your graveyard onto the battlefield tapped.
> Flashback {3}{R}{G}

**P170b** — for `mill` the engine would bring:
**Advanced Reconstruction** {3}{R} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> At the beginning of your first main phase, mill a card, then exile a card from your graveyard at random. You may play the exiled card this turn.
> {1}{R}: Level 2
> Whenever one or more cards leave your graveyard, this Class deals 2 damage to each opponent.
> {1}{R}: Level 3
> Spells you cast from anywhere other than your hand cost {2} less to cast.

**P170c** — for `graveyard` the engine would bring:
**Twinned Vision** {1}{U/R} — Instant
> Draw a card. If this spell wasn't cast from your hand, draw two cards instead.
> Flashback—{1}{U/R}{U/R}, Discard a card. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P170d** — for `graveyard` the engine would bring:
**Prismari Charm** {U}{R} — Instant
> Choose one —
> • Surveil 2, then draw a card.
> • Prismari Charm deals 1 damage to each of one or two targets.
> • Return target nonland permanent to its owner's hand.
