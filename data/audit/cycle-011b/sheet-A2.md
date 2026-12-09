# Pairing audit cycle-011b, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-011b/A2.txt.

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

### C071
**Eldrazi Ravager** {5}{C} — Creature — Eldrazi 6/6
> Annihilator 1 (Whenever this creature attacks, defending player sacrifices a permanent of their choice.)
> Sacrifice two Eldrazi: Return this card from your graveyard to your hand.
> Cycling {2} ({2}, Discard this card: Draw a card.)

The engine says it looks for: `colorless-mana`, `discard`, `mill`, `tribe-eldrazi`

**P071a** — for `colorless-mana` the engine would bring:
**Brood Butcher** {3}{B}{G} — Creature — Eldrazi Drone 3/3
> Devoid (This card has no color.)
> When this creature enters, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."
> {B}{G}, Sacrifice a creature: Target creature gets -2/-2 until end of turn.

**P071b** — for `colorless-mana` the engine would bring:
**Planar Atlas** {2} — Artifact
> This artifact enters tapped.
> When this artifact enters, you may look at the top four cards of your library. If you do, reveal up to one land card from among them, then put that card on top of your library and the rest on the bottom in a random order.
> {T}: Add {C}.

**P071c** — for `discard` the engine would bring:
**Stitchwing Skaab** {3}{U} — Creature — Zombie Horror 3/1
> Flying
> {1}{U}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

**P071d** — for `discard` the engine would bring:
**Riddlesmith** {1}{U} — Creature — Human Artificer 2/1
> Whenever you cast an artifact spell, you may draw a card. If you do, discard a card.

**P071e** — for `tribe-eldrazi` the engine would bring:
**Rapacious One** {5}{R} — Creature — Eldrazi Drone 5/4
> Trample
> Whenever this creature deals combat damage to a player, create that many 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."

**P071f** — for `tribe-eldrazi` the engine would bring:
**Murk Strider** {3}{U} — Creature — Eldrazi Processor 3/2
> Devoid (This card has no color.)
> When this creature enters, you may put a card an opponent owns from exile into that player's graveyard. If you do, return target creature to its owner's hand.

---

### C072
**Ghitu Amplifier** {1}{R} — Creature — Human Wizard 1/2
> Kicker {2}{U} (You may pay an additional {2}{U} as you cast this spell.)
> When this creature enters, if it was kicked, return target creature an opponent controls to its owner's hand.
> Whenever you cast an instant or sorcery spell, this creature gets +2/+0 until end of turn.

The engine says it looks for: `spells`

**P072a** — for `spells` the engine would bring:
**Discombobulate** {2}{U}{U} — Instant
> Counter target spell. Look at the top four cards of your library, then put them back in any order.

**P072b** — for `spells` the engine would bring:
**Reach Through Mists** {U} — Instant — Arcane
> Draw a card.

---

