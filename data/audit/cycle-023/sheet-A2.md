# Pairing audit cycle-023, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-023/A2.txt.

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

### C071
**Ticket Booth // Tunnel of Hate** {2}{R} // {4}{R}{R} — Enchantment — Room // Enchantment — Room
> When you unlock this door, manifest dread.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Whenever you attack, target attacking creature gains double strike until end of turn.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

The engine says it looks for: `attackers`

**P071a** — for `attackers` the engine would bring:
**Bloodcrazed Neonate** {1}{R} — Creature — Vampire 2/1
> This creature attacks each combat if able.
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

**P071b** — for `attackers` the engine would bring:
**Digsite Conservator** {2} — Artifact Creature — Gnome 2/1
> Sacrifice this creature: Exile up to four target cards from a single graveyard. Activate only as a sorcery.
> When this creature dies, you may pay {4}. If you do, discover 4. (Exile cards from the top of your library until you exile a nonland card with mana value 4 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

---

### C072
**Flaring Flame-Kin** {2}{R} — Creature — Elemental Warrior 2/2
> As long as this creature is enchanted, it gets +2/+2, has trample, and has "{R}: This creature gets +1/+0 until end of turn."

The engine says it looks for: `auras`

**P072a** — for `auras` the engine would bring:
**Squee's Embrace** {R}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2.
> When enchanted creature dies, return that card to its owner's hand.

**P072b** — for `auras` the engine would bring:
**Ordeal of Purphoros** {1}{R} — Enchantment — Aura
> Enchant creature
> Whenever enchanted creature attacks, put a +1/+1 counter on it. Then if it has three or more +1/+1 counters on it, sacrifice this Aura.
> When you sacrifice this Aura, it deals 3 damage to any target.

---

### C073
**Coralhelm Chronicler** {2}{U} — Creature — Merfolk Wizard 2/2
> Whenever you cast a kicked spell, draw a card, then discard a card.
> When this creature enters, look at the top five cards of your library. You may reveal a card with a kicker ability from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `kicker`

**P073a** — for `kicker` the engine would bring:
**Tazeem Roilmage** {1}{U} — Creature — Merfolk Wizard 2/1
> Kicker {4} (You may pay an additional {4} as you cast this spell.)
> When this creature enters, if it was kicked, return target instant or sorcery card from your graveyard to your hand.

**P073b** — for `kicker` the engine would bring:
**Rushing River** {2}{U} — Instant
> Kicker—Sacrifice a land. (You may sacrifice a land in addition to any other costs as you cast this spell.)
> Return target nonland permanent to its owner's hand. If this spell was kicked, return another target nonland permanent to its owner's hand.

---

### C074
**Visage Bandit** {3}{U} — Creature — Shapeshifter Rogue 2/2
> You may have this creature enter as a copy of a creature you control, except it's a Shapeshifter Rogue in addition to its other types.
> Plot {2}{U} (You may pay {2}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `etb`, `plot`

**P074a** — for `plot` the engine would bring:
**Lock and Load** {2}{U} — Sorcery
> Draw a card, then draw a card for each other instant and sorcery spell you've cast this turn.
> Plot {3}{U} (You may pay {3}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P074b** — for `plot` the engine would bring:
**Loan Shark** {3}{U} — Creature — Shark Rogue 3/4
> When this creature enters, if you've cast two or more spells this turn, draw a card.
> Plot {3}{U} (You may pay {3}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P074c** — for `etb` the engine would bring:
**Omega, Heartless Evolution** {5}{G}{U} — Legendary Artifact Creature — Robot 8/8
> Wave Cannon — When Omega enters, for each opponent, tap up to one target nonland permanent that opponent controls. Put X stun counters on each of those permanents and you gain X life, where X is the number of nonbasic lands you control. (If a permanent with a stun counter would become untapped, remove one from it instead.)

**P074d** — for `etb` the engine would bring:
**Ice Flan** {4}{U}{U} — Creature — Elemental Ooze 5/4
> When this creature enters, tap target artifact or creature an opponent controls. Put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
> Islandcycling {2} ({2}, Discard this card: Search your library for an Island card, reveal it, put it into your hand, then shuffle.)

---

### C075
**Kangee, Sky Warden** {3}{W}{U} — Legendary Creature — Bird Wizard 3/3
> Flying, vigilance
> Whenever Kangee attacks, attacking creatures with flying get +2/+0 until end of turn.
> Whenever Kangee blocks, blocking creatures with flying get +0/+2 until end of turn.

The engine says it looks for: `fliers`

**P075a** — for `fliers` the engine would bring:
**Messenger Hawk** {2}{U/B} — Creature — Bird Scout 1/2
> Flying
> When this creature enters, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> This creature gets +2/+0 as long as you've drawn two or more cards this turn.

**P075b** — for `fliers` the engine would bring:
**Serum-Core Chimera** {2}{U}{R} — Creature — Phyrexian Chimera 2/4
> Flying
> Whenever you cast a noncreature spell, put an oil counter on this creature.
> Remove three oil counters from this creature: Draw a card. Then you may discard a nonland card. When you discard a card this way, this creature deals 3 damage to target creature or planeswalker. Activate only as a sorcery.

---

### C076
**Dead Revels** {3}{B} — Sorcery
> Spectacle {1}{B} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.)
> Return up to two target creature cards from your graveyard to your hand.

The engine says it looks for: `graveyard`, `mill`, `discard`, `drain`

**P076a** — for `drain` the engine would bring:
**Molten-Tail Masticore** {4} — Artifact Creature — Masticore 4/4
> At the beginning of your upkeep, sacrifice this creature unless you discard a card.
> {4}, Exile a creature card from your graveyard: This creature deals 4 damage to any target.
> {2}: Regenerate this creature.

**P076b** — for `drain` the engine would bring:
**Vampiric Touch** {2}{B} — Sorcery
> Vampiric Touch deals 2 damage to target opponent or planeswalker and you gain 2 life.

**P076c** — for `mill` the engine would bring:
**Eerie Gravestone** {2} — Artifact
> When this artifact enters, draw a card.
> {1}{B}, Sacrifice this artifact: Mill four cards. You may put a creature card from among them into your hand. (To mill four cards, put the top four cards of your library into your graveyard.)

**P076d** — for `mill` the engine would bring:
**Gray Slaad // Entropic Decay** {2}{B} // {1}{B} — Creature — Frog Horror // Sorcery — Adventure 4/1
> As long as there are four or more creature cards in your graveyard, this creature has menace and deathtouch. // Mill four cards. (Then exile this card. You may cast the creature later from exile.)

**P076e** — for `graveyard` the engine would bring:
**Appendage Amalgam** {2}{B} — Enchantment Creature — Horror 3/2
> Flash
> Whenever this creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P076f** — for `graveyard` the engine would bring:
**Umbral Collar Zealot** {1}{B} — Creature — Human Cleric 3/2
> Sacrifice another creature or artifact: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

---

### C077
**Outcaster Trailblazer** {2}{G} — Creature — Human Druid 4/2
> When this creature enters, add one mana of any color.
> Whenever another creature you control with power 4 or greater enters, draw a card.
> Plot {2}{G} (You may pay {2}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `plot`

**P077a** — for `plot` the engine would bring:
**Rise of the Varmints** {3}{G} — Sorcery
> Create X 2/1 green Varmint creature tokens, where X is the number of creature cards in your graveyard.
> Plot {2}{G} (You may pay {2}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P077b** — for `plot` the engine would bring:
**Freestrider Commando** {2}{G} — Creature — Centaur Mercenary 3/3
> This creature enters with two +1/+1 counters on it if it wasn't cast or no mana was spent to cast it.
> Plot {3}{G} (You may pay {3}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

---

### C078
**Immobilizer Eldrazi** {1}{R} — Creature — Eldrazi Drone 2/1
> Devoid (This card has no color.)
> {2}{C}: Each creature with toughness greater than its power can't block this turn. ({C} represents colorless mana.)

The engine says it looks for: `colorless-mana`

**P078a** — for `colorless-mana` the engine would bring:
**Talisman of Impulse** {2} — Artifact
> {T}: Add {C}.
> {T}: Add {R} or {G}. This artifact deals 1 damage to you.

**P078b** — for `colorless-mana` the engine would bring:
**Manakin** {2} — Artifact Creature — Construct 1/1
> {T}: Add {C}.

---

### C079
**Elemental Mascot** {1}{U}{R} — Creature — Elemental Bird 1/4
> Flying, vigilance
> Opus — Whenever you cast an instant or sorcery spell, this creature gets +1/+0 until end of turn. If five or more mana was spent to cast that spell, exile the top card of your library. You may play that card until the end of your next turn.

The engine says it looks for: `spells`

**P079a** — for `spells` the engine would bring:
**Whisk Away** {2}{U} — Instant
> Put target attacking or blocking creature on top of its owner's library.

**P079b** — for `spells` the engine would bring:
**Schismotivate** {1}{U}{R} — Instant
> Target creature gets +4/+0 until end of turn. Another target creature gets -4/-0 until end of turn.

---

### C080
**Carrion Feeder** {B} — Creature — Zombie 1/1
> This creature can't block.
> Sacrifice a creature: Put a +1/+1 counter on this creature.

The engine says it looks for: `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`

**P080a** — for `sacrifice-fodder` the engine would bring:
**Mob Lookout** {1}{U/B} — Creature — Human Rogue Villain 0/3
> When this creature enters, target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P080b** — for `sacrifice-fodder` the engine would bring:
**Evangel of Synthesis** {U}{B} — Creature — Phyrexian Human Cleric 2/3
> When this creature enters, draw a card, then discard a card.
> As long as you've drawn two or more cards this turn, this creature gets +1/+0 and has menace.

**P080c** — for `death-payoff` the engine would bring:
**Way of the Necromancer** {1}{B} — Legendary Enchantment
> When Way of the Necromancer enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
> Whenever a creature you control dies, put a loyalty counter on each planeswalker you control.

**P080d** — for `death-payoff` the engine would bring:
**Host of the Hereafter** {2}{B}{G} — Creature — Zombie Warlock 2/2
> This creature enters with two +1/+1 counters on it.
> Whenever this creature or another creature you control dies, if it had counters on it, put its counters on up to one target creature you control.

**P080e** — for `death-trigger` the engine would bring:
**Hobbling Zombie** {2}{B} — Creature — Zombie 2/2
> Deathtouch
> When this creature dies, create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)

**P080f** — for `death-trigger` the engine would bring:
**Underworld Sentinel** {3}{B}{B} — Creature — Skeleton Soldier 4/5
> Whenever this creature attacks, exile target creature card from your graveyard.
> When this creature dies, put all cards exiled with it onto the battlefield.

---

### C081
**Loki, God of Mischief** {1}{U} — Legendary Creature — God Sorcerer Villain 2/1
> Whenever a player or permanent becomes the target of an ability you control, draw a card. This ability triggers only once each turn.

The engine says it looks for: `targeted-ability`

**P081a** — for `targeted-ability` the engine would bring:
**Galvanic Giant // Storm Reading** {3}{U} // {5}{U}{U} — Creature — Giant Wizard // Instant — Adventure 3/3
> Whenever you cast a spell with mana value 5 or greater, tap target creature an opponent controls and put a stun counter on it. // Draw four cards, then discard two cards. (Then exile this card. You may cast the creature later from exile.)

**P081b** — for `targeted-ability` the engine would bring:
**Rhonas's Monument** {3} — Legendary Artifact
> Green creature spells you cast cost {1} less to cast.
> Whenever you cast a creature spell, target creature you control gets +2/+2 and gains trample until end of turn.

---

### C082
**At Knifepoint** {1}{B}{R} — Enchantment
> During your turn, outlaws you control have first strike. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)
> Whenever you commit a crime, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery." This ability triggers only once each turn.

The engine says it looks for: `targets-opponent`, `tribe-assassin|mercenary|pirate|rogue|warlock`

**P082a** — for `targets-opponent` the engine would bring:
**Deadly Allure** {B} — Sorcery
> Target creature gains deathtouch until end of turn and must be blocked this turn if able.
> Flashback {G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P082b** — for `targets-opponent` the engine would bring:
**Taigam, Sidisi's Hand** {3}{U}{B} — Legendary Creature — Human Wizard 3/4
> Skip your draw step.
> At the beginning of your upkeep, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> {B}, {T}, Exile X cards from your graveyard: Target creature gets -X/-X until end of turn.

**P082c** — for `tribe-assassin|mercenary|pirate|rogue|warlock` the engine would bring:
**Mausoleum Turnkey** {3}{B} — Creature — Ogre Rogue 3/2
> When this creature enters, return target creature card of an opponent's choice from your graveyard to your hand.

**P082d** — for `tribe-assassin|mercenary|pirate|rogue|warlock` the engine would bring:
**Fortune Thief** {4}{R} — Creature — Human Rogue 0/1
> Damage that would reduce your life total to less than 1 reduces it to 1 instead.
> Morph {R}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

---

### C083
**Liesa, Forgotten Archangel** {2}{W}{W}{B} — Legendary Creature — Angel 4/5
> Flying, lifelink
> Whenever another nontoken creature you control dies, return that card to its owner's hand at the beginning of the next end step.
> If a creature an opponent controls would die, exile it instead.

The engine says it looks for: `sac-outlet`, `has:creature+etb`, `fixing`

**P083a** — for `has:creature+etb` the engine would bring:
**Muck Drubb** {3}{B}{B} — Creature — Beast 3/3
> Flash
> When this creature enters, change the target of target spell that targets only a single creature to this creature.
> Madness {2}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P083b** — for `has:creature+etb` the engine would bring:
**Shepherd of the Cosmos** {4}{W}{W} — Creature — Angel Warrior 3/3
> Flying
> When this creature enters, return target permanent card with mana value 2 or less from your graveyard to the battlefield.
> Foretell {3}{W} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

**P083c** — for `fixing` the engine would bring:
**Salvaged Manaworker** {2} — Artifact Creature — Construct 1/3
> {1}: Add one mana of any color. Activate only once each turn.

**P083d** — for `fixing` the engine would bring:
**Flywheel Racer** {2} — Artifact — Vehicle 3/2
> Vigilance
> {T}: Add one mana of any color. Activate only if this permanent is a creature.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P083e** — for `sac-outlet` the engine would bring:
**Titan Hunter** {4}{B} — Creature — Human Warrior 4/5
> At the beginning of each player's end step, if no creatures died this turn, this creature deals 4 damage to that player.
> {1}{B}, Sacrifice a creature: You gain 4 life.

**P083f** — for `sac-outlet` the engine would bring:
**Priest of Forgotten Gods** {1}{B} — Creature — Human Cleric 1/2
> {T}, Sacrifice two other creatures: Any number of target players each lose 2 life and sacrifice a creature of their choice. You add {B}{B} and draw a card. (Activate only as an instant.)

---

### C084
**All That Glitters** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 for each artifact and/or enchantment you control.

The engine says it looks for: `artifacts`, `enchantments`

**P084a** — for `enchantments` the engine would bring:
**Skyblade's Boon** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has flying.
> {2}{W}: Return Skyblade's Boon to its owner's hand. Activate only if Skyblade's Boon is on the battlefield or in your graveyard.

**P084b** — for `enchantments` the engine would bring:
**Blind Obedience** {1}{W} — Enchantment
> Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)
> Artifacts and creatures your opponents control enter tapped.

**P084c** — for `artifacts` the engine would bring:
**Short Sword** {1} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P084d** — for `artifacts` the engine would bring:
**Norn's Annex** {3}{W/P}{W/P} — Artifact
> ({W/P} can be paid with either {W} or 2 life.)
> Creatures can't attack you or planeswalkers you control unless their controller pays {W/P} for each of those creatures.

---

### C085
**Marionette Apprentice** {1}{B} — Creature — Human Artificer 1/2
> Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)
> Whenever another creature or artifact you control is put into a graveyard from the battlefield, each opponent loses 1 life.

The engine says it looks for: `sac-outlet`, `artifact-tokens`

**P085a** — for `sac-outlet` the engine would bring:
**Golgari Rotwurm** {3}{B}{G} — Creature — Zombie Wurm 5/4
> {B}, Sacrifice a creature: Target player loses 1 life.

**P085b** — for `sac-outlet` the engine would bring:
**Sidequest: Hunt the Mark // Yiazmat, Ultimate Mark** {3}{B}{B} — Enchantment // Legendary Creature — Dragon
> When this enchantment enters, destroy up to one target creature.
> At the beginning of your end step, if a creature died under an opponent's control this turn, create a Treasure token. Then if you control three or more Treasures, transform this enchantment. // {1}{B}, Sacrifice another creature or artifact: Yiazmat gains indestructible until end of turn. Tap it.

**P085c** — for `artifact-tokens` the engine would bring:
**Marching Duodrone** {2} — Artifact Creature — Construct 2/2
> Whenever this creature attacks, each player creates a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P085d** — for `artifact-tokens` the engine would bring:
**Thieves' Tools** {1}{B} — Artifact — Equipment
> When this Equipment enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Equipped creature can't be blocked as long as its power is 3 or less.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C086
**Cauldron Dance** {4}{B}{R} — Instant
> Cast this spell only during combat.
> Return target creature card from your graveyard to the battlefield. That creature gains haste. Return it to your hand at the beginning of the next end step.
> You may put a creature card from your hand onto the battlefield. That creature gains haste. Its controller sacrifices it at the beginning of the next end step.

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:creature+mv>=5`

**P086a** — for `graveyard` the engine would bring:
**Songbird, Sonic Screamer** {1}{B} — Legendary Creature — Human Villain 2/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> Discard a card: Songbird gains flying until end of turn. (She can't be blocked except by creatures with flying or reach.)

**P086b** — for `graveyard` the engine would bring:
**Festerleech** {B} — Creature — Zombie Leech 1/1
> Whenever this creature deals combat damage to a player, you mill two cards.
> {1}{B}: This creature gets +2/+2 until end of turn. Activate only once each turn.

**P086c** — for `discard` the engine would bring:
**Grisly Ritual** {5}{B} — Sorcery
> Destroy target creature or planeswalker. Create two Blood tokens. (They're artifacts with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P086d** — for `discard` the engine would bring:
**Oread of Mountain's Blaze** {1}{R} — Enchantment Creature — Nymph 1/3
> {2}{R}, Discard a card: Draw a card.

**P086e** — for `mill` the engine would bring:
**Glimpse the Impossible** {2}{R} — Sorcery
> Exile the top three cards of your library. You may play those cards this turn. At the beginning of the next end step, if any of those cards remain exiled, put them into your graveyard, then create a 0/1 colorless Eldrazi Spawn creature token for each card put into your graveyard this way. Those tokens have "Sacrifice this token: Add {C}."

**P086f** — for `mill` the engine would bring:
**Liliana's Indignation** {X}{B} — Sorcery
> Mill X cards. Target player loses 2 life for each creature card put into your graveyard this way.

---

### C087
**The First Sliver** {W}{U}{B}{R}{G} — Legendary Creature — Sliver 7/7
> Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
> Sliver spells you cast have cascade.

The engine says it looks for: `has:sliver`, `five-color`, `fixing`

**P087a** — for `fixing` the engine would bring:
**Mycosynth Wellspring** {2} — Artifact
> When this artifact enters or is put into a graveyard from the battlefield, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

**P087b** — for `fixing` the engine would bring:
**Dawn's Reflection** {3}{G} — Enchantment — Aura
> Enchant land
> Whenever enchanted land is tapped for mana, its controller adds an additional two mana in any combination of colors.

**P087c** — for `has:sliver` the engine would bring:
**Blade Sliver** {2}{R} — Creature — Sliver 2/2
> All Sliver creatures get +1/+0.

**P087d** — for `has:sliver` the engine would bring:
**Two-Headed Sliver** {1}{R} — Creature — Sliver 1/1
> All Sliver creatures have menace. (They can't be blocked except by two or more creatures.)

**P087e** — for `five-color` the engine would bring:
**Torgal, A Fine Hound** {1}{G} — Legendary Creature — Wolf 2/2
> Whenever you cast your first Human creature spell each turn, that creature enters with an additional +1/+1 counter on it for each Dog and/or Wolf you control.
> {T}: Add one mana of any color.

**P087f** — for `five-color` the engine would bring:
**Saruli Caretaker** {G} — Creature — Dryad 0/3
> Defender
> {T}, Tap an untapped creature you control: Add one mana of any color.

---

### C088
**Thrór's Map** {2} — Legendary Artifact
> When Thrór's Map enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}: Draw a card, then discard a card.

The engine says it looks for: `graveyard-ability`

**P088a** — for `graveyard-ability` the engine would bring:
**Critical Hit** {1}{R} — Instant
> Target creature gains double strike until end of turn.
> When you roll a natural 20, return this card from your graveyard to your hand. (A natural 20 is a roll that displays 20 on the die.)

**P088b** — for `graveyard-ability` the engine would bring:
**Merchant of Many Hats** {1}{B} — Creature — Human Peasant Ally 2/2
> {2}{B}: Return this card from your graveyard to your hand.

---

### C089
**Wilt in the Heat** {2}{R}{W} — Instant
> This spell costs {2} less to cast if one or more cards left your graveyard this turn.
> Wilt in the Heat deals 5 damage to target creature. If that creature would die this turn, exile it instead.

The engine says it looks for: `graveyard`, `graveyard-ability`, `recursion`, `graveyard-exile`, `reanimation`

**P089a** — for `recursion` the engine would bring:
**Dragon Scales** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+2 and has vigilance.
> When a creature with mana value 6 or greater enters, you may return this card from your graveyard to the battlefield attached to that creature.

**P089b** — for `recursion` the engine would bring:
**Fire-Field Ogre** {1}{U}{B}{R} — Creature — Ogre Mutant 4/2
> First strike
> Unearth {U}{B}{R} ({U}{B}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P089c** — for `graveyard-ability` the engine would bring:
**Illustrious Historian** {1}{R} — Creature — Human Shaman 2/1
> {5}, Exile this card from your graveyard: Create a tapped 3/2 red and white Spirit creature token.

**P089d** — for `graveyard-ability` the engine would bring:
**Brine Comber // Brinebound Gift** {1}{W}{U} — Creature — Spirit // Enchantment — Aura 1/1
> Whenever this creature enters or becomes the target of an Aura spell, create a 1/1 white Spirit creature token with flying.
> Disturb {W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Whenever this Aura enters or enchanted creature becomes the target of an Aura spell, create a 1/1 white Spirit creature token with flying.
> If this Aura would be put into a graveyard from anywhere, exile it instead.

**P089e** — for `reanimation` the engine would bring:
**Vesperlark** {2}{W} — Creature — Elemental 2/1
> Flying
> When this creature leaves the battlefield, return target creature card with power 1 or less from your graveyard to the battlefield.
> Evoke {1}{W} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

**P089f** — for `reanimation` the engine would bring:
**Rise to Glory** {3}{W}{B} — Sorcery
> Choose one or both —
> • Return target creature card from your graveyard to the battlefield.
> • Return target Aura card from your graveyard to the battlefield.

---

### C090
**Rampaging Soulrager** {2}{R} — Creature — Spirit 1/4
> This creature gets +3/+0 as long as there are two or more unlocked doors among Rooms you control.

The engine says it looks for: `has:room`

**P090a** — for `has:room` the engine would bring:
**Ticket Booth // Tunnel of Hate** {2}{R} // {4}{R}{R} — Enchantment — Room // Enchantment — Room
> When you unlock this door, manifest dread.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Whenever you attack, target attacking creature gains double strike until end of turn.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

**P090b** — for `has:room` the engine would bring:
**Painter's Studio // Defaced Gallery** {2}{R} // {1}{R} — Enchantment — Room // Enchantment — Room
> When you unlock this door, exile the top two cards of your library. You may play them until the end of your next turn.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Whenever you attack, attacking creatures you control get +1/+0 until end of turn.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

---

### C091
**Aang, the Last Airbender** {3}{W} — Legendary Creature — Human Avatar Ally 3/2
> Flying
> When Aang enters, airbend up to one other target nonland permanent. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)
> Whenever you cast a Lesson spell, Aang gains lifelink until end of turn.

The engine says it looks for: `lessons`

**P091a** — for `lessons` the engine would bring:
**Yip Yip!** {W} — Instant — Lesson
> Target creature you control gets +2/+2 until end of turn. If that creature is an Ally, it also gains flying until end of turn.

**P091b** — for `lessons` the engine would bring:
**Introduction to Annihilation** {5} — Sorcery — Lesson
> Exile target nonland permanent. Its controller draws a card.

---

### C092
**Moriok Scavenger** {3}{B} — Creature — Human Rogue 2/3
> When this creature enters, you may return target artifact creature card from your graveyard to your hand.

The engine says it looks for: `has:artifact+creature`, `mill`

**P092a** — for `has:artifact+creature` the engine would bring:
**Illuminor Szeras** {2}{B} — Legendary Artifact Creature — Necron 3/3
> Secrets of the Soul — {T}, Sacrifice another creature: Add an amount of {B} equal to the sacrificed creature's mana value.

**P092b** — for `has:artifact+creature` the engine would bring:
**Spectrum Sentinel** {1} — Artifact Creature — Soldier 1/2
> Protection from multicolored (This creature can't be blocked, targeted, dealt damage, enchanted, or equipped by anything multicolored.)
> Whenever a nonbasic land an opponent controls enters, you gain 1 life.

**P092c** — for `mill` the engine would bring:
**Windgrace Acolyte** {4}{B} — Creature — Cat Warrior 3/2
> Flying
> When this creature enters, mill three cards and you gain 3 life.

**P092d** — for `mill` the engine would bring:
**Disciples of Gix** {4}{B}{B} — Creature — Phyrexian Human 4/4
> When this creature enters, search your library for up to three artifact cards, put them into your graveyard, then shuffle.

---

### C093
**Black Widow, Daring Operative** {4}{B} — Legendary Creature — Human Spy Hero 3/4
> Menace (This creature can't be blocked except by two or more creatures.)
> When Black Widow enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> Whenever Black Widow deals combat damage to a player, each opponent loses life equal to the number of creature cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`, `sac-outlet`

**P093a** — for `mill` the engine would bring:
**Rowan's Grim Search** {2}{B} — Instant
> Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
> If this spell was bargained, look at the top four cards of your library, then put up to two of them back on top of your library in any order and the rest into your graveyard.
> You draw two cards and you lose 2 life.

**P093b** — for `mill` the engine would bring:
**Extract from Darkness** {3}{U}{B} — Sorcery
> Each player mills two cards. Then you put a creature card from a graveyard onto the battlefield under your control.

**P093c** — for `discard` the engine would bring:
**Miasma Demon** {4}{B}{B} — Creature — Demon 5/4
> Flying
> When this creature enters, you may discard any number of cards. When you do, up to that many target creatures each get -2/-2 until end of turn.

**P093d** — for `discard` the engine would bring:
**Adventurer's Airship** {3} — Artifact — Vehicle 3/2
> Flying
> Whenever this Vehicle attacks, draw a card, then discard a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P093e** — for `sac-outlet` the engine would bring:
**Soulreaper of Mogis** {2}{B} — Enchantment Creature — Minotaur Shaman 2/3
> {2}{B}, Sacrifice a creature: Draw a card.

**P093f** — for `sac-outlet` the engine would bring:
**Dai Li Censor** {1}{B} — Creature — Human Soldier Advisor 2/1
> {1}, Sacrifice another creature: This creature gets +2/+2 until end of turn. Activate only once each turn.

---

### C094
**Undead Hand Ninja** {1}{B} — Creature — Zombie Ninja Villain 2/1
> Deathtouch
> Whenever one or more creature cards leave your graveyard, each opponent loses 1 life and you gain 1 life.

The engine says it looks for: `reanimation`, `mill`, `recursion`, `graveyard-exile`, `has:creature+graveyard-ability`

**P094a** — for `has:creature+graveyard-ability` the engine would bring:
**Daring Fiendbonder** {3}{B} — Creature — Human Warlock 5/1
> Haste
> This creature attacks each combat if able.
> {1}{B}, Exile this card from your graveyard: Put an indestructible counter on target creature. Activate only as a sorcery.

**P094b** — for `has:creature+graveyard-ability` the engine would bring:
**Adéwalé, Breaker of Chains** {1}{U}{B} — Legendary Creature — Human Assassin Pirate 4/1
> When Adéwalé enters, reveal the top six cards of your library. Put an Assassin, Pirate, or Vehicle card from among them into your hand and the rest on the bottom of your library in a random order.
> Whenever a Vehicle you control deals combat damage to a player, you may return this card from your graveyard to your hand.

**P094c** — for `recursion` the engine would bring:
**Evil Reawakened** {4}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield with two additional +1/+1 counters on it.

**P094d** — for `recursion` the engine would bring:
**Eerie Soultender** {2}{B} — Creature — Spirit Cleric 3/1
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {4}{B}, Exile this card from your graveyard: Return another target creature card from your graveyard to your hand.

**P094e** — for `graveyard-exile` the engine would bring:
**Sibsig Muckdraggers** {8}{B} — Creature — Zombie 3/6
> Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
> When this creature enters, return target creature card from your graveyard to your hand.

**P094f** — for `graveyard-exile` the engine would bring:
**Corpse Explosion** {1}{B}{R} — Sorcery
> As an additional cost to cast this spell, exile a creature card from your graveyard.
> Corpse Explosion deals damage equal to the exiled card's power to each creature and each planeswalker.

---

### C095
**Ghoulraiser** {1}{B}{B} — Creature — Zombie 2/2
> When this creature enters, return a Zombie card at random from your graveyard to your hand.

The engine says it looks for: `has:zombie`, `graveyard`, `mill`, `discard`

**P095a** — for `discard` the engine would bring:
**Mask of Memory** {2} — Artifact — Equipment
> Whenever equipped creature deals combat damage to a player, you may draw two cards. If you do, discard a card.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P095b** — for `discard` the engine would bring:
**Tarrian's Journal // The Tomb of Aclazotz** {1}{B} — Legendary Artifact — Book // Legendary Land — Cave
> {T}, Sacrifice another artifact or creature: Draw a card. Activate only as a sorcery.
> {2}, {T}, Discard your hand: Transform Tarrian's Journal. // (Transforms from Tarrian's Journal.)
> {T}: Add {B}.
> {T}: You may cast a creature spell from your graveyard this turn. If you do, it enters with a finality counter on it and is a Vampire in addition to its other types. (If a creature with a finality counter on it would die, exile it instead.)

**P095c** — for `graveyard` the engine would bring:
**Sinister Starfish** {1}{B} — Creature — Starfish 0/3
> {T}: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P095d** — for `graveyard` the engine would bring:
**Skull Prophet** {B}{G} — Creature — Human Druid 3/1
> {T}: Add {B} or {G}.
> {T}: Mill two cards. (Put the top two cards of your library into your graveyard.)

**P095e** — for `mill` the engine would bring:
**Ravenous Gigamole** {3}{B} — Creature — Mole Horror 2/3
> When this creature enters, mill three cards. You may put a creature card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

**P095f** — for `mill` the engine would bring:
**Lluwen, Imperfect Naturalist** {B/G}{B/G} — Legendary Creature — Elf Druid 1/3
> When Lluwen enters, mill four cards, then you may put a creature or land card from among the milled cards on top of your library.
> {2}{B/G}{B/G}{B/G}, {T}, Discard a land card: Create a 1/1 black and green Worm creature token for each land card in your graveyard.

---

### C096
**Crackdown Construct** {4} — Artifact Creature — Construct 2/2
> Whenever you activate an ability of an artifact or creature that isn't a mana ability, this creature gets +1/+1 until end of turn.

The engine says it looks for: `has:artifact+activated-ability`, `tap-ability`, `equipment`

**P096a** — for `has:artifact+activated-ability` the engine would bring:
**Gravestone Strider** {2} — Artifact Creature — Golem 1/3
> {1}: Add one mana of any color. Activate only once each turn.
> {2}, Exile this card from your graveyard: Exile target card from a graveyard.

**P096b** — for `has:artifact+activated-ability` the engine would bring:
**Aerial Doombot** {U} — Artifact Creature — Robot Villain 1/1
> Flying
> Power-up — {5}{U}: Put three +1/+1 counters on this creature. (Activate each power-up ability only once. Reduce the cost by its mana cost if it entered this turn.)

**P096c** — for `equipment` the engine would bring:
**Vulshok Battlegear** {3} — Artifact — Equipment
> Equipped creature gets +3/+3.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P096d** — for `equipment` the engine would bring:
**Cranial Ram** {B}{R} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +X/+1, where X is the number of artifacts you control.
> Equip {2}

**P096e** — for `tap-ability` the engine would bring:
**Glistener Seer** {U} — Creature — Phyrexian Advisor 0/3
> This creature enters with three oil counters on it.
> {T}, Remove an oil counter from this creature: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P096f** — for `tap-ability` the engine would bring:
**Millikin** {2} — Artifact Creature — Construct 0/1
> {T}, Mill a card: Add {C}. (Activate only as an instant. To mill a card, put the top card of your library into your graveyard.)

---

### C097
**Sudden Insight** {4}{U}{U} — Instant
> Draw a card for each different mana value among nonland cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P097a** — for `graveyard` the engine would bring:
**Cyclonus, the Saboteur // Cyclonus, Cybertronian Fighter** {2}{U}{B} — Legendary Artifact Creature — Robot // Legendary Artifact — Vehicle 2/5
> More Than Meets the Eye {5}{U}{B} (You may cast this card converted for {5}{U}{B}.)
> Flying
> Whenever Cyclonus deals combat damage to a player, it connives. Then if Cyclonus's power is 5 or greater, convert it. (To have a creature connive, draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.) // Living metal (During your turn, this Vehicle is also a creature.)
> Flying
> Whenever Cyclonus deals combat damage to a player, convert it. If you do, there is an additional beginning phase after this phase. (The beginning phase includes the untap, upkeep, and draw steps.)

**P097b** — for `graveyard` the engine would bring:
**Loch Dragon** {U/R}{U/R}{U/R}{U/R} — Creature — Dragon 3/2
> Flying
> Whenever this creature enters or attacks, you may discard a card. If you do, draw a card.

**P097c** — for `mill` the engine would bring:
**Gurmag Drowner** {3}{U} — Creature — Snake Wizard 2/4
> Exploit (When this creature enters, you may sacrifice a creature.)
> When this creature exploits a creature, look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard.

**P097d** — for `mill` the engine would bring:
**Coerced Confession** {4}{U/B} — Sorcery
> Target player mills four cards. You draw a card for each creature card put into their graveyard this way.

**P097e** — for `discard` the engine would bring:
**Riddlesmith** {1}{U} — Creature — Human Artificer 2/1
> Whenever you cast an artifact spell, you may draw a card. If you do, discard a card.

**P097f** — for `discard` the engine would bring:
**Evangel of Synthesis** {U}{B} — Creature — Phyrexian Human Cleric 2/3
> When this creature enters, draw a card, then discard a card.
> As long as you've drawn two or more cards this turn, this creature gets +1/+0 and has menace.

---

### C098
**Bronze Guardian** {4}{W} — Artifact Creature — Golem */5
> Double strike
> Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
> Other artifacts you control have ward {2}.
> Bronze Guardian's power is equal to the number of artifacts you control.

The engine says it looks for: `artifacts`

**P098a** — for `artifacts` the engine would bring:
**Inquisitorial Rosette** {2} — Artifact — Equipment
> Inquisition Agents — Whenever equipped creature attacks, create a 2/2 white Astartes Warrior creature token with vigilance that's attacking. Then attacking creatures gain menace until end of turn.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P098b** — for `artifacts` the engine would bring:
**Foreboding Statue // Forsaken Thresher** {3} — Artifact Creature — Construct // Artifact Creature — Construct 1/2
> {T}: Add one mana of any color. Put an omen counter on this creature.
> At the beginning of your end step, if there are three or more omen counters on this creature, untap it, then transform it. // At the beginning of your first main phase, add one mana of any color.

---

### C099
**Headless Rider** {2}{B} — Creature — Zombie 3/1
> Whenever this creature or another nontoken Zombie you control dies, create a 2/2 black Zombie creature token.

The engine says it looks for: `tribe-zombie`, `sac-outlet`

**P099a** — for `tribe-zombie` the engine would bring:
**Amorphous Axe** {2} — Artifact — Equipment
> Equipped creature gets +3/+0 and is every creature type.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P099b** — for `tribe-zombie` the engine would bring:
**Servant of Tymaret** {2}{B} — Creature — Zombie 1/3
> Inspired — Whenever this creature becomes untapped, each opponent loses 1 life. You gain life equal to the life lost this way.
> {2}{B}: Regenerate this creature.

**P099c** — for `sac-outlet` the engine would bring:
**Teysa, Orzhov Scion** {1}{W}{B} — Legendary Creature — Human Advisor 2/3
> Sacrifice three white creatures: Exile target creature.
> Whenever another black creature you control dies, create a 1/1 white Spirit creature token with flying.

**P099d** — for `sac-outlet` the engine would bring:
**Mold Folk** {1}{B} — Creature — Fungus Warrior 1/1
> Lifelink
> Mold Harvest — {1}, Sacrifice another creature or an artifact: Put a +1/+1 counter on this creature.

---

### C100
**Elim Garak, Simple Tailor** {2}{B} — Legendary Creature — Cardassian Rogue 3/3
> Menace
> Whenever you face a dilemma, each opponent loses 2 life and you gain 2 life. (You face a dilemma as you choose one or more modes for a spell or ability.)

The engine says it looks for: `modal`

**P100a** — for `modal` the engine would bring:
**Archenemy's Charm** {B}{B}{B} — Instant
> Choose one —
> • Exile target creature or planeswalker.
> • Return one or two target creature and/or planeswalker cards from your graveyard to your hand.
> • Put two +1/+1 counters on target creature you control. It gains lifelink until end of turn.

**P100b** — for `modal` the engine would bring:
**Dromar's Charm** {W}{U}{B} — Instant
> Choose one —
> • You gain 5 life.
> • Counter target spell.
> • Target creature gets -2/-2 until end of turn.

---

### C101
**Bloodstone Goblin** {1}{R} — Creature — Goblin Warrior 2/2
> Whenever you cast a spell, if that spell was kicked, this creature gets +1/+1 and gains menace until end of turn. (It can't be blocked except by two or more creatures.)

The engine says it looks for: `kicker`

**P101a** — for `kicker` the engine would bring:
**Burst Lightning** {R} — Instant
> Kicker {4} (You may pay an additional {4} as you cast this spell.)
> Burst Lightning deals 2 damage to any target. If this spell was kicked, it deals 4 damage instead.

**P101b** — for `kicker` the engine would bring:
**Illuminate** {X}{R} — Sorcery
> Kicker {2}{R} and/or {3}{U} (You may pay an additional {2}{R} and/or {3}{U} as you cast this spell.)
> Illuminate deals X damage to target creature. If this spell was kicked with its {2}{R} kicker, it deals X damage to that creature's controller. If this spell was kicked with its {3}{U} kicker, you draw X cards.

---

### C102
**Back on Track** {4}{B} — Sorcery
> Return target creature or Vehicle card from your graveyard to the battlefield. Create a 1/1 colorless Pilot creature token with "This token saddles Mounts and crews Vehicles as though its power were 2 greater."

The engine says it looks for: `graveyard`, `mill`, `discard`, `vehicles`

**P102a** — for `vehicles` the engine would bring:
**Cultivator's Caravan** {3} — Artifact — Vehicle 5/5
> {T}: Add one mana of any color.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P102b** — for `vehicles` the engine would bring:
**Ballista Charger** {5} — Artifact — Vehicle 6/6
> Whenever this Vehicle attacks, it deals 1 damage to any target.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P102c** — for `discard` the engine would bring:
**Miasma Demon** {4}{B}{B} — Creature — Demon 5/4
> Flying
> When this creature enters, you may discard any number of cards. When you do, up to that many target creatures each get -2/-2 until end of turn.

**P102d** — for `discard` the engine would bring:
**Bloodvial Purveyor** {2}{B}{B} — Creature — Vampire 5/6
> Flying, trample
> Whenever an opponent casts a spell, that player creates a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever this creature attacks, it gets +1/+0 until end of turn for each Blood token defending player controls.

**P102e** — for `graveyard` the engine would bring:
**Adventurer's Airship** {3} — Artifact — Vehicle 3/2
> Flying
> Whenever this Vehicle attacks, draw a card, then discard a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P102f** — for `graveyard` the engine would bring:
**Kang, Temporal Tyrant** {2}{U}{B} — Legendary Creature — Human Villain 3/4
> Whenever Kang attacks, he connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> Whenever you draw your second card each turn, each opponent loses 1 life and you gain 1 life.

---

### C103
**Umbris, Fear Manifest** {3}{U}{B} — Legendary Creature — Nightmare Horror 1/1
> Umbris gets +1/+1 for each card your opponents own in exile.
> Whenever Umbris or another Nightmare or Horror you control enters, target opponent exiles cards from the top of their library until they exile a land card.

The engine says it looks for: `tribe-nightmare|horror`, `opp-exile`

**P103a** — for `opp-exile` the engine would bring:
**Mechanical Mobster** {3} — Artifact Creature — Human Robot Villain 2/1
> When this creature enters, exile up to one target card from a graveyard. Target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P103b** — for `opp-exile` the engine would bring:
**Abzan Charm** {W}{B}{G} — Instant
> Choose one —
> • Exile target creature with power 3 or greater.
> • You draw two cards and you lose 2 life.
> • Distribute two +1/+1 counters among one or two target creatures.

**P103c** — for `tribe-nightmare|horror` the engine would bring:
**Moritte of the Frost** {2}{G}{U}{U} — Legendary Snow Creature — Shapeshifter 0/0
> Changeling (This card is every creature type.)
> You may have Moritte enter as a copy of a permanent you control, except it's legendary and snow in addition to its other types and, if it's a creature, it enters with two additional +1/+1 counters on it and has changeling.

**P103d** — for `tribe-nightmare|horror` the engine would bring:
**Fleshwrither** {2}{B}{B} — Creature — Horror 3/3
> Transfigure {1}{B}{B} ({1}{B}{B}, Sacrifice this creature: Search your library for a creature card with the same mana value as this creature, put that card onto the battlefield, then shuffle. Transfigure only as a sorcery.)

---

### C104
**Hydraulic Helper** {1}{U} — Artifact Creature — Robot 2/3
> Defender
> {T}: Add {U}. This mana can't be spent to cast a nonartifact spell.

The engine says it looks for: `artifacts`, `mana-sink`

**P104a** — for `mana-sink` the engine would bring:
**Ingenious Mastery** {X}{2}{U} — Sorcery
> You may pay {2}{U} rather than pay this spell's mana cost.
> If the {2}{U} cost was paid, you draw three cards, then an opponent creates two Treasure tokens and they scry 2. If that cost wasn't paid, you draw X cards.

**P104b** — for `mana-sink` the engine would bring:
**Bonder's Ornament** {3} — Artifact
> {T}: Add one mana of any color.
> {4}, {T}: Each player who controls a permanent named Bonder's Ornament draws a card.

**P104c** — for `artifacts` the engine would bring:
**Su-Chi Cave Guard** {8} — Artifact Creature — Construct 8/8
> Vigilance
> Ward {4} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {4}.)
> When this creature dies, add eight {C}. Until end of turn, you don't lose this mana as steps and phases end.

**P104d** — for `artifacts` the engine would bring:
**Panoptic Mirror** {5} — Artifact
> Imprint — {X}, {T}: You may exile an instant or sorcery card with mana value X from your hand.
> At the beginning of your upkeep, you may copy a card exiled with this artifact. If you do, you may cast the copy without paying its mana cost.

---

### C105
**Jaws, Relentless Predator** {3}{R}{R} — Legendary Creature — Shark 5/5
> Trample, haste
> Whenever Jaws deals combat damage to a player, create that many Blood tokens. (They're artifacts with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever a noncreature artifact is sacrificed or destroyed, Jaws deals 1 damage to each opponent.

The engine says it looks for: `evasion-granting`, `food`, `artifact-tokens`

**P105a** — for `evasion-granting` the engine would bring:
**Frenzied Rage** {1}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+1 and has menace. (It can't be blocked except by two or more creatures.)

**P105b** — for `evasion-granting` the engine would bring:
**Hazardous Blast** {3}{R} — Sorcery
> Hazardous Blast deals 1 damage to each creature your opponents control. Creatures your opponents control can't block this turn.

**P105c** — for `artifact-tokens` the engine would bring:
**Torch the Witness** {X}{R} — Sorcery
> Torch the Witness deals twice X damage to target creature. If excess damage was dealt to that creature this way, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P105d** — for `artifact-tokens` the engine would bring:
**Redcap Thief** {2}{R} — Creature — Goblin Rogue 2/3
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P105e** — for `food` the engine would bring:
**Survivor's Med Kit** {1} — Artifact
> {1}, {T}: Choose one that hasn't been chosen —
> • Stimpak — Draw a card.
> • Fancy Lads Snack Cakes — Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> • RadAway — Target player loses all rad counters. Sacrifice this artifact.

**P105f** — for `food` the engine would bring:
**Witch's Oven** {1} — Artifact
> {T}, Sacrifice a creature: Create a Food token. If the sacrificed creature's toughness was 4 or greater, create two Food tokens instead. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C106
**Aethertorch Renegade** {2}{R} — Creature — Human Rogue 1/2
> When this creature enters, you get {E}{E}{E}{E} (four energy counters).
> {T}, Pay {E}{E}: This creature deals 1 damage to target creature.
> {T}, Pay eight {E}: This creature deals 6 damage to target player or planeswalker.

The engine says it looks for: `energy`

**P106a** — for `energy` the engine would bring:
**Solar Transformer** {2} — Artifact
> This artifact enters tapped.
> When this artifact enters, you get {E}{E}{E} (three energy counters).
> {T}: Add {C}.
> {T}, Pay {E}: Add one mana of any color.

**P106b** — for `energy` the engine would bring:
**Vault 112: Sadistic Simulation** {2}{U}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I, II — Tap up to one target creature and put a stun counter on it. You get {E}{E} (two energy counters).
> III — Pay any amount of {E}. If you paid one or more {E} this way, shuffle your library, then exile that many cards from the top. You may play one of those cards without paying its mana cost.

---

### C107
**Silver-Inlaid Dagger** {1} — Artifact — Equipment
> Equipped creature gets +2/+0.
> As long as equipped creature is a Human, it gets an additional +1/+0.
> Equip {2}

The engine says it looks for: `tribe-human`

**P107a** — for `tribe-human` the engine would bring:
**Blighted Agent** {1}{U} — Creature — Phyrexian Human Rogue 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> This creature can't be blocked.

**P107b** — for `tribe-human` the engine would bring:
**Selhoff Occultist** {2}{U} — Creature — Human Rogue 2/3
> Whenever this creature or another creature dies, target player mills a card.

---

### C108
**Viral Drake** {3}{U} — Creature — Phyrexian Drake 1/4
> Flying
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> {3}{U}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `poison`, `counters`, `buff`, `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker`

**P108a** — for `buff` the engine would bring:
**Amorphous Axe** {2} — Artifact — Equipment
> Equipped creature gets +3/+0 and is every creature type.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P108b** — for `buff` the engine would bring:
**Skateboard** {1} — Artifact — Equipment
> When this Equipment enters, tap target permanent.
> Equipped creature gets +1/+0 and has haste.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P108c** — for `poison` the engine would bring:
**Core Prowler** {4} — Artifact Creature — Phyrexian Horror 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P108d** — for `poison` the engine would bring:
**Voidwing Hybrid** {U}{B} — Creature — Phyrexian Bat 2/1
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When you proliferate, return this card from your graveyard to your hand.

**P108e** — for `counters` the engine would bring:
**The Best of Both Worlds** {4}{W}{U} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Assimilate target nonartifact creature an opponent controls. (Gain control of it and put a +1/+1 counter on it. It's a Borg artifact creature and loses all other creature types.)
> II — Artifact creatures you control get +2/+2 until end of turn.
> III — Exile the Borg assimilated with this Saga, then return it to the battlefield under its owner's control.

**P108f** — for `counters` the engine would bring:
**Unstable Experiment** {1}{U} — Instant
> Target player draws a card, then up to one target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

---

### C109
**Vengeful Villagers** {3}{W} — Creature — Human Citizen 3/3
> Whenever this creature attacks, choose target creature an opponent controls. Tap it, then you may sacrifice an artifact or creature. If you do, put a stun counter on the chosen creature. (If a permanent with a stun counter would become untapped, remove one from it instead.)

The engine says it looks for: `has:card+treasure|food|clues`, `artifact-tokens`

**P109a** — for `artifact-tokens` the engine would bring:
**Redrock Sentinel** {3} — Artifact Creature — Golem 2/4
> Defender
> {2}, {T}, Sacrifice a land: Draw a card and create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P109b** — for `artifact-tokens` the engine would bring:
**Camera Launcher** {3} — Artifact Creature — Construct 2/2
> Exhaust — {3}: Put a +1/+1 counter on this creature. Create a 1/1 colorless Thopter artifact creature token with flying. (Activate each exhaust ability only once.)

**P109c** — for `has:card+treasure|food|clues` the engine would bring:
**Prized Statue** {2} — Artifact
> When this artifact enters or is put into a graveyard from the battlefield, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P109d** — for `has:card+treasure|food|clues` the engine would bring:
**Apothecary White** {3}{W} — Legendary Creature — Human Cleric 3/4
> Vigilance
> Whenever you attack, you create a Food token for each player being attacked. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {W}, {T}, Tap X untapped Foods you control: Create X 1/1 white Human creature tokens.

---

### C110
**Darkblade Agent** {1}{U}{B} — Creature — Human Assassin 2/3
> As long as you've surveilled this turn, this creature has deathtouch and "Whenever this creature deals combat damage to a player, you draw a card."

The engine says it looks for: `scry`

**P110a** — for `scry` the engine would bring:
**Serum Visionary** {2}{U} — Creature — Vedalken Wizard 2/2
> When this creature enters, draw a card, then scry 2.

**P110b** — for `scry` the engine would bring:
**Viscera Seer** {B} — Creature — Vampire Wizard 1/1
> Sacrifice a creature: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

---

### C111
**Shoreline Looter** {1}{U} — Creature — Rat Rogue 1/1
> This creature can't be blocked.
> Threshold — Whenever this creature deals combat damage to a player, draw a card. Then discard a card unless there are seven or more cards in your graveyard.

The engine says it looks for: `graveyard`, `graveyard-ability`, `mill`

**P111a** — for `graveyard-ability` the engine would bring:
**Curious Cadaver** {2}{U}{B} — Creature — Zombie Detective 3/1
> Flying
> When you sacrifice a Clue, return this card from your graveyard to your hand.

**P111b** — for `graveyard-ability` the engine would bring:
**Beacon Bolt** {1}{U}{R} — Sorcery
> Beacon Bolt deals damage to target creature equal to the total number of instant and sorcery cards you own in exile and in your graveyard.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P111c** — for `mill` the engine would bring:
**Master's Councillors** {1}{U} — Creature — Human Advisor 1/3
> Vigilance
> This creature gets +2/+0 for each graveyard with seven or more cards in it.
> Whenever you draw your second card each turn, target player mills three cards. (They put the top three cards of their library into their graveyard.)

**P111d** — for `mill` the engine would bring:
**Bond of Insight** {3}{U} — Sorcery
> Each player mills four cards. Return up to two instant and/or sorcery cards from your graveyard to your hand. Exile Bond of Insight.

**P111e** — for `graveyard` the engine would bring:
**Focus the Mind** {4}{U} — Instant
> This spell costs {2} less to cast if you've cast another spell this turn.
> Draw three cards, then discard a card.

**P111f** — for `graveyard` the engine would bring:
**Go-Shintai of Lost Wisdom** {1}{U} — Legendary Enchantment Creature — Shrine 0/4
> Flying
> At the beginning of your end step, you may pay {1}. When you do, target player mills X cards, where X is the number of Shrines you control. (To mill a card, a player puts the top card of their library into their graveyard.)

---

### C112
**Raphael's Technique** {4}{R}{R} — Instant
> Sneak {2}{R} (You may cast this spell for {2}{R} if you also return an unblocked attacker you control to hand during the declare blockers step.)
> Each player may discard their hand and draw seven cards.

The engine says it looks for: `has:creature+fliers`, `graveyard-ability`

**P112a** — for `graveyard-ability` the engine would bring:
**Decaying Time Loop** {3}{R} — Instant
> Discard all the cards in your hand, then draw that many cards.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

**P112b** — for `graveyard-ability` the engine would bring:
**Abandon the Post** {1}{R} — Sorcery
> Up to two target creatures can't block this turn.
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P112c** — for `has:creature+fliers` the engine would bring:
**Goldspan Dragon** {3}{R}{R} — Creature — Dragon 4/4
> Flying, haste
> Whenever this creature attacks or becomes the target of a spell, create a Treasure token.
> Treasures you control have "{T}, Sacrifice this artifact: Add two mana of any one color."

**P112d** — for `has:creature+fliers` the engine would bring:
**Kargan Dragonlord** {R}{R} — Creature — Human Warrior 2/2
> Level up {R} ({R}: Put a level counter on this. Level up only as a sorcery.)
> LEVEL 4-7
> 4/4
> Flying
> LEVEL 8+
> 8/8
> Flying, trample
> {R}: This creature gets +1/+0 until end of turn.

---

### C113
**Spawnsire of Ulamog** {10} — Creature — Eldrazi 7/11
> Annihilator 1 (Whenever this creature attacks, defending player sacrifices a permanent of their choice.)
> {4}: Create two 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."
> {20}: Cast any number of Eldrazi spells from among cards you own outside the game without paying their mana costs.

The engine says it looks for: `tribe-eldrazi`

**P113a** — for `tribe-eldrazi` the engine would bring:
**Emrakul, the World Anew** {12} — Legendary Creature — Eldrazi 12/12
> When you cast this spell, gain control of all creatures target player controls.
> Flying, protection from spells and from permanents that were cast this turn
> When Emrakul leaves the battlefield, sacrifice all creatures you control.
> Madness—Pay six {C}.

**P113b** — for `tribe-eldrazi` the engine would bring:
**Prideful Feastling** {2}{W/B} — Creature — Shapeshifter 2/3
> Changeling (This card is every creature type.)
> Lifelink

---

### C114
**Nezumi Shortfang // Stabwhisker the Odious** {1}{B} — Creature — Rat Rogue // Legendary Creature — Rat Shaman 1/1
> {1}{B}, {T}: Target opponent discards a card. Then if that player has no cards in hand, flip this creature. // At the beginning of each opponent's upkeep, that player loses 1 life for each card fewer than three in their hand.

The engine says it looks for: `opp-discard`, `discard`

**P114a** — for `opp-discard` the engine would bring:
**Wrench Mind** {B}{B} — Sorcery
> Target player discards two cards unless they discard an artifact card.

**P114b** — for `opp-discard` the engine would bring:
**Liliana, Waker of the Dead** {2}{B}{B} — Legendary Planeswalker — Liliana
> +1: Each player discards a card. Each opponent who can't loses 3 life.
> −3: Target creature gets -X/-X until end of turn, where X is the number of cards in your graveyard.
> −7: You get an emblem with "At the beginning of combat on your turn, put target creature card from a graveyard onto the battlefield under your control. It gains haste."

**P114c** — for `discard` the engine would bring:
**Undertaker** {1}{B} — Creature — Human Spellshaper 1/1
> {B}, {T}, Discard a card: Return target creature card from your graveyard to your hand.

**P114d** — for `discard` the engine would bring:
**Vohar, Vodalian Desecrator** {U}{B} — Legendary Creature — Phyrexian Merfolk Wizard 1/2
> {T}: Draw a card, then discard a card. If you discarded an instant or sorcery card this way, each opponent loses 1 life and you gain 1 life.
> {2}, Sacrifice Vohar: You may cast target instant or sorcery card from your graveyard this turn. If that spell would be put into your graveyard, exile it instead. Activate only as a sorcery.

---

### C115
**Arna Kennerüd, Skycaptain** {2}{W}{U}{B} — Legendary Creature — Human Knight 4/4
> Flying, lifelink
> Ward—Discard a card.
> Whenever a modified creature you control attacks, double the number of each kind of counter on it. Then for each nontoken permanent attached to it, create a token that's a copy of that permanent attached to that creature.

The engine says it looks for: `counters`, `equipment`, `auras`, `fixing`

**P115a** — for `fixing` the engine would bring:
**Avid Reclaimer** {2}{G} — Creature — Human Druid 2/2
> {T}: Add {G} or {U}. If you control a Nissa planeswalker, you gain 2 life.

**P115b** — for `fixing` the engine would bring:
**Veinfire Borderpost** {1}{B}{R} — Artifact
> You may pay {1} and return a basic land you control to its owner's hand rather than pay this spell's mana cost.
> This artifact enters tapped.
> {T}: Add {B} or {R}.

**P115c** — for `counters` the engine would bring:
**Fortress Kin-Guard** {1}{W} — Creature — Dog Soldier 1/2
> When this creature enters, it endures 1. (Put a +1/+1 counter on it or create a 1/1 white Spirit creature token.)

**P115d** — for `counters` the engine would bring:
**Soulcatcher** {1}{W} — Creature — Bird Soldier 1/1
> Flying
> Whenever a creature with flying dies, put a +1/+1 counter on this creature.

**P115e** — for `auras` the engine would bring:
**Sentinel's Eyes** {W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has vigilance.
> Escape—{W}, Exile two other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

**P115f** — for `auras` the engine would bring:
**Infiltrator's Magemark** {2}{U} — Enchantment — Aura
> Enchant creature
> Creatures you control that are enchanted get +1/+1 and can't be blocked except by creatures with defender.

---

### C116
**Umbral Collar Zealot** {1}{B} — Creature — Human Cleric 3/2
> Sacrifice another creature or artifact: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

The engine says it looks for: `death-trigger`, `tokens`, `graveyard-ability`, `sacrifice-fodder`, `death-payoff`, `artifact-tokens`

**P116a** — for `death-payoff` the engine would bring:
**Gixian Infiltrator** {1}{B} — Creature — Phyrexian Human 2/1
> Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.

**P116b** — for `death-payoff` the engine would bring:
**Galvanic Juggernaut** {4} — Artifact Creature — Juggernaut 5/5
> This creature attacks each combat if able.
> This creature doesn't untap during your untap step.
> Whenever another creature dies, untap this creature.

**P116c** — for `tokens` the engine would bring:
**Carrier Thrall** {1}{B} — Creature — Vampire 2/1
> When this creature dies, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."

**P116d** — for `tokens` the engine would bring:
**Westvale Abbey // Ormendahl, Profane Prince**  — Land // Legendary Creature — Demon
> {T}: Add {C}.
> {5}, {T}, Pay 1 life: Create a 1/1 white and black Human Cleric creature token.
> {5}, {T}, Sacrifice five creatures: Transform this land, then untap it. // Flying, lifelink, indestructible, haste

**P116e** — for `death-trigger` the engine would bring:
**Mortus Strider** {1}{U}{B} — Creature — Skeleton 1/1
> When this creature dies, return it to its owner's hand.

**P116f** — for `death-trigger` the engine would bring:
**Mindslicer** {2}{B}{B} — Creature — Horror 4/3
> When this creature dies, each player discards their hand.

---

### C117
**Kang, Temporal Tyrant** {2}{U}{B} — Legendary Creature — Human Villain 3/4
> Whenever Kang attacks, he connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> Whenever you draw your second card each turn, each opponent loses 1 life and you gain 1 life.

The engine says it looks for: `extra-draw`, `graveyard-ability`

**P117a** — for `graveyard-ability` the engine would bring:
**Tah-Crop Skirmisher** {1}{U} — Creature — Snake Warrior 2/1
> Embalm {3}{U} ({3}{U}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a white Zombie Snake Warrior with no mana cost. Embalm only as a sorcery.)

**P117b** — for `graveyard-ability` the engine would bring:
**Hundred-Battle Veteran** {3}{B} — Creature — Zombie Warrior 4/2
> As long as there are three or more different kinds of counters among creatures you control, this creature gets +2/+4.
> You may cast this card from your graveyard. If you do, it enters with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)

**P117c** — for `extra-draw` the engine would bring:
**Flying Drone** {1}{U} — Artifact Creature — Robot Scout 1/2
> Flying, vigilance
> {1}{U}, {T}: Draw a card, then discard a card. This ability costs {1}{U} less to activate if another creature with flying entered the battlefield under your control this turn.

**P117d** — for `extra-draw` the engine would bring:
**Hemlock Vial** {1}{B} — Artifact
> When this artifact enters, you draw a card and you lose 1 life.
> {B}, {T}, Sacrifice this artifact: Each equipped creature and Equipment you control gains deathtouch until end of turn.

---

### C118
**Myr Enforcer** {7} — Artifact Creature — Myr 4/4
> Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)

The engine says it looks for: `artifacts`

**P118a** — for `artifacts` the engine would bring:
**Pyrite Spellbomb** {1} — Artifact
> {R}, Sacrifice this artifact: It deals 2 damage to any target.
> {1}, Sacrifice this artifact: Draw a card.

**P118b** — for `artifacts` the engine would bring:
**Prized Statue** {2} — Artifact
> When this artifact enters or is put into a graveyard from the battlefield, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C119
**Vihaan, Goldwaker** {R}{W}{B} — Legendary Creature — Dwarf Warlock 3/3
> Other outlaws you control have vigilance and haste. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)
> At the beginning of combat on your turn, you may have Treasures you control become 3/3 Construct Assassin artifact creatures in addition to their other types until end of turn.

The engine says it looks for: `treasure`, `tribe-assassin|mercenary|pirate|rogue|warlock`, `fixing`

**P119a** — for `treasure` the engine would bring:
**Tokka & Rahzar, Unsupervised** {2}{R} — Legendary Creature — Turtle Wolf Mutant 3/3
> First strike
> Whenever another nontoken creature you control leaves the battlefield, put a +1/+1 counter on Tokka & Rahzar and create a Treasure token. This ability triggers only once each turn.

**P119b** — for `treasure` the engine would bring:
**Pain Distributor** {2}{R} — Creature — Devil Citizen 2/3
> Menace
> Whenever a player casts their first spell each turn, they create a Treasure token.
> Whenever an artifact an opponent controls is put into a graveyard from the battlefield, this creature deals 1 damage to that player.

**P119c** — for `fixing` the engine would bring:
**Golden Guardian // Gold-Forge Garrison** {4} — Artifact Creature — Golem // Land 4/4
> Defender
> {2}: This creature fights another target creature you control. When this creature dies this turn, return it to the battlefield transformed under your control. // (Transforms from Golden Guardian.)
> {T}: Add two mana of any one color.
> {4}, {T}: Create a 4/4 colorless Golem artifact creature token.

**P119d** — for `fixing` the engine would bring:
**Hoarding Ogre** {3}{R} — Creature — Ogre 3/3
> Whenever this creature attacks, roll a d20.
> 1—9 | Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> 10—19 | Create two Treasure tokens.
> 20 | Create three Treasure tokens.

**P119e** — for `tribe-assassin|mercenary|pirate|rogue|warlock` the engine would bring:
**Locke, Treasure Hunter** {1}{B}{R} — Legendary Creature — Human Rogue 2/3
> Locke can't be blocked by creatures with greater power.
> Mug — Whenever Locke attacks, each player mills a card. If a land card was milled this way, create a Treasure token. Until end of turn, you may cast a spell from among those cards.

**P119f** — for `tribe-assassin|mercenary|pirate|rogue|warlock` the engine would bring:
**Gangly Stompling** {2}{R/G} — Creature — Shapeshifter 4/2
> Changeling (This card is every creature type.)
> Trample

---

### C120
**Tamanoa** {R}{G}{W} — Creature — Spirit 2/4
> Whenever a noncreature source you control deals damage, you gain that much life.

The engine says it looks for: `fixing`

**P120a** — for `fixing` the engine would bring:
**Harrow** {2}{G} — Instant
> As an additional cost to cast this spell, sacrifice a land.
> Search your library for up to two basic land cards, put them onto the battlefield, then shuffle.

**P120b** — for `fixing` the engine would bring:
**Citanul Stalwart** {G} — Creature — Elf Druid Soldier 1/1
> {T}, Tap an untapped artifact or creature you control: Add one mana of any color.
