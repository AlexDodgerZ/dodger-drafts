# Pairing audit cycle-011b, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-011b/A3.txt.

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
- `mana-sink`: Makes more mana than a hand can use and wants somewhere to put it (Axebane Guardian).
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
- `clues`: Wants Clues without making them: "sacrifice a Clue", "whenever you investigate" (Daring Sleuth, Erdwal Illuminator).
- `opp-mill`: Counts or uses an opponent's graveyard and not its own (Nihilith, Expedition Lookout, Geth).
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
**Midnight Snack** {2}{B} — Enchantment
> Raid — At the beginning of your end step, if you attacked this turn, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}{B}, Sacrifice this enchantment: Target opponent loses X life, where X is the amount of life you gained this turn.

The engine says it looks for: `lifegain`, `food`

**P001a** — for `lifegain` the engine would bring:
**Pactdoll Terror** {3}{B} — Artifact Creature — Toy 3/4
> Whenever this creature or another artifact you control enters, each opponent loses 1 life and you gain 1 life.

**P001b** — for `lifegain` the engine would bring:
**Essence Pulse** {3}{B} — Sorcery
> You gain 2 life. Each creature gets -X/-X until end of turn, where X is the amount of life you gained this turn.

**P001c** — for `food` the engine would bring:
**Voracious Fell Beast** {4}{B}{B} — Creature — Drake Beast 4/4
> Flying
> When this creature enters, each opponent sacrifices a creature of their choice. Create a Food token for each creature sacrificed this way. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P001d** — for `food` the engine would bring:
**Vinereap Mentor** {B}{G} — Creature — Squirrel Druid 3/2
> When this creature enters or dies, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C002
**Oath of Liliana** {2}{B} — Legendary Enchantment
> When Oath of Liliana enters, each opponent sacrifices a creature of their choice.
> At the beginning of each end step, if a planeswalker entered the battlefield under your control this turn, create a 2/2 black Zombie creature token.

The engine says it looks for: `planeswalkers`

**P002a** — for `planeswalkers` the engine would bring:
**Angrath, Minotaur Pirate** {4}{B}{R} — Legendary Planeswalker — Angrath
> +2: Angrath deals 1 damage to target opponent or planeswalker and each creature that player or that planeswalker's controller controls.
> −3: Return target Pirate card from your graveyard to the battlefield.
> −11: Destroy all creatures target opponent controls. Angrath deals damage to that player equal to their total power.

**P002b** — for `planeswalkers` the engine would bring:
**Grist, the Hunger Tide** {1}{B}{G} — Legendary Planeswalker — Grist
> As long as Grist isn't on the battlefield, it's a 1/1 Insect creature in addition to its other types.
> +1: Create a 1/1 black and green Insect creature token, then mill a card. If an Insect card was milled this way, put a loyalty counter on Grist and repeat this process.
> −2: You may sacrifice a creature. When you do, destroy target creature or planeswalker.
> −5: Each opponent loses life equal to the number of creature cards in your graveyard.

---

### C003
**Umara Wizard // Umara Skyfalls** {4}{U} — Creature — Merfolk Wizard // Land 4/3
> Whenever you cast an instant, sorcery, or Wizard spell, this creature gains flying until end of turn. // This land enters tapped.
> {T}: Add {U}.

The engine says it looks for: `has:wizard`, `spells`

**P003a** — for `spells` the engine would bring:
**Rhythmic Water Vortex** {3}{U}{U} — Sorcery
> Return up to two target creatures to their owner's hand.
> Search your library and/or graveyard for a card named Mu Yanling, reveal it, and put it into your hand. If you search your library this way, shuffle.

**P003b** — for `spells` the engine would bring:
**Whirlwind Technique** {4}{U}{U} — Instant — Lesson
> Target player draws two cards, then discards a card.
> Airbend up to two target creatures. (To airbend a creature, exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)

**P003c** — for `has:wizard` the engine would bring:
**Riptide Survivor** {2}{U} — Creature — Human Wizard 2/1
> Morph {1}{U}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
> When this creature is turned face up, discard two cards, then draw three cards.

**P003d** — for `has:wizard` the engine would bring:
**Towering-Wave Mystic** {1}{U} — Creature — Merfolk Wizard 2/1
> Whenever this creature deals damage, target player mills that many cards.

---

### C004
**Axebane Guardian** {2}{G} — Creature — Human Druid 0/3
> Defender
> {T}: Add X mana in any combination of colors, where X is the number of creatures you control with defender.

The engine says it looks for: `defender`, `mana-sink`

**P004a** — for `defender` the engine would bring:
**Wall of Forgotten Pharaohs** {2} — Artifact Creature — Wall 0/4
> Defender
> {T}: This creature deals 1 damage to target player or planeswalker. Activate only if you control a Desert or there is a Desert card in your graveyard.

**P004b** — for `defender` the engine would bring:
**Glade Watcher** {1}{G} — Creature — Elemental 3/3
> Defender
> Formidable — {G}: This creature can attack this turn as though it didn't have defender. Activate only if creatures you control have total power 8 or greater.

**P004c** — for `mana-sink` the engine would bring:
**Wrecking Gecko** {4}{G} — Artifact Creature — Lizard Construct 5/5
> Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
> {6}{G}{G}: This creature gets +4/+4 and gains trample until end of turn.

**P004d** — for `mana-sink` the engine would bring:
**Tendril of the Mycotyrant** {1}{G} — Creature — Fungus Wizard 2/2
> {5}{G}{G}: Put seven +1/+1 counters on target noncreature land you control. It becomes a 0/0 Fungus creature with haste. It's still a land.

---

### C005
**Arna Kennerüd, Skycaptain** {2}{W}{U}{B} — Legendary Creature — Human Knight 4/4
> Flying, lifelink
> Ward—Discard a card.
> Whenever a modified creature you control attacks, double the number of each kind of counter on it. Then for each nontoken permanent attached to it, create a token that's a copy of that permanent attached to that creature.

The engine says it looks for: `counters`, `equipment`

**P005a** — for `equipment` the engine would bring:
**Grafted Wargear** {3} — Artifact — Equipment
> Equipped creature gets +3/+2.
> Whenever this Equipment becomes unattached from a permanent, sacrifice that permanent.
> Equip {0} ({0}: Attach to target creature you control. Equip only as a sorcery.)

**P005b** — for `equipment` the engine would bring:
**Enormous Energy Blade** {2}{B} — Artifact — Equipment
> Equipped creature gets +4/+0.
> Whenever this Equipment becomes attached to a creature, tap that creature.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P005c** — for `counters` the engine would bring:
**Fortress Kin-Guard** {1}{W} — Creature — Dog Soldier 1/2
> When this creature enters, it endures 1. (Put a +1/+1 counter on it or create a 1/1 white Spirit creature token.)

**P005d** — for `counters` the engine would bring:
**Soulcatcher** {1}{W} — Creature — Bird Soldier 1/1
> Flying
> Whenever a creature with flying dies, put a +1/+1 counter on this creature.

---

### C006
**Saheeli, Consul of Oversight** {3}{W}{W} — Legendary Creature — Human Advisor 4/4
> Flying
> Whenever you scry or surveil, create a 1/1 colorless Thopter artifact creature token with flying. This ability triggers only once each turn.

The engine says it looks for: `scry`

**P006a** — for `scry` the engine would bring:
**Automatic Librarian** {3} — Artifact Creature — Construct 3/2
> When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

**P006b** — for `scry` the engine would bring:
**Glider Kids** {2}{W} — Creature — Human Pilot Ally 2/3
> Flying
> When this creature enters, scry 1. (Look at the top card of your library. You may put it on the bottom.)

---

### C007
**Gixian Infiltrator** {1}{B} — Creature — Phyrexian Human 2/1
> Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.

The engine says it looks for: `sacrifice`, `sac-outlet`

**P007a** — for `sacrifice` the engine would bring:
**Feign Death** {B} — Instant
> Until end of turn, target creature gains "When this creature dies, return it to the battlefield tapped under its owner's control with a +1/+1 counter on it."

**P007b** — for `sacrifice` the engine would bring:
**Evin, Waterdeep Opportunist** {3}{B} — Legendary Creature — Human Rogue 2/4
> Menace
> Ward—Sacrifice a creature.
> Evin gets +2/+0 for each Treasure you control.
> Whenever one or more players sacrifice one or more creatures, you create a tapped Treasure token. This ability triggers only once each turn.

**P007c** — for `sac-outlet` the engine would bring:
**Fodder Cannon** {4} — Artifact
> {4}, {T}, Sacrifice a creature: This artifact deals 4 damage to target creature.

**P007d** — for `sac-outlet` the engine would bring:
**Thallid Omnivore** {3}{B} — Creature — Fungus 3/3
> {1}, Sacrifice another creature: This creature gets +2/+2 until end of turn. If a Saproling was sacrificed this way, you gain 2 life.

---

### C008
**Ezuri, Stalker of Spheres** {2}{G}{U} — Legendary Creature — Phyrexian Elf Warrior 3/3
> When Ezuri enters, you may pay {3}. If you do, proliferate twice.
> Whenever you proliferate, draw a card.

The engine says it looks for: `counters`, `proliferate`

**P008a** — for `proliferate` the engine would bring:
**Glistening Sphere** {3} — Artifact
> This artifact enters tapped.
> When this artifact enters, proliferate.
> {T}: Add one mana of any color.
> Corrupted — {T}: Add three mana of any one color. Activate only if an opponent has three or more poison counters.

**P008b** — for `proliferate` the engine would bring:
**Skyship Plunderer** {1}{U} — Creature — Human Pirate 2/1
> Flying
> Whenever this creature deals combat damage to a player, for each kind of counter on target permanent or player, give that permanent or player another counter of that kind.

