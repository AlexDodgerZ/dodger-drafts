# Pairing audit cycle-020, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-020/A2.txt.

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
**Lion Umbra** {G}{G} — Enchantment — Aura
> Enchant modified creature (Equipment, Auras its controller controls, and counters are modifications.)
> Enchanted creature gets +3/+3 and has reach and vigilance.
> Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

The engine says it looks for: `counters`, `equipment`, `auras`

**P001a** — for `equipment` the engine would bring:
**Short Bow** {2} — Artifact — Equipment
> Equipped creature gets +1/+1 and has reach and vigilance.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P001b** — for `equipment` the engine would bring:
**Hedron Blade** {1} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Whenever equipped creature becomes blocked by one or more colorless creatures, it gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy it.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P001c** — for `counters` the engine would bring:
**Dragonscale Boon** {3}{G} — Instant
> Put two +1/+1 counters on target creature and untap it.

**P001d** — for `counters` the engine would bring:
**Festerhide Boar** {3}{G} — Creature — Boar 3/3
> Trample
> Morbid — This creature enters with two +1/+1 counters on it if a creature died this turn.

**P001e** — for `auras` the engine would bring:
**Mantle of the Wolf** {3}{G} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +4/+4.
> When this Aura is put into a graveyard from the battlefield, create two 2/2 green Wolf creature tokens.

**P001f** — for `auras` the engine would bring:
**Strength of the Harvest // Haven of the Harvest** {2}{G/W} — Enchantment — Aura // Land
> Enchant creature
> Enchanted creature gets +1/+1 for each creature and/or enchantment you control. // This land enters tapped.
> {T}: Add {G} or {W}.

---

### C002
**Sands of Delirium** {3} — Artifact
> {X}, {T}: Target player mills X cards.

The engine says it looks for: `opp-mill`

**P002a** — for `opp-mill` the engine would bring:
**Compelling Argument** {1}{U} — Sorcery
> Target player mills five cards.
> Cycling {U} ({U}, Discard this card: Draw a card.)

**P002b** — for `opp-mill` the engine would bring:
**Returned Centaur** {3}{B} — Creature — Zombie Centaur 2/4
> When this creature enters, target player mills four cards.

---

### C003
**Famished Paladin** {1}{W} — Creature — Vampire Knight 3/3
> This creature doesn't untap during your untap step.
> Whenever you gain life, untap this creature.

The engine says it looks for: `lifegain`

**P003a** — for `lifegain` the engine would bring:
**Denethor, Ruling Steward** {1}{W}{B} — Legendary Creature — Human Noble 2/4
> At the beginning of your end step, if a creature died under your control this turn, create a 1/1 white Human Soldier creature token.
> {2}, Sacrifice another creature: Each opponent loses 1 life and you gain 1 life.

**P003b** — for `lifegain` the engine would bring:
**Eriette's Lullaby** {1}{W} — Sorcery
> Destroy target tapped creature. You gain 2 life.

---

### C004
**Bessie, the Doctor's Roadster** {2} — Legendary Artifact — Vehicle 3/4
> Haste
> Whenever Bessie attacks, another target legendary creature can't be blocked this turn.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

The engine says it looks for: `has:legendary+creature`, `saboteur`

**P004a** — for `saboteur` the engine would bring:
**Dimir Cutpurse** {1}{U}{B} — Creature — Spirit 2/2
> Whenever this creature deals combat damage to a player, that player discards a card and you draw a card.

**P004b** — for `saboteur` the engine would bring:
**Woebearer** {4}{B} — Creature — Zombie 2/3
> Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
> Whenever this creature deals combat damage to a player, you may return target creature card from your graveyard to your hand.

**P004c** — for `has:legendary+creature` the engine would bring:
**Raph & Leo, Sibling Rivals** {1}{R/W}{R/W} — Legendary Creature — Mutant Ninja Turtle 2/4
> Whenever Raph & Leo attack, if it's the first combat phase of the turn, untap one or two target attacking creatures. After this phase, there is an additional combat phase.

**P004d** — for `has:legendary+creature` the engine would bring:
**Teysa Karlov** {2}{W}{B} — Legendary Creature — Human Advisor 2/4
> If a creature dying causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.
> Creature tokens you control have vigilance and lifelink.

---

### C005
**Windgrace Acolyte** {4}{B} — Creature — Cat Warrior 3/2
> Flying
> When this creature enters, mill three cards and you gain 3 life.

The engine says it looks for: `graveyard`, `graveyard-ability`

**P005a** — for `graveyard` the engine would bring:
**Call the Bloodline** {1}{B} — Enchantment
> {1}, Discard a card: Create a 1/1 black Vampire Knight creature token with lifelink. Activate only once each turn.

**P005b** — for `graveyard` the engine would bring:
**Markov Dreadknight** {3}{B}{B} — Creature — Vampire Knight 3/3
> Flying
> {2}{B}, Discard a card: Put two +1/+1 counters on this creature.

**P005c** — for `graveyard-ability` the engine would bring:
**Tunnel Rats** {1}{B} — Creature — Rat 2/2
> {4}{B}: Return this card from your graveyard to the battlefield tapped.

**P005d** — for `graveyard-ability` the engine would bring:
**Fleshless Gladiator** {1}{B} — Creature — Phyrexian Skeleton 2/2
> Corrupted — {2}{B}: Return this card from your graveyard to the battlefield tapped. You lose 1 life. Activate only if an opponent has three or more poison counters.

---

### C006
**Terrific Team-Up** {3}{G} — Instant
> This spell costs {2} less to cast if you control a permanent with mana value 4 or greater.
> One or two target creatures you control each get +1/+0 until end of turn. They each deal damage equal to their power to target creature an opponent controls.

The engine says it looks for: `has:creature+mv>=4`, `has:card+mv>=4`

**P006a** — for `has:creature+mv>=4` the engine would bring:
**Indominus Rex, Alpha** {1}{U/B}{U/B}{G}{G} — Legendary Creature — Dinosaur Mutant 6/6
> As Indominus Rex enters, discard any number of creature cards. It enters with a flying counter on it if a card discarded this way has flying. The same is true for first strike, double strike, deathtouch, hexproof, haste, indestructible, lifelink, menace, reach, trample, and vigilance.
> When Indominus Rex enters, draw a card for each counter on it.

**P006b** — for `has:creature+mv>=4` the engine would bring:
**Silverglade Elemental** {4}{G} — Creature — Elemental 4/4
> When this creature enters, you may search your library for a Forest card, put that card onto the battlefield, then shuffle.

**P006c** — for `has:card+mv>=4` the engine would bring:
**Wild Instincts** {3}{G} — Sorcery
> Target creature you control gets +2/+2 until end of turn. It fights target creature an opponent controls. (Each deals damage equal to its power to the other.)

**P006d** — for `has:card+mv>=4` the engine would bring:
**Stand Together** {3}{G}{G} — Instant
> Put two +1/+1 counters on target creature and two +1/+1 counters on another target creature.

---

### C007
**Nezumi Shortfang // Stabwhisker the Odious** {1}{B} — Creature — Rat Rogue // Legendary Creature — Rat Shaman 1/1
> {1}{B}, {T}: Target opponent discards a card. Then if that player has no cards in hand, flip this creature. // At the beginning of each opponent's upkeep, that player loses 1 life for each card fewer than three in their hand.

The engine says it looks for: `opp-discard`, `discard`

**P007a** — for `opp-discard` the engine would bring:
**Wrench Mind** {B}{B} — Sorcery
> Target player discards two cards unless they discard an artifact card.

**P007b** — for `opp-discard` the engine would bring:
**Liliana, Waker of the Dead** {2}{B}{B} — Legendary Planeswalker — Liliana
> +1: Each player discards a card. Each opponent who can't loses 3 life.
> −3: Target creature gets -X/-X until end of turn, where X is the number of cards in your graveyard.
> −7: You get an emblem with "At the beginning of combat on your turn, put target creature card from a graveyard onto the battlefield under your control. It gains haste."

**P007c** — for `discard` the engine would bring:
**Undertaker** {1}{B} — Creature — Human Spellshaper 1/1
> {B}, {T}, Discard a card: Return target creature card from your graveyard to your hand.

**P007d** — for `discard` the engine would bring:
**Vohar, Vodalian Desecrator** {U}{B} — Legendary Creature — Phyrexian Merfolk Wizard 1/2
> {T}: Draw a card, then discard a card. If you discarded an instant or sorcery card this way, each opponent loses 1 life and you gain 1 life.
> {2}, Sacrifice Vohar: You may cast target instant or sorcery card from your graveyard this turn. If that spell would be put into your graveyard, exile it instead. Activate only as a sorcery.

---

### C008
**Morkrut Banshee** {3}{B}{B} — Creature — Spirit 4/4
> Morbid — When this creature enters, if a creature died this turn, target creature gets -4/-4 until end of turn.

The engine says it looks for: `kill`, `sac-outlet`

**P008a** — for `kill` the engine would bring:
**Mob** {4}{B} — Instant
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Destroy target creature.

**P008b** — for `kill` the engine would bring:
**Syphon Fuel** {4}{B} — Instant
> Target creature gets -6/-6 until end of turn. You gain 2 life.

**P008c** — for `sac-outlet` the engine would bring:
**Automated Warfare System** {2}{B} — Artifact Creature — Construct 2/2
> Flying
> Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, draw a card.

