# Pairing audit cycle-023, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-023/A3.txt.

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
- `blink`: Ways to flicker or bounce your own permanents, for a card that pays off when its own creature leaves without dying or comes back to hand (Three Tree Scribe, Justice). A card that wants enters abilities re-used asks for `etb`.
- `learn`: Cards that learn, for a card that pays off each time you do (Retriever Phoenix).
- `attackers`: Creatures that attack early and often, for raid, battalion, "whenever you attack" and burn that only goes to the face.
- `hand-size`: Ways to hold many cards, for a card that counts the cards in your hand.
- `opp-draw`: Ways to make the opponent draw or hold cards, for Underworld Dreams and cards that count an opponent's hand.
- `graveyard-types`: Card types in your graveyard beyond creatures and spells, for delirium and cards that count card types there.
- `duplicate`: A second copy of a card already in the draft (computed, on the copy only): what cards that reward two cards of one name ask for.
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
**Show of Confidence** {1}{W} — Instant
> When you cast this spell, copy it for each other instant and sorcery spell you've cast this turn. You may choose new targets for the copies.
> Put a +1/+1 counter on target creature. It gains vigilance until end of turn.

The engine says it looks for: `spells`, `second-spell`

**P001a** — for `second-spell` the engine would bring:
**Revitalize** {1}{W} — Instant
> You gain 3 life.
> Draw a card.

**P001b** — for `second-spell` the engine would bring:
**Impeccable Timing** {1}{W} — Instant
> Impeccable Timing deals 3 damage to target attacking or blocking creature.

**P001c** — for `spells` the engine would bring:
**Wanderer's Intervention** {1}{W} — Instant
> Wanderer's Intervention deals 4 damage to target attacking or blocking creature.

**P001d** — for `spells` the engine would bring:
**Chastise** {3}{W} — Instant
> Destroy target attacking creature. You gain life equal to its power.

---

### C002
**Living History** {1}{R} — Enchantment
> When this enchantment enters, create a 2/2 red and white Spirit creature token.
> Whenever you attack, if a card left your graveyard this turn, target attacking creature gets +2/+0 until end of turn.

The engine says it looks for: `graveyard`, `graveyard-ability`, `attackers`, `recursion`, `graveyard-exile`, `reanimation`

**P002a** — for `reanimation` the engine would bring:
**Alesha, Who Smiles at Death** {2}{R} — Legendary Creature — Human Warrior 3/2
> First strike
> Whenever Alesha attacks, you may pay {W/B}{W/B}. If you do, return target creature card with power 2 or less from your graveyard to the battlefield tapped and attacking.

**P002b** — for `reanimation` the engine would bring:
**Nicol Bolas, the Ravager // Nicol Bolas, the Arisen** {1}{U}{B}{R} — Legendary Creature — Elder Dragon // Legendary Planeswalker — Bolas 4/4
> Flying
> When Nicol Bolas enters, each opponent discards a card.
> {4}{U}{B}{R}: Exile Nicol Bolas, then return him to the battlefield transformed under his owner's control. Activate only as a sorcery. // +2: Draw two cards.
> −3: Nicol Bolas deals 10 damage to target creature or planeswalker.
> −4: Put target creature or planeswalker card from a graveyard onto the battlefield under your control.
> −12: Exile all but the bottom card of target player's library.

**P002c** — for `graveyard-exile` the engine would bring:
**Grim Lavamancer** {R} — Creature — Human Wizard 1/1
> {R}, {T}, Exile two cards from your graveyard: This creature deals 2 damage to any target.

**P002d** — for `graveyard-exile` the engine would bring:
**Alex Wilder, Runaway** {1}{R} — Legendary Creature — Human Hero Villain 1/3
> Whenever Alex Wilder or another creature you control enters, if you cast it from anywhere other than your hand, it gets +2/+0 and gains haste until end of turn.
> Escape—{2}{R}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

**P002e** — for `graveyard-ability` the engine would bring:
**Maximize Velocity** {R} — Sorcery
> Target creature gets +1/+1 and gains haste until end of turn.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P002f** — for `graveyard-ability` the engine would bring:
**Faithless Looting** {R} — Sorcery
> Draw two cards, then discard two cards.
> Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C003
**Imotekh the Stormlord** {2}{B}{B} — Legendary Artifact Creature — Necron 3/3
> Phaeron — Whenever one or more artifact cards leave your graveyard, create two 2/2 black Necron Warrior artifact creature tokens.
> Grand Strategist — At the beginning of combat on your turn, another target artifact creature you control gets +2/+2 and gains menace until end of turn.

The engine says it looks for: `artifacts`, `saboteur`, `has:artifact+creature`, `graveyard-ability`, `recursion`, `graveyard-exile`, `reanimation`

**P003a** — for `graveyard-exile` the engine would bring:
**Woe Strider** {2}{B} — Creature — Horror 3/2
> When this creature enters, create a 0/1 white Goat creature token.
> Sacrifice another creature: Scry 1.
> Escape—{3}{B}{B}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
> This creature escapes with two +1/+1 counters on it.

**P003b** — for `graveyard-exile` the engine would bring:
**Underworld Charger** {2}{B} — Creature — Nightmare Horse 3/3
> This creature can't block.
> Escape—{4}{B}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
> This creature escapes with two +1/+1 counters on it.

**P003c** — for `graveyard-ability` the engine would bring:
**Mutant Surveyor** {2}{B} — Creature — Mutant Scout 2/3
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {2}: This creature gets +1/+1 until end of turn.
> Max speed — {3}, Exile this card from your graveyard: Draw a card.

**P003d** — for `graveyard-ability` the engine would bring:
**Sanitarium Skeleton** {B} — Creature — Skeleton 1/2
> {2}{B}: Return this card from your graveyard to your hand.

**P003e** — for `saboteur` the engine would bring:
**Chilling Apparition** {2}{B} — Creature — Spirit 1/1
> {B}: Regenerate this creature.
> Whenever this creature deals combat damage to a player, that player discards a card.

**P003f** — for `saboteur` the engine would bring:
**Abyssal Specter** {2}{B}{B} — Creature — Specter 2/3
> Flying
> Whenever this creature deals damage to a player, that player discards a card.

---

### C004
**Thought-Knot Seer** {3}{C} — Creature — Eldrazi 4/4
> ({C} represents colorless mana.)
> When this creature enters, target opponent reveals their hand. You choose a nonland card from it and exile that card.
> When this creature leaves the battlefield, target opponent draws a card.

The engine says it looks for: `colorless-mana`

**P004a** — for `colorless-mana` the engine would bring:
**Carrier Thrall** {1}{B} — Creature — Vampire 2/1
> When this creature dies, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."

**P004b** — for `colorless-mana` the engine would bring:
**Bag End Banquet** {6} — Artifact
> When this artifact enters, create three Food tokens.
> {T}: Add {C} for each Food you control.

---

### C005
**Long Feng, Grand Secretariat** {1}{B/G}{B/G} — Legendary Creature — Human Advisor 2/3
> Whenever another creature you control or a land you control is put into a graveyard from the battlefield, put a +1/+1 counter on target creature you control.

The engine says it looks for: `lands-in-graveyard`

**P005a** — for `lands-in-graveyard` the engine would bring:
**Silvan Reveler** {2}{G}{U} — Creature — Elf Citizen 3/2
> When this creature enters, draw a card, then discard a card. If you discard a land card this way, put it from your graveyard onto the battlefield tapped.
> Landfall — Whenever a land you control enters, you may pay {1}{G}{U}. If you do, return this card from your graveyard to your hand.

**P005b** — for `lands-in-graveyard` the engine would bring:
**Harrow** {2}{G} — Instant
> As an additional cost to cast this spell, sacrifice a land.
> Search your library for up to two basic land cards, put them onto the battlefield, then shuffle.

---

### C006
**Family's Favor** {2}{G} — Enchantment
> Whenever you attack, put a shield counter on target attacking creature. Until end of turn, it gains "Whenever this creature deals combat damage to a player, remove a shield counter from it. If you do, draw a card." (If a creature with a shield counter on it would be dealt damage or destroyed, remove a shield counter from it instead.)

The engine says it looks for: `evasion-granting`, `fliers`, `attackers`

**P006a** — for `attackers` the engine would bring:
**Scurrid Colony** {1}{G} — Creature — Squirrel 2/2
> Reach
> This creature gets +2/+2 as long as you control eight or more lands.

**P006b** — for `attackers` the engine would bring:
**Horned Kavu** {R}{G} — Creature — Kavu 3/4
> When this creature enters, return a red or green creature you control to its owner's hand.

**P006c** — for `fliers` the engine would bring:
**Rune-Cervin Rider** {3}{W} — Creature — Elf Knight 2/2
> Flying
> {G/W}{G/W}: This creature gets +1/+1 until end of turn.

**P006d** — for `fliers` the engine would bring:
**Rooftop Percher** {5} — Creature — Shapeshifter 3/3
> Changeling (This card is every creature type.)
> Flying
> When this creature enters, exile up to two target cards from graveyards. You gain 3 life.

