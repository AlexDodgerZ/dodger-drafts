# Pairing audit cycle-017b, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-017b/A2.txt.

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
- `mana-sink`: Makes more mana than a hand can use and wants somewhere to put it (Axebane Guardian).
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
- `sacrifice`: Fodder of any kind to sacrifice: tokens, Treasure, Food, creatures that die well. A card that says "sacrifice a creature" asks for `tokens` and `death-trigger` instead (cycle 006). Joined to a type it is typed fodder: `has:goblin|goblin_token+sacrifice` (Goblin Turncoat; Alex, 15 Dec 2026).
- `landfall`: Lands entering beyond one per turn.
- `creatures`: Lots of creatures.
- `big-creatures`: Creatures with power 4 or more.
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
- `tribe-x`: creatures of that type (changelings and makers of such tokens count). `has:...`: any card matching every condition. `card:Name`: that card.

## Cards

### C001
**Tablet of Compleation** {2} — Artifact
> {T}: Put an oil counter on this artifact.
> {T}: Add {C}. Activate only if this artifact has two or more oil counters on it.
> {1}, {T}: Draw a card. Activate only if this artifact has five or more oil counters on it.

The engine says it looks for: `proliferate`

**P001a** — for `proliferate` the engine would bring:
**Mutational Advantage** {1}{G}{U} — Instant
> Permanents you control with counters on them gain hexproof and indestructible until end of turn. Prevent all damage that would be dealt to those permanents this turn. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P001b** — for `proliferate` the engine would bring:
**Dramatist's Puppet** {4} — Artifact Creature — Construct 2/4
> When this creature enters, for each kind of counter on target permanent, put another counter of that kind on it or remove one from it.

---

### C002
**Lorehold Archivist // Restore Relic** {1}{R}{W} // {2}{R}{W} — Creature — Dwarf Artificer // Sorcery 3/2
> First strike
> At the beginning of your upkeep, if there are three or more artifact and/or creature cards in your graveyard, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Exile target artifact or creature card from your graveyard. Create a token that's a copy of it.

The engine says it looks for: `graveyard`, `death-trigger`, `mill`, `discard`, `artifacts`

**P002a** — for `artifacts` the engine would bring:
**Sleeper Dart** {2} — Artifact
> When this artifact enters, draw a card.
> {T}, Sacrifice this artifact: Target creature doesn't untap during its controller's next untap step.

**P002b** — for `artifacts` the engine would bring:
**Skycloud Egg** {1} — Artifact
> {2}, {T}, Sacrifice this artifact: Add {W}{U}. Draw a card. (Activate only as an instant.)

**P002c** — for `graveyard` the engine would bring:
**Kozilek, the Great Distortion** {8}{C}{C} — Legendary Creature — Eldrazi 12/12
> When you cast this spell, if you have fewer than seven cards in hand, draw cards equal to the difference.
> Menace
> Discard a card with mana value X: Counter target spell with mana value X.

**P002d** — for `graveyard` the engine would bring:
**Narset of the Ancient Way** {1}{U}{R}{W} — Legendary Planeswalker — Narset
> +1: You gain 2 life. Add {U}, {R}, or {W}. Spend this mana only to cast a noncreature spell.
> −2: Draw a card, then you may discard a card. When you discard a nonland card this way, Narset deals damage equal to that card's mana value to target creature or planeswalker.
> −6: You get an emblem with "Whenever you cast a noncreature spell, this emblem deals 2 damage to any target."

**P002e** — for `discard` the engine would bring:
**Discerning Peddler** {1}{R} — Creature — Human Rogue 2/2
> When this creature enters, you may discard a card. If you do, draw a card.

**P002f** — for `discard` the engine would bring:
**Channeled Force** {2}{U}{R} — Instant
> As an additional cost to cast this spell, discard X cards.
> Target player draws X cards. Channeled Force deals X damage to up to one target creature or planeswalker.

---

### C003
**Rowan's Grim Search** {2}{B} — Instant
> Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
> If this spell was bargained, look at the top four cards of your library, then put up to two of them back on top of your library in any order and the rest into your graveyard.
> You draw two cards and you lose 2 life.

The engine says it looks for: `tokens`, `artifacts`, `enchantments`, `graveyard-ability`

**P003a** — for `enchantments` the engine would bring:
**Sculpted Perfection** {2}{W}{B} — Enchantment
> When this enchantment enters, incubate 2. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
> Phyrexians you control get +1/+1.

**P003b** — for `enchantments` the engine would bring:
**Yawgmoth's Agenda** {3}{B}{B} — Enchantment
> You can't cast more than one spell each turn.
> You may play lands and cast spells from your graveyard.
> If a card would be put into your graveyard from anywhere, exile it instead.

**P003c** — for `artifacts` the engine would bring:
**Clockwork Dragon** {7} — Artifact Creature — Dragon 0/0
> Flying
> This creature enters with six +1/+1 counters on it.
> Whenever this creature attacks or blocks, remove a +1/+1 counter from it at end of combat.
> {3}: Put a +1/+1 counter on this creature.

**P003d** — for `artifacts` the engine would bring:
**Found Footage** {1} — Artifact — Clue
> You may look at face-down creatures your opponents control any time.
> {2}, Sacrifice this artifact: Surveil 2, then draw a card. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P003e** — for `tokens` the engine would bring:
**Raphael, Fiendish Savior** {3}{B}{R} — Legendary Creature — Devil Noble 4/4
> Flying
> Other Demons, Devils, Imps, and Tieflings you control get +1/+1 and have lifelink.
> At the beginning of each end step, if a creature card was put into your graveyard from anywhere this turn, create a 1/1 red Devil creature token with "When this token dies, it deals 1 damage to any target."

**P003f** — for `tokens` the engine would bring:
**Westvale Abbey // Ormendahl, Profane Prince**  — Land // Legendary Creature — Demon
> {T}: Add {C}.
> {5}, {T}, Pay 1 life: Create a 1/1 white and black Human Cleric creature token.
> {5}, {T}, Sacrifice five creatures: Transform this land, then untap it. // Flying, lifelink, indestructible, haste

---

### C004
**Flowerfoot Swordmaster** {W} — Creature — Mouse Soldier 1/2
> Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
> Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, Mice you control get +1/+0 until end of turn.

The engine says it looks for: `heroic`, `tribe-mouse`, `equipment`

**P004a** — for `heroic` the engine would bring:
**Artful Maneuver** {1}{W} — Instant
> Target creature gets +2/+2 until end of turn.
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

**P004b** — for `heroic` the engine would bring:
**Aerial Modification** {4}{W} — Enchantment — Aura
> Enchant creature or Vehicle
> As long as enchanted permanent is a Vehicle, it's a creature in addition to its other types.
> Enchanted creature gets +2/+2 and has flying.

**P004c** — for `tribe-mouse` the engine would bring:
**Amorphous Axe** {2} — Artifact — Equipment
> Equipped creature gets +3/+0 and is every creature type.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P004d** — for `tribe-mouse` the engine would bring:
**Mabel, Heir to Cragflame** {1}{R}{W} — Legendary Creature — Mouse Soldier 3/3
> Other Mice you control get +1/+1.
> When Mabel enters, create Cragflame, a legendary colorless Equipment artifact token with "Equipped creature gets +1/+1 and has vigilance, trample, and haste" and equip {2}.

**P004e** — for `equipment` the engine would bring:
**Barbed Battlegear** {3} — Artifact — Equipment
> Equipped creature gets +4/-1.
> Equip {2}

**P004f** — for `equipment` the engine would bring:
**Ancestral Blade** {1}{W} — Artifact — Equipment
> When this Equipment enters, create a 1/1 white Soldier creature token, then attach this Equipment to it.
> Equipped creature gets +1/+1.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C005
**Kin-Tree Invocation** {B}{G} — Sorcery
> Create an X/X black and green Spirit Warrior creature token, where X is the greatest toughness among creatures you control.

The engine says it looks for: `high-toughness`

**P005a** — for `high-toughness` the engine would bring:
**Wailing Ghoul** {1}{B} — Creature — Zombie 1/3
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)

**P005b** — for `high-toughness` the engine would bring:
**Lothlórien Lookout** {1}{G} — Creature — Elf Scout 1/3
> Whenever this creature attacks, scry 1.

---

### C006
**Arbor Adherent** {3}{G} — Creature — Dog Druid 2/4
> {T}: Add one mana of any color.
> {T}: Add X mana of any one color, where X is the greatest toughness among other creatures you control.

The engine says it looks for: `high-toughness`, `mana-sink`

**P006a** — for `high-toughness` the engine would bring:
**Frilled Oculus** {1}{U} — Creature — Homunculus 1/3
> {1}{G}: This creature gets +2/+2 until end of turn. Activate only once each turn.

**P006b** — for `high-toughness` the engine would bring:
**Selesnya Sagittars** {3}{G}{W} — Creature — Elf Archer 2/5
> Reach (This creature can block creatures with flying.)
> This creature can block an additional creature each combat.

**P006c** — for `mana-sink` the engine would bring:
**Iridescent Blademaster** {1}{G} — Creature — Elf Warrior 2/2
> {3}{G}: This creature gets +2/+2 until end of turn.

**P006d** — for `mana-sink` the engine would bring:
**Predator, Flagship** {5} — Legendary Artifact
> {2}: Target creature gains flying until end of turn.
> {5}, {T}: Destroy target creature with flying.

---

### C007
**Rangers of Ithilien** {2}{U}{U} — Creature — Human Ranger 3/3
> Vigilance
> When this creature enters, gain control of up to one target creature with lesser power for as long as you control this creature. Then the Ring tempts you.

The engine says it looks for: `ring`

**P007a** — for `ring` the engine would bring:
**Gandalf, Friend of the Shire** {3}{U} — Legendary Creature — Avatar Wizard 2/4
> Flash
> You may cast sorcery spells as though they had flash.
> Whenever the Ring tempts you, if you chose a creature other than Gandalf as your Ring-bearer, draw a card.

**P007b** — for `ring` the engine would bring:
**Lord of the Nazgûl** {3}{U}{B} — Legendary Creature — Wraith Noble 4/3
> Flying
> Wraiths you control have protection from Ring-bearers.
> Whenever you cast an instant or sorcery spell, create a 3/3 black Wraith creature token with menace. Then if you control nine or more Wraiths, Wraiths you control have base power and toughness 9/9 until end of turn.

---

