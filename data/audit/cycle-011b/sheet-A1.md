# Pairing audit cycle-011b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-011b/A1.txt.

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

### C021
**Satoru Umezawa** {1}{U}{B} — Legendary Creature — Human Ninja 2/4
> Whenever you activate a ninjutsu ability, look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order. This ability triggers only once each turn.
> Each creature card in your hand has ninjutsu {2}{U}{B}.

The engine says it looks for: `fliers`

**P021a** — for `fliers` the engine would bring:
**Sengir Connoisseur** {3}{B}{B} — Creature — Vampire 3/3
> Flying
> Whenever one or more other creatures die, put a +1/+1 counter on this creature. This ability triggers only once each turn.

**P021b** — for `fliers` the engine would bring:
**Cliffhaven Vampire** {2}{W}{B} — Creature — Vampire Warrior Ally 2/4
> Flying
> Whenever you gain life, each opponent loses 1 life.

---

### C022
**Lord of the Forsaken** {4}{B}{B} — Creature — Demon 6/6
> Flying, trample
> {B}, Sacrifice another creature: Target player mills three cards.
> Pay 1 life: Add {C}. Spend this mana only to cast a spell from your graveyard.

The engine says it looks for: `death-trigger`, `tokens`, `graveyard-ability`

**P022a** — for `death-trigger` the engine would bring:
**Lesser Masticore** {2} — Artifact Creature — Masticore 2/2
> As an additional cost to cast this spell, discard a card.
> {4}: This creature deals 1 damage to target creature.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P022b** — for `death-trigger` the engine would bring:
**Undying Beast** {3}{B} — Creature — Beast 3/2
> When this creature dies, put it on top of its owner's library.

**P022c** — for `graveyard-ability` the engine would bring:
**Brackish Trudge** {2}{B} — Creature — Fungus Beast 4/2
> This creature enters tapped.
> {1}{B}: Return this card from your graveyard to your hand. Activate only if you gained life this turn.

**P022d** — for `graveyard-ability` the engine would bring:
**Darkblast** {B} — Instant
> Target creature gets -1/-1 until end of turn.
> Dredge 3 (If you would draw a card, you may mill three cards instead. If you do, return this card from your graveyard to your hand.)

**P022e** — for `tokens` the engine would bring:
**Afterlife Insurance** {1}{W/B} — Instant
> Creatures you control gain afterlife 1 until end of turn. Draw a card. (When a creature with afterlife 1 dies, create a 1/1 white and black Spirit creature token with flying.)

**P022f** — for `tokens` the engine would bring:
**Runo Stromkirk // Krothuss, Lord of the Deep** {1}{U}{B} — Legendary Creature — Vampire Cleric // Legendary Creature — Kraken Horror 1/4
> Flying
> When Runo enters, put up to one target creature card from your graveyard on top of your library.
> At the beginning of your upkeep, look at the top card of your library. You may reveal that card. If a creature card with mana value 6 or greater is revealed this way, transform Runo. // Flying
> Whenever Krothuss attacks, create a tapped and attacking token that's a copy of another target attacking creature. If that creature is a Kraken, Leviathan, Octopus, or Serpent, create two of those tokens instead.

---

### C023
**Abnormal Endurance** {1}{B} — Instant
> Until end of turn, target creature gets +2/+0 and gains "When this creature dies, return it to the battlefield tapped under its owner's control."

The engine says it looks for: `etb`, `sac-outlet`

**P023a** — for `sac-outlet` the engine would bring:
**Worthy Cost** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Exile target creature or planeswalker.

**P023b** — for `sac-outlet` the engine would bring:
**Cirith Ungol Patrol** {4}{B} — Creature — Orc Soldier 4/5
> {1}, {T}, Sacrifice another creature: Draw a card, then create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P023c** — for `etb` the engine would bring:
**Pippin, Warden of Isengard** {B}{G} — Legendary Creature — Halfling Advisor 2/2
> Partner with Merry, Warden of Isengard (When this creature enters, target player may put Merry into their hand from their library, then shuffle.)
> {1}, {T}: Create a Food token.
> {T}, Sacrifice four Foods: Other creatures you control get +3/+3 and gain haste until end of turn. Activate only as a sorcery.

**P023d** — for `etb` the engine would bring:
**Self-Assembler** {5} — Artifact Creature — Assembly-Worker 4/4
> When this creature enters, you may search your library for an Assembly-Worker creature card, reveal it, put it into your hand, then shuffle.

---

### C024
**Distinguished Conjurer** {1}{W} — Creature — Human Wizard 1/2
> Whenever another creature you control enters, you gain 1 life.
> {4}{W}, {T}: Exile another target creature you control, then return it to the battlefield under its owner's control.

The engine says it looks for: `etb`, `tokens`

**P024a** — for `etb` the engine would bring:
**Sergeant-at-Arms** {2}{W} — Creature — Human Soldier 2/3
> Kicker {2}{W} (You may pay an additional {2}{W} as you cast this spell.)
> When this creature enters, if it was kicked, create two 1/1 white Soldier creature tokens.

**P024b** — for `etb` the engine would bring:
**Meteor Golem** {7} — Artifact Creature — Golem 3/3
> When this creature enters, destroy target nonland permanent an opponent controls.

**P024c** — for `tokens` the engine would bring:
**Endless Foot Assault** {2}{W} — Enchantment
> Squad {1}{W} (As an additional cost to cast this spell, you may pay {1}{W} any number of times. When this enchantment enters, create that many tokens that are copies of it.)
> Whenever you attack, for each opponent, create a 1/1 black Ninja creature token that's tapped and attacking that player.

**P024d** — for `tokens` the engine would bring:
**Heroic Reinforcements** {2}{R}{W} — Sorcery
> Create two 1/1 white Soldier creature tokens. Until end of turn, creatures you control get +1/+1 and gain haste. (They can attack and {T} this turn.)

---

### C025
**Vivid Revival** {4}{G} — Sorcery
> Return up to three target multicolored cards from your graveyard to your hand. Exile Vivid Revival.

The engine says it looks for: `gold`, `discard`, `mill`

**P025a** — for `mill` the engine would bring:
**Tapping at the Window** {1}{G} — Sorcery
> Look at the top three cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest into your graveyard.
> Flashback {2}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P025b** — for `mill` the engine would bring:
**Primal Witchstalker** {1}{B}{G} — Creature — Wolf 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill four cards. When you do, return target land card from your graveyard to the battlefield tapped. (To mill four cards, put the top four cards of your library into your graveyard.)

**P025c** — for `gold` the engine would bring:
**Legolas, Counter of Kills** {2}{G}{U} — Legendary Creature — Elf Archer 2/3
> Reach
> Whenever you scry, if Legolas is tapped, you may untap it. Do this only once each turn.
> Whenever a creature an opponent controls dies, put a +1/+1 counter on Legolas.

**P025d** — for `gold` the engine would bring:
**Golgari Rotwurm** {3}{B}{G} — Creature — Zombie Wurm 5/4
> {B}, Sacrifice a creature: Target player loses 1 life.

**P025e** — for `discard` the engine would bring:
**Collector's Vault** {2} — Artifact
> {2}, {T}: Draw a card, then discard a card. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P025f** — for `discard` the engine would bring:
**Anurid Brushhopper** {1}{G}{W} — Creature — Frog Beast 3/4
> Discard two cards: Exile this creature. Return it to the battlefield under its owner's control at the beginning of the next end step.

---

### C026
**The Kingpin of Crime** {1}{W}{B} — Legendary Creature — Human Villain 1/5
> Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)
> Whenever you attack, you may pay 2 life. If you do, until end of turn, creatures you control with toughness greater than their power assign combat damage equal to their toughness rather than their power.

The engine says it looks for: `high-toughness`

**P026a** — for `high-toughness` the engine would bring:
**Lurking Informant** {1}{U/B} — Creature — Human Rogue 1/2
> ({U/B} can be paid with either {U} or {B}.)
> {2}, {T}: Look at the top card of target player's library. You may put that card into that player's graveyard.

