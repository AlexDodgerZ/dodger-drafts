# Pairing audit cycle-022, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-022/A1.txt.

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

### C021
**Ulamog's Reclaimer** {4}{U} — Creature — Eldrazi Processor 2/5
> Devoid (This card has no color.)
> When this creature enters, you may put a card an opponent owns from exile into that player's graveyard. If you do, return target instant or sorcery card from your graveyard to your hand.

The engine says it looks for: `opp-exile`, `spells`

**P021a** — for `opp-exile` the engine would bring:
**Thought Harvester** {3}{U} — Creature — Eldrazi Drone 2/4
> Devoid (This card has no color.)
> Flying
> Whenever you cast a colorless spell, target opponent exiles the top card of their library.

**P021b** — for `opp-exile` the engine would bring:
**Ruination Guide** {2}{U} — Creature — Eldrazi Drone 3/2
> Devoid (This card has no color.)
> Ingest (Whenever this creature deals combat damage to a player, that player exiles the top card of their library.)
> Other colorless creatures you control get +1/+0.

**P021c** — for `spells` the engine would bring:
**Dig Through Time** {6}{U}{U} — Instant
> Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
> Look at the top seven cards of your library. Put two of them into your hand and the rest on the bottom of your library in any order.

**P021d** — for `spells` the engine would bring:
**Warrant // Warden** {W/U}{W/U} // {3}{W}{U} — Instant // Sorcery
> Put target attacking or blocking creature on top of its owner's library. // Create a 4/4 white and blue Sphinx creature token with flying and vigilance.

---

### C022
**Tetsuo, Imperial Champion** {U}{B}{R} — Legendary Creature — Human Samurai 3/3
> Whenever Tetsuo attacks, if it's equipped, choose one —
> • Tetsuo deals damage equal to the greatest mana value among Equipment attached to it to any target.
> • You may cast an instant or sorcery spell from your hand with mana value less than or equal to the greatest mana value among Equipment attached to Tetsuo without paying its mana cost.

The engine says it looks for: `equipment`, `spells`, `fixing`

**P022a** — for `equipment` the engine would bring:
**Scavenged Blade** {1}{R} — Artifact — Equipment
> When this Equipment enters, attach it to target creature you control.
> Equipped creature gets +2/+0.
> Equip {2}{R} ({2}{R}: Attach to target creature you control. Equip only as a sorcery.)

**P022b** — for `equipment` the engine would bring:
**Hard-Won Jitte** {1}{R} — Artifact — Equipment
> Equipped creature has double strike.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P022c** — for `fixing` the engine would bring:
**Atarka Monument** {3} — Artifact
> {T}: Add {R} or {G}.
> {4}{R}{G}: This artifact becomes a 4/4 red and green Dragon artifact creature with flying until end of turn.

**P022d** — for `fixing` the engine would bring:
**Namazu Trader** {3}{B} — Creature — Fish Citizen 3/4
> When this creature enters, you lose 1 life and create a Treasure token.
> Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P022e** — for `spells` the engine would bring:
**Electroduplicate** {2}{R} — Sorcery
> Create a token that's a copy of target creature you control, except it has haste and "At the beginning of the end step, sacrifice this token."
> Flashback {2}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P022f** — for `spells` the engine would bring:
**Mythos of Illuna** {2}{U}{U} — Sorcery
> Create a token that's a copy of target permanent. If {R}{G} was spent to cast this spell, instead create a token that's a copy of that permanent, except the token has "When this token enters, if it's a creature, it fights up to one target creature you don't control."

---

### C023
**There and Back Again** {3}{R}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Up to one target creature can't block for as long as you control this Saga. The Ring tempts you.
> II — Search your library for a Mountain card, put it onto the battlefield, then shuffle.
> III — Create Smaug, a legendary 6/6 red Dragon creature token with flying, haste, and "When Smaug dies, create fourteen Treasure tokens."

The engine says it looks for: `ring`

**P023a** — for `ring` the engine would bring:
**Inherited Envelope** {3} — Artifact
> When this artifact enters, the Ring tempts you.
> {T}: Add one mana of any color.

**P023b** — for `ring` the engine would bring:
**Rohirrim Lancer** {R} — Creature — Human Knight 1/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature dies, the Ring tempts you.

---

### C024
**Haunted Dead** {3}{B} — Creature — Zombie 2/2
> When this creature enters, create a 1/1 white Spirit creature token with flying.
> {1}{B}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

The engine says it looks for: `discard`, `mill`, `graveyard-ability`

**P024a** — for `discard` the engine would bring:
**Bloodcrazed Socialite** {3}{B} — Creature — Vampire 3/3
> Menace
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever this creature attacks, you may sacrifice a Blood token. If you do, it gets +2/+2 until end of turn.

**P024b** — for `discard` the engine would bring:
**Medicine Bag** {3} — Artifact
> {1}, {T}, Discard a card: Regenerate target creature.

**P024c** — for `mill` the engine would bring:
**Discerning Taste** {2}{B} — Sorcery
> Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard. You gain life equal to the greatest power among creature cards put into your graveyard this way.

**P024d** — for `mill` the engine would bring:
**Heirloom Mirror // Inherited Fiend** {1}{B} — Artifact // Creature — Demon
> {1}, {T}, Pay 1 life, Discard a card: Draw a card, mill a card, then put a ritual counter on this artifact. Then if it has three or more ritual counters on it, remove them and transform it. Activate only as a sorcery. // Flying
> {2}{B}: Exile target creature card from a graveyard. Put a +1/+1 counter on this creature.

**P024e** — for `graveyard-ability` the engine would bring:
**Syrix, Carrier of the Flame** {2}{B}{R} — Legendary Creature — Phoenix 3/3
> Flying, haste
> At the beginning of each end step, if a creature card left your graveyard this turn, target Phoenix you control deals damage equal to its power to any target.
> Whenever another Phoenix you control dies, you may cast this card from your graveyard.

