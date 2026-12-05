# Pairing audit cycle-006, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-006/A2.txt.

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

### C071
**Enduring Curiosity** {2}{U}{U} — Enchantment Creature — Cat Glimmer 4/3
> Flash
> Whenever a creature you control deals combat damage to a player, draw a card.
> When Enduring Curiosity dies, if it was a creature, return it to the battlefield under its owner's control. It's an enchantment. (It's not a creature.)

The engine says it looks for: `sac-outlet`, `fliers`, `evasion-granting`

**P071a** — for `fliers` the engine would bring:
**Ascended Lawmage** {2}{W}{U} — Creature — Vedalken Wizard 3/2
> Flying
> Hexproof (This creature can't be the target of spells or abilities your opponents control.)

**P071b** — for `fliers` the engine would bring:
**Voyager Drake** {3}{U} — Creature — Drake 3/3
> Multikicker {U} (You may pay an additional {U} any number of times as you cast this spell.)
> Flying
> When this creature enters, up to X target creatures gain flying until end of turn, where X is the number of times this creature was kicked.

**P071c** — for `sac-outlet` the engine would bring:
**Thermal Navigator** {3} — Artifact Creature — Construct 2/2
> Sacrifice an artifact: This creature gains flying until end of turn.

**P071d** — for `sac-outlet` the engine would bring:
**Relic Vial** {3} — Artifact
> {2}, {T}, Sacrifice a creature: Draw a card.
> As long as you control a Cleric, this artifact has "Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life."

**P071e** — for `evasion-granting` the engine would bring:
**Whalebone Glider** {2} — Artifact
> {2}, {T}: Target creature with power 3 or less gains flying until end of turn.

**P071f** — for `evasion-granting` the engine would bring:
**Hot Soup** {1} — Artifact — Equipment
> Equipped creature can't be blocked.
> Whenever equipped creature is dealt damage, destroy it.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

---

### C072
**Inkfathom Witch** {1}{U/B} — Creature — Merfolk Wizard 1/1
> Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
> {2}{U}{B}: Each unblocked creature has base power and toughness 4/1 until end of turn.

The engine says it looks for: `evasion-granting`

**P072a** — for `evasion-granting` the engine would bring:
**Trained Condor** {2}{U} — Creature — Bird 2/1
> Flying
> Whenever this creature attacks, another target creature you control gains flying until end of turn.

**P072b** — for `evasion-granting` the engine would bring:
**Rogue Class** {U}{B} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> Whenever a creature you control deals combat damage to a player, exile the top card of that player's library face down. You may look at it for as long as it remains exiled.
> {1}{U}{B}: Level 2
> Creatures you control have menace.
> {2}{U}{B}: Level 3
> You may play cards exiled with this Class, and you may spend mana as though it were mana of any color to cast those spells.

---

### C073
**Repair and Recharge** {3}{W}{W} — Sorcery
> Return target artifact, enchantment, or planeswalker card from your graveyard to the battlefield. Create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

The engine says it looks for: `artifacts`, `enchantments`

**P073a** — for `enchantments` the engine would bring:
**Nahiri's Resolve** {3}{R}{W} — Enchantment
> Creatures you control get +1/+0 and have haste.
> At the beginning of your end step, exile any number of nontoken artifacts and/or creatures you control. Return those cards to the battlefield under their owner's control at the beginning of your next upkeep.

**P073b** — for `enchantments` the engine would bring:
**Celebrate the Mountain-king** {3}{W} — Enchantment
> When this enchantment enters, for each opponent, exile up to one target nonland permanent that player controls until this enchantment leaves the battlefield.
> When this enchantment enters, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

**P073c** — for `artifacts` the engine would bring:
**Sharpened Pitchfork** {2} — Artifact — Equipment
> Equipped creature has first strike.
> As long as equipped creature is a Human, it gets +1/+1.
> Equip {1}

**P073d** — for `artifacts` the engine would bring:
**Windwright Mage** {W}{U}{B} — Artifact Creature — Human Wizard 2/2
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> This creature has flying as long as an artifact card is in your graveyard.

---

### C074
**Orthion, Hero of Lavabrink** {3}{R} — Legendary Creature — Human Soldier 3/3
> {1}{R}, {T}: Create a token that's a copy of another target creature you control. It gains haste. Sacrifice it at the beginning of the next end step. Activate only as a sorcery.
> {6}{R}{R}{R}, {T}: Create five tokens that are copies of another target creature you control. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.

The engine says it looks for: `etb`, `attack-trigger`

**P074a** — for `attack-trigger` the engine would bring:
**Goblin Rabblemaster** {2}{R} — Creature — Goblin Warrior 2/2
> Other Goblin creatures you control attack each combat if able.
> At the beginning of combat on your turn, create a 1/1 red Goblin creature token with haste.
> Whenever this creature attacks, it gets +1/+0 until end of turn for each other attacking Goblin.

**P074b** — for `attack-trigger` the engine would bring:
**Tiger-Tribe Hunter** {3}{R}{R} — Creature — Human Barbarian 4/4
> Trample
> Pack tactics — Whenever this creature attacks, if you attacked with creatures with total power 6 or greater this combat, you may sacrifice another creature. When you do, this creature deals damage equal to the sacrificed creature's power to target creature.

**P074c** — for `etb` the engine would bring:
**Alpine Guide** {2}{R} — Snow Creature — Human Scout 3/3
> When this creature enters, you may search your library for a Mountain card, put that card onto the battlefield tapped, then shuffle.
> This creature attacks each combat if able.
> When this creature leaves the battlefield, sacrifice a Mountain.

**P074d** — for `etb` the engine would bring:
**Crossway Vampire** {1}{R}{R} — Creature — Vampire 3/2
> When this creature enters, target creature can't block this turn.

---

### C075
**Hero of the Dunes** {3}{W}{B} — Creature — Human Soldier 3/2
> When this creature enters, return target artifact or creature card with mana value 3 or less from your graveyard to the battlefield.
> Creatures you control with mana value 3 or less get +1/+0.

The engine says it looks for: `has:creature+mv<=3`, `discard`, `mill`

**P075a** — for `mill` the engine would bring:
**Returned Reveler** {1}{B} — Creature — Zombie Satyr 1/3
> When this creature dies, each player mills three cards.

**P075b** — for `mill` the engine would bring:
**Witherbloom Command** {B}{G} — Sorcery
> Choose two —
> • Target player mills three cards, then you return a land card from your graveyard to your hand.
> • Destroy target noncreature, nonland permanent with mana value 2 or less.
> • Target creature gets -3/-1 until end of turn.
> • Target opponent loses 2 life and you gain 2 life.

**P075c** — for `discard` the engine would bring:
**Razaketh's Rite** {3}{B}{B} — Sorcery
> Search your library for a card, put that card into your hand, then shuffle.
> Cycling {B} ({B}, Discard this card: Draw a card.)

**P075d** — for `discard` the engine would bring:
**Exiled Boggart** {1}{B} — Creature — Goblin Rogue 2/2
> When this creature dies, discard a card.

**P075e** — for `has:creature+mv<=3` the engine would bring:
**Aven Mindcensor** {2}{W} — Creature — Bird Wizard 2/1
> Flash
> Flying
> If an opponent would search a library, that player searches the top four cards of that library instead.

**P075f** — for `has:creature+mv<=3` the engine would bring:
**Automated Warfare System** {2}{B} — Artifact Creature — Construct 2/2
> Flying
> Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, draw a card.

---

### C076
**Hidden Horror** {1}{B}{B} — Creature — Horror 4/4
> When this creature enters, sacrifice it unless you discard a creature card.

The engine says it looks for: `reanimation`, `has:creature`, `graveyard-ability`

**P076a** — for `graveyard-ability` the engine would bring:
**Gangrenous Goliath** {3}{B}{B} — Creature — Zombie Giant 4/4
> Tap three untapped Clerics you control: Return this card from your graveyard to your hand.

**P076b** — for `graveyard-ability` the engine would bring:
**Fleshless Gladiator** {1}{B} — Creature — Phyrexian Skeleton 2/2
> Corrupted — {2}{B}: Return this card from your graveyard to the battlefield tapped. You lose 1 life. Activate only if an opponent has three or more poison counters.

**P076c** — for `reanimation` the engine would bring:
**Moseo, Vein's New Dean** {2}{B} — Legendary Creature — Bird Skeleton Warlock 2/1
> Flying
> When Moseo enters, create a 1/1 black and green Pest creature token with "Whenever this token attacks, you gain 1 life."
> Infusion — At the beginning of your end step, if you gained life this turn, return up to one target creature card with mana value X or less from your graveyard to the battlefield, where X is the amount of life you gained this turn.

**P076d** — for `reanimation` the engine would bring:
**Terror of Towashi** {2}{B}{B} — Creature — Phyrexian Ogre 4/3
> Deathtouch
> Whenever this creature attacks, you may pay {3}{B}. When you do, return target creature card from your graveyard to the battlefield. It's a Phyrexian in addition to its other types.

**P076e** — for `has:creature` the engine would bring:
**The Duras Sisters** {B/R}{B/R} — Legendary Creature — Klingon Warrior 3/2
> When The Duras Sisters die, create a 2/1 red Klingon Warrior creature token with haste.

**P076f** — for `has:creature` the engine would bring:
**Maestros Diabolist** {U}{B}{R} — Creature — Vampire Warrior 1/4
> Deathtouch, haste
> Whenever this creature attacks, if you don't control a Devil token, create a tapped and attacking 1/1 red Devil creature token with "When this token dies, it deals 1 damage to any target."

---

### C077
**Shuttle Ace** {4}{W} — Creature — Kelpien Pilot 4/4
> During your turn, this creature has flying.
> Whenever this creature becomes tapped, you gain 2 life.

The engine says it looks for: `vehicles`, `tap-ability`

**P077a** — for `vehicles` the engine would bring:
**Ribskiff** {4} — Artifact — Vehicle 4/4
> Toxic 2 (Players dealt combat damage by this creature also get two poison counters.)
> When this Vehicle enters, draw a card.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P077b** — for `vehicles` the engine would bring:
**Dragonfly Suit** {2}{W} — Artifact — Vehicle 3/2
> Flying
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P077c** — for `tap-ability` the engine would bring:
**Disciple of Kangee** {2}{W} — Creature — Human Wizard 2/2
> {U}, {T}: Target creature gains flying and becomes blue until end of turn.

**P077d** — for `tap-ability` the engine would bring:
**Split-Tail Miko** {1}{W} — Creature — Fox Cleric 1/1
> {W}, {T}: Prevent the next 2 damage that would be dealt to any target this turn.

---

### C078
**Grave Defiler** {3}{B} — Creature — Zombie 2/1
> When this creature enters, reveal the top four cards of your library. Put all Zombie cards revealed this way into your hand and the rest on the bottom of your library in any order.
> {1}{B}: Regenerate this creature.

The engine says it looks for: `tribe-zombie`

**P078a** — for `tribe-zombie` the engine would bring:
**Zombie Ogre** {3}{B}{B} — Creature — Zombie Ogre 3/5
> At the beginning of your end step, if a creature died this turn, venture into the dungeon. (Enter the first room or advance to the next room.)

**P078b** — for `tribe-zombie` the engine would bring:
**Dakmor Ghoul** {2}{B}{B} — Creature — Zombie 2/2
> When this creature enters, target opponent loses 2 life and you gain 2 life.

---

### C079
**Isshin, Two Heavens as One** {R}{W}{B} — Legendary Creature — Human Samurai 3/4
> If a creature attacking causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.

The engine says it looks for: `attack-trigger`

**P079a** — for `attack-trigger` the engine would bring:
**Civil Servant** {G}{W} — Creature — Cat Citizen 2/3
> Whenever this creature attacks, you may tap another untapped Citizen you control. If you do, this creature gets +1/+0 and gains lifelink until end of turn.

**P079b** — for `attack-trigger` the engine would bring:
**Lim-Dûl's Paladin** {2}{B}{R} — Creature — Human Knight 0/3
> Trample
> At the beginning of your upkeep, you may discard a card. If you don't, sacrifice this creature and draw a card.
> Whenever this creature becomes blocked, it gets +6/+3 until end of turn.
> Whenever this creature attacks and isn't blocked, it assigns no combat damage this turn and defending player loses 4 life.

---

### C080
**Lavinia, Foil to Conspiracy** {1}{W/U}{W/U} — Legendary Creature — Human Detective 2/3
> Vigilance
> Whenever you cast your second spell each turn, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> {T}: Add {C}{C}. Activate only during an opponent's turn.

The engine says it looks for: `second-spell`

**P080a** — for `second-spell` the engine would bring:
**Treasure Hunt** {1}{U} — Sorcery
> Reveal cards from the top of your library until you reveal a nonland card, then put all cards revealed this way into your hand.

**P080b** — for `second-spell` the engine would bring:
**Hands of Binding** {1}{U} — Sorcery
> Tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.
> Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

---

### C081
**Snapcaster Mage** {1}{U} — Creature — Human Wizard 2/1
> Flash
> When this creature enters, target instant or sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost. (You may cast that card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `spells`

**P081a** — for `spells` the engine would bring:
**Rapid Hybridization** {U} — Instant
> Destroy target creature. It can't be regenerated. That creature's controller creates a 3/3 green Frog Lizard creature token.

**P081b** — for `spells` the engine would bring:
**Assert Authority** {5}{U}{U} — Instant
> Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
> Counter target spell. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.

---

### C082
**Chandra's Embercat** {1}{R} — Creature — Elemental Cat 2/2
> {T}: Add {R}. Spend this mana only to cast an Elemental spell or a Chandra planeswalker spell.

The engine says it looks for: `tribe-elemental`, `planeswalkers`

**P082a** — for `planeswalkers` the engine would bring:
**Angrath, Captain of Chaos** {2}{B/R}{B/R} — Legendary Planeswalker — Angrath
> Creatures you control have menace.
> −2: Amass Zombies 2. (Put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

**P082b** — for `planeswalkers` the engine would bring:
**Domri, City Smasher** {4}{R}{G} — Legendary Planeswalker — Domri
> +2: Creatures you control get +1/+1 and gain haste until end of turn.
> −3: Domri deals 3 damage to any target.
> −8: Put three +1/+1 counters on each creature you control. Those creatures gain trample until end of turn.

**P082c** — for `tribe-elemental` the engine would bring:
**Ashenmoor Gouger** {B/R}{B/R}{B/R} — Creature — Elemental Warrior 4/4
> This creature can't block.

**P082d** — for `tribe-elemental` the engine would bring:
**Bogardan Firefiend** {2}{R} — Creature — Elemental Spirit 2/1
> When this creature dies, it deals 2 damage to target creature.

---

### C083
**Unexpected Assistance** {3}{U}{U} — Instant
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Draw three cards, then discard a card.

The engine says it looks for: `graveyard-ability`

**P083a** — for `graveyard-ability` the engine would bring:
**Beacon Bolt** {1}{U}{R} — Sorcery
> Beacon Bolt deals damage to target creature equal to the total number of instant and sorcery cards you own in exile and in your graveyard.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P083b** — for `graveyard-ability` the engine would bring:
**Mirrorhall Mimic // Ghastly Mimicry** {3}{U} — Creature — Spirit // Enchantment — Aura 0/0
> You may have this creature enter as a copy of any creature on the battlefield, except it's a Spirit in addition to its other types.
> Disturb {3}{U}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> At the beginning of your upkeep, create a token that's a copy of enchanted creature, except it's a Spirit in addition to its other types.
> If Ghastly Mimicry would be put into a graveyard from anywhere, exile it instead.

---

### C084
**Life // Death** {G} // {1}{B} — Sorcery // Sorcery
> All lands you control become 1/1 creatures until end of turn. They're still lands. // Return target creature card from your graveyard to the battlefield. You lose life equal to its mana value.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P084a** — for `mill` the engine would bring:
**Avatar Destiny** {2}{G}{G} — Enchantment — Aura
> Enchant creature you control
> Enchanted creature gets +1/+1 for each creature card in your graveyard and is an Avatar in addition to its other types.
> When enchanted creature dies, mill cards equal to its power. Return this card to its owner's hand and up to one creature card milled this way to the battlefield under your control.

**P084b** — for `mill` the engine would bring:
**Molt Tender** {G} — Creature — Insect Druid 1/1
> {T}: Mill a card. (Put the top card of your library into your graveyard.)
> {T}, Exile a card from your graveyard: Add one mana of any color.

**P084c** — for `graveyard` the engine would bring:
**Fowl Strike** {1}{G} — Instant
> Destroy target creature with flying.
> Reinforce 2—{2}{G} ({2}{G}, Discard this card: Put two +1/+1 counters on target creature.)

**P084d** — for `graveyard` the engine would bring:
**Dig Up the Body** {2}{B} — Instant
> Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell.)
> Mill two cards, then you may return a creature card from your graveyard to your hand. (To mill a card, put the top card of your library into your graveyard.)

**P084e** — for `discard` the engine would bring:
**Outbreak** {3}{B} — Sorcery
> You may discard a Swamp card rather than pay this spell's mana cost.
> Choose a creature type. All creatures of that type get -1/-1 until end of turn.

**P084f** — for `discard` the engine would bring:
**Intimidation Tactics** {B} — Sorcery
> Target opponent reveals their hand. You choose an artifact or creature card from it. Exile that card.
> Cycling {3} ({3}, Discard this card: Draw a card.)

---

### C085
**Ragamuffin Raptor** {4}{G} — Creature — Dinosaur 4/3
> When this creature enters, return up to one target creature or Food card from your graveyard to your hand.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P085a** — for `graveyard` the engine would bring:
**Loxodon Smiter** {1}{G}{W} — Creature — Elephant Soldier 4/4
> This spell can't be countered.
> If a spell or ability an opponent controls causes you to discard this card, put it onto the battlefield instead of putting it into your graveyard.

**P085b** — for `graveyard` the engine would bring:
**Goramou the Coral-Taken** {1}{R}{G} — Legendary Creature — Shark 3/4
> When Goramou enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever you discard one or more land cards, you may exile one of them from your graveyard. If you do, put that card onto the battlefield tapped at the beginning of the next end step.

**P085c** — for `mill` the engine would bring:
**Seedship Broodtender** {B}{G} — Creature — Insect Citizen 2/3
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {3}{B}{G}, Sacrifice this creature: Return target creature or Spacecraft card from your graveyard to the battlefield. Activate only as a sorcery.

**P085d** — for `mill` the engine would bring:
**Crawling Sensation** {2}{G} — Enchantment
> At the beginning of your upkeep, you may mill two cards. (You may put the top two cards of your library into your graveyard.)
> Whenever one or more land cards are put into your graveyard from anywhere for the first time each turn, create a 1/1 green Insect creature token.

**P085e** — for `discard` the engine would bring:
**Obelisk of Alara** {6} — Artifact
> {1}{W}, {T}: You gain 5 life.
> {1}{U}, {T}: Draw a card, then discard a card.
> {1}{B}, {T}: Target creature gets -2/-2 until end of turn.
> {1}{R}, {T}: This artifact deals 3 damage to target player or planeswalker.
> {1}{G}, {T}: Target creature gets +4/+4 until end of turn.

**P085f** — for `discard` the engine would bring:
**Network Terminal** {3} — Artifact
> {T}: Add one mana of any color.
> {1}, {T}, Tap another untapped artifact you control: Draw a card, then discard a card.

---

### C086
**Cosmic Intervention** {3}{W} — Instant
> If a permanent you control would be put into a graveyard from the battlefield this turn, exile it instead. Return it to the battlefield under its owner's control at the beginning of the next end step.
> Foretell {1}{W} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

The engine says it looks for: `etb`

**P086a** — for `etb` the engine would bring:
**Assembly Specialist** {1}{W} — Artifact Creature — Borg 1/1
> When this creature enters, create a 1/1 colorless Borg artifact creature token.

**P086b** — for `etb` the engine would bring:
**Glint-Sleeve Artisan** {2}{W} — Creature — Dwarf Artificer 2/2
> Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)

---

### C087
**Mog, Moogle Warrior** {1}{R}{W} — Legendary Creature — Moogle Warrior 1/2
> Lifelink
> Dance — At the beginning of your end step, each player may discard a card. Each player who discarded a card this way draws a card. If a creature card was discarded this way, you create a 1/2 white Moogle creature token with lifelink. Then if a noncreature card was discarded this way, put a +1/+1 counter on each Moogle you control.

The engine says it looks for: `graveyard-ability`, `tribe-moogle`

**P087a** — for `graveyard-ability` the engine would bring:
**Battle Screech** {2}{W}{W} — Sorcery
> Create two 1/1 white Bird creature tokens with flying.
> Flashback—Tap three untapped white creatures you control. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P087b** — for `graveyard-ability` the engine would bring:
**Belonging** {5}{W} — Creature — Elemental Incarnation 6/6
> When this creature enters, create three 1/1 colorless Shapeshifter creature tokens with changeling. (They're every creature type.)
> Encore {6}{W}{W} ({6}{W}{W}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

**P087c** — for `tribe-moogle` the engine would bring:
**Barkform Harvester** {3} — Artifact Creature — Shapeshifter 2/3
> Changeling (This card is every creature type.)
> Reach
> {2}: Put target card from your graveyard on the bottom of your library.

**P087d** — for `tribe-moogle` the engine would bring:
**Bloodline Pretender** {3} — Artifact Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> As this creature enters, choose a creature type.
> Whenever another creature you control of the chosen type enters, put a +1/+1 counter on this creature.

---

### C088
**Grand Master of Flowers** {2}{W}{W} — Legendary Planeswalker — Bahamut
> As long as Grand Master of Flowers has seven or more loyalty counters on him, he's a 7/7 Dragon God creature with flying and indestructible.
> +1: Target creature without first strike, double strike, or vigilance can't attack or block until your next turn.
> +1: Search your library and/or graveyard for a card named Monk of the Open Hand, reveal it, and put it into your hand. If you search your library this way, shuffle.

The engine says it looks for: `card:Monk_of_the_Open_Hand`

**P088a** — for `card:Monk_of_the_Open_Hand` the engine would bring:
**Monk of the Open Hand** {W} — Creature — Elf Monk 1/1
> Flurry of Blows — Whenever you cast your second spell each turn, put a +1/+1 counter on this creature.

---

### C089
**Sauron, the Dark Lord** {3}{U}{B}{R} — Legendary Creature — Avatar Horror 7/6
> Ward—Sacrifice a legendary artifact or legendary creature.
> Whenever an opponent casts a spell, amass Orcs 1.
> Whenever an Army you control deals combat damage to a player, the Ring tempts you.
> Whenever the Ring tempts you, you may discard your hand. If you do, draw four cards.

The engine says it looks for: `evasion-granting`, `ring`

**P089a** — for `evasion-granting` the engine would bring:
**Aphotic Wisps** {B} — Instant
> Target creature becomes black and gains fear until end of turn. (It can't be blocked except by artifact creatures and/or black creatures.)
> Draw a card.

**P089b** — for `evasion-granting` the engine would bring:
**Fae Flight** {1}{U} — Enchantment — Aura
> Flash
> Enchant creature
> When this Aura enters, enchanted creature gains hexproof until end of turn.
> Enchanted creature gets +1/+0 and has flying.

**P089c** — for `ring` the engine would bring:
**Dreadful as the Storm** {2}{U} — Instant
> Target creature has base power and toughness 5/5 until end of turn. The Ring tempts you.

**P089d** — for `ring` the engine would bring:
**Sam's Desperate Rescue** {B} — Sorcery
> Return target creature card from your graveyard to your hand. The Ring tempts you.

---

### C090
**Loathsome Curator** {4}{B} — Creature — Gorgon Wizard 5/4
> Exploit (When this creature enters, you may sacrifice a creature.)
> Menace
> When this creature exploits a creature, destroy target creature you don't control with mana value 3 or less.

The engine says it looks for: `sacrifice`, `death-trigger`

**P090a** — for `death-trigger` the engine would bring:
**Deathcurse Ogre** {5}{B} — Creature — Ogre Warrior 3/3
> When this creature dies, each player loses 3 life.

**P090b** — for `death-trigger` the engine would bring:
**Soul Scourge** {4}{B} — Creature — Nightmare Horror 3/2
> Flying
> When this creature enters, target player loses 3 life.
> When this creature leaves the battlefield, that player gains 3 life.

**P090c** — for `sacrifice` the engine would bring:
**Risen Necroregent** {4}{B} — Creature — Zombie Cat Knight 5/4
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — At the beginning of your end step, create a 2/2 black Zombie creature token.

**P090d** — for `sacrifice` the engine would bring:
**Rendclaw Trow** {2}{B/G} — Creature — Troll 2/2
> Wither (This deals damage to creatures in the form of -1/-1 counters.)
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

---

### C091
**Greel, Mind Raker** {3}{B}{B} — Legendary Creature — Horror Spellshaper 3/3
> {X}{B}, {T}, Discard two cards: Target player discards X cards at random.

The engine says it looks for: `graveyard-ability`

**P091a** — for `graveyard-ability` the engine would bring:
**Sliver Gravemother** {W}{U}{B}{R}{G} — Legendary Creature — Sliver 6/6
> The "legend rule" doesn't apply to Slivers you control.
> Each Sliver creature card in your graveyard has encore {X}, where X is its mana value.
> Encore {5} ({5}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

**P091b** — for `graveyard-ability` the engine would bring:
**Terrus Wurm** {6}{B} — Creature — Zombie Wurm 5/5
> Scavenge {6}{B} ({6}{B}, Exile this card from your graveyard: Put a number of +1/+1 counters equal to this card's power on target creature. Scavenge only as a sorcery.)

---

### C092
**Choreographed Sparks** {R}{R} — Instant
> This spell can't be copied.
> Choose one or both —
> • Copy target instant or sorcery spell you control. You may choose new targets for the copy.
> • Copy target creature spell you control. The copy gains haste and "At the beginning of the end step, sacrifice this token."

The engine says it looks for: `spells`, `etb`

**P092a** — for `etb` the engine would bring:
**Spellgorger Barbarian** {3}{R} — Creature — Human Nightmare Barbarian 3/1
> When this creature enters, discard a card at random.
> When this creature leaves the battlefield, draw a card.

**P092b** — for `etb` the engine would bring:
**Eager Construct** {2} — Artifact Creature — Construct 2/2
> When this creature enters, each player may scry 1. (To scry 1, look at the top card of your library, then you may put that card on the bottom.)

**P092c** — for `spells` the engine would bring:
**Flowstone Strike** {1}{R} — Instant
> Target creature gets +1/-1 and gains haste until end of turn.

**P092d** — for `spells` the engine would bring:
**Dogpile** {3}{R} — Instant
> Dogpile deals damage to any target equal to the number of attacking creatures you control.

---

### C093
**Aetherplasm** {2}{U}{U} — Creature — Illusion 1/1
> Whenever this creature blocks a creature, you may return this creature to its owner's hand. If you do, you may put a creature card from your hand onto the battlefield blocking that creature.

The engine says it looks for: `etb`

**P093a** — for `etb` the engine would bring:
**Bigfin Bouncer** {3}{U} — Creature — Shark Pirate 3/2
> When this creature enters, return target creature an opponent controls to its owner's hand.

**P093b** — for `etb` the engine would bring:
**Syr Elenora, the Discerning** {3}{U}{U} — Legendary Creature — Human Knight */4
> Syr Elenora's power is equal to the number of cards in your hand.
> When Syr Elenora enters, draw a card.
> Spells your opponents cast that target Syr Elenora cost {2} more to cast.

---

### C094
**Sakiko, Mother of Summer** {4}{G}{G} — Legendary Creature — Snake Shaman 3/3
> Whenever a creature you control deals combat damage to a player, add that much {G}. Until end of turn, you don't lose this mana as steps and phases end.

The engine says it looks for: `x-spells`, `mana-sink`

**P094a** — for `x-spells` the engine would bring:
**Benevolent Hydra** {X}{G}{G} — Creature — Hydra 1/1
> This creature enters with X +1/+1 counters on it.
> If one or more +1/+1 counters would be put on another creature you control, that many plus one +1/+1 counters are put on it instead.
> {T}, Remove a +1/+1 counter from this creature: Put a +1/+1 counter on another target creature you control.

**P094b** — for `x-spells` the engine would bring:
**Tyvar's Stand** {X}{G} — Instant
> Target creature you control gets +X/+X and gains hexproof and indestructible until end of turn. (It can't be the target of spells or abilities your opponents control. Damage and effects that say "destroy" don't destroy it.)

**P094c** — for `mana-sink` the engine would bring:
**Bloombrute** {2}{G}{W} — Creature — Plant Elemental 4/4
> Whenever you gain life, draw a card. This ability triggers only once each turn.
> {4}{G}{W}: Target creature gains trample and lifelink until end of turn.

**P094d** — for `mana-sink` the engine would bring:
**Ravenous Leucrocota** {3}{G} — Creature — Beast 2/4
> Vigilance
> {6}{G}: Monstrosity 3. (If this creature isn't monstrous, put three +1/+1 counters on it and it becomes monstrous.)

---

### C095
**The First Doctor** {1}{W}{U} — Legendary Creature — Time Lord Doctor 2/2
> When The First Doctor enters, search your library and/or graveyard for a card named TARDIS, reveal it, and put it into your hand. If you search your library this way, shuffle.
> Whenever you cast a spell with cascade, put a +1/+1 counter on target artifact or creature.

The engine says it looks for: `card:TARDIS`

**P095a** — for `card:TARDIS` the engine would bring:
**TARDIS** {2} — Artifact — Vehicle 2/4
> Flying
> Whenever this Vehicle attacks, if you control a Time Lord, the next spell you cast this turn has cascade and you may planeswalk.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C096
**Snow Devil** {1}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature has flying.
> Enchanted creature has first strike as long as it's blocking and you control a snow land.

The engine says it looks for: `snow`, `saboteur`

**P096a** — for `snow` the engine would bring:
**Coldsteel Heart** {2} — Snow Artifact
> This artifact enters tapped.
> As this artifact enters, choose a color.
> {T}: Add one mana of the chosen color.

**P096b** — for `snow` the engine would bring:
**Berg Strider** {4}{U} — Snow Creature — Giant Wizard 4/4
> When this creature enters, tap target artifact or creature an opponent controls. If {S} was spent to cast this spell, that permanent doesn't untap during its controller's next untap step. ({S} is mana from a snow source.)

**P096c** — for `saboteur` the engine would bring:
**Basim Ibn Ishaq** {U}{B} — Legendary Creature — Human Assassin 2/2
> Whenever you cast a historic spell, draw a card. Basim Ibn Ishaq can't be blocked this turn. This ability triggers only once each turn. (Artifacts, legendaries, and Sagas are historic.)
> Whenever Basim Ibn Ishaq deals combat damage to a player, put a +1/+1 counter on it.

**P096d** — for `saboteur` the engine would bring:
**Shadowmage Infiltrator** {1}{U}{B} — Creature — Human Wizard 1/3
> Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
> Whenever this creature deals combat damage to a player, you may draw a card.

---

### C097
**Rienne, Angel of Rebirth** {2}{R}{G}{W} — Legendary Creature — Angel 5/4
> Flying
> Other multicolored creatures you control get +1/+0.
> Whenever another multicolored creature you control dies, return it to its owner's hand at the beginning of the next end step.

The engine says it looks for: `gold`

**P097a** — for `gold` the engine would bring:
**Sigil Blessing** {G}{W} — Instant
> Until end of turn, target creature you control gets +3/+3 and other creatures you control get +1/+1.

**P097b** — for `gold` the engine would bring:
**Effortless Master** {2}{U}{R} — Creature — Orc Monk 4/3
> Vigilance
> Menace (This creature can't be blocked except by two or more creatures.)
> This creature enters with two +1/+1 counters on it if you've cast two or more spells this turn.

---

### C098
**Neglected Heirloom // Ashmouth Blade** {1} — Artifact — Equipment // Artifact — Equipment
> Equipped creature gets +1/+1.
> When equipped creature transforms, transform this Equipment.
> Equip {1} // Equipped creature gets +3/+3 and has first strike.
> Equip {3}

The engine says it looks for: `transform`

**P098a** — for `transform` the engine would bring:
**Soulcipher Board // Cipherbound Spirit** {1}{U} — Artifact // Creature — Spirit
> This artifact enters with three omen counters on it.
> {1}{U}, {T}: Look at the top two cards of your library. Put one of them into your graveyard.
> Whenever a creature card is put into your graveyard from anywhere, remove an omen counter from this artifact. Then if it has no omen counters on it, transform it. // Flying
> This creature can block only creatures with flying.
> {3}{U}: Draw two cards, then discard a card.

**P098b** — for `transform` the engine would bring:
**Ragged Recluse // Odious Witch** {1}{B} — Creature — Human Peasant // Creature — Human Warlock 2/1
> At the beginning of your end step, if you discarded a card this turn, transform this creature. // Whenever this creature attacks, defending player loses 1 life and you gain 1 life.

---

### C099
**Invasion of Theros // Ephara, Ever-Sheltering** {2}{W} — Battle — Siege // Legendary Enchantment Creature — God
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, search your library for an Aura, God, or Demigod card, reveal it, put it into your hand, then shuffle. // Ephara has lifelink and indestructible as long as you control at least three other enchantments.
> Whenever another enchantment you control enters, draw a card.

The engine says it looks for: `enchantments`, `tribe-demigod`, `auras`

**P099a** — for `enchantments` the engine would bring:
**Thassa's Devourer** {4}{U} — Enchantment Creature — Elemental 2/6
> Constellation — Whenever this creature or another enchantment you control enters, target player mills two cards.

**P099b** — for `enchantments` the engine would bring:
**Flood the Engine** {2}{U} — Enchantment — Aura
> Enchant creature or Vehicle
> When this Aura enters, tap enchanted permanent.
> Enchanted permanent loses all abilities and doesn't untap during its controller's untap step.

**P099c** — for `auras` the engine would bring:
**Battle Mastery** {2}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature has double strike. (It deals both first-strike and regular combat damage.)

**P099d** — for `auras` the engine would bring:
**Detained by Legionnaires** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't attack or block.

**P099e** — for `tribe-demigod` the engine would bring:
**Mistwalker** {2}{U} — Creature — Shapeshifter 1/4
> Changeling (This card is every creature type.)
> Flying
> {1}{U}: This creature gets +1/-1 until end of turn.

**P099f** — for `tribe-demigod` the engine would bring:
**Chitinous Graspling** {3}{G/U} — Creature — Shapeshifter 3/4
> Changeling (This card is every creature type.)
> Reach

---

### C100
**Spectral Flight** {1}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 and has flying.

The engine says it looks for: `saboteur`

**P100a** — for `saboteur` the engine would bring:
**Nimble Brigand** {2}{U} — Creature — Human Rogue 1/3
> This creature can't be blocked if you've committed a crime this turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)
> Whenever this creature deals combat damage to a player, draw a card.

**P100b** — for `saboteur` the engine would bring:
**Augury Adept** {1}{W/U}{W/U} — Creature — Kithkin Wizard 2/2
> Whenever this creature deals combat damage to a player, reveal the top card of your library and put that card into your hand. You gain life equal to its mana value.

---

### C101
**Ral Zarek** {2}{U}{R} — Legendary Planeswalker — Ral
> +1: Tap target permanent, then untap another target permanent.
> −2: Ral Zarek deals 3 damage to any target.
> −7: Flip five coins. Take an extra turn after this one for each coin that comes up heads.

The engine says it looks for: `tap-ability`

**P101a** — for `tap-ability` the engine would bring:
**Zephyr Scribe** {2}{U} — Creature — Human Monk 2/1
> {U}, {T}: Draw a card, then discard a card.
> Whenever you cast a noncreature spell, untap this creature.

**P101b** — for `tap-ability` the engine would bring:
**Tam, Mindful First-Year** {1}{G/U} — Legendary Creature — Gorgon Wizard 2/2
> Each other creature you control has hexproof from each of its colors.
> {T}: Target creature you control becomes all colors until end of turn.

---

### C102
**Robe of the Archmagi** {2}{U} — Artifact — Equipment
> Whenever equipped creature deals combat damage to a player, you draw that many cards.
> Equip {4}
> Equip Shaman, Warlock, or Wizard {1}

The engine says it looks for: `tribe-shaman|warlock|wizard`, `evasion-granting`

**P102a** — for `tribe-shaman|warlock|wizard` the engine would bring:
**Terraformer** {2}{U} — Creature — Human Wizard 2/2
> {1}: Choose a basic land type. Each land you control becomes that type until end of turn.

**P102b** — for `tribe-shaman|warlock|wizard` the engine would bring:
**Duskmantle Guildmage** {U}{B} — Creature — Human Wizard 2/2
> {1}{U}{B}: Whenever a card is put into an opponent's graveyard from anywhere this turn, that player loses 1 life.
> {2}{U}{B}: Target player mills two cards.

**P102c** — for `evasion-granting` the engine would bring:
**Vela the Night-Clad** {4}{U}{B} — Legendary Creature — Human Wizard 4/4
> Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
> Other creatures you control have intimidate.
> Whenever Vela or another creature you control leaves the battlefield, each opponent loses 1 life.

**P102d** — for `evasion-granting` the engine would bring:
**Dalakos, Crafter of Wonders** {1}{U}{R} — Legendary Creature — Merfolk Artificer 2/4
> {T}: Add {C}{C}. Spend this mana only to cast artifact spells or activate abilities of artifacts.
> Equipped creatures you control have flying and haste.

---

### C103
**Tribal Forcemage** {1}{G} — Creature — Elf Wizard 1/1
> Morph {1}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
> When this creature is turned face up, creatures of the creature type of your choice get +2/+2 and gain trample until end of turn.

The engine says it looks for: `tribe-any`, `morph`

**P103a** — for `morph` the engine would bring:
**Conductive Machete** {4} — Artifact — Equipment
> When this Equipment enters, manifest dread, then attach this Equipment to that creature. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)
> Equipped creature gets +2/+1.
> Equip {4}

**P103b** — for `morph` the engine would bring:
**Formless Nurturing** {3}{G} — Sorcery
> Manifest the top card of your library, then put a +1/+1 counter on it. (To manifest a card, put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

**P103c** — for `tribe-any` the engine would bring:
**Elfhame Wurm** {4}{G} — Creature — Wurm 5/4
> Vigilance, trample

**P103d** — for `tribe-any` the engine would bring:
**Spuzzem Strategist** {3}{G} — Creature — Spuzzem Advisor 4/4
> You make all choices for Spuzzems you control.

---

### C104
**Koll, the Forgemaster** {R}{W} — Legendary Creature — Dwarf Warrior 2/2
> Whenever another nontoken creature you control dies, if it was enchanted or equipped, return it to its owner's hand.
> Creature tokens you control that are enchanted or equipped get +1/+1.

The engine says it looks for: `equipment`, `tokens`

**P104a** — for `equipment` the engine would bring:
**Manaforce Mace** {4} — Artifact — Equipment
> Domain — Equipped creature gets +1/+1 for each basic land type among lands you control.
> Equip {3}

**P104b** — for `equipment` the engine would bring:
**Dwarven Mattock** {2} — Artifact — Equipment
> When this Equipment enters, attach it to target Dwarf you control.
> Equipped creature gets +2/+2 and has ward {1}. (Whenever equipped creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P104c** — for `tokens` the engine would bring:
**Rith's Charm** {R}{G}{W} — Instant
> Choose one —
> • Destroy target nonbasic land.
> • Create three 1/1 green Saproling creature tokens.
> • Prevent all damage a source of your choice would deal this turn.

**P104d** — for `tokens` the engine would bring:
**Vulshok Splitter** {3}{R} — Artifact — Equipment
> For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.)
> Equipped creature gets +2/+0.
> Equip {2}{R} ({2}{R}: Attach to target creature you control. Equip only as a sorcery.)

---

### C105
**Sosuke's Summons** {2}{G} — Sorcery
> Create two 1/1 green Snake creature tokens.
> Whenever a nontoken Snake you control enters, you may return this card from your graveyard to your hand.

The engine says it looks for: `tribe-snake`, `discard`, `mill`

**P105a** — for `discard` the engine would bring:
**Crashing Centaur** {4}{G}{G} — Creature — Centaur 3/4
> {G}, Discard a card: This creature gains trample until end of turn.
> Threshold — As long as there are seven or more cards in your graveyard, this creature gets +2/+2 and has shroud. (It can't be the target of spells or abilities.)

**P105b** — for `discard` the engine would bring:
**Elaborate Firecannon** {2} — Artifact
> This artifact doesn't untap during your untap step.
> {4}, {T}: This artifact deals 2 damage to any target.
> At the beginning of your upkeep, you may discard a card. If you do, untap this artifact.

**P105c** — for `mill` the engine would bring:
**Kagha, Shadow Archdruid** {2}{B}{G} — Legendary Creature — Elf Druid 1/4
> Whenever Kagha attacks, it gains deathtouch until end of turn. Mill two cards. (Put the top two cards of your library into your graveyard.)
> Once during each of your turns, you may play a land or cast a permanent spell from among cards in your graveyard that were put there from your library this turn.

**P105d** — for `mill` the engine would bring:
**Eivor, Wolf-Kissed** {3}{R}{G}{W} — Legendary Creature — Human Assassin Warrior 7/6
> Trample, haste
> Whenever Eivor deals combat damage to a player, you mill that many cards. You may put a Saga card and/or a land card from among them onto the battlefield.

**P105e** — for `tribe-snake` the engine would bring:
**Chomping Changeling** {2}{G} — Creature — Shapeshifter 1/2
> Changeling (This card is every creature type.)
> When this creature enters, destroy up to one target artifact or enchantment.

**P105f** — for `tribe-snake` the engine would bring:
**Fanatic of Rhonas** {1}{G} — Creature — Snake Druid 1/4
> {T}: Add {G}.
> Ferocious — {T}: Add {G}{G}{G}{G}. Activate only if you control a creature with power 4 or greater.
> Eternalize {2}{G}{G} ({2}{G}{G}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Snake Druid with no mana cost. Eternalize only as a sorcery.)

---

### C106
**Seed the Land** {2}{G}{G} — Enchantment
> Whenever a land enters, its controller creates a 1/1 green Snake creature token.

The engine says it looks for: `landfall`

**P106a** — for `landfall` the engine would bring:
**Rampant Rejuvenator** {3}{G} — Creature — Plant Hydra 0/0
> This creature enters with two +1/+1 counters on it.
> When this creature dies, search your library for up to X basic land cards, where X is this creature's power, put them onto the battlefield, then shuffle.

**P106b** — for `landfall` the engine would bring:
**Khalni Heart Expedition** {1}{G} — Enchantment
> Landfall — Whenever a land you control enters, you may put a quest counter on this enchantment.
> Remove three quest counters from this enchantment and sacrifice it: Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

---

### C107
**In Thrall to the Pit** {3}{R} — Sorcery
> Kicker {2}{B} (You may pay an additional {2}{B} as you cast this spell.)
> Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. If this spell was kicked, sacrifice that creature at the beginning of the next end step.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P107a** — for `sac-outlet` the engine would bring:
**Tavern Scoundrel** {1}{R} — Creature — Human Rogue 1/3
> Whenever you win a coin flip, create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")
> {1}, {T}, Sacrifice another permanent: Flip a coin.

**P107b** — for `sac-outlet` the engine would bring:
**Metalhead** {4}{U} — Legendary Artifact Creature — Robot Turtle 4/4
> When Metalhead enters, return up to one other target artifact or creature to its owner's hand.
> {R}, Sacrifice another artifact: Put a +1/+1 counter on Metalhead. He gains menace and haste until end of turn.

**P107c** — for `sacrifice` the engine would bring:
**Joo Dee, One of Many** {1}{B} — Creature — Human Advisor 2/2
> {B}, {T}: Surveil 1. Create a token that's a copy of this creature, then sacrifice an artifact or creature. Activate only as a sorcery. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)

**P107d** — for `sacrifice` the engine would bring:
**Starfleet Security** {R} — Creature — Human Officer 1/1
> Haste
> When this creature dies during your turn, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

---

### C108
**The Bloodsky Massacre** {1}{B}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Create a 2/3 red Demon Berserker creature token with menace.
> II — Whenever a Berserker attacks this turn, you draw a card and you lose 1 life.
> III — Add {R} for each Berserker you control. Until end of turn, you don't lose this mana as steps and phases end.

The engine says it looks for: `tribe-berserker`

**P108a** — for `tribe-berserker` the engine would bring:
**Roxxon Brutes** {4}{B} — Creature — Human Berserker Villain 4/4
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever you draw your second card each turn, put a +1/+1 counter on target creature.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P108b** — for `tribe-berserker` the engine would bring:
**Nameless Inversion** {1}{B} — Kindred Instant — Shapeshifter
> Changeling (This card is every creature type.)
> Target creature gets +3/-3 and loses all creature types until end of turn.

---

### C109
**Estinien Varlineau** {2}{W}{B} — Legendary Creature — Elf Warrior 3/3
> Whenever you cast a noncreature spell, put a +1/+1 counter on Estinien Varlineau. It gains flying until end of turn.
> At the beginning of your second main phase, you draw X cards and lose X life, where X is the number of your opponents who were dealt combat damage by Estinien Varlineau or a Dragon this turn.

The engine says it looks for: `spells`, `tribe-dragon`

**P109a** — for `spells` the engine would bring:
**Eaten Alive** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or pay {3}{B}.
> Exile target creature or planeswalker.

**P109b** — for `spells` the engine would bring:
**Settle Beyond Reality** {4}{W} — Sorcery
> Choose one or both —
> • Exile target creature you don't control.
> • Exile target creature you control, then return it to the battlefield under its owner's control.

**P109c** — for `tribe-dragon` the engine would bring:
**Barkform Harvester** {3} — Artifact Creature — Shapeshifter 2/3
> Changeling (This card is every creature type.)
> Reach
> {2}: Put target card from your graveyard on the bottom of your library.

**P109d** — for `tribe-dragon` the engine would bring:
**Eternal Dragon** {5}{W}{W} — Creature — Dragon Spirit 5/5
> Flying
> {3}{W}{W}: Return this card from your graveyard to your hand. Activate only during your upkeep.
> Plainscycling {2} ({2}, Discard this card: Search your library for a Plains card, reveal it, put it into your hand, then shuffle.)

---

### C110
**Knight of the Stampede** {3}{G} — Creature — Human Knight 2/4
> Dinosaur spells you cast cost {2} less to cast.

The engine says it looks for: `tribe-dinosaur`

**P110a** — for `tribe-dinosaur` the engine would bring:
**Rampaging Brontodon** {5}{G}{G} — Creature — Dinosaur 7/7
> Trample
> Whenever this creature attacks, it gets +1/+1 until end of turn for each land you control.

**P110b** — for `tribe-dinosaur` the engine would bring:
**Masked Vandal** {1}{G} — Creature — Shapeshifter 1/3
> Changeling (This card is every creature type.)
> When this creature enters, you may exile a creature card from your graveyard. If you do, exile target artifact or enchantment an opponent controls.

---

### C111
**Nissa, Worldsoul Speaker** {3}{G} — Legendary Creature — Elf Druid 3/3
> Landfall — Whenever a land you control enters, you get {E}{E} (two energy counters).
> You may pay eight {E} rather than pay the mana cost for permanent spells you cast.

The engine says it looks for: `landfall`

**P111a** — for `landfall` the engine would bring:
**Primal Growth** {2}{G} — Sorcery
> Kicker—Sacrifice a creature. (You may sacrifice a creature in addition to any other costs as you cast this spell.)
> Search your library for a basic land card, put that card onto the battlefield, then shuffle. If this spell was kicked, instead search your library for up to two basic land cards, put them onto the battlefield, then shuffle.

**P111b** — for `landfall` the engine would bring:
**Llanowar Scout** {1}{G} — Creature — Elf Scout 1/3
> {T}: You may put a land card from your hand onto the battlefield.

---

### C112
**Frodo, Sauron's Bane** {W} — Legendary Creature — Halfling Citizen 1/2
> {W/B}{W/B}: If Frodo is a Citizen, it becomes a Halfling Scout with base power and toughness 2/3 and lifelink.
> {B}{B}{B}: If Frodo is a Scout, it becomes a Halfling Rogue with "Whenever this creature deals combat damage to a player, that player loses the game if the Ring has tempted you four or more times this game. Otherwise, the Ring tempts you."

The engine says it looks for: `ring`

**P112a** — for `ring` the engine would bring:
**Uruk-hai Berserker** {2}{B} — Creature — Orc Berserker 3/2
> When this creature enters, the Ring tempts you.

**P112b** — for `ring` the engine would bring:
**Gollum, Patient Plotter** {1}{B} — Legendary Creature — Halfling Horror 3/1
> When Gollum leaves the battlefield, the Ring tempts you.
> {B}, Sacrifice a creature: Return this card from your graveyard to your hand. Activate only as a sorcery.

---

### C113
**Azorius Aethermage** {1}{W}{U} — Creature — Human Wizard 1/1
> Whenever a permanent is returned to your hand, you may pay {1}. If you do, draw a card.

The engine says it looks for: `etb`, `bounce`

**P113a** — for `bounce` the engine would bring:
**Ice Magic** {1}{U} — Instant
> Tiered (Choose one additional cost.)
> • Blizzard — {0} — Return target creature to its owner's hand.
> • Blizzara — {2} — Target creature's owner puts it on their choice of the top or bottom of their library.
> • Blizzaga — {5}{U} — Target creature's owner shuffles it into their library.

**P113b** — for `bounce` the engine would bring:
**Stern Dismissal** {U} — Instant
> Return target creature or enchantment an opponent controls to its owner's hand.

**P113c** — for `etb` the engine would bring:
**Glint Hawk** {W} — Creature — Bird 2/2
> Flying
> When this creature enters, sacrifice it unless you return an artifact you control to its owner's hand.

**P113d** — for `etb` the engine would bring:
**Gale Swooper** {3}{W} — Creature — Griffin 3/2
> Flying
> When this creature enters, target creature gains flying until end of turn.

---

### C114
**Vampires' Vengeance** {2}{R} — Instant
> Vampires' Vengeance deals 2 damage to each non-Vampire creature. Create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

The engine says it looks for: `tribe-vampire`

**P114a** — for `tribe-vampire` the engine would bring:
**Rooftop Percher** {5} — Creature — Shapeshifter 3/3
> Changeling (This card is every creature type.)
> Flying
> When this creature enters, exile up to two target cards from graveyards. You gain 3 life.

**P114b** — for `tribe-vampire` the engine would bring:
**Feisty Spikeling** {1}{R/W} — Creature — Shapeshifter 2/1
> Changeling (This card is every creature type.)
> During your turn, this creature has first strike.

---

### C115
**Paradox Engine** {5} — Legendary Artifact
> Whenever you cast a spell, untap all nonland permanents you control.

The engine says it looks for: `tap-ability`, `spells`

**P115a** — for `tap-ability` the engine would bring:
**Giant Oyster** {2}{U}{U} — Creature — Oyster 0/3
> You may choose not to untap this creature during your untap step.
> {T}: For as long as this creature remains tapped, target tapped creature doesn't untap during its controller's untap step, and at the beginning of each of your draw steps, put a -1/-1 counter on that creature. When this creature leaves the battlefield or becomes untapped, remove all -1/-1 counters from the creature.

**P115b** — for `tap-ability` the engine would bring:
**Arni, Humble Scribe** {2}{U} — Legendary Creature — Human Wizard 3/2
> Whenever another nontoken creature you control enters, untap Arni.
> {T}: Draw a card, then discard a card.

**P115c** — for `spells` the engine would bring:
**Regrowth** {1}{G} — Sorcery
> Return target card from your graveyard to your hand.

**P115d** — for `spells` the engine would bring:
**You Find a Cursed Idol** {1}{G} — Sorcery
> Choose one —
> • Smash It — Destroy target artifact.
> • Lift the Curse — Destroy target enchantment.
> • Steal Its Eyes — Create a Treasure token and venture into the dungeon. (Enter the first room or advance to the next room.)

---

### C116
**Broodspinner** {B}{G} — Creature — Spider 2/3
> Reach
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> {4}{B}{G}, {T}, Sacrifice this creature: Create a number of 1/1 black and green Insect creature tokens with flying equal to the number of card types among cards in your graveyard.

The engine says it looks for: `graveyard`, `graveyard-ability`

**P116a** — for `graveyard-ability` the engine would bring:
**Wreck and Rebuild** {1}{R}{G} — Sorcery
> Choose one —
> • Destroy target artifact or enchantment.
> • Mill five cards, then you may put a land card from your graveyard onto the battlefield tapped.
> Flashback {3}{R}{G}

**P116b** — for `graveyard-ability` the engine would bring:
**Increasing Savagery** {2}{G}{G} — Sorcery
> Put five +1/+1 counters on target creature. If this spell was cast from a graveyard, put ten +1/+1 counters on that creature instead.
> Flashback {5}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P116c** — for `graveyard` the engine would bring:
**Faerie Macabre** {1}{B}{B} — Creature — Faerie Rogue 2/2
> Flying
> Discard this card: Exile up to two target cards from graveyards.

**P116d** — for `graveyard` the engine would bring:
**Intimidation Tactics** {B} — Sorcery
> Target opponent reveals their hand. You choose an artifact or creature card from it. Exile that card.
> Cycling {3} ({3}, Discard this card: Draw a card.)

---

### C117
**Winter's Rest** {1}{U} — Snow Enchantment — Aura
> Enchant creature
> When this Aura enters, tap enchanted creature.
> As long as you control another snow permanent, enchanted creature doesn't untap during its controller's untap step.

The engine says it looks for: `snow`

**P117a** — for `snow` the engine would bring:
**Pilfering Hawk** {1}{U} — Snow Creature — Bird 1/2
> Flying
> {S}, {T}: Draw a card, then discard a card. ({S} can be paid with one mana from a snow source.)

**P117b** — for `snow` the engine would bring:
**Coldsteel Heart** {2} — Snow Artifact
> This artifact enters tapped.
> As this artifact enters, choose a color.
> {T}: Add one mana of the chosen color.

---

### C118
**Ragefire Hellkite** {4}{R}{R} — Creature — Dragon 5/3
> Flying
> Whenever this creature attacks, you may sacrifice another creature. If you do, this creature gains double strike until end of turn.

The engine says it looks for: `sacrifice`, `death-trigger`

**P118a** — for `sacrifice` the engine would bring:
**The Underworld Cookbook** {1} — Artifact — Book
> {T}, Discard a card: Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {4}, {T}, Sacrifice this artifact: Return target creature card from your graveyard to your hand.

**P118b** — for `sacrifice` the engine would bring:
**Young Red Dragon // Bathe in Gold** {3}{R} // {1}{R} — Creature — Dragon // Instant — Adventure 3/2
> Flying
> This creature can't block. // Create a Treasure token. (Then exile this card. You may cast the creature later from exile.)

**P118c** — for `death-trigger` the engine would bring:
**Stangg** {4}{R}{G} — Legendary Creature — Human Warrior 3/4
> When Stangg enters, create Stangg Twin, a legendary 3/4 red and green Human Warrior creature token. Exile that token when Stangg leaves the battlefield. Sacrifice Stangg when that token leaves the battlefield.

**P118d** — for `death-trigger` the engine would bring:
**Pyretic Prankster // Glistening Goremonger** {1}{R} — Creature — Devil // Creature — Phyrexian Devil 2/1
> {3}{B/P}: Transform this creature. Activate only as a sorcery. ({B/P} can be paid with either {B} or 2 life.) // When this creature dies, each opponent sacrifices an artifact or creature of their choice.

---

### C119
**Roshan, Hidden Magister** {3}{B} — Legendary Creature — Human Assassin 4/4
> Other creatures you control are Assassins in addition to their other types. The same is true for creature spells you control and creature cards you own that aren't on the battlefield.
> Face-down creatures you control have menace.
> Whenever a permanent you control is turned face up, you draw a card and you lose 1 life.

The engine says it looks for: `saboteur`, `morph`

**P119a** — for `saboteur` the engine would bring:
**Urgoros, the Empty One** {4}{B}{B} — Legendary Creature — Specter 4/3
> Flying
> Whenever Urgoros deals combat damage to a player, that player discards a card at random. If the player can't, you draw a card.

**P119b** — for `saboteur` the engine would bring:
**Festerleech** {B} — Creature — Zombie Leech 1/1
> Whenever this creature deals combat damage to a player, you mill two cards.
> {1}{B}: This creature gets +2/+2 until end of turn. Activate only once each turn.

**P119c** — for `morph` the engine would bring:
**Qarsi High Priest** {B} — Creature — Human Cleric 0/2
> {1}{B}, {T}, Sacrifice another creature: Manifest the top card of your library. (Put that card onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

**P119d** — for `morph` the engine would bring:
**Killer's Mask** {2}{B} — Artifact — Equipment
> When this Equipment enters, manifest dread, then attach this Equipment to that creature. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)
> Equipped creature has menace.
> Equip {2}

---

### C120
**Gathering Throng** {2}{W} — Creature — Human Citizen 3/1
> When this creature enters, you may search your library for any number of cards named Gathering Throng, reveal them, put them into your hand, then shuffle.

The engine says it looks for: `card:Gathering_Throng`

(no card in the pool supplies `card:Gathering_Throng`)
