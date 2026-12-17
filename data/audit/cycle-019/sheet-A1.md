# Pairing audit cycle-019, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-019/A1.txt.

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
- `mana-sink`: Makes more mana than a hand can use and wants somewhere to put it (Axebane Guardian, Zhur-Taa Ancient).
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
- `day-night`: Day and night cards: a card that asks whether it is day or night, and the daybound cards themselves (like with like).
- `attacks-alone`: More rewards for attacking alone (like with like: they all land on one attacker).
- `drain`: Ways to make the opponent lose life: cards that check whether an opponent lost life this turn (spectacle, bloodthirst, speed).
- `top-manipulation`: Ways to set up the top of your library: miracles, and cards that play or reveal the top card.
- `extra-draw`: Extra card draw: cards that count the cards drawn in a turn ('your second card each turn', 'for each card you've drawn this turn', 'whenever you draw a card'). Plain card-draw stays a generic want.
- `charge-counters`: Charge counters: the few cards that put charge counters on other things or count them; all charge-counter cards also like proliferate.
- `death-payoff`: Rewards for creatures dying: asked for by sacrifice outlets, which already ask for things worth sacrificing.
- `empty-hand`: Wants your hand empty or nearly so: hellbent, "no cards in hand" (computed from the words). Like with like.
- `artifact-tokens`: Cards that make artifact tokens (for cards that count or reward artifact tokens, not artifacts in general).
- `lands-in-graveyard`: Ways to put your own lands into the graveyard (for cards that count, return or reward land cards there).
- `vigilance`: Creatures and Vehicles with vigilance, their own or one they give themselves under a condition (computed from the keyword).
- `double-strike`: Creatures and Vehicles with double strike, their own or one they give themselves under a condition (computed from the keyword).
- `first-strike`: Creatures and Vehicles with first strike, their own or one they give themselves under a condition (computed from the keyword).
- `deathtouch`: Creatures and Vehicles with deathtouch, their own or one they give themselves under a condition (computed from the keyword).
- `haste`: Creatures and Vehicles with haste, their own or one they give themselves under a condition (computed from the keyword).
- `hexproof`: Creatures and Vehicles with hexproof, their own or one they give themselves under a condition (computed from the keyword).
- `indestructible`: Creatures and Vehicles with indestructible, their own or one they give themselves under a condition (computed from the keyword).
- `lifelink`: Creatures and Vehicles with lifelink, their own or one they give themselves under a condition (computed from the keyword).
- `menace`: Creatures and Vehicles with menace, their own or one they give themselves under a condition (computed from the keyword).
- `reach`: Creatures and Vehicles with reach, their own or one they give themselves under a condition (computed from the keyword).
- `trample`: Creatures and Vehicles with trample, their own or one they give themselves under a condition (computed from the keyword).
- `ward`: Creatures and Vehicles with ward, their own or one they give themselves under a condition (computed from the keyword).
- `discounted-highcost`: A card with mana value 4 or more that has a way to cost less: delve, affinity, convoke, improvise, emerge, evoke, madness, suspend, "this spell costs less", an alternative cost (computed).
- `freeze`: Keeps an opposing permanent tapped past this turn: stun counters, "doesn't untap during its controller's next untap step" (computed). A freeze that does not tap by itself asks for `tapper`.
- `land-creatures`: Lands that become creatures, for cards that reward "land creatures you control".
- `mutate`: Has mutate or rewards mutating (computed from the keyword). Mutate cards want each other and a non-Human creature to mutate onto (`has:creature+not:human`).
- `targeted-ability`: Permanents with an activated or triggered ability that targets, for "becomes the target of an ability you control" (Loki, God of Mischief).
- `kill`: Removal that kills, for cards that pay off when a creature dies (morbid, "whenever a creature an opponent controls dies").
- `enters-ability`: A noncreature permanent with an enters ability (computed): Oblivion Ring, Mesmerizing Dose. No need asks for it by name; the word `etb` inside a joined need reads it too, so `has:permanent+etb` brings these and plain `etb` (flicker) stays creatures.
- `taps-own`: Ways to tap your own creatures, for "whenever this creature becomes tapped" and untap-symbol costs.
- `pays-life`: Cards that cost you life, for "whenever you lose life" and low-life payoffs (Death's Shadow).
- `self-damage`: Ways to damage your own creatures, for enrage and "whenever this creature is dealt damage".
- `sacrifice-fodder`: Fodder for a card that sacrifices your creatures. Joined to a type it is typed fodder: `has:goblin|goblin_token+sacrifice-fodder` (Goblin Turncoat).
- `repeatable-ability`: A permanent with an activated ability that costs mana, no tap, and can be used more than once a turn at instant speed (computed): the last clause of Alex's mana-sink rule, kept apart because firebending asks for exactly it. Asked for through `has:instant|flash|repeatable-ability`.
- `big-creatures`: Creatures with power 4 or more.
- `land-destruction`: Destroys, exiles or makes a player sacrifice lands (computed): Stone Rain, Pillage, Ghost Quarter, Invader Parasite. No need asks for it yet.
- `graveyard-exile`: Cards that exile from your own graveyard, for "whenever one or more cards leave your graveyard".
- `valiant-abilities`: Abilities that target your own creatures, for valiant and "becomes the target of a spell or ability you control".
- `targets-opponent`: Ways to commit a crime.
- `five-color`: A cost in all five colors, converge or sunburst: looking for mana of any color (Worldheart Phoenix).
- `protection`: Has protection from something (computed from the keyword).
- `landfall`: Lands entering beyond one per turn.
- `creatures`: Lots of creatures.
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
- `evasion`: A creature that gets past blockers, by any means: flying, menace, trample, shadow, fear, intimidate, skulk, horsemanship, or "can't be blocked". The parent of `fliers` on the needs side (Alex, 15 Dec 2026). Asked for by Auras and Equipment that reward hitting the player.
- `fixing`: Mana fixing: lands and mana sources that make two or more colors. Asked for by gold cards with three or more colored mana symbols (hybrid symbols not counted). A want only: it pairs, and never carries a score gap unless it is the card's only need.
- `recursion`: Returns cards from your graveyard to your hand or to play (the role `recursion`), for "whenever one or more cards leave your graveyard" (Alex on Teval's Judgment, 17 Dec 2026).
- `tribe-x`: creatures of that type (changelings and makers of such tokens count). `has:...`: any card matching every condition. `card:Name`: that card.

## Cards

### C001
**Unlucky Cabbage Merchant** {1}{G} — Creature — Human Citizen 2/2
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Whenever you sacrifice a Food, you may search your library for a basic land card and put it onto the battlefield tapped. If you search your library this way, put this creature on the bottom of its owner's library, then shuffle.

The engine says it looks for: `food`

**P001a** — for `food` the engine would bring:
**The Cabbage Merchant** {2}{G} — Legendary Creature — Human Citizen 2/2
> Whenever an opponent casts a noncreature spell, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Whenever a creature deals combat damage to you, sacrifice a Food token.
> Tap two untapped Foods you control: Add one mana of any color.

**P001b** — for `food` the engine would bring:
**Pizza Face, Gastromancer** {3}{B}{G} — Legendary Artifact Creature — Food Mutant 2/4
> When Pizza Face enters, create a Food token.
> Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, put three +1/+1 counters on up to one other target artifact or creature. If it isn't a creature, it becomes a 0/0 Mutant creature in addition to its other types.
> {10}, {T}, Sacrifice Pizza Face: You gain 15 life.

---

### C002
**Kokusho, the Evening Star** {4}{B}{B} — Legendary Creature — Dragon Spirit 5/5
> Flying
> When Kokusho dies, each opponent loses 5 life. You gain life equal to the life lost this way.

The engine says it looks for: `sac-outlet`

**P002a** — for `sac-outlet` the engine would bring:
**Skullport Merchant** {2}{B} — Creature — Dwarf Citizen 1/4
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> {1}{B}, Sacrifice another creature or a Treasure: Draw a card.

**P002b** — for `sac-outlet` the engine would bring:
**Ayara, First of Locthwain** {B}{B}{B} — Legendary Creature — Elf Noble 2/3
> Whenever Ayara or another black creature you control enters, each opponent loses 1 life and you gain 1 life.
> {T}, Sacrifice another black creature: Draw a card.

---

### C003
**Living History** {1}{R} — Enchantment
> When this enchantment enters, create a 2/2 red and white Spirit creature token.
> Whenever you attack, if a card left your graveyard this turn, target attacking creature gets +2/+0 until end of turn.

The engine says it looks for: `graveyard`, `graveyard-ability`, `recursion`, `graveyard-exile`, `reanimation`

**P003a** — for `reanimation` the engine would bring:
**Alesha, Who Smiles at Death** {2}{R} — Legendary Creature — Human Warrior 3/2
> First strike
> Whenever Alesha attacks, you may pay {W/B}{W/B}. If you do, return target creature card with power 2 or less from your graveyard to the battlefield tapped and attacking.

**P003b** — for `reanimation` the engine would bring:
**Nicol Bolas, the Ravager // Nicol Bolas, the Arisen** {1}{U}{B}{R} — Legendary Creature — Elder Dragon // Legendary Planeswalker — Bolas 4/4
> Flying
> When Nicol Bolas enters, each opponent discards a card.
> {4}{U}{B}{R}: Exile Nicol Bolas, then return him to the battlefield transformed under his owner's control. Activate only as a sorcery. // +2: Draw two cards.
> −3: Nicol Bolas deals 10 damage to target creature or planeswalker.
> −4: Put target creature or planeswalker card from a graveyard onto the battlefield under your control.
> −12: Exile all but the bottom card of target player's library.

**P003c** — for `graveyard-exile` the engine would bring:
**Grim Lavamancer** {R} — Creature — Human Wizard 1/1
> {R}, {T}, Exile two cards from your graveyard: This creature deals 2 damage to any target.

**P003d** — for `graveyard-exile` the engine would bring:
**Alex Wilder, Runaway** {1}{R} — Legendary Creature — Human Hero Villain 1/3
> Whenever Alex Wilder or another creature you control enters, if you cast it from anywhere other than your hand, it gets +2/+0 and gains haste until end of turn.
> Escape—{2}{R}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

**P003e** — for `graveyard-ability` the engine would bring:
**Maximize Velocity** {R} — Sorcery
> Target creature gets +1/+1 and gains haste until end of turn.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P003f** — for `graveyard-ability` the engine would bring:
**Faithless Looting** {R} — Sorcery
> Draw two cards, then discard two cards.
> Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C004
**Down in the Valley** {2}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I — Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> II — This Saga gains "Landfall — Whenever a land you control enters, create a 1/1 green Elf creature token."
> III, IV — Elves you control get +1/+0 and gain vigilance until end of turn.

The engine says it looks for: `landfall`

**P004a** — for `landfall` the engine would bring:
**Edge of Autumn** {1}{G} — Sorcery
> If you control four or fewer lands, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> Cycling—Sacrifice a land. (Sacrifice a land, Discard this card: Draw a card.)

**P004b** — for `landfall` the engine would bring:
**Dance of the Tumbleweeds** {1}{G} — Sorcery
> Spree (Choose one or more additional costs.)
> + {1} — Search your library for a basic land card or a Desert card, put it onto the battlefield, then shuffle.
> + {3} — Create an X/X green Elemental creature token, where X is the number of lands you control.

---

### C005
**Cunning Lethemancer** {2}{B} — Creature — Human Wizard 2/2
> At the beginning of your upkeep, each player discards a card.

The engine says it looks for: `graveyard-ability`

**P005a** — for `graveyard-ability` the engine would bring:
**Forbidden Alchemy** {2}{U} — Instant
> Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard.
> Flashback {6}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P005b** — for `graveyard-ability` the engine would bring:
**Rotten Reunion** {B} — Instant
> Exile up to one target card from a graveyard. Create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)
> Flashback {1}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C006
**Jeskai Windscout** {2}{U} — Creature — Bird Scout 2/1
> Flying
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)

The engine says it looks for: `noncreature`

**P006a** — for `noncreature` the engine would bring:
**Zephyr Charge** {1}{U} — Enchantment
> {1}{U}: Target creature gains flying until end of turn.

**P006b** — for `noncreature` the engine would bring:
**Gorgon's Head** {1} — Artifact — Equipment
> Equipped creature has deathtouch.
> Equip {2}

---

### C007
**Wonder** {3}{U} — Creature — Incarnation 2/2
> Flying
> As long as this card is in your graveyard and you control an Island, creatures you control have flying.

The engine says it looks for: `graveyard`, `discard`, `mill`, `saboteur`

**P007a** — for `saboteur` the engine would bring:
**Undercover Crocodelf** {4}{G}{U} — Creature — Elf Crocodile Detective 5/5
> Whenever this creature deals combat damage to a player, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Disguise {3}{G/U}{G/U} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

**P007b** — for `saboteur` the engine would bring:
**Elder Mastery** {3}{U}{B}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +3/+3 and has flying.
> Whenever enchanted creature deals damage to a player, that player discards two cards.

**P007c** — for `discard` the engine would bring:
**Thoughtflare** {3}{U}{R} — Instant
> Draw four cards, then discard two cards.

**P007d** — for `discard` the engine would bring:
**Teo, Spirited Glider** {3}{U} — Legendary Creature — Human Pilot Ally 1/4
> Flying
> Whenever one or more creatures you control with flying attack, draw a card, then discard a card. When you discard a nonland card this way, put a +1/+1 counter on target creature you control.

**P007e** — for `graveyard` the engine would bring:
**The Clone Saga** {3}{U} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Surveil 3.
> II — When you next cast a creature spell this turn, copy it, except the copy isn't legendary.
> III — Choose a card name. Whenever a creature with the chosen name deals combat damage to a player this turn, draw a card.

**P007f** — for `graveyard` the engine would bring:
**Etherwrought Page** {1}{W}{U}{B} — Artifact
> At the beginning of your upkeep, choose one —
> • You gain 2 life.
> • Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)
> • Each opponent loses 1 life.

