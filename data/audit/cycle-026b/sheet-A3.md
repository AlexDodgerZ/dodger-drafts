# Pairing audit cycle-026b, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-026b/A3.txt.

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

The engine says it looks for: `blood`, `saboteur`, `attackers`

**P004a** — for `blood` the engine would bring:
**Voldaren Epicure** {R} — Creature — Vampire 1/1
> When this creature enters, it deals 1 damage to each opponent. Create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P004b** — for `blood` the engine would bring:
**Blood Servitor** {3} — Artifact Creature — Construct 2/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P004c** — for `attackers` the engine would bring:
**Geier Reach Bandit // Vildin-Pack Alpha** {2}{R} — Creature — Human Rogue Werewolf // Creature — Werewolf 3/2
> Haste
> At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Whenever a Werewolf you control enters, you may transform it.
> At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

**P004d** — for `attackers` the engine would bring:
**Jeong Jeong, the Deserter** {2}{R} — Legendary Creature — Human Rebel Ally 2/3
> Firebending 1 (Whenever this creature attacks, add {R}. This mana lasts until end of combat.)
> Exhaust — {3}: Put a +1/+1 counter on Jeong Jeong. When you next cast a Lesson spell this turn, copy it and you may choose new targets for the copy. (Activate each exhaust ability only once.)

**P004e** — for `saboteur` the engine would bring:
**Rakdos the Defiler** {2}{B}{B}{R}{R} — Legendary Creature — Demon 7/6
> Flying, trample
> Whenever Rakdos attacks, sacrifice half the non-Demon permanents you control, rounded up.
> Whenever Rakdos deals combat damage to a player, that player sacrifices half the non-Demon permanents they control of their choice, rounded up.

**P004f** — for `saboteur` the engine would bring:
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

The engine says it looks for: `discard`, `mill`, `graveyard-ability`, `has:card+madness`

**P008a** — for `mill` the engine would bring:
**Skull Prophet** {B}{G} — Creature — Human Druid 3/1
> {T}: Add {B} or {G}.
> {T}: Mill two cards. (Put the top two cards of your library into your graveyard.)

**P008b** — for `mill` the engine would bring:
**Whisper Agent** {1}{U/B}{U/B} — Creature — Human Rogue 3/2
> Flash
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P008c** — for `has:card+madness` the engine would bring:
**Archfiend of Spite** {5}{B}{B} — Creature — Demon 6/6
> Flying
> Whenever a source an opponent controls deals damage to this creature, that source's controller loses that much life unless they sacrifice that many permanents of their choice.
> Madness {3}{B}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P008d** — for `has:card+madness` the engine would bring:
**Dark Withering** {4}{B}{B} — Instant
> Destroy target nonblack creature.
> Madness {B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P008e** — for `discard` the engine would bring:
**Anje, Maid of Dishonor** {2}{B}{R} — Legendary Creature — Vampire 4/5
> Whenever Anje and/or one or more other Vampires you control enter, create a Blood token. This ability triggers only once each turn. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {2}, Sacrifice another creature or a Blood token: Each opponent loses 2 life and you gain 2 life.

**P008f** — for `discard` the engine would bring:
**Soratami Cloudskater** {1}{U} — Creature — Moonfolk Rogue 1/1
> Flying
> {2}, Return a land you control to its owner's hand: Draw a card, then discard a card.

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

### C121
**Malcator, Purity Overseer** {1}{W}{U} — Legendary Creature — Phyrexian Elephant Wizard 1/1
> When Malcator enters, create a 3/3 colorless Phyrexian Golem artifact creature token.
> At the beginning of your end step, if three or more artifacts entered the battlefield under your control this turn, create a 3/3 colorless Phyrexian Golem artifact creature token.

The engine says it looks for: `artifact-tokens`, `artifacts`, `tokens`

**P121a** — for `artifact-tokens` the engine would bring:
**Masterful Replication** {5}{U} — Instant
> Choose one —
> • Create two 3/3 colorless Golem artifact creature tokens.
> • Choose target artifact you control. Each other artifact you control becomes a copy of that artifact until end of turn.

**P121b** — for `artifact-tokens` the engine would bring:
**Prized Statue** {2} — Artifact
> When this artifact enters or is put into a graveyard from the battlefield, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P121c** — for `artifacts` the engine would bring:
**Tezzeret, Betrayer of Flesh** {2}{U}{U} — Legendary Planeswalker — Tezzeret
> The first activated ability of an artifact you activate each turn costs {2} less to activate.
> +1: Draw two cards. Then discard two cards unless you discard an artifact card.
> −2: Target artifact becomes an artifact creature. If it isn't a Vehicle, it has base power and toughness 4/4.
> −6: You get an emblem with "Whenever an artifact you control becomes tapped, draw a card."

**P121d** — for `artifacts` the engine would bring:
**Foundry Assembler** {5} — Artifact Creature — Assembly-Worker 3/3
> Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)

**P121e** — for `tokens` the engine would bring:
**Friendly Neighborhood** {3}{W} — Enchantment — Aura
> Enchant land
> When this Aura enters, create three 1/1 green and white Human Citizen creature tokens.
> Enchanted land has "{1}, {T}: Target creature gets +1/+1 until end of turn for each creature you control. Activate only as a sorcery."

**P121f** — for `tokens` the engine would bring:
**Teysa, Orzhov Scion** {1}{W}{B} — Legendary Creature — Human Advisor 2/3
> Sacrifice three white creatures: Exile target creature.
> Whenever another black creature you control dies, create a 1/1 white Spirit creature token with flying.

---

### C122
**Experimental Augury** {1}{U} — Instant
> Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `has:card+counters|poison|oil|minus-counters|charge-counters|energy|planeswalker|saga`

**P122a** — for `has:card+counters|poison|oil|minus-counters|charge-counters|energy|planeswalker|saga` the engine would bring:
**Ulamog's Despoiler** {6} — Creature — Eldrazi Processor 5/5
> As this creature enters, you may put two cards your opponents own from exile into their owners' graveyards. If you do, this creature enters with four +1/+1 counters on it.

**P122b** — for `has:card+counters|poison|oil|minus-counters|charge-counters|energy|planeswalker|saga` the engine would bring:
**Deadlock Trap** {3} — Artifact
> This artifact enters tapped.
> When this artifact enters, you get {E}{E} (two energy counters).
> {T}, Pay {E}: Tap target creature or planeswalker. Its activated abilities can't be activated this turn.

---

### C123
**Arrogant Outlaw** {2}{B} — Creature — Vampire Noble 3/2
> When this creature enters, if an opponent lost life this turn, each opponent loses 2 life and you gain 2 life.

The engine says it looks for: `drain`

**P123a** — for `drain` the engine would bring:
**Tithe Drinker** {W}{B} — Creature — Vampire 2/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)

**P123b** — for `drain` the engine would bring:
**Desiccated Naga** {2}{B} — Creature — Zombie Snake 3/2
> {3}{B}: Target opponent loses 2 life and you gain 2 life. Activate only if you control a Liliana planeswalker.

---

### C124
**Curious Forager** {2}{G} — Creature — Squirrel Druid 3/2
> When this creature enters, you may forage. When you do, return target permanent card from your graveyard to your hand. (To forage, exile three cards from your graveyard or sacrifice a Food.)

The engine says it looks for: `graveyard`, `mill`, `food`

**P124a** — for `food` the engine would bring:
**Pippin, Warden of Isengard** {B}{G} — Legendary Creature — Halfling Advisor 2/2
> Partner with Merry, Warden of Isengard (When this creature enters, target player may put Merry into their hand from their library, then shuffle.)
> {1}, {T}: Create a Food token.
> {T}, Sacrifice four Foods: Other creatures you control get +3/+3 and gain haste until end of turn. Activate only as a sorcery.

**P124b** — for `food` the engine would bring:
**Tough Cookie** {1}{G} — Artifact Creature — Food Golem 2/2
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}{G}: Until end of turn, target noncreature artifact you control becomes a 4/4 artifact creature.
> {2}, {T}, Sacrifice this creature: You gain 3 life.

**P124c** — for `mill` the engine would bring:
**Shigeki, Jukai Visionary** {1}{G} — Legendary Enchantment Creature — Snake Druid 1/3
> {1}{G}, {T}, Return Shigeki to its owner's hand: Reveal the top four cards of your library. You may put a land card from among them onto the battlefield tapped. Put the rest into your graveyard.
> Channel — {X}{X}{G}{G}, Discard this card: Return X target nonlegendary cards from your graveyard to your hand.

**P124d** — for `mill` the engine would bring:
**Rubblebelt Maverick** {G} — Creature — Human Detective 1/1
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> {G}, Exile this card from your graveyard: Put a +1/+1 counter on target creature. Activate only as a sorcery.

**P124e** — for `graveyard` the engine would bring:
**Zask, Skittering Swarmlord** {3}{G}{G} — Legendary Creature — Insect 5/5
> You may play lands and cast Insect spells from your graveyard.
> Whenever another Insect you control dies, put it on the bottom of its owner's library, then mill two cards. (Put the top two cards of your library into your graveyard.)
> {1}{B/G}: Target Insect gets +1/+0 and gains deathtouch until end of turn. ({B/G} can be paid with either {B} or {G}.)

**P124f** — for `graveyard` the engine would bring:
**Murmuring Volume** {3} — Artifact — Book
> {T}: Add one mana of any color.
> {2}, {T}, Discard a card: Draw a card.

---

