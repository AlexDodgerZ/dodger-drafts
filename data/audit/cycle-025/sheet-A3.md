# Pairing audit cycle-025, auditor A3

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-025/A3.txt.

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

The engine says it looks for: `tokens`, `tribe-squirrel`, `sac-outlet`, `food`

**P002a** — for `sac-outlet` the engine would bring:
**Gorger Wurm** {3}{R}{G} — Creature — Wurm 5/5
> Devour 1 (As this creature enters, you may sacrifice any number of creatures. It enters with that many +1/+1 counters on it.)

**P002b** — for `sac-outlet` the engine would bring:
**Skullmulcher** {4}{G} — Creature — Elemental 3/3
> Devour 1 (As this creature enters, you may sacrifice any number of creatures. It enters with that many +1/+1 counters on it.)
> When this creature enters, draw a card for each creature it devoured.

**P002c** — for `food` the engine would bring:
**Bakersbane Duo** {1}{G} — Creature — Squirrel Raccoon 2/2
> When this creature enters, create a Food token.
> Whenever you expend 4, this creature gets +1/+1 until end of turn. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)

**P002d** — for `food` the engine would bring:
**Brandywine Farmer** {2}{G} — Creature — Halfling Peasant 1/1
> When this creature enters or leaves the battlefield, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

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

The engine says it looks for: `graveyard`, `mill`, `discard`, `fixing`

**P006a** — for `graveyard` the engine would bring:
**Umbral Collar Zealot** {1}{B} — Creature — Human Cleric 3/2
> Sacrifice another creature or artifact: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P006b** — for `graveyard` the engine would bring:
**Serum-Core Chimera** {2}{U}{R} — Creature — Phyrexian Chimera 2/4
> Flying
> Whenever you cast a noncreature spell, put an oil counter on this creature.
> Remove three oil counters from this creature: Draw a card. Then you may discard a nonland card. When you discard a card this way, this creature deals 3 damage to target creature or planeswalker. Activate only as a sorcery.

**P006c** — for `fixing` the engine would bring:
**Valley Rannet** {4}{R}{G} — Creature — Beast 6/3
> Mountaincycling {2}, forestcycling {2} ({2}, Discard this card: Search your library for a Mountain or Forest card, reveal it, put it into your hand, then shuffle.)

**P006d** — for `fixing` the engine would bring:
**Starting Column** {3} — Artifact
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {T}: Add one mana of any color.
> Max speed — {T}, Sacrifice this artifact: Draw two cards, then discard a card.

**P006e** — for `mill` the engine would bring:
**Found Footage** {1} — Artifact — Clue
> You may look at face-down creatures your opponents control any time.
> {2}, Sacrifice this artifact: Surveil 2, then draw a card. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P006f** — for `mill` the engine would bring:
**Vessel of Paramnesia** {1}{U} — Enchantment
> {U}, Sacrifice this enchantment: Target player mills three cards. Draw a card.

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

The engine says it looks for: `tokens`, `fixing`, `buff`

**P012a** — for `fixing` the engine would bring:
**Namazu Trader** {3}{B} — Creature — Fish Citizen 3/4
> When this creature enters, you lose 1 life and create a Treasure token.
> Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P012b** — for `fixing` the engine would bring:
**Mimic** {2} — Artifact — Treasure
> {T}, Sacrifice this artifact: Add one mana of any color.
> {2}: This artifact becomes a Shapeshifter artifact creature with base power and toughness 3/3 until end of turn.

**P012c** — for `buff` the engine would bring:
**Presumed Dead** {1}{B} — Instant
> Until end of turn, target creature gets +2/+0 and gains "When this creature dies, return it to the battlefield under its owner's control and suspect it." (A suspected creature has menace and can't block.)

**P012d** — for `buff` the engine would bring:
**Squee's Embrace** {R}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/+2.
> When enchanted creature dies, return that card to its owner's hand.

**P012e** — for `tokens` the engine would bring:
**Lingering Souls** {2}{W} — Sorcery
> Create two 1/1 white Spirit creature tokens with flying.
> Flashback {1}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P012f** — for `tokens` the engine would bring:
**Riftmarked Knight** {1}{W}{W} — Creature — Human Rebel Knight 2/2
> Protection from black; flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
> Suspend 3—{1}{W}{W}
> When the last time counter is removed from this card while it's exiled, create a 2/2 black Knight creature token with flanking, protection from white, and haste.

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

The engine says it looks for: `graveyard`, `discard`, `mill`, `proliferate`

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

The engine says it looks for: `colorless`, `artifacts`

**P018a** — for `colorless` the engine would bring:
**Chromatic Sphere** {1} — Artifact
> {1}, {T}, Sacrifice this artifact: Add one mana of any color. Draw a card. (Activate only as an instant.)

**P018b** — for `colorless` the engine would bring:
**Tormentor's Trident** {2} — Artifact — Equipment
> Equipped creature gets +3/+0 and attacks each combat if able.
> Equip {3}

**P018c** — for `artifacts` the engine would bring:
**Sudden Breakthrough** {1}{R} — Instant
> Target creature gets +2/+0 and gains first strike until end of turn.
> Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P018d** — for `artifacts` the engine would bring:
**Juggernaut** {4} — Artifact Creature — Juggernaut 5/3
> This creature attacks each combat if able.
> This creature can't be blocked by Walls.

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

The engine says it looks for: `high-toughness`

**P020a** — for `high-toughness` the engine would bring:
**Spire Golem** {6} — Artifact Creature — Golem 2/4
> Affinity for Islands (This spell costs {1} less to cast for each Island you control.)
> Flying

**P020b** — for `high-toughness` the engine would bring:
**Sylvok Replica** {3} — Artifact Creature — Shaman 1/3
> {G}, Sacrifice this creature: Destroy target artifact or enchantment.

---

### C121
**Setzer, Wandering Gambler** {1}{B}{R} — Legendary Creature — Human Rogue Pilot 2/2
> When Setzer enters, create The Blackjack, a legendary 3/3 colorless Vehicle artifact token with flying and crew 2.
> Whenever a Vehicle you control deals combat damage to a player, flip a coin.
> Whenever you win a coin flip, create two tapped Treasure tokens.

The engine says it looks for: `vehicles`, `coin-flip`

**P121a** — for `coin-flip` the engine would bring:
**Okaun, Eye of Chaos** {4}{R} — Legendary Creature — Cyclops Berserker 3/3
> Partner with Zndrsplt, Eye of Wisdom (When this creature enters, target player may put Zndrsplt into their hand from their library, then shuffle.)
> At the beginning of combat on your turn, flip a coin until you lose a flip.
> Whenever a player wins a coin flip, double Okaun's power and toughness until end of turn.

**P121b** — for `coin-flip` the engine would bring:
**Molten Birth** {1}{R}{R} — Sorcery
> Create two 1/1 red Elemental creature tokens, then flip a coin. If you win the flip, return Molten Birth to its owner's hand.

**P121c** — for `vehicles` the engine would bring:
**Ovalchase Dragster** {4} — Artifact — Vehicle 6/1
> Trample, haste
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

**P121d** — for `vehicles` the engine would bring:
**Captain America's Motorcycle** {1}{R} — Artifact — Vehicle 3/1
> Flash
> When this Vehicle enters, target creature or Vehicle gets +2/+0 until end of turn.
> Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C122
**Vance's Blasting Cannons // Spitfire Bastion** {3}{R} — Legendary Enchantment // Legendary Land
> At the beginning of your upkeep, exile the top card of your library. If it's a nonland card, you may cast that card this turn.
> Whenever you cast your third spell in a turn, you may transform Vance's Blasting Cannons. // (Transforms from Vance's Blasting Cannons.)
> {T}: Add {R}.
> {2}{R}, {T}: Spitfire Bastion deals 3 damage to any target.

The engine says it looks for: `spells`, `second-spell`

**P122a** — for `second-spell` the engine would bring:
**Molten Exhale** {1}{R} — Sorcery
> You may cast this spell as though it had flash if you behold a Dragon as an additional cost to cast it. (To behold a Dragon, choose a Dragon you control or reveal a Dragon card from your hand.)
> Molten Exhale deals 4 damage to target creature or planeswalker.

**P122b** — for `second-spell` the engine would bring:
**Lash Out** {1}{R} — Instant
> Lash Out deals 3 damage to target creature. Clash with an opponent. If you win, Lash Out deals 3 damage to that creature's controller. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

**P122c** — for `spells` the engine would bring:
**Wisecrack** {2}{R} — Instant
> Target creature deals damage equal to its power to itself. If that creature is attacking, Wisecrack deals 2 damage to that creature's controller.

**P122d** — for `spells` the engine would bring:
**Rivals' Duel** {3}{R} — Sorcery
> Choose two target creatures that share no creature types. Those creatures fight each other. (Each deals damage equal to its power to the other.)

---

### C123
**Sela, Tal Shiar Paradox** {3}{B} — Legendary Creature — Romulan Human Rogue 3/3
> Whenever Sela attacks, exile up to one target card from a graveyard.
> Whenever one or more cards leave your graveyard, create a tapped 2/2 black Romulan creature token.

The engine says it looks for: `graveyard`, `graveyard-ability`, `recursion`, `graveyard-exile`, `reanimation`, `cast-from-graveyard`

**P123a** — for `graveyard` the engine would bring:
**Zahur, Glory's Past** {W}{B} — Legendary Creature — Zombie Cat Warrior 3/2
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Sacrifice another creature: Surveil 1. Activate only once each turn.
> Max speed — Whenever a nontoken creature you control dies, create a tapped 2/2 black Zombie creature token.

