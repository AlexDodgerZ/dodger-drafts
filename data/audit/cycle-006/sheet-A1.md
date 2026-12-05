# Pairing audit cycle-006, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-006/A1.txt.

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

### C021
**Maze Glider** {5}{U} — Creature — Elemental 3/5
> Flying
> Multicolored creatures you control have flying.

The engine says it looks for: `saboteur`, `gold`

**P021a** — for `gold` the engine would bring:
**Species Gorger** {3}{G}{U} — Creature — Frog Beast 6/6
> At the beginning of your upkeep, return a creature you control to its owner's hand.

**P021b** — for `gold` the engine would bring:
**Abandon Attachments** {1}{U/R} — Instant — Lesson
> You may discard a card. If you do, draw two cards.

**P021c** — for `saboteur` the engine would bring:
**Mischievous Catgeist // Catlike Curiosity** {1}{U} — Creature — Cat Spirit // Enchantment — Aura 1/1
> Whenever this creature deals combat damage to a player, draw a card.
> Disturb {2}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Enchanted creature has "Whenever this creature deals combat damage to a player, draw a card."
> If Catlike Curiosity would be put into a graveyard from anywhere, exile it instead.

**P021d** — for `saboteur` the engine would bring:
**Shriekgeist** {1}{U} — Creature — Spirit 1/1
> Flying
> Whenever this creature deals combat damage to a player, that player mills two cards.

---

### C022
**Arwen, Mortal Queen** {1}{G}{W} — Legendary Creature — Elf Noble 2/2
> Arwen enters with an indestructible counter on her.
> {1}, Remove an indestructible counter from Arwen: Another target creature gains indestructible until end of turn. Put a +1/+1 counter and a lifelink counter on that creature and a +1/+1 counter and a lifelink counter on Arwen.

The engine says it looks for: `proliferate`

**P022a** — for `proliferate` the engine would bring:
**Martyr for the Cause** {1}{W} — Creature — Human Soldier 2/2
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P022b** — for `proliferate` the engine would bring:
**Ezuri, Stalker of Spheres** {2}{G}{U} — Legendary Creature — Phyrexian Elf Warrior 3/3
> When Ezuri enters, you may pay {3}. If you do, proliferate twice.
> Whenever you proliferate, draw a card.

---

### C023
**Brightglass Gearhulk** {G}{G}{W}{W} — Artifact Creature — Construct 4/4
> First strike, trample
> When this creature enters, you may search your library for up to two artifact, creature, and/or enchantment cards with mana value 1 or less, reveal them, put them into your hand, then shuffle.

The engine says it looks for: `has:creature+mv<=1`, `has:artifact+mv<=1`, `has:enchantment+mv<=1`

**P023a** — for `has:creature+mv<=1` the engine would bring:
**Big Bertha** {X}{G} — Legendary Creature — Mutant Hero 1/1
> Vigilance
> Big Bertha enters with X +1/+1 counters on her.
> {1}{G}, {T}: Put a +1/+1 counter on Big Bertha.

**P023b** — for `has:creature+mv<=1` the engine would bring:
**Child of Thorns** {G} — Creature — Spirit 1/1
> Sacrifice this creature: Target creature gets +1/+1 until end of turn.

**P023c** — for `has:artifact+mv<=1` the engine would bring:
**Bronze Cudgels** {1} — Artifact — Equipment
> {2}: Until end of turn, equipped creature gets +X/+0, where X is the number of times this ability has resolved this turn.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P023d** — for `has:artifact+mv<=1` the engine would bring:
**Hedron Blade** {1} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Whenever equipped creature becomes blocked by one or more colorless creatures, it gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy it.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P023e** — for `has:enchantment+mv<=1` the engine would bring:
**War Dance** {G} — Enchantment
> At the beginning of your upkeep, you may put a verse counter on this enchantment.
> Sacrifice this enchantment: Target creature gets +X/+X until end of turn, where X is the number of verse counters on this enchantment.

**P023f** — for `has:enchantment+mv<=1` the engine would bring:
**Vineweft** {G} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1.
> {4}{G}: Return this card from your graveyard to your hand.

---

### C024
**Storyteller Pixie** {3}{U} — Creature — Faerie Wizard 3/3
> Flying
> Whenever you cast an Adventure spell, draw a card.

The engine says it looks for: `adventure`

**P024a** — for `adventure` the engine would bring:
**Frolicking Familiar // Blow Off Steam** {2}{U} // {R} — Creature — Otter Wizard // Instant — Adventure 2/2
> Flying
> Whenever you cast an instant or sorcery spell, this creature gets +1/+1 until end of turn. // Blow Off Steam deals 1 damage to any target. (Then exile this card. You may cast the creature later from exile.)

**P024b** — for `adventure` the engine would bring:
**Most Decrepit Old Bird // Speak Secrets** {U} // {1}{U} — Creature — Bird // Sorcery — Adventure 1/1
> Flying
> Threshold — This creature gets +1/+1 as long as there are seven or more cards in your graveyard. // Mill four cards, then put an instant or sorcery card from among them into your hand.

---

### C025
**Skullport Merchant** {2}{B} — Creature — Dwarf Citizen 1/4
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> {1}{B}, Sacrifice another creature or a Treasure: Draw a card.

The engine says it looks for: `sacrifice`, `death-trigger`

**P025a** — for `sacrifice` the engine would bring:
**Soul Search** {W}{B} — Sorcery
> Target opponent reveals their hand. You choose a nonland card from it. Exile that card. If the card's mana value is 1 or less, create a 1/1 white and black Spirit creature token with flying.

**P025b** — for `sacrifice` the engine would bring:
**Soul Foundry** {4} — Artifact
> Imprint — When this artifact enters, you may exile a creature card from your hand.
> {X}, {T}: Create a token that's a copy of the exiled card. X is the mana value of that card.

**P025c** — for `death-trigger` the engine would bring:
**Gollum, Patient Plotter** {1}{B} — Legendary Creature — Halfling Horror 3/1
> When Gollum leaves the battlefield, the Ring tempts you.
> {B}, Sacrifice a creature: Return this card from your graveyard to your hand. Activate only as a sorcery.

**P025d** — for `death-trigger` the engine would bring:
**Screeching Buzzard** {3}{B} — Creature — Bird 2/2
> Flying
> When this creature dies, each opponent discards a card.

---

### C026
**Tempered Sliver** {2}{G} — Creature — Sliver 2/2
> Sliver creatures you control have "Whenever this creature deals combat damage to a player, put a +1/+1 counter on it."

The engine says it looks for: `tribe-sliver`

**P026a** — for `tribe-sliver` the engine would bring:
**Arachnoform** {1}{G} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2, has reach, and is every creature type.

**P026b** — for `tribe-sliver` the engine would bring:
**Masked Vandal** {1}{G} — Creature — Shapeshifter 1/3
> Changeling (This card is every creature type.)
> When this creature enters, you may exile a creature card from your graveyard. If you do, exile target artifact or enchantment an opponent controls.

---

### C027
**Blood Bairn** {2}{B} — Creature — Vampire 2/2
> Sacrifice another creature: This creature gets +2/+2 until end of turn.

The engine says it looks for: `sacrifice`, `death-trigger`

**P027a** — for `sacrifice` the engine would bring:
**Birthing Boughs** {3} — Artifact
> {4}, {T}: Create a 2/2 colorless Shapeshifter creature token with changeling. (It is every creature type.)

**P027b** — for `sacrifice` the engine would bring:
**Violet Pall** {4}{B} — Kindred Instant — Faerie
> Destroy target nonblack creature. Create a 1/1 black Faerie Rogue creature token with flying.

**P027c** — for `death-trigger` the engine would bring:
**Sadistic Augermage** {2}{B} — Creature — Human Wizard 3/1
> When this creature dies, each player puts a card from their hand on top of their library.

