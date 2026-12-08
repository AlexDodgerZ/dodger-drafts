# Pairing audit cycle-010, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-010/A2.txt.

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

### C071
**Sadistic Skymarcher** {2}{B} — Creature — Vampire Soldier 2/2
> As an additional cost to cast this spell, reveal a Vampire card from your hand or pay {1}.
> Flying, lifelink

The engine says it looks for: `has:vampire`

**P071a** — for `has:vampire` the engine would bring:
**Bloodrage Vampire** {2}{B} — Creature — Vampire 3/1
> Bloodthirst 1 (If an opponent was dealt damage this turn, this creature enters with a +1/+1 counter on it.)

**P071b** — for `has:vampire` the engine would bring:
**Expedition Skulker** {1}{B} — Creature — Vampire Rogue 2/2
> This creature has deathtouch as long as you control another Rogue. (Any amount of damage it deals to a creature is enough to destroy it.)

---

### C072
**Nashi, Moon Sage's Scion** {1}{B}{B} — Legendary Creature — Rat Ninja 3/2
> Ninjutsu {3}{B} ({3}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever Nashi deals combat damage to a player, exile the top card of each player's library. Until end of turn, you may play one of those cards. If you cast a spell this way, pay life equal to its mana value rather than paying its mana cost.

The engine says it looks for: `evasion-granting`, `fliers`

**P072a** — for `evasion-granting` the engine would bring:
**Aeronaut's Wings** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has flying.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P072b** — for `evasion-granting` the engine would bring:
**Sleeper's Robe** {U}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature has fear. (It can't be blocked except by artifact creatures and/or black creatures.)
> Whenever enchanted creature deals combat damage to an opponent, you may draw a card.

**P072c** — for `fliers` the engine would bring:
**Bone Picker** {3}{B} — Creature — Bird 3/2
> This spell costs {3} less to cast if a creature died this turn.
> Flying, deathtouch

**P072d** — for `fliers` the engine would bring:
**Zanikev Locust** {5}{B} — Creature — Insect 3/3
> Flying
> Scavenge {2}{B}{B} ({2}{B}{B}, Exile this card from your graveyard: Put a number of +1/+1 counters equal to this card's power on target creature. Scavenge only as a sorcery.)

---

### C073
**Iceberg Cancrix** {1}{U} — Snow Creature — Crab 0/4
> Whenever another snow permanent you control enters, you may have target player mill two cards.

The engine says it looks for: `snow`, `has:permanent+snow`

**P073a** — for `snow` the engine would bring:
**Moritte of the Frost** {2}{G}{U}{U} — Legendary Snow Creature — Shapeshifter 0/0
> Changeling (This card is every creature type.)
> You may have Moritte enter as a copy of a permanent you control, except it's legendary and snow in addition to its other types and, if it's a creature, it enters with two additional +1/+1 counters on it and has changeling.

**P073b** — for `snow` the engine would bring:
**Replicating Ring** {3} — Snow Artifact
> {T}: Add one mana of any color.
> At the beginning of your upkeep, put a night counter on this artifact. Then if it has eight or more night counters on it, remove all of them and create eight colorless snow artifact tokens named Replicated Ring with "{T}: Add one mana of any color."

**P073c** — for `has:permanent+snow` the engine would bring:
**Moritte of the Frost** {2}{G}{U}{U} — Legendary Snow Creature — Shapeshifter 0/0
> Changeling (This card is every creature type.)
> You may have Moritte enter as a copy of a permanent you control, except it's legendary and snow in addition to its other types and, if it's a creature, it enters with two additional +1/+1 counters on it and has changeling.

**P073d** — for `has:permanent+snow` the engine would bring:
**Avalanche Caller** {1}{U} — Snow Creature — Human Wizard 1/3
> {2}: Target snow land you control becomes a 4/4 Elemental creature with hexproof and haste until end of turn. It's still a land. (A creature with hexproof can't be the target of spells or abilities your opponents control.)

---

### C074
**Urgent Necropsy** {2}{B}{G} — Instant
> As an additional cost to cast this spell, collect evidence X, where X is the total mana value of the permanents this spell targets.
> Destroy up to one target artifact, up to one target creature, up to one target enchantment, and up to one target planeswalker.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P074a** — for `graveyard` the engine would bring:
**Rakshasa's Secret** {2}{B} — Sorcery
> Target opponent discards two cards. You mill two cards.

**P074b** — for `graveyard` the engine would bring:
**Sparring Dummy** {1}{G} — Artifact Creature — Scarecrow 1/3
> Defender
> {T}: Mill a card. You may put a land card milled this way into your hand. You gain 2 life if a Lesson card is milled this way. (To mill a card, put the top card of your library into your graveyard.)

**P074c** — for `discard` the engine would bring:
**Baron Strucker, HYDRA Overlord** {2}{B} — Legendary Creature — Human Villain 2/2
> Villain spells you cast cost {1} less to cast.
> Whenever another Villain you control enters, you may have it connive. Do this only once each turn. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P074d** — for `discard` the engine would bring:
**Anurid Brushhopper** {1}{G}{W} — Creature — Frog Beast 3/4
> Discard two cards: Exile this creature. Return it to the battlefield under its owner's control at the beginning of the next end step.

**P074e** — for `mill` the engine would bring:
**Excavation Mole** {2}{G} — Creature — Mole 3/3
> Trample
> When this creature enters, mill three cards.

**P074f** — for `mill` the engine would bring:
**Eccentric Farmer** {2}{G} — Creature — Human Peasant 2/3
> When this creature enters, mill three cards, then you may return a land card from your graveyard to your hand. (To mill three cards, put the top three cards of your library into your graveyard.)

---

### C075
**Invasion of the Giants** {U}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Scry 2.
> II — Draw a card. Then you may reveal a Giant card from your hand. When you do, this Saga deals 2 damage to target opponent or planeswalker.
> III — The next Giant spell you cast this turn costs {2} less to cast.

The engine says it looks for: `has:giant`

**P075a** — for `has:giant` the engine would bring:
**Bygone Colossus** {9} — Artifact Creature — Robot Giant 9/9
> Warp {3} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

**P075b** — for `has:giant` the engine would bring:
**Amorphous Axe** {2} — Artifact — Equipment
> Equipped creature gets +3/+0 and is every creature type.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

---

### C076
**Emissary of the Sleepless** {4}{W} — Creature — Spirit 2/4
> Flying
> When this creature enters, if a creature died this turn, create a 1/1 white Spirit creature token with flying.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P076a** — for `sacrifice` the engine would bring:
**Jeskai Monument** {2} — Artifact
> When this artifact enters, search your library for a basic Island, Mountain, or Plains card, reveal it, put it into your hand, then shuffle.
> {1}{U}{R}{W}, {T}, Sacrifice this artifact: Create two 1/1 white Bird creature tokens with flying. Activate only as a sorcery.

**P076b** — for `sacrifice` the engine would bring:
**Omen of the Sun** {2}{W} — Enchantment
> Flash
> When this enchantment enters, create two 1/1 white Human Soldier creature tokens and you gain 2 life.
> {2}{W}, Sacrifice this enchantment: Scry 2.

**P076c** — for `sac-outlet` the engine would bring:
**Carnage Altar** {2} — Artifact
> {3}, Sacrifice a creature: Draw a card.

**P076d** — for `sac-outlet` the engine would bring:
**Fodder Cannon** {4} — Artifact
> {4}, {T}, Sacrifice a creature: This artifact deals 4 damage to target creature.

---

### C077
**Hero of Bretagard** {2}{W} — Creature — Human Warrior 1/1
> Whenever one or more cards are put into exile from your hand or a spell or ability you control exiles one or more permanents from the battlefield, put that many +1/+1 counters on this creature.
> As long as this creature has five or more counters on it, it has flying and is an Angel in addition to its other types.
> As long as this creature has ten or more counters on it, it has indestructible and is a God in addition to its other types.

The engine says it looks for: `opp-exile`

**P077a** — for `opp-exile` the engine would bring:
**Guardian Naga // Banishing Coils** {5}{W}{W} // {2}{W} — Creature — Snake // Instant — Adventure 5/6
> Vigilance
> During your turn, prevent all damage that would be dealt to this creature. // Exile target artifact or enchantment. (Then exile this card. You may cast the creature later from exile.)

