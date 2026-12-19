# Pairing audit cycle-021b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-021b/A1.txt.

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

### C021
**Reduce // Rubble** {2}{U} // {2}{R} — Instant // Sorcery
> Counter target spell unless its controller pays {3}. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Up to three target lands don't untap during their controller's next untap step.

The engine says it looks for: `discard`, `mill`, `tapper`

**P021a** — for `discard` the engine would bring:
**Mog, Moogle Warrior** {1}{R}{W} — Legendary Creature — Moogle Warrior 1/2
> Lifelink
> Dance — At the beginning of your end step, each player may discard a card. Each player who discarded a card this way draws a card. If a creature card was discarded this way, you create a 1/2 white Moogle creature token with lifelink. Then if a noncreature card was discarded this way, put a +1/+1 counter on each Moogle you control.

**P021b** — for `discard` the engine would bring:
**Magmatic Channeler** {1}{R} — Creature — Human Wizard 1/3
> As long as there are four or more instant and/or sorcery cards in your graveyard, this creature gets +3/+1.
> {T}, Discard a card: Exile the top two cards of your library, then choose one of them. You may play that card this turn.

**P021c** — for `mill` the engine would bring:
**Snooping Newsie** {U}{B} — Creature — Human Rogue 2/2
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)
> As long as there are five or more mana values among cards in your graveyard, this creature gets +1/+1 and has lifelink.

**P021d** — for `mill` the engine would bring:
**Winds of Rebuke** {1}{U} — Instant
> Return target nonland permanent to its owner's hand. Each player mills two cards.

**P021e** — for `tapper` the engine would bring:
**Consider the Prime Directive** {2}{U} — Instant
> Choose one —
> • Interfere — Counter target spell unless its controller pays {3}.
> • Observe — Tap up to one target creature and put a stun counter on it. Draw a card. (If a permanent with a stun counter would become untapped, remove one from it instead.)

**P021f** — for `tapper` the engine would bring:
**Lost in the Maze** {X}{U}{U} — Enchantment
> Flash
> When this enchantment enters, tap X target creatures. Put a stun counter on each of those creatures you don't control. (If a permanent with a stun counter would become untapped, remove one from it instead.)
> Tapped creatures you control have hexproof.

---

### C022
**Air Nomad Legacy** {W}{U} — Enchantment
> When this enchantment enters, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Creatures you control with flying get +1/+1.

The engine says it looks for: `fliers`

**P022a** — for `fliers` the engine would bring:
**Torch Drake** {3}{U} — Creature — Drake 2/2
> Flying
> {1}{R}: This creature gets +1/+0 until end of turn.

**P022b** — for `fliers` the engine would bring:
**Wiccan, Rising Magician** {4}{U} — Legendary Creature — Mutant Warlock Hero 4/4
> Flying
> Whenever you cast a noncreature spell, exile another target nonland, nontoken permanent. Return that card to the battlefield under its owner's control at the beginning of the next end step.

---

### C023
**Nezumi Shortfang // Stabwhisker the Odious** {1}{B} — Creature — Rat Rogue // Legendary Creature — Rat Shaman 1/1
> {1}{B}, {T}: Target opponent discards a card. Then if that player has no cards in hand, flip this creature. // At the beginning of each opponent's upkeep, that player loses 1 life for each card fewer than three in their hand.

The engine says it looks for: `opp-discard`, `discard`

**P023a** — for `opp-discard` the engine would bring:
**Wrench Mind** {B}{B} — Sorcery
> Target player discards two cards unless they discard an artifact card.

**P023b** — for `opp-discard` the engine would bring:
**Liliana, Waker of the Dead** {2}{B}{B} — Legendary Planeswalker — Liliana
> +1: Each player discards a card. Each opponent who can't loses 3 life.
> −3: Target creature gets -X/-X until end of turn, where X is the number of cards in your graveyard.
> −7: You get an emblem with "At the beginning of combat on your turn, put target creature card from a graveyard onto the battlefield under your control. It gains haste."

**P023c** — for `discard` the engine would bring:
**Undertaker** {1}{B} — Creature — Human Spellshaper 1/1
> {B}, {T}, Discard a card: Return target creature card from your graveyard to your hand.

**P023d** — for `discard` the engine would bring:
**Vohar, Vodalian Desecrator** {U}{B} — Legendary Creature — Phyrexian Merfolk Wizard 1/2
> {T}: Draw a card, then discard a card. If you discarded an instant or sorcery card this way, each opponent loses 1 life and you gain 1 life.
> {2}, Sacrifice Vohar: You may cast target instant or sorcery card from your graveyard this turn. If that spell would be put into your graveyard, exile it instead. Activate only as a sorcery.

---

### C024
**Lattice Library** {X}{G}{G} — Enchantment
> This enchantment enters with X study counters on it.
> When this enchantment enters and whenever you cast your first spell with {X} in its mana cost each turn, create a 0/0 green and blue Fractal creature token. Put a number of +1/+1 counters on it equal to the number of study counters on this enchantment.

The engine says it looks for: `x-spells`

**P024a** — for `x-spells` the engine would bring:
**Neverwinter Hydra** {X}{X}{G}{G} — Creature — Hydra 0/0
> As this creature enters, roll X d6. It enters with a number of +1/+1 counters on it equal to the total of those results.
> Trample
> Ward {4} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {4}.)

**P024b** — for `x-spells` the engine would bring:
**Fractal Summoning** {X}{G/U}{G/U} — Sorcery — Lesson
> Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it.

---

### C025
**Rionya, Fire Dancer** {3}{R}{R} — Legendary Creature — Human Wizard 3/4
> At the beginning of combat on your turn, create X tokens that are copies of another target creature you control, where X is one plus the number of instant and sorcery spells you've cast this turn. They gain haste. Exile them at the beginning of the next end step.

The engine says it looks for: `spells`, `etb`

**P025a** — for `etb` the engine would bring:
**Ureni, the Song Unending** {5}{G}{U}{R} — Legendary Creature — Spirit Dragon 10/10
> Flying, protection from white and from black
> When Ureni enters, it deals X damage divided as you choose among any number of target creatures and/or planeswalkers your opponents control, where X is the number of lands you control.

**P025b** — for `etb` the engine would bring:
**Reito Sentinel** {3} — Artifact Creature — Construct 3/3
> Defender
> When this creature enters, target player mills three cards. (They put the top three cards of their library into their graveyard.)
> {3}: Put target card from a graveyard on the bottom of its owner's library.

**P025c** — for `spells` the engine would bring:
**Roar of the Crowd** {3}{R} — Sorcery
> Choose a creature type. Roar of the Crowd deals damage to any target equal to the number of permanents you control of the chosen type.

**P025d** — for `spells` the engine would bring:
**Act of Treason** {2}{R} — Sorcery
> Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. (It can attack and {T} this turn.)

---

