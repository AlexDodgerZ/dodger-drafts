# Pairing audit cycle-021b, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-021b/A3.txt.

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
**Avatar of Will** {6}{U}{U} — Creature — Avatar 5/6
> If an opponent has no cards in hand, this spell costs {6} less to cast.
> Flying

The engine says it looks for: `opp-discard`, `discard`

**P001a** — for `opp-discard` the engine would bring:
**Nicol Bolas, the Ravager // Nicol Bolas, the Arisen** {1}{U}{B}{R} — Legendary Creature — Elder Dragon // Legendary Planeswalker — Bolas 4/4
> Flying
> When Nicol Bolas enters, each opponent discards a card.
> {4}{U}{B}{R}: Exile Nicol Bolas, then return him to the battlefield transformed under his owner's control. Activate only as a sorcery. // +2: Draw two cards.
> −3: Nicol Bolas deals 10 damage to target creature or planeswalker.
> −4: Put target creature or planeswalker card from a graveyard onto the battlefield under your control.
> −12: Exile all but the bottom card of target player's library.

**P001b** — for `opp-discard` the engine would bring:
**Disinformation Campaign** {1}{U}{B} — Enchantment
> When this enchantment enters, you draw a card and each opponent discards a card.
> Whenever you surveil, return this enchantment to its owner's hand.

**P001c** — for `discard` the engine would bring:
**Mary Read and Anne Bonny** {1}{U}{R} — Legendary Creature — Human Assassin Pirate 3/3
> Haste
> {T}: Draw a card, then discard a card.
> Whenever you discard an Island, Pirate, or Vehicle card, create a tapped Treasure token.

**P001d** — for `discard` the engine would bring:
**Iceman and Firestar** {2}{U/R}{U/R} — Legendary Creature — Mutant Hero 3/3
> Flying
> Whenever you cast a blue spell, tap up to one target creature.
> Whenever you cast a red spell, you may discard a card. If you do, draw a card.

---

### C002
**Viscera Dragger** {3}{B} — Creature — Zombie Ogre Warrior 3/3
> Cycling {2} ({2}, Discard this card: Draw a card.)
> Unearth {1}{B} ({1}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

The engine says it looks for: `discard`, `mill`

**P002a** — for `discard` the engine would bring:
**Rakdos Guildmage** {B/R}{B/R} — Creature — Zombie Shaman 2/2
> ({B/R} can be paid with either {B} or {R}.)
> {3}{B}, Discard a card: Target creature gets -2/-2 until end of turn.
> {3}{R}: Create a 2/1 red Goblin creature token with haste. Exile it at the beginning of the next end step.

**P002b** — for `discard` the engine would bring:
**Jalum Tome** {3} — Artifact — Book
> {2}, {T}: Draw a card, then discard a card.

**P002c** — for `mill` the engine would bring:
**Breaking // Entering** {U}{B} // {4}{B}{R} — Sorcery // Sorcery
> Target player mills eight cards.
> Fuse (You may cast one or both halves of this card from your hand.) // Put a creature card from a graveyard onto the battlefield under your control. It gains haste until end of turn.
> Fuse (You may cast one or both halves of this card from your hand.)

**P002d** — for `mill` the engine would bring:
**Scarblade Scout** {1}{B} — Creature — Elf Scout 2/2
> Lifelink
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)

---

### C003
**Grim Reaper's Sprint** {4}{R} — Enchantment — Aura
> Morbid — This spell costs {3} less to cast if a creature died this turn.
> Enchant creature
> When this Aura enters, untap each creature you control. If it's your main phase, there is an additional combat phase after this phase.
> Enchanted creature gets +2/+2 and has haste.

The engine says it looks for: `sac-outlet`, `attack-trigger`

**P003a** — for `attack-trigger` the engine would bring:
**Rubblebelt Rioters** {1}{R}{G} — Creature — Human Berserker 0/4
> Haste
> Whenever this creature attacks, it gets +X/+0 until end of turn, where X is the greatest power among creatures you control.

**P003b** — for `attack-trigger` the engine would bring:
**Qo'noS Quartermaster** {1}{R} — Creature — Klingon Warrior 2/2
> Menace
> Whenever this creature attacks, add one mana of any color. Until end of turn, you don't lose this mana as steps and phases end.

**P003c** — for `sac-outlet` the engine would bring:
**Relic Vial** {3} — Artifact
> {2}, {T}, Sacrifice a creature: Draw a card.
> As long as you control a Cleric, this artifact has "Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life."

**P003d** — for `sac-outlet` the engine would bring:
**Slaughter-Priest of Mogis** {B}{R} — Creature — Minotaur Shaman 2/2
> Whenever you sacrifice a permanent, this creature gets +2/+0 until end of turn.
> {2}, Sacrifice another creature or an enchantment: This creature gains first strike until end of turn.

---

### C004
**Syndicate Heavy** {2}{W/B}{W/B} — Creature — Giant Rogue 4/4
> Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)
> At the beginning of each end step, if you gained 4 or more life this turn, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

The engine says it looks for: `lifegain`, `has:card+mv<=2`

**P004a** — for `lifegain` the engine would bring:
**Gnawing Zombie** {1}{B} — Creature — Zombie 1/3
> {1}{B}, Sacrifice a creature: Target player loses 1 life and you gain 1 life.

**P004b** — for `lifegain` the engine would bring:
**Dawnbringer Cleric** {1}{W} — Creature — Human Cleric 1/3
> When this creature enters, choose one —
> • Cure Wounds — You gain 2 life.
> • Dispel Magic — Destroy target enchantment.
> • Gentle Repose — Exile target card from a graveyard.

**P004c** — for `has:card+mv<=2` the engine would bring:
**Battlefield Promotion** {1}{W} — Instant
> Put a +1/+1 counter on target creature. That creature gains first strike until end of turn. You gain 2 life. (A creature with first strike deals combat damage before creatures without first strike.)

**P004d** — for `has:card+mv<=2` the engine would bring:
**Thraben Heretic** {1}{W} — Creature — Human Wizard 2/2
> {T}: Exile target creature card from a graveyard.

---

### C005
**Behemoth of Vault 0** {6} — Artifact Creature — Robot 6/6
> Trample
> When this creature enters, you get {E}{E}{E}{E} (four energy counters).
> When this creature dies, you may pay an amount of {E} equal to target nonland permanent's mana value. When you do, destroy that permanent.

The engine says it looks for: `sac-outlet`, `energy`

**P005a** — for `energy` the engine would bring:
**Voltaic Brawler** {R}{G} — Creature — Human Warrior 3/2
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}. If you do, it gets +1/+1 and gains trample until end of turn.