**P027d** — for `death-trigger` the engine would bring:
**Magic Pot** {3} — Artifact Creature — Goblin Construct 1/4
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> {2}, {T}: Exile target card from a graveyard.

---

### C028
**Dying Wail** {1}{B} — Enchantment — Aura
> Enchant creature
> When enchanted creature dies, target player discards two cards.

The engine says it looks for: `sac-outlet`

**P028a** — for `sac-outlet` the engine would bring:
**Faunsbane Troll** {2}{B}{G} — Creature — Troll 4/4
> When this creature enters, create a Monster Role token attached to it. (Enchanted creature gets +1/+1 and has trample.)
> {1}, Sacrifice an Aura attached to this creature: This creature fights target creature you don't control. If that creature would die this turn, exile it instead. Activate only as a sorcery.

**P028b** — for `sac-outlet` the engine would bring:
**Whisper, Blood Liturgist** {3}{B} — Legendary Creature — Human Cleric 2/2
> {T}, Sacrifice two creatures: Return target creature card from your graveyard to the battlefield.

---

### C029
**Glorious Enforcer** {5}{W}{W} — Creature — Angel 5/5
> Flying, lifelink
> At the beginning of each combat, if you have more life than an opponent, this creature gains double strike until end of turn.

The engine says it looks for: `lifegain`

**P029a** — for `lifegain` the engine would bring:
**Flight-Deck Coordinator** {2}{W} — Creature — Human Soldier 3/3
> At the beginning of your end step, if you control two or more tapped creatures, you gain 2 life.

**P029b** — for `lifegain` the engine would bring:
**Hardened Academic** {R}{W} — Creature — Bird Cleric 2/1
> Flying, haste
> Discard a card: This creature gains lifelink until end of turn.
> Whenever one or more cards leave your graveyard, put a +1/+1 counter on target creature you control.

---

### C030
**Citanul Stalwart** {G} — Creature — Elf Druid Soldier 1/1
> {T}, Tap an untapped artifact or creature you control: Add one mana of any color.

The engine says it looks for: `tokens`, `artifacts`

**P030a** — for `tokens` the engine would bring:
**Turtle Blimp** {5} — Artifact — Vehicle 3/4
> Flying
> When this Vehicle enters, create a 2/2 red Mutant creature token.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P030b** — for `tokens` the engine would bring:
**Wolfbriar Elemental** {2}{G}{G} — Creature — Elemental 4/4
> Multikicker {G} (You may pay an additional {G} any number of times as you cast this spell.)
> When this creature enters, create a 2/2 green Wolf creature token for each time it was kicked.

**P030c** — for `artifacts` the engine would bring:
**Summoner's Grimoire** {3}{G} — Artifact — Book Equipment
> Job select
> Equipped creature is a Shaman in addition to its other types and has "Whenever this creature attacks, you may put a creature card from your hand onto the battlefield. If that card is an enchantment card, it enters tapped and attacking."
> Abraxas — Equip {3}