**P008c** — for `counters` the engine would bring:
**Drudge Beetle** {1}{G} — Creature — Insect 2/2
> Scavenge {5}{G} ({5}{G}, Exile this card from your graveyard: Put a number of +1/+1 counters equal to this card's power on target creature. Scavenge only as a sorcery.)

**P008d** — for `counters` the engine would bring:
**Knight of Wundagore** {1}{G} — Creature — Cat Knight Villain 2/1
> Trample
> Whenever you put a +1/+1 counter on another creature, put a +1/+1 counter on this creature. This ability triggers only once each turn.

---

### C009
**Spellseeker** {2}{U} — Creature — Human Wizard 1/1
> When this creature enters, you may search your library for an instant or sorcery card with mana value 2 or less, reveal it, put it into your hand, then shuffle.

The engine says it looks for: `has:instant|sorcery+mv<=2`, `second-spell`

**P009a** — for `second-spell` the engine would bring:
**Aerial Formation** {U} — Instant
> Strive — This spell costs {2}{U} more to cast for each target beyond the first.
> Any number of target creatures each get +1/+1 and gain flying until end of turn.

**P009b** — for `second-spell` the engine would bring:
**Spectral Denial** {X}{U} — Instant
> This spell costs {1} less to cast for each creature you control with power 4 or greater.
> Counter target spell unless its controller pays {X}.

**P009c** — for `has:instant|sorcery+mv<=2` the engine would bring:
**Ponder** {U} — Sorcery
> Look at the top three cards of your library, then put them back in any order. You may shuffle.
> Draw a card.

**P009d** — for `has:instant|sorcery+mv<=2` the engine would bring:
**Highly Illogical** {1}{U} — Instant
> Kicker {1}{U} (You may pay an additional {1}{U} as you cast this spell.)
> Counter target spell with mana value 2 or less. If this spell was kicked, instead counter target spell.

---

### C010
**I.K.S. Negh'Var, Imperial Flagship** {3} — Legendary Artifact — Spacecraft 6/6
> Klingons and Warriors you control have vigilance.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 10+.)
> 10+ | Flying, vigilance

The engine says it looks for: `tribe-klingon|warrior`

**P010a** — for `tribe-klingon|warrior` the engine would bring:
**Mudbutton Torchrunner** {2}{R} — Creature — Goblin Warrior 1/1
> When this creature dies, it deals 3 damage to any target.

**P010b** — for `tribe-klingon|warrior` the engine would bring:
**Littjara Kinseekers** {3}{U} — Creature — Shapeshifter 2/4
> Changeling (This card is every creature type.)
> When this creature enters, if you control three or more creatures that share a creature type, put a +1/+1 counter on this creature, then scry 1.

---

### C011
**Omnivorous Flytrap** {2}{G} — Creature — Plant 2/4
> Delirium — Whenever this creature enters or attacks, if there are four or more card types among cards in your graveyard, distribute two +1/+1 counters among one or two target creatures. Then if there are six or more card types among cards in your graveyard, double the number of +1/+1 counters on those creatures.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P011a** — for `mill` the engine would bring:
**Homer, the Hermit** {B}{G}{U} — Legendary Creature — Crab Druid 0/9
> Landfall — Whenever a land you control enters, any number of target players each mill X cards, where X is twice the number of Crabs, Lobsters, Nautiluses, Starfish, and/or Trilobites you control.

**P011b** — for `mill` the engine would bring:
**Grisly Salvage** {B}{G} — Instant
> Reveal the top five cards of your library. You may put a creature or land card from among them into your hand. Put the rest into your graveyard.

**P011c** — for `graveyard` the engine would bring:
**Sanitation Automaton** {2} — Artifact Creature — Construct 2/1
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P011d** — for `graveyard` the engine would bring:
**Masticore** {4} — Artifact Creature — Masticore 4/4
> At the beginning of your upkeep, sacrifice this creature unless you discard a card.
> {2}: This creature deals 1 damage to target creature.
> {2}: Regenerate this creature.

**P011e** — for `discard` the engine would bring:
**Peer Past the Veil** {2}{R}{G} — Instant
> Discard your hand. Then draw X cards, where X is the number of card types among cards in your graveyard.

**P011f** — for `discard` the engine would bring:
**Adventurer's Airship** {3} — Artifact — Vehicle 3/2
> Flying
> Whenever this Vehicle attacks, draw a card, then discard a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C012
**Etherium Pteramander** {B} — Artifact Creature — Salamander Drake 1/1
> Flying
> This creature can block only creatures with flying.
> {6}{B}: Adapt 4. This ability costs {1} less to activate for each other artifact you control. (If this creature has no +1/+1 counters on it, put four +1/+1 counters on it.)

The engine says it looks for: `artifacts`

