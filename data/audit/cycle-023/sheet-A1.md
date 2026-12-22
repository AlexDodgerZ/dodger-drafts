# Pairing audit cycle-023, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-023/A1.txt.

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

### C021
**Danitha, New Benalia's Light** {1}{G}{W} — Legendary Creature — Human Knight 2/2
> Vigilance, trample, lifelink
> Once during each of your turns, you may cast an Aura or Equipment spell from your graveyard.

The engine says it looks for: `equipment`, `auras`, `mill`

**P021a** — for `equipment` the engine would bring:
**Cultist's Staff** {2} — Artifact — Equipment
> Equipped creature gets +2/+2.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P021b** — for `equipment` the engine would bring:
**Heart-Piercer Bow** {2} — Artifact — Equipment
> Whenever equipped creature attacks, this Equipment deals 1 damage to target creature defending player controls.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P021c** — for `auras` the engine would bring:
**Canopy Cover** {1}{G} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't be blocked except by creatures with flying or reach.
> Enchanted creature can't be the target of spells or abilities your opponents control.

**P021d** — for `auras` the engine would bring:
**Spider Umbra** {G} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has reach. (It can block creatures with flying.)
> Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

**P021e** — for `mill` the engine would bring:
**Wasteful Harvest** {2}{G} — Instant
> Mill five cards. You may put a permanent card from among the cards milled this way into your hand. (To mill a card, put the top card of your library into your graveyard.)

**P021f** — for `mill` the engine would bring:
**Malevolent Rumble** {1}{G} — Sorcery
> Reveal the top four cards of your library. You may put a permanent card from among them into your hand. Put the rest into your graveyard. Create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

---

### C022
**White Lotus Tile** {4} — Artifact
> This artifact enters tapped.
> {T}: Add X mana of any one color, where X is the greatest number of creatures you control that have a creature type in common.

The engine says it looks for: `tribe-any`, `mana-sink`

**P022a** — for `tribe-any` the engine would bring:
**Battlefly Swarm** {B} — Creature — Phyrexian Insect 1/1
> Flying
> {B}: This creature gains deathtouch until end of turn.

**P022b** — for `tribe-any` the engine would bring:
**Wingcrafter** {U} — Creature — Human Wizard 1/1
> Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
> As long as this creature is paired with another creature, both creatures have flying.

**P022c** — for `mana-sink` the engine would bring:
**Rise from the Nether** {6}{R} — Sorcery — Arcane
> Create a 3/1 black Mindless-One creature token for each noncreature, nonland card in your graveyard.

**P022d** — for `mana-sink` the engine would bring:
**Boros Keyrune** {3} — Artifact
> {T}: Add {R} or {W}.
> {R}{W}: This artifact becomes a 1/1 red and white Soldier artifact creature with double strike until end of turn. (It deals both first-strike and regular combat damage.)

---

### C023
**Surveillance Phantasm** {1}{U} — Creature — Bird Illusion 2/3
> Defender, flying, vigilance
> As long as you've scried or surveilled this turn, this creature can attack as though it didn't have defender.
> {3}{U}: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

The engine says it looks for: `scry`

**P023a** — for `scry` the engine would bring:
**Tidepool Turtle** {3}{U} — Creature — Turtle 2/5
> {2}{U}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P023b** — for `scry` the engine would bring:
**Regenerations Restored** {W}{U} — Enchantment
> Vanishing 12 (This enchantment enters with twelve time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
> Whenever one or more time counters are removed from this enchantment, scry 1 and you gain 1 life. Then if this enchantment has no time counters on it, exile it. When you do, take an extra turn after this one.

---

### C024
**Echoing Return** {B} — Sorcery
> Return target creature card and all other cards with the same name as that card from your graveyard to your hand.

The engine says it looks for: `graveyard`, `has:creature+duplicate`, `discard`, `mill`

(no card in the pool supplies `has:creature+duplicate`)

**P024c** — for `discard` the engine would bring:
**The Death of Gwen Stacy** {2}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Destroy target creature.
> II — Each player may discard a card. Each player who doesn't loses 3 life.
> III — Exile any number of target players' graveyards.

**P024d** — for `discard` the engine would bring:
**Dark Deal** {2}{B} — Sorcery
> Each player discards all the cards in their hand, then draws that many cards minus one.

**P024e** — for `mill` the engine would bring:
**Summon Undead** {4}{B} — Sorcery
> You may mill three cards. Then return a creature card from your graveyard to the battlefield. (To mill a card, put the top card of your library into your graveyard.)

**P024f** — for `mill` the engine would bring:
**Throne of the Grim Captain // The Grim Captain** {2} — Legendary Artifact // Legendary Creature — Skeleton Spirit Pirate
> {T}: Mill two cards.
> Craft with a Dinosaur, a Merfolk, a Pirate, and a Vampire {4} ({4}, Exile this artifact, Exile the four from among permanents you control and/or cards in your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Menace, trample, lifelink, hexproof
> Whenever The Grim Captain attacks, each opponent sacrifices a nonland permanent of their choice. Then you may put an exiled creature card used to craft The Grim Captain onto the battlefield under your control tapped and attacking.

---

### C025
**Baneblade Scoundrel // Baneclaw Marauder** {3}{B} — Creature — Human Rogue Werewolf // Creature — Werewolf 4/3
> Whenever this creature becomes blocked, each creature blocking it gets -1/-1 until end of turn.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever this creature becomes blocked, each creature blocking it gets -1/-1 until end of turn.
> Whenever a creature blocking this creature dies, that creature's controller loses 1 life.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

The engine says it looks for: `day-night`

**P025a** — for `day-night` the engine would bring:
**Shady Traveler // Stalking Predator** {2}{B} — Creature — Human Werewolf // Creature — Werewolf 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Menace (This creature can't be blocked except by two or more creatures.)
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P025b** — for `day-night` the engine would bring:
**The Celestus** {3} — Legendary Artifact
> If it's neither day nor night, it becomes day as The Celestus enters.
> {T}: Add one mana of any color.
> {3}, {T}: If it's night, it becomes day. Otherwise, it becomes night. Activate only as a sorcery.
> Whenever day becomes night or night becomes day, you gain 1 life. You may draw a card. If you do, discard a card.

---

### C026
**Roughshod Duo** {2}{R} — Creature — Mouse Raccoon 3/2
> Trample
> Whenever you expend 4, target creature you control gets +1/+1 and gains trample until end of turn. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)

The engine says it looks for: `mana-sink`, `treasure`

**P026a** — for `mana-sink` the engine would bring:
**First Day of Class** {1}{R} — Instant
> Whenever a creature you control enters this turn, put a +1/+1 counter on it and it gains haste until end of turn.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P026b** — for `mana-sink` the engine would bring:
**Intelligence Bobblehead** {3} — Artifact — Bobblehead
> {T}: Add one mana of any color.
> {5}, {T}: Draw X cards, where X is the number of Bobbleheads you control.

**P026c** — for `treasure` the engine would bring:
**Decadent Dragon // Expensive Taste** {2}{R}{R} // {2}{B} — Creature — Dragon // Instant — Adventure 4/4
> Flying, trample
> Whenever this creature attacks, create a Treasure token. // Exile the top two cards of target opponent's library face down. You may look at and play those cards for as long as they remain exiled.

**P026d** — for `treasure` the engine would bring:
**Wily Goblin** {R}{R} — Creature — Goblin Pirate 1/1
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C027
**Seven of Nine, Tertiary Adjunct** {2}{U} — Legendary Artifact Creature — Borg 1/4
> That Is Irrelevant — {T}: Draw a card, then discard a card. When you discard a nonland card this way, put two charge counters on up to one target artifact.

The engine says it looks for: `artifacts`, `graveyard-ability`, `charge-counters`, `proliferate`

**P027a** — for `proliferate` the engine would bring:
**Steady Progress** {2}{U} — Instant
> Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Draw a card.

**P027b** — for `proliferate` the engine would bring:
**Thrummingbird** {1}{U} — Creature — Phyrexian Bird Horror 1/1
> Flying
> Whenever this creature deals combat damage to a player, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P027c** — for `charge-counters` the engine would bring:
**Lt. Cmdr. Geordi La Forge** {2}{U} — Legendary Creature — Human Artificer 3/2
> If you would put one or more charge counters on an artifact you control, put twice that many charge counters on that artifact instead.

**P027d** — for `charge-counters` the engine would bring:
**Otherworld Atlas** {4} — Artifact — Book
> {T}: Put a charge counter on this artifact.
> {T}: Each player draws a card for each charge counter on this artifact.

**P027e** — for `graveyard-ability` the engine would bring:
**Dreams of Laguna** {1}{U} — Instant
> Surveil 1, then draw a card. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)
> Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P027f** — for `graveyard-ability` the engine would bring:
**The Indomitable** {2}{U}{U} — Legendary Artifact — Vehicle 6/6
> Trample
> Whenever a creature you control deals combat damage to a player, draw a card.
> Crew 3
> You may cast this card from your graveyard as long as you control three or more tapped Pirates and/or Vehicles.

---

### C028
**Raiding Schemes** {3}{R}{G} — Enchantment
> Each noncreature spell you cast has conspire. (As you cast a noncreature spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose new targets for the copy. A copy of a permanent spell becomes a token.)

The engine says it looks for: `noncreature`

