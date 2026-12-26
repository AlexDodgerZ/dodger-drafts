# Pairing audit cycle-026b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-026b/A1.txt.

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

### C021
**Reclusive Taxidermist** {1}{G} — Creature — Human Druid 1/2
> This creature gets +3/+2 as long as there are four or more creature cards in your graveyard.
> {T}: Add one mana of any color.

The engine says it looks for: `graveyard`, `mill`, `discard`, `sac-outlet`

**P021a** — for `discard` the engine would bring:
**Key to the City** {2} — Artifact
> {T}, Discard a card: Up to one target creature can't be blocked this turn.
> Whenever this artifact becomes untapped, you may pay {2}. If you do, draw a card.

**P021b** — for `discard` the engine would bring:
**Sultai Charm** {B}{G}{U} — Instant
> Choose one —
> • Destroy target monocolored creature.
> • Destroy target artifact or enchantment.
> • Draw two cards, then discard a card.

**P021c** — for `sac-outlet` the engine would bring:
**Momentous Fall** {2}{G}{G} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> You draw cards equal to the sacrificed creature's power, then you gain life equal to its toughness.

**P021d** — for `sac-outlet` the engine would bring:
**Ice Cream Kitty** {1}{B/G} — Artifact Creature — Food Cat Mutant 1/3
> {2}, Sacrifice another creature or token: Draw a card. Activate only as a sorcery.
> {2}, {T}, Sacrifice this creature: You gain 3 life.

**P021e** — for `mill` the engine would bring:
**Sanitation Automaton** {2} — Artifact Creature — Construct 2/1
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P021f** — for `mill` the engine would bring:
**Benefaction of Rhonas** {2}{G} — Sorcery
> Reveal the top five cards of your library. You may put a creature card and/or an enchantment card from among them into your hand. Put the rest into your graveyard.

---