### C125
**Courier Bat** {2}{B} — Creature — Bat 2/2
> Flying
> When this creature enters, if you gained life this turn, return up to one target creature card from your graveyard to your hand.

The engine says it looks for: `lifegain`, `discard`, `mill`

**P125a** — for `lifegain` the engine would bring:
**Denethor, Ruling Steward** {1}{W}{B} — Legendary Creature — Human Noble 2/4
> At the beginning of your end step, if a creature died under your control this turn, create a 1/1 white Human Soldier creature token.
> {2}, Sacrifice another creature: Each opponent loses 1 life and you gain 1 life.

**P125b** — for `lifegain` the engine would bring:
**Eternal Thirst** {1}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature has lifelink and "Whenever a creature an opponent controls dies, put a +1/+1 counter on this creature." (Damage dealt by a creature with lifelink also causes its controller to gain that much life.)

**P125c** — for `discard` the engine would bring:
**Iron-Shield Elf** {1}{B} — Creature — Elf Warrior 3/1
> Discard a card: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it. If its toughness is 0 or less, it still dies.)

**P125d** — for `discard` the engine would bring:
**Urza's Guilt** {2}{U}{B} — Sorcery
> Each player draws two cards, then discards three cards, then loses 4 life.

**P125e** — for `mill` the engine would bring:
**Ravenous Gigamole** {3}{B} — Creature — Mole Horror 2/3
> When this creature enters, mill three cards. You may put a creature card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

**P125f** — for `mill` the engine would bring:
**Sands of Delirium** {3} — Artifact
> {X}, {T}: Target player mills X cards.

---

### C126
**Dr. Eggman** {2}{U}{B}{R} — Legendary Creature — Human Scientist 3/6
> Flying
> At the beginning of your end step, draw a card. Then each opponent faces a villainous choice — That player discards a card, or you may put a Construct, Robot, or Vehicle card from your hand onto the battlefield.

The engine says it looks for: `vehicles`, `tribe-construct|robot`, `fixing`

**P126a** — for `fixing` the engine would bring:
**Redcap Thief** {2}{R} — Creature — Goblin Rogue 2/3
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P126b** — for `fixing` the engine would bring:
**Talisman of Conviction** {2} — Artifact
> {T}: Add {C}.
> {T}: Add {R} or {W}. This artifact deals 1 damage to you.

**P126c** — for `tribe-construct|robot` the engine would bring:
**Cathodion** {3} — Artifact Creature — Construct 3/3
> When this creature dies, add {C}{C}{C}.

