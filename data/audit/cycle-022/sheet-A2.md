# Pairing audit cycle-022, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-022/A2.txt.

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

### C071
**Kate Stewart** {1}{U}{R}{W} — Legendary Creature — Human Scientist 3/3
> Whenever you put one or more time counters on a permanent you control, create a 1/1 white Soldier creature token.
> Whenever Kate Stewart attacks, you may pay {8}. If you do, attacking creatures get +X/+X until end of turn, where X is the number of time counters among permanents you control.

The engine says it looks for: `time-counters`, `fixing`

**P071a** — for `time-counters` the engine would bring:
**Suspend** {U} — Instant
> Exile target creature and put two time counters on it. If it doesn't have suspend, it gains suspend. (At the beginning of its owner's upkeep, they remove a time counter. When the last is removed, they may play it without paying its mana cost. If it's a creature, it has haste.)

**P071b** — for `time-counters` the engine would bring:
**Star Whale** {6}{U}{U} — Creature — Alien Whale 8/8
> Flying, vigilance
> Other creatures you control have ward {2}.
> Suspend 6—{1}{U} (Rather than cast this card from your hand, you may pay {1}{U} and exile it with six time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)

**P071c** — for `fixing` the engine would bring:
**Springleaf Drum** {1} — Artifact
> {T}, Tap an untapped creature you control: Add one mana of any color.

**P071d** — for `fixing` the engine would bring:
**Kolaghan Monument** {3} — Artifact
> {T}: Add {B} or {R}.
> {4}{B}{R}: This artifact becomes a 4/4 black and red Dragon artifact creature with flying until end of turn.

---

