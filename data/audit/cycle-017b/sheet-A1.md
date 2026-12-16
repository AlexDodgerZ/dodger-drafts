# Pairing audit cycle-017b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-017b/A1.txt.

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

### C021
**Winter's Rest** {1}{U} — Snow Enchantment — Aura
> Enchant creature
> When this Aura enters, tap enchanted creature.
> As long as you control another snow permanent, enchanted creature doesn't untap during its controller's untap step.

The engine says it looks for: `snow`, `has:permanent+snow`

**P021a** — for `snow` the engine would bring:
**Isu the Abominable** {3}{U}{U} — Legendary Snow Creature — Yeti 5/5
> You may look at the top card of your library any time.
> You may play snow lands and cast snow spells from the top of your library.
> Whenever another snow permanent you control enters, you may pay {G}, {W}, or {U}. If you do, put a +1/+1 counter on Isu.

**P021b** — for `snow` the engine would bring:
**Ascendant Spirit** {U} — Snow Creature — Spirit 1/1
> {S}{S}: This creature becomes a Spirit Warrior with base power and toughness 2/3.
> {S}{S}{S}: If this creature is a Warrior, put a flying counter on it and it becomes a Spirit Warrior Angel with base power and toughness 4/4.
> {S}{S}{S}{S}: If this creature is an Angel, put two +1/+1 counters on it and it gains "Whenever this creature deals combat damage to a player, draw a card."

**P021c** — for `has:permanent+snow` the engine would bring:
**Arcum's Astrolabe** {S} — Snow Artifact
> ({S} can be paid with one mana from a snow source.)
> When this artifact enters, draw a card.
> {1}, {T}: Add one mana of any color.

**P021d** — for `has:permanent+snow` the engine would bring:
**Pilfering Hawk** {1}{U} — Snow Creature — Bird 1/2
> Flying
> {S}, {T}: Draw a card, then discard a card. ({S} can be paid with one mana from a snow source.)

---

### C022
**Arms Dealer** {2}{R} — Creature — Goblin Rogue 1/1
> {1}{R}, Sacrifice a Goblin: This creature deals 4 damage to target creature.

The engine says it looks for: `tribe-goblin`, `has:goblin|goblin_token+sacrifice`, `death-payoff`

**P022a** — for `tribe-goblin` the engine would bring:
**Goblin War Buggy** {1}{R} — Creature — Goblin 2/2
> Haste
> Echo {1}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)

**P022b** — for `tribe-goblin` the engine would bring:
**Mogg Fanatic** {R} — Creature — Goblin 1/1
> Sacrifice this creature: It deals 1 damage to any target.

**P022c** — for `has:goblin|goblin_token+sacrifice` the engine would bring:
**Akki Ember-Keeper** {1}{R} — Enchantment Creature — Goblin Warrior 2/1
> Whenever a nontoken modified creature you control dies, create a 1/1 colorless Spirit creature token. (Equipment, Auras you control, and counters are modifications.)