**P026b** — for `high-toughness` the engine would bring:
**Lionheart Glimmer** {3}{W}{W} — Enchantment Creature — Cat Glimmer 2/5
> Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
> Whenever you attack, creatures you control get +1/+1 until end of turn.

---

### C027
**Priest of Fell Rites** {W}{B} — Creature — Human Warlock 2/2
> {T}, Pay 3 life, Sacrifice this creature: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.
> Unearth {3}{W}{B} ({3}{W}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

The engine says it looks for: `graveyard`, `discard`, `mill`

**P027a** — for `graveyard` the engine would bring:
**Sludge Titan** {4}{B/G}{B/G} — Creature — Zombie Giant 6/6
> Trample
> Whenever this creature enters or attacks, mill five cards. You may put a creature card and/or a land card from among them into your hand.

**P027b** — for `graveyard` the engine would bring:
**Drag the Canal** {U}{B} — Instant
> Create a 2/2 white and blue Detective creature token. If a creature died this turn, you gain 2 life, surveil 2, then investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P027c** — for `mill` the engine would bring:
**Tetzin, Gnome Champion // The Golden-Gear Colossus** {U}{R}{W} — Legendary Artifact Creature — Gnome // Legendary Artifact Creature — Gnome 2/2
> Whenever Tetzin or another double-faced artifact you control enters, mill three cards. You may put an artifact card from among them into your hand.
> Craft with six artifacts {4} ({4}, Exile this artifact, Exile the six from among other permanents you control and/or cards from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Vigilance, trample
> Whenever The Golden-Gear Colossus enters or attacks, transform up to one other target double-faced artifact you control. Create two 1/1 colorless Gnome artifact creature tokens.

**P027d** — for `mill` the engine would bring:
**Renegade Reaper** {2}{B} — Creature — Angel Berserker 2/3
> Flying
> When this creature enters, mill four cards. If at least one Angel card is milled this way, you gain 4 life. (To mill a card, put the top card of your library into your graveyard.)

**P027e** — for `discard` the engine would bring:
**Abomination of Gudul** {3}{B}{G}{U} — Creature — Horror 3/4
> Flying
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Morph {2}{B}{G}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P027f** — for `discard` the engine would bring:
**Plague Reaver** {2}{B} — Creature — Beast 6/5
> At the beginning of your end step, sacrifice each other creature you control.
> Discard two cards, Sacrifice this creature: Choose target opponent. Return this creature to the battlefield under that player's control at the beginning of their next upkeep.

---

### C028
**Essence Sliver** {3}{W} — Creature — Sliver 3/3
> Whenever a Sliver deals damage, its controller gains that much life.

The engine says it looks for: `tribe-sliver`

**P028a** — for `tribe-sliver` the engine would bring:
**Poultice Sliver** {2}{W} — Creature — Sliver 2/2
> All Slivers have "{2}, {T}: Regenerate target Sliver." (The next time that Sliver would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

**P028b** — for `tribe-sliver` the engine would bring:
**Enduring Sliver** {1}{W} — Creature — Sliver 2/2
> Outlast {2} ({2}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
> Other Sliver creatures you control have outlast {2}.

---

### C029
**Tokka & Rahzar, Unsupervised** {2}{R} — Legendary Creature — Turtle Wolf Mutant 3/3
> First strike
> Whenever another nontoken creature you control leaves the battlefield, put a +1/+1 counter on Tokka & Rahzar and create a Treasure token. This ability triggers only once each turn.

The engine says it looks for: `sacrifice`, `etb`

**P029a** — for `sacrifice` the engine would bring:
**Filigree Crawler** {4} — Artifact Creature — Insect 2/2
> When this creature dies, create a 1/1 colorless Thopter artifact creature token with flying.

**P029b** — for `sacrifice` the engine would bring:
**Class-4 Tactical Cube** {4} — Artifact — Spacecraft 4/4
> When this Spacecraft enters, create two 1/1 colorless Borg artifact creature tokens.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 7+.)
> 7+ | Flying
> Artifact creatures you control get +1/+1.

**P029c** — for `etb` the engine would bring:
**Self-Assembler** {5} — Artifact Creature — Assembly-Worker 4/4
> When this creature enters, you may search your library for an Assembly-Worker creature card, reveal it, put it into your hand, then shuffle.

**P029d** — for `etb` the engine would bring:
**Person of Interest** {3}{R} — Creature — Human Rogue 2/2
> When this creature enters, suspect it. Create a 2/2 white and blue Detective creature token. (A suspected creature has menace and can't block.)

---

### C030
**Phyrexian Swarmlord** {4}{G}{G} — Creature — Phyrexian Insect Horror 4/4
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> At the beginning of your upkeep, create a 1/1 green Phyrexian Insect creature token with infect for each poison counter your opponents have.

The engine says it looks for: `poison`

**P030a** — for `poison` the engine would bring:
**Dune Mover** {2} — Artifact Creature — Phyrexian Golem 2/1
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

**P030b** — for `poison` the engine would bring:
**Cystbearer** {2}{G} — Creature — Phyrexian Beast 2/3
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

---

### C031
**The Mending of Dominaria** {3}{G}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I, II — Mill two cards, then you may return a creature card from your graveyard to your hand.
> III — Return all land cards from your graveyard to the battlefield, then shuffle your graveyard into your library.

The engine says it looks for: `graveyard`, `mill`, `landfall`

**P031a** — for `graveyard` the engine would bring:
**Nyx Weaver** {1}{B}{G} — Enchantment Creature — Spider 2/3
> Reach
> At the beginning of your upkeep, mill two cards. (Put the top two cards of your library into your graveyard.)
> {1}{B}{G}, Exile this creature: Return target card from your graveyard to your hand.

**P031b** — for `graveyard` the engine would bring:
**Wild Mongrel** {1}{G} — Creature — Dog 2/2
> Discard a card: This creature gets +1/+1 and becomes the color of your choice until end of turn.

**P031c** — for `landfall` the engine would bring:
**Purestrain Genestealer** {2}{G} — Creature — Tyranid 1/1
> This creature enters with two +1/+1 counters on it.
> Vanguard Species — Whenever this creature attacks, you may remove a +1/+1 counter from it. If you do, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

**P031d** — for `landfall` the engine would bring:
**Terramorph** {3}{G} — Sorcery
> Search your library for a basic land card, put it onto the battlefield, then shuffle.
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

**P031e** — for `mill` the engine would bring:
**Dredger's Insight** {1}{G} — Enchantment
> Whenever one or more artifact and/or creature cards leave your graveyard, you gain 1 life.
> When this enchantment enters, mill four cards. You may put an artifact, creature, or land card from among the milled cards into your hand. (To mill four cards, put the top four cards of your library into your graveyard.)

**P031f** — for `mill` the engine would bring:
**Colossal Badger // Dig Deep** {5}{G} // {1}{G} — Creature — Badger // Sorcery — Adventure 6/5
> When this creature enters, you gain 3 life. // Choose target creature. Mill four cards, then put a +1/+1 counter on that creature for each creature card milled this way.

---

### C032
**Snarling Gorehound** {B} — Creature — Dog 1/1
> Menace
> Whenever another creature you control with power 2 or less enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

The engine says it looks for: `has:creature+pow<=2`

**P032a** — for `has:creature+pow<=2` the engine would bring:
**Serpent Assassin** {3}{B}{B} — Creature — Snake Assassin 2/2
> When this creature enters, you may destroy target nonblack creature.

**P032b** — for `has:creature+pow<=2` the engine would bring:
**Courier Bat** {2}{B} — Creature — Bat 2/2
> Flying
> When this creature enters, if you gained life this turn, return up to one target creature card from your graveyard to your hand.

---

### C033
**Frostwalla** {2}{G} — Snow Creature — Lizard 2/2
> {S}: This creature gets +2/+2 until end of turn. Activate only once each turn. ({S} can be paid with one mana from a snow source.)

The engine says it looks for: `has:land+snow`

(no card in the pool supplies `has:land+snow`)

---

### C034
**Dovin's Dismissal** {2}{W}{U} — Instant
> Put up to one target tapped creature on top of its owner's library. You may search your library and/or graveyard for a card named Dovin, Architect of Law, reveal it, and put it into your hand. If you search your library this way, shuffle.

The engine says it looks for: `card:Dovin,_Architect_of_Law`, `tapper`

**P034a** — for `tapper` the engine would bring:
**Elite Arrester** {W} — Creature — Human Soldier 0/3
> {1}{U}, {T}: Tap target creature.

**P034b** — for `tapper` the engine would bring:
**Ballynock Trapper** {3}{W} — Creature — Kithkin Soldier 2/2
> {T}: Tap target creature.
> Whenever you cast a white spell, you may untap this creature.

**P034c** — for `card:Dovin,_Architect_of_Law` the engine would bring:
**Dovin, Architect of Law** {4}{W}{U} — Legendary Planeswalker — Dovin
> +1: You gain 2 life and draw a card.
> −1: Tap target creature. It doesn't untap during its controller's next untap step.
> −9: Tap all permanents target opponent controls. That player skips their next untap step.

---

### C035
**Triton Fortune Hunter** {2}{U} — Creature — Merfolk Soldier 2/2
> Heroic — Whenever you cast a spell that targets this creature, draw a card.

The engine says it looks for: `heroic`

**P035a** — for `heroic` the engine would bring:
**Give // Take** {2}{G} // {2}{U} — Sorcery // Sorcery
> Put three +1/+1 counters on target creature.
> Fuse (You may cast one or both halves of this card from your hand.) // Remove all +1/+1 counters from target creature you control. Draw that many cards.
> Fuse (You may cast one or both halves of this card from your hand.)

**P035b** — for `heroic` the engine would bring:
**Jeskai Runemark** {2}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2.
> Enchanted creature has flying as long as you control a red or white permanent.

---

### C036
**Grounded for Life** {4}{W} — Instant
> This spell costs {3} less to cast if it targets a tapped creature.
> Destroy target creature.

The engine says it looks for: `tapper`

**P036a** — for `tapper` the engine would bring:
**Akroan Mastiff** {3}{W} — Creature — Dog 2/2
> {W}, {T}: Tap target creature.

**P036b** — for `tapper` the engine would bring:
**Study Break** {1}{W} — Instant
> Tap up to two target creatures.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

---

### C037
**Flux** {2}{U} — Sorcery
> Each player discards any number of cards, then draws that many cards.
> Draw a card.

The engine says it looks for: `graveyard-ability`

**P037a** — for `graveyard-ability` the engine would bring:
**Baithook Angler // Hook-Haunt Drifter** {1}{U} — Creature — Human Peasant // Creature — Spirit 2/1
> Disturb {1}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> If Hook-Haunt Drifter would be put into a graveyard from anywhere, exile it instead.

**P037b** — for `graveyard-ability` the engine would bring:
**Sedraxis Specter** {U}{B}{R} — Creature — Specter 3/2
> Flying
> Whenever this creature deals combat damage to a player, that player discards a card.
> Unearth {1}{B} ({1}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

---

### C038
**Beta Ray Bill** {2}{G/W} — Legendary Creature — Alien Warrior Hero 2/3
> Valiant — Whenever Beta Ray Bill becomes the target of a spell or ability you control for the first time each turn, put a +1/+1 counter on him and up to one target God you control.

The engine says it looks for: `tribe-god`, `heroic`

**P038a** — for `heroic` the engine would bring:
**Applied Biomancy** {G}{U} — Instant
> Choose one or both —
> • Target creature gets +1/+1 until end of turn.
> • Return target creature to its owner's hand.

**P038b** — for `heroic` the engine would bring:
**Hunter's Edge** {3}{G} — Sorcery
> Put a +1/+1 counter on target creature you control. Then that creature deals damage equal to its power to target creature you don't control.

**P038c** — for `tribe-god` the engine would bring:
**Webweaver Changeling** {3}{G}{G} — Creature — Shapeshifter 3/5
> Changeling (This card is every creature type.)
> Reach
> When this creature enters, if there are three or more creature cards in your graveyard, you gain 5 life.

**P038d** — for `tribe-god` the engine would bring:
**Anzrag, the Quake-Mole** {2}{R}{G} — Legendary Creature — Mole God 8/4
> Whenever Anzrag becomes blocked, untap each creature you control. After this phase, there is an additional combat phase.
> {3}{R}{R}{G}{G}: Anzrag must be blocked each combat this turn if able.

---

### C039
**Gideon's Triumph** {1}{W} — Instant
> Target opponent sacrifices a creature of their choice that attacked or blocked this turn. If you control a Gideon planeswalker, that player sacrifices two of those creatures of their choice instead.

The engine says it looks for: `has:planeswalker+gideon`

**P039a** — for `has:planeswalker+gideon` the engine would bring:
**Gideon Blackblade** {1}{W}{W} — Legendary Planeswalker — Gideon
> During your turn, Gideon Blackblade is a 4/4 Human Soldier creature with indestructible that's still a planeswalker.
> Prevent all damage that would be dealt to Gideon Blackblade during your turn.
> +1: Up to one other target creature you control gains your choice of vigilance, lifelink, or indestructible until end of turn.
> −6: Exile target nonland permanent.

**P039b** — for `has:planeswalker+gideon` the engine would bring:
**Gideon, Ally of Zendikar** {2}{W}{W} — Legendary Planeswalker — Gideon
> +1: Until end of turn, Gideon becomes a 5/5 Human Soldier Ally creature with indestructible that's still a planeswalker. Prevent all damage that would be dealt to him this turn.
> 0: Create a 2/2 white Knight Ally creature token.
> −4: You get an emblem with "Creatures you control get +1/+1."

---

### C040
**Cori Mountain Stalwart** {1}{R}{W} — Creature — Human Monk 3/3
> Flurry — Whenever you cast your second spell each turn, this creature deals 2 damage to each opponent and you gain 2 life.

The engine says it looks for: `second-spell`

**P040a** — for `second-spell` the engine would bring:
**Battle Hymn** {1}{R} — Instant
> Add {R} for each creature you control.

**P040b** — for `second-spell` the engine would bring:
**Twin Bolt** {1}{R} — Instant
> Twin Bolt deals 2 damage divided as you choose among one or two targets.

---

### C041
**Ravenous Tyrannosaurus** {4}{R}{G} — Creature — Dinosaur 6/6
> Devour 3 (As this creature enters, you may sacrifice any number of creatures. It enters with three times that many +1/+1 counters on it.)
> Whenever this creature attacks, it deals damage equal to its power to up to one other target creature. Excess damage is dealt to that creature's controller instead.

The engine says it looks for: `sacrifice`, `tokens`, `death-trigger`

**P041a** — for `tokens` the engine would bring:
**Big Mother Mouser** {4} — Artifact Creature — Robot 0/0
> This creature enters with two +1/+1 counters on it.
> Whenever this creature attacks, double the number of +1/+1 counters on it.
> When this creature dies, create a number of 1/1 colorless Robot artifact creature tokens equal to the number of +1/+1 counters on this creature.

**P041b** — for `tokens` the engine would bring:
**Invoke the Ancients** {1}{G}{G}{G}{G} — Sorcery
> Create two 4/5 green Spirit creature tokens. For each of them, put your choice of a reach counter, a vigilance counter, or a trample counter on it.

**P041c** — for `death-trigger` the engine would bring:
**Steampath Charger** {1}{R} — Creature — Lizard Warlock 2/1
> Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
> When this creature dies, it deals 1 damage to target player.

**P041d** — for `death-trigger` the engine would bring:
**Enduring Vitality** {1}{G}{G} — Enchantment Creature — Elk Glimmer 3/3
> Vigilance
> Creatures you control have "{T}: Add one mana of any color."
> When Enduring Vitality dies, if it was a creature, return it to the battlefield under its owner's control. It's an enchantment. (It's not a creature.)

**P041e** — for `sacrifice` the engine would bring:
**Sprout Swarm** {1}{G} — Instant
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
> Create a 1/1 green Saproling creature token.

**P041f** — for `sacrifice` the engine would bring:
**Iridescent Hornbeetle** {4}{G} — Creature — Insect 3/4
> At the beginning of your end step, create a 1/1 green Insect creature token for each +1/+1 counter you've put on creatures under your control this turn.

---

### C042
**Molder Beast** {4}{G} — Creature — Beast 5/3
> Trample
> Whenever an artifact is put into a graveyard from the battlefield, this creature gets +2/+0 until end of turn.

The engine says it looks for: `artifacts`, `sacrifice`, `has:card+treasure|food|clues`

**P042a** — for `sacrifice` the engine would bring:
**Savage Thallid** {3}{G}{G} — Creature — Fungus 5/2
> At the beginning of your upkeep, put a spore counter on this creature.
> Remove three spore counters from this creature: Create a 1/1 green Saproling creature token.
> Sacrifice a Saproling: Regenerate target Fungus.

**P042b** — for `sacrifice` the engine would bring:
**Wickersmith's Tools** {3} — Artifact
> Whenever one or more -1/-1 counters are put on a creature, put a charge counter on this artifact.
> {T}: Add one mana of any color.
> {5}, {T}, Sacrifice this artifact: Create X tapped 2/2 colorless Scarecrow artifact creature tokens, where X is the number of charge counters on this artifact.

**P042c** — for `has:card+treasure|food|clues` the engine would bring:
**Butterbur, Bree Innkeeper** {2}{G}{W} — Legendary Creature — Human Peasant 3/3
> At the beginning of your end step, if you don't control a Food, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P042d** — for `has:card+treasure|food|clues` the engine would bring:
**Loxodon Eavesdropper** {3}{G} — Creature — Elephant Detective 3/3
> When this creature enters, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Whenever you draw your second card each turn, this creature gets +1/+1 and gains vigilance until end of turn.

**P042e** — for `artifacts` the engine would bring:
**Salvaged Manaworker** {2} — Artifact Creature — Construct 1/3
> {1}: Add one mana of any color. Activate only once each turn.

**P042f** — for `artifacts` the engine would bring:
**Sorcerer's Broom** {2} — Artifact Creature — Spirit 2/1
> Whenever you sacrifice another permanent, you may pay {3}. If you do, create a token that's a copy of this creature.

---

### C043
**Groom's Finery** {1}{B} — Artifact — Equipment
> Equipped creature gets +2/+0. It gets an additional +0/+2 and has deathtouch as long as an Equipment named Bride's Gown is attached to a creature you control.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

The engine says it looks for: `equipment`, `card:Bride's_Gown`

**P043a** — for `equipment` the engine would bring:
**Assault Suit** {4} — Artifact — Equipment
> Equipped creature gets +2/+2, has haste, can't attack you or planeswalkers you control, and can't be sacrificed.
> At the beginning of each opponent's upkeep, you may have that player gain control of equipped creature until end of turn. If you do, untap it.
> Equip {3}

**P043b** — for `equipment` the engine would bring:
**Slayer's Cleaver** {3} — Artifact — Equipment
> Equipped creature gets +3/+1 and must be blocked by an Eldrazi if able.
> Equip {4}

**P043c** — for `card:Bride's_Gown` the engine would bring:
**Bride's Gown** {1}{W} — Artifact — Equipment
> Equipped creature gets +2/+0. It gets an additional +0/+2 and has first strike as long as an Equipment named Groom's Finery is attached to a creature you control.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C044
**Temur War Shaman** {4}{G}{G} — Creature — Human Shaman 4/5
> When this creature enters, manifest the top card of your library. (Put that card onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)
> Whenever a permanent you control is turned face up, if it's a creature, you may have it fight target creature you don't control.

The engine says it looks for: `morph`

**P044a** — for `morph` the engine would bring:
**Defiant Survivor** {2}{G} — Creature — Human Survivor 3/2
> Survival — At the beginning of your second main phase, if this creature is tapped, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

**P044b** — for `morph` the engine would bring:
**Segmented Krotiq** {5}{G} — Creature — Insect 6/5
> Megamorph {6}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)

---

### C045
**Warcry Phoenix** {3}{R} — Creature — Phoenix 2/2
> Flying, haste
> Whenever you attack with three or more creatures, you may pay {2}{R}. If you do, return this card from your graveyard to the battlefield tapped and attacking.

The engine says it looks for: `discard`, `mill`, `tokens`

**P045a** — for `tokens` the engine would bring:
**Iraxxa, Empress of Mars** {2}{R}{R} — Legendary Creature — Alien Warrior 5/4
> Trample
> Battle cry (Whenever this creature attacks, each other attacking creature gets +1/+0 until end of turn.)
> Paradox — Whenever you cast a spell from anywhere other than your hand, create a 2/2 red Alien Warrior creature token.

**P045b** — for `tokens` the engine would bring:
**Goblin Negotiation** {X}{R}{R} — Sorcery
> Goblin Negotiation deals X damage to target creature. Create a number of 1/1 red Goblin creature tokens equal to the amount of excess damage dealt to that creature this way.

**P045c** — for `discard` the engine would bring:
**Thrór's Map** {2} — Legendary Artifact
> When Thrór's Map enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}: Draw a card, then discard a card.

**P045d** — for `discard` the engine would bring:
**Urza's Tome** {2} — Artifact — Book
> {3}, {T}: Draw a card. Then discard a card unless you exile a historic card from your graveyard. (Artifacts, legendaries, and Sagas are historic.)

**P045e** — for `mill` the engine would bring:
**Random Encounter** {4}{R}{R} — Sorcery
> Shuffle your library, then mill four cards. Put each creature card milled this way onto the battlefield. They gain haste. At the beginning of the next end step, return those creatures to their owner's hand.
> Flashback {6}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P045f** — for `mill` the engine would bring:
**Advanced Reconstruction** {3}{R} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> At the beginning of your first main phase, mill a card, then exile a card from your graveyard at random. You may play the exiled card this turn.
> {1}{R}: Level 2
> Whenever one or more cards leave your graveyard, this Class deals 2 damage to each opponent.
> {1}{R}: Level 3
> Spells you cast from anywhere other than your hand cost {2} less to cast.

---

### C046
**Sab-Sunen, Luxa Embodied** {3}{G}{U} — Legendary Creature — God 6/6
> Reach, trample, indestructible
> Sab-Sunen can't attack or block unless it has an even number of counters on it. (Zero is even.)
> At the beginning of your first main phase, put a +1/+1 counter on Sab-Sunen. Then if it has an odd number of counters on it, draw two cards.

The engine says it looks for: `proliferate`

**P046a** — for `proliferate` the engine would bring:
**Merfolk Skydiver** {G}{U} — Creature — Merfolk Mutant 1/1
> Flying
> When this creature enters, put a +1/+1 counter on target creature you control.
> {3}{G}{U}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P046b** — for `proliferate` the engine would bring:
**Adaptive Sporesinger** {2}{G} — Creature — Phyrexian Druid 2/2
> Vigilance
> When this creature enters, choose one —
> • Target creature gets +2/+2 and gains vigilance until end of turn.
> • Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C047
**Auntie Ool, Cursewretch** {1}{B}{R}{G} — Legendary Creature — Goblin Warlock 4/4
> Ward—Blight 2. (To blight 2, a player puts two -1/-1 counters on a creature they control.)
> Whenever one or more -1/-1 counters are put on a creature, draw a card if you control that creature. If you don't control it, its controller loses 1 life.

The engine says it looks for: `minus-counters`

**P047a** — for `minus-counters` the engine would bring:
**Blighted Blackthorn** {4}{B} — Creature — Treefolk Warlock 3/7
> Whenever this creature enters or attacks, you may blight 2. If you do, you draw a card and lose 1 life. (To blight 2, put two -1/-1 counters on a creature you control.)

**P047b** — for `minus-counters` the engine would bring:
**Scar** {B/R} — Instant
> Put a -1/-1 counter on target creature.

---

### C048
**Network Terminal** {3} — Artifact
> {T}: Add one mana of any color.
> {1}, {T}, Tap another untapped artifact you control: Draw a card, then discard a card.

The engine says it looks for: `artifacts`, `graveyard-ability`

**P048a** — for `graveyard-ability` the engine would bring:
**Sentinel's Eyes** {W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has vigilance.
> Escape—{W}, Exile two other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

**P048b** — for `graveyard-ability` the engine would bring:
**Wolfbat** {2}{B} — Creature — Wolf Bat 2/2
> Flying
> Whenever you draw your second card each turn, you may pay {B}. If you do, return this card from your graveyard to the battlefield with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)

**P048c** — for `artifacts` the engine would bring:
**Shrine of Piercing Vision** {2} — Artifact
> At the beginning of your upkeep and whenever you cast a blue spell, put a charge counter on this artifact.
> {T}, Sacrifice this artifact: Look at the top X cards of your library, where X is the number of charge counters on this artifact. Put one of those cards into your hand and the rest on the bottom of your library in any order.

**P048d** — for `artifacts` the engine would bring:
**Hexgold Hoverwings** {3}{W} — Artifact — Equipment
> For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.)
> Equipped creature has flying.
> Creatures you control that are equipped get +1/+0.
> Equip {2}{W}

---

### C049
**Conundrum Sphinx** {2}{U}{U} — Creature — Sphinx 4/4
> Flying
> Whenever this creature attacks, each player chooses a card name. Then each player reveals the top card of their library. If the card a player revealed has the name they chose, that player puts it into their hand. If it doesn't, that player puts it on the bottom of their library.

The engine says it looks for: `scry`

**P049a** — for `scry` the engine would bring:
**Senate Griffin** {2}{W/U}{W/U} — Creature — Griffin 3/2
> Flying
> When this creature enters, scry 1.

**P049b** — for `scry` the engine would bring:
**Graven Lore** {3}{U}{U} — Snow Instant
> Scry X, where X is the amount of {S} spent to cast this spell, then draw three cards. ({S} is mana from a snow source.)

---

### C050
**Stirring Hopesinger** {2}{W} — Creature — Bird Bard 1/3
> Flying, lifelink
> Repartee — Whenever you cast an instant or sorcery spell that targets a creature, put a +1/+1 counter on each creature you control.

The engine says it looks for: `spells`, `heroic`, `interaction`

**P050a** — for `heroic` the engine would bring:
**Flickering Ward** {W} — Enchantment — Aura
> Enchant creature
> As this Aura enters, choose a color.
> Enchanted creature has protection from the chosen color. This effect doesn't remove this Aura.
> {W}: Return this Aura to its owner's hand.

**P050b** — for `heroic` the engine would bring:
**Staggering Insight** {W}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has lifelink and "Whenever this creature deals combat damage to a player, draw a card."

**P050c** — for `spells` the engine would bring:
**Desperate Lunge** {1}{W} — Instant
> Target creature gets +2/+2 and gains flying until end of turn. You gain 2 life.

**P050d** — for `spells` the engine would bring:
**Ephemeral Shields** {1}{W} — Instant
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Target creature gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

**P050e** — for `interaction` the engine would bring:
**Destroy Evil** {1}{W} — Instant
> Choose one —
> • Destroy target creature with toughness 4 or greater.
> • Destroy target enchantment.

**P050f** — for `interaction` the engine would bring:
**Offering to Asha** {2}{W}{U} — Instant
> Counter target spell unless its controller pays {4}. You gain 4 life.

---

### C051
**Splinter, Aging Champion** {2}{W} — Legendary Creature — Mutant Ninja Rat 2/2
> When Splinter enters, destroy up to one target tapped creature.
> When Splinter leaves the battlefield, you and another target player each draw a card.

The engine says it looks for: `sac-outlet`, `tapper`

**P051a** — for `sac-outlet` the engine would bring:
**The Golden Throne** {4} — Legendary Artifact
> Arcane Life-support — If you would lose the game, instead exile The Golden Throne and your life total becomes 1.
> A Thousand Souls Die Every Day — {T}, Sacrifice a creature: Add three mana in any combination of colors.

**P051b** — for `sac-outlet` the engine would bring:
**Carnage Altar** {2} — Artifact
> {3}, Sacrifice a creature: Draw a card.

**P051c** — for `tapper` the engine would bring:
**Snare Tactician** {2}{W} — Creature — Human Soldier 2/3
> Whenever you cycle a card, tap target creature an opponent controls.

**P051d** — for `tapper` the engine would bring:
**Piercing Rays** {1}{W} — Sorcery
> Exile target tapped creature.
> Forecast — {2}{W}, Reveal this card from your hand: Tap target untapped creature. (Activate this ability only during your upkeep and only once each turn.)

---

### C052
**Anafenza, Unyielding Lineage** {2}{W} — Legendary Creature — Spirit Soldier 2/2
> Flash
> First strike
> Whenever another nontoken creature you control dies, Anafenza endures 2. (Put two +1/+1 counters on it or create a 2/2 white Spirit creature token.)

The engine says it looks for: `sac-outlet`

**P052a** — for `sac-outlet` the engine would bring:
**Rite of Oblivion** {W}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a nonland permanent.
> Exile target nonland permanent.
> Flashback {2}{W}{B} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

**P052b** — for `sac-outlet` the engine would bring:
**Ravenous Amulet** {2} — Artifact
> {1}, {T}, Sacrifice a creature: Draw a card and put a soul counter on this artifact. Activate only as a sorcery.
> {4}, {T}, Sacrifice this artifact: Each opponent loses life equal to the number of soul counters on this artifact.

---

### C053
**Laughing Jasper Flint** {1}{B}{R} — Legendary Creature — Lizard Rogue 4/3
> Creatures you control but don't own are Mercenaries in addition to their other types.
> At the beginning of your upkeep, exile the top X cards of target opponent's library, where X is the number of outlaws you control. Until end of turn, you may cast spells from among those cards, and mana of any type can be spent to cast those spells.

The engine says it looks for: `tribe-rogue|warlock|pirate|assassin|mercenary`, `tribe-assassin|mercenary|pirate|rogue|warlock`, `steal`

**P053a** — for `steal` the engine would bring:
**Vedalken Shackles** {3} — Artifact
> You may choose not to untap this artifact during your untap step.
> {2}, {T}: Gain control of target creature with power less than or equal to the number of Islands you control for as long as this artifact remains tapped.

**P053b** — for `steal` the engine would bring:
**Skyfire Kirin** {2}{R}{R} — Legendary Creature — Kirin Spirit 3/3
> Flying
> Whenever you cast a Spirit or Arcane spell, you may gain control of target creature with that spell's mana value until end of turn.

**P053c** — for `tribe-rogue|warlock|pirate|assassin|mercenary` the engine would bring:
**Blood Burglar** {1}{B} — Creature — Vampire Rogue 2/2
> During your turn, this creature has lifelink.(Damage dealt by this creature also causes you to gain that much life.)

**P053d** — for `tribe-rogue|warlock|pirate|assassin|mercenary` the engine would bring:
**Desmond Miles** {1}{B} — Legendary Creature — Human Assassin 1/3
> Menace
> Desmond Miles gets +1/+0 for each other Assassin you control and each Assassin card in your graveyard.
> Whenever Desmond Miles deals combat damage to a player, surveil X, where X is the amount of damage it dealt to that player.

**P053e** — for `tribe-assassin|mercenary|pirate|rogue|warlock` the engine would bring:
**Boilerbilges Ripper** {4}{R} — Creature — Human Assassin 4/4
> When this creature enters, you may sacrifice another creature or enchantment. When you do, this creature deals 2 damage to any target.

**P053f** — for `tribe-assassin|mercenary|pirate|rogue|warlock` the engine would bring:
**Locke Cole** {1}{U}{B} — Legendary Creature — Human Rogue 2/3
> Deathtouch, lifelink
> Whenever Locke Cole deals combat damage to a player, draw a card, then discard a card.

---

### C054
**Appeal // Authority** {G} // {1}{W} — Sorcery // Sorcery
> Until end of turn, target creature gains trample and gets +X/+X, where X is the number of creatures you control. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Tap up to two target creatures your opponents control. Creatures you control gain vigilance until end of turn.

The engine says it looks for: `discard`, `mill`

**P054a** — for `discard` the engine would bring:
**Dream Trawler** {2}{W}{W}{U}{U} — Creature — Sphinx 3/5
> Flying, lifelink
> Whenever you draw a card, this creature gets +1/+0 until end of turn.
> Whenever this creature attacks, draw a card.
> Discard a card: This creature gains hexproof until end of turn. Tap it.

**P054b** — for `discard` the engine would bring:
**The Mountain-king's Return** {2}{W} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)
> II — Return target creature card with mana value 3 or less from your graveyard to the battlefield.
> III — Put a +1/+1 counter on up to one target creature.

**P054c** — for `mill` the engine would bring:
**Vanille, Cheerful l'Cie** {3}{G} — Legendary Creature — Human Cleric 3/2
> When Vanille enters, mill two cards, then return a permanent card from your graveyard to your hand.
> At the beginning of your first main phase, if you both own and control Vanille and a creature named Fang, Fearless l'Cie, you may pay {3}{B}{G}. If you do, exile them, then meld them into Ragnarok, Divine Deliverance.

**P054d** — for `mill` the engine would bring:
**Grist, Voracious Larva // Grist, the Plague Swarm** {G} — Legendary Creature — Insect // Legendary Planeswalker — Grist 1/2
> Deathtouch
> Whenever Grist or another creature you control enters, if it entered from your graveyard or you cast it from your graveyard, you may pay {G}. If you do, exile Grist, then return it to the battlefield transformed under its owner's control. // +1: Create a 1/1 black and green Insect creature token, then mill two cards. Put a deathtouch counter on the token if a black card was milled this way.
> −2: Destroy target artifact or enchantment.
> −6: For each creature card in your graveyard, create a token that's a copy of it, except it's a 1/1 black and green Insect.

---

### C055
**Starseer Mentor** {3}{W}{B} — Creature — Bat Warlock 3/5
> Flying, vigilance
> At the beginning of your end step, if you gained or lost life this turn, target opponent loses 3 life unless they sacrifice a nonland permanent of their choice or discard a card.

The engine says it looks for: `lifegain`

**P055a** — for `lifegain` the engine would bring:
**Filigree Angel** {5}{W}{W}{U} — Artifact Creature — Angel 4/4
> Flying
> When this creature enters, you gain 3 life for each artifact you control.

**P055b** — for `lifegain` the engine would bring:
**Take Heart** {W} — Instant
> Target creature gets +2/+2 until end of turn. You gain 1 life for each attacking creature you control.

---

### C056
**Traxos, Scourge Eternal** {4} — Legendary Artifact Creature — Dragon Construct 5/4
> Trample
> Traxos doesn't untap during your untap step.
> Whenever you cast an artifact or creature spell, untap Traxos.

The engine says it looks for: `artifacts`

**P056a** — for `artifacts` the engine would bring:
**Prophetic Prism** {2} — Artifact
> When this artifact enters, draw a card.
> {1}, {T}: Add one mana of any color.

**P056b** — for `artifacts` the engine would bring:
**Spare Dagger** {1} — Artifact — Equipment
> Equipped creature gets +1/+0 and has "Whenever this creature attacks, you may sacrifice Spare Dagger. When you do, this creature deals 1 damage to any target."
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C057
**Bloodsoaked Altar** {4}{B}{B} — Artifact
> {T}, Pay 2 life, Discard a card, Sacrifice a creature: Create a 5/5 black Demon creature token with flying. Activate only as a sorcery.

The engine says it looks for: `death-trigger`, `tokens`, `graveyard-ability`

**P057a** — for `death-trigger` the engine would bring:
**Guildsworn Prowler** {1}{B} — Creature — Tiefling Rogue Assassin 2/1
> Deathtouch
> When this creature dies, if it wasn't blocking, draw a card.

**P057b** — for `death-trigger` the engine would bring:
**Wurmcoil Larva** {3}{B}{B} — Artifact Creature — Phyrexian Wurm 3/3
> Deathtouch, lifelink
> When this creature dies, create a 1/2 black Phyrexian Wurm artifact creature token with deathtouch and a 2/1 black Phyrexian Wurm artifact creature token with lifelink.

**P057c** — for `tokens` the engine would bring:
**Infested Thrinax** {3}{B}{G} — Creature — Lizard 4/4
> Flash
> When this creature enters, until end of turn, whenever a nontoken creature you control dies, create a number of 1/1 green Saproling creature tokens equal to that creature's power.

**P057d** — for `tokens` the engine would bring:
**Flayer Husk** {1} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +1/+1.
> Equip {2}

**P057e** — for `graveyard-ability` the engine would bring:
**Sadistic Slash** {3}{B} — Instant
> Target creature gets -5/-5 until end of turn.
> Mayhem {1}{B} (You may cast this card from your graveyard for {1}{B} if you discarded it this turn.)

**P057f** — for `graveyard-ability` the engine would bring:
**Morgue Theft** {1}{B} — Sorcery
> Return target creature card from your graveyard to your hand.
> Flashback {4}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C058
**Noxious Toad** {2}{B} — Creature — Frog 1/1
> When this creature dies, each opponent discards a card.

The engine says it looks for: `sac-outlet`

**P058a** — for `sac-outlet` the engine would bring:
**Hungry Ghoul** {1}{B} — Creature — Zombie 2/2
> {1}, Sacrifice another creature: Put a +1/+1 counter on this creature.

**P058b** — for `sac-outlet` the engine would bring:
**Morkrut Behemoth** {4}{B} — Creature — Zombie Giant 7/6
> As an additional cost to cast this spell, sacrifice a creature or pay {1}{B}.
> Menace (This creature can't be blocked except by two or more creatures.)

---

### C059
**Armament Master** {W}{W} — Creature — Kor Soldier 2/2
> Other Kor creatures you control get +2/+2 for each Equipment attached to this creature.

The engine says it looks for: `equipment`, `tribe-kor`

**P059a** — for `tribe-kor` the engine would bring:
**Makindi Aeronaut** {1}{W} — Creature — Kor Scout Ally 1/3
> Flying

**P059b** — for `tribe-kor` the engine would bring:
**Farsight Adept** {2}{W} — Creature — Kor Wizard 3/3
> When this creature enters, you and target opponent each draw a card.

**P059c** — for `equipment` the engine would bring:
**Flayer Husk** {1} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +1/+1.
> Equip {2}

**P059d** — for `equipment` the engine would bring:
**Lightning Greaves** {2} — Artifact — Equipment
> Equipped creature has haste and shroud. (It can't be the target of spells or abilities.)
> Equip {0}

---

### C060
**Archfiend of the Dross** {2}{B}{B} — Creature — Phyrexian Demon 6/6
> Flying
> This creature enters with four oil counters on it.
> At the beginning of your upkeep, remove an oil counter from this creature. Then if it has no oil counters on it, you lose the game.
> Whenever a creature an opponent controls dies, its controller loses 2 life.

The engine says it looks for: `removal`, `oil`, `proliferate`

**P060a** — for `oil` the engine would bring:
**Charforger** {1}{B}{R} — Creature — Phyrexian Beast 2/3
> When this creature enters, create a 1/1 red Phyrexian Goblin creature token.
> Whenever another creature or artifact you control is put into a graveyard from the battlefield, put an oil counter on this creature.
> Remove three oil counters from this creature: Exile the top card of your library. You may play that card this turn.

**P060b** — for `oil` the engine would bring:
**Ichorplate Golem** {3} — Artifact Creature — Phyrexian Golem 2/3
> Whenever a creature you control enters, if it has one or more oil counters on it, put an oil counter on it.
> Creatures you control with oil counters on them get +1/+1.

**P060c** — for `removal` the engine would bring:
**Fear of Lost Teeth** {B} — Enchantment Creature — Nightmare 1/1
> When this creature dies, it deals 1 damage to any target and you gain 1 life.

**P060d** — for `removal` the engine would bring:
**Remorseless Punishment** {3}{B}{B} — Sorcery
> Target opponent loses 5 life unless that player discards two cards or sacrifices a creature or planeswalker of their choice. Repeat this process once.

**P060e** — for `proliferate` the engine would bring:
**Sword of Truth and Justice** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has protection from white and from blue.
> Whenever equipped creature deals combat damage to a player, put a +1/+1 counter on a creature you control, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Equip {2}

**P060f** — for `proliferate` the engine would bring:
**Contagion Clasp** {2} — Artifact
> When this artifact enters, put a -1/-1 counter on target creature.
> {4}, {T}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C061
**Warden of the Beyond** {2}{W} — Creature — Human Wizard 2/2
> Vigilance (Attacking doesn't cause this creature to tap.)
> This creature gets +2/+2 as long as an opponent owns a card in exile.

The engine says it looks for: `opp-exile`

**P061a** — for `opp-exile` the engine would bring:
**Prayer of Binding** {3}{W} — Enchantment
> Flash
> When this enchantment enters, exile up to one target nonland permanent an opponent controls until this enchantment leaves the battlefield. You gain 2 life.

**P061b** — for `opp-exile` the engine would bring:
**Divine Gambit** {W}{W} — Sorcery
> Exile target artifact, creature, or enchantment an opponent controls. That player may put a permanent card from their hand onto the battlefield.

---

### C062
**Magmatic Sprinter** {2}{R} — Creature — Phyrexian Warrior 3/2
> Haste
> When this creature enters, put two oil counters on target artifact or creature you control.
> At the beginning of your end step, return this creature to its owner's hand unless you remove two oil counters from it.

The engine says it looks for: `oil`, `proliferate`

**P062a** — for `oil` the engine would bring:
**Furnace Skullbomb** {1} — Artifact
> {1}, Sacrifice this artifact: Draw a card.
> {1}{R}, Sacrifice this artifact: Put two oil counters on target artifact or creature you control. Draw a card. Activate only as a sorcery.

**P062b** — for `oil` the engine would bring:
**Sawblade Scamp** {R} — Creature — Phyrexian Beast 1/1
> Haste
> Whenever you cast a noncreature spell, put an oil counter on this creature.
> {T}, Remove an oil counter from this creature: It deals 1 damage to each opponent.

**P062c** — for `proliferate` the engine would bring:
**Recon Craft Theta** {4} — Artifact — Vehicle 4/4
> Flying
> When this Vehicle enters, create a 0/0 blue Alien creature token. Put a +1/+1 counter on it.
> Whenever this Vehicle attacks, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Crew 2

**P062d** — for `proliferate` the engine would bring:
**Dramatist's Puppet** {4} — Artifact Creature — Construct 2/4
> When this creature enters, for each kind of counter on target permanent, put another counter of that kind on it or remove one from it.

---

### C063
**Reckless Bushwhacker** {2}{R} — Creature — Goblin Warrior Ally 2/1
> Surge {1}{R} (You may cast this spell for its surge cost if you or a teammate has cast another spell this turn.)
> Haste
> When this creature enters, if its surge cost was paid, other creatures you control get +1/+0 and gain haste until end of turn.

The engine says it looks for: `spells`, `second-spell`

**P063a** — for `second-spell` the engine would bring:
**Lightning Strike** {1}{R} — Instant
> Lightning Strike deals 3 damage to any target.

**P063b** — for `second-spell` the engine would bring:
**Gleeful Demolition** {R} — Sorcery
> Destroy target artifact. If you controlled that artifact, create three 1/1 red Phyrexian Goblin creature tokens.

**P063c** — for `spells` the engine would bring:
**Electrosiphon** {U}{U}{R} — Instant
> Counter target spell. You get an amount of {E} (energy counters) equal to its mana value.

**P063d** — for `spells` the engine would bring:
**Bring Low** {3}{R} — Instant
> Bring Low deals 3 damage to target creature. If that creature has a +1/+1 counter on it, Bring Low deals 5 damage to it instead.

---

### C064
**Shortcut to Mushrooms** {1}{G} — Enchantment
> When this enchantment enters, the Ring tempts you.
> At the beginning of your end step, if a permanent you controlled left the battlefield this turn, put a +1/+1 counter on target creature you control.

The engine says it looks for: `sac-outlet`, `food`, `ring`

**P064a** — for `ring` the engine would bring:
**Galadriel of Lothlórien** {1}{G}{U} — Legendary Creature — Elf Noble 3/3
> Whenever the Ring tempts you, if you chose a creature other than Galadriel as your Ring-bearer, scry 3.
> Whenever you scry, you may reveal the top card of your library. If a land card is revealed this way, put it onto the battlefield tapped.

**P064b** — for `ring` the engine would bring:
**The Ring Goes South** {3}{G} — Sorcery
> The Ring tempts you. Then reveal cards from the top of your library until you reveal X land cards, where X is the number of legendary creatures you control. Put those land cards onto the battlefield tapped and the rest on the bottom of your library in a random order.

**P064c** — for `food` the engine would bring:
**Curious Pair // Treats to Share** {1}{G} // {G} — Creature — Human Peasant // Sorcery — Adventure 1/3
>  // Create a Food token. (Then exile this card. You may cast the creature later from exile. A Food token is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P064d** — for `food` the engine would bring:
**Brandywine Farmer** {2}{G} — Creature — Halfling Peasant 1/1
> When this creature enters or leaves the battlefield, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P064e** — for `sac-outlet` the engine would bring:
**Zopandrel, Hunger Dominus** {5}{G}{G} — Legendary Creature — Phyrexian Horror 4/6
> Reach
> At the beginning of each combat, double the power and toughness of each creature you control until end of turn.
> {G/P}{G/P}, Sacrifice two other creatures: Put an indestructible counter on Zopandrel. ({G/P} can be paid with either {G} or 2 life.)

**P064f** — for `sac-outlet` the engine would bring:
**Golgari Guildmage** {B/G}{B/G} — Creature — Elf Shaman 2/2
> {4}{B}, Sacrifice a creature: Return target creature card from your graveyard to your hand.
> {4}{G}: Put a +1/+1 counter on target creature.

---

### C065
**Vraska, Soul of Stone** {U}{R}{W} — Legendary Creature — Gorgon Wizard 3/3
> Artifact creatures you control have vigilance.
> Whenever you cast a noncreature spell, create a 1/1 colorless Sculpture Treasure artifact creature token with "{T}, Sacrifice this token: Add one mana of any color."

The engine says it looks for: `noncreature`

**P065a** — for `noncreature` the engine would bring:
**Fiery Fall** {5}{R} — Instant
> Fiery Fall deals 5 damage to target creature.
> Basic landcycling {1}{R} ({1}{R}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P065b** — for `noncreature` the engine would bring:
**Jayemdae Tome** {4} — Artifact — Book
> {4}, {T}: Draw a card.

---

### C066
**Skullsnatcher** {1}{B} — Creature — Rat Ninja 2/1
> Ninjutsu {B} ({B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, exile up to two target cards from that player's graveyard.

The engine says it looks for: `evasion-granting`, `fliers`

**P066a** — for `fliers` the engine would bring:
**Voidwing Hybrid** {U}{B} — Creature — Phyrexian Bat 2/1
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When you proliferate, return this card from your graveyard to your hand.

**P066b** — for `fliers` the engine would bring:
**Necromancer's Familiar** {3}{B} — Creature — Bird Spirit 3/1
> Flying
> Hellbent — This creature has lifelink as long as you have no cards in hand.
> {B}, Discard a card: This creature gains indestructible until end of turn. Tap it.

**P066c** — for `evasion-granting` the engine would bring:
**Kitesail** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has flying.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P066d** — for `evasion-granting` the engine would bring:
**Inkling Mascot** {W}{B} — Creature — Inkling Cat 2/2
> Repartee — Whenever you cast an instant or sorcery spell that targets a creature, this creature gains flying until end of turn. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

---

### C067
**Master Thief** {2}{U}{U} — Creature — Human Rogue 2/2
> When this creature enters, gain control of target artifact for as long as you control this creature.

The engine says it looks for: `artifacts`

**P067a** — for `artifacts` the engine would bring:
**Veteran's Armaments** {2} — Kindred Artifact — Soldier Equipment
> Equipped creature has "Whenever this creature attacks or blocks, it gets +1/+1 until end of turn for each attacking creature."
> Whenever a Soldier creature enters, you may attach this Equipment to it.
> Equip {2}

**P067b** — for `artifacts` the engine would bring:
**Camera Launcher** {3} — Artifact Creature — Construct 2/2
> Exhaust — {3}: Put a +1/+1 counter on this creature. Create a 1/1 colorless Thopter artifact creature token with flying. (Activate each exhaust ability only once.)

---

### C068
**Temporary Insanity** {3}{R} — Instant
> Untap target creature with power less than the number of cards in your graveyard and gain control of it until end of turn. That creature gains haste until end of turn.

The engine says it looks for: `graveyard`, `sac-outlet`, `mill`

**P068a** — for `graveyard` the engine would bring:
**Stormshriek Feral // Flush Out** {4}{R} // {1}{R} — Creature — Dragon // Sorcery — Omen 3/3
> Flying, haste
> {1}{R}: This creature gets +1/+0 until end of turn. // Discard a card. If you do, draw two cards. (Then shuffle this card into its owner's library.)

**P068b** — for `graveyard` the engine would bring:
**Ral and the Implicit Maze** {3}{R}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — This Saga deals 2 damage to each creature and planeswalker your opponents control.
> II — You may discard a card. If you do, exile the top two cards of your library. You may play them until the end of your next turn.
> III — Create a Spellgorger Weird token. (It's a {2}{R} 2/2 Weird creature with "Whenever you cast a noncreature spell, put a +1/+1 counter on Spellgorger Weird.")

**P068c** — for `sac-outlet` the engine would bring:
**Heartfire** {1}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature or planeswalker.
> Heartfire deals 4 damage to any target.

**P068d** — for `sac-outlet` the engine would bring:
**Akul the Unrepentant** {B}{B}{R}{R} — Legendary Creature — Scorpion Dragon Rogue 5/5
> Flying, trample
> Sacrifice three other creatures: You may put a creature card from your hand onto the battlefield. Activate only as a sorcery and only once each turn.

**P068e** — for `mill` the engine would bring:
**Maestros Charm** {U}{B}{R} — Instant
> Choose one —
> • Look at the top five cards of your library. Put one of those cards into your hand and the rest into your graveyard.
> • Each opponent loses 3 life and you gain 3 life.
> • Maestros Charm deals 5 damage to target creature or planeswalker.

**P068f** — for `mill` the engine would bring:
**Heretic's Punishment** {4}{R} — Enchantment
> {3}{R}: Choose any target, then mill three cards. This enchantment deals damage to that permanent or player equal to the greatest mana value among the milled cards.

---

### C069
**Embrace Oblivion** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Destroy target creature or Spacecraft.

The engine says it looks for: `sacrifice`, `death-trigger`, `has:card+treasure|food|clues`

**P069a** — for `death-trigger` the engine would bring:
**Hornet Harasser** {2}{B}{B} — Creature — Goblin Shaman 2/2
> When this creature dies, target creature gets -2/-2 until end of turn.

**P069b** — for `death-trigger` the engine would bring:
**Testament Bearer** {3}{B} — Creature — Phyrexian Warrior 4/1
> When this creature dies, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

**P069c** — for `has:card+treasure|food|clues` the engine would bring:
**Boneyard Desecrator** {3}{B} — Creature — Zombie Mercenary 3/4
> Menace
> {1}{B}, Sacrifice another creature: Put a +1/+1 counter on this creature. If an outlaw was sacrificed this way, create a Treasure token. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)

**P069d** — for `has:card+treasure|food|clues` the engine would bring:
**Fain, the Broker** {2}{B} — Legendary Creature — Human Warlock 3/3
> {T}, Sacrifice a creature: Put two +1/+1 counters on target creature.
> {T}, Remove a counter from a creature you control: Create a Treasure token.
> {T}, Sacrifice an artifact: Create a 2/1 white and black Inkling creature token with flying.
> {3}{B}: Untap Fain.

**P069e** — for `sacrifice` the engine would bring:
**Sarpadian Empires, Vol. VII** {3} — Artifact — Book
> As this artifact enters, choose white Citizen, blue Camarid, black Thrull, red Goblin, or green Saproling.
> {3}, {T}: Create a 1/1 creature token of the chosen color and type.

**P069f** — for `sacrifice` the engine would bring:
**Hazel of the Rootbloom** {2}{B}{G} — Legendary Creature — Squirrel Druid 3/5
> {T}, Pay 2 life, Tap X untapped tokens you control: Add X mana in any combination of colors.
> At the beginning of your end step, create a token that's a copy of target token you control. If that token is a Squirrel, instead create two tokens that are copies of it.

---

### C070
**The Master, Gallifrey's End** {2}{B}{R} — Legendary Creature — Time Lord Rogue 4/3
> Make Them Pay — Whenever a nontoken artifact creature you control dies, you may exile it. If you do, choose an opponent with the most life among your opponents. That player faces a villainous choice — They lose 4 life, or you create a token that's a copy of that card.

The engine says it looks for: `tokens`, `has:artifact+creature`, `sac-outlet`

**P070a** — for `tokens` the engine would bring:
**Loyal Fire Sage** {2}{R} — Creature — Human Cleric Ally 3/3
> Firebending 1 (Whenever this creature attacks, add {R}. This mana lasts until end of combat.)
> {5}: Create a 1/1 white Ally creature token.

**P070b** — for `tokens` the engine would bring:
**Mr. House, President and CEO** {R}{W}{B} — Legendary Artifact Creature — Human 0/4
> Whenever you roll a 4 or higher, create a 3/3 colorless Robot artifact creature token. If you rolled 6 or higher, instead create that token and a Treasure token.
> {4}, {T}: Roll a six-sided die plus an additional six-sided die for each mana from Treasures spent to activate this ability.

**P070c** — for `has:artifact+creature` the engine would bring:
**Towashi Guide-Bot** {4} — Artifact Creature — Construct 2/1
> When this creature enters, put a +1/+1 counter on target creature you control.
> {4}, {T}: Draw a card. This ability costs {1} less to activate for each modified creature you control. (Equipment, Auras you control, and counters are modifications.)

**P070d** — for `has:artifact+creature` the engine would bring:
**Biblioplex Tomekeeper** {4} — Artifact Creature — Construct 3/4
> When this creature enters, choose up to one —
> • Target creature becomes prepared. (Only creatures with prepare spells can become prepared.)
> • Target creature becomes unprepared.

**P070e** — for `sac-outlet` the engine would bring:
**Thallid Omnivore** {3}{B} — Creature — Fungus 3/3
> {1}, Sacrifice another creature: This creature gets +2/+2 until end of turn. If a Saproling was sacrificed this way, you gain 2 life.

**P070f** — for `sac-outlet` the engine would bring:
**Blood for Bones** {3}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Return a creature card from your graveyard to the battlefield, then return another creature card from your graveyard to your hand.