**P123b** — for `graveyard` the engine would bring:
**Tortured Existence** {B} — Enchantment
> {B}, Discard a creature card: Return target creature card from your graveyard to your hand.

**P123c** — for `graveyard-exile` the engine would bring:
**Underworld Charger** {2}{B} — Creature — Nightmare Horse 3/3
> This creature can't block.
> Escape—{4}{B}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
> This creature escapes with two +1/+1 counters on it.

**P123d** — for `graveyard-exile` the engine would bring:
**Mogis's Favor** {B} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +2/-1.
> Escape—{2}{B}, Exile two other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

**P123e** — for `recursion` the engine would bring:
**Lurrus of the Dream-Den** {1}{W/B}{W/B} — Legendary Creature — Cat Nightmare 3/2
> Companion — Each permanent card in your starting deck has mana value 2 or less. (If this card is your chosen companion, you may put it into your hand from outside the game for {3} as a sorcery.)
> Lifelink
> Once during each of your turns, you may cast a permanent spell with mana value 2 or less from your graveyard.

**P123f** — for `recursion` the engine would bring:
**Tomb Blade** {4}{B}{B} — Artifact Creature — Necron 5/4
> Flying
> Whenever this creature deals combat damage to a player, that player loses life equal to the number of creatures they control unless they sacrifice a creature of their choice.
> Unearth {6}{B}{B}

---

### C124
**Cystbearer** {2}{G} — Creature — Phyrexian Beast 2/3
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

The engine says it looks for: `poison`, `buff`, `proliferate`, `evasion-granting`

**P124a** — for `poison` the engine would bring:
**Mycosynth Fiend** {2}{G} — Creature — Phyrexian Horror 2/2
> This creature gets +1/+1 for each poison counter your opponents have.

**P124b** — for `poison` the engine would bring:
**Dune Mover** {2} — Artifact Creature — Phyrexian Golem 2/1
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

**P124c** — for `buff` the engine would bring:
**Ent's Fury** {1}{G} — Sorcery
> Put a +1/+1 counter on target creature you control if its power is 4 or greater. Then that creature gets +1/+1 until end of turn and fights target creature you don't control.

**P124d** — for `buff` the engine would bring:
**Snarling Undorak** {2}{G}{G} — Creature — Beast 3/3
> {2}{G}: Target Beast creature gets +1/+1 until end of turn.
> Morph {1}{G}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P124e** — for `evasion-granting` the engine would bring:
**Case of the Shattered Pact** {2} — Enchantment — Case
> When this Case enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> To solve — There are five colors among permanents you control. (If unsolved, solve at the beginning of your end step.)
> Solved — At the beginning of combat on your turn, target creature you control gains flying, double strike, and vigilance until end of turn.

**P124f** — for `evasion-granting` the engine would bring:
**Agility Bobblehead** {3} — Artifact — Bobblehead
> {T}: Add one mana of any color.
> {3}, {T}: Up to X target creatures you control each gain haste until end of turn and can't be blocked this turn except by creatures with haste, where X is the number of Bobbleheads you control as you activate this ability.

---

### C125
**Stalwart Pathlighter** {2}{W} — Creature — Human Soldier 3/1
> Vigilance
> Coven — At the beginning of combat on your turn, if you control three or more creatures with different powers, creatures you control gain indestructible until end of turn.

The engine says it looks for: `buff`, `counter-giver`

**P125a** — for `counter-giver` the engine would bring:
**Naya Sojourners** {2}{R}{G}{W} — Creature — Elf Shaman 5/3
> When you cycle this card and when this creature dies, you may put a +1/+1 counter on target creature.
> Cycling {2}{G} ({2}{G}, Discard this card: Draw a card.)

**P125b** — for `counter-giver` the engine would bring:
**Bifur, Melodic Rider** {4}{R/W}{R/W} — Legendary Creature — Dwarf Bard 4/5
> Storied (If you control three or more artifacts, legendaries, and/or Sagas, you have an enduring story for the rest of the game.)
> Whenever Bifur enters or attacks, put a +1/+1 counter on target creature.
> As long as you have an enduring story, if a triggered ability of a Dwarf you control triggers, that ability triggers an additional time.

**P125c** — for `buff` the engine would bring:
**Juniper Order Rootweaver** {1}{W} — Creature — Human Druid 2/2
> Kicker {G} (You may pay an additional {G} as you cast this spell.)
> When this creature enters, if it was kicked, put a +1/+1 counter on target creature you control.

**P125d** — for `buff` the engine would bring:
**Guardian of Pilgrims** {1}{W} — Creature — Spirit Cleric 2/2
> When this creature enters, target creature gets +1/+1 until end of turn.

---

### C126
**Deathbonnet Sprout // Deathbonnet Hulk** {G} — Creature — Fungus // Creature — Fungus Horror 1/1
> At the beginning of your upkeep, mill a card. Then if there are three or more creature cards in your graveyard, transform this creature. (To mill a card, put the top card of your library into your graveyard.) // At the beginning of your upkeep, you may exile a card from a graveyard. If a creature card was exiled this way, put a +1/+1 counter on this creature.

The engine says it looks for: `graveyard`, `mill`, `discard`, `sac-outlet`

**P126a** — for `graveyard` the engine would bring:
**Gather the Pack** {1}{G} — Sorcery
> Reveal the top five cards of your library. You may put a creature card from among them into your hand. Put the rest into your graveyard.
> Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, put up to two creature cards from among the revealed cards into your hand instead of one.

**P126b** — for `graveyard` the engine would bring:
**Silverglade Pathfinder** {1}{G} — Creature — Dryad Spellshaper 1/1
> {1}{G}, {T}, Discard a card: Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

**P126c** — for `mill` the engine would bring:
**Circle of the Land Druid** {1}{G} — Creature — Gnome Druid 1/1
> When this creature enters, you may mill four cards. (You may put the top four cards of your library into your graveyard.)
> Natural Recovery — When this creature dies, return target land card from your graveyard to your hand.