**P012a** — for `artifacts` the engine would bring:
**Spidersilk Net** {0} — Artifact — Equipment
> Equipped creature gets +0/+2 and has reach. (It can block creatures with flying.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P012b** — for `artifacts` the engine would bring:
**Triskelavus** {7} — Artifact Creature — Construct 1/1
> Flying
> This creature enters with three +1/+1 counters on it.
> {1}, Remove a +1/+1 counter from this creature: Create a 1/1 colorless Triskelavite artifact creature token with flying. It has "Sacrifice this token: This token deals 1 damage to any target."

---

### C013
**Topography Tracker** {2}{G} — Creature — Merfolk Scout 2/2
> When this creature enters, create a Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")
> If a creature you control would explore, instead it explores, then it explores again.

The engine says it looks for: `explore`

**P013a** — for `explore` the engine would bring:
**Deepfathom Echo** {2}{G}{U} — Creature — Merfolk Spirit 4/4
> At the beginning of combat on your turn, this creature explores. Then you may have it become a copy of another creature you control until end of turn. (To have this creature explore, reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

**P013b** — for `explore` the engine would bring:
**Nicanzil, Current Conductor** {G}{U} — Legendary Creature — Merfolk Scout 2/3
> Whenever a creature you control explores a land card, you may put a land card from your hand onto the battlefield tapped.
> Whenever a creature you control explores a nonland card, put a +1/+1 counter on Nicanzil.

---

### C014
**Magda, Brazen Outlaw** {1}{R} — Legendary Creature — Dwarf Berserker 2/1
> Other Dwarves you control get +1/+0.
> Whenever a Dwarf you control becomes tapped, create a Treasure token.
> Sacrifice five Treasures: Search your library for an artifact or Dragon card, put that card onto the battlefield, then shuffle.

The engine says it looks for: `tribe-dwarf`, `has:dragon`

**P014a** — for `has:dragon` the engine would bring:
**Plundering Predator** {4}{R} — Creature — Dragon 3/3
> Flying
> When this creature enters, you may discard a card. If you do, draw a card.

**P014b** — for `has:dragon` the engine would bring:
**Herigast, Erupting Nullkite** {9} — Legendary Creature — Eldrazi Dragon 6/6
> Emerge {6}{R}{R} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
> When you cast this spell, you may exile your hand. If you do, draw three cards.
> Flying
> Each creature spell you cast has emerge. The emerge cost is equal to its mana cost.

**P014c** — for `tribe-dwarf` the engine would bring:
**Balin, Loremaster** {3}{R}{R} — Legendary Creature — Dwarf Bard 4/4
> Storied (If you control three or more artifacts, legendaries, and/or Sagas, you have an enduring story for the rest of the game.)
> Whenever Balin or another Dwarf you control enters, you may discard your hand. Draw X cards, where X is the number of cards discarded this way. If you have an enduring story, Balin deals X damage to each opponent.

**P014d** — for `tribe-dwarf` the engine would bring:
**Dwarven Bloodboiler** {R}{R}{R} — Creature — Dwarf 2/2
> Tap an untapped Dwarf you control: Target creature gets +2/+0 until end of turn.

---

### C015
**Deekah, Fractal Theorist** {4}{U} — Legendary Creature — Human Wizard 3/3
> Magecraft — Whenever you cast or copy an instant or sorcery spell, create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it, where X is that spell's mana value.
> {3}{U}: Target creature token can't be blocked this turn.

The engine says it looks for: `spells`, `saboteur`

**P015a** — for `saboteur` the engine would bring:
**Bilbo, Luckwearer // Burglar's Plot** {1}{U} // {4}{U} — Legendary Creature — Halfling Rogue // Sorcery — Adventure 1/1
> Bilbo can't be blocked.
> Whenever Bilbo deals combat damage to a player, draw a card, then discard a card. // Exchange control of two target nonland permanents that share a card type. (Then exile this card. You may cast the creature later from exile.)

**P015b** — for `saboteur` the engine would bring:
**Curie, Emergent Intelligence** {1}{U} — Legendary Artifact Creature — Robot 1/3
> Whenever Curie deals combat damage to a player, draw cards equal to its base power.
> {1}{U}, Exile another nontoken artifact creature you control: Curie becomes a copy of the exiled creature, except it has "Whenever this creature deals combat damage to a player, draw cards equal to its base power."

**P015c** — for `spells` the engine would bring:
**Azorius Charm** {W}{U} — Instant
> Choose one —
> • Creatures you control gain lifelink until end of turn.
> • Draw a card.
> • Put target attacking or blocking creature on top of its owner's library.

**P015d** — for `spells` the engine would bring:
**Consult the Necrosages** {1}{U}{B} — Sorcery
> Choose one —
> • Target player draws two cards.
> • Target player discards two cards.

---

### C016
**Hawkeye, Bowslinger** {2}{W} — Legendary Creature — Human Archer Hero 3/3
> Reach, vigilance
> Whenever you cast a spell that targets a creature, put a +1/+1 counter on Hawkeye. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

The engine says it looks for: `heroic`, `interaction`

**P016a** — for `heroic` the engine would bring:
**Feat of Resistance** {1}{W} — Instant
> Put a +1/+1 counter on target creature you control. It gains protection from the color of your choice until end of turn. (It can't be blocked, targeted, dealt damage, enchanted, or equipped by anything of that color.)

**P016b** — for `heroic` the engine would bring:
**Guided Strike** {1}{W} — Instant
> Target creature gets +1/+0 and gains first strike until end of turn.
> Draw a card.

**P016c** — for `interaction` the engine would bring:
**Rebuke** {2}{W} — Instant
> Destroy target attacking creature.

**P016d** — for `interaction` the engine would bring:
**Relic Amulet** {2} — Artifact
> Whenever you cast an instant, sorcery, or Wizard spell, put a charge counter on this artifact.
> {2}, {T}, Remove all charge counters from this artifact: It deals that much damage to target creature.

---

### C017
**Angelic Accord** {3}{W} — Enchantment
> At the beginning of each end step, if you gained 4 or more life this turn, create a 4/4 white Angel creature token with flying.

The engine says it looks for: `lifegain`

**P017a** — for `lifegain` the engine would bring:
**Paladin of the Bloodstained** {3}{W} — Creature — Vampire Knight 3/2
> When this creature enters, create a 1/1 white Vampire creature token with lifelink.

**P017b** — for `lifegain` the engine would bring:
**Sentinel's Mark** {1}{W} — Enchantment — Aura
> Flash
> Enchant creature
> Enchanted creature gets +1/+2 and has vigilance.
> Addendum — When this Aura enters, if you cast it during your main phase, enchanted creature gains lifelink until end of turn.

---

### C018
**Highway Robbery** {1}{R} — Sorcery
> You may discard a card or sacrifice a land. If you do, draw two cards.
> Plot {1}{R} (You may pay {1}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `graveyard-ability`, `plot`

**P018a** — for `graveyard-ability` the engine would bring:
**Scourge Devil** {4}{R} — Creature — Devil 3/3
> When this creature enters, creatures you control get +1/+0 until end of turn.
> Unearth {2}{R} ({2}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P018b** — for `graveyard-ability` the engine would bring:
**Gravitic Punch** {3}{R} — Sorcery
> Target creature you control deals damage equal to its power to target player.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P018c** — for `plot` the engine would bring:
**Stingerback Terror** {2}{R}{R} — Creature — Scorpion Dragon 7/7
> Flying, trample
> This creature gets -1/-1 for each card in your hand.
> Plot {2}{R} (You may pay {2}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P018d** — for `plot` the engine would bring:
**Longhorn Sharpshooter** {2}{R} — Creature — Minotaur Rogue 3/3
> Reach
> When this card becomes plotted, it deals 2 damage to any target.
> Plot {3}{R} (You may pay {3}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

---

### C019
**Social Snub** {1}{W}{B} — Sorcery
> When you cast this spell while you control a creature, you may copy this spell.
> Each player sacrifices a creature of their choice. Each opponent loses 1 life and you gain 1 life.

The engine says it looks for: `tokens`, `death-trigger`

**P019a** — for `death-trigger` the engine would bring:
**Mortis Dogs** {3}{B} — Creature — Phyrexian Dog 2/2
> Whenever this creature attacks, it gets +2/+0 until end of turn.
> When this creature dies, target player loses life equal to its power.

**P019b** — for `death-trigger` the engine would bring:
**Bartered Cow** {3}{W} — Creature — Ox 3/3
> When this creature dies and when you discard this card, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P019c** — for `tokens` the engine would bring:
**Vile Rebirth** {B} — Instant
> Exile target creature card from a graveyard. Create a 2/2 black Zombie creature token.

**P019d** — for `tokens` the engine would bring:
**Slayer's Plate** {3} — Artifact — Equipment
> Equipped creature gets +4/+2.
> Whenever equipped creature dies, if it was a Human, create a 1/1 white Spirit creature token with flying.
> Equip {3}

---

### C020
**Expedition Lookout** {1}{U} — Creature — Merfolk Rogue 2/3
> Defender
> As long as an opponent has eight or more cards in their graveyard, this creature can attack as though it didn't have defender and it can't be blocked.

The engine says it looks for: `mill`

**P020a** — for `mill` the engine would bring:
**Merfolk Mesmerist** {1}{U} — Creature — Merfolk Wizard 1/2
> {U}, {T}: Target player mills two cards.

**P020b** — for `mill` the engine would bring:
**Pieces of the Puzzle** {2}{U} — Sorcery
> Reveal the top five cards of your library. Put up to two instant and/or sorcery cards from among them into your hand and the rest into your graveyard.

---

### C121
**Abuelo's Awakening** {X}{3}{W} — Sorcery
> Return target artifact or non-Aura enchantment card from your graveyard to the battlefield with X additional +1/+1 counters on it. It's a 1/1 Spirit creature with flying in addition to its other types.

The engine says it looks for: `artifacts`, `graveyard`, `enchantments`, `mill`

**P121a** — for `enchantments` the engine would bring:
**Champions from Beyond** {X}{W}{W} — Enchantment
> When this enchantment enters, create X 1/1 colorless Hero creature tokens.
> Light Party — Whenever you attack with four or more creatures, scry 2, then draw a card.
> Full Party — Whenever you attack with eight or more creatures, those creatures get +4/+4 until end of turn.

**P121b** — for `enchantments` the engine would bring:
**Primary Research** {4}{W} — Enchantment
> When this enchantment enters, return target nonland permanent card with mana value 3 or less from your graveyard to the battlefield.
> At the beginning of your end step, if a card left your graveyard this turn, draw a card.

**P121c** — for `artifacts` the engine would bring:
**Tricorder** {1} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Whenever equipped creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P121d** — for `artifacts` the engine would bring:
**ED-E, Lonesome Eyebot** {3} — Legendary Artifact Creature — Robot 2/1
> Flying
> ED-E My Love — Whenever you attack, if the number of attacking creatures is greater than the number of quest counters on ED-E, put a quest counter on it.
> {2}, Sacrifice ED-E: Draw a card, then draw an additional card for each quest counter on ED-E.

**P121e** — for `mill` the engine would bring:
**Grindstone** {1} — Artifact
> {3}, {T}: Target player mills two cards. If two cards that share a color were milled this way, repeat this process.

**P121f** — for `mill` the engine would bring:
**Reito Sentinel** {3} — Artifact Creature — Construct 3/3
> Defender
> When this creature enters, target player mills three cards. (They put the top three cards of their library into their graveyard.)
> {3}: Put target card from a graveyard on the bottom of its owner's library.

---

### C122
**Adversary by Algorithm** {2}{G} — Sorcery
> Create a 3/3 colorless Illusion artifact creature token.
> Beam me up {3}{G} (You may cast this card from your graveyard for {3}{G} if you also return a creature you control to its owner's hand. Then exile this spell.)

The engine says it looks for: `discard`, `mill`, `etb`

**P122a** — for `discard` the engine would bring:
**Tempest Hart // Scan the Clouds** {3}{G} // {1}{U} — Creature — Elemental Elk // Instant — Adventure 3/4
> Trample
> Whenever you cast a spell with mana value 5 or greater, put a +1/+1 counter on this creature. // Draw two cards, then discard two cards. (Then exile this card. You may cast the creature later from exile.)

**P122b** — for `discard` the engine would bring:
**Song of Creation** {1}{G}{U}{R} — Enchantment
> You may play an additional land on each of your turns.
> Whenever you cast a spell, draw two cards.
> At the beginning of your end step, discard your hand.

**P122c** — for `etb` the engine would bring:
**Borderland Ranger** {2}{G} — Creature — Human Scout Ranger 2/2
> When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

**P122d** — for `etb` the engine would bring:
**Mindful Biomancer** {1}{G} — Creature — Dryad Druid 2/2
> When this creature enters, you gain 1 life.
> {2}{G}: This creature gets +2/+2 until end of turn. Activate only once each turn.

**P122e** — for `mill` the engine would bring:
**Patchwork Beastie** {G} — Artifact Creature — Beast 3/3
> Delirium — This creature can't attack or block unless there are four or more card types among cards in your graveyard.
> At the beginning of your upkeep, you may mill a card. (You may put the top card of your library into your graveyard.)

**P122f** — for `mill` the engine would bring:
**Crawling Infestation** {2}{G} — Enchantment
> At the beginning of your upkeep, you may mill two cards. (You may put the top two cards of your library into your graveyard.)
> Whenever one or more creature cards are put into your graveyard from anywhere during your turn, create a 1/1 green Insect creature token. This ability triggers only once each turn.

---

### C123
**Éowyn, Shieldmaiden** {2}{U}{R}{W} — Legendary Creature — Human Knight 5/4
> First strike
> At the beginning of combat on your turn, if another Human entered the battlefield under your control this turn, create two 2/2 red Human Knight creature tokens with trample and haste. Then if you control six or more Humans, draw a card.

The engine says it looks for: `tribe-human`

**P123a** — for `tribe-human` the engine would bring:
**Goddric, Cloaked Reveler** {1}{R}{R} — Legendary Creature — Human Noble 3/3
> Haste
> Celebration — As long as two or more nonland permanents entered the battlefield under your control this turn, Goddric is a Dragon with base power and toughness 4/4, flying, and "{R}: Dragons you control get +1/+0 until end of turn." (He loses all other creature types.)

**P123b** — for `tribe-human` the engine would bring:
**Yellow Scarves Troops** {1}{R} — Creature — Human Soldier 2/2
> This creature can't block.

---

### C124
**Displacer Beast** {2}{U} — Creature — Cat Beast 3/2
> When this creature enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> Displacement — {3}{U}: Return this creature to its owner's hand.

The engine says it looks for: `venture`

**P124a** — for `venture` the engine would bring:
**Fifty Feet of Rope** {1} — Artifact
> Climb Over — {T}: Target Wall can't block this turn.
> Tie Up — {3}, {T}: Target creature doesn't untap during its controller's next untap step.
> Rappel Down — {4}, {T}: Venture into the dungeon. Activate only as a sorcery. (Enter the first room or advance to the next room.)

**P124b** — for `venture` the engine would bring:
**Fly** {U} — Enchantment — Aura
> Enchant creature
> Enchanted creature has flying and "Whenever this creature deals combat damage to a player, venture into the dungeon." (Enter the first room or advance to the next room.)

---

### C125
**Silvergill Adept** {1}{U} — Creature — Merfolk Wizard 2/1
> As an additional cost to cast this spell, reveal a Merfolk card from your hand or pay {3}.
> When this creature enters, draw a card.

The engine says it looks for: `has:merfolk`

**P125a** — for `has:merfolk` the engine would bring:
**Rooftop Percher** {5} — Creature — Shapeshifter 3/3
> Changeling (This card is every creature type.)
> Flying
> When this creature enters, exile up to two target cards from graveyards. You gain 3 life.

**P125b** — for `has:merfolk` the engine would bring:
**Shipwreck Patrol** {3}{U} — Creature — Merfolk Warrior 3/3
> When this creature enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

---

### C126
**Brought Back** {W}{W} — Instant
> Choose up to two target permanent cards in your graveyard that were put there from the battlefield this turn. Return them to the battlefield tapped.

The engine says it looks for: `graveyard`, `sacrifice`, `etb`, `sac-outlet`

**P126a** — for `graveyard` the engine would bring:
**A.I.M. Synthoids** {2} — Artifact Creature — Robot Villain 1/3
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P126b** — for `graveyard` the engine would bring:
**Eye of Jace** {1} — Artifact
> At the beginning of your upkeep, surveil 1. Then if there are seven or more cards in your graveyard, sacrifice this artifact, it deals 2 damage to each opponent, and you gain 2 life. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)

**P126c** — for `sac-outlet` the engine would bring:
**Phyrexian Altar** {3} — Artifact
> Sacrifice a creature: Add one mana of any color.

**P126d** — for `sac-outlet` the engine would bring:
**Ayli, Eternal Pilgrim** {W}{B} — Legendary Creature — Kor Cleric 2/3
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> {1}, Sacrifice another creature: You gain life equal to the sacrificed creature's toughness.
> {1}{W}{B}, Sacrifice another creature: Exile target nonland permanent. Activate only if you have at least 10 life more than your starting life total.

**P126e** — for `sacrifice` the engine would bring:
**Summon the School** {3}{W} — Kindred Sorcery — Merfolk
> Create two 1/1 blue Merfolk Wizard creature tokens.
> Tap four untapped Merfolk you control: Return this card from your graveyard to your hand.

**P126f** — for `sacrifice` the engine would bring:
**Magnifying Glass** {3} — Artifact
> {T}: Add {C}.
> {4}, {T}: Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

---

### C127
**Tributary Instructor** {3}{G} — Creature — Merfolk Shaman 4/4
> Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
> Whenever a creature you control with a +1/+1 counter on it dies, draw a card.

The engine says it looks for: `counters`, `tokens`

**P127a** — for `tokens` the engine would bring:
**Beast Attack** {2}{G}{G}{G} — Instant
> Create a 4/4 green Beast creature token.
> Flashback {2}{G}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P127b** — for `tokens` the engine would bring:
**Call the Scions** {2}{G} — Sorcery
> Devoid (This card has no color.)
> Create two 1/1 colorless Eldrazi Scion creature tokens. They have "Sacrifice this token: Add {C}."

**P127c** — for `counters` the engine would bring:
**Crowd-Control Warden** {3}{G}{W} — Creature — Centaur Soldier 4/4
> As this creature enters or is turned face up, put X +1/+1 counters on it, where X is the number of other creatures you control.
> Disguise {3}{G/W}{G/W} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

**P127d** — for `counters` the engine would bring:
**Grizzly Ghoul** {2}{B}{G} — Creature — Zombie Bear 4/3
> Trample
> This creature enters with a +1/+1 counter on it for each creature that died this turn.

---

### C128
**Time Reaper** {3}{B}{B} — Creature — Alien Horror 4/4
> Flying, haste
> Consume Anomaly — Whenever this creature deals combat damage to a player, put target face-up card they own in exile on the bottom of their library. If you do, you gain 3 life.

The engine says it looks for: `opp-exile`

**P128a** — for `opp-exile` the engine would bring:
**Unmake** {W/B}{W/B}{W/B} — Instant
> Exile target creature.

**P128b** — for `opp-exile` the engine would bring:
**Despark** {W}{B} — Instant
> Exile target permanent with mana value 4 or greater.

---

### C129
**Kirol, Attentive First-Year** {1}{R/W}{R/W} — Legendary Creature — Vampire Cleric 3/3
> Tap two untapped creatures you control: Copy target triggered ability you control. You may choose new targets for the copy. Activate only once each turn.

The engine says it looks for: `etb`

**P129a** — for `etb` the engine would bring:
**Oasis Gardener** {3} — Artifact Creature — Scarecrow 2/2
> When this creature enters, you gain 2 life.
> {T}: Add one mana of any color.

**P129b** — for `etb` the engine would bring:
**Sumala Woodshaper** {2}{G}{W} — Creature — Elf Druid 2/1
> When this creature enters, look at the top four cards of your library. You may reveal a creature or enchantment card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

---

### C130
**Yuan-Ti Malison** {1}{U} — Creature — Snake Rogue 2/1
> This creature can't be blocked as long as it's attacking alone.
> Whenever this creature deals combat damage to a player, venture into the dungeon. (Enter the first room or advance to the next room.)

The engine says it looks for: `venture`

**P130a** — for `venture` the engine would bring:
**Secret Door** {U} — Artifact Creature — Wall 0/4
> Defender
> {4}{U}: Venture into the dungeon. Activate only as a sorcery. (Enter the first room or advance to the next room.)

**P130b** — for `venture` the engine would bring:
**Eccentric Apprentice** {2}{U} — Creature — Tiefling Wizard 2/2
> Flying
> When this creature enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> At the beginning of combat on your turn, if you've completed a dungeon, up to one target creature becomes a Bird with base power and toughness 1/1 and flying until end of turn.

---

### C131
**Licia, Sanguine Tribune** {5}{R}{W}{B} — Legendary Creature — Vampire Soldier 4/4
> This spell costs {1} less to cast for each 1 life you gained this turn.
> First strike, lifelink
> Pay 5 life: Put three +1/+1 counters on Licia. Activate only during your turn and only once each turn.

The engine says it looks for: `lifegain`

**P131a** — for `lifegain` the engine would bring:
**Fleshtaker** {W}{B} — Creature — Human Assassin 2/2
> Whenever you sacrifice another creature, you gain 1 life and scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> {1}, Sacrifice another creature: This creature gets +2/+2 until end of turn.

**P131b** — for `lifegain` the engine would bring:
**Reaping Willow** {1}{W/B}{W/B}{W/B} — Creature — Treefolk Cleric 3/6
> Lifelink
> This creature enters with two -1/-1 counters on it.
> {1}{W/B}, Remove two counters from this creature: Return target creature card with mana value 3 or less from your graveyard to the battlefield. Activate only as a sorcery.

---

### C132
**Intrepid Stablemaster** {1}{G} — Creature — Human Scout 2/2
> Reach
> {T}: Add {G}.
> {T}: Add two mana of any one color. Spend this mana only to cast Mount or Vehicle spells.

The engine says it looks for: `vehicles`, `has:mount`

**P132a** — for `vehicles` the engine would bring:
**Spider-Mobile** {3} — Artifact — Vehicle 3/3
> Trample
> Whenever this Vehicle attacks or blocks, it gets +1/+1 until end of turn for each Spider you control.
> Crew 2

**P132b** — for `vehicles` the engine would bring:
**Thundersteel Colossus** {7} — Artifact — Vehicle 7/7
> Trample, haste
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P132c** — for `has:mount` the engine would bring:
**Giant Beaver** {3}{G} — Creature — Beaver Mount 4/4
> Vigilance
> Whenever this creature attacks while saddled, put a +1/+1 counter on target creature that saddled it this turn.
> Saddle 3 (Tap any number of other creatures you control with total power 3 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

**P132d** — for `has:mount` the engine would bring:
**Webweaver Changeling** {3}{G}{G} — Creature — Shapeshifter 3/5
> Changeling (This card is every creature type.)
> Reach
> When this creature enters, if there are three or more creature cards in your graveyard, you gain 5 life.

---

### C133
**Wall of Forgotten Pharaohs** {2} — Artifact Creature — Wall 0/4
> Defender
> {T}: This creature deals 1 damage to target player or planeswalker. Activate only if you control a Desert or there is a Desert card in your graveyard.

The engine says it looks for: `has:desert`

(no card in the pool supplies `has:desert`)

---

### C134
**Reyav, Master Smith** {R}{W} — Legendary Creature — Dwarf Artificer 2/2
> Whenever a creature you control that's enchanted or equipped attacks, that creature gains double strike until end of turn.

The engine says it looks for: `equipment`, `auras`

**P134a** — for `auras` the engine would bring:
**Nettling Curse** {2}{B} — Enchantment — Aura
> Enchant creature
> Whenever enchanted creature attacks or blocks, its controller loses 3 life.
> {1}{R}: Enchanted creature attacks this turn if able.

**P134b** — for `auras` the engine would bring:
**Sticky Fingers** {R} — Enchantment — Aura
> Enchant creature
> Enchanted creature has menace and "Whenever this creature deals combat damage to a player, create a Treasure token." (It can't be blocked except by two or more creatures. The token is an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> When enchanted creature dies, draw a card.

**P134c** — for `equipment` the engine would bring:
**Bonehoard** {4} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +X/+X, where X is the number of creature cards in all graveyards.
> Equip {2}

**P134d** — for `equipment` the engine would bring:
**Mask of Avacyn** {2} — Artifact — Equipment
> Equipped creature gets +1/+2 and has hexproof. (It can't be the target of spells or abilities your opponents control.)
> Equip {3}

---

### C135
**Super-Soldier Serum** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2, has first strike and vigilance, and is a legendary Soldier in addition to its other types.
> Whenever enchanted creature attacks or blocks, attach any number of target Equipment you control to it.

The engine says it looks for: `equipment`

**P135a** — for `equipment` the engine would bring:
**Thinking Cap** {1} — Artifact — Equipment
> Equipped creature gets +1/+2.
> Equip Detective {1}
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P135b** — for `equipment` the engine would bring:
**Magitek Scythe** {4} — Artifact — Equipment
> A Test of Your Reflexes! — When this Equipment enters, you may attach it to target creature you control. If you do, that creature gains first strike until end of turn and must be blocked this turn if able.
> Equipped creature gets +2/+1.
> Equip {2}

---

### C136
**Nihilith** {4}{B}{B} — Creature — Horror 4/4
> Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
> Suspend 7—{1}{B} (Rather than cast this card from your hand, you may pay {1}{B} and exile it with seven time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)
> Whenever a card is put into an opponent's graveyard from anywhere, if this card is suspended, you may remove a time counter from this card.

The engine says it looks for: `opp-mill`, `opp-discard`

**P136a** — for `opp-discard` the engine would bring:
**Treacherous Urge** {4}{B} — Instant
> Target opponent reveals their hand. You may put a creature card from it onto the battlefield under your control. That creature gains haste. Sacrifice it at the beginning of the next end step.

**P136b** — for `opp-discard` the engine would bring:
**Nightsnare** {3}{B} — Sorcery
> Target opponent reveals their hand. You may choose a nonland card from it. If you do, that player discards that card. If you don't, that player discards two cards.

**P136c** — for `opp-mill` the engine would bring:
**Returned Reveler** {1}{B} — Creature — Zombie Satyr 1/3
> When this creature dies, each player mills three cards.

**P136d** — for `opp-mill` the engine would bring:
**Demogorgon's Clutches** {2}{B} — Sorcery
> Target opponent discards two cards, mills two cards, and loses 2 life. (To mill a card, a player puts the top card of their library into their graveyard.)

---

### C137
**Arena Athlete** {1}{R} — Creature — Human 2/1
> Heroic — Whenever you cast a spell that targets this creature, target creature an opponent controls can't block this turn.

The engine says it looks for: `heroic`

**P137a** — for `heroic` the engine would bring:
**Samut's Sprint** {R} — Instant
> Target creature gets +2/+1 and gains haste until end of turn. Scry 1.

**P137b** — for `heroic` the engine would bring:
**Witch's Mark** {1}{R} — Sorcery
> You may discard a card. If you do, draw two cards.
> Create a Wicked Role token attached to up to one target creature you control. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1. When this token is put into a graveyard, each opponent loses 1 life.)

---

### C138
**Crystal, Inhuman Princess** {1}{R}{G} — Legendary Creature — Inhuman Noble Hero 2/3
> Flying
> Whenever you cast a noncreature spell, Crystal deals X damage to each opponent, where X is the number of colors that spell is.
> {T}: Add {R}, {G}, {W}, or {U}.

The engine says it looks for: `noncreature`, `gold`

**P138a** — for `gold` the engine would bring:
**Sigil of the Nayan Gods** {1}{G}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 for each creature you control.
> Cycling {G/W} ({G/W}, Discard this card: Draw a card.)

**P138b** — for `gold` the engine would bring:
**Kargan Warleader** {1}{R}{W} — Creature — Human Warrior 3/3
> Other Warriors you control get +1/+1.

**P138c** — for `noncreature` the engine would bring:
**Collective Defiance** {1}{R}{R} — Sorcery
> Escalate {1} (Pay this cost for each mode chosen beyond the first.)
> Choose one or more —
> • Target player discards all the cards in their hand, then draws that many cards.
> • Collective Defiance deals 4 damage to target creature.
> • Collective Defiance deals 3 damage to target opponent or planeswalker.

**P138d** — for `noncreature` the engine would bring:
**Stew the Coneys** {2}{G} — Instant
> Target creature you control deals damage equal to its power to target creature you don't control. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C139
**Mocking Sprite** {2}{U} — Creature — Faerie Rogue 2/1
> Flying
> Instant and sorcery spells you cast cost {1} less to cast.

The engine says it looks for: `spells`

**P139a** — for `spells` the engine would bring:
**Spell Rupture** {1}{U} — Instant
> Counter target spell unless its controller pays {X}, where X is the greatest power among creatures you control.

**P139b** — for `spells` the engine would bring:
**Perilous Research** {1}{U} — Instant
> Draw two cards, then sacrifice a permanent.

---

### C140
**Radioactive Man** {4}{B} — Legendary Creature — Human Scientist Villain 3/5
> Deathtouch
> Whenever Radioactive Man deals combat damage to a player, that player loses half their life, rounded up.

The engine says it looks for: `evasion-granting`

**P140a** — for `evasion-granting` the engine would bring:
**Raven Wings** {2} — Artifact — Equipment
> Equipped creature gets +1/+0, has flying, and is a Bird in addition to its other types.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P140b** — for `evasion-granting` the engine would bring:
**Cliffhaven Kitesail** {1} — Artifact — Equipment
> When this Equipment enters, attach it to target creature you control.
> Equipped creature has flying.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C141
**Quandrix Apprentice** {G}{U} — Creature — Human Wizard 2/2
> Magecraft — Whenever you cast or copy an instant or sorcery spell, look at the top three cards of your library. You may reveal a land card from among them and put that card into your hand. Put the rest on the bottom of your library in any order.

The engine says it looks for: `spells`

**P141a** — for `spells` the engine would bring:
**Incremental Growth** {3}{G}{G} — Sorcery
> Put a +1/+1 counter on target creature, two +1/+1 counters on another target creature, and three +1/+1 counters on a third target creature.

**P141b** — for `spells` the engine would bring:
**Foreshadow** {1}{U} — Instant
> Choose a card name, then target opponent mills a card. If a card with the chosen name was milled this way, you draw a card.
> Draw a card at the beginning of the next turn's upkeep.

---

### C142
**Baxter Stockman** {3}{U}{R} — Legendary Creature — Human Scientist 3/3
> When Baxter Stockman enters, create a 1/1 colorless Robot artifact creature token.
> At the beginning of combat on your turn, target artifact creature you control gets +3/+0 and gains first strike and vigilance until end of turn.

The engine says it looks for: `has:artifact+creature`

**P142a** — for `has:artifact+creature` the engine would bring:
**Argivian Avenger** {6} — Artifact Creature — Shapeshifter 5/5
> {1}: Until end of turn, this creature gets -1/-1 and gains your choice of flying, vigilance, deathtouch, or haste.

**P142b** — for `has:artifact+creature` the engine would bring:
**Vedalken Outlander** {W}{U} — Artifact Creature — Vedalken Scout 2/2
> Protection from red

---

### C143
**Galepowder Mage** {3}{W} — Creature — Kithkin Wizard 3/3
> Flying
> Whenever this creature attacks, exile another target creature. Return that card to the battlefield under its owner's control at the beginning of the next end step.

The engine says it looks for: `etb`

**P143a** — for `etb` the engine would bring:
**Accomplished Automaton** {7} — Artifact Creature — Construct 5/7
> Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)

**P143b** — for `etb` the engine would bring:
**Malamet War Scribe** {3}{W}{W} — Creature — Cat Warrior 4/3
> When this creature enters, creatures you control get +2/+1 until end of turn.

---

### C144
**Kresh the Bloodbraided** {2}{B}{R}{G} — Legendary Creature — Human Warrior 3/3
> Whenever another creature dies, you may put X +1/+1 counters on Kresh, where X is that creature's power.

The engine says it looks for: `tokens`, `sac-outlet`

**P144a** — for `tokens` the engine would bring:
**Genesis Chamber** {2} — Artifact
> Whenever a nontoken creature enters, if this artifact is untapped, that creature's controller creates a 1/1 colorless Myr artifact creature token.

**P144b** — for `tokens` the engine would bring:
**Akki Ember-Keeper** {1}{R} — Enchantment Creature — Goblin Warrior 2/1
> Whenever a nontoken modified creature you control dies, create a 1/1 colorless Spirit creature token. (Equipment, Auras you control, and counters are modifications.)

**P144c** — for `sac-outlet` the engine would bring:
**Blood Host** {3}{B}{B} — Creature — Vampire 3/3
> {1}{B}, Sacrifice another creature: Put a +1/+1 counter on this creature and you gain 2 life.

**P144d** — for `sac-outlet` the engine would bring:
**Phyrexian Ghoul** {2}{B} — Creature — Phyrexian Zombie 2/2
> Sacrifice a creature: This creature gets +2/+2 until end of turn.

---

### C145
**Patchwork Crawler** {1}{U} — Creature — Zombie Horror 1/2
> {2}{U}: Exile target creature card from your graveyard and put a +1/+1 counter on this creature.
> This creature has all activated abilities of all creature cards exiled with it.

The engine says it looks for: `graveyard`, `discard`, `mill`, `activated-ability`

**P145a** — for `activated-ability` the engine would bring:
**Lightning-Core Excavator** {1} — Artifact Creature — Golem 0/3
> {5}, {T}, Sacrifice this creature: It deals 3 damage to any target.

**P145b** — for `activated-ability` the engine would bring:
**Undulating Witness** {4}{U} — Creature — Serpent 3/5
> Flying
> {2}: This creature gets +1/-1 until end of turn.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P145c** — for `discard` the engine would bring:
**Aeromoeba** {3}{U} — Creature — Elemental Beast 2/4
> Flying
> Discard a card: Switch this creature's power and toughness until end of turn.

**P145d** — for `discard` the engine would bring:
**Kang, Temporal Tyrant** {2}{U}{B} — Legendary Creature — Human Villain 3/4
> Whenever Kang attacks, he connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> Whenever you draw your second card each turn, each opponent loses 1 life and you gain 1 life.

**P145e** — for `graveyard` the engine would bring:
**Organ Hoarder** {3}{U} — Creature — Zombie 3/2
> When this creature enters, look at the top three cards of your library, then put one of them into your hand and the rest into your graveyard.

**P145f** — for `graveyard` the engine would bring:
**Flying Drone** {1}{U} — Artifact Creature — Robot Scout 1/2
> Flying, vigilance
> {1}{U}, {T}: Draw a card, then discard a card. This ability costs {1}{U} less to activate if another creature with flying entered the battlefield under your control this turn.

---

### C146
**Balthier and Fran** {1}{R}{G} — Legendary Creature — Human Rabbit 4/3
> Reach
> Vehicles you control get +1/+1 and have reach and vigilance.
> Whenever a Vehicle crewed by Balthier and Fran this turn attacks, if it's the first combat phase of the turn, you may pay {1}{R}{G}. If you do, after this phase, there is an additional combat phase.

The engine says it looks for: `vehicles`

**P146a** — for `vehicles` the engine would bring:
**The Fantasticar** {3} — Legendary Artifact — Vehicle 4/4
> Flying
> Whenever you cast a noncreature spell, you may have The Fantasticar become an artifact creature until end of turn.
> Whenever you cast your fourth noncreature spell each turn, you may sacrifice The Fantasticar. If you do, create four 4/4 colorless Construct artifact creature tokens with flying and haste.

**P146b** — for `vehicles` the engine would bring:
**Bomat Bazaar Barge** {4} — Artifact — Vehicle 5/5
> When this Vehicle enters, draw a card.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C147
**Choco, Seeker of Paradise** {1}{G}{W}{U} — Legendary Creature — Bird 3/5
> Whenever one or more Birds you control attack, look at that many cards from the top of your library. You may put one of them into your hand. Then put any number of land cards from among them onto the battlefield tapped and the rest into your graveyard.
> Landfall — Whenever a land you control enters, Choco gets +1/+0 until end of turn.

The engine says it looks for: `landfall`, `tribe-bird`

**P147a** — for `tribe-bird` the engine would bring:
**Ledger Shredder** {1}{U} — Creature — Bird Advisor 1/3
> Flying
> Whenever a player casts their second spell each turn, this creature connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P147b** — for `tribe-bird` the engine would bring:
**Littjara Kinseekers** {3}{U} — Creature — Shapeshifter 2/4
> Changeling (This card is every creature type.)
> When this creature enters, if you control three or more creatures that share a creature type, put a +1/+1 counter on this creature, then scry 1.

**P147c** — for `landfall` the engine would bring:
**Cycle of Renewal** {2}{G} — Instant — Lesson
> Sacrifice a land. Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

**P147d** — for `landfall` the engine would bring:
**Navigation Orb** {3} — Artifact
> {2}, {T}, Sacrifice this artifact: Search your library for up to two basic land cards and/or Gate cards, reveal those cards, put one onto the battlefield tapped and the other into your hand, then shuffle.

---

### C148
**Brotherhood Patriarch** {3}{B} — Creature — Human Assassin 4/1
> When this creature dies, each opponent loses 2 life and you gain 2 life.

The engine says it looks for: `sac-outlet`

**P148a** — for `sac-outlet` the engine would bring:
**Bloodflow Connoisseur** {2}{B} — Creature — Vampire 1/1
> Sacrifice a creature: Put a +1/+1 counter on this creature.

**P148b** — for `sac-outlet` the engine would bring:
**Altar's Reap** {1}{B} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Draw two cards.

---

### C149
**Aquatic Incursion** {3}{U} — Enchantment
> When this enchantment enters, create two 1/1 blue Merfolk creature tokens with hexproof. (They can't be the targets of spells or abilities your opponents control.)
> {3}{U}: Target Merfolk can't be blocked this turn.

The engine says it looks for: `tribe-merfolk`

**P149a** — for `tribe-merfolk` the engine would bring:
**Whirlpool Rider** {1}{U} — Creature — Merfolk 1/1
> When this creature enters, shuffle the cards from your hand into your library, then draw that many cards.

**P149b** — for `tribe-merfolk` the engine would bring:
**Merfolk Seastalkers** {3}{U} — Creature — Merfolk Scout 2/3
> Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
> {2}{U}: Tap target creature without flying.

---

### C150
**Stalwart Shield-Bearers** {1}{W} — Creature — Human Soldier 0/3
> Defender
> Other creatures you control with defender get +0/+2.

The engine says it looks for: `defender`

**P150a** — for `defender` the engine would bring:
**Soulsworn Jury** {2}{W} — Creature — Spirit 1/4
> Defender (This creature can't attack.)
> {1}{U}, Sacrifice this creature: Counter target creature spell.

**P150b** — for `defender` the engine would bring:
**Colossus of Akros** {8} — Artifact Creature — Golem 10/10
> Defender, indestructible
> {10}: Monstrosity 10. (If this creature isn't monstrous, put ten +1/+1 counters on it and it becomes monstrous.)
> As long as this creature is monstrous, it has trample and can attack as though it didn't have defender.

---

### C151
**Dorothea, Vengeful Victim // Dorothea's Retribution** {W}{U} — Legendary Creature — Spirit // Enchantment — Aura 4/4
> Flying
> When Dorothea attacks or blocks, sacrifice it at end of combat.
> Disturb {1}{W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Enchanted creature has "Whenever this creature attacks, create a 4/4 white Spirit creature token with flying that's tapped and attacking. Sacrifice that token at end of combat."
> If Dorothea's Retribution would be put into a graveyard from anywhere, exile it instead.

The engine says it looks for: `discard`, `mill`

**P151a** — for `mill` the engine would bring:
**Jace Beleren** {1}{U}{U} — Legendary Planeswalker — Jace
> +2: Each player draws a card.
> −1: Target player draws a card.
> −10: Target player mills twenty cards.

**P151b** — for `mill` the engine would bring:
**Geralf's Mindcrusher** {4}{U}{U} — Creature — Zombie Horror 5/5
> When this creature enters, target player mills five cards.
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

**P151c** — for `discard` the engine would bring:
**Read the Runes** {X}{U} — Instant
> Draw X cards. For each card drawn this way, discard a card unless you sacrifice a permanent.

**P151d** — for `discard` the engine would bring:
**Windfall** {2}{U} — Sorcery
> Each player discards their hand, then draws cards equal to the greatest number of cards a player discarded this way.

---

### C152
**Yuffie, Materia Hunter** {2}{R} — Legendary Creature — Human Ninja 3/3
> Ninjutsu {1}{R} ({1}{R}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> When Yuffie enters, gain control of target noncreature artifact for as long as you control Yuffie. Then you may attach an Equipment you control to Yuffie.

The engine says it looks for: `fliers`, `equipment`

**P152a** — for `fliers` the engine would bring:
**Glorybringer** {3}{R}{R} — Creature — Dragon 4/4
> Flying, haste
> You may exert this creature as it attacks. When you do, it deals 4 damage to target non-Dragon creature an opponent controls. (An exerted creature won't untap during your next untap step.)

**P152b** — for `fliers` the engine would bring:
**Kulrath Knight** {3}{B/R}{B/R} — Creature — Elemental Knight 3/3
> Flying
> Wither (This deals damage to creatures in the form of -1/-1 counters.)
> Creatures your opponents control with counters on them can't attack or block.

**P152c** — for `equipment` the engine would bring:
**Conformer Shuriken** {2} — Legendary Artifact — Equipment
> Equipped creature has "Whenever this creature attacks, tap target creature defending player controls. If that creature has greater power than this creature, put a number of +1/+1 counters on this creature equal to the difference."
> Equip {2}

**P152d** — for `equipment` the engine would bring:
**Deathrender** {4} — Artifact — Equipment
> Equipped creature gets +2/+2.
> Whenever equipped creature dies, you may put a creature card from your hand onto the battlefield and attach this Equipment to it.
> Equip {2}

---

### C153
**Hoard Robber** {1}{B} — Creature — Tiefling Rogue 1/3
> Whenever this creature deals combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

The engine says it looks for: `evasion-granting`

**P153a** — for `evasion-granting` the engine would bring:
**Wrecking Ball Arm** {2} — Legendary Artifact — Equipment
> Equipped creature has base power and toughness 7/7 and can't be blocked by creatures with power 2 or less.
> Equip legendary creature {3}
> Equip {7}

**P153b** — for `evasion-granting` the engine would bring:
**Organic Avulsion Unit** {2}{B} — Artifact Creature — Borg 2/3
> {2}: Artifact creatures you control gain menace until end of turn. (A creature with menace can't be blocked except by two or more creatures.)

---

### C154
**Mardu Siegebreaker** {1}{R}{W}{B} — Creature — Human Warrior 4/4
> Deathtouch, haste
> When this creature enters, exile up to one other target creature you control until this creature leaves the battlefield.
> Whenever this creature attacks, for each opponent, create a tapped token that's a copy of the exiled card attacking that opponent. At the beginning of your next end step, sacrifice those tokens.

The engine says it looks for: `etb`

**P154a** — for `etb` the engine would bring:
**Feral Deathgorger // Dusk Sight** {5}{B} // {1}{B} — Creature — Dragon // Sorcery — Omen 3/5
> Flying, deathtouch
> When this creature enters, exile up to two target cards from a single graveyard. // Put a +1/+1 counter on up to one target creature. Draw a card. (Then shuffle this card into its owner's library.)

**P154b** — for `etb` the engine would bring:
**Thalia's Lancers** {3}{W}{W} — Creature — Human Knight 4/4
> First strike
> When this creature enters, you may search your library for a legendary card, reveal it, put it into your hand, then shuffle.

---

### C155
**Grotag Bug-Catcher** {1}{R} — Creature — Goblin Warrior 1/2
> Trample
> Whenever this creature attacks, it gets +1/+0 until end of turn for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

The engine says it looks for: `tribe-cleric|rogue|warrior|wizard`

**P155a** — for `tribe-cleric|rogue|warrior|wizard` the engine would bring:
**Pyre Charger** {R}{R} — Creature — Elemental Warrior 1/1
> Haste
> {R}: This creature gets +1/+0 until end of turn.

**P155b** — for `tribe-cleric|rogue|warrior|wizard` the engine would bring:
**Changeling Wayfinder** {3} — Creature — Shapeshifter 1/2
> Changeling (This card is every creature type.)
> When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

---

### C156
**Freestrider Lookout** {2}{G} — Creature — Human Rogue 3/3
> Reach
> Whenever you commit a crime, look at the top five cards of your library. You may put a land card from among them onto the battlefield tapped. Put the rest on the bottom of your library in a random order. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

The engine says it looks for: `interaction`

**P156a** — for `interaction` the engine would bring:
**Lothlórien Blade** {3} — Artifact — Equipment
> Whenever equipped creature attacks, it deals damage equal to its power to target creature defending player controls.
> Equip Elf {2}
> Equip {5}

**P156b** — for `interaction` the engine would bring:
**Horrific Assault** {G} — Sorcery
> Target creature you control deals damage equal to its power to target creature or planeswalker you don't control. If you control an Eldrazi, you gain 3 life.

---

### C157
**Corrupted Conscience** {3}{U}{U} — Enchantment — Aura
> Enchant creature
> You control enchanted creature.
> Enchanted creature has infect. (It deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

The engine says it looks for: `poison`

**P157a** — for `poison` the engine would bring:
**Hish of the Snake Cult** {2}{B}{G}{U} — Legendary Creature — Snake 2/5
> Nagas and Serpents you control are Snakes. (We'll errata this to be true.)
> Snakes you control have daunt, deathtouch, and poisonous 2. (A creature with daunt can't be blocked by creatures with power 2 or less. Whenever a creature with poisonous 2 deals combat damage to a player, that player gets two poison counters.)

**P157b** — for `poison` the engine would bring:
**Aspirant's Ascent** {U} — Instant
> Until end of turn, target creature gets +1/+3 and gains flying and toxic 1. (Players dealt combat damage by that creature also get a poison counter.)

---

### C158
**Tangle Angler** {3}{G} — Creature — Phyrexian Horror 1/5
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> {G}: Target creature blocks this creature this turn if able.

The engine says it looks for: `poison`

**P158a** — for `poison` the engine would bring:
**Glissa's Retriever** {5}{G} — Creature — Phyrexian Beast 6/6
> Haste, toxic 3 (Players dealt combat damage by this creature also get three poison counters.)
> This creature can't be blocked by creatures with power 2 or less.
> Corrupted — When this creature dies, exile it. When you do, return up to X target cards from your graveyard to your hand, where X is the number of opponents who have three or more poison counters.

**P158b** — for `poison` the engine would bring:
**Dune Mover** {2} — Artifact Creature — Phyrexian Golem 2/1
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

---

### C159
**Shantotto, Tactician Magician** {1}{U}{R} — Legendary Creature — Dwarf Wizard 0/4
> Whenever you cast a noncreature spell, Shantotto gets +X/+0 until end of turn, where X is the amount of mana spent to cast that spell. If X is 4 or more, draw a card.

The engine says it looks for: `noncreature`

**P159a** — for `noncreature` the engine would bring:
**Death by Dragons** {4}{R}{R} — Sorcery
> Each player other than target player creates a 5/5 red Dragon creature token with flying.

**P159b** — for `noncreature` the engine would bring:
**Arwen's Gift** {3}{U} — Sorcery
> This spell costs {1} less to cast if you control two or more legendary creatures.
> Scry 2, then draw two cards.

---

### C160
**Fanatical Offering** {1}{B} — Instant
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Draw two cards and create a Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")

The engine says it looks for: `sacrifice`, `tokens`, `death-trigger`, `has:card+treasure|food|clues`

**P160a** — for `death-trigger` the engine would bring:
**Hobbling Zombie** {2}{B} — Creature — Zombie 2/2
> Deathtouch
> When this creature dies, create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)

**P160b** — for `death-trigger` the engine would bring:
**Guul Draz Mucklord** {2}{B} — Creature — Crocodile 2/3
> When this creature dies, put a +1/+1 counter on target creature you control.

**P160c** — for `has:card+treasure|food|clues` the engine would bring:
**Hot Dog Cart** {3} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {T}: Add one mana of any color.

**P160d** — for `has:card+treasure|food|clues` the engine would bring:
**Orcrist, Goblin-cleaver** {3} — Legendary Artifact — Equipment
> Equipped creature gets +2/+2 and has trample.
> Whenever equipped creature deals combat damage to a player, choose a creature type. Create a Treasure token for each creature you control of that type.
> Equip {3}

**P160e** — for `tokens` the engine would bring:
**Daretti, Ingenious Iconoclast** {1}{B}{R} — Legendary Planeswalker — Daretti
> +1: Create a 1/1 colorless Construct artifact creature token with defender.
> −1: You may sacrifice an artifact. If you do, destroy target artifact or creature.
> −6: Choose target artifact card in a graveyard or artifact on the battlefield. Create three tokens that are copies of it.

**P160f** — for `tokens` the engine would bring:
**Zombie Infestation** {1}{B} — Enchantment
> Discard two cards: Create a 2/2 black Zombie creature token.

---

### C161
**Flowerfoot Swordmaster** {W} — Creature — Mouse Soldier 1/2
> Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
> Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, Mice you control get +1/+0 until end of turn.

The engine says it looks for: `heroic`, `tribe-mouse`

**P161a** — for `tribe-mouse` the engine would bring:
**Amorphous Axe** {2} — Artifact — Equipment
> Equipped creature gets +3/+0 and is every creature type.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P161b** — for `tribe-mouse` the engine would bring:
**Mabel, Heir to Cragflame** {1}{R}{W} — Legendary Creature — Mouse Soldier 3/3
> Other Mice you control get +1/+1.
> When Mabel enters, create Cragflame, a legendary colorless Equipment artifact token with "Equipped creature gets +1/+1 and has vigilance, trample, and haste" and equip {2}.

**P161c** — for `heroic` the engine would bring:
**Artful Maneuver** {1}{W} — Instant
> Target creature gets +2/+2 until end of turn.
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

**P161d** — for `heroic` the engine would bring:
**Aerial Modification** {4}{W} — Enchantment — Aura
> Enchant creature or Vehicle
> As long as enchanted permanent is a Vehicle, it's a creature in addition to its other types.
> Enchanted creature gets +2/+2 and has flying.

---

### C162
**Hooded Hydra** {X}{G}{G} — Creature — Snake Hydra 0/0
> This creature enters with X +1/+1 counters on it.
> When this creature dies, create a 1/1 green Snake creature token for each +1/+1 counter on it.
> Morph {3}{G}{G}
> As this creature is turned face up, put five +1/+1 counters on it.

The engine says it looks for: `sac-outlet`

**P162a** — for `sac-outlet` the engine would bring:
**Life's Legacy** {1}{G} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Draw cards equal to the sacrificed creature's power.

**P162b** — for `sac-outlet` the engine would bring:
**The Golden Throne** {4} — Legendary Artifact
> Arcane Life-support — If you would lose the game, instead exile The Golden Throne and your life total becomes 1.
> A Thousand Souls Die Every Day — {T}, Sacrifice a creature: Add three mana in any combination of colors.

---

### C163
**Greater Harvester** {2}{B}{B}{B} — Creature — Horror 5/6
> At the beginning of your upkeep, sacrifice a permanent.
> Whenever this creature deals combat damage to a player, that player sacrifices two permanents of their choice.

The engine says it looks for: `tokens`, `evasion-granting`, `sacrifice`

**P163a** — for `evasion-granting` the engine would bring:
**Raven Wings** {2} — Artifact — Equipment
> Equipped creature gets +1/+0, has flying, and is a Bird in addition to its other types.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P163b** — for `evasion-granting` the engine would bring:
**Multiclass Baldric** {1} — Artifact — Equipment
> Equipped creature has lifelink if you control a Cleric, deathtouch if you control a Rogue, haste if you control a Warrior, and flying if you control a Wizard.
> As long as you have a full party, prevent all damage that would be dealt to equipped creature.
> Equip {2}

**P163c** — for `sacrifice` the engine would bring:
**Nocturnal Feeder** {2}{B} — Creature — Vampire Rogue 2/1
> Flying
> When this creature dies, each opponent loses 2 life and you gain 2 life.

**P163d** — for `sacrifice` the engine would bring:
**Infested Thrinax** {3}{B}{G} — Creature — Lizard 4/4
> Flash
> When this creature enters, until end of turn, whenever a nontoken creature you control dies, create a number of 1/1 green Saproling creature tokens equal to that creature's power.

**P163e** — for `tokens` the engine would bring:
**Mourner's Surprise** {1}{B} — Sorcery
> Return up to one target creature card from your graveyard to your hand. Create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."

**P163f** — for `tokens` the engine would bring:
**Stoic Grove-Guide** {4}{B/G} — Creature — Elf Druid 5/4
> {1}{B/G}, Exile this card from your graveyard: Create a 2/2 black and green Elf creature token. Activate only as a sorcery.

---

### C164
**God-Eternal Bontu** {3}{B}{B} — Legendary Creature — Zombie God 5/6
> Menace
> When God-Eternal Bontu enters, sacrifice any number of other permanents, then draw that many cards.
> When God-Eternal Bontu dies or is put into exile from the battlefield, you may put her into her owner's library third from the top.

The engine says it looks for: `sac-outlet`, `tokens`, `death-trigger`, `sacrifice`

**P164a** — for `sac-outlet` the engine would bring:
**Thraxodemon** {1}{B} — Creature — Demon 2/2
> {3}, {T}, Sacrifice another creature or artifact: Draw a card.

**P164b** — for `sac-outlet` the engine would bring:
**Final Vengeance** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or enchantment.
> Exile target creature.

**P164c** — for `sacrifice` the engine would bring:
**Taste of Death** {4}{B}{B} — Sorcery
> Each player sacrifices three creatures of their choice. You create three Food tokens. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P164d** — for `sacrifice` the engine would bring:
**Mardu Charm** {R}{W}{B} — Instant
> Choose one —
> • Mardu Charm deals 4 damage to target creature.
> • Create two 1/1 white Warrior creature tokens. They gain first strike until end of turn.
> • Target opponent reveals their hand. You choose a noncreature, nonland card from it. That player discards that card.

**P164e** — for `death-trigger` the engine would bring:
**Vindictive Lich** {3}{B} — Creature — Zombie Wizard 4/1
> When this creature dies, choose one or more. Each mode must target a different player.
> • Target opponent sacrifices a creature of their choice.
> • Target opponent discards two cards.
> • Target opponent loses 5 life.

**P164f** — for `death-trigger` the engine would bring:
**Returned Reveler** {1}{B} — Creature — Zombie Satyr 1/3
> When this creature dies, each player mills three cards.

---

### C165
**Tivash, Gloom Summoner** {4}{B} — Legendary Creature — Human Warlock 4/4
> Lifelink
> At the beginning of your end step, if you gained life this turn, you may pay X life, where X is the amount of life you gained this turn. If you do, create an X/X black Demon creature token with flying.

The engine says it looks for: `lifegain`

**P165a** — for `lifegain` the engine would bring:
**Kheru Bloodsucker** {2}{B} — Creature — Vampire 2/2
> Whenever a creature you control with toughness 4 or greater dies, each opponent loses 2 life and you gain 2 life.
> {2}{B}, Sacrifice another creature: Put a +1/+1 counter on this creature.

**P165b** — for `lifegain` the engine would bring:
**Orzhov Keyrune** {3} — Artifact
> {T}: Add {W} or {B}.
> {W}{B}: This artifact becomes a 1/4 white and black Thrull artifact creature with lifelink until end of turn.

---

### C166
**Breathless Knight** {1}{W}{B} — Creature — Spirit Knight 2/2
> Flying, lifelink
> Whenever this creature or another creature you control enters, if that creature entered from a graveyard or you cast it from a graveyard, put a +1/+1 counter on this creature.

The engine says it looks for: `reanimation`, `graveyard-ability`

**P166a** — for `reanimation` the engine would bring:
**Grave Endeavor** {5}{B}{B} — Instant
> Roll two d10 and choose one result. Return a creature card from your graveyard to the battlefield with a number of +1/+1 counters on it equal to that result. Then each opponent loses X life and you gain X life, where X is the other result.

**P166b** — for `reanimation` the engine would bring:
**Barrowin of Clan Undurr** {2}{W}{B} — Legendary Creature — Dwarf Cleric 3/3
> When Barrowin enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> Whenever Barrowin attacks, return up to one creature card with mana value 3 or less from your graveyard to the battlefield if you've completed a dungeon.

**P166c** — for `graveyard-ability` the engine would bring:
**Faerie Dreamthief** {B} — Creature — Faerie Warlock 1/1
> Flying
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {2}{B}, Exile this card from your graveyard: You draw a card and you lose 1 life.

**P166d** — for `graveyard-ability` the engine would bring:
**Genju of the Fields** {W} — Enchantment — Aura
> Enchant Plains
> {2}: Until end of turn, enchanted Plains becomes a 2/5 white Spirit creature with "Whenever this creature deals damage, its controller gains that much life." It's still a land.
> When enchanted Plains is put into a graveyard, you may return this card from your graveyard to your hand.

---

### C167
**Defossilize** {4}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield. That creature explores, then it explores again. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on that creature, then put the card back or put it into your graveyard. Then repeat this process.)

The engine says it looks for: `graveyard`, `mill`, `discard`

**P167a** — for `mill` the engine would bring:
**Grindstone** {1} — Artifact
> {3}, {T}: Target player mills two cards. If two cards that share a color were milled this way, repeat this process.

**P167b** — for `mill` the engine would bring:
**Singularity Rupture** {3}{U}{B}{B} — Sorcery
> Destroy all creatures, then any number of target players each mill half their library, rounded down.

**P167c** — for `discard` the engine would bring:
**Bloodtithe Harvester** {B}{R} — Creature — Vampire 3/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {T}, Sacrifice this creature: Target creature gets -X/-X until end of turn, where X is twice the number of Blood tokens you control. Activate only as a sorcery.

**P167d** — for `discard` the engine would bring:
**Kaito Shizuki** {1}{U}{B} — Legendary Planeswalker — Kaito
> At the beginning of your end step, if Kaito entered this turn, he phases out.
> +1: Draw a card. Then discard a card unless you attacked this turn.
> −2: Create a 1/1 blue Ninja creature token with "This token can't be blocked."
> −7: You get an emblem with "Whenever a creature you control deals combat damage to a player, search your library for a blue or black creature card, put it onto the battlefield, then shuffle."

**P167e** — for `graveyard` the engine would bring:
**Sinister Concoction** {B} — Enchantment
> {B}, Pay 1 life, Mill a card, Discard a card, Sacrifice this enchantment: Destroy target creature.

**P167f** — for `graveyard` the engine would bring:
**Corpse Appraiser** {U}{B}{R} — Creature — Vampire Rogue 3/3
> When this creature enters, exile up to one target creature card from a graveyard. If a card is put into exile this way, look at the top three cards of your library, then put one of those cards into your hand and the rest into your graveyard.

---

### C168
**Marionette Master** {4}{B}{B} — Creature — Human Artificer 1/3
> Fabricate 3 (When this creature enters, put three +1/+1 counters on it or create three 1/1 colorless Servo artifact creature tokens.)
> Whenever an artifact you control is put into a graveyard from the battlefield, target opponent loses life equal to this creature's power.

The engine says it looks for: `artifacts`, `sacrifice`, `sac-outlet`, `has:card+treasure|food|clues`

**P168a** — for `sacrifice` the engine would bring:
**Nimblewright Schematic** {2} — Artifact
> When this artifact enters or is put into a graveyard from the battlefield, create a 1/1 colorless Construct artifact creature token.

**P168b** — for `sacrifice` the engine would bring:
**Shrine of Loyal Legions** {2} — Artifact
> At the beginning of your upkeep and whenever you cast a white spell, put a charge counter on this artifact.
> {3}, {T}, Sacrifice this artifact: Create a 1/1 colorless Phyrexian Myr artifact creature token for each charge counter on this artifact.

**P168c** — for `has:card+treasure|food|clues` the engine would bring:
**Anchovy & Banana Pizza** {2}{B}{B} — Artifact — Food
> When this artifact enters, destroy target creature.
> {2}, {T}, Sacrifice this artifact: You gain 3 life.

**P168d** — for `has:card+treasure|food|clues` the engine would bring:
**Common Crook** {1}{B} — Creature — Human Rogue Villain 2/2
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P168e** — for `artifacts` the engine would bring:
**Turtle Blimp** {5} — Artifact — Vehicle 3/4
> Flying
> When this Vehicle enters, create a 2/2 red Mutant creature token.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P168f** — for `artifacts` the engine would bring:
**Anrakyr the Traveller** {4}{B} — Legendary Artifact Creature — Necron 4/4
> Lord of the Pyrrhian Legions — Whenever Anrakyr the Traveller attacks, you may cast an artifact spell from your hand or graveyard by paying life equal to its mana value rather than paying its mana cost.

---

### C169
**Soulreaper of Mogis** {2}{B} — Enchantment Creature — Minotaur Shaman 2/3
> {2}{B}, Sacrifice a creature: Draw a card.

The engine says it looks for: `death-trigger`, `tokens`

**P169a** — for `death-trigger` the engine would bring:
**Obstinate Gargoyle** {1}{W}{B} — Artifact Creature — Gargoyle 2/2
> This creature has flying as long as it's modified. (Equipment, Auras you control, and counters are modifications.)
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P169b** — for `death-trigger` the engine would bring:
**Fearsome Goblin Pair** {2}{B/R} — Creature — Goblin Soldier 1/1
> When this creature dies, amass Goblins 4. (Put four +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

**P169c** — for `tokens` the engine would bring:
**Sultai Monument** {2} — Artifact
> When this artifact enters, search your library for a basic Swamp, Forest, or Island card, reveal it, put it into your hand, then shuffle.
> {2}{B}{G}{U}, {T}, Sacrifice this artifact: Create two 2/2 black Zombie Druid creature tokens. Activate only as a sorcery.

**P169d** — for `tokens` the engine would bring:
**Weirding Shaman** {1}{B} — Creature — Goblin Shaman 2/1
> {3}{B}, Sacrifice a Goblin: Create two 1/1 black Goblin Rogue creature tokens.

---

### C170
**Gilder Bairn** {1}{G/U}{G/U} — Creature — Ouphe 1/3
> {2}{G/U}, {Q}: Double the number of each kind of counter on target permanent. ({Q} is the untap symbol.)

The engine says it looks for: `counters`, `tap-ability`

**P170a** — for `tap-ability` the engine would bring:
**Crossroads Consecrator** {G} — Creature — Human Cleric 1/2
> {G}, {T}: Target attacking Human gets +1/+1 until end of turn.

**P170b** — for `tap-ability` the engine would bring:
**Black Tom Cassidy** {1}{G} — Legendary Creature — Mutant Villain 1/3
> {T}: Add {G}. If you control another Mutant, you gain 1 life.

**P170c** — for `counters` the engine would bring:
**Leaves from the Vine** {1}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Mill three cards, then create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> II — Put a +1/+1 counter on each of up to two target creatures you control.
> III — Draw a card if there's a creature or Lesson card in your graveyard.

**P170d** — for `counters` the engine would bring:
**Fowl Strike** {1}{G} — Instant
> Destroy target creature with flying.
> Reinforce 2—{2}{G} ({2}{G}, Discard this card: Put two +1/+1 counters on target creature.)