**P024f** — for `graveyard-ability` the engine would bring:
**Buried Treasure** {2} — Artifact — Treasure
> {T}, Sacrifice this artifact: Add one mana of any color.
> {5}, Exile this card from your graveyard: Discover 5. Activate only as a sorcery. (Exile cards from the top of your library until you exile a nonland card with mana value 5 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

---

### C025
**Chorale of the Void** {3}{B} — Enchantment — Aura
> Enchant creature you control
> Whenever enchanted creature attacks, put target creature card from defending player's graveyard onto the battlefield under your control tapped and attacking.
> Void — At the beginning of your end step, sacrifice this Aura unless a nonland permanent left the battlefield this turn or a spell was warped this turn.

The engine says it looks for: `sac-outlet`, `has:card+sac-outlet|artifact-tokens|sacrifice-fodder`, `removal`, `has:card+sac-outlet|blink|kill|artifact-tokens`

**P025a** — for `removal` the engine would bring:
**End of the Hunt** {1}{B} — Sorcery
> Target opponent exiles a creature or planeswalker they control with the greatest mana value among creatures and planeswalkers they control.

**P025b** — for `removal` the engine would bring:
**Stabbing Pain** {B} — Instant
> Target creature gets -1/-1 until end of turn. Tap that creature.

**P025c** — for `sac-outlet` the engine would bring:
**Vampire Aristocrat** {2}{B} — Creature — Vampire Rogue Noble 2/2
> Sacrifice a creature: This creature gets +2/+2 until end of turn.

**P025d** — for `sac-outlet` the engine would bring:
**Recurring Nightmare** {2}{B} — Enchantment
> Sacrifice a creature, Return this enchantment to its owner's hand: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.

**P025e** — for `has:card+sac-outlet|artifact-tokens|sacrifice-fodder` the engine would bring:
**Undercity Dire Rat** {1}{B} — Creature — Rat 2/2
> Rat Tail — When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P025f** — for `has:card+sac-outlet|artifact-tokens|sacrifice-fodder` the engine would bring:
**Dusk Legion Zealot** {1}{B} — Creature — Vampire Soldier 1/1
> When this creature enters, you draw a card and you lose 1 life.

---

### C026
**Whisper, Blood Liturgist** {3}{B} — Legendary Creature — Human Cleric 2/2
> {T}, Sacrifice two creatures: Return target creature card from your graveyard to the battlefield.

The engine says it looks for: `graveyard`, `tokens`, `death-trigger`, `discard`, `mill`, `sacrifice-fodder`, `death-payoff`, `has:creature+mv>=5`

**P026a** — for `death-trigger` the engine would bring:
**Necropede** {2} — Artifact Creature — Phyrexian Insect 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, you may put a -1/-1 counter on target creature.

**P026b** — for `death-trigger` the engine would bring:
**Unstoppable Slasher** {2}{B} — Creature — Zombie Assassin 2/3
> Deathtouch
> Whenever this creature deals combat damage to a player, they lose half their life, rounded up.
> When this creature dies, if it had no counters on it, return it to the battlefield tapped under its owner's control with two stun counters on it.

**P026c** — for `tokens` the engine would bring:
**Broodspinner** {B}{G} — Creature — Spider 2/3
> Reach
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> {4}{B}{G}, {T}, Sacrifice this creature: Create a number of 1/1 black and green Insect creature tokens with flying equal to the number of card types among cards in your graveyard.

**P026d** — for `tokens` the engine would bring:
**Debtors' Transport** {5}{B} — Creature — Thrull 5/3
> Afterlife 2 (When this creature dies, create two 1/1 white and black Spirit creature tokens with flying.)

**P026e** — for `has:creature+mv>=5` the engine would bring:
**Shattered Seraph** {4}{W}{U}{B} — Creature — Angel Rogue 4/4
> Flying
> When this creature enters, you gain 3 life.
> {2}, Exile this card from your hand: Target land gains "{T}: Add {W}, {U}, or {B}" until this card is cast from exile. You may cast this card for as long as it remains exiled.

**P026f** — for `has:creature+mv>=5` the engine would bring:
**Armament Dragon** {3}{W}{B}{G} — Creature — Dragon 3/4
> Flying
> When this creature enters, distribute three +1/+1 counters among one, two, or three target creatures you control.

---

### C027
**Dune Drifter** {X}{W}{B} — Artifact — Vehicle 3/3
> When this Vehicle enters, return target artifact or creature card with mana value X or less from your graveyard to the battlefield.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

The engine says it looks for: `graveyard`, `mill`, `discard`

**P027a** — for `graveyard` the engine would bring:
**Failed Conversion** {4}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets -4/-4.
> When enchanted creature dies, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P027b** — for `graveyard` the engine would bring:
**Hemmer, Fixing What Is Broken** {W}{U} — Legendary Creature — Aenar Artificer 2/3
> During your turn, Spacecraft you control have hexproof. (They can't be the targets of spells or abilities your opponents control.)
> Whenever Hemmer becomes tapped, draw a card, then discard a card.

**P027c** — for `discard` the engine would bring:
**Cabal Initiate** {1}{B} — Creature — Human Warlock 2/1
> Discard a card: This creature gains lifelink until end of turn.
> Threshold — This creature gets +1/+2 as long as there are seven or more cards in your graveyard.

**P027d** — for `discard` the engine would bring:
**Tomb Robber** {2}{B} — Creature — Human Pirate 1/1
> Menace
> {1}, Discard a card: This creature explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

**P027e** — for `mill` the engine would bring:
**Syr Konrad, the Grim** {3}{B}{B} — Legendary Creature — Human Knight 5/4
> Whenever another creature dies, or a creature card is put into a graveyard from anywhere other than the battlefield, or a creature card leaves your graveyard, Syr Konrad deals 1 damage to each opponent.
> {1}{B}: Each player mills a card. (They each put the top card of their library into their graveyard.)

**P027f** — for `mill` the engine would bring:
**Taigam, Sidisi's Hand** {3}{U}{B} — Legendary Creature — Human Wizard 3/4
> Skip your draw step.
> At the beginning of your upkeep, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
> {B}, {T}, Exile X cards from your graveyard: Target creature gets -X/-X until end of turn.

---

### C028
**Call the Skybreaker** {5}{U/R}{U/R} — Sorcery
> Create a 5/5 blue and red Elemental creature token with flying.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

The engine says it looks for: `discard`, `mill`

**P028a** — for `mill` the engine would bring:
**Veteran Ice Climber** {1}{U} — Creature — Human Scout 1/3
> Vigilance
> This creature can't be blocked.
> Whenever this creature attacks, up to one target player mills cards equal to this creature's power. (They put that many cards from the top of their library into their graveyard.)

**P028b** — for `mill` the engine would bring:
**Pieces of the Puzzle** {2}{U} — Sorcery
> Reveal the top five cards of your library. Put up to two instant and/or sorcery cards from among them into your hand and the rest into your graveyard.

**P028c** — for `discard` the engine would bring:
**Veronica, Dissident Scribe** {2}{R} — Legendary Creature — Human Artificer Rogue 3/3
> Menace
> Whenever Veronica attacks, you may discard a card. If you do, draw a card.
> Whenever you discard one or more nonland cards for the first time each turn, create a Junk token. (It's an artifact with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")

**P028d** — for `discard` the engine would bring:
**Sanctum of Calm Waters** {3}{U} — Legendary Enchantment — Shrine
> At the beginning of your first main phase, you may draw X cards, where X is the number of Shrines you control. If you do, discard a card.

---

### C029
**Serum-Core Chimera** {2}{U}{R} — Creature — Phyrexian Chimera 2/4
> Flying
> Whenever you cast a noncreature spell, put an oil counter on this creature.
> Remove three oil counters from this creature: Draw a card. Then you may discard a nonland card. When you discard a card this way, this creature deals 3 damage to target creature or planeswalker. Activate only as a sorcery.

The engine says it looks for: `noncreature`, `graveyard-ability`

**P029a** — for `noncreature` the engine would bring:
**Furious Bellow** {1}{R} — Instant
> Target creature gets +3/+0 and gains first strike until end of turn. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P029b** — for `noncreature` the engine would bring:
**Arc Spitter** {1} — Artifact — Equipment
> Equipped creature has "{1}: This creature deals 1 damage to target creature that's blocking it."
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P029c** — for `graveyard-ability` the engine would bring:
**Jaya's Phoenix** {4}{R} — Creature — Phoenix 3/3
> Flying, haste
> Whenever this creature deals combat damage to a player or planeswalker, copy the next loyalty ability you activate this turn when you activate it. You may choose new targets for the copy.
> Whenever you cast a planeswalker spell, you may return this card from your graveyard to the battlefield.

**P029d** — for `graveyard-ability` the engine would bring:
**Shard Phoenix** {4}{R} — Creature — Phoenix 2/2
> Flying (This creature can't be blocked except by creatures with flying or reach.)
> Sacrifice this creature: It deals 2 damage to each creature without flying.
> {R}{R}{R}: Return this card from your graveyard to your hand. Activate only during your upkeep.

---

### C030
**Cryptbreaker** {B} — Creature — Zombie 1/1
> {1}{B}, {T}, Discard a card: Create a 2/2 black Zombie creature token.
> Tap three untapped Zombies you control: You draw a card and lose 1 life.

The engine says it looks for: `tribe-zombie`, `graveyard-ability`

**P030a** — for `graveyard-ability` the engine would bring:
**Dregscape Sliver** {1}{B} — Creature — Sliver 2/2
> Each Sliver creature card in your graveyard has unearth {2}.
> Unearth {2} ({2}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P030b** — for `graveyard-ability` the engine would bring:
**Leering Onlooker** {1}{B} — Creature — Vampire 1/3
> Flying
> {2}{B}{B}, Exile this card from your graveyard: Create two tapped 1/1 black Bat creature tokens with flying.

**P030c** — for `tribe-zombie` the engine would bring:
**Skinrender** {2}{B}{B} — Creature — Phyrexian Zombie 3/3
> When this creature enters, put three -1/-1 counters on target creature.

**P030d** — for `tribe-zombie` the engine would bring:
**Rathi Assassin** {2}{B}{B} — Creature — Phyrexian Zombie Mercenary Assassin 2/2
> {1}{B}{B}, {T}: Destroy target tapped nonblack creature.
> {3}, {T}: Search your library for a Mercenary permanent card with mana value 3 or less, put it onto the battlefield, then shuffle.

---

### C031
**Traxos, Scourge of Kroog** {4} — Legendary Artifact Creature — Dragon Construct 7/7
> Trample
> Traxos enters tapped and doesn't untap during your untap step.
> Whenever you cast a historic spell, untap Traxos. (Artifacts, legendaries, and Sagas are historic.)

The engine says it looks for: `artifacts`

**P031a** — for `artifacts` the engine would bring:
**Genghis Frog** {G}{U} — Legendary Creature — Frog Mutant Rogue 1/3
> Trample
> Whenever Genghis Frog or another Mutant you control enters, create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")

**P031b** — for `artifacts` the engine would bring:
**Kheru Goldkeeper** {1}{B}{G}{U} — Creature — Dragon 3/3
> Flying
> Whenever one or more cards leave your graveyard during your turn, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Renew — {2}{B}{G}{U}, Exile this card from your graveyard: Put two +1/+1 counters and a flying counter on target creature. Activate only as a sorcery.

---

### C032
**Marwyn, the Preserver** {1}{G} — Legendary Creature — Elf Druid 3/2
> Lands you control have hexproof. (They can't be the targets of spells or abilities your opponents control.)
> {2}: Return target land card from your graveyard to your hand.

The engine says it looks for: `lands-in-graveyard`, `mill`, `discard`

**P032a** — for `lands-in-graveyard` the engine would bring:
**Sprouting Goblin** {1}{R} — Creature — Goblin Druid 2/2
> Kicker {G} (You may pay an additional {G} as you cast this spell.)
> When this creature enters, if it was kicked, search your library for a land card with a basic land type, reveal it, put it into your hand, then shuffle.
> {R}, {T}, Sacrifice a land: Draw a card.

**P032b** — for `lands-in-graveyard` the engine would bring:
**Sylvan Safekeeper** {G} — Creature — Human Wizard 1/1
> Sacrifice a land: Target creature you control gains shroud until end of turn. (It can't be the target of spells or abilities.)

**P032c** — for `mill` the engine would bring:
**Lluwen, Imperfect Naturalist** {B/G}{B/G} — Legendary Creature — Elf Druid 1/3
> When Lluwen enters, mill four cards, then you may put a creature or land card from among the milled cards on top of your library.
> {2}{B/G}{B/G}{B/G}, {T}, Discard a land card: Create a 1/1 black and green Worm creature token for each land card in your graveyard.

**P032d** — for `mill` the engine would bring:
**Greenhouse // Rickety Gazebo** {2}{G} // {3}{G} — Enchantment — Room // Enchantment — Room
> Lands you control have "{T}: Add one mana of any color."
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, mill four cards, then return up to two permanent cards from among them to your hand.
> (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

**P032e** — for `discard` the engine would bring:
**Silverglade Pathfinder** {1}{G} — Creature — Dryad Spellshaper 1/1
> {1}{G}, {T}, Discard a card: Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

**P032f** — for `discard` the engine would bring:
**Peer Past the Veil** {2}{R}{G} — Instant
> Discard your hand. Then draw X cards, where X is the number of card types among cards in your graveyard.

---

### C033
**Throne of the Grim Captain // The Grim Captain** {2} — Legendary Artifact // Legendary Creature — Skeleton Spirit Pirate
> {T}: Mill two cards.
> Craft with a Dinosaur, a Merfolk, a Pirate, and a Vampire {4} ({4}, Exile this artifact, Exile the four from among permanents you control and/or cards in your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Menace, trample, lifelink, hexproof
> Whenever The Grim Captain attacks, each opponent sacrifices a nonland permanent of their choice. Then you may put an exiled creature card used to craft The Grim Captain onto the battlefield under your control tapped and attacking.

The engine says it looks for: `tribe-dinosaur|merfolk|pirate|vampire`, `graveyard-ability`

**P033a** — for `tribe-dinosaur|merfolk|pirate|vampire` the engine would bring:
**Epicure of Blood** {4}{B} — Creature — Vampire 4/4
> Whenever you gain life, each opponent loses 1 life.

**P033b** — for `tribe-dinosaur|merfolk|pirate|vampire` the engine would bring:
**Moroii** {2}{U}{B} — Creature — Vampire 4/4
> Flying
> At the beginning of your upkeep, you lose 1 life.

**P033c** — for `graveyard-ability` the engine would bring:
**Lokhust Heavy Destroyer** {1}{B}{B}{B} — Artifact Creature — Necron 3/2
> Flying
> Enmitic Exterminator — When this creature enters, each player sacrifices a creature of their choice.
> Unearth {5}{B}{B}{B} ({5}{B}{B}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P033d** — for `graveyard-ability` the engine would bring:
**Bloodsoaked Champion** {B} — Creature — Human Warrior 2/1
> This creature can't block.
> Raid — {1}{B}: Return this card from your graveyard to the battlefield. Activate only if you attacked this turn.

---

### C034
**Geistlight Snare** {2}{U} — Instant
> This spell costs {1} less to cast if you control a Spirit. It also costs {1} less to cast if you control an enchantment.
> Counter target spell unless its controller pays {3}.

The engine says it looks for: `enchantments`, `tribe-spirit`

**P034a** — for `enchantments` the engine would bring:
**Mark of Eviction** {U} — Enchantment — Aura
> Enchant creature
> At the beginning of your upkeep, return enchanted creature and all Auras attached to that creature to their owners' hands.

**P034b** — for `enchantments` the engine would bring:
**Kitnap** {2}{U}{U} — Enchantment — Aura
> Gift a card (You may promise an opponent a gift as you cast this spell. If you do, when it enters, they draw a card.)
> Enchant creature
> When this Aura enters, tap enchanted creature. If the gift wasn't promised, put three stun counters on it.
> You control enchanted creature.

**P034c** — for `tribe-spirit` the engine would bring:
**Foggy Swamp Spirit Keeper** {1}{U}{B} — Creature — Human Druid Ally 2/4
> Lifelink
> Whenever you draw your second card each turn, create a 1/1 colorless Spirit creature token with "This token can't block or be blocked by non-Spirit creatures."

**P034d** — for `tribe-spirit` the engine would bring:
**Cemetery Illuminator** {1}{U}{U} — Creature — Spirit 2/3
> Flying
> Whenever this creature enters or attacks, exile a card from a graveyard.
> You may look at the top card of your library any time.
> Once each turn, you may cast a spell from the top of your library if it shares a card type with a card exiled with this creature.

---

### C035
**Mercurial Pretender** {4}{U} — Creature — Shapeshifter 0/0
> You may have this creature enter as a copy of a creature you control, except it has "{2}{U}{U}: Return this creature to its owner's hand."

The engine says it looks for: `etb`, `has:creature+etb`

**P035a** — for `etb` the engine would bring:
**Multiform Wonder** {5} — Artifact Creature — Construct 3/3
> When this creature enters, you get {E}{E}{E} (three energy counters).
> Pay {E}: This creature gains your choice of flying, vigilance, or lifelink until end of turn.
> Pay {E}: This creature gets +2/-2 or -2/+2 until end of turn.

**P035b** — for `etb` the engine would bring:
**Agency Outfitter** {4}{U}{U} — Creature — Sphinx Detective 4/3
> Flying
> When this creature enters, you may search your graveyard, hand and/or library for a card named Magnifying Glass and/or a card named Thinking Cap and put them onto the battlefield. If you search your library this way, shuffle.

**P035c** — for `has:creature+etb` the engine would bring:
**Hama, the Bloodbender** {2}{U/B}{U/B}{U/B} — Legendary Creature — Human Warlock 3/3
> When Hama enters, target opponent mills three cards. Exile up to one noncreature, nonland card from that player's graveyard. For as long as you control Hama, you may cast the exiled card during your turn by waterbending {X} rather than paying its mana cost, where X is its mana value. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

**P035d** — for `has:creature+etb` the engine would bring:
**Vodalian Merchant** {1}{U} — Creature — Merfolk 1/2
> When this creature enters, draw a card, then discard a card.

---

### C036
**Sunbird's Invocation** {5}{R} — Enchantment
> Whenever you cast a spell from your hand, reveal the top X cards of your library, where X is that spell's mana value. You may cast a spell with mana value X or less from among cards revealed this way without paying its mana cost. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `spells`

**P036a** — for `spells` the engine would bring:
**Kindled Fury** {R} — Instant
> Target creature gets +1/+0 and gains first strike until end of turn. (It deals combat damage before creatures without first strike.)

**P036b** — for `spells` the engine would bring:
**Highway Robbery** {1}{R} — Sorcery
> You may discard a card or sacrifice a land. If you do, draw two cards.
> Plot {1}{R} (You may pay {1}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

---

### C037
**Priests of Norn** {2}{W} — Creature — Phyrexian Cleric 1/4
> Vigilance
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

The engine says it looks for: `poison`, `buff`

**P037a** — for `buff` the engine would bring:
**Tenth District Guard** {1}{W} — Creature — Human Soldier 2/2
> When this creature enters, target creature gets +0/+1 until end of turn.

**P037b** — for `buff` the engine would bring:
**Moment of Glory** {W} — Sorcery
> Put a +1/+1 counter on target creature you control. If this spell was cast from a graveyard, also put a +1/+1 counter on each other creature you control.
> Flashback {4}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P037c** — for `poison` the engine would bring:
**Duelist of Deep Faith** {1}{W} — Creature — Phyrexian Soldier 2/2
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> During your turn, this creature has first strike.

**P037d** — for `poison` the engine would bring:
**Indoctrination Attendant** {3}{W} — Creature — Phyrexian Cleric 3/4
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature enters, you may return another permanent you control to its owner's hand. If you do, create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block."

---

### C038
**Memory Plunder** {U/B}{U/B}{U/B}{U/B} — Instant
> You may cast target instant or sorcery card from an opponent's graveyard without paying its mana cost.

The engine says it looks for: `opp-mill`

**P038a** — for `opp-mill` the engine would bring:
**Flitting Guerrilla** {2}{B} — Creature — Faerie Rogue 2/2
> Flying
> When this creature dies, each player mills two cards. Then you may exile this card. When you do, put target creature or battle card from your graveyard on top of your library. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

**P038b** — for `opp-mill` the engine would bring:
**Thought Scour** {U} — Instant
> Target player mills two cards.
> Draw a card.

---

### C039
**Elderfang Ritualist** {2}{B} — Creature — Elf Cleric 3/1
> When this creature dies, return another target Elf card from your graveyard to your hand.

The engine says it looks for: `has:elf`, `sac-outlet`

**P039a** — for `has:elf` the engine would bring:
**Blightsoil Druid** {1}{B} — Creature — Elf Druid 1/2
> {T}, Pay 1 life: Add {G}.

**P039b** — for `has:elf` the engine would bring:
**Amorphous Axe** {2} — Artifact — Equipment
> Equipped creature gets +3/+0 and is every creature type.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P039c** — for `sac-outlet` the engine would bring:
**Voracious Null** {2}{B} — Creature — Zombie 2/2
> {1}{B}, Sacrifice another creature: Put two +1/+1 counters on this creature. Activate only as a sorcery.

**P039d** — for `sac-outlet` the engine would bring:
**Agency Coroner** {4}{B} — Creature — Ogre Cleric 3/6
> {2}{B}, Sacrifice another creature: Draw a card. If the sacrificed creature was suspected, draw two cards instead.

---

### C040
**Prickly Marmoset** {2}{R} — Creature — Monkey 2/3
> First strike
> Whenever you cycle a card, this creature gets +2/+0 until end of turn.

The engine says it looks for: `cycling`

**P040a** — for `cycling` the engine would bring:
**Inferno Jet** {5}{R} — Sorcery
> Inferno Jet deals 6 damage to target opponent or planeswalker.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P040b** — for `cycling` the engine would bring:
**Zog, Triceraton Castaway** {4}{R} — Legendary Creature — Dinosaur Soldier 5/4
> Reach, trample
> When Zog enters, target creature can't block this turn.
> Mountaincycling {2} ({2}, Discard this card: Search your library for a Mountain card, reveal it, put it into your hand, then shuffle.)

---

### C041
**Jefferies Tube** {1} — Artifact
> {2}, {T}: Put two charge counters on target artifact.
> {3}, {T}: Target creature you control can't be blocked this turn.
> {4}, {T}: Draw a card. You may put a land card from your hand onto the battlefield tapped.

The engine says it looks for: `saboteur`, `charge-counters`, `proliferate`

**P041a** — for `charge-counters` the engine would bring:
**Everflowing Chalice** {0} — Artifact
> Multikicker {2} (You may pay an additional {2} any number of times as you cast this spell.)
> This artifact enters with a charge counter on it for each time it was kicked.
> {T}: Add {C} for each charge counter on this artifact.

**P041b** — for `charge-counters` the engine would bring:
**Reckoner Bankbuster** {2} — Artifact — Vehicle 4/4
> This Vehicle enters with three charge counters on it.
> {2}, {T}, Remove a charge counter from this Vehicle: Draw a card. Then if there are no charge counters on this Vehicle, create a Treasure token and a 1/1 colorless Pilot creature token with "This token crews Vehicles as though its power were 2 greater."
> Crew 3

**P041c** — for `saboteur` the engine would bring:
**Dokuchi Silencer** {1}{B} — Creature — Human Ninja 2/1
> Ninjutsu {1}{B} ({1}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, you may discard a creature card. When you do, destroy target creature or planeswalker that player controls.

**P041d** — for `saboteur` the engine would bring:
**Drider** {4}{B} — Creature — Elf Spider 4/3
> Reach
> Whenever this creature deals combat damage to a player, create a 2/1 black Spider creature token with reach and menace.

**P041e** — for `proliferate` the engine would bring:
**Cacophony Scamp** {R} — Creature — Phyrexian Goblin Warrior 1/1
> Whenever this creature deals combat damage to a player, you may sacrifice it. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> When this creature dies, it deals damage equal to its power to any target.

**P041f** — for `proliferate` the engine would bring:
**Wanderer's Strike** {4}{W} — Sorcery
> Exile target creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C042
**Galloping Lizrog** {3}{G}{U} — Creature — Frog Lizard 3/3
> Trample
> When this creature enters, you may remove any number of +1/+1 counters from among creatures you control. If you do, put twice that many +1/+1 counters on this creature.

The engine says it looks for: `counters`

**P042a** — for `counters` the engine would bring:
**Golgari Raiders** {3}{G} — Creature — Elf Warrior 0/0
> Haste
> Undergrowth — This creature enters with a +1/+1 counter on it for each creature card in your graveyard.

**P042b** — for `counters` the engine would bring:
**Zar Ojanen, Scion of Efrava** {3}{G}{W} — Legendary Creature — Cat Warrior 4/4
> Domain — Whenever Zar Ojanen becomes tapped, put a +1/+1 counter on each creature you control with toughness less than the number of basic land types among lands you control.

---

### C043
**Tomik, Wielder of Law** {1}{W}{B} — Legendary Creature — Human Advisor 2/4
> Affinity for planeswalkers (This spell costs {1} less to cast for each planeswalker you control.)
> Flying, vigilance
> Whenever an opponent attacks with creatures, if two or more of those creatures are attacking you and/or planeswalkers you control, that opponent loses 3 life and you draw a card.

The engine says it looks for: `planeswalkers`

**P043a** — for `planeswalkers` the engine would bring:
**Gideon Blackblade** {1}{W}{W} — Legendary Planeswalker — Gideon
> During your turn, Gideon Blackblade is a 4/4 Human Soldier creature with indestructible that's still a planeswalker.
> Prevent all damage that would be dealt to Gideon Blackblade during your turn.
> +1: Up to one other target creature you control gains your choice of vigilance, lifelink, or indestructible until end of turn.
> −6: Exile target nonland permanent.

**P043b** — for `planeswalkers` the engine would bring:
**Dovin, Hand of Control** {2}{W/U} — Legendary Planeswalker — Dovin
> Artifact, instant, and sorcery spells your opponents cast cost {1} more to cast.
> −1: Until your next turn, prevent all damage that would be dealt to and dealt by target permanent an opponent controls.

---

### C044
**Codie, Ravenous Codex** {3} — Legendary Artifact Creature — Book Construct 1/4
> Whenever you cast a prepared spell, copy it. You may choose new targets for the copy.
> {W}{U}{B}{R}{G}, {T}: Each creature you control becomes prepared. (Only creatures with prepare spells can become prepared.)

The engine says it looks for: `prepare`, `five-color`

**P044a** — for `prepare` the engine would bring:
**Blazing Firesinger // Seething Song** {2}{R} // {2}{R} — Creature — Dwarf Bard // Instant 2/3
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Add {R}{R}{R}{R}{R}.

**P044b** — for `prepare` the engine would bring:
**Void Extrapolator // Omit Variables** {1}{B} // {U/B} — Creature — Aetherborn Warlock // Sorcery 2/2
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> Threshold — This creature gets +1/+1 as long as there are seven or more cards in your graveyard. // Mill three cards. (Put the top three cards of your library into your graveyard.)

**P044c** — for `five-color` the engine would bring:
**Cryptolith Fragment // Aurora of Emrakul** {3} — Artifact // Creature — Eldrazi Reflection
> This artifact enters tapped.
> {T}: Add one mana of any color. Each player loses 1 life.
> At the beginning of your upkeep, if each player has 10 or less life, transform this artifact. // Flying, deathtouch
> Whenever this creature attacks, each opponent loses 3 life.

**P044d** — for `five-color` the engine would bring:
**Wickersmith's Tools** {3} — Artifact
> Whenever one or more -1/-1 counters are put on a creature, put a charge counter on this artifact.
> {T}: Add one mana of any color.
> {5}, {T}, Sacrifice this artifact: Create X tapped 2/2 colorless Scarecrow artifact creature tokens, where X is the number of charge counters on this artifact.

---

### C045
**Dragonstorm Forecaster** {U} — Creature — Human Scout 0/3
> {2}, {T}: Search your library for a card named Dragonstorm Globe or Boulderborn Dragon, reveal it, put it into your hand, then shuffle.

The engine says it looks for: `card:Dragonstorm_Globe`, `card:Boulderborn_Dragon`

**P045a** — for `card:Dragonstorm_Globe` the engine would bring:
**Dragonstorm Globe** {3} — Artifact
> Each Dragon you control enters with an additional +1/+1 counter on it.
> {T}: Add one mana of any color.

**P045c** — for `card:Boulderborn_Dragon` the engine would bring:
**Boulderborn Dragon** {5} — Artifact Creature — Dragon 3/3
> Flying, vigilance
> Whenever this creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

---

### C046
**Blastoneuron** {3}{B} — Creature — Jellyfish Leech 2/2
> Flying
> When this creature enters, exile target creature card with mana value 3 or less from your graveyard. Create a token that's a copy of it. That token gains haste. Sacrifice it at the beginning of the next end step.
> Whenever one or more cards leave your graveyard, each opponent loses 1 life and you gain 1 life.

The engine says it looks for: `graveyard`, `mill`, `discard`, `recursion`, `graveyard-exile`, `graveyard-ability`, `reanimation`, `has:creature+mv<=3`

**P046a** — for `graveyard-ability` the engine would bring:
**Rags // Riches** {2}{B}{B} // {5}{U}{U} — Sorcery // Sorcery
> All creatures get -2/-2 until end of turn. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Each opponent chooses a creature they control. You gain control of those creatures.

**P046b** — for `graveyard-ability` the engine would bring:
**Auntie's Snitch** {2}{B} — Creature — Goblin Rogue 3/1
> This creature can't block.
> Prowl {1}{B} (You may cast this for its prowl cost if you dealt combat damage to a player this turn with a Goblin or Rogue.)
> Whenever a Goblin or Rogue you control deals combat damage to a player, if this card is in your graveyard, you may return this card to your hand.

**P046c** — for `has:creature+mv<=3` the engine would bring:
**Project Deathlok Soldier** {B} — Artifact Creature — Zombie Soldier 1/2
> {2}{B}: Return this card from your graveyard to your hand.

**P046d** — for `has:creature+mv<=3` the engine would bring:
**Infestation Sage** {B} — Creature — Elf Warlock 1/1
> When this creature dies, create a 1/1 black and green Insect creature token with flying.

**P046e** — for `graveyard-exile` the engine would bring:
**Dread Rider** {5}{B} — Creature — Spirit Knight 3/7
> {1}{B}, {T}, Exile a creature card from your graveyard: Target opponent loses 3 life.

**P046f** — for `graveyard-exile` the engine would bring:
**Sarcatog** {1}{B}{R} — Creature — Atog 1/2
> Exile two cards from your graveyard: This creature gets +1/+1 until end of turn.
> Sacrifice an artifact: This creature gets +1/+1 until end of turn.

---

### C047
**Fortune, Loyal Steed** {2}{W} — Legendary Creature — Beast Mount 2/4
> When Fortune enters, scry 2.
> Whenever Fortune attacks while saddled, at end of combat, exile it and up to one creature that saddled it this turn, then return those cards to the battlefield under their owner's control.
> Saddle 1

The engine says it looks for: `etb`

**P047a** — for `etb` the engine would bring:
**Dueling Coach** {3}{W} — Creature — Human Monk 2/2
> When this creature enters, put a +1/+1 counter on target creature.
> {4}{W}, {T}: Put a +1/+1 counter on each creature you control with a +1/+1 counter on it.

**P047b** — for `etb` the engine would bring:
**Momo, Rambunctious Rascal** {2}{W} — Legendary Creature — Lemur Bat Ally 1/1
> Flying (This creature can't be blocked except by creatures with flying or reach.)
> When Momo enters, he deals 4 damage to target tapped creature an opponent controls.

---

### C048
**Extraordinary Journey** {X}{X}{U}{U} — Enchantment
> When this enchantment enters, exile up to X target creatures. For each of those cards, its owner may play it for as long as it remains exiled.
> Whenever one or more nontoken creatures enter, if one or more of them entered from exile or was cast from exile, you draw a card. This ability triggers only once each turn.

The engine says it looks for: `etb`, `plot`

**P048a** — for `etb` the engine would bring:
**Whirler Virtuoso** {1}{U}{R} — Creature — Vedalken Artificer 2/3
> When this creature enters, you get {E}{E}{E} (three energy counters).
> Pay {E}{E}{E}: Create a 1/1 colorless Thopter artifact creature token with flying.

**P048b** — for `etb` the engine would bring:
**Drowner of Hope** {5}{U} — Creature — Eldrazi 5/5
> Devoid (This card has no color.)
> When this creature enters, create two 1/1 colorless Eldrazi Scion creature tokens. They have "Sacrifice this token: Add {C}."
> Sacrifice an Eldrazi Scion: Tap target creature.

**P048c** — for `plot` the engine would bring:
**Lilah, Undefeated Slickshot** {1}{U}{R} — Legendary Creature — Human Rogue 3/3
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever you cast a multicolored instant or sorcery spell from your hand, exile that spell instead of putting it into your graveyard as it resolves. If you do, it becomes plotted. (You may cast it as a sorcery on a later turn without paying its mana cost.)

**P048d** — for `plot` the engine would bring:
**Plan the Heist** {2}{U}{U} — Sorcery
> Surveil 3 if you have no cards in hand. Then draw three cards. (To surveil 3, look at the top three cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> Plot {3}{U} (You may pay {3}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

---

### C049
**Glittering Stockpile** {2}{R} — Artifact — Treasure
> {T}: Add {R}. Put a stash counter on this artifact.
> {T}, Sacrifice this artifact: Add X mana of any one color, where X is the number of stash counters on this artifact.

The engine says it looks for: `mana-sink`

**P049a** — for `mana-sink` the engine would bring:
**Stuffed Bear** {2} — Artifact
> {2}: This artifact becomes a 4/4 green Bear artifact creature until end of turn.

**P049b** — for `mana-sink` the engine would bring:
**Foriysian Totem** {3} — Artifact
> {T}: Add {R}.
> {4}{R}: This artifact becomes a 4/4 red Giant artifact creature with trample until end of turn.
> As long as this artifact is a creature, it can block an additional creature each combat.

---

### C050
**Goblin Medics** {2}{R} — Creature — Goblin Shaman 1/1
> Whenever this creature becomes tapped, it deals 1 damage to any target.

The engine says it looks for: `vehicles`, `taps-own`

**P050a** — for `taps-own` the engine would bring:
**Galvanizing Sawship** {5}{R} — Artifact — Spacecraft 6/5
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 3+.)
> 3+ | Flying, haste

**P050b** — for `taps-own` the engine would bring:
**The Regalia** {4} — Legendary Artifact — Vehicle 4/4
> Haste
> Whenever The Regalia attacks, reveal cards from the top of your library until you reveal a land card. Put that card onto the battlefield tapped and the rest on the bottom of your library in a random order.
> Crew 1

**P050c** — for `vehicles` the engine would bring:
**Renegade Freighter** {3} — Artifact — Vehicle 4/3
> Whenever this Vehicle attacks, it gets +1/+1 and gains trample until end of turn.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P050d** — for `vehicles` the engine would bring:
**Rocketeer Boostbuggy** {R}{G} — Artifact — Vehicle 3/2
> Whenever this Vehicle attacks, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Exhaust — {3}: This Vehicle becomes an artifact creature. Put a +1/+1 counter on it. (Activate each exhaust ability only once.)
> Crew 1

---

### C051
**Arcanist's Owl** {W/U}{W/U}{W/U}{W/U} — Artifact Creature — Bird 3/3
> Flying
> When this creature enters, look at the top four cards of your library. You may reveal an artifact or enchantment card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `artifacts`, `enchantments`

**P051a** — for `enchantments` the engine would bring:
**Felidar Umbra** {1}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature has lifelink.
> {1}{W}: Attach this Aura to target creature you control.
> Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

**P051b** — for `enchantments` the engine would bring:
**Rousing Read** {2}{U} — Enchantment — Aura
> Enchant creature
> When this Aura enters, draw two cards, then discard a card.
> Enchanted creature gets +1/+1 and has flying.

**P051c** — for `artifacts` the engine would bring:
**Ronin Warclub** {3} — Artifact — Equipment
> Equipped creature gets +2/+1.
> Whenever a creature you control enters, attach this Equipment to that creature.
> Equip {5} ({5}: Attach to target creature you control. Equip only as a sorcery.)

**P051d** — for `artifacts` the engine would bring:
**Power Plant Worker** {5} — Artifact Creature — Assembly-Worker 4/4
> {3}: This creature gets +2/+2 until end of turn. If you control creatures named Mine Worker and Tower Worker, put two +1/+1 counters on this creature instead. Activate only once each turn.

---

### C052
**Fiery Encore** {4}{R} — Sorcery
> Discard a card, then draw a card. When you discard a nonland card this way, Fiery Encore deals damage equal to that card's mana value to target creature or planeswalker.
> Storm (When you cast this spell, copy it for each spell cast before it this turn.)

The engine says it looks for: `spells`, `second-spell`, `graveyard-ability`

**P052a** — for `spells` the engine would bring:
**Crash and Burn** {3}{R} — Instant
> Choose one —
> • Destroy target Vehicle.
> • Crash and Burn deals 6 damage to target creature or planeswalker.

**P052b** — for `spells` the engine would bring:
**Burn the Impure** {1}{R} — Instant
> Burn the Impure deals 3 damage to target creature. If that creature has infect, Burn the Impure deals 3 damage to that creature's controller.

**P052c** — for `second-spell` the engine would bring:
**Ancestral Anger** {R} — Sorcery
> Target creature gains trample and gets +X/+0 until end of turn, where X is 1 plus the number of cards named Ancestral Anger in your graveyard.
> Draw a card.

**P052d** — for `second-spell` the engine would bring:
**Redirect Lightning** {R} — Instant — Lesson
> As an additional cost to cast this spell, pay 5 life or pay {2}.
> Change the target of target spell or ability with a single target.

**P052e** — for `graveyard-ability` the engine would bring:
**Jack-o'-Lantern** {1} — Artifact
> {1}, {T}, Sacrifice this artifact: Exile up to one target card from a graveyard. Draw a card.
> {1}, Exile this card from your graveyard: Add one mana of any color.

**P052f** — for `graveyard-ability` the engine would bring:
**Electric Revelation** {2}{R} — Instant
> As an additional cost to cast this spell, discard a card.
> Draw two cards.
> Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

---

### C053
**Bushmeat Poacher** {3}{B} — Creature — Human Soldier 2/4
> {1}, {T}, Sacrifice another creature: You gain life equal to the sacrificed creature's toughness. Draw a card.

The engine says it looks for: `tokens`, `death-trigger`, `sacrifice-fodder`, `death-payoff`

**P053a** — for `death-payoff` the engine would bring:
**Pirate Peddlers** {2}{B} — Creature — Human Pirate 2/2
> Deathtouch
> Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.

**P053b** — for `death-payoff` the engine would bring:
**Blade of the Bloodchief** {1} — Artifact — Equipment
> Whenever a creature dies, put a +1/+1 counter on equipped creature. If equipped creature is a Vampire, put two +1/+1 counters on it instead.
> Equip {1}

**P053c** — for `tokens` the engine would bring:
**Trading Post** {4} — Artifact
> {1}, {T}, Discard a card: You gain 4 life.
> {1}, {T}, Pay 1 life: Create a 0/1 white Goat creature token.
> {1}, {T}, Sacrifice a creature: Return target artifact card from your graveyard to your hand.
> {1}, {T}, Sacrifice an artifact: Draw a card.

**P053d** — for `tokens` the engine would bring:
**Quest for the Gravelord** {B} — Enchantment
> Whenever a creature dies, you may put a quest counter on this enchantment.
> Remove three quest counters from this enchantment and sacrifice it: Create a 5/5 black Zombie Giant creature token.

**P053e** — for `death-trigger` the engine would bring:
**Callous Inspector** {B} — Creature — Human Soldier 1/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature dies, it deals 1 damage to you. Create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P053f** — for `death-trigger` the engine would bring:
**Thought Gorger** {2}{B}{B} — Creature — Horror 2/2
> Trample
> When this creature enters, put a +1/+1 counter on it for each card in your hand. If you do, discard your hand.
> When this creature leaves the battlefield, draw a card for each +1/+1 counter on it.

---

### C054
**Unstable Experiment** {1}{U} — Instant
> Target player draws a card, then up to one target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

The engine says it looks for: `graveyard-ability`

**P054a** — for `graveyard-ability` the engine would bring:
**Sleep of the Dead** {U} — Sorcery
> Tap target creature. It doesn't untap during its controller's next untap step.
> Escape—{2}{U}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

**P054b** — for `graveyard-ability` the engine would bring:
**Open Communications** {U} — Sorcery
> Draw a card.
> Beam me up {2}{U} (You may cast this card from your graveyard for {2}{U} if you also return a creature you control to its owner's hand. Then exile this spell.)

---

### C055
**Vexing Puzzlebox** {3} — Artifact
> Whenever you roll one or more dice, put a number of charge counters on this artifact equal to the result.
> {T}: Add one mana of any color. Roll a d20.
> {T}, Remove 100 charge counters from this artifact: Search your library for an artifact card, put that card onto the battlefield, then shuffle.

The engine says it looks for: `dice`, `artifacts`, `proliferate`

**P055a** — for `dice` the engine would bring:
**Pokey, the Scallywagg** {U}{R} — Legendary Creature — Brushwagg Pirate 2/2
> Menace
> If you would flip a coin, you may instead roll a d20. 1−10 is tails and 11−20 is heads. (It counts as rolling a die, not flipping a coin.)
> If you would roll a d20, you may instead flip a coin. Tails is 1 and heads is 20. (It counts as flipping a coin, not rolling a die.)

**P055b** — for `dice` the engine would bring:
**Contraband Livestock** {1}{W} — Instant
> Exile target creature, then roll a d20.
> 1—9 | Its controller creates a 4/4 green Ox creature token.
> 10—19 | Its controller creates a 2/2 green Boar creature token.
> 20 | Its controller creates a 0/1 white Goat creature token.

**P055c** — for `proliferate` the engine would bring:
**Atomize** {2}{B}{G} — Instant
> Destroy target nonland permanent. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P055d** — for `proliferate` the engine would bring:
**Dramatist's Puppet** {4} — Artifact Creature — Construct 2/4
> When this creature enters, for each kind of counter on target permanent, put another counter of that kind on it or remove one from it.

**P055e** — for `artifacts` the engine would bring:
**Dromoka Monument** {3} — Artifact
> {T}: Add {G} or {W}.
> {4}{G}{W}: This artifact becomes a 4/4 green and white Dragon artifact creature with flying until end of turn.

**P055f** — for `artifacts` the engine would bring:
**Self-Assembler** {5} — Artifact Creature — Assembly-Worker 4/4
> When this creature enters, you may search your library for an Assembly-Worker creature card, reveal it, put it into your hand, then shuffle.

---

### C056
**Emmara, Soul of the Accord** {G}{W} — Legendary Creature — Elf Cleric 2/2
> Whenever Emmara becomes tapped, create a 1/1 white Soldier creature token with lifelink.

The engine says it looks for: `vehicles`, `taps-own`

**P056a** — for `taps-own` the engine would bring:
**Bramblesnap** {1}{G} — Creature — Elemental 1/1
> Trample
> Tap an untapped creature you control: This creature gets +1/+1 until end of turn.

**P056b** — for `taps-own` the engine would bring:
**Thundering Broodwagon** {2}{B}{B}{G}{G} — Artifact — Vehicle 6/5
> Reach, menace
> When this Vehicle enters, destroy target nonland permanent an opponent controls with mana value 4 or less.
> Crew 3
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P056c** — for `vehicles` the engine would bring:
**Debris Beetle** {2}{B}{G} — Artifact — Vehicle 6/6
> Trample
> When this Vehicle enters, each opponent loses 3 life and you gain 3 life.
> Crew 2

**P056d** — for `vehicles` the engine would bring:
**Raiders' Karve** {3} — Artifact — Vehicle 4/4
> Whenever this Vehicle attacks, look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped.
> Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C057
**Grazilaxx, Illithid Scholar** {1}{U}{U} — Legendary Creature — Horror 3/2
> Whenever a creature you control becomes blocked, you may return it to its owner's hand.
> Whenever one or more creatures you control deal combat damage to a player, draw a card.

The engine says it looks for: `etb`, `saboteur`, `evasion-granting`, `has:creature+etb`, `attackers`

**P057a** — for `attackers` the engine would bring:
**Riptide Chimera** {2}{U} — Enchantment Creature — Chimera 3/4
> Flying
> At the beginning of your upkeep, return an enchantment you control to its owner's hand.

**P057b** — for `attackers` the engine would bring:
**Shao Jun** {1}{U}{R} — Legendary Creature — Human Assassin 3/3
> Leap Strike — During your turn, Shao Jun has flying and first strike.
> Rope Dart — Tap two untapped artifacts you control: Shao Jun deals 1 damage to each opponent.

**P057c** — for `etb` the engine would bring:
**Koilos Roc** {4}{U} — Creature — Bird 3/3
> Flash
> Flying
> When this creature enters, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

**P057d** — for `etb` the engine would bring:
**Hama, the Bloodbender** {2}{U/B}{U/B}{U/B} — Legendary Creature — Human Warlock 3/3
> When Hama enters, target opponent mills three cards. Exile up to one noncreature, nonland card from that player's graveyard. For as long as you control Hama, you may cast the exiled card during your turn by waterbending {X} rather than paying its mana cost, where X is its mana value. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

**P057e** — for `evasion-granting` the engine would bring:
**Executioner's Hood** {2} — Artifact — Equipment
> Equipped creature has intimidate. (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P057f** — for `evasion-granting` the engine would bring:
**Sky Weaver** {1}{U} — Creature — Metathran Wizard 2/1
> {2}: Target white or black creature gains flying until end of turn. (It can't be blocked except by creatures with flying or reach.)

---

### C058
**Returned Centaur** {3}{B} — Creature — Zombie Centaur 2/4
> When this creature enters, target player mills four cards.

The engine says it looks for: `graveyard-ability`

**P058a** — for `graveyard-ability` the engine would bring:
**Dregscape Zombie** {1}{B} — Creature — Zombie 2/1
> Unearth {B} ({B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P058b** — for `graveyard-ability` the engine would bring:
**Leering Onlooker** {1}{B} — Creature — Vampire 1/3
> Flying
> {2}{B}{B}, Exile this card from your graveyard: Create two tapped 1/1 black Bat creature tokens with flying.

---

### C059
**Maze's Mantle** {2}{G} — Enchantment — Aura
> Flash
> Enchant creature
> When this Aura enters, if enchanted creature has toxic, that creature gains hexproof until end of turn.
> Enchanted creature gets +2/+2.

The engine says it looks for: `poison`

**P059a** — for `poison` the engine would bring:
**Ixhel, Scion of Atraxa** {1}{W}{B}{G} — Legendary Creature — Phyrexian Angel 2/5
> Flying, vigilance, toxic 2
> Corrupted — At the beginning of your end step, each opponent who has three or more poison counters exiles the top card of their library face down. You may look at and play those cards for as long as they remain exiled, and you may spend mana as though it were mana of any color to cast those spells.

**P059b** — for `poison` the engine would bring:
**Grafted Exoskeleton** {4} — Artifact — Equipment
> Equipped creature gets +2/+2 and has infect. (It deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Whenever this Equipment becomes unattached from a permanent, sacrifice that permanent.
> Equip {2}

---

### C060
**Hungry Lynx** {1}{G} — Creature — Cat 2/2
> Cats you control have protection from Rats. (They can't be blocked, targeted, or dealt damage by Rats.)
> At the beginning of your end step, target opponent creates a 1/1 black Rat creature token with deathtouch.
> Whenever a Rat dies, put a +1/+1 counter on each Cat you control.

The engine says it looks for: `tribe-cat`

**P060a** — for `tribe-cat` the engine would bring:
**Temur Sabertooth** {2}{G}{G} — Creature — Cat 4/3
> {1}{G}: You may return another creature you control to its owner's hand. If you do, this creature gains indestructible until end of turn.

**P060b** — for `tribe-cat` the engine would bring:
**Panther Robot** {10} — Artifact Creature — Cat Robot 8/8
> Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
> Reach, trample

---

### C061
**Ironheart, Clever Champion** {4}{U} — Legendary Artifact Creature — Human Hero 3/4
> Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
> Flying
> Noncreature spells you cast have improvise.

The engine says it looks for: `artifacts`, `noncreature`

**P061a** — for `artifacts` the engine would bring:
**Crystal Ball** {3} — Artifact
> {1}, {T}: Scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

**P061b** — for `artifacts` the engine would bring:
**Gemini Engine** {6} — Artifact Creature — Construct 3/4
> Whenever this creature attacks, create a colorless Construct artifact creature token named Twin that's attacking. Its power is equal to this creature's power and its toughness is equal to this creature's toughness. Sacrifice the token at end of combat.

**P061c** — for `noncreature` the engine would bring:
**Notion Rain** {1}{U}{B} — Sorcery
> Surveil 2, then draw two cards. Notion Rain deals 2 damage to you. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P061d** — for `noncreature` the engine would bring:
**Neglected Heirloom // Ashmouth Blade** {1} — Artifact — Equipment // Artifact — Equipment
> Equipped creature gets +1/+1.
> When equipped creature transforms, transform this Equipment.
> Equip {1} // Equipped creature gets +3/+3 and has first strike.
> Equip {3}

---

### C062
**Centaur Vinecrasher** {3}{G} — Creature — Plant Centaur 1/1
> Trample
> This creature enters with a number of +1/+1 counters on it equal to the number of land cards in all graveyards.
> Whenever a land card is put into a graveyard from anywhere, you may pay {G}{G}. If you do, return this card from your graveyard to your hand.

The engine says it looks for: `graveyard`, `discard`, `mill`, `lands-in-graveyard`

**P062a** — for `lands-in-graveyard` the engine would bring:
**Fallow Wurm** {2}{G} — Creature — Wurm 4/4
> When this creature enters, sacrifice it unless you discard a land card.

**P062b** — for `lands-in-graveyard` the engine would bring:
**Harrow** {2}{G} — Instant
> As an additional cost to cast this spell, sacrifice a land.
> Search your library for up to two basic land cards, put them onto the battlefield, then shuffle.

**P062c** — for `graveyard` the engine would bring:
**In the Presence of Ages** {2}{G} — Instant
> Reveal the top four cards of your library. You may put a creature card and/or a land card from among them into your hand. Put the rest into your graveyard.

**P062d** — for `graveyard` the engine would bring:
**Stubborn Burrowfiend** {1}{G} — Creature — Badger Beast Mount 2/2
> Whenever this creature becomes saddled for the first time each turn, mill two cards, then this creature gets +X/+X until end of turn, where X is the number of creature cards in your graveyard.
> Saddle 2 (Tap any number of other creatures you control with total power 2 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

**P062e** — for `mill` the engine would bring:
**Tracker's Instincts** {1}{G} — Sorcery
> Reveal the top four cards of your library. Put a creature card from among them into your hand and the rest into your graveyard.
> Flashback {2}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P062f** — for `mill` the engine would bring:
**Vanille, Cheerful l'Cie** {3}{G} — Legendary Creature — Human Cleric 3/2
> When Vanille enters, mill two cards, then return a permanent card from your graveyard to your hand.
> At the beginning of your first main phase, if you both own and control Vanille and a creature named Fang, Fearless l'Cie, you may pay {3}{B}{G}. If you do, exile them, then meld them into Ragnarok, Divine Deliverance.

---

### C063
**The Thanos-Copter** {6} — Legendary Artifact — Vehicle 5/5
> Flying, haste
> When The Thanos-Copter enters, Vehicles you control become artifact creatures until end of turn.
> Whenever a Vehicle you control deals combat damage to a player, draw a card.
> Crew 2

The engine says it looks for: `vehicles`

**P063a** — for `vehicles` the engine would bring:
**Night Scythe** {3} — Artifact — Vehicle 3/1
> Flying
> Invasion Beams — When this Vehicle enters, create a 2/2 black Necron Warrior artifact creature token.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P063b** — for `vehicles` the engine would bring:
**Spring-Loaded Sawblades // Bladewheel Chariot** {1}{W} — Artifact // Artifact — Vehicle
> Flash
> When this artifact enters, it deals 5 damage to target tapped creature an opponent controls.
> Craft with artifact {3}{W} ({3}{W}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Tap two other untapped artifacts you control: This Vehicle becomes an artifact creature until end of turn.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C064
**Knowledge Seeker** {1}{U} — Creature — Fox Spirit 2/1
> Vigilance
> Whenever you draw your second card each turn, put a +1/+1 counter on this creature.
> When this creature dies, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

The engine says it looks for: `extra-draw`, `sac-outlet`

**P064a** — for `sac-outlet` the engine would bring:
**Witch's Oven** {1} — Artifact
> {T}, Sacrifice a creature: Create a Food token. If the sacrificed creature's toughness was 4 or greater, create two Food tokens instead. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P064b** — for `sac-outlet` the engine would bring:
**The Ever-Changing 'Dane** {W}{U}{B} — Legendary Creature — Shapeshifter 3/3
> {1}, Sacrifice another creature: The Ever-Changing 'Dane becomes a copy of the sacrificed creature, except it has this ability.

**P064c** — for `extra-draw` the engine would bring:
**Deliberate** {1}{U} — Instant
> Scry 2, then draw a card.

**P064d** — for `extra-draw` the engine would bring:
**Basim Ibn Ishaq** {U}{B} — Legendary Creature — Human Assassin 2/2
> Whenever you cast a historic spell, draw a card. Basim Ibn Ishaq can't be blocked this turn. This ability triggers only once each turn. (Artifacts, legendaries, and Sagas are historic.)
> Whenever Basim Ibn Ishaq deals combat damage to a player, put a +1/+1 counter on it.

---

### C065
**Tell Me What You See** {1}{B} — Enchantment
> When this enchantment enters, target opponent may have you draw a card. If they don't, they lose 4 life and you surveil 1.
> Whenever you face a dilemma, you may return this enchantment to its owner's hand. (You face a dilemma as you choose one or more modes for a spell or ability.)

The engine says it looks for: `modal`

**P065a** — for `modal` the engine would bring:
**Graceful Restoration** {3}{W}{B} — Sorcery
> Choose one —
> • Return target creature card from your graveyard to the battlefield with an additional +1/+1 counter on it.
> • Return up to two target creature cards with power 2 or less from your graveyard to the battlefield.

**P065b** — for `modal` the engine would bring:
**Final Act** {4}{B}{B} — Sorcery
> Choose one or more —
> • Destroy all creatures.
> • Destroy all planeswalkers.
> • Destroy all battles.
> • Exile all graveyards.
> • Each opponent loses all counters.

---

### C066
**Doran, the Siege Tower** {W}{B}{G} — Legendary Creature — Treefolk Shaman 0/5
> Each creature assigns combat damage equal to its toughness rather than its power.

The engine says it looks for: `high-toughness`, `fixing`

**P066a** — for `high-toughness` the engine would bring:
**Sidisi's Pet** {3}{B} — Creature — Zombie Ape 1/4
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> Morph {1}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P066b** — for `high-toughness` the engine would bring:
**Prized Griffin** {4}{W} — Creature — Griffin 3/4
> Flying

**P066c** — for `fixing` the engine would bring:
**Jennika, Bad Apple Big Sister** {4}{W} — Legendary Creature — Mutant Ninja Turtle 3/3
> When Jennika enters, create a 2/2 red Mutant creature token.
> Plainscycling {2} ({2}, Discard this card: Search your library for a Plains card, reveal it, put it into your hand, then shuffle.)

**P066d** — for `fixing` the engine would bring:
**Crossroads Candleguide** {4} — Artifact Creature — Scarecrow 3/4
> When this creature enters, exile up to one target card from a graveyard.
> {2}: Add one mana of any color.

---

### C067
**Wojek Investigator** {2}{W} — Creature — Angel Detective 2/4
> Flying, vigilance
> At the beginning of your upkeep, investigate once for each opponent who has more cards in hand than you. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

The engine says it looks for: `empty-hand`

**P067a** — for `empty-hand` the engine would bring:
**Arm-Mounted Anchor** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has menace.
> Whenever equipped creature deals combat damage to a player, draw two cards. Then discard two cards unless you discard a Pirate card.
> Equip {2}. This ability costs {2} less to activate if you have one or fewer cards in hand.

**P067b** — for `empty-hand` the engine would bring:
**Djeru and Hazoret** {2}{R}{R}{W} — Legendary Creature — Human God 5/4
> As long as you have one or fewer cards in hand, Djeru and Hazoret has vigilance and haste.
> Whenever Djeru and Hazoret attacks, look at the top six cards of your library. You may exile a legendary creature card from among them. Put the rest on the bottom of your library in a random order. Until end of turn, you may cast the exiled card without paying its mana cost.

---

### C068
**Viv Vision, Teen Synthezoid** {3} — Legendary Artifact Creature — Robot Hero 2/2
> Flying
> Cybernetic Senses — Whenever Viv Vision attacks, draw a card if her power is 4 or greater.
> Power-up — {7}: Put two +1/+1 counters on Viv Vision. (Activate each power-up ability only once. Reduce the cost by her mana cost if she entered this turn.)

The engine says it looks for: `counters`, `buff`

**P068a** — for `buff` the engine would bring:
**Vanquisher's Axe** {1} — Artifact — Equipment
> Equipped creature gets +2/+0.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P068b** — for `buff` the engine would bring:
**Fungal Behemoth** {3}{G} — Creature — Fungus */*
> Fungal Behemoth's power and toughness are each equal to the number of +1/+1 counters on creatures you control.
> Suspend X—{X}{G}{G}. X can't be 0. (Rather than cast this card from your hand, you may pay {X}{G}{G} and exile it with X time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)
> Whenever a time counter is removed from this card while it's exiled, you may put a +1/+1 counter on target creature.

**P068c** — for `counters` the engine would bring:
**Jund Charm** {B}{R}{G} — Instant
> Choose one —
> • Exile target player's graveyard.
> • Jund Charm deals 2 damage to each creature.
> • Put two +1/+1 counters on target creature.

**P068d** — for `counters` the engine would bring:
**Serpentine Curve** {3}{U} — Sorcery
> Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it, where X is one plus the total number of instant and sorcery cards you own in exile and in your graveyard.

---

### C069
**Angelic Purge** {2}{W} — Sorcery
> As an additional cost to cast this spell, sacrifice a permanent.
> Exile target artifact, creature, or enchantment.

The engine says it looks for: `sacrifice-fodder`, `death-trigger`, `artifact-tokens`, `death-payoff`

**P069a** — for `artifact-tokens` the engine would bring:
**Pinkie Pie** {R}{W} — Legendary Creature — Pony 2/2
> Whenever you cast a spell with a smile in its art, create a tapped Treasure token.
> Everypony's Invited — Your party consists of each creature you control, and your party is always full.

**P069b** — for `artifact-tokens` the engine would bring:
**The Measure of a Man** {2}{W} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Exile up to one target nontoken artifact or creature.
> II — Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> III — Return the exiled card to the battlefield under its owner's control. You gain 2 life.

**P069c** — for `death-payoff` the engine would bring:
**Mimic Vat** {3} — Artifact
> Imprint — Whenever a nontoken creature dies, you may exile that card. If you do, return each other card exiled with this artifact to its owner's graveyard.
> {3}, {T}: Create a token that's a copy of a card exiled with this artifact. It gains haste. Exile it at the beginning of the next end step.

**P069d** — for `death-payoff` the engine would bring:
**Panicked Bystander // Cackling Culprit** {1}{W} — Creature — Human Peasant // Creature — Human Rogue 2/2
> Whenever this creature or another creature you control dies, you gain 1 life.
> At the beginning of your end step, if you gained 3 or more life this turn, transform this creature. // Whenever this creature or another creature you control dies, you gain 1 life.
> {1}{B}: This creature gains deathtouch until end of turn.

**P069e** — for `sacrifice-fodder` the engine would bring:
**Knight of the Last Breath** {5}{W}{B} — Creature — Giant Knight 4/4
> {3}, Sacrifice another nontoken creature: Create a 1/1 white and black Spirit creature token with flying.
> Afterlife 3 (When this creature dies, create three 1/1 white and black Spirit creature tokens with flying.)

**P069f** — for `sacrifice-fodder` the engine would bring:
**Deliver from Chaos** {3}{W}{B} — Instant
> Exile target artifact or creature. Create X 1/1 colorless Borg artifact creature tokens, where X is that permanent's mana value.

---

### C070
**Unruly Catapult** {2}{R} — Artifact Creature — Construct 0/4
> Defender
> {T}: This creature deals 1 damage to each opponent.
> Whenever you cast an instant or sorcery spell, untap this creature.

The engine says it looks for: `spells`

**P070a** — for `spells` the engine would bring:
**Vandalize** {4}{R} — Sorcery
> Choose one or both —
> • Destroy target artifact.
> • Destroy target land.

**P070b** — for `spells` the engine would bring:
**End the Festivities** {R} — Sorcery
> End the Festivities deals 1 damage to each opponent and each creature and planeswalker they control.
