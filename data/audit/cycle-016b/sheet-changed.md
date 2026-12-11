# Pairing audit cycle-016b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-016b/A1.txt.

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
- `sacrifice`: Fodder of any kind to sacrifice: tokens, Treasure, Food, creatures that die well. A card that says "sacrifice a creature" asks for `tokens` and `death-trigger` instead (cycle 006).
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
- `tribe-x`: creatures of that type (changelings and makers of such tokens count). `has:...`: any card matching every condition. `card:Name`: that card.

## Cards

### C015
**Fiery Conclusion** {1}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Fiery Conclusion deals 5 damage to target creature.

The engine says it looks for: `tokens`, `death-trigger`, `death-payoff`

**P015a** — for `death-payoff` the engine would bring:
**Thraximundar** {4}{U}{B}{R} — Legendary Creature — Zombie Assassin 6/6
> Haste
> Whenever Thraximundar attacks, defending player sacrifices a creature of their choice.
> Whenever a player sacrifices a creature, you may put a +1/+1 counter on Thraximundar.

**P015b** — for `death-payoff` the engine would bring:
**Juri, Master of the Revue** {B}{R} — Legendary Creature — Human Shaman 1/1
> Whenever you sacrifice a permanent, put a +1/+1 counter on Juri.
> When Juri dies, it deals damage equal to its power to any target.

**P015c** — for `tokens` the engine would bring:
**Mogg War Marshal** {1}{R} — Creature — Goblin Warrior 1/1
> Echo {1}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
> When this creature enters or dies, create a 1/1 red Goblin creature token.

**P015d** — for `tokens` the engine would bring:
**Visionary's Dance** {5}{U}{R} — Sorcery
> Create two 3/3 blue and red Elemental creature tokens with flying.
> {2}, Discard this card: Look at the top two cards of your library. Put one of them into your hand and the other into your graveyard.

**P015e** — for `death-trigger` the engine would bring:
**Moonveil Regent** {3}{R} — Creature — Dragon 4/4
> Flying
> Whenever you cast a spell, you may discard your hand. If you do, draw a card for each of that spell's colors.
> When this creature dies, it deals X damage to any target, where X is the number of colors among permanents you control.

**P015f** — for `death-trigger` the engine would bring:
**Flameskull** {1}{R}{R} — Creature — Skeleton 3/1
> Flying
> This creature can't block.
> Rejuvenation — When this creature dies, exile it. If you do, exile the top card of your library. Until the end of your next turn, you may play one of those cards. (If you cast Flameskull this way, you can't play the other card, and vice versa.)

---

### C032
**Carnivorous Cultivator // Enroot** {1}{G} // {G} — Creature — Elf Warlock // Sorcery 2/3
> Deathtouch
> This creature enters prepared.
> Whenever this creature deals combat damage to a player, return target land card from your graveyard to your hand. // Search your library for a land card, put it into your graveyard, then shuffle.

The engine says it looks for: `evasion-granting`, `mill`, `discard`, `lands-in-graveyard`

**P032a** — for `mill` the engine would bring:
**Flotsam // Jetsam** {1}{G/U} // {4}{U/B}{U/B} — Instant // Sorcery
> Mill three cards. Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.") // Each opponent mills three cards, then you may cast a spell from each opponent's graveyard without paying its mana cost. If a spell cast this way would be put into a graveyard, exile it instead.

**P032b** — for `mill` the engine would bring:
**Skola Grovedancer** {1}{G} — Enchantment Creature — Satyr Druid 2/2
> Whenever a land card is put into your graveyard from anywhere, you gain 1 life.
> {2}{G}: Mill a card. (Put the top card of your library into your graveyard.)

**P032c** — for `discard` the engine would bring:
**Deepwood Drummer** {1}{G} — Creature — Human Spellshaper 1/1
> {G}, {T}, Discard a card: Target creature gets +2/+2 until end of turn.

**P032d** — for `discard` the engine would bring:
**Fodder Tosser** {3} — Artifact
> {T}, Discard a card: This artifact deals 2 damage to target player or planeswalker.

**P032e** — for `lands-in-graveyard` the engine would bring:
**Soul of Windgrace** {1}{B}{R}{G} — Legendary Creature — Cat Avatar 5/4
> Whenever Soul of Windgrace enters or attacks, you may put a land card from a graveyard onto the battlefield tapped under your control.
> {G}, Discard a land card: You gain 3 life.
> {1}{R}, Discard a land card: Draw a card.
> {2}{B}, Discard a land card: Soul of Windgrace gains indestructible until end of turn. Tap it.

**P032f** — for `lands-in-graveyard` the engine would bring:
**Harrow** {2}{G} — Instant
> As an additional cost to cast this spell, sacrifice a land.
> Search your library for up to two basic land cards, put them onto the battlefield, then shuffle.

---

### C038
**Xande, Dark Mage** {2}{U}{B} — Legendary Creature — Human Wizard 3/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Xande gets +1/+1 for each noncreature, nonland card in your graveyard.

The engine says it looks for: `graveyard`, `spells`, `mill`, `discard`, `lands-in-graveyard`

**P038a** — for `spells` the engine would bring:
**Witness the Future** {2}{U} — Sorcery
> Target player shuffles up to four target cards from their graveyard into their library. You look at the top four cards of your library, then put one of those cards into your hand and the rest on the bottom of your library in a random order.

**P038b** — for `spells` the engine would bring:
**Veil of Secrecy** {1}{U} — Instant — Arcane
> Target creature gains shroud until end of turn and can't be blocked this turn. (A creature with shroud can't be the target of spells or abilities.)
> Splice onto Arcane—Return a blue creature you control to its owner's hand. (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