---

### C008
**The Book of Exalted Deeds** {W}{W}{W} — Legendary Artifact — Book
> At the beginning of your end step, if you gained 3 or more life this turn, create a 3/3 white Angel creature token with flying.
> {W}{W}{W}, {T}, Exile The Book of Exalted Deeds: Put an enlightened counter on target Angel. It gains "You can't lose the game and your opponents can't win the game." Activate only as a sorcery.

The engine says it looks for: `lifegain`, `tribe-angel`

**P008a** — for `tribe-angel` the engine would bring:
**Starfield Shepherd** {3}{W}{W} — Creature — Angel 3/2
> Flying
> When this creature enters, search your library for a basic Plains card or a creature card with mana value 1 or less, reveal it, put it into your hand, then shuffle.
> Warp {1}{W} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

**P008b** — for `tribe-angel` the engine would bring:
**Battle at the Helvault** {4}{W}{W} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I, II — For each player, exile up to one target non-Saga, nonland permanent that player controls until this Saga leaves the battlefield.
> III — Create Avacyn, a legendary 8/8 white Angel creature token with flying, vigilance, and indestructible.

**P008c** — for `lifegain` the engine would bring:
**Sheoldred's Restoration** {3}{B} — Sorcery
> Kicker {2}{W} (You may pay an additional {2}{W} as you cast this spell.)
> Return target creature card from your graveyard to the battlefield. If this spell was kicked, you gain life equal to that card's mana value. Otherwise, you lose that much life.
> Exile Sheoldred's Restoration.

**P008d** — for `lifegain` the engine would bring:
**Rune of Sustenance** {1}{W} — Enchantment — Aura Rune
> Enchant permanent
> When this Aura enters, draw a card.
> As long as enchanted permanent is a creature, it has lifelink.
> As long as enchanted permanent is an Equipment, it has "Equipped creature has lifelink."

---

### C009
**Sensational Spider-Man** {1}{W}{U} — Legendary Creature — Spider Human Hero 3/3
> Whenever Sensational Spider-Man attacks, tap target creature defending player controls and put a stun counter on it. Then you may remove up to three stun counters from among all permanents. Draw cards equal to the number of stun counters removed this way.

The engine says it looks for: `freeze`

**P009a** — for `freeze` the engine would bring:
**Scion of Stygia** {2}{U} — Creature — Tiefling Shaman 2/1
> Flash
> Cone of Cold — When this creature enters, choose target creature an opponent controls, then roll a d20.
> 1—9 | Tap that creature.
> 10—20 | Tap that creature. It doesn't untap during its controller's next untap step.

**P009b** — for `freeze` the engine would bring:
**Infinite Coursework** {2}{U} — Enchantment — Aura
> Enchant creature
> When this Aura enters, tap enchanted creature. It becomes unprepared.
> Enchanted creature loses all abilities and doesn't untap during its controller's untap step.

---

### C010
**Canopy Gargantuan** {5}{G}{G} — Creature — Dragon 7/7
> Flying, ward {2}
> At the beginning of your upkeep, put a number of +1/+1 counters on each other creature you control equal to that creature's toughness.

The engine says it looks for: `high-toughness`