### C008
**Gift of Orzhova** {1}{W/B}{W/B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has flying and lifelink.

The engine says it looks for: `saboteur`

**P008a** — for `saboteur` the engine would bring:
**Throat Slitter** {4}{B} — Creature — Rat Ninja 2/2
> Ninjutsu {2}{B} ({2}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, destroy target nonblack creature that player controls.

**P008b** — for `saboteur` the engine would bring:
**Oroku Saki, Shredder Rising** {2}{B} — Legendary Creature — Human Ninja 3/1
> Sneak {1}{B} (You may cast this spell for {1}{B} if you also return an unblocked attacker you control to hand during the declare blockers step. He enters tapped and attacking.)
> Whenever Oroku Saki deals combat damage to a player, you draw a card and lose 1 life.

---

### C009
**Phyrexian Vatmother** {2}{B}{B} — Creature — Phyrexian Horror 4/5
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> At the beginning of your upkeep, you get a poison counter.

The engine says it looks for: `poison`, `buff`

**P009a** — for `buff` the engine would bring:
**Prosthetic Injector** {1} — Artifact — Equipment
> Equipped creature gets +0/+2 and has toxic 1. (Players dealt combat damage by equipped creature also get a poison counter.)
> Equip {1}

**P009b** — for `buff` the engine would bring:
**Eldrazi Conscription** {8} — Kindred Enchantment — Eldrazi Aura
> Enchant creature
> Enchanted creature gets +10/+10 and has trample and annihilator 2. (Whenever it attacks, defending player sacrifices two permanents of their choice.)

**P009c** — for `poison` the engine would bring:
**Plague Stinger** {1}{B} — Creature — Phyrexian Insect Horror 1/1
> Flying
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P009d** — for `poison` the engine would bring:
**Skithiryx, the Blight Dragon** {3}{B}{B} — Legendary Creature — Phyrexian Dragon Skeleton 4/4
> Flying
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> {B}: Skithiryx gains haste until end of turn.
> {B}{B}: Regenerate Skithiryx.

---

### C010
**Stormclaw Rager** {1}{B}{R} — Creature — Ogre Warrior 2/2
> {1}, Sacrifice another creature or artifact: Put a +1/+1 counter on this creature and draw a card. Activate only as a sorcery.

The engine says it looks for: `death-trigger`, `tokens`, `artifacts`, `death-payoff`, `artifact-tokens`

**P010a** — for `tokens` the engine would bring:
**Rooftop Bypass** {1}{U}{B} — Enchantment
> Whenever one or more nontoken creatures you control deal combat damage to a player, create a 1/1 black Assassin creature token with menace. (It can't be blocked except by two or more creatures.)

**P010b** — for `tokens` the engine would bring:
**Mask of Immolation** {1}{R} — Artifact — Equipment
> When this Equipment enters, create a 1/1 red Elemental creature token, then attach this Equipment to it.
> Equipped creature has "Sacrifice this creature: It deals 1 damage to any target."
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P010c** — for `death-payoff` the engine would bring:
**Lightless Evangel** {1}{B} — Creature — Vampire Cleric 2/2
> Whenever you sacrifice another creature or artifact, put a +1/+1 counter on this creature.

**P010d** — for `death-payoff` the engine would bring:
**Sanguinary Priest** {3}{B} — Creature — Astartes Cleric 2/4
> Lifelink
> Blood Chalice — Whenever another creature you control dies, this creature deals 1 damage to any target.

**P010e** — for `artifacts` the engine would bring:
**Batterbone** {2} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +1/+1 and has vigilance and lifelink.
> Equip {5}

**P010f** — for `artifacts` the engine would bring:
**Thran Dynamo** {4} — Artifact
> {T}: Add {C}{C}{C}.

---

### C011
**Spring-Leaf Avenger** {3}{G}{G} — Creature — Insect Ninja 6/5
> Ninjutsu {3}{G} ({3}{G}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, return target permanent card from your graveyard to your hand.

The engine says it looks for: `evasion-granting`, `fliers`

**P011a** — for `evasion-granting` the engine would bring:
**Prowler's Helm** {2} — Artifact — Equipment
> Equipped creature can't be blocked except by Walls.
> Equip {2}

**P011b** — for `evasion-granting` the engine would bring:
**Bladed Pinions** {2} — Artifact — Equipment
> Equipped creature has flying and first strike.
> Equip {2}

**P011c** — for `fliers` the engine would bring:
**Waveskimmer Aven** {2}{G}{W}{U} — Creature — Bird Soldier 2/4
> Flying
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)

**P011d** — for `fliers` the engine would bring:
**The Coming of Galactus** {2}{B}{B}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
> I — Destroy up to one target nonland permanent.
> II, III — Each opponent loses 2 life.
> IV — Create Galactus, a legendary 16/16 black Elder Alien creature token with flying, trample, and "Whenever Galactus attacks, destroy target land."

---

### C012
**Lulu, Stern Guardian** {2}{U} — Legendary Creature — Human Wizard 2/3
> Whenever an opponent attacks you, choose target creature attacking you. Put a stun counter on that creature.
> {3}{U}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `counters`, `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker`, `tapper`

**P012a** — for `counters` the engine would bring:
**Skyreach Manta** {5} — Artifact Creature — Fish 0/0
> Sunburst (This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.)
> Flying

**P012b** — for `counters` the engine would bring:
**Venus, Torn Between Worlds** {4}{G} — Legendary Creature — Mutant Frog Turtle 5/5
> Whenever Venus is dealt damage, put that many +1/+1 counters on her. (She must survive the damage to get the counters.)
> Whenever a creature you control with a counter on it deals combat damage to a player, you may pay {U}. If you do, draw a card.

**P012c** — for `tapper` the engine would bring:
**Wavecrash Triton** {2}{U} — Creature — Merfolk Wizard 1/4
> Heroic — Whenever you cast a spell that targets this creature, tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.

**P012d** — for `tapper` the engine would bring:
**Ray of Frost** {1}{U} — Enchantment — Aura
> Flash
> Enchant creature
> When this Aura enters, if enchanted creature is red, tap it.
> As long as enchanted creature is red, it loses all abilities.
> Enchanted creature doesn't untap during its controller's untap step.

**P012e** — for `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` the engine would bring:
**River Kelpie** {3}{U}{U} — Creature — Beast 3/3
> Whenever this creature or another permanent enters from a graveyard, draw a card.
> Whenever a player casts a spell from a graveyard, draw a card.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P012f** — for `has:card+poison|oil|minus-counters|charge-counters|energy|planeswalker` the engine would bring:
**Shrine of Piercing Vision** {2} — Artifact
> At the beginning of your upkeep and whenever you cast a blue spell, put a charge counter on this artifact.
> {T}, Sacrifice this artifact: Look at the top X cards of your library, where X is the number of charge counters on this artifact. Put one of those cards into your hand and the rest on the bottom of your library in any order.

---

### C013
**Donal, Herald of Wings** {2}{U}{U} — Legendary Creature — Human Wizard 3/3
> Whenever you cast a nonlegendary creature spell with flying, you may copy it, except the copy is a 1/1 Spirit in addition to its other types. Do this only once each turn. (The copy becomes a token.)

The engine says it looks for: `fliers`

**P013a** — for `fliers` the engine would bring:
**Arcanist's Owl** {W/U}{W/U}{W/U}{W/U} — Artifact Creature — Bird 3/3
> Flying
> When this creature enters, look at the top four cards of your library. You may reveal an artifact or enchantment card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

**P013b** — for `fliers` the engine would bring:
**Lyev Skyknight** {1}{W}{U} — Creature — Human Knight 3/1
> Flying
> When this creature enters, detain target nonland permanent an opponent controls. (Until your next turn, that permanent can't attack or block and its activated abilities can't be activated.)

---

### C014
**Stinging Lionfish** {1}{U} — Enchantment Creature — Fish 2/1
> Whenever you cast your first spell during each opponent's turn, you may tap or untap target nonland permanent.

The engine says it looks for: `flash`, `tap-ability`

**P014a** — for `tap-ability` the engine would bring:
**Oaken Siren** {1}{U} — Artifact Creature — Siren Pirate 1/2
> Flying, vigilance
> {T}: Add {U}. Spend this mana only to cast an artifact spell or activate an ability of an artifact source.

**P014b** — for `tap-ability` the engine would bring:
**Hydro-Channeler** {1}{U} — Creature — Merfolk Wizard 1/3
> {T}: Add {U}. Spend this mana only to cast an instant or sorcery spell.
> {1}, {T}: Add one mana of any color. Spend this mana only to cast an instant or sorcery spell.

**P014c** — for `flash` the engine would bring:
**Frightful Delusion** {2}{U} — Instant
> Counter target spell unless its controller pays {1}. That player discards a card.

**P014d** — for `flash` the engine would bring:
**Dismal Failure** {2}{U}{U} — Instant
> Counter target spell. Its controller discards a card.

---

### C015
**Mystic Visionary** {1}{W} — Creature — Human Nomad Mystic 2/1
> Threshold — This creature has flying as long as there are seven or more cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P015a** — for `graveyard` the engine would bring:
**The Underworld Cookbook** {1} — Artifact — Book
> {T}, Discard a card: Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {4}, {T}, Sacrifice this artifact: Return target creature card from your graveyard to your hand.

**P015b** — for `graveyard` the engine would bring:
**Firja, Judge of Valor** {2}{W}{B}{B} — Legendary Creature — Angel Cleric 2/4
> Flying, lifelink
> Whenever you cast your second spell each turn, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

**P015c** — for `discard` the engine would bring:
**Mageta the Lion** {3}{W}{W} — Legendary Creature — Human Spellshaper 3/3
> {2}{W}{W}, {T}, Discard two cards: Destroy all creatures except for Mageta. Those creatures can't be regenerated.

**P015d** — for `discard` the engine would bring:
**Faithful Mending** {W}{U} — Instant
> You gain 2 life, draw two cards, then discard two cards.
> Flashback {1}{W}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P015e** — for `mill` the engine would bring:
**The Warring Triad** {3} — Legendary Artifact Creature — God 5/5
> Flying, trample, haste
> As long as there are fewer than eight cards in your graveyard, The Warring Triad isn't a creature.
> {T}, Mill a card: Target player adds one mana of any color. (Activate only as an instant.)

**P015f** — for `mill` the engine would bring:
**Firja, Judge of Valor** {2}{W}{B}{B} — Legendary Creature — Angel Cleric 2/4
> Flying, lifelink
> Whenever you cast your second spell each turn, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

---

### C016
**Splinter Twin** {2}{R}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature has "{T}: Create a token that's a copy of this creature, except it has haste. Exile that token at the beginning of the next end step."

The engine says it looks for: `etb`, `untap`

**P016a** — for `etb` the engine would bring:
**Scholar of Combustion** {3}{R} — Creature — Human Wizard 3/2
> When this creature enters, exile up to one target instant or sorcery card from your graveyard. You may cast that card until the end of your next turn. (You still pay its costs. Timing rules still apply.)

**P016b** — for `etb` the engine would bring:
**Smoldering Werewolf // Erupting Dreadwolf** {2}{R}{R} — Creature — Werewolf Horror // Creature — Eldrazi Werewolf 3/2
> When this creature enters, it deals 1 damage to each of up to two target creatures.
> {4}{R}{R}: Transform this creature. // Whenever this creature attacks, it deals 2 damage to any target.

**P016c** — for `untap` the engine would bring:
**Aurelia, the Warleader** {2}{R}{R}{W}{W} — Legendary Creature — Angel 3/4
> Flying, vigilance, haste
> Whenever Aurelia attacks for the first time each turn, untap all creatures you control. After this phase, there is an additional combat phase.

**P016d** — for `untap` the engine would bring:
**The Moment** {2} — Legendary Artifact
> At the beginning of your upkeep, put a time counter on The Moment.
> {2}, {T}: Untap target creature you control. It phases out until The Moment leaves the battlefield.
> {3}, {T}: Destroy each nonland permanent with mana value less than or equal to the number of time counters on The Moment. Then sacrifice The Moment. Activate only as a sorcery.

---

### C017
**Baru, Fist of Krosa** {3}{G}{G} — Legendary Creature — Human Druid 4/4
> Whenever a Forest enters, green creatures you control get +1/+1 and gain trample until end of turn.
> Grandeur — Discard another card named Baru, Fist of Krosa: Create an X/X green Wurm creature token, where X is the number of lands you control.

The engine says it looks for: `landfall`, `has:creature+green`, `card:Baru,_Fist_of_Krosa`

(no card in the pool supplies `card:Baru,_Fist_of_Krosa`)

**P017c** — for `landfall` the engine would bring:
**Wayward Swordtooth** {2}{G} — Creature — Dinosaur 5/5
> Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
> You may play an additional land on each of your turns.
> This creature can't attack or block unless you have the city's blessing.

**P017d** — for `landfall` the engine would bring:
**Walking Atlas** {2} — Artifact Creature — Construct 1/1
> {T}: You may put a land card from your hand onto the battlefield.

**P017e** — for `has:creature+green` the engine would bring:
**Canopy Baloth** {3}{G} — Creature — Beast 4/3
> Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.

**P017f** — for `has:creature+green` the engine would bring:
**Marisi's Twinclaws** {2}{R/W}{G} — Creature — Cat Warrior 2/4
> Double strike

---

### C018
**Adéwalé, Breaker of Chains** {1}{U}{B} — Legendary Creature — Human Assassin Pirate 4/1
> When Adéwalé enters, reveal the top six cards of your library. Put an Assassin, Pirate, or Vehicle card from among them into your hand and the rest on the bottom of your library in a random order.
> Whenever a Vehicle you control deals combat damage to a player, you may return this card from your graveyard to your hand.

The engine says it looks for: `vehicles`, `discard`, `mill`, `tribe-assassin|pirate`

**P018a** — for `mill` the engine would bring:
**Gray Slaad // Entropic Decay** {2}{B} // {1}{B} — Creature — Frog Horror // Sorcery — Adventure 4/1
> As long as there are four or more creature cards in your graveyard, this creature has menace and deathtouch. // Mill four cards. (Then exile this card. You may cast the creature later from exile.)

**P018b** — for `mill` the engine would bring:
**Watcher of the Wayside** {3} — Artifact Creature — Golem 3/2
> When this creature enters, target player mills two cards. You gain 2 life. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

**P018c** — for `vehicles` the engine would bring:
**Golden Argosy** {4} — Legendary Artifact — Vehicle 3/6
> Whenever Golden Argosy attacks, exile each creature that crewed it this turn. Return them to the battlefield tapped under their owner's control at the beginning of the next end step.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P018d** — for `vehicles` the engine would bring:
**Invasion Submersible** {2}{U} — Artifact — Vehicle 0/0
> When this Vehicle enters, return up to one other target nonland permanent to its owner's hand.
> Exhaust — Waterbend {3}: This Vehicle becomes an artifact creature. Put three +1/+1 counters on it. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}. Activate each exhaust ability only once.)

**P018e** — for `tribe-assassin|pirate` the engine would bring:
**Changeling Outcast** {B} — Creature — Shapeshifter 1/1
> Changeling (This card is every creature type.)
> This creature can't block and can't be blocked.

**P018f** — for `tribe-assassin|pirate` the engine would bring:
**Graveshifter** {3}{B} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> When this creature enters, you may return target creature card from your graveyard to your hand.

---

### C019
**Boneyard Parley** {5}{B}{B} — Sorcery
> Exile up to five target creature cards from graveyards. An opponent separates those cards into two piles. Put all cards from the pile of your choice onto the battlefield under your control and the rest into their owners' graveyards.

The engine says it looks for: `graveyard`, `mill`

**P019a** — for `mill` the engine would bring:
**Screaming Shield** {1} — Artifact — Equipment
> Equipped creature gets +0/+3 and has "{2}, {T}: Target player mills three cards."
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P019b** — for `mill` the engine would bring:
**Liliana's Indignation** {X}{B} — Sorcery
> Mill X cards. Target player loses 2 life for each creature card put into your graveyard this way.

**P019c** — for `graveyard` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P019d** — for `graveyard` the engine would bring:
**Gray Slaad // Entropic Decay** {2}{B} // {1}{B} — Creature — Frog Horror // Sorcery — Adventure 4/1
> As long as there are four or more creature cards in your graveyard, this creature has menace and deathtouch. // Mill four cards. (Then exile this card. You may cast the creature later from exile.)

---

### C020
**Nether Traitor** {B}{B} — Creature — Spirit 1/1
> Haste
> Shadow (This creature can block or be blocked by only creatures with shadow.)
> Whenever another creature is put into your graveyard from the battlefield, you may pay {B}. If you do, return this card from your graveyard to the battlefield.

The engine says it looks for: `sac-outlet`, `tokens`, `discard`, `mill`

**P020a** — for `discard` the engine would bring:
**Swordsman, Sharp Scoundrel** {1}{B} — Legendary Creature — Human Hero Villain 2/2
> Whenever another Villain you control enters, attach up to one target Equipment you control to target creature you control.
> Whenever an equipped creature you control attacks, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P020b** — for `discard` the engine would bring:
**Blood Servitor** {3} — Artifact Creature — Construct 2/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P020c** — for `tokens` the engine would bring:
**Salt Road Skirmish** {3}{B} — Sorcery
> Destroy target creature. Create two 1/1 red Warrior creature tokens. They gain haste until end of turn. Sacrifice them at the beginning of the next end step.

**P020d** — for `tokens` the engine would bring:
**Broodrage Mycoid** {3}{B} — Creature — Fungus 4/3
> At the beginning of your end step, if you descended this turn, create a 1/1 black Fungus creature token with "This token can't block." (You descended if a permanent card was put into your graveyard from anywhere.)

**P020e** — for `sac-outlet` the engine would bring:
**Fell Shepherd** {5}{B}{B} — Creature — Avatar 8/6
> Whenever this creature deals combat damage to a player, you may return to your hand all creature cards that were put into your graveyard from the battlefield this turn.
> {B}, Sacrifice another creature: Target creature gets -2/-2 until end of turn.

**P020f** — for `sac-outlet` the engine would bring:
**Etchings of the Chosen** {1}{W}{B} — Enchantment
> As this enchantment enters, choose a creature type.
> Creatures you control of the chosen type get +1/+1.
> {1}, Sacrifice a creature of the chosen type: Target creature you control gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

---

### C071
**Long River Lurker** {2}{U} — Creature — Frog Scout 2/3
> Ward {1}
> Other Frogs you control have ward {1}.
> When this creature enters, target creature you control can't be blocked this turn. Whenever that creature deals combat damage this turn, you may exile it. If you do, return it to the battlefield under its owner's control.

The engine says it looks for: `etb`, `tribe-frog`, `saboteur`

**P071a** — for `etb` the engine would bring:
**Accomplished Automaton** {7} — Artifact Creature — Construct 5/7
> Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)