**P038c** — for `lands-in-graveyard` the engine would bring:
**Doctor Doom, King of Latveria** {1}{U}{B}{R} — Legendary Creature — Human Noble Villain 3/3
> Whenever you discard one or more land cards, each opponent loses 2 life.
> At the beginning of combat on your turn, target Villain you control gains menace until end of turn. It connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P038d** — for `lands-in-graveyard` the engine would bring:
**Lluwen, Imperfect Naturalist** {B/G}{B/G} — Legendary Creature — Elf Druid 1/3
> When Lluwen enters, mill four cards, then you may put a creature or land card from among the milled cards on top of your library.
> {2}{B/G}{B/G}{B/G}, {T}, Discard a land card: Create a 1/1 black and green Worm creature token for each land card in your graveyard.

**P038e** — for `discard` the engine would bring:
**Looter il-Kor** {1}{U} — Creature — Kor Rogue 1/1
> Shadow (This creature can block or be blocked by only creatures with shadow.)
> Whenever this creature deals damage to an opponent, draw a card, then discard a card.

**P038f** — for `discard` the engine would bring:
**Undertaker** {1}{B} — Creature — Human Spellshaper 1/1
> {B}, {T}, Discard a card: Return target creature card from your graveyard to your hand.

---

### C094
**Hancock, Ghoulish Mayor** {2}{B} — Legendary Creature — Zombie Mutant Advisor 2/1
> Each other creature you control that's a Zombie or Mutant gets +X/+X, where X is the number of counters on Hancock.
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

The engine says it looks for: `tribe-zombie|mutant`, `sac-outlet`, `counters`, `proliferate`

**P094a** — for `counters` the engine would bring:
**Ulamog's Despoiler** {6} — Creature — Eldrazi Processor 5/5
> As this creature enters, you may put two cards your opponents own from exile into their owners' graveyards. If you do, this creature enters with four +1/+1 counters on it.

