# Pairing audit cycle-025, auditor A2

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-025/A2.txt.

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

### C071
**Nashi, Moon Sage's Scion** {1}{B}{B} — Legendary Creature — Rat Ninja 3/2
> Ninjutsu {3}{B} ({3}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever Nashi deals combat damage to a player, exile the top card of each player's library. Until end of turn, you may play one of those cards. If you cast a spell this way, pay life equal to its mana value rather than paying its mana cost.

The engine says it looks for: `evasion`, `evasion-granting`, `has:creature+evasion+mv<=2`, `fliers`, `has:creature+etb`

**P071a** — for `has:creature+evasion+mv<=2` the engine would bring:
**Dunerider Outlaw** {B}{B} — Creature — Human Rebel Rogue 1/1
> Protection from green
> At the beginning of each end step, if this creature dealt damage to an opponent this turn, put a +1/+1 counter on it.

**P071b** — for `has:creature+evasion+mv<=2` the engine would bring:
**Etched Slith** {1}{B} — Artifact Creature — Phyrexian Slith 1/1
> Menace
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it. When you do, you may remove a counter from another target permanent or opponent.

**P071c** — for `fliers` the engine would bring:
**Vilis, Broker of Blood** {5}{B}{B}{B} — Legendary Creature — Demon 8/8
> Flying
> {B}, Pay 2 life: Target creature gets -1/-1 until end of turn.
> Whenever you lose life, draw that many cards. (Damage causes loss of life.)

**P071d** — for `fliers` the engine would bring:
**Scavenger Drake** {3}{B} — Creature — Drake 1/1
> Flying
> Whenever another creature dies, you may put a +1/+1 counter on this creature.

**P071e** — for `evasion` the engine would bring:
**Mogis's Marauder** {2}{B} — Creature — Human Berserker 2/2
> When this creature enters, up to X target creatures each gain intimidate and haste until end of turn, where X is your devotion to black. (A creature with intimidate can't be blocked except by artifact creatures and/or creatures that share a color with it. Each {B} in the mana costs of permanents you control counts toward your devotion to black.)

**P071f** — for `evasion` the engine would bring:
**Archfiend of Despair** {6}{B}{B} — Creature — Demon 6/6
> Flying
> Your opponents can't gain life.
> At the beginning of each end step, each opponent loses life equal to the life that player lost this turn. (Damage causes loss of life.)

---

### C072
**Infernal Offering** {4}{B} — Sorcery
> Choose an opponent. You and that player each sacrifice a creature. Each player who sacrificed a creature this way draws two cards.
> Choose an opponent. Return a creature card from your graveyard to the battlefield, then that player returns a creature card from their graveyard to the battlefield.

The engine says it looks for: `graveyard`, `mill`, `discard`, `tokens`, `has:creature+mv>=5`

**P072a** — for `graveyard` the engine would bring:
**Heirloom Mirror // Inherited Fiend** {1}{B} — Artifact // Creature — Demon
> {1}, {T}, Pay 1 life, Discard a card: Draw a card, mill a card, then put a ritual counter on this artifact. Then if it has three or more ritual counters on it, remove them and transform it. Activate only as a sorcery. // Flying
> {2}{B}: Exile target creature card from a graveyard. Put a +1/+1 counter on this creature.

**P072b** — for `graveyard` the engine would bring:
**Atrocious Experiment** {2}{B} — Sorcery
> Target player mills two cards, draws two cards, and loses 2 life. (To mill a card, a player puts the top card of their library into their graveyard.)

**P072c** — for `discard` the engine would bring:
**Abomination of Gudul** {3}{B}{G}{U} — Creature — Horror 3/4
> Flying
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Morph {2}{B}{G}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P072d** — for `discard` the engine would bring:
**Dark Deal** {2}{B} — Sorcery
> Each player discards all the cards in their hand, then draws that many cards minus one.

**P072e** — for `tokens` the engine would bring:
**Kaya, Spirits' Justice** {2}{W}{B} — Legendary Planeswalker — Kaya
> Whenever one or more creatures you control and/or creature cards in your graveyard are put into exile, you may choose a creature card from among them. Until end of turn, target token you control becomes a copy of it, except it has flying.
> +2: Surveil 2, then exile a card from a graveyard.
> +1: Create a 1/1 white and black Spirit creature token with flying.
> −2: Exile target creature you control. For each other player, exile up to one target creature that player controls.

**P072f** — for `tokens` the engine would bring:
**Intermediate Chirography** {1}{B} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> When this Class enters, create a 2/1 white and black Inkling creature token with flying.
> {1}{B}: Level 2
> Whenever you lose life for the first time each turn, put a +1/+1 counter on target creature you control.
> {2}{B}: Level 3
> At the beginning of each end step, if a modified creature died under your control this turn, create a 2/1 white and black Inkling creature token with flying. (Equipment, Auras you control, and counters are modifications.)

---

### C073
**Iraxxa, Empress of Mars** {2}{R}{R} — Legendary Creature — Alien Warrior 5/4
> Trample
> Battle cry (Whenever this creature attacks, each other attacking creature gets +1/+0 until end of turn.)
> Paradox — Whenever you cast a spell from anywhere other than your hand, create a 2/2 red Alien Warrior creature token.

The engine says it looks for: `cast-from-exile`, `graveyard-ability`, `attackers`, `cast-from-graveyard`

**P073a** — for `cast-from-graveyard` the engine would bring:
**Rocket-Powered Goblin Glider** {3} — Artifact — Equipment
> When this Equipment enters, if it was cast from your graveyard, attach it to target creature you control.
> Equipped creature gets +2/+0 and has flying and haste.
> Equip {2}
> Mayhem {2}

**P073b** — for `cast-from-graveyard` the engine would bring:
**Bloodbraid Challenger** {3}{R}{G} — Creature — Elf Berserker 4/3
> Cascade
> Haste
> Escape—{3}{R}{G}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

**P073c** — for `graveyard-ability` the engine would bring:
**Electroduplicate** {2}{R} — Sorcery
> Create a token that's a copy of target creature you control, except it has haste and "At the beginning of the end step, sacrifice this token."
> Flashback {2}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P073d** — for `graveyard-ability` the engine would bring:
**Lidless Gaze** {2}{B}{R} — Sorcery
> Exile the top card of each player's library. Until the end of your next turn, you may play those cards, and mana of any type can be spent to cast those spells.
> Flashback {2}{B}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P073e** — for `cast-from-exile` the engine would bring:
**Collected Conjuring** {2}{U}{R} — Sorcery
> Exile the top six cards of your library. You may cast up to two sorcery spells with mana value 3 or less from among them without paying their mana costs. Put the exiled cards not cast this way on the bottom of your library in a random order.

**P073f** — for `cast-from-exile` the engine would bring:
**Asgardian Inspiration** {R} — Sorcery
> Exile the top card of your library. You may play it this turn.
> Whenever a source you control deals noncombat damage to an opponent, you may pay {2}. If you do, return this card from your graveyard to your hand.

---

### C074
**Hollow Marauder** {6}{B} — Creature — Specter Rogue 4/2
> This spell costs {1} less to cast for each creature card in your graveyard.
> Flying
> When this creature enters, any number of target opponents each discard a card. For each of those opponents who didn't discard a card with mana value 4 or greater, draw a card.

The engine says it looks for: `graveyard`, `mill`, `discard`, `sac-outlet`

**P074a** — for `mill` the engine would bring:
**Cruel Somnophage // Can't Wake Up** {1}{B} // {1}{U} — Creature — Nightmare // Sorcery — Adventure */*
> Cruel Somnophage's power and toughness are each equal to the number of creature cards in all graveyards. // Target player mills four cards. (Then exile this card. You may cast the creature later from exile.)

**P074b** — for `mill` the engine would bring:
**Gutless Plunderer** {2}{B} — Creature — Skeleton Pirate 2/2
> Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
> Raid — When this creature enters, if you attacked this turn, look at the top three cards of your library. You may put one of those cards back on top of your library. Put the rest into your graveyard.

**P074c** — for `discard` the engine would bring:
**Kraul Swarm** {4}{B} — Creature — Insect Warrior 4/1
> Flying
> {2}{B}, Discard a creature card: Return this card from your graveyard to your hand.

**P074d** — for `discard` the engine would bring:
**Zombie Infestation** {1}{B} — Enchantment
> Discard two cards: Create a 2/2 black Zombie creature token.

**P074e** — for `graveyard` the engine would bring:
**Sinister Concoction** {B} — Enchantment
> {B}, Pay 1 life, Mill a card, Discard a card, Sacrifice this enchantment: Destroy target creature.

**P074f** — for `graveyard` the engine would bring:
**Blood Fountain** {B} — Artifact
> When this artifact enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {3}{B}, {T}, Sacrifice this artifact: Return up to two target creature cards from your graveyard to your hand.

---

### C075
**Supportive Parents** {2}{G} — Creature — Human Citizen 3/3
> Tap two untapped creatures you control: Add one mana of any color.

The engine says it looks for: `tokens`

**P075a** — for `tokens` the engine would bring:
**Yavimaya Sapherd** {2}{G} — Creature — Fungus 2/2
> When this creature enters, create a 1/1 green Saproling creature token.

**P075b** — for `tokens` the engine would bring:
**Kozilek's Predator** {3}{G} — Creature — Eldrazi Drone 3/3
> When this creature enters, create two 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."

---

### C076
**Bonny Pall, Clearcutter** {3}{G}{U}{U} — Legendary Creature — Giant Scout 6/5
> Reach
> When Bonny Pall enters, create Beau, a legendary blue Ox creature token with "Beau's power and toughness are each equal to the number of lands you control."
> Whenever you attack, draw a card, then you may put a land card from your hand or graveyard onto the battlefield.

The engine says it looks for: `attackers`, `fixing`

**P076a** — for `fixing` the engine would bring:
**Navigation Orb** {3} — Artifact
> {2}, {T}, Sacrifice this artifact: Search your library for up to two basic land cards and/or Gate cards, reveal those cards, put one onto the battlefield tapped and the other into your hand, then shuffle.

**P076b** — for `fixing` the engine would bring:
**Dal R'El, Augment Orphan** {1}{R}{G} — Legendary Creature — Human Mutant Rogue 3/3
> Landfall — Whenever a land you control enters, add {R} or {G}.
> {3}, Sacrifice a land: Draw a card.

**P076c** — for `attackers` the engine would bring:
**Coralhelm Guide** {1}{U} — Creature — Merfolk Scout Ally 2/1
> {4}{U}: Target creature can't be blocked this turn.

**P076d** — for `attackers` the engine would bring:
**X-23, Deadly Weapon** {2}{G} — Legendary Creature — Mutant Berserker Hero 3/3
> Whenever another Mutant you control enters, put a +1/+1 counter on that creature and a +1/+1 counter on X-23.

---

### C077
**Ravenhill Flock** {3}{U} — Creature — Bird 1/2
> Flying
> Whenever you draw a card, put a +1/+1 counter on this creature.

The engine says it looks for: `extra-draw`

**P077a** — for `extra-draw` the engine would bring:
**Combat Tutorial** {2}{U} — Sorcery
> Target player draws two cards. Put a +1/+1 counter on up to one target creature you control.

**P077b** — for `extra-draw` the engine would bring:
**Psychic Membrane** {2}{U} — Creature — Wall 0/3
> Defender (This creature can't attack.)
> Whenever this creature blocks, you may draw a card.

---

### C078
**Isperia the Inscrutable** {1}{W}{W}{U}{U} — Legendary Creature — Sphinx 3/6
> Flying
> Whenever Isperia deals combat damage to a player, choose a card name. That player reveals their hand. If a card with the chosen name is revealed this way, search your library for a creature card with flying, reveal it, put it into your hand, then shuffle.

The engine says it looks for: `fliers`, `fixing`

**P078a** — for `fixing` the engine would bring:
**Bender's Waterskin** {3} — Artifact
> Untap this artifact during each other player's untap step.
> {T}: Add one mana of any color.

**P078b** — for `fixing` the engine would bring:
**Boros Cluestone** {3} — Artifact
> {T}: Add {R} or {W}.
> {R}{W}, {T}, Sacrifice this artifact: Draw a card.

**P078c** — for `fliers` the engine would bring:
**Ambush Paratrooper** {1}{W} — Creature — Human Soldier 1/2
> Flash
> Flying
> {5}: Creatures you control get +1/+1 until end of turn.

**P078d** — for `fliers` the engine would bring:
**Shepherding Spirits** {4}{W}{W} — Creature — Spirit 4/5
> Flying
> Plainscycling {2} ({2}, Discard this card: Search your library for a Plains card, reveal it, put it into your hand, then shuffle.)

---

### C079
**Experiment Kraj** {2}{G}{G}{U}{U} — Legendary Creature — Ooze Mutant 4/6
> Experiment Kraj has all activated abilities of each other creature with a +1/+1 counter on it.
> {T}: Put a +1/+1 counter on target creature.

The engine says it looks for: `counters`, `has:creature+activated-ability`, `fixing`

**P079a** — for `fixing` the engine would bring:
**Spider-Bot** {2} — Artifact Creature — Spider Robot Scout 2/1
> Reach
> When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

**P079b** — for `fixing` the engine would bring:
**Dromoka Monument** {3} — Artifact
> {T}: Add {G} or {W}.
> {4}{G}{W}: This artifact becomes a 4/4 green and white Dragon artifact creature with flying until end of turn.

**P079c** — for `has:creature+activated-ability` the engine would bring:
**Obscura Initiate** {2}{U} — Creature — Bird Citizen 2/2
> Flying
> {1}{W/B}: This creature gains lifelink until end of turn.

**P079d** — for `has:creature+activated-ability` the engine would bring:
**Tolsimir Wolfblood** {4}{G}{W} — Legendary Creature — Elf Warrior 3/4
> Other green creatures you control get +1/+1.
> Other white creatures you control get +1/+1.
> {T}: Create Voja, a legendary 2/2 green and white Wolf creature token.

**P079e** — for `counters` the engine would bring:
**Armory of Iroas** {2} — Artifact — Equipment
> Whenever equipped creature attacks, put a +1/+1 counter on it.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P079f** — for `counters` the engine would bring:
**Karstoderm** {2}{G}{G} — Creature — Beast 0/0
> This creature enters with five +1/+1 counters on it.
> Whenever an artifact enters, remove a +1/+1 counter from this creature.

---

### C080
**The Sackville-Bagginses** {1}{B} — Legendary Creature — Halfling Citizen 2/2
> When The Sackville-Bagginses enter, you may sacrifice another creature or artifact. If you do, draw a card and create a Treasure token.
> Whenever you sacrifice a token, target opponent loses 1 life.

The engine says it looks for: `tokens`, `sac-outlet`, `sacrifice-fodder`, `death-payoff`, `artifact-tokens`

**P080a** — for `sacrifice-fodder` the engine would bring:
**Regal Bloodlord** {3}{W}{B} — Creature — Vampire Soldier 2/4
> Flying
> At the beginning of each end step, if you gained life this turn, create a 1/1 black Bat creature token with flying.

**P080b** — for `sacrifice-fodder` the engine would bring:
**From Under the Floorboards** {3}{B}{B} — Sorcery
> Madness {X}{B}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)
> Create three tapped 2/2 black Zombie creature tokens and you gain 3 life. If this spell's madness cost was paid, instead create X of those tokens and you gain X life.

**P080c** — for `tokens` the engine would bring:
**Bone-Cairn Butcher** {1}{R}{W}{B} — Creature — Demon 4/4
> Mobilize 2 (Whenever this creature attacks, create two tapped and attacking 1/1 red Warrior creature tokens. Sacrifice them at the beginning of the next end step.)
> Attacking tokens you control have deathtouch.

**P080d** — for `tokens` the engine would bring:
**Wight** {1}{B} — Creature — Zombie Soldier 3/2
> This creature enters tapped.
> Life Drain — Whenever a creature dealt damage by this creature this turn dies, create a tapped 2/2 black Zombie creature token and exile that card.

**P080e** — for `death-payoff` the engine would bring:
**Korvold, Fae-Cursed King** {2}{B}{R}{G} — Legendary Creature — Dragon Noble 4/4
> Flying
> Whenever Korvold enters or attacks, sacrifice another permanent.
> Whenever you sacrifice a permanent, put a +1/+1 counter on Korvold and draw a card.

**P080f** — for `death-payoff` the engine would bring:
**Catacomb Sifter** {1}{B}{G} — Creature — Eldrazi Drone 2/3
> Devoid (This card has no color.)
> When this creature enters, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."
> Whenever another creature you control dies, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

---

### C081
**Ballista Watcher // Ballista Wielder** {2}{R}{R} — Creature — Human Soldier Werewolf // Creature — Werewolf 4/3
> {2}{R}, {T}: This creature deals 1 damage to any target.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // {2}{R}: This creature deals 1 damage to any target. A creature dealt damage this way can't block this turn.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

The engine says it looks for: `day-night`, `flash`

**P081a** — for `day-night` the engine would bring:
**Tavern Ruffian // Tavern Smasher** {3}{R} — Creature — Human Warrior Werewolf // Creature — Werewolf 2/5
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P081b** — for `day-night` the engine would bring:
**Sunrise Cavalier** {1}{R}{W} — Creature — Human Knight 3/3
> Trample, haste
> If it's neither day nor night, it becomes day as this creature enters.
> Whenever day becomes night or night becomes day, put a +1/+1 counter on target creature you control.

**P081c** — for `flash` the engine would bring:
**Cast into the Fire** {1}{R} — Instant
> Choose one —
> • Cast into the Fire deals 1 damage to each of up to two target creatures.
> • Exile target artifact.

**P081d** — for `flash` the engine would bring:
**Pack Attack** {2}{R} — Instant
> Attacking creatures get +X/+0 until end of turn, where X is the number of players being attacked.
> Draw a card.

---

### C082
**Kirol, History Buff // Pack a Punch** {R}{W} // {1}{R}{W} — Legendary Creature — Vampire Cleric // Sorcery 2/3
> Whenever one or more cards leave your graveyard, Kirol becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Mill a card. Put two +1/+1 counters on target creature. It gains trample until end of turn.

The engine says it looks for: `graveyard`, `graveyard-ability`, `recursion`, `graveyard-exile`, `reanimation`, `cast-from-graveyard`

**P082a** — for `graveyard-exile` the engine would bring:
**Steadfast Sentinel** {3}{W} — Creature — Human Cleric 2/3
> Vigilance
> Eternalize {4}{W}{W} ({4}{W}{W}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Human Cleric with no mana cost. Eternalize only as a sorcery.)

**P082b** — for `graveyard-exile` the engine would bring:
**Desperate Ravings** {1}{R} — Instant
> Draw two cards, then discard a card at random.
> Flashback {2}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P082c** — for `graveyard-ability` the engine would bring:
**Trustworthy Scout** {1}{W} — Creature — Human Scout 2/2
> {1}{W}, Exile this card from your graveyard: Search your library for a card named Trustworthy Scout, reveal it, put it into your hand, then shuffle.

**P082d** — for `graveyard-ability` the engine would bring:
**Desdemona, Freedom's Edge** {2}{R}{W} — Legendary Creature — Human Rogue 3/4
> Vigilance
> Whenever Desdemona attacks, target creature card in your graveyard that's an artifact or that has mana value 3 or less gains escape until end of turn. The escape cost is equal to its mana cost plus exile two other cards from your graveyard. (You may cast it from your graveyard for its escape cost this turn.)

**P082e** — for `graveyard` the engine would bring:
**Fatehold Chronologist // Peer Review** {1}{W/U} // {2}{W/U} — Creature — Bird Wizard // Sorcery 1/2
> Flying
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Create a 2/2 colorless Wizard Soldier creature token named Cadet. Surveil 1.

**P082f** — for `graveyard` the engine would bring:
**Mog, Moogle Warrior** {1}{R}{W} — Legendary Creature — Moogle Warrior 1/2
> Lifelink
> Dance — At the beginning of your end step, each player may discard a card. Each player who discarded a card this way draws a card. If a creature card was discarded this way, you create a 1/2 white Moogle creature token with lifelink. Then if a noncreature card was discarded this way, put a +1/+1 counter on each Moogle you control.

---

### C083
**Shrine of Limitless Power** {3} — Artifact
> At the beginning of your upkeep and whenever you cast a black spell, put a charge counter on this artifact.
> {4}, {T}, Sacrifice this artifact: Target player discards a card for each charge counter on this artifact.

The engine says it looks for: `proliferate`

**P083a** — for `proliferate` the engine would bring:
**Vat Emergence** {4}{B} — Sorcery
> Put target creature card from a graveyard onto the battlefield under your control. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P083b** — for `proliferate` the engine would bring:
**Thrummingbird** {1}{U} — Creature — Phyrexian Bird Horror 1/1
> Flying
> Whenever this creature deals combat damage to a player, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

---

### C084
**Vampiric Rites** {B} — Enchantment
> {1}{B}, Sacrifice a creature: You gain 1 life and draw a card.

The engine says it looks for: `death-trigger`, `tokens`, `sacrifice-fodder`, `death-payoff`

**P084a** — for `death-payoff` the engine would bring:
**Battle-Scarred Survivalist** {1}{B} — Creature — Klingon Scout 1/1
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever another creature dies, put a +1/+1 counter on this creature. This ability triggers only once each turn.

**P084b** — for `death-payoff` the engine would bring:
**Lolth, Spider Queen** {3}{B}{B} — Legendary Planeswalker — Lolth
> Whenever a creature you control dies, put a loyalty counter on Lolth.
> 0: You draw a card and you lose 1 life.
> −3: Create two 2/1 black Spider creature tokens with reach and menace.
> −8: You get an emblem with "Whenever an opponent is dealt combat damage by one or more creatures you control, if that player lost less than 8 life this turn, they lose life equal to the difference."

**P084c** — for `tokens` the engine would bring:
**Oath of the Grey Host** {3}{B} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — You and target opponent each create a Food token.
> II — Each opponent loses 3 life. Create a Treasure token.
> III — Create three tapped 1/1 white Spirit creature tokens with flying.

**P084d** — for `tokens` the engine would bring:
**Twilight Diviner** {2}{B} — Creature — Elf Cleric 3/3
> When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
> Whenever one or more other creatures you control enter, if they entered or were cast from a graveyard, create a token that's a copy of one of them. This ability triggers only once each turn.

**P084e** — for `death-trigger` the engine would bring:
**Arcbound Reclaimer** {4} — Artifact Creature — Golem 0/0
> Remove a +1/+1 counter from this creature: Put target artifact card from your graveyard on top of your library.
> Modular 2 (This creature enters with two +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

**P084f** — for `death-trigger` the engine would bring:
**Night Clubber** {1}{B}{B} — Creature — Human Warrior 2/2
> When this creature enters, creatures your opponents control get -1/-1 until end of turn.
> Blitz {2}{B} (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)

---

### C085
**Drix Fatemaker** {3}{G} — Creature — Drix Wizard 3/2
> When this creature enters, put a +1/+1 counter on target creature.
> Each creature you control with a +1/+1 counter on it has trample.
> Warp {1}{G} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

The engine says it looks for: `counters`, `blink`

**P085a** — for `counters` the engine would bring:
**Basking Broodscale** {1}{G} — Creature — Eldrazi Lizard 2/2
> Devoid (This card has no color.)
> {1}{G}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
> Whenever one or more +1/+1 counters are put on this creature, you may create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

**P085b** — for `counters` the engine would bring:
**Chance-Met Elves** {2}{G} — Creature — Elf Warrior 3/2
> Whenever you scry, put a +1/+1 counter on this creature. This ability triggers only once each turn.

**P085c** — for `blink` the engine would bring:
**Changeling Titan** {4}{G} — Creature — Shapeshifter 7/7
> Changeling (This card is every creature type.)
> Champion a creature (When this enters, sacrifice it unless you exile another creature you control. When this leaves the battlefield, that card returns to the battlefield.)

**P085d** — for `blink` the engine would bring:
**Kappa Tech-Wrecker** {1}{G} — Creature — Turtle Ninja 1/3
> Ninjutsu {1}{G}
> This creature enters with a deathtouch counter on it.
> Whenever this creature deals combat damage to a player, you may remove a deathtouch counter from it. When you do, exile target artifact or enchantment that player controls.

---

### C086
**Relic Golem** {3} — Artifact Creature — Golem 6/6
> This creature can't attack or block unless an opponent has eight or more cards in their graveyard.
> {2}, {T}: Target player mills two cards. (They put the top two cards of their library into their graveyard.)

The engine says it looks for: `opp-mill`

**P086a** — for `opp-mill` the engine would bring:
**Shadow Stinger** {2}{B} — Creature — Vampire Rogue 1/4
> Tap another untapped Rogue you control: This creature gains deathtouch until end of turn.
> Whenever this creature deals combat damage to a player, that player mills three cards. (They put the top three cards of their library into their graveyard.)

**P086b** — for `opp-mill` the engine would bring:
**Duskmantle Guildmage** {U}{B} — Creature — Human Wizard 2/2
> {1}{U}{B}: Whenever a card is put into an opponent's graveyard from anywhere this turn, that player loses 1 life.
> {2}{U}{B}: Target player mills two cards.

---

### C087
**Imperial Cosmographer** {2}{U} — Creature — Kree Scientist 2/3
> Vigilance
> Whenever another creature you control leaves the battlefield without dying, put two +1/+1 counters on this creature.

The engine says it looks for: `bounce`, `blink`

**P087a** — for `bounce` the engine would bring:
**This Town Ain't Big Enough** {4}{U} — Instant
> This spell costs {3} less to cast if it targets a permanent you control.
> Return up to two target nonland permanents to their owners' hands.

**P087b** — for `bounce` the engine would bring:
**Hibernation Sliver** {U}{B} — Creature — Sliver 2/2
> All Slivers have "Pay 2 life: Return this permanent to its owner's hand."

**P087c** — for `blink` the engine would bring:
**Blur** {2}{U} — Instant
> Exile target creature you control, then return that card to the battlefield under its owner's control.
> Draw a card.

**P087d** — for `blink` the engine would bring:
**Marsh Crocodile** {2}{U}{B} — Creature — Crocodile 4/4
> When this creature enters, return a blue or black creature you control to its owner's hand.
> When this creature enters, each player discards a card.

---

### C088
**Troyan, Gutsy Explorer** {1}{G}{U} — Legendary Creature — Vedalken Scout 1/3
> {T}: Add {G}{U}. Spend this mana only to cast spells with mana value 5 or greater or spells with {X} in their mana costs.
> {U}, {T}: Draw a card, then discard a card.

The engine says it looks for: `has:card+mv>=5`, `x-spells`, `graveyard-ability`

**P088a** — for `graveyard-ability` the engine would bring:
**Inspiration from Beyond** {2}{U} — Sorcery
> Mill three cards, then return an instant or sorcery card from your graveyard to your hand.
> Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P088b** — for `graveyard-ability` the engine would bring:
**Tocasia, Dig Site Mentor** {1}{G}{W}{U} — Legendary Creature — Human Artificer 4/3
> Creatures you control have vigilance and "{T}: Surveil 1." (To surveil 1, look at the top card of your library. You may put that card into your graveyard.)
> {2}{G}{G}{W}{W}{U}{U}, Exile this card from your graveyard: Return any number of target artifact cards with total mana value 10 or less from your graveyard to the battlefield. Activate only as a sorcery.

**P088c** — for `x-spells` the engine would bring:
**Tyvar's Stand** {X}{G} — Instant
> Target creature you control gets +X/+X and gains hexproof and indestructible until end of turn. (It can't be the target of spells or abilities your opponents control. Damage and effects that say "destroy" don't destroy it.)

**P088d** — for `x-spells` the engine would bring:
**Open the Way** {X}{G}{G} — Sorcery
> X can't be greater than the number of players in the game.
> Reveal cards from the top of your library until you reveal X land cards. Put those land cards onto the battlefield tapped and the rest on the bottom of your library in a random order.

**P088e** — for `has:card+mv>=5` the engine would bring:
**Braulios of Pheres Band** {3}{G}{G} — Legendary Creature — Centaur Scout */*
> Braulios's power and toughness are each equal to the number of lands you control.
> Whenever Braulios attacks, draw a card, then you may put a land card from your hand onto the battlefield.

**P088f** — for `has:card+mv>=5` the engine would bring:
**Riparian Tiger** {3}{G}{G} — Creature — Cat 4/4
> Trample
> When this creature enters, you get {E}{E} (two energy counters).
> Whenever this creature attacks, you may pay {E}{E}. If you do, it gets +2/+2 until end of turn.

---

### C089
**Diabolic Intent** {1}{B} — Sorcery
> As an additional cost to cast this spell, sacrifice a creature.
> Search your library for a card, put that card into your hand, then shuffle.

The engine says it looks for: `tokens`, `death-trigger`, `sacrifice-fodder`, `death-payoff`

**P089a** — for `tokens` the engine would bring:
**Infestation Sage** {B} — Creature — Elf Warlock 1/1
> When this creature dies, create a 1/1 black and green Insect creature token with flying.

**P089b** — for `tokens` the engine would bring:
**Charisma Bobblehead** {3} — Artifact — Bobblehead
> {T}: Add one mana of any color.
> {4}, {T}: Create X 1/1 white Soldier creature tokens, where X is the number of Bobbleheads you control. Activate only as a sorcery.

**P089c** — for `death-trigger` the engine would bring:
**Nocturnal Feeder** {2}{B} — Creature — Vampire Rogue 2/1
> Flying
> When this creature dies, each opponent loses 2 life and you gain 2 life.

**P089d** — for `death-trigger` the engine would bring:
**Vindictive Lich** {3}{B} — Creature — Zombie Wizard 4/1
> When this creature dies, choose one or more. Each mode must target a different player.
> • Target opponent sacrifices a creature of their choice.
> • Target opponent discards two cards.
> • Target opponent loses 5 life.

**P089e** — for `death-payoff` the engine would bring:
**Dark Prophecy** {B}{B}{B} — Enchantment
> Whenever a creature you control dies, you draw a card and you lose 1 life.

**P089f** — for `death-payoff` the engine would bring:
**Judith, the Scourge Diva** {1}{B}{R} — Legendary Creature — Human Shaman 2/2
> Other creatures you control get +1/+0.
> Whenever a nontoken creature you control dies, Judith deals 1 damage to any target.

---

### C090
**Kefka, Court Mage // Kefka, Ruler of Ruin** {2}{U}{B}{R} — Legendary Creature — Human Wizard // Legendary Creature — Avatar Wizard 4/5
> Whenever Kefka enters or attacks, each player discards a card. Then you draw a card for each card type among cards discarded this way.
> {8}: Each opponent sacrifices a permanent of their choice. Transform Kefka. Activate only as a sorcery. // Flying
> Whenever an opponent loses life during your turn, you draw that many cards.

The engine says it looks for: `drain`, `graveyard-ability`, `fixing`

**P090a** — for `drain` the engine would bring:
**Zhur-Taa Druid** {R}{G} — Creature — Human Druid 1/1
> {T}: Add {G}.
> Whenever you tap this creature for mana, it deals 1 damage to each opponent.

**P090b** — for `drain` the engine would bring:
**Porcuparrot** {3}{R} — Creature — Bird Beast 3/4
> Mutate {2}{R} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
> {T}: This creature deals X damage to any target, where X is the number of times this creature has mutated.

**P090c** — for `fixing` the engine would bring:
**Shardless Outlander** {7} — Artifact Creature — Construct Scout 6/5
> Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
> Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

**P090d** — for `fixing` the engine would bring:
**Solemn Simulacrum** {4} — Artifact Creature — Golem 2/2
> When this creature enters, you may search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.
> When this creature dies, you may draw a card.

**P090e** — for `graveyard-ability` the engine would bring:
**Expendable Lackey** {U} — Creature — Human Citizen 1/1
> {1}{U}, Exile this card from your graveyard: Create a 1/1 blue Fish creature token with "This token can't be blocked." Activate only as a sorcery.

**P090f** — for `graveyard-ability` the engine would bring:
**Rite of the Moth** {1}{W}{B}{B} — Sorcery
> Return target creature card from your graveyard to the battlefield with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)
> Flashback {3}{W}{W}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

---

### C091
**Stronghold Assassin** {1}{B}{B} — Creature — Phyrexian Zombie Assassin 2/1
> {T}, Sacrifice a creature: Destroy target nonblack creature.

The engine says it looks for: `tokens`, `death-trigger`, `sacrifice-fodder`, `death-payoff`

**P091a** — for `sacrifice-fodder` the engine would bring:
**Risen Necroregent** {4}{B} — Creature — Zombie Cat Knight 5/4
> Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
> Max speed — At the beginning of your end step, create a 2/2 black Zombie creature token.

**P091b** — for `sacrifice-fodder` the engine would bring:
**Gothmog, Morgul Lieutenant** {3}{B} — Legendary Creature — Human Soldier 3/3
> When Gothmog enters, amass Orcs 1. (Put a +1/+1 counter on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)
> Creature tokens you control have deathtouch.

**P091c** — for `death-payoff` the engine would bring:
**Death's Oasis** {W}{B}{G} — Enchantment
> Whenever a nontoken creature you control dies, mill two cards. Then return a creature card with lesser mana value than the creature that died from your graveyard to your hand.
> {1}, Sacrifice this enchantment: You gain life equal to the greatest mana value among creatures you control.

**P091d** — for `death-payoff` the engine would bring:
**Judith, the Scourge Diva** {1}{B}{R} — Legendary Creature — Human Shaman 2/2
> Other creatures you control get +1/+0.
> Whenever a nontoken creature you control dies, Judith deals 1 damage to any target.

**P091e** — for `tokens` the engine would bring:
**Kathari Bomber** {1}{B}{R} — Creature — Bird Shaman 2/2
> Flying
> When this creature deals combat damage to a player, create two 1/1 red Goblin creature tokens and sacrifice this creature.
> Unearth {3}{B}{R} ({3}{B}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P091f** — for `tokens` the engine would bring:
**Ponyback Brigade** {3}{R}{W}{B} — Creature — Goblin Warrior 2/2
> When this creature enters or is turned face up, create three 1/1 red Goblin creature tokens.
> Morph {2}{R}{W}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

---

### C092
**Skyspear Cavalry** {3}{W}{W} — Creature — Human Soldier 2/2
> Flying
> Double strike (This creature deals both first-strike and regular combat damage.)

The engine says it looks for: `auras`, `equipment`, `buff`

**P092a** — for `equipment` the engine would bring:
**Ensouled Scimitar** {3} — Artifact — Equipment
> {3}: This artifact becomes a 1/5 Spirit artifact creature with flying until end of turn. (Equipment that's a creature can't equip a creature.)
> Equipped creature gets +1/+5.
> Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

**P092b** — for `equipment` the engine would bring:
**Moonsilver Spear** {4} — Artifact — Equipment
> Equipped creature has first strike.
> Whenever equipped creature attacks, create a 4/4 white Angel creature token with flying.
> Equip {4}

**P092c** — for `buff` the engine would bring:
**Ace's Baseball Bat** {2} — Legendary Artifact — Equipment
> Equipped creature gets +3/+0.
> As long as equipped creature is attacking, it has first strike and must be blocked by a Dalek if able.
> Equip legendary creature {1}
> Equip {3}

**P092d** — for `buff` the engine would bring:
**Jeong Jeong's Deserters** {1}{W} — Creature — Human Rebel Ally 1/2
> When this creature enters, put a +1/+1 counter on target creature.

**P092e** — for `auras` the engine would bring:
**Unassuming Sage** {1}{W} — Creature — Human Peasant Wizard 2/2
> When this creature enters, you may pay {2}. If you do, create a Sorcerer Role token attached to it. (Enchanted creature gets +1/+1 and has "Whenever this creature attacks, scry 1.")

**P092f** — for `auras` the engine would bring:
**Drogskol Infantry // Drogskol Armaments** {1}{W} — Creature — Spirit Soldier // Enchantment — Aura 2/2
> Disturb {3}{W} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Enchanted creature gets +2/+2.
> If Drogskol Armaments would be put into a graveyard from anywhere, exile it instead.

---

### C093
**Dark-Dweller Oracle** {1}{R} — Creature — Goblin Shaman 2/2
> {1}, Sacrifice a creature: Exile the top card of your library. You may play that card this turn. (You still pay its costs. You can play a land this way only if you have an available land play remaining.)

The engine says it looks for: `tokens`, `death-trigger`, `sacrifice-fodder`, `death-payoff`

**P093a** — for `death-trigger` the engine would bring:
**Nearheath Stalker** {4}{R} — Creature — Vampire Rogue 4/1
> Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

**P093b** — for `death-trigger` the engine would bring:
**Mogg War Marshal** {1}{R} — Creature — Goblin Warrior 1/1
> Echo {1}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
> When this creature enters or dies, create a 1/1 red Goblin creature token.

**P093c** — for `tokens` the engine would bring:
**Zuko, Avatar Hunter** {3}{R}{R} — Legendary Creature — Human Noble 4/5
> Reach (This creature can block creatures with flying.)
> Whenever you cast a red spell, create a 2/2 red Soldier creature token.

**P093d** — for `tokens` the engine would bring:
**Aya of Alexandria** {2}{R}{W} — Legendary Creature — Human Assassin 4/3
> Menace, lifelink
> Whenever a historic creature you control deals combat damage to a player, create a 1/1 black Assassin creature token with menace. (Artifacts, legendaries, and Sagas are historic.)

**P093e** — for `sacrifice-fodder` the engine would bring:
**Campus Guide** {2} — Artifact Creature — Golem 2/1
> When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

**P093f** — for `sacrifice-fodder` the engine would bring:
**Mogg Alarm** {1}{R}{R} — Sorcery
> You may sacrifice two Mountains rather than pay this spell's mana cost.
> Create two 1/1 red Goblin creature tokens.

---

### C094
**Displacer Beast** {2}{U} — Creature — Cat Beast 3/2
> When this creature enters, venture into the dungeon. (Enter the first room or advance to the next room.)
> Displacement — {3}{U}: Return this creature to its owner's hand.

The engine says it looks for: `venture`

**P094a** — for `venture` the engine would bring:
**Fifty Feet of Rope** {1} — Artifact
> Climb Over — {T}: Target Wall can't block this turn.
> Tie Up — {3}, {T}: Target creature doesn't untap during its controller's next untap step.
> Rappel Down — {4}, {T}: Venture into the dungeon. Activate only as a sorcery. (Enter the first room or advance to the next room.)

**P094b** — for `venture` the engine would bring:
**Fly** {U} — Enchantment — Aura
> Enchant creature
> Enchanted creature has flying and "Whenever this creature deals combat damage to a player, venture into the dungeon." (Enter the first room or advance to the next room.)

---

### C095
**Xerex Strobe-Knight** {2}{U} — Creature — Human Knight 2/2
> Flying, vigilance
> {T}: Create a 2/2 white and blue Knight creature token with vigilance. Activate only if you've cast two or more spells this turn.

The engine says it looks for: `second-spell`

**P095a** — for `second-spell` the engine would bring:
**Artful Dodge** {U} — Sorcery
> Target creature can't be blocked this turn.
> Flashback {U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P095b** — for `second-spell` the engine would bring:
**Skyscribing** {X}{U}{U} — Sorcery
> Each player draws X cards.
> Forecast — {2}{U}, Reveal this card from your hand: Each player draws a card. (Activate only during your upkeep and only once each turn.)

---

### C096
**Ensoul Artifact** {1}{U} — Enchantment — Aura
> Enchant artifact
> Enchanted artifact is a creature with base power and toughness 5/5 in addition to its other types.

The engine says it looks for: `artifacts`

**P096a** — for `artifacts` the engine would bring:
**Barricade Breaker** {7} — Artifact Creature — Juggernaut 7/5
> Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
> This creature attacks each combat if able.

**P096b** — for `artifacts` the engine would bring:
**Crashing Drawbridge** {2} — Artifact Creature — Wall 0/4
> Defender
> {T}: Creatures you control gain haste until end of turn.

---

### C097
**Snapping Voidcraw** {1}{G}{U} — Creature — Eldrazi Turtle 1/3
> Devoid (This card has no color.)
> {T}: Add {C}{C}.
> {3}{C}, {T}: Draw a card.

The engine says it looks for: `colorless-mana`

**P097a** — for `colorless-mana` the engine would bring:
**Malevolent Rumble** {1}{G} — Sorcery
> Reveal the top four cards of your library. You may put a permanent card from among them into your hand. Put the rest into your graveyard. Create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

**P097b** — for `colorless-mana` the engine would bring:
**Conversion Apparatus** {3} — Artifact
> {T}: Add {C}.
> {3}, {T}: You get {E}{E}{E} (three energy counters).
> {T}, Pay {E}{E}{E}: Add three mana in any combination of colors.

---

### C098
**Towashi Guide-Bot** {4} — Artifact Creature — Construct 2/1
> When this creature enters, put a +1/+1 counter on target creature you control.
> {4}, {T}: Draw a card. This ability costs {1} less to activate for each modified creature you control. (Equipment, Auras you control, and counters are modifications.)

The engine says it looks for: `counters`, `equipment`, `auras`

**P098a** — for `equipment` the engine would bring:
**Haunted Plate Mail** {4} — Artifact — Equipment
> Equipped creature gets +4/+4.
> {0}: Until end of turn, this permanent becomes a 4/4 Spirit artifact creature that's no longer an Equipment. Activate only if you control no creatures.
> Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

**P098b** — for `equipment` the engine would bring:
**Shadowspear** {1} — Legendary Artifact — Equipment
> Equipped creature gets +1/+1 and has trample and lifelink.
> {1}: Permanents your opponents control lose hexproof and indestructible until end of turn.
> Equip {2}

**P098c** — for `counters` the engine would bring:
**Sunshower Druid** {G} — Creature — Frog Druid 0/2
> When this creature enters, put a +1/+1 counter on target creature and you gain 1 life.

**P098d** — for `counters` the engine would bring:
**Garnet, Princess of Alexandria** {G}{W} — Legendary Creature — Human Noble Cleric 2/2
> Lifelink
> Whenever Garnet attacks, you may remove a lore counter from each of any number of Sagas you control. Put a +1/+1 counter on Garnet for each lore counter removed this way.

**P098e** — for `auras` the engine would bring:
**Prodigious Growth** {4}{G}{G} — Enchantment — Aura
> Enchant creature
> Enchanted creature gets +7/+7 and has trample.

**P098f** — for `auras` the engine would bring:
**Dorothea, Vengeful Victim // Dorothea's Retribution** {W}{U} — Legendary Creature — Spirit // Enchantment — Aura 4/4
> Flying
> When Dorothea attacks or blocks, sacrifice it at end of combat.
> Disturb {1}{W}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Enchanted creature has "Whenever this creature attacks, create a 4/4 white Spirit creature token with flying that's tapped and attacking. Sacrifice that token at end of combat."
> If Dorothea's Retribution would be put into a graveyard from anywhere, exile it instead.

---

### C099
**Obsidian Order Operative** {3}{B} — Creature — Cardassian Officer Spy 2/5
> Whenever you face a dilemma, each opponent loses 1 life and you gain 1 life. (You face a dilemma as you choose one or more modes for a spell or ability.)

The engine says it looks for: `modal`

**P099a** — for `modal` the engine would bring:
**Poison the Waters** {1}{B} — Sorcery
> Choose one —
> • All creatures get -1/-1 until end of turn.
> • Target player reveals their hand. You choose an artifact or creature card from it. That player discards that card.

**P099b** — for `modal` the engine would bring:
**Gravedig** {1}{B} — Sorcery
> Choose one —
> • Target player creates a 2/2 black Zombie creature token.
> • Return target creature card from your graveyard to your hand.
> Entwine {2} (Choose both if you pay the entwine cost.)

---

### C100
**The Moment** {2} — Legendary Artifact
> At the beginning of your upkeep, put a time counter on The Moment.
> {2}, {T}: Untap target creature you control. It phases out until The Moment leaves the battlefield.
> {3}, {T}: Destroy each nonland permanent with mana value less than or equal to the number of time counters on The Moment. Then sacrifice The Moment. Activate only as a sorcery.

The engine says it looks for: `tap-ability`

**P100a** — for `tap-ability` the engine would bring:
**Streambed Aquitects** {1}{U}{U} — Creature — Merfolk Scout 2/3
> {T}: Target Merfolk creature gets +1/+1 and gains islandwalk until end of turn. (It can't be blocked as long as defending player controls an Island.)
> {T}: Target land becomes an Island until end of turn.

**P100b** — for `tap-ability` the engine would bring:
**Sanctum Weaver** {1}{G} — Enchantment Creature — Dryad 0/2
> {T}: Add X mana of any one color, where X is the number of enchantments you control.

---

### C101
**Boros Reckoner** {R/W}{R/W}{R/W} — Creature — Minotaur Wizard 3/3
> Whenever this creature is dealt damage, it deals that much damage to any target.
> {R/W}: This creature gains first strike until end of turn.

The engine says it looks for: `self-damage`

**P101a** — for `self-damage` the engine would bring:
**Wayta, Trainer Prodigy** {R}{G}{W} — Legendary Creature — Human Warrior 1/5
> Haste
> {2}{G}, {T}: Target creature you control fights another target creature. This ability costs {2} less to activate if it targets two creatures you control.
> If a creature you control being dealt damage causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.

**P101b** — for `self-damage` the engine would bring:
**Blood Cultist** {1}{B}{R} — Creature — Human Wizard 1/1
> {T}: This creature deals 1 damage to target creature.
> Whenever a creature dealt damage by this creature this turn dies, put a +1/+1 counter on this creature.

---

### C102
**Whispering Madness** {2}{U}{B} — Sorcery
> Each player discards their hand, then draws cards equal to the greatest number of cards a player discarded this way.
> Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

The engine says it looks for: `evasion`, `opp-draw`, `graveyard-ability`, `saboteur`

**P102a** — for `opp-draw` the engine would bring:
**Vision Skeins** {1}{U} — Instant
> Each player draws two cards.

**P102b** — for `opp-draw` the engine would bring:
**Opportunity** {4}{U}{U} — Instant
> Target player draws four cards.

**P102c** — for `saboteur` the engine would bring:
**Bilbo, Luckwearer // Burglar's Plot** {1}{U} // {4}{U} — Legendary Creature — Halfling Rogue // Sorcery — Adventure 1/1
> Bilbo can't be blocked.
> Whenever Bilbo deals combat damage to a player, draw a card, then discard a card. // Exchange control of two target nonland permanents that share a card type. (Then exile this card. You may cast the creature later from exile.)

**P102d** — for `saboteur` the engine would bring:
**Walker of Secret Ways** {2}{U} — Creature — Human Ninja 1/2
> Ninjutsu {1}{U} ({1}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, look at that player's hand.
> {1}{U}: Return target Ninja you control to its owner's hand. Activate only during your turn.

**P102e** — for `evasion` the engine would bring:
**Blind Zealot** {1}{B}{B} — Creature — Phyrexian Human Cleric 2/2
> Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
> Whenever this creature deals combat damage to a player, you may sacrifice it. If you do, destroy target creature that player controls.

**P102f** — for `evasion` the engine would bring:
**Cavern Whisperer** {4}{B} — Creature — Nightmare 4/4
> Mutate {3}{B} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
> Menace (This creature can't be blocked except by two or more creatures.)
> Whenever this creature mutates, each opponent discards a card.

---

### C103
**Entomber Exarch** {2}{B}{B} — Creature — Phyrexian Cleric 2/2
> When this creature enters, choose one —
> • Return target creature card from your graveyard to your hand.
> • Target opponent reveals their hand. You choose a noncreature card from it. That player discards that card.

The engine says it looks for: `graveyard`, `discard`, `mill`

**P103a** — for `graveyard` the engine would bring:
**Grixis Battlemage** {2}{B} — Creature — Human Wizard 2/2
> {U}, {T}: Draw a card, then discard a card.
> {R}, {T}: Target creature can't block this turn.

**P103b** — for `graveyard` the engine would bring:
**Necromancer's Familiar** {3}{B} — Creature — Bird Spirit 3/1
> Flying
> Hellbent — This creature has lifelink as long as you have no cards in hand.
> {B}, Discard a card: This creature gains indestructible until end of turn. Tap it.

**P103c** — for `mill` the engine would bring:
**Tasigur, the Golden Fang** {5}{B} — Legendary Creature — Human Shaman 4/5
> Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
> {2}{G/U}{G/U}: Mill two cards, then return a nonland card of an opponent's choice from your graveyard to your hand.

**P103d** — for `mill` the engine would bring:
**Gray Slaad // Entropic Decay** {2}{B} // {1}{B} — Creature — Frog Horror // Sorcery — Adventure 4/1
> As long as there are four or more creature cards in your graveyard, this creature has menace and deathtouch. // Mill four cards. (Then exile this card. You may cast the creature later from exile.)

**P103e** — for `discard` the engine would bring:
**Abomination of Gudul** {3}{B}{G}{U} — Creature — Horror 3/4
> Flying
> Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Morph {2}{B}{G}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

**P103f** — for `discard` the engine would bring:
**Doom Foretold** {2}{W}{B} — Enchantment
> At the beginning of each player's upkeep, that player sacrifices a nonland, nontoken permanent of their choice. If that player can't, they discard a card, they lose 2 life, you draw a card, you gain 2 life, you create a 2/2 white Knight creature token with vigilance, then you sacrifice this enchantment.

---

### C104
**Colleen Wing, Street Samurai** {1}{W} — Legendary Creature — Human Samurai Hero 2/2
> Whenever you cast a spell that targets a creature you control, put a +1/+1 counter on Colleen Wing. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

The engine says it looks for: `heroic`

**P104a** — for `heroic` the engine would bring:
**Asha's Favor** {2}{W} — Enchantment — Aura
> Enchant creature
> Enchanted creature has flying, first strike, and vigilance.

**P104b** — for `heroic` the engine would bring:
**Will of the All-Hunter** {1}{W} — Instant
> Target creature gets +2/+2 until end of turn. If it's blocking, instead put two +1/+1 counters on it.
> Cycling {2} ({2}, Discard this card: Draw a card.)

---

### C105
**Winged Boots** {1}{U} — Artifact — Equipment
> Equipped creature has flying and ward {4}. (Whenever equipped creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {4}.)
> Equip {1}

The engine says it looks for: `saboteur`

**P105a** — for `saboteur` the engine would bring:
**Yuan-Ti Malison** {1}{U} — Creature — Snake Rogue 2/1
> This creature can't be blocked as long as it's attacking alone.
> Whenever this creature deals combat damage to a player, venture into the dungeon. (Enter the first room or advance to the next room.)

**P105b** — for `saboteur` the engine would bring:
**Ophidian Eye** {2}{U} — Enchantment — Aura
> Flash (You may cast this spell any time you could cast an instant.)
> Enchant creature
> Whenever enchanted creature deals damage to an opponent, you may draw a card.

---

### C106
**Samut, Voice of Dissent** {3}{R}{G} — Legendary Creature — Human Warrior 3/4
> Flash
> Double strike, vigilance, haste
> Other creatures you control have haste.
> {W}, {T}: Untap another target creature.

The engine says it looks for: `tap-ability`, `buff`

**P106a** — for `buff` the engine would bring:
**Scrappy Bruiser** {3}{R} — Creature — Raccoon Warrior 3/4
> Whenever this creature attacks, up to one target attacking creature gets +2/+0 and gains trample until end of turn. Return that creature to its owner's hand at end of combat. (Return it only if it's on the battlefield.)

**P106b** — for `buff` the engine would bring:
**Path of Anger's Flame** {2}{R} — Instant — Arcane
> Creatures you control get +2/+0 until end of turn.

**P106c** — for `tap-ability` the engine would bring:
**Hotfoot Gnome** {2}{R} — Artifact Creature — Gnome 3/1
> Haste
> {T}: Another target creature gains haste until end of turn.

**P106d** — for `tap-ability` the engine would bring:
**Orcish Vandal** {1}{R} — Creature — Orc Warrior 1/1
> {T}, Sacrifice an artifact: This creature deals 2 damage to any target.

---

### C107
**Soulcatcher** {1}{W} — Creature — Bird Soldier 1/1
> Flying
> Whenever a creature with flying dies, put a +1/+1 counter on this creature.

The engine says it looks for: `fliers`

**P107a** — for `fliers` the engine would bring:
**Angelic Wall** {1}{W} — Creature — Wall 0/4
> Defender (This creature can't attack.)
> Flying

**P107b** — for `fliers` the engine would bring:
**Silkbind Faerie** {2}{W/U} — Creature — Faerie Rogue 1/3
> Flying
> {1}{W/U}, {Q}: Tap target creature. ({Q} is the untap symbol.)

---

### C108
**Wildest Dreams** {X}{X}{G} — Sorcery
> Return X target cards from your graveyard to your hand. Exile Wildest Dreams.

The engine says it looks for: `graveyard`, `mill`

**P108a** — for `mill` the engine would bring:
**Shard of Broken Glass** {1} — Artifact — Equipment
> Equipped creature gets +1/+0.
> Whenever equipped creature attacks, you may mill two cards.
> Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

**P108b** — for `mill` the engine would bring:
**Teachings of the Kirin // Kirin-Touched Orochi** {1}{G} — Enchantment — Saga // Enchantment Creature — Snake Monk
> (As this Saga enters and after your draw step, add a lore counter.)
> I — Mill three cards. Create a 1/1 colorless Spirit creature token.
> II — Put a +1/+1 counter on target creature you control.
> III — Exile this Saga, then return it to the battlefield transformed under your control. // Whenever this creature attacks, choose one —
> • Exile target creature card from a graveyard. When you do, create a 1/1 colorless Spirit creature token.
> • Exile target noncreature card from a graveyard. When you do, put a +1/+1 counter on target creature you control.

**P108c** — for `graveyard` the engine would bring:
**Greater Tanuki** {4}{G}{G} — Enchantment Creature — Dog 6/5
> Trample
> Channel — {2}{G}, Discard this card: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

**P108d** — for `graveyard` the engine would bring:
**Eye of Jace** {1} — Artifact
> At the beginning of your upkeep, surveil 1. Then if there are seven or more cards in your graveyard, sacrifice this artifact, it deals 2 damage to each opponent, and you gain 2 life. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)

---

### C109
**Advanced Reconstruction** {3}{R} — Enchantment — Class
> (Gain the next level as a sorcery to add its ability.)
> At the beginning of your first main phase, mill a card, then exile a card from your graveyard at random. You may play the exiled card this turn.
> {1}{R}: Level 2
> Whenever one or more cards leave your graveyard, this Class deals 2 damage to each opponent.
> {1}{R}: Level 3
> Spells you cast from anywhere other than your hand cost {2} less to cast.

The engine says it looks for: `graveyard`, `cast-from-exile`, `graveyard-ability`, `recursion`, `graveyard-exile`, `reanimation`, `cast-from-graveyard`

**P109a** — for `reanimation` the engine would bring:
**Scarecrone** {3} — Artifact Creature — Scarecrow 1/2
> {1}, Sacrifice a Scarecrow: Draw a card.
> {4}, {T}: Return target artifact creature card from your graveyard to the battlefield.

**P109b** — for `reanimation` the engine would bring:
**Lorehold Charm** {R}{W} — Instant
> Choose one —
> • Each opponent sacrifices a nontoken artifact of their choice.
> • Return target artifact or creature card with mana value 2 or less from your graveyard to the battlefield.
> • Creatures you control get +1/+1 and gain trample until end of turn.

**P109c** — for `graveyard-exile` the engine would bring:
**Magmatic Sinkhole** {5}{R} — Instant
> Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
> Magmatic Sinkhole deals 5 damage to target creature or planeswalker.

**P109d** — for `graveyard-exile` the engine would bring:
**Sonic Assault** {1}{U}{R} — Instant
> Tap target creature. Sonic Assault deals 2 damage to that creature's controller.
> Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

**P109e** — for `cast-from-graveyard` the engine would bring:
**Embrace the Unknown** {2}{R} — Sorcery
> Exile the top two cards of your library. Until the end of your next turn, you may play those cards.
> Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

**P109f** — for `cast-from-graveyard` the engine would bring:
**Transporter Malfunction** {1}{R} — Sorcery
> Transporter Malfunction deals 3 damage to any target.
> Beam me up {3}{R}{R}{R} (You may cast this card from your graveyard for {3}{R}{R}{R} if you also return a creature you control to its owner's hand. Then exile this spell.)

---

### C110
**Saheeli, Consul of Oversight** {3}{W}{W} — Legendary Creature — Human Advisor 4/4
> Flying
> Whenever you scry or surveil, create a 1/1 colorless Thopter artifact creature token with flying. This ability triggers only once each turn.

The engine says it looks for: `scry`

**P110a** — for `scry` the engine would bring:
**Automatic Librarian** {3} — Artifact Creature — Construct 3/2
> When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

**P110b** — for `scry` the engine would bring:
**Glider Kids** {2}{W} — Creature — Human Pilot Ally 2/3
> Flying
> When this creature enters, scry 1. (Look at the top card of your library. You may put it on the bottom.)

---

### C111
**Okiba-Gang Shinobi** {3}{B}{B} — Creature — Rat Ninja 3/2
> Ninjutsu {3}{B} ({3}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
> Whenever this creature deals combat damage to a player, that player discards two cards.

The engine says it looks for: `evasion-granting`, `evasion`, `fliers`, `has:creature+etb`

**P111a** — for `fliers` the engine would bring:
**Mana Skimmer** {3}{B} — Creature — Leech 2/2
> Flying
> Whenever this creature deals damage to a player, tap target land that player controls. That land doesn't untap during its controller's next untap step.

**P111b** — for `fliers` the engine would bring:
**Kitchen Imp** {3}{B} — Creature — Imp 2/2
> Flying, haste
> Madness {B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P111c** — for `evasion` the engine would bring:
**Triarch Praetorian** {1}{B} — Artifact Creature — Necron 2/1
> Flying
> Dynastic Codes — When this creature enters from a graveyard, you draw two cards and you lose 2 life.
> Unearth {4}{B} ({4}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P111d** — for `evasion` the engine would bring:
**Bloodline Keeper // Lord of Lineage** {2}{B}{B} — Creature — Vampire // Creature — Vampire 3/3
> Flying
> {T}: Create a 2/2 black Vampire creature token with flying.
> {B}: Transform this creature. Activate only if you control five or more Vampires. // Flying
> Other Vampire creatures you control get +2/+2.
> {T}: Create a 2/2 black Vampire creature token with flying.

**P111e** — for `has:creature+etb` the engine would bring:
**Prophet of the Peak** {6} — Artifact Creature — Cat 5/5
> When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

**P111f** — for `has:creature+etb` the engine would bring:
**Fathom Fleet Cutthroat** {3}{B} — Creature — Human Pirate 3/3
> When this creature enters, destroy target creature an opponent controls that was dealt damage this turn.

---

### C112
**Quintorius, Field Historian** {3}{R}{W} — Legendary Creature — Elephant Cleric 2/4
> Spirits you control get +1/+0.
> Whenever one or more cards leave your graveyard, create a 3/2 red and white Spirit creature token.

The engine says it looks for: `graveyard`, `tribe-spirit`, `graveyard-ability`, `recursion`, `graveyard-exile`, `reanimation`, `cast-from-graveyard`

**P112a** — for `cast-from-graveyard` the engine would bring:
**Hungry for More** {B}{R} — Sorcery
> Create a 3/1 black and red Vampire creature token with trample, lifelink, and haste. Sacrifice it at the beginning of the next end step.
> Flashback {1}{B}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P112b** — for `cast-from-graveyard` the engine would bring:
**Lava Dart** {R} — Instant
> Lava Dart deals 1 damage to any target.
> Flashback—Sacrifice a Mountain. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

**P112c** — for `recursion` the engine would bring:
**Torrent of Souls** {4}{B/R} — Sorcery
> Return up to one target creature card from your graveyard to the battlefield if {B} was spent to cast this spell. Creatures target player controls get +2/+0 and gain haste until end of turn if {R} was spent to cast this spell. (Do both if {B}{R} was spent.)

**P112d** — for `recursion` the engine would bring:
**Confession Dial** {3} — Artifact
> When this artifact enters, surveil 3.
> {T}: Target legendary creature card in your graveyard gains escape until end of turn. The escape cost is equal to its mana cost plus exile three other cards from your graveyard. (You may cast it from your graveyard for its escape cost this turn.)

**P112e** — for `reanimation` the engine would bring:
**Against All Odds** {3}{W} — Sorcery
> Choose one or both —
> • Exile target artifact or creature you control, then return it to the battlefield under its owner's control.
> • Return target artifact or creature card with mana value 3 or less from your graveyard to the battlefield.

**P112f** — for `reanimation` the engine would bring:
**Dune Drifter** {X}{W}{B} — Artifact — Vehicle 3/3
> When this Vehicle enters, return target artifact or creature card with mana value X or less from your graveyard to the battlefield.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

---

### C113
**Maelstrom Archangel** {W}{U}{B}{R}{G} — Creature — Angel 5/5
> Flying
> Whenever this creature deals combat damage to a player, you may cast a spell from your hand without paying its mana cost.

The engine says it looks for: `has:card+mv>=5`, `five-color`, `fixing`

**P113a** — for `five-color` the engine would bring:
**Twitching Doll** {1}{G} — Artifact Creature — Spider Toy 2/2
> {T}: Add one mana of any color. Put a nest counter on this creature.
> {T}, Sacrifice this creature: Create a 2/2 green Spider creature token with reach for each counter on this creature. Activate only as a sorcery.

**P113b** — for `five-color` the engine would bring:
**Rosethorn Acolyte // Seasonal Ritual** {2}{G} // {G} — Creature — Elf Druid // Sorcery — Adventure 2/3
> {T}: Add one mana of any color. // Add one mana of any color. (Then exile this card. You may cast the creature later from exile.)

**P113c** — for `fixing` the engine would bring:
**Search for Tomorrow** {2}{G} — Sorcery
> Search your library for a basic land card, put it onto the battlefield, then shuffle.
> Suspend 2—{G} (Rather than cast this card from your hand, you may pay {G} and exile it with two time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

**P113d** — for `fixing` the engine would bring:
**Herald of Hadar** {4}{B} — Creature — Human Warlock 4/4
> Circle of Death — {5}{B}: Roll a d20.
> 1—9 | Each opponent loses 2 life.
> 10—19 | Each opponent loses 2 life and you gain 2 life.
> 20 | Each opponent loses 2 life and you gain 2 life. Create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

**P113e** — for `has:card+mv>=5` the engine would bring:
**Whitewater Naiads** {3}{U}{U} — Enchantment Creature — Nymph 4/4
> Constellation — Whenever this creature or another enchantment you control enters, target creature can't be blocked this turn.

**P113f** — for `has:card+mv>=5` the engine would bring:
**Colossus, Steel Stalwart** {4}{G} — Legendary Creature — Mutant Hero 4/5
> During your turn, Colossus has indestructible. (Damage and effects that say "destroy" don't destroy him.)
> Other Mutants you control get +1/+1.

---

### C114
**Call of the Ring** {1}{B} — Enchantment
> At the beginning of your upkeep, the Ring tempts you.
> Whenever you choose a creature as your Ring-bearer, you may pay 2 life. If you do, draw a card.

The engine says it looks for: `ring`

**P114a** — for `ring` the engine would bring:
**Gollum's Bite** {B} — Instant
> Target creature gets -2/-2 until end of turn.
> {3}{B}, Exile this card from your graveyard: The Ring tempts you. Activate only as a sorcery.

**P114b** — for `ring` the engine would bring:
**Uruk-hai Berserker** {2}{B} — Creature — Orc Berserker 3/2
> When this creature enters, the Ring tempts you.

---

### C115
**Puppeteer Clique** {3}{B}{B} — Creature — Faerie Wizard 3/2
> Flying
> When this creature enters, put target creature card from an opponent's graveyard onto the battlefield under your control. It gains haste. At the beginning of your next end step, exile it.
> Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

The engine says it looks for: `sac-outlet`, `counter-giver`

**P115a** — for `counter-giver` the engine would bring:
**Goliath Truck** {4} — Artifact — Vehicle 4/4
> Stowage — Whenever this Vehicle attacks, put two +1/+1 counters on another target attacking creature.
> Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

**P115b** — for `counter-giver` the engine would bring:
**Sword of Truth and Justice** {3} — Artifact — Equipment
> Equipped creature gets +2/+2 and has protection from white and from blue.
> Whenever equipped creature deals combat damage to a player, put a +1/+1 counter on a creature you control, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
> Equip {2}

**P115c** — for `sac-outlet` the engine would bring:
**Plagued Rusalka** {B} — Creature — Spirit 1/1
> {B}, Sacrifice a creature: Target creature gets -1/-1 until end of turn.

**P115d** — for `sac-outlet` the engine would bring:
**Reno and Rude** {1}{B} — Legendary Creature — Human Assassin 2/1
> Menace
> Whenever Reno and Rude deals combat damage to a player, exile the top card of that player's library. Then you may sacrifice another creature or artifact. If you do, you may play the exiled card this turn, and mana of any type can be spent to cast it.

---

### C116
**Goblin Smuggler** {2}{R} — Creature — Goblin Rogue 2/2
> Haste (This creature can attack and {T} as soon as it comes under your control.)
> {T}: Another target creature with power 2 or less can't be blocked this turn.

The engine says it looks for: `has:creature+saboteur+pow<=2`, `has:creature+pow<=2`

**P116a** — for `has:creature+saboteur+pow<=2` the engine would bring:
**Arcbound Slith** {2} — Artifact Creature — Slith 0/0
> Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.
> Modular 1 (This creature enters with a +1/+1 counter on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

**P116b** — for `has:creature+saboteur+pow<=2` the engine would bring:
**Core Prowler** {4} — Artifact Creature — Phyrexian Horror 2/2
> Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
> When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P116c** — for `has:creature+pow<=2` the engine would bring:
**Rip-Clan Crasher** {R}{G} — Creature — Human Warrior 2/2
> Haste

**P116d** — for `has:creature+pow<=2` the engine would bring:
**Queen Kayla bin-Kroog** {1}{R}{W} — Legendary Creature — Human Noble 2/3
> {4}, {T}: Discard all the cards in your hand, then draw that many cards. You may choose an artifact or creature card with mana value 1 you discarded this way, then do the same for artifact or creature cards with mana values 2 and 3. Return those cards to the battlefield. Activate only as a sorcery.

---

### C117
**Khan, Vengeful Heart** {2}{B}{B} — Legendary Creature — Human Warrior 5/3
> When Khan enters, you may sacrifice another creature or artifact. If you do, draw two cards.
> You may cast this card from exile.

The engine says it looks for: `tokens`, `sacrifice-fodder`, `death-payoff`, `artifact-tokens`

**P117a** — for `artifact-tokens` the engine would bring:
**Thopter Foundry** {W/B}{U} — Artifact
> {1}, Sacrifice a nontoken artifact: Create a 1/1 blue Thopter artifact creature token with flying. You gain 1 life.

**P117b** — for `artifact-tokens` the engine would bring:
**Marching Duodrone** {2} — Artifact Creature — Construct 2/2
> Whenever this creature attacks, each player creates a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P117c** — for `sacrifice-fodder` the engine would bring:
**Bile-Vial Boggart** {B} — Creature — Goblin Assassin 1/1
> When this creature dies, put a -1/-1 counter on up to one target creature.

**P117d** — for `sacrifice-fodder` the engine would bring:
**Spirit of Malevolence** {1}{B} — Creature — Spirit 2/1
> When this creature dies, each opponent loses 1 life and you gain 1 life.

**P117e** — for `tokens` the engine would bring:
**Dramatic Finale** {W/B}{W/B}{W/B}{W/B} — Enchantment
> Creature tokens you control get +1/+1.
> Whenever one or more nontoken creatures you control die, create a 2/1 white and black Inkling creature token with flying. This ability triggers only once each turn.

**P117f** — for `tokens` the engine would bring:
**Sultai Monument** {2} — Artifact
> When this artifact enters, search your library for a basic Swamp, Forest, or Island card, reveal it, put it into your hand, then shuffle.
> {2}{B}{G}{U}, {T}, Sacrifice this artifact: Create two 2/2 black Zombie Druid creature tokens. Activate only as a sorcery.

---

### C118
**Ardent Plea** {1}{W}{U} — Enchantment
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
> Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)

The engine says it looks for: `attacks-alone`, `evasion`

**P118a** — for `attacks-alone` the engine would bring:
**Ethercaste Knight** {W}{U} — Artifact Creature — Human Knight 1/3
> Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)

**P118b** — for `attacks-alone` the engine would bring:
**Asari Captain** {3}{R}{W} — Creature — Human Samurai 4/3
> Haste
> Whenever a Samurai or Warrior you control attacks alone, it gets +1/+0 until end of turn for each Samurai or Warrior you control.

**P118c** — for `evasion` the engine would bring:
**Merfolk Skydiver** {G}{U} — Creature — Merfolk Mutant 1/1
> Flying
> When this creature enters, put a +1/+1 counter on target creature you control.
> {3}{G}{U}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

**P118d** — for `evasion` the engine would bring:
**Jill, Shiva's Dominant // Shiva, Warden of Ice** {2}{U} — Legendary Creature — Human Noble Warrior // Legendary Enchantment Creature — Saga Elemental 2/2
> When Jill enters, return up to one other target nonland permanent to its owner's hand.
> {3}{U}{U}, {T}: Exile Jill, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery. // (As this Saga enters and after your draw step, add a lore counter.)
> I, II — Mesmerize — Target creature can't be blocked this turn.
> III — Cold Snap — Tap all lands your opponents control. Exile Shiva, then return it to the battlefield (front face up).

---

### C119
**Painwracker Oni** {3}{B}{B} — Creature — Demon Spirit 5/4
> Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
> At the beginning of your upkeep, sacrifice a creature if you don't control an Ogre.

The engine says it looks for: `tribe-ogre`, `tokens`

**P119a** — for `tribe-ogre` the engine would bring:
**Join the Maestros** {4}{B} — Sorcery
> Casualty 2 (As you cast this spell, you may sacrifice a creature with power 2 or greater. When you do, copy this spell.)
> Create a 4/3 black Ogre Warrior creature token.

**P119b** — for `tribe-ogre` the engine would bring:
**Fire-Field Ogre** {1}{U}{B}{R} — Creature — Ogre Mutant 4/2
> First strike
> Unearth {U}{B}{R} ({U}{B}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P119c** — for `tokens` the engine would bring:
**Call of the Nightwing** {2}{U}{B} — Sorcery
> Create a 1/1 blue and black Horror creature token with flying.
> Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

**P119d** — for `tokens` the engine would bring:
**Marsh Flitter** {3}{B} — Creature — Faerie Rogue 1/1
> Flying
> When this creature enters, create two 1/1 black Goblin Rogue creature tokens.
> Sacrifice a Goblin: This creature has base power and toughness 3/3 until end of turn.

---

### C120
**Murderous Compulsion** {1}{B} — Sorcery
> Destroy target tapped creature.
> Madness {1}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

The engine says it looks for: `discard`, `tapper`, `has:card+tapper|freeze`

**P120a** — for `discard` the engine would bring:
**Swordsman, Sharp Scoundrel** {1}{B} — Legendary Creature — Human Hero Villain 2/2
> Whenever another Villain you control enters, attach up to one target Equipment you control to target creature you control.
> Whenever an equipped creature you control attacks, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

**P120b** — for `discard` the engine would bring:
**Maestros Initiate** {2}{B} — Creature — Human Citizen 3/1
> {4}{U/R}, Exile this card from your graveyard: Draw two cards, then discard a card.

**P120c** — for `tapper` the engine would bring:
**Deadlock Trap** {3} — Artifact
> This artifact enters tapped.
> When this artifact enters, you get {E}{E} (two energy counters).
> {T}, Pay {E}: Tap target creature or planeswalker. Its activated abilities can't be activated this turn.

**P120d** — for `tapper` the engine would bring:
**Icy Manipulator** {4} — Artifact
> {1}, {T}: Tap target artifact, creature, or land.

**P120e** — for `has:card+tapper|freeze` the engine would bring:
**Syndicate Guildmage** {W}{B} — Creature — Human Cleric 2/2
> {1}{W}, {T}: Tap target creature with power 4 or greater.
> {4}{B}, {T}: This creature deals 2 damage to target opponent or planeswalker.

**P120f** — for `has:card+tapper|freeze` the engine would bring:
**Kefnet's Monument** {3} — Legendary Artifact
> Blue creature spells you cast cost {1} less to cast.
> Whenever you cast a creature spell, target creature an opponent controls doesn't untap during its controller's next untap step.
