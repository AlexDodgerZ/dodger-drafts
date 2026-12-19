# Pairing audit cycle-021b, auditor A1

Read docs/audit-brief.md first. Write your answers to data/audit/cycle-021b/A1.txt.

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

### C002
**Viscera Dragger** {3}{B} — Creature — Zombie Ogre Warrior 3/3
> Cycling {2} ({2}, Discard this card: Draw a card.)
> Unearth {1}{B} ({1}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

The engine says it looks for: `discard`, `mill`

**P002a** — for `discard` the engine would bring:
**Rakdos Guildmage** {B/R}{B/R} — Creature — Zombie Shaman 2/2
> ({B/R} can be paid with either {B} or {R}.)
> {3}{B}, Discard a card: Target creature gets -2/-2 until end of turn.
> {3}{R}: Create a 2/1 red Goblin creature token with haste. Exile it at the beginning of the next end step.

**P002b** — for `discard` the engine would bring:
**Jalum Tome** {3} — Artifact — Book
> {2}, {T}: Draw a card, then discard a card.

**P002c** — for `mill` the engine would bring:
**Breaking // Entering** {U}{B} // {4}{B}{R} — Sorcery // Sorcery
> Target player mills eight cards.
> Fuse (You may cast one or both halves of this card from your hand.) // Put a creature card from a graveyard onto the battlefield under your control. It gains haste until end of turn.
> Fuse (You may cast one or both halves of this card from your hand.)

**P002d** — for `mill` the engine would bring:
**Scarblade Scout** {1}{B} — Creature — Elf Scout 2/2
> Lifelink
> When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)

---

### C004
**Syndicate Heavy** {2}{W/B}{W/B} — Creature — Giant Rogue 4/4
> Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)
> At the beginning of each end step, if you gained 4 or more life this turn, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

The engine says it looks for: `lifegain`, `has:card+mv<=2`

**P004a** — for `lifegain` the engine would bring:
**Gnawing Zombie** {1}{B} — Creature — Zombie 1/3
> {1}{B}, Sacrifice a creature: Target player loses 1 life and you gain 1 life.

**P004b** — for `lifegain` the engine would bring:
**Dawnbringer Cleric** {1}{W} — Creature — Human Cleric 1/3
> When this creature enters, choose one —
> • Cure Wounds — You gain 2 life.
> • Dispel Magic — Destroy target enchantment.
> • Gentle Repose — Exile target card from a graveyard.

**P004c** — for `has:card+mv<=2` the engine would bring:
**Battlefield Promotion** {1}{W} — Instant
> Put a +1/+1 counter on target creature. That creature gains first strike until end of turn. You gain 2 life. (A creature with first strike deals combat damage before creatures without first strike.)

**P004d** — for `has:card+mv<=2` the engine would bring:
**Thraben Heretic** {1}{W} — Creature — Human Wizard 2/2
> {T}: Exile target creature card from a graveyard.

---

### C006
**Insidious Roots** {B}{G} — Enchantment
> Creature tokens you control have "{T}: Add one mana of any color."
> Whenever one or more creature cards leave your graveyard, create a 0/1 green Plant creature token, then put a +1/+1 counter on each Plant you control.

The engine says it looks for: `tokens`, `reanimation`, `mill`, `recursion`, `graveyard-exile`, `has:creature+graveyard-ability`

**P006a** — for `graveyard-exile` the engine would bring:
**Murderous Cut** {4}{B} — Instant
> Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
> Destroy target creature.

**P006b** — for `graveyard-exile` the engine would bring:
**Ongoing Investigation** {1}{U} — Enchantment
> Whenever one or more creatures you control deal combat damage to a player, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
> {1}{G}, Exile a creature card from your graveyard: Investigate. You gain 2 life.

**P006c** — for `recursion` the engine would bring:
**Live or Die** {3}{B}{B} — Instant
> Choose one —
> • Return target creature card from your graveyard to the battlefield.
> • Destroy target creature.

**P006d** — for `recursion` the engine would bring:
**Kami of Empty Graves** {3}{B} — Creature — Spirit 4/1
> Soulshift 3 (When this creature dies, you may return target Spirit card with mana value 3 or less from your graveyard to your hand.)

