# Pairing audit cycle-021b, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-021b/A2.txt.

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

### C071
**Bone-Cairn Butcher** {1}{R}{W}{B} — Creature — Demon 4/4
> Mobilize 2 (Whenever this creature attacks, create two tapped and attacking 1/1 red Warrior creature tokens. Sacrifice them at the beginning of the next end step.)
> Attacking tokens you control have deathtouch.

The engine says it looks for: `tokens`, `fixing`

**P071a** — for `fixing` the engine would bring:
**Gruul Cluestone** {3} — Artifact
> {T}: Add {R} or {G}.
> {R}{G}, {T}, Sacrifice this artifact: Draw a card.

**P071b** — for `fixing` the engine would bring:
**Aang's Journey** {2} — Sorcery — Lesson
> Kicker {2} (You may pay an additional {2} as you cast this spell.)
> Search your library for a basic land card. If this spell was kicked, instead search your library for a basic land card and a Shrine card. Reveal those cards, put them into your hand, then shuffle.
> You gain 2 life.

**P071c** — for `tokens` the engine would bring:
**Dutiful Replicator** {3} — Artifact Creature — Assembly-Worker 3/2
> When this creature enters, you may pay {1}. When you do, create a token that's a copy of target token you control not named Dutiful Replicator.

**P071d** — for `tokens` the engine would bring:
**Invasion of Alara // Awaken the Maelstrom** {W}{U}{B}{R}{G} — Battle — Siege // Sorcery
> When this Siege enters, exile cards from the top of your library until you exile two nonland cards with mana value 4 or less. You may cast one of those two cards without paying its mana cost. Put one of them into your hand. Then put the other cards exiled this way on the bottom of your library in a random order. // Awaken the Maelstrom is all colors.
> Target player draws two cards. You may put an artifact card from your hand onto the battlefield. Create a token that's a copy of a permanent you control. Distribute three +1/+1 counters among one, two, or three creatures you control. Destroy target permanent an opponent controls.

---

### C072
**Iridescent Vinelasher** {B} — Creature — Lizard Assassin 1/2
> Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
> Landfall — Whenever a land you control enters, this creature deals 1 damage to target opponent.

The engine says it looks for: `landfall`

**P072a** — for `landfall` the engine would bring:
**Thalia and The Gitrog Monster** {1}{W}{B}{G} — Legendary Creature — Human Frog Horror 4/4
> First strike, deathtouch
> You may play an additional land on each of your turns.
> Creatures and nonbasic lands your opponents control enter tapped.
> Whenever Thalia and The Gitrog Monster attacks, sacrifice a creature or land, then draw a card.

**P072b** — for `landfall` the engine would bring:
**Bitterthorn, Nissa's Animus** {3} — Legendary Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +1/+1.
> Whenever equipped creature attacks, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> Equip {3}

---

### C073
**Adrix and Nev, Twincasters** {2}{G}{U} — Legendary Creature — Merfolk Wizard 2/2
> Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
> If one or more tokens would be created under your control, twice that many of those tokens are created instead.

The engine says it looks for: `tokens`

**P073a** — for `tokens` the engine would bring:
**Aether Mutation** {3}{G}{U} — Sorcery
> Return target creature to its owner's hand. Create X 1/1 green Saproling creature tokens, where X is that creature's mana value.

**P073b** — for `tokens` the engine would bring:
**Elven Bow** {G} — Artifact — Equipment
> When this Equipment enters, you may pay {2}. If you do, create a 1/1 green Elf Warrior creature token, then attach this Equipment to it.
> Equipped creature gets +1/+2 and has reach.
> Equip {3}

---

### C074
**Devil Dinosaur** {2}{G}{G} — Legendary Creature — Dinosaur 5/5
> Trample
> Other Dinosaurs you control get +1/+1 and have hexproof. (They can't be the targets of spells or abilities your opponents control.)

The engine says it looks for: `tribe-dinosaur`

**P074a** — for `tribe-dinosaur` the engine would bring:
**Spike-Tailed Ceratops** {4}{G} — Creature — Dinosaur 4/4
> This creature can block an additional creature each combat.

**P074b** — for `tribe-dinosaur` the engine would bring:
**Woodland Changeling** {1}{G} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)

---

### C075
**Glamdring, Foe-hammer // Gleam of Death** {2} // {3}{U} — Legendary Artifact — Equipment // Sorcery — Adventure
> Instant and sorcery spells you cast cost {X} less to cast, where X is equipped creature's power.
> Equip {2} // Mill six cards, then put all instant and sorcery cards from among them into your hand. (Then exile this card. You may cast the artifact later from exile.)

The engine says it looks for: `spells`

**P075a** — for `spells` the engine would bring:
**Vivisurgeon's Insight** {3}{U}{U} — Sorcery
> Draw three cards. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P075b** — for `spells` the engine would bring:
**Filter Out** {1}{U}{U} — Instant
> Return all noncreature, nonland permanents to their owners' hands.

---

### C076
**Soulreaper of Mogis** {2}{B} — Enchantment Creature — Minotaur Shaman 2/3
> {2}{B}, Sacrifice a creature: Draw a card.

The engine says it looks for: `tokens`, `death-trigger`, `sacrifice-fodder`, `death-payoff`

**P076a** — for `sacrifice-fodder` the engine would bring:
**Vampire Socialite** {B}{R} — Creature — Vampire Noble 2/2
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, if an opponent lost life this turn, put a +1/+1 counter on each other Vampire you control.
> As long as an opponent lost life this turn, each other Vampire you control enters with an additional +1/+1 counter on it.

**P076b** — for `sacrifice-fodder` the engine would bring:
**Zurgo Stormrender** {R}{W}{B} — Legendary Creature — Orc Warrior 3/3
> Mobilize 1 (Whenever this creature attacks, create a tapped and attacking 1/1 red Warrior creature token. Sacrifice it at the beginning of the next end step.)
> Whenever a creature token you control leaves the battlefield, draw a card if it was attacking. Otherwise, each opponent loses 1 life.

**P076c** — for `death-trigger` the engine would bring:
**Obstinate Gargoyle** {1}{W}{B} — Artifact Creature — Gargoyle 2/2
> This creature has flying as long as it's modified. (Equipment, Auras you control, and counters are modifications.)
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P076d** — for `death-trigger` the engine would bring:
**Fearsome Goblin Pair** {2}{B/R} — Creature — Goblin Soldier 1/1
> When this creature dies, amass Goblins 4. (Put four +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

**P076e** — for `tokens` the engine would bring:
**Glaring Fleshraker** {2}{C} — Creature — Eldrazi Drone 2/2
> Whenever you cast a colorless spell, create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."
> Whenever another colorless creature you control enters, this creature deals 1 damage to each opponent.

**P076f** — for `tokens` the engine would bring:
**Sultai Monument** {2} — Artifact
> When this artifact enters, search your library for a basic Swamp, Forest, or Island card, reveal it, put it into your hand, then shuffle.
> {2}{B}{G}{U}, {T}, Sacrifice this artifact: Create two 2/2 black Zombie Druid creature tokens. Activate only as a sorcery.

---

### C077
**Xu-Ifit, Osteoharmonist** {1}{B}{B} — Legendary Creature — Human Wizard 2/3
> {T}: Return target creature card from your graveyard to the battlefield. It's a Skeleton in addition to its other types and has no abilities. Activate only as a sorcery.

The engine says it looks for: `graveyard`, `discard`, `mill`, `has:creature+mv>=5`

**P077a** — for `mill` the engine would bring:
**Koma's Faithful** {2}{B} — Creature — Elf Cleric 3/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> When this creature dies, each player mills three cards. (They each put the top three cards of their library into their graveyard.)

**P077b** — for `mill` the engine would bring:
**Cauldron's Gift** {4}{B} — Sorcery
> Adamant — If at least three black mana was spent to cast this spell, mill four cards.
> You may choose a creature card in your graveyard. If you do, return it to the battlefield with an additional +1/+1 counter on it.

**P077c** — for `has:creature+mv>=5` the engine would bring:
**Accomplished Automaton** {7} — Artifact Creature — Construct 5/7
> Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)