**P010a** — for `high-toughness` the engine would bring:
**Toph, Earthbending Master** {3}{G} — Legendary Creature — Human Warrior Ally 2/4
> Landfall — Whenever a land you control enters, you get an experience counter.
> Whenever you attack, earthbend X, where X is the number of experience counters you have. (Target land you control becomes a 0/0 creature with haste that's still a land. Put X +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

**P010b** — for `high-toughness` the engine would bring:
**Dina, Soul Steeper** {B}{G} — Legendary Creature — Dryad Druid 1/3
> Whenever you gain life, each opponent loses 1 life.
> {1}, Sacrifice another creature: Dina gets +X/+0 until end of turn, where X is the sacrificed creature's power.

---

### C011
**Jagged Poppet** {1}{B}{R} — Creature — Ogre Warrior 3/4
> Whenever this creature is dealt damage, discard that many cards.
> Hellbent — Whenever this creature deals combat damage to a player, if you have no cards in hand, that player discards cards equal to the damage.

The engine says it looks for: `discard`, `evasion-granting`, `graveyard-ability`, `empty-hand`, `self-damage`

**P011a** — for `empty-hand` the engine would bring:
**Taste for Mayhem** {R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+0.
> Hellbent — Enchanted creature gets an additional +2/+0 as long as you have no cards in hand.

**P011b** — for `empty-hand` the engine would bring:
**Tragic Fall** {1}{B} — Instant
> Target creature gets -3/-3 until end of turn.
> Hellbent — That creature gets -13/-13 until end of turn instead if you have no cards in hand.

**P011c** — for `self-damage` the engine would bring:
**Electric Seaweed** {2}{R}{R} — Creature — Plant Wall 0/4
> Defender, haste
> When this creature enters, until end of turn, whenever another creature dies, this creature deals 1 damage to each non-Wall creature.
> {T}: This creature deals 1 damage to any target.

**P011d** — for `self-damage` the engine would bring:
**Embermage Goblin** {3}{R} — Creature — Goblin Wizard 1/1
> When this creature enters, you may search your library for a card named Embermage Goblin, reveal it, put it into your hand, then shuffle.
> {T}: This creature deals 1 damage to any target.

**P011e** — for `discard` the engine would bring:
**Seize the Spoils** {2}{R} — Sorcery
> As an additional cost to cast this spell, discard a card.
> Draw two cards and create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P011f** — for `discard` the engine would bring:
**Rise of Extus** {4}{W/B}{W/B} — Sorcery
> Exile target creature. Exile up to one target instant or sorcery card from a graveyard.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

---

### C012
**Human Torch** {3}{R} — Legendary Creature — Human Hero 3/2
> At the beginning of combat on your turn, if you've cast a noncreature spell this turn, Human Torch gains flying, double strike, and haste until end of turn.
> Whenever Human Torch attacks, you may pay {R}{G}{W}{U}. If you do, until end of turn, whenever he deals combat damage to an opponent, he deals that much damage to each other opponent.

The engine says it looks for: `evasion-granting`, `noncreature`

**P012a** — for `evasion-granting` the engine would bring:
**Tom Paris, Risk-Taker** {4}{U}{R} — Legendary Creature — Human Pilot 4/4
> Seek out — Whenever you draw your second card each turn, creatures you control gain flying, double strike, vigilance, and haste until end of turn.

**P012b** — for `evasion-granting` the engine would bring:
**Atarka Pummeler** {4}{R} — Creature — Ogre Warrior 4/5
> Formidable — {3}{R}{R}: Creatures you control gain menace until end of turn. Activate only if creatures you control have total power 8 or greater. (They can't be blocked except by two or more creatures.)

**P012c** — for `noncreature` the engine would bring:
**Lightning Spear** {1}{R} — Artifact — Equipment
> Equipped creature gets +1/+0 and has trample.
> {2}{R}, Sacrifice this Equipment: It deals 3 damage to any target.
> Equip {1}

**P012d** — for `noncreature` the engine would bring:
**Heartfire** {1}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature or planeswalker.
> Heartfire deals 4 damage to any target.

---

### C013
**Professor Hulk** {4}{U}{U} — Legendary Creature — Gamma Scientist Hero 6/6
> Trample
> Whenever Professor Hulk deals combat damage to a player, draw that many cards.

The engine says it looks for: `evasion-granting`

**P013a** — for `evasion-granting` the engine would bring:
**Deepchannel Mentor** {5}{U} — Creature — Merfolk Rogue 2/2
> Blue creatures you control can't be blocked.

**P013b** — for `evasion-granting` the engine would bring:
**Drake Umbra** {4}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +3/+3 and has flying.
> Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

---

### C014
**Agility Bobblehead** {3} — Artifact — Bobblehead
> {T}: Add one mana of any color.
> {3}, {T}: Up to X target creatures you control each gain haste until end of turn and can't be blocked this turn except by creatures with haste, where X is the number of Bobbleheads you control as you activate this ability.

The engine says it looks for: `has:bobblehead`, `saboteur`

**P014a** — for `saboteur` the engine would bring:
**Mana Skimmer** {3}{B} — Creature — Leech 2/2
> Flying
> Whenever this creature deals damage to a player, tap target land that player controls. That land doesn't untap during its controller's next untap step.

**P014b** — for `saboteur` the engine would bring:
**Guildpact Informant** {2}{U} — Creature — Faerie Rogue 1/1
> Flying
> Whenever this creature deals combat damage to a player or planeswalker, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P014c** — for `has:bobblehead` the engine would bring:
**Intelligence Bobblehead** {3} — Artifact — Bobblehead
> {T}: Add one mana of any color.
> {5}, {T}: Draw X cards, where X is the number of Bobbleheads you control.

**P014d** — for `has:bobblehead` the engine would bring:
**Strength Bobblehead** {3} — Artifact — Bobblehead
> {T}: Add one mana of any color.
> {3}, {T}: Put X +1/+1 counters on target creature, where X is the number of Bobbleheads you control. Activate only as a sorcery.

---

### C015
**The Kami War // O-Kagachi Made Manifest** {1}{W}{U}{B}{R}{G} — Enchantment — Saga // Enchantment Creature — Dragon Spirit
> (As this Saga enters and after your draw step, add a lore counter.)
> I — Exile target nonland permanent an opponent controls.
> II — Return up to one other target nonland permanent to its owner's hand. Then each opponent discards a card.
> III — Exile this Saga, then return it to the battlefield transformed under your control. // O-Kagachi Made Manifest is all colors.
> Flying, trample
> Whenever this creature attacks, defending player chooses a nonland card in your graveyard. Return that card to your hand. This creature gets +X/+0 until end of turn, where X is the mana value of that card.

The engine says it looks for: `graveyard`, `five-color`, `mill`, `discard`, `lands-in-graveyard`, `fixing`

**P015a** — for `five-color` the engine would bring:
**Bender's Waterskin** {3} — Artifact
> Untap this artifact during each other player's untap step.
> {T}: Add one mana of any color.

**P015b** — for `five-color` the engine would bring:
**Open the Omenpaths** {2}{R} — Instant
> Choose one —
> • Add two mana of any one color and two mana of any other color. Spend this mana only to cast creature or enchantment spells.
> • Creatures you control get +1/+0 until end of turn.

**P015c** — for `lands-in-graveyard` the engine would bring:
**Goblin Razerunners** {2}{R}{R} — Creature — Goblin Warrior 3/4
> {1}{R}, Sacrifice a land: Put a +1/+1 counter on this creature.
> At the beginning of your end step, you may have this creature deal damage equal to the number of +1/+1 counters on it to target player or planeswalker.

**P015d** — for `lands-in-graveyard` the engine would bring:
**Compulsive Research** {2}{U} — Sorcery
> Target player draws three cards. Then that player discards two cards unless they discard a land card.

**P015e** — for `graveyard` the engine would bring:
**Banishing Betrayal** {1}{U} — Instant
> Return target nonland permanent to its owner's hand. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P015f** — for `graveyard` the engine would bring:
**Glimpse the Future** {2}{U} — Sorcery
> Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

---

### C016
**Qiqirn Merchant** {2}{U} — Creature — Beast Citizen 1/4
> {1}, {T}: Draw a card, then discard a card.
> {7}, {T}, Sacrifice this creature: Draw three cards. This ability costs {1} less to activate for each Town you control.

The engine says it looks for: `has:town`, `graveyard-ability`

(no card in the pool supplies `has:town`)

**P016c** — for `graveyard-ability` the engine would bring:
**Screaming Swarm** {5}{U} — Creature — Bird Horror 4/4
> Flying
> Whenever you attack with one or more creatures, target player mills that many cards. (To mill a card, a player puts the top card of their library into their graveyard.)
> {2}{U}: Put this card from your graveyard into your library second from the top.

**P016d** — for `graveyard-ability` the engine would bring:
**Arcane Infusion** {U}{R} — Instant
> Look at the top four cards of your library. You may reveal an instant or sorcery card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
> Flashback {3}{U}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C017
**Formidable Speaker** {2}{G} — Creature — Elf Druid 2/4
> When this creature enters, you may discard a card. If you do, search your library for a creature card, reveal it, put it into your hand, then shuffle.
> {1}, {T}: Untap another target permanent.

The engine says it looks for: `tap-ability`, `graveyard-ability`

**P017a** — for `graveyard-ability` the engine would bring:
**Kheru Goldkeeper** {1}{B}{G}{U} — Creature — Dragon 3/3
> Flying
> Whenever one or more cards leave your graveyard during your turn, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Renew — {2}{B}{G}{U}, Exile this card from your graveyard: Put two +1/+1 counters and a flying counter on target creature. Activate only as a sorcery.

**P017b** — for `graveyard-ability` the engine would bring:
**Rocket-Powered Goblin Glider** {3} — Artifact — Equipment
> When this Equipment enters, if it was cast from your graveyard, attach it to target creature you control.
> Equipped creature gets +2/+0 and has flying and haste.
> Equip {2}
> Mayhem {2}

**P017c** — for `tap-ability` the engine would bring:
**Kazandu Tuskcaller** {1}{G} — Creature — Human Shaman 1/1
> Level up {1}{G} ({1}{G}: Put a level counter on this. Level up only as a sorcery.)
> LEVEL 2-5
> 1/1
> {T}: Create a 3/3 green Elephant creature token.
> LEVEL 6+
> 1/1
> {T}: Create two 3/3 green Elephant creature tokens.

**P017d** — for `tap-ability` the engine would bring:
**Selesnya Evangel** {G}{W} — Creature — Elf Shaman 1/2
> {1}, {T}, Tap an untapped creature you control: Create a 1/1 green Saproling creature token.

---

### C018
**Sharding Sphinx** {4}{U}{U} — Artifact Creature — Sphinx 4/4
> Flying
> Whenever an artifact creature you control deals combat damage to a player, you may create a 1/1 blue Thopter artifact creature token with flying.

The engine says it looks for: `has:artifact+creature`, `evasion-granting`

**P018a** — for `evasion-granting` the engine would bring:
**Arcanum Wings** {1}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature has flying.
> Aura swap {2}{U} ({2}{U}: Exchange this Aura with an Aura card in your hand.)

**P018b** — for `evasion-granting` the engine would bring:
**Halimar Tidecaller** {2}{U} — Creature — Human Wizard Ally 2/3
> When this creature enters, you may return target card with awaken from your graveyard to your hand.
> Land creatures you control have flying.

**P018c** — for `has:artifact+creature` the engine would bring:
**Etherium Abomination** {3}{U}{B} — Artifact Creature — Horror 4/3
> Unearth {1}{U}{B} ({1}{U}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P018d** — for `has:artifact+creature` the engine would bring:
**Guidelight Optimizer** {1}{U} — Artifact Creature — Robot 2/1
> {T}: Add {U}. Spend this mana only to cast an artifact spell or activate an ability.

---

### C019
**It That Heralds the End** {1}{C} — Creature — Eldrazi Drone 2/2
> Colorless spells you cast with mana value 7 or greater cost {1} less to cast.
> Other colorless creatures you control get +1/+1.

The engine says it looks for: `has:creature+colorless`, `colorless-mana`, `has:card+colorless+mv>=7`

**P019a** — for `colorless-mana` the engine would bring:
**Talisman of Unity** {2} — Artifact
> {T}: Add {C}.
> {T}: Add {G} or {W}. This artifact deals 1 damage to you.

**P019b** — for `colorless-mana` the engine would bring:
**Pawn of Ulamog** {1}{B}{B} — Creature — Vampire Shaman 2/2
> Whenever this creature or another nontoken creature you control dies, you may create a 0/1 colorless Eldrazi Spawn creature token. It has "Sacrifice this token: Add {C}."

**P019c** — for `has:creature+colorless` the engine would bring:
**Hovermyr** {2} — Artifact Creature — Myr 1/2
> Flying, vigilance

**P019d** — for `has:creature+colorless` the engine would bring:
**Shrine Steward** {5} — Artifact Creature — Construct 3/2
> When this creature enters, you may search your library for an Aura or Shrine card, reveal it, put it into your hand, then shuffle.

**P019e** — for `has:card+colorless+mv>=7` the engine would bring:
**Necron Monolith** {7} — Artifact — Vehicle 7/7
> Flying, indestructible
> Eternity Gate — Whenever this Vehicle attacks, mill three cards. For each creature card milled this way, create a 2/2 black Necron Warrior artifact creature token.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

**P019f** — for `has:card+colorless+mv>=7` the engine would bring:
**Hand of Emrakul** {9} — Creature — Eldrazi 7/7
> You may sacrifice four Eldrazi Spawn rather than pay this spell's mana cost.
> Annihilator 1 (Whenever this creature attacks, defending player sacrifices a permanent of their choice.)

---

### C020
**Paleontologist's Pick-Axe // Dinosaur Headdress** {2} — Artifact — Equipment // Artifact — Equipment
> Whenever equipped creature attacks, draw a card, then discard a card.
> Equip {1}
> Craft with one or more creatures {5} ({5}, Exile this artifact, Exile one or more creatures you control and/or creature cards from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // When this Equipment enters, attach it to target creature you control.
> As this Equipment becomes attached to a creature, choose an exiled creature card used to craft this Equipment.
> Equipped creature is a copy of the last chosen card.
> Equip {2}

The engine says it looks for: `graveyard`, `graveyard-ability`

**P020a** — for `graveyard` the engine would bring:
**Wary Farmer** {1}{G/W}{G/W} — Creature — Kithkin Citizen 3/3
> At the beginning of your end step, if another creature entered the battlefield under your control this turn, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P020b** — for `graveyard` the engine would bring:
**Locke, Treasure Hunter** {1}{B}{R} — Legendary Creature — Human Rogue 2/3
> Locke can't be blocked by creatures with greater power.
> Mug — Whenever Locke attacks, each player mills a card. If a land card was milled this way, create a Treasure token. Until end of turn, you may cast a spell from among those cards.

**P020c** — for `graveyard-ability` the engine would bring:
**Aurora Eidolon** {3}{W} — Creature — Spirit 2/2
> {W}, Sacrifice this creature: Prevent the next 3 damage that would be dealt to any target this turn.
> Whenever you cast a multicolored spell, you may return this card from your graveyard to your hand.

**P020d** — for `graveyard-ability` the engine would bring:
**Greater Mossdog** {3}{G} — Creature — Plant Dog 3/3
> Dredge 3 (If you would draw a card, you may mill three cards instead. If you do, return this card from your graveyard to your hand.)

---

### C021
**Lorehold Archivist // Restore Relic** {1}{R}{W} // {2}{R}{W} — Creature — Dwarf Artificer // Sorcery 3/2
> First strike
> At the beginning of your upkeep, if there are three or more artifact and/or creature cards in your graveyard, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Exile target artifact or creature card from your graveyard. Create a token that's a copy of it.

The engine says it looks for: `graveyard`, `death-trigger`, `mill`, `discard`, `artifacts`

**P021a** — for `discard` the engine would bring:
**Discerning Peddler** {1}{R} — Creature — Human Rogue 2/2
> When this creature enters, you may discard a card. If you do, draw a card.

**P021b** — for `discard` the engine would bring:
**Channeled Force** {2}{U}{R} — Instant
> As an additional cost to cast this spell, discard X cards.
> Target player draws X cards. Channeled Force deals X damage to up to one target creature or planeswalker.

**P021c** — for `graveyard` the engine would bring:
**Kozilek, the Great Distortion** {8}{C}{C} — Legendary Creature — Eldrazi 12/12
> When you cast this spell, if you have fewer than seven cards in hand, draw cards equal to the difference.
> Menace
> Discard a card with mana value X: Counter target spell with mana value X.

**P021d** — for `graveyard` the engine would bring:
**Narset of the Ancient Way** {1}{U}{R}{W} — Legendary Planeswalker — Narset
> +1: You gain 2 life. Add {U}, {R}, or {W}. Spend this mana only to cast a noncreature spell.
> −2: Draw a card, then you may discard a card. When you discard a nonland card this way, Narset deals damage equal to that card's mana value to target creature or planeswalker.
> −6: You get an emblem with "Whenever you cast a noncreature spell, this emblem deals 2 damage to any target."

**P021e** — for `artifacts` the engine would bring:
**Sleeper Dart** {2} — Artifact
> When this artifact enters, draw a card.
> {T}, Sacrifice this artifact: Target creature doesn't untap during its controller's next untap step.

**P021f** — for `artifacts` the engine would bring:
**Skycloud Egg** {1} — Artifact
> {2}, {T}, Sacrifice this artifact: Add {W}{U}. Draw a card. (Activate only as an instant.)

---

### C022
**Raiyuu, Storm's Edge** {2}{R}{W} — Legendary Creature — Human Samurai 3/3
> First strike
> Whenever a Samurai or Warrior you control attacks alone, untap it. If it's the first combat phase of the turn, there is an additional combat phase after this phase.

The engine says it looks for: `tribe-samurai|warrior`, `attacks-alone`, `attack-trigger`

**P022a** — for `attacks-alone` the engine would bring:
**Angelic Benediction** {3}{W} — Enchantment
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
> Whenever a creature you control attacks alone, you may tap target creature.

**P022b** — for `attacks-alone` the engine would bring:
**Sigil of Valor** {2} — Artifact — Equipment
> Whenever equipped creature attacks alone, it gets +1/+1 until end of turn for each other creature you control.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P022c** — for `attack-trigger` the engine would bring:
**Ankle Shanker** {2}{R}{W}{B} — Creature — Goblin Berserker 2/2
> Haste
> Whenever this creature attacks, creatures you control gain first strike and deathtouch until end of turn.

**P022d** — for `attack-trigger` the engine would bring:
**Hardened Escort** {2}{W} — Creature — Human Soldier 2/4
> Whenever this creature attacks, another target creature you control gets +1/+0 and gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

**P022e** — for `tribe-samurai|warrior` the engine would bring:
**Krenko, Mob Boss** {2}{R}{R} — Legendary Creature — Goblin Warrior 3/3
> {T}: Create X 1/1 red Goblin creature tokens, where X is the number of Goblins you control.

**P022f** — for `tribe-samurai|warrior` the engine would bring:
**Moria Marauder** {R}{R} — Creature — Goblin Warrior 1/1
> Double strike
> Whenever a Goblin or Orc you control deals combat damage to a player, exile the top card of your library. You may play that card this turn.

---

### C023
**Vish Kal, Blood Arbiter** {4}{W}{B}{B} — Legendary Creature — Vampire 5/5
> Flying, lifelink
> Sacrifice a creature: Put X +1/+1 counters on Vish Kal, where X is the sacrificed creature's power.
> Remove all +1/+1 counters from Vish Kal: Target creature gets -1/-1 until end of turn for each +1/+1 counter removed this way.

The engine says it looks for: `death-payoff`, `fixing`

**P023a** — for `fixing` the engine would bring:
**Marching Duodrone** {2} — Artifact Creature — Construct 2/2
> Whenever this creature attacks, each player creates a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P023b** — for `fixing` the engine would bring:
**Spider-Bot** {2} — Artifact Creature — Spider Robot Scout 2/1
> Reach
> When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

**P023c** — for `death-payoff` the engine would bring:
**Venerated Stormsinger** {3}{B} — Creature — Orc Cleric 3/3
> Mobilize 1 (Whenever this creature attacks, create a tapped and attacking 1/1 red Warrior creature token. Sacrifice it at the beginning of the next end step.)
> Whenever this creature or another creature you control dies, each opponent loses 1 life and you gain 1 life.

**P023d** — for `death-payoff` the engine would bring:
**Galvanic Juggernaut** {4} — Artifact Creature — Juggernaut 5/5
> This creature attacks each combat if able.
> This creature doesn't untap during your untap step.
> Whenever another creature dies, untap this creature.

---

### C024
**Greasefang, Okiba Boss** {1}{W}{B} — Legendary Creature — Rat Pilot 4/3
> At the beginning of combat on your turn, return target Vehicle card from your graveyard to the battlefield. It gains haste. Return it to its owner's hand at the beginning of your next end step.

The engine says it looks for: `vehicles`, `discard`, `mill`

**P024a** — for `vehicles` the engine would bring:
**Consulate Dreadnought** {1} — Artifact — Vehicle 7/11
> Crew 6 (Tap any number of creatures you control with total power 6 or more: This Vehicle becomes an artifact creature until end of turn.)

**P024b** — for `vehicles` the engine would bring:
**Raiders' Karve** {3} — Artifact — Vehicle 4/4
> Whenever this Vehicle attacks, look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P024c** — for `discard` the engine would bring:
**Jagged Poppet** {1}{B}{R} — Creature — Ogre Warrior 3/4
> Whenever this creature is dealt damage, discard that many cards.
> Hellbent — Whenever this creature deals combat damage to a player, if you have no cards in hand, that player discards cards equal to the damage.

**P024d** — for `discard` the engine would bring:
**Paleontologist's Pick-Axe // Dinosaur Headdress** {2} — Artifact — Equipment // Artifact — Equipment
> Whenever equipped creature attacks, draw a card, then discard a card.
> Equip {1}
> Craft with one or more creatures {5} ({5}, Exile this artifact, Exile one or more creatures you control and/or creature cards from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // When this Equipment enters, attach it to target creature you control.
> As this Equipment becomes attached to a creature, choose an exiled creature card used to craft this Equipment.
> Equipped creature is a copy of the last chosen card.
> Equip {2}

**P024e** — for `mill` the engine would bring:
**Ashiok, Dream Render** {1}{U/B}{U/B} — Legendary Planeswalker — Ashiok
> Spells and abilities your opponents control can't cause their controller to search their library.
> −1: Target player mills four cards. Then exile each opponent's graveyard.

**P024f** — for `mill` the engine would bring:
**Eivor, Wolf-Kissed** {3}{R}{G}{W} — Legendary Creature — Human Assassin Warrior 7/6
> Trample, haste
> Whenever Eivor deals combat damage to a player, you mill that many cards. You may put a Saga card and/or a land card from among them onto the battlefield.

---

### C025
**Intruding Soulrager** {U}{R} — Creature — Spirit 2/2
> Vigilance
> {T}, Sacrifice a Room: This creature deals 2 damage to each opponent. Draw a card.

The engine says it looks for: `has:room`

**P025a** — for `has:room` the engine would bring:
**Painter's Studio // Defaced Gallery** {2}{R} // {1}{R} — Enchantment — Room // Enchantment — Room
> When you unlock this door, exile the top two cards of your library. You may play them until the end of your next turn.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Whenever you attack, attacking creatures you control get +1/+0 until end of turn.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

**P025b** — for `has:room` the engine would bring:
**Meat Locker // Drowned Diner** {2}{U} // {3}{U}{U} — Enchantment — Room // Enchantment — Room
> When you unlock this door, tap up to one target creature and put two stun counters on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, draw three cards, then discard a card.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

---

### C026
**Spitting Image** {4}{G/U}{G/U} — Sorcery
> Create a token that's a copy of target creature.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

The engine says it looks for: `discard`, `mill`, `etb`

**P026a** — for `mill` the engine would bring:
**In the Presence of Ages** {2}{G} — Instant
> Reveal the top four cards of your library. You may put a creature card and/or a land card from among them into your hand. Put the rest into your graveyard.

**P026b** — for `mill` the engine would bring:
**Burrowing Razormaw** {2}{G} — Creature — Beast 4/2
> When this creature dies, mill four cards. (Put the top four cards of your library into your graveyard.)

**P026c** — for `discard` the engine would bring:
**Silvergill Peddler** {2}{U} — Creature — Merfolk Citizen 2/3
> Whenever this creature becomes tapped, draw a card, then discard a card.

**P026d** — for `discard` the engine would bring:
**Nivix Guildmage** {U}{R} — Creature — Human Wizard 2/2
> {1}{U}{R}: Draw a card, then discard a card.
> {2}{U}{R}: Copy target instant or sorcery spell you control. You may choose new targets for the copy.

**P026e** — for `etb` the engine would bring:
**Vinereap Mentor** {B}{G} — Creature — Squirrel Druid 3/2
> When this creature enters or dies, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P026f** — for `etb` the engine would bring:
**Victor Timely, Wily Tycoon** {4}{U} — Legendary Creature — Human Artificer Villain 3/4
> When Victor Timely enters, you may cast target artifact, instant, or sorcery card with mana value 4 or less from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

---

### C027
**Warren Instigator** {R}{R} — Creature — Goblin Berserker 1/1
> Double strike
> Whenever this creature deals damage to an opponent, you may put a Goblin creature card from your hand onto the battlefield.

The engine says it looks for: `has:goblin`, `evasion-granting`

**P027a** — for `evasion-granting` the engine would bring:
**Shriek, Treblemaker** {2}{B/R} — Legendary Creature — Mutant Villain 2/3
> At the beginning of your first main phase, you may discard a card. When you do, target creature can't block this turn.
> Sonic Blast — Whenever a creature an opponent controls dies, Shriek deals 1 damage to that player.

**P027b** — for `evasion-granting` the engine would bring:
**Siegebreaker Giant** {3}{R}{R} — Creature — Giant Warrior 6/3
> Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
> {3}{R}: Target creature can't block this turn.

**P027c** — for `has:goblin` the engine would bring:
**Tattermunge Witch** {1}{R/G} — Creature — Goblin Shaman 2/1
> {R}{G}: Each blocked creature gets +1/+0 and gains trample until end of turn.

**P027d** — for `has:goblin` the engine would bring:
**Goblin Skycutter** {1}{R} — Creature — Goblin Warrior 2/1
> Sacrifice this creature: It deals 2 damage to target creature with flying. That creature loses flying until end of turn.

---

### C028
**Ratadrabik of Urborg** {2}{W}{B} — Legendary Creature — Zombie Wizard 3/3
> Vigilance, ward {2}
> Other Zombies you control have vigilance.
> Whenever another legendary creature you control dies, create a token that's a copy of that creature, except it's not legendary and it's a 2/2 black Zombie in addition to its other colors and types.

The engine says it looks for: `tribe-zombie`

**P028a** — for `tribe-zombie` the engine would bring:
**Rot-Tide Gargantua** {3}{B}{B} — Creature — Zombie Kraken 5/4
> Exploit (When this creature enters, you may sacrifice a creature.)
> When this creature exploits a creature, each opponent sacrifices a creature of their choice.

**P028b** — for `tribe-zombie` the engine would bring:
**Shambling Ghast** {B} — Creature — Zombie 1/1
> When this creature dies, choose one —
> • Target creature an opponent controls gets -1/-1 until end of turn.
> • Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C029
**Ajani Vengeant** {2}{R}{W} — Legendary Planeswalker — Ajani
> +1: Target permanent doesn't untap during its controller's next untap step.
> −2: Ajani deals 3 damage to any target and you gain 3 life.
> −7: Destroy all lands target player controls.

The engine says it looks for: `tapper`

**P029a** — for `tapper` the engine would bring:
**Sunstar Chaplain** {1}{W} — Creature — Human Cleric 3/2
> At the beginning of your end step, if you control two or more tapped creatures, put a +1/+1 counter on target creature you control.
> {2}, Remove a +1/+1 counter from a creature you control: Tap target artifact or creature.

**P029b** — for `tapper` the engine would bring:
**Gandalf the Grey** {3}{U}{R} — Legendary Creature — Avatar Wizard 3/4
> Whenever you cast an instant or sorcery spell, choose one that hasn't been chosen —
> • You may tap or untap target permanent.
> • Gandalf deals 3 damage to each opponent.
> • Copy target instant or sorcery spell you control. You may choose new targets for the copy.
> • Put Gandalf on top of its owner's library.

---

### C030
**Fault Line** {X}{R}{R} — Instant
> Fault Line deals X damage to each creature without flying and each player.

The engine says it looks for: `fliers`

**P030a** — for `fliers` the engine would bring:
**Olivia Voldaren** {2}{B}{R} — Legendary Creature — Vampire 3/3
> Flying
> {1}{R}: Olivia Voldaren deals 1 damage to another target creature. That creature becomes a Vampire in addition to its other types. Put a +1/+1 counter on Olivia Voldaren.
> {3}{B}{B}: Gain control of target Vampire for as long as you control Olivia Voldaren.

**P030b** — for `fliers` the engine would bring:
**Moonsilver Spear** {4} — Artifact — Equipment
> Equipped creature has first strike.
> Whenever equipped creature attacks, create a 4/4 white Angel creature token with flying.
> Equip {4}

---

### C031
**Scute Swarm** {2}{G} — Creature — Insect 1/1
> Landfall — Whenever a land you control enters, create a 1/1 green Insect creature token. If you control six or more lands, create a token that's a copy of this creature instead.

The engine says it looks for: `landfall`

**P031a** — for `landfall` the engine would bring:
**Nicanzil, Current Conductor** {G}{U} — Legendary Creature — Merfolk Scout 2/3
> Whenever a creature you control explores a land card, you may put a land card from your hand onto the battlefield tapped.
> Whenever a creature you control explores a nonland card, put a +1/+1 counter on Nicanzil.

**P031b** — for `landfall` the engine would bring:
**Edge of Autumn** {1}{G} — Sorcery
> If you control four or fewer lands, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> Cycling—Sacrifice a land. (Sacrifice a land, Discard this card: Draw a card.)

---

### C032
**Reaping Willow** {1}{W/B}{W/B}{W/B} — Creature — Treefolk Cleric 3/6
> Lifelink
> This creature enters with two -1/-1 counters on it.
> {1}{W/B}, Remove two counters from this creature: Return target creature card with mana value 3 or less from your graveyard to the battlefield. Activate only as a sorcery.

The engine says it looks for: `graveyard`, `discard`, `mill`, `has:creature+mv<=3`

**P032a** — for `has:creature+mv<=3` the engine would bring:
**Felhide Petrifier** {2}{B} — Creature — Minotaur Warrior 2/3
> Deathtouch
> Other Minotaur creatures you control have deathtouch.

**P032b** — for `has:creature+mv<=3` the engine would bring:
**Benalish Marshal** {W}{W}{W} — Creature — Human Knight 3/3
> Other creatures you control get +1/+1.

**P032c** — for `discard` the engine would bring:
**Scorpion, Seething Striker** {3}{B} — Legendary Creature — Scorpion Human Villain 3/3
> Deathtouch
> At the beginning of your end step, if a creature died this turn, target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P032d** — for `discard` the engine would bring:
**Necromancer's Familiar** {3}{B} — Creature — Bird Spirit 3/1
> Flying
> Hellbent — This creature has lifelink as long as you have no cards in hand.
> {B}, Discard a card: This creature gains indestructible until end of turn. Tap it.

**P032e** — for `graveyard` the engine would bring:
**House Guildmage** {U}{B} — Creature — Human Wizard 2/2
> {1}{U}, {T}: Target creature doesn't untap during its controller's next untap step.
> {2}{B}, {T}: Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P032f** — for `graveyard` the engine would bring:
**Resentful Revelation** {1}{B} — Sorcery
> Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> Flashback {6}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C033
**Faithless Looting** {R} — Sorcery
> Draw two cards, then discard two cards.
> Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`, `graveyard-ability`

**P033a** — for `graveyard-ability` the engine would bring:
**Bump in the Night** {B} — Sorcery
> Target opponent loses 3 life.
> Flashback {5}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P033b** — for `graveyard-ability` the engine would bring:
**Magma Phoenix** {3}{R}{R} — Creature — Phoenix 3/3
> Flying
> When this creature dies, it deals 3 damage to each creature and each player.
> {3}{R}{R}: Return this card from your graveyard to your hand.

**P033c** — for `discard` the engine would bring:
**Invasion of Ergamon // Truga Cliffcharger** {R}{G} — Battle — Siege // Creature — Rhino
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, create a Treasure token. Then you may discard a card. If you do, draw a card. // Trample
> When this creature enters, you may discard a card. If you do, search your library for a land or battle card, reveal it, put it into your hand, then shuffle.

**P033d** — for `discard` the engine would bring:
**Control of the Court** {1}{R} — Sorcery
> Draw four cards, then discard three cards at random.

**P033e** — for `mill` the engine would bring:
**Breaking // Entering** {U}{B} // {4}{B}{R} — Sorcery // Sorcery
> Target player mills eight cards.
> Fuse (You may cast one or both halves of this card from your hand.) // Put a creature card from a graveyard onto the battlefield under your control. It gains haste until end of turn.
> Fuse (You may cast one or both halves of this card from your hand.)

**P033f** — for `mill` the engine would bring:
**Glimpse the Impossible** {2}{R} — Sorcery
> Exile the top three cards of your library. You may play those cards this turn. At the beginning of the next end step, if any of those cards remain exiled, put them into your graveyard, then create a 0/1 colorless Eldrazi Spawn creature token for each card put into your graveyard this way. Those tokens have "Sacrifice this token: Add {C}."

---

### C034
**Spawnwrithe** {2}{G} — Creature — Elemental 2/2
> Trample
> Whenever this creature deals combat damage to a player, create a token that's a copy of this creature.

The engine says it looks for: `evasion-granting`

**P034a** — for `evasion-granting` the engine would bring:
**Saddle of the Cavalier** {2}{G} — Artifact — Equipment
> Equipped creature gets +3/+3 and can't be blocked by creatures with power 3 or less.
> Equip {3}

**P034b** — for `evasion-granting` the engine would bring:
**Ana Disciple** {G} — Creature — Human Wizard 1/1
> {U}, {T}: Target creature gains flying until end of turn.
> {B}, {T}: Target creature gets -2/-0 until end of turn.

---

### C035
**Overzealous Muscle** {4}{B} — Creature — Ogre Mercenary 5/4
> Whenever you commit a crime during your turn, this creature gains indestructible until end of turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime. Damage and effects that say "destroy" don't destroy a creature with indestructible.)

The engine says it looks for: `targets-opponent`

**P035a** — for `targets-opponent` the engine would bring:
**Ill-Gotten Inheritance** {3}{B} — Enchantment
> At the beginning of your upkeep, this enchantment deals 1 damage to each opponent and you gain 1 life.
> {5}{B}, Sacrifice this enchantment: It deals 4 damage to target opponent and you gain 4 life.

**P035b** — for `targets-opponent` the engine would bring:
**Geth, Lord of the Vault** {4}{B}{B} — Legendary Creature — Phyrexian Zombie 5/5
> Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
> {X}{B}: Put target artifact or creature card with mana value X from an opponent's graveyard onto the battlefield tapped under your control. Then that player mills X cards.

---

### C036
**Gitaxian Anatomist** {3}{U} — Creature — Phyrexian Wizard 2/5
> When this creature enters, you may tap it. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`, `poison`, `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker`

**P036a** — for `counters` the engine would bring:
**Donatello, Way with Machines** {2}{U} — Legendary Creature — Mutant Ninja Turtle 1/2
> Flying
> Whenever an artifact you control enters, put a +1/+1 counter on Donatello.

**P036b** — for `counters` the engine would bring:
**Storm Fleet Aerialist** {1}{U} — Creature — Human Pirate 1/2
> Flying
> Raid — This creature enters with a +1/+1 counter on it if you attacked this turn.

**P036c** — for `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` the engine would bring:
**Opaline Bracers** {4} — Artifact — Equipment
> Sunburst (This artifact enters with a charge counter on it for each color of mana spent to cast it.)
> Equipped creature gets +X/+X, where X is the number of charge counters on this Equipment.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P036d** — for `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` the engine would bring:
**Culling Dais** {2} — Artifact
> {T}, Sacrifice a creature: Put a charge counter on this artifact.
> {1}, Sacrifice this artifact: Draw a card for each charge counter on this artifact.

**P036e** — for `poison` the engine would bring:
**Myr Convert** {2} — Artifact Creature — Phyrexian Myr 2/1
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> {T}, Pay 2 life: Add one mana of any color.

**P036f** — for `poison` the engine would bring:
**Mox Poison** {0} — Artifact
> {T}: Add one mana of any color. You get two poison counters.

---

### C037
**Golgari Findbroker** {B}{B}{G}{G} — Creature — Elf Shaman 3/4
> When this creature enters, return target permanent card from your graveyard to your hand.

The engine says it looks for: `graveyard`, `mill`, `discard`, `fixing`

**P037a** — for `discard` the engine would bring:
**Valentina Allegra de Fontaine** {2}{B} — Legendary Creature — Human Spy Villain 2/3
> Other Villains you control are Heroes in addition to their other types.
> {T}: Target Hero you control connives. Activate only as a sorcery. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P037b** — for `discard` the engine would bring:
**Rise of Extus** {4}{W/B}{W/B} — Sorcery
> Exile target creature. Exile up to one target instant or sorcery card from a graveyard.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P037c** — for `graveyard` the engine would bring:
**Ceti Eel** {3}{B} — Creature — Worm 2/2
> When this creature enters, mill two cards, then put a +1/+1 counter on this creature for each artifact and/or creature card in your graveyard. (To mill two cards, put the top two cards of your library into your graveyard.)

**P037d** — for `graveyard` the engine would bring:
**Hallway Heckler // Vicious Verse** {2}{R} // {B/R} — Creature — Elemental Sorcerer // Sorcery 2/3
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> {T}, Discard a card: Draw a card. // Vicious Verse deals 1 damage to target opponent.

**P037e** — for `mill` the engine would bring:
**Mindwrack Harpy** {3}{B} — Enchantment Creature — Harpy 3/2
> Flying
> At the beginning of combat on your turn, each player mills three cards.

**P037f** — for `mill` the engine would bring:
**Aftermath Analyst** {1}{G} — Creature — Elf Detective 1/3
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {3}{G}, Sacrifice this creature: Return all land cards from your graveyard to the battlefield tapped.

---

### C038
**Air-Cult Elemental** {4}{U}{U} — Creature — Elemental 2/5
> Flying
> Whirlwind — When this creature enters, return up to one other target creature to its owner's hand.

The engine says it looks for: `etb`, `has:creature+etb`

**P038a** — for `etb` the engine would bring:
**Sage's Row Savant** {1}{U} — Creature — Vedalken Wizard 2/1
> When this creature enters, scry 2.

**P038b** — for `etb` the engine would bring:
**Ticket Tortoise** {2} — Artifact Creature — Turtle 3/1
> Defender
> When this creature enters, if an opponent controls more lands than you, you create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P038c** — for `has:creature+etb` the engine would bring:
**Corridor Monitor** {1}{U} — Artifact Creature — Construct 1/4
> When this creature enters, untap target artifact or creature you control.

**P038d** — for `has:creature+etb` the engine would bring:
**Cloudreader Sphinx** {4}{U} — Creature — Sphinx 3/4
> Flying
> When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

---

### C039
**Niv-Mizzet, Ghost Counsel** {2}{W}{W}{B}{B} — Legendary Creature — Spirit Dragon 4/4
> Flying
> Whenever you gain life, you may pay that much life. If you do, draw that many cards.
> {T}: Each opponent loses 1 life and you gain 1 life.

The engine says it looks for: `lifegain`, `fixing`

**P039a** — for `lifegain` the engine would bring:
**Child of Night** {1}{B} — Creature — Vampire 2/1
> Lifelink

**P039b** — for `lifegain` the engine would bring:
**Pizza Face, Gastromancer** {3}{B}{G} — Legendary Artifact Creature — Food Mutant 2/4
> When Pizza Face enters, create a Food token.
> Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, put three +1/+1 counters on up to one other target artifact or creature. If it isn't a creature, it becomes a 0/0 Mutant creature in addition to its other types.
> {10}, {T}, Sacrifice Pizza Face: You gain 15 life.

**P039c** — for `fixing` the engine would bring:
**Mimic** {2} — Artifact — Treasure
> {T}, Sacrifice this artifact: Add one mana of any color.
> {2}: This artifact becomes a Shapeshifter artifact creature with base power and toughness 3/3 until end of turn.

**P039d** — for `fixing` the engine would bring:
**Currency Converter** {1} — Artifact
> Whenever you discard a card, you may exile that card from your graveyard.
> {2}, {T}: Draw a card, then discard a card.
> {T}: Put a card exiled with this artifact into its owner's graveyard. If it's a land card, create a Treasure token. If it's a nonland card, create a 2/2 black Rogue creature token.

---

### C040
**Soul Separator** {3} — Artifact
> {5}, {T}, Sacrifice this artifact: Exile target creature card from your graveyard. Create a token that's a copy of that card, except it's 1/1, it's a Spirit in addition to its other types, and it has flying. Create a black Zombie creature token with power equal to that card's power and toughness equal to that card's toughness.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P040a** — for `graveyard` the engine would bring:
**Senate Guildmage** {W}{U} — Creature — Human Wizard 2/2
> {W}, {T}: You gain 2 life.
> {U}, {T}: Draw a card, then discard a card.

**P040b** — for `graveyard` the engine would bring:
**Snarling Gorehound** {B} — Creature — Dog 1/1
> Menace
> Whenever another creature you control with power 2 or less enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P040c** — for `mill` the engine would bring:
**Splinterfright** {2}{G} — Creature — Elemental */*
> Trample
> Splinterfright's power and toughness are each equal to the number of creature cards in your graveyard.
> At the beginning of your upkeep, mill two cards. (Put the top two cards of your library into your graveyard.)

**P040d** — for `mill` the engine would bring:
**Mulch** {1}{G} — Sorcery
> Reveal the top four cards of your library. Put all land cards revealed this way into your hand and the rest into your graveyard.

**P040e** — for `discard` the engine would bring:
**Bloodsoaked Altar** {4}{B}{B} — Artifact
> {T}, Pay 2 life, Discard a card, Sacrifice a creature: Create a 5/5 black Demon creature token with flying. Activate only as a sorcery.

**P040f** — for `discard` the engine would bring:
**Contract Hero** {2}{R} — Creature — Human Mercenary Hero 2/3
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Whenever this creature attacks, you may sacrifice an artifact or discard a card. If you do, this creature gets +2/+0 until end of turn.

---

### C041
**Wake the Dead** {X}{B}{B} — Instant
> Cast this spell only during combat on an opponent's turn.
> Return X target creature cards from your graveyard to the battlefield. Sacrifice those creatures at the beginning of the next end step.

The engine says it looks for: `graveyard`, `mill`, `discard`, `sac-outlet`

**P041a** — for `discard` the engine would bring:
**Songbird, Sonic Screamer** {1}{B} — Legendary Creature — Human Villain 2/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> Discard a card: Songbird gains flying until end of turn. (She can't be blocked except by creatures with flying or reach.)

**P041b** — for `discard` the engine would bring:
**Olivia, Mobilized for War** {1}{B}{R} — Legendary Creature — Vampire Knight 3/3
> Flying
> Whenever another creature you control enters, you may discard a card. If you do, put a +1/+1 counter on that creature, it gains haste until end of turn, and it becomes a Vampire in addition to its other types.

**P041c** — for `sac-outlet` the engine would bring:
**Vampiric Rites** {B} — Enchantment
> {1}{B}, Sacrifice a creature: You gain 1 life and draw a card.

**P041d** — for `sac-outlet` the engine would bring:
**Agency Coroner** {4}{B} — Creature — Ogre Cleric 3/6
> {2}{B}, Sacrifice another creature: Draw a card. If the sacrificed creature was suspected, draw two cards instead.

**P041e** — for `mill` the engine would bring:
**Liliana the Repentant** {1}{B} — Legendary Creature — Human Warlock 2/2
> Whenever another creature or planeswalker you control enters, mill two cards.
> Exhaust — {5}{B}: Return target creature or planeswalker card from your graveyard to the battlefield. Put a +1/+1 counter on Liliana. Activate only as a sorcery. (Activate each exhaust ability only once.)

**P041f** — for `mill` the engine would bring:
**Carrion Cruiser** {2}{B} — Artifact — Vehicle 3/2
> When this Vehicle enters, mill two cards. Then return a creature or Vehicle card from your graveyard to your hand. (To mill two cards, put the top two cards of your library into your graveyard.)
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C042
**Liliana's Reaver** {2}{B}{B} — Creature — Zombie 4/3
> Deathtouch
> Whenever this creature deals combat damage to a player, that player discards a card and you create a tapped 2/2 black Zombie creature token.

The engine says it looks for: `evasion-granting`

**P042a** — for `evasion-granting` the engine would bring:
**Wedding Invitation** {2} — Artifact
> When this artifact enters, draw a card.
> {T}, Sacrifice this artifact: Target creature can't be blocked this turn. If it's a Vampire, it also gains lifelink until end of turn.

**P042b** — for `evasion-granting` the engine would bring:
**Herald of Torment** {1}{B}{B} — Enchantment Creature — Demon 3/3
> Bestow {3}{B}{B} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
> Flying
> At the beginning of your upkeep, you lose 1 life.
> Enchanted creature gets +3/+3 and has flying.

---

### C043
**Hei Bai, Spirit of Balance** {2}{W/B}{W/B} — Legendary Creature — Bear Spirit 3/3
> Whenever Hei Bai enters or attacks, you may sacrifice another creature or artifact. If you do, put two +1/+1 counters on Hei Bai.
> When Hei Bai leaves the battlefield, put its counters on target creature you control.

The engine says it looks for: `tokens`, `sacrifice-fodder`, `death-payoff`, `artifact-tokens`

**P043a** — for `artifact-tokens` the engine would bring:
**The Birth of Meletis** {1}{W} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Search your library for a basic Plains card, reveal it, put it into your hand, then shuffle.
> II — Create a 0/4 colorless Wall artifact creature token with defender.
> III — You gain 2 life.

**P043b** — for `artifact-tokens` the engine would bring:
**Beamsaw Prospector** {1}{B} — Creature — Human Artificer 2/1
> When this creature dies, create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")

**P043c** — for `sacrifice-fodder` the engine would bring:
**Dwarven Castle Guard** {1}{W} — Creature — Dwarf Soldier 2/1
> When this creature dies, create a 1/1 colorless Hero creature token.

**P043d** — for `sacrifice-fodder` the engine would bring:
**Legion's Landing // Adanto, the First Fort** {W} — Legendary Enchantment // Legendary Land
> When Legion's Landing enters, create a 1/1 white Vampire creature token with lifelink.
> When you attack with three or more creatures, transform Legion's Landing. // (Transforms from Legion's Landing.)
> {T}: Add {W}.
> {2}{W}, {T}: Create a 1/1 white Vampire creature token with lifelink.

**P043e** — for `death-payoff` the engine would bring:
**Giant Fly** {2}{B} — Creature — Insect 2/2
> Flying
> Whenever you sacrifice another permanent, this creature gets +1/+0 until end of turn.

**P043f** — for `death-payoff` the engine would bring:
**Popular Egotist** {2}{B} — Creature — Human Rogue 3/2
> {1}{B}, Sacrifice another creature or enchantment: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it.)
> Whenever you sacrifice a permanent, target opponent loses 1 life and you gain 1 life.

---

### C044
**Watcher for Tomorrow** {1}{U} — Creature — Human Wizard 2/1
> Hideaway 4 (When this creature enters, look at the top four cards of your library, exile one face down, then put the rest on the bottom in a random order.)
> This creature enters tapped.
> When this creature leaves the battlefield, put the exiled card into its owner's hand.

The engine says it looks for: `bounce`, `sac-outlet`

**P044a** — for `bounce` the engine would bring:
**Getaway Car** {3} — Artifact — Vehicle 4/3
> Haste
> Whenever this Vehicle attacks or blocks, return up to one target creature that crewed it this turn to its owner's hand.
> Crew 1

**P044b** — for `bounce` the engine would bring:
**Barrin, Master Wizard** {1}{U}{U} — Legendary Creature — Human Wizard 1/1
> {2}, Sacrifice a permanent: Return target creature to its owner's hand.

**P044c** — for `sac-outlet` the engine would bring:
**Drowned Rusalka** {U} — Creature — Spirit 1/1
> {U}, Sacrifice a creature: Discard a card, then draw a card.

**P044d** — for `sac-outlet` the engine would bring:
**Culling Dais** {2} — Artifact
> {T}, Sacrifice a creature: Put a charge counter on this artifact.
> {1}, Sacrifice this artifact: Draw a card for each charge counter on this artifact.

---

### C045
**Drastic Revelation** {2}{U}{B}{R} — Sorcery
> Discard your hand. Draw seven cards, then discard three cards at random.

The engine says it looks for: `graveyard-ability`, `fixing`

**P045a** — for `fixing` the engine would bring:
**Long-Bodied Grey Dog** {3} — Creature — Dog 2/2
> Flash
> Reach
> When this creature enters, create a tapped Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P045b** — for `fixing` the engine would bring:
**Daily Bugle Newspaper** {2} — Artifact
> {2}, {T}: Draw a card, then discard a card. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P045c** — for `graveyard-ability` the engine would bring:
**Twinned Vision** {1}{U/R} — Instant
> Draw a card. If this spell wasn't cast from your hand, draw two cards instead.
> Flashback—{1}{U/R}{U/R}, Discard a card. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P045d** — for `graveyard-ability` the engine would bring:
**Dragon Shadow** {1}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+0 and has fear. (It can't be blocked except by artifact creatures and/or black creatures.)
> When a creature with mana value 6 or greater enters, you may return this card from your graveyard to the battlefield attached to that creature.

---

### C046
**Audacious Reshapers** {2}{R} — Creature — Human Artificer 3/3
> {T}, Sacrifice an artifact: Reveal cards from the top of your library until you reveal an artifact card. Put that card onto the battlefield and the rest on the bottom of your library in a random order. This creature deals damage to you equal to the number of cards revealed this way.

The engine says it looks for: `artifacts`, `has:card+treasure|food|clues`

**P046a** — for `has:card+treasure|food|clues` the engine would bring:
**The Misty Mountains Cold** {2}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I, II, III, IV — Create a Treasure token. Then if you control four or more Treasures, sacrifice this Saga. If you do, create a 6/6 red Dragon creature token with flying. (A Treasure token is an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P046b** — for `has:card+treasure|food|clues` the engine would bring:
**Magnifying Glass** {3} — Artifact
> {T}: Add {C}.
> {4}, {T}: Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P046c** — for `artifacts` the engine would bring:
**Instruments of War** {4} — Artifact
> Flash
> As this artifact enters, choose a creature type.
> Creatures you control of the chosen type get +1/+1.

**P046d** — for `artifacts` the engine would bring:
**Invasion of Ergamon // Truga Cliffcharger** {R}{G} — Battle — Siege // Creature — Rhino
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, create a Treasure token. Then you may discard a card. If you do, draw a card. // Trample
> When this creature enters, you may discard a card. If you do, search your library for a land or battle card, reveal it, put it into your hand, then shuffle.

---

### C047
**Underworld Sentinel** {3}{B}{B} — Creature — Skeleton Soldier 4/5
> Whenever this creature attacks, exile target creature card from your graveyard.
> When this creature dies, put all cards exiled with it onto the battlefield.

The engine says it looks for: `sac-outlet`, `mill`, `discard`

**P047a** — for `mill` the engine would bring:
**HYDRA Troopers** {2}{B} — Creature — Human Soldier Villain 3/2
> When this creature enters, create a tapped 2/1 black Villain creature token with menace if there are two or more creature cards in your graveyard. Otherwise, mill two cards. (Put the top two cards of your library into your graveyard.)

**P047b** — for `mill` the engine would bring:
**Liliana, Untouched by Death** {2}{B}{B} — Legendary Planeswalker — Liliana
> +1: Mill three cards. If at least one Zombie card is milled this way, each opponent loses 2 life and you gain 2 life.
> −2: Target creature gets -X/-X until end of turn, where X is the number of Zombies you control.
> −3: You may cast Zombie spells from your graveyard this turn.

**P047c** — for `discard` the engine would bring:
**Undertaker** {1}{B} — Creature — Human Spellshaper 1/1
> {B}, {T}, Discard a card: Return target creature card from your graveyard to your hand.

**P047d** — for `discard` the engine would bring:
**Inner Demons Gangsters** {3}{B} — Creature — Human Rogue Villain 3/4
> Discard a card: This creature gets +1/+0 and gains menace until end of turn. Activate only as a sorcery. (It can't be blocked except by two or more creatures.)

**P047e** — for `sac-outlet` the engine would bring:
**Dai Li Censor** {1}{B} — Creature — Human Soldier Advisor 2/1
> {1}, Sacrifice another creature: This creature gets +2/+2 until end of turn. Activate only once each turn.

**P047f** — for `sac-outlet` the engine would bring:
**Old Man Willow** {2}{B}{G} — Legendary Creature — Treefolk */*
> Old Man Willow's power and toughness are each equal to the number of lands you control.
> Whenever Old Man Willow attacks, you may sacrifice another creature or a token. When you do, target creature an opponent controls gets -2/-2 until end of turn.

---

### C048
**Arcbound Tracker** {2}{R} — Artifact Creature — Dog 0/0
> Menace
> Modular 2 (This creature enters with two +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)
> Whenever you cast a spell other than your first spell each turn, put a +1/+1 counter on this creature.

The engine says it looks for: `spells`, `second-spell`, `has:artifact+creature`

**P048a** — for `has:artifact+creature` the engine would bring:
**Jhoira's Familiar** {4} — Artifact Creature — Bird 2/2
> Flying
> Historic spells you cast cost {1} less to cast. (Artifacts, legendaries, and Sagas are historic.)

**P048b** — for `has:artifact+creature` the engine would bring:
**Arcbound Whelp** {3}{R} — Artifact Creature — Dragon 0/0
> Flying
> {R}: This creature gets +1/+0 until end of turn.
> Modular 2 (This creature enters with two +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

**P048c** — for `spells` the engine would bring:
**Rapturous Moment** {4}{U}{R} — Sorcery
> Draw three cards, then discard two cards. Add {U}{U}{R}{R}{R}.

**P048d** — for `spells` the engine would bring:
**Introduction to Annihilation** {5} — Sorcery — Lesson
> Exile target nonland permanent. Its controller draws a card.

**P048e** — for `second-spell` the engine would bring:
**Twin Bolt** {1}{R} — Instant
> Twin Bolt deals 2 damage divided as you choose among one or two targets.

**P048f** — for `second-spell` the engine would bring:
**Fireball** {X}{R} — Sorcery
> This spell costs {1} more to cast for each target beyond the first.
> Fireball deals X damage divided evenly, rounded down, among any number of targets.

---

### C049
**Sawblade Scamp** {R} — Creature — Phyrexian Beast 1/1
> Haste
> Whenever you cast a noncreature spell, put an oil counter on this creature.
> {T}, Remove an oil counter from this creature: It deals 1 damage to each opponent.

The engine says it looks for: `noncreature`, `proliferate`

**P049a** — for `proliferate` the engine would bring:
**Recon Craft Theta** {4} — Artifact — Vehicle 4/4
> Flying
> When this Vehicle enters, create a 0/0 blue Alien creature token. Put a +1/+1 counter on it.
> Whenever this Vehicle attacks, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Crew 2

**P049b** — for `proliferate` the engine would bring:
**Contagion Clasp** {2} — Artifact
> When this artifact enters, put a -1/-1 counter on target creature.
> {4}, {T}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P049c** — for `noncreature` the engine would bring:
**Spellbinder** {3} — Artifact — Equipment
> Imprint — When this Equipment enters, you may exile an instant card from your hand.
> Whenever equipped creature deals combat damage to a player, you may copy the exiled card. If you do, you may cast the copy without paying its mana cost.
> Equip {4}

**P049d** — for `noncreature` the engine would bring:
**Street Riot** {4}{R} — Enchantment
> During your turn, creatures you control get +1/+0 and have trample.

---

### C050
**Kami of Transience** {1}{G} — Creature — Spirit 2/2
> Trample
> Whenever you cast an enchantment spell, put a +1/+1 counter on this creature.
> At the beginning of each end step, if an enchantment was put into your graveyard from the battlefield this turn, you may return this card from your graveyard to your hand.

The engine says it looks for: `enchantments`, `discard`, `mill`

**P050a** — for `enchantments` the engine would bring:
**Way of the Wildspeaker** {4}{G} — Legendary Enchantment
> When Way of the Wildspeaker enters, empower Jace 7. (Put seven loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
> Planeswalkers you control have "[−4]: Create a 4/4 green Beast creature token with trample."

**P050b** — for `enchantments` the engine would bring:
**Prismatic Undercurrents** {3}{G} — Enchantment
> Vivid — When this enchantment enters, search your library for up to X basic land cards, where X is the number of colors among permanents you control. Reveal those cards, put them into your hand, then shuffle.
> You may play an additional land on each of your turns.

**P050c** — for `mill` the engine would bring:
**Grisly Salvage** {B}{G} — Instant
> Reveal the top five cards of your library. You may put a creature or land card from among them into your hand. Put the rest into your graveyard.

**P050d** — for `mill` the engine would bring:
**Gather the Pack** {1}{G} — Sorcery
> Reveal the top five cards of your library. You may put a creature card from among them into your hand. Put the rest into your graveyard.
> Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, put up to two creature cards from among the revealed cards into your hand instead of one.

**P050e** — for `discard` the engine would bring:
**Temur Tawnyback** {2/G}{2/U}{2/R} — Creature — Beast 4/3
> When this creature enters, draw a card, then discard a card.

**P050f** — for `discard` the engine would bring:
**Old Rutstein** {1}{B}{G} — Legendary Creature — Human Peasant 1/4
> When Old Rutstein enters and at the beginning of your upkeep, mill a card. If a land card is milled this way, create a Treasure token. If a creature card is milled this way, create a 1/1 green Insect creature token. If a noncreature, nonland card is milled this way, create a Blood token.

---

### C051
**Eternal Thirst** {1}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature has lifelink and "Whenever a creature an opponent controls dies, put a +1/+1 counter on this creature." (Damage dealt by a creature with lifelink also causes its controller to gain that much life.)

The engine says it looks for: `removal`

**P051a** — for `removal` the engine would bring:
**Goblin Firebomb** {1} — Artifact
> Flash
> {7}, {T}, Sacrifice this artifact: Destroy target permanent.

**P051b** — for `removal` the engine would bring:
**Morgul-Knife Wound** {1}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets -3/-0 and has "At the beginning of your upkeep, exile this creature unless you pay 2 life."

---

### C052
**Spire Mechcycle** {4}{R} — Artifact — Vehicle 5/4
> Haste
> Exhaust — Tap another untapped Mount or Vehicle you control: This Vehicle becomes an artifact creature. Put a +1/+1 counter on it for each Mount and/or Vehicle you control other than this Vehicle. (Activate each exhaust ability only once.)
> Crew 2

The engine says it looks for: `vehicles`, `tribe-mount`

**P052a** — for `vehicles` the engine would bring:
**Thundering Chariot** {4} — Artifact — Vehicle 3/3
> First strike, trample, haste
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P052b** — for `vehicles` the engine would bring:
**Cloudspire Skycycle** {2}{R}{W} — Artifact — Vehicle 2/3
> Flying
> When this Vehicle enters, distribute two +1/+1 counters among one or two other target Vehicles and/or creatures you control.
> Crew 1

**P052c** — for `tribe-mount` the engine would bring:
**Taurean Mauler** {2}{R} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> Whenever an opponent casts a spell, you may put a +1/+1 counter on this creature.

**P052d** — for `tribe-mount` the engine would bring:
**Fire-Belly Changeling** {1}{R} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> {R}: This creature gets +1/+0 until end of turn. Activate no more than twice each turn.

---

### C053
**The Indomitable** {2}{U}{U} — Legendary Artifact — Vehicle 6/6
> Trample
> Whenever a creature you control deals combat damage to a player, draw a card.
> Crew 3
> You may cast this card from your graveyard as long as you control three or more tapped Pirates and/or Vehicles.

The engine says it looks for: `vehicles`, `discard`, `mill`, `tribe-pirate`

**P053a** — for `vehicles` the engine would bring:
**Meldweb Strider** {4}{U} — Artifact — Vehicle 5/5
> Vigilance
> This Vehicle enters with an oil counter on it.
> Remove an oil counter from this Vehicle: It becomes an artifact creature until end of turn.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P053b** — for `vehicles` the engine would bring:
**Guidelight Pathmaker** {4}{W}{U} — Artifact — Vehicle 6/5
> Vigilance
> When this Vehicle enters, you may search your library for an artifact card and reveal it. Put it onto the battlefield if its mana value is 2 or less. Otherwise, put it into your hand. If you search your library this way, shuffle.
> Crew 2

**P053c** — for `mill` the engine would bring:
**Ashiok, Dream Render** {1}{U/B}{U/B} — Legendary Planeswalker — Ashiok
> Spells and abilities your opponents control can't cause their controller to search their library.
> −1: Target player mills four cards. Then exile each opponent's graveyard.

**P053d** — for `mill` the engine would bring:
**Scattered Thoughts** {3}{U} — Instant
> Look at the top four cards of your library. Put two of those cards into your hand and the rest into your graveyard.

**P053e** — for `tribe-pirate` the engine would bring:
**Oaken Siren** {1}{U} — Artifact Creature — Siren Pirate 1/2
> Flying, vigilance
> {T}: Add {U}. Spend this mana only to cast an artifact spell or activate an ability of an artifact source.

**P053f** — for `tribe-pirate` the engine would bring:
**Steam Frigate** {2}{U} — Creature — Human Pirate 3/3
> This creature can't attack unless defending player controls an Island.

---

### C054
**Kessig Flamebreather** {1}{R} — Creature — Human Shaman 1/3
> Whenever you cast a noncreature spell, this creature deals 1 damage to each opponent.

The engine says it looks for: `noncreature`

**P054a** — for `noncreature` the engine would bring:
**Sonic Screwdriver** {3} — Artifact
> {T}: Add one mana of any color.
> {1}, {T}: Untap another target artifact.
> {2}, {T}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> {3}, {T}: Target creature can't be blocked this turn.

**P054b** — for `noncreature` the engine would bring:
**Izzet Cluestone** {3} — Artifact
> {T}: Add {U} or {R}.
> {U}{R}, {T}, Sacrifice this artifact: Draw a card.

---

### C055
**Homicidal Seclusion** {4}{B} — Enchantment
> As long as you control exactly one creature, that creature gets +3/+1 and has lifelink.

The engine says it looks for: `attacks-alone`

**P055a** — for `attacks-alone` the engine would bring:
**HYDRA Infiltration** {3}{B} — Enchantment
> When this enchantment enters, target opponent discards two cards.
> Whenever a creature you control attacks alone, target opponent loses 1 life and you gain 1 life.

**P055b** — for `attacks-alone` the engine would bring:
**Altar of the Goyf** {5} — Kindred Artifact — Lhurgoyf
> Whenever a creature you control attacks alone, it gets +X/+X until end of turn, where X is the number of card types among cards in all graveyards.
> Lhurgoyf creatures you control have trample.

---

### C056
**Skophos Warleader** {4}{R} — Creature — Minotaur Warrior 4/5
> {R}, Sacrifice another creature or an enchantment: This creature gets +1/+0 and gains menace until end of turn. (It can't be blocked except by two or more creatures.)

The engine says it looks for: `tokens`, `death-trigger`, `sacrifice-fodder`, `death-payoff`

**P056a** — for `sacrifice-fodder` the engine would bring:
**Goblin Wizardry** {3}{R} — Instant
> Create two 1/1 red Goblin Wizard creature tokens with prowess. (Whenever you cast a noncreature spell, they get +1/+1 until end of turn.)

**P056b** — for `sacrifice-fodder` the engine would bring:
**Improbable Alliance** {U}{R} — Enchantment
> Whenever you draw your second card each turn, create a 1/1 blue Faerie creature token with flying.
> {4}{U}{R}: Draw a card, then discard a card.

**P056c** — for `tokens` the engine would bring:
**Battle Cry Goblin** {1}{R} — Creature — Goblin 2/2
> {1}{R}: Goblins you control get +1/+0 and gain haste until end of turn.
> Pack tactics — Whenever this creature attacks, if you attacked with creatures with total power 6 or greater this combat, create a 1/1 red Goblin creature token that's tapped and attacking.

**P056d** — for `tokens` the engine would bring:
**Saheeli, Jewel of Avishkar** {2}{U}{R} — Legendary Creature — Human Artificer 2/4
> Thopters you control have haste.
> Whenever you cast a noncreature spell, create a 1/1 colorless Thopter artifact creature token with flying.

**P056e** — for `death-payoff` the engine would bring:
**Gnawing Crescendo** {2}{R} — Instant
> Creatures you control get +2/+0 until end of turn. Whenever a nontoken creature you control dies this turn, create a 1/1 black Rat creature token with "This token can't block."

**P056f** — for `death-payoff` the engine would bring:
**Ashad, the Lone Cyberman** {1}{U}{B}{R} — Legendary Artifact Creature — Cyberman 3/3
> The first nonlegendary artifact spell you cast each turn has casualty 2. (As you cast it, you may sacrifice a creature with power 2 or greater. When you do, copy it. A copy of an artifact spell becomes a token.)
> Whenever you sacrifice another creature, put a +1/+1 counter on Ashad.

---

### C057
**Ill-Gotten Gains** {2}{B}{B} — Sorcery
> Exile Ill-Gotten Gains. Each player discards their hand, then returns up to three cards from their graveyard to their hand.

The engine says it looks for: `mill`, `graveyard-ability`

**P057a** — for `graveyard-ability` the engine would bring:
**Shambling Shell** {1}{B}{G} — Creature — Plant Zombie 3/1
> Sacrifice this creature: Put a +1/+1 counter on target creature.
> Dredge 3 (If you would draw a card, you may mill three cards instead. If you do, return this card from your graveyard to your hand.)

**P057b** — for `graveyard-ability` the engine would bring:
**Kathari Bomber** {1}{B}{R} — Creature — Bird Shaman 2/2
> Flying
> When this creature deals combat damage to a player, create two 1/1 red Goblin creature tokens and sacrifice this creature.
> Unearth {3}{B}{R} ({3}{B}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P057c** — for `mill` the engine would bring:
**Sludge Titan** {4}{B/G}{B/G} — Creature — Zombie Giant 6/6
> Trample
> Whenever this creature enters or attacks, mill five cards. You may put a creature card and/or a land card from among them into your hand.

**P057d** — for `mill` the engine would bring:
**Millstone** {2} — Artifact
> {2}, {T}: Target player mills two cards.

---

### C058
**Poxwalkers** {2}{B} — Creature — Zombie 3/1
> Deathtouch
> Curse of the Walking Pox — Whenever you cast a spell from anywhere other than your hand, return this card from your graveyard to the battlefield tapped.

The engine says it looks for: `cast-from-exile`, `discard`, `mill`, `graveyard-ability`

**P058a** — for `cast-from-exile` the engine would bring:
**Kang Prime** {3}{U}{B} — Legendary Creature — Human Villain 3/5
> Flying
> Whenever Kang Prime enters or attacks, exile cards from the top of your library until you exile a nonland card. Put two time counters on that card. If it doesn't have suspend, it gains suspend. (At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. If it's a creature, it has haste.)

**P058b** — for `cast-from-exile` the engine would bring:
**Jodah, the Unifier** {W}{U}{B}{R}{G} — Legendary Creature — Human Wizard 5/5
> Legendary creatures you control get +X/+X, where X is the number of legendary creatures you control.
> Whenever you cast a legendary spell from your hand, exile cards from the top of your library until you exile a legendary nonland card with lesser mana value. You may cast that card without paying its mana cost. Put the rest on the bottom of your library in a random order.

**P058c** — for `graveyard-ability` the engine would bring:
**Genju of the Realm** {W}{U}{B}{R}{G} — Legendary Enchantment — Aura
> Enchant land
> {2}: Enchanted land becomes a legendary 8/12 Spirit creature with trample until end of turn. It's still a land.
> When enchanted land is put into a graveyard, you may return Genju of the Realm from your graveyard to your hand.

**P058d** — for `graveyard-ability` the engine would bring:
**Garza's Assassin** {B}{B}{B} — Creature — Human Assassin 2/2
> Sacrifice this creature: Destroy target nonblack creature.
> Recover—Pay half your life, rounded up. (When another creature is put into your graveyard from the battlefield, you may pay half your life, rounded up. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

**P058e** — for `discard` the engine would bring:
**Miasmic Mummy** {1}{B} — Creature — Zombie Jackal 2/2
> When this creature enters, each player discards a card.

**P058f** — for `discard` the engine would bring:
**Transcendent Archaic** {7} — Creature — Avatar 6/6
> Vigilance
> Converge — When this creature enters, you may draw X cards, where X is the number of colors of mana spent to cast this spell. If you draw one or more cards this way, discard two cards.

---

### C059
**Dwalin, Weaponmaster** {1}{R/W} — Legendary Creature — Dwarf Warrior 2/1
> First strike
> Whenever Dwalin enters or attacks, put a hone counter on each Equipment you control. (Each hone counter on an Equipment grants +1/+0 to equipped creature.)

The engine says it looks for: `equipment`

**P059a** — for `equipment` the engine would bring:
**Bonehoard** {4} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +X/+X, where X is the number of creature cards in all graveyards.
> Equip {2}

**P059b** — for `equipment` the engine would bring:
**The Black Arrow** {3} — Legendary Artifact — Equipment
> Flash
> When The Black Arrow enters, it deals 1 damage to any target. If a Dragon is dealt damage this way, destroy it.
> Equipped creature gets +1/+1 and has reach.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C060
**Strange Augmentation** {B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1.
> Delirium — Enchanted creature gets an additional +2/+2 as long as there are four or more card types among cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P060a** — for `discard` the engine would bring:
**Murmuring Volume** {3} — Artifact — Book
> {T}: Add one mana of any color.
> {2}, {T}, Discard a card: Draw a card.

**P060b** — for `discard` the engine would bring:
**Necromancer's Familiar** {3}{B} — Creature — Bird Spirit 3/1
> Flying
> Hellbent — This creature has lifelink as long as you have no cards in hand.
> {B}, Discard a card: This creature gains indestructible until end of turn. Tap it.

**P060c** — for `graveyard` the engine would bring:
**Psychic Whorl** {2}{B} — Sorcery
> Target opponent discards two cards. Then if you control a Rat, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P060d** — for `graveyard` the engine would bring:
**Primal Witchstalker** {1}{B}{G} — Creature — Wolf 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill four cards. When you do, return target land card from your graveyard to the battlefield tapped. (To mill four cards, put the top four cards of your library into your graveyard.)

**P060e** — for `mill` the engine would bring:
**Reito Sentinel** {3} — Artifact Creature — Construct 3/3
> Defender
> When this creature enters, target player mills three cards. (They put the top three cards of their library into their graveyard.)
> {3}: Put target card from a graveyard on the bottom of its owner's library.

**P060f** — for `mill` the engine would bring:
**Visage of Dread // Dread Osseosaur** {1}{B} — Artifact // Creature — Dinosaur Skeleton Horror
> When this artifact enters, target opponent reveals their hand. You choose an artifact or creature card from it. That player discards that card.
> Craft with two creatures {5}{B} ({5}{B}, Exile this artifact, Exile the two from among creatures you control and/or creature cards in your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Menace
> Whenever this creature enters or attacks, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

---

### C061
**Culling Dais** {2} — Artifact
> {T}, Sacrifice a creature: Put a charge counter on this artifact.
> {1}, Sacrifice this artifact: Draw a card for each charge counter on this artifact.

The engine says it looks for: `death-trigger`, `tokens`, `sacrifice-fodder`, `proliferate`, `death-payoff`

**P061a** — for `proliferate` the engine would bring:
**Maulfist Revolutionary** {1}{G}{G} — Creature — Human Warrior 3/3
> Trample
> When this creature enters or dies, for each kind of counter on target permanent or player, give that permanent or player another counter of that kind.

**P061b** — for `proliferate` the engine would bring:
**Tainted Observer** {1}{G}{U} — Creature — Phyrexian Bird 2/3
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> Whenever another creature you control enters, you may pay {2}. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P061c** — for `tokens` the engine would bring:
**Shadow Summoning** {W}{B} — Sorcery
> Create two tapped 1/1 white Spirit creature tokens with flying.

**P061d** — for `tokens` the engine would bring:
**David and Carol Marcus, Creators** {2}{G} — Legendary Creature — Human Scientist 1/3
> When David and Carol Marcus enter, create a tapped Planet land token named New Planet with "{T}: Add one mana of any color."

**P061e** — for `death-trigger` the engine would bring:
**Undead Butler** {1}{B} — Creature — Zombie 1/2
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> When this creature dies, you may exile it. When you do, return target creature card from your graveyard to your hand.

**P061f** — for `death-trigger` the engine would bring:
**Mindslicer** {2}{B}{B} — Creature — Horror 4/3
> When this creature dies, each player discards their hand.

---

### C062
**Farrel's Zealot** {1}{W}{W} — Creature — Human 2/2
> Whenever this creature attacks and isn't blocked, you may have it deal 3 damage to target creature. If you do, this creature assigns no combat damage this turn.

The engine says it looks for: `evasion-granting`

**P062a** — for `evasion-granting` the engine would bring:
**Bladed Pinions** {2} — Artifact — Equipment
> Equipped creature has flying and first strike.
> Equip {2}

**P062b** — for `evasion-granting` the engine would bring:
**Unquestioned Authority** {2}{W} — Enchantment — Aura
> Enchant creature
> When this Aura enters, draw a card.
> Enchanted creature has protection from creatures.

---

### C063
**Eloise, Nephalia Sleuth** {3}{U}{B} — Legendary Creature — Human Rogue 4/4
> Whenever another creature you control dies, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a token, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

The engine says it looks for: `sacrifice-fodder`, `sac-outlet`, `tokens`

**P063a** — for `sac-outlet` the engine would bring:
**Gollum the Abandoned** {1}{B} — Legendary Creature — Halfling Horror 2/2
> Gollum can't block.
> When Gollum enters, exile up to one target card from an opponent's graveyard. Each opponent loses 2 life.
> {2}, Sacrifice an artifact or creature: Return this card from your graveyard to your hand. Activate only as a sorcery.

**P063b** — for `sac-outlet` the engine would bring:
**Flesh Carver** {2}{B} — Creature — Human Wizard 2/2
> Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
> {1}{B}, Sacrifice another creature: Put two +1/+1 counters on this creature.
> When this creature dies, create an X/X black Horror creature token, where X is this creature's power.

**P063c** — for `sacrifice-fodder` the engine would bring:
**Callous Inspector** {B} — Creature — Human Soldier 1/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature dies, it deals 1 damage to you. Create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P063d** — for `sacrifice-fodder` the engine would bring:
**Oath of the Grey Host** {3}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — You and target opponent each create a Food token.
> II — Each opponent loses 3 life. Create a Treasure token.
> III — Create three tapped 1/1 white Spirit creature tokens with flying.

**P063e** — for `tokens` the engine would bring:
**Ozox, the Clattering King** {2}{B} — Legendary Creature — Skeleton Noble 3/2
> Ozox can't block.
> When Ozox dies, create Jumblebones, a legendary 2/1 black Skeleton creature token with "Jumblebones can't block" and "When Jumblebones leaves the battlefield, return target card named Ozox, the Clattering King from your graveyard to your hand."

**P063f** — for `tokens` the engine would bring:
**Mu Yanling, Wind Rider** {2}{U}{U} — Legendary Creature — Human Wizard Pilot 2/4
> When Mu Yanling enters, create a 3/2 colorless Vehicle artifact token with crew 1.
> Vehicles you control have flying.
> Whenever one or more creatures you control with flying deal combat damage to a player, draw a card.

---

### C064
**Cathar's Companion** {2}{W} — Creature — Dog 3/1
> Whenever you cast a noncreature spell, this creature gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

The engine says it looks for: `noncreature`

**P064a** — for `noncreature` the engine would bring:
**And They Shall Know No Fear** {1}{W} — Instant
> Choose a creature type. Creatures you control of the chosen type get +1/+0 and gain indestructible until end of turn.

**P064b** — for `noncreature` the engine would bring:
**Healing Hands** {2}{W} — Sorcery
> Target player gains 4 life.
> Draw a card.

---

### C065
**Weaver of Blossoms // Blossom-Clad Werewolf** {2}{G} — Creature — Human Werewolf // Creature — Werewolf 2/3
> {T}: Add one mana of any color.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // {T}: Add two mana of any one color.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

The engine says it looks for: `day-night`

**P065a** — for `day-night` the engine would bring:
**Unnatural Moonrise** {R}{G} — Sorcery
> It becomes night. Until end of turn, target creature gets +1/+0 and gains trample and "Whenever this creature deals combat damage to a player, draw a card."
> Flashback {2}{R}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P065b** — for `day-night` the engine would bring:
**Howlpack Piper // Wildsong Howler** {3}{G} — Creature — Human Werewolf // Creature — Werewolf 2/2
> This spell can't be countered.
> {1}{G}, {T}: You may put a creature card from your hand onto the battlefield. If it's a Wolf or Werewolf, untap this creature. Activate only as a sorcery.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever this creature enters or transforms into Wildsong Howler, look at the top six cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

---

### C066
**Evereth, Viceroy of Plunder** {2}{B} — Legendary Creature — Vampire Soldier 2/2
> Flying
> Sacrifice another creature or artifact: Put a +1/+1 counter on Evereth. If the sacrificed permanent was a Treasure, Evereth gains lifelink until end of turn. Activate only as a sorcery.
> When Evereth dies, you may pay {1}{B/R}. When you do, Evereth deals damage equal to its power to each opponent.

The engine says it looks for: `treasure`, `death-payoff`, `artifact-tokens`

**P066a** — for `artifact-tokens` the engine would bring:
**Namazu Trader** {3}{B} — Creature — Fish Citizen 3/4
> When this creature enters, you lose 1 life and create a Treasure token.
> Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P066b** — for `artifact-tokens` the engine would bring:
**Lacerate Flesh** {4}{R} — Sorcery
> Lacerate Flesh deals 4 damage to target creature. Create a number of Blood tokens equal to the amount of excess damage dealt to that creature this way. (They're artifacts with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P066c** — for `treasure` the engine would bring:
**Pitiless Plunderer** {3}{B} — Creature — Human Pirate 1/4
> Whenever another creature you control dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P066d** — for `treasure` the engine would bring:
**Undercity Scrounger** {2}{B} — Artifact Creature — Human Rogue 1/4
> {T}: Create a Treasure token. Activate only if a creature died this turn. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P066e** — for `death-payoff` the engine would bring:
**Gixian Infiltrator** {1}{B} — Creature — Phyrexian Human 2/1
> Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.

**P066f** — for `death-payoff` the engine would bring:
**Giant Fly** {2}{B} — Creature — Insect 2/2
> Flying
> Whenever you sacrifice another permanent, this creature gets +1/+0 until end of turn.

---

### C067
**Harold and Bob, First Numens** {2}{G} — Legendary Creature — Treefolk Mutant 3/3
> Reach, vigilance
> When Harold and Bob dies, if it was a creature, return it to the battlefield. It's an Aura enchantment with enchant Forest you control and "Enchanted Forest has '{T}: Add three mana of any one color. You get two rad counters.'" Harold and Bob loses all other abilities.

The engine says it looks for: `sac-outlet`

**P067a** — for `sac-outlet` the engine would bring:
**Varolz, the Scar-Striped** {1}{B}{G} — Legendary Creature — Troll Warrior 2/2
> Each creature card in your graveyard has scavenge. The scavenge cost is equal to its mana cost. (Exile a creature card from your graveyard and pay its mana cost: Put a number of +1/+1 counters equal to that card's power on target creature. Scavenge only as a sorcery.)
> Sacrifice another creature: Regenerate Varolz.

**P067b** — for `sac-outlet` the engine would bring:
**Faunsbane Troll** {2}{B}{G} — Creature — Troll 4/4
> When this creature enters, create a Monster Role token attached to it. (Enchanted creature gets +1/+1 and has trample.)
> {1}, Sacrifice an Aura attached to this creature: This creature fights target creature you don't control. If that creature would die this turn, exile it instead. Activate only as a sorcery.

---

### C068
**Arcbound Javelineer** {W} — Artifact Creature — Soldier 0/1
> {T}, Remove X +1/+1 counters from this creature: It deals X damage to target attacking or blocking creature.
> Modular 1 (This creature enters with a +1/+1 counter on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

The engine says it looks for: `counters`, `has:artifact+creature`

**P068a** — for `counters` the engine would bring:
**Shrewd Storyteller** {1}{G}{W} — Creature — Human Survivor 3/3
> Survival — At the beginning of your second main phase, if this creature is tapped, put a +1/+1 counter on target creature.

**P068b** — for `counters` the engine would bring:
**Reap What Is Sown** {1}{G}{W} — Instant
> Put a +1/+1 counter on each of up to three target creatures.

**P068c** — for `has:artifact+creature` the engine would bring:
**Soultether Golem** {2} — Artifact Creature — Golem 3/3
> Vanishing 1 (This creature enters with a time counter on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
> Whenever another creature you control enters, put a time counter on this creature.

**P068d** — for `has:artifact+creature` the engine would bring:
**Crenellated Wall** {4} — Artifact Creature — Wall 0/4
> Defender (This creature can't attack.)
> {T}: Target creature gets +0/+4 until end of turn.

---

### C069
**Grim Strider** {3}{B} — Creature — Horror 6/6
> This creature gets -1/-1 for each card in your hand.

The engine says it looks for: `discard`, `empty-hand`

**P069a** — for `empty-hand` the engine would bring:
**Tragic Fall** {1}{B} — Instant
> Target creature gets -3/-3 until end of turn.
> Hellbent — That creature gets -13/-13 until end of turn instead if you have no cards in hand.

**P069b** — for `empty-hand` the engine would bring:
**Bandit's Talent** {1}{B} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> When this Class enters, each opponent discards two cards unless they discard a nonland card.
> {B}: Level 2
> At the beginning of each opponent's upkeep, if that player has one or fewer cards in hand, they lose 2 life.
> {3}{B}: Level 3
> At the beginning of your draw step, draw an additional card for each opponent who has one or fewer cards in hand.

**P069c** — for `discard` the engine would bring:
**Iron-Shield Elf** {1}{B} — Creature — Elf Warrior 3/1
> Discard a card: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it. If its toughness is 0 or less, it still dies.)

**P069d** — for `discard` the engine would bring:
**Obsessive Stitcher** {1}{U}{B} — Creature — Human Wizard 0/3
> {T}: Draw a card, then discard a card.
> {2}{U}{B}, {T}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield.

---

### C070
**Lavinia, Azorius Renegade** {W}{U} — Legendary Creature — Human Soldier 2/2
> Each opponent can't cast noncreature spells with mana value greater than the number of lands that player controls.
> Whenever an opponent casts a spell, if no mana was spent to cast it, counter that spell.

The engine says it looks for: `noncreature`

**P070a** — for `noncreature` the engine would bring:
**Karametra's Blessing** {W} — Instant
> Target creature gets +2/+2 until end of turn. If it's an enchanted creature or enchantment creature, it also gains hexproof and indestructible until end of turn. (It can't be the target of spells or abilities your opponents control. Damage and effects that say "destroy" don't destroy it.)

**P070b** — for `noncreature` the engine would bring:
**Dependable Quinjet** {3} — Artifact — Vehicle 3/3
> Flying
> {T}: Add one mana of any color.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)
