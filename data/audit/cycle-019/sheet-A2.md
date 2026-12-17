# Pairing audit cycle-019, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-019/A2.txt.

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

### C071
**Promising Duskmage** {2}{B} — Creature — Human Warlock 2/3
> When this creature dies, if it had a +1/+1 counter on it, draw a card.

The engine says it looks for: `sac-outlet`, `counter-giver`

**P071a** — for `sac-outlet` the engine would bring:
**Phyrexian Plaguelord** {3}{B}{B} — Creature — Phyrexian Carrier 4/4
> {T}, Sacrifice this creature: Target creature gets -4/-4 until end of turn.
> Sacrifice a creature: Target creature gets -1/-1 until end of turn.

**P071b** — for `sac-outlet` the engine would bring:
**Powerstone Fracture** {1}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Destroy target creature or planeswalker.

**P071c** — for `counter-giver` the engine would bring:
**Armament Dragon** {3}{W}{B}{G} — Creature — Dragon 3/4
> Flying
> When this creature enters, distribute three +1/+1 counters among one, two, or three target creatures you control.

**P071d** — for `counter-giver` the engine would bring:
**Expanded Anatomy** {3} — Sorcery — Lesson
> Put two +1/+1 counters on target creature. It gains vigilance until end of turn.

---

### C072
**Dark Confidant** {1}{B} — Creature — Human Wizard 2/1
> At the beginning of your upkeep, reveal the top card of your library and put that card into your hand. You lose life equal to its mana value.

The engine says it looks for: `top-manipulation`

**P072a** — for `top-manipulation` the engine would bring:
**Golbez, Crystal Collector** {U}{B} — Legendary Creature — Human Wizard 1/4
> Whenever an artifact you control enters, surveil 1.
> At the beginning of your end step, if you control four or more artifacts, return target creature card from your graveyard to your hand. Then if you control eight or more artifacts, each opponent loses life equal to that card's power.

**P072b** — for `top-manipulation` the engine would bring:
**Diresight** {2}{B} — Sorcery
> Surveil 2, then draw two cards. You lose 2 life. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

---

### C073
**Reverse Engineer** {3}{U}{U} — Sorcery
> Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
> Draw three cards.

The engine says it looks for: `artifacts`

**P073a** — for `artifacts` the engine would bring:
**Iron Suitcase** {1} — Artifact
> When this artifact enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
> {3}: This artifact becomes a 3/3 Construct artifact creature with flying until end of turn.

**P073b** — for `artifacts` the engine would bring:
**Mechanical Mobster** {3} — Artifact Creature — Human Robot Villain 2/1
> When this creature enters, exile up to one target card from a graveyard. Target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

---

### C074
**Phylactery Lich** {B}{B}{B} — Creature — Zombie 5/5
> Indestructible
> As this creature enters, put a phylactery counter on an artifact you control.
> When you control no permanents with phylactery counters on them, sacrifice this creature.

The engine says it looks for: `artifacts`

**P074a** — for `artifacts` the engine would bring:
**Culling Dais** {2} — Artifact
> {T}, Sacrifice a creature: Put a charge counter on this artifact.
> {1}, Sacrifice this artifact: Draw a card for each charge counter on this artifact.

**P074b** — for `artifacts` the engine would bring:
**Expedition Map** {1} — Artifact
> {2}, {T}, Sacrifice this artifact: Search your library for a land card, reveal it, put it into your hand, then shuffle.

---

### C075
**Forensic Researcher** {2}{U} — Creature — Merfolk Detective 1/3
> {T}: Untap another target permanent you control.
> {T}, Collect evidence 3: Tap target creature you don't control. (To collect evidence 3, exile cards with total mana value 3 or greater from your graveyard.)

The engine says it looks for: `mill`, `tap-ability`

**P075a** — for `mill` the engine would bring:
**Glimpse the Future** {2}{U} — Sorcery
> Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

**P075b** — for `mill` the engine would bring:
**Armored Skaab** {2}{U} — Creature — Zombie Warrior 1/4
> When this creature enters, mill four cards.

**P075c** — for `tap-ability` the engine would bring:
**Foreboding Statue // Forsaken Thresher** {3} — Artifact Creature — Construct // Artifact Creature — Construct 1/2
> {T}: Add one mana of any color. Put an omen counter on this creature.
> At the beginning of your end step, if there are three or more omen counters on this creature, untap it, then transform it. // At the beginning of your first main phase, add one mana of any color.

**P075d** — for `tap-ability` the engine would bring:
**Myr Galvanizer** {3} — Artifact Creature — Myr 2/2
> Other Myr creatures you control get +1/+1.
> {1}, {T}: Untap each other Myr you control.

---

### C076
**Walking Bulwark** {1} — Artifact Creature — Golem 0/3
> Defender
> {2}: Until end of turn, target creature with defender gains haste, can attack as though it didn't have defender, and assigns combat damage equal to its toughness rather than its power. Activate only as a sorcery.

The engine says it looks for: `defender`, `high-toughness`

