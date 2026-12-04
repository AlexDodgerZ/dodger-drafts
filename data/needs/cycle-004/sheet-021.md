# Needs reading sheet

Read docs/needs-brief.md first. One answer line per card, in this order:

    Card Name | need: tag, tag | want: tag, tag | why: a short clause

## Tags the engine can match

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
- `graveyard-ability`: Does something from your own graveyard: cast from there (flashback, escape, disturb), returns by itself (unearth, embalm), or has an ability that work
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
- `tribe-<type>`, `card:Exact_Name`, `has:type+mv<=N`, `devotion-W/U/B/R/G`; anything else after a question mark: `?plain words`

# Cards

## Topiary Lecturer
{2}{G} — Creature — Elf Druid — 1/2 — uncommon
Increment (Whenever you cast a spell, if the amount of mana you spent is greater than this creature's power or toughness, put a +1/+1 counter on this creature.)
{T}: Add an amount of {G} equal to this creature's power.

## Wedding Ring
{2}{W}{W} — Artifact — mythic
When this artifact enters, if it was cast, target opponent creates a token that's a copy of it.
Whenever an opponent who controls an artifact named Wedding Ring draws a card during their turn, you draw a card.
Whenever an opponent who controls an artifact named Wedding Ring gains life during their turn, you gain that much life.

## Hound of the Farbogs
{4}{B} — Creature — Zombie Dog — 5/3 — common
Delirium — This creature has menace as long as there are four or more card types among cards in your graveyard. (A creature with menace can't be blocked except by two or more creatures.)

## Harald Unites the Elves
{2}{B}{G} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Mill three cards. You may put an Elf or Tyvar card from your graveyard onto the battlefield.
II — Put a +1/+1 counter on each Elf you control.
III — Whenever an Elf you control attacks this turn, target creature an opponent controls gets -1/-1 until end of turn.

## Poised Practitioner
{2}{W} — Creature — Human Monk — 2/3 — common
Flurry — Whenever you cast your second spell each turn, put a +1/+1 counter on this creature. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Folk of An-Havva
{G} — Creature — Human — 1/1 — common
Whenever this creature blocks, it gets +2/+0 until end of turn.

## Sorceress Queen
{1}{B}{B} — Creature — Human Wizard Sorcerer — 1/1 — rare
{T}: Target creature other than this creature has base power and toughness 0/2 until end of turn.

## Yenna, Redtooth Regent
{2}{G}{W} — Legendary Creature — Elf Noble — 4/4 — rare
{2}, {T}: Choose target enchantment you control that doesn't have the same name as another permanent you control. Create a token that's a copy of it, except it isn't legendary. If the token is an Aura, untap Yenna, then scry 2. Activate only as a sorcery.

## Deluxe Dragster
{4}{U} — Artifact — Vehicle — 4/3 — rare
This Vehicle can't be blocked except by Vehicles.
Whenever this Vehicle deals combat damage to a player, you may cast target instant or sorcery card from that player's graveyard without paying its mana cost. If that spell would be put into a graveyard, exile it instead.
Crew 2

## Havoc Jester
{4}{R} — Creature — Devil — 5/5 — uncommon
Whenever you sacrifice a permanent, this creature deals 1 damage to any target.

## Abyssal Nightstalker
{3}{B} — Creature — Nightstalker — 2/2 — uncommon
Whenever this creature attacks and isn't blocked, defending player discards a card.

## Xanathar, Guild Kingpin
{4}{U}{B} — Legendary Creature — Beholder — 5/6 — mythic
At the beginning of your upkeep, choose target opponent. Until end of turn, that player can't cast spells, you may look at the top card of their library any time, you may play the top card of their library, and you may spend mana as though it were mana of any color to cast spells this way.

## Brightmare
{2}{W} — Creature — Unicorn — 2/3 — uncommon
When this creature enters, tap up to one target creature. You gain life equal to that creature's power.

## Calix, Destiny's Hand
{2}{G}{W} — Legendary Planeswalker — Calix — mythic
+1: Look at the top four cards of your library. You may reveal an enchantment card from among them and put that card into your hand. Put the rest on the bottom of your library in a random order.
−3: Exile target creature or enchantment you don't control until target enchantment you control leaves the battlefield.
−7: Return all enchantment cards from your graveyard to the battlefield.

## Scorpion Sentinel
{1}{U} — Artifact Creature — Robot Scorpion — 1/4 — common
As long as you control seven or more lands, this creature gets +3/+0.

## Stick Together
{3}{W}{W} — Sorcery — rare
Each player chooses a party from among creatures they control, then sacrifices the rest. (To choose a party, choose up to one each of Cleric, Rogue, Warrior, and Wizard.)

## Flywheel Racer
{2} — Artifact — Vehicle — 3/2 — common
Vigilance
{T}: Add one mana of any color. Activate only if this permanent is a creature.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Sautekh Immortal
{2}{B} — Artifact Creature — Necron — 2/2 — uncommon
Flash
Elite Troops — This creature enters with a +1/+1 counter on it for each creature that died this turn.

## The Gitrog, Ravenous Ride
{3}{B}{G} — Legendary Creature — Frog Horror Mount — 6/5 — mythic
Trample, haste
Whenever The Gitrog deals combat damage to a player, you may sacrifice a creature that saddled it this turn. If you do, draw X cards, then put up to X land cards from your hand onto the battlefield tapped, where X is the sacrificed creature's power.
Saddle 1

## Ogre Chitterlord
{4}{R}{R} — Creature — Ogre Warrior — 6/5 — rare
Menace
Whenever this creature enters or attacks, create two 1/1 black Rat creature tokens with "This token can't block." Then if you control five or more Rats, each Rat you control gets +2/+0 until end of turn.

## Captive Weird // Compleated Conjurer
{U} — Creature — Weird // Creature — Phyrexian Weird — 1/3 — uncommon
Defender
{3}{R/P}: Transform this creature. Activate only as a sorcery. ({R/P} can be paid with either {R} or 2 life.) // When this creature transforms into Compleated Conjurer, exile the top card of your library. Until the end of your next turn, you may play that card.

## Ringskipper
{1}{U} — Creature — Faerie Wizard — 1/1 — common
Flying
When this creature dies, clash with an opponent. If you win, return this card to its owner's hand. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Burning Sands
{3}{R}{R} — Enchantment — rare
Whenever a creature dies, that creature's controller sacrifices a land of their choice.

## Belladonna Took
{1}{W} — Legendary Creature — Halfling Citizen — 2/2 — rare
Whenever a token you control enters, you gain 1 life if this is the first time this ability has resolved this turn. If it's the second time, draw a card. If it's the third time, put a +1/+1 counter on each creature you control.

## Aetherflame Wall
{1}{R} — Creature — Wall — 0/4 — common
Defender
This creature can block creatures with shadow as though they didn't have shadow.
{R}: This creature gets +1/+0 until end of turn.

## Klothys's Design
{5}{G} — Sorcery — uncommon
Creatures you control get +X/+X until end of turn, where X is your devotion to green. (Each {G} in the mana costs of permanents you control counts toward your devotion to green.)

## Crested Sunmare
{3}{W}{W} — Creature — Horse — 5/5 — mythic
Other Horses you control have indestructible.
At the beginning of each end step, if you gained life this turn, create a 5/5 white Horse creature token.

## Tanglebloom
{1} — Artifact — uncommon
{1}, {T}: You gain 1 life.

## Skirk Shaman
{1}{R}{R} — Creature — Goblin Shaman — 2/2 — common
This creature can't be blocked except by artifact creatures and/or red creatures.

## Pause for Reflection
{2}{G} — Instant — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Prevent all combat damage that would be dealt this turn.

## Shambling Remains
{1}{B}{R} — Creature — Zombie Horror — 4/3 — uncommon
This creature can't block.
Unearth {B}{R} ({B}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Caught in the Crossfire
{R}{R} — Instant — uncommon
Spree (Choose one or more additional costs.)
+ {1} — Caught in the Crossfire deals 2 damage to each outlaw creature. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)
+ {1} — Caught in the Crossfire deals 2 damage to each non-outlaw creature.

## Demolition Field
(no cost) — Land — uncommon
{T}: Add {C}.
{2}, {T}, Sacrifice this land: Destroy target nonbasic land an opponent controls. That land's controller may search their library for a basic land card, put it onto the battlefield, then shuffle. You may search your library for a basic land card, put it onto the battlefield, then shuffle.

## Irini Sengir
{2}{B}{B} — Legendary Creature — Vampire Dwarf — 2/2 — uncommon
Green enchantment spells and white enchantment spells cost {2} more to cast.

## Glowing Anemone
{3}{U} — Creature — Jellyfish Beast — 1/3 — uncommon
When this creature enters, you may return target land to its owner's hand.

## Jubilant Skybonder
{1}{W/U}{W/U} — Creature — Human Wizard — 2/2 — uncommon
Flying
Creatures you control with flying have "Spells your opponents cast that target this creature cost {2} more to cast."

## Torture Chamber
{3} — Artifact — rare
At the beginning of your upkeep, put a pain counter on this artifact.
At the beginning of your end step, this artifact deals damage to you equal to the number of pain counters on it.
{1}, {T}, Remove all pain counters from this artifact: It deals damage to target creature equal to the number of pain counters removed this way.

## Uneasy Alliance
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block.
{5}, Sacrifice this Aura: Exile enchanted creature. You create a 1/1 black Ninja creature token. Activate only as a sorcery.

## Flaming Fist Officer
{2}{W} — Creature — Gnome Soldier — 2/2 — common
Whenever another creature you control leaves the battlefield, put a +1/+1 counter on this creature.

## Rotting Giant
{1}{B} — Creature — Zombie Giant — 3/3 — uncommon
Whenever this creature attacks or blocks, sacrifice it unless you exile a card from your graveyard.

## Chandra, Acolyte of Flame
{1}{R}{R} — Legendary Planeswalker — Chandra — rare
0: Put a loyalty counter on each red planeswalker you control.
0: Create two 1/1 red Elemental creature tokens. They gain haste. Sacrifice them at the beginning of the next end step.
−2: You may cast target instant or sorcery card with mana value 3 or less from your graveyard. If that spell would be put into your graveyard, exile it instead.

## Vampire's Kiss
{1}{B} — Sorcery — common
Target player loses 2 life and you gain 2 life. Create two Blood tokens. (They're artifacts with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

## Stasis Cell
{4}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature doesn't untap during its controller's untap step.
{3}{U}: Attach this Aura to target creature.

## Vishgraz, the Doomhive
{2}{W}{B}{G} — Legendary Creature — Phyrexian Insect — 3/3 — mythic
Menace, toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
When Vishgraz enters, create three 1/1 colorless Phyrexian Mite artifact creature tokens with toxic 1 and "This token can't block."
Vishgraz gets +1/+1 for each poison counter your opponents have.

## Kazandu Blademaster
{W}{W} — Creature — Human Soldier Ally — 1/1 — uncommon
First strike, vigilance
Whenever this creature or another Ally you control enters, you may put a +1/+1 counter on this creature.

## Blood Pet
{B} — Creature — Thrull — 1/1 — common
Sacrifice this creature: Add {B}.

## Termination Facilitator
{1}{B} — Creature — Human Assassin — 1/3 — rare
{T}: Put a bounty counter on target creature or planeswalker. Activate only as a sorcery.
Whenever a creature or planeswalker an opponent controls with a bounty counter on it is dealt damage, destroy it.

## Zenith Flare
{2}{R}{W} — Instant — uncommon
Zenith Flare deals X damage to any target and you gain X life, where X is the number of cards with a cycling ability in your graveyard.

## Izzet Keyrune
{3} — Artifact — uncommon
{T}: Add {U} or {R}.
{U}{R}: Until end of turn, this artifact becomes a 2/1 blue and red Elemental artifact creature.
Whenever this artifact deals combat damage to a player, you may draw a card. If you do, discard a card.

## Extract Power
{5}{U} — Sorcery — rare
Look at the top card of each player's library, then exile those cards face down. You may play them without paying their mana costs for as long as they remain exiled.

## Plagued Rusalka
{B} — Creature — Spirit — 1/1 — common
{B}, Sacrifice a creature: Target creature gets -1/-1 until end of turn.

## Loxodon Peacekeeper
{1}{W} — Creature — Elephant Soldier — 4/4 — rare
At the beginning of your upkeep, the player with the lowest life total gains control of this creature. If two or more players are tied for lowest life total, you choose one of them, and that player gains control of this creature.

## Indentured Djinn
{1}{U}{U} — Creature — Djinn — 4/4 — uncommon
Flying
When this creature enters, each other player may draw up to three cards.

## Decadent Dragon // Expensive Taste
{2}{R}{R} // {2}{B} — Creature — Dragon // Instant — Adventure — 4/4 — rare
Flying, trample
Whenever this creature attacks, create a Treasure token. // Exile the top two cards of target opponent's library face down. You may look at and play those cards for as long as they remain exiled.

## Daring Demolition
{2}{B}{B} — Sorcery — common
Destroy target creature or Vehicle.

## Zygon Infiltrator
{2}{U} — Creature — Alien Shapeshifter Soldier — 3/2 — uncommon
Body-print — {2}{U}: Tap another target creature and put a stun counter on it. This creature becomes a copy of that creature for as long as that creature remains tapped. Activate only as a sorcery. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Reputable Merchant
{2/W}{2/B}{2/G} — Creature — Human Citizen — 2/2 — common
When this creature enters or dies, put a +1/+1 counter on target creature you control.

## Tenacious Tomeseeker
{2}{U} — Creature — Human Knight — 3/2 — uncommon
Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
When this creature enters, if it was bargained, return target instant or sorcery card from your graveyard to your hand.

## Stinkdrinker Bandit
{3}{B} — Creature — Goblin Rogue — 2/1 — uncommon
Prowl {1}{B} (You may cast this for its prowl cost if you dealt combat damage to a player this turn with a Goblin or Rogue.)
Whenever a Rogue you control attacks and isn't blocked, it gets +2/+1 until end of turn.

## Obeka, Splitter of Seconds
{1}{U}{B}{R} — Legendary Creature — Ogre Warlock — 2/5 — rare
Menace
Whenever Obeka deals combat damage to a player, you get that many additional upkeep steps after this phase.

## Web of Inertia
{2}{U} — Enchantment — uncommon
At the beginning of combat on each opponent's turn, that player may exile a card from their graveyard. If the player doesn't, creatures they control can't attack you this turn.

## Crossroads Watcher
{2}{G} — Creature — Kithkin Ranger — 3/3 — common
Trample
Whenever another creature you control enters, this creature gets +1/+0 until end of turn.

## Aven Archer
{3}{W}{W} — Creature — Bird Soldier Archer — 2/2 — uncommon
Flying
{2}{W}, {T}: This creature deals 2 damage to target attacking or blocking creature.

## Memory Deluge
{2}{U}{U} — Instant — rare
Look at the top X cards of your library, where X is the amount of mana spent to cast this spell. Put two of them into your hand and the rest on the bottom of your library in a random order.
Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Vaan, Street Thief
{2}{R} — Legendary Creature — Human Scout — 2/2 — rare
Whenever one or more Scouts, Pirates, and/or Rogues you control deal combat damage to a player, exile the top card of that player's library. You may cast it. If you don't, create a Treasure token.
Whenever you cast a spell you don't own, put a +1/+1 counter on each Scout, Pirate, and Rogue you control.

## Profane Prayers
{2}{B}{B} — Sorcery — common
Profane Prayers deals X damage to any target and you gain X life, where X is the number of Clerics on the battlefield.

## Lymph Sliver
{4}{W} — Creature — Sliver — 3/3 — common
All Sliver creatures have absorb 1. (If a source would deal damage to a Sliver, prevent 1 of that damage.)

## Living Tsunami
{2}{U}{U} — Creature — Elemental — 4/4 — uncommon
Flying
At the beginning of your upkeep, sacrifice this creature unless you return a land you control to its owner's hand.

## Mercurial Pretender
{4}{U} — Creature — Shapeshifter — 0/0 — rare
You may have this creature enter as a copy of a creature you control, except it has "{2}{U}{U}: Return this creature to its owner's hand."

## Anthroplasm
{2}{U}{U} — Creature — Shapeshifter — 0/0 — rare
This creature enters with two +1/+1 counters on it.
{X}, {T}: Remove all +1/+1 counters from this creature and put X +1/+1 counters on it.

## Mtenda Lion
{G} — Creature — Cat — 2/1 — common
Whenever this creature attacks, defending player may pay {U}. If that player does, prevent all combat damage that would be dealt by this creature this turn.

## Nullify
{U}{U} — Instant — common
Counter target creature or Aura spell.

## Saprazzan Cove
(no cost) — Land — uncommon
This land enters tapped.
{T}: Put a storage counter on this land.
{T}, Remove any number of storage counters from this land: Add {U} for each storage counter removed this way.

## Countless Gears Renegade
{1}{W} — Creature — Dwarf Artificer — 2/2 — common
Revolt — When this creature enters, if a permanent left the battlefield under your control this turn, create a 1/1 colorless Servo artifact creature token.

## Elusive Tormentor // Insidious Mist
{2}{B}{B} — Creature — Vampire Wizard // Creature — Elemental — 4/4 — rare
{1}, Discard a card: Transform this creature. // Hexproof, indestructible
This creature can't block and can't be blocked.
Whenever this creature attacks and isn't blocked, you may pay {2}{B}. If you do, transform it.

## Mistway Spy
{U} — Creature — Merfolk Detective — 1/1 — uncommon
Flying
Disguise {1}{U} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
When this creature is turned face up, until end of turn, whenever a creature you control deals combat damage to a player, investigate.

## Rush the Room
{R} — Instant — common
Target creature gets +1/+0 and gains first strike until end of turn. If it's a Goblin or Orc, it also gains haste until end of turn.

## Captain Mar-Vell, Space-Born
{4}{W} — Legendary Creature — Kree Soldier Hero — 4/4 — uncommon
Flying, vigilance
Cosmic Awareness — As long as an opponent has cast a spell this turn, you may cast spells as though they had flash.

## Heartless Pillage
{2}{B} — Sorcery — common
Target opponent discards two cards.
Raid — If you attacked this turn, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Warg Tactics
{1}{G} — Instant — common
Choose one —
• Destroy target creature with flying.
• Put a +1/+1 counter on target creature you control. It gains trample and hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)

## Xande, Dark Mage
{2}{U}{B} — Legendary Creature — Human Wizard — 3/3 — rare
Menace (This creature can't be blocked except by two or more creatures.)
Xande gets +1/+1 for each noncreature, nonland card in your graveyard.

## Wolverine, Fierce Fighter
{2}{R}{G} — Legendary Creature — Mutant Berserker Hero — 3/5 — rare
Haste
When Wolverine enters, he fights up to one other target creature.
If damage would be dealt to Wolverine, instead that damage is dealt, but all other damage already dealt to him is healed.

## Revenant
{4}{B} — Creature — Spirit — */* — uncommon
Flying
Revenant's power and toughness are each equal to the number of creature cards in your graveyard.

## Tainted Specter
{3}{B} — Creature — Specter — 2/2 — rare
Flying
{1}{B}{B}, {T}: Target player discards a card unless they put a card from their hand on top of their library. If that player discards a card this way, this creature deals 1 damage to each creature and each player. Activate only as a sorcery.

## Torment of Hailfire
{X}{B}{B} — Sorcery — rare
Repeat the following process X times. Each opponent loses 3 life unless that player sacrifices a nonland permanent of their choice or discards a card.

## Warlock Class
{B} — Enchantment — Class — uncommon
(Gain the next level as a sorcery to add its ability.)
At the beginning of your end step, if a creature died this turn, each opponent loses 1 life.
{1}{B}: Level 2
When this Class becomes level 2, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
{6}{B}: Level 3
At the beginning of your end step, each opponent loses life equal to the life they lost this turn. (Damage causes loss of life.)

## Auriok Salvagers
{3}{W} — Creature — Human Soldier — 2/4 — uncommon
{1}{W}: Return target artifact card with mana value 1 or less from your graveyard to your hand.

## Turtle Blimp
{5} — Artifact — Vehicle — 3/4 — uncommon
Flying
When this Vehicle enters, create a 2/2 red Mutant creature token.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Retreat to Valakut
{2}{R} — Enchantment — uncommon
Landfall — Whenever a land you control enters, choose one —
• Target creature gets +2/+0 until end of turn.
• Target creature can't block this turn.

## Pardic Dragon
{4}{R}{R} — Creature — Dragon — 4/4 — uncommon
Flying
{R}: This creature gets +1/+0 until end of turn.
Suspend 2—{R}{R}
Whenever an opponent casts a spell, if this card is suspended, that player may put a time counter on this card.

## Perish the Thought
{2}{B} — Sorcery — common
Target opponent reveals their hand. You choose a card from it. That player shuffles that card into their library.

## Mindmoil
{4}{R} — Enchantment — rare
Whenever you cast a spell, put the cards in your hand on the bottom of your library in any order, then draw that many cards.

## Goblin Cannon
{4} — Artifact — uncommon
{2}: This artifact deals 1 damage to any target. Sacrifice this artifact.

## Might of the Nephilim
{1}{G} — Instant — uncommon
Target creature gets +2/+2 until end of turn for each of its colors.

## Azorius Aethermage
{1}{W}{U} — Creature — Human Wizard — 1/1 — uncommon
Whenever a permanent is returned to your hand, you may pay {1}. If you do, draw a card.

## Lumbering Satyr
{2}{G}{G} — Creature — Satyr Beast — 5/4 — uncommon
All creatures have forestwalk. (They can't be blocked as long as defending player controls a Forest.)

## Managorger Hydra
{2}{G} — Creature — Hydra — 1/1 — rare
Trample
Whenever a player casts a spell, put a +1/+1 counter on this creature.

## Sanctuary Lockdown
{2}{W} — Enchantment — uncommon
Humans you control get +1/+1.
{2}, Tap two untapped Humans you control: Tap target creature an opponent controls.

## Flayer of the Hatebound
{5}{R} — Creature — Devil — 4/2 — rare
Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)
Whenever this creature or another creature enters from your graveyard, that creature deals damage equal to its power to any target.

## Alloy Myr
{3} — Artifact Creature — Myr — 2/2 — common
{T}: Add one mana of any color.

## Elrond, Lord of Rivendell
{2}{U} — Legendary Creature — Elf Noble — 3/2 — uncommon
Whenever Elrond or another creature you control enters, scry 1. If this is the second time this ability has resolved this turn, the Ring tempts you.

## Bone Devourer
{3}{B} — Creature — Dragon — 2/2 — rare
Flash
Flying
This creature enters with a number of +1/+1 counters on it equal to the number of creatures that died this turn.
When this creature dies, you draw X cards and you lose X life, where X is the number of +1/+1 counters on it.

## Mothdust Changeling
{U} — Creature — Shapeshifter — 1/1 — common
Changeling (This card is every creature type.)
Tap an untapped creature you control: This creature gains flying until end of turn.

## Martyr's Soul
{2}{W} — Creature — Spirit Soldier — 3/2 — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
When this creature enters, if you control no tapped lands, put two +1/+1 counters on it.

## Zurgo Bellstriker
{R} — Legendary Creature — Orc Warrior — 2/2 — rare
Zurgo can't block creatures with power 2 or greater.
Dash {1}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

## Invasion Plans
{2}{R} — Enchantment — rare
All creatures block each combat if able.
The attacking player chooses how each creature blocks each combat.

## Demon of Fate's Design
{4}{B}{B} — Enchantment Creature — Demon — 6/6 — rare
Flying, trample
Once during each of your turns, you may cast an enchantment spell by paying life equal to its mana value rather than paying its mana cost.
{2}{B}, Sacrifice another enchantment: This creature gets +X/+0 until end of turn, where X is the sacrificed enchantment's mana value.

## Fire Shrine Keeper
{R} — Creature — Elemental — 1/1 — common
Menace
{7}{R}, {T}, Sacrifice this creature: It deals 3 damage to each of up to two target creatures.

## Quandrix Apprentice
{G}{U} — Creature — Human Wizard — 2/2 — uncommon
Magecraft — Whenever you cast or copy an instant or sorcery spell, look at the top three cards of your library. You may reveal a land card from among them and put that card into your hand. Put the rest on the bottom of your library in any order.

## Shadow of the Second Sun
{4}{U}{U} — Enchantment — Aura — mythic
Enchant player
At the beginning of each of enchanted player's postcombat main phases, there is an additional beginning phase after this phase. (The end step happens after the added untap, upkeep, and draw steps.)

## Ant-Man, Reformed Rogue
{2}{G/U} — Legendary Creature — Human Rogue Hero — 2/3 — uncommon
Whenever you cast a green spell, Ant-Man gets +1/+0 and gains trample until end of turn.
Whenever you cast a blue spell, Ant-Man gets -1/-0 until end of turn and can't be blocked this turn.
Whenever Ant-Man deals combat damage to a player, draw a card.

## Tigereye Cameo
{3} — Artifact — uncommon
{T}: Add {G} or {W}.

## Blazing Hellhound
{2}{B}{R} — Creature — Elemental Dog — 4/3 — uncommon
{1}, Sacrifice another creature: This creature deals 1 damage to any target.

## Craterize
{3}{R} — Sorcery — common
Destroy target land.

## Well-Worn Spatula
{1} — Artifact — Equipment — common
When this Equipment enters, you gain 2 life.
Equipped creature gets +1/+1.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## The Sword of Kahless
{4} — Legendary Artifact — Equipment — rare
Equipped creature gets +2/+2 and has "Whenever this creature attacks, look at the top five cards of your library. You may put a Klingon or Warrior creature card from among them onto the battlefield. Put the rest on the bottom of your library in a random order."
Equip {2}

## Elfsworn Giant
{3}{G}{G} — Creature — Giant — 5/3 — common
Reach (This creature can block creatures with flying.)
Landfall — Whenever a land you control enters, create a 1/1 green Elf Warrior creature token.

## Aurochs Herd
{5}{G} — Creature — Aurochs — 4/4 — common
Trample
When this creature enters, you may search your library for an Aurochs card, reveal it, put it into your hand, then shuffle.
Whenever this creature attacks, it gets +1/+0 until end of turn for each other attacking Aurochs.

## Wolfir Avenger
{1}{G}{G} — Creature — Wolf Warrior — 3/3 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
{1}{G}: Regenerate this creature.

## Guardian of Solitude
{1}{U} — Creature — Spirit — 1/2 — uncommon
Whenever you cast a Spirit or Arcane spell, target creature gains flying until end of turn.

## Deduce
{1}{U} — Instant — common
Draw a card. Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Deafening Silence
{W} — Enchantment — uncommon
Each player can't cast more than one noncreature spell each turn.

## Invigorating Hot Spring
{1}{R}{G} — Enchantment — uncommon
This enchantment enters with four +1/+1 counters on it.
Modified creatures you control have haste. (Equipment, Auras you control, and counters are modifications.)
Remove a +1/+1 counter from this enchantment: Put a +1/+1 counter on target creature you control. Activate only as a sorcery and only once each turn.

## Summon: Fat Chocobo
{4}{G} — Enchantment Creature — Saga Bird — 4/4 — common
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I — Wark — Create a 2/2 green Bird creature token with "Whenever a land you control enters, this token gets +1/+0 until end of turn."
II, III, IV — Kerplunk — Creatures you control gain trample until end of turn.

## Flame Spill
{2}{R} — Instant — uncommon
Flame Spill deals 4 damage to target creature. Excess damage is dealt to that creature's controller instead.

## Ruthless Deathfang
{4}{U}{B} — Creature — Dragon — 4/4 — uncommon
Flying
Whenever you sacrifice a creature, target opponent sacrifices a creature of their choice.

## Path of Peace
{3}{W} — Sorcery — common
Destroy target creature. Its owner gains 4 life.

## Sea God's Scorn
{4}{U}{U} — Sorcery — uncommon
Return up to three target creatures and/or enchantments to their owners' hands.

## The Balrog, Durin's Bane
{5}{B}{R} — Legendary Creature — Avatar Demon — 7/5 — rare
This spell costs {1} less to cast for each permanent sacrificed this turn.
Haste
The Balrog can't be blocked except by legendary creatures.
When The Balrog dies, destroy target artifact or creature an opponent controls.

## Dutiful Return
{3}{B} — Sorcery — common
Return up to two target creature cards from your graveyard to your hand.

## Sunstone
{3} — Artifact — uncommon
{2}, Sacrifice a snow land: Prevent all combat damage that would be dealt this turn.

## Heirloom Auntie
{2}{B} — Creature — Goblin Warlock — 4/4 — common
This creature enters with two -1/-1 counters on it.
Whenever another creature you control dies, surveil 1, then remove a -1/-1 counter from this creature. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)

## Mai, Scornful Striker
{1}{B} — Legendary Creature — Human Noble Ally — 2/2 — rare
First strike
Whenever a player casts a noncreature spell, they lose 2 life.

## Mistvein Borderpost
{1}{U}{B} — Artifact — common
You may pay {1} and return a basic land you control to its owner's hand rather than pay this spell's mana cost.
This artifact enters tapped.
{T}: Add {U} or {B}.

## Xavier Sal, Infested Captain
{B}{G}{U} — Legendary Creature — Human Fungus Pirate — 3/3 — rare
{T}, Remove a counter from another permanent you control: Populate. Activate only as a sorcery. (Create a token that's a copy of a creature token you control.)
{T}, Sacrifice another creature: Proliferate. Activate only as a sorcery. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Icatian Crier
{2}{W} — Creature — Human Spellshaper — 1/1 — common
{1}{W}, {T}, Discard a card: Create two 1/1 white Citizen creature tokens.

## Kami of the Crescent Moon
{U}{U} — Legendary Creature — Spirit — 1/3 — rare
At the beginning of each player's draw step, that player draws an additional card.

## Soulbright Flamekin
{1}{R} — Creature — Elemental Shaman — 2/1 — common
{2}: Target creature gains trample until end of turn. If this is the third time this ability has resolved this turn, you may add {R}{R}{R}{R}{R}{R}{R}{R}.

## Five Hundred Year Diary
{3}{U} — Legendary Artifact — Book Clue — rare
Five Hundred Year Diary enters tapped.
{T}: Add {U} for each Clue you control.
{2}, Sacrifice Five Hundred Year Diary: Draw a card.

## Skinthinner
{1}{B} — Creature — Zombie — 2/1 — common
Morph {3}{B}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, destroy target nonblack creature. It can't be regenerated.

## Sever Soul
{3}{B}{B} — Sorcery — uncommon
Destroy target nonblack creature. It can't be regenerated. You gain life equal to its toughness.

## Seven-Tail Mentor
{3}{W} — Creature — Fox Samurai — 2/3 — common
When this creature enters or dies, put a +1/+1 counter on target creature or Vehicle you control.

## Layla Hassan
{3}{W} — Legendary Creature — Human Assassin — 3/4 — rare
First strike
When Layla Hassan enters and whenever one or more Assassins you control deal combat damage to a player, return target historic card from your graveyard to your hand.

## Thief of Hope
{2}{B} — Creature — Spirit — 2/2 — common
Whenever you cast a Spirit or Arcane spell, target opponent loses 1 life and you gain 1 life.
Soulshift 2 (When this creature dies, you may return target Spirit card with mana value 2 or less from your graveyard to your hand.)

## Witness of Tomorrows
{4}{U} — Enchantment Creature — Sphinx — 3/4 — common
Flying
{3}{U}: Scry 1.

## Cateran Kidnappers
{2}{B}{B} — Creature — Human Mercenary — 4/2 — uncommon
{3}, {T}: Search your library for a Mercenary permanent card with mana value 3 or less, put it onto the battlefield, then shuffle.

## Martyred Rusalka
{W} — Creature — Spirit — 1/1 — uncommon
{W}, Sacrifice a creature: Target creature can't attack this turn.

## Warping Wail
{1}{C} — Instant — uncommon
({C} represents colorless mana.)
Choose one —
• Exile target creature with power or toughness 1 or less.
• Counter target sorcery spell.
• Create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."

## Etched Oracle
{4} — Artifact Creature — Wizard — 0/0 — uncommon
Sunburst (This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.)
{1}, Remove four +1/+1 counters from this creature: Target player draws three cards.

## Weaponize the Monsters
{R} — Enchantment — uncommon
{2}, Sacrifice a creature: This enchantment deals 2 damage to any target.

## On Wings of Gold
{3}{W} — Enchantment — rare
Creatures you control that are Zombies and/or tokens get +1/+1 and have flying.
Whenever one or more cards leave your graveyard, create a 1/1 white Zombie creature token.

## Ring of Evos Isle
{2} — Artifact — Equipment — uncommon
{2}: Equipped creature gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)
At the beginning of your upkeep, put a +1/+1 counter on equipped creature if it's blue.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Jeskai Elder
{1}{U} — Creature — Human Monk — 1/2 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.

## Mari, the Killing Quill
{1}{B}{B} — Legendary Creature — Vampire Assassin — 3/2 — rare
Whenever a creature an opponent controls dies, exile it with a hit counter on it.
Assassins, Mercenaries, and Rogues you control have deathtouch and "Whenever this creature deals combat damage to a player, you may remove a hit counter from a card that player owns in exile. If you do, draw a card and create two Treasure tokens."

## Crowd-Control Warden
{3}{G}{W} — Creature — Centaur Soldier — 4/4 — common
As this creature enters or is turned face up, put X +1/+1 counters on it, where X is the number of other creatures you control.
Disguise {3}{G/W}{G/W} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

## Diregraf Rebirth
{3}{B}{G} — Sorcery — uncommon
This spell costs {1} less to cast for each creature that died this turn.
Return target creature card from your graveyard to the battlefield.
Flashback {5}{B}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Anzrag's Rampage
{3}{R}{R} — Sorcery — rare
Destroy all artifacts you don't control, then exile the top X cards of your library, where X is the number of artifacts that were put into graveyards from the battlefield this turn. You may put a creature card exiled this way onto the battlefield. It gains haste. Return it to your hand at the beginning of the next end step.

## Master Transmuter
{3}{U} — Artifact Creature — Human Artificer — 1/2 — rare
{U}, {T}, Return an artifact you control to its owner's hand: You may put an artifact card from your hand onto the battlefield.

## Camellia, the Seedmiser
{1}{B}{G} — Legendary Creature — Squirrel Warlock — 3/3 — rare
Menace
Other Squirrels you control have menace.
Whenever you sacrifice one or more Foods, create a 1/1 green Squirrel creature token.
{2}, Forage: Put a +1/+1 counter on each other Squirrel you control. (To forage, exile three cards from your graveyard or sacrifice a Food.)

## Song of Freyalise
{1}{G} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Until your next turn, creatures you control gain "{T}: Add one mana of any color."
III — Put a +1/+1 counter on each creature you control. Those creatures gain vigilance, trample, and indestructible until end of turn.

## Phyrexian Delver
{3}{B}{B} — Creature — Phyrexian Zombie — 3/2 — rare
When this creature enters, return target creature card from your graveyard to the battlefield. You lose life equal to that card's mana value.

## Veil of Secrecy
{1}{U} — Instant — Arcane — common
Target creature gains shroud until end of turn and can't be blocked this turn. (A creature with shroud can't be the target of spells or abilities.)
Splice onto Arcane—Return a blue creature you control to its owner's hand. (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Taj-Nar Swordsmith
{3}{W} — Creature — Cat Soldier — 2/3 — uncommon
When this creature enters, you may pay {X}. If you do, search your library for an Equipment card with mana value X or less, put that card onto the battlefield, then shuffle.

## Hare Apparent
{1}{W} — Creature — Rabbit Noble — 2/2 — common
When this creature enters, create a number of 1/1 white Rabbit creature tokens equal to the number of other creatures you control named Hare Apparent.
A deck can have any number of cards named Hare Apparent.

## Temporal Adept
{1}{U}{U} — Creature — Human Wizard — 1/1 — rare
{U}{U}{U}, {T}: Return target permanent to its owner's hand.

## Rune of Might
{1}{G} — Enchantment — Aura Rune — uncommon
Enchant permanent
When this Aura enters, draw a card.
As long as enchanted permanent is a creature, it gets +1/+1 and has trample.
As long as enchanted permanent is an Equipment, it has "Equipped creature gets +1/+1 and has trample."

## Mosswood Dreadknight // Dread Whispers
{1}{G} // {1}{B} — Creature — Human Knight // Sorcery — Adventure — 3/2 — rare
Trample
When this creature dies, you may cast it from your graveyard as an Adventure until the end of your next turn. // You draw a card and you lose 1 life. (Then exile this card. You may cast the creature later from exile.)

## Dream Leash
{3}{U}{U} — Enchantment — Aura — rare
Enchant permanent
You can't choose an untapped permanent as this spell's target as you cast it.
You control enchanted permanent.

## For the Family
{G} — Instant — common
Target creature gets +2/+2 until end of turn. If you control four or more creatures, that creature gets +4/+4 until end of turn instead.

## Akul the Unrepentant
{B}{B}{R}{R} — Legendary Creature — Scorpion Dragon Rogue — 5/5 — rare
Flying, trample
Sacrifice three other creatures: You may put a creature card from your hand onto the battlefield. Activate only as a sorcery and only once each turn.

## Long-Finned Skywhale
{2}{U}{U} — Creature — Whale — 4/3 — uncommon
Flying
This creature can block only creatures with flying.

## Crab Umbra
{U} — Enchantment — Aura — uncommon
Enchant creature
{2}{U}: Untap enchanted creature.
Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

## Single Combat
{3}{W}{W} — Sorcery — rare
Each player chooses a creature or planeswalker they control, then sacrifices the rest. Players can't cast creature or planeswalker spells until the end of your next turn.

## Ruthless Winnower
{3}{B}{B} — Creature — Elf Rogue — 4/4 — rare
At the beginning of each player's upkeep, that player sacrifices a non-Elf creature of their choice.

## Tariff
{1}{W} — Sorcery — rare
Each player sacrifices the creature they control with the greatest mana value unless they pay that creature's mana cost. If two or more creatures a player controls are tied for greatest, that player chooses one.

## Enrage
{X}{R} — Instant — uncommon
Target creature gets +X/+0 until end of turn.

## Phyrexian Arena
{1}{B}{B} — Enchantment — rare
At the beginning of your upkeep, you draw a card and lose 1 life.

## Dwarven Shortsword
{3}{W} — Artifact — Equipment — common
When this Equipment enters, create a 2/2 red Dwarf creature token, then attach this Equipment to it.
Equipped creature gets +1/+2.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## The Key to the Vault
{1}{U} — Legendary Artifact — Equipment — rare
Whenever equipped creature deals combat damage to a player, look at that many cards from the top of your library. You may exile a nonland card from among them. Put the rest on the bottom of your library in a random order. You may cast the exiled card without paying its mana cost.
Equip {2}{U}

## Diminisher Witch
{2}{U} — Creature — Human Warlock — 3/2 — common
Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
When this creature enters, if it was bargained, create a Cursed Role token attached to target creature an opponent controls. (If you control another Role on it, put that one into the graveyard. Enchanted creature is 1/1.)

## Kazandu Tuskcaller
{1}{G} — Creature — Human Shaman — 1/1 — rare
Level up {1}{G} ({1}{G}: Put a level counter on this. Level up only as a sorcery.)
LEVEL 2-5
1/1
{T}: Create a 3/3 green Elephant creature token.
LEVEL 6+
1/1
{T}: Create two 3/3 green Elephant creature tokens.

## Tribute to Horobi // Echo of Death's Wail
{1}{B} — Enchantment — Saga // Enchantment Creature — Spirit — rare
(As this Saga enters and after your draw step, add a lore counter.)
I, II — Each opponent creates a 1/1 black Rat Rogue creature token.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Flying, haste
When this creature enters, gain control of all Rat tokens.
Whenever this creature attacks, you may sacrifice another creature. If you do, draw a card.

## Webweaver Changeling
{3}{G}{G} — Creature — Shapeshifter — 3/5 — common
Changeling (This card is every creature type.)
Reach
When this creature enters, if there are three or more creature cards in your graveyard, you gain 5 life.

## Sarkhan's Catharsis
{4}{R} — Instant — common
Sarkhan's Catharsis deals 5 damage to target player or planeswalker.

## Broken Wings
{2}{G} — Instant — common
Destroy target artifact, enchantment, or creature with flying.

## Deploy to the Front
{5}{W}{W} — Sorcery — rare
Create X 1/1 white Soldier creature tokens, where X is the number of creatures on the battlefield.

## Sliptide Serpent
{4}{U}{U} — Creature — Serpent — 4/4 — rare
{3}{U}: Return this creature to its owner's hand.

## Debtor's Pulpit
{4}{W} — Enchantment — Aura — uncommon
Enchant land
Enchanted land has "{T}: Tap target creature."

## Tracker's Instincts
{1}{G} — Sorcery — uncommon
Reveal the top four cards of your library. Put a creature card from among them into your hand and the rest into your graveyard.
Flashback {2}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Turtle-Duck
{G} — Creature — Turtle Bird — 0/4 — common
{3}: Until end of turn, this creature has base power 4 and gains trample.

## Scalding Cauldron
{1} — Artifact — common
{3}, {T}, Sacrifice this artifact: It deals 3 damage to target creature.

## Grave Birthing
{2}{B} — Instant — common
Devoid (This card has no color.)
Target opponent exiles a card from their graveyard. You create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."
Draw a card.

## Longstalk Brawl
{G} — Sorcery — common
Gift a tapped Fish (You may promise an opponent a gift as you cast this spell. If you do, they create a tapped 1/1 blue Fish creature token before its other effects.)
Choose target creature you control and target creature you don't control. Put a +1/+1 counter on the creature you control if the gift was promised. Then those creatures fight each other.

## Dawnhart Mentor
{2}{G} — Creature — Human Warlock — 0/4 — uncommon
When this creature enters, create a 1/1 white Human creature token.
Coven — {5}{G}: Target creature you control gets +3/+3 and gains trample until end of turn. Activate only if you control three or more creatures with different powers.

## Super Villain Lockup
{1}{W} — Enchantment — uncommon
Flash
When this enchantment enters, exile target tapped creature an opponent controls until this enchantment leaves the battlefield.

## Eject
{3}{U} — Instant — uncommon
This spell can't be countered.
Return target nonland permanent to its owner's hand.
Draw a card.

## Silent Departure
{U} — Sorcery — common
Return target creature to its owner's hand.
Flashback {4}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Linebreaker Baloth
{3}{G}{G} — Creature — Beast — 4/5 — uncommon
Enlist (As this creature attacks, you may tap a nonattacking creature you control without summoning sickness. When you do, add its power to this creature's until end of turn.)
This creature can't be blocked by creatures with power 2 or less.

## Gideon's Battle Cry
{2}{W}{W} — Sorcery — rare
Put a +1/+1 counter on each creature you control. You may search your library and/or graveyard for a card named Gideon, the Oathsworn, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Wandering Musicians
{3}{R/W} — Creature — Human Bard Ally — 2/5 — common
Whenever this creature attacks, creatures you control get +1/+0 until end of turn.

## Savior of Ollenbock
{1}{W}{W} — Creature — Human Soldier — 1/2 — mythic
Training (Whenever this creature attacks with another creature with greater power, put a +1/+1 counter on this creature.)
Whenever this creature trains, exile up to one other target creature from the battlefield or creature card from a graveyard.
When this creature leaves the battlefield, put the exiled cards onto the battlefield under their owners' control.

## Grixis Panorama
(no cost) — Land — common
{T}: Add {C}.
{1}, {T}, Sacrifice this land: Search your library for a basic Island, Swamp, or Mountain card, put it onto the battlefield tapped, then shuffle.

## Scarblade Scout
{1}{B} — Creature — Elf Scout — 2/2 — common
Lifelink
When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)

## Wolfrider's Saddle
{3}{G} — Artifact — Equipment — uncommon
When this Equipment enters, create a 2/2 green Wolf creature token, then attach this Equipment to it.
Equipped creature gets +1/+1 and can't be blocked by more than one creature.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## D'Vana Tendi, Optimistic Ensign
{1}{G/U}{G/U} — Legendary Creature — Orion Scientist — 2/4 — uncommon
{T}: Untap another target permanent.
{3}: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Feral Invocation
{2}{G} — Enchantment — Aura — common
Flash (You may cast this spell any time you could cast an instant.)
Enchant creature
Enchanted creature gets +2/+2.

## Scorching Lava
{1}{R} — Instant — common
Kicker {R} (You may pay an additional {R} as you cast this spell.)
Scorching Lava deals 2 damage to any target. If this spell was kicked, that creature can't be regenerated this turn and if it would die this turn, exile it instead.

## Dawnbringer Charioteers
{2}{W}{W} — Creature — Human Soldier — 2/4 — rare
Flying, lifelink
Heroic — Whenever you cast a spell that targets this creature, put a +1/+1 counter on this creature.

## Slag Fiend
{R} — Creature — Phyrexian Construct — */* — rare
Slag Fiend's power and toughness are each equal to the number of artifact cards in all graveyards.

## Deepwood Drummer
{1}{G} — Creature — Human Spellshaper — 1/1 — common
{G}, {T}, Discard a card: Target creature gets +2/+2 until end of turn.

## Gisa, Glorious Resurrector
{2}{B}{B} — Legendary Creature — Human Wizard — 4/4 — rare
If a creature an opponent controls would die, exile it instead.
At the beginning of your upkeep, put all creature cards exiled with Gisa onto the battlefield under your control. They gain decayed. (A creature with decayed can't block. When it attacks, sacrifice it at end of combat.)

## Cosmic Larva
{1}{R}{R} — Creature — Beast — 7/6 — rare
Trample
At the beginning of your upkeep, sacrifice this creature unless you sacrifice two lands.

## Zoetic Glyph
{2}{U} — Enchantment — Aura — uncommon
Enchant artifact
Enchanted artifact is a Golem creature with base power and toughness 5/4 in addition to its other types.
When this Aura is put into a graveyard from the battlefield, discover 3.

## Séance
{2}{W}{W} — Enchantment — rare
At the beginning of each upkeep, you may exile target creature card from your graveyard. If you do, create a token that's a copy of that card, except it's a Spirit in addition to its other types. Exile it at the beginning of the next end step.

## Dormant Sliver
{2}{G}{U} — Creature — Sliver — 2/2 — uncommon
All Sliver creatures have defender.
All Slivers have "When this permanent enters, draw a card."

## Holy Justiciar
{3}{W} — Creature — Human Cleric — 2/1 — uncommon
{2}{W}, {T}: Tap target creature. If that creature is a Zombie, exile it.

## Valley Floodcaller
{2}{U} — Creature — Otter Wizard — 2/2 — rare
Flash
You may cast noncreature spells as though they had flash.
Whenever you cast a noncreature spell, Birds, Frogs, Otters, and Rats you control get +1/+1 until end of turn. Untap them.

## Undying Rage
{2}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2 and can't block.
When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

## War Falcon
{W} — Creature — Bird — 2/1 — common
Flying
This creature can't attack unless you control a Knight or a Soldier.

## Denethor, Ruling Steward
{1}{W}{B} — Legendary Creature — Human Noble — 2/4 — uncommon
At the beginning of your end step, if a creature died under your control this turn, create a 1/1 white Human Soldier creature token.
{2}, Sacrifice another creature: Each opponent loses 1 life and you gain 1 life.

## Detention Sphere
{1}{W}{U} — Enchantment — rare
When this enchantment enters, you may exile target nonland permanent not named Detention Sphere and all other permanents with the same name as that permanent.
When this enchantment leaves the battlefield, return the exiled cards to the battlefield under their owner's control.

## Bring to Light
{3}{G}{U} — Sorcery — rare
Converge — Search your library for a creature, instant, or sorcery card with mana value less than or equal to the number of colors of mana spent to cast this spell, exile that card, then shuffle. You may cast that card without paying its mana cost.

## Angelic Guardian
{4}{W}{W} — Creature — Angel — 5/5 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.)
Whenever one or more creatures you control attack, they gain indestructible until end of turn. (Damage and effects that say "destroy" don't destroy them.)

## Identity Echo
{2}{R} — Enchantment — rare
{3}{R}: Exile target creature or planeswalker you control. Reveal cards from the top of your library until you reveal a creature or planeswalker card. Put that card onto the battlefield and the rest on the bottom of your library in a random order. Activate only as a sorcery.

## Marsh Crocodile
{2}{U}{B} — Creature — Crocodile — 4/4 — uncommon
When this creature enters, return a blue or black creature you control to its owner's hand.
When this creature enters, each player discards a card.

## Voltstorm Angel
{3}{W}{W} — Creature — Angel — 4/4 — uncommon
Flying
When this creature enters, you get {E}{E}{E} (three energy counters).
At the beginning of combat on your turn, you may pay {E}{E}. When you do, choose one —
• This creature gains vigilance and lifelink until end of turn.
• Other creatures you control get +1/+1 until end of turn.

## Nihilistic Glee
{2}{B}{B} — Enchantment — rare
{2}{B}, Discard a card: Target opponent loses 1 life and you gain 1 life.
Hellbent — {1}, Pay 2 life: Draw a card. Activate only if you have no cards in hand.

## Kami of Tattered Shoji
{4}{W} — Creature — Spirit — 2/5 — common
Whenever you cast a Spirit or Arcane spell, this creature gains flying until end of turn.

## Dack's Duplicate
{2}{U}{R} — Creature — Shapeshifter — 0/0 — rare
You may have this creature enter as a copy of any creature on the battlefield, except it has haste and dethrone. (Whenever it attacks the player with the most life or tied for most life, put a +1/+1 counter on it.)

## Living Brain, Mechanical Marvel
{4} — Legendary Artifact Creature — Robot Villain — 3/3 — uncommon
At the beginning of combat on your turn, target non-Equipment artifact you control becomes an artifact creature with base power and toughness 3/3 until end of turn. Untap it.

## Demanding Dragon
{3}{R}{R} — Creature — Dragon — 5/5 — rare
Flying
When this creature enters, it deals 5 damage to target opponent unless that player sacrifices a creature of their choice.

## Neglected Heirloom // Ashmouth Blade
{1} — Artifact — Equipment // Artifact — Equipment — uncommon
Equipped creature gets +1/+1.
When equipped creature transforms, transform this Equipment.
Equip {1} // Equipped creature gets +3/+3 and has first strike.
Equip {3}

## Headstrong Brute
{2}{R} — Creature — Orc Pirate — 3/3 — common
This creature can't block.
This creature has menace as long as you control another Pirate.

## Guide of Souls
{W} — Creature — Human Cleric — 1/2 — rare
Whenever another creature you control enters, you gain 1 life and get {E} (an energy counter).
Whenever you attack, you may pay {E}{E}{E}. When you do, put two +1/+1 counters and a flying counter on target attacking creature. It becomes an Angel in addition to its other types.

## Gravel-Hide Goblin
{1}{R} — Creature — Goblin Shaman — 2/1 — common
{3}{G}: This creature gets +2/+2 until end of turn.

## March of Swirling Mist
{X}{U} — Instant — rare
As an additional cost to cast this spell, you may exile any number of blue cards from your hand. This spell costs {2} less to cast for each card exiled this way.
Up to X target creatures phase out. (While they're phased out, they're treated as though they don't exist. Each one phases in before its controller untaps during their next untap step.)

## Howling Golem
{3} — Artifact Creature — Golem — 2/3 — common
Whenever this creature attacks or blocks, each player draws a card.

## Stoke the Flames
{2}{R}{R} — Instant — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Stoke the Flames deals 4 damage to any target.

## Canoptek Scarab Swarm
{4} — Artifact Creature — Insect — 1/1 — rare
Flying
Feeder Mandibles — When this creature enters, exile target player's graveyard. For each artifact or land card exiled this way, create a 1/1 colorless Insect artifact creature token with flying.

## Curse of the Restless Dead
{2}{B} — Enchantment — Aura Curse — rare
Enchant player
Whenever a land enchanted player controls enters, you create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)

## Chain Stasis
{U} — Instant — rare
You may tap or untap target creature. Then that creature's controller may pay {2}{U}. If the player does, they may copy this spell and may choose a new target for that copy.

## Quicksilver Behemoth
{6}{U} — Creature — Beast — 4/5 — common
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
When this creature attacks or blocks, return it to its owner's hand at end of combat. (Return it only if it's on the battlefield.)

## Experimental Aviator
{3}{U}{U} — Creature — Human Artificer — 0/3 — uncommon
Flying
When this creature enters, create two 1/1 colorless Thopter artifact creature tokens with flying.

## Ghostly Flicker
{2}{U} — Instant — common
Exile two target artifacts, creatures, and/or lands you control, then return those cards to the battlefield under your control.

## Kickoff Celebrations
{1}{R} — Enchantment — common
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
When this enchantment enters, you may discard a card. If you do, draw two cards.
Max speed — Sacrifice this enchantment: Creatures and Vehicles you control gain haste until end of turn.

## Thermal Navigator
{3} — Artifact Creature — Construct — 2/2 — common
Sacrifice an artifact: This creature gains flying until end of turn.

## The Muckslinger Gang
{1}{B}{R}{G} — Legendary Creature — Goblin Lizard Beast — 3/3 — rare
Each other creature you control gets +3/+3 as long as it's not attacking or blocking.
Creature spells you control and creature cards you own in any zone other than the battlefield or the stack get +3/+3.

## Arclight Phoenix
{3}{R} — Creature — Phoenix — 3/2 — rare
Flying, haste
At the beginning of combat on your turn, if you've cast three or more instant and sorcery spells this turn, return this card from your graveyard to the battlefield.

## Raph & Leo, Sibling Rivals
{1}{R/W}{R/W} — Legendary Creature — Mutant Ninja Turtle — 2/4 — rare
Whenever Raph & Leo attack, if it's the first combat phase of the turn, untap one or two target attacking creatures. After this phase, there is an additional combat phase.

## Fire of Orthanc
{3}{R} — Sorcery — common
Destroy target artifact or land. Creatures without flying can't block this turn.

## Doctor Strange, Surgeon
{4}{W} — Legendary Creature — Human Doctor Hero — 2/5 — rare
Lifelink
If you would gain life, you gain twice that much life instead.
At the beginning of each combat, if you have at least 10 life more than your starting life total, creatures you control get +2/+2 and gain vigilance until end of turn.

## Elephant Guide
{2}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +3/+3.
When enchanted creature dies, create a 3/3 green Elephant creature token.

## Temporal Cleansing
{3}{U} — Sorcery — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
The owner of target nonland permanent puts it into their library second from the top or on the bottom.

## Taniwha
{3}{U}{U} — Legendary Creature — Serpent — 7/7 — rare
Trample
Phasing (This phases in or out before you untap during each of your untap steps. While it's phased out, it's treated as though it doesn't exist.)
At the beginning of your upkeep, all lands you control phase out. (They phase in before you untap during your next untap step.)

## Liberating Combustion
{4}{R} — Sorcery — rare
Liberating Combustion deals 6 damage to target creature. You may search your library and/or graveyard for a card named Chandra, Pyrogenius, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Splitting the Powerstone
{2}{U} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice an artifact.
Create two tapped Powerstone tokens. If the sacrificed artifact was legendary, draw a card. (The tokens are artifacts with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

## Necron Deathmark
{3}{B}{B} — Artifact Creature — Necron — 5/3 — rare
Flash
Synaptic Disintegrator — When this creature enters, destroy up to one target creature and target player mills three cards.

## Emerge from the Cocoon
{4}{W} — Sorcery — common
Return target creature card from your graveyard to the battlefield. You gain 3 life.

## Laccolith Grunt
{2}{R} — Creature — Beast — 2/2 — common
Whenever this creature becomes blocked, you may have it deal damage equal to its power to target creature. If you do, this creature assigns no combat damage this turn.

## Definitely Not a Turtle
{3} — Creature — Mutant Ninja Turtle — 3/2 — uncommon
When this creature dies, look at the top six cards of your library. You may reveal a land or legendary Turtle card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Vat of Rebirth
{B} — Artifact — uncommon
Whenever another artifact or creature you control is put into a graveyard from the battlefield, put an oil counter on this artifact.
{2}{B}, {T}, Remove four oil counters from this artifact: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.

## Privileged Position
{2}{G/W}{G/W}{G/W} — Enchantment — rare
({G/W} can be paid with either {G} or {W}.)
Other permanents you control have hexproof. (They can't be the targets of spells or abilities your opponents control.)

## Boggart Arsonists
{2}{R} — Creature — Goblin Rogue — 2/1 — common
Plainswalk (This creature can't be blocked as long as defending player controls a Plains.)
{2}{R}, Sacrifice this creature: Destroy target Scarecrow or Plains.

## Crystalline Resonance
{2}{U} — Enchantment — rare
Whenever you cycle a card, you may have this enchantment become a copy of another target permanent until your next turn, except it has this ability.

## Konstrari Improviser // Soul Tether
{1}{R/G} // {2}{R/G} — Creature — Human Artificer // Sorcery — 2/2 — common
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Create a Heartwood token. (It's a red and green artifact with "{T}: Add {R} or {G}.")

## Feral Ghoul
{2}{B} — Creature — Zombie Mutant — 2/2 — rare
Menace
Whenever another creature you control dies, put a +1/+1 counter on this creature.
When this creature dies, each opponent gets a number of rad counters equal to its power.

## Sword of the Meek
{2} — Artifact — Equipment — rare
Equipped creature gets +1/+2.
Equip {2}
Whenever a 1/1 creature you control enters, you may return this card from your graveyard to the battlefield, then attach it to that creature.

## Sparksmith
{1}{R} — Creature — Goblin — 1/1 — common
{T}: This creature deals X damage to target creature and X damage to you, where X is the number of Goblins on the battlefield.

## Soulless One
{3}{B} — Creature — Zombie Avatar — */* — uncommon
Soulless One's power and toughness are each equal to the number of Zombies on the battlefield plus the number of Zombie cards in all graveyards.

## Chandler
{4}{R} — Legendary Creature — Human Rogue — 3/3 — common
{R}{R}{R}, {T}: Destroy target artifact creature.

## Passwall Adept
{1}{U} — Creature — Human Wizard — 1/3 — common
{2}{U}: Target creature can't be blocked this turn.

## Serum-Core Chimera
{2}{U}{R} — Creature — Phyrexian Chimera — 2/4 — uncommon
Flying
Whenever you cast a noncreature spell, put an oil counter on this creature.
Remove three oil counters from this creature: Draw a card. Then you may discard a nonland card. When you discard a card this way, this creature deals 3 damage to target creature or planeswalker. Activate only as a sorcery.

## Feral Prowler
{1}{G} — Creature — Cat — 1/3 — common
When this creature dies, draw a card.

## Spell Syphon
{1}{U} — Instant — common
Counter target spell unless its controller pays {1} for each blue permanent you control.

## Fury Charm
{1}{R} — Instant — common
Choose one —
• Destroy target artifact.
• Target creature gets +1/+1 and gains trample until end of turn.
• Remove two time counters from target permanent or suspended card.

## Chaos Mutation
{3}{U}{R} — Instant — rare
Exile any number of target creatures controlled by different players. For each creature exiled this way, its controller reveals cards from the top of their library until they reveal a creature card, puts that card onto the battlefield, then puts the rest on the bottom of their library in a random order.

## Gran-Gran
{U} — Legendary Creature — Human Peasant Ally — 1/2 — uncommon
Whenever Gran-Gran becomes tapped, draw a card, then discard a card.
Noncreature spells you cast cost {1} less to cast as long as there are three or more Lesson cards in your graveyard.

## Magewright's Stone
{2} — Artifact — uncommon
{1}, {T}: Untap target creature that has an activated ability with {T} in its cost.

## Reduce to Memory
{1}{W}{W} — Sorcery — Lesson — uncommon
Exile target nonland permanent. Its controller creates a 3/2 red and white Spirit creature token.

## Curse of Shaken Faith
{1}{R} — Enchantment — Aura Curse — rare
Enchant player
Whenever enchanted player casts a spell other than the first spell they cast each turn or copies a spell, this Aura deals 2 damage to them.

## Dread Specter
{3}{B} — Creature — Specter — 2/2 — uncommon
Whenever this creature blocks or becomes blocked by a nonblack creature, destroy that creature at end of combat.

## Chronomancer
{1}{B} — Artifact Creature — Necron Wizard — 1/1 — rare
Flying
Atomic Transmutation — {1}, {T}, Sacrifice another artifact: Draw a card.
Unearth {2}{B} ({2}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Helmut Zemo, Mastermind
{2}{U} — Legendary Creature — Human Noble Villain — 2/2 — rare
Whenever Helmut Zemo attacks, you may cast target instant or sorcery card with mana value less than or equal to his power from your graveyard. If that spell would be put into your graveyard, exile it instead. If you cast a spell this way, put a +1/+1 counter on Helmut Zemo.

## Rummaging Goblin
{2}{R} — Creature — Goblin Rogue — 1/1 — common
{T}, Discard a card: Draw a card.

## Food Chain
{2}{G} — Enchantment — mythic
Exile a creature you control: Add X mana of any one color, where X is 1 plus the exiled creature's mana value. Spend this mana only to cast creature spells.

## Blade Juggler
{4}{B} — Creature — Human Rogue — 3/2 — common
Spectacle {2}{B} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.)
When this creature enters, it deals 1 damage to you and you draw a card.

## Maximum Carnage
{4}{R} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Until your next turn, each creature attacks each combat if able and attacks a player other than you if able.
II — Add {R}{R}{R}.
III — This Saga deals 5 damage to each opponent.

## Erratic Cyclops
{3}{R} — Creature — Cyclops Shaman — 0/8 — rare
Trample
Whenever you cast an instant or sorcery spell, this creature gets +X/+0 until end of turn, where X is that spell's mana value.

## Overbeing of Myth
{G/U}{G/U}{G/U}{G/U}{G/U} — Creature — Spirit Avatar — */* — rare
Overbeing of Myth's power and toughness are each equal to the number of cards in your hand.
At the beginning of your draw step, draw an additional card.

## Bull Elephant
{3}{G} — Creature — Elephant — 4/4 — common
When this creature enters, sacrifice it unless you return two Forests you control to their owner's hand.

## Telim'Tor
{4}{R} — Legendary Creature — Human Knight — 2/2 — rare
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
Whenever Telim'Tor attacks, all attacking creatures with flanking get +1/+1 until end of turn.

## Surging Flame
{1}{R} — Instant — common
Ripple 4 (When you cast this spell, you may reveal the top four cards of your library. You may cast spells with the same name as this spell from among those cards without paying their mana costs. Put the rest on the bottom of your library.)
Surging Flame deals 2 damage to any target.

## Keeper of Tresserhorn
{5}{B} — Creature — Avatar — 6/6 — rare
Whenever this creature attacks and isn't blocked, it assigns no combat damage this turn and defending player loses 2 life.

## Kazandu Mammoth // Kazandu Valley
{1}{G}{G} — Creature — Elephant // Land — 3/3 — rare
Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn. // This land enters tapped.
{T}: Add {G}.

## Mirri, Weatherlight Duelist
{1}{G}{W} — Legendary Creature — Cat Warrior — 3/2 — rare
First strike
Whenever Mirri attacks, each opponent can't block with more than one creature this combat.
As long as Mirri is tapped, no more than one creature can attack you each combat.

## Repeat Offender
{1}{B} — Creature — Human Assassin — 2/1 — common
{2}{B}: If this creature is suspected, put a +1/+1 counter on it. Otherwise, suspect it. (A suspected creature has menace and can't block.)

## Altar of Bhaal // Bone Offering
{1}{B} // {2}{B} — Artifact // Sorcery — Adventure — rare
{2}{B}, {T}, Exile a creature you control: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery. // Create a tapped 4/1 black Skeleton creature token with menace. (Then exile this card. You may cast the artifact later from exile.)

## Phantom Beast
{3}{U} — Creature — Illusion Beast — 4/5 — common
When this creature becomes the target of a spell or ability, sacrifice it.

## Commander William Riker
{1}{R}{W} — Legendary Creature — Human Officer — 3/3 — rare
Vigilance, haste
{1}, {T}: You and target opponent each draw two cards.

## Nausea
{1}{B} — Sorcery — common
All creatures get -1/-1 until end of turn.