**P126d** — for `tribe-construct|robot` the engine would bring:
**Survey Mechan** {4} — Artifact Creature — Robot 1/3
> Flying
> Hexproof (This creature can't be the target of spells or abilities your opponents control.)
> {10}, Sacrifice this creature: It deals 3 damage to any target. Target player draws three cards and gains 3 life. This ability costs {X} less to activate, where X is the number of differently named lands you control.

**P126e** — for `vehicles` the engine would bring:
**Sky Skiff** {2} — Artifact — Vehicle 2/3
> Flying
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P126f** — for `vehicles` the engine would bring:
**Thundersteel Colossus** {7} — Artifact — Vehicle 7/7
> Trample, haste
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C127
**Iroas, God of Victory** {2}{R}{W} — Legendary Enchantment Creature — God 7/4
> Indestructible
> As long as your devotion to red and white is less than seven, Iroas isn't a creature.
> Creatures you control have menace.
> Prevent all damage that would be dealt to attacking creatures you control.

The engine says it looks for: `saboteur`

**P127a** — for `saboteur` the engine would bring:
**Consul's Lieutenant** {W}{W} — Creature — Human Soldier 2/1
> First strike
> Renown 1 (When this creature deals combat damage to a player, if it isn't renowned, put a +1/+1 counter on it and it becomes renowned.)
> Whenever this creature attacks, if it's renowned, other attacking creatures you control get +1/+1 until end of turn.

**P127b** — for `saboteur` the engine would bring:
**Neheb, Dreadhorde Champion** {2}{R}{R} — Legendary Creature — Zombie Minotaur Warrior 5/4
> Trample
> Whenever Neheb deals combat damage to a player or planeswalker, you may discard any number of cards. If you do, draw that many cards and add that much {R}. Until end of turn, you don't lose this mana as steps and phases end.

---

### C128
**Jaws, Relentless Predator** {3}{R}{R} — Legendary Creature — Shark 5/5
> Trample, haste
> Whenever Jaws deals combat damage to a player, create that many Blood tokens. (They're artifacts with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever a noncreature artifact is sacrificed or destroyed, Jaws deals 1 damage to each opponent.

The engine says it looks for: `evasion-granting`, `food`, `artifact-tokens`

**P128a** — for `evasion-granting` the engine would bring:
**Frenzied Rage** {1}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+1 and has menace. (It can't be blocked except by two or more creatures.)

**P128b** — for `evasion-granting` the engine would bring:
**Hazardous Blast** {3}{R} — Sorcery
> Hazardous Blast deals 1 damage to each creature your opponents control. Creatures your opponents control can't block this turn.

**P128c** — for `artifact-tokens` the engine would bring:
**Marauding Dreadship** {2}{R} — Artifact — Vehicle 4/1
> Haste
> When this Vehicle enters, incubate 2. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P128d** — for `artifact-tokens` the engine would bring:
**Torch the Witness** {X}{R} — Sorcery
> Torch the Witness deals twice X damage to target creature. If excess damage was dealt to that creature this way, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P128e** — for `food` the engine would bring:
**Eriette's Tempting Apple** {4} — Legendary Artifact — Food
> When Eriette's Tempting Apple enters, gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn.
> {2}, {T}, Sacrifice Eriette's Tempting Apple: You gain 3 life.
> {2}, {T}, Sacrifice Eriette's Tempting Apple: Target opponent loses 3 life.

**P128f** — for `food` the engine would bring:
**Instant Ramen** {2} — Artifact — Food
> Flash
> When this artifact enters, draw a card.
> {2}, {T}, Sacrifice this artifact: You gain 3 life.

---

### C129
**Thanos, the Mad Titan** {R}{W}{B} — Legendary Creature — Eternal Villain 4/4
> Deathtouch, lifelink
> Power-up — {C}{W}{U}{B}{R}{G}: Put two +1/+1 counters on Thanos. Choose odd or even. Destroy each other creature with mana value of the chosen quality. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn. Zero is even.)

The engine says it looks for: `colorless-mana`, `five-color`, `fixing`

**P129a** — for `five-color` the engine would bring:
**Magic Pot** {3} — Artifact Creature — Goblin Construct 1/4
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> {2}, {T}: Exile target card from a graveyard.

**P129b** — for `five-color` the engine would bring:
**Foreboding Statue // Forsaken Thresher** {3} — Artifact Creature — Construct // Artifact Creature — Construct 1/2
> {T}: Add one mana of any color. Put an omen counter on this creature.
> At the beginning of your end step, if there are three or more omen counters on this creature, untap it, then transform it. // At the beginning of your first main phase, add one mana of any color.

**P129c** — for `fixing` the engine would bring:
**Dire Mimic** {2} — Artifact — Treasure
> Flash
> {T}, Sacrifice this artifact: Add one mana of any color.
> {3}: This artifact becomes a Shapeshifter artifact creature with base power and toughness 5/5 until end of turn.

**P129d** — for `fixing` the engine would bring:
**Giant's Boulder** {1} — Artifact
> When this artifact enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
> {1}, {T}: Add one mana of any color.
> {7}, {T}, Sacrifice this artifact: Destroy target permanent.

**P129e** — for `colorless-mana` the engine would bring:
**Grave Birthing** {2}{B} — Instant
> Devoid (This card has no color.)
> Target opponent exiles a card from their graveyard. You create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."
> Draw a card.

**P129f** — for `colorless-mana` the engine would bring:
**Dungeon Map** {3} — Artifact
> {T}: Add {C}.
> {3}, {T}: Venture into the dungeon. Activate only as a sorcery. (Enter the first room or advance to the next room.)

---

### C130
**Altar of the Goyf** {5} — Kindred Artifact — Lhurgoyf
> Whenever a creature you control attacks alone, it gets +X/+X until end of turn, where X is the number of card types among cards in all graveyards.
> Lhurgoyf creatures you control have trample.

The engine says it looks for: `graveyard`, `tribe-lhurgoyf`, `mill`, `attacks-alone`

**P130a** — for `tribe-lhurgoyf` the engine would bring:
**Venomous Changeling** {2}{B} — Creature — Shapeshifter 1/3
> Changeling (This card is every creature type.)
> Deathtouch

**P130b** — for `tribe-lhurgoyf` the engine would bring:
**Graveshifter** {3}{B} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> When this creature enters, you may return target creature card from your graveyard to your hand.

**P130c** — for `attacks-alone` the engine would bring:
**Peggy Carter, Secret Agent** {1}{W} — Legendary Creature — Human Spy Hero 2/1
> Whenever a creature you control attacks alone, it gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

**P130d** — for `attacks-alone` the engine would bring:
**Akki Ronin** {1}{R} — Creature — Goblin Samurai 1/3
> Whenever a Samurai or Warrior you control attacks alone, you may discard a card. If you do, draw a card.

**P130e** — for `graveyard` the engine would bring:
**Scarblade Scout** {1}{B} — Creature — Elf Scout 2/2
> Lifelink
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)

**P130f** — for `graveyard` the engine would bring:
**Vedalken Aethermage** {1}{U} — Creature — Vedalken Wizard 1/2
> Flash (You may cast this spell any time you could cast an instant.)
> When this creature enters, return target Sliver to its owner's hand.
> Wizardcycling {3} ({3}, Discard this card: Search your library for a Wizard card, reveal it, put it into your hand, then shuffle.)

---

### C131
**Pizza Face, Gastromancer** {3}{B}{G} — Legendary Artifact Creature — Food Mutant 2/4
> When Pizza Face enters, create a Food token.
> Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, put three +1/+1 counters on up to one other target artifact or creature. If it isn't a creature, it becomes a 0/0 Mutant creature in addition to its other types.
> {10}, {T}, Sacrifice Pizza Face: You gain 15 life.

The engine says it looks for: `sac-outlet`, `has:card+sac-outlet|blink|artifact-tokens`

**P131a** — for `has:card+sac-outlet|blink|artifact-tokens` the engine would bring:
**Marching Duodrone** {2} — Artifact Creature — Construct 2/2
> Whenever this creature attacks, each player creates a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P131b** — for `has:card+sac-outlet|blink|artifact-tokens` the engine would bring:
**Seedship Agrarian** {3}{G} — Creature — Insect Scientist 3/3
> Whenever this creature becomes tapped, create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")
> Landfall — Whenever a land you control enters, put a +1/+1 counter on this creature.

**P131c** — for `sac-outlet` the engine would bring:
**Defiant Salvager** {2}{B} — Creature — Aetherborn Artificer 2/2
> Sacrifice an artifact or creature: Put a +1/+1 counter on this creature. Activate only as a sorcery.

**P131d** — for `sac-outlet` the engine would bring:
**Reno and Rude** {1}{B} — Legendary Creature — Human Assassin 2/1
> Menace
> Whenever Reno and Rude deals combat damage to a player, exile the top card of that player's library. Then you may sacrifice another creature or artifact. If you do, you may play the exiled card this turn, and mana of any type can be spent to cast it.

---

### C132
**Hidden Horror** {1}{B}{B} — Creature — Horror 4/4
> When this creature enters, sacrifice it unless you discard a creature card.

The engine says it looks for: `reanimation`, `has:creature`, `graveyard-ability`

**P132a** — for `reanimation` the engine would bring:
**Cauldron of Essence** {1}{B}{G} — Artifact
> Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.
> {1}{B}{G}, {T}, Sacrifice a creature: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.

**P132b** — for `reanimation` the engine would bring:
**Diabolic Servitude** {3}{B} — Enchantment
> When this enchantment enters, return target creature card from your graveyard to the battlefield.
> When the creature put onto the battlefield with this enchantment dies, exile it and return this enchantment to its owner's hand.
> When this enchantment leaves the battlefield, exile the creature put onto the battlefield with this enchantment.

**P132c** — for `has:creature` the engine would bring:
**Cackling Imp** {2}{B}{B} — Creature — Imp 2/2
> Flying
> {T}: Target player loses 1 life.

**P132d** — for `has:creature` the engine would bring:
**Overflow Submatrix** {2}{B} — Artifact Creature — Borg 3/3
> Once during each of your turns, you may cast an artifact creature spell from your graveyard. If you cast a spell this way, that artifact creature enters with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)

**P132e** — for `graveyard-ability` the engine would bring:
**Uchbenbak, the Great Mistake** {3}{U}{B} — Legendary Creature — Skeleton Horror 6/4
> Vigilance, menace
> Descend 8 — {4}{U}{B}: Return this card from your graveyard to the battlefield with a finality counter on it. Activate only if there are eight or more permanent cards in your graveyard and only as a sorcery. (If a creature with a finality counter on it would die, exile it instead.)

**P132f** — for `graveyard-ability` the engine would bring:
**Jungle Creeper** {1}{B}{G} — Creature — Elemental 3/3
> {3}{B}{G}: Return this card from your graveyard to your hand.

---

### C133
**Private Eye** {1}{W}{U} — Creature — Homunculus Detective 3/3
> Other Detectives you control get +1/+1.
> Whenever you draw your second card each turn, target Detective can't be blocked this turn.

The engine says it looks for: `tribe-detective`, `extra-draw`

**P133a** — for `tribe-detective` the engine would bring:
**Mistway Spy** {U} — Creature — Merfolk Detective 1/1
> Flying
> Disguise {1}{U} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
> When this creature is turned face up, until end of turn, whenever a creature you control deals combat damage to a player, investigate.

**P133b** — for `tribe-detective` the engine would bring:
**Shapesharer** {1}{U} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> {2}{U}: Target Shapeshifter becomes a copy of target creature until your next turn.

**P133c** — for `extra-draw` the engine would bring:
**Finneas, Ace Archer** {G}{W} — Legendary Creature — Rabbit Archer 2/2
> Reach, vigilance
> Whenever Finneas attacks, put a +1/+1 counter on each other creature you control that's a token or a Rabbit. Then if creatures you control have total power 10 or greater, draw a card.

**P133d** — for `extra-draw` the engine would bring:
**Beck // Call** {G}{U} // {4}{W}{U} — Sorcery // Sorcery
> Whenever a creature enters this turn, you may draw a card.
> Fuse (You may cast one or both halves of this card from your hand.) // Create four 1/1 white Bird creature tokens with flying.
> Fuse (You may cast one or both halves of this card from your hand.)

---

### C134
**Wrathful Red Dragon** {3}{R}{R} — Creature — Dragon 5/5
> Flying
> Whenever a Dragon you control is dealt damage, it deals that much damage to any target that isn't a Dragon.

The engine says it looks for: `tribe-dragon`

**P134a** — for `tribe-dragon` the engine would bring:
**Dragonfly Swarm** {1}{U}{R} — Creature — Dragon Insect */3
> Flying, ward {1} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
> This creature's power is equal to the number of noncreature, nonland cards in your graveyard.
> When this creature dies, if there's a Lesson card in your graveyard, draw a card.

**P134b** — for `tribe-dragon` the engine would bring:
**Tatsumasa, the Dragon's Fang** {6} — Legendary Artifact — Equipment
> Equipped creature gets +5/+5.
> {6}, Exile Tatsumasa: Create a 5/5 blue Dragon Spirit creature token with flying. Return Tatsumasa to the battlefield under its owner's control when that token dies.
> Equip {3}

---

### C135
**Ulamog's Crusher** {8} — Creature — Eldrazi 8/8
> Annihilator 2 (Whenever this creature attacks, defending player sacrifices two permanents of their choice.)
> This creature attacks each combat if able.

The engine says it looks for: `cheat-into-play`

**P135a** — for `cheat-into-play` the engine would bring:
**Kona, Rescue Beastie** {3}{G} — Legendary Creature — Beast Survivor 4/3
> Survival — At the beginning of your second main phase, if Kona is tapped, you may put a permanent card from your hand onto the battlefield.

**P135b** — for `cheat-into-play` the engine would bring:
**Bag of Tricks** {1}{G} — Artifact
> {4}{G}, {T}: Roll a d8. Reveal cards from the top of your library until you reveal a creature card with mana value equal to the result. Put that card onto the battlefield and the rest on the bottom of your library in a random order.

---

### C136
**Skybind** {3}{W}{W} — Enchantment
> Constellation — Whenever this enchantment or another enchantment you control enters, exile target nonenchantment permanent. Return that card to the battlefield under its owner's control at the beginning of the next end step.

The engine says it looks for: `enchantments`, `etb`

**P136a** — for `enchantments` the engine would bring:
**Nyxborn Shieldmate** {W} — Enchantment Creature — Human Soldier 1/2
> Bestow {2}{W} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
> Enchanted creature gets +1/+2.

**P136b** — for `enchantments` the engine would bring:
**Intangible Virtue** {1}{W} — Enchantment
> Creature tokens you control get +1/+1 and have vigilance.

**P136c** — for `etb` the engine would bring:
**Ascendant Dustspeaker** {4}{W} — Creature — Orc Cleric 3/4
> Flying
> When this creature enters, put a +1/+1 counter on another target creature you control.
> At the beginning of combat on your turn, exile up to one target card from a graveyard.

**P136d** — for `etb` the engine would bring:
**Splitskin Doll** {1}{W} — Artifact Creature — Toy 2/1
> When this creature enters, draw a card. Then discard a card unless you control another creature with power 2 or less.

---

### C137
**Spiteful Visions** {2}{B/R}{B/R} — Enchantment
> At the beginning of each player's draw step, that player draws an additional card.
> Whenever a player draws a card, this enchantment deals 1 damage to that player.

The engine says it looks for: `attackers`, `opp-draw`

**P137a** — for `opp-draw` the engine would bring:
**Curse of Obsession** {4}{R} — Enchantment — Aura Curse
> Enchant player
> At the beginning of enchanted player's draw step, that player draws two additional cards.
> At the beginning of enchanted player's end step, that player discards their hand.

**P137b** — for `opp-draw` the engine would bring:
**Friendly Teddy** {2} — Artifact Creature — Bear Toy 2/2
> When this creature dies, each player draws a card.

**P137c** — for `attackers` the engine would bring:
**Flaring Cinder** {1}{U/R}{U/R} — Creature — Elemental Sorcerer 3/2
> When this creature enters and whenever you cast a spell with mana value 4 or greater, you may discard a card. If you do, draw a card.

**P137d** — for `attackers` the engine would bring:
**Reckless Brute** {2}{R} — Creature — Ogre Warrior 3/1
> Haste (This creature can attack and {T} as soon as it comes under your control.)
> This creature attacks each combat if able.

---

### C138
**Clement, the Worrywort** {1}{G}{U} — Legendary Creature — Frog Druid 3/3
> Vigilance
> Whenever Clement or another creature you control enters, return up to one target creature you control with lesser mana value to its owner's hand.
> Frogs you control have "{T}: Add {G} or {U}. Spend this mana only to cast a creature spell."

The engine says it looks for: `etb`, `tribe-frog`, `has:creature+etb`

**P138a** — for `etb` the engine would bring:
**Little Bear** {2}{G} — Creature — Bear 3/2
> Flash
> When this creature enters, untap another target creature you control. If that creature is a Bear, put a +1/+1 counter on it.

**P138b** — for `etb` the engine would bring:
**Migrating Ketradon** {4}{G}{G} — Creature — Dinosaur 6/6
> Reach
> When this creature enters, you gain 4 life.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P138c** — for `tribe-frog` the engine would bring:
**Game-Trail Changeling** {3}{G}{G} — Creature — Shapeshifter 4/4
> Changeling (This card is every creature type.)
> Trample

**P138d** — for `tribe-frog` the engine would bring:
**Grolnok, the Omnivore** {2}{G}{U} — Legendary Creature — Frog 3/3
> Whenever a Frog you control attacks, mill three cards.
> Whenever a permanent card is put into your graveyard from your library, exile it with a croak counter on it.
> You may play lands and cast spells from among cards you own in exile with croak counters on them.

**P138e** — for `has:creature+etb` the engine would bring:
**Sygg, Wanderwine Wisdom // Sygg, Wanderbrine Shield** {1}{U} — Legendary Creature — Merfolk Wizard // Legendary Creature — Merfolk Rogue 2/2
> Sygg can't be blocked.
> Whenever this creature enters or transforms into Sygg, Wanderwine Wisdom, target creature gains "Whenever this creature deals combat damage to a player or planeswalker, draw a card" until end of turn.
> At the beginning of your first main phase, you may pay {W}. If you do, transform Sygg. // Sygg can't be blocked.
> Whenever this creature transforms into Sygg, Wanderbrine Shield, target creature you control gains protection from each color until your next turn.
> At the beginning of your first main phase, you may pay {U}. If you do, transform Sygg.

**P138f** — for `has:creature+etb` the engine would bring:
**Herbology Instructor // Malady Invoker** {1}{G} — Creature — Treefolk Druid // Creature — Phyrexian Treefolk 1/3
> When this creature enters, you gain 3 life.
> {6}{B/P}: Transform this creature. Activate only as a sorcery. ({B/P} can be paid with either {B} or 2 life.) // When this creature transforms into Malady Invoker, target creature an opponent controls gets -0/-X until end of turn, where X is this creature's power.

---

### C139
**Phyrexian Negator** {2}{B} — Creature — Phyrexian Horror 5/5
> Trample
> Whenever this creature is dealt damage, sacrifice that many permanents.

The engine says it looks for: `tokens`, `sacrifice-fodder`, `self-damage`

**P139a** — for `self-damage` the engine would bring:
**Blazing Hellhound** {2}{B}{R} — Creature — Elemental Dog 4/3
> {1}, Sacrifice another creature: This creature deals 1 damage to any target.

**P139b** — for `self-damage` the engine would bring:
**Cuombajj Witches** {B}{B} — Creature — Human Wizard 1/3
> {T}: This creature deals 1 damage to any target and 1 damage to any target of an opponent's choice.

**P139c** — for `tokens` the engine would bring:
**Priest of the Blood Rite** {3}{B}{B} — Creature — Human Cleric 2/2
> When this creature enters, create a 5/5 black Demon creature token with flying.
> At the beginning of your upkeep, you lose 2 life.

**P139d** — for `tokens` the engine would bring:
**Nested Shambler** {B} — Creature — Zombie 1/1
> When this creature dies, create X tapped 1/1 green Squirrel creature tokens, where X is this creature's power.

**P139e** — for `sacrifice-fodder` the engine would bring:
**King of the Oathbreakers** {2}{W}{B} — Legendary Creature — Spirit Noble 3/3
> Flying
> Whenever King of the Oathbreakers or another Spirit you control becomes the target of a spell, it phases out. (Treat it and anything attached to it as though they don't exist until your next turn.)
> Whenever King of the Oathbreakers or another Spirit you control phases in, create a tapped 1/1 white Spirit creature token with flying.

**P139f** — for `sacrifice-fodder` the engine would bring:
**Bile-Vial Boggart** {B} — Creature — Goblin Assassin 1/1
> When this creature dies, put a -1/-1 counter on up to one target creature.

---

### C140
**Krenko, Tin Street Kingpin** {2}{R} — Legendary Creature — Goblin 1/2
> Whenever Krenko attacks, put a +1/+1 counter on it, then create a number of 1/1 red Goblin creature tokens equal to Krenko's power.

The engine says it looks for: `counter-giver`, `buff`

**P140a** — for `buff` the engine would bring:
**Make Your Mark** {R/W} — Instant
> Target creature gets +1/+0 until end of turn. When that creature dies this turn, create a 3/2 red and white Spirit creature token.

**P140b** — for `buff` the engine would bring:
**Nyxborn Rollicker** {R} — Enchantment Creature — Satyr 1/1
> Bestow {1}{R} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
> Enchanted creature gets +1/+1.

**P140c** — for `counter-giver` the engine would bring:
**Turtle Van** {3} — Artifact — Vehicle 4/4
> Whenever this Vehicle attacks, put a +1/+1 counter on target creature that crewed it this turn. Then if that creature is a Mutant, Ninja, or Turtle, double the number of +1/+1 counters on it.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P140d** — for `counter-giver` the engine would bring:
**Mm'menon, Uthros Exile** {1}{U}{R} — Legendary Creature — Jellyfish Advisor 1/3
> Flying
> Whenever an artifact you control enters, put a +1/+1 counter on target creature.

---

### C141
**Cayth, Famed Mechanist** {1}{U}{R}{W} — Legendary Creature — Dwarf Artificer 3/3
> Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)
> Other nontoken creatures you control have fabricate 1.
> {2}, {T}: Choose one —
> • Populate.
> • Proliferate.

The engine says it looks for: `has:card+counters|poison|oil|minus-counters|charge-counters|energy|planeswalker|saga`, `fixing`, `big-tokens`

**P141a** — for `big-tokens` the engine would bring:
**Campus Composer // Aqueous Aria** {3}{U} // {4}{U} — Creature — Merfolk Bard // Sorcery 3/4
> Ward {2}
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Create a 3/3 blue and red Elemental creature token with flying.

**P141b** — for `big-tokens` the engine would bring:
**Raptor Hatchling** {1}{R} — Creature — Dinosaur 1/1
> Enrage — Whenever this creature is dealt damage, create a 3/3 green Dinosaur creature token with trample.

**P141c** — for `has:card+counters|poison|oil|minus-counters|charge-counters|energy|planeswalker|saga` the engine would bring:
**Honor's Reward** {2}{W} — Instant
> You gain 4 life. Bolster 2. (Choose a creature with the least toughness among creatures you control and put two +1/+1 counters on it.)

**P141d** — for `has:card+counters|poison|oil|minus-counters|charge-counters|energy|planeswalker|saga` the engine would bring:
**Razzle-Dazzler** {1}{U} — Creature — Human Wizard 1/2
> Whenever you cast your second spell each turn, put a +1/+1 counter on this creature. It can't be blocked this turn.

**P141e** — for `fixing` the engine would bring:
**Springleaf Drum** {1} — Artifact
> {T}, Tap an untapped creature you control: Add one mana of any color.

**P141f** — for `fixing` the engine would bring:
**Prying Blade** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature deals combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C142
**Rage Thrower** {5}{R} — Creature — Human Shaman 4/2
> Whenever another creature dies, this creature deals 2 damage to target player or planeswalker.

The engine says it looks for: `tokens`, `kill`, `sac-outlet`

**P142a** — for `sac-outlet` the engine would bring:
**Kazuul's Fury // Kazuul's Cliffs** {2}{R} — Instant // Land
> As an additional cost to cast this spell, sacrifice a creature.
> Kazuul's Fury deals damage equal to the sacrificed creature's power to any target. // This land enters tapped.
> {T}: Add {R}.

**P142b** — for `sac-outlet` the engine would bring:
**Baron Vladimir Harkonnen** {3}{U}{B}{R} — Legendary Creature — Human Noble 3/5
> Whenever an opponent sacrifices a nontoken creature, you draw a card.
> {T}, Sacrifice another legendary creature: Target opponent sacrifices a nontoken creature of their choice and loses 3 life.

**P142c** — for `tokens` the engine would bring:
**Saheeli, Sublime Artificer** {1}{U/R}{U/R} — Legendary Planeswalker — Saheeli
> Whenever you cast a noncreature spell, create a 1/1 colorless Servo artifact creature token.
> −2: Target artifact you control becomes a copy of another target artifact or creature you control until end of turn, except it's an artifact in addition to its other types.

**P142d** — for `tokens` the engine would bring:
**Rulik Mons, Warren Chief** {1}{R}{G}{G} — Legendary Creature — Goblin 3/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever Rulik Mons attacks, look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped. If you didn't put a card onto the battlefield this way, create a 1/1 red Goblin creature token.

**P142e** — for `kill` the engine would bring:
**Rough // Tumble** {1}{R} // {5}{R} — Sorcery // Sorcery
> Rough deals 2 damage to each creature without flying. // Tumble deals 6 damage to each creature with flying.

**P142f** — for `kill` the engine would bring:
**Flame Sweep** {2}{R} — Instant
> Flame Sweep deals 2 damage to each creature except for creatures you control with flying.

---

### C143
**Zektar Shrine Expedition** {1}{R} — Enchantment
> Landfall — Whenever a land you control enters, you may put a quest counter on this enchantment.
> Remove three quest counters from this enchantment and sacrifice it: Create a 7/1 red Elemental creature token with trample and haste. Exile it at the beginning of the next end step.

The engine says it looks for: `landfall`

**P143a** — for `landfall` the engine would bring:
**Escape to the Wilds** {3}{R}{G} — Sorcery
> Exile the top five cards of your library. You may play cards exiled this way until the end of your next turn.
> You may play an additional land this turn.

**P143b** — for `landfall` the engine would bring:
**Firebrand Ranger** {1}{R} — Creature — Human Soldier Ranger 2/1
> {G}, {T}: You may put a basic land card from your hand onto the battlefield.

---

### C144
**Way of the Healer** {3}{W} — Legendary Enchantment
> When Way of the Healer enters, empower Jace 5. (Put five loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
> Planeswalkers you control have "[−2]: Create a 2/2 colorless Wizard Soldier creature token named Cadet. Surveil 1."

The engine says it looks for: `planeswalkers`

**P144a** — for `planeswalkers` the engine would bring:
**Sorin, Vengeful Bloodlord** {2}{W}{B} — Legendary Planeswalker — Sorin
> During your turn, creatures and planeswalkers you control have lifelink.
> +2: Sorin deals 1 damage to target player or planeswalker.
> −X: Return target creature card with mana value X from your graveyard to the battlefield. That creature is a Vampire in addition to its other types.

**P144b** — for `planeswalkers` the engine would bring:
**The Eternal Wanderer** {4}{W}{W} — Legendary Planeswalker
> No more than one creature can attack The Eternal Wanderer each combat.
> +1: Exile up to one target artifact or creature. Return that card to the battlefield under its owner's control at the beginning of that player's next end step.
> 0: Create a 2/2 white Samurai creature token with double strike.
> −4: For each player, choose a creature that player controls. Each player sacrifices all creatures they control not chosen this way.

---

### C145
**Elder Owyn Lyons** {2}{W}{U} — Legendary Creature — Human Knight 3/3
> Artifacts you control have ward {1}. (Whenever an artifact you control becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
> When Elder Owyn Lyons enters or dies, return target artifact card from your graveyard to your hand.

The engine says it looks for: `artifacts`, `graveyard`, `sac-outlet`

**P145a** — for `artifacts` the engine would bring:
**Darksteel Myr** {3} — Artifact Creature — Myr 0/1
> Indestructible (Damage and effects that say "destroy" don't destroy this creature. If its toughness is 0 or less, it still dies.)

**P145b** — for `artifacts` the engine would bring:
**Ninja's Kunai** {1} — Artifact — Equipment
> Equipped creature has "{1}, {T}, Sacrifice Ninja's Kunai: Ninja's Kunai deals 3 damage to any target."
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P145c** — for `graveyard` the engine would bring:
**Patrol Hound** {1}{W} — Creature — Dog 2/2
> Discard a card: This creature gains first strike until end of turn.

**P145d** — for `graveyard` the engine would bring:
**Seeker of Insight** {1}{U} — Creature — Human Wizard 1/3
> {T}: Draw a card, then discard a card. Activate only if you've cast a noncreature spell this turn.

**P145e** — for `sac-outlet` the engine would bring:
**Repository Skaab** {3}{U} — Creature — Zombie 3/3
> Exploit (When this creature enters, you may sacrifice a creature.)
> When this creature exploits a creature, return target instant or sorcery card from your graveyard to your hand.

**P145f** — for `sac-outlet` the engine would bring:
**Scarecrone** {3} — Artifact Creature — Scarecrow 1/2
> {1}, Sacrifice a Scarecrow: Draw a card.
> {4}, {T}: Return target artifact creature card from your graveyard to the battlefield.

---

### C146
**Displacer Kitten** {3}{U} — Creature — Cat Beast 2/2
> Avoidance — Whenever you cast a noncreature spell, exile up to one target nonland permanent you control, then return that card to the battlefield under its owner's control.

The engine says it looks for: `noncreature`, `has:permanent+etb`

**P146a** — for `noncreature` the engine would bring:
**Into the Roil** {1}{U} — Instant
> Kicker {1}{U} (You may pay an additional {1}{U} as you cast this spell.)
> Return target nonland permanent to its owner's hand. If this spell was kicked, draw a card.

**P146b** — for `noncreature` the engine would bring:
**Rona's Vortex** {U} — Instant
> Kicker {2}{B} (You may pay an additional {2}{B} as you cast this spell.)
> Return target creature or planeswalker you don't control to its owner's hand. If this spell was kicked, put that permanent on the bottom of its owner's library instead.

**P146c** — for `has:permanent+etb` the engine would bring:
**Supply Drop** {3} — Artifact
> Flash
> When this artifact enters, target creature you control gets +2/+2 until end of turn.
> {4}, {T}, Sacrifice this artifact: Draw a card.

**P146d** — for `has:permanent+etb` the engine would bring:
**Energy Refractor** {2} — Artifact
> When this artifact enters, draw a card.
> {2}: Add one mana of any color.

---

### C147
**Detective of the Month** {2}{U} — Creature — Human Detective 2/3
> Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
> As long as you have the city's blessing, Detectives you control can't be blocked.
> Whenever you draw your second card each turn, create a 2/2 white and blue Detective creature token.

The engine says it looks for: `extra-draw`, `tribe-detective`

**P147a** — for `tribe-detective` the engine would bring:
**Jaded Analyst** {1}{U} — Creature — Human Detective 3/2
> Defender
> Whenever you draw your second card each turn, this creature loses defender and gains vigilance until end of turn.

**P147b** — for `tribe-detective` the engine would bring:
**Mistwalker** {2}{U} — Creature — Shapeshifter 1/4
> Changeling (This card is every creature type.)
> Flying
> {1}{U}: This creature gets +1/-1 until end of turn.

**P147c** — for `extra-draw` the engine would bring:
**Trip Up** {3}{U} — Instant
> Target nonland permanent's owner puts it on their choice of the top or bottom of their library.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P147d** — for `extra-draw` the engine would bring:
**Pilfered Plans** {1}{U}{B} — Sorcery
> Target player mills two cards. Draw two cards.

---

### C148
**Narfi, Betrayer King** {3}{U}{B} — Legendary Snow Creature — Zombie Wizard 4/3
> Other snow and Zombie creatures you control get +1/+1.
> {S}{S}{S}: Return this card from your graveyard to the battlefield tapped. ({S} can be paid with one mana from a snow source.)

The engine says it looks for: `tribe-zombie`, `discard`, `mill`, `has:land+snow`

**P148a** — for `tribe-zombie` the engine would bring:
**Lotleth Giant** {6}{B} — Creature — Zombie Giant 6/5
> Undergrowth — When this creature enters, it deals 1 damage to target opponent for each creature card in your graveyard.

**P148b** — for `tribe-zombie` the engine would bring:
**Deathknell Berserker** {1}{B} — Creature — Elf Berserker 2/2
> When this creature dies, if its power was 3 or greater, create a 2/2 black Zombie Berserker creature token.

(no card in the pool supplies `has:land+snow`)

**P148e** — for `discard` the engine would bring:
**Maestros Initiate** {2}{B} — Creature — Human Citizen 3/1
> {4}{U/R}, Exile this card from your graveyard: Draw two cards, then discard a card.

**P148f** — for `discard` the engine would bring:
**Aquamoeba** {1}{U} — Creature — Elemental Beast 1/3
> Discard a card: Switch this creature's power and toughness until end of turn.

---

### C149
**Agrus Kos, Eternal Soldier** {3}{W} — Legendary Creature — Spirit Soldier 3/4
> Vigilance
> Whenever Agrus Kos becomes the target of an ability that targets only it, you may pay {1}{R/W}. If you do, copy that ability for each other creature you control that ability could target. Each copy targets a different one of those creatures. ({R/W} can be paid with either {R} or {W}.)

The engine says it looks for: `equipment`, `targeted-ability`

**P149a** — for `equipment` the engine would bring:
**Arcanum Things** {1}{W} — Artifact — Equipment
> Equipped creature has flying.
> Equip {2}
> Equipment swap {2}{W} ({2}{W}: Exchange this Equipment with an Equipment card in your hand. If this Equipment was attached to a creature, attach the new Equipment to that creature.)

**P149b** — for `equipment` the engine would bring:
**Zephyr Boots** {1} — Artifact — Equipment
> Equipped creature has flying.
> Whenever equipped creature deals combat damage to a player, draw a card, then discard a card.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P149c** — for `targeted-ability` the engine would bring:
**Ninja's Kunai** {1} — Artifact — Equipment
> Equipped creature has "{1}, {T}, Sacrifice Ninja's Kunai: Ninja's Kunai deals 3 damage to any target."
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P149d** — for `targeted-ability` the engine would bring:
**Efreet Weaponmaster** {3}{U}{R}{W} — Creature — Efreet Monk 4/3
> First strike
> When this creature enters or is turned face up, another target creature you control gets +3/+0 until end of turn.
> Morph {2}{U}{R}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

---

### C150
**Spinner of Souls** {2}{G} — Creature — Spider Spirit 4/3
> Reach
> Whenever another nontoken creature you control dies, you may reveal cards from the top of your library until you reveal a creature card. Put that card into your hand and the rest on the bottom of your library in a random order.

The engine says it looks for: `death-trigger`, `sac-outlet`

**P150a** — for `death-trigger` the engine would bring:
**Harbinger of Spring** {4}{G} — Creature — Spirit 2/1
> Protection from non-Spirit creatures
> Soulshift 4 (When this creature dies, you may return target Spirit card with mana value 4 or less from your graveyard to your hand.)

**P150b** — for `death-trigger` the engine would bring:
**Morcant's Loyalist** {1}{B}{G} — Creature — Elf Warrior 3/2
> Other Elves you control get +1/+1.
> When this creature dies, return another target Elf card from your graveyard to your hand.

**P150c** — for `sac-outlet` the engine would bring:
**Feasting Hobbit** {1}{G} — Creature — Halfling Citizen 2/2
> Devour Food 3 (As this creature enters, you may sacrifice any number of Foods. It enters with three times that many +1/+1 counters on it.)
> Creatures with power less than this creature's power can't block it.

**P150d** — for `sac-outlet` the engine would bring:
**Tom, Bert, and William** {3}{B}{G} — Legendary Creature — Troll 5/5
> {1}, Sacrifice another creature: Draw cards equal to the sacrificed creature's power, then discard a card.
> When Tom, Bert, and William die, if they were a creature, return them to the battlefield. They're an artifact. (They're no longer a creature.)

---

### C151
**Shredder, Unrelenting** {4}{B} — Legendary Creature — Human Ninja 6/4
> Sneak {3}{B} (You may cast this spell for {3}{B} if you also return an unblocked attacker you control to hand during the declare blockers step. He enters tapped and attacking.)
> Deathtouch
> Whenever Shredder enters or attacks, another target creature you control gains deathtouch until end of turn.

The engine says it looks for: `evasion-granting`, `fliers`, `evasion`, `has:creature+etb`

**P151a** — for `evasion` the engine would bring:
**Moonstone, Harsh Mistress** {3}{B} — Legendary Creature — Human Doctor Villain 2/4
> Flying
> Whenever you discard a card, you may exile that card from your graveyard. If you do, until the end of your next turn, you may play that card.

**P151b** — for `evasion` the engine would bring:
**Gray Slaad // Entropic Decay** {2}{B} // {1}{B} — Creature — Frog Horror // Sorcery — Adventure 4/1
> As long as there are four or more creature cards in your graveyard, this creature has menace and deathtouch. // Mill four cards. (Then exile this card. You may cast the creature later from exile.)

**P151c** — for `fliers` the engine would bring:
**Abomination of Gudul** {3}{B}{G}{U} — Creature — Horror 3/4
> Flying
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Morph {2}{B}{G}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P151d** — for `fliers` the engine would bring:
**High Fae Negotiator** {3}{B}{B} — Creature — Faerie Warlock 3/5
> Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
> Flying
> When this creature enters, if it was bargained, each opponent loses 3 life and you gain 3 life.

**P151e** — for `has:creature+etb` the engine would bring:
**Ugin's Construct** {4} — Artifact Creature — Construct 4/5
> When this creature enters, sacrifice a permanent that's one or more colors.

**P151f** — for `has:creature+etb` the engine would bring:
**Garna, the Bloodflame** {3}{B}{R} — Legendary Creature — Human Warrior 3/3
> Flash
> When Garna enters, return to your hand all creature cards in your graveyard that were put there from anywhere this turn.
> Other creatures you control have haste.

---

### C152
**At Knifepoint** {1}{B}{R} — Enchantment
> During your turn, outlaws you control have first strike. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)
> Whenever you commit a crime, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery." This ability triggers only once each turn.

The engine says it looks for: `targets-opponent`, `tribe-assassin|mercenary|pirate|rogue|warlock`

**P152a** — for `tribe-assassin|mercenary|pirate|rogue|warlock` the engine would bring:
**Mausoleum Turnkey** {3}{B} — Creature — Ogre Rogue 3/2
> When this creature enters, return target creature card of an opponent's choice from your graveyard to your hand.

**P152b** — for `tribe-assassin|mercenary|pirate|rogue|warlock` the engine would bring:
**Fortune Thief** {4}{R} — Creature — Human Rogue 0/1
> Damage that would reduce your life total to less than 1 reduces it to 1 instead.
> Morph {R}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P152c** — for `targets-opponent` the engine would bring:
**Deadly Allure** {B} — Sorcery
> Target creature gains deathtouch until end of turn and must be blocked this turn if able.
> Flashback {G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P152d** — for `targets-opponent` the engine would bring:
**Taigam, Sidisi's Hand** {3}{U}{B} — Legendary Creature — Human Wizard 3/4
> Skip your draw step.
> At the beginning of your upkeep, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> {B}, {T}, Exile X cards from your graveyard: Target creature gets -X/-X until end of turn.

---

### C153
**Gabriel Lorca, Mirror Menace** {4}{B} — Legendary Creature — Human Rogue Officer 5/4
> Menace
> Whenever you face a dilemma, you may pay {B}. If you do, return this card from your graveyard to your hand. (You face a dilemma as you choose one or more modes for a spell or ability.)

The engine says it looks for: `modal`, `discard`, `mill`

**P153a** — for `modal` the engine would bring:
**Deadly Plot** {3}{B} — Instant
> Choose one —
> • Destroy target creature or planeswalker.
> • Return target Zombie creature card from your graveyard to the battlefield tapped.

**P153b** — for `modal` the engine would bring:
**Wail of War** {2}{B} — Instant
> Choose one —
> • Creatures target opponent controls get -1/-1 until end of turn.
> • Return up to two target creature cards from your graveyard to your hand.

**P153c** — for `discard` the engine would bring:
**Glass-Cast Heart** {2}{B} — Artifact
> Whenever one or more Vampires you control attack, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {B}, {T}, Pay 1 life: Create a 1/1 white and black Vampire creature token with lifelink.
> {B}{B}, {T}, Sacrifice this artifact and thirteen Blood tokens: Each opponent loses 13 life and you gain 13 life.

**P153d** — for `discard` the engine would bring:
**Adventurer's Airship** {3} — Artifact — Vehicle 3/2
> Flying
> Whenever this Vehicle attacks, draw a card, then discard a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P153e** — for `mill` the engine would bring:
**Visage of Dread // Dread Osseosaur** {1}{B} — Artifact // Creature — Dinosaur Skeleton Horror
> When this artifact enters, target opponent reveals their hand. You choose an artifact or creature card from it. That player discards that card.
> Craft with two creatures {5}{B} ({5}{B}, Exile this artifact, Exile the two from among creatures you control and/or creature cards in your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Menace
> Whenever this creature enters or attacks, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

**P153f** — for `mill` the engine would bring:
**Keeper of the Quiet Hour** {3} — Artifact Creature — Chimera 3/2
> When this creature enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

---

### C154
**Barging Sergeant** {4}{R} — Creature — Minotaur Soldier 4/2
> Haste
> Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)

The engine says it looks for: `attackers`, `tokens`

**P154a** — for `attackers` the engine would bring:
**Mutant Town Musicians** {2}{R} — Creature — Mutant Bard Performer 2/4
> Trample
> Alliance — Whenever another creature you control enters, this creature gets +1/+0 until end of turn.

**P154b** — for `attackers` the engine would bring:
**Sulfur Elemental** {2}{R} — Creature — Elemental 3/2
> Flash
> Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
> White creatures get +1/-1.

**P154c** — for `tokens` the engine would bring:
**Stone-Giant of High Pass** {5}{R}{R} — Creature — Giant 7/7
> Whenever this creature enters or attacks, create a 3/1 colorless Wall artifact creature token with defender named Stone Boulder.
> {2}{R}, Sacrifice an artifact: This creature deals 4 damage to any target.

**P154d** — for `tokens` the engine would bring:
**Cabaretti Charm** {R}{G}{W} — Instant
> Choose one —
> • Cabaretti Charm deals damage equal to the number of creatures you control to target creature or planeswalker.
> • Creatures you control get +1/+1 and gain trample until end of turn.
> • Create two 1/1 green and white Citizen creature tokens.

---

### C155
**High Sentinels of Arashin** {3}{W} — Creature — Bird Soldier 3/4
> Flying
> This creature gets +1/+1 for each other creature you control with a +1/+1 counter on it.
> {3}{W}: Put a +1/+1 counter on target creature.

The engine says it looks for: `counters`

**P155a** — for `counters` the engine would bring:
**Love Song of Night and Day** {2}{W} — Enchantment — Saga
> Read ahead (Choose a chapter and start with that many lore counters. Add one after your draw step. Skipped chapters don't trigger. Sacrifice after III.)
> I — You and target opponent each draw two cards.
> II — Create a 1/1 white Bird creature token with flying.
> III — Put a +1/+1 counter on each of up to two target creatures.

**P155b** — for `counters` the engine would bring:
**Felidar Savior** {3}{W} — Creature — Cat Beast 2/3
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> When this creature enters, put a +1/+1 counter on each of up to two other target creatures you control.

---

### C156
**Pest Mascot** {1}{B}{G} — Creature — Pest Ape 2/3
> Trample
> Whenever you gain life, put a +1/+1 counter on this creature.

The engine says it looks for: `lifegain`

**P156a** — for `lifegain` the engine would bring:
**Sun Droplet** {2} — Artifact
> Whenever you're dealt damage, put that many charge counters on this artifact.
> At the beginning of each upkeep, you may remove a charge counter from this artifact. If you do, you gain 1 life.

**P156b** — for `lifegain` the engine would bring:
**Cabal Initiate** {1}{B} — Creature — Human Warlock 2/1
> Discard a card: This creature gains lifelink until end of turn.
> Threshold — This creature gets +1/+2 as long as there are seven or more cards in your graveyard.

---

### C157
**Defiled Crypt // Cadaver Lab** {3}{B} // {B} — Enchantment — Room // Enchantment — Room
> Whenever one or more cards leave your graveyard, create a 2/2 black Horror enchantment creature token. This ability triggers only once each turn.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, return target creature card from your graveyard to your hand.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

The engine says it looks for: `graveyard`, `mill`, `recursion`, `graveyard-exile`, `reanimation`, `cast-from-graveyard`

**P157a** — for `graveyard-exile` the engine would bring:
**Graf Harvest** {B} — Enchantment
> Zombies you control have menace. (They can't be blocked except by two or more creatures.)
> {3}{B}, Exile a creature card from your graveyard: Create a 2/2 black Zombie creature token.

**P157b** — for `graveyard-exile` the engine would bring:
**Etherium Abomination** {3}{U}{B} — Artifact Creature — Horror 4/3
> Unearth {1}{U}{B} ({1}{U}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P157c** — for `recursion` the engine would bring:
**Baloth Null** {4}{B}{G} — Creature — Zombie Beast 4/5
> When this creature enters, return up to two target creature cards from your graveyard to your hand.

**P157d** — for `recursion` the engine would bring:
**Deathless Pilot** {1}{B} — Creature — Zombie Pilot 2/2
> This creature saddles Mounts and crews Vehicles as though its power were 2 greater.
> {3}{B}: Return this card from your graveyard to your hand.

**P157e** — for `mill` the engine would bring:
**HYDRA Troopers** {2}{B} — Creature — Human Soldier Villain 3/2
> When this creature enters, create a tapped 2/1 black Villain creature token with menace if there are two or more creature cards in your graveyard. Otherwise, mill two cards. (Put the top two cards of your library into your graveyard.)

**P157f** — for `mill` the engine would bring:
**Victor, Valgavoth's Seneschal** {1}{W}{B} — Legendary Creature — Human Warlock 3/3
> Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, surveil 2 if this is the first time this ability has resolved this turn. If it's the second time, each opponent discards a card. If it's the third time, put a creature card from a graveyard onto the battlefield under your control.

---

### C158
**Dr. Leonard "Bones" McCoy** {1}{G}{G} — Legendary Creature — Human Doctor 3/2
> Flash
> When Dr. McCoy enters, choose one —
> • Return target non-Doctor permanent card from your graveyard to your hand.
> • Choose up to one other target creature. When it dies this turn, return that card to the battlefield under its owner's control with a +1/+1 counter on it at the beginning of the next end step.

The engine says it looks for: `mill`, `discard`

**P158a** — for `discard` the engine would bring:
**Murmuring Volume** {3} — Artifact — Book
> {T}: Add one mana of any color.
> {2}, {T}, Discard a card: Draw a card.

**P158b** — for `discard` the engine would bring:
**Toph, Hardheaded Teacher** {2}{R}{G} — Legendary Creature — Human Warrior Ally 3/4
> When Toph enters, you may discard a card. If you do, return target instant or sorcery card from your graveyard to your hand.
> Whenever you cast a spell, earthbend 1. If that spell is a Lesson, put an additional +1/+1 counter on that land. (Target land you control becomes a 0/0 creature with haste that's still a land. Put a +1/+1 counter on it. When it dies or is exiled, return it to the battlefield tapped.)

**P158c** — for `mill` the engine would bring:
**Stubborn Burrowfiend** {1}{G} — Creature — Badger Beast Mount 2/2
> Whenever this creature becomes saddled for the first time each turn, mill two cards, then this creature gets +X/+X until end of turn, where X is the number of creature cards in your graveyard.
> Saddle 2 (Tap any number of other creatures you control with total power 2 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

**P158d** — for `mill` the engine would bring:
**Arcane Amphisbaena** {1}{G} — Creature — Snake 1/1
> Deathtouch
> When this creature enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

---

### C159
**Commissar Severina Raine** {1}{W}{B} — Legendary Creature — Human Soldier 2/2
> Leading from the Front — Whenever Commissar Severina Raine attacks, each opponent loses X life, where X is the number of other attacking creatures.
> Summary Execution — {2}, Sacrifice another creature: You gain 2 life and draw a card.

The engine says it looks for: `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`

**P159a** — for `death-payoff` the engine would bring:
**Homicide Investigator** {1}{B} — Creature — Human Detective 2/2
> Whenever one or more nontoken creatures you control die, investigate. This ability triggers only once each turn. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P159b** — for `death-payoff` the engine would bring:
**Ghost Lantern // Bind Spirit** {B} // {1}{B} — Artifact — Equipment // Instant — Adventure
> Whenever a creature you control dies, put a +1/+1 counter on equipped creature.
> Equip {1} // Return target creature card from your graveyard to your hand. (Then exile this card. You may cast the artifact later from exile.)

**P159c** — for `sacrifice-fodder` the engine would bring:
**Maja, Bretagard Protector** {2}{G}{W}{W} — Legendary Creature — Human Warrior 2/3
> Other creatures you control get +1/+1.
> Landfall — Whenever a land you control enters, create a 1/1 white Human Warrior creature token.

**P159d** — for `sacrifice-fodder` the engine would bring:
**Campus Guide** {2} — Artifact Creature — Golem 2/1
> When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

**P159e** — for `death-trigger` the engine would bring:
**Dockworker Drone** {1}{W} — Artifact Creature — Robot 1/1
> This creature enters with a +1/+1 counter on it.
> When this creature dies, put its counters on target creature you control.

**P159f** — for `death-trigger` the engine would bring:
**Nezumi Linkbreaker** {B} — Creature — Rat Warlock 1/1
> When this creature dies, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."

---

### C160
**Gargantos, the Endbringer** {2}{B}{G} — Legendary Creature — Elder God Horror 0/0
> Deathtouch
> Gargantos enters with three +1/+1 counters on him.
> At the beginning of your upkeep, double the number of +1/+1 counters on Gargantos.
> Whenever Gargantos deals combat damage to an opponent, he deals that much damage to each other opponent.

The engine says it looks for: `counters`, `evasion-granting`

**P160a** — for `evasion-granting` the engine would bring:
**Gilded Pinions** {2} — Artifact — Equipment
> When this Equipment enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Equipped creature has flying.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P160b** — for `evasion-granting` the engine would bring:
**Hideous Visage** {2}{B} — Sorcery
> Creatures you control gain intimidate until end of turn. (Each of those creatures can't be blocked except by artifact creatures and/or creatures that share a color with it.)

**P160c** — for `counters` the engine would bring:
**Valeron Wardens** {2}{G} — Creature — Human Monk 1/3
> Renown 2 (When this creature deals combat damage to a player, if it isn't renowned, put two +1/+1 counters on it and it becomes renowned.)
> Whenever a creature you control becomes renowned, draw a card.

**P160d** — for `counters` the engine would bring:
**Web-Warriors** {4}{G/W} — Creature — Spider Hero 4/3
> When this creature enters, put a +1/+1 counter on each other creature you control.

---

### C161
**Invoke the Firemind** {X}{U}{U}{R} — Sorcery
> Choose one —
> • Draw X cards.
> • Invoke the Firemind deals X damage to any target.

The engine says it looks for: `fixing`

**P161a** — for `fixing` the engine would bring:
**Horta** {4}{R}{R} — Creature — Elemental 7/6
> Trample
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P161b** — for `fixing` the engine would bring:
**Rakdos Signet** {2} — Artifact
> {1}, {T}: Add {B}{R}.

---

### C162
**Lash Out** {1}{R} — Instant
> Lash Out deals 3 damage to target creature. Clash with an opponent. If you win, Lash Out deals 3 damage to that creature's controller. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

The engine says it looks for: `top-manipulation`

**P162a** — for `top-manipulation` the engine would bring:
**Portent of Betrayal** {3}{R} — Sorcery
> Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P162b** — for `top-manipulation` the engine would bring:
**Tenth District Legionnaire** {R}{W} — Creature — Human Soldier 2/2
> Haste
> Whenever you cast a spell that targets this creature, put a +1/+1 counter on this creature, then scry 1.

---

### C163
**Spinewoods Paladin** {4}{G} — Creature — Human Knight 5/4
> Trample
> When this creature enters, you gain 3 life.
> Plot {3}{G} (You may pay {3}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `plot`

**P163a** — for `plot` the engine would bring:
**Make Your Own Luck** {3}{G}{U} — Sorcery
> Look at the top three cards of your library. You may exile a nonland card from among them. If you do, it becomes plotted. Put the rest into your hand. (You may cast it as a sorcery on a later turn without paying its mana cost.)

**P163b** — for `plot` the engine would bring:
**Pillage the Bog** {B}{G} — Sorcery
> Look at the top X cards of your library, where X is twice the number of lands you control. Put one of them into your hand and the rest on the bottom of your library in a random order.
> Plot {1}{B}{G} (You may pay {1}{B}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

---

### C164
**Chandra, Legacy of Fire** {4}{R} — Legendary Planeswalker — Chandra
> At the beginning of your end step, Chandra deals X damage to each opponent, where X is the number of planeswalkers you control.
> +1: Add {R} for each planeswalker you control.
> 0: Remove a loyalty counter from each of any number of permanents you control. Exile that many cards from the top of your library. You may play them this turn.

The engine says it looks for: `planeswalkers`, `mana-sink`

**P164a** — for `planeswalkers` the engine would bring:
**Samut, Tyrant Smasher** {2}{R/G}{R/G} — Legendary Planeswalker — Samut
> Creatures you control have haste.
> −1: Target creature gets +2/+1 and gains haste until end of turn. Scry 1.

**P164b** — for `planeswalkers` the engine would bring:
**Ugin, the Ineffable** {6} — Legendary Planeswalker — Ugin
> Colorless spells you cast cost {2} less to cast.
> +1: Exile the top card of your library face down and look at it. Create a 2/2 colorless Spirit creature token. When that token leaves the battlefield, put the exiled card into your hand.
> −3: Destroy target permanent that's one or more colors.

**P164c** — for `mana-sink` the engine would bring:
**Fountain of Ichor** {3} — Artifact
> {T}: Add one mana of any color.
> {3}: This artifact becomes a 3/3 Dinosaur artifact creature until end of turn.

**P164d** — for `mana-sink` the engine would bring:
**Cleveland Booker, Empath** {2}{R/G}{R/G} — Legendary Creature — Kwejian Rogue 2/2
> Landfall — Whenever a land you control enters, create a 2/2 red and green Worm creature token with "This token can't block."
> {8}: Creatures you control get +2/+0 until end of turn.

---

### C165
**Oroku Saki, Shredder Rising** {2}{B} — Legendary Creature — Human Ninja 3/1
> Sneak {1}{B} (You may cast this spell for {1}{B} if you also return an unblocked attacker you control to hand during the declare blockers step. He enters tapped and attacking.)
> Whenever Oroku Saki deals combat damage to a player, you draw a card and lose 1 life.

The engine says it looks for: `evasion-granting`, `etb`, `evasion`, `has:creature+etb`

**P165a** — for `etb` the engine would bring:
**Lotleth Giant** {6}{B} — Creature — Zombie Giant 6/5
> Undergrowth — When this creature enters, it deals 1 damage to target opponent for each creature card in your graveyard.

**P165b** — for `etb` the engine would bring:
**Kalain, Reclusive Painter** {B}{R} — Legendary Creature — Human Elf Bard 1/2
> When Kalain enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Other creatures you control enter with an additional +1/+1 counter on them for each mana from a Treasure spent to cast them.

**P165c** — for `evasion` the engine would bring:
**Nightshade Stinger** {B} — Creature — Faerie Rogue 1/1
> Flying
> This creature can't block.

**P165d** — for `evasion` the engine would bring:
**Street Wraith** {3}{B}{B} — Creature — Wraith 3/4
> Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
> Cycling—Pay 2 life. (Pay 2 life, Discard this card: Draw a card.)

**P165e** — for `evasion-granting` the engine would bring:
**Angelic Armaments** {3} — Artifact — Equipment
> Equipped creature gets +2/+2, has flying, and is a white Angel in addition to its other colors and types.
> Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

**P165f** — for `evasion-granting` the engine would bring:
**Executioner's Hood** {2} — Artifact — Equipment
> Equipped creature has intimidate. (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C166
**Promise of Aclazotz // Foul Rebirth** {1}{B} // {2}{B} — Enchantment // Sorcery — Adventure
> At the beginning of your end step, you may sacrifice a non-Demon creature. If you do, populate. (Create a token that's a copy of a creature token you control.) // Sacrifice a non-Demon creature. If you do, create a 4/3 white and black Vampire Demon creature token with flying.

The engine says it looks for: `tokens`, `death-trigger`, `big-tokens`

**P166a** — for `big-tokens` the engine would bring:
**Altar of Bhaal // Bone Offering** {1}{B} // {2}{B} — Artifact // Sorcery — Adventure
> {2}{B}, {T}, Exile a creature you control: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery. // Create a tapped 4/1 black Skeleton creature token with menace. (Then exile this card. You may cast the artifact later from exile.)

**P166b** — for `big-tokens` the engine would bring:
**In the Darkness Bind Them** {2}{U}{B}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I, II, III — Create a 3/3 black Wraith creature token with menace. The Ring tempts you.
> IV — For each opponent, gain control of up to one target creature that player controls until end of turn. Untap those creatures. They gain haste until end of turn. The Ring tempts you.

**P166c** — for `tokens` the engine would bring:
**Cryptbreaker** {B} — Creature — Zombie 1/1
> {1}{B}, {T}, Discard a card: Create a 2/2 black Zombie creature token.
> Tap three untapped Zombies you control: You draw a card and lose 1 life.

**P166d** — for `tokens` the engine would bring:
**Mirkwood Bats** {3}{B} — Creature — Bat 2/3
> Flying
> Whenever you create or sacrifice a token, each opponent loses 1 life.

**P166e** — for `death-trigger` the engine would bring:
**Tenacious Drone** {1}{B} — Artifact Creature — Borg 2/1
> When this creature dies, create a 1/1 colorless Borg artifact creature token.

**P166f** — for `death-trigger` the engine would bring:
**Festering Goblin** {B} — Creature — Zombie Goblin 1/1
> When this creature dies, target creature gets -1/-1 until end of turn.

---

### C167
**Harmonized Crescendo** {4}{U}{U} — Instant
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Choose a creature type. Draw a card for each permanent you control of that type.

The engine says it looks for: `tribe-any`, `tokens`

**P167a** — for `tokens` the engine would bring:
**Genesis Chamber** {2} — Artifact
> Whenever a nontoken creature enters, if this artifact is untapped, that creature's controller creates a 1/1 colorless Myr artifact creature token.

**P167b** — for `tokens` the engine would bring:
**Callous Dismissal** {1}{U} — Sorcery
> Return target nonland permanent to its owner's hand.
> Amass Zombies 1. (Put a +1/+1 counter on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

**P167c** — for `tribe-any` the engine would bring:
**Marchesa's Emissary** {3}{U} — Creature — Human Rogue 2/2
> Hexproof (This creature can't be the target of spells or abilities your opponents control.)
> Dethrone (Whenever this creature attacks the player with the most life or tied for most life, put a +1/+1 counter on it.)

**P167d** — for `tribe-any` the engine would bring:
**Virtual Assistant** {1}{U} — Artifact Creature — Illusion Advisor 3/3
> Defender
> Whenever you cast a spell using teamwork, create a 1/1 colorless Robot Hero artifact creature token with flying.

---

### C168
**Sarkhan's Catharsis** {4}{R} — Instant
> Sarkhan's Catharsis deals 5 damage to target player or planeswalker.

The engine says it looks for: `attackers`

**P168a** — for `attackers` the engine would bring:
**Ghitu Slinger** {2}{R} — Creature — Human Nomad 2/2
> Echo {2}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
> When this creature enters, it deals 2 damage to any target.

**P168b** — for `attackers` the engine would bring:
**Falkenrath Perforator** {1}{R} — Creature — Vampire 2/1
> Whenever this creature attacks, it deals 1 damage to defending player.

---

### C169
**Geist of the Lonely Vigil** {1}{W} — Creature — Spirit Cleric 2/3
> Defender, flying
> Delirium — This creature can attack as though it didn't have defender as long as there are four or more card types among cards in your graveyard.

The engine says it looks for: `graveyard`, `graveyard-types`

**P169a** — for `graveyard-types` the engine would bring:
**Guild Globe** {2} — Artifact
> When this artifact enters, draw a card.
> {2}, {T}, Sacrifice this artifact: Add two mana of different colors.

**P169b** — for `graveyard-types` the engine would bring:
**Throwing Knife** {2} — Artifact — Equipment
> Equipped creature gets +2/+0.
> Whenever equipped creature attacks, you may sacrifice this Equipment. If you do, this Equipment deals 2 damage to any target.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P169c** — for `graveyard` the engine would bring:
**Adventurer's Airship** {3} — Artifact — Vehicle 3/2
> Flying
> Whenever this Vehicle attacks, draw a card, then discard a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P169d** — for `graveyard` the engine would bring:
**Currency Converter** {1} — Artifact
> Whenever you discard a card, you may exile that card from your graveyard.
> {2}, {T}: Draw a card, then discard a card.
> {T}: Put a card exiled with this artifact into its owner's graveyard. If it's a land card, create a Treasure token. If it's a nonland card, create a 2/2 black Rogue creature token.

---

### C170
**Zhur-Taa Ancient** {3}{R}{G} — Creature — Beast 7/5
> Whenever a player taps a land for mana, that player adds one mana of any type that land produced.

The engine says it looks for: `mana-sink`

**P170a** — for `mana-sink` the engine would bring:
**Ghirapur Orrery** {4} — Artifact
> Each player may play an additional land on each of their turns.
> At the beginning of each player's upkeep, if that player has no cards in hand, that player draws three cards.

**P170b** — for `mana-sink` the engine would bring:
**Solphim, Mayhem Dominus** {2}{R}{R} — Legendary Creature — Phyrexian Horror 5/4
> If a source you control would deal noncombat damage to an opponent or a permanent an opponent controls, it deals double that damage to that player or permanent instead.
> {1}{R/P}{R/P}, Discard two cards: Put an indestructible counter on Solphim. ({R/P} can be paid with either {R} or 2 life.)