**P077d** — for `has:creature+mv>=5` the engine would bring:
**Twisted Abomination** {5}{B} — Creature — Zombie Mutant 5/3
> {B}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)
> Swampcycling {2} ({2}, Discard this card: Search your library for a Swamp card, reveal it, put it into your hand, then shuffle.)

**P077e** — for `discard` the engine would bring:
**Stromkirk Condemned** {B}{B} — Creature — Vampire Horror 2/2
> Discard a card: Vampires you control get +1/+1 until end of turn. Activate only once each turn.

**P077f** — for `discard` the engine would bring:
**Abomination of Gudul** {3}{B}{G}{U} — Creature — Horror 3/4
> Flying
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Morph {2}{B}{G}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

---

### C078
**Keeper of Secrets** {5}{R} — Creature — Demon 6/4
> First strike, haste
> Symphony of Pain — Whenever you cast a spell from anywhere other than your hand, this creature deals damage equal to that spell's mana value to target opponent.

The engine says it looks for: `cast-from-exile`, `graveyard-ability`

**P078a** — for `cast-from-exile` the engine would bring:
**Magmatic Channeler** {1}{R} — Creature — Human Wizard 1/3
> As long as there are four or more instant and/or sorcery cards in your graveyard, this creature gets +3/+1.
> {T}, Discard a card: Exile the top two cards of your library, then choose one of them. You may play that card this turn.

**P078b** — for `cast-from-exile` the engine would bring:
**Stromkirk Occultist** {2}{R} — Creature — Vampire Horror 3/2
> Trample
> Whenever this creature deals combat damage to a player, exile the top card of your library. Until end of turn, you may play that card.
> Madness {1}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P078c** — for `graveyard-ability` the engine would bring:
**Decaying Time Loop** {3}{R} — Instant
> Discard all the cards in your hand, then draw that many cards.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

**P078d** — for `graveyard-ability` the engine would bring:
**Buried Treasure** {2} — Artifact — Treasure
> {T}, Sacrifice this artifact: Add one mana of any color.
> {5}, Exile this card from your graveyard: Discover 5. Activate only as a sorcery. (Exile cards from the top of your library until you exile a nonland card with mana value 5 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

---

### C079
**Verity Circle** {2}{U} — Enchantment
> Whenever a creature an opponent controls becomes tapped, if it isn't being declared as an attacker, you may draw a card.
> {4}{U}: Tap target creature without flying.

The engine says it looks for: `tapper`

**P079a** — for `tapper` the engine would bring:
**Crashing Wave** {U}{U} — Sorcery
> As an additional cost to cast this spell, waterbend {X}. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)
> Tap up to X target creatures, then distribute three stun counters among any number of tapped creatures your opponents control. (If a permanent with a stun counter would become untapped, remove one from it instead.)

**P079b** — for `tapper` the engine would bring:
**Stormscape Apprentice** {U} — Creature — Human Wizard 1/1
> {W}, {T}: Tap target creature.
> {B}, {T}: Target player loses 1 life.

---

### C080
**Summon: Esper Ramuh** {2}{R}{R} — Enchantment Creature — Saga Wizard 3/3
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Judgment Bolt — This creature deals damage equal to the number of noncreature, nonland cards in your graveyard to target creature an opponent controls.
> II, III — Wizards you control get +1/+0 until end of turn.

The engine says it looks for: `graveyard`, `tribe-wizard`, `mill`, `discard`

**P080a** — for `tribe-wizard` the engine would bring:
**Tempest Angler** {1}{U/R}{U/R} — Creature — Otter Wizard 2/2
> Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

**P080b** — for `tribe-wizard` the engine would bring:
**Shantotto, Tactician Magician** {1}{U}{R} — Legendary Creature — Dwarf Wizard 0/4
> Whenever you cast a noncreature spell, Shantotto gets +X/+0 until end of turn, where X is the amount of mana spent to cast that spell. If X is 4 or more, draw a card.

