# Pairing audit cycle-006, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-006/A3.txt.

## What the tags mean
- `tokens`: Tokens.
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
- `scry`: Scry/surveil sources (computed). Need: payoffs that trigger on scry or surveil.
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
- `sacrifice`: Fodder to sacrifice or creatures dying.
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
- `tribe-x`: creatures of that type (changelings and makers of such tokens count). `has:...`: any card matching every condition. `card:Name`: that card.

## Cards

### C001
**Sam's Desperate Rescue** {B} — Sorcery
> Return target creature card from your graveyard to your hand. The Ring tempts you.

The engine says it looks for: `graveyard`, `mill`, `discard`, `ring`

**P001a** — for `ring` the engine would bring:
**Gollum's Bite** {B} — Instant
> Target creature gets -2/-2 until end of turn.
> {3}{B}, Exile this card from your graveyard: The Ring tempts you. Activate only as a sorcery.

**P001b** — for `ring` the engine would bring:
**Nazgûl** {2}{B} — Creature — Wraith Knight 1/2
> Deathtouch
> When this creature enters, the Ring tempts you.
> Whenever the Ring tempts you, put a +1/+1 counter on each Wraith you control.
> A deck can have up to nine cards named Nazgûl.

**P001c** — for `mill` the engine would bring:
**Dawnhand Eulogist** {3}{B} — Creature — Elf Warlock 3/3
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill three cards. Then if there is an Elf card in your graveyard, each opponent loses 2 life and you gain 2 life. (To mill three cards, put the top three cards of your library into your graveyard.)

**P001d** — for `mill` the engine would bring:
**Koma's Faithful** {2}{B} — Creature — Elf Cleric 3/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> When this creature dies, each player mills three cards. (They each put the top three cards of their library into their graveyard.)

**P001e** — for `graveyard` the engine would bring:
**Notion Rain** {1}{U}{B} — Sorcery
> Surveil 2, then draw two cards. Notion Rain deals 2 damage to you. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P001f** — for `graveyard` the engine would bring:
**Ego Drain** {B} — Sorcery
> Target opponent reveals their hand. You choose a nonland card from it. That player discards that card. If you don't control a Faerie, exile a card from your hand.

---

### C002
**Unscrupulous Contractor** {2}{B} — Creature — Human Assassin 3/2
> When this creature enters, you may sacrifice a creature. When you do, target player draws two cards and loses 2 life.
> Plot {2}{B} (You may pay {2}{B} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `sacrifice`, `death-trigger`

**P002a** — for `death-trigger` the engine would bring:
**Infestation Sage** {B} — Creature — Elf Warlock 1/1
> When this creature dies, create a 1/1 black and green Insect creature token with flying.

**P002b** — for `death-trigger` the engine would bring:
**Undercity Dire Rat** {1}{B} — Creature — Rat 2/2
> Rat Tail — When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P002c** — for `sacrifice` the engine would bring:
**Injector Crocodile** {4}{B}{B} — Creature — Phyrexian Crocodile 5/5
> When this creature dies, incubate 3. (Create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
> Swampcycling {2} ({2}, Discard this card: Search your library for a Swamp card, reveal it, put it into your hand, then shuffle.)

**P002d** — for `sacrifice` the engine would bring:
**Pyretic Prankster // Glistening Goremonger** {1}{R} — Creature — Devil // Creature — Phyrexian Devil 2/1
> {3}{B/P}: Transform this creature. Activate only as a sorcery. ({B/P} can be paid with either {B} or 2 life.) // When this creature dies, each opponent sacrifices an artifact or creature of their choice.

---

### C003
**Legolas, Counter of Kills** {2}{G}{U} — Legendary Creature — Elf Archer 2/3
> Reach
> Whenever you scry, if Legolas is tapped, you may untap it. Do this only once each turn.
> Whenever a creature an opponent controls dies, put a +1/+1 counter on Legolas.

The engine says it looks for: `scry`, `interaction`

**P003a** — for `scry` the engine would bring:
**Glamorous Outlaw** {3}{U}{B}{R} — Creature — Vampire Rogue 4/5
> When this creature enters, it deals 2 damage to each opponent and you scry 2.
> {2}, Exile this card from your hand: Target land gains "{T}: Add {U}, {B}, or {R}" until this card is cast from exile. You may cast this card for as long as it remains exiled.

**P003b** — for `scry` the engine would bring:
**Notion Rain** {1}{U}{B} — Sorcery
> Surveil 2, then draw two cards. Notion Rain deals 2 damage to you. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P003c** — for `interaction` the engine would bring:
**Fade from History** {2}{G}{G} — Sorcery
> Each player who controls an artifact or enchantment creates a 2/2 green Bear creature token. Then destroy all artifacts and enchantments.

**P003d** — for `interaction` the engine would bring:
**Bottomless Pool // Locker Room** {U} // {4}{U} — Enchantment — Room // Enchantment — Room
> When you unlock this door, return up to one target creature to its owner's hand.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Whenever one or more creatures you control deal combat damage to a player, draw a card.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

---

### C004
**Thirst for Meaning** {2}{U} — Instant
> Draw three cards. Then discard two cards unless you discard an enchantment card.

The engine says it looks for: `enchantments`, `graveyard-ability`

**P004a** — for `enchantments` the engine would bring:
**Cradle of Safety** {1}{U} — Enchantment — Aura
> Flash
> Enchant creature you control
> When this Aura enters, enchanted creature gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)
> Enchanted creature gets +1/+1.

**P004b** — for `enchantments` the engine would bring:
**Witness Protection** {U} — Enchantment — Aura
> Enchant creature
> Enchanted creature loses all abilities and is a green and white Citizen creature with base power and toughness 1/1 named Legitimate Businessperson. (It loses all other colors, card types, creature types, and names.)

**P004c** — for `graveyard-ability` the engine would bring:
**Stitchwing Skaab** {3}{U} — Creature — Zombie Horror 3/1
> Flying
> {1}{U}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

**P004d** — for `graveyard-ability` the engine would bring:
**The Squadron Sinister** {5}{U}{R} — Legendary Creature — Human Villain 5/5
> Flying, haste
> Other Villains you control get +2/+2 and have flying and haste.
> Mayhem {3}{U}{R} (You may cast this card from your graveyard for {3}{U}{R} if you discarded it this turn. Timing rules still apply.)

---

### C005
**Earsplitting Rats** {3}{B} — Creature — Rat 2/1
> When this creature enters, each player discards a card.
> Discard a card: Regenerate this creature.

The engine says it looks for: `graveyard-ability`

**P005a** — for `graveyard-ability` the engine would bring:
**Necroplasm** {1}{B}{B} — Creature — Ooze 1/1
> At the beginning of your upkeep, put a +1/+1 counter on this creature.
> At the beginning of your end step, destroy each creature with mana value equal to the number of +1/+1 counters on this creature.
> Dredge 2 (If you would draw a card, you may mill two cards instead. If you do, return this card from your graveyard to your hand.)

**P005b** — for `graveyard-ability` the engine would bring:
**Silversmote Ghoul** {2}{B} — Creature — Zombie Vampire 3/1
> At the beginning of your end step, if you gained 3 or more life this turn, return this card from your graveyard to the battlefield tapped.
> {1}{B}, Sacrifice this creature: Draw a card.

---

### C006
**Molten Duplication** {1}{R} — Sorcery
> Create a token that's a copy of target artifact or creature you control, except it's an artifact in addition to its other types. It gains haste until end of turn. Sacrifice it at the beginning of the next end step.

The engine says it looks for: `etb`, `death-trigger`

**P006a** — for `etb` the engine would bring:
**Beetleback Chief** {2}{R}{R} — Creature — Goblin Warrior 2/2
> When this creature enters, create two 1/1 red Goblin creature tokens.

**P006b** — for `etb` the engine would bring:
**Manic Vandal** {2}{R} — Creature — Human Warrior 2/2
> When this creature enters, destroy target artifact.

**P006c** — for `death-trigger` the engine would bring:
**Junk Diver** {3} — Artifact Creature — Bird 1/1
> Flying
> When this creature dies, return another target artifact card from your graveyard to your hand.

**P006d** — for `death-trigger` the engine would bring:
**Goblin Masons** {1}{R} — Creature — Goblin 2/1
> When this creature dies, destroy target Wall.

---

### C007
**Reckless Racer** {2}{R} — Creature — Human Pilot 2/3
> First strike
> Whenever this creature becomes tapped, you may discard a card. If you do, draw a card.

The engine says it looks for: `graveyard-ability`, `vehicles`

**P007a** — for `vehicles` the engine would bring:
**Ovalchase Dragster** {4} — Artifact — Vehicle 6/1
> Trample, haste
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P007b** — for `vehicles` the engine would bring:
**Filigree Racer** {3}{R} — Artifact — Vehicle 5/5
> When this Vehicle enters, you get {E}{E}{E}{E} (four energy counters).
> Whenever this Vehicle attacks, you may pay {E}{E}. When you do, target instant or sorcery card in your graveyard gains jump-start until end of turn. (You may cast that card from your graveyard by discarding a card in addition to paying its other costs. Then exile it.)
> Crew 1

**P007c** — for `graveyard-ability` the engine would bring:
**Wreck and Rebuild** {1}{R}{G} — Sorcery
> Choose one —
> • Destroy target artifact or enchantment.
> • Mill five cards, then you may put a land card from your graveyard onto the battlefield tapped.
> Flashback {3}{R}{G}

**P007d** — for `graveyard-ability` the engine would bring:
**Gastal Thrillroller** {2}{R} — Artifact — Vehicle 4/2
> Trample, haste
> When this Vehicle enters, it becomes an artifact creature until end of turn.
> Crew 2
> {2}{R}, Discard a card: Return this card from your graveyard to the battlefield with a finality counter on it. Activate only as a sorcery.

---

### C008
**Arctic Merfolk** {1}{U} — Creature — Merfolk 1/1
> Kicker—Return a creature you control to its owner's hand. (You may return a creature you control to its owner's hand in addition to any other costs as you cast this spell.)
> If this creature was kicked, it enters with a +1/+1 counter on it.

The engine says it looks for: `etb`

**P008a** — for `etb` the engine would bring:
**Rangers of Ithilien** {2}{U}{U} — Creature — Human Ranger 3/3
> Vigilance
> When this creature enters, gain control of up to one target creature with lesser power for as long as you control this creature. Then the Ring tempts you.

**P008b** — for `etb` the engine would bring:
**Organ Hoarder** {3}{U} — Creature — Zombie 3/2
> When this creature enters, look at the top three cards of your library, then put one of them into your hand and the rest into your graveyard.

---

### C009
**Stormscale Scion** {4}{R}{R} — Creature — Dragon 4/4
> Flying
> Other Dragons you control get +1/+1.
> Storm (When you cast this spell, copy it for each spell cast before it this turn. Copies become tokens.)

The engine says it looks for: `tribe-dragon`, `second-spell`

**P009a** — for `second-spell` the engine would bring:
**Nahiri's Sacrifice** {1}{R} — Sorcery
> As an additional cost to cast this spell, sacrifice an artifact or creature with mana value X.
> Nahiri's Sacrifice deals X damage divided as you choose among any number of target creatures.

**P009b** — for `second-spell` the engine would bring:
**Rile** {R} — Sorcery
> Rile deals 1 damage to target creature you control. That creature gains trample until end of turn.
> Draw a card.

**P009c** — for `tribe-dragon` the engine would bring:
**Stormshriek Feral // Flush Out** {4}{R} // {1}{R} — Creature — Dragon // Sorcery — Omen 3/3
> Flying, haste
> {1}{R}: This creature gets +1/+0 until end of turn. // Discard a card. If you do, draw two cards. (Then shuffle this card into its owner's library.)

