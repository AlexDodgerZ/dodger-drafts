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

