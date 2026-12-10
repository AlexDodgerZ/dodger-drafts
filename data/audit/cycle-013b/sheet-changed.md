# Pairing audit cycle-013b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-013b/A1.txt.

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
- `blood`: Spends Blood tokens without making them: "sacrifice a Blood token" (Wedding Security).
- `prepare`: Prepares other creatures, or copies prepared spells, and is no prepare creature itself (Skycoach Waypoint, Codie, Ravenous Codex).
- `opp-mill`: Counts or uses an opponent's graveyard and not its own (Nihilith, Expedition Lookout, Geth).
- `modal`: Rewards choosing modes: "you face a dilemma as you choose modes" (Captain Benjamin Sisko, Seven of Nine, Elim Garak).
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

### C018
**Eddie Brock // Venom, Lethal Protector** {2}{B} — Legendary Creature — Human Hero Villain // Legendary Creature — Symbiote Hero Villain 3/3
> When Eddie Brock enters, return target creature card with mana value 1 or less from your graveyard to the battlefield.
> {3}{B}{R}{G}: Transform Eddie Brock. Activate only as a sorcery. // Menace, trample, haste
> Whenever Venom attacks, you may sacrifice another creature. If you do, draw X cards, then you may put a permanent card with mana value X or less from your hand onto the battlefield, where X is the sacrificed creature's mana value.

The engine says it looks for: `graveyard`, `has:creature+mv<=1`, `mill`, `has:creature+etb+mv<=1`

**P018a** — for `graveyard` the engine would bring:
**Rakdos Guildmage** {B/R}{B/R} — Creature — Zombie Shaman 2/2
> ({B/R} can be paid with either {B} or {R}.)
> {3}{B}, Discard a card: Target creature gets -2/-2 until end of turn.
> {3}{R}: Create a 2/1 red Goblin creature token with haste. Exile it at the beginning of the next end step.

**P018b** — for `graveyard` the engine would bring:
**Songbird, Sonic Screamer** {1}{B} — Legendary Creature — Human Villain 2/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> Discard a card: Songbird gains flying until end of turn. (She can't be blocked except by creatures with flying or reach.)

**P018c** — for `has:creature+etb+mv<=1` the engine would bring:
**Barrier of Bones** {B} — Creature — Skeleton Wall 0/3
> Defender
> When this creature enters, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

**P018d** — for `has:creature+etb+mv<=1` the engine would bring:
**Mabel, Bitter Recluse** {B} — Legendary Creature — Mouse Warlock 1/1
> Deathtouch
> When Mabel enters, remove up to three counters from another target creature or planeswalker.

**P018e** — for `mill` the engine would bring:
**Renegade Reaper** {2}{B} — Creature — Angel Berserker 2/3
> Flying
> When this creature enters, mill four cards. If at least one Angel card is milled this way, you gain 4 life. (To mill a card, put the top card of your library into your graveyard.)

**P018f** — for `mill` the engine would bring:
**Discerning Taste** {2}{B} — Sorcery
> Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard. You gain life equal to the greatest power among creature cards put into your graveyard this way.

---

### C020
**Zoo Escapees** {1}{G} — Creature — Boar Rhino 2/2
> When this creature leaves the battlefield, create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")

The engine says it looks for: `sac-outlet`

**P020a** — for `sac-outlet` the engine would bring:
**The Golden Throne** {4} — Legendary Artifact
> Arcane Life-support — If you would lose the game, instead exile The Golden Throne and your life total becomes 1.
> A Thousand Souls Die Every Day — {T}, Sacrifice a creature: Add three mana in any combination of colors.

**P020b** — for `sac-outlet` the engine would bring:
**Momentous Fall** {2}{G}{G} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> You draw cards equal to the sacrificed creature's power, then you gain life equal to its toughness.

---

### C047
**Banishing Stroke** {5}{W} — Instant
> Put target artifact, creature, or enchantment on the bottom of its owner's library.
> Miracle {W} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

The engine says it looks for: `scry`, `top-manipulation`

**P047a** — for `scry` the engine would bring:
**Aang's Iceberg** {2}{W} — Enchantment
> Flash
> When this enchantment enters, exile up to one other target nonland permanent until this enchantment leaves the battlefield.
> Waterbend {3}: Sacrifice this enchantment. If you do, scry 2. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

**P047b** — for `scry` the engine would bring:
**Compassionate Healer** {1}{W} — Creature — Human Cleric Ally 2/2
> Whenever this creature becomes tapped, you gain 1 life and scry 1. (Look at the top card of your library. You may put it on the bottom.)

**P047c** — for `top-manipulation` the engine would bring:
**Carrot Cake** {1}{W} — Artifact — Food
> When this artifact enters and when you sacrifice it, create a 1/1 white Rabbit creature token and scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> {2}, {T}, Sacrifice this artifact: You gain 3 life.

**P047d** — for `top-manipulation` the engine would bring:
**Boon of Safety** {W} — Instant
> Put a shield counter on target creature. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)
> Scry 1.

---