### C026
**Corruption of Towashi** {4}{U} — Enchantment
> When this enchantment enters, incubate 4. (Create an Incubator token with four +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
> Whenever a permanent you control transforms or a permanent you control enters transformed, you may draw a card. Do this only once each turn.

The engine says it looks for: `transform`

**P026a** — for `transform` the engine would bring:
**Covetous Castaway // Ghostly Castigator** {1}{U} — Creature — Human // Creature — Spirit 1/3
> When this creature dies, mill three cards. (Put the top three cards of your library into your graveyard.)
> Disturb {3}{U}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> When this creature enters, you may shuffle up to three target cards from your graveyard into your library.
> If Ghostly Castigator would be put into a graveyard from anywhere, exile it instead.

**P026b** — for `transform` the engine would bring:
**Invasion of Kaladesh // Aetherwing, Golden-Scale Flagship** {U}{R} — Battle — Siege // Legendary Artifact — Vehicle
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, create a 1/1 colorless Thopter artifact creature token with flying. // Flying
> Aetherwing's power is equal to the number of artifacts you control.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C027
**Jeskai Ascendancy** {U}{R}{W} — Enchantment
> Whenever you cast a noncreature spell, creatures you control get +1/+1 until end of turn. Untap those creatures.
> Whenever you cast a noncreature spell, you may draw a card. If you do, discard a card.

The engine says it looks for: `noncreature`, `fixing`

**P027a** — for `noncreature` the engine would bring:
**Nahiri's Sacrifice** {1}{R} — Sorcery
> As an additional cost to cast this spell, sacrifice an artifact or creature with mana value X.
> Nahiri's Sacrifice deals X damage divided as you choose among any number of target creatures.

**P027b** — for `noncreature` the engine would bring:
**Wheel of Torture** {3} — Artifact
> At the beginning of each opponent's upkeep, this artifact deals X damage to that player, where X is 3 minus the number of cards in their hand.

**P027c** — for `fixing` the engine would bring:
**Hot Dog Cart** {3} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {T}: Add one mana of any color.

**P027d** — for `fixing` the engine would bring:
**Scout the Wilderness** {2}{G} — Sorcery
> Kicker {1}{W} (You may pay an additional {1}{W} as you cast this spell.)
> Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. If this spell was kicked, create two 1/1 white Soldier creature tokens.

---

### C028
**Metropolis Angel** {2}{W}{U} — Creature — Angel Soldier 3/1
> Flying
> Whenever you attack with one or more creatures with counters on them, draw a card.

The engine says it looks for: `counters`, `attackers`

**P028a** — for `attackers` the engine would bring:
**Mage Tower Referee** {2} — Artifact Creature — Construct 2/1
> Whenever you cast a multicolored spell, put a +1/+1 counter on this creature.

**P028b** — for `attackers` the engine would bring:
**Janjeet Sentry** {2}{U} — Creature — Vedalken Soldier 2/3
> When this creature enters, you get {E}{E} (two energy counters).
> {T}, Pay {E}{E}: You may tap or untap target artifact or creature.

**P028c** — for `counters` the engine would bring:
**Citadel Siege** {2}{W}{W} — Enchantment
> As this enchantment enters, choose Khans or Dragons.
> • Khans — At the beginning of combat on your turn, put two +1/+1 counters on target creature you control.
> • Dragons — At the beginning of combat on each opponent's turn, tap target creature that player controls.

**P028d** — for `counters` the engine would bring:
**Aerith Gainsborough** {2}{W} — Legendary Creature — Human Cleric 2/2
> Lifelink
> Whenever you gain life, put a +1/+1 counter on Aerith Gainsborough.
> When Aerith Gainsborough dies, put X +1/+1 counters on each legendary creature you control, where X is the number of +1/+1 counters on Aerith Gainsborough.

---

### C029
**Kirol, History Buff // Pack a Punch** {R}{W} // {1}{R}{W} — Legendary Creature — Vampire Cleric // Sorcery 2/3
> Whenever one or more cards leave your graveyard, Kirol becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Mill a card. Put two +1/+1 counters on target creature. It gains trample until end of turn.

The engine says it looks for: `graveyard`, `graveyard-ability`, `recursion`, `graveyard-exile`, `reanimation`

**P029a** — for `recursion` the engine would bring:
**Waking the Trolls** {4}{R}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Destroy target land.
> II — Put target land card from a graveyard onto the battlefield under your control.
> III — Choose target opponent. If they control fewer lands than you, create a number of 4/4 green Troll Warrior creature tokens with trample equal to the difference.

**P029b** — for `recursion` the engine would bring:
**Bruna, the Fading Light** {5}{W}{W} — Legendary Creature — Angel Horror 5/7
> When you cast this spell, you may return target Angel or Human creature card from your graveyard to the battlefield.
> Flying, vigilance
> (Melds with Gisela, the Broken Blade.)

**P029c** — for `graveyard-ability` the engine would bring:
**Trustworthy Scout** {1}{W} — Creature — Human Scout 2/2
> {1}{W}, Exile this card from your graveyard: Search your library for a card named Trustworthy Scout, reveal it, put it into your hand, then shuffle.

**P029d** — for `graveyard-ability` the engine would bring:
**Tasha Yar, Out of Time** {1}{R} — Legendary Creature — Human Officer 2/1
> Haste
> When Tasha Yar dies, exile the top card of your library. Until the end of your next turn, you may play that card.
> {2}{R}, Exile this card from your graveyard: Create a token that's a copy of this card. Sacrifice it at the beginning of the next end step. Activate only as a sorcery.

**P029e** — for `graveyard` the engine would bring:
**Fatehold Chronologist // Peer Review** {1}{W/U} // {2}{W/U} — Creature — Bird Wizard // Sorcery 1/2
> Flying
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Create a 2/2 colorless Wizard Soldier creature token named Cadet. Surveil 1.

**P029f** — for `graveyard` the engine would bring:
**Mog, Moogle Warrior** {1}{R}{W} — Legendary Creature — Moogle Warrior 1/2
> Lifelink
> Dance — At the beginning of your end step, each player may discard a card. Each player who discarded a card this way draws a card. If a creature card was discarded this way, you create a 1/2 white Moogle creature token with lifelink. Then if a noncreature card was discarded this way, put a +1/+1 counter on each Moogle you control.

---

### C030
**On Wings of Gold** {3}{W} — Enchantment
> Creatures you control that are Zombies and/or tokens get +1/+1 and have flying.
> Whenever one or more cards leave your graveyard, create a 1/1 white Zombie creature token.

The engine says it looks for: `tokens`, `tribe-zombie`, `graveyard-ability`, `recursion`, `graveyard-exile`, `reanimation`

**P030a** — for `recursion` the engine would bring:
**Rise to Glory** {3}{W}{B} — Sorcery
> Choose one or both —
> • Return target creature card from your graveyard to the battlefield.
> • Return target Aura card from your graveyard to the battlefield.

**P030b** — for `recursion` the engine would bring:
**Monk Idealist** {2}{W} — Creature — Human Monk Cleric 2/2
> When this creature enters, return target enchantment card from your graveyard to your hand.

**P030c** — for `tokens` the engine would bring:
**Builder's Talent** {1}{W} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> When this Class enters, create a 0/4 white Wall creature token with defender.
> {W}: Level 2
> Whenever one or more noncreature, nonland permanents you control enter, put a +1/+1 counter on target creature you control.
> {4}{W}: Level 3
> When this Class becomes level 3, return target noncreature, nonland permanent card from your graveyard to the battlefield.

**P030d** — for `tokens` the engine would bring:
**Cabaretti Charm** {R}{G}{W} — Instant
> Choose one —
> • Cabaretti Charm deals damage equal to the number of creatures you control to target creature or planeswalker.
> • Creatures you control get +1/+1 and gain trample until end of turn.
> • Create two 1/1 green and white Citizen creature tokens.

**P030e** — for `tribe-zombie` the engine would bring:
**Impostor of the Sixth Pride** {1}{W} — Creature — Shapeshifter 3/1
> Changeling (This card is every creature type.)

**P030f** — for `tribe-zombie` the engine would bring:
**Fan Bearer** {W} — Creature — Zombie 1/2
> {2}, {T}: Tap target creature.

---

### C031
**Obsessive Stitcher** {1}{U}{B} — Creature — Human Wizard 0/3
> {T}: Draw a card, then discard a card.
> {2}{U}{B}, {T}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield.

The engine says it looks for: `graveyard`, `has:creature+mv>=5`

**P031a** — for `has:creature+mv>=5` the engine would bring:
**Stoic Grove-Guide** {4}{B/G} — Creature — Elf Druid 5/4
> {1}{B/G}, Exile this card from your graveyard: Create a 2/2 black and green Elf creature token. Activate only as a sorcery.

**P031b** — for `has:creature+mv>=5` the engine would bring:
**Interdisciplinary Mascot** {6}{U}{U} — Creature — Elemental Fractal 5/5
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Ward {3}
> When this creature enters, look at the top four cards of your library. Put one of them into your hand and the rest on the bottom of your library in a random order.

**P031c** — for `graveyard` the engine would bring:
**Flamewar, Brash Veteran // Flamewar, Streetwise Operative** {1}{B}{R} — Legendary Artifact Creature — Robot // Legendary Artifact — Vehicle 3/2
> More Than Meets the Eye {B}{R} (You may cast this card converted for {B}{R}.)
> Sacrifice another artifact: Put a +1/+1 counter on Flamewar and convert it. Activate only as a sorcery.
> {1}, Discard your hand: Put all exiled cards you own with intel counters on them into your hand. // Living metal (During your turn, this Vehicle is also a creature.)
> Menace, deathtouch
> Whenever Flamewar deals combat damage to a player, exile that many cards from the top of your library face down. Put an intel counter on each of them. Convert Flamewar.

**P031d** — for `graveyard` the engine would bring:
**Starving Revenant** {2}{B}{B} — Creature — Spirit Horror 4/4
> When this creature enters, surveil 2. Then for each card you put on top of your library, you draw a card and you lose 3 life.
> Descend 8 — Whenever you draw a card, if there are eight or more permanent cards in your graveyard, target opponent loses 1 life and you gain 1 life.

---

### C032
**Skirsdag Cultist** {2}{R}{R} — Creature — Human Shaman 2/2
> {R}, {T}, Sacrifice a creature: This creature deals 2 damage to any target.

The engine says it looks for: `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`

**P032a** — for `death-trigger` the engine would bring:
**Ruination Rioter** {R}{G} — Creature — Human Berserker 2/2
> When this creature dies, you may have it deal damage to any target equal to the number of land cards in your graveyard.

**P032b** — for `death-trigger` the engine would bring:
**Orcish Hellraiser** {1}{R} — Creature — Orc Warrior 3/2
> Echo {R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
> When this creature dies, it deals 2 damage to target player or planeswalker.

**P032c** — for `sacrifice-fodder` the engine would bring:
**Make Mischief** {2}{R} — Sorcery
> Make Mischief deals 1 damage to any target. Create a 1/1 red Devil creature token. It has "When this token dies, it deals 1 damage to any target."

**P032d** — for `sacrifice-fodder` the engine would bring:
**Subterranean Scout** {1}{R} — Creature — Goblin Scout 2/1
> When this creature enters, target creature with power 2 or less can't be blocked this turn.

**P032e** — for `tokens` the engine would bring:
**Goblin Wizardry** {3}{R} — Instant
> Create two 1/1 red Goblin Wizard creature tokens with prowess. (Whenever you cast a noncreature spell, they get +1/+1 until end of turn.)

**P032f** — for `tokens` the engine would bring:
**Bear's Companion** {2}{G}{U}{R} — Creature — Human Warrior 2/2
> When this creature enters, create a 4/4 green Bear creature token.

---

### C033
**Recantation** {3}{U}{U} — Enchantment
> At the beginning of your upkeep, you may put a verse counter on this enchantment.
> {U}, Sacrifice this enchantment: Return up to X target permanents to their owners' hands, where X is the number of verse counters on this enchantment.

The engine says it looks for: `etb`

**P033a** — for `etb` the engine would bring:
**Sludge Monster** {3}{U}{U} — Creature — Horror 5/5
> Whenever this creature enters or attacks, put a slime counter on up to one other target creature.
> Non-Horror creatures with slime counters on them lose all abilities and have base power and toughness 2/2.

**P033b** — for `etb` the engine would bring:
**Iridescent Drake** {3}{U} — Creature — Drake 2/2
> Flying
> When this creature enters, put target Aura card from a graveyard onto the battlefield under your control attached to this creature.

---

### C034
**Interceptor Mechan** {2}{B}{R} — Artifact Creature — Robot 2/2
> Flying
> When this creature enters, return target artifact or creature card from your graveyard to your hand.
> Void — At the beginning of your end step, if a nonland permanent left the battlefield this turn or a spell was warped this turn, put a +1/+1 counter on this creature.

The engine says it looks for: `mill`, `graveyard`, `discard`, `has:card+sac-outlet|blink|kill|artifact-tokens`

**P034a** — for `graveyard` the engine would bring:
**Psychatog** {1}{U}{B} — Creature — Atog 1/2
> Discard a card: This creature gets +1/+1 until end of turn.
> Exile two cards from your graveyard: This creature gets +1/+1 until end of turn.

**P034b** — for `graveyard` the engine would bring:
**Daily Bugle Newspaper** {2} — Artifact
> {2}, {T}: Draw a card, then discard a card. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P034c** — for `has:card+sac-outlet|blink|kill|artifact-tokens` the engine would bring:
**Dross Hopper** {1}{B} — Creature — Phyrexian Insect Horror 2/1
> Sacrifice a creature: This creature gains flying until end of turn.

**P034d** — for `has:card+sac-outlet|blink|kill|artifact-tokens` the engine would bring:
**Battle of Wolf 359** {3}{B}{B} — Sorcery
> All nonartifact creatures get -X/-X until end of turn, where X is the number of artifact creatures you control.

**P034e** — for `discard` the engine would bring:
**Hunt for Specimens** {1}{B} — Sorcery
> Create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P034f** — for `discard` the engine would bring:
**Rise of Extus** {4}{W/B}{W/B} — Sorcery
> Exile target creature. Exile up to one target instant or sorcery card from a graveyard.
> Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

---

### C035
**Teo, Spirited Glider** {3}{U} — Legendary Creature — Human Pilot Ally 1/4
> Flying
> Whenever one or more creatures you control with flying attack, draw a card, then discard a card. When you discard a nonland card this way, put a +1/+1 counter on target creature you control.

The engine says it looks for: `fliers`, `graveyard-ability`

**P035a** — for `fliers` the engine would bring:
**Serum-Core Chimera** {2}{U}{R} — Creature — Phyrexian Chimera 2/4
> Flying
> Whenever you cast a noncreature spell, put an oil counter on this creature.
> Remove three oil counters from this creature: Draw a card. Then you may discard a nonland card. When you discard a card this way, this creature deals 3 damage to target creature or planeswalker. Activate only as a sorcery.

**P035b** — for `fliers` the engine would bring:
**Nebelgast Herald** {2}{U} — Creature — Spirit 2/1
> Flash
> Flying
> Whenever this creature or another Spirit you control enters, tap target creature an opponent controls.

**P035c** — for `graveyard-ability` the engine would bring:
**Mystic Retrieval** {3}{U} — Sorcery
> Return target instant or sorcery card from your graveyard to your hand.
> Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P035d** — for `graveyard-ability` the engine would bring:
**Dreams of Laguna** {1}{U} — Instant
> Surveil 1, then draw a card. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)
> Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C036
**Helga, Skittish Seer** {G}{W}{U} — Legendary Creature — Frog Druid 1/3
> Whenever you cast a creature spell with mana value 4 or greater, you draw a card, gain 1 life, and put a +1/+1 counter on Helga.
> {T}: Add X mana of any one color, where X is Helga's power. Spend this mana only to cast creature spells with mana value 4 or greater or creature spells with {X} in their mana costs.

The engine says it looks for: `has:creature+x-spells`, `has:creature+mv>=4`, `has:card+mv>=4`, `mana-sink`, `fixing`

**P036a** — for `has:card+mv>=4` the engine would bring:
**Moroii** {2}{U}{B} — Creature — Vampire 4/4
> Flying
> At the beginning of your upkeep, you lose 1 life.

**P036b** — for `has:card+mv>=4` the engine would bring:
**Drunau Corpse Trawler** {3}{U} — Creature — Zombie 1/1
> When this creature enters, create a 2/2 black Zombie creature token.
> {2}{B}: Target Zombie gains deathtouch until end of turn.

**P036c** — for `fixing` the engine would bring:
**Weaver of Blossoms // Blossom-Clad Werewolf** {2}{G} — Creature — Human Werewolf // Creature — Werewolf 2/3
> {T}: Add one mana of any color.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // {T}: Add two mana of any one color.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P036d** — for `fixing` the engine would bring:
**Ornithopter of Paradise** {2} — Artifact Creature — Thopter 0/2
> Flying
> {T}: Add one mana of any color.

**P036e** — for `mana-sink` the engine would bring:
**Ludevic's Test Subject // Ludevic's Abomination** {1}{U} — Creature — Lizard Egg // Creature — Lizard Horror 0/3
> Defender
> {1}{U}: Put a hatchling counter on this creature. Then if there are five or more hatchling counters on it, remove all of them and transform it. // Trample

**P036f** — for `mana-sink` the engine would bring:
**In the Presence of Ages** {2}{G} — Instant
> Reveal the top four cards of your library. You may put a creature card and/or a land card from among them into your hand. Put the rest into your graveyard.

---

### C037
**Fumulus, the Infestation** {3}{B} — Legendary Creature — Vampire Insect 2/2
> Flying, deathtouch
> Whenever a player sacrifices a nontoken creature, create a 1/1 black Insect creature token with flying.
> Whenever an Insect, Leech, Slug, or Worm you control attacks, defending player loses 1 life and you gain 1 life.

The engine says it looks for: `sac-outlet`, `tribe-insect|leech|slug|worm`

**P037a** — for `tribe-insect|leech|slug|worm` the engine would bring:
**Virus Beetle** {1}{B} — Artifact Creature — Insect 1/1
> When this creature enters, each opponent discards a card.

**P037b** — for `tribe-insect|leech|slug|worm` the engine would bring:
**Fen Hauler** {6}{B} — Creature — Insect 5/5
> Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
> This creature can't be blocked by artifact creatures.

**P037c** — for `sac-outlet` the engine would bring:
**Thraxodemon** {1}{B} — Creature — Demon 2/2
> {3}, {T}, Sacrifice another creature or artifact: Draw a card.

**P037d** — for `sac-outlet` the engine would bring:
**Undercity Informer** {2}{B} — Creature — Human Rogue 2/3
> {1}, Sacrifice a creature: Target player reveals cards from the top of their library until they reveal a land card, then puts those cards into their graveyard.

---

### C038
**Warehouse Thief** {3}{R} — Creature — Tiefling Rogue 4/2
> {2}, {T}, Sacrifice an artifact or creature: Exile the top card of your library. Until the end of your next turn, you may play that card.

The engine says it looks for: `death-trigger`, `tokens`, `has:card+treasure|food|clues`, `death-payoff`, `artifact-tokens`

**P038a** — for `has:card+treasure|food|clues` the engine would bring:
**Crossover Collaboration** {2}{R} — Instant
> Teamwork 2 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 2 or more.)
> Exile the top two cards of your library. Until the end of your next turn, you may play those cards. If this spell was cast using teamwork, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P038b** — for `has:card+treasure|food|clues` the engine would bring:
**Marut** {8} — Artifact Creature — Construct 7/7
> Trample
> When this creature enters, if mana from a Treasure was spent to cast it, create a Treasure token for each mana from a Treasure spent to cast it. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P038c** — for `death-payoff` the engine would bring:
**Koll, the Forgemaster** {R}{W} — Legendary Creature — Dwarf Warrior 2/2
> Whenever another nontoken creature you control dies, if it was enchanted or equipped, return it to its owner's hand.
> Creature tokens you control that are enchanted or equipped get +1/+1.

