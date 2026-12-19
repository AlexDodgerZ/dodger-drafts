# Pairing audit cycle-020b, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-020b/A3.txt.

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

The engine says it looks for: `has:legendary+creature+saboteur`, `has:legendary+creature`

**P004a** — for `has:legendary+creature` the engine would bring:
**Raph & Leo, Sibling Rivals** {1}{R/W}{R/W} — Legendary Creature — Mutant Ninja Turtle 2/4
> Whenever Raph & Leo attack, if it's the first combat phase of the turn, untap one or two target attacking creatures. After this phase, there is an additional combat phase.

**P004b** — for `has:legendary+creature` the engine would bring:
**Teysa Karlov** {2}{W}{B} — Legendary Creature — Human Advisor 2/4
> If a creature dying causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.
> Creature tokens you control have vigilance and lifelink.

**P004c** — for `has:legendary+creature+saboteur` the engine would bring:
**Bebop, Skull & Crossbones** {1}{B} — Legendary Creature — Boar Mutant 2/1
> Partner with Rocksteady, Mutant Marauder (When this creature enters, target player may put Rocksteady into their hand from their library, then shuffle.)
> Deathtouch
> Whenever Bebop deals combat damage to a player, you may draw X cards, where X is the number of counters on Bebop. If you do, you lose X life.

**P004d** — for `has:legendary+creature+saboteur` the engine would bring:
**Garza Zol, Plague Queen** {4}{U}{B}{R} — Legendary Creature — Vampire Noble 5/5
> Flying, haste
> Whenever a creature dealt damage by Garza Zol this turn dies, put a +1/+1 counter on Garza Zol.
> Whenever Garza Zol deals combat damage to a player, you may draw a card.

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

The engine says it looks for: `has:creature+mv>=4`, `has:permanent+mv>=4`

**P006a** — for `has:creature+mv>=4` the engine would bring:
**Indominus Rex, Alpha** {1}{U/B}{U/B}{G}{G} — Legendary Creature — Dinosaur Mutant 6/6
> As Indominus Rex enters, discard any number of creature cards. It enters with a flying counter on it if a card discarded this way has flying. The same is true for first strike, double strike, deathtouch, hexproof, haste, indestructible, lifelink, menace, reach, trample, and vigilance.
> When Indominus Rex enters, draw a card for each counter on it.

**P006b** — for `has:creature+mv>=4` the engine would bring:
**Silverglade Elemental** {4}{G} — Creature — Elemental 4/4
> When this creature enters, you may search your library for a Forest card, put that card onto the battlefield, then shuffle.

**P006c** — for `has:permanent+mv>=4` the engine would bring:
**Elvish Regrower** {2}{G}{G} — Creature — Elf Druid 4/3
> When this creature enters, return target permanent card from your graveyard to your hand.

**P006d** — for `has:permanent+mv>=4` the engine would bring:
**Boartusk Liege** {1}{R/G}{R/G}{R/G} — Creature — Goblin Knight 3/4
> Trample
> Other red creatures you control get +1/+1.
> Other green creatures you control get +1/+1.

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

The engine says it looks for: nothing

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

The engine says it looks for: `has:card+graveyard-exile|adventure|plot|cast-from-exile`

**P012a** — for `has:card+graveyard-exile|adventure|plot|cast-from-exile` the engine would bring:
**Errant Ephemeron** {6}{U} — Creature — Illusion 4/4
> Flying
> Suspend 4—{1}{U} (Rather than cast this card from your hand, you may pay {1}{U} and exile it with four time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)

**P012b** — for `has:card+graveyard-exile|adventure|plot|cast-from-exile` the engine would bring:
**Elemental Mascot** {1}{U}{R} — Creature — Elemental Bird 1/4
> Flying, vigilance
> Opus — Whenever you cast an instant or sorcery spell, this creature gets +1/+0 until end of turn. If five or more mana was spent to cast that spell, exile the top card of your library. You may play that card until the end of your next turn.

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

### C121
**Patriarch's Bidding** {3}{B}{B} — Sorcery
> Each player chooses a creature type. Each player returns all creature cards of a type chosen this way from their graveyard to the battlefield.

The engine says it looks for: `tribe-any`, `discard`, `mill`

**P121a** — for `mill` the engine would bring:
**Drown in Filth** {B}{G} — Sorcery
> Choose target creature. Mill four cards, then that creature gets -1/-1 until end of turn for each land card in your graveyard.

**P121b** — for `mill` the engine would bring:
**Festerleech** {B} — Creature — Zombie Leech 1/1
> Whenever this creature deals combat damage to a player, you mill two cards.
> {1}{B}: This creature gets +2/+2 until end of turn. Activate only once each turn.

**P121c** — for `tribe-any` the engine would bring:
**Lord Dregg, Insect Invader** {3}{B} — Legendary Creature — Insect Warrior 3/2
> Flying
> Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, create a 1/1 black Insect Warrior creature token with flying.
> {3}{G}, Sacrifice a token: Draw a card.

**P121d** — for `tribe-any` the engine would bring:
**Viscera Seer** {B} — Creature — Vampire Wizard 1/1
> Sacrifice a creature: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P121e** — for `discard` the engine would bring:
**Rankle's Prank** {2}{B}{B} — Sorcery
> Choose one or more —
> • Each player discards two cards.
> • Each player loses 4 life.
> • Each player sacrifices two creatures of their choice.

**P121f** — for `discard` the engine would bring:
**Network Terminal** {3} — Artifact
> {T}: Add one mana of any color.
> {1}, {T}, Tap another untapped artifact you control: Draw a card, then discard a card.

---

### C122
**Mercurial Pretender** {4}{U} — Creature — Shapeshifter 0/0
> You may have this creature enter as a copy of a creature you control, except it has "{2}{U}{U}: Return this creature to its owner's hand."

The engine says it looks for: `etb`, `has:creature+etb`

**P122a** — for `has:creature+etb` the engine would bring:
**Hama, the Bloodbender** {2}{U/B}{U/B}{U/B} — Legendary Creature — Human Warlock 3/3
> When Hama enters, target opponent mills three cards. Exile up to one noncreature, nonland card from that player's graveyard. For as long as you control Hama, you may cast the exiled card during your turn by waterbending {X} rather than paying its mana cost, where X is its mana value. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

**P122b** — for `has:creature+etb` the engine would bring:
**Vodalian Merchant** {1}{U} — Creature — Merfolk 1/2
> When this creature enters, draw a card, then discard a card.

**P122c** — for `etb` the engine would bring:
**Multiform Wonder** {5} — Artifact Creature — Construct 3/3
> When this creature enters, you get {E}{E}{E} (three energy counters).
> Pay {E}: This creature gains your choice of flying, vigilance, or lifelink until end of turn.
> Pay {E}: This creature gets +2/-2 or -2/+2 until end of turn.

**P122d** — for `etb` the engine would bring:
**Agency Outfitter** {4}{U}{U} — Creature — Sphinx Detective 4/3
> Flying
> When this creature enters, you may search your graveyard, hand and/or library for a card named Magnifying Glass and/or a card named Thinking Cap and put them onto the battlefield. If you search your library this way, shuffle.

---

### C123
**Key to the City** {2} — Artifact
> {T}, Discard a card: Up to one target creature can't be blocked this turn.
> Whenever this artifact becomes untapped, you may pay {2}. If you do, draw a card.

The engine says it looks for: `saboteur`, `untap`, `graveyard-ability`

**P123a** — for `untap` the engine would bring:
**Niblis of the Breath** {2}{U} — Creature — Spirit 2/1
> Flying
> {U}, {T}: You may tap or untap target creature.

**P123b** — for `untap` the engine would bring:
**T-45 Power Armor** {2} — Artifact — Equipment
> When this Equipment enters, you get {E}{E} (two energy counters).
> Equipped creature gets +3/+3 and doesn't untap during its controller's untap step.
> At the beginning of your upkeep, you may pay {E}. If you do, untap equipped creature, then put your choice of a menace, trample, or lifelink counter on it.
> Equip {3}

**P123c** — for `saboteur` the engine would bring:
**Peema Trailblazer** {2}{G} — Creature — Elephant Warrior 3/3
> Trample
> Whenever this creature deals combat damage to a player, you get that many {E} (energy counters).
> Exhaust — Pay six {E}: Put two +1/+1 counters on this creature. Then draw cards equal to the greatest power among creatures you control. (Activate each exhaust ability only once.)