**P028a** — for `noncreature` the engine would bring:
**Cultist's Staff** {2} — Artifact — Equipment
> Equipped creature gets +2/+2.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P028b** — for `noncreature` the engine would bring:
**Pursue Glory** {3}{R} — Instant
> Attacking creatures get +2/+0 until end of turn.
> Cycling {2} ({2}, Discard this card: Draw a card.)

---

### C029
**Tresserhorn's Lord, Returned** {2}{U}{B}{R} — Legendary Creature — Zombie Noble 10/4
> Trample, indestructible
> When Tresserhorn's Lord enters, sacrifice him unless you sacrifice three creatures, pay 3 life, and have target opponent draw three cards.
> Whenever you sacrifice a creature, draw a card.

The engine says it looks for: `tokens`, `sac-outlet`, `death-trigger`, `fixing`

**P029a** — for `tokens` the engine would bring:
**Lullmage Mentor** {1}{U}{U} — Creature — Merfolk Wizard 2/2
> Whenever a spell or ability you control counters a spell, you may create a 1/1 blue Merfolk creature token.
> Tap seven untapped Merfolk you control: Counter target spell.

**P029b** — for `tokens` the engine would bring:
**Skywise Teachings** {3}{U} — Enchantment
> Whenever you cast a noncreature spell, you may pay {1}{U}. If you do, create a 2/2 blue Djinn Monk creature token with flying.

**P029c** — for `death-trigger` the engine would bring:
**Adorned Crocodile** {4}{B} — Creature — Crocodile 5/3
> When this creature dies, create a 2/2 black Zombie Druid creature token.
> Renew — {B}, Exile this card from your graveyard: Put a +1/+1 counter on target creature. Activate only as a sorcery.

