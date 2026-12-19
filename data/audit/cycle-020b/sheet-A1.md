# Pairing audit cycle-020b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-020b/A1.txt.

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

### C021
**Rent Is Due** {W} — Enchantment
> At the beginning of your end step, you may tap two untapped creatures and/or Treasures you control. If you do, draw a card. Otherwise, sacrifice this enchantment.

The engine says it looks for: `tokens`, `treasure`

**P021a** — for `treasure` the engine would bring:
**Halo Scarab** {2} — Artifact Creature — Insect 2/1
> {2}, Exile this card from your graveyard: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P021b** — for `treasure` the engine would bring:
**Buy Your Silence** {4}{W} — Sorcery
> Exile target nonland permanent. Its controller creates a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P021c** — for `tokens` the engine would bring:
**Dino DNA** {1} — Artifact
> Imprint — {1}, {T}: Exile target creature card from a graveyard. Activate only as a sorcery.
> {6}: Create a token that's a copy of target creature card exiled with this artifact, except it's a 6/6 green Dinosaur creature with trample. Activate only as a sorcery.

**P021d** — for `tokens` the engine would bring:
**Mass Production** {5}{W} — Sorcery
> Create four 1/1 colorless Soldier artifact creature tokens.

---

### C022
**Ravenous Tyrannosaurus** {4}{R}{G} — Creature — Dinosaur 6/6
> Devour 3 (As this creature enters, you may sacrifice any number of creatures. It enters with three times that many +1/+1 counters on it.)
> Whenever this creature attacks, it deals damage equal to its power to up to one other target creature. Excess damage is dealt to that creature's controller instead.

The engine says it looks for: `tokens`, `death-trigger`

**P022a** — for `tokens` the engine would bring:
**Big Mother Mouser** {4} — Artifact Creature — Robot 0/0
> This creature enters with two +1/+1 counters on it.
> Whenever this creature attacks, double the number of +1/+1 counters on it.
> When this creature dies, create a number of 1/1 colorless Robot artifact creature tokens equal to the number of +1/+1 counters on this creature.

**P022b** — for `tokens` the engine would bring:
**Invoke the Ancients** {1}{G}{G}{G}{G} — Sorcery
> Create two 4/5 green Spirit creature tokens. For each of them, put your choice of a reach counter, a vigilance counter, or a trample counter on it.

**P022c** — for `death-trigger` the engine would bring:
**Steampath Charger** {1}{R} — Creature — Lizard Warlock 2/1
> Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
> When this creature dies, it deals 1 damage to target player.

**P022d** — for `death-trigger` the engine would bring:
**Enduring Vitality** {1}{G}{G} — Enchantment Creature — Elk Glimmer 3/3
> Vigilance
> Creatures you control have "{T}: Add one mana of any color."
> When Enduring Vitality dies, if it was a creature, return it to the battlefield under its owner's control. It's an enchantment. (It's not a creature.)

---

### C023
**Everflowing Chalice** {0} — Artifact
> Multikicker {2} (You may pay an additional {2} any number of times as you cast this spell.)
> This artifact enters with a charge counter on it for each time it was kicked.
> {T}: Add {C} for each charge counter on this artifact.

The engine says it looks for: `mana-sink`, `proliferate`

**P023a** — for `mana-sink` the engine would bring:
**Foggy Swamp Vinebender** {3}{G} — Creature — Human Plant Ally 4/3
> This creature can't be blocked by creatures with power 2 or less.
> Waterbend {5}: Put a +1/+1 counter on this creature. Activate only during your turn. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

**P023b** — for `mana-sink` the engine would bring:
**Bastion Mastodon** {5} — Artifact Creature — Elephant 4/5
> {W}: This creature gains vigilance until end of turn.

**P023c** — for `proliferate` the engine would bring:
**Wanderer's Strike** {4}{W} — Sorcery
> Exile target creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P023d** — for `proliferate` the engine would bring:
**Unnatural Restoration** {1}{G} — Sorcery
> Return target permanent card from your graveyard to your hand. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C024
**Shabraz, the Skyshark** {3}{W}{U} — Legendary Creature — Shark Bird 3/3
> Partner with Brallin, Skyshark Rider
> Flying
> Whenever you draw a card, put a +1/+1 counter on Shabraz and you gain 1 life.
> {W/U}: Target Human gains flying until end of turn.

The engine says it looks for: `card:Brallin,_Skyshark_Rider`, `tribe-human`, `extra-draw`

**P024a** — for `card:Brallin,_Skyshark_Rider` the engine would bring:
**Brallin, Skyshark Rider** {3}{R} — Legendary Creature — Human Shaman 3/3
> Partner with Shabraz, the Skyshark (When this creature enters, target player may put Shabraz into their hand from their library, then shuffle.)
> Whenever you discard a card, put a +1/+1 counter on Brallin and it deals 1 damage to each opponent.
> {R}: Target Shark gains trample until end of turn.

**P024c** — for `tribe-human` the engine would bring:
**Riddlesmith** {1}{U} — Creature — Human Artificer 2/1
> Whenever you cast an artifact spell, you may draw a card. If you do, discard a card.

**P024d** — for `tribe-human` the engine would bring:
**Moonblade Shinobi** {3}{U} — Creature — Human Ninja 3/2
> Ninjutsu {2}{U} ({2}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, create a 1/1 blue Illusion creature token with flying.

**P024e** — for `extra-draw` the engine would bring:
**Library Larcenist** {2}{U} — Creature — Merfolk Rogue 1/2
> Whenever this creature attacks, draw a card.

**P024f** — for `extra-draw` the engine would bring:
**Dress Down** {1}{U} — Enchantment
> Flash
> When this enchantment enters, draw a card.
> Creatures lose all abilities.
> At the beginning of the end step, sacrifice this enchantment.

---

### C025
**Long River Lurker** {2}{U} — Creature — Frog Scout 2/3
> Ward {1}
> Other Frogs you control have ward {1}.
> When this creature enters, target creature you control can't be blocked this turn. Whenever that creature deals combat damage this turn, you may exile it. If you do, return it to the battlefield under its owner's control.

The engine says it looks for: `etb`, `tribe-frog`, `has:creature+etb`

**P025a** — for `etb` the engine would bring:
**Accomplished Automaton** {7} — Artifact Creature — Construct 5/7
> Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)

**P025b** — for `etb` the engine would bring:
**Benevolent River Spirit** {U}{U} — Creature — Spirit 4/5
> As an additional cost to cast this spell, waterbend {5}. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)
> Flying, ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
> When this creature enters, scry 2.

**P025c** — for `tribe-frog` the engine would bring:
**Littjara Kinseekers** {3}{U} — Creature — Shapeshifter 2/4
> Changeling (This card is every creature type.)
> When this creature enters, if you control three or more creatures that share a creature type, put a +1/+1 counter on this creature, then scry 1.

**P025d** — for `tribe-frog` the engine would bring:
**Omnipresent Impostor** {2} — Basic Creature — Shapeshifter 2/1
> Changeling
> Omnipresent Impostor has all card names.
> As you search your library for one or more cards, you may choose Omnipresent Impostor as one of those cards. (For example, if you search for two land cards, you may find Omnipresent Impostor and a land card.)

**P025e** — for `has:creature+etb` the engine would bring:
**Wall of Runes** {U} — Creature — Wall 0/4
> Defender (This creature can't attack.)
> When this creature enters, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P025f** — for `has:creature+etb` the engine would bring:
**Siren Lookout** {2}{U} — Creature — Siren Pirate 1/2
> Flying
> When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

---

### C026
**Meatsqueak, Hoard Lord** {2}{G} — Legendary Creature — Squirrel 2/3
> Whenever another creature dies, create a Food token. This ability triggers only once each turn. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> For every seven Foods you control, Squirrels you control get +3/+3.

The engine says it looks for: `tokens`, `tribe-squirrel`, `sac-outlet`, `food`

**P026a** — for `tokens` the engine would bring:
**Skittering Invasion** {7} — Kindred Sorcery — Eldrazi
> Create five 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."

**P026b** — for `tokens` the engine would bring:
**Chalk Outline** {3}{G} — Enchantment
> Whenever one or more creature cards leave your graveyard, create a 2/2 white and blue Detective creature token, then investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P026c** — for `food` the engine would bring:
**Bakersbane Duo** {1}{G} — Creature — Squirrel Raccoon 2/2
> When this creature enters, create a Food token.
> Whenever you expend 4, this creature gets +1/+1 until end of turn. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)