**P094b** — for `counters` the engine would bring:
**Lazotep Chancellor** {U}{B} — Creature — Zombie Wizard 1/3
> Whenever you discard a card, you may pay {1}. If you do, amass Zombies 2. (Put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

**P094c** — for `tribe-zombie|mutant` the engine would bring:
**Adorned Crocodile** {4}{B} — Creature — Crocodile 5/3
> When this creature dies, create a 2/2 black Zombie Druid creature token.
> Renew — {B}, Exile this card from your graveyard: Put a +1/+1 counter on target creature. Activate only as a sorcery.

**P094d** — for `tribe-zombie|mutant` the engine would bring:
**Army of the Damned** {5}{B}{B}{B} — Sorcery
> Create thirteen tapped 2/2 black Zombie creature tokens.
> Flashback {7}{B}{B}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P094e** — for `sac-outlet` the engine would bring:
**Body Dropper** {B}{R} — Creature — Devil Warrior 2/2
> Whenever you sacrifice another creature, put a +1/+1 counter on this creature.
> {B}{R}, Sacrifice another creature: This creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)

**P094f** — for `sac-outlet` the engine would bring:
**Vito's Inquisitor** {3}{B} — Creature — Vampire Knight 3/3
> {B}, Sacrifice another creature or artifact: Put a +1/+1 counter on this creature. It gains menace until end of turn.

---

### C108
**Titania, Protector of Argoth** {3}{G}{G} — Legendary Creature — Elemental 5/3
> When Titania enters, return target land card from your graveyard to the battlefield.
> Whenever a land you control is put into a graveyard from the battlefield, create a 5/3 green Elemental creature token.

The engine says it looks for: `mill`, `discard`, `lands-in-graveyard`

