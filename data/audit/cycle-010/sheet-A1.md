# Pairing audit cycle-010, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-010/A1.txt.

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

### C021
**Boros Strike-Captain** {1}{R/W}{R/W} — Creature — Minotaur Soldier 3/3
> Battalion — Whenever this creature and at least two other creatures attack, exile the top card of your library. During any turn you attacked with three or more creatures, you may play that card.

The engine says it looks for: `tokens`

**P021a** — for `tokens` the engine would bring:
**Pact of the Titan** {0} — Instant
> Create a 4/4 red Giant creature token.
> At the beginning of your next upkeep, pay {4}{R}. If you don't, you lose the game.

**P021b** — for `tokens` the engine would bring:
**Grand Entryway // Elegant Rotunda** {1}{W} // {2}{W} — Enchantment — Room // Enchantment — Room
> When you unlock this door, create a 1/1 white Glimmer enchantment creature token.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, put a +1/+1 counter on each of up to two target creatures.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

---

### C022
**Heavyweight Demolisher** {7} — Artifact Creature — Construct 8/6
> Menace
> At the beginning of your upkeep, tap this creature unless you pay {3}.
> Unearth {6}{R}{R} ({6}{R}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

The engine says it looks for: `discard`, `mill`

**P022a** — for `mill` the engine would bring:
**Maestros Charm** {U}{B}{R} — Instant
> Choose one —
> • Look at the top five cards of your library. Put one of those cards into your hand and the rest into your graveyard.
> • Each opponent loses 3 life and you gain 3 life.
> • Maestros Charm deals 5 damage to target creature or planeswalker.

**P022b** — for `mill` the engine would bring:
**Codex Shredder** {1} — Artifact
> {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> {5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

**P022c** — for `discard` the engine would bring:
**Peer Past the Veil** {2}{R}{G} — Instant
> Discard your hand. Then draw X cards, where X is the number of card types among cards in your graveyard.

**P022d** — for `discard` the engine would bring:
**Mog, Moogle Warrior** {1}{R}{W} — Legendary Creature — Moogle Warrior 1/2
> Lifelink
> Dance — At the beginning of your end step, each player may discard a card. Each player who discarded a card this way draws a card. If a creature card was discarded this way, you create a 1/2 white Moogle creature token with lifelink. Then if a noncreature card was discarded this way, put a +1/+1 counter on each Moogle you control.

---

### C023
**Hauntwoods Shrieker** {1}{G}{G} — Creature — Beast Mutant 3/3
> Whenever this creature attacks, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)
> {1}{G}: Reveal target face-down permanent. If it's a creature card, you may turn it face up.

The engine says it looks for: `morph`

**P023a** — for `morph` the engine would bring:
**Sagu Archer** {4}{G} — Creature — Snake Archer 2/5
> Reach (This creature can block creatures with flying.)
> Morph {4}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P023b** — for `morph` the engine would bring:
**Riftburst Hellion** {5}{R}{G} — Creature — Hellion 6/7
> Reach
> Disguise {4}{R/G}{R/G} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

---

### C024
**Maestros Initiate** {2}{B} — Creature — Human Citizen 3/1
> {4}{U/R}, Exile this card from your graveyard: Draw two cards, then discard a card.

The engine says it looks for: `discard`, `mill`

**P024a** — for `discard` the engine would bring:
**Mask of Memory** {2} — Artifact — Equipment
> Whenever equipped creature deals combat damage to a player, you may draw two cards. If you do, discard a card.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P024b** — for `discard` the engine would bring:
**Revel Ruiner** {3}{B} — Creature — Octopus Rogue 3/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P024c** — for `mill` the engine would bring:
**Warlock Class** {B} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> At the beginning of your end step, if a creature died this turn, each opponent loses 1 life.
> {1}{B}: Level 2
> When this Class becomes level 2, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> {6}{B}: Level 3
> At the beginning of your end step, each opponent loses life equal to the life they lost this turn. (Damage causes loss of life.)

**P024d** — for `mill` the engine would bring:
**Overlord of the Balemurk** {3}{B}{B} — Enchantment Creature — Avatar Horror 5/5
> Impending 5—{1}{B} (If you cast this spell for its impending cost, it enters with five time counters and isn't a creature until the last is removed. At the beginning of your end step, remove a time counter from it.)
> Whenever this permanent enters or attacks, mill four cards, then you may return a non-Avatar creature card or a planeswalker card from your graveyard to your hand.

---

### C025
**Formless Genesis** {2}{G} — Kindred Sorcery — Shapeshifter
> Changeling (This card is every creature type.)
> Create an X/X colorless Shapeshifter creature token with changeling and deathtouch, where X is the number of land cards in your graveyard.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

The engine says it looks for: `graveyard`, `discard`, `mill`

**P025a** — for `discard` the engine would bring:
**Urza's Tome** {2} — Artifact — Book
> {3}, {T}: Draw a card. Then discard a card unless you exile a historic card from your graveyard. (Artifacts, legendaries, and Sagas are historic.)

**P025b** — for `discard` the engine would bring:
**Transmutation Font** {5} — Artifact
> {T}: Create your choice of a Blood token, a Clue token, or a Food token.
> {3}, {T}, Sacrifice three artifact tokens with different names: Search your library for an artifact card, put it onto the battlefield, then shuffle. Activate only as a sorcery.

**P025c** — for `graveyard` the engine would bring:
**Invasion of Ergamon // Truga Cliffcharger** {R}{G} — Battle — Siege // Creature — Rhino
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, create a Treasure token. Then you may discard a card. If you do, draw a card. // Trample
> When this creature enters, you may discard a card. If you do, search your library for a land or battle card, reveal it, put it into your hand, then shuffle.

**P025d** — for `graveyard` the engine would bring:
**Vivien on the Hunt** {4}{G}{G} — Legendary Planeswalker — Vivien
> +2: You may sacrifice a creature. If you do, search your library for a creature card with mana value equal to 1 plus the sacrificed creature's mana value, put it onto the battlefield, then shuffle.
> +1: Mill five cards, then put any number of creature cards milled this way into your hand.
> −1: Create a 4/4 green Rhino Warrior creature token.

**P025e** — for `mill` the engine would bring:
**Thranduil, Sindarin Liege // Silvan Rally** {2}{G/U}{G/U} // {1}{G/U}{G/U} — Legendary Creature — Elf Noble // Sorcery — Adventure 2/3
> Other Elves you control get +1/+1.
> Landfall — Whenever a land you control enters, create a 1/1 green Elf creature token. // Mill four cards, then put up to two land cards from among them into your hand. (Then exile this card. You may cast the creature later from exile.)

**P025f** — for `mill` the engine would bring:
**Drown in Filth** {B}{G} — Sorcery
> Choose target creature. Mill four cards, then that creature gets -1/-1 until end of turn for each land card in your graveyard.

---

### C026
**Resolute Blademaster** {3}{R}{W} — Creature — Human Soldier Ally 2/2
> Rally — Whenever this creature or another Ally you control enters, creatures you control gain double strike until end of turn.

The engine says it looks for: `tribe-ally`

**P026a** — for `tribe-ally` the engine would bring:
**Valiant Changeling** {5}{W}{W} — Creature — Shapeshifter 3/3
> This spell costs {1} less to cast for each creature type among creatures you control. This effect can't reduce the amount of mana this spell costs by more than {5}.
> Changeling (This card is every creature type.)
> Double strike

**P026b** — for `tribe-ally` the engine would bring:
**Avatar Enthusiasts** {2}{W} — Creature — Human Peasant Ally 2/2
> Whenever another Ally you control enters, put a +1/+1 counter on this creature.

---

### C027
**Heroes of the Revel** {4}{R} — Creature — Satyr Soldier 4/4
> When this creature enters, create a 1/1 red Satyr creature token with "This token can't block."
> Whenever you cast a spell that targets this creature, creatures you control get +1/+0 until end of turn.

The engine says it looks for: `heroic`

**P027a** — for `heroic` the engine would bring:
**Captain's Tutelage** {1}{R} — Enchantment — Aura
> Flash
> Enchant creature
> When this Aura enters, enchanted creature gains first strike until end of turn.
> Enchanted creature gets +2/+0.

**P027b** — for `heroic` the engine would bring:
**Demonic Ruckus** {1}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has menace and trample.
> When this Aura is put into a graveyard from the battlefield, draw a card.
> Plot {R} (You may pay {R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

---

### C028
**Astelli Reclaimer** {3}{W}{W} — Creature — Angel Warrior 5/4
> Flying
> When this creature enters, return target noncreature, nonland permanent card with mana value X or less from your graveyard to the battlefield, where X is the amount of mana spent to cast this creature.
> Warp {2}{W}

The engine says it looks for: `graveyard`, `mill`, `discard`, `artifacts`

**P028a** — for `discard` the engine would bring:
**Sparkhunter Masticore** {3} — Artifact Creature — Masticore 3/4
> As an additional cost to cast this spell, discard a card.
> Protection from planeswalkers
> {1}: This creature deals 1 damage to target planeswalker.
> {3}: This creature gains indestructible until end of turn.

**P028b** — for `discard` the engine would bring:
**Heartwarming Redemption** {2}{R}{W} — Instant
> Discard all the cards in your hand, then draw that many cards plus one. You gain life equal to the number of cards in your hand.

**P028c** — for `graveyard` the engine would bring:
**Eye of Jace** {1} — Artifact
> At the beginning of your upkeep, surveil 1. Then if there are seven or more cards in your graveyard, sacrifice this artifact, it deals 2 damage to each opponent, and you gain 2 life. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)

**P028d** — for `graveyard` the engine would bring:
**Fodder Tosser** {3} — Artifact
> {T}, Discard a card: This artifact deals 2 damage to target player or planeswalker.

**P028e** — for `mill` the engine would bring:
**Airlift Chaplain** {2}{W} — Creature — Human Cleric 1/1
> Flying
> When this creature enters, mill three cards. You may put a Plains card or a creature card with mana value 3 or less from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

**P028f** — for `mill` the engine would bring:
**Rex, Cyber-Hound** {1}{W}{U} — Legendary Artifact Creature — Robot Dog 2/2
> Whenever Rex deals combat damage to a player, they mill two cards and you get {E}{E} (two energy counters).
> Pay {E}{E}: Choose target creature card in a graveyard. Exile it with a brain counter on it. Activate only as a sorcery.
> Rex has all activated abilities of all cards in exile with brain counters on them.

---

### C029
**Arcade Gannon** {2}{W}{U} — Legendary Creature — Human Doctor 2/3
> {T}: Draw a card, then discard a card. Put a quest counter on Arcade Gannon.
> For Auld Lang Syne — Once during each of your turns, you may cast an artifact or Human spell from your graveyard with mana value less than or equal to the number of quest counters on Arcade Gannon.

The engine says it looks for: `artifacts`, `has:human`, `graveyard-ability`

**P029a** — for `artifacts` the engine would bring:
**Hidden Blade** {2} — Artifact — Equipment
> Flash
> When this Equipment enters, attach it to target creature you control. If that creature is an Assassin, it gains deathtouch until end of turn.
> Equipped creature gets +1/+0 and has first strike.
> Equip {2}

**P029b** — for `artifacts` the engine would bring:
**Dragonstorm Globe** {3} — Artifact
> Each Dragon you control enters with an additional +1/+1 counter on it.
> {T}: Add one mana of any color.

**P029c** — for `has:human` the engine would bring:
**North Pole Patrol** {2}{U} — Creature — Human Soldier Ally 2/3
> {T}: Untap another target permanent you control.
> Waterbend {3}, {T}: Tap target creature an opponent controls. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

**P029d** — for `has:human` the engine would bring:
**Midvast Protector** {3}{W} — Creature — Human Wizard 2/3
> When this creature enters, target creature you control gains protection from the color of your choice until end of turn.

**P029e** — for `graveyard-ability` the engine would bring:
**Onward // Victory** {2}{R} // {2}{W} — Instant // Sorcery
> Target creature gets +X/+0 until end of turn, where X is its power. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Target creature gains double strike until end of turn.

**P029f** — for `graveyard-ability` the engine would bring:
**Council's Deliberation** {1}{U} — Instant
> Draw a card.
> Whenever you scry, if you control an Island, you may exile this card from your graveyard. If you do, draw a card.

---

### C030
**Troyan, Gutsy Explorer** {1}{G}{U} — Legendary Creature — Vedalken Scout 1/3
> {T}: Add {G}{U}. Spend this mana only to cast spells with mana value 5 or greater or spells with {X} in their mana costs.
> {U}, {T}: Draw a card, then discard a card.

The engine says it looks for: `has:card+mv>=5`, `x-spells`, `graveyard-ability`

**P030a** — for `x-spells` the engine would bring:
**Briber's Purse** {X} — Artifact
> This artifact enters with X gem counters on it.
> {1}, {T}, Remove a gem counter from this artifact: Target creature can't attack or block this turn.

**P030b** — for `x-spells` the engine would bring:
**Biomass Mutation** {X}{G/U}{G/U} — Instant
> Creatures you control have base power and toughness X/X until end of turn.

**P030c** — for `graveyard-ability` the engine would bring:
**Teacher's Pest** {B}{G} — Creature — Skeleton Pest 1/1
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever this creature attacks, you gain 1 life.
> {B}{G}: Return this card from your graveyard to the battlefield tapped.

**P030d** — for `graveyard-ability` the engine would bring:
**Sedraxis Specter** {U}{B}{R} — Creature — Specter 3/2
> Flying
> Whenever this creature deals combat damage to a player, that player discards a card.
> Unearth {1}{B} ({1}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P030e** — for `has:card+mv>=5` the engine would bring:
**Novijen Sages** {4}{U}{U} — Creature — Human Advisor Mutant 0/0
> Graft 4 (This creature enters with four +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
> {1}, Remove two +1/+1 counters from among creatures you control: Draw a card.

**P030f** — for `has:card+mv>=5` the engine would bring:
**Deep-Sea Terror** {4}{U}{U} — Creature — Serpent 6/6
> This creature can't attack unless there are seven or more cards in your graveyard.

---

### C031
**Frilled Cave-Wurm** {3}{U} — Creature — Salamander Wurm 2/5
> Descend 4 — This creature gets +2/+0 as long as there are four or more permanent cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P031a** — for `graveyard` the engine would bring:
**Kamiz, Obscura Oculus** {1}{W}{U}{B} — Legendary Creature — Octopus Rogue 2/4
> Whenever you attack, target attacking creature can't be blocked this turn. It connives. Then choose another attacking creature with lesser power. That creature gains double strike until end of turn. (To have a creature connive, draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P031b** — for `graveyard` the engine would bring:
**Raving Visionary** {1}{U} — Creature — Merfolk Wizard 1/1
> {U}, {T}: Draw a card, then discard a card.
> Delirium — {2}{U}, {T}: Draw a card. Activate only if there are four or more card types among cards in your graveyard.

**P031c** — for `discard` the engine would bring:
**Urza's Tome** {2} — Artifact — Book
> {3}, {T}: Draw a card. Then discard a card unless you exile a historic card from your graveyard. (Artifacts, legendaries, and Sagas are historic.)

**P031d** — for `discard` the engine would bring:
**Galvanic Giant // Storm Reading** {3}{U} // {5}{U}{U} — Creature — Giant Wizard // Instant — Adventure 3/3
> Whenever you cast a spell with mana value 5 or greater, tap target creature an opponent controls and put a stun counter on it. // Draw four cards, then discard two cards. (Then exile this card. You may cast the creature later from exile.)

**P031e** — for `mill` the engine would bring:
**Fallaji Archaeologist** {1}{U} — Creature — Human Scout 0/3
> When this creature enters, mill three cards. You may put a noncreature, nonland card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

**P031f** — for `mill` the engine would bring:
**Sokka's Haiku** {3}{U}{U} — Instant — Lesson
> Counter target spell.
> Draw a card, then mill three cards.
> Untap target land.

---

### C032
**Sanctum Lurker** {2}{B} — Creature — Horror 3/2
> When this creature enters, empower Jace 1.
> Planeswalkers you control aren't put into their owners' graveyards for having 0 loyalty.
> Planeswalkers you control have "[+2]: This planeswalker deals 1 damage to each opponent and you gain 1 life."

The engine says it looks for: `planeswalkers`

**P032a** — for `planeswalkers` the engine would bring:
**Professor Onyx** {4}{B}{B} — Legendary Planeswalker — Liliana
> Magecraft — Whenever you cast or copy an instant or sorcery spell, each opponent loses 2 life and you gain 2 life.
> +1: You lose 1 life. Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> −3: Each opponent sacrifices a creature with the greatest power among creatures that player controls.
> −8: Each opponent may discard a card. If they don't, they lose 3 life. Repeat this process six more times.

**P032b** — for `planeswalkers` the engine would bring:
**Davriel, Rogue Shadowmage** {2}{B} — Legendary Planeswalker — Davriel
> At the beginning of each opponent's upkeep, if that player has one or fewer cards in hand, Davriel deals 2 damage to them.
> −1: Target player discards a card.

---

### C033
**The Meathook Massacre** {X}{B}{B} — Legendary Enchantment
> When The Meathook Massacre enters, each creature gets -X/-X until end of turn.
> Whenever a creature you control dies, each opponent loses 1 life.
> Whenever a creature an opponent controls dies, you gain 1 life.

The engine says it looks for: `removal`, `sac-outlet`, `tokens`

**P033a** — for `sac-outlet` the engine would bring:
**Vile Mutilator** {5}{B}{B} — Creature — Demon 6/5
> As an additional cost to cast this spell, sacrifice a creature or enchantment.
> Flying, trample
> When this creature enters, each opponent sacrifices a nontoken enchantment of their choice, then sacrifices a nontoken creature of their choice.

**P033b** — for `sac-outlet` the engine would bring:
**Blood Bairn** {2}{B} — Creature — Vampire 2/2
> Sacrifice another creature: This creature gets +2/+2 until end of turn.

**P033c** — for `tokens` the engine would bring:
**Tolls of War** {W}{B} — Enchantment
> When this enchantment enters, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a permanent during your turn, create a 1/1 white Ally creature token. This ability triggers only once each turn.

**P033d** — for `tokens` the engine would bring:
**Puppet Conjurer** {1}{B} — Artifact Creature — Human Wizard 1/2
> {U}, {T}: Create a 0/1 blue Homunculus artifact creature token.
> At the beginning of your upkeep, sacrifice a Homunculus.

**P033e** — for `removal` the engine would bring:
**Shipwreck Singer** {U}{B} — Creature — Siren 1/2
> Flying
> {1}{U}: Target creature an opponent controls attacks this turn if able.
> {1}{B}, {T}: Attacking creatures get -1/-1 until end of turn.

**P033f** — for `removal` the engine would bring:
**Eldrazi Ravager** {5}{C} — Creature — Eldrazi 6/6
> Annihilator 1 (Whenever this creature attacks, defending player sacrifices a permanent of their choice.)
> Sacrifice two Eldrazi: Return this card from your graveyard to your hand.
> Cycling {2} ({2}, Discard this card: Draw a card.)

---

### C034
**Oona's Grace** {2}{U} — Instant
> Target player draws a card.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

The engine says it looks for: `discard`, `mill`

**P034a** — for `mill` the engine would bring:
**Vedalken Entrancer** {3}{U} — Creature — Vedalken Wizard 1/4
> {U}, {T}: Target player mills two cards.

**P034b** — for `mill` the engine would bring:
**Codex Shredder** {1} — Artifact
> {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> {5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

**P034c** — for `discard` the engine would bring:
**Daily Bugle Newspaper** {2} — Artifact
> {2}, {T}: Draw a card, then discard a card. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P034d** — for `discard` the engine would bring:
**You Find the Villains' Lair** {1}{U}{U} — Instant
> Choose one —
> • Foil Their Scheme — Counter target spell.
> • Learn Their Secrets — Draw two cards, then discard two cards.

---

### C035
**Thriving Rhino** {2}{G} — Creature — Rhino 2/3
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, put a +1/+1 counter on it.

The engine says it looks for: `energy`

**P035a** — for `energy` the engine would bring:
**Aethersphere Harvester** {3} — Artifact — Vehicle 3/5
> Flying
> When this Vehicle enters, you get {E}{E} (two energy counters).
> Pay {E}: This Vehicle gains lifelink until end of turn.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P035b** — for `energy` the engine would bring:
**Reservoir Walker** {5} — Artifact Creature — Construct 3/3
> When this creature enters, you gain 3 life and get {E}{E}{E} (three energy counters).

---

### C036
**Silumgar's Scorn** {U}{U} — Instant
> As an additional cost to cast this spell, you may reveal a Dragon card from your hand.
> Counter target spell unless its controller pays {1}. If you revealed a Dragon card or controlled a Dragon as you cast this spell, counter that spell instead.

The engine says it looks for: `has:dragon`

**P036a** — for `has:dragon` the engine would bring:
**Belltoll Dragon** {5}{U} — Creature — Dragon 3/3
> Flying, hexproof
> Megamorph {5}{U}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
> When this creature is turned face up, put a +1/+1 counter on each other Dragon creature you control.

**P036b** — for `has:dragon` the engine would bring:
**Wings of Velis Vel** {1}{U} — Kindred Instant — Shapeshifter
> Changeling (This card is every creature type.)
> Until end of turn, target creature has base power and toughness 4/4, gains all creature types, and gains flying.

---

### C037
**Bellowing Mauler** {4}{B} — Creature — Ogre Warrior 4/6
> At the beginning of your end step, each player loses 4 life unless they sacrifice a nontoken creature of their choice.

The engine says it looks for: `tokens`, `death-trigger`

**P037a** — for `death-trigger` the engine would bring:
**Sightless Ghoul** {3}{B} — Creature — Zombie Soldier 2/2
> This creature can't block.
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

**P037b** — for `death-trigger` the engine would bring:
**Su-Chi** {4} — Artifact Creature — Construct 4/4
> When this creature dies, add {C}{C}{C}{C}.

**P037c** — for `tokens` the engine would bring:
**Stridehangar Automaton** {3} — Artifact Creature — Construct 1/4
> Thopters you control get +1/+1.
> If one or more artifact tokens would be created under your control, those tokens plus an additional 1/1 colorless Thopter artifact creature token with flying are created instead.

**P037d** — for `tokens` the engine would bring:
**Ghoulcaller Gisa** {3}{B}{B} — Legendary Creature — Human Wizard 3/4
> {B}, {T}, Sacrifice another creature: Create X 2/2 black Zombie creature tokens, where X is the sacrificed creature's power.

---

### C038
**Sanctum Weaver** {1}{G} — Enchantment Creature — Dryad 0/2
> {T}: Add X mana of any one color, where X is the number of enchantments you control.

The engine says it looks for: `enchantments`

**P038a** — for `enchantments` the engine would bring:
**Sight of the Scalelords** {4}{G} — Enchantment
> At the beginning of combat on your turn, creatures you control with toughness 4 or greater get +2/+2 and gain vigilance until end of turn.

**P038b** — for `enchantments` the engine would bring:
**Hydra's Growth** {2}{G} — Enchantment — Aura
> Enchant creature
> When this Aura enters, put a +1/+1 counter on enchanted creature.
> At the beginning of your upkeep, double the number of +1/+1 counters on enchanted creature.

---

### C039
**Yotian Frontliner** {1} — Artifact Creature — Soldier 1/1
> Whenever this creature attacks, another target creature you control gets +1/+1 until end of turn.
> Unearth {W} ({W}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

The engine says it looks for: `discard`, `mill`

**P039a** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

**P039b** — for `mill` the engine would bring:
**Devoted Grafkeeper // Departed Soulkeeper** {W}{U} — Creature — Human Peasant // Creature — Spirit 2/1
> When this creature enters, mill two cards.
> Whenever you cast a spell from your graveyard, tap target creature you don't control.
> Disturb {1}{W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> This creature can block only creatures with flying.
> If Departed Soulkeeper would be put into a graveyard from anywhere, exile it instead.

**P039c** — for `discard` the engine would bring:
**Conqueror's Galleon // Conqueror's Foothold** {4} — Artifact — Vehicle // Land 2/10
> When this Vehicle attacks, exile it at end of combat, then return it to the battlefield transformed under your control.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.) // (Transforms from Conqueror's Galleon.)
> {T}: Add {C}.
> {2}, {T}: Draw a card, then discard a card.
> {4}, {T}: Draw a card.
> {6}, {T}: Return target card from your graveyard to your hand.

**P039d** — for `discard` the engine would bring:
**Hazoret's Monument** {3} — Legendary Artifact
> Red creature spells you cast cost {1} less to cast.
> Whenever you cast a creature spell, you may discard a card. If you do, draw a card.

---

### C040
**Shepherd of the Clouds** {4}{W} — Creature — Pegasus 4/3
> Flying, vigilance
> When this creature enters, return target permanent card with mana value 3 or less from your graveyard to your hand. Return that card to the battlefield instead if you control a Mount.

The engine says it looks for: `graveyard`, `tribe-mount`, `mill`

**P040a** — for `mill` the engine would bring:
**Necron Monolith** {7} — Artifact — Vehicle 7/7
> Flying, indestructible
> Eternity Gate — Whenever this Vehicle attacks, mill three cards. For each creature card milled this way, create a 2/2 black Necron Warrior artifact creature token.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

**P040b** — for `mill` the engine would bring:
**Death's Oasis** {W}{B}{G} — Enchantment
> Whenever a nontoken creature you control dies, mill two cards. Then return a creature card with lesser mana value than the creature that died from your graveyard to your hand.
> {1}, Sacrifice this enchantment: You gain life equal to the greatest mana value among creatures you control.

**P040c** — for `tribe-mount` the engine would bring:
**Avian Changeling** {2}{W} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> Flying

**P040d** — for `tribe-mount` the engine would bring:
**Brightfield Mustang** {3}{W} — Creature — Horse Mount 3/3
> Whenever this creature attacks while saddled, untap it and put a +1/+1 counter on it.
> Saddle 1 (Tap any number of other creatures you control with total power 1 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

**P040e** — for `graveyard` the engine would bring:
**Illuminator Virtuoso** {1}{W} — Creature — Human Rogue 1/1
> Double strike
> Whenever this creature becomes the target of a spell you control, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P040f** — for `graveyard` the engine would bring:
**Tricorder** {1} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Whenever equipped creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C041
**Helvault** {3} — Legendary Artifact
> {1}, {T}: Exile target creature you control.
> {7}, {T}: Exile target creature you don't control.
> When Helvault is put into a graveyard from the battlefield, return all cards exiled with it to the battlefield under their owners' control.

The engine says it looks for: `etb`

**P041a** — for `etb` the engine would bring:
**Trinket Mage** {2}{U} — Creature — Human Wizard 2/2
> When this creature enters, you may search your library for an artifact card with mana value 1 or less, reveal that card, put it into your hand, then shuffle.

**P041b** — for `etb` the engine would bring:
**Looming Hoverguard** {4}{U}{U} — Creature — Drone 3/3
> Flying
> When this creature enters, put target artifact on top of its owner's library.

---

### C042
**Martyr for the Cause** {1}{W} — Creature — Human Soldier 2/2
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`, `sac-outlet`

**P042a** — for `sac-outlet` the engine would bring:
**Denethor, Ruling Steward** {1}{W}{B} — Legendary Creature — Human Noble 2/4
> At the beginning of your end step, if a creature died under your control this turn, create a 1/1 white Human Soldier creature token.
> {2}, Sacrifice another creature: Each opponent loses 1 life and you gain 1 life.

**P042b** — for `sac-outlet` the engine would bring:
**Extricator of Sin // Extricator of Flesh** {2}{W} — Creature — Human Cleric // Creature — Eldrazi Horror 0/3
> When this creature enters, you may sacrifice another permanent. If you do, create a 3/2 colorless Eldrazi Horror creature token.
> Delirium — At the beginning of your upkeep, if there are four or more card types among cards in your graveyard, transform this creature. // Eldrazi you control have vigilance.
> {2}, {T}, Sacrifice a non-Eldrazi creature: Create a 3/2 colorless Eldrazi Horror creature token.

**P042c** — for `counters` the engine would bring:
**Vigorbloom Vanguard // Seed Suture** {1}{G/W} // {G/W} — Creature — Troll Druid // Sorcery 2/2
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> Each creature you control with a +1/+1 counter on it has vigilance. // Put a +1/+1 counter on target creature. You gain 1 life.

**P042d** — for `counters` the engine would bring:
**Aron, Benalia's Ruin** {W}{W}{B} — Legendary Creature — Phyrexian Human 3/3
> Menace (This creature can't be blocked except by two or more creatures.)
> {W}{B}, {T}, Sacrifice another creature: Put a +1/+1 counter on each creature you control.

---

### C043
**Hell's Caretaker** {3}{B} — Creature — Horror 1/1
> {T}, Sacrifice a creature: Return target creature card from your graveyard to the battlefield. Activate only during your upkeep.

The engine says it looks for: `etb`, `graveyard`, `death-trigger`, `tokens`, `discard`, `mill`

**P043a** — for `graveyard` the engine would bring:
**Kagha, Shadow Archdruid** {2}{B}{G} — Legendary Creature — Elf Druid 1/4
> Whenever Kagha attacks, it gains deathtouch until end of turn. Mill two cards. (Put the top two cards of your library into your graveyard.)
> Once during each of your turns, you may play a land or cast a permanent spell from among cards in your graveyard that were put there from your library this turn.

**P043b** — for `graveyard` the engine would bring:
**Merciless Eternal** {2}{B} — Creature — Zombie Cleric 2/2
> Afflict 2 (Whenever this creature becomes blocked, defending player loses 2 life.)
> {2}{B}, Discard a card: This creature gets +2/+2 until end of turn.

**P043c** — for `mill` the engine would bring:
**Deal Gone Bad** {3}{B} — Instant
> Target creature gets -3/-3 until end of turn. Target player mills three cards. (They put the top three cards of their library into their graveyard.)

**P043d** — for `mill` the engine would bring:
**Tribune of Rot** {1}{B/G}{B/G} — Creature — Elf Shaman 3/3
> Whenever this creature attacks, mill two cards. For each creature card milled this way, create a 1/1 green Saproling creature token.

**P043e** — for `discard` the engine would bring:
**Mardu Outrider** {1}{B}{B} — Creature — Orc Warrior 5/5
> As an additional cost to cast this spell, discard a card.

**P043f** — for `discard` the engine would bring:
**Arm-Mounted Anchor** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has menace.
> Whenever equipped creature deals combat damage to a player, draw two cards. Then discard two cards unless you discard a Pirate card.
> Equip {2}. This ability costs {2} less to activate if you have one or fewer cards in hand.

---

### C044
**Dovin's Dismissal** {2}{W}{U} — Instant
> Put up to one target tapped creature on top of its owner's library. You may search your library and/or graveyard for a card named Dovin, Architect of Law, reveal it, and put it into your hand. If you search your library this way, shuffle.

The engine says it looks for: `card:Dovin,_Architect_of_Law`, `tapper`

**P044a** — for `card:Dovin,_Architect_of_Law` the engine would bring:
**Dovin, Architect of Law** {4}{W}{U} — Legendary Planeswalker — Dovin
> +1: You gain 2 life and draw a card.
> −1: Tap target creature. It doesn't untap during its controller's next untap step.
> −9: Tap all permanents target opponent controls. That player skips their next untap step.

**P044c** — for `tapper` the engine would bring:
**Tempest Owl** {1}{U} — Creature — Bird 1/2
> Kicker {4}{U} (You may pay an additional {4}{U} as you cast this spell.)
> Flying
> When this creature enters, if it was kicked, tap up to three target permanents.

**P044d** — for `tapper` the engine would bring:
**Freeze in Place** {1}{U} — Sorcery
> Tap target creature an opponent controls and put three stun counters on it. Scry 2. (If a permanent with a stun counter would become untapped, remove one from it instead.)

---

### C045
**Devouring Swarm** {1}{B}{B} — Creature — Insect 2/1
> Flying
> Sacrifice a creature: This creature gets +1/+1 until end of turn.

The engine says it looks for: `death-trigger`, `tokens`

**P045a** — for `death-trigger` the engine would bring:
**Nested Shambler** {B} — Creature — Zombie 1/1
> When this creature dies, create X tapped 1/1 green Squirrel creature tokens, where X is this creature's power.

**P045b** — for `death-trigger` the engine would bring:
**Lawless Broker** {2}{B} — Creature — Aetherborn Rogue 3/2
> When this creature dies, put a +1/+1 counter on target creature you control.

**P045c** — for `tokens` the engine would bring:
**March from the Black Gate** {1}{B} — Enchantment
> When this enchantment enters and whenever an Army you control attacks, amass Orcs 1. (Put a +1/+1 counter on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

**P045d** — for `tokens` the engine would bring:
**Shadow Summoning** {W}{B} — Sorcery
> Create two tapped 1/1 white Spirit creature tokens with flying.

---

### C046
**Astral Slide** {2}{W} — Enchantment
> Whenever a player cycles a card, you may exile target creature. If you do, return that card to the battlefield under its owner's control at the beginning of the next end step.

The engine says it looks for: `cycling`, `etb`

**P046a** — for `cycling` the engine would bring:
**Valiant Rescuer** {1}{W} — Creature — Human Soldier 3/1
> Whenever you cycle another card for the first time each turn, create a 1/1 white Human Soldier creature token.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P046b** — for `cycling` the engine would bring:
**Angel of the God-Pharaoh** {4}{W}{W} — Creature — Angel 4/4
> Flying
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P046c** — for `etb` the engine would bring:
**Midvast Protector** {3}{W} — Creature — Human Wizard 2/3
> When this creature enters, target creature you control gains protection from the color of your choice until end of turn.

**P046d** — for `etb` the engine would bring:
**Bill the Pony** {3}{W} — Legendary Creature — Horse 1/4
> When Bill the Pony enters, create two Food tokens. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Sacrifice a Food: Until end of turn, target creature you control assigns combat damage equal to its toughness rather than its power.

---

### C047
**Goblin Furrier** {1}{R} — Creature — Goblin Warrior 2/2
> Prevent all damage that this creature would deal to snow creatures.

The engine says it looks for: `has:creature+snow`

**P047a** — for `has:creature+snow` the engine would bring:
**Karplusan Wolverine** {R} — Snow Creature — Wolverine Beast 1/1
> Whenever this creature becomes blocked, you may have it deal 1 damage to any target.

**P047b** — for `has:creature+snow` the engine would bring:
**Alpine Guide** {2}{R} — Snow Creature — Human Scout 3/3
> When this creature enters, you may search your library for a Mountain card, put that card onto the battlefield tapped, then shuffle.
> This creature attacks each combat if able.
> When this creature leaves the battlefield, sacrifice a Mountain.

---

### C048
**Magnivore** {2}{R}{R} — Creature — Lhurgoyf */*
> Haste (This creature can attack and {T} as soon as it comes under your control.)
> Magnivore's power and toughness are each equal to the number of sorcery cards in all graveyards.

The engine says it looks for: `has:sorcery`, `mill`

**P048a** — for `has:sorcery` the engine would bring:
**Gandalf's Sanction** {1}{U}{R} — Sorcery
> Gandalf's Sanction deals X damage to target creature, where X is the number of instant and sorcery cards in your graveyard. Excess damage is dealt to that creature's controller instead.

**P048b** — for `has:sorcery` the engine would bring:
**Jaws of Stone** {5}{R} — Sorcery
> Jaws of Stone deals X damage divided as you choose among any number of targets, where X is the number of Mountains you control as you cast this spell.

**P048c** — for `mill` the engine would bring:
**Lorehold Excavation** {R}{W} — Enchantment
> At the beginning of your end step, mill a card. If a land card was milled this way, you gain 1 life. Otherwise, this enchantment deals 1 damage to each opponent. (To mill a card, put the top card of your library into your graveyard.)
> {5}, Exile a creature card from your graveyard: Create a tapped 3/2 red and white Spirit creature token.

**P048d** — for `mill` the engine would bring:
**Glimpse the Impossible** {2}{R} — Sorcery
> Exile the top three cards of your library. You may play those cards this turn. At the beginning of the next end step, if any of those cards remain exiled, put them into your graveyard, then create a 0/1 colorless Eldrazi Spawn creature token for each card put into your graveyard this way. Those tokens have "Sacrifice this token: Add {C}."

---

### C049
**Leap of Flame** {U}{R} — Instant
> Replicate {U}{R} (When you cast this spell, copy it for each time you paid its replicate cost. You may choose new targets for the copies.)
> Target creature gets +1/+0 and gains flying and first strike until end of turn.

The engine says it looks for: `saboteur`

**P049a** — for `saboteur` the engine would bring:
**Mistblade Shinobi** {2}{U} — Creature — Human Ninja 1/1
> Ninjutsu {U} ({U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, you may return target creature that player controls to its owner's hand.

**P049b** — for `saboteur` the engine would bring:
**Riptide Entrancer** {1}{U}{U} — Creature — Human Wizard 1/1
> Whenever this creature deals combat damage to a player, you may sacrifice it. If you do, gain control of target creature that player controls. (This effect lasts indefinitely.)
> Morph {U}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

---

### C050
**Archetype of Aggression** {1}{R}{R} — Enchantment Creature — Human Warrior 3/2
> Creatures you control have trample.
> Creatures your opponents control lose trample and can't have or gain trample.

The engine says it looks for: `buff`

**P050a** — for `buff` the engine would bring:
**Daredevil's Billy Club** {1}{R} — Artifact — Equipment
> When this Equipment enters, it deals 2 damage to any target and 1 damage to you.
> Equipped creature gets +1/+0 and has menace. (It can't be blocked except by two or more creatures.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P050b** — for `buff` the engine would bring:
**Ragged Short Spear** {1}{R} — Artifact — Equipment
> When this Equipment enters, you may discard a card. If you do, draw two cards.
> Equipped creature gets +2/+0.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

---

### C051
**Family's Favor** {2}{G} — Enchantment
> Whenever you attack, put a shield counter on target attacking creature. Until end of turn, it gains "Whenever this creature deals combat damage to a player, remove a shield counter from it. If you do, draw a card." (If a creature with a shield counter on it would be dealt damage or destroyed, remove a shield counter from it instead.)

The engine says it looks for: `fliers`, `evasion-granting`

**P051a** — for `evasion-granting` the engine would bring:
**Wedding Invitation** {2} — Artifact
> When this artifact enters, draw a card.
> {T}, Sacrifice this artifact: Target creature can't be blocked this turn. If it's a Vampire, it also gains lifelink until end of turn.

**P051b** — for `evasion-granting` the engine would bring:
**Invert the Skies** {3}{G/U} — Instant
> Creatures your opponents control lose flying until end of turn if {G} was spent to cast this spell, and creatures you control gain flying until end of turn if {U} was spent to cast this spell. (Do both if {G}{U} was spent.)

**P051c** — for `fliers` the engine would bring:
**H.E.R.B.I.E., Lovable Robot** {2} — Legendary Artifact Creature — Robot Scout 1/1
> Flying
> At the beginning of combat on your turn, if you've cast a noncreature spell this turn, surveil 1.
> {T}: Add {C}.
> {1}, {T}: Add one mana of any color.

**P051d** — for `fliers` the engine would bring:
**Spire Golem** {6} — Artifact Creature — Golem 2/4
> Affinity for Islands (This spell costs {1} less to cast for each Island you control.)
> Flying

---

### C052
**Coalstoke Gearhulk** {1}{B}{B}{R}{R} — Artifact Creature — Construct 5/4
> Menace, deathtouch
> When this creature enters, put target creature card with mana value 4 or less from a graveyard onto the battlefield under your control with a finality counter on it. That creature gains menace, deathtouch, and haste. At the beginning of your next end step, exile that creature.

The engine says it looks for: `mill`

**P052a** — for `mill` the engine would bring:
**Drown in Filth** {B}{G} — Sorcery
> Choose target creature. Mill four cards, then that creature gets -1/-1 until end of turn for each land card in your graveyard.

**P052b** — for `mill` the engine would bring:
**Singularity Rupture** {3}{U}{B}{B} — Sorcery
> Destroy all creatures, then any number of target players each mill half their library, rounded down.

---

### C053
**Foot Chopper** {1}{B} — Artifact — Equipment
> When this Equipment enters, create a 1/1 black Ninja creature token, then attach this Equipment to it.
> Equipped creature has flying.
> Whenever equipped creature deals combat damage to a player, you may sacrifice it. If you do, draw cards equal to its power.
> Equip {2}

The engine says it looks for: `saboteur`

**P053a** — for `saboteur` the engine would bring:
**Abomination of Gudul** {3}{B}{G}{U} — Creature — Horror 3/4
> Flying
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Morph {2}{B}{G}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P053b** — for `saboteur` the engine would bring:
**Scythe Specter** {4}{B}{B} — Creature — Specter 4/4
> Flying
> Whenever this creature deals combat damage to a player, each opponent discards a card. Each player who discarded a card with the greatest mana value among cards discarded this way loses life equal to that mana value.

---

### C054
**Mirror March** {5}{R} — Enchantment
> Whenever a nontoken creature you control enters, flip a coin until you lose a flip. For each flip you won, create a token that's a copy of that creature. Those tokens gain haste. Exile them at the beginning of the next end step.

The engine says it looks for: `etb`

**P054a** — for `etb` the engine would bring:
**Keeper of the Quiet Hour** {3} — Artifact Creature — Chimera 3/2
> When this creature enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

**P054b** — for `etb` the engine would bring:
**Chakram Slinger** {4}{R} — Creature — Human Warrior 2/4
> Partner with Chakram Retriever (When this creature enters, target player may put Chakram Retriever into their hand from their library, then shuffle.)
> {R}, {T}: This creature deals 2 damage to target player or planeswalker.

---

### C055
**Cradle of Vitality** {3}{W} — Enchantment
> Whenever you gain life, you may pay {1}{W}. If you do, put a +1/+1 counter on target creature for each 1 life you gained.

The engine says it looks for: `lifegain`

**P055a** — for `lifegain` the engine would bring:
**Call to the Feast** {2}{W}{B} — Sorcery
> Create three 1/1 white Vampire creature tokens with lifelink.

**P055b** — for `lifegain` the engine would bring:
**Answered Prayers** {1}{W}{W} — Enchantment
> Whenever a creature you control enters, you gain 1 life. If this enchantment isn't a creature, it becomes a 3/3 Angel creature with flying in addition to its other types until end of turn.

---

### C056
**The War Doctor** {2}{R}{W} — Legendary Creature — Time Lord Doctor 3/5
> Whenever one or more other permanents phase out and whenever one or more other cards are put into exile from anywhere, put a time counter on The War Doctor.
> Whenever The War Doctor attacks, it deals damage equal to the number of time counters on it to any target. If a creature dealt damage this way would die this turn, exile it instead.

The engine says it looks for: `opp-exile`

**P056a** — for `opp-exile` the engine would bring:
**Mechanical Mobster** {3} — Artifact Creature — Human Robot Villain 2/1
> When this creature enters, exile up to one target card from a graveyard. Target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P056b** — for `opp-exile` the engine would bring:
**Treva's Charm** {G}{W}{U} — Instant
> Choose one —
> • Destroy target enchantment.
> • Exile target attacking creature.
> • Draw a card, then discard a card.

---

### C057
**Paragon of Modernity** {4} — Artifact Creature — Angel Warrior 2/2
> Flying
> {3}: This creature gets +1/+1 until end of turn. If exactly three colors of mana were spent to activate this ability, put a +1/+1 counter on it instead.

The engine says it looks for: `mana-sink`

**P057a** — for `mana-sink` the engine would bring:
**Artificer Class** {1}{U} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> The first artifact spell you cast each turn costs {1} less to cast.
> {1}{U}: Level 2
> When this Class becomes level 2, reveal cards from the top of your library until you reveal an artifact card. Put that card into your hand and the rest on the bottom of your library in a random order.
> {5}{U}: Level 3
> At the beginning of your end step, create a token that's a copy of target artifact you control.

**P057b** — for `mana-sink` the engine would bring:
**Vildin-Pack Outcast // Dronepack Kindred** {4}{R} — Creature — Werewolf Horror // Creature — Eldrazi Werewolf 4/4
> Trample
> {R}: This creature gets +1/-1 until end of turn.
> {5}{R}{R}: Transform this creature. // Trample
> {1}: This creature gets +1/+0 until end of turn.

---

### C058
**Ogre Slumlord** {3}{B}{B} — Creature — Ogre Rogue 3/3
> Whenever another nontoken creature dies, you may create a 1/1 black Rat creature token.
> Rats you control have deathtouch.

The engine says it looks for: `sacrifice`, `tribe-rat`, `sac-outlet`

**P058a** — for `sac-outlet` the engine would bring:
**Voracious Null** {2}{B} — Creature — Zombie 2/2
> {1}{B}, Sacrifice another creature: Put two +1/+1 counters on this creature. Activate only as a sorcery.

**P058b** — for `sac-outlet` the engine would bring:
**General Chang, Cold Warrior** {B} — Legendary Creature — Klingon Warrior Officer 1/2
> {1}, Sacrifice a creature: Put a +1/+1 counter on each Klingon you control.

**P058c** — for `sacrifice` the engine would bring:
**Lluwen, Exchange Student // Pest Friend** {2}{B}{G} // {B/G} — Legendary Creature — Elf Druid // Sorcery 3/4
> Lluwen enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> Exile a creature card from your graveyard: Lluwen becomes prepared. Activate only as a sorcery. // Create a 1/1 black and green Pest creature token with "Whenever this token attacks, you gain 1 life."

**P058d** — for `sacrifice` the engine would bring:
**Splatter Goblin** {1}{B} — Creature — Phyrexian Goblin 2/1
> When this creature dies, target creature an opponent controls gets -1/-1 until end of turn.

**P058e** — for `tribe-rat` the engine would bring:
**Tunnel Rats** {1}{B} — Creature — Rat 2/2
> {4}{B}: Return this card from your graveyard to the battlefield tapped.

**P058f** — for `tribe-rat` the engine would bring:
**Greasefang, Okiba Boss** {1}{W}{B} — Legendary Creature — Rat Pilot 4/3
> At the beginning of combat on your turn, return target Vehicle card from your graveyard to the battlefield. It gains haste. Return it to its owner's hand at the beginning of your next end step.

---

### C059
**Took Reaper** {1}{W} — Creature — Halfling Peasant 2/1
> When this creature dies, the Ring tempts you.

The engine says it looks for: `sac-outlet`, `ring`

**P059a** — for `sac-outlet` the engine would bring:
**Extricator of Sin // Extricator of Flesh** {2}{W} — Creature — Human Cleric // Creature — Eldrazi Horror 0/3
> When this creature enters, you may sacrifice another permanent. If you do, create a 3/2 colorless Eldrazi Horror creature token.
> Delirium — At the beginning of your upkeep, if there are four or more card types among cards in your graveyard, transform this creature. // Eldrazi you control have vigilance.
> {2}, {T}, Sacrifice a non-Eldrazi creature: Create a 3/2 colorless Eldrazi Horror creature token.

**P059b** — for `sac-outlet` the engine would bring:
**Fodder Cannon** {4} — Artifact
> {4}, {T}, Sacrifice a creature: This artifact deals 4 damage to target creature.

**P059c** — for `ring` the engine would bring:
**Frodo Baggins** {G}{W} — Legendary Creature — Halfling Scout 1/3
> Whenever Frodo Baggins or another legendary creature you control enters, the Ring tempts you.
> As long as Frodo Baggins is your Ring-bearer, it must be blocked if able.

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

**P060a** — for `colorless` the engine would bring:
**Unnatural Endurance** {B} — Instant
> Devoid (This card has no color.)
> Target creature gets +2/+0 until end of turn. Regenerate it.

**P060b** — for `colorless` the engine would bring:
**Wasteland Strangler** {2}{B} — Creature — Eldrazi Processor 3/2
> Devoid (This card has no color.)
> When this creature enters, you may put a card an opponent owns from exile into that player's graveyard. If you do, target creature gets -3/-3 until end of turn.

**P060c** — for `artifacts` the engine would bring:
**Explorer's Cache** {1}{G} — Artifact
> This artifact enters with two +1/+1 counters on it.
> Whenever a creature you control with a +1/+1 counter on it dies, put a +1/+1 counter on this artifact.
> {T}: Move a +1/+1 counter from this artifact onto target creature. Activate only as a sorcery.

**P060d** — for `artifacts` the engine would bring:
**Moriok Replica** {3} — Artifact Creature — Warrior 2/2
> {1}{B}, Sacrifice this creature: You draw two cards and you lose 2 life.

**P060e** — for `colorless-mana` the engine would bring:
**Spawn-Gang Commander** {3}{R}{R} — Creature — Eldrazi Goblin 2/2
> Devoid (This card has no color.)
> When you cast this spell, create three 0/1 colorless Eldrazi Spawn creature tokens with "Sacrifice this token: Add {C}."
> {1}{C}, Sacrifice an Eldrazi: This creature deals 2 damage to any target.

**P060f** — for `colorless-mana` the engine would bring:
**Imprisoned in the Moon** {2}{U} — Enchantment — Aura
> Enchant creature, land, or planeswalker
> Enchanted permanent is a colorless land with "{T}: Add {C}" and loses all other card types and abilities.

---

### C061
**Fuel for the Cause** {2}{U}{U} — Instant
> Counter target spell, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`

**P061a** — for `counters` the engine would bring:
**Slith Strider** {1}{U}{U} — Creature — Slith 1/1
> Whenever this creature becomes blocked, draw a card.
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

**P061b** — for `counters` the engine would bring:
**Enclave Elite** {2}{U} — Creature — Merfolk Soldier 2/2
> Multikicker {1}{U} (You may pay an additional {1}{U} any number of times as you cast this spell.)
> Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
> This creature enters with a +1/+1 counter on it for each time it was kicked.

---

### C062
**Nobody** {1}{U/R}{U/R} — Artifact Creature — Human Hero 3/2
> When this creature enters, return up to one other target artifact you control to its owner's hand. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

The engine says it looks for: `artifacts`, `etb`

**P062a** — for `etb` the engine would bring:
**Person of Interest** {3}{R} — Creature — Human Rogue 2/2
> When this creature enters, suspect it. Create a 2/2 white and blue Detective creature token. (A suspected creature has menace and can't block.)

**P062b** — for `etb` the engine would bring:
**The Cyber-Controller** {X}{U}{U}{B} — Legendary Artifact Creature — Cyberman 3/3
> When The Cyber-Controller enters, each opponent mills X cards. Put all creature cards milled this way onto the battlefield face down under your control. They're 2/2 Cyberman artifact creatures.
> Other artifact creatures you control get +1/+1.

**P062c** — for `artifacts` the engine would bring:
**Rangers' Aetherhive** {1}{G}{U} — Artifact — Vehicle 3/5
> Vigilance
> Whenever you activate an exhaust ability, create a 1/1 colorless Thopter artifact creature token with flying.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P062d** — for `artifacts` the engine would bring:
**Power Plant Worker** {5} — Artifact Creature — Assembly-Worker 4/4
> {3}: This creature gets +2/+2 until end of turn. If you control creatures named Mine Worker and Tower Worker, put two +1/+1 counters on this creature instead. Activate only once each turn.

---

### C063
**Vedalken Infiltrator** {1}{U} — Creature — Vedalken Rogue 1/3
> This creature can't be blocked.
> Metalcraft — This creature gets +1/+0 as long as you control three or more artifacts.

The engine says it looks for: `artifacts`

**P063a** — for `artifacts` the engine would bring:
**H.E.R.B.I.E. Scout Unit** {4} — Artifact Creature — Robot Scout 2/1
> Flying
> When this creature enters, draw a card, then you may put a land card from your hand onto the battlefield tapped.

**P063b** — for `artifacts` the engine would bring:
**The Eternity Elevator** {5} — Legendary Artifact — Spacecraft
> {T}: Add {C}{C}{C}.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery.)
> 20+ | {T}: Add X mana of any one color, where X is the number of charge counters on The Eternity Elevator.

---

### C064
**Vraska, the Silencer** {1}{B}{G} — Legendary Creature — Gorgon Assassin 3/3
> Deathtouch
> Whenever a nontoken creature an opponent controls dies, you may pay {1}. If you do, return that card to the battlefield tapped under your control. It's a Treasure artifact with "{T}, Sacrifice this artifact: Add one mana of any color," and it loses all other card types.

The engine says it looks for: `removal`

**P064a** — for `removal` the engine would bring:
**Snakeform** {2}{G/U} — Instant
> Until end of turn, target creature loses all abilities and becomes a green Snake with base power and toughness 1/1.
> Draw a card.

**P064b** — for `removal` the engine would bring:
**Mystic Melting** {3}{G} — Instant
> Destroy target artifact or enchantment.
> Draw a card at the beginning of the next turn's upkeep.

---

### C065
**Grim Captain's Call** {2}{B} — Sorcery
> Return a Pirate card from your graveyard to your hand, then do the same for Vampire, Dinosaur, and Merfolk.

The engine says it looks for: `tribe-pirate|vampire|dinosaur|merfolk`, `discard`, `mill`

**P065a** — for `discard` the engine would bring:
**Thrór's Map** {2} — Legendary Artifact
> When Thrór's Map enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}: Draw a card, then discard a card.

**P065b** — for `discard` the engine would bring:
**Merciless Javelineer** {2}{B}{R} — Creature — Minotaur Warrior 4/2
> {2}, Discard a card: Put a -1/-1 counter on target creature. That creature can't block this turn.

**P065c** — for `mill` the engine would bring:
**Breach the Multiverse** {5}{B}{B} — Sorcery
> Each player mills ten cards. For each player, choose a creature or planeswalker card in that player's graveyard. Put those cards onto the battlefield under your control. Then each creature you control becomes a Phyrexian in addition to its other types.

**P065d** — for `mill` the engine would bring:
**Desperate Bloodseeker** {1}{B} — Creature — Vampire 2/2
> Lifelink
> When this creature enters, target player mills two cards. (They put the top two cards of their library into their graveyard.)

**P065e** — for `tribe-pirate|vampire|dinosaur|merfolk` the engine would bring:
**Vampire Interloper** {1}{B} — Creature — Vampire Scout 2/1
> Flying
> This creature can't block.

**P065f** — for `tribe-pirate|vampire|dinosaur|merfolk` the engine would bring:
**Acolyte of Aclazotz** {2}{B} — Creature — Vampire Cleric 1/4
> {T}, Sacrifice another creature or artifact: Each opponent loses 1 life and you gain 1 life.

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

**P067a** — for `activated-ability` the engine would bring:
**Facet Reader** {1}{U} — Creature — Human Wizard 1/2
> {1}, {T}: Draw a card, then discard a card.

**P067b** — for `activated-ability` the engine would bring:
**Ghost-Lit Drifter** {2}{U} — Creature — Spirit 2/2
> Flying
> {2}{U}: Another target creature gains flying until end of turn.
> Channel — {X}{U}, Discard this card: X target creatures gain flying until end of turn.

**P067c** — for `artifacts` the engine would bring:
**Runaway Carriage** {4} — Artifact Creature — Construct 5/6
> Trample
> When this creature attacks or blocks, sacrifice it at end of combat.

**P067d** — for `artifacts` the engine would bring:
**Assembly-Worker** {3} — Artifact Creature — Assembly-Worker 2/2
> {T}: Target Assembly-Worker creature gets +1/+1 until end of turn.

---

### C068
**Istvan, Butcher of Eln** {1}{B}{B}{B} — Legendary Creature — Human 1/3
> Istvan attacks each combat if able.
> Prevent all damage that would be dealt to Istvan by creatures.
> Whenever a creature an opponent controls dies, put two +1/+1 counters on Istvan.

The engine says it looks for: `sacrifice`, `removal`

**P068a** — for `removal` the engine would bring:
**Nim Replica** {3} — Artifact Creature — Zombie 3/1
> {2}{B}, Sacrifice this creature: Target creature gets -1/-1 until end of turn.

**P068b** — for `removal` the engine would bring:
**Innocent Blood** {B} — Sorcery
> Each player sacrifices a creature of their choice.

**P068c** — for `sacrifice` the engine would bring:
**Mourner's Surprise** {1}{B} — Sorcery
> Return up to one target creature card from your graveyard to your hand. Create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."

**P068d** — for `sacrifice` the engine would bring:
**The Master of Lake-town** {1}{B}{B} — Legendary Creature — Human Advisor 3/2
> Deathtouch
> Whenever a player loses life, that player mills that many cards. (Damage causes loss of life.)
> When The Master of Lake-town dies, draw a card for each graveyard with seven or more cards in it.

---

### C069
**Loading Zone** {3}{G} — Enchantment
> If one or more counters would be put on a creature, Spacecraft, or Planet you control, twice that many of each of those kinds of counters are put on it instead.
> Warp {G} (You may cast this card from your hand for its warp cost. Exile this enchantment at the beginning of the next end step, then you may cast it from exile on a later turn.)

The engine says it looks for: `counters`

**P069a** — for `counters` the engine would bring:
**Tuskguard Captain** {2}{G} — Creature — Human Warrior 2/3
> Outlast {G} ({G}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
> Each creature you control with a +1/+1 counter on it has trample.

**P069b** — for `counters` the engine would bring:
**Fertilid's Favor** {3}{G} — Instant
> Target player searches their library for a basic land card, puts it onto the battlefield tapped, then shuffles. Put two +1/+1 counters on up to one target artifact or creature.

---

### C070
**Up the Beanstalk** {1}{G} — Enchantment
> When this enchantment enters and whenever you cast a spell with mana value 5 or greater, draw a card.

The engine says it looks for: `has:card+mv>=5`

**P070a** — for `has:card+mv>=5` the engine would bring:
**Gingerbread Hunter // Puny Snack** {4}{G} // {2}{B} — Creature — Giant // Instant — Adventure 5/5
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.") // Target creature gets -2/-2 until end of turn. (Then exile this card. You may cast the creature later from exile.)

**P070b** — for `has:card+mv>=5` the engine would bring:
**Storm, Shaker of Skies** {4}{G}{G} — Legendary Creature — Mutant Hero 4/3
> Flying
> When Storm enters, destroy up to one target artifact, enchantment, or creature with flying.