**P006e** — for `mill` the engine would bring:
**Eyeblight Cullers** {4}{B} — Creature — Elf Warrior 3/3
> When this creature dies, create three 1/1 green Elf Warrior creature tokens, then mill three cards. (Put the top three cards of your library into your graveyard.)

**P006f** — for `mill` the engine would bring:
**Awaken the Honored Dead** {B}{G}{U} — Enchantment — Saga
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Destroy target nonland permanent.
> II — Mill three cards.
> III — You may discard a card. When you do, return target creature or land card from your graveyard to your hand.

---

### C008
**Heartwood Crafter // Soul Tether** {G} // {2}{R/G} — Creature — Elf Artificer // Sorcery 1/1
> This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
> {T}: Add {C}. This mana can't be spent to cast spells from your hand. // Create a Heartwood token. (It's a red and green artifact with "{T}: Add {R} or {G}.")

The engine says it looks for: `cast-from-exile`, `graveyard-ability`, `mana-sink`

**P008a** — for `cast-from-exile` the engine would bring:
**Syr Carah, the Bold** {3}{R}{R} — Legendary Creature — Human Knight 3/3
> Whenever Syr Carah or an instant or sorcery spell you control deals damage to a player, exile the top card of your library. You may play that card this turn.
> {T}: Syr Carah deals 1 damage to any target.

**P008b** — for `cast-from-exile` the engine would bring:
**Parapet Thrasher** {2}{R}{R} — Creature — Dragon 4/3
> Flying
> Whenever one or more Dragons you control deal combat damage to an opponent, choose one that hasn't been chosen this turn —
> • Destroy target artifact that opponent controls.
> • This creature deals 4 damage to each other opponent.
> • Exile the top card of your library. You may play it this turn.

**P008c** — for `graveyard-ability` the engine would bring:
**Electro's Bolt** {2}{R} — Sorcery
> Electro's Bolt deals 4 damage to target creature.
> Mayhem {1}{R} (You may cast this card from your graveyard for {1}{R} if you discarded it this turn. Timing rules still apply.)

**P008d** — for `graveyard-ability` the engine would bring:
**Sagu Pummeler** {3}{G} — Creature — Beast 4/4
> Reach
> Renew — {4}{G}, Exile this card from your graveyard: Put two +1/+1 counters and a reach counter on target creature. Activate only as a sorcery.

**P008e** — for `mana-sink` the engine would bring:
**Crimson Muckwader** {1}{R} — Creature — Lizard 2/1
> This creature gets +1/+1 as long as you control a Swamp.
> {2}{B}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

**P008f** — for `mana-sink` the engine would bring:
**Thrill of Possibility** {1}{R} — Instant
> As an additional cost to cast this spell, discard a card.
> Draw two cards.

---

### C020
**Betor, Ancestor's Voice** {2}{W}{B}{G} — Legendary Creature — Spirit Dragon 3/5
> Flying, lifelink
> At the beginning of your end step, put a number of +1/+1 counters on up to one other target creature you control equal to the amount of life you gained this turn. Return up to one target creature card with mana value less than or equal to the amount of life you lost this turn from your graveyard to the battlefield.

The engine says it looks for: `lifegain`, `pays-life`, `fixing`

**P020a** — for `lifegain` the engine would bring:
**Healer of the Glade** {G} — Creature — Elemental 1/2
> When this creature enters, you gain 3 life.

**P020b** — for `lifegain` the engine would bring:
**Send in the Pest** {1}{B} — Sorcery
> Each opponent discards a card. You create a 1/1 black and green Pest creature token with "Whenever this token attacks, you gain 1 life."

**P020c** — for `fixing` the engine would bring:
**Manamorphose** {1}{R/G} — Instant
> Add two mana in any combination of colors.
> Draw a card.

**P020d** — for `fixing` the engine would bring:
**Skull Prophet** {B}{G} — Creature — Human Druid 3/1
> {T}: Add {B} or {G}.
> {T}: Mill two cards. (Put the top two cards of your library into your graveyard.)