**P080c** — for `graveyard` the engine would bring:
**Codex Shredder** {1} — Artifact
> {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> {5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

**P080d** — for `graveyard` the engine would bring:
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

**P080e** — for `mill` the engine would bring:
**Necron Monolith** {7} — Artifact — Vehicle 7/7
> Flying, indestructible
> Eternity Gate — Whenever this Vehicle attacks, mill three cards. For each creature card milled this way, create a 2/2 black Necron Warrior artifact creature token.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

**P080f** — for `mill` the engine would bring:
**Millikin** {2} — Artifact Creature — Construct 0/1
> {T}, Mill a card: Add {C}. (Activate only as an instant. To mill a card, put the top card of your library into your graveyard.)

---

### C081
**Ark of Hunger** {2}{R}{W} — Artifact
> Whenever one or more cards leave your graveyard, this artifact deals 1 damage to each opponent and you gain 1 life.
> {T}: Mill a card. You may play that card this turn.

The engine says it looks for: `graveyard`, `graveyard-ability`, `mill`, `recursion`, `graveyard-exile`, `reanimation`

**P081a** — for `recursion` the engine would bring:
**Bereaved Survivor // Dauntless Avenger** {2}{W} — Creature — Human Peasant // Creature — Human Soldier 2/1
> When another creature you control dies, transform this creature. // Whenever this creature attacks, return target creature card with mana value 2 or less from your graveyard to the battlefield tapped and attacking.

**P081b** — for `recursion` the engine would bring:
**Boonweaver Giant** {6}{W} — Creature — Giant Monk 4/4
> When this creature enters, you may search your graveyard, hand, and/or library for an Aura card and put it onto the battlefield attached to this creature. If you search your library this way, shuffle.

**P081c** — for `graveyard` the engine would bring:
**Owlin Historian** {2}{W} — Creature — Bird Cleric 2/3
> Flying
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> Whenever one or more cards leave your graveyard, this creature gets +1/+1 until end of turn.

**P081d** — for `graveyard` the engine would bring:
**Network Terminal** {3} — Artifact
> {T}: Add one mana of any color.
> {1}, {T}, Tap another untapped artifact you control: Draw a card, then discard a card.

**P081e** — for `graveyard-exile` the engine would bring:
**Desdemona, Freedom's Edge** {2}{R}{W} — Legendary Creature — Human Rogue 3/4
> Vigilance
> Whenever Desdemona attacks, target creature card in your graveyard that's an artifact or that has mana value 3 or less gains escape until end of turn. The escape cost is equal to its mana cost plus exile two other cards from your graveyard. (You may cast it from your graveyard for its escape cost this turn.)

**P081f** — for `graveyard-exile` the engine would bring:
**Harvest Pyre** {1}{R} — Instant
> As an additional cost to cast this spell, exile X cards from your graveyard.
> Harvest Pyre deals X damage to target creature.

---

### C082
**Necropotence** {B}{B}{B} — Enchantment
> Skip your draw step.
> Whenever you discard a card, exile that card from your graveyard.
> Pay 1 life: Exile the top card of your library face down. Put that card into your hand at the beginning of your next end step.

The engine says it looks for: `lifegain`

**P082a** — for `lifegain` the engine would bring:
**Relic Vial** {3} — Artifact
> {2}, {T}, Sacrifice a creature: Draw a card.
> As long as you control a Cleric, this artifact has "Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life."

**P082b** — for `lifegain` the engine would bring:
**Unbreakable Bond** {4}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield with a lifelink counter on it.

---

### C083
**Seething Pathblazer** {2}{R} — Creature — Elemental Warrior 2/2
> Sacrifice an Elemental: This creature gets +2/+0 and gains first strike until end of turn.

The engine says it looks for: `tribe-elemental`, `has:elemental|elemental_token+sacrifice-fodder`, `death-payoff`

**P083a** — for `tribe-elemental` the engine would bring:
**Tilonalli's Summoner** {1}{R} — Creature — Human Shaman 1/1
> Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
> Whenever this creature attacks, you may pay {X}{R}. If you do, create X 1/1 red Elemental creature tokens that are tapped and attacking. At the beginning of the next end step, exile those tokens unless you have the city's blessing.

**P083b** — for `tribe-elemental` the engine would bring:
**Firefiend Elemental** {3}{R} — Creature — Elemental 3/2
> Haste (This creature can attack and {T} as soon as it comes under your control.)
> Renown 1 (When this creature deals combat damage to a player, if it isn't renowned, put a +1/+1 counter on it and it becomes renowned.)

**P083c** — for `death-payoff` the engine would bring:
**Sorcerer's Broom** {2} — Artifact Creature — Spirit 2/1
> Whenever you sacrifice another permanent, you may pay {3}. If you do, create a token that's a copy of this creature.

**P083d** — for `death-payoff` the engine would bring:
**Zhao, Ruthless Admiral** {2}{B/R}{B/R} — Legendary Creature — Human Soldier 3/4
> Firebending 2 (Whenever this creature attacks, add {R}{R}. This mana lasts until end of combat.)
> Whenever you sacrifice another permanent, creatures you control get +1/+0 until end of turn.

**P083e** — for `has:elemental|elemental_token+sacrifice-fodder` the engine would bring:
**Explosive Prodigy** {1}{R} — Creature — Elemental Sorcerer 1/1
> Vivid — When this creature enters, it deals X damage to target creature an opponent controls, where X is the number of colors among permanents you control.

**P083f** — for `has:elemental|elemental_token+sacrifice-fodder` the engine would bring:
**Elemental Mastery** {3}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature has "{T}: Create X 1/1 red Elemental creature tokens with haste, where X is this creature's power. Exile them at the beginning of the next end step."

---

### C084
**Outpace Oblivion** {2}{R} — Enchantment
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> When this enchantment enters, it deals 5 damage to up to one target creature or planeswalker.
> {2}, Sacrifice this enchantment: It deals 2 damage to each player who doesn't have max speed.

The engine says it looks for: `drain`

**P084a** — for `drain` the engine would bring:
**Keldon Marauders** {1}{R} — Creature — Human Warrior 3/3
> Vanishing 2 (This creature enters with two time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
> When this creature enters or leaves the battlefield, it deals 1 damage to target player or planeswalker.

**P084b** — for `drain` the engine would bring:
**Reaver Titan** {7} — Artifact — Vehicle 10/10
> Void Shields — Protection from mana value 3 or less
> Gatling Blaster — Whenever this Vehicle attacks, it deals 5 damage to each opponent.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C085
**Malakir Rebirth // Malakir Mire** {B} — Instant // Land
> Choose target creature. You lose 2 life. Until end of turn, that creature gains "When this creature dies, return it to the battlefield tapped under its owner's control." // This land enters tapped.
> {T}: Add {B}.

The engine says it looks for: `etb`

**P085a** — for `etb` the engine would bring:
**Vampiric Spirit** {2}{B}{B} — Creature — Spirit 4/3
> Flying
> When this creature enters, you lose 4 life.

**P085b** — for `etb` the engine would bring:
**Charred Graverobber** {2}{B} — Creature — Skeleton Mercenary 3/1
> When this creature enters, return target outlaw card from your graveyard to your hand.
> Escape—{3}{B}{B}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
> This creature escapes with a +1/+1 counter on it.

---

### C086
**Kolodin, Triumph Caster** {R}{W} — Legendary Creature — Human Pilot 2/3
> Mounts and Vehicles you control have haste.
> Whenever a Mount you control enters, it becomes saddled until end of turn.
> Whenever a Vehicle you control enters, it becomes an artifact creature until end of turn.

The engine says it looks for: `vehicles`, `tribe-mount`, `has:mount`

**P086a** — for `vehicles` the engine would bring:
**Cloudspire Skycycle** {2}{R}{W} — Artifact — Vehicle 2/3
> Flying
> When this Vehicle enters, distribute two +1/+1 counters among one or two other target Vehicles and/or creatures you control.
> Crew 1

**P086b** — for `vehicles` the engine would bring:
**War Balloon** {2}{R} — Artifact — Vehicle 4/3
> Flying
> {1}: Put a fire counter on this Vehicle.
> As long as this Vehicle has three or more fire counters on it, it's an artifact creature.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P086c** — for `tribe-mount` the engine would bring:
**Bounding Felidar** {5}{W} — Creature — Cat Beast Mount 4/7
> Whenever this creature attacks while saddled, put a +1/+1 counter on each other creature you control. You gain 1 life for each of those creatures.
> Saddle 2 (Tap any number of other creatures you control with total power 2 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

**P086d** — for `tribe-mount` the engine would bring:
**Impostor of the Sixth Pride** {1}{W} — Creature — Shapeshifter 3/1
> Changeling (This card is every creature type.)

**P086e** — for `has:mount` the engine would bring:
**Bridled Bighorn** {3}{W} — Creature — Sheep Mount 3/4
> Vigilance
> Whenever this creature attacks while saddled, create a 1/1 white Sheep creature token.
> Saddle 2 (Tap any number of other creatures you control with total power 2 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

**P086f** — for `has:mount` the engine would bring:
**Changeling Hero** {4}{W} — Creature — Shapeshifter 4/4
> Changeling (This card is every creature type.)
> Champion a creature (When this enters, sacrifice it unless you exile another creature you control. When this leaves the battlefield, that card returns to the battlefield.)
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)

---

### C087
**Purple Dragon Punks** {1}{R} — Creature — Human Rogue 2/2
> {T}: Add {R}. Spend this mana only to cast an artifact spell or to activate an ability.

The engine says it looks for: `has:artifact`, `activated-ability`

**P087a** — for `activated-ability` the engine would bring:
**Lesser Masticore** {2} — Artifact Creature — Masticore 2/2
> As an additional cost to cast this spell, discard a card.
> {4}: This creature deals 1 damage to target creature.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P087b** — for `activated-ability` the engine would bring:
**Fervent Paincaster** {2}{R} — Creature — Human Wizard 3/1
> {T}: This creature deals 1 damage to target player or planeswalker.
> {T}, Exert this creature: It deals 1 damage to target creature. (An exerted creature won't untap during your next untap step.)

**P087c** — for `has:artifact` the engine would bring:
**Phyrexian Digester** {3} — Artifact Creature — Phyrexian Construct 2/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P087d** — for `has:artifact` the engine would bring:
**Slash Panther** {4}{R/P} — Artifact Creature — Phyrexian Cat 4/2
> ({R/P} can be paid with either {R} or 2 life.)
> Haste

---

### C088
**Network Terminal** {3} — Artifact
> {T}: Add one mana of any color.
> {1}, {T}, Tap another untapped artifact you control: Draw a card, then discard a card.

The engine says it looks for: `artifacts`, `graveyard-ability`

**P088a** — for `graveyard-ability` the engine would bring:
**Sentinel's Eyes** {W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has vigilance.
> Escape—{W}, Exile two other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

**P088b** — for `graveyard-ability` the engine would bring:
**Wolfbat** {2}{B} — Creature — Wolf Bat 2/2
> Flying
> Whenever you draw your second card each turn, you may pay {B}. If you do, return this card from your graveyard to the battlefield with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)

**P088c** — for `artifacts` the engine would bring:
**Emergency Weld** {1}{B} — Sorcery
> Return target artifact or creature card from your graveyard to your hand. Create a 1/1 colorless Soldier artifact creature token.

**P088d** — for `artifacts` the engine would bring:
**Shrine of Piercing Vision** {2} — Artifact
> At the beginning of your upkeep and whenever you cast a blue spell, put a charge counter on this artifact.
> {T}, Sacrifice this artifact: Look at the top X cards of your library, where X is the number of charge counters on this artifact. Put one of those cards into your hand and the rest on the bottom of your library in any order.

---

### C089
**Mortuary** {3}{B} — Enchantment
> Whenever a creature is put into your graveyard from the battlefield, put that card on top of your library.

The engine says it looks for: `sac-outlet`, `etb`

**P089a** — for `sac-outlet` the engine would bring:
**Lord Skitter's Butcher** {2}{B} — Creature — Rat Peasant 2/3
> When this creature enters, choose one —
> • Create a 1/1 black Rat creature token with "This token can't block."
> • You may sacrifice another creature. If you do, scry 2, then draw a card.
> • Creatures you control gain menace until end of turn.

**P089b** — for `sac-outlet` the engine would bring:
**Shilgengar, Sire of Famine** {3}{B}{B} — Legendary Creature — Elder Demon 6/6
> Flying
> Sacrifice another creature: Create a Blood token. If you sacrificed an Angel this way, create a number of Blood tokens equal to its toughness instead.
> {W/B}{W/B}{W/B}, Sacrifice six Blood tokens: Return each creature card from your graveyard to the battlefield with a finality counter on it. Those creatures are Vampires in addition to their other types.

**P089c** — for `etb` the engine would bring:
**Insatiable Frugivore** {3}{B} — Creature — Rat Berserker 2/4
> When this creature enters, create a Food token, then you may exile three cards from your graveyard. If you do, repeat this process.
> {3}{B}, Sacrifice X Foods: Creatures you control get +X/+0 and gain menace until end of turn.

**P089d** — for `etb` the engine would bring:
**Aetherborn Marauder** {3}{B} — Creature — Aetherborn Rogue 2/2
> Flying, lifelink
> When this creature enters, move any number of +1/+1 counters from other permanents you control onto this creature.

---

### C090
**Raven Eagle** {2}{B} — Creature — Bird Assassin 2/3
> Flying
> Whenever this creature enters or attacks, exile up to one target card from a graveyard. If a creature card is exiled this way, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Whenever you draw your second card each turn, each opponent loses 1 life and you gain 1 life.

The engine says it looks for: `extra-draw`

**P090a** — for `extra-draw` the engine would bring:
**Golgari Cluestone** {3} — Artifact
> {T}: Add {B} or {G}.
> {B}{G}, {T}, Sacrifice this artifact: Draw a card.

**P090b** — for `extra-draw` the engine would bring:
**Abomination of Gudul** {3}{B}{G}{U} — Creature — Horror 3/4
> Flying
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Morph {2}{B}{G}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

---

### C091
**Cairn Wanderer** {4}{B} — Creature — Shapeshifter 4/4
> Changeling (This card is every creature type.)
> As long as a creature card with flying is in a graveyard, this creature has flying. The same is true for fear, first strike, double strike, deathtouch, haste, landwalk, lifelink, protection, reach, trample, shroud, and vigilance.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P091a** — for `mill` the engine would bring:
**Duskmantle Guildmage** {U}{B} — Creature — Human Wizard 2/2
> {1}{U}{B}: Whenever a card is put into an opponent's graveyard from anywhere this turn, that player loses 1 life.
> {2}{U}{B}: Target player mills two cards.

**P091b** — for `mill` the engine would bring:
**Resentful Revelation** {1}{B} — Sorcery
> Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> Flashback {6}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P091c** — for `discard` the engine would bring:
**Murmuring Volume** {3} — Artifact — Book
> {T}: Add one mana of any color.
> {2}, {T}, Discard a card: Draw a card.

**P091d** — for `discard` the engine would bring:
**Exsanguinator Cavalry** {2}{B} — Creature — Vampire Knight 2/3
> Menace, lifelink
> Whenever a Knight you control deals combat damage to a player, put a +1/+1 counter on that creature and create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P091e** — for `graveyard` the engine would bring:
**Appendage Amalgam** {2}{B} — Enchantment Creature — Horror 3/2
> Flash
> Whenever this creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P091f** — for `graveyard` the engine would bring:
**Great Intelligence's Plan** {4}{U}{B} — Sorcery
> Draw three cards. Then target opponent faces a villainous choice — They discard three cards, or you may cast a spell from your hand without paying its mana cost.

---

### C092
**Eldritch Immunity** {C} — Kindred Instant — Eldrazi
> Target creature you control gains protection from each color until end of turn.
> Overload {4}{C} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

The engine says it looks for: `colorless-mana`

**P092a** — for `colorless-mana` the engine would bring:
**Talisman of Resilience** {2} — Artifact
> {T}: Add {C}.
> {T}: Add {B} or {G}. This artifact deals 1 damage to you.

**P092b** — for `colorless-mana` the engine would bring:
**Basking Broodscale** {1}{G} — Creature — Eldrazi Lizard 2/2
> Devoid (This card has no color.)
> {1}{G}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
> Whenever one or more +1/+1 counters are put on this creature, you may create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

---

### C093
**Resurrection** {2}{W}{W} — Sorcery
> Return target creature card from your graveyard to the battlefield.

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:creature+mv>=5`

**P093a** — for `graveyard` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P093b** — for `graveyard` the engine would bring:
**Prudent Fateseer // Peer Review** {1}{W/U}{W/U} // {2}{W/U} — Creature — Dwarf Wizard // Sorcery 1/4
> This creature enters prepared.
> Whenever you scry or surveil, creatures you control get +1/+0 until end of turn. This ability triggers only once each turn. // Create a 2/2 colorless Wizard Soldier creature token named Cadet. Surveil 1.

**P093c** — for `discard` the engine would bring:
**Skeleton Key** {1} — Artifact — Equipment
> Equipped creature has skulk. (It can't be blocked by creatures with greater power.)
> Whenever equipped creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Equip {2}

**P093d** — for `discard` the engine would bring:
**Seasoned Hallowblade** {1}{W} — Creature — Human Warrior 3/1
> Discard a card: Tap this creature. It gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

**P093e** — for `mill` the engine would bring:
**Watcher of the Wayside** {3} — Artifact Creature — Golem 3/2
> When this creature enters, target player mills two cards. You gain 2 life. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

**P093f** — for `mill` the engine would bring:
**Millstone** {2} — Artifact
> {2}, {T}: Target player mills two cards.

---

### C094
**Strangling Soot** {2}{B} — Instant
> Destroy target creature with toughness 3 or less.
> Flashback {5}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`

**P094a** — for `discard` the engine would bring:
**Hangar Scrounger** {2}{R} — Creature — Dwarf Pilot 2/1
> Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
> Whenever this creature becomes tapped, you may discard a card. If you do, draw a card.

**P094b** — for `discard` the engine would bring:
**Sparkspitter** {2}{R} — Creature — Elemental Spellshaper 1/3
> {R}, {T}, Discard a card: Create a 3/1 red Elemental creature token named Spark Elemental. It has trample, haste, and "At the beginning of the end step, sacrifice this token."

**P094c** — for `mill` the engine would bring:
**Tribune of Rot** {1}{B/G}{B/G} — Creature — Elf Shaman 3/3
> Whenever this creature attacks, mill two cards. For each creature card milled this way, create a 1/1 green Saproling creature token.

**P094d** — for `mill` the engine would bring:
**Corpse Connoisseur** {4}{B} — Creature — Zombie Wizard 3/3
> When this creature enters, you may search your library for a creature card, put that card into your graveyard, then shuffle.
> Unearth {3}{B} ({3}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

---

### C095
**Victor Mancha, Runaway** {5} — Legendary Artifact Creature — Human Hero 4/4
> When Victor Mancha enters, exile target card from your graveyard. You may play it for as long as you control Victor Mancha.

The engine says it looks for: `mill`, `discard`

**P095a** — for `discard` the engine would bring:
**Great Intelligence's Plan** {4}{U}{B} — Sorcery
> Draw three cards. Then target opponent faces a villainous choice — They discard three cards, or you may cast a spell from your hand without paying its mana cost.

**P095b** — for `discard` the engine would bring:
**Advanced Stitchwing** {3}{U}{U} — Creature — Zombie Horror 3/4
> Flying
> {2}{U}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

**P095c** — for `mill` the engine would bring:
**Veteran Ice Climber** {1}{U} — Creature — Human Scout 1/3
> Vigilance
> This creature can't be blocked.
> Whenever this creature attacks, up to one target player mills cards equal to this creature's power. (They put that many cards from the top of their library into their graveyard.)

**P095d** — for `mill` the engine would bring:
**Skull Prophet** {B}{G} — Creature — Human Druid 3/1
> {T}: Add {B} or {G}.
> {T}: Mill two cards. (Put the top two cards of your library into your graveyard.)

---

### C096
**Razorkin Needlehead** {R}{R} — Creature — Human Assassin 2/2
> This creature has first strike during your turn.
> Whenever an opponent draws a card, this creature deals 1 damage to them.

The engine says it looks for: `opp-draw`

**P096a** — for `opp-draw` the engine would bring:
**Anvil of Bogardan** {2} — Artifact
> Players have no maximum hand size.
> At the beginning of each player's draw step, that player draws an additional card, then discards a card.

**P096b** — for `opp-draw` the engine would bring:
**Toil // Trouble** {2}{B} // {2}{R} — Sorcery // Sorcery
> Target player draws two cards and loses 2 life.
> Fuse (You may cast one or both halves of this card from your hand.) // Trouble deals damage to target player equal to the number of cards in that player's hand.
> Fuse (You may cast one or both halves of this card from your hand.)

---

### C097
**Colleen Wing, Street Samurai** {1}{W} — Legendary Creature — Human Samurai Hero 2/2
> Whenever you cast a spell that targets a creature you control, put a +1/+1 counter on Colleen Wing. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

The engine says it looks for: `heroic`

**P097a** — for `heroic` the engine would bring:
**Asha's Favor** {2}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature has flying, first strike, and vigilance.

**P097b** — for `heroic` the engine would bring:
**Will of the All-Hunter** {1}{W} — Instant
> Target creature gets +2/+2 until end of turn. If it's blocking, instead put two +1/+1 counters on it.
> Cycling {2} ({2}, Discard this card: Draw a card.)

---

### C098
**Sylvan Yeti** {2}{G}{G} — Creature — Yeti */4
> Sylvan Yeti's power is equal to the number of cards in your hand.

The engine says it looks for: `hand-size`

**P098a** — for `hand-size` the engine would bring:
**Brainstone** {1} — Artifact
> {2}, {T}, Sacrifice this artifact: Draw three cards, then put two cards from your hand on top of your library in any order.

**P098b** — for `hand-size` the engine would bring:
**Xyris, the Writhing Storm** {2}{G}{U}{R} — Legendary Creature — Snake Leviathan 3/5
> Flying
> Whenever an opponent draws a card except the first one they draw in each of their draw steps, create a 1/1 green Snake creature token.
> Whenever Xyris deals combat damage to a player, you and that player each draw that many cards.

---

### C099
**Commune with Evil** {2}{B} — Sorcery
> Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard. You gain 3 life.

The engine says it looks for: `graveyard`, `graveyard-ability`

**P099a** — for `graveyard-ability` the engine would bring:
**Ashnod's Harvester** {2} — Artifact Creature — Construct 3/1
> Whenever this creature attacks, exile target card from a graveyard.
> Unearth {1}{B} ({1}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P099b** — for `graveyard-ability` the engine would bring:
**Eviscerator's Insight** {1}{B} — Instant
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Draw two cards.
> Flashback {4}{B} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

**P099c** — for `graveyard` the engine would bring:
**Gutless Plunderer** {2}{B} — Creature — Skeleton Pirate 2/2
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> Raid — When this creature enters, if you attacked this turn, look at the top three cards of your library. You may put one of those cards back on top of your library. Put the rest into your graveyard.

**P099d** — for `graveyard` the engine would bring:
**Key to the City** {2} — Artifact
> {T}, Discard a card: Up to one target creature can't be blocked this turn.
> Whenever this artifact becomes untapped, you may pay {2}. If you do, draw a card.

---

### C100
**Case of the Stashed Skeleton** {1}{B} — Enchantment — Case
> When this Case enters, create a 2/1 black Skeleton creature token and suspect it. (It has menace and can't block.)
> To solve — You control no suspected Skeletons. (If unsolved, solve at the beginning of your end step.)
> Solved — {1}{B}, Sacrifice this Case: Search your library for a card, put it into your hand, then shuffle. Activate only as a sorcery.

The engine says it looks for: `sac-outlet`

**P100a** — for `sac-outlet` the engine would bring:
**Ravenous Squirrel** {B/G} — Creature — Squirrel 1/1
> Whenever you sacrifice an artifact or creature, put a +1/+1 counter on this creature.
> {1}{B}{G}, Sacrifice an artifact or creature: You gain 1 life and draw a card.

**P100b** — for `sac-outlet` the engine would bring:
**Hungry Ghoul** {1}{B} — Creature — Zombie 2/2
> {1}, Sacrifice another creature: Put a +1/+1 counter on this creature.

---

### C101
**Incubation Sac** {G} — Artifact
> This artifact enters with three oil counters on it.
> {4}, {T}, Remove an oil counter from this artifact: Create a 3/3 colorless Phyrexian Golem artifact creature token. Activate only as a sorcery.

The engine says it looks for: `oil`, `proliferate`

**P101a** — for `oil` the engine would bring:
**Atraxa's Skitterfang** {3} — Artifact Creature — Phyrexian Insect 2/2
> This creature enters with three oil counters on it.
> At the beginning of combat on your turn, you may remove an oil counter from this creature. When you do, target creature you control gains your choice of flying, vigilance, deathtouch, or lifelink until end of turn.

**P101b** — for `oil` the engine would bring:
**Lattice-Blade Mantis** {3}{G} — Creature — Phyrexian Insect 4/3
> This creature enters with two oil counters on it.
> Whenever this creature attacks, you may remove an oil counter from it. If you do, untap it and it gets +1/+1 until end of turn.

**P101c** — for `proliferate` the engine would bring:
**Glistening Sphere** {3} — Artifact
> This artifact enters tapped.
> When this artifact enters, proliferate.
> {T}: Add one mana of any color.
> Corrupted — {T}: Add three mana of any one color. Activate only if an opponent has three or more poison counters.

**P101d** — for `proliferate` the engine would bring:
**Courage in Crisis** {2}{G} — Sorcery
> Put a +1/+1 counter on target creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C102
**Skirsdag Flayer** {1}{B} — Creature — Human Cleric 1/1
> {3}{B}, {T}, Sacrifice a Human: Destroy target creature.

The engine says it looks for: `tribe-human`, `has:human|human_token+sacrifice-fodder`, `death-payoff`

**P102a** — for `has:human|human_token+sacrifice-fodder` the engine would bring:
**Pit Keeper** {1}{B} — Creature — Human Wizard 2/1
> When this creature enters, if you have four or more creature cards in your graveyard, you may return target creature card from your graveyard to your hand.

**P102b** — for `has:human|human_token+sacrifice-fodder` the engine would bring:
**Common Crook** {1}{B} — Creature — Human Rogue Villain 2/2
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P102c** — for `death-payoff` the engine would bring:
**Slaughter-Priest of Mogis** {B}{R} — Creature — Minotaur Shaman 2/2
> Whenever you sacrifice a permanent, this creature gets +2/+0 until end of turn.
> {2}, Sacrifice another creature or an enchantment: This creature gains first strike until end of turn.

**P102d** — for `death-payoff` the engine would bring:
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

**P102e** — for `tribe-human` the engine would bring:
**Wicked Guardian** {3}{B} — Creature — Human Noble 4/2
> When this creature enters, you may have it deal 2 damage to another creature you control. If you do, draw a card.

**P102f** — for `tribe-human` the engine would bring:
**Shinra Reinforcements** {2}{B} — Creature — Human Soldier 2/3
> When this creature enters, mill three cards and you gain 3 life. (To mill three cards, put the top three cards of your library into your graveyard.)

---

### C103
**Ghouls' Night Out** {3}{B}{B} — Sorcery
> For each player, choose a creature card in that player's graveyard. Put those cards onto the battlefield under your control. They're black Zombies in addition to their other colors and types and they gain decayed. (A creature with decayed can't block. When it attacks, sacrifice it at end of combat.)

The engine says it looks for: `graveyard`, `mill`, `discard`

**P103a** — for `graveyard` the engine would bring:
**Ludevic, Necrogenius // Olag, Ludevic's Hubris** {U}{B} — Legendary Creature — Human Wizard // Legendary Creature — Zombie 2/3
> Whenever Ludevic enters or attacks, mill a card.
> {X}{U}{U}{B}{B}, Exile X creature cards from your graveyard: Transform Ludevic. X can't be 0. Activate only as a sorcery. // As this creature transforms into Olag, Ludevic's Hubris, it becomes a copy of a creature card exiled with it, except its name is Olag, Ludevic's Hubris, it's 4/4, and it's a legendary blue and black Zombie in addition to its other colors and types. Put a number of +1/+1 counters on Olag equal to the number of creature cards exiled with it.

**P103b** — for `graveyard` the engine would bring:
**Primal Witchstalker** {1}{B}{G} — Creature — Wolf 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill four cards. When you do, return target land card from your graveyard to the battlefield tapped. (To mill four cards, put the top four cards of your library into your graveyard.)

**P103c** — for `discard` the engine would bring:
**Hell Mongrel** {3}{B} — Creature — Nightmare Dog 4/3
> Discard a card: This creature gets +1/+1 until end of turn.
> Madness {2}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P103d** — for `discard` the engine would bring:
**Flamecache Gecko** {1}{R} — Creature — Lizard Warlock 2/2
> When this creature enters, if an opponent lost life this turn, add {B}{R}.
> {1}{R}, Discard a card: Draw a card.

**P103e** — for `mill` the engine would bring:
**Madame Hydra, Reanimated** {3}{B} — Legendary Creature — Human Horror Villain 2/2
> Menace (This creature can't be blocked except by two or more creatures.)
> Madame Hydra gets +1/+1 for each creature card in your graveyard.
> Whenever Madame Hydra enters or attacks, mill two cards. (Put the top two cards of your library into your graveyard.)

**P103f** — for `mill` the engine would bring:
**Corpse Churn** {1}{B} — Instant
> Mill three cards, then you may return a creature card from your graveyard to your hand. (To mill three cards, put the top three cards of your library into your graveyard.)

---

### C104
**Grim Repriser** {B}{R} — Creature — Zombie Bard 2/2
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> {B}{R}: Return this card from your graveyard to the battlefield with a finality counter on it. Activate only if an opponent has been dealt noncombat damage this turn. (If a creature with a finality counter on it would die, exile it instead.)

The engine says it looks for: `discard`, `mill`, `noncreature`

**P104a** — for `noncreature` the engine would bring:
**Navigation Orb** {3} — Artifact
> {2}, {T}, Sacrifice this artifact: Search your library for up to two basic land cards and/or Gate cards, reveal those cards, put one onto the battlefield tapped and the other into your hand, then shuffle.

**P104b** — for `noncreature` the engine would bring:
**Fiery Mantle** {1}{R} — Enchantment — Aura
> Enchant creature
> {R}: Enchanted creature gets +1/+0 until end of turn.
> When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

**P104c** — for `mill` the engine would bring:
**Bitter Revelation** {3}{B} — Sorcery
> Look at the top four cards of your library. Put two of them into your hand and the rest into your graveyard. You lose 2 life.

**P104d** — for `mill` the engine would bring:
**Primal Witchstalker** {1}{B}{G} — Creature — Wolf 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill four cards. When you do, return target land card from your graveyard to the battlefield tapped. (To mill four cards, put the top four cards of your library into your graveyard.)

**P104e** — for `discard` the engine would bring:
**Unexpected Windfall** {2}{R}{R} — Instant
> As an additional cost to cast this spell, discard a card.
> Draw two cards and create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

**P104f** — for `discard` the engine would bring:
**Prowler, Clawed Thief** {1}{U}{B} — Legendary Creature — Human Rogue Villain 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever another Villain you control enters, Prowler connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

---

### C105
**Nahiri's Wrath** {2}{R} — Sorcery
> As an additional cost to cast this spell, discard X cards.
> Nahiri's Wrath deals damage equal to the total mana value of the discarded cards to each of up to X target creatures and/or planeswalkers.

The engine says it looks for: `graveyard-ability`

**P105a** — for `graveyard-ability` the engine would bring:
**Calibrated Blast** {2}{R} — Instant
> Reveal cards from the top of your library until you reveal a nonland card. Put the revealed cards on the bottom of your library in a random order. When you reveal a nonland card this way, Calibrated Blast deals damage equal to that card's mana value to any target.
> Flashback {3}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P105b** — for `graveyard-ability` the engine would bring:
**Struggle // Survive** {2}{R} // {1}{G} — Instant // Sorcery
> Struggle deals damage to target creature equal to the number of lands you control. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Each player shuffles their graveyard into their library.

---

### C106
**Pest Mascot** {1}{B}{G} — Creature — Pest Ape 2/3
> Trample
> Whenever you gain life, put a +1/+1 counter on this creature.

The engine says it looks for: `lifegain`

**P106a** — for `lifegain` the engine would bring:
**Sun Droplet** {2} — Artifact
> Whenever you're dealt damage, put that many charge counters on this artifact.
> At the beginning of each upkeep, you may remove a charge counter from this artifact. If you do, you gain 1 life.

**P106b** — for `lifegain` the engine would bring:
**Cabal Initiate** {1}{B} — Creature — Human Warlock 2/1
> Discard a card: This creature gains lifelink until end of turn.
> Threshold — This creature gets +1/+2 as long as there are seven or more cards in your graveyard.

---

### C107
**Norn's Inquisitor** {1}{W} — Creature — Phyrexian Knight 1/1
> When this creature enters, incubate 2. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
> Whenever a permanent you control transforms into a Phyrexian, put a +1/+1 counter on it.

The engine says it looks for: `transform`

**P107a** — for `transform` the engine would bring:
**Foreboding Statue // Forsaken Thresher** {3} — Artifact Creature — Construct // Artifact Creature — Construct 1/2
> {T}: Add one mana of any color. Put an omen counter on this creature.
> At the beginning of your end step, if there are three or more omen counters on this creature, untap it, then transform it. // At the beginning of your first main phase, add one mana of any color.

**P107b** — for `transform` the engine would bring:
**Tetzin, Gnome Champion // The Golden-Gear Colossus** {U}{R}{W} — Legendary Artifact Creature — Gnome // Legendary Artifact Creature — Gnome 2/2
> Whenever Tetzin or another double-faced artifact you control enters, mill three cards. You may put an artifact card from among them into your hand.
> Craft with six artifacts {4} ({4}, Exile this artifact, Exile the six from among other permanents you control and/or cards from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Vigilance, trample
> Whenever The Golden-Gear Colossus enters or attacks, transform up to one other target double-faced artifact you control. Create two 1/1 colorless Gnome artifact creature tokens.

---

### C108
**Skull Collector** {1}{B}{B} — Creature — Ogre Warrior 3/3
> At the beginning of your upkeep, return a black creature you control to its owner's hand.
> {1}{B}: Regenerate this creature.

The engine says it looks for: `etb`, `has:creature+black`, `has:creature+black+etb`

**P108a** — for `etb` the engine would bring:
**Weaponcraft Enthusiast** {2}{B} — Creature — Aetherborn Artificer 0/1
> Fabricate 2 (When this creature enters, put two +1/+1 counters on it or create two 1/1 colorless Servo artifact creature tokens.)

**P108b** — for `etb` the engine would bring:
**Rafter Demon** {2}{B}{R} — Creature — Demon 4/2
> Spectacle {3}{B}{R} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.)
> When this creature enters, if its spectacle cost was paid, each opponent discards a card.

**P108c** — for `has:creature+black+etb` the engine would bring:
**Sweettooth Witch** {2}{B} — Creature — Human Warlock 3/2
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}, Sacrifice a Food: Target player loses 2 life.

**P108d** — for `has:creature+black+etb` the engine would bring:
**Hidden Horror** {1}{B}{B} — Creature — Horror 4/4
> When this creature enters, sacrifice it unless you discard a creature card.

**P108e** — for `has:creature+black` the engine would bring:
**Sinister Starfish** {1}{B} — Creature — Starfish 0/3
> {T}: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P108f** — for `has:creature+black` the engine would bring:
**Whiplash Wordsmith // Vicious Verse** {3}{B/R} // {B/R} — Creature — Vampire Sorcerer // Sorcery 3/3
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> As long as an opponent was dealt noncombat damage this turn, this creature has flying and haste. // Vicious Verse deals 1 damage to target opponent.

---

### C109
**Rewrite History** {2}{U} — Enchantment — Plan
> Whenever one or more creatures you control become tapped, draw a card, then discard a card and put a plan counter on this enchantment.
> When the fourth plan counter is put on this enchantment, sacrifice it. When you do, return up to two target instant and/or sorcery cards from your graveyard to your hand.

The engine says it looks for: `spells`, `mill`

**P109a** — for `spells` the engine would bring:
**Legerdemain** {2}{U}{U} — Sorcery
> Exchange control of target artifact or creature and another target permanent that shares one of those types with it. (This effect lasts indefinitely.)

**P109b** — for `spells` the engine would bring:
**Impulse** {1}{U} — Instant
> Look at the top four cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

**P109c** — for `mill` the engine would bring:
**Scion of the Ur-Dragon** {W}{U}{B}{R}{G} — Legendary Creature — Dragon Avatar 4/4
> Flying
> {2}: Search your library for a Dragon permanent card and put it into your graveyard. If you do, Scion of the Ur-Dragon becomes a copy of that card until end of turn. Then shuffle.

**P109d** — for `mill` the engine would bring:
**Fallaji Archaeologist** {1}{U} — Creature — Human Scout 0/3
> When this creature enters, mill three cards. You may put a noncreature, nonland card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

---

### C110
**Count Nefaria** {6}{B} — Legendary Creature — Human Villain 6/6
> This spell costs {3} less to cast if you've sacrificed a permanent this turn.
> Flying

The engine says it looks for: `sacrifice-fodder`, `sac-outlet`, `treasure`

**P110a** — for `treasure` the engine would bring:
**Contract Killing** {3}{B}{B} — Sorcery
> Destroy target creature. Create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

**P110b** — for `treasure` the engine would bring:
**Halo Scarab** {2} — Artifact Creature — Insect 2/1
> {2}, Exile this card from your graveyard: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P110c** — for `sacrifice-fodder` the engine would bring:
**Aether Poisoner** {1}{B} — Creature — Human Artificer 1/1
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, create a 1/1 colorless Servo artifact creature token.

**P110d** — for `sacrifice-fodder` the engine would bring:
**Corpsehatch** {3}{B}{B} — Sorcery
> Destroy target nonblack creature. Create two 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."

**P110e** — for `sac-outlet` the engine would bring:
**Unburied Earthcarver** {1}{B} — Creature — Human Warrior 2/2
> {2}, Sacrifice another creature: Put a +1/+1 counter on this creature.

**P110f** — for `sac-outlet` the engine would bring:
**Kingpin's Enforcers** {2}{B} — Creature — Human Villain 2/3
> Lifelink
> {2}{B}, Sacrifice an artifact or creature: Draw a card.

---

### C111
**Rory Williams** {W}{U} — Legendary Creature — Human Soldier 3/3
> Partner with Amy Pond
> First strike, lifelink
> The Last Centurion — When you cast this spell from anywhere other than exile, exile it with three time counters on it. It gains suspend. Then investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

The engine says it looks for: `card:Amy_Pond`

**P111a** — for `card:Amy_Pond` the engine would bring:
**Amy Pond** {2}{R} — Legendary Creature — Human 2/2
> Partner with Rory Williams (When this creature enters, target player may put Rory into their hand from their library, then shuffle.)
> Whenever Amy Pond deals combat damage to a player, choose a suspended card you own and remove that many time counters from it.
> Doctor's companion (You can have two commanders if the other is the Doctor.)

---

### C112
**Tin Street Gossip** {2}{R}{G} — Creature — Lizard Advisor 4/4
> Vigilance
> {T}: Add {R}{G}. Spend this mana only to cast face-down spells or to turn creatures face up.

The engine says it looks for: `morph`

**P112a** — for `morph` the engine would bring:
**Threats Around Every Corner** {3}{G} — Enchantment
> When this enchantment enters, manifest dread.
> Whenever a face-down permanent you control enters, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

**P112b** — for `morph` the engine would bring:
**Arashin War Beast** {5}{G}{G} — Creature — Beast 6/6
> Whenever this creature deals combat damage to one or more blocking creatures, manifest the top card of your library. (Put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

---

### C113
**Bloodmad Vampire** {2}{R} — Creature — Vampire Berserker 4/1
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.
> Madness {1}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

The engine says it looks for: `discard`, `evasion-granting`

**P113a** — for `evasion-granting` the engine would bring:
**Harvest Hand // Scrounged Scythe** {3} — Artifact Creature — Scarecrow // Artifact — Equipment 2/2
> When this creature dies, return it to the battlefield transformed under your control. // Equipped creature gets +1/+1.
> As long as equipped creature is a Human, it has menace. (It can't be blocked except by two or more creatures.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P113b** — for `evasion-granting` the engine would bring:
**Cosmotronic Wave** {3}{R} — Sorcery
> Cosmotronic Wave deals 1 damage to each creature your opponents control. Creatures your opponents control can't block this turn.

**P113c** — for `discard` the engine would bring:
**Sanguine Statuette** {1}{R} — Artifact
> When this artifact enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a Blood token, you may have this artifact become a 3/3 Vampire artifact creature with haste until end of turn.

**P113d** — for `discard` the engine would bring:
**Inti, Seneschal of the Sun** {1}{R} — Legendary Creature — Human Knight 2/2
> Whenever you attack, you may discard a card. When you do, put a +1/+1 counter on target attacking creature. It gains trample until end of turn.
> Whenever you discard one or more cards, exile the top card of your library. You may play that card until your next end step.

---

### C114
**Mica, Reader of Ruins** {3}{R} — Legendary Creature — Human Artificer 4/4
> Ward—Pay 3 life. (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays 3 life.)
> Whenever you cast an instant or sorcery spell, you may sacrifice an artifact. If you do, copy that spell and you may choose new targets for the copy.

The engine says it looks for: `artifacts`, `spells`, `artifact-tokens`, `has:card+treasure|food|clues`

**P114a** — for `artifact-tokens` the engine would bring:
**Fire Nation Warship** {3} — Artifact — Vehicle 4/4
> Reach
> When this Vehicle dies, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P114b** — for `artifact-tokens` the engine would bring:
**Storm-Kiln Artist** {3}{R} — Creature — Dwarf Shaman 2/2
> This creature gets +1/+0 for each artifact you control.
> Magecraft — Whenever you cast or copy an instant or sorcery spell, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P114c** — for `spells` the engine would bring:
**Mine Collapse** {3}{R} — Instant
> If it's your turn, you may sacrifice a Mountain rather than pay this spell's mana cost.
> Mine Collapse deals 5 damage to target creature or planeswalker.

**P114d** — for `spells` the engine would bring:
**Press into Service** {4}{R} — Sorcery
> Support 2. (Put a +1/+1 counter on each of up to two target creatures.)
> Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn.

**P114e** — for `artifacts` the engine would bring:
**Shrine of Burning Rage** {2} — Artifact
> At the beginning of your upkeep and whenever you cast a red spell, put a charge counter on this artifact.
> {3}, {T}, Sacrifice this artifact: It deals damage equal to the number of charge counters on it to any target.

**P114f** — for `artifacts` the engine would bring:
**Panic Spellbomb** {1} — Artifact
> {T}, Sacrifice this artifact: Target creature can't block this turn.
> When this artifact is put into a graveyard from the battlefield, you may pay {R}. If you do, draw a card.

---

### C115
**Minion Missile** {1}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or discard a card.
> Destroy target creature. Minion Missile deals 2 damage to that creature's controller.

The engine says it looks for: `tokens`, `death-trigger`, `graveyard-ability`, `sacrifice-fodder`, `death-payoff`

**P115a** — for `sacrifice-fodder` the engine would bring:
**Guildsworn Prowler** {1}{B} — Creature — Tiefling Rogue Assassin 2/1
> Deathtouch
> When this creature dies, if it wasn't blocking, draw a card.

**P115b** — for `sacrifice-fodder` the engine would bring:
**Nezumi Informant** {1}{B} — Creature — Rat Rogue 1/1
> When this creature enters, each opponent discards a card.

**P115c** — for `graveyard-ability` the engine would bring:
**Halo Scarab** {2} — Artifact Creature — Insect 2/1
> {2}, Exile this card from your graveyard: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P115d** — for `graveyard-ability` the engine would bring:
**Fire-Field Ogre** {1}{U}{B}{R} — Creature — Ogre Mutant 4/2
> First strike
> Unearth {U}{B}{R} ({U}{B}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P115e** — for `tokens` the engine would bring:
**Drossclaw** {1}{B} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +1/+1.
> Whenever equipped creature attacks, each opponent loses 1 life.
> Equip {2}

**P115f** — for `tokens` the engine would bring:
**Blightreaper Thallid // Blightsower Thallid** {1}{B} — Creature — Fungus // Creature — Phyrexian Fungus 2/2
> {3}{G/P}: Transform this creature. Activate only as a sorcery. ({G/P} can be paid with either {G} or 2 life.) // When this creature transforms into Blightsower Thallid or dies, create a 1/1 green Phyrexian Saproling creature token.

---

### C116
**Blastoneuron** {3}{B} — Creature — Jellyfish Leech 2/2
> Flying
> When this creature enters, exile target creature card with mana value 3 or less from your graveyard. Create a token that's a copy of it. That token gains haste. Sacrifice it at the beginning of the next end step.
> Whenever one or more cards leave your graveyard, each opponent loses 1 life and you gain 1 life.

The engine says it looks for: `graveyard`, `mill`, `discard`, `recursion`, `graveyard-exile`, `graveyard-ability`, `reanimation`, `has:creature+mv<=3`

**P116a** — for `graveyard-exile` the engine would bring:
**Dread Rider** {5}{B} — Creature — Spirit Knight 3/7
> {1}{B}, {T}, Exile a creature card from your graveyard: Target opponent loses 3 life.

**P116b** — for `graveyard-exile` the engine would bring:
**Sarcatog** {1}{B}{R} — Creature — Atog 1/2
> Exile two cards from your graveyard: This creature gets +1/+1 until end of turn.
> Sacrifice an artifact: This creature gets +1/+1 until end of turn.

**P116c** — for `graveyard-ability` the engine would bring:
**Rags // Riches** {2}{B}{B} // {5}{U}{U} — Sorcery // Sorcery
> All creatures get -2/-2 until end of turn. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Each opponent chooses a creature they control. You gain control of those creatures.

**P116d** — for `graveyard-ability` the engine would bring:
**Auntie's Snitch** {2}{B} — Creature — Goblin Rogue 3/1
> This creature can't block.
> Prowl {1}{B} (You may cast this for its prowl cost if you dealt combat damage to a player this turn with a Goblin or Rogue.)
> Whenever a Goblin or Rogue you control deals combat damage to a player, if this card is in your graveyard, you may return this card to your hand.

**P116e** — for `has:creature+mv<=3` the engine would bring:
**Project Deathlok Soldier** {B} — Artifact Creature — Zombie Soldier 1/2
> {2}{B}: Return this card from your graveyard to your hand.

**P116f** — for `has:creature+mv<=3` the engine would bring:
**Infestation Sage** {B} — Creature — Elf Warlock 1/1
> When this creature dies, create a 1/1 black and green Insect creature token with flying.

---

### C117
**Order // Chaos** {3}{W} // {2}{R} — Instant // Instant
> Exile target attacking creature. // Creatures can't block this turn.

The engine says it looks for: `saboteur`

**P117a** — for `saboteur` the engine would bring:
**Soltari Visionary** {1}{W}{W} — Creature — Soltari Cleric 2/2
> Shadow (This creature can block or be blocked by only creatures with shadow.)
> Whenever this creature deals damage to a player, destroy target enchantment that player controls.

**P117b** — for `saboteur` the engine would bring:
**Wayward Guide-Beast** {R} — Creature — Beast 2/2
> Trample, haste
> Whenever this creature deals combat damage to a player, return a land you control to its owner's hand.

---

### C118
**Mage Tower Referee** {2} — Artifact Creature — Construct 2/1
> Whenever you cast a multicolored spell, put a +1/+1 counter on this creature.

The engine says it looks for: `gold`

**P118a** — for `gold` the engine would bring:
**Raven Clan War-Axe** {1}{R}{W} — Artifact — Equipment
> When this Equipment enters, you may search your library and/or graveyard for a card named Eivor, Battle-Ready, reveal it, and put it into your hand. If you search your library this way, shuffle.
> Equipped creature gets +2/+0 and has trample.
> Equip {2}

**P118b** — for `gold` the engine would bring:
**Perplex** {1}{U}{B} — Instant
> Counter target spell unless its controller discards their hand.
> Transmute {1}{U}{B} ({1}{U}{B}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

---

### C119
**Henchbots** {4} — Artifact Creature — Robot 2/3
> When this creature enters, exile target tapped creature an opponent controls until this creature leaves the battlefield.

The engine says it looks for: `tapper`, `has:card+tapper|freeze`

**P119a** — for `has:card+tapper|freeze` the engine would bring:
**Queen of Ice // Rage of Winter** {2}{U} // {1}{U} — Creature — Human Noble Wizard // Sorcery — Adventure 2/3
> Whenever this creature deals combat damage to a creature, tap that creature. It doesn't untap during its controller's next untap step. // Tap target creature. It doesn't untap during its controller's next untap step. (Then exile this card. You may cast the creature later from exile.)

**P119b** — for `has:card+tapper|freeze` the engine would bring:
**Winterflame** {1}{U}{R} — Instant
> Choose one or both —
> • Tap target creature.
> • Winterflame deals 2 damage to target creature.

**P119c** — for `tapper` the engine would bring:
**Locked in the Cemetery** {1}{U} — Enchantment — Aura
> Enchant creature
> When this Aura enters, if there are five or more cards in your graveyard, tap enchanted creature.
> Enchanted creature doesn't untap during its controller's untap step.

**P119d** — for `tapper` the engine would bring:
**Mysterious Tome // Chilling Chronicle** {2}{U} — Artifact — Book // Artifact — Book
> {2}, {T}: Draw a card. Transform this artifact. // {1}, {T}: Tap target nonland permanent. Transform this artifact.

---

### C120
**Persuasive Interrogators** {4}{B}{B} — Creature — Gorgon Detective 5/6
> When this creature enters, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a Clue, target opponent gets two poison counters. (A player with ten or more poison counters loses the game.)

The engine says it looks for: `poison`, `clues`

**P120a** — for `clues` the engine would bring:
**Sold Out** {3}{B} — Instant
> Exile target creature. If it was dealt damage this turn, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P120b** — for `clues` the engine would bring:
**June, Bounty Hunter** {1}{B} — Legendary Creature — Human Mercenary 2/2
> June can't be blocked as long as you've drawn two or more cards this turn.
> {1}, Sacrifice another creature: Create a Clue token. Activate only during your turn. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P120c** — for `poison` the engine would bring:
**Flensermite** {1}{B} — Creature — Phyrexian Gremlin 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)

**P120d** — for `poison` the engine would bring:
**Sheoldred's Headcleaver** {3}{B} — Creature — Phyrexian Warrior 2/4
> Menace
> Toxic 2 (Players dealt combat damage by this creature also get two poison counters.)