**P071b** — for `etb` the engine would bring:
**Benevolent River Spirit** {U}{U} — Creature — Spirit 4/5
> As an additional cost to cast this spell, waterbend {5}. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)
> Flying, ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
> When this creature enters, scry 2.

**P071c** — for `tribe-frog` the engine would bring:
**Littjara Kinseekers** {3}{U} — Creature — Shapeshifter 2/4
> Changeling (This card is every creature type.)
> When this creature enters, if you control three or more creatures that share a creature type, put a +1/+1 counter on this creature, then scry 1.

**P071d** — for `tribe-frog` the engine would bring:
**Omnipresent Impostor** {2} — Basic Creature — Shapeshifter 2/1
> Changeling
> Omnipresent Impostor has all card names.
> As you search your library for one or more cards, you may choose Omnipresent Impostor as one of those cards. (For example, if you search for two land cards, you may find Omnipresent Impostor and a land card.)

**P071e** — for `saboteur` the engine would bring:
**Captain Howler, Sea Scourge** {2}{U}{R} — Legendary Creature — Shark Pirate 5/4
> Ward—{2}, Pay 2 life.
> Whenever you discard one or more cards, target creature gets +2/+0 until end of turn for each card discarded this way. Whenever that creature deals combat damage to a player this turn, you draw a card.

**P071f** — for `saboteur` the engine would bring:
**Surge Mare** {U}{U} — Creature — Horse Fish 0/5
> This creature can't be blocked by green creatures.
> Whenever this creature deals damage to an opponent, you may draw a card. If you do, discard a card.
> {1}{U}: This creature gets +2/-2 until end of turn.

---

### C072
**Mask of Memory** {2} — Artifact — Equipment
> Whenever equipped creature deals combat damage to a player, you may draw two cards. If you do, discard a card.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

The engine says it looks for: `evasion`, `graveyard-ability`