**P038d** — for `death-payoff` the engine would bring:
**Galvanic Juggernaut** {4} — Artifact Creature — Juggernaut 5/5
> This creature attacks each combat if able.
> This creature doesn't untap during your untap step.
> Whenever another creature dies, untap this creature.

**P038e** — for `artifact-tokens` the engine would bring:
**Reckless Ransacking** {1}{R} — Instant
> Target creature gets +3/+2 until end of turn. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P038f** — for `artifact-tokens` the engine would bring:
**Storm the Vault // Vault of Catlacan** {2}{U}{R} — Legendary Enchantment // Legendary Land
> Whenever one or more creatures you control deal combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> At the beginning of your end step, if you control five or more artifacts, transform Storm the Vault. // (Transforms from Storm the Vault.)
> {T}: Add one mana of any color.
> {T}: Add {U} for each artifact you control.

---

### C039
**Smelt-Ward Ignus** {1}{R} — Creature — Elemental 2/1
> {2}{R}, Sacrifice this creature: Gain control of target creature with power 3 or less until end of turn. Untap that creature. It gains haste until end of turn. Activate only as a sorcery.

The engine says it looks for: `sacrifice-fodder`, `sac-outlet`

**P039a** — for `sacrifice-fodder` the engine would bring:
**Sourbread Auntie** {2}{R}{R} — Creature — Goblin Warrior 4/3
> When this creature enters, you may blight 2. If you do, create two 1/1 black and red Goblin creature tokens. (To blight 2, put two -1/-1 counters on a creature you control.)