**P029d** — for `death-trigger` the engine would bring:
**Harvest Hand // Scrounged Scythe** {3} — Artifact Creature — Scarecrow // Artifact — Equipment 2/2
> When this creature dies, return it to the battlefield transformed under your control. // Equipped creature gets +1/+1.
> As long as equipped creature is a Human, it has menace. (It can't be blocked except by two or more creatures.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P029e** — for `fixing` the engine would bring:
**Relic of Sauron** {4} — Artifact
> {T}: Add two mana in any combination of {U}, {B}, and/or {R}.
> {3}, {T}: Draw two cards, then discard a card.

**P029f** — for `fixing` the engine would bring:
**Kulrath Zealot** {5}{R} — Creature — Elemental Warrior 6/5
> When this creature enters, exile the top card of your library. Until the end of your next turn, you may play that card.
> Basic landcycling {1}{R} ({1}{R}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

---

### C030
**Elektra, Daughter of the Hand** {2}{B}{B} — Legendary Creature — Human Ninja Villain 3/3
> Sneak {1}{B}{B} (You may cast this spell for {1}{B}{B} if you also return an unblocked attacker you control to hand during the declare blockers step. She enters tapped and attacking.)
> When Elektra enters, destroy target creature an opponent controls with power 3 or less.

The engine says it looks for: `etb`, `fliers`, `evasion-granting`, `has:creature+etb`

**P030a** — for `fliers` the engine would bring:
**Chardalyn Dragon** {6} — Artifact Creature — Dragon 4/4
> Flying

**P030b** — for `fliers` the engine would bring:
**Revenant** {4}{B} — Creature — Spirit */*
> Flying
> Revenant's power and toughness are each equal to the number of creature cards in your graveyard.

**P030c** — for `etb` the engine would bring:
**Apex Witchstalker** {4}{B}{B} — Creature — Wolf 6/4
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters or dies, you gain 2 life.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P030d** — for `etb` the engine would bring:
**Brain Maggot** {1}{B} — Enchantment Creature — Insect 1/1
> When this creature enters, target opponent reveals their hand and you choose a nonland card from it. Exile that card until this creature leaves the battlefield.

**P030e** — for `has:creature+etb` the engine would bring:
**Vengeful Rebel** {2}{B} — Creature — Aetherborn Warrior 3/2
> Revolt — When this creature enters, if a permanent left the battlefield under your control this turn, target creature an opponent controls gets -3/-3 until end of turn.

**P030f** — for `has:creature+etb` the engine would bring:
**Wreckage Wickerfolk** {1}{B} — Artifact Creature — Scarecrow 1/3
> Flying
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

---

### C031
**Akroan Conscriptor** {4}{R} — Creature — Human Shaman 3/2
> Heroic — Whenever you cast a spell that targets this creature, gain control of another target creature until end of turn. Untap that creature. It gains haste until end of turn.

The engine says it looks for: `heroic`, `sac-outlet`

**P031a** — for `sac-outlet` the engine would bring:
**Fodder Cannon** {4} — Artifact
> {4}, {T}, Sacrifice a creature: This artifact deals 4 damage to target creature.

**P031b** — for `sac-outlet` the engine would bring:
**Trading Post** {4} — Artifact
> {1}, {T}, Discard a card: You gain 4 life.
> {1}, {T}, Pay 1 life: Create a 0/1 white Goat creature token.
> {1}, {T}, Sacrifice a creature: Return target artifact card from your graveyard to your hand.
> {1}, {T}, Sacrifice an artifact: Draw a card.

**P031c** — for `heroic` the engine would bring:
**Cunning Maneuver** {1}{R} — Instant
> Target creature gets +3/+1 until end of turn.
> Create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P031d** — for `heroic` the engine would bring:
**Temporary Insanity** {3}{R} — Instant
> Untap target creature with power less than the number of cards in your graveyard and gain control of it until end of turn. That creature gains haste until end of turn.

---

### C032
**Soul Enervation** {3}{B} — Enchantment
> Flash
> When this enchantment enters, target creature gets -4/-4 until end of turn.
> Whenever one or more creature cards leave your graveyard, each opponent loses 1 life and you gain 1 life.

The engine says it looks for: `reanimation`, `mill`, `recursion`, `graveyard-exile`, `has:creature+graveyard-ability`

**P032a** — for `graveyard-exile` the engine would bring:
**Dread Rider** {5}{B} — Creature — Spirit Knight 3/7
> {1}{B}, {T}, Exile a creature card from your graveyard: Target opponent loses 3 life.

**P032b** — for `graveyard-exile` the engine would bring:
**Polukranos, Unchained** {2}{B}{G} — Legendary Creature — Zombie Hydra 0/0
> Polukranos enters with six +1/+1 counters on it. It escapes with twelve +1/+1 counters on it instead.
> If damage would be dealt to Polukranos while it has a +1/+1 counter on it, prevent that damage and remove that many +1/+1 counters from it.
> {1}{B}{G}: Polukranos fights another target creature.
> Escape—{4}{B}{G}, Exile six other cards from your graveyard.

**P032c** — for `has:creature+graveyard-ability` the engine would bring:
**Carrionette** {1}{B} — Creature — Skeleton 1/1
> {2}{B}{B}: Exile this card and target creature unless that creature's controller pays {2}. Activate only if this card is in your graveyard.

**P032d** — for `has:creature+graveyard-ability` the engine would bring:
**Gutterbones** {B} — Creature — Skeleton Warrior 2/1
> This creature enters tapped.
> {1}{B}: Return this card from your graveyard to your hand. Activate only during your turn and only if an opponent lost life this turn.

**P032e** — for `recursion` the engine would bring:
**Rise to Glory** {3}{W}{B} — Sorcery
> Choose one or both —
> • Return target creature card from your graveyard to the battlefield.
> • Return target Aura card from your graveyard to the battlefield.

**P032f** — for `recursion` the engine would bring:
**Swiftgear Drake** {5} — Artifact Creature — Drake 2/4
> Flying, haste
> When this creature enters, put up to one target card from a graveyard on the bottom of its owner's library.

---

### C033
**Shepherd of the Cosmos** {4}{W}{W} — Creature — Angel Warrior 3/3
> Flying
> When this creature enters, return target permanent card with mana value 2 or less from your graveyard to the battlefield.
> Foretell {3}{W} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:permanent+mv<=2`

**P033a** — for `has:permanent+mv<=2` the engine would bring:
**Donald Blake, Guise of Thor** {1}{W} — Legendary Creature — Human Doctor 1/3
> Lifelink
> Power-up — {4}{W}{W}: Put two +1/+1 counters and a flying counter on Donald Blake. He becomes a God Warrior Hero. (He loses all other creature types. Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

**P033b** — for `has:permanent+mv<=2` the engine would bring:
**Hedgewitch's Mask** {W} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Equipped creature can't be blocked by creatures with power 4 or greater.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P033c** — for `mill` the engine would bring:
**Lorehold Excavation** {R}{W} — Enchantment
> At the beginning of your end step, mill a card. If a land card was milled this way, you gain 1 life. Otherwise, this enchantment deals 1 damage to each opponent. (To mill a card, put the top card of your library into your graveyard.)
> {5}, Exile a creature card from your graveyard: Create a tapped 3/2 red and white Spirit creature token.

**P033d** — for `mill` the engine would bring:
**Devoted Grafkeeper // Departed Soulkeeper** {W}{U} — Creature — Human Peasant // Creature — Spirit 2/1
> When this creature enters, mill two cards.
> Whenever you cast a spell from your graveyard, tap target creature you don't control.
> Disturb {1}{W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> This creature can block only creatures with flying.
> If Departed Soulkeeper would be put into a graveyard from anywhere, exile it instead.

**P033e** — for `graveyard` the engine would bring:
**Jalum Tome** {3} — Artifact — Book
> {2}, {T}: Draw a card, then discard a card.

**P033f** — for `graveyard` the engine would bring:
**Goldmeadow Lookout** {3}{W} — Creature — Kithkin Spellshaper 2/2
> {W}, {T}, Discard a card: Create a 1/1 white Kithkin Soldier creature token named Goldmeadow Harrier. It has "{W}, {T}: Tap target creature."

---

### C034
**Night of the Sweets' Revenge** {3}{G} — Enchantment
> When this enchantment enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Foods you control have "{T}: Add {G}."
> {5}{G}{G}, Sacrifice this enchantment: Creatures you control get +X/+X until end of turn, where X is the number of Foods you control. Activate only as a sorcery.

The engine says it looks for: `food`

**P034a** — for `food` the engine would bring:
**Lucky the Pizza Dog** {1}{G} — Legendary Creature — Dog 2/2
> Whenever you cast a Cat, Dog, or Hero spell, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> At the beginning of each end step, if you gained life this turn, put a +1/+1 counter on Lucky.

**P034b** — for `food` the engine would bring:
**Ignis Scientia** {1}{G}{U} — Legendary Creature — Human Advisor 2/2
> When Ignis Scientia enters, look at the top six cards of your library. You may put a land card from among them onto the battlefield tapped. Put the rest on the bottom of your library in a random order.
> I've Come Up with a New Recipe! — {1}{G}{U}, {T}: Exile target card from a graveyard. If a creature card was exiled this way, create a Food token.

---

### C035
**Chalk Outline** {3}{G} — Enchantment
> Whenever one or more creature cards leave your graveyard, create a 2/2 white and blue Detective creature token, then investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

The engine says it looks for: `reanimation`, `recursion`, `graveyard-exile`, `has:creature+graveyard-ability`

**P035a** — for `reanimation` the engine would bring:
**The Inner Light** {3}{G}{W} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Return target green or white creature card from your graveyard to the battlefield.
> II — Choose target creature. Whenever it deals combat damage to a player this turn, you draw that many cards.
> III — You gain life equal to the greatest power among creatures you control. Create a Treasure token.

**P035b** — for `reanimation` the engine would bring:
**Cauldron of Essence** {1}{B}{G} — Artifact
> Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.
> {1}{B}{G}, {T}, Sacrifice a creature: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.

**P035c** — for `graveyard-exile` the engine would bring:
**Vitu-Ghazi Inspector** {1}{G} — Creature — Elf Detective 1/3
> As an additional cost to cast this spell, you may collect evidence 6. (Exile cards with total mana value 6 or greater from your graveyard.)
> Reach
> When this creature enters, if evidence was collected, put a +1/+1 counter on target creature and you gain 2 life.

**P035d** — for `graveyard-exile` the engine would bring:
**Split the Spoils** {2}{G} — Sorcery
> Exile up to five target permanent cards from your graveyard and separate them into two piles. An opponent chooses one of those piles. Put that pile into your hand and the other into your graveyard. (Piles can be empty.)

**P035e** — for `recursion` the engine would bring:
**Season of Renewal** {2}{G} — Instant
> Choose one or both —
> • Return target creature card from your graveyard to your hand.
> • Return target enchantment card from your graveyard to your hand.

**P035f** — for `recursion` the engine would bring:
**Cartographer** {2}{G} — Creature — Human 2/2
> When this creature enters, you may return target land card from your graveyard to your hand.

---

### C036
**Magmatic Sinkhole** {5}{R} — Instant
> Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
> Magmatic Sinkhole deals 5 damage to target creature or planeswalker.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P036a** — for `graveyard` the engine would bring:
**Hearth Elemental // Stoke Genius** {5}{R} // {1}{R} — Creature — Elemental // Sorcery — Adventure 4/5
> This spell costs {X} less to cast, where X is the number of cards in your graveyard that are instant cards, sorcery cards, and/or have an Adventure. // Discard your hand, then draw two cards. (Then exile this card. You may cast the creature later from exile.)

**P036b** — for `graveyard` the engine would bring:
**Coastal Bulwark** {2} — Artifact Creature — Wall 1/3
> Defender
> This creature gets +2/+0 as long as you control an Island.
> {2}, {T}: Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

**P036c** — for `mill` the engine would bring:
**Maestros Charm** {U}{B}{R} — Instant
> Choose one —
> • Look at the top five cards of your library. Put one of those cards into your hand and the rest into your graveyard.
> • Each opponent loses 3 life and you gain 3 life.
> • Maestros Charm deals 5 damage to target creature or planeswalker.

**P036d** — for `mill` the engine would bring:
**Scion of the Ur-Dragon** {W}{U}{B}{R}{G} — Legendary Creature — Dragon Avatar 4/4
> Flying
> {2}: Search your library for a Dragon permanent card and put it into your graveyard. If you do, Scion of the Ur-Dragon becomes a copy of that card until end of turn. Then shuffle.

**P036e** — for `discard` the engine would bring:
**Bloodfire Mentor** {2}{R} — Creature — Efreet Shaman 0/5
> {2}{U}, {T}: Draw a card, then discard a card.

**P036f** — for `discard` the engine would bring:
**Network Terminal** {3} — Artifact
> {T}: Add one mana of any color.
> {1}, {T}, Tap another untapped artifact you control: Draw a card, then discard a card.

---

### C037
**Magmablood Archaic** {2/R}{2/R}{2/R} — Creature — Avatar 2/2
> Reach, trample
> Converge — This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.
> Whenever you cast an instant or sorcery spell, creatures you control get +1/+0 until end of turn for each color of mana spent to cast that spell.

The engine says it looks for: `spells`, `five-color`

**P037a** — for `five-color` the engine would bring:
**Dragonstorm Globe** {3} — Artifact
> Each Dragon you control enters with an additional +1/+1 counter on it.
> {T}: Add one mana of any color.

**P037b** — for `five-color` the engine would bring:
**Prismatic Lens** {2} — Artifact
> {T}: Add {C}.
> {1}, {T}: Add one mana of any color.

**P037c** — for `spells` the engine would bring:
**Wandering Archaic // Explore the Vastlands** {5} — Creature — Avatar // Sorcery 4/4
> Whenever an opponent casts an instant or sorcery spell, they may pay {2}. If they don't, you may copy that spell. You may choose new targets for the copy. // Each player looks at the top five cards of their library and may reveal a land card and/or an instant or sorcery card from among them. Each player puts the cards they revealed this way into their hand and the rest on the bottom of their library in a random order. Each player gains 3 life.

**P037d** — for `spells` the engine would bring:
**Bituminous Blast** {3}{B}{R} — Instant
> Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
> Bituminous Blast deals 4 damage to target creature.

---

### C038
**Tadeas, Juniper Ascendant** {2}{G}{W} — Legendary Creature — Human Monk 1/3
> Reach
> Tadeas has hexproof unless it's attacking.
> Whenever a creature you control with reach attacks, untap it and it can't be blocked by creatures with greater power this combat.
> Whenever one or more creatures you control deal combat damage to a player, draw a card.

The engine says it looks for: `has:creature+reach`, `evasion`, `attackers`

**P038a** — for `attackers` the engine would bring:
**Impostor of the Sixth Pride** {1}{W} — Creature — Shapeshifter 3/1
> Changeling (This card is every creature type.)

**P038b** — for `attackers` the engine would bring:
**M'Ress, Crew Coordinator** {4}{W} — Legendary Creature — Caitian Officer 4/4
> Landfall — Whenever a land you control enters, create two 1/1 red Officer creature tokens.

**P038c** — for `has:creature+reach` the engine would bring:
**Giant Ladybug** {2}{G} — Creature — Insect 4/1
> Reach
> When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

**P038d** — for `has:creature+reach` the engine would bring:
**Graverobber Spider** {3}{G} — Creature — Spider 2/4
> Reach
> {3}{B}: This creature gets +X/+X until end of turn, where X is the number of creature cards in your graveyard. Activate only once each turn.

**P038e** — for `evasion` the engine would bring:
**Angel of Mercy** {4}{W} — Creature — Angel 3/3
> Flying
> When this creature enters, you gain 3 life.

**P038f** — for `evasion` the engine would bring:
**Giant Dustwasp** {3}{G}{G} — Creature — Insect 3/3
> Flying
> Suspend 4—{1}{G} (Rather than cast this card from your hand, you may pay {1}{G} and exile it with four time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)

---

### C039
**Isu the Abominable** {3}{U}{U} — Legendary Snow Creature — Yeti 5/5
> You may look at the top card of your library any time.
> You may play snow lands and cast snow spells from the top of your library.
> Whenever another snow permanent you control enters, you may pay {G}, {W}, or {U}. If you do, put a +1/+1 counter on Isu.

The engine says it looks for: `snow`, `has:land+snow`, `has:permanent+snow`, `top-manipulation`

**P039a** — for `snow` the engine would bring:
**Graven Lore** {3}{U}{U} — Snow Instant
> Scry X, where X is the amount of {S} spent to cast this spell, then draw three cards. ({S} is mana from a snow source.)

**P039b** — for `snow` the engine would bring:
**Pilfering Hawk** {1}{U} — Snow Creature — Bird 1/2
> Flying
> {S}, {T}: Draw a card, then discard a card. ({S} can be paid with one mana from a snow source.)

(no card in the pool supplies `has:land+snow`)

**P039e** — for `top-manipulation` the engine would bring:
**Aqueous Form** {U} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't be blocked.
> Whenever enchanted creature attacks, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P039f** — for `top-manipulation` the engine would bring:
**Djinn of the Fountain** {4}{U}{U} — Creature — Djinn 4/4
> Flying
> Whenever you cast an instant or sorcery spell, choose one —
> • This creature gets +1/+1 until end of turn.
> • Exile this creature. Return it to the battlefield under its owner's control at the beginning of the next end step.
> • Scry 1.

---

### C040
**Howling Galefang** {2}{G}{G} — Creature — Beast 4/4
> Vigilance
> This creature has haste as long as you own a card in exile that has an Adventure.

The engine says it looks for: `adventure`

**P040a** — for `adventure` the engine would bring:
**Colossal Badger // Dig Deep** {5}{G} // {1}{G} — Creature — Badger // Sorcery — Adventure 6/5
> When this creature enters, you gain 3 life. // Choose target creature. Mill four cards, then put a +1/+1 counter on that creature for each creature card milled this way.

**P040b** — for `adventure` the engine would bring:
**Rosethorn Acolyte // Seasonal Ritual** {2}{G} // {G} — Creature — Elf Druid // Sorcery — Adventure 2/3
> {T}: Add one mana of any color. // Add one mana of any color. (Then exile this card. You may cast the creature later from exile.)

---

### C041
**Grim Strider** {3}{B} — Creature — Horror 6/6
> This creature gets -1/-1 for each card in your hand.

The engine says it looks for: `discard`, `empty-hand`, `hand-size`

**P041a** — for `hand-size` the engine would bring:
**Jenova, Ancient Calamity** {2}{B}{G} — Legendary Creature — Alien 1/5
> At the beginning of combat on your turn, put a number of +1/+1 counters equal to Jenova's power on up to one other target creature. That creature becomes a Mutant in addition to its other types.
> Whenever a Mutant you control dies during your turn, you draw cards equal to its power.

**P041b** — for `hand-size` the engine would bring:
**Contaminated Drink** {X}{U}{B} — Instant
> Draw X cards, then you get half X rad counters, rounded up.

**P041c** — for `discard` the engine would bring:
**Iron-Shield Elf** {1}{B} — Creature — Elf Warrior 3/1
> Discard a card: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it. If its toughness is 0 or less, it still dies.)

**P041d** — for `discard` the engine would bring:
**Obsessive Stitcher** {1}{U}{B} — Creature — Human Wizard 0/3
> {T}: Draw a card, then discard a card.
> {2}{U}{B}, {T}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield.

**P041e** — for `empty-hand` the engine would bring:
**Tragic Fall** {1}{B} — Instant
> Target creature gets -3/-3 until end of turn.
> Hellbent — That creature gets -13/-13 until end of turn instead if you have no cards in hand.

**P041f** — for `empty-hand` the engine would bring:
**Bandit's Talent** {1}{B} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> When this Class enters, each opponent discards two cards unless they discard a nonland card.
> {B}: Level 2
> At the beginning of each opponent's upkeep, if that player has one or fewer cards in hand, they lose 2 life.
> {3}{B}: Level 3
> At the beginning of your draw step, draw an additional card for each opponent who has one or fewer cards in hand.

---

### C042
**Alchemist's Talent** {3}{R} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> When this Class enters, create two tapped Treasure tokens.
> {1}{R}: Level 2
> Treasures you control have "{T}, Sacrifice this artifact: Add two mana of any one color."
> {4}{R}: Level 3
> Whenever you cast a spell, if mana from a Treasure was spent to cast it, this Class deals damage equal to that spell's mana value to each opponent.

The engine says it looks for: `treasure`

**P042a** — for `treasure` the engine would bring:
**Bottle-Cap Blast** {4}{R} — Instant
> Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
> Bottle-Cap Blast deals 5 damage to any target. If excess damage was dealt to a permanent this way, create that many tapped Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

**P042b** — for `treasure` the engine would bring:
**Meticulous Artisan** {3}{R} — Creature — Djinn Artificer 3/3
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C043
**Retriever Phoenix** {3}{R} — Creature — Phoenix 2/2
> Flying, haste
> When this creature enters, if you cast it, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)
> As long as this card is in your graveyard, if you would learn, you may instead return this card to the battlefield.

The engine says it looks for: `lessons`, `learn`, `discard`, `mill`

**P043a** — for `learn` the engine would bring:
**Academic Dispute** {R} — Instant
> Target creature blocks this turn if able. You may have it gain reach until end of turn.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P043b** — for `learn` the engine would bring:
**First Day of Class** {1}{R} — Instant
> Whenever a creature you control enters this turn, put a +1/+1 counter on it and it gains haste until end of turn.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P043c** — for `mill` the engine would bring:
**Tetzin, Gnome Champion // The Golden-Gear Colossus** {U}{R}{W} — Legendary Artifact Creature — Gnome // Legendary Artifact Creature — Gnome 2/2
> Whenever Tetzin or another double-faced artifact you control enters, mill three cards. You may put an artifact card from among them into your hand.
> Craft with six artifacts {4} ({4}, Exile this artifact, Exile the six from among other permanents you control and/or cards from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Vigilance, trample
> Whenever The Golden-Gear Colossus enters or attacks, transform up to one other target double-faced artifact you control. Create two 1/1 colorless Gnome artifact creature tokens.

**P043d** — for `mill` the engine would bring:
**Necron Monolith** {7} — Artifact — Vehicle 7/7
> Flying, indestructible
> Eternity Gate — Whenever this Vehicle attacks, mill three cards. For each creature card milled this way, create a 2/2 black Necron Warrior artifact creature token.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

**P043e** — for `discard` the engine would bring:
**Seize the Spoils** {2}{R} — Sorcery
> As an additional cost to cast this spell, discard a card.
> Draw two cards and create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P043f** — for `discard` the engine would bring:
**Azra Oddsmaker** {1}{B}{R} — Creature — Azra Warrior 3/3
> At the beginning of combat on your turn, you may discard a card. If you do, choose a creature. Whenever that creature deals combat damage to a player this turn, you draw two cards.

---

### C044
**Young Necromancer** {4}{B} — Creature — Human Warlock 2/3
> When this creature enters, you may exile two cards from your graveyard. When you do, return target creature card from your graveyard to the battlefield.

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:creature+mv>=5`

**P044a** — for `has:creature+mv>=5` the engine would bring:
**Hive Mind Coprocessor** {4}{B} — Artifact Creature — Borg 4/4
> Artifact creatures you control have "Whenever this creature deals combat damage to a player, you may pay 1 life. If you do, draw a card."

**P044b** — for `has:creature+mv>=5` the engine would bring:
**Cat-Gator** {6}{B} — Creature — Fish Crocodile 3/2
> Lifelink
> When this creature enters, it deals damage equal to the number of Swamps you control to any target.

**P044c** — for `discard` the engine would bring:
**Stromkirk Condemned** {B}{B} — Creature — Vampire Horror 2/2
> Discard a card: Vampires you control get +1/+1 until end of turn. Activate only once each turn.

**P044d** — for `discard` the engine would bring:
**Whispering Madness** {2}{U}{B} — Sorcery
> Each player discards their hand, then draws cards equal to the greatest number of cards a player discarded this way.
> Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

**P044e** — for `mill` the engine would bring:
**Ashiok, Dream Render** {1}{U/B}{U/B} — Legendary Planeswalker — Ashiok
> Spells and abilities your opponents control can't cause their controller to search their library.
> −1: Target player mills four cards. Then exile each opponent's graveyard.

**P044f** — for `mill` the engine would bring:
**Screaming Shield** {1} — Artifact — Equipment
> Equipped creature gets +0/+3 and has "{2}, {T}: Target player mills three cards."
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

---

### C045
**Dredging Claw** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has menace. (It can't be blocked except by two or more creatures.)
> Whenever a creature enters from your graveyard, you may attach this Equipment to it.
> Equip {1}{B} ({1}{B}: Attach to target creature you control. Equip only as a sorcery.)

The engine says it looks for: `graveyard`, `saboteur`, `reanimation`

**P045a** — for `graveyard` the engine would bring:
**Sludge Titan** {4}{B/G}{B/G} — Creature — Zombie Giant 6/6
> Trample
> Whenever this creature enters or attacks, mill five cards. You may put a creature card and/or a land card from among them into your hand.

**P045b** — for `graveyard` the engine would bring:
**Evangel of Synthesis** {U}{B} — Creature — Phyrexian Human Cleric 2/3
> When this creature enters, draw a card, then discard a card.
> As long as you've drawn two or more cards this turn, this creature gets +1/+0 and has menace.

**P045c** — for `saboteur` the engine would bring:
**Headless Specter** {1}{B}{B} — Creature — Specter 2/2
> Flying
> Hellbent — Whenever this creature deals combat damage to a player, if you have no cards in hand, that player discards a card at random.

**P045d** — for `saboteur` the engine would bring:
**Yuan-Ti Fang-Blade** {2}{B} — Creature — Snake Rogue 2/2
> Deathtouch
> Whenever this creature deals combat damage to a player, venture into the dungeon. (Enter the first room or advance to the next room.)

**P045e** — for `reanimation` the engine would bring:
**Claim // Fame** {B} // {1}{R} — Sorcery // Sorcery
> Return target creature card with mana value 2 or less from your graveyard to the battlefield. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Target creature gets +2/+0 and gains haste until end of turn.

**P045f** — for `reanimation` the engine would bring:
**Whisper, Blood Liturgist** {3}{B} — Legendary Creature — Human Cleric 2/2
> {T}, Sacrifice two creatures: Return target creature card from your graveyard to the battlefield.

---

### C046
**Desperate Bloodseeker** {1}{B} — Creature — Vampire 2/2
> Lifelink
> When this creature enters, target player mills two cards. (They put the top two cards of their library into their graveyard.)

The engine says it looks for: `graveyard`, `graveyard-ability`

**P046a** — for `graveyard` the engine would bring:
**Technomancer** {5}{B}{B} — Artifact Creature — Necron Wizard 5/1
> When this creature enters, mill three cards, then return any number of artifact creature cards with total mana value 6 or less from your graveyard to the battlefield.

**P046b** — for `graveyard` the engine would bring:
**Colossal Grave-Reaver** {6}{B}{G} — Creature — Dragon 7/6
> Flying
> Whenever this creature enters or attacks, mill three cards.
> Whenever one or more creature cards are put into your graveyard from your library, put one of them onto the battlefield.

**P046c** — for `graveyard-ability` the engine would bring:
**Merchant of Many Hats** {1}{B} — Creature — Human Peasant Ally 2/2
> {2}{B}: Return this card from your graveyard to your hand.

**P046d** — for `graveyard-ability` the engine would bring:
**Rot Farm Skeleton** {2}{B}{G} — Creature — Plant Skeleton 4/1
> This creature can't block.
> {2}{B}{G}, Mill four cards: Return this card from your graveyard to the battlefield. Activate only as a sorcery.

---

### C047
**Unnatural Moonrise** {R}{G} — Sorcery
> It becomes night. Until end of turn, target creature gets +1/+0 and gains trample and "Whenever this creature deals combat damage to a player, draw a card."
> Flashback {2}{R}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `day-night`, `discard`, `mill`, `has:creature+daybound`

**P047a** — for `day-night` the engine would bring:
**Burly Breaker // Dire-Strain Demolisher** {3}{G}{G} — Creature — Human Werewolf // Creature — Werewolf 6/5
> Ward {1} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Ward {3} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {3}.)
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P047b** — for `day-night` the engine would bring:
**Wolfkin Outcast // Wedding Crasher** {5}{G} — Creature — Human Werewolf // Creature — Werewolf 5/4
> This spell costs {2} less to cast if you control a Wolf or Werewolf.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever this creature or another Wolf or Werewolf you control dies, draw a card.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P047c** — for `mill` the engine would bring:
**Grisly Salvage** {B}{G} — Instant
> Reveal the top five cards of your library. You may put a creature or land card from among them into your hand. Put the rest into your graveyard.

**P047d** — for `mill` the engine would bring:
**Glowspore Shaman** {B}{G} — Creature — Elf Shaman 3/1
> When this creature enters, mill three cards. You may put a land card from your graveyard on top of your library. (To mill a card, put the top card of your library into your graveyard.)

**P047e** — for `has:creature+daybound` the engine would bring:
**Tavern Ruffian // Tavern Smasher** {3}{R} — Creature — Human Warrior Werewolf // Creature — Werewolf 2/5
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P047f** — for `has:creature+daybound` the engine would bring:
**Outland Liberator // Frenzied Trapbreaker** {1}{G} — Creature — Human Werewolf // Creature — Werewolf 2/2
> {1}, Sacrifice this creature: Destroy target artifact or enchantment.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // {1}, Sacrifice this creature: Destroy target artifact or enchantment.
> Whenever this creature attacks, destroy target artifact or enchantment defending player controls.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

---

### C048
**Autumnal Gloom // Ancient of the Equinox** {2}{G} — Enchantment // Creature — Treefolk
> {B}: Mill a card.
> Delirium — At the beginning of your end step, if there are four or more card types among cards in your graveyard, transform this enchantment. // Trample, hexproof

The engine says it looks for: `graveyard`, `mill`, `graveyard-ability`, `graveyard-types`

**P048a** — for `mill` the engine would bring:
**Colossal Grave-Reaver** {6}{B}{G} — Creature — Dragon 7/6
> Flying
> Whenever this creature enters or attacks, mill three cards.
> Whenever one or more creature cards are put into your graveyard from your library, put one of them onto the battlefield.

**P048b** — for `mill` the engine would bring:
**In the Presence of Ages** {2}{G} — Instant
> Reveal the top four cards of your library. You may put a creature card and/or a land card from among them into your hand. Put the rest into your graveyard.

**P048c** — for `graveyard-types` the engine would bring:
**Indatha Crystal** {3} — Artifact
> {T}: Add {W}, {B}, or {G}.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P048d** — for `graveyard-types` the engine would bring:
**Path to the World Tree** {1}{G} — Enchantment
> When this enchantment enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}{W}{U}{B}{R}{G}, Sacrifice this enchantment: You gain 2 life and draw two cards. Target opponent loses 2 life. This enchantment deals 2 damage to up to one target creature. You create a 2/2 green Bear creature token.

**P048e** — for `graveyard-ability` the engine would bring:
**Worm Harvest** {2}{B/G}{B/G}{B/G} — Sorcery
> Create a 1/1 black and green Worm creature token for each land card in your graveyard.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

**P048f** — for `graveyard-ability` the engine would bring:
**Genju of the Cedars** {G} — Enchantment — Aura
> Enchant Forest
> {2}: Enchanted Forest becomes a 4/4 green Spirit creature until end of turn. It's still a land.
> When enchanted Forest is put into a graveyard, you may return this card from your graveyard to your hand.

---

### C049
**Lt. Cmdr. Geordi La Forge** {2}{U} — Legendary Creature — Human Artificer 3/2
> If you would put one or more charge counters on an artifact you control, put twice that many charge counters on that artifact instead.

The engine says it looks for: `charge-counters`, `proliferate`

**P049a** — for `proliferate` the engine would bring:
**Guildpact Informant** {2}{U} — Creature — Faerie Rogue 1/1
> Flying
> Whenever this creature deals combat damage to a player or planeswalker, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P049b** — for `proliferate` the engine would bring:
**Recon Craft Theta** {4} — Artifact — Vehicle 4/4
> Flying
> When this Vehicle enters, create a 0/0 blue Alien creature token. Put a +1/+1 counter on it.
> Whenever this Vehicle attacks, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Crew 2

**P049c** — for `charge-counters` the engine would bring:
**Lux Cannon** {4} — Artifact
> {T}: Put a charge counter on this artifact.
> {T}, Remove three charge counters from this artifact: Destroy target permanent.

**P049d** — for `charge-counters` the engine would bring:
**Optimization Annex** {1}{U} — Artifact Creature — Borg 1/3
> If one or more charge counters would be put on an artifact you control, that many plus one charge counters are put on it instead.

---

### C050
**General Traag, Heart of Stone** {3}{R}{R} — Legendary Artifact Creature — Elemental Soldier 4/3
> Trample
> When General Traag enters, you may sacrifice another artifact. When you do, General Traag deals 4 damage to target creature.

The engine says it looks for: `artifacts`, `artifact-tokens`, `has:card+treasure|food|clues`

**P050a** — for `artifact-tokens` the engine would bring:
**Replicator** {2} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}, {T}: Create a tapped token that's a copy of target token you control.

**P050b** — for `artifact-tokens` the engine would bring:
**Treasure Map // Treasure Cove** {2} — Artifact // Land
> {1}, {T}: Scry 1. Put a landmark counter on this artifact. Then if there are three or more landmark counters on it, remove those counters, transform this artifact, and create three Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.") // (Transforms from Treasure Map.)
> {T}: Add {C}.
> {T}, Sacrifice a Treasure: Draw a card.

**P050c** — for `has:card+treasure|food|clues` the engine would bring:
**Gleaming Barrier** {2} — Artifact Creature — Wall 0/4
> Defender
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P050d** — for `has:card+treasure|food|clues` the engine would bring:
**Pirate's Pillage** {3}{R} — Sorcery
> As an additional cost to cast this spell, discard a card.
> Draw two cards and create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

**P050e** — for `artifacts` the engine would bring:
**Warrior's Blades** {2}{R}{W} — Artifact — Equipment
> When this Equipment enters, it deals 3 damage to any target and you gain 3 life.
> Equipped creature gets +2/+1.
> Equip {3}. This ability costs {1} less to activate for each +1/+1 counter on the creature it targets.

**P050f** — for `artifacts` the engine would bring:
**Ichor Wellspring** {2} — Artifact
> When this artifact enters or is put into a graveyard from the battlefield, draw a card.

---

### C051
**Portcullis Vine** {G} — Creature — Plant Wall 0/3
> Defender (This creature can't attack.)
> {2}, {T}, Sacrifice a creature with defender: Draw a card.

The engine says it looks for: `defender`, `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`

**P051a** — for `death-payoff` the engine would bring:
**Sek'Kuar, Deathkeeper** {2}{B}{R}{G} — Legendary Creature — Orc Shaman 4/3
> Whenever another nontoken creature you control dies, create a 3/1 black and red Graveborn creature token with haste.

**P051b** — for `death-payoff` the engine would bring:
**Cauldron of Essence** {1}{B}{G} — Artifact
> Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.
> {1}{B}{G}, {T}, Sacrifice a creature: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.

**P051c** — for `death-trigger` the engine would bring:
**Seed Guardian** {2}{G}{G} — Creature — Elemental 3/4
> Reach
> When this creature dies, create an X/X green Elemental creature token, where X is the number of creature cards in your graveyard.

**P051d** — for `death-trigger` the engine would bring:
**Penumbra Spider** {2}{G}{G} — Creature — Spider 2/4
> Reach
> When this creature dies, create a 2/4 black Spider creature token with reach.

**P051e** — for `defender` the engine would bring:
**Traproot Kami** {G} — Creature — Spirit 0/*
> Defender; reach (This creature can block creatures with flying.)
> Traproot Kami's toughness is equal to the number of Forests on the battlefield.

**P051f** — for `defender` the engine would bring:
**The Guardian of Forever** {3} — Legendary Artifact Creature — Construct 0/6
> Defender
> {4}, Sacrifice another nontoken creature: Return that card to the battlefield under its owner's control at the beginning of the next end step.

---

### C052
**Tempered Sliver** {2}{G} — Creature — Sliver 2/2
> Sliver creatures you control have "Whenever this creature deals combat damage to a player, put a +1/+1 counter on it."

The engine says it looks for: `tribe-sliver`

**P052a** — for `tribe-sliver` the engine would bring:
**Three Tree Mascot** {2} — Artifact Creature — Shapeshifter 2/1
> Changeling (This card is every creature type.)
> {1}: Add one mana of any color. Activate only once each turn.

**P052b** — for `tribe-sliver` the engine would bring:
**Darkheart Sliver** {B}{G} — Creature — Sliver 2/2
> All Slivers have "Sacrifice this permanent: You gain 3 life."

---

### C053
**Force of Virtue** {2}{W}{W} — Enchantment
> If it's not your turn, you may exile a white card from your hand rather than pay this spell's mana cost.
> Flash
> Creatures you control get +1/+1.

The engine says it looks for: `tokens`

**P053a** — for `tokens` the engine would bring:
**Flayer Husk** {1} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +1/+1.
> Equip {2}

**P053b** — for `tokens` the engine would bring:
**Spider-Girl, Legacy Hero** {G}{W} — Legendary Creature — Spider Human Hero 2/2
> During your turn, Spider-Girl has flying.
> When Spider-Girl leaves the battlefield, create a 1/1 green and white Human Citizen creature token.

---

### C054
**Moonblade Shinobi** {3}{U} — Creature — Human Ninja 3/2
> Ninjutsu {2}{U} ({2}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, create a 1/1 blue Illusion creature token with flying.

The engine says it looks for: `evasion`, `evasion-granting`, `has:creature+evasion+mv<=2`, `fliers`

**P054a** — for `fliers` the engine would bring:
**Lightning Stormkin** {U}{R} — Creature — Elemental Wizard 2/2
> Flying
> Haste (This creature can attack and {T} as soon as it comes under your control.)

**P054b** — for `fliers` the engine would bring:
**Gilded Drake** {1}{U} — Creature — Drake 3/3
> Flying
> When this creature enters, exchange control of this creature and up to one target creature an opponent controls. If you don't or can't make an exchange, sacrifice this creature. This ability still resolves if its target becomes illegal.

**P054c** — for `evasion-granting` the engine would bring:
**Flight Spellbomb** {1} — Artifact
> {T}, Sacrifice this artifact: Target creature gains flying until end of turn.
> When this artifact is put into a graveyard from the battlefield, you may pay {U}. If you do, draw a card.

**P054d** — for `evasion-granting` the engine would bring:
**Venser, Corpse Puppet** {U}{B} — Legendary Creature — Phyrexian Zombie Wizard 1/3
> Lifelink, toxic 1
> Whenever you proliferate, choose one —
> • If you don't control a creature named The Hollow Sentinel, create The Hollow Sentinel, a legendary 3/3 colorless Phyrexian Golem artifact creature token.
> • Target artifact creature you control gains flying and lifelink until end of turn.

**P054e** — for `has:creature+evasion+mv<=2` the engine would bring:
**Fog Bank** {1}{U} — Creature — Wall 0/2
> Defender (This creature can't attack.)
> Flying
> Prevent all combat damage that would be dealt to and dealt by this creature.

**P054f** — for `has:creature+evasion+mv<=2` the engine would bring:
**Nightveil Sprite** {1}{U} — Creature — Faerie Rogue 1/2
> Flying
> Whenever this creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

---

### C055
**Festerleech** {B} — Creature — Zombie Leech 1/1
> Whenever this creature deals combat damage to a player, you mill two cards.
> {1}{B}: This creature gets +2/+2 until end of turn. Activate only once each turn.

The engine says it looks for: `evasion-granting`, `graveyard-ability`

**P055a** — for `evasion-granting` the engine would bring:
**Defiler of Flesh** {2}{B}{B} — Creature — Phyrexian Horror 4/4
> Menace
> As an additional cost to cast black permanent spells, you may pay 2 life. Those spells cost {B} less to cast if you paid life this way. This effect reduces only the amount of black mana you pay.
> Whenever you cast a black permanent spell, target creature you control gets +1/+1 and gains menace until end of turn.

**P055b** — for `evasion-granting` the engine would bring:
**Nazgûl Battle-Mace** {5} — Artifact — Equipment
> Equipped creature has menace, deathtouch, annihilator 1, and "Whenever an opponent sacrifices a nontoken permanent, put that card onto the battlefield under your control unless that player pays 3 life." (Whenever a creature with annihilator 1 attacks, defending player sacrifices a permanent of their choice.)
> Equip {3}

**P055c** — for `graveyard-ability` the engine would bring:
**Bloodghast** {B}{B} — Creature — Vampire Spirit 2/1
> This creature can't block.
> This creature has haste as long as an opponent has 10 or less life.
> Landfall — Whenever a land you control enters, you may return this card from your graveyard to the battlefield.

**P055d** — for `graveyard-ability` the engine would bring:
**Filth** {3}{B} — Creature — Incarnation 2/2
> Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
> As long as this card is in your graveyard and you control a Swamp, creatures you control have swampwalk.

---

### C056
**Interface Ace** {1}{W} — Artifact Creature — Robot Pilot 0/4
> This creature saddles Mounts and crews Vehicles using its toughness rather than its power.
> Whenever this creature becomes tapped during your turn, untap it. This ability triggers only once each turn.

The engine says it looks for: `vehicles`, `has:mount`, `taps-own`

**P056a** — for `taps-own` the engine would bring:
**The Wandering Rescuer** {3}{W}{W} — Legendary Creature — Human Samurai Noble 3/4
> Flash
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Double strike
> Other tapped creatures you control have hexproof.

**P056b** — for `taps-own` the engine would bring:
**Clever Concealment** {2}{W}{W} — Instant
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Any number of target nonland permanents you control phase out. (Treat them and anything attached to them as though they don't exist until your next turn.)

**P056c** — for `vehicles` the engine would bring:
**Skyseer's Chariot** {1}{W} — Artifact — Vehicle 3/3
> Flying
> As this Vehicle enters, choose a nonland card name.
> Activated abilities of sources with the chosen name cost {2} more to activate.
> Crew 2

**P056d** — for `vehicles` the engine would bring:
**Cloudspire Skycycle** {2}{R}{W} — Artifact — Vehicle 2/3
> Flying
> When this Vehicle enters, distribute two +1/+1 counters among one or two other target Vehicles and/or creatures you control.
> Crew 1

**P056e** — for `has:mount` the engine would bring:
**Impostor of the Sixth Pride** {1}{W} — Creature — Shapeshifter 3/1
> Changeling (This card is every creature type.)

**P056f** — for `has:mount` the engine would bring:
**Brightfield Mustang** {3}{W} — Creature — Horse Mount 3/3
> Whenever this creature attacks while saddled, untap it and put a +1/+1 counter on it.
> Saddle 1 (Tap any number of other creatures you control with total power 1 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

---

### C057
**Infernal Pet** {2}{B} — Creature — Imp 2/2
> Whenever you cast your second spell each turn, put a +1/+1 counter on this creature and it gains flying until end of turn.

The engine says it looks for: `second-spell`

**P057a** — for `second-spell` the engine would bring:
**Costly Plunder** {1}{B} — Instant
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Draw two cards.

**P057b** — for `second-spell` the engine would bring:
**Grisly Sigil** {B} — Sorcery
> Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell and you may choose a new target for the copy.)
> Choose target creature or planeswalker. If it was dealt noncombat damage this turn, Grisly Sigil deals 3 damage to it and you gain 3 life. Otherwise, Grisly Sigil deals 1 damage to it and you gain 1 life.

---

### C058
**Ahn-Crop Champion** {2}{G}{W} — Creature — Human Warrior 4/4
> You may exert this creature as it attacks. When you do, untap all other creatures you control. (An exerted creature won't untap during your next untap step.)

The engine says it looks for: `tap-ability`

**P058a** — for `tap-ability` the engine would bring:
**Deepwood Drummer** {1}{G} — Creature — Human Spellshaper 1/1
> {G}, {T}, Discard a card: Target creature gets +2/+2 until end of turn.

**P058b** — for `tap-ability` the engine would bring:
**Urianger Augurelt** {W}{U} — Legendary Creature — Elf Advisor 1/3
> Whenever you play a land from exile or cast a spell from exile, you gain 2 life.
> Draw Arcanum — {T}: Look at the top card of your library. You may exile it face down.
> Play Arcanum — {T}: Until end of turn, you may play cards exiled with Urianger Augurelt. Spells you cast this way cost {2} less to cast.

---

### C059
**Shrapnel Blast** {1}{R} — Instant
> As an additional cost to cast this spell, sacrifice an artifact.
> Shrapnel Blast deals 5 damage to any target.

The engine says it looks for: `artifacts`, `has:card+treasure|food|clues`

**P059a** — for `artifacts` the engine would bring:
**Goblin Morningstar** {1}{R} — Artifact — Equipment
> Equipped creature gets +1/+0 and has trample.
> Equip {1}{R}
> When this Equipment enters, roll a d20.
> 1—9 | Create a 1/1 red Goblin creature token.
> 10—20 | Create a 1/1 red Goblin creature token, then attach this Equipment to it.

**P059b** — for `artifacts` the engine would bring:
**Camera Launcher** {3} — Artifact Creature — Construct 2/2
> Exhaust — {3}: Put a +1/+1 counter on this creature. Create a 1/1 colorless Thopter artifact creature token with flying. (Activate each exhaust ability only once.)

**P059c** — for `has:card+treasure|food|clues` the engine would bring:
**Plundering Barbarian** {2}{R} — Creature — Dwarf Barbarian 2/2
> When this creature enters, choose one —
> • Smash the Chest — Destroy target artifact.
> • Pry It Open — Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P059d** — for `has:card+treasure|food|clues` the engine would bring:
**Luck Bobblehead** {3} — Artifact — Bobblehead
> {T}: Add one mana of any color.
> {1}, {T}: Roll X six-sided dice, where X is the number of Bobbleheads you control. Create a tapped Treasure token for each even result. If you rolled 6 exactly seven times, you win the game.

---

### C060
**Biorganic Carapace** {2}{W}{U} — Artifact — Equipment
> When this Equipment enters, attach it to target creature you control.
> Equipped creature gets +2/+2 and has "Whenever this creature deals combat damage to a player, draw a card for each modified creature you control." (Equipment, Auras you control, and counters are modifications.)
> Equip {2}

The engine says it looks for: `counters`, `has:card+counter-giver|equipment|auras`, `evasion`

**P060a** — for `evasion` the engine would bring:
**Boreas Charger** {2}{W} — Creature — Pegasus 2/1
> Flying
> When this creature leaves the battlefield, choose an opponent who controls more lands than you. Search your library for a number of Plains cards equal to the difference, reveal those cards, put one of them onto the battlefield tapped and the rest into your hand, then shuffle.

**P060b** — for `evasion` the engine would bring:
**Azorius Skyguard** {4}{W}{U} — Creature — Human Knight 3/3
> Flying, first strike
> Creatures your opponents control get -1/-0.

**P060c** — for `counters` the engine would bring:
**Dutiful Knowledge Seeker** {2}{U} — Creature — Fox Spirit 2/2
> Whenever one or more cards are put into a library from anywhere, put a +1/+1 counter on this creature.
> {3}: Put target card from a graveyard on the bottom of its owner's library.

**P060d** — for `counters` the engine would bring:
**Helium Squirter** {4}{U} — Creature — Beast Mutant 0/0
> Graft 3 (This creature enters with three +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
> {1}: Target creature with a +1/+1 counter on it gains flying until end of turn.

**P060e** — for `has:card+counter-giver|equipment|auras` the engine would bring:
**Hermetic Study** {1}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature has "{T}: This creature deals 1 damage to any target."

**P060f** — for `has:card+counter-giver|equipment|auras` the engine would bring:
**Juniper Order Rootweaver** {1}{W} — Creature — Human Druid 2/2
> Kicker {G} (You may pay an additional {G} as you cast this spell.)
> When this creature enters, if it was kicked, put a +1/+1 counter on target creature you control.

---

### C061
**Flaming Tyrannosaurus** {5}{R}{R} — Creature — Dinosaur 5/5
> Menace
> Paradox — Whenever you cast a spell from anywhere other than your hand, this creature deals 3 damage to any target. Then put a +1/+1 counter on this creature.
> When this creature dies, it deals damage equal to its power to each opponent.

The engine says it looks for: `cast-from-exile`, `sac-outlet`, `graveyard-ability`

**P061a** — for `graveyard-ability` the engine would bring:
**Beacon Bolt** {1}{U}{R} — Sorcery
> Beacon Bolt deals damage to target creature equal to the total number of instant and sorcery cards you own in exile and in your graveyard.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P061b** — for `graveyard-ability` the engine would bring:
**Electric Revelation** {2}{R} — Instant
> As an additional cost to cast this spell, discard a card.
> Draw two cards.
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

**P061c** — for `cast-from-exile` the engine would bring:
**Primeval Spawn** {5}{W}{U}{B}{R}{G} — Creature — Avatar 10/10
> If this creature would enter and it wasn't cast or no mana was spent to cast it, exile it instead.
> Vigilance, trample, lifelink
> When this creature leaves the battlefield, exile the top ten cards of your library. You may cast any number of spells with total mana value 10 or less from among them without paying their mana costs.

**P061d** — for `cast-from-exile` the engine would bring:
**Doom's Time Platform** {4} — Artifact
> Whenever you attack, exile target nonland card from your graveyard with two time counters on it. If it doesn't have suspend, it gains suspend. (At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. If it's a creature, it has haste.)

**P061e** — for `sac-outlet` the engine would bring:
**Goblin Bombardment** {1}{R} — Enchantment
> Sacrifice a creature: This enchantment deals 1 damage to any target.

**P061f** — for `sac-outlet` the engine would bring:
**Reckless Abandon** {R} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Reckless Abandon deals 4 damage to any target.

---

### C062
**Ragost, Deft Gastronaut** {R}{W} — Legendary Creature — Lobster Citizen 2/2
> Artifacts you control are Foods in addition to their other types and have "{2}, {T}, Sacrifice this artifact: You gain 3 life."
> {1}, {T}, Sacrifice a Food: Ragost deals 3 damage to each opponent.
> At the beginning of each end step, if you gained life this turn, untap Ragost.

The engine says it looks for: `artifacts`, `food`, `lifegain`

**P062a** — for `food` the engine would bring:
**White Glove Gourmand** {2}{W}{B} — Creature — Human Noble 2/2
> When this creature enters, create two 1/1 white Human Soldier creature tokens.
> At the beginning of your end step, if another Human died under your control this turn, create a Food token.

**P062b** — for `food` the engine would bring:
**Lita, Little Orphan Amphibian** {1}{W} — Legendary Creature — Mutant Ninja Turtle 2/1
> Alliance — Whenever another creature you control enters, choose one that hasn't been chosen this turn.
> • Put a +1/+1 counter on Lita.
> • Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> • Scry 1.

**P062c** — for `lifegain` the engine would bring:
**Take Up the Shield** {1}{W} — Instant
> Put a +1/+1 counter on target creature. It gains lifelink and indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

**P062d** — for `lifegain` the engine would bring:
**Lumen-Class Frigate** {1}{W} — Artifact — Spacecraft 3/5
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 12+.)
> 2+ | Other creatures you control get +1/+1.
> 12+ | Flying, lifelink

**P062e** — for `artifacts` the engine would bring:
**Envoy of Okinec Ahau** {2}{W} — Creature — Cat Advisor 3/3
> {4}{W}: Create a 1/1 colorless Gnome artifact creature token.

**P062f** — for `artifacts` the engine would bring:
**Aeronaut's Wings** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has flying.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C063
**Weapons Vendor** {3}{W} — Creature — Human Artificer 2/2
> When this creature enters, draw a card.
> At the beginning of combat on your turn, if you control an Equipment, you may pay {1}. When you do, attach target Equipment you control to target creature you control.

The engine says it looks for: `equipment`

**P063a** — for `equipment` the engine would bring:
**Hero's Heirloom** {2} — Artifact — Equipment
> Equipped creature gets +2/+1.
> As long as equipped creature is legendary, it has trample and haste.
> Equip {2}

**P063b** — for `equipment` the engine would bring:
**Mandibular Kite** {W} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +1/+1 and has flying.
> Equip {3}{W}

---

### C064
**Barrage of Expendables** {R} — Enchantment
> {R}, Sacrifice a creature: This enchantment deals 1 damage to any target.

The engine says it looks for: `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`

**P064a** — for `death-trigger` the engine would bring:
**Iron Apprentice** {1} — Artifact Creature — Construct 0/0
> This creature enters with a +1/+1 counter on it.
> When this creature dies, if it had counters on it, put those counters on target creature you control.

**P064b** — for `death-trigger` the engine would bring:
**Harvest Hand // Scrounged Scythe** {3} — Artifact Creature — Scarecrow // Artifact — Equipment 2/2
> When this creature dies, return it to the battlefield transformed under your control. // Equipped creature gets +1/+1.
> As long as equipped creature is a Human, it has menace. (It can't be blocked except by two or more creatures.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P064c** — for `sacrifice-fodder` the engine would bring:
**Form a Posse** {X}{R}{W} — Sorcery
> Create X 1/1 red Mercenary creature tokens with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."

**P064d** — for `sacrifice-fodder` the engine would bring:
**Shrapnel Slinger** {1}{R} — Artifact Creature — Phyrexian Beast 2/2
> When this creature enters, you may sacrifice a creature. When you do, destroy target artifact an opponent controls.

**P064e** — for `death-payoff` the engine would bring:
**Blood Aspirant** {1}{R} — Creature — Satyr Berserker 1/1
> Whenever you sacrifice a permanent, put a +1/+1 counter on this creature.
> {1}{R}, {T}, Sacrifice a creature or enchantment: This creature deals 1 damage to target creature. That creature can't block this turn.

**P064f** — for `death-payoff` the engine would bring:
**Sorcerer's Broom** {2} — Artifact Creature — Spirit 2/1
> Whenever you sacrifice another permanent, you may pay {3}. If you do, create a token that's a copy of this creature.

---

### C065
**Marwyn, the Preserver** {1}{G} — Legendary Creature — Elf Druid 3/2
> Lands you control have hexproof. (They can't be the targets of spells or abilities your opponents control.)
> {2}: Return target land card from your graveyard to your hand.

The engine says it looks for: `lands-in-graveyard`, `mill`, `discard`

**P065a** — for `discard` the engine would bring:
**Silverglade Pathfinder** {1}{G} — Creature — Dryad Spellshaper 1/1
> {1}{G}, {T}, Discard a card: Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

**P065b** — for `discard` the engine would bring:
**Peer Past the Veil** {2}{R}{G} — Instant
> Discard your hand. Then draw X cards, where X is the number of card types among cards in your graveyard.

**P065c** — for `lands-in-graveyard` the engine would bring:
**Sylvan Safekeeper** {G} — Creature — Human Wizard 1/1
> Sacrifice a land: Target creature you control gains shroud until end of turn. (It can't be the target of spells or abilities.)

**P065d** — for `lands-in-graveyard` the engine would bring:
**Redrock Sentinel** {3} — Artifact Creature — Golem 2/4
> Defender
> {2}, {T}, Sacrifice a land: Draw a card and create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P065e** — for `mill` the engine would bring:
**Lluwen, Imperfect Naturalist** {B/G}{B/G} — Legendary Creature — Elf Druid 1/3
> When Lluwen enters, mill four cards, then you may put a creature or land card from among the milled cards on top of your library.
> {2}{B/G}{B/G}{B/G}, {T}, Discard a land card: Create a 1/1 black and green Worm creature token for each land card in your graveyard.

**P065f** — for `mill` the engine would bring:
**Greenhouse // Rickety Gazebo** {2}{G} // {3}{G} — Enchantment — Room // Enchantment — Room
> Lands you control have "{T}: Add one mana of any color."
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, mill four cards, then return up to two permanent cards from among them to your hand.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

---

### C066
**Ace's Baseball Bat** {2} — Legendary Artifact — Equipment
> Equipped creature gets +3/+0.
> As long as equipped creature is attacking, it has first strike and must be blocked by a Dalek if able.
> Equip legendary creature {1}
> Equip {3}

The engine says it looks for: `has:legendary+creature`, `has:creature+deathtouch`

**P066a** — for `has:legendary+creature` the engine would bring:
**Kotis, Sibsig Champion** {B}{G}{U} — Legendary Creature — Zombie Warrior 3/3
> Once during each of your turns, you may cast a creature spell from your graveyard by exiling three other cards from your graveyard in addition to paying its other costs.
> Whenever one or more creatures you control enter, if one or more of them entered from a graveyard or was cast from a graveyard, put two +1/+1 counters on Kotis.

**P066b** — for `has:legendary+creature` the engine would bring:
**Kalakscion, Hunger Tyrant** {1}{B}{B} — Legendary Creature — Crocodile 7/2
> 

**P066c** — for `has:creature+deathtouch` the engine would bring:
**Moonglove Changeling** {2}{B} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> {B}: This creature gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy that creature.)

**P066d** — for `has:creature+deathtouch` the engine would bring:
**Diregraf Captain** {1}{U}{B} — Creature — Zombie Soldier 2/2
> Deathtouch
> Other Zombie creatures you control get +1/+1.
> Whenever another Zombie you control dies, target opponent loses 1 life.

---

### C067
**Braids's Frightful Return** {2}{B} — Enchantment — Saga
> Read ahead (Choose a chapter and start with that many lore counters. Add one after your draw step. Skipped chapters don't trigger. Sacrifice after III.)
> I — You may sacrifice a creature. If you do, each opponent discards a card.
> II — Return target creature card from your graveyard to your hand.
> III — Target opponent may sacrifice a nonland, nontoken permanent of their choice. If they don't, they lose 2 life and you draw a card.

The engine says it looks for: `tokens`, `discard`, `mill`, `sacrifice-fodder`, `death-payoff`

**P067a** — for `tokens` the engine would bring:
**Zombie Infestation** {1}{B} — Enchantment
> Discard two cards: Create a 2/2 black Zombie creature token.

**P067b** — for `tokens` the engine would bring:
**Teysa, Envoy of Ghosts** {5}{W}{B} — Legendary Creature — Human Advisor 4/4
> Vigilance, protection from creatures
> Whenever a creature deals combat damage to you, destroy that creature. Create a 1/1 white and black Spirit creature token with flying.

**P067c** — for `mill` the engine would bring:
**Psychic Drain** {X}{U}{B} — Sorcery
> Target player mills X cards and you gain X life.

**P067d** — for `mill` the engine would bring:
**Dig Up the Body** {2}{B} — Instant
> Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell.)
> Mill two cards, then you may return a creature card from your graveyard to your hand. (To mill a card, put the top card of your library into your graveyard.)

**P067e** — for `discard` the engine would bring:
**Molten-Tail Masticore** {4} — Artifact Creature — Masticore 4/4
> At the beginning of your upkeep, sacrifice this creature unless you discard a card.
> {4}, Exile a creature card from your graveyard: This creature deals 4 damage to any target.
> {2}: Regenerate this creature.

**P067f** — for `discard` the engine would bring:
**Azra Oddsmaker** {1}{B}{R} — Creature — Azra Warrior 3/3
> At the beginning of combat on your turn, you may discard a card. If you do, choose a creature. Whenever that creature deals combat damage to a player this turn, you draw two cards.

---

### C068
**Evelyn, the Covetous** {2}{U/B}{B}{B/R} — Legendary Creature — Vampire Rogue 2/5
> Flash
> Whenever Evelyn or another Vampire you control enters, exile the top card of each player's library with a collection counter on it.
> Once each turn, you may play a card from exile with a collection counter on it if it was exiled by an ability you controlled, and you may spend mana as though it were mana of any color to cast it.

The engine says it looks for: `tribe-vampire`, `cast-from-exile`

**P068a** — for `cast-from-exile` the engine would bring:
**Kellan Joins Up** {G}{W}{U} — Legendary Enchantment
> When Kellan Joins Up enters, you may exile a nonland card with mana value 3 or less from your hand. If you do, it becomes plotted. (You may cast it as a sorcery on a later turn without paying its mana cost.)
> Whenever a legendary creature you control enters, put a +1/+1 counter on each creature you control.

**P068b** — for `cast-from-exile` the engine would bring:
**Flame On!** {4}{R} — Sorcery
> Put X +1/+1 counters on target creature, where X is the number of noncreature, nonland cards in your graveyard. It gains flying until end of turn.
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

**P068c** — for `tribe-vampire` the engine would bring:
**Bloodline Pretender** {3} — Artifact Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> As this creature enters, choose a creature type.
> Whenever another creature you control of the chosen type enters, put a +1/+1 counter on this creature.

**P068d** — for `tribe-vampire` the engine would bring:
**Bleak Coven Vampires** {3}{B}{B} — Creature — Vampire Warrior 4/3
> Metalcraft — When this creature enters, if you control three or more artifacts, target player loses 4 life and you gain 4 life.

---

### C069
**Brass Infiniscope** {4} — Artifact
> {T}: Add {C}{C}. When you next cast a spell with {X} in its mana cost this turn, you draw a card and gain half X life, rounded down.

The engine says it looks for: `x-spells`

**P069a** — for `x-spells` the engine would bring:
**Ghired's Belligerence** {X}{R}{R} — Sorcery
> Ghired's Belligerence deals X damage divided as you choose among any number of target creatures. Whenever a creature dealt damage this way dies this turn, populate. (Create a token that's a copy of a creature token you control.)

**P069b** — for `x-spells` the engine would bring:
**Vision Quest** {X}{U}{R} — Sorcery
> Search your library and/or graveyard for an artifact creature card with mana value X or less and put it onto the battlefield with X additional +1/+1 counters on it. If X is 4 or greater, it gains haste until end of turn. If you search your library this way, shuffle.

---

### C070
**Aurelia's Fury** {X}{R}{W} — Instant
> Aurelia's Fury deals X damage divided as you choose among any number of targets. Tap each creature dealt damage this way. Players dealt damage this way can't cast noncreature spells this turn.

The engine says it looks for: `noncreature`

**P070a** — for `noncreature` the engine would bring:
**Door of Destinies** {4} — Artifact
> As this artifact enters, choose a creature type.
> Whenever you cast a spell of the chosen type, put a charge counter on this artifact.
> Creatures you control of the chosen type get +1/+1 for each charge counter on this artifact.

**P070b** — for `noncreature` the engine would bring:
**Seething Anger** {R} — Sorcery
> Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
> Target creature gets +3/+0 until end of turn.
