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
**Servant of the Conduit** {1}{G} — Creature — Elf Druid 2/2
> When this creature enters, you get {E}{E} (two energy counters).
> {T}, Pay {E}: Add one mana of any color.

---

### C120
**Chandra, Legacy of Fire** {4}{R} — Legendary Planeswalker — Chandra
> At the beginning of your end step, Chandra deals X damage to each opponent, where X is the number of planeswalkers you control.
> +1: Add {R} for each planeswalker you control.
> 0: Remove a loyalty counter from each of any number of permanents you control. Exile that many cards from the top of your library. You may play them this turn.

The engine says it looks for: `planeswalkers`, `mana-sink`

**P120a** — for `mana-sink` the engine would bring:
**Fountain of Ichor** {3} — Artifact
> {T}: Add one mana of any color.
> {3}: This artifact becomes a 3/3 Dinosaur artifact creature until end of turn.

**P120b** — for `mana-sink` the engine would bring:
**Cleveland Booker, Empath** {2}{R/G}{R/G} — Legendary Creature — Kwejian Rogue 2/2
> Landfall — Whenever a land you control enters, create a 2/2 red and green Worm creature token with "This token can't block."
> {8}: Creatures you control get +2/+0 until end of turn.

**P120c** — for `planeswalkers` the engine would bring:
**Samut, Tyrant Smasher** {2}{R/G}{R/G} — Legendary Planeswalker — Samut
> Creatures you control have haste.
> −1: Target creature gets +2/+1 and gains haste until end of turn. Scry 1.

**P120d** — for `planeswalkers` the engine would bring:
**Ugin, the Ineffable** {6} — Legendary Planeswalker — Ugin
> Colorless spells you cast cost {2} less to cast.
> +1: Exile the top card of your library face down and look at it. Create a 2/2 colorless Spirit creature token. When that token leaves the battlefield, put the exiled card into your hand.
> −3: Destroy target permanent that's one or more colors.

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