**P077b** — for `opp-exile` the engine would bring:
**Ornate Kanzashi** {5} — Artifact
> {2}, {T}: Target opponent exiles the top card of their library. You may play that card this turn.

---

### C078
**Ms. Bumbleflower** {1}{G}{W}{U} — Legendary Creature — Rabbit Citizen 1/5
> Vigilance
> Whenever you cast a spell, target opponent draws a card. Put a +1/+1 counter on target creature. It gains flying until end of turn. If this is the second time this ability has resolved this turn, you draw two cards.

The engine says it looks for: `spells`, `saboteur`, `second-spell`

**P078a** — for `second-spell` the engine would bring:
**Blue Sun's Twilight** {X}{U}{U} — Sorcery
> Gain control of target creature with mana value X or less. If X is 5 or more, create a token that's a copy of that creature.

**P078b** — for `second-spell` the engine would bring:
**Taigam's Scheming** {1}{U} — Sorcery
> Surveil 5. (Look at the top five cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P078c** — for `spells` the engine would bring:
**Appeal to Eirdu** {3}{W} — Instant
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> One or two target creatures each get +2/+1 until end of turn.

**P078d** — for `spells` the engine would bring:
**Into the Roil** {1}{U} — Instant
> Kicker {1}{U} (You may pay an additional {1}{U} as you cast this spell.)
> Return target nonland permanent to its owner's hand. If this spell was kicked, draw a card.

**P078e** — for `saboteur` the engine would bring:
**Bloated Contaminator** {2}{G} — Creature — Phyrexian Beast 4/4
> Trample
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> Whenever this creature deals combat damage to a player, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P078f** — for `saboteur` the engine would bring:
**Covert Technician** {2}{U} — Artifact Creature — Human Ninja 2/4
> Ninjutsu {1}{U} ({1}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, you may put an artifact card with mana value less than or equal to that damage from your hand onto the battlefield.

---

### C079
**Echo of Dusk** {1}{B} — Creature — Vampire Spirit 2/2
> Descend 4 — As long as there are four or more permanent cards in your graveyard, this creature gets +1/+1 and has lifelink.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P079a** — for `mill` the engine would bring:
**Demonic Covenant** {4}{B}{B} — Kindred Enchantment — Demon
> Whenever one or more Demons you control attack a player, you draw a card and lose 1 life.
> At the beginning of your end step, create a 5/5 black Demon creature token with flying, then mill two cards. If two cards that share all their card types were milled this way, sacrifice this enchantment.

**P079b** — for `mill` the engine would bring:
**Festerleech** {B} — Creature — Zombie Leech 1/1
> Whenever this creature deals combat damage to a player, you mill two cards.
> {1}{B}: This creature gets +2/+2 until end of turn. Activate only once each turn.

**P079c** — for `graveyard` the engine would bring:
**Skirk Ridge Exhumer** {1}{B} — Creature — Zombie Spellshaper 1/1
> {B}, {T}, Discard a card: Create a 1/1 black Zombie Goblin creature token named Festering Goblin. It has "When this token dies, target creature gets -1/-1 until end of turn."

**P079d** — for `graveyard` the engine would bring:
**Blood Servitor** {3} — Artifact Creature — Construct 2/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P079e** — for `discard` the engine would bring:
**Obelisk of Alara** {6} — Artifact
> {1}{W}, {T}: You gain 5 life.
> {1}{U}, {T}: Draw a card, then discard a card.
> {1}{B}, {T}: Target creature gets -2/-2 until end of turn.
> {1}{R}, {T}: This artifact deals 3 damage to target player or planeswalker.
> {1}{G}, {T}: Target creature gets +4/+4 until end of turn.

**P079f** — for `discard` the engine would bring:
**Psychic Frog** {U}{B} — Creature — Frog 1/2
> Whenever this creature deals combat damage to a player or planeswalker, draw a card.
> Discard a card: Put a +1/+1 counter on this creature.
> Exile three cards from your graveyard: This creature gains flying until end of turn.

---

### C080
**Fathom Mage** {2}{G}{U} — Creature — Human Wizard 1/1
> Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
> Whenever a +1/+1 counter is put on this creature, you may draw a card.

The engine says it looks for: `counter-giver`

**P080a** — for `counter-giver` the engine would bring:
**Sylvia Tilly, Joy of Discovery** {2}{G} — Legendary Creature — Human Scientist Artificer 2/2
> When Sylvia Tilly enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> At the beginning of combat on your turn, you may pay {1} and exile a card from your graveyard. When you do, put a +1/+1 counter on target creature.

**P080b** — for `counter-giver` the engine would bring:
**Ivy Lane Denizen** {3}{G} — Creature — Elf Warrior 2/3
> Whenever another green creature you control enters, put a +1/+1 counter on target creature.

---

### C081
**Putrid Pals** {2}{B/G}{B/G} — Creature — Human Ooze Mutant 3/3
> Deathtouch
> Disappear — This creature enters with two +1/+1 counters on it if a permanent left the battlefield under your control this turn.

The engine says it looks for: `food`

**P081a** — for `food` the engine would bring:
**Gingerbread Hunter // Puny Snack** {4}{G} // {2}{B} — Creature — Giant // Instant — Adventure 5/5
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.") // Target creature gets -2/-2 until end of turn. (Then exile this card. You may cast the creature later from exile.)

**P081b** — for `food` the engine would bring:
**Generous Ent** {5}{G} — Creature — Treefolk 5/7
> Reach
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Forestcycling {1} ({1}, Discard this card: Search your library for a Forest card, reveal it, put it into your hand, then shuffle.)

---

### C082
**Wick, the Whorled Mind** {3}{B} — Legendary Creature — Rat Warlock 2/4
> Whenever Wick or another Rat you control enters, create a 1/1 black Snail creature token if you don't control a Snail. Otherwise, put a +1/+1 counter on a Snail you control.
> {U}{B}{R}, Sacrifice a Snail: Wick deals damage equal to the sacrificed creature's power to each opponent. Then draw cards equal to the sacrificed creature's power.

The engine says it looks for: `sacrifice`, `tribe-rat`

**P082a** — for `tribe-rat` the engine would bring:
**Mukotai Ambusher** {3}{B} — Artifact Creature — Rat Ninja 3/2
> Ninjutsu {1}{B} ({1}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Lifelink

**P082b** — for `tribe-rat` the engine would bring:
**Rotting Rats** {1}{B} — Creature — Zombie Rat 1/1
> When this creature enters, each player discards a card.
> Unearth {1}{B} ({1}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P082c** — for `sacrifice` the engine would bring:
**Ticket Tortoise** {2} — Artifact Creature — Turtle 3/1
> Defender
> When this creature enters, if an opponent controls more lands than you, you create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P082d** — for `sacrifice` the engine would bring:
**Maalfeld Twins** {5}{B} — Creature — Zombie 4/4
> When this creature dies, create two 2/2 black Zombie creature tokens.

---

### C083
**Combustion Technique** {1}{R} — Instant — Lesson
> Combustion Technique deals damage equal to 2 plus the number of Lesson cards in your graveyard to target creature. If that creature would die this turn, exile it instead.

The engine says it looks for: `lessons`, `mill`

**P083a** — for `mill` the engine would bring:
**Corpse Appraiser** {U}{B}{R} — Creature — Vampire Rogue 3/3
> When this creature enters, exile up to one target creature card from a graveyard. If a card is put into exile this way, look at the top three cards of your library, then put one of those cards into your hand and the rest into your graveyard.

**P083b** — for `mill` the engine would bring:
**Lorehold Excavation** {R}{W} — Enchantment
> At the beginning of your end step, mill a card. If a land card was milled this way, you gain 1 life. Otherwise, this enchantment deals 1 damage to each opponent. (To mill a card, put the top card of your library into your graveyard.)
> {5}, Exile a creature card from your graveyard: Create a tapped 3/2 red and white Spirit creature token.

**P083c** — for `lessons` the engine would bring:
**Aang's Journey** {2} — Sorcery — Lesson
> Kicker {2} (You may pay an additional {2} as you cast this spell.)
> Search your library for a basic land card. If this spell was kicked, instead search your library for a basic land card and a Shrine card. Reveal those cards, put them into your hand, then shuffle.
> You gain 2 life.

**P083d** — for `lessons` the engine would bring:
**Reckless Blaze** {3}{R}{R} — Sorcery — Lesson
> Reckless Blaze deals 5 damage to each creature. Whenever a creature you control dealt damage this way dies this turn, add {R}.

---

### C084
**Item Shopkeep** {1}{R} — Creature — Human Citizen 2/2
> Whenever you attack, target attacking equipped creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)

The engine says it looks for: `equipment`, `saboteur`

**P084a** — for `equipment` the engine would bring:
**Inventor's Axe** {R} — Artifact — Equipment
> Flash
> When this Equipment enters, you get {E}{E} (two energy counters).
> When this Equipment enters, attach it to target creature you control.
> Equipped creature gets +2/+0.
> Equip—Pay {E}{E}.

**P084b** — for `equipment` the engine would bring:
**Vanquisher's Axe** {1} — Artifact — Equipment
> Equipped creature gets +2/+0.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P084c** — for `saboteur` the engine would bring:
**Havengul Vampire** {3}{R} — Creature — Vampire 2/2
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.
> Whenever another creature dies, put a +1/+1 counter on this creature.

**P084d** — for `saboteur` the engine would bring:
**Academy Raider** {2}{R} — Creature — Human Warrior 1/1
> Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
> Whenever this creature deals combat damage to a player, you may discard a card. If you do, draw a card.

---

### C085
**Unlucky Cabbage Merchant** {1}{G} — Creature — Human Citizen 2/2
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Whenever you sacrifice a Food, you may search your library for a basic land card and put it onto the battlefield tapped. If you search your library this way, put this creature on the bottom of its owner's library, then shuffle.

The engine says it looks for: `food`

**P085a** — for `food` the engine would bring:
**Intrepid Trufflesnout // Go Hog Wild** {1}{G} // {1}{G} — Creature — Boar // Instant — Adventure 3/1
> Whenever this creature attacks alone, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.") // Target creature gets +2/+2 until end of turn. (Then exile this card. You may cast the creature later from exile.)

**P085b** — for `food` the engine would bring:
**Fae Offering** {2}{G} — Enchantment
> At the beginning of each end step, if you've cast both a creature spell and a noncreature spell this turn, create a Clue token, a Food token, and a Treasure token.

---

### C086
**Emrakul, the World Anew** {12} — Legendary Creature — Eldrazi 12/12
> When you cast this spell, gain control of all creatures target player controls.
> Flying, protection from spells and from permanents that were cast this turn
> When Emrakul leaves the battlefield, sacrifice all creatures you control.
> Madness—Pay six {C}.

The engine says it looks for: `discard`, `colorless-mana`

**P086a** — for `colorless-mana` the engine would bring:
**Geology Enthusiast** {3}{U}{U} — Creature — Human Artificer 2/5
> At the beginning of your end step, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
> {6}: Draw a card and put a +1/+1 counter on this creature.

**P086b** — for `colorless-mana` the engine would bring:
**Stern Lesson** {2}{U} — Instant
> Draw two cards, then discard a card. Create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

**P086c** — for `discard` the engine would bring:
**Cephalid Looter** {2}{U} — Creature — Octopus Rogue 2/1
> {T}: Target player draws a card, then discards a card.

**P086d** — for `discard` the engine would bring:
**Windrider Wizard** {2}{U} — Creature — Human Wizard 2/2
> Flying
> Whenever you cast an instant, sorcery, or Wizard spell, you may draw a card. If you do, discard a card.

---

### C087
**Sokka, Bold Boomeranger** {U}{R} — Legendary Creature — Human Warrior Ally 1/1
> When Sokka enters, discard up to two cards, then draw that many cards.
> Whenever you cast an artifact or Lesson spell, put a +1/+1 counter on Sokka.

The engine says it looks for: `artifacts`, `lessons`, `graveyard-ability`

**P087a** — for `artifacts` the engine would bring:
**Wreck Remover** {4} — Artifact Creature — Construct 3/4
> Whenever this creature enters or attacks, exile up to one target card from a graveyard. You gain 1 life.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P087b** — for `artifacts` the engine would bring:
**Goblin Morningstar** {1}{R} — Artifact — Equipment
> Equipped creature gets +1/+0 and has trample.
> Equip {1}{R}
> When this Equipment enters, roll a d20.
> 1—9 | Create a 1/1 red Goblin creature token.
> 10—20 | Create a 1/1 red Goblin creature token, then attach this Equipment to it.

**P087c** — for `lessons` the engine would bring:
**Zuko's Exile** {5} — Instant — Lesson
> Exile target artifact, creature, or enchantment. Its controller creates a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P087d** — for `lessons` the engine would bring:
**Whirlwind Technique** {4}{U}{U} — Instant — Lesson
> Target player draws two cards, then discards a card.
> Airbend up to two target creatures. (To airbend a creature, exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)

**P087e** — for `graveyard-ability` the engine would bring:
**Squee, Goblin Nabob** {2}{R} — Legendary Creature — Goblin 1/1
> At the beginning of your upkeep, you may return this card from your graveyard to your hand.

**P087f** — for `graveyard-ability` the engine would bring:
**Sonic Assault** {1}{U}{R} — Instant
> Tap target creature. Sonic Assault deals 2 damage to that creature's controller.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

---

### C088
**Drumhunter** {3}{G} — Creature — Human Druid Warrior 2/2
> At the beginning of your end step, if you control a creature with power 5 or greater, you may draw a card.
> {T}: Add {C}.

The engine says it looks for: `has:creature+pow>=5`

**P088a** — for `has:creature+pow>=5` the engine would bring:
**Deathless Behemoth** {6} — Creature — Eldrazi 6/6
> Vigilance
> Sacrifice two Eldrazi Scions: Return this card from your graveyard to your hand. Activate only as a sorcery.

**P088b** — for `has:creature+pow>=5` the engine would bring:
**Malachite Golem** {6} — Artifact Creature — Golem 5/3
> {1}{G}: This creature gains trample until end of turn.

---

### C089
**Unbury** {1}{B} — Instant
> Choose one —
> • Return target creature card from your graveyard to your hand.
> • Return two target creature cards that share a creature type from your graveyard to your hand.

The engine says it looks for: `graveyard`, `tribe-any`, `discard`, `mill`

**P089a** — for `mill` the engine would bring:
**Gurmag Nightwatch** {2/B}{2/G}{2/U} — Creature — Human Ranger 3/3
> When this creature enters, look at the top three cards of your library. You may put one of those cards back on top of your library. Put the rest into your graveyard.

**P089b** — for `mill` the engine would bring:
**Testament Bearer** {3}{B} — Creature — Phyrexian Warrior 4/1
> When this creature dies, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

**P089c** — for `discard` the engine would bring:
**Plague Reaver** {2}{B} — Creature — Beast 6/5
> At the beginning of your end step, sacrifice each other creature you control.
> Discard two cards, Sacrifice this creature: Choose target opponent. Return this creature to the battlefield under that player's control at the beginning of their next upkeep.

**P089d** — for `discard` the engine would bring:
**Pumpkin Bombardment** {B/R} — Sorcery
> As an additional cost to cast this spell, discard a card or pay {2}.
> Pumpkin Bombardment deals 3 damage to target creature.

**P089e** — for `tribe-any` the engine would bring:
**Twilight Panther** {W} — Creature — Cat Spirit 1/2
> {B}: This creature gains deathtouch until end of turn.

**P089f** — for `tribe-any` the engine would bring:
**Whiplash, Vengeful Engineer** {B} — Legendary Creature — Human Artificer Villain 2/2
> Whiplash enters tapped.
> Whenever Whiplash attacks, if he's equipped, each opponent loses X life and you gain X life, where X is the number of Equipment attached to him.

---

### C090
**Jubilant Skybonder** {1}{W/U}{W/U} — Creature — Human Wizard 2/2
> Flying
> Creatures you control with flying have "Spells your opponents cast that target this creature cost {2} more to cast."

The engine says it looks for: `fliers`

**P090a** — for `fliers` the engine would bring:
**Skyclave Aerialist // Skyclave Invader** {1}{U} — Creature — Merfolk Scout // Creature — Phyrexian Merfolk Scout 2/1
> Flying
> {4}{G/P}: Transform this creature. Activate only as a sorcery. ({G/P} can be paid with either {G} or 2 life.) // Flying
> When this creature transforms into Skyclave Invader, look at the top card of your library. If it's a land card, you may put it onto the battlefield. If you don't put the card onto the battlefield, put it into your hand.

**P090b** — for `fliers` the engine would bring:
**Gaea's Skyfolk** {G}{U} — Creature — Elf Merfolk 2/2
> Flying

---

### C091
**Nyxbloom Ancient** {4}{G}{G}{G} — Enchantment Creature — Elemental 5/5
> Trample
> If you tap a permanent for mana, it produces three times as much of that mana instead.

The engine says it looks for: `mana-sink`, `x-spells`

**P091a** — for `mana-sink` the engine would bring:
**Quilled Wolf** {1}{G} — Creature — Wolf 2/2
> {5}{G}: This creature gets +4/+4 until end of turn.

**P091b** — for `mana-sink` the engine would bring:
**Hazard of the Dunes** {3}{G} — Creature — Wurm 4/4
> Reach, trample
> Exhaust — {6}{G}: Put three +1/+1 counters on this creature. (Activate each exhaust ability only once.)

**P091c** — for `x-spells` the engine would bring:
**Jadelight Spelunker** {X}{G} — Creature — Merfolk Scout 1/1
> When this creature enters, it explores X times. (To have it explore, reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on that creature, then put the card back or put it into your graveyard.)

**P091d** — for `x-spells` the engine would bring:
**Gelatinous Genesis** {X}{X}{G} — Sorcery
> Create X X/X green Ooze creature tokens.

---

### C092
**Farsight Ritual** {2}{U}{U} — Instant
> Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
> Look at the top four cards of your library. If this spell was bargained, look at the top eight cards of your library instead. Put two of them into your hand and the rest on the bottom of your library in a random order.

The engine says it looks for: `sacrifice`, `tokens`, `artifacts`, `enchantments`

**P092a** — for `enchantments` the engine would bring:
**Roar of Endless Song** {2}{G}{U}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I, II — Create a 5/5 green Elephant creature token.
> III — Double the power and toughness of each creature you control until end of turn.

**P092b** — for `enchantments` the engine would bring:
**Angelic Shield** {W}{U} — Enchantment
> Creatures you control get +0/+1.
> Sacrifice this enchantment: Return target creature to its owner's hand.

**P092c** — for `sacrifice` the engine would bring:
**Prized Statue** {2} — Artifact
> When this artifact enters or is put into a graveyard from the battlefield, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P092d** — for `sacrifice` the engine would bring:
**Treason of Isengard** {2}{U} — Sorcery
> Put up to one target instant or sorcery card from your graveyard on top of your library.
> Amass Orcs 2. (To amass Orcs 2, put two +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

**P092e** — for `tokens` the engine would bring:
**Essence Anchor** {2}{U} — Artifact
> At the beginning of your upkeep, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {T}: Create a 2/2 black Zombie Druid creature token. Activate only during your turn and only if a card left your graveyard this turn.

**P092f** — for `tokens` the engine would bring:
**Aerie Worshippers** {3}{U} — Creature — Human Cleric 2/4
> Inspired — Whenever this creature becomes untapped, you may pay {2}{U}. If you do, create a 2/2 blue Bird enchantment creature token with flying.

---

### C093
**The Mana Rig** {3} — Legendary Artifact
> Whenever you cast a multicolored spell, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
> {X}{X}{X}, {T}: Look at the top X cards of your library. Put up to two of them into your hand and the rest on the bottom of your library in a random order.

The engine says it looks for: `gold`, `artifacts`

**P093a** — for `gold` the engine would bring:
**Hull Breach** {R}{G} — Sorcery
> Choose one —
> • Destroy target artifact.
> • Destroy target enchantment.
> • Destroy target artifact and target enchantment.

**P093b** — for `gold` the engine would bring:
**Blessed Ghoul** {W/B} — Creature — Zombie Cleric 1/1
> Lifelink
> {2}{W/B}: Return this card from your graveyard to your hand.

**P093c** — for `artifacts` the engine would bring:
**Clockwork Drawbridge** {W} — Artifact Creature — Wall 0/3
> Defender
> {2}{W}, {T}: Tap target creature.

**P093d** — for `artifacts` the engine would bring:
**Runed Servitor** {2} — Artifact Creature — Construct 2/2
> When this creature dies, each player draws a card.

---

### C094
**Dokuchi Silencer** {1}{B} — Creature — Human Ninja 2/1
> Ninjutsu {1}{B} ({1}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, you may discard a creature card. When you do, destroy target creature or planeswalker that player controls.

The engine says it looks for: `discard`, `evasion-granting`, `fliers`, `reanimation`

**P094a** — for `discard` the engine would bring:
**Oona's Prowler** {1}{B} — Creature — Faerie Rogue 3/1
> Flying
> Discard a card: This creature gets -2/-0 until end of turn. Any player may activate this ability.

**P094b** — for `discard` the engine would bring:
**Soul Ransom** {2}{U}{B} — Enchantment — Aura
> Enchant creature
> You control enchanted creature.
> Discard two cards: This Aura's controller sacrifices it, then draws two cards. Only your opponents may activate this ability.

**P094c** — for `reanimation` the engine would bring:
**Apprentice Necromancer** {1}{B} — Creature — Zombie Wizard 1/1
> {B}, {T}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield. That creature gains haste. At the beginning of the next end step, sacrifice it.

**P094d** — for `reanimation` the engine would bring:
**Fiendish Panda** {2}{W}{B} — Creature — Bear Demon 3/2
> Whenever you gain life, put a +1/+1 counter on this creature.
> When this creature dies, return another target non-Bear creature card with mana value less than or equal to this creature's power from your graveyard to the battlefield.

**P094e** — for `evasion-granting` the engine would bring:
**Blazing Torch** {1} — Artifact — Equipment
> Equipped creature can't be blocked by Vampires or Zombies.
> Equipped creature has "{T}, Sacrifice Blazing Torch: Blazing Torch deals 2 damage to any target."
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P094f** — for `evasion-granting` the engine would bring:
**Fleetfeather Sandals** {2} — Artifact — Equipment
> Equipped creature has flying and haste.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C095
**Ghostway** {2}{W} — Instant
> Exile each creature you control. Return those cards to the battlefield under their owner's control at the beginning of the next end step.

The engine says it looks for: `etb`

**P095a** — for `etb` the engine would bring:
**Messenger Falcons** {2}{G/U}{W} — Creature — Bird 2/2
> Flying
> When this creature enters, draw a card.

**P095b** — for `etb` the engine would bring:
**Biblioplex Tomekeeper** {4} — Artifact Creature — Construct 3/4
> When this creature enters, choose up to one —
> • Target creature becomes prepared. (Only creatures with prepare spells can become prepared.)
> • Target creature becomes unprepared.

---

### C096
**Inversion Behemoth** {2}{C}{C} — Creature — Eldrazi 2/9
> At the beginning of combat on your turn, switch the power and toughness of each of any number of target creatures until end of turn.

The engine says it looks for: `colorless-mana`, `high-toughness`

**P096a** — for `colorless-mana` the engine would bring:
**Drownyard Lurker** {7} — Creature — Eldrazi Trilobite 7/7
> Vigilance
> When you cast or cycle Drownyard Lurker, create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."
> Cycling {2}{U} ({2}{U}, Discard this card: Draw a card.)

**P096b** — for `colorless-mana` the engine would bring:
**Osgood, Operation Double** {2}{U}{U} — Legendary Creature — Human Alien Shapeshifter 2/2
> When you cast this spell, create a token that's a copy of it, except it isn't legendary.
> {T}: Add {C}. Spend this mana only to cast an artifact spell or activate an ability of an artifact.
> Paradox — Whenever you cast a spell from anywhere other than your hand, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P096c** — for `high-toughness` the engine would bring:
**Skaab Goliath** {5}{U} — Creature — Zombie Giant 6/9
> As an additional cost to cast this spell, exile two creature cards from your graveyard.
> Trample

**P096d** — for `high-toughness` the engine would bring:
**Dwarven Priest** {3}{W} — Creature — Dwarf Cleric 2/4
> When this creature enters, you gain 1 life for each creature you control.

---

### C097
**Kumena, Tyrant of Orazca** {1}{G}{U} — Legendary Creature — Merfolk Shaman 2/4
> Tap another untapped Merfolk you control: Kumena can't be blocked this turn.
> Tap three untapped Merfolk you control: Draw a card.
> Tap five untapped Merfolk you control: Put a +1/+1 counter on each Merfolk you control.

The engine says it looks for: `tribe-merfolk`

**P097a** — for `tribe-merfolk` the engine would bring:
**Waterspout Weavers** {3}{U}{U} — Creature — Merfolk Wizard 3/3
> Kinship — At the beginning of your upkeep, you may look at the top card of your library. If it shares a creature type with this creature, you may reveal it. If you do, each creature you control gains flying until end of turn.

**P097b** — for `tribe-merfolk` the engine would bring:
**Tide Shaper** {U} — Creature — Merfolk Wizard 1/1
> Kicker {1} (You may pay an additional {1} as you cast this spell.)
> When this creature enters, if it was kicked, target land becomes an Island for as long as this creature remains on the battlefield.
> This creature gets +1/+1 as long as an opponent controls an Island.

---

### C098
**Ruxa, Patient Professor** {2}{G}{G} — Legendary Creature — Bear Druid 4/4
> Whenever Ruxa enters or attacks, return target creature card with no abilities from your graveyard to your hand.
> Creatures you control with no abilities get +1/+1.
> For each creature you control with no abilities, you may have that creature assign its combat damage as though it weren't blocked.

The engine says it looks for: `graveyard`

**P098a** — for `graveyard` the engine would bring:
**Skull Prophet** {B}{G} — Creature — Human Druid 3/1
> {T}: Add {B} or {G}.
> {T}: Mill two cards. (Put the top two cards of your library into your graveyard.)

**P098b** — for `graveyard` the engine would bring:
**Temur Tawnyback** {2/G}{2/U}{2/R} — Creature — Beast 4/3
> When this creature enters, draw a card, then discard a card.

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
**Tezzeret, Artifice Master** {3}{U}{U} — Legendary Planeswalker — Tezzeret
> +1: Create a 1/1 colorless Thopter artifact creature token with flying.
> 0: Draw a card. If you control three or more artifacts, draw two cards instead.
> −9: You get an emblem with "At the beginning of your end step, search your library for a permanent card, put it onto the battlefield, then shuffle."

---

### C100
**Pious Wayfarer** {W} — Creature — Human Scout 1/2
> Constellation — Whenever an enchantment you control enters, target creature gets +1/+1 until end of turn.

The engine says it looks for: `enchantments`

**P100a** — for `enchantments` the engine would bring:
**Glasswing Grace // Age-Graced Chapel** {3}{W/B}{W/B} — Enchantment — Aura // Land
> Enchant creature
> Enchanted creature gets +2/+2 and has flying and lifelink. // This land enters tapped.
> {T}: Add {W} or {B}.

**P100b** — for `enchantments` the engine would bring:
**Faith Unbroken** {3}{W} — Enchantment — Aura
> Enchant creature you control
> When this Aura enters, exile target creature an opponent controls until this Aura leaves the battlefield.
> Enchanted creature gets +2/+2.

---

### C101
**Kinjalli's Caller** {W} — Creature — Human Cleric 0/3
> Dinosaur spells you cast cost {1} less to cast.

The engine says it looks for: `has:dinosaur`

**P101a** — for `has:dinosaur` the engine would bring:
**Pteron Ghost** {1}{W} — Creature — Dinosaur Spirit 1/1
> Flying
> Sacrifice this creature: Regenerate target artifact.

**P101b** — for `has:dinosaur` the engine would bring:
**Sky Terror** {R}{W} — Creature — Dinosaur 2/2
> Flying, menace

---

### C102
**Ezuri, Claw of Progress** {2}{G}{U} — Legendary Creature — Phyrexian Elf Warrior 3/3
> Whenever a creature you control with power 2 or less enters, you get an experience counter.
> At the beginning of combat on your turn, put X +1/+1 counters on another target creature you control, where X is the number of experience counters you have.

The engine says it looks for: `has:creature+pow<=2`, `tokens`

**P102a** — for `has:creature+pow<=2` the engine would bring:
**Merrow Grimeblotter** {3}{U/B} — Creature — Merfolk Wizard 2/2
> {1}{U/B}, {Q}: Target creature gets -2/-0 until end of turn. ({Q} is the untap symbol.)

**P102b** — for `has:creature+pow<=2` the engine would bring:
**Vortex Elemental** {U} — Creature — Elemental 0/1
> {U}: Put this creature and each creature blocking or blocked by it on top of their owners' libraries, then those players shuffle.
> {3}{U}{U}: Target creature blocks this creature this turn if able.

**P102c** — for `tokens` the engine would bring:
**Masterful Replication** {5}{U} — Instant
> Choose one —
> • Create two 3/3 colorless Golem artifact creature tokens.
> • Choose target artifact you control. Each other artifact you control becomes a copy of that artifact until end of turn.

**P102d** — for `tokens` the engine would bring:
**Sleep with the Fishes** {2}{U}{U} — Enchantment — Aura
> Enchant creature
> When this Aura enters, tap enchanted creature and you create a 1/1 blue Fish creature token with "This token can't be blocked."
> Enchanted creature doesn't untap during its controller's untap step.

---

### C103
**Cairn Wanderer** {4}{B} — Creature — Shapeshifter 4/4
> Changeling (This card is every creature type.)
> As long as a creature card with flying is in a graveyard, this creature has flying. The same is true for fear, first strike, double strike, deathtouch, haste, landwalk, lifelink, protection, reach, trample, shroud, and vigilance.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P103a** — for `graveyard` the engine would bring:
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

**P103b** — for `graveyard` the engine would bring:
**Thrór's Map** {2} — Legendary Artifact
> When Thrór's Map enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}: Draw a card, then discard a card.

**P103c** — for `mill` the engine would bring:
**Technomancer** {5}{B}{B} — Artifact Creature — Necron Wizard 5/1
> When this creature enters, mill three cards, then return any number of artifact creature cards with total mana value 6 or less from your graveyard to the battlefield.

**P103d** — for `mill` the engine would bring:
**Koma's Faithful** {2}{B} — Creature — Elf Cleric 3/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> When this creature dies, each player mills three cards. (They each put the top three cards of their library into their graveyard.)

**P103e** — for `discard` the engine would bring:
**Zephyr Boots** {1} — Artifact — Equipment
> Equipped creature has flying.
> Whenever equipped creature deals combat damage to a player, draw a card, then discard a card.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P103f** — for `discard` the engine would bring:
**Murmuring Volume** {3} — Artifact — Book
> {T}: Add one mana of any color.
> {2}, {T}, Discard a card: Draw a card.

---

### C104
**Sprite Noble** {1}{U}{U} — Creature — Faerie Noble 2/2
> Flying
> Other creatures you control with flying get +0/+1.
> {T}: Other creatures you control with flying get +1/+0 until end of turn.

The engine says it looks for: `fliers`

**P104a** — for `fliers` the engine would bring:
**Thunderclap Wyvern** {2}{W}{U} — Creature — Drake 2/3
> Flash (You may cast this spell any time you could cast an instant.)
> Flying
> Other creatures you control with flying get +1/+1.

**P104b** — for `fliers` the engine would bring:
**Coastline Chimera** {3}{U} — Creature — Chimera 1/5
> Flying
> {1}{W}: This creature can block an additional creature this turn.

---

### C105
**Scotty, Chief Engineer** {3}{U} — Legendary Creature — Human Artificer 3/4
> Tap an untapped artifact you control: Target creature can't be blocked this turn.

The engine says it looks for: `artifacts`, `saboteur`

**P105a** — for `artifacts` the engine would bring:
**Bag of Holding** {1} — Artifact
> Whenever you discard a card, exile that card from your graveyard.
> {2}, {T}: Draw a card, then discard a card.
> {4}, {T}, Sacrifice this artifact: Return all cards exiled with this artifact to their owner's hand.

**P105b** — for `artifacts` the engine would bring:
**Wolfhunter's Quiver** {1} — Artifact — Equipment
> Equipped creature has "{T}: This creature deals 1 damage to any target" and "{T}: This creature deals 3 damage to target Werewolf creature."
> Equip {5}

**P105c** — for `saboteur` the engine would bring:
**Jeskai Shrinekeeper** {2}{U}{R}{W} — Creature — Dragon 3/3
> Flying, haste
> Whenever this creature deals combat damage to a player, you gain 1 life and draw a card.

**P105d** — for `saboteur` the engine would bring:
**Beast, Erudite Aerialist** {3}{G/U} — Legendary Creature — Mutant Scientist Hero 3/3
> As long as you've put one or more +1/+1 counters on Beast this turn, he has flying.
> Whenever Beast deals combat damage to a player, draw a card.

---

### C106
**Chainer, Nightmare Adept** {2}{B}{R} — Legendary Creature — Human Minion 3/2
> Discard a card: You may cast a creature spell from your graveyard this turn. Activate only once each turn.
> Whenever a nontoken creature you control enters, if you didn't cast it from your hand, it gains haste until your next turn.

The engine says it looks for: `graveyard`, `mill`, `graveyard-ability`

**P106a** — for `mill` the engine would bring:
**Koma's Faithful** {2}{B} — Creature — Elf Cleric 3/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> When this creature dies, each player mills three cards. (They each put the top three cards of their library into their graveyard.)

**P106b** — for `mill` the engine would bring:
**Rakshasa's Secret** {2}{B} — Sorcery
> Target opponent discards two cards. You mill two cards.

**P106c** — for `graveyard` the engine would bring:
**Nightmare Void** {3}{B} — Sorcery
> Target player reveals their hand. You choose a card from it. That player discards that card.
> Dredge 2 (If you would draw a card, you may mill two cards instead. If you do, return this card from your graveyard to your hand.)

**P106d** — for `graveyard` the engine would bring:
**Jagged Poppet** {1}{B}{R} — Creature — Ogre Warrior 3/4
> Whenever this creature is dealt damage, discard that many cards.
> Hellbent — Whenever this creature deals combat damage to a player, if you have no cards in hand, that player discards cards equal to the damage.

**P106e** — for `graveyard-ability` the engine would bring:
**Shambling Shell** {1}{B}{G} — Creature — Plant Zombie 3/1
> Sacrifice this creature: Put a +1/+1 counter on target creature.
> Dredge 3 (If you would draw a card, you may mill three cards instead. If you do, return this card from your graveyard to your hand.)

**P106f** — for `graveyard-ability` the engine would bring:
**Burning Oil** {1}{R} — Instant
> Burning Oil deals 3 damage to target attacking or blocking creature.
> Flashback {3}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C107
**Vault 101: Birthday Party** {3}{W} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Create a 1/1 white Human Soldier creature token and a Food token. (A Food token is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> II, III — You may put an Aura or Equipment card from your hand or graveyard onto the battlefield. If an Equipment is put onto the battlefield this way, you may attach it to a creature you control.

The engine says it looks for: `equipment`, `auras`

**P107a** — for `auras` the engine would bring:
**Military Discipline** {W} — Enchantment — Aura
> Flash
> Enchant creature
> When this Aura enters, enchanted creature gains first strike until end of turn.
> Enchanted creature gets +1/+0.

**P107b** — for `auras` the engine would bring:
**Candlelight Vigil** {3}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +3/+2 and has vigilance.

**P107c** — for `equipment` the engine would bring:
**Armory of Iroas** {2} — Artifact — Equipment
> Whenever equipped creature attacks, put a +1/+1 counter on it.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P107d** — for `equipment` the engine would bring:
**Dead-Iron Sledge** {1} — Artifact — Equipment
> Whenever equipped creature blocks or becomes blocked by a creature, destroy both creatures.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C108
**Magma Phoenix** {3}{R}{R} — Creature — Phoenix 3/3
> Flying
> When this creature dies, it deals 3 damage to each creature and each player.
> {3}{R}{R}: Return this card from your graveyard to your hand.

The engine says it looks for: `sac-outlet`, `discard`, `mill`

**P108a** — for `mill` the engine would bring:
**The Fifteenth Doctor** {2}{U}{R} — Legendary Creature — Time Lord Doctor 3/3
> Whenever The Fifteenth Doctor enters or attacks, mill three cards. You may put an artifact card with mana value 2 or 3 from among them into your hand.
> The first nonartifact spell you cast each turn has improvise. (Your artifacts can help cast that spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)

**P108b** — for `mill` the engine would bring:
**Random Encounter** {4}{R}{R} — Sorcery
> Shuffle your library, then mill four cards. Put each creature card milled this way onto the battlefield. They gain haste. At the beginning of the next end step, return those creatures to their owner's hand.
> Flashback {6}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P108c** — for `sac-outlet` the engine would bring:
**Final Flare** {2}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature or enchantment.
> Final Flare deals 5 damage to target creature.

**P108d** — for `sac-outlet` the engine would bring:
**Blazing Hellhound** {2}{B}{R} — Creature — Elemental Dog 4/3
> {1}, Sacrifice another creature: This creature deals 1 damage to any target.

**P108e** — for `discard` the engine would bring:
**Pirate's Pillage** {3}{R} — Sorcery
> As an additional cost to cast this spell, discard a card.
> Draw two cards and create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

**P108f** — for `discard` the engine would bring:
**Grab the Prize** {1}{R} — Sorcery
> As an additional cost to cast this spell, discard a card.
> Draw two cards. If the discarded card wasn't a land card, Grab the Prize deals 2 damage to each opponent.

---

### C109
**Cateran Overlord** {4}{B}{B}{B} — Creature — Horror Mercenary 7/5
> Sacrifice a creature: Regenerate this creature.
> {6}, {T}: Search your library for a Mercenary permanent card with mana value 6 or less, put it onto the battlefield, then shuffle.

The engine says it looks for: `death-trigger`, `tokens`, `has:mercenary+permanent+mv<=6`, `tribe-mercenary`

**P109a** — for `has:mercenary+permanent+mv<=6` the engine would bring:
**Mischievous Sneakling** {1}{U/B} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> Flash

**P109b** — for `has:mercenary+permanent+mv<=6` the engine would bring:
**Bog Glider** {2}{B} — Creature — Human Mercenary 1/1
> Flying
> {T}, Sacrifice a land: Search your library for a Mercenary permanent card with mana value 2 or less, put it onto the battlefield, then shuffle.

**P109c** — for `death-trigger` the engine would bring:
**Sightless Ghoul** {3}{B} — Creature — Zombie Soldier 2/2
> This creature can't block.
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

**P109d** — for `death-trigger` the engine would bring:
**Solemn Simulacrum** {4} — Artifact Creature — Golem 2/2
> When this creature enters, you may search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.
> When this creature dies, you may draw a card.

**P109e** — for `tokens` the engine would bring:
**Bloodforged Battle-Axe** {1} — Artifact — Equipment
> Equipped creature gets +2/+0.
> Whenever equipped creature deals combat damage to a player, create a token that's a copy of this Equipment.
> Equip {2}

**P109f** — for `tokens` the engine would bring:
**L'Rell, Fierce Visionary** {1}{B}{R} — Legendary Creature — Klingon Warrior 1/4
> At the beginning of combat on your turn, create a 2/1 red Klingon Warrior creature token with haste. Sacrifice it at the beginning of the next end step.
> {2}, Sacrifice another creature or artifact: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

---

### C110
**Cruel Somnophage // Can't Wake Up** {1}{B} // {1}{U} — Creature — Nightmare // Sorcery — Adventure */*
> Cruel Somnophage's power and toughness are each equal to the number of creature cards in all graveyards. // Target player mills four cards. (Then exile this card. You may cast the creature later from exile.)

The engine says it looks for: `graveyard`, `mill`, `discard`

**P110a** — for `graveyard` the engine would bring:
**Iceberg Cancrix** {1}{U} — Snow Creature — Crab 0/4
> Whenever another snow permanent you control enters, you may have target player mill two cards.

**P110b** — for `graveyard` the engine would bring:
**Barrowgoyf** {2}{B} — Creature — Lhurgoyf */1+*
> Deathtouch, lifelink
> Barrowgoyf's power is equal to the number of card types among cards in all graveyards and its toughness is equal to that number plus 1.
> Whenever this creature deals combat damage to a player, you may mill that many cards. If you do, you may put a creature card from among them into your hand.

**P110c** — for `mill` the engine would bring:
**Visage of Dread // Dread Osseosaur** {1}{B} — Artifact // Creature — Dinosaur Skeleton Horror
> When this artifact enters, target opponent reveals their hand. You choose an artifact or creature card from it. That player discards that card.
> Craft with two creatures {5}{B} ({5}{B}, Exile this artifact, Exile the two from among creatures you control and/or creature cards in your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Menace
> Whenever this creature enters or attacks, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

**P110d** — for `mill` the engine would bring:
**Bitter Revelation** {3}{B} — Sorcery
> Look at the top four cards of your library. Put two of them into your hand and the rest into your graveyard. You lose 2 life.

**P110e** — for `discard` the engine would bring:
**Voldaren Bloodcaster // Bloodbat Summoner** {1}{B} — Creature — Vampire Wizard // Creature — Vampire Wizard 2/1
> Flying
> Whenever this creature or another nontoken creature you control dies, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever you create a Blood token, if you control five or more Blood tokens, transform this creature. // Flying
> At the beginning of combat on your turn, up to one target Blood token you control becomes a 2/2 black Bat creature with flying and haste in addition to its other types.

**P110f** — for `discard` the engine would bring:
**Boosted Sloop** {1}{U}{R} — Artifact — Vehicle 3/3
> Menace
> Whenever you attack, draw a card, then discard a card.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C111
**Splashy Spellcaster** {3}{U} — Creature — Elemental Wizard 2/4
> Whenever you cast an instant or sorcery spell, create a Sorcerer Role token attached to up to one other target creature you control. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1 and has "Whenever this creature attacks, scry 1.")

The engine says it looks for: `spells`

**P111a** — for `spells` the engine would bring:
**Frightful Delusion** {2}{U} — Instant
> Counter target spell unless its controller pays {1}. That player discards a card.

**P111b** — for `spells` the engine would bring:
**Dire Downdraft** {3}{U} — Instant
> This spell costs {1} less to cast if it targets an attacking or tapped creature.
> Target creature's owner puts it on their choice of the top or bottom of their library.

---

### C112
**Sky Cycle** {4}{R} — Artifact — Vehicle 4/3
> Flying
> When this Vehicle enters, it deals X damage to up to one target creature, where X is twice the number of Vehicles you control.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

The engine says it looks for: `vehicles`

**P112a** — for `vehicles` the engine would bring:
**High-Speed Hoverbike** {2} — Artifact — Vehicle 2/2
> Flash
> Flying
> When this Vehicle enters, tap up to one target creature.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P112b** — for `vehicles` the engine would bring:
**Irontread Crusher** {4} — Artifact — Vehicle 6/6
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C113
**Ian the Reckless** {1}{R} — Legendary Creature — Human Warrior 2/1
> Whenever Ian the Reckless attacks, if it's modified, you may have it deal damage equal to its power to you and any target. (Equipment, Auras you control, and counters are modifications.)

The engine says it looks for: `equipment`, `counters`, `auras`

**P113a** — for `auras` the engine would bring:
**Immolation** {R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/-2.

**P113b** — for `auras` the engine would bring:
**Volcanic Strength** {1}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 and has mountainwalk. (It can't be blocked as long as defending player controls a Mountain.)

**P113c** — for `counters` the engine would bring:
**Accomplished Automaton** {7} — Artifact Creature — Construct 5/7
> Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)

**P113d** — for `counters` the engine would bring:
**Explosive Entry** {1}{R} — Sorcery
> Destroy up to one target artifact. Put a +1/+1 counter on up to one target creature.

**P113e** — for `equipment` the engine would bring:
**Idol of the Deep King // Sovereign's Macuahuitl** {2}{R} — Artifact // Artifact — Equipment
> Flash
> When this artifact enters, it deals 2 damage to any target.
> Craft with artifact {2}{R} ({2}{R}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // When this Equipment enters, attach it to target creature you control.
> Equipped creature gets +2/+0.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P113f** — for `equipment` the engine would bring:
**Mithril Coat** {3} — Legendary Artifact — Equipment
> Flash
> Indestructible
> When Mithril Coat enters, attach it to target legendary creature you control.
> Equipped creature has indestructible.
> Equip {3}

---

### C114
**Abyssal Harvester** {1}{B}{B} — Creature — Demon Warlock 3/2
> {T}: Exile target creature card from a graveyard that was put there this turn. Create a token that's a copy of it, except it's a Nightmare in addition to its other types. Then exile all other Nightmare tokens you control.

The engine says it looks for: `graveyard`, `tribe-nightmare`, `interaction`, `sacrifice`

**P114a** — for `sacrifice` the engine would bring:
**Bloodsoaked Altar** {4}{B}{B} — Artifact
> {T}, Pay 2 life, Discard a card, Sacrifice a creature: Create a 5/5 black Demon creature token with flying. Activate only as a sorcery.

**P114b** — for `sacrifice` the engine would bring:
**Mirkwood Bats** {3}{B} — Creature — Bat 2/3
> Flying
> Whenever you create or sacrifice a token, each opponent loses 1 life.

**P114c** — for `interaction` the engine would bring:
**Executioner's Capsule** {B} — Artifact
> {1}{B}, {T}, Sacrifice this artifact: Destroy target nonblack creature.

**P114d** — for `interaction` the engine would bring:
**Screams from Within** {1}{B}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets -1/-1.
> When enchanted creature dies, return this card from your graveyard to the battlefield.

**P114e** — for `graveyard` the engine would bring:
**Cruel Truths** {3}{B} — Instant
> Surveil 2, then draw two cards. You lose 2 life. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P114f** — for `graveyard` the engine would bring:
**Gorging Vulture** {2}{B} — Creature — Bird 2/2
> Flying
> When this creature enters, mill four cards. You gain 1 life for each creature card milled this way. (To mill four cards, put the top four cards of your library into your graveyard.)

---

### C115
**Angel of Indemnity** {5}{W} — Creature — Angel Warrior 5/5
> Flying, lifelink
> When this creature enters, return target permanent card with mana value 4 or less from your graveyard to the battlefield.
> Encore {6}{W}{W} ({6}{W}{W}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

The engine says it looks for: `graveyard`, `discard`, `mill`

**P115a** — for `graveyard` the engine would bring:
**The Deck of Many Things** {5} — Legendary Artifact
> {2}, {T}: Roll a d20 and subtract the number of cards in your hand. If the result is 0 or less, discard your hand.
> 1—9 | Return a card at random from your graveyard to your hand.
> 10—19 | Draw two cards.
> 20 | Put a creature card from any graveyard onto the battlefield under your control. When that creature dies, its owner loses the game.

**P115b** — for `graveyard` the engine would bring:
**Devoted Grafkeeper // Departed Soulkeeper** {W}{U} — Creature — Human Peasant // Creature — Spirit 2/1
> When this creature enters, mill two cards.
> Whenever you cast a spell from your graveyard, tap target creature you don't control.
> Disturb {1}{W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> This creature can block only creatures with flying.
> If Departed Soulkeeper would be put into a graveyard from anywhere, exile it instead.

**P115c** — for `discard` the engine would bring:
**Ghost Tactician** {4}{W} — Creature — Spirit Spellshaper 2/5
> {W}, {T}, Discard a card: Creatures you control get +1/+0 until end of turn.

**P115d** — for `discard` the engine would bring:
**Lesser Masticore** {2} — Artifact Creature — Masticore 2/2
> As an additional cost to cast this spell, discard a card.
> {4}: This creature deals 1 damage to target creature.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P115e** — for `mill` the engine would bring:
**Grindstone** {1} — Artifact
> {3}, {T}: Target player mills two cards. If two cards that share a color were milled this way, repeat this process.

**P115f** — for `mill` the engine would bring:
**Necron Monolith** {7} — Artifact — Vehicle 7/7
> Flying, indestructible
> Eternity Gate — Whenever this Vehicle attacks, mill three cards. For each creature card milled this way, create a 2/2 black Necron Warrior artifact creature token.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C116
**Tolarian Sentinel** {3}{U} — Creature — Human Spellshaper 1/3
> Flying
> {U}, {T}, Discard a card: Return target permanent you control to its owner's hand.

The engine says it looks for: `etb`, `graveyard-ability`

**P116a** — for `graveyard-ability` the engine would bring:
**Devoted Grafkeeper // Departed Soulkeeper** {W}{U} — Creature — Human Peasant // Creature — Spirit 2/1
> When this creature enters, mill two cards.
> Whenever you cast a spell from your graveyard, tap target creature you don't control.
> Disturb {1}{W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> This creature can block only creatures with flying.
> If Departed Soulkeeper would be put into a graveyard from anywhere, exile it instead.

**P116b** — for `graveyard-ability` the engine would bring:
**Deathless Behemoth** {6} — Creature — Eldrazi 6/6
> Vigilance
> Sacrifice two Eldrazi Scions: Return this card from your graveyard to your hand. Activate only as a sorcery.

**P116c** — for `etb` the engine would bring:
**Laboratory Brute** {3}{U} — Creature — Zombie Horror 3/3
> When this creature enters, mill four cards.

**P116d** — for `etb` the engine would bring:
**Cogwork Wrestler** {U} — Artifact Creature — Gnome 1/2
> Flash
> When this creature enters, target creature an opponent controls gets -2/-0 until end of turn.

---

### C117
**Syrix, Carrier of the Flame** {2}{B}{R} — Legendary Creature — Phoenix 3/3
> Flying, haste
> At the beginning of each end step, if a creature card left your graveyard this turn, target Phoenix you control deals damage equal to its power to any target.
> Whenever another Phoenix you control dies, you may cast this card from your graveyard.

The engine says it looks for: `reanimation`, `discard`, `mill`, `tribe-phoenix`

**P117a** — for `reanimation` the engine would bring:
**Resistance Is Futile** {1}{B} — Sorcery
> Choose one —
> • Destroy target nonartifact creature.
> • Return target artifact creature card with mana value 3 or less from your graveyard to the battlefield.

**P117b** — for `reanimation` the engine would bring:
**Return Upon the Tide** {4}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield. If it's an Elf, create two 1/1 green Elf Warrior creature tokens.
> Foretell {3}{B} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

**P117c** — for `discard` the engine would bring:
**Blood Petal Celebrant** {1}{R} — Creature — Vampire 2/1
> This creature has first strike as long as it's attacking.
> When this creature dies, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P117d** — for `discard` the engine would bring:
**Glint-Horn Buccaneer** {1}{R}{R} — Creature — Minotaur Pirate 2/4
> Haste
> Whenever you discard a card, this creature deals 1 damage to each opponent.
> {1}{R}, Discard a card: Draw a card. Activate only if this creature is attacking.

**P117e** — for `mill` the engine would bring:
**Doom's Servo-Guards** {1}{B} — Artifact Creature — Robot Villain 2/2
> When this creature enters, you gain 2 life and mill two cards. (Put the top two cards of your library into your graveyard.)

**P117f** — for `mill` the engine would bring:
**One Ring to Rule Them All** {2}{B}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — The Ring tempts you, then each player mills cards equal to your Ring-bearer's power.
> II — Destroy all nonlegendary creatures.
> III — Each opponent loses 1 life for each creature card in that player's graveyard.

---

### C118
**Crypt Lurker** {3}{B} — Creature — Horror 3/4
> When this creature enters, you may sacrifice a creature or discard a creature card. If you do, draw a card.

The engine says it looks for: `tokens`, `death-trigger`, `graveyard-ability`

**P118a** — for `death-trigger` the engine would bring:
**Eyetwitch** {B} — Creature — Eye Bat 1/1
> Flying
> When this creature dies, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P118b** — for `death-trigger` the engine would bring:
**Putrid Goblin** {1}{B} — Creature — Zombie Goblin 2/2
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P118c** — for `tokens` the engine would bring:
**Gleaming Overseer** {1}{U}{B} — Creature — Zombie Wizard 1/4
> When this creature enters, amass Zombies 1. (Put a +1/+1 counter on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)
> Zombie tokens you control have hexproof and menace.

**P118d** — for `tokens` the engine would bring:
**Nezumi Linkbreaker** {B} — Creature — Rat Warlock 1/1
> When this creature dies, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."

**P118e** — for `graveyard-ability` the engine would bring:
**Rags // Riches** {2}{B}{B} // {5}{U}{U} — Sorcery // Sorcery
> All creatures get -2/-2 until end of turn. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Each opponent chooses a creature they control. You gain control of those creatures.

**P118f** — for `graveyard-ability` the engine would bring:
**Gollum the Abandoned** {1}{B} — Legendary Creature — Halfling Horror 2/2
> Gollum can't block.
> When Gollum enters, exile up to one target card from an opponent's graveyard. Each opponent loses 2 life.
> {2}, Sacrifice an artifact or creature: Return this card from your graveyard to your hand. Activate only as a sorcery.

---

### C119
**Shivan Sand-Mage** {2}{R}{R} — Creature — Lizard Shaman 3/2
> When this creature enters, choose one —
> • Remove two time counters from target permanent or suspended card.
> • Put two time counters on target permanent with a time counter on it or suspended card.
> Suspend 4—{R}

The engine says it looks for: `time-counters`

**P119a** — for `time-counters` the engine would bring:
**Plunder** {4}{R} — Sorcery
> Destroy target artifact or land.
> Suspend 4—{1}{R} (Rather than cast this card from your hand, you may pay {1}{R} and exile it with four time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

**P119b** — for `time-counters` the engine would bring:
**Keldon Halberdier** {4}{R} — Creature — Human Warrior 4/1
> First strike
> Suspend 4—{R} (Rather than cast this card from your hand, you may pay {R} and exile it with four time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)

---

### C120
**Treebeard, Gracious Host** {2}{G}{W} — Legendary Creature — Treefolk 0/5
> Trample, ward {2}
> When Treebeard enters, create two Food tokens.
> Whenever you gain life, put that many +1/+1 counters on target Halfling or Treefolk.

The engine says it looks for: `lifegain`, `tribe-halfling|treefolk`

**P120a** — for `lifegain` the engine would bring:
**Snake of the Golden Grove** {4}{G} — Creature — Snake 4/4
> Tribute 3 (As this creature enters, an opponent of your choice may put three +1/+1 counters on it.)
> When this creature enters, if tribute wasn't paid, you gain 4 life.

**P120b** — for `lifegain` the engine would bring:
**Clay-Fired Bricks // Cosmium Kiln** {1}{W} — Artifact // Artifact
> When this artifact enters, search your library for a basic Plains card, reveal it, put it into your hand, then shuffle. You gain 2 life.
> Craft with artifact {5}{W}{W} ({5}{W}{W}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // When this artifact enters, create two 1/1 colorless Gnome artifact creature tokens.
> Creatures you control get +1/+1.

**P120c** — for `tribe-halfling|treefolk` the engine would bring:
**Bog-Strider Ash** {3}{G} — Creature — Treefolk Shaman 2/4
> Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
> Whenever a player casts a Goblin spell, you may pay {G}. If you do, you gain 2 life.

**P120d** — for `tribe-halfling|treefolk` the engine would bring:
**Eastfarthing Farmer** {2}{W} — Creature — Halfling Peasant 2/3
> When this creature enters, create a Food token. When you do, target creature you control gets +1/+1 until end of turn for each Food you control. (A Food token is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