**P072a** — for `graveyard-ability` the engine would bring:
**Corpse Connoisseur** {4}{B} — Creature — Zombie Wizard 3/3
> When this creature enters, you may search your library for a creature card, put that card into your graveyard, then shuffle.
> Unearth {3}{B} ({3}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P072b** — for `graveyard-ability` the engine would bring:
**Otherworldly Gaze** {U} — Instant
> Surveil 3. (Look at the top three cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> Flashback {1}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P072c** — for `evasion` the engine would bring:
**Phantom Carriage** {4}{U}{U} — Creature — Spirit 4/4
> Flying
> When this creature enters, you may search your library for a card with flashback or disturb, put it into your graveyard, then shuffle.

**P072d** — for `evasion` the engine would bring:
**Kathari Screecher** {2}{U} — Creature — Bird Soldier 2/2
> Flying
> Unearth {2}{U} ({2}{U}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

---

### C073
**Security Bypass** {1}{U} — Enchantment — Aura
> Enchant creature
> As long as enchanted creature is attacking alone, it can't be blocked.
> Enchanted creature has "Whenever this creature deals combat damage to a player, it connives." (Its controller draws a card, then discards a card. If they discarded a nonland card, they put a +1/+1 counter on this creature.)

The engine says it looks for: `attacks-alone`, `evasion`

**P073a** — for `evasion` the engine would bring:
**Cloudkin Seer** {2}{U} — Creature — Elemental Wizard 2/1
> Flying
> When this creature enters, draw a card.

**P073b** — for `evasion` the engine would bring:
**Graviton, Fundamental Force** {2}{U} — Legendary Creature — Human Villain 3/3
> Whenever you draw your second card each turn, choose one —
> • Target creature gains flying until end of turn. (It can't be blocked except by creatures with flying or reach.)
> • Tap target creature.

**P073c** — for `attacks-alone` the engine would bring:
**Sighted-Caste Sorcerer** {1}{W} — Creature — Human Wizard Sorcerer 1/1
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
> {U}: This creature gains shroud until end of turn. (It can't be the target of spells or abilities.)

**P073d** — for `attacks-alone` the engine would bring:
**Rafiq of the Many** {1}{G}{W}{U} — Legendary Creature — Human Knight 3/3
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
> Whenever a creature you control attacks alone, it gains double strike until end of turn.

---

### C074
**Alchemist's Talent** {3}{R} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> When this Class enters, create two tapped Treasure tokens.
> {1}{R}: Level 2
> Treasures you control have "{T}, Sacrifice this artifact: Add two mana of any one color."
> {4}{R}: Level 3
> Whenever you cast a spell, if mana from a Treasure was spent to cast it, this Class deals damage equal to that spell's mana value to each opponent.

The engine says it looks for: `treasure`

**P074a** — for `treasure` the engine would bring:
**Bottle-Cap Blast** {4}{R} — Instant
> Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
> Bottle-Cap Blast deals 5 damage to any target. If excess damage was dealt to a permanent this way, create that many tapped Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

**P074b** — for `treasure` the engine would bring:
**Meticulous Artisan** {3}{R} — Creature — Djinn Artificer 3/3
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C075
**Bound by Moonsilver** {2}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature can't attack, block, or transform.
> Sacrifice another permanent: Attach this Aura to target creature. Activate only as a sorcery and only once each turn.

The engine says it looks for: `sacrifice`, `death-trigger`, `death-payoff`

**P075a** — for `death-trigger` the engine would bring:
**Esper Sojourners** {W}{U}{B} — Artifact Creature — Vedalken Wizard 2/3
> When you cycle this card and when this creature dies, you may tap or untap target permanent.
> Cycling {2}{U} ({2}{U}, Discard this card: Draw a card.)

**P075b** — for `death-trigger` the engine would bring:
**Roc Egg** {2}{W} — Creature — Bird Egg 0/3
> Defender (This creature can't attack.)
> When this creature dies, create a 3/3 white Bird creature token with flying.

**P075c** — for `sacrifice` the engine would bring:
**Reigning Victor** {2/R}{2/W}{2/B} — Creature — Orc Warrior 3/3
> Mobilize 1 (Whenever this creature attacks, create a tapped and attacking 1/1 red Warrior creature token. Sacrifice it at the beginning of the next end step.)
> When this creature enters, target creature gets +1/+0 and gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

**P075d** — for `sacrifice` the engine would bring:
**Katara, Water Tribe's Hope** {2}{W}{U}{U} — Legendary Creature — Human Warrior Ally 3/3
> Vigilance
> When Katara enters, create a 1/1 white Ally creature token.
> Waterbend {X}: Creatures you control have base power and toughness X/X until end of turn. X can't be 0. Activate only during your turn. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

**P075e** — for `death-payoff` the engine would bring:
**Fleshtaker** {W}{B} — Creature — Human Assassin 2/2
> Whenever you sacrifice another creature, you gain 1 life and scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> {1}, Sacrifice another creature: This creature gets +2/+2 until end of turn.

**P075f** — for `death-payoff` the engine would bring:
**Ashes of the Abhorrent** {1}{W} — Enchantment
> Players can't cast spells from graveyards or activate abilities of cards in graveyards.
> Whenever a creature dies, you gain 1 life.

---

### C076
**Otherworld Atlas** {4} — Artifact — Book
> {T}: Put a charge counter on this artifact.
> {T}: Each player draws a card for each charge counter on this artifact.

The engine says it looks for: `counters`, `proliferate`

**P076a** — for `proliferate` the engine would bring:
**Tezzeret's Gambit** {3}{U/P} — Sorcery
> ({U/P} can be paid with either {U} or 2 life.)
> Draw two cards, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P076b** — for `proliferate` the engine would bring:
**Quarry Hauler** {3}{G} — Creature — Camel 4/3
> When this creature enters, for each kind of counter on target permanent, put another counter of that kind on it or remove one from it.

**P076c** — for `counters` the engine would bring:
**Knockout Maneuver** {2}{G} — Sorcery
> Put a +1/+1 counter on target creature you control, then it deals damage equal to its power to target creature an opponent controls.

**P076d** — for `counters` the engine would bring:
**Rosa, Resolute White Mage** {3}{W} — Legendary Creature — Human Noble Cleric 2/3
> Reach (This creature can block creatures with flying.)
> At the beginning of combat on your turn, put a +1/+1 counter on target creature you control. It gains lifelink until end of turn. (Damage dealt by the creature also causes you to gain that much life.)

---

### C077
**Boromir, Warden of the Tower** {2}{W} — Legendary Creature — Human Soldier 3/3
> Vigilance
> Whenever an opponent casts a spell, if no mana was spent to cast it, counter that spell.
> Sacrifice Boromir: Creatures you control gain indestructible until end of turn. The Ring tempts you.

The engine says it looks for: `ring`

**P077a** — for `ring` the engine would bring:
**Samwise the Stouthearted** {1}{W} — Legendary Creature — Halfling Peasant 2/1
> Flash
> When Samwise enters, choose up to one target permanent card in your graveyard that was put there from the battlefield this turn. Return it to your hand. Then the Ring tempts you.

**P077b** — for `ring` the engine would bring:
**Frodo Baggins** {G}{W} — Legendary Creature — Halfling Scout 1/3
> Whenever Frodo Baggins or another legendary creature you control enters, the Ring tempts you.
> As long as Frodo Baggins is your Ring-bearer, it must be blocked if able.

---

### C078
**Shredder, Shadow Master** {3}{B}{B} — Legendary Creature — Human Ninja 5/5
> Whenever Shredder attacks a player, for each other opponent, create a token that's a copy of Shredder tapped and attacking that player, except it isn't legendary. Sacrifice those tokens at end of combat.
> Whenever Shredder deals combat damage to a player, that player loses half their life, rounded up.

The engine says it looks for: `evasion-granting`

**P078a** — for `evasion-granting` the engine would bring:
**Fleetfeather Sandals** {2} — Artifact — Equipment
> Equipped creature has flying and haste.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P078b** — for `evasion-granting` the engine would bring:
**Cobbled Wings** {2} — Artifact — Equipment
> Equipped creature has flying.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C079
**Consuming Blob** {3}{G}{G} — Creature — Ooze */*+1
> Consuming Blob's power is equal to the number of card types among cards in your graveyard and its toughness is equal to that number plus 1.
> At the beginning of your end step, create a green Ooze creature token with "This token's power is equal to the number of card types among cards in your graveyard and its toughness is equal to that number plus 1."

The engine says it looks for: `graveyard`, `mill`, `discard`

**P079a** — for `graveyard` the engine would bring:
**Sylvia Tilly, Joy of Discovery** {2}{G} — Legendary Creature — Human Scientist Artificer 2/2
> When Sylvia Tilly enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> At the beginning of combat on your turn, you may pay {1} and exile a card from your graveyard. When you do, put a +1/+1 counter on target creature.

**P079b** — for `graveyard` the engine would bring:
**Shaun & Rebecca, Agents** {1}{G}{W}{U} — Legendary Creature — Human Assassin Scientist 4/4
> Vigilance
> When Shaun & Rebecca enters, search your graveyard, hand, and library for a card named The Animus and put it onto the battlefield, then shuffle.
> {T}: Add {C}. When you do, mill two cards.

**P079c** — for `discard` the engine would bring:
**Silverglade Pathfinder** {1}{G} — Creature — Dryad Spellshaper 1/1
> {1}{G}, {T}, Discard a card: Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

**P079d** — for `discard` the engine would bring:
**Deepwood Drummer** {1}{G} — Creature — Human Spellshaper 1/1
> {G}, {T}, Discard a card: Target creature gets +2/+2 until end of turn.

**P079e** — for `mill` the engine would bring:
**Kraven's Last Hunt** {3}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Mill five cards. When you do, this Saga deals damage equal to the greatest power among creature cards in your graveyard to target creature.
> II — Target creature you control gets +2/+2 until end of turn.
> III — Return target creature card from your graveyard to your hand.

**P079f** — for `mill` the engine would bring:
**Cache Grab** {1}{G} — Instant
> Mill four cards. You may put a permanent card from among the cards milled this way into your hand. If you control a Squirrel or returned a Squirrel card to your hand this way, create a Food token. (To mill four cards, put the top four cards of your library into your graveyard. A Food token is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C080
**Fearful Villager // Fearsome Werewolf** {2}{R} — Creature — Human Werewolf // Creature — Werewolf 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Menace (This creature can't be blocked except by two or more creatures.)
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

The engine says it looks for: `day-night`

**P080a** — for `day-night` the engine would bring:
**Reckless Stormseeker // Storm-Charged Slasher** {2}{R} — Creature — Human Werewolf // Creature — Werewolf 2/3
> At the beginning of combat on your turn, target creature you control gets +1/+0 and gains haste until end of turn.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // At the beginning of combat on your turn, target creature you control gets +2/+0 and gains trample and haste until end of turn.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P080b** — for `day-night` the engine would bring:
**Volatile Arsonist // Dire-Strain Anarchist** {3}{R}{R} — Creature — Human Werewolf // Creature — Werewolf 4/4
> Menace, haste
> Whenever this creature attacks, it deals 1 damage to each of up to one target creature, up to one target player, and/or up to one target planeswalker.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Menace, haste
> Whenever this creature attacks, it deals 2 damage to each of up to one target creature, up to one target player, and/or up to one target planeswalker.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

---

### C081
**Frontline Heroism** {2}{R} — Enchantment
> When this enchantment enters, create a 1/1 red Soldier creature token with haste.
> Whenever you cast a spell that targets only a single creature you control, create a 1/1 red Soldier creature token with haste, then copy that spell. The copy targets that token.

The engine says it looks for: `heroic`

**P081a** — for `heroic` the engine would bring:
**Wild Ride** {R} — Sorcery
> Target creature gets +3/+0 and gains haste until end of turn.
> Harmonize {4}{R} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

**P081b** — for `heroic` the engine would bring:
**Valley Rally** {2}{R} — Instant
> Gift a Food (You may promise an opponent a gift as you cast this spell. If you do, they create a Food token before its other effects. It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Creatures you control get +2/+0 until end of turn. If the gift was promised, target creature you control gains first strike until end of turn.

---

### C082
**Ossuary Rats** {5}{B} — Creature — Rat 3/2
> When this creature enters, it deals X damage to target creature or planeswalker an opponent controls, where X is the number of creature cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P082a** — for `mill` the engine would bring:
**Tribune of Rot** {1}{B/G}{B/G} — Creature — Elf Shaman 3/3
> Whenever this creature attacks, mill two cards. For each creature card milled this way, create a 1/1 green Saproling creature token.

**P082b** — for `mill` the engine would bring:
**Invasion of Amonkhet // Lazotep Convert** {1}{U}{B} — Battle — Siege // Creature — Zombie
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, each player mills three cards, then each opponent discards a card and you draw a card. (To mill three cards, a player puts the top three cards of their library into their graveyard.) // You may have this creature enter as a copy of any creature card in a graveyard, except it's a 4/4 black Zombie in addition to its other colors and types.

**P082c** — for `discard` the engine would bring:
**The Death of Gwen Stacy** {2}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Destroy target creature.
> II — Each player may discard a card. Each player who doesn't loses 3 life.
> III — Exile any number of target players' graveyards.

**P082d** — for `discard` the engine would bring:
**Pumpkin Bombardment** {B/R} — Sorcery
> As an additional cost to cast this spell, discard a card or pay {2}.
> Pumpkin Bombardment deals 3 damage to target creature.

**P082e** — for `graveyard` the engine would bring:
**Leyline Dowser** {2} — Artifact
> {1}, {T}: Mill a card. You may put an instant or sorcery card milled this way into your hand.
> Tap an untapped legendary creature you control: Untap this artifact.

**P082f** — for `graveyard` the engine would bring:
**Diamond Lion** {2} — Artifact Creature — Cat 2/2
> {T}, Discard your hand, Sacrifice this creature: Add three mana of any one color. Activate only as an instant.

---

### C083
**Djinn of the Fountain** {4}{U}{U} — Creature — Djinn 4/4
> Flying
> Whenever you cast an instant or sorcery spell, choose one —
> • This creature gets +1/+1 until end of turn.
> • Exile this creature. Return it to the battlefield under its owner's control at the beginning of the next end step.
> • Scry 1.

The engine says it looks for: `spells`

**P083a** — for `spells` the engine would bring:
**Split the Party** {3}{U}{U} — Sorcery
> Choose target player. Return half the creatures they control to their owner's hand, rounded up.

**P083b** — for `spells` the engine would bring:
**Contentious Plan** {1}{U} — Sorcery
> Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Draw a card.

---

### C084
**Innocent Blood** {B} — Sorcery
> Each player sacrifices a creature of their choice.

The engine says it looks for: `tokens`, `death-trigger`

**P084a** — for `death-trigger` the engine would bring:
**Obstinate Gargoyle** {1}{W}{B} — Artifact Creature — Gargoyle 2/2
> This creature has flying as long as it's modified. (Equipment, Auras you control, and counters are modifications.)
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

**P084b** — for `death-trigger` the engine would bring:
**Hobbling Zombie** {2}{B} — Creature — Zombie 2/2
> Deathtouch
> When this creature dies, create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)

**P084c** — for `tokens` the engine would bring:
**Cruel Administrator** {3}{B}{R} — Creature — Human Soldier 5/4
> Raid — This creature enters with a +1/+1 counter on it if you attacked this turn.
> Whenever this creature attacks, create a 2/2 red Soldier creature token with firebending 1. (Whenever it attacks, add {R}. This mana lasts until end of combat.)

**P084d** — for `tokens` the engine would bring:
**The Mycotyrant** {1}{B}{G} — Legendary Creature — Elder Fungus */*
> Trample
> The Mycotyrant's power and toughness are each equal to the number of creatures you control that are Fungi and/or Saprolings.
> At the beginning of your end step, create X 1/1 black Fungus creature tokens with "This token can't block," where X is the number of times you descended this turn. (You descend each time a permanent card is put into your graveyard from anywhere.)

---

### C085
**Embraal Bruiser** {1}{B} — Creature — Human Warrior 3/1
> This creature enters tapped.
> This creature has menace as long as you control an artifact.

The engine says it looks for: `artifacts`

**P085a** — for `artifacts` the engine would bring:
**Coastal Bulwark** {2} — Artifact Creature — Wall 1/3
> Defender
> This creature gets +2/+0 as long as you control an Island.
> {2}, {T}: Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

**P085b** — for `artifacts` the engine would bring:
**Lantern of Revealing** {3} — Artifact
> {T}: Add one mana of any color.
> {4}, {T}: Look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped. If you don't put the card onto the battlefield, you may put it on the bottom of your library.

---

### C086
**Vault Robber** {1}{R} — Creature — Dwarf Rogue 1/3
> {1}, {T}, Exile a creature card from your graveyard: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

The engine says it looks for: `graveyard`, `mill`, `discard`

**P086a** — for `graveyard` the engine would bring:
**Jalum Tome** {3} — Artifact — Book
> {2}, {T}: Draw a card, then discard a card.

**P086b** — for `graveyard` the engine would bring:
**Goblin Picker** {1}{R} — Creature — Goblin 2/2
> {R}, {T}, Discard a card: Draw a card.

**P086c** — for `discard` the engine would bring:
**Chase Stein, Runaway** {1}{R} — Legendary Creature — Human Hero 2/2
> {T}, Discard a card: Exile the top card of your library. Until the end of your next turn, you may play that card.

**P086d** — for `discard` the engine would bring:
**Chandra, Flame's Catalyst** {4}{R}{R} — Legendary Planeswalker — Chandra
> +1: Chandra deals 3 damage to each opponent.
> −2: You may cast target red instant or sorcery card from your graveyard. If that spell would be put into your graveyard, exile it instead.
> −8: Discard your hand, then draw seven cards. Until end of turn, you may cast spells from your hand without paying their mana costs.

**P086e** — for `mill` the engine would bring:
**Tomakul Scrapsmith** {2}{R} — Creature — Human Artificer 2/1
> When this creature enters, mill three cards. You may put an artifact card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

**P086f** — for `mill` the engine would bring:
**Watcher of the Wayside** {3} — Artifact Creature — Golem 3/2
> When this creature enters, target player mills two cards. You gain 2 life. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

---

### C087
**Essence Depleter** {2}{B} — Creature — Eldrazi Drone 2/3
> Devoid (This card has no color.)
> {1}{C}: Target opponent loses 1 life and you gain 1 life. ({C} represents colorless mana.)

The engine says it looks for: `colorless-mana`

**P087a** — for `colorless-mana` the engine would bring:
**Thaumatic Compass // Spires of Orazca** {2} — Artifact // Land
> {3}, {T}: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> At the beginning of your end step, if you control seven or more lands, transform this artifact. // (Transforms from Thaumatic Compass.)
> {T}: Add {C}.
> {T}: Untap target attacking creature an opponent controls and remove it from combat.

**P087b** — for `colorless-mana` the engine would bring:
**Hedron Crawler** {2} — Artifact Creature — Construct 0/1
> {T}: Add {C}. ({C} represents colorless mana.)

---

### C088
**Shadow the Hedgehog** {B}{B}{R}{R} — Legendary Creature — Hedgehog Mercenary 4/2
> Haste
> Whenever Shadow the Hedgehog or another creature you control with flash or haste dies, draw a card.
> Chaos Control — Each spell you cast has split second if mana from an artifact was spent to cast it. (As long as it's on the stack, players can't cast spells or activate abilities that aren't mana abilities.)

The engine says it looks for: `has:creature+flash`, `artifacts`, `fixing`

**P088a** — for `has:creature+flash` the engine would bring:
**Hired Blade** {2}{B} — Creature — Human Assassin 3/2
> Flash (You may cast this spell any time you could cast an instant.)

**P088b** — for `has:creature+flash` the engine would bring:
**Lochmere Serpent** {4}{U}{B} — Creature — Serpent 7/7
> Flash
> {U}, Sacrifice an Island: This creature can't be blocked this turn.
> {B}, Sacrifice a Swamp: You gain 1 life and draw a card.
> {U}{B}: Exile five target cards from an opponent's graveyard. Return this card from your graveyard to your hand. Activate only as a sorcery.

**P088c** — for `artifacts` the engine would bring:
**Panic Spellbomb** {1} — Artifact
> {T}, Sacrifice this artifact: Target creature can't block this turn.
> When this artifact is put into a graveyard from the battlefield, you may pay {R}. If you do, draw a card.

**P088d** — for `artifacts` the engine would bring:
**Dune Mover** {2} — Artifact Creature — Phyrexian Golem 2/1
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

**P088e** — for `fixing` the engine would bring:
**Temur Banner** {3} — Artifact
> {T}: Add {G}, {U}, or {R}.
> {G}{U}{R}, {T}, Sacrifice this artifact: Draw a card.

**P088f** — for `fixing` the engine would bring:
**Stark Industries Executive** {R} — Creature — Human Advisor 1/2
> {2}, {T}: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C089
**Breaker of Creation** {6}{C}{C} — Creature — Eldrazi 8/4
> When you cast this spell, you gain 1 life for each colorless permanent you control.
> Hexproof from each color
> Annihilator 2 (Whenever this creature attacks, defending player sacrifices two permanents of their choice.)

The engine says it looks for: `colorless-mana`, `colorless`

**P089a** — for `colorless` the engine would bring:
**Adaptive Shimmerer** {5} — Creature — Insect 0/0
> Flash
> This creature enters with three +1/+1 counters on it.

**P089b** — for `colorless` the engine would bring:
**Keeper of the Quiet Hour** {3} — Artifact Creature — Chimera 3/2
> When this creature enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

**P089c** — for `colorless-mana` the engine would bring:
**Stonespeaker Crystal** {4} — Artifact
> {T}: Add {C}{C}.
> {2}, {T}, Sacrifice this artifact: Exile any number of target players' graveyards. Draw a card.

**P089d** — for `colorless-mana` the engine would bring:
**Talisman of Dominance** {2} — Artifact
> {T}: Add {C}.
> {T}: Add {U} or {B}. This artifact deals 1 damage to you.

---

### C090
**Drake Haven** {2}{U} — Enchantment
> Whenever you cycle or discard a card, you may pay {1}. If you do, create a 2/2 blue Drake creature token with flying.

The engine says it looks for: `discard`

**P090a** — for `discard` the engine would bring:
**Urza, Powerstone Prodigy** {2}{U} — Legendary Creature — Human Artificer 1/3
> Vigilance
> {1}, {T}: Draw a card, then discard a card.
> Whenever you discard one or more artifact cards, create a tapped Powerstone token. This ability triggers only once each turn. (The token is an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

**P090b** — for `discard` the engine would bring:
**Magus of the Bazaar** {1}{U} — Creature — Human Wizard 0/1
> {T}: Draw two cards, then discard three cards.

---

### C091
**Captain Benjamin Sisko** {1}{W} — Legendary Creature — Human Officer 2/2
> At the beginning of your end step, create a 1/1 red Officer creature token for each dilemma you've faced this turn.
> {2}{W}{U}{B}{R}{G}, {T}: Exile the top five cards of your library. You may cast any number of spells with mana value less than or equal to the number of Officers you control from among those cards without paying their mana costs.

The engine says it looks for: `modal`, `tribe-officer`

**P091a** — for `tribe-officer` the engine would bring:
**Barkform Harvester** {3} — Artifact Creature — Shapeshifter 2/3
> Changeling (This card is every creature type.)
> Reach
> {2}: Put target card from your graveyard on the bottom of your library.

**P091b** — for `tribe-officer` the engine would bring:
**Irregular Cohort** {2}{W}{W} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> When this creature enters, create a 2/2 colorless Shapeshifter creature token with changeling.

**P091c** — for `modal` the engine would bring:
**Selesnya Charm** {G}{W} — Instant
> Choose one —
> • Target creature gets +2/+2 and gains trample until end of turn.
> • Exile target creature with power 5 or greater.
> • Create a 2/2 white Knight creature token with vigilance.

**P091d** — for `modal` the engine would bring:
**Crush Contraband** {3}{W} — Instant
> Choose one or both —
> • Exile target artifact.
> • Exile target enchantment.

---

### C092
**Formless Genesis** {2}{G} — Kindred Sorcery — Shapeshifter
> Changeling (This card is every creature type.)
> Create an X/X colorless Shapeshifter creature token with changeling and deathtouch, where X is the number of land cards in your graveyard.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

The engine says it looks for: `graveyard`, `discard`, `mill`, `lands-in-graveyard`

**P092a** — for `lands-in-graveyard` the engine would bring:
**Goramou the Coral-Taken** {1}{R}{G} — Legendary Creature — Shark 3/4
> When Goramou enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever you discard one or more land cards, you may exile one of them from your graveyard. If you do, put that card onto the battlefield tapped at the beginning of the next end step.

**P092b** — for `lands-in-graveyard` the engine would bring:
**Silvan Reveler** {2}{G}{U} — Creature — Elf Citizen 3/2
> When this creature enters, draw a card, then discard a card. If you discard a land card this way, put it from your graveyard onto the battlefield tapped.
> Landfall — Whenever a land you control enters, you may pay {1}{G}{U}. If you do, return this card from your graveyard to your hand.

**P092c** — for `discard` the engine would bring:
**Goramou the Coral-Taken** {1}{R}{G} — Legendary Creature — Shark 3/4
> When Goramou enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Whenever you discard one or more land cards, you may exile one of them from your graveyard. If you do, put that card onto the battlefield tapped at the beginning of the next end step.

**P092d** — for `discard` the engine would bring:
**Thranduil, the Elvenking** {2}{B}{G}{U} — Legendary Creature — Elf Noble 5/6
> Thranduil has all activated abilities of all Elf cards in your graveyard.
> Whenever another legendary Elf you control enters, draw two cards, then discard a card.

**P092e** — for `mill` the engine would bring:
**Wasteful Harvest** {2}{G} — Instant
> Mill five cards. You may put a permanent card from among the cards milled this way into your hand. (To mill a card, put the top card of your library into your graveyard.)

**P092f** — for `mill` the engine would bring:
**Wreck and Rebuild** {1}{R}{G} — Sorcery
> Choose one —
> • Destroy target artifact or enchantment.
> • Mill five cards, then you may put a land card from your graveyard onto the battlefield tapped.
> Flashback {3}{R}{G}

---

### C093
**Mortal Obstinacy** {W} — Enchantment — Aura
> Enchant creature you control
> Enchanted creature gets +1/+1.
> Whenever enchanted creature deals combat damage to a player, you may sacrifice this Aura. If you do, destroy target enchantment.

The engine says it looks for: `evasion`

**P093a** — for `evasion` the engine would bring:
**Silkbind Faerie** {2}{W/U} — Creature — Faerie Rogue 1/3
> Flying
> {1}{W/U}, {Q}: Tap target creature. ({Q} is the untap symbol.)

**P093b** — for `evasion` the engine would bring:
**Mystic Zealot** {3}{W} — Creature — Human Nomad Mystic 2/4
> Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1 and has flying.

---

### C094
**Genku, Future Shaper** {2}{W}{U} — Legendary Creature — Moonfolk Wizard 2/5
> Whenever another nontoken permanent you control leaves the battlefield, choose one that hasn't been chosen this turn. Create a creature token with those characteristics.
> • 2/2 white Fox with vigilance.
> • 1/2 blue Moonfolk with flying.
> • 1/1 black Rat with lifelink.
> {3}{W}{U}: Put a +1/+1 counter on each creature you control.

The engine says it looks for: `sac-outlet`

**P094a** — for `sac-outlet` the engine would bring:
**Cartel Aristocrat** {W}{B} — Creature — Human Advisor 2/2
> Sacrifice another creature: This creature gains protection from the color of your choice until end of turn.

**P094b** — for `sac-outlet` the engine would bring:
**Foundry Helix** {1}{R}{W} — Instant
> As an additional cost to cast this spell, sacrifice a permanent.
> Foundry Helix deals 4 damage to any target. If the sacrificed permanent was an artifact, you gain 4 life.

---

### C095
**Warping Wail** {1}{C} — Instant
> ({C} represents colorless mana.)
> Choose one —
> • Exile target creature with power or toughness 1 or less.
> • Counter target sorcery spell.
> • Create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."

The engine says it looks for: `colorless-mana`

**P095a** — for `colorless-mana` the engine would bring:
**Eldrazi Skyspawner** {2}{U} — Creature — Eldrazi Drone 2/1
> Devoid (This card has no color.)
> Flying
> When this creature enters, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."

**P095b** — for `colorless-mana` the engine would bring:
**Thran Dynamo** {4} — Artifact
> {T}: Add {C}{C}{C}.

---

### C096
**Final Vengeance** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or enchantment.
> Exile target creature.

The engine says it looks for: `tokens`, `death-trigger`, `death-payoff`

**P096a** — for `death-trigger` the engine would bring:
**Tenacious Drone** {1}{B} — Artifact Creature — Borg 2/1
> When this creature dies, create a 1/1 colorless Borg artifact creature token.

**P096b** — for `death-trigger` the engine would bring:
**Mosswood Dreadknight // Dread Whispers** {1}{G} // {1}{B} — Creature — Human Knight // Sorcery — Adventure 3/2
> Trample
> When this creature dies, you may cast it from your graveyard as an Adventure until the end of your next turn. // You draw a card and you lose 1 life. (Then exile this card. You may cast the creature later from exile.)

**P096c** — for `death-payoff` the engine would bring:
**Moldervine Reclamation** {3}{B}{G} — Enchantment
> Whenever a creature you control dies, you gain 1 life and draw a card.

**P096d** — for `death-payoff` the engine would bring:
**Sandbender Scavengers** {W}{B} — Creature — Human Rogue 1/1
> Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.
> When this creature dies, you may exile it. When you do, return target creature card with mana value less than or equal to this creature's power from your graveyard to the battlefield.

**P096e** — for `tokens` the engine would bring:
**Fungal Infection** {B} — Instant
> Target creature gets -1/-1 until end of turn. Create a 1/1 green Saproling creature token.

**P096f** — for `tokens` the engine would bring:
**Return Upon the Tide** {4}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield. If it's an Elf, create two 1/1 green Elf Warrior creature tokens.
> Foretell {3}{B} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

---

### C097
**Flamewright** {R}{W} — Creature — Human Artificer 1/1
> {1}, {T}: Create a 1/1 colorless Construct artifact creature token with defender.
> {T}, Sacrifice a creature with defender: This creature deals 1 damage to any target.

The engine says it looks for: `death-trigger`, `defender`, `tokens`, `death-payoff`

**P097a** — for `defender` the engine would bring:
**Consulate Skygate** {2} — Artifact Creature — Wall 0/4
> Defender
> Reach (This creature can block creatures with flying.)

**P097b** — for `defender` the engine would bring:
**Clockwork Drawbridge** {W} — Artifact Creature — Wall 0/3
> Defender
> {2}{W}, {T}: Tap target creature.

**P097c** — for `death-trigger` the engine would bring:
**Jet, Freedom Fighter** {2}{R/W}{R/W}{R/W} — Legendary Creature — Human Rebel Ally 3/1
> When Jet enters, he deals damage equal to the number of creatures you control to target creature an opponent controls.
> When Jet dies, put a +1/+1 counter on each of up to two target creatures.

**P097d** — for `death-trigger` the engine would bring:
**Selenia, the Cursed Heart** {4}{W}{B} — Legendary Creature — Angel Warrior 2/5
> Flying, lifelink
> If you would gain life, you gain twice that much life instead.
> When Selenia dies, create a legendary black Aura Curse enchantment token named Selenia's Curse attached to target opponent. The token has enchant player and "If enchanted player would lose life, they lose twice that much life instead."

**P097e** — for `tokens` the engine would bring:
**Suki, Kyoshi Warrior** {2}{G/W}{G/W} — Legendary Creature — Human Warrior Ally */4
> Suki's power is equal to the number of creatures you control.
> Whenever Suki attacks, create a 1/1 white Ally creature token that's tapped and attacking.

**P097f** — for `tokens` the engine would bring:
**Exhibition Magician** {2}{R} — Creature — Human Wizard 2/1
> When this creature enters, choose one —
> • Create a 1/1 green and white Citizen creature token.
> • Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C098
**Hylda of the Icy Crown** {2}{W}{U} — Legendary Creature — Human Warlock 3/4
> Whenever you tap an untapped creature an opponent controls, you may pay {1}. When you do, choose one —
> • Create a 4/4 white and blue Elemental creature token.
> • Put a +1/+1 counter on each creature you control.
> • Scry 2, then draw a card.

The engine says it looks for: `tapper`

**P098a** — for `tapper` the engine would bring:
**Summon: Shiva** {3}{U}{U} — Enchantment Creature — Saga Elemental 4/5
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I, II — Heavenly Strike — Tap target creature an opponent controls. Put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
> III — Diamond Dust — Draw a card for each tapped creature your opponents control.

**P098b** — for `tapper` the engine would bring:
**Raft Security Officer** {1}{W} — Creature — Human Soldier 1/3
> {2}, {T}: Tap target creature. This ability costs {1} less to activate if it targets a creature with power 3 or less.

---

### C099
**Sephara, Sky's Blade** {4}{W}{W}{W} — Legendary Creature — Angel 7/7
> You may pay {W} and tap four untapped creatures you control with flying rather than pay this spell's mana cost.
> Flying, lifelink
> Other creatures you control with flying have indestructible. (Damage and effects that say "destroy" don't destroy them.)

The engine says it looks for: `fliers`

**P099a** — for `fliers` the engine would bring:
**Seraphic Greatsword** {1}{W} — Artifact — Equipment
> Equipped creature gets +2/+2.
> Whenever equipped creature attacks the player with the most life or tied for most life, create a 4/4 white Angel creature token with flying that's tapped and attacking that player.
> Equip {4}

**P099b** — for `fliers` the engine would bring:
**Exalted Angel** {4}{W}{W} — Creature — Angel 4/5
> Flying
> Whenever this creature deals damage, you gain that much life.
> Morph {2}{W}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

---

### C100
**Jeskai Student** {1}{W} — Creature — Human Monk 1/3
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)

The engine says it looks for: `noncreature`

**P100a** — for `noncreature` the engine would bring:
**Celestial Judgment** {4}{W}{W} — Sorcery
> For each different power among creatures on the battlefield, choose a creature with that power. Destroy each creature not chosen this way.

**P100b** — for `noncreature` the engine would bring:
**Urn of Godfire** {1} — Artifact
> {2}: Add one mana of any color.
> {6}, {T}, Sacrifice this artifact: Destroy target creature or enchantment.

---

### C101
**Flensermite** {1}{B} — Creature — Phyrexian Gremlin 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)

The engine says it looks for: `poison`, `buff`

**P101a** — for `buff` the engine would bring:
**Mortarpod** {2} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +0/+1 and has "Sacrifice this creature: This creature deals 1 damage to any target."
> Equip {2}

**P101b** — for `buff` the engine would bring:
**Pirate's Cutlass** {3} — Artifact — Equipment
> When this Equipment enters, attach it to target Pirate you control.
> Equipped creature gets +2/+1.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P101c** — for `poison` the engine would bring:
**Flesh-Eater Imp** {3}{B} — Creature — Phyrexian Imp 2/2
> Flying
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> Sacrifice a creature: This creature gets +1/+1 until end of turn.

**P101d** — for `poison` the engine would bring:
**Virulent Silencer** {3} — Artifact Creature — Robot Assassin 2/3
> Whenever a nontoken artifact creature you control deals combat damage to a player, that player gets two poison counters. (A player with ten or more poison counters loses the game.)

---

### C102
**Barret, Avalanche Leader** {2}{R}{G} — Legendary Creature — Human Rebel 4/4
> Reach
> Avalanche! — Whenever an Equipment you control enters, create a 2/2 red Rebel creature token.
> At the beginning of combat on your turn, attach up to one target Equipment you control to target Rebel you control.

The engine says it looks for: `equipment`, `tribe-rebel`

**P102a** — for `equipment` the engine would bring:
**Prowler's Helm** {2} — Artifact — Equipment
> Equipped creature can't be blocked except by Walls.
> Equip {2}

**P102b** — for `equipment` the engine would bring:
**Veteran's Armaments** {2} — Kindred Artifact — Soldier Equipment
> Equipped creature has "Whenever this creature attacks or blocks, it gets +1/+1 until end of turn for each attacking creature."
> Whenever a Soldier creature enters, you may attach this Equipment to it.
> Equip {2}

**P102c** — for `tribe-rebel` the engine would bring:
**Masked Vandal** {1}{G} — Creature — Shapeshifter 1/3
> Changeling (This card is every creature type.)
> When this creature enters, you may exile a creature card from your graveyard. If you do, exile target artifact or enchantment an opponent controls.

**P102d** — for `tribe-rebel` the engine would bring:
**Barret Wallace** {3}{R} — Legendary Creature — Human Rebel 4/4
> Reach
> Whenever Barret Wallace attacks, it deals damage equal to the number of equipped creatures you control to defending player.

---

### C103
**Ian the Reckless** {1}{R} — Legendary Creature — Human Warrior 2/1
> Whenever Ian the Reckless attacks, if it's modified, you may have it deal damage equal to its power to you and any target. (Equipment, Auras you control, and counters are modifications.)

The engine says it looks for: `equipment`, `counters`, `auras`

**P103a** — for `equipment` the engine would bring:
**Vulshok Battlegear** {3} — Artifact — Equipment
> Equipped creature gets +3/+3.
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

**P103b** — for `equipment` the engine would bring:
**Sword of Hours** {2} — Artifact — Equipment
> Whenever equipped creature attacks, put a +1/+1 counter on it.
> Whenever equipped creature deals combat damage, roll a d12. If the result is greater than the damage dealt or the result is 12, double the number of +1/+1 counters on that creature.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P103c** — for `counters` the engine would bring:
**Atarka Efreet** {3}{R} — Creature — Efreet Shaman 5/1
> Megamorph {2}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
> When this creature is turned face up, it deals 1 damage to any target.

**P103d** — for `counters` the engine would bring:
**Stormcrag Elemental** {5}{R} — Creature — Elemental 5/5
> Trample
> Megamorph {4}{R}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)

**P103e** — for `auras` the engine would bring:
**Flamespeaker's Will** {R} — Enchantment — Aura
> Enchant creature you control
> Enchanted creature gets +1/+1.
> Whenever enchanted creature deals combat damage to a player, you may sacrifice this Aura. If you do, destroy target artifact.

**P103f** — for `auras` the engine would bring:
**Hammerhand** {R} — Enchantment — Aura
> Enchant creature
> When this Aura enters, target creature can't block this turn.
> Enchanted creature gets +1/+1 and has haste.

---

### C104
**Return to Battle** {B} — Sorcery
> Return target creature card from your graveyard to your hand.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P104a** — for `mill` the engine would bring:
**Primal Witchstalker** {1}{B}{G} — Creature — Wolf 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill four cards. When you do, return target land card from your graveyard to the battlefield tapped. (To mill four cards, put the top four cards of your library into your graveyard.)

**P104b** — for `mill` the engine would bring:
**Rakshasa's Secret** {2}{B} — Sorcery
> Target opponent discards two cards. You mill two cards.

**P104c** — for `graveyard` the engine would bring:
**Grim Javelineer** {2}{B} — Creature — Human Warrior 3/2
> Whenever you attack, target attacking creature gets +1/+0 until end of turn. When that creature dies this turn, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

**P104d** — for `graveyard` the engine would bring:
**Snarling Gorehound** {B} — Creature — Dog 1/1
> Menace
> Whenever another creature you control with power 2 or less enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P104e** — for `discard` the engine would bring:
**Merciless Javelineer** {2}{B}{R} — Creature — Minotaur Warrior 4/2
> {2}, Discard a card: Put a -1/-1 counter on target creature. That creature can't block this turn.

**P104f** — for `discard` the engine would bring:
**Sinister Concoction** {B} — Enchantment
> {B}, Pay 1 life, Mill a card, Discard a card, Sacrifice this enchantment: Destroy target creature.

---

### C105
**Glissa, the Traitor** {B}{G}{G} — Legendary Creature — Phyrexian Zombie Elf 3/3
> First strike, deathtouch
> Whenever a creature an opponent controls dies, you may return target artifact card from your graveyard to your hand.

The engine says it looks for: `artifacts`, `removal`, `mill`, `fixing`

**P105a** — for `artifacts` the engine would bring:
**Throne of Empires** {4} — Artifact
> {1}, {T}: Create a 1/1 white Soldier creature token. Create five of those tokens instead if you control artifacts named Crown of Empires and Scepter of Empires.

**P105b** — for `artifacts` the engine would bring:
**Bloodtallow Candle** {1} — Artifact
> {6}, {T}, Sacrifice this artifact: Target creature gets -5/-5 until end of turn.

**P105c** — for `fixing` the engine would bring:
**Gatecreeper Vine** {1}{G} — Creature — Plant 0/2
> Defender
> When this creature enters, you may search your library for a basic land card or a Gate card, reveal it, put it into your hand, then shuffle.

**P105d** — for `fixing` the engine would bring:
**Signpost Scarecrow** {4} — Artifact Creature — Scarecrow 2/4
> Vigilance
> {2}: Add one mana of any color.

**P105e** — for `removal` the engine would bring:
**Cartouche of Ambition** {2}{B} — Enchantment — Aura Cartouche
> Enchant creature you control
> When this Aura enters, you may put a -1/-1 counter on target creature.
> Enchanted creature gets +1/+1 and has lifelink.

**P105f** — for `removal` the engine would bring:
**Neutralize the Guards** {2}{B} — Instant
> Creatures target opponent controls get -1/-1 until end of turn. Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

---

### C106
**Galadriel of Lothlórien** {1}{G}{U} — Legendary Creature — Elf Noble 3/3
> Whenever the Ring tempts you, if you chose a creature other than Galadriel as your Ring-bearer, scry 3.
> Whenever you scry, you may reveal the top card of your library. If a land card is revealed this way, put it onto the battlefield tapped.

The engine says it looks for: `scry`, `ring`

**P106a** — for `ring` the engine would bring:
**Dreadful as the Storm** {2}{U} — Instant
> Target creature has base power and toughness 5/5 until end of turn. The Ring tempts you.

**P106b** — for `ring` the engine would bring:
**Dúnedain Rangers** {3}{G} — Creature — Human Ranger 4/4
> Landfall — Whenever a land you control enters, if you don't control a Ring-bearer, the Ring tempts you.

**P106c** — for `scry` the engine would bring:
**Octoprophet** {3}{U} — Creature — Octopus 3/3
> When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

**P106d** — for `scry` the engine would bring:
**So Shiny** {2}{U} — Enchantment — Aura
> Enchant creature
> When this Aura enters, if you control a token, tap enchanted creature, then scry 2.
> Enchanted creature doesn't untap during its controller's untap step.

---

### C107
**Ketramose, the New Dawn** {1}{W}{B} — Legendary Creature — God 4/4
> Menace, lifelink, indestructible
> Ketramose can't attack or block unless there are seven or more cards in exile.
> Whenever one or more cards are put into exile from graveyards and/or the battlefield during your turn, you draw a card and lose 1 life.

The engine says it looks for: `graveyard`, `opp-exile`

**P107a** — for `opp-exile` the engine would bring:
**Lazav, Familiar Stranger** {1}{U}{B} — Legendary Creature — Shapeshifter 1/4
> Whenever you commit a crime, put a +1/+1 counter on Lazav. Then you may exile a card from a graveyard. If a creature card was exiled this way, you may have Lazav become a copy of that card until end of turn. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

**P107b** — for `opp-exile` the engine would bring:
**The Ooze** {2} — Legendary Artifact
> Whenever a creature you control with a +1/+1 counter on it leaves the battlefield, create a Mutagen token for each +1/+1 counter on it. (A Mutagen token is an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")
> {T}: Exile target card from a graveyard. Create a Mutagen token.

**P107c** — for `graveyard` the engine would bring:
**Haunted Dead** {3}{B} — Creature — Zombie 2/2
> When this creature enters, create a 1/1 white Spirit creature token with flying.
> {1}{B}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

**P107d** — for `graveyard` the engine would bring:
**Songbird, Sonic Screamer** {1}{B} — Legendary Creature — Human Villain 2/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> Discard a card: Songbird gains flying until end of turn. (She can't be blocked except by creatures with flying or reach.)

---

### C108
**Krang, the All-Powerful** {4}{U} — Legendary Artifact Creature — Utrom Robot 3/3
> If a player drawing a card causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.
> Whenever a player draws their second card each turn, put a +1/+1 counter on Krang.

The engine says it looks for: `extra-draw`

**P108a** — for `extra-draw` the engine would bring:
**Starting Column** {3} — Artifact
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {T}: Add one mana of any color.
> Max speed — {T}, Sacrifice this artifact: Draw two cards, then discard a card.

**P108b** — for `extra-draw` the engine would bring:
**Universal Surveillance** {X}{U}{U}{U} — Sorcery
> Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
> Draw X cards.

---

### C109
**Gilder Bairn** {1}{G/U}{G/U} — Creature — Ouphe 1/3
> {2}{G/U}, {Q}: Double the number of each kind of counter on target permanent. ({Q} is the untap symbol.)

The engine says it looks for: `counters`, `tap-ability`

**P109a** — for `tap-ability` the engine would bring:
**Black Tom Cassidy** {1}{G} — Legendary Creature — Mutant Villain 1/3
> {T}: Add {G}. If you control another Mutant, you gain 1 life.

**P109b** — for `tap-ability` the engine would bring:
**Strix Lookout** {1}{U} — Creature — Bird 1/2
> Flying, vigilance (Attacking doesn't cause this creature to tap.)
> {1}{U}, {T}: Draw a card, then discard a card.

**P109c** — for `counters` the engine would bring:
**Leaves from the Vine** {1}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Mill three cards, then create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> II — Put a +1/+1 counter on each of up to two target creatures you control.
> III — Draw a card if there's a creature or Lesson card in your graveyard.

**P109d** — for `counters` the engine would bring:
**Fowl Strike** {1}{G} — Instant
> Destroy target creature with flying.
> Reinforce 2—{2}{G} ({2}{G}, Discard this card: Put two +1/+1 counters on target creature.)

---

### C110
**Elemental Bond** {2}{G} — Enchantment
> Whenever a creature you control with power 3 or greater enters, draw a card.

The engine says it looks for: `has:creature+pow>=3`

**P110a** — for `has:creature+pow>=3` the engine would bring:
**Centaur Courser** {2}{G} — Creature — Centaur Warrior 3/3
> 

**P110b** — for `has:creature+pow>=3` the engine would bring:
**Sylvan Brushstrider** {2}{G} — Creature — Beast 3/2
> When this creature enters, you gain 2 life.

---

### C111
**Gorex, the Tombshell** {6}{B}{B} — Legendary Creature — Zombie Turtle 4/4
> As an additional cost to cast this spell, you may exile any number of creature cards from your graveyard. This spell costs {2} less to cast for each card exiled this way.
> Deathtouch
> Whenever Gorex attacks or dies, choose a card at random exiled with Gorex and put that card into its owner's hand.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P111a** — for `graveyard` the engine would bring:
**Mindwrack Harpy** {3}{B} — Enchantment Creature — Harpy 3/2
> Flying
> At the beginning of combat on your turn, each player mills three cards.

**P111b** — for `graveyard` the engine would bring:
**Umbral Collar Zealot** {1}{B} — Creature — Human Cleric 3/2
> Sacrifice another creature or artifact: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P111c** — for `mill` the engine would bring:
**The War in Heaven** {3}{B}{B}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — You draw three cards and you lose 3 life.
> II — Mill three cards.
> III — Choose up to three target creature cards with total mana value 8 or less in your graveyard. Return each of them to the battlefield with a necrodermis counter on it. They're artifacts in addition to their other types.

**P111d** — for `mill` the engine would bring:
**Shadow Prophecy** {2}{B} — Instant
> Domain — Look at the top X cards of your library, where X is the number of basic land types among lands you control. Put up to two of them into your hand and the rest into your graveyard. You lose 2 life.

**P111e** — for `discard` the engine would bring:
**Thrór's Map** {2} — Legendary Artifact
> When Thrór's Map enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}: Draw a card, then discard a card.

**P111f** — for `discard` the engine would bring:
**Zombie Infestation** {1}{B} — Enchantment
> Discard two cards: Create a 2/2 black Zombie creature token.

---

### C112
**Inspired Fire** {3}{R} — Instant
> This spell costs {1} less to cast for each card you've drawn this turn.
> Inspired Fire deals 4 damage to target creature.

The engine says it looks for: `extra-draw`

**P112a** — for `extra-draw` the engine would bring:
**Ripchain Razorkin** {3}{R} — Creature — Human Berserker 5/3
> Reach
> {2}{R}, Sacrifice a land: Draw a card.

**P112b** — for `extra-draw` the engine would bring:
**Jalum Tome** {3} — Artifact — Book
> {2}, {T}: Draw a card, then discard a card.

---

### C113
**Captivating Crew** {3}{R} — Creature — Human Pirate 4/3
> {3}{R}: Gain control of target creature an opponent controls until end of turn. Untap that creature. It gains haste until end of turn. Activate only as a sorcery.

The engine says it looks for: `sac-outlet`

**P113a** — for `sac-outlet` the engine would bring:
**Bogardan Dragonheart** {2}{R} — Creature — Human Shaman 2/2
> Sacrifice another creature: Until end of turn, this creature becomes a Dragon with base power and toughness 4/4, flying, and haste.

**P113b** — for `sac-outlet` the engine would bring:
**Witch's Oven** {1} — Artifact
> {T}, Sacrifice a creature: Create a Food token. If the sacrificed creature's toughness was 4 or greater, create two Food tokens instead. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

---

### C114
**Lim-Dûl the Necromancer** {5}{B}{B} — Legendary Creature — Human Wizard 4/4
> Whenever a creature an opponent controls dies, you may pay {1}{B}. If you do, return that card to the battlefield under your control. If it's a creature, it's a Zombie in addition to its other creature types.
> {1}{B}: Regenerate target Zombie.

The engine says it looks for: `removal`, `tribe-zombie`

**P114a** — for `removal` the engine would bring:
**Rakdos Ickspitter** {1}{B}{R} — Creature — Thrull 1/1
> {T}: This creature deals 1 damage to target creature and that creature's controller loses 1 life.

**P114b** — for `removal` the engine would bring:
**Wick's Patrol** {4}{B}{B} — Creature — Rat Warlock 5/3
> When this creature enters, mill three cards. When you do, target creature an opponent controls gets -X/-X until end of turn, where X is the greatest mana value among cards in your graveyard.

**P114c** — for `tribe-zombie` the engine would bring:
**Priest of the Haunted Edge** {1}{B} — Snow Creature — Zombie Cleric 0/4
> {T}, Sacrifice this creature: Target creature gets -X/-X until end of turn, where X is the number of snow lands you control. Activate only as a sorcery.

**P114d** — for `tribe-zombie` the engine would bring:
**Paramecia Coloniex** {1}{B} — Creature — Zombie Worm 2/2
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> When this creature dies, you may exile it. When you do, put target creature card from your graveyard on top of your library.

---

### C115
**Kuldotha Cackler** {2}{R} — Creature — Phyrexian Hyena 2/3
> Trample
> Whenever this creature attacks, it gets +X/+0 until end of turn, where X is the number of permanents you control with oil counters on them.

The engine says it looks for: `oil`

**P115a** — for `oil` the engine would bring:
**Axiom Engraver** {1}{R} — Creature — Phyrexian Wizard 1/3
> This creature enters with two oil counters on it.
> {T}, Remove an oil counter from this creature, Discard a card: Draw a card.

**P115b** — for `oil` the engine would bring:
**Free from Flesh** {R} — Instant
> Target creature gets +2/+2 until end of turn. Put two oil counters on it.

---

### C116
**Pristine Angel** {4}{W}{W} — Creature — Angel 4/4
> Flying
> As long as this creature is untapped, it has protection from artifacts and from each color.
> Whenever you cast a spell, you may untap this creature.

The engine says it looks for: `spells`

**P116a** — for `spells` the engine would bring:
**Treva's Charm** {G}{W}{U} — Instant
> Choose one —
> • Destroy target enchantment.
> • Exile target attacking creature.
> • Draw a card, then discard a card.

**P116b** — for `spells` the engine would bring:
**Airbender's Reversal** {1}{W} — Instant — Lesson
> Choose one —
> • Destroy target attacking creature.
> • Airbend target creature you control. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)

---

### C117
**Corruption of Towashi** {4}{U} — Enchantment
> When this enchantment enters, incubate 4. (Create an Incubator token with four +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
> Whenever a permanent you control transforms or a permanent you control enters transformed, you may draw a card. Do this only once each turn.

The engine says it looks for: `transform`

**P117a** — for `transform` the engine would bring:
**Covetous Castaway // Ghostly Castigator** {1}{U} — Creature — Human // Creature — Spirit 1/3
> When this creature dies, mill three cards. (Put the top three cards of your library into your graveyard.)
> Disturb {3}{U}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> When this creature enters, you may shuffle up to three target cards from your graveyard into your library.
> If Ghostly Castigator would be put into a graveyard from anywhere, exile it instead.

**P117b** — for `transform` the engine would bring:
**Invasion of Kaladesh // Aetherwing, Golden-Scale Flagship** {U}{R} — Battle — Siege // Legendary Artifact — Vehicle
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, create a 1/1 colorless Thopter artifact creature token with flying. // Flying
> Aetherwing's power is equal to the number of artifacts you control.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C118
**Priest of Fell Rites** {W}{B} — Creature — Human Warlock 2/2
> {T}, Pay 3 life, Sacrifice this creature: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.
> Unearth {3}{W}{B} ({3}{W}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

The engine says it looks for: `graveyard`, `discard`, `mill`, `has:creature+mv>=5`

**P118a** — for `discard` the engine would bring:
**Abomination of Gudul** {3}{B}{G}{U} — Creature — Horror 3/4
> Flying
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Morph {2}{B}{G}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P118b** — for `discard` the engine would bring:
**Plague Reaver** {2}{B} — Creature — Beast 6/5
> At the beginning of your end step, sacrifice each other creature you control.
> Discard two cards, Sacrifice this creature: Choose target opponent. Return this creature to the battlefield under that player's control at the beginning of their next upkeep.

**P118c** — for `mill` the engine would bring:
**Tetzin, Gnome Champion // The Golden-Gear Colossus** {U}{R}{W} — Legendary Artifact Creature — Gnome // Legendary Artifact Creature — Gnome 2/2
> Whenever Tetzin or another double-faced artifact you control enters, mill three cards. You may put an artifact card from among them into your hand.
> Craft with six artifacts {4} ({4}, Exile this artifact, Exile the six from among other permanents you control and/or cards from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Vigilance, trample
> Whenever The Golden-Gear Colossus enters or attacks, transform up to one other target double-faced artifact you control. Create two 1/1 colorless Gnome artifact creature tokens.

**P118d** — for `mill` the engine would bring:
**Renegade Reaper** {2}{B} — Creature — Angel Berserker 2/3
> Flying
> When this creature enters, mill four cards. If at least one Angel card is milled this way, you gain 4 life. (To mill a card, put the top card of your library into your graveyard.)

**P118e** — for `has:creature+mv>=5` the engine would bring:
**Bebop, Warthog Warrior** {4}{B} — Legendary Creature — Boar Mutant Warrior 5/4
> Menace (This creature can't be blocked except by two or more creatures.)
> Rhinos you control have menace.
> Swampcycling {2} ({2}, Discard this card: Search your library for a Swamp card, reveal it, put it into your hand, then shuffle.)

**P118f** — for `has:creature+mv>=5` the engine would bring:
**Gempalm Avenger** {5}{W} — Creature — Human Soldier 3/5
> Cycling {2}{W} ({2}{W}, Discard this card: Draw a card.)
> When you cycle this card, Soldier creatures get +1/+1 and gain first strike until end of turn.

---

### C119
**Sixth Sense** {G} — Enchantment — Aura
> Enchant creature
> Enchanted creature has "Whenever this creature deals combat damage to a player, you may draw a card."

The engine says it looks for: `evasion`

**P119a** — for `evasion` the engine would bring:
**Tajuru Pathwarden** {4}{G} — Creature — Elf Warrior Ally 5/4
> Vigilance (Attacking doesn't cause this creature to tap.)
> Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)

**P119b** — for `evasion` the engine would bring:
**Treetop Scout** {G} — Creature — Elf Scout 1/1
> This creature can't be blocked except by creatures with flying.

---

### C120
**Hotshot Mechanic** {W} — Artifact Creature — Fox Pilot 2/1
> This creature crews Vehicles as though its power were 2 greater.

The engine says it looks for: `vehicles`

**P120a** — for `vehicles` the engine would bring:
**Turtle Van** {3} — Artifact — Vehicle 4/4
> Whenever this Vehicle attacks, put a +1/+1 counter on target creature that crewed it this turn. Then if that creature is a Mutant, Ninja, or Turtle, double the number of +1/+1 counters on it.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P120b** — for `vehicles` the engine would bring:
**Goliath Truck** {4} — Artifact — Vehicle 4/4
> Stowage — Whenever this Vehicle attacks, put two +1/+1 counters on another target attacking creature.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)
