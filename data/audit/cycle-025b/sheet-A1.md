# Pairing audit cycle-025b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-025b/A1.txt.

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

### C001
**Ghired, Conclave Exile** {2}{R}{G}{W} — Legendary Creature — Human Shaman 2/5
> When Ghired enters, create a 4/4 green Rhino creature token with trample.
> Whenever Ghired attacks, populate. The token enters tapped and attacking. (To populate, create a token that's a copy of a creature token you control.)

The engine says it looks for: `tokens`, `fixing`, `big-tokens`

**P001a** — for `big-tokens` the engine would bring:
**Hostility** {3}{R}{R}{R} — Creature — Elemental Incarnation 6/6
> Haste
> If a spell you control would deal damage to an opponent, prevent that damage. Create a 3/1 red Elemental Shaman creature token with haste for each 1 damage prevented this way.
> When Hostility is put into a graveyard from anywhere, shuffle it into its owner's library.

**P001b** — for `big-tokens` the engine would bring:
**Hologram Stalker** {4}{G}{G} — Creature — Hirogen Warrior 2/2
> When this creature enters, return target permanent card from your graveyard to your hand.
> Whenever a card leaves your graveyard, create a 3/3 colorless Illusion artifact creature token. This ability triggers only once each turn.

**P001c** — for `fixing` the engine would bring:
**Buried Treasure** {2} — Artifact — Treasure
> {T}, Sacrifice this artifact: Add one mana of any color.
> {5}, Exile this card from your graveyard: Discover 5. Activate only as a sorcery. (Exile cards from the top of your library until you exile a nonland card with mana value 5 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

**P001d** — for `fixing` the engine would bring:
**Trace of Abundance** {R/W}{G} — Enchantment — Aura
> Enchant land
> Enchanted land has shroud. (It can't be the target of spells or abilities.)
> Whenever enchanted land is tapped for mana, its controller adds an additional one mana of any color.

**P001e** — for `tokens` the engine would bring:
**Hornet Cannon** {4} — Artifact
> {3}, {T}: Create a 1/1 colorless Insect artifact creature token with flying and haste named Hornet. Destroy it at the beginning of the next end step.

**P001f** — for `tokens` the engine would bring:
**Sapling Nursery** {6}{G}{G} — Enchantment
> Affinity for Forests (This spell costs {1} less to cast for each Forest you control.)
> Landfall — Whenever a land you control enters, create a 3/4 green Treefolk creature token with reach.
> {1}{G}, Exile this enchantment: Treefolk and Forests you control gain indestructible until end of turn.

---

### C002
**Meatsqueak, Hoard Lord** {2}{G} — Legendary Creature — Squirrel 2/3
> Whenever another creature dies, create a Food token. This ability triggers only once each turn. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> For every seven Foods you control, Squirrels you control get +3/+3.

The engine says it looks for: `tokens`, `tribe-squirrel`, `sac-outlet`, `food`, `kill`

**P002a** — for `sac-outlet` the engine would bring:
**Gorger Wurm** {3}{R}{G} — Creature — Wurm 5/5
> Devour 1 (As this creature enters, you may sacrifice any number of creatures. It enters with that many +1/+1 counters on it.)

**P002b** — for `sac-outlet` the engine would bring:
**Skullmulcher** {4}{G} — Creature — Elemental 3/3
> Devour 1 (As this creature enters, you may sacrifice any number of creatures. It enters with that many +1/+1 counters on it.)
> When this creature enters, draw a card for each creature it devoured.

**P002c** — for `food` the engine would bring:
**Ice Cream Kitty** {1}{B/G} — Artifact Creature — Food Cat Mutant 1/3
> {2}, Sacrifice another creature or token: Draw a card. Activate only as a sorcery.
> {2}, {T}, Sacrifice this creature: You gain 3 life.

**P002d** — for `food` the engine would bring:
**Bakersbane Duo** {1}{G} — Creature — Squirrel Raccoon 2/2
> When this creature enters, create a Food token.
> Whenever you expend 4, this creature gets +1/+1 until end of turn. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)

**P002e** — for `tribe-squirrel` the engine would bring:
**Chatterstorm** {1}{G} — Sorcery
> Create a 1/1 green Squirrel creature token.
> Storm (When you cast this spell, copy it for each spell cast before it this turn.)

**P002f** — for `tribe-squirrel` the engine would bring:
**Webweaver Changeling** {3}{G}{G} — Creature — Shapeshifter 3/5
> Changeling (This card is every creature type.)
> Reach
> When this creature enters, if there are three or more creature cards in your graveyard, you gain 5 life.

---

### C003
**Daybreak Ranger // Nightfall Predator** {2}{G} — Creature — Human Archer Ranger Werewolf // Creature — Werewolf 2/2
> {T}: This creature deals 2 damage to target creature with flying.
> At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // {R}, {T}: This creature fights target creature. (Each deals damage equal to its power to the other.)
> At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

The engine says it looks for: `flash`

**P003a** — for `flash` the engine would bring:
**Entish Restoration** {2}{G} — Instant
> Sacrifice a land. Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle. If you control a creature with power 4 or greater, instead search your library for up to three basic land cards, put them onto the battlefield tapped, then shuffle.

**P003b** — for `flash` the engine would bring:
**Titanic Brawl** {1}{G} — Instant
> This spell costs {1} less to cast if it targets a creature you control with a +1/+1 counter on it.
> Target creature you control fights target creature you don't control. (Each deals damage equal to its power to the other.)

---

### C004
**Merfolk Coralsmith** {2}{U} — Creature — Merfolk 2/3
> {1}: This creature gets +1/-1 until end of turn.
> When this creature dies, scry 2.

The engine says it looks for: `sac-outlet`

**P004a** — for `sac-outlet` the engine would bring:
**Saw** {2} — Artifact — Equipment
> Equipped creature gets +2/+0.
> Whenever equipped creature attacks, you may sacrifice a permanent other than that creature or this Equipment. If you do, draw a card.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P004b** — for `sac-outlet` the engine would bring:
**Carnage Altar** {2} — Artifact
> {3}, Sacrifice a creature: Draw a card.

---

### C005
**Muse Vortex** {X}{U}{U} — Sorcery
> Exile the top X cards of your library. You may cast an instant or sorcery spell with mana value X or less from among them without paying its mana cost. Then put the exiled instant and sorcery cards that weren't cast this way into your hand and the rest on the bottom of your library in a random order.

The engine says it looks for: `spells`

**P005a** — for `spells` the engine would bring:
**Voyage's End** {1}{U} — Instant
> Return target creature to its owner's hand. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P005b** — for `spells` the engine would bring:
**Suppression Ray // Orderly Plaza** {3}{W/U}{W/U} — Sorcery // Land
> Tap all creatures target player controls. You may pay any amount of {E}. If you do, choose up to that many creatures tapped this way. Put a stun counter on each of them. (If a permanent with a stun counter would become untapped, remove one from it instead.) // This land enters tapped.
> {T}: Add {W} or {U}.

---

### C006
**Kheru Lich Lord** {3}{B}{G}{U} — Creature — Zombie Wizard 4/4
> At the beginning of your upkeep, you may pay {2}{B}. If you do, return a creature card at random from your graveyard to the battlefield. It gains flying, trample, and haste. Exile that card at the beginning of your next end step. If it would leave the battlefield, exile it instead of putting it anywhere else.

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:creature+mv>=5`, `fixing`

**P006a** — for `graveyard` the engine would bring:
**Umbral Collar Zealot** {1}{B} — Creature — Human Cleric 3/2
> Sacrifice another creature or artifact: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P006b** — for `graveyard` the engine would bring:
**Serum-Core Chimera** {2}{U}{R} — Creature — Phyrexian Chimera 2/4
> Flying
> Whenever you cast a noncreature spell, put an oil counter on this creature.
> Remove three oil counters from this creature: Draw a card. Then you may discard a nonland card. When you discard a card this way, this creature deals 3 damage to target creature or planeswalker. Activate only as a sorcery.

**P006c** — for `has:creature+mv>=5` the engine would bring:
**Foot Ninjas** {4}{W/B}{W/B} — Creature — Human Ninja 5/5
> Sneak {3}{W/B} (You may cast this spell for {3}{W/B} if you also return an unblocked attacker you control to hand during the declare blockers step. It enters tapped and attacking.)
> When this creature enters, you gain 3 life.

**P006d** — for `has:creature+mv>=5` the engine would bring:
**Sakashima's Protege** {4}{U}{U} — Creature — Shapeshifter 3/1
> Flash
> Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
> You may have this creature enter as a copy of any permanent that entered this turn.

**P006e** — for `fixing` the engine would bring:
**Valley Rannet** {4}{R}{G} — Creature — Beast 6/3
> Mountaincycling {2}, forestcycling {2} ({2}, Discard this card: Search your library for a Mountain or Forest card, reveal it, put it into your hand, then shuffle.)

**P006f** — for `fixing` the engine would bring:
**Starting Column** {3} — Artifact
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {T}: Add one mana of any color.
> Max speed — {T}, Sacrifice this artifact: Draw two cards, then discard a card.

---

### C007
**Gimli, Counter of Kills** {3}{R} — Legendary Creature — Dwarf Warrior 4/3
> Trample
> Whenever a creature an opponent controls dies, Gimli deals 1 damage to that creature's controller.

The engine says it looks for: `kill`

**P007a** — for `kill` the engine would bring:
**Crystalline Entity** {8} — Artifact Creature — Elemental 7/7
> Flying
> When this creature enters, if you cast it, destroy all nonartifact creatures.

**P007b** — for `kill` the engine would bring:
**Barrage of Boulders** {2}{R} — Sorcery
> Barrage of Boulders deals 1 damage to each creature you don't control.
> Ferocious — If you control a creature with power 4 or greater, creatures can't block this turn.

---

### C008
**Surtland Flinger** {3}{R}{R} — Creature — Giant Berserker 4/6
> Whenever this creature attacks, you may sacrifice another creature. When you do, this creature deals damage equal to the sacrificed creature's power to any target. If the sacrificed creature was a Giant, this creature deals twice that much damage instead.

The engine says it looks for: `tribe-giant`, `death-payoff`

**P008a** — for `death-payoff` the engine would bring:
**Galvanic Juggernaut** {4} — Artifact Creature — Juggernaut 5/5
> This creature attacks each combat if able.
> This creature doesn't untap during your untap step.
> Whenever another creature dies, untap this creature.

**P008b** — for `death-payoff` the engine would bring:
**Body Dropper** {B}{R} — Creature — Devil Warrior 2/2
> Whenever you sacrifice another creature, put a +1/+1 counter on this creature.
> {B}{R}, Sacrifice another creature: This creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)

**P008c** — for `tribe-giant` the engine would bring:
**Prophetic Titan** {4}{U}{R} — Creature — Giant Wizard 4/4
> Delirium — When this creature enters, choose one. If there are four or more card types among cards in your graveyard, choose both instead.
> • This creature deals 4 damage to any target.
> • Look at the top four cards of your library. Put one of them into your hand and the rest on the bottom of your library in a random order.

**P008d** — for `tribe-giant` the engine would bring:
**Bre of Clan Stoutarm** {2}{R}{W} — Legendary Creature — Giant Warrior 4/4
> {1}{W}, {T}: Another target creature you control gains flying and lifelink until end of turn.
> At the beginning of your end step, if you gained life this turn, exile cards from the top of your library until you exile a nonland card. You may cast that card without paying its mana cost if the spell's mana value is less than or equal to the amount of life you gained this turn. Otherwise, put it into your hand.

---

### C009
**Valley Floodcaller** {2}{U} — Creature — Otter Wizard 2/2
> Flash
> You may cast noncreature spells as though they had flash.
> Whenever you cast a noncreature spell, Birds, Frogs, Otters, and Rats you control get +1/+1 until end of turn. Untap them.

The engine says it looks for: `tribe-bird|frog|otter|rat`, `noncreature`

**P009a** — for `tribe-bird|frog|otter|rat` the engine would bring:
**Mind Meanderer** {3}{G}{U}{U} — Creature — Bird Fish Illusion 4/4
> Flying
> This creature has vigilance as long as you control a Jace planeswalker.
> When this creature enters, it fights up to one target creature an opponent controls. (Each deals damage equal to its power to the other.)

**P009b** — for `tribe-bird|frog|otter|rat` the engine would bring:
**Battlewing Mystic** {1}{U} — Creature — Bird Wizard 2/1
> Kicker {R} (You may pay an additional {R} as you cast this spell.)
> Flying
> When this creature enters, if it was kicked, discard your hand, then draw two cards.

**P009c** — for `noncreature` the engine would bring:
**Nuka-Nuke Launcher** {2} — Artifact — Equipment
> Equipped creature gets +3/+0 and has intimidate. (It can't be blocked except by artifact creatures and/or creatures that share a color with it.)
> Whenever equipped creature attacks, until the end of defending player's next turn, that player gets two rad counters whenever they cast a spell.
> Equip {3}

**P009d** — for `noncreature` the engine would bring:
**Cryogenic Stasis** {1}{U} — Instant
> Tap target creature and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
> Draw a card.

---

### C010
**Embodiment of Insight** {4}{G} — Creature — Elemental 4/4
> Vigilance
> Land creatures you control have vigilance.
> Landfall — Whenever a land you control enters, you may have target land you control become a 3/3 Elemental creature with haste until end of turn. It's still a land.

The engine says it looks for: `landfall`, `land-creatures`

**P010a** — for `land-creatures` the engine would bring:
**Rebellious Captives** {1}{G} — Creature — Human Peasant Ally 2/2
> Exhaust — {6}: Put two +1/+1 counters on this creature, then earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped. Activate each exhaust ability only once.)

**P010b** — for `land-creatures` the engine would bring:
**Brave the Wilds** {G} — Sorcery
> Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
> If this spell was bargained, target land you control becomes a 3/3 Elemental creature with haste that's still a land.
> Search your library for a basic land card, reveal it, put it into your hand, then shuffle.

**P010c** — for `landfall` the engine would bring:
**Titania's Command** {4}{G}{G} — Sorcery
> Choose two —
> • Exile target player's graveyard. You gain 1 life for each card exiled this way.
> • Search your library for up to two land cards, put them onto the battlefield tapped, then shuffle.
> • Create two 2/2 green Bear creature tokens.
> • Put two +1/+1 counters on each creature you control.

**P010d** — for `landfall` the engine would bring:
**Shared Roots** {1}{G} — Sorcery — Lesson
> Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

---

### C011
**Faramir, Field Commander** {3}{W} — Legendary Creature — Human Soldier 3/3
> At the beginning of your end step, if a creature died under your control this turn, draw a card.
> Whenever the Ring tempts you, if you chose a creature other than Faramir as your Ring-bearer, create a 1/1 white Human Soldier creature token.

The engine says it looks for: `ring`, `sac-outlet`

**P011a** — for `sac-outlet` the engine would bring:
**Ravenous Amulet** {2} — Artifact
> {1}, {T}, Sacrifice a creature: Draw a card and put a soul counter on this artifact. Activate only as a sorcery.
> {4}, {T}, Sacrifice this artifact: Each opponent loses life equal to the number of soul counters on this artifact.

**P011b** — for `sac-outlet` the engine would bring:
**Etchings of the Chosen** {1}{W}{B} — Enchantment
> As this enchantment enters, choose a creature type.
> Creatures you control of the chosen type get +1/+1.
> {1}, Sacrifice a creature of the chosen type: Target creature you control gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

**P011c** — for `ring` the engine would bring:
**Frodo Baggins** {G}{W} — Legendary Creature — Halfling Scout 1/3
> Whenever Frodo Baggins or another legendary creature you control enters, the Ring tempts you.
> As long as Frodo Baggins is your Ring-bearer, it must be blocked if able.

**P011d** — for `ring` the engine would bring:
**Took Reaper** {1}{W} — Creature — Halfling Peasant 2/1
> When this creature dies, the Ring tempts you.

---

### C012
**Marneus Calgar** {2}{W}{U}{B} — Legendary Creature — Astartes Warrior 3/5
> Double strike
> Master Tactician — Whenever one or more tokens you control enter, draw a card.
> Chapter Master — {6}: Create two 2/2 white Astartes Warrior creature tokens with vigilance.

The engine says it looks for: `tokens`, `fixing`, `buff`, `artifact-tokens`

**P012a** — for `fixing` the engine would bring:
**Namazu Trader** {3}{B} — Creature — Fish Citizen 3/4
> When this creature enters, you lose 1 life and create a Treasure token.
> Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P012b** — for `fixing` the engine would bring:
**Mimic** {2} — Artifact — Treasure
> {T}, Sacrifice this artifact: Add one mana of any color.
> {2}: This artifact becomes a Shapeshifter artifact creature with base power and toughness 3/3 until end of turn.

**P012c** — for `artifact-tokens` the engine would bring:
**Bill the Pony** {3}{W} — Legendary Creature — Horse 1/4
> When Bill the Pony enters, create two Food tokens. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> Sacrifice a Food: Until end of turn, target creature you control assigns combat damage equal to its toughness rather than its power.

**P012d** — for `artifact-tokens` the engine would bring:
**Fake Your Own Death** {1}{B} — Instant
> Until end of turn, target creature gets +2/+0 and gains "When this creature dies, return it to the battlefield tapped under its owner's control and you create a Treasure token." (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P012e** — for `buff` the engine would bring:
**Presumed Dead** {1}{B} — Instant
> Until end of turn, target creature gets +2/+0 and gains "When this creature dies, return it to the battlefield under its owner's control and suspect it." (A suspected creature has menace and can't block.)

**P012f** — for `buff` the engine would bring:
**Squee's Embrace** {R}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2.
> When enchanted creature dies, return that card to its owner's hand.

---

### C013
**Ringwraiths** {4}{B}{B} — Creature — Wraith Knight 5/5
> When this creature enters, target creature an opponent controls gets -3/-3 until end of turn. If that creature is legendary, its controller loses 3 life.
> When the Ring tempts you, return this card from your graveyard to your hand.

The engine says it looks for: `ring`, `discard`, `mill`

**P013a** — for `mill` the engine would bring:
**Corpse Appraiser** {U}{B}{R} — Creature — Vampire Rogue 3/3
> When this creature enters, exile up to one target creature card from a graveyard. If a card is put into exile this way, look at the top three cards of your library, then put one of those cards into your hand and the rest into your graveyard.

**P013b** — for `mill` the engine would bring:
**Mind Drill Assailant** {2}{U/B}{U/B} — Creature — Rat Warlock 2/5
> Threshold — As long as there are seven or more cards in your graveyard, this creature gets +3/+0.
> {2}{U/B}: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P013c** — for `ring` the engine would bring:
**Gollum's Bite** {B} — Instant
> Target creature gets -2/-2 until end of turn.
> {3}{B}, Exile this card from your graveyard: The Ring tempts you. Activate only as a sorcery.

**P013d** — for `ring` the engine would bring:
**Gollum, Patient Plotter** {1}{B} — Legendary Creature — Halfling Horror 3/1
> When Gollum leaves the battlefield, the Ring tempts you.
> {B}, Sacrifice a creature: Return this card from your graveyard to your hand. Activate only as a sorcery.

**P013e** — for `discard` the engine would bring:
**Katara, Seeking Revenge** {3}{U/B} — Legendary Creature — Human Warrior Ally 3/3
> As an additional cost to cast this spell, you may waterbend {2}. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)
> When Katara enters, draw a card, then discard a card unless her additional cost was paid.
> Katara gets +1/+1 for each Lesson card in your graveyard.

**P013f** — for `discard` the engine would bring:
**Call the Bloodline** {1}{B} — Enchantment
> {1}, Discard a card: Create a 1/1 black Vampire Knight creature token with lifelink. Activate only once each turn.

---

### C014
**Qasali Pridemage** {G}{W} — Creature — Cat Wizard 2/2
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
> {1}, Sacrifice this creature: Destroy target artifact or enchantment.

The engine says it looks for: `attacks-alone`, `evasion`

**P014a** — for `attacks-alone` the engine would bring:
**Asari Captain** {3}{R}{W} — Creature — Human Samurai 4/3
> Haste
> Whenever a Samurai or Warrior you control attacks alone, it gets +1/+0 until end of turn for each Samurai or Warrior you control.

**P014b** — for `attacks-alone` the engine would bring:
**Thoughtweft Imbuer** {3}{W} — Creature — Kithkin Advisor 0/5
> Whenever a creature you control attacks alone, it gets +X/+X until end of turn, where X is the number of Kithkin you control.

**P014c** — for `evasion` the engine would bring:
**Pili-Pala** {2} — Artifact Creature — Scarecrow 1/1
> Flying
> {2}, {Q}: Add one mana of any color. ({Q} is the untap symbol.)

**P014d** — for `evasion` the engine would bring:
**Soltari Foot Soldier** {W} — Creature — Soltari Soldier 1/1
> Shadow (This creature can block or be blocked by only creatures with shadow.)

---

### C015
**Merchant of Many Hats** {1}{B} — Creature — Human Peasant Ally 2/2
> {2}{B}: Return this card from your graveyard to your hand.

The engine says it looks for: `discard`, `mill`

**P015a** — for `discard` the engine would bring:
**Marsh Crocodile** {2}{U}{B} — Creature — Crocodile 4/4
> When this creature enters, return a blue or black creature you control to its owner's hand.
> When this creature enters, each player discards a card.

**P015b** — for `discard` the engine would bring:
**Moria Scavenger** {1}{B}{R} — Creature — Orc Rogue 1/4
> Deathtouch, haste
> {T}, Discard a card: Draw a card. If the discarded card was a creature card, amass Orcs 1. (Put a +1/+1 counter on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

**P015c** — for `mill` the engine would bring:
**Glowspore Shaman** {B}{G} — Creature — Elf Shaman 3/1
> When this creature enters, mill three cards. You may put a land card from your graveyard on top of your library. (To mill a card, put the top card of your library into your graveyard.)

**P015d** — for `mill` the engine would bring:
**Polygraph Orb** {4}{B} — Artifact
> When this artifact enters, look at the top four cards of your library. Put two of them into your hand and the rest into your graveyard. You lose 2 life.
> {2}, {T}, Collect evidence 3: Each opponent loses 3 life unless they discard a card or sacrifice a creature. (To collect evidence 3, exile cards with total mana value 3 or greater from your graveyard.)

---

### C016
**Rescue Skiff** {5}{W} — Artifact — Spacecraft 5/6
> When this Spacecraft enters, return target creature or enchantment card from your graveyard to the battlefield.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 10+.)
> 10+ | Flying

The engine says it looks for: `graveyard`, `discard`, `mill`, `has:creature+mv>=5`, `proliferate`

**P016a** — for `proliferate` the engine would bring:
**Atraxa, Praetors' Voice** {G}{W}{U}{B} — Legendary Creature — Phyrexian Angel Horror 4/4
> Flying, vigilance, deathtouch, lifelink
> At the beginning of your end step, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P016b** — for `proliferate` the engine would bring:
**Grateful Apparition** {1}{W} — Creature — Spirit 1/1
> Flying
> Whenever this creature deals combat damage to a player or planeswalker, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P016c** — for `discard` the engine would bring:
**Goldmeadow Lookout** {3}{W} — Creature — Kithkin Spellshaper 2/2
> {W}, {T}, Discard a card: Create a 1/1 white Kithkin Soldier creature token named Goldmeadow Harrier. It has "{W}, {T}: Tap target creature."

**P016d** — for `discard` the engine would bring:
**Chivalric Alliance** {1}{W} — Enchantment
> Whenever you attack with two or more creatures, draw a card.
> {2}, Discard a card: Create a 2/2 white and blue Knight creature token with vigilance.

**P016e** — for `graveyard` the engine would bring:
**Shore Lurker** {3}{W} — Creature — Merfolk Scout 3/3
> Flying
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P016f** — for `graveyard` the engine would bring:
**Celebrate the Mountain-king** {3}{W} — Enchantment
> When this enchantment enters, for each opponent, exile up to one target nonland permanent that player controls until this enchantment leaves the battlefield.
> When this enchantment enters, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

---

### C017
**Scourge of the Skyclaves** {1}{B} — Creature — Demon */*
> Kicker {4}{B}
> When you cast this spell, if it was kicked, each player loses half their life, rounded up.
> Scourge of the Skyclaves's power and toughness are each equal to 20 minus the highest life total among players.

The engine says it looks for: `speed`

**P017a** — for `speed` the engine would bring:
**Mutant Surveyor** {2}{B} — Creature — Mutant Scout 2/3
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {2}: This creature gets +1/+1 until end of turn.
> Max speed — {3}, Exile this card from your graveyard: Draw a card.

**P017b** — for `speed` the engine would bring:
**Gastal Raider** {2}{B} — Creature — Vampire Rogue 2/1
> Start your engines!
> When this creature enters, target opponent reveals their hand. You choose an instant or sorcery card from it. That player discards that card.
> Max speed — This creature gets +1/+1 and has menace.

---

### C018
**Kozilek's Sentinel** {1}{R} — Creature — Eldrazi Drone 1/4
> Devoid (This card has no color.)
> Whenever you cast a colorless spell, this creature gets +1/+0 until end of turn.

The engine says it looks for: `colorless`

**P018a** — for `colorless` the engine would bring:
**Chromatic Sphere** {1} — Artifact
> {1}, {T}, Sacrifice this artifact: Add one mana of any color. Draw a card. (Activate only as an instant.)

**P018b** — for `colorless` the engine would bring:
**Tormentor's Trident** {2} — Artifact — Equipment
> Equipped creature gets +3/+0 and attacks each combat if able.
> Equip {3}

---

### C019
**Chandra, Heart of Fire** {3}{R}{R} — Legendary Planeswalker — Chandra
> +1: Discard your hand, then exile the top three cards of your library. Until end of turn, you may play cards exiled this way.
> +1: Chandra deals 2 damage to any target.
> −9: Search your graveyard and library for any number of red instant and/or sorcery cards, exile them, then shuffle. You may cast them this turn. Add six {R}.

The engine says it looks for: `graveyard-ability`

**P019a** — for `graveyard-ability` the engine would bring:
**Wild Ride** {R} — Sorcery
> Target creature gets +3/+0 and gains haste until end of turn.
> Harmonize {4}{R} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

**P019b** — for `graveyard-ability` the engine would bring:
**Dire-Strain Rampage** {1}{R}{G} — Sorcery
> Destroy target artifact, enchantment, or land. If a land was destroyed this way, its controller may search their library for up to two basic land cards, put them onto the battlefield tapped, then shuffle. Otherwise, its controller may search their library for a basic land card, put it onto the battlefield tapped, then shuffle.
> Flashback {3}{R}{G}

---

### C020
**Verdant Sun's Avatar** {5}{G}{G} — Creature — Dinosaur Avatar 5/5
> Whenever this creature or another creature you control enters, you gain life equal to that creature's toughness.

The engine says it looks for: `high-toughness`, `tokens`

**P020a** — for `high-toughness` the engine would bring:
**Spire Golem** {6} — Artifact Creature — Golem 2/4
> Affinity for Islands (This spell costs {1} less to cast for each Island you control.)
> Flying

**P020b** — for `high-toughness` the engine would bring:
**Sylvok Replica** {3} — Artifact Creature — Shaman 1/3
> {G}, Sacrifice this creature: Destroy target artifact or enchantment.

**P020c** — for `tokens` the engine would bring:
**Thallid Germinator** {2}{G} — Creature — Fungus 2/2
> At the beginning of your upkeep, put a spore counter on this creature.
> Remove three spore counters from this creature: Create a 1/1 green Saproling creature token.
> Sacrifice a Saproling: Target creature gets +1/+1 until end of turn.

**P020d** — for `tokens` the engine would bring:
**Coursers' Accord** {4}{G}{W} — Sorcery
> Create a 3/3 green Centaur creature token, then populate. (Create a token that's a copy of a creature token you control.)

---

### C021
**Roxxon Brutes** {4}{B} — Creature — Human Berserker Villain 4/4
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever you draw your second card each turn, put a +1/+1 counter on target creature.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

The engine says it looks for: `extra-draw`

**P021a** — for `extra-draw` the engine would bring:
**Ancient Craving** {3}{B} — Sorcery
> You draw three cards and you lose 3 life.

**P021b** — for `extra-draw` the engine would bring:
**Witch's Cauldron** {B} — Artifact
> {1}{B}, {T}, Sacrifice a creature: You gain 1 life and draw a card.

---

### C022
**Dread Charge** {3}{B} — Sorcery
> Black creatures you control can't be blocked this turn except by black creatures.

The engine says it looks for: `saboteur`, `has:creature+black`

**P022a** — for `saboteur` the engine would bring:
**Festerleech** {B} — Creature — Zombie Leech 1/1
> Whenever this creature deals combat damage to a player, you mill two cards.
> {1}{B}: This creature gets +2/+2 until end of turn. Activate only once each turn.

**P022b** — for `saboteur` the engine would bring:
**Haunted Cadaver** {3}{B} — Creature — Zombie 2/2
> Whenever this creature deals combat damage to a player, you may sacrifice it. If you do, that player discards three cards.
> Morph {1}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P022c** — for `has:creature+black` the engine would bring:
**Sanity Gnawers** {1}{B}{R} — Creature — Rat 1/1
> When this creature enters, target player discards a card at random.

**P022d** — for `has:creature+black` the engine would bring:
**Stingblade Assassin** {3}{B} — Creature — Faerie Assassin 3/1
> Flash
> Flying
> When this creature enters, destroy target creature an opponent controls that was dealt damage this turn.

---

### C023
**The Filigree Sylex** {2} — Legendary Artifact
> {T}: Put an oil counter on The Filigree Sylex.
> {T}, Sacrifice The Filigree Sylex: Destroy each nonland permanent with mana value equal to the number of oil counters on The Filigree Sylex.
> {T}, Remove ten oil counters from among permanents you control and sacrifice The Filigree Sylex: It deals 10 damage to any target.

The engine says it looks for: `oil`, `proliferate`

**P023a** — for `oil` the engine would bring:
**Exuberant Fuseling** {R} — Creature — Phyrexian Goblin Warrior 0/1
> Trample
> This creature gets +1/+0 for each oil counter on it.
> When this creature enters and whenever another creature or artifact you control is put into a graveyard from the battlefield, put an oil counter on this creature.

**P023b** — for `oil` the engine would bring:
**Atraxa's Skitterfang** {3} — Artifact Creature — Phyrexian Insect 2/2
> This creature enters with three oil counters on it.
> At the beginning of combat on your turn, you may remove an oil counter from this creature. When you do, target creature you control gains your choice of flying, vigilance, deathtouch, or lifelink until end of turn.

**P023c** — for `proliferate` the engine would bring:
**Copper Longlegs** {1}{G} — Creature — Phyrexian Spider 1/3
> Reach
> {1}{G}, Sacrifice this creature: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P023d** — for `proliferate` the engine would bring:
**Steady Progress** {2}{U} — Instant
> Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Draw a card.

---

### C024
**Serpent of the Pass** {5}{U}{U} — Creature — Serpent 6/5
> If there are three or more Lesson cards in your graveyard, you may cast this spell as though it had flash.
> This spell costs {1} less to cast for each noncreature, nonland card in your graveyard.

The engine says it looks for: `graveyard`, `noncreature`, `lessons`, `mill`, `discard`

**P024a** — for `lessons` the engine would bring:
**Abandon Attachments** {1}{U/R} — Instant — Lesson
> You may discard a card. If you do, draw two cards.

**P024b** — for `lessons` the engine would bring:
**Whirlwind Technique** {4}{U}{U} — Instant — Lesson
> Target player draws two cards, then discards a card.
> Airbend up to two target creatures. (To airbend a creature, exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)

**P024c** — for `noncreature` the engine would bring:
**Blast of Genius** {4}{U}{R} — Sorcery
> Choose any target. Draw three cards, then discard a card. Blast of Genius deals damage equal to the discarded card's mana value to that permanent or player.

**P024d** — for `noncreature` the engine would bring:
**Tam's Resistance** {1}{G/U} — Sorcery
> Put a +1/+1 counter on up to one target creature. It gains vigilance until end of turn.
> Empower Jace 4. (Put four loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

**P024e** — for `graveyard` the engine would bring:
**Bard's Company** {2}{W}{U} — Creature — Human Citizen 2/3
> You may cast this spell as though it had flash if you control a Human.
> Other creatures you control get +1/+1.
> Whenever this creature enters or attacks, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

**P024f** — for `graveyard` the engine would bring:
**Wesley Crusher, Starfleet Cadet** {2}{U}{U} — Legendary Creature — Human Officer 2/2
> Flash
> When Wesley Crusher enters, choose two —
> • Counter target noncreature spell unless its controller pays {2}.
> • Return target creature with mana value 2 or less to its owner's hand.
> • Target creature can't be blocked this turn.
> • Target player draws two cards, then discards two cards.

---

### C025
**Tough Cookie** {1}{G} — Artifact Creature — Food Golem 2/2
> When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {2}{G}: Until end of turn, target noncreature artifact you control becomes a 4/4 artifact creature.
> {2}, {T}, Sacrifice this creature: You gain 3 life.

The engine says it looks for: `artifacts`

**P025a** — for `artifacts` the engine would bring:
**Spellbinder** {3} — Artifact — Equipment
> Imprint — When this Equipment enters, you may exile an instant card from your hand.
> Whenever equipped creature deals combat damage to a player, you may copy the exiled card. If you do, you may cast the copy without paying its mana cost.
> Equip {4}

**P025b** — for `artifacts` the engine would bring:
**Screaming Shield** {1} — Artifact — Equipment
> Equipped creature gets +0/+3 and has "{2}, {T}: Target player mills three cards."
> Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

---

### C026
**Warchanter Skald** {2}{W} — Creature — Dwarf Cleric 2/3
> Whenever this creature becomes tapped, if it's enchanted or equipped, create a 2/1 red Dwarf Berserker creature token.

The engine says it looks for: `equipment`, `vehicles`, `taps-own`

**P026a** — for `vehicles` the engine would bring:
**Dune Drifter** {X}{W}{B} — Artifact — Vehicle 3/3
> When this Vehicle enters, return target artifact or creature card with mana value X or less from your graveyard to the battlefield.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P026b** — for `vehicles` the engine would bring:
**Optimus Prime, Hero // Optimus Prime, Autobot Leader** {3}{U}{R}{W} — Legendary Artifact Creature — Robot // Legendary Artifact — Vehicle 4/8
> More Than Meets the Eye {2}{U}{R}{W} (You may cast this card converted for {2}{U}{R}{W}.)
> At the beginning of each end step, bolster 1. (Choose a creature with the least toughness among creatures you control and put a +1/+1 counter on it.)
> When Optimus Prime dies, return it to the battlefield converted under its owner's control. // Living metal (During your turn, this Vehicle is also a creature.)
> Trample
> Whenever you attack, bolster 2. The chosen creature gains trample until end of turn. When that creature deals combat damage to a player this turn, convert Optimus Prime.

**P026c** — for `taps-own` the engine would bring:
**Voyager Glidecar** {W} — Artifact — Vehicle 2/3
> When this Vehicle enters, scry 1.
> Tap three other untapped creatures you control: Until end of turn, this Vehicle becomes an artifact creature and gains flying. Put a +1/+1 counter on it.
> Crew 1

**P026d** — for `taps-own` the engine would bring:
**Adrestia** {3} — Legendary Artifact — Vehicle 4/3
> Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
> Whenever Adrestia attacks, if an Assassin crewed it this turn, draw a card. Adrestia becomes an Assassin in addition to its other types until end of turn.
> Crew 1

**P026e** — for `equipment` the engine would bring:
**Skeleton Key** {1} — Artifact — Equipment
> Equipped creature has skulk. (It can't be blocked by creatures with greater power.)
> Whenever equipped creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Equip {2}

**P026f** — for `equipment` the engine would bring:
**Flayer Husk** {1} — Artifact — Equipment
> Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
> Equipped creature gets +1/+1.
> Equip {2}

---

### C027
**Lullmage's Familiar** {1}{G}{U} — Creature — Beast 2/4
> {T}: Add {G} or {U}.
> Whenever you cast a kicked spell, you gain 2 life.

The engine says it looks for: `kicker`

**P027a** — for `kicker` the engine would bring:
**Blink of an Eye** {1}{U} — Instant
> Kicker {1}{U} (You may pay an additional {1}{U} as you cast this spell.)
> Return target nonland permanent to its owner's hand. If this spell was kicked, draw a card.

**P027b** — for `kicker` the engine would bring:
**Ana Battlemage** {2}{G} — Creature — Human Wizard 2/2
> Kicker {2}{U} and/or {1}{B} (You may pay an additional {2}{U} and/or {1}{B} as you cast this spell.)
> When this creature enters, if it was kicked with its {2}{U} kicker, target player discards three cards.
> When this creature enters, if it was kicked with its {1}{B} kicker, tap target untapped creature and that creature deals damage equal to its power to its controller.

---

### C028
**Legolas, Counter of Kills** {2}{G}{U} — Legendary Creature — Elf Archer 2/3
> Reach
> Whenever you scry, if Legolas is tapped, you may untap it. Do this only once each turn.
> Whenever a creature an opponent controls dies, put a +1/+1 counter on Legolas.

The engine says it looks for: `scry`, `kill`

**P028a** — for `scry` the engine would bring:
**Inga Rune-Eyes** {3}{U} — Legendary Creature — Human Wizard 3/3
> When Inga Rune-Eyes enters, scry 3.
> When Inga Rune-Eyes dies, draw three cards if three or more creatures died this turn.

**P028b** — for `scry` the engine would bring:
**Eyes Everywhere** {2}{U} — Enchantment
> At the beginning of your upkeep, scry 1.
> {5}{U}: Exchange control of this enchantment and target nonland permanent. Activate only as a sorcery.

**P028c** — for `kill` the engine would bring:
**Go Nuts!** {G} — Sorcery
> Teamwork 3 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 3 or more.)
> Choose one. If this spell was cast using teamwork, choose both instead.
> • Put a +1/+1 counter on target creature.
> • Target creature you control fights target creature an opponent controls.

**P028d** — for `kill` the engine would bring:
**Quarrel** {1}{G} — Instant
> Target creature you control deals damage equal to its power to target creature an opponent controls.

---

### C029
**Aether Revolt** {2}{R}{R} — Enchantment
> Revolt — As long as a permanent left the battlefield under your control this turn, if a source you control would deal noncombat damage to an opponent or a permanent an opponent controls, it deals that much damage plus 2 instead.
> Whenever you get one or more {E}, this enchantment deals that much damage to any target.

The engine says it looks for: `energy`, `has:card+sac-outlet|blink|artifact-tokens`

**P029a** — for `energy` the engine would bring:
**Reservoir Walker** {5} — Artifact Creature — Construct 3/3
> When this creature enters, you gain 3 life and get {E}{E}{E} (three energy counters).

**P029b** — for `energy` the engine would bring:
**Amped Raptor** {1}{R} — Creature — Dinosaur 2/1
> First strike
> When this creature enters, you get {E}{E} (two energy counters). Then if you cast it from your hand, exile cards from the top of your library until you exile a nonland card. You may cast that card by paying an amount of {E} equal to its mana value rather than paying its mana cost.

**P029c** — for `has:card+sac-outlet|blink|artifact-tokens` the engine would bring:
**Hangarback Walker** {X}{X} — Artifact Creature — Construct 0/0
> This creature enters with X +1/+1 counters on it.
> When this creature dies, create a 1/1 colorless Thopter artifact creature token with flying for each +1/+1 counter on this creature.
> {1}, {T}: Put a +1/+1 counter on this creature.

**P029d** — for `has:card+sac-outlet|blink|artifact-tokens` the engine would bring:
**Hell to Pay** {X}{R} — Sorcery
> Hell to Pay deals X damage to target creature. Create a number of tapped Treasure tokens equal to the amount of excess damage dealt to that creature this way.

---

### C030
**Firemind's Research** {U}{R} — Enchantment
> Whenever you cast an instant or sorcery spell, put a charge counter on this enchantment.
> {1}{U}, Remove two charge counters from this enchantment: Draw a card.
> {1}{R}, Remove five charge counters from this enchantment: It deals 5 damage to any target.

The engine says it looks for: `spells`, `proliferate`

**P030a** — for `spells` the engine would bring:
**Seize the Storm** {4}{R} — Sorcery
> Create a red Elemental creature token with trample and "This token's power and toughness are each equal to the number of instant and sorcery cards in your graveyard plus the number of cards with flashback you own in exile."
> Flashback {6}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P030b** — for `spells` the engine would bring:
**Mystic Speculation** {U} — Sorcery
> Buyback {2} (You may pay an additional {2} as you cast this spell. If you do, put this card into your hand as it resolves.)
> Scry 3. (Look at the top three cards of your library, then put any number of them on the bottom and the rest on top in any order.)

**P030c** — for `proliferate` the engine would bring:
**Viral Drake** {3}{U} — Creature — Phyrexian Drake 1/4
> Flying
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> {3}{U}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P030d** — for `proliferate` the engine would bring:
**Cacophony Scamp** {R} — Creature — Phyrexian Goblin Warrior 1/1
> Whenever this creature deals combat damage to a player, you may sacrifice it. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> When this creature dies, it deals damage equal to its power to any target.

---

### C031
**Aang, at the Crossroads // Aang, Destined Savior** {2}{G}{W}{U} — Legendary Creature — Human Avatar Ally // Legendary Creature — Avatar Ally 3/3
> Flying
> When Aang enters, look at the top five cards of your library. You may put a creature card with mana value 4 or less from among them onto the battlefield. Put the rest on the bottom of your library in a random order.
> When another creature you control leaves the battlefield, transform Aang at the beginning of the next upkeep. // Flying
> Land creatures you control have vigilance.
> At the beginning of combat on your turn, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

The engine says it looks for: `has:creature+mv<=4`, `land-creatures`, `fixing`, `sac-outlet`

**P031a** — for `fixing` the engine would bring:
**Kheru Goldkeeper** {1}{B}{G}{U} — Creature — Dragon 3/3
> Flying
> Whenever one or more cards leave your graveyard during your turn, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Renew — {2}{B}{G}{U}, Exile this card from your graveyard: Put two +1/+1 counters and a flying counter on target creature. Activate only as a sorcery.

**P031b** — for `fixing` the engine would bring:
**Dragonstorm Globe** {3} — Artifact
> Each Dragon you control enters with an additional +1/+1 counter on it.
> {T}: Add one mana of any color.

**P031c** — for `land-creatures` the engine would bring:
**Bitter Work** {1}{R}{G} — Enchantment
> Whenever you attack a player with one or more creatures with power 4 or greater, draw a card.
> Exhaust — {4}: Earthbend 4. Activate only during your turn. (Target land you control becomes a 0/0 creature with haste that's still a land. Put four +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped. Activate each exhaust ability only once.)

**P031d** — for `land-creatures` the engine would bring:
**Vengeant Earth** {1}{G} — Instant
> Target creature or land you control becomes a 4/4 Elemental creature with haste in addition to its other types until end of turn. It must be blocked this turn if able.

**P031e** — for `has:creature+mv<=4` the engine would bring:
**Brave Brawler** {1}{W} — Creature — Human Warrior Hero 2/1
> Lifelink
> Power-up — {4}{W}: Put two +1/+1 counters on this creature. (Activate each power-up ability only once. Reduce the cost by its mana cost if it entered this turn.)

**P031f** — for `has:creature+mv<=4` the engine would bring:
**Brinebarrow Intruder** {U} — Creature — Human Rogue 1/2
> Flash
> When this creature enters, target creature an opponent controls gets -2/-0 until end of turn.

---

### C032
**Floral Evoker** {2}{G} — Creature — Snake Druid 2/3
> Landfall — Whenever a land you control enters, put a +1/+1 counter on this creature.
> {G}, Discard a creature card: Return target land card from your graveyard to the battlefield tapped.

The engine says it looks for: `landfall`, `mill`, `discard`, `lands-in-graveyard`

**P032a** — for `discard` the engine would bring:
**Starting Column** {3} — Artifact
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {T}: Add one mana of any color.
> Max speed — {T}, Sacrifice this artifact: Draw two cards, then discard a card.

**P032b** — for `discard` the engine would bring:
**Gert and Old Lace, Runaways** {2}{R/G} — Legendary Creature — Human Dinosaur Hero 4/3
> Trample (This creature can deal excess combat damage to the player they're attacking.)
> When Gert and Old Lace enter, you may discard a card. If you do, search your library for a basic land card, reveal it, put it into your hand, then shuffle.

**P032c** — for `mill` the engine would bring:
**Ooze Patrol** {3}{G} — Creature — Ooze 2/2
> When this creature enters, mill two cards, then put a +1/+1 counter on this creature for each artifact and/or creature card in your graveyard. (To mill two cards, put the top two cards of your library into your graveyard.)

**P032d** — for `mill` the engine would bring:
**Grisly Salvage** {B}{G} — Instant
> Reveal the top five cards of your library. You may put a creature or land card from among them into your hand. Put the rest into your graveyard.

**P032e** — for `landfall` the engine would bring:
**Cavalier of Thorns** {2}{G}{G}{G} — Creature — Elemental Knight 5/6
> Reach
> When this creature enters, reveal the top five cards of your library. Put a land card from among them onto the battlefield and the rest into your graveyard.
> When this creature dies, you may exile it. If you do, put another target card from your graveyard on top of your library.

**P032f** — for `landfall` the engine would bring:
**Scout the Wilderness** {2}{G} — Sorcery
> Kicker {1}{W} (You may pay an additional {1}{W} as you cast this spell.)
> Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. If this spell was kicked, create two 1/1 white Soldier creature tokens.

---

### C033
**Wicked Wolf** {2}{G}{G} — Creature — Wolf 3/3
> When this creature enters, it fights up to one target creature you don't control.
> Sacrifice a Food: Put a +1/+1 counter on this creature. It gains indestructible until end of turn. Tap it.

The engine says it looks for: `food`

**P033a** — for `food` the engine would bring:
**Nutrient Block** {1} — Artifact — Food
> Indestructible (Effects that say "destroy" don't destroy this artifact.)
> {2}, {T}, Sacrifice this artifact: You gain 3 life.
> When this artifact is put into a graveyard from the battlefield, draw a card.

**P033b** — for `food` the engine would bring:
**Hot Dog Cart** {3} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {T}: Add one mana of any color.

---

### C034
**The Archimandrite** {2}{U}{R}{W} — Legendary Creature — Human Advisor 0/5
> At the beginning of your upkeep, you gain X life, where X is the number of cards in your hand minus 4.
> Whenever you gain life, each Advisor, Artificer, and Monk you control gains vigilance and gets +X/+0 until end of turn, where X is the amount of life you gained.
> Tap three untapped Advisors, Artificers, and/or Monks you control: Draw a card.

The engine says it looks for: `tribe-advisor|artificer|monk`, `lifegain`, `hand-size`, `fixing`

**P034a** — for `fixing` the engine would bring:
**Faeburrow Elder** {1}{G}{W} — Creature — Treefolk Druid 0/0
> Vigilance
> This creature gets +1/+1 for each color among permanents you control.
> {T}: For each color among permanents you control, add one mana of that color.

**P034b** — for `fixing` the engine would bring:
**Depths of Desire** {2}{U} — Instant
> Return target creature to its owner's hand. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P034c** — for `lifegain` the engine would bring:
**Brave Brawler** {1}{W} — Creature — Human Warrior Hero 2/1
> Lifelink
> Power-up — {4}{W}: Put two +1/+1 counters on this creature. (Activate each power-up ability only once. Reduce the cost by its mana cost if it entered this turn.)

**P034d** — for `lifegain` the engine would bring:
**Rally Maneuver** {2}{W} — Instant
> Target creature gets +2/+0 and gains first strike until end of turn. Up to one other target creature gets +0/+2 and gains lifelink until end of turn.

**P034e** — for `hand-size` the engine would bring:
**Mysteries of the Deep** {4}{U} — Instant
> Draw two cards.
> Landfall — If you had a land enter the battlefield under your control this turn, draw three cards instead.

**P034f** — for `hand-size` the engine would bring:
**Impaler Shrike** {2}{U}{U} — Creature — Phyrexian Bird 3/1
> Flying
> Whenever this creature deals combat damage to a player, you may sacrifice it. If you do, draw three cards.

---

### C035
**Fate Unraveler** {3}{B} — Enchantment Creature — Hag 3/4
> Whenever an opponent draws a card, this creature deals 1 damage to that player.

The engine says it looks for: `opp-draw`

**P035a** — for `opp-draw` the engine would bring:
**Xira Arien** {B}{R}{G} — Legendary Creature — Insect Wizard 1/2
> Flying
> {B}{R}{G}, {T}: Target player draws a card.

**P035b** — for `opp-draw` the engine would bring:
**Runed Servitor** {2} — Artifact Creature — Construct 2/2
> When this creature dies, each player draws a card.

---

### C036
**Arrogant Outlaw** {2}{B} — Creature — Vampire Noble 3/2
> When this creature enters, if an opponent lost life this turn, each opponent loses 2 life and you gain 2 life.

The engine says it looks for: `drain`

**P036a** — for `drain` the engine would bring:
**Tithe Drinker** {W}{B} — Creature — Vampire 2/1
> Lifelink (Damage dealt by this creature also causes you to gain that much life.)
> Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)

**P036b** — for `drain` the engine would bring:
**Desiccated Naga** {2}{B} — Creature — Zombie Snake 3/2
> {3}{B}: Target opponent loses 2 life and you gain 2 life. Activate only if you control a Liliana planeswalker.

---

### C037
**Groundskeeper** {G} — Creature — Human Druid 1/1
> {1}{G}: Return target basic land card from your graveyard to your hand.

The engine says it looks for: `landfall`, `lands-in-graveyard`, `mill`, `discard`

**P037a** — for `mill` the engine would bring:
**Tapping at the Window** {1}{G} — Sorcery
> Look at the top three cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest into your graveyard.
> Flashback {2}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P037b** — for `mill` the engine would bring:
**Bramble Familiar // Fetch Quest** {1}{G} // {5}{G}{G} — Creature — Elemental Raccoon // Sorcery — Adventure 2/2
> {T}: Add {G}.
> {1}{G}, {T}, Discard a card: Return this creature to its owner's hand. // Mill seven cards. Then put a creature, enchantment, or land card from among the milled cards onto the battlefield.

**P037c** — for `discard` the engine would bring:
**Zephyr Boots** {1} — Artifact — Equipment
> Equipped creature has flying.
> Whenever equipped creature deals combat damage to a player, draw a card, then discard a card.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P037d** — for `discard` the engine would bring:
**Medicine Bag** {3} — Artifact
> {1}, {T}, Discard a card: Regenerate target creature.

**P037e** — for `lands-in-graveyard` the engine would bring:
**Excavating Anurid** {4}{G} — Creature — Frog Beast 4/4
> When this creature enters, you may sacrifice a land. If you do, draw a card.
> Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1 and has vigilance.

**P037f** — for `lands-in-graveyard` the engine would bring:
**Springbloom Druid** {2}{G} — Creature — Elf Druid 1/1
> When this creature enters, you may sacrifice a land. If you do, search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

---

### C038
**Terror of Towashi** {2}{B}{B} — Creature — Phyrexian Ogre 4/3
> Deathtouch
> Whenever this creature attacks, you may pay {3}{B}. When you do, return target creature card from your graveyard to the battlefield. It's a Phyrexian in addition to its other types.

The engine says it looks for: `graveyard`, `discard`, `mill`, `has:creature+mv>=5`

**P038a** — for `discard` the engine would bring:
**Thrór's Map** {2} — Legendary Artifact
> When Thrór's Map enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}: Draw a card, then discard a card.

**P038b** — for `discard` the engine would bring:
**Skeleton Key** {1} — Artifact — Equipment
> Equipped creature has skulk. (It can't be blocked by creatures with greater power.)
> Whenever equipped creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Equip {2}

**P038c** — for `has:creature+mv>=5` the engine would bring:
**Self-Assembler** {5} — Artifact Creature — Assembly-Worker 4/4
> When this creature enters, you may search your library for an Assembly-Worker creature card, reveal it, put it into your hand, then shuffle.

**P038d** — for `has:creature+mv>=5` the engine would bring:
**Marionette Master** {4}{B}{B} — Creature — Human Artificer 1/3
> Fabricate 3 (When this creature enters, put three +1/+1 counters on it or create three 1/1 colorless Servo artifact creature tokens.)
> Whenever an artifact you control is put into a graveyard from the battlefield, target opponent loses life equal to this creature's power.

**P038e** — for `graveyard` the engine would bring:
**Urborg Syphon-Mage** {2}{B} — Creature — Human Spellshaper 2/2
> {2}{B}, {T}, Discard a card: Each other player loses 2 life. You gain life equal to the life lost this way.

**P038f** — for `graveyard` the engine would bring:
**Brainspoil** {3}{B}{B} — Sorcery
> Destroy target creature that isn't enchanted. It can't be regenerated.
> Transmute {1}{B}{B} ({1}{B}{B}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

---

### C039
**Gouged Zealot** {3}{R} — Creature — Cyclops Berserker 4/3
> Reach
> Delirium — Whenever this creature attacks, if there are four or more card types among cards in your graveyard, this creature deals 1 damage to each creature defending player controls.

The engine says it looks for: `graveyard`, `mill`, `discard`, `graveyard-types`

**P039a** — for `mill` the engine would bring:
**Foraging Wickermaw** {2} — Artifact Creature — Scarecrow 1/3
> When this creature enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {1}: Add one mana of any color. This creature becomes that color until end of turn. Activate only once each turn.

**P039b** — for `mill` the engine would bring:
**Millstone** {2} — Artifact
> {2}, {T}: Target player mills two cards.

**P039c** — for `discard` the engine would bring:
**Traumatic Critique** {X}{U}{R} — Instant
> Traumatic Critique deals X damage to any target. Draw two cards, then discard a card.

**P039d** — for `discard` the engine would bring:
**Olivia's Attendants** {4}{R}{R} — Creature — Vampire 6/6
> Menace
> Whenever this creature deals damage, create that many Blood tokens. (They're artifacts with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {2}{R}: This creature deals 1 damage to any target.

**P039e** — for `graveyard-types` the engine would bring:
**Spicy Oatmeal Pizza** {2}{R} — Artifact — Food
> When this artifact enters, it deals 4 damage to any target and 3 damage to you.
> {2}, {T}, Sacrifice this artifact: You gain 3 life.

**P039f** — for `graveyard-types` the engine would bring:
**Mardu Monument** {2} — Artifact
> When this artifact enters, search your library for a basic Mountain, Plains, or Swamp card, reveal it, put it into your hand, then shuffle.
> {2}{R}{W}{B}, {T}, Sacrifice this artifact: Create three 1/1 red Warrior creature tokens. They gain menace and haste until end of turn. Activate only as a sorcery. (A creature with menace can't be blocked except by two or more creatures.)

---

### C040
**Portcullis Vine** {G} — Creature — Plant Wall 0/3
> Defender (This creature can't attack.)
> {2}, {T}, Sacrifice a creature with defender: Draw a card.

The engine says it looks for: `has:creature+defender`, `death-trigger`, `tokens`, `defender`, `sacrifice-fodder`, `death-payoff`

**P040a** — for `sacrifice-fodder` the engine would bring:
**Duskshell Crawler** {1}{G} — Creature — Insect 0/3
> When this creature enters, put a +1/+1 counter on target creature.
> Each creature you control with a +1/+1 counter on it has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)

**P040b** — for `sacrifice-fodder` the engine would bring:
**Rith, the Awakener** {3}{R}{G}{W} — Legendary Creature — Dragon 6/6
> Flying
> Whenever Rith deals combat damage to a player, you may pay {2}{G}. If you do, choose a color, then create a 1/1 green Saproling creature token for each permanent of that color.

**P040c** — for `has:creature+defender` the engine would bring:
**The Guardian of Forever** {3} — Legendary Artifact Creature — Construct 0/6
> Defender
> {4}, Sacrifice another nontoken creature: Return that card to the battlefield under its owner's control at the beginning of the next end step.

**P040d** — for `has:creature+defender` the engine would bring:
**Drowsing Tyrannodon** {1}{G} — Creature — Dinosaur 3/3
> Defender (This creature can't attack.)
> As long as you control a creature with power 4 or greater, this creature can attack as though it didn't have defender.

**P040e** — for `death-payoff` the engine would bring:
**Sek'Kuar, Deathkeeper** {2}{B}{R}{G} — Legendary Creature — Orc Shaman 4/3
> Whenever another nontoken creature you control dies, create a 3/1 black and red Graveborn creature token with haste.

**P040f** — for `death-payoff` the engine would bring:
**Cauldron of Essence** {1}{B}{G} — Artifact
> Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.
> {1}{B}{G}, {T}, Sacrifice a creature: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.

---

### C041
**Gixian Skullflayer** {2}{B} — Creature — Phyrexian Human Assassin 2/3
> At the beginning of your upkeep, if there are three or more creature cards in your graveyard, put a +1/+1 counter on this creature.

The engine says it looks for: `graveyard`, `mill`, `discard`, `sac-outlet`

**P041a** — for `sac-outlet` the engine would bring:
**Varolz, the Scar-Striped** {1}{B}{G} — Legendary Creature — Troll Warrior 2/2
> Each creature card in your graveyard has scavenge. The scavenge cost is equal to its mana cost. (Exile a creature card from your graveyard and pay its mana cost: Put a number of +1/+1 counters equal to that card's power on target creature. Scavenge only as a sorcery.)
> Sacrifice another creature: Regenerate Varolz.

**P041b** — for `sac-outlet` the engine would bring:
**Thallid Soothsayer** {3}{B} — Creature — Fungus 2/3
> {2}, Sacrifice a creature: Draw a card.

**P041c** — for `mill` the engine would bring:
**Etherwrought Page** {1}{W}{U}{B} — Artifact
> At the beginning of your upkeep, choose one —
> • You gain 2 life.
> • Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)
> • Each opponent loses 1 life.

**P041d** — for `mill` the engine would bring:
**The Mouth of Sauron** {3}{U}{B} — Legendary Creature — Human Advisor 3/4
> When The Mouth of Sauron enters, target player mills three cards. Then amass Orcs X, where X is the number of instant and sorcery cards in that player's graveyard. (Put X +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

**P041e** — for `discard` the engine would bring:
**U.S.S. Enterprise-C, Time-Tossed** {5} — Legendary Artifact — Spacecraft 6/6
> When U.S.S. Enterprise-C enters or dies, you may discard your hand. If you do, draw a card for each card discarded this way.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 3+.)
> 3+ | Flying

**P041f** — for `discard` the engine would bring:
**Poet's Quill** {1}{B} — Artifact — Equipment
> When this Equipment enters, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)
> Equipped creature gets +1/+1 and has lifelink.
> Equip {1}{B}

---

### C042
**Rafiq of the Many** {1}{G}{W}{U} — Legendary Creature — Human Knight 3/3
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
> Whenever a creature you control attacks alone, it gains double strike until end of turn.

The engine says it looks for: `attacks-alone`, `evasion-granting`, `fixing`, `evasion`

**P042a** — for `attacks-alone` the engine would bring:
**Grunn, the Lonely King** {4}{G}{G} — Legendary Creature — Ape Warrior 5/5
> Kicker {3} (You may pay an additional {3} as you cast this spell.)
> If Grunn was kicked, it enters with five +1/+1 counters on it.
> Whenever Grunn attacks alone, double its power and toughness until end of turn.

**P042b** — for `attacks-alone` the engine would bring:
**Sublime Archangel** {2}{W}{W} — Creature — Angel 4/3
> Flying
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
> Other creatures you control have exalted. (If a creature has multiple instances of exalted, each triggers separately.)

**P042c** — for `fixing` the engine would bring:
**Star Compass** {2} — Artifact
> This artifact enters tapped.
> {T}: Add one mana of any color that a basic land you control could produce.

**P042d** — for `fixing` the engine would bring:
**Great Forest Druid** {1}{G} — Creature — Treefolk Druid 0/4
> {T}: Add one mana of any color.

**P042e** — for `evasion-granting` the engine would bring:
**Wormhole Serpent** {4}{U} — Creature — Serpent 3/5
> {3}{U}: Target creature can't be blocked this turn.

**P042f** — for `evasion-granting` the engine would bring:
**Kinsbaile Balloonist** {3}{W} — Creature — Kithkin Soldier 2/2
> Flying
> Whenever this creature attacks, you may have target creature gain flying until end of turn.

---

### C043
**Temporary Insanity** {3}{R} — Instant
> Untap target creature with power less than the number of cards in your graveyard and gain control of it until end of turn. That creature gains haste until end of turn.

The engine says it looks for: `graveyard`, `sac-outlet`, `mill`

**P043a** — for `mill` the engine would bring:
**Maestros Charm** {U}{B}{R} — Instant
> Choose one —
> • Look at the top five cards of your library. Put one of those cards into your hand and the rest into your graveyard.
> • Each opponent loses 3 life and you gain 3 life.
> • Maestros Charm deals 5 damage to target creature or planeswalker.

**P043b** — for `mill` the engine would bring:
**Heretic's Punishment** {4}{R} — Enchantment
> {3}{R}: Choose any target, then mill three cards. This enchantment deals damage to that permanent or player equal to the greatest mana value among the milled cards.

**P043c** — for `sac-outlet` the engine would bring:
**Dire Fleet Warmonger** {1}{B}{R} — Creature — Orc Pirate 3/3
> At the beginning of combat on your turn, you may sacrifice another creature. If you do, this creature gets +2/+2 and gains trample until end of turn. (It can deal excess combat damage to the player or planeswalker it's attacking.)

**P043d** — for `sac-outlet` the engine would bring:
**Redcap Gutter-Dweller** {2}{R}{R} — Creature — Goblin Warrior 3/3
> Menace
> When this creature enters, create two 1/1 black Rat creature tokens with "This token can't block."
> At the beginning of your upkeep, you may sacrifice another creature. If you do, put a +1/+1 counter on this creature and exile the top card of your library. You may play that card this turn.

**P043e** — for `graveyard` the engine would bring:
**Sojourner's Companion** {7} — Artifact Creature — Salamander 4/4
> Affinity for artifacts
> Artifact landcycling {2} ({2}, Discard this card: Search your library for an artifact land card, reveal it, put it into your hand, then shuffle.)

**P043f** — for `graveyard` the engine would bring:
**Stormshriek Feral // Flush Out** {4}{R} // {1}{R} — Creature — Dragon // Sorcery — Omen 3/3
> Flying, haste
> {1}{R}: This creature gets +1/+0 until end of turn. // Discard a card. If you do, draw two cards. (Then shuffle this card into its owner's library.)

---

### C044
**Blade-Blizzard Kitsune** {2}{W} — Creature — Fox Ninja 2/2
> Ninjutsu {3}{W} ({3}{W}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Double strike

The engine says it looks for: `evasion`, `fliers`, `buff`, `has:creature+etb`

**P044a** — for `evasion` the engine would bring:
**Moonlight Geist** {2}{W} — Creature — Spirit 2/1
> Flying
> {3}{W}: Prevent all combat damage that would be dealt to and dealt by this creature this turn.

**P044b** — for `evasion` the engine would bring:
**Nephilim Epochal** {U/R}{R/G}{G/W}{W/B} — Legendary Creature — Elder Nephilim 4/4
> When Nephilim Epochal enters, search your library for a Nephilim card, reveal it, put it into your hand, then shuffle.
> Nephilim you control get +1/+1 for each other Nephilim you control and can't be blocked by monocolored creatures.

**P044c** — for `fliers` the engine would bring:
**Trusted Pegasus** {2}{W} — Creature — Pegasus 2/2
> Flying (This creature can't be blocked except by creatures with flying or reach.)
> Whenever this creature attacks, target attacking creature without flying gains flying until end of turn.

**P044d** — for `fliers` the engine would bring:
**Marble Gargoyle** {2}{W} — Artifact Creature — Gargoyle 2/2
> Flying
> {W}: This creature gets +0/+1 until end of turn.

**P044e** — for `buff` the engine would bring:
**Homestead Courage** {W} — Sorcery
> Put a +1/+1 counter on target creature you control. It gains vigilance until end of turn.
> Flashback {W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P044f** — for `buff` the engine would bring:
**Dwarven Provisioner** {1}{W} — Creature — Dwarf Citizen 2/2
> {3}{W}: Creatures you control get +1/+1 until end of turn.

---

### C045
**Steel Seraph** {6} — Artifact Creature — Angel 5/4
> Prototype {1}{W}{W} — 3/3 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
> Flying
> At the beginning of combat on your turn, target creature you control gains your choice of flying, vigilance, or lifelink until end of turn.

The engine says it looks for: `saboteur`, `blink`, `reanimation`

**P045a** — for `reanimation` the engine would bring:
**Call a Surprise Witness** {1}{W} — Sorcery
> Return target creature card with mana value 3 or less from your graveyard to the battlefield. Put a flying counter on it. It's a Spirit in addition to its other types.

**P045b** — for `reanimation` the engine would bring:
**Miraculous Recovery** {4}{W} — Instant
> Return target creature card from your graveyard to the battlefield. Put a +1/+1 counter on it.

**P045c** — for `blink` the engine would bring:
**Arachne, Psionic Weaver** {2}{W} — Legendary Creature — Spider Human Hero 3/3
> Web-slinging {W} (You may cast this spell for {W} if you also return a tapped creature you control to its owner's hand.)
> As Arachne enters, look at an opponent's hand, then choose a card type other than creature.
> Spells of the chosen type cost {1} more to cast.

**P045d** — for `blink` the engine would bring:
**Rescue Girl, First Responder** {2}{W} — Legendary Creature — Human Cleric 1/3
> Flying
> {T}: Return another target permanent you control to its owner's hand. Activate only during your turn.

**P045e** — for `saboteur` the engine would bring:
**Lost Leonin** {1}{W} — Creature — Phyrexian Cat Soldier 2/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P045f** — for `saboteur` the engine would bring:
**Pollenbright Wings** {4}{G}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature has flying.
> Whenever enchanted creature deals combat damage to a player, create that many 1/1 green Saproling creature tokens.

---

### C046
**Blade Juggler** {4}{B} — Creature — Human Rogue 3/2
> Spectacle {2}{B} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.)
> When this creature enters, it deals 1 damage to you and you draw a card.

The engine says it looks for: `drain`, `attackers`

**P046a** — for `drain` the engine would bring:
**Lavalanche** {X}{B}{R}{G} — Sorcery
> Lavalanche deals X damage to target player or planeswalker and each creature that player or that planeswalker's controller controls.

**P046b** — for `drain` the engine would bring:
**Obyra, Dreaming Duelist** {U}{B} — Legendary Creature — Faerie Warrior 2/2
> Flash
> Flying
> Whenever another Faerie you control enters, each opponent loses 1 life.

**P046c** — for `attackers` the engine would bring:
**Steel Dromedary** {3} — Artifact Creature — Camel 2/2
> This creature enters tapped with two +1/+1 counters on it.
> This creature doesn't untap during your untap step if it has a +1/+1 counter on it.
> At the beginning of combat on your turn, you may move a +1/+1 counter from this creature onto target creature.

**P046d** — for `attackers` the engine would bring:
**Forerunner of the Coalition** {2}{B} — Creature — Human Pirate 2/2
> When this creature enters, you may search your library for a Pirate card, reveal it, then shuffle and put that card on top.
> Whenever another Pirate you control enters, each opponent loses 1 life.

---

### C047
**Slickshot Show-Off** {1}{R} — Creature — Bird Wizard 1/2
> Flying, haste
> Whenever you cast a noncreature spell, this creature gets +2/+0 until end of turn.
> Plot {1}{R} (You may pay {1}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `noncreature`, `plot`

**P047a** — for `plot` the engine would bring:
**Longhorn Sharpshooter** {2}{R} — Creature — Minotaur Rogue 3/3
> Reach
> When this card becomes plotted, it deals 2 damage to any target.
> Plot {3}{R} (You may pay {3}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P047b** — for `plot` the engine would bring:
**Brimstone Roundup** {1}{R} — Enchantment
> Whenever you cast your second spell each turn, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."
> Plot {2}{R} (You may pay {2}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P047c** — for `noncreature` the engine would bring:
**Gruul Charm** {R}{G} — Instant
> Choose one —
> • Creatures without flying can't block this turn.
> • Gain control of all permanents you own.
> • Gruul Charm deals 3 damage to each creature with flying.

**P047d** — for `noncreature` the engine would bring:
**Clout of the Dominus** {U/R} — Enchantment — Aura
> Enchant creature
> As long as enchanted creature is blue, it gets +1/+1 and has shroud. (It can't be the target of spells or abilities.)
> As long as enchanted creature is red, it gets +1/+1 and has haste.

---

### C048
**Hive Mind Coprocessor** {4}{B} — Artifact Creature — Borg 4/4
> Artifact creatures you control have "Whenever this creature deals combat damage to a player, you may pay 1 life. If you do, draw a card."

The engine says it looks for: `has:artifact+creature`, `evasion-granting`

**P048a** — for `has:artifact+creature` the engine would bring:
**Reconnaissance Partition** {4} — Artifact Creature — Borg 3/3
> This creature enters with two charge counters on it.
> {T}, Remove a counter from this creature: Choose one —
> • Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
> • Draw a card.

**P048b** — for `has:artifact+creature` the engine would bring:
**Arcbound Worker** {1} — Artifact Creature — Construct 0/0
> Modular 1 (This creature enters with a +1/+1 counter on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

**P048c** — for `evasion-granting` the engine would bring:
**Aphotic Wisps** {B} — Instant
> Target creature becomes black and gains fear until end of turn. (It can't be blocked except by artifact creatures and/or black creatures.)
> Draw a card.

**P048d** — for `evasion-granting` the engine would bring:
**Dredging Claw** {2} — Artifact — Equipment
> Equipped creature gets +1/+0 and has menace. (It can't be blocked except by two or more creatures.)
> Whenever a creature enters from your graveyard, you may attach this Equipment to it.
> Equip {1}{B} ({1}{B}: Attach to target creature you control. Equip only as a sorcery.)

---

### C049
**Savai Thundermane** {R}{W} — Creature — Elemental Cat 3/2
> Whenever you cycle a card, you may pay {2}. When you do, this creature deals 2 damage to target creature and you gain 2 life.

The engine says it looks for: `cycling`

**P049a** — for `cycling` the engine would bring:
**Iron Will** {W} — Instant
> Target creature gets +0/+4 until end of turn.
> Cycling {2} ({2}, Discard this card: Draw a card.)

**P049b** — for `cycling` the engine would bring:
**Treacherous Terrain** {6}{R}{G} — Sorcery
> Treacherous Terrain deals damage to each opponent equal to the number of lands that player controls.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

---

### C050
**Heroes in a Half Shell** {W}{U}{B}{R}{G} — Legendary Creature — Mutant Ninja Turtle 5/5
> Vigilance, menace, trample, haste
> Whenever one or more Mutants, Ninjas, and/or Turtles you control deal combat damage to a player, put a +1/+1 counter on each of those creatures and draw a card.

The engine says it looks for: `tribe-mutant|ninja|turtle`, `five-color`, `fixing`

**P050a** — for `five-color` the engine would bring:
**Vraska, Soul of Stone** {U}{R}{W} — Legendary Creature — Gorgon Wizard 3/3
> Artifact creatures you control have vigilance.
> Whenever you cast a noncreature spell, create a 1/1 colorless Sculpture Treasure artifact creature token with "{T}, Sacrifice this token: Add one mana of any color."

**P050b** — for `five-color` the engine would bring:
**The Golden Throne** {4} — Legendary Artifact
> Arcane Life-support — If you would lose the game, instead exile The Golden Throne and your life total becomes 1.
> A Thousand Souls Die Every Day — {T}, Sacrifice a creature: Add three mana in any combination of colors.

**P050c** — for `fixing` the engine would bring:
**Gemhide Sliver** {1}{G} — Creature — Sliver 1/1
> All Slivers have "{T}: Add one mana of any color."

**P050d** — for `fixing` the engine would bring:
**Noggle Robber** {1}{R/G}{R/G} — Creature — Noggle Rogue 3/3
> When this creature enters or dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P050e** — for `tribe-mutant|ninja|turtle` the engine would bring:
**Simic Initiate** {G} — Creature — Human Mutant 0/0
> Graft 1 (This creature enters with a +1/+1 counter on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)

**P050f** — for `tribe-mutant|ninja|turtle` the engine would bring:
**Mona Lisa, Science Geek** {2}{G} — Legendary Creature — Lizard Mutant 1/3
> Reach
> {T}: Add X mana of any one color, where X is Mona Lisa's power.

---

### C051
**Lumengrid Augur** {3}{U} — Creature — Vedalken Wizard 2/2
> {1}, {T}: Target player draws a card, then discards a card. If that player discards an artifact card this way, untap this creature.

The engine says it looks for: `artifacts`, `graveyard-ability`

**P051a** — for `artifacts` the engine would bring:
**Perception Bobblehead** {3} — Artifact — Bobblehead
> {T}: Add one mana of any color.
> {3}, {T}: Look at the top X cards of your library, where X is the number of Bobbleheads you control. You may cast a spell with mana value 3 or less from among them without paying its mana cost. Put the rest on the bottom of your library in a random order.

**P051b** — for `artifacts` the engine would bring:
**Infiltration Lens** {1} — Artifact — Equipment
> Whenever equipped creature becomes blocked by a creature, you may draw two cards.
> Equip {1}

**P051c** — for `graveyard-ability` the engine would bring:
**Forbidden Alchemy** {2}{U} — Instant
> Look at the top four cards of your library. Put one of them into your hand and the rest into your graveyard.
> Flashback {6}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P051d** — for `graveyard-ability` the engine would bring:
**Terisian Mindbreaker** {7} — Artifact Creature — Juggernaut 6/4
> Whenever this creature attacks, defending player mills half their library, rounded up.
> Unearth {1}{U}{U}{U} ({1}{U}{U}{U}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

---

### C052
**Falkenrath Pit Fighter** {R} — Creature — Vampire Warrior 2/1
> {1}{R}, Discard a card, Sacrifice a Vampire: Draw two cards. Activate only if an opponent lost life this turn.

The engine says it looks for: `tribe-vampire`, `graveyard-ability`, `has:vampire|vampire_token+sacrifice-fodder`, `drain`, `death-payoff`

**P052a** — for `graveyard-ability` the engine would bring:
**Satyr's Cunning** {R} — Sorcery
> Create a 1/1 red Satyr creature token with "This token can't block."
> Escape—{2}{R}, Exile two other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

**P052b** — for `graveyard-ability` the engine would bring:
**Critical Hit** {1}{R} — Instant
> Target creature gains double strike until end of turn.
> When you roll a natural 20, return this card from your graveyard to your hand. (A natural 20 is a roll that displays 20 on the die.)

**P052c** — for `death-payoff` the engine would bring:
**Sek'Kuar, Deathkeeper** {2}{B}{R}{G} — Legendary Creature — Orc Shaman 4/3
> Whenever another nontoken creature you control dies, create a 3/1 black and red Graveborn creature token with haste.

**P052d** — for `death-payoff` the engine would bring:
**Blood Spatter Analysis** {B}{R} — Enchantment
> When this enchantment enters, it deals 3 damage to target creature an opponent controls.
> Whenever one or more creatures die, mill a card and put a bloodstain counter on this enchantment. Then sacrifice it if it has five or more bloodstain counters on it. When you do, return target creature card from your graveyard to your hand.

**P052e** — for `tribe-vampire` the engine would bring:
**Gangly Stompling** {2}{R/G} — Creature — Shapeshifter 4/2
> Changeling (This card is every creature type.)
> Trample

**P052f** — for `tribe-vampire` the engine would bring:
**Voldaren Duelist** {3}{R} — Creature — Vampire Warrior 3/2
> Haste
> When this creature enters, target creature can't block this turn.

---

### C053
**Broodspinner** {B}{G} — Creature — Spider 2/3
> Reach
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> {4}{B}{G}, {T}, Sacrifice this creature: Create a number of 1/1 black and green Insect creature tokens with flying equal to the number of card types among cards in your graveyard.

The engine says it looks for: `graveyard`, `graveyard-ability`, `graveyard-types`

**P053a** — for `graveyard-ability` the engine would bring:
**Haunt of the Dead Marshes** {B} — Creature — Nightmare Elf 1/1
> When this creature enters, scry 1.
> {2}{B}: Return this card from your graveyard to the battlefield tapped. Activate only if you control a legendary creature.

**P053b** — for `graveyard-ability` the engine would bring:
**Silvan Reveler** {2}{G}{U} — Creature — Elf Citizen 3/2
> When this creature enters, draw a card, then discard a card. If you discard a land card this way, put it from your graveyard onto the battlefield tapped.
> Landfall — Whenever a land you control enters, you may pay {1}{G}{U}. If you do, return this card from your graveyard to your hand.

**P053c** — for `graveyard` the engine would bring:
**Kiora, Master of the Depths** {2}{G}{U} — Legendary Planeswalker — Kiora
> +1: Untap up to one target creature and up to one target land.
> −2: Reveal the top four cards of your library. You may put a creature card and/or a land card from among them into your hand. Put the rest into your graveyard.
> −8: You get an emblem with "Whenever a creature you control enters, you may have it fight target creature." Then create three 8/8 blue Octopus creature tokens.

**P053d** — for `graveyard` the engine would bring:
**Wary Thespian** {1}{G} — Creature — Cat Druid 3/1
> When this creature enters or dies, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P053e** — for `graveyard-types` the engine would bring:
**Mimic** {2} — Artifact — Treasure
> {T}, Sacrifice this artifact: Add one mana of any color.
> {2}: This artifact becomes a Shapeshifter artifact creature with base power and toughness 3/3 until end of turn.

**P053f** — for `graveyard-types` the engine would bring:
**Armillary Sphere** {2} — Artifact
> {2}, {T}, Sacrifice this artifact: Search your library for up to two basic land cards, reveal them, put them into your hand, then shuffle.

---

### C054
**Attuned Hunter** {2}{G} — Creature — Human Ranger 3/3
> Trample
> Whenever one or more cards leave your graveyard during your turn, put a +1/+1 counter on this creature.

The engine says it looks for: `graveyard`, `mill`, `recursion`, `graveyard-exile`, `reanimation`, `cast-from-graveyard`

**P054a** — for `cast-from-graveyard` the engine would bring:
**Chainweb Aracnir** {G} — Creature — Spider 1/2
> Reach
> When this creature enters, it deals damage equal to its power to target creature with flying an opponent controls.
> Escape—{3}{G}{G}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
> This creature escapes with three +1/+1 counters on it.

**P054b** — for `cast-from-graveyard` the engine would bring:
**Chatter of the Squirrel** {G} — Sorcery
> Create a 1/1 green Squirrel creature token.
> Flashback {1}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P054c** — for `recursion` the engine would bring:
**Aether Helix** {3}{G}{U} — Sorcery
> Return target permanent to its owner's hand. Return target permanent card from your graveyard to your hand.

**P054d** — for `recursion` the engine would bring:
**Skullwinder** {2}{G} — Creature — Snake 1/3
> Deathtouch
> When this creature enters, return target card from your graveyard to your hand, then choose an opponent. That player returns a card from their graveyard to their hand.

**P054e** — for `graveyard` the engine would bring:
**Vastlands Scavenger // Bind to Life** {1}{G}{G} // {4}{G} — Creature — Bear Druid // Instant 4/4
> Deathtouch
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Mill seven cards. Then put a creature card from among them onto the battlefield.

**P054f** — for `graveyard` the engine would bring:
**Coastal Bulwark** {2} — Artifact Creature — Wall 1/3
> Defender
> This creature gets +2/+0 as long as you control an Island.
> {2}, {T}: Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

---

### C055
**Wumpus Aberration** {3}{G} — Creature — Eldrazi Beast 6/6
> Devoid (This card has no color.)
> When you cast this spell, if {C} wasn't spent to cast it, target opponent may put a creature card from their hand onto the battlefield.
> Trample

The engine says it looks for: `colorless-mana`

**P055a** — for `colorless-mana` the engine would bring:
**Su-Chi** {4} — Artifact Creature — Construct 4/4
> When this creature dies, add {C}{C}{C}{C}.

**P055b** — for `colorless-mana` the engine would bring:
**Yavimaya Bloomsage // Channel** {2}{G} // {G}{G} — Creature — Dryad Druid // Sorcery 2/2
> At the beginning of your end step, put a +1/+1 counter on target creature you control. Then if that creature has power 7 or greater, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Until end of turn, any time you could activate a mana ability, you may pay 1 life. If you do, add {C}.

---

### C056
**Baneful Omen** {4}{B}{B}{B} — Enchantment
> At the beginning of your end step, you may reveal the top card of your library. If you do, each opponent loses life equal to that card's mana value.

The engine says it looks for: `has:card+mv>=5`

**P056a** — for `has:card+mv>=5` the engine would bring:
**Final Parting** {3}{B}{B} — Sorcery
> Search your library for two cards. Put one into your hand and the other into your graveyard. Then shuffle.

**P056b** — for `has:card+mv>=5` the engine would bring:
**Throat Slitter** {4}{B} — Creature — Rat Ninja 2/2
> Ninjutsu {2}{B} ({2}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, destroy target nonblack creature that player controls.

---

### C057
**Vikya, Scorching Stalwart** {2}{W} — Legendary Creature — Human Warrior 2/4
> Training (Whenever this creature attacks with another creature with greater power, put a +1/+1 counter on this creature.)
> {4}{R}, {Q}, Discard a card: Vikya, Scorching Stalwart deals damage equal to its power to any target. If excess damage was dealt to a creature this way, draw a card. ({Q} is the untap symbol.)

The engine says it looks for: `graveyard-ability`, `taps-own`, `has:card+madness`

**P057a** — for `has:card+madness` the engine would bring:
**Senseless Rage** {1}{R} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2.
> Madness {1}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P057b** — for `has:card+madness` the engine would bring:
**Reckless Wurm** {3}{R}{R} — Creature — Wurm 4/4
> Trample
> Madness {2}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P057c** — for `graveyard-ability` the engine would bring:
**Kindly Ancestor // Ancestor's Embrace** {2}{W} — Creature — Spirit // Enchantment — Aura 2/3
> Lifelink
> Disturb {1}{W} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Enchanted creature has lifelink.
> If Ancestor's Embrace would be put into a graveyard from anywhere, exile it instead.

**P057d** — for `graveyard-ability` the engine would bring:
**Tocasia's Onulet** {5} — Artifact Creature — Construct 4/4
> When this creature leaves the battlefield, you gain 2 life.
> Unearth {3}{W} ({3}{W}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P057e** — for `taps-own` the engine would bring:
**Sivvi's Valor** {2}{W} — Instant
> If you control a Plains, you may tap an untapped creature you control rather than pay this spell's mana cost.
> All damage that would be dealt to target creature this turn is dealt to you instead.

**P057f** — for `taps-own` the engine would bring:
**Unswerving Sloth** {3}{W}{W} — Creature — Sloth Mount 5/5
> Whenever this creature attacks while saddled, it gains indestructible until end of turn. Untap all creatures you control.
> Saddle 4 (Tap any number of other creatures you control with total power 4 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

---

### C058
**Galactus, Devourer of Worlds** {10} — Legendary Creature — Elder Alien 12/12
> Flying, trample, indestructible
> When Galactus enters, exile target permanent.
> Insatiable Hunger — Galactus attacks an opponent with the most life among your opponents each combat if able unless you control a creature named Silver Surfer, Galactus's Herald.

The engine says it looks for: `card:Silver_Surfer,_Galactus's_Herald`, `cheat-into-play`

**P058a** — for `card:Silver_Surfer,_Galactus's_Herald` the engine would bring:
**Silver Surfer, Galactus's Herald** {5} — Legendary Creature — Alien Hero 4/5
> Flying
> When Silver Surfer enters, you may search your library for a card named Galactus, Devourer of Worlds, reveal it, put it into your hand, then shuffle.
> Whenever Silver Surfer deals combat damage to a player, until the end of your next turn, target creature attacks that player each combat if able.

**P058c** — for `cheat-into-play` the engine would bring:
**Raph & Mikey, Troublemakers** {5}{R/G}{R/G} — Legendary Creature — Mutant Ninja Turtle 7/7
> Trample, haste
> Whenever Raph & Mikey attack, reveal cards from the top of your library until you reveal a creature card. Put that card onto the battlefield tapped and attacking and the rest on the bottom of your library in a random order.

**P058d** — for `cheat-into-play` the engine would bring:
**Thicket Elemental** {3}{G}{G} — Creature — Elemental 4/4
> Kicker {1}{G} (You may pay an additional {1}{G} as you cast this spell.)
> When this creature enters, if it was kicked, you may reveal cards from the top of your library until you reveal a creature card. If you do, put that card onto the battlefield and shuffle all other cards revealed this way into your library.

---

### C059
**The Cave of Two Lovers** {3}{R} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Create two 1/1 white Ally creature tokens.
> II — Search your library for a Mountain or Cave card, reveal it, put it into your hand, then shuffle.
> III — Earthbend 3. (Target land you control becomes a 0/0 creature with haste that's still a land. Put three +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

The engine says it looks for: `sac-outlet`

**P059a** — for `sac-outlet` the engine would bring:
**Lyzolda, the Blood Witch** {1}{B}{R} — Legendary Creature — Human Cleric 3/1
> {2}, Sacrifice a creature: Lyzolda deals 2 damage to any target if the sacrificed creature was red. Draw a card if the sacrificed creature was black.

**P059b** — for `sac-outlet` the engine would bring:
**Goblin Bombardment** {1}{R} — Enchantment
> Sacrifice a creature: This enchantment deals 1 damage to any target.

---

### C060
**Convention Maro** {1}{G}{2/U}{2/R} — Legendary Creature — Elemental Gamer 3/3
> Whenever you cast a spell that [CHOICE A], create a green Elemental creature token named Maro with "This creature's power and toughness are each equal to the number of [CHOICE B]."
> — As you create your deck, choose an [A] and a [B] —
> • [A1] "is an Elemental" | [A2] "has a watermark or landscape orientation" | [A3] "targets a creature you control"
> • [B1] "cards in your hand" | [B2] "card types among cards in your graveyard" | [B3] "artists among nonland, nontoken permanents you control"

The engine says it looks for: `heroic`

**P060a** — for `heroic` the engine would bring:
**Cackling Counterpart** {1}{U}{U} — Instant
> Create a token that's a copy of target creature you control.
> Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P060b** — for `heroic` the engine would bring:
**Tidal Bore** {1}{U} — Instant
> You may return an Island you control to its owner's hand rather than pay this spell's mana cost.
> You may tap or untap target creature.

---

### C061
**Viridian Corrupter** {1}{G}{G} — Creature — Phyrexian Elf Shaman 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature enters, destroy target artifact.

The engine says it looks for: `poison`, `buff`, `proliferate`, `evasion-granting`

**P061a** — for `buff` the engine would bring:
**Briarpack Alpha** {3}{G} — Creature — Wolf 3/3
> Flash (You may cast this spell any time you could cast an instant.)
> When this creature enters, target creature gets +2/+2 until end of turn.

**P061b** — for `buff` the engine would bring:
**Obsidian Battle-Axe** {3} — Kindred Artifact — Warrior Equipment
> Equipped creature gets +2/+1 and has haste.
> Whenever a Warrior creature enters, you may attach this Equipment to it.
> Equip {3}

**P061c** — for `poison` the engine would bring:
**Glistener Elf** {G} — Creature — Phyrexian Elf Warrior 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

**P061d** — for `poison` the engine would bring:
**Tangle Angler** {3}{G} — Creature — Phyrexian Horror 1/5
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> {G}: Target creature blocks this creature this turn if able.

**P061e** — for `proliferate` the engine would bring:
**Venomous Brutalizer** {2}{G}{G} — Creature — Phyrexian Knight 4/4
> Toxic 3 (Players dealt combat damage by this creature also get three poison counters.)
> When this creature enters, you may pay {1}{G}. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P061f** — for `proliferate` the engine would bring:
**Agent Frank Horrigan** {5}{B}{G} — Legendary Creature — Mutant Warrior 8/6
> Trample
> Agent Frank Horrigan has indestructible as long as it attacked this turn.
> Whenever Agent Frank Horrigan enters or attacks, proliferate twice. (To proliferate, choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C062
**Don Andres, the Renegade** {1}{U}{B}{R} — Legendary Creature — Vampire Pirate 4/3
> Each creature you control but don't own gets +2/+2, has menace and deathtouch, and is a Pirate in addition to its other types.
> Whenever you cast a noncreature spell you don't own, create two tapped Treasure tokens.

The engine says it looks for: `steal`, `fixing`

**P062a** — for `steal` the engine would bring:
**Master Thief** {2}{U}{U} — Creature — Human Rogue 2/2
> When this creature enters, gain control of target artifact for as long as you control this creature.

**P062b** — for `steal` the engine would bring:
**Eyes Everywhere** {2}{U} — Enchantment
> At the beginning of your upkeep, scry 1.
> {5}{U}: Exchange control of this enchantment and target nonland permanent. Activate only as a sorcery.

**P062c** — for `fixing` the engine would bring:
**Luxurious Locomotive** {5} — Artifact — Vehicle 6/5
> Whenever this Vehicle attacks, create a Treasure token for each creature that crewed it this turn. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")
> Crew 1. Activate only once each turn. (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P062d** — for `fixing` the engine would bring:
**Infernal Rebirth** {3}{B} — Instant
> Return one or two target creature cards from your graveyard to your hand.
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

---

### C063
**Stingerback Terror** {2}{R}{R} — Creature — Scorpion Dragon 7/7
> Flying, trample
> This creature gets -1/-1 for each card in your hand.
> Plot {2}{R} (You may pay {2}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `discard`, `plot`, `hand-size`

**P063a** — for `plot` the engine would bring:
**Longhorn Sharpshooter** {2}{R} — Creature — Minotaur Rogue 3/3
> Reach
> When this card becomes plotted, it deals 2 damage to any target.
> Plot {3}{R} (You may pay {3}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P063b** — for `plot` the engine would bring:
**Highway Robbery** {1}{R} — Sorcery
> You may discard a card or sacrifice a land. If you do, draw two cards.
> Plot {1}{R} (You may pay {1}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P063c** — for `hand-size` the engine would bring:
**Transcendent Archaic** {7} — Creature — Avatar 6/6
> Vigilance
> Converge — When this creature enters, you may draw X cards, where X is the number of colors of mana spent to cast this spell. If you draw one or more cards this way, discard two cards.

**P063d** — for `hand-size` the engine would bring:
**Browbeat** {2}{R} — Sorcery
> Any player may have Browbeat deal 5 damage to them. If no one does, target player draws three cards.

**P063e** — for `discard` the engine would bring:
**Yuyan Archers** {1}{R} — Creature — Human Archer 3/1
> Reach
> When this creature enters, you may discard a card. If you do, draw a card.

**P063f** — for `discard` the engine would bring:
**Seize the Spoils** {2}{R} — Sorcery
> As an additional cost to cast this spell, discard a card.
> Draw two cards and create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C064
**Bramble Wurm** {6}{G} — Creature — Wurm 7/6
> Reach, trample
> When this creature enters, you gain 5 life.
> {2}{G}, Exile this card from your graveyard: You gain 5 life.

The engine says it looks for: `discard`, `mill`

**P064a** — for `discard` the engine would bring:
**Adventurer's Airship** {3} — Artifact — Vehicle 3/2
> Flying
> Whenever this Vehicle attacks, draw a card, then discard a card.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P064b** — for `discard` the engine would bring:
**Zephyr Boots** {1} — Artifact — Equipment
> Equipped creature has flying.
> Whenever equipped creature deals combat damage to a player, draw a card, then discard a card.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P064c** — for `mill` the engine would bring:
**Rosheen, Roaring Prophet** {2}{R}{G} — Legendary Creature — Giant Shaman 4/4
> When Rosheen enters, mill six cards. You may put a card with {X} in its mana cost from among them into your hand.
> {T}: Reveal any number of cards with {X} in their mana cost in your hand. Add {C}{C} for each card revealed this way. Spend this mana only on costs that contain {X}.

**P064d** — for `mill` the engine would bring:
**Glowspore Shaman** {B}{G} — Creature — Elf Shaman 3/1
> When this creature enters, mill three cards. You may put a land card from your graveyard on top of your library. (To mill a card, put the top card of your library into your graveyard.)

---

### C065
**Glarb, Calamity's Augur** {B}{G}{U} — Legendary Creature — Frog Wizard Noble 2/4
> Deathtouch
> You may look at the top card of your library any time.
> You may play lands and cast spells with mana value 4 or greater from the top of your library.
> {T}: Surveil 2.

The engine says it looks for: `has:card+mv>=4`, `graveyard-ability`, `top-manipulation`, `fixing`

**P065a** — for `fixing` the engine would bring:
**Weather Maker** {3} — Artifact
> Landfall — Whenever a land you control enters, put a charge counter on this artifact.
> {T}: Add one mana of any color.
> {T}, Remove two charge counters from this artifact: Add {C}{C}.
> {T}, Remove three charge counters from this artifact: It deals 3 damage to any target.

**P065b** — for `fixing` the engine would bring:
**Cryptolith Fragment // Aurora of Emrakul** {3} — Artifact // Creature — Eldrazi Reflection
> This artifact enters tapped.
> {T}: Add one mana of any color. Each player loses 1 life.
> At the beginning of your upkeep, if each player has 10 or less life, transform this artifact. // Flying, deathtouch
> Whenever this creature attacks, each opponent loses 3 life.

**P065c** — for `top-manipulation` the engine would bring:
**Sinister Sabotage** {1}{U}{U} — Instant
> Counter target spell.
> Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P065d** — for `top-manipulation` the engine would bring:
**Boulderborn Dragon** {5} — Artifact Creature — Dragon 3/3
> Flying, vigilance
> Whenever this creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P065e** — for `has:card+mv>=4` the engine would bring:
**Quickbeam, Upstart Ent** {4}{G}{G} — Legendary Creature — Treefolk 5/6
> Whenever Quickbeam or another Treefolk you control enters, up to two target creatures each get +2/+2 and gain trample until end of turn.

**P065f** — for `has:card+mv>=4` the engine would bring:
**Depose // Deploy** {1}{W/U} // {2}{W}{U} — Instant // Instant
> Tap target creature.
> Draw a card. // Create two 1/1 colorless Thopter artifact creature tokens with flying, then you gain 1 life for each creature you control.

---

### C066
**Unbreakable Bond** {4}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield with a lifelink counter on it.

The engine says it looks for: `graveyard`, `mill`, `discard`, `has:creature+mv>=5`

**P066a** — for `mill` the engine would bring:
**Enter the God-Eternals** {2}{U}{U}{B} — Sorcery
> Enter the God-Eternals deals 4 damage to target creature and you gain life equal to the damage dealt this way. Target player mills four cards. Amass Zombies 4. (Put four +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

**P066b** — for `mill` the engine would bring:
**Duskmantle Guildmage** {U}{B} — Creature — Human Wizard 2/2
> {1}{U}{B}: Whenever a card is put into an opponent's graveyard from anywhere this turn, that player loses 1 life.
> {2}{U}{B}: Target player mills two cards.

**P066c** — for `graveyard` the engine would bring:
**Mephitic Vapors** {2}{B} — Sorcery
> All creatures get -1/-1 until end of turn.
> Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P066d** — for `graveyard` the engine would bring:
**Bog Witch** {2}{B} — Creature — Human Spellshaper 1/1
> {B}, {T}, Discard a card: Add {B}{B}{B}.

**P066e** — for `discard` the engine would bring:
**Heir of Falkenrath // Heir to the Night** {1}{B} — Creature — Vampire // Creature — Vampire Berserker 2/1
> Discard a card: Transform this creature. Activate only once each turn. // Flying

**P066f** — for `discard` the engine would bring:
**Alien Symbiosis** {1}{B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +1/+1, has menace, and is a Symbiote in addition to its other types.
> You may cast this card from your graveyard by discarding a card in addition to paying its other costs.

---

### C067
**Moldgraf Scavenger** {1}{G} — Creature — Fungus 0/4
> Delirium — This creature gets +3/+0 as long as there are four or more card types among cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `graveyard-types`

**P067a** — for `graveyard-types` the engine would bring:
**Favor of Jukai** {3}{G} — Enchantment — Aura
> Enchant artifact or creature
> As long as enchanted permanent is a creature, it gets +3/+3 and has reach.
> Channel — {1}{G}, Discard this card: Target creature gets +3/+3 and gains reach until end of turn.

**P067b** — for `graveyard-types` the engine would bring:
**Abzan Banner** {3} — Artifact
> {T}: Add {W}, {B}, or {G}.
> {W}{B}{G}, {T}, Sacrifice this artifact: Draw a card.

**P067c** — for `graveyard` the engine would bring:
**Lasyd Prowler** {2}{G}{G} — Creature — Snake Ranger 5/5
> When this creature enters, you may mill cards equal to the number of lands you control.
> Renew — {1}{G}, Exile this card from your graveyard: Put X +1/+1 counters on target creature, where X is the number of land cards in your graveyard. Activate only as a sorcery.

**P067d** — for `graveyard` the engine would bring:
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

**P067e** — for `mill` the engine would bring:
**Vessel of Nascency** {G} — Enchantment
> {1}{G}, Sacrifice this enchantment: Reveal the top four cards of your library. You may put an artifact, creature, enchantment, land, or planeswalker card from among them into your hand. Put the rest into your graveyard.

**P067f** — for `mill` the engine would bring:
**Reito Sentinel** {3} — Artifact Creature — Construct 3/3
> Defender
> When this creature enters, target player mills three cards. (They put the top three cards of their library into their graveyard.)
> {3}: Put target card from a graveyard on the bottom of its owner's library.

---

### C068
**Old Stickfingers** {X}{B}{G} — Legendary Creature — Horror */*
> When you cast this spell, reveal cards from the top of your library until you reveal X creature cards. Put all creature cards revealed this way into your graveyard, then put the rest on the bottom of your library in a random order.
> Old Stickfingers's power and toughness are each equal to the number of creature cards in your graveyard.

The engine says it looks for: `graveyard`, `reanimation`, `mill`, `sac-outlet`, `top-manipulation`

**P068a** — for `top-manipulation` the engine would bring:
**Keeper of the Quiet Hour** {3} — Artifact Creature — Chimera 3/2
> When this creature enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

**P068b** — for `top-manipulation` the engine would bring:
**Phyrexian Vivisector** {1}{B} — Creature — Phyrexian Human 2/2
> Whenever a creature you control dies, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

**P068c** — for `graveyard` the engine would bring:
**Burrowing Razormaw** {2}{G} — Creature — Beast 4/2
> When this creature dies, mill four cards. (Put the top four cards of your library into your graveyard.)

**P068d** — for `graveyard` the engine would bring:
**H.E.R.B.I.E., Lovable Robot** {2} — Legendary Artifact Creature — Robot Scout 1/1
> Flying
> At the beginning of combat on your turn, if you've cast a noncreature spell this turn, surveil 1.
> {T}: Add {C}.
> {1}, {T}: Add one mana of any color.

**P068e** — for `sac-outlet` the engine would bring:
**Vampiric Rites** {B} — Enchantment
> {1}{B}, Sacrifice a creature: You gain 1 life and draw a card.

**P068f** — for `sac-outlet` the engine would bring:
**Feaster of Fools** {4}{B}{B} — Creature — Demon 3/3
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Flying
> Devour 2 (As this creature enters, you may sacrifice any number of creatures. It enters with twice that many +1/+1 counters on it.)

---

### C069
**Werewhat** {3}{G} — Creature — Werewolf 4/3
> Daybound
> As Werewhat enters the battlefield, you may exile a creature card from your graveyard or hand. If you do, that card becomes this creature's back face and that back face has nightbound. If you exiled a card from your hand this way, draw a card.

The engine says it looks for: `graveyard`, `discard`, `mill`, `day-night`, `flash`

**P069a** — for `day-night` the engine would bring:
**Tireless Hauler // Dire-Strain Brawler** {4}{G} — Creature — Human Werewolf // Creature — Werewolf 4/5
> Vigilance
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Vigilance
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P069b** — for `day-night` the engine would bring:
**Bird Admirer // Wing Shredder** {2}{G} — Creature — Human Archer Werewolf // Creature — Werewolf 1/4
> Reach
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Reach
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P069c** — for `graveyard` the engine would bring:
**Tempest Hart // Scan the Clouds** {3}{G} // {1}{U} — Creature — Elemental Elk // Instant — Adventure 3/4
> Trample
> Whenever you cast a spell with mana value 5 or greater, put a +1/+1 counter on this creature. // Draw two cards, then discard two cards. (Then exile this card. You may cast the creature later from exile.)

**P069d** — for `graveyard` the engine would bring:
**Lotleth Troll** {B}{G} — Creature — Zombie Troll 2/1
> Trample
> Discard a creature card: Put a +1/+1 counter on this creature.
> {B}: Regenerate this creature.

**P069e** — for `mill` the engine would bring:
**Seed of Hope** {G} — Instant
> Mill two cards. You may put a permanent card from among the milled cards into your hand. You gain 2 life. (To mill two cards, put the top two cards of your library into your graveyard.)

**P069f** — for `mill` the engine would bring:
**Sudden Reclamation** {3}{G} — Instant
> Mill four cards, then return a creature card and a land card from your graveyard to your hand.

---

### C070
**Demon of Catastrophes** {2}{B}{B} — Creature — Demon 6/6
> As an additional cost to cast this spell, sacrifice a creature.
> Flying, trample

The engine says it looks for: `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`

**P070a** — for `death-payoff` the engine would bring:
**Slaughter-Priest of Mogis** {B}{R} — Creature — Minotaur Shaman 2/2
> Whenever you sacrifice a permanent, this creature gets +2/+0 until end of turn.
> {2}, Sacrifice another creature or an enchantment: This creature gains first strike until end of turn.

**P070b** — for `death-payoff` the engine would bring:
**Battle-Scarred Survivalist** {1}{B} — Creature — Klingon Scout 1/1
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever another creature dies, put a +1/+1 counter on this creature. This ability triggers only once each turn.

**P070c** — for `sacrifice-fodder` the engine would bring:
**Salt Vampire** {1}{B} — Creature — Vampire Shapeshifter 2/2
> Lifelink
> When this creature enters, look at target opponent's hand. You may choose a nonland card from it. If you do, that player exiles that card, then draws a card.

**P070d** — for `sacrifice-fodder` the engine would bring:
**Oni-Cult Anvil** {B}{R} — Artifact
> Whenever one or more artifacts you control leave the battlefield during your turn, create a 1/1 colorless Construct artifact creature token. This ability triggers only once each turn.
> {T}, Sacrifice an artifact: This artifact deals 1 damage to each opponent. You gain 1 life.

**P070e** — for `death-trigger` the engine would bring:
**Driver of the Dead** {3}{B} — Creature — Vampire 3/2
> When this creature dies, return target creature card with mana value 2 or less from your graveyard to the battlefield.

**P070f** — for `death-trigger` the engine would bring:
**Novice Occultist** {1}{B} — Creature — Human Wizard 1/2
> When this creature dies, you draw a card and you lose 1 life.