### C073
**Firebolt** {R} — Sorcery
> Firebolt deals 2 damage to any target.
> Flashback {4}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`

**P073a** — for `mill` the engine would bring:
**Breaking // Entering** {U}{B} // {4}{B}{R} — Sorcery // Sorcery
> Target player mills eight cards.
> Fuse (You may cast one or both halves of this card from your hand.) // Put a creature card from a graveyard onto the battlefield under your control. It gains haste until end of turn.
> Fuse (You may cast one or both halves of this card from your hand.)

**P073b** — for `mill` the engine would bring:
**Heretic's Punishment** {4}{R} — Enchantment
> {3}{R}: Choose any target, then mill three cards. This enchantment deals damage to that permanent or player equal to the greatest mana value among the milled cards.

**P073c** — for `discard` the engine would bring:
**Scarlet Spider, Kaine** {B}{R} — Legendary Creature — Spider Human Hero 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When Scarlet Spider enters, you may discard a card. If you do, put a +1/+1 counter on him.
> Mayhem {B/R} (You may cast this card from your graveyard for {B/R} if you discarded it this turn. Timing rules still apply.)

**P073d** — for `discard` the engine would bring:
**Thrór's Map** {2} — Legendary Artifact
> When Thrór's Map enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}: Draw a card, then discard a card.

---

### C074
**Graveblade Marauder** {2}{B} — Creature — Human Warrior 1/4
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> Whenever this creature deals combat damage to a player, that player loses life equal to the number of creature cards in your graveyard.

The engine says it looks for: `graveyard`, `evasion-granting`, `mill`, `discard`

**P074a** — for `evasion-granting` the engine would bring:
**Skinwing** {4} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +2/+2 and has flying.
> Equip {6}

**P074b** — for `evasion-granting` the engine would bring:
**Dredging Claw** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has menace. (It can't be blocked except by two or more creatures.)
> Whenever a creature enters from your graveyard, you may attach this Equipment to it.
> Equip {1}{B} ({1}{B}: Attach to target creature you control. Equip only as a sorcery.)

**P074c** — for `mill` the engine would bring:
**Resentful Revelation** {1}{B} — Sorcery
> Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> Flashback {6}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P074d** — for `mill` the engine would bring:
**Memory Sluice** {U/B} — Sorcery
> Target player mills four cards.
> Conspire (As you cast this spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose a new target for the copy.)

**P074e** — for `graveyard` the engine would bring:
**Extractor Demon** {4}{B}{B} — Creature — Demon 5/5
> Flying
> Whenever another creature leaves the battlefield, you may have target player mill two cards.
> Unearth {2}{B} ({2}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P074f** — for `graveyard` the engine would bring:
**Hollow Marauder** {6}{B} — Creature — Specter Rogue 4/2
> This spell costs {1} less to cast for each creature card in your graveyard.
> Flying
> When this creature enters, any number of target opponents each discard a card. For each of those opponents who didn't discard a card with mana value 4 or greater, draw a card.

---

### C075
**Rex, Cyber-Hound** {1}{W}{U} — Legendary Artifact Creature — Robot Dog 2/2
> Whenever Rex deals combat damage to a player, they mill two cards and you get {E}{E} (two energy counters).
> Pay {E}{E}: Choose target creature card in a graveyard. Exile it with a brain counter on it. Activate only as a sorcery.
> Rex has all activated abilities of all cards in exile with brain counters on them.

The engine says it looks for: `graveyard`, `evasion-granting`

**P075a** — for `evasion-granting` the engine would bring:
**Faerie Guidemother // Gift of the Fae** {W} // {1}{W} — Creature — Faerie // Sorcery — Adventure 1/1
> Flying // Target creature gets +2/+1 and gains flying until end of turn. (Then exile this card. You may cast the creature later from exile.)

**P075b** — for `evasion-granting` the engine would bring:
**Cloak of Feathers** {U} — Sorcery
> Target creature gains flying until end of turn.
> Draw a card.

**P075c** — for `graveyard` the engine would bring:
**Repurposed Enforcer** {1}{W} — Creature — Human Soldier 3/2
> Whenever this creature attacks, empower Jace X, where X is the number of creatures you control. (Put that many loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

**P075d** — for `graveyard` the engine would bring:
**Geralf's Masterpiece** {3}{U}{U} — Creature — Zombie Horror 7/7
> Flying
> This creature gets -1/-1 for each card in your hand.
> {3}{U}, Discard three cards: Return this card from your graveyard to the battlefield tapped.

---

### C076
**Kosei, Penitent Warlord** {1}{G}{G} — Legendary Creature — Ogre Samurai 0/5
> As long as Kosei is enchanted, equipped, and has a counter on it, Kosei has "Whenever Kosei deals combat damage to an opponent, you draw that many cards and Kosei deals that much damage to each other opponent."

The engine says it looks for: `auras`, `counters`, `equipment`

**P076a** — for `auras` the engine would bring:
**Dragon Fangs** {1}{G} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has trample.
> When a creature with mana value 6 or greater enters, you may return this card from your graveyard to the battlefield attached to that creature.

**P076b** — for `auras` the engine would bring:
**Level Up** {1}{G} — Enchantment — Aura
> Enchant creature
> When this Aura enters, put a +1/+1 counter on enchanted creature.
> Enchanted creature has "Whenever this creature attacks, double the number of +1/+1 counters on it. Then if it has power 10 or greater, draw a card."

**P076c** — for `counters` the engine would bring:
**Jund Charm** {B}{R}{G} — Instant
> Choose one —
> • Exile target player's graveyard.
> • Jund Charm deals 2 damage to each creature.
> • Put two +1/+1 counters on target creature.

**P076d** — for `counters` the engine would bring:
**Monoskelion** {2} — Artifact Creature — Construct 1/1
> This creature enters with a +1/+1 counter on it.
> {1}, Remove a +1/+1 counter from this creature: It deals 1 damage to any target.

**P076e** — for `equipment` the engine would bring:
**Meltstrider's Gear** {G} — Artifact — Equipment
> When this Equipment enters, attach it to target creature you control.
> Equipped creature gets +2/+1 and has reach.
> Equip {5} ({5}: Attach to target creature you control. Equip only as a sorcery.)

**P076f** — for `equipment` the engine would bring:
**Rover Blades** {3} — Artifact — Equipment Vehicle 2/2
> Double strike
> Equipped creature has double strike.
> Equip {4}
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn. Creatures can't be attached to other permanents.)

---

### C077
**Sentinel of the Pearl Trident** {4}{U} — Creature — Merfolk Soldier 3/3
> Flash
> When this creature enters, you may exile target historic permanent you control. If you do, return that card to the battlefield under its owner's control at the beginning of the next end step. (Artifacts, legendaries, and Sagas are historic.)

The engine says it looks for: `etb`, `artifacts`

**P077a** — for `etb` the engine would bring:
**Sage Aven** {3}{U} — Creature — Bird Wizard 1/3
> Flying (This creature can't be blocked except by creatures with flying or reach.)
> When this creature enters, look at the top four cards of your library, then put them back in any order.

**P077b** — for `etb` the engine would bring:
**Maverick Thopterist** {3}{U}{R} — Creature — Human Artificer 2/2
> Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
> When this creature enters, create two 1/1 colorless Thopter artifact creature tokens with flying.

**P077c** — for `artifacts` the engine would bring:
**Obelisk of Esper** {3} — Artifact
> {T}: Add {W}, {U}, or {B}.

**P077d** — for `artifacts` the engine would bring:
**Hewed Stone Retainers** {3} — Artifact Creature — Golem 4/4
> Cast this spell only if you've cast another spell this turn.

---

### C078
**Curious Cadaver** {2}{U}{B} — Creature — Zombie Detective 3/1
> Flying
> When you sacrifice a Clue, return this card from your graveyard to your hand.

The engine says it looks for: `discard`, `mill`, `clues`

**P078a** — for `clues` the engine would bring:
**Lost Days** {4}{U} — Instant — Lesson
> The owner of target creature or enchantment puts it into their library second from the top or on the bottom. You create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P078b** — for `clues` the engine would bring:
**Tolls of War** {W}{B} — Enchantment
> When this enchantment enters, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a permanent during your turn, create a 1/1 white Ally creature token. This ability triggers only once each turn.

**P078c** — for `mill` the engine would bring:
**Deal Gone Bad** {3}{B} — Instant
> Target creature gets -3/-3 until end of turn. Target player mills three cards. (They put the top three cards of their library into their graveyard.)

**P078d** — for `mill` the engine would bring:
**Sludge Titan** {4}{B/G}{B/G} — Creature — Zombie Giant 6/6
> Trample
> Whenever this creature enters or attacks, mill five cards. You may put a creature card and/or a land card from among them into your hand.

**P078e** — for `discard` the engine would bring:
**Sift** {3}{U} — Sorcery
> Draw three cards, then discard a card.

**P078f** — for `discard` the engine would bring:
**You Find the Villains' Lair** {1}{U}{U} — Instant
> Choose one —
> • Foil Their Scheme — Counter target spell.
> • Learn Their Secrets — Draw two cards, then discard two cards.

---

### C079
**Blightcaster** {3}{B} — Creature — Human Wizard 2/3
> Whenever you cast an enchantment spell, you may have target creature get -2/-2 until end of turn.

The engine says it looks for: `enchantments`

**P079a** — for `enchantments` the engine would bring:
**Disturbing Mirth** {B}{R} — Enchantment
> When this enchantment enters, you may sacrifice another enchantment or creature. If you do, draw two cards.
> When you sacrifice this enchantment, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

**P079b** — for `enchantments` the engine would bring:
**Necromancer's Magemark** {2}{B} — Enchantment — Aura
> Enchant creature
> Creatures you control that are enchanted get +1/+1.
> If a creature you control that's enchanted would die, return it to its owner's hand instead.

---

### C080
**Szarekh, the Silent King** {1}{B}{B}{B} — Legendary Artifact Creature — Necron 3/4
> Flying
> My Will Be Done — Whenever Szarekh attacks, mill three cards. You may put an artifact creature card or Vehicle card from among the cards milled this way into your hand.

The engine says it looks for: `has:artifact+creature`, `vehicles`

**P080a** — for `has:artifact+creature` the engine would bring:
**Barricade Breaker** {7} — Artifact Creature — Juggernaut 7/5
> Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
> This creature attacks each combat if able.

**P080b** — for `has:artifact+creature` the engine would bring:
**Ultimo, Civilization's End** {4}{B}{B} — Legendary Artifact Creature — Robot Villain 6/5
> Menace (This creature can't be blocked except by two or more creatures.)
> When Ultimo enters, each opponent sacrifices a creature of their choice.
> {2}{B}, Discard this card: Each opponent sacrifices a creature of their choice.

**P080c** — for `vehicles` the engine would bring:
**Bomat Bazaar Barge** {4} — Artifact — Vehicle 5/5
> When this Vehicle enters, draw a card.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P080d** — for `vehicles` the engine would bring:
**Brute Suit** {3} — Artifact — Vehicle 4/3
> Vigilance
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C081
**Consuming Aberration** {3}{U}{B} — Creature — Horror */*
> Consuming Aberration's power and toughness are each equal to the number of cards in your opponents' graveyards.
> Whenever you cast a spell, each opponent reveals cards from the top of their library until they reveal a land card, then puts those cards into their graveyard.

The engine says it looks for: `spells`

**P081a** — for `spells` the engine would bring:
**Snuff Out** {3}{B} — Instant
> If you control a Swamp, you may pay 4 life rather than pay this spell's mana cost.
> Destroy target nonblack creature. It can't be regenerated.

**P081b** — for `spells` the engine would bring:
**Life // Death** {G} // {1}{B} — Sorcery // Sorcery
> All lands you control become 1/1 creatures until end of turn. They're still lands. // Return target creature card from your graveyard to the battlefield. You lose life equal to its mana value.

---

### C082
**Spectacular Skywhale** {2}{U}{R} — Creature — Elemental Whale 1/4
> Flying
> Opus — Whenever you cast an instant or sorcery spell, this creature gets +3/+0 until end of turn. If five or more mana was spent to cast that spell, put three +1/+1 counters on this creature instead.

The engine says it looks for: `spells`

**P082a** — for `spells` the engine would bring:
**Wrap in Flames** {3}{R} — Sorcery
> Wrap in Flames deals 1 damage to each of up to three target creatures. Those creatures can't block this turn.

**P082b** — for `spells` the engine would bring:
**Reforge the Soul** {3}{R}{R} — Sorcery
> Each player discards their hand, then draws seven cards.
> Miracle {1}{R} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

---

### C083
**Sanctum Lurker** {2}{B} — Creature — Horror 3/2
> When this creature enters, empower Jace 1.
> Planeswalkers you control aren't put into their owners' graveyards for having 0 loyalty.
> Planeswalkers you control have "[+2]: This planeswalker deals 1 damage to each opponent and you gain 1 life."

The engine says it looks for: `planeswalkers`

**P083a** — for `planeswalkers` the engine would bring:
**Liliana, the Necromancer** {3}{B}{B} — Legendary Planeswalker — Liliana
> +1: Target player loses 2 life.
> −1: Return target creature card from your graveyard to your hand.
> −7: Destroy up to two target creatures. Put up to two creature cards from graveyards onto the battlefield under your control.

**P083b** — for `planeswalkers` the engine would bring:
**Tyvar Kell** {2}{G}{G} — Legendary Planeswalker — Tyvar
> Elves you control have "{T}: Add {B}."
> +1: Put a +1/+1 counter on up to one target Elf. Untap it. It gains deathtouch until end of turn.
> 0: Create a 1/1 green Elf Warrior creature token.
> −6: You get an emblem with "Whenever you cast an Elf spell, it gains haste until end of turn and you draw two cards."

---

### C084
**Child of the Volcano** {3}{R} — Creature — Elemental 3/3
> Trample
> At the beginning of your end step, if you descended this turn, put a +1/+1 counter on this creature. (You descended if a permanent card was put into your graveyard from anywhere.)

The engine says it looks for: `mill`

**P084a** — for `mill` the engine would bring:
**Summons of Saruman** {X}{U}{R} — Sorcery
> Amass Orcs X. Mill X cards. You may cast an instant or sorcery spell with mana value X or less from among them without paying its mana cost. (To amass Orcs X, put X +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)
> Flashback—{3}{U}{R}, Exile X cards from your graveyard.

**P084b** — for `mill` the engine would bring:
**Combustible Gearhulk** {4}{R}{R} — Artifact Creature — Construct 6/6
> First strike
> When this creature enters, target opponent may have you draw three cards. If the player doesn't, you mill three cards, then this creature deals damage to that player equal to the total mana value of those cards.

---

### C085
**Warchanter Skald** {2}{W} — Creature — Dwarf Cleric 2/3
> Whenever this creature becomes tapped, if it's enchanted or equipped, create a 2/1 red Dwarf Berserker creature token.

The engine says it looks for: `equipment`

**P085a** — for `equipment` the engine would bring:
**Skeleton Key** {1} — Artifact — Equipment
> Equipped creature has skulk. (It can't be blocked by creatures with greater power.)
> Whenever equipped creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Equip {2}

**P085b** — for `equipment` the engine would bring:
**Flayer Husk** {1} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +1/+1.
> Equip {2}

---

### C086
**Drowned Rusalka** {U} — Creature — Spirit 1/1
> {U}, Sacrifice a creature: Discard a card, then draw a card.

The engine says it looks for: `death-trigger`, `tokens`, `graveyard-ability`

**P086a** — for `tokens` the engine would bring:
**Whispering Wizard** {3}{U} — Creature — Human Wizard 3/2
> Whenever you cast a noncreature spell, create a 1/1 white Spirit creature token with flying. This ability triggers only once each turn.

**P086b** — for `tokens` the engine would bring:
**Ulamog's Dreadsire** {10} — Creature — Eldrazi 10/10
> Vigilance
> Ward—Sacrifice a permanent with mana value 1 or greater.
> {T}: Create a 10/10 colorless Eldrazi creature token.

**P086c** — for `graveyard-ability` the engine would bring:
**Uro, Titan of Nature's Wrath** {1}{G}{U} — Legendary Creature — Elder Giant 6/6
> When Uro enters, sacrifice it unless it escaped.
> Whenever Uro enters or attacks, you gain 3 life and draw a card, then you may put a land card from your hand onto the battlefield.
> Escape—{G}{G}{U}{U}, Exile five other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

**P086d** — for `graveyard-ability` the engine would bring:
**Fervent Denial** {3}{U}{U} — Instant
> Counter target spell.
> Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P086e** — for `death-trigger` the engine would bring:
**Ithilien Kingfisher** {2}{U} — Creature — Bird 2/1
> Flying
> When this creature dies, draw a card.

**P086f** — for `death-trigger` the engine would bring:
**Mysterio, Master of Illusion** {3}{U} — Legendary Creature — Human Villain 3/3
> When Mysterio enters, create a 3/3 blue Illusion Villain creature token for each nontoken Villain you control. Exile those tokens when Mysterio leaves the battlefield.

---

### C087
**Ellywick Tumblestrum** {2}{G}{G} — Legendary Planeswalker — Ellywick
> +1: Venture into the dungeon. (Enter the first room or advance to the next room.)
> −2: Look at the top six cards of your library. You may reveal a creature card from among them and put it into your hand. If it's legendary, you gain 3 life. Put the rest on the bottom of your library in a random order.
> −7: You get an emblem with "Creatures you control have trample and haste and get +2/+2 for each differently named dungeon you've completed."

The engine says it looks for: `venture`

**P087a** — for `venture` the engine would bring:
**Intrepid Outlander** {1}{G} — Creature — Orc Ranger 2/3
> Reach
> Pack tactics — Whenever this creature attacks, if you attacked with creatures with total power 6 or greater this combat, venture into the dungeon. (Enter the first room or advance to the next room.)

**P087b** — for `venture` the engine would bring:
**Find the Path** {2}{G} — Enchantment — Aura
> Enchant land
> When this Aura enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> Enchanted land has "{T}: Add {G}{G}."

---

### C088
**Evelyn, the Covetous** {2}{U/B}{B}{B/R} — Legendary Creature — Vampire Rogue 2/5
> Flash
> Whenever Evelyn or another Vampire you control enters, exile the top card of each player's library with a collection counter on it.
> Once each turn, you may play a card from exile with a collection counter on it if it was exiled by an ability you controlled, and you may spend mana as though it were mana of any color to cast it.

The engine says it looks for: `tribe-vampire`, `cast-from-exile`

**P088a** — for `cast-from-exile` the engine would bring:
**Kellan Joins Up** {G}{W}{U} — Legendary Enchantment
> When Kellan Joins Up enters, you may exile a nonland card with mana value 3 or less from your hand. If you do, it becomes plotted. (You may cast it as a sorcery on a later turn without paying its mana cost.)
> Whenever a legendary creature you control enters, put a +1/+1 counter on each creature you control.

**P088b** — for `cast-from-exile` the engine would bring:
**Flame On!** {4}{R} — Sorcery
> Put X +1/+1 counters on target creature, where X is the number of noncreature, nonland cards in your graveyard. It gains flying until end of turn.
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

**P088c** — for `tribe-vampire` the engine would bring:
**Bloodline Pretender** {3} — Artifact Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> As this creature enters, choose a creature type.
> Whenever another creature you control of the chosen type enters, put a +1/+1 counter on this creature.

**P088d** — for `tribe-vampire` the engine would bring:
**Bleak Coven Vampires** {3}{B}{B} — Creature — Vampire Warrior 4/3
> Metalcraft — When this creature enters, if you control three or more artifacts, target player loses 4 life and you gain 4 life.

---

### C089
**Cauldron of Souls** {5} — Artifact
> {T}: Choose any number of target creatures. Each of those creatures gains persist until end of turn. (When it dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

The engine says it looks for: `death-trigger`, `sac-outlet`

**P089a** — for `sac-outlet` the engine would bring:
**Flesh Allergy** {2}{B}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Destroy target creature. Its controller loses life equal to the number of creatures that died this turn.

**P089b** — for `sac-outlet` the engine would bring:
**My Precious // Allure of Power** {3} // {1}{B} — Legendary Artifact — Equipment // Instant — Adventure
> Equipped creature has hexproof and can't be blocked.
> Equip—{2}, Pay 2 life. // As an additional cost to cast this spell, sacrifice a creature.
> Draw two cards.

**P089c** — for `death-trigger` the engine would bring:
**Celestial Gatekeeper** {3}{W}{W} — Creature — Bird Cleric 2/2
> Flying
> When this creature dies, exile it, then return up to two target Bird and/or Cleric permanent cards from your graveyard to the battlefield.

**P089d** — for `death-trigger` the engine would bring:
**Klingon Strike Force** {3}{R}{R} — Creature — Klingon Warrior 5/5
> Trample (This creature can deal excess combat damage to the player it's attacking.)
> Haste (This creature can attack and {T} as soon as it comes under your control.)
> When this creature dies, it deals 2 damage to each opponent.

---

### C090
**Demon of Dark Schemes** {3}{B}{B}{B} — Creature — Demon 5/5
> Flying
> When this creature enters, all other creatures get -2/-2 until end of turn.
> Whenever another creature dies, you get {E} (an energy counter).
> {2}{B}, Pay {E}{E}{E}{E}: Put target creature card from a graveyard onto the battlefield tapped under your control.

The engine says it looks for: `energy`, `tokens`

**P090a** — for `energy` the engine would bring:
**Die Young** {1}{B} — Sorcery
> Choose target creature. You get {E}{E} (two energy counters), then you may pay any amount of {E}. The creature gets -1/-1 until end of turn for each {E} paid this way.

**P090b** — for `energy` the engine would bring:
**Deadlock Trap** {3} — Artifact
> This artifact enters tapped.
> When this artifact enters, you get {E}{E} (two energy counters).
> {T}, Pay {E}: Tap target creature or planeswalker. Its activated abilities can't be activated this turn.

**P090c** — for `tokens` the engine would bring:
**Deathknell Berserker** {1}{B} — Creature — Elf Berserker 2/2
> When this creature dies, if its power was 3 or greater, create a 2/2 black Zombie Berserker creature token.

**P090d** — for `tokens` the engine would bring:
**Mindless Conscription** {2}{B} — Enchantment
> When this enchantment enters and whenever you draw your third card each turn, amass Zombies 3. (Put three +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

---

### C091
**Skirsdag High Priest** {1}{B} — Creature — Human Cleric 1/2
> Morbid — {T}, Tap two untapped creatures you control: Create a 5/5 black Demon creature token with flying. Activate only if a creature died this turn.

The engine says it looks for: `sac-outlet`

**P091a** — for `sac-outlet` the engine would bring:
**Cirith Ungol Patrol** {4}{B} — Creature — Orc Soldier 4/5
> {1}, {T}, Sacrifice another creature: Draw a card, then create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P091b** — for `sac-outlet` the engine would bring:
**Tomb Tyrant** {3}{B} — Creature — Zombie Noble 3/3
> Other Zombies you control get +1/+1.
> {2}{B}, {T}, Sacrifice a creature: Return a Zombie creature card at random from your graveyard to the battlefield. Activate only during your turn and only if there are at least three Zombie creature cards in your graveyard.

---

### C092
**Ahn-Crop Invader** {2}{R} — Creature — Zombie Minotaur Warrior 2/2
> During your turn, this creature has first strike.
> {1}, Sacrifice another creature: This creature gets +2/+0 until end of turn.

The engine says it looks for: `death-trigger`, `tokens`

**P092a** — for `death-trigger` the engine would bring:
**Magic Pot** {3} — Artifact Creature — Goblin Construct 1/4
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> {2}, {T}: Exile target card from a graveyard.

**P092b** — for `death-trigger` the engine would bring:
**Electro, Assaulting Battery** {1}{R}{R} — Legendary Creature — Human Villain 2/3
> Flying
> You don't lose unspent red mana as steps and phases end.
> Whenever you cast an instant or sorcery spell, add {R}.
> When Electro leaves the battlefield, you may pay {X}. When you do, he deals X damage to target player.

**P092c** — for `tokens` the engine would bring:
**Old Hob, Alleycat Blues** {4}{R} — Legendary Creature — Cat Mutant Rebel 4/4
> At the beginning of combat on your turn, create a 2/2 red Mutant creature token. It gains haste until end of turn. Destroy it at the beginning of the next end step.
> {1}{W}: Target attacking creature token gains indestructible until end of turn.

**P092d** — for `tokens` the engine would bring:
**Kindle the Inner Flame** {3}{R} — Kindred Sorcery — Elemental
> Create a token that's a copy of target creature you control, except it has haste and "At the beginning of the end step, sacrifice this token."
> Flashback—{1}{R}, Behold three Elementals. (You may cast this card from your graveyard for its flashback cost. Then exile it. To behold an Elemental, choose an Elemental you control or reveal an Elemental card from your hand.)

---

### C093
**Jenny Flint** {1}{U}{R} — Legendary Creature — Human Detective 2/2
> Partner with Madame Vastra
> First strike
> Training (Whenever this creature attacks with another creature with greater power, put a +1/+1 counter on this creature.)
> Whenever you sacrifice a Clue or Food, put a +1/+1 counter on another target creature you control.

The engine says it looks for: `card:Madame_Vastra`, `food`, `clues`

**P093a** — for `clues` the engine would bring:
**Knowledge Seeker** {1}{U} — Creature — Fox Spirit 2/1
> Vigilance
> Whenever you draw your second card each turn, put a +1/+1 counter on this creature.
> When this creature dies, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P093b** — for `clues` the engine would bring:
**Hotshot Investigators** {5}{U} — Creature — Vedalken Detective 4/4
> When this creature enters, return up to one other target creature to its owner's hand. If you controlled it, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P093c** — for `food` the engine would bring:
**Hot Dog Cart** {3} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {T}: Add one mana of any color.

**P093d** — for `food` the engine would bring:
**Madame Vastra** {2}{G}{U} — Legendary Creature — Lizard Detective 3/3
> Partner with Jenny Flint (When this creature enters, target player may put Jenny Flint into their hand from their library, then shuffle.)
> Madame Vastra must be blocked if able.
> Whenever a creature dealt damage by Madame Vastra this turn dies, create a Clue token and a Food token.

**P093e** — for `card:Madame_Vastra` the engine would bring:
**Madame Vastra** {2}{G}{U} — Legendary Creature — Lizard Detective 3/3
> Partner with Jenny Flint (When this creature enters, target player may put Jenny Flint into their hand from their library, then shuffle.)
> Madame Vastra must be blocked if able.
> Whenever a creature dealt damage by Madame Vastra this turn dies, create a Clue token and a Food token.

---

### C094
**Pterodon Knight** {3}{W} — Creature — Human Knight 3/3
> This creature has flying as long as you control a Dinosaur.

The engine says it looks for: `tribe-dinosaur`

**P094a** — for `tribe-dinosaur` the engine would bring:
**Raptor Companion** {1}{W} — Creature — Dinosaur 3/1
> 

**P094b** — for `tribe-dinosaur` the engine would bring:
**Amorphous Axe** {2} — Artifact — Equipment
> Equipped creature gets +3/+0 and is every creature type.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

---

### C095
**Daemogoth Woe-Eater** {1}{B}{B/G}{G} — Creature — Demon 7/6
> At the beginning of your upkeep, sacrifice a creature.
> When you sacrifice this creature, each opponent discards a card, you draw a card, and you gain 2 life.

The engine says it looks for: `tokens`, `death-trigger`

**P095a** — for `death-trigger` the engine would bring:
**Perilous Myr** {2} — Artifact Creature — Phyrexian Myr 1/1
> When this creature dies, it deals 2 damage to any target.

**P095b** — for `death-trigger` the engine would bring:
**Deadbridge Shaman** {2}{B} — Creature — Elf Shaman 3/1
> When this creature dies, target opponent discards a card.

**P095c** — for `tokens` the engine would bring:
**Slayer's Plate** {3} — Artifact — Equipment
> Equipped creature gets +4/+2.
> Whenever equipped creature dies, if it was a Human, create a 1/1 white Spirit creature token with flying.
> Equip {3}

**P095d** — for `tokens` the engine would bring:
**Drey Keeper** {3}{B}{G} — Creature — Elf Druid 2/2
> When this creature enters, create two 1/1 green Squirrel creature tokens.
> {3}{B}: Squirrels you control get +1/+0 and gain menace until end of turn.

---

### C096
**Dread Defiler** {6}{B} — Creature — Eldrazi 6/8
> Devoid (This card has no color.)
> {3}{C}, Exile a creature card from your graveyard: Target opponent loses life equal to the exiled card's power. ({C} represents colorless mana.)

The engine says it looks for: `graveyard`, `colorless-mana`, `mill`, `discard`

**P096a** — for `mill` the engine would bring:
**Codex Shredder** {1} — Artifact
> {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> {5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

**P096b** — for `mill` the engine would bring:
**Egon, God of Death // Throne of Death** {2}{B} — Legendary Creature — God // Legendary Artifact 6/6
> Deathtouch
> At the beginning of your upkeep, exile two cards from your graveyard. If you can't, sacrifice Egon and draw a card. // At the beginning of your upkeep, mill a card.
> {2}{B}, {T}, Exile a creature card from your graveyard: Draw a card.

**P096c** — for `discard` the engine would bring:
**Ridged Kusite** {B} — Creature — Horror Spellshaper 1/1
> {1}{B}, {T}, Discard a card: Target creature gets +1/+0 and gains first strike until end of turn.

**P096d** — for `discard` the engine would bring:
**Masticore** {4} — Artifact Creature — Masticore 4/4
> At the beginning of your upkeep, sacrifice this creature unless you discard a card.
> {2}: This creature deals 1 damage to target creature.
> {2}: Regenerate this creature.

**P096e** — for `colorless-mana` the engine would bring:
**Transmogrant Altar** {3} — Artifact
> {B}, {T}, Sacrifice a creature: Add {C}{C}{C}.
> {2}, {T}, Sacrifice a creature: Create a 3/3 colorless Zombie artifact creature token. Activate only as a sorcery.

**P096f** — for `colorless-mana` the engine would bring:
**Warden of Geometries** {4} — Creature — Eldrazi Drone 2/3
> Vigilance
> {T}: Add {C}. ({C} represents colorless mana.)

---

### C097
**Slith Predator** {G}{G} — Creature — Slith 1/1
> Trample
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

The engine says it looks for: `evasion-granting`

**P097a** — for `evasion-granting` the engine would bring:
**Akroma's Memorial** {7} — Legendary Artifact
> Creatures you control have flying, first strike, vigilance, trample, haste, and protection from black and from red.

**P097b** — for `evasion-granting` the engine would bring:
**Mechanical Glider** {1} — Artifact — Equipment
> When this Equipment enters, attach it to target creature you control.
> Equipped creature has flying. (It can't be blocked except by creatures with flying or reach.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C098
**Live or Die** {3}{B}{B} — Instant
> Choose one —
> • Return target creature card from your graveyard to the battlefield.
> • Destroy target creature.

The engine says it looks for: `mill`, `discard`

**P098a** — for `discard` the engine would bring:
**Necromancer's Familiar** {3}{B} — Creature — Bird Spirit 3/1
> Flying
> Hellbent — This creature has lifelink as long as you have no cards in hand.
> {B}, Discard a card: This creature gains indestructible until end of turn. Tap it.

**P098b** — for `discard` the engine would bring:
**Racers' Scoreboard** {4} — Artifact
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> When this artifact enters, draw two cards, then discard a card.
> Max speed — Spells you cast cost {1} less to cast.

**P098c** — for `mill` the engine would bring:
**Cemetery Tampering** {2}{B} — Enchantment
> Hideaway 5 (When this enchantment enters, look at the top five cards of your library, exile one face down, then put the rest on the bottom in a random order.)
> At the beginning of your upkeep, you may mill three cards. Then if there are twenty or more cards in your graveyard, you may play the exiled card without paying its mana cost.

**P098d** — for `mill` the engine would bring:
**Wondrous Crucible** {7} — Artifact
> Permanents you control have ward {2}.
> At the beginning of your end step, mill two cards, then exile a nonland card at random from your graveyard. Copy it. You may cast the copy without paying its mana cost. (A copy of a permanent spell becomes a token.)

---

### C099
**Depth Defiler** {3}{U}{U} — Creature — Eldrazi 3/5
> Devoid (This card has no color.)
> Kicker {C} (You may pay an additional {C} as you cast this spell.)
> When you cast this spell, choose one. If it was kicked, choose both instead.
> • Return target creature to its owner's hand.
> • Target player draws two cards, then discards a card.

The engine says it looks for: `colorless-mana`

**P099a** — for `colorless-mana` the engine would bring:
**Magus Lucea Kane** {1}{G}{U}{R} — Legendary Creature — Human Tyranid Wizard 1/1
> Spiritual Leader — At the beginning of combat on your turn, put a +1/+1 counter on target creature.
> Psychic Stimulus — {T}: Add {C}{C}. When you next cast a spell with {X} in its mana cost or activate an ability with {X} in its activation cost this turn, copy that spell or ability. You may choose new targets for the copy. (A copy of a permanent spell becomes a token.)

**P099b** — for `colorless-mana` the engine would bring:
**Warden of Geometries** {4} — Creature — Eldrazi Drone 2/3
> Vigilance
> {T}: Add {C}. ({C} represents colorless mana.)

---

### C100
**Kambal, Profiteering Mayor** {1}{W}{B} — Legendary Creature — Human Advisor 2/4
> Whenever one or more tokens your opponents control enter, for each of them, create a tapped token that's a copy of it. This ability triggers only once each turn.
> Whenever one or more tokens you control enter, each opponent loses 1 life and you gain 1 life.

The engine says it looks for: `tokens`

**P100a** — for `tokens` the engine would bring:
**Supply Caravan** {4}{W} — Creature — Camel 3/5
> When this creature enters, if you control a tapped creature, create a 1/1 white Warrior creature token with vigilance.

**P100b** — for `tokens` the engine would bring:
**Path to Redemption** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't attack or block.
> {5}, Sacrifice this Aura: Exile enchanted creature. Create a 1/1 white Ally creature token. Activate only during your turn.

---

### C101
**Viridian Joiner** {2}{G} — Creature — Elf Druid 1/2
> {T}: Add an amount of {G} equal to this creature's power.

The engine says it looks for: `buff`, `mana-sink`

**P101a** — for `buff` the engine would bring:
**C.A.M.P.** {3} — Artifact — Fortification
> Whenever fortified land is tapped for mana, put a +1/+1 counter on target creature you control. If that creature shares a color with the mana that land produced, create a Junk token. (It's an artifact with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")
> Fortify {3} ({3}: Attach to target land you control. Fortify only as a sorcery.)

**P101b** — for `buff` the engine would bring:
**Novel Nunchaku** {2}{G} — Artifact — Equipment
> When this Equipment enters, attach it to target creature you control. When you do, equipped creature fights up to one target creature an opponent controls. (Each deals damage equal to its power to the other.)
> Equipped creature gets +1/+1 and has trample.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P101c** — for `mana-sink` the engine would bring:
**Gran Pulse Ochu** {G} — Creature — Plant Beast 1/1
> Deathtouch
> {8}: Until end of turn, this creature gets +1/+1 for each permanent card in your graveyard.

**P101d** — for `mana-sink` the engine would bring:
**Entrancing Lyre** {3} — Artifact
> You may choose not to untap this artifact during your untap step.
> {X}, {T}: Tap target creature with power X or less. It doesn't untap during its controller's untap step for as long as this artifact remains tapped.

---

### C102
**Shilgengar, Sire of Famine** {3}{B}{B} — Legendary Creature — Elder Demon 6/6
> Flying
> Sacrifice another creature: Create a Blood token. If you sacrificed an Angel this way, create a number of Blood tokens equal to its toughness instead.
> {W/B}{W/B}{W/B}, Sacrifice six Blood tokens: Return each creature card from your graveyard to the battlefield with a finality counter on it. Those creatures are Vampires in addition to their other types.

The engine says it looks for: `death-trigger`, `tokens`, `tribe-angel`

**P102a** — for `death-trigger` the engine would bring:
**Conclave Cavalier** {G}{G}{W}{W} — Creature — Centaur Knight 4/4
> Vigilance
> When this creature dies, create two 2/2 green and white Elf Knight creature tokens with vigilance.

**P102b** — for `death-trigger` the engine would bring:
**Undying Beast** {3}{B} — Creature — Beast 3/2
> When this creature dies, put it on top of its owner's library.

**P102c** — for `tokens` the engine would bring:
**Thraben Doomsayer** {1}{W}{W} — Creature — Human Cleric 2/2
> {T}: Create a 1/1 white Human creature token.
> Fateful hour — As long as you have 5 or less life, other creatures you control get +2/+2.

**P102d** — for `tokens` the engine would bring:
**Nomads' Assembly** {4}{W}{W} — Sorcery
> Create a 1/1 white Kor Soldier creature token for each creature you control.
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

**P102e** — for `tribe-angel` the engine would bring:
**Flock Impostor** {2}{W} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> Flash
> Flying
> When this creature enters, return up to one other target creature you control to its owner's hand.

**P102f** — for `tribe-angel` the engine would bring:
**Sigarda, Heron's Grace** {3}{G}{W} — Legendary Creature — Angel 4/5
> Flying
> You and Humans you control have hexproof.
> {2}, Exile a card from your graveyard: Create a 1/1 white Human Soldier creature token.

---

### C103
**Lambholt Elder // Silverpelt Werewolf** {2}{G} — Creature — Human Werewolf // Creature — Werewolf 1/2
> At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Whenever this creature deals combat damage to a player, draw a card.
> At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

The engine says it looks for: `evasion-granting`

**P103a** — for `evasion-granting` the engine would bring:
**Medic's Kitesail** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has flying and "Whenever this creature attacks, you gain 1 life."
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P103b** — for `evasion-granting` the engine would bring:
**Driven // Despair** {1}{G} // {1}{B} — Sorcery // Sorcery
> Until end of turn, creatures you control gain trample and "Whenever this creature deals combat damage to a player, draw a card." // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Until end of turn, creatures you control gain menace and "Whenever this creature deals combat damage to a player, that player discards a card."

---

### C104
**Razorfield Ripper** {2}{W} — Artifact Creature — Equipment Rhino 3/3
> Whenever this creature or equipped creature attacks, you get {E} (an energy counter), then it gets +X/+X until end of turn, where X is the amount of {E} you have.
> Reconfigure—Pay {2} or {E}{E}{E}. (Pay {2} or {E}{E}{E}: Attach to target creature you control; or unattach from a creature. Reconfigure only as a sorcery. While attached, this isn't a creature.)

The engine says it looks for: `energy`

**P104a** — for `energy` the engine would bring:
**Reservoir Walker** {5} — Artifact Creature — Construct 3/3
> When this creature enters, you gain 3 life and get {E}{E}{E} (three energy counters).

**P104b** — for `energy` the engine would bring:
**Aetherstorm Roc** {2}{W}{W} — Creature — Bird 3/3
> Flying
> Whenever this creature or another creature you control enters, you get {E} (an energy counter).
> Whenever this creature attacks, you may pay {E}{E}. If you do, put a +1/+1 counter on it and tap up to one target creature defending player controls.

---

### C105
**Kilo, Apogee Mind** {U}{R}{W} — Legendary Artifact Creature — Robot Artificer 3/3
> Haste
> Whenever Kilo becomes tapped, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`, `tap-ability`