**P026d** — for `food` the engine would bring:
**Brandywine Farmer** {2}{G} — Creature — Halfling Peasant 1/1
> When this creature enters or leaves the battlefield, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P026e** — for `sac-outlet` the engine would bring:
**Elvish Skysweeper** {G} — Creature — Elf Warrior 1/1
> {4}{G}, Sacrifice a creature: Destroy target creature with flying.

**P026f** — for `sac-outlet` the engine would bring:
**Golgari Guildmage** {B/G}{B/G} — Creature — Elf Shaman 2/2
> {4}{B}, Sacrifice a creature: Return target creature card from your graveyard to your hand.
> {4}{G}: Put a +1/+1 counter on target creature.

---

### C027
**Dusk Rose Reliquary** {W} — Artifact
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Ward {2}
> When this artifact enters, exile target artifact or creature an opponent controls until this artifact leaves the battlefield.

The engine says it looks for: `tokens`, `death-trigger`, `has:card+treasure|food|clues`, `death-payoff`, `artifact-tokens`

**P027a** — for `death-trigger` the engine would bring:
**Gerrard, Weatherlight Hero** {2}{R}{W} — Legendary Creature — Human Soldier 3/3
> First strike
> When Gerrard dies, exile it and return to the battlefield all artifact and creature cards in your graveyard that were put there from the battlefield this turn.

**P027b** — for `death-trigger` the engine would bring:
**Chancellor Gorkon** {3}{W}{B} — Legendary Creature — Klingon Noble 5/3
> Vigilance
> When Chancellor Gorkon dies, exile up to two target creatures.

**P027c** — for `tokens` the engine would bring:
**Dinosaurs on a Spaceship** {4}{R}{W} — Creature — Dinosaur 7/7
> Vigilance, trample
> Other Dinosaurs you control get +1/+1 and have vigilance and trample.
> Suspend 4—{3}{R}{W}
> Whenever a time counter is removed from this card while it's exiled, create a 2/2 red and white Dinosaur creature token with flying and haste.

**P027d** — for `tokens` the engine would bring:
**Tura Kennerüd, Skyknight** {2}{W}{U}{U} — Legendary Creature — Human Knight 3/3
> Flying
> Whenever you cast an instant or sorcery spell, create a 1/1 white Soldier creature token.

**P027e** — for `artifact-tokens` the engine would bring:
**Of Herbs and Stewed Rabbit** {2}{W} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Put a +1/+1 counter on up to one target creature. Create a Food token.
> II — Draw a card. Create a Food token.
> III — Create a 1/1 white Halfling creature token for each Food you control.

**P027f** — for `artifact-tokens` the engine would bring:
**Tolls of War** {W}{B} — Enchantment
> When this enchantment enters, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a permanent during your turn, create a 1/1 white Ally creature token. This ability triggers only once each turn.

---

### C028
**Oakshade Stalker // Moonlit Ambusher** {2}{G} — Creature — Human Ranger Werewolf // Creature — Werewolf 3/3
> You may cast this spell as though it had flash if you pay {2} more to cast it.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

The engine says it looks for: `day-night`

**P028a** — for `day-night` the engine would bring:
**Avabruck Caretaker // Hollowhenge Huntmaster** {4}{G}{G} — Creature — Human Werewolf // Creature — Werewolf 4/4
> Hexproof
> At the beginning of combat on your turn, put two +1/+1 counters on another target creature you control.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Hexproof
> Other permanents you control have hexproof.
> At the beginning of combat on your turn, put two +1/+1 counters on each creature you control.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P028b** — for `day-night` the engine would bring:
**Bird Admirer // Wing Shredder** {2}{G} — Creature — Human Archer Werewolf // Creature — Werewolf 1/4
> Reach
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Reach
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

---

### C029
**Niv-Mizzet, Ghost Counsel** {2}{W}{W}{B}{B} — Legendary Creature — Spirit Dragon 4/4
> Flying
> Whenever you gain life, you may pay that much life. If you do, draw that many cards.
> {T}: Each opponent loses 1 life and you gain 1 life.

The engine says it looks for: `lifegain`, `fixing`

**P029a** — for `lifegain` the engine would bring:
**Child of Night** {1}{B} — Creature — Vampire 2/1
> Lifelink

**P029b** — for `lifegain` the engine would bring:
**Pizza Face, Gastromancer** {3}{B}{G} — Legendary Artifact Creature — Food Mutant 2/4
> When Pizza Face enters, create a Food token.
> Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, put three +1/+1 counters on up to one other target artifact or creature. If it isn't a creature, it becomes a 0/0 Mutant creature in addition to its other types.
> {10}, {T}, Sacrifice Pizza Face: You gain 15 life.

**P029c** — for `fixing` the engine would bring:
**Mimic** {2} — Artifact — Treasure
> {T}, Sacrifice this artifact: Add one mana of any color.
> {2}: This artifact becomes a Shapeshifter artifact creature with base power and toughness 3/3 until end of turn.

**P029d** — for `fixing` the engine would bring:
**Currency Converter** {1} — Artifact
> Whenever you discard a card, you may exile that card from your graveyard.
> {2}, {T}: Draw a card, then discard a card.
> {T}: Put a card exiled with this artifact into its owner's graveyard. If it's a land card, create a Treasure token. If it's a nonland card, create a 2/2 black Rogue creature token.

---

### C030
**Sky Scourer** {1}{B} — Creature — Eldrazi Drone 1/2
> Devoid (This card has no color.)
> Flying
> Whenever you cast a colorless spell, this creature gets +1/+0 until end of turn.

The engine says it looks for: `colorless`