### C066
**Demon Wall** {1}{B} — Artifact Creature — Demon Wall 3/3
> Defender
> Menace (This creature can't be blocked except by two or more creatures.)
> As long as this creature has a counter on it, it can attack as though it didn't have defender.
> {5}{B}: Put two +1/+1 counters on this creature.

The engine says it looks for: `counter-giver`, `proliferate`

**P066a** — for `proliferate` the engine would bring:
**Vat Emergence** {4}{B} — Sorcery
> Put target creature card from a graveyard onto the battlefield under your control. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P066b** — for `proliferate` the engine would bring:
**Dramatist's Puppet** {4} — Artifact Creature — Construct 2/4
> When this creature enters, for each kind of counter on target permanent, put another counter of that kind on it or remove one from it.

**P066c** — for `counter-giver` the engine would bring:
**Aron, Benalia's Ruin** {W}{W}{B} — Legendary Creature — Phyrexian Human 3/3
> Menace (This creature can't be blocked except by two or more creatures.)
> {W}{B}, {T}, Sacrifice another creature: Put a +1/+1 counter on each creature you control.

**P066d** — for `counter-giver` the engine would bring:
**Voidwing Hybrid** {U}{B} — Creature — Phyrexian Bat 2/1
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When you proliferate, return this card from your graveyard to your hand.

---

### C092
**Tsagan, Raider Warlord** {R}{W}{B} — Legendary Creature — Dinosaur Berserker 1/4
> Double strike
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Whenever Tsagan attacks, creatures you control get +1/+0 until end of turn for each creature you control with first strike or double strike.
> Max speed — Tsagan has deathtouch and other creatures you control have first strike.

The engine says it looks for: `has:creature+first_strike`, `drain`

**P092a** — for `has:creature+first_strike` the engine would bring:
**Reckless Lackey** {R} — Creature — Goblin Pirate 1/2
> First strike, haste
> {2}{R}, Sacrifice this creature: Draw a card and create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P092b** — for `has:creature+first_strike` the engine would bring:
**Consul's Lieutenant** {W}{W} — Creature — Human Soldier 2/1
> First strike
> Renown 1 (When this creature deals combat damage to a player, if it isn't renowned, put a +1/+1 counter on it and it becomes renowned.)
> Whenever this creature attacks, if it's renowned, other attacking creatures you control get +1/+1 until end of turn.

**P092c** — for `drain` the engine would bring:
**Let's Play a Game** {3}{B} — Sorcery
> Delirium — Choose one. If there are four or more card types among cards in your graveyard, choose one or more instead.
> • Creatures your opponents control get -1/-1 until end of turn.
> • Each opponent discards two cards.
> • Each opponent loses 3 life and you gain 3 life.

**P092d** — for `drain` the engine would bring:
**Delta Bloodflies** {1}{B} — Creature — Insect 1/2
> Flying
> Whenever this creature attacks, if you control a creature with a counter on it, each opponent loses 1 life.

---

### C128
**Biotech Specialist** {R}{G} — Creature — Insect Scientist 1/3
> When this creature enters, create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")
> Whenever you sacrifice an artifact, this creature deals 2 damage to target opponent.

The engine says it looks for: `artifacts`, `food`, `has:card+treasure|food|clues`

**P128a** — for `food` the engine would bring:
**Ignis Scientia** {1}{G}{U} — Legendary Creature — Human Advisor 2/2
> When Ignis Scientia enters, look at the top six cards of your library. You may put a land card from among them onto the battlefield tapped. Put the rest on the bottom of your library in a random order.
> I've Come Up with a New Recipe! — {1}{G}{U}, {T}: Exile target card from a graveyard. If a creature card was exiled this way, create a Food token.

**P128b** — for `food` the engine would bring:
**Orchard Strider** {4}{G}{G} — Creature — Treefolk 6/4
> When this creature enters, create two Food tokens. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Basic landcycling {1}{G} ({1}{G}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P128c** — for `has:card+treasure|food|clues` the engine would bring:
**Exhibition Magician** {2}{R} — Creature — Human Wizard 2/1
> When this creature enters, choose one —
> • Create a 1/1 green and white Citizen creature token.
> • Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P128d** — for `has:card+treasure|food|clues` the engine would bring:
**Torch the Witness** {X}{R} — Sorcery
> Torch the Witness deals twice X damage to target creature. If excess damage was dealt to that creature this way, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P128e** — for `artifacts` the engine would bring:
**Gene Pollinator** {G} — Artifact Creature — Robot Insect 1/2
> {T}, Tap an untapped permanent you control: Add one mana of any color.

**P128f** — for `artifacts` the engine would bring:
**Genesis Chamber** {2} — Artifact
> Whenever a nontoken creature enters, if this artifact is untapped, that creature's controller creates a 1/1 colorless Myr artifact creature token.

---

### C156
**Slumbering Dragon** {R} — Creature — Dragon 3/3
> Flying
> This creature can't attack or block unless it has five or more +1/+1 counters on it.
> Whenever a creature attacks you or a planeswalker you control, put a +1/+1 counter on this creature.

The engine says it looks for: `counter-giver`, `proliferate`

**P156a** — for `proliferate` the engine would bring:
**Volt Charge** {2}{R} — Instant
> Volt Charge deals 3 damage to any target. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P156b** — for `proliferate` the engine would bring:
**Staff of Compleation** {3} — Artifact
> {T}, Pay 1 life: Destroy target permanent you own.
> {T}, Pay 2 life: Add one mana of any color.
> {T}, Pay 3 life: Proliferate.
> {T}, Pay 4 life: Draw a card.
> {5}: Untap this artifact.

**P156c** — for `counter-giver` the engine would bring:
**Showdown of the Skalds** {2}{R}{W} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Exile the top four cards of your library. Until the end of your next turn, you may play those cards.
> II, III — Whenever you cast a spell this turn, put a +1/+1 counter on target creature you control.

**P156d** — for `counter-giver` the engine would bring:
**Wojek Bodyguard** {2}{R} — Creature — Human Soldier 3/3
> Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
> This creature can't attack or block alone.
