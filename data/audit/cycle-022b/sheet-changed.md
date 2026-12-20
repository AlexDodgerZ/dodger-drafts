# Pairing audit cycle-022b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-022b/A1.txt.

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

### C002
**Mairsil, the Pretender** {1}{U}{B}{R} — Legendary Creature — Human Wizard 4/4
> When Mairsil enters, you may exile an artifact or creature card from your hand or graveyard and put a cage counter on it.
> Mairsil has all activated abilities of all cards you own in exile with cage counters on them. You may activate each of those abilities only once each turn.

The engine says it looks for: `activated-ability`, `has:artifact+activated-ability`, `discard`, `mill`, `fixing`

**P002a** — for `discard` the engine would bring:
**Faithless Looting** {R} — Sorcery
> Draw two cards, then discard two cards.
> Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P002b** — for `discard` the engine would bring:
**Murder of Crows** {3}{U}{U} — Creature — Bird 4/4
> Flying
> Whenever another creature dies, you may draw a card. If you do, discard a card.

**P002c** — for `mill` the engine would bring:
**Waterlogged Hulk // Watertight Gondola** {U} — Artifact // Artifact — Vehicle
> {T}: Mill a card. (Put the top card of your library into your graveyard.)
> Craft with Island {3}{U} ({3}{U}, Exile this artifact, Exile an Island you control or an Island card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Vigilance
> Descend 8 — This Vehicle can't be blocked as long as there are eight or more permanent cards in your graveyard.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P002d** — for `mill` the engine would bring:
**Doom's Servo-Guards** {1}{B} — Artifact Creature — Robot Villain 2/2
> When this creature enters, you gain 2 life and mill two cards. (Put the top two cards of your library into your graveyard.)

**P002e** — for `has:artifact+activated-ability` the engine would bring:
**Walking Atlas** {2} — Artifact Creature — Construct 1/1
> {T}: You may put a land card from your hand onto the battlefield.

**P002f** — for `has:artifact+activated-ability` the engine would bring:
**Camera Launcher** {3} — Artifact Creature — Construct 2/2
> Exhaust — {3}: Put a +1/+1 counter on this creature. Create a 1/1 colorless Thopter artifact creature token with flying. (Activate each exhaust ability only once.)

---

### C005
**Legolas, Counter of Kills** {2}{G}{U} — Legendary Creature — Elf Archer 2/3
> Reach
> Whenever you scry, if Legolas is tapped, you may untap it. Do this only once each turn.
> Whenever a creature an opponent controls dies, put a +1/+1 counter on Legolas.

The engine says it looks for: `scry`, `kill`

**P005a** — for `scry` the engine would bring:
**Inga Rune-Eyes** {3}{U} — Legendary Creature — Human Wizard 3/3
> When Inga Rune-Eyes enters, scry 3.
> When Inga Rune-Eyes dies, draw three cards if three or more creatures died this turn.

**P005b** — for `scry` the engine would bring:
**Eyes Everywhere** {2}{U} — Enchantment
> At the beginning of your upkeep, scry 1.
> {5}{U}: Exchange control of this enchantment and target nonland permanent. Activate only as a sorcery.

**P005c** — for `kill` the engine would bring:
**Go Nuts!** {G} — Sorcery
> Teamwork 3 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 3 or more.)
> Choose one. If this spell was cast using teamwork, choose both instead.
> • Put a +1/+1 counter on target creature.
> • Target creature you control fights target creature an opponent controls.

**P005d** — for `kill` the engine would bring:
**Vengeful Creeper** {4}{G} — Creature — Plant Elemental 5/5
> Disguise {5}{G} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
> When this creature is turned face up, destroy target artifact or enchantment an opponent controls.

---

### C013
**Glint-Eye Nephilim** {U}{B}{R}{G} — Creature — Nephilim 2/2
> Whenever this creature deals combat damage to a player, draw that many cards.
> {1}, Discard a card: This creature gets +1/+1 until end of turn.

The engine says it looks for: `evasion-granting`, `graveyard-ability`, `fixing`

**P013a** — for `fixing` the engine would bring:
**Prompto Argentum** {1}{R} — Legendary Creature — Human Scout 2/2
> Haste
> Selfie Shot — Whenever you cast a noncreature spell, if at least four mana was spent to cast it, create a Treasure token.

**P013b** — for `fixing` the engine would bring:
**Jolene, Plundering Pugilist** {1}{R}{G} — Legendary Creature — Human Mercenary 4/2
> Whenever you attack with one or more creatures with power 4 or greater, create a Treasure token.
> {1}{R}, Sacrifice a Treasure: Jolene deals 1 damage to any target.