**P039b** — for `sacrifice-fodder` the engine would bring:
**Heartfire Hero** {R} — Creature — Mouse Soldier 1/1
> Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, put a +1/+1 counter on it.
> When this creature dies, it deals damage equal to its power to each opponent.

**P039c** — for `sac-outlet` the engine would bring:
**Bogardan Dragonheart** {2}{R} — Creature — Human Shaman 2/2
> Sacrifice another creature: Until end of turn, this creature becomes a Dragon with base power and toughness 4/4, flying, and haste.

**P039d** — for `sac-outlet` the engine would bring:
**Warehouse Thief** {3}{R} — Creature — Tiefling Rogue 4/2
> {2}, {T}, Sacrifice an artifact or creature: Exile the top card of your library. Until the end of your next turn, you may play that card.

---

### C040
**Semester's End** {3}{W} — Instant
> Exile any number of target creatures and/or planeswalkers you control. At the beginning of the next end step, return each of them to the battlefield under its owner's control. Each of them enters with an additional +1/+1 counter on it if it's a creature and an additional loyalty counter on it if it's a planeswalker.

The engine says it looks for: `etb`, `has:creature+etb`, `planeswalkers`

**P040a** — for `has:creature+etb` the engine would bring:
**Cloudspire Coordinator** {R}{W} — Creature — Human Pilot 3/1
> When this creature enters, scry 2.
> {T}: Create X 1/1 colorless Pilot creature tokens, where X is the number of Mounts and/or Vehicles that entered the battlefield under your control this turn. The tokens have "This token saddles Mounts and crews Vehicles as though its power were 2 greater."

**P040b** — for `has:creature+etb` the engine would bring:
**Alpine Houndmaster** {R}{W} — Creature — Human Warrior 2/2
> When this creature enters, you may search your library for a card named Alpine Watchdog and/or a card named Igneous Cur, reveal them, put them into your hand, then shuffle.
> Whenever this creature attacks, it gets +X/+0 until end of turn, where X is the number of other attacking creatures.

**P040c** — for `etb` the engine would bring:
**Battalion Foot Soldier** {2}{W} — Creature — Human Soldier 2/2
> When this creature enters, you may search your library for any number of cards named Battalion Foot Soldier, reveal them, put them into your hand, then shuffle.

**P040d** — for `etb` the engine would bring:
**Sandsteppe Outcast** {2}{W} — Creature — Human Warrior 2/1
> When this creature enters, choose one —
> • Put a +1/+1 counter on this creature.
> • Create a 1/1 white Spirit creature token with flying.

**P040e** — for `planeswalkers` the engine would bring:
**Elspeth Resplendent** {3}{W}{W} — Legendary Planeswalker — Elspeth
> +1: Choose up to one target creature. Put a +1/+1 counter and a counter from among flying, first strike, lifelink, or vigilance on it.
> −3: Look at the top seven cards of your library. You may put a permanent card with mana value 3 or less from among them onto the battlefield with a shield counter on it. Put the rest on the bottom of your library in a random order.
> −7: Create five 3/3 white Angel creature tokens with flying.

**P040f** — for `planeswalkers` the engine would bring:
**Kaya, Bane of the Dead** {3}{W/B}{W/B}{W/B} — Legendary Planeswalker — Kaya
> Your opponents and permanents your opponents control with hexproof can be the targets of spells and abilities you control as though they didn't have hexproof.
> −3: Exile target creature.

---

### C041
**Ghoulcaller's Accomplice** {1}{B} — Creature — Human Rogue 2/2
> {3}{B}, Exile this card from your graveyard: Create a 2/2 black Zombie creature token. Activate only as a sorcery.

The engine says it looks for: `discard`, `mill`

**P041a** — for `discard` the engine would bring:
**Dreadwing Scavenger** {1}{U}{B} — Creature — Nightmare Bird 2/2
> Flying
> Whenever this creature enters or attacks, draw a card, then discard a card.
> Threshold — This creature gets +1/+1 and has deathtouch as long as there are seven or more cards in your graveyard.

**P041b** — for `discard` the engine would bring:
**Varina, Lich Queen** {1}{W}{U}{B} — Legendary Creature — Zombie Wizard 4/4
> Whenever you attack with one or more Zombies, draw that many cards, then discard that many cards. You gain that much life.
> {2}, Exile two cards from your graveyard: Create a tapped 2/2 black Zombie creature token.

**P041c** — for `mill` the engine would bring:
**Lord of the Forsaken** {4}{B}{B} — Creature — Demon 6/6
> Flying, trample
> {B}, Sacrifice another creature: Target player mills three cards.
> Pay 1 life: Add {C}. Spend this mana only to cast a spell from your graveyard.

**P041d** — for `mill` the engine would bring:
**Altar of the Wretched // Wretched Bonemass** {2}{B} — Artifact // Creature — Skeleton Horror
> When this artifact enters, you may sacrifice a nontoken creature. If you do, draw X cards, then mill X cards, where X is that creature's power.
> Craft with one or more creatures {2}{B}{B}
> {2}{B}: Return this card from your graveyard to your hand. // Wretched Bonemass's power and toughness are each equal to the total power of the exiled cards used to craft it.
> This creature has flying as long as an exiled card used to craft it has flying. The same is true for first strike, double strike, deathtouch, haste, hexproof, indestructible, lifelink, menace, protection, reach, trample, and vigilance.

---

### C042
**Fathom Mage** {2}{G}{U} — Creature — Human Wizard 1/1
> Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
> Whenever a +1/+1 counter is put on this creature, you may draw a card.

The engine says it looks for: `counter-giver`

**P042a** — for `counter-giver` the engine would bring:
**Guildpact Informant** {2}{U} — Creature — Faerie Rogue 1/1
> Flying
> Whenever this creature deals combat damage to a player or planeswalker, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P042b** — for `counter-giver` the engine would bring:
**Ride the Shoopuf** {1}{G} — Enchantment
> Landfall — Whenever a land you control enters, put a +1/+1 counter on target creature you control.
> {5}{G}{G}: This enchantment becomes a 7/7 Beast creature in addition to its other types.

---

### C043
**Heretic's Punishment** {4}{R} — Enchantment
> {3}{R}: Choose any target, then mill three cards. This enchantment deals damage to that permanent or player equal to the greatest mana value among the milled cards.

The engine says it looks for: `has:card+mv>=5`, `graveyard-ability`