**P022d** — for `has:goblin|goblin_token+sacrifice` the engine would bring:
**Goblin-town Flunkies** {1}{R} — Creature — Goblin Soldier 1/1
> Haste
> When this creature enters, amass Goblins 1. (Put a +1/+1 counter on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

**P022e** — for `death-payoff` the engine would bring:
**Judith, the Scourge Diva** {1}{B}{R} — Legendary Creature — Human Shaman 2/2
> Other creatures you control get +1/+0.
> Whenever a nontoken creature you control dies, Judith deals 1 damage to any target.

**P022f** — for `death-payoff` the engine would bring:
**Gowron, Eager for Battle** {2}{B}{R} — Legendary Creature — Klingon Warrior 3/3
> Whenever another creature dies, put a +1/+1 counter on Gowron.
> Sacrifice another creature: Gowron gains trample until end of turn. If you sacrificed a Klingon this way, you draw a card and lose 1 life.

---

### C023
**Time Wipe** {2}{W}{W}{U} — Sorcery
> Return a creature you control to its owner's hand, then destroy all creatures.

The engine says it looks for: `etb`, `fixing`

**P023a** — for `etb` the engine would bring:
**Cyclops Superconductor** {1}{U}{R} — Creature — Cyclops Wizard 2/2
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> When this creature enters, you get {E}{E}{E} (three energy counters).
> When this creature dies, you may pay {E}{E}{E}. When you do, this creature deals damage equal to its power to any target.

**P023b** — for `etb` the engine would bring:
**Sanguine Glorifier** {3}{W} — Creature — Vampire Cleric 3/3
> When this creature enters, put a +1/+1 counter on another target Vampire you control.

**P023c** — for `fixing` the engine would bring:
**Skyclave Relic** {3} — Artifact
> Kicker {3}
> Indestructible
> When this artifact enters, if it was kicked, create two tapped tokens that are copies of this artifact.
> {T}: Add one mana of any color.

**P023d** — for `fixing` the engine would bring:
**Mimic** {2} — Artifact — Treasure
> {T}, Sacrifice this artifact: Add one mana of any color.
> {2}: This artifact becomes a Shapeshifter artifact creature with base power and toughness 3/3 until end of turn.

---

### C024
**Demon Wall** {1}{B} — Artifact Creature — Demon Wall 3/3
> Defender
> Menace (This creature can't be blocked except by two or more creatures.)
> As long as this creature has a counter on it, it can attack as though it didn't have defender.
> {5}{B}: Put two +1/+1 counters on this creature.

The engine says it looks for: `counter-giver`, `proliferate`

**P024a** — for `counter-giver` the engine would bring:
**Aron, Benalia's Ruin** {W}{W}{B} — Legendary Creature — Phyrexian Human 3/3
> Menace (This creature can't be blocked except by two or more creatures.)
> {W}{B}, {T}, Sacrifice another creature: Put a +1/+1 counter on each creature you control.

**P024b** — for `counter-giver` the engine would bring:
**Voidwing Hybrid** {U}{B} — Creature — Phyrexian Bat 2/1
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When you proliferate, return this card from your graveyard to your hand.

**P024c** — for `proliferate` the engine would bring:
**Vat Emergence** {4}{B} — Sorcery
> Put target creature card from a graveyard onto the battlefield under your control. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P024d** — for `proliferate` the engine would bring:
**Dramatist's Puppet** {4} — Artifact Creature — Construct 2/4
> When this creature enters, for each kind of counter on target permanent, put another counter of that kind on it or remove one from it.

---

### C025
**Fanatical Offering** {1}{B} — Instant
> As an additional cost to cast this spell, sacrifice an artifact or creature.
> Draw two cards and create a Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")

The engine says it looks for: `tokens`, `death-trigger`, `has:card+treasure|food|clues`, `death-payoff`, `artifact-tokens`

**P025a** — for `has:card+treasure|food|clues` the engine would bring:
**Hot Dog Cart** {3} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {T}: Add one mana of any color.

**P025b** — for `has:card+treasure|food|clues` the engine would bring:
**Orcrist, Goblin-cleaver** {3} — Legendary Artifact — Equipment
> Equipped creature gets +2/+2 and has trample.
> Whenever equipped creature deals combat damage to a player, choose a creature type. Create a Treasure token for each creature you control of that type.
> Equip {3}

**P025c** — for `death-payoff` the engine would bring:
**Vindictive Vampire** {3}{B} — Creature — Vampire 2/3
> Whenever another creature you control dies, this creature deals 1 damage to each opponent and you gain 1 life.

**P025d** — for `death-payoff` the engine would bring:
**Juri, Master of the Revue** {B}{R} — Legendary Creature — Human Shaman 1/1
> Whenever you sacrifice a permanent, put a +1/+1 counter on Juri.
> When Juri dies, it deals damage equal to its power to any target.

**P025e** — for `tokens` the engine would bring:
**Daretti, Ingenious Iconoclast** {1}{B}{R} — Legendary Planeswalker — Daretti
> +1: Create a 1/1 colorless Construct artifact creature token with defender.
> −1: You may sacrifice an artifact. If you do, destroy target artifact or creature.
> −6: Choose target artifact card in a graveyard or artifact on the battlefield. Create three tokens that are copies of it.

**P025f** — for `tokens` the engine would bring:
**Zombie Infestation** {1}{B} — Enchantment
> Discard two cards: Create a 2/2 black Zombie creature token.

---

### C026
**Slickshot Show-Off** {1}{R} — Creature — Bird Wizard 1/2
> Flying, haste
> Whenever you cast a noncreature spell, this creature gets +2/+0 until end of turn.
> Plot {1}{R} (You may pay {1}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `noncreature`, `plot`

**P026a** — for `plot` the engine would bring:
**Longhorn Sharpshooter** {2}{R} — Creature — Minotaur Rogue 3/3
> Reach
> When this card becomes plotted, it deals 2 damage to any target.
> Plot {3}{R} (You may pay {3}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P026b** — for `plot` the engine would bring:
**Brimstone Roundup** {1}{R} — Enchantment
> Whenever you cast your second spell each turn, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."
> Plot {2}{R} (You may pay {2}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P026c** — for `noncreature` the engine would bring:
**Gruul Charm** {R}{G} — Instant
> Choose one —
> • Creatures without flying can't block this turn.
> • Gain control of all permanents you own.
> • Gruul Charm deals 3 damage to each creature with flying.

**P026d** — for `noncreature` the engine would bring:
**Clout of the Dominus** {U/R} — Enchantment — Aura
> Enchant creature
> As long as enchanted creature is blue, it gets +1/+1 and has shroud. (It can't be the target of spells or abilities.)
> As long as enchanted creature is red, it gets +1/+1 and has haste.

---

### C027
**Overclocked Electromancer** {2}{R} — Creature — Lizard Wizard 2/2
> At the beginning of combat on your turn, you may pay {E}{E}{E}. If you do, put a +1/+1 counter on this creature.
> Whenever this creature attacks, double its power until end of turn.
> Whenever this creature deals combat damage to a creature, if that creature was dealt excess damage this turn, you get X {E}, where X is that excess damage.

The engine says it looks for: `energy`

**P027a** — for `energy` the engine would bring:
**Unstable Amulet** {1}{R} — Artifact
> When this artifact enters, you get {E}{E} (two energy counters).
> Whenever you cast a spell from anywhere other than your hand, this artifact deals 1 damage to each opponent.
> {T}, Pay {E}{E}: Exile the top card of your library. You may play it until you exile another card with this artifact.

**P027b** — for `energy` the engine would bring:
**Thriving Grubs** {1}{R} — Creature — Gremlin 2/1
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, put a +1/+1 counter on it.

---

### C028
**Diplomacy of the Wastes** {2}{B} — Sorcery
> Target opponent reveals their hand. You choose a nonland card from it. That player discards that card. If you control a Warrior, that player loses 2 life.

The engine says it looks for: `tribe-warrior`

**P028a** — for `tribe-warrior` the engine would bring:
**Barkform Harvester** {3} — Artifact Creature — Shapeshifter 2/3
> Changeling (This card is every creature type.)
> Reach
> {2}: Put target card from your graveyard on the bottom of your library.

**P028b** — for `tribe-warrior` the engine would bring:
**Voidforged Titan** {4}{B} — Artifact Creature — Robot Warrior 5/4
> Void — At the beginning of your end step, if a nonland permanent left the battlefield this turn or a spell was warped this turn, you draw a card and lose 1 life.

---

### C029
**Aven Wind Guide** {2}{W}{U} — Creature — Bird Warrior 2/3
> Flying, vigilance
> Creature tokens you control have flying and vigilance.
> Embalm {4}{W}{U} ({4}{W}{U}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a white Zombie Bird Warrior with no mana cost. Embalm only as a sorcery.)

The engine says it looks for: `tokens`, `discard`, `mill`

**P029a** — for `mill` the engine would bring:
**Inverted Iceberg // Iceberg Titan** {1}{U} — Artifact // Artifact Creature — Golem
> When this artifact enters, mill a card, then draw a card. (To mill a card, put the top card of your library into your graveyard.)
> Craft with artifact {4}{U}{U} ({4}{U}{U}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Whenever this creature attacks, you may tap or untap target artifact or creature.

**P029b** — for `mill` the engine would bring:
**Drowned Secrets** {1}{U} — Enchantment
> Whenever you cast a blue spell, target player mills two cards.

**P029c** — for `tokens` the engine would bring:
**Battle Screech** {2}{W}{W} — Sorcery
> Create two 1/1 white Bird creature tokens with flying.
> Flashback—Tap three untapped white creatures you control. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P029d** — for `tokens` the engine would bring:
**Muse's Encouragement** {4}{U} — Instant
> Create a 3/3 blue and red Elemental creature token with flying.
> Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P029e** — for `discard` the engine would bring:
**Magus of the Bazaar** {1}{U} — Creature — Human Wizard 0/1
> {T}: Draw two cards, then discard three cards.

**P029f** — for `discard` the engine would bring:
**Civilized Scholar // Homicidal Brute** {2}{U} — Creature — Human Advisor // Creature — Human Mutant 0/1
> {T}: Draw a card, then discard a card. If a creature card is discarded this way, untap this creature, then transform it. // At the beginning of your end step, if this creature didn't attack this turn, tap this creature, then transform it.

---

### C030
**Lt. Cmdr. Geordi La Forge** {2}{U} — Legendary Creature — Human Artificer 3/2
> If you would put one or more charge counters on an artifact you control, put twice that many charge counters on that artifact instead.

The engine says it looks for: `charge-counters`, `proliferate`

**P030a** — for `charge-counters` the engine would bring:
**Lux Cannon** {4} — Artifact
> {T}: Put a charge counter on this artifact.
> {T}, Remove three charge counters from this artifact: Destroy target permanent.

**P030b** — for `charge-counters` the engine would bring:
**Chimeric Egg** {3} — Artifact
> Whenever an opponent casts a nonartifact spell, put a charge counter on this artifact.
> Remove three charge counters from this artifact: This artifact becomes a 6/6 Construct artifact creature with trample until end of turn.

**P030c** — for `proliferate` the engine would bring:
**Guildpact Informant** {2}{U} — Creature — Faerie Rogue 1/1
> Flying
> Whenever this creature deals combat damage to a player or planeswalker, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P030d** — for `proliferate` the engine would bring:
**Recon Craft Theta** {4} — Artifact — Vehicle 4/4
> Flying
> When this Vehicle enters, create a 0/0 blue Alien creature token. Put a +1/+1 counter on it.
> Whenever this Vehicle attacks, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Crew 2

---

### C031
**Battalion Foot Soldier** {2}{W} — Creature — Human Soldier 2/2
> When this creature enters, you may search your library for any number of cards named Battalion Foot Soldier, reveal them, put them into your hand, then shuffle.

The engine says it looks for: `card:Battalion_Foot_Soldier`

(no card in the pool supplies `card:Battalion_Foot_Soldier`)

---

### C032
**Rubblebelt Maverick** {G} — Creature — Human Detective 1/1
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> {G}, Exile this card from your graveyard: Put a +1/+1 counter on target creature. Activate only as a sorcery.

The engine says it looks for: `mill`, `discard`, `graveyard-ability`

**P032a** — for `discard` the engine would bring:
**Adventurer's Airship** {3} — Artifact — Vehicle 3/2
> Flying
> Whenever this Vehicle attacks, draw a card, then discard a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P032b** — for `discard` the engine would bring:
**Bramble Familiar // Fetch Quest** {1}{G} // {5}{G}{G} — Creature — Elemental Raccoon // Sorcery — Adventure 2/2
> {T}: Add {G}.
> {1}{G}, {T}, Discard a card: Return this creature to its owner's hand. // Mill seven cards. Then put a creature, enchantment, or land card from among the milled cards onto the battlefield.

**P032c** — for `mill` the engine would bring:
**Patient Naturalist** {2}{G} — Creature — Human Scout 2/3
> When this creature enters, mill three cards. Put a land card from among the milled cards into your hand. If you can't, create a Treasure token. (To mill three cards, put the top three cards of your library into your graveyard.)

**P032d** — for `mill` the engine would bring:
**Crawling Infestation** {2}{G} — Enchantment
> At the beginning of your upkeep, you may mill two cards. (You may put the top two cards of your library into your graveyard.)
> Whenever one or more creature cards are put into your graveyard from anywhere during your turn, create a 1/1 green Insect creature token. This ability triggers only once each turn.

**P032e** — for `graveyard-ability` the engine would bring:
**Fanatic of Rhonas** {1}{G} — Creature — Snake Druid 1/4
> {T}: Add {G}.
> Ferocious — {T}: Add {G}{G}{G}{G}. Activate only if you control a creature with power 4 or greater.
> Eternalize {2}{G}{G} ({2}{G}{G}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Snake Druid with no mana cost. Eternalize only as a sorcery.)

**P032f** — for `graveyard-ability` the engine would bring:
**Elephant Ambush** {2}{G}{G} — Instant
> Create a 3/3 green Elephant creature token.
> Flashback {6}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C033
**Cordial Vampire** {B}{B} — Creature — Vampire 1/1
> Whenever this creature or another creature dies, put a +1/+1 counter on each Vampire you control.

The engine says it looks for: `tribe-vampire`

**P033a** — for `tribe-vampire` the engine would bring:
**Malakir Blood-Priest** {1}{B} — Creature — Vampire Cleric 2/1
> When this creature enters, each opponent loses X life and you gain X life, where X is the number of creatures in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

**P033b** — for `tribe-vampire` the engine would bring:
**Wedding Security** {3}{B}{B} — Creature — Vampire Soldier 4/4
> Whenever this creature attacks, you may sacrifice a Blood token. If you do, put a +1/+1 counter on this creature and draw a card.

---

### C034
**Vizier of Tumbling Sands** {2}{U} — Creature — Human Cleric 1/3
> {T}: Untap another target permanent.
> Cycling {1}{U} ({1}{U}, Discard this card: Draw a card.)
> When you cycle this card, untap target permanent.

The engine says it looks for: `tap-ability`

**P034a** — for `tap-ability` the engine would bring:
**Courtly Provocateur** {2}{U} — Creature — Human Wizard 1/1
> {T}: Target creature attacks this turn if able.
> {T}: Target creature blocks this turn if able.

**P034b** — for `tap-ability` the engine would bring:
**Spellkeeper Weird** {2}{U} — Creature — Weird 1/4
> {2}, {T}, Sacrifice this creature: Return target instant or sorcery card from your graveyard to your hand.

---

### C035
**Outcaster Trailblazer** {2}{G} — Creature — Human Druid 4/2
> When this creature enters, add one mana of any color.
> Whenever another creature you control with power 4 or greater enters, draw a card.
> Plot {2}{G} (You may pay {2}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `plot`

**P035a** — for `plot` the engine would bring:
**Rise of the Varmints** {3}{G} — Sorcery
> Create X 2/1 green Varmint creature tokens, where X is the number of creature cards in your graveyard.
> Plot {2}{G} (You may pay {2}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P035b** — for `plot` the engine would bring:
**Freestrider Commando** {2}{G} — Creature — Centaur Mercenary 3/3
> This creature enters with two +1/+1 counters on it if it wasn't cast or no mana was spent to cast it.
> Plot {3}{G} (You may pay {3}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

---

### C036
**Deadeye Quartermaster** {3}{U} — Creature — Human Pirate 2/2
> When this creature enters, you may search your library for an Equipment or Vehicle card, reveal it, put it into your hand, then shuffle.

The engine says it looks for: `equipment`, `vehicles`

**P036a** — for `vehicles` the engine would bring:
**Ovalchase Dragster** {4} — Artifact — Vehicle 6/1
> Trample, haste
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P036b** — for `vehicles` the engine would bring:
**Bespoke Battlewagon** {3}{U} — Artifact — Vehicle 5/6
> {T}: You get {E}{E} (two energy counters).
> {T}, Pay {E}{E}: Tap target creature.
> {T}, Pay {E}{E}{E}: Draw a card.
> Pay {E}{E}{E}{E}: This Vehicle becomes an artifact creature until end of turn.
> Crew 4

**P036c** — for `equipment` the engine would bring:
**Hero's Heirloom** {2} — Artifact — Equipment
> Equipped creature gets +2/+1.
> As long as equipped creature is legendary, it has trample and haste.
> Equip {2}

**P036d** — for `equipment` the engine would bring:
**Infiltration Lens** {1} — Artifact — Equipment
> Whenever equipped creature becomes blocked by a creature, you may draw two cards.
> Equip {1}

---

### C037
**Eyetwitch** {B} — Creature — Eye Bat 1/1
> Flying
> When this creature dies, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

The engine says it looks for: `sac-outlet`, `lessons`

**P037a** — for `lessons` the engine would bring:
**Azula Always Lies** {1}{B} — Instant — Lesson
> Choose one or both —
> • Target creature gets -1/-1 until end of turn.
> • Put a +1/+1 counter on target creature.

**P037b** — for `lessons` the engine would bring:
**Dai Li Indoctrination** {1}{B} — Sorcery — Lesson
> Choose one —
> • Target opponent reveals their hand. You choose a nonland permanent card from it. That player discards that card.
> • Earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

**P037c** — for `sac-outlet` the engine would bring:
**Severed Strands** {1}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> You gain life equal to the sacrificed creature's toughness. Destroy target creature an opponent controls.

**P037d** — for `sac-outlet` the engine would bring:
**Gibbering Barricade** {2}{B} — Creature — Nightmare Wall 2/4
> Defender
> {2}{B}, Sacrifice a creature: You gain 1 life and draw a card.

---

### C038
**Invasion of Pyrulea // Gargantuan Slabhorn** {G}{U} — Battle — Siege // Creature — Beast
> (As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
> When this Siege enters, scry 3, then reveal the top card of your library. If it's a land or double-faced card, draw a card. // Trample, ward {2}
> Other transformed permanents you control have trample and ward {2}.

The engine says it looks for: `transform`

**P038a** — for `transform` the engine would bring:
**Serah Farron // Crystallized Serah** {1}{G}{W} — Legendary Creature — Human Citizen // Legendary Artifact 2/2
> The first legendary creature spell you cast each turn costs {2} less to cast.
> At the beginning of combat on your turn, if you control two or more other legendary creatures, you may transform Serah Farron. // The first legendary creature spell you cast each turn costs {2} less to cast.
> Legendary creatures you control get +2/+2.

**P038b** — for `transform` the engine would bring:
**Brine Comber // Brinebound Gift** {1}{W}{U} — Creature — Spirit // Enchantment — Aura 1/1
> Whenever this creature enters or becomes the target of an Aura spell, create a 1/1 white Spirit creature token with flying.
> Disturb {W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Whenever this Aura enters or enchanted creature becomes the target of an Aura spell, create a 1/1 white Spirit creature token with flying.
> If this Aura would be put into a graveyard from anywhere, exile it instead.

---

### C039
**Abandon Attachments** {1}{U/R} — Instant — Lesson
> You may discard a card. If you do, draw two cards.

The engine says it looks for: `graveyard-ability`

**P039a** — for `graveyard-ability` the engine would bring:
**Solstice Revelations** {2}{R} — Instant — Lesson
> Exile cards from the top of your library until you exile a nonland card. You may cast that card without paying its mana cost if the spell's mana value is less than the number of Mountains you control. If you don't cast that card this way, put it into your hand.
> Flashback {6}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P039b** — for `graveyard-ability` the engine would bring:
**Heart-Piercer Manticore** {2}{R}{R} — Creature — Manticore 4/3
> When this creature enters, you may sacrifice another creature. When you do, this creature deals damage equal to that creature's power to any target.
> Embalm {5}{R} ({5}{R}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a white Zombie Manticore with no mana cost. Embalm only as a sorcery.)

---

### C040
**Mystic Forge** {4} — Artifact
> You may look at the top card of your library any time.
> You may cast artifact spells and colorless spells from the top of your library.
> {T}, Pay 1 life: Exile the top card of your library.

The engine says it looks for: `artifacts`, `top-manipulation`

**P040a** — for `artifacts` the engine would bring:
**Iron Lad, Diverging Destiny** {2}{U} — Legendary Artifact Creature — Human Hero 2/2
> Flying, vigilance
> You may look at the top card of your library any time.
> {T}: Reveal the top card of your library. If it's an artifact card, draw a card.

**P040b** — for `artifacts` the engine would bring:
**Oasis Gardener** {3} — Artifact Creature — Scarecrow 2/2
> When this creature enters, you gain 2 life.
> {T}: Add one mana of any color.

**P040c** — for `top-manipulation` the engine would bring:
**Valkyrie Aerial Unit** {5}{U}{U} — Artifact Creature — Construct 5/4
> Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
> Flying
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P040d** — for `top-manipulation` the engine would bring:
**Nefarious Imp** {2}{B} — Creature — Imp 2/1
> Flying
> Whenever one or more permanents you control leave the battlefield, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

---

### C041
**Aang, A Lot to Learn** {2}{G/W} — Legendary Creature — Human Avatar Ally 3/2
> Aang has vigilance as long as there's a Lesson card in your graveyard.
> Whenever another creature you control dies, put a +1/+1 counter on Aang.

The engine says it looks for: `sac-outlet`, `tokens`, `lessons`

**P041a** — for `lessons` the engine would bring:
**Airbending Lesson** {2}{W} — Instant — Lesson
> Airbend target nonland permanent. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)
> Draw a card.

**P041b** — for `lessons` the engine would bring:
**Aang's Journey** {2} — Sorcery — Lesson
> Kicker {2} (You may pay an additional {2} as you cast this spell.)
> Search your library for a basic land card. If this spell was kicked, instead search your library for a basic land card and a Shrine card. Reveal those cards, put them into your hand, then shuffle.
> You gain 2 life.

**P041c** — for `sac-outlet` the engine would bring:
**Helm of Possession** {4} — Artifact
> You may choose not to untap this artifact during your untap step.
> {2}, {T}, Sacrifice a creature: Gain control of target creature for as long as you control this artifact and this artifact remains tapped.

**P041d** — for `sac-outlet` the engine would bring:
**Elvish Skysweeper** {G} — Creature — Elf Warrior 1/1
> {4}{G}, Sacrifice a creature: Destroy target creature with flying.

**P041e** — for `tokens` the engine would bring:
**The Swarmweaver** {2}{B}{G} — Legendary Artifact Creature — Scarecrow 2/3
> When The Swarmweaver enters, create two 1/1 black and green Insect creature tokens with flying.
> Delirium — As long as there are four or more card types among cards in your graveyard, Insects and Spiders you control get +1/+1 and have deathtouch.

**P041f** — for `tokens` the engine would bring:
**Myr Sire** {2} — Artifact Creature — Phyrexian Myr 1/1
> When this creature dies, create a 1/1 colorless Phyrexian Myr artifact creature token.

---

### C042
**Mouth // Feed** {2}{G} // {3}{G} — Sorcery // Sorcery
> Create a 3/3 green Hippo creature token. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
> Draw a card for each creature you control with power 3 or greater.

The engine says it looks for: `discard`, `mill`, `has:creature+pow>=3`

**P042a** — for `mill` the engine would bring:
**Kraven's Last Hunt** {3}{G} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Mill five cards. When you do, this Saga deals damage equal to the greatest power among creature cards in your graveyard to target creature.
> II — Target creature you control gets +2/+2 until end of turn.
> III — Return target creature card from your graveyard to your hand.

**P042b** — for `mill` the engine would bring:
**Gurmag Nightwatch** {2/B}{2/G}{2/U} — Creature — Human Ranger 3/3
> When this creature enters, look at the top three cards of your library. You may put one of those cards back on top of your library. Put the rest into your graveyard.

**P042c** — for `has:creature+pow>=3` the engine would bring:
**Ashroot Animist** {2}{R}{G} — Creature — Lizard Druid 4/4
> Trample
> Whenever this creature attacks, another target creature you control gains trample and gets +X/+X until end of turn, where X is this creature's power.

**P042d** — for `has:creature+pow>=3` the engine would bring:
**Prophet of the Peak** {6} — Artifact Creature — Cat 5/5
> When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

**P042e** — for `discard` the engine would bring:
**Network Terminal** {3} — Artifact
> {T}: Add one mana of any color.
> {1}, {T}, Tap another untapped artifact you control: Draw a card, then discard a card.

**P042f** — for `discard` the engine would bring:
**Rushwood Herbalist** {2}{G} — Creature — Human Spellshaper 2/2
> {G}, {T}, Discard a card: Regenerate target creature.

---

### C043
**Covetous Castaway // Ghostly Castigator** {1}{U} — Creature — Human // Creature — Spirit 1/3
> When this creature dies, mill three cards. (Put the top three cards of your library into your graveyard.)
> Disturb {3}{U}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying
> When this creature enters, you may shuffle up to three target cards from your graveyard into your library.
> If Ghostly Castigator would be put into a graveyard from anywhere, exile it instead.

The engine says it looks for: `sac-outlet`, `discard`, `mill`

**P043a** — for `sac-outlet` the engine would bring:
**Culling Dais** {2} — Artifact
> {T}, Sacrifice a creature: Put a charge counter on this artifact.
> {1}, Sacrifice this artifact: Draw a card for each charge counter on this artifact.

**P043b** — for `sac-outlet` the engine would bring:
**Drowned Rusalka** {U} — Creature — Spirit 1/1
> {U}, Sacrifice a creature: Discard a card, then draw a card.

**P043c** — for `mill` the engine would bring:
**Seer of the Last Tomorrow** {2}{U} — Creature — Snake Cleric 1/4
> {U}, {T}, Discard a card: Target player mills three cards.

**P043d** — for `mill` the engine would bring:
**Paradox Shaper // Omit Variables** {1}{U/B} // {U/B} — Creature — Octopus Wizard // Sorcery 1/3
> At the beginning of your upkeep, if this creature isn't prepared, it becomes prepared.
> {2}: Put target card from your graveyard on the bottom of your library. // Mill three cards. (Put the top three cards of your library into your graveyard.)

**P043e** — for `discard` the engine would bring:
**Qiqirn Merchant** {2}{U} — Creature — Beast Citizen 1/4
> {1}, {T}: Draw a card, then discard a card.
> {7}, {T}, Sacrifice this creature: Draw three cards. This ability costs {1} less to activate for each Town you control.

**P043f** — for `discard` the engine would bring:
**Anthropological Mission** {2}{U} — Enchantment
> Whenever you cast a noncreature spell, put a quest counter on this enchantment. Draw a card. Then discard a card unless this enchantment has three or more quest counters on it.

---

### C044
**Dukhara Scavenger** {5}{B} — Creature — Crocodile 4/6
> When this creature enters, you may put target artifact or creature card from your graveyard on top of your library.

The engine says it looks for: `graveyard`, `mill`

**P044a** — for `mill` the engine would bring:
**Cruel Somnophage // Can't Wake Up** {1}{B} // {1}{U} — Creature — Nightmare // Sorcery — Adventure */*
> Cruel Somnophage's power and toughness are each equal to the number of creature cards in all graveyards. // Target player mills four cards. (Then exile this card. You may cast the creature later from exile.)

**P044b** — for `mill` the engine would bring:
**Necromancer's Assistant** {2}{B} — Creature — Zombie 3/1
> When this creature enters, mill three cards.

**P044c** — for `graveyard` the engine would bring:
**Chromium, the Mutable** {4}{W}{U}{B} — Legendary Creature — Elder Dragon 7/7
> Flash
> This spell can't be countered.
> Flying
> Discard a card: Until end of turn, Chromium becomes a Human with base power and toughness 1/1, loses all abilities, and gains hexproof. It can't be blocked this turn.

**P044d** — for `graveyard` the engine would bring:
**Shriek, Treblemaker** {2}{B/R} — Legendary Creature — Mutant Villain 2/3
> At the beginning of your first main phase, you may discard a card. When you do, target creature can't block this turn.
> Sonic Blast — Whenever a creature an opponent controls dies, Shriek deals 1 damage to that player.

---

### C045
**Arcane Endeavor** {5}{U}{U} — Sorcery
> Roll two d8 and choose one result. Draw cards equal to that result. Then you may cast an instant or sorcery spell with mana value less than or equal to the other result from your hand without paying its mana cost.

The engine says it looks for: `spells`

**P045a** — for `spells` the engine would bring:
**Moment of Truth** {1}{U} — Instant
> Look at the top three cards of your library. Put one of those cards into your hand, one into your graveyard, and one on the bottom of your library.

**P045b** — for `spells` the engine would bring:
**Crashing Wave** {U}{U} — Sorcery
> As an additional cost to cast this spell, waterbend {X}. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)
> Tap up to X target creatures, then distribute three stun counters among any number of tapped creatures your opponents control. (If a permanent with a stun counter would become untapped, remove one from it instead.)

---

### C046
**Bloodmist Infiltrator** {2}{B} — Creature — Vampire 3/1
> Whenever this creature attacks, you may sacrifice another creature. If you do, this creature can't be blocked this turn.

The engine says it looks for: `tokens`, `death-trigger`, `death-payoff`

**P046a** — for `death-trigger` the engine would bring:
**Gurgling Anointer** {2}{B} — Creature — Phyrexian Horror 1/3
> Flying
> Whenever you draw your second card each turn, put a +1/+1 counter on this creature.
> When this creature dies, return another target creature card with mana value less than or equal to this creature's power from your graveyard to the battlefield.

**P046b** — for `death-trigger` the engine would bring:
**Injector Crocodile** {4}{B}{B} — Creature — Phyrexian Crocodile 5/5
> When this creature dies, incubate 3. (Create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
> Swampcycling {2} ({2}, Discard this card: Search your library for a Swamp card, reveal it, put it into your hand, then shuffle.)

**P046c** — for `death-payoff` the engine would bring:
**Ashad, the Lone Cyberman** {1}{U}{B}{R} — Legendary Artifact Creature — Cyberman 3/3
> The first nonlegendary artifact spell you cast each turn has casualty 2. (As you cast it, you may sacrifice a creature with power 2 or greater. When you do, copy it. A copy of an artifact spell becomes a token.)
> Whenever you sacrifice another creature, put a +1/+1 counter on Ashad.

**P046d** — for `death-payoff` the engine would bring:
**Sadistic Glee** {B} — Enchantment — Aura
> Enchant creature
> Whenever a creature dies, put a +1/+1 counter on enchanted creature.

**P046e** — for `tokens` the engine would bring:
**Ruthless Radrat** {1}{B}{B} — Creature — Rat Mutant 2/2
> Squad—Exile four cards from your graveyard. (As an additional cost to cast this spell, you may pay its squad cost any number of times. When this creature enters, create that many tokens that are copies of it.)
> Menace (This creature can't be blocked except by two or more creatures.)

**P046f** — for `tokens` the engine would bring:
**Wasteland Raider** {2}{B}{B} — Creature — Human Mercenary 4/3
> Squad {2} (As an additional cost to cast this spell, you may pay {2} any number of times. When this creature enters, create that many tokens that are copies of it.)
> When this creature enters, each player sacrifices a creature of their choice.

---

### C047
**The Emperor of Palamecia // The Lord Master of Hell** {U}{R} — Legendary Creature — Human Noble Wizard // Legendary Creature — Demon Noble Wizard 2/2
> {T}: Add {U} or {R}. Spend this mana only to cast a noncreature spell.
> Whenever you cast a noncreature spell, if at least four mana was spent to cast it, put a +1/+1 counter on The Emperor of Palamecia. Then if it has three or more +1/+1 counters on it, transform it. // Starfall — Whenever The Lord Master of Hell attacks, it deals X damage to each opponent, where X is the number of noncreature, nonland cards in your graveyard.

The engine says it looks for: `noncreature`, `mill`, `discard`, `lands-in-graveyard`

**P047a** — for `lands-in-graveyard` the engine would bring:
**Rushing River** {2}{U} — Instant
> Kicker—Sacrifice a land. (You may sacrifice a land in addition to any other costs as you cast this spell.)
> Return target nonland permanent to its owner's hand. If this spell was kicked, return another target nonland permanent to its owner's hand.

**P047b** — for `lands-in-graveyard` the engine would bring:
**Hammer of Purphoros** {1}{R}{R} — Legendary Enchantment Artifact
> Creatures you control have haste.
> {2}{R}, {T}, Sacrifice a land: Create a 3/3 colorless Golem enchantment artifact creature token.

**P047c** — for `noncreature` the engine would bring:
**Bump in the Night** {B} — Sorcery
> Target opponent loses 3 life.
> Flashback {5}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P047d** — for `noncreature` the engine would bring:
**Invasion of Alara // Awaken the Maelstrom** {W}{U}{B}{R}{G} — Battle — Siege // Sorcery
> When this Siege enters, exile cards from the top of your library until you exile two nonland cards with mana value 4 or less. You may cast one of those two cards without paying its mana cost. Put one of them into your hand. Then put the other cards exiled this way on the bottom of your library in a random order. // Awaken the Maelstrom is all colors.
> Target player draws two cards. You may put an artifact card from your hand onto the battlefield. Create a token that's a copy of a permanent you control. Distribute three +1/+1 counters among one, two, or three creatures you control. Destroy target permanent an opponent controls.

**P047e** — for `mill` the engine would bring:
**Madame Web, Clairvoyant** {4}{U}{U} — Legendary Creature — Mutant Advisor 4/4
> You may look at the top card of your library any time.
> You may cast Spider spells and noncreature spells from the top of your library.
> Whenever you attack, you may mill a card. (You may put the top card of your library into your graveyard.)

**P047f** — for `mill` the engine would bring:
**Millstone** {2} — Artifact
> {2}, {T}: Target player mills two cards.

---

### C048
**Akul the Unrepentant** {B}{B}{R}{R} — Legendary Creature — Scorpion Dragon Rogue 5/5
> Flying, trample
> Sacrifice three other creatures: You may put a creature card from your hand onto the battlefield. Activate only as a sorcery and only once each turn.

The engine says it looks for: `tokens`, `death-trigger`, `death-payoff`, `fixing`

**P048a** — for `death-payoff` the engine would bring:
**Fleshtaker** {W}{B} — Creature — Human Assassin 2/2
> Whenever you sacrifice another creature, you gain 1 life and scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> {1}, Sacrifice another creature: This creature gets +2/+2 until end of turn.

**P048b** — for `death-payoff` the engine would bring:
**Meren of Clan Nel Toth** {2}{B}{G} — Legendary Creature — Human Shaman 3/4
> Whenever another creature you control dies, you get an experience counter.
> At the beginning of your end step, choose target creature card in your graveyard. If that card's mana value is less than or equal to the number of experience counters you have, return it to the battlefield. Otherwise, put it into your hand.

**P048c** — for `fixing` the engine would bring:
**Prismatic Geoscope** {5} — Artifact
> This artifact enters tapped.
> Domain — {T}: Add X mana in any combination of colors, where X is the number of basic land types among lands you control.

**P048d** — for `fixing` the engine would bring:
**Gruul Signet** {2} — Artifact
> {1}, {T}: Add {R}{G}.

**P048e** — for `death-trigger` the engine would bring:
**Doombot Harbinger** {2}{B} — Artifact Creature — Robot Villain 2/1
> Flying
> When this creature enters, you may mill four cards. (You may put the top four cards of your library into your graveyard.)
> When this creature dies, you may exile this card. When you do, return target creature card from your graveyard to your hand.

**P048f** — for `death-trigger` the engine would bring:
**Infestation Sage** {B} — Creature — Elf Warlock 1/1
> When this creature dies, create a 1/1 black and green Insect creature token with flying.

---

### C049
**Shizuko, Caller of Autumn** {1}{G}{G} — Legendary Creature — Snake Shaman 2/3
> At the beginning of each player's upkeep, that player adds {G}{G}{G}. Until end of turn, they don't lose this mana as steps and phases end.

The engine says it looks for: `mana-sink`, `x-spells`

**P049a** — for `mana-sink` the engine would bring:
**Swarmborn Giant** {2}{G}{G} — Creature — Giant 6/6
> When you're dealt combat damage, sacrifice this creature.
> {4}{G}{G}: Monstrosity 2. (If this creature isn't monstrous, put two +1/+1 counters on it and it becomes monstrous.)
> As long as this creature is monstrous, it has reach.

**P049b** — for `mana-sink` the engine would bring:
**Druid Class** {1}{G} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> Landfall — Whenever a land you control enters, you gain 1 life.
> {2}{G}: Level 2
> You may play an additional land on each of your turns.
> {4}{G}: Level 3
> When this Class becomes level 3, target land you control becomes a creature with haste and "This creature's power and toughness are each equal to the number of lands you control." It's still a land.

**P049c** — for `x-spells` the engine would bring:
**Chord of Calling** {X}{G}{G}{G} — Instant
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Search your library for a creature card with mana value X or less, put it onto the battlefield, then shuffle.

**P049d** — for `x-spells` the engine would bring:
**Doppelgang** {X}{X}{X}{G}{U} — Sorcery
> For each of X target permanents, create X tokens that are copies of that permanent.

---

### C050
**Mai, Jaded Edge** {1}{R} — Legendary Creature — Human Noble 1/3
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Exhaust — {3}: Put a double strike counter on Mai. (Activate each exhaust ability only once.)

The engine says it looks for: `noncreature`

**P050a** — for `noncreature` the engine would bring:
**Cobbled Wings** {2} — Artifact — Equipment
> Equipped creature has flying.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P050b** — for `noncreature` the engine would bring:
**Sylvok Lifestaff** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature dies, you gain 3 life.
> Equip {1}

---

### C051
**Blade Splicer** {2}{W} — Creature — Phyrexian Human Artificer 1/1
> When this creature enters, create a 3/3 colorless Phyrexian Golem artifact creature token.
> Golems you control have first strike.

The engine says it looks for: `tribe-golem`

**P051a** — for `tribe-golem` the engine would bring:
**Irregular Cohort** {2}{W}{W} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> When this creature enters, create a 2/2 colorless Shapeshifter creature token with changeling.

**P051b** — for `tribe-golem` the engine would bring:
**Iron Bully** {3} — Artifact Creature — Golem 1/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, put a +1/+1 counter on target creature.

---

### C052
**Silversmote Ghoul** {2}{B} — Creature — Zombie Vampire 3/1
> At the beginning of your end step, if you gained 3 or more life this turn, return this card from your graveyard to the battlefield tapped.
> {1}{B}, Sacrifice this creature: Draw a card.

The engine says it looks for: `lifegain`, `discard`, `mill`

**P052a** — for `lifegain` the engine would bring:
**Screeching Soulbreaker** {2}{B} — Creature — Siren Bard 1/4
> Flying
> Whenever this creature attacks, it deals 1 damage to each opponent and you gain 1 life.

**P052b** — for `lifegain` the engine would bring:
**Gix's Command** {3}{B}{B} — Sorcery
> Choose two —
> • Put two +1/+1 counters on up to one creature. It gains lifelink until end of turn.
> • Destroy each creature with power 2 or less.
> • Return up to two creature cards from your graveyard to your hand.
> • Each opponent sacrifices a creature with the greatest power among creatures they control.

**P052c** — for `discard` the engine would bring:
**Thought-Stalker Warlock** {2}{B} — Creature — Lizard Warlock 2/2
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, choose target opponent. If they lost life this turn, they reveal their hand, you choose a nonland card from it, and they discard that card. Otherwise, they discard a card.

**P052d** — for `discard` the engine would bring:
**Murderer's Axe** {4} — Artifact — Equipment
> Equipped creature gets +2/+2.
> Equip—Discard a card.

**P052e** — for `mill` the engine would bring:
**Funeral Rites** {2}{B} — Sorcery
> You draw two cards, lose 2 life, then mill two cards.

**P052f** — for `mill` the engine would bring:
**Eerie Soultender** {2}{B} — Creature — Spirit Cleric 3/1
> When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)
> {4}{B}, Exile this card from your graveyard: Return another target creature card from your graveyard to your hand.

---

### C053
**Sorcerer's Broom** {2} — Artifact Creature — Spirit 2/1
> Whenever you sacrifice another permanent, you may pay {3}. If you do, create a token that's a copy of this creature.

The engine says it looks for: `sacrifice`, `sac-outlet`, `food`, `tokens`

**P053a** — for `food` the engine would bring:
**Hot Dog Cart** {3} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {T}: Add one mana of any color.

**P053b** — for `food` the engine would bring:
**Cat Collector** {2}{W} — Creature — Human Citizen 3/2
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Whenever you gain life for the first time during each of your turns, create a 1/1 white Cat creature token.

**P053c** — for `sacrifice` the engine would bring:
**Zimone, All-Questioning** {1}{G}{U} — Legendary Creature — Human Wizard 1/1
> At the beginning of your end step, if a land entered the battlefield under your control this turn and you control a prime number of lands, create Primo, the Indivisible, a legendary 0/0 green and blue Fractal creature token, then put that many +1/+1 counters on it. (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, and 31 are prime numbers.)

**P053d** — for `sacrifice` the engine would bring:
**Guardian Automaton** {4} — Artifact Creature — Construct 3/3
> When this creature dies, you gain 3 life.

**P053e** — for `tokens` the engine would bring:
**Hexhaven Battalion** {4}{W}{W} — Sorcery
> Create three 2/2 colorless Wizard Soldier creature tokens named Cadet. Empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P053f** — for `tokens` the engine would bring:
**Trigon of Infestation** {4} — Artifact
> This artifact enters with three charge counters on it.
> {G}{G}, {T}: Put a charge counter on this artifact.
> {2}, {T}, Remove a charge counter from this artifact: Create a 1/1 green Phyrexian Insect creature token with infect.

---

### C054
**Prossh, Skyraider of Kher** {3}{B}{R}{G} — Legendary Creature — Dragon 5/5
> When you cast this spell, create X 0/1 red Kobold creature tokens named Kobolds of Kher Keep, where X is the amount of mana spent to cast it.
> Flying
> Sacrifice another creature: Prossh gets +1/+0 until end of turn.

The engine says it looks for: `death-payoff`, `tokens`, `death-trigger`, `fixing`

**P054a** — for `tokens` the engine would bring:
**Propagator Drone** {1}{G} — Creature — Eldrazi Drone 2/2
> Devoid (This card has no color.)
> Creature tokens you control have evolve. (They have "Whenever a creature you control enters, if it has greater power or toughness than this token, put a +1/+1 counter on this token." They see this creature enter.)
> {3}{G}: Create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

**P054b** — for `tokens` the engine would bring:
**Chatter of the Squirrel** {G} — Sorcery
> Create a 1/1 green Squirrel creature token.
> Flashback {1}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P054c** — for `fixing` the engine would bring:
**Axgard Artisan** {1}{R} — Creature — Dwarf Artificer 2/1
> Whenever one or more +1/+1 counters are put on this creature for the first time each turn, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P054d** — for `fixing` the engine would bring:
**Ornithopter of Paradise** {2} — Artifact Creature — Thopter 0/2
> Flying
> {T}: Add one mana of any color.

**P054e** — for `death-trigger` the engine would bring:
**Elderfang Ritualist** {2}{B} — Creature — Elf Cleric 3/1
> When this creature dies, return another target Elf card from your graveyard to your hand.

**P054f** — for `death-trigger` the engine would bring:
**Hound of Griselbrand** {2}{R}{R} — Creature — Elemental Dog 2/2
> Double strike
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

---

### C055
**Resupply** {5}{W} — Instant
> You gain 6 life.
> Draw a card.

The engine says it looks for: `lifegain`

**P055a** — for `lifegain` the engine would bring:
**Alabaster Host Sanctifier** {1}{W} — Creature — Phyrexian Cleric 2/2
> Lifelink

**P055b** — for `lifegain` the engine would bring:
**Gift of Orzhova** {1}{W/B}{W/B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1 and has flying and lifelink.

---

### C056
**Daydream** {W} — Sorcery
> Exile target creature you control, then return that card to the battlefield under its owner's control with a +1/+1 counter on it.
> Flashback {2}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `etb`, `discard`, `mill`

**P056a** — for `etb` the engine would bring:
**Embalmed Ascendant** {1}{W}{B} — Creature — Zombie 1/2
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> When this creature enters, create a 2/2 black Zombie creature token.
> Max speed — Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.

**P056b** — for `etb` the engine would bring:
**Sunstar Expansionist** {1}{W} — Creature — Human Knight 2/3
> When this creature enters, if an opponent controls more lands than you, create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")
> Landfall — Whenever a land you control enters, this creature gets +1/+0 until end of turn.

**P056c** — for `mill` the engine would bring:
**Sands of Delirium** {3} — Artifact
> {X}, {T}: Target player mills X cards.

**P056d** — for `mill` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P056e** — for `discard` the engine would bring:
**Thrilling Discovery** {R}{W} — Sorcery
> You gain 2 life. Then you may discard two cards. If you do, draw three cards.

**P056f** — for `discard` the engine would bring:
**Daily Bugle Newspaper** {2} — Artifact
> {2}, {T}: Draw a card, then discard a card. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C057
**Cryptothrall** {4} — Artifact Creature — Construct 3/3
> Protector — Other artifact creatures you control have hexproof.

The engine says it looks for: `has:artifact+creature`

**P057a** — for `has:artifact+creature` the engine would bring:
**V'Ger, the Intruder** {6}{U} — Legendary Artifact Creature — Construct 5/7
> Flying
> Whenever V'Ger enters or attacks, choose one —
> • Look at target opponent's hand, then draw a card.
> • Creatures your opponents control get -1/-0 until your next turn.

**P057b** — for `has:artifact+creature` the engine would bring:
**Phyrexian Archivist** {6} — Artifact Creature — Phyrexian Construct 4/5
> Reach
> {2}, {T}: Put target card from a graveyard on the bottom of its owner's library.

---

### C058
**Call the Mountain Chocobo** {3}{R} — Sorcery
> Search your library for a Mountain card, reveal it, put it into your hand, then shuffle. Create a 2/2 green Bird creature token with "Whenever a land you control enters, this token gets +1/+0 until end of turn."
> Flashback {5}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`

**P058a** — for `mill` the engine would bring:
**Breaking // Entering** {U}{B} // {4}{B}{R} — Sorcery // Sorcery
> Target player mills eight cards.
> Fuse (You may cast one or both halves of this card from your hand.) // Put a creature card from a graveyard onto the battlefield under your control. It gains haste until end of turn.
> Fuse (You may cast one or both halves of this card from your hand.)

**P058b** — for `mill` the engine would bring:
**Glimpse the Impossible** {2}{R} — Sorcery
> Exile the top three cards of your library. You may play those cards this turn. At the beginning of the next end step, if any of those cards remain exiled, put them into your graveyard, then create a 0/1 colorless Eldrazi Spawn creature token for each card put into your graveyard this way. Those tokens have "Sacrifice this token: Add {C}."

**P058c** — for `discard` the engine would bring:
**Mishra, Excavation Prodigy** {2}{R} — Legendary Creature — Human Artificer 2/1
> Haste
> {1}, {T}, Discard a card: Draw a card.
> Whenever you discard one or more artifact cards, add {R}{R}. This ability triggers only once each turn.

**P058d** — for `discard` the engine would bring:
**Hearth Elemental // Stoke Genius** {5}{R} // {1}{R} — Creature — Elemental // Sorcery — Adventure 4/5
> This spell costs {X} less to cast, where X is the number of cards in your graveyard that are instant cards, sorcery cards, and/or have an Adventure. // Discard your hand, then draw two cards. (Then exile this card. You may cast the creature later from exile.)

---

### C059
**Data, Exploring Humanity** {4}{U} — Legendary Artifact Creature — Android Scientist 4/4
> Seek out — Whenever you draw your second card each turn, discover 4. (Exile cards from the top of your library until you exile a nonland card with mana value 4 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

The engine says it looks for: `extra-draw`

**P059a** — for `extra-draw` the engine would bring:
**Niv-Mizzet, Dracogenius** {2}{U}{U}{R}{R} — Legendary Creature — Dragon Wizard 5/5
> Flying
> Whenever Niv-Mizzet deals damage to a player, you may draw a card.
> {U}{R}: Niv-Mizzet deals 1 damage to any target.

**P059b** — for `extra-draw` the engine would bring:
**Read the Runes** {X}{U} — Instant
> Draw X cards. For each card drawn this way, discard a card unless you sacrifice a permanent.

---

### C060
**Eutropia the Twice-Favored** {1}{G}{U} — Legendary Creature — Human Wizard 2/2
> Constellation — Whenever an enchantment you control enters, put a +1/+1 counter on target creature. That creature gains flying until end of turn.

The engine says it looks for: `enchantments`, `saboteur`

**P060a** — for `enchantments` the engine would bring:
**Leafdrake Roost** {3}{G}{U} — Enchantment — Aura
> Enchant land
> Enchanted land has "{G}{U}, {T}: Create a 2/2 green and blue Drake creature token with flying."

**P060b** — for `enchantments` the engine would bring:
**Thopter Spy Network** {2}{U}{U} — Enchantment
> At the beginning of your upkeep, if you control an artifact, create a 1/1 colorless Thopter artifact creature token with flying.
> Whenever one or more artifact creatures you control deal combat damage to a player, draw a card.

**P060c** — for `saboteur` the engine would bring:
**Daring Saboteur** {1}{U} — Creature — Human Pirate 2/1
> {2}{U}: This creature can't be blocked this turn.
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.

**P060d** — for `saboteur` the engine would bring:
**Nael, Avizoa Aeronaut** {2}{G}{U} — Legendary Creature — Elf Scout 2/4
> Flying
> Domain — Whenever Nael deals combat damage to a player, look at the top X cards of your library, where X is the number of basic land types among lands you control. Put up to one of them on top of your library and the rest on the bottom in a random order. Then if there are five basic land types among lands you control, draw a card.

---

### C061
**Chandra, Heart of Fire** {3}{R}{R} — Legendary Planeswalker — Chandra
> +1: Discard your hand, then exile the top three cards of your library. Until end of turn, you may play cards exiled this way.
> +1: Chandra deals 2 damage to any target.
> −9: Search your graveyard and library for any number of red instant and/or sorcery cards, exile them, then shuffle. You may cast them this turn. Add six {R}.

The engine says it looks for: `graveyard-ability`

**P061a** — for `graveyard-ability` the engine would bring:
**Wild Ride** {R} — Sorcery
> Target creature gets +3/+0 and gains haste until end of turn.
> Harmonize {4}{R} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

**P061b** — for `graveyard-ability` the engine would bring:
**Dire-Strain Rampage** {1}{R}{G} — Sorcery
> Destroy target artifact, enchantment, or land. If a land was destroyed this way, its controller may search their library for up to two basic land cards, put them onto the battlefield tapped, then shuffle. Otherwise, its controller may search their library for a basic land card, put it onto the battlefield tapped, then shuffle.
> Flashback {3}{R}{G}

---

### C062
**Tragic Slip** {B} — Instant
> Target creature gets -1/-1 until end of turn.
> Morbid — That creature gets -13/-13 until end of turn instead if a creature died this turn.

The engine says it looks for: `sac-outlet`

**P062a** — for `sac-outlet` the engine would bring:
**Xavier Sal, Infested Captain** {B}{G}{U} — Legendary Creature — Human Fungus Pirate 3/3
> {T}, Remove a counter from another permanent you control: Populate. Activate only as a sorcery. (Create a token that's a copy of a creature token you control.)
> {T}, Sacrifice another creature: Proliferate. Activate only as a sorcery. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P062b** — for `sac-outlet` the engine would bring:
**Blood Bairn** {2}{B} — Creature — Vampire 2/2
> Sacrifice another creature: This creature gets +2/+2 until end of turn.

---

### C063
**Orcrist, Goblin-cleaver** {3} — Legendary Artifact — Equipment
> Equipped creature gets +2/+2 and has trample.
> Whenever equipped creature deals combat damage to a player, choose a creature type. Create a Treasure token for each creature you control of that type.
> Equip {3}

The engine says it looks for: `tribe-any`, `evasion`

**P063a** — for `evasion` the engine would bring:
**Sheoldred's Headcleaver** {3}{B} — Creature — Phyrexian Warrior 2/4
> Menace
> Toxic 2 (Players dealt combat damage by this creature also get two poison counters.)

**P063b** — for `evasion` the engine would bring:
**Amphin Pathmage** {3}{U} — Creature — Salamander Wizard 3/2
> {2}{U}: Target creature can't be blocked this turn.

**P063c** — for `tribe-any` the engine would bring:
**Mushroom Watchdogs** {1}{G} — Creature — Dog 2/2
> Sacrifice a Food: Put a +1/+1 counter on this creature. It gains vigilance until end of turn. Activate only as a sorcery.

**P063d** — for `tribe-any` the engine would bring:
**Sorcerer of the Fang** {1}{B} — Creature — Human Wizard Sorcerer 1/3
> {5}{B}, {T}: This creature deals 2 damage to target opponent or planeswalker.

---

### C064
**Aerial Assault** {2}{W} — Sorcery
> Destroy target tapped creature. You gain 1 life for each creature you control with flying.

The engine says it looks for: `fliers`, `tapper`, `has:card+tapper|freeze`

**P064a** — for `fliers` the engine would bring:
**Shiko and Narset, Unified** {1}{U}{R}{W} — Legendary Creature — Human Spirit Dragon 4/4
> Flying, vigilance
> Flurry — Whenever you cast your second spell each turn, copy that spell if it targets a permanent or player, and you may choose new targets for the copy. If you don't copy a spell this way, draw a card.

**P064b** — for `fliers` the engine would bring:
**Sanctum Gargoyle** {3}{W} — Artifact Creature — Gargoyle 2/3
> Flying
> When this creature enters, you may return target artifact card from your graveyard to your hand.

**P064c** — for `tapper` the engine would bring:
**Fear of Immobility** {4}{W} — Enchantment Creature — Nightmare 4/4
> When this creature enters, tap up to one target creature. If an opponent controls that creature, put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

**P064d** — for `tapper` the engine would bring:
**Goldmaw Champion** {2}{W} — Creature — Dwarf Warrior 2/3
> Boast — {1}{W}: Tap target creature. (Activate only if this creature attacked this turn and only once each turn.)

**P064e** — for `has:card+tapper|freeze` the engine would bring:
**Arashin Sunshield** {3}{W} — Creature — Human Warrior 3/4
> When this creature enters, exile up to two target cards from a single graveyard.
> {W}, {T}: Tap target creature.

**P064f** — for `has:card+tapper|freeze` the engine would bring:
**New Master of Arms** {2}{W} — Creature — Human Soldier 2/2
> First strike
> Prevent all combat damage that would be dealt by blocking creatures that are tapped.
> {1}{W}: Tap target creature blocking New Master of Arms.

---

### C065
**Alert Heedbonder** {1}{G/W}{G/W} — Creature — Human Scout 2/4
> Vigilance
> At the beginning of your end step, you gain 1 life for each creature you control with vigilance.

The engine says it looks for: `has:creature+vigilance`

**P065a** — for `has:creature+vigilance` the engine would bring:
**Danitha Capashen, Paragon** {2}{W} — Legendary Creature — Human Knight 2/2
> First strike, vigilance, lifelink
> Aura and Equipment spells you cast cost {1} less to cast.

**P065b** — for `has:creature+vigilance` the engine would bring:
**Kree Commandos** {2}{W} — Creature — Kree Soldier Villain 2/1
> Flying, vigilance
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)

---

### C066
**Sword of Hearth and Home** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has protection from green and from white.
> Whenever equipped creature deals combat damage to a player, exile up to one target creature you own, then search your library for a basic land card. Put both cards onto the battlefield under your control, then shuffle.
> Equip {2}

The engine says it looks for: `evasion`, `etb`

**P066a** — for `evasion` the engine would bring:
**Caldera Pyremaw** {3}{R}{R} — Creature — Dragon 3/3
> Flying
> Whenever you cast an instant or sorcery spell, put a +1/+1 counter on this creature. Then this creature deals damage equal to its power to target opponent.

**P066b** — for `evasion` the engine would bring:
**Cunning Survivor** {1}{U} — Creature — Human Warrior 1/3
> Whenever you cycle or discard a card, this creature gets +1/+0 until end of turn and can't be blocked this turn.

**P066c** — for `etb` the engine would bring:
**Kin-Tree Nurturer** {2}{B} — Creature — Human Druid 2/1
> Lifelink
> When this creature enters, it endures 1. (Put a +1/+1 counter on it or create a 1/1 white Spirit creature token.)

**P066d** — for `etb` the engine would bring:
**Spitting Dilophosaurus** {2}{B} — Creature — Dinosaur 3/2
> Whenever this creature enters or attacks, put a -1/-1 counter on up to one target creature.
> Creatures your opponents control with -1/-1 counters on them can't block.

---

### C067
**Draconic Visitor** {3}{R}{R} — Creature — Dragon 5/5
> Flying
> If one or more artifact tokens would be created under your control, that many 5/5 red Dragon creature tokens with flying are created instead.

The engine says it looks for: `treasure`, `food`, `artifact-tokens`

**P067a** — for `artifact-tokens` the engine would bring:
**Metrognome** {4} — Artifact
> When a spell or ability an opponent controls causes you to discard this card, create four 1/1 colorless Gnome artifact creature tokens.
> {4}, {T}: Create a 1/1 colorless Gnome artifact creature token.

**P067b** — for `artifact-tokens` the engine would bring:
**Mishra's Onslaught** {3}{R} — Instant
> Choose one —
> • Create two 1/1 colorless Soldier artifact creature tokens.
> • Creatures you control get +2/+0 until end of turn.

**P067c** — for `treasure` the engine would bring:
**Meticulous Artisan** {3}{R} — Creature — Djinn Artificer 3/3
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P067d** — for `treasure` the engine would bring:
**Cavern-Hoard Dragon** {7}{R}{R} — Creature — Dragon 6/6
> This spell costs {X} less to cast, where X is the greatest number of artifacts an opponent controls.
> Flying, trample, haste
> Whenever this creature deals combat damage to a player, you create a Treasure token for each artifact that player controls.

**P067e** — for `food` the engine would bring:
**Iroh, Tea Master** {1}{R}{W} — Legendary Creature — Human Citizen Ally 2/2
> When Iroh enters, create a Food token.
> At the beginning of combat on your turn, you may have target opponent gain control of target permanent you control. When you do, create a 1/1 white Ally creature token. Put a +1/+1 counter on that token for each permanent you own that your opponents control.

**P067f** — for `food` the engine would bring:
**Hot Dog Cart** {3} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {T}: Add one mana of any color.

---

### C068
**Bag of Devouring** {B} — Artifact
> Whenever you sacrifice another nontoken artifact or creature, exile it.
> {2}, {T}, Sacrifice another artifact or creature: Draw a card.
> {3}, {T}, Sacrifice this artifact: Roll a d10. Return up to X cards from among cards exiled with this artifact to their owners' hands, where X is the result.

The engine says it looks for: `death-trigger`, `tokens`, `has:card+treasure|food|clues`, `death-payoff`, `artifact-tokens`

**P068a** — for `death-payoff` the engine would bring:
**Heirloom Auntie** {2}{B} — Creature — Goblin Warlock 4/4
> This creature enters with two -1/-1 counters on it.
> Whenever another creature you control dies, surveil 1, then remove a -1/-1 counter from this creature. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)

**P068b** — for `death-payoff` the engine would bring:
**Slaughter-Priest of Mogis** {B}{R} — Creature — Minotaur Shaman 2/2
> Whenever you sacrifice a permanent, this creature gets +2/+0 until end of turn.
> {2}, Sacrifice another creature or an enchantment: This creature gains first strike until end of turn.

**P068c** — for `death-trigger` the engine would bring:
**Dutiful Attendant** {2}{B} — Creature — Human Warrior 1/2
> When this creature dies, return another target creature card from your graveyard to your hand.

**P068d** — for `death-trigger` the engine would bring:
**Golden Guardian // Gold-Forge Garrison** {4} — Artifact Creature — Golem // Land 4/4
> Defender
> {2}: This creature fights another target creature you control. When this creature dies this turn, return it to the battlefield transformed under your control. // (Transforms from Golden Guardian.)
> {T}: Add two mana of any one color.
> {4}, {T}: Create a 4/4 colorless Golem artifact creature token.

**P068e** — for `tokens` the engine would bring:
**Haunt the Network** {3}{U}{B} — Sorcery
> Choose target opponent. Create two 1/1 colorless Thopter artifact creature tokens with flying. Then the chosen player loses X life and you gain X life, where X is the number of artifacts you control.

**P068f** — for `tokens` the engine would bring:
**Madame Hydra** {2}{B}{R} — Legendary Creature — Human Villain 2/3
> Whenever you cast a Villain spell, create a 2/1 black Villain creature token with menace. (It can't be blocked except by two or more creatures.)

---

### C069
**Projektor Inspector** {2}{U} — Creature — Human Detective 3/2
> Whenever this creature or another Detective you control enters and whenever a Detective you control is turned face up, you may draw a card. If you do, discard a card.

The engine says it looks for: `tribe-detective`, `morph`, `graveyard-ability`

**P069a** — for `morph` the engine would bring:
**Voidmage Apprentice** {1}{U} — Creature — Human Wizard 1/1
> Morph {2}{U}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
> When this creature is turned face up, counter target spell.

**P069b** — for `morph` the engine would bring:
**Unnerving Grasp** {2}{U} — Sorcery
> Return up to one target nonland permanent to its owner's hand. Manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

**P069c** — for `graveyard-ability` the engine would bring:
**Labyrinth Guardian** {1}{U} — Creature — Illusion Warrior 2/3
> When this creature becomes the target of a spell, sacrifice it.
> Embalm {3}{U} ({3}{U}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a white Zombie Illusion Warrior with no mana cost. Embalm only as a sorcery.)

**P069d** — for `graveyard-ability` the engine would bring:
**Ureni's Rebuff** {1}{U} — Sorcery
> Return target creature to its owner's hand.
> Harmonize {5}{U} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

**P069e** — for `tribe-detective` the engine would bring:
**Omni-Changeling** {3}{U}{U} — Creature — Shapeshifter 0/0
> Changeling (This card is every creature type.)
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> You may have this creature enter as a copy of any creature on the battlefield, except it has changeling.

**P069f** — for `tribe-detective` the engine would bring:
**Agency Outfitter** {4}{U}{U} — Creature — Sphinx Detective 4/3
> Flying
> When this creature enters, you may search your graveyard, hand and/or library for a card named Magnifying Glass and/or a card named Thinking Cap and put them onto the battlefield. If you search your library this way, shuffle.

---

### C070
**Blood Hypnotist** {2}{R} — Creature — Vampire 3/3
> This creature can't block.
> Whenever you sacrifice one or more Blood tokens, target creature can't block this turn. This ability triggers only once each turn.

The engine says it looks for: `blood`, `saboteur`

**P070a** — for `blood` the engine would bring:
**Voldaren Epicure** {R} — Creature — Vampire 1/1
> When this creature enters, it deals 1 damage to each opponent. Create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P070b** — for `blood` the engine would bring:
**Blood Servitor** {3} — Artifact Creature — Construct 2/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P070c** — for `saboteur` the engine would bring:
**Rakdos the Defiler** {2}{B}{B}{R}{R} — Legendary Creature — Demon 7/6
> Flying, trample
> Whenever Rakdos attacks, sacrifice half the non-Demon permanents you control, rounded up.
> Whenever Rakdos deals combat damage to a player, that player sacrifices half the non-Demon permanents they control of their choice, rounded up.

**P070d** — for `saboteur` the engine would bring:
**Lightning Reaver** {3}{B}{R} — Creature — Zombie Beast 3/3
> Haste; fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
> Whenever this creature deals combat damage to a player, put a charge counter on it.
> At the beginning of your end step, this creature deals damage equal to the number of charge counters on it to each opponent.
