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
