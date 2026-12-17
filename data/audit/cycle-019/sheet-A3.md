# Pairing audit cycle-019, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-019/A3.txt.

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

### C121
**Giant Opportunity** {2}{G} — Sorcery
> You may sacrifice two Foods. If you do, create a 7/7 green Giant creature token. Otherwise, create three Food tokens. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

The engine says it looks for: `lifegain`, `food`

**P121a** — for `food` the engine would bring:
**Intrepid Trufflesnout // Go Hog Wild** {1}{G} // {1}{G} — Creature — Boar // Instant — Adventure 3/1
> Whenever this creature attacks alone, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.") // Target creature gets +2/+2 until end of turn. (Then exile this card. You may cast the creature later from exile.)

**P121b** — for `food` the engine would bring:
**Elanor Gardner** {3}{G} — Legendary Creature — Halfling Scout 2/4
> When Elanor enters, create a Food token.
> At the beginning of your end step, if you sacrificed a Food this turn, you may search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

**P121c** — for `lifegain` the engine would bring:
**Tough Cookie** {1}{G} — Artifact Creature — Food Golem 2/2
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}{G}: Until end of turn, target noncreature artifact you control becomes a 4/4 artifact creature.
> {2}, {T}, Sacrifice this creature: You gain 3 life.

**P121d** — for `lifegain` the engine would bring:
**Skola Grovedancer** {1}{G} — Enchantment Creature — Satyr Druid 2/2
> Whenever a land card is put into your graveyard from anywhere, you gain 1 life.
> {2}{G}: Mill a card. (Put the top card of your library into your graveyard.)

---

### C122
**Black Waltz No. 3** {2}{B}{R} — Legendary Creature — Wizard 2/2
> Flying, deathtouch
> Whenever you cast a noncreature spell, Black Waltz No. 3 deals 2 damage to each opponent.

The engine says it looks for: `noncreature`

**P122a** — for `noncreature` the engine would bring:
**Doom Blade** {1}{B} — Instant
> Destroy target nonblack creature.

**P122b** — for `noncreature` the engine would bring:
**Feebleness** {1}{B} — Enchantment — Aura
> Flash
> Enchant creature
> Enchanted creature gets -2/-1.

---

### C123
**Laughing Jasper Flint** {1}{B}{R} — Legendary Creature — Lizard Rogue 4/3
> Creatures you control but don't own are Mercenaries in addition to their other types.
> At the beginning of your upkeep, exile the top X cards of target opponent's library, where X is the number of outlaws you control. Until end of turn, you may cast spells from among those cards, and mana of any type can be spent to cast those spells.

The engine says it looks for: `tribe-rogue|warlock|pirate|assassin|mercenary`, `steal`

**P123a** — for `steal` the engine would bring:
**Vedalken Shackles** {3} — Artifact
> You may choose not to untap this artifact during your untap step.
> {2}, {T}: Gain control of target creature with power less than or equal to the number of Islands you control for as long as this artifact remains tapped.

**P123b** — for `steal` the engine would bring:
**Skyfire Kirin** {2}{R}{R} — Legendary Creature — Kirin Spirit 3/3
> Flying
> Whenever you cast a Spirit or Arcane spell, you may gain control of target creature with that spell's mana value until end of turn.

**P123c** — for `tribe-rogue|warlock|pirate|assassin|mercenary` the engine would bring:
**Blood Burglar** {1}{B} — Creature — Vampire Rogue 2/2
> During your turn, this creature has lifelink.(Damage dealt by this creature also causes you to gain that much life.)

**P123d** — for `tribe-rogue|warlock|pirate|assassin|mercenary` the engine would bring:
**Desmond Miles** {1}{B} — Legendary Creature — Human Assassin 1/3
> Menace
> Desmond Miles gets +1/+0 for each other Assassin you control and each Assassin card in your graveyard.
> Whenever Desmond Miles deals combat damage to a player, surveil X, where X is the amount of damage it dealt to that player.

---

### C124
**Wild Growth** {G} — Enchantment — Aura
> Enchant land
> Whenever enchanted land is tapped for mana, its controller adds an additional {G}.

The engine says it looks for: `mana-sink`

**P124a** — for `mana-sink` the engine would bring:
**Barkhide Troll** {G}{G} — Creature — Troll 2/2
> This creature enters with a +1/+1 counter on it.
> {1}, Remove a +1/+1 counter from this creature: This creature gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)

**P124b** — for `mana-sink` the engine would bring:
**Follow the Lumarets** {1}{G} — Sorcery
> Infusion — Look at the top four cards of your library. You may reveal a creature or land card from among them and put it into your hand. If you gained life this turn, you may instead reveal two creature and/or land cards from among them and put them into your hand. Put the rest on the bottom of your library in a random order.

---

### C125
**Paragon of Fierce Defiance** {3}{R} — Creature — Human Warrior 2/2
> Other red creatures you control get +1/+1.
> {R}, {T}: Another target red creature you control gains haste until end of turn. (It can attack and {T} this turn.)

The engine says it looks for: `has:creature+red`

**P125a** — for `has:creature+red` the engine would bring:
**Lathnu Sailback** {4}{R} — Creature — Lizard 5/4
> 

**P125b** — for `has:creature+red` the engine would bring:
**Deathbellow Raider** {1}{R} — Creature — Minotaur Berserker 2/3
> This creature attacks each combat if able.
> {2}{B}: Regenerate this creature.

---

### C126
**Mortarion, Daemon Primarch** {5}{B} — Legendary Creature — Demon Primarch 5/6
> Flying
> Primarch of the Death Guard — At the beginning of your end step, you may pay {X}. If you do, create X 2/2 black Astartes Warrior creature tokens with menace. X can't be greater than the amount of life you lost this turn.

The engine says it looks for: `lifegain`, `pays-life`

**P126a** — for `pays-life` the engine would bring:
**Infectious Inquiry** {2}{B} — Sorcery
> You draw two cards and you lose 2 life. Each opponent gets a poison counter.

**P126b** — for `pays-life` the engine would bring:
**Foreboding Fruit** {2}{B} — Sorcery
> Target player draws two cards and loses 2 life.
> Adamant — If at least three black mana was spent to cast this spell, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P126c** — for `lifegain` the engine would bring:
**Etched Host Doombringer** {4}{B} — Creature — Phyrexian Demon 3/5
> When this creature enters, choose one —
> • Target opponent loses 2 life and you gain 2 life.
> • Choose target battle. If an opponent protects it, remove three defense counters from it. Otherwise, put three defense counters on it.

**P126d** — for `lifegain` the engine would bring:
**Candy Trail** {1} — Artifact — Food Clue
> When this artifact enters, scry 2.
> {2}, {T}, Sacrifice this artifact: You gain 3 life and draw a card.

---

### C127
**Vraska's Stoneglare** {4}{B}{G} — Sorcery
> Destroy target creature. You gain life equal to its toughness. You may search your library and/or graveyard for a card named Vraska, Regal Gorgon, reveal it, and put it into your hand. If you search your library this way, shuffle.

The engine says it looks for: `card:Vraska,_Regal_Gorgon`

**P127a** — for `card:Vraska,_Regal_Gorgon` the engine would bring:
**Vraska, Regal Gorgon** {5}{B}{G} — Legendary Planeswalker — Vraska
> +2: Put a +1/+1 counter on up to one target creature. That creature gains menace until end of turn.
> −3: Destroy target creature.
> −10: For each creature card in your graveyard, put a +1/+1 counter on each creature you control.

---

