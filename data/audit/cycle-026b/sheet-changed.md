# Pairing audit cycle-026b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-026b/A1.txt.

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
- `coin-flip`: Cards that flip coins, for a card that rewards a flip won or lost or changes how flips come out (Krark's Thumb, Okaun, Tavern Scoundrel).
- `cast-from-graveyard`: Spells cast from your graveyard, for "whenever you cast a spell from your graveyard", "from anywhere other than your hand" and "whenever one or more cards leave your graveyard".
- `big-tokens`: A creature token worth copying, for populate and "create a token that's a copy of target token you control".
- `cheat-into-play`: A way onto the battlefield without being cast, for creatures that cost eight or more.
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
**Blood Hypnotist** {2}{R} — Creature — Vampire 3/3
> This creature can't block.
> Whenever you sacrifice one or more Blood tokens, target creature can't block this turn. This ability triggers only once each turn.

The engine says it looks for: `blood`, `saboteur`, `attackers`

**P004a** — for `blood` the engine would bring:
**Voldaren Epicure** {R} — Creature — Vampire 1/1
> When this creature enters, it deals 1 damage to each opponent. Create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P004b** — for `blood` the engine would bring:
**Blood Servitor** {3} — Artifact Creature — Construct 2/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

**P004c** — for `attackers` the engine would bring:
**Geier Reach Bandit // Vildin-Pack Alpha** {2}{R} — Creature — Human Rogue Werewolf // Creature — Werewolf 3/2
> Haste
> At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Whenever a Werewolf you control enters, you may transform it.
> At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

**P004d** — for `attackers` the engine would bring:
**Jeong Jeong, the Deserter** {2}{R} — Legendary Creature — Human Rebel Ally 2/3
> Firebending 1 (Whenever this creature attacks, add {R}. This mana lasts until end of combat.)
> Exhaust — {3}: Put a +1/+1 counter on Jeong Jeong. When you next cast a Lesson spell this turn, copy it and you may choose new targets for the copy. (Activate each exhaust ability only once.)

**P004e** — for `saboteur` the engine would bring:
**Rakdos the Defiler** {2}{B}{B}{R}{R} — Legendary Creature — Demon 7/6
> Flying, trample
> Whenever Rakdos attacks, sacrifice half the non-Demon permanents you control, rounded up.
> Whenever Rakdos deals combat damage to a player, that player sacrifices half the non-Demon permanents they control of their choice, rounded up.

**P004f** — for `saboteur` the engine would bring:
**Lightning Reaver** {3}{B}{R} — Creature — Zombie Beast 3/3
> Haste; fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
> Whenever this creature deals combat damage to a player, put a charge counter on it.
> At the beginning of your end step, this creature deals damage equal to the number of charge counters on it to each opponent.

---

### C008
**Dihada's Ploy** {1}{U}{B} — Instant
> Draw two cards, then discard a card. You gain life equal to the number of cards you've discarded this turn.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

The engine says it looks for: `discard`, `mill`, `graveyard-ability`, `has:card+madness`

**P008a** — for `mill` the engine would bring:
**Skull Prophet** {B}{G} — Creature — Human Druid 3/1
> {T}: Add {B} or {G}.
> {T}: Mill two cards. (Put the top two cards of your library into your graveyard.)

**P008b** — for `mill` the engine would bring:
**Whisper Agent** {1}{U/B}{U/B} — Creature — Human Rogue 3/2
> Flash
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P008c** — for `has:card+madness` the engine would bring:
**Archfiend of Spite** {5}{B}{B} — Creature — Demon 6/6
> Flying
> Whenever a source an opponent controls deals damage to this creature, that source's controller loses that much life unless they sacrifice that many permanents of their choice.
> Madness {3}{B}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P008d** — for `has:card+madness` the engine would bring:
**Dark Withering** {4}{B}{B} — Instant
> Destroy target nonblack creature.
> Madness {B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P008e** — for `discard` the engine would bring:
**Anje, Maid of Dishonor** {2}{B}{R} — Legendary Creature — Vampire 4/5
> Whenever Anje and/or one or more other Vampires you control enter, create a Blood token. This ability triggers only once each turn. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {2}, Sacrifice another creature or a Blood token: Each opponent loses 2 life and you gain 2 life.

**P008f** — for `discard` the engine would bring:
**Soratami Cloudskater** {1}{U} — Creature — Moonfolk Rogue 1/1
> Flying
> {2}, Return a land you control to its owner's hand: Draw a card, then discard a card.

---

### C058
**Rivaz of the Claw** {1}{B}{R} — Legendary Creature — Lizard Warlock 3/3
> Menace
> {T}: Add two mana in any combination of colors. Spend this mana only to cast Dragon creature spells.
> Once during each of your turns, you may cast a Dragon creature spell from your graveyard.
> Whenever you cast a Dragon creature spell from your graveyard, it gains "When this creature dies, exile it."

The engine says it looks for: `has:dragon`, `discard`, `mill`

**P058a** — for `has:dragon` the engine would bring:
**Thrakkus the Butcher** {3}{R}{G} — Legendary Creature — Dragon Peasant 3/4
> Trample
> Whenever Thrakkus attacks, double the power of each Dragon you control until end of turn.

**P058b** — for `has:dragon` the engine would bring:
**Preyseizer Dragon** {4}{R}{R} — Creature — Dragon 4/4
> Flying
> Devour 2 (As this creature enters, you may sacrifice any number of creatures. It enters with twice that many +1/+1 counters on it.)
> Whenever this creature attacks, it deals damage to any target equal to the number of +1/+1 counters on this creature.

**P058c** — for `mill` the engine would bring:
**Primal Witchstalker** {1}{B}{G} — Creature — Wolf 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill four cards. When you do, return target land card from your graveyard to the battlefield tapped. (To mill four cards, put the top four cards of your library into your graveyard.)

**P058d** — for `mill` the engine would bring:
**Returned Reveler** {1}{B} — Creature — Zombie Satyr 1/3
> When this creature dies, each player mills three cards.

**P058e** — for `discard` the engine would bring:
**Scarlet Spider, Kaine** {B}{R} — Legendary Creature — Spider Human Hero 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When Scarlet Spider enters, you may discard a card. If you do, put a +1/+1 counter on him.
> Mayhem {B/R} (You may cast this card from your graveyard for {B/R} if you discarded it this turn. Timing rules still apply.)

**P058f** — for `discard` the engine would bring:
**Zombie Infestation** {1}{B} — Enchantment
> Discard two cards: Create a 2/2 black Zombie creature token.

---

### C140
**Krenko, Tin Street Kingpin** {2}{R} — Legendary Creature — Goblin 1/2
> Whenever Krenko attacks, put a +1/+1 counter on it, then create a number of 1/1 red Goblin creature tokens equal to Krenko's power.

The engine says it looks for: `counter-giver`, `buff`

**P140a** — for `buff` the engine would bring:
**Make Your Mark** {R/W} — Instant
> Target creature gets +1/+0 until end of turn. When that creature dies this turn, create a 3/2 red and white Spirit creature token.

**P140b** — for `buff` the engine would bring:
**Nyxborn Rollicker** {R} — Enchantment Creature — Satyr 1/1
> Bestow {1}{R} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
> Enchanted creature gets +1/+1.

**P140c** — for `counter-giver` the engine would bring:
**Turtle Van** {3} — Artifact — Vehicle 4/4
> Whenever this Vehicle attacks, put a +1/+1 counter on target creature that crewed it this turn. Then if that creature is a Mutant, Ninja, or Turtle, double the number of +1/+1 counters on it.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P140d** — for `counter-giver` the engine would bring:
**Mm'menon, Uthros Exile** {1}{U}{R} — Legendary Creature — Jellyfish Advisor 1/3
> Flying
> Whenever an artifact you control enters, put a +1/+1 counter on target creature.