**P020e** — for `pays-life` the engine would bring:
**Shredder's Technique** {2}{B} — Sorcery
> Sneak {B} (You may cast this spell for {B} if you also return an unblocked attacker you control to hand during the declare blockers step.)
> Destroy target creature or enchantment. If an enchantment was destroyed this way, you lose 2 life.

**P020f** — for `pays-life` the engine would bring:
**Wretched Anurid** {1}{B} — Creature — Zombie Frog Beast 3/3
> Whenever another creature enters, you lose 1 life.

---

### C036
**Helga, Skittish Seer** {G}{W}{U} — Legendary Creature — Frog Druid 1/3
> Whenever you cast a creature spell with mana value 4 or greater, you draw a card, gain 1 life, and put a +1/+1 counter on Helga.
> {T}: Add X mana of any one color, where X is Helga's power. Spend this mana only to cast creature spells with mana value 4 or greater or creature spells with {X} in their mana costs.

The engine says it looks for: `has:creature+x-spells`, `has:creature+mv>=4`, `has:card+mv>=4`, `mana-sink`, `fixing`

**P036a** — for `has:card+mv>=4` the engine would bring:
**Moroii** {2}{U}{B} — Creature — Vampire 4/4
> Flying
> At the beginning of your upkeep, you lose 1 life.

**P036b** — for `has:card+mv>=4` the engine would bring:
**Drunau Corpse Trawler** {3}{U} — Creature — Zombie 1/1
> When this creature enters, create a 2/2 black Zombie creature token.
> {2}{B}: Target Zombie gains deathtouch until end of turn.

**P036c** — for `fixing` the engine would bring:
**Weaver of Blossoms // Blossom-Clad Werewolf** {2}{G} — Creature — Human Werewolf // Creature — Werewolf 2/3
> {T}: Add one mana of any color.
> Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // {T}: Add two mana of any one color.
> Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

**P036d** — for `fixing` the engine would bring:
**Ornithopter of Paradise** {2} — Artifact Creature — Thopter 0/2
> Flying
> {T}: Add one mana of any color.

**P036e** — for `mana-sink` the engine would bring:
**Ludevic's Test Subject // Ludevic's Abomination** {1}{U} — Creature — Lizard Egg // Creature — Lizard Horror 0/3
> Defender
> {1}{U}: Put a hatchling counter on this creature. Then if there are five or more hatchling counters on it, remove all of them and transform it. // Trample

**P036f** — for `mana-sink` the engine would bring:
**In the Presence of Ages** {2}{G} — Instant
> Reveal the top four cards of your library. You may put a creature card and/or a land card from among them into your hand. Put the rest into your graveyard.

---

### C046
**Rhizome Lurcher** {2}{B}{G} — Creature — Fungus Zombie 2/2
> Undergrowth — This creature enters with a number of +1/+1 counters on it equal to the number of creature cards in your graveyard.

The engine says it looks for: `graveyard`, `mill`, `discard`, `sac-outlet`

**P046a** — for `sac-outlet` the engine would bring:
**Ashnod, Flesh Mechanist** {B} — Legendary Creature — Human Artificer 1/1
> Deathtouch
> Whenever Ashnod attacks, you may sacrifice another creature. If you do, create a tapped Powerstone token.
> {5}, Exile a creature card from your graveyard: Create a tapped 3/3 colorless Zombie artifact creature token.

**P046b** — for `sac-outlet` the engine would bring:
**Undercity Scavenger** {3}{B} — Creature — Ogre Warrior 3/3
> When this creature enters, you may sacrifice another creature. If you do, put two +1/+1 counters on this creature, then scry 2.

**P046c** — for `graveyard` the engine would bring:
**Stitcher's Supplier** {B} — Creature — Zombie 1/1
> When this creature enters or dies, mill three cards. (Put the top three cards of your library into your graveyard.)

**P046d** — for `graveyard` the engine would bring:
**Eye of Jace** {1} — Artifact
> At the beginning of your upkeep, surveil 1. Then if there are seven or more cards in your graveyard, sacrifice this artifact, it deals 2 damage to each opponent, and you gain 2 life. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)

**P046e** — for `discard` the engine would bring:
**Eyetwitch** {B} — Creature — Eye Bat 1/1
> Flying
> When this creature dies, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