**P030a** — for `colorless` the engine would bring:
**Kozilek's Shrieker** {2}{B} — Creature — Eldrazi Drone 3/2
> Devoid (This card has no color.)
> {C}: This creature gets +1/+0 and gains menace until end of turn. (It can't be blocked except by two or more creatures. {C} represents colorless mana.)

**P030b** — for `colorless` the engine would bring:
**Seer's Lantern** {3} — Artifact
> {T}: Add {C}.
> {2}, {T}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

---

### C031
**Ulvenwald Bear** {2}{G} — Creature — Bear 2/2
> Morbid — When this creature enters, if a creature died this turn, put two +1/+1 counters on target creature.

The engine says it looks for: `sac-outlet`, `kill`

**P031a** — for `kill` the engine would bring:
**Colossal Collision** {3}{G} — Sorcery
> Put a +1/+1 counter on target creature you control. Then that creature deals damage equal to its power to target creature an opponent controls.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P031b** — for `kill` the engine would bring:
**Ayula, Queen Among Bears** {1}{G} — Legendary Creature — Bear 2/2
> Whenever another Bear you control enters, choose one —
> • Put two +1/+1 counters on target Bear.
> • Target Bear you control fights target creature you don't control.

**P031c** — for `sac-outlet` the engine would bring:
**Wall of Mulch** {1}{G} — Creature — Wall 0/4
> Defender (This creature can't attack.)
> {G}, Sacrifice a Wall: Draw a card.

**P031d** — for `sac-outlet` the engine would bring:
**Blasting Station** {3} — Artifact
> {T}, Sacrifice a creature: This artifact deals 1 damage to any target.
> Whenever a creature enters, you may untap this artifact.

---

### C032
**The Last Ride** {B} — Legendary Artifact — Vehicle 13/13
> The Last Ride gets -X/-X, where X is your life total.
> {2}{B}, Pay 2 life: Draw a card.
> Crew 2

The engine says it looks for: `pays-life`

**P032a** — for `pays-life` the engine would bring:
**Grimclaw Bats** {1}{B} — Creature — Bat 1/1
> Flying
> {B}, Pay 1 life: This creature gets +1/+1 until end of turn.

**P032b** — for `pays-life` the engine would bring:
**Killing Wave** {X}{B} — Sorcery
> For each creature, its controller sacrifices it unless they pay X life.

---

### C033
**Too Evil to Stay Dead** {2}{B} — Sorcery
> Teamwork 4 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 4 or more.)
> Choose target creature card in your graveyard with mana value 4 or less. If this spell was cast using teamwork, instead choose target creature card in your graveyard. Return the chosen card to the battlefield.

The engine says it looks for: `graveyard`, `discard`, `mill`, `has:creature+mv<=4`

**P033a** — for `has:creature+mv<=4` the engine would bring:
**Rakdos Cackler** {B/R} — Creature — Devil 1/1
> Unleash (You may have this creature enter with a +1/+1 counter on it. It can't block as long as it has a +1/+1 counter on it.)

**P033b** — for `has:creature+mv<=4` the engine would bring:
**Hunted Bonebrute** {2}{B} — Creature — Skeleton Beast 6/2
> Menace
> When this creature enters, target opponent creates two 1/1 white Dog creature tokens.
> When this creature dies, each opponent loses 3 life.
> Disguise {1}{B}

**P033c** — for `mill` the engine would bring:
**Wondrous Crucible** {7} — Artifact
> Permanents you control have ward {2}.
> At the beginning of your end step, mill two cards, then exile a nonland card at random from your graveyard. Copy it. You may cast the copy without paying its mana cost. (A copy of a permanent spell becomes a token.)

**P033d** — for `mill` the engine would bring:
**Tribune of Rot** {1}{B/G}{B/G} — Creature — Elf Shaman 3/3
> Whenever this creature attacks, mill two cards. For each creature card milled this way, create a 1/1 green Saproling creature token.

**P033e** — for `graveyard` the engine would bring:
**Summon Undead** {4}{B} — Sorcery
> You may mill three cards. Then return a creature card from your graveyard to the battlefield. (To mill a card, put the top card of your library into your graveyard.)

**P033f** — for `graveyard` the engine would bring:
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

---

### C034
**Predator Dragon** {3}{R}{R}{R} — Creature — Dragon 4/4
> Flying, haste
> Devour 2 (As this creature enters, you may sacrifice any number of creatures. It enters with twice that many +1/+1 counters on it.)

The engine says it looks for: `tokens`

**P034a** — for `tokens` the engine would bring:
**Mad Ratter** {3}{R} — Creature — Goblin 1/2
> Whenever you draw your second card each turn, create two 1/1 black Rat creature tokens.

**P034b** — for `tokens` the engine would bring:
**Fearless Liberator** {1}{R} — Creature — Dwarf Berserker 2/1
> Boast — {2}{R}: Create a 2/1 red Dwarf Berserker creature token. (Activate only if this creature attacked this turn and only once each turn.)

---

### C035
**Tragic Trajectory** {B} — Sorcery
> Target creature gets -2/-2 until end of turn.
> Void — That creature gets -10/-10 until end of turn instead if a nonland permanent left the battlefield this turn or a spell was warped this turn.

The engine says it looks for: `sac-outlet`, `has:card+sac-outlet|blink|kill|artifact-tokens`

**P035a** — for `sac-outlet` the engine would bring:
**Whisper, Blood Liturgist** {3}{B} — Legendary Creature — Human Cleric 2/2
> {T}, Sacrifice two creatures: Return target creature card from your graveyard to the battlefield.

**P035b** — for `sac-outlet` the engine would bring:
**Defiant Salvager** {2}{B} — Creature — Aetherborn Artificer 2/2
> Sacrifice an artifact or creature: Put a +1/+1 counter on this creature. Activate only as a sorcery.

**P035c** — for `has:card+sac-outlet|blink|kill|artifact-tokens` the engine would bring:
**Varolz, the Scar-Striped** {1}{B}{G} — Legendary Creature — Troll Warrior 2/2
> Each creature card in your graveyard has scavenge. The scavenge cost is equal to its mana cost. (Exile a creature card from your graveyard and pay its mana cost: Put a number of +1/+1 counters equal to that card's power on target creature. Scavenge only as a sorcery.)
> Sacrifice another creature: Regenerate Varolz.

**P035d** — for `has:card+sac-outlet|blink|kill|artifact-tokens` the engine would bring:
**Luck Bobblehead** {3} — Artifact — Bobblehead
> {T}: Add one mana of any color.
> {1}, {T}: Roll X six-sided dice, where X is the number of Bobbleheads you control. Create a tapped Treasure token for each even result. If you rolled 6 exactly seven times, you win the game.

---

### C036
**Vorinclex, Voice of Hunger** {6}{G}{G} — Legendary Creature — Phyrexian Praetor 7/6
> Trample
> Whenever you tap a land for mana, add one mana of any type that land produced.
> Whenever an opponent taps a land for mana, that land doesn't untap during its controller's next untap step.

The engine says it looks for: `mana-sink`

**P036a** — for `mana-sink` the engine would bring:
**Gruul Guildmage** {R/G}{R/G} — Creature — Human Shaman 2/2
> ({R/G} can be paid with either {R} or {G}.)
> {3}{R}, Sacrifice a land: This creature deals 2 damage to target player or planeswalker.
> {3}{G}: Target creature gets +2/+2 until end of turn.

**P036b** — for `mana-sink` the engine would bring:
**Give // Take** {2}{G} // {2}{U} — Sorcery // Sorcery
> Put three +1/+1 counters on target creature.
> Fuse (You may cast one or both halves of this card from your hand.) // Remove all +1/+1 counters from target creature you control. Draw that many cards.
> Fuse (You may cast one or both halves of this card from your hand.)

---

### C037
**Frilled Cave-Wurm** {3}{U} — Creature — Salamander Wurm 2/5
> Descend 4 — This creature gets +2/+0 as long as there are four or more permanent cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P037a** — for `graveyard` the engine would bring:
**Merfolk Secretkeeper // Venture Deeper** {U} // {U} — Creature — Merfolk Wizard // Sorcery — Adventure 0/4
>  // Target player mills four cards. (Then exile this card. You may cast the creature later from exile.)

**P037b** — for `graveyard` the engine would bring:
**Armored Skaab** {2}{U} — Creature — Zombie Warrior 1/4
> When this creature enters, mill four cards.

**P037c** — for `mill` the engine would bring:
**The Fifteenth Doctor** {2}{U}{R} — Legendary Creature — Time Lord Doctor 3/3
> Whenever The Fifteenth Doctor enters or attacks, mill three cards. You may put an artifact card with mana value 2 or 3 from among them into your hand.
> The first nonartifact spell you cast each turn has improvise. (Your artifacts can help cast that spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)

**P037d** — for `mill` the engine would bring:
**Grizzled Angler // Grisly Anglerfish** {2}{U} — Creature — Human // Creature — Eldrazi Fish 2/3
> {T}: Mill two cards. Then if there is a colorless creature card in your graveyard, transform this creature. (To mill two cards, put the top two cards of your library into your graveyard.) // {6}: Creatures your opponents control attack this turn if able.

**P037e** — for `discard` the engine would bring:
**Muse Seeker** {1}{U} — Creature — Elf Wizard 1/2
> Opus — Whenever you cast an instant or sorcery spell, draw a card. Then discard a card unless five or more mana was spent to cast that spell.

**P037f** — for `discard` the engine would bring:
**Kang, Temporal Tyrant** {2}{U}{B} — Legendary Creature — Human Villain 3/4
> Whenever Kang attacks, he connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> Whenever you draw your second card each turn, each opponent loses 1 life and you gain 1 life.

---

### C038
**Brindle Shoat** {1}{G} — Creature — Boar 1/1
> When this creature dies, create a 3/3 green Boar creature token.

The engine says it looks for: `sac-outlet`

**P038a** — for `sac-outlet` the engine would bring:
**Varolz, the Scar-Striped** {1}{B}{G} — Legendary Creature — Troll Warrior 2/2
> Each creature card in your graveyard has scavenge. The scavenge cost is equal to its mana cost. (Exile a creature card from your graveyard and pay its mana cost: Put a number of +1/+1 counters equal to that card's power on target creature. Scavenge only as a sorcery.)
> Sacrifice another creature: Regenerate Varolz.

**P038b** — for `sac-outlet` the engine would bring:
**Ravenous Amulet** {2} — Artifact
> {1}, {T}, Sacrifice a creature: Draw a card and put a soul counter on this artifact. Activate only as a sorcery.
> {4}, {T}, Sacrifice this artifact: Each opponent loses life equal to the number of soul counters on this artifact.

---

### C039
**Titanbones, Towering Heart** {3}{G} — Legendary Creature — Skeleton Druid 4/3
> Reach
> Whenever you gain life, put two +1/+1 counters on Titanbones.
> When you discard this card, you gain 3 life.

The engine says it looks for: `lifegain`, `discard`

**P039a** — for `lifegain` the engine would bring:
**Primeval Spawn** {5}{W}{U}{B}{R}{G} — Creature — Avatar 10/10
> If this creature would enter and it wasn't cast or no mana was spent to cast it, exile it instead.
> Vigilance, trample, lifelink
> When this creature leaves the battlefield, exile the top ten cards of your library. You may cast any number of spells with total mana value 10 or less from among them without paying their mana costs.

**P039b** — for `lifegain` the engine would bring:
**The Binding of the Titans** {1}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Each player mills three cards.
> II — Exile up to two target cards from graveyards. For each creature card exiled this way, you gain 1 life.
> III — Return target creature or land card from your graveyard to your hand.

**P039c** — for `discard` the engine would bring:
**Mindless Automaton** {4} — Artifact Creature — Construct 0/0
> This creature enters with two +1/+1 counters on it.
> {1}, Discard a card: Put a +1/+1 counter on this creature.
> Remove two +1/+1 counters from this creature: Draw a card.

**P039d** — for `discard` the engine would bring:
**Peer Past the Veil** {2}{R}{G} — Instant
> Discard your hand. Then draw X cards, where X is the number of card types among cards in your graveyard.

---

### C040
**Hell's Caretaker** {3}{B} — Creature — Horror 1/1
> {T}, Sacrifice a creature: Return target creature card from your graveyard to the battlefield. Activate only during your upkeep.

The engine says it looks for: `graveyard`, `etb`, `death-trigger`, `tokens`, `mill`, `sacrifice-fodder`, `death-payoff`, `has:creature+mv>=5`

**P040a** — for `graveyard` the engine would bring:
**Death in Heaven** {3}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I, II — Target player mills two cards, then exiles their graveyard.
> III — Put all creature cards exiled with this enchantment onto the battlefield face down under your control. They're 2/2 Cyberman artifact creatures.

**P040b** — for `graveyard` the engine would bring:
**Shambling Shell** {1}{B}{G} — Creature — Plant Zombie 3/1
> Sacrifice this creature: Put a +1/+1 counter on target creature.
> Dredge 3 (If you would draw a card, you may mill three cards instead. If you do, return this card from your graveyard to your hand.)

**P040c** — for `death-trigger` the engine would bring:
**Core Prowler** {4} — Artifact Creature — Phyrexian Horror 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P040d** — for `death-trigger` the engine would bring:
**Wriggling Grub** {1}{B} — Creature — Worm 1/1
> When this creature dies, create two 1/1 black and green Worm creature tokens.

**P040e** — for `sacrifice-fodder` the engine would bring:
**Grixis Slavedriver** {5}{B} — Creature — Zombie Giant 4/4
> When this creature leaves the battlefield, create a 2/2 black Zombie creature token.
> Unearth {3}{B} ({3}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P040f** — for `sacrifice-fodder` the engine would bring:
**Stoic Grove-Guide** {4}{B/G} — Creature — Elf Druid 5/4
> {1}{B/G}, Exile this card from your graveyard: Create a 2/2 black and green Elf creature token. Activate only as a sorcery.

---

### C041
**Shadow of the Enemy** {3}{B}{B}{B} — Sorcery
> Exile all creature cards from target player's graveyard. You may cast spells from among those cards for as long as they remain exiled, and mana of any type can be spent to cast them.

The engine says it looks for: `opp-mill`

**P041a** — for `opp-mill` the engine would bring:
**King Narfi's Betrayal** {1}{U}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Each player mills four cards. Then you may exile a creature or planeswalker card from each graveyard.
> II, III — Until end of turn, you may cast spells from among cards exiled with this Saga, and you may spend mana as though it were mana of any color to cast those spells.

**P041b** — for `opp-mill` the engine would bring:
**Hama, the Bloodbender** {2}{U/B}{U/B}{U/B} — Legendary Creature — Human Warlock 3/3
> When Hama enters, target opponent mills three cards. Exile up to one noncreature, nonland card from that player's graveyard. For as long as you control Hama, you may cast the exiled card during your turn by waterbending {X} rather than paying its mana cost, where X is its mana value. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

---

### C042
**Dawnhart Geist** {1}{W} — Creature — Spirit Warlock 1/3
> Whenever you cast an enchantment spell, you gain 2 life.

The engine says it looks for: `enchantments`

**P042a** — for `enchantments` the engine would bring:
**Twinblade Blessing** {1}{W}{W} — Enchantment — Aura
> Flash (You may cast this spell any time you could cast an instant.)
> Enchant creature
> Enchanted creature has double strike. (It deals both first-strike and regular combat damage.)

**P042b** — for `enchantments` the engine would bring:
**Harvestguard Alseids** {2}{W} — Enchantment Creature — Nymph 2/3
> Constellation — Whenever this creature or another enchantment you control enters, prevent all damage that would be dealt to target creature this turn.

---

### C043
**Blackbloom Rogue // Blackbloom Bog** {2}{B} — Creature — Human Rogue // Land 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> This creature gets +3/+0 as long as an opponent has eight or more cards in their graveyard. // This land enters tapped.
> {T}: Add {B}.

The engine says it looks for: `opp-mill`

**P043a** — for `opp-mill` the engine would bring:
**Sibsig Host** {4}{B} — Creature — Zombie 2/6
> When this creature enters, each player mills three cards.

**P043b** — for `opp-mill` the engine would bring:
**Thieves' Guild Enforcer** {B} — Creature — Human Rogue 1/1
> Flash
> Whenever this creature or another Rogue you control enters, each opponent mills two cards.
> As long as an opponent has eight or more cards in their graveyard, this creature gets +2/+1 and has deathtouch.

---

### C044
**Ezzaroot Channeler** {5}{G} — Creature — Treefolk Druid 4/6
> Reach
> Creature spells you cast cost {X} less to cast, where X is the amount of life you gained this turn.
> {T}: You gain 2 life.

The engine says it looks for: `lifegain`

**P044a** — for `lifegain` the engine would bring:
**Apothecary Stomper** {4}{G}{G} — Creature — Elephant 4/4
> Vigilance (Attacking doesn't cause this creature to tap.)
> When this creature enters, choose one —
> • Put two +1/+1 counters on target creature you control.
> • You gain 4 life.

**P044b** — for `lifegain` the engine would bring:
**Fungal Plots** {1}{G} — Enchantment
> {1}{G}, Exile a creature card from your graveyard: Create a 1/1 green Saproling creature token.
> Sacrifice two Saprolings: You gain 2 life and draw a card.

---

### C045
**Syndicate Infiltrator** {2}{U}{B} — Creature — Vampire Wizard 3/3
> Flying
> As long as there are five or more mana values among cards in your graveyard, this creature gets +2/+2.

The engine says it looks for: `graveyard`, `mill`

**P045a** — for `graveyard` the engine would bring:
**Starlit Soothsayer** {2}{B} — Creature — Bat Cleric 2/2
> Flying
> At the beginning of your end step, if you gained or lost life this turn, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P045b** — for `graveyard` the engine would bring:
**Sinuous Striker** {2}{U} — Creature — Snake Warrior 2/2
> {U}: This creature gets +1/-1 until end of turn.
> Eternalize—{3}{U}{U}, Discard a card. ({3}{U}{U}, Discard a card, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Snake Warrior with no mana cost. Eternalize only as a sorcery.)

**P045c** — for `mill` the engine would bring:
**Carrion Grub** {3}{B} — Creature — Insect 0/5
> This creature gets +X/+0, where X is the greatest power among creature cards in your graveyard.
> When this creature enters, mill four cards. (Put the top four cards of your library into your graveyard.)

**P045d** — for `mill` the engine would bring:
**Psychic Drain** {X}{U}{B} — Sorcery
> Target player mills X cards and you gain X life.

---

### C046
**The Spot's Portal** {2}{B} — Instant
> Put target creature on the bottom of its owner's library. You lose 2 life unless you control a Villain.

The engine says it looks for: `tribe-villain`

**P046a** — for `tribe-villain` the engine would bring:
**Moonglove Changeling** {2}{B} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> {B}: This creature gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy that creature.)

**P046b** — for `tribe-villain` the engine would bring:
**Green Goblin, Nemesis** {2}{B}{R} — Legendary Creature — Goblin Human Villain 3/3
> Flying
> Whenever you discard a nonland card, put a +1/+1 counter on target Goblin you control.
> Whenever you discard a land card, create a tapped Treasure token.

---

### C047
**Bob, Reluctant HYDRA Agent** {1}{B} — Legendary Creature — Human Coward Villain 2/2
> Whenever Bob attacks alone, return him to his owner's hand. If you do, each opponent loses 2 life and you gain 2 life.

The engine says it looks for: `attacks-alone`

**P047a** — for `attacks-alone` the engine would bring:
**Black Widow, Double Agent** {1}{W}{B} — Legendary Creature — Human Hero Villain 3/2
> Deathtouch
> Whenever a creature you control attacks alone, it gains first strike and menace until end of turn. (It can't be blocked except by two or more creatures.)

**P047b** — for `attacks-alone` the engine would bring:
**Knight of Infamy** {1}{B} — Creature — Human Knight 2/1
> Protection from white (This creature can't be blocked, targeted, dealt damage, or enchanted by anything white.)
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)

---

### C048
**Kefka, Court Mage // Kefka, Ruler of Ruin** {2}{U}{B}{R} — Legendary Creature — Human Wizard // Legendary Creature — Avatar Wizard 4/5
> Whenever Kefka enters or attacks, each player discards a card. Then you draw a card for each card type among cards discarded this way.
> {8}: Each opponent sacrifices a permanent of their choice. Transform Kefka. Activate only as a sorcery. // Flying
> Whenever an opponent loses life during your turn, you draw that many cards.

The engine says it looks for: `drain`, `graveyard-ability`, `fixing`

**P048a** — for `drain` the engine would bring:
**Zhur-Taa Druid** {R}{G} — Creature — Human Druid 1/1
> {T}: Add {G}.
> Whenever you tap this creature for mana, it deals 1 damage to each opponent.

**P048b** — for `drain` the engine would bring:
**Porcuparrot** {3}{R} — Creature — Bird Beast 3/4
> Mutate {2}{R} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
> {T}: This creature deals X damage to any target, where X is the number of times this creature has mutated.

**P048c** — for `fixing` the engine would bring:
**Shardless Outlander** {7} — Artifact Creature — Construct Scout 6/5
> Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P048d** — for `fixing` the engine would bring:
**Solemn Simulacrum** {4} — Artifact Creature — Golem 2/2
> When this creature enters, you may search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.
> When this creature dies, you may draw a card.

**P048e** — for `graveyard-ability` the engine would bring:
**Expendable Lackey** {U} — Creature — Human Citizen 1/1
> {1}{U}, Exile this card from your graveyard: Create a 1/1 blue Fish creature token with "This token can't be blocked." Activate only as a sorcery.

**P048f** — for `graveyard-ability` the engine would bring:
**Rite of the Moth** {1}{W}{B}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)
> Flashback {3}{W}{W}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C049
**Izoni, Thousand-Eyed** {2}{B}{B}{G}{G} — Legendary Creature — Elf Shaman 2/3
> Undergrowth — When Izoni enters, create a 1/1 black and green Insect creature token for each creature card in your graveyard.
> {B}{G}, Sacrifice another creature: You gain 1 life and draw a card.

The engine says it looks for: `graveyard`, `death-trigger`, `tokens`, `mill`, `discard`, `sac-outlet`, `sacrifice-fodder`, `death-payoff`, `fixing`

**P049a** — for `death-trigger` the engine would bring:
**Gravpack Monoist** {2}{B} — Creature — Human Scout 2/1
> Flying
> When this creature dies, create a tapped 2/2 colorless Robot artifact creature token.

**P049b** — for `death-trigger` the engine would bring:
**Lifeblood Hydra** {X}{G}{G}{G} — Creature — Hydra 0/0
> Trample
> This creature enters with X +1/+1 counters on it.
> When this creature dies, you gain life and draw cards equal to its power.

**P049c** — for `fixing` the engine would bring:
**Jewel-Eyed Cobra** {2}{G} — Creature — Snake 3/1
> Deathtouch
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P049d** — for `fixing` the engine would bring:
**Goblin Clearcutter** {3}{R} — Creature — Goblin 3/3
> {T}, Sacrifice a Forest: Add three mana in any combination of {R} and/or {G}.

**P049e** — for `sacrifice-fodder` the engine would bring:
**Overgrown Armasaur** {3}{G}{G} — Creature — Dinosaur 4/4
> Enrage — Whenever this creature is dealt damage, create a 1/1 green Saproling creature token.

**P049f** — for `sacrifice-fodder` the engine would bring:
**The Astonishing Ant-Man** {G}{U} — Legendary Creature — Human Scientist Hero 1/1
> Whenever you draw a card, put a +1/+1 counter on The Astonishing Ant-Man.
> {2}{G}, {T}, Remove any number of +1/+1 counters from The Astonishing Ant-Man: Create that many 1/1 green Insect creature tokens.

---

### C050
**Piper Wright, Publick Reporter** {1}{U} — Legendary Creature — Human Detective 1/2
> Whenever Piper Wright deals combat damage to a player, investigate that many times. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a Clue, put a +1/+1 counter on target creature you control.

The engine says it looks for: `evasion-granting`, `clues`

**P050a** — for `clues` the engine would bring:
**Magnifying Glass** {3} — Artifact
> {T}: Add {C}.
> {4}, {T}: Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P050b** — for `clues` the engine would bring:
**Cold Case Cracker** {3}{U} — Creature — Spirit Detective 3/3
> Flying
> When this creature dies, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P050c** — for `evasion-granting` the engine would bring:
**New Prahv Guildmage** {W}{U} — Creature — Human Wizard 2/2
> {W}{U}: Target creature gains flying until end of turn.
> {3}{W}{U}: Detain target nonland permanent an opponent controls. (Until your next turn, that permanent can't attack or block and its activated abilities can't be activated.)

**P050d** — for `evasion-granting` the engine would bring:
**Evie Frye** {1}{U} — Legendary Creature — Human Assassin 2/1
> Partner with Jacob Frye (When this creature enters, target player may put Jacob into their hand from their library, then shuffle.)
> {1}, {T}: Draw a card, then discard a card. When you discard a creature card this way, target creature you control can't be blocked this turn.

---

### C051
**Risen Riptide** {2}{U} — Creature — Elemental 0/5
> Whenever you cast a kicked spell, this creature has base power and toughness 5/5 until end of turn.

The engine says it looks for: `kicker`

**P051a** — for `kicker` the engine would bring:
**Phyrexian Espionage** {2}{U} — Sorcery
> Kicker {1}{B} (You may pay an additional {1}{B} as you cast this spell.)
> Draw two cards. If this spell was kicked, each opponent discards a card.

**P051b** — for `kicker` the engine would bring:
**Tempest Owl** {1}{U} — Creature — Bird 1/2
> Kicker {4}{U} (You may pay an additional {4}{U} as you cast this spell.)
> Flying
> When this creature enters, if it was kicked, tap up to three target permanents.

---

### C052
**Dimensional Infiltrator** {1}{U} — Creature — Eldrazi 2/1
> Devoid (This card has no color.)
> Flash
> Flying
> {1}{C}: Target opponent exiles the top card of their library. If it's a land card, you may return this creature to its owner's hand. ({C} represents colorless mana.)

The engine says it looks for: `colorless-mana`

**P052a** — for `colorless-mana` the engine would bring:
**Spawnsire of Ulamog** {10} — Creature — Eldrazi 7/11
> Annihilator 1 (Whenever this creature attacks, defending player sacrifices a permanent of their choice.)
> {4}: Create two 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."
> {20}: Cast any number of Eldrazi spells from among cards you own outside the game without paying their mana costs.

**P052b** — for `colorless-mana` the engine would bring:
**Hierophant's Chalice** {3} — Artifact
> When this artifact enters, target opponent loses 1 life and you gain 1 life.
> {T}: Add {C}.

---

### C053
**Haunted Library** {1}{W} — Enchantment
> Whenever a creature an opponent controls dies, you may pay {1}. If you do, create a 1/1 white Spirit creature token with flying.

The engine says it looks for: `kill`

**P053a** — for `kill` the engine would bring:
**Summon: Primal Garuda** {3}{W} — Enchantment Creature — Saga Harpy 3/3
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Aerial Blast — This creature deals 4 damage to target tapped creature an opponent controls.
> II, III — Slipstream — Another target creature you control gets +1/+0 and gains flying until end of turn.
> Flying

**P053b** — for `kill` the engine would bring:
**Thorin's Last Stand** {2}{W}{W} — Instant
> Choose one —
> • Creatures you control get +2/+1 until end of turn.
> • Destroy target artifact or enchantment. You gain 2 life.

---

### C054
**Stern Mentor** {3}{U} — Creature — Human Wizard 2/2
> Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
> As long as this creature is paired with another creature, each of those creatures has "{T}: Target player mills two cards."

The engine says it looks for: `opp-mill`, `graveyard-ability`

**P054a** — for `opp-mill` the engine would bring:
**Pilfered Plans** {1}{U}{B} — Sorcery
> Target player mills two cards. Draw two cards.

**P054b** — for `opp-mill` the engine would bring:
**Screaming Swarm** {5}{U} — Creature — Bird Horror 4/4
> Flying
> Whenever you attack with one or more creatures, target player mills that many cards. (To mill a card, a player puts the top card of their library into their graveyard.)
> {2}{U}: Put this card from your graveyard into your library second from the top.

**P054c** — for `graveyard-ability` the engine would bring:
**Morbius the Living Vampire** {2}{U}{B} — Legendary Creature — Vampire Scientist Villain 3/1
> Flying, vigilance, lifelink
> {U}{B}, Exile this card from your graveyard: Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

**P054d** — for `graveyard-ability` the engine would bring:
**Expendable Lackey** {U} — Creature — Human Citizen 1/1
> {1}{U}, Exile this card from your graveyard: Create a 1/1 blue Fish creature token with "This token can't be blocked." Activate only as a sorcery.

---

### C055
**Spectacular Skywhale** {2}{U}{R} — Creature — Elemental Whale 1/4
> Flying
> Opus — Whenever you cast an instant or sorcery spell, this creature gets +3/+0 until end of turn. If five or more mana was spent to cast that spell, put three +1/+1 counters on this creature instead.

The engine says it looks for: `spells`

**P055a** — for `spells` the engine would bring:
**Wrap in Flames** {3}{R} — Sorcery
> Wrap in Flames deals 1 damage to each of up to three target creatures. Those creatures can't block this turn.

**P055b** — for `spells` the engine would bring:
**Reforge the Soul** {3}{R}{R} — Sorcery
> Each player discards their hand, then draws seven cards.
> Miracle {1}{R} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

---

### C056
**Eventide's Shadow** {4}{B} — Sorcery
> Remove any number of counters from among permanents on the battlefield. You draw cards and lose life equal to the number of counters removed this way.

The engine says it looks for: `counters`

**P056a** — for `counters` the engine would bring:
**Pizza Face, Gastromancer** {3}{B}{G} — Legendary Artifact Creature — Food Mutant 2/4
> When Pizza Face enters, create a Food token.
> Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, put three +1/+1 counters on up to one other target artifact or creature. If it isn't a creature, it becomes a 0/0 Mutant creature in addition to its other types.
> {10}, {T}, Sacrifice Pizza Face: You gain 15 life.

**P056b** — for `counters` the engine would bring:
**Slith Bloodletter** {B}{B} — Creature — Slith 1/1
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.
> {1}{B}: Regenerate this creature.

---

### C057
**Towering Titan** {4}{G}{G} — Creature — Giant 0/0
> This creature enters with X +1/+1 counters on it, where X is the total toughness of other creatures you control.
> Sacrifice a creature with defender: All creatures gain trample until end of turn.

The engine says it looks for: `death-trigger`, `tokens`, `high-toughness`, `defender`, `sacrifice-fodder`, `death-payoff`

**P057a** — for `death-trigger` the engine would bring:
**Liege of the Hollows** {2}{G}{G} — Creature — Spirit 3/4
> When this creature dies, each player may pay any amount of mana. Then each player creates a number of 1/1 green Squirrel creature tokens equal to the amount of mana they paid this way.

**P057b** — for `death-trigger` the engine would bring:
**Protean Hulk** {5}{G}{G} — Creature — Beast 6/6
> When this creature dies, search your library for any number of creature cards with total mana value 6 or less, put them onto the battlefield, then shuffle.

**P057c** — for `tokens` the engine would bring:
**Basking Broodscale** {1}{G} — Creature — Eldrazi Lizard 2/2
> Devoid (This card has no color.)
> {1}{G}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
> Whenever one or more +1/+1 counters are put on this creature, you may create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

**P057d** — for `tokens` the engine would bring:
**Careful Cultivation** {2}{G} — Enchantment — Aura
> Enchant artifact or creature
> As long as enchanted permanent is a creature, it gets +1/+3 and has reach and "{T}: Add {G}{G}."
> Channel — {1}{G}, Discard this card: Create a 1/1 green Human Monk creature token with "{T}: Add {G}."

**P057e** — for `defender` the engine would bring:
**Sparring Dummy** {1}{G} — Artifact Creature — Scarecrow 1/3
> Defender
> {T}: Mill a card. You may put a land card milled this way into your hand. You gain 2 life if a Lesson card is milled this way. (To mill a card, put the top card of your library into your graveyard.)

**P057f** — for `defender` the engine would bring:
**Wall of Junk** {2} — Artifact Creature — Wall 0/7
> Defender (This creature can't attack.)
> When this creature blocks, return it to its owner's hand at end of combat. (Return it only if it's on the battlefield.)

---

### C058
**Insidious Roots** {B}{G} — Enchantment
> Creature tokens you control have "{T}: Add one mana of any color."
> Whenever one or more creature cards leave your graveyard, create a 0/1 green Plant creature token, then put a +1/+1 counter on each Plant you control.

The engine says it looks for: `tokens`, `reanimation`, `recursion`, `graveyard-exile`, `graveyard-ability`, `has:creature+graveyard-ability`

**P058a** — for `recursion` the engine would bring:
**Live or Die** {3}{B}{B} — Instant
> Choose one —
> • Return target creature card from your graveyard to the battlefield.
> • Destroy target creature.

**P058b** — for `recursion` the engine would bring:
**Kami of Empty Graves** {3}{B} — Creature — Spirit 4/1
> Soulshift 3 (When this creature dies, you may return target Spirit card with mana value 3 or less from your graveyard to your hand.)

**P058c** — for `graveyard-ability` the engine would bring:
**Bestial Incursion** {3}{G} — Sorcery
> Create a 4/4 green Beast creature token with trample.
> Flashback {5}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P058d** — for `graveyard-ability` the engine would bring:
**Merchant of Many Hats** {1}{B} — Creature — Human Peasant Ally 2/2
> {2}{B}: Return this card from your graveyard to your hand.

**P058e** — for `graveyard-exile` the engine would bring:
**Murderous Cut** {4}{B} — Instant
> Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
> Destroy target creature.

**P058f** — for `graveyard-exile` the engine would bring:
**Ongoing Investigation** {1}{U} — Enchantment
> Whenever one or more creatures you control deal combat damage to a player, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> {1}{G}, Exile a creature card from your graveyard: Investigate. You gain 2 life.

---

### C059
**Sentinel of the Pearl Trident** {4}{U} — Creature — Merfolk Soldier 3/3
> Flash
> When this creature enters, you may exile target historic permanent you control. If you do, return that card to the battlefield under its owner's control at the beginning of the next end step. (Artifacts, legendaries, and Sagas are historic.)

The engine says it looks for: `has:artifact|legendary|saga+etb`

**P059a** — for `has:artifact|legendary|saga+etb` the engine would bring:
**Thought Prison** {5} — Artifact
> Imprint — When this artifact enters, you may have target player reveal their hand. If you do, choose a nonland card from it and exile that card.
> Whenever a player casts a spell that shares a color or mana value with the exiled card, this artifact deals 2 damage to that player.

**P059b** — for `has:artifact|legendary|saga+etb` the engine would bring:
**Toluz, Clever Conductor** {W/U}{U}{U/B} — Legendary Creature — Human Rogue 3/1
> When Toluz enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
> Whenever you discard one or more cards, exile them from your graveyard.
> When Toluz dies, put the cards exiled with it into their owner's hand.

---

### C060
**Stormclaw Rager** {1}{B}{R} — Creature — Ogre Warrior 2/2
> {1}, Sacrifice another creature or artifact: Put a +1/+1 counter on this creature and draw a card. Activate only as a sorcery.

The engine says it looks for: `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`, `artifact-tokens`

**P060a** — for `sacrifice-fodder` the engine would bring:
**Mudbutton Cursetosser** {B} — Creature — Goblin Warlock 2/1
> As an additional cost to cast this spell, behold a Goblin or pay {2}. (To behold a Goblin, choose a Goblin you control or reveal a Goblin card from your hand.)
> This creature can't block.
> When this creature dies, destroy target creature an opponent controls with power 2 or less.

**P060b** — for `sacrifice-fodder` the engine would bring:
**Goblin Gathering** {2}{R} — Sorcery
> Create a number of 1/1 red Goblin creature tokens equal to two plus the number of cards named Goblin Gathering in your graveyard.

**P060c** — for `death-payoff` the engine would bring:
**Lightless Evangel** {1}{B} — Creature — Vampire Cleric 2/2
> Whenever you sacrifice another creature or artifact, put a +1/+1 counter on this creature.

**P060d** — for `death-payoff` the engine would bring:
**Sanguinary Priest** {3}{B} — Creature — Astartes Cleric 2/4
> Lifelink
> Blood Chalice — Whenever another creature you control dies, this creature deals 1 damage to any target.

**P060e** — for `death-trigger` the engine would bring:
**Gurgling Anointer** {2}{B} — Creature — Phyrexian Horror 1/3
> Flying
> Whenever you draw your second card each turn, put a +1/+1 counter on this creature.
> When this creature dies, return another target creature card with mana value less than or equal to this creature's power from your graveyard to the battlefield.

**P060f** — for `death-trigger` the engine would bring:
**Restless Apparition** {W/B}{W/B}{W/B} — Creature — Spirit 2/2
> {W/B}{W/B}{W/B}: This creature gets +3/+3 until end of turn.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

---

### C061
**Covetous Castaway // Ghostly Castigator** {1}{U} — Creature — Human // Creature — Spirit 1/3
> When this creature dies, mill three cards. (Put the top three cards of your library into your graveyard.)
> Disturb {3}{U}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> When this creature enters, you may shuffle up to three target cards from your graveyard into your library.
> If Ghostly Castigator would be put into a graveyard from anywhere, exile it instead.

The engine says it looks for: `sac-outlet`, `discard`, `mill`

**P061a** — for `mill` the engine would bring:
**Seer of the Last Tomorrow** {2}{U} — Creature — Snake Cleric 1/4
> {U}, {T}, Discard a card: Target player mills three cards.

**P061b** — for `mill` the engine would bring:
**Paradox Shaper // Omit Variables** {1}{U/B} // {U/B} — Creature — Octopus Wizard // Sorcery 1/3
> At the beginning of your upkeep, if this creature isn't prepared, it becomes prepared.
> {2}: Put target card from your graveyard on the bottom of your library. // Mill three cards. (Put the top three cards of your library into your graveyard.)

**P061c** — for `sac-outlet` the engine would bring:
**Culling Dais** {2} — Artifact
> {T}, Sacrifice a creature: Put a charge counter on this artifact.
> {1}, Sacrifice this artifact: Draw a card for each charge counter on this artifact.

**P061d** — for `sac-outlet` the engine would bring:
**Drowned Rusalka** {U} — Creature — Spirit 1/1
> {U}, Sacrifice a creature: Discard a card, then draw a card.

**P061e** — for `discard` the engine would bring:
**Qiqirn Merchant** {2}{U} — Creature — Beast Citizen 1/4
> {1}, {T}: Draw a card, then discard a card.
> {7}, {T}, Sacrifice this creature: Draw three cards. This ability costs {1} less to activate for each Town you control.

**P061f** — for `discard` the engine would bring:
**Anthropological Mission** {2}{U} — Enchantment
> Whenever you cast a noncreature spell, put a quest counter on this enchantment. Draw a card. Then discard a card unless this enchantment has three or more quest counters on it.

---

### C062
**Draugr Necromancer** {3}{B} — Snow Creature — Zombie Cleric 4/4
> If a nontoken creature an opponent controls would die, exile that card with an ice counter on it instead.
> You may cast spells from among cards in exile your opponents own with ice counters on them, and you may spend mana from snow sources as though it were mana of any color to cast those spells.

The engine says it looks for: `has:land+snow`

(no card in the pool supplies `has:land+snow`)

---

### C063
**Gixian Infiltrator** {1}{B} — Creature — Phyrexian Human 2/1
> Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.

The engine says it looks for: `sacrifice-fodder`, `sac-outlet`, `treasure`

**P063a** — for `treasure` the engine would bring:
**Pitiless Plunderer** {3}{B} — Creature — Human Pirate 1/4
> Whenever another creature you control dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P063b** — for `treasure` the engine would bring:
**Common Crook** {1}{B} — Creature — Human Rogue Villain 2/2
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P063c** — for `sacrifice-fodder` the engine would bring:
**Metrognome** {4} — Artifact
> When a spell or ability an opponent controls causes you to discard this card, create four 1/1 colorless Gnome artifact creature tokens.
> {4}, {T}: Create a 1/1 colorless Gnome artifact creature token.

**P063d** — for `sacrifice-fodder` the engine would bring:
**Bloodtithe Harvester** {B}{R} — Creature — Vampire 3/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {T}, Sacrifice this creature: Target creature gets -X/-X until end of turn, where X is twice the number of Blood tokens you control. Activate only as a sorcery.

**P063e** — for `sac-outlet` the engine would bring:
**Fodder Cannon** {4} — Artifact
> {4}, {T}, Sacrifice a creature: This artifact deals 4 damage to target creature.

**P063f** — for `sac-outlet` the engine would bring:
**Thallid Omnivore** {3}{B} — Creature — Fungus 3/3
> {1}, Sacrifice another creature: This creature gets +2/+2 until end of turn. If a Saproling was sacrificed this way, you gain 2 life.

---

### C064
**Welcoming Vampire** {2}{W} — Creature — Vampire 2/3
> Flying
> Whenever one or more other creatures you control with power 2 or less enter, draw a card. This ability triggers only once each turn.

The engine says it looks for: `tokens`, `has:creature+pow<=2`

**P064a** — for `tokens` the engine would bring:
**Blot Out the Sky** {X}{W}{B} — Sorcery
> Create X tapped 2/1 white and black Inkling creature tokens with flying. If X is 6 or more, destroy all noncreature, nonland permanents.

**P064b** — for `tokens` the engine would bring:
**Summon the School** {3}{W} — Kindred Sorcery — Merfolk
> Create two 1/1 blue Merfolk Wizard creature tokens.
> Tap four untapped Merfolk you control: Return this card from your graveyard to your hand.

**P064c** — for `has:creature+pow<=2` the engine would bring:
**Witch Enchanter // Witch-Blessed Meadow** {3}{W} — Creature — Human Warlock // Land 2/2
> When this creature enters, destroy target artifact or enchantment an opponent controls. // As this land enters, you may pay 3 life. If you don't, it enters tapped.
> {T}: Add {W}.

**P064d** — for `has:creature+pow<=2` the engine would bring:
**Esper Stormblade** {W/B}{U} — Artifact Creature — Vedalken Wizard 2/1
> As long as you control another multicolored permanent, this creature gets +1/+1 and has flying.

---

### C065
**Kiora of Salt and Sand** {1}{G}{U} — Legendary Creature — Merfolk Noble 2/4
> Whenever you attack, if you've activated a loyalty ability this turn, untap target attacking creature. It can't be blocked this turn.
> Planeswalkers you control have "[−8]: Create an 8/8 blue Leviathan creature token with hexproof."

The engine says it looks for: `planeswalkers`, `saboteur`, `attackers`

**P065a** — for `planeswalkers` the engine would bring:
**Vraska, Swarm's Eminence** {2}{B/G}{B/G} — Legendary Planeswalker — Vraska
> Whenever a creature you control with deathtouch deals damage to a player or planeswalker, put a +1/+1 counter on that creature.
> −2: Create a 1/1 black Assassin creature token with deathtouch and "Whenever this token deals damage to a planeswalker, destroy that planeswalker."

**P065b** — for `planeswalkers` the engine would bring:
**Ashiok, Dream Render** {1}{U/B}{U/B} — Legendary Planeswalker — Ashiok
> Spells and abilities your opponents control can't cause their controller to search their library.
> −1: Target player mills four cards. Then exile each opponent's graveyard.

**P065c** — for `attackers` the engine would bring:
**Cursed Wombat** {B}{G} — Creature — Nightmare Wombat 2/3
> {2}{B}{G}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)
> Permanents you control have "Whenever one or more +1/+1 counters are put on this permanent, put an additional +1/+1 counter on it. This ability triggers only once each turn."

**P065d** — for `attackers` the engine would bring:
**Crossroads Watcher** {2}{G} — Creature — Kithkin Ranger 3/3
> Trample
> Whenever another creature you control enters, this creature gets +1/+0 until end of turn.

**P065e** — for `saboteur` the engine would bring:
**Undercover Crocodelf** {4}{G}{U} — Creature — Elf Crocodile Detective 5/5
> Whenever this creature deals combat damage to a player, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Disguise {3}{G/U}{G/U} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

**P065f** — for `saboteur` the engine would bring:
**Looter il-Kor** {1}{U} — Creature — Kor Rogue 1/1
> Shadow (This creature can block or be blocked by only creatures with shadow.)
> Whenever this creature deals damage to an opponent, draw a card, then discard a card.

---

### C066
**Ezri Dax, Newly Joined** {1}{W} — Legendary Creature — Trill Advisor 2/2
> Flash
> You may have Ezri Dax enter as a copy of any creature card in your graveyard that was put there from the battlefield this turn, except her name is Ezri Dax, Newly Joined and she's a legendary Trill in addition to her other types.

The engine says it looks for: `sac-outlet`, `etb`

**P066a** — for `etb` the engine would bring:
**Woodland Acolyte // Mend the Wilds** {2}{W} // {G} — Creature — Human Cleric // Instant — Adventure 2/2
> When this creature enters, draw a card. // Put target permanent card from your graveyard on top of your library. (Then exile this card. You may cast the creature later from exile.)

**P066b** — for `etb` the engine would bring:
**Haazda Vigilante** {4}{W} — Creature — Giant Soldier 4/4
> Whenever this creature enters or attacks, put a +1/+1 counter on target creature you control with power 2 or less.

**P066c** — for `sac-outlet` the engine would bring:
**Fodder Cannon** {4} — Artifact
> {4}, {T}, Sacrifice a creature: This artifact deals 4 damage to target creature.

**P066d** — for `sac-outlet` the engine would bring:
**Saw** {2} — Artifact — Equipment
> Equipped creature gets +2/+0.
> Whenever equipped creature attacks, you may sacrifice a permanent other than that creature or this Equipment. If you do, draw a card.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C067
**Justice, Vance Astrovik** {2}{U} — Legendary Creature — Mutant Hero 2/2
> Flying
> When Justice enters, return up to one target nonland, nontoken permanent to its owner's hand.
> Whenever another nonland permanent you control is returned to its owner's hand, put a +1/+1 counter on Justice.

The engine says it looks for: `has:permanent+etb`, `blink`

**P067a** — for `blink` the engine would bring:
**Marsh Crocodile** {2}{U}{B} — Creature — Crocodile 4/4
> When this creature enters, return a blue or black creature you control to its owner's hand.
> When this creature enters, each player discards a card.

**P067b** — for `blink` the engine would bring:
**Mistblade Shinobi** {2}{U} — Creature — Human Ninja 1/1
> Ninjutsu {U} ({U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, you may return target creature that player controls to its owner's hand.

**P067c** — for `has:permanent+etb` the engine would bring:
**Immard, the Stormcleaver** {1}{U}{R}{W} — Legendary Creature — Human Soldier 4/4
> Whenever Immard, the Stormcleaver enters or attacks, put a charge counter on it or remove one from it. When you remove a counter this way, choose one —
> • Immard deals 4 damage to any target.
> • Immard gains lifelink and indestructible until end of turn.

**P067d** — for `has:permanent+etb` the engine would bring:
**Pilgrim's Eye** {3} — Artifact Creature — Thopter 1/1
> Flying
> When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

---

### C068
**Emissary of Soulfire** {1}{W}{U} — Creature — Djinn Monk 1/4
> When this creature enters, you get {E}{E}{E} (three energy counters).
> Pay {E}{E}: Put an exalted counter on target creature you control. Activate only as a sorcery. (Whenever a creature you control attacks alone, it gets +1/+1 until end of turn for each instance of exalted among permanents you control.)

The engine says it looks for: `attacks-alone`

**P068a** — for `attacks-alone` the engine would bring:
**Ardent Plea** {1}{W}{U} — Enchantment
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
> Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)

**P068b** — for `attacks-alone` the engine would bring:
**Strategic Intervention** {1}{W} — Enchantment
> Whenever a creature you control attacks alone, it gets +1/+1 until end of turn. Tap up to one target creature defending player controls.

---

### C069
**Innkeeper's Talent** {1}{G} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> At the beginning of combat on your turn, put a +1/+1 counter on target creature you control.
> {G}: Level 2
> Permanents you control with counters on them have ward {1}.
> {3}{G}: Level 3
> If you would put one or more counters on a permanent or player, put twice that many of each of those kinds of counters on that permanent or player instead.

The engine says it looks for: `counters`, `proliferate`

**P069a** — for `proliferate` the engine would bring:
**Tainted Observer** {1}{G}{U} — Creature — Phyrexian Bird 2/3
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> Whenever another creature you control enters, you may pay {2}. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P069b** — for `proliferate` the engine would bring:
**Expand the Sphere** {3}{G} — Sorcery
> Look at the top six cards of your library. Put up to two land cards from among them onto the battlefield tapped and the rest on the bottom of your library in a random order. If you put fewer than two lands onto the battlefield this way, proliferate a number of times equal to the difference. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P069c** — for `counters` the engine would bring:
**Jukai Preserver** {3}{G} — Enchantment Creature — Human Druid 3/3
> When this creature enters, put a +1/+1 counter on target creature you control.
> Channel — {2}{G}, Discard this card: Put a +1/+1 counter on each of up to two target creatures you control.

**P069d** — for `counters` the engine would bring:
**Placid Rottentail** {G} — Creature — Fungus Rabbit 1/1
> Vigilance
> {2}{G}, Exile this card from your graveyard: Put two +1/+1 counters on target creature. Activate only as a sorcery.

---

### C070
**Obsidian Order Operative** {3}{B} — Creature — Cardassian Officer Spy 2/5
> Whenever you face a dilemma, each opponent loses 1 life and you gain 1 life. (You face a dilemma as you choose one or more modes for a spell or ability.)

The engine says it looks for: `modal`

**P070a** — for `modal` the engine would bring:
**Poison the Waters** {1}{B} — Sorcery
> Choose one —
> • All creatures get -1/-1 until end of turn.
> • Target player reveals their hand. You choose an artifact or creature card from it. That player discards that card.

**P070b** — for `modal` the engine would bring:
**Gravedig** {1}{B} — Sorcery
> Choose one —
> • Target player creates a 2/2 black Zombie creature token.
> • Return target creature card from your graveyard to your hand.
> Entwine {2} (Choose both if you pay the entwine cost.)