**P008d** — for `sac-outlet` the engine would bring:
**Aron, Benalia's Ruin** {W}{W}{B} — Legendary Creature — Phyrexian Human 3/3
> Menace (This creature can't be blocked except by two or more creatures.)
> {W}{B}, {T}, Sacrifice another creature: Put a +1/+1 counter on each creature you control.

---

### C009
**Faldorn, Dread Wolf Herald** {1}{R}{G} — Legendary Creature — Human Druid 3/3
> Whenever you cast a spell from exile or a land you control enters from exile, create a 2/2 green Wolf creature token.
> {1}, {T}, Discard a card: Exile the top card of your library. You may play it this turn.

The engine says it looks for: `cast-from-exile`, `graveyard-ability`

**P009a** — for `graveyard-ability` the engine would bring:
**Travel Preparations** {1}{G} — Sorcery
> Put a +1/+1 counter on each of up to two target creatures.
> Flashback {1}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P009b** — for `graveyard-ability` the engine would bring:
**Sluiceway Scorpion** {2}{B}{G} — Creature — Scorpion 2/2
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> Scavenge {1}{B}{G} ({1}{B}{G}, Exile this card from your graveyard: Put a number of +1/+1 counters equal to this card's power on target creature. Scavenge only as a sorcery.)

**P009c** — for `cast-from-exile` the engine would bring:
**Opera Love Song** {1}{R} — Instant
> Choose one —
> • Exile the top two cards of your library. You may play those cards until your next end step.
> • One or two target creatures each get +2/+0 until end of turn.

**P009d** — for `cast-from-exile` the engine would bring:
**Crimson Operative** {3}{R} — Artifact Creature — Human Villain 3/2
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> When this creature enters, exile the top card of your library. Until the end of your next turn, you may play that card.

---

### C010
**Cytoplast Manipulator** {2}{U}{U} — Creature — Human Wizard Mutant 0/0
> Graft 2 (This creature enters with two +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
> {U}, {T}: Gain control of target creature with a +1/+1 counter on it for as long as this creature remains on the battlefield.

The engine says it looks for: `counters`

**P010a** — for `counters` the engine would bring:
**Knights of Dol Amroth** {3}{U} — Creature — Human Knight 3/3
> Whenever you draw your second card each turn, put a +1/+1 counter on this creature.

**P010b** — for `counters` the engine would bring:
**Scrapyard Recombiner** {3} — Artifact Creature — Construct 0/0
> Modular 2 (This creature enters with two +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)
> {T}, Sacrifice an artifact: Search your library for a Construct card, reveal it, put it into your hand, then shuffle.

---

### C011
**Arvinox, the Mind Flail** {4}{B}{B}{B} — Legendary Enchantment Creature — Horror 9/9
> Arvinox isn't a creature unless you control three or more permanents you don't own.
> At the beginning of your end step, exile the bottom card of each opponent's library face down. For as long as those cards remain exiled, you may look at them, you may cast permanent spells from among them, and you may spend mana as though it were mana of any color to cast those spells.

The engine says it looks for: `steal`

**P011a** — for `steal` the engine would bring:
**Flayer of Loyalties** {8}{C}{C} — Creature — Eldrazi 10/10
> When you cast this spell, gain control of target creature until end of turn. Untap that creature. Until end of turn, it has base power and toughness 10/10 and gains trample, annihilator 2, and haste.
> Annihilator 2 (Whenever this creature attacks, defending player sacrifices two permanents of their choice.)
> Trample

**P011b** — for `steal` the engine would bring:
**Karrthus, Tyrant of Jund** {4}{B}{R}{G} — Legendary Creature — Dragon 7/7
> Flying, haste
> When Karrthus enters, gain control of all Dragons, then untap all Dragons.
> Other Dragon creatures you control have haste.

---

### C012
**Dreadlight Monstrosity** {4}{U}{U} — Creature — Crab Horror 5/5
> Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
> {3}{U}{U}: This creature can't be blocked this turn. Activate only if you own a card in exile.

The engine says it looks for: `cast-from-exile`

**P012a** — for `cast-from-exile` the engine would bring:
**Outlaw Stitcher** {3}{U} — Creature — Human Warlock 1/4
> When this creature enters, create a 2/2 blue and black Zombie Rogue creature token, then put two +1/+1 counters on that token for each spell you've cast this turn other than the first.
> Plot {4}{U} (You may pay {4}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P012b** — for `cast-from-exile` the engine would bring:
**Gandalf of the Secret Fire** {1}{U}{R}{W} — Legendary Creature — Avatar Wizard 3/4
> Whenever you cast an instant or sorcery spell from your hand during an opponent's turn, exile that card with three time counters on it instead of putting it into your graveyard as it resolves. Then if the exiled card doesn't have suspend, it gains suspend. (At the beginning of your upkeep, remove a time counter. When the last is removed, you may play it without paying its mana cost.)

---

### C013
**Ajani's Response** {4}{W} — Instant
> This spell costs {3} less to cast if it targets a tapped creature.
> Destroy target creature.

The engine says it looks for: `tapper`

**P013a** — for `tapper` the engine would bring:
**Ballynock Trapper** {3}{W} — Creature — Kithkin Soldier 2/2
> {T}: Tap target creature.
> Whenever you cast a white spell, you may untap this creature.

**P013b** — for `tapper` the engine would bring:
**Captivating Unicorn** {4}{W} — Creature — Unicorn 4/4
> Constellation — Whenever an enchantment you control enters, tap target creature an opponent controls.

---

### C014
**Bonfire of the Damned** {X}{X}{R} — Sorcery
> Bonfire of the Damned deals X damage to target player or planeswalker and each creature that player or that planeswalker's controller controls.
> Miracle {X}{R} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

The engine says it looks for: `top-manipulation`

**P014a** — for `top-manipulation` the engine would bring:
**Oggyar Battle-Seer** {3}{U}{R} — Creature — Ogre Shaman 3/4
> Haste
> {T}: Scry 1.

**P014b** — for `top-manipulation` the engine would bring:
**Treasure Map // Treasure Cove** {2} — Artifact // Land
> {1}, {T}: Scry 1. Put a landmark counter on this artifact. Then if there are three or more landmark counters on it, remove those counters, transform this artifact, and create three Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.") // (Transforms from Treasure Map.)
> {T}: Add {C}.
> {T}, Sacrifice a Treasure: Draw a card.

---

### C015
**Winter Soldier, Reborn Avenger** {4}{W} — Legendary Creature — Human Soldier Hero 3/5
> Whenever Winter Soldier attacks, return target creature card with mana value less than or equal to Winter Soldier's power from your graveyard to the battlefield. If a Hero enters this way, it enters with an additional +1/+1 counter on it.

The engine says it looks for: `graveyard`, `mill`, `discard`, `tribe-hero`

**P015a** — for `tribe-hero` the engine would bring:
**Machine Man, Model X-51** {4} — Legendary Artifact Creature — Robot Hero 2/3
> Whenever you cast a noncreature spell, put a +1/+1 counter on Machine Man and he gains flying until end of turn.

**P015b** — for `tribe-hero` the engine would bring:
**Spider-Man, Web-Slinger** {2}{W} — Legendary Creature — Spider Human Hero 3/3
> Web-slinging {W} (You may cast this spell for {W} if you also return a tapped creature you control to its owner's hand.)

**P015c** — for `mill` the engine would bring:
**Yathan Roadwatcher** {1}{W}{B}{G} — Creature — Human Scout 3/3
> When this creature enters, if you cast it, mill four cards. When you do, return target creature card with mana value 3 or less from your graveyard to the battlefield.

**P015d** — for `mill` the engine would bring:
**Stirring Honormancer** {2}{W}{W/B}{B} — Creature — Rhino Bard 4/5
> When this creature enters, look at the top X cards of your library, where X is the number of creatures you control. Put one of those cards into your hand and the rest into your graveyard.

**P015e** — for `graveyard` the engine would bring:
**Lake-town Lookout** {W} — Creature — Human Scout 1/1
> When this creature dies, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

**P015f** — for `graveyard` the engine would bring:
**Skeleton Key** {1} — Artifact — Equipment
> Equipped creature has skulk. (It can't be blocked by creatures with greater power.)
> Whenever equipped creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Equip {2}

---

### C016
**Carnage Altar** {2} — Artifact
> {3}, Sacrifice a creature: Draw a card.

The engine says it looks for: `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`

**P016a** — for `death-payoff` the engine would bring:
**Panicked Bystander // Cackling Culprit** {1}{W} — Creature — Human Peasant // Creature — Human Rogue 2/2
> Whenever this creature or another creature you control dies, you gain 1 life.
> At the beginning of your end step, if you gained 3 or more life this turn, transform this creature. // Whenever this creature or another creature you control dies, you gain 1 life.
> {1}{B}: This creature gains deathtouch until end of turn.

**P016b** — for `death-payoff` the engine would bring:
**Unruly Mob** {1}{W} — Creature — Human 1/1
> Whenever another creature you control dies, put a +1/+1 counter on this creature.

**P016c** — for `death-trigger` the engine would bring:
**Gunner Conscript** {1}{G} — Creature — Human Mercenary 2/2
> Trample
> This creature gets +1/+1 for each Aura and Equipment attached to it.
> When this creature dies, if it was enchanted, create a Junk token.
> When this creature dies, if it was equipped, create a Junk token.

**P016d** — for `death-trigger` the engine would bring:
**Stinging Hivemaster** {2}{B} — Creature — Phyrexian Warlock 3/2
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature dies, create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block."

**P016e** — for `sacrifice-fodder` the engine would bring:
**Triplicate Spirits** {4}{W}{W} — Sorcery
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Create three 1/1 white Spirit creature tokens with flying.

**P016f** — for `sacrifice-fodder` the engine would bring:
**Saheeli, Sublime Artificer** {1}{U/R}{U/R} — Legendary Planeswalker — Saheeli
> Whenever you cast a noncreature spell, create a 1/1 colorless Servo artifact creature token.
> −2: Target artifact you control becomes a copy of another target artifact or creature you control until end of turn, except it's an artifact in addition to its other types.

---

### C017
**Krond the Dawn-Clad** {G}{G}{G}{W}{W}{W} — Legendary Creature — Archon 6/6
> Flying, vigilance
> Whenever Krond attacks, if it's enchanted, exile target permanent.

The engine says it looks for: `auras`, `fixing`

**P017a** — for `auras` the engine would bring:
**Surging Might** {2}{G} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2.
> Ripple 4 (When you cast this spell, you may reveal the top four cards of your library. You may cast spells with the same name as this spell from among those cards without paying their mana costs. Put the rest on the bottom of your library.)

**P017b** — for `auras` the engine would bring:
**Frantic Strength** {2}{G} — Enchantment — Aura
> Flash
> Enchant creature
> Enchanted creature gets +2/+2 and has trample.

**P017c** — for `fixing` the engine would bring:
**Hardbristle Bandit** {1}{G} — Creature — Plant Rogue 1/1
> {T}: Add one mana of any color.
> Whenever you commit a crime, untap this creature. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

**P017d** — for `fixing` the engine would bring:
**Gemhide Sliver** {1}{G} — Creature — Sliver 1/1
> All Slivers have "{T}: Add one mana of any color."

---

### C018
**Scrappy Bruiser** {3}{R} — Creature — Raccoon Warrior 3/4
> Whenever this creature attacks, up to one target attacking creature gets +2/+0 and gains trample until end of turn. Return that creature to its owner's hand at end of combat. (Return it only if it's on the battlefield.)

The engine says it looks for: `etb`, `has:creature+etb`, `haste`

**P018a** — for `haste` the engine would bring:
**Firefiend Elemental** {3}{R} — Creature — Elemental 3/2
> Haste (This creature can attack and {T} as soon as it comes under your control.)
> Renown 1 (When this creature deals combat damage to a player, if it isn't renowned, put a +1/+1 counter on it and it becomes renowned.)

**P018b** — for `haste` the engine would bring:
**Flamewake Phoenix** {1}{R}{R} — Creature — Phoenix 2/2
> Flying, haste
> This creature attacks each combat if able.
> Ferocious — At the beginning of combat on your turn, if you control a creature with power 4 or greater, you may pay {R}. If you do, return this card from your graveyard to the battlefield.

**P018c** — for `etb` the engine would bring:
**Rakish Revelers** {2}{R}{G}{W} — Creature — Elf Druid Rogue 5/3
> When this creature enters, create a 1/1 green and white Citizen creature token.
> {2}, Exile this card from your hand: Target land gains "{T}: Add {R}, {G}, or {W}" until this card is cast from exile. You may cast this card for as long as it remains exiled.

**P018d** — for `etb` the engine would bring:
**Keeper of the Quiet Hour** {3} — Artifact Creature — Chimera 3/2
> When this creature enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

**P018e** — for `has:creature+etb` the engine would bring:
**Stone Retrieval Unit** {4} — Artifact Creature — Construct 2/3
> When this creature enters, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

**P018f** — for `has:creature+etb` the engine would bring:
**Saheeli's Lattice // Mastercraft Raptor** {1}{R} — Artifact // Artifact Creature — Dinosaur
> When this artifact enters, you may discard a card. If you do, draw two cards.
> Craft with one or more Dinosaurs {4}{R} ({4}{R}, Exile this artifact, Exile one or more Dinosaurs you control and/or Dinosaur cards from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Mastercraft Raptor's power is equal to the total power of the exiled cards used to craft it.

---

### C019
**Flaming Fist Officer** {2}{W} — Creature — Gnome Soldier 2/2
> Whenever another creature you control leaves the battlefield, put a +1/+1 counter on this creature.

The engine says it looks for: `sac-outlet`, `blink`, `tokens`

**P019a** — for `blink` the engine would bring:
**Blade-Blizzard Kitsune** {2}{W} — Creature — Fox Ninja 2/2
> Ninjutsu {3}{W} ({3}{W}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Double strike

**P019b** — for `blink` the engine would bring:
**Alley Evasion** {W} — Instant
> Choose one —
> • Target creature you control gets +1/+2 until end of turn.
> • Return target creature you control to its owner's hand.

**P019c** — for `sac-outlet` the engine would bring:
**Pitiless Pontiff** {W}{B} — Creature — Vampire Cleric 2/2
> {1}, Sacrifice another creature: This creature gains deathtouch and indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

**P019d** — for `sac-outlet` the engine would bring:
**Felothar the Steadfast** {1}{W}{B}{G} — Legendary Creature — Human Warrior 0/5
> Each creature you control assigns combat damage equal to its toughness rather than its power.
> Creatures you control can attack as though they didn't have defender.
> {3}, {T}, Sacrifice another creature: Draw cards equal to the sacrificed creature's toughness, then discard cards equal to its power.

**P019e** — for `tokens` the engine would bring:
**Migratory Route** {3}{W}{U} — Sorcery
> Create four 1/1 white Bird creature tokens with flying.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P019f** — for `tokens` the engine would bring:
**Tiller of Flesh** {3}{W} — Creature — Phyrexian Knight 2/4
> Whenever you cast a spell that targets one or more permanents, incubate 2. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

---

### C020
**Court Archers** {2}{G} — Creature — Human Archer 1/3
> Reach (This creature can block creatures with flying.)
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)

The engine says it looks for: `attacks-alone`

**P020a** — for `attacks-alone` the engine would bring:
**Qasali Pridemage** {G}{W} — Creature — Cat Wizard 2/2
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
> {1}, Sacrifice this creature: Destroy target artifact or enchantment.

**P020b** — for `attacks-alone` the engine would bring:
**Rafiq of the Many** {1}{G}{W}{U} — Legendary Creature — Human Knight 3/3
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
> Whenever a creature you control attacks alone, it gains double strike until end of turn.

---

### C071
**Bloodbraid Challenger** {3}{R}{G} — Creature — Elf Berserker 4/3
> Cascade
> Haste
> Escape—{3}{R}{G}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

The engine says it looks for: `mill`, `discard`

**P071a** — for `mill` the engine would bring:
**Sludge Titan** {4}{B/G}{B/G} — Creature — Zombie Giant 6/6
> Trample
> Whenever this creature enters or attacks, mill five cards. You may put a creature card and/or a land card from among them into your hand.

**P071b** — for `mill` the engine would bring:
**Temporal Conqueror** {2}{G} — Creature — Na'kuhl Warrior 2/3
> When this creature enters, mill three cards. Then return a land card from your graveyard to your hand. If you can't, create a Treasure token. (To mill three cards, put the top three cards of your library into your graveyard.)

**P071c** — for `discard` the engine would bring:
**Mishra, Excavation Prodigy** {2}{R} — Legendary Creature — Human Artificer 2/1
> Haste
> {1}, {T}, Discard a card: Draw a card.
> Whenever you discard one or more artifact cards, add {R}{R}. This ability triggers only once each turn.

**P071d** — for `discard` the engine would bring:
**Murderer's Axe** {4} — Artifact — Equipment
> Equipped creature gets +2/+2.
> Equip—Discard a card.

---

### C072
**Sundering Archaic** {6} — Creature — Avatar 3/3
> Converge — When this creature enters, exile target nonland permanent an opponent controls with mana value less than or equal to the number of colors of mana spent to cast this creature.
> {2}: Put target card from a graveyard on the bottom of its owner's library.

The engine says it looks for: `five-color`

**P072a** — for `five-color` the engine would bring:
**Dawn's Reflection** {3}{G} — Enchantment — Aura
> Enchant land
> Whenever enchanted land is tapped for mana, its controller adds an additional two mana in any combination of colors.

**P072b** — for `five-color` the engine would bring:
**Hydro-Channeler** {1}{U} — Creature — Merfolk Wizard 1/3
> {T}: Add {U}. Spend this mana only to cast an instant or sorcery spell.
> {1}, {T}: Add one mana of any color. Spend this mana only to cast an instant or sorcery spell.

---

### C073
**Sonic the Hedgehog** {1}{U}{R}{W} — Legendary Creature — Hedgehog Warrior 2/4
> Haste
> Gotta Go Fast — Whenever Sonic the Hedgehog attacks, put a +1/+1 counter on each creature you control with flash or haste.
> Whenever a creature you control with flash or haste is dealt damage, create a tapped Treasure token.

The engine says it looks for: `flash`, `has:creature+flash`, `has:creature+flash|haste`, `fixing`

**P073a** — for `has:creature+flash` the engine would bring:
**Samwise the Stouthearted** {1}{W} — Legendary Creature — Halfling Peasant 2/1
> Flash
> When Samwise enters, choose up to one target permanent card in your graveyard that was put there from the battlefield this turn. Return it to your hand. Then the Ring tempts you.

**P073b** — for `has:creature+flash` the engine would bring:
**Celestial Crusader** {2}{W}{W} — Creature — Spirit 2/2
> Flash
> Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
> Flying
> Other white creatures get +1/+1.

**P073c** — for `fixing` the engine would bring:
**Mossfire Egg** {1} — Artifact
> {2}, {T}, Sacrifice this artifact: Add {R}{G}. Draw a card. (Activate only as an instant.)

**P073d** — for `fixing` the engine would bring:
**Thorin, King of Durin's Folk** {3}{R}{W} — Legendary Creature — Dwarf Noble 4/4
> Whenever Thorin or another Dwarf you control enters, create a Treasure token.
> Other Dwarves you control get +1/+0 for each artifact token you control.

**P073e** — for `has:creature+flash|haste` the engine would bring:
**Giant Ambush Beetle** {3}{B/G}{R} — Creature — Insect 4/3
> Haste
> When this creature enters, you may have target creature block it this turn if able.

**P073f** — for `has:creature+flash|haste` the engine would bring:
**Fugitive Codebreaker** {1}{R} — Creature — Goblin Rogue 2/1
> Prowess, haste
> Disguise {5}{R}. This cost is reduced by {1} for each instant and sorcery card in your graveyard. (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
> When this creature is turned face up, discard your hand, then draw three cards.

---

### C074
**Barrage Tyrant** {4}{R} — Creature — Eldrazi 5/3
> Devoid (This card has no color.)
> {2}{R}, Sacrifice another colorless creature: This creature deals damage equal to the sacrificed creature's power to any target.

The engine says it looks for: `has:creature+colorless`, `death-trigger`, `tokens`, `death-payoff`

**P074a** — for `tokens` the engine would bring:
**Melded Moxite** {1}{R} — Artifact
> When this artifact enters, you may discard a card. If you do, draw two cards.
> {3}, Sacrifice this artifact: Create a tapped 2/2 colorless Robot artifact creature token.

**P074b** — for `tokens` the engine would bring:
**Thopter Assembly** {6} — Artifact Creature — Thopter 5/5
> Flying
> At the beginning of your upkeep, if you control no Thopters other than this creature, return this creature to its owner's hand and create five 1/1 colorless Thopter artifact creature tokens with flying.

**P074c** — for `has:creature+colorless` the engine would bring:
**Manakin** {2} — Artifact Creature — Construct 1/1
> {T}: Add {C}.

**P074d** — for `has:creature+colorless` the engine would bring:
**Yotian Soldier** {3} — Artifact Creature — Soldier 1/4
> Vigilance

**P074e** — for `death-payoff` the engine would bring:
**Goblin Sharpshooter** {2}{R} — Creature — Goblin 1/1
> This creature doesn't untap during your untap step.
> Whenever a creature dies, untap this creature.
> {T}: This creature deals 1 damage to any target.

**P074f** — for `death-payoff` the engine would bring:
**Havoc Jester** {4}{R} — Creature — Devil 5/5
> Whenever you sacrifice a permanent, this creature deals 1 damage to any target.

---

### C075
**Wurmquake** {4}{G}{G} — Sorcery
> Corrupted — Create an X/X green Phyrexian Wurm creature token with trample and toxic 1, where X is the amount of mana spent to cast this spell. Then for each opponent with three or more poison counters, you create another one of those tokens.
> Flashback {8}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `poison`, `discard`, `mill`

**P075a** — for `poison` the engine would bring:
**Tel-Jilad Fallen** {2}{G}{G} — Creature — Phyrexian Elf Warrior 3/1
> Protection from artifacts
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P075b** — for `poison` the engine would bring:
**Virulent Silencer** {3} — Artifact Creature — Robot Assassin 2/3
> Whenever a nontoken artifact creature you control deals combat damage to a player, that player gets two poison counters. (A player with ten or more poison counters loses the game.)

**P075c** — for `mill` the engine would bring:
**Mulch** {1}{G} — Sorcery
> Reveal the top four cards of your library. Put all land cards revealed this way into your hand and the rest into your graveyard.

**P075d** — for `mill` the engine would bring:
**Vilespawn Spider** {G}{U} — Creature — Spider 2/3
> Reach
> At the beginning of your upkeep, mill a card. (Put the top card of your library into your graveyard.)
> {2}{G}{U}, {T}, Sacrifice this creature: Create a 1/1 green Insect creature token for each creature card in your graveyard. Activate only as a sorcery.

**P075e** — for `discard` the engine would bring:
**Transcendent Archaic** {7} — Creature — Avatar 6/6
> Vigilance
> Converge — When this creature enters, you may draw X cards, where X is the number of colors of mana spent to cast this spell. If you draw one or more cards this way, discard two cards.

**P075f** — for `discard` the engine would bring:
**Deepwood Drummer** {1}{G} — Creature — Human Spellshaper 1/1
> {G}, {T}, Discard a card: Target creature gets +2/+2 until end of turn.

---

### C076
**Ixidor, Reality Sculptor** {3}{U}{U} — Legendary Creature — Human Wizard 3/4
> Face-down creatures get +1/+1.
> {2}{U}: Turn target face-down creature face up.

The engine says it looks for: `morph`

**P076a** — for `morph` the engine would bring:
**Riptide Entrancer** {1}{U}{U} — Creature — Human Wizard 1/1
> Whenever this creature deals combat damage to a player, you may sacrifice it. If you do, gain control of target creature that player controls. (This effect lasts indefinitely.)
> Morph {U}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P076b** — for `morph` the engine would bring:
**Cursed Windbreaker** {2}{U} — Artifact — Equipment
> When this Equipment enters, manifest dread, then attach this Equipment to that creature. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)
> Equipped creature has flying.
> Equip {3}

---

### C077
**Ultron, Unlimited** {1}{U}{B} — Legendary Artifact Creature — Robot Villain 2/2
> Flying
> Whenever Ultron attacks, he connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> Whenever a creature you control connives, you may pay {1}. If you do, create a 2/2 colorless Robot Villain artifact creature token.

The engine says it looks for: `connive`, `graveyard-ability`

**P077a** — for `connive` the engine would bring:
**Raffine's Silencer** {2}{B} — Creature — Human Assassin 1/1
> When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> When this creature dies, target creature an opponent controls gets -X/-X until end of turn, where X is this creature's power.

**P077b** — for `connive` the engine would bring:
**Revel Ruiner** {3}{B} — Creature — Octopus Rogue 3/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

**P077c** — for `graveyard-ability` the engine would bring:
**Soul of New Phyrexia** {6} — Artifact Creature — Phyrexian Avatar 6/6
> Trample
> {5}: Permanents you control gain indestructible until end of turn.
> {5}, Exile this card from your graveyard: Permanents you control gain indestructible until end of turn.

**P077d** — for `graveyard-ability` the engine would bring:
**Dematerialize** {3}{U} — Sorcery
> Return target permanent to its owner's hand.
> Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C078
**Arixmethes, Slumbering Isle** {2}{G}{U} — Legendary Creature — Kraken 12/12
> Arixmethes enters tapped with five slumber counters on it.
> As long as Arixmethes has a slumber counter on it, it's a land. (It's not a creature.)
> Whenever you cast a spell, you may remove a slumber counter from Arixmethes.
> {T}: Add {G}{U}.

The engine says it looks for: `spells`

**P078a** — for `spells` the engine would bring:
**Hinder** {1}{U}{U} — Instant
> Counter target spell. If that spell is countered this way, put that card on your choice of the top or bottom of its owner's library instead of into that player's graveyard.

**P078b** — for `spells` the engine would bring:
**Run Away Together** {1}{U} — Instant
> Choose two target creatures controlled by different players. Return those creatures to their owners' hands.

---

### C079
**Vizier of Remedies** {1}{W} — Creature — Human Cleric 2/1
> If one or more -1/-1 counters would be put on a creature you control, that many -1/-1 counters minus one are put on it instead.

The engine says it looks for: `minus-counters`, `has:creature+persist`

**P079a** — for `minus-counters` the engine would bring:
**Voracious Hatchling** {3}{W/B} — Creature — Elemental 6/6
> Lifelink
> This creature enters with four -1/-1 counters on it.
> Whenever you cast a white spell, remove a -1/-1 counter from this creature.
> Whenever you cast a black spell, remove a -1/-1 counter from this creature.

**P079b** — for `minus-counters` the engine would bring:
**Shriek Raptor** {3}{W}{W} — Creature — Phyrexian Bird 2/3
> Flying
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P079c** — for `has:creature+persist` the engine would bring:
**Heartmender** {2}{G/W}{G/W} — Creature — Elemental 2/2
> At the beginning of your upkeep, remove a -1/-1 counter from each creature you control.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P079d** — for `has:creature+persist` the engine would bring:
**Obstinate Gargoyle** {1}{W}{B} — Artifact Creature — Gargoyle 2/2
> This creature has flying as long as it's modified. (Equipment, Auras you control, and counters are modifications.)
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

---

### C080
**Voltstorm Angel** {3}{W}{W} — Creature — Angel 4/4
> Flying
> When this creature enters, you get {E}{E}{E} (three energy counters).
> At the beginning of combat on your turn, you may pay {E}{E}. When you do, choose one —
> • This creature gains vigilance and lifelink until end of turn.
> • Other creatures you control get +1/+1 until end of turn.

The engine says it looks for: `energy`

**P080a** — for `energy` the engine would bring:
**Wrath of the Skies** {X}{W}{W} — Sorcery
> You get X {E} (energy counters), then you may pay any amount of {E}. Destroy each artifact, creature, and enchantment with mana value less than or equal to the amount of {E} paid this way.

**P080b** — for `energy` the engine would bring:
**Hexgold Slith** {1}{W} — Creature — Slith 2/1
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, it gains first strike until end of turn.
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

---

### C081
**Lightning Coils** {3} — Artifact
> Whenever a nontoken creature you control dies, put a charge counter on this artifact.
> At the beginning of your upkeep, if this artifact has five or more charge counters on it, remove all of them from it and create that many 3/1 red Elemental creature tokens with haste. Exile them at the beginning of the next end step.

The engine says it looks for: `sac-outlet`, `death-trigger`, `proliferate`

**P081a** — for `proliferate` the engine would bring:
**Urban Daggertooth** {2}{G}{G} — Creature — Dinosaur 4/3
> Vigilance
> Enrage — Whenever this creature is dealt damage, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P081b** — for `proliferate` the engine would bring:
**Maulfist Revolutionary** {1}{G}{G} — Creature — Human Warrior 3/3
> Trample
> When this creature enters or dies, for each kind of counter on target permanent or player, give that permanent or player another counter of that kind.

**P081c** — for `sac-outlet` the engine would bring:
**Blood Aspirant** {1}{R} — Creature — Satyr Berserker 1/1
> Whenever you sacrifice a permanent, put a +1/+1 counter on this creature.
> {1}{R}, {T}, Sacrifice a creature or enchantment: This creature deals 1 damage to target creature. That creature can't block this turn.

**P081d** — for `sac-outlet` the engine would bring:
**Agency Coroner** {4}{B} — Creature — Ogre Cleric 3/6
> {2}{B}, Sacrifice another creature: Draw a card. If the sacrificed creature was suspected, draw two cards instead.

**P081e** — for `death-trigger` the engine would bring:
**Graft Surgeon** {2}{W} — Creature — Human Cleric 2/2
> This creature enters with a +1/+1 counter on it.
> When this creature dies, put its counters on up to one target creature you control.

**P081f** — for `death-trigger` the engine would bring:
**Pestbrood Sloth** {3}{G} — Creature — Plant Sloth 4/4
> Reach
> When this creature dies, create two 1/1 black and green Pest creature tokens with "Whenever this token attacks, you gain 1 life."

---

### C082
**Cosmic Rebirth** {1}{G}{W} — Instant
> Choose target permanent card in your graveyard. If it has mana value 3 or less, you may put it onto the battlefield. If you don't put it onto the battlefield, put it into your hand.
> You gain 3 life.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P082a** — for `graveyard` the engine would bring:
**Stampede Driver** {G} — Creature — Human Spellshaper 1/1
> {1}{G}, {T}, Discard a card: Creatures you control get +1/+1 and gain trample until end of turn.

**P082b** — for `graveyard` the engine would bring:
**Murmuring Volume** {3} — Artifact — Book
> {T}: Add one mana of any color.
> {2}, {T}, Discard a card: Draw a card.

**P082c** — for `mill` the engine would bring:
**Thranduil, Sindarin Liege // Silvan Rally** {2}{G/U}{G/U} // {1}{G/U}{G/U} — Legendary Creature — Elf Noble // Sorcery — Adventure 2/3
> Other Elves you control get +1/+1.
> Landfall — Whenever a land you control enters, create a 1/1 green Elf creature token. // Mill four cards, then put up to two land cards from among them into your hand. (Then exile this card. You may cast the creature later from exile.)

**P082d** — for `mill` the engine would bring:
**Sparring Dummy** {1}{G} — Artifact Creature — Scarecrow 1/3
> Defender
> {T}: Mill a card. You may put a land card milled this way into your hand. You gain 2 life if a Lesson card is milled this way. (To mill a card, put the top card of your library into your graveyard.)

**P082e** — for `discard` the engine would bring:
**Patrol Hound** {1}{W} — Creature — Dog 2/2
> Discard a card: This creature gains first strike until end of turn.

**P082f** — for `discard` the engine would bring:
**Lake-town Lookout** {W} — Creature — Human Scout 1/1
> When this creature dies, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

---

### C083
**Planeswalkerificate** {2}{R}{R} — Enchantment — Aura
> Enchant creature you control
> Enchanted creature is a planeswalker in addition to its other types. Its toughness becomes its loyalty. (You change its toughness to activate loyalty abilities. Damage lowers toughness. Toughness doesn't heal at end of turn.) It can't block and gains the following abilities —
> +1: Add {R}{R}.
> −1: Exile the top card of your library. You may play it this turn.
> −X: This planeswalker deals X damage to any target.

The engine says it looks for: `high-toughness`

**P083a** — for `high-toughness` the engine would bring:
**Sami, Ship's Engineer** {2}{R}{W} — Legendary Creature — Human Artificer 2/4
> At the beginning of your end step, if you control two or more tapped creatures, create a tapped 2/2 colorless Robot artifact creature token.

**P083b** — for `high-toughness` the engine would bring:
**Iron-Fist Pulverizer** {4}{R} — Creature — Giant Warrior 4/5
> Reach
> Whenever you cast your second spell each turn, this creature deals 2 damage to target opponent. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

---

### C084
**Yawgmoth, Thran Physician** {2}{B}{B} — Legendary Creature — Human Cleric 2/4
> Protection from Humans
> Pay 1 life, Sacrifice another creature: Put a -1/-1 counter on up to one target creature and draw a card.
> {B}{B}, Discard a card: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `tokens`, `death-trigger`, `counters`, `sacrifice-fodder`, `death-payoff`, `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker`

**P084a** — for `counters` the engine would bring:
**Shambling Shell** {1}{B}{G} — Creature — Plant Zombie 3/1
> Sacrifice this creature: Put a +1/+1 counter on target creature.
> Dredge 3 (If you would draw a card, you may mill three cards instead. If you do, return this card from your graveyard to your hand.)

**P084b** — for `counters` the engine would bring:
**Exhilarating Elocution** {2}{W}{B} — Sorcery
> Put two +1/+1 counters on target creature you control. Other creatures you control get +1/+1 until end of turn.

**P084c** — for `death-trigger` the engine would bring:
**Aphetto Vulture** {4}{B}{B} — Creature — Zombie Bird 3/2
> Flying
> When this creature dies, you may put target Zombie card from your graveyard on top of your library.

**P084d** — for `death-trigger` the engine would bring:
**Su-Chi** {4} — Artifact Creature — Construct 4/4
> When this creature dies, add {C}{C}{C}{C}.

**P084e** — for `tokens` the engine would bring:
**Myr Battlesphere** {7} — Artifact Creature — Myr Construct 4/7
> When this creature enters, create four 1/1 colorless Myr artifact creature tokens.
> Whenever this creature attacks, you may tap X untapped Myr you control. If you do, this creature gets +X/+0 until end of turn and deals X damage to the player or planeswalker it's attacking.

**P084f** — for `tokens` the engine would bring:
**Roadkill Rodney** {2} — Artifact Creature — Robot 2/1
> Squad {3} (As an additional cost to cast this spell, you may pay {3} any number of times. When this creature enters, create that many tokens that are copies of it.)
> Deathtouch
> Whenever this creature deals combat damage to a player, create a Mutagen token.

---

### C085
**Rooting Moloch** {4}{R} — Creature — Lizard 4/4
> When this creature enters, exile target card with a cycling ability from your graveyard. Until the end of your next turn, you may play that card.
> Cycling {2} ({2}, Discard this card: Draw a card.)

The engine says it looks for: `cycling`

**P085a** — for `cycling` the engine would bring:
**Raking Claws** {1}{R} — Instant
> Target creature gains double strike until end of turn.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P085b** — for `cycling` the engine would bring:
**Desert Cerodon** {5}{R} — Creature — Beast 6/4
> Cycling {R} ({R}, Discard this card: Draw a card.)

---

### C086
**Descendants' Path** {2}{G} — Enchantment
> At the beginning of your upkeep, reveal the top card of your library. If it's a creature card that shares a creature type with a creature you control, you may cast it without paying its mana cost. If you don't cast it, put it on the bottom of your library.

The engine says it looks for: `tribe-any`, `top-manipulation`

**P086a** — for `top-manipulation` the engine would bring:
**Seer's Lantern** {3} — Artifact
> {T}: Add {C}.
> {2}, {T}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P086b** — for `top-manipulation` the engine would bring:
**Lunatic Pandora** {1} — Legendary Artifact
> {2}, {T}: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {6}, {T}, Sacrifice Lunatic Pandora: Destroy target nonland permanent.

**P086c** — for `tribe-any` the engine would bring:
**Darwin, Adaptive Mutant** {1}{G} — Legendary Creature — Mutant Hero 2/1
> Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
> Remove two +1/+1 counters from Darwin: He gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy him.)

**P086d** — for `tribe-any` the engine would bring:
**Anticausal Vestige** {6} — Creature — Eldrazi 7/5
> When this creature leaves the battlefield, draw a card, then you may put a permanent card with mana value less than or equal to the number of lands you control from your hand onto the battlefield tapped.
> Warp {4} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

---

### C087
**Fallaji Vanguard** {2}{R}{W} — Creature — Human Soldier 2/3
> First strike
> Whenever this creature or another creature you control enters, target creature gets +2/+0 until end of turn.

The engine says it looks for: `tokens`

**P087a** — for `tokens` the engine would bring:
**Way of the Mentor** {2}{W} — Legendary Enchantment
> When Way of the Mentor enters, empower Jace 5. (Put five loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
> Whenever you gain life, put a loyalty counter on each planeswalker you control.

**P087b** — for `tokens` the engine would bring:
**Ornitharch** {3}{W}{W} — Creature — Archon 3/3
> Flying
> Tribute 2 (As this creature enters, an opponent of your choice may put two +1/+1 counters on it.)
> When this creature enters, if tribute wasn't paid, create two 1/1 white Bird creature tokens with flying.

---

### C088
**Photon, Lady of Light** {3}{W} — Legendary Creature — Human Hero 3/3
> Flying
> Whenever Photon attacks, exile up to one other target creature you control, then return that card to the battlefield under its owner's control.

The engine says it looks for: `etb`, `has:creature+etb`

**P088a** — for `has:creature+etb` the engine would bring:
**Aang, the Last Airbender** {3}{W} — Legendary Creature — Human Avatar Ally 3/2
> Flying
> When Aang enters, airbend up to one other target nonland permanent. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)
> Whenever you cast a Lesson spell, Aang gains lifelink until end of turn.

**P088b** — for `has:creature+etb` the engine would bring:
**Bard's Company** {2}{W}{U} — Creature — Human Citizen 2/3
> You may cast this spell as though it had flash if you control a Human.
> Other creatures you control get +1/+1.
> Whenever this creature enters or attacks, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

**P088c** — for `etb` the engine would bring:
**Imperious Inkmage** {1}{W}{B} — Creature — Orc Warlock 3/3
> Vigilance
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P088d** — for `etb` the engine would bring:
**Blood Servitor** {3} — Artifact Creature — Construct 2/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

---

### C089
**Serpent of the Pass** {5}{U}{U} — Creature — Serpent 6/5
> If there are three or more Lesson cards in your graveyard, you may cast this spell as though it had flash.
> This spell costs {1} less to cast for each noncreature, nonland card in your graveyard.

The engine says it looks for: `graveyard`, `noncreature`, `lessons`, `mill`, `discard`

**P089a** — for `graveyard` the engine would bring:
**Bard's Company** {2}{W}{U} — Creature — Human Citizen 2/3
> You may cast this spell as though it had flash if you control a Human.
> Other creatures you control get +1/+1.
> Whenever this creature enters or attacks, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

**P089b** — for `graveyard` the engine would bring:
**Wesley Crusher, Starfleet Cadet** {2}{U}{U} — Legendary Creature — Human Officer 2/2
> Flash
> When Wesley Crusher enters, choose two —
> • Counter target noncreature spell unless its controller pays {2}.
> • Return target creature with mana value 2 or less to its owner's hand.
> • Target creature can't be blocked this turn.
> • Target player draws two cards, then discards two cards.

**P089c** — for `lessons` the engine would bring:
**Abandon Attachments** {1}{U/R} — Instant — Lesson
> You may discard a card. If you do, draw two cards.

**P089d** — for `lessons` the engine would bring:
**Whirlwind Technique** {4}{U}{U} — Instant — Lesson
> Target player draws two cards, then discards a card.
> Airbend up to two target creatures. (To airbend a creature, exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)

**P089e** — for `noncreature` the engine would bring:
**Blast of Genius** {4}{U}{R} — Sorcery
> Choose any target. Draw three cards, then discard a card. Blast of Genius deals damage equal to the discarded card's mana value to that permanent or player.

**P089f** — for `noncreature` the engine would bring:
**Tam's Resistance** {1}{G/U} — Sorcery
> Put a +1/+1 counter on up to one target creature. It gains vigilance until end of turn.
> Empower Jace 4. (Put four loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

---

### C090
**Seismic Rupture** {2}{R} — Sorcery
> Seismic Rupture deals 2 damage to each creature without flying.

The engine says it looks for: `fliers`

**P090a** — for `fliers` the engine would bring:
**Firefly** {3}{R} — Creature — Insect 1/1
> Flying
> {R}: This creature gets +1/+0 until end of turn.

**P090b** — for `fliers` the engine would bring:
**Worldheart Phoenix** {3}{R} — Creature — Phoenix 2/2
> Flying
> You may cast this card from your graveyard by paying {W}{U}{B}{R}{G} rather than paying its mana cost. If you do, it enters with two +1/+1 counters on it.

---

### C091
**Demonic Ruckus** {1}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has menace and trample.
> When this Aura is put into a graveyard from the battlefield, draw a card.
> Plot {R} (You may pay {R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `saboteur`, `plot`

**P091a** — for `plot` the engine would bring:
**Highway Robbery** {1}{R} — Sorcery
> You may discard a card or sacrifice a land. If you do, draw two cards.
> Plot {1}{R} (You may pay {1}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P091b** — for `plot` the engine would bring:
**Cunning Coyote** {1}{R} — Creature — Coyote 2/2
> Haste
> When this creature enters, another target creature you control gets +1/+1 and gains haste until end of turn.
> Plot {1}{R} (You may pay {1}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P091c** — for `saboteur` the engine would bring:
**Blim, Comedic Genius** {2}{B}{R} — Legendary Creature — Imp 4/3
> Flying
> Whenever Blim deals combat damage to a player, that player gains control of target permanent you control. Then each player loses life and discards cards equal to the number of permanents they control but don't own.

**P091d** — for `saboteur` the engine would bring:
**Skirk Commando** {1}{R}{R} — Creature — Goblin 2/1
> Whenever this creature deals combat damage to a player, you may have it deal 2 damage to target creature that player controls.
> Morph {2}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

---

### C092
**Ray of Command** {3}{U} — Instant
> Untap target creature an opponent controls and gain control of it until end of turn. That creature gains haste until end of turn. When you lose control of the creature, tap it.

The engine says it looks for: `sac-outlet`

**P092a** — for `sac-outlet` the engine would bring:
**Saw** {2} — Artifact — Equipment
> Equipped creature gets +2/+0.
> Whenever equipped creature attacks, you may sacrifice a permanent other than that creature or this Equipment. If you do, draw a card.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P092b** — for `sac-outlet` the engine would bring:
**Witch's Oven** {1} — Artifact
> {T}, Sacrifice a creature: Create a Food token. If the sacrificed creature's toughness was 4 or greater, create two Food tokens instead. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C093
**Simic Guildmage** {G/U}{G/U} — Creature — Elf Wizard 2/2
> ({G/U} can be paid with either {G} or {U}.)
> {1}{G}: Move a +1/+1 counter from target creature onto another target creature with the same controller.
> {1}{U}: Attach target Aura attached to a permanent to another permanent with the same controller.

The engine says it looks for: `counters`, `auras`

**P093a** — for `auras` the engine would bring:
**Arcanum Wings** {1}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature has flying.
> Aura swap {2}{U} ({2}{U}: Exchange this Aura with an Aura card in your hand.)

**P093b** — for `auras` the engine would bring:
**Burden of Proof** {1}{U} — Enchantment — Aura
> Flash
> Enchant creature
> Enchanted creature gets +2/+2 as long as it's a Detective you control. Otherwise, it has base power and toughness 1/1 and can't block Detectives.

**P093c** — for `counters` the engine would bring:
**Nimbus Swimmer** {X}{G}{U} — Creature — Leviathan 0/0
> Flying
> This creature enters with X +1/+1 counters on it.

**P093d** — for `counters` the engine would bring:
**Sazh Katzroy** {3}{G} — Legendary Creature — Human Pilot 3/3
> When Sazh Katzroy enters, you may search your library for a Bird or basic land card, reveal it, put it into your hand, then shuffle.
> Whenever Sazh Katzroy attacks, put a +1/+1 counter on target creature, then double the number of +1/+1 counters on that creature.

---

### C094
**Loki, God of Mischief** {1}{U} — Legendary Creature — God Sorcerer Villain 2/1
> Whenever a player or permanent becomes the target of an ability you control, draw a card. This ability triggers only once each turn.

The engine says it looks for: `targeted-ability`

**P094a** — for `targeted-ability` the engine would bring:
**Galvanic Giant // Storm Reading** {3}{U} // {5}{U}{U} — Creature — Giant Wizard // Instant — Adventure 3/3
> Whenever you cast a spell with mana value 5 or greater, tap target creature an opponent controls and put a stun counter on it. // Draw four cards, then discard two cards. (Then exile this card. You may cast the creature later from exile.)

**P094b** — for `targeted-ability` the engine would bring:
**Rhonas's Monument** {3} — Legendary Artifact
> Green creature spells you cast cost {1} less to cast.
> Whenever you cast a creature spell, target creature you control gets +2/+2 and gains trample until end of turn.

---

### C095
**Phage the Untouchable** {3}{B}{B}{B}{B} — Legendary Creature — Avatar Minion 4/4
> When Phage enters, if you didn't cast it from your hand, you lose the game.
> Whenever Phage deals combat damage to a creature, destroy that creature. It can't be regenerated.
> Whenever Phage deals combat damage to a player, that player loses the game.

The engine says it looks for: `evasion-granting`, `reanimation`

**P095a** — for `reanimation` the engine would bring:
**Silverquill Command** {2}{W}{B} — Sorcery
> Choose two —
> • Target creature gets +3/+3 and gains flying until end of turn.
> • Return target creature card with mana value 2 or less from your graveyard to the battlefield.
> • Target player draws a card and loses 1 life.
> • Target opponent sacrifices a creature of their choice.

**P095b** — for `reanimation` the engine would bring:
**Bonecaller Cleric** {1}{B} — Creature — Human Cleric 2/1
> {3}{B}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.

**P095c** — for `evasion-granting` the engine would bring:
**Smoke Bomb** {3} — Artifact
> Flash
> All creatures have shroud. (They can't be the targets of spells or abilities.)
> At the beginning of your upkeep, sacrifice this artifact. When you do, target creature you control can't be blocked this turn.

**P095d** — for `evasion-granting` the engine would bring:
**Bog Badger** {2}{G} — Creature — Badger 3/3
> Kicker {B} (You may pay an additional {B} as you cast this spell.)
> When this creature enters, if it was kicked, creatures you control gain menace until end of turn. (A creature with menace can't be blocked except by two or more creatures.)

---

### C096
**Knighted Myr** {2}{W} — Artifact Creature — Myr Knight 2/2
> {2}{W}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
> Whenever one or more +1/+1 counters are put on this creature, it gains double strike until end of turn.

The engine says it looks for: `counter-giver`

**P096a** — for `counter-giver` the engine would bring:
**Homestead Courage** {W} — Sorcery
> Put a +1/+1 counter on target creature you control. It gains vigilance until end of turn.
> Flashback {W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P096b** — for `counter-giver` the engine would bring:
**Honor** {W} — Sorcery
> Put a +1/+1 counter on target creature.
> Draw a card.

---

### C097
**Unburied Earthcarver** {1}{B} — Creature — Human Warrior 2/2
> {2}, Sacrifice another creature: Put a +1/+1 counter on this creature.

The engine says it looks for: `tokens`, `death-trigger`, `sacrifice-fodder`, `death-payoff`

**P097a** — for `tokens` the engine would bring:
**Geometric Nexus** {2} — Artifact
> Whenever a player casts an instant or sorcery spell, put a number of charge counters on this artifact equal to that spell's mana value.
> {6}, {T}, Remove all charge counters from this artifact: Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it, where X is the number of charge counters removed this way.

**P097b** — for `tokens` the engine would bring:
**Rank Officer** {3}{B} — Creature — Zombie Soldier 3/1
> When this creature enters, you may discard a card. If you do, create a 2/2 black Zombie creature token.
> {1}{B}, {T}, Exile a creature card from your graveyard: Each opponent loses 2 life.

**P097c** — for `death-trigger` the engine would bring:
**The Balrog of Moria** {4}{B}{B}{R} — Legendary Creature — Avatar Demon 8/8
> Trample, haste
> When The Balrog of Moria dies, you may exile it. When you do, for each opponent, exile up to one target creature that player controls.
> Cycling {3}{R} ({3}{R}, Discard this card: Draw a card.)
> When you cycle this card, create two Treasure tokens.

**P097d** — for `death-trigger` the engine would bring:
**Rottenheart Ghoul** {3}{B} — Creature — Zombie 2/4
> When this creature dies, target player discards a card.

**P097e** — for `sacrifice-fodder` the engine would bring:
**Defiled Crypt // Cadaver Lab** {3}{B} // {B} — Enchantment — Room // Enchantment — Room
> Whenever one or more cards leave your graveyard, create a 2/2 black Horror enchantment creature token. This ability triggers only once each turn.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, return target creature card from your graveyard to your hand.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

**P097f** — for `sacrifice-fodder` the engine would bring:
**Skull Skaab** {U}{B} — Creature — Zombie 2/2
> Exploit (When this creature enters, you may sacrifice a creature.)
> Whenever a creature you control exploits a nontoken creature, create a 2/2 black Zombie creature token.

---

### C098
**Reaper's Talisman** {B} — Artifact — Equipment
> Whenever equipped creature attacks, it gains deathtouch until end of turn.
> Whenever equipped creature attacks alone, defending player loses 2 life and you gain 2 life.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

The engine says it looks for: `attacks-alone`

**P098a** — for `attacks-alone` the engine would bring:
**Duty-Bound Dead** {B} — Creature — Skeleton 0/2
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
> {3}{B}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

**P098b** — for `attacks-alone` the engine would bring:
**Derelict Attic // Widow's Walk** {2}{B} // {3}{B} — Enchantment — Room // Enchantment — Room
> When you unlock this door, you draw two cards and you lose 2 life.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Whenever a creature you control attacks alone, it gets +1/+0 and gains deathtouch until end of turn.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

---

### C099
**Mazirek, Kraul Death Priest** {3}{B}{G} — Legendary Creature — Insect Shaman 2/2
> Flying
> Whenever a player sacrifices another permanent, put a +1/+1 counter on each creature you control.

The engine says it looks for: `sacrifice-fodder`, `sac-outlet`

**P099a** — for `sacrifice-fodder` the engine would bring:
**Fourth Bridge Prowler** {B} — Creature — Human Rogue 1/1
> When this creature enters, you may have target creature get -1/-1 until end of turn.

**P099b** — for `sacrifice-fodder` the engine would bring:
**Bakersbane Duo** {1}{G} — Creature — Squirrel Raccoon 2/2
> When this creature enters, create a Food token.
> Whenever you expend 4, this creature gets +1/+1 until end of turn. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)

**P099c** — for `sac-outlet` the engine would bring:
**Dai Li Censor** {1}{B} — Creature — Human Soldier Advisor 2/1
> {1}, Sacrifice another creature: This creature gets +2/+2 until end of turn. Activate only once each turn.

**P099d** — for `sac-outlet` the engine would bring:
**Ambush Commander** {3}{G}{G} — Creature — Elf 2/2
> Forests you control are 1/1 green Elf creatures that are still lands.
> {1}{G}, Sacrifice an Elf: Target creature gets +3/+3 until end of turn.

---

### C100
**Kaya the Inexorable** {3}{W}{B} — Legendary Planeswalker — Kaya
> +1: Put a ghostform counter on up to one target nontoken creature. It gains "When this creature dies or is put into exile, return it to its owner's hand and create a 1/1 white Spirit creature token with flying."
> −3: Exile target nonland permanent.
> −7: You get an emblem with "At the beginning of your upkeep, you may cast a legendary spell from your hand, from your graveyard, or from among cards you own in exile without paying its mana cost."

The engine says it looks for: `graveyard`

**P100a** — for `graveyard` the engine would bring:
**Horrid Shadowspinner** {1}{U}{B} — Creature — Horror 2/3
> Lifelink
> Whenever this creature attacks, you may draw cards equal to its power. If you do, discard that many cards.

**P100b** — for `graveyard` the engine would bring:
**Medicine Bag** {3} — Artifact
> {1}, {T}, Discard a card: Regenerate target creature.

---

### C101
**Violent Eruption** {1}{R}{R}{R} — Instant
> Violent Eruption deals 4 damage divided as you choose among any number of targets.
> Madness {1}{R}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

The engine says it looks for: `discard`

**P101a** — for `discard` the engine would bring:
**Avatar of Discord** {B/R}{B/R}{B/R} — Creature — Avatar 5/3
> ({B/R} can be paid with either {B} or {R}.)
> Flying
> When this creature enters, sacrifice it unless you discard two cards.

**P101b** — for `discard` the engine would bring:
**Direct Current** {1}{R}{R} — Sorcery
> Direct Current deals 2 damage to any target.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

---

### C102
**Wibbly-wobbly, Timey-wimey** {1}{U} — Sorcery
> Time travel. (For each suspended card you own and each permanent you control with a time counter on it, you may add or remove a time counter.)
> Draw a card.

The engine says it looks for: `time-counters`

**P102a** — for `time-counters` the engine would bring:
**Infiltrator il-Kor** {4}{U} — Creature — Kor Rogue 3/1
> Shadow (This creature can block or be blocked by only creatures with shadow.)
> Suspend 2—{1}{U} (Rather than cast this card from your hand, you may pay {1}{U} and exile it with two time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)

**P102b** — for `time-counters` the engine would bring:
**Chronozoa** {3}{U} — Creature — Illusion 3/3
> Flying
> Vanishing 3 (This creature enters with three time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
> When this creature dies, if it had no time counters on it, create two tokens that are copies of it.

---

### C103
**The War in Heaven** {3}{B}{B}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — You draw three cards and you lose 3 life.
> II — Mill three cards.
> III — Choose up to three target creature cards with total mana value 8 or less in your graveyard. Return each of them to the battlefield with a necrodermis counter on it. They're artifacts in addition to their other types.

The engine says it looks for: `discard`, `mill`

**P103a** — for `mill` the engine would bring:
**Tenured Oilcaster** {3}{B} — Creature — Phyrexian Wizard 2/4
> Menace (This creature can't be blocked except by two or more creatures.)
> This creature gets +3/+0 as long as an opponent has eight or more cards in their graveyard.
> Whenever this creature attacks or blocks, each player mills a card.

**P103b** — for `mill` the engine would bring:
**Bitter Revelation** {3}{B} — Sorcery
> Look at the top four cards of your library. Put two of them into your hand and the rest into your graveyard. You lose 2 life.

**P103c** — for `discard` the engine would bring:
**Stinging Vitriol** {B}{R} — Sorcery
> Stinging Vitriol deals 2 damage to target opponent. That player reveals their hand. You choose a nonland card from it. They discard that card.

**P103d** — for `discard` the engine would bring:
**Bloodtithe Harvester** {B}{R} — Creature — Vampire 3/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {T}, Sacrifice this creature: Target creature gets -X/-X until end of turn, where X is twice the number of Blood tokens you control. Activate only as a sorcery.

---

### C104
**Creepy Crawler** {3}{B} — Creature — Spider 2/4
> Menace, reach
> Whenever Creepy Crawler deals combat damage to a player who is afraid of you, that player discards a card and you draw a card. (An opponent is afraid of you if a Horror, Nightmare, enchantment, or face-down creature you control entered the battlefield or attacked them this turn.)

The engine says it looks for: `enchantments`, `morph`, `tribe-horror|nightmare`

**P104a** — for `morph` the engine would bring:
**Cybership** {6} — Artifact — Vehicle 8/8
> Flying
> Whenever this Vehicle deals combat damage to a player, put the top two cards of that player's library onto the battlefield face down under your control. They're 2/2 Cyberman artifact creatures.
> Crew 4

**P104b** — for `morph` the engine would bring:
**Putrid Raptor** {4}{B}{B} — Creature — Zombie Dinosaur Beast 4/4
> Morph—Discard a Zombie card. (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P104c** — for `tribe-horror|nightmare` the engine would bring:
**Mage Hunter** {3}{B} — Creature — Horror 3/4
> Whenever an opponent casts or copies an instant or sorcery spell, they lose 1 life.

**P104d** — for `tribe-horror|nightmare` the engine would bring:
**Stallion of Ashmouth** {3}{B} — Creature — Nightmare Horse 3/3
> Delirium — {1}{B}: This creature gets +1/+1 until end of turn. Activate only if there are four or more card types among cards in your graveyard.

**P104e** — for `enchantments` the engine would bring:
**Riot Spikes** {B/R} — Enchantment — Aura
> ({B/R} can be paid with either {B} or {R}.)
> Enchant creature
> Enchanted creature gets +2/-1.

**P104f** — for `enchantments` the engine would bring:
**Oath of Liliana** {2}{B} — Legendary Enchantment
> When Oath of Liliana enters, each opponent sacrifices a creature of their choice.
> At the beginning of each end step, if a planeswalker entered the battlefield under your control this turn, create a 2/2 black Zombie creature token.

---

### C105
**Thistledown Liege** {1}{W/U}{W/U}{W/U} — Creature — Kithkin Knight 1/3
> Flash
> Other white creatures you control get +1/+1.
> Other blue creatures you control get +1/+1.

The engine says it looks for: `has:creature+white`, `has:creature+blue`

**P105a** — for `has:creature+white` the engine would bring:
**Mardu Hateblade** {W} — Creature — Human Warrior 1/1
> {B}: This creature gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy it.)

**P105b** — for `has:creature+white` the engine would bring:
**Perimeter Sergeant** {2}{W} — Creature — Human Soldier 3/2
> Whenever this creature attacks, other Humans you control get +1/+0 until end of turn.

**P105c** — for `has:creature+blue` the engine would bring:
**Namor, Scourge of the Seas** {3}{U}{U} — Legendary Creature — Mutant Merfolk Villain 4/4
> Flying
> Each other Merfolk you control with a +1/+1 counter on it has flying.
> At the beginning of combat on your turn, target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P105d** — for `has:creature+blue` the engine would bring:
**Deeptread Merrow** {1}{U} — Creature — Merfolk Rogue 2/1
> {U}: This creature gains islandwalk until end of turn. (It can't be blocked as long as defending player controls an Island.)

---

### C106
**Vengeance Mission** {2}{B} — Enchantment
> Whenever a creature dies, put a quest counter on this enchantment. Target opponent loses 1 life. That player loses 2 life instead if there are seven or more quest counters on this enchantment.

The engine says it looks for: `tokens`, `kill`, `sac-outlet`

**P106a** — for `sac-outlet` the engine would bring:
**Old Flitterfang** {4}{B} — Legendary Creature — Rat Faerie 3/4
> Flying
> At the beginning of each end step, if a creature died this turn, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}{B}, Sacrifice another creature or artifact: Old Flitterfang gets +2/+2 until end of turn.

**P106b** — for `sac-outlet` the engine would bring:
**Mold Folk** {1}{B} — Creature — Fungus Warrior 1/1
> Lifelink
> Mold Harvest — {1}, Sacrifice another creature or an artifact: Put a +1/+1 counter on this creature.

**P106c** — for `kill` the engine would bring:
**Dubious Delicacy** {2}{B} — Artifact — Food
> Flash
> When this artifact enters, up to one target creature gets -3/-3 until end of turn.
> {2}, {T}, Sacrifice this artifact: You gain 3 life.
> {2}, {T}, Sacrifice this artifact: Target opponent loses 3 life.

**P106d** — for `kill` the engine would bring:
**Predator, Flagship** {5} — Legendary Artifact
> {2}: Target creature gains flying until end of turn.
> {5}, {T}: Destroy target creature with flying.

**P106e** — for `tokens` the engine would bring:
**Fearsome Goblin Pair** {2}{B/R} — Creature — Goblin Soldier 1/1
> When this creature dies, amass Goblins 4. (Put four +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

**P106f** — for `tokens` the engine would bring:
**Blightreaper Thallid // Blightsower Thallid** {1}{B} — Creature — Fungus // Creature — Phyrexian Fungus 2/2
> {3}{G/P}: Transform this creature. Activate only as a sorcery. ({G/P} can be paid with either {G} or 2 life.) // When this creature transforms into Blightsower Thallid or dies, create a 1/1 green Phyrexian Saproling creature token.

---

### C107
**Dead of Winter** {2}{B} — Sorcery
> All nonsnow creatures get -X/-X until end of turn, where X is the number of snow permanents you control.

The engine says it looks for: `snow`, `has:permanent+snow`

**P107a** — for `snow` the engine would bring:
**Blizzard Specter** {2}{U}{B} — Snow Creature — Specter 2/3
> Flying
> Whenever this creature deals combat damage to a player, choose one —
> • That player returns a permanent they control to its owner's hand.
> • That player discards a card.

**P107b** — for `snow` the engine would bring:
**Chilling Shade** {2}{B} — Snow Creature — Shade 1/1
> Flying
> {S}: This creature gets +1/+1 until end of turn. ({S} can be paid with one mana from a snow source.)

**P107c** — for `has:permanent+snow` the engine would bring:
**Hailstorm Valkyrie** {3}{B} — Snow Creature — Angel Wizard 2/2
> Flying, trample
> {S}{S}: This creature gets +2/+2 until end of turn. ({S} can be paid with one mana from a snow source.)

**P107d** — for `has:permanent+snow` the engine would bring:
**Priest of the Haunted Edge** {1}{B} — Snow Creature — Zombie Cleric 0/4
> {T}, Sacrifice this creature: Target creature gets -X/-X until end of turn, where X is the number of snow lands you control. Activate only as a sorcery.

---

### C108
**Utopia Sprawl** {G} — Enchantment — Aura
> Enchant Forest
> As this Aura enters, choose a color.
> Whenever enchanted Forest is tapped for mana, its controller adds an additional one mana of the chosen color.

The engine says it looks for: `mana-sink`

**P108a** — for `mana-sink` the engine would bring:
**Autumnal Gloom // Ancient of the Equinox** {2}{G} — Enchantment // Creature — Treefolk
> {B}: Mill a card.
> Delirium — At the beginning of your end step, if there are four or more card types among cards in your graveyard, transform this enchantment. // Trample, hexproof

**P108b** — for `mana-sink` the engine would bring:
**Yavimaya's Embrace** {5}{G}{U}{U} — Enchantment — Aura
> Enchant creature
> You control enchanted creature.
> Enchanted creature gets +2/+2 and has trample.

---

### C109
**Sram, Senior Edificer** {1}{W} — Legendary Creature — Dwarf Advisor 2/2
> Whenever you cast an Aura, Equipment, or Vehicle spell, draw a card.

The engine says it looks for: `equipment`, `vehicles`, `auras`

**P109a** — for `vehicles` the engine would bring:
**Broadcast Rambler** {4}{W} — Artifact — Vehicle 5/4
> When this Vehicle enters, create a 1/1 colorless Thopter artifact creature token with flying.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P109b** — for `vehicles` the engine would bring:
**Irontread Crusher** {4} — Artifact — Vehicle 6/6
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P109c** — for `auras` the engine would bring:
**Curse of Conformity** {4}{W} — Enchantment — Aura Curse
> Enchant player
> Nonlegendary creatures enchanted player controls have base power and toughness 3/3 and lose all creature types.

**P109d** — for `auras` the engine would bring:
**Spectra Ward** {3}{W}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 and has protection from each color. This effect doesn't remove Auras. (It can't be blocked, targeted, or dealt damage by anything that's white, blue, black, red, or green.)

**P109e** — for `equipment` the engine would bring:
**Haunted Cloak** {3} — Artifact — Equipment
> Equipped creature has vigilance, trample, and haste.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P109f** — for `equipment` the engine would bring:
**Assault Suit** {4} — Artifact — Equipment
> Equipped creature gets +2/+2, has haste, can't attack you or planeswalkers you control, and can't be sacrificed.
> At the beginning of each opponent's upkeep, you may have that player gain control of equipped creature until end of turn. If you do, untap it.
> Equip {3}

---

### C110
**Militant Inquisitor** {2}{W} — Creature — Human Cleric 2/3
> This creature gets +1/+0 for each Equipment you control.

The engine says it looks for: `equipment`

**P110a** — for `equipment` the engine would bring:
**Vulshok Morningstar** {2} — Artifact — Equipment
> Equipped creature gets +2/+2.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P110b** — for `equipment` the engine would bring:
**Ring of Evos Isle** {2} — Artifact — Equipment
> {2}: Equipped creature gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)
> At the beginning of your upkeep, put a +1/+1 counter on equipped creature if it's blue.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C111
**Phyrexian Swarmlord** {4}{G}{G} — Creature — Phyrexian Insect Horror 4/4
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> At the beginning of your upkeep, create a 1/1 green Phyrexian Insect creature token with infect for each poison counter your opponents have.

The engine says it looks for: `poison`, `buff`

**P111a** — for `poison` the engine would bring:
**Dune Mover** {2} — Artifact Creature — Phyrexian Golem 2/1
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

**P111b** — for `poison` the engine would bring:
**Cystbearer** {2}{G} — Creature — Phyrexian Beast 2/3
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P111c** — for `buff` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P111d** — for `buff` the engine would bring:
**Bumi, Eclectic Earthbender** {3}{G}{G} — Legendary Creature — Human Noble Ally 4/4
> When Bumi enters, earthbend 1. (Target land you control becomes a 0/0 creature with haste that's still a land. Put a +1/+1 counter on it. When it dies or is exiled, return it to the battlefield tapped.)
> Whenever Bumi attacks, put two +1/+1 counters on each land creature you control.

---

### C112
**Cyan, Vengeful Samurai** {6}{W} — Legendary Creature — Human Samurai 3/3
> This spell costs {1} less to cast for each creature card in your graveyard.
> Double strike
> Whenever one or more creature cards leave your graveyard, put a +1/+1 counter on Cyan.

The engine says it looks for: `graveyard`, `mill`, `discard`, `reanimation`, `sac-outlet`, `recursion`, `graveyard-exile`, `graveyard-ability`, `has:creature+graveyard-ability`

**P112a** — for `graveyard-exile` the engine would bring:
**Ellie and Alan, Paleontologists** {2}{G}{W}{U} — Legendary Creature — Human Scientist 2/5
> {T}, Exile a creature card from your graveyard: Discover X, where X is the mana value of the exiled card. Activate only as a sorcery. (Exile cards from the top of your library until you exile a nonland card with that mana value or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

**P112b** — for `graveyard-exile` the engine would bring:
**The Capitoline Triad** {10} — Legendary Creature — God Artificer 7/7
> Those Who Came Before — This spell costs {1} less to cast for each historic card in your graveyard. (Artifacts, legendaries, and Sagas are historic.)
> Exile any number of historic cards from your graveyard with total mana value 30 or greater: You get an emblem with "Creatures you control have base power and toughness 9/9."

**P112c** — for `recursion` the engine would bring:
**From the Rubble** {4}{W}{W} — Enchantment
> As this enchantment enters, choose a creature type.
> At the beginning of your end step, return target creature card of the chosen type from your graveyard to the battlefield with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)

**P112d** — for `recursion` the engine would bring:
**Brilliant Halo** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+2.
> When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

**P112e** — for `graveyard-ability` the engine would bring:
**Scrapwork Cohort** {4} — Artifact Creature — Soldier 3/1
> When this creature enters, create a 1/1 colorless Soldier artifact creature token.
> Unearth {2}{W} ({2}{W}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P112f** — for `graveyard-ability` the engine would bring:
**Unburial Rites** {4}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield.
> Flashback {3}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C113
**Maw of the Obzedat** {3}{W}{B} — Creature — Thrull 3/3
> Sacrifice a creature: Creatures you control get +1/+1 until end of turn.

The engine says it looks for: `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`

**P113a** — for `sacrifice-fodder` the engine would bring:
**Hunted Horror** {B}{B} — Creature — Horror 7/7
> Trample
> When this creature enters, target opponent creates two 3/3 green Centaur creature tokens with protection from black.

**P113b** — for `sacrifice-fodder` the engine would bring:
**Cenn's Enlistment** {3}{W} — Sorcery
> Create two 1/1 white Kithkin Soldier creature tokens.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

**P113c** — for `death-payoff` the engine would bring:
**Ashad, the Lone Cyberman** {1}{U}{B}{R} — Legendary Artifact Creature — Cyberman 3/3
> The first nonlegendary artifact spell you cast each turn has casualty 2. (As you cast it, you may sacrifice a creature with power 2 or greater. When you do, copy it. A copy of an artifact spell becomes a token.)
> Whenever you sacrifice another creature, put a +1/+1 counter on Ashad.

**P113d** — for `death-payoff` the engine would bring:
**Great Fierce Bee** {2}{B} — Creature — Insect 2/2
> Flying
> Whenever one or more other creatures die, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P113e** — for `tokens` the engine would bring:
**Fortress Kin-Guard** {1}{W} — Creature — Dog Soldier 1/2
> When this creature enters, it endures 1. (Put a +1/+1 counter on it or create a 1/1 white Spirit creature token.)

**P113f** — for `tokens` the engine would bring:
**Scurry of Gremlins** {2}{R}{W} — Enchantment
> When this enchantment enters, create two 1/1 red Gremlin creature tokens. Then you get an amount of {E} (energy counters) equal to the number of creatures you control.
> Pay {E}{E}{E}{E}: Creatures you control get +1/+0 and gain haste until end of turn.

---

### C114
**Tower Worker** {3} — Artifact Creature — Assembly-Worker 1/3
> Reach
> {T}: Add {C}. If you control creatures named Mine Worker and Power Plant Worker, add {C}{C}{C} instead.

The engine says it looks for: `card:Mine_Worker`, `card:Power_Plant_Worker`

(no card in the pool supplies `card:Mine_Worker`)

**P114c** — for `card:Power_Plant_Worker` the engine would bring:
**Power Plant Worker** {5} — Artifact Creature — Assembly-Worker 4/4
> {3}: This creature gets +2/+2 until end of turn. If you control creatures named Mine Worker and Tower Worker, put two +1/+1 counters on this creature instead. Activate only once each turn.

---

### C115
**Thresher Lizard** {2}{R} — Creature — Lizard 3/2
> This creature gets +1/+2 as long as you have one or fewer cards in hand.

The engine says it looks for: `discard`, `empty-hand`

**P115a** — for `empty-hand` the engine would bring:
**Case of the Crimson Pulse** {2}{R} — Enchantment — Case
> When this Case enters, discard a card, then draw two cards.
> To solve — You have no cards in hand. (If unsolved, solve at the beginning of your end step.)
> Solved — At the beginning of your upkeep, discard your hand, then draw two cards.

**P115b** — for `empty-hand` the engine would bring:
**Cackling Flames** {3}{R} — Instant
> Cackling Flames deals 3 damage to any target.
> Hellbent — Cackling Flames deals 5 damage instead if you have no cards in hand.

**P115c** — for `discard` the engine would bring:
**Transcendent Archaic** {7} — Creature — Avatar 6/6
> Vigilance
> Converge — When this creature enters, you may draw X cards, where X is the number of colors of mana spent to cast this spell. If you draw one or more cards this way, discard two cards.

**P115d** — for `discard` the engine would bring:
**Goramou the Coral-Taken** {1}{R}{G} — Legendary Creature — Shark 3/4
> When Goramou enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever you discard one or more land cards, you may exile one of them from your graveyard. If you do, put that card onto the battlefield tapped at the beginning of the next end step.

---

### C116
**Sunhome Guildmage** {R}{W} — Creature — Human Wizard 2/2
> {1}{R}{W}: Creatures you control get +1/+0 until end of turn.
> {2}{R}{W}: Create a 1/1 red and white Soldier creature token with haste.

The engine says it looks for: `tokens`

**P116a** — for `tokens` the engine would bring:
**Hidden Stockpile** {W}{B} — Enchantment
> Revolt — At the beginning of your end step, if a permanent left the battlefield under your control this turn, create a 1/1 colorless Servo artifact creature token.
> {1}, Sacrifice a creature: Scry 1.

**P116b** — for `tokens` the engine would bring:
**Flameshadow Conjuring** {3}{R} — Enchantment
> Whenever a nontoken creature you control enters, you may pay {R}. If you do, create a token that's a copy of that creature. That token gains haste. Exile it at the beginning of the next end step.

---

### C117
**Component Collector** {2}{U} — Creature — Homunculus 1/4
> If it's neither day nor night, it becomes day as this creature enters.
> Whenever day becomes night or night becomes day, you may tap or untap target nonland permanent.

The engine says it looks for: `day-night`, `has:creature+daybound`

**P117a** — for `day-night` the engine would bring:
**Firmament Sage** {3}{U} — Creature — Human Wizard 2/3
> If it's neither day nor night, it becomes day as this creature enters.
> Whenever day becomes night or night becomes day, draw a card.

**P117b** — for `day-night` the engine would bring:
**The Celestus** {3} — Legendary Artifact
> If it's neither day nor night, it becomes day as The Celestus enters.
> {T}: Add one mana of any color.
> {3}, {T}: If it's night, it becomes day. Otherwise, it becomes night. Activate only as a sorcery.
> Whenever day becomes night or night becomes day, you gain 1 life. You may draw a card. If you do, discard a card.

**P117c** — for `has:creature+daybound` the engine would bring:
**Weary Prisoner // Wrathful Jailbreaker** {3}{R} — Creature — Human Werewolf // Creature — Werewolf 2/6
> Defender
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // This creature attacks each combat if able.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P117d** — for `has:creature+daybound` the engine would bring:
**Shady Traveler // Stalking Predator** {2}{B} — Creature — Human Werewolf // Creature — Werewolf 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Menace (This creature can't be blocked except by two or more creatures.)
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

---

### C118
**Inversion Behemoth** {2}{C}{C} — Creature — Eldrazi 2/9
> At the beginning of combat on your turn, switch the power and toughness of each of any number of target creatures until end of turn.

The engine says it looks for: `colorless-mana`, `high-toughness`

**P118a** — for `colorless-mana` the engine would bring:
**Vibranium Mining Mech** {4} — Artifact — Vehicle 6/6
> Trample
> Whenever this Vehicle enters or attacks, create a tapped Vibranium token. (It's an artifact with indestructible and "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
> {2}: This Vehicle gets +1/+0 until end of turn.
> Crew 2

**P118b** — for `colorless-mana` the engine would bring:
**Corpsehatch** {3}{B}{B} — Sorcery
> Destroy target nonblack creature. Create two 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."

**P118c** — for `high-toughness` the engine would bring:
**Stormkeld Vanguard // Bear Down** {4}{G}{G} // {1}{G} — Creature — Giant Warrior // Sorcery — Adventure 6/7
> This creature can't be blocked by creatures with power 2 or less. // Destroy target artifact or enchantment. (Then exile this card. You may cast the creature later from exile.)

**P118d** — for `high-toughness` the engine would bring:
**Silk, Web Weaver** {2}{G}{W} — Legendary Creature — Spider Human Hero 3/5
> Web-slinging {1}{G}{W} (You may cast this spell for {1}{G}{W} if you also return a tapped creature you control to its owner's hand.)
> Whenever you cast a creature spell, create a 1/1 green and white Human Citizen creature token.
> {3}{G}{W}: Creatures you control get +2/+2 and gain vigilance until end of turn.

---

### C119
**Shortcut Seeker** {3}{U} — Creature — Human Rogue 2/5
> Whenever this creature deals combat damage to a player, venture into the dungeon. (Enter the first room or advance to the next room.)

The engine says it looks for: `venture`, `evasion-granting`

**P119a** — for `evasion-granting` the engine would bring:
**Take Flight** {3}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+0 and has flying and "Whenever this creature attacks, draw a card."

**P119b** — for `evasion-granting` the engine would bring:
**Wings of Hope** {W}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+3 and has flying.

**P119c** — for `venture` the engine would bring:
**Bar the Gate** {2}{U} — Instant
> Counter target creature or planeswalker spell. Venture into the dungeon. (Enter the first room or advance to the next room.)

**P119d** — for `venture` the engine would bring:
**Displacer Beast** {2}{U} — Creature — Cat Beast 3/2
> When this creature enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> Displacement — {3}{U}: Return this creature to its owner's hand.

---

### C120
**Chandra, Legacy of Fire** {4}{R} — Legendary Planeswalker — Chandra
> At the beginning of your end step, Chandra deals X damage to each opponent, where X is the number of planeswalkers you control.
> +1: Add {R} for each planeswalker you control.
> 0: Remove a loyalty counter from each of any number of permanents you control. Exile that many cards from the top of your library. You may play them this turn.

The engine says it looks for: `planeswalkers`, `mana-sink`

**P120a** — for `mana-sink` the engine would bring:
**Toil // Trouble** {2}{B} // {2}{R} — Sorcery // Sorcery
> Target player draws two cards and loses 2 life.
> Fuse (You may cast one or both halves of this card from your hand.) // Trouble deals damage to target player equal to the number of cards in that player's hand.
> Fuse (You may cast one or both halves of this card from your hand.)

**P120b** — for `mana-sink` the engine would bring:
**Brambleback Brute** {2}{R} — Creature — Giant Warrior 4/5
> This creature enters with two -1/-1 counters on it.
> {1}{R}, Remove a counter from this creature: Target creature can't block this turn. Activate only as a sorcery.

**P120c** — for `planeswalkers` the engine would bring:
**Samut, Tyrant Smasher** {2}{R/G}{R/G} — Legendary Planeswalker — Samut
> Creatures you control have haste.
> −1: Target creature gets +2/+1 and gains haste until end of turn. Scry 1.

**P120d** — for `planeswalkers` the engine would bring:
**Ugin, the Ineffable** {6} — Legendary Planeswalker — Ugin
> Colorless spells you cast cost {2} less to cast.
> +1: Exile the top card of your library face down and look at it. Create a 2/2 colorless Spirit creature token. When that token leaves the battlefield, put the exiled card into your hand.
> −3: Destroy target permanent that's one or more colors.
