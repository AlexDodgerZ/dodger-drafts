# Pairing audit cycle-022, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-022/A3.txt.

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

### C001
**Engineered Explosives** {X} — Artifact
> Sunburst (This artifact enters with a charge counter on it for each color of mana spent to cast it.)
> {2}, Sacrifice this artifact: Destroy each nonland permanent with mana value equal to the number of charge counters on this artifact.

The engine says it looks for: `five-color`, `proliferate`

**P001a** — for `proliferate` the engine would bring:
**Steady Progress** {2}{U} — Instant
> Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Draw a card.

**P001b** — for `proliferate` the engine would bring:
**Maulfist Revolutionary** {1}{G}{G} — Creature — Human Warrior 3/3
> Trample
> When this creature enters or dies, for each kind of counter on target permanent or player, give that permanent or player another counter of that kind.

**P001c** — for `five-color` the engine would bring:
**Phyrexian Atlas** {3} — Artifact
> {T}: Add one mana of any color.
> Corrupted — Whenever this artifact becomes tapped, each opponent who has three or more poison counters loses 1 life.

**P001d** — for `five-color` the engine would bring:
**Oasis Ritualist** {3}{G} — Creature — Snake Druid 2/4
> {T}: Add one mana of any color.
> {T}, Exert this creature: Add two mana of any one color. (An exerted creature won't untap during your next untap step.)

---

### C002
**Mairsil, the Pretender** {1}{U}{B}{R} — Legendary Creature — Human Wizard 4/4
> When Mairsil enters, you may exile an artifact or creature card from your hand or graveyard and put a cage counter on it.
> Mairsil has all activated abilities of all cards you own in exile with cage counters on them. You may activate each of those abilities only once each turn.

The engine says it looks for: `activated-ability`, `discard`, `mill`, `fixing`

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

**P002e** — for `activated-ability` the engine would bring:
**Vampire Neonate** {B} — Creature — Vampire 0/3
> {2}, {T}: Each opponent loses 1 life and you gain 1 life.

**P002f** — for `activated-ability` the engine would bring:
**Suus Mahna Practitioner** {2}{U} — Creature — Vulcan Officer 3/2
> Strange new worlds — {4}{U}, {T}: Tap target creature. This ability costs {X} less to activate, where X is the number of differently named lands you control.

---

### C003
**Rammas Echor, Ancient Shield** {3}{W} — Legendary Artifact
> Whenever you cast your second spell each turn, draw a card, then create a 0/3 white Wall creature token with defender.
> At the beginning of combat on your turn, creatures you control with defender gain exalted until end of turn. (Whenever a creature you control attacks alone, it gets +1/+1 until end of turn for each instance of exalted among permanents you control.)

The engine says it looks for: `second-spell`, `defender`

**P003a** — for `defender` the engine would bring:
**Plumeveil** {W/U}{W/U}{W/U} — Creature — Elemental 4/4
> Flash
> Defender, flying

**P003b** — for `defender` the engine would bring:
**Benevolent Ancestor** {2}{W} — Creature — Spirit 0/4
> Defender (This creature can't attack.)
> {T}: Prevent the next 1 damage that would be dealt to any target this turn.

**P003c** — for `second-spell` the engine would bring:
**Piercing Light** {W} — Instant
> Piercing Light deals 2 damage to target attacking or blocking creature. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P003d** — for `second-spell` the engine would bring:
**Loran's Escape** {W} — Instant
> Target artifact or creature gains hexproof and indestructible until end of turn. Scry 1.

---

### C004
**Samut, Vizier of Naktamun** {1}{R}{G} — Legendary Creature — Human Warrior Cleric 2/3
> First strike, vigilance, haste
> Whenever a creature you control deals combat damage to a player, if that creature entered this turn, draw a card.

The engine says it looks for: `etb`, `has:creature+haste`, `evasion`

**P004a** — for `evasion` the engine would bring:
**Yidaro, Wandering Monster** {5}{R}{R} — Legendary Creature — Dinosaur Turtle 8/8
> Trample, haste
> Cycling {1}{R}
> When you cycle this card, shuffle it into your library from your graveyard. If you've cycled a card named Yidaro, Wandering Monster four or more times this game, put it onto the battlefield from your graveyard instead. (Do this before you draw.)

**P004b** — for `evasion` the engine would bring:
**Tori D'Avenant, Fury Rider** {1}{R}{R}{W} — Legendary Creature — Human Knight 3/3
> Vigilance, trample
> Whenever Tori D'Avenant attacks, all other attacking creatures you control get +1/+1 until end of turn. Other red attacking creatures you control gain trample until end of turn. Untap each other white attacking creature you control.

**P004c** — for `has:creature+haste` the engine would bring:
**Trailblazing Historian** {1}{R} — Creature — Human Shaman 1/3
> Haste
> {T}: Another target creature gains haste until end of turn.

**P004d** — for `has:creature+haste` the engine would bring:
**Infernal Captor** {3}{R} — Creature — Devil Rogue 3/3
> Exploit (When this creature enters, you may sacrifice a creature.)
> When this creature exploits a creature, gain control of target artifact or creature until end of turn. Untap that permanent. It gains haste until end of turn.

**P004e** — for `etb` the engine would bring:
**Cornered Crook** {4}{R} — Creature — Lizard Warrior 5/4
> When this creature enters, you may sacrifice an artifact. When you do, this creature deals 3 damage to any target.

**P004f** — for `etb` the engine would bring:
**Myconid Spore Tender** {3}{G} — Creature — Fungus 4/1
> Infesting Spores — When this creature enters, destroy up to one target artifact or enchantment.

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
**Assault // Battery** {R} // {3}{G} — Sorcery // Sorcery
> Assault deals 2 damage to any target. // Create a 3/3 green Elephant creature token.

**P005d** — for `kill` the engine would bring:
**Go Nuts!** {G} — Sorcery
> Teamwork 3 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 3 or more.)
> Choose one. If this spell was cast using teamwork, choose both instead.
> • Put a +1/+1 counter on target creature.
> • Target creature you control fights target creature an opponent controls.

---

### C006
**Memnite** {0} — Artifact Creature — Construct 1/1
> 

The engine says it looks for: `artifacts`

**P006a** — for `artifacts` the engine would bring:
**Keeper of the Quiet Hour** {3} — Artifact Creature — Chimera 3/2
> When this creature enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

**P006b** — for `artifacts` the engine would bring:
**Interface Ace** {1}{W} — Artifact Creature — Robot Pilot 0/4
> This creature saddles Mounts and crews Vehicles using its toughness rather than its power.
> Whenever this creature becomes tapped during your turn, untap it. This ability triggers only once each turn.

---

### C007
**Wicked Guardian** {3}{B} — Creature — Human Noble 4/2
> When this creature enters, you may have it deal 2 damage to another creature you control. If you do, draw a card.

The engine says it looks for: `high-toughness`

**P007a** — for `high-toughness` the engine would bring:
**Diamond Mare** {2} — Artifact Creature — Horse 1/3
> As this creature enters, choose a color.
> Whenever you cast a spell of the chosen color, you gain 1 life.

**P007b** — for `high-toughness` the engine would bring:
**Scream Puff** {4}{B} — Creature — Horror 4/5
> Deathtouch
> Whenever this creature deals combat damage to a player, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C008
**Underworld Rage-Hound** {1}{R} — Creature — Elemental Dog 3/1
> This creature attacks each combat if able.
> Escape—{3}{R}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
> This creature escapes with a +1/+1 counter on it.

The engine says it looks for: `mill`, `discard`

**P008a** — for `discard` the engine would bring:
**Reckless Detective** {1}{R} — Creature — Devil Detective 0/3
> Whenever this creature attacks, you may sacrifice an artifact or discard a card. If you do, draw a card and this creature gets +2/+0 until end of turn.

**P008b** — for `discard` the engine would bring:
**Latulla, Keldon Overseer** {3}{R}{R} — Legendary Creature — Human Spellshaper 3/3
> {X}{R}, {T}, Discard two cards: Latulla deals X damage to any target.

**P008c** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

**P008d** — for `mill` the engine would bring:
**Wreck and Rebuild** {1}{R}{G} — Sorcery
> Choose one —
> • Destroy target artifact or enchantment.
> • Mill five cards, then you may put a land card from your graveyard onto the battlefield tapped.
> Flashback {3}{R}{G}

---

### C009
**June, Bounty Hunter** {1}{B} — Legendary Creature — Human Mercenary 2/2
> June can't be blocked as long as you've drawn two or more cards this turn.
> {1}, Sacrifice another creature: Create a Clue token. Activate only during your turn. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

The engine says it looks for: `extra-draw`, `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`

**P009a** — for `extra-draw` the engine would bring:
**Daredevil Dragster** {3} — Artifact — Vehicle 4/4
> At end of combat, if this Vehicle attacked or blocked this combat, put a velocity counter on it. Then if it has two or more velocity counters on it, sacrifice it and draw two cards.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P009b** — for `extra-draw` the engine would bring:
**Professor Dellian Fel** {2}{B}{G} — Legendary Planeswalker — Dellian
> +2: You gain 3 life.
> 0: You draw a card and lose 1 life.
> −3: Destroy target creature.
> −6: You get an emblem with "Whenever you gain life, target opponent loses that much life."

**P009c** — for `sacrifice-fodder` the engine would bring:
**Agents of HYDRA** {1}{B} — Creature — Human Spy Villain 1/1
> When this creature dies, create a 2/1 black Villain creature token with menace. (It can't be blocked except by two or more creatures.)

**P009d** — for `sacrifice-fodder` the engine would bring:
**Rotlung Reanimator** {2}{B} — Creature — Zombie Cleric 2/2
> Whenever this creature or another Cleric dies, create a 2/2 black Zombie creature token.

**P009e** — for `tokens` the engine would bring:
**Sorin, Grim Nemesis** {4}{W}{B} — Legendary Planeswalker — Sorin
> +1: Reveal the top card of your library and put that card into your hand. Each opponent loses life equal to its mana value.
> −X: Sorin deals X damage to target creature or planeswalker and you gain X life.
> −9: Create a number of 1/1 black Vampire Knight creature tokens with lifelink equal to the highest life total among all players.

**P009f** — for `tokens` the engine would bring:
**Wriggling Grub** {1}{B} — Creature — Worm 1/1
> When this creature dies, create two 1/1 black and green Worm creature tokens.

---

### C010
**Pearl-Ear, Imperial Advisor** {1}{W}{W} — Legendary Creature — Fox Advisor 3/4
> Lifelink
> Enchantment spells you cast have affinity for Auras. (They cost {1} less to cast for each Aura you control.)
> Whenever you cast an Aura spell that targets a modified permanent you control, draw a card. (Equipment, Auras you control, and counters are modifications.)

The engine says it looks for: `enchantments`, `auras`, `has:card+counter-giver|equipment|auras`

**P010a** — for `auras` the engine would bring:
**Stoneskin** {2}{W} — Enchantment — Aura
> Flash
> Enchant creature
> Enchanted creature gets +0/+10.

**P010b** — for `auras` the engine would bring:
**Squee's Embrace** {R}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2.
> When enchanted creature dies, return that card to its owner's hand.

**P010c** — for `has:card+counter-giver|equipment|auras` the engine would bring:
**Changeling Wayfinder** {3} — Creature — Shapeshifter 1/2
> Changeling (This card is every creature type.)
> When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

**P010d** — for `has:card+counter-giver|equipment|auras` the engine would bring:
**Glaring Aegis** {W} — Enchantment — Aura
> Enchant creature
> When this Aura enters, tap target creature an opponent controls.
> Enchanted creature gets +1/+3.

**P010e** — for `enchantments` the engine would bring:
**Fog on the Barrow-Downs** {2}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature is a Spirit and can't attack or block. (It loses all other creature types.)

**P010f** — for `enchantments` the engine would bring:
**Uneasy Alliance** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't attack or block.
> {5}, Sacrifice this Aura: Exile enchanted creature. You create a 1/1 black Ninja creature token. Activate only as a sorcery.

---

### C011
**Ekthi, Contaminator Priest** {3}{W} — Legendary Creature — Phyrexian Cleric 3/3
> Other Phyrexians you control get +1/+1.
> Each Equipment you control has living weapon. (Whenever an Equipment you control enters, create a 0/0 black Phyrexian Germ creature token, then attach that Equipment to it.)

The engine says it looks for: `equipment`, `tribe-phyrexian`

**P011a** — for `equipment` the engine would bring:
**White Mage's Staff** {1}{W} — Artifact — Equipment
> Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
> Equipped creature gets +1/+1, has "Whenever this creature attacks, you gain 1 life," and is a Cleric in addition to its other types.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P011b** — for `equipment` the engine would bring:
**Greatsword of Tyr** {1}{W} — Artifact — Equipment
> Whenever equipped creature attacks, put a +1/+1 counter on it and tap up to one target creature defending player controls.
> Equip {W} ({W}: Attach to target creature you control. Equip only as a sorcery.)

**P011c** — for `tribe-phyrexian` the engine would bring:
**Indoctrination Attendant** {3}{W} — Creature — Phyrexian Cleric 3/4
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature enters, you may return another permanent you control to its owner's hand. If you do, create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block."

**P011d** — for `tribe-phyrexian` the engine would bring:
**Mandible Justiciar** {1}{W} — Artifact Creature — Phyrexian Cleric 2/1
> Lifelink
> Whenever another artifact you control enters, this creature gets +1/+1 until end of turn.

---

### C012
**Soul Enervation** {3}{B} — Enchantment
> Flash
> When this enchantment enters, target creature gets -4/-4 until end of turn.
> Whenever one or more creature cards leave your graveyard, each opponent loses 1 life and you gain 1 life.

The engine says it looks for: `reanimation`, `mill`, `recursion`, `graveyard-exile`, `has:creature+graveyard-ability`

**P012a** — for `graveyard-exile` the engine would bring:
**Dread Rider** {5}{B} — Creature — Spirit Knight 3/7
> {1}{B}, {T}, Exile a creature card from your graveyard: Target opponent loses 3 life.

**P012b** — for `graveyard-exile` the engine would bring:
**Polukranos, Unchained** {2}{B}{G} — Legendary Creature — Zombie Hydra 0/0
> Polukranos enters with six +1/+1 counters on it. It escapes with twelve +1/+1 counters on it instead.
> If damage would be dealt to Polukranos while it has a +1/+1 counter on it, prevent that damage and remove that many +1/+1 counters from it.
> {1}{B}{G}: Polukranos fights another target creature.
> Escape—{4}{B}{G}, Exile six other cards from your graveyard.

**P012c** — for `has:creature+graveyard-ability` the engine would bring:
**Carrionette** {1}{B} — Creature — Skeleton 1/1
> {2}{B}{B}: Exile this card and target creature unless that creature's controller pays {2}. Activate only if this card is in your graveyard.

**P012d** — for `has:creature+graveyard-ability` the engine would bring:
**Gutterbones** {B} — Creature — Skeleton Warrior 2/1
> This creature enters tapped.
> {1}{B}: Return this card from your graveyard to your hand. Activate only during your turn and only if an opponent lost life this turn.

**P012e** — for `recursion` the engine would bring:
**Rise to Glory** {3}{W}{B} — Sorcery
> Choose one or both —
> • Return target creature card from your graveyard to the battlefield.
> • Return target Aura card from your graveyard to the battlefield.

**P012f** — for `recursion` the engine would bring:
**Swiftgear Drake** {5} — Artifact Creature — Drake 2/4
> Flying, haste
> When this creature enters, put up to one target card from a graveyard on the bottom of its owner's library.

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
**Lingering Souls** {2}{W} — Sorcery
> Create two 1/1 white Spirit creature tokens with flying.
> Flashback {1}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P013f** — for `graveyard-ability` the engine would bring:
**Artful Dodge** {U} — Sorcery
> Target creature can't be blocked this turn.
> Flashback {U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C014
**Stomped by the Foot** {1}{B} — Instant
> Kicker—Sacrifice an artifact or creature. (You may sacrifice an artifact or creature in addition to any other costs as you cast this spell.)
> Target creature gets -2/-2 until end of turn. If this spell was kicked, that creature gets -5/-5 until end of turn instead.

The engine says it looks for: `tokens`, `has:card+treasure|food|clues`, `artifact-tokens`

**P014a** — for `artifact-tokens` the engine would bring:
**Renegade's Getaway** {2}{B} — Instant
> Target permanent gains indestructible until end of turn. Create a 1/1 colorless Servo artifact creature token. (Effects that say "destroy" don't destroy a permanent with indestructible, and if it's a creature, it can't be destroyed by damage.)

**P014b** — for `artifact-tokens` the engine would bring:
**Nimblewright Schematic** {2} — Artifact
> When this artifact enters or is put into a graveyard from the battlefield, create a 1/1 colorless Construct artifact creature token.

**P014c** — for `tokens` the engine would bring:
**Sauron, the Necromancer** {3}{B}{B} — Legendary Creature — Avatar Horror 4/4
> Menace
> Whenever Sauron attacks, exile target creature card from your graveyard. Create a tapped and attacking token that's a copy of that card, except it's a 3/3 black Wraith with menace. At the beginning of the next end step, exile that token unless Sauron is your Ring-bearer.

**P014d** — for `tokens` the engine would bring:
**Salt Road Skirmish** {3}{B} — Sorcery
> Destroy target creature. Create two 1/1 red Warrior creature tokens. They gain haste until end of turn. Sacrifice them at the beginning of the next end step.

**P014e** — for `has:card+treasure|food|clues` the engine would bring:
**Life Insurance** {3}{W}{B} — Enchantment
> Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)
> Whenever a nontoken creature dies, you lose 1 life and create a Treasure token.

**P014f** — for `has:card+treasure|food|clues` the engine would bring:
**Gleaming Barrier** {2} — Artifact Creature — Wall 0/4
> Defender
> When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C015
**Hateflayer** {5}{R}{R} — Creature — Elemental 5/5
> Wither (This deals damage to creatures in the form of -1/-1 counters.)
> {2}{R}, {Q}: This creature deals damage equal to its power to any target. ({Q} is the untap symbol.)

The engine says it looks for: `taps-own`

**P015a** — for `taps-own` the engine would bring:
**Mobile Homestead** {2} — Artifact — Vehicle 3/3
> This Vehicle has haste as long as you control a Mount.
> Whenever this Vehicle attacks, look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P015b** — for `taps-own` the engine would bring:
**Thundering Chariot** {4} — Artifact — Vehicle 3/3
> First strike, trample, haste
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C016
**Viridian Emissary** {1}{G} — Creature — Phyrexian Elf Scout 2/1
> When this creature dies, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

The engine says it looks for: `sac-outlet`

**P016a** — for `sac-outlet` the engine would bring:
**Cauldron of Essence** {1}{B}{G} — Artifact
> Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.
> {1}{B}{G}, {T}, Sacrifice a creature: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.

**P016b** — for `sac-outlet` the engine would bring:
**Old Man Willow** {2}{B}{G} — Legendary Creature — Treefolk */*
> Old Man Willow's power and toughness are each equal to the number of lands you control.
> Whenever Old Man Willow attacks, you may sacrifice another creature or a token. When you do, target creature an opponent controls gets -2/-2 until end of turn.

---

### C017
**Cunning Breezedancer** {4}{W}{U} — Creature — Dragon 4/4
> Flying
> Whenever you cast a noncreature spell, this creature gets +2/+2 until end of turn.

The engine says it looks for: `noncreature`

**P017a** — for `noncreature` the engine would bring:
**Energybending** {2} — Instant — Lesson
> Lands you control gain all basic land types until end of turn.
> Draw a card.

**P017b** — for `noncreature` the engine would bring:
**Winterthorn Blessing** {G}{U} — Sorcery
> Put a +1/+1 counter on up to one target creature you control. Tap up to one target creature you don't control, and that creature doesn't untap during its controller's next untap step.
> Flashback {1}{G}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C018
**Pyre Rhymer // Molten Tide** {1}{R}{R} // {R} — Creature — Elemental Sorcerer // Instant 3/3
> Prowess
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Until end of turn, whenever you tap a Mountain for mana, add an additional {R}.

The engine says it looks for: `noncreature`, `mana-sink`

**P018a** — for `noncreature` the engine would bring:
**Oath of Mages** {1}{R} — Enchantment
> At the beginning of each player's upkeep, that player chooses target player who has more life than they do and is their opponent. The first player may have this enchantment deal 1 damage to the second player.

**P018b** — for `noncreature` the engine would bring:
**Thud** {R} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Thud deals damage equal to the sacrificed creature's power to any target.

**P018c** — for `mana-sink` the engine would bring:
**Rogue's Gloves** {2} — Artifact — Equipment
> Whenever equipped creature deals combat damage to a player, you may draw a card.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P018d** — for `mana-sink` the engine would bring:
**Boros Guildmage** {R/W}{R/W} — Creature — Human Wizard 2/2
> {1}{R}: Target creature gains haste until end of turn.
> {1}{W}: Target creature gains first strike until end of turn.

---

### C019
**Spirit of the Aldergard** {3}{G} — Snow Creature — Bear Spirit 0/4
> When this creature enters, search your library for a snow land card, reveal it, put it into your hand, then shuffle.
> This creature gets +1/+0 for each other snow permanent you control.

The engine says it looks for: `snow`, `has:land+snow`, `has:permanent+snow`

**P019a** — for `snow` the engine would bring:
**Boreal Druid** {G} — Snow Creature — Elf Druid 1/1
> {T}: Add {C}.

**P019b** — for `snow` the engine would bring:
**Replicating Ring** {3} — Snow Artifact
> {T}: Add one mana of any color.
> At the beginning of your upkeep, put a night counter on this artifact. Then if it has eight or more night counters on it, remove all of them and create eight colorless snow artifact tokens named Replicated Ring with "{T}: Add one mana of any color."

**P019c** — for `has:permanent+snow` the engine would bring:
**Icehide Troll** {2}{G} — Snow Creature — Troll Warrior 2/3
> {S}{S}: This creature gets +2/+0 and gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it. {S} can be paid with one mana from a snow source.)

**P019d** — for `has:permanent+snow` the engine would bring:
**Arcum's Astrolabe** {S} — Snow Artifact
> ({S} can be paid with one mana from a snow source.)
> When this artifact enters, draw a card.
> {1}, {T}: Add one mana of any color.

(no card in the pool supplies `has:land+snow`)

---

### C020
**Silence the Echo** {1}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or planeswalker or pay {3}.
> Destroy target creature or planeswalker.

The engine says it looks for: `tokens`, `death-trigger`, `sacrifice-fodder`, `death-payoff`

**P020a** — for `death-trigger` the engine would bring:
**Gnawing Vermin** {B} — Creature — Rat 1/1
> When this creature enters, target player mills two cards.
> When this creature dies, target creature you don't control gets -1/-1 until end of turn.

**P020b** — for `death-trigger` the engine would bring:
**Noxious Toad** {2}{B} — Creature — Frog 1/1
> When this creature dies, each opponent discards a card.

**P020c** — for `sacrifice-fodder` the engine would bring:
**Moan of the Unhallowed** {2}{B}{B} — Sorcery
> Create two 2/2 black Zombie creature tokens.
> Flashback {5}{B}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P020d** — for `sacrifice-fodder` the engine would bring:
**Gnawing Vermin** {B} — Creature — Rat 1/1
> When this creature enters, target player mills two cards.
> When this creature dies, target creature you don't control gets -1/-1 until end of turn.

**P020e** — for `tokens` the engine would bring:
**Avacyn's Collar** {1} — Artifact — Equipment
> Equipped creature gets +1/+0 and has vigilance.
> Whenever equipped creature dies, if it was a Human, create a 1/1 white Spirit creature token with flying.
> Equip {2}

**P020f** — for `tokens` the engine would bring:
**Ria Ivor, Bane of Bladehold** {2}{W}{B} — Legendary Creature — Phyrexian Knight 3/4
> Battle cry (Whenever this creature attacks, each other attacking creature gets +1/+0 until end of turn.)
> At the beginning of combat on your turn, the next time target creature would deal combat damage to one or more players this combat, prevent that damage. If damage is prevented this way, create that many 1/1 colorless Phyrexian Mite artifact creature tokens with toxic 1 and "This token can't block."

---

### C121
**Tawnos's Tinkering** {3}{G} — Instant
> Put two +1/+1 counters on target artifact, creature, or land you control. Untap that permanent. If it isn't a creature, it becomes a 0/0 creature in addition to its other types.

The engine says it looks for: `tap-ability`

**P121a** — for `tap-ability` the engine would bring:
**Vilespawn Spider** {G}{U} — Creature — Spider 2/3
> Reach
> At the beginning of your upkeep, mill a card. (Put the top card of your library into your graveyard.)
> {2}{G}{U}, {T}, Sacrifice this creature: Create a 1/1 green Insect creature token for each creature card in your graveyard. Activate only as a sorcery.

**P121b** — for `tap-ability` the engine would bring:
**Satsuki, the Living Lore** {G}{W} — Legendary Creature — Human Druid 1/3
> {T}: Put a lore counter on each Saga you control. Activate only as a sorcery.
> When Satsuki dies, choose up to one —
> • Return target Saga or enchantment creature you control to its owner's hand.
> • Return target Saga card from your graveyard to your hand.

---

### C122
**Emptiness** {4}{W/B}{W/B} — Creature — Elemental Incarnation 3/5
> When this creature enters, if {W}{W} was spent to cast it, return target creature card with mana value 3 or less from your graveyard to the battlefield.
> When this creature enters, if {B}{B} was spent to cast it, put three -1/-1 counters on up to one target creature.
> Evoke {W/B}{W/B}

The engine says it looks for: `graveyard`, `discard`, `mill`, `has:creature+mv<=3`

**P122a** — for `discard` the engine would bring:
**Deepcavern Imp** {2}{B} — Creature — Imp Rebel 2/2
> Flying, haste
> Echo—Discard a card. (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)

**P122b** — for `discard` the engine would bring:
**Faithful Mending** {W}{U} — Instant
> You gain 2 life, draw two cards, then discard two cards.
> Flashback {1}{W}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P122c** — for `mill` the engine would bring:
**Dig Up the Body** {2}{B} — Instant
> Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell.)
> Mill two cards, then you may return a creature card from your graveyard to your hand. (To mill a card, put the top card of your library into your graveyard.)

**P122d** — for `mill` the engine would bring:
**Stirring Honormancer** {2}{W}{W/B}{B} — Creature — Rhino Bard 4/5
> When this creature enters, look at the top X cards of your library, where X is the number of creatures you control. Put one of those cards into your hand and the rest into your graveyard.

**P122e** — for `has:creature+mv<=3` the engine would bring:
**Raven of Fell Omens** {1}{B} — Creature — Bird 1/2
> Flying
> Whenever you commit a crime, each opponent loses 1 life and you gain 1 life. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

**P122f** — for `has:creature+mv<=3` the engine would bring:
**Front Porch Sentries** {1}{B} — Creature — Goblin Soldier 2/2
> When this creature dies, target creature an opponent controls gets -1/-1 until end of turn.

---

### C123
**Giant-Man, Gargantuan Genius** {3}{G}{G} — Legendary Creature — Human Scientist Hero 6/6
> Reach
> At the beginning of your first main phase, add {G} for each creature you control with power 4 or greater.

The engine says it looks for: `mana-sink`

**P123a** — for `mana-sink` the engine would bring:
**All-Fates Scroll** {3} — Artifact
> {T}: Add one mana of any color.
> {7}, {T}, Sacrifice this artifact: Draw X cards, where X is the number of differently named lands you control.

**P123b** — for `mana-sink` the engine would bring:
**Salt Road Quartermasters** {2}{G} — Creature — Human Soldier 1/1
> This creature enters with two +1/+1 counters on it.
> {2}{G}, Remove a +1/+1 counter from this creature: Put a +1/+1 counter on target creature.

---

### C124
**Crimson Caravaneer** {2}{R} — Creature — Human Scout 1/2
> Double strike, trample
> Whenever this creature deals combat damage to a player, create a Junk token. (It's an artifact with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")

The engine says it looks for: `equipment`, `evasion-granting`

**P124a** — for `equipment` the engine would bring:
**Inventor's Axe** {R} — Artifact — Equipment
> Flash
> When this Equipment enters, you get {E}{E} (two energy counters).
> When this Equipment enters, attach it to target creature you control.
> Equipped creature gets +2/+0.
> Equip—Pay {E}{E}.

**P124b** — for `equipment` the engine would bring:
**Assault Suit** {4} — Artifact — Equipment
> Equipped creature gets +2/+2, has haste, can't attack you or planeswalkers you control, and can't be sacrificed.
> At the beginning of each opponent's upkeep, you may have that player gain control of equipped creature until end of turn. If you do, untap it.
> Equip {3}

**P124c** — for `evasion-granting` the engine would bring:
**Shiv's Embrace** {2}{R}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 and has flying.
> {R}: Enchanted creature gets +1/+0 until end of turn.

**P124d** — for `evasion-granting` the engine would bring:
**Intimidator Initiate** {R} — Creature — Goblin Shaman 1/1
> Whenever a player casts a red spell, you may pay {1}. If you do, target creature can't block this turn.

---

### C125
**Rex, Cyber-Hound** {1}{W}{U} — Legendary Artifact Creature — Robot Dog 2/2
> Whenever Rex deals combat damage to a player, they mill two cards and you get {E}{E} (two energy counters).
> Pay {E}{E}: Choose target creature card in a graveyard. Exile it with a brain counter on it. Activate only as a sorcery.
> Rex has all activated abilities of all cards in exile with brain counters on them.

The engine says it looks for: `graveyard`, `evasion-granting`

**P125a** — for `evasion-granting` the engine would bring:
**Faerie Guidemother // Gift of the Fae** {W} // {1}{W} — Creature — Faerie // Sorcery — Adventure 1/1
> Flying // Target creature gets +2/+1 and gains flying until end of turn. (Then exile this card. You may cast the creature later from exile.)

**P125b** — for `evasion-granting` the engine would bring:
**Cloak of Feathers** {U} — Sorcery
> Target creature gains flying until end of turn.
> Draw a card.

**P125c** — for `graveyard` the engine would bring:
**Repurposed Enforcer** {1}{W} — Creature — Human Soldier 3/2
> Whenever this creature attacks, empower Jace X, where X is the number of creatures you control. (Put that many loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

**P125d** — for `graveyard` the engine would bring:
**Geralf's Masterpiece** {3}{U}{U} — Creature — Zombie Horror 7/7
> Flying
> This creature gets -1/-1 for each card in your hand.
> {3}{U}, Discard three cards: Return this card from your graveyard to the battlefield tapped.

---

### C126
**Jodah, the Unifier** {W}{U}{B}{R}{G} — Legendary Creature — Human Wizard 5/5
> Legendary creatures you control get +X/+X, where X is the number of legendary creatures you control.
> Whenever you cast a legendary spell from your hand, exile cards from the top of your library until you exile a legendary nonland card with lesser mana value. You may cast that card without paying its mana cost. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `five-color`, `top-manipulation`, `fixing`

**P126a** — for `five-color` the engine would bring:
**Mana Geode** {3} — Artifact
> When this artifact enters, scry 1.
> {T}: Add one mana of any color.

**P126b** — for `five-color` the engine would bring:
**Dragonbroods' Relic** {1}{G} — Artifact
> {T}, Tap an untapped creature you control: Add one mana of any color.
> {3}{W}{U}{B}{R}{G}, Sacrifice this artifact: Create a 4/4 Dragon creature token named Reliquary Dragon that's all colors. It has flying, lifelink, and "When this token enters, it deals 3 damage to any target." Activate only as a sorcery.

**P126c** — for `fixing` the engine would bring:
**Flamekin Gildweaver** {3}{R} — Creature — Elemental Sorcerer 4/3
> Trample
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P126d** — for `fixing` the engine would bring:
**Mimic** {2} — Artifact — Treasure
> {T}, Sacrifice this artifact: Add one mana of any color.
> {2}: This artifact becomes a Shapeshifter artifact creature with base power and toughness 3/3 until end of turn.

**P126e** — for `top-manipulation` the engine would bring:
**Mardu Devotee** {W} — Creature — Human Scout 1/2
> When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
> {1}: Add {R}, {W}, or {B}. Activate only once each turn.

**P126f** — for `top-manipulation` the engine would bring:
**Falcon, Joaquin Torres** {2}{W} — Legendary Creature — Bird Human Hero 2/2
> Flying, lifelink
> Battalion — Whenever Falcon and at least two other creatures attack, put a +1/+1 counter on him and scry 1. (Look at the top card of your library. You may put that card on the bottom.)

---

### C127
**Syr Gwyn, Hero of Ashvale** {3}{R}{W}{B} — Legendary Creature — Human Knight 5/5
> Vigilance, menace
> Whenever an equipped creature you control attacks, you draw a card and you lose 1 life.
> Equipment you control have equip Knight {0}.

The engine says it looks for: `equipment`, `tribe-knight`, `fixing`

**P127a** — for `equipment` the engine would bring:
**Mind Carver** {B} — Artifact — Equipment
> When this Equipment enters, attach it to target creature you control.
> Equipped creature gets +1/+0. It gets +3/+1 instead as long as an opponent has eight or more cards in their graveyard.
> Equip {2}{B}

**P127b** — for `equipment` the engine would bring:
**Fireshrieker** {3} — Artifact — Equipment
> Equipped creature has double strike. (It deals both first-strike and regular combat damage.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P127c** — for `fixing` the engine would bring:
**Obelisk of Naya** {3} — Artifact
> {T}: Add {R}, {G}, or {W}.

**P127d** — for `fixing` the engine would bring:
**Urn of Godfire** {1} — Artifact
> {2}: Add one mana of any color.
> {6}, {T}, Sacrifice this artifact: Destroy target creature or enchantment.

**P127e** — for `tribe-knight` the engine would bring:
**Syr Ginger, the Meal Ender** {2} — Legendary Artifact Creature — Food Knight 3/1
> Syr Ginger has trample, hexproof, and haste as long as an opponent controls a planeswalker.
> Whenever another artifact you control is put into a graveyard from the battlefield, put a +1/+1 counter on Syr Ginger and scry 1.
> {2}, {T}, Sacrifice Syr Ginger: You gain life equal to its power.

**P127f** — for `tribe-knight` the engine would bring:
**Belle of the Brawl** {2}{B} — Creature — Human Knight 3/2
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever this creature attacks, other Knights you control get +1/+0 until end of turn.

---

### C128
**Graf Rats** {1}{B} — Creature — Rat 2/1
> At the beginning of combat on your turn, if you both own and control this creature and a creature named Midnight Scavengers, exile them, then meld them into Chittering Host.

The engine says it looks for: `card:Midnight_Scavengers`

**P128a** — for `card:Midnight_Scavengers` the engine would bring:
**Midnight Scavengers** {4}{B} — Creature — Human Rogue 3/3
> When this creature enters, you may return target creature card with mana value 3 or less from your graveyard to your hand.
> (Melds with Graf Rats.)

---

### C129
**The Notary Hobbits** {3}{G}{G} — Legendary Creature — Halfling Advisor 1/1
> When The Notary Hobbits enter, if they're not a token, create two tokens that are copies of them, except the tokens aren't legendary.
> {T}: Add {C} for each Halfling you control.

The engine says it looks for: `tribe-halfling`, `mana-sink`

**P129a** — for `tribe-halfling` the engine would bring:
**Bloodline Pretender** {3} — Artifact Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> As this creature enters, choose a creature type.
> Whenever another creature you control of the chosen type enters, put a +1/+1 counter on this creature.

**P129b** — for `tribe-halfling` the engine would bring:
**Woodland Changeling** {1}{G} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)

**P129c** — for `mana-sink` the engine would bring:
**Infirmary Healer // Stream of Life** {1}{G} // {X}{G} — Creature — Cat Cleric // Sorcery 2/3
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Target player gains X life.

**P129d** — for `mana-sink` the engine would bring:
**Barrin's Codex** {4} — Artifact — Book
> At the beginning of your upkeep, you may put a page counter on this artifact.
> {4}, {T}, Sacrifice this artifact: Draw X cards, where X is the number of page counters on this artifact.

---

### C130
**Diversion Specialist** {3}{R} — Creature — Human Warrior 4/3
> Menace (This creature can't be blocked except by two or more creatures.)
> {1}, Sacrifice another creature or enchantment: Exile the top card of your library. You may play it this turn.

The engine says it looks for: `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`

**P130a** — for `sacrifice-fodder` the engine would bring:
**Tidings of War** {R} — Sorcery
> Amass Goblins 1. If this spell was cast from a graveyard, amass Goblins 3 instead. (To amass Goblins X, put X +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P130b** — for `sacrifice-fodder` the engine would bring:
**Avengers: Under Siege** {2}{B}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Create two 2/1 black Villain creature tokens with menace.
> II — This Saga deals 2 damage to each non-Villain creature and each opponent.
> III — Create a Treasure token for each Villain you control.

**P130c** — for `tokens` the engine would bring:
**Mortarpod** {2} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +0/+1 and has "Sacrifice this creature: This creature deals 1 damage to any target."
> Equip {2}

**P130d** — for `tokens` the engine would bring:
**Bladewing, Deathless Tyrant** {5}{B}{R} — Legendary Creature — Dragon Skeleton 6/6
> Flying, haste
> Whenever Bladewing deals combat damage to a player or planeswalker, for each creature card in your graveyard, create a 2/2 black Zombie Knight creature token with menace.

**P130e** — for `death-payoff` the engine would bring:
**Sarcophagus, Ship of the Dead** {2}{R} — Legendary Artifact — Spacecraft 4/4
> Other creatures you control get +1/+0.
> Whenever a creature dies, if Sarcophagus isn't a creature, put a charge counter on it.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 10+.)
> 10+ | Flying

**P130f** — for `death-payoff` the engine would bring:
**Riveteers Ascendancy** {B}{R}{G} — Enchantment
> Whenever you sacrifice a creature, you may return target creature card with lesser mana value from your graveyard to the battlefield tapped. Do this only once each turn.

---

### C131
**Guile** {3}{U}{U}{U} — Creature — Elemental Incarnation 6/6
> This creature can't be blocked except by three or more creatures.
> If a spell or ability you control would counter a spell, instead exile that spell and you may play that card without paying its mana cost.
> When Guile is put into a graveyard from anywhere, shuffle it into its owner's library.

The engine says it looks for: `has:card+counterspell`

**P131a** — for `has:card+counterspell` the engine would bring:
**Voracious Greatshark** {3}{U}{U} — Creature — Shark 5/4
> Flash (You may cast this spell any time you could cast an instant.)
> When this creature enters, counter target artifact or creature spell.

**P131b** — for `has:card+counterspell` the engine would bring:
**Lullmage Mentor** {1}{U}{U} — Creature — Merfolk Wizard 2/2
> Whenever a spell or ability you control counters a spell, you may create a 1/1 blue Merfolk creature token.
> Tap seven untapped Merfolk you control: Counter target spell.

---

### C132
**Silversmote Ghoul** {2}{B} — Creature — Zombie Vampire 3/1
> At the beginning of your end step, if you gained 3 or more life this turn, return this card from your graveyard to the battlefield tapped.
> {1}{B}, Sacrifice this creature: Draw a card.

The engine says it looks for: `lifegain`, `discard`, `mill`

**P132a** — for `lifegain` the engine would bring:
**Screeching Soulbreaker** {2}{B} — Creature — Siren Bard 1/4
> Flying
> Whenever this creature attacks, it deals 1 damage to each opponent and you gain 1 life.

**P132b** — for `lifegain` the engine would bring:
**Gix's Command** {3}{B}{B} — Sorcery
> Choose two —
> • Put two +1/+1 counters on up to one creature. It gains lifelink until end of turn.
> • Destroy each creature with power 2 or less.
> • Return up to two creature cards from your graveyard to your hand.
> • Each opponent sacrifices a creature with the greatest power among creatures they control.

**P132c** — for `discard` the engine would bring:
**Thought-Stalker Warlock** {2}{B} — Creature — Lizard Warlock 2/2
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, choose target opponent. If they lost life this turn, they reveal their hand, you choose a nonland card from it, and they discard that card. Otherwise, they discard a card.

**P132d** — for `discard` the engine would bring:
**Murderer's Axe** {4} — Artifact — Equipment
> Equipped creature gets +2/+2.
> Equip—Discard a card.

**P132e** — for `mill` the engine would bring:
**Funeral Rites** {2}{B} — Sorcery
> You draw two cards, lose 2 life, then mill two cards.

**P132f** — for `mill` the engine would bring:
**Eerie Soultender** {2}{B} — Creature — Spirit Cleric 3/1
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {4}{B}, Exile this card from your graveyard: Return another target creature card from your graveyard to your hand.

---

### C133
**Korvold, Fae-Cursed King** {2}{B}{R}{G} — Legendary Creature — Dragon Noble 4/4
> Flying
> Whenever Korvold enters or attacks, sacrifice another permanent.
> Whenever you sacrifice a permanent, put a +1/+1 counter on Korvold and draw a card.

The engine says it looks for: `sacrifice-fodder`, `sac-outlet`, `fixing`

**P133a** — for `sac-outlet` the engine would bring:
**Lash of the Balrog** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or pay {4}.
> Destroy target creature.

**P133b** — for `sac-outlet` the engine would bring:
**Unrooted Ancestor** {2}{B} — Creature — Spirit Cleric 3/2
> Flash
> {1}, Sacrifice another creature: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it.)

**P133c** — for `fixing` the engine would bring:
**Explosive Vegetation** {3}{G} — Sorcery
> Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

**P133d** — for `fixing` the engine would bring:
**Rakish Revelers** {2}{R}{G}{W} — Creature — Elf Druid Rogue 5/3
> When this creature enters, create a 1/1 green and white Citizen creature token.
> {2}, Exile this card from your hand: Target land gains "{T}: Add {R}, {G}, or {W}" until this card is cast from exile. You may cast this card for as long as it remains exiled.

**P133e** — for `sacrifice-fodder` the engine would bring:
**Sprout Swarm** {1}{G} — Instant
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
> Create a 1/1 green Saproling creature token.

**P133f** — for `sacrifice-fodder` the engine would bring:
**Imodane's Recruiter // Train Troops** {2}{R} // {4}{W} — Creature — Human Knight // Sorcery — Adventure 2/2
> When this creature enters, creatures you control get +1/+0 and gain haste until end of turn. // Create two 2/2 white Knight creature tokens with vigilance. (Then exile this card. You may cast the creature later from exile.)

---

### C134
**Essence Anchor** {2}{U} — Artifact
> At the beginning of your upkeep, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {T}: Create a 2/2 black Zombie Druid creature token. Activate only during your turn and only if a card left your graveyard this turn.

The engine says it looks for: `graveyard`, `graveyard-ability`, `mill`, `recursion`, `graveyard-exile`, `reanimation`

**P134a** — for `reanimation` the engine would bring:
**Extract from Darkness** {3}{U}{B} — Sorcery
> Each player mills two cards. Then you put a creature card from a graveyard onto the battlefield under your control.

**P134b** — for `reanimation` the engine would bring:
**Artisan of Kozilek** {9} — Creature — Eldrazi 10/9
> When you cast this spell, you may return target creature card from your graveyard to the battlefield.
> Annihilator 2 (Whenever this creature attacks, defending player sacrifices two permanents of their choice.)

**P134c** — for `recursion` the engine would bring:
**Brackwater Elemental** {2}{U} — Creature — Elemental 4/4
> When this creature attacks or blocks, sacrifice it at the beginning of the next end step.
> Unearth {2}{U} ({2}{U}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P134d** — for `recursion` the engine would bring:
**Obsessive Stitcher** {1}{U}{B} — Creature — Human Wizard 0/3
> {T}: Draw a card, then discard a card.
> {2}{U}{B}, {T}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield.

**P134e** — for `graveyard-exile` the engine would bring:
**Headless Skaab** {2}{U} — Creature — Zombie Warrior 3/6
> As an additional cost to cast this spell, exile a creature card from your graveyard.
> This creature enters tapped.

**P134f** — for `graveyard-exile` the engine would bring:
**Psychatog** {1}{U}{B} — Creature — Atog 1/2
> Discard a card: This creature gets +1/+1 until end of turn.
> Exile two cards from your graveyard: This creature gets +1/+1 until end of turn.

---

### C135
**Bumi, Eclectic Earthbender** {3}{G}{G} — Legendary Creature — Human Noble Ally 4/4
> When Bumi enters, earthbend 1. (Target land you control becomes a 0/0 creature with haste that's still a land. Put a +1/+1 counter on it. When it dies or is exiled, return it to the battlefield tapped.)
> Whenever Bumi attacks, put two +1/+1 counters on each land creature you control.

The engine says it looks for: `land-creatures`

**P135a** — for `land-creatures` the engine would bring:
**Bumi, King of Three Trials** {5}{G} — Legendary Creature — Human Noble Ally 4/4
> When Bumi enters, choose up to X, where X is the number of Lesson cards in your graveyard —
> • Put three +1/+1 counters on Bumi.
> • Target player scries 3.
> • Earthbend 3. (Target land you control becomes a 0/0 creature with haste that's still a land. Put three +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

**P135b** — for `land-creatures` the engine would bring:
**Rebellious Captives** {1}{G} — Creature — Human Peasant Ally 2/2
> Exhaust — {6}: Put two +1/+1 counters on this creature, then earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped. Activate each exhaust ability only once.)

---

### C136
**Corpse Hauler** {1}{B} — Creature — Human Rogue 2/1
> {2}{B}, Sacrifice this creature: Return target creature card from your graveyard to your hand.

The engine says it looks for: `mill`, `graveyard`, `discard`

**P136a** — for `graveyard` the engine would bring:
**Starting Column** {3} — Artifact
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {T}: Add one mana of any color.
> Max speed — {T}, Sacrifice this artifact: Draw two cards, then discard a card.

**P136b** — for `graveyard` the engine would bring:
**Skirk Ridge Exhumer** {1}{B} — Creature — Zombie Spellshaper 1/1
> {B}, {T}, Discard a card: Create a 1/1 black Zombie Goblin creature token named Festering Goblin. It has "When this token dies, target creature gets -1/-1 until end of turn."

**P136c** — for `mill` the engine would bring:
**Returned Reveler** {1}{B} — Creature — Zombie Satyr 1/3
> When this creature dies, each player mills three cards.

**P136d** — for `mill` the engine would bring:
**Warlock Class** {B} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> At the beginning of your end step, if a creature died this turn, each opponent loses 1 life.
> {1}{B}: Level 2
> When this Class becomes level 2, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> {6}{B}: Level 3
> At the beginning of your end step, each opponent loses life equal to the life they lost this turn. (Damage causes loss of life.)

**P136e** — for `discard` the engine would bring:
**Eyetwitch** {B} — Creature — Eye Bat 1/1
> Flying
> When this creature dies, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P136f** — for `discard` the engine would bring:
**Rakdos Guildmage** {B/R}{B/R} — Creature — Zombie Shaman 2/2
> ({B/R} can be paid with either {B} or {R}.)
> {3}{B}, Discard a card: Target creature gets -2/-2 until end of turn.
> {3}{R}: Create a 2/1 red Goblin creature token with haste. Exile it at the beginning of the next end step.

---

### C137
**Longshot Squad** {3}{G} — Creature — Dog Archer 3/3
> Outlast {1}{G} ({1}{G}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
> Each creature you control with a +1/+1 counter on it has reach. (A creature with reach can block creatures with flying.)

The engine says it looks for: `counters`

**P137a** — for `counters` the engine would bring:
**Altered Ego** {X}{2}{G}{U} — Creature — Shapeshifter 0/0
> This spell can't be countered.
> You may have this creature enter as a copy of any creature on the battlefield, except it enters with X additional +1/+1 counters on it.

**P137b** — for `counters` the engine would bring:
**River Heralds' Boon** {1}{G} — Instant
> Put a +1/+1 counter on target creature and a +1/+1 counter on up to one target Merfolk.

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
**Phyrexian Warhorse** {3}{B} — Creature — Phyrexian Horse 3/3
> Kicker {W} (You may pay an additional {W} as you cast this spell.)
> When this creature enters, if it was kicked, create a 1/1 white Soldier creature token.
> {1}, Sacrifice another creature: This creature gets +2/+1 until end of turn.

---

### C139
**War of the Last Alliance** {3}{W} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I, II — Search your library for a legendary creature card, reveal it, put it into your hand, then shuffle.
> III — Creatures you control gain double strike until end of turn. The Ring tempts you.

The engine says it looks for: `ring`

**P139a** — for `ring` the engine would bring:
**Samwise the Stouthearted** {1}{W} — Legendary Creature — Halfling Peasant 2/1
> Flash
> When Samwise enters, choose up to one target permanent card in your graveyard that was put there from the battlefield this turn. Return it to your hand. Then the Ring tempts you.

**P139b** — for `ring` the engine would bring:
**Stalwarts of Osgiliath** {4}{W} — Creature — Human Soldier 4/3
> When this creature enters, the Ring tempts you.
> Whenever you draw your second card each turn, put a +1/+1 counter on this creature.

---

### C140
**Denzilore Fatehold** {1}{W}{U}{U} — Legendary Creature — Elder Sphinx 3/4
> Flash
> Flying
> Whenever you scry or surveil, put a +1/+1 counter on each creature you control.

The engine says it looks for: `scry`, `tokens`, `fixing`

**P140a** — for `scry` the engine would bring:
**Glassblower's Puzzleknot** {2} — Artifact
> When this artifact enters, scry 2, then you get {E}{E}. (You get two energy counters. To scry 2, look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
> {2}{U}, Sacrifice this artifact: Scry 2, then you get {E}{E}.

**P140b** — for `scry` the engine would bring:
**Ugin's Insight** {3}{U}{U} — Sorcery
> Scry X, where X is the greatest mana value among permanents you control, then draw three cards.

**P140c** — for `fixing` the engine would bring:
**Patriar's Seal** {3} — Artifact
> {T}: Add one mana of any color.
> {1}, {T}: Untap target legendary creature you control.

**P140d** — for `fixing` the engine would bring:
**Summon: Yojimbo** {3}{W} — Enchantment Creature — Saga Samurai 5/5
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I — Exile target artifact, enchantment, or tapped creature an opponent controls.
> II, III — Until your next turn, creatures can't attack you unless their controller pays {2} for each of those creatures.
> IV — Create X Treasure tokens, where X is the number of opponents who control a creature with power 4 or greater.
> Vigilance

**P140e** — for `tokens` the engine would bring:
**Sphinx of False Conclusions** {2}{U}{U} — Creature — Sphinx Illusion 4/2
> Flash
> Flying
> Whenever this creature attacks, draw a card, then discard a card.
> When this creature dies, if it isn't a token, create a token that's a copy of it.

**P140f** — for `tokens` the engine would bring:
**Reigning Victor** {2/R}{2/W}{2/B} — Creature — Orc Warrior 3/3
> Mobilize 1 (Whenever this creature attacks, create a tapped and attacking 1/1 red Warrior creature token. Sacrifice it at the beginning of the next end step.)
> When this creature enters, target creature gets +1/+0 and gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

---

### C141
**Dogged Detective** {1}{B} — Creature — Human Rogue 2/1
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> Whenever an opponent draws their second card each turn, you may return this card from your graveyard to your hand.

The engine says it looks for: `mill`, `discard`, `graveyard-ability`, `opp-draw`

**P141a** — for `opp-draw` the engine would bring:
**Dimir Guildmage** {U/B}{U/B} — Creature — Human Wizard 2/2
> ({U/B} can be paid with either {U} or {B}.)
> {3}{U}: Target player draws a card. Activate only as a sorcery.
> {3}{B}: Target player discards a card. Activate only as a sorcery.

**P141b** — for `opp-draw` the engine would bring:
**Niv-Mizzet, Guildpact** {W}{U}{B}{R}{G} — Legendary Creature — Dragon Avatar 6/6
> Flying, hexproof from multicolored
> Whenever Niv-Mizzet deals combat damage to a player, it deals X damage to any target, target player draws X cards, and you gain X life, where X is the number of different color pairs among permanents you control that are exactly two colors.

**P141c** — for `discard` the engine would bring:
**Ruthless Disposal** {4}{B} — Sorcery
> As an additional cost to cast this spell, discard a card and sacrifice a creature.
> Two target creatures each get -13/-13 until end of turn.

**P141d** — for `discard` the engine would bring:
**Stinging Vitriol** {B}{R} — Sorcery
> Stinging Vitriol deals 2 damage to target opponent. That player reveals their hand. You choose a nonland card from it. They discard that card.

**P141e** — for `graveyard-ability` the engine would bring:
**Sandman's Quicksand** {1}{B}{B} — Sorcery
> Mayhem {3}{B} (You may cast this card from your graveyard for {3}{B} if you discarded it this turn. Timing rules still apply.)
> All creatures get -2/-2 until end of turn. If this spell's mayhem cost was paid, creatures your opponents control get -2/-2 until end of turn instead.

**P141f** — for `graveyard-ability` the engine would bring:
**Ichor Drinker** {B} — Creature — Phyrexian Vampire 1/1
> Lifelink
> {B}, Exile this card from your graveyard: Incubate 2. Activate only as a sorcery. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

---

### C142
**Disa the Restless** {2}{B}{R}{G} — Legendary Creature — Human Scout 5/6
> Whenever a Lhurgoyf permanent card is put into your graveyard from anywhere other than the battlefield, put it onto the battlefield.
> Whenever one or more creatures you control deal combat damage to a player, create a Tarmogoyf token.

The engine says it looks for: `tribe-lhurgoyf`, `discard`, `mill`, `evasion`, `attackers`, `fixing`

**P142a** — for `tribe-lhurgoyf` the engine would bring:
**Changeling Wayfinder** {3} — Creature — Shapeshifter 1/2
> Changeling (This card is every creature type.)
> When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

**P142b** — for `tribe-lhurgoyf` the engine would bring:
**Changeling Outcast** {B} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> This creature can't block and can't be blocked.

**P142c** — for `evasion` the engine would bring:
**Pest Mascot** {1}{B}{G} — Creature — Pest Ape 2/3
> Trample
> Whenever you gain life, put a +1/+1 counter on this creature.

**P142d** — for `evasion` the engine would bring:
**Festerhide Boar** {3}{G} — Creature — Boar 3/3
> Trample
> Morbid — This creature enters with two +1/+1 counters on it if a creature died this turn.

**P142e** — for `discard` the engine would bring:
**Bog Witch** {2}{B} — Creature — Human Spellshaper 1/1
> {B}, {T}, Discard a card: Add {B}{B}{B}.

**P142f** — for `discard` the engine would bring:
**Fissure Wizard** {1}{R} — Creature — Goblin Wizard 2/1
> When this creature enters, you may discard a card. If you do, draw a card.

---

### C143
**Geyserfield Stalker** {4}{B} — Creature — Elemental 3/2
> Menace (This creature can't be blocked except by two or more creatures.)
> Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.

The engine says it looks for: `landfall`

**P143a** — for `landfall` the engine would bring:
**H.E.R.B.I.E. Scout Unit** {4} — Artifact Creature — Robot Scout 2/1
> Flying
> When this creature enters, draw a card, then you may put a land card from your hand onto the battlefield tapped.

**P143b** — for `landfall` the engine would bring:
**Scampering Surveyor** {4} — Artifact Creature — Gnome 3/2
> When this creature enters, search your library for a basic land card or Cave card, put it onto the battlefield tapped, then shuffle.

---

### C144
**Gollum, Patient Plotter** {1}{B} — Legendary Creature — Halfling Horror 3/1
> When Gollum leaves the battlefield, the Ring tempts you.
> {B}, Sacrifice a creature: Return this card from your graveyard to your hand. Activate only as a sorcery.

The engine says it looks for: `death-trigger`, `discard`, `mill`, `tokens`, `ring`, `sacrifice-fodder`, `death-payoff`

**P144a** — for `death-trigger` the engine would bring:
**Accursed Witch // Infectious Curse** {3}{B} — Creature — Human Shaman // Enchantment — Aura Curse 4/2
> Spells your opponents cast that target this creature cost {1} less to cast.
> When this creature dies, return it to the battlefield transformed under your control attached to target opponent. // Enchant player
> Spells you cast that target enchanted player cost {1} less to cast.
> At the beginning of enchanted player's upkeep, that player loses 1 life and you gain 1 life.

**P144b** — for `death-trigger` the engine would bring:
**Hobbling Zombie** {2}{B} — Creature — Zombie 2/2
> Deathtouch
> When this creature dies, create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)

**P144c** — for `ring` the engine would bring:
**Sméagol, Helpful Guide** {1}{B}{G} — Legendary Creature — Halfling Horror 4/2
> At the beginning of your end step, if a creature died under your control this turn, the Ring tempts you.
> Whenever the Ring tempts you, target opponent reveals cards from the top of their library until they reveal a land card. Put that card onto the battlefield tapped under your control and the rest into their graveyard.

**P144d** — for `ring` the engine would bring:
**Claim the Precious** {1}{B}{B} — Sorcery
> Destroy target creature. The Ring tempts you.

**P144e** — for `discard` the engine would bring:
**Hazoret's Monument** {3} — Legendary Artifact
> Red creature spells you cast cost {1} less to cast.
> Whenever you cast a creature spell, you may discard a card. If you do, draw a card.

**P144f** — for `discard` the engine would bring:
**Flamecache Gecko** {1}{R} — Creature — Lizard Warlock 2/2
> When this creature enters, if an opponent lost life this turn, add {B}{R}.
> {1}{R}, Discard a card: Draw a card.

---

### C145
**Necromancer's Magemark** {2}{B} — Enchantment — Aura
> Enchant creature
> Creatures you control that are enchanted get +1/+1.
> If a creature you control that's enchanted would die, return it to its owner's hand instead.

The engine says it looks for: `auras`

**P145a** — for `auras` the engine would bring:
**Gift of Doom** {4}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature has deathtouch and indestructible.
> Morph—Sacrifice another creature. (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
> As this Aura is turned face up, you may attach it to a creature.

**P145b** — for `auras` the engine would bring:
**Gift of Fangs** {B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 as long as it's a Vampire. Otherwise, it gets -2/-2.

---

### C146
**Baron Bertram Graywater** {2}{W}{B} — Legendary Creature — Vampire Noble 3/4
> Whenever one or more tokens you control enter, create a 1/1 black Vampire Rogue creature token with lifelink. This ability triggers only once each turn.
> {1}{B}, Sacrifice another creature or artifact: Draw a card.

The engine says it looks for: `tokens`, `death-trigger`, `has:card+tokens|artifact-tokens`, `sacrifice-fodder`, `death-payoff`, `artifact-tokens`

**P146a** — for `death-payoff` the engine would bring:
**Bastion of Remembrance** {2}{B} — Enchantment
> When this enchantment enters, create a 1/1 white Human Soldier creature token.
> Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.

**P146b** — for `death-payoff` the engine would bring:
**Body Dropper** {B}{R} — Creature — Devil Warrior 2/2
> Whenever you sacrifice another creature, put a +1/+1 counter on this creature.
> {B}{R}, Sacrifice another creature: This creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)

**P146c** — for `death-trigger` the engine would bring:
**Friendly Teddy** {2} — Artifact Creature — Bear Toy 2/2
> When this creature dies, each player draws a card.

**P146d** — for `death-trigger` the engine would bring:
**Star Pupil** {W} — Creature — Human Wizard 0/0
> This creature enters with a +1/+1 counter on it.
> When this creature dies, put its counters on target creature you control.

**P146e** — for `sacrifice-fodder` the engine would bring:
**Selfless Police Captain** {1}{W} — Creature — Human Detective 1/1
> This creature enters with a +1/+1 counter on it.
> When this creature leaves the battlefield, put its +1/+1 counters on target creature you control.

**P146f** — for `sacrifice-fodder` the engine would bring:
**Endrek Sahr, Master Breeder** {4}{B} — Legendary Creature — Human Wizard 2/2
> Whenever you cast a creature spell, create X 1/1 black Thrull creature tokens, where X is that spell's mana value.
> When you control seven or more Thrulls, sacrifice Endrek Sahr.

---

### C147
**Battle Cry Goblin** {1}{R} — Creature — Goblin 2/2
> {1}{R}: Goblins you control get +1/+0 and gain haste until end of turn.
> Pack tactics — Whenever this creature attacks, if you attacked with creatures with total power 6 or greater this combat, create a 1/1 red Goblin creature token that's tapped and attacking.

The engine says it looks for: `tribe-goblin`, `buff`

**P147a** — for `tribe-goblin` the engine would bring:
**Nimble Birdsticker** {2}{R} — Creature — Goblin 2/3
> Reach (This creature can block creatures with flying.)

**P147b** — for `tribe-goblin` the engine would bring:
**Goblin Glory Chaser** {R} — Creature — Goblin Warrior 1/1
> Renown 1 (When this creature deals combat damage to a player, if it isn't renowned, put a +1/+1 counter on it and it becomes renowned.)
> As long as this creature is renowned, it has menace. (It can't be blocked except by two or more creatures.)

**P147c** — for `buff` the engine would bring:
**Invasion of Mercadia // Kyren Flamewright** {1}{R} — Battle — Siege // Creature — Goblin Spellshaper
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, you may discard a card. If you do, draw two cards. // {2}{R}, {T}, Discard a card: Create two 1/1 blue and red Elemental creature tokens. Creatures you control get +1/+0 and gain haste until end of turn.

**P147d** — for `buff` the engine would bring:
**Martial Glory** {R}{W} — Instant
> Target creature gets +3/+0 until end of turn.
> Target creature gets +0/+3 until end of turn.

---

### C148
**Catapult Fodder // Catapult Captain** {2}{B} — Creature — Zombie // Creature — Zombie 1/5
> At the beginning of combat on your turn, if you control three or more creatures that each have toughness greater than their power, transform this creature. // {2}{B}, {T}, Sacrifice another creature: Target opponent loses life equal to the sacrificed creature's toughness.

The engine says it looks for: `high-toughness`, `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`

**P148a** — for `high-toughness` the engine would bring:
**Lagomos, Hand of Hatred** {1}{B}{R} — Legendary Creature — Human Shaman 1/3
> At the beginning of combat on your turn, create a 2/1 red Elemental creature token with trample and haste. Sacrifice it at the beginning of the next end step.
> {T}: Search your library for a card, put it into your hand, then shuffle. Activate only if five or more creatures died this turn.

**P148b** — for `high-toughness` the engine would bring:
**Kamber, the Plunderer** {3}{B} — Legendary Creature — Vampire Rogue 3/4
> Partner with Laurine, the Diversion (When this creature enters, target player may put Laurine into their hand from their library, then shuffle.)
> Lifelink
> Whenever a creature an opponent controls dies, you gain 1 life and create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P148c** — for `tokens` the engine would bring:
**Bolg of the North** {3}{B}{R} — Legendary Creature — Goblin Soldier 5/5
> When Bolg enters, you may sacrifice another creature. When you do, Bolg deals damage equal to that creature's power to another target creature. If excess damage was dealt this way, amass Goblins X, where X is that excess damage. (Put X +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

**P148d** — for `tokens` the engine would bring:
**Nested Ghoul** {3}{B}{B} — Creature — Phyrexian Zombie Warrior 4/2
> Whenever a source deals damage to this creature, create a 2/2 black Phyrexian Zombie creature token.

**P148e** — for `death-trigger` the engine would bring:
**Enduring Tenacity** {2}{B}{B} — Enchantment Creature — Snake Glimmer 4/3
> Whenever you gain life, target opponent loses that much life.
> When Enduring Tenacity dies, if it was a creature, return it to the battlefield under its owner's control. It's an enchantment. (It's not a creature.)

**P148f** — for `death-trigger` the engine would bring:
**Dreadhorde Butcher** {B}{R} — Creature — Zombie Warrior 1/1
> Haste
> Whenever this creature deals combat damage to a player or planeswalker, put a +1/+1 counter on this creature.
> When this creature dies, it deals damage equal to its power to any target.

---

### C149
**Coordinated Barrage** {W} — Instant
> Choose a creature type. Coordinated Barrage deals damage to target attacking or blocking creature equal to the number of permanents you control of the chosen type.

The engine says it looks for: `tribe-any`

**P149a** — for `tribe-any` the engine would bring:
**Master of Diversion** {2}{W} — Creature — Human Scout 2/2
> Whenever this creature attacks, tap target creature defending player controls.

**P149b** — for `tribe-any` the engine would bring:
**Relentless X-ATM092** {6} — Artifact Creature — Robot Spider 6/5
> This creature can't be blocked except by three or more creatures.
> {8}: Return this card from your graveyard to the battlefield tapped with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)

---

### C150
**Blight Pile** {1}{B} — Creature — Phyrexian 3/3
> Defender
> {2}{B}, {T}: Each opponent loses X life, where X is the number of creatures with defender you control.

The engine says it looks for: `defender`

**P150a** — for `defender` the engine would bring:
**Roving Keep** {7} — Artifact Creature — Wall 5/7
> Defender
> {7}: This creature gets +2/+0 and gains trample until end of turn. It can attack this turn as though it didn't have defender.

**P150b** — for `defender` the engine would bring:
**Consulate Skygate** {2} — Artifact Creature — Wall 0/4
> Defender
> Reach (This creature can block creatures with flying.)

---

### C151
**Bladeback Sliver** {1}{R} — Creature — Sliver 2/2
> Hellbent — As long as you have no cards in hand, Sliver creatures you control have "{T}: This creature deals 1 damage to target player or planeswalker."

The engine says it looks for: `tribe-sliver`, `discard`, `empty-hand`

**P151a** — for `discard` the engine would bring:
**Serum-Core Chimera** {2}{U}{R} — Creature — Phyrexian Chimera 2/4
> Flying
> Whenever you cast a noncreature spell, put an oil counter on this creature.
> Remove three oil counters from this creature: Draw a card. Then you may discard a nonland card. When you discard a card this way, this creature deals 3 damage to target creature or planeswalker. Activate only as a sorcery.

**P151b** — for `discard` the engine would bring:
**Summon: G.F. Ifrit** {2}{R} — Enchantment Creature — Saga Demon 3/2
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I, II — You may discard a card. If you do, draw a card.
> III, IV — Add {R}.

**P151c** — for `empty-hand` the engine would bring:
**Cackling Flames** {3}{R} — Instant
> Cackling Flames deals 3 damage to any target.
> Hellbent — Cackling Flames deals 5 damage instead if you have no cards in hand.

**P151d** — for `empty-hand` the engine would bring:
**Taste for Mayhem** {R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+0.
> Hellbent — Enchanted creature gets an additional +2/+0 as long as you have no cards in hand.

**P151e** — for `tribe-sliver` the engine would bring:
**Three Tree Mascot** {2} — Artifact Creature — Shapeshifter 2/1
> Changeling (This card is every creature type.)
> {1}: Add one mana of any color. Activate only once each turn.

**P151f** — for `tribe-sliver` the engine would bring:
**Blur Sliver** {2}{R} — Creature — Sliver 2/2
> Sliver creatures you control have haste. (They can attack and {T} as soon as they come under your control.)

---

### C152
**Scurry Oak** {2}{G} — Creature — Treefolk 1/2
> Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
> Whenever one or more +1/+1 counters are put on this creature, you may create a 1/1 green Squirrel creature token.

The engine says it looks for: `counter-giver`, `proliferate`

**P152a** — for `counter-giver` the engine would bring:
**Shrewd Storyteller** {1}{G}{W} — Creature — Human Survivor 3/3
> Survival — At the beginning of your second main phase, if this creature is tapped, put a +1/+1 counter on target creature.

**P152b** — for `counter-giver` the engine would bring:
**Expanding Ooze** {1}{B}{G} — Creature — Ooze 3/3
> {B}{G}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
> Whenever this creature attacks, put a +1/+1 counter on target modified creature you control. (Equipment, Auras you control, and counters are modifications.)

**P152c** — for `proliferate` the engine would bring:
**Carnivorous Canopy** {2}{G} — Sorcery
> Destroy target artifact, enchantment, or creature with flying. If that permanent's mana value was 3 or less, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P152d** — for `proliferate` the engine would bring:
**Tainted Observer** {1}{G}{U} — Creature — Phyrexian Bird 2/3
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> Whenever another creature you control enters, you may pay {2}. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C153
**Silkbind Faerie** {2}{W/U} — Creature — Faerie Rogue 1/3
> Flying
> {1}{W/U}, {Q}: Tap target creature. ({Q} is the untap symbol.)

The engine says it looks for: `taps-own`

**P153a** — for `taps-own` the engine would bring:
**Sure-Footed Infiltrator** {3}{U} — Creature — Merfolk Rogue 2/3
> Tap another untapped Rogue you control: This creature can't be blocked this turn.
> Whenever this creature deals combat damage to a player, draw a card.

**P153b** — for `taps-own` the engine would bring:
**Unswerving Sloth** {3}{W}{W} — Creature — Sloth Mount 5/5
> Whenever this creature attacks while saddled, it gains indestructible until end of turn. Untap all creatures you control.
> Saddle 4 (Tap any number of other creatures you control with total power 4 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

---

### C154
**Sound the Call** {2}{G} — Sorcery
> Create a 1/1 green Wolf creature token. It has "This token gets +1/+1 for each card named Sound the Call in each graveyard."

The engine says it looks for: `card:Sound_the_Call`

(no card in the pool supplies `card:Sound_the_Call`)

---

### C155
**Bloodforged Battle-Axe** {1} — Artifact — Equipment
> Equipped creature gets +2/+0.
> Whenever equipped creature deals combat damage to a player, create a token that's a copy of this Equipment.
> Equip {2}

The engine says it looks for: `evasion-granting`, `evasion`

**P155a** — for `evasion` the engine would bring:
**Dutiful Griffin** {3}{W}{W} — Creature — Griffin 4/4
> Flying
> {2}{W}, Sacrifice two enchantments: Return this card from your graveyard to your hand.

**P155b** — for `evasion` the engine would bring:
**Soul of Emancipation** {4}{G}{W}{U} — Creature — Avatar 5/7
> When this creature enters, destroy up to three other target nonland permanents. For each of those permanents, its controller creates a 3/3 white Angel creature token with flying.

**P155c** — for `evasion-granting` the engine would bring:
**Elder Mastery** {3}{U}{B}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +3/+3 and has flying.
> Whenever enchanted creature deals damage to a player, that player discards two cards.

**P155d** — for `evasion-granting` the engine would bring:
**Detective's Phoenix** {2}{R} — Enchantment Creature — Phoenix 2/2
> Bestow—{R}, Collect evidence 6. (To pay this bestow cost, pay {R} and exile cards with total mana value 6 or greater from your graveyard.)
> Flying, haste
> Enchanted creature gets +2/+2 and has flying and haste.
> You may cast this card from your graveyard using its bestow ability.

---

### C156
**Verrak, Warped Sengir** {1}{W}{B} — Legendary Creature — Vampire 2/2
> Flying, deathtouch, lifelink
> Whenever you activate an ability that isn't a mana ability, if life was paid to activate it, you may pay that much life again. If you do, copy that ability. You may choose new targets for the copy.

The engine says it looks for: `activated-ability`, `pays-life`

**P156a** — for `activated-ability` the engine would bring:
**Curious Farm Animals** {W} — Creature — Boar Elk Bird Ox 1/1
> When this creature dies, you gain 3 life.
> {2}, Sacrifice this creature: Destroy up to one target artifact or enchantment.

**P156b** — for `activated-ability` the engine would bring:
**Swarm Guildmage** {B}{G} — Creature — Elf Shaman 2/2
> {4}{B}, {T}: Creatures you control get +1/+0 and gain menace until end of turn. (They can't be blocked except by two or more creatures.)
> {1}{G}, {T}: You gain 2 life.

**P156c** — for `pays-life` the engine would bring:
**Lim-Dûl's Vault** {U}{B} — Instant
> Look at the top five cards of your library. As many times as you choose, you may pay 1 life, put those cards on the bottom of your library in any order, then look at the top five cards of your library. Then shuffle and put the last cards you looked at this way on top in any order.

**P156d** — for `pays-life` the engine would bring:
**Beledros Witherbloom** {5}{B}{G} — Legendary Creature — Elder Dragon 4/4
> Flying
> At the beginning of each upkeep, create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."
> Pay 10 life: Untap all lands you control. Activate only once each turn.

---

### C157
**Sage of the Fang** {2}{G} — Creature — Human Druid 2/2
> When this creature enters, put a +1/+1 counter on target creature.
> Renew — {3}{G}, Exile this card from your graveyard: Put a +1/+1 counter on target creature, then double the number of +1/+1 counters on that creature. Activate only as a sorcery.

The engine says it looks for: `counters`, `discard`, `mill`

**P157a** — for `counters` the engine would bring:
**Explorer's Cache** {1}{G} — Artifact
> This artifact enters with two +1/+1 counters on it.
> Whenever a creature you control with a +1/+1 counter on it dies, put a +1/+1 counter on this artifact.
> {T}: Move a +1/+1 counter from this artifact onto target creature. Activate only as a sorcery.

**P157b** — for `counters` the engine would bring:
**Saurian Symbiote** {3}{G} — Creature — Fungus Dinosaur 2/3
> Reach (This creature can block creatures with flying.)
> When this creature enters, choose one —
> • Put a +1/+1 counter on this creature.
> • Create a 1/1 green Saproling creature token.

**P157c** — for `mill` the engine would bring:
**Rakshasa's Bargain** {2/B}{2/G}{2/U} — Instant
> Look at the top four cards of your library. Put two of them into your hand and the rest into your graveyard.

**P157d** — for `mill` the engine would bring:
**Wondrous Crucible** {7} — Artifact
> Permanents you control have ward {2}.
> At the beginning of your end step, mill two cards, then exile a nonland card at random from your graveyard. Copy it. You may cast the copy without paying its mana cost. (A copy of a permanent spell becomes a token.)

**P157e** — for `discard` the engine would bring:
**Skeleton Key** {1} — Artifact — Equipment
> Equipped creature has skulk. (It can't be blocked by creatures with greater power.)
> Whenever equipped creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Equip {2}

**P157f** — for `discard` the engine would bring:
**Zephyr Boots** {1} — Artifact — Equipment
> Equipped creature has flying.
> Whenever equipped creature deals combat damage to a player, draw a card, then discard a card.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C158
**King of the Oathbreakers** {2}{W}{B} — Legendary Creature — Spirit Noble 3/3
> Flying
> Whenever King of the Oathbreakers or another Spirit you control becomes the target of a spell, it phases out. (Treat it and anything attached to it as though they don't exist until your next turn.)
> Whenever King of the Oathbreakers or another Spirit you control phases in, create a tapped 1/1 white Spirit creature token with flying.

The engine says it looks for: `tribe-spirit`, `heroic`

**P158a** — for `heroic` the engine would bring:
**Sugar Rush** {1}{B} — Instant
> Target creature gets +3/+0 until end of turn.
> Draw a card.

**P158b** — for `heroic` the engine would bring:
**Solid Footing** {W} — Enchantment — Aura
> Flash
> Enchant creature
> Enchanted creature gets +1/+1.
> As long as enchanted creature has vigilance, it assigns combat damage equal to its toughness rather than its power.

**P158c** — for `tribe-spirit` the engine would bring:
**Beckoning Will-o'-Wisp** {2}{W} — Creature — Spirit 1/3
> Flying
> Lure the Unwary — At the beginning of combat on your turn, choose an opponent.
> Creatures attacking the last chosen player get +1/+0.

**P158d** — for `tribe-spirit` the engine would bring:
**Kaya the Inexorable** {3}{W}{B} — Legendary Planeswalker — Kaya
> +1: Put a ghostform counter on up to one target nontoken creature. It gains "When this creature dies or is put into exile, return it to its owner's hand and create a 1/1 white Spirit creature token with flying."
> −3: Exile target nonland permanent.
> −7: You get an emblem with "At the beginning of your upkeep, you may cast a legendary spell from your hand, from your graveyard, or from among cards you own in exile without paying its mana cost."

---

### C159
**Quickling** {1}{U} — Creature — Faerie Rogue 2/2
> Flash (You may cast this spell any time you could cast an instant.)
> Flying
> When this creature enters, sacrifice it unless you return another creature you control to its owner's hand.

The engine says it looks for: `etb`, `has:creature+etb`

**P159a** — for `etb` the engine would bring:
**Cascade Seer** {3}{U} — Creature — Merfolk Wizard 3/3
> When this creature enters, scry X, where X is the number of creatures in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

**P159b** — for `etb` the engine would bring:
**Mulldrifter** {4}{U} — Creature — Elemental 2/2
> Flying
> When this creature enters, draw two cards.
> Evoke {2}{U} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

**P159c** — for `has:creature+etb` the engine would bring:
**Corpse Appraiser** {U}{B}{R} — Creature — Vampire Rogue 3/3
> When this creature enters, exile up to one target creature card from a graveyard. If a card is put into exile this way, look at the top three cards of your library, then put one of those cards into your hand and the rest into your graveyard.

**P159d** — for `has:creature+etb` the engine would bring:
**Stadium Tidalmage** {2}{U}{R} — Creature — Djinn Sorcerer 4/4
> Whenever this creature enters or attacks, you may draw a card. If you do, discard a card.

---

### C160
**Naya Sojourners** {2}{R}{G}{W} — Creature — Elf Shaman 5/3
> When you cycle this card and when this creature dies, you may put a +1/+1 counter on target creature.
> Cycling {2}{G} ({2}{G}, Discard this card: Draw a card.)

The engine says it looks for: `sac-outlet`, `fixing`

**P160a** — for `fixing` the engine would bring:
**Meticulous Artisan** {3}{R} — Creature — Djinn Artificer 3/3
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P160b** — for `fixing` the engine would bring:
**Class-F Shuttlecraft** {3} — Artifact — Spacecraft 2/4
> {T}: Add one mana of any color.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 6+.)
> 6+ | Flying, vigilance

**P160c** — for `sac-outlet` the engine would bring:
**Ahn-Crop Invader** {2}{R} — Creature — Zombie Minotaur Warrior 2/2
> During your turn, this creature has first strike.
> {1}, Sacrifice another creature: This creature gets +2/+0 until end of turn.

**P160d** — for `sac-outlet` the engine would bring:
**Elite Headhunter** {B/R}{B/R}{B/R}{B/R} — Creature — Human Knight 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> {B/R}{B/R}{B/R}, Sacrifice another creature or an artifact: This creature deals 2 damage to target creature or planeswalker.

---

### C161
**Liliana's Indignation** {X}{B} — Sorcery
> Mill X cards. Target player loses 2 life for each creature card put into your graveyard this way.

The engine says it looks for: `graveyard`, `graveyard-ability`

**P161a** — for `graveyard` the engine would bring:
**Razormane Masticore** {5} — Artifact Creature — Masticore 5/5
> First strike (This creature deals combat damage before creatures without first strike.)
> At the beginning of your upkeep, sacrifice this creature unless you discard a card.
> At the beginning of your draw step, you may have this creature deal 3 damage to target creature.

**P161b** — for `graveyard` the engine would bring:
**Inkling Mascot** {W}{B} — Creature — Inkling Cat 2/2
> Repartee — Whenever you cast an instant or sorcery spell that targets a creature, this creature gains flying until end of turn. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P161c** — for `graveyard-ability` the engine would bring:
**Abzan Devotee** {1}{B} — Creature — Dog Cleric 2/1
> {1}: Add {W}, {B}, or {G}. Activate only once each turn.
> {2}{B}: Return this card from your graveyard to your hand.

**P161d** — for `graveyard-ability` the engine would bring:
**Swarm, Being of Bees** {2}{B} — Legendary Creature — Insect Villain 2/2
> Flash
> Flying
> Mayhem {B} (You may cast this card from your graveyard for {B} if you discarded it this turn. Timing rules still apply.)

---

### C162
**Windstorm Drake** {4}{U} — Creature — Drake 3/3
> Flying
> Other creatures you control with flying get +1/+0.

The engine says it looks for: `fliers`

**P162a** — for `fliers` the engine would bring:
**Thopter Mechanic** {1}{U} — Creature — Human Artificer 2/1
> Whenever you draw your second card each turn, put a +1/+1 counter on this creature.
> When this creature dies, create a 1/1 colorless Thopter artifact creature token with flying.

**P162b** — for `fliers` the engine would bring:
**Subtlety** {2}{U}{U} — Creature — Elemental Incarnation 3/3
> Flash
> Flying
> When this creature enters, choose up to one target creature spell or planeswalker spell. Its owner puts it on their choice of the top or bottom of their library.
> Evoke—Exile a blue card from your hand.

---

### C163
**Goliath Hatchery** {4}{G}{G} — Enchantment
> When this enchantment enters, create two 3/3 green Phyrexian Beast creature tokens with toxic 1. (Players dealt combat damage by them also get a poison counter.)
> Corrupted — At the beginning of your upkeep, if an opponent has three or more poison counters, choose a creature you control, then draw cards equal to its total toxic value.

The engine says it looks for: `poison`

**P163a** — for `poison` the engine would bring:
**Ichorspit Basilisk** {2}{G} — Creature — Phyrexian Basilisk 1/3
> Deathtouch
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)

**P163b** — for `poison` the engine would bring:
**Glissa's Retriever** {5}{G} — Creature — Phyrexian Beast 6/6
> Haste, toxic 3 (Players dealt combat damage by this creature also get three poison counters.)
> This creature can't be blocked by creatures with power 2 or less.
> Corrupted — When this creature dies, exile it. When you do, return up to X target cards from your graveyard to your hand, where X is the number of opponents who have three or more poison counters.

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
**Chimney Rabble** {3}{R} — Creature — Phyrexian Goblin Warrior 3/3
> Haste
> When this creature enters, create a 1/1 red Phyrexian Goblin creature token.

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
**Forbidden Alchemy** {2}{U} — Instant
> Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard.
> Flashback {6}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P165d** — for `mill` the engine would bring:
**Pilfered Plans** {1}{U}{B} — Sorcery
> Target player mills two cards. Draw two cards.

**P165e** — for `graveyard` the engine would bring:
**Uurg, Spawn of Turg** {B}{B}{G} — Legendary Creature — Frog Beast */5
> Uurg's power is equal to the number of land cards in your graveyard.
> At the beginning of your upkeep, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)
> {B}{G}, Sacrifice a land: You gain 2 life.

**P165f** — for `graveyard` the engine would bring:
**Tinybones Joins Up** {B} — Legendary Enchantment
> When Tinybones Joins Up enters, any number of target players each discard a card.
> Whenever a legendary creature you control enters, any number of target players each mill a card and lose 1 life.

---

### C166
**Kor, Cause of Vengeance** {1}{R}{W}{B} — Legendary Creature — Klingon Warrior Officer 4/4
> Whenever you attack, you may sacrifice another creature. If you do, draw a card, then Klingons and Warriors you control get +2/+2 until end of turn.

The engine says it looks for: `tokens`, `tribe-warrior`, `attackers`, `sacrifice-fodder`, `death-payoff`, `fixing`

**P166a** — for `attackers` the engine would bring:
**Vinereap Mentor** {B}{G} — Creature — Squirrel Druid 3/2
> When this creature enters or dies, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P166b** — for `attackers` the engine would bring:
**Gideon the Oathless** {2}{B} — Legendary Creature — Human Mercenary 3/3
> Ward—Discard a card.
> Whenever a creature an opponent controls enters, Gideon deals 1 damage to that player.
> Whenever an opponent activates a loyalty ability, Gideon deals 1 damage to that player.

**P166c** — for `tribe-warrior` the engine would bring:
**Honored Crop-Captain** {R}{W} — Creature — Human Warrior 3/2
> Whenever this creature attacks, other attacking creatures get +1/+0 until end of turn.

**P166d** — for `tribe-warrior` the engine would bring:
**Koll, the Forgemaster** {R}{W} — Legendary Creature — Dwarf Warrior 2/2
> Whenever another nontoken creature you control dies, if it was enchanted or equipped, return it to its owner's hand.
> Creature tokens you control that are enchanted or equipped get +1/+1.

**P166e** — for `sacrifice-fodder` the engine would bring:
**Alistair, the Brigadier** {1}{G}{W}{U} — Legendary Creature — Human Soldier 3/3
> Whenever you cast a historic spell, create a 1/1 white Soldier creature token. (Artifacts, legendaries, and Sagas are historic.)
> Whenever Alistair attacks, you may pay {8}. If you do, creatures you control get +X/+X until end of turn, where X is the number of historic permanents you control.

**P166f** — for `sacrifice-fodder` the engine would bring:
**Evangel of Heliod** {4}{W}{W} — Creature — Human Cleric 1/3
> When this creature enters, create a number of 1/1 white Soldier creature tokens equal to your devotion to white. (Each {W} in the mana costs of permanents you control counts toward your devotion to white.)

---

### C167
**Disturbing Mirth** {B}{R} — Enchantment
> When this enchantment enters, you may sacrifice another enchantment or creature. If you do, draw two cards.
> When you sacrifice this enchantment, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

The engine says it looks for: `sacrifice-fodder`, `death-trigger`

**P167a** — for `death-trigger` the engine would bring:
**Gnawing Vermin** {B} — Creature — Rat 1/1
> When this creature enters, target player mills two cards.
> When this creature dies, target creature you don't control gets -1/-1 until end of turn.

**P167b** — for `death-trigger` the engine would bring:
**Grief Tyrant** {5}{B/R} — Creature — Horror 8/8
> This creature enters with four -1/-1 counters on it.
> When this creature dies, put a -1/-1 counter on target creature for each -1/-1 counter on this creature.

**P167c** — for `sacrifice-fodder` the engine would bring:
**Drey Keeper** {3}{B}{G} — Creature — Elf Druid 2/2
> When this creature enters, create two 1/1 green Squirrel creature tokens.
> {3}{B}: Squirrels you control get +1/+0 and gain menace until end of turn.

**P167d** — for `sacrifice-fodder` the engine would bring:
**Drainpipe Vermin** {B} — Creature — Rat 1/1
> When this creature dies, you may pay {B}. If you do, target player discards a card.

---

### C168
**Suntouched Myr** {3} — Artifact Creature — Myr 0/0
> Sunburst (This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.)

The engine says it looks for: `five-color`

**P168a** — for `five-color` the engine would bring:
**Dependable Quinjet** {3} — Artifact — Vehicle 3/3
> Flying
> {T}: Add one mana of any color.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

**P168b** — for `five-color` the engine would bring:
**Energy Refractor** {2} — Artifact
> When this artifact enters, draw a card.
> {2}: Add one mana of any color.

---

### C169
**Animation Module** {1} — Artifact
> Whenever one or more +1/+1 counters are put on a permanent you control, you may pay {1}. If you do, create a 1/1 colorless Servo artifact creature token.
> {3}, {T}: Choose a counter on target permanent or player. Give that permanent or player another counter of that kind.

The engine says it looks for: `counters`, `proliferate`

**P169a** — for `counters` the engine would bring:
**Picnic Ruiner // Stolen Goodies** {1}{R} // {3}{G} — Creature — Goblin Rogue // Sorcery — Adventure 2/2
> Whenever this creature attacks while you control a creature with power 4 or greater, this creature gains double strike until end of turn. // Distribute three +1/+1 counters among any number of target creatures you control.

**P169b** — for `counters` the engine would bring:
**Rakavolver** {2}{R} — Creature — Volver 2/2
> Kicker {1}{W} and/or {U} (You may pay an additional {1}{W} and/or {U} as you cast this spell.)
> If this creature was kicked with its {1}{W} kicker, it enters with two +1/+1 counters on it and with "Whenever this creature deals damage, you gain that much life."
> If this creature was kicked with its {U} kicker, it enters with a +1/+1 counter on it and with flying.

**P169c** — for `proliferate` the engine would bring:
**Grateful Apparition** {1}{W} — Creature — Spirit 1/1
> Flying
> Whenever this creature deals combat damage to a player or planeswalker, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P169d** — for `proliferate` the engine would bring:
**Reject Imperfection** {1}{U}{U} — Instant
> Counter target spell. If that spell's mana value was 3 or less, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C170
**Steady Aim** {1}{G} — Instant
> Untap target creature. It gets +1/+4 and gains reach until end of turn.

The engine says it looks for: `tap-ability`

**P170a** — for `tap-ability` the engine would bring:
**Humble Naturalist** {1}{G} — Creature — Human Druid 1/3
> {T}: Add one mana of any color. Spend this mana only to cast a creature spell.

**P170b** — for `tap-ability` the engine would bring:
**Fyndhorn Elves** {G} — Creature — Elf Druid 1/1
> {T}: Add {G}.