**P009d** — for `tribe-dragon` the engine would bring:
**Dream Pillager** {5}{R}{R} — Creature — Dragon 4/4
> Flying
> Whenever this creature deals combat damage to a player, exile that many cards from the top of your library. Until end of turn, you may cast spells from among those exiled cards.

---

### C010
**Emil, Vastlands Roamer** {2}{G} — Legendary Creature — Elf Druid 3/3
> Creatures you control with +1/+1 counters on them have trample.
> {4}{G}, {T}: Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it, where X is the number of differently named lands you control.

The engine says it looks for: `counters`

**P010a** — for `counters` the engine would bring:
**Formless Nurturing** {3}{G} — Sorcery
> Manifest the top card of your library, then put a +1/+1 counter on it. (To manifest a card, put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

**P010b** — for `counters` the engine would bring:
**Renata, Called to the Hunt** {2}{G}{G} — Legendary Enchantment Creature — Demigod */3
> Renata's power is equal to your devotion to green. (Each {G} in the mana costs of permanents you control counts toward your devotion to green.)
> Each other creature you control enters with an additional +1/+1 counter on it.

---

### C011
**Tunnel Tipster** {1}{G} — Creature — Mole Scout 1/1
> At the beginning of your end step, if a face-down creature entered the battlefield under your control this turn, put a +1/+1 counter on this creature.
> {T}: Add {G}.

The engine says it looks for: `morph`

**P011a** — for `morph` the engine would bring:
**Riftburst Hellion** {5}{R}{G} — Creature — Hellion 6/7
> Reach
> Disguise {4}{R/G}{R/G} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

**P011b** — for `morph` the engine would bring:
**Hystrodon** {4}{G} — Creature — Beast 3/4
> Trample
> Whenever this creature deals combat damage to a player, you may draw a card.
> Morph {1}{G}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

---

### C012
**Astral Drift** {2}{W} — Enchantment
> Whenever you cycle this card or cycle another card while this enchantment is on the battlefield, you may exile target creature. If you do, return that card to the battlefield under its owner's control at the beginning of the next end step.
> Cycling {2}{W} ({2}{W}, Discard this card: Draw a card.)

The engine says it looks for: `discard`, `cycling`, `etb`

**P012a** — for `cycling` the engine would bring:
**Sunfire Balm** {2}{W} — Instant
> Prevent the next 4 damage that would be dealt to any target this turn.
> Cycling {1}{W} ({1}{W}, Discard this card: Draw a card.)
> When you cycle this card, you may prevent the next 1 damage that would be dealt to any target this turn.

**P012b** — for `cycling` the engine would bring:
**Shepherding Spirits** {4}{W}{W} — Creature — Spirit 4/5
> Flying
> Plainscycling {2} ({2}, Discard this card: Search your library for a Plains card, reveal it, put it into your hand, then shuffle.)

**P012c** — for `etb` the engine would bring:
**Court Hussar** {2}{U} — Creature — Vedalken Knight 1/3
> Vigilance
> When this creature enters, look at the top three cards of your library, then put one of them into your hand and the rest on the bottom of your library in any order.
> When this creature enters, sacrifice it unless {W} was spent to cast it.

**P012d** — for `etb` the engine would bring:
**Katara, Heroic Healer** {4}{W} — Legendary Creature — Human Warrior Ally 2/3
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> When Katara enters, put a +1/+1 counter on each other creature you control.

**P012e** — for `discard` the engine would bring:
**Soaring Sandwing** {4}{W}{W} — Creature — Dinosaur 3/5
> Flying
> When this creature enters, you gain 3 life.
> Plainscycling {2} ({2}, Discard this card: Search your library for a Plains card, reveal it, put it into your hand, then shuffle.)

**P012f** — for `discard` the engine would bring:
**Wipe Clean** {1}{W} — Instant
> Exile target enchantment.
> Cycling {3} ({3}, Discard this card: Draw a card.)

---

### C013
**Wolfkin Outcast // Wedding Crasher** {5}{G} — Creature — Human Werewolf // Creature — Werewolf 5/4
> This spell costs {2} less to cast if you control a Wolf or Werewolf.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever this creature or another Wolf or Werewolf you control dies, draw a card.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

The engine says it looks for: `tribe-werewolf|wolf`, `tribe-wolf|werewolf`

**P013a** — for `tribe-werewolf|wolf` the engine would bring:
**Pestilent Wolf** {1}{G} — Creature — Wolf 2/2
> {2}{G}: This creature gains deathtouch until end of turn.

**P013b** — for `tribe-werewolf|wolf` the engine would bring:
**Somberwald Alpha** {3}{G} — Creature — Wolf 3/2
> Whenever a creature you control becomes blocked, it gets +1/+1 until end of turn.
> {1}{G}: Target creature you control gains trample until end of turn. (It can deal excess combat damage to the player or planeswalker it's attacking.)

**P013c** — for `tribe-wolf|werewolf` the engine would bring:
**Webweaver Changeling** {3}{G}{G} — Creature — Shapeshifter 3/5
> Changeling (This card is every creature type.)
> Reach
> When this creature enters, if there are three or more creature cards in your graveyard, you gain 5 life.

**P013d** — for `tribe-wolf|werewolf` the engine would bring:
**Arachnoform** {1}{G} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2, has reach, and is every creature type.

---

### C014
**Renewed Solidarity** {2}{W} — Enchantment
> As this enchantment enters, choose a creature type.
> Creatures you control of the chosen type get +1/+0.
> At the beginning of your end step, for each token you control of the chosen type that entered this turn, create a token that's a copy of it.

The engine says it looks for: `tokens`, `tribe-any`

**P014a** — for `tokens` the engine would bring:
**City Pigeon** {W} — Creature — Bird 1/1
> Flying
> When this creature leaves the battlefield, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P014b** — for `tokens` the engine would bring:
**Citizen's Crowbar** {1}{W} — Artifact — Equipment
> When this Equipment enters, create a 1/1 green and white Citizen creature token, then attach this Equipment to it.
> Equipped creature gets +1/+1 and has "{W}, {T}, Sacrifice Citizen's Crowbar: Destroy target artifact or enchantment."
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P014c** — for `tribe-any` the engine would bring:
**Dega Disciple** {W} — Creature — Human Wizard 1/1
> {B}, {T}: Target creature gets -2/-0 until end of turn.
> {R}, {T}: Target creature gets +2/+0 until end of turn.

**P014d** — for `tribe-any` the engine would bring:
**Duskworker** {4} — Artifact Creature — Construct 2/2
> Whenever this creature becomes blocked, regenerate it.
> {3}: This creature gets +1/+0 until end of turn.

---

### C015
**Dragon Man, Reformed Robot** {2}{W}{U} — Legendary Artifact Creature — Dragon Robot */5
> Flying
> Dragon Man's power is equal to the greatest mana value among noncreature permanents you control and noncreature cards in your graveyard.
> You may cast this card from your graveyard by discarding a card in addition to paying its other costs.

The engine says it looks for: `artifacts`, `enchantments`, `discard`, `mill`

**P015a** — for `mill` the engine would bring:
**Homer, the Hermit** {B}{G}{U} — Legendary Creature — Crab Druid 0/9
> Landfall — Whenever a land you control enters, any number of target players each mill X cards, where X is twice the number of Crabs, Lobsters, Nautiluses, Starfish, and/or Trilobites you control.

**P015b** — for `mill` the engine would bring:
**Selhoff Occultist** {2}{U} — Creature — Human Rogue 2/3
> Whenever this creature or another creature dies, target player mills a card.

**P015c** — for `discard` the engine would bring:
**Rielle, the Everwise** {1}{U}{R} — Legendary Creature — Human Wizard 0/3
> Rielle gets +1/+0 for each instant and sorcery card in your graveyard.
> Whenever you discard one or more cards for the first time each turn, draw that many cards.

**P015d** — for `discard` the engine would bring:
**Tidal Terror** {4}{U}{U} — Creature — Octopus 5/6
> Whenever this creature attacks, you may tap two other untapped creatures you control. If you do, this creature can't be blocked this turn.
> Islandcycling {2} ({2}, Discard this card: Search your library for an Island card, reveal it, put it into your hand, then shuffle.)

**P015e** — for `enchantments` the engine would bring:
**Encrust** {1}{U}{U} — Enchantment — Aura
> Enchant artifact or creature
> Enchanted permanent doesn't untap during its controller's untap step and its activated abilities can't be activated.

**P015f** — for `enchantments` the engine would bring:
**Malfunction** {3}{U} — Enchantment — Aura
> Enchant artifact or creature
> When this Aura enters, tap enchanted permanent.
> Enchanted permanent doesn't untap during its controller's untap step.

---

### C016
**Embolden** {2}{W} — Instant
> Prevent the next 4 damage that would be dealt this turn to any number of targets, divided as you choose.
> Flashback {1}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`

**P016a** — for `discard` the engine would bring:
**Fend Off** {1}{W} — Instant
> Prevent all combat damage that would be dealt by target creature this turn.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P016b** — for `discard` the engine would bring:
**Pale Recluse** {4}{G}{W} — Creature — Spider 4/5
> Reach (This creature can block creatures with flying.)
> Forestcycling {2}, plainscycling {2} ({2}, Discard this card: Search your library for a Forest or Plains card, reveal it, put it into your hand, then shuffle.)

**P016c** — for `mill` the engine would bring:
**Excavated Wall** {1} — Artifact Creature — Wall 0/4
> Defender
> {1}, {T}: Mill a card. (Put the top card of your library into your graveyard.)

**P016d** — for `mill` the engine would bring:
**Eivor, Wolf-Kissed** {3}{R}{G}{W} — Legendary Creature — Human Assassin Warrior 7/6
> Trample, haste
> Whenever Eivor deals combat damage to a player, you mill that many cards. You may put a Saga card and/or a land card from among them onto the battlefield.

---

### C017
**Season of Gathering** {4}{G}{G} — Sorcery
> Choose up to five {P} worth of modes. You may choose the same mode more than once.
> {P} — Put a +1/+1 counter on a creature you control. It gains vigilance and trample until end of turn.
> {P}{P} — Choose artifact or enchantment. Destroy all permanents of the chosen type.
> {P}{P}{P} — Draw cards equal to the greatest power among creatures you control.

The engine says it looks for: `counters`

**P017a** — for `counters` the engine would bring:
**Dusyut Earthcarver** {5}{G} — Creature — Elephant Druid 4/4
> Reach
> When this creature enters, it endures 3. (Put three +1/+1 counters on it or create a 3/3 white Spirit creature token.)

**P017b** — for `counters` the engine would bring:
**Experiment One** {G} — Creature — Human Ooze 1/1
> Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
> Remove two +1/+1 counters from this creature: Regenerate it. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

---

### C018
**Bandit's Haul** {3} — Artifact
> Whenever you commit a crime, put a loot counter on this artifact. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)
> {T}: Add one mana of any color.
> {2}, {T}, Remove two loot counters from this artifact: Draw a card.

The engine says it looks for: `interaction`, `crime`

**P018a** — for `interaction` the engine would bring:
**Whisk Away** {2}{U} — Instant
> Put target attacking or blocking creature on top of its owner's library.

**P018b** — for `interaction` the engine would bring:
**Blisterstick Shaman** {2}{R} — Creature — Goblin Shaman 2/1
> When this creature enters, it deals 1 damage to any target.

**P018c** — for `crime` the engine would bring:
**Slickshot Vault-Buster** {2}{U} — Creature — Human Rogue 1/4
> Vigilance
> This creature gets +2/+0 as long as you've committed a crime this turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

**P018d** — for `crime` the engine would bring:
**Raven of Fell Omens** {1}{B} — Creature — Bird 1/2
> Flying
> Whenever you commit a crime, each opponent loses 1 life and you gain 1 life. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

---

### C019
**Ajani, Adversary of Tyrants** {2}{W}{W} — Legendary Planeswalker — Ajani
> +1: Put a +1/+1 counter on each of up to two target creatures.
> −2: Return target creature card with mana value 2 or less from your graveyard to the battlefield.
> −7: You get an emblem with "At the beginning of your end step, create three 1/1 white Cat creature tokens with lifelink."

The engine says it looks for: `graveyard`, `has:creature+mv<=2`, `mill`

**P019a** — for `graveyard` the engine would bring:
**Sonic Shrieker** {2}{R}{W}{B} — Creature — Dragon 4/4
> Flying
> When this creature enters, it deals 2 damage to any target and you gain 2 life. If a player is dealt damage this way, they discard a card.

**P019b** — for `graveyard` the engine would bring:
**Dodecapod** {4} — Artifact Creature — Golem 3/3
> If a spell or ability an opponent controls causes you to discard this card, put it onto the battlefield with two +1/+1 counters on it instead of putting it into your graveyard.

**P019c** — for `mill` the engine would bring:
**Devoted Grafkeeper // Departed Soulkeeper** {W}{U} — Creature — Human Peasant // Creature — Spirit 2/1
> When this creature enters, mill two cards.
> Whenever you cast a spell from your graveyard, tap target creature you don't control.
> Disturb {1}{W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> This creature can block only creatures with flying.
> If Departed Soulkeeper would be put into a graveyard from anywhere, exile it instead.

**P019d** — for `mill` the engine would bring:
**The Warring Triad** {3} — Legendary Artifact Creature — God 5/5
> Flying, trample, haste
> As long as there are fewer than eight cards in your graveyard, The Warring Triad isn't a creature.
> {T}, Mill a card: Target player adds one mana of any color. (Activate only as an instant.)

**P019e** — for `has:creature+mv<=2` the engine would bring:
**Deepchannel Duelist** {W}{U} — Creature — Merfolk Soldier 2/2
> At the beginning of your end step, untap target Merfolk you control.
> Other Merfolk you control get +1/+1.

**P019f** — for `has:creature+mv<=2` the engine would bring:
**Sinew Dancer** {W} — Creature — Phyrexian Soldier 1/1
> {3}{W}, {T}: Tap target creature.
> Corrupted — {W}, {T}: Tap target creature. Activate only if an opponent has three or more poison counters.

---

### C020
**Excoriate** {3}{W} — Sorcery
> Exile target tapped creature.

The engine says it looks for: `tapper`

**P020a** — for `tapper` the engine would bring:
**Web-Shooters** {1}{W} — Artifact — Equipment
> Equipped creature gets +1/+1 and has reach and "Whenever this creature attacks, tap target creature an opponent controls."
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P020b** — for `tapper` the engine would bring:
**Leonin Snarecaster** {1}{W} — Creature — Cat Soldier 2/1
> When this creature enters, you may tap target creature.

---

### C121
**Brood Keeper** {3}{R} — Creature — Human Shaman 2/3
> Whenever an Aura becomes attached to this creature, create a 2/2 red Dragon creature token with flying. It has "{R}: This creature gets +1/+0 until end of turn."

The engine says it looks for: `enchantments`, `heroic`

**P121a** — for `enchantments` the engine would bring:
**Iroas's Blessing** {3}{R} — Enchantment — Aura
> Enchant creature you control
> When this Aura enters, it deals 4 damage to target creature or planeswalker an opponent controls.
> Enchanted creature gets +1/+1.

**P121b** — for `enchantments` the engine would bring:
**Onslaught** {R} — Enchantment
> Whenever you cast a creature spell, tap target creature.

**P121c** — for `heroic` the engine would bring:
**Galvanic Arc** {2}{R} — Enchantment — Aura
> Enchant creature
> When this Aura enters, it deals 3 damage to any target.
> Enchanted creature has first strike.

**P121d** — for `heroic` the engine would bring:
**Sazacap's Brew** {1}{R} — Instant
> Gift a tapped Fish (You may promise an opponent a gift as you cast this spell. If you do, they create a tapped 1/1 blue Fish creature token before its other effects.)
> As an additional cost to cast this spell, discard a card.
> Target player draws two cards. If the gift was promised, target creature you control gets +2/+0 until end of turn.

---

### C122
**Abyssal Gorestalker** {4}{B}{B} — Creature — Horror 6/6
> When this creature enters, each player sacrifices two creatures of their choice.

The engine says it looks for: `tokens`, `death-trigger`

**P122a** — for `death-trigger` the engine would bring:
**Magic Pot** {3} — Artifact Creature — Goblin Construct 1/4
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> {2}, {T}: Exile target card from a graveyard.

**P122b** — for `death-trigger` the engine would bring:
**Deathknell Berserker** {1}{B} — Creature — Elf Berserker 2/2
> When this creature dies, if its power was 3 or greater, create a 2/2 black Zombie Berserker creature token.

**P122c** — for `tokens` the engine would bring:
**Accomplished Automaton** {7} — Artifact Creature — Construct 5/7
> Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)

**P122d** — for `tokens` the engine would bring:
**Skullport Merchant** {2}{B} — Creature — Dwarf Citizen 1/4
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> {1}{B}, Sacrifice another creature or a Treasure: Draw a card.

---

### C123
**Laughing Jasper Flint** {1}{B}{R} — Legendary Creature — Lizard Rogue 4/3
> Creatures you control but don't own are Mercenaries in addition to their other types.
> At the beginning of your upkeep, exile the top X cards of target opponent's library, where X is the number of outlaws you control. Until end of turn, you may cast spells from among those cards, and mana of any type can be spent to cast those spells.

The engine says it looks for: `tribe-rogue|warlock|pirate|assassin|mercenary`, `tribe-assassin|mercenary|pirate|rogue|warlock`, `steal`

**P123a** — for `steal` the engine would bring:
**Tezzeret, Master of Metal** {4}{U}{B} — Legendary Planeswalker — Tezzeret
> +1: Reveal cards from the top of your library until you reveal an artifact card. Put that card into your hand and the rest on the bottom of your library in a random order.
> −3: Target opponent loses life equal to the number of artifacts you control.
> −8: Gain control of all artifacts and creatures target opponent controls.

**P123b** — for `steal` the engine would bring:
**Traitorous Instinct** {3}{R} — Sorcery
> Gain control of target creature until end of turn. Untap that creature. Until end of turn, it gets +2/+0 and gains haste.

**P123c** — for `tribe-assassin|mercenary|pirate|rogue|warlock` the engine would bring:
**Hackrobat** {1}{B}{R} — Creature — Human Rogue 2/3
> Spectacle {B}{R} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.)
> {B}: This creature gains deathtouch until end of turn.
> {R}: This creature gets +2/-2 until end of turn.

**P123d** — for `tribe-assassin|mercenary|pirate|rogue|warlock` the engine would bring:
**Deadeye Plunderers** {3}{U}{B} — Creature — Human Pirate 3/3
> This creature gets +1/+1 for each artifact you control.
> {2}{U}{B}: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P123e** — for `tribe-rogue|warlock|pirate|assassin|mercenary` the engine would bring:
**Gilt-Blade Prowler** {2}{B} — Creature — Human Rogue 2/3
> {1}, {T}, Pay 1 life: Draw a card. Activate only if you've discarded a card this turn.

**P123f** — for `tribe-rogue|warlock|pirate|assassin|mercenary` the engine would bring:
**Midnight Entourage** {2}{B}{B} — Creature — Aetherborn Rogue 3/3
> Other Aetherborn you control get +1/+1.
> Whenever this creature or another Aetherborn you control dies, you draw a card and you lose 1 life.

---

### C124
**Hallar, the Firefletcher** {1}{R}{G} — Legendary Creature — Elf Archer 3/3
> Trample
> Whenever you cast a spell, if that spell was kicked, put a +1/+1 counter on Hallar, then Hallar deals damage equal to the number of +1/+1 counters on it to each opponent.

The engine says it looks for: `kicker`

**P124a** — for `kicker` the engine would bring:
**Scorch Rider** {3}{R} — Creature — Human Warrior 4/3
> Kicker {1}{R} (You may pay an additional {1}{R} as you cast this spell.)
> When this creature enters, if it was kicked, it gains haste until end of turn.

**P124b** — for `kicker` the engine would bring:
**Saproling Migration** {1}{G} — Sorcery
> Kicker {4} (You may pay an additional {4} as you cast this spell.)
> Create two 1/1 green Saproling creature tokens. If this spell was kicked, create four of those tokens instead.

---

### C125
**Tuktuk the Explorer** {2}{R} — Legendary Creature — Goblin 1/1
> Haste
> When Tuktuk the Explorer dies, create Tuktuk the Returned, a legendary 5/5 colorless Goblin Golem artifact creature token.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P125a** — for `sac-outlet` the engine would bring:
**Slaughter-Priest of Mogis** {B}{R} — Creature — Minotaur Shaman 2/2
> Whenever you sacrifice a permanent, this creature gets +2/+0 until end of turn.
> {2}, Sacrifice another creature or an enchantment: This creature gains first strike until end of turn.

**P125b** — for `sac-outlet` the engine would bring:
**Fatal Grudge** {B}{R} — Sorcery
> As an additional cost to cast this spell, sacrifice a nonland permanent.
> Each opponent chooses a permanent they control that shares a card type with the sacrificed permanent and sacrifices it.
> Draw a card.

**P125c** — for `sacrifice` the engine would bring:
**Flamekin Gildweaver** {3}{R} — Creature — Elemental Sorcerer 4/3
> Trample
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P125d** — for `sacrifice` the engine would bring:
**Matter Reshaper** {2}{C} — Creature — Eldrazi 3/2
> ({C} represents colorless mana.)
> When this creature dies, reveal the top card of your library. You may put that card onto the battlefield if it's a permanent card with mana value 3 or less. Otherwise, put that card into your hand.

---

### C126
**Greasefang, Okiba Boss** {1}{W}{B} — Legendary Creature — Rat Pilot 4/3
> At the beginning of combat on your turn, return target Vehicle card from your graveyard to the battlefield. It gains haste. Return it to its owner's hand at the beginning of your next end step.

The engine says it looks for: `graveyard`, `vehicles`, `discard`, `mill`

**P126a** — for `vehicles` the engine would bring:
**Demonic Junker** {6}{B} — Artifact — Vehicle 4/3
> Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
> When this Vehicle enters, for each player, destroy up to one target creature that player controls. If a creature you controlled was destroyed this way, put two +1/+1 counters on this Vehicle.
> Crew 2

**P126b** — for `vehicles` the engine would bring:
**Flywheel Racer** {2} — Artifact — Vehicle 3/2
> Vigilance
> {T}: Add one mana of any color. Activate only if this permanent is a creature.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P126c** — for `mill` the engine would bring:
**Airlift Chaplain** {2}{W} — Creature — Human Cleric 1/1
> Flying
> When this creature enters, mill three cards. You may put a Plains card or a creature card with mana value 3 or less from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

**P126d** — for `mill` the engine would bring:
**Dig Up the Body** {2}{B} — Instant
> Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell.)
> Mill two cards, then you may return a creature card from your graveyard to your hand. (To mill a card, put the top card of your library into your graveyard.)

**P126e** — for `discard` the engine would bring:
**Jagged Poppet** {1}{B}{R} — Creature — Ogre Warrior 3/4
> Whenever this creature is dealt damage, discard that many cards.
> Hellbent — Whenever this creature deals combat damage to a player, if you have no cards in hand, that player discards cards equal to the damage.

**P126f** — for `discard` the engine would bring:
**Illuminator Virtuoso** {1}{W} — Creature — Human Rogue 1/1
> Double strike
> Whenever this creature becomes the target of a spell you control, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

---

### C127
**Gandalf, White Rider** {3}{W} — Legendary Creature — Avatar Wizard 3/3
> Vigilance
> Whenever you cast a spell, creatures you control get +1/+0 until end of turn. Scry 1.
> When Gandalf dies, you may put it into its owner's library fifth from the top.

The engine says it looks for: `sac-outlet`, `spells`

**P127a** — for `sac-outlet` the engine would bring:
**Extricator of Sin // Extricator of Flesh** {2}{W} — Creature — Human Cleric // Creature — Eldrazi Horror 0/3
> When this creature enters, you may sacrifice another permanent. If you do, create a 3/2 colorless Eldrazi Horror creature token.
> Delirium — At the beginning of your upkeep, if there are four or more card types among cards in your graveyard, transform this creature. // Eldrazi you control have vigilance.
> {2}, {T}, Sacrifice a non-Eldrazi creature: Create a 3/2 colorless Eldrazi Horror creature token.

**P127b** — for `sac-outlet` the engine would bring:
**Vanguard of the Rose** {1}{W} — Creature — Vampire Knight 3/1
> {1}, Sacrifice another creature or artifact: This creature gains indestructible until end of turn. Tap it.

**P127c** — for `spells` the engine would bring:
**Charge Across the Araba** {4}{W} — Instant — Arcane
> Sweep — Return any number of Plains you control to their owner's hand. Creatures you control get +1/+1 until end of turn for each Plains returned this way.

**P127d** — for `spells` the engine would bring:
**Blossom-Blessed Angel // Seed Suture** {3}{W} // {G/W} — Creature — Angel Cleric // Sorcery 2/4
> Flying, vigilance
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Put a +1/+1 counter on target creature. You gain 1 life.

---

### C128
**Hungry for More** {B}{R} — Sorcery
> Create a 3/1 black and red Vampire creature token with trample, lifelink, and haste. Sacrifice it at the beginning of the next end step.
> Flashback {1}{B}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `sacrifice`, `discard`, `mill`

**P128a** — for `discard` the engine would bring:
**The Death of Gwen Stacy** {2}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Destroy target creature.
> II — Each player may discard a card. Each player who doesn't loses 3 life.
> III — Exile any number of target players' graveyards.

**P128b** — for `discard` the engine would bring:
**Bone Shards** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or discard a card.
> Destroy target creature or planeswalker.

**P128c** — for `sacrifice` the engine would bring:
**Disease Carriers** {2}{B}{B} — Creature — Rat 2/2
> When this creature dies, target creature gets -2/-2 until end of turn.

**P128d** — for `sacrifice` the engine would bring:
**Vile Rebirth** {B} — Instant
> Exile target creature card from a graveyard. Create a 2/2 black Zombie creature token.

**P128e** — for `mill` the engine would bring:
**Yathan Roadwatcher** {1}{W}{B}{G} — Creature — Human Scout 3/3
> When this creature enters, if you cast it, mill four cards. When you do, return target creature card with mana value 3 or less from your graveyard to the battlefield.

**P128f** — for `mill` the engine would bring:
**Atrocious Experiment** {2}{B} — Sorcery
> Target player mills two cards, draws two cards, and loses 2 life. (To mill a card, a player puts the top card of their library into their graveyard.)

---

### C129
**Mondo Gecko** {1}{U}{U} — Legendary Creature — Lizard Mutant 2/3
> {1}, Discard a card: Until end of turn, Mondo Gecko becomes the color of your choice and gains hexproof from that color.
> Whenever Mondo Gecko deals combat damage to a player, draw a card for each color among permanents you control.

The engine says it looks for: `evasion-granting`, `graveyard-ability`

**P129a** — for `evasion-granting` the engine would bring:
**Take Flight** {3}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+0 and has flying and "Whenever this creature attacks, draw a card."

**P129b** — for `evasion-granting` the engine would bring:
**Invert the Skies** {3}{G/U} — Instant
> Creatures your opponents control lose flying until end of turn if {G} was spent to cast this spell, and creatures you control gain flying until end of turn if {U} was spent to cast this spell. (Do both if {G}{U} was spent.)

**P129c** — for `graveyard-ability` the engine would bring:
**Glitch Ghost Surveyor** {2}{U} — Creature — Spirit Scout 2/2
> Flying
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — {3}, Exile this card from your graveyard: Draw a card.

**P129d** — for `graveyard-ability` the engine would bring:
**Gravestone Strider** {2} — Artifact Creature — Golem 1/3
> {1}: Add one mana of any color. Activate only once each turn.
> {2}, Exile this card from your graveyard: Exile target card from a graveyard.

---

### C130
**Subira, Tulzidi Caravanner** {2}{R} — Legendary Creature — Human Shaman 2/3
> Haste
> {1}: Another target creature with power 2 or less can't be blocked this turn.
> {1}{R}, {T}, Discard your hand: Until end of turn, whenever a creature you control with power 2 or less deals combat damage to a player, draw a card.

The engine says it looks for: `saboteur`, `has:creature+pow<=2`, `graveyard-ability`

**P130a** — for `saboteur` the engine would bring:
**Spark Mage** {R} — Creature — Dwarf Wizard 1/1
> Whenever this creature deals combat damage to a player, you may have this creature deal 1 damage to target creature that player controls.

**P130b** — for `saboteur` the engine would bring:
**Bladewing, Deathless Tyrant** {5}{B}{R} — Legendary Creature — Dragon Skeleton 6/6
> Flying, haste
> Whenever Bladewing deals combat damage to a player or planeswalker, for each creature card in your graveyard, create a 2/2 black Zombie Knight creature token with menace.

**P130c** — for `has:creature+pow<=2` the engine would bring:
**Falkenrath Perforator** {1}{R} — Creature — Vampire 2/1
> Whenever this creature attacks, it deals 1 damage to defending player.

**P130d** — for `has:creature+pow<=2` the engine would bring:
**Iron Myr** {2} — Artifact Creature — Myr 1/1
> {T}: Add {R}.

**P130e** — for `graveyard-ability` the engine would bring:
**Electro's Bolt** {2}{R} — Sorcery
> Electro's Bolt deals 4 damage to target creature.
> Mayhem {1}{R} (You may cast this card from your graveyard for {1}{R} if you discarded it this turn. Timing rules still apply.)

**P130f** — for `graveyard-ability` the engine would bring:
**Illustrious Historian** {1}{R} — Creature — Human Shaman 2/1
> {5}, Exile this card from your graveyard: Create a tapped 3/2 red and white Spirit creature token.

---

### C131
**Yuan-Ti Fang-Blade** {2}{B} — Creature — Snake Rogue 2/2
> Deathtouch
> Whenever this creature deals combat damage to a player, venture into the dungeon. (Enter the first room or advance to the next room.)

The engine says it looks for: `evasion-granting`, `venture`

**P131a** — for `venture` the engine would bring:
**Triumphant Adventurer** {W}{B} — Creature — Human Knight 1/1
> Deathtouch
> During your turn, this creature has first strike.
> Whenever this creature attacks, venture into the dungeon. (Enter the first room or advance to the next room.)

**P131b** — for `venture` the engine would bring:
**Fates' Reversal** {1}{B} — Sorcery
> Return up to one target creature card from your graveyard to your hand. Venture into the dungeon. (Enter the first room or advance to the next room.)

**P131c** — for `evasion-granting` the engine would bring:
**Fleetfeather Sandals** {2} — Artifact — Equipment
> Equipped creature has flying and haste.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P131d** — for `evasion-granting` the engine would bring:
**Phantom Blade** {4}{B} — Artifact — Equipment
> When this Equipment enters, attach it to up to one target creature you control. Destroy up to one other target creature.
> Equipped creature gets +1/+1 and has menace. (It can't be blocked except by two or more creatures.)
> Equip {2}

---

### C132
**Insolent Neonate** {R} — Creature — Vampire 1/1
> Menace (This creature can't be blocked except by two or more creatures.)
> Discard a card, Sacrifice this creature: Draw a card.

The engine says it looks for: `graveyard-ability`

**P132a** — for `graveyard-ability` the engine would bring:
**Sand Golem** {5} — Artifact Creature — Golem 3/3
> When a spell or ability an opponent controls causes you to discard this card, return this card from your graveyard to the battlefield with a +1/+1 counter on it at the beginning of the next end step.

**P132b** — for `graveyard-ability` the engine would bring:
**Lightning Phoenix** {2}{R} — Creature — Phoenix 2/2
> Flying, haste
> This creature can't block.
> At the beginning of your end step, if an opponent was dealt 3 or more damage this turn, you may pay {R}. If you do, return this card from your graveyard to the battlefield.

---

### C133
**Grim Harvest** {1}{B} — Instant
> Return target creature card from your graveyard to your hand.
> Recover {2}{B} (When a creature is put into your graveyard from the battlefield, you may pay {2}{B}. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

The engine says it looks for: `graveyard`, `discard`, `mill`, `sacrifice`

**P133a** — for `graveyard` the engine would bring:
**Mind Ravel** {2}{B} — Sorcery
> Target player discards a card.
> Draw a card at the beginning of the next turn's upkeep.

**P133b** — for `graveyard` the engine would bring:
**Lotleth Troll** {B}{G} — Creature — Zombie Troll 2/1
> Trample
> Discard a creature card: Put a +1/+1 counter on this creature.
> {B}: Regenerate this creature.

**P133c** — for `sacrifice` the engine would bring:
**Sultai Emissary** {1}{B} — Creature — Zombie Warrior 1/1
> When this creature dies, manifest the top card of your library. (Put that card onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

**P133d** — for `sacrifice` the engine would bring:
**Rukarumel, Biologist** {W}{U}{B}{R}{G} — Legendary Creature — Human Wizard 3/3
> As Rukarumel enters, choose a creature type.
> Slivers you control and nontoken creatures you control are the chosen type in addition to their other creature types. The same is true for creature spells you control and creature cards you own that aren't on the battlefield.
> {3}, {T}: Create a 1/1 colorless Sliver creature token.

**P133e** — for `mill` the engine would bring:
**Koma's Faithful** {2}{B} — Creature — Elf Cleric 3/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> When this creature dies, each player mills three cards. (They each put the top three cards of their library into their graveyard.)

**P133f** — for `mill` the engine would bring:
**Fell Gravship** {2}{B} — Artifact — Spacecraft 3/2
> When this Spacecraft enters, mill three cards, then return a creature or Spacecraft card from your graveyard to your hand.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 8+.)
> 8+ | Flying, lifelink

---

### C134
**Doomsday Specter** {2}{U}{B} — Creature — Specter 2/3
> Flying
> When this creature enters, return a blue or black creature you control to its owner's hand.
> Whenever this creature deals combat damage to a player, look at that player's hand and choose a card from it. The player discards that card.

The engine says it looks for: `etb`

**P134a** — for `etb` the engine would bring:
**Council of Advisors** {2}{U} — Creature — Human Advisor 1/1
> When this creature enters, draw a card.

**P134b** — for `etb` the engine would bring:
**Spiderwig Boggart** {2}{B} — Creature — Goblin Shaman 2/2
> When this creature enters, target creature gains fear until end of turn. (It can't be blocked except by artifact creatures and/or black creatures.)

---

### C135
**Jade Guardian** {3}{G} — Creature — Merfolk Shaman 2/2
> Hexproof (This creature can't be the target of spells or abilities your opponents control.)
> When this creature enters, put a +1/+1 counter on target Merfolk you control.

The engine says it looks for: `tribe-merfolk`

**P135a** — for `tribe-merfolk` the engine would bring:
**Firdoch Core** {3} — Kindred Artifact — Shapeshifter
> Changeling (This card is every creature type.)
> {T}: Add one mana of any color.
> {4}: This artifact becomes a 4/4 artifact creature until end of turn.

**P135b** — for `tribe-merfolk` the engine would bring:
**Barkform Harvester** {3} — Artifact Creature — Shapeshifter 2/3
> Changeling (This card is every creature type.)
> Reach
> {2}: Put target card from your graveyard on the bottom of your library.

---

### C136
**District Mascot** {G} — Creature — Dog Mount 0/0
> This creature enters with a +1/+1 counter on it.
> {1}{G}, Remove two +1/+1 counters from this creature: Destroy target artifact.
> Whenever this creature attacks while saddled, put a +1/+1 counter on it.
> Saddle 1

The engine says it looks for: `counters`

**P136a** — for `counters` the engine would bring:
**Feral Hydra** {X}{G} — Creature — Hydra Beast 0/0
> This creature enters with X +1/+1 counters on it.
> {3}: Put a +1/+1 counter on this creature. Any player may activate this ability.

**P136b** — for `counters` the engine would bring:
**Suncrusher** {9} — Artifact Creature — Construct 3/3
> Sunburst (This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.)
> {4}, {T}, Remove a +1/+1 counter from this creature: Destroy target creature.
> {2}, Remove a +1/+1 counter from this creature: Return this creature to its owner's hand.

---

### C137
**Animate Dead** {1}{B} — Enchantment — Aura
> Enchant creature card in a graveyard
> When this Aura enters, if it's on the battlefield, it loses "enchant creature card in a graveyard" and gains "enchant creature put onto the battlefield with this Aura." Return enchanted creature card to the battlefield under your control and attach this Aura to it. When this Aura leaves the battlefield, that creature's controller sacrifices it.
> Enchanted creature gets -1/-0.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P137a** — for `discard` the engine would bring:
**Toluz, Clever Conductor** {W/U}{U}{U/B} — Legendary Creature — Human Rogue 3/1
> When Toluz enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> Whenever you discard one or more cards, exile them from your graveyard.
> When Toluz dies, put the cards exiled with it into their owner's hand.

**P137b** — for `discard` the engine would bring:
**Gluttonous Guest** {2}{B} — Creature — Vampire 1/4
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a Blood token, you gain 1 life.

**P137c** — for `graveyard` the engine would bring:
**Thundering Broodwagon** {2}{B}{B}{G}{G} — Artifact — Vehicle 6/5
> Reach, menace
> When this Vehicle enters, destroy target nonland permanent an opponent controls with mana value 4 or less.
> Crew 3
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P137d** — for `graveyard` the engine would bring:
**Siren of the Silent Song** {1}{U}{B} — Creature — Zombie Siren 2/1
> Flying
> Inspired — Whenever this creature becomes untapped, each opponent discards a card, then each opponent mills a card.

**P137e** — for `mill` the engine would bring:
**Eye Collector** {B} — Creature — Faerie 1/1
> Flying
> Whenever this creature deals combat damage to a player, each player mills a card. (Each player puts the top card of their library into their graveyard.)

**P137f** — for `mill` the engine would bring:
**Screaming Phantom** {2}{B} — Creature — Spirit 2/2
> Flying
> Whenever this creature attacks, mill a card. (Put the top card of your library into your graveyard.)

---

### C138
**Koth, the Geomancer** {2}{R} — Legendary Creature — Human Warrior 3/2
> Reach
> Landfall — Whenever a land you control enters, Koth deals 1 damage to each opponent. If that land is a Mountain, add {R}.

The engine says it looks for: `landfall`

**P138a** — for `landfall` the engine would bring:
**Hit It!** {1}{R}{G} — Enchantment
> Creatures you control have haste.
> When this enchantment enters, reveal the top five cards of your library. Put a land card from among them onto the battlefield tapped and the rest into your graveyard.

**P138b** — for `landfall` the engine would bring:
**Sword of the Animist** {2} — Legendary Artifact — Equipment
> Equipped creature gets +1/+1.
> Whenever equipped creature attacks, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> Equip {2}

---

### C139
**Kickoff Celebrations** {1}{R} — Enchantment
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> When this enchantment enters, you may discard a card. If you do, draw two cards.
> Max speed — Sacrifice this enchantment: Creatures and Vehicles you control gain haste until end of turn.

The engine says it looks for: `speed`, `graveyard-ability`

**P139a** — for `graveyard-ability` the engine would bring:
**Claim // Fame** {B} // {1}{R} — Sorcery // Sorcery
> Return target creature card with mana value 2 or less from your graveyard to the battlefield. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Target creature gets +2/+0 and gains haste until end of turn.

**P139b** — for `graveyard-ability` the engine would bring:
**Illustrious Historian** {1}{R} — Creature — Human Shaman 2/1
> {5}, Exile this card from your graveyard: Create a tapped 3/2 red and white Spirit creature token.

**P139c** — for `speed` the engine would bring:
**Walking Sarcophagus** {2} — Artifact Creature — Zombie Cat 2/1
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — This creature gets +1/+2.

**P139d** — for `speed` the engine would bring:
**Endrider Catalyzer** {1}{R} — Creature — Human Warrior 3/1
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — {T}: Add {R}{R}.

---

### C140
**Nihilith** {4}{B}{B} — Creature — Horror 4/4
> Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
> Suspend 7—{1}{B} (Rather than cast this card from your hand, you may pay {1}{B} and exile it with seven time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)
> Whenever a card is put into an opponent's graveyard from anywhere, if this card is suspended, you may remove a time counter from this card.

The engine says it looks for: `mill`, `opp-discard`

**P140a** — for `opp-discard` the engine would bring:
**Triumph of Cruelty** {2}{B} — Enchantment
> At the beginning of your upkeep, target opponent discards a card if you control the creature with the greatest power or tied for the greatest power.

**P140b** — for `opp-discard` the engine would bring:
**Cry of Contrition** {B} — Sorcery
> Target player discards a card.
> Haunt (When this spell card is put into a graveyard after resolving, exile it haunting target creature.)
> When the creature this card haunts dies, target player discards a card.

**P140c** — for `mill` the engine would bring:
**Wick's Patrol** {4}{B}{B} — Creature — Rat Warlock 5/3
> When this creature enters, mill three cards. When you do, target creature an opponent controls gets -X/-X until end of turn, where X is the greatest mana value among cards in your graveyard.

**P140d** — for `mill` the engine would bring:
**Extract from Darkness** {3}{U}{B} — Sorcery
> Each player mills two cards. Then you put a creature card from a graveyard onto the battlefield under your control.

---

### C141
**Blood Age General** {1}{R} — Creature — Spirit Warrior 2/2
> {T}: Attacking Spirits get +1/+0 until end of turn.

The engine says it looks for: `tribe-spirit`

**P141a** — for `tribe-spirit` the engine would bring:
**Onakke Javelineer** {4}{R} — Creature — Ogre Spirit 5/4
> Reach
> {T}: This creature deals 2 damage to target player or battle.

**P141b** — for `tribe-spirit` the engine would bring:
**Discordant Spirit** {2}{B}{R} — Creature — Spirit 2/2
> At the beginning of each end step, if it's an opponent's turn, put a +1/+1 counter on this creature for each 1 damage dealt to you this turn.
> At the beginning of your end step, remove all +1/+1 counters from this creature.

---

### C142
**Grave Researcher // Reanimate** {2}{B} // {B} — Creature — Troll Warlock // Sorcery 3/3
> At the beginning of your upkeep, surveil 1. Then if there are three or more creature cards in your graveyard, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Put target creature card from a graveyard onto the battlefield under your control. You lose life equal to that card's mana value.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P142a** — for `mill` the engine would bring:
**Lost Monarch of Ifnir** {3}{B} — Creature — Zombie Noble 4/4
> Afflict 3 (Whenever this creature becomes blocked, defending player loses 3 life.)
> Other Zombies you control have afflict 3.
> At the beginning of your second main phase, if a player was dealt combat damage by a Zombie this turn, mill three cards, then you may return a creature card from your graveyard to your hand.

**P142b** — for `mill` the engine would bring:
**Daggerfang Duo** {2}{B} — Creature — Rat Squirrel 3/2
> Deathtouch
> When this creature enters, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

**P142c** — for `discard` the engine would bring:
**Abomination of Gudul** {3}{B}{G}{U} — Creature — Horror 3/4
> Flying
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Morph {2}{B}{G}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P142d** — for `discard` the engine would bring:
**Necromancer's Stockpile** {1}{B} — Enchantment
> {1}{B}, Discard a creature card: Draw a card. If the discarded card was a Zombie card, create a tapped 2/2 black Zombie creature token.

**P142e** — for `graveyard` the engine would bring:
**Alpharael, Dreaming Acolyte** {1}{U}{B} — Legendary Creature — Human Cleric 2/3
> When Alpharael enters, draw two cards. Then discard two cards unless you discard an artifact card.
> During your turn, Alpharael has deathtouch.

**P142f** — for `graveyard` the engine would bring:
**Blood Fountain** {B} — Artifact
> When this artifact enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {3}{B}, {T}, Sacrifice this artifact: Return up to two target creature cards from your graveyard to your hand.

---

### C143
**Pure Energy** {1}{W} — Sorcery
> Distribute two +1/+1 counters among one or two target creatures.
> Beam me up {2}{W} (You may cast this card from your graveyard for {2}{W} if you also return a creature you control to its owner's hand. Then exile this spell.)

The engine says it looks for: `discard`, `mill`, `etb`

**P143a** — for `discard` the engine would bring:
**Balancing Act** {2}{W}{W} — Sorcery
> Each player chooses a number of permanents they control equal to the number of permanents controlled by the player who controls the fewest, then sacrifices the rest. Each player discards cards the same way.

**P143b** — for `discard` the engine would bring:
**Lake-town Lookout** {W} — Creature — Human Scout 1/1
> When this creature dies, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

**P143c** — for `mill` the engine would bring:
**Airlift Chaplain** {2}{W} — Creature — Human Cleric 1/1
> Flying
> When this creature enters, mill three cards. You may put a Plains card or a creature card with mana value 3 or less from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

**P143d** — for `mill` the engine would bring:
**Decimator Web** {4} — Artifact
> {4}, {T}: Target opponent loses 2 life, gets a poison counter, then mills six cards.

**P143e** — for `etb` the engine would bring:
**Sigiled Sentinel** {2}{W} — Creature — Human Knight 2/2
> Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
> Vigilance

**P143f** — for `etb` the engine would bring:
**Venerable Monk** {2}{W} — Creature — Human Monk Cleric 2/2
> When this creature enters, you gain 2 life.

---

### C144
**Cavern Lampad** {3}{B} — Enchantment Creature — Nymph 2/2
> Bestow {5}{B} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
> Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
> Enchanted creature gets +2/+2 and has intimidate.

The engine says it looks for: `saboteur`

**P144a** — for `saboteur` the engine would bring:
**Stromkirk Patrol** {4}{B} — Creature — Vampire Soldier 4/3
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

**P144b** — for `saboteur` the engine would bring:
**Sauron, the Dark Lord** {3}{U}{B}{R} — Legendary Creature — Avatar Horror 7/6
> Ward—Sacrifice a legendary artifact or legendary creature.
> Whenever an opponent casts a spell, amass Orcs 1.
> Whenever an Army you control deals combat damage to a player, the Ring tempts you.
> Whenever the Ring tempts you, you may discard your hand. If you do, draw four cards.

---

### C145
**Way of the Mentor** {2}{W} — Legendary Enchantment
> When Way of the Mentor enters, empower Jace 5. (Put five loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
> Whenever you gain life, put a loyalty counter on each planeswalker you control.

The engine says it looks for: `lifegain`, `planeswalkers`

**P145a** — for `planeswalkers` the engine would bring:
**Ajani, Mentor of Heroes** {3}{G}{W} — Legendary Planeswalker — Ajani
> +1: Distribute three +1/+1 counters among one, two, or three target creatures you control.
> +1: Look at the top four cards of your library. You may reveal an Aura, creature, or planeswalker card from among them and put it into your hand. Put the rest on the bottom of your library in any order.
> −8: You gain 100 life.

**P145b** — for `planeswalkers` the engine would bring:
**The Wandering Emperor** {2}{W}{W} — Legendary Planeswalker
> Flash
> As long as The Wandering Emperor entered this turn, you may activate her loyalty abilities any time you could cast an instant.
> +1: Put a +1/+1 counter on up to one target creature. It gains first strike until end of turn.
> −1: Create a 2/2 white Samurai creature token with vigilance.
> −2: Exile target tapped creature. You gain 2 life.

**P145c** — for `lifegain` the engine would bring:
**Sky Crier** {1}{W} — Creature — Bird Citizen 1/1
> Flying, lifelink
> {3}{W}: You and target opponent each draw a card.

**P145d** — for `lifegain` the engine would bring:
**Thalia, the Survivor** {3}{W} — Legendary Creature — Human Soldier 3/4
> Lifelink
> Noncreature spells your opponents cast cost {1} more to cast.

---

### C146
**Flame Burst** {1}{R} — Instant
> Flame Burst deals X damage to any target, where X is 2 plus the number of cards named Flame Burst in all graveyards.

The engine says it looks for: `card:Flame_Burst`

(no card in the pool supplies `card:Flame_Burst`)

---

### C147
**Pathmaker Initiate** {1}{R} — Creature — Human Wizard 2/1
> {T}: Target creature with power 2 or less can't be blocked this turn.

The engine says it looks for: `saboteur`

**P147a** — for `saboteur` the engine would bring:
**Gimli of the Glittering Caves** {2}{R} — Legendary Creature — Dwarf Warrior 1/1
> Double strike
> Whenever another legendary creature you control enters, put a +1/+1 counter on Gimli.
> Whenever Gimli deals combat damage to a player, create a Treasure token.

**P147b** — for `saboteur` the engine would bring:
**Snapping Thragg** {4}{R} — Creature — Beast 3/3
> Whenever this creature deals combat damage to a player, you may have it deal 3 damage to target creature that player controls.
> Morph {4}{R}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

---

### C148
**Frodo, Determined Hero** {1}{W} — Legendary Creature — Halfling Warrior 2/2
> Whenever Frodo enters or attacks, you may attach target Equipment you control with mana value 2 or 3 to Frodo.
> During your turn, prevent all damage that would be dealt to Frodo.

The engine says it looks for: `equipment`

**P148a** — for `equipment` the engine would bring:
**Sword of Once and Future** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has protection from blue and from black.
> Whenever equipped creature deals combat damage to a player, surveil 2. Then you may cast an instant or sorcery spell with mana value 2 or less from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.
> Equip {2}

**P148b** — for `equipment` the engine would bring:
**Medic's Kitesail** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has flying and "Whenever this creature attacks, you gain 1 life."
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C149
**Elite Headhunter** {B/R}{B/R}{B/R}{B/R} — Creature — Human Knight 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> {B/R}{B/R}{B/R}, Sacrifice another creature or an artifact: This creature deals 2 damage to target creature or planeswalker.

The engine says it looks for: `sacrifice`, `death-trigger`, `artifacts`

**P149a** — for `sacrifice` the engine would bring:
**Seize the Storm** {4}{R} — Sorcery
> Create a red Elemental creature token with trample and "This token's power and toughness are each equal to the number of instant and sorcery cards in your graveyard plus the number of cards with flashback you own in exile."
> Flashback {6}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P149b** — for `sacrifice` the engine would bring:
**Devils' Playground** {4}{R}{R} — Sorcery
> Create four 1/1 red Devil creature tokens. They have "When this token dies, it deals 1 damage to any target."

**P149c** — for `artifacts` the engine would bring:
**Dependable Quinjet** {3} — Artifact — Vehicle 3/3
> Flying
> {T}: Add one mana of any color.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

**P149d** — for `artifacts` the engine would bring:
**Necropouncer** {6} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +3/+1 and has haste.
> Equip {2}

**P149e** — for `death-trigger` the engine would bring:
**Tangled Colony** {1}{B} — Creature — Rat 3/2
> This creature can't block.
> When this creature dies, create X 1/1 black Rat creature tokens with "This token can't block," where X is the amount of damage dealt to it this turn.

**P149f** — for `death-trigger` the engine would bring:
**Loyal Cathar // Unhallowed Cathar** {W}{W} — Creature — Human Soldier // Creature — Zombie Soldier 2/2
> Vigilance
> When this creature dies, return it to the battlefield transformed under your control at the beginning of the next end step. // This creature can't block.

---

### C150
**Primary Research** {4}{W} — Enchantment
> When this enchantment enters, return target nonland permanent card with mana value 3 or less from your graveyard to the battlefield.
> At the beginning of your end step, if a card left your graveyard this turn, draw a card.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P150a** — for `graveyard` the engine would bring:
**Saheeli, Consul of Oversight** {3}{W}{W} — Legendary Creature — Human Advisor 4/4
> Flying
> Whenever you scry or surveil, create a 1/1 colorless Thopter artifact creature token with flying. This ability triggers only once each turn.

**P150b** — for `graveyard` the engine would bring:
**Semester Foreseer // Peer Review** {3}{U} // {2}{W/U} — Creature — Human Wizard // Sorcery 3/4
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> When this creature enters, surveil 1. // Create a 2/2 colorless Wizard Soldier creature token named Cadet. Surveil 1.

**P150c** — for `discard` the engine would bring:
**Obscura Interceptor** {1}{W}{U}{B} — Creature — Octopus Wizard 3/1
> Flash
> Lifelink
> When this creature enters, it connives. When it connives this way, return up to one target spell to its owner's hand. (To have a creature connive, draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P150d** — for `discard` the engine would bring:
**Ceremonial Knife** {1} — Artifact — Equipment
> Equipped creature gets +1/+0 and has "Whenever this creature deals combat damage, create a Blood token." (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P150e** — for `mill` the engine would bring:
**Rex, Cyber-Hound** {1}{W}{U} — Legendary Artifact Creature — Robot Dog 2/2
> Whenever Rex deals combat damage to a player, they mill two cards and you get {E}{E} (two energy counters).
> Pay {E}{E}: Choose target creature card in a graveyard. Exile it with a brain counter on it. Activate only as a sorcery.
> Rex has all activated abilities of all cards in exile with brain counters on them.

**P150f** — for `mill` the engine would bring:
**Wondrous Crucible** {7} — Artifact
> Permanents you control have ward {2}.
> At the beginning of your end step, mill two cards, then exile a nonland card at random from your graveyard. Copy it. You may cast the copy without paying its mana cost. (A copy of a permanent spell becomes a token.)

---

### C151
**Chief Kyle, Transporter Tech** {2}{W}{U} — Legendary Creature — Human Artificer 3/2
> Landfall — Whenever a land you control enters, exile up to one other target creature you control. Return that card to the battlefield under its owner's control at the beginning of the next end step.

The engine says it looks for: `etb`, `landfall`

**P151a** — for `landfall` the engine would bring:
**Hakbal of the Surging Soul** {2}{G}{U} — Legendary Creature — Merfolk Scout 3/3
> At the beginning of combat on your turn, each Merfolk creature you control explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on the exploring creature, then put the card back or put it into your graveyard.)
> Whenever Hakbal attacks, you may put a land card from your hand onto the battlefield. If you don't, draw a card.

**P151b** — for `landfall` the engine would bring:
**Metamorphose** {1}{U} — Instant
> Put target permanent an opponent controls on top of its owner's library. That opponent may put an artifact, creature, enchantment, or land card from their hand onto the battlefield.

**P151c** — for `etb` the engine would bring:
**Hotshot Investigators** {5}{U} — Creature — Vedalken Detective 4/4
> When this creature enters, return up to one other target creature to its owner's hand. If you controlled it, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P151d** — for `etb` the engine would bring:
**Faerie Harbinger** {3}{U} — Creature — Faerie Wizard 2/2
> Flash
> Flying
> When this creature enters, you may search your library for a Faerie card, reveal it, then shuffle and put that card on top.

---

### C152
**Gix, Yawgmoth Praetor** {1}{B}{B} — Legendary Creature — Phyrexian Praetor 3/3
> Whenever a creature deals combat damage to one of your opponents, its controller may pay 1 life. If they do, they draw a card.
> {4}{B}{B}{B}, Discard X cards: Exile the top X cards of target opponent's library. You may play lands and cast spells from among cards exiled this way without paying their mana costs.

The engine says it looks for: `evasion-granting`, `graveyard-ability`

**P152a** — for `evasion-granting` the engine would bring:
**Wings of Hubris** {2} — Artifact — Equipment
> Equipped creature has flying.
> Sacrifice this Equipment: Equipped creature can't be blocked this turn. Sacrifice it at the beginning of the next end step.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P152b** — for `evasion-granting` the engine would bring:
**Wrecking Ball Arm** {2} — Legendary Artifact — Equipment
> Equipped creature has base power and toughness 7/7 and can't be blocked by creatures with power 2 or less.
> Equip legendary creature {3}
> Equip {7}

**P152c** — for `graveyard-ability` the engine would bring:
**Rakshasa Debaser** {4}{B}{B} — Creature — Demon 6/6
> Whenever this creature attacks, put target creature card from defending player's graveyard onto the battlefield under your control.
> Encore {6}{B}{B} ({6}{B}{B}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

**P152d** — for `graveyard-ability` the engine would bring:
**Mystical Teachings** {3}{U} — Instant
> Search your library for an instant card or a card with flash, reveal it, put it into your hand, then shuffle.
> Flashback {5}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C153
**Hanweir Garrison** {2}{R} — Creature — Human Soldier 2/3
> Whenever this creature attacks, create two 1/1 red Human creature tokens that are tapped and attacking.
> (Melds with Hanweir Battlements.)

The engine says it looks for: `card:Hanweir_Battlements`

(no card in the pool supplies `card:Hanweir_Battlements`)

---

### C154
**Lara Croft, Tomb Raider** {G}{U}{R} — Legendary Creature — Human Ranger 3/4
> First strike, reach
> Whenever Lara Croft attacks, exile up to one target legendary artifact card or legendary land card from a graveyard and put a discovery counter on it. You may play a card from exile with a discovery counter on it this turn.
> Raid — At end of combat on your turn, if you attacked this turn, create a Treasure token.

The engine says it looks for: `cast-from-exile`

**P154a** — for `cast-from-exile` the engine would bring:
**Rooting Moloch** {4}{R} — Creature — Lizard 4/4
> When this creature enters, exile target card with a cycling ability from your graveyard. Until the end of your next turn, you may play that card.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P154b** — for `cast-from-exile` the engine would bring:
**Pyretic Charge** {4}{R} — Sorcery
> Discard your hand, then draw four cards. For each card discarded this way, creatures you control get +1/+0 until end of turn.
> Plot {3}{R} (You may pay {3}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

---

### C155
**Scorched Rusalka** {R} — Creature — Spirit 1/1
> {R}, Sacrifice a creature: This creature deals 1 damage to target player or planeswalker.

The engine says it looks for: `sacrifice`, `death-trigger`

**P155a** — for `death-trigger` the engine would bring:
**Clockwork Percussionist** {R} — Artifact Creature — Monkey Toy 1/1
> Haste
> When this creature dies, exile the top card of your library. You may play it until the end of your next turn.

**P155b** — for `death-trigger` the engine would bring:
**Scuzzback Marauders** {4}{R/G} — Creature — Goblin Warrior 5/2
> Trample
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P155c** — for `sacrifice` the engine would bring:
**Noble's Purse** {2} — Artifact
> This artifact enters tapped and with three coin counters on it.
> {T}, Remove a coin counter from this artifact: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P155d** — for `sacrifice` the engine would bring:
**Elemental Masterpiece** {5}{U}{R} — Sorcery
> Create two 4/4 blue and red Elemental creature tokens.
> {U/R}{U/R}, Discard this card: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C156
**Distinguished Conjurer** {1}{W} — Creature — Human Wizard 1/2
> Whenever another creature you control enters, you gain 1 life.
> {4}{W}, {T}: Exile another target creature you control, then return it to the battlefield under its owner's control.

The engine says it looks for: `etb`, `tokens`

**P156a** — for `etb` the engine would bring:
**Deputy of Acquittals** {W}{U} — Creature — Human Wizard 2/2
> Flash (You may cast this spell any time you could cast an instant.)
> When this creature enters, you may return another target creature you control to its owner's hand.

**P156b** — for `etb` the engine would bring:
**Raffine's Informant** {1}{W} — Creature — Human Wizard 2/1
> When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P156c** — for `tokens` the engine would bring:
**Rally the Monastery** {3}{W} — Instant
> This spell costs {2} less to cast if you've cast another spell this turn.
> Choose one —
> • Create two 1/1 white Monk creature tokens with prowess.
> • Up to two target creatures you control each get +2/+2 until end of turn.
> • Destroy target creature with power 4 or greater.

**P156d** — for `tokens` the engine would bring:
**Glint-Sleeve Artisan** {2}{W} — Creature — Dwarf Artificer 2/2
> Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)

---

### C157
**Bound // Determined** {3}{B}{G} // {G}{U} — Instant // Instant
> Sacrifice a creature. Return up to X cards from your graveyard to your hand, where X is the number of colors that creature was. Exile this card. // Other spells you control can't be countered this turn.
> Draw a card.

The engine says it looks for: `graveyard`, `sacrifice`, `death-trigger`, `gold`

**P157a** — for `gold` the engine would bring:
**Reviving Vapors** {2}{W}{U} — Instant
> Reveal the top three cards of your library and put one of them into your hand. You gain life equal to that card's mana value. Put all other cards revealed this way into your graveyard.

**P157b** — for `gold` the engine would bring:
**Twinstrike** {3}{B}{R} — Instant
> Twinstrike deals 2 damage to each of two target creatures.
> Hellbent — Destroy those creatures instead if you have no cards in hand.

**P157c** — for `death-trigger` the engine would bring:
**Stinging Hivemaster** {2}{B} — Creature — Phyrexian Warlock 3/2
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature dies, create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block."

**P157d** — for `death-trigger` the engine would bring:
**Volatile Rig** {4} — Artifact Creature — Construct 4/4
> Trample
> This creature attacks each combat if able.
> Whenever this creature is dealt damage, flip a coin. If you lose the flip, sacrifice this creature.
> When this creature dies, flip a coin. If you lose the flip, it deals 4 damage to each creature and each player.

**P157e** — for `sacrifice` the engine would bring:
**Old One Eye** {5}{G} — Legendary Creature — Tyranid 6/6
> Trample
> Other creatures you control have trample.
> When Old One Eye enters, create a 5/5 green Tyranid creature token.
> Fast Healing — At the beginning of your first main phase, you may discard two cards. If you do, return this card from your graveyard to your hand.

**P157f** — for `sacrifice` the engine would bring:
**Elanor Gardner** {3}{G} — Legendary Creature — Halfling Scout 2/4
> When Elanor enters, create a Food token.
> At the beginning of your end step, if you sacrificed a Food this turn, you may search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

---

### C158
**Artificer's Dragon** {6} — Artifact Creature — Dragon 4/4
> Flying
> {R}: Artifact creatures you control get +1/+0 until end of turn.
> Unearth {3}{R}{R} ({3}{R}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

The engine says it looks for: `discard`, `mill`, `has:artifact+creature`

**P158a** — for `mill` the engine would bring:
**Breaking // Entering** {U}{B} // {4}{B}{R} — Sorcery // Sorcery
> Target player mills eight cards.
> Fuse (You may cast one or both halves of this card from your hand.) // Put a creature card from a graveyard onto the battlefield under your control. It gains haste until end of turn.
> Fuse (You may cast one or both halves of this card from your hand.)

**P158b** — for `mill` the engine would bring:
**Tablet of Discovery** {2}{R} — Artifact
> When this artifact enters, mill a card. You may play that card this turn. (To mill a card, put the top card of your library into your graveyard.)
> {T}: Add {R}.
> {T}: Add {R}{R}. Spend this mana only to cast instant and sorcery spells.

**P158c** — for `has:artifact+creature` the engine would bring:
**Scrapwork Mutt** {2} — Artifact Creature — Dog 2/1
> When this creature enters, you may discard a card. If you do, draw a card.
> Unearth {1}{R} ({1}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P158d** — for `has:artifact+creature` the engine would bring:
**Living Brain, Mechanical Marvel** {4} — Legendary Artifact Creature — Robot Villain 3/3
> At the beginning of combat on your turn, target non-Equipment artifact you control becomes an artifact creature with base power and toughness 3/3 until end of turn. Untap it.

**P158e** — for `discard` the engine would bring:
**Izzet Keyrune** {3} — Artifact
> {T}: Add {U} or {R}.
> {U}{R}: Until end of turn, this artifact becomes a 2/1 blue and red Elemental artifact creature.
> Whenever this artifact deals combat damage to a player, you may draw a card. If you do, discard a card.

**P158f** — for `discard` the engine would bring:
**Hoarder's Overflow** {1}{R} — Enchantment
> When this enchantment enters and whenever you expend 4, put a stash counter on it. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)
> {1}{R}, Sacrifice this enchantment: Discard your hand, then draw cards equal to the number of stash counters on this enchantment.

---

### C159
**Wayspeaker Bodyguard** {3}{W} — Creature — Orc Monk 3/4
> When this creature enters, return target nonland permanent card with mana value 2 or less from your graveyard to your hand.
> Flurry — Whenever you cast your second spell each turn, tap target creature an opponent controls.

The engine says it looks for: `graveyard`, `second-spell`, `mill`

**P159a** — for `mill` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P159b** — for `mill` the engine would bring:
**Space-Time Anomaly** {2}{W}{U} — Sorcery
> Target player mills cards equal to your life total.

**P159c** — for `second-spell` the engine would bring:
**Divine Light** {W} — Sorcery
> Prevent all damage that would be dealt this turn to creatures you control.

**P159d** — for `second-spell` the engine would bring:
**Restoration Magic** {W} — Instant
> Tiered (Choose one additional cost.)
> • Cure — {0} — Target permanent gains hexproof and indestructible until end of turn.
> • Cura — {1} — Target permanent gains hexproof and indestructible until end of turn. You gain 3 life.
> • Curaga — {3}{W} — Permanents you control gain hexproof and indestructible until end of turn. You gain 6 life.

**P159e** — for `graveyard` the engine would bring:
**Locutus, the One Who Speaks** {W}{B} — Legendary Artifact Creature — Borg 1/1
> Artifact creatures you control get +1/+1.
> {W}{B}, Discard this card: It deals 2 damage to target creature. You gain 2 life.

**P159f** — for `graveyard` the engine would bring:
**Free Borg Revolutionaries** {3}{W}{W} — Artifact Creature — Borg Rebel 4/5
> When this creature enters, creatures you control get +1/+1 until end of turn.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

---

### C160
**Tomik, Orzhov Lawmage** {1}{W} — Legendary Creature — Human Advisor 2/1
> Flying
> Planeswalkers you control have "No more than one creature can attack this planeswalker each combat."
> {T}: Target creature with a +1/+1 counter on it gains flying until end of turn.

The engine says it looks for: `counters`, `saboteur`, `planeswalkers`

**P160a** — for `planeswalkers` the engine would bring:
**Serra the Benevolent** {2}{W}{W} — Legendary Planeswalker — Serra
> +2: Creatures you control with flying get +1/+1 until end of turn.
> −3: Create a 4/4 white Angel creature token with flying and vigilance.
> −6: You get an emblem with "If you control a creature, damage that would reduce your life total to less than 1 reduces it to 1 instead."

**P160b** — for `planeswalkers` the engine would bring:
**Ajani Vengeant** {2}{R}{W} — Legendary Planeswalker — Ajani
> +1: Target permanent doesn't untap during its controller's next untap step.
> −2: Ajani deals 3 damage to any target and you gain 3 life.
> −7: Destroy all lands target player controls.

**P160c** — for `counters` the engine would bring:
**Mechanical Mobster** {3} — Artifact Creature — Human Robot Villain 2/1
> When this creature enters, exile up to one target card from a graveyard. Target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P160d** — for `counters` the engine would bring:
**Blessed Spirits** {2}{W} — Creature — Spirit 2/2
> Flying
> Whenever you cast an enchantment spell, put a +1/+1 counter on this creature.

**P160e** — for `saboteur` the engine would bring:
**Wandering Champion** {1}{W} — Creature — Human Monk 3/1
> Whenever this creature deals combat damage to a player, if you control a blue or red permanent, you may discard a card. If you do, draw a card.

**P160f** — for `saboteur` the engine would bring:
**Precinct Captain** {W}{W} — Creature — Human Soldier 2/2
> First strike
> Whenever this creature deals combat damage to a player, create a 1/1 white Soldier creature token.

---

### C161
**Extus, Oriq Overlord // Awaken the Blood Avatar** {1}{W}{B}{B} — Legendary Creature — Human Warlock // Sorcery 2/4
> Double strike
> Magecraft — Whenever you cast or copy an instant or sorcery spell, return target nonlegendary creature card from your graveyard to your hand. // As an additional cost to cast this spell, you may sacrifice any number of creatures. This spell costs {2} less to cast for each creature sacrificed this way.
> Each opponent sacrifices a creature of their choice. Create a 3/6 black and red Avatar creature token with haste and "Whenever this token attacks, it deals 3 damage to each opponent."

The engine says it looks for: `graveyard`, `sacrifice`, `spells`, `mill`

**P161a** — for `mill` the engine would bring:
**Villainous Syndication** {1}{B} — Enchantment — Plan
> Tap an untapped Villain you control: Mill a card. Put a plan counter on this enchantment. Activate only as a sorcery. (To mill a card, put the top card of your library into your graveyard.)
> When the fourth plan counter is put on this enchantment, sacrifice it. When you do, return target creature card from your graveyard to the battlefield.

**P161b** — for `mill` the engine would bring:
**Sigil of Myrkul** {2}{B} — Enchantment
> At the beginning of combat on your turn, mill a card. When you do, if there are four or more creature cards in your graveyard, put a +1/+1 counter on target creature you control and it gains deathtouch until end of turn. (To mill a card, put the top card of your library into your graveyard.)

**P161c** — for `graveyard` the engine would bring:
**Memory Leak** {2}{B} — Sorcery
> Target opponent reveals their hand. You choose a nonland card from that player's graveyard or hand and exile it.
> Cycling {1} ({1}, Discard this card: Draw a card.)

**P161d** — for `graveyard` the engine would bring:
**Hour of Defeat** {3}{B} — Instant
> Destroy target creature. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P161e** — for `spells` the engine would bring:
**Lyev Decree** {1}{W} — Sorcery
> Detain up to two target creatures your opponents control. (Until your next turn, those creatures can't attack or block and their activated abilities can't be activated.)

**P161f** — for `spells` the engine would bring:
**Rustler Rampage** {W} — Instant
> Spree (Choose one or more additional costs.)
> + {1} — Untap all creatures target player controls.
> + {1} — Target creature gains double strike until end of turn.

---

### C162
**Zndrsplt, Eye of Wisdom** {4}{U} — Legendary Creature — Homunculus 1/4
> Partner with Okaun, Eye of Chaos (When this creature enters, target player may put Okaun into their hand from their library, then shuffle.)
> At the beginning of combat on your turn, flip a coin until you lose a flip.
> Whenever a player wins a coin flip, draw a card.

The engine says it looks for: `card:Okaun,_Eye_of_Chaos`

**P162a** — for `card:Okaun,_Eye_of_Chaos` the engine would bring:
**Okaun, Eye of Chaos** {4}{R} — Legendary Creature — Cyclops Berserker 3/3
> Partner with Zndrsplt, Eye of Wisdom (When this creature enters, target player may put Zndrsplt into their hand from their library, then shuffle.)
> At the beginning of combat on your turn, flip a coin until you lose a flip.
> Whenever a player wins a coin flip, double Okaun's power and toughness until end of turn.

---

### C163
**Long Lake Nuisance** {3}{U} — Creature — Bird 3/1
> Flying
> When this creature enters, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

The engine says it looks for: `graveyard-ability`

**P163a** — for `graveyard-ability` the engine would bring:
**Proven Combatant** {U} — Creature — Human Warrior 1/1
> Eternalize {4}{U}{U} ({4}{U}{U}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Human Warrior with no mana cost. Eternalize only as a sorcery.)

**P163b** — for `graveyard-ability` the engine would bring:
**Summons of Saruman** {X}{U}{R} — Sorcery
> Amass Orcs X. Mill X cards. You may cast an instant or sorcery spell with mana value X or less from among them without paying its mana cost. (To amass Orcs X, put X +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)
> Flashback—{3}{U}{R}, Exile X cards from your graveyard.

---

### C164
**Legion's Initiative** {R}{W} — Enchantment
> Red creatures you control get +1/+0.
> White creatures you control get +0/+1.
> {R}{W}, Exile this enchantment: Exile all creatures you control. At the beginning of the next combat, return those cards to the battlefield under their owner's control and those creatures gain haste until end of turn.

The engine says it looks for: `etb`

**P164a** — for `etb` the engine would bring:
**Sanguine Glorifier** {3}{W} — Creature — Vampire Cleric 3/3
> When this creature enters, put a +1/+1 counter on another target Vampire you control.

**P164b** — for `etb` the engine would bring:
**Biblioplex Tomekeeper** {4} — Artifact Creature — Construct 3/4
> When this creature enters, choose up to one —
> • Target creature becomes prepared. (Only creatures with prepare spells can become prepared.)
> • Target creature becomes unprepared.

---

### C165
**Cori-Steel Cutter** {1}{R} — Artifact — Equipment
> Equipped creature gets +1/+1 and has trample and haste.
> Flurry — Whenever you cast your second spell each turn, create a 1/1 white Monk creature token with prowess. You may attach this Equipment to it. (Whenever you cast a noncreature spell, the token gets +1/+1 until end of turn.)
> Equip {1}{R}

The engine says it looks for: `second-spell`, `spells`

**P165a** — for `spells` the engine would bring:
**Puncture Bolt** {1}{R} — Instant
> Puncture Bolt deals 1 damage to target creature. Put a -1/-1 counter on that creature.

**P165b** — for `spells` the engine would bring:
**Arcane Infusion** {U}{R} — Instant
> Look at the top four cards of your library. You may reveal an instant or sorcery card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
> Flashback {3}{U}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P165c** — for `second-spell` the engine would bring:
**Shivan Fire** {R} — Instant
> Kicker {4} (You may pay an additional {4} as you cast this spell.)
> Shivan Fire deals 2 damage to target creature. If this spell was kicked, it deals 4 damage instead.

**P165d** — for `second-spell` the engine would bring:
**Double Cleave** {1}{R/W} — Instant
> Target creature gains double strike until end of turn. (It deals both first-strike and regular combat damage.)

---

### C166
**Sosuke, Son of Seshiro** {2}{G}{G} — Legendary Creature — Snake Warrior 3/4
> Other Snake creatures you control get +1/+0.
> Whenever a Warrior you control deals combat damage to a creature, destroy that creature at end of combat.

The engine says it looks for: `tribe-snake|warrior`, `tribe-warrior`, `tribe-snake`

**P166a** — for `tribe-snake|warrior` the engine would bring:
**The Boulder, Ready to Rumble** {3}{G} — Legendary Creature — Human Warrior Performer 4/4
> Whenever The Boulder attacks, earthbend X, where X is the number of creatures you control with power 4 or greater. (Target land you control becomes a 0/0 creature with haste that's still a land. Put X +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

**P166b** — for `tribe-snake|warrior` the engine would bring:
**Deepwood Denizen** {2}{G} — Creature — Elf Warrior 3/2
> Vigilance (Attacking doesn't cause this creature to tap.)
> {5}{G}, {T}: Draw a card. This ability costs {1} less to activate for each +1/+1 counter on creatures you control.

**P166c** — for `tribe-snake` the engine would bring:
**Fang of Shigeki** {G} — Enchantment Creature — Snake Ninja 1/1
> Deathtouch

**P166d** — for `tribe-snake` the engine would bring:
**Matsu-Tribe Decoy** {2}{G} — Creature — Snake Warrior 1/3
> {2}{G}: Target creature blocks this creature this turn if able.
> Whenever this creature deals combat damage to a creature, tap that creature and it doesn't untap during its controller's next untap step.

**P166e** — for `tribe-warrior` the engine would bring:
**Saruli Gatekeepers** {3}{G} — Creature — Elf Warrior 2/4
> When this creature enters, if you control two or more Gates, you gain 7 life.

**P166f** — for `tribe-warrior` the engine would bring:
**Ahn-Crop Champion** {2}{G}{W} — Creature — Human Warrior 4/4
> You may exert this creature as it attacks. When you do, untap all other creatures you control. (An exerted creature won't untap during your next untap step.)

---

### C167
**Tide Skimmer** {3}{U} — Creature — Drake 2/3
> Flying
> Whenever you attack with two or more creatures with flying, draw a card.

The engine says it looks for: `fliers`

**P167a** — for `fliers` the engine would bring:
**Rainbow Crow** {3}{U} — Creature — Bird 2/2
> Flying
> {1}: This creature becomes the color of your choice until end of turn.

**P167b** — for `fliers` the engine would bring:
**Talas Scout** {1}{U} — Creature — Human Pirate Scout 1/2
> Flying

---

### C168
**Necromancer's Magemark** {2}{B} — Enchantment — Aura
> Enchant creature
> Creatures you control that are enchanted get +1/+1.
> If a creature you control that's enchanted would die, return it to its owner's hand instead.

The engine says it looks for: `enchantments`, `auras`

**P168a** — for `enchantments` the engine would bring:
**Corrupted Zendikon** {1}{B} — Enchantment — Aura
> Enchant land
> Enchanted land is a 3/3 black Ooze creature. It's still a land.
> When enchanted land dies, return that card to its owner's hand.

**P168b** — for `enchantments` the engine would bring:
**Tribute to Horobi // Echo of Death's Wail** {1}{B} — Enchantment — Saga // Enchantment Creature — Spirit
> (As this Saga enters and after your draw step, add a lore counter.)
> I, II — Each opponent creates a 1/1 black Rat Rogue creature token.
> III — Exile this Saga, then return it to the battlefield transformed under your control. // Flying, haste
> When this creature enters, gain control of all Rat tokens.
> Whenever this creature attacks, you may sacrifice another creature. If you do, draw a card.

**P168c** — for `auras` the engine would bring:
**Changing Loyalty** {1}{B} — Enchantment — Aura
> Flash
> Replicate {2} (When you cast this spell, copy it for each time you paid its replicate cost. You may choose new targets for the copies. Copies become tokens.)
> Enchant creature
> When enchanted creature dies, return it to the battlefield under your control.

**P168d** — for `auras` the engine would bring:
**Oni Possession** {2}{B} — Enchantment — Aura
> Enchant creature
> At the beginning of your upkeep, sacrifice a creature.
> Enchanted creature gets +3/+3 and has trample.
> Enchanted creature is a Demon Spirit.

---

### C169
**Wizened Cenn** {W}{W} — Creature — Kithkin Cleric 2/2
> Other Kithkin creatures you control get +1/+1.

The engine says it looks for: `tribe-kithkin`

**P169a** — for `tribe-kithkin` the engine would bring:
**Militia's Pride** {1}{W} — Kindred Enchantment — Kithkin
> Whenever a nontoken creature you control attacks, you may pay {W}. If you do, create a 1/1 white Kithkin Soldier creature token that's tapped and attacking.

**P169b** — for `tribe-kithkin` the engine would bring:
**Crib Swap** {2}{W} — Kindred Instant — Shapeshifter
> Changeling (This card is every creature type.)
> Exile target creature. Its controller creates a 1/1 colorless Shapeshifter creature token with changeling.

---

### C170
**Titans' Nest** {1}{B}{G}{U} — Enchantment
> At the beginning of your upkeep, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)
> Exile a card from your graveyard: Add {C}. Spend this mana only to cast a spell that's one or more colors without {X} in its mana cost.

The engine says it looks for: `graveyard`, `mill`, `graveyard-ability`

**P170a** — for `graveyard-ability` the engine would bring:
**Council's Deliberation** {1}{U} — Instant
> Draw a card.
> Whenever you scry, if you control an Island, you may exile this card from your graveyard. If you do, draw a card.

**P170b** — for `graveyard-ability` the engine would bring:
**Rotting Rats** {1}{B} — Creature — Zombie Rat 1/1
> When this creature enters, each player discards a card.
> Unearth {1}{B} ({1}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P170c** — for `graveyard` the engine would bring:
**Mirrorshell Crab** {5}{U}{U} — Artifact Creature — Crab 5/7
> Ward {3} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {3}.)
> Channel — {2}{U}, Discard this card: Counter target spell or ability unless its controller pays {3}.

**P170d** — for `graveyard` the engine would bring:
**Kolaghan's Command** {1}{B}{R} — Instant
> Choose two —
> • Return target creature card from your graveyard to your hand.
> • Target player discards a card.
> • Destroy target artifact.
> • Kolaghan's Command deals 2 damage to any target.

**P170e** — for `mill` the engine would bring:
**Persistent Petitioners** {1}{U} — Creature — Human Advisor 1/3
> {1}, {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> Tap four untapped Advisors you control: Target player mills twelve cards.
> A deck can have any number of cards named Persistent Petitioners.

**P170f** — for `mill` the engine would bring:
**Platypus-Bear** {1}{G/U} — Creature — Platypus Bear 2/3
> Defender
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)
> As long as there is a Lesson card in your graveyard, this creature can attack as though it didn't have defender.
