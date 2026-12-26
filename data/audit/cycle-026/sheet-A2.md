# Pairing audit cycle-026, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-026/A2.txt.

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
- `coin-flip`: Cards that flip coins, for a card that rewards a flip won or lost or changes how flips come out (Krark's Thumb, Okaun, Tavern Scoundrel).
- `cast-from-graveyard`: Spells cast from your graveyard, for "whenever you cast a spell from your graveyard", "from anywhere other than your hand" and "whenever one or more cards leave your graveyard".
- `big-tokens`: A creature token worth copying, for populate and "create a token that's a copy of target token you control".
- `cheat-into-play`: A way onto the battlefield without being cast, for creatures that cost eight or more.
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
**Crabomination** {4}{B}{B} — Creature — Crab Demon 5/5
> Emerge from artifact {5}{B}{B} (You may cast this spell by sacrificing an artifact and paying the emerge cost reduced by that artifact's mana value.)
> When this creature enters, target opponent exiles the top card of their library, a card at random from their graveyard, and a card at random from their hand. You may cast a spell from among cards exiled this way without paying its mana cost.

The engine says it looks for: `artifacts`, `has:creature+etb`

**P001a** — for `artifacts` the engine would bring:
**Inventor's Goggles** {1} — Artifact — Equipment
> Equipped creature gets +1/+2.
> Whenever an Artificer you control enters, you may attach this Equipment to it.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P001b** — for `artifacts` the engine would bring:
**Pilgrim's Eye** {3} — Artifact Creature — Thopter 1/1
> Flying
> When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

**P001c** — for `has:creature+etb` the engine would bring:
**Jirina, Dauntless General** {W}{B} — Legendary Creature — Human Soldier 2/2
> When Jirina enters, exile target player's graveyard.
> Sacrifice Jirina: Humans you control gain hexproof and indestructible until end of turn.

**P001d** — for `has:creature+etb` the engine would bring:
**Crypt Lurker** {3}{B} — Creature — Horror 3/4
> When this creature enters, you may sacrifice a creature or discard a creature card. If you do, draw a card.

---

### C002
**Thunderhawk Gunship** {6} — Artifact — Vehicle 6/6
> Flying
> When this Vehicle enters, create two 2/2 white Astartes Warrior creature tokens with vigilance.
> Whenever this Vehicle attacks, attacking creatures you control gain flying until end of turn.
> Crew 2

The engine says it looks for: `saboteur`, `attackers`

**P002a** — for `saboteur` the engine would bring:
**Mask of Riddles** {U}{B} — Artifact — Equipment
> Equipped creature has fear. (It can't be blocked except by artifact creatures and/or black creatures.)
> Whenever equipped creature deals combat damage to a player, you may draw a card.
> Equip {2}

**P002b** — for `saboteur` the engine would bring:
**Crosis, the Purger** {3}{U}{B}{R} — Legendary Creature — Dragon 6/6
> Flying
> Whenever Crosis deals combat damage to a player, you may pay {2}{B}. If you do, choose a color, then that player reveals their hand and discards all cards of that color.

**P002c** — for `attackers` the engine would bring:
**Nocturnal Feeder** {2}{B} — Creature — Vampire Rogue 2/1
> Flying
> When this creature dies, each opponent loses 2 life and you gain 2 life.

**P002d** — for `attackers` the engine would bring:
**Peerless Samurai** {2}{R} — Creature — Human Samurai 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever a Samurai or Warrior you control attacks alone, the next spell you cast this turn costs {1} less to cast.

---

### C003
**Wayspeaker Bodyguard** {3}{W} — Creature — Orc Monk 3/4
> When this creature enters, return target nonland permanent card with mana value 2 or less from your graveyard to your hand.
> Flurry — Whenever you cast your second spell each turn, tap target creature an opponent controls.

The engine says it looks for: `graveyard`, `second-spell`, `mill`, `has:permanent+mv<=2`

**P003a** — for `second-spell` the engine would bring:
**Take Heart** {W} — Instant
> Target creature gets +2/+2 until end of turn. You gain 1 life for each attacking creature you control.

**P003b** — for `second-spell` the engine would bring:
**Arrester's Zeal** {W} — Instant
> Target creature gets +2/+2 until end of turn.
> Addendum — If you cast this spell during your main phase, that creature gains flying until end of turn.

**P003c** — for `mill` the engine would bring:
**Tetzin, Gnome Champion // The Golden-Gear Colossus** {U}{R}{W} — Legendary Artifact Creature — Gnome // Legendary Artifact Creature — Gnome 2/2
> Whenever Tetzin or another double-faced artifact you control enters, mill three cards. You may put an artifact card from among them into your hand.
> Craft with six artifacts {4} ({4}, Exile this artifact, Exile the six from among other permanents you control and/or cards from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Vigilance, trample
> Whenever The Golden-Gear Colossus enters or attacks, transform up to one other target double-faced artifact you control. Create two 1/1 colorless Gnome artifact creature tokens.

**P003d** — for `mill` the engine would bring:
**Imperious Inkmage** {1}{W}{B} — Creature — Orc Warlock 3/3
> Vigilance
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P003e** — for `graveyard` the engine would bring:
**Action News Crew** {1}{W} — Creature — Human Citizen 2/2
> Vigilance
> Channel — {6}, Discard this card: Put a +1/+1 counter on each creature you control. Draw a card.

**P003f** — for `graveyard` the engine would bring:
**Thraben Standard Bearer** {W} — Creature — Human Soldier 1/1
> {1}{W}, {T}, Discard a card: Create a 1/1 white Human Soldier creature token.

---

### C004
**Blood Hypnotist** {2}{R} — Creature — Vampire 3/3
> This creature can't block.
> Whenever you sacrifice one or more Blood tokens, target creature can't block this turn. This ability triggers only once each turn.

The engine says it looks for: `blood`, `saboteur`

**P004a** — for `blood` the engine would bring:
**Voldaren Epicure** {R} — Creature — Vampire 1/1
> When this creature enters, it deals 1 damage to each opponent. Create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P004b** — for `blood` the engine would bring:
**Blood Servitor** {3} — Artifact Creature — Construct 2/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P004c** — for `saboteur` the engine would bring:
**Rakdos the Defiler** {2}{B}{B}{R}{R} — Legendary Creature — Demon 7/6
> Flying, trample
> Whenever Rakdos attacks, sacrifice half the non-Demon permanents you control, rounded up.
> Whenever Rakdos deals combat damage to a player, that player sacrifices half the non-Demon permanents they control of their choice, rounded up.

**P004d** — for `saboteur` the engine would bring:
**Lightning Reaver** {3}{B}{R} — Creature — Zombie Beast 3/3
> Haste; fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
> Whenever this creature deals combat damage to a player, put a charge counter on it.
> At the beginning of your end step, this creature deals damage equal to the number of charge counters on it to each opponent.

---

### C005
**Kate Stewart** {1}{U}{R}{W} — Legendary Creature — Human Scientist 3/3
> Whenever you put one or more time counters on a permanent you control, create a 1/1 white Soldier creature token.
> Whenever Kate Stewart attacks, you may pay {8}. If you do, attacking creatures get +X/+X until end of turn, where X is the number of time counters among permanents you control.

The engine says it looks for: `time-counters`, `fixing`

**P005a** — for `time-counters` the engine would bring:
**Suspend** {U} — Instant
> Exile target creature and put two time counters on it. If it doesn't have suspend, it gains suspend. (At the beginning of its owner's upkeep, they remove a time counter. When the last is removed, they may play it without paying its mana cost. If it's a creature, it has haste.)

**P005b** — for `time-counters` the engine would bring:
**Star Whale** {6}{U}{U} — Creature — Alien Whale 8/8
> Flying, vigilance
> Other creatures you control have ward {2}.
> Suspend 6—{1}{U} (Rather than cast this card from your hand, you may pay {1}{U} and exile it with six time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)

**P005c** — for `fixing` the engine would bring:
**Springleaf Drum** {1} — Artifact
> {T}, Tap an untapped creature you control: Add one mana of any color.

**P005d** — for `fixing` the engine would bring:
**Kolaghan Monument** {3} — Artifact
> {T}: Add {B} or {R}.
> {4}{B}{R}: This artifact becomes a 4/4 black and red Dragon artifact creature with flying until end of turn.

---

### C006
**Cadaverous Bloom** {3}{B}{G} — Enchantment
> Exile a card from your hand: Add {B}{B} or {G}{G}.

The engine says it looks for: `x-spells`, `mana-sink`

**P006a** — for `x-spells` the engine would bring:
**Slumbering Trudge** {X}{G} — Creature — Plant Beast 6/6
> This creature enters with a number of stun counters on it equal to three minus X. If X is 2 or less, it enters tapped. (If a permanent with a stun counter would become untapped, remove one from it instead.)

**P006b** — for `x-spells` the engine would bring:
**Tyvar's Stand** {X}{G} — Instant
> Target creature you control gets +X/+X and gains hexproof and indestructible until end of turn. (It can't be the target of spells or abilities your opponents control. Damage and effects that say "destroy" don't destroy it.)

**P006c** — for `mana-sink` the engine would bring:
**Dire Mimic** {2} — Artifact — Treasure
> Flash
> {T}, Sacrifice this artifact: Add one mana of any color.
> {3}: This artifact becomes a Shapeshifter artifact creature with base power and toughness 5/5 until end of turn.

**P006d** — for `mana-sink` the engine would bring:
**Flayer of Loyalties** {8}{C}{C} — Creature — Eldrazi 10/10
> When you cast this spell, gain control of target creature until end of turn. Untap that creature. Until end of turn, it has base power and toughness 10/10 and gains trample, annihilator 2, and haste.
> Annihilator 2 (Whenever this creature attacks, defending player sacrifices two permanents of their choice.)
> Trample

---

### C007
**Oketra's Monument** {3} — Legendary Artifact
> White creature spells you cast cost {1} less to cast.
> Whenever you cast a creature spell, create a 1/1 white Warrior creature token with vigilance.

The engine says it looks for: `has:creature+white`

**P007a** — for `has:creature+white` the engine would bring:
**Agents of S.H.I.E.L.D.** {2}{W} — Creature — Human Spy Hero 2/4
> Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.

**P007b** — for `has:creature+white` the engine would bring:
**Sunhome Guildmage** {R}{W} — Creature — Human Wizard 2/2
> {1}{R}{W}: Creatures you control get +1/+0 until end of turn.
> {2}{R}{W}: Create a 1/1 red and white Soldier creature token with haste.

---

### C008
**Dihada's Ploy** {1}{U}{B} — Instant
> Draw two cards, then discard a card. You gain life equal to the number of cards you've discarded this turn.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

The engine says it looks for: `discard`, `mill`, `graveyard-ability`

**P008a** — for `mill` the engine would bring:
**Skull Prophet** {B}{G} — Creature — Human Druid 3/1
> {T}: Add {B} or {G}.
> {T}: Mill two cards. (Put the top two cards of your library into your graveyard.)

**P008b** — for `mill` the engine would bring:
**Whisper Agent** {1}{U/B}{U/B} — Creature — Human Rogue 3/2
> Flash
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P008c** — for `discard` the engine would bring:
**Anje, Maid of Dishonor** {2}{B}{R} — Legendary Creature — Vampire 4/5
> Whenever Anje and/or one or more other Vampires you control enter, create a Blood token. This ability triggers only once each turn. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {2}, Sacrifice another creature or a Blood token: Each opponent loses 2 life and you gain 2 life.

**P008d** — for `discard` the engine would bring:
**Soratami Cloudskater** {1}{U} — Creature — Moonfolk Rogue 1/1
> Flying
> {2}, Return a land you control to its owner's hand: Draw a card, then discard a card.

**P008e** — for `graveyard-ability` the engine would bring:
**Sleep of the Dead** {U} — Sorcery
> Tap target creature. It doesn't untap during its controller's next untap step.
> Escape—{2}{U}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

**P008f** — for `graveyard-ability` the engine would bring:
**Venom, Evil Unleashed** {4}{B} — Legendary Creature — Symbiote Villain 4/5
> Deathtouch
> {2}{B}, Exile this card from your graveyard: Put two +1/+1 counters on target creature. It gains deathtouch until end of turn. Activate only as a sorcery.

---

### C009
**Blood for Bones** {3}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Return a creature card from your graveyard to the battlefield, then return another creature card from your graveyard to your hand.

The engine says it looks for: `graveyard`, `death-trigger`, `tokens`, `mill`, `discard`, `sacrifice-fodder`, `death-payoff`, `has:creature+mv>=5`

**P009a** — for `tokens` the engine would bring:
**The Mycotyrant** {1}{B}{G} — Legendary Creature — Elder Fungus */*
> Trample
> The Mycotyrant's power and toughness are each equal to the number of creatures you control that are Fungi and/or Saprolings.
> At the beginning of your end step, create X 1/1 black Fungus creature tokens with "This token can't block," where X is the number of times you descended this turn. (You descend each time a permanent card is put into your graveyard from anywhere.)

**P009b** — for `tokens` the engine would bring:
**Westvale Abbey // Ormendahl, Profane Prince**  — Land // Legendary Creature — Demon
> {T}: Add {C}.
> {5}, {T}, Pay 1 life: Create a 1/1 white and black Human Cleric creature token.
> {5}, {T}, Sacrifice five creatures: Transform this land, then untap it. // Flying, lifelink, indestructible, haste

**P009c** — for `has:creature+mv>=5` the engine would bring:
**Abyssal Gorestalker** {4}{B}{B} — Creature — Horror 6/6
> When this creature enters, each player sacrifices two creatures of their choice.

**P009d** — for `has:creature+mv>=5` the engine would bring:
**Liege of the Pit** {5}{B}{B}{B} — Creature — Demon 7/7
> Flying, trample
> At the beginning of your upkeep, sacrifice a creature other than this creature. If you can't, this creature deals 7 damage to you.
> Morph {B}{B}{B}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P009e** — for `death-trigger` the engine would bring:
**Soulcage Fiend** {1}{B}{B} — Creature — Demon 3/2
> When this creature dies, each player loses 3 life.

**P009f** — for `death-trigger` the engine would bring:
**Flesh Carver** {2}{B} — Creature — Human Wizard 2/2
> Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
> {1}{B}, Sacrifice another creature: Put two +1/+1 counters on this creature.
> When this creature dies, create an X/X black Horror creature token, where X is this creature's power.

---

### C010
**Junkyard Genius** {1}{B}{R} — Creature — Human Artificer 2/2
> When this creature enters, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
> {1}{B}{R}, Sacrifice another creature or artifact: Until end of turn, other creatures you control get +1/+0 and gain menace and haste.

The engine says it looks for: `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`, `artifact-tokens`

**P010a** — for `artifact-tokens` the engine would bring:
**Brimaz, Blight of Oreskos** {2}{W}{B} — Legendary Creature — Phyrexian Cat 3/4
> Whenever you cast a Phyrexian creature or artifact creature spell, incubate X, where X is that spell's mana value. (Create an Incubator token with X +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
> At the beginning of each end step, if a Phyrexian died under your control this turn, proliferate.

**P010b** — for `artifact-tokens` the engine would bring:
**Undercity Dire Rat** {1}{B} — Creature — Rat 2/2
> Rat Tail — When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P010c** — for `death-trigger` the engine would bring:
**Lawless Broker** {2}{B} — Creature — Aetherborn Rogue 3/2
> When this creature dies, put a +1/+1 counter on target creature you control.

**P010d** — for `death-trigger` the engine would bring:
**Festering Mummy** {B} — Creature — Zombie 1/1
> When this creature dies, you may put a -1/-1 counter on target creature.

**P010e** — for `death-payoff` the engine would bring:
**Elas il-Kor, Sadistic Pilgrim** {W}{B} — Legendary Creature — Phyrexian Kor Cleric 2/2
> Deathtouch
> Whenever another creature you control enters, you gain 1 life.
> Whenever another creature you control dies, each opponent loses 1 life.

**P010f** — for `death-payoff` the engine would bring:
**Sarcophagus, Ship of the Dead** {2}{R} — Legendary Artifact — Spacecraft 4/4
> Other creatures you control get +1/+0.
> Whenever a creature dies, if Sarcophagus isn't a creature, put a charge counter on it.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 10+.)
> 10+ | Flying

---

### C011
**Axebane Guardian** {2}{G} — Creature — Human Druid 0/3
> Defender
> {T}: Add X mana in any combination of colors, where X is the number of creatures you control with defender.

The engine says it looks for: `defender`, `mana-sink`

**P011a** — for `defender` the engine would bring:
**Glade Watcher** {1}{G} — Creature — Elemental 3/3
> Defender
> Formidable — {G}: This creature can attack this turn as though it didn't have defender. Activate only if creatures you control have total power 8 or greater.

**P011b** — for `defender` the engine would bring:
**Tinder Wall** {G} — Creature — Plant Wall 0/3
> Defender (This creature can't attack.)
> Sacrifice this creature: Add {R}{R}.
> {R}, Sacrifice this creature: It deals 2 damage to target creature it's blocking.

**P011c** — for `mana-sink` the engine would bring:
**Nimbus Swimmer** {X}{G}{U} — Creature — Leviathan 0/0
> Flying
> This creature enters with X +1/+1 counters on it.

**P011d** — for `mana-sink` the engine would bring:
**Pestilent Wolf** {1}{G} — Creature — Wolf 2/2
> {2}{G}: This creature gains deathtouch until end of turn.

---

### C012
**Captain America, Unbowed** {3}{W} — Legendary Creature — Human Soldier Hero 3/4
> Flash
> When Captain America enters, Soldiers and Heroes you control gain indestructible until end of turn.

The engine says it looks for: `tribe-soldier|hero`

**P012a** — for `tribe-soldier|hero` the engine would bring:
**Spider-UK** {3}{W} — Legendary Creature — Spider Human Hero 3/4
> Web-slinging {2}{W} (You may cast this spell for {2}{W} if you also return a tapped creature you control to its owner's hand.)
> At the beginning of your end step, if two or more creatures entered the battlefield under your control this turn, you draw a card and gain 2 life.

**P012b** — for `tribe-soldier|hero` the engine would bring:
**Crowd-Control Warden** {3}{G}{W} — Creature — Centaur Soldier 4/4
> As this creature enters or is turned face up, put X +1/+1 counters on it, where X is the number of other creatures you control.
> Disguise {3}{G/W}{G/W} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

---

### C013
**Thermopod** {4}{R} — Snow Creature — Slug 4/3
> {S}: This creature gains haste until end of turn. ({S} can be paid with one mana from a snow source.)
> Sacrifice a creature: Add {R}.

The engine says it looks for: `death-trigger`, `tokens`, `has:land+snow`, `sacrifice-fodder`, `death-payoff`

**P013a** — for `sacrifice-fodder` the engine would bring:
**Ral, Crackling Wit** {2}{U}{R} — Legendary Planeswalker — Ral
> Whenever you cast a noncreature spell, put a loyalty counter on Ral.
> +1: Create a 1/1 blue and red Otter creature token with prowess.
> −3: Draw three cards, then discard two cards.
> −10: Draw three cards. You get an emblem with "Instant and sorcery spells you cast have storm." (Whenever you cast an instant or sorcery spell, copy it for each spell cast before it this turn.)

**P013b** — for `sacrifice-fodder` the engine would bring:
**Satyr's Cunning** {R} — Sorcery
> Create a 1/1 red Satyr creature token with "This token can't block."
> Escape—{2}{R}, Exile two other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

**P013c** — for `death-payoff` the engine would bring:
**Waltz of Rage** {3}{R}{R} — Sorcery
> Target creature you control deals damage equal to its power to each other creature. Until end of turn, whenever a creature you control dies, exile the top card of your library. You may play it until the end of your next turn.

**P013d** — for `death-payoff` the engine would bring:
**Spiteful Prankster** {2}{R} — Creature — Devil 3/2
> During your turn, this creature has first strike.
> Whenever another creature dies, this creature deals 1 damage to target player or planeswalker.

(no card in the pool supplies `has:land+snow`)

---

### C014
**Krosan Restorer** {2}{G} — Creature — Human Druid 1/2
> {T}: Untap target land.
> Threshold — {T}: Untap up to three target lands. Activate only if there are seven or more cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`

**P014a** — for `mill` the engine would bring:
**Glamdring, Foe-hammer // Gleam of Death** {2} // {3}{U} — Legendary Artifact — Equipment // Sorcery — Adventure
> Instant and sorcery spells you cast cost {X} less to cast, where X is equipped creature's power.
> Equip {2} // Mill six cards, then put all instant and sorcery cards from among them into your hand. (Then exile this card. You may cast the artifact later from exile.)

**P014b** — for `mill` the engine would bring:
**Patient Naturalist** {2}{G} — Creature — Human Scout 2/3
> When this creature enters, mill three cards. Put a land card from among the milled cards into your hand. If you can't, create a Treasure token. (To mill three cards, put the top three cards of your library into your graveyard.)

**P014c** — for `graveyard` the engine would bring:
**Urza's Tome** {2} — Artifact — Book
> {3}, {T}: Draw a card. Then discard a card unless you exile a historic card from your graveyard. (Artifacts, legendaries, and Sagas are historic.)

**P014d** — for `graveyard` the engine would bring:
**Twists and Turns // Mycoid Maze** {G} — Enchantment // Land — Cave
> If a creature you control would explore, instead you scry 1, then that creature explores.
> When this enchantment enters, target creature you control explores.
> When a land you control enters, if you control seven or more lands, transform this enchantment. // (Transforms from Twists and Turns.)
> {T}: Add {G}.
> {3}{G}, {T}: Look at the top four cards of your library. You may reveal a creature card from among them and put that card into your hand. Put the rest on the bottom of your library in a random order.

---

### C015
**Hookhand Mariner // Riphook Raider** {3}{G} — Creature — Human Werewolf // Creature — Werewolf 4/4
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // This creature can't be blocked by creatures with power 2 or less.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

The engine says it looks for: `day-night`, `flash`

**P015a** — for `day-night` the engine would bring:
**Tovolar's Huntmaster // Tovolar's Packleader** {4}{G}{G} — Creature — Human Werewolf // Creature — Werewolf 6/6
> When this creature enters, create two 2/2 green Wolf creature tokens.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever this creature enters or attacks, create two 2/2 green Wolf creature tokens.
> {2}{G}{G}: Another target Wolf or Werewolf you control fights target creature you don't control.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P015b** — for `day-night` the engine would bring:
**Oakshade Stalker // Moonlit Ambusher** {2}{G} — Creature — Human Ranger Werewolf // Creature — Werewolf 3/3
> You may cast this spell as though it had flash if you pay {2} more to cast it.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P015c** — for `flash` the engine would bring:
**Vines of the Recluse** {G} — Instant
> Target creature gets +1/+2 and gains reach until end of turn. Untap it. (A creature with reach can block creatures with flying.)

**P015d** — for `flash` the engine would bring:
**Something Worth Saving** {1}{G} — Instant
> Mill four cards. You may put a permanent card from among them into your hand. You gain 1 life. (To mill four cards, put the top four cards of your library into your graveyard.)

---

### C016
**Blasting Station** {3} — Artifact
> {T}, Sacrifice a creature: This artifact deals 1 damage to any target.
> Whenever a creature enters, you may untap this artifact.

The engine says it looks for: `tokens`, `death-trigger`, `sacrifice-fodder`, `death-payoff`

**P016a** — for `death-trigger` the engine would bring:
**Paramecia Coloniex** {1}{B} — Creature — Zombie Worm 2/2
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> When this creature dies, you may exile it. When you do, put target creature card from your graveyard on top of your library.

**P016b** — for `death-trigger` the engine would bring:
**Rampant Rejuvenator** {3}{G} — Creature — Plant Hydra 0/0
> This creature enters with two +1/+1 counters on it.
> When this creature dies, search your library for up to X basic land cards, where X is this creature's power, put them onto the battlefield, then shuffle.

**P016c** — for `death-payoff` the engine would bring:
**Grand Nagus Zek** {2}{B} — Legendary Creature — Ferengi Noble 1/1
> Grand Nagus Zek gets +1/+1 for each Treasure you control.
> Whenever another creature dies, create a Treasure token. This ability triggers only once each turn. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P016d** — for `death-payoff` the engine would bring:
**Sanguinary Priest** {3}{B} — Creature — Astartes Cleric 2/4
> Lifelink
> Blood Chalice — Whenever another creature you control dies, this creature deals 1 damage to any target.

**P016e** — for `sacrifice-fodder` the engine would bring:
**Wistfulness** {3}{G/U}{G/U} — Creature — Elemental Incarnation 6/5
> When this creature enters, if {G}{G} was spent to cast it, exile target artifact or enchantment an opponent controls.
> When this creature enters, if {U}{U} was spent to cast it, draw two cards, then discard a card.
> Evoke {G/U}{G/U} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

**P016f** — for `sacrifice-fodder` the engine would bring:
**Kithkeeper** {6}{W} — Creature — Elemental 3/3
> Vivid — When this creature enters, create X 1/1 green and white Kithkin creature tokens, where X is the number of colors among permanents you control.
> Tap three untapped creatures you control: This creature gets +3/+0 and gains flying until end of turn.

---

### C017
**Archmage Emeritus** {2}{U}{U} — Creature — Human Wizard 2/2
> Magecraft — Whenever you cast or copy an instant or sorcery spell, draw a card.

The engine says it looks for: `spells`

**P017a** — for `spells` the engine would bring:
**Brush Off** {2}{U}{U} — Instant
> This spell costs {1}{U} less to cast if it targets an instant or sorcery spell.
> Counter target spell.

**P017b** — for `spells` the engine would bring:
**Growth Curve** {G}{U} — Sorcery
> Put a +1/+1 counter on target creature you control, then double the number of +1/+1 counters on that creature.

---

### C018
**Kami of Empty Graves** {3}{B} — Creature — Spirit 4/1
> Soulshift 3 (When this creature dies, you may return target Spirit card with mana value 3 or less from your graveyard to your hand.)

The engine says it looks for: `tribe-spirit`, `sac-outlet`

**P018a** — for `tribe-spirit` the engine would bring:
**Cruel Deceiver** {1}{B} — Creature — Spirit 2/1
> {1}: Look at the top card of your library.
> {2}: Reveal the top card of your library. If it's a land card, this creature gains "Whenever this creature deals damage to a creature, destroy that creature" until end of turn. Activate only once each turn.

**P018b** — for `tribe-spirit` the engine would bring:
**Searchlight Geist** {2}{B} — Creature — Spirit 2/1
> Flying
> {3}{B}: This creature gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy it.)

**P018c** — for `sac-outlet` the engine would bring:
**Arbiter of Woe** {4}{B}{B} — Creature — Demon 5/4
> As an additional cost to cast this spell, sacrifice a creature.
> Flying
> When this creature enters, each opponent discards a card and loses 2 life. You draw a card and gain 2 life.

**P018d** — for `sac-outlet` the engine would bring:
**Skull Skaab** {U}{B} — Creature — Zombie 2/2
> Exploit (When this creature enters, you may sacrifice a creature.)
> Whenever a creature you control exploits a nontoken creature, create a 2/2 black Zombie creature token.

---

### C019
**Morkrut Banshee** {3}{B}{B} — Creature — Spirit 4/4
> Morbid — When this creature enters, if a creature died this turn, target creature gets -4/-4 until end of turn.

The engine says it looks for: `kill`, `sac-outlet`

**P019a** — for `kill` the engine would bring:
**Mob** {4}{B} — Instant
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Destroy target creature.

**P019b** — for `kill` the engine would bring:
**Syphon Fuel** {4}{B} — Instant
> Target creature gets -6/-6 until end of turn. You gain 2 life.

**P019c** — for `sac-outlet` the engine would bring:
**Automated Warfare System** {2}{B} — Artifact Creature — Construct 2/2
> Flying
> Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, draw a card.

**P019d** — for `sac-outlet` the engine would bring:
**Vraska, Golgari Queen** {2}{B}{G} — Legendary Planeswalker — Vraska
> +2: You may sacrifice another permanent. If you do, you gain 1 life and draw a card.
> −3: Destroy target nonland permanent with mana value 3 or less.
> −9: You get an emblem with "Whenever a creature you control deals combat damage to a player, that player loses the game."

---

### C020
**Runaway Trash-Bot** {3} — Artifact Creature — Construct 0/4
> Trample
> This creature gets +1/+0 for each artifact and/or enchantment card in your graveyard.

The engine says it looks for: `artifacts`, `graveyard`, `enchantments`, `mill`

**P020a** — for `artifacts` the engine would bring:
**Murderer's Axe** {4} — Artifact — Equipment
> Equipped creature gets +2/+2.
> Equip—Discard a card.

**P020b** — for `artifacts` the engine would bring:
**Crawling Chorus** {W} — Creature — Phyrexian Horror 1/1
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature dies, create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block."

**P020c** — for `enchantments` the engine would bring:
**Shiv's Embrace** {2}{R}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 and has flying.
> {R}: Enchanted creature gets +1/+0 until end of turn.

**P020d** — for `enchantments` the engine would bring:
**Shimmerwilds Growth** {1}{G} — Enchantment — Aura
> Enchant land
> As this Aura enters, choose a color.
> Enchanted land is the chosen color.
> Whenever enchanted land is tapped for mana, its controller adds an additional one mana of the chosen color.

**P020e** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

**P020f** — for `mill` the engine would bring:
**Pieces of the Puzzle** {2}{U} — Sorcery
> Reveal the top five cards of your library. Put up to two instant and/or sorcery cards from among them into your hand and the rest into your graveyard.

---

### C071
**Vanguard of Brimaz** {W}{W} — Creature — Cat Soldier 2/2
> Vigilance
> Heroic — Whenever you cast a spell that targets this creature, create a 1/1 white Cat Soldier creature token with vigilance.

The engine says it looks for: `heroic`

**P071a** — for `heroic` the engine would bring:
**Battlewise Valor** {1}{W} — Instant
> Target creature gets +2/+2 until end of turn. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P071b** — for `heroic` the engine would bring:
**Homestead Courage** {W} — Sorcery
> Put a +1/+1 counter on target creature you control. It gains vigilance until end of turn.
> Flashback {W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C072
**Civic Saber** {1} — Artifact — Equipment
> Equipped creature gets +1/+0 for each of its colors.
> Equip {1}

The engine says it looks for: `gold`, `has:creature+gold`

**P072a** — for `gold` the engine would bring:
**Bloodsoaked Insight // Sanguine Morass** {5}{B/R}{B/R} — Sorcery // Land
> This spell costs {1} less to cast for each 1 life your opponents have lost this turn.
> Target opponent exiles the top three cards of their library. Until the end of your next turn, you may play those cards. If you cast a spell this way, mana of any type can be spent to cast it. // This land enters tapped.
> {T}: Add {B} or {R}.

**P072b** — for `gold` the engine would bring:
**Burrowguard Mentor** {G}{W} — Creature — Rabbit Soldier */*
> Trample
> Burrowguard Mentor's power and toughness are each equal to the number of creatures you control.

**P072c** — for `has:creature+gold` the engine would bring:
**Sin Collector** {1}{W}{B} — Creature — Human Cleric 2/1
> When this creature enters, target opponent reveals their hand. You choose an instant or sorcery card from it and exile that card.

**P072d** — for `has:creature+gold` the engine would bring:
**Glowspore Shaman** {B}{G} — Creature — Elf Shaman 3/1
> When this creature enters, mill three cards. You may put a land card from your graveyard on top of your library. (To mill a card, put the top card of your library into your graveyard.)

---

### C073
**Flesh-Eater Imp** {3}{B} — Creature — Phyrexian Imp 2/2
> Flying
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Sacrifice a creature: This creature gets +1/+1 until end of turn.

The engine says it looks for: `poison`, `death-trigger`, `tokens`, `sacrifice-fodder`, `buff`, `death-payoff`, `proliferate`

**P073a** — for `death-payoff` the engine would bring:
**Weatherlight Compleated** {2} — Legendary Artifact — Vehicle 5/5
> Flying
> As long as Weatherlight Compleated has four or more phyresis counters on it, it's a Phyrexian creature in addition to its other types.
> Whenever a creature you control dies, put a phyresis counter on Weatherlight Compleated. Then draw a card if it has seven or more phyresis counters on it. If it doesn't, scry 1.

**P073b** — for `death-payoff` the engine would bring:
**Sanguinary Priest** {3}{B} — Creature — Astartes Cleric 2/4
> Lifelink
> Blood Chalice — Whenever another creature you control dies, this creature deals 1 damage to any target.

**P073c** — for `death-trigger` the engine would bring:
**Fearsome Goblin Pair** {2}{B/R} — Creature — Goblin Soldier 1/1
> When this creature dies, amass Goblins 4. (Put four +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

**P073d** — for `death-trigger` the engine would bring:
**Definitely Not a Turtle** {3} — Creature — Mutant Ninja Turtle 3/2
> When this creature dies, look at the top six cards of your library. You may reveal a land or legendary Turtle card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

**P073e** — for `poison` the engine would bring:
**Hand of the Praetors** {3}{B} — Creature — Phyrexian Zombie 3/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Other creatures you control with infect get +1/+1.
> Whenever you cast a creature spell with infect, target player gets a poison counter.

**P073f** — for `poison` the engine would bring:
**Pestilent Syphoner** {1}{B} — Creature — Phyrexian Insect 1/1
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)

---

### C074
**Shaun & Rebecca, Agents** {1}{G}{W}{U} — Legendary Creature — Human Assassin Scientist 4/4
> Vigilance
> When Shaun & Rebecca enters, search your graveyard, hand, and library for a card named The Animus and put it onto the battlefield, then shuffle.
> {T}: Add {C}. When you do, mill two cards.

The engine says it looks for: `card:The_Animus`, `graveyard-ability`, `fixing`

**P074a** — for `graveyard-ability` the engine would bring:
**Pure Energy** {1}{W} — Sorcery
> Distribute two +1/+1 counters among one or two target creatures.
> Beam me up {2}{W} (You may cast this card from your graveyard for {2}{W} if you also return a creature you control to its owner's hand. Then exile this spell.)

**P074b** — for `graveyard-ability` the engine would bring:
**Embolden** {2}{W} — Instant
> Prevent the next 4 damage that would be dealt this turn to any number of targets, divided as you choose.
> Flashback {1}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

(no card in the pool supplies `card:The_Animus`)

**P074e** — for `fixing` the engine would bring:
**Drowner of Truth // Drowned Jungle** {5}{G/U}{G/U} — Creature — Eldrazi // Land 7/6
> Devoid (This card has no color.)
> When you cast this spell, if {C} was spent to cast it, create two 0/1 colorless Eldrazi Spawn creature tokens with "Sacrifice this token: Add {C}." // This land enters tapped.
> {T}: Add {G} or {U}.

**P074f** — for `fixing` the engine would bring:
**Indatha Crystal** {3} — Artifact
> {T}: Add {W}, {B}, or {G}.
> Cycling {2} ({2}, Discard this card: Draw a card.)

---

### C075
**Nyxbloom Ancient** {4}{G}{G}{G} — Enchantment Creature — Elemental 5/5
> Trample
> If you tap a permanent for mana, it produces three times as much of that mana instead.

The engine says it looks for: `mana-sink`, `x-spells`

**P075a** — for `x-spells` the engine would bring:
**Sylvan Offering** {X}{G} — Sorcery
> Choose an opponent. You and that player each create an X/X green Treefolk creature token.
> Choose an opponent. You and that player each create X 1/1 green Elf Warrior creature tokens.

**P075b** — for `x-spells` the engine would bring:
**Gluttonous Hellkite** {X}{X}{B}{R}{G} — Creature — Dragon 3/3
> When you cast this spell, each player sacrifices X creatures. This creature enters with two +1/+1 counters on it for each creature sacrificed this way.
> Flying, trample

**P075c** — for `mana-sink` the engine would bring:
**Spiritmonger** {3}{B}{G} — Creature — Beast 6/6
> Whenever this creature deals damage to a creature, put a +1/+1 counter on this creature.
> {B}: Regenerate this creature.
> {G}: This creature becomes the color of your choice until end of turn.

**P075d** — for `mana-sink` the engine would bring:
**Clan Defiance** {X}{R}{G} — Sorcery
> Choose one or more —
> • Clan Defiance deals X damage to target creature with flying.
> • Clan Defiance deals X damage to target creature without flying.
> • Clan Defiance deals X damage to target player or planeswalker.

---

### C076
**Bilbo, Birthday Celebrant** {W}{B}{G} — Legendary Creature — Halfling Rogue 2/3
> If you would gain life, you gain that much life plus 1 instead.
> {2}{W}{B}{G}, {T}, Exile Bilbo: Search your library for any number of creature cards, put them onto the battlefield, then shuffle. Activate only if you have 111 or more life.

The engine says it looks for: `lifegain`, `fixing`

**P076a** — for `lifegain` the engine would bring:
**Story Seeker** {1}{W} — Creature — Dwarf Cleric 2/2
> Lifelink

**P076b** — for `lifegain` the engine would bring:
**Oreskos Sun Guide** {1}{W} — Creature — Cat Monk 2/2
> Inspired — Whenever this creature becomes untapped, you gain 2 life.

**P076c** — for `fixing` the engine would bring:
**Beza, the Bounding Spring** {2}{W}{W} — Legendary Creature — Elemental Elk 4/5
> When Beza enters, create a Treasure token if an opponent controls more lands than you. You gain 4 life if an opponent has more life than you. Create two 1/1 blue Fish creature tokens if an opponent controls more creatures than you. Draw a card if an opponent has more cards in hand than you.

**P076d** — for `fixing` the engine would bring:
**Karametra's Favor** {1}{G} — Enchantment — Aura
> Enchant creature
> When this Aura enters, draw a card.
> Enchanted creature has "{T}: Add one mana of any color."

---

### C077
**Escarpment Fortress** {4}{W} — Creature — Wall 3/5
> Defender (This creature can't attack.)
> Reach (This creature can block creatures with flying.)
> Other creatures you control get +1/+0.
> Whenever you attack with two or more creatures, draw a card.

The engine says it looks for: `attackers`

**P077a** — for `attackers` the engine would bring:
**Righteous Valkyrie** {2}{W} — Creature — Angel Cleric 2/4
> Flying
> Whenever another Angel or Cleric you control enters, you gain life equal to that creature's toughness.
> As long as you have at least 7 life more than your starting life total, creatures you control get +2/+2.

**P077b** — for `attackers` the engine would bring:
**Vizkopa Guildmage** {W}{B} — Creature — Human Wizard 2/2
> {1}{W}{B}: Target creature gains lifelink until end of turn.
> {1}{W}{B}: Whenever you gain life this turn, each opponent loses that much life.

---

### C078
**Might Beyond Reason** {3}{G} — Instant
> Put two +1/+1 counters on target creature.
> Delirium — Put three +1/+1 counters on that creature instead if there are four or more card types among cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `graveyard-types`

**P078a** — for `graveyard-types` the engine would bring:
**Gruul Cluestone** {3} — Artifact
> {T}: Add {R} or {G}.
> {R}{G}, {T}, Sacrifice this artifact: Draw a card.

**P078b** — for `graveyard-types` the engine would bring:
**Guild Globe** {2} — Artifact
> When this artifact enters, draw a card.
> {2}, {T}, Sacrifice this artifact: Add two mana of different colors.

**P078c** — for `mill` the engine would bring:
**Codex Shredder** {1} — Artifact
> {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> {5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

**P078d** — for `mill` the engine would bring:
**Acolyte of Affliction** {2}{B}{G} — Creature — Human Cleric 2/3
> When this creature enters, mill two cards, then you may return a permanent card from your graveyard to your hand.

**P078e** — for `graveyard` the engine would bring:
**Erstwhile Trooper** {1}{B}{G} — Creature — Zombie Soldier 2/2
> Discard a creature card: This creature gets +2/+2 and gains trample until end of turn. Activate only once each turn.

**P078f** — for `graveyard` the engine would bring:
**Midnight Tilling** {1}{G} — Instant
> Mill four cards, then you may return a permanent card from among them to your hand. (To mill four cards, put the top four cards of your library into your graveyard.)

---

### C079
**Cathartic Reunion** {1}{R} — Sorcery
> As an additional cost to cast this spell, discard two cards.
> Draw three cards.

The engine says it looks for: `graveyard-ability`, `has:card+madness`

**P079a** — for `graveyard-ability` the engine would bring:
**Phoenix Chick** {R} — Creature — Phoenix 1/1
> Flying, haste
> This creature can't block.
> Whenever you attack with three or more creatures, you may pay {R}{R}. If you do, return this card from your graveyard to the battlefield tapped and attacking with a +1/+1 counter on it.

**P079b** — for `graveyard-ability` the engine would bring:
**Conflagrate** {X}{X}{R} — Sorcery
> Conflagrate deals X damage divided as you choose among any number of targets.
> Flashback—{R}{R}, Discard X cards. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P079c** — for `has:card+madness` the engine would bring:
**Terminal Agony** {2}{B}{R} — Sorcery
> Destroy target creature.
> Madness {B}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P079d** — for `has:card+madness` the engine would bring:
**Violent Eruption** {1}{R}{R}{R} — Instant
> Violent Eruption deals 4 damage divided as you choose among any number of targets.
> Madness {1}{R}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

---

### C080
**Relic Amulet** {2} — Artifact
> Whenever you cast an instant, sorcery, or Wizard spell, put a charge counter on this artifact.
> {2}, {T}, Remove all charge counters from this artifact: It deals that much damage to target creature.

The engine says it looks for: `spells`, `has:wizard`, `proliferate`

**P080a** — for `spells` the engine would bring:
**Pinion Feast** {4}{G} — Instant
> Destroy target creature with flying. Bolster 2. (Choose a creature with the least toughness among creatures you control and put two +1/+1 counters on it.)

**P080b** — for `spells` the engine would bring:
**Fanatical Strength** {1}{G} — Instant
> Target creature gets +3/+3 and gains trample until end of turn.

**P080c** — for `has:wizard` the engine would bring:
**Overwhelmed Archivist // Archive Haunt** {2}{U} — Creature — Human Wizard // Creature — Spirit Wizard 3/2
> When this creature enters, draw a card, then discard a card.
> Disturb {3}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> Whenever this creature attacks, draw a card, then discard a card.
> If Archive Haunt would be put into a graveyard from anywhere, exile it instead.

**P080d** — for `has:wizard` the engine would bring:
**Vedalken Humiliator** {3}{U} — Creature — Vedalken Wizard 3/4
> Metalcraft — Whenever this creature attacks, if you control three or more artifacts, creatures your opponents control lose all abilities and have base power and toughness 1/1 until end of turn.

**P080e** — for `proliferate` the engine would bring:
**Tainted Observer** {1}{G}{U} — Creature — Phyrexian Bird 2/3
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> Whenever another creature you control enters, you may pay {2}. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P080f** — for `proliferate` the engine would bring:
**Mesmerizing Dose** {1}{U}{U} — Enchantment — Aura
> Enchant creature
> When this Aura enters, tap enchanted creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Enchanted creature doesn't untap during its controller's untap step.

---

### C081
**Dregscape Sliver** {1}{B} — Creature — Sliver 2/2
> Each Sliver creature card in your graveyard has unearth {2}.
> Unearth {2} ({2}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

The engine says it looks for: `has:sliver`, `discard`, `mill`, `sac-outlet`, `blink`

**P081a** — for `mill` the engine would bring:
**Disciples of Gix** {4}{B}{B} — Creature — Phyrexian Human 4/4
> When this creature enters, search your library for up to three artifact cards, put them into your graveyard, then shuffle.

**P081b** — for `mill` the engine would bring:
**Grim Javelineer** {2}{B} — Creature — Human Warrior 3/2
> Whenever you attack, target attacking creature gets +1/+0 until end of turn. When that creature dies this turn, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

**P081c** — for `discard` the engine would bring:
**Elusive Tormentor // Insidious Mist** {2}{B}{B} — Creature — Vampire Wizard // Creature — Elemental 4/4
> {1}, Discard a card: Transform this creature. // Hexproof, indestructible
> This creature can't block and can't be blocked.
> Whenever this creature attacks and isn't blocked, you may pay {2}{B}. If you do, transform it.

**P081d** — for `discard` the engine would bring:
**Grixis Battlemage** {2}{B} — Creature — Human Wizard 2/2
> {U}, {T}: Draw a card, then discard a card.
> {R}, {T}: Target creature can't block this turn.

**P081e** — for `has:sliver` the engine would bring:
**Spitting Sliver** {4}{B} — Creature — Sliver 3/3
> All Sliver creatures have first strike.

**P081f** — for `has:sliver` the engine would bring:
**Skeletal Changeling** {1}{B} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> {1}{B}: Regenerate this creature.

---

### C082
**Season of Growth** {1}{G} — Enchantment
> Whenever a creature you control enters, scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> Whenever you cast a spell that targets a creature you control, draw a card.

The engine says it looks for: `heroic`

**P082a** — for `heroic` the engine would bring:
**Leafcrown Dryad** {1}{G} — Enchantment Creature — Nymph Dryad 2/2
> Bestow {3}{G} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
> Reach
> Enchanted creature gets +2/+2 and has reach.

**P082b** — for `heroic` the engine would bring:
**Runes of the Deus** {4}{R/G} — Enchantment — Aura
> Enchant creature
> As long as enchanted creature is red, it gets +1/+1 and has double strike. (It deals both first-strike and regular combat damage.)
> As long as enchanted creature is green, it gets +1/+1 and has trample.

---

### C083
**Captive Weird // Compleated Conjurer** {U} — Creature — Weird // Creature — Phyrexian Weird 1/3
> Defender
> {3}{R/P}: Transform this creature. Activate only as a sorcery. ({R/P} can be paid with either {R} or 2 life.) // When this creature transforms into Compleated Conjurer, exile the top card of your library. Until the end of your next turn, you may play that card.

The engine says it looks for: `transform`

**P083a** — for `transform` the engine would bring:
**The Legend of Kuruk // Avatar Kuruk** {2}{U}{U} — Enchantment — Saga // Legendary Creature — Avatar
> (As this Saga enters and after your draw step, add a lore counter.)
> I, II — Scry 2, then draw a card.
> III — Exile this Saga, then return it to the battlefield transformed under your control. // Whenever you cast a spell, create a 1/1 colorless Spirit creature token with "This token can't block or be blocked by non-Spirit creatures."
> Exhaust — Waterbend {20}: Take an extra turn after this one. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}. Activate each exhaust ability only once.)

**P083b** — for `transform` the engine would bring:
**Thraben Gargoyle // Stonewing Antagonizer** {1} — Artifact Creature — Gargoyle // Artifact Creature — Gargoyle Horror 2/2
> Defender
> {6}: Transform this creature. // Flying

---

### C084
**Cut of the Profits** {X}{B}{B} — Sorcery
> Casualty 3 (As you cast this spell, you may sacrifice a creature with power 3 or greater. When you do, copy this spell.)
> You draw X cards and you lose X life.

The engine says it looks for: `death-trigger`, `sacrifice-fodder`

**P084a** — for `sacrifice-fodder` the engine would bring:
**Cauldron Familiar** {B} — Creature — Cat 1/1
> When this creature enters, each opponent loses 1 life and you gain 1 life.
> Sacrifice a Food: Return this card from your graveyard to the battlefield.

**P084b** — for `sacrifice-fodder` the engine would bring:
**Avengers: Under Siege** {2}{B}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Create two 2/1 black Villain creature tokens with menace.
> II — This Saga deals 2 damage to each non-Villain creature and each opponent.
> III — Create a Treasure token for each Villain you control.

**P084c** — for `death-trigger` the engine would bring:
**Butcher Ghoul** {1}{B} — Creature — Zombie 1/1
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

**P084d** — for `death-trigger` the engine would bring:
**Mintstrosity** {1}{B} — Creature — Horror 3/1
> When this creature dies, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C085
**Hero of Oxid Ridge** {2}{R}{R} — Creature — Human Knight 4/2
> Haste
> Battle cry (Whenever this creature attacks, each other attacking creature gets +1/+0 until end of turn.)
> Whenever this creature attacks, creatures with power 1 or less can't block this turn.

The engine says it looks for: `attackers`

**P085a** — for `attackers` the engine would bring:
**Retriever Phoenix** {3}{R} — Creature — Phoenix 2/2
> Flying, haste
> When this creature enters, if you cast it, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)
> As long as this card is in your graveyard, if you would learn, you may instead return this card to the battlefield.

**P085b** — for `attackers` the engine would bring:
**Iroh, Firebending Instructor** {2}{R} — Legendary Creature — Human Noble Ally 2/2
> Whenever Iroh attacks, attacking creatures get +1/+1 until end of turn.

---

### C086
**Filigree Angel** {5}{W}{W}{U} — Artifact Creature — Angel 4/4
> Flying
> When this creature enters, you gain 3 life for each artifact you control.

The engine says it looks for: `artifacts`, `fixing`, `cheat-into-play`

**P086a** — for `cheat-into-play` the engine would bring:
**Curse of Unbinding** {6}{U} — Enchantment — Aura Curse
> Enchant player
> At the beginning of enchanted player's upkeep, that player reveals cards from the top of their library until they reveal a creature card. Put that card onto the battlefield under your control. That player puts the rest of the revealed cards into their graveyard.

**P086b** — for `cheat-into-play` the engine would bring:
**Chief Montgomery Scott** {2}{G}{U} — Legendary Creature — Human Artificer 3/3
> Strange new worlds — {6}, {T}: You may put a creature or Spacecraft card from your hand onto the battlefield. It enters with X additional +1/+1 counters on it if it's a creature and X additional charge counters on it if it's a Spacecraft, where X is the number of differently named lands you control.

**P086c** — for `fixing` the engine would bring:
**All-Fates Scroll** {3} — Artifact
> {T}: Add one mana of any color.
> {7}, {T}, Sacrifice this artifact: Draw X cards, where X is the number of differently named lands you control.

**P086d** — for `fixing` the engine would bring:
**Paradise Plume** {4} — Artifact
> As this artifact enters, choose a color.
> Whenever a player casts a spell of the chosen color, you may gain 1 life.
> {T}: Add one mana of the chosen color.

**P086e** — for `artifacts` the engine would bring:
**Lantern of Revealing** {3} — Artifact
> {T}: Add one mana of any color.
> {4}, {T}: Look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped. If you don't put the card onto the battlefield, you may put it on the bottom of your library.

**P086f** — for `artifacts` the engine would bring:
**Juggernaut** {4} — Artifact Creature — Juggernaut 5/3
> This creature attacks each combat if able.
> This creature can't be blocked by Walls.

---

### C087
**Osteomancer Adept** {1}{B} — Creature — Squirrel Warlock 2/2
> Deathtouch
> {T}: Until end of turn, you may cast creature spells from your graveyard by foraging in addition to paying their other costs. If you cast a spell this way, that creature enters with a finality counter on it. (To forage, exile three cards from your graveyard or sacrifice a Food. If a creature with a finality counter on it would die, exile it instead.)

The engine says it looks for: `graveyard`, `mill`, `discard`, `food`

**P087a** — for `mill` the engine would bring:
**Gnawing Vermin** {B} — Creature — Rat 1/1
> When this creature enters, target player mills two cards.
> When this creature dies, target creature you don't control gets -1/-1 until end of turn.

**P087b** — for `mill` the engine would bring:
**Tricorder** {1} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Whenever equipped creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P087c** — for `discard` the engine would bring:
**Undertaker** {1}{B} — Creature — Human Spellshaper 1/1
> {B}, {T}, Discard a card: Return target creature card from your graveyard to your hand.

**P087d** — for `discard` the engine would bring:
**Inner Demons Gangsters** {3}{B} — Creature — Human Rogue Villain 3/4
> Discard a card: This creature gets +1/+0 and gains menace until end of turn. Activate only as a sorcery. (It can't be blocked except by two or more creatures.)

**P087e** — for `graveyard` the engine would bring:
**Diresight** {2}{B} — Sorcery
> Surveil 2, then draw two cards. You lose 2 life. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P087f** — for `graveyard` the engine would bring:
**Fade from Memory** {B} — Instant
> Exile target card from a graveyard.
> Cycling {B} ({B}, Discard this card: Draw a card.)

---

### C088
**The Fantasticar** {3} — Legendary Artifact — Vehicle 4/4
> Flying
> Whenever you cast a noncreature spell, you may have The Fantasticar become an artifact creature until end of turn.
> Whenever you cast your fourth noncreature spell each turn, you may sacrifice The Fantasticar. If you do, create four 4/4 colorless Construct artifact creature tokens with flying and haste.

The engine says it looks for: `noncreature`

**P088a** — for `noncreature` the engine would bring:
**Dueling Rapier** {R} — Artifact — Equipment
> Flash
> When this Equipment enters, attach it to target creature you control.
> Equipped creature gets +2/+0.
> Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

**P088b** — for `noncreature` the engine would bring:
**Chromatic Star** {1} — Artifact
> {1}, {T}, Sacrifice this artifact: Add one mana of any color.
> When this artifact is put into a graveyard from the battlefield, draw a card.

---

### C089
**Wildwood Mentor** {2}{G} — Creature — Treefolk 1/1
> Whenever a token you control enters, put a +1/+1 counter on this creature.
> Whenever this creature attacks, another target attacking creature gets +X/+X until end of turn, where X is this creature's power.

The engine says it looks for: `tokens`, `artifact-tokens`

**P089a** — for `artifact-tokens` the engine would bring:
**Magic Pot** {3} — Artifact Creature — Goblin Construct 1/4
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> {2}, {T}: Exile target card from a graveyard.

**P089b** — for `artifact-tokens` the engine would bring:
**Patient Naturalist** {2}{G} — Creature — Human Scout 2/3
> When this creature enters, mill three cards. Put a land card from among the milled cards into your hand. If you can't, create a Treasure token. (To mill three cards, put the top three cards of your library into your graveyard.)

**P089c** — for `tokens` the engine would bring:
**Sickleslicer** {3} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +2/+2.
> Equip {4}

**P089d** — for `tokens` the engine would bring:
**Camellia, the Seedmiser** {1}{B}{G} — Legendary Creature — Squirrel Warlock 3/3
> Menace
> Other Squirrels you control have menace.
> Whenever you sacrifice one or more Foods, create a 1/1 green Squirrel creature token.
> {2}, Forage: Put a +1/+1 counter on each other Squirrel you control. (To forage, exile three cards from your graveyard or sacrifice a Food.)

---

### C090
**The Last Ride** {B} — Legendary Artifact — Vehicle 13/13
> The Last Ride gets -X/-X, where X is your life total.
> {2}{B}, Pay 2 life: Draw a card.
> Crew 2

The engine says it looks for: `pays-life`

**P090a** — for `pays-life` the engine would bring:
**Grimclaw Bats** {1}{B} — Creature — Bat 1/1
> Flying
> {B}, Pay 1 life: This creature gets +1/+1 until end of turn.

**P090b** — for `pays-life` the engine would bring:
**Killing Wave** {X}{B} — Sorcery
> For each creature, its controller sacrifices it unless they pay X life.

---

### C091
**Wedding Security** {3}{B}{B} — Creature — Vampire Soldier 4/4
> Whenever this creature attacks, you may sacrifice a Blood token. If you do, put a +1/+1 counter on this creature and draw a card.

The engine says it looks for: `blood`

**P091a** — for `blood` the engine would bring:
**Pointed Discussion** {2}{B} — Sorcery
> You draw two cards, lose 2 life, then create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P091b** — for `blood` the engine would bring:
**Grisly Ritual** {5}{B} — Sorcery
> Destroy target creature or planeswalker. Create two Blood tokens. (They're artifacts with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

---

### C092
**Brawn** {3}{G} — Creature — Incarnation 3/3
> Trample
> As long as this card is in your graveyard and you control a Forest, creatures you control have trample.

The engine says it looks for: `discard`, `mill`

**P092a** — for `mill` the engine would bring:
**Rot Farm Skeleton** {2}{B}{G} — Creature — Plant Skeleton 4/1
> This creature can't block.
> {2}{B}{G}, Mill four cards: Return this card from your graveyard to the battlefield. Activate only as a sorcery.

**P092b** — for `mill` the engine would bring:
**Wreck and Rebuild** {1}{R}{G} — Sorcery
> Choose one —
> • Destroy target artifact or enchantment.
> • Mill five cards, then you may put a land card from your graveyard onto the battlefield tapped.
> Flashback {3}{R}{G}

**P092c** — for `discard` the engine would bring:
**Peer Past the Veil** {2}{R}{G} — Instant
> Discard your hand. Then draw X cards, where X is the number of card types among cards in your graveyard.

**P092d** — for `discard` the engine would bring:
**Troyan, Gutsy Explorer** {1}{G}{U} — Legendary Creature — Vedalken Scout 1/3
> {T}: Add {G}{U}. Spend this mana only to cast spells with mana value 5 or greater or spells with {X} in their mana costs.
> {U}, {T}: Draw a card, then discard a card.

---

### C093
**The Binding of the Titans** {1}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Each player mills three cards.
> II — Exile up to two target cards from graveyards. For each creature card exiled this way, you gain 1 life.
> III — Return target creature or land card from your graveyard to your hand.

The engine says it looks for: `mill`, `discard`, `lands-in-graveyard`

**P093a** — for `lands-in-graveyard` the engine would bring:
**Roiling Regrowth** {2}{G} — Instant
> Sacrifice a land. Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

**P093b** — for `lands-in-graveyard` the engine would bring:
**Edge of Autumn** {1}{G} — Sorcery
> If you control four or fewer lands, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> Cycling—Sacrifice a land. (Sacrifice a land, Discard this card: Draw a card.)

**P093c** — for `mill` the engine would bring:
**Greater Mossdog** {3}{G} — Creature — Plant Dog 3/3
> Dredge 3 (If you would draw a card, you may mill three cards instead. If you do, return this card from your graveyard to your hand.)

**P093d** — for `mill` the engine would bring:
**Grisly Salvage** {B}{G} — Instant
> Reveal the top five cards of your library. You may put a creature or land card from among them into your hand. Put the rest into your graveyard.

**P093e** — for `discard` the engine would bring:
**Deepwood Drummer** {1}{G} — Creature — Human Spellshaper 1/1
> {G}, {T}, Discard a card: Target creature gets +2/+2 until end of turn.

**P093f** — for `discard` the engine would bring:
**Llanowar Mentor** {G} — Creature — Elf Spellshaper 1/1
> {G}, {T}, Discard a card: Create a 1/1 green Elf Druid creature token named Llanowar Elves. It has "{T}: Add {G}."

---

### C094
**Sound the Call** {2}{G} — Sorcery
> Create a 1/1 green Wolf creature token. It has "This token gets +1/+1 for each card named Sound the Call in each graveyard."

The engine says it looks for: `card:Sound_the_Call`

(no card in the pool supplies `card:Sound_the_Call`)

---

### C095
**Dredging Claw** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has menace. (It can't be blocked except by two or more creatures.)
> Whenever a creature enters from your graveyard, you may attach this Equipment to it.
> Equip {1}{B} ({1}{B}: Attach to target creature you control. Equip only as a sorcery.)

The engine says it looks for: `graveyard`, `saboteur`, `reanimation`

**P095a** — for `reanimation` the engine would bring:
**Claim // Fame** {B} // {1}{R} — Sorcery // Sorcery
> Return target creature card with mana value 2 or less from your graveyard to the battlefield. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Target creature gets +2/+0 and gains haste until end of turn.

**P095b** — for `reanimation` the engine would bring:
**Whisper, Blood Liturgist** {3}{B} — Legendary Creature — Human Cleric 2/2
> {T}, Sacrifice two creatures: Return target creature card from your graveyard to the battlefield.

**P095c** — for `saboteur` the engine would bring:
**Headless Specter** {1}{B}{B} — Creature — Specter 2/2
> Flying
> Hellbent — Whenever this creature deals combat damage to a player, if you have no cards in hand, that player discards a card at random.

**P095d** — for `saboteur` the engine would bring:
**Yuan-Ti Fang-Blade** {2}{B} — Creature — Snake Rogue 2/2
> Deathtouch
> Whenever this creature deals combat damage to a player, venture into the dungeon. (Enter the first room or advance to the next room.)

**P095e** — for `graveyard` the engine would bring:
**Sludge Titan** {4}{B/G}{B/G} — Creature — Zombie Giant 6/6
> Trample
> Whenever this creature enters or attacks, mill five cards. You may put a creature card and/or a land card from among them into your hand.

**P095f** — for `graveyard` the engine would bring:
**Evangel of Synthesis** {U}{B} — Creature — Phyrexian Human Cleric 2/3
> When this creature enters, draw a card, then discard a card.
> As long as you've drawn two or more cards this turn, this creature gets +1/+0 and has menace.

---

### C096
**Settle Beyond Reality** {4}{W} — Sorcery
> Choose one or both —
> • Exile target creature you don't control.
> • Exile target creature you control, then return it to the battlefield under its owner's control.

The engine says it looks for: `etb`, `has:creature+etb`

**P096a** — for `etb` the engine would bring:
**Skyclave Cleric // Skyclave Basilica** {1}{W} — Creature — Kor Cleric // Land 1/3
> When this creature enters, you gain 2 life. // This land enters tapped.
> {T}: Add {W}.

**P096b** — for `etb` the engine would bring:
**Breya, Etherium Shaper** {W}{U}{B}{R} — Legendary Artifact Creature — Human 4/4
> When Breya enters, create two 1/1 blue Thopter artifact creature tokens with flying.
> {2}, Sacrifice two artifacts: Choose one —
> • Breya deals 3 damage to target player or planeswalker.
> • Target creature gets -4/-4 until end of turn.
> • You gain 5 life.

**P096c** — for `has:creature+etb` the engine would bring:
**Sunrise Seeker** {4}{W} — Creature — Human Scout 3/3
> Vigilance
> When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

**P096d** — for `has:creature+etb` the engine would bring:
**SP//dr, Piloted by Peni** {3}{W}{U} — Legendary Artifact Creature — Spider Hero 4/4
> Vigilance
> When SP//dr enters, put a +1/+1 counter on target creature.
> Whenever a modified creature you control deals combat damage to a player, draw a card. (Equipment, Auras you control, and counters are modifications.)

---

### C097
**Leonin Shikari** {1}{W} — Creature — Cat Soldier 2/2
> You may activate equip abilities any time you could cast an instant.

The engine says it looks for: `equipment`

**P097a** — for `equipment` the engine would bring:
**Swiftfoot Boots** {2} — Artifact — Equipment
> Equipped creature has hexproof and haste. (It can't be the target of spells or abilities your opponents control. It can attack and {T} no matter when it came under your control.)
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P097b** — for `equipment` the engine would bring:
**Peregrine Mask** {1} — Artifact — Equipment
> Equipped creature has defender, flying, and first strike.
> Equip {2}

---

### C098
**Disciples of Gix** {4}{B}{B} — Creature — Phyrexian Human 4/4
> When this creature enters, search your library for up to three artifact cards, put them into your graveyard, then shuffle.

The engine says it looks for: `graveyard`, `reanimation`, `recursion`, `graveyard-ability`, `artifacts`

**P098a** — for `recursion` the engine would bring:
**Sedraxis Specter** {U}{B}{R} — Creature — Specter 3/2
> Flying
> Whenever this creature deals combat damage to a player, that player discards a card.
> Unearth {1}{B} ({1}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P098b** — for `recursion` the engine would bring:
**Ghen, Arcanum Weaver** {R}{W}{B} — Legendary Creature — Human Wizard 2/3
> {R}{W}{B}, {T}, Sacrifice an enchantment: Return target enchantment card from your graveyard to the battlefield.

**P098c** — for `reanimation` the engine would bring:
**Technomancer** {5}{B}{B} — Artifact Creature — Necron Wizard 5/1
> When this creature enters, mill three cards, then return any number of artifact creature cards with total mana value 6 or less from your graveyard to the battlefield.

**P098d** — for `reanimation` the engine would bring:
**Grave Upheaval** {4}{B}{R} — Sorcery
> Put target creature card from a graveyard onto the battlefield under your control. It gains haste.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P098e** — for `graveyard-ability` the engine would bring:
**Purple Pentapus** {B} — Creature — Octopus Starfish 1/1
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {2}{B}, Tap an untapped creature you control: Return this card from your graveyard to the battlefield tapped.

**P098f** — for `graveyard-ability` the engine would bring:
**Sever the Bloodline** {3}{B} — Sorcery
> Exile target creature and all other creatures with the same name as that creature.
> Flashback {5}{B}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C099
**Bankrupt in Blood** {1}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice two creatures.
> Draw three cards.

The engine says it looks for: `tokens`, `death-trigger`, `sacrifice-fodder`, `death-payoff`

**P099a** — for `sacrifice-fodder` the engine would bring:
**Kimoyo Beads** {4} — Artifact
> At the beginning of your end step, choose one that hasn't been chosen —
> • AV Bead — Draw a card.
> • Communication Bead — Create two 1/1 white Soldier creature tokens.
> • Prime Bead — You gain 3 life. Exile this artifact, then return it to the battlefield under its owner's control.

**P099b** — for `sacrifice-fodder` the engine would bring:
**Blight Mound** {2}{B} — Enchantment
> Attacking Pests you control get +1/+0 and have menace.
> Whenever a nontoken creature you control dies, create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."

**P099c** — for `tokens` the engine would bring:
**Send in the Pest** {1}{B} — Sorcery
> Each opponent discards a card. You create a 1/1 black and green Pest creature token with "Whenever this token attacks, you gain 1 life."

**P099d** — for `tokens` the engine would bring:
**Corpseweft** {2}{B} — Enchantment
> {1}{B}, Exile one or more creature cards from your graveyard: Create a tapped X/X black Zombie Horror creature token, where X is twice the number of cards exiled this way.

**P099e** — for `death-payoff` the engine would bring:
**Reaper of the Wilds** {2}{B}{G} — Creature — Gorgon 4/5
> Whenever another creature dies, scry 1.
> {B}: This creature gains deathtouch until end of turn.
> {1}{G}: This creature gains hexproof until end of turn.

**P099f** — for `death-payoff` the engine would bring:
**Ruthless Deathfang** {4}{U}{B} — Creature — Dragon 4/4
> Flying
> Whenever you sacrifice a creature, target opponent sacrifices a creature of their choice.

---

### C100
**Golgari Raiders** {3}{G} — Creature — Elf Warrior 0/0
> Haste
> Undergrowth — This creature enters with a +1/+1 counter on it for each creature card in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `sac-outlet`

**P100a** — for `sac-outlet` the engine would bring:
**Relic Vial** {3} — Artifact
> {2}, {T}, Sacrifice a creature: Draw a card.
> As long as you control a Cleric, this artifact has "Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life."

**P100b** — for `sac-outlet` the engine would bring:
**Orochi Eggwatcher // Shidako, Broodmistress** {2}{G} — Creature — Snake Shaman // Legendary Creature — Snake Shaman 1/1
> {2}{G}, {T}: Create a 1/1 green Snake creature token. If you control ten or more creatures, flip this creature. // {G}, Sacrifice a creature: Target creature gets +3/+3 until end of turn.

**P100c** — for `graveyard` the engine would bring:
**Tricorder** {1} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Whenever equipped creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P100d** — for `graveyard` the engine would bring:
**Thornado** {2}{G} — Instant
> Destroy target creature with flying.
> Cycling {1}{G} ({1}{G}, Discard this card: Draw a card.)

**P100e** — for `mill` the engine would bring:
**Tribune of Rot** {1}{B/G}{B/G} — Creature — Elf Shaman 3/3
> Whenever this creature attacks, mill two cards. For each creature card milled this way, create a 1/1 green Saproling creature token.

**P100f** — for `mill` the engine would bring:
**Patient Naturalist** {2}{G} — Creature — Human Scout 2/3
> When this creature enters, mill three cards. Put a land card from among the milled cards into your hand. If you can't, create a Treasure token. (To mill three cards, put the top three cards of your library into your graveyard.)

---

### C101
**Dark Prophecy** {B}{B}{B} — Enchantment
> Whenever a creature you control dies, you draw a card and you lose 1 life.

The engine says it looks for: `sac-outlet`, `tokens`

**P101a** — for `sac-outlet` the engine would bring:
**Kingpin's Enforcers** {2}{B} — Creature — Human Villain 2/3
> Lifelink
> {2}{B}, Sacrifice an artifact or creature: Draw a card.

**P101b** — for `sac-outlet` the engine would bring:
**Golgari Rotwurm** {3}{B}{G} — Creature — Zombie Wurm 5/4
> {B}, Sacrifice a creature: Target player loses 1 life.

**P101c** — for `tokens` the engine would bring:
**Retrofitter Foundry** {1} — Artifact
> {3}: Untap this artifact.
> {2}, {T}: Create a 1/1 colorless Servo artifact creature token.
> {1}, {T}, Sacrifice a Servo: Create a 1/1 colorless Thopter artifact creature token with flying.
> {T}, Sacrifice a Thopter: Create a 4/4 colorless Construct artifact creature token.

**P101d** — for `tokens` the engine would bring:
**Angrath, Captain of Chaos** {2}{B/R}{B/R} — Legendary Planeswalker — Angrath
> Creatures you control have menace.
> −2: Amass Zombies 2. (Put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

---

### C102
**Nightbird's Clutches** {1}{R} — Sorcery
> Up to two target creatures can't block this turn.
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `saboteur`, `discard`, `mill`

**P102a** — for `mill` the engine would bring:
**Millstone** {2} — Artifact
> {2}, {T}: Target player mills two cards.

**P102b** — for `mill` the engine would bring:
**Fuss // Bother** {2}{R/W} // {4}{W/U}{W/U} — Instant // Sorcery
> Put a +1/+1 counter on each attacking creature you control. // Create three 1/1 colorless Thopter artifact creature tokens with flying. Surveil 2.

**P102c** — for `saboteur` the engine would bring:
**Dream-Thief's Bandana** {2} — Artifact — Equipment
> Whenever equipped creature deals combat damage to a player, look at the top card of their library, then exile it face down. For as long as it remains exiled, you may play it, and mana of any type can be spent to cast that spell.
> Equip {1}

**P102d** — for `saboteur` the engine would bring:
**Buster Sword** {3} — Artifact — Equipment
> Equipped creature gets +3/+2.
> Whenever equipped creature deals combat damage to a player, draw a card, then you may cast a spell from your hand with mana value less than or equal to that damage without paying its mana cost.
> Equip {2}

**P102e** — for `discard` the engine would bring:
**Rummaging Goblin** {2}{R} — Creature — Goblin Rogue 1/1
> {T}, Discard a card: Draw a card.

**P102f** — for `discard` the engine would bring:
**Vampires' Vengeance** {2}{R} — Instant
> Vampires' Vengeance deals 2 damage to each non-Vampire creature. Create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

---

### C103
**Grim Strider** {3}{B} — Creature — Horror 6/6
> This creature gets -1/-1 for each card in your hand.

The engine says it looks for: `discard`, `empty-hand`, `hand-size`

**P103a** — for `hand-size` the engine would bring:
**Jenova, Ancient Calamity** {2}{B}{G} — Legendary Creature — Alien 1/5
> At the beginning of combat on your turn, put a number of +1/+1 counters equal to Jenova's power on up to one other target creature. That creature becomes a Mutant in addition to its other types.
> Whenever a Mutant you control dies during your turn, you draw cards equal to its power.

**P103b** — for `hand-size` the engine would bring:
**Contaminated Drink** {X}{U}{B} — Instant
> Draw X cards, then you get half X rad counters, rounded up.

**P103c** — for `discard` the engine would bring:
**Iron-Shield Elf** {1}{B} — Creature — Elf Warrior 3/1
> Discard a card: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it. If its toughness is 0 or less, it still dies.)

**P103d** — for `discard` the engine would bring:
**Obsessive Stitcher** {1}{U}{B} — Creature — Human Wizard 0/3
> {T}: Draw a card, then discard a card.
> {2}{U}{B}, {T}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield.

**P103e** — for `empty-hand` the engine would bring:
**Tragic Fall** {1}{B} — Instant
> Target creature gets -3/-3 until end of turn.
> Hellbent — That creature gets -13/-13 until end of turn instead if you have no cards in hand.

**P103f** — for `empty-hand` the engine would bring:
**Bandit's Talent** {1}{B} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> When this Class enters, each opponent discards two cards unless they discard a nonland card.
> {B}: Level 2
> At the beginning of each opponent's upkeep, if that player has one or fewer cards in hand, they lose 2 life.
> {3}{B}: Level 3
> At the beginning of your draw step, draw an additional card for each opponent who has one or fewer cards in hand.

---

### C104
**Mintstrosity** {1}{B} — Creature — Horror 3/1
> When this creature dies, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

The engine says it looks for: `sac-outlet`

**P104a** — for `sac-outlet` the engine would bring:
**Sadistic Hypnotist** {3}{B}{B} — Creature — Human Minion 2/2
> Sacrifice a creature: Target player discards two cards. Activate only as a sorcery.

**P104b** — for `sac-outlet` the engine would bring:
**Transmogrant Altar** {3} — Artifact
> {B}, {T}, Sacrifice a creature: Add {C}{C}{C}.
> {2}, {T}, Sacrifice a creature: Create a 3/3 colorless Zombie artifact creature token. Activate only as a sorcery.

---

### C105
**Sidisi, Regent of the Mire** {1}{B} — Legendary Creature — Zombie Snake Warlock 1/3
> {T}, Sacrifice a creature you control with mana value X other than Sidisi: Return target creature card with mana value X plus 1 from your graveyard to the battlefield. Activate only as a sorcery.

The engine says it looks for: `graveyard`, `death-trigger`, `tokens`, `mill`, `discard`, `sacrifice-fodder`, `death-payoff`

**P105a** — for `tokens` the engine would bring:
**Elenda, the Dusk Rose** {2}{W}{B} — Legendary Creature — Vampire Knight 1/1
> Lifelink
> Whenever another creature dies, put a +1/+1 counter on Elenda.
> When Elenda dies, create X 1/1 white Vampire creature tokens with lifelink, where X is Elenda's power.

**P105b** — for `tokens` the engine would bring:
**Sorin the Mirthless** {2}{B}{B} — Legendary Planeswalker — Sorin
> +1: Look at the top card of your library. You may reveal that card and put it into your hand. If you do, you lose life equal to its mana value.
> −2: Create a 2/3 black Vampire creature token with flying and lifelink.
> −7: Sorin deals 13 damage to any target. You gain 13 life.

**P105c** — for `discard` the engine would bring:
**Baron Strucker, HYDRA Overlord** {2}{B} — Legendary Creature — Human Villain 2/2
> Villain spells you cast cost {1} less to cast.
> Whenever another Villain you control enters, you may have it connive. Do this only once each turn. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P105d** — for `discard` the engine would bring:
**Arm-Mounted Anchor** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has menace.
> Whenever equipped creature deals combat damage to a player, draw two cards. Then discard two cards unless you discard a Pirate card.
> Equip {2}. This ability costs {2} less to activate if you have one or fewer cards in hand.

**P105e** — for `graveyard` the engine would bring:
**Roxxon Brutes** {4}{B} — Creature — Human Berserker Villain 4/4
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever you draw your second card each turn, put a +1/+1 counter on target creature.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P105f** — for `graveyard` the engine would bring:
**Murmuring Volume** {3} — Artifact — Book
> {T}: Add one mana of any color.
> {2}, {T}, Discard a card: Draw a card.

---

### C106
**Party Dude** {G} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> When this Class enters, each player creates a Food token.
> {1}{G}: Level 2
> Whenever an artifact an opponent controls is put into a graveyard from the battlefield, draw a card.
> {4}{G}: Level 3
> Whenever one or more of your opponents are attacked, up to one target attacking creature gets +X/+X until end of turn, where X is the number of cards in your hand.

The engine says it looks for: `food`, `hand-size`

**P106a** — for `food` the engine would bring:
**Fae Offering** {2}{G} — Enchantment
> At the beginning of each end step, if you've cast both a creature spell and a noncreature spell this turn, create a Clue token, a Food token, and a Treasure token.

**P106b** — for `food` the engine would bring:
**Candy Trail** {1} — Artifact — Food Clue
> When this artifact enters, scry 2.
> {2}, {T}, Sacrifice this artifact: You gain 3 life and draw a card.

**P106c** — for `hand-size` the engine would bring:
**Prime Speaker Zegana** {2}{G}{G}{U}{U} — Legendary Creature — Merfolk Wizard 1/1
> Prime Speaker Zegana enters with X +1/+1 counters on it, where X is the greatest power among other creatures you control.
> When Prime Speaker Zegana enters, draw cards equal to its power.

**P106d** — for `hand-size` the engine would bring:
**Sandstone Oracle** {7} — Artifact Creature — Sphinx 4/4
> Flying
> When this creature enters, choose an opponent. If that player has more cards in hand than you, draw cards equal to the difference.

---

### C107
**Nick Fury, Agent of S.H.I.E.L.D.** {W} — Legendary Creature — Human Spy Hero 2/1
> Power-up — {W}{U}{B}{R}{G}: Put two +1/+1 counters on Nick Fury, then look at the top seven cards of your library. You may put a Hero, Equipment, or Vehicle card from among them onto the battlefield. If it's a double-faced card, you may transform it. Put the rest on the bottom of your library in a random order. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

The engine says it looks for: `equipment`, `vehicles`, `five-color`

**P107a** — for `five-color` the engine would bring:
**Solar Transformer** {2} — Artifact
> This artifact enters tapped.
> When this artifact enters, you get {E}{E}{E} (three energy counters).
> {T}: Add {C}.
> {T}, Pay {E}: Add one mana of any color.

**P107b** — for `five-color` the engine would bring:
**Prophetic Prism** {2} — Artifact
> When this artifact enters, draw a card.
> {1}, {T}: Add one mana of any color.

**P107c** — for `equipment` the engine would bring:
**Brass Knuckles** {4} — Artifact — Equipment
> When you cast this spell, copy it. (The copy becomes a token.)
> Equipped creature has double strike as long as two or more Equipment are attached to it.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P107d** — for `equipment` the engine would bring:
**Haunted Cloak** {3} — Artifact — Equipment
> Equipped creature has vigilance, trample, and haste.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P107e** — for `vehicles` the engine would bring:
**Dune Drifter** {X}{W}{B} — Artifact — Vehicle 3/3
> When this Vehicle enters, return target artifact or creature card with mana value X or less from your graveyard to the battlefield.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P107f** — for `vehicles` the engine would bring:
**Dependable Quinjet** {3} — Artifact — Vehicle 3/3
> Flying
> {T}: Add one mana of any color.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C108
**Kozilek, Compleated** {8}{C/P}{C/P} — Legendary Creature — Phyrexian Eldrazi 12/12
> ({C/P} can be paid with either {C} or 2 life.)
> When you cast this spell, each opponent gets two poison counters, then each opponent with more than two cards in hand discards cards equal to the difference.
> Annihinfect (Whenever this creature attacks, defending player sacrifices a permanent for each poison counter they have.)

The engine says it looks for: `poison`, `colorless-mana`, `cheat-into-play`

**P108a** — for `poison` the engine would bring:
**Grafted Exoskeleton** {4} — Artifact — Equipment
> Equipped creature gets +2/+2 and has infect. (It deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Whenever this Equipment becomes unattached from a permanent, sacrifice that permanent.
> Equip {2}

**P108b** — for `poison` the engine would bring:
**Plague Stinger** {1}{B} — Creature — Phyrexian Insect Horror 1/1
> Flying
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P108c** — for `cheat-into-play` the engine would bring:
**Smuggler's Surprise** {G} — Instant
> Spree (Choose one or more additional costs.)
> + {2} — Mill four cards. You may put up to two creature and/or land cards from among the milled cards into your hand.
> + {4}{G} — You may put up to two creature cards from your hand onto the battlefield.
> + {1} — Creatures you control with power 4 or greater gain hexproof and indestructible until end of turn.

**P108d** — for `cheat-into-play` the engine would bring:
**Earth's Mightiest Heroes** {4}{G}{G} — Sorcery
> Teamwork 5 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 5 or more.)
> Reveal the top eight cards of your library. You may put a creature card from among them onto the battlefield. If this spell was cast using teamwork, put any number of creature cards from among them onto the battlefield instead. Put the rest into your graveyard.

**P108e** — for `colorless-mana` the engine would bring:
**Lavinia, Foil to Conspiracy** {1}{W/U}{W/U} — Legendary Creature — Human Detective 2/3
> Vigilance
> Whenever you cast your second spell each turn, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> {T}: Add {C}{C}. Activate only during an opponent's turn.

**P108f** — for `colorless-mana` the engine would bring:
**Eldrazi Skyspawner** {2}{U} — Creature — Eldrazi Drone 2/1
> Devoid (This card has no color.)
> Flying
> When this creature enters, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."

---

### C109
**Photon Blast Barrage** {X}{R}{R} — Sorcery
> When you cast this spell, copy it X times. You may choose new targets for the copies.
> Photon Blast Barrage deals 1 damage to target creature.

The engine says it looks for: `x-spells`

**P109a** — for `x-spells` the engine would bring:
**Fault Line** {X}{R}{R} — Instant
> Fault Line deals X damage to each creature without flying and each player.

**P109b** — for `x-spells` the engine would bring:
**Blaze** {X}{R} — Sorcery
> Blaze deals X damage to any target.

---

### C110
**Plague Myr** {2} — Artifact Creature — Phyrexian Myr 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> {T}: Add {C}.

The engine says it looks for: `poison`, `buff`, `proliferate`, `evasion-granting`

**P110a** — for `buff` the engine would bring:
**Thinking Cap** {1} — Artifact — Equipment
> Equipped creature gets +1/+2.
> Equip Detective {1}
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P110b** — for `buff` the engine would bring:
**Shredder's Armor** {1}{B} — Artifact — Equipment
> Equipped creature gets +2/+1.
> When this Equipment enters, attach it to target creature you control.
> Equip—Sacrifice another nonland permanent. Activate only once each turn.

**P110c** — for `proliferate` the engine would bring:
**Experimental Augury** {1}{U} — Instant
> Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P110d** — for `proliferate` the engine would bring:
**Recon Craft Theta** {4} — Artifact — Vehicle 4/4
> Flying
> When this Vehicle enters, create a 0/0 blue Alien creature token. Put a +1/+1 counter on it.
> Whenever this Vehicle attacks, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Crew 2

**P110e** — for `poison` the engine would bring:
**Flesh-Eater Imp** {3}{B} — Creature — Phyrexian Imp 2/2
> Flying
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Sacrifice a creature: This creature gets +1/+1 until end of turn.

**P110f** — for `poison` the engine would bring:
**Pestilent Syphoner** {1}{B} — Creature — Phyrexian Insect 1/1
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)

---

### C111
**Tragic Slip** {B} — Instant
> Target creature gets -1/-1 until end of turn.
> Morbid — That creature gets -13/-13 until end of turn instead if a creature died this turn.

The engine says it looks for: `sac-outlet`, `kill`

**P111a** — for `kill` the engine would bring:
**Shady Informant** {3}{B}{R} — Creature — Ogre Rogue 4/2
> When this creature dies, it deals 2 damage to any target.
> Disguise {2}{B/R}{B/R} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

**P111b** — for `kill` the engine would bring:
**Throwing Knife** {2} — Artifact — Equipment
> Equipped creature gets +2/+0.
> Whenever equipped creature attacks, you may sacrifice this Equipment. If you do, this Equipment deals 2 damage to any target.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P111c** — for `sac-outlet` the engine would bring:
**Xavier Sal, Infested Captain** {B}{G}{U} — Legendary Creature — Human Fungus Pirate 3/3
> {T}, Remove a counter from another permanent you control: Populate. Activate only as a sorcery. (Create a token that's a copy of a creature token you control.)
> {T}, Sacrifice another creature: Proliferate. Activate only as a sorcery. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P111d** — for `sac-outlet` the engine would bring:
**Swarm Culler** {3}{B} — Creature — Insect Warrior 2/4
> Flying
> Whenever this creature becomes tapped, you may sacrifice another creature or artifact. If you do, draw a card.

---

### C112
**Silumgar, the Drifting Death** {4}{U}{B} — Legendary Creature — Dragon 3/7
> Flying, hexproof
> Whenever a Dragon you control attacks, creatures defending player controls get -1/-1 until end of turn.

The engine says it looks for: `tribe-dragon`, `auras`

**P112a** — for `auras` the engine would bring:
**Ordeal of Erebos** {1}{B} — Enchantment — Aura
> Enchant creature
> Whenever enchanted creature attacks, put a +1/+1 counter on it. Then if it has three or more +1/+1 counters on it, sacrifice this Aura.
> When you sacrifice this Aura, target player discards two cards.

**P112b** — for `auras` the engine would bring:
**Spiteful Returned** {1}{B} — Enchantment Creature — Zombie 1/1
> Bestow {3}{B} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
> Whenever this creature or enchanted creature attacks, defending player loses 2 life.
> Enchanted creature gets +1/+1.

**P112c** — for `tribe-dragon` the engine would bring:
**Scion of Draco** {12} — Artifact Creature — Dragon 4/4
> Domain — This spell costs {2} less to cast for each basic land type among lands you control.
> Flying
> Each creature you control has vigilance if it's white, hexproof if it's blue, lifelink if it's black, first strike if it's red, and trample if it's green.

**P112d** — for `tribe-dragon` the engine would bring:
**Chitinous Graspling** {3}{G/U} — Creature — Shapeshifter 3/4
> Changeling (This card is every creature type.)
> Reach

---

### C113
**Nefarious Imp** {2}{B} — Creature — Imp 2/1
> Flying
> Whenever one or more permanents you control leave the battlefield, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

The engine says it looks for: `food`

**P113a** — for `food` the engine would bring:
**Savvy Hunter** {1}{B}{G} — Creature — Human Warrior 3/3
> Whenever this creature attacks or blocks, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Sacrifice two Foods: Draw a card.

**P113b** — for `food` the engine would bring:
**The Underworld Cookbook** {1} — Artifact — Book
> {T}, Discard a card: Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {4}, {T}, Sacrifice this artifact: Return target creature card from your graveyard to your hand.

---

### C114
**Oath of Ajani** {G}{W} — Legendary Enchantment
> When Oath of Ajani enters, put a +1/+1 counter on each creature you control.
> Planeswalker spells you cast cost {1} less to cast.

The engine says it looks for: `planeswalkers`

**P114a** — for `planeswalkers` the engine would bring:
**Kaya, Ghost Assassin** {2}{W}{B} — Legendary Planeswalker — Kaya
> 0: Exile Kaya or up to one target creature. Return that card to the battlefield under its owner's control at the beginning of your next upkeep. You lose 2 life.
> −1: Each opponent loses 2 life and you gain 2 life.
> −2: Each opponent discards a card and you draw a card.

**P114b** — for `planeswalkers` the engine would bring:
**Samut, Tyrant Smasher** {2}{R/G}{R/G} — Legendary Planeswalker — Samut
> Creatures you control have haste.
> −1: Target creature gets +2/+1 and gains haste until end of turn. Scry 1.

---

### C115
**Freestrider Commando** {2}{G} — Creature — Centaur Mercenary 3/3
> This creature enters with two +1/+1 counters on it if it wasn't cast or no mana was spent to cast it.
> Plot {3}{G} (You may pay {3}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `plot`

**P115a** — for `plot` the engine would bring:
**Make Your Own Luck** {3}{G}{U} — Sorcery
> Look at the top three cards of your library. You may exile a nonland card from among them. If you do, it becomes plotted. Put the rest into your hand. (You may cast it as a sorcery on a later turn without paying its mana cost.)

**P115b** — for `plot` the engine would bring:
**Spinewoods Paladin** {4}{G} — Creature — Human Knight 5/4
> Trample
> When this creature enters, you gain 3 life.
> Plot {3}{G} (You may pay {3}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

---

### C116
**Bringer of the White Dawn** {7}{W}{W} — Creature — Bringer 5/5
> You may pay {W}{U}{B}{R}{G} rather than pay this spell's mana cost.
> Trample
> At the beginning of your upkeep, you may return target artifact card from your graveyard to the battlefield.

The engine says it looks for: `artifacts`, `five-color`

**P116a** — for `five-color` the engine would bring:
**Stonework Packbeast** {2} — Artifact Creature — Beast 2/1
> Stonework Packbeast is also a Cleric, Rogue, Warrior, and Wizard.
> {2}: Add one mana of any color.

**P116b** — for `five-color` the engine would bring:
**Phial of Galadriel** {3} — Legendary Artifact
> If you would draw a card while you have no cards in hand, draw two cards instead.
> If you would gain life while you have 5 or less life, you gain twice that much life instead.
> {T}: Add one mana of any color.

**P116c** — for `artifacts` the engine would bring:
**Graven Abomination** {3} — Artifact Creature — Horror 3/1
> Whenever this creature attacks, exile target card from defending player's graveyard.

**P116d** — for `artifacts` the engine would bring:
**Jhoira's Familiar** {4} — Artifact Creature — Bird 2/2
> Flying
> Historic spells you cast cost {1} less to cast. (Artifacts, legendaries, and Sagas are historic.)

---

### C117
**Edgar's Awakening** {3}{B}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield.
> When you discard this card, you may pay {B}. When you do, return target creature card from your graveyard to your hand.

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:creature+mv>=5`

**P117a** — for `graveyard` the engine would bring:
**Boulderborn Dragon** {5} — Artifact Creature — Dragon 3/3
> Flying, vigilance
> Whenever this creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P117b** — for `graveyard` the engine would bring:
**Smuggler's Copter** {2} — Artifact — Vehicle 3/3
> Flying
> Whenever this Vehicle attacks or blocks, you may draw a card. If you do, discard a card.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P117c** — for `mill` the engine would bring:
**Lluwen, Imperfect Naturalist** {B/G}{B/G} — Legendary Creature — Elf Druid 1/3
> When Lluwen enters, mill four cards, then you may put a creature or land card from among the milled cards on top of your library.
> {2}{B/G}{B/G}{B/G}, {T}, Discard a land card: Create a 1/1 black and green Worm creature token for each land card in your graveyard.

**P117d** — for `mill` the engine would bring:
**Flitting Guerrilla** {2}{B} — Creature — Faerie Rogue 2/2
> Flying
> When this creature dies, each player mills two cards. Then you may exile this card. When you do, put target creature or battle card from your graveyard on top of your library. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

**P117e** — for `discard` the engine would bring:
**Mask of Memory** {2} — Artifact — Equipment
> Whenever equipped creature deals combat damage to a player, you may draw two cards. If you do, discard a card.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P117f** — for `discard` the engine would bring:
**Psychatog** {1}{U}{B} — Creature — Atog 1/2
> Discard a card: This creature gets +1/+1 until end of turn.
> Exile two cards from your graveyard: This creature gets +1/+1 until end of turn.

---

### C118
**Bribe Taker** {5}{G} — Creature — Rhino Warrior 6/6
> Trample
> When this creature enters, for each kind of counter on permanents you control, you may put your choice of a +1/+1 counter or a counter of that kind on this creature.

The engine says it looks for: `counters`

**P118a** — for `counters` the engine would bring:
**Stony Strength** {G} — Instant
> Put a +1/+1 counter on target creature you control. Untap that creature.

**P118b** — for `counters` the engine would bring:
**Map the Wastes** {2}{G} — Sorcery
> Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. Bolster 1. (Choose a creature with the least toughness among creatures you control and put a +1/+1 counter on it.)

---

### C119
**Warden of the Eye** {2}{U}{R}{W} — Creature — Djinn Wizard 3/3
> When this creature enters, return target noncreature, nonland card from your graveyard to your hand.

The engine says it looks for: `noncreature`, `mill`, `discard`, `fixing`

**P119a** — for `noncreature` the engine would bring:
**Fell the Mighty** {4}{W} — Sorcery
> Destroy all creatures with power greater than target creature's power.

**P119b** — for `noncreature` the engine would bring:
**Pursue the Past** {R}{W} — Sorcery
> You gain 2 life. You may discard a card. If you do, draw two cards.
> Flashback {2}{R}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P119c** — for `mill` the engine would bring:
**Drownyard Amalgam** {4}{U} — Creature — Zombie Horror 3/6
> When this creature enters, target player mills three cards. (They put the top three cards of their library into their graveyard.)
> {2}{U}: This creature can't be blocked this turn.

**P119d** — for `mill` the engine would bring:
**Fleeting Memories** {2}{U} — Enchantment
> When this enchantment enters, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a Clue, target player mills three cards.

**P119e** — for `discard` the engine would bring:
**Ormos, Archive Keeper** {4}{U}{U} — Legendary Creature — Sphinx 5/5
> Flying
> If you would draw a card while your library has no cards in it, instead put five +1/+1 counters on Ormos.
> {1}{U}{U}, Discard three cards with different names: Draw five cards.

**P119f** — for `discard` the engine would bring:
**Study Break** {1}{W} — Instant
> Tap up to two target creatures.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

---

### C120
**Flesh Carver** {2}{B} — Creature — Human Wizard 2/2
> Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
> {1}{B}, Sacrifice another creature: Put two +1/+1 counters on this creature.
> When this creature dies, create an X/X black Horror creature token, where X is this creature's power.

The engine says it looks for: `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`

**P120a** — for `tokens` the engine would bring:
**Inquisitive Puppet** {1} — Artifact Creature — Construct 0/2
> When this creature enters, scry 1.
> Exile this creature: Create a 1/1 white Human creature token.

**P120b** — for `tokens` the engine would bring:
**Thalisse, Reverent Medium** {3}{W}{B} — Legendary Creature — Human Cleric 3/4
> At the beginning of each end step, create X 1/1 white Spirit creature tokens with flying, where X is the number of tokens you created this turn.

**P120c** — for `death-trigger` the engine would bring:
**Arcbound Stinger** {2} — Artifact Creature — Insect 0/0
> Flying
> Modular 1 (This creature enters with a +1/+1 counter on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

**P120d** — for `death-trigger` the engine would bring:
**Lawless Broker** {2}{B} — Creature — Aetherborn Rogue 3/2
> When this creature dies, put a +1/+1 counter on target creature you control.

**P120e** — for `death-payoff` the engine would bring:
**Gixian Infiltrator** {1}{B} — Creature — Phyrexian Human 2/1
> Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.

**P120f** — for `death-payoff` the engine would bring:
**Garna, Bloodfist of Keld** {1}{B}{R}{R} — Legendary Creature — Human Berserker 4/3
> Whenever another creature you control dies, draw a card if it was attacking. Otherwise, Garna deals 1 damage to each opponent.