**P013c** — for `evasion-granting` the engine would bring:
**Coralhelm Guide** {1}{U} — Creature — Merfolk Scout Ally 2/1
> {4}{U}: Target creature can't be blocked this turn.

**P013d** — for `evasion-granting` the engine would bring:
**Psychic Paper** {2} — Artifact — Equipment
> As this Equipment becomes attached to a creature, choose a creature card name and a creature type.
> Equipped creature has ward {1}, it can't be blocked, and its name and creature type are the last chosen name and creature type.
> Equip {2}

**P013e** — for `graveyard-ability` the engine would bring:
**Artful Dodge** {U} — Sorcery
> Target creature can't be blocked this turn.
> Flashback {U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P013f** — for `graveyard-ability` the engine would bring:
**Devoted Grafkeeper // Departed Soulkeeper** {W}{U} — Creature — Human Peasant // Creature — Spirit 2/1
> When this creature enters, mill two cards.
> Whenever you cast a spell from your graveyard, tap target creature you don't control.
> Disturb {1}{W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> This creature can block only creatures with flying.
> If Departed Soulkeeper would be put into a graveyard from anywhere, exile it instead.

---

### C032
**Marwyn, the Preserver** {1}{G} — Legendary Creature — Elf Druid 3/2
> Lands you control have hexproof. (They can't be the targets of spells or abilities your opponents control.)
> {2}: Return target land card from your graveyard to your hand.

The engine says it looks for: `lands-in-graveyard`, `mill`, `discard`

**P032a** — for `lands-in-graveyard` the engine would bring:
**Sylvan Safekeeper** {G} — Creature — Human Wizard 1/1
> Sacrifice a land: Target creature you control gains shroud until end of turn. (It can't be the target of spells or abilities.)

**P032b** — for `lands-in-graveyard` the engine would bring:
**Redrock Sentinel** {3} — Artifact Creature — Golem 2/4
> Defender
> {2}, {T}, Sacrifice a land: Draw a card and create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P032c** — for `mill` the engine would bring:
**Lluwen, Imperfect Naturalist** {B/G}{B/G} — Legendary Creature — Elf Druid 1/3
> When Lluwen enters, mill four cards, then you may put a creature or land card from among the milled cards on top of your library.
> {2}{B/G}{B/G}{B/G}, {T}, Discard a land card: Create a 1/1 black and green Worm creature token for each land card in your graveyard.

**P032d** — for `mill` the engine would bring:
**Greenhouse // Rickety Gazebo** {2}{G} // {3}{G} — Enchantment — Room // Enchantment — Room
> Lands you control have "{T}: Add one mana of any color."
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, mill four cards, then return up to two permanent cards from among them to your hand.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

**P032e** — for `discard` the engine would bring:
**Silverglade Pathfinder** {1}{G} — Creature — Dryad Spellshaper 1/1
> {1}{G}, {T}, Discard a card: Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

**P032f** — for `discard` the engine would bring:
**Peer Past the Veil** {2}{R}{G} — Instant
> Discard your hand. Then draw X cards, where X is the number of card types among cards in your graveyard.

---

### C073
**Black Widow, Double Agent** {1}{W}{B} — Legendary Creature — Human Hero Villain 3/2
> Deathtouch
> Whenever a creature you control attacks alone, it gains first strike and menace until end of turn. (It can't be blocked except by two or more creatures.)

The engine says it looks for: `attacks-alone`

**P073a** — for `attacks-alone` the engine would bring:
**Asari Captain** {3}{R}{W} — Creature — Human Samurai 4/3
> Haste
> Whenever a Samurai or Warrior you control attacks alone, it gets +1/+0 until end of turn for each Samurai or Warrior you control.

**P073b** — for `attacks-alone` the engine would bring:
**Squall, SeeD Mercenary** {2}{W}{B} — Legendary Creature — Human Knight Mercenary 3/4
> Rough Divide — Whenever a creature you control attacks alone, it gains double strike until end of turn.
> Whenever Squall deals combat damage to a player, return target permanent card with mana value 3 or less from your graveyard to the battlefield.

---

### C138
**Star Pupil** {W} — Creature — Human Wizard 0/0
> This creature enters with a +1/+1 counter on it.
> When this creature dies, put its counters on target creature you control.

The engine says it looks for: `counters`, `sac-outlet`

**P138a** — for `counters` the engine would bring:
**Fateshaper Aspirant** {4}{W} — Creature — Rhino Cleric 3/4
> When this creature enters, choose one —
> • Return target legendary card from your graveyard to your hand.
> • Put a +1/+1 counter on target creature. It gains vigilance and indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

**P138b** — for `counters` the engine would bring:
**Rutherford, Upgraded Ensign** {2}{W} — Legendary Creature — Human Artificer 2/2
> When Rutherford enters, look at the top six cards of your library. You may reveal an artifact card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
> Whenever you cast a Spacecraft spell, put a +1/+1 counter on target creature.

**P138c** — for `sac-outlet` the engine would bring:
**Brion Stoutarm** {2}{R}{W} — Legendary Creature — Giant Warrior 4/4
> Lifelink
> {R}, {T}, Sacrifice another creature: Brion Stoutarm deals damage equal to the sacrificed creature's power to target player or planeswalker.

**P138d** — for `sac-outlet` the engine would bring:
**Bound by Moonsilver** {2}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't attack, block, or transform.
> Sacrifice another permanent: Attach this Aura to target creature. Activate only as a sorcery and only once each turn.

---

### C164
**Callous Sell-Sword // Burn Together** {1}{B} // {R} — Creature — Human Soldier // Sorcery — Adventure 2/2
> This creature enters with a +1/+1 counter on it for each creature that died under your control this turn. // Target creature you control deals damage equal to its power to any other target. Then sacrifice it.

The engine says it looks for: `counters`, `sac-outlet`, `tokens`

**P164a** — for `tokens` the engine would bring:
**Madame Masque** {4}{B} — Legendary Creature — Human Villain 3/2
> When Madame Masque enters, she connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> Whenever you draw your second card each turn, create a 2/1 black Villain creature token with menace. (It can't be blocked except by two or more creatures.)

**P164b** — for `tokens` the engine would bring:
**Zurgo, Thunder's Decree** {R}{W}{B} — Legendary Creature — Orc Warrior 2/4
> Mobilize 2 (Whenever this creature attacks, create two tapped and attacking 1/1 red Warrior creature tokens. Sacrifice them at the beginning of the next end step.)
> During your end step, Warrior tokens you control have "This token can't be sacrificed."

**P164c** — for `sac-outlet` the engine would bring:
**Kheru Bloodsucker** {2}{B} — Creature — Vampire 2/2
> Whenever a creature you control with toughness 4 or greater dies, each opponent loses 2 life and you gain 2 life.
> {2}{B}, Sacrifice another creature: Put a +1/+1 counter on this creature.

**P164d** — for `sac-outlet` the engine would bring:
**Soulreaper of Mogis** {2}{B} — Enchantment Creature — Minotaur Shaman 2/3
> {2}{B}, Sacrifice a creature: Draw a card.

**P164e** — for `counters` the engine would bring:
**Iron Bully** {3} — Artifact Creature — Golem 1/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, put a +1/+1 counter on target creature.

**P164f** — for `counters` the engine would bring:
**Mukotai Soulripper** {1}{B} — Artifact — Vehicle 4/3
> Whenever this Vehicle attacks, you may sacrifice another artifact or creature. If you do, put a +1/+1 counter on this Vehicle and it gains menace until end of turn.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C165
**Ninja Teen** {2}{B} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> Whenever a creature you control leaves the battlefield, each opponent loses 1 life.
> {1}{B}: Level 2
> Creatures you control get +1/+0 and have menace.
> {B}: Level 3
> Creature cards in your graveyard have sneak {3}{B}.
> You may cast creature spells from your graveyard using their sneak abilities.

The engine says it looks for: `graveyard`, `sac-outlet`, `mill`

**P165a** — for `sac-outlet` the engine would bring:
**Reckoner's Bargain** {1}{B} — Instant
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> You gain life equal to the sacrificed permanent's mana value. Draw two cards.

**P165b** — for `sac-outlet` the engine would bring:
**Kheru Dreadmaw** {4}{B} — Creature — Zombie Crocodile 4/4
> Defender
> {1}{G}, Sacrifice another creature: You gain life equal to the sacrificed creature's toughness.

**P165c** — for `mill` the engine would bring:
**Pilfered Plans** {1}{U}{B} — Sorcery
> Target player mills two cards. Draw two cards.

**P165d** — for `mill` the engine would bring:
**Mindwrack Harpy** {3}{B} — Enchantment Creature — Harpy 3/2
> Flying
> At the beginning of combat on your turn, each player mills three cards.

**P165e** — for `graveyard` the engine would bring:
**Uurg, Spawn of Turg** {B}{B}{G} — Legendary Creature — Frog Beast */5
> Uurg's power is equal to the number of land cards in your graveyard.
> At the beginning of your upkeep, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)
> {B}{G}, Sacrifice a land: You gain 2 life.

**P165f** — for `graveyard` the engine would bring:
**Tinybones Joins Up** {B} — Legendary Enchantment
> When Tinybones Joins Up enters, any number of target players each discard a card.
> Whenever a legendary creature you control enters, any number of target players each mill a card and lose 1 life.