**P046f** — for `discard` the engine would bring:
**Wild Mongrel** {1}{G} — Creature — Dog 2/2
> Discard a card: This creature gets +1/+1 and becomes the color of your choice until end of turn.

---

### C047
**Lord Skitter's Butcher** {2}{B} — Creature — Rat Peasant 2/3
> When this creature enters, choose one —
> • Create a 1/1 black Rat creature token with "This token can't block."
> • You may sacrifice another creature. If you do, scry 2, then draw a card.
> • Creatures you control gain menace until end of turn.

The engine says it looks for: `tokens`, `saboteur`, `sacrifice-fodder`, `death-payoff`

**P047a** — for `tokens` the engine would bring:
**Kathari Bomber** {1}{B}{R} — Creature — Bird Shaman 2/2
> Flying
> When this creature deals combat damage to a player, create two 1/1 red Goblin creature tokens and sacrifice this creature.
> Unearth {3}{B}{R} ({3}{B}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

**P047b** — for `tokens` the engine would bring:
**Amzu, Swarm's Hunger** {3}{B}{G} — Legendary Creature — Insect Shaman 3/3
> Flying, menace
> Other Insects you control have menace.
> Whenever one or more cards leave your graveyard, you may create a 1/1 black and green Insect creature token, then put a number of +1/+1 counters on it equal to the greatest mana value among those cards. Do this only once each turn.

**P047c** — for `death-payoff` the engine would bring:
**Mayhem Devil** {1}{B}{R} — Creature — Devil 3/3
> Whenever a player sacrifices a permanent, this creature deals 1 damage to any target.

**P047d** — for `death-payoff` the engine would bring:
**Vengeance Mission** {2}{B} — Enchantment
> Whenever a creature dies, put a quest counter on this enchantment. Target opponent loses 1 life. That player loses 2 life instead if there are seven or more quest counters on this enchantment.

**P047e** — for `saboteur` the engine would bring:
**Desmond Miles** {1}{B} — Legendary Creature — Human Assassin 1/3
> Menace
> Desmond Miles gets +1/+0 for each other Assassin you control and each Assassin card in your graveyard.
> Whenever Desmond Miles deals combat damage to a player, surveil X, where X is the amount of damage it dealt to that player.

**P047f** — for `saboteur` the engine would bring:
**Abyssal Specter** {2}{B}{B} — Creature — Specter 2/3
> Flying
> Whenever this creature deals damage to a player, that player discards a card.

---

### C048
**Sam's Desperate Rescue** {B} — Sorcery
> Return target creature card from your graveyard to your hand. The Ring tempts you.

The engine says it looks for: `graveyard`, `mill`, `discard`, `ring`

**P048a** — for `ring` the engine would bring:
**Uruk-hai Berserker** {2}{B} — Creature — Orc Berserker 3/2
> When this creature enters, the Ring tempts you.

**P048b** — for `ring` the engine would bring:
**Inherited Envelope** {3} — Artifact
> When this artifact enters, the Ring tempts you.
> {T}: Add one mana of any color.

**P048c** — for `graveyard` the engine would bring:
**Bloodtithe Harvester** {B}{R} — Creature — Vampire 3/2
> When this creature enters, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
> {T}, Sacrifice this creature: Target creature gets -X/-X until end of turn, where X is twice the number of Blood tokens you control. Activate only as a sorcery.

**P048d** — for `graveyard` the engine would bring:
**Shambling Shell** {1}{B}{G} — Creature — Plant Zombie 3/1
> Sacrifice this creature: Put a +1/+1 counter on target creature.
> Dredge 3 (If you would draw a card, you may mill three cards instead. If you do, return this card from your graveyard to your hand.)

**P048e** — for `mill` the engine would bring:
**Rowan's Grim Search** {2}{B} — Instant
> Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
> If this spell was bargained, look at the top four cards of your library, then put up to two of them back on top of your library in any order and the rest into your graveyard.
> You draw two cards and you lose 2 life.

**P048f** — for `mill` the engine would bring:
**Disciples of Gix** {4}{B}{B} — Creature — Phyrexian Human 4/4
> When this creature enters, search your library for up to three artifact cards, put them into your graveyard, then shuffle.

---

### C056
**Polukranos, Unchained** {2}{B}{G} — Legendary Creature — Zombie Hydra 0/0
> Polukranos enters with six +1/+1 counters on it. It escapes with twelve +1/+1 counters on it instead.
> If damage would be dealt to Polukranos while it has a +1/+1 counter on it, prevent that damage and remove that many +1/+1 counters from it.
> {1}{B}{G}: Polukranos fights another target creature.
> Escape—{4}{B}{G}, Exile six other cards from your graveyard.

The engine says it looks for: `mill`, `discard`

**P056a** — for `mill` the engine would bring:
**Sparring Dummy** {1}{G} — Artifact Creature — Scarecrow 1/3
> Defender
> {T}: Mill a card. You may put a land card milled this way into your hand. You gain 2 life if a Lesson card is milled this way. (To mill a card, put the top card of your library into your graveyard.)

**P056b** — for `mill` the engine would bring:
**Vorinclex // The Grand Evolution** {3}{G}{G} — Legendary Creature — Phyrexian Praetor // Enchantment — Saga 6/6
> Reach, trample
> When Vorinclex enters, search your library for up to two Forest cards, reveal them, put them into your hand, then shuffle.
> {6}{G}{G}: Exile Vorinclex, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery. // (As this Saga enters and after your draw step, add a lore counter.)
> I — Mill ten cards. Put up to two creature cards from among the milled cards onto the battlefield.
> II — Distribute seven +1/+1 counters among any number of target creatures you control.
> III — Until end of turn, creatures you control gain "{1}: This creature fights target creature you don't control." Exile this Saga, then return it to the battlefield (front face up).

**P056c** — for `discard` the engine would bring:
**Sinister Concoction** {B} — Enchantment
> {B}, Pay 1 life, Mill a card, Discard a card, Sacrifice this enchantment: Destroy target creature.

**P056d** — for `discard` the engine would bring:
**Skeleton Key** {1} — Artifact — Equipment
> Equipped creature has skulk. (It can't be blocked by creatures with greater power.)
> Whenever equipped creature deals combat damage to a player, you may draw a card. If you do, discard a card.
> Equip {2}

---

### C080
**Summon: Esper Ramuh** {2}{R}{R} — Enchantment Creature — Saga Wizard 3/3
> (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
> I — Judgment Bolt — This creature deals damage equal to the number of noncreature, nonland cards in your graveyard to target creature an opponent controls.
> II, III — Wizards you control get +1/+0 until end of turn.

The engine says it looks for: `graveyard`, `tribe-wizard`, `mill`, `discard`

**P080a** — for `tribe-wizard` the engine would bring:
**Tempest Angler** {1}{U/R}{U/R} — Creature — Otter Wizard 2/2
> Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

**P080b** — for `tribe-wizard` the engine would bring:
**Shantotto, Tactician Magician** {1}{U}{R} — Legendary Creature — Dwarf Wizard 0/4
> Whenever you cast a noncreature spell, Shantotto gets +X/+0 until end of turn, where X is the amount of mana spent to cast that spell. If X is 4 or more, draw a card.

**P080c** — for `graveyard` the engine would bring:
**Codex Shredder** {1} — Artifact
> {T}: Target player mills a card. (They put the top card of their library into their graveyard.)
> {5}, {T}, Sacrifice this artifact: Return target card from your graveyard to your hand.

**P080d** — for `graveyard` the engine would bring:
**Gate to the Afterlife** {3} — Artifact
> Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
> {2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

**P080e** — for `mill` the engine would bring:
**Necron Monolith** {7} — Artifact — Vehicle 7/7
> Flying, indestructible
> Eternity Gate — Whenever this Vehicle attacks, mill three cards. For each creature card milled this way, create a 2/2 black Necron Warrior artifact creature token.
> Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

**P080f** — for `mill` the engine would bring:
**Millikin** {2} — Artifact Creature — Construct 0/1
> {T}, Mill a card: Add {C}. (Activate only as an instant. To mill a card, put the top card of your library into your graveyard.)

---

### C089
**Mortuary** {3}{B} — Enchantment
> Whenever a creature is put into your graveyard from the battlefield, put that card on top of your library.

The engine says it looks for: `sac-outlet`, `etb`

**P089a** — for `sac-outlet` the engine would bring:
**Lord Skitter's Butcher** {2}{B} — Creature — Rat Peasant 2/3
> When this creature enters, choose one —
> • Create a 1/1 black Rat creature token with "This token can't block."
> • You may sacrifice another creature. If you do, scry 2, then draw a card.
> • Creatures you control gain menace until end of turn.

**P089b** — for `sac-outlet` the engine would bring:
**Shilgengar, Sire of Famine** {3}{B}{B} — Legendary Creature — Elder Demon 6/6
> Flying
> Sacrifice another creature: Create a Blood token. If you sacrificed an Angel this way, create a number of Blood tokens equal to its toughness instead.
> {W/B}{W/B}{W/B}, Sacrifice six Blood tokens: Return each creature card from your graveyard to the battlefield with a finality counter on it. Those creatures are Vampires in addition to their other types.

**P089c** — for `etb` the engine would bring:
**Insatiable Frugivore** {3}{B} — Creature — Rat Berserker 2/4
> When this creature enters, create a Food token, then you may exile three cards from your graveyard. If you do, repeat this process.
> {3}{B}, Sacrifice X Foods: Creatures you control get +X/+0 and gain menace until end of turn.

**P089d** — for `etb` the engine would bring:
**Aetherborn Marauder** {3}{B} — Creature — Aetherborn Rogue 2/2
> Flying, lifelink
> When this creature enters, move any number of +1/+1 counters from other permanents you control onto this creature.

---

### C092
**Eldritch Immunity** {C} — Kindred Instant — Eldrazi
> Target creature you control gains protection from each color until end of turn.
> Overload {4}{C} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

The engine says it looks for: `colorless-mana`

**P092a** — for `colorless-mana` the engine would bring:
**Talisman of Resilience** {2} — Artifact
> {T}: Add {C}.
> {T}: Add {B} or {G}. This artifact deals 1 damage to you.

**P092b** — for `colorless-mana` the engine would bring:
**Basking Broodscale** {1}{G} — Creature — Eldrazi Lizard 2/2
> Devoid (This card has no color.)
> {1}{G}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
> Whenever one or more +1/+1 counters are put on this creature, you may create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

---

### C094
**Strangling Soot** {2}{B} — Instant
> Destroy target creature with toughness 3 or less.
> Flashback {5}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

The engine says it looks for: `discard`, `mill`

**P094a** — for `discard` the engine would bring:
**Hangar Scrounger** {2}{R} — Creature — Dwarf Pilot 2/1
> Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
> Whenever this creature becomes tapped, you may discard a card. If you do, draw a card.

**P094b** — for `discard` the engine would bring:
**Sparkspitter** {2}{R} — Creature — Elemental Spellshaper 1/3
> {R}, {T}, Discard a card: Create a 3/1 red Elemental creature token named Spark Elemental. It has trample, haste, and "At the beginning of the end step, sacrifice this token."

**P094c** — for `mill` the engine would bring:
**Tribune of Rot** {1}{B/G}{B/G} — Creature — Elf Shaman 3/3
> Whenever this creature attacks, mill two cards. For each creature card milled this way, create a 1/1 green Saproling creature token.

**P094d** — for `mill` the engine would bring:
**Corpse Connoisseur** {4}{B} — Creature — Zombie Wizard 3/3
> When this creature enters, you may search your library for a creature card, put that card into your graveyard, then shuffle.
> Unearth {3}{B} ({3}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

---

### C103
**Ghouls' Night Out** {3}{B}{B} — Sorcery
> For each player, choose a creature card in that player's graveyard. Put those cards onto the battlefield under your control. They're black Zombies in addition to their other colors and types and they gain decayed. (A creature with decayed can't block. When it attacks, sacrifice it at end of combat.)

The engine says it looks for: `graveyard`, `mill`, `discard`

**P103a** — for `graveyard` the engine would bring:
**Ludevic, Necrogenius // Olag, Ludevic's Hubris** {U}{B} — Legendary Creature — Human Wizard // Legendary Creature — Zombie 2/3
> Whenever Ludevic enters or attacks, mill a card.
> {X}{U}{U}{B}{B}, Exile X creature cards from your graveyard: Transform Ludevic. X can't be 0. Activate only as a sorcery. // As this creature transforms into Olag, Ludevic's Hubris, it becomes a copy of a creature card exiled with it, except its name is Olag, Ludevic's Hubris, it's 4/4, and it's a legendary blue and black Zombie in addition to its other colors and types. Put a number of +1/+1 counters on Olag equal to the number of creature cards exiled with it.

**P103b** — for `graveyard` the engine would bring:
**Primal Witchstalker** {1}{B}{G} — Creature — Wolf 2/1
> Menace (This creature can't be blocked except by two or more creatures.)
> When this creature enters, mill four cards. When you do, return target land card from your graveyard to the battlefield tapped. (To mill four cards, put the top four cards of your library into your graveyard.)

**P103c** — for `discard` the engine would bring:
**Hell Mongrel** {3}{B} — Creature — Nightmare Dog 4/3
> Discard a card: This creature gets +1/+1 until end of turn.
> Madness {2}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

**P103d** — for `discard` the engine would bring:
**Flamecache Gecko** {1}{R} — Creature — Lizard Warlock 2/2
> When this creature enters, if an opponent lost life this turn, add {B}{R}.
> {1}{R}, Discard a card: Draw a card.

**P103e** — for `mill` the engine would bring:
**Madame Hydra, Reanimated** {3}{B} — Legendary Creature — Human Horror Villain 2/2
> Menace (This creature can't be blocked except by two or more creatures.)
> Madame Hydra gets +1/+1 for each creature card in your graveyard.
> Whenever Madame Hydra enters or attacks, mill two cards. (Put the top two cards of your library into your graveyard.)

**P103f** — for `mill` the engine would bring:
**Corpse Churn** {1}{B} — Instant
> Mill three cards, then you may return a creature card from your graveyard to your hand. (To mill three cards, put the top three cards of your library into your graveyard.)

---

### C109
**Rewrite History** {2}{U} — Enchantment — Plan
> Whenever one or more creatures you control become tapped, draw a card, then discard a card and put a plan counter on this enchantment.
> When the fourth plan counter is put on this enchantment, sacrifice it. When you do, return up to two target instant and/or sorcery cards from your graveyard to your hand.

The engine says it looks for: `spells`, `mill`

**P109a** — for `spells` the engine would bring:
**Legerdemain** {2}{U}{U} — Sorcery
> Exchange control of target artifact or creature and another target permanent that shares one of those types with it. (This effect lasts indefinitely.)

**P109b** — for `spells` the engine would bring:
**Impulse** {1}{U} — Instant
> Look at the top four cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

**P109c** — for `mill` the engine would bring:
**Scion of the Ur-Dragon** {W}{U}{B}{R}{G} — Legendary Creature — Dragon Avatar 4/4
> Flying
> {2}: Search your library for a Dragon permanent card and put it into your graveyard. If you do, Scion of the Ur-Dragon becomes a copy of that card until end of turn. Then shuffle.

**P109d** — for `mill` the engine would bring:
**Fallaji Archaeologist** {1}{U} — Creature — Human Scout 0/3
> When this creature enters, mill three cards. You may put a noncreature, nonland card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

---

### C132
**Celes, Rune Knight** {1}{R}{W}{B} — Legendary Creature — Human Wizard Knight 4/4
> When Celes enters, discard any number of cards, then draw that many cards plus one.
> Whenever one or more other creatures you control enter, if one or more of them entered from a graveyard or was cast from a graveyard, put a +1/+1 counter on each creature you control.

The engine says it looks for: `reanimation`, `has:creature+graveyard-ability`, `fixing`

**P132a** — for `reanimation` the engine would bring:
**Patch Up** {2}{W} — Sorcery
> Return up to three target creature cards with total mana value 3 or less from your graveyard to the battlefield.

**P132b** — for `reanimation` the engine would bring:
**Rise to Glory** {3}{W}{B} — Sorcery
> Choose one or both —
> • Return target creature card from your graveyard to the battlefield.
> • Return target Aura card from your graveyard to the battlefield.

**P132c** — for `fixing` the engine would bring:
**Captain Lannery Storm** {2}{R} — Legendary Creature — Human Pirate 2/2
> Haste
> Whenever Captain Lannery Storm attacks, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
> Whenever you sacrifice a Treasure, Captain Lannery Storm gets +1/+0 until end of turn.

**P132d** — for `fixing` the engine would bring:
**Noble's Purse** {2} — Artifact
> This artifact enters tapped and with three coin counters on it.
> {T}, Remove a coin counter from this artifact: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

**P132e** — for `has:creature+graveyard-ability` the engine would bring:
**Sanitarium Skeleton** {B} — Creature — Skeleton 1/2
> {2}{B}: Return this card from your graveyard to your hand.

**P132f** — for `has:creature+graveyard-ability` the engine would bring:
**Kraul Swarm** {4}{B} — Creature — Insect Warrior 4/1
> Flying
> {2}{B}, Discard a creature card: Return this card from your graveyard to your hand.

---

### C135
**Exert Influence** {4}{U} — Sorcery
> Converge — Gain control of target creature if its power is less than or equal to the number of colors of mana spent to cast this spell.

The engine says it looks for: `five-color`

**P135a** — for `five-color` the engine would bring:
**Class-F Shuttlecraft** {3} — Artifact — Spacecraft 2/4
> {T}: Add one mana of any color.
> Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 6+.)
> 6+ | Flying, vigilance

**P135b** — for `five-color` the engine would bring:
**Alloy Myr** {3} — Artifact Creature — Myr 2/2
> {T}: Add one mana of any color.

---

### C154
**Mondo Gecko** {1}{U}{U} — Legendary Creature — Lizard Mutant 2/3
> {1}, Discard a card: Until end of turn, Mondo Gecko becomes the color of your choice and gains hexproof from that color.
> Whenever Mondo Gecko deals combat damage to a player, draw a card for each color among permanents you control.

The engine says it looks for: `evasion-granting`, `graveyard-ability`, `has:permanent+gold`

**P154a** — for `evasion-granting` the engine would bring:
**Silver Shroud Costume** {2} — Artifact — Equipment
> Flash
> When this Equipment enters, attach it to target creature you control. That creature gains shroud until end of turn. (It can't be the target of spells or abilities.)
> Equipped creature can't be blocked.
> Equip {3}

**P154b** — for `evasion-granting` the engine would bring:
**Nazgûl Battle-Mace** {5} — Artifact — Equipment
> Equipped creature has menace, deathtouch, annihilator 1, and "Whenever an opponent sacrifices a nontoken permanent, put that card onto the battlefield under your control unless that player pays 3 life." (Whenever a creature with annihilator 1 attacks, defending player sacrifices a permanent of their choice.)
> Equip {3}

**P154c** — for `has:permanent+gold` the engine would bring:
**Merieke Ri Berit** {W}{U}{B} — Legendary Creature — Human 1/1
> Merieke Ri Berit doesn't untap during your untap step.
> {T}: Gain control of target creature for as long as you control Merieke Ri Berit. When Merieke Ri Berit leaves the battlefield or becomes untapped, destroy that creature. It can't be regenerated.

**P154d** — for `has:permanent+gold` the engine would bring:
**Cryptic Pursuit** {2}{U}{R} — Enchantment
> Whenever you cast an instant or sorcery spell from your hand, manifest the top card of your library. (Put that card onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)
> Whenever a face-down creature you control dies, exile it if it's an instant or sorcery card. You may cast that card until the end of your next turn.

**P154e** — for `graveyard-ability` the engine would bring:
**Gutter Skulker // Gutter Shortcut** {3}{U} — Creature — Spirit // Enchantment — Aura 3/3
> This creature can't be blocked as long as it's attacking alone.
> Disturb {3}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
> Enchanted creature can't be blocked as long as it's attacking alone.
> If Gutter Shortcut would be put into a graveyard from anywhere, exile it instead.

**P154f** — for `graveyard-ability` the engine would bring:
**Brackwater Elemental** {2}{U} — Creature — Elemental 4/4
> When this creature attacks or blocks, sacrifice it at the beginning of the next end step.
> Unearth {2}{U} ({2}{U}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)