**P123d** — for `saboteur` the engine would bring:
**Moon-Circuit Hacker** {1}{U} — Enchantment Creature — Human Ninja 2/1
> Ninjutsu {U} ({U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card unless this creature entered this turn.

**P123e** — for `graveyard-ability` the engine would bring:
**Bestial Incursion** {3}{G} — Sorcery
> Create a 4/4 green Beast creature token with trample.
> Flashback {5}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P123f** — for `graveyard-ability` the engine would bring:
**Bump in the Night** {B} — Sorcery
> Target opponent loses 3 life.
> Flashback {5}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C124
**Haunted Hellride** {1}{U}{B} — Artifact — Vehicle 3/3
> Whenever you attack, target creature you control gets +1/+0 and gains deathtouch until end of turn. Untap it.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

The engine says it looks for: `tap-ability`, `attackers`

**P124a** — for `tap-ability` the engine would bring:
**Apprentice Necromancer** {1}{B} — Creature — Zombie Wizard 1/1
> {B}, {T}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield. That creature gains haste. At the beginning of the next end step, sacrifice it.

**P124b** — for `tap-ability` the engine would bring:
**Weaver of Currents** {1}{G}{U} — Creature — Snake Druid 2/2
> {T}: Add {C}{C}.

**P124c** — for `attackers` the engine would bring:
**Deeptread Merrow** {1}{U} — Creature — Merfolk Rogue 2/1
> {U}: This creature gains islandwalk until end of turn. (It can't be blocked as long as defending player controls an Island.)

**P124d** — for `attackers` the engine would bring:
**Linvala, Shield of Sea Gate** {1}{W}{U} — Legendary Creature — Angel Wizard 3/3
> Flying
> At the beginning of combat on your turn, if you have a full party, choose target nonland permanent an opponent controls. Until your next turn, it can't attack or block, and its activated abilities can't be activated.
> Sacrifice Linvala: Choose hexproof or indestructible. Creatures you control gain that ability until end of turn.

---

### C125
**Necropotence** {B}{B}{B} — Enchantment
> Skip your draw step.
> Whenever you discard a card, exile that card from your graveyard.
> Pay 1 life: Exile the top card of your library face down. Put that card into your hand at the beginning of your next end step.

The engine says it looks for: `lifegain`

**P125a** — for `lifegain` the engine would bring:
**Relic Vial** {3} — Artifact
> {2}, {T}, Sacrifice a creature: Draw a card.
> As long as you control a Cleric, this artifact has "Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life."

**P125b** — for `lifegain` the engine would bring:
**Unbreakable Bond** {4}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield with a lifelink counter on it.

---

### C126
**Teval, the Balanced Scale** {1}{B}{G}{U} — Legendary Creature — Spirit Dragon 4/4
> Flying
> Whenever Teval attacks, mill three cards. Then you may return a land card from your graveyard to the battlefield tapped.
> Whenever one or more cards leave your graveyard, create a 2/2 black Zombie Druid creature token.

The engine says it looks for: `mill`, `graveyard-ability`, `recursion`, `graveyard-exile`, `reanimation`, `discard`, `lands-in-graveyard`, `fixing`

**P126a** — for `mill` the engine would bring:
**Towering-Wave Mystic** {1}{U} — Creature — Merfolk Wizard 2/1
> Whenever this creature deals damage, target player mills that many cards.

**P126b** — for `mill` the engine would bring:
**Fallaji Archaeologist** {1}{U} — Creature — Human Scout 0/3
> When this creature enters, mill three cards. You may put a noncreature, nonland card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

**P126c** — for `fixing` the engine would bring:
**Saruli Caretaker** {G} — Creature — Dryad 0/3
> Defender
> {T}, Tap an untapped creature you control: Add one mana of any color.

**P126d** — for `fixing` the engine would bring:
**Explosive Vegetation** {3}{G} — Sorcery
> Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

**P126e** — for `discard` the engine would bring:
**Silverglade Pathfinder** {1}{G} — Creature — Dryad Spellshaper 1/1
> {1}{G}, {T}, Discard a card: Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

**P126f** — for `discard` the engine would bring:
**Merciless Eternal** {2}{B} — Creature — Zombie Cleric 2/2
> Afflict 2 (Whenever this creature becomes blocked, defending player loses 2 life.)
> {2}{B}, Discard a card: This creature gets +2/+2 until end of turn.

---

### C127
**Hyperion's Atomic Vision** {1}{W} — Instant
> As an additional cost to cast this spell, you may behold a Hero. (You may choose a Hero you control or reveal a Hero card from your hand.)
> Destroy target tapped creature. If a Hero was beheld, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

The engine says it looks for: `tribe-hero`, `tapper`, `has:card+tapper|freeze`

**P127a** — for `tapper` the engine would bring:
**Appeal // Authority** {G} // {1}{W} — Sorcery // Sorcery
> Until end of turn, target creature gains trample and gets +X/+X, where X is the number of creatures you control. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Tap up to two target creatures your opponents control. Creatures you control gain vigilance until end of turn.

**P127b** — for `tapper` the engine would bring:
**Checkpoint Officer** {1}{W} — Creature — Human Soldier 1/2
> {1}{W}, {T}: Tap target creature.

**P127c** — for `has:card+tapper|freeze` the engine would bring:
**Piercing Rays** {1}{W} — Sorcery
> Exile target tapped creature.
> Forecast — {2}{W}, Reveal this card from your hand: Tap target untapped creature. (Activate this ability only during your upkeep and only once each turn.)

**P127d** — for `has:card+tapper|freeze` the engine would bring:
**Rimefur Reindeer** {3}{W} — Creature — Elk 3/4
> Whenever an enchantment you control enters, tap target creature an opponent controls.

**P127e** — for `tribe-hero` the engine would bring:
**Unsettled Mariner** {W}{U} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> Whenever you or a permanent you control becomes the target of a spell or ability an opponent controls, counter that spell or ability unless its controller pays {1}.

**P127f** — for `tribe-hero` the engine would bring:
**Omnipresent Impostor** {2} — Basic Creature — Shapeshifter 2/1
> Changeling
> Omnipresent Impostor has all card names.
> As you search your library for one or more cards, you may choose Omnipresent Impostor as one of those cards. (For example, if you search for two land cards, you may find Omnipresent Impostor and a land card.)

---

### C128
**Dreg Recycler** {1}{B} — Creature — Phyrexian Beast 2/2
> {T}, Sacrifice an artifact or creature: Each opponent loses 1 life and you gain 1 life.

The engine says it looks for: `tokens`, `death-trigger`, `has:card+treasure|food|clues`, `death-payoff`, `artifact-tokens`

**P128a** — for `artifact-tokens` the engine would bring:
**Shambling Ghast** {B} — Creature — Zombie 1/1
> When this creature dies, choose one —
> • Target creature an opponent controls gets -1/-1 until end of turn.
> • Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P128b** — for `artifact-tokens` the engine would bring:
**The Sackville-Bagginses** {1}{B} — Legendary Creature — Halfling Citizen 2/2
> When The Sackville-Bagginses enter, you may sacrifice another creature or artifact. If you do, draw a card and create a Treasure token.
> Whenever you sacrifice a token, target opponent loses 1 life.

**P128c** — for `death-trigger` the engine would bring:
**Flitting Guerrilla** {2}{B} — Creature — Faerie Rogue 2/2
> Flying
> When this creature dies, each player mills two cards. Then you may exile this card. When you do, put target creature or battle card from your graveyard on top of your library. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

**P128d** — for `death-trigger` the engine would bring:
**Filigree Familiar** {3} — Artifact Creature — Fox 2/2
> When this creature enters, you gain 2 life.
> When this creature dies, draw a card.

**P128e** — for `death-payoff` the engine would bring:
**Vein Ripper** {3}{B}{B}{B} — Creature — Vampire Assassin 6/5
> Flying
> Ward—Sacrifice a creature.
> Whenever a creature dies, target opponent loses 2 life and you gain 2 life.

**P128f** — for `death-payoff` the engine would bring:
**Black Market** {3}{B}{B} — Enchantment
> Whenever a creature dies, put a charge counter on this enchantment.
> At the beginning of your first main phase, add {B} for each charge counter on this enchantment.

---

### C129
**The Guardian of Forever** {3} — Legendary Artifact Creature — Construct 0/6
> Defender
> {4}, Sacrifice another nontoken creature: Return that card to the battlefield under its owner's control at the beginning of the next end step.

The engine says it looks for: `etb`, `death-trigger`

**P129a** — for `etb` the engine would bring:
**Stagecoach Security** {4}{W} — Creature — Human Soldier 4/5
> When this creature enters, creatures you control get +1/+1 and gain vigilance until end of turn.
> Plot {3}{W} (You may pay {3}{W} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P129b** — for `etb` the engine would bring:
**Unscrupulous Contractor** {2}{B} — Creature — Human Assassin 3/2
> When this creature enters, you may sacrifice a creature. When you do, target player draws two cards and loses 2 life.
> Plot {2}{B} (You may pay {2}{B} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P129c** — for `death-trigger` the engine would bring:
**Flitting Guerrilla** {2}{B} — Creature — Faerie Rogue 2/2
> Flying
> When this creature dies, each player mills two cards. Then you may exile this card. When you do, put target creature or battle card from your graveyard on top of your library. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

**P129d** — for `death-trigger` the engine would bring:
**Cathodion** {3} — Artifact Creature — Construct 3/3
> When this creature dies, add {C}{C}{C}.

---

### C130
**Satoru, the Infiltrator** {U}{B} — Legendary Creature — Human Ninja Rogue 2/3
> Menace
> Whenever Satoru and/or one or more other nontoken creatures you control enter, if none of them were cast or no mana was spent to cast them, draw a card.

The engine says it looks for: `reanimation`

**P130a** — for `reanimation` the engine would bring:
**Return Upon the Tide** {4}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield. If it's an Elf, create two 1/1 green Elf Warrior creature tokens.
> Foretell {3}{B} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

**P130b** — for `reanimation` the engine would bring:
**Unforgiving One** {2}{B} — Creature — Spirit 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever this creature attacks, return target creature card with mana value X or less from your graveyard to the battlefield, where X is the number of modified creatures you control. (Equipment, Auras you control, and counters are modifications.)

---

### C131
**Sedgemoor Witch** {2}{B} — Creature — Human Warlock 3/2
> Menace
> Ward—Pay 3 life. (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays 3 life.)
> Magecraft — Whenever you cast or copy an instant or sorcery spell, create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."

The engine says it looks for: `spells`

**P131a** — for `spells` the engine would bring:
**Waking Nightmare** {2}{B} — Sorcery — Arcane
> Target player discards two cards.

**P131b** — for `spells` the engine would bring:
**Call to the Void** {4}{B} — Sorcery
> Each player secretly chooses a creature they control and a creature they don't control. Then those choices are revealed. Destroy each creature chosen this way.

---

### C132
**Sol'Kanar the Tainted** {2}{U}{B}{R} — Legendary Creature — Elemental Demon 5/5
> At the beginning of your end step, choose one that hasn't been chosen —
> • Draw a card.
> • Each opponent loses 2 life and you gain 2 life.
> • Sol'Kanar deals 3 damage to up to one other target creature or planeswalker.
> • Exile Sol'Kanar, then return it to the battlefield under an opponent's control.

The engine says it looks for: `sac-outlet`, `fixing`

**P132a** — for `fixing` the engine would bring:
**Hornswoggle** {2}{U} — Instant
> Counter target creature spell. You create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P132b** — for `fixing` the engine would bring:
**Proctor's Gaze** {2}{G}{U} — Instant
> Return up to one target nonland permanent to its owner's hand. Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

**P132c** — for `sac-outlet` the engine would bring:
**Golgari Rotwurm** {3}{B}{G} — Creature — Zombie Wurm 5/4
> {B}, Sacrifice a creature: Target player loses 1 life.

**P132d** — for `sac-outlet` the engine would bring:
**Flesh-Eater Imp** {3}{B} — Creature — Phyrexian Imp 2/2
> Flying
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Sacrifice a creature: This creature gets +1/+1 until end of turn.

---

### C133
**Flock Impostor** {2}{W} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> Flash
> Flying
> When this creature enters, return up to one other target creature you control to its owner's hand.

The engine says it looks for: `etb`

**P133a** — for `etb` the engine would bring:
**Subjugator Angel** {4}{W}{W} — Creature — Angel 4/3
> Flying
> When this creature enters, tap all creatures your opponents control.

**P133b** — for `etb` the engine would bring:
**Peace Strider** {4} — Artifact Creature — Construct 3/3
> When this creature enters, you gain 3 life.

---

### C134
**Invasive Maneuvers** {1}{R} — Instant
> Invasive Maneuvers deals 3 damage to target creature. It deals 5 damage instead if you control a Spacecraft.

The engine says it looks for: `tribe-spacecraft`

**P134a** — for `tribe-spacecraft` the engine would bring:
**U.S.S. Cerritos, Following Up** {5} — Legendary Artifact — Spacecraft 4/4
> When U.S.S. Cerritos enters, create two 1/1 red Officer creature tokens.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 6+.)
> 6+ | Flying

**P134b** — for `tribe-spacecraft` the engine would bring:
**Debris Field Crusher** {4}{R} — Artifact — Spacecraft 1/5
> When this Spacecraft enters, it deals 3 damage to any target.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 8+.)
> 8+ | Flying
> {1}{R}: This Spacecraft gets +2/+0 until end of turn.

---

### C135
**Scour the Desert** {3}{W}{W} — Sorcery
> Exile target creature card from your graveyard. Create X 1/1 white Bird creature tokens with flying, where X is the exiled card's toughness.

The engine says it looks for: `graveyard`, `mill`, `discard`, `high-toughness`

**P135a** — for `graveyard` the engine would bring:
**Campus Crier** {1}{W} — Creature — Human Advisor 3/1
> {1}, Exile this card from your graveyard: Empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

**P135b** — for `graveyard` the engine would bring:
**Confession Dial** {3} — Artifact
> When this artifact enters, surveil 3.
> {T}: Target legendary creature card in your graveyard gains escape until end of turn. The escape cost is equal to its mana cost plus exile three other cards from your graveyard. (You may cast it from your graveyard for its escape cost this turn.)

**P135c** — for `high-toughness` the engine would bring:
**Pride Guardian** {W} — Creature — Cat Monk 0/3
> Defender
> Whenever this creature blocks, you gain 3 life.

**P135d** — for `high-toughness` the engine would bring:
**Leonardo, Big Brother** {2}{W} — Legendary Creature — Mutant Ninja Turtle 1/3
> Sneak {W} (You may cast this spell for {W} if you also return an unblocked attacker you control to hand during the declare blockers step. He enters tapped and attacking.)
> Leonardo gets +1/+0 for each other creature you control.

**P135e** — for `mill` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P135f** — for `mill` the engine would bring:
**Rex, Cyber-Hound** {1}{W}{U} — Legendary Artifact Creature — Robot Dog 2/2
> Whenever Rex deals combat damage to a player, they mill two cards and you get {E}{E} (two energy counters).
> Pay {E}{E}: Choose target creature card in a graveyard. Exile it with a brain counter on it. Activate only as a sorcery.
> Rex has all activated abilities of all cards in exile with brain counters on them.

---

### C136
**Boughside Wanderers** {4}{G}{G} — Creature — Elf Scout 4/4
> When this creature enters, look at the top four cards of your library. You may reveal a permanent card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
> Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.

The engine says it looks for: `landfall`

**P136a** — for `landfall` the engine would bring:
**Gladiolus Amicitia** {4}{R}{G} — Legendary Creature — Human Warrior 6/6
> When Gladiolus Amicitia enters, search your library for a land card, put it onto the battlefield tapped, then shuffle.
> Landfall — Whenever a land you control enters, another target creature you control gets +2/+2 and gains trample until end of turn.

**P136b** — for `landfall` the engine would bring:
**They Went This Way** {2}{G} — Sorcery
> Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

---

### C137
**Falkenrath Aristocrat** {2}{B}{R} — Creature — Vampire Noble 4/1
> Flying, haste
> Sacrifice a creature: This creature gains indestructible until end of turn. If the sacrificed creature was a Human, put a +1/+1 counter on this creature.

The engine says it looks for: `tokens`, `death-trigger`, `tribe-human`, `sacrifice-fodder`, `death-payoff`

**P137a** — for `tokens` the engine would bring:
**Sigiled Sword of Valeron** {3} — Artifact — Equipment
> Equipped creature gets +2/+0, has vigilance, and is a Knight in addition to its other types.
> Whenever equipped creature attacks, create a 2/2 white Knight creature token with vigilance that's attacking.
> Equip {3}

**P137b** — for `tokens` the engine would bring:
**Stoic Grove-Guide** {4}{B/G} — Creature — Elf Druid 5/4
> {1}{B/G}, Exile this card from your graveyard: Create a 2/2 black and green Elf creature token. Activate only as a sorcery.

**P137c** — for `tribe-human` the engine would bring:
**Hagra Sharpshooter** {2}{B} — Creature — Human Assassin Ally 2/2
> {4}{B}: Target creature gets -1/-1 until end of turn.

**P137d** — for `tribe-human` the engine would bring:
**Shao Jun** {1}{U}{R} — Legendary Creature — Human Assassin 3/3
> Leap Strike — During your turn, Shao Jun has flying and first strike.
> Rope Dart — Tap two untapped artifacts you control: Shao Jun deals 1 damage to each opponent.

**P137e** — for `death-trigger` the engine would bring:
**Soulcage Fiend** {1}{B}{B} — Creature — Demon 3/2
> When this creature dies, each player loses 3 life.

**P137f** — for `death-trigger` the engine would bring:
**Su-Chi** {4} — Artifact Creature — Construct 4/4
> When this creature dies, add {C}{C}{C}{C}.

---

### C138
**Legolas, Master Archer** {1}{G}{G} — Legendary Creature — Elf Archer 1/4
> Reach
> Whenever you cast a spell that targets Legolas, put a +1/+1 counter on Legolas.
> Whenever you cast a spell that targets a creature you don't control, Legolas deals damage equal to its power to up to one target creature.

The engine says it looks for: `heroic`, `has:instant|sorcery+heroic|removal|bounce|tapper+not:sweeper`

**P138a** — for `heroic` the engine would bring:
**Storyweave** {2}{G} — Instant
> Choose one —
> • Put two +1/+1 counters on target creature you control.
> • Put two lore counters on target Saga you control. The next time one or more enchantment creatures you control enter this turn, each enters with two additional +1/+1 counters on it.

**P138b** — for `heroic` the engine would bring:
**Dragonclaw Strike** {2/G}{2/U}{2/R} — Sorcery
> Double the power and toughness of target creature you control until end of turn. Then it fights up to one target creature an opponent controls. (Each deals damage equal to its power to the other.)

**P138c** — for `has:instant|sorcery+heroic|removal|bounce|tapper+not:sweeper` the engine would bring:
**Chorus of Might** {3}{G} — Instant
> Until end of turn, target creature gets +1/+1 for each creature you control and gains trample.

**P138d** — for `has:instant|sorcery+heroic|removal|bounce|tapper+not:sweeper` the engine would bring:
**Larger Than Life** {1}{G} — Sorcery
> Target creature gets +4/+4 and gains trample until end of turn.

---

### C139
**Mausoleum Secrets** {1}{B} — Instant
> Undergrowth — Search your library for a black card with mana value less than or equal to the number of creature cards in your graveyard, reveal it, put it into your hand, then shuffle.

The engine says it looks for: `graveyard`, `mill`, `discard`, `sac-outlet`

**P139a** — for `sac-outlet` the engine would bring:
**Wake of Vultures** {3}{B} — Creature — Bird 3/1
> Flying
> {1}{B}, Sacrifice a creature: Regenerate this creature.

**P139b** — for `sac-outlet` the engine would bring:
**Sawblade Skinripper** {1}{B}{R} — Creature — Human Assassin 3/2
> Menace
> {2}, Sacrifice another creature or enchantment: Put a +1/+1 counter on this creature.
> At the beginning of your end step, if you sacrificed one or more permanents this turn, this creature deals that much damage to any target.

**P139c** — for `graveyard` the engine would bring:
**Miasma Demon** {4}{B}{B} — Creature — Demon 5/4
> Flying
> When this creature enters, you may discard any number of cards. When you do, up to that many target creatures each get -2/-2 until end of turn.

**P139d** — for `graveyard` the engine would bring:
**Barrowgoyf** {2}{B} — Creature — Lhurgoyf */1+*
> Deathtouch, lifelink
> Barrowgoyf's power is equal to the number of card types among cards in all graveyards and its toughness is equal to that number plus 1.
> Whenever this creature deals combat damage to a player, you may mill that many cards. If you do, you may put a creature card from among them into your hand.

**P139e** — for `mill` the engine would bring:
**Death in Heaven** {3}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I, II — Target player mills two cards, then exiles their graveyard.
> III — Put all creature cards exiled with this enchantment onto the battlefield face down under your control. They're 2/2 Cyberman artifact creatures.

**P139f** — for `mill` the engine would bring:
**Bitter Revelation** {3}{B} — Sorcery
> Look at the top four cards of your library. Put two of them into your hand and the rest into your graveyard. You lose 2 life.

---

### C140
**Endbringer** {5}{C} — Creature — Eldrazi 5/5
> Untap this creature during each other player's untap step.
> {T}: This creature deals 1 damage to any target.
> {C}, {T}: Target creature can't attack or block this turn.
> {C}{C}, {T}: Draw a card.

The engine says it looks for: `colorless-mana`

**P140a** — for `colorless-mana` the engine would bring:
**Ebony Fly** {2} — Artifact
> This artifact enters tapped.
> {T}: Add {C}.
> {4}: Roll a d6. Until end of turn, you may have this artifact become an X/X Insect artifact creature with flying, where X is the result.
> Whenever this artifact attacks, another target attacking creature gains flying until end of turn.

**P140b** — for `colorless-mana` the engine would bring:
**Prismatic Lens** {2} — Artifact
> {T}: Add {C}.
> {1}, {T}: Add one mana of any color.

---

### C141
**Zabaz, the Glimmerwasp** {1} — Legendary Artifact Creature — Insect 0/0
> Modular 1
> If a modular triggered ability would put one or more +1/+1 counters on a creature you control, that many plus one +1/+1 counters are put on it instead.
> {R}: Destroy target artifact you control.
> {W}: Zabaz gains flying until end of turn.

The engine says it looks for: `artifacts`, `has:creature+modular`

**P141a** — for `artifacts` the engine would bring:
**Holy Avenger** {2}{W} — Artifact — Equipment
> Equipped creature has double strike.
> Whenever equipped creature deals combat damage, you may put an Aura card from your hand onto the battlefield attached to it.
> Equip {2}{W}

**P141b** — for `artifacts` the engine would bring:
**Stonecoil Serpent** {X} — Artifact Creature — Snake 0/0
> Reach, trample, protection from multicolored
> This creature enters with X +1/+1 counters on it.

**P141c** — for `has:creature+modular` the engine would bring:
**Arcbound Lancer** {7} — Artifact Creature — Beast 0/0
> First strike
> Modular 4 (This creature enters with four +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

**P141d** — for `has:creature+modular` the engine would bring:
**Arcbound Slith** {2} — Artifact Creature — Slith 0/0
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.
> Modular 1 (This creature enters with a +1/+1 counter on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

---

### C142
**Tiger Shark, Abyssal Hunter** {2}{U/B}{U/B} — Legendary Creature — Shark Human Villain 2/3
> Whenever Tiger Shark enters or attacks, he connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> {4}{U/B}: Tiger Shark can't be blocked this turn.

The engine says it looks for: `graveyard-ability`

**P142a** — for `graveyard-ability` the engine would bring:
**Recursive Recruitment** {2}{U}{B} — Sorcery
> Create two 2/2 colorless Wizard Soldier creature tokens named Cadet. If this spell was cast from a graveyard, put a +1/+1 counter on each of them for every three cards in your graveyard.
> Flashback {6}{U}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P142b** — for `graveyard-ability` the engine would bring:
**Maximize Altitude** {U} — Sorcery
> Target creature gets +1/+1 and gains flying until end of turn.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

---

### C143
**Bog Witch** {2}{B} — Creature — Human Spellshaper 1/1
> {B}, {T}, Discard a card: Add {B}{B}{B}.

The engine says it looks for: `graveyard-ability`

**P143a** — for `graveyard-ability` the engine would bring:
**Postmortem Professor** {1}{B} — Creature — Zombie Warlock 2/2
> This creature can't block.
> Whenever this creature attacks, each opponent loses 1 life and you gain 1 life.
> {1}{B}, Exile an instant or sorcery card from your graveyard: Return this card from your graveyard to the battlefield.

**P143b** — for `graveyard-ability` the engine would bring:
**Deathless Pilot** {1}{B} — Creature — Zombie Pilot 2/2
> This creature saddles Mounts and crews Vehicles as though its power were 2 greater.
> {3}{B}: Return this card from your graveyard to your hand.

---

### C144
**Mysidian Elder** {2}{R} — Creature — Human Wizard 1/3
> When this creature enters, create a 0/1 black Wizard creature token with "Whenever you cast a noncreature spell, this token deals 1 damage to each opponent."

The engine says it looks for: `spells`, `noncreature`

**P144a** — for `noncreature` the engine would bring:
**Cosmotronic Wave** {3}{R} — Sorcery
> Cosmotronic Wave deals 1 damage to each creature your opponents control. Creatures your opponents control can't block this turn.

**P144b** — for `noncreature` the engine would bring:
**Repulsor Blast** {3}{R} — Sorcery
> Teamwork 2 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 2 or more.)
> Repulsor Blast deals 5 damage to target creature. If this spell was cast using teamwork, it also deals 2 damage to that creature's controller.

**P144c** — for `spells` the engine would bring:
**Brute Force** {R} — Instant
> Target creature gets +3/+3 until end of turn.

**P144d** — for `spells` the engine would bring:
**Shatter the Source** {5}{R} — Instant
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Choose one —
> • Shatter the Source deals 6 damage to target creature, planeswalker, or battle.
> • Destroy target artifact.

---

### C145
**Speed, Young Avenger** {1}{R} — Legendary Creature — Mutant Hero 2/2
> Haste
> Whenever you cast a noncreature spell, you may pay {1}. When you do, target creature with haste can't be blocked this turn except by creatures with haste.

The engine says it looks for: `saboteur`, `noncreature`, `haste`

**P145a** — for `haste` the engine would bring:
**Spike Jester** {B}{R} — Creature — Goblin Warrior 3/1
> Haste

**P145b** — for `haste` the engine would bring:
**Jack of Hearts, Volatile Hero** {1}{R}{R} — Legendary Creature — Alien Human Hero 2/2
> Flying, haste
> When Jack of Hearts dies, he deals damage equal to his power to each creature.
> Power-up — {4}{R}{R}: Discard your hand, then draw three cards. Put two +1/+1 counters on Jack of Hearts. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

**P145c** — for `saboteur` the engine would bring:
**Grotag Night-Runner** {2}{R} — Creature — Goblin Rogue 2/3
> Whenever this creature deals combat damage to a player, exile the top card of your library. You may play that card this turn.

**P145d** — for `saboteur` the engine would bring:
**Goldvein Pick** {2} — Artifact — Equipment
> Equipped creature gets +1/+1.
> Whenever equipped creature deals combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P145e** — for `noncreature` the engine would bring:
**Kolaghan's Command** {1}{B}{R} — Instant
> Choose two —
> • Return target creature card from your graveyard to your hand.
> • Target player discards a card.
> • Destroy target artifact.
> • Kolaghan's Command deals 2 damage to any target.

**P145f** — for `noncreature` the engine would bring:
**Destructive Force** {5}{R}{R} — Sorcery
> Each player sacrifices five lands of their choice. Destructive Force deals 5 damage to each creature.

---

### C146
**Cult of the Waxing Moon** {4}{G} — Creature — Human Shaman 5/4
> Whenever a permanent you control transforms into a non-Human creature, create a 2/2 green Wolf creature token.

The engine says it looks for: `has:creature+day-night`

**P146a** — for `has:creature+day-night` the engine would bring:
**Outland Liberator // Frenzied Trapbreaker** {1}{G} — Creature — Human Werewolf // Creature — Werewolf 2/2
> {1}, Sacrifice this creature: Destroy target artifact or enchantment.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // {1}, Sacrifice this creature: Destroy target artifact or enchantment.
> Whenever this creature attacks, destroy target artifact or enchantment defending player controls.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P146b** — for `has:creature+day-night` the engine would bring:
**Wolfkin Outcast // Wedding Crasher** {5}{G} — Creature — Human Werewolf // Creature — Werewolf 5/4
> This spell costs {2} less to cast if you control a Wolf or Werewolf.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever this creature or another Wolf or Werewolf you control dies, draw a card.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

---

### C147
**Giant Inheritance** {4}{G} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +5/+5 and has "Whenever this creature attacks, create a Monster Role token attached to up to one target attacking creature." (Enchanted creature gets +1/+1 and has trample.)
> When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

The engine says it looks for: `evasion`

**P147a** — for `evasion` the engine would bring:
**Rampaging Baloths** {4}{G}{G} — Creature — Beast 6/6
> Trample
> Landfall — Whenever a land you control enters, create a 4/4 green Beast creature token.

**P147b** — for `evasion` the engine would bring:
**Battering Krasis** {2}{G} — Creature — Shark Beast 2/1
> Trample
> Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)

---

### C148
**The Watcher in the Water** {3}{U}{U} — Legendary Creature — Kraken 9/9
> The Watcher in the Water enters tapped with nine stun counters on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
> Whenever you draw a card during an opponent's turn, create a 1/1 blue Tentacle creature token.
> Whenever a Tentacle you control dies, untap up to one target Kraken and put a stun counter on up to one target nonland permanent.

The engine says it looks for: `extra-draw`

**P148a** — for `extra-draw` the engine would bring:
**Embrace the Paradox** {3}{G}{U} — Instant
> Draw three cards. You may put a land card from your hand onto the battlefield tapped.

**P148b** — for `extra-draw` the engine would bring:
**Siren's Ruse** {1}{U} — Instant
> Exile target creature you control, then return that card to the battlefield under its owner's control. If a Pirate was exiled this way, draw a card.

---

### C149
**Wight of Precinct Six** {1}{B} — Creature — Zombie 1/1
> This creature gets +1/+1 for each creature card in your opponents' graveyards.

The engine says it looks for: `removal`

**P149a** — for `removal` the engine would bring:
**Locutus, the One Who Speaks** {W}{B} — Legendary Artifact Creature — Borg 1/1
> Artifact creatures you control get +1/+1.
> {W}{B}, Discard this card: It deals 2 damage to target creature. You gain 2 life.

**P149b** — for `removal` the engine would bring:
**Hour of Defeat** {3}{B} — Instant
> Destroy target creature. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

---

### C150
**Muse Vortex** {X}{U}{U} — Sorcery
> Exile the top X cards of your library. You may cast an instant or sorcery spell with mana value X or less from among them without paying its mana cost. Then put the exiled instant and sorcery cards that weren't cast this way into your hand and the rest on the bottom of your library in a random order.

The engine says it looks for: `spells`

**P150a** — for `spells` the engine would bring:
**Voyage's End** {1}{U} — Instant
> Return target creature to its owner's hand. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P150b** — for `spells` the engine would bring:
**Suppression Ray // Orderly Plaza** {3}{W/U}{W/U} — Sorcery // Land
> Tap all creatures target player controls. You may pay any amount of {E}. If you do, choose up to that many creatures tapped this way. Put a stun counter on each of them. (If a permanent with a stun counter would become untapped, remove one from it instead.) // This land enters tapped.
> {T}: Add {W} or {U}.

---

### C151
**Iron Monger, Sadistic Tycoon** {2}{B} — Legendary Artifact Creature — Human Villain 2/2
> Flying
> Whenever a creature you control connives, put a +1/+1 counter on each Villain you control.

The engine says it looks for: `connive`, `tribe-villain`

**P151a** — for `connive` the engine would bring:
**Tiger Shark, Abyssal Hunter** {2}{U/B}{U/B} — Legendary Creature — Shark Human Villain 2/3
> Whenever Tiger Shark enters or attacks, he connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> {4}{U/B}: Tiger Shark can't be blocked this turn.

**P151b** — for `connive` the engine would bring:
**Obscura Interceptor** {1}{W}{U}{B} — Creature — Octopus Wizard 3/1
> Flash
> Lifelink
> When this creature enters, it connives. When it connives this way, return up to one target spell to its owner's hand. (To have a creature connive, draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P151c** — for `tribe-villain` the engine would bring:
**Hammerhead, Maggia Boss** {1}{B} — Legendary Creature — Human Rogue Villain 2/1
> Sacrifice another creature or artifact: Put a +1/+1 counter on Hammerhead.

**P151d** — for `tribe-villain` the engine would bring:
**Mob Lookout** {1}{U/B} — Creature — Human Rogue Villain 0/3
> When this creature enters, target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

---

### C152
**Fangorn, Tree Shepherd** {4}{G}{G}{G} — Legendary Creature — Treefolk 4/10
> Treefolk you control have vigilance.
> Whenever one or more Treefolk you control attack, add twice that much {G}.
> You don't lose unspent green mana as steps and phases end.

The engine says it looks for: `tribe-treefolk`, `mana-sink`

**P152a** — for `mana-sink` the engine would bring:
**Arashin Sovereign** {5}{G}{W} — Creature — Dragon 6/6
> Flying
> When this creature dies, you may put it on your choice of the top or bottom of its owner's library.

**P152b** — for `mana-sink` the engine would bring:
**See the Unwritten** {4}{G}{G} — Sorcery
> Reveal the top eight cards of your library. You may put a creature card from among them onto the battlefield. Put the rest into your graveyard.
> Ferocious — If you control a creature with power 4 or greater, you may put two creature cards onto the battlefield instead of one.

**P152c** — for `tribe-treefolk` the engine would bring:
**Generous Ent** {5}{G} — Creature — Treefolk 5/7
> Reach
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Forestcycling {1} ({1}, Discard this card: Search your library for a Forest card, reveal it, put it into your hand, then shuffle.)

**P152d** — for `tribe-treefolk` the engine would bring:
**Kurbis, Harvest Celebrant** {X}{G}{G} — Legendary Creature — Treefolk 0/0
> Kurbis enters with a number of +1/+1 counters on it equal to the amount of mana spent to cast it.
> Remove a +1/+1 counter from Kurbis: Prevent all damage that would be dealt this turn to another target creature with a +1/+1 counter on it.

---

### C153
**Mystic Enforcer** {2}{G}{W} — Creature — Human Nomad Mystic 3/3
> Protection from black
> Threshold — As long as there are seven or more cards in your graveyard, this creature gets +3/+3 and has flying.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P153a** — for `graveyard` the engine would bring:
**Scout the City** {1}{G} — Sorcery
> Choose one —
> • Look Around — Mill three cards. You may put a permanent card from among them into your hand. You gain 3 life. (To mill three cards, put the top three cards of your library into your graveyard.)
> • Bring Down — Destroy target creature with flying.

**P153b** — for `graveyard` the engine would bring:
**Wary Thespian** {1}{G} — Creature — Cat Druid 3/1
> When this creature enters or dies, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P153c** — for `discard` the engine would bring:
**Mageta the Lion** {3}{W}{W} — Legendary Creature — Human Spellshaper 3/3
> {2}{W}{W}, {T}, Discard two cards: Destroy all creatures except for Mageta. Those creatures can't be regenerated.

**P153d** — for `discard` the engine would bring:
**Urza's Tome** {2} — Artifact — Book
> {3}, {T}: Draw a card. Then discard a card unless you exile a historic card from your graveyard. (Artifacts, legendaries, and Sagas are historic.)

**P153e** — for `mill` the engine would bring:
**Colossal Badger // Dig Deep** {5}{G} // {1}{G} — Creature — Badger // Sorcery — Adventure 6/5
> When this creature enters, you gain 3 life. // Choose target creature. Mill four cards, then put a +1/+1 counter on that creature for each creature card milled this way.

**P153f** — for `mill` the engine would bring:
**Burrowing Razormaw** {2}{G} — Creature — Beast 4/2
> When this creature dies, mill four cards. (Put the top four cards of your library into your graveyard.)

---

### C154
**Atsushi, the Blazing Sky** {2}{R}{R} — Legendary Creature — Dragon Spirit 4/4
> Flying, trample
> When Atsushi dies, choose one —
> • Exile the top two cards of your library. Until the end of your next turn, you may play those cards.
> • Create three Treasure tokens.

The engine says it looks for: `sac-outlet`

**P154a** — for `sac-outlet` the engine would bring:
**The Golden Throne** {4} — Legendary Artifact
> Arcane Life-support — If you would lose the game, instead exile The Golden Throne and your life total becomes 1.
> A Thousand Souls Die Every Day — {T}, Sacrifice a creature: Add three mana in any combination of colors.

**P154b** — for `sac-outlet` the engine would bring:
**Hurler Cyclops** {3}{R}{R} — Creature — Cyclops 5/4
> {1}, Sacrifice another creature: This creature deals 1 damage to any target.

---

### C155
**Bontu the Glorified** {2}{B} — Legendary Creature — God 4/6
> Menace, indestructible
> Bontu can't attack or block unless a creature died under your control this turn.
> {1}{B}, Sacrifice another creature: Scry 1. Each opponent loses 1 life and you gain 1 life.

The engine says it looks for: `tokens`, `death-trigger`, `sacrifice-fodder`, `death-payoff`

**P155a** — for `death-trigger` the engine would bring:
**Raffine's Silencer** {2}{B} — Creature — Human Assassin 1/1
> When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> When this creature dies, target creature an opponent controls gets -X/-X until end of turn, where X is this creature's power.

**P155b** — for `death-trigger` the engine would bring:
**Clone Shell** {5} — Artifact Creature — Shapeshifter 2/2
> Imprint — When this creature enters, look at the top four cards of your library, exile one face down, then put the rest on the bottom of your library in any order.
> When this creature dies, turn the exiled card face up. If it's a creature card, put it onto the battlefield under your control.

**P155c** — for `tokens` the engine would bring:
**Lord Dregg, Insect Invader** {3}{B} — Legendary Creature — Insect Warrior 3/2
> Flying
> Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, create a 1/1 black Insect Warrior creature token with flying.
> {3}{G}, Sacrifice a token: Draw a card.

**P155d** — for `tokens` the engine would bring:
**Carrier Thrall** {1}{B} — Creature — Vampire 2/1
> When this creature dies, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."

**P155e** — for `death-payoff` the engine would bring:
**Buzzard-Wasp Colony** {3}{B} — Creature — Bird Insect 2/2
> Flying
> When this creature enters, you may sacrifice an artifact or creature. If you do, draw a card.
> Whenever another creature you control dies, if it had counters on it, put its counters on this creature.

**P155f** — for `death-payoff` the engine would bring:
**Open the Graves** {3}{B}{B} — Enchantment
> Whenever a nontoken creature you control dies, create a 2/2 black Zombie creature token.

---

### C156
**Bruna, Light of Alabaster** {3}{W}{W}{U} — Legendary Creature — Angel 5/5
> Flying, vigilance
> Whenever Bruna attacks or blocks, you may attach to it any number of Auras on the battlefield and you may put onto the battlefield attached to it any number of Aura cards that could enchant it from your graveyard and/or hand.

The engine says it looks for: `auras`, `fixing`

**P156a** — for `auras` the engine would bring:
**Saving Grace** {1}{W} — Enchantment — Aura
> Flash
> Enchant creature you control
> When this Aura enters, all damage that would be dealt this turn to you and permanents you control is dealt to enchanted creature instead.
> Enchanted creature gets +0/+3.

**P156b** — for `auras` the engine would bring:
**Armadillo Cloak** {1}{G}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 and has trample.
> Whenever enchanted creature deals damage, you gain that much life.

**P156c** — for `fixing` the engine would bring:
**Omnath, Locus of All** {W}{U}{B/P}{R}{G} — Legendary Creature — Phyrexian Elemental 4/4
> If you would lose unspent mana, that mana becomes black instead.
> At the beginning of your first main phase, look at the top card of your library. You may reveal that card if it has three or more colored mana symbols in its mana cost. If you do, add three mana in any combination of its colors and put it into your hand. If you don't reveal it, put it into your hand.

**P156d** — for `fixing` the engine would bring:
**Gravestone Strider** {2} — Artifact Creature — Golem 1/3
> {1}: Add one mana of any color. Activate only once each turn.
> {2}, Exile this card from your graveyard: Exile target card from a graveyard.

---

### C157
**Doom's Time Platform** {4} — Artifact
> Whenever you attack, exile target nonland card from your graveyard with two time counters on it. If it doesn't have suspend, it gains suspend. (At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. If it's a creature, it has haste.)

The engine says it looks for: `graveyard`, `mill`, `discard`, `attackers`

**P157a** — for `discard` the engine would bring:
**Wandering Champion** {1}{W} — Creature — Human Monk 3/1
> Whenever this creature deals combat damage to a player, if you control a blue or red permanent, you may discard a card. If you do, draw a card.

**P157b** — for `discard` the engine would bring:
**Captain of Umbar** {2}{U} — Creature — Human Pirate 2/3
> {1}, {T}: Draw a card, then discard a card.

**P157c** — for `attackers` the engine would bring:
**Seeker of Slaanesh** {3}{R} — Creature — Demon 3/3
> Haste
> Allure of Slaanesh — Each opponent must attack with at least one creature each combat if able.

**P157d** — for `attackers` the engine would bring:
**Burning-Fist Minotaur** {1}{R} — Creature — Minotaur Wizard 2/1
> First strike
> {1}{R}, Discard a card: This creature gets +2/+0 until end of turn.

**P157e** — for `mill` the engine would bring:
**Temporal Conqueror** {2}{G} — Creature — Na'kuhl Warrior 2/3
> When this creature enters, mill three cards. Then return a land card from your graveyard to your hand. If you can't, create a Treasure token. (To mill three cards, put the top three cards of your library into your graveyard.)

**P157f** — for `mill` the engine would bring:
**Paradox Shaper // Omit Variables** {1}{U/B} // {U/B} — Creature — Octopus Wizard // Sorcery 1/3
> At the beginning of your upkeep, if this creature isn't prepared, it becomes prepared.
> {2}: Put target card from your graveyard on the bottom of your library. // Mill three cards. (Put the top three cards of your library into your graveyard.)

---

### C158
**Concerted Effort** {2}{W}{W} — Enchantment
> At the beginning of each upkeep, creatures you control gain flying until end of turn if a creature you control has flying. The same is true for fear, first strike, double strike, landwalk, protection, trample, and vigilance.

The engine says it looks for: `saboteur`

**P158a** — for `saboteur` the engine would bring:
**Dragonlord Ojutai** {3}{W}{U} — Legendary Creature — Elder Dragon 5/4
> Flying
> Dragonlord Ojutai has hexproof as long as it's untapped.
> Whenever Dragonlord Ojutai deals combat damage to a player, look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

**P158b** — for `saboteur` the engine would bring:
**Teneb, the Harvester** {3}{W}{B}{G} — Legendary Creature — Dragon 6/6
> Flying
> Whenever Teneb deals combat damage to a player, you may pay {2}{B}. If you do, put target creature card from a graveyard onto the battlefield under your control.

---

### C159
**Seeker of Insight** {1}{U} — Creature — Human Wizard 1/3
> {T}: Draw a card, then discard a card. Activate only if you've cast a noncreature spell this turn.

The engine says it looks for: `noncreature`, `graveyard-ability`

**P159a** — for `noncreature` the engine would bring:
**Crashing Tide** {2}{U} — Sorcery
> This spell has flash as long as you control a Merfolk.
> Return target creature to its owner's hand.
> Draw a card.

**P159b** — for `noncreature` the engine would bring:
**Rapid Hybridization** {U} — Instant
> Destroy target creature. It can't be regenerated. That creature's controller creates a 3/3 green Frog Lizard creature token.

**P159c** — for `graveyard-ability` the engine would bring:
**Controvert** {2}{U}{U} — Instant
> Counter target spell.
> Recover {2}{U}{U} (When a creature is put into your graveyard from the battlefield, you may pay {2}{U}{U}. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

**P159d** — for `graveyard-ability` the engine would bring:
**Cobbled Lancer** {U} — Creature — Zombie Horse 3/3
> As an additional cost to cast this spell, exile a creature card from your graveyard.
> {3}{U}, Exile this card from your graveyard: Draw a card.

---

### C160
**Nettle Drone** {2}{R} — Creature — Eldrazi Drone 3/1
> Devoid (This card has no color.)
> {T}: This creature deals 1 damage to each opponent.
> Whenever you cast a colorless spell, untap this creature.

The engine says it looks for: `colorless`

**P160a** — for `colorless` the engine would bring:
**Silver Shroud Costume** {2} — Artifact — Equipment
> Flash
> When this Equipment enters, attach it to target creature you control. That creature gains shroud until end of turn. (It can't be the target of spells or abilities.)
> Equipped creature can't be blocked.
> Equip {3}

**P160b** — for `colorless` the engine would bring:
**Trusty Boomerang** {1} — Artifact — Equipment
> Equipped creature has "{1}, {T}: Tap target creature. Return Trusty Boomerang to its owner's hand."
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C161
**Hurska Sweet-Tooth** {2}{G} — Legendary Creature — Bear 3/3
> Whenever Hurska attacks, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Whenever you gain life, you may pay {G/W}. When you do, target creature gets +X/+X until end of turn, where X is the amount of life you gained.

The engine says it looks for: `lifegain`, `food`

**P161a** — for `food` the engine would bring:
**Bumi's Feast Lecture** {1}{G} — Sorcery — Lesson
> Create a Food token. Then earthbend X, where X is twice the number of Foods you control. (A Food token is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life." To earthbend X, target land you control becomes a 0/0 creature with haste that's still a land. Put X +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

**P161b** — for `food` the engine would bring:
**Cache Grab** {1}{G} — Instant
> Mill four cards. You may put a permanent card from among the cards milled this way into your hand. If you control a Squirrel or returned a Squirrel card to your hand this way, create a Food token. (To mill four cards, put the top four cards of your library into your graveyard. A Food token is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P161c** — for `lifegain` the engine would bring:
**Drogskol Reaver** {5}{W}{U} — Creature — Spirit 3/5
> Flying
> Double strike (This creature deals both first-strike and regular combat damage.)
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> Whenever you gain life, draw a card.

**P161d** — for `lifegain` the engine would bring:
**Renewed Faith** {2}{W} — Instant
> You gain 6 life.
> Cycling {1}{W} ({1}{W}, Discard this card: Draw a card.)
> When you cycle this card, you may gain 2 life.

---

### C162
**Edgar's Awakening** {3}{B}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield.
> When you discard this card, you may pay {B}. When you do, return target creature card from your graveyard to your hand.

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:creature+mv>=5`

**P162a** — for `mill` the engine would bring:
**Lluwen, Imperfect Naturalist** {B/G}{B/G} — Legendary Creature — Elf Druid 1/3
> When Lluwen enters, mill four cards, then you may put a creature or land card from among the milled cards on top of your library.
> {2}{B/G}{B/G}{B/G}, {T}, Discard a land card: Create a 1/1 black and green Worm creature token for each land card in your graveyard.

**P162b** — for `mill` the engine would bring:
**Flitting Guerrilla** {2}{B} — Creature — Faerie Rogue 2/2
> Flying
> When this creature dies, each player mills two cards. Then you may exile this card. When you do, put target creature or battle card from your graveyard on top of your library. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

**P162c** — for `discard` the engine would bring:
**Mask of Memory** {2} — Artifact — Equipment
> Whenever equipped creature deals combat damage to a player, you may draw two cards. If you do, discard a card.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P162d** — for `discard` the engine would bring:
**Psychatog** {1}{U}{B} — Creature — Atog 1/2
> Discard a card: This creature gets +1/+1 until end of turn.
> Exile two cards from your graveyard: This creature gets +1/+1 until end of turn.

**P162e** — for `graveyard` the engine would bring:
**Boulderborn Dragon** {5} — Artifact Creature — Dragon 3/3
> Flying, vigilance
> Whenever this creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P162f** — for `graveyard` the engine would bring:
**Smuggler's Copter** {2} — Artifact — Vehicle 3/3
> Flying
> Whenever this Vehicle attacks or blocks, you may draw a card. If you do, discard a card.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C163
**Infest** {1}{B}{B} — Sorcery
> All creatures get -2/-2 until end of turn.

The engine says it looks for: `high-toughness`

**P163a** — for `high-toughness` the engine would bring:
**Crypt Lurker** {3}{B} — Creature — Horror 3/4
> When this creature enters, you may sacrifice a creature or discard a creature card. If you do, draw a card.

**P163b** — for `high-toughness` the engine would bring:
**Thorntooth Witch** {5}{B} — Creature — Treefolk Shaman 3/4
> Whenever you cast a Treefolk spell, you may have target creature get +3/-3 until end of turn.

---

### C164
**Sleeper's Guile** {2}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature has fear. (It can't be blocked except by artifact creatures and/or black creatures.)
> When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

The engine says it looks for: `saboteur`

**P164a** — for `saboteur` the engine would bring:
**Liliana's Reaver** {2}{B}{B} — Creature — Zombie 4/3
> Deathtouch
> Whenever this creature deals combat damage to a player, that player discards a card and you create a tapped 2/2 black Zombie creature token.

**P164b** — for `saboteur` the engine would bring:
**Locke Cole** {1}{U}{B} — Legendary Creature — Human Rogue 2/3
> Deathtouch, lifelink
> Whenever Locke Cole deals combat damage to a player, draw a card, then discard a card.

---

### C165
**Erebos's Titan** {1}{B}{B}{B} — Creature — Giant 5/5
> As long as your opponents control no creatures, this creature has indestructible. (Damage and effects that say "destroy" don't destroy it.)
> Whenever a creature card leaves an opponent's graveyard, you may discard a card. If you do, return this card from your graveyard to your hand.

The engine says it looks for: `discard`, `mill`

**P165a** — for `mill` the engine would bring:
**Eerie Gravestone** {2} — Artifact
> When this artifact enters, draw a card.
> {1}{B}, Sacrifice this artifact: Mill four cards. You may put a creature card from among them into your hand. (To mill four cards, put the top four cards of your library into your graveyard.)

**P165b** — for `mill` the engine would bring:
**Taigam, Sidisi's Hand** {3}{U}{B} — Legendary Creature — Human Wizard 3/4
> Skip your draw step.
> At the beginning of your upkeep, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> {B}, {T}, Exile X cards from your graveyard: Target creature gets -X/-X until end of turn.

**P165c** — for `discard` the engine would bring:
**Tom, Bert, and William** {3}{B}{G} — Legendary Creature — Troll 5/5
> {1}, Sacrifice another creature: Draw cards equal to the sacrificed creature's power, then discard a card.
> When Tom, Bert, and William die, if they were a creature, return them to the battlefield. They're an artifact. (They're no longer a creature.)

**P165d** — for `discard` the engine would bring:
**Haunted Dead** {3}{B} — Creature — Zombie 2/2
> When this creature enters, create a 1/1 white Spirit creature token with flying.
> {1}{B}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

---

### C166
**Bant Sureblade** {G/U}{W} — Creature — Human Soldier 2/1
> As long as you control another multicolored permanent, this creature gets +1/+1 and has first strike.

The engine says it looks for: `has:permanent+gold`

**P166a** — for `has:permanent+gold` the engine would bring:
**Bell Borca, Spectral Sergeant** {2}{R}{W} — Legendary Creature — Spirit Soldier */5
> Note the mana value of each card as it's put into exile.
> Bell Borca's power is equal to the greatest number noted for it this turn.
> At the beginning of your upkeep, exile the top card of your library. You may play that card this turn.

**P166b** — for `has:permanent+gold` the engine would bring:
**Temur Tawnyback** {2/G}{2/U}{2/R} — Creature — Beast 4/3
> When this creature enters, draw a card, then discard a card.

---

### C167
**Prudent Fateseer // Peer Review** {1}{W/U}{W/U} // {2}{W/U} — Creature — Dwarf Wizard // Sorcery 1/4
> This creature enters prepared.
> Whenever you scry or surveil, creatures you control get +1/+0 until end of turn. This ability triggers only once each turn. // Create a 2/2 colorless Wizard Soldier creature token named Cadet. Surveil 1.

The engine says it looks for: `has:card+surveil`, `scry`

**P167a** — for `scry` the engine would bring:
**Contact Other Plane** {3}{U} — Instant
> Roll a d20.
> 1—9 | Draw two cards.
> 10—19 | Scry 2, then draw two cards.
> 20 | Scry 3, then draw three cards.

**P167b** — for `scry` the engine would bring:
**Boon of Safety** {W} — Instant
> Put a shield counter on target creature. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)
> Scry 1.

**P167c** — for `has:card+surveil` the engine would bring:
**Starfighter Pilot** {1}{W} — Creature — Human Pilot 2/2
> Whenever this creature becomes tapped, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P167d** — for `has:card+surveil` the engine would bring:
**Candlestick** {U} — Artifact — Clue Equipment
> Equipped creature gets +1/+1 and has "Whenever this creature attacks, surveil 2." (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> {2}, Sacrifice this Equipment: Draw a card.
> Equip {2}

---

### C168
**Axebane Guardian** {2}{G} — Creature — Human Druid 0/3
> Defender
> {T}: Add X mana in any combination of colors, where X is the number of creatures you control with defender.

The engine says it looks for: `defender`, `mana-sink`

**P168a** — for `defender` the engine would bring:
**Glade Watcher** {1}{G} — Creature — Elemental 3/3
> Defender
> Formidable — {G}: This creature can attack this turn as though it didn't have defender. Activate only if creatures you control have total power 8 or greater.

**P168b** — for `defender` the engine would bring:
**Tinder Wall** {G} — Creature — Plant Wall 0/3
> Defender (This creature can't attack.)
> Sacrifice this creature: Add {R}{R}.
> {R}, Sacrifice this creature: It deals 2 damage to target creature it's blocking.

**P168c** — for `mana-sink` the engine would bring:
**Nimbus Swimmer** {X}{G}{U} — Creature — Leviathan 0/0
> Flying
> This creature enters with X +1/+1 counters on it.

**P168d** — for `mana-sink` the engine would bring:
**Pestilent Wolf** {1}{G} — Creature — Wolf 2/2
> {2}{G}: This creature gains deathtouch until end of turn.

---

### C169
**Obelisk of Alara** {6} — Artifact
> {1}{W}, {T}: You gain 5 life.
> {1}{U}, {T}: Draw a card, then discard a card.
> {1}{B}, {T}: Target creature gets -2/-2 until end of turn.
> {1}{R}, {T}: This artifact deals 3 damage to target player or planeswalker.
> {1}{G}, {T}: Target creature gets +4/+4 until end of turn.

The engine says it looks for: `five-color`

**P169a** — for `five-color` the engine would bring:
**Poison Dart Frog** {1}{G} — Creature — Frog 1/1
> Reach
> {T}: Add one mana of any color.
> {2}: This creature gains deathtouch until end of turn.

**P169b** — for `five-color` the engine would bring:
**Tender Wildguide** {1}{G} — Creature — Possum Druid 2/2
> Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
> {T}: Add one mana of any color.
> {T}: Put a +1/+1 counter on this creature.

---

### C170
**Malicious Affliction** {B}{B} — Instant
> Morbid — When you cast this spell, if a creature died this turn, you may copy Malicious Affliction and may choose a new target for the copy.
> Destroy target nonblack creature.

The engine says it looks for: `sac-outlet`

**P170a** — for `sac-outlet` the engine would bring:
**Ecstatic Awakener // Awoken Demon** {B} — Creature — Human Wizard // Creature — Demon 1/1
> {2}{B}, Sacrifice another creature: Draw a card, then transform this creature. Activate only once each turn. // 

**P170b** — for `sac-outlet` the engine would bring:
**Dreadmalkin** {B} — Creature — Zombie Cat 1/1
> Menace (This creature can't be blocked except by two or more creatures.)
> {2}{B}, Sacrifice another creature or planeswalker: Put two +1/+1 counters on this creature.