### C128
**Lord of Extinction** {3}{B}{G} — Creature — Elemental */*
> Lord of Extinction's power and toughness are each equal to the number of cards in all graveyards.

The engine says it looks for: `graveyard`, `mill`

**P128a** — for `graveyard` the engine would bring:
**Town Greeter** {1}{G} — Creature — Human Citizen 1/1
> When this creature enters, mill four cards. You may put a land card from among them into your hand. If you put a Town card into your hand this way, you gain 2 life. (To mill four cards, a player puts the top four cards of their library into their graveyard.)

**P128b** — for `graveyard` the engine would bring:
**Sword of Once and Future** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has protection from blue and from black.
> Whenever equipped creature deals combat damage to a player, surveil 2. Then you may cast an instant or sorcery spell with mana value 2 or less from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.
> Equip {2}

**P128c** — for `mill` the engine would bring:
**Flitting Guerrilla** {2}{B} — Creature — Faerie Rogue 2/2
> Flying
> When this creature dies, each player mills two cards. Then you may exile this card. When you do, put target creature or battle card from your graveyard on top of your library. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

**P128d** — for `mill` the engine would bring:
**Ashiok, Dream Render** {1}{U/B}{U/B} — Legendary Planeswalker — Ashiok
> Spells and abilities your opponents control can't cause their controller to search their library.
> −1: Target player mills four cards. Then exile each opponent's graveyard.

---

### C129
**Rin and Seri, Inseparable** {1}{R}{G}{W} — Legendary Creature — Dog Cat 4/4
> Whenever you cast a Dog spell, create a 1/1 green Cat creature token.
> Whenever you cast a Cat spell, create a 1/1 white Dog creature token.
> {R}{G}{W}, {T}: Rin and Seri deals damage to any target equal to the number of Dogs you control. You gain life equal to the number of Cats you control.

The engine says it looks for: `tribe-dog|cat`, `tokens`, `fixing`

**P129a** — for `tokens` the engine would bring:
**Heartstring Puller** {3}{R} — Creature — Elf Sorcerer 3/1
> Trample
> When this creature enters, create a 2/2 colorless Wizard Soldier creature token named Cadet.

**P129b** — for `tokens` the engine would bring:
**Pride Sovereign** {2}{G} — Creature — Cat 2/2
> This creature gets +1/+1 for each other Cat you control.
> {W}, {T}, Exert this creature: Create two 1/1 white Cat creature tokens with lifelink. (An exerted creature won't untap during your next untap step.)

**P129c** — for `fixing` the engine would bring:
**Warp Core** {2} — Artifact
> When this artifact enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {1}, {T}: Put two charge counters on target Spacecraft. Activate only as a sorcery.

**P129d** — for `fixing` the engine would bring:
**Konstrari Improviser // Soul Tether** {1}{R/G} // {2}{R/G} — Creature — Human Artificer // Sorcery 2/2
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Create a Heartwood token. (It's a red and green artifact with "{T}: Add {R} or {G}.")

**P129e** — for `tribe-dog|cat` the engine would bring:
**Akoum Hellhound** {R} — Creature — Elemental Dog 0/1
> Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.

**P129f** — for `tribe-dog|cat` the engine would bring:
**Salt Road Ambushers** {3}{G} — Creature — Dog Warrior 3/3
> Whenever another permanent you control is turned face up, if it's a creature, put two +1/+1 counters on it.
> Megamorph {3}{G}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)

---

### C130
**Stonybrook Schoolmaster** {2}{W} — Creature — Merfolk Wizard 1/2
> Whenever this creature becomes tapped, you may create a 1/1 blue Merfolk Wizard creature token.

The engine says it looks for: `tap-ability`, `vehicles`, `taps-own`

**P130a** — for `vehicles` the engine would bring:
**Bomat Bazaar Barge** {4} — Artifact — Vehicle 5/5
> When this Vehicle enters, draw a card.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P130b** — for `vehicles` the engine would bring:
**Ballista Charger** {5} — Artifact — Vehicle 6/6
> Whenever this Vehicle attacks, it deals 1 damage to any target.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P130c** — for `taps-own` the engine would bring:
**Wurmwall Sweeper** {2} — Artifact — Spacecraft 2/2
> When this Spacecraft enters, surveil 2.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 4+.)
> 4+ | Flying

**P130d** — for `taps-own` the engine would bring:
**Adrestia** {3} — Legendary Artifact — Vehicle 4/3
> Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
> Whenever Adrestia attacks, if an Assassin crewed it this turn, draw a card. Adrestia becomes an Assassin in addition to its other types until end of turn.
> Crew 1

**P130e** — for `tap-ability` the engine would bring:
**Opaline Unicorn** {3} — Artifact Creature — Unicorn 1/2
> {T}: Add one mana of any color.

**P130f** — for `tap-ability` the engine would bring:
**Bounty Agent** {1}{W} — Creature — Human Soldier 2/2
> Vigilance
> {T}, Sacrifice this creature: Destroy target legendary permanent that's an artifact, creature, or enchantment.

---

### C131
**Twist Allegiance** {6}{R} — Sorcery
> You and target opponent each gain control of all creatures the other controls until end of turn. Untap those creatures. Those creatures gain haste until end of turn.

The engine says it looks for: `sac-outlet`

**P131a** — for `sac-outlet` the engine would bring:
**Seething Pathblazer** {2}{R} — Creature — Elemental Warrior 2/2
> Sacrifice an Elemental: This creature gets +2/+0 and gains first strike until end of turn.

**P131b** — for `sac-outlet` the engine would bring:
**Scarland Thrinax** {B}{R}{G} — Creature — Lizard 2/2
> Sacrifice a creature: Put a +1/+1 counter on this creature.

---

### C132
**Dragonfly Swarm** {1}{U}{R} — Creature — Dragon Insect */3
> Flying, ward {1} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
> This creature's power is equal to the number of noncreature, nonland cards in your graveyard.
> When this creature dies, if there's a Lesson card in your graveyard, draw a card.

The engine says it looks for: `noncreature`, `graveyard`, `sac-outlet`, `mill`, `lessons`, `discard`, `lands-in-graveyard`

**P132a** — for `sac-outlet` the engine would bring:
**Elite Headhunter** {B/R}{B/R}{B/R}{B/R} — Creature — Human Knight 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> {B/R}{B/R}{B/R}, Sacrifice another creature or an artifact: This creature deals 2 damage to target creature or planeswalker.

**P132b** — for `sac-outlet` the engine would bring:
**Witch's Oven** {1} — Artifact
> {T}, Sacrifice a creature: Create a Food token. If the sacrificed creature's toughness was 4 or greater, create two Food tokens instead. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P132c** — for `lessons` the engine would bring:
**It'll Quench Ya!** {1}{U} — Instant — Lesson
> Counter target spell unless its controller pays {2}.

**P132d** — for `lessons` the engine would bring:
**How to Start a Riot** {2}{R} — Instant — Lesson
> Target creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)
> Creatures target player controls get +2/+0 until end of turn.

**P132e** — for `noncreature` the engine would bring:
**Chromatic Orrery** {7} — Legendary Artifact
> You may spend mana as though it were mana of any color.
> {T}: Add {C}{C}{C}{C}{C}.
> {5}, {T}: Draw a card for each color among permanents you control.

**P132f** — for `noncreature` the engine would bring:
**Faerie Trickery** {1}{U}{U} — Kindred Instant — Faerie
> Counter target non-Faerie spell. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.

---

### C133
**Troyan, Gutsy Explorer** {1}{G}{U} — Legendary Creature — Vedalken Scout 1/3
> {T}: Add {G}{U}. Spend this mana only to cast spells with mana value 5 or greater or spells with {X} in their mana costs.
> {U}, {T}: Draw a card, then discard a card.

The engine says it looks for: `has:card+mv>=5`, `x-spells`, `graveyard-ability`

**P133a** — for `x-spells` the engine would bring:
**Tyvar's Stand** {X}{G} — Instant
> Target creature you control gets +X/+X and gains hexproof and indestructible until end of turn. (It can't be the target of spells or abilities your opponents control. Damage and effects that say "destroy" don't destroy it.)

**P133b** — for `x-spells` the engine would bring:
**Open the Way** {X}{G}{G} — Sorcery
> X can't be greater than the number of players in the game.
> Reveal cards from the top of your library until you reveal X land cards. Put those land cards onto the battlefield tapped and the rest on the bottom of your library in a random order.

**P133c** — for `graveyard-ability` the engine would bring:
**Inspiration from Beyond** {2}{U} — Sorcery
> Mill three cards, then return an instant or sorcery card from your graveyard to your hand.
> Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P133d** — for `graveyard-ability` the engine would bring:
**Tocasia, Dig Site Mentor** {1}{G}{W}{U} — Legendary Creature — Human Artificer 4/3
> Creatures you control have vigilance and "{T}: Surveil 1." (To surveil 1, look at the top card of your library. You may put that card into your graveyard.)
> {2}{G}{G}{W}{W}{U}{U}, Exile this card from your graveyard: Return any number of target artifact cards with total mana value 10 or less from your graveyard to the battlefield. Activate only as a sorcery.