**P005b** — for `energy` the engine would bring:
**Razorfield Ripper** {2}{W} — Artifact Creature — Equipment Rhino 3/3
> Whenever this creature or equipped creature attacks, you get {E} (an energy counter), then it gets +X/+X until end of turn, where X is the amount of {E} you have.
> Reconfigure—Pay {2} or {E}{E}{E}. (Pay {2} or {E}{E}{E}: Attach to target creature you control; or unattach from a creature. Reconfigure only as a sorcery. While attached, this isn't a creature.)

**P005c** — for `sac-outlet` the engine would bring:
**Dreadmobile** {2}{B} — Artifact — Vehicle 3/3
> Menace
> {1}, Sacrifice another artifact or creature: Put a +1/+1 counter on this Vehicle.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P005d** — for `sac-outlet` the engine would bring:
**Skirsdag Cultist** {2}{R}{R} — Creature — Human Shaman 2/2
> {R}, {T}, Sacrifice a creature: This creature deals 2 damage to any target.

---

### C006
**Insidious Roots** {B}{G} — Enchantment
> Creature tokens you control have "{T}: Add one mana of any color."
> Whenever one or more creature cards leave your graveyard, create a 0/1 green Plant creature token, then put a +1/+1 counter on each Plant you control.

The engine says it looks for: `tokens`, `reanimation`, `mill`, `recursion`, `graveyard-exile`, `has:creature+graveyard-ability`

**P006a** — for `graveyard-exile` the engine would bring:
**Murderous Cut** {4}{B} — Instant
> Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
> Destroy target creature.

**P006b** — for `graveyard-exile` the engine would bring:
**Ongoing Investigation** {1}{U} — Enchantment
> Whenever one or more creatures you control deal combat damage to a player, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> {1}{G}, Exile a creature card from your graveyard: Investigate. You gain 2 life.

**P006c** — for `recursion` the engine would bring:
**Live or Die** {3}{B}{B} — Instant
> Choose one —
> • Return target creature card from your graveyard to the battlefield.
> • Destroy target creature.

**P006d** — for `recursion` the engine would bring:
**Kami of Empty Graves** {3}{B} — Creature — Spirit 4/1
> Soulshift 3 (When this creature dies, you may return target Spirit card with mana value 3 or less from your graveyard to your hand.)

**P006e** — for `mill` the engine would bring:
**Eyeblight Cullers** {4}{B} — Creature — Elf Warrior 3/3
> When this creature dies, create three 1/1 green Elf Warrior creature tokens, then mill three cards. (Put the top three cards of your library into your graveyard.)

**P006f** — for `mill` the engine would bring:
**Awaken the Honored Dead** {B}{G}{U} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Destroy target nonland permanent.
> II — Mill three cards.
> III — You may discard a card. When you do, return target creature or land card from your graveyard to your hand.

---

### C007
**Justice, Vance Astrovik** {2}{U} — Legendary Creature — Mutant Hero 2/2
> Flying
> When Justice enters, return up to one target nonland, nontoken permanent to its owner's hand.
> Whenever another nonland permanent you control is returned to its owner's hand, put a +1/+1 counter on Justice.

The engine says it looks for: `has:permanent+etb`, `blink`

**P007a** — for `blink` the engine would bring:
**Marsh Crocodile** {2}{U}{B} — Creature — Crocodile 4/4
> When this creature enters, return a blue or black creature you control to its owner's hand.
> When this creature enters, each player discards a card.

**P007b** — for `blink` the engine would bring:
**Mistblade Shinobi** {2}{U} — Creature — Human Ninja 1/1
> Ninjutsu {U} ({U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, you may return target creature that player controls to its owner's hand.

**P007c** — for `has:permanent+etb` the engine would bring:
**Immard, the Stormcleaver** {1}{U}{R}{W} — Legendary Creature — Human Soldier 4/4
> Whenever Immard, the Stormcleaver enters or attacks, put a charge counter on it or remove one from it. When you remove a counter this way, choose one —
> • Immard deals 4 damage to any target.
> • Immard gains lifelink and indestructible until end of turn.

**P007d** — for `has:permanent+etb` the engine would bring:
**Pilgrim's Eye** {3} — Artifact Creature — Thopter 1/1
> Flying
> When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

---

### C008
**Heartwood Crafter // Soul Tether** {G} // {2}{R/G} — Creature — Elf Artificer // Sorcery 1/1
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> {T}: Add {C}. This mana can't be spent to cast spells from your hand. // Create a Heartwood token. (It's a red and green artifact with "{T}: Add {R} or {G}.")

The engine says it looks for: `cast-from-exile`, `graveyard-ability`, `mana-sink`

**P008a** — for `cast-from-exile` the engine would bring:
**Syr Carah, the Bold** {3}{R}{R} — Legendary Creature — Human Knight 3/3
> Whenever Syr Carah or an instant or sorcery spell you control deals damage to a player, exile the top card of your library. You may play that card this turn.
> {T}: Syr Carah deals 1 damage to any target.

**P008b** — for `cast-from-exile` the engine would bring:
**Parapet Thrasher** {2}{R}{R} — Creature — Dragon 4/3
> Flying
> Whenever one or more Dragons you control deal combat damage to an opponent, choose one that hasn't been chosen this turn —
> • Destroy target artifact that opponent controls.
> • This creature deals 4 damage to each other opponent.
> • Exile the top card of your library. You may play it this turn.

**P008c** — for `graveyard-ability` the engine would bring:
**Electro's Bolt** {2}{R} — Sorcery
> Electro's Bolt deals 4 damage to target creature.
> Mayhem {1}{R} (You may cast this card from your graveyard for {1}{R} if you discarded it this turn. Timing rules still apply.)

**P008d** — for `graveyard-ability` the engine would bring:
**Sagu Pummeler** {3}{G} — Creature — Beast 4/4
> Reach
> Renew — {4}{G}, Exile this card from your graveyard: Put two +1/+1 counters and a reach counter on target creature. Activate only as a sorcery.

**P008e** — for `mana-sink` the engine would bring:
**Crimson Muckwader** {1}{R} — Creature — Lizard 2/1
> This creature gets +1/+1 as long as you control a Swamp.
> {2}{B}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

**P008f** — for `mana-sink` the engine would bring:
**Thrill of Possibility** {1}{R} — Instant
> As an additional cost to cast this spell, discard a card.
> Draw two cards.

---

### C009
**Frodo, Determined Hero** {1}{W} — Legendary Creature — Halfling Warrior 2/2
> Whenever Frodo enters or attacks, you may attach target Equipment you control with mana value 2 or 3 to Frodo.
> During your turn, prevent all damage that would be dealt to Frodo.

The engine says it looks for: `equipment`

**P009a** — for `equipment` the engine would bring:
**Haunted Cloak** {3} — Artifact — Equipment
> Equipped creature has vigilance, trample, and haste.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P009b** — for `equipment` the engine would bring:
**Leonin Scimitar** {1} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C010
**Relentless Skaabs** {3}{U}{U} — Creature — Zombie 4/4
> As an additional cost to cast this spell, exile a creature card from your graveyard.
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

The engine says it looks for: `graveyard`, `sac-outlet`, `mill`, `discard`

**P010a** — for `discard` the engine would bring:
**Failed Inspection** {2}{U}{U} — Instant
> Counter target spell. Draw a card, then discard a card.

**P010b** — for `discard` the engine would bring:
**Lumengrid Augur** {3}{U} — Creature — Vedalken Wizard 2/2
> {1}, {T}: Target player draws a card, then discards a card. If that player discards an artifact card this way, untap this creature.

**P010c** — for `mill` the engine would bring:
**Wail of the Forgotten** {U}{B} — Sorcery
> Descend 8 — Choose one. If there are eight or more permanent cards in your graveyard as you cast this spell, choose one or more instead.
> • Return target nonland permanent to its owner's hand.
> • Target opponent discards a card.
> • Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

**P010d** — for `mill` the engine would bring:
**Master's Councillors** {1}{U} — Creature — Human Advisor 1/3
> Vigilance
> This creature gets +2/+0 for each graveyard with seven or more cards in it.
> Whenever you draw your second card each turn, target player mills three cards. (They put the top three cards of their library into their graveyard.)

**P010e** — for `sac-outlet` the engine would bring:
**Scarecrone** {3} — Artifact Creature — Scarecrow 1/2
> {1}, Sacrifice a Scarecrow: Draw a card.
> {4}, {T}: Return target artifact creature card from your graveyard to the battlefield.

**P010f** — for `sac-outlet` the engine would bring:
**Ravenous Amulet** {2} — Artifact
> {1}, {T}, Sacrifice a creature: Draw a card and put a soul counter on this artifact. Activate only as a sorcery.
> {4}, {T}, Sacrifice this artifact: Each opponent loses life equal to the number of soul counters on this artifact.

---

### C011
**Lorehold Apprentice** {R}{W} — Creature — Human Cleric 2/2
> Magecraft — Whenever you cast or copy an instant or sorcery spell, until end of turn, Spirit creatures you control gain "{T}: This creature deals 1 damage to each opponent."

The engine says it looks for: `tribe-spirit`, `spells`

**P011a** — for `spells` the engine would bring:
**Desperate Stand** {R}{W} — Sorcery
> Strive — This spell costs {R}{W} more to cast for each target beyond the first.
> Any number of target creatures each get +2/+0 and gain first strike and vigilance until end of turn.

**P011b** — for `spells` the engine would bring:
**Incendiary Command** {3}{R}{R} — Sorcery
> Choose two —
> • Incendiary Command deals 4 damage to target player or planeswalker.
> • Incendiary Command deals 2 damage to each creature.
> • Destroy target nonbasic land.
> • Each player discards all the cards in their hand, then draws that many cards.

**P011c** — for `tribe-spirit` the engine would bring:
**Azorius Herald** {2}{W} — Creature — Spirit 2/1
> This creature can't be blocked.
> When this creature enters, you gain 4 life.
> When this creature enters, sacrifice it unless {U} was spent to cast it.

**P011d** — for `tribe-spirit` the engine would bring:
**War-Spike Changeling** {3}{R} — Creature — Shapeshifter 3/3
> Changeling (This card is every creature type.)
> {R}: This creature gains first strike until end of turn.

---

### C012
**Regna, the Redeemer** {5}{W} — Legendary Creature — Angel 4/4
> Partner with Krav, the Unredeemed (When this creature enters, target player may put Krav into their hand from their library, then shuffle.)
> Flying
> At the beginning of each end step, if your team gained life this turn, create two 1/1 white Warrior creature tokens.

The engine says it looks for: `lifegain`, `card:Krav,_the_Unredeemed`

**P012a** — for `lifegain` the engine would bring:
**Operations Officer** {3}{W} — Creature — Human Officer 2/2
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> When this creature enters, draw a card.
> Whenever this creature attacks, put a +1/+1 counter on it.

**P012b** — for `lifegain` the engine would bring:
**Sanguine Savior** {1}{W}{B} — Creature — Vampire Cleric 2/1
> Flying, lifelink
> Disguise {W/B}{W/B} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
> When this creature is turned face up, another target creature you control gains lifelink until end of turn.

**P012c** — for `card:Krav,_the_Unredeemed` the engine would bring:
**Krav, the Unredeemed** {4}{B} — Legendary Creature — Demon 3/3
> Partner with Regna, the Redeemer (When this creature enters, target player may put Regna into their hand from their library, then shuffle.)
> {B}, Sacrifice X creatures: Target player draws X cards and gains X life. Put X +1/+1 counters on Krav.

---

### C013
**Echo Inspector** {3}{U} — Creature — Bird Rogue 2/3
> Flying
> When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

The engine says it looks for: `graveyard-ability`

**P013a** — for `graveyard-ability` the engine would bring:
**Mystic Retrieval** {3}{U} — Sorcery
> Return target instant or sorcery card from your graveyard to your hand.
> Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P013b** — for `graveyard-ability` the engine would bring:
**Commit // Memory** {3}{U} // {4}{U}{U} — Instant // Sorcery
> Put target spell or nonland permanent into its owner's library second from the top. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Each player shuffles their hand and graveyard into their library, then draws seven cards.

---

### C014
**Faerie Bladecrafter** {2}{B} — Creature — Faerie Rogue 2/2
> Flying
> Whenever one or more Faeries you control deal combat damage to a player, put a +1/+1 counter on this creature.
> When this creature dies, each opponent loses X life and you gain X life, where X is its power.

The engine says it looks for: `tribe-faerie`, `sac-outlet`

**P014a** — for `tribe-faerie` the engine would bring:
**Likeness Looter** {U}{B} — Creature — Faerie Shapeshifter 1/1
> Flying
> {T}: Draw a card, then discard a card.
> {X}: This creature becomes a copy of target creature card in your graveyard with mana value X, except it has flying and this ability. Activate only as a sorcery.

**P014b** — for `tribe-faerie` the engine would bring:
**Marsh Flitter** {3}{B} — Creature — Faerie Rogue 1/1
> Flying
> When this creature enters, create two 1/1 black Goblin Rogue creature tokens.
> Sacrifice a Goblin: This creature has base power and toughness 3/3 until end of turn.

**P014c** — for `sac-outlet` the engine would bring:
**Attrition** {1}{B}{B} — Enchantment
> {B}, Sacrifice a creature: Destroy target nonblack creature.

**P014d** — for `sac-outlet` the engine would bring:
**Ruthless Knave** {2}{B} — Creature — Orc Pirate 3/2
> {2}{B}, Sacrifice a creature: Create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")
> Sacrifice three Treasures: Draw a card.

---

### C015
**Deathknell Berserker** {1}{B} — Creature — Elf Berserker 2/2
> When this creature dies, if its power was 3 or greater, create a 2/2 black Zombie Berserker creature token.

The engine says it looks for: `sac-outlet`, `buff`

**P015a** — for `buff` the engine would bring:
**Chitinous Cloak** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has menace. (It can't be blocked except by two or more creatures.)
> Equip {3}

**P015b** — for `buff` the engine would bring:
**Destined // Lead** {1}{B} // {3}{G} — Instant // Sorcery
> Target creature gets +1/+0 and gains indestructible until end of turn. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> All creatures able to block target creature this turn do so.

**P015c** — for `sac-outlet` the engine would bring:
**Vampire Aristocrat** {2}{B} — Creature — Vampire Rogue Noble 2/2
> Sacrifice a creature: This creature gets +2/+2 until end of turn.

**P015d** — for `sac-outlet` the engine would bring:
**Krav, the Unredeemed** {4}{B} — Legendary Creature — Demon 3/3
> Partner with Regna, the Redeemer (When this creature enters, target player may put Regna into their hand from their library, then shuffle.)
> {B}, Sacrifice X creatures: Target player draws X cards and gains X life. Put X +1/+1 counters on Krav.

---

### C016
**Gift of Wrath** {3}{R} — Enchantment — Aura
> Enchant artifact or creature
> As long as enchanted permanent is a creature, it gets +2/+2 and has menace. (It can't be blocked except by two or more creatures.)
> When this Aura leaves the battlefield, create a 2/2 red Spirit creature token with menace.

The engine says it looks for: `saboteur`

**P016a** — for `saboteur` the engine would bring:
**Bladegriff Prototype** {5} — Artifact Creature — Griffin 3/2
> Flying
> Whenever this creature deals combat damage to a player, destroy target nonland permanent of that player's choice that one of your opponents controls.

**P016b** — for `saboteur` the engine would bring:
**Bloodthirster** {5}{R} — Creature — Demon 6/6
> Flying, trample
> Whenever this creature deals combat damage to a player, untap it. After this phase, there is an additional combat phase.
> This creature can't attack a player it has already attacked this turn.

---

### C017
**Glowspore Shaman** {B}{G} — Creature — Elf Shaman 3/1
> When this creature enters, mill three cards. You may put a land card from your graveyard on top of your library. (To mill a card, put the top card of your library into your graveyard.)

The engine says it looks for: `graveyard-ability`, `mill`, `discard`, `lands-in-graveyard`

**P017a** — for `lands-in-graveyard` the engine would bring:
**Cycle of Renewal** {2}{G} — Instant — Lesson
> Sacrifice a land. Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

**P017b** — for `lands-in-graveyard` the engine would bring:
**Bog Down** {2}{B} — Sorcery
> Kicker—Sacrifice two lands. (You may sacrifice two lands in addition to any other costs as you cast this spell.)
> Target player discards two cards. If this spell was kicked, that player discards three cards instead.

**P017c** — for `discard` the engine would bring:
**Bloodcrazed Socialite** {3}{B} — Creature — Vampire 3/3
> Menace
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever this creature attacks, you may sacrifice a Blood token. If you do, it gets +2/+2 until end of turn.

**P017d** — for `discard` the engine would bring:
**Matzalantli, the Great Door // The Core** {3} — Legendary Artifact // Legendary Land
> {T}: Draw a card, then discard a card.
> {4}, {T}: Transform Matzalantli. Activate only if there are four or more permanent types among cards in your graveyard. (Artifact, battle, creature, enchantment, land, and planeswalker are permanent types.) // (Transforms from Matzalantli.)
> Fathomless descent — {T}: Add X mana of any one color, where X is the number of permanent cards in your graveyard.

**P017e** — for `mill` the engine would bring:
**Visage of Dread // Dread Osseosaur** {1}{B} — Artifact // Creature — Dinosaur Skeleton Horror
> When this artifact enters, target opponent reveals their hand. You choose an artifact or creature card from it. That player discards that card.
> Craft with two creatures {5}{B} ({5}{B}, Exile this artifact, Exile the two from among creatures you control and/or creature cards in your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Menace
> Whenever this creature enters or attacks, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

**P017f** — for `mill` the engine would bring:
**Kraven's Last Hunt** {3}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Mill five cards. When you do, this Saga deals damage equal to the greatest power among creature cards in your graveyard to target creature.
> II — Target creature you control gets +2/+2 until end of turn.
> III — Return target creature card from your graveyard to your hand.

---

### C018
**Anthousa, Setessan Hero** {3}{G}{G} — Legendary Creature — Human Warrior 4/5
> Heroic — Whenever you cast a spell that targets Anthousa, up to three target lands you control each become 2/2 Warrior creatures until end of turn. They're still lands.

The engine says it looks for: `heroic`

**P018a** — for `heroic` the engine would bring:
**Winterthorn Blessing** {G}{U} — Sorcery
> Put a +1/+1 counter on up to one target creature you control. Tap up to one target creature you don't control, and that creature doesn't untap during its controller's next untap step.
> Flashback {1}{G}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P018b** — for `heroic` the engine would bring:
**Colossal Might** {R}{G} — Instant
> Target creature gets +4/+2 and gains trample until end of turn.

---

### C019
**Kaleidoscorch** {1}{R} — Sorcery
> Converge — Kaleidoscorch deals X damage to any target, where X is the number of colors of mana spent to cast this spell.
> Flashback {4}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`, `five-color`

**P019a** — for `discard` the engine would bring:
**Murderer's Axe** {4} — Artifact — Equipment
> Equipped creature gets +2/+2.
> Equip—Discard a card.

**P019b** — for `discard` the engine would bring:
**Conflagrate** {X}{X}{R} — Sorcery
> Conflagrate deals X damage divided as you choose among any number of targets.
> Flashback—{R}{R}, Discard X cards. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P019c** — for `mill` the engine would bring:
**Glimpse the Impossible** {2}{R} — Sorcery
> Exile the top three cards of your library. You may play those cards this turn. At the beginning of the next end step, if any of those cards remain exiled, put them into your graveyard, then create a 0/1 colorless Eldrazi Spawn creature token for each card put into your graveyard this way. Those tokens have "Sacrifice this token: Add {C}."

**P019d** — for `mill` the engine would bring:
**Tetzin, Gnome Champion // The Golden-Gear Colossus** {U}{R}{W} — Legendary Artifact Creature — Gnome // Legendary Artifact Creature — Gnome 2/2
> Whenever Tetzin or another double-faced artifact you control enters, mill three cards. You may put an artifact card from among them into your hand.
> Craft with six artifacts {4} ({4}, Exile this artifact, Exile the six from among other permanents you control and/or cards from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Vigilance, trample
> Whenever The Golden-Gear Colossus enters or attacks, transform up to one other target double-faced artifact you control. Create two 1/1 colorless Gnome artifact creature tokens.

**P019e** — for `five-color` the engine would bring:
**Bender's Waterskin** {3} — Artifact
> Untap this artifact during each other player's untap step.
> {T}: Add one mana of any color.

**P019f** — for `five-color` the engine would bring:
**Blitzball** {3} — Artifact
> {T}: Add one mana of any color.
> GOOOOAAAALLL! — {T}, Sacrifice this artifact: Draw two cards. Activate only if an opponent was dealt combat damage by a legendary creature this turn.

---

### C020
**Betor, Ancestor's Voice** {2}{W}{B}{G} — Legendary Creature — Spirit Dragon 3/5
> Flying, lifelink
> At the beginning of your end step, put a number of +1/+1 counters on up to one other target creature you control equal to the amount of life you gained this turn. Return up to one target creature card with mana value less than or equal to the amount of life you lost this turn from your graveyard to the battlefield.

The engine says it looks for: `lifegain`, `pays-life`, `fixing`

**P020a** — for `lifegain` the engine would bring:
**Healer of the Glade** {G} — Creature — Elemental 1/2
> When this creature enters, you gain 3 life.

**P020b** — for `lifegain` the engine would bring:
**Send in the Pest** {1}{B} — Sorcery
> Each opponent discards a card. You create a 1/1 black and green Pest creature token with "Whenever this token attacks, you gain 1 life."

**P020c** — for `fixing` the engine would bring:
**Manamorphose** {1}{R/G} — Instant
> Add two mana in any combination of colors.
> Draw a card.

**P020d** — for `fixing` the engine would bring:
**Skull Prophet** {B}{G} — Creature — Human Druid 3/1
> {T}: Add {B} or {G}.
> {T}: Mill two cards. (Put the top two cards of your library into your graveyard.)

**P020e** — for `pays-life` the engine would bring:
**Shredder's Technique** {2}{B} — Sorcery
> Sneak {B} (You may cast this spell for {B} if you also return an unblocked attacker you control to hand during the declare blockers step.)
> Destroy target creature or enchantment. If an enchantment was destroyed this way, you lose 2 life.

**P020f** — for `pays-life` the engine would bring:
**Wretched Anurid** {1}{B} — Creature — Zombie Frog Beast 3/3
> Whenever another creature enters, you lose 1 life.

---

### C121
**Huatli, Poet of Unity // Roar of the Fifth People** {2}{G} — Legendary Creature — Human Warrior Bard // Enchantment — Saga 2/3
> When Huatli enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {3}{R/W}{R/W}: Exile Huatli, then return her to the battlefield transformed under her owner's control. Activate only as a sorcery. // (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I — Create two 3/3 green Dinosaur creature tokens.
> II — This Saga gains "Creatures you control have '{T}: Add {R}, {G}, or {W}.'"
> III — Search your library for a Dinosaur card, reveal it, put it into your hand, then shuffle.
> IV — Dinosaurs you control gain double strike and trample until end of turn.

The engine says it looks for: `tribe-dinosaur`

**P121a** — for `tribe-dinosaur` the engine would bring:
**Raging Swordtooth** {3}{R}{G} — Creature — Dinosaur 5/5
> Trample
> When this creature enters, it deals 1 damage to each other creature.

**P121b** — for `tribe-dinosaur` the engine would bring:
**Gert and Old Lace, Runaways** {2}{R/G} — Legendary Creature — Human Dinosaur Hero 4/3
> Trample (This creature can deal excess combat damage to the player they're attacking.)
> When Gert and Old Lace enter, you may discard a card. If you do, search your library for a basic land card, reveal it, put it into your hand, then shuffle.

---

### C122
**Overclocked Electromancer** {2}{R} — Creature — Lizard Wizard 2/2
> At the beginning of combat on your turn, you may pay {E}{E}{E}. If you do, put a +1/+1 counter on this creature.
> Whenever this creature attacks, double its power until end of turn.
> Whenever this creature deals combat damage to a creature, if that creature was dealt excess damage this turn, you get X {E}, where X is that excess damage.

The engine says it looks for: `energy`

**P122a** — for `energy` the engine would bring:
**Unstable Amulet** {1}{R} — Artifact
> When this artifact enters, you get {E}{E} (two energy counters).
> Whenever you cast a spell from anywhere other than your hand, this artifact deals 1 damage to each opponent.
> {T}, Pay {E}{E}: Exile the top card of your library. You may play it until you exile another card with this artifact.

**P122b** — for `energy` the engine would bring:
**Thriving Grubs** {1}{R} — Creature — Gremlin 2/1
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, put a +1/+1 counter on it.

---

### C123
**Hexavus** {6} — Artifact Creature — Construct 0/0
> Flying
> This creature enters with six +1/+1 counters on it.
> {1}, Remove a +1/+1 counter from this creature: Put a flying counter on another target creature.
> {1}, Remove a counter from another creature you control: Put a +1/+1 counter on this creature.

The engine says it looks for: `counters`

**P123a** — for `counters` the engine would bring:
**Ancestral Vengeance** {B}{B} — Enchantment — Aura
> Enchant creature
> When this Aura enters, put a +1/+1 counter on target creature you control.
> Enchanted creature gets -1/-1.

**P123b** — for `counters` the engine would bring:
**Juniper Order Rootweaver** {1}{W} — Creature — Human Druid 2/2
> Kicker {G} (You may pay an additional {G} as you cast this spell.)
> When this creature enters, if it was kicked, put a +1/+1 counter on target creature you control.

---

### C124
**Intimidation** {2}{B}{B}{B} — Enchantment
> Creatures you control have fear. (They can't be blocked except by artifact creatures and/or black creatures.)

The engine says it looks for: `saboteur`

**P124a** — for `saboteur` the engine would bring:
**Silver Surfer, Galactus's Herald** {5} — Legendary Creature — Alien Hero 4/5
> Flying
> When Silver Surfer enters, you may search your library for a card named Galactus, Devourer of Worlds, reveal it, put it into your hand, then shuffle.
> Whenever Silver Surfer deals combat damage to a player, until the end of your next turn, target creature attacks that player each combat if able.

**P124b** — for `saboteur` the engine would bring:
**Mirko Vosk, Mind Drinker** {3}{U}{B} — Legendary Creature — Vampire 2/4
> Flying
> Whenever Mirko Vosk deals combat damage to a player, that player reveals cards from the top of their library until they reveal four land cards, then puts those cards into their graveyard.

---

### C125
**Vadrik, Astral Archmage** {1}{U}{R} — Legendary Creature — Human Wizard 1/2
> If it's neither day nor night, it becomes day as Vadrik enters.
> Instant and sorcery spells you cast cost {X} less to cast, where X is Vadrik's power.
> Whenever day becomes night or night becomes day, put a +1/+1 counter on Vadrik.

The engine says it looks for: `spells`, `day-night`, `has:creature+daybound`

**P125a** — for `spells` the engine would bring:
**Engulf the Shore** {3}{U} — Instant
> Return to their owners' hands all creatures with toughness less than or equal to the number of Islands you control.

**P125b** — for `spells` the engine would bring:
**Sonic Assault** {1}{U}{R} — Instant
> Tap target creature. Sonic Assault deals 2 damage to that creature's controller.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P125c** — for `has:creature+daybound` the engine would bring:
**Village Watch // Village Reavers** {4}{R} — Creature — Human Werewolf // Creature — Werewolf 4/3
> Haste
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Wolves and Werewolves you control have haste.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P125d** — for `has:creature+daybound` the engine would bring:
**Fearful Villager // Fearsome Werewolf** {2}{R} — Creature — Human Werewolf // Creature — Werewolf 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Menace (This creature can't be blocked except by two or more creatures.)
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P125e** — for `day-night` the engine would bring:
**Volatile Arsonist // Dire-Strain Anarchist** {3}{R}{R} — Creature — Human Werewolf // Creature — Werewolf 4/4
> Menace, haste
> Whenever this creature attacks, it deals 1 damage to each of up to one target creature, up to one target player, and/or up to one target planeswalker.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Menace, haste
> Whenever this creature attacks, it deals 2 damage to each of up to one target creature, up to one target player, and/or up to one target planeswalker.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P125f** — for `day-night` the engine would bring:
**Tavern Ruffian // Tavern Smasher** {3}{R} — Creature — Human Warrior Werewolf // Creature — Werewolf 2/5
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

---

### C126
**Exsanguinator Cavalry** {2}{B} — Creature — Vampire Knight 2/3
> Menace, lifelink
> Whenever a Knight you control deals combat damage to a player, put a +1/+1 counter on that creature and create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

The engine says it looks for: `tribe-knight`

**P126a** — for `tribe-knight` the engine would bring:
**Adun Oakenshield** {B}{R}{G} — Legendary Creature — Human Knight 1/2
> {B}{R}{G}, {T}: Return target creature card from your graveyard to your hand.

**P126b** — for `tribe-knight` the engine would bring:
**Bloodline Pretender** {3} — Artifact Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> As this creature enters, choose a creature type.
> Whenever another creature you control of the chosen type enters, put a +1/+1 counter on this creature.

---

### C127
**Michelangelo, Game Master** {2}{G} — Legendary Creature — Mutant Ninja Turtle 3/3
> Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, put a +1/+1 counter on Michelangelo.

The engine says it looks for: `treasure`

**P127a** — for `treasure` the engine would bring:
**Long-Bodied Grey Dog** {3} — Creature — Dog 2/2
> Flash
> Reach
> When this creature enters, create a tapped Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P127b** — for `treasure` the engine would bring:
**Glittermonger** {3}{G} — Creature — Elf Rogue 1/4
> {T}: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C128
**Lady Sun** {1}{U}{U} — Legendary Creature — Human Advisor 1/1
> {T}: Return Lady Sun and another target creature to their owners' hands. Activate only during your turn, before attackers are declared.

The engine says it looks for: `etb`, `has:creature+etb`

**P128a** — for `etb` the engine would bring:
**Shattered Seraph** {4}{W}{U}{B} — Creature — Angel Rogue 4/4
> Flying
> When this creature enters, you gain 3 life.
> {2}, Exile this card from your hand: Target land gains "{T}: Add {W}, {U}, or {B}" until this card is cast from exile. You may cast this card for as long as it remains exiled.

**P128b** — for `etb` the engine would bring:
**Sea Hag // Aquatic Ingress** {4}{U} // {2}{U} — Creature — Hag // Instant — Adventure 3/5
> When this creature enters, creatures your opponents control get -4/-0 until end of turn. // Up to two target creatures each get +1/+0 until end of turn and can't be blocked this turn. (Then exile this card. You may cast the creature later from exile.)

**P128c** — for `has:creature+etb` the engine would bring:
**Tanazir Quandrix** {3}{G}{U} — Legendary Creature — Elder Dragon 4/4
> Flying, trample
> When Tanazir Quandrix enters, double the number of +1/+1 counters on target creature you control.
> Whenever Tanazir Quandrix attacks, you may have the base power and toughness of other creatures you control become equal to Tanazir Quandrix's power and toughness until end of turn.

**P128d** — for `has:creature+etb` the engine would bring:
**Lamplighter of Selhoff** {4}{U} — Creature — Zombie Horror 3/5
> When this creature enters, if you control another Zombie, you may draw a card. If you do, discard a card.

---

### C129
**Planetarium of Wan Shi Tong** {6} — Legendary Artifact
> {1}, {T}: Scry 2.
> Whenever you scry or surveil, look at the top card of your library. You may cast that card without paying its mana cost. Do this only once each turn. (Look at the card after you scry or surveil.)

The engine says it looks for: `scry`

**P129a** — for `scry` the engine would bring:
**Insectoid Exterminator** {2}{B} — Creature — Insect Mutant 2/2
> Flying
> Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P129b** — for `scry` the engine would bring:
**Mana Geode** {3} — Artifact
> When this artifact enters, scry 1.
> {T}: Add one mana of any color.

---

### C130
**Sauron, the Necromancer** {3}{B}{B} — Legendary Creature — Avatar Horror 4/4
> Menace
> Whenever Sauron attacks, exile target creature card from your graveyard. Create a tapped and attacking token that's a copy of that card, except it's a 3/3 black Wraith with menace. At the beginning of the next end step, exile that token unless Sauron is your Ring-bearer.

The engine says it looks for: `graveyard`, `mill`, `discard`, `ring`

**P130a** — for `discard` the engine would bring:
**Avatar of Discord** {B/R}{B/R}{B/R} — Creature — Avatar 5/3
> ({B/R} can be paid with either {B} or {R}.)
> Flying
> When this creature enters, sacrifice it unless you discard two cards.

**P130b** — for `discard` the engine would bring:
**Grixis Battlemage** {2}{B} — Creature — Human Wizard 2/2
> {U}, {T}: Draw a card, then discard a card.
> {R}, {T}: Target creature can't block this turn.

**P130c** — for `ring` the engine would bring:
**Gollum, Patient Plotter** {1}{B} — Legendary Creature — Halfling Horror 3/1
> When Gollum leaves the battlefield, the Ring tempts you.
> {B}, Sacrifice a creature: Return this card from your graveyard to your hand. Activate only as a sorcery.

**P130d** — for `ring` the engine would bring:
**Nazgûl** {2}{B} — Creature — Wraith Knight 1/2
> Deathtouch
> When this creature enters, the Ring tempts you.
> Whenever the Ring tempts you, put a +1/+1 counter on each Wraith you control.
> A deck can have up to nine cards named Nazgûl.

**P130e** — for `graveyard` the engine would bring:
**Gorging Vulture** {2}{B} — Creature — Bird 2/2
> Flying
> When this creature enters, mill four cards. You gain 1 life for each creature card milled this way. (To mill four cards, put the top four cards of your library into your graveyard.)

**P130f** — for `graveyard` the engine would bring:
**Namazu Trader** {3}{B} — Creature — Fish Citizen 3/4
> When this creature enters, you lose 1 life and create a Treasure token.
> Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

---

### C131
**Samite Herbalist** {1}{W} — Creature — Human Cleric 2/1
> Whenever this creature becomes tapped, you gain 1 life and scry 1. (Look at the top card of your library. You may put that card on the bottom.)

The engine says it looks for: `vehicles`, `taps-own`

**P131a** — for `taps-own` the engine would bring:
**Dune Drifter** {X}{W}{B} — Artifact — Vehicle 3/3
> When this Vehicle enters, return target artifact or creature card with mana value X or less from your graveyard to the battlefield.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P131b** — for `taps-own` the engine would bring:
**Flywheel Racer** {2} — Artifact — Vehicle 3/2
> Vigilance
> {T}: Add one mana of any color. Activate only if this permanent is a creature.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P131c** — for `vehicles` the engine would bring:
**Raiders' Karve** {3} — Artifact — Vehicle 4/4
> Whenever this Vehicle attacks, look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P131d** — for `vehicles` the engine would bring:
**Guidelight Pathmaker** {4}{W}{U} — Artifact — Vehicle 6/5
> Vigilance
> When this Vehicle enters, you may search your library for an artifact card and reveal it. Put it onto the battlefield if its mana value is 2 or less. Otherwise, put it into your hand. If you search your library this way, shuffle.
> Crew 2

---

### C132
**Celes, Rune Knight** {1}{R}{W}{B} — Legendary Creature — Human Wizard Knight 4/4
> When Celes enters, discard any number of cards, then draw that many cards plus one.
> Whenever one or more other creatures you control enter, if one or more of them entered from a graveyard or was cast from a graveyard, put a +1/+1 counter on each creature you control.

The engine says it looks for: `reanimation`, `has:creature+graveyard-ability`, `fixing`

**P132a** — for `reanimation` the engine would bring:
**Patch Up** {2}{W} — Sorcery
> Return up to three target creature cards with total mana value 3 or less from your graveyard to the battlefield.

**P132b** — for `reanimation` the engine would bring:
**Rise to Glory** {3}{W}{B} — Sorcery
> Choose one or both —
> • Return target creature card from your graveyard to the battlefield.
> • Return target Aura card from your graveyard to the battlefield.

**P132c** — for `fixing` the engine would bring:
**Captain Lannery Storm** {2}{R} — Legendary Creature — Human Pirate 2/2
> Haste
> Whenever Captain Lannery Storm attacks, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Whenever you sacrifice a Treasure, Captain Lannery Storm gets +1/+0 until end of turn.

**P132d** — for `fixing` the engine would bring:
**Noble's Purse** {2} — Artifact
> This artifact enters tapped and with three coin counters on it.
> {T}, Remove a coin counter from this artifact: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P132e** — for `has:creature+graveyard-ability` the engine would bring:
**Sanitarium Skeleton** {B} — Creature — Skeleton 1/2
> {2}{B}: Return this card from your graveyard to your hand.

**P132f** — for `has:creature+graveyard-ability` the engine would bring:
**Kraul Swarm** {4}{B} — Creature — Insect Warrior 4/1
> Flying
> {2}{B}, Discard a creature card: Return this card from your graveyard to your hand.

---

### C133
**Timely Hordemate** {3}{W} — Creature — Human Warrior 3/2
> Raid — When this creature enters, if you attacked this turn, return target creature card with mana value 2 or less from your graveyard to the battlefield.

The engine says it looks for: `graveyard`, `has:creature+mv<=2`, `mill`, `discard`, `attackers`

**P133a** — for `discard` the engine would bring:
**Rise of Extus** {4}{W/B}{W/B} — Sorcery
> Exile target creature. Exile up to one target instant or sorcery card from a graveyard.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P133b** — for `discard` the engine would bring:
**Thrilling Discovery** {R}{W} — Sorcery
> You gain 2 life. Then you may discard two cards. If you do, draw three cards.

**P133c** — for `attackers` the engine would bring:
**Murasa Rootgrazer** {G}{W} — Creature — Beast 2/3
> Vigilance
> {T}: You may put a basic land card from your hand onto the battlefield.
> {T}: Return target basic land you control to its owner's hand.

**P133d** — for `attackers` the engine would bring:
**Tithe Drinker** {W}{B} — Creature — Vampire 2/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)

**P133e** — for `graveyard` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P133f** — for `graveyard` the engine would bring:
**Tazri, Stalwart Survivor** {2}{W} — Legendary Creature — Human Warrior 3/3
> Each creature you control has "{T}: Add one mana of any of this creature's colors. Spend this mana only to activate an ability of a creature. Activate only if this creature has another activated ability."
> {W}{U}{B}{R}{G}, {T}: Mill five cards. Put all creature cards with activated abilities that aren't mana abilities from among the milled cards into your hand.

---

### C134
**Jaxis, the Troublemaker** {3}{R} — Legendary Creature — Human Warrior 2/3
> {R}, {T}, Discard a card: Create a token that's a copy of another target creature you control. It gains haste and "When this token dies, draw a card." Sacrifice it at the beginning of the next end step. Activate only as a sorcery.
> Blitz {1}{R} (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)

The engine says it looks for: `has:creature+etb`, `graveyard-ability`

**P134a** — for `has:creature+etb` the engine would bring:
**Plundering Pirate** {2}{R} — Creature — Orc Pirate 3/2
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P134b** — for `has:creature+etb` the engine would bring:
**Goblin Glasswright // Craft with Pride** {1}{R} // {R} — Creature — Goblin Sorcerer // Sorcery 2/2
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P134c** — for `graveyard-ability` the engine would bring:
**Firecat Blitz** {X}{R}{R} — Sorcery
> Create X 1/1 red Elemental Cat creature tokens with haste. Exile them at the beginning of the next end step.
> Flashback—{R}{R}, Sacrifice X Mountains. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P134d** — for `graveyard-ability` the engine would bring:
**Pursue the Past** {R}{W} — Sorcery
> You gain 2 life. You may discard a card. If you do, draw two cards.
> Flashback {2}{R}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C135
**Exert Influence** {4}{U} — Sorcery
> Converge — Gain control of target creature if its power is less than or equal to the number of colors of mana spent to cast this spell.

The engine says it looks for: `five-color`

**P135a** — for `five-color` the engine would bring:
**Class-F Shuttlecraft** {3} — Artifact — Spacecraft 2/4
> {T}: Add one mana of any color.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 6+.)
> 6+ | Flying, vigilance

**P135b** — for `five-color` the engine would bring:
**Alloy Myr** {3} — Artifact Creature — Myr 2/2
> {T}: Add one mana of any color.

---

### C136
**Anger** {3}{R} — Creature — Incarnation 2/2
> Haste
> As long as this card is in your graveyard and you control a Mountain, creatures you control have haste.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P136a** — for `discard` the engine would bring:
**Fearless Swashbuckler** {1}{U}{R} — Creature — Fish Pirate 3/3
> Haste
> Vehicles you control have haste.
> Whenever you attack, if a Pirate and a Vehicle attacked this combat, draw three cards, then discard two cards.

**P136b** — for `discard` the engine would bring:
**Ox of Agonas** {3}{R}{R} — Creature — Ox 4/2
> When this creature enters, discard your hand, then draw three cards.
> Escape—{R}{R}, Exile eight other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
> This creature escapes with a +1/+1 counter on it.

**P136c** — for `graveyard` the engine would bring:
**Book Devourer** {5}{R} — Creature — Beast 4/5
> Trample
> Whenever this creature deals combat damage to a player, you may discard all the cards in your hand. If you do, draw that many cards.

**P136d** — for `graveyard` the engine would bring:
**Stormshriek Feral // Flush Out** {4}{R} // {1}{R} — Creature — Dragon // Sorcery — Omen 3/3
> Flying, haste
> {1}{R}: This creature gets +1/+0 until end of turn. // Discard a card. If you do, draw two cards. (Then shuffle this card into its owner's library.)

**P136e** — for `mill` the engine would bring:
**Sands of Delirium** {3} — Artifact
> {X}, {T}: Target player mills X cards.

**P136f** — for `mill` the engine would bring:
**Heretic's Punishment** {4}{R} — Enchantment
> {3}{R}: Choose any target, then mill three cards. This enchantment deals damage to that permanent or player equal to the greatest mana value among the milled cards.

---

### C137
**Blight Mamba** {1}{G} — Creature — Phyrexian Snake 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> {1}{G}: Regenerate this creature.

The engine says it looks for: `poison`, `buff`

**P137a** — for `buff` the engine would bring:
**Silver Deputy** {2} — Artifact Creature — Mercenary 1/2
> When this creature enters, you may search your library for a basic land card or a Desert card, reveal it, then shuffle and put it on top.
> {T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery.

**P137b** — for `buff` the engine would bring:
**Might of the Masses** {G} — Instant
> Target creature gets +1/+1 until end of turn for each creature you control.

**P137c** — for `poison` the engine would bring:
**Rot Wolf** {2}{G} — Creature — Phyrexian Wolf 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Whenever a creature dealt damage by Rot Wolf this turn dies, you may draw a card.

**P137d** — for `poison` the engine would bring:
**Mox Poison** {0} — Artifact
> {T}: Add one mana of any color. You get two poison counters.

---

### C138
**Vine Gecko** {1}{G} — Creature — Elemental Lizard 2/2
> The first kicked spell you cast each turn costs {1} less to cast.
> Whenever you cast a kicked spell, put a +1/+1 counter on this creature.

The engine says it looks for: `kicker`

**P138a** — for `kicker` the engine would bring:
**Urborg Repossession** {B} — Sorcery
> Kicker {1}{G} (You may pay an additional {1}{G} as you cast this spell.)
> Return target creature card from your graveyard to your hand. You gain 2 life. If this spell was kicked, return another target permanent card from your graveyard to your hand.

**P138b** — for `kicker` the engine would bring:
**Chocobo Kick** {1}{G} — Sorcery
> Kicker—Return a land you control to its owner's hand. (You may return a land you control to its owner's hand in addition to any other costs as you cast this spell.)
> Target creature you control deals damage equal to its power to target creature an opponent controls. If this spell was kicked, the creature you control deals twice that much damage instead.

---

### C139
**Snare Tactician** {2}{W} — Creature — Human Soldier 2/3
> Whenever you cycle a card, tap target creature an opponent controls.

The engine says it looks for: `cycling`

**P139a** — for `cycling` the engine would bring:
**Cid, Timeless Artificer** {2}{W}{U} — Legendary Creature — Human Artificer 4/4
> Artifact creatures and Heroes you control get +1/+1 for each Artificer you control and each Artificer card in your graveyard.
> A deck can have any number of cards named Cid, Timeless Artificer.
> Cycling {W}{U} ({W}{U}, Discard this card: Draw a card.)

**P139b** — for `cycling` the engine would bring:
**Renewed Faith** {2}{W} — Instant
> You gain 6 life.
> Cycling {1}{W} ({1}{W}, Discard this card: Draw a card.)
> When you cycle this card, you may gain 2 life.

---

### C140
**Eardrum Rattler** {1}{R} — Creature — Human Bard 2/2
> {1}, {T}: Another target creature you control with power 2 or less can't be blocked this turn.

The engine says it looks for: `has:creature+pow<=2`, `has:creature+saboteur+pow<=2`

**P140a** — for `has:creature+pow<=2` the engine would bring:
**Ridgetop Raptor** {3}{R} — Creature — Dinosaur Beast 2/1
> Double strike (This creature deals both first-strike and regular combat damage.)

**P140b** — for `has:creature+pow<=2` the engine would bring:
**Ashmouth Hound** {1}{R} — Creature — Elemental Dog 2/1
> Whenever this creature blocks or becomes blocked by a creature, this creature deals 1 damage to that creature.

**P140c** — for `has:creature+saboteur+pow<=2` the engine would bring:
**Slith Firewalker** {R}{R} — Creature — Slith 1/1
> Haste
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

**P140d** — for `has:creature+saboteur+pow<=2` the engine would bring:
**Efreet Flamepainter** {3}{R} — Creature — Efreet Shaman 1/4
> Double strike
> Whenever this creature deals combat damage to a player, you may cast target instant or sorcery card from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

---

### C141
**Stonybrook Schoolmaster** {2}{W} — Creature — Merfolk Wizard 1/2
> Whenever this creature becomes tapped, you may create a 1/1 blue Merfolk Wizard creature token.

The engine says it looks for: `taps-own`, `vehicles`

**P141a** — for `vehicles` the engine would bring:
**Bomat Bazaar Barge** {4} — Artifact — Vehicle 5/5
> When this Vehicle enters, draw a card.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P141b** — for `vehicles` the engine would bring:
**Ballista Charger** {5} — Artifact — Vehicle 6/6
> Whenever this Vehicle attacks, it deals 1 damage to any target.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P141c** — for `taps-own` the engine would bring:
**Wurmwall Sweeper** {2} — Artifact — Spacecraft 2/2
> When this Spacecraft enters, surveil 2.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 4+.)
> 4+ | Flying

**P141d** — for `taps-own` the engine would bring:
**Adrestia** {3} — Legendary Artifact — Vehicle 4/3
> Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
> Whenever Adrestia attacks, if an Assassin crewed it this turn, draw a card. Adrestia becomes an Assassin in addition to its other types until end of turn.
> Crew 1

---

### C142
**General Traag, Heart of Stone** {3}{R}{R} — Legendary Artifact Creature — Elemental Soldier 4/3
> Trample
> When General Traag enters, you may sacrifice another artifact. When you do, General Traag deals 4 damage to target creature.

The engine says it looks for: `artifacts`, `artifact-tokens`, `has:card+treasure|food|clues`

**P142a** — for `artifacts` the engine would bring:
**Warrior's Blades** {2}{R}{W} — Artifact — Equipment
> When this Equipment enters, it deals 3 damage to any target and you gain 3 life.
> Equipped creature gets +2/+1.
> Equip {3}. This ability costs {1} less to activate for each +1/+1 counter on the creature it targets.

**P142b** — for `artifacts` the engine would bring:
**Ichor Wellspring** {2} — Artifact
> When this artifact enters or is put into a graveyard from the battlefield, draw a card.

**P142c** — for `artifact-tokens` the engine would bring:
**Replicator** {2} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}, {T}: Create a tapped token that's a copy of target token you control.

**P142d** — for `artifact-tokens` the engine would bring:
**Treasure Map // Treasure Cove** {2} — Artifact // Land
> {1}, {T}: Scry 1. Put a landmark counter on this artifact. Then if there are three or more landmark counters on it, remove those counters, transform this artifact, and create three Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.") // (Transforms from Treasure Map.)
> {T}: Add {C}.
> {T}, Sacrifice a Treasure: Draw a card.

**P142e** — for `has:card+treasure|food|clues` the engine would bring:
**Gleaming Barrier** {2} — Artifact Creature — Wall 0/4
> Defender
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P142f** — for `has:card+treasure|food|clues` the engine would bring:
**Pirate's Pillage** {3}{R} — Sorcery
> As an additional cost to cast this spell, discard a card.
> Draw two cards and create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C143
**Molten Gatekeeper** {2}{R} — Artifact Creature — Golem 2/3
> Whenever another creature you control enters, this creature deals 1 damage to each opponent.
> Unearth {R} ({R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

The engine says it looks for: `tokens`, `discard`, `mill`

**P143a** — for `discard` the engine would bring:
**Dismissive Pyromancer** {1}{R} — Creature — Human Wizard 2/2
> {R}, {T}, Discard a card: Draw a card.
> {2}{R}, {T}, Sacrifice this creature: It deals 4 damage to target creature.

**P143b** — for `discard` the engine would bring:
**Jack of Hearts, Volatile Hero** {1}{R}{R} — Legendary Creature — Alien Human Hero 2/2
> Flying, haste
> When Jack of Hearts dies, he deals damage equal to his power to each creature.
> Power-up — {4}{R}{R}: Discard your hand, then draw three cards. Put two +1/+1 counters on Jack of Hearts. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

**P143c** — for `tokens` the engine would bring:
**Invasion of Kylem // Valor's Reach Tag Team** {2}{R}{W} — Battle — Siege // Sorcery
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, up to two target creatures each get +2/+0 and gain vigilance and haste until end of turn. // Create two 3/2 red and white Warrior creature tokens with "Whenever this token and at least one other creature token attack, put a +1/+1 counter on this token."

**P143d** — for `tokens` the engine would bring:
**Ratcatcher Trainee // Pest Problem** {1}{R} // {2}{R} — Creature — Human Peasant // Instant — Adventure 2/1
> During your turn, this creature has first strike. // Create two 1/1 black Rat creature tokens with "This token can't block." (Then exile this card. You may cast the creature later from exile.)

**P143e** — for `mill` the engine would bring:
**Watcher of the Wayside** {3} — Artifact Creature — Golem 3/2
> When this creature enters, target player mills two cards. You gain 2 life. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

**P143f** — for `mill` the engine would bring:
**Screaming Shield** {1} — Artifact — Equipment
> Equipped creature gets +0/+3 and has "{2}, {T}: Target player mills three cards."
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

---

### C144
**Spireside Infiltrator** {2}{R} — Creature — Human Rogue 3/2
> Whenever this creature becomes tapped, it deals 1 damage to each opponent.

The engine says it looks for: `vehicles`, `taps-own`

**P144a** — for `vehicles` the engine would bring:
**Sky Skiff** {2} — Artifact — Vehicle 2/3
> Flying
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P144b** — for `vehicles` the engine would bring:
**Mobile Garrison** {3} — Artifact — Vehicle 3/4
> Whenever this Vehicle attacks, untap another target artifact or creature you control.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P144c** — for `taps-own` the engine would bring:
**Burner Rocket** {1}{R} — Artifact — Vehicle 3/1
> Flash
> When this Vehicle enters, target creature you control gets +2/+0 and gains trample until end of turn.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P144d** — for `taps-own` the engine would bring:
**RMS Titanic** {3}{R} — Legendary Artifact — Vehicle 7/1
> Flying, trample
> When RMS Titanic deals combat damage to a player, sacrifice it and create that many Treasure tokens.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C145
**Carrion Thrash** {2}{B}{R}{G} — Creature — Lizard Warrior 4/4
> When this creature dies, you may pay {2}. If you do, return another target creature card from your graveyard to your hand.

The engine says it looks for: `sac-outlet`, `discard`, `mill`, `fixing`

**P145a** — for `mill` the engine would bring:
**Ooze Patrol** {3}{G} — Creature — Ooze 2/2
> When this creature enters, mill two cards, then put a +1/+1 counter on this creature for each artifact and/or creature card in your graveyard. (To mill two cards, put the top two cards of your library into your graveyard.)

**P145b** — for `mill` the engine would bring:
**Mulch** {1}{G} — Sorcery
> Reveal the top four cards of your library. Put all land cards revealed this way into your hand and the rest into your graveyard.

**P145c** — for `sac-outlet` the engine would bring:
**Evereth, Viceroy of Plunder** {2}{B} — Legendary Creature — Vampire Soldier 2/2
> Flying
> Sacrifice another creature or artifact: Put a +1/+1 counter on Evereth. If the sacrificed permanent was a Treasure, Evereth gains lifelink until end of turn. Activate only as a sorcery.
> When Evereth dies, you may pay {1}{B/R}. When you do, Evereth deals damage equal to its power to each opponent.

**P145d** — for `sac-outlet` the engine would bring:
**Dross Hopper** {1}{B} — Creature — Phyrexian Insect Horror 2/1
> Sacrifice a creature: This creature gains flying until end of turn.

**P145e** — for `discard` the engine would bring:
**Jackdaw** {1}{U}{R} — Legendary Artifact — Vehicle 4/4
> Whenever Jackdaw deals combat damage to a player, you may discard your hand. If you do, draw a card for each artifact you control.
> Crew 3

**P145f** — for `discard` the engine would bring:
**Marauding Looter** {2}{U}{R} — Creature — Human Pirate 4/3
> Raid — At the beginning of your end step, if you attacked this turn, you may draw a card. If you do, discard a card.

---

### C146
**Teval's Judgment** {2}{B} — Enchantment
> Whenever one or more cards leave your graveyard, choose one that hasn't been chosen this turn —
> • Draw a card.
> • Create a Treasure token.
> • Create a 2/2 black Zombie Druid creature token.

The engine says it looks for: `graveyard-exile`, `recursion`, `graveyard-ability`, `reanimation`, `mill`

**P146a** — for `recursion` the engine would bring:
**Raise the Draugr** {1}{B} — Instant
> Choose one —
> • Return target creature card from your graveyard to your hand.
> • Return two target creature cards that share a creature type from your graveyard to your hand.

**P146b** — for `recursion` the engine would bring:
**Barrow Witches** {4}{B} — Creature — Human Warlock 3/4
> When this creature enters, return target Knight card from your graveyard to your hand.

**P146c** — for `reanimation` the engine would bring:
**Reaping Willow** {1}{W/B}{W/B}{W/B} — Creature — Treefolk Cleric 3/6
> Lifelink
> This creature enters with two -1/-1 counters on it.
> {1}{W/B}, Remove two counters from this creature: Return target creature card with mana value 3 or less from your graveyard to the battlefield. Activate only as a sorcery.

**P146d** — for `reanimation` the engine would bring:
**Torrent of Souls** {4}{B/R} — Sorcery
> Return up to one target creature card from your graveyard to the battlefield if {B} was spent to cast this spell. Creatures target player controls get +2/+0 and gain haste until end of turn if {R} was spent to cast this spell. (Do both if {B}{R} was spent.)

**P146e** — for `mill` the engine would bring:
**Grub's Command** {3}{B}{R} — Kindred Sorcery — Goblin
> Choose two —
> • Create a token that's a copy of target Goblin you control.
> • Creatures target player controls get +1/+1 and gain haste until end of turn.
> • Destroy target artifact or creature.
> • Target player mills five cards, then puts each Goblin card milled this way into their hand.

**P146f** — for `mill` the engine would bring:
**Cemetery Tampering** {2}{B} — Enchantment
> Hideaway 5 (When this enchantment enters, look at the top five cards of your library, exile one face down, then put the rest on the bottom in a random order.)
> At the beginning of your upkeep, you may mill three cards. Then if there are twenty or more cards in your graveyard, you may play the exiled card without paying its mana cost.

---

### C147
**Psychic Frog** {U}{B} — Creature — Frog 1/2
> Whenever this creature deals combat damage to a player or planeswalker, draw a card.
> Discard a card: Put a +1/+1 counter on this creature.
> Exile three cards from your graveyard: This creature gains flying until end of turn.

The engine says it looks for: `graveyard`, `evasion-granting`, `graveyard-ability`, `mill`

**P147a** — for `graveyard` the engine would bring:
**Selhoff Entomber** {1}{U} — Creature — Zombie 1/3
> {T}, Discard a creature card: Draw a card.

**P147b** — for `graveyard` the engine would bring:
**Bard's Company** {2}{W}{U} — Creature — Human Citizen 2/3
> You may cast this spell as though it had flash if you control a Human.
> Other creatures you control get +1/+1.
> Whenever this creature enters or attacks, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

**P147c** — for `mill` the engine would bring:
**Gnawing Vermin** {B} — Creature — Rat 1/1
> When this creature enters, target player mills two cards.
> When this creature dies, target creature you don't control gets -1/-1 until end of turn.

**P147d** — for `mill` the engine would bring:
**The Mouth of Sauron** {3}{U}{B} — Legendary Creature — Human Advisor 3/4
> When The Mouth of Sauron enters, target player mills three cards. Then amass Orcs X, where X is the number of instant and sorcery cards in that player's graveyard. (Put X +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

**P147e** — for `evasion-granting` the engine would bring:
**Jhessian Balmgiver** {1}{W}{U} — Creature — Human Cleric 1/1
> {T}: Prevent the next 1 damage that would be dealt to any target this turn.
> {T}: Target creature can't be blocked this turn.

**P147f** — for `evasion-granting` the engine would bring:
**Mordenkainen's Polymorph** {1}{U} — Instant
> Until end of turn, target creature becomes a Dragon with base power and toughness 4/4 and gains flying. (It loses all other creature types.)

---

### C148
**Chandra, Legacy of Fire** {4}{R} — Legendary Planeswalker — Chandra
> At the beginning of your end step, Chandra deals X damage to each opponent, where X is the number of planeswalkers you control.
> +1: Add {R} for each planeswalker you control.
> 0: Remove a loyalty counter from each of any number of permanents you control. Exile that many cards from the top of your library. You may play them this turn.

The engine says it looks for: `planeswalkers`, `mana-sink`

**P148a** — for `planeswalkers` the engine would bring:
**Samut, Tyrant Smasher** {2}{R/G}{R/G} — Legendary Planeswalker — Samut
> Creatures you control have haste.
> −1: Target creature gets +2/+1 and gains haste until end of turn. Scry 1.

**P148b** — for `planeswalkers` the engine would bring:
**Ugin, the Ineffable** {6} — Legendary Planeswalker — Ugin
> Colorless spells you cast cost {2} less to cast.
> +1: Exile the top card of your library face down and look at it. Create a 2/2 colorless Spirit creature token. When that token leaves the battlefield, put the exiled card into your hand.
> −3: Destroy target permanent that's one or more colors.

**P148c** — for `mana-sink` the engine would bring:
**Fountain of Ichor** {3} — Artifact
> {T}: Add one mana of any color.
> {3}: This artifact becomes a 3/3 Dinosaur artifact creature until end of turn.

**P148d** — for `mana-sink` the engine would bring:
**Cleveland Booker, Empath** {2}{R/G}{R/G} — Legendary Creature — Kwejian Rogue 2/2
> Landfall — Whenever a land you control enters, create a 2/2 red and green Worm creature token with "This token can't block."
> {8}: Creatures you control get +2/+0 until end of turn.

---

### C149
**Forum Familiar** {W} — Creature — Cat 1/1
> Disguise {1}{W} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
> When this creature is turned face up, return another target permanent you control to its owner's hand and put a +1/+1 counter on this creature.

The engine says it looks for: `has:permanent+etb`

**P149a** — for `has:permanent+etb` the engine would bring:
**Thraben Inspector** {W} — Creature — Human Soldier 1/2
> When this creature enters, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P149b** — for `has:permanent+etb` the engine would bring:
**Backup Agent** {1}{W} — Creature — Human Citizen 1/1
> When this creature enters, put a +1/+1 counter on target creature.

---

### C150
**Grand Nagus Zek** {2}{B} — Legendary Creature — Ferengi Noble 1/1
> Grand Nagus Zek gets +1/+1 for each Treasure you control.
> Whenever another creature dies, create a Treasure token. This ability triggers only once each turn. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

The engine says it looks for: `tokens`, `treasure`, `sac-outlet`

**P150a** — for `treasure` the engine would bring:
**Prized Statue** {2} — Artifact
> When this artifact enters or is put into a graveyard from the battlefield, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P150b** — for `treasure` the engine would bring:
**Ticket Tortoise** {2} — Artifact Creature — Turtle 3/1
> Defender
> When this creature enters, if an opponent controls more lands than you, you create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P150c** — for `tokens` the engine would bring:
**Noosegraf Mob** {4}{B}{B} — Creature — Zombie 0/0
> This creature enters with five +1/+1 counters on it.
> Whenever a player casts a spell, remove a +1/+1 counter from this creature. If you do, create a 2/2 black Zombie creature token.

**P150d** — for `tokens` the engine would bring:
**Wriggling Grub** {1}{B} — Creature — Worm 1/1
> When this creature dies, create two 1/1 black and green Worm creature tokens.

**P150e** — for `sac-outlet` the engine would bring:
**Bag of Devouring** {B} — Artifact
> Whenever you sacrifice another nontoken artifact or creature, exile it.
> {2}, {T}, Sacrifice another artifact or creature: Draw a card.
> {3}, {T}, Sacrifice this artifact: Roll a d10. Return up to X cards from among cards exiled with this artifact to their owners' hands, where X is the result.

**P150f** — for `sac-outlet` the engine would bring:
**Hei Bai, Spirit of Balance** {2}{W/B}{W/B} — Legendary Creature — Bear Spirit 3/3
> Whenever Hei Bai enters or attacks, you may sacrifice another creature or artifact. If you do, put two +1/+1 counters on Hei Bai.
> When Hei Bai leaves the battlefield, put its counters on target creature you control.

---

### C151
**Displacer Beast** {2}{U} — Creature — Cat Beast 3/2
> When this creature enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> Displacement — {3}{U}: Return this creature to its owner's hand.

The engine says it looks for: `venture`

**P151a** — for `venture` the engine would bring:
**Fifty Feet of Rope** {1} — Artifact
> Climb Over — {T}: Target Wall can't block this turn.
> Tie Up — {3}, {T}: Target creature doesn't untap during its controller's next untap step.
> Rappel Down — {4}, {T}: Venture into the dungeon. Activate only as a sorcery. (Enter the first room or advance to the next room.)

**P151b** — for `venture` the engine would bring:
**Fly** {U} — Enchantment — Aura
> Enchant creature
> Enchanted creature has flying and "Whenever this creature deals combat damage to a player, venture into the dungeon." (Enter the first room or advance to the next room.)

---

### C152
**Korlash, Heir to Blackblade** {2}{B}{B} — Legendary Creature — Zombie Warrior */*
> Korlash's power and toughness are each equal to the number of Swamps you control.
> {1}{B}: Regenerate Korlash.
> Grandeur — Discard another card named Korlash, Heir to Blackblade: Search your library for up to two Swamp cards, put them onto the battlefield tapped, then shuffle.

The engine says it looks for: `card:Korlash,_Heir_to_Blackblade`

(no card in the pool supplies `card:Korlash,_Heir_to_Blackblade`)

---

### C153
**Collision Course** {1}{W} — Sorcery
> Choose one —
> • Collision Course deals X damage to target creature, where X is the number of permanents you control that are creatures and/or Vehicles.
> • Destroy target artifact.

The engine says it looks for: `vehicles`

**P153a** — for `vehicles` the engine would bring:
**Midnight Crusader Shuttle** {4} — Artifact — Vehicle 3/4
> Midnight Entity — Whenever this Vehicle attacks, defending player faces a villainous choice — That player sacrifices a creature of their choice, or you gain control of a creature of your choice that player controls until end of turn. If you gain control of a creature this way, tap it, and it's attacking that player.
> Crew 2

**P153b** — for `vehicles` the engine would bring:
**Adventurer's Airship** {3} — Artifact — Vehicle 3/2
> Flying
> Whenever this Vehicle attacks, draw a card, then discard a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C154
**Mondo Gecko** {1}{U}{U} — Legendary Creature — Lizard Mutant 2/3
> {1}, Discard a card: Until end of turn, Mondo Gecko becomes the color of your choice and gains hexproof from that color.
> Whenever Mondo Gecko deals combat damage to a player, draw a card for each color among permanents you control.

The engine says it looks for: `evasion-granting`, `graveyard-ability`, `has:permanent+gold`

**P154a** — for `evasion-granting` the engine would bring:
**Silver Shroud Costume** {2} — Artifact — Equipment
> Flash
> When this Equipment enters, attach it to target creature you control. That creature gains shroud until end of turn. (It can't be the target of spells or abilities.)
> Equipped creature can't be blocked.
> Equip {3}

**P154b** — for `evasion-granting` the engine would bring:
**Nazgûl Battle-Mace** {5} — Artifact — Equipment
> Equipped creature has menace, deathtouch, annihilator 1, and "Whenever an opponent sacrifices a nontoken permanent, put that card onto the battlefield under your control unless that player pays 3 life." (Whenever a creature with annihilator 1 attacks, defending player sacrifices a permanent of their choice.)
> Equip {3}

**P154c** — for `has:permanent+gold` the engine would bring:
**Merieke Ri Berit** {W}{U}{B} — Legendary Creature — Human 1/1
> Merieke Ri Berit doesn't untap during your untap step.
> {T}: Gain control of target creature for as long as you control Merieke Ri Berit. When Merieke Ri Berit leaves the battlefield or becomes untapped, destroy that creature. It can't be regenerated.

**P154d** — for `has:permanent+gold` the engine would bring:
**Cryptic Pursuit** {2}{U}{R} — Enchantment
> Whenever you cast an instant or sorcery spell from your hand, manifest the top card of your library. (Put that card onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)
> Whenever a face-down creature you control dies, exile it if it's an instant or sorcery card. You may cast that card until the end of your next turn.

**P154e** — for `graveyard-ability` the engine would bring:
**Gutter Skulker // Gutter Shortcut** {3}{U} — Creature — Spirit // Enchantment — Aura 3/3
> This creature can't be blocked as long as it's attacking alone.
> Disturb {3}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Enchanted creature can't be blocked as long as it's attacking alone.
> If Gutter Shortcut would be put into a graveyard from anywhere, exile it instead.

**P154f** — for `graveyard-ability` the engine would bring:
**Brackwater Elemental** {2}{U} — Creature — Elemental 4/4
> When this creature attacks or blocks, sacrifice it at the beginning of the next end step.
> Unearth {2}{U} ({2}{U}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

---

### C155
**Bumi, Eclectic Earthbender** {3}{G}{G} — Legendary Creature — Human Noble Ally 4/4
> When Bumi enters, earthbend 1. (Target land you control becomes a 0/0 creature with haste that's still a land. Put a +1/+1 counter on it. When it dies or is exiled, return it to the battlefield tapped.)
> Whenever Bumi attacks, put two +1/+1 counters on each land creature you control.

The engine says it looks for: `land-creatures`

**P155a** — for `land-creatures` the engine would bring:
**Bumi, King of Three Trials** {5}{G} — Legendary Creature — Human Noble Ally 4/4
> When Bumi enters, choose up to X, where X is the number of Lesson cards in your graveyard —
> • Put three +1/+1 counters on Bumi.
> • Target player scries 3.
> • Earthbend 3. (Target land you control becomes a 0/0 creature with haste that's still a land. Put three +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

**P155b** — for `land-creatures` the engine would bring:
**Rebellious Captives** {1}{G} — Creature — Human Peasant Ally 2/2
> Exhaust — {6}: Put two +1/+1 counters on this creature, then earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped. Activate each exhaust ability only once.)

---

### C156
**Faldorn, Dread Wolf Herald** {1}{R}{G} — Legendary Creature — Human Druid 3/3
> Whenever you cast a spell from exile or a land you control enters from exile, create a 2/2 green Wolf creature token.
> {1}, {T}, Discard a card: Exile the top card of your library. You may play it this turn.

The engine says it looks for: `cast-from-exile`, `graveyard-ability`

**P156a** — for `cast-from-exile` the engine would bring:
**Opera Love Song** {1}{R} — Instant
> Choose one —
> • Exile the top two cards of your library. You may play those cards until your next end step.
> • One or two target creatures each get +2/+0 until end of turn.

**P156b** — for `cast-from-exile` the engine would bring:
**Crimson Operative** {3}{R} — Artifact Creature — Human Villain 3/2
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> When this creature enters, exile the top card of your library. Until the end of your next turn, you may play that card.

**P156c** — for `graveyard-ability` the engine would bring:
**Travel Preparations** {1}{G} — Sorcery
> Put a +1/+1 counter on each of up to two target creatures.
> Flashback {1}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P156d** — for `graveyard-ability` the engine would bring:
**Sluiceway Scorpion** {2}{B}{G} — Creature — Scorpion 2/2
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> Scavenge {1}{B}{G} ({1}{B}{G}, Exile this card from your graveyard: Put a number of +1/+1 counters equal to this card's power on target creature. Scavenge only as a sorcery.)

---

### C157
**Shanna, Purifying Blade** {G}{W}{U} — Legendary Creature — Human Warrior 3/3
> Lifelink
> At the beginning of your end step, you may pay {X}. If you do, draw X cards. X can't be greater than the amount of life you gained this turn.

The engine says it looks for: `lifegain`, `fixing`

**P157a** — for `lifegain` the engine would bring:
**Sphinx's Insight** {2}{W}{U} — Instant
> Draw two cards.
> Addendum — If you cast this spell during your main phase, you gain 2 life.

**P157b** — for `lifegain` the engine would bring:
**Cram Session** {1}{B/G} — Sorcery
> You gain 4 life.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P157c** — for `fixing` the engine would bring:
**Exploding Borders** {2}{R}{G} — Sorcery
> Domain — Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle. Exploding Borders deals X damage to target player or planeswalker, where X is the number of basic land types among lands you control.

**P157d** — for `fixing` the engine would bring:
**Ant-Man's Army** {2}{G} — Creature — Insect 3/2
> When this creature enters, create a Food token or a Treasure token. (A Food token is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life." A Treasure token is an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C158
**Gixian Infiltrator** {1}{B} — Creature — Phyrexian Human 2/1
> Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.

The engine says it looks for: `sacrifice-fodder`, `sac-outlet`, `treasure`

**P158a** — for `treasure` the engine would bring:
**Pitiless Plunderer** {3}{B} — Creature — Human Pirate 1/4
> Whenever another creature you control dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P158b** — for `treasure` the engine would bring:
**Common Crook** {1}{B} — Creature — Human Rogue Villain 2/2
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P158c** — for `sacrifice-fodder` the engine would bring:
**Metrognome** {4} — Artifact
> When a spell or ability an opponent controls causes you to discard this card, create four 1/1 colorless Gnome artifact creature tokens.
> {4}, {T}: Create a 1/1 colorless Gnome artifact creature token.

**P158d** — for `sacrifice-fodder` the engine would bring:
**Bloodtithe Harvester** {B}{R} — Creature — Vampire 3/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {T}, Sacrifice this creature: Target creature gets -X/-X until end of turn, where X is twice the number of Blood tokens you control. Activate only as a sorcery.

**P158e** — for `sac-outlet` the engine would bring:
**Fodder Cannon** {4} — Artifact
> {4}, {T}, Sacrifice a creature: This artifact deals 4 damage to target creature.

**P158f** — for `sac-outlet` the engine would bring:
**Thallid Omnivore** {3}{B} — Creature — Fungus 3/3
> {1}, Sacrifice another creature: This creature gets +2/+2 until end of turn. If a Saproling was sacrificed this way, you gain 2 life.

---

### C159
**Boneyard Wurm** {1}{G} — Creature — Wurm */*
> Boneyard Wurm's power and toughness are each equal to the number of creature cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`, `sac-outlet`

**P159a** — for `sac-outlet` the engine would bring:
**Turntimber Sower** {2}{G} — Creature — Elf Druid 3/3
> Whenever one or more land cards are put into your graveyard from anywhere, create a 0/1 green Plant creature token.
> {G}, Sacrifice three creatures: Return target land card from your graveyard to your hand.

**P159b** — for `sac-outlet` the engine would bring:
**Elvish Skysweeper** {G} — Creature — Elf Warrior 1/1
> {4}{G}, Sacrifice a creature: Destroy target creature with flying.

**P159c** — for `discard` the engine would bring:
**"Zekes, Acid Rock Fan"** {1}{B}{G}{U} — Legendary Creature — Squid Sorcerer ?/?
> Each sea monster spell you cast has emerge. The emerge cost is equal to its mana cost. (You may cast those spells by sacrificing a creature and paying the emerge cost reduced by the sacrificed creature's mana value. Krakens, Leviathans, Octopuses, Serpents, and Whales are sea monsters.)
> Whenever a creature you control enters, if it was cast for its emerge cost, draw two cards, then discard a card.

**P159d** — for `discard` the engine would bring:
**Tempest Hart // Scan the Clouds** {3}{G} // {1}{U} — Creature — Elemental Elk // Instant — Adventure 3/4
> Trample
> Whenever you cast a spell with mana value 5 or greater, put a +1/+1 counter on this creature. // Draw two cards, then discard two cards. (Then exile this card. You may cast the creature later from exile.)

**P159e** — for `mill` the engine would bring:
**Tapping at the Window** {1}{G} — Sorcery
> Look at the top three cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest into your graveyard.
> Flashback {2}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P159f** — for `mill` the engine would bring:
**Splinterfright** {2}{G} — Creature — Elemental */*
> Trample
> Splinterfright's power and toughness are each equal to the number of creature cards in your graveyard.
> At the beginning of your upkeep, mill two cards. (Put the top two cards of your library into your graveyard.)

---

### C160
**Deathbringer Liege** {2}{W/B}{W/B}{W/B} — Creature — Horror 3/4
> Other white creatures you control get +1/+1.
> Other black creatures you control get +1/+1.
> Whenever you cast a white spell, you may tap target creature.
> Whenever you cast a black spell, you may destroy target creature if it's tapped.

The engine says it looks for: `has:creature+white`, `has:creature+black`

**P160a** — for `has:creature+white` the engine would bring:
**Armored Wolf-Rider** {3}{G}{W} — Creature — Elf Knight 4/6
> 

**P160b** — for `has:creature+white` the engine would bring:
**Portal Manipulator** {2}{W/U}{W/U} — Creature — Human Wizard 3/2
> Flash
> When this creature enters during the declare attackers step, choose target player and any number of target attacking creatures their opponents control. Those creatures are now attacking that player.

**P160c** — for `has:creature+black` the engine would bring:
**Hunted Nightmare** {1}{B}{B} — Creature — Nightmare 4/5
> Menace
> When this creature enters, target opponent puts a deathtouch counter on a creature they control.

**P160d** — for `has:creature+black` the engine would bring:
**Dakmor Ghoul** {2}{B}{B} — Creature — Zombie 2/2
> When this creature enters, target opponent loses 2 life and you gain 2 life.

---

### C161
**Loot, the Anomaly** {2}{B} — Legendary Creature — Beast Horror -2/4
> If Loot's power is negative, he assigns combat damage as though his power were positive.
> Threshold — Sacrifice another creature or planeswalker: Loot gets -2/-0 until end of turn. Activate only if there are seven or more cards in your graveyard.

The engine says it looks for: `graveyard`, `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`

**P161a** — for `death-trigger` the engine would bring:
**Gleaming Barrier** {2} — Artifact Creature — Wall 0/4
> Defender
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P161b** — for `death-trigger` the engine would bring:
**Deadbridge Shaman** {2}{B} — Creature — Elf Shaman 3/1
> When this creature dies, target opponent discards a card.

**P161c** — for `tokens` the engine would bring:
**Haunt the Network** {3}{U}{B} — Sorcery
> Choose target opponent. Create two 1/1 colorless Thopter artifact creature tokens with flying. Then the chosen player loses X life and you gain X life, where X is the number of artifacts you control.

**P161d** — for `tokens` the engine would bring:
**Old Rutstein** {1}{B}{G} — Legendary Creature — Human Peasant 1/4
> When Old Rutstein enters and at the beginning of your upkeep, mill a card. If a land card is milled this way, create a Treasure token. If a creature card is milled this way, create a 1/1 green Insect creature token. If a noncreature, nonland card is milled this way, create a Blood token.

**P161e** — for `death-payoff` the engine would bring:
**Jar of Eyeballs** {3} — Artifact
> Whenever a creature you control dies, put two eyeball counters on this artifact.
> {3}, {T}, Remove all eyeball counters from this artifact: Look at the top X cards of your library, where X is the number of eyeball counters removed this way. Put one of them into your hand and the rest on the bottom of your library in any order.

**P161f** — for `death-payoff` the engine would bring:
**Moldervine Reclamation** {3}{B}{G} — Enchantment
> Whenever a creature you control dies, you gain 1 life and draw a card.

---

### C162
**Drown in Ichor** {1}{B} — Sorcery
> Target creature gets -4/-4 until end of turn. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`, `minus-counters`, `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker`

**P162a** — for `minus-counters` the engine would bring:
**Ichorclaw Myr** {2} — Artifact Creature — Phyrexian Myr 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Whenever this creature becomes blocked, it gets +2/+2 until end of turn.

**P162b** — for `minus-counters` the engine would bring:
**Chaos Spewer** {2}{B/R} — Creature — Goblin Warlock 5/4
> When this creature enters, you may pay {2}. If you don't, blight 2. (To blight 2, put two -1/-1 counters on a creature you control.)

**P162c** — for `counters` the engine would bring:
**Adorned Crocodile** {4}{B} — Creature — Crocodile 5/3
> When this creature dies, create a 2/2 black Zombie Druid creature token.
> Renew — {B}, Exile this card from your graveyard: Put a +1/+1 counter on target creature. Activate only as a sorcery.

**P162d** — for `counters` the engine would bring:
**Gallia, Tragic Host** {1}{B} — Legendary Creature — Zombie Satyr 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> {4}{B}, Exile another creature card from your graveyard: Return this card from your graveyard to the battlefield tapped with a +1/+1 counter on her.

**P162e** — for `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` the engine would bring:
**Decoction Module** {2} — Artifact
> Whenever a creature you control enters, you get {E} (an energy counter).
> {4}, {T}: Return target creature you control to its owner's hand.

**P162f** — for `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` the engine would bring:
**Grief Tyrant** {5}{B/R} — Creature — Horror 8/8
> This creature enters with four -1/-1 counters on it.
> When this creature dies, put a -1/-1 counter on target creature for each -1/-1 counter on this creature.

---

### C163
**Wand of Orcus** {2}{B} — Legendary Artifact — Equipment
> Whenever equipped creature attacks or blocks, it and Zombies you control gain deathtouch until end of turn.
> Whenever equipped creature deals combat damage to a player, create that many 2/2 black Zombie creature tokens.
> Equip {3}

The engine says it looks for: `evasion`, `tribe-zombie`

**P163a** — for `evasion` the engine would bring:
**Liege of the Pit** {5}{B}{B}{B} — Creature — Demon 7/7
> Flying, trample
> At the beginning of your upkeep, sacrifice a creature other than this creature. If you can't, this creature deals 7 damage to you.
> Morph {B}{B}{B}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P163b** — for `evasion` the engine would bring:
**Reconstructed Thopter** {3} — Artifact Creature — Thopter 2/1
> Flying
> Unearth {2} ({2}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P163c** — for `tribe-zombie` the engine would bring:
**Shambling Ghoul** {1}{B} — Creature — Zombie 2/3
> This creature enters tapped.

**P163d** — for `tribe-zombie` the engine would bring:
**Slitherhead** {B/G} — Creature — Plant Zombie 1/1
> Scavenge {0} ({0}, Exile this card from your graveyard: Put a number of +1/+1 counters equal to this card's power on target creature. Scavenge only as a sorcery.)

---

### C164
**Trapjaw Tyrant** {3}{W}{W} — Creature — Dinosaur 5/5
> Enrage — Whenever this creature is dealt damage, exile target creature an opponent controls until this creature leaves the battlefield.

The engine says it looks for: `self-damage`

**P164a** — for `self-damage` the engine would bring:
**Samite Archer** {1}{W}{U} — Creature — Human Cleric Archer 1/1
> {T}: Prevent the next 1 damage that would be dealt to any target this turn.
> {T}: This creature deals 1 damage to any target.

**P164b** — for `self-damage` the engine would bring:
**Masticore** {4} — Artifact Creature — Masticore 4/4
> At the beginning of your upkeep, sacrifice this creature unless you discard a card.
> {2}: This creature deals 1 damage to target creature.
> {2}: Regenerate this creature.

---

### C165
**Wave Goodbye** {2}{U}{U} — Sorcery
> Return each creature without a +1/+1 counter on it to its owner's hand.

The engine says it looks for: `counters`

**P165a** — for `counters` the engine would bring:
**Naga Fleshcrafter** {3}{U} — Creature — Snake Shapeshifter 0/0
> You may have this creature enter as a copy of any creature on the battlefield.
> Renew — {2}{U}, Exile this card from your graveyard: Put a +1/+1 counter on target nonlegendary creature you control. Each other creature you control becomes a copy of that creature until end of turn. Activate only as a sorcery.

**P165b** — for `counters` the engine would bring:
**Stratus Dancer** {1}{U} — Creature — Djinn Monk 2/1
> Flying
> Megamorph {1}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
> When this creature is turned face up, counter target instant or sorcery spell.

---

### C166
**Creakwood Liege** {1}{B/G}{B/G}{B/G} — Creature — Horror 2/2
> Other black creatures you control get +1/+1.
> Other green creatures you control get +1/+1.
> At the beginning of your upkeep, you may create a 1/1 black and green Worm creature token.

The engine says it looks for: `has:creature+black`, `has:creature+green`

**P166a** — for `has:creature+black` the engine would bring:
**Wall of Limbs** {2}{B} — Creature — Zombie Wall 0/3
> Defender (This creature can't attack.)
> Whenever you gain life, put a +1/+1 counter on this creature.
> {5}{B}{B}, Sacrifice this creature: Target player loses X life, where X is this creature's power.

**P166b** — for `has:creature+black` the engine would bring:
**Concealing Curtains // Revealing Eye** {B} — Creature — Wall // Creature — Eye Horror 0/4
> Defender
> {2}{B}: Transform this creature. Activate only as a sorcery. // Menace
> When this creature transforms into Revealing Eye, target opponent reveals their hand. You may choose a nonland card from it. If you do, that player discards that card, then draws a card.

**P166c** — for `has:creature+green` the engine would bring:
**Nantuko Shaman** {2}{G} — Creature — Insect Shaman 3/2
> When this creature enters, if you control no tapped lands, draw a card.
> Suspend 1—{2}{G}{G} (Rather than cast this card from your hand, you may pay {2}{G}{G} and exile it with a time counter on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)

**P166d** — for `has:creature+green` the engine would bring:
**Powerful Broker** {2}{G} — Creature — Human Villain 3/3
> {T}: For each kind of counter on target permanent or player, give that permanent or player another counter of that kind. Activate only as a sorcery.

---

### C167
**Whiskervale Forerunner** {3}{W} — Creature — Mouse Bard 3/4
> Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, look at the top five cards of your library. You may reveal a creature card with mana value 3 or less from among them. You may put it onto the battlefield if it's your turn. If you don't put it onto the battlefield, put it into your hand. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `has:card+heroic|valiant-abilities`, `valiant-abilities`

**P167a** — for `valiant-abilities` the engine would bring:
**Conduit Goblin** {R}{W} — Creature — Goblin Warrior 2/2
> When this creature enters, you get {E}{E} (two energy counters).
> At the beginning of combat on your turn, you may pay {E}. If you do, another target creature you control gets +1/+0 and gains haste until end of turn.

**P167b** — for `valiant-abilities` the engine would bring:
**Weapons Vendor** {3}{W} — Creature — Human Artificer 2/2
> When this creature enters, draw a card.
> At the beginning of combat on your turn, if you control an Equipment, you may pay {1}. When you do, attach target Equipment you control to target creature you control.

**P167c** — for `has:card+heroic|valiant-abilities` the engine would bring:
**Protect // Serve** {2}{W} // {1}{U} — Instant // Instant
> Target creature gets +2/+4 until end of turn.
> Fuse (You may cast one or both halves of this card from your hand.) // Target creature gets -6/-0 until end of turn.
> Fuse (You may cast one or both halves of this card from your hand.)

**P167d** — for `has:card+heroic|valiant-abilities` the engine would bring:
**Celestial Mantle** {3}{W}{W}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +3/+3.
> Whenever enchanted creature deals combat damage to a player, double its controller's life total.

---

### C168
**Hidden Stockpile** {W}{B} — Enchantment
> Revolt — At the beginning of your end step, if a permanent left the battlefield under your control this turn, create a 1/1 colorless Servo artifact creature token.
> {1}, Sacrifice a creature: Scry 1.

The engine says it looks for: `death-trigger`, `tokens`, `sac-outlet`, `death-payoff`

**P168a** — for `death-payoff` the engine would bring:
**Shadows of the Past** {1}{B} — Enchantment
> Whenever a creature dies, scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> {4}{B}: Each opponent loses 2 life and you gain 2 life. Activate only if there are four or more creature cards in your graveyard.

**P168b** — for `death-payoff` the engine would bring:
**The Cauldron of Eternity** {10}{B}{B} — Legendary Artifact
> This spell costs {2} less to cast for each creature card in your graveyard.
> Whenever a creature you control dies, put it on the bottom of its owner's library.
> {2}{B}, {T}, Pay 2 life: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.

**P168c** — for `tokens` the engine would bring:
**Valorous Steed** {4}{W} — Creature — Unicorn 3/3
> Vigilance (Attacking doesn't cause this creature to tap.)
> When this creature enters, create a 2/2 white Knight creature token with vigilance.

**P168d** — for `tokens` the engine would bring:
**Assembly Specialist** {1}{W} — Artifact Creature — Borg 1/1
> When this creature enters, create a 1/1 colorless Borg artifact creature token.

**P168e** — for `death-trigger` the engine would bring:
**Death's-Head Buzzard** {1}{B}{B} — Creature — Bird 2/1
> Flying
> When this creature dies, all creatures get -1/-1 until end of turn.

**P168f** — for `death-trigger` the engine would bring:
**Imperious Oligarch** {W}{B} — Creature — Human Cleric 2/1
> Vigilance
> Afterlife 1 (When this creature dies, create a 1/1 white and black Spirit creature token with flying.)

---

### C169
**Connive // Concoct** {2}{U/B}{U/B} // {3}{U}{B} — Sorcery // Sorcery
> Gain control of target creature with power 2 or less. // Surveil 3, then return a creature card from your graveyard to the battlefield.

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:creature+mv>=5`

**P169a** — for `discard` the engine would bring:
**Atemsis, All-Seeing** {3}{U}{U}{U} — Legendary Creature — Sphinx 4/5
> Flying
> {2}{U}, {T}: Draw two cards, then discard a card.
> Whenever Atemsis deals damage to an opponent, you may reveal your hand. If cards with at least six different mana values are revealed this way, that player loses the game.

**P169b** — for `discard` the engine would bring:
**Bloodsoaked Altar** {4}{B}{B} — Artifact
> {T}, Pay 2 life, Discard a card, Sacrifice a creature: Create a 5/5 black Demon creature token with flying. Activate only as a sorcery.

**P169c** — for `mill` the engine would bring:
**Summon Undead** {4}{B} — Sorcery
> You may mill three cards. Then return a creature card from your graveyard to the battlefield. (To mill a card, put the top card of your library into your graveyard.)

**P169d** — for `mill` the engine would bring:
**Warlock Class** {B} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> At the beginning of your end step, if a creature died this turn, each opponent loses 1 life.
> {1}{B}: Level 2
> When this Class becomes level 2, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> {6}{B}: Level 3
> At the beginning of your end step, each opponent loses life equal to the life they lost this turn. (Damage causes loss of life.)

**P169e** — for `has:creature+mv>=5` the engine would bring:
**Mr. Foxglove** {2}{G}{W}{U} — Legendary Creature — Fox Rogue 3/5
> Lifelink
> Whenever Mr. Foxglove attacks, draw cards equal to the number of cards in defending player's hand minus the number of cards in your hand. If you didn't draw cards this way, you may put a creature card from your hand onto the battlefield.

**P169f** — for `has:creature+mv>=5` the engine would bring:
**Street Wraith** {3}{B}{B} — Creature — Wraith 3/4
> Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
> Cycling—Pay 2 life. (Pay 2 life, Discard this card: Draw a card.)

---

### C170
**Dukhara Scavenger** {5}{B} — Creature — Crocodile 4/6
> When this creature enters, you may put target artifact or creature card from your graveyard on top of your library.

The engine says it looks for: `graveyard`, `mill`

**P170a** — for `graveyard` the engine would bring:
**Chromium, the Mutable** {4}{W}{U}{B} — Legendary Creature — Elder Dragon 7/7
> Flash
> This spell can't be countered.
> Flying
> Discard a card: Until end of turn, Chromium becomes a Human with base power and toughness 1/1, loses all abilities, and gains hexproof. It can't be blocked this turn.

**P170b** — for `graveyard` the engine would bring:
**Shriek, Treblemaker** {2}{B/R} — Legendary Creature — Mutant Villain 2/3
> At the beginning of your first main phase, you may discard a card. When you do, target creature can't block this turn.
> Sonic Blast — Whenever a creature an opponent controls dies, Shriek deals 1 damage to that player.

**P170c** — for `mill` the engine would bring:
**Cruel Somnophage // Can't Wake Up** {1}{B} // {1}{U} — Creature — Nightmare // Sorcery — Adventure */*
> Cruel Somnophage's power and toughness are each equal to the number of creature cards in all graveyards. // Target player mills four cards. (Then exile this card. You may cast the creature later from exile.)

**P170d** — for `mill` the engine would bring:
**Necromancer's Assistant** {2}{B} — Creature — Zombie 3/1
> When this creature enters, mill three cards.