**P126d** — for `mill` the engine would bring:
**Tapping at the Window** {1}{G} — Sorcery
> Look at the top three cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest into your graveyard.
> Flashback {2}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P126e** — for `sac-outlet` the engine would bring:
**Portcullis Vine** {G} — Creature — Plant Wall 0/3
> Defender (This creature can't attack.)
> {2}, {T}, Sacrifice a creature with defender: Draw a card.

**P126f** — for `sac-outlet` the engine would bring:
**It of the Horrid Swarm** {8} — Creature — Eldrazi Insect 4/4
> Emerge {6}{G} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
> When you cast this spell, create two 1/1 green Insect creature tokens.

---

### C127
**Scuttlegator** {4}{G/U}{G/U} — Creature — Crab Turtle Crocodile 6/6
> Defender
> {6}{G/U}{G/U}: Adapt 3. (If this creature has no +1/+1 counters on it, put three +1/+1 counters on it.)
> As long as this creature has a +1/+1 counter on it, it can attack as though it didn't have defender.

The engine says it looks for: `counter-giver`

**P127a** — for `counter-giver` the engine would bring:
**Revitalizing Repast // Old-Growth Grove** {B/G} — Instant // Land
> Put a +1/+1 counter on target creature. It gains indestructible until end of turn. // This land enters tapped.
> {T}: Add {B} or {G}.

**P127b** — for `counter-giver` the engine would bring:
**Overwhelming Encounter** {3}{G}{G} — Sorcery
> Creatures you control gain vigilance and trample until end of turn. Roll a d20.
> 1—9 | Creatures you control get +2/+2 until end of turn.
> 10—19 | Put two +1/+1 counters on each creature you control.
> 20 | Put four +1/+1 counters on each creature you control.

---

### C128
**Stone Docent** {1}{W} — Creature — Spirit Chimera 3/1
> {W}, Exile this card from your graveyard: You gain 2 life. Surveil 1. Activate only as a sorcery. (Look at the top card of your library. You may put it into your graveyard.)

The engine says it looks for: `discard`, `mill`

**P128a** — for `mill` the engine would bring:
**Millikin** {2} — Artifact Creature — Construct 0/1
> {T}, Mill a card: Add {C}. (Activate only as an instant. To mill a card, put the top card of your library into your graveyard.)

**P128b** — for `mill` the engine would bring:
**Lunatic Pandora** {1} — Legendary Artifact
> {2}, {T}: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
> {6}, {T}, Sacrifice Lunatic Pandora: Destroy target nonland permanent.

**P128c** — for `discard` the engine would bring:
**Starting Column** {3} — Artifact
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> {T}: Add one mana of any color.
> Max speed — {T}, Sacrifice this artifact: Draw two cards, then discard a card.

**P128d** — for `discard` the engine would bring:
**Ceremonial Knife** {1} — Artifact — Equipment
> Equipped creature gets +1/+0 and has "Whenever this creature deals combat damage, create a Blood token." (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

---

### C129
**Glowstone Recluse** {2}{G} — Creature — Spider 2/3
> Mutate {3}{G} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
> Reach
> Whenever this creature mutates, put two +1/+1 counters on it.

The engine says it looks for: `has:creature+not:human`, `mutate`

**P129a** — for `mutate` the engine would bring:
**Trumpeting Gnarr** {1}{G}{U} — Creature — Beast 3/3
> Mutate {3}{G/U}{G/U} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
> Whenever this creature mutates, create a 3/3 green Beast creature token.

**P129b** — for `mutate` the engine would bring:
**Migratory Greathorn** {3}{G} — Creature — Beast 3/4
> Mutate {2}{G} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
> Whenever this creature mutates, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

**P129c** — for `has:creature+not:human` the engine would bring:
**Bramble Familiar // Fetch Quest** {1}{G} // {5}{G}{G} — Creature — Elemental Raccoon // Sorcery — Adventure 2/2
> {T}: Add {G}.
> {1}{G}, {T}, Discard a card: Return this creature to its owner's hand. // Mill seven cards. Then put a creature, enchantment, or land card from among the milled cards onto the battlefield.

**P129d** — for `has:creature+not:human` the engine would bring:
**Tel-Jilad Chosen** {1}{G} — Creature — Elf Warrior 2/1
> Protection from artifacts

---

### C130
**Jetmir's Fixer** {R}{G} — Creature — Cat Warrior 2/2
> {R}{G}: This creature gets +1/+1 until end of turn. If mana from a Treasure was spent to activate this ability, put a +1/+1 counter on this creature instead.

The engine says it looks for: `treasure`

**P130a** — for `treasure` the engine would bring:
**Dori, Bearer of Friends** {2}{R} — Legendary Creature — Dwarf Warrior 3/2
> Trample
> When Dori enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P130b** — for `treasure` the engine would bring:
**Gold Pan** {2} — Artifact — Equipment
> When this Equipment enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Equipped creature gets +1/+1.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

---

### C131
**Tracker's Instincts** {1}{G} — Sorcery
> Reveal the top four cards of your library. Put a creature card from among them into your hand and the rest into your graveyard.
> Flashback {2}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `graveyard`, `discard`, `mill`, `graveyard-ability`

**P131a** — for `graveyard-ability` the engine would bring:
**Deep Reconnaissance** {2}{G} — Sorcery
> Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.
> Flashback {4}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P131b** — for `graveyard-ability` the engine would bring:
**Me, the Immortal** {2}{G}{U}{R} — Legendary Creature — Human Rogue 3/3
> At the beginning of combat on your turn, put your choice of a +1/+1, first strike, vigilance, or menace counter on Me.
> Counters remain on Me as it moves to any zone other than a player's hand or library.
> You may cast this card from your graveyard by discarding two cards in addition to paying its other costs.

**P131c** — for `graveyard` the engine would bring:
**Old Rutstein** {1}{B}{G} — Legendary Creature — Human Peasant 1/4
> When Old Rutstein enters and at the beginning of your upkeep, mill a card. If a land card is milled this way, create a Treasure token. If a creature card is milled this way, create a 1/1 green Insect creature token. If a noncreature, nonland card is milled this way, create a Blood token.

**P131d** — for `graveyard` the engine would bring:
**Millstone** {2} — Artifact
> {2}, {T}: Target player mills two cards.

**P131e** — for `mill` the engine would bring:
**Necron Monolith** {7} — Artifact — Vehicle 7/7
> Flying, indestructible
> Eternity Gate — Whenever this Vehicle attacks, mill three cards. For each creature card milled this way, create a 2/2 black Necron Warrior artifact creature token.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

**P131f** — for `mill` the engine would bring:
**Malevolent Rumble** {1}{G} — Sorcery
> Reveal the top four cards of your library. You may put a permanent card from among them into your hand. Put the rest into your graveyard. Create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

---

### C132
**Grapeshot** {1}{R} — Sorcery
> Grapeshot deals 1 damage to any target.
> Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

The engine says it looks for: `spells`, `second-spell`

**P132a** — for `second-spell` the engine would bring:
**Fiery Conclusion** {1}{R} — Instant
> As an additional cost to cast this spell, sacrifice a creature.
> Fiery Conclusion deals 5 damage to target creature.

**P132b** — for `second-spell` the engine would bring:
**Grab the Prize** {1}{R} — Sorcery
> As an additional cost to cast this spell, discard a card.
> Draw two cards. If the discarded card wasn't a land card, Grab the Prize deals 2 damage to each opponent.

**P132c** — for `spells` the engine would bring:
**Soulfire Eruption** {6}{R}{R}{R} — Sorcery
> Choose any number of target creatures, planeswalkers, and/or players. For each of them, exile the top card of your library, then Soulfire Eruption deals damage equal to that card's mana value to that permanent or player. You may play the exiled cards until the end of your next turn.

**P132d** — for `spells` the engine would bring:
**Awaken the Sleeper** {3}{R} — Sorcery
> Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. If it's equipped, you may destroy all Equipment attached to that creature.

---

### C133
**Lyra, Tolarian Archangel** {1}{U}{U} — Legendary Creature — Angel Wizard 3/3
> Flying
> At the beginning of each end step, if you've drawn three or more cards this turn, create a 3/3 blue Angel creature token with flying.
> {3}{U}{U}: Until end of turn, whenever Lyra deals combat damage to a player, draw two cards.

The engine says it looks for: `extra-draw`

**P133a** — for `extra-draw` the engine would bring:
**Inga Rune-Eyes** {3}{U} — Legendary Creature — Human Wizard 3/3
> When Inga Rune-Eyes enters, scry 3.
> When Inga Rune-Eyes dies, draw three cards if three or more creatures died this turn.

**P133b** — for `extra-draw` the engine would bring:
**Jeskai Elder** {1}{U} — Creature — Human Monk 1/2
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.

---

### C134
**Korvold, Fae-Cursed King** {2}{B}{R}{G} — Legendary Creature — Dragon Noble 4/4
> Flying
> Whenever Korvold enters or attacks, sacrifice another permanent.
> Whenever you sacrifice a permanent, put a +1/+1 counter on Korvold and draw a card.

The engine says it looks for: `sacrifice-fodder`, `sac-outlet`, `fixing`

**P134a** — for `fixing` the engine would bring:
**Explosive Vegetation** {3}{G} — Sorcery
> Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

**P134b** — for `fixing` the engine would bring:
**Rakish Revelers** {2}{R}{G}{W} — Creature — Elf Druid Rogue 5/3
> When this creature enters, create a 1/1 green and white Citizen creature token.
> {2}, Exile this card from your hand: Target land gains "{T}: Add {R}, {G}, or {W}" until this card is cast from exile. You may cast this card for as long as it remains exiled.

**P134c** — for `sac-outlet` the engine would bring:
**Lash of the Balrog** {B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature or pay {4}.
> Destroy target creature.

**P134d** — for `sac-outlet` the engine would bring:
**Unrooted Ancestor** {2}{B} — Creature — Spirit Cleric 3/2
> Flash
> {1}, Sacrifice another creature: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it.)

**P134e** — for `sacrifice-fodder` the engine would bring:
**Sprout Swarm** {1}{G} — Instant
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
> Create a 1/1 green Saproling creature token.

**P134f** — for `sacrifice-fodder` the engine would bring:
**Imodane's Recruiter // Train Troops** {2}{R} // {4}{W} — Creature — Human Knight // Sorcery — Adventure 2/2
> When this creature enters, creatures you control get +1/+0 and gain haste until end of turn. // Create two 2/2 white Knight creature tokens with vigilance. (Then exile this card. You may cast the creature later from exile.)

---

### C135
**Banishing Stroke** {5}{W} — Instant
> Put target artifact, creature, or enchantment on the bottom of its owner's library.
> Miracle {W} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

The engine says it looks for: `top-manipulation`, `scry`

**P135a** — for `top-manipulation` the engine would bring:
**Carrot Cake** {1}{W} — Artifact — Food
> When this artifact enters and when you sacrifice it, create a 1/1 white Rabbit creature token and scry 1. (Look at the top card of your library. You may put that card on the bottom.)
> {2}, {T}, Sacrifice this artifact: You gain 3 life.

**P135b** — for `top-manipulation` the engine would bring:
**Stone Docent** {1}{W} — Creature — Spirit Chimera 3/1
> {W}, Exile this card from your graveyard: You gain 2 life. Surveil 1. Activate only as a sorcery. (Look at the top card of your library. You may put it into your graveyard.)

**P135c** — for `scry` the engine would bring:
**Aang's Iceberg** {2}{W} — Enchantment
> Flash
> When this enchantment enters, exile up to one other target nonland permanent until this enchantment leaves the battlefield.
> Waterbend {3}: Sacrifice this enchantment. If you do, scry 2. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

**P135d** — for `scry` the engine would bring:
**Compassionate Healer** {1}{W} — Creature — Human Cleric Ally 2/2
> Whenever this creature becomes tapped, you gain 1 life and scry 1. (Look at the top card of your library. You may put it on the bottom.)

---

### C136
**Simic Guildmage** {G/U}{G/U} — Creature — Elf Wizard 2/2
> ({G/U} can be paid with either {G} or {U}.)
> {1}{G}: Move a +1/+1 counter from target creature onto another target creature with the same controller.
> {1}{U}: Attach target Aura attached to a permanent to another permanent with the same controller.

The engine says it looks for: `auras`, `counters`

**P136a** — for `auras` the engine would bring:
**Arcanum Wings** {1}{U} — Enchantment — Aura
> Enchant creature
> Enchanted creature has flying.
> Aura swap {2}{U} ({2}{U}: Exchange this Aura with an Aura card in your hand.)

**P136b** — for `auras` the engine would bring:
**Curse of the Werefox** {2}{G} — Sorcery
> Create a Monster Role token attached to target creature you control. When you do, that creature fights up to one target creature you don't control. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1 and has trample. Creatures that fight each deal damage equal to their power to the other.)

**P136c** — for `counters` the engine would bring:
**Nimbus Swimmer** {X}{G}{U} — Creature — Leviathan 0/0
> Flying
> This creature enters with X +1/+1 counters on it.

**P136d** — for `counters` the engine would bring:
**Bright-Palm, Soul Awakener** {1}{R}{G}{W} — Legendary Creature — Fox Shaman 4/3
> Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
> Whenever this creature attacks, double the number of +1/+1 counters on target creature. That creature can't be blocked by creatures with power 2 or less this turn.

---

### C137
**Phantatog** {1}{W}{U} — Creature — Atog 1/2
> Sacrifice an enchantment: This creature gets +1/+1 until end of turn.
> Discard a card: This creature gets +1/+1 until end of turn.

The engine says it looks for: `enchantments`, `graveyard-ability`, `has:card+madness`

**P137a** — for `graveyard-ability` the engine would bring:
**Open Communications** {U} — Sorcery
> Draw a card.
> Beam me up {2}{U} (You may cast this card from your graveyard for {2}{U} if you also return a creature you control to its owner's hand. Then exile this spell.)

**P137b** — for `graveyard-ability` the engine would bring:
**Etherium Abomination** {3}{U}{B} — Artifact Creature — Horror 4/3
> Unearth {1}{U}{B} ({1}{U}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P137c** — for `has:card+madness` the engine would bring:
**Just the Wind** {1}{U} — Instant
> Return target creature to its owner's hand.
> Madness {U} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P137d** — for `has:card+madness` the engine would bring:
**Nagging Thoughts** {1}{U} — Sorcery
> Look at the top two cards of your library. Put one of them into your hand and the other into your graveyard.
> Madness {1}{U} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P137e** — for `enchantments` the engine would bring:
**Hidden Stockpile** {W}{B} — Enchantment
> Revolt — At the beginning of your end step, if a permanent left the battlefield under your control this turn, create a 1/1 colorless Servo artifact creature token.
> {1}, Sacrifice a creature: Scry 1.

**P137f** — for `enchantments` the engine would bring:
**Kismet** {3}{W} — Enchantment
> Artifacts, creatures, and lands your opponents control enter tapped.

---

### C138
**Storrev, Devkarin Lich** {1}{B}{B}{G} — Legendary Creature — Zombie Elf Wizard 5/4
> Trample
> Whenever Storrev deals combat damage to a player or planeswalker, return to your hand target creature or planeswalker card in your graveyard that wasn't put there this combat.

The engine says it looks for: `mill`, `evasion-granting`, `discard`, `fixing`

**P138a** — for `mill` the engine would bring:
**One Ring to Rule Them All** {2}{B}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — The Ring tempts you, then each player mills cards equal to your Ring-bearer's power.
> II — Destroy all nonlegendary creatures.
> III — Each opponent loses 1 life for each creature card in that player's graveyard.

**P138b** — for `mill` the engine would bring:
**Millstone** {2} — Artifact
> {2}, {T}: Target player mills two cards.

**P138c** — for `discard` the engine would bring:
**Doctor Doom, King of Latveria** {1}{U}{B}{R} — Legendary Creature — Human Noble Villain 3/3
> Whenever you discard one or more land cards, each opponent loses 2 life.
> At the beginning of combat on your turn, target Villain you control gains menace until end of turn. It connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P138d** — for `discard` the engine would bring:
**Thrór's Map** {2} — Legendary Artifact
> When Thrór's Map enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}, {T}: Draw a card, then discard a card.

**P138e** — for `evasion-granting` the engine would bring:
**Lore, Positronic Provocateur** {1}{U/B}{U/B} — Legendary Artifact Creature — Android Rogue 2/3
> When Lore enters, choose one —
> • Target creature gets +1/+0 until end of turn and can't be blocked this turn.
> • Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

**P138f** — for `evasion-granting` the engine would bring:
**Trygon Prime** {2}{G}{U} — Creature — Tyranid 4/4
> Subterranean Assault — Whenever this creature attacks, put a +1/+1 counter on it and a +1/+1 counter on up to one other target attacking creature. That creature can't be blocked this turn.

---

### C139
**Davros, Dalek Creator** {1}{U}{B}{R} — Legendary Artifact Creature — Alien Scientist 3/4
> Menace
> At the beginning of your end step, create a 3/3 black Dalek artifact creature token with menace if an opponent lost 3 or more life this turn. Then each opponent who lost 3 or more life this turn faces a villainous choice — You draw a card, or that player discards a card.

The engine says it looks for: `speed`, `fixing`

**P139a** — for `speed` the engine would bring:
**Slick Imitator** {1}{U} — Creature — Ooze 1/3
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — {1}, Sacrifice this creature: Copy target spell you control. You may choose new targets for the copy. (A copy of a permanent spell becomes a token.)

**P139b** — for `speed` the engine would bring:
**Mendicant Core, Guidelight** {W}{U} — Legendary Artifact Creature — Robot */3
> Mendicant Core's power is equal to the number of artifacts you control.
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — Whenever you cast an artifact spell, you may pay {1}. If you do, copy it. (The copy becomes a token.)

**P139c** — for `fixing` the engine would bring:
**Avid Reclaimer** {2}{G} — Creature — Human Druid 2/2
> {T}: Add {G} or {U}. If you control a Nissa planeswalker, you gain 2 life.

**P139d** — for `fixing` the engine would bring:
**Savage Ventmaw** {4}{R}{G} — Creature — Dragon 4/4
> Flying
> Whenever this creature attacks, add {R}{R}{R}{G}{G}{G}. Until end of turn, you don't lose this mana as steps and phases end.

---

### C140
**Highspire Bell-Ringer** {2}{U} — Creature — Djinn Monk 1/4
> Flying
> The second spell you cast each turn costs {1} less to cast.

The engine says it looks for: `second-spell`

**P140a** — for `second-spell` the engine would bring:
**Quench** {1}{U} — Instant
> Counter target spell unless its controller pays {2}.

**P140b** — for `second-spell` the engine would bring:
**Maximize Altitude** {U} — Sorcery
> Target creature gets +1/+1 and gains flying until end of turn.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

---

### C141
**Dead Revels** {3}{B} — Sorcery
> Spectacle {1}{B} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.)
> Return up to two target creature cards from your graveyard to your hand.

The engine says it looks for: `graveyard`, `mill`, `discard`, `drain`, `attackers`

**P141a** — for `drain` the engine would bring:
**Molten-Tail Masticore** {4} — Artifact Creature — Masticore 4/4
> At the beginning of your upkeep, sacrifice this creature unless you discard a card.
> {4}, Exile a creature card from your graveyard: This creature deals 4 damage to any target.
> {2}: Regenerate this creature.

**P141b** — for `drain` the engine would bring:
**Vampiric Touch** {2}{B} — Sorcery
> Vampiric Touch deals 2 damage to target opponent or planeswalker and you gain 2 life.

**P141c** — for `mill` the engine would bring:
**Eerie Gravestone** {2} — Artifact
> When this artifact enters, draw a card.
> {1}{B}, Sacrifice this artifact: Mill four cards. You may put a creature card from among them into your hand. (To mill four cards, put the top four cards of your library into your graveyard.)

**P141d** — for `mill` the engine would bring:
**Gray Slaad // Entropic Decay** {2}{B} // {1}{B} — Creature — Frog Horror // Sorcery — Adventure 4/1
> As long as there are four or more creature cards in your graveyard, this creature has menace and deathtouch. // Mill four cards. (Then exile this card. You may cast the creature later from exile.)

**P141e** — for `graveyard` the engine would bring:
**Appendage Amalgam** {2}{B} — Enchantment Creature — Horror 3/2
> Flash
> Whenever this creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P141f** — for `graveyard` the engine would bring:
**Disturbing Mirth** {B}{R} — Enchantment
> When this enchantment enters, you may sacrifice another enchantment or creature. If you do, draw two cards.
> When you sacrifice this enchantment, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

---

### C142
**Crop Sigil** {G} — Enchantment
> At the beginning of your upkeep, you may mill a card.
> Delirium — {2}{G}, Sacrifice this enchantment: Return up to one target creature card and up to one target land card from your graveyard to your hand. Activate only if there are four or more card types among cards in your graveyard.

The engine says it looks for: `graveyard`, `graveyard-types`, `mill`, `discard`, `lands-in-graveyard`

**P142a** — for `lands-in-graveyard` the engine would bring:
**Roiling Regrowth** {2}{G} — Instant
> Sacrifice a land. Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

**P142b** — for `lands-in-graveyard` the engine would bring:
**Loamcrafter Faun** {2}{G} — Creature — Satyr Druid 3/3
> When this creature enters, you may discard one or more land cards. When you do, return up to that many target nonland permanent cards from your graveyard to your hand.

**P142c** — for `mill` the engine would bring:
**Moldgraf Millipede** {4}{G} — Creature — Insect Horror 2/2
> When this creature enters, mill three cards, then put a +1/+1 counter on this creature for each creature card in your graveyard. (To mill three cards, put the top three cards of your library into your graveyard.)

**P142d** — for `mill` the engine would bring:
**Malevolent Rumble** {1}{G} — Sorcery
> Reveal the top four cards of your library. You may put a permanent card from among them into your hand. Put the rest into your graveyard. Create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

**P142e** — for `discard` the engine would bring:
**Silverglade Pathfinder** {1}{G} — Creature — Dryad Spellshaper 1/1
> {1}{G}, {T}, Discard a card: Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

**P142f** — for `discard` the engine would bring:
**Rushwood Herbalist** {2}{G} — Creature — Human Spellshaper 2/2
> {G}, {T}, Discard a card: Regenerate target creature.

---

### C143
**Herald of the Sun** {4}{W}{W} — Creature — Angel 4/4
> Flying
> {3}{W}: Put a +1/+1 counter on another target creature with flying.

The engine says it looks for: `fliers`

**P143a** — for `fliers` the engine would bring:
**Granite Witness** {2}{W}{U} — Artifact Creature — Gargoyle Detective 3/2
> Flying, vigilance
> Disguise {W/U}{W/U} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
> When this creature is turned face up, you may tap or untap target creature.

**P143b** — for `fliers` the engine would bring:
**Cloudchaser Eagle** {3}{W} — Creature — Bird 2/2
> Flying
> When this creature enters, destroy target enchantment.

---

### C144
**Call the Bloodline** {1}{B} — Enchantment
> {1}, Discard a card: Create a 1/1 black Vampire Knight creature token with lifelink. Activate only once each turn.

The engine says it looks for: `graveyard-ability`, `has:card+madness`

**P144a** — for `graveyard-ability` the engine would bring:
**Venom, Evil Unleashed** {4}{B} — Legendary Creature — Symbiote Villain 4/5
> Deathtouch
> {2}{B}, Exile this card from your graveyard: Put two +1/+1 counters on target creature. It gains deathtouch until end of turn. Activate only as a sorcery.

**P144b** — for `graveyard-ability` the engine would bring:
**Teacher's Pest** {B}{G} — Creature — Skeleton Pest 1/1
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever this creature attacks, you gain 1 life.
> {B}{G}: Return this card from your graveyard to the battlefield tapped.

**P144c** — for `has:card+madness` the engine would bring:
**Psychotic Episode** {1}{B}{B} — Sorcery
> Target player reveals their hand and the top card of their library. You choose a card revealed this way. That player puts the chosen card on the bottom of their library.
> Madness {1}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P144d** — for `has:card+madness` the engine would bring:
**Markov Baron** {2}{B} — Creature — Vampire Noble 2/2
> Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
> Lifelink
> Other Vampires you control get +1/+1.
> Madness {2}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

---

### C145
**The Celestus** {3} — Legendary Artifact
> If it's neither day nor night, it becomes day as The Celestus enters.
> {T}: Add one mana of any color.
> {3}, {T}: If it's night, it becomes day. Otherwise, it becomes night. Activate only as a sorcery.
> Whenever day becomes night or night becomes day, you gain 1 life. You may draw a card. If you do, discard a card.

The engine says it looks for: `day-night`, `graveyard-ability`, `has:creature+daybound`

**P145a** — for `has:creature+daybound` the engine would bring:
**Fearful Villager // Fearsome Werewolf** {2}{R} — Creature — Human Werewolf // Creature — Werewolf 2/3
> Menace (This creature can't be blocked except by two or more creatures.)
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Menace (This creature can't be blocked except by two or more creatures.)
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P145b** — for `has:creature+daybound` the engine would bring:
**Weary Prisoner // Wrathful Jailbreaker** {3}{R} — Creature — Human Werewolf // Creature — Werewolf 2/6
> Defender
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // This creature attacks each combat if able.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P145c** — for `day-night` the engine would bring:
**Wolfkin Outcast // Wedding Crasher** {5}{G} — Creature — Human Werewolf // Creature — Werewolf 5/4
> This spell costs {2} less to cast if you control a Wolf or Werewolf.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever this creature or another Wolf or Werewolf you control dies, draw a card.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P145d** — for `day-night` the engine would bring:
**Infestation Expert // Infested Werewolf** {4}{G} — Creature — Human Werewolf // Creature — Werewolf 3/4
> Whenever this creature enters or attacks, create a 1/1 green Insect creature token.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever this creature enters or attacks, create two 1/1 green Insect creature tokens.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P145e** — for `graveyard-ability` the engine would bring:
**Jaya's Phoenix** {4}{R} — Creature — Phoenix 3/3
> Flying, haste
> Whenever this creature deals combat damage to a player or planeswalker, copy the next loyalty ability you activate this turn when you activate it. You may choose new targets for the copy.
> Whenever you cast a planeswalker spell, you may return this card from your graveyard to the battlefield.

**P145f** — for `graveyard-ability` the engine would bring:
**Retriever Phoenix** {3}{R} — Creature — Phoenix 2/2
> Flying, haste
> When this creature enters, if you cast it, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)
> As long as this card is in your graveyard, if you would learn, you may instead return this card to the battlefield.

---

### C146
**Glimpse of Freedom** {1}{U} — Instant
> Draw a card.
> Escape—{2}{U}, Exile five other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

The engine says it looks for: `mill`, `discard`, `graveyard`

**P146a** — for `mill` the engine would bring:
**Screaming Swarm** {5}{U} — Creature — Bird Horror 4/4
> Flying
> Whenever you attack with one or more creatures, target player mills that many cards. (To mill a card, a player puts the top card of their library into their graveyard.)
> {2}{U}: Put this card from your graveyard into your library second from the top.

**P146b** — for `mill` the engine would bring:
**Banishing Betrayal** {1}{U} — Instant
> Return target nonland permanent to its owner's hand. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

**P146c** — for `discard` the engine would bring:
**Murmuring Volume** {3} — Artifact — Book
> {T}: Add one mana of any color.
> {2}, {T}, Discard a card: Draw a card.

**P146d** — for `discard` the engine would bring:
**Keen Buccaneer** {2}{U} — Creature — Octopus Pirate 2/3
> Vigilance
> Exhaust — {1}{U}: Draw a card, then discard a card. Put a +1/+1 counter on this creature. (Activate each exhaust ability only once.)

**P146e** — for `graveyard` the engine would bring:
**Marauding Sphinx** {3}{U}{U} — Creature — Sphinx Rogue 3/5
> Flying, vigilance, ward {2}
> Whenever you commit a crime, surveil 2. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

**P146f** — for `graveyard` the engine would bring:
**Coral Colony** {1}{U} — Creature — Wall 1/4
> Defender
> {1}{U}, {T}: Target player mills X cards, where X is the number of creatures you control with defender. (To mill a card, a player puts the top card of their library into their graveyard.)

---

### C147
**Marut** {8} — Artifact Creature — Construct 7/7
> Trample
> When this creature enters, if mana from a Treasure was spent to cast it, create a Treasure token for each mana from a Treasure spent to cast it. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

The engine says it looks for: `treasure`, `cheat-into-play`

**P147a** — for `treasure` the engine would bring:
**Hit the Mother Lode** {4}{R}{R}{R} — Sorcery
> Discover 10. If the discovered card's mana value is less than 10, create a number of tapped Treasure tokens equal to the difference. (To discover 10, exile cards from the top of your library until you exile a nonland card with mana value 10 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

**P147b** — for `treasure` the engine would bring:
**Luck Bobblehead** {3} — Artifact — Bobblehead
> {T}: Add one mana of any color.
> {1}, {T}: Roll X six-sided dice, where X is the number of Bobbleheads you control. Create a tapped Treasure token for each even result. If you rolled 6 exactly seven times, you win the game.

**P147c** — for `cheat-into-play` the engine would bring:
**Wumpus Aberration** {3}{G} — Creature — Eldrazi Beast 6/6
> Devoid (This card has no color.)
> When you cast this spell, if {C} wasn't spent to cast it, target opponent may put a creature card from their hand onto the battlefield.
> Trample

**P147d** — for `cheat-into-play` the engine would bring:
**Tooth and Nail** {5}{G}{G} — Sorcery
> Choose one —
> • Search your library for up to two creature cards, reveal them, put them into your hand, then shuffle.
> • Put up to two creature cards from your hand onto the battlefield.
> Entwine {2} (Choose both if you pay the entwine cost.)

---

### C148
**Thada Adel, Acquisitor** {1}{U}{U} — Legendary Creature — Merfolk Rogue 2/2
> Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
> Whenever Thada Adel deals combat damage to a player, search that player's library for an artifact card and exile it. Then that player shuffles. Until end of turn, you may play that card.

The engine says it looks for: `evasion-granting`

**P148a** — for `evasion-granting` the engine would bring:
**Harvest Hand // Scrounged Scythe** {3} — Artifact Creature — Scarecrow // Artifact — Equipment 2/2
> When this creature dies, return it to the battlefield transformed under your control. // Equipped creature gets +1/+1.
> As long as equipped creature is a Human, it has menace. (It can't be blocked except by two or more creatures.)
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P148b** — for `evasion-granting` the engine would bring:
**Bladed Pinions** {2} — Artifact — Equipment
> Equipped creature has flying and first strike.
> Equip {2}

---

### C149
**Ulvenwald Mystics // Ulvenwald Primordials** {2}{G}{G} — Creature — Human Shaman Werewolf // Creature — Werewolf 3/3
> At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // {G}: Regenerate this creature.
> At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

The engine says it looks for: `flash`

**P149a** — for `flash` the engine would bring:
**Reach for the Sky** {3}{G} — Enchantment — Aura
> Flash
> Enchant creature
> Enchanted creature gets +3/+2 and has reach.
> When this Aura is put into a graveyard from the battlefield, draw a card.

**P149b** — for `flash` the engine would bring:
**Planar Genesis** {G}{U} — Instant
> Look at the top four cards of your library. You may put a land card from among them onto the battlefield tapped. If you don't, put a card from among them into your hand. Put the rest on the bottom of your library in a random order.

---

### C150
**Reckless Detective** {1}{R} — Creature — Devil Detective 0/3
> Whenever this creature attacks, you may sacrifice an artifact or discard a card. If you do, draw a card and this creature gets +2/+0 until end of turn.

The engine says it looks for: `artifacts`, `graveyard-ability`, `has:card+treasure|food|clues`

**P150a** — for `has:card+treasure|food|clues` the engine would bring:
**Prismari Command** {1}{U}{R} — Instant
> Choose two —
> • Prismari Command deals 2 damage to any target.
> • Target player draws two cards, then discards two cards.
> • Target player creates a Treasure token.
> • Destroy target artifact.

**P150b** — for `has:card+treasure|food|clues` the engine would bring:
**The Underworld Cookbook** {1} — Artifact — Book
> {T}, Discard a card: Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {4}, {T}, Sacrifice this artifact: Return target creature card from your graveyard to your hand.

**P150c** — for `artifacts` the engine would bring:
**Hard-Won Jitte** {1}{R} — Artifact — Equipment
> Equipped creature has double strike.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P150d** — for `artifacts` the engine would bring:
**Starfleet Security** {R} — Creature — Human Officer 1/1
> Haste
> When this creature dies during your turn, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

**P150e** — for `graveyard-ability` the engine would bring:
**Solstice Revelations** {2}{R} — Instant — Lesson
> Exile cards from the top of your library until you exile a nonland card. You may cast that card without paying its mana cost if the spell's mana value is less than the number of Mountains you control. If you don't cast that card this way, put it into your hand.
> Flashback {6}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P150f** — for `graveyard-ability` the engine would bring:
**Kathari Bomber** {1}{B}{R} — Creature — Bird Shaman 2/2
> Flying
> When this creature deals combat damage to a player, create two 1/1 red Goblin creature tokens and sacrifice this creature.
> Unearth {3}{B}{R} ({3}{B}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

---

### C151
**Necromancer's Familiar** {3}{B} — Creature — Bird Spirit 3/1
> Flying
> Hellbent — This creature has lifelink as long as you have no cards in hand.
> {B}, Discard a card: This creature gains indestructible until end of turn. Tap it.

The engine says it looks for: `discard`, `graveyard-ability`, `has:card+madness`

**P151a** — for `has:card+madness` the engine would bring:
**Asylum Visitor** {1}{B} — Creature — Vampire Wizard 3/1
> At the beginning of each player's upkeep, if that player has no cards in hand, you draw a card and you lose 1 life.
> Madness {1}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P151b** — for `has:card+madness` the engine would bring:
**Bloodhall Priest** {2}{B}{R} — Creature — Vampire Cleric 4/4
> Whenever this creature enters or attacks, if you have no cards in hand, this creature deals 2 damage to any target.
> Madness {1}{B}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P151c** — for `discard` the engine would bring:
**Stronghold Rats** {2}{B} — Creature — Rat 2/1
> Shadow (This creature can block or be blocked by only creatures with shadow.)
> Whenever this creature deals combat damage to a player, each player discards a card.

**P151d** — for `discard` the engine would bring:
**Elaborate Firecannon** {2} — Artifact
> This artifact doesn't untap during your untap step.
> {4}, {T}: This artifact deals 2 damage to any target.
> At the beginning of your upkeep, you may discard a card. If you do, untap this artifact.

**P151e** — for `graveyard-ability` the engine would bring:
**Blood Speaker** {3}{B} — Creature — Ogre Shaman 3/2
> At the beginning of your upkeep, you may sacrifice this creature. If you do, search your library for a Demon card, reveal that card, put it into your hand, then shuffle.
> Whenever a Demon you control enters, return this card from your graveyard to your hand.

**P151f** — for `graveyard-ability` the engine would bring:
**Cling to Dust** {B} — Instant
> Exile target card from a graveyard. If it was a creature card, you gain 3 life. Otherwise, you draw a card.
> Escape—{3}{B}, Exile five other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

---

### C152
**Reality Acid** {2}{U} — Enchantment — Aura
> Enchant permanent
> Vanishing 3 (This Aura enters with three time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
> When this Aura leaves the battlefield, enchanted permanent's controller sacrifices it.

The engine says it looks for: `blink`, `bounce`, `proliferate`

**P152a** — for `bounce` the engine would bring:
**Drown in Shapelessness** {1}{U} — Instant
> Return target creature to its owner's hand.

**P152b** — for `bounce` the engine would bring:
**Rushing River** {2}{U} — Instant
> Kicker—Sacrifice a land. (You may sacrifice a land in addition to any other costs as you cast this spell.)
> Return target nonland permanent to its owner's hand. If this spell was kicked, return another target nonland permanent to its owner's hand.

**P152c** — for `proliferate` the engine would bring:
**Reject Imperfection** {1}{U}{U} — Instant
> Counter target spell. If that spell's mana value was 3 or less, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P152d** — for `proliferate` the engine would bring:
**Tainted Observer** {1}{G}{U} — Creature — Phyrexian Bird 2/3
> Flying
> Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
> Whenever another creature you control enters, you may pay {2}. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P152e** — for `blink` the engine would bring:
**Familiar's Ruse** {U}{U} — Instant
> As an additional cost to cast this spell, return a creature you control to its owner's hand.
> Counter target spell.

**P152f** — for `blink` the engine would bring:
**Ingenious Infiltrator** {2}{U}{B} — Creature — Vedalken Ninja 2/3
> Ninjutsu {U}{B} ({U}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever a Ninja you control deals combat damage to a player, draw a card.

---

### C153
**Mistfire Adept** {3}{U} — Creature — Human Monk 3/3
> Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
> Whenever you cast a noncreature spell, target creature gains flying until end of turn.

The engine says it looks for: `noncreature`, `saboteur`

**P153a** — for `noncreature` the engine would bring:
**Otterball Antics** {1}{U} — Sorcery
> Create a 1/1 blue and red Otter creature token with prowess. If this spell was cast from anywhere other than your hand, put a +1/+1 counter on that creature. (Whenever you cast a noncreature spell, a creature with prowess gets +1/+1 until end of turn.)
> Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P153b** — for `noncreature` the engine would bring:
**Calculated Dismissal** {2}{U} — Instant
> Counter target spell unless its controller pays {3}.
> Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, scry 2. (To scry 2, look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

**P153c** — for `saboteur` the engine would bring:
**Krydle of Baldur's Gate** {U}{B} — Legendary Creature — Human Elf Rogue 1/3
> Whenever Krydle deals combat damage to a player, that player loses 1 life and mills a card, then you gain 1 life and scry 1.
> Whenever you attack, you may pay {2}. If you do, target creature can't be blocked this turn.

**P153d** — for `saboteur` the engine would bring:
**Yuan-Ti Malison** {1}{U} — Creature — Snake Rogue 2/1
> This creature can't be blocked as long as it's attacking alone.
> Whenever this creature deals combat damage to a player, venture into the dungeon. (Enter the first room or advance to the next room.)

---

### C154
**Renegade Tactics** {R} — Sorcery
> Target creature can't block this turn.
> Draw a card.

The engine says it looks for: `saboteur`

**P154a** — for `saboteur` the engine would bring:
**Crosis, the Purger** {3}{U}{B}{R} — Legendary Creature — Dragon 6/6
> Flying
> Whenever Crosis deals combat damage to a player, you may pay {2}{B}. If you do, choose a color, then that player reveals their hand and discards all cards of that color.

**P154b** — for `saboteur` the engine would bring:
**Jaya's Phoenix** {4}{R} — Creature — Phoenix 3/3
> Flying, haste
> Whenever this creature deals combat damage to a player or planeswalker, copy the next loyalty ability you activate this turn when you activate it. You may choose new targets for the copy.
> Whenever you cast a planeswalker spell, you may return this card from your graveyard to the battlefield.

---

### C155
**Branchblight Stalker** {1}{G} — Creature — Phyrexian Elf Scout 3/1
> Toxic 2 (Players dealt combat damage by this creature also get two poison counters.)

The engine says it looks for: `poison`, `proliferate`, `evasion-granting`

**P155a** — for `poison` the engine would bring:
**Blight Mamba** {1}{G} — Creature — Phyrexian Snake 1/1
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> {1}{G}: Regenerate this creature.

**P155b** — for `poison` the engine would bring:
**Phyrexian Swarmlord** {4}{G}{G} — Creature — Phyrexian Insect Horror 4/4
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> At the beginning of your upkeep, create a 1/1 green Phyrexian Insect creature token with infect for each poison counter your opponents have.

**P155c** — for `evasion-granting` the engine would bring:
**Evolution Charm** {1}{G} — Instant
> Choose one —
> • Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> • Return target creature card from your graveyard to your hand.
> • Target creature gains flying until end of turn.

**P155d** — for `evasion-granting` the engine would bring:
**Raven Wings** {2} — Artifact — Equipment
> Equipped creature gets +1/+0, has flying, and is a Bird in addition to its other types.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P155e** — for `proliferate` the engine would bring:
**Smell Fear** {1}{G} — Sorcery
> Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Target creature you control fights up to one target creature you don't control.

**P155f** — for `proliferate` the engine would bring:
**Carnivorous Canopy** {2}{G} — Sorcery
> Destroy target artifact, enchantment, or creature with flying. If that permanent's mana value was 3 or less, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C156
**Overwhelming Instinct** {2}{G} — Enchantment
> Whenever you attack with three or more creatures, draw a card.

The engine says it looks for: `tokens`, `attackers`

**P156a** — for `tokens` the engine would bring:
**Broodhatch Nantuko** {1}{G} — Creature — Insect Druid 1/1
> Whenever this creature is dealt damage, you may create that many 1/1 green Insect creature tokens.
> Morph {2}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P156b** — for `tokens` the engine would bring:
**Path to the World Tree** {1}{G} — Enchantment
> When this enchantment enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
> {2}{W}{U}{B}{R}{G}, Sacrifice this enchantment: You gain 2 life and draw two cards. Target opponent loses 2 life. This enchantment deals 2 damage to up to one target creature. You create a 2/2 green Bear creature token.

**P156c** — for `attackers` the engine would bring:
**Dal R'El, Augment Orphan** {1}{R}{G} — Legendary Creature — Human Mutant Rogue 3/3
> Landfall — Whenever a land you control enters, add {R} or {G}.
> {3}, Sacrifice a land: Draw a card.

**P156d** — for `attackers` the engine would bring:
**Renegade Rallier** {1}{G}{W} — Creature — Human Warrior 3/2
> Revolt — When this creature enters, if a permanent left the battlefield under your control this turn, return target permanent card with mana value 2 or less from your graveyard to the battlefield.

---

### C157
**Lightless Evangel** {1}{B} — Creature — Vampire Cleric 2/2
> Whenever you sacrifice another creature or artifact, put a +1/+1 counter on this creature.

The engine says it looks for: `tokens`, `sac-outlet`, `treasure`, `food`, `artifact-tokens`

**P157a** — for `food` the engine would bring:
**Cirith Ungol Patrol** {4}{B} — Creature — Orc Soldier 4/5
> {1}, {T}, Sacrifice another creature: Draw a card, then create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P157b** — for `food` the engine would bring:
**Mintstrosity** {1}{B} — Creature — Horror 3/1
> When this creature dies, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P157c** — for `artifact-tokens` the engine would bring:
**Thopter Foundry** {W/B}{U} — Artifact
> {1}, Sacrifice a nontoken artifact: Create a 1/1 blue Thopter artifact creature token with flying. You gain 1 life.

**P157d** — for `artifact-tokens` the engine would bring:
**Lazav, Wearer of Faces** {U}{B} — Legendary Creature — Shapeshifter Detective 2/3
> Whenever Lazav attacks, exile target card from a graveyard, then investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> Whenever you sacrifice a Clue, you may have Lazav become a copy of a creature card exiled with it until end of turn.

**P157e** — for `sac-outlet` the engine would bring:
**Witch's Oven** {1} — Artifact
> {T}, Sacrifice a creature: Create a Food token. If the sacrificed creature's toughness was 4 or greater, create two Food tokens instead. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

**P157f** — for `sac-outlet` the engine would bring:
**Warren Soultrader** {2}{B} — Creature — Zombie Goblin Wizard 3/3
> Pay 1 life, Sacrifice another creature: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

---

### C158
**Captain Benjamin Sisko** {1}{W} — Legendary Creature — Human Officer 2/2
> At the beginning of your end step, create a 1/1 red Officer creature token for each dilemma you've faced this turn.
> {2}{W}{U}{B}{R}{G}, {T}: Exile the top five cards of your library. You may cast any number of spells with mana value less than or equal to the number of Officers you control from among those cards without paying their mana costs.

The engine says it looks for: `modal`, `tribe-officer`, `five-color`

**P158a** — for `modal` the engine would bring:
**Selesnya Charm** {G}{W} — Instant
> Choose one —
> • Target creature gets +2/+2 and gains trample until end of turn.
> • Exile target creature with power 5 or greater.
> • Create a 2/2 white Knight creature token with vigilance.

**P158b** — for `modal` the engine would bring:
**Crush Contraband** {3}{W} — Instant
> Choose one or both —
> • Exile target artifact.
> • Exile target enchantment.

**P158c** — for `five-color` the engine would bring:
**Bender's Waterskin** {3} — Artifact
> Untap this artifact during each other player's untap step.
> {T}: Add one mana of any color.

**P158d** — for `five-color` the engine would bring:
**Hot Dog Cart** {3} — Artifact
> When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
> {T}: Add one mana of any color.

**P158e** — for `tribe-officer` the engine would bring:
**Barkform Harvester** {3} — Artifact Creature — Shapeshifter 2/3
> Changeling (This card is every creature type.)
> Reach
> {2}: Put target card from your graveyard on the bottom of your library.

**P158f** — for `tribe-officer` the engine would bring:
**Irregular Cohort** {2}{W}{W} — Creature — Shapeshifter 2/2
> Changeling (This card is every creature type.)
> When this creature enters, create a 2/2 colorless Shapeshifter creature token with changeling.

---

### C159
**Frillscare Mentor** {2}{R} — Creature — Human Warrior 3/2
> When this creature enters, put a menace counter on target non-Human creature you control. (It can't be blocked except by two or more creatures.)
> {2}{R}, {T}: Put a +1/+1 counter on each creature you control with menace.

The engine says it looks for: `counters`, `has:creature+menace`

**P159a** — for `counters` the engine would bring:
**Hog-Monkey Rampage** {1}{R/G} — Instant
> Choose target creature you control and target creature an opponent controls. Put a +1/+1 counter on the creature you control if it has power 4 or greater. Then those creatures fight each other. (Each deals damage equal to its power to the other.)

**P159b** — for `counters` the engine would bring:
**Goliath Truck** {4} — Artifact — Vehicle 4/4
> Stowage — Whenever this Vehicle attacks, put two +1/+1 counters on another target attacking creature.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P159c** — for `has:creature+menace` the engine would bring:
**Khenra Scrapper** {2}{R} — Creature — Jackal Warrior 2/3
> Menace
> You may exert this creature as it attacks. When you do, it gets +2/+0 until end of turn. (An exerted creature won't untap during your next untap step.)

**P159d** — for `has:creature+menace` the engine would bring:
**Goblin Trailblazer** {1}{R} — Creature — Goblin Pirate 2/1
> Menace (This creature can't be blocked except by two or more creatures.)

---

### C160
**Sami, Ship's Engineer** {2}{R}{W} — Legendary Creature — Human Artificer 2/4
> At the beginning of your end step, if you control two or more tapped creatures, create a tapped 2/2 colorless Robot artifact creature token.

The engine says it looks for: `tap-ability`

**P160a** — for `tap-ability` the engine would bring:
**Molten Hydra** {1}{R} — Creature — Hydra 1/1
> {1}{R}{R}: Put a +1/+1 counter on this creature.
> {T}, Remove all +1/+1 counters from this creature: It deals damage to any target equal to the number of +1/+1 counters removed this way.

**P160b** — for `tap-ability` the engine would bring:
**Chainbreaker** {2} — Artifact Creature — Scarecrow 3/3
> This creature enters with two -1/-1 counters on it.
> {3}, {T}: Remove a -1/-1 counter from target creature.

---

### C161
**Mabel, Valley Hero** {1}{R}{W} — Legendary Creature — Mouse Soldier 1/2
> Whenever Mabel or another creature you control enters, put a +1/+1 counter on target creature that entered this turn.

The engine says it looks for: `tokens`

**P161a** — for `tokens` the engine would bring:
**Call the Mountain Chocobo** {3}{R} — Sorcery
> Search your library for a Mountain card, reveal it, put it into your hand, then shuffle. Create a 2/2 green Bird creature token with "Whenever a land you control enters, this token gets +1/+0 until end of turn."
> Flashback {5}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P161b** — for `tokens` the engine would bring:
**Spectral Reserves** {3}{W} — Sorcery
> Create two 1/1 white Spirit creature tokens with flying. You gain 2 life.

---

### C162
**Altar of the Wretched // Wretched Bonemass** {2}{B} — Artifact // Creature — Skeleton Horror
> When this artifact enters, you may sacrifice a nontoken creature. If you do, draw X cards, then mill X cards, where X is that creature's power.
> Craft with one or more creatures {2}{B}{B}
> {2}{B}: Return this card from your graveyard to your hand. // Wretched Bonemass's power and toughness are each equal to the total power of the exiled cards used to craft it.
> This creature has flying as long as an exiled card used to craft it has flying. The same is true for first strike, double strike, deathtouch, haste, hexproof, indestructible, lifelink, menace, protection, reach, trample, and vigilance.

The engine says it looks for: `discard`, `mill`, `graveyard-ability`, `death-payoff`

**P162a** — for `mill` the engine would bring:
**Broodspinner** {B}{G} — Creature — Spider 2/3
> Reach
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> {4}{B}{G}, {T}, Sacrifice this creature: Create a number of 1/1 black and green Insect creature tokens with flying equal to the number of card types among cards in your graveyard.

**P162b** — for `mill` the engine would bring:
**Deathcap Marionette** {1}{B} — Creature — Fungus 1/1
> Deathtouch
> When this creature enters, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

**P162c** — for `death-payoff` the engine would bring:
**Moldervine Reclamation** {3}{B}{G} — Enchantment
> Whenever a creature you control dies, you gain 1 life and draw a card.

**P162d** — for `death-payoff` the engine would bring:
**Voracious Vermin** {2}{B} — Creature — Rat 2/1
> When this creature enters, create a 1/1 black Rat creature token with "This token can't block."
> Whenever another creature you control dies, put a +1/+1 counter on this creature.

**P162e** — for `discard` the engine would bring:
**Hazoret's Monument** {3} — Legendary Artifact
> Red creature spells you cast cost {1} less to cast.
> Whenever you cast a creature spell, you may discard a card. If you do, draw a card.

**P162f** — for `discard` the engine would bring:
**Murmuring Volume** {3} — Artifact — Book
> {T}: Add one mana of any color.
> {2}, {T}, Discard a card: Draw a card.

---

### C163
**Spider-Man, Brooklyn Visionary** {4}{G} — Legendary Creature — Spider Human Hero 4/3
> Web-slinging {2}{G} (You may cast this spell for {2}{G} if you also return a tapped creature you control to its owner's hand.)
> When Spider-Man enters, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

The engine says it looks for: `etb`, `has:creature+etb`

**P163a** — for `etb` the engine would bring:
**Pothole Mole** {2}{G} — Creature — Mole 2/3
> When this creature enters, mill three cards, then you may return a land card from your graveyard to your hand. (To mill three cards, put the top three cards of your library into your graveyard.)

**P163b** — for `etb` the engine would bring:
**Sundering Archaic** {6} — Creature — Avatar 3/3
> Converge — When this creature enters, exile target nonland permanent an opponent controls with mana value less than or equal to the number of colors of mana spent to cast this creature.
> {2}: Put target card from a graveyard on the bottom of its owner's library.

**P163c** — for `has:creature+etb` the engine would bring:
**Apex Altisaur** {7}{G}{G} — Creature — Dinosaur 10/10
> When this creature enters, it fights up to one target creature you don't control.
> Enrage — Whenever this creature is dealt damage, it fights up to one target creature you don't control.

**P163d** — for `has:creature+etb` the engine would bring:
**Beastbond Outcaster** {2}{G} — Creature — Human Druid 3/3
> When this creature enters, if you control a creature with power 4 or greater, draw a card.
> Plot {1}{G} (You may pay {1}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

---

### C164
**Arclight Phoenix** {3}{R} — Creature — Phoenix 3/2
> Flying, haste
> At the beginning of combat on your turn, if you've cast three or more instant and sorcery spells this turn, return this card from your graveyard to the battlefield.

The engine says it looks for: `spells`, `discard`, `mill`, `second-spell`

**P164a** — for `discard` the engine would bring:
**Inti, Seneschal of the Sun** {1}{R} — Legendary Creature — Human Knight 2/2
> Whenever you attack, you may discard a card. When you do, put a +1/+1 counter on target attacking creature. It gains trample until end of turn.
> Whenever you discard one or more cards, exile the top card of your library. You may play that card until your next end step.

**P164b** — for `discard` the engine would bring:
**Subira, Tulzidi Caravanner** {2}{R} — Legendary Creature — Human Shaman 2/3
> Haste
> {1}: Another target creature with power 2 or less can't be blocked this turn.
> {1}{R}, {T}, Discard your hand: Until end of turn, whenever a creature you control with power 2 or less deals combat damage to a player, draw a card.

**P164c** — for `spells` the engine would bring:
**Rush of Adrenaline** {R} — Instant
> Target creature gets +2/+1 and gains trample until end of turn.

**P164d** — for `spells` the engine would bring:
**Invasion of Alara // Awaken the Maelstrom** {W}{U}{B}{R}{G} — Battle — Siege // Sorcery
> When this Siege enters, exile cards from the top of your library until you exile two nonland cards with mana value 4 or less. You may cast one of those two cards without paying its mana cost. Put one of them into your hand. Then put the other cards exiled this way on the bottom of your library in a random order. // Awaken the Maelstrom is all colors.
> Target player draws two cards. You may put an artifact card from your hand onto the battlefield. Create a token that's a copy of a permanent you control. Distribute three +1/+1 counters among one, two, or three creatures you control. Destroy target permanent an opponent controls.

**P164e** — for `second-spell` the engine would bring:
**Cathartic Reunion** {1}{R} — Sorcery
> As an additional cost to cast this spell, discard two cards.
> Draw three cards.

**P164f** — for `second-spell` the engine would bring:
**Pedal to the Metal** {X}{R} — Instant
> Target creature gets +X/+0 and gains first strike until end of turn.

---

### C165
**Phyrexian Broodlings** {1}{B}{B} — Creature — Phyrexian Minion 2/2
> {1}, Sacrifice a creature: Put a +1/+1 counter on this creature.

The engine says it looks for: `tokens`, `death-trigger`, `sacrifice-fodder`, `death-payoff`

**P165a** — for `sacrifice-fodder` the engine would bring:
**Yarok's Fenlurker** {B}{B} — Creature — Horror 1/1
> When this creature enters, each opponent exiles a card from their hand.
> {2}{B}: This creature gets +1/+1 until end of turn.

**P165b** — for `sacrifice-fodder` the engine would bring:
**Vault 12: The Necropolis** {4}{B}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Each player gets three rad counters.
> II — Create X 2/2 black Zombie Mutant creature tokens, where X is the total number of rad counters among players.
> III — Put two +1/+1 counters on each creature you control that's a Zombie or Mutant.

**P165c** — for `death-trigger` the engine would bring:
**Su-Chi** {4} — Artifact Creature — Construct 4/4
> When this creature dies, add {C}{C}{C}{C}.

**P165d** — for `death-trigger` the engine would bring:
**Vengeful Strangler // Strangling Grasp** {1}{B} — Creature — Human Rogue // Enchantment — Aura 2/1
> This creature can't block.
> When this creature dies, return it to the battlefield transformed under your control attached to target creature or planeswalker an opponent controls. // Enchant creature or planeswalker an opponent controls
> At the beginning of your upkeep, enchanted permanent's controller sacrifices a nonland permanent of their choice, then that player loses 1 life.

**P165e** — for `death-payoff` the engine would bring:
**Giant Fly** {2}{B} — Creature — Insect 2/2
> Flying
> Whenever you sacrifice another permanent, this creature gets +1/+0 until end of turn.

**P165f** — for `death-payoff` the engine would bring:
**Popular Egotist** {2}{B} — Creature — Human Rogue 3/2
> {1}{B}, Sacrifice another creature or enchantment: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it.)
> Whenever you sacrifice a permanent, target opponent loses 1 life and you gain 1 life.

---

### C166
**Feudkiller's Verdict** {4}{W}{W} — Kindred Sorcery — Giant
> You gain 10 life. Then if you have more life than an opponent, create a 5/5 white Giant Warrior creature token.

The engine says it looks for: `lifegain`

**P166a** — for `lifegain` the engine would bring:
**Syndic of Tithes** {1}{W} — Creature — Human Cleric 2/2
> Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)

**P166b** — for `lifegain` the engine would bring:
**Seraphic Steed** {G}{W} — Creature — Unicorn Mount 2/2
> First strike, lifelink
> Whenever this creature attacks while saddled, create a 3/3 white Angel creature token with flying.
> Saddle 4 (Tap any number of other creatures you control with total power 4 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

---

### C167
**Dust Animus** {1}{W} — Creature — Spirit 2/3
> Flying
> If you control five or more untapped lands, this creature enters with two +1/+1 counters and a lifelink counter on it.
> Plot {1}{W} (You may pay {1}{W} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

The engine says it looks for: `plot`

**P167a** — for `plot` the engine would bring:
**Sheriff of Safe Passage** {2}{W} — Creature — Human Knight 0/0
> This creature enters with a +1/+1 counter on it plus an additional +1/+1 counter on it for each other creature you control.
> Plot {1}{W} (You may pay {1}{W} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

**P167b** — for `plot` the engine would bring:
**Stagecoach Security** {4}{W} — Creature — Human Soldier 4/5
> When this creature enters, creatures you control get +1/+1 and gain vigilance until end of turn.
> Plot {3}{W} (You may pay {3}{W} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

---

### C168
**Hour of Victory** {2}{B} — Enchantment
> Start your engines!
> When this enchantment enters, create a 2/2 black Zombie creature token.
> Max speed — {1}{B}, Sacrifice this enchantment: Search your library for a card, put it into your hand, then shuffle. Activate only as a sorcery.

The engine says it looks for: `drain`, `attackers`

**P168a** — for `attackers` the engine would bring:
**Krumar Initiate** {1}{B} — Creature — Human Cleric 2/2
> {X}{B}, {T}, Pay X life: This creature endures X. Activate only as a sorcery. (Put X +1/+1 counters on it or create an X/X white Spirit creature token.)

**P168b** — for `attackers` the engine would bring:
**Tinybones, Pocket Nuisance** {2}{B} — Legendary Creature — Skeleton Rogue 2/1
> When Tinybones enters, each opponent discards a card.
> Whenever a player discards one or more cards, Tinybones deals 1 damage to each opponent.

**P168c** — for `drain` the engine would bring:
**Balemurk Leech** {1}{B} — Creature — Leech 2/2
> Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, each opponent loses 1 life.

**P168d** — for `drain` the engine would bring:
**Risky Shortcut** {2}{B} — Sorcery
> Draw two cards. Each player loses 2 life.

---

### C169
**Denry Klin, Editor in Chief** {2}{W}{U} — Legendary Creature — Cat Advisor 2/2
> Denry Klin enters with your choice of a +1/+1, first strike, or vigilance counter on it.
> Whenever a nontoken creature you control enters, if Denry Klin has counters on it, put the same number of each kind of counter on that creature.

The engine says it looks for: `counters`, `proliferate`

**P169a** — for `counters` the engine would bring:
**Aerie Auxiliary** {3}{W} — Creature — Bird Soldier 3/3
> Flying
> When this creature enters, support 2. (Put a +1/+1 counter on each of up to two other target creatures.)

**P169b** — for `counters` the engine would bring:
**Eutropia the Twice-Favored** {1}{G}{U} — Legendary Creature — Human Wizard 2/2
> Constellation — Whenever an enchantment you control enters, put a +1/+1 counter on target creature. That creature gains flying until end of turn.

**P169c** — for `proliferate` the engine would bring:
**Recon Craft Theta** {4} — Artifact — Vehicle 4/4
> Flying
> When this Vehicle enters, create a 0/0 blue Alien creature token. Put a +1/+1 counter on it.
> Whenever this Vehicle attacks, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Crew 2

**P169d** — for `proliferate` the engine would bring:
**Metastatic Evangel** {1}{W} — Creature — Phyrexian Human Cleric 3/1
> Whenever another nontoken creature you control enters, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C170
**Fork** {R}{R} — Instant
> Copy target instant or sorcery spell, except that the copy is red. You may choose new targets for the copy.

The engine says it looks for: `spells`

**P170a** — for `spells` the engine would bring:
**Hungry for More** {B}{R} — Sorcery
> Create a 3/1 black and red Vampire creature token with trample, lifelink, and haste. Sacrifice it at the beginning of the next end step.
> Flashback {1}{B}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P170b** — for `spells` the engine would bring:
**Massive Raid** {1}{R}{R} — Instant
> Massive Raid deals damage to any target equal to the number of creatures you control.
