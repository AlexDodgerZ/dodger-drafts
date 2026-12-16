# Pairing audit cycle-017b, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-017b/A3.txt.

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

### C121
**Thassa, Deep-Dwelling** {3}{U} — Legendary Enchantment Creature — God 6/5
> Indestructible
> As long as your devotion to blue is less than five, Thassa isn't a creature.
> At the beginning of your end step, exile up to one other target creature you control, then return that card to the battlefield under your control.
> {3}{U}: Tap another target creature.

The engine says it looks for: `etb`

**P121a** — for `etb` the engine would bring:
**Scion of Stygia** {2}{U} — Creature — Tiefling Shaman 2/1
> Flash
> Cone of Cold — When this creature enters, choose target creature an opponent controls, then roll a d20.
> 1—9 | Tap that creature.
> 10—20 | Tap that creature. It doesn't untap during its controller's next untap step.

**P121b** — for `etb` the engine would bring:
**Wu Scout** {1}{U} — Creature — Human Soldier Scout 1/1
> Horsemanship (This creature can't be blocked except by creatures with horsemanship.)
> When this creature enters, look at target opponent's hand.

---

### C122
**Hidetsugu and Kairi** {2}{U}{U}{B} — Legendary Creature — Ogre Demon Dragon 5/4
> Flying
> When Hidetsugu and Kairi enters, draw three cards, then put two cards from your hand on top of your library in any order.
> When Hidetsugu and Kairi dies, exile the top card of your library. Target opponent loses life equal to its mana value. If it's an instant or sorcery card, you may cast it without paying its mana cost.

The engine says it looks for: `sac-outlet`, `fixing`

**P122a** — for `fixing` the engine would bring:
**Shardless Outlander** {7} — Artifact Creature — Construct Scout 6/5
> Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P122b** — for `fixing` the engine would bring:
**Abzan Banner** {3} — Artifact
> {T}: Add {W}, {B}, or {G}.
> {W}{B}{G}, {T}, Sacrifice this artifact: Draw a card.

**P122c** — for `sac-outlet` the engine would bring:
**Witch's Cauldron** {B} — Artifact
> {1}{B}, {T}, Sacrifice a creature: You gain 1 life and draw a card.

**P122d** — for `sac-outlet` the engine would bring:
**Fleshtaker** {W}{B} — Creature — Human Assassin 2/2
> Whenever you sacrifice another creature, you gain 1 life and scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> {1}, Sacrifice another creature: This creature gets +2/+2 until end of turn.

---

### C123
**Phantasmal Form** {2}{U} — Instant
> Until end of turn, up to two target creatures each have base power and toughness 3/3, gain flying, and become blue Illusions in addition to their other colors and types.
> Draw a card.

The engine says it looks for: `saboteur`

**P123a** — for `saboteur` the engine would bring:
**Mist-Syndicate Naga** {2}{U} — Creature — Snake Ninja 3/1
> Ninjutsu {2}{U} ({2}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, create a token that's a copy of this creature.

**P123b** — for `saboteur` the engine would bring:
**Slith Strider** {1}{U}{U} — Creature — Slith 1/1
> Whenever this creature becomes blocked, draw a card.
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

---

### C124
**Throat Slitter** {4}{B} — Creature — Rat Ninja 2/2
> Ninjutsu {2}{B} ({2}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, destroy target nonblack creature that player controls.

The engine says it looks for: `evasion`, `evasion-granting`, `fliers`

**P124a** — for `fliers` the engine would bring:
**Call of the Nightwing** {2}{U}{B} — Sorcery
> Create a 1/1 blue and black Horror creature token with flying.
> Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

**P124b** — for `fliers` the engine would bring:
**Rakdos Drake** {2}{B} — Creature — Drake 1/2
> Flying
> Unleash (You may have this creature enter with a +1/+1 counter on it. It can't block as long as it has a +1/+1 counter on it.)

**P124c** — for `evasion` the engine would bring:
**Marrow-Gnawer** {3}{B}{B} — Legendary Creature — Rat Rogue 2/3
> All Rats have fear.
> {T}, Sacrifice a Rat: Create X 1/1 black Rat creature tokens, where X is the number of Rats you control.

**P124d** — for `evasion` the engine would bring:
**Halo Forager** {1}{U}{B} — Creature — Faerie Rogue 3/1
> Flying
> When this creature enters, you may pay {X}. When you do, you may cast target instant or sorcery card with mana value X from a graveyard without paying its mana cost. If that spell would be put into a graveyard, exile it instead.

**P124e** — for `evasion-granting` the engine would bring:
**Executioner's Hood** {2} — Artifact — Equipment
> Equipped creature has intimidate. (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P124f** — for `evasion-granting` the engine would bring:
**Smoke Bomb** {3} — Artifact
> Flash
> All creatures have shroud. (They can't be the targets of spells or abilities.)
> At the beginning of your upkeep, sacrifice this artifact. When you do, target creature you control can't be blocked this turn.

---

### C125
**Serra Ascendant** {W} — Creature — Human Monk 1/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> As long as you have 30 or more life, this creature gets +5/+5 and has flying.

The engine says it looks for: `lifegain`

**P125a** — for `lifegain` the engine would bring:
**Sigiled Contender** {3}{W} — Creature — Human Warrior 3/3
> This creature has lifelink as long as it has a +1/+1 counter on it. (Damage dealt by this creature also causes you to gain that much life.)

**P125b** — for `lifegain` the engine would bring:
**Inspiring Overseer** {2}{W} — Creature — Angel Cleric 2/1
> Flying
> When this creature enters, you gain 1 life and draw a card.

---

### C126
**Rakish Revelers** {2}{R}{G}{W} — Creature — Elf Druid Rogue 5/3
> When this creature enters, create a 1/1 green and white Citizen creature token.
> {2}, Exile this card from your hand: Target land gains "{T}: Add {R}, {G}, or {W}" until this card is cast from exile. You may cast this card for as long as it remains exiled.

The engine says it looks for: `fixing`

**P126a** — for `fixing` the engine would bring:
**Entish Restoration** {2}{G} — Instant
> Sacrifice a land. Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle. If you control a creature with power 4 or greater, instead search your library for up to three basic land cards, put them onto the battlefield tapped, then shuffle.

**P126b** — for `fixing` the engine would bring:
**Beamtown Beatstick** {R} — Artifact — Equipment
> Equipped creature gets +1/+0 and has menace. (It can't be blocked except by two or more creatures.)
> Whenever equipped creature deals combat damage to a player or battle, create a Treasure token.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C127
**Thrilling Discovery** {R}{W} — Sorcery
> You gain 2 life. Then you may discard two cards. If you do, draw three cards.

The engine says it looks for: `graveyard-ability`

**P127a** — for `graveyard-ability` the engine would bring:
**Reckless Charge** {R} — Sorcery
> Target creature gets +3/+0 and gains haste until end of turn.
> Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P127b** — for `graveyard-ability` the engine would bring:
**Skarrgan Firebird** {4}{R}{R} — Creature — Phoenix 3/3
> Bloodthirst 3 (If an opponent was dealt damage this turn, this creature enters with three +1/+1 counters on it.)
> Flying
> {R}{R}{R}: Return this card from your graveyard to your hand. Activate only if an opponent was dealt damage this turn.

---

### C128
**Voracious Null** {2}{B} — Creature — Zombie 2/2
> {1}{B}, Sacrifice another creature: Put two +1/+1 counters on this creature. Activate only as a sorcery.

The engine says it looks for: `tokens`, `death-trigger`, `death-payoff`

**P128a** — for `death-trigger` the engine would bring:
**Evernight Shade** {3}{B} — Creature — Shade 1/1
> {B}: This creature gets +1/+1 until end of turn.
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

**P128b** — for `death-trigger` the engine would bring:
**Undercity Dire Rat** {1}{B} — Creature — Rat 2/2
> Rat Tail — When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P128c** — for `death-payoff` the engine would bring:
**Venerated Stormsinger** {3}{B} — Creature — Orc Cleric 3/3
> Mobilize 1 (Whenever this creature attacks, create a tapped and attacking 1/1 red Warrior creature token. Sacrifice it at the beginning of the next end step.)
> Whenever this creature or another creature you control dies, each opponent loses 1 life and you gain 1 life.

**P128d** — for `death-payoff` the engine would bring:
**Black Market** {3}{B}{B} — Enchantment
> Whenever a creature dies, put a charge counter on this enchantment.
> At the beginning of your first main phase, add {B} for each charge counter on this enchantment.

**P128e** — for `tokens` the engine would bring:
**Jan Jansen, Chaos Crafter** {R}{W}{B} — Legendary Creature — Gnome Artificer 3/3
> Haste
> {T}, Sacrifice an artifact creature: Create two Treasure tokens.
> {T}, Sacrifice a noncreature artifact: Create two 1/1 colorless Construct artifact creature tokens.

**P128f** — for `tokens` the engine would bring:
**Overseer of the Damned** {5}{B}{B} — Creature — Demon 5/5
> Flying
> When this creature enters, you may destroy target creature.
> Whenever a nontoken creature an opponent controls dies, create a tapped 2/2 black Zombie creature token.

---

### C129
**Lurking Chupacabra** {3}{B} — Creature — Beast Horror 2/3
> Whenever a creature you control explores, target creature an opponent controls gets -2/-2 until end of turn.

The engine says it looks for: `explore`

**P129a** — for `explore` the engine would bring:
**Seekers' Squire** {1}{B} — Creature — Human Scout 1/2
> When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

**P129b** — for `explore` the engine would bring:
**Fanatical Offering** {1}{B} — Instant
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Draw two cards and create a Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")

---

### C130
**Bloodflow Connoisseur** {2}{B} — Creature — Vampire 1/1
> Sacrifice a creature: Put a +1/+1 counter on this creature.

The engine says it looks for: `death-trigger`, `tokens`, `death-payoff`

**P130a** — for `death-trigger` the engine would bring:
**Koma's Faithful** {2}{B} — Creature — Elf Cleric 3/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> When this creature dies, each player mills three cards. (They each put the top three cards of their library into their graveyard.)

**P130b** — for `death-trigger` the engine would bring:
**Mindslicer** {2}{B}{B} — Creature — Horror 4/3
> When this creature dies, each player discards their hand.

**P130c** — for `death-payoff` the engine would bring:
**Way of the Necromancer** {1}{B} — Legendary Enchantment
> When Way of the Necromancer enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
> Whenever a creature you control dies, put a loyalty counter on each planeswalker you control.

**P130d** — for `death-payoff` the engine would bring:
**Cordial Vampire** {B}{B} — Creature — Vampire 1/1
> Whenever this creature or another creature dies, put a +1/+1 counter on each Vampire you control.

**P130e** — for `tokens` the engine would bring:
**L'Rell, Fierce Visionary** {1}{B}{R} — Legendary Creature — Klingon Warrior 1/4
> At the beginning of combat on your turn, create a 2/1 red Klingon Warrior creature token with haste. Sacrifice it at the beginning of the next end step.
> {2}, Sacrifice another creature or artifact: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P130f** — for `tokens` the engine would bring:
**Mordor Trebuchet** {2}{B} — Artifact Creature — Wall 1/4
> Defender
> Whenever you attack with one or more Goblins and/or Orcs, create a 2/1 colorless Construct artifact creature token with flying named Ballistic Boulder that's tapped and attacking. Sacrifice that token at end of combat.

---

### C131
**Ledger Shredder** {1}{U} — Creature — Bird Advisor 1/3
> Flying
> Whenever a player casts their second spell each turn, this creature connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

The engine says it looks for: `second-spell`, `graveyard-ability`

**P131a** — for `graveyard-ability` the engine would bring:
**Halo Scarab** {2} — Artifact Creature — Insect 2/1
> {2}, Exile this card from your graveyard: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P131b** — for `graveyard-ability` the engine would bring:
**Mischievous Catgeist // Catlike Curiosity** {1}{U} — Creature — Cat Spirit // Enchantment — Aura 1/1
> Whenever this creature deals combat damage to a player, draw a card.
> Disturb {2}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Enchanted creature has "Whenever this creature deals combat damage to a player, draw a card."
> If Catlike Curiosity would be put into a graveyard from anywhere, exile it instead.

**P131c** — for `second-spell` the engine would bring:
**Daze** {1}{U} — Instant
> You may return an Island you control to its owner's hand rather than pay this spell's mana cost.
> Counter target spell unless its controller pays {1}.

**P131d** — for `second-spell` the engine would bring:
**Disorder in the Court** {X}{W}{U} — Instant
> Exile X target creatures, then investigate X times. Return the exiled cards to the battlefield tapped under their owners' control at the beginning of the next end step. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

---

### C132
**Hermitic Herbalist** {G}{U} — Creature — Human Druid Ally 2/3
> {T}: Add one mana of any color.
> {T}: Add two mana in any combination of colors. Spend this mana only to cast Lesson spells.

The engine says it looks for: `lessons`

**P132a** — for `lessons` the engine would bring:
**Bumi's Feast Lecture** {1}{G} — Sorcery — Lesson
> Create a Food token. Then earthbend X, where X is twice the number of Foods you control. (A Food token is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life." To earthbend X, target land you control becomes a 0/0 creature with haste that's still a land. Put X +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

**P132b** — for `lessons` the engine would bring:
**Basic Conjuration** {1}{G}{G} — Sorcery — Lesson
> Look at the top six cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest on the bottom of your library in a random order. You gain 3 life.

---

### C133
**There // They're // Their** {U} // {1}{U} // {2}{U} — Instant — Lesson // Instant — Lesson // Instant — Lesson
> Exile target creature you control, then return it to the battlefield under its owner's control. // Up to three target creatures can't be blocked this turn. // Target opponent gains control of target creature you control.

The engine says it looks for: `etb`, `saboteur`

**P133a** — for `saboteur` the engine would bring:
**Nine-Tail White Fox** {2}{U} — Creature — Fox Spirit 2/2
> Whenever this creature deals combat damage to a player, draw a card.

**P133b** — for `saboteur` the engine would bring:
**Drake Hatcher** {1}{U} — Creature — Human Wizard 1/3
> Vigilance, prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever this creature deals combat damage to a player, put that many incubation counters on it.
> Remove three incubation counters from this creature: Create a 2/2 blue Drake creature token with flying.

**P133c** — for `etb` the engine would bring:
**Ulamog's Nullifier** {2}{U}{B} — Creature — Eldrazi Processor 2/3
> Devoid (This card has no color.)
> Flash
> Flying
> When this creature enters, you may put two cards your opponents own from exile into their owners' graveyards. If you do, counter target spell.

**P133d** — for `etb` the engine would bring:
**Merfolk Pupil** {1}{U} — Creature — Merfolk Wizard 1/1
> When this creature enters, draw a card, then discard a card.
> {1}{U}, Exile this card from your graveyard: Draw a card, then discard a card.

---

### C134
**Foul Watcher** {1}{U} — Creature — Nightmare Bird 1/2
> Flying
> When this creature enters, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)
> Delirium — This creature gets +1/+0 as long as there are four or more card types among cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`

**P134a** — for `graveyard` the engine would bring:
**Rook Turret** {3}{U} — Artifact Creature — Construct 3/3
> Flying
> Whenever another artifact you control enters, you may draw a card. If you do, discard a card.

**P134b** — for `graveyard` the engine would bring:
**Naga Oracle** {3}{U} — Creature — Snake Cleric 2/4
> When this creature enters, surveil 3. (Look at the top three cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P134c** — for `mill` the engine would bring:
**Sokka's Haiku** {3}{U}{U} — Instant — Lesson
> Counter target spell.
> Draw a card, then mill three cards.
> Untap target land.

**P134d** — for `mill` the engine would bring:
**Sage's Row Denizen** {2}{U} — Creature — Vedalken Wizard 2/3
> Whenever another blue creature you control enters, target player mills two cards.

---

### C135
**Pippin, Warden of Isengard** {B}{G} — Legendary Creature — Halfling Advisor 2/2
> Partner with Merry, Warden of Isengard (When this creature enters, target player may put Merry into their hand from their library, then shuffle.)
> {1}, {T}: Create a Food token.
> {T}, Sacrifice four Foods: Other creatures you control get +3/+3 and gain haste until end of turn. Activate only as a sorcery.

The engine says it looks for: `food`, `card:Merry,_Warden_of_Isengard`

**P135a** — for `food` the engine would bring:
**Feed the Cauldron** {2}{B} — Instant
> Destroy target creature with mana value 3 or less. If it's your turn, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P135b** — for `food` the engine would bring:
**Neelix, Moral Support** {1}{G} — Legendary Creature — Talaxian Advisor 1/1
> When Neelix enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Whenever you gain life, put a +1/+1 counter on Neelix.

**P135c** — for `card:Merry,_Warden_of_Isengard` the engine would bring:
**Merry, Warden of Isengard** {1}{G}{W} — Legendary Creature — Halfling Advisor 1/4
> Partner with Pippin, Warden of Isengard (When this creature enters, target player may put Pippin into their hand from their library, then shuffle.)
> Whenever one or more artifacts you control enter, create a 1/1 white Soldier creature token with lifelink. This ability triggers only once each turn.

---

### C136
**Tower Worker** {3} — Artifact Creature — Assembly-Worker 1/3
> Reach
> {T}: Add {C}. If you control creatures named Mine Worker and Power Plant Worker, add {C}{C}{C} instead.

The engine says it looks for: `card:Mine_Worker`, `card:Power_Plant_Worker`

(no card in the pool supplies `card:Mine_Worker`)

**P136c** — for `card:Power_Plant_Worker` the engine would bring:
**Power Plant Worker** {5} — Artifact Creature — Assembly-Worker 4/4
> {3}: This creature gets +2/+2 until end of turn. If you control creatures named Mine Worker and Tower Worker, put two +1/+1 counters on this creature instead. Activate only once each turn.

---

### C137
**Magitek Infantry** {W} — Artifact Creature — Robot Soldier 1/1
> This creature gets +1/+0 as long as you control another artifact.
> {2}{W}: Search your library for a card named Magitek Infantry, put it onto the battlefield tapped, then shuffle.

The engine says it looks for: `card:Magitek_Infantry`, `artifacts`

(no card in the pool supplies `card:Magitek_Infantry`)

**P137c** — for `artifacts` the engine would bring:
**Master's Guide-Mural // Master's Manufactory** {3}{W}{U} — Artifact // Artifact
> When this artifact enters, create a 4/4 white and blue Golem artifact creature token.
> Craft with artifact {4}{W}{W}{U} ({4}{W}{W}{U}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // {T}: Create a 4/4 white and blue Golem artifact creature token. Activate only if this artifact or another artifact entered the battlefield under your control this turn.

**P137d** — for `artifacts` the engine would bring:
**Opaline Bracers** {4} — Artifact — Equipment
> Sunburst (This artifact enters with a charge counter on it for each color of mana spent to cast it.)
> Equipped creature gets +X/+X, where X is the number of charge counters on this Equipment.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C138
**Crime Novelist** {2}{R} — Creature — Goblin Bard 1/3
> Whenever you sacrifice an artifact, put a +1/+1 counter on this creature and add {R}.

The engine says it looks for: `artifacts`, `food`, `has:card+treasure|food|clues`

**P138a** — for `food` the engine would bring:
**Replicator** {2} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}, {T}: Create a tapped token that's a copy of target token you control.

**P138b** — for `food` the engine would bring:
**Iroh, Tea Master** {1}{R}{W} — Legendary Creature — Human Citizen Ally 2/2
> When Iroh enters, create a Food token.
> At the beginning of combat on your turn, you may have target opponent gain control of target permanent you control. When you do, create a 1/1 white Ally creature token. Put a +1/+1 counter on that token for each permanent you own that your opponents control.

**P138c** — for `artifacts` the engine would bring:
**Chimeric Staff** {4} — Artifact
> {X}: This artifact becomes an X/X Construct artifact creature until end of turn.

**P138d** — for `artifacts` the engine would bring:
**Kylox's Voltstrider** {1}{U}{R} — Artifact — Vehicle 4/4
> Collect evidence 6: This Vehicle becomes an artifact creature until end of turn.
> Whenever this Vehicle attacks, you may cast an instant or sorcery spell from among cards exiled with it. If that spell would be put into a graveyard, put it on the bottom of its owner's library instead.
> Crew 2

**P138e** — for `has:card+treasure|food|clues` the engine would bring:
**Olivia, Opulent Outlaw** {1}{R}{W}{B} — Legendary Creature — Vampire Assassin 3/3
> Flying, lifelink
> Whenever one or more outlaws you control deal combat damage to a player, create a Treasure token. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)
> {3}, Sacrifice two Treasures: Put two +1/+1 counters on each creature you control. Activate only as a sorcery.

**P138f** — for `has:card+treasure|food|clues` the engine would bring:
**Magnifying Glass** {3} — Artifact
> {T}: Add {C}.
> {4}, {T}: Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

---

### C139
**Soothing of Sméagol** {1}{U} — Instant
> Return target nontoken creature to its owner's hand. The Ring tempts you.

The engine says it looks for: `ring`

**P139a** — for `ring` the engine would bring:
**Birthday Escape** {U} — Sorcery
> Draw a card. The Ring tempts you.

**P139b** — for `ring` the engine would bring:
**Horses of the Bruinen** {3}{U}{U} — Sorcery
> Return up to two target creatures to their owners' hands. Scry 1. The Ring tempts you.

---

### C140
**Apothecary Geist** {3}{W} — Creature — Spirit 2/3
> Flying
> When this creature enters, if you control another Spirit, you gain 3 life.

The engine says it looks for: `tribe-spirit`

**P140a** — for `tribe-spirit` the engine would bring:
**Windborn Muse** {3}{W} — Creature — Spirit 2/3
> Flying
> Creatures can't attack you unless their controller pays {2} for each creature they control that's attacking you.

**P140b** — for `tribe-spirit` the engine would bring:
**Changeling Hero** {4}{W} — Creature — Shapeshifter 4/4
> Changeling (This card is every creature type.)
> Champion a creature (When this enters, sacrifice it unless you exile another creature you control. When this leaves the battlefield, that card returns to the battlefield.)
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)

---

### C141
**Frost Bite** {R} — Snow Instant
> Frost Bite deals 2 damage to target creature or planeswalker. If you control three or more snow permanents, it deals 3 damage instead.

The engine says it looks for: `snow`, `has:permanent+snow`

**P141a** — for `snow` the engine would bring:
**Coldsteel Heart** {2} — Snow Artifact
> This artifact enters tapped.
> As this artifact enters, choose a color.
> {T}: Add one mana of the chosen color.

**P141b** — for `snow` the engine would bring:
**Goblin Rimerunner** {2}{R} — Snow Creature — Goblin Warrior 2/2
> {T}: Target creature can't block this turn.
> {S}: This creature gains haste until end of turn. ({S} can be paid with one mana from a snow source.)

**P141c** — for `has:permanent+snow` the engine would bring:
**Thermopod** {4}{R} — Snow Creature — Slug 4/3
> {S}: This creature gains haste until end of turn. ({S} can be paid with one mana from a snow source.)
> Sacrifice a creature: Add {R}.

**P141d** — for `has:permanent+snow` the engine would bring:
**Ohran Yeti** {3}{R} — Snow Creature — Yeti 3/3
> {2}{S}: Target snow creature gains first strike until end of turn. ({S} can be paid with one mana from a snow source.)

---

### C142
**Thriving Skyclaw** {2}{R}{R} — Creature — Cat Dragon 3/2
> Flying
> When this creature enters, you get {E}{E}{E} (three energy counters).
> Whenever this creature attacks, you may pay {E}{E}{E}. If you do, put a +1/+1 counter on it.

The engine says it looks for: `energy`

**P142a** — for `energy` the engine would bring:
**Overclocked Electromancer** {2}{R} — Creature — Lizard Wizard 2/2
> At the beginning of combat on your turn, you may pay {E}{E}{E}. If you do, put a +1/+1 counter on this creature.
> Whenever this creature attacks, double its power until end of turn.
> Whenever this creature deals combat damage to a creature, if that creature was dealt excess damage this turn, you get X {E}, where X is that excess damage.

**P142b** — for `energy` the engine would bring:
**Reservoir Walker** {5} — Artifact Creature — Construct 3/3
> When this creature enters, you gain 3 life and get {E}{E}{E} (three energy counters).

---

### C143
**Molder Beast** {4}{G} — Creature — Beast 5/3
> Trample
> Whenever an artifact is put into a graveyard from the battlefield, this creature gets +2/+0 until end of turn.

The engine says it looks for: `artifacts`, `has:card+treasure|food|clues`

**P143a** — for `artifacts` the engine would bring:
**Salvaged Manaworker** {2} — Artifact Creature — Construct 1/3
> {1}: Add one mana of any color. Activate only once each turn.

**P143b** — for `artifacts` the engine would bring:
**Sorcerer's Broom** {2} — Artifact Creature — Spirit 2/1
> Whenever you sacrifice another permanent, you may pay {3}. If you do, create a token that's a copy of this creature.

**P143c** — for `has:card+treasure|food|clues` the engine would bring:
**Butterbur, Bree Innkeeper** {2}{G}{W} — Legendary Creature — Human Peasant 3/3
> At the beginning of your end step, if you don't control a Food, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P143d** — for `has:card+treasure|food|clues` the engine would bring:
**Loxodon Eavesdropper** {3}{G} — Creature — Elephant Detective 3/3
> When this creature enters, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Whenever you draw your second card each turn, this creature gets +1/+1 and gains vigilance until end of turn.

---

### C144
**Pus Kami** {5}{B}{B} — Creature — Spirit 3/3
> {B}, Sacrifice this creature: Destroy target nonblack creature.
> Soulshift 6 (When this creature dies, you may return target Spirit card with mana value 6 or less from your graveyard to your hand.)

The engine says it looks for: `tribe-spirit`

**P144a** — for `tribe-spirit` the engine would bring:
**Spectral Snatcher** {4}{B}{B} — Creature — Spirit 6/5
> Ward—Discard a card. (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player discards a card.)
> Swampcycling {2} ({2}, Discard this card: Search your library for a Swamp card, reveal it, put it into your hand, then shuffle.)

**P144b** — for `tribe-spirit` the engine would bring:
**Avacyn's Collar** {1} — Artifact — Equipment
> Equipped creature gets +1/+0 and has vigilance.
> Whenever equipped creature dies, if it was a Human, create a 1/1 white Spirit creature token with flying.
> Equip {2}

---

### C145
**Eclipsed Flamekin** {1}{U/R}{U/R} — Creature — Elemental Scout 1/4
> When this creature enters, look at the top four cards of your library. You may reveal an Elemental, Island, or Mountain card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

The engine says it looks for: `tribe-elemental`

**P145a** — for `tribe-elemental` the engine would bring:
**Leafkin Avenger** {2}{R}{G} — Creature — Elemental Druid 4/3
> {T}: Add {G} for each creature with power 4 or greater you control.
> {7}{R}: This creature deals damage equal to its power to target player or planeswalker.

**P145b** — for `tribe-elemental` the engine would bring:
**Hellspark Elemental** {1}{R} — Creature — Elemental 3/1
> Trample, haste
> At the beginning of the end step, sacrifice this creature.
> Unearth {1}{R} ({1}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

---

### C146
**Gríma Wormtongue** {2}{B} — Legendary Creature — Human Advisor 1/4
> Your opponents can't gain life.
> {T}, Sacrifice another creature: Target player loses 1 life. If the sacrificed creature was legendary, amass Orcs 2.

The engine says it looks for: `tokens`, `death-trigger`, `death-payoff`

**P146a** — for `death-trigger` the engine would bring:
**Elvish Doomsayer** {1}{B} — Creature — Elf Shaman 1/1
> When this creature dies, each opponent discards a card.

**P146b** — for `death-trigger` the engine would bring:
**Mortis Dogs** {3}{B} — Creature — Phyrexian Dog 2/2
> Whenever this creature attacks, it gets +2/+0 until end of turn.
> When this creature dies, target player loses life equal to its power.

**P146c** — for `tokens` the engine would bring:
**Ritual of the Returned** {3}{B} — Instant
> Exile target creature card from your graveyard. Create a black Zombie creature token. Its power is equal to that card's power and its toughness is equal to that card's toughness.

**P146d** — for `tokens` the engine would bring:
**Garruk, Apex Predator** {5}{B}{G} — Legendary Planeswalker — Garruk
> +1: Destroy another target planeswalker.
> +1: Create a 3/3 black Beast creature token with deathtouch.
> −3: Destroy target creature. You gain life equal to its toughness.
> −8: Target opponent gets an emblem with "Whenever a creature attacks you, it gets +5/+5 and gains trample until end of turn."

**P146e** — for `death-payoff` the engine would bring:
**South Wind Avatar** {3}{B} — Creature — Snake Spirit Avatar 3/4
> Deathtouch
> Whenever another creature you control dies, you gain life equal to its toughness.
> Whenever you gain life, each opponent loses 1 life.

**P146f** — for `death-payoff` the engine would bring:
**Mayhem Devil** {1}{B}{R} — Creature — Devil 3/3
> Whenever a player sacrifices a permanent, this creature deals 1 damage to any target.

---

### C147
**Blessings of Nature** {4}{G} — Sorcery
> Distribute four +1/+1 counters among any number of target creatures.
> Miracle {G} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

The engine says it looks for: `counters`, `top-manipulation`

**P147a** — for `top-manipulation` the engine would bring:
**Stand United** {1}{G/W} — Instant
> Target creature gets +2/+2 until end of turn. If it's an Ally, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

**P147b** — for `top-manipulation` the engine would bring:
**Cavern Stomper** {4}{G}{G} — Creature — Dinosaur 7/7
> When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
> {3}{G}: This creature can't be blocked by creatures with power 2 or less this turn.

**P147c** — for `counters` the engine would bring:
**Arcbound Crusher** {4} — Artifact Creature — Juggernaut 0/0
> Trample
> Whenever another artifact enters, put a +1/+1 counter on this creature.
> Modular 1 (This creature enters with a +1/+1 counter on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

**P147d** — for `counters` the engine would bring:
**Undergrowth Scavenger** {3}{G} — Creature — Fungus Horror 0/0
> This creature enters with a number of +1/+1 counters on it equal to the number of creature cards in all graveyards.

---

### C148
**Dream-Thief's Bandana** {2} — Artifact — Equipment
> Whenever equipped creature deals combat damage to a player, look at the top card of their library, then exile it face down. For as long as it remains exiled, you may play it, and mana of any type can be spent to cast that spell.
> Equip {1}

The engine says it looks for: `evasion-granting`, `evasion`

**P148a** — for `evasion` the engine would bring:
**Lightning Shrieker** {4}{R} — Creature — Dragon 5/5
> Flying, trample, haste
> At the beginning of the end step, this creature's owner shuffles it into their library.

**P148b** — for `evasion` the engine would bring:
**Sneering Shadewriter** {4}{B} — Creature — Vampire Warlock 3/3
> Flying
> When this creature enters, each opponent loses 2 life and you gain 2 life.

**P148c** — for `evasion-granting` the engine would bring:
**Cloak of Feathers** {U} — Sorcery
> Target creature gains flying until end of turn.
> Draw a card.

**P148d** — for `evasion-granting` the engine would bring:
**How to Start a Riot** {2}{R} — Instant — Lesson
> Target creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)
> Creatures target player controls get +2/+0 until end of turn.

---

### C149
**Sefris of the Hidden Ways** {W}{U}{B} — Legendary Creature — Human Wizard 2/3
> Whenever one or more creature cards are put into your graveyard from anywhere, venture into the dungeon. This ability triggers only once each turn. (To venture into the dungeon, enter the first room or advance to the next room.)
> Create Undead — Whenever you complete a dungeon, return target creature card from your graveyard to the battlefield.

The engine says it looks for: `graveyard`, `mill`, `discard`, `venture`, `has:creature+mv>=5`, `fixing`

**P149a** — for `mill` the engine would bring:
**Kagha, Shadow Archdruid** {2}{B}{G} — Legendary Creature — Elf Druid 1/4
> Whenever Kagha attacks, it gains deathtouch until end of turn. Mill two cards. (Put the top two cards of your library into your graveyard.)
> Once during each of your turns, you may play a land or cast a permanent spell from among cards in your graveyard that were put there from your library this turn.

**P149b** — for `mill` the engine would bring:
**Screaming Phantom** {2}{B} — Creature — Spirit 2/2
> Flying
> Whenever this creature attacks, mill a card. (Put the top card of your library into your graveyard.)

**P149c** — for `has:creature+mv>=5` the engine would bring:
**Gearsmith Guardian** {5} — Artifact Creature — Construct 3/5
> This creature gets +2/+0 as long as you control a blue creature.

**P149d** — for `has:creature+mv>=5` the engine would bring:
**Hightide Hermit** {4}{U} — Creature — Crab 4/4
> Defender
> When this creature enters, you get {E}{E}{E}{E} (four energy counters).
> Pay {E}{E}: This creature can attack this turn as though it didn't have defender.

**P149e** — for `discard` the engine would bring:
**Slate of Ancestry** {4} — Artifact
> {4}, {T}, Discard your hand: Draw a card for each creature you control.

**P149f** — for `discard` the engine would bring:
**Undertaker** {1}{B} — Creature — Human Spellshaper 1/1
> {B}, {T}, Discard a card: Return target creature card from your graveyard to your hand.

---

### C150
**Transpose** {2}{B} — Instant
> Draw a card, then discard a card. You lose 1 life. If this spell was cast from your hand, create a 0/1 black Wizard creature token with "Whenever you cast a noncreature spell, this token deals 1 damage to each opponent."
> Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

The engine says it looks for: `spells`, `graveyard-ability`

**P150a** — for `spells` the engine would bring:
**Dread Return** {2}{B}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield.
> Flashback—Sacrifice three creatures. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P150b** — for `spells` the engine would bring:
**Eyeblight Massacre** {2}{B}{B} — Sorcery
> Non-Elf creatures get -2/-2 until end of turn.

**P150c** — for `graveyard-ability` the engine would bring:
**Merchant of Many Hats** {1}{B} — Creature — Human Peasant Ally 2/2
> {2}{B}: Return this card from your graveyard to your hand.

**P150d** — for `graveyard-ability` the engine would bring:
**Grave-Shell Scarab** {2}{B}{G}{G} — Creature — Insect 4/4
> {1}, Sacrifice this creature: Draw a card.
> Dredge 1 (If you would draw a card, you may mill a card instead. If you do, return this card from your graveyard to your hand.)

---

### C151
**Bishop of Rebirth** {3}{W}{W} — Creature — Vampire Cleric 3/4
> Vigilance
> Whenever this creature attacks, you may return target creature card with mana value 3 or less from your graveyard to the battlefield.

The engine says it looks for: `graveyard`, `discard`, `mill`, `has:creature+mv<=3`

**P151a** — for `discard` the engine would bring:
**Trading Post** {4} — Artifact
> {1}, {T}, Discard a card: You gain 4 life.
> {1}, {T}, Pay 1 life: Create a 0/1 white Goat creature token.
> {1}, {T}, Sacrifice a creature: Return target artifact card from your graveyard to your hand.
> {1}, {T}, Sacrifice an artifact: Draw a card.

**P151b** — for `discard` the engine would bring:
**Murmuring Volume** {3} — Artifact — Book
> {T}: Add one mana of any color.
> {2}, {T}, Discard a card: Draw a card.

**P151c** — for `graveyard` the engine would bring:
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

**P151d** — for `graveyard` the engine would bring:
**Collector's Vault** {2} — Artifact
> {2}, {T}: Draw a card, then discard a card. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P151e** — for `mill` the engine would bring:
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

**P151f** — for `mill` the engine would bring:
**Lorehold Excavation** {R}{W} — Enchantment
> At the beginning of your end step, mill a card. If a land card was milled this way, you gain 1 life. Otherwise, this enchantment deals 1 damage to each opponent. (To mill a card, put the top card of your library into your graveyard.)
> {5}, Exile a creature card from your graveyard: Create a tapped 3/2 red and white Spirit creature token.

---

### C152
**Cutthroat Centurion** {2}{B} — Artifact Creature — Phyrexian Warrior 2/2
> Sacrifice another artifact or creature: This creature gets +2/+2 until end of turn. Activate only once each turn.

The engine says it looks for: `tokens`, `death-trigger`, `has:card+treasure|food|clues`, `death-payoff`, `artifact-tokens`

**P152a** — for `death-payoff` the engine would bring:
**Elas il-Kor, Sadistic Pilgrim** {W}{B} — Legendary Creature — Phyrexian Kor Cleric 2/2
> Deathtouch
> Whenever another creature you control enters, you gain 1 life.
> Whenever another creature you control dies, each opponent loses 1 life.

**P152b** — for `death-payoff` the engine would bring:
**Fumulus, the Infestation** {3}{B} — Legendary Creature — Vampire Insect 2/2
> Flying, deathtouch
> Whenever a player sacrifices a nontoken creature, create a 1/1 black Insect creature token with flying.
> Whenever an Insect, Leech, Slug, or Worm you control attacks, defending player loses 1 life and you gain 1 life.

**P152c** — for `artifact-tokens` the engine would bring:
**Chrome Replicator** {5} — Artifact Creature — Construct 4/4
> When this creature enters, if you control two or more nonland, nontoken permanents with the same name as one another, create a 4/4 colorless Construct artifact creature token.

**P152d** — for `artifact-tokens` the engine would bring:
**Prized Statue** {2} — Artifact
> When this artifact enters or is put into a graveyard from the battlefield, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P152e** — for `has:card+treasure|food|clues` the engine would bring:
**Survivor's Med Kit** {1} — Artifact
> {1}, {T}: Choose one that hasn't been chosen —
> • Stimpak — Draw a card.
> • Fancy Lads Snack Cakes — Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> • RadAway — Target player loses all rad counters. Sacrifice this artifact.

**P152f** — for `has:card+treasure|food|clues` the engine would bring:
**Rev, Tithe Extractor** {3}{B} — Legendary Creature — Human Rogue 3/3
> Whenever you attack, target creature gains deathtouch until end of turn.
> Whenever one or more creatures you control deal combat damage to a player, create a Treasure token, then look at the top card of that player's library and exile it face down. You may cast that card for as long as it remains exiled. (A Treasure token is an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C153
**Mass Diminish** {1}{U} — Sorcery
> Until your next turn, creatures target player controls have base power and toughness 1/1.
> Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`

**P153a** — for `mill` the engine would bring:
**Seer of the Last Tomorrow** {2}{U} — Creature — Snake Cleric 1/4
> {U}, {T}, Discard a card: Target player mills three cards.

**P153b** — for `mill` the engine would bring:
**Shaun & Rebecca, Agents** {1}{G}{W}{U} — Legendary Creature — Human Assassin Scientist 4/4
> Vigilance
> When Shaun & Rebecca enters, search your graveyard, hand, and library for a card named The Animus and put it onto the battlefield, then shuffle.
> {T}: Add {C}. When you do, mill two cards.

**P153c** — for `discard` the engine would bring:
**Overtaker** {1}{U} — Creature — Merfolk Spellshaper 1/1
> {3}{U}, {T}, Discard a card: Untap target creature and gain control of it until end of turn. That creature gains haste until end of turn.

**P153d** — for `discard` the engine would bring:
**Harrier Strix** {U} — Creature — Bird 1/1
> Flying
> When this creature enters, tap target permanent.
> {2}{U}: Draw a card, then discard a card.

---

### C154
**Mirran Spy** {2}{U} — Creature — Drone 1/3
> Flying
> Whenever you cast an artifact spell, you may untap target creature.

The engine says it looks for: `artifacts`, `tap-ability`

**P154a** — for `artifacts` the engine would bring:
**Eager Construct** {2} — Artifact Creature — Construct 2/2
> When this creature enters, each player may scry 1. (To scry 1, look at the top card of your library, then you may put that card on the bottom.)

**P154b** — for `artifacts` the engine would bring:
**Dragon Blood** {3} — Artifact
> {3}, {T}: Put a +1/+1 counter on target creature.

**P154c** — for `tap-ability` the engine would bring:
**Blinding Drone** {1}{U} — Creature — Eldrazi Drone 1/3
> Devoid (This card has no color.)
> {C}, {T}: Tap target creature. ({C} represents colorless mana.)

**P154d** — for `tap-ability` the engine would bring:
**Biomancer's Familiar** {G}{U} — Creature — Mutant 2/2
> Activated abilities of creatures you control cost {2} less to activate. This effect can't reduce the mana in that cost to less than one mana.
> {T}: The next time target creature adapts this turn, it adapts as though it had no +1/+1 counters on it.

---

### C155
**Gonti, Night Minister** {2}{B}{B} — Legendary Creature — Aetherborn Rogue 3/4
> Whenever a player casts a spell they don't own, that player creates a Treasure token.
> Whenever a creature deals combat damage to one of your opponents, its controller looks at the top card of that opponent's library and exiles it face down. They may play that card for as long as it remains exiled. Mana of any type can be spent to cast a spell this way.

The engine says it looks for: `evasion-granting`, `steal`

**P155a** — for `steal` the engine would bring:
**Vedalken Shackles** {3} — Artifact
> You may choose not to untap this artifact during your untap step.
> {2}, {T}: Gain control of target creature with power less than or equal to the number of Islands you control for as long as this artifact remains tapped.

**P155b** — for `steal` the engine would bring:
**Tribute to Horobi // Echo of Death's Wail** {1}{B} — Enchantment — Saga // Enchantment Creature — Spirit
> (As this Saga enters and after your draw step, add a lore counter.)
> I, II — Each opponent creates a 1/1 black Rat Rogue creature token.
> III — Exile this Saga, then return it to the battlefield transformed under your control. // Flying, haste
> When this creature enters, gain control of all Rat tokens.
> Whenever this creature attacks, you may sacrifice another creature. If you do, draw a card.

**P155c** — for `evasion-granting` the engine would bring:
**Phantom Blade** {4}{B} — Artifact — Equipment
> When this Equipment enters, attach it to up to one target creature you control. Destroy up to one other target creature.
> Equipped creature gets +1/+1 and has menace. (It can't be blocked except by two or more creatures.)
> Equip {2}

**P155d** — for `evasion-granting` the engine would bring:
**Zephyr Boots** {1} — Artifact — Equipment
> Equipped creature has flying.
> Whenever equipped creature deals combat damage to a player, draw a card, then discard a card.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C156
**Storyteller Pixie** {3}{U} — Creature — Faerie Wizard 3/3
> Flying
> Whenever you cast an Adventure spell, draw a card.

The engine says it looks for: `adventure`

**P156a** — for `adventure` the engine would bring:
**Obyra's Attendants // Desperate Parry** {4}{U} // {1}{U} — Creature — Faerie Wizard // Instant — Adventure 3/4
> Flying // Target creature gets -4/-0 until end of turn. (Then exile this card. You may cast the creature later from exile.)

**P156b** — for `adventure` the engine would bring:
**Merfolk Secretkeeper // Venture Deeper** {U} // {U} — Creature — Merfolk Wizard // Sorcery — Adventure 0/4
>  // Target player mills four cards. (Then exile this card. You may cast the creature later from exile.)

---

### C157
**Fortune Teller's Talent** {U} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> You may look at the top card of your library any time.
> {3}{U}: Level 2
> As long as you've cast a spell this turn, you may play cards from the top of your library.
> {2}{U}: Level 3
> Spells you cast from anywhere other than your hand cost {2} less to cast.

The engine says it looks for: `spells`, `cast-from-exile`, `top-manipulation`

**P157a** — for `cast-from-exile` the engine would bring:
**Covetous Urge** {U/B}{U/B}{U/B}{U/B} — Sorcery
> Target opponent reveals their hand. You choose a nonland card from that player's graveyard or hand and exile it. You may cast that card for as long as it remains exiled, and you may spend mana as though it were mana of any color to cast that spell.

**P157b** — for `cast-from-exile` the engine would bring:
**Plan the Heist** {2}{U}{U} — Sorcery
> Surveil 3 if you have no cards in hand. Then draw three cards. (To surveil 3, look at the top three cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> Plot {3}{U} (You may pay {3}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P157c** — for `spells` the engine would bring:
**Predict** {1}{U} — Instant
> Choose a card name, then target player mills a card. If a card with the chosen name was milled this way, you draw two cards. Otherwise, you draw a card.

**P157d** — for `spells` the engine would bring:
**Kiss of the Amesha** {4}{W}{U} — Sorcery
> Target player gains 7 life and draws two cards.

**P157e** — for `top-manipulation` the engine would bring:
**Plan the Heist** {2}{U}{U} — Sorcery
> Surveil 3 if you have no cards in hand. Then draw three cards. (To surveil 3, look at the top three cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> Plot {3}{U} (You may pay {3}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P157f** — for `top-manipulation` the engine would bring:
**Lapis Orb of Dragonkind** {2}{U} — Artifact
> {T}: Add {U}. When you spend this mana to cast a Dragon creature spell, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

---

### C158
**Warmaker Gunship** {2}{R} — Artifact — Spacecraft 4/3
> When this Spacecraft enters, it deals damage equal to the number of artifacts you control to target creature an opponent controls.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 6+.)
> 6+ | Flying

The engine says it looks for: `artifacts`

**P158a** — for `artifacts` the engine would bring:
**Ancient Stone Idol** {10} — Artifact Creature — Golem 12/12
> Flash
> This spell costs {1} less to cast for each attacking creature.
> Trample
> When this creature dies, create a 6/12 colorless Construct artifact creature token with trample.

**P158b** — for `artifacts` the engine would bring:
**Mox Amber** {0} — Legendary Artifact
> {T}: Add one mana of any color among legendary creatures and planeswalkers you control.

---

### C159
**Keeper of Secrets** {5}{R} — Creature — Demon 6/4
> First strike, haste
> Symphony of Pain — Whenever you cast a spell from anywhere other than your hand, this creature deals damage equal to that spell's mana value to target opponent.

The engine says it looks for: `cast-from-exile`, `graveyard-ability`

**P159a** — for `cast-from-exile` the engine would bring:
**Magmatic Channeler** {1}{R} — Creature — Human Wizard 1/3
> As long as there are four or more instant and/or sorcery cards in your graveyard, this creature gets +3/+1.
> {T}, Discard a card: Exile the top two cards of your library, then choose one of them. You may play that card this turn.

**P159b** — for `cast-from-exile` the engine would bring:
**Stromkirk Occultist** {2}{R} — Creature — Vampire Horror 3/2
> Trample
> Whenever this creature deals combat damage to a player, exile the top card of your library. Until end of turn, you may play that card.
> Madness {1}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P159c** — for `graveyard-ability` the engine would bring:
**Decaying Time Loop** {3}{R} — Instant
> Discard all the cards in your hand, then draw that many cards.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

**P159d** — for `graveyard-ability` the engine would bring:
**Buried Treasure** {2} — Artifact — Treasure
> {T}, Sacrifice this artifact: Add one mana of any color.
> {5}, Exile this card from your graveyard: Discover 5. Activate only as a sorcery. (Exile cards from the top of your library until you exile a nonland card with mana value 5 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

---

### C160
**Cloudstone Curio** {3} — Artifact
> Whenever a nonartifact permanent you control enters, you may return another permanent you control that shares a permanent type with it to its owner's hand.

The engine says it looks for: `etb`

**P160a** — for `etb` the engine would bring:
**Elderfang Disciple** {1}{B} — Creature — Elf Cleric 1/1
> When this creature enters, each opponent discards a card.

**P160b** — for `etb` the engine would bring:
**Flayed One** {2}{B} — Artifact Creature — Necron 4/1
> Lifelink
> Flesh Flayer — When this creature enters, mill three cards.

---

### C161
**Sadistic Hypnotist** {3}{B}{B} — Creature — Human Minion 2/2
> Sacrifice a creature: Target player discards two cards. Activate only as a sorcery.

The engine says it looks for: `tokens`, `death-trigger`, `death-payoff`

**P161a** — for `death-trigger` the engine would bring:
**Grim Physician** {B} — Creature — Zombie 1/1
> When this creature dies, target creature an opponent controls gets -1/-1 until end of turn.

**P161b** — for `death-trigger` the engine would bring:
**Blightbelly Rat** {1}{B} — Creature — Phyrexian Rat 2/2
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P161c** — for `tokens` the engine would bring:
**Marsh Flitter** {3}{B} — Creature — Faerie Rogue 1/1
> Flying
> When this creature enters, create two 1/1 black Goblin Rogue creature tokens.
> Sacrifice a Goblin: This creature has base power and toughness 3/3 until end of turn.

**P161d** — for `tokens` the engine would bring:
**Vishgraz, the Doomhive** {2}{W}{B}{G} — Legendary Creature — Phyrexian Insect 3/3
> Menace, toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When Vishgraz enters, create three 1/1 colorless Phyrexian Mite artifact creature tokens with toxic 1 and "This token can't block."
> Vishgraz gets +1/+1 for each poison counter your opponents have.

**P161e** — for `death-payoff` the engine would bring:
**Ghoulish Procession** {1}{B} — Enchantment
> Whenever one or more nontoken creatures die, create a 2/2 black Zombie creature token with decayed. This ability triggers only once each turn. (A creature with decayed can't block. When it attacks, sacrifice it at end of combat.)

**P161f** — for `death-payoff` the engine would bring:
**Garna, Bloodfist of Keld** {1}{B}{R}{R} — Legendary Creature — Human Berserker 4/3
> Whenever another creature you control dies, draw a card if it was attacking. Otherwise, Garna deals 1 damage to each opponent.

---

### C162
**Blitzwing, Cruel Tormentor // Blitzwing, Adaptive Assailant** {5}{B} — Legendary Artifact Creature — Robot // Legendary Artifact — Vehicle 6/5
> More Than Meets the Eye {3}{B} (You may cast this card converted for {3}{B}.)
> At the beginning of your end step, target opponent loses life equal to the life that player lost this turn. If no life is lost this way, convert Blitzwing. // Living metal (During your turn, this Vehicle is also a creature.)
> At the beginning of combat on your turn, choose flying or indestructible at random. Blitzwing gains that ability until end of turn.
> Whenever Blitzwing deals combat damage to a player, convert it.

The engine says it looks for: `evasion-granting`

**P162a** — for `evasion-granting` the engine would bring:
**Raven Wings** {2} — Artifact — Equipment
> Equipped creature gets +1/+0, has flying, and is a Bird in addition to its other types.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P162b** — for `evasion-granting` the engine would bring:
**Sleeper's Robe** {U}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature has fear. (It can't be blocked except by artifact creatures and/or black creatures.)
> Whenever enchanted creature deals combat damage to an opponent, you may draw a card.

---

### C163
**Draugr Necromancer** {3}{B} — Snow Creature — Zombie Cleric 4/4
> If a nontoken creature an opponent controls would die, exile that card with an ice counter on it instead.
> You may cast spells from among cards in exile your opponents own with ice counters on them, and you may spend mana from snow sources as though it were mana of any color to cast those spells.

The engine says it looks for: `snow`

**P163a** — for `snow` the engine would bring:
**Chilling Shade** {2}{B} — Snow Creature — Shade 1/1
> Flying
> {S}: This creature gets +1/+1 until end of turn. ({S} can be paid with one mana from a snow source.)

**P163b** — for `snow` the engine would bring:
**Rime Transfusion** {1}{B} — Snow Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+1 and has "{S}: This creature can't be blocked this turn except by snow creatures." ({S} can be paid with one mana from a snow source.)

---

### C164
**Bilbo, Thief in the Night** {1}{U} — Legendary Creature — Halfling Rogue 2/2
> Spells you cast from anywhere other than your hand cost {1} less to cast.
> Whenever Bilbo attacks, you may cast an artifact, instant, or sorcery spell from your graveyard. If an instant or sorcery spell cast this way would be put into your graveyard, exile it instead.

The engine says it looks for: `spells`, `cast-from-exile`, `artifacts`, `mill`

**P164a** — for `cast-from-exile` the engine would bring:
**Aeon Chronicler** {3}{U}{U} — Creature — Avatar */*
> Aeon Chronicler's power and toughness are each equal to the number of cards in your hand.
> Suspend X—{X}{3}{U}. X can't be 0.
> Whenever a time counter is removed from this card while it's exiled, draw a card.

**P164b** — for `cast-from-exile` the engine would bring:
**Frost Fair Lure Fish** {5}{U}{R} — Creature — Fish 7/7
> When this creature enters, create two 1/1 blue Fish creature tokens and create two tapped Treasure tokens.
> Fish you control have haste and can't be blocked by Humans.
> Foretell {3}{U}{R}

**P164c** — for `spells` the engine would bring:
**Tyrant's Scorn** {U}{B} — Instant
> Choose one —
> • Destroy target creature with mana value 3 or less.
> • Return target creature to its owner's hand.

**P164d** — for `spells` the engine would bring:
**Temporal Fissure** {4}{U} — Sorcery
> Return target permanent to its owner's hand.
> Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

**P164e** — for `mill` the engine would bring:
**Pieces of the Puzzle** {2}{U} — Sorcery
> Reveal the top five cards of your library. Put up to two instant and/or sorcery cards from among them into your hand and the rest into your graveyard.

**P164f** — for `mill` the engine would bring:
**Inverted Iceberg // Iceberg Titan** {1}{U} — Artifact // Artifact Creature — Golem
> When this artifact enters, mill a card, then draw a card. (To mill a card, put the top card of your library into your graveyard.)
> Craft with artifact {4}{U}{U} ({4}{U}{U}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Whenever this creature attacks, you may tap or untap target artifact or creature.

---

### C165
**Primordial Mist** {4}{U} — Enchantment
> At the beginning of your end step, you may manifest the top card of your library. (Put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)
> Exile a face-down permanent you control face up: You may play that card this turn. (You still pay its costs. Timing rules still apply.)

The engine says it looks for: `morph`

**P165a** — for `morph` the engine would bring:
**Riptide Survivor** {2}{U} — Creature — Human Wizard 2/1
> Morph {1}{U}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
> When this creature is turned face up, discard two cards, then draw three cards.

**P165b** — for `morph` the engine would bring:
**Mistfire Weaver** {3}{U} — Creature — Djinn Wizard 3/1
> Flying
> Morph {2}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
> When this creature is turned face up, target creature you control gains hexproof until end of turn.

---

### C166
**Summoning Materia** {2}{G} — Artifact — Equipment
> You may look at the top card of your library any time.
> As long as this Equipment is attached to a creature, you may cast creature spells from the top of your library.
> Equipped creature gets +2/+2 and has vigilance and "{T}: Add {G}."
> Equip {2}

The engine says it looks for: `top-manipulation`

**P166a** — for `top-manipulation` the engine would bring:
**Yenna, Redtooth Regent** {2}{G}{W} — Legendary Creature — Elf Noble 4/4
> {2}, {T}: Choose target enchantment you control that doesn't have the same name as another permanent you control. Create a token that's a copy of it, except it isn't legendary. If the token is an Aura, untap Yenna, then scry 2. Activate only as a sorcery.

**P166b** — for `top-manipulation` the engine would bring:
**Path to the Festival** {2}{G} — Sorcery
> Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle. Then if there are three or more basic land types among lands you control, scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> Flashback {4}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C167
**Hellkite Charger** {4}{R}{R} — Creature — Dragon 5/5
> Flying, haste
> Whenever this creature attacks, you may pay {5}{R}{R}. If you do, untap all attacking creatures and after this phase, there is an additional combat phase.

The engine says it looks for: `attack-trigger`

**P167a** — for `attack-trigger` the engine would bring:
**Wojek Bodyguard** {2}{R} — Creature — Human Soldier 3/3
> Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
> This creature can't attack or block alone.

**P167b** — for `attack-trigger` the engine would bring:
**Bane of Bala Ged** {7} — Creature — Eldrazi 7/5
> Whenever this creature attacks, defending player exiles two permanents they control.

---

### C168
**Doctor Strange, Surgeon** {4}{W} — Legendary Creature — Human Doctor Hero 2/5
> Lifelink
> If you would gain life, you gain twice that much life instead.
> At the beginning of each combat, if you have at least 10 life more than your starting life total, creatures you control get +2/+2 and gain vigilance until end of turn.

The engine says it looks for: `lifegain`

**P168a** — for `lifegain` the engine would bring:
**Bontu's Monument** {3} — Legendary Artifact
> Black creature spells you cast cost {1} less to cast.
> Whenever you cast a creature spell, each opponent loses 1 life and you gain 1 life.

**P168b** — for `lifegain` the engine would bring:
**Bishop's Soldier** {1}{W} — Creature — Vampire Soldier 2/2
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)

---

### C169
**Nevinyrral, Urborg Tyrant** {3}{W}{U}{B} — Legendary Creature — Zombie Wizard 3/6
> Hexproof from artifacts, creatures, and enchantments
> When Nevinyrral enters, create a tapped 2/2 black Zombie creature token for each creature that died this turn.
> When Nevinyrral dies, you may pay {1}. When you do, destroy all artifacts, creatures, and enchantments.

The engine says it looks for: `sac-outlet`, `fixing`

**P169a** — for `fixing` the engine would bring:
**Talisman of Curiosity** {2} — Artifact
> {T}: Add {C}.
> {T}: Add {G} or {U}. This artifact deals 1 damage to you.

**P169b** — for `fixing` the engine would bring:
**Treasure Dredger** {1}{B} — Creature — Human Rogue 2/2
> {1}, {T}, Pay 1 life: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P169c** — for `sac-outlet` the engine would bring:
**Bloodflow Connoisseur** {2}{B} — Creature — Vampire 1/1
> Sacrifice a creature: Put a +1/+1 counter on this creature.

**P169d** — for `sac-outlet` the engine would bring:
**Vito's Inquisitor** {3}{B} — Creature — Vampire Knight 3/3
> {B}, Sacrifice another creature or artifact: Put a +1/+1 counter on this creature. It gains menace until end of turn.

---

### C170
**Skyclave Shadowcat** {3}{B} — Creature — Cat Horror 3/3
> {1}{B}, Sacrifice another creature: Put a +1/+1 counter on this creature.
> Whenever a creature you control with a +1/+1 counter on it dies, draw a card.

The engine says it looks for: `tokens`, `counters`, `death-trigger`, `death-payoff`

**P170a** — for `death-payoff` the engine would bring:
**Kels, Fight Fixer** {2}{B}{B} — Legendary Creature — Azra Warlock 4/3
> Menace
> Whenever you sacrifice a creature, you may pay {U/B}. If you do, draw a card. ({U/B} can be paid with either {U} or {B}.)
> {1}, Sacrifice a creature: Kels gains indestructible until end of turn.

**P170b** — for `death-payoff` the engine would bring:
**Syr Konrad, the Grim** {3}{B}{B} — Legendary Creature — Human Knight 5/4
> Whenever another creature dies, or a creature card is put into a graveyard from anywhere other than the battlefield, or a creature card leaves your graveyard, Syr Konrad deals 1 damage to each opponent.
> {1}{B}: Each player mills a card. (They each put the top card of their library into their graveyard.)

**P170c** — for `death-trigger` the engine would bring:
**Evernight Shade** {3}{B} — Creature — Shade 1/1
> {B}: This creature gets +1/+1 until end of turn.
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

**P170d** — for `death-trigger` the engine would bring:
**Spiteful Squad** {2}{W}{B} — Creature — Human Warlock 0/0
> Deathtouch
> This creature enters with two +1/+1 counters on it.
> When this creature dies, put its counters on target creature you control.

**P170e** — for `tokens` the engine would bring:
**Inquisitive Puppet** {1} — Artifact Creature — Construct 0/2
> When this creature enters, scry 1.
> Exile this creature: Create a 1/1 white Human creature token.

**P170f** — for `tokens` the engine would bring:
**Westvale Abbey // Ormendahl, Profane Prince**  — Land // Legendary Creature — Demon
> {T}: Add {C}.
> {5}, {T}, Pay 1 life: Create a 1/1 white and black Human Cleric creature token.
> {5}, {T}, Sacrifice five creatures: Transform this land, then untap it. // Flying, lifelink, indestructible, haste