**P043a** — for `has:card+mv>=5` the engine would bring:
**Psychosis Crawler** {5} — Artifact Creature — Phyrexian Horror */*
> Psychosis Crawler's power and toughness are each equal to the number of cards in your hand.
> Whenever you draw a card, each opponent loses 1 life.

**P043b** — for `has:card+mv>=5` the engine would bring:
**Charging Tuskodon** {3}{R}{R} — Creature — Dinosaur 4/4
> Trample
> If this creature would deal combat damage to a player, it deals double that damage to that player instead.

**P043c** — for `graveyard-ability` the engine would bring:
**Twinned Vision** {1}{U/R} — Instant
> Draw a card. If this spell wasn't cast from your hand, draw two cards instead.
> Flashback—{1}{U/R}{U/R}, Discard a card. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P043d** — for `graveyard-ability` the engine would bring:
**Worldheart Phoenix** {3}{R} — Creature — Phoenix 2/2
> Flying
> You may cast this card from your graveyard by paying {W}{U}{B}{R}{G} rather than paying its mana cost. If you do, it enters with two +1/+1 counters on it.

---

### C044
**Sibsig Host** {4}{B} — Creature — Zombie 2/6
> When this creature enters, each player mills three cards.

The engine says it looks for: `graveyard`, `graveyard-ability`

**P044a** — for `graveyard-ability` the engine would bring:
**Eerie Soultender** {2}{B} — Creature — Spirit Cleric 3/1
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {4}{B}, Exile this card from your graveyard: Return another target creature card from your graveyard to your hand.

**P044b** — for `graveyard-ability` the engine would bring:
**Woe Strider** {2}{B} — Creature — Horror 3/2
> When this creature enters, create a 0/1 white Goat creature token.
> Sacrifice another creature: Scry 1.
> Escape—{3}{B}{B}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
> This creature escapes with two +1/+1 counters on it.

**P044c** — for `graveyard` the engine would bring:
**Network Terminal** {3} — Artifact
> {T}: Add one mana of any color.
> {1}, {T}, Tap another untapped artifact you control: Draw a card, then discard a card.

**P044d** — for `graveyard` the engine would bring:
**Gurmag Nightwatch** {2/B}{2/G}{2/U} — Creature — Human Ranger 3/3
> When this creature enters, look at the top three cards of your library. You may put one of those cards back on top of your library. Put the rest into your graveyard.

---

### C045
**Glorfindel, Dauntless Rescuer** {2}{G} — Legendary Creature — Elf Noble 3/2
> Whenever you scry, choose one and Glorfindel gets +1/+1 until end of turn.
> • Glorfindel must be blocked this turn if able.
> • Glorfindel can't be blocked by more than one creature each combat this turn.

The engine says it looks for: `scry`

**P045a** — for `scry` the engine would bring:
**Mana Geode** {3} — Artifact
> When this artifact enters, scry 1.
> {T}: Add one mana of any color.

**P045b** — for `scry` the engine would bring:
**Crystal Ball** {3} — Artifact
> {1}, {T}: Scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

---

### C046
**Rhizome Lurcher** {2}{B}{G} — Creature — Fungus Zombie 2/2
> Undergrowth — This creature enters with a number of +1/+1 counters on it equal to the number of creature cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`, `sac-outlet`

**P046a** — for `sac-outlet` the engine would bring:
**Ashnod, Flesh Mechanist** {B} — Legendary Creature — Human Artificer 1/1
> Deathtouch
> Whenever Ashnod attacks, you may sacrifice another creature. If you do, create a tapped Powerstone token.
> {5}, Exile a creature card from your graveyard: Create a tapped 3/3 colorless Zombie artifact creature token.

**P046b** — for `sac-outlet` the engine would bring:
**Undercity Scavenger** {3}{B} — Creature — Ogre Warrior 3/3
> When this creature enters, you may sacrifice another creature. If you do, put two +1/+1 counters on this creature, then scry 2.

**P046c** — for `graveyard` the engine would bring:
**Stitcher's Supplier** {B} — Creature — Zombie 1/1
> When this creature enters or dies, mill three cards. (Put the top three cards of your library into your graveyard.)

**P046d** — for `graveyard` the engine would bring:
**Eye of Jace** {1} — Artifact
> At the beginning of your upkeep, surveil 1. Then if there are seven or more cards in your graveyard, sacrifice this artifact, it deals 2 damage to each opponent, and you gain 2 life. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)

**P046e** — for `discard` the engine would bring:
**Eyetwitch** {B} — Creature — Eye Bat 1/1
> Flying
> When this creature dies, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P046f** — for `discard` the engine would bring:
**Wild Mongrel** {1}{G} — Creature — Dog 2/2
> Discard a card: This creature gets +1/+1 and becomes the color of your choice until end of turn.

---

### C047
**Lord Skitter's Butcher** {2}{B} — Creature — Rat Peasant 2/3
> When this creature enters, choose one —
> • Create a 1/1 black Rat creature token with "This token can't block."
> • You may sacrifice another creature. If you do, scry 2, then draw a card.
> • Creatures you control gain menace until end of turn.

The engine says it looks for: `tokens`, `saboteur`, `sacrifice-fodder`, `death-payoff`

**P047a** — for `tokens` the engine would bring:
**Kathari Bomber** {1}{B}{R} — Creature — Bird Shaman 2/2
> Flying
> When this creature deals combat damage to a player, create two 1/1 red Goblin creature tokens and sacrifice this creature.
> Unearth {3}{B}{R} ({3}{B}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P047b** — for `tokens` the engine would bring:
**Amzu, Swarm's Hunger** {3}{B}{G} — Legendary Creature — Insect Shaman 3/3
> Flying, menace
> Other Insects you control have menace.
> Whenever one or more cards leave your graveyard, you may create a 1/1 black and green Insect creature token, then put a number of +1/+1 counters on it equal to the greatest mana value among those cards. Do this only once each turn.

**P047c** — for `death-payoff` the engine would bring:
**Mayhem Devil** {1}{B}{R} — Creature — Devil 3/3
> Whenever a player sacrifices a permanent, this creature deals 1 damage to any target.

**P047d** — for `death-payoff` the engine would bring:
**Vengeance Mission** {2}{B} — Enchantment
> Whenever a creature dies, put a quest counter on this enchantment. Target opponent loses 1 life. That player loses 2 life instead if there are seven or more quest counters on this enchantment.

**P047e** — for `saboteur` the engine would bring:
**Desmond Miles** {1}{B} — Legendary Creature — Human Assassin 1/3
> Menace
> Desmond Miles gets +1/+0 for each other Assassin you control and each Assassin card in your graveyard.
> Whenever Desmond Miles deals combat damage to a player, surveil X, where X is the amount of damage it dealt to that player.

**P047f** — for `saboteur` the engine would bring:
**Abyssal Specter** {2}{B}{B} — Creature — Specter 2/3
> Flying
> Whenever this creature deals damage to a player, that player discards a card.

---

### C048
**Sam's Desperate Rescue** {B} — Sorcery
> Return target creature card from your graveyard to your hand. The Ring tempts you.

The engine says it looks for: `graveyard`, `mill`, `discard`, `ring`

**P048a** — for `ring` the engine would bring:
**Uruk-hai Berserker** {2}{B} — Creature — Orc Berserker 3/2
> When this creature enters, the Ring tempts you.

**P048b** — for `ring` the engine would bring:
**Inherited Envelope** {3} — Artifact
> When this artifact enters, the Ring tempts you.
> {T}: Add one mana of any color.

**P048c** — for `graveyard` the engine would bring:
**Bloodtithe Harvester** {B}{R} — Creature — Vampire 3/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {T}, Sacrifice this creature: Target creature gets -X/-X until end of turn, where X is twice the number of Blood tokens you control. Activate only as a sorcery.

**P048d** — for `graveyard` the engine would bring:
**Shambling Shell** {1}{B}{G} — Creature — Plant Zombie 3/1
> Sacrifice this creature: Put a +1/+1 counter on target creature.
> Dredge 3 (If you would draw a card, you may mill three cards instead. If you do, return this card from your graveyard to your hand.)

**P048e** — for `mill` the engine would bring:
**Rowan's Grim Search** {2}{B} — Instant
> Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
> If this spell was bargained, look at the top four cards of your library, then put up to two of them back on top of your library in any order and the rest into your graveyard.
> You draw two cards and you lose 2 life.

**P048f** — for `mill` the engine would bring:
**Disciples of Gix** {4}{B}{B} — Creature — Phyrexian Human 4/4
> When this creature enters, search your library for up to three artifact cards, put them into your graveyard, then shuffle.

---

### C049
**The Haunt of Hightower** {4}{B}{B} — Legendary Creature — Vampire 3/3
> Flying, lifelink
> Whenever The Haunt of Hightower attacks, defending player discards a card.
> Whenever a card is put into an opponent's graveyard from anywhere, put a +1/+1 counter on The Haunt of Hightower.

The engine says it looks for: `opp-discard`

**P049a** — for `opp-discard` the engine would bring:
**Pain // Suffering** {B} // {3}{R} — Sorcery // Sorcery
> Target player discards a card. // Destroy target land.

**P049b** — for `opp-discard` the engine would bring:
**Aggressive Sabotage** {2}{B} — Sorcery
> Kicker {R} (You may pay an additional {R} as you cast this spell.)
> Target player discards two cards. If this spell was kicked, it deals 3 damage to that player.

---

### C050
**Gaze of Justice** {W} — Sorcery
> As an additional cost to cast this spell, tap three untapped white creatures you control.
> Exile target creature.
> Flashback {5}{W} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

The engine says it looks for: `discard`, `mill`, `has:creature+white`

**P050a** — for `has:creature+white` the engine would bring:
**Kor Castigator** {1}{W} — Creature — Kor Wizard Ally 3/1
> This creature can't be blocked by Eldrazi Scions.

**P050b** — for `has:creature+white` the engine would bring:
**Requiem Angel** {5}{W} — Creature — Angel 5/5
> Flying
> Whenever another non-Spirit creature you control dies, create a 1/1 white Spirit creature token with flying.

**P050c** — for `mill` the engine would bring:
**Firja, Judge of Valor** {2}{W}{B}{B} — Legendary Creature — Angel Cleric 2/4
> Flying, lifelink
> Whenever you cast your second spell each turn, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

**P050d** — for `mill` the engine would bring:
**Tetzin, Gnome Champion // The Golden-Gear Colossus** {U}{R}{W} — Legendary Artifact Creature — Gnome // Legendary Artifact Creature — Gnome 2/2
> Whenever Tetzin or another double-faced artifact you control enters, mill three cards. You may put an artifact card from among them into your hand.
> Craft with six artifacts {4} ({4}, Exile this artifact, Exile the six from among other permanents you control and/or cards from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Vigilance, trample
> Whenever The Golden-Gear Colossus enters or attacks, transform up to one other target double-faced artifact you control. Create two 1/1 colorless Gnome artifact creature tokens.

**P050e** — for `discard` the engine would bring:
**Icatian Crier** {2}{W} — Creature — Human Spellshaper 1/1
> {1}{W}, {T}, Discard a card: Create two 1/1 white Citizen creature tokens.

**P050f** — for `discard` the engine would bring:
**The Echoverse Fulcrum** {2} — Legendary Artifact
> When The Echoverse Fulcrum enters, draw a card, then discard a card.
> {5}, {T}, Exile The Echoverse Fulcrum: Destroy all creatures. Activate only as a sorcery.

---

### C051
**Midnight Snack** {2}{B} — Enchantment
> Raid — At the beginning of your end step, if you attacked this turn, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}{B}, Sacrifice this enchantment: Target opponent loses X life, where X is the amount of life you gained this turn.

The engine says it looks for: `lifegain`, `food`, `attackers`

**P051a** — for `food` the engine would bring:
**Voracious Fell Beast** {4}{B}{B} — Creature — Drake Beast 4/4
> Flying
> When this creature enters, each opponent sacrifices a creature of their choice. Create a Food token for each creature sacrificed this way. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P051b** — for `food` the engine would bring:
**Vinereap Mentor** {B}{G} — Creature — Squirrel Druid 3/2
> When this creature enters or dies, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P051c** — for `lifegain` the engine would bring:
**Pactdoll Terror** {3}{B} — Artifact Creature — Toy 3/4
> Whenever this creature or another artifact you control enters, each opponent loses 1 life and you gain 1 life.

**P051d** — for `lifegain` the engine would bring:
**Essence Pulse** {3}{B} — Sorcery
> You gain 2 life. Each creature gets -X/-X until end of turn, where X is the amount of life you gained this turn.

**P051e** — for `attackers` the engine would bring:
**Restless Apparition** {W/B}{W/B}{W/B} — Creature — Spirit 2/2
> {W/B}{W/B}{W/B}: This creature gets +3/+3 until end of turn.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P051f** — for `attackers` the engine would bring:
**Voracious Vermin** {2}{B} — Creature — Rat 2/1
> When this creature enters, create a 1/1 black Rat creature token with "This token can't block."
> Whenever another creature you control dies, put a +1/+1 counter on this creature.

---

### C052
**Fodder Cannon** {4} — Artifact
> {4}, {T}, Sacrifice a creature: This artifact deals 4 damage to target creature.

The engine says it looks for: `tokens`, `death-trigger`, `sacrifice-fodder`, `death-payoff`

**P052a** — for `death-trigger` the engine would bring:
**Ithilien Kingfisher** {2}{U} — Creature — Bird 2/1
> Flying
> When this creature dies, draw a card.

**P052b** — for `death-trigger` the engine would bring:
**Oculus** {1}{U} — Creature — Phyrexian Homunculus 1/1
> When this creature dies, you may draw a card.

**P052c** — for `tokens` the engine would bring:
**Vren, the Relentless** {2}{U}{B} — Legendary Creature — Rat Rogue 3/4
> Ward {2}
> If a creature an opponent controls would die, exile it instead.
> At the beginning of each end step, create X 1/1 black Rat creature tokens with "This token gets +1/+1 for each other Rat you control," where X is the number of creatures that were exiled under your opponents' control this turn.

**P052d** — for `tokens` the engine would bring:
**Stangg, Echo Warrior** {2}{R}{G} — Legendary Creature — Human Warrior 3/4
> Whenever Stangg attacks, create Stangg Twin, a legendary 3/4 red and green Human Warrior creature token. It enters tapped and attacking. For each Aura and Equipment attached to Stangg, create a token that's a copy of it attached to Stangg Twin. Sacrifice all tokens created this way at the beginning of the next end step.

**P052e** — for `sacrifice-fodder` the engine would bring:
**Explosive Prodigy** {1}{R} — Creature — Elemental Sorcerer 1/1
> Vivid — When this creature enters, it deals X damage to target creature an opponent controls, where X is the number of colors among permanents you control.

**P052f** — for `sacrifice-fodder` the engine would bring:
**Vineshaper Prodigy** {1}{G} — Creature — Elf Druid 2/2
> Kicker {1}{U} (You may pay an additional {1}{U} as you cast this spell.)
> When this creature enters, if it was kicked, look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

---

### C053
**Molten Note** {X}{R}{W} — Sorcery
> Molten Note deals damage to target creature equal to the amount of mana spent to cast this spell. Untap all creatures you control.
> Flashback {6}{R}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `tap-ability`, `discard`, `mill`

**P053a** — for `tap-ability` the engine would bring:
**Ragged Playmate** {1}{R} — Artifact Creature — Toy 2/2
> {1}, {T}: Target creature with power 2 or less can't be blocked this turn.

**P053b** — for `tap-ability` the engine would bring:
**Hotfoot Gnome** {2}{R} — Artifact Creature — Gnome 3/1
> Haste
> {T}: Another target creature gains haste until end of turn.

**P053c** — for `discard` the engine would bring:
**Merchant of the Vale // Haggle** {2}{R} // {R} — Creature — Human Peasant // Instant — Adventure 2/3
> {2}{R}, Discard a card: Draw a card. // You may discard a card. If you do, draw a card. (Then exile this card. You may cast the creature later from exile.)

**P053d** — for `discard` the engine would bring:
**Jackdaw** {1}{U}{R} — Legendary Artifact — Vehicle 4/4
> Whenever Jackdaw deals combat damage to a player, you may discard your hand. If you do, draw a card for each artifact you control.
> Crew 3

**P053e** — for `mill` the engine would bring:
**Rex, Cyber-Hound** {1}{W}{U} — Legendary Artifact Creature — Robot Dog 2/2
> Whenever Rex deals combat damage to a player, they mill two cards and you get {E}{E} (two energy counters).
> Pay {E}{E}: Choose target creature card in a graveyard. Exile it with a brain counter on it. Activate only as a sorcery.
> Rex has all activated abilities of all cards in exile with brain counters on them.

**P053f** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

---

### C054
**Raph's Bravado** {1}{R} — Enchantment
> During your turn, attacking creatures get +1/+0.

The engine says it looks for: `tokens`

**P054a** — for `tokens` the engine would bring:
**Konstrari Improviser // Soul Tether** {1}{R/G} // {2}{R/G} — Creature — Human Artificer // Sorcery 2/2
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Create a Heartwood token. (It's a red and green artifact with "{T}: Add {R} or {G}.")

**P054b** — for `tokens` the engine would bring:
**Akki Ember-Keeper** {1}{R} — Enchantment Creature — Goblin Warrior 2/1
> Whenever a nontoken modified creature you control dies, create a 1/1 colorless Spirit creature token. (Equipment, Auras you control, and counters are modifications.)

---

### C055
**Hugh, First of Many** {1}{W}{U}{B} — Legendary Artifact Creature — Borg 3/4
> Artifact spells you cast have replicate {2}{U}. (Whenever you cast an artifact spell, copy it for each time you paid its replicate cost. Each copy becomes a token.)

The engine says it looks for: `has:artifact`, `fixing`

**P055a** — for `fixing` the engine would bring:
**Renegade Map** {1} — Artifact
> This artifact enters tapped.
> {T}, Sacrifice this artifact: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.

**P055b** — for `fixing` the engine would bring:
**Kaleidostone** {2} — Artifact
> When this artifact enters, draw a card.
> {5}, {T}, Sacrifice this artifact: Add {W}{U}{B}{R}{G}.

**P055c** — for `has:artifact` the engine would bring:
**Chrome Prowler** {2}{U} — Artifact Creature — Phyrexian Cat 3/2
> Flash
> When this creature enters, tap target creature an opponent controls.

**P055d** — for `has:artifact` the engine would bring:
**Sicarian Infiltrator** {2}{U} — Artifact Creature — Human Soldier 1/2
> Flash
> Squad {2} (As an additional cost to cast this spell, you may pay {2} any number of times. When this creature enters, create that many tokens that are copies of it.)
> Benediction of the Omnissiah — When this creature enters, draw a card.

---

### C056
**Polukranos, Unchained** {2}{B}{G} — Legendary Creature — Zombie Hydra 0/0
> Polukranos enters with six +1/+1 counters on it. It escapes with twelve +1/+1 counters on it instead.
> If damage would be dealt to Polukranos while it has a +1/+1 counter on it, prevent that damage and remove that many +1/+1 counters from it.
> {1}{B}{G}: Polukranos fights another target creature.
> Escape—{4}{B}{G}, Exile six other cards from your graveyard.

The engine says it looks for: `mill`, `discard`

**P056a** — for `mill` the engine would bring:
**Sparring Dummy** {1}{G} — Artifact Creature — Scarecrow 1/3
> Defender
> {T}: Mill a card. You may put a land card milled this way into your hand. You gain 2 life if a Lesson card is milled this way. (To mill a card, put the top card of your library into your graveyard.)

**P056b** — for `mill` the engine would bring:
**Vorinclex // The Grand Evolution** {3}{G}{G} — Legendary Creature — Phyrexian Praetor // Enchantment — Saga 6/6
> Reach, trample
> When Vorinclex enters, search your library for up to two Forest cards, reveal them, put them into your hand, then shuffle.
> {6}{G}{G}: Exile Vorinclex, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery. // (As this Saga enters and after your draw step, add a lore counter.)
> I — Mill ten cards. Put up to two creature cards from among the milled cards onto the battlefield.
> II — Distribute seven +1/+1 counters among any number of target creatures you control.
> III — Until end of turn, creatures you control gain "{1}: This creature fights target creature you don't control." Exile this Saga, then return it to the battlefield (front face up).

**P056c** — for `discard` the engine would bring:
**Sinister Concoction** {B} — Enchantment
> {B}, Pay 1 life, Mill a card, Discard a card, Sacrifice this enchantment: Destroy target creature.

**P056d** — for `discard` the engine would bring:
**Skeleton Key** {1} — Artifact — Equipment
> Equipped creature has skulk. (It can't be blocked by creatures with greater power.)
> Whenever equipped creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Equip {2}

---

### C057
**Fblthp, Lost on the Range** {1}{U}{U} — Legendary Creature — Homunculus 1/1
> Ward {2}
> You may look at the top card of your library any time.
> The top card of your library has plot. The plot cost is equal to its mana cost.
> You may plot nonland cards from the top of your library.

The engine says it looks for: `top-manipulation`, `plot`

**P057a** — for `plot` the engine would bring:
**Plan the Heist** {2}{U}{U} — Sorcery
> Surveil 3 if you have no cards in hand. Then draw three cards. (To surveil 3, look at the top three cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> Plot {3}{U} (You may pay {3}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P057b** — for `plot` the engine would bring:
**Loan Shark** {3}{U} — Creature — Shark Rogue 3/4
> When this creature enters, if you've cast two or more spells this turn, draw a card.
> Plot {3}{U} (You may pay {3}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P057c** — for `top-manipulation` the engine would bring:
**Gossip's Talent** {1}{U} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> Whenever a creature you control enters, surveil 1.
> {1}{U}: Level 2
> Whenever you attack, target attacking creature with power 3 or less can't be blocked this turn.
> {3}{U}: Level 3
> Whenever a creature you control deals combat damage to a player, you may exile it, then return it to the battlefield under its owner's control.

**P057d** — for `top-manipulation` the engine would bring:
**Jace's Sanctum** {3}{U} — Enchantment
> Instant and sorcery spells you cast cost {1} less to cast.
> Whenever you cast an instant or sorcery spell, scry 1.

---

### C058
**Knight of the Reliquary** {1}{G}{W} — Creature — Human Knight 2/2
> This creature gets +1/+1 for each land card in your graveyard.
> {T}, Sacrifice a Forest or Plains: Search your library for a land card, put it onto the battlefield, then shuffle.

The engine says it looks for: `graveyard`, `mill`, `discard`, `lands-in-graveyard`

**P058a** — for `graveyard` the engine would bring:
**Drown in Filth** {B}{G} — Sorcery
> Choose target creature. Mill four cards, then that creature gets -1/-1 until end of turn for each land card in your graveyard.

**P058b** — for `graveyard` the engine would bring:
**Victor, Valgavoth's Seneschal** {1}{W}{B} — Legendary Creature — Human Warlock 3/3
> Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, surveil 2 if this is the first time this ability has resolved this turn. If it's the second time, each opponent discards a card. If it's the third time, put a creature card from a graveyard onto the battlefield under your control.

**P058c** — for `lands-in-graveyard` the engine would bring:
**Pack Guardian** {2}{G}{G} — Creature — Wolf Spirit 4/3
> Flash
> When this creature enters, you may discard a land card. If you do, create a 2/2 green Wolf creature token.

**P058d** — for `lands-in-graveyard` the engine would bring:
**Silvan Reveler** {2}{G}{U} — Creature — Elf Citizen 3/2
> When this creature enters, draw a card, then discard a card. If you discard a land card this way, put it from your graveyard onto the battlefield tapped.
> Landfall — Whenever a land you control enters, you may pay {1}{G}{U}. If you do, return this card from your graveyard to your hand.

**P058e** — for `discard` the engine would bring:
**Argentum Masticore** {5} — Artifact Creature — Phyrexian Masticore 5/5
> First strike, protection from multicolored
> At the beginning of your upkeep, sacrifice this creature unless you discard a card. When you discard a card this way, destroy target nonland permanent an opponent controls with mana value less than or equal to the mana value of the discarded card.

**P058f** — for `discard` the engine would bring:
**Gert and Old Lace, Runaways** {2}{R/G} — Legendary Creature — Human Dinosaur Hero 4/3
> Trample (This creature can deal excess combat damage to the player they're attacking.)
> When Gert and Old Lace enter, you may discard a card. If you do, search your library for a basic land card, reveal it, put it into your hand, then shuffle.

---

### C059
**Chorale of the Void** {3}{B} — Enchantment — Aura
> Enchant creature you control
> Whenever enchanted creature attacks, put target creature card from defending player's graveyard onto the battlefield under your control tapped and attacking.
> Void — At the beginning of your end step, sacrifice this Aura unless a nonland permanent left the battlefield this turn or a spell was warped this turn.

The engine says it looks for: `sac-outlet`, `has:card+sac-outlet|artifact-tokens|sacrifice-fodder`, `removal`, `has:card+sac-outlet|blink|kill|artifact-tokens`

**P059a** — for `removal` the engine would bring:
**End of the Hunt** {1}{B} — Sorcery
> Target opponent exiles a creature or planeswalker they control with the greatest mana value among creatures and planeswalkers they control.

**P059b** — for `removal` the engine would bring:
**Stabbing Pain** {B} — Instant
> Target creature gets -1/-1 until end of turn. Tap that creature.

**P059c** — for `sac-outlet` the engine would bring:
**Vampire Aristocrat** {2}{B} — Creature — Vampire Rogue Noble 2/2
> Sacrifice a creature: This creature gets +2/+2 until end of turn.

**P059d** — for `sac-outlet` the engine would bring:
**Recurring Nightmare** {2}{B} — Enchantment
> Sacrifice a creature, Return this enchantment to its owner's hand: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.

**P059e** — for `has:card+sac-outlet|artifact-tokens|sacrifice-fodder` the engine would bring:
**Undercity Dire Rat** {1}{B} — Creature — Rat 2/2
> Rat Tail — When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P059f** — for `has:card+sac-outlet|artifact-tokens|sacrifice-fodder` the engine would bring:
**Dusk Legion Zealot** {1}{B} — Creature — Vampire Soldier 1/1
> When this creature enters, you draw a card and you lose 1 life.

---

### C060
**Gran-Gran** {U} — Legendary Creature — Human Peasant Ally 1/2
> Whenever Gran-Gran becomes tapped, draw a card, then discard a card.
> Noncreature spells you cast cost {1} less to cast as long as there are three or more Lesson cards in your graveyard.

The engine says it looks for: `lessons`, `graveyard-ability`, `noncreature`

**P060a** — for `noncreature` the engine would bring:
**Glacial Dragonhunt** {U}{R} — Sorcery
> Draw a card, then you may discard a card. When you discard a nonland card this way, Glacial Dragonhunt deals 3 damage to target creature.
> Harmonize {4}{U}{R} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

**P060b** — for `noncreature` the engine would bring:
**Clutch of Currents** {U} — Sorcery
> Return target creature to its owner's hand.
> Awaken 3—{4}{U} (If you cast this spell for {4}{U}, also put three +1/+1 counters on target land you control and it becomes a 0/0 Elemental creature with haste. It's still a land.)

**P060c** — for `lessons` the engine would bring:
**Zuko's Exile** {5} — Instant — Lesson
> Exile target artifact, creature, or enchantment. Its controller creates a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P060d** — for `lessons` the engine would bring:
**Boomerang Basics** {U} — Sorcery — Lesson
> Return target nonland permanent to its owner's hand. If you controlled that permanent, draw a card.

**P060e** — for `graveyard-ability` the engine would bring:
**Galedrifter // Waildrifter** {3}{U} — Creature — Hippogriff // Creature — Hippogriff Spirit 3/2
> Flying
> Disturb {4}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> If Waildrifter would be put into a graveyard from anywhere, exile it instead.

**P060f** — for `graveyard-ability` the engine would bring:
**Deep Analysis** {3}{U} — Sorcery
> Target player draws two cards.
> Flashback—{1}{U}, Pay 3 life. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C061
**Minn, Wily Illusionist** {1}{U}{U} — Legendary Creature — Gnome Wizard 1/3
> Whenever you draw your second card each turn, create a 1/1 blue Illusion creature token with "This token gets +1/+0 for each other Illusion you control."
> Whenever an Illusion you control dies, you may put a permanent card with mana value less than or equal to that creature's power from your hand onto the battlefield.

The engine says it looks for: `extra-draw`, `tribe-illusion`

**P061a** — for `tribe-illusion` the engine would bring:
**Veiling Oddity** {3}{U} — Creature — Illusion 2/3
> Suspend 4—{1}{U} (Rather than cast this card from your hand, you may pay {1}{U} and exile it with four time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)
> When the last time counter is removed from this card while it's exiled, creatures can't be blocked this turn.

**P061b** — for `tribe-illusion` the engine would bring:
**Dream Stalker** {1}{U} — Creature — Illusion 1/5
> When this creature enters, return a permanent you control to its owner's hand.

**P061c** — for `extra-draw` the engine would bring:
**Research Assistant** {1}{U} — Creature — Human Wizard 1/3
> {3}{U}, {T}: Draw a card, then discard a card.

**P061d** — for `extra-draw` the engine would bring:
**Serum Tank** {3} — Artifact
> Whenever this artifact or another artifact enters, put a charge counter on this artifact.
> {3}, {T}, Remove a charge counter from this artifact: Draw a card.

---

### C062
**Vengeful Warchief** {4}{B} — Creature — Orc Warrior 4/4
> Whenever you lose life for the first time each turn, put a +1/+1 counter on this creature. (Damage causes loss of life.)

The engine says it looks for: `pays-life`

**P062a** — for `pays-life` the engine would bring:
**Stargaze** {X}{B}{B} — Sorcery
> Look at twice X cards from the top of your library. Put X cards from among them into your hand and the rest into your graveyard. You lose X life.

**P062b** — for `pays-life` the engine would bring:
**Phyrexian Gargantua** {4}{B}{B} — Creature — Phyrexian Horror 4/4
> When this creature enters, you draw two cards and you lose 2 life.

---

### C063
**Underworld Coinsmith** {W}{B} — Enchantment Creature — Human Cleric 2/2
> Constellation — Whenever this creature or another enchantment you control enters, you gain 1 life.
> {W}{B}, Pay 1 life: Each opponent loses 1 life.

The engine says it looks for: `enchantments`

**P063a** — for `enchantments` the engine would bring:
**Tinybones Joins Up** {B} — Legendary Enchantment
> When Tinybones Joins Up enters, any number of target players each discard a card.
> Whenever a legendary creature you control enters, any number of target players each mill a card and lose 1 life.

**P063b** — for `enchantments` the engine would bring:
**Abzan Ascendancy** {W}{B}{G} — Enchantment
> When this enchantment enters, put a +1/+1 counter on each creature you control.
> Whenever a nontoken creature you control dies, create a 1/1 white Spirit creature token with flying.

---

### C064
**Elspeth, Storm Slayer** {3}{W}{W} — Legendary Planeswalker — Elspeth
> If one or more tokens would be created under your control, twice that many of those tokens are created instead.
> +1: Create a 1/1 white Soldier creature token.
> 0: Put a +1/+1 counter on each creature you control. Those creatures gain flying until your next turn.
> −3: Destroy target creature an opponent controls with mana value 3 or greater.

The engine says it looks for: `tokens`

**P064a** — for `tokens` the engine would bring:
**Spirit Summoning** {1}{R/W}{R/W} — Sorcery — Lesson
> Create a 3/2 red and white Spirit creature token.

**P064b** — for `tokens` the engine would bring:
**Intrepid Rabbit** {2}{W} — Creature — Rabbit Soldier 3/2
> Offspring {1} (You may pay an additional {1} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
> When this creature enters, target creature you control gets +1/+1 until end of turn.

---

### C065
**Mobilizer Mech** {1}{U} — Artifact — Vehicle 3/4
> Flying
> Whenever this Vehicle becomes crewed, up to one other target Vehicle you control becomes an artifact creature until end of turn.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

The engine says it looks for: `vehicles`

**P065a** — for `vehicles` the engine would bring:
**Great Gilded Boat** {2}{U} — Artifact — Vehicle 4/4
> Whenever you attack, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P065b** — for `vehicles` the engine would bring:
**Sleek Schooner** {3} — Artifact — Vehicle 4/3
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C066
**Setessan Skirmisher** {1}{G} — Creature — Human Warrior 2/1
> Constellation — Whenever an enchantment you control enters, this creature gets +1/+1 until end of turn.

The engine says it looks for: `enchantments`

**P066a** — for `enchantments` the engine would bring:
**Primal Empathy** {1}{G}{U} — Enchantment
> At the beginning of your upkeep, draw a card if you control a creature with the greatest power among creatures on the battlefield. Otherwise, put a +1/+1 counter on a creature you control.

**P066b** — for `enchantments` the engine would bring:
**Bamboo Grove Archer** {1}{G} — Enchantment Creature — Snake Archer 3/3
> Defender, reach
> Channel — {4}{G}, Discard this card: Destroy target creature with flying.

---

### C067
**Rewrite Regrets** {3}{B} — Sorcery
> Return target creature or planeswalker card with mana value 6 or less from your graveyard to the battlefield.
> Empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:planeswalker+mv<=6`

**P067a** — for `graveyard` the engine would bring:
**Creeping Dread** {3}{B} — Enchantment
> At the beginning of your upkeep, each player discards a card. Each opponent who discarded a card that shares a card type with the card you discarded loses 3 life. (Players reveal the discarded cards simultaneously.)

**P067b** — for `graveyard` the engine would bring:
**Miasmic Mummy** {1}{B} — Creature — Zombie Jackal 2/2
> When this creature enters, each player discards a card.

**P067c** — for `has:planeswalker+mv<=6` the engine would bring:
**Tyvar Kell** {2}{G}{G} — Legendary Planeswalker — Tyvar
> Elves you control have "{T}: Add {B}."
> +1: Put a +1/+1 counter on up to one target Elf. Untap it. It gains deathtouch until end of turn.
> 0: Create a 1/1 green Elf Warrior creature token.
> −6: You get an emblem with "Whenever you cast an Elf spell, it gains haste until end of turn and you draw two cards."

**P067d** — for `has:planeswalker+mv<=6` the engine would bring:
**Vraska, Relic Seeker** {4}{B}{G} — Legendary Planeswalker — Vraska
> +2: Create a 2/2 black Pirate creature token with menace.
> −3: Destroy target artifact, creature, or enchantment. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> −10: Target player's life total becomes 1.

**P067e** — for `discard` the engine would bring:
**Cryptbreaker** {B} — Creature — Zombie 1/1
> {1}{B}, {T}, Discard a card: Create a 2/2 black Zombie creature token.
> Tap three untapped Zombies you control: You draw a card and lose 1 life.

**P067f** — for `discard` the engine would bring:
**Starting Column** {3} — Artifact
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {T}: Add one mana of any color.
> Max speed — {T}, Sacrifice this artifact: Draw two cards, then discard a card.

---

### C068
**Tortured Existence** {B} — Enchantment
> {B}, Discard a creature card: Return target creature card from your graveyard to your hand.

The engine says it looks for: `graveyard`, `mill`

**P068a** — for `mill` the engine would bring:
**Another Chance** {2}{B} — Instant
> You may mill two cards. Then return up to two creature cards from your graveyard to your hand. (To mill two cards, put the top two cards of your library into your graveyard.)

**P068b** — for `mill` the engine would bring:
**Grave Strength** {1}{B} — Sorcery
> Choose target creature. Mill three cards, then put a +1/+1 counter on that creature for each creature card in your graveyard. (To mill three cards, put the top three cards of your library into your graveyard.)

**P068c** — for `graveyard` the engine would bring:
**Network Terminal** {3} — Artifact
> {T}: Add one mana of any color.
> {1}, {T}, Tap another untapped artifact you control: Draw a card, then discard a card.

**P068d** — for `graveyard` the engine would bring:
**Koma's Faithful** {2}{B} — Creature — Elf Cleric 3/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> When this creature dies, each player mills three cards. (They each put the top three cards of their library into their graveyard.)

---

### C069
**Nezumi Bone-Reader** {1}{B} — Creature — Rat Shaman 1/1
> {B}, Sacrifice a creature: Target player discards a card. Activate only as a sorcery.

The engine says it looks for: `tokens`, `death-trigger`, `sacrifice-fodder`, `death-payoff`

**P069a** — for `death-payoff` the engine would bring:
**Poison-Tip Archer** {2}{B}{G} — Creature — Elf Archer 2/3
> Reach (This creature can block creatures with flying.)
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> Whenever another creature dies, each opponent loses 1 life.

**P069b** — for `death-payoff` the engine would bring:
**Dreadhound** {4}{B}{B} — Creature — Demon Dog 6/6
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> Whenever a creature dies or a creature card is put into a graveyard from a library, each opponent loses 1 life.

**P069c** — for `tokens` the engine would bring:
**Ponyback Brigade** {3}{R}{W}{B} — Creature — Goblin Warrior 2/2
> When this creature enters or is turned face up, create three 1/1 red Goblin creature tokens.
> Morph {2}{R}{W}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P069d** — for `tokens` the engine would bring:
**Haunted Dead** {3}{B} — Creature — Zombie 2/2
> When this creature enters, create a 1/1 white Spirit creature token with flying.
> {1}{B}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

**P069e** — for `sacrifice-fodder` the engine would bring:
**Baron Bertram Graywater** {2}{W}{B} — Legendary Creature — Vampire Noble 3/4
> Whenever one or more tokens you control enter, create a 1/1 black Vampire Rogue creature token with lifelink. This ability triggers only once each turn.
> {1}{B}, Sacrifice another creature or artifact: Draw a card.

**P069f** — for `sacrifice-fodder` the engine would bring:
**Embermouth Sentinel** {2} — Artifact Creature — Chimera 2/1
> When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top. If you control a Dragon, put that card onto the battlefield tapped instead.

---

### C070
**The Gaffer** {2}{W} — Legendary Creature — Halfling Peasant 2/3
> At the beginning of each end step, if you gained 3 or more life this turn, draw a card.

The engine says it looks for: `lifegain`

**P070a** — for `lifegain` the engine would bring:
**Baneslayer Angel** {3}{W}{W} — Creature — Angel 5/5
> Flying, first strike, lifelink, protection from Demons and from Dragons

**P070b** — for `lifegain` the engine would bring:
**Prairie Dog** {1}{W} — Creature — Squirrel 2/2
> Lifelink
> At the beginning of your end step, if you haven't cast a spell from your hand this turn, put a +1/+1 counter on this creature.
> {4}{W}: Until end of turn, if you would put one or more +1/+1 counters on a creature you control, put that many plus one +1/+1 counters on it instead.