**P105a** — for `tap-ability` the engine would bring:
**Endrider Catalyzer** {1}{R} — Creature — Human Warrior 3/1
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — {T}: Add {R}{R}.

**P105b** — for `tap-ability` the engine would bring:
**Rakdos Ickspitter** {1}{B}{R} — Creature — Thrull 1/1
> {T}: This creature deals 1 damage to target creature and that creature's controller loses 1 life.

**P105c** — for `counters` the engine would bring:
**Simic Manipulator** {1}{U}{U} — Creature — Mutant Wizard 0/1
> Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
> {T}, Remove one or more +1/+1 counters from this creature: Gain control of target creature with power less than or equal to the number of +1/+1 counters removed this way.

**P105d** — for `counters` the engine would bring:
**Arcbound Prototype** {1}{W} — Artifact Creature — Assembly-Worker 0/0
> Modular 2 (This creature enters with two +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

---

### C106
**Fangren Marauder** {5}{G} — Creature — Beast 5/5
> Whenever an artifact is put into a graveyard from the battlefield, you may gain 5 life.

The engine says it looks for: `artifacts`, `food`, `has:card+treasure|food|clues`

**P106a** — for `food` the engine would bring:
**Rocco, Street Chef** {R}{G}{W} — Legendary Creature — Elf Druid 2/4
> At the beginning of your end step, each player exiles the top card of their library. Until your next end step, each player may play the card they exiled this way.
> Whenever a player plays a land from exile or casts a spell from exile, you put a +1/+1 counter on target creature and create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P106b** — for `food` the engine would bring:
**Stew the Coneys** {2}{G} — Instant
> Target creature you control deals damage equal to its power to target creature you don't control. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P106c** — for `artifacts` the engine would bring:
**Darksteel Myr** {3} — Artifact Creature — Myr 0/1
> Indestructible (Damage and effects that say "destroy" don't destroy this creature. If its toughness is 0 or less, it still dies.)

**P106d** — for `artifacts` the engine would bring:
**Everything Pizza** {2} — Artifact — Food
> When this artifact enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}{W}{U}{B}{R}{G}, {T}, Sacrifice this artifact: Target player gains 3 life and draws a card. Each of your opponents discards a card. This artifact deals 3 damage to any target. Put three +1/+1 counters on up to one target creature.

**P106e** — for `has:card+treasure|food|clues` the engine would bring:
**Prized Statue** {2} — Artifact
> When this artifact enters or is put into a graveyard from the battlefield, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P106f** — for `has:card+treasure|food|clues` the engine would bring:
**Guac & Marshmallow Pizza** {G} — Artifact — Food
> Flash
> When this artifact enters, target creature gets +2/+2 until end of turn. Untap it.
> {2}, {T}, Sacrifice this artifact: You gain 3 life.

---

### C107
**Kitsune Ace** {1}{W} — Creature — Fox Pilot 2/2
> Whenever a Vehicle you control attacks, choose one —
> • That Vehicle gains first strike until end of turn.
> • Untap this creature.

The engine says it looks for: `vehicles`

**P107a** — for `vehicles` the engine would bring:
**Ballista Charger** {5} — Artifact — Vehicle 6/6
> Whenever this Vehicle attacks, it deals 1 damage to any target.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P107b** — for `vehicles` the engine would bring:
**TARDIS** {2} — Artifact — Vehicle 2/4
> Flying
> Whenever this Vehicle attacks, if you control a Time Lord, the next spell you cast this turn has cascade and you may planeswalk.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C108
**Glissa's Retriever** {5}{G} — Creature — Phyrexian Beast 6/6
> Haste, toxic 3 (Players dealt combat damage by this creature also get three poison counters.)
> This creature can't be blocked by creatures with power 2 or less.
> Corrupted — When this creature dies, exile it. When you do, return up to X target cards from your graveyard to your hand, where X is the number of opponents who have three or more poison counters.

The engine says it looks for: `sac-outlet`, `poison`

**P108a** — for `poison` the engine would bring:
**Glistener Elf** {G} — Creature — Phyrexian Elf Warrior 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P108b** — for `poison` the engine would bring:
**Mycosynth Fiend** {2}{G} — Creature — Phyrexian Horror 2/2
> This creature gets +1/+1 for each poison counter your opponents have.

**P108c** — for `sac-outlet` the engine would bring:
**Bubbling Cauldron** {2} — Artifact
> {1}, {T}, Sacrifice a creature: You gain 4 life.
> {1}, {T}, Sacrifice a creature named Festering Newt: Each opponent loses 4 life. You gain life equal to the life lost this way.

**P108d** — for `sac-outlet` the engine would bring:
**Prossh, Skyraider of Kher** {3}{B}{R}{G} — Legendary Creature — Dragon 5/5
> When you cast this spell, create X 0/1 red Kobold creature tokens named Kobolds of Kher Keep, where X is the amount of mana spent to cast it.
> Flying
> Sacrifice another creature: Prossh gets +1/+0 until end of turn.

---

### C109
**Teshar, Ancestor's Apostle** {3}{W} — Legendary Creature — Bird Cleric 2/2
> Flying
> Whenever you cast a historic spell, return target creature card with mana value 3 or less from your graveyard to the battlefield. (Artifacts, legendaries, and Sagas are historic.)

The engine says it looks for: `artifacts`, `graveyard`, `discard`, `mill`

**P109a** — for `mill` the engine would bring:
**Mole Module** {5} — Artifact — Vehicle 6/6
> Menace
> Whenever this Vehicle deals combat damage to a player, mill four cards. You may put a permanent card from among them onto the battlefield.
> Crew 2

**P109b** — for `mill` the engine would bring:
**Millikin** {2} — Artifact Creature — Construct 0/1
> {T}, Mill a card: Add {C}. (Activate only as an instant. To mill a card, put the top card of your library into your graveyard.)

**P109c** — for `artifacts` the engine would bring:
**Haunted Screen** {3} — Artifact
> {T}: Add {W} or {B}.
> {T}, Pay 1 life: Add {G}, {U}, or {R}.
> {7}: Put seven +1/+1 counters on this artifact. It becomes a 0/0 Spirit creature in addition to its other types. Activate only once.

**P109d** — for `artifacts` the engine would bring:
**Hero's Blade** {2} — Artifact — Equipment
> Equipped creature gets +3/+2.
> Whenever a legendary creature you control enters, you may attach this Equipment to it.
> Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

**P109e** — for `discard` the engine would bring:
**Murmuring Volume** {3} — Artifact — Book
> {T}: Add one mana of any color.
> {2}, {T}, Discard a card: Draw a card.

**P109f** — for `discard` the engine would bring:
**The Restoration of Eiganjo // Architect of Restoration** {2}{W} — Enchantment — Saga // Enchantment Creature — Fox Monk
> (As this Saga enters and after your draw step, add a lore counter.)
> I — Search your library for a basic Plains card, reveal it, put it into your hand, then shuffle.
> II — You may discard a card. When you do, return target permanent card with mana value 2 or less from your graveyard to the battlefield tapped.
> III — Exile this Saga, then return it to the battlefield transformed under your control. // Vigilance
> Whenever this creature attacks or blocks, create a 1/1 colorless Spirit creature token.

---

### C110
**Desecrated Tomb** {3} — Artifact
> Whenever one or more creature cards leave your graveyard, create a 1/1 black Bat creature token with flying.

The engine says it looks for: `graveyard`, `reanimation`, `graveyard-ability`, `mill`

**P110a** — for `reanimation` the engine would bring:
**Obsessive Stitcher** {1}{U}{B} — Creature — Human Wizard 0/3
> {T}: Draw a card, then discard a card.
> {2}{U}{B}, {T}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield.

**P110b** — for `reanimation` the engine would bring:
**Timely Hordemate** {3}{W} — Creature — Human Warrior 3/2
> Raid — When this creature enters, if you attacked this turn, return target creature card with mana value 2 or less from your graveyard to the battlefield.

**P110c** — for `graveyard` the engine would bring:
**Prophetic Ravings** {R} — Enchantment — Aura
> Enchant creature
> Enchanted creature has haste and "{T}, Discard a card: Draw a card."

**P110d** — for `graveyard` the engine would bring:
**Way of the Cryomancer** {2}{U} — Legendary Enchantment
> When Way of the Cryomancer enters, empower Jace 5. (Put five loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
> Planeswalkers you control have "[−3]: When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy."

**P110e** — for `graveyard-ability` the engine would bring:
**Scorching Missile** {3}{R} — Sorcery
> Scorching Missile deals 4 damage to target player or planeswalker.
> Flashback {9}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P110f** — for `graveyard-ability` the engine would bring:
**Covetous Castaway // Ghostly Castigator** {1}{U} — Creature — Human // Creature — Spirit 1/3
> When this creature dies, mill three cards. (Put the top three cards of your library into your graveyard.)
> Disturb {3}{U}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> When this creature enters, you may shuffle up to three target cards from your graveyard into your library.
> If Ghostly Castigator would be put into a graveyard from anywhere, exile it instead.

---

### C111
**Danitha, New Benalia's Light** {1}{G}{W} — Legendary Creature — Human Knight 2/2
> Vigilance, trample, lifelink
> Once during each of your turns, you may cast an Aura or Equipment spell from your graveyard.

The engine says it looks for: `graveyard`, `equipment`, `auras`, `mill`

**P111a** — for `auras` the engine would bring:
**Canopy Cover** {1}{G} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't be blocked except by creatures with flying or reach.
> Enchanted creature can't be the target of spells or abilities your opponents control.

**P111b** — for `auras` the engine would bring:
**Spider Umbra** {G} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has reach. (It can block creatures with flying.)
> Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

**P111c** — for `equipment` the engine would bring:
**Cultist's Staff** {2} — Artifact — Equipment
> Equipped creature gets +2/+2.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P111d** — for `equipment` the engine would bring:
**Heart-Piercer Bow** {2} — Artifact — Equipment
> Whenever equipped creature attacks, this Equipment deals 1 damage to target creature defending player controls.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P111e** — for `graveyard` the engine would bring:
**Fear of Surveillance** {1}{W} — Enchantment Creature — Nightmare 2/2
> Vigilance
> Whenever this creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P111f** — for `graveyard` the engine would bring:
**Obelisk of Alara** {6} — Artifact
> {1}{W}, {T}: You gain 5 life.
> {1}{U}, {T}: Draw a card, then discard a card.
> {1}{B}, {T}: Target creature gets -2/-2 until end of turn.
> {1}{R}, {T}: This artifact deals 3 damage to target player or planeswalker.
> {1}{G}, {T}: Target creature gets +4/+4 until end of turn.

---

### C112
**Gandalf the White** {3}{W}{W} — Legendary Creature — Avatar Wizard 4/5
> Flash
> You may cast legendary spells and artifact spells as though they had flash.
> If a legendary permanent or an artifact entering or leaving the battlefield causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.

The engine says it looks for: `artifacts`, `etb`

**P112a** — for `artifacts` the engine would bring:
**Myr Kinsmith** {4} — Artifact Creature — Myr 3/1
> When this creature enters, you may search your library for a Myr card, reveal it, put it into your hand, then shuffle.

**P112b** — for `artifacts` the engine would bring:
**Dragon Throne of Tarkir** {4} — Legendary Artifact — Equipment
> Equipped creature has defender and "{2}, {T}: Other creatures you control gain trample and get +X/+X until end of turn, where X is this creature's power."
> Equip {3}

**P112c** — for `etb` the engine would bring:
**Circuit Mender** {3} — Artifact Creature — Insect 2/3
> When this creature enters, you gain 2 life.
> When this creature leaves the battlefield, draw a card.

**P112d** — for `etb` the engine would bring:
**Mechanized Ninja Cavalry** {1}{R/W} — Artifact Creature — Robot Ninja 1/1
> When this creature enters, create a 1/1 colorless Robot artifact creature token.

---

### C113
**Georgiou, Terran Emperor** {4}{B}{B} — Legendary Creature — Human Rogue Noble 4/6
> You don't lose the game for having 0 or less life.
> At the beginning of your end step, you lose 3 life and draw a card. Then if your life total is 0 or less, create ten 1/1 red Officer creature tokens.

The engine says it looks for: `lifegain`

**P113a** — for `lifegain` the engine would bring:
**Evereth, Viceroy of Plunder** {2}{B} — Legendary Creature — Vampire Soldier 2/2
> Flying
> Sacrifice another creature or artifact: Put a +1/+1 counter on Evereth. If the sacrificed permanent was a Treasure, Evereth gains lifelink until end of turn. Activate only as a sorcery.
> When Evereth dies, you may pay {1}{B/R}. When you do, Evereth deals damage equal to its power to each opponent.

**P113b** — for `lifegain` the engine would bring:
**Blessed Ghoul** {W/B} — Creature — Zombie Cleric 1/1
> Lifelink
> {2}{W/B}: Return this card from your graveyard to your hand.

---

### C114
**Dollhouse of Horrors** {5} — Artifact
> {1}, {T}, Exile a creature card from your graveyard: Create a token that's a copy of the exiled card, except it's a 0/0 Construct artifact in addition to its other types and it has "This token gets +1/+1 for each Construct you control." It gains haste until end of turn. Activate only as a sorcery.

The engine says it looks for: `graveyard`, `mill`, `discard`, `tribe-construct`

**P114a** — for `discard` the engine would bring:
**Hazoret's Monument** {3} — Legendary Artifact
> Red creature spells you cast cost {1} less to cast.
> Whenever you cast a creature spell, you may discard a card. If you do, draw a card.

**P114b** — for `discard` the engine would bring:
**Research Assistant** {1}{U} — Creature — Human Wizard 1/3
> {3}{U}, {T}: Draw a card, then discard a card.

**P114c** — for `tribe-construct` the engine would bring:
**Magic Pot** {3} — Artifact Creature — Goblin Construct 1/4
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> {2}, {T}: Exile target card from a graveyard.

**P114d** — for `tribe-construct` the engine would bring:
**Cogwork Archivist** {6} — Artifact Creature — Construct 4/5
> Reach
> {2}, {T}: Put target card from a graveyard on the bottom of its owner's library.

**P114e** — for `graveyard` the engine would bring:
**Gorging Vulture** {2}{B} — Creature — Bird 2/2
> Flying
> When this creature enters, mill four cards. You gain 1 life for each creature card milled this way. (To mill four cards, put the top four cards of your library into your graveyard.)

**P114f** — for `graveyard` the engine would bring:
**Restless Bloodseeker // Bloodsoaked Reveler** {1}{B} — Creature — Vampire // Creature — Vampire 1/3
> At the beginning of your end step, if you gained life this turn, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Sacrifice two Blood tokens: Transform this creature. Activate only as a sorcery. // At the beginning of your end step, if you gained life this turn, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {4}{B}: Each opponent loses 2 life and you gain 2 life.

---

### C115
**Final Parting** {3}{B}{B} — Sorcery
> Search your library for two cards. Put one into your hand and the other into your graveyard. Then shuffle.

The engine says it looks for: `graveyard`, `graveyard-ability`, `reanimation`

**P115a** — for `reanimation` the engine would bring:
**Too Greedily, Too Deep** {5}{B}{R} — Sorcery
> Put target creature card from a graveyard onto the battlefield under your control. That creature deals damage equal to its power to each other creature.

**P115b** — for `reanimation` the engine would bring:
**Kardur's Vicious Return** {2}{B}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — You may sacrifice a creature. When you do, this Saga deals 3 damage to any target.
> II — Each player discards a card.
> III — Return target creature card from your graveyard to the battlefield. Put a +1/+1 counter on it. It gains haste until your next turn.

**P115c** — for `graveyard-ability` the engine would bring:
**Persistent Specimen** {B} — Creature — Skeleton 1/1
> {2}{B}: Return this card from your graveyard to the battlefield tapped.

**P115d** — for `graveyard-ability` the engine would bring:
**Shambling Shell** {1}{B}{G} — Creature — Plant Zombie 3/1
> Sacrifice this creature: Put a +1/+1 counter on target creature.
> Dredge 3 (If you would draw a card, you may mill three cards instead. If you do, return this card from your graveyard to your hand.)

**P115e** — for `graveyard` the engine would bring:
**Trespasser il-Vec** {2}{B} — Creature — Human Rogue 3/1
> Discard a card: This creature gains shadow until end of turn. (It can block or be blocked by only creatures with shadow.)

**P115f** — for `graveyard` the engine would bring:
**Fodder Tosser** {3} — Artifact
> {T}, Discard a card: This artifact deals 2 damage to target player or planeswalker.

---

### C116
**Nexus of Becoming** {6} — Artifact
> At the beginning of combat on your turn, draw a card. Then you may exile an artifact or creature card from your hand. If you do, create a token that's a copy of the exiled card, except it's a 3/3 Golem artifact creature in addition to its other types.

The engine says it looks for: `etb`

**P116a** — for `etb` the engine would bring:
**Master Skald** {4}{W} — Creature — Dwarf Warrior 4/4
> When this creature enters, you may exile a creature card from your graveyard. If you do, return target artifact or enchantment card from your graveyard to your hand.

**P116b** — for `etb` the engine would bring:
**Rakish Scoundrel** {2}{B}{G} — Creature — Elf Rogue 3/3
> Deathtouch
> When this creature enters or is turned face up, target creature gains indestructible until end of turn.
> Disguise {4}{B/G}{B/G} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

---

### C117
**Basilica Skullbomb** {1} — Artifact
> {1}, Sacrifice this artifact: Draw a card.
> {2}{W}, Sacrifice this artifact: Target creature you control gets +2/+2 and gains flying until end of turn. Draw a card. Activate only as a sorcery.

The engine says it looks for: `saboteur`

**P117a** — for `saboteur` the engine would bring:
**Snooping Page** {1}{W}{B} — Creature — Human Cleric 2/3
> Repartee — Whenever you cast an instant or sorcery spell that targets a creature, this creature can't be blocked this turn.
> Whenever this creature deals combat damage to a player, you draw a card and lose 1 life.

**P117b** — for `saboteur` the engine would bring:
**Jeskai Shrinekeeper** {2}{U}{R}{W} — Creature — Dragon 3/3
> Flying, haste
> Whenever this creature deals combat damage to a player, you gain 1 life and draw a card.

---

### C118
**Arclight Phoenix** {3}{R} — Creature — Phoenix 3/2
> Flying, haste
> At the beginning of combat on your turn, if you've cast three or more instant and sorcery spells this turn, return this card from your graveyard to the battlefield.

The engine says it looks for: `spells`, `discard`, `mill`, `second-spell`

**P118a** — for `spells` the engine would bring:
**Poison the Well** {2}{B/R}{B/R} — Sorcery
> Destroy target land. Poison the Well deals 2 damage to that land's controller.

**P118b** — for `spells` the engine would bring:
**Rush of Adrenaline** {R} — Instant
> Target creature gets +2/+1 and gains trample until end of turn.

**P118c** — for `discard` the engine would bring:
**Inti, Seneschal of the Sun** {1}{R} — Legendary Creature — Human Knight 2/2
> Whenever you attack, you may discard a card. When you do, put a +1/+1 counter on target attacking creature. It gains trample until end of turn.
> Whenever you discard one or more cards, exile the top card of your library. You may play that card until your next end step.

**P118d** — for `discard` the engine would bring:
**Subira, Tulzidi Caravanner** {2}{R} — Legendary Creature — Human Shaman 2/3
> Haste
> {1}: Another target creature with power 2 or less can't be blocked this turn.
> {1}{R}, {T}, Discard your hand: Until end of turn, whenever a creature you control with power 2 or less deals combat damage to a player, draw a card.

**P118e** — for `second-spell` the engine would bring:
**Cathartic Reunion** {1}{R} — Sorcery
> As an additional cost to cast this spell, discard two cards.
> Draw three cards.

**P118f** — for `second-spell` the engine would bring:
**Pedal to the Metal** {X}{R} — Instant
> Target creature gets +X/+0 and gains first strike until end of turn.

---

### C119
**Sludge Titan** {4}{B/G}{B/G} — Creature — Zombie Giant 6/6
> Trample
> Whenever this creature enters or attacks, mill five cards. You may put a creature card and/or a land card from among them into your hand.

The engine says it looks for: `graveyard-ability`

**P119a** — for `graveyard-ability` the engine would bring:
**Chainweb Aracnir** {G} — Creature — Spider 1/2
> Reach
> When this creature enters, it deals damage equal to its power to target creature with flying an opponent controls.
> Escape—{3}{G}{G}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
> This creature escapes with three +1/+1 counters on it.

**P119b** — for `graveyard-ability` the engine would bring:
**Deathless Knight** {B/G}{B/G}{B/G}{B/G} — Creature — Skeleton Knight 4/2
> Haste
> When you gain life for the first time each turn, return this card from your graveyard to your hand.

---

### C120
**Kill-Zone Acrobat** {2}{B} — Creature — Human Soldier 3/2
> Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, this creature gains flying until end of turn.

The engine says it looks for: `artifacts`, `tokens`, `death-trigger`

**P120a** — for `tokens` the engine would bring:
**Mardu Siegebreaker** {1}{R}{W}{B} — Creature — Human Warrior 4/4
> Deathtouch, haste
> When this creature enters, exile up to one other target creature you control until this creature leaves the battlefield.
> Whenever this creature attacks, for each opponent, create a tapped token that's a copy of the exiled card attacking that opponent. At the beginning of your next end step, sacrifice those tokens.

**P120b** — for `tokens` the engine would bring:
**Start // Finish** {2}{W} // {2}{B} — Instant // Sorcery
> Create two 1/1 white Warrior creature tokens with vigilance. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> As an additional cost to cast this spell, sacrifice a creature.
> Destroy target creature.

**P120c** — for `death-trigger` the engine would bring:
**Agents of HYDRA** {1}{B} — Creature — Human Spy Villain 1/1
> When this creature dies, create a 2/1 black Villain creature token with menace. (It can't be blocked except by two or more creatures.)

**P120d** — for `death-trigger` the engine would bring:
**Restless Apparition** {W/B}{W/B}{W/B} — Creature — Spirit 2/2
> {W/B}{W/B}{W/B}: This creature gets +3/+3 until end of turn.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P120e** — for `artifacts` the engine would bring:
**Ambulatory Edifice** {2}{B} — Artifact Creature — Phyrexian Construct 3/2
> When this creature enters, you may pay 2 life. When you do, target creature gets -1/-1 until end of turn.

**P120f** — for `artifacts` the engine would bring:
**Filigree Crawler** {4} — Artifact Creature — Insect 2/2
> When this creature dies, create a 1/1 colorless Thopter artifact creature token with flying.