**P006e** — for `evasion-granting` the engine would bring:
**Korozda Guildmage** {B}{G} — Creature — Elf Shaman 2/2
> {1}{B}{G}: Target creature gets +1/+1 and gains intimidate until end of turn. (It can't be blocked except by artifact creatures and/or creatures that share a color with it.)
> {2}{B}{G}, Sacrifice a nontoken creature: Create X 1/1 green Saproling creature tokens, where X is the sacrificed creature's toughness.

**P006f** — for `evasion-granting` the engine would bring:
**Gilded Pinions** {2} — Artifact — Equipment
> When this Equipment enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Equipped creature has flying.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C007
**Sangrophage** {B}{B} — Creature — Zombie 3/3
> At the beginning of your upkeep, tap this creature unless you pay 2 life.

The engine says it looks for: `lifegain`

**P007a** — for `lifegain` the engine would bring:
**Scream Puff** {4}{B} — Creature — Horror 4/5
> Deathtouch
> Whenever this creature deals combat damage to a player, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P007b** — for `lifegain` the engine would bring:
**Smiting Helix** {3}{B} — Sorcery
> Smiting Helix deals 3 damage to any target and you gain 3 life.
> Flashback {R}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C008
**Chancellor of Tales** {3}{U} — Creature — Faerie Advisor 2/3
> Flying
> Whenever you cast an Adventure spell, you may copy it. You may choose new targets for the copy.

The engine says it looks for: `adventure`

**P008a** — for `adventure` the engine would bring:
**Threadbind Clique // Rip the Seams** {3}{U} // {2}{W} — Creature — Faerie // Instant — Adventure 3/3
> Flying // Destroy target tapped creature. (Then exile this card. You may cast the creature later from exile.)

**P008b** — for `adventure` the engine would bring:
**Bilbo Baggins, Burglar // Take a Glance** {2}{U} // {U} — Legendary Creature — Halfling Rogue // Sorcery — Adventure 2/1
> When Bilbo Baggins enters, draw a card. // Scry 2. (Then exile this card. You may cast the creature later from exile.)

---

### C009
**Glasswing Grace // Age-Graced Chapel** {3}{W/B}{W/B} — Enchantment — Aura // Land
> Enchant creature
> Enchanted creature gets +2/+2 and has flying and lifelink. // This land enters tapped.
> {T}: Add {W} or {B}.

The engine says it looks for: `saboteur`

**P009a** — for `saboteur` the engine would bring:
**Prying Blade** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature deals combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P009b** — for `saboteur` the engine would bring:
**Demon of Loathing** {5}{B}{B} — Creature — Demon 7/7
> Flying, trample
> Whenever this creature deals combat damage to a player, that player sacrifices a creature of their choice.

---

### C010
**Kiora's Follower** {G}{U} — Creature — Merfolk 2/2
> {T}: Untap another target permanent.

The engine says it looks for: `tap-ability`

**P010a** — for `tap-ability` the engine would bring:
**Poison Dart Frog** {1}{G} — Creature — Frog 1/1
> Reach
> {T}: Add one mana of any color.
> {2}: This creature gains deathtouch until end of turn.

**P010b** — for `tap-ability` the engine would bring:
**Hungry Megasloth** {2}{G} — Creature — Sloth Beast 3/3
> Reach (This creature can block creatures with flying.)
> {2}, {T}: Put a +1/+1 counter on this creature.

---

### C011
**Soaring Lightbringer** {4}{W} — Enchantment Creature — Bird Glimmer 4/5
> Flying
> Other enchantment creatures you control have flying.
> Whenever you attack a player, create a 1/1 white Glimmer enchantment creature token that's tapped and attacking that player.

The engine says it looks for: `has:enchantment+creature`, `attackers`

**P011a** — for `has:enchantment+creature` the engine would bring:
**Kestia, the Cultivator** {1}{G}{W}{U} — Legendary Enchantment Creature — Nymph 4/4
> Bestow {3}{G}{W}{U} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
> Enchanted creature gets +4/+4.
> Whenever an enchanted creature or enchantment creature you control attacks, draw a card.

**P011b** — for `has:enchantment+creature` the engine would bring:
**Drogskol Infantry // Drogskol Armaments** {1}{W} — Creature — Spirit Soldier // Enchantment — Aura 2/2
> Disturb {3}{W} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Enchanted creature gets +2/+2.
> If Drogskol Armaments would be put into a graveyard from anywhere, exile it instead.

**P011c** — for `attackers` the engine would bring:
**Lorehold Apprentice** {R}{W} — Creature — Human Cleric 2/2
> Magecraft — Whenever you cast or copy an instant or sorcery spell, until end of turn, Spirit creatures you control gain "{T}: This creature deals 1 damage to each opponent."

**P011d** — for `attackers` the engine would bring:
**Usher of the Fallen** {W} — Creature — Spirit Warrior 2/1
> Boast — {1}{W}: Create a 1/1 white Human Warrior creature token. (Activate only if this creature attacked this turn and only once each turn.)

---

### C012
**Hermes, Overseer of Elpis** {3}{U} — Legendary Creature — Elder Wizard 2/4
> Whenever you cast a noncreature spell, create a 1/1 blue Bird creature token with flying and vigilance.
> Whenever you attack with one or more Birds, scry 2.

The engine says it looks for: `tribe-bird`, `noncreature`, `attackers`

**P012a** — for `attackers` the engine would bring:
**Scuttling Sentinel** {1}{G/U}{G/U} — Creature — Crab Elf 3/2
> Flash
> Vigilance
> When this creature enters, put a +1/+1 counter on another target creature you control. Until end of turn, that creature becomes a blue Crab in addition to its other types and gains hexproof. (It can't be the target of spells or abilities your opponents control.)

**P012b** — for `attackers` the engine would bring:
**Flaring Cinder** {1}{U/R}{U/R} — Creature — Elemental Sorcerer 3/2
> When this creature enters and whenever you cast a spell with mana value 4 or greater, you may discard a card. If you do, draw a card.

**P012c** — for `noncreature` the engine would bring:
**Ill-Timed Explosion** {2}{U}{R} — Sorcery
> Draw two cards. Then you may discard two cards. When you do, Ill-Timed Explosion deals X damage to each creature, where X is the greatest mana value among cards discarded this way.

**P012d** — for `noncreature` the engine would bring:
**Tamiyo Meets the Story Circle** {1}{U} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Until your next turn, whenever a creature attacks you or a planeswalker you control, it gets -2/-0 until end of turn.
> II — Discard any number of cards, then investigate twice for each card discarded this way.
> III — Shuffle up to three target cards from your graveyard into your library.

**P012e** — for `tribe-bird` the engine would bring:
**Talon Trooper** {1}{W}{U} — Creature — Bird Scout 2/3
> Flying

**P012f** — for `tribe-bird` the engine would bring:
**Thrummingbird** {1}{U} — Creature — Phyrexian Bird Horror 1/1
> Flying
> Whenever this creature deals combat damage to a player, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C013
**Lazav, the Multifarious** {U}{B} — Legendary Creature — Shapeshifter 1/3
> When Lazav enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {X}: Lazav becomes a copy of target creature card in your graveyard with mana value X, except its name is Lazav, the Multifarious, it's legendary in addition to its other types, and it has this ability.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P013a** — for `discard` the engine would bring:
**Trespasser il-Vec** {2}{B} — Creature — Human Rogue 3/1
> Discard a card: This creature gains shadow until end of turn. (It can block or be blocked by only creatures with shadow.)

**P013b** — for `discard` the engine would bring:
**Wesley Crusher, Starfleet Cadet** {2}{U}{U} — Legendary Creature — Human Officer 2/2
> Flash
> When Wesley Crusher enters, choose two —
> • Counter target noncreature spell unless its controller pays {2}.
> • Return target creature with mana value 2 or less to its owner's hand.
> • Target creature can't be blocked this turn.
> • Target player draws two cards, then discards two cards.

**P013c** — for `mill` the engine would bring:
**Space-Time Anomaly** {2}{W}{U} — Sorcery
> Target player mills cards equal to your life total.

**P013d** — for `mill` the engine would bring:
**Pilfered Plans** {1}{U}{B} — Sorcery
> Target player mills two cards. Draw two cards.

**P013e** — for `graveyard` the engine would bring:
**Magus of the Chains** {1}{B} — Creature — Human Wizard 2/2
> If a player would draw a card except the first one they draw in each of their draw steps, that player discards a card instead. If the player discards a card this way, they draw a card. If the player doesn't discard a card this way, they mill a card.

**P013f** — for `graveyard` the engine would bring:
**Flotsam // Jetsam** {1}{G/U} // {4}{U/B}{U/B} — Instant // Sorcery
> Mill three cards. Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.") // Each opponent mills three cards, then you may cast a spell from each opponent's graveyard without paying its mana cost. If a spell cast this way would be put into a graveyard, exile it instead.

---

### C014
**Kylox, Visionary Inventor** {5}{U}{R} — Legendary Creature — Lizard Artificer 4/4
> Menace, ward {2}, haste
> Whenever Kylox attacks, sacrifice any number of other creatures, then exile the top X cards of your library, where X is their total power. You may cast any number of instant and/or sorcery spells from among the exiled cards without paying their mana costs.

The engine says it looks for: `tokens`, `spells`

**P014a** — for `spells` the engine would bring:
**Flame-Blessed Bolt** {R} — Instant
> Flame-Blessed Bolt deals 2 damage to target creature or planeswalker. If that creature or planeswalker would die this turn, exile it instead.

**P014b** — for `spells` the engine would bring:
**Make Mischief** {2}{R} — Sorcery
> Make Mischief deals 1 damage to any target. Create a 1/1 red Devil creature token. It has "When this token dies, it deals 1 damage to any target."

**P014c** — for `tokens` the engine would bring:
**Minn, Wily Illusionist** {1}{U}{U} — Legendary Creature — Gnome Wizard 1/3
> Whenever you draw your second card each turn, create a 1/1 blue Illusion creature token with "This token gets +1/+0 for each other Illusion you control."
> Whenever an Illusion you control dies, you may put a permanent card with mana value less than or equal to that creature's power from your hand onto the battlefield.

**P014d** — for `tokens` the engine would bring:
**Goblin-town Flunkies** {1}{R} — Creature — Goblin Soldier 1/1
> Haste
> When this creature enters, amass Goblins 1. (Put a +1/+1 counter on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

---

### C015
**Marchesa, Dealer of Death** {U}{B}{R} — Legendary Creature — Human Rogue 3/4
> Whenever you commit a crime, you may pay {1}. If you do, look at the top two cards of your library. Put one of them into your hand and the other into your graveyard. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

The engine says it looks for: `targets-opponent`, `fixing`

**P015a** — for `targets-opponent` the engine would bring:
**General's Enforcer** {W}{B} — Creature — Human Soldier 2/3
> Legendary Humans you control have indestructible.
> {2}{W}{B}: Exile target card from a graveyard. If it was a creature card, create a 1/1 white Human Soldier creature token.

**P015b** — for `targets-opponent` the engine would bring:
**Draugr Thought-Thief** {2}{U} — Creature — Zombie Rogue 3/2
> When this creature enters, look at the top card of target player's library. You may put that card into their graveyard.

**P015c** — for `fixing` the engine would bring:
**Perception Bobblehead** {3} — Artifact — Bobblehead
> {T}: Add one mana of any color.
> {3}, {T}: Look at the top X cards of your library, where X is the number of Bobbleheads you control. You may cast a spell with mana value 3 or less from among them without paying its mana cost. Put the rest on the bottom of your library in a random order.

**P015d** — for `fixing` the engine would bring:
**Energy Refractor** {2} — Artifact
> When this artifact enters, draw a card.
> {2}: Add one mana of any color.

---

### C016
**Etched Slith** {1}{B} — Artifact Creature — Phyrexian Slith 1/1
> Menace
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it. When you do, you may remove a counter from another target permanent or opponent.

The engine says it looks for: `evasion-granting`

**P016a** — for `evasion-granting` the engine would bring:
**Suspicious Bookcase** {2} — Artifact Creature — Wall 0/4
> Defender
> {3}, {T}: Target creature can't be blocked this turn.

**P016b** — for `evasion-granting` the engine would bring:
**Cloak of the Bat** {2} — Artifact — Equipment
> Equipped creature has flying and haste.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C017
**Speed, Young Avenger** {1}{R} — Legendary Creature — Mutant Hero 2/2
> Haste
> Whenever you cast a noncreature spell, you may pay {1}. When you do, target creature with haste can't be blocked this turn except by creatures with haste.

The engine says it looks for: `saboteur`, `noncreature`, `haste`

**P017a** — for `haste` the engine would bring:
**Spike Jester** {B}{R} — Creature — Goblin Warrior 3/1
> Haste

**P017b** — for `haste` the engine would bring:
**Jack of Hearts, Volatile Hero** {1}{R}{R} — Legendary Creature — Alien Human Hero 2/2
> Flying, haste
> When Jack of Hearts dies, he deals damage equal to his power to each creature.
> Power-up — {4}{R}{R}: Discard your hand, then draw three cards. Put two +1/+1 counters on Jack of Hearts. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

**P017c** — for `saboteur` the engine would bring:
**Grotag Night-Runner** {2}{R} — Creature — Goblin Rogue 2/3
> Whenever this creature deals combat damage to a player, exile the top card of your library. You may play that card this turn.

**P017d** — for `saboteur` the engine would bring:
**Goldvein Pick** {2} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Whenever equipped creature deals combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P017e** — for `noncreature` the engine would bring:
**Kolaghan's Command** {1}{B}{R} — Instant
> Choose two —
> • Return target creature card from your graveyard to your hand.
> • Target player discards a card.
> • Destroy target artifact.
> • Kolaghan's Command deals 2 damage to any target.

**P017f** — for `noncreature` the engine would bring:
**Destructive Force** {5}{R}{R} — Sorcery
> Each player sacrifices five lands of their choice. Destructive Force deals 5 damage to each creature.

---

### C018
**Kirol, History Buff // Pack a Punch** {R}{W} // {1}{R}{W} — Legendary Creature — Vampire Cleric // Sorcery 2/3
> Whenever one or more cards leave your graveyard, Kirol becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Mill a card. Put two +1/+1 counters on target creature. It gains trample until end of turn.

The engine says it looks for: `graveyard`, `graveyard-ability`, `recursion`, `graveyard-exile`, `reanimation`

**P018a** — for `graveyard-exile` the engine would bring:
**Stonerise Spirit** {1}{W} — Creature — Spirit Bird 1/2
> Flying
> {4}, Exile a card from your graveyard: Target creature gains flying until end of turn.

**P018b** — for `graveyard-exile` the engine would bring:
**Quintorius, Loremaster** {3}{R}{W} — Legendary Creature — Elephant Cleric 3/5
> Vigilance
> At the beginning of your end step, exile target noncreature, nonland card from your graveyard. Create a 3/2 red and white Spirit creature token.
> {1}{R}{W}, {T}, Sacrifice a Spirit: Choose target card exiled with Quintorius. You may cast that card this turn without paying its mana cost. If that spell would be put into a graveyard, put it on the bottom of its owner's library instead.

**P018c** — for `graveyard-ability` the engine would bring:
**Trustworthy Scout** {1}{W} — Creature — Human Scout 2/2
> {1}{W}, Exile this card from your graveyard: Search your library for a card named Trustworthy Scout, reveal it, put it into your hand, then shuffle.

**P018d** — for `graveyard-ability` the engine would bring:
**Tasha Yar, Out of Time** {1}{R} — Legendary Creature — Human Officer 2/1
> Haste
> When Tasha Yar dies, exile the top card of your library. Until the end of your next turn, you may play that card.
> {2}{R}, Exile this card from your graveyard: Create a token that's a copy of this card. Sacrifice it at the beginning of the next end step. Activate only as a sorcery.

**P018e** — for `graveyard` the engine would bring:
**Fatehold Chronologist // Peer Review** {1}{W/U} // {2}{W/U} — Creature — Bird Wizard // Sorcery 1/2
> Flying
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Create a 2/2 colorless Wizard Soldier creature token named Cadet. Surveil 1.

**P018f** — for `graveyard` the engine would bring:
**Mog, Moogle Warrior** {1}{R}{W} — Legendary Creature — Moogle Warrior 1/2
> Lifelink
> Dance — At the beginning of your end step, each player may discard a card. Each player who discarded a card this way draws a card. If a creature card was discarded this way, you create a 1/2 white Moogle creature token with lifelink. Then if a noncreature card was discarded this way, put a +1/+1 counter on each Moogle you control.

---

### C019
**Vampiric Rites** {B} — Enchantment
> {1}{B}, Sacrifice a creature: You gain 1 life and draw a card.

The engine says it looks for: `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`

**P019a** — for `sacrifice-fodder` the engine would bring:
**Accursed Marauder** {1}{B} — Creature — Zombie Warrior 2/1
> When this creature enters, each player sacrifices a nontoken creature of their choice.

**P019b** — for `sacrifice-fodder` the engine would bring:
**Bone-Cairn Butcher** {1}{R}{W}{B} — Creature — Demon 4/4
> Mobilize 2 (Whenever this creature attacks, create two tapped and attacking 1/1 red Warrior creature tokens. Sacrifice them at the beginning of the next end step.)
> Attacking tokens you control have deathtouch.

**P019c** — for `tokens` the engine would bring:
**Oath of the Grey Host** {3}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — You and target opponent each create a Food token.
> II — Each opponent loses 3 life. Create a Treasure token.
> III — Create three tapped 1/1 white Spirit creature tokens with flying.

**P019d** — for `tokens` the engine would bring:
**Twilight Diviner** {2}{B} — Creature — Elf Cleric 3/3
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> Whenever one or more other creatures you control enter, if they entered or were cast from a graveyard, create a token that's a copy of one of them. This ability triggers only once each turn.

**P019e** — for `death-trigger` the engine would bring:
**Sprouting Thrinax** {B}{R}{G} — Creature — Lizard 3/3
> When this creature dies, create three 1/1 green Saproling creature tokens.

**P019f** — for `death-trigger` the engine would bring:
**Innocuous Rat** {1}{B} — Creature — Rat 1/1
> When this creature dies, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

---

### C020
**Hellkite Hatchling** {2}{R}{G} — Creature — Dragon 2/2
> Devour 1 (As this creature enters, you may sacrifice any number of creatures. It enters with that many +1/+1 counters on it.)
> This creature has flying and trample if it devoured a creature.

The engine says it looks for: `tokens`, `death-trigger`

**P020a** — for `tokens` the engine would bring:
**Kyoshi Battle Fan** {2} — Artifact — Equipment
> When this Equipment enters, create a 1/1 white Ally creature token, then attach this Equipment to it.
> Equipped creature gets +1/+0.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P020b** — for `tokens` the engine would bring:
**Lorehold Excavation** {R}{W} — Enchantment
> At the beginning of your end step, mill a card. If a land card was milled this way, you gain 1 life. Otherwise, this enchantment deals 1 damage to each opponent. (To mill a card, put the top card of your library into your graveyard.)
> {5}, Exile a creature card from your graveyard: Create a tapped 3/2 red and white Spirit creature token.

**P020c** — for `death-trigger` the engine would bring:
**Steampath Charger** {1}{R} — Creature — Lizard Warlock 2/1
> Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
> When this creature dies, it deals 1 damage to target player.

**P020d** — for `death-trigger` the engine would bring:
**Hunting Moa** {2}{G} — Creature — Bird Beast 3/2
> Echo {2}{G} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
> When this creature enters or dies, put a +1/+1 counter on target creature.

---

### C121
**Rescue from the Underworld** {4}{B} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Choose target creature card in your graveyard. Return that card and the sacrificed card to the battlefield under your control at the beginning of your next upkeep. Exile Rescue from the Underworld.

The engine says it looks for: `etb`, `death-trigger`, `tokens`, `mill`, `sacrifice-fodder`, `death-payoff`

**P121a** — for `etb` the engine would bring:
**Wakedancer** {2}{B} — Creature — Human Shaman 2/2
> Morbid — When this creature enters, if a creature died this turn, create a 2/2 black Zombie creature token.

**P121b** — for `etb` the engine would bring:
**Mindleech Ghoul** {1}{B} — Creature — Zombie 2/2
> Exploit (When this creature enters, you may sacrifice a creature.)
> When this creature exploits a creature, each opponent exiles a card from their hand.

**P121c** — for `death-trigger` the engine would bring:
**Earth Village Ruffians** {2}{B/G} — Creature — Human Soldier Rogue 3/1
> When this creature dies, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

**P121d** — for `death-trigger` the engine would bring:
**Hornet Harasser** {2}{B}{B} — Creature — Goblin Shaman 2/2
> When this creature dies, target creature gets -2/-2 until end of turn.

**P121e** — for `death-payoff` the engine would bring:
**Grave Pact** {1}{B}{B}{B} — Enchantment
> Whenever a creature you control dies, each other player sacrifices a creature of their choice.

**P121f** — for `death-payoff` the engine would bring:
**Pirate Peddlers** {2}{B} — Creature — Human Pirate 2/2
> Deathtouch
> Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.

---

### C122
**Kenrith, the Returned King** {4}{W} — Legendary Creature — Human Noble 5/5
> {R}: All creatures gain trample and haste until end of turn.
> {1}{G}: Put a +1/+1 counter on target creature.
> {2}{W}: Target player gains 5 life.
> {3}{U}: Target player draws a card.
> {4}{B}: Put target creature card from a graveyard onto the battlefield under its owner's control.

The engine says it looks for: `five-color`

**P122a** — for `five-color` the engine would bring:
**Opaline Unicorn** {3} — Artifact Creature — Unicorn 1/2
> {T}: Add one mana of any color.

**P122b** — for `five-color` the engine would bring:
**Pili-Pala** {2} — Artifact Creature — Scarecrow 1/1
> Flying
> {2}, {Q}: Add one mana of any color. ({Q} is the untap symbol.)

---

### C123
**Oni-Cult Anvil** {B}{R} — Artifact
> Whenever one or more artifacts you control leave the battlefield during your turn, create a 1/1 colorless Construct artifact creature token. This ability triggers only once each turn.
> {T}, Sacrifice an artifact: This artifact deals 1 damage to each opponent. You gain 1 life.

The engine says it looks for: `artifacts`, `has:card+treasure|food|clues`

**P123a** — for `artifacts` the engine would bring:
**Scrapwork Rager** {4} — Artifact Creature — Phyrexian Horror 2/2
> When this creature enters, you draw a card and you lose 1 life.
> Unearth {3}{B} ({3}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P123b** — for `artifacts` the engine would bring:
**Vraska, Betrayal's Sting** {4}{B}{B/P} — Legendary Planeswalker — Vraska
> Compleated ({B/P} can be paid with {B} or 2 life. If life was paid, this planeswalker enters with two fewer loyalty counters.)
> 0: You draw a card and lose 1 life. Proliferate.
> −2: Target creature becomes a Treasure artifact with "{T}, Sacrifice this artifact: Add one mana of any color" and loses all other card types and abilities.
> −9: If target player has fewer than nine poison counters, they get a number of poison counters equal to the difference.

**P123c** — for `has:card+treasure|food|clues` the engine would bring:
**Riveteers Requisitioner** {1}{R} — Creature — Lizard Rogue 3/1
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Blitz {2}{R} (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)

**P123d** — for `has:card+treasure|food|clues` the engine would bring:
**Elemental Masterpiece** {5}{U}{R} — Sorcery
> Create two 4/4 blue and red Elemental creature tokens.
> {U/R}{U/R}, Discard this card: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C124
**Captain America, Living Legend** {1}{W}{U} — Legendary Creature — Human Soldier Hero 3/4
> Vigilance
> Whenever a creature you control becomes tapped during your turn, if it's the first time that creature has become tapped this turn, untap it.

The engine says it looks for: `tap-ability`, `vehicles`

**P124a** — for `vehicles` the engine would bring:
**Night Scythe** {3} — Artifact — Vehicle 3/1
> Flying
> Invasion Beams — When this Vehicle enters, create a 2/2 black Necron Warrior artifact creature token.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P124b** — for `vehicles` the engine would bring:
**Raiders' Karve** {3} — Artifact — Vehicle 4/4
> Whenever this Vehicle attacks, look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P124c** — for `tap-ability` the engine would bring:
**Bant Battlemage** {2}{W} — Creature — Human Wizard 2/2
> {G}, {T}: Target creature gains trample until end of turn.
> {U}, {T}: Target creature gains flying until end of turn.

**P124d** — for `tap-ability` the engine would bring:
**Streambed Aquitects** {1}{U}{U} — Creature — Merfolk Scout 2/3
> {T}: Target Merfolk creature gets +1/+1 and gains islandwalk until end of turn. (It can't be blocked as long as defending player controls an Island.)
> {T}: Target land becomes an Island until end of turn.

---

### C125
**Frodo, Adventurous Hobbit** {W}{B} — Legendary Creature — Halfling Scout 1/3
> Partner with Sam, Loyal Attendant
> Vigilance
> Whenever Frodo attacks, if you gained 3 or more life this turn, the Ring tempts you. Then if Frodo is your Ring-bearer and the Ring has tempted you two or more times this game, draw a card.

The engine says it looks for: `lifegain`, `card:Sam,_Loyal_Attendant`, `ring`

**P125a** — for `lifegain` the engine would bring:
**Spirit Loop** {1}{W} — Enchantment — Aura
> Enchant creature you control
> Whenever enchanted creature deals damage, you gain that much life.
> When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

**P125b** — for `lifegain` the engine would bring:
**Ghastly Gloomhunter** {1}{B} — Creature — Zombie Bat 1/1
> Kicker {3}{B} (You may pay an additional {3}{B} as you cast this spell.)
> Flying, lifelink
> If this creature was kicked, it enters with two +1/+1 counters on it.

**P125c** — for `card:Sam,_Loyal_Attendant` the engine would bring:
**Sam, Loyal Attendant** {1}{G}{W} — Legendary Creature — Halfling Peasant 2/4
> Partner with Frodo, Adventurous Hobbit (When this creature enters, target player may put Frodo into their hand from their library, then shuffle.)
> At the beginning of combat on your turn, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Activated abilities of Foods you control cost {1} less to activate.

**P125e** — for `ring` the engine would bring:
**Slip On the Ring** {1}{W} — Instant
> Exile target creature you own, then return it to the battlefield under your control. The Ring tempts you.

**P125f** — for `ring` the engine would bring:
**Samwise the Stouthearted** {1}{W} — Legendary Creature — Halfling Peasant 2/1
> Flash
> When Samwise enters, choose up to one target permanent card in your graveyard that was put there from the battlefield this turn. Return it to your hand. Then the Ring tempts you.

---

### C126
**Chrome Dome** {2} — Artifact Creature — Robot Ninja 1/3
> Other artifact creatures you control get +1/+0.
> {5}: Create a token that's a copy of another target artifact you control. That token gains haste. Sacrifice it at the beginning of the next end step.

The engine says it looks for: `artifacts`, `has:artifact+creature`

**P126a** — for `has:artifact+creature` the engine would bring:
**Smelted Chargebug** {1}{R} — Artifact Creature — Insect 1/3
> Menace
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}. If you do, another target attacking creature gets +1/+0 and gains menace until end of turn.

**P126b** — for `has:artifact+creature` the engine would bring:
**Mage Tower Referee** {2} — Artifact Creature — Construct 2/1
> Whenever you cast a multicolored spell, put a +1/+1 counter on this creature.

**P126c** — for `artifacts` the engine would bring:
**Plundering Pirate** {2}{R} — Creature — Orc Pirate 3/2
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P126d** — for `artifacts` the engine would bring:
**Junkyo Bell** {4} — Artifact
> At the beginning of your upkeep, you may have target creature you control get +X/+X until end of turn, where X is the number of creatures you control. If you do, sacrifice that creature at the beginning of the next end step.

---

### C127
**Shadow the Hedgehog** {B}{B}{R}{R} — Legendary Creature — Hedgehog Mercenary 4/2
> Haste
> Whenever Shadow the Hedgehog or another creature you control with flash or haste dies, draw a card.
> Chaos Control — Each spell you cast has split second if mana from an artifact was spent to cast it. (As long as it's on the stack, players can't cast spells or activate abilities that aren't mana abilities.)

The engine says it looks for: `has:creature+flash`, `has:creature+flash|haste`, `artifacts`, `fixing`

**P127a** — for `fixing` the engine would bring:
**Temur Banner** {3} — Artifact
> {T}: Add {G}, {U}, or {R}.
> {G}{U}{R}, {T}, Sacrifice this artifact: Draw a card.

**P127b** — for `fixing` the engine would bring:
**Stark Industries Executive** {R} — Creature — Human Advisor 1/2
> {2}, {T}: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P127c** — for `artifacts` the engine would bring:
**Panic Spellbomb** {1} — Artifact
> {T}, Sacrifice this artifact: Target creature can't block this turn.
> When this artifact is put into a graveyard from the battlefield, you may pay {R}. If you do, draw a card.

**P127d** — for `artifacts` the engine would bring:
**Dune Mover** {2} — Artifact Creature — Phyrexian Golem 2/1
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

**P127e** — for `has:creature+flash|haste` the engine would bring:
**Whisper Agent** {1}{U/B}{U/B} — Creature — Human Rogue 3/2
> Flash
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P127f** — for `has:creature+flash|haste` the engine would bring:
**Quaketusk Boar** {3}{R}{R} — Creature — Elemental Boar 5/5
> Reach, trample, haste

---

### C128
**Merciless Executioner** {2}{B} — Creature — Orc Warrior 3/1
> When this creature enters, each player sacrifices a creature of their choice.

The engine says it looks for: `tokens`, `death-trigger`

**P128a** — for `death-trigger` the engine would bring:
**Hunted Bonebrute** {2}{B} — Creature — Skeleton Beast 6/2
> Menace
> When this creature enters, target opponent creates two 1/1 white Dog creature tokens.
> When this creature dies, each opponent loses 3 life.
> Disguise {1}{B}

**P128b** — for `death-trigger` the engine would bring:
**Lingering Tormentor** {3}{B} — Creature — Spirit 2/2
> Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P128c** — for `tokens` the engine would bring:
**Baron Bertram Graywater** {2}{W}{B} — Legendary Creature — Vampire Noble 3/4
> Whenever one or more tokens you control enter, create a 1/1 black Vampire Rogue creature token with lifelink. This ability triggers only once each turn.
> {1}{B}, Sacrifice another creature or artifact: Draw a card.

**P128d** — for `tokens` the engine would bring:
**Ponyback Brigade** {3}{R}{W}{B} — Creature — Goblin Warrior 2/2
> When this creature enters or is turned face up, create three 1/1 red Goblin creature tokens.
> Morph {2}{R}{W}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

---

### C129
**Festival of Embers** {4}{R} — Enchantment
> During your turn, you may cast instant and sorcery spells from your graveyard by paying 1 life in addition to their other costs.
> If a card or token would be put into your graveyard from anywhere, exile it instead.
> {1}{R}: Sacrifice this enchantment.

The engine says it looks for: `spells`, `discard`, `mill`

**P129a** — for `spells` the engine would bring:
**Scorching Spear** {R} — Sorcery
> Scorching Spear deals 1 damage to any target.

**P129b** — for `spells` the engine would bring:
**Goblin War Party** {3}{R} — Sorcery
> Choose one —
> • Create three 1/1 red Goblin creature tokens.
> • Creatures you control get +1/+1 and gain haste until end of turn.
> Entwine {2}{R} (Choose both if you pay the entwine cost.)

**P129c** — for `discard` the engine would bring:
**Hallway Heckler // Vicious Verse** {2}{R} // {B/R} — Creature — Elemental Sorcerer // Sorcery 2/3
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> {T}, Discard a card: Draw a card. // Vicious Verse deals 1 damage to target opponent.

**P129d** — for `discard` the engine would bring:
**Maximize Velocity** {R} — Sorcery
> Target creature gets +1/+1 and gains haste until end of turn.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P129e** — for `mill` the engine would bring:
**Millstone** {2} — Artifact
> {2}, {T}: Target player mills two cards.

**P129f** — for `mill` the engine would bring:
**Watcher of the Wayside** {3} — Artifact Creature — Golem 3/2
> When this creature enters, target player mills two cards. You gain 2 life. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

---

### C130
**Kadena, Slinking Sorcerer** {1}{B}{G}{U} — Legendary Creature — Snake Wizard Sorcerer 3/3
> The first face-down creature spell you cast each turn costs {3} less to cast.
> Whenever a face-down creature you control enters, draw a card.

The engine says it looks for: `morph`, `fixing`

**P130a** — for `morph` the engine would bring:
**Basilica Stalker** {5}{B} — Creature — Vampire Detective 3/4
> Flying
> Whenever this creature deals combat damage to a player, you gain 1 life and surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> Disguise {4}{B} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

**P130b** — for `morph` the engine would bring:
**Ebonblade Reaper** {2}{B} — Creature — Human Cleric 1/1
> Whenever this creature attacks, you lose half your life, rounded up.
> Whenever this creature deals combat damage to a player, that player loses half their life, rounded up.
> Morph {3}{B}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P130c** — for `fixing` the engine would bring:
**Mana Geode** {3} — Artifact
> When this artifact enters, scry 1.
> {T}: Add one mana of any color.

**P130d** — for `fixing` the engine would bring:
**Darkwater Egg** {1} — Artifact
> {2}, {T}, Sacrifice this artifact: Add {U}{B}. Draw a card. (Activate only as an instant.)

---

### C131
**Carnivorous Cultivator // Enroot** {1}{G} // {G} — Creature — Elf Warlock // Sorcery 2/3
> Deathtouch
> This creature enters prepared.
> Whenever this creature deals combat damage to a player, return target land card from your graveyard to your hand. // Search your library for a land card, put it into your graveyard, then shuffle.

The engine says it looks for: `evasion-granting`, `lands-in-graveyard`, `mill`, `discard`

**P131a** — for `lands-in-graveyard` the engine would bring:
**Soul of Windgrace** {1}{B}{R}{G} — Legendary Creature — Cat Avatar 5/4
> Whenever Soul of Windgrace enters or attacks, you may put a land card from a graveyard onto the battlefield tapped under your control.
> {G}, Discard a land card: You gain 3 life.
> {1}{R}, Discard a land card: Draw a card.
> {2}{B}, Discard a land card: Soul of Windgrace gains indestructible until end of turn. Tap it.

**P131b** — for `lands-in-graveyard` the engine would bring:
**Harrow** {2}{G} — Instant
> As an additional cost to cast this spell, sacrifice a land.
> Search your library for up to two basic land cards, put them onto the battlefield, then shuffle.

**P131c** — for `mill` the engine would bring:
**Flotsam // Jetsam** {1}{G/U} // {4}{U/B}{U/B} — Instant // Sorcery
> Mill three cards. Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.") // Each opponent mills three cards, then you may cast a spell from each opponent's graveyard without paying its mana cost. If a spell cast this way would be put into a graveyard, exile it instead.

**P131d** — for `mill` the engine would bring:
**Skola Grovedancer** {1}{G} — Enchantment Creature — Satyr Druid 2/2
> Whenever a land card is put into your graveyard from anywhere, you gain 1 life.
> {2}{G}: Mill a card. (Put the top card of your library into your graveyard.)

**P131e** — for `discard` the engine would bring:
**Deepwood Drummer** {1}{G} — Creature — Human Spellshaper 1/1
> {G}, {T}, Discard a card: Target creature gets +2/+2 until end of turn.

**P131f** — for `discard` the engine would bring:
**Field Trip** {2}{G} — Sorcery
> Search your library for a basic Forest card, put that card onto the battlefield tapped, then shuffle.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

---

### C132
**Voidwing Hybrid** {U}{B} — Creature — Phyrexian Bat 2/1
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When you proliferate, return this card from your graveyard to your hand.

The engine says it looks for: `proliferate`, `counters`, `discard`, `mill`, `poison`, `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker`

**P132a** — for `proliferate` the engine would bring:
**Vexing Radgull** {1}{U} — Creature — Bird Mutant 1/2
> Flying
> Whenever this creature deals combat damage to a player, that player gets two rad counters if they don't have any rad counters. Otherwise, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P132b** — for `proliferate` the engine would bring:
**Tam, the Possibility** {1}{G}{U} — Legendary Creature — Gorgon Wizard 2/4
> Planeswalker spells you cast cost {1} less to cast.
> {W}{U}{B}{R}{G}, {T}: Proliferate X times, where X is the number of planeswalker types among planeswalkers you control. (To proliferate, choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P132c** — for `poison` the engine would bring:
**Blightbelly Rat** {1}{B} — Creature — Phyrexian Rat 2/2
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P132d** — for `poison` the engine would bring:
**Necropede** {2} — Artifact Creature — Phyrexian Insect 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, you may put a -1/-1 counter on target creature.

**P132e** — for `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` the engine would bring:
**Empyreal Voyager** {1}{G}{U} — Creature — Vedalken Scout 2/3
> Flying, trample
> Whenever this creature deals combat damage to a player, you get that many {E} (energy counters).

**P132f** — for `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` the engine would bring:
**Boggart Mischief** {2}{B} — Kindred Enchantment — Goblin
> When this enchantment enters, you may blight 1. If you do, create two 1/1 black and red Goblin creature tokens. (To blight 1, put a -1/-1 counter on a creature you control.)
> Whenever a Goblin creature you control dies, each opponent loses 1 life and you gain 1 life.

---

### C133
**Lightfoot Technique** {1}{W} — Instant
> Put a +1/+1 counter on target creature. It gains flying and indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

The engine says it looks for: `saboteur`

**P133a** — for `saboteur` the engine would bring:
**Rith, the Awakener** {3}{R}{G}{W} — Legendary Creature — Dragon 6/6
> Flying
> Whenever Rith deals combat damage to a player, you may pay {2}{G}. If you do, choose a color, then create a 1/1 green Saproling creature token for each permanent of that color.

**P133b** — for `saboteur` the engine would bring:
**Pollenbright Wings** {4}{G}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature has flying.
> Whenever enchanted creature deals combat damage to a player, create that many 1/1 green Saproling creature tokens.

---

### C134
**Lagrella, the Magpie** {G}{W}{U} — Legendary Creature — Human Soldier 2/3
> When Lagrella enters, exile any number of other target creatures controlled by different players until Lagrella leaves the battlefield. When an exiled card enters under your control this way, put two +1/+1 counters on it.

The engine says it looks for: `etb`, `has:creature+etb`, `fixing`

**P134a** — for `fixing` the engine would bring:
**Migratory Greathorn** {3}{G} — Creature — Beast 3/4
> Mutate {2}{G} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
> Whenever this creature mutates, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

**P134b** — for `fixing` the engine would bring:
**Glistening Sphere** {3} — Artifact
> This artifact enters tapped.
> When this artifact enters, proliferate.
> {T}: Add one mana of any color.
> Corrupted — {T}: Add three mana of any one color. Activate only if an opponent has three or more poison counters.

**P134c** — for `has:creature+etb` the engine would bring:
**Glint-Sleeve Artisan** {2}{W} — Creature — Dwarf Artificer 2/2
> Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)

**P134d** — for `has:creature+etb` the engine would bring:
**Scythe Tiger** {G} — Creature — Cat 3/2
> Shroud (This creature can't be the target of spells or abilities.)
> When this creature enters, sacrifice it unless you sacrifice a land.

**P134e** — for `etb` the engine would bring:
**Mesa Cavalier** {2}{W} — Creature — Human Knight 2/1
> Flying
> When this creature enters, you gain 2 life.

**P134f** — for `etb` the engine would bring:
**Quirion Sentinel** {1}{G} — Creature — Elf Druid 2/1
> When this creature enters, add one mana of any color.

---

### C135
**Earthrumbler** {4}{G} — Artifact — Vehicle 7/6
> Vigilance, trample
> Exile an artifact or creature card from your graveyard: This Vehicle becomes an artifact creature until end of turn.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

The engine says it looks for: `graveyard`, `mill`, `discard`

**P135a** — for `mill` the engine would bring:
**Mulch** {1}{G} — Sorcery
> Reveal the top four cards of your library. Put all land cards revealed this way into your hand and the rest into your graveyard.

**P135b** — for `mill` the engine would bring:
**In the Presence of Ages** {2}{G} — Instant
> Reveal the top four cards of your library. You may put a creature card and/or a land card from among them into your hand. Put the rest into your graveyard.

**P135c** — for `discard` the engine would bring:
**Indominus Rex, Alpha** {1}{U/B}{U/B}{G}{G} — Legendary Creature — Dinosaur Mutant 6/6
> As Indominus Rex enters, discard any number of creature cards. It enters with a flying counter on it if a card discarded this way has flying. The same is true for first strike, double strike, deathtouch, hexproof, haste, indestructible, lifelink, menace, reach, trample, and vigilance.
> When Indominus Rex enters, draw a card for each counter on it.

**P135d** — for `discard` the engine would bring:
**Smuggler's Copter** {2} — Artifact — Vehicle 3/3
> Flying
> Whenever this Vehicle attacks or blocks, you may draw a card. If you do, discard a card.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P135e** — for `graveyard` the engine would bring:
**Mindless Automaton** {4} — Artifact Creature — Construct 0/0
> This creature enters with two +1/+1 counters on it.
> {1}, Discard a card: Put a +1/+1 counter on this creature.
> Remove two +1/+1 counters from this creature: Draw a card.

**P135f** — for `graveyard` the engine would bring:
**Tricorder** {1} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Whenever equipped creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C136
**Soratami Mirror-Guard** {3}{U} — Creature — Moonfolk Wizard 3/1
> Flying
> {2}, Return a land you control to its owner's hand: Target creature with power 2 or less can't be blocked this turn.

The engine says it looks for: `has:creature+saboteur+pow<=2`, `has:creature+pow<=2`

**P136a** — for `has:creature+saboteur+pow<=2` the engine would bring:
**Screeching Silcaw** {1}{U} — Creature — Bird 1/2
> Flying
> Metalcraft — Whenever this creature deals combat damage to a player, if you control three or more artifacts, that player mills four cards.

**P136b** — for `has:creature+saboteur+pow<=2` the engine would bring:
**Sea-Dasher Octopus** {1}{U}{U} — Creature — Octopus 2/2
> Mutate {1}{U} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
> Flash
> Whenever this creature deals combat damage to a player, draw a card.

**P136c** — for `has:creature+pow<=2` the engine would bring:
**Patient Instructor** {2}{W/U} — Creature — Human Citizen 2/2
> Vigilance
> When this creature enters, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

**P136d** — for `has:creature+pow<=2` the engine would bring:
**Warden of Evos Isle** {2}{U} — Creature — Bird Wizard 2/2
> Flying
> Creature spells with flying you cast cost {1} less to cast.

---

### C137
**Refute** {1}{U}{U} — Instant
> Counter target spell. Draw a card, then discard a card.

The engine says it looks for: `graveyard-ability`

**P137a** — for `graveyard-ability` the engine would bring:
**Tah-Crop Skirmisher** {1}{U} — Creature — Snake Warrior 2/1
> Embalm {3}{U} ({3}{U}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a white Zombie Snake Warrior with no mana cost. Embalm only as a sorcery.)

**P137b** — for `graveyard-ability` the engine would bring:
**Buried Treasure** {2} — Artifact — Treasure
> {T}, Sacrifice this artifact: Add one mana of any color.
> {5}, Exile this card from your graveyard: Discover 5. Activate only as a sorcery. (Exile cards from the top of your library until you exile a nonland card with mana value 5 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

---

### C138
**Contagious Vorrac** {2}{G} — Creature — Phyrexian Boar Beast 3/3
> When this creature enters, look at the top four cards of your library. You may reveal a land card from among them and put it into your hand. Put the rest on the bottom of your library in a random order. If you didn't put a card into your hand this way, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`, `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker`

**P138a** — for `counters` the engine would bring:
**Marwyn, the Nurturer** {2}{G} — Legendary Creature — Elf Druid 1/1
> Whenever another Elf you control enters, put a +1/+1 counter on Marwyn.
> {T}: Add an amount of {G} equal to Marwyn's power.

**P138b** — for `counters` the engine would bring:
**Sword of Hours** {2} — Artifact — Equipment
> Whenever equipped creature attacks, put a +1/+1 counter on it.
> Whenever equipped creature deals combat damage, roll a d12. If the result is greater than the damage dealt or the result is 12, double the number of +1/+1 counters on that creature.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P138c** — for `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` the engine would bring:
**Rustvine Cultivator** {G} — Creature — Phyrexian Elf Druid 1/2
> {T}: Put an oil counter on this creature.
> {T}, Remove an oil counter from this creature: Untap target land.

**P138d** — for `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` the engine would bring:
**Viridian Corrupter** {1}{G}{G} — Creature — Phyrexian Elf Shaman 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature enters, destroy target artifact.

---

### C139
**Dreamborn Muse** {2}{U}{U} — Creature — Spirit 2/2
> At the beginning of each player's upkeep, that player mills X cards, where X is the number of cards in their hand.

The engine says it looks for: `opp-draw`

**P139a** — for `opp-draw` the engine would bring:
**Struggle for Project Purity** {3}{U} — Enchantment
> As this enchantment enters, choose Brotherhood or Enclave.
> • Brotherhood — At the beginning of your upkeep, each opponent draws a card. You draw a card for each card drawn this way.
> • Enclave — Whenever a player attacks you with one or more creatures, that player gets twice that many rad counters.

**P139b** — for `opp-draw` the engine would bring:
**Oona's Grace** {2}{U} — Instant
> Target player draws a card.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

---

### C140
**Mardu Roughrider** {2}{R}{W}{B} — Creature — Orc Warrior 5/4
> Whenever this creature attacks, target creature can't block this turn.

The engine says it looks for: `saboteur`, `fixing`

**P140a** — for `fixing` the engine would bring:
**Rush of Inspiration // Crackling Falls** {1}{U/R}{U/R} — Instant // Land
> Draw two cards. Then discard a card at random unless you pay {E}{E} (two energy counters). // This land enters tapped.
> {T}: Add {U} or {R}.

**P140b** — for `fixing` the engine would bring:
**Ketria Crystal** {3} — Artifact
> {T}: Add {G}, {U}, or {R}.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P140c** — for `saboteur` the engine would bring:
**Prying Blade** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature deals combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P140d** — for `saboteur` the engine would bring:
**Azra Oddsmaker** {1}{B}{R} — Creature — Azra Warrior 3/3
> At the beginning of combat on your turn, you may discard a card. If you do, choose a creature. Whenever that creature deals combat damage to a player this turn, you draw two cards.

---

### C141
**Marchesa's Smuggler** {U}{R} — Creature — Human Rogue 1/1
> Dethrone (Whenever this creature attacks the player with the most life or tied for most life, put a +1/+1 counter on it.)
> {1}{U}{R}: Target creature you control gains haste until end of turn and can't be blocked this turn.

The engine says it looks for: `saboteur`, `attackers`

**P141a** — for `attackers` the engine would bring:
**Tin Street Hooligan** {1}{R} — Creature — Goblin Rogue 2/1
> When this creature enters, if {G} was spent to cast it, destroy target artifact.

**P141b** — for `attackers` the engine would bring:
**Charging Cinderhorn** {3}{R} — Creature — Elemental Ox 4/2
> Haste
> At the beginning of each player's end step, if no creatures attacked this turn, put a fury counter on this creature. Then this creature deals damage equal to the number of fury counters on it to that player.

**P141c** — for `saboteur` the engine would bring:
**Mistblade Shinobi** {2}{U} — Creature — Human Ninja 1/1
> Ninjutsu {U} ({U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, you may return target creature that player controls to its owner's hand.

**P141d** — for `saboteur` the engine would bring:
**Walker of Secret Ways** {2}{U} — Creature — Human Ninja 1/2
> Ninjutsu {1}{U} ({1}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, look at that player's hand.
> {1}{U}: Return target Ninja you control to its owner's hand. Activate only during your turn.

---

### C142
**Soulflayer** {4}{B}{B} — Creature — Demon 4/4
> Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
> If a creature card with flying was exiled with this creature's delve ability, this creature has flying. The same is true for first strike, double strike, deathtouch, haste, hexproof, indestructible, lifelink, reach, trample, and vigilance.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P142a** — for `mill` the engine would bring:
**Primal Witchstalker** {1}{B}{G} — Creature — Wolf 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill four cards. When you do, return target land card from your graveyard to the battlefield tapped. (To mill four cards, put the top four cards of your library into your graveyard.)

**P142b** — for `mill` the engine would bring:
**Rakshasa's Secret** {2}{B} — Sorcery
> Target opponent discards two cards. You mill two cards.

**P142c** — for `graveyard` the engine would bring:
**Basilica Stalker** {5}{B} — Creature — Vampire Detective 3/4
> Flying
> Whenever this creature deals combat damage to a player, you gain 1 life and surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> Disguise {4}{B} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

**P142d** — for `graveyard` the engine would bring:
**Namazu Trader** {3}{B} — Creature — Fish Citizen 3/4
> When this creature enters, you lose 1 life and create a Treasure token.
> Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P142e** — for `discard` the engine would bring:
**Starting Column** {3} — Artifact
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {T}: Add one mana of any color.
> Max speed — {T}, Sacrifice this artifact: Draw two cards, then discard a card.

**P142f** — for `discard` the engine would bring:
**"Zekes, Acid Rock Fan"** {1}{B}{G}{U} — Legendary Creature — Squid Sorcerer ?/?
> Each sea monster spell you cast has emerge. The emerge cost is equal to its mana cost. (You may cast those spells by sacrificing a creature and paying the emerge cost reduced by the sacrificed creature's mana value. Krakens, Leviathans, Octopuses, Serpents, and Whales are sea monsters.)
> Whenever a creature you control enters, if it was cast for its emerge cost, draw two cards, then discard a card.

---

### C143
**Subira, Tulzidi Caravanner** {2}{R} — Legendary Creature — Human Shaman 2/3
> Haste
> {1}: Another target creature with power 2 or less can't be blocked this turn.
> {1}{R}, {T}, Discard your hand: Until end of turn, whenever a creature you control with power 2 or less deals combat damage to a player, draw a card.

The engine says it looks for: `has:creature+saboteur+pow<=2`, `has:creature+pow<=2`, `graveyard-ability`

**P143a** — for `has:creature+saboteur+pow<=2` the engine would bring:
**Falkenrath Exterminator** {1}{R} — Creature — Vampire Archer 1/1
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.
> {2}{R}: This creature deals damage to target creature equal to the number of +1/+1 counters on this creature.

**P143b** — for `has:creature+saboteur+pow<=2` the engine would bring:
**Ragavan, Nimble Pilferer** {R} — Legendary Creature — Monkey Pirate 2/1
> Whenever Ragavan deals combat damage to a player, create a Treasure token and exile the top card of that player's library. Until end of turn, you may cast that card.
> Dash {1}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

**P143c** — for `has:creature+pow<=2` the engine would bring:
**Unlucky Witness** {R} — Creature — Human Citizen 1/1
> When this creature dies, exile the top two cards of your library. Until your next end step, you may play one of those cards.

**P143d** — for `has:creature+pow<=2` the engine would bring:
**Grixis Grimblade** {U/R}{B} — Creature — Zombie Warrior 2/1
> As long as you control another multicolored permanent, this creature gets +1/+1 and has deathtouch. (Any amount of damage it deals to a creature is enough to destroy that creature.)

**P143e** — for `graveyard-ability` the engine would bring:
**Geistblast** {2}{R} — Instant
> Geistblast deals 2 damage to any target.
> {2}{U}, Exile this card from your graveyard: Copy target instant or sorcery spell you control. You may choose new targets for the copy.

**P143f** — for `graveyard-ability` the engine would bring:
**Faithless Looting** {R} — Sorcery
> Draw two cards, then discard two cards.
> Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C144
**Bird Admirer // Wing Shredder** {2}{G} — Creature — Human Archer Werewolf // Creature — Werewolf 1/4
> Reach
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Reach
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

The engine says it looks for: `day-night`

**P144a** — for `day-night` the engine would bring:
**Weaver of Blossoms // Blossom-Clad Werewolf** {2}{G} — Creature — Human Werewolf // Creature — Werewolf 2/3
> {T}: Add one mana of any color.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // {T}: Add two mana of any one color.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P144b** — for `day-night` the engine would bring:
**Kessig Naturalist // Lord of the Ulvenwald** {R}{G} — Creature — Human Werewolf // Creature — Werewolf 2/2
> Whenever this creature attacks, add {R} or {G}. Until end of turn, you don't lose this mana as steps and phases end.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Other Wolves and Werewolves you control get +1/+1.
> Whenever this creature attacks, add {R} or {G}. Until end of turn, you don't lose this mana as steps and phases end.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

---

### C145
**Golos, Tireless Pilgrim** {5} — Legendary Artifact Creature — Scout 3/5
> When Golos enters, you may search your library for a land card, put that card onto the battlefield tapped, then shuffle.
> {2}{W}{U}{B}{R}{G}: Exile the top three cards of your library. You may play them this turn without paying their mana costs.

The engine says it looks for: `five-color`

**P145a** — for `five-color` the engine would bring:
**Phyrexian Atlas** {3} — Artifact
> {T}: Add one mana of any color.
> Corrupted — Whenever this artifact becomes tapped, each opponent who has three or more poison counters loses 1 life.

**P145b** — for `five-color` the engine would bring:
**Foreboding Statue // Forsaken Thresher** {3} — Artifact Creature — Construct // Artifact Creature — Construct 1/2
> {T}: Add one mana of any color. Put an omen counter on this creature.
> At the beginning of your end step, if there are three or more omen counters on this creature, untap it, then transform it. // At the beginning of your first main phase, add one mana of any color.

---

### C146
**Renewed Solidarity** {2}{W} — Enchantment
> As this enchantment enters, choose a creature type.
> Creatures you control of the chosen type get +1/+0.
> At the beginning of your end step, for each token you control of the chosen type that entered this turn, create a token that's a copy of it.

The engine says it looks for: `tokens`, `tribe-any`

**P146a** — for `tribe-any` the engine would bring:
**Knight of Old Benalia** {3}{W}{W} — Creature — Human Knight 3/3
> Suspend 5—{W} (Rather than cast this card from your hand, you may pay {W} and exile it with five time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)
> When this creature enters, other creatures you control get +1/+1 until end of turn.

**P146b** — for `tribe-any` the engine would bring:
**Angelic Quartermaster** {3}{W}{W} — Creature — Angel Soldier 3/3
> Flying
> When this creature enters, put a +1/+1 counter on each of up to two other target creatures.

**P146c** — for `tokens` the engine would bring:
**Dog Walker** {R}{W} — Creature — Human Citizen 3/1
> Vigilance
> Disguise {R/W}{R/W} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
> When this creature is turned face up, create two tapped 1/1 white Dog creature tokens.

**P146d** — for `tokens` the engine would bring:
**Goldmeadow Nomad** {W} — Creature — Kithkin Scout 1/2
> {W}, Exile this card from your graveyard: Create a 1/1 green and white Kithkin creature token. Activate only as a sorcery.

---

### C147
**Tribune of Rot** {1}{B/G}{B/G} — Creature — Elf Shaman 3/3
> Whenever this creature attacks, mill two cards. For each creature card milled this way, create a 1/1 green Saproling creature token.

The engine says it looks for: `graveyard-ability`

**P147a** — for `graveyard-ability` the engine would bring:
**Destined // Lead** {1}{B} // {3}{G} — Instant // Sorcery
> Target creature gets +1/+0 and gains indestructible until end of turn. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> All creatures able to block target creature this turn do so.

**P147b** — for `graveyard-ability` the engine would bring:
**Kathari Bomber** {1}{B}{R} — Creature — Bird Shaman 2/2
> Flying
> When this creature deals combat damage to a player, create two 1/1 red Goblin creature tokens and sacrifice this creature.
> Unearth {3}{B}{R} ({3}{B}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

---

### C148
**Bringer of the Red Dawn** {7}{R}{R} — Creature — Bringer 5/5
> You may pay {W}{U}{B}{R}{G} rather than pay this spell's mana cost.
> Trample
> At the beginning of your upkeep, you may untap target creature and gain control of it until end of turn. That creature gains haste until end of turn.

The engine says it looks for: `sac-outlet`, `five-color`

**P148a** — for `five-color` the engine would bring:
**Strength Bobblehead** {3} — Artifact — Bobblehead
> {T}: Add one mana of any color.
> {3}, {T}: Put X +1/+1 counters on target creature, where X is the number of Bobbleheads you control. Activate only as a sorcery.

**P148b** — for `five-color` the engine would bring:
**Fellwar Stone** {2} — Artifact
> {T}: Add one mana of any color that a land an opponent controls could produce.

**P148c** — for `sac-outlet` the engine would bring:
**Bogardan Dragonheart** {2}{R} — Creature — Human Shaman 2/2
> Sacrifice another creature: Until end of turn, this creature becomes a Dragon with base power and toughness 4/4, flying, and haste.

**P148d** — for `sac-outlet` the engine would bring:
**Barrage of Expendables** {R} — Enchantment
> {R}, Sacrifice a creature: This enchantment deals 1 damage to any target.

---

### C149
**Axgard Artisan** {1}{R} — Creature — Dwarf Artificer 2/1
> Whenever one or more +1/+1 counters are put on this creature for the first time each turn, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

The engine says it looks for: `counter-giver`

**P149a** — for `counter-giver` the engine would bring:
**Dragon Blood** {3} — Artifact
> {3}, {T}: Put a +1/+1 counter on target creature.

**P149b** — for `counter-giver` the engine would bring:
**Boros Challenger** {R}{W} — Creature — Human Soldier 2/3
> Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
> {2}{R}{W}: This creature gets +1/+1 until end of turn.

---

### C150
**Luminous Broodmoth** {2}{W}{W} — Creature — Insect 3/4
> Flying
> Whenever a creature you control without flying dies, return it to the battlefield under its owner's control with a flying counter on it.

The engine says it looks for: `sac-outlet`, `tokens`, `has:creature+etb|death-trigger+not:fliers`

**P150a** — for `sac-outlet` the engine would bring:
**Butcher of the Horde** {1}{R}{W}{B} — Creature — Demon 5/4
> Flying
> Sacrifice another creature: This creature gains your choice of vigilance, lifelink, or haste until end of turn.

**P150b** — for `sac-outlet` the engine would bring:
**Aron, Benalia's Ruin** {W}{W}{B} — Legendary Creature — Phyrexian Human 3/3
> Menace (This creature can't be blocked except by two or more creatures.)
> {W}{B}, {T}, Sacrifice another creature: Put a +1/+1 counter on each creature you control.

**P150c** — for `tokens` the engine would bring:
**Infected Defector** {4}{W} — Creature — Phyrexian Knight 4/3
> When this creature dies, incubate 3. (Create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

**P150d** — for `tokens` the engine would bring:
**Repel Intruders** {3}{W/U} — Instant
> Create two 1/1 white Kithkin Soldier creature tokens if {W} was spent to cast this spell. Counter up to one target creature spell if {U} was spent to cast this spell. (Do both if {W}{U} was spent.)

**P150e** — for `has:creature+etb|death-trigger+not:fliers` the engine would bring:
**Aether Inspector** {3}{W} — Creature — Dwarf Artificer 2/3
> Vigilance
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, create a 1/1 colorless Servo artifact creature token.

**P150f** — for `has:creature+etb|death-trigger+not:fliers` the engine would bring:
**Inquisitive Puppet** {1} — Artifact Creature — Construct 0/2
> When this creature enters, scry 1.
> Exile this creature: Create a 1/1 white Human creature token.

---

### C151
**Experimental Augury** {1}{U} — Instant
> Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`, `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker`

**P151a** — for `counters` the engine would bring:
**Ecologist's Terrarium** {2} — Artifact
> When this artifact enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}, Sacrifice this artifact: Put a +1/+1 counter on target creature. Activate only as a sorcery.

**P151b** — for `counters` the engine would bring:
**Riku of Many Paths** {G}{U}{R} — Legendary Creature — Human Wizard 3/3
> Whenever you cast a modal spell, choose up to X, where X is the number of times you chose a mode for that spell —
> • Exile the top card of your library. Until the end of your next turn, you may play it.
> • Put a +1/+1 counter on Riku. It gains trample until end of turn.
> • Create a 1/1 blue Bird creature token with flying.

**P151c** — for `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` the engine would bring:
**Sun Droplet** {2} — Artifact
> Whenever you're dealt damage, put that many charge counters on this artifact.
> At the beginning of each upkeep, you may remove a charge counter from this artifact. If you do, you gain 1 life.

**P151d** — for `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` the engine would bring:
**Serum Tank** {3} — Artifact
> Whenever this artifact or another artifact enters, put a charge counter on this artifact.
> {3}, {T}, Remove a charge counter from this artifact: Draw a card.

---

### C152
**Caustic Exhale** {B} — Instant
> As an additional cost to cast this spell, behold a Dragon or pay {1}. (To behold a Dragon, choose a Dragon you control or reveal a Dragon card from your hand.)
> Target creature gets -3/-3 until end of turn.

The engine says it looks for: `tribe-dragon`

**P152a** — for `tribe-dragon` the engine would bring:
**Nicol Bolas** {2}{U}{U}{B}{B}{R}{R} — Legendary Creature — Elder Dragon 7/7
> Flying
> At the beginning of your upkeep, sacrifice Nicol Bolas unless you pay {U}{B}{R}.
> Whenever Nicol Bolas deals damage to an opponent, that player discards their hand.

**P152b** — for `tribe-dragon` the engine would bring:
**Chromium, the Mutable** {4}{W}{U}{B} — Legendary Creature — Elder Dragon 7/7
> Flash
> This spell can't be countered.
> Flying
> Discard a card: Until end of turn, Chromium becomes a Human with base power and toughness 1/1, loses all abilities, and gains hexproof. It can't be blocked this turn.

---

### C153
**Against All Odds** {3}{W} — Sorcery
> Choose one or both —
> • Exile target artifact or creature you control, then return it to the battlefield under its owner's control.
> • Return target artifact or creature card with mana value 3 or less from your graveyard to the battlefield.

The engine says it looks for: `mill`, `discard`, `has:artifact|creature+etb`, `has:creature+mv<=3`

**P153a** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

**P153b** — for `mill` the engine would bring:
**Tazri, Stalwart Survivor** {2}{W} — Legendary Creature — Human Warrior 3/3
> Each creature you control has "{T}: Add one mana of any of this creature's colors. Spend this mana only to activate an ability of a creature. Activate only if this creature has another activated ability."
> {W}{U}{B}{R}{G}, {T}: Mill five cards. Put all creature cards with activated abilities that aren't mana abilities from among the milled cards into your hand.

**P153c** — for `has:creature+mv<=3` the engine would bring:
**Kitesail Cleric** {W} — Creature — Kor Cleric 1/1
> Kicker {2}{W} (You may pay an additional {2}{W} as you cast this spell.)
> Flying
> When this creature enters, if it was kicked, tap up to two target creatures.

**P153d** — for `has:creature+mv<=3` the engine would bring:
**Garrison Griffin** {2}{W} — Creature — Griffin 2/2
> Flying
> Whenever this creature attacks, target Knight you control gains flying until end of turn.

**P153e** — for `has:artifact|creature+etb` the engine would bring:
**Gallant Citizen** {G/W}{G/W} — Creature — Human Citizen 1/1
> When this creature enters, draw a card.

**P153f** — for `has:artifact|creature+etb` the engine would bring:
**Wakandan Shield Guard** {1}{W} — Creature — Human Soldier 1/1
> When this creature enters, create a 1/1 white Soldier creature token.

---

### C154
**Spine of Ish Sah** {7} — Artifact
> When this artifact enters, destroy target permanent.
> When this artifact is put into a graveyard from the battlefield, return it to its owner's hand.

The engine says it looks for: `sac-outlet`

**P154a** — for `sac-outlet` the engine would bring:
**Edgar, Ancient Bloodlord** {W}{B} — Legendary Creature — Vampire Noble 2/3
> Whenever another creature or planeswalker you control dies, you gain 1 life.
> {2}, Sacrifice another creature or planeswalker: Put a +1/+1 counter on Edgar. He gains menace until end of turn. (He can't be blocked except by two or more creatures.)

**P154b** — for `sac-outlet` the engine would bring:
**Rescue from the Underworld** {4}{B} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Choose target creature card in your graveyard. Return that card and the sacrificed card to the battlefield under your control at the beginning of your next upkeep. Exile Rescue from the Underworld.

---

### C155
**Brimaz, Blight of Oreskos** {2}{W}{B} — Legendary Creature — Phyrexian Cat 3/4
> Whenever you cast a Phyrexian creature or artifact creature spell, incubate X, where X is that spell's mana value. (Create an Incubator token with X +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
> At the beginning of each end step, if a Phyrexian died under your control this turn, proliferate.

The engine says it looks for: `tribe-phyrexian`, `counters`, `has:artifact+creature`, `proliferate`, `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker`

**P155a** — for `counters` the engine would bring:
**Invoke Justice** {1}{W}{W}{W}{W} — Sorcery
> Return target permanent card from your graveyard to the battlefield, then distribute four +1/+1 counters among any number of creatures and/or Vehicles target player controls.

**P155b** — for `counters` the engine would bring:
**Marsh Hulk** {4}{B}{B} — Creature — Zombie Ogre 4/6
> Megamorph {6}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)

**P155c** — for `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` the engine would bring:
**Tumble Magnet** {3} — Artifact
> This artifact enters with three charge counters on it.
> {T}, Remove a charge counter from this artifact: Tap target artifact or creature.

**P155d** — for `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` the engine would bring:
**Reservoir Walker** {5} — Artifact Creature — Construct 3/3
> When this creature enters, you gain 3 life and get {E}{E}{E} (three energy counters).

**P155e** — for `proliferate` the engine would bring:
**Unbounded Potential** {1}{W} — Instant
> Choose one —
> • Put a +1/+1 counter on each of up to two target creatures.
> • Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Entwine {3}{W} (Choose both if you pay the entwine cost.)

**P155f** — for `proliferate` the engine would bring:
**Dramatist's Puppet** {4} — Artifact Creature — Construct 2/4
> When this creature enters, for each kind of counter on target permanent, put another counter of that kind on it or remove one from it.

---

### C156
**Edea, Possessed Sorceress** {2}{U}{B}{R} — Legendary Creature — Human Warlock 2/5
> Ward {2}
> At the beginning of combat on your turn, gain control of target creature an opponent controls until end of turn. Untap that creature. It gains haste until end of turn.
> Whenever a creature you control but don't own dies, return it to the battlefield under its owner's control and you draw a card.

The engine says it looks for: `sac-outlet`, `fixing`

**P156a** — for `sac-outlet` the engine would bring:
**Artillerize** {3}{R} — Instant
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Artillerize deals 5 damage to any target.

**P156b** — for `sac-outlet` the engine would bring:
**Nezumi Bone-Reader** {1}{B} — Creature — Rat Shaman 1/1
> {B}, Sacrifice a creature: Target player discards a card. Activate only as a sorcery.

**P156c** — for `fixing` the engine would bring:
**Sanctum Plowbeast** {4}{W}{U} — Artifact Creature — Beast 3/6
> Defender
> Plainscycling {2}, islandcycling {2} ({2}, Discard this card: Search your library for a Plains or Island card, reveal it, put it into your hand, then shuffle.)

**P156d** — for `fixing` the engine would bring:
**Sailor of Means** {2}{U} — Creature — Human Pirate 1/4
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C157
**Hexplate Wallbreaker** {3}{R}{R} — Artifact — Equipment
> For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.)
> Equipped creature gets +2/+2.
> Whenever equipped creature attacks, if it's the first combat phase of the turn, untap each attacking creature. After this phase, there is an additional combat phase.
> Equip {3}{R}

The engine says it looks for: `attack-trigger`

**P157a** — for `attack-trigger` the engine would bring:
**Artisan of Kozilek** {9} — Creature — Eldrazi 10/9
> When you cast this spell, you may return target creature card from your graveyard to the battlefield.
> Annihilator 2 (Whenever this creature attacks, defending player sacrifices two permanents of their choice.)

**P157b** — for `attack-trigger` the engine would bring:
**Muxus, Goblin Grandee** {4}{R}{R} — Legendary Creature — Goblin Noble 4/4
> When Muxus enters, reveal the top six cards of your library. Put all Goblin creature cards with mana value 5 or less from among them onto the battlefield and the rest on the bottom of your library in a random order.
> Whenever Muxus attacks, it gets +1/+1 until end of turn for each other Goblin you control.

---

### C158
**Verduran Enchantress** {1}{G}{G} — Creature — Human Druid 0/2
> Whenever you cast an enchantment spell, you may draw a card.

The engine says it looks for: `enchantments`

**P158a** — for `enchantments` the engine would bring:
**Airtight Alibi** {2}{G} — Enchantment — Aura
> Flash
> Enchant creature
> When this Aura enters, untap enchanted creature. It gains hexproof until end of turn. If it's suspected, it's no longer suspected.
> Enchanted creature gets +2/+2 and can't become suspected.

**P158b** — for `enchantments` the engine would bring:
**Fae Offering** {2}{G} — Enchantment
> At the beginning of each end step, if you've cast both a creature spell and a noncreature spell this turn, create a Clue token, a Food token, and a Treasure token.

---

### C159
**Warriors' Lesson** {G} — Instant
> Until end of turn, up to two target creatures you control each gain "Whenever this creature deals combat damage to a player, draw a card."

The engine says it looks for: `evasion-granting`, `evasion`, `fliers`

**P159a** — for `evasion` the engine would bring:
**Leatherhead, Iron Gator** {5}{G}{G} — Legendary Creature — Crocodile Mutant Rogue 5/5
> Trample, haste
> Whenever Leatherhead attacks, put two +1/+1 counters on each creature you control.

**P159b** — for `evasion` the engine would bring:
**Frenzied Arynx** {2}{R}{G} — Creature — Cat Beast 3/3
> Riot (This creature enters with your choice of a +1/+1 counter or haste.)
> Trample
> {4}{R}{G}: This creature gets +3/+0 until end of turn.

**P159c** — for `fliers` the engine would bring:
**Old Gnawbone** {5}{G}{G} — Legendary Creature — Dragon 7/7
> Flying
> Whenever a creature you control deals combat damage to a player, create that many Treasure tokens.

**P159d** — for `fliers` the engine would bring:
**Searchlight Companion** {3} — Artifact Creature — Drone 1/1
> Flying
> When this creature enters, create a 1/1 colorless Spirit creature token.

**P159e** — for `evasion-granting` the engine would bring:
**Medic's Kitesail** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has flying and "Whenever this creature attacks, you gain 1 life."
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P159f** — for `evasion-granting` the engine would bring:
**Angelic Armaments** {3} — Artifact — Equipment
> Equipped creature gets +2/+2, has flying, and is a white Angel in addition to its other colors and types.
> Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

---

### C160
**Kiss of Death** {4}{B}{B} — Sorcery
> Kiss of Death deals 4 damage to target opponent or planeswalker. You gain 4 life.

The engine says it looks for: `attackers`

**P160a** — for `attackers` the engine would bring:
**Mardu Siegebreaker** {1}{R}{W}{B} — Creature — Human Warrior 4/4
> Deathtouch, haste
> When this creature enters, exile up to one other target creature you control until this creature leaves the battlefield.
> Whenever this creature attacks, for each opponent, create a tapped token that's a copy of the exiled card attacking that opponent. At the beginning of your next end step, sacrifice those tokens.

**P160b** — for `attackers` the engine would bring:
**Vazi, Keen Negotiator** {2}{B}{R}{G} — Legendary Creature — Human Advisor 3/3
> Haste
> {T}: Target opponent creates X Treasure tokens, where X is the number of Treasure tokens you created this turn.
> Whenever an opponent casts a spell or activates an ability, if mana from a Treasure was spent to cast it or activate it, put a +1/+1 counter on target creature, then draw a card.

---

### C161
**Favor of the Overbeing** {1}{G/U} — Enchantment — Aura
> Enchant creature
> As long as enchanted creature is green, it gets +1/+1 and has vigilance.
> As long as enchanted creature is blue, it gets +1/+1 and has flying.

The engine says it looks for: `saboteur`

**P161a** — for `saboteur` the engine would bring:
**Neko-Te** {3} — Artifact — Equipment
> Whenever equipped creature deals damage to a creature, tap that creature. That creature doesn't untap during its controller's untap step for as long as this Equipment remains on the battlefield.
> Whenever equipped creature deals damage to a player, that player loses 1 life.
> Equip {2}

**P161b** — for `saboteur` the engine would bring:
**Sure-Footed Infiltrator** {3}{U} — Creature — Merfolk Rogue 2/3
> Tap another untapped Rogue you control: This creature can't be blocked this turn.
> Whenever this creature deals combat damage to a player, draw a card.

---

### C162
**Water Whip** {U}{U} — Sorcery — Lesson
> As an additional cost to cast this spell, waterbend {5}. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)
> Return up to two target creatures to their owners' hands. Draw two cards.

The engine says it looks for: `tokens`, `artifacts`

**P162a** — for `artifacts` the engine would bring:
**Ravenous Amulet** {2} — Artifact
> {1}, {T}, Sacrifice a creature: Draw a card and put a soul counter on this artifact. Activate only as a sorcery.
> {4}, {T}, Sacrifice this artifact: Each opponent loses life equal to the number of soul counters on this artifact.

**P162b** — for `artifacts` the engine would bring:
**Conversion Apparatus** {3} — Artifact
> {T}: Add {C}.
> {3}, {T}: You get {E}{E}{E} (three energy counters).
> {T}, Pay {E}{E}{E}: Add three mana in any combination of colors.

**P162c** — for `tokens` the engine would bring:
**Into the Flood Maw** {U} — Instant
> Gift a tapped Fish (You may promise an opponent a gift as you cast this spell. If you do, they create a tapped 1/1 blue Fish creature token before its other effects.)
> Return target creature an opponent controls to its owner's hand. If the gift was promised, instead return target nonland permanent an opponent controls to its owner's hand.

**P162d** — for `tokens` the engine would bring:
**Atlantis Attacks** {5}{U}{U} — Sorcery
> Teamwork 4 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 4 or more.)
> Choose one. If this spell was cast using teamwork, choose both instead.
> • Target player creates a 6/5 blue Leviathan creature token with hexproof.
> • Return one or two target nonland permanents to their owners' hands.

---

### C163
**Batroc the Leaper** {1}{R} — Legendary Creature — Human Villain 2/2
> Multikicker {2} (You may pay an additional {2} any number of times as you cast this spell.)
> Batroc enters with a +1/+1 counter on him for each time he was kicked.
> When Batroc enters, he deals damage equal to his power to each of up to X targets, where X is the number of times he was kicked.

The engine says it looks for: `counters`

**P163a** — for `counters` the engine would bring:
**C.A.M.P.** {3} — Artifact — Fortification
> Whenever fortified land is tapped for mana, put a +1/+1 counter on target creature you control. If that creature shares a color with the mana that land produced, create a Junk token. (It's an artifact with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")
> Fortify {3} ({3}: Attach to target land you control. Fortify only as a sorcery.)

**P163b** — for `counters` the engine would bring:
**Ire Shaman** {1}{R} — Creature — Orc Shaman 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> Megamorph {R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
> When this creature is turned face up, exile the top card of your library. Until end of turn, you may play that card.

---

### C164
**Prickly Marmoset** {2}{R} — Creature — Monkey 2/3
> First strike
> Whenever you cycle a card, this creature gets +2/+0 until end of turn.

The engine says it looks for: `cycling`

**P164a** — for `cycling` the engine would bring:
**Inferno Jet** {5}{R} — Sorcery
> Inferno Jet deals 6 damage to target opponent or planeswalker.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P164b** — for `cycling` the engine would bring:
**Zog, Triceraton Castaway** {4}{R} — Legendary Creature — Dinosaur Soldier 5/4
> Reach, trample
> When Zog enters, target creature can't block this turn.
> Mountaincycling {2} ({2}, Discard this card: Search your library for a Mountain card, reveal it, put it into your hand, then shuffle.)

---

### C165
**Shadow Slice** {4}{B} — Sorcery
> Target opponent loses 3 life.
> Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

The engine says it looks for: `evasion-granting`, `evasion`

**P165a** — for `evasion-granting` the engine would bring:
**Hired Muscle // Scarmaker** {1}{B}{B} — Creature — Human Warrior // Legendary Creature — Spirit 2/2
> Whenever you cast a Spirit or Arcane spell, you may put a ki counter on this creature.
> At the beginning of the end step, if there are two or more ki counters on this creature, you may flip it. // Remove a ki counter from Scarmaker: Target creature gains fear until end of turn. (It can't be blocked except by artifact creatures and/or black creatures.)

**P165b** — for `evasion-granting` the engine would bring:
**Roshan, Hidden Magister** {3}{B} — Legendary Creature — Human Assassin 4/4
> Other creatures you control are Assassins in addition to their other types. The same is true for creature spells you control and creature cards you own that aren't on the battlefield.
> Face-down creatures you control have menace.
> Whenever a permanent you control is turned face up, you draw a card and you lose 1 life.

**P165c** — for `evasion` the engine would bring:
**Betor, Ancestor's Voice** {2}{W}{B}{G} — Legendary Creature — Spirit Dragon 3/5
> Flying, lifelink
> At the beginning of your end step, put a number of +1/+1 counters on up to one other target creature you control equal to the amount of life you gained this turn. Return up to one target creature card with mana value less than or equal to the amount of life you lost this turn from your graveyard to the battlefield.

**P165d** — for `evasion` the engine would bring:
**Owlin Shieldmage** {3}{W}{B} — Creature — Bird Warlock 3/3
> Flying
> Ward—Pay 3 life. (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays 3 life.)

---

### C166
**Flesh-Eater Imp** {3}{B} — Creature — Phyrexian Imp 2/2
> Flying
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Sacrifice a creature: This creature gets +1/+1 until end of turn.

The engine says it looks for: `poison`, `death-trigger`, `tokens`, `sacrifice-fodder`, `buff`, `death-payoff`

**P166a** — for `poison` the engine would bring:
**Hand of the Praetors** {3}{B} — Creature — Phyrexian Zombie 3/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Other creatures you control with infect get +1/+1.
> Whenever you cast a creature spell with infect, target player gets a poison counter.

**P166b** — for `poison` the engine would bring:
**Pestilent Syphoner** {1}{B} — Creature — Phyrexian Insect 1/1
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)

**P166c** — for `death-trigger` the engine would bring:
**Fearsome Goblin Pair** {2}{B/R} — Creature — Goblin Soldier 1/1
> When this creature dies, amass Goblins 4. (Put four +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

**P166d** — for `death-trigger` the engine would bring:
**Definitely Not a Turtle** {3} — Creature — Mutant Ninja Turtle 3/2
> When this creature dies, look at the top six cards of your library. You may reveal a land or legendary Turtle card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

**P166e** — for `tokens` the engine would bring:
**Stir the Sands** {4}{B}{B} — Sorcery
> Create three 2/2 black Zombie creature tokens.
> Cycling {3}{B} ({3}{B}, Discard this card: Draw a card.)
> When you cycle this card, create a 2/2 black Zombie creature token.

**P166f** — for `tokens` the engine would bring:
**Back on Track** {4}{B} — Sorcery
> Return target creature or Vehicle card from your graveyard to the battlefield. Create a 1/1 colorless Pilot creature token with "This token saddles Mounts and crews Vehicles as though its power were 2 greater."

---

### C167
**Bruna, Light of Alabaster** {3}{W}{W}{U} — Legendary Creature — Angel 5/5
> Flying, vigilance
> Whenever Bruna attacks or blocks, you may attach to it any number of Auras on the battlefield and you may put onto the battlefield attached to it any number of Aura cards that could enchant it from your graveyard and/or hand.

The engine says it looks for: `auras`, `fixing`

**P167a** — for `fixing` the engine would bring:
**Omnath, Locus of All** {W}{U}{B/P}{R}{G} — Legendary Creature — Phyrexian Elemental 4/4
> If you would lose unspent mana, that mana becomes black instead.
> At the beginning of your first main phase, look at the top card of your library. You may reveal that card if it has three or more colored mana symbols in its mana cost. If you do, add three mana in any combination of its colors and put it into your hand. If you don't reveal it, put it into your hand.

**P167b** — for `fixing` the engine would bring:
**Gravestone Strider** {2} — Artifact Creature — Golem 1/3
> {1}: Add one mana of any color. Activate only once each turn.
> {2}, Exile this card from your graveyard: Exile target card from a graveyard.

**P167c** — for `auras` the engine would bring:
**Saving Grace** {1}{W} — Enchantment — Aura
> Flash
> Enchant creature you control
> When this Aura enters, all damage that would be dealt this turn to you and permanents you control is dealt to enchanted creature instead.
> Enchanted creature gets +0/+3.

**P167d** — for `auras` the engine would bring:
**Armadillo Cloak** {1}{G}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 and has trample.
> Whenever enchanted creature deals damage, you gain that much life.

---

### C168
**Zopandrel, Hunger Dominus** {5}{G}{G} — Legendary Creature — Phyrexian Horror 4/6
> Reach
> At the beginning of each combat, double the power and toughness of each creature you control until end of turn.
> {G/P}{G/P}, Sacrifice two other creatures: Put an indestructible counter on Zopandrel. ({G/P} can be paid with either {G} or 2 life.)

The engine says it looks for: `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`

**P168a** — for `sacrifice-fodder` the engine would bring:
**Symbiotic Wurm** {5}{G}{G}{G} — Creature — Wurm 7/7
> When this creature dies, create seven 1/1 green Insect creature tokens.

**P168b** — for `sacrifice-fodder` the engine would bring:
**Hidden Herbalists** {1}{G} — Creature — Human Druid 2/2
> Revolt — When this creature enters, if a permanent left the battlefield under your control this turn, add {G}{G}.

**P168c** — for `death-trigger` the engine would bring:
**Cathodion** {3} — Artifact Creature — Construct 3/3
> When this creature dies, add {C}{C}{C}.

**P168d** — for `death-trigger` the engine would bring:
**Highland Game** {1}{G} — Creature — Elk 2/1
> When this creature dies, you gain 2 life.

**P168e** — for `death-payoff` the engine would bring:
**Death's Presence** {5}{G} — Enchantment
> Whenever a creature you control dies, put X +1/+1 counters on target creature you control, where X is the power of the creature that died.

**P168f** — for `death-payoff` the engine would bring:
**Catacomb Sifter** {1}{B}{G} — Creature — Eldrazi Drone 2/3
> Devoid (This card has no color.)
> When this creature enters, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."
> Whenever another creature you control dies, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

---

### C169
**Ninja Teen** {2}{B} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> Whenever a creature you control leaves the battlefield, each opponent loses 1 life.
> {1}{B}: Level 2
> Creatures you control get +1/+0 and have menace.
> {B}: Level 3
> Creature cards in your graveyard have sneak {3}{B}.
> You may cast creature spells from your graveyard using their sneak abilities.

The engine says it looks for: `graveyard`, `sac-outlet`, `mill`

**P169a** — for `sac-outlet` the engine would bring:
**Reckoner's Bargain** {1}{B} — Instant
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> You gain life equal to the sacrificed permanent's mana value. Draw two cards.

**P169b** — for `sac-outlet` the engine would bring:
**Kheru Dreadmaw** {4}{B} — Creature — Zombie Crocodile 4/4
> Defender
> {1}{G}, Sacrifice another creature: You gain life equal to the sacrificed creature's toughness.

**P169c** — for `mill` the engine would bring:
**Pilfered Plans** {1}{U}{B} — Sorcery
> Target player mills two cards. Draw two cards.

**P169d** — for `mill` the engine would bring:
**Mindwrack Harpy** {3}{B} — Enchantment Creature — Harpy 3/2
> Flying
> At the beginning of combat on your turn, each player mills three cards.

**P169e** — for `graveyard` the engine would bring:
**Uurg, Spawn of Turg** {B}{B}{G} — Legendary Creature — Frog Beast */5
> Uurg's power is equal to the number of land cards in your graveyard.
> At the beginning of your upkeep, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)
> {B}{G}, Sacrifice a land: You gain 2 life.

**P169f** — for `graveyard` the engine would bring:
**Tinybones Joins Up** {B} — Legendary Enchantment
> When Tinybones Joins Up enters, any number of target players each discard a card.
> Whenever a legendary creature you control enters, any number of target players each mill a card and lose 1 life.

---

### C170
**Battlefield Improvisation** {1}{W} — Instant
> Target creature gets +2/+2 until end of turn. If that creature is attacking, you may attach any number of Equipment you control to it.

The engine says it looks for: `equipment`

**P170a** — for `equipment` the engine would bring:
**Utility Knife** {1} — Artifact — Equipment
> When this Equipment enters, attach it to target creature you control.
> Equipped creature gets +1/+1.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P170b** — for `equipment` the engine would bring:
**Scythe of the Wretched** {2} — Artifact — Equipment
> Equipped creature gets +2/+2.
> Whenever a creature dealt damage by equipped creature this turn dies, return that card to the battlefield under your control. Attach this Equipment to that creature.
> Equip {4}