### C022
**Moon-Circuit Hacker** {1}{U} — Enchantment Creature — Human Ninja 2/1
> Ninjutsu {U} ({U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card unless this creature entered this turn.

The engine says it looks for: `evasion-granting`, `fliers`, `evasion`, `has:creature+etb`

**P022a** — for `fliers` the engine would bring:
**Kraum, Violent Cacophony** {2}{U}{R} — Legendary Creature — Zombie Horror 2/3
> Flying
> Whenever you cast your second spell each turn, put a +1/+1 counter on Kraum and draw a card.

**P022b** — for `fliers` the engine would bring:
**Archmage of Echoes** {4}{U} — Creature — Faerie Wizard 4/4
> Flying, ward {2}
> Whenever you cast a Faerie or Wizard permanent spell, copy it. (The copy becomes a token.)

**P022c** — for `has:creature+etb` the engine would bring:
**Archaeomancer** {2}{U}{U} — Creature — Human Wizard 1/2
> When this creature enters, return target instant or sorcery card from your graveyard to your hand.

**P022d** — for `has:creature+etb` the engine would bring:
**Cascade Seer** {3}{U} — Creature — Merfolk Wizard 3/3
> When this creature enters, scry X, where X is the number of creatures in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

**P022e** — for `evasion-granting` the engine would bring:
**Galerider Sliver** {U} — Creature — Sliver 1/1
> Sliver creatures you control have flying.

**P022f** — for `evasion-granting` the engine would bring:
**Manifold Key** {1} — Artifact
> {1}, {T}: Untap another target artifact.
> {3}, {T}: Target creature can't be blocked this turn.

---

### C023
**Black Widow, Daring Operative** {4}{B} — Legendary Creature — Human Spy Hero 3/4
> Menace (This creature can't be blocked except by two or more creatures.)
> When Black Widow enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> Whenever Black Widow deals combat damage to a player, each opponent loses life equal to the number of creature cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`, `sac-outlet`

**P023a** — for `sac-outlet` the engine would bring:
**Soulreaper of Mogis** {2}{B} — Enchantment Creature — Minotaur Shaman 2/3
> {2}{B}, Sacrifice a creature: Draw a card.

**P023b** — for `sac-outlet` the engine would bring:
**Dai Li Censor** {1}{B} — Creature — Human Soldier Advisor 2/1
> {1}, Sacrifice another creature: This creature gets +2/+2 until end of turn. Activate only once each turn.

**P023c** — for `discard` the engine would bring:
**Miasma Demon** {4}{B}{B} — Creature — Demon 5/4
> Flying
> When this creature enters, you may discard any number of cards. When you do, up to that many target creatures each get -2/-2 until end of turn.

**P023d** — for `discard` the engine would bring:
**Adventurer's Airship** {3} — Artifact — Vehicle 3/2
> Flying
> Whenever this Vehicle attacks, draw a card, then discard a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P023e** — for `graveyard` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P023f** — for `graveyard` the engine would bring:
**Shadow Prophecy** {2}{B} — Instant
> Domain — Look at the top X cards of your library, where X is the number of basic land types among lands you control. Put up to two of them into your hand and the rest into your graveyard. You lose 2 life.

---

### C024
**Emberheart Challenger** {1}{R} — Creature — Mouse Warrior 2/2
> Haste
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, exile the top card of your library. Until end of turn, you may play that card.

The engine says it looks for: `noncreature`, `has:card+heroic|valiant-abilities`, `valiant-abilities`

**P024a** — for `valiant-abilities` the engine would bring:
**Mobile Garrison** {3} — Artifact — Vehicle 3/4
> Whenever this Vehicle attacks, untap another target artifact or creature you control.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P024b** — for `valiant-abilities` the engine would bring:
**Daredevil's Billy Club** {1}{R} — Artifact — Equipment
> When this Equipment enters, it deals 2 damage to any target and 1 damage to you.
> Equipped creature gets +1/+0 and has menace. (It can't be blocked except by two or more creatures.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P024c** — for `noncreature` the engine would bring:
**Pulse of the Forge** {1}{R}{R} — Instant
> Pulse of the Forge deals 4 damage to target player or planeswalker. Then if that player or that planeswalker's controller has more life than you, return Pulse of the Forge to its owner's hand.

**P024d** — for `noncreature` the engine would bring:
**Dragon's Fire** {1}{R} — Instant
> As an additional cost to cast this spell, you may reveal a Dragon card from your hand or choose a Dragon you control.
> Dragon's Fire deals 3 damage to target creature or planeswalker. If you revealed a Dragon card or chose a Dragon as you cast this spell, Dragon's Fire deals damage equal to the power of that card or creature instead.

**P024e** — for `has:card+heroic|valiant-abilities` the engine would bring:
**Bronze Cudgels** {1} — Artifact — Equipment
> {2}: Until end of turn, equipped creature gets +X/+0, where X is the number of times this ability has resolved this turn.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P024f** — for `has:card+heroic|valiant-abilities` the engine would bring:
**Fervent Strike** {R} — Instant
> Target creature gets +1/+0 and gains first strike and haste until end of turn.

---

### C025
**Increasing Devotion** {3}{W}{W} — Sorcery
> Create five 1/1 white Human creature tokens. If this spell was cast from a graveyard, create ten of those tokens instead.
> Flashback {7}{W}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `mill`, `graveyard`, `discard`

**P025a** — for `graveyard` the engine would bring:
**Sanitation Automaton** {2} — Artifact Creature — Construct 2/1
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P025b** — for `graveyard` the engine would bring:
**Excavated Wall** {1} — Artifact Creature — Wall 0/4
> Defender
> {1}, {T}: Mill a card. (Put the top card of your library into your graveyard.)

**P025c** — for `discard` the engine would bring:
**Jeskai Ascendancy** {U}{R}{W} — Enchantment
> Whenever you cast a noncreature spell, creatures you control get +1/+1 until end of turn. Untap those creatures.
> Whenever you cast a noncreature spell, you may draw a card. If you do, discard a card.

**P025d** — for `discard` the engine would bring:
**The Underworld Cookbook** {1} — Artifact — Book
> {T}, Discard a card: Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {4}, {T}, Sacrifice this artifact: Return target creature card from your graveyard to your hand.

**P025e** — for `mill` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P025f** — for `mill` the engine would bring:
**Kirol, History Buff // Pack a Punch** {R}{W} // {1}{R}{W} — Legendary Creature — Vampire Cleric // Sorcery 2/3
> Whenever one or more cards leave your graveyard, Kirol becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Mill a card. Put two +1/+1 counters on target creature. It gains trample until end of turn.

---

### C026
**Legolas's Quick Reflexes** {G} — Instant
> Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
> Untap target creature. Until end of turn, it gains reach, hexproof, and "Whenever this creature becomes tapped, it deals damage equal to its power to up to one target creature."

The engine says it looks for: `tap-ability`

**P026a** — for `tap-ability` the engine would bring:
**Argothian Elder** {3}{G} — Creature — Elf Druid 2/2
> {T}: Untap two target lands.

**P026b** — for `tap-ability` the engine would bring:
**Undercellar Myconid** {2}{G} — Creature — Fungus 1/2
> Whenever this creature enters or dies, create a 1/1 green Saproling creature token.
> {T}: Add one mana of any color.

---

### C027
**Final Flare** {2}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature or enchantment.
> Final Flare deals 5 damage to target creature.

The engine says it looks for: `tokens`, `death-trigger`, `sacrifice-fodder`, `death-payoff`

**P027a** — for `death-payoff` the engine would bring:
**Electric Seaweed** {2}{R}{R} — Creature — Plant Wall 0/4
> Defender, haste
> When this creature enters, until end of turn, whenever another creature dies, this creature deals 1 damage to each non-Wall creature.
> {T}: This creature deals 1 damage to any target.

**P027b** — for `death-payoff` the engine would bring:
**Goblin Sharpshooter** {2}{R} — Creature — Goblin 1/1
> This creature doesn't untap during your untap step.
> Whenever a creature dies, untap this creature.
> {T}: This creature deals 1 damage to any target.

**P027c** — for `tokens` the engine would bring:
**Pentavus** {7} — Artifact Creature — Construct 0/0
> This creature enters with five +1/+1 counters on it.
> {1}, Remove a +1/+1 counter from this creature: Create a 1/1 colorless Pentavite artifact creature token with flying.
> {1}, Sacrifice a Pentavite: Put a +1/+1 counter on this creature.

**P027d** — for `tokens` the engine would bring:
**Smoky Lounge // Misty Salon** {2}{R} // {3}{U} — Enchantment — Room // Enchantment — Room
> At the beginning of your first main phase, add {R}{R}. Spend this mana only to cast Room spells and unlock doors.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, create an X/X blue Spirit creature token with flying, where X is the number of unlocked doors among Rooms you control.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

**P027e** — for `death-trigger` the engine would bring:
**Jack of Hearts, Volatile Hero** {1}{R}{R} — Legendary Creature — Alien Human Hero 2/2
> Flying, haste
> When Jack of Hearts dies, he deals damage equal to his power to each creature.
> Power-up — {4}{R}{R}: Discard your hand, then draw three cards. Put two +1/+1 counters on Jack of Hearts. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

**P027f** — for `death-trigger` the engine would bring:
**Fire Snake** {4}{R} — Creature — Snake 3/1
> When this creature dies, destroy target land.

---

### C028
**Falkenrath Aristocrat** {2}{B}{R} — Creature — Vampire Noble 4/1
> Flying, haste
> Sacrifice a creature: This creature gains indestructible until end of turn. If the sacrificed creature was a Human, put a +1/+1 counter on this creature.

The engine says it looks for: `tokens`, `death-trigger`, `tribe-human`, `sacrifice-fodder`, `death-payoff`

**P028a** — for `death-payoff` the engine would bring:
**Dreadhound** {4}{B}{B} — Creature — Demon Dog 6/6
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> Whenever a creature dies or a creature card is put into a graveyard from a library, each opponent loses 1 life.

**P028b** — for `death-payoff` the engine would bring:
**Weatherlight Compleated** {2} — Legendary Artifact — Vehicle 5/5
> Flying
> As long as Weatherlight Compleated has four or more phyresis counters on it, it's a Phyrexian creature in addition to its other types.
> Whenever a creature you control dies, put a phyresis counter on Weatherlight Compleated. Then draw a card if it has seven or more phyresis counters on it. If it doesn't, scry 1.

**P028c** — for `tribe-human` the engine would bring:
**Hagra Sharpshooter** {2}{B} — Creature — Human Assassin Ally 2/2
> {4}{B}: Target creature gets -1/-1 until end of turn.

**P028d** — for `tribe-human` the engine would bring:
**Shao Jun** {1}{U}{R} — Legendary Creature — Human Assassin 3/3
> Leap Strike — During your turn, Shao Jun has flying and first strike.
> Rope Dart — Tap two untapped artifacts you control: Shao Jun deals 1 damage to each opponent.

**P028e** — for `death-trigger` the engine would bring:
**Soulcage Fiend** {1}{B}{B} — Creature — Demon 3/2
> When this creature dies, each player loses 3 life.

**P028f** — for `death-trigger` the engine would bring:
**Su-Chi** {4} — Artifact Creature — Construct 4/4
> When this creature dies, add {C}{C}{C}{C}.

---

### C029
**Cast Through Time** {4}{U}{U}{U} — Enchantment
> Instant and sorcery spells you control have rebound. (Exile the spell as it resolves if you cast it from your hand. At the beginning of your next upkeep, you may cast that card from exile without paying its mana cost.)

The engine says it looks for: `spells`

**P029a** — for `spells` the engine would bring:
**Involuntary Cooldown** {3}{U} — Sorcery
> Tap up to two target artifacts and/or creatures. Put two stun counters on each of them. (If a permanent with a stun counter would become untapped, remove one from it instead.)

**P029b** — for `spells` the engine would bring:
**Mind Grind** {X}{U}{B} — Sorcery
> Each opponent reveals cards from the top of their library until they reveal X land cards, then puts all cards revealed this way into their graveyard. X can't be 0.

---

### C030
**Nagging Thoughts** {1}{U} — Sorcery
> Look at the top two cards of your library. Put one of them into your hand and the other into your graveyard.
> Madness {1}{U} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

The engine says it looks for: `discard`, `graveyard-ability`

**P030a** — for `discard` the engine would bring:
**Psychatog** {1}{U}{B} — Creature — Atog 1/2
> Discard a card: This creature gets +1/+1 until end of turn.
> Exile two cards from your graveyard: This creature gets +1/+1 until end of turn.

**P030b** — for `discard` the engine would bring:
**Great Intelligence's Plan** {4}{U}{B} — Sorcery
> Draw three cards. Then target opponent faces a villainous choice — They discard three cards, or you may cast a spell from your hand without paying its mana cost.

**P030c** — for `graveyard-ability` the engine would bring:
**Deep Analysis** {3}{U} — Sorcery
> Target player draws two cards.
> Flashback—{1}{U}, Pay 3 life. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P030d** — for `graveyard-ability` the engine would bring:
**Maximize Altitude** {U} — Sorcery
> Target creature gets +1/+1 and gains flying until end of turn.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

---

### C031
**Brambleguard Veteran** {1}{G}{G} — Creature — Raccoon Warrior 3/4
> Whenever you expend 4, Raccoons you control get +1/+1 and gain vigilance until end of turn. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)

The engine says it looks for: `tribe-raccoon`, `mana-sink`, `treasure`

**P031a** — for `treasure` the engine would bring:
**Prized Statue** {2} — Artifact
> When this artifact enters or is put into a graveyard from the battlefield, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P031b** — for `treasure` the engine would bring:
**Patient Naturalist** {2}{G} — Creature — Human Scout 2/3
> When this creature enters, mill three cards. Put a land card from among the milled cards into your hand. If you can't, create a Treasure token. (To mill three cards, put the top three cards of your library into your graveyard.)

**P031c** — for `tribe-raccoon` the engine would bring:
**Changeling Titan** {4}{G} — Creature — Shapeshifter 7/7
> Changeling (This card is every creature type.)
> Champion a creature (When this enters, sacrifice it unless you exile another creature you control. When this leaves the battlefield, that card returns to the battlefield.)

**P031d** — for `tribe-raccoon` the engine would bring:
**Littjara Glade-Warden** {3}{G} — Creature — Shapeshifter 3/3
> Changeling (This card is every creature type.)
> {2}{G}, {T}, Exile a creature card from your graveyard: Put two +1/+1 counters on target creature. Activate only as a sorcery.

**P031e** — for `mana-sink` the engine would bring:
**Abomination, Terrifying Titan** {3}{R/G} — Legendary Creature — Gamma Villain 4/4
> Trample
> Power-up — {5}{R/G}{R/G}: Put a +1/+1 counter on Abomination. He fights up to one target creature an opponent controls. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

**P031f** — for `mana-sink` the engine would bring:
**Family's Favor** {2}{G} — Enchantment
> Whenever you attack, put a shield counter on target attacking creature. Until end of turn, it gains "Whenever this creature deals combat damage to a player, remove a shield counter from it. If you do, draw a card." (If a creature with a shield counter on it would be dealt damage or destroyed, remove a shield counter from it instead.)

---

### C032
**Howling Galefang** {2}{G}{G} — Creature — Beast 4/4
> Vigilance
> This creature has haste as long as you own a card in exile that has an Adventure.

The engine says it looks for: `adventure`

**P032a** — for `adventure` the engine would bring:
**Colossal Badger // Dig Deep** {5}{G} // {1}{G} — Creature — Badger // Sorcery — Adventure 6/5
> When this creature enters, you gain 3 life. // Choose target creature. Mill four cards, then put a +1/+1 counter on that creature for each creature card milled this way.

**P032b** — for `adventure` the engine would bring:
**Rosethorn Acolyte // Seasonal Ritual** {2}{G} // {G} — Creature — Elf Druid // Sorcery — Adventure 2/3
> {T}: Add one mana of any color. // Add one mana of any color. (Then exile this card. You may cast the creature later from exile.)

---

### C033
**Gauntlets of Light** {2}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +0/+2 and assigns combat damage equal to its toughness rather than its power.
> Enchanted creature has "{2}{W}: Untap this creature."

The engine says it looks for: `high-toughness`

**P033a** — for `high-toughness` the engine would bring:
**Trostani, Selesnya's Voice** {G}{G}{W}{W} — Legendary Creature — Dryad 2/5
> Whenever another creature you control enters, you gain life equal to that creature's toughness.
> {1}{G}{W}, {T}: Populate. (Create a token that's a copy of a creature token you control.)

**P033b** — for `high-toughness` the engine would bring:
**Lightning-Core Excavator** {1} — Artifact Creature — Golem 0/3
> {5}, {T}, Sacrifice this creature: It deals 3 damage to any target.

---

### C034
**Reaper's Talisman** {B} — Artifact — Equipment
> Whenever equipped creature attacks, it gains deathtouch until end of turn.
> Whenever equipped creature attacks alone, defending player loses 2 life and you gain 2 life.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

The engine says it looks for: `attacks-alone`

**P034a** — for `attacks-alone` the engine would bring:
**Duty-Bound Dead** {B} — Creature — Skeleton 0/2
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
> {3}{B}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

**P034b** — for `attacks-alone` the engine would bring:
**Derelict Attic // Widow's Walk** {2}{B} // {3}{B} — Enchantment — Room // Enchantment — Room
> When you unlock this door, you draw two cards and you lose 2 life.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Whenever a creature you control attacks alone, it gets +1/+0 and gains deathtouch until end of turn.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

---

### C035
**Nimrodel Watcher** {1}{U} — Creature — Elf Scout 2/1
> Whenever you scry, this creature gets +1/+0 until end of turn and can't be blocked this turn. This ability triggers only once each turn.

The engine says it looks for: `scry`

**P035a** — for `scry` the engine would bring:
**Octoprophet** {3}{U} — Creature — Octopus 3/3
> When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

**P035b** — for `scry` the engine would bring:
**Hermes, Overseer of Elpis** {3}{U} — Legendary Creature — Elder Wizard 2/4
> Whenever you cast a noncreature spell, create a 1/1 blue Bird creature token with flying and vigilance.
> Whenever you attack with one or more Birds, scry 2.

---

### C036
**Reya Dawnbringer** {6}{W}{W}{W} — Legendary Creature — Angel 4/6
> Flying
> At the beginning of your upkeep, you may return target creature card from your graveyard to the battlefield.

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:creature+mv>=5`, `cheat-into-play`

**P036a** — for `discard` the engine would bring:
**Possessed Goat** {W} — Creature — Goat 1/1
> {3}, Discard a card: Put three +1/+1 counters on this creature and it becomes a black Demon in addition to its other colors and types. Activate only once.

**P036b** — for `discard` the engine would bring:
**Collector's Vault** {2} — Artifact
> {2}, {T}: Draw a card, then discard a card. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P036c** — for `cheat-into-play` the engine would bring:
**U.S.S. Farragut, Bold Explorer** {6} — Legendary Artifact — Spacecraft 4/4
> Landfall — Whenever a land you control enters, you may put a creature card from your hand onto the battlefield. That creature gains haste. At the beginning of the next end step, put it on the bottom of your library. When you do, draw a card.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 7+.)
> 7+ | Flying

**P036d** — for `cheat-into-play` the engine would bring:
**Deathrender** {4} — Artifact — Equipment
> Equipped creature gets +2/+2.
> Whenever equipped creature dies, you may put a creature card from your hand onto the battlefield and attach this Equipment to it.
> Equip {2}

**P036e** — for `mill` the engine would bring:
**Vanguard Seraph** {3}{W} — Creature — Angel Warrior 3/3
> Flying
> Whenever you gain life for the first time each turn, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P036f** — for `mill` the engine would bring:
**Dogmeat, Ever Loyal** {R}{G}{W} — Legendary Creature — Dog 3/3
> When Dogmeat enters, mill five cards, then return an Aura or Equipment card from your graveyard to your hand.
> Whenever a creature you control that's enchanted or equipped attacks, create a Junk token. (It's an artifact with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")

---

### C037
**Glaring Fleshraker** {2}{C} — Creature — Eldrazi Drone 2/2
> Whenever you cast a colorless spell, create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."
> Whenever another colorless creature you control enters, this creature deals 1 damage to each opponent.

The engine says it looks for: `colorless`, `colorless-mana`

**P037a** — for `colorless` the engine would bring:
**Reito Sentinel** {3} — Artifact Creature — Construct 3/3
> Defender
> When this creature enters, target player mills three cards. (They put the top three cards of their library into their graveyard.)
> {3}: Put target card from a graveyard on the bottom of its owner's library.

**P037b** — for `colorless` the engine would bring:
**Stone Idol Generator** {5} — Artifact
> Whenever a creature you control attacks, you get {E} (an energy counter).
> {T}, Pay six {E}: Create a 6/12 colorless Construct artifact creature token with trample. Activate only as a sorcery.

**P037c** — for `colorless-mana` the engine would bring:
**Stonespeaker Crystal** {4} — Artifact
> {T}: Add {C}{C}.
> {2}, {T}, Sacrifice this artifact: Exile any number of target players' graveyards. Draw a card.

**P037d** — for `colorless-mana` the engine would bring:
**Cathodion** {3} — Artifact Creature — Construct 3/3
> When this creature dies, add {C}{C}{C}.

---

### C038
**Radiant Solar** {5}{W} — Creature — Angel 3/6
> Flying, lifelink
> Whenever this creature or another nontoken creature you control enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> {W}, Discard this card: Venture into the dungeon and you gain 3 life.

The engine says it looks for: `venture`

**P038a** — for `venture` the engine would bring:
**Delver's Torch** {1}{W} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Whenever equipped creature attacks, venture into the dungeon. (Enter the first room or advance to the next room.)
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P038b** — for `venture` the engine would bring:
**Veteran Dungeoneer** {3}{W} — Creature — Human Warrior 3/4
> When this creature enters, venture into the dungeon. (Enter the first room or advance to the next room.)

---

### C039
**Aang, the Last Airbender** {3}{W} — Legendary Creature — Human Avatar Ally 3/2
> Flying
> When Aang enters, airbend up to one other target nonland permanent. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)
> Whenever you cast a Lesson spell, Aang gains lifelink until end of turn.

The engine says it looks for: `lessons`

**P039a** — for `lessons` the engine would bring:
**Yip Yip!** {W} — Instant — Lesson
> Target creature you control gets +2/+2 until end of turn. If that creature is an Ally, it also gains flying until end of turn.

**P039b** — for `lessons` the engine would bring:
**Introduction to Annihilation** {5} — Sorcery — Lesson
> Exile target nonland permanent. Its controller draws a card.

---

### C040
**Warriors' Lesson** {G} — Instant
> Until end of turn, up to two target creatures you control each gain "Whenever this creature deals combat damage to a player, draw a card."

The engine says it looks for: `evasion-granting`, `evasion`, `fliers`

**P040a** — for `evasion` the engine would bring:
**Leatherhead, Iron Gator** {5}{G}{G} — Legendary Creature — Crocodile Mutant Rogue 5/5
> Trample, haste
> Whenever Leatherhead attacks, put two +1/+1 counters on each creature you control.

**P040b** — for `evasion` the engine would bring:
**Frenzied Arynx** {2}{R}{G} — Creature — Cat Beast 3/3
> Riot (This creature enters with your choice of a +1/+1 counter or haste.)
> Trample
> {4}{R}{G}: This creature gets +3/+0 until end of turn.

**P040c** — for `fliers` the engine would bring:
**Old Gnawbone** {5}{G}{G} — Legendary Creature — Dragon 7/7
> Flying
> Whenever a creature you control deals combat damage to a player, create that many Treasure tokens.

**P040d** — for `fliers` the engine would bring:
**Searchlight Companion** {3} — Artifact Creature — Drone 1/1
> Flying
> When this creature enters, create a 1/1 colorless Spirit creature token.

**P040e** — for `evasion-granting` the engine would bring:
**Medic's Kitesail** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has flying and "Whenever this creature attacks, you gain 1 life."
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P040f** — for `evasion-granting` the engine would bring:
**Angelic Armaments** {3} — Artifact — Equipment
> Equipped creature gets +2/+2, has flying, and is a white Angel in addition to its other colors and types.
> Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

---

### C041
**Kami of Transience** {1}{G} — Creature — Spirit 2/2
> Trample
> Whenever you cast an enchantment spell, put a +1/+1 counter on this creature.
> At the beginning of each end step, if an enchantment was put into your graveyard from the battlefield this turn, you may return this card from your graveyard to your hand.

The engine says it looks for: `enchantments`, `discard`, `mill`

**P041a** — for `enchantments` the engine would bring:
**Way of the Wildspeaker** {4}{G} — Legendary Enchantment
> When Way of the Wildspeaker enters, empower Jace 7. (Put seven loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
> Planeswalkers you control have "[−4]: Create a 4/4 green Beast creature token with trample."

**P041b** — for `enchantments` the engine would bring:
**Prismatic Undercurrents** {3}{G} — Enchantment
> Vivid — When this enchantment enters, search your library for up to X basic land cards, where X is the number of colors among permanents you control. Reveal those cards, put them into your hand, then shuffle.
> You may play an additional land on each of your turns.

**P041c** — for `mill` the engine would bring:
**Golgari Brownscale** {1}{G}{G} — Creature — Lizard 2/3
> When this card is put into your hand from your graveyard, you gain 2 life.
> Dredge 2 (If you would draw a card, you may mill two cards instead. If you do, return this card from your graveyard to your hand.)

**P041d** — for `mill` the engine would bring:
**Wary Watchdog** {1}{G} — Creature — Dog 3/1
> When this creature enters or dies, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P041e** — for `discard` the engine would bring:
**Temur Tawnyback** {2/G}{2/U}{2/R} — Creature — Beast 4/3
> When this creature enters, draw a card, then discard a card.

**P041f** — for `discard` the engine would bring:
**Old Rutstein** {1}{B}{G} — Legendary Creature — Human Peasant 1/4
> When Old Rutstein enters and at the beginning of your upkeep, mill a card. If a land card is milled this way, create a Treasure token. If a creature card is milled this way, create a 1/1 green Insect creature token. If a noncreature, nonland card is milled this way, create a Blood token.

---

### C042
**Malanthrope** {1}{G}{U} — Creature — Tyranid 2/2
> Flying
> Scavenge the Dead — When this creature enters, exile target player's graveyard. Put a +1/+1 counter on this creature for each creature card exiled this way.

The engine says it looks for: `opp-mill`

**P042a** — for `opp-mill` the engine would bring:
**Deepmuck Desperado** {2}{U} — Creature — Homarid Mercenary 2/4
> Whenever you commit a crime, each opponent mills three cards. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

**P042b** — for `opp-mill` the engine would bring:
**Countermand** {2}{U}{U} — Instant
> Counter target spell. Its controller mills four cards.

---

### C043
**Rex, Cyber-Hound** {1}{W}{U} — Legendary Artifact Creature — Robot Dog 2/2
> Whenever Rex deals combat damage to a player, they mill two cards and you get {E}{E} (two energy counters).
> Pay {E}{E}: Choose target creature card in a graveyard. Exile it with a brain counter on it. Activate only as a sorcery.
> Rex has all activated abilities of all cards in exile with brain counters on them.

The engine says it looks for: `activated-ability`, `energy`, `evasion-granting`

**P043a** — for `activated-ability` the engine would bring:
**Crackleburr** {1}{U/R}{U/R} — Creature — Elemental 2/2
> {U/R}{U/R}, {T}, Tap two untapped red creatures you control: This creature deals 3 damage to any target.
> {U/R}{U/R}, {Q}, Untap two tapped blue creatures you control: Return target creature to its owner's hand. ({Q} is the untap symbol.)

**P043b** — for `activated-ability` the engine would bring:
**Lyna, Veil of Vengeance** {W}{U}{B} — Legendary Creature — Soltari Cleric 2/3
> Shadow (This creature can block or be blocked by only creatures with shadow.)
> Whenever a creature you control with shadow deals combat damage to a player, draw a card.
> {3}: Put a shadow counter on another target creature. Activate only as a sorcery.

**P043c** — for `energy` the engine would bring:
**Dr. Madison Li** {U}{R}{W} — Legendary Creature — Human Scientist 2/3
> Whenever you cast an artifact spell, you get {E} (an energy counter).
> {T}, Pay {E}: Target creature gets +1/+0 and gains trample and haste until end of turn.
> {T}, Pay {E}{E}{E}: Draw a card.
> {T}, Pay {E}{E}{E}{E}{E}: Return target artifact card from your graveyard to the battlefield tapped.

**P043d** — for `energy` the engine would bring:
**Localized Destruction** {3}{W}{W} — Sorcery
> You get {E} (an energy counter), then you may pay one or more {E}. If you do, each creature you control with power equal to the amount of {E} paid this way gains indestructible until end of turn.
> Destroy all creatures.

**P043e** — for `evasion-granting` the engine would bring:
**Faerie Guidemother // Gift of the Fae** {W} // {1}{W} — Creature — Faerie // Sorcery — Adventure 1/1
> Flying // Target creature gets +2/+1 and gains flying until end of turn. (Then exile this card. You may cast the creature later from exile.)

**P043f** — for `evasion-granting` the engine would bring:
**Cloak of Feathers** {U} — Sorcery
> Target creature gains flying until end of turn.
> Draw a card.

---

### C044
**Ashes of the Abhorrent** {1}{W} — Enchantment
> Players can't cast spells from graveyards or activate abilities of cards in graveyards.
> Whenever a creature dies, you gain 1 life.

The engine says it looks for: `kill`

**P044a** — for `kill` the engine would bring:
**Loyal Sentry** {W} — Creature — Human Soldier 1/1
> When this creature blocks a creature, destroy that creature and this creature.

**P044b** — for `kill` the engine would bring:
**Vanquish the Horde** {6}{W}{W} — Sorcery
> This spell costs {1} less to cast for each creature on the battlefield.
> Destroy all creatures.

---

### C045
**Rime Tender** {1}{G} — Snow Creature — Human Druid 2/2
> {T}: Untap another target snow permanent.

The engine says it looks for: `snow`, `has:permanent+snow`

**P045a** — for `snow` the engine would bring:
**Sculptor of Winter** {1}{G} — Snow Creature — Elf Rogue 2/2
> {T}: Untap target snow land.

**P045b** — for `snow` the engine would bring:
**Blessing of Frost** {3}{G} — Snow Sorcery
> Distribute X +1/+1 counters among any number of creatures you control, where X is the amount of {S} spent to cast this spell. Then draw a card for each creature you control with power 4 or greater.

**P045c** — for `has:permanent+snow` the engine would bring:
**Icehide Troll** {2}{G} — Snow Creature — Troll Warrior 2/3
> {S}{S}: This creature gets +2/+0 and gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it. {S} can be paid with one mana from a snow source.)

**P045d** — for `has:permanent+snow` the engine would bring:
**Conifer Wurm** {4}{G} — Snow Creature — Wurm 4/4
> Trample
> {3}{G}: This creature gets +X/+X until end of turn, where X is the number of snow permanents you control.

---

### C046
**Hound of Griselbrand** {2}{R}{R} — Creature — Elemental Dog 2/2
> Double strike
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

The engine says it looks for: `sac-outlet`, `buff`, `minus-counters`

**P046a** — for `minus-counters` the engine would bring:
**Blur of Blades** {1}{R} — Instant
> Put a -1/-1 counter on target creature. Blur of Blades deals 2 damage to that creature's controller.

**P046b** — for `minus-counters` the engine would bring:
**Cultbrand Cinder** {4}{B/R} — Creature — Elemental Shaman 3/3
> When this creature enters, put a -1/-1 counter on target creature.

**P046c** — for `buff` the engine would bring:
**Strider Harness** {3} — Artifact — Equipment
> Equipped creature gets +1/+1 and has haste.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P046d** — for `buff` the engine would bring:
**Agatha's Soul Cauldron** {2} — Legendary Artifact
> You may spend mana as though it were mana of any color to activate abilities of creatures you control.
> Creatures you control with +1/+1 counters on them have all activated abilities of all creature cards exiled with Agatha's Soul Cauldron.
> {T}: Exile target card from a graveyard. When a creature card is exiled this way, put a +1/+1 counter on target creature you control.

**P046e** — for `sac-outlet` the engine would bring:
**Siege-Gang Commander** {3}{R}{R} — Creature — Goblin 2/2
> When this creature enters, create three 1/1 red Goblin creature tokens.
> {1}{R}, Sacrifice a Goblin: This creature deals 2 damage to any target.

**P046f** — for `sac-outlet` the engine would bring:
**Falkenrath Aristocrat** {2}{B}{R} — Creature — Vampire Noble 4/1
> Flying, haste
> Sacrifice a creature: This creature gains indestructible until end of turn. If the sacrificed creature was a Human, put a +1/+1 counter on this creature.

---

### C047
**You're Not Alone** {W} — Instant
> Target creature gets +2/+2 until end of turn. If you control three or more creatures, it gets +4/+4 until end of turn instead.

The engine says it looks for: `tokens`

**P047a** — for `tokens` the engine would bring:
**Infected Defector** {4}{W} — Creature — Phyrexian Knight 4/3
> When this creature dies, incubate 3. (Create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

**P047b** — for `tokens` the engine would bring:
**Sorin, Solemn Visitor** {2}{W}{B} — Legendary Planeswalker — Sorin
> +1: Until your next turn, creatures you control get +1/+0 and gain lifelink.
> −2: Create a 2/2 black Vampire creature token with flying.
> −6: You get an emblem with "At the beginning of each opponent's upkeep, that player sacrifices a creature of their choice."

---

### C048
**Storyteller Pixie** {3}{U} — Creature — Faerie Wizard 3/3
> Flying
> Whenever you cast an Adventure spell, draw a card.

The engine says it looks for: `adventure`

**P048a** — for `adventure` the engine would bring:
**Obyra's Attendants // Desperate Parry** {4}{U} // {1}{U} — Creature — Faerie Wizard // Instant — Adventure 3/4
> Flying // Target creature gets -4/-0 until end of turn. (Then exile this card. You may cast the creature later from exile.)

**P048b** — for `adventure` the engine would bring:
**Merfolk Secretkeeper // Venture Deeper** {U} // {U} — Creature — Merfolk Wizard // Sorcery — Adventure 0/4
>  // Target player mills four cards. (Then exile this card. You may cast the creature later from exile.)

---

### C049
**Grapeshot** {1}{R} — Sorcery
> Grapeshot deals 1 damage to any target.
> Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

The engine says it looks for: `spells`, `second-spell`

**P049a** — for `second-spell` the engine would bring:
**Fiery Conclusion** {1}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Fiery Conclusion deals 5 damage to target creature.

**P049b** — for `second-spell` the engine would bring:
**Grab the Prize** {1}{R} — Sorcery
> As an additional cost to cast this spell, discard a card.
> Draw two cards. If the discarded card wasn't a land card, Grab the Prize deals 2 damage to each opponent.

**P049c** — for `spells` the engine would bring:
**Soulfire Eruption** {6}{R}{R}{R} — Sorcery
> Choose any number of target creatures, planeswalkers, and/or players. For each of them, exile the top card of your library, then Soulfire Eruption deals damage equal to that card's mana value to that permanent or player. You may play the exiled cards until the end of your next turn.

**P049d** — for `spells` the engine would bring:
**Awaken the Sleeper** {3}{R} — Sorcery
> Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. If it's equipped, you may destroy all Equipment attached to that creature.

---

### C050
**Farideh, Devil's Chosen** {2}{U}{R} — Legendary Creature — Tiefling Warlock 3/3
> Dark One's Own Luck — Whenever you roll one or more dice, Farideh gains flying and menace until end of turn. If any of those results was 10 or higher, draw a card.

The engine says it looks for: `dice`

**P050a** — for `dice` the engine would bring:
**Arcane Investigator** {1}{U} — Creature — Elf Wizard 2/1
> Search the Room — {5}{U}: Roll a d20.
> 1—9 | Draw a card.
> 10—20 | Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

**P050b** — for `dice` the engine would bring:
**Djinni Windseer** {3}{U} — Creature — Djinn 3/3
> Flying
> When this creature enters, roll a d20.
> 1—9 | Scry 1.
> 10—19 | Scry 2.
> 20 | Scry 3.

---

### C051
**Savai Thundermane** {R}{W} — Creature — Elemental Cat 3/2
> Whenever you cycle a card, you may pay {2}. When you do, this creature deals 2 damage to target creature and you gain 2 life.

The engine says it looks for: `cycling`

**P051a** — for `cycling` the engine would bring:
**Iron Will** {W} — Instant
> Target creature gets +0/+4 until end of turn.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P051b** — for `cycling` the engine would bring:
**Treacherous Terrain** {6}{R}{G} — Sorcery
> Treacherous Terrain deals damage to each opponent equal to the number of lands that player controls.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

---

### C052
**Freejam Regent** {4}{R}{R} — Creature — Cat Dragon 4/4
> Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
> Flying
> {1}{R}: This creature gets +2/+0 until end of turn.

The engine says it looks for: `artifacts`

**P052a** — for `artifacts` the engine would bring:
**Chardalyn Dragon** {6} — Artifact Creature — Dragon 4/4
> Flying

**P052b** — for `artifacts` the engine would bring:
**Avacyn's Collar** {1} — Artifact — Equipment
> Equipped creature gets +1/+0 and has vigilance.
> Whenever equipped creature dies, if it was a Human, create a 1/1 white Spirit creature token with flying.
> Equip {2}

---

### C053
**Ambush Krotiq** {5}{G} — Creature — Insect 5/5
> Trample
> When this creature enters, return another creature you control to its owner's hand.

The engine says it looks for: `etb`

**P053a** — for `etb` the engine would bring:
**Earth Kingdom General** {3}{G} — Creature — Human Soldier Ally 2/2
> When this creature enters, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)
> Whenever you put one or more +1/+1 counters on a creature, you may gain that much life. Do this only once each turn.

**P053b** — for `etb` the engine would bring:
**Nath's Elite** {4}{G} — Creature — Elf Warrior 4/2
> All creatures able to block this creature do so.
> When this creature enters, clash with an opponent. If you win, put a +1/+1 counter on this creature. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

---

### C054
**Reverberating Summons** {1}{R} — Enchantment
> At the beginning of each combat, if you've cast two or more spells this turn, this enchantment becomes a 3/3 Monk creature with haste in addition to its other types until end of turn.
> {1}{R}, Discard your hand, Sacrifice this enchantment: Draw two cards.

The engine says it looks for: `second-spell`, `graveyard-ability`

**P054a** — for `second-spell` the engine would bring:
**Tectonic Hazard** {R} — Sorcery
> Tectonic Hazard deals 1 damage to each opponent and each creature they control.

**P054b** — for `second-spell` the engine would bring:
**Energybending** {2} — Instant — Lesson
> Lands you control gain all basic land types until end of turn.
> Draw a card.

**P054c** — for `graveyard-ability` the engine would bring:
**Squee, the Immortal** {1}{R}{R} — Legendary Creature — Goblin 2/1
> You may cast this card from your graveyard or from exile.

**P054d** — for `graveyard-ability` the engine would bring:
**Flame Jab** {R} — Sorcery
> Flame Jab deals 1 damage to any target.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

---

### C055
**Splinterfright** {2}{G} — Creature — Elemental */*
> Trample
> Splinterfright's power and toughness are each equal to the number of creature cards in your graveyard.
> At the beginning of your upkeep, mill two cards. (Put the top two cards of your library into your graveyard.)

The engine says it looks for: `graveyard`, `mill`, `discard`, `sac-outlet`

**P055a** — for `graveyard` the engine would bring:
**Cartographer's Companion** {3} — Artifact Creature — Gnome 2/1
> When this creature enters, create a Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")

**P055b** — for `graveyard` the engine would bring:
**Thrór's Map** {2} — Legendary Artifact
> When Thrór's Map enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}: Draw a card, then discard a card.

**P055c** — for `mill` the engine would bring:
**Drown in Filth** {B}{G} — Sorcery
> Choose target creature. Mill four cards, then that creature gets -1/-1 until end of turn for each land card in your graveyard.

**P055d** — for `mill` the engine would bring:
**Burrowing Razormaw** {2}{G} — Creature — Beast 4/2
> When this creature dies, mill four cards. (Put the top four cards of your library into your graveyard.)

**P055e** — for `sac-outlet` the engine would bring:
**Golgari Rotwurm** {3}{B}{G} — Creature — Zombie Wurm 5/4
> {B}, Sacrifice a creature: Target player loses 1 life.

**P055f** — for `sac-outlet` the engine would bring:
**Orochi Eggwatcher // Shidako, Broodmistress** {2}{G} — Creature — Snake Shaman // Legendary Creature — Snake Shaman 1/1
> {2}{G}, {T}: Create a 1/1 green Snake creature token. If you control ten or more creatures, flip this creature. // {G}, Sacrifice a creature: Target creature gets +3/+3 until end of turn.

---

### C056
**Rosheen Meanderer** {3}{R/G} — Legendary Creature — Giant Shaman 4/4
> {T}: Add {C}{C}{C}{C}. Spend this mana only on costs that contain {X}.

The engine says it looks for: `x-spells`

**P056a** — for `x-spells` the engine would bring:
**Rakdos's Return** {X}{B}{R} — Sorcery
> Rakdos's Return deals X damage to target opponent or planeswalker. That player or that planeswalker's controller discards X cards.

**P056b** — for `x-spells` the engine would bring:
**Crater's Claws** {X}{R} — Sorcery
> Crater's Claws deals X damage to any target.
> Ferocious — Crater's Claws deals X plus 2 damage instead if you control a creature with power 4 or greater.

---

### C057
**Graveyard Trespasser // Graveyard Glutton** {2}{B} — Creature — Human Werewolf // Creature — Werewolf 3/3
> Ward—Discard a card.
> Whenever this creature enters or attacks, exile up to one target card from a graveyard. If a creature card was exiled this way, each opponent loses 1 life and you gain 1 life.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Ward—Discard a card.
> Whenever this creature enters or attacks, exile up to two target cards from graveyards. For each creature card exiled this way, each opponent loses 1 life and you gain 1 life.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

The engine says it looks for: `day-night`, `flash`

**P057a** — for `flash` the engine would bring:
**Slaughter** {2}{B}{B} — Instant
> Buyback—Pay 4 life. (You may pay 4 life in addition to any other costs as you cast this spell. If you do, put this card into your hand as it resolves.)
> Destroy target nonblack creature. It can't be regenerated.

**P057b** — for `flash` the engine would bring:
**Invasion of Innistrad // Deluge of the Dead** {2}{B}{B} — Battle — Siege // Enchantment
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> Flash
> When this Siege enters, target creature an opponent controls gets -13/-13 until end of turn. // When this enchantment enters, create two 2/2 black Zombie creature tokens.
> {2}{B}: Exile target card from a graveyard. If it was a creature card, create a 2/2 black Zombie creature token.

**P057c** — for `day-night` the engine would bring:
**Shady Traveler // Stalking Predator** {2}{B} — Creature — Human Werewolf // Creature — Werewolf 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Menace (This creature can't be blocked except by two or more creatures.)
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P057d** — for `day-night` the engine would bring:
**Baneblade Scoundrel // Baneclaw Marauder** {3}{B} — Creature — Human Rogue Werewolf // Creature — Werewolf 4/3
> Whenever this creature becomes blocked, each creature blocking it gets -1/-1 until end of turn.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever this creature becomes blocked, each creature blocking it gets -1/-1 until end of turn.
> Whenever a creature blocking this creature dies, that creature's controller loses 1 life.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

---

### C058
**Rivaz of the Claw** {1}{B}{R} — Legendary Creature — Lizard Warlock 3/3
> Menace
> {T}: Add two mana in any combination of colors. Spend this mana only to cast Dragon creature spells.
> Once during each of your turns, you may cast a Dragon creature spell from your graveyard.
> Whenever you cast a Dragon creature spell from your graveyard, it gains "When this creature dies, exile it."

The engine says it looks for: `has:dragon`, `discard`, `mill`

**P058a** — for `has:dragon` the engine would bring:
**Thrakkus the Butcher** {3}{R}{G} — Legendary Creature — Dragon Peasant 3/4
> Trample
> Whenever Thrakkus attacks, double the power of each Dragon you control until end of turn.

**P058b** — for `has:dragon` the engine would bring:
**Preyseizer Dragon** {4}{R}{R} — Creature — Dragon 4/4
> Flying
> Devour 2 (As this creature enters, you may sacrifice any number of creatures. It enters with twice that many +1/+1 counters on it.)
> Whenever this creature attacks, it deals damage to any target equal to the number of +1/+1 counters on this creature.

**P058c** — for `mill` the engine would bring:
**Primal Witchstalker** {1}{B}{G} — Creature — Wolf 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill four cards. When you do, return target land card from your graveyard to the battlefield tapped. (To mill four cards, put the top four cards of your library into your graveyard.)

**P058d** — for `mill` the engine would bring:
**Returned Reveler** {1}{B} — Creature — Zombie Satyr 1/3
> When this creature dies, each player mills three cards.

**P058e** — for `discard` the engine would bring:
**Scarlet Spider, Kaine** {B}{R} — Legendary Creature — Spider Human Hero 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When Scarlet Spider enters, you may discard a card. If you do, put a +1/+1 counter on him.
> Mayhem {B/R} (You may cast this card from your graveyard for {B/R} if you discarded it this turn. Timing rules still apply.)

**P058f** — for `discard` the engine would bring:
**Zombie Infestation** {1}{B} — Enchantment
> Discard two cards: Create a 2/2 black Zombie creature token.

---

### C059
**Word of Seizing** {3}{R}{R} — Instant
> Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
> Untap target permanent and gain control of it until end of turn. It gains haste until end of turn.

The engine says it looks for: `sac-outlet`

**P059a** — for `sac-outlet` the engine would bring:
**Fodder Cannon** {4} — Artifact
> {4}, {T}, Sacrifice a creature: This artifact deals 4 damage to target creature.

**P059b** — for `sac-outlet` the engine would bring:
**Gorger Wurm** {3}{R}{G} — Creature — Wurm 5/5
> Devour 1 (As this creature enters, you may sacrifice any number of creatures. It enters with that many +1/+1 counters on it.)

---

### C060
**Thieving Varmint** {1}{B} — Creature — Varmint 2/1
> Deathtouch, lifelink
> {T}, Pay 1 life: Add two mana of any one color. Spend this mana only to cast spells you don't own.

The engine says it looks for: `steal`

**P060a** — for `steal` the engine would bring:
**Enslave** {4}{B}{B} — Enchantment — Aura
> Enchant creature
> You control enchanted creature.
> At the beginning of your upkeep, enchanted creature deals 1 damage to its owner.

**P060b** — for `steal` the engine would bring:
**Sliver Overlord** {W}{U}{B}{R}{G} — Legendary Creature — Sliver Mutant 7/7
> {3}: Search your library for a Sliver card, reveal that card, put it into your hand, then shuffle.
> {3}: Gain control of target Sliver. (This effect lasts indefinitely.)

---

### C061
**Young Necromancer** {4}{B} — Creature — Human Warlock 2/3
> When this creature enters, you may exile two cards from your graveyard. When you do, return target creature card from your graveyard to the battlefield.

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:creature+mv>=5`

**P061a** — for `mill` the engine would bring:
**Ashiok, Dream Render** {1}{U/B}{U/B} — Legendary Planeswalker — Ashiok
> Spells and abilities your opponents control can't cause their controller to search their library.
> −1: Target player mills four cards. Then exile each opponent's graveyard.

**P061b** — for `mill` the engine would bring:
**Sinister Starfish** {1}{B} — Creature — Starfish 0/3
> {T}: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P061c** — for `discard` the engine would bring:
**Stromkirk Condemned** {B}{B} — Creature — Vampire Horror 2/2
> Discard a card: Vampires you control get +1/+1 until end of turn. Activate only once each turn.

**P061d** — for `discard` the engine would bring:
**Whispering Madness** {2}{U}{B} — Sorcery
> Each player discards their hand, then draws cards equal to the greatest number of cards a player discarded this way.
> Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

**P061e** — for `has:creature+mv>=5` the engine would bring:
**Hive Mind Coprocessor** {4}{B} — Artifact Creature — Borg 4/4
> Artifact creatures you control have "Whenever this creature deals combat damage to a player, you may pay 1 life. If you do, draw a card."

**P061f** — for `has:creature+mv>=5` the engine would bring:
**Cat-Gator** {6}{B} — Creature — Fish Crocodile 3/2
> Lifelink
> When this creature enters, it deals damage equal to the number of Swamps you control to any target.

---

### C062
**Woodripper** {3}{G}{G} — Creature — Beast 4/6
> Fading 3 (This creature enters with three fade counters on it. At the beginning of your upkeep, remove a fade counter from it. If you can't, sacrifice it.)
> {1}, Remove a fade counter from this creature: Destroy target artifact.

The engine says it looks for: `proliferate`

**P062a** — for `proliferate` the engine would bring:
**Merfolk Skydiver** {G}{U} — Creature — Merfolk Mutant 1/1
> Flying
> When this creature enters, put a +1/+1 counter on target creature you control.
> {3}{G}{U}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P062b** — for `proliferate` the engine would bring:
**Thirsting Roots** {G} — Sorcery
> Choose one —
> • Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> • Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C063
**Soulcoil Viper** {2}{B} — Creature — Snake 2/3
> {B}, {T}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield with a finality counter on it. Activate only as a sorcery. (If a creature with a finality counter on it would die, exile it instead.)

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:creature+mv>=5`

**P063a** — for `has:creature+mv>=5` the engine would bring:
**Selenia, the Cursed Heart** {4}{W}{B} — Legendary Creature — Angel Warrior 2/5
> Flying, lifelink
> If you would gain life, you gain twice that much life instead.
> When Selenia dies, create a legendary black Aura Curse enchantment token named Selenia's Curse attached to target opponent. The token has enchant player and "If enchanted player would lose life, they lose twice that much life instead."

**P063b** — for `has:creature+mv>=5` the engine would bring:
**Fire Nation Sentinels** {3}{B}{B} — Creature — Human Soldier 4/4
> Whenever a nontoken creature an opponent controls dies, put a +1/+1 counter on each creature you control.

**P063c** — for `mill` the engine would bring:
**Flitting Guerrilla** {2}{B} — Creature — Faerie Rogue 2/2
> Flying
> When this creature dies, each player mills two cards. Then you may exile this card. When you do, put target creature or battle card from your graveyard on top of your library. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

**P063d** — for `mill` the engine would bring:
**Kagha, Shadow Archdruid** {2}{B}{G} — Legendary Creature — Elf Druid 1/4
> Whenever Kagha attacks, it gains deathtouch until end of turn. Mill two cards. (Put the top two cards of your library into your graveyard.)
> Once during each of your turns, you may play a land or cast a permanent spell from among cards in your graveyard that were put there from your library this turn.

**P063e** — for `discard` the engine would bring:
**Hazoret's Monument** {3} — Legendary Artifact
> Red creature spells you cast cost {1} less to cast.
> Whenever you cast a creature spell, you may discard a card. If you do, draw a card.

**P063f** — for `discard` the engine would bring:
**The Deck of Many Things** {5} — Legendary Artifact
> {2}, {T}: Roll a d20 and subtract the number of cards in your hand. If the result is 0 or less, discard your hand.
> 1—9 | Return a card at random from your graveyard to your hand.
> 10—19 | Draw two cards.
> 20 | Put a creature card from any graveyard onto the battlefield under your control. When that creature dies, its owner loses the game.

---

### C064
**Skullsnatcher** {1}{B} — Creature — Rat Ninja 2/1
> Ninjutsu {B} ({B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, exile up to two target cards from that player's graveyard.

The engine says it looks for: `evasion-granting`, `evasion`, `fliers`, `has:creature+etb`

**P064a** — for `evasion-granting` the engine would bring:
**Kitesail** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has flying.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P064b** — for `evasion-granting` the engine would bring:
**Inkling Mascot** {W}{B} — Creature — Inkling Cat 2/2
> Repartee — Whenever you cast an instant or sorcery spell that targets a creature, this creature gains flying until end of turn. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P064c** — for `fliers` the engine would bring:
**Voidwing Hybrid** {U}{B} — Creature — Phyrexian Bat 2/1
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When you proliferate, return this card from your graveyard to your hand.

**P064d** — for `fliers` the engine would bring:
**Necromancer's Familiar** {3}{B} — Creature — Bird Spirit 3/1
> Flying
> Hellbent — This creature has lifelink as long as you have no cards in hand.
> {B}, Discard a card: This creature gains indestructible until end of turn. Tap it.

**P064e** — for `evasion` the engine would bring:
**Pale Rider of Trostad** {1}{B} — Creature — Spirit 3/3
> Skulk (This creature can't be blocked by creatures with greater power.)
> When this creature enters, discard a card.

**P064f** — for `evasion` the engine would bring:
**Blood-Toll Harpy** {2}{B} — Creature — Harpy 2/1
> Flying
> When this creature enters, each player loses 1 life.

---

### C065
**Scurry Oak** {2}{G} — Creature — Treefolk 1/2
> Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
> Whenever one or more +1/+1 counters are put on this creature, you may create a 1/1 green Squirrel creature token.

The engine says it looks for: `counter-giver`, `proliferate`

**P065a** — for `proliferate` the engine would bring:
**Carnivorous Canopy** {2}{G} — Sorcery
> Destroy target artifact, enchantment, or creature with flying. If that permanent's mana value was 3 or less, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P065b** — for `proliferate` the engine would bring:
**Tainted Observer** {1}{G}{U} — Creature — Phyrexian Bird 2/3
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> Whenever another creature you control enters, you may pay {2}. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P065c** — for `counter-giver` the engine would bring:
**Shrewd Storyteller** {1}{G}{W} — Creature — Human Survivor 3/3
> Survival — At the beginning of your second main phase, if this creature is tapped, put a +1/+1 counter on target creature.

**P065d** — for `counter-giver` the engine would bring:
**Expanding Ooze** {1}{B}{G} — Creature — Ooze 3/3
> {B}{G}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
> Whenever this creature attacks, put a +1/+1 counter on target modified creature you control. (Equipment, Auras you control, and counters are modifications.)

---

### C066
**Contagion Clasp** {2} — Artifact
> When this artifact enters, put a -1/-1 counter on target creature.
> {4}, {T}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `minus-counters`, `poison`, `has:card+counters|poison|oil|minus-counters|charge-counters|energy|planeswalker|saga`

**P066a** — for `minus-counters` the engine would bring:
**Instill Infection** {3}{B} — Instant
> Put a -1/-1 counter on target creature.
> Draw a card.

**P066b** — for `minus-counters` the engine would bring:
**Gnarlbark Elm** {2}{B} — Creature — Treefolk Warlock 3/4
> This creature enters with two -1/-1 counters on it.
> {2}{B}, Remove two counters from this creature: Target creature gets -2/-2 until end of turn. Activate only as a sorcery.

**P066c** — for `has:card+counters|poison|oil|minus-counters|charge-counters|energy|planeswalker|saga` the engine would bring:
**Iron Bully** {3} — Artifact Creature — Golem 1/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, put a +1/+1 counter on target creature.

**P066d** — for `has:card+counters|poison|oil|minus-counters|charge-counters|energy|planeswalker|saga` the engine would bring:
**Sekki, Seasons' Guide** {5}{G}{G}{G} — Legendary Creature — Spirit 0/0
> Sekki enters with eight +1/+1 counters on it.
> If damage would be dealt to Sekki, prevent that damage, remove that many +1/+1 counters from Sekki, and create that many 1/1 colorless Spirit creature tokens.
> Sacrifice eight Spirits: Return this card from your graveyard to the battlefield.

**P066e** — for `poison` the engine would bring:
**Tine Shrike** {3}{W} — Creature — Phyrexian Bird 2/1
> Flying
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P066f** — for `poison` the engine would bring:
**Cystbearer** {2}{G} — Creature — Phyrexian Beast 2/3
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

---

### C067
**Mairsil, the Pretender** {1}{U}{B}{R} — Legendary Creature — Human Wizard 4/4
> When Mairsil enters, you may exile an artifact or creature card from your hand or graveyard and put a cage counter on it.
> Mairsil has all activated abilities of all cards you own in exile with cage counters on them. You may activate each of those abilities only once each turn.

The engine says it looks for: `activated-ability`, `has:artifact+activated-ability`, `discard`, `mill`, `fixing`

**P067a** — for `fixing` the engine would bring:
**Kessig Naturalist // Lord of the Ulvenwald** {R}{G} — Creature — Human Werewolf // Creature — Werewolf 2/2
> Whenever this creature attacks, add {R} or {G}. Until end of turn, you don't lose this mana as steps and phases end.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Other Wolves and Werewolves you control get +1/+1.
> Whenever this creature attacks, add {R} or {G}. Until end of turn, you don't lose this mana as steps and phases end.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P067b** — for `fixing` the engine would bring:
**Infernal Rebirth** {3}{B} — Instant
> Return one or two target creature cards from your graveyard to your hand.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P067c** — for `mill` the engine would bring:
**Waterlogged Hulk // Watertight Gondola** {U} — Artifact // Artifact — Vehicle
> {T}: Mill a card. (Put the top card of your library into your graveyard.)
> Craft with Island {3}{U} ({3}{U}, Exile this artifact, Exile an Island you control or an Island card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Vigilance
> Descend 8 — This Vehicle can't be blocked as long as there are eight or more permanent cards in your graveyard.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P067d** — for `mill` the engine would bring:
**Broodspinner** {B}{G} — Creature — Spider 2/3
> Reach
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> {4}{B}{G}, {T}, Sacrifice this creature: Create a number of 1/1 black and green Insect creature tokens with flying equal to the number of card types among cards in your graveyard.

**P067e** — for `has:artifact+activated-ability` the engine would bring:
**Walking Atlas** {2} — Artifact Creature — Construct 1/1
> {T}: You may put a land card from your hand onto the battlefield.

**P067f** — for `has:artifact+activated-ability` the engine would bring:
**Camera Launcher** {3} — Artifact Creature — Construct 2/2
> Exhaust — {3}: Put a +1/+1 counter on this creature. Create a 1/1 colorless Thopter artifact creature token with flying. (Activate each exhaust ability only once.)

---

### C068
**Radiant Kavu** {R}{G}{W} — Creature — Kavu 3/3
> {R}{G}{W}: Prevent all combat damage blue creatures and black creatures would deal this turn.

The engine says it looks for: `fixing`

**P068a** — for `fixing` the engine would bring:
**Summon: Fenrir** {2}{G} — Enchantment Creature — Saga Wolf 3/2
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Crescent Fang — Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> II — Heavenward Howl — When you next cast a creature spell this turn, that creature enters with an additional +1/+1 counter on it.
> III — Ecliptic Growl — Draw a card if you control the creature with the greatest power or tied for the greatest power.

**P068b** — for `fixing` the engine would bring:
**Environmental Scientist** {1}{G} — Creature — Human Druid 2/2
> When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

---

### C069
**Arm with Aether** {2}{U} — Sorcery
> Until end of turn, creatures you control gain "Whenever this creature deals damage to an opponent, you may return target creature that player controls to its owner's hand."

The engine says it looks for: `fliers`

**P069a** — for `fliers` the engine would bring:
**Aven Wind Mage** {2}{U} — Creature — Bird Wizard 2/2
> Flying
> Whenever you cast an instant or sorcery spell, this creature gets +1/+1 until end of turn.

**P069b** — for `fliers` the engine would bring:
**River Hoopoe** {G}{U} — Creature — Bird 1/3
> Flying
> {3}{G}{U}: You gain 2 life and draw a card.

---

### C070
**Accorder's Shield** {0} — Artifact — Equipment
> Equipped creature gets +0/+3 and has vigilance. (Attacking doesn't cause it to tap.)
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

The engine says it looks for: `equipment`

**P070a** — for `equipment` the engine would bring:
**Leonin Bola** {1} — Artifact — Equipment
> Equipped creature has "{T}, Unattach Leonin Bola: Tap target creature."
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P070b** — for `equipment` the engine would bring:
**Spare Dagger** {1} — Artifact — Equipment
> Equipped creature gets +1/+0 and has "Whenever this creature attacks, you may sacrifice Spare Dagger. When you do, this creature deals 1 damage to any target."
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)