**P133e** — for `has:card+mv>=5` the engine would bring:
**Braulios of Pheres Band** {3}{G}{G} — Legendary Creature — Centaur Scout */*
> Braulios's power and toughness are each equal to the number of lands you control.
> Whenever Braulios attacks, draw a card, then you may put a land card from your hand onto the battlefield.

**P133f** — for `has:card+mv>=5` the engine would bring:
**Riparian Tiger** {3}{G}{G} — Creature — Cat 4/4
> Trample
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, it gets +2/+2 until end of turn.

---

### C134
**Banishing Stroke** {5}{W} — Instant
> Put target artifact, creature, or enchantment on the bottom of its owner's library.
> Miracle {W} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

The engine says it looks for: `top-manipulation`, `scry`

**P134a** — for `top-manipulation` the engine would bring:
**Carrot Cake** {1}{W} — Artifact — Food
> When this artifact enters and when you sacrifice it, create a 1/1 white Rabbit creature token and scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> {2}, {T}, Sacrifice this artifact: You gain 3 life.

**P134b** — for `top-manipulation` the engine would bring:
**Stone Docent** {1}{W} — Creature — Spirit Chimera 3/1
> {W}, Exile this card from your graveyard: You gain 2 life. Surveil 1. Activate only as a sorcery. (Look at the top card of your library. You may put it into your graveyard.)

**P134c** — for `scry` the engine would bring:
**Aang's Iceberg** {2}{W} — Enchantment
> Flash
> When this enchantment enters, exile up to one other target nonland permanent until this enchantment leaves the battlefield.
> Waterbend {3}: Sacrifice this enchantment. If you do, scry 2. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

**P134d** — for `scry` the engine would bring:
**Compassionate Healer** {1}{W} — Creature — Human Cleric Ally 2/2
> Whenever this creature becomes tapped, you gain 1 life and scry 1. (Look at the top card of your library. You may put it on the bottom.)

---

### C135
**Tenacious Hunter** {2}{G}{G} — Creature — Crocodile 4/4
> As long as a creature has a -1/-1 counter on it, this creature has vigilance and deathtouch.

The engine says it looks for: `minus-counters`

**P135a** — for `minus-counters` the engine would bring:
**Defiant Greatmaw** {2}{G} — Creature — Hippo 4/5
> When this creature enters, put two -1/-1 counters on target creature you control.
> Whenever you put one or more -1/-1 counters on this creature, remove a -1/-1 counter from another target creature you control.

**P135b** — for `minus-counters` the engine would bring:
**Necropede** {2} — Artifact Creature — Phyrexian Insect 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, you may put a -1/-1 counter on target creature.

---

### C136
**Oculus Whelp** {3}{U} — Creature — Phyrexian Dragon 3/2
> Flying
> As long as you control a transformed permanent, this creature has "When this creature dies, draw a card."

The engine says it looks for: `transform`

**P136a** — for `transform` the engine would bring:
**Soulcipher Board // Cipherbound Spirit** {1}{U} — Artifact // Creature — Spirit
> This artifact enters with three omen counters on it.
> {1}{U}, {T}: Look at the top two cards of your library. Put one of them into your graveyard.
> Whenever a creature card is put into your graveyard from anywhere, remove an omen counter from this artifact. Then if it has no omen counters on it, transform it. // Flying
> This creature can block only creatures with flying.
> {3}{U}: Draw two cards, then discard a card.

**P136b** — for `transform` the engine would bring:
**Baithook Angler // Hook-Haunt Drifter** {1}{U} — Creature — Human Peasant // Creature — Spirit 2/1
> Disturb {1}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> If Hook-Haunt Drifter would be put into a graveyard from anywhere, exile it instead.

---

### C137
**Jetmir's Fixer** {R}{G} — Creature — Cat Warrior 2/2
> {R}{G}: This creature gets +1/+1 until end of turn. If mana from a Treasure was spent to activate this ability, put a +1/+1 counter on this creature instead.

The engine says it looks for: `treasure`

**P137a** — for `treasure` the engine would bring:
**Dori, Bearer of Friends** {2}{R} — Legendary Creature — Dwarf Warrior 3/2
> Trample
> When Dori enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P137b** — for `treasure` the engine would bring:
**Gold Pan** {2} — Artifact — Equipment
> When this Equipment enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Equipped creature gets +1/+1.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C138
**Hornet Nest** {2}{G} — Creature — Insect 0/2
> Defender (This creature can't attack.)
> Whenever this creature is dealt damage, create that many 1/1 green Insect creature tokens with flying and deathtouch. (Any amount of damage a creature with deathtouch deals to a creature is enough to destroy it.)

The engine says it looks for: `self-damage`

**P138a** — for `self-damage` the engine would bring:
**Blasting Station** {3} — Artifact
> {T}, Sacrifice a creature: This artifact deals 1 damage to any target.
> Whenever a creature enters, you may untap this artifact.

**P138b** — for `self-damage` the engine would bring:
**Jolene, Plundering Pugilist** {1}{R}{G} — Legendary Creature — Human Mercenary 4/2
> Whenever you attack with one or more creatures with power 4 or greater, create a Treasure token.
> {1}{R}, Sacrifice a Treasure: Jolene deals 1 damage to any target.

---

### C139
**Buzzard-Wasp Colony** {3}{B} — Creature — Bird Insect 2/2
> Flying
> When this creature enters, you may sacrifice an artifact or creature. If you do, draw a card.
> Whenever another creature you control dies, if it had counters on it, put its counters on this creature.

The engine says it looks for: `sac-outlet`, `tokens`, `counters`, `has:card+treasure|food|clues`, `artifact-tokens`

**P139a** — for `artifact-tokens` the engine would bring:
**Redrock Sentinel** {3} — Artifact Creature — Golem 2/4
> Defender
> {2}, {T}, Sacrifice a land: Draw a card and create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P139b** — for `artifact-tokens` the engine would bring:
**Scrounge for Eternity** {2}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Return target creature or Spacecraft card with mana value 5 or less from your graveyard to the battlefield. Then create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")

**P139c** — for `counters` the engine would bring:
**Armament Corps** {2}{W}{B}{G} — Creature — Human Soldier 4/4
> When this creature enters, distribute two +1/+1 counters among one or two target creatures you control.

**P139d** — for `counters` the engine would bring:
**Ecologist's Terrarium** {2} — Artifact
> When this artifact enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}, Sacrifice this artifact: Put a +1/+1 counter on target creature. Activate only as a sorcery.

**P139e** — for `tokens` the engine would bring:
**Bitterblossom** {1}{B} — Kindred Enchantment — Faerie
> At the beginning of your upkeep, you lose 1 life and create a 1/1 black Faerie Rogue creature token with flying.

**P139f** — for `tokens` the engine would bring:
**Hobbling Zombie** {2}{B} — Creature — Zombie 2/2
> Deathtouch
> When this creature dies, create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)

---

### C140
**Attuned Hunter** {2}{G} — Creature — Human Ranger 3/3
> Trample
> Whenever one or more cards leave your graveyard during your turn, put a +1/+1 counter on this creature.

The engine says it looks for: `graveyard`, `graveyard-ability`, `mill`, `recursion`, `graveyard-exile`, `reanimation`

**P140a** — for `reanimation` the engine would bring:
**Back for More** {4}{B}{G} — Instant
> Return target creature card from your graveyard to the battlefield. When you do, it fights up to one target creature you don't control. (Each deals damage equal to its power to the other.)

**P140b** — for `reanimation` the engine would bring:
**Seedship Broodtender** {B}{G} — Creature — Insect Citizen 2/3
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {3}{B}{G}, Sacrifice this creature: Return target creature or Spacecraft card from your graveyard to the battlefield. Activate only as a sorcery.

**P140c** — for `recursion` the engine would bring:
**Aether Helix** {3}{G}{U} — Sorcery
> Return target permanent to its owner's hand. Return target permanent card from your graveyard to your hand.

**P140d** — for `recursion` the engine would bring:
**Woodland Acolyte // Mend the Wilds** {2}{W} // {G} — Creature — Human Cleric // Instant — Adventure 2/2
> When this creature enters, draw a card. // Put target permanent card from your graveyard on top of your library. (Then exile this card. You may cast the creature later from exile.)

**P140e** — for `graveyard-ability` the engine would bring:
**Brawn** {3}{G} — Creature — Incarnation 3/3
> Trample
> As long as this card is in your graveyard and you control a Forest, creatures you control have trample.

**P140f** — for `graveyard-ability` the engine would bring:
**Deep Reconnaissance** {2}{G} — Sorcery
> Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.
> Flashback {4}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C141
**Cult Healer** {2}{W} — Creature — Human Doctor 3/3
> Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, this creature gains lifelink until end of turn.

The engine says it looks for: `enchantments`, `has:room`

**P141a** — for `has:room` the engine would bring:
**Grand Entryway // Elegant Rotunda** {1}{W} // {2}{W} — Enchantment — Room // Enchantment — Room
> When you unlock this door, create a 1/1 white Glimmer enchantment creature token.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, put a +1/+1 counter on each of up to two target creatures.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

**P141b** — for `has:room` the engine would bring:
**Surgical Suite // Hospital Room** {1}{W} // {3}{W} — Enchantment — Room // Enchantment — Room
> When you unlock this door, return target creature card with mana value 3 or less from your graveyard to the battlefield.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Whenever you attack, put a +1/+1 counter on target attacking creature.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

**P141c** — for `enchantments` the engine would bring:
**Guard Duty** {W} — Enchantment — Aura
> Enchant creature
> Enchanted creature has defender.

**P141d** — for `enchantments` the engine would bring:
**Commanding Presence** {3}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 and has first strike and "Whenever this creature deals combat damage to a player, create a 1/1 white Human Soldier creature token."

---

### C142
**Mindwrack Harpy** {3}{B} — Enchantment Creature — Harpy 3/2
> Flying
> At the beginning of combat on your turn, each player mills three cards.

The engine says it looks for: `graveyard`, `graveyard-ability`

**P142a** — for `graveyard` the engine would bring:
**Nightmare Void** {3}{B} — Sorcery
> Target player reveals their hand. You choose a card from it. That player discards that card.
> Dredge 2 (If you would draw a card, you may mill two cards instead. If you do, return this card from your graveyard to your hand.)

**P142b** — for `graveyard` the engine would bring:
**Masticore** {4} — Artifact Creature — Masticore 4/4
> At the beginning of your upkeep, sacrifice this creature unless you discard a card.
> {2}: This creature deals 1 damage to target creature.
> {2}: Regenerate this creature.

**P142c** — for `graveyard-ability` the engine would bring:
**Revenge of the Rats** {2}{B}{B} — Sorcery
> Create a tapped 1/1 black Rat creature token for each creature card in your graveyard.
> Flashback {2}{B}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P142d** — for `graveyard-ability` the engine would bring:
**Buried Treasure** {2} — Artifact — Treasure
> {T}, Sacrifice this artifact: Add one mana of any color.
> {5}, Exile this card from your graveyard: Discover 5. Activate only as a sorcery. (Exile cards from the top of your library until you exile a nonland card with mana value 5 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

---

### C143
**Phoenix Fleet Airship** {2}{B}{B} — Artifact — Vehicle 4/4
> Flying
> At the beginning of your end step, if you sacrificed a permanent this turn, create a token that's a copy of this Vehicle.
> As long as you control eight or more permanents named Phoenix Fleet Airship, this Vehicle is an artifact creature.
> Crew 1

The engine says it looks for: `sacrifice-fodder`, `card:Phoenix_Fleet_Airship`, `sac-outlet`, `food`

(no card in the pool supplies `card:Phoenix_Fleet_Airship`)

**P143c** — for `sacrifice-fodder` the engine would bring:
**Qarsi Sadist** {1}{B} — Creature — Human Cleric 1/3
> Exploit (When this creature enters, you may sacrifice a creature.)
> When this creature exploits a creature, target opponent loses 2 life and you gain 2 life.

**P143d** — for `sacrifice-fodder` the engine would bring:
**Moria Scavenger** {1}{B}{R} — Creature — Orc Rogue 1/4
> Deathtouch, haste
> {T}, Discard a card: Draw a card. If the discarded card was a creature card, amass Orcs 1. (Put a +1/+1 counter on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

**P143e** — for `food` the engine would bring:
**Bake into a Pie** {2}{B}{B} — Instant
> Destroy target creature. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P143f** — for `food` the engine would bring:
**Shelob's Ambush** {B} — Instant
> Target creature gets +1/+2 and gains deathtouch until end of turn. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C144
**Marauding Raptor** {1}{R} — Creature — Dinosaur 2/3
> Creature spells you cast cost {1} less to cast.
> Whenever another creature you control enters, this creature deals 2 damage to it. If a Dinosaur is dealt damage this way, this creature gets +2/+0 until end of turn.

The engine says it looks for: `tribe-dinosaur`, `high-toughness`

**P144a** — for `tribe-dinosaur` the engine would bring:
**Dinotomaton** {3}{R} — Artifact Creature — Dinosaur Gnome 4/3
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, target creature you control gains menace until end of turn.

**P144b** — for `tribe-dinosaur` the engine would bring:
**Trumpeting Carnosaur** {4}{R}{R} — Creature — Dinosaur 7/6
> Trample
> When this creature enters, discover 5.
> {2}{R}, Discard this card: It deals 3 damage to target creature or planeswalker.

**P144c** — for `high-toughness` the engine would bring:
**Invading Manticore** {5}{R} — Creature — Zombie Manticore 4/5
> When this creature enters, amass Zombies 2. (Put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

**P144d** — for `high-toughness` the engine would bring:
**Magmatic Hellkite** {2}{R}{R} — Creature — Dragon 4/5
> Flying
> When this creature enters, destroy target nonbasic land an opponent controls. Its controller searches their library for a basic land card, puts it onto the battlefield tapped with a stun counter on it, then shuffles. (If a permanent with a stun counter would become untapped, remove one from it instead.)

---

### C145
**Hemmer, Fixing What Is Broken** {W}{U} — Legendary Creature — Aenar Artificer 2/3
> During your turn, Spacecraft you control have hexproof. (They can't be the targets of spells or abilities your opponents control.)
> Whenever Hemmer becomes tapped, draw a card, then discard a card.

The engine says it looks for: `tribe-spacecraft`, `graveyard-ability`

**P145a** — for `graveyard-ability` the engine would bring:
**Reduce // Rubble** {2}{U} // {2}{R} — Instant // Sorcery
> Counter target spell unless its controller pays {3}. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Up to three target lands don't untap during their controller's next untap step.

**P145b** — for `graveyard-ability` the engine would bring:
**Defy Gravity** {U} — Instant
> Target creature gains flying until end of turn.
> Flashback {U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P145c** — for `tribe-spacecraft` the engine would bring:
**Rescue Skiff** {5}{W} — Artifact — Spacecraft 5/6
> When this Spacecraft enters, return target creature or enchantment card from your graveyard to the battlefield.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 10+.)
> 10+ | Flying

**P145d** — for `tribe-spacecraft` the engine would bring:
**U.S.S. Enterprise-D, Galaxy-Class** {3} — Legendary Artifact — Spacecraft 4/5
> Whenever one or more charge counters are put on U.S.S. Enterprise-D for the first time each turn, exile the top card of your library. You may play that card this turn.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 7+.)
> 7+ | Flying, vigilance

---

### C146
**Kozilek's Return** {2}{R} — Instant
> Devoid (This card has no color.)
> Kozilek's Return deals 2 damage to each creature.
> Whenever you cast an Eldrazi creature spell with mana value 7 or greater, you may exile this card from your graveyard. If you do, this card deals 5 damage to each creature.

The engine says it looks for: `has:creature+mv>=7`, `discard`, `mill`, `has:eldrazi`

**P146a** — for `has:creature+mv>=7` the engine would bring:
**Roving Keep** {7} — Artifact Creature — Wall 5/7
> Defender
> {7}: This creature gets +2/+0 and gains trample until end of turn. It can attack this turn as though it didn't have defender.

**P146b** — for `has:creature+mv>=7` the engine would bring:
**Lord Xander, the Collector** {4}{U}{B}{R} — Legendary Creature — Vampire Demon Noble 6/6
> When Lord Xander enters, target opponent discards half the cards in their hand, rounded down.
> Whenever Lord Xander attacks, defending player mills half their library, rounded down.
> When Lord Xander dies, target opponent sacrifices half the nonland permanents they control of their choice, rounded down.

**P146c** — for `discard` the engine would bring:
**Tweeze** {2}{R} — Instant
> Tweeze deals 3 damage to any target. You may discard a card. If you do, draw a card.

**P146d** — for `discard` the engine would bring:
**Lightning Axe** {R} — Instant
> As an additional cost to cast this spell, discard a card or pay {5}.
> Lightning Axe deals 5 damage to target creature.

**P146e** — for `has:eldrazi` the engine would bring:
**Skittering Precursor** {2}{R} — Creature — Eldrazi Drone 3/3
> Devoid (This card has no color.)
> Menace
> Whenever you sacrifice a nontoken permanent, create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

**P146f** — for `has:eldrazi` the engine would bring:
**Barrage Tyrant** {4}{R} — Creature — Eldrazi 5/3
> Devoid (This card has no color.)
> {2}{R}, Sacrifice another colorless creature: This creature deals damage equal to the sacrificed creature's power to any target.

---

### C147
**Sin, Spira's Punishment** {4}{B}{G}{U} — Legendary Creature — Leviathan Avatar 7/7
> Flying
> Whenever Sin enters or attacks, exile a permanent card from your graveyard at random, then create a tapped token that's a copy of that card. If the exiled card is a land card, repeat this process.

The engine says it looks for: `graveyard`, `mill`, `discard`, `fixing`

**P147a** — for `graveyard` the engine would bring:
**Elaborate Firecannon** {2} — Artifact
> This artifact doesn't untap during your untap step.
> {4}, {T}: This artifact deals 2 damage to any target.
> At the beginning of your upkeep, you may discard a card. If you do, untap this artifact.

**P147b** — for `graveyard` the engine would bring:
**Dragonborn Looter** {1}{U} — Creature — Dragon Rogue 1/2
> {1}, {T}: Draw a card, then discard a card.

**P147c** — for `mill` the engine would bring:
**Gurmag Drowner** {3}{U} — Creature — Snake Wizard 2/4
> Exploit (When this creature enters, you may sacrifice a creature.)
> When this creature exploits a creature, look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard.

**P147d** — for `mill` the engine would bring:
**Liliana the Repentant** {1}{B} — Legendary Creature — Human Warlock 2/2
> Whenever another creature or planeswalker you control enters, mill two cards.
> Exhaust — {5}{B}: Return target creature or planeswalker card from your graveyard to the battlefield. Put a +1/+1 counter on Liliana. Activate only as a sorcery. (Activate each exhaust ability only once.)

**P147e** — for `fixing` the engine would bring:
**Mox Poison** {0} — Artifact
> {T}: Add one mana of any color. You get two poison counters.

**P147f** — for `fixing` the engine would bring:
**Obelisk of Naya** {3} — Artifact
> {T}: Add {R}, {G}, or {W}.

---

### C148
**Skrelv's Hive** {1}{W} — Enchantment
> At the beginning of your upkeep, you lose 1 life and create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block."
> Corrupted — As long as an opponent has three or more poison counters, creatures you control with toxic have lifelink.

The engine says it looks for: `poison`

**P148a** — for `poison` the engine would bring:
**Lost Leonin** {1}{W} — Creature — Phyrexian Cat Soldier 2/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P148b** — for `poison` the engine would bring:
**Ichorclaw Myr** {2} — Artifact Creature — Phyrexian Myr 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Whenever this creature becomes blocked, it gets +2/+2 until end of turn.

---

### C149
**Ovika, Enigma Goliath** {5}{U}{R} — Legendary Creature — Phyrexian Nightmare 6/6
> Flying
> Ward—{3}, Pay 3 life.
> Whenever you cast a noncreature spell, create X 1/1 red Phyrexian Goblin creature tokens, where X is the mana value of that spell. They gain haste until end of turn.

The engine says it looks for: `noncreature`

**P149a** — for `noncreature` the engine would bring:
**Take Possession** {5}{U}{U} — Enchantment — Aura
> Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
> Enchant permanent
> You control enchanted permanent.

**P149b** — for `noncreature` the engine would bring:
**Fiery Conclusion** {1}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Fiery Conclusion deals 5 damage to target creature.

---

### C150
**HYDRA Infiltration** {3}{B} — Enchantment
> When this enchantment enters, target opponent discards two cards.
> Whenever a creature you control attacks alone, target opponent loses 1 life and you gain 1 life.

The engine says it looks for: `attacks-alone`

**P150a** — for `attacks-alone` the engine would bring:
**Derelict Attic // Widow's Walk** {2}{B} // {3}{B} — Enchantment — Room // Enchantment — Room
> When you unlock this door, you draw two cards and you lose 2 life.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Whenever a creature you control attacks alone, it gets +1/+0 and gains deathtouch until end of turn.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

**P150b** — for `attacks-alone` the engine would bring:
**Duskmantle Prowler** {3}{B} — Creature — Vampire Rogue 2/2
> Haste (This creature can attack and {T} as soon as it comes under your control.)
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)

---

### C151
**Garruk's Harbinger** {1}{G}{G} — Creature — Beast 4/3
> Hexproof from black
> Whenever this creature deals combat damage to a player or planeswalker, look at that many cards from the top of your library. You may reveal a creature card or Garruk planeswalker card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `evasion-granting`, `has:planeswalker+garruk`

**P151a** — for `has:planeswalker+garruk` the engine would bring:
**Garruk, Curse Breaker** {3}{G}{G} — Legendary Planeswalker — Garruk
> Whenever a creature you control with power 4 or greater enters, draw a card.
> +2: Untap up to two target lands.
> −3: Create a 4/4 green Beast creature token with trample.
> −4: Until your next turn, whenever one or more creatures attack one of your opponents, those creatures get +2/+2 and gain trample until end of turn.

**P151b** — for `has:planeswalker+garruk` the engine would bring:
**Garruk, Unleashed** {2}{G}{G} — Legendary Planeswalker — Garruk
> +1: Up to one target creature gets +3/+3 and gains trample until end of turn.
> −2: Create a 3/3 green Beast creature token. Then if an opponent controls more creatures than you, put a loyalty counter on Garruk.
> −7: You get an emblem with "At the beginning of your end step, you may search your library for a creature card, put it onto the battlefield, then shuffle."

**P151c** — for `evasion-granting` the engine would bring:
**Towering Viewpoint** {2} — Artifact Creature — Wall 0/4
> Defender, reach
> Leap of Faith — {3}: Target creature gains flying until end of turn.

**P151d** — for `evasion-granting` the engine would bring:
**Blazing Torch** {1} — Artifact — Equipment
> Equipped creature can't be blocked by Vampires or Zombies.
> Equipped creature has "{T}, Sacrifice Blazing Torch: Blazing Torch deals 2 damage to any target."
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C152
**Apex Altisaur** {7}{G}{G} — Creature — Dinosaur 10/10
> When this creature enters, it fights up to one target creature you don't control.
> Enrage — Whenever this creature is dealt damage, it fights up to one target creature you don't control.

The engine says it looks for: `self-damage`

**P152a** — for `self-damage` the engine would bring:
**Raging Swordtooth** {3}{R}{G} — Creature — Dinosaur 5/5
> Trample
> When this creature enters, it deals 1 damage to each other creature.

**P152b** — for `self-damage` the engine would bring:
**Take Down** {G} — Sorcery
> Choose one —
> • Take Down deals 4 damage to target creature with flying.
> • Take Down deals 1 damage to each creature with flying.

---

### C153
**The Soul Stone** {1}{B} — Legendary Artifact — Infinity Stone
> Indestructible
> {T}: Add {B}.
> {6}{B}, {T}, Exile a creature you control: Harness The Soul Stone. (Once harnessed, its ∞ ability is active.)
> ∞ — At the beginning of your upkeep, return target creature card from your graveyard to the battlefield.

The engine says it looks for: `graveyard`, `discard`, `mill`, `has:creature+mv>=5`

**P153a** — for `graveyard` the engine would bring:
**Merciless Javelineer** {2}{B}{R} — Creature — Minotaur Warrior 4/2
> {2}, Discard a card: Put a -1/-1 counter on target creature. That creature can't block this turn.

**P153b** — for `graveyard` the engine would bring:
**Grixis Battlemage** {2}{B} — Creature — Human Wizard 2/2
> {U}, {T}: Draw a card, then discard a card.
> {R}, {T}: Target creature can't block this turn.

**P153c** — for `has:creature+mv>=5` the engine would bring:
**Kraul Swarm** {4}{B} — Creature — Insect Warrior 4/1
> Flying
> {2}{B}, Discard a creature card: Return this card from your graveyard to your hand.

**P153d** — for `has:creature+mv>=5` the engine would bring:
**Sea Gate Colossus** {7} — Artifact Creature — Golem Warrior 7/5
> This spell costs {1} less to cast for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

**P153e** — for `mill` the engine would bring:
**Grist, the Hunger Tide** {1}{B}{G} — Legendary Planeswalker — Grist
> As long as Grist isn't on the battlefield, it's a 1/1 Insect creature in addition to its other types.
> +1: Create a 1/1 black and green Insect creature token, then mill a card. If an Insect card was milled this way, put a loyalty counter on Grist and repeat this process.
> −2: You may sacrifice a creature. When you do, destroy target creature or planeswalker.
> −5: Each opponent loses life equal to the number of creature cards in your graveyard.

**P153f** — for `mill` the engine would bring:
**Paramecia Coloniex** {1}{B} — Creature — Zombie Worm 2/2
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> When this creature dies, you may exile it. When you do, put target creature card from your graveyard on top of your library.

---

### C154
**Jolrael, Voice of Zhalfir** {2}{G}{U} — Legendary Creature — Human Druid 3/3
> At the beginning of combat on your turn, up to one target land you control becomes an X/X green and blue Bird creature with flying and haste until end of turn, where X is the number of cards in your hand. It's still a land.
> Whenever a land creature you control deals combat damage to a player, draw a card.

The engine says it looks for: `land-creatures`

**P154a** — for `land-creatures` the engine would bring:
**Avalanche Caller** {1}{U} — Snow Creature — Human Wizard 1/3
> {2}: Target snow land you control becomes a 4/4 Elemental creature with hexproof and haste until end of turn. It's still a land. (A creature with hexproof can't be the target of spells or abilities your opponents control.)

**P154b** — for `land-creatures` the engine would bring:
**Disturbed Slumber** {1}{G} — Instant
> Until end of turn, target land you control becomes a 4/4 Dinosaur creature with reach and haste. It's still a land. It must be blocked this turn if able.

---

### C155
**Reclusive Taxidermist** {1}{G} — Creature — Human Druid 1/2
> This creature gets +3/+2 as long as there are four or more creature cards in your graveyard.
> {T}: Add one mana of any color.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P155a** — for `graveyard` the engine would bring:
**Llanowar Mentor** {G} — Creature — Elf Spellshaper 1/1
> {G}, {T}, Discard a card: Create a 1/1 green Elf Druid creature token named Llanowar Elves. It has "{T}: Add {G}."

**P155b** — for `graveyard` the engine would bring:
**Rapid Rescue** {G} — Instant
> Mill two cards. You may put a permanent card from among the milled cards into your hand. You gain 2 life. (To mill two cards, put the top two cards of your library into your graveyard.)

**P155c** — for `mill` the engine would bring:
**Benefaction of Rhonas** {2}{G} — Sorcery
> Reveal the top five cards of your library. You may put a creature card and/or an enchantment card from among them into your hand. Put the rest into your graveyard.

**P155d** — for `mill` the engine would bring:
**Terra, Magical Adept // Esper Terra** {1}{R}{G} — Legendary Creature — Human Wizard Warrior // Legendary Enchantment Creature — Saga Wizard 4/2
> When Terra enters, mill five cards. Put up to one enchantment card milled this way into your hand.
> Trance — {4}{R}{G}, {T}: Exile Terra, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery. // (As this Saga enters and after your draw step, add a lore counter.)
> I, II, III — Create a token that's a copy of target nonlegendary enchantment you control. It gains haste. If it's a Saga, put up to three lore counters on it. Sacrifice it at the beginning of your next end step.
> IV — Add {W}{W}, {U}{U}, {B}{B}, {R}{R}, and {G}{G}. Exile Esper Terra, then return it to the battlefield (front face up).
> Flying

**P155e** — for `discard` the engine would bring:
**Key to the City** {2} — Artifact
> {T}, Discard a card: Up to one target creature can't be blocked this turn.
> Whenever this artifact becomes untapped, you may pay {2}. If you do, draw a card.

**P155f** — for `discard` the engine would bring:
**Sultai Charm** {B}{G}{U} — Instant
> Choose one —
> • Destroy target monocolored creature.
> • Destroy target artifact or enchantment.
> • Draw two cards, then discard a card.

---

### C156
**Dark Apostle** {3}{R} — Creature — Astartes Warlock 3/3
> Gift of Chaos — {3}, {T}: The next noncreature spell you cast this turn has cascade. (When you cast that spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)

The engine says it looks for: `noncreature`

**P156a** — for `noncreature` the engine would bring:
**Vibrant Outburst** {U}{R} — Instant
> Vibrant Outburst deals 3 damage to any target. Tap up to one target creature.

**P156b** — for `noncreature` the engine would bring:
**Temur Battle Rage** {1}{R} — Instant
> Target creature gains double strike until end of turn.
> Ferocious — That creature also gains trample until end of turn if you control a creature with power 4 or greater.

---

### C157
**Sosuke's Summons** {2}{G} — Sorcery
> Create two 1/1 green Snake creature tokens.
> Whenever a nontoken Snake you control enters, you may return this card from your graveyard to your hand.

The engine says it looks for: `tribe-snake`, `discard`, `mill`

**P157a** — for `tribe-snake` the engine would bring:
**Chomping Changeling** {2}{G} — Creature — Shapeshifter 1/2
> Changeling (This card is every creature type.)
> When this creature enters, destroy up to one target artifact or enchantment.

**P157b** — for `tribe-snake` the engine would bring:
**Orochi Sustainer** {1}{G} — Creature — Snake Shaman 1/2
> {T}: Add {G}.

**P157c** — for `discard` the engine would bring:
**Mindless Automaton** {4} — Artifact Creature — Construct 0/0
> This creature enters with two +1/+1 counters on it.
> {1}, Discard a card: Put a +1/+1 counter on this creature.
> Remove two +1/+1 counters from this creature: Draw a card.

**P157d** — for `discard` the engine would bring:
**Overgrown Arch** {1}{G} — Creature — Plant Wall 0/4
> Defender
> {T}: You gain 1 life.
> {2}, Sacrifice this creature: Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P157e** — for `mill` the engine would bring:
**Gurmag Nightwatch** {2/B}{2/G}{2/U} — Creature — Human Ranger 3/3
> When this creature enters, look at the top three cards of your library. You may put one of those cards back on top of your library. Put the rest into your graveyard.

**P157f** — for `mill` the engine would bring:
**Cantankerous Keepers** {5}{G} — Creature — Elf Soldier 4/3
> Affinity for Elves (This spell costs {1} less to cast for each Elf you control.)
> When this creature enters, mill four cards, then put all Elf cards from among them into your hand.

---

### C158
**Surrakar Spellblade** {1}{U}{U} — Creature — Surrakar 2/1
> Whenever you cast an instant or sorcery spell, you may put a charge counter on this creature.
> Whenever this creature deals combat damage to a player, you may draw X cards, where X is the number of charge counters on it.

The engine says it looks for: `spells`, `evasion-granting`, `evasion`, `proliferate`

**P158a** — for `proliferate` the engine would bring:
**Lulu, Stern Guardian** {2}{U} — Legendary Creature — Human Wizard 2/3
> Whenever an opponent attacks you, choose target creature attacking you. Put a stun counter on that creature.
> {3}{U}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P158b** — for `proliferate` the engine would bring:
**Recon Craft Theta** {4} — Artifact — Vehicle 4/4
> Flying
> When this Vehicle enters, create a 0/0 blue Alien creature token. Put a +1/+1 counter on it.
> Whenever this Vehicle attacks, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Crew 2

**P158c** — for `evasion` the engine would bring:
**Sabotage Strategist** {2}{U}{U} — Creature — Vedalken Ranger 2/2
> Flying, vigilance
> Whenever one or more creatures attack you, those creatures get -1/-0 until end of turn.
> Exhaust — {5}{U}{U}: Put three +1/+1 counters on this creature. (Activate each exhaust ability only once.)

**P158d** — for `evasion` the engine would bring:
**Oaken Siren** {1}{U} — Artifact Creature — Siren Pirate 1/2
> Flying, vigilance
> {T}: Add {U}. Spend this mana only to cast an artifact spell or activate an ability of an artifact source.

**P158e** — for `evasion-granting` the engine would bring:
**Chitinous Cloak** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has menace. (It can't be blocked except by two or more creatures.)
> Equip {3}

**P158f** — for `evasion-granting` the engine would bring:
**Jhessian Balmgiver** {1}{W}{U} — Creature — Human Cleric 1/1
> {T}: Prevent the next 1 damage that would be dealt to any target this turn.
> {T}: Target creature can't be blocked this turn.

---

### C159
**Saw in Half** {2}{B} — Instant
> Destroy target creature. If that creature dies this way, its controller creates two tokens that are copies of that creature, except their power is half that creature's power and their toughness is half that creature's toughness. Round up each time.

The engine says it looks for: `etb`, `has:creature+etb`

**P159a** — for `etb` the engine would bring:
**Plague Belcher** {2}{B} — Creature — Zombie Beast 5/4
> Menace
> When this creature enters, put two -1/-1 counters on target creature you control.
> Whenever another Zombie you control dies, each opponent loses 1 life.

**P159b** — for `etb` the engine would bring:
**Gulping Scraptrap** {4}{B} — Creature — Phyrexian Horror 4/4
> When this creature enters or dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P159c** — for `has:creature+etb` the engine would bring:
**Katara, Seeking Revenge** {3}{U/B} — Legendary Creature — Human Warrior Ally 3/3
> As an additional cost to cast this spell, you may waterbend {2}. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)
> When Katara enters, draw a card, then discard a card unless her additional cost was paid.
> Katara gets +1/+1 for each Lesson card in your graveyard.

**P159d** — for `has:creature+etb` the engine would bring:
**Chain Devil** {3}{B} — Creature — Devil 4/2
> Animate Chains — When this creature enters, each player sacrifices a nontoken creature of their choice.

---

### C160
**Slick Imitator** {1}{U} — Creature — Ooze 1/3
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — {1}, Sacrifice this creature: Copy target spell you control. You may choose new targets for the copy. (A copy of a permanent spell becomes a token.)

The engine says it looks for: `drain`

**P160a** — for `drain` the engine would bring:
**Perilous Myr** {2} — Artifact Creature — Phyrexian Myr 1/1
> When this creature dies, it deals 2 damage to any target.

**P160b** — for `drain` the engine would bring:
**Eye of Jace** {1} — Artifact
> At the beginning of your upkeep, surveil 1. Then if there are seven or more cards in your graveyard, sacrifice this artifact, it deals 2 damage to each opponent, and you gain 2 life. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)

---

### C161
**Ad Nauseam** {3}{B}{B} — Instant
> Reveal the top card of your library and put that card into your hand. You lose life equal to its mana value. You may repeat this process any number of times.

The engine says it looks for: `lifegain`

**P161a** — for `lifegain` the engine would bring:
**Gerrard's Verdict** {W}{B} — Sorcery
> Target player discards two cards. You gain 3 life for each land card discarded this way.

**P161b** — for `lifegain` the engine would bring:
**Weed Strangle** {3}{B}{B} — Sorcery
> Destroy target creature. Clash with an opponent. If you win, you gain life equal to that creature's toughness. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

---

### C162
**Impending Flux** {2}{R} — Sorcery
> Paradox — Impending Flux deals X damage to each opponent and each creature they control, where X is 1 plus the number of spells you've cast from anywhere other than your hand this turn.
> Foretell {1}{R}{R} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

The engine says it looks for: `cast-from-exile`, `graveyard-ability`

**P162a** — for `cast-from-exile` the engine would bring:
**Ire Shaman** {1}{R} — Creature — Orc Shaman 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> Megamorph {R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
> When this creature is turned face up, exile the top card of your library. Until end of turn, you may play that card.

**P162b** — for `cast-from-exile` the engine would bring:
**Inspired Tinkering** {4}{R} — Sorcery
> Exile the top three cards of your library. Until the end of your next turn, you may play those cards.
> Create three Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

**P162c** — for `graveyard-ability` the engine would bring:
**Boarding Action** {1}{R} — Sorcery
> Create a 2/1 red Klingon Warrior creature token with haste.
> Beam me up {2}{R} (You may cast this card from your graveyard for {2}{R} if you also return a creature you control to its owner's hand. Then exile this spell.)

**P162d** — for `graveyard-ability` the engine would bring:
**Scarlet Spider, Kaine** {B}{R} — Legendary Creature — Spider Human Hero 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When Scarlet Spider enters, you may discard a card. If you do, put a +1/+1 counter on him.
> Mayhem {B/R} (You may cast this card from your graveyard for {B/R} if you discarded it this turn. Timing rules still apply.)

---

### C163
**Auratouched Mage** {5}{W} — Creature — Human Wizard 3/3
> When this creature enters, search your library for an Aura card that could enchant it. If this creature is still on the battlefield, put that Aura card onto the battlefield attached to it. Otherwise, reveal the Aura card and put it into your hand. Then shuffle.

The engine says it looks for: `auras`

**P163a** — for `auras` the engine would bring:
**Candlelight Vigil** {3}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +3/+2 and has vigilance.

**P163b** — for `auras` the engine would bring:
**Glasswing Grace // Age-Graced Chapel** {3}{W/B}{W/B} — Enchantment — Aura // Land
> Enchant creature
> Enchanted creature gets +2/+2 and has flying and lifelink. // This land enters tapped.
> {T}: Add {W} or {B}.

---

### C164
**Lightwheel Enhancements** {W} — Enchantment — Aura
> Enchant creature or Vehicle
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Enchanted permanent gets +1/+1 and has vigilance.
> Max speed — You may cast this card from your graveyard.

The engine says it looks for: `discard`, `mill`, `vehicles`, `drain`

**P164a** — for `drain` the engine would bring:
**Springjaw Trap** {1} — Artifact
> Flash
> {4}, {T}, Sacrifice this artifact: It deals 3 damage to any target.

**P164b** — for `drain` the engine would bring:
**Eye of Jace** {1} — Artifact
> At the beginning of your upkeep, surveil 1. Then if there are seven or more cards in your graveyard, sacrifice this artifact, it deals 2 damage to each opponent, and you gain 2 life. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)

**P164c** — for `discard` the engine would bring:
**Illuminator Virtuoso** {1}{W} — Creature — Human Rogue 1/1
> Double strike
> Whenever this creature becomes the target of a spell you control, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P164d** — for `discard` the engine would bring:
**Splitskin Doll** {1}{W} — Artifact Creature — Toy 2/1
> When this creature enters, draw a card. Then discard a card unless you control another creature with power 2 or less.

**P164e** — for `vehicles` the engine would bring:
**Renegade Freighter** {3} — Artifact — Vehicle 4/3
> Whenever this Vehicle attacks, it gets +1/+1 and gains trample until end of turn.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P164f** — for `vehicles` the engine would bring:
**Dependable Quinjet** {3} — Artifact — Vehicle 3/3
> Flying
> {T}: Add one mana of any color.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C165
**Azula, Ruthless Firebender** {2}{B} — Legendary Creature — Human Noble 3/3
> Firebending 1 (Whenever this creature attacks, add {R}. This mana lasts until end of combat.)
> Whenever Azula attacks, you may discard a card. Then you get an experience counter for each player who discarded a card this turn.
> {2}{B}: Until end of turn, Azula gets +1/+1 for each experience counter you have and gains menace.

The engine says it looks for: `opp-discard`, `graveyard-ability`, `has:instant|flash|repeatable-ability`

**P165a** — for `opp-discard` the engine would bring:
**Thieving Sprite** {2}{B} — Creature — Faerie Rogue 1/1
> Flying
> When this creature enters, target player reveals X cards from their hand, where X is the number of Faeries you control. You choose one of those cards. That player discards that card.

**P165b** — for `opp-discard` the engine would bring:
**Cabal Interrogator** {1}{B} — Creature — Zombie Wizard 1/1
> {X}{B}, {T}: Target player reveals X cards from their hand and you choose one of them. That player discards that card. Activate only as a sorcery.

**P165c** — for `graveyard-ability` the engine would bring:
**Rite of Oblivion** {W}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a nonland permanent.
> Exile target nonland permanent.
> Flashback {2}{W}{B} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

**P165d** — for `graveyard-ability` the engine would bring:
**Archfiend of Sorrows** {5}{B}{B} — Creature — Demon 4/5
> Flying
> When this creature enters, creatures your opponents control get -2/-2 until end of turn.
> Unearth {3}{B}{B} ({3}{B}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P165e** — for `has:instant|flash|repeatable-ability` the engine would bring:
**Junkyard Genius** {1}{B}{R} — Creature — Human Artificer 2/2
> When this creature enters, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
> {1}{B}{R}, Sacrifice another creature or artifact: Until end of turn, other creatures you control get +1/+0 and gain menace and haste.

**P165f** — for `has:instant|flash|repeatable-ability` the engine would bring:
**Specter of the Fens** {3}{B} — Creature — Specter 2/3
> Flying
> {5}{B}: Target opponent loses 2 life and you gain 2 life.

---

### C166
**Sunrise Cavalier** {1}{R}{W} — Creature — Human Knight 3/3
> Trample, haste
> If it's neither day nor night, it becomes day as this creature enters.
> Whenever day becomes night or night becomes day, put a +1/+1 counter on target creature you control.

The engine says it looks for: `day-night`, `has:creature+daybound`

**P166a** — for `day-night` the engine would bring:
**Ballista Watcher // Ballista Wielder** {2}{R}{R} — Creature — Human Soldier Werewolf // Creature — Werewolf 4/3
> {2}{R}, {T}: This creature deals 1 damage to any target.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // {2}{R}: This creature deals 1 damage to any target. A creature dealt damage this way can't block this turn.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P166b** — for `day-night` the engine would bring:
**Obsessive Astronomer** {1}{R} — Creature — Human Wizard 2/2
> If it's neither day nor night, it becomes day as this creature enters.
> Whenever day becomes night or night becomes day, discard up to two cards, then draw that many cards.

**P166c** — for `has:creature+daybound` the engine would bring:
**Fearful Villager // Fearsome Werewolf** {2}{R} — Creature — Human Werewolf // Creature — Werewolf 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Menace (This creature can't be blocked except by two or more creatures.)
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P166d** — for `has:creature+daybound` the engine would bring:
**Spellrune Painter // Spellrune Howler** {2}{R} — Creature — Human Shaman Werewolf // Creature — Werewolf 2/3
> Whenever you cast an instant or sorcery spell, this creature gets +1/+1 until end of turn.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever you cast an instant or sorcery spell, this creature gets +2/+2 until end of turn.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

---

### C167
**Might of the Nephilim** {1}{G} — Instant
> Target creature gets +2/+2 until end of turn for each of its colors.

The engine says it looks for: `gold`, `has:creature+gold`

**P167a** — for `has:creature+gold` the engine would bring:
**Kumena, Tyrant of Orazca** {1}{G}{U} — Legendary Creature — Merfolk Shaman 2/4
> Tap another untapped Merfolk you control: Kumena can't be blocked this turn.
> Tap three untapped Merfolk you control: Draw a card.
> Tap five untapped Merfolk you control: Put a +1/+1 counter on each Merfolk you control.

**P167b** — for `has:creature+gold` the engine would bring:
**Gilder Bairn** {1}{G/U}{G/U} — Creature — Ouphe 1/3
> {2}{G/U}, {Q}: Double the number of each kind of counter on target permanent. ({Q} is the untap symbol.)

**P167c** — for `gold` the engine would bring:
**Loxodon Smiter** {1}{G}{W} — Creature — Elephant Soldier 4/4
> This spell can't be countered.
> If a spell or ability an opponent controls causes you to discard this card, put it onto the battlefield instead of putting it into your graveyard.

**P167d** — for `gold` the engine would bring:
**The Muckslinger Gang** {1}{B}{R}{G} — Legendary Creature — Goblin Lizard Beast 3/3
> Each other creature you control gets +3/+3 as long as it's not attacking or blocking.
> Creature spells you control and creature cards you own in any zone other than the battlefield or the stack get +3/+3.

---

### C168
**Iron Monger, Sadistic Tycoon** {2}{B} — Legendary Artifact Creature — Human Villain 2/2
> Flying
> Whenever a creature you control connives, put a +1/+1 counter on each Villain you control.

The engine says it looks for: `connive`, `tribe-villain`

**P168a** — for `connive` the engine would bring:
**Tiger Shark, Abyssal Hunter** {2}{U/B}{U/B} — Legendary Creature — Shark Human Villain 2/3
> Whenever Tiger Shark enters or attacks, he connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> {4}{U/B}: Tiger Shark can't be blocked this turn.

**P168b** — for `connive` the engine would bring:
**Obscura Interceptor** {1}{W}{U}{B} — Creature — Octopus Wizard 3/1
> Flash
> Lifelink
> When this creature enters, it connives. When it connives this way, return up to one target spell to its owner's hand. (To have a creature connive, draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P168c** — for `tribe-villain` the engine would bring:
**Hammerhead, Maggia Boss** {1}{B} — Legendary Creature — Human Rogue Villain 2/1
> Sacrifice another creature or artifact: Put a +1/+1 counter on Hammerhead.

**P168d** — for `tribe-villain` the engine would bring:
**Mob Lookout** {1}{U/B} — Creature — Human Rogue Villain 0/3
> When this creature enters, target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

---

### C169
**Mystical Teachings** {3}{U} — Instant
> Search your library for an instant card or a card with flash, reveal it, put it into your hand, then shuffle.
> Flashback {5}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `flash`, `discard`, `mill`, `has:permanent+flash`

**P169a** — for `flash` the engine would bring:
**Forceful Denial** {3}{U}{U} — Instant
> Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
> Counter target spell.

**P169b** — for `flash` the engine would bring:
**Admiral's Order** {1}{U}{U} — Instant
> Raid — If you attacked this turn, you may pay {U} rather than pay this spell's mana cost.
> Counter target spell.

**P169c** — for `discard` the engine would bring:
**Ill-Timed Explosion** {2}{U}{R} — Sorcery
> Draw two cards. Then you may discard two cards. When you do, Ill-Timed Explosion deals X damage to each creature, where X is the greatest mana value among cards discarded this way.

**P169d** — for `discard` the engine would bring:
**Restless Bloodseeker // Bloodsoaked Reveler** {1}{B} — Creature — Vampire // Creature — Vampire 1/3
> At the beginning of your end step, if you gained life this turn, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Sacrifice two Blood tokens: Transform this creature. Activate only as a sorcery. // At the beginning of your end step, if you gained life this turn, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {4}{B}: Each opponent loses 2 life and you gain 2 life.

**P169e** — for `has:permanent+flash` the engine would bring:
**Drudge Reavers** {3}{B} — Creature — Skeleton 2/1
> Flash (You may cast this spell any time you could cast an instant.)
> {B}: Regenerate this creature.

**P169f** — for `has:permanent+flash` the engine would bring:
**Quick-Draw Dagger** {3} — Artifact — Equipment
> Flash
> When this Equipment enters, attach it to target creature you control. That creature gains first strike until end of turn.
> Equipped creature gets +1/+1.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C170
**Plague Spitter** {2}{B} — Creature — Phyrexian Horror 2/2
> At the beginning of your upkeep, this creature deals 1 damage to each creature and each player.
> When this creature dies, it deals 1 damage to each creature and each player.

The engine says it looks for: `sac-outlet`

**P170a** — for `sac-outlet` the engine would bring:
**Old Flitterfang** {4}{B} — Legendary Creature — Rat Faerie 3/4
> Flying
> At the beginning of each end step, if a creature died this turn, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}{B}, Sacrifice another creature or artifact: Old Flitterfang gets +2/+2 until end of turn.

**P170b** — for `sac-outlet` the engine would bring:
**Eater of Hope** {5}{B}{B} — Creature — Demon 6/4
> Flying
> {B}, Sacrifice another creature: Regenerate this creature.
> {2}{B}, Sacrifice two other creatures: Destroy target creature.