**P108a** — for `discard` the engine would bring:
**Skeleton Key** {1} — Artifact — Equipment
> Equipped creature has skulk. (It can't be blocked by creatures with greater power.)
> Whenever equipped creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Equip {2}

**P108b** — for `discard` the engine would bring:
**Dawnstrider** {1}{G} — Creature — Dryad Spellshaper 1/1
> {G}, {T}, Discard a card: Prevent all combat damage that would be dealt this turn.

**P108c** — for `mill` the engine would bring:
**Hit It!** {1}{R}{G} — Enchantment
> Creatures you control have haste.
> When this enchantment enters, reveal the top five cards of your library. Put a land card from among them onto the battlefield tapped and the rest into your graveyard.

**P108d** — for `mill` the engine would bring:
**Drown in Filth** {B}{G} — Sorcery
> Choose target creature. Mill four cards, then that creature gets -1/-1 until end of turn for each land card in your graveyard.

**P108e** — for `lands-in-graveyard` the engine would bring:
**Harrow** {2}{G} — Instant
> As an additional cost to cast this spell, sacrifice a land.
> Search your library for up to two basic land cards, put them onto the battlefield, then shuffle.

**P108f** — for `lands-in-graveyard` the engine would bring:
**Silvan Reveler** {2}{G}{U} — Creature — Elf Citizen 3/2
> When this creature enters, draw a card, then discard a card. If you discard a land card this way, put it from your graveyard onto the battlefield tapped.
> Landfall — Whenever a land you control enters, you may pay {1}{G}{U}. If you do, return this card from your graveyard to your hand.

---

### C128
**Core Prowler** {4} — Artifact Creature — Phyrexian Horror 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

The engine says it looks for: `poison`, `sac-outlet`, `counters`, `buff`

**P128a** — for `poison` the engine would bring:
**Flensing Raptor** {2}{W} — Creature — Phyrexian Bird 2/2
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature enters, another target creature you control with toxic gets +1/+1 and gains flying until end of turn.

**P128b** — for `poison` the engine would bring:
**Phyrexian Hydra** {3}{G}{G} — Creature — Phyrexian Hydra 7/7
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> If damage would be dealt to this creature, prevent that damage. Put a -1/-1 counter on this creature for each 1 damage prevented this way.

**P128c** — for `counters` the engine would bring:
**Memory Worm** {1}{R} — Creature — Alien Worm 1/1
> Paradox — Whenever you cast a spell from anywhere other than your hand, this creature deals 2 damage to target player. That player discards a card, then draws a card. Put a +1/+1 counter on this creature.

**P128d** — for `counters` the engine would bring:
**Cuboid Colony** {G}{U} — Creature — Insect 1/1
> Flash
> Flying, trample
> Increment (Whenever you cast a spell, if the amount of mana you spent is greater than this creature's power or toughness, put a +1/+1 counter on this creature.)

**P128e** — for `sac-outlet` the engine would bring:
**Bartolomé del Presidio** {W}{B} — Legendary Creature — Vampire Knight 2/1
> Sacrifice another creature or artifact: Put a +1/+1 counter on Bartolomé del Presidio.

**P128f** — for `sac-outlet` the engine would bring:
**Unrooted Ancestor** {2}{B} — Creature — Spirit Cleric 3/2
> Flash
> {1}, Sacrifice another creature: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it.)

---

### C131
**Teysa Karlov** {2}{W}{B} — Legendary Creature — Human Advisor 2/4
> If a creature dying causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.
> Creature tokens you control have vigilance and lifelink.

The engine says it looks for: `tokens`, `death-trigger`

**P131a** — for `death-trigger` the engine would bring:
**Steadfast Sentry** {2}{W} — Creature — Human Soldier 3/2
> Vigilance (Attacking doesn't cause this creature to tap.)
> When this creature dies, put a +1/+1 counter on target creature you control.

**P131b** — for `death-trigger` the engine would bring:
**Eyeblight Cullers** {4}{B} — Creature — Elf Warrior 3/3
> When this creature dies, create three 1/1 green Elf Warrior creature tokens, then mill three cards. (Put the top three cards of your library into your graveyard.)

**P131c** — for `tokens` the engine would bring:
**Kykar, Wind's Fury** {1}{U}{R}{W} — Legendary Creature — Bird Wizard 3/3
> Flying
> Whenever you cast a noncreature spell, create a 1/1 white Spirit creature token with flying.
> Sacrifice a Spirit: Add {R}.

**P131d** — for `tokens` the engine would bring:
**Riders of Rohan** {3}{R}{W} — Creature — Human Knight 4/4
> When this creature enters, create two 2/2 red Human Knight creature tokens with trample and haste.
> Dash {4}{R}{W} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

---

### C138
**Havengul Lich** {3}{U}{B} — Creature — Zombie Wizard 4/4
> {1}: You may cast target creature card in a graveyard this turn. When you cast it this turn, this creature gains all activated abilities of that card until end of turn.

The engine says it looks for: `graveyard`, `mill`, `discard`

**P138a** — for `mill` the engine would bring:
**Merfolk Secretkeeper // Venture Deeper** {U} // {U} — Creature — Merfolk Wizard // Sorcery — Adventure 0/4
>  // Target player mills four cards. (Then exile this card. You may cast the creature later from exile.)

**P138b** — for `mill` the engine would bring:
**Master Pakku** {1}{U} — Legendary Creature — Human Advisor Ally 1/3
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever Master Pakku becomes tapped, target player mills X cards, where X is the number of Lesson cards in your graveyard. (They put the top X cards of their library into their graveyard.)

**P138c** — for `discard` the engine would bring:
**Valentina Allegra de Fontaine** {2}{B} — Legendary Creature — Human Spy Villain 2/3
> Other Villains you control are Heroes in addition to their other types.
> {T}: Target Hero you control connives. Activate only as a sorcery. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P138d** — for `discard` the engine would bring:
**Bloodsoaked Altar** {4}{B}{B} — Artifact
> {T}, Pay 2 life, Discard a card, Sacrifice a creature: Create a 5/5 black Demon creature token with flying. Activate only as a sorcery.

**P138e** — for `graveyard` the engine would bring:
**Grafted Skullcap** {4} — Artifact
> At the beginning of your draw step, draw an additional card.
> At the beginning of your end step, discard your hand.

**P138f** — for `graveyard` the engine would bring:
**Enhanced Awareness** {4}{U} — Instant
> Draw three cards, then discard a card.