**P030d** — for `artifacts` the engine would bring:
**Relic Axe** {2} — Artifact — Equipment
> When this Equipment enters, attach it to target creature you control.
> Equipped creature gets +1/+1. If it's a Warrior, it gets +2/+1 instead.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C031
**Way of the Deathbringer** {2}{B} — Legendary Enchantment
> When Way of the Deathbringer enters, empower Jace 5. (Put five loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
> Planeswalkers you control have "[−2]: You may sacrifice a creature. If you do, create a 4/4 green Beast creature token with trample."

The engine says it looks for: `sacrifice`, `planeswalkers`

**P031a** — for `planeswalkers` the engine would bring:
**Kaito, Dancing Shadow** {2}{U}{B} — Legendary Planeswalker — Kaito
> Whenever one or more creatures you control deal combat damage to a player, you may return one of them to its owner's hand. If you do, you may activate loyalty abilities of Kaito twice this turn rather than only once.
> +1: Up to one target creature can't attack or block until your next turn.
> 0: Draw a card.
> −2: Create a 2/2 colorless Drone artifact creature token with deathtouch and "When this token leaves the battlefield, each opponent loses 2 life and you gain 2 life."

**P031b** — for `planeswalkers` the engine would bring:
**Ob Nixilis Reignited** {3}{B}{B} — Legendary Planeswalker — Nixilis
> +1: You draw a card and you lose 1 life.
> −3: Destroy target creature.
> −8: Target opponent gets an emblem with "Whenever a player draws a card, you lose 2 life."

**P031c** — for `sacrifice` the engine would bring:
**The Final Days** {2}{B}{B} — Sorcery
> Create two tapped 2/2 black Horror creature tokens. If this spell was cast from a graveyard, instead create X of those tokens, where X is the number of creature cards in your graveyard.
> Flashback {4}{B}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P031d** — for `sacrifice` the engine would bring:
**Debtors' Transport** {5}{B} — Creature — Thrull 5/3
> Afterlife 2 (When this creature dies, create two 1/1 white and black Spirit creature tokens with flying.)

---

### C032
**Windcrag Siege** {1}{R}{W} — Enchantment
> As this enchantment enters, choose Mardu or Jeskai.
> • Mardu — If a creature attacking causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.
> • Jeskai — At the beginning of your upkeep, create a 1/1 red Goblin creature token. It gains lifelink and haste until end of turn.

The engine says it looks for: `attack-trigger`

**P032a** — for `attack-trigger` the engine would bring:
**Inspiring Unicorn** {2}{W}{W} — Creature — Unicorn 2/2
> Whenever this creature attacks, creatures you control get +1/+1 until end of turn.

**P032b** — for `attack-trigger` the engine would bring:
**Falconer Adept** {3}{W} — Creature — Human Soldier 2/3
> Whenever this creature attacks, create a 1/1 white Bird creature token with flying that's tapped and attacking.

---

### C033
**Efficient Construction** {3}{U} — Enchantment
> Whenever you cast an artifact spell, create a 1/1 colorless Thopter artifact creature token with flying.

The engine says it looks for: `artifacts`

**P033a** — for `artifacts` the engine would bring:
**Sleek Schooner** {3} — Artifact — Vehicle 4/3
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P033b** — for `artifacts` the engine would bring:
**Steel Dromedary** {3} — Artifact Creature — Camel 2/2
> This creature enters tapped with two +1/+1 counters on it.
> This creature doesn't untap during your untap step if it has a +1/+1 counter on it.
> At the beginning of combat on your turn, you may move a +1/+1 counter from this creature onto target creature.

---

### C034
**Leap of Faith** {2}{W} — Instant
> Target creature gains flying until end of turn. Prevent all damage that would be dealt to that creature this turn.

The engine says it looks for: `saboteur`

**P034a** — for `saboteur` the engine would bring:
**Snooping Page** {1}{W}{B} — Creature — Human Cleric 2/3
> Repartee — Whenever you cast an instant or sorcery spell that targets a creature, this creature can't be blocked this turn.
> Whenever this creature deals combat damage to a player, you draw a card and lose 1 life.

**P034b** — for `saboteur` the engine would bring:
**Ferropede** {3} — Artifact Creature — Insect 1/1
> This creature can't be blocked.
> Whenever this creature deals combat damage to a player, you may remove a counter from target permanent.

---

### C035
**Mathise, Surge Channeler** {2}{U} — Legendary Creature — Human Elf Shaman Sorcerer 1/1
> Whenever you cast an instant or sorcery spell with mana value 3 or greater, roll a d20.
> 1-9 | Each player draws a card.
> 10-19 | You draw a card.
> 20 | Copy that spell. You may choose new targets for the copy.

The engine says it looks for: `spells`

**P035a** — for `spells` the engine would bring:
**Dream Cache** {2}{U} — Sorcery
> Draw three cards, then put two cards from your hand both on top of your library or both on the bottom of your library.

**P035b** — for `spells` the engine would bring:
**Reason // Believe** {U} // {4}{G} — Sorcery // Sorcery
> Scry 3. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Look at the top card of your library. You may put it onto the battlefield if it's a creature card. If you don't, put it into your hand.

---

### C036
**Aclazotz, Deepest Betrayal // Temple of the Dead** {3}{B}{B} — Legendary Creature — Bat God // Land 4/4
> Flying, lifelink
> Whenever Aclazotz attacks, each opponent discards a card. For each opponent who can't, you draw a card.
> Whenever an opponent discards a land card, create a 1/1 black Bat creature token with flying.
> When Aclazotz dies, return it to the battlefield tapped and transformed under its owner's control. // (Transforms from Aclazotz, Deepest Betrayal.)
> {T}: Add {B}.
> {2}{B}, {T}: Transform this land. Activate only if a player has one or fewer cards in hand and only as a sorcery.

The engine says it looks for: `sac-outlet`, `opp-discard`

**P036a** — for `opp-discard` the engine would bring:
**Pilfering Imp** {B} — Creature — Imp 1/1
> Flying
> {1}{B}, {T}, Sacrifice this creature: Target opponent reveals their hand. You choose a nonland card from it. That player discards that card. Activate only as a sorcery.

**P036b** — for `opp-discard` the engine would bring:
**Mindwhip Sliver** {2}{B} — Creature — Sliver 2/2
> All Slivers have "{2}, Sacrifice this permanent: Target player discards a card at random. Activate only as a sorcery."

**P036c** — for `sac-outlet` the engine would bring:
**Phyrexian Ghoul** {2}{B} — Creature — Phyrexian Zombie 2/2
> Sacrifice a creature: This creature gets +2/+2 until end of turn.

**P036d** — for `sac-outlet` the engine would bring:
**Devouring Swarm** {1}{B}{B} — Creature — Insect 2/1
> Flying
> Sacrifice a creature: This creature gets +1/+1 until end of turn.

---

### C037
**Torrent of Souls** {4}{B/R} — Sorcery
> Return up to one target creature card from your graveyard to the battlefield if {B} was spent to cast this spell. Creatures target player controls get +2/+0 and gain haste until end of turn if {R} was spent to cast this spell. (Do both if {B}{R} was spent.)

The engine says it looks for: `graveyard`, `mill`, `discard`

**P037a** — for `mill` the engine would bring:
**Coerced Confession** {4}{U/B} — Sorcery
> Target player mills four cards. You draw a card for each creature card put into their graveyard this way.

**P037b** — for `mill` the engine would bring:
**Wick's Patrol** {4}{B}{B} — Creature — Rat Warlock 5/3
> When this creature enters, mill three cards. When you do, target creature an opponent controls gets -X/-X until end of turn, where X is the greatest mana value among cards in your graveyard.

**P037c** — for `graveyard` the engine would bring:
**Sonic Shrieker** {2}{R}{W}{B} — Creature — Dragon 4/4
> Flying
> When this creature enters, it deals 2 damage to any target and you gain 2 life. If a player is dealt damage this way, they discard a card.

**P037d** — for `graveyard` the engine would bring:
**Old Rutstein** {1}{B}{G} — Legendary Creature — Human Peasant 1/4
> When Old Rutstein enters and at the beginning of your upkeep, mill a card. If a land card is milled this way, create a Treasure token. If a creature card is milled this way, create a 1/1 green Insect creature token. If a noncreature, nonland card is milled this way, create a Blood token.

**P037e** — for `discard` the engine would bring:
**Zog, Triceraton Castaway** {4}{R} — Legendary Creature — Dinosaur Soldier 5/4
> Reach, trample
> When Zog enters, target creature can't block this turn.
> Mountaincycling {2} ({2}, Discard this card: Search your library for a Mountain card, reveal it, put it into your hand, then shuffle.)

**P037f** — for `discard` the engine would bring:
**Sunset Saboteur** {1}{B} — Creature — Human Rogue 4/1
> Menace
> Ward—Discard a card.
> Whenever this creature attacks, put a +1/+1 counter on target creature an opponent controls.

---

### C038
**Mimeoplasm, Revered One** {X}{B}{G}{U} — Legendary Creature — Ooze 0/0
> As Mimeoplasm enters, exile up to X creature cards from your graveyard. It enters with three +1/+1 counters on it for each creature card exiled this way.
> {2}: Mimeoplasm becomes a copy of target creature card exiled with it, except it's 0/0 and has this ability.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P038a** — for `graveyard` the engine would bring:
**Mind Drill Assailant** {2}{U/B}{U/B} — Creature — Rat Warlock 2/5
> Threshold — As long as there are seven or more cards in your graveyard, this creature gets +3/+0.
> {2}{U/B}: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P038b** — for `graveyard` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P038c** — for `discard` the engine would bring:
**Mystic Meditation** {3}{U} — Sorcery
> Draw three cards. Then discard two cards unless you discard a creature card.

**P038d** — for `discard` the engine would bring:
**Transcendent Archaic** {7} — Creature — Avatar 6/6
> Vigilance
> Converge — When this creature enters, you may draw X cards, where X is the number of colors of mana spent to cast this spell. If you draw one or more cards this way, discard two cards.

**P038e** — for `mill` the engine would bring:
**Dread Summons** {X}{B}{B} — Sorcery
> Each player mills X cards. For each creature card put into a graveyard this way, you create a tapped 2/2 black Zombie creature token. (To mill a card, a player puts the top card of their library into their graveyard.)

**P038f** — for `mill` the engine would bring:
**Invasion of Amonkhet // Lazotep Convert** {1}{U}{B} — Battle — Siege // Creature — Zombie
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, each player mills three cards, then each opponent discards a card and you draw a card. (To mill three cards, a player puts the top three cards of their library into their graveyard.) // You may have this creature enter as a copy of any creature card in a graveyard, except it's a 4/4 black Zombie in addition to its other colors and types.

---

### C039
**Shipwreck Sifters** {1}{U} — Creature — Spirit 1/2
> When this creature enters, draw a card, then discard a card.
> Whenever you discard a Spirit card or a card with disturb, put a +1/+1 counter on this creature.

The engine says it looks for: `tribe-spirit`, `graveyard-ability`

**P039a** — for `tribe-spirit` the engine would bring:
**Brine Comber // Brinebound Gift** {1}{W}{U} — Creature — Spirit // Enchantment — Aura 1/1
> Whenever this creature enters or becomes the target of an Aura spell, create a 1/1 white Spirit creature token with flying.
> Disturb {W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Whenever this Aura enters or enchanted creature becomes the target of an Aura spell, create a 1/1 white Spirit creature token with flying.
> If this Aura would be put into a graveyard from anywhere, exile it instead.

**P039b** — for `tribe-spirit` the engine would bring:
**Stormrider Spirit** {4}{U} — Creature — Spirit 3/3
> Flash
> Flying

**P039c** — for `graveyard-ability` the engine would bring:
**Deep Analysis** {3}{U} — Sorcery
> Target player draws two cards.
> Flashback—{1}{U}, Pay 3 life. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P039d** — for `graveyard-ability` the engine would bring:
**Champion of Wits** {2}{U} — Creature — Snake Wizard 2/1
> When this creature enters, you may draw cards equal to its power. If you do, discard two cards.
> Eternalize {5}{U}{U} ({5}{U}{U}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Snake Wizard with no mana cost. Eternalize only as a sorcery.)

---

### C040
**Blood Operative** {1}{B}{B} — Creature — Vampire Assassin 3/1
> Lifelink
> When this creature enters, you may exile target card from a graveyard.
> Whenever you surveil, if this card is in your graveyard, you may pay 3 life. If you do, return this card to your hand.

The engine says it looks for: `discard`, `mill`, `scry`

**P040a** — for `scry` the engine would bring:
**Consuming Ashes** {2}{B}{B} — Instant
> Exile target creature. If it had mana value 3 or less, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P040b** — for `scry` the engine would bring:
**Cruel Truths** {3}{B} — Instant
> Surveil 2, then draw two cards. You lose 2 life. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P040c** — for `discard` the engine would bring:
**Unearth** {B} — Sorcery
> Return target creature card with mana value 3 or less from your graveyard to the battlefield.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P040d** — for `discard` the engine would bring:
**Undead Gladiator** {1}{B}{B} — Creature — Zombie Barbarian 3/1
> {1}{B}, Discard a card: Return this card from your graveyard to your hand. Activate only during your upkeep.
> Cycling {1}{B} ({1}{B}, Discard this card: Draw a card.)

**P040e** — for `mill` the engine would bring:
**Returned Centaur** {3}{B} — Creature — Zombie Centaur 2/4
> When this creature enters, target player mills four cards.

**P040f** — for `mill` the engine would bring:
**Tribune of Rot** {1}{B/G}{B/G} — Creature — Elf Shaman 3/3
> Whenever this creature attacks, mill two cards. For each creature card milled this way, create a 1/1 green Saproling creature token.

---

### C041
**Bello, Bard of the Brambles** {1}{R}{G} — Legendary Creature — Raccoon Bard 3/3
> During your turn, each non-Equipment artifact and non-Aura enchantment you control with mana value 4 or greater is a 4/4 Elemental creature in addition to its other types and has indestructible, haste, and "Whenever this creature deals combat damage to a player, draw a card."

The engine says it looks for: `artifacts`, `enchantments`

**P041a** — for `enchantments` the engine would bring:
**Sanctum of Shattered Heights** {2}{R} — Legendary Enchantment — Shrine
> {1}, Discard a land card or Shrine card: Sanctum of Shattered Heights deals X damage to target creature or planeswalker, where X is the number of Shrines you control.

**P041b** — for `enchantments` the engine would bring:
**Venomous Fangs** {2}{G} — Enchantment — Aura
> Enchant creature
> Whenever enchanted creature deals damage to a creature, destroy the other creature.

**P041c** — for `artifacts` the engine would bring:
**Team Pennant** {1} — Artifact — Equipment
> Equipped creature gets +1/+1 and has vigilance and trample.
> Equip creature token {1}
> Equip {3}

**P041d** — for `artifacts` the engine would bring:
**Acorn Catapult** {4} — Artifact
> {1}, {T}: This artifact deals 1 damage to any target. That permanent's controller or that player creates a 1/1 green Squirrel creature token.

---

### C042
**Alex Wilder, Runaway** {1}{R} — Legendary Creature — Human Hero Villain 1/3
> Whenever Alex Wilder or another creature you control enters, if you cast it from anywhere other than your hand, it gets +2/+0 and gains haste until end of turn.
> Escape—{2}{R}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

The engine says it looks for: `adventure`, `discard`, `mill`, `cast-from-exile`, `graveyard-ability`

**P042a** — for `adventure` the engine would bring:
**Imodane's Recruiter // Train Troops** {2}{R} // {4}{W} — Creature — Human Knight // Sorcery — Adventure 2/2
> When this creature enters, creatures you control get +1/+0 and gain haste until end of turn. // Create two 2/2 white Knight creature tokens with vigilance. (Then exile this card. You may cast the creature later from exile.)

**P042b** — for `adventure` the engine would bring:
**Embereth Shieldbreaker // Battle Display** {1}{R} // {R} — Creature — Human Knight // Sorcery — Adventure 2/1
>  // Destroy target artifact. (Then exile this card. You may cast the creature later from exile.)

**P042c** — for `graveyard-ability` the engine would bring:
**Electro's Bolt** {2}{R} — Sorcery
> Electro's Bolt deals 4 damage to target creature.
> Mayhem {1}{R} (You may cast this card from your graveyard for {1}{R} if you discarded it this turn. Timing rules still apply.)

**P042d** — for `graveyard-ability` the engine would bring:
**Anathemancer** {1}{B}{R} — Creature — Zombie Wizard 2/2
> When this creature enters, it deals damage to target player equal to the number of nonbasic lands that player controls.
> Unearth {5}{B}{R} ({5}{B}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P042e** — for `mill` the engine would bring:
**Combustible Gearhulk** {4}{R}{R} — Artifact Creature — Construct 6/6
> First strike
> When this creature enters, target opponent may have you draw three cards. If the player doesn't, you mill three cards, then this creature deals damage to that player equal to the total mana value of those cards.

**P042f** — for `mill` the engine would bring:
**Lorehold Excavation** {R}{W} — Enchantment
> At the beginning of your end step, mill a card. If a land card was milled this way, you gain 1 life. Otherwise, this enchantment deals 1 damage to each opponent. (To mill a card, put the top card of your library into your graveyard.)
> {5}, Exile a creature card from your graveyard: Create a tapped 3/2 red and white Spirit creature token.

---

### C043
**Flesh Carver** {2}{B} — Creature — Human Wizard 2/2
> Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
> {1}{B}, Sacrifice another creature: Put two +1/+1 counters on this creature.
> When this creature dies, create an X/X black Horror creature token, where X is this creature's power.

The engine says it looks for: `sacrifice`, `death-trigger`, `sac-outlet`, `tokens`

**P043a** — for `sacrifice` the engine would bring:
**Primordial Gnawer** {4}{B} — Creature — Insect Horror 5/2
> When this creature dies, discover 3. (Exile cards from the top of your library until you exile a nonland card with mana value 3 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

**P043b** — for `sacrifice` the engine would bring:
**Nested Ghoul** {3}{B}{B} — Creature — Phyrexian Zombie Warrior 4/2
> Whenever a source deals damage to this creature, create a 2/2 black Phyrexian Zombie creature token.

**P043c** — for `death-trigger` the engine would bring:
**Grixis Sojourners** {1}{U}{B}{R} — Creature — Zombie Ogre 4/3
> When you cycle this card and when this creature dies, you may exile target card from a graveyard.
> Cycling {2}{B} ({2}{B}, Discard this card: Draw a card.)

**P043d** — for `death-trigger` the engine would bring:
**The Balrog, Durin's Bane** {5}{B}{R} — Legendary Creature — Avatar Demon 7/5
> This spell costs {1} less to cast for each permanent sacrificed this turn.
> Haste
> The Balrog can't be blocked except by legendary creatures.
> When The Balrog dies, destroy target artifact or creature an opponent controls.

**P043e** — for `sac-outlet` the engine would bring:
**Cirith Ungol Patrol** {4}{B} — Creature — Orc Soldier 4/5
> {1}, {T}, Sacrifice another creature: Draw a card, then create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P043f** — for `sac-outlet` the engine would bring:
**Legion Vanguard** {1}{B} — Creature — Vampire Soldier 2/2
> {1}, Sacrifice another creature: This creature explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

---

### C044
**Ob Nixilis, the Adversary** {1}{B}{R} — Legendary Planeswalker — Nixilis
> Casualty X. The copy isn't legendary and has starting loyalty X. (As you cast this spell, you may sacrifice a creature with power X. When you do, copy this spell. The copy becomes a token.)
> +1: Each opponent loses 2 life unless they discard a card. If you control a Demon or Devil, you gain 2 life.
> −2: Create a 1/1 red Devil creature token with "When this token dies, it deals 1 damage to any target."
> −7: Target player draws seven cards and loses 7 life.

The engine says it looks for: `sacrifice`

**P044a** — for `sacrifice` the engine would bring:
**Sizzling Changeling** {2}{R} — Creature — Shapeshifter 3/2
> Changeling (This card is every creature type.)
> When this creature dies, exile the top card of your library. Until the end of your next turn, you may play that card.

**P044b** — for `sacrifice` the engine would bring:
**Smoky Lounge // Misty Salon** {2}{R} // {3}{U} — Enchantment — Room // Enchantment — Room
> At the beginning of your first main phase, add {R}{R}. Spend this mana only to cast Room spells and unlock doors.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, create an X/X blue Spirit creature token with flying, where X is the number of unlocked doors among Rooms you control.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

---

### C045
**Racers' Scoreboard** {4} — Artifact
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> When this artifact enters, draw two cards, then discard a card.
> Max speed — Spells you cast cost {1} less to cast.

The engine says it looks for: `speed`

**P045a** — for `speed` the engine would bring:
**Endrider Catalyzer** {1}{R} — Creature — Human Warrior 3/1
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — {T}: Add {R}{R}.

**P045b** — for `speed` the engine would bring:
**Gas Guzzler** {B} — Creature — Vampire Rogue 2/1
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> This creature enters tapped.
> Max speed — {B}, Sacrifice another creature or Vehicle: Draw a card.

---

### C046
**The Fourteenth Doctor** {R/G}{W}{U} — Legendary Creature — Time Lord Doctor 3/4
> When you cast this spell, reveal the top fourteen cards of your library. Put all Doctor cards revealed this way into your graveyard and the rest on the bottom of your library in a random order.
> You may have The Fourteenth Doctor enter as a copy of a Doctor card in your graveyard that was put there from your library this turn. If you do, it gains haste until end of turn.

The engine says it looks for: `tribe-doctor`

**P046a** — for `tribe-doctor` the engine would bring:
**The Eleventh Doctor** {1}{W}{U} — Legendary Creature — Time Lord Doctor 3/2
> I. AM. TALKING! — Whenever The Eleventh Doctor deals combat damage to a player, you may exile a card from your hand with a number of time counters on it equal to its mana value. If it doesn't have suspend, it gains suspend.
> {2}: Target creature with power 3 or less can't be blocked this turn.

**P046b** — for `tribe-doctor` the engine would bring:
**Night Nurse, Healer of Heroes** {1}{W} — Legendary Creature — Human Doctor Hero 2/1
> Flash
> Lifelink
> When Night Nurse enters, choose target permanent card in your graveyard that was put there from anywhere this turn. Return it to your hand.

---

### C047
**Inexorable Tide** {3}{U}{U} — Enchantment
> Whenever you cast a spell, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`, `spells`

**P047a** — for `counters` the engine would bring:
**Clinging Anemones** {3}{U} — Creature — Jellyfish 1/4
> Defender
> Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)

**P047b** — for `counters` the engine would bring:
**Pentavus** {7} — Artifact Creature — Construct 0/0
> This creature enters with five +1/+1 counters on it.
> {1}, Remove a +1/+1 counter from this creature: Create a 1/1 colorless Pentavite artifact creature token with flying.
> {1}, Sacrifice a Pentavite: Put a +1/+1 counter on this creature.

**P047c** — for `spells` the engine would bring:
**Lazotep Plating** {1}{U} — Instant
> Amass Zombies 1. (Put a +1/+1 counter on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)
> You and permanents you control gain hexproof until end of turn. (You and they can't be the targets of spells or abilities your opponents control.)

**P047d** — for `spells` the engine would bring:
**Silent Departure** {U} — Sorcery
> Return target creature to its owner's hand.
> Flashback {4}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C048
**Sporogenesis** {3}{G} — Enchantment
> At the beginning of your upkeep, you may put a fungus counter on target nontoken creature.
> Whenever a creature with a fungus counter on it dies, create a 1/1 green Saproling creature token for each fungus counter on that creature.
> When this enchantment leaves the battlefield, remove all fungus counters from all creatures.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P048a** — for `sac-outlet` the engine would bring:
**Ashnod's Altar** {3} — Artifact
> Sacrifice a creature: Add {C}{C}.

**P048b** — for `sac-outlet` the engine would bring:
**Tom, Bert, and William** {3}{B}{G} — Legendary Creature — Troll 5/5
> {1}, Sacrifice another creature: Draw cards equal to the sacrificed creature's power, then discard a card.
> When Tom, Bert, and William die, if they were a creature, return them to the battlefield. They're an artifact. (They're no longer a creature.)

**P048c** — for `sacrifice` the engine would bring:
**Slime Against Humanity** {2}{G} — Sorcery
> Create a 0/0 green Ooze creature token with trample. Put X +1/+1 counters on it, where X is two plus the total number of cards you own in exile and in your graveyard that are Oozes or are named Slime Against Humanity.
> A deck can have any number of cards named Slime Against Humanity.

**P048d** — for `sacrifice` the engine would bring:
**Spider Spawning** {4}{G} — Sorcery
> Create a 1/2 green Spider creature token with reach for each creature card in your graveyard.
> Flashback {6}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C049
**Eldrazi Displacer** {2}{W} — Creature — Eldrazi 3/3
> Devoid (This card has no color.)
> {2}{C}: Exile another target creature, then return it to the battlefield tapped under its owner's control. ({C} represents colorless mana.)

The engine says it looks for: `colorless-mana`, `etb`

**P049a** — for `colorless-mana` the engine would bring:
**Great Desert Prospector** {4}{W} — Creature — Human Artificer 3/2
> When this creature enters, create a tapped Powerstone token for each other creature you control. (They're artifacts with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

**P049b** — for `colorless-mana` the engine would bring:
**Millikin** {2} — Artifact Creature — Construct 0/1
> {T}, Mill a card: Add {C}. (Activate only as an instant. To mill a card, put the top card of your library into your graveyard.)

**P049c** — for `etb` the engine would bring:
**Sigiled Sentinel** {2}{W} — Creature — Human Knight 2/2
> Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
> Vigilance

**P049d** — for `etb` the engine would bring:
**Dovin's Acuity** {1}{W}{U} — Enchantment
> When this enchantment enters, you gain 2 life and draw a card.
> Whenever you cast an instant spell during your main phase, you may return this enchantment to its owner's hand.

---

### C050
**White Glove Gourmand** {2}{W}{B} — Creature — Human Noble 2/2
> When this creature enters, create two 1/1 white Human Soldier creature tokens.
> At the beginning of your end step, if another Human died under your control this turn, create a Food token.

The engine says it looks for: `tribe-human`, `sac-outlet`

**P050a** — for `sac-outlet` the engine would bring:
**Martyred Rusalka** {W} — Creature — Spirit 1/1
> {W}, Sacrifice a creature: Target creature can't attack this turn.

**P050b** — for `sac-outlet` the engine would bring:
**The Needs of the Many** {1}{W} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Creatures you control gain hexproof and indestructible until end of turn. You gain hexproof until end of turn. Prevent all damage that would be dealt to you this turn. Exile The Needs of the Many.

**P050c** — for `tribe-human` the engine would bring:
**Cackling Witch** {1}{B} — Creature — Human Spellshaper 1/1
> {X}{B}, {T}, Discard a card: Target creature gets +X/+0 until end of turn.

**P050d** — for `tribe-human` the engine would bring:
**Satya, Aetherflux Genius** {1}{U}{R}{W} — Legendary Creature — Human Artificer 3/5
> Menace, haste
> Whenever Satya attacks, create a tapped and attacking token that's a copy of up to one other target nontoken creature you control. You get {E}{E} (two energy counters). At the beginning of the next end step, sacrifice that token unless you pay an amount of {E} equal to its mana value.

---

### C051
**Meletis Astronomer** {1}{U} — Creature — Human Wizard 1/3
> Heroic — Whenever you cast a spell that targets this creature, look at the top three cards of your library. You may reveal an enchantment card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

The engine says it looks for: `heroic`, `enchantments`

**P051a** — for `enchantments` the engine would bring:
**Curious Inquiry** {U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has "Whenever this creature deals combat damage to a player, investigate." (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P051b** — for `enchantments` the engine would bring:
**Vile Consumption** {1}{U}{B} — Enchantment
> All creatures have "At the beginning of your upkeep, sacrifice this creature unless you pay 1 life."

**P051c** — for `heroic` the engine would bring:
**Water Wings** {1}{U} — Instant
> Until end of turn, target creature you control has base power and toughness 4/4 and gains flying and hexproof. (It can't be the target of spells or abilities your opponents control.)

**P051d** — for `heroic` the engine would bring:
**Jeskai Runemark** {2}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2.
> Enchanted creature has flying as long as you control a red or white permanent.

---

### C052
**Malevolent Awakening** {1}{B}{B} — Enchantment
> {1}{B}{B}, Sacrifice a creature: Return target creature card from your graveyard to your hand.

The engine says it looks for: `graveyard`, `sacrifice`, `death-trigger`

**P052a** — for `death-trigger` the engine would bring:
**Hobbling Zombie** {2}{B} — Creature — Zombie 2/2
> Deathtouch
> When this creature dies, create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)

**P052b** — for `death-trigger` the engine would bring:
**Returned Reveler** {1}{B} — Creature — Zombie Satyr 1/3
> When this creature dies, each player mills three cards.

**P052c** — for `sacrifice` the engine would bring:
**Ritual of the Returned** {3}{B} — Instant
> Exile target creature card from your graveyard. Create a black Zombie creature token. Its power is equal to that card's power and its toughness is equal to that card's toughness.

**P052d** — for `sacrifice` the engine would bring:
**Obstinate Gargoyle** {1}{W}{B} — Artifact Creature — Gargoyle 2/2
> This creature has flying as long as it's modified. (Equipment, Auras you control, and counters are modifications.)
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P052e** — for `graveyard` the engine would bring:
**Mind Sludge** {4}{B} — Sorcery
> Target player discards a card for each Swamp you control.

**P052f** — for `graveyard` the engine would bring:
**Gluttonous Guest** {2}{B} — Creature — Vampire 1/4
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a Blood token, you gain 1 life.

---

### C053
**Vow to Erebor** {1}{W} — Instant
> Untap target creature you control. It gets +2/+2 until end of turn. If it's a Dwarf, you may attach an Equipment you control to it.

The engine says it looks for: `tribe-dwarf`, `equipment`

**P053a** — for `equipment` the engine would bring:
**Kitesail** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has flying.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P053b** — for `equipment` the engine would bring:
**Runechanter's Pike** {2} — Artifact — Equipment
> Equipped creature has first strike and gets +X/+0, where X is the number of instant and sorcery cards in your graveyard.
> Equip {2}

**P053c** — for `tribe-dwarf` the engine would bring:
**Bifur, Melodic Rider** {4}{R/W}{R/W} — Legendary Creature — Dwarf Bard 4/5
> Storied (If you control three or more artifacts, legendaries, and/or Sagas, you have an enduring story for the rest of the game.)
> Whenever Bifur enters or attacks, put a +1/+1 counter on target creature.
> As long as you have an enduring story, if a triggered ability of a Dwarf you control triggers, that ability triggers an additional time.

**P053d** — for `tribe-dwarf` the engine would bring:
**Golden-Scale Aeronaut** {4}{W} — Creature — Dwarf Pilot 2/3
> Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
> Flying

---

### C054
**Dance with Devils** {3}{R} — Instant
> Create two 1/1 red Devil creature tokens. They have "When this token dies, it deals 1 damage to any target."

The engine says it looks for: `sac-outlet`

**P054a** — for `sac-outlet` the engine would bring:
**Foundry Helix** {1}{R}{W} — Instant
> As an additional cost to cast this spell, sacrifice a permanent.
> Foundry Helix deals 4 damage to any target. If the sacrificed permanent was an artifact, you gain 4 life.

**P054b** — for `sac-outlet` the engine would bring:
**Scorched Rusalka** {R} — Creature — Spirit 1/1
> {R}, Sacrifice a creature: This creature deals 1 damage to target player or planeswalker.

---

### C055
**Relentless Assault** {2}{R}{R} — Sorcery
> Untap all creatures that attacked this turn. After this main phase, there is an additional combat phase followed by an additional main phase.

The engine says it looks for: `attack-trigger`

**P055a** — for `attack-trigger` the engine would bring:
**Brazen Blademaster** {2}{R} — Creature — Orc Pirate 2/3
> Whenever this creature attacks while you control two or more artifacts, it gets +2/+1 until end of turn.

**P055b** — for `attack-trigger` the engine would bring:
**Brawl-Bash Ogre** {2}{B}{R} — Creature — Ogre Warrior 3/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever this creature attacks, you may sacrifice another creature. If you do, this creature gets +2/+2 until end of turn.

---

### C056
**Dollhouse of Horrors** {5} — Artifact
> {1}, {T}, Exile a creature card from your graveyard: Create a token that's a copy of the exiled card, except it's a 0/0 Construct artifact in addition to its other types and it has "This token gets +1/+1 for each Construct you control." It gains haste until end of turn. Activate only as a sorcery.

The engine says it looks for: `graveyard`, `mill`, `discard`, `tribe-construct`

**P056a** — for `graveyard` the engine would bring:
**Compulsive Research** {2}{U} — Sorcery
> Target player draws three cards. Then that player discards two cards unless they discard a land card.

**P056b** — for `graveyard` the engine would bring:
**Lay Waste** {3}{R} — Sorcery
> Destroy target land.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P056c** — for `mill` the engine would bring:
**Compelling Argument** {1}{U} — Sorcery
> Target player mills five cards.
> Cycling {U} ({U}, Discard this card: Draw a card.)

**P056d** — for `mill` the engine would bring:
**Coral Colony** {1}{U} — Creature — Wall 1/4
> Defender
> {1}{U}, {T}: Target player mills X cards, where X is the number of creatures you control with defender. (To mill a card, a player puts the top card of their library into their graveyard.)

**P056e** — for `discard` the engine would bring:
**Escape Artist** {1}{U} — Creature — Human Wizard 1/1
> This creature can't be blocked.
> {U}, Discard a card: Return this creature to its owner's hand.

**P056f** — for `discard` the engine would bring:
**Kris Mage** {R} — Creature — Human Spellshaper 1/1
> {R}, {T}, Discard a card: This creature deals 1 damage to any target.

---

### C057
**Consign // Oblivion** {1}{U} // {4}{B} — Instant // Sorcery
> Return target nonland permanent to its owner's hand. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Target opponent discards two cards.

The engine says it looks for: `discard`, `mill`

**P057a** — for `mill` the engine would bring:
**Emry, Lurker of the Loch** {2}{U} — Legendary Creature — Merfolk Wizard 1/2
> Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
> When Emry enters, mill four cards.
> {T}: Choose target artifact card in your graveyard. You may cast that card this turn. (You still pay its costs. Timing rules still apply.)

**P057b** — for `mill` the engine would bring:
**Cruel Somnophage // Can't Wake Up** {1}{B} // {1}{U} — Creature — Nightmare // Sorcery — Adventure */*
> Cruel Somnophage's power and toughness are each equal to the number of creature cards in all graveyards. // Target player mills four cards. (Then exile this card. You may cast the creature later from exile.)

**P057c** — for `discard` the engine would bring:
**Waxen Shapethief** {3}{U} — Creature — Shapeshifter 0/0
> Flash
> You may have this creature enter as a copy of an artifact or creature you control.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P057d** — for `discard` the engine would bring:
**Bullseye, Death Dealer** {2}{B/R} — Legendary Creature — Human Assassin Villain 2/3
> When Bullseye enters, you may sacrifice an artifact or discard a nonland card. When you do, Bullseye deals 2 damage to any target.
> {3}, {T}, Sacrifice an artifact or discard a nonland card: Bullseye deals 2 damage to any target.

---

### C058
**Call of the Nightwing** {2}{U}{B} — Sorcery
> Create a 1/1 blue and black Horror creature token with flying.
> Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

The engine says it looks for: `fliers`, `evasion-granting`

**P058a** — for `fliers` the engine would bring:
**Niv-Mizzet, Ghost Counsel** {2}{W}{W}{B}{B} — Legendary Creature — Spirit Dragon 4/4
> Flying
> Whenever you gain life, you may pay that much life. If you do, draw that many cards.
> {T}: Each opponent loses 1 life and you gain 1 life.

**P058b** — for `fliers` the engine would bring:
**Errant and Giada** {1}{W}{U} — Legendary Creature — Human Angel 2/3
> Flash
> Flying
> You may look at the top card of your library any time.
> You may cast spells with flash or flying from the top of your library.

**P058c** — for `evasion-granting` the engine would bring:
**Eagle's Rescue** {2}{W/U}{W/U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 and has flying.
> {2}{W/U}{W/U}: Return this card from your graveyard to the battlefield attached to target creature you control with power 1 or less. Activate only as a sorcery.

**P058d** — for `evasion-granting` the engine would bring:
**Inner Demon** {2}{B}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2, has flying, and is a Demon in addition to its other types.
> When this Aura enters, all non-Demon creatures get -2/-2 until end of turn.

---

### C059
**Lithoform Engine** {4} — Legendary Artifact
> {2}, {T}: Copy target activated or triggered ability you control. You may choose new targets for the copy.
> {3}, {T}: Copy target instant or sorcery spell you control. You may choose new targets for the copy.
> {4}, {T}: Copy target permanent spell you control. (The copy becomes a token.)

The engine says it looks for: `spells`, `etb`

**P059a** — for `etb` the engine would bring:
**Watcher for Tomorrow** {1}{U} — Creature — Human Wizard 2/1
> Hideaway 4 (When this creature enters, look at the top four cards of your library, exile one face down, then put the rest on the bottom in a random order.)
> This creature enters tapped.
> When this creature leaves the battlefield, put the exiled card into its owner's hand.

**P059b** — for `etb` the engine would bring:
**Malakir Bloodwitch** {3}{B}{B} — Creature — Vampire Shaman 4/4
> Flying, protection from white
> When this creature enters, each opponent loses life equal to the number of Vampires you control. You gain life equal to the life lost this way.

**P059c** — for `spells` the engine would bring:
**Run Over** {1}{G} — Instant
> This spell costs {1} less to cast if it targets a Mount or Vehicle you control.
> Target creature you control deals damage equal to its power to target creature an opponent controls.

**P059d** — for `spells` the engine would bring:
**Grotesque Mutation** {1}{B} — Instant
> Target creature gets +3/+1 and gains lifelink until end of turn. (Damage dealt by the creature also causes its controller to gain that much life.)

---

### C060
**Conquering Manticore** {4}{R}{R} — Creature — Manticore 5/5
> Flying
> When this creature enters, gain control of target creature an opponent controls until end of turn. Untap that creature. It gains haste until end of turn.

The engine says it looks for: `sac-outlet`

**P060a** — for `sac-outlet` the engine would bring:
**Demand Answers** {1}{R} — Instant
> As an additional cost to cast this spell, sacrifice an artifact or discard a card.
> Draw two cards.

**P060b** — for `sac-outlet` the engine would bring:
**Betrayer's Bargain** {1}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature or enchantment or pay {2}.
> Betrayer's Bargain deals 5 damage to target creature. If that creature would die this turn, exile it instead.

---

### C061
**Hero of the Games** {2}{R} — Creature — Human Soldier 3/2
> Whenever you cast a spell that targets this creature, creatures you control get +1/+0 until end of turn.

The engine says it looks for: `heroic`

**P061a** — for `heroic` the engine would bring:
**Aspect of Manticore** {2}{R} — Enchantment — Aura
> Flash
> Enchant creature
> When this Aura enters, enchanted creature gains first strike until end of turn.
> Enchanted creature gets +2/+0.

**P061b** — for `heroic` the engine would bring:
**Fever Charm** {R} — Instant
> Choose one —
> • Target creature gains haste until end of turn.
> • Target creature gets +2/+0 until end of turn.
> • Fever Charm deals 3 damage to target Wizard creature.

---

### C062
**Pegasus Courser** {2}{W} — Creature — Pegasus 1/3
> Flying
> Whenever this creature attacks, another target attacking creature gains flying until end of turn.

The engine says it looks for: `saboteur`

**P062a** — for `saboteur` the engine would bring:
**Rith, the Awakener** {3}{R}{G}{W} — Legendary Creature — Dragon 6/6
> Flying
> Whenever Rith deals combat damage to a player, you may pay {2}{G}. If you do, choose a color, then create a 1/1 green Saproling creature token for each permanent of that color.

**P062b** — for `saboteur` the engine would bring:
**Harnessed Snubhorn** {3}{W} — Creature — Dinosaur 2/5
> Vigilance
> Whenever this creature deals combat damage to a player, return target artifact or enchantment card from your graveyard to the battlefield.

---

### C063
**Norika Yamazaki, the Poet** {2}{W} — Legendary Creature — Human Samurai 3/2
> Vigilance
> Whenever a Samurai or Warrior you control attacks alone, you may cast target enchantment card from your graveyard this turn.

The engine says it looks for: `enchantments`, `tribe-warrior`, `tribe-samurai|warrior`

**P063a** — for `enchantments` the engine would bring:
**The Measure of a Man** {2}{W} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Exile up to one target nontoken artifact or creature.
> II — Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> III — Return the exiled card to the battlefield under its owner's control. You gain 2 life.

**P063b** — for `enchantments` the engine would bring:
**Blur of Heroism** {2}{W} — Enchantment
> When this enchantment enters, draw a card.
> You may cast Hero spells as though they had flash.

**P063c** — for `tribe-samurai|warrior` the engine would bring:
**Aven Skirmisher** {W} — Creature — Bird Warrior 1/1
> Flying

**P063d** — for `tribe-samurai|warrior` the engine would bring:
**Koll, the Forgemaster** {R}{W} — Legendary Creature — Dwarf Warrior 2/2
> Whenever another nontoken creature you control dies, if it was enchanted or equipped, return it to its owner's hand.
> Creature tokens you control that are enchanted or equipped get +1/+1.

**P063e** — for `tribe-warrior` the engine would bring:
**Celestine, the Living Saint** {4}{W} — Legendary Creature — Human Warrior 3/4
> Flying, lifelink
> Healing Tears — At the beginning of your end step, return target creature card with mana value X or less from your graveyard to the battlefield, where X is the amount of life you gained this turn.

**P063f** — for `tribe-warrior` the engine would bring:
**Seasoned Warrenguard** {W} — Creature — Rabbit Warrior 1/2
> Whenever this creature attacks while you control a token, this creature gets +2/+0 until end of turn.

---

### C064
**Revival // Revenge** {W/B}{W/B} // {4}{W}{B} — Sorcery // Sorcery
> Return target creature card with mana value 3 or less from your graveyard to the battlefield. // Double your life total. Target opponent loses half their life, rounded up.

The engine says it looks for: `graveyard`, `discard`, `mill`, `has:creature+mv<=3`

**P064a** — for `discard` the engine would bring:
**Necromancer's Familiar** {3}{B} — Creature — Bird Spirit 3/1
> Flying
> Hellbent — This creature has lifelink as long as you have no cards in hand.
> {B}, Discard a card: This creature gains indestructible until end of turn. Tap it.

**P064b** — for `discard` the engine would bring:
**Pale Rider of Trostad** {1}{B} — Creature — Spirit 3/3
> Skulk (This creature can't be blocked by creatures with greater power.)
> When this creature enters, discard a card.

**P064c** — for `has:creature+mv<=3` the engine would bring:
**White Knight** {W}{W} — Creature — Human Knight 2/2
> First strike (This creature deals combat damage before creatures without first strike.)
> Protection from black (This creature can't be blocked, targeted, dealt damage, or enchanted by anything black.)

**P064d** — for `has:creature+mv<=3` the engine would bring:
**Rhys the Redeemed** {G/W} — Legendary Creature — Elf Warrior 1/1
> {2}{G/W}, {T}: Create a 1/1 green and white Elf Warrior creature token.
> {4}{G/W}{G/W}, {T}: For each creature token you control, create a token that's a copy of that creature.

**P064e** — for `mill` the engine would bring:
**Kirol, History Buff // Pack a Punch** {R}{W} // {1}{R}{W} — Legendary Creature — Vampire Cleric // Sorcery 2/3
> Whenever one or more cards leave your graveyard, Kirol becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Mill a card. Put two +1/+1 counters on target creature. It gains trample until end of turn.

**P064f** — for `mill` the engine would bring:
**Liliana the Repentant** {1}{B} — Legendary Creature — Human Warlock 2/2
> Whenever another creature or planeswalker you control enters, mill two cards.
> Exhaust — {5}{B}: Return target creature or planeswalker card from your graveyard to the battlefield. Put a +1/+1 counter on Liliana. Activate only as a sorcery. (Activate each exhaust ability only once.)

---

### C065
**Applied Geometry** {2}{G}{U} — Sorcery
> Create a token that's a copy of target non-Aura permanent you control, except it's a 0/0 Fractal creature in addition to its other types. Put six +1/+1 counters on it.

The engine says it looks for: `etb`

**P065a** — for `etb` the engine would bring:
**Gloomshrieker** {1}{B}{G} — Enchantment Creature — Cat Beast 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, return target permanent card from your graveyard to your hand.
> If this creature would die, exile it instead.

**P065b** — for `etb` the engine would bring:
**Sun-Spider, Nimble Webber** {3}{W/U} — Legendary Creature — Spider Human Hero 3/2
> During your turn, Sun-Spider has flying.
> When Sun-Spider enters, search your library for an Aura or Equipment card, reveal it, put it into your hand, then shuffle.

---

### C066
**Lurking Jackals** {B} — Enchantment
> When an opponent has 10 or less life, if this permanent is an enchantment, it becomes a 3/2 Jackal creature.

The engine says it looks for: `speed`

**P066a** — for `speed` the engine would bring:
**Hour of Victory** {2}{B} — Enchantment
> Start your engines!
> When this enchantment enters, create a 2/2 black Zombie creature token.
> Max speed — {1}{B}, Sacrifice this enchantment: Search your library for a card, put it into your hand, then shuffle. Activate only as a sorcery.

**P066b** — for `speed` the engine would bring:
**Tsagan, Raider Warlord** {R}{W}{B} — Legendary Creature — Dinosaur Berserker 1/4
> Double strike
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Whenever Tsagan attacks, creatures you control get +1/+0 until end of turn for each creature you control with first strike or double strike.
> Max speed — Tsagan has deathtouch and other creatures you control have first strike.

---

### C067
**Hashaton, Scarab's Fist** {W}{B} — Legendary Creature — Zombie Wizard 1/3
> Whenever you discard a creature card, you may pay {2}{U}. If you do, create a tapped token that's a copy of that card, except it's a 4/4 black Zombie.

The engine says it looks for: `discard`

**P067a** — for `discard` the engine would bring:
**Cram Session** {1}{B/G} — Sorcery
> You gain 4 life.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P067b** — for `discard` the engine would bring:
**Stronghold Rats** {2}{B} — Creature — Rat 2/1
> Shadow (This creature can block or be blocked by only creatures with shadow.)
> Whenever this creature deals combat damage to a player, each player discards a card.

---

### C068
**Servant of the Stinger** {1}{B} — Creature — Human Warlock 1/3
> Deathtouch
> Whenever this creature deals combat damage to a player, if you've committed a crime this turn, you may sacrifice this creature. If you do, search your library for a card, put it into your hand, then shuffle. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

The engine says it looks for: `evasion-granting`, `interaction`, `crime`

**P068a** — for `interaction` the engine would bring:
**Krovikan Plague** {2}{B} — Enchantment — Aura
> Enchant non-Wall creature you control
> When this Aura enters, draw a card at the beginning of the next turn's upkeep.
> Tap enchanted creature: This Aura deals 1 damage to any target. Put a -0/-1 counter on enchanted creature. Activate only if enchanted creature is untapped.

**P068b** — for `interaction` the engine would bring:
**Cacophony Unleashed** {5}{B}{B} — Enchantment
> When this enchantment enters, if you cast it, destroy all nonenchantment creatures.
> Whenever this enchantment or another enchantment you control enters, until end of turn, this enchantment becomes a legendary 6/6 Nightmare God creature with menace and deathtouch. It's still an enchantment.

**P068c** — for `crime` the engine would bring:
**Rattleback Apothecary** {2}{B} — Creature — Gorgon Warlock 3/2
> Deathtouch
> Whenever you commit a crime, target creature you control gains your choice of menace or lifelink until end of turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

**P068d** — for `crime` the engine would bring:
**Intimidation Campaign** {1}{U}{B} — Enchantment
> When this enchantment enters, each opponent loses 1 life, you gain 1 life, and you draw a card.
> Whenever you commit a crime, you may return this enchantment to its owner's hand. (It returns only from the battlefield. Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

**P068e** — for `evasion-granting` the engine would bring:
**Elder Mastery** {3}{U}{B}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +3/+3 and has flying.
> Whenever enchanted creature deals damage to a player, that player discards two cards.

**P068f** — for `evasion-granting` the engine would bring:
**Tin-Wing Chimera** {4} — Artifact Creature — Chimera 2/2
> Flying
> Sacrifice this creature: Put a +2/+2 counter on target Chimera creature. It gains flying. (This effect lasts indefinitely.)

---

### C069
**Basking Capybara** {1}{G} — Creature — Capybara 1/3
> Descend 4 — This creature gets +3/+0 as long as there are four or more permanent cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P069a** — for `discard` the engine would bring:
**Sojourner's Companion** {7} — Artifact Creature — Salamander 4/4
> Affinity for artifacts
> Artifact landcycling {2} ({2}, Discard this card: Search your library for an artifact land card, reveal it, put it into your hand, then shuffle.)

**P069b** — for `discard` the engine would bring:
**Wreck Remover** {4} — Artifact Creature — Construct 3/4
> Whenever this creature enters or attacks, exile up to one target card from a graveyard. You gain 1 life.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P069c** — for `mill` the engine would bring:
**Crawling Infestation** {2}{G} — Enchantment
> At the beginning of your upkeep, you may mill two cards. (You may put the top two cards of your library into your graveyard.)
> Whenever one or more creature cards are put into your graveyard from anywhere during your turn, create a 1/1 green Insect creature token. This ability triggers only once each turn.

**P069d** — for `mill` the engine would bring:
**Primal Witchstalker** {1}{B}{G} — Creature — Wolf 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill four cards. When you do, return target land card from your graveyard to the battlefield tapped. (To mill four cards, put the top four cards of your library into your graveyard.)

**P069e** — for `graveyard` the engine would bring:
**Erstwhile Trooper** {1}{B}{G} — Creature — Zombie Soldier 2/2
> Discard a creature card: This creature gets +2/+2 and gains trample until end of turn. Activate only once each turn.

**P069f** — for `graveyard` the engine would bring:
**Nyx Weaver** {1}{B}{G} — Enchantment Creature — Spider 2/3
> Reach
> At the beginning of your upkeep, mill two cards. (Put the top two cards of your library into your graveyard.)
> {1}{B}{G}, Exile this creature: Return target card from your graveyard to your hand.

---

### C070
**Ardent Electromancer** {2}{R} — Creature — Human Wizard 3/2
> When this creature enters, add {R} for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

The engine says it looks for: `tribe-cleric|rogue|warrior|wizard`

**P070a** — for `tribe-cleric|rogue|warrior|wizard` the engine would bring:
**Grotag Bug-Catcher** {1}{R} — Creature — Goblin Warrior 1/2
> Trample
> Whenever this creature attacks, it gets +1/+0 until end of turn for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

**P070b** — for `tribe-cleric|rogue|warrior|wizard` the engine would bring:
**Gangly Stompling** {2}{R/G} — Creature — Shapeshifter 4/2
> Changeling (This card is every creature type.)
> Trample