### C072
**Slickshot Show-Off** {1}{R} — Creature — Bird Wizard 1/2
> Flying, haste
> Whenever you cast a noncreature spell, this creature gets +2/+0 until end of turn.
> Plot {1}{R} (You may pay {1}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `noncreature`, `plot`

**P072a** — for `plot` the engine would bring:
**Longhorn Sharpshooter** {2}{R} — Creature — Minotaur Rogue 3/3
> Reach
> When this card becomes plotted, it deals 2 damage to any target.
> Plot {3}{R} (You may pay {3}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P072b** — for `plot` the engine would bring:
**Brimstone Roundup** {1}{R} — Enchantment
> Whenever you cast your second spell each turn, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."
> Plot {2}{R} (You may pay {2}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P072c** — for `noncreature` the engine would bring:
**Gruul Charm** {R}{G} — Instant
> Choose one —
> • Creatures without flying can't block this turn.
> • Gain control of all permanents you own.
> • Gruul Charm deals 3 damage to each creature with flying.

**P072d** — for `noncreature` the engine would bring:
**Clout of the Dominus** {U/R} — Enchantment — Aura
> Enchant creature
> As long as enchanted creature is blue, it gets +1/+1 and has shroud. (It can't be the target of spells or abilities.)
> As long as enchanted creature is red, it gets +1/+1 and has haste.

---

### C073
**Black Widow, Double Agent** {1}{W}{B} — Legendary Creature — Human Hero Villain 3/2
> Deathtouch
> Whenever a creature you control attacks alone, it gains first strike and menace until end of turn. (It can't be blocked except by two or more creatures.)

The engine says it looks for: `attacks-alone`

**P073a** — for `attacks-alone` the engine would bring:
**Asari Captain** {3}{R}{W} — Creature — Human Samurai 4/3
> Haste
> Whenever a Samurai or Warrior you control attacks alone, it gets +1/+0 until end of turn for each Samurai or Warrior you control.

**P073b** — for `attacks-alone` the engine would bring:
**Dawnray Archer** {2}{U} — Creature — Human Archer 1/1
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
> {W}, {T}: This creature deals 1 damage to target attacking or blocking creature.

---

### C074
**Glaring Fleshraker** {2}{C} — Creature — Eldrazi Drone 2/2
> Whenever you cast a colorless spell, create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."
> Whenever another colorless creature you control enters, this creature deals 1 damage to each opponent.

The engine says it looks for: `colorless`, `colorless-mana`

**P074a** — for `colorless-mana` the engine would bring:
**Stonespeaker Crystal** {4} — Artifact
> {T}: Add {C}{C}.
> {2}, {T}, Sacrifice this artifact: Exile any number of target players' graveyards. Draw a card.

**P074b** — for `colorless-mana` the engine would bring:
**Cathodion** {3} — Artifact Creature — Construct 3/3
> When this creature dies, add {C}{C}{C}.

**P074c** — for `colorless` the engine would bring:
**Reito Sentinel** {3} — Artifact Creature — Construct 3/3
> Defender
> When this creature enters, target player mills three cards. (They put the top three cards of their library into their graveyard.)
> {3}: Put target card from a graveyard on the bottom of its owner's library.

**P074d** — for `colorless` the engine would bring:
**Stone Idol Generator** {5} — Artifact
> Whenever a creature you control attacks, you get {E} (an energy counter).
> {T}, Pay six {E}: Create a 6/12 colorless Construct artifact creature token with trample. Activate only as a sorcery.

---

### C075
**Grafted Exoskeleton** {4} — Artifact — Equipment
> Equipped creature gets +2/+2 and has infect. (It deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Whenever this Equipment becomes unattached from a permanent, sacrifice that permanent.
> Equip {2}

The engine says it looks for: `poison`

**P075a** — for `poison` the engine would bring:
**Crawling Chorus** {W} — Creature — Phyrexian Horror 1/1
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature dies, create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block."

**P075b** — for `poison` the engine would bring:
**Duelist of Deep Faith** {1}{W} — Creature — Phyrexian Soldier 2/2
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> During your turn, this creature has first strike.

---

### C076
**Vraska's Conquistador** {1}{B} — Creature — Vampire Soldier 2/1
> Whenever this creature attacks or blocks, if you control a Vraska planeswalker, target opponent loses 2 life and you gain 2 life.

The engine says it looks for: `has:planeswalker+vraska`

**P076a** — for `has:planeswalker+vraska` the engine would bring:
**Vraska, Swarm's Eminence** {2}{B/G}{B/G} — Legendary Planeswalker — Vraska
> Whenever a creature you control with deathtouch deals damage to a player or planeswalker, put a +1/+1 counter on that creature.
> −2: Create a 1/1 black Assassin creature token with deathtouch and "Whenever this token deals damage to a planeswalker, destroy that planeswalker."

**P076b** — for `has:planeswalker+vraska` the engine would bring:
**Vraska, Relic Seeker** {4}{B}{G} — Legendary Planeswalker — Vraska
> +2: Create a 2/2 black Pirate creature token with menace.
> −3: Destroy target artifact, creature, or enchantment. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> −10: Target player's life total becomes 1.

---

### C077
**Hog-Monkey** {2}{B} — Creature — Boar Monkey 3/2
> At the beginning of combat on your turn, target creature you control with a +1/+1 counter on it gains menace until end of turn. (It can't be blocked except by two or more creatures.)
> Exhaust — {5}: Put two +1/+1 counters on this creature. (Activate each exhaust ability only once.)

The engine says it looks for: `counters`, `saboteur`

**P077a** — for `counters` the engine would bring:
**Shadewing Laureate** {W}{W/B}{B} — Creature — Human Warlock 2/2
> Flying
> Whenever another creature you control with flying dies, put a +1/+1 counter on target creature you control.

**P077b** — for `counters` the engine would bring:
**Dreadmobile** {2}{B} — Artifact — Vehicle 3/3
> Menace
> {1}, Sacrifice another artifact or creature: Put a +1/+1 counter on this Vehicle.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P077c** — for `saboteur` the engine would bring:
**Shadow Stinger** {2}{B} — Creature — Vampire Rogue 1/4
> Tap another untapped Rogue you control: This creature gains deathtouch until end of turn.
> Whenever this creature deals combat damage to a player, that player mills three cards. (They put the top three cards of their library into their graveyard.)

**P077d** — for `saboteur` the engine would bring:
**Korvold, Gleeful Glutton** {5}{B}{R}{G} — Legendary Creature — Dragon Noble 4/4
> This spell costs {1} less to cast for each card type among permanents you've sacrificed this turn.
> Flying, trample, haste
> Whenever Korvold deals combat damage to a player, put X +1/+1 counters on Korvold and draw X cards, where X is the number of permanent types among cards in your graveyard.

---

### C078
**Descendants' Path** {2}{G} — Enchantment
> At the beginning of your upkeep, reveal the top card of your library. If it's a creature card that shares a creature type with a creature you control, you may cast it without paying its mana cost. If you don't cast it, put it on the bottom of your library.

The engine says it looks for: `tribe-any`, `top-manipulation`

**P078a** — for `top-manipulation` the engine would bring:
**Seer's Lantern** {3} — Artifact
> {T}: Add {C}.
> {2}, {T}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P078b** — for `top-manipulation` the engine would bring:
**Lunatic Pandora** {1} — Legendary Artifact
> {2}, {T}: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {6}, {T}, Sacrifice Lunatic Pandora: Destroy target nonland permanent.

**P078c** — for `tribe-any` the engine would bring:
**Darwin, Adaptive Mutant** {1}{G} — Legendary Creature — Mutant Hero 2/1
> Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
> Remove two +1/+1 counters from Darwin: He gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy him.)

**P078d** — for `tribe-any` the engine would bring:
**Anticausal Vestige** {6} — Creature — Eldrazi 7/5
> When this creature leaves the battlefield, draw a card, then you may put a permanent card with mana value less than or equal to the number of lands you control from your hand onto the battlefield tapped.
> Warp {4} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

---

### C079
**Walker of Secret Ways** {2}{U} — Creature — Human Ninja 1/2
> Ninjutsu {1}{U} ({1}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, look at that player's hand.
> {1}{U}: Return target Ninja you control to its owner's hand. Activate only during your turn.

The engine says it looks for: `tribe-ninja`, `evasion-granting`, `evasion`, `fliers`

**P079a** — for `evasion` the engine would bring:
**Traxos, Scourge Eternal** {4} — Legendary Artifact Creature — Dragon Construct 5/4
> Trample
> Traxos doesn't untap during your untap step.
> Whenever you cast an artifact or creature spell, untap Traxos.

**P079b** — for `evasion` the engine would bring:
**Uninvited Geist // Unimpeded Trespasser** {2}{U} — Creature — Spirit // Creature — Spirit 2/2
> Skulk (This creature can't be blocked by creatures with greater power.)
> When this creature deals combat damage to a player, transform it. // This creature can't be blocked.

**P079c** — for `fliers` the engine would bring:
**Lyev Skyknight** {1}{W}{U} — Creature — Human Knight 3/1
> Flying
> When this creature enters, detain target nonland permanent an opponent controls. (Until your next turn, that permanent can't attack or block and its activated abilities can't be activated.)

**P079d** — for `fliers` the engine would bring:
**Celestial Regulator** {1}{W}{U} — Creature — Angel Advisor 2/3
> Flying
> When this creature enters, choose target creature you don't control and tap it. If you control a creature with a counter on it, the chosen creature doesn't untap during its controller's next untap step.

**P079e** — for `tribe-ninja` the engine would bring:
**Amorphous Axe** {2} — Artifact — Equipment
> Equipped creature gets +3/+0 and is every creature type.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P079f** — for `tribe-ninja` the engine would bring:
**Changeling Wayfinder** {3} — Creature — Shapeshifter 1/2
> Changeling (This card is every creature type.)
> When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

---

### C080
**Mysterious Stranger** {2}{R}{R} — Creature — Human Rogue 3/2
> Flash
> When this creature enters, for each graveyard with an instant or sorcery card in it, exile target instant or sorcery card from that graveyard. If two or more cards are exiled this way, choose one of them at random and copy it. You may cast the copy without paying its mana cost.

The engine says it looks for: `spells`

**P080a** — for `spells` the engine would bring:
**Vandalblast** {R} — Sorcery
> Destroy target artifact you don't control.
> Overload {4}{R} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

**P080b** — for `spells` the engine would bring:
**Warlord's Fury** {R} — Sorcery
> Creatures you control gain first strike until end of turn.
> Draw a card.

---

### C081
**Reclamation Specialist** {2}{B} — Artifact Creature — Borg 2/2
> {1}, Sacrifice an artifact creature: Draw a card.

The engine says it looks for: `artifacts`, `has:artifact+creature`, `death-trigger`, `has:card+treasure|food|clues`

**P081a** — for `has:artifact+creature` the engine would bring:
**Venomcrawler** {3}{B} — Artifact Creature — Demon 2/2
> Lifelink
> Devourer of Souls — Whenever another creature dies, put a +1/+1 counter on this creature.

**P081b** — for `has:artifact+creature` the engine would bring:
**Forgotten Sentinel** {4} — Artifact Creature — Golem 4/3
> This creature enters tapped.

**P081c** — for `death-trigger` the engine would bring:
**Pretending Poxbearers** {1}{W/B} — Creature — Human Citizen Ally 2/1
> When this creature dies, create a 1/1 white Ally creature token.

**P081d** — for `death-trigger` the engine would bring:
**Drainpipe Vermin** {B} — Creature — Rat 1/1
> When this creature dies, you may pay {B}. If you do, target player discards a card.

**P081e** — for `has:card+treasure|food|clues` the engine would bring:
**Prying Blade** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature deals combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P081f** — for `has:card+treasure|food|clues` the engine would bring:
**Grim Hireling** {3}{B} — Creature — Tiefling Rogue 3/2
> Whenever one or more creatures you control deal combat damage to a player, create two Treasure tokens.
> {B}, Sacrifice X Treasures: Target creature gets -X/-X until end of turn. Activate only as a sorcery.

---

### C082
**Teapot Slinger** {3}{R} — Creature — Raccoon Warrior 3/4
> Menace
> Whenever you expend 4, this creature deals 2 damage to each opponent. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)

The engine says it looks for: `mana-sink`, `treasure`

**P082a** — for `mana-sink` the engine would bring:
**Duelist's Flame** {X}{R}{R} — Instant
> Until end of turn, target blocked creature you control gets +X/+0 and gains trample and "Whenever this creature deals combat damage to a player, look at that many cards from the top of your library. Exile up to one nonland card from among them and put the rest on the bottom of your library in a random order. You may cast the exiled card without paying its mana cost."

**P082b** — for `mana-sink` the engine would bring:
**Myr Matrix** {5} — Artifact
> Indestructible (Effects that say "destroy" don't destroy this artifact.)
> Myr creatures get +1/+1.
> {5}: Create a 1/1 colorless Myr artifact creature token.

**P082c** — for `treasure` the engine would bring:
**Invasion of Ergamon // Truga Cliffcharger** {R}{G} — Battle — Siege // Creature — Rhino
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, create a Treasure token. Then you may discard a card. If you do, draw a card. // Trample
> When this creature enters, you may discard a card. If you do, search your library for a land or battle card, reveal it, put it into your hand, then shuffle.

**P082d** — for `treasure` the engine would bring:
**Prosperous Bandit** {2}{R} — Creature — Raccoon Rogue 2/2
> Offspring {1} (You may pay an additional {1} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
> First strike
> Whenever this creature deals combat damage to a player, create that many tapped Treasure tokens.

---

### C083
**Augury Adept** {1}{W/U}{W/U} — Creature — Kithkin Wizard 2/2
> Whenever this creature deals combat damage to a player, reveal the top card of your library and put that card into your hand. You gain life equal to its mana value.

The engine says it looks for: `evasion-granting`

**P083a** — for `evasion-granting` the engine would bring:
**Glasswing Grace // Age-Graced Chapel** {3}{W/B}{W/B} — Enchantment — Aura // Land
> Enchant creature
> Enchanted creature gets +2/+2 and has flying and lifelink. // This land enters tapped.
> {T}: Add {W} or {B}.

**P083b** — for `evasion-granting` the engine would bring:
**One With the Wind** {1}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2 and has flying.

---

### C084
**Flamewright** {R}{W} — Creature — Human Artificer 1/1
> {1}, {T}: Create a 1/1 colorless Construct artifact creature token with defender.
> {T}, Sacrifice a creature with defender: This creature deals 1 damage to any target.

The engine says it looks for: `death-trigger`, `defender`, `tokens`, `sacrifice-fodder`, `death-payoff`

**P084a** — for `defender` the engine would bring:
**Consulate Skygate** {2} — Artifact Creature — Wall 0/4
> Defender
> Reach (This creature can block creatures with flying.)

**P084b** — for `defender` the engine would bring:
**Clockwork Drawbridge** {W} — Artifact Creature — Wall 0/3
> Defender
> {2}{W}, {T}: Tap target creature.

**P084c** — for `death-trigger` the engine would bring:
**Jet, Freedom Fighter** {2}{R/W}{R/W}{R/W} — Legendary Creature — Human Rebel Ally 3/1
> When Jet enters, he deals damage equal to the number of creatures you control to target creature an opponent controls.
> When Jet dies, put a +1/+1 counter on each of up to two target creatures.

**P084d** — for `death-trigger` the engine would bring:
**Selenia, the Cursed Heart** {4}{W}{B} — Legendary Creature — Angel Warrior 2/5
> Flying, lifelink
> If you would gain life, you gain twice that much life instead.
> When Selenia dies, create a legendary black Aura Curse enchantment token named Selenia's Curse attached to target opponent. The token has enchant player and "If enchanted player would lose life, they lose twice that much life instead."

**P084e** — for `sacrifice-fodder` the engine would bring:
**Manifold Mouse** {1}{R} — Creature — Mouse Soldier 1/2
> Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
> At the beginning of combat on your turn, target Mouse you control gains your choice of double strike or trample until end of turn.

**P084f** — for `sacrifice-fodder` the engine would bring:
**Call the Mountain Chocobo** {3}{R} — Sorcery
> Search your library for a Mountain card, reveal it, put it into your hand, then shuffle. Create a 2/2 green Bird creature token with "Whenever a land you control enters, this token gets +1/+0 until end of turn."
> Flashback {5}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C085
**Dreamshaper Shaman** {5}{R} — Enchantment Creature — Minotaur Shaman 5/4
> At the beginning of your end step, you may pay {2}{R} and sacrifice a nonland permanent. If you do, reveal cards from the top of your library until you reveal a nonland permanent card. Put that card onto the battlefield and the rest on the bottom of your library in a random order.

The engine says it looks for: `sacrifice-fodder`

**P085a** — for `sacrifice-fodder` the engine would bring:
**Charming Scoundrel** {1}{R} — Creature — Human Rogue 1/1
> Haste
> When this creature enters, choose one —
> • Discard a card, then draw a card.
> • Create a Treasure token.
> • Create a Wicked Role token attached to target creature you control.

**P085b** — for `sacrifice-fodder` the engine would bring:
**Vulshok Splitter** {3}{R} — Artifact — Equipment
> For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.)
> Equipped creature gets +2/+0.
> Equip {2}{R} ({2}{R}: Attach to target creature you control. Equip only as a sorcery.)

---

### C086
**Mordor Trebuchet** {2}{B} — Artifact Creature — Wall 1/4
> Defender
> Whenever you attack with one or more Goblins and/or Orcs, create a 2/1 colorless Construct artifact creature token with flying named Ballistic Boulder that's tapped and attacking. Sacrifice that token at end of combat.

The engine says it looks for: `tribe-goblin|orc`, `attackers`

**P086a** — for `tribe-goblin|orc` the engine would bring:
**Ankle Shanker** {2}{R}{W}{B} — Creature — Goblin Berserker 2/2
> Haste
> Whenever this creature attacks, creatures you control gain first strike and deathtouch until end of turn.

**P086b** — for `tribe-goblin|orc` the engine would bring:
**Cheerful Osteomancer // Raise Dead** {3}{B} // {B} — Creature — Orc Warlock // Sorcery 4/2
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Return target creature card from your graveyard to your hand.

**P086c** — for `attackers` the engine would bring:
**Woe Strider** {2}{B} — Creature — Horror 3/2
> When this creature enters, create a 0/1 white Goat creature token.
> Sacrifice another creature: Scry 1.
> Escape—{3}{B}{B}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
> This creature escapes with two +1/+1 counters on it.

**P086d** — for `attackers` the engine would bring:
**Graveyard Trespasser // Graveyard Glutton** {2}{B} — Creature — Human Werewolf // Creature — Werewolf 3/3
> Ward—Discard a card.
> Whenever this creature enters or attacks, exile up to one target card from a graveyard. If a creature card was exiled this way, each opponent loses 1 life and you gain 1 life.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Ward—Discard a card.
> Whenever this creature enters or attacks, exile up to two target cards from graveyards. For each creature card exiled this way, each opponent loses 1 life and you gain 1 life.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

---

### C087
**Daughter of the Deep** {1}{U} — Creature — Merfolk Noble 2/1
> Whenever you draw your second card each turn, create a 1/1 blue Merfolk creature token.
> {U}, {T}: Target Merfolk can't be blocked this turn.

The engine says it looks for: `extra-draw`, `tribe-merfolk`

**P087a** — for `tribe-merfolk` the engine would bring:
**Jace's Sentinel** {1}{U} — Creature — Merfolk Warrior 1/3
> As long as you control a Jace planeswalker, this creature gets +1/+0 and can't be blocked.

**P087b** — for `tribe-merfolk` the engine would bring:
**Streambed Aquitects** {1}{U}{U} — Creature — Merfolk Scout 2/3
> {T}: Target Merfolk creature gets +1/+1 and gains islandwalk until end of turn. (It can't be blocked as long as defending player controls an Island.)
> {T}: Target land becomes an Island until end of turn.

**P087c** — for `extra-draw` the engine would bring:
**Temur Ascendancy** {G}{U}{R} — Enchantment
> Creatures you control have haste.
> Whenever a creature you control with power 4 or greater enters, you may draw a card.

**P087d** — for `extra-draw` the engine would bring:
**Reconnaissance Mission** {2}{U}{U} — Enchantment
> Whenever a creature you control deals combat damage to a player, you may draw a card.
> Cycling {2} ({2}, Discard this card: Draw a card.)

---

### C088
**Sphinx's Disciple** {3}{U}{U} — Creature — Human Wizard 2/2
> Flying
> Inspired — Whenever this creature becomes untapped, draw a card.

The engine says it looks for: `untap`

**P088a** — for `untap` the engine would bring:
**Kiora, Behemoth Beckoner** {2}{G/U} — Legendary Planeswalker — Kiora
> Whenever a creature you control with power 4 or greater enters, draw a card.
> −1: Untap target permanent.

**P088b** — for `untap` the engine would bring:
**Puppet Strings** {3} — Artifact
> {2}, {T}: You may tap or untap target creature.

---

### C089
**Slaughter Drone** {1}{B} — Creature — Eldrazi Drone 2/2
> Devoid (This card has no color.)
> {C}: This creature gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy it. {C} represents colorless mana.)

The engine says it looks for: `colorless-mana`

**P089a** — for `colorless-mana` the engine would bring:
**Dungeon Map** {3} — Artifact
> {T}: Add {C}.
> {3}, {T}: Venture into the dungeon. Activate only as a sorcery. (Enter the first room or advance to the next room.)

**P089b** — for `colorless-mana` the engine would bring:
**Unstable Obelisk** {3} — Artifact
> {T}: Add {C}.
> {7}, {T}, Sacrifice this artifact: Destroy target permanent.

---

### C090
**Subterranean Scout** {1}{R} — Creature — Goblin Scout 2/1
> When this creature enters, target creature with power 2 or less can't be blocked this turn.

The engine says it looks for: `has:creature+saboteur+pow<=2`

**P090a** — for `has:creature+saboteur+pow<=2` the engine would bring:
**Atalan Jackal** {1}{R}{G} — Creature — Human Tyranid Scout 2/2
> Trample, haste
> Skilled Outrider — Whenever this creature deals combat damage to a player, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

**P090b** — for `has:creature+saboteur+pow<=2` the engine would bring:
**Obeka, Splitter of Seconds** {1}{U}{B}{R} — Legendary Creature — Ogre Warlock 2/5
> Menace
> Whenever Obeka deals combat damage to a player, you get that many additional upkeep steps after this phase.

---

### C091
**Mindsplice Apparatus** {3}{U} — Artifact
> Flash
> At the beginning of your upkeep, put an oil counter on this artifact.
> Instant and sorcery spells you cast cost {1} less to cast for each oil counter on this artifact.

The engine says it looks for: `spells`, `proliferate`

**P091a** — for `proliferate` the engine would bring:
**Flux Channeler** {2}{U} — Creature — Human Wizard 2/2
> Whenever you cast a noncreature spell, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P091b** — for `proliferate` the engine would bring:
**Vivisurgeon's Insight** {3}{U}{U} — Sorcery
> Draw three cards. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P091c** — for `spells` the engine would bring:
**Condescend** {X}{U} — Instant
> Counter target spell unless its controller pays {X}. Scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

**P091d** — for `spells` the engine would bring:
**Impede Momentum** {1}{U} — Sorcery
> Tap target creature and put three stun counters on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
> Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

---

### C092
**Leovold, Emissary of Trest** {B}{G}{U} — Legendary Creature — Elf Advisor 3/3
> Each opponent can't draw more than one card each turn.
> Whenever you or a permanent you control becomes the target of a spell or ability an opponent controls, you may draw a card.

The engine says it looks for: `fixing`

**P092a** — for `fixing` the engine would bring:
**Tenured Tethermage** {1}{R}{G} — Creature — Human Artificer 1/1
> When this creature enters, you may sacrifice a land. If you do, create two tapped Heartwood tokens. (They're red and green artifacts with "{T}: Add {R} or {G}.")
> Tap two untapped artifacts you control: Put two +1/+1 counters on this creature.

**P092b** — for `fixing` the engine would bring:
**Thaumatic Compass // Spires of Orazca** {2} — Artifact // Land
> {3}, {T}: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> At the beginning of your end step, if you control seven or more lands, transform this artifact. // (Transforms from Thaumatic Compass.)
> {T}: Add {C}.
> {T}: Untap target attacking creature an opponent controls and remove it from combat.

---

### C093
**Atog** {1}{R} — Creature — Atog 1/2
> Sacrifice an artifact: This creature gets +2/+2 until end of turn.

The engine says it looks for: `artifacts`, `has:card+treasure|food|clues`

**P093a** — for `artifacts` the engine would bring:
**Fire Diamond** {2} — Artifact
> This artifact enters tapped.
> {T}: Add {R}.

**P093b** — for `artifacts` the engine would bring:
**Fang Skulkin** {2} — Artifact Creature — Scarecrow 2/1
> {2}: Target black creature gains wither until end of turn. (It deals damage to creatures in the form of -1/-1 counters.)

**P093c** — for `has:card+treasure|food|clues` the engine would bring:
**Ultimate Green Goblin** {1}{B/R}{B/R} — Legendary Creature — Goblin Villain 5/4
> At the beginning of your upkeep, discard a card, then create a Treasure token.
> Mayhem {2}{B/R} (You may cast this card from your graveyard for {2}{B/R} if you discarded it this turn. Timing rules still apply.)

**P093d** — for `has:card+treasure|food|clues` the engine would bring:
**Swarming of Moria** {2}{R} — Sorcery
> Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Amass Orcs 2. (Put two +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

---

### C094
**Mischievous Chimera** {U}{R} — Enchantment Creature — Chimera 2/2
> Flying
> Whenever you cast your first spell during each opponent's turn, this creature deals 1 damage to each opponent. Scry 1.

The engine says it looks for: `flash`

**P094a** — for `flash` the engine would bring:
**Warhost's Frenzy** {2}{R} — Instant
> Kicker {B} (You may pay an additional {B} as you cast this spell.)
> Creatures you control get +2/+0 until end of turn. If this spell was kicked, whenever a creature you control dies this turn, draw a card.

**P094b** — for `flash` the engine would bring:
**Crash and Burn** {3}{R} — Instant
> Choose one —
> • Destroy target Vehicle.
> • Crash and Burn deals 6 damage to target creature or planeswalker.

---

### C095
**Bell Borca, Spectral Sergeant** {2}{R}{W} — Legendary Creature — Spirit Soldier */5
> Note the mana value of each card as it's put into exile.
> Bell Borca's power is equal to the greatest number noted for it this turn.
> At the beginning of your upkeep, exile the top card of your library. You may play that card this turn.

The engine says it looks for: `has:card+mv>=5`, `opp-exile`

**P095a** — for `opp-exile` the engine would bring:
**Thraben Heretic** {1}{W} — Creature — Human Wizard 2/2
> {T}: Exile target creature card from a graveyard.

**P095b** — for `opp-exile` the engine would bring:
**Divine Gambit** {W}{W} — Sorcery
> Exile target artifact, creature, or enchantment an opponent controls. That player may put a permanent card from their hand onto the battlefield.

**P095c** — for `has:card+mv>=5` the engine would bring:
**Bloodstoke Howler** {5}{R} — Creature — Beast 3/4
> Morph {6}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
> When this creature is turned face up, Beast creatures you control get +3/+0 until end of turn.

**P095d** — for `has:card+mv>=5` the engine would bring:
**Silver Seraph** {5}{W}{W}{W} — Creature — Angel 6/6
> Flying
> Threshold — Other creatures you control get +2/+2 as long as there are seven or more cards in your graveyard.

---

### C096
**Withering Curse** {1}{B}{B} — Sorcery
> All creatures get -2/-2 until end of turn.
> Infusion — If you gained life this turn, destroy all creatures instead.

The engine says it looks for: `lifegain`

**P096a** — for `lifegain` the engine would bring:
**Teacher's Pest** {B}{G} — Creature — Skeleton Pest 1/1
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever this creature attacks, you gain 1 life.
> {B}{G}: Return this card from your graveyard to the battlefield tapped.

**P096b** — for `lifegain` the engine would bring:
**Locke Cole** {1}{U}{B} — Legendary Creature — Human Rogue 2/3
> Deathtouch, lifelink
> Whenever Locke Cole deals combat damage to a player, draw a card, then discard a card.

---

### C097
**Iroh, Grand Lotus** {3}{G}{U}{R} — Legendary Creature — Human Noble Ally 5/5
> Firebending 2
> During your turn, each non-Lesson instant and sorcery card in your graveyard has flashback. The flashback cost is equal to that card's mana cost. (You may cast a card from your graveyard for its flashback cost. Then exile it.)
> During your turn, each Lesson card in your graveyard has flashback {1}.

The engine says it looks for: `spells`, `discard`, `mill`, `lessons`, `has:instant|flash|repeatable-ability`, `fixing`

**P097a** — for `spells` the engine would bring:
**Barge In** {R} — Instant
> Target attacking creature gets +2/+2 until end of turn. Each attacking non-Human creature gains trample until end of turn.

**P097b** — for `spells` the engine would bring:
**Callous Dismissal** {1}{U} — Sorcery
> Return target nonland permanent to its owner's hand.
> Amass Zombies 1. (Put a +1/+1 counter on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

**P097c** — for `discard` the engine would bring:
**Óin the Brave** {1}{R} — Legendary Creature — Dwarf Warrior 1/3
> Storied (If you control three or more artifacts, legendaries, and/or Sagas, you have an enduring story for the rest of the game.)
> As long as you have an enduring story, Óin gets +1/+0 and has haste.
> {1}, {T}, Discard a card: Draw a card.

**P097d** — for `discard` the engine would bring:
**Adventurer's Airship** {3} — Artifact — Vehicle 3/2
> Flying
> Whenever this Vehicle attacks, draw a card, then discard a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P097e** — for `mill` the engine would bring:
**Wasteful Harvest** {2}{G} — Instant
> Mill five cards. You may put a permanent card from among the cards milled this way into your hand. (To mill a card, put the top card of your library into your graveyard.)

**P097f** — for `mill` the engine would bring:
**Wail of the Forgotten** {U}{B} — Sorcery
> Descend 8 — Choose one. If there are eight or more permanent cards in your graveyard as you cast this spell, choose one or more instead.
> • Return target nonland permanent to its owner's hand.
> • Target opponent discards a card.
> • Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

---

### C098
**Etchings of the Chosen** {1}{W}{B} — Enchantment
> As this enchantment enters, choose a creature type.
> Creatures you control of the chosen type get +1/+1.
> {1}, Sacrifice a creature of the chosen type: Target creature you control gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

The engine says it looks for: `tribe-any`, `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`

**P098a** — for `death-payoff` the engine would bring:
**Harvester of Souls** {4}{B}{B} — Creature — Demon 5/5
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> Whenever another nontoken creature dies, you may draw a card.

**P098b** — for `death-payoff` the engine would bring:
**Pirate Peddlers** {2}{B} — Creature — Human Pirate 2/2
> Deathtouch
> Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.

**P098c** — for `tribe-any` the engine would bring:
**Skullmane Baku** {3}{B}{B} — Creature — Spirit 2/1
> Whenever you cast a Spirit or Arcane spell, you may put a ki counter on this creature.
> {1}, {T}, Remove X ki counters from this creature: Target creature gets -X/-X until end of turn.

**P098d** — for `tribe-any` the engine would bring:
**Bronze Walrus** {3} — Artifact Creature — Walrus 2/2
> When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
> {T}: Add one mana of any color.

**P098e** — for `sacrifice-fodder` the engine would bring:
**Vishgraz, the Doomhive** {2}{W}{B}{G} — Legendary Creature — Phyrexian Insect 3/3
> Menace, toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When Vishgraz enters, create three 1/1 colorless Phyrexian Mite artifact creature tokens with toxic 1 and "This token can't block."
> Vishgraz gets +1/+1 for each poison counter your opponents have.

**P098f** — for `sacrifice-fodder` the engine would bring:
**Enchanted Carriage** {5} — Artifact — Vehicle 4/4
> When this Vehicle enters, create two 1/1 white Mouse creature tokens.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C099
**Bone Shards** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or discard a card.
> Destroy target creature or planeswalker.

The engine says it looks for: `tokens`, `death-trigger`, `graveyard-ability`, `sacrifice-fodder`, `death-payoff`

**P099a** — for `graveyard-ability` the engine would bring:
**Covert Cutpurse // Covetous Geist** {2}{B} — Creature — Human Rogue // Creature — Spirit Rogue 2/1
> When this creature enters, destroy target creature you don't control that was dealt damage this turn.
> Disturb {4}{B} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying, deathtouch
> If Covetous Geist would be put into a graveyard from anywhere, exile it instead.

**P099b** — for `graveyard-ability` the engine would bring:
**Cabal Therapy** {B} — Sorcery
> Choose a nonland card name. Target player reveals their hand and discards all cards with that name.
> Flashback—Sacrifice a creature. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P099c** — for `death-payoff` the engine would bring:
**Riveteers Ascendancy** {B}{R}{G} — Enchantment
> Whenever you sacrifice a creature, you may return target creature card with lesser mana value from your graveyard to the battlefield tapped. Do this only once each turn.

**P099d** — for `death-payoff` the engine would bring:
**Elas il-Kor, Sadistic Pilgrim** {W}{B} — Legendary Creature — Phyrexian Kor Cleric 2/2
> Deathtouch
> Whenever another creature you control enters, you gain 1 life.
> Whenever another creature you control dies, each opponent loses 1 life.

**P099e** — for `tokens` the engine would bring:
**Elvish Vatkeeper** {1}{B}{G} — Creature — Phyrexian Elf 3/3
> When this creature enters, incubate 2. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
> {5}: Transform target Incubator token you control. Double the number of +1/+1 counters on it.

**P099f** — for `tokens` the engine would bring:
**Insidious Roots** {B}{G} — Enchantment
> Creature tokens you control have "{T}: Add one mana of any color."
> Whenever one or more creature cards leave your graveyard, create a 0/1 green Plant creature token, then put a +1/+1 counter on each Plant you control.

---

### C100
**Mindwrack Harpy** {3}{B} — Enchantment Creature — Harpy 3/2
> Flying
> At the beginning of combat on your turn, each player mills three cards.

The engine says it looks for: `graveyard`, `graveyard-ability`

**P100a** — for `graveyard` the engine would bring:
**Nightmare Void** {3}{B} — Sorcery
> Target player reveals their hand. You choose a card from it. That player discards that card.
> Dredge 2 (If you would draw a card, you may mill two cards instead. If you do, return this card from your graveyard to your hand.)

**P100b** — for `graveyard` the engine would bring:
**Masticore** {4} — Artifact Creature — Masticore 4/4
> At the beginning of your upkeep, sacrifice this creature unless you discard a card.
> {2}: This creature deals 1 damage to target creature.
> {2}: Regenerate this creature.

**P100c** — for `graveyard-ability` the engine would bring:
**Revenge of the Rats** {2}{B}{B} — Sorcery
> Create a tapped 1/1 black Rat creature token for each creature card in your graveyard.
> Flashback {2}{B}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P100d** — for `graveyard-ability` the engine would bring:
**Buried Treasure** {2} — Artifact — Treasure
> {T}, Sacrifice this artifact: Add one mana of any color.
> {5}, Exile this card from your graveyard: Discover 5. Activate only as a sorcery. (Exile cards from the top of your library until you exile a nonland card with mana value 5 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

---

### C101
**Vengeful Rebel** {2}{B} — Creature — Aetherborn Warrior 3/2
> Revolt — When this creature enters, if a permanent left the battlefield under your control this turn, target creature an opponent controls gets -3/-3 until end of turn.

The engine says it looks for: `sac-outlet`, `food`

**P101a** — for `food` the engine would bring:
**Gumdrop Poisoner // Tempt with Treats** {2}{B} // {B} — Creature — Human Warlock // Instant — Adventure 3/2
> Lifelink
> When this creature enters, up to one target creature gets -X/-X until end of turn, where X is the amount of life you gained this turn. // Create a Food token. (Then exile this card. You may cast the creature later from exile.)

**P101b** — for `food` the engine would bring:
**Old Flitterfang** {4}{B} — Legendary Creature — Rat Faerie 3/4
> Flying
> At the beginning of each end step, if a creature died this turn, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}{B}, Sacrifice another creature or artifact: Old Flitterfang gets +2/+2 until end of turn.

**P101c** — for `sac-outlet` the engine would bring:
**Dross Hopper** {1}{B} — Creature — Phyrexian Insect Horror 2/1
> Sacrifice a creature: This creature gains flying until end of turn.

**P101d** — for `sac-outlet` the engine would bring:
**Eradicator Valkyrie** {2}{B}{B} — Creature — Angel Berserker 4/3
> Flying, lifelink, hexproof from planeswalkers
> Boast — {1}{B}, Sacrifice a creature: Each opponent sacrifices a creature or planeswalker. (Activate only if this creature attacked this turn and only once each turn.)

---

### C102
**Living Death** {3}{B}{B} — Sorcery
> Each player exiles all creature cards from their graveyard, then sacrifices all creatures they control, then puts all cards they exiled this way onto the battlefield.

The engine says it looks for: `graveyard`, `mill`, `discard`, `sac-outlet`

**P102a** — for `discard` the engine would bring:
**Skirsdag Supplicant** {2}{B} — Creature — Human Cleric 2/3
> {B}, {T}, Discard a card: Each player loses 2 life.

**P102b** — for `discard` the engine would bring:
**Sinister Concoction** {B} — Enchantment
> {B}, Pay 1 life, Mill a card, Discard a card, Sacrifice this enchantment: Destroy target creature.

**P102c** — for `sac-outlet` the engine would bring:
**Novice Dissector** {3}{B} — Creature — Troll Warlock 3/3
> {1}, Sacrifice another creature: Put a +1/+1 counter on target creature. Activate only as a sorcery.

**P102d** — for `sac-outlet` the engine would bring:
**Cartel Aristocrat** {W}{B} — Creature — Human Advisor 2/2
> Sacrifice another creature: This creature gains protection from the color of your choice until end of turn.

**P102e** — for `mill` the engine would bring:
**Dawnhand Eulogist** {3}{B} — Creature — Elf Warlock 3/3
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill three cards. Then if there is an Elf card in your graveyard, each opponent loses 2 life and you gain 2 life. (To mill three cards, put the top three cards of your library into your graveyard.)

**P102f** — for `mill` the engine would bring:
**Visage of Dread // Dread Osseosaur** {1}{B} — Artifact // Creature — Dinosaur Skeleton Horror
> When this artifact enters, target opponent reveals their hand. You choose an artifact or creature card from it. That player discards that card.
> Craft with two creatures {5}{B} ({5}{B}, Exile this artifact, Exile the two from among creatures you control and/or creature cards in your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Menace
> Whenever this creature enters or attacks, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

---

### C103
**Void Extrapolator // Omit Variables** {1}{B} // {U/B} — Creature — Aetherborn Warlock // Sorcery 2/2
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> Threshold — This creature gets +1/+1 as long as there are seven or more cards in your graveyard. // Mill three cards. (Put the top three cards of your library into your graveyard.)

The engine says it looks for: `graveyard`, `mill`, `discard`

**P103a** — for `mill` the engine would bring:
**Commune with Evil** {2}{B} — Sorcery
> Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard. You gain 3 life.

**P103b** — for `mill` the engine would bring:
**Dig Up the Body** {2}{B} — Instant
> Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell.)
> Mill two cards, then you may return a creature card from your graveyard to your hand. (To mill a card, put the top card of your library into your graveyard.)

**P103c** — for `discard` the engine would bring:
**Captain of Umbar** {2}{U} — Creature — Human Pirate 2/3
> {1}, {T}: Draw a card, then discard a card.

**P103d** — for `discard` the engine would bring:
**Wistfulness** {3}{G/U}{G/U} — Creature — Elemental Incarnation 6/5
> When this creature enters, if {G}{G} was spent to cast it, exile target artifact or enchantment an opponent controls.
> When this creature enters, if {U}{U} was spent to cast it, draw two cards, then discard a card.
> Evoke {G/U}{G/U} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

**P103e** — for `graveyard` the engine would bring:
**Eerie Gravestone** {2} — Artifact
> When this artifact enters, draw a card.
> {1}{B}, Sacrifice this artifact: Mill four cards. You may put a creature card from among them into your hand. (To mill four cards, put the top four cards of your library into your graveyard.)

**P103f** — for `graveyard` the engine would bring:
**Fear of Death** {1}{U} — Enchantment — Aura
> Enchant creature
> When this Aura enters, mill two cards. (Put the top two cards of your library into your graveyard.)
> Enchanted creature gets -X/-0, where X is the number of cards in your graveyard.

---

### C104
**Soramaro, First to Dream** {4}{U}{U} — Legendary Creature — Spirit */*
> Flying
> Soramaro's power and toughness are each equal to the number of cards in your hand.
> {4}, Return a land you control to its owner's hand: Draw a card.

The engine says it looks for: `hand-size`

**P104a** — for `hand-size` the engine would bring:
**Horrid Shadowspinner** {1}{U}{B} — Creature — Horror 2/3
> Lifelink
> Whenever this creature attacks, you may draw cards equal to its power. If you do, discard that many cards.

**P104b** — for `hand-size` the engine would bring:
**Professor Hulk** {4}{U}{U} — Legendary Creature — Gamma Scientist Hero 6/6
> Trample
> Whenever Professor Hulk deals combat damage to a player, draw that many cards.

---

### C105
**Nantuko Husk** {2}{B} — Creature — Zombie Insect 2/2
> Sacrifice a creature: This creature gets +2/+2 until end of turn.

The engine says it looks for: `tokens`, `death-trigger`, `sacrifice-fodder`, `death-payoff`

**P105a** — for `sacrifice-fodder` the engine would bring:
**Weirding Shaman** {1}{B} — Creature — Goblin Shaman 2/1
> {3}{B}, Sacrifice a Goblin: Create two 1/1 black Goblin Rogue creature tokens.

**P105b** — for `sacrifice-fodder` the engine would bring:
**Down, Down to Goblin-town** {2}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I — Target opponent reveals their hand. You choose a nonland card from it. That player discards that card.
> II — Amass Goblins 1. (Put a +1/+1 counter on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)
> III, IV — Target opponent loses 1 life and you gain 1 life.

**P105c** — for `death-trigger` the engine would bring:
**Syr Vondam, Sunstar Exemplar** {W}{B} — Legendary Creature — Human Knight 2/2
> Vigilance, menace
> Whenever another creature you control dies or is put into exile, put a +1/+1 counter on Syr Vondam and you gain 1 life.
> When Syr Vondam dies or is put into exile while its power is 4 or greater, destroy up to one target nonland permanent.

**P105d** — for `death-trigger` the engine would bring:
**Injector Crocodile** {4}{B}{B} — Creature — Phyrexian Crocodile 5/5
> When this creature dies, incubate 3. (Create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
> Swampcycling {2} ({2}, Discard this card: Search your library for a Swamp card, reveal it, put it into your hand, then shuffle.)

**P105e** — for `tokens` the engine would bring:
**Lab Rats** {B} — Sorcery
> Buyback {4} (You may pay an additional {4} as you cast this spell. If you do, put this card into your hand as it resolves.)
> Create a 1/1 black Rat creature token.

**P105f** — for `tokens` the engine would bring:
**Rakshasa Gravecaller** {4}{B} — Creature — Demon 3/6
> Exploit (When this creature enters, you may sacrifice a creature.)
> When this creature exploits a creature, create two 2/2 black Zombie creature tokens.

---

### C106
**Yuan-Ti Malison** {1}{U} — Creature — Snake Rogue 2/1
> This creature can't be blocked as long as it's attacking alone.
> Whenever this creature deals combat damage to a player, venture into the dungeon. (Enter the first room or advance to the next room.)

The engine says it looks for: `venture`

**P106a** — for `venture` the engine would bring:
**Secret Door** {U} — Artifact Creature — Wall 0/4
> Defender
> {4}{U}: Venture into the dungeon. Activate only as a sorcery. (Enter the first room or advance to the next room.)

**P106b** — for `venture` the engine would bring:
**Eccentric Apprentice** {2}{U} — Creature — Tiefling Wizard 2/2
> Flying
> When this creature enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> At the beginning of combat on your turn, if you've completed a dungeon, up to one target creature becomes a Bird with base power and toughness 1/1 and flying until end of turn.

---

### C107
**Vibranium Mining Mech** {4} — Artifact — Vehicle 6/6
> Trample
> Whenever this Vehicle enters or attacks, create a tapped Vibranium token. (It's an artifact with indestructible and "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
> {2}: This Vehicle gets +1/+0 until end of turn.
> Crew 2

The engine says it looks for: `artifacts`

**P107a** — for `artifacts` the engine would bring:
**Renegade Freighter** {3} — Artifact — Vehicle 4/3
> Whenever this Vehicle attacks, it gets +1/+1 and gains trample until end of turn.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P107b** — for `artifacts` the engine would bring:
**Steel Exemplar** {5} — Artifact Creature — Wizard 4/4
> Trample
> This creature enters with two +1/+1 counters on it unless two or more colors of mana were spent to cast it.

---

### C108
**Thor, God of Thunder** {3}{R}{R} — Legendary Creature — God Warrior Hero 5/5
> Flying
> When Thor enters, exile target Equipment, instant, or sorcery card from your graveyard. Until the end of your next turn, you may play that card.
> Whenever you cast a noncreature spell, Thor deals damage equal to that spell's mana value to any target.

The engine says it looks for: `noncreature`, `has:instant|sorcery`

**P108a** — for `noncreature` the engine would bring:
**Solar Blaze** {2}{R}{W} — Sorcery
> Each creature deals damage to itself equal to its power.

**P108b** — for `noncreature` the engine would bring:
**Invasion of Regatha // Disciples of the Inferno** {2}{R} — Battle — Siege // Creature — Human Monk
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, it deals 4 damage to another target battle or opponent and 1 damage to up to one target creature. // Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> If a noncreature source you control would deal damage to a creature, battle, or opponent, it deals that much damage plus 2 instead.

**P108c** — for `has:instant|sorcery` the engine would bring:
**Anger of the Gods** {1}{R}{R} — Sorcery
> Anger of the Gods deals 3 damage to each creature. If a creature dealt damage this way would die this turn, exile it instead.

**P108d** — for `has:instant|sorcery` the engine would bring:
**Sarkhan's Catharsis** {4}{R} — Instant
> Sarkhan's Catharsis deals 5 damage to target player or planeswalker.

---

### C109
**Fear of Missing Out** {1}{R} — Enchantment Creature — Nightmare 2/3
> When this creature enters, discard a card, then draw a card.
> Delirium — Whenever this creature attacks for the first time each turn, if there are four or more card types among cards in your graveyard, untap target creature. After this phase, there is an additional combat phase.

The engine says it looks for: `graveyard`, `mill`, `graveyard-ability`, `graveyard-types`, `attack-trigger`

**P109a** — for `graveyard-types` the engine would bring:
**Bloodtallow Candle** {1} — Artifact
> {6}, {T}, Sacrifice this artifact: Target creature gets -5/-5 until end of turn.

**P109b** — for `graveyard-types` the engine would bring:
**Fire Whip** {1}{R} — Enchantment — Aura
> Enchant creature you control
> Enchanted creature has "{T}: This creature deals 1 damage to any target."
> Sacrifice this Aura: It deals 1 damage to any target.

**P109c** — for `graveyard` the engine would bring:
**Eivor, Wolf-Kissed** {3}{R}{G}{W} — Legendary Creature — Human Assassin Warrior 7/6
> Trample, haste
> Whenever Eivor deals combat damage to a player, you mill that many cards. You may put a Saga card and/or a land card from among them onto the battlefield.

**P109d** — for `graveyard` the engine would bring:
**Lorehold, the Historian** {3}{R}{W} — Legendary Creature — Elder Dragon 5/5
> Flying, haste
> Each instant and sorcery card in your hand has miracle {2}. (You may cast a card for its miracle cost when you draw it if it's the first card you drew this turn.)
> At the beginning of each opponent's upkeep, you may discard a card. If you do, draw a card.

**P109e** — for `mill` the engine would bring:
**Hit It!** {1}{R}{G} — Enchantment
> Creatures you control have haste.
> When this enchantment enters, reveal the top five cards of your library. Put a land card from among them onto the battlefield tapped and the rest into your graveyard.

**P109f** — for `mill` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C110
**Blood Aspirant** {1}{R} — Creature — Satyr Berserker 1/1
> Whenever you sacrifice a permanent, put a +1/+1 counter on this creature.
> {1}{R}, {T}, Sacrifice a creature or enchantment: This creature deals 1 damage to target creature. That creature can't block this turn.

The engine says it looks for: `sacrifice-fodder`, `death-trigger`, `tokens`

**P110a** — for `sacrifice-fodder` the engine would bring:
**Blood Petal Celebrant** {1}{R} — Creature — Vampire 2/1
> This creature has first strike as long as it's attacking.
> When this creature dies, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P110b** — for `sacrifice-fodder` the engine would bring:
**Yuyan Archers** {1}{R} — Creature — Human Archer 3/1
> Reach
> When this creature enters, you may discard a card. If you do, draw a card.

**P110c** — for `tokens` the engine would bring:
**Kavaron Harrier** {R} — Artifact Creature — Robot Soldier 2/1
> Whenever this creature attacks, you may pay {2}. If you do, create a 2/2 colorless Robot artifact creature token that's tapped and attacking. Sacrifice that token at end of combat.

**P110d** — for `tokens` the engine would bring:
**Mogg Alarm** {1}{R}{R} — Sorcery
> You may sacrifice two Mountains rather than pay this spell's mana cost.
> Create two 1/1 red Goblin creature tokens.

**P110e** — for `death-trigger` the engine would bring:
**Friendly Teddy** {2} — Artifact Creature — Bear Toy 2/2
> When this creature dies, each player draws a card.

**P110f** — for `death-trigger` the engine would bring:
**Cyclops Superconductor** {1}{U}{R} — Creature — Cyclops Wizard 2/2
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> When this creature enters, you get {E}{E}{E} (three energy counters).
> When this creature dies, you may pay {E}{E}{E}. When you do, this creature deals damage equal to its power to any target.

---

### C111
**Dreamstealer** {2}{B} — Creature — Human Wizard 1/2
> Menace
> Whenever this creature deals combat damage to a player, that player discards that many cards.
> Eternalize {4}{B}{B} ({4}{B}{B}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Human Wizard with no mana cost. Eternalize only as a sorcery.)

The engine says it looks for: `mill`, `opp-discard`, `discard`

**P111a** — for `opp-discard` the engine would bring:
**Necrogen Spellbomb** {1} — Artifact
> {B}, Sacrifice this artifact: Target player discards a card.
> {1}, Sacrifice this artifact: Draw a card.

**P111b** — for `opp-discard` the engine would bring:
**Thoughtcutter Agent** {U}{B} — Artifact Creature — Human Rogue 1/1
> {U}{B}, {T}: Target player loses 1 life and reveals their hand.

**P111c** — for `mill` the engine would bring:
**Lluwen, Imperfect Naturalist** {B/G}{B/G} — Legendary Creature — Elf Druid 1/3
> When Lluwen enters, mill four cards, then you may put a creature or land card from among the milled cards on top of your library.
> {2}{B/G}{B/G}{B/G}, {T}, Discard a land card: Create a 1/1 black and green Worm creature token for each land card in your graveyard.

**P111d** — for `mill` the engine would bring:
**Funeral Rites** {2}{B} — Sorcery
> You draw two cards, lose 2 life, then mill two cards.

**P111e** — for `discard` the engine would bring:
**Bloodtithe Harvester** {B}{R} — Creature — Vampire 3/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {T}, Sacrifice this creature: Target creature gets -X/-X until end of turn, where X is twice the number of Blood tokens you control. Activate only as a sorcery.

**P111f** — for `discard` the engine would bring:
**Relic of Sauron** {4} — Artifact
> {T}: Add two mana in any combination of {U}, {B}, and/or {R}.
> {3}, {T}: Draw two cards, then discard a card.

---

### C112
**Ayara, Widow of the Realm // Ayara, Furnace Queen** {1}{B}{B} — Legendary Creature — Elf Noble // Legendary Creature — Phyrexian Elf Noble 3/3
> {T}, Sacrifice another creature or artifact: Ayara deals X damage to target opponent or battle and you gain X life, where X is the sacrificed permanent's mana value.
> {5}{R/P}: Transform Ayara. Activate only as a sorcery. ({R/P} can be paid with either {R} or 2 life.) // At the beginning of combat on your turn, return up to one target artifact or creature card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step.

The engine says it looks for: `tokens`, `death-trigger`, `mill`, `sacrifice-fodder`, `death-payoff`, `artifact-tokens`

**P112a** — for `artifact-tokens` the engine would bring:
**Zhentarim Bandit** {1}{B} — Creature — Halfling Rogue 2/1
> Whenever this creature attacks, you may pay 1 life. If you do, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P112b** — for `artifact-tokens` the engine would bring:
**Mintstrosity** {1}{B} — Creature — Horror 3/1
> When this creature dies, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P112c** — for `death-trigger` the engine would bring:
**Injector Crocodile** {4}{B}{B} — Creature — Phyrexian Crocodile 5/5
> When this creature dies, incubate 3. (Create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
> Swampcycling {2} ({2}, Discard this card: Search your library for a Swamp card, reveal it, put it into your hand, then shuffle.)

**P112d** — for `death-trigger` the engine would bring:
**Bile-Vial Boggart** {B} — Creature — Goblin Assassin 1/1
> When this creature dies, put a -1/-1 counter on up to one target creature.

**P112e** — for `sacrifice-fodder` the engine would bring:
**Inquisitive Puppet** {1} — Artifact Creature — Construct 0/2
> When this creature enters, scry 1.
> Exile this creature: Create a 1/1 white Human creature token.

**P112f** — for `sacrifice-fodder` the engine would bring:
**Mire Triton** {1}{B} — Creature — Zombie Merfolk 2/1
> Deathtouch
> When this creature enters, mill two cards and you gain 2 life. (To mill two cards, put the top two cards of your library into your graveyard.)

---

### C113
**Lost in Memories** {1}{R} — Enchantment — Aura
> Flash
> Enchant creature you control
> Enchanted creature gets +1/+1 and has "Whenever this creature deals combat damage to a player, target instant or sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost." (You may cast that card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `spells`, `has:instant|sorcery`, `evasion`

**P113a** — for `spells` the engine would bring:
**Twinferno** {1}{R} — Instant
> Choose one —
> • When you cast your next instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.
> • Target creature you control gains double strike until end of turn. (It deals both first-strike and regular combat damage.)

**P113b** — for `spells` the engine would bring:
**Infuriate** {R} — Instant
> Target creature gets +3/+2 until end of turn.

**P113c** — for `has:instant|sorcery` the engine would bring:
**Molten Rain** {1}{R}{R} — Sorcery
> Destroy target land. If that land was nonbasic, Molten Rain deals 2 damage to the land's controller.

**P113d** — for `has:instant|sorcery` the engine would bring:
**Chandra's Revolution** {3}{R} — Sorcery
> Chandra's Revolution deals 4 damage to target creature. Tap target land. That land doesn't untap during its controller's next untap step.

**P113e** — for `evasion` the engine would bring:
**Yavimaya Barbarian** {R}{G} — Creature — Elf Barbarian 2/2
> Protection from blue

**P113f** — for `evasion` the engine would bring:
**Oros, the Avenger** {3}{R}{W}{B} — Legendary Creature — Dragon 6/6
> Flying
> Whenever Oros deals combat damage to a player, you may pay {2}{W}. If you do, Oros deals 3 damage to each nonwhite creature.

---

### C114
**Lavaborn Muse** {3}{R} — Creature — Spirit 3/3
> At the beginning of each opponent's upkeep, if that player has two or fewer cards in hand, this creature deals 3 damage to that player.

The engine says it looks for: `opp-discard`

**P114a** — for `opp-discard` the engine would bring:
**Lightning Skelemental** {B}{R}{R} — Creature — Elemental Skeleton 6/1
> Trample, haste
> Whenever this creature deals combat damage to a player, that player discards two cards.
> At the beginning of the end step, sacrifice this creature.

**P114b** — for `opp-discard` the engine would bring:
**Thought Prison** {5} — Artifact
> Imprint — When this artifact enters, you may have target player reveal their hand. If you do, choose a nonland card from it and exile that card.
> Whenever a player casts a spell that shares a color or mana value with the exiled card, this artifact deals 2 damage to that player.

---

### C115
**Guardian Gladewalker** {1}{G} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> When this creature enters, put a +1/+1 counter on target creature.

The engine says it looks for: `counters`

**P115a** — for `counters` the engine would bring:
**Toph, the First Metalbender** {1}{R}{G}{W} — Legendary Creature — Human Warrior Ally 3/3
> Nontoken artifacts you control are lands in addition to their other types. (They don't gain the ability to {T} for mana.)
> At the beginning of your end step, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

**P115b** — for `counters` the engine would bring:
**Plaxcaster Frogling** {1}{G}{U} — Creature — Frog Mutant 0/0
> Graft 3 (This creature enters with three +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
> {2}: Target creature with a +1/+1 counter on it gains shroud until end of turn. (It can't be the target of spells or abilities.)

---

### C116
**Tui and La, Moon and Ocean** {3}{U} — Legendary Creature — Fish Spirit 3/3
> Whenever Tui and La become tapped, draw a card.
> Whenever Tui and La become untapped, put a +1/+1 counter on them.

The engine says it looks for: `tap-ability`, `vehicles`

**P116a** — for `vehicles` the engine would bring:
**Meldweb Strider** {4}{U} — Artifact — Vehicle 5/5
> Vigilance
> This Vehicle enters with an oil counter on it.
> Remove an oil counter from this Vehicle: It becomes an artifact creature until end of turn.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

**P116b** — for `vehicles` the engine would bring:
**Unlicensed Hearse** {2} — Artifact — Vehicle */*
> {T}: Exile up to two target cards from a single graveyard.
> Unlicensed Hearse's power and toughness are each equal to the number of cards exiled with it.
> Crew 2

**P116c** — for `tap-ability` the engine would bring:
**Hangarback Walker** {X}{X} — Artifact Creature — Construct 0/0
> This creature enters with X +1/+1 counters on it.
> When this creature dies, create a 1/1 colorless Thopter artifact creature token with flying for each +1/+1 counter on this creature.
> {1}, {T}: Put a +1/+1 counter on this creature.

**P116d** — for `tap-ability` the engine would bring:
**Oaken Siren** {1}{U} — Artifact Creature — Siren Pirate 1/2
> Flying, vigilance
> {T}: Add {U}. Spend this mana only to cast an artifact spell or activate an ability of an artifact source.

---

### C117
**Archpriest of Shadows** {3}{B}{B} — Creature — Human Warlock 4/4
> Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following abilities until end of turn.)
> Deathtouch
> Whenever this creature deals combat damage to a player or battle, return target creature card from your graveyard to the battlefield.

The engine says it looks for: `graveyard`, `evasion-granting`, `discard`, `mill`, `has:creature+mv>=5`

**P117a** — for `evasion-granting` the engine would bring:
**Suspicious Bookcase** {2} — Artifact Creature — Wall 0/4
> Defender
> {3}, {T}: Target creature can't be blocked this turn.

**P117b** — for `evasion-granting` the engine would bring:
**Sewers of Estark** {2}{B}{B} — Instant
> Choose target creature. If it's attacking, it can't be blocked this turn. If it's blocking, prevent all combat damage that would be dealt this combat by it and each creature it's blocking.

**P117c** — for `discard` the engine would bring:
**Skeleton Key** {1} — Artifact — Equipment
> Equipped creature has skulk. (It can't be blocked by creatures with greater power.)
> Whenever equipped creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Equip {2}

**P117d** — for `discard` the engine would bring:
**Bloodcrazed Socialite** {3}{B} — Creature — Vampire 3/3
> Menace
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever this creature attacks, you may sacrifice a Blood token. If you do, it gets +2/+2 until end of turn.

**P117e** — for `has:creature+mv>=5` the engine would bring:
**Golgari Rotwurm** {3}{B}{G} — Creature — Zombie Wurm 5/4
> {B}, Sacrifice a creature: Target player loses 1 life.

**P117f** — for `has:creature+mv>=5` the engine would bring:
**Syr Vondam, the Lucent** {2}{W}{B}{B} — Legendary Creature — Human Knight 4/4
> Deathtouch, lifelink
> Whenever Syr Vondam enters or attacks, other creatures you control get +1/+0 and gain deathtouch until end of turn.

---

### C118
**Pheres-Band Tromper** {3}{G} — Creature — Centaur Warrior 3/3
> Inspired — Whenever this creature becomes untapped, put a +1/+1 counter on it.

The engine says it looks for: `untap`

**P118a** — for `untap` the engine would bring:
**Kiora, Behemoth Beckoner** {2}{G/U} — Legendary Planeswalker — Kiora
> Whenever a creature you control with power 4 or greater enters, draw a card.
> −1: Untap target permanent.

**P118b** — for `untap` the engine would bring:
**Seeker of Skybreak** {1}{G} — Creature — Elf 2/1
> {T}: Untap target creature.

---

### C119
**Season of Weaving** {4}{U}{U} — Sorcery
> Choose up to five {P} worth of modes. You may choose the same mode more than once.
> {P} — Draw a card.
> {P}{P} — Choose an artifact or creature you control. Create a token that's a copy of it.
> {P}{P}{P} — Return each nonland, nontoken permanent to its owner's hand.

The engine says it looks for: `etb`, `has:artifact|creature+etb`

**P119a** — for `etb` the engine would bring:
**Protocol Knight** {3}{U} — Creature — Human Knight 3/4
> When this creature enters, tap target creature an opponent controls. Put a stun counter on that creature if you control another Knight. (If a permanent with a stun counter would become untapped, remove one from it instead.)

**P119b** — for `etb` the engine would bring:
**Hoshi Sato, Exolinguist** {4}{U} — Legendary Creature — Human Scientist 3/3
> Federation — When Hoshi Sato enters, look at the top X cards of your library, where X is the number of creature types among non-Borg creatures you control. Put one of them into your hand and the rest on the bottom of your library in a random order.

**P119c** — for `has:artifact|creature+etb` the engine would bring:
**Foraging Wickermaw** {2} — Artifact Creature — Scarecrow 1/3
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {1}: Add one mana of any color. This creature becomes that color until end of turn. Activate only once each turn.

**P119d** — for `has:artifact|creature+etb` the engine would bring:
**Monk's Fist** {2} — Artifact — Equipment
> Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
> Equipped creature gets +1/+0 and is a Monk in addition to its other types.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C120
**Stormfront Riders** {4}{W} — Creature — Human Soldier 4/3
> Flying
> When this creature enters, return two creatures you control to their owner's hand.
> Whenever this creature or another creature is returned to your hand from the battlefield, create a 1/1 white Soldier creature token.

The engine says it looks for: `etb`, `has:creature+etb`, `bounce`

**P120a** — for `bounce` the engine would bring:
**Angelic Shield** {W}{U} — Enchantment
> Creatures you control get +0/+1.
> Sacrifice this enchantment: Return target creature to its owner's hand.

**P120b** — for `bounce` the engine would bring:
**Fatehold Charm** {W}{U} — Instant
> Choose one —
> • Draw a card. Empower Jace 2.
> • Return target spell or creature to its owner's hand.
> • Creatures you control get +1/+2 until end of turn.

**P120c** — for `has:creature+etb` the engine would bring:
**Dawnfeather Eagle** {4}{W} — Creature — Bird 3/3
> Flying
> When this creature enters, creatures you control get +1/+1 and gain vigilance until end of turn.

**P120d** — for `has:creature+etb` the engine would bring:
**Doctor Jane Foster** {3}{W} — Legendary Creature — Human Doctor 2/3
> Vigilance (Attacking doesn't cause this creature to tap.)
> When Doctor Jane Foster enters, return target creature card with mana value 3 or less from your graveyard to your hand. If you gained life this turn, return that card to the battlefield instead.

**P120e** — for `etb` the engine would bring:
**Reflector Mage** {1}{W}{U} — Creature — Human Wizard 2/3
> When this creature enters, return target creature an opponent controls to its owner's hand. That creature's owner can't cast spells with the same name as that creature until your next turn.

**P120f** — for `etb` the engine would bring:
**Great Desert Prospector** {4}{W} — Creature — Human Artificer 3/2
> When this creature enters, create a tapped Powerstone token for each other creature you control. (They're artifacts with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