**P076a** — for `defender` the engine would bring:
**Soulsworn Jury** {2}{W} — Creature — Spirit 1/4
> Defender (This creature can't attack.)
> {1}{U}, Sacrifice this creature: Counter target creature spell.

**P076b** — for `defender` the engine would bring:
**Wall of Resurgence** {2}{W} — Creature — Wall 0/6
> Defender
> When this creature enters, you may put three +1/+1 counters on target land you control. If you do, that land becomes a 0/0 Elemental creature with haste that's still a land.

**P076c** — for `high-toughness` the engine would bring:
**Liege of the Hollows** {2}{G}{G} — Creature — Spirit 3/4
> When this creature dies, each player may pay any amount of mana. Then each player creates a number of 1/1 green Squirrel creature tokens equal to the amount of mana they paid this way.

**P076d** — for `high-toughness` the engine would bring:
**Pith Driller** {4}{B/P} — Artifact Creature — Phyrexian Horror 2/4
> ({B/P} can be paid with either {B} or 2 life.)
> When this creature enters, put a -1/-1 counter on target creature.

---

### C077
**Triplicate Titan** {9} — Artifact Creature — Golem 9/9
> Flying, vigilance, trample
> When this creature dies, create a 3/3 colorless Golem artifact creature token with flying, a 3/3 colorless Golem artifact creature token with vigilance, and a 3/3 colorless Golem artifact creature token with trample.

The engine says it looks for: `sac-outlet`

**P077a** — for `sac-outlet` the engine would bring:
**Chittering Skitterling** {2}{B} — Creature — Phyrexian Rat 1/4
> Corrupted — Sacrifice an artifact or creature: Draw a card. Activate only if an opponent has three or more poison counters and only once each turn.

**P077b** — for `sac-outlet` the engine would bring:
**Knight-Captain of Eos** {4}{W} — Creature — Human Knight 2/2
> When this creature enters, create two 1/1 white Soldier creature tokens.
> {W}, Sacrifice a Soldier: Prevent all combat damage that would be dealt this turn.

---

### C078
**Walker of the Grove** {6}{G}{G} — Creature — Elemental 7/7
> When this creature leaves the battlefield, create a 4/4 green Elemental creature token.
> Evoke {4}{G} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

The engine says it looks for: `sac-outlet`

**P078a** — for `sac-outlet` the engine would bring:
**Fodder Cannon** {4} — Artifact
> {4}, {T}, Sacrifice a creature: This artifact deals 4 damage to target creature.

**P078b** — for `sac-outlet` the engine would bring:
**Turntimber Sower** {2}{G} — Creature — Elf Druid 3/3
> Whenever one or more land cards are put into your graveyard from anywhere, create a 0/1 green Plant creature token.
> {G}, Sacrifice three creatures: Return target land card from your graveyard to your hand.

---

### C079
**Gravedig** {1}{B} — Sorcery
> Choose one —
> • Target player creates a 2/2 black Zombie creature token.
> • Return target creature card from your graveyard to your hand.
> Entwine {2} (Choose both if you pay the entwine cost.)

The engine says it looks for: `mill`, `graveyard`, `discard`

**P079a** — for `discard` the engine would bring:
**Flamecache Gecko** {1}{R} — Creature — Lizard Warlock 2/2
> When this creature enters, if an opponent lost life this turn, add {B}{R}.
> {1}{R}, Discard a card: Draw a card.

**P079b** — for `discard` the engine would bring:
**Enemy of Enlightenment** {5}{B} — Enchantment Creature — Demon 5/5
> Flying
> This creature gets -1/-1 for each card in your opponents' hands.
> At the beginning of your upkeep, each player discards a card.

**P079c** — for `graveyard` the engine would bring:
**The Grim Captain's Locker** {3}{B} — Legendary Artifact
> {T}: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {T}: Until end of turn, each creature card in your graveyard gains "Escape—{3}{B}, Exile four other cards from your graveyard." (You may cast a card with escape from your graveyard for its escape cost.)

**P079d** — for `graveyard` the engine would bring:
**Eye Collector** {B} — Creature — Faerie 1/1
> Flying
> Whenever this creature deals combat damage to a player, each player mills a card. (Each player puts the top card of their library into their graveyard.)

**P079e** — for `mill` the engine would bring:
**Visage of Dread // Dread Osseosaur** {1}{B} — Artifact // Creature — Dinosaur Skeleton Horror
> When this artifact enters, target opponent reveals their hand. You choose an artifact or creature card from it. That player discards that card.
> Craft with two creatures {5}{B} ({5}{B}, Exile this artifact, Exile the two from among creatures you control and/or creature cards in your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Menace
> Whenever this creature enters or attacks, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

**P079f** — for `mill` the engine would bring:
**Rowan's Grim Search** {2}{B} — Instant
> Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
> If this spell was bargained, look at the top four cards of your library, then put up to two of them back on top of your library in any order and the rest into your graveyard.
> You draw two cards and you lose 2 life.

---

### C080
**Oath of Kaya** {1}{W}{B} — Legendary Enchantment
> When Oath of Kaya enters, it deals 3 damage to any target and you gain 3 life.
> Whenever an opponent attacks a planeswalker you control with one or more creatures, Oath of Kaya deals 2 damage to that player and you gain 2 life.

The engine says it looks for: `planeswalkers`

**P080a** — for `planeswalkers` the engine would bring:
**Huatli, the Sun's Heart** {2}{G/W} — Legendary Planeswalker — Huatli
> Each creature you control assigns combat damage equal to its toughness rather than its power.
> −3: You gain life equal to the greatest toughness among creatures you control.

**P080b** — for `planeswalkers` the engine would bring:
**Valki, God of Lies // Tibalt, Cosmic Impostor** {1}{B} — Legendary Creature — God // Legendary Planeswalker — Tibalt 2/1
> When Valki enters, each opponent reveals their hand. For each opponent, exile a creature card they revealed this way until Valki leaves the battlefield.
> {X}: Choose a creature card exiled with Valki with mana value X. Valki becomes a copy of that card. // As Tibalt enters, you get an emblem with "You may play cards exiled with Tibalt, Cosmic Impostor, and you may spend mana as though it were mana of any color to cast those spells."
> +2: Exile the top card of each player's library.
> −3: Exile target artifact or creature.
> −8: Exile all graveyards. Add {R}{R}{R}.

---

### C081
**Selenia, the Cursed Heart** {4}{W}{B} — Legendary Creature — Angel Warrior 2/5
> Flying, lifelink
> If you would gain life, you gain twice that much life instead.
> When Selenia dies, create a legendary black Aura Curse enchantment token named Selenia's Curse attached to target opponent. The token has enchant player and "If enchanted player would lose life, they lose twice that much life instead."

The engine says it looks for: `lifegain`, `sac-outlet`

**P081a** — for `lifegain` the engine would bring:
**Ark of Hunger** {2}{R}{W} — Artifact
> Whenever one or more cards leave your graveyard, this artifact deals 1 damage to each opponent and you gain 1 life.
> {T}: Mill a card. You may play that card this turn.

**P081b** — for `lifegain` the engine would bring:
**Grasping Thrull** {3}{W}{B} — Creature — Thrull 3/3
> Flying
> When this creature enters, it deals 2 damage to each opponent and you gain 2 life.

**P081c** — for `sac-outlet` the engine would bring:
**Altar's Reap** {1}{B} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Draw two cards.

**P081d** — for `sac-outlet` the engine would bring:
**Final Vengeance** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or enchantment.
> Exile target creature.

---

### C082
**Shay Cormac** {W}{B} — Legendary Creature — Human Knight Rogue 1/1
> {1}: Permanents your opponents control lose hexproof, indestructible, protection, shroud, and ward until end of turn.
> Whenever a creature an opponent controls becomes the target of a spell or ability you control, put a bounty counter on that creature.
> Whenever a creature with a bounty counter on it dies, put two +1/+1 counters on Shay Cormac.

The engine says it looks for: `interaction`, `targeted-ability`, `valiant-abilities`

**P082a** — for `targeted-ability` the engine would bring:
**Web-Shooters** {1}{W} — Artifact — Equipment
> Equipped creature gets +1/+1 and has reach and "Whenever this creature attacks, tap target creature an opponent controls."
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P082b** — for `targeted-ability` the engine would bring:
**Viridian Longbow** {1} — Artifact — Equipment
> Equipped creature has "{T}: This creature deals 1 damage to any target."
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P082c** — for `valiant-abilities` the engine would bring:
**Rattleback Apothecary** {2}{B} — Creature — Gorgon Warlock 3/2
> Deathtouch
> Whenever you commit a crime, target creature you control gains your choice of menace or lifelink until end of turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

**P082d** — for `valiant-abilities` the engine would bring:
**Medic's Kitesail** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has flying and "Whenever this creature attacks, you gain 1 life."
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P082e** — for `interaction` the engine would bring:
**Joust Through** {W} — Instant
> Joust Through deals 3 damage to target attacking or blocking creature. You gain 1 life.

**P082f** — for `interaction` the engine would bring:
**Unburden** {1}{B}{B} — Sorcery
> Target player discards two cards.
> Cycling {2} ({2}, Discard this card: Draw a card.)

---

### C083
**Cult Conscript** {B} — Creature — Skeleton Warrior 2/1
> This creature enters tapped.
> {1}{B}: Return this card from your graveyard to the battlefield. Activate only if a non-Skeleton creature died under your control this turn.

The engine says it looks for: `sac-outlet`, `discard`, `mill`

**P083a** — for `sac-outlet` the engine would bring:
**Atogatog** {W}{U}{B}{R}{G} — Legendary Creature — Atog 5/5
> Sacrifice an Atog creature: Atogatog gets +X/+X until end of turn, where X is the sacrificed creature's power.

**P083b** — for `sac-outlet` the engine would bring:
**Thallid Soothsayer** {3}{B} — Creature — Fungus 2/3
> {2}, Sacrifice a creature: Draw a card.

**P083c** — for `discard` the engine would bring:
**Bloodsoaked Altar** {4}{B}{B} — Artifact
> {T}, Pay 2 life, Discard a card, Sacrifice a creature: Create a 5/5 black Demon creature token with flying. Activate only as a sorcery.

**P083d** — for `discard` the engine would bring:
**Gluttonous Guest** {2}{B} — Creature — Vampire 1/4
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a Blood token, you gain 1 life.

**P083e** — for `mill` the engine would bring:
**Returned Reveler** {1}{B} — Creature — Zombie Satyr 1/3
> When this creature dies, each player mills three cards.

**P083f** — for `mill` the engine would bring:
**Stirring Honormancer** {2}{W}{W/B}{B} — Creature — Rhino Bard 4/5
> When this creature enters, look at the top X cards of your library, where X is the number of creatures you control. Put one of those cards into your hand and the rest into your graveyard.

---

### C084
**Sanguine Statuette** {1}{R} — Artifact
> When this artifact enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a Blood token, you may have this artifact become a 3/3 Vampire artifact creature with haste until end of turn.

The engine says it looks for: `graveyard-ability`, `blood`

**P084a** — for `blood` the engine would bring:
**Vampires' Vengeance** {2}{R} — Instant
> Vampires' Vengeance deals 2 damage to each non-Vampire creature. Create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P084b** — for `blood` the engine would bring:
**Blood Servitor** {3} — Artifact Creature — Construct 2/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P084c** — for `graveyard-ability` the engine would bring:
**Illustrious Historian** {1}{R} — Creature — Human Shaman 2/1
> {5}, Exile this card from your graveyard: Create a tapped 3/2 red and white Spirit creature token.

**P084d** — for `graveyard-ability` the engine would bring:
**Lightning Surge** {3}{R}{R} — Sorcery
> Lightning Surge deals 4 damage to any target.
> Threshold — If there are seven or more cards in your graveyard, instead Lightning Surge deals 6 damage to that permanent or player and the damage can't be prevented.
> Flashback {5}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C085
**Hollowborn Barghest** {5}{B}{B} — Creature — Demon Dog 7/6
> At the beginning of your upkeep, if you have no cards in hand, each opponent loses 2 life.
> At the beginning of each opponent's upkeep, if that player has no cards in hand, they lose 2 life.

The engine says it looks for: `opp-discard`, `discard`

**P085a** — for `opp-discard` the engine would bring:
**Hypnotic Cloud** {1}{B} — Sorcery
> Kicker {4} (You may pay an additional {4} as you cast this spell.)
> Target player discards a card. If this spell was kicked, that player discards three cards instead.

**P085b** — for `opp-discard` the engine would bring:
**Mind Raker** {3}{B} — Creature — Eldrazi Processor 3/3
> Devoid (This card has no color.)
> When this creature enters, you may put a card an opponent owns from exile into that player's graveyard. If you do, each opponent discards a card.

**P085c** — for `discard` the engine would bring:
**Masticore** {4} — Artifact Creature — Masticore 4/4
> At the beginning of your upkeep, sacrifice this creature unless you discard a card.
> {2}: This creature deals 1 damage to target creature.
> {2}: Regenerate this creature.

**P085d** — for `discard` the engine would bring:
**Valentina Allegra de Fontaine** {2}{B} — Legendary Creature — Human Spy Villain 2/3
> Other Villains you control are Heroes in addition to their other types.
> {T}: Target Hero you control connives. Activate only as a sorcery. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

---

### C086
**Taeko, the Patient Avalanche** {3}{U} — Legendary Creature — Turtle Ninja 4/5
> Taeko enters tapped.
> Whenever another creature you control leaves the battlefield, if it didn't die, scry 1 and put a +1/+1 counter on Taeko.
> Whenever Taeko attacks, you may pay {U/B}. When you do, target attacking creature can't be blocked this turn.

The engine says it looks for: `sac-outlet`, `bounce`

**P086a** — for `bounce` the engine would bring:
**Hibernation Sliver** {U}{B} — Creature — Sliver 2/2
> All Slivers have "Pay 2 life: Return this permanent to its owner's hand."

**P086b** — for `bounce` the engine would bring:
**Calamitous Tide** {4}{U}{U} — Sorcery
> Return up to two target creatures to their owners' hands. Draw two cards, then discard a card.

**P086c** — for `sac-outlet` the engine would bring:
**Hei Bai, Spirit of Balance** {2}{W/B}{W/B} — Legendary Creature — Bear Spirit 3/3
> Whenever Hei Bai enters or attacks, you may sacrifice another creature or artifact. If you do, put two +1/+1 counters on Hei Bai.
> When Hei Bai leaves the battlefield, put its counters on target creature you control.

**P086d** — for `sac-outlet` the engine would bring:
**Ahriman** {2}{B} — Creature — Eye Horror 2/2
> Flying, deathtouch
> {3}, Sacrifice another creature or artifact: Draw a card.

---

### C087
**Mana Reflection** {4}{G}{G} — Enchantment
> If you tap a permanent for mana, it produces twice as much of that mana instead.

The engine says it looks for: `mana-sink`, `x-spells`

**P087a** — for `x-spells` the engine would bring:
**Contortionist Troupe** {X}{G} — Creature — Human 0/0
> This creature enters with X +1/+1 counters on it.
> Coven — At the beginning of your end step, if you control three or more creatures with different powers, put a +1/+1 counter on target creature you control.

**P087b** — for `x-spells` the engine would bring:
**Chimeric Mass** {X} — Artifact
> This artifact enters with X charge counters on it.
> {1}: Until end of turn, this artifact becomes a Construct artifact creature with "This creature's power and toughness are each equal to the number of charge counters on it."

**P087c** — for `mana-sink` the engine would bring:
**Haliya, Ascendant Cadet** {2}{G}{W}{W} — Legendary Creature — Human Soldier 3/3
> Whenever Haliya enters or attacks, put a +1/+1 counter on target creature you control.
> Whenever one or more creatures you control with +1/+1 counters on them deal combat damage to a player, draw a card.

**P087d** — for `mana-sink` the engine would bring:
**Seeker of Sunlight** {G} — Creature — Merfolk Scout 1/1
> {2}{G}: This creature explores. Activate only as a sorcery. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

---

### C088
**The Tenth Doctor** {3}{U}{R} — Legendary Creature — Time Lord Doctor 3/5
> Allons-y! — Whenever you attack, exile cards from the top of your library until you exile a nonland card. Put three time counters on it. If it doesn't have suspend, it gains suspend.
> Timey-Wimey — {7}: Time travel three times. Activate only as a sorcery. (For each suspended card you own and each permanent you control with a time counter on it, you may add or remove a time counter. Then do it two more times.)

The engine says it looks for: `time-counters`

**P088a** — for `time-counters` the engine would bring:
**Delay** {1}{U} — Instant
> Counter target spell. If the spell is countered this way, exile it with three time counters on it instead of putting it into its owner's graveyard. If it doesn't have suspend, it gains suspend. (At the beginning of its owner's upkeep, they remove a time counter. When the last is removed, they may play it without paying its mana cost. If it's a creature, it has haste.)

**P088b** — for `time-counters` the engine would bring:
**Taigam, Master Opportunist** {1}{U} — Legendary Creature — Human Monk 2/2
> Flurry — Whenever you cast your second spell each turn, copy it, then exile the spell you cast with four time counters on it. If it doesn't have suspend, it gains suspend. (At the beginning of its owner's upkeep, they remove a time counter. When the last is removed, they may play it without paying its mana cost. If it's a creature, it has haste.)

---

### C089
**Draconic Intervention** {2}{R}{R} — Sorcery
> As an additional cost to cast this spell, exile an instant or sorcery card from your graveyard.
> Draconic Intervention deals X damage to each non-Dragon creature, where X is the exiled card's mana value. If a creature dealt damage this way would die this turn, exile it instead.
> Exile Draconic Intervention.

The engine says it looks for: `spells`

**P089a** — for `spells` the engine would bring:
**Molten Birth** {1}{R}{R} — Sorcery
> Create two 1/1 red Elemental creature tokens, then flip a coin. If you win the flip, return Molten Birth to its owner's hand.

**P089b** — for `spells` the engine would bring:
**Demoralize** {2}{R} — Instant
> All creatures gain menace until end of turn. (They can't be blocked except by two or more creatures.)
> Threshold — If there are seven or more cards in your graveyard, creatures can't block this turn.

---

### C090
**Munitions Expert** {B}{R} — Creature — Goblin 1/1
> Flash
> When this creature enters, you may have it deal damage to target creature or planeswalker equal to the number of Goblins you control.

The engine says it looks for: `tribe-goblin`

**P090a** — for `tribe-goblin` the engine would bring:
**War-Spike Changeling** {3}{R} — Creature — Shapeshifter 3/3
> Changeling (This card is every creature type.)
> {R}: This creature gains first strike until end of turn.

**P090b** — for `tribe-goblin` the engine would bring:
**Cacophony Scamp** {R} — Creature — Phyrexian Goblin Warrior 1/1
> Whenever this creature deals combat damage to a player, you may sacrifice it. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> When this creature dies, it deals damage equal to its power to any target.

---

### C091
**Crawl from the Cellar** {B} — Sorcery
> Return target creature card from your graveyard to your hand. Put a +1/+1 counter on up to one target Zombie you control.
> Flashback {3}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `tribe-zombie`, `mill`, `discard`

**P091a** — for `mill` the engine would bring:
**Syr Konrad, the Grim** {3}{B}{B} — Legendary Creature — Human Knight 5/4
> Whenever another creature dies, or a creature card is put into a graveyard from anywhere other than the battlefield, or a creature card leaves your graveyard, Syr Konrad deals 1 damage to each opponent.
> {1}{B}: Each player mills a card. (They each put the top card of their library into their graveyard.)

**P091b** — for `mill` the engine would bring:
**Gray Slaad // Entropic Decay** {2}{B} // {1}{B} — Creature — Frog Horror // Sorcery — Adventure 4/1
> As long as there are four or more creature cards in your graveyard, this creature has menace and deathtouch. // Mill four cards. (Then exile this card. You may cast the creature later from exile.)

**P091c** — for `tribe-zombie` the engine would bring:
**Belbe, Corrupted Observer** {B}{G} — Legendary Creature — Phyrexian Zombie Elf 2/2
> At the beginning of each postcombat main phase, the active player adds {C}{C} for each of your opponents who lost life this turn. (Damage causes loss of life.)

**P091d** — for `tribe-zombie` the engine would bring:
**Amorphous Axe** {2} — Artifact — Equipment
> Equipped creature gets +3/+0 and is every creature type.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P091e** — for `discard` the engine would bring:
**Mindless Automaton** {4} — Artifact Creature — Construct 0/0
> This creature enters with two +1/+1 counters on it.
> {1}, Discard a card: Put a +1/+1 counter on this creature.
> Remove two +1/+1 counters from this creature: Draw a card.

**P091f** — for `discard` the engine would bring:
**Enemy of Enlightenment** {5}{B} — Enchantment Creature — Demon 5/5
> Flying
> This creature gets -1/-1 for each card in your opponents' hands.
> At the beginning of your upkeep, each player discards a card.

---

### C092
**April O'Neil, Hacktivist** {3}{U} — Legendary Creature — Human Scientist 1/5
> At the beginning of your end step, draw a card for each card type among spells you've cast this turn.

The engine says it looks for: `spells`, `noncreature`

**P092a** — for `spells` the engine would bring:
**Concerted Defense** {U} — Instant
> Counter target noncreature spell unless its controller pays {1} plus an additional {1} for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

**P092b** — for `spells` the engine would bring:
**Downsize** {U} — Instant
> Target creature you don't control gets -4/-0 until end of turn.
> Overload {2}{U} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

**P092c** — for `noncreature` the engine would bring:
**Brainbite** {2}{U}{B} — Sorcery
> Target opponent reveals their hand. You choose a card from it. That player discards that card.
> Draw a card.

**P092d** — for `noncreature` the engine would bring:
**Powder Keg** {2} — Artifact
> At the beginning of your upkeep, you may put a fuse counter on this artifact.
> {T}, Sacrifice this artifact: Destroy each artifact and creature with mana value equal to the number of fuse counters on this artifact.

---

### C093
**Contagion Engine** {6} — Artifact
> When this artifact enters, put a -1/-1 counter on each creature target player controls.
> {4}, {T}: Proliferate twice. (Choose any number of permanents and/or players, then give each another counter of each kind already there. Then do it again.)

The engine says it looks for: `counters`, `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker`

**P093a** — for `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` the engine would bring:
**Ashiok, Sculptor of Fears** {4}{U}{B} — Legendary Planeswalker — Ashiok
> +2: Draw a card. Each player mills two cards.
> −5: Put target creature card from a graveyard onto the battlefield under your control.
> −11: Gain control of all creatures target opponent controls.

**P093b** — for `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` the engine would bring:
**Pentad Prism** {2} — Artifact
> Sunburst (This artifact enters with a charge counter on it for each color of mana spent to cast it.)
> Remove a charge counter from this artifact: Add one mana of any color.

**P093c** — for `counters` the engine would bring:
**Grenzo, Dungeon Warden** {X}{B}{R} — Legendary Creature — Goblin Rogue 2/2
> Grenzo enters with X +1/+1 counters on it.
> {2}: Put the bottom card of your library into your graveyard. If it's a creature card with power less than or equal to Grenzo's power, put it onto the battlefield.

**P093d** — for `counters` the engine would bring:
**Professor's Warning** {B} — Instant
> Choose one —
> • Put a +1/+1 counter on target creature.
> • Target creature gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

---

### C094
**Tlincalli Hunter // Retrieve Prey** {5}{G}{G} // {1}{G} — Creature — Scorpion Scout // Sorcery — Adventure 7/7
> Trample
> Once each turn, you may pay {0} rather than pay the mana cost for a creature spell you cast from exile. // Exile target creature card from your graveyard. Until the end of your next turn, you may cast that card. (Then exile this card. You may cast the creature later from exile.)

The engine says it looks for: `graveyard`, `cast-from-exile`, `mill`

**P094a** — for `cast-from-exile` the engine would bring:
**Annie Flash, the Veteran** {3}{R}{G}{W} — Legendary Creature — Human Rogue 4/5
> Flash
> When Annie Flash enters, if you cast it, return target permanent card with mana value 3 or less from your graveyard to the battlefield tapped.
> Whenever Annie Flash becomes tapped, exile the top two cards of your library. You may play those cards this turn.

**P094b** — for `cast-from-exile` the engine would bring:
**Tumbleweed Rising** {1}{G} — Sorcery
> Create an X/X green Elemental creature token, where X is the greatest power among creatures you control.
> Plot {2}{G} (You may pay {2}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P094c** — for `mill` the engine would bring:
**First Contact** {1}{G} — Instant
> Mill four cards. You may put a permanent card from among them into your hand. If this spell is the first spell you've cast this game, you gain 2 life. (To mill four cards, put the top four cards of your library into your graveyard.)

**P094d** — for `mill` the engine would bring:
**Leaves from the Vine** {1}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Mill three cards, then create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> II — Put a +1/+1 counter on each of up to two target creatures you control.
> III — Draw a card if there's a creature or Lesson card in your graveyard.

**P094e** — for `graveyard` the engine would bring:
**Adventurer's Airship** {3} — Artifact — Vehicle 3/2
> Flying
> Whenever this Vehicle attacks, draw a card, then discard a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P094f** — for `graveyard` the engine would bring:
**Seed of Hope** {G} — Instant
> Mill two cards. You may put a permanent card from among the milled cards into your hand. You gain 2 life. (To mill two cards, put the top two cards of your library into your graveyard.)

---

### C095
**Vazi, Keen Negotiator** {2}{B}{R}{G} — Legendary Creature — Human Advisor 3/3
> Haste
> {T}: Target opponent creates X Treasure tokens, where X is the number of Treasure tokens you created this turn.
> Whenever an opponent casts a spell or activates an ability, if mana from a Treasure was spent to cast it or activate it, put a +1/+1 counter on target creature, then draw a card.

The engine says it looks for: `treasure`, `fixing`

**P095a** — for `treasure` the engine would bring:
**Misfortune Teller** {3}{B} — Creature — Human Warlock 3/1
> Deathtouch
> Whenever this creature enters or deals combat damage to a player, exile target card from a graveyard. If it was a creature card, create a 2/2 black Rogue creature token. If it was a land card, create a Treasure token. Otherwise, you gain 3 life.

**P095b** — for `treasure` the engine would bring:
**Noggle Robber** {1}{R/G}{R/G} — Creature — Noggle Rogue 3/3
> When this creature enters or dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P095c** — for `fixing` the engine would bring:
**Bandit's Haul** {3} — Artifact
> Whenever you commit a crime, put a loot counter on this artifact. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)
> {T}: Add one mana of any color.
> {2}, {T}, Remove two loot counters from this artifact: Draw a card.

**P095d** — for `fixing` the engine would bring:
**Letter of Acceptance** {3} — Artifact
> {T}: Add one mana of any color.
> {2}, {T}, Sacrifice this artifact: Draw a card.

---

### C096
**Blade-Blizzard Kitsune** {2}{W} — Creature — Fox Ninja 2/2
> Ninjutsu {3}{W} ({3}{W}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Double strike

The engine says it looks for: `fliers`

**P096a** — for `fliers` the engine would bring:
**Trusted Pegasus** {2}{W} — Creature — Pegasus 2/2
> Flying (This creature can't be blocked except by creatures with flying or reach.)
> Whenever this creature attacks, target attacking creature without flying gains flying until end of turn.

**P096b** — for `fliers` the engine would bring:
**Marble Gargoyle** {2}{W} — Artifact Creature — Gargoyle 2/2
> Flying
> {W}: This creature gets +0/+1 until end of turn.

---

### C097
**Mirage Phalanx** {4}{R}{R} — Creature — Human Soldier 4/4
> Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
> As long as Mirage Phalanx is paired with another creature, each of those creatures has "At the beginning of combat on your turn, create a token that's a copy of this creature, except it has haste and loses soulbond. Exile it at end of combat."

The engine says it looks for: `etb`, `has:creature+etb`

**P097a** — for `etb` the engine would bring:
**Fearless Skald** {4}{R} — Creature — Dwarf Berserker 3/2
> Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
> Double strike

**P097b** — for `etb` the engine would bring:
**Blade-Tribe Berserkers** {3}{R} — Creature — Human Berserker 3/3
> Metalcraft — When this creature enters, if you control three or more artifacts, this creature gets +3/+3 and gains haste until end of turn.

**P097c** — for `has:creature+etb` the engine would bring:
**Frillscare Mentor** {2}{R} — Creature — Human Warrior 3/2
> When this creature enters, put a menace counter on target non-Human creature you control. (It can't be blocked except by two or more creatures.)
> {2}{R}, {T}: Put a +1/+1 counter on each creature you control with menace.

**P097d** — for `has:creature+etb` the engine would bring:
**Twinmaw Stormbrood // Charring Bite** {5}{W} // {1}{R} — Creature — Dragon // Sorcery — Omen 5/4
> Flying
> When this creature enters, you gain 5 life. // Charring Bite deals 5 damage to target creature without flying. (Then shuffle this card into its owner's library.)

---

### C098
**Serpent of the Pass** {5}{U}{U} — Creature — Serpent 6/5
> If there are three or more Lesson cards in your graveyard, you may cast this spell as though it had flash.
> This spell costs {1} less to cast for each noncreature, nonland card in your graveyard.

The engine says it looks for: `graveyard`, `noncreature`, `lessons`, `mill`, `discard`, `lands-in-graveyard`

**P098a** — for `lands-in-graveyard` the engine would bring:
**Rushing River** {2}{U} — Instant
> Kicker—Sacrifice a land. (You may sacrifice a land in addition to any other costs as you cast this spell.)
> Return target nonland permanent to its owner's hand. If this spell was kicked, return another target nonland permanent to its owner's hand.

**P098b** — for `lands-in-graveyard` the engine would bring:
**Silvan Reveler** {2}{G}{U} — Creature — Elf Citizen 3/2
> When this creature enters, draw a card, then discard a card. If you discard a land card this way, put it from your graveyard onto the battlefield tapped.
> Landfall — Whenever a land you control enters, you may pay {1}{G}{U}. If you do, return this card from your graveyard to your hand.

**P098c** — for `lessons` the engine would bring:
**Abandon Attachments** {1}{U/R} — Instant — Lesson
> You may discard a card. If you do, draw two cards.

**P098d** — for `lessons` the engine would bring:
**Whirlwind Technique** {4}{U}{U} — Instant — Lesson
> Target player draws two cards, then discards a card.
> Airbend up to two target creatures. (To airbend a creature, exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)

**P098e** — for `noncreature` the engine would bring:
**Blast of Genius** {4}{U}{R} — Sorcery
> Choose any target. Draw three cards, then discard a card. Blast of Genius deals damage equal to the discarded card's mana value to that permanent or player.

**P098f** — for `noncreature` the engine would bring:
**Tam's Resistance** {1}{G/U} — Sorcery
> Put a +1/+1 counter on up to one target creature. It gains vigilance until end of turn.
> Empower Jace 4. (Put four loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

---

### C099
**Bristling Hydra** {2}{G}{G} — Creature — Hydra 4/3
> When this creature enters, you get {E}{E}{E} (three energy counters).
> Pay {E}{E}{E}: Put a +1/+1 counter on this creature. It gains hexproof until end of turn.

The engine says it looks for: `energy`

**P099a** — for `energy` the engine would bring:
**Highspire Infusion** {1}{G} — Instant
> Target creature gets +3/+3 until end of turn. You get {E}{E} (two energy counters).

**P099b** — for `energy` the engine would bring:
**Longtusk Cub** {1}{G} — Creature — Cat 2/2
> Whenever this creature deals combat damage to a player, you get {E}{E} (two energy counters).
> Pay {E}{E}: Put a +1/+1 counter on this creature.

---

### C100
**Inscription of Ruin** {2}{B} — Sorcery
> Kicker {2}{B}{B}
> Choose one. If this spell was kicked, choose any number instead.
> • Target opponent discards two cards.
> • Return target creature card with mana value 2 or less from your graveyard to the battlefield.
> • Destroy target creature with mana value 3 or less.

The engine says it looks for: `has:creature+mv<=2`, `graveyard`, `mill`, `discard`

**P100a** — for `discard` the engine would bring:
**Necromancer's Familiar** {3}{B} — Creature — Bird Spirit 3/1
> Flying
> Hellbent — This creature has lifelink as long as you have no cards in hand.
> {B}, Discard a card: This creature gains indestructible until end of turn. Tap it.

**P100b** — for `discard` the engine would bring:
**Heirloom Mirror // Inherited Fiend** {1}{B} — Artifact // Creature — Demon
> {1}, {T}, Pay 1 life, Discard a card: Draw a card, mill a card, then put a ritual counter on this artifact. Then if it has three or more ritual counters on it, remove them and transform it. Activate only as a sorcery. // Flying
> {2}{B}: Exile target creature card from a graveyard. Put a +1/+1 counter on this creature.

**P100c** — for `mill` the engine would bring:
**Desperate Bloodseeker** {1}{B} — Creature — Vampire 2/2
> Lifelink
> When this creature enters, target player mills two cards. (They put the top two cards of their library into their graveyard.)

**P100d** — for `mill` the engine would bring:
**Dreadhound** {4}{B}{B} — Creature — Demon Dog 6/6
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> Whenever a creature dies or a creature card is put into a graveyard from a library, each opponent loses 1 life.

**P100e** — for `has:creature+mv<=2` the engine would bring:
**Skullcap Snail** {1}{B} — Creature — Fungus Snail 1/1
> When this creature enters, target opponent exiles a card from their hand.

**P100f** — for `has:creature+mv<=2` the engine would bring:
**Twilight Panther** {W} — Creature — Cat Spirit 1/2
> {B}: This creature gains deathtouch until end of turn.

---

### C101
**Break Through the Line** {1}{R} — Enchantment
> {R}: Target creature with power 2 or less gains haste until end of turn and can't be blocked this turn.

The engine says it looks for: `saboteur`, `has:creature+pow<=2`

**P101a** — for `saboteur` the engine would bring:
**Zuko, Seeking Honor** {2}{B/R} — Legendary Creature — Human Noble 2/2
> Firebending 1 (Whenever this creature attacks, add {R}. This mana lasts until end of combat.)
> Whenever you cast a noncreature spell, Zuko gains first strike until end of turn.
> Whenever Zuko deals combat damage to a player, put a +1/+1 counter on him.

**P101b** — for `saboteur` the engine would bring:
**Silver Surfer, Galactus's Herald** {5} — Legendary Creature — Alien Hero 4/5
> Flying
> When Silver Surfer enters, you may search your library for a card named Galactus, Devourer of Worlds, reveal it, put it into your hand, then shuffle.
> Whenever Silver Surfer deals combat damage to a player, until the end of your next turn, target creature attacks that player each combat if able.

**P101c** — for `has:creature+pow<=2` the engine would bring:
**Aethertorch Renegade** {2}{R} — Creature — Human Rogue 1/2
> When this creature enters, you get {E}{E}{E}{E} (four energy counters).
> {T}, Pay {E}{E}: This creature deals 1 damage to target creature.
> {T}, Pay eight {E}: This creature deals 6 damage to target player or planeswalker.

**P101d** — for `has:creature+pow<=2` the engine would bring:
**Bottle Gnomes** {3} — Artifact Creature — Gnome 1/3
> Sacrifice this creature: You gain 3 life.

---

### C102
**Soul of Innistrad** {4}{B}{B} — Creature — Avatar 6/6
> Deathtouch
> {3}{B}{B}: Return up to three target creature cards from your graveyard to your hand.
> {3}{B}{B}, Exile this card from your graveyard: Return up to three target creature cards from your graveyard to your hand.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P102a** — for `graveyard` the engine would bring:
**Doombot Harbinger** {2}{B} — Artifact Creature — Robot Villain 2/1
> Flying
> When this creature enters, you may mill four cards. (You may put the top four cards of your library into your graveyard.)
> When this creature dies, you may exile this card. When you do, return target creature card from your graveyard to your hand.

**P102b** — for `graveyard` the engine would bring:
**Merciless Javelineer** {2}{B}{R} — Creature — Minotaur Warrior 4/2
> {2}, Discard a card: Put a -1/-1 counter on target creature. That creature can't block this turn.

**P102c** — for `mill` the engine would bring:
**Acolyte of Affliction** {2}{B}{G} — Creature — Human Cleric 2/3
> When this creature enters, mill two cards, then you may return a permanent card from your graveyard to your hand.

**P102d** — for `mill` the engine would bring:
**Nyx Weaver** {1}{B}{G} — Enchantment Creature — Spider 2/3
> Reach
> At the beginning of your upkeep, mill two cards. (Put the top two cards of your library into your graveyard.)
> {1}{B}{G}, Exile this creature: Return target card from your graveyard to your hand.

**P102e** — for `discard` the engine would bring:
**Shriek, Treblemaker** {2}{B/R} — Legendary Creature — Mutant Villain 2/3
> At the beginning of your first main phase, you may discard a card. When you do, target creature can't block this turn.
> Sonic Blast — Whenever a creature an opponent controls dies, Shriek deals 1 damage to that player.

**P102f** — for `discard` the engine would bring:
**Lethal Scheme** {2}{B}{B} — Instant
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Destroy target creature or planeswalker. Each creature that convoked this spell connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

---

### C103
**Ob Nixilis, Unshackled** {4}{B}{B} — Legendary Creature — Demon 4/4
> Flying, trample
> Whenever an opponent searches their library, that player sacrifices a creature of their choice and loses 10 life.
> Whenever another creature dies, put a +1/+1 counter on Ob Nixilis.

The engine says it looks for: `tokens`, `kill`, `sac-outlet`

**P103a** — for `kill` the engine would bring:
**Devour Flesh** {1}{B} — Instant
> Target player sacrifices a creature of their choice, then gains life equal to that creature's toughness.

**P103b** — for `kill` the engine would bring:
**Shipwreck Singer** {U}{B} — Creature — Siren 1/2
> Flying
> {1}{U}: Target creature an opponent controls attacks this turn if able.
> {1}{B}, {T}: Attacking creatures get -1/-1 until end of turn.

**P103c** — for `tokens` the engine would bring:
**Dutiful Replicator** {3} — Artifact Creature — Assembly-Worker 3/2
> When this creature enters, you may pay {1}. When you do, create a token that's a copy of target token you control not named Dutiful Replicator.

**P103d** — for `tokens` the engine would bring:
**Lingering Souls** {2}{W} — Sorcery
> Create two 1/1 white Spirit creature tokens with flying.
> Flashback {1}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P103e** — for `sac-outlet` the engine would bring:
**Skyclave Shadowcat** {3}{B} — Creature — Cat Horror 3/3
> {1}{B}, Sacrifice another creature: Put a +1/+1 counter on this creature.
> Whenever a creature you control with a +1/+1 counter on it dies, draw a card.

**P103f** — for `sac-outlet` the engine would bring:
**Cateran Overlord** {4}{B}{B}{B} — Creature — Horror Mercenary 7/5
> Sacrifice a creature: Regenerate this creature.
> {6}, {T}: Search your library for a Mercenary permanent card with mana value 6 or less, put it onto the battlefield, then shuffle.

---

### C104
**Nahiri's Sacrifice** {1}{R} — Sorcery
> As an additional cost to cast this spell, sacrifice an artifact or creature with mana value X.
> Nahiri's Sacrifice deals X damage divided as you choose among any number of target creatures.

The engine says it looks for: `death-trigger`, `tokens`, `has:card+treasure|food|clues`, `death-payoff`, `artifact-tokens`

**P104a** — for `artifact-tokens` the engine would bring:
**Halo Scarab** {2} — Artifact Creature — Insect 2/1
> {2}, Exile this card from your graveyard: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P104b** — for `artifact-tokens` the engine would bring:
**Pinnacle Emissary** {1}{U}{R} — Artifact Creature — Robot 3/3
> Whenever you cast an artifact spell, create a 1/1 colorless Drone artifact creature token with flying and "This token can block only creatures with flying."
> Warp {U/R} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

**P104c** — for `death-payoff` the engine would bring:
**Zhao, Ruthless Admiral** {2}{B/R}{B/R} — Legendary Creature — Human Soldier 3/4
> Firebending 2 (Whenever this creature attacks, add {R}{R}. This mana lasts until end of combat.)
> Whenever you sacrifice another permanent, creatures you control get +1/+0 until end of turn.

**P104d** — for `death-payoff` the engine would bring:
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

**P104e** — for `has:card+treasure|food|clues` the engine would bring:
**Reckless Lackey** {R} — Creature — Goblin Pirate 1/2
> First strike, haste
> {2}{R}, Sacrifice this creature: Draw a card and create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P104f** — for `has:card+treasure|food|clues` the engine would bring:
**Tea, Earl Grey, Hot** {2} — Artifact — Food
> When this artifact enters, draw a card.
> {2}, {T}, Sacrifice this artifact: Choose one —
> • This artifact deals 2 damage to target opponent.
> • You gain 3 life.

---

### C105
**Pitiless Pontiff** {W}{B} — Creature — Vampire Cleric 2/2
> {1}, Sacrifice another creature: This creature gains deathtouch and indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

The engine says it looks for: `tokens`, `death-trigger`, `sacrifice-fodder`, `death-payoff`

**P105a** — for `sacrifice-fodder` the engine would bring:
**Revival of the Ancestors** {1}{W}{B}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Create three 1/1 white Spirit creature tokens.
> II — Distribute three +1/+1 counters among one, two, or three target creatures you control.
> III — Creatures you control gain trample and lifelink until end of turn.

**P105b** — for `sacrifice-fodder` the engine would bring:
**Splitskin Doll** {1}{W} — Artifact Creature — Toy 2/1
> When this creature enters, draw a card. Then discard a card unless you control another creature with power 2 or less.

**P105c** — for `death-payoff` the engine would bring:
**Kels, Fight Fixer** {2}{B}{B} — Legendary Creature — Azra Warlock 4/3
> Menace
> Whenever you sacrifice a creature, you may pay {U/B}. If you do, draw a card. ({U/B} can be paid with either {U} or {B}.)
> {1}, Sacrifice a creature: Kels gains indestructible until end of turn.

**P105d** — for `death-payoff` the engine would bring:
**Garna, Bloodfist of Keld** {1}{B}{R}{R} — Legendary Creature — Human Berserker 4/3
> Whenever another creature you control dies, draw a card if it was attacking. Otherwise, Garna deals 1 damage to each opponent.

**P105e** — for `death-trigger` the engine would bring:
**Symbiote Spawn** {2}{B} — Creature — Symbiote Villain 3/2
> When this creature dies, each opponent loses 2 life and you gain 2 life.

**P105f** — for `death-trigger` the engine would bring:
**Stinging Hivemaster** {2}{B} — Creature — Phyrexian Warlock 3/2
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature dies, create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block."

---

### C106
**Chocobo Racetrack** {3}{G}{G} — Artifact
> Landfall — Whenever a land you control enters, create a 2/2 green Bird creature token with "Whenever a land you control enters, this token gets +1/+0 until end of turn."

The engine says it looks for: `landfall`

**P106a** — for `landfall` the engine would bring:
**Emergent Sequence** {1}{G} — Sorcery
> Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. That land becomes a 0/0 green and blue Fractal creature that's still a land. Put a +1/+1 counter on it for each land you had enter the battlefield under your control this turn.

**P106b** — for `landfall` the engine would bring:
**Wayward Swordtooth** {2}{G} — Creature — Dinosaur 5/5
> Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
> You may play an additional land on each of your turns.
> This creature can't attack or block unless you have the city's blessing.

---

### C107
**Kaito, Dancing Shadow** {2}{U}{B} — Legendary Planeswalker — Kaito
> Whenever one or more creatures you control deal combat damage to a player, you may return one of them to its owner's hand. If you do, you may activate loyalty abilities of Kaito twice this turn rather than only once.
> +1: Up to one target creature can't attack or block until your next turn.
> 0: Draw a card.
> −2: Create a 2/2 colorless Drone artifact creature token with deathtouch and "When this token leaves the battlefield, each opponent loses 2 life and you gain 2 life."

The engine says it looks for: `etb`, `has:creature+etb`

**P107a** — for `has:creature+etb` the engine would bring:
**Silver Deputy** {2} — Artifact Creature — Mercenary 1/2
> When this creature enters, you may search your library for a basic land card or a Desert card, reveal it, then shuffle and put it on top.
> {T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery.

**P107b** — for `has:creature+etb` the engine would bring:
**Bat Whisperer** {3}{B} — Creature — Vampire 4/2
> When this creature enters, if an opponent lost life this turn, create a 1/1 black Bat creature token with flying.

**P107c** — for `etb` the engine would bring:
**Giant-Sized Flying Ant** {3}{U} — Creature — Insect 3/2
> Flash
> Flying
> When this creature enters, choose one —
> • Tap target nonland permanent.
> • Untap target nonland permanent.

**P107d** — for `etb` the engine would bring:
**Rafter Demon** {2}{B}{R} — Creature — Demon 4/2
> Spectacle {3}{B}{R} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.)
> When this creature enters, if its spectacle cost was paid, each opponent discards a card.

---

### C108
**Tunnel Tipster** {1}{G} — Creature — Mole Scout 1/1
> At the beginning of your end step, if a face-down creature entered the battlefield under your control this turn, put a +1/+1 counter on this creature.
> {T}: Add {G}.

The engine says it looks for: `morph`

**P108a** — for `morph` the engine would bring:
**Birchlore Rangers** {G} — Creature — Elf Druid Ranger 1/1
> Tap two untapped Elves you control: Add one mana of any color.
> Morph {G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P108b** — for `morph` the engine would bring:
**Manifest Dread** {1}{G} — Sorcery
> Manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

---

### C109
**Nethroi, Apex of Death** {2}{W}{B}{G} — Legendary Creature — Cat Nightmare Beast 5/5
> Mutate {4}{G/W}{B}{B} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
> Deathtouch, lifelink
> Whenever this creature mutates, return any number of target creature cards with total power 10 or less from your graveyard to the battlefield.

The engine says it looks for: `graveyard`, `discard`, `mill`, `fixing`

**P109a** — for `fixing` the engine would bring:
**Diamond Lion** {2} — Artifact Creature — Cat 2/2
> {T}, Discard your hand, Sacrifice this creature: Add three mana of any one color. Activate only as an instant.

**P109b** — for `fixing` the engine would bring:
**Loam Larva** {1}{G} — Creature — Insect 1/3
> When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

**P109c** — for `discard` the engine would bring:
**Llanowar Mentor** {G} — Creature — Elf Spellshaper 1/1
> {G}, {T}, Discard a card: Create a 1/1 green Elf Druid creature token named Llanowar Elves. It has "{T}: Add {G}."

**P109d** — for `discard` the engine would bring:
**Maestros Initiate** {2}{B} — Creature — Human Citizen 3/1
> {4}{U/R}, Exile this card from your graveyard: Draw two cards, then discard a card.

**P109e** — for `graveyard` the engine would bring:
**Platypus-Bear** {1}{G/U} — Creature — Platypus Bear 2/3
> Defender
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)
> As long as there is a Lesson card in your graveyard, this creature can attack as though it didn't have defender.

**P109f** — for `graveyard` the engine would bring:
**Abomination of Gudul** {3}{B}{G}{U} — Creature — Horror 3/4
> Flying
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Morph {2}{B}{G}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

---

### C110
**Malakir Cullblade** {1}{B} — Creature — Vampire Warrior 1/1
> Whenever a creature an opponent controls dies, put a +1/+1 counter on this creature.

The engine says it looks for: `kill`

**P110a** — for `kill` the engine would bring:
**Bumbleflower's Sharepot** {2} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {5}, {T}, Sacrifice this artifact: Destroy target nonland permanent. Activate only as a sorcery.

**P110b** — for `kill` the engine would bring:
**Deadly Derision** {2}{B}{B} — Instant
> Destroy target creature or planeswalker. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C111
**Ice-Fang Coatl** {G}{U} — Snow Creature — Snake 1/1
> Flash
> Flying
> When this creature enters, draw a card.
> This creature has deathtouch as long as you control at least three other snow permanents.

The engine says it looks for: `snow`, `has:permanent+snow`

**P111a** — for `snow` the engine would bring:
**Svella, Ice Shaper** {1}{R}{G} — Legendary Snow Creature — Troll Warrior 2/4
> {3}, {T}: Create a colorless snow artifact token named Icy Manalith with "{T}: Add one mana of any color."
> {6}{R}{G}, {T}: Look at the top four cards of your library. You may cast a spell from among them without paying its mana cost. Put the rest on the bottom of your library in a random order.

**P111b** — for `snow` the engine would bring:
**Coldsteel Heart** {2} — Snow Artifact
> This artifact enters tapped.
> As this artifact enters, choose a color.
> {T}: Add one mana of the chosen color.

**P111c** — for `has:permanent+snow` the engine would bring:
**Coldsteel Heart** {2} — Snow Artifact
> This artifact enters tapped.
> As this artifact enters, choose a color.
> {T}: Add one mana of the chosen color.

**P111d** — for `has:permanent+snow` the engine would bring:
**Icehide Troll** {2}{G} — Snow Creature — Troll Warrior 2/3
> {S}{S}: This creature gets +2/+0 and gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it. {S} can be paid with one mana from a snow source.)

---

### C112
**Mirror-Style Master** {4}{R}{R} — Creature — Human Warrior 3/3
> Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
> Whenever this creature attacks, for each attacking modified creature you control, create a tapped and attacking token that's a copy of that creature. Exile those tokens at end of combat. (Equipment, Auras you control, and counters are modifications.)

The engine says it looks for: `counters`, `equipment`

**P112a** — for `equipment` the engine would bring:
**Kyoshi Battle Fan** {2} — Artifact — Equipment
> When this Equipment enters, create a 1/1 white Ally creature token, then attach this Equipment to it.
> Equipped creature gets +1/+0.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P112b** — for `equipment` the engine would bring:
**Brass Knuckles** {4} — Artifact — Equipment
> When you cast this spell, copy it. (The copy becomes a token.)
> Equipped creature has double strike as long as two or more Equipment are attached to it.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P112c** — for `counters` the engine would bring:
**Accomplished Automaton** {7} — Artifact Creature — Construct 5/7
> Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)

**P112d** — for `counters` the engine would bring:
**Arni Slays the Troll** {R}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Target creature you control fights up to one target creature you don't control.
> II — Add {R}. Put two +1/+1 counters on up to one target creature you control.
> III — You gain life equal to the greatest power among creatures you control.

---

### C113
**Song of Inspiration** {3}{G}{G} — Instant
> Choose up to two target permanent cards in your graveyard. Roll a d20 and add the total mana value of those cards.
> 1—14 | Return those cards to your hand.
> 15+ | Return those cards to your hand. You gain life equal to their total mana value.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P113a** — for `graveyard` the engine would bring:
**Mulch** {1}{G} — Sorcery
> Reveal the top four cards of your library. Put all land cards revealed this way into your hand and the rest into your graveyard.

**P113b** — for `graveyard` the engine would bring:
**Wurmwall Sweeper** {2} — Artifact — Spacecraft 2/2
> When this Spacecraft enters, surveil 2.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 4+.)
> 4+ | Flying

**P113c** — for `mill` the engine would bring:
**Rakshasa's Bargain** {2/B}{2/G}{2/U} — Instant
> Look at the top four cards of your library. Put two of them into your hand and the rest into your graveyard.

**P113d** — for `mill` the engine would bring:
**Gurmag Nightwatch** {2/B}{2/G}{2/U} — Creature — Human Ranger 3/3
> When this creature enters, look at the top three cards of your library. You may put one of those cards back on top of your library. Put the rest into your graveyard.

**P113e** — for `discard` the engine would bring:
**Isolinear Processor** {2} — Artifact
> {T}: Add {C}. Spend this mana only to cast an artifact spell or activate an ability of an artifact source.
> {2}, {T}: Draw a card, then discard a card.

**P113f** — for `discard` the engine would bring:
**Peer Past the Veil** {2}{R}{G} — Instant
> Discard your hand. Then draw X cards, where X is the number of card types among cards in your graveyard.

---

### C114
**Turncoat Kunoichi** {2}{W} — Creature — Mutant Ninja Fox 3/2
> Sneak {2}{W}{B} (You may cast this spell for {2}{W}{B} if you also return an unblocked attacker you control to hand during the declare blockers step. It enters tapped and attacking.)
> When this creature enters, choose target creature an opponent controls. Exile that creature until this creature leaves the battlefield. If this creature's sneak cost was paid, instead exile the chosen creature.

The engine says it looks for: `fliers`, `evasion`

**P114a** — for `fliers` the engine would bring:
**Seraph of the Masses** {5}{W}{W} — Creature — Angel */*
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Flying
> Seraph of the Masses's power and toughness are each equal to the number of creatures you control.

**P114b** — for `fliers` the engine would bring:
**Celestial Gatekeeper** {3}{W}{W} — Creature — Bird Cleric 2/2
> Flying
> When this creature dies, exile it, then return up to two target Bird and/or Cleric permanent cards from your graveyard to the battlefield.

**P114c** — for `evasion` the engine would bring:
**Syr Vondam, Sunstar Exemplar** {W}{B} — Legendary Creature — Human Knight 2/2
> Vigilance, menace
> Whenever another creature you control dies or is put into exile, put a +1/+1 counter on Syr Vondam and you gain 1 life.
> When Syr Vondam dies or is put into exile while its power is 4 or greater, destroy up to one target nonland permanent.

**P114d** — for `evasion` the engine would bring:
**Dross Hopper** {1}{B} — Creature — Phyrexian Insect Horror 2/1
> Sacrifice a creature: This creature gains flying until end of turn.

---

### C115
**Clattering Skeletons** {3}{B} — Creature — Skeleton 4/3
> When this creature dies, venture into the dungeon. (Enter the first room or advance to the next room.)

The engine says it looks for: `venture`, `sac-outlet`

**P115a** — for `venture` the engine would bring:
**Barrowin of Clan Undurr** {2}{W}{B} — Legendary Creature — Dwarf Cleric 3/3
> When Barrowin enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> Whenever Barrowin attacks, return up to one creature card with mana value 3 or less from your graveyard to the battlefield if you've completed a dungeon.

**P115b** — for `venture` the engine would bring:
**Triumphant Adventurer** {W}{B} — Creature — Human Knight 1/1
> Deathtouch
> During your turn, this creature has first strike.
> Whenever this creature attacks, venture into the dungeon. (Enter the first room or advance to the next room.)

**P115c** — for `sac-outlet` the engine would bring:
**Transmogrant Altar** {3} — Artifact
> {B}, {T}, Sacrifice a creature: Add {C}{C}{C}.
> {2}, {T}, Sacrifice a creature: Create a 3/3 colorless Zombie artifact creature token. Activate only as a sorcery.

**P115d** — for `sac-outlet` the engine would bring:
**Devouring Swarm** {1}{B}{B} — Creature — Insect 2/1
> Flying
> Sacrifice a creature: This creature gets +1/+1 until end of turn.

---

### C116
**Sinister Waltz** {3}{B}{R} — Sorcery
> Choose three target creature cards in your graveyard. Return two of them at random to the battlefield and put the other on the bottom of your library.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P116a** — for `graveyard` the engine would bring:
**Green Goblin, Back for More** {3}{B}{B} — Legendary Creature — Goblin Human Villain 4/4
> Flying, menace
> At the beginning of combat on your turn, you may discard a card. If you do, each opponent discards a card.
> Mayhem {3}{B}{B} (You may cast this card from your graveyard for {3}{B}{B} if you discarded it this turn. Timing rules still apply.)

**P116b** — for `graveyard` the engine would bring:
**Tyvar, Jubilant Brawler** {1}{B}{G} — Legendary Planeswalker — Tyvar
> You may activate abilities of creatures you control as though those creatures had haste.
> +1: Untap up to one target creature.
> −2: Mill three cards, then you may return a creature card with mana value 2 or less from your graveyard to the battlefield.

**P116c** — for `mill` the engine would bring:
**Rowan's Grim Search** {2}{B} — Instant
> Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
> If this spell was bargained, look at the top four cards of your library, then put up to two of them back on top of your library in any order and the rest into your graveyard.
> You draw two cards and you lose 2 life.

**P116d** — for `mill` the engine would bring:
**Paramecia Coloniex** {1}{B} — Creature — Zombie Worm 2/2
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> When this creature dies, you may exile it. When you do, put target creature card from your graveyard on top of your library.

**P116e** — for `discard` the engine would bring:
**Contract Hero** {2}{R} — Creature — Human Mercenary Hero 2/3
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Whenever this creature attacks, you may sacrifice an artifact or discard a card. If you do, this creature gets +2/+0 until end of turn.

**P116f** — for `discard` the engine would bring:
**Stadium Tidalmage** {2}{U}{R} — Creature — Djinn Sorcerer 4/4
> Whenever this creature enters or attacks, you may draw a card. If you do, discard a card.

---

### C117
**Goggles of Night** {1}{U} — Artifact — Equipment
> Whenever equipped creature deals combat damage to a player, scry 1, then draw a card. (To scry 1, look at the top card of your library, then you may put that card on the bottom.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

The engine says it looks for: `evasion`, `evasion-granting`

**P117a** — for `evasion` the engine would bring:
**Phantom Monster** {3}{U} — Creature — Illusion 3/3
> Flying

**P117b** — for `evasion` the engine would bring:
**Keeneye Aven** {3}{U} — Creature — Bird Soldier 2/3
> Flying
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P117c** — for `evasion-granting` the engine would bring:
**Drake Umbra** {4}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +3/+3 and has flying.
> Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

**P117d** — for `evasion-granting` the engine would bring:
**Wind Sail** {1}{U} — Sorcery
> One or two target creatures gain flying until end of turn.

---

### C118
**Virulent Emissary** {G} — Creature — Elf Assassin 1/1
> Deathtouch
> Whenever another creature you control enters, you gain 1 life.

The engine says it looks for: `tokens`

**P118a** — for `tokens` the engine would bring:
**Orochi Eggwatcher // Shidako, Broodmistress** {2}{G} — Creature — Snake Shaman // Legendary Creature — Snake Shaman 1/1
> {2}{G}, {T}: Create a 1/1 green Snake creature token. If you control ten or more creatures, flip this creature. // {G}, Sacrifice a creature: Target creature gets +3/+3 until end of turn.

**P118b** — for `tokens` the engine would bring:
**Fated Intervention** {2}{G}{G}{G} — Instant
> Create two 3/3 green Centaur enchantment creature tokens. If it's your turn, scry 2.

---

### C119
**Pattern Matcher** {4} — Artifact Creature — Golem 3/3
> When this creature enters, you may search your library for a card with the same name as another creature you control, reveal it, put it into your hand, then shuffle.

The engine says it looks for: `card:Pattern_Matcher`

(no card in the pool supplies `card:Pattern_Matcher`)

---

### C120
**Bankrupt in Blood** {1}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice two creatures.
> Draw three cards.

The engine says it looks for: `tokens`, `death-trigger`, `sacrifice-fodder`, `death-payoff`

**P120a** — for `sacrifice-fodder` the engine would bring:
**Kimoyo Beads** {4} — Artifact
> At the beginning of your end step, choose one that hasn't been chosen —
> • AV Bead — Draw a card.
> • Communication Bead — Create two 1/1 white Soldier creature tokens.
> • Prime Bead — You gain 3 life. Exile this artifact, then return it to the battlefield under its owner's control.

**P120b** — for `sacrifice-fodder` the engine would bring:
**Blight Mound** {2}{B} — Enchantment
> Attacking Pests you control get +1/+0 and have menace.
> Whenever a nontoken creature you control dies, create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."

**P120c** — for `tokens` the engine would bring:
**Send in the Pest** {1}{B} — Sorcery
> Each opponent discards a card. You create a 1/1 black and green Pest creature token with "Whenever this token attacks, you gain 1 life."

**P120d** — for `tokens` the engine would bring:
**Corpseweft** {2}{B} — Enchantment
> {1}{B}, Exile one or more creature cards from your graveyard: Create a tapped X/X black Zombie Horror creature token, where X is twice the number of cards exiled this way.

**P120e** — for `death-payoff` the engine would bring:
**Reaper of the Wilds** {2}{B}{G} — Creature — Gorgon 4/5
> Whenever another creature dies, scry 1.
> {B}: This creature gains deathtouch until end of turn.
> {1}{G}: This creature gains hexproof until end of turn.

**P120f** — for `death-payoff` the engine would bring:
**Ruthless Deathfang** {4}{U}{B} — Creature — Dragon 4/4
> Flying
> Whenever you sacrifice a creature, target opponent sacrifices a creature of their choice.
