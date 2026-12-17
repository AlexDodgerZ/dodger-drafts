# Needs reading sheet

Read docs/needs-brief.md first. One answer line per card, in this order:

    Card Name | need: tag, tag | want: tag, tag | n: 1, 3, 5 or 7 | test: what the other card must be or do | yes: Card; Card | no: Card; Card | why: a short clause

## Tags the engine can match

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
- `graveyard-ability`: Does something from your own graveyard: cast from there (flashback, escape, disturb), returns by itself (unearth, embalm), or has an ability that work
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
- `counter-giver`: Counters put on this card ("whenever one or more +1/+1 counters are put on this creature"). A creature that only grows itself does not help; `counters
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
- `extra-draw`: Extra card draw: cards that count the cards drawn in a turn ('your second card each turn', 'for each card you've drawn this turn', 'whenever you draw 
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
- `discounted-highcost`: A card with mana value 4 or more that has a way to cost less: delve, affinity, convoke, improvise, emerge, evoke, madness, suspend, "this spell costs 
- `freeze`: Keeps an opposing permanent tapped past this turn: stun counters, "doesn't untap during its controller's next untap step" (computed). A freeze that do
- `land-creatures`: Lands that become creatures, for cards that reward "land creatures you control".
- `mutate`: Has mutate or rewards mutating (computed from the keyword). Mutate cards want each other and a non-Human creature to mutate onto (`has:creature+not:hu
- `targeted-ability`: Permanents with an activated or triggered ability that targets, for "becomes the target of an ability you control" (Loki, God of Mischief).
- `taps-own`: Ways to tap your own creatures, for "whenever this creature becomes tapped" and untap-symbol costs.
- `pays-life`: Cards that cost you life, for "whenever you lose life" and low-life payoffs (Death's Shadow).
- `self-damage`: Ways to damage your own creatures, for enrage and "whenever this creature is dealt damage".
- `sacrifice`: Fodder of any kind to sacrifice: tokens, Treasure, Food, creatures that die well. A card that says "sacrifice a creature" asks for `tokens` and `death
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
- `noncreature`: Noncreature spells of any kind: instants, sorceries, Auras, Equipment, artifacts (prowess, "whenever you cast a noncreature spell"). A card that says 
- `evasion`: A creature that gets past blockers, by any means: flying, menace, trample, shadow, fear, intimidate, skulk, horsemanship, or "can't be blocked". The p
- `fixing`: Mana fixing: lands and mana sources that make two or more colors. Asked for by gold cards with three or more colored mana symbols (hybrid symbols not 
- `tribe-<type>`, `card:Exact_Name`, `has:type+mv<=N`, `devotion-W/U/B/R/G`; anything else after a question mark: `?plain words`

# Cards

## Summon: G.F. Cerberus
{2}{R}{R} — Enchantment Creature — Saga Dog — 3/3 — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
II — Double — When you next cast an instant or sorcery spell this turn, copy it. You may choose new targets for the copy.
III — Triple — When you next cast an instant or sorcery spell this turn, copy it twice. You may choose new targets for the copies.

## Deekah, Fractal Theorist
{4}{U} — Legendary Creature — Human Wizard — 3/3 — rare
Magecraft — Whenever you cast or copy an instant or sorcery spell, create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it, where X is that spell's mana value.
{3}{U}: Target creature token can't be blocked this turn.

## Lumbering Megasloth
{10}{G}{G} — Creature — Sloth Mutant — 8/8 — uncommon
This spell costs {1} less to cast for each counter among players and permanents.
Trample
This creature enters tapped.

## Knight of Wundagore
{1}{G} — Creature — Cat Knight Villain — 2/1 — common
Trample
Whenever you put a +1/+1 counter on another creature, put a +1/+1 counter on this creature. This ability triggers only once each turn.

## Fallen Ideal
{2}{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has flying and "Sacrifice a creature: This creature gets +2/+1 until end of turn."
When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

## Sun Clasp
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+3.
{W}: Return enchanted creature to its owner's hand.

## Past in Flames
{3}{R} — Sorcery — mythic
Each instant and sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost.
Flashback {4}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Angelic Renewal
{1}{W} — Enchantment — common
Whenever a creature is put into your graveyard from the battlefield, you may sacrifice this enchantment. If you do, return that card to the battlefield.

## Air-Cult Elemental
{4}{U}{U} — Creature — Elemental — 2/5 — common
Flying
Whirlwind — When this creature enters, return up to one other target creature to its owner's hand.

## Serum Snare
{1}{U} — Instant — uncommon
Return target nonland permanent to its owner's hand. If that permanent had mana value 3 or less, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## TVA Bureaucrat
{1}{U} — Creature — Human Advisor — 1/3 — common
Whenever you cast a noncreature spell, this creature gets +1/+0 until end of turn and can't be blocked this turn.

## Dig Up the Body
{2}{B} — Instant — common
Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell.)
Mill two cards, then you may return a creature card from your graveyard to your hand. (To mill a card, put the top card of your library into your graveyard.)

## Herd Baloth
{3}{G}{G} — Creature — Beast — 4/4 — uncommon
Whenever one or more +1/+1 counters are put on this creature, you may create a 4/4 green Beast creature token.

## Forsaken Miner
{B} — Creature — Skeleton Rogue — 2/2 — uncommon
This creature can't block.
Whenever you commit a crime, you may pay {B}. If you do, return this card from your graveyard to the battlefield. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## Dragon's Rage Channeler
{R} — Creature — Human Shaman — 1/1 — uncommon
Whenever you cast a noncreature spell, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)
Delirium — As long as there are four or more card types among cards in your graveyard, this creature gets +2/+2, has flying, and attacks each combat if able.

## Practical Research
{3}{U}{R} — Instant — uncommon
Draw four cards. Then discard two cards unless you discard an instant or sorcery card.

## Founding the Third Path
{1}{U} — Enchantment — Saga — uncommon
Read ahead (Choose a chapter and start with that many lore counters. Add one after your draw step. Skipped chapters don't trigger. Sacrifice after III.)
I — You may cast an instant or sorcery spell with mana value 1 or 2 from your hand without paying its mana cost.
II — Target player mills four cards.
III — Exile target instant or sorcery card from your graveyard. Copy it. You may cast the copy.

## Firebrand Archer
{1}{R} — Creature — Human Archer — 2/1 — common
Whenever you cast a noncreature spell, this creature deals 1 damage to each opponent.

## Phyrexian Negator
{2}{B} — Creature — Phyrexian Horror — 5/5 — mythic
Trample
Whenever this creature is dealt damage, sacrifice that many permanents.

## Bright-Palm, Soul Awakener
{1}{R}{G}{W} — Legendary Creature — Fox Shaman — 4/3 — mythic
Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
Whenever this creature attacks, double the number of +1/+1 counters on target creature. That creature can't be blocked by creatures with power 2 or less this turn.

## Liesa, Forgotten Archangel
{2}{W}{W}{B} — Legendary Creature — Angel — 4/5 — rare
Flying, lifelink
Whenever another nontoken creature you control dies, return that card to its owner's hand at the beginning of the next end step.
If a creature an opponent controls would die, exile it instead.

## Stalactite Stalker
{B} — Creature — Goblin Rogue — 1/1 — rare
Menace
At the beginning of your end step, if you descended this turn, put a +1/+1 counter on this creature. (You descended if a permanent card was put into your graveyard from anywhere.)
{2}{B}, Sacrifice this creature: Target creature gets -X/-X until end of turn, where X is this creature's power.

## Slickshot Lockpicker
{2}{U} — Creature — Human Rogue — 2/3 — uncommon
When this creature enters, target instant or sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost. (You may cast that card from your graveyard for its flashback cost. Then exile it.)
Plot {2}{U} (You may pay {2}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Goro-Goro, Disciple of Ryusei
{1}{R} — Legendary Creature — Goblin Samurai — 2/2 — rare
{R}: Creatures you control gain haste until end of turn.
{3}{R}{R}: Create a 5/5 red Dragon Spirit creature token with flying. Activate only if you control an attacking modified creature. (Equipment, Auras you control, and counters are modifications.)

## Ascendant Acolyte
{4}{G} — Creature — Human Monk — 1/1 — rare
This creature enters with a +1/+1 counter on it for each +1/+1 counter among other creatures you control.
At the beginning of your upkeep, double the number of +1/+1 counters on this creature.

## Combine Guildmage
{G}{U} — Creature — Merfolk Wizard — 2/2 — uncommon
{1}{G}, {T}: This turn, each creature you control enters with an additional +1/+1 counter on it.
{1}{U}, {T}: Move a +1/+1 counter from target creature you control onto another target creature you control.

## Ashad, the Lone Cyberman
{1}{U}{B}{R} — Legendary Artifact Creature — Cyberman — 3/3 — rare
The first nonlegendary artifact spell you cast each turn has casualty 2. (As you cast it, you may sacrifice a creature with power 2 or greater. When you do, copy it. A copy of an artifact spell becomes a token.)
Whenever you sacrifice another creature, put a +1/+1 counter on Ashad.

## Solidarity of Heroes
{1}{G} — Instant — uncommon
Strive — This spell costs {1}{G} more to cast for each target beyond the first.
Choose any number of target creatures. Double the number of +1/+1 counters on each of them.

## Rotwidow Pack
{2}{B}{G} — Creature — Spider — 2/4 — uncommon
Reach
{3}{B}{G}, Exile a creature card from your graveyard: Create a 1/2 green Spider creature token with reach, then each opponent loses 1 life for each Spider you control.

## Hawkeye, Bowslinger
{2}{W} — Legendary Creature — Human Archer Hero — 3/3 — rare
Reach, vigilance
Whenever you cast a spell that targets a creature, put a +1/+1 counter on Hawkeye. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Cutthroat Centurion
{2}{B} — Artifact Creature — Phyrexian Warrior — 2/2 — common
Sacrifice another artifact or creature: This creature gets +2/+2 until end of turn. Activate only once each turn.

## Guardian Kirin
{3}{W} — Creature — Kirin — 2/3 — common
Flying
Whenever another creature you control dies, put a +1/+1 counter on this creature.

## Lore Drakkis
{1}{U}{R} — Creature — Lizard Beast — 2/3 — uncommon
Mutate {U/R}{U/R} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Whenever this creature mutates, return target instant or sorcery card from your graveyard to your hand.

## Déjà Vu
{2}{U} — Sorcery — common
Return target sorcery card from your graveyard to your hand.

## Arms Race
{3}{R} — Enchantment — uncommon
{3}{R}: You may put an artifact card from your hand onto the battlefield. That artifact gains haste. Sacrifice it at the beginning of the next end step.

## Vito, Fanatic of Aclazotz
{2}{W}{B} — Legendary Creature — Vampire Demon — 4/4 — mythic
Flying
Whenever you sacrifice another permanent, you gain 2 life if this is the first time this ability has resolved this turn. If it's the second time, each opponent loses 2 life. If it's the third time, create a 4/3 white and black Vampire Demon creature token with flying.

## Breathkeeper Seraph
{4}{W}{W} — Creature — Angel — 4/4 — rare
Flying, soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as Breathkeeper Seraph is paired with another creature, each of those creatures has "When this creature dies, you may return it to the battlefield under its owner's control at the beginning of your next upkeep."

## Spider-Man, Brooklyn Visionary
{4}{G} — Legendary Creature — Spider Human Hero — 4/3 — common
Web-slinging {2}{G} (You may cast this spell for {2}{G} if you also return a tapped creature you control to its owner's hand.)
When Spider-Man enters, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Phyrexian Metamorph
{3}{U/P} — Artifact Creature — Phyrexian Shapeshifter — 0/0 — rare
({U/P} can be paid with either {U} or 2 life.)
You may have this creature enter as a copy of any artifact or creature on the battlefield, except it's an artifact in addition to its other types.

## Galazeth Prismari
{2}{U}{R} — Legendary Creature — Elder Dragon — 3/4 — mythic
Flying
When Galazeth Prismari enters, create a Treasure token.
Artifacts you control have "{T}: Add one mana of any color. Spend this mana only to cast an instant or sorcery spell."

## Metastatic Evangel
{1}{W} — Creature — Phyrexian Human Cleric — 3/1 — uncommon
Whenever another nontoken creature you control enters, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Ant-Man, Colony Commander
{1}{G}{U} — Legendary Creature — Human Rogue Hero — 2/2 — uncommon
Whenever Ant-Man attacks, you may pay {1}. When you do, put a +1/+1 counter on target creature.
Whenever you put a +1/+1 counter on a creature, create a 1/1 green Insect creature token. This ability triggers only once each turn.

## Pearl-Ear, Imperial Advisor
{1}{W}{W} — Legendary Creature — Fox Advisor — 3/4 — rare
Lifelink
Enchantment spells you cast have affinity for Auras. (They cost {1} less to cast for each Aura you control.)
Whenever you cast an Aura spell that targets a modified permanent you control, draw a card. (Equipment, Auras you control, and counters are modifications.)

## Fire Nation Sentinels
{3}{B}{B} — Creature — Human Soldier — 4/4 — rare
Whenever a nontoken creature an opponent controls dies, put a +1/+1 counter on each creature you control.

## Gregor, Shrewd Magistrate
{1}{W}{U} — Legendary Creature — Human Advisor — 1/3 — mythic
Skulk (This creature can't be blocked by creatures with greater power.)
Whenever Gregor, Shrewd Magistrate deals combat damage to a player, draw cards equal to its power.

## Poppet Stitcher // Poppet Factory
{2}{U} — Creature — Human Wizard // Artifact — 2/3 — mythic
Whenever you cast an instant or sorcery spell, create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)
At the beginning of your upkeep, if you control three or more creature tokens, you may transform this creature. // Creature tokens you control lose all abilities and have base power and toughness 3/3.
At the beginning of your upkeep, you may transform this artifact.

## Moonshadow
{B} — Creature — Elemental — 7/7 — mythic
Menace
This creature enters with six -1/-1 counters on it.
Whenever one or more permanent cards are put into your graveyard from anywhere while this creature has a -1/-1 counter on it, remove a -1/-1 counter from this creature.

## Salvager of Ruin
{3} — Artifact Creature — Construct — 2/1 — uncommon
Sacrifice this creature: Choose target permanent card in your graveyard that was put there from the battlefield this turn. Return it to your hand.

## Mayhem Devil
{1}{B}{R} — Creature — Devil — 3/3 — uncommon
Whenever a player sacrifices a permanent, this creature deals 1 damage to any target.

## Uncover the Moon-Letters
{3}{U} — Enchantment — rare
Whenever you cast a noncreature spell, you may draw X cards, where X is the amount of mana spent to cast that spell. If you do, discard two cards.

## Oji, the Exquisite Blade
{2}{W}{U} — Legendary Creature — Human Monk — 2/3 — uncommon
When Oji enters, you gain 2 life and scry 2.
Whenever you cast your second spell each turn, exile up to one target creature you control, then return it to the battlefield under its owner's control.

## Silver Drake
{1}{W}{U} — Creature — Drake — 3/3 — common
Flying
When this creature enters, return a white or blue creature you control to its owner's hand.

## Undying Malice
{B} — Instant — common
Until end of turn, target creature gains "When this creature dies, return it to the battlefield tapped under its owner's control with a +1/+1 counter on it."

## The Golden Throne
{4} — Legendary Artifact — rare
Arcane Life-support — If you would lose the game, instead exile The Golden Throne and your life total becomes 1.
A Thousand Souls Die Every Day — {T}, Sacrifice a creature: Add three mana in any combination of colors.

## Soulreaper of Mogis
{2}{B} — Enchantment Creature — Minotaur Shaman — 2/3 — common
{2}{B}, Sacrifice a creature: Draw a card.

## Eldritch Evolution
{1}{G}{G} — Sorcery — rare
As an additional cost to cast this spell, sacrifice a creature.
Search your library for a creature card with mana value X or less, where X is 2 plus the sacrificed creature's mana value. Put that card onto the battlefield, then shuffle. Exile Eldritch Evolution.

## Golgari Rotwurm
{3}{B}{G} — Creature — Zombie Wurm — 5/4 — common
{B}, Sacrifice a creature: Target player loses 1 life.

## Tetsuko Umezawa, Pursuer
{3}{R} — Legendary Creature — Human Mercenary — 2/4 — uncommon
Double strike
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever a creature an opponent controls with power or toughness 1 or less blocks, Tetsuko Umezawa deals 1 damage to that creature's controller.

## Tannuk, Steadfast Second
{2}{R}{R} — Legendary Creature — Kavu Pilot — 3/5 — mythic
Other creatures you control have haste.
Artifact cards and red creature cards in your hand have warp {2}{R}. (You may cast a card from your hand for its warp cost. Exile that permanent at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Gibbering Barricade
{2}{B} — Creature — Nightmare Wall — 2/4 — common
Defender
{2}{B}, Sacrifice a creature: You gain 1 life and draw a card.

## Varolz, the Scar-Striped
{1}{B}{G} — Legendary Creature — Troll Warrior — 2/2 — rare
Each creature card in your graveyard has scavenge. The scavenge cost is equal to its mana cost. (Exile a creature card from your graveyard and pay its mana cost: Put a number of +1/+1 counters equal to that card's power on target creature. Scavenge only as a sorcery.)
Sacrifice another creature: Regenerate Varolz.

## Korvold, Fae-Cursed King
{2}{B}{R}{G} — Legendary Creature — Dragon Noble — 4/4 — mythic
Flying
Whenever Korvold enters or attacks, sacrifice another permanent.
Whenever you sacrifice a permanent, put a +1/+1 counter on Korvold and draw a card.

## Three Steps Ahead
{U} — Instant — rare
Spree (Choose one or more additional costs.)
+ {1}{U} — Counter target spell.
+ {3} — Create a token that's a copy of target artifact or creature you control.
+ {2} — Draw two cards, then discard a card.

## Hraesvelgr of the First Brood
{4}{U} — Legendary Creature — Elder Dragon — 5/5 — rare
Flying, vigilance, ward {2}
Shiva's Aid — When Hraesvelgr enters and whenever you cast a noncreature spell, target creature gets +1/+0 until end of turn and can't be blocked this turn.

## Arcane Savant
{3}{U}{U} — Creature — Human Wizard — 3/3 — rare
Before you shuffle your deck to start the game, you may reveal this card from your deck and exile an instant or sorcery card you drafted that isn't in your deck.
When this creature enters, copy a card you exiled with cards named Arcane Savant. You may cast the copy without paying its mana cost.

## Diary of Dreams
{2} — Artifact — Book — uncommon
Whenever you cast an instant or sorcery spell, put a page counter on this artifact.
{5}, {T}: Draw a card. This ability costs {1} less to activate for each page counter on this artifact.

## Disciple of Freyalise // Garden of Freyalise
{3}{G}{G}{G} — Creature — Elf Druid // Land — 3/3 — uncommon
When this creature enters, you may sacrifice another creature. If you do, you gain X life and draw X cards, where X is that creature's power. // As this land enters, you may pay 3 life. If you don't, it enters tapped.
{T}: Add {G}.

## Flow State
{1}{U} — Sorcery — uncommon
Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order. If there is an instant card and a sorcery card in your graveyard, instead put two of them into your hand and the rest on the bottom of your library in any order.

## Missy
{3}{U}{B}{R} — Legendary Creature — Time Lord Rogue — 4/5 — rare
Whenever another nonartifact creature dies, return it to the battlefield under your control face down and tapped. It's a 2/2 Cyberman artifact creature.
At the beginning of your end step, each opponent faces a villainous choice — Each artifact creature you control deals 1 damage to that opponent, or you draw a card and chaos ensues.

## Pitiless Pontiff
{W}{B} — Creature — Vampire Cleric — 2/2 — uncommon
{1}, Sacrifice another creature: This creature gains deathtouch and indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## The Mirari Conjecture
{4}{U} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Return target instant card from your graveyard to your hand.
II — Return target sorcery card from your graveyard to your hand.
III — Until end of turn, whenever you cast an instant or sorcery spell, copy it. You may choose new targets for the copy.

## Hissing Iguanar
{2}{R} — Creature — Lizard — 3/1 — common
Whenever another creature dies, you may have this creature deal 1 damage to target player or planeswalker.

## Cryptic Pursuit
{2}{U}{R} — Enchantment — rare
Whenever you cast an instant or sorcery spell from your hand, manifest the top card of your library. (Put that card onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)
Whenever a face-down creature you control dies, exile it if it's an instant or sorcery card. You may cast that card until the end of your next turn.

## Give // Take
{2}{G} // {2}{U} — Sorcery // Sorcery — uncommon
Put three +1/+1 counters on target creature.
Fuse (You may cast one or both halves of this card from your hand.) // Remove all +1/+1 counters from target creature you control. Draw that many cards.
Fuse (You may cast one or both halves of this card from your hand.)

## Goblin Wizardry
{3}{R} — Instant — common
Create two 1/1 red Goblin Wizard creature tokens with prowess. (Whenever you cast a noncreature spell, they get +1/+1 until end of turn.)

## Silverquill Apprentice
{W}{B} — Creature — Human Warlock — 2/2 — uncommon
Magecraft — Whenever you cast or copy an instant or sorcery spell, target creature gets +1/+0 until end of turn.

## Great Ugly-Looking Goblin // Clap! Snap!
{5}{B} // {1}{B} — Creature — Goblin Soldier // Sorcery — Adventure — 4/4 — uncommon
Each creature you control with a +1/+1 counter on it has menace. (It can't be blocked except by two or more creatures.) // Amass Goblins 2. (Then exile this card. You may cast the creature later from exile.)

## Goldberry, River-Daughter
{1}{U} — Legendary Creature — Nymph — 1/3 — rare
{T}: Move a counter of each kind not on Goldberry from another target permanent you control onto Goldberry.
{U}, {T}: Move one or more counters from Goldberry onto another target permanent you control. If you do, draw a card.

## Exava, Rakdos Blood Witch
{2}{B}{R} — Legendary Creature — Human Cleric — 3/3 — rare
First strike, haste
Unleash (You may have this creature enter with a +1/+1 counter on it. It can't block as long as it has a +1/+1 counter on it.)
Each other creature you control with a +1/+1 counter on it has haste.

## Fodder Cannon
{4} — Artifact — uncommon
{4}, {T}, Sacrifice a creature: This artifact deals 4 damage to target creature.

## Tezzeret's Gambit
{3}{U/P} — Sorcery — uncommon
({U/P} can be paid with either {U} or 2 life.)
Draw two cards, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Séance Board
{2} — Artifact — rare
Morbid — At the beginning of each end step, if a creature died this turn, put a soul counter on this artifact.
{T}: Add X mana of any one color, where X is the number of soul counters on this artifact. Spend this mana only to cast instant, sorcery, Demon, and Spirit spells.

## Vance's Blasting Cannons // Spitfire Bastion
{3}{R} — Legendary Enchantment // Legendary Land — rare
At the beginning of your upkeep, exile the top card of your library. If it's a nonland card, you may cast that card this turn.
Whenever you cast your third spell in a turn, you may transform Vance's Blasting Cannons. // (Transforms from Vance's Blasting Cannons.)
{T}: Add {R}.
{2}{R}, {T}: Spitfire Bastion deals 3 damage to any target.

## Dreamshaper Shaman
{5}{R} — Enchantment Creature — Minotaur Shaman — 5/4 — uncommon
At the beginning of your end step, you may pay {2}{R} and sacrifice a nonland permanent. If you do, reveal cards from the top of your library until you reveal a nonland permanent card. Put that card onto the battlefield and the rest on the bottom of your library in a random order.

## Butcher of Malakir
{5}{B}{B} — Creature — Vampire Warrior — 5/4 — rare
Flying
Whenever this creature or another creature you control dies, each opponent sacrifices a creature of their choice.

## Nasty End
{1}{B} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Draw two cards. If the sacrificed creature was legendary, draw three cards instead.

## Fain, the Broker
{2}{B} — Legendary Creature — Human Warlock — 3/3 — rare
{T}, Sacrifice a creature: Put two +1/+1 counters on target creature.
{T}, Remove a counter from a creature you control: Create a Treasure token.
{T}, Sacrifice an artifact: Create a 2/1 white and black Inkling creature token with flying.
{3}{B}: Untap Fain.

## Daydream
{W} — Sorcery — uncommon
Exile target creature you control, then return that card to the battlefield under its owner's control with a +1/+1 counter on it.
Flashback {2}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Basking Broodscale
{1}{G} — Creature — Eldrazi Lizard — 2/2 — common
Devoid (This card has no color.)
{1}{G}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
Whenever one or more +1/+1 counters are put on this creature, you may create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

## Fungal Rebirth
{2}{G} — Instant — uncommon
Return target permanent card from your graveyard to your hand. If a creature died this turn, create two 1/1 green Saproling creature tokens.

## Morningtide's Light
{3}{W} — Sorcery — mythic
Exile any number of target creatures. At the beginning of the next end step, return those cards to the battlefield tapped under their owners' control.
Until your next turn, prevent all damage that would be dealt to you.
Exile Morningtide's Light.

## Mer-Ek Nightblade
{3}{B} — Creature — Orc Assassin — 2/3 — uncommon
Outlast {B} ({B}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
Each creature you control with a +1/+1 counter on it has deathtouch.

## Bag of Devouring
{B} — Artifact — rare
Whenever you sacrifice another nontoken artifact or creature, exile it.
{2}, {T}, Sacrifice another artifact or creature: Draw a card.
{3}, {T}, Sacrifice this artifact: Roll a d10. Return up to X cards from among cards exiled with this artifact to their owners' hands, where X is the result.

## Orvar, the All-Form
{3}{U} — Legendary Creature — Shapeshifter — 3/3 — mythic
Changeling
Whenever you cast an instant or sorcery spell, if it targets one or more other permanents you control, create a token that's a copy of one of those permanents.
When a spell or ability an opponent controls causes you to discard this card, create a token that's a copy of target permanent.

## Venomcrawler
{3}{B} — Artifact Creature — Demon — 2/2 — rare
Lifelink
Devourer of Souls — Whenever another creature dies, put a +1/+1 counter on this creature.

## Sawblade Skinripper
{1}{B}{R} — Creature — Human Assassin — 3/2 — uncommon
Menace
{2}, Sacrifice another creature or enchantment: Put a +1/+1 counter on this creature.
At the beginning of your end step, if you sacrificed one or more permanents this turn, this creature deals that much damage to any target.

## Skull Collector
{1}{B}{B} — Creature — Ogre Warrior — 3/3 — uncommon
At the beginning of your upkeep, return a black creature you control to its owner's hand.
{1}{B}: Regenerate this creature.

## Invoke Calamity
{1}{R}{R}{R}{R} — Instant — rare
You may cast up to two instant and/or sorcery spells with total mana value 6 or less from your graveyard and/or hand without paying their mana costs. If those spells would be put into your graveyard, exile them instead. Exile Invoke Calamity.

## Psychic Pickpocket
{4}{U} — Creature — Octopus Rogue — 3/2 — uncommon
When this creature enters, it connives. When it connives this way, return up to one target nonland permanent to its owner's hand. (To have a creature connive, draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

## Spite of Mogis
{R} — Sorcery — uncommon
Spite of Mogis deals damage to target creature equal to the number of instant and sorcery cards in your graveyard. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Ian the Reckless
{1}{R} — Legendary Creature — Human Warrior — 2/1 — uncommon
Whenever Ian the Reckless attacks, if it's modified, you may have it deal damage equal to its power to you and any target. (Equipment, Auras you control, and counters are modifications.)

## Nether Traitor
{B}{B} — Creature — Spirit — 1/1 — rare
Haste
Shadow (This creature can block or be blocked by only creatures with shadow.)
Whenever another creature is put into your graveyard from the battlefield, you may pay {B}. If you do, return this card from your graveyard to the battlefield.

## Drowned Rusalka
{U} — Creature — Spirit — 1/1 — uncommon
{U}, Sacrifice a creature: Discard a card, then draw a card.

## Vodalian Arcanist
{1}{U} — Creature — Merfolk Wizard — 1/3 — common
{T}: Add {C}. Spend this mana only to cast an instant or sorcery spell.

## The Caves of Androzani
{3}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I — Put two stun counters on each of up to two target tapped creatures.
II, III — For each non-Saga permanent, choose a counter on it. You may put an additional counter of that kind on that permanent.
IV — Search your library for a Doctor card, reveal it, put it into your hand, then shuffle.

## Applied Biomancy
{G}{U} — Instant — common
Choose one or both —
• Target creature gets +1/+1 until end of turn.
• Return target creature to its owner's hand.

## Tymaret, the Murder King
{B}{R} — Legendary Creature — Zombie Warrior — 2/2 — rare
{1}{R}, Sacrifice another creature: Tymaret deals 2 damage to target player or planeswalker.
{1}{B}, Sacrifice a creature: Return this card from your graveyard to your hand.

## Jennika's Technique
{2}{R} — Instant — uncommon
Sneak {R} (You may cast this spell for {R} if you also return an unblocked attacker you control to hand during the declare blockers step.)
Jennika's Technique deals 2 damage to each creature.

## Metropolis Angel
{2}{W}{U} — Creature — Angel Soldier — 3/1 — uncommon
Flying
Whenever you attack with one or more creatures with counters on them, draw a card.

## Sky Theater Strix
{1}{U} — Creature — Bird — 1/2 — common
Flying
Whenever you cast a noncreature spell, this creature gets +1/+0 until end of turn.

## Decode Transmissions
{2}{B} — Sorcery — common
You draw two cards and lose 2 life.
Void — If a nonland permanent left the battlefield this turn or a spell was warped this turn, instead you draw two cards and each opponent loses 2 life.

## Deadly Dispute
{1}{B} — Instant — common
As an additional cost to cast this spell, sacrifice an artifact or creature.
Draw two cards and create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Moxite Refinery
{2} — Artifact — rare
{2}, {T}, Remove X counters from an artifact or creature you control: Choose one. Activate only as a sorcery.
• Put X charge counters on target artifact.
• Put X +1/+1 counters on target creature.

## Primal Growth
{2}{G} — Sorcery — common
Kicker—Sacrifice a creature. (You may sacrifice a creature in addition to any other costs as you cast this spell.)
Search your library for a basic land card, put that card onto the battlefield, then shuffle. If this spell was kicked, instead search your library for up to two basic land cards, put them onto the battlefield, then shuffle.

## Impossible Inferno
{4}{R} — Instant — common
Impossible Inferno deals 6 damage to target creature.
Delirium — If there are four or more card types among cards in your graveyard, exile the top card of your library. You may play it until the end of your next turn.

## Pattern Buffer Preservation
{1}{B} — Sorcery — common
Look at the top two cards of your library. Put one of them into your hand and the other into your graveyard.
Beam me up {1}{B} (You may cast this card from your graveyard for {1}{B} if you also return a creature you control to its owner's hand. Then exile this spell.)

## Tiger-Tribe Hunter
{3}{R}{R} — Creature — Human Barbarian — 4/4 — uncommon
Trample
Pack tactics — Whenever this creature attacks, if you attacked with creatures with total power 6 or greater this combat, you may sacrifice another creature. When you do, this creature deals damage equal to the sacrificed creature's power to target creature.

## Lorehold, the Historian
{3}{R}{W} — Legendary Creature — Elder Dragon — 5/5 — mythic
Flying, haste
Each instant and sorcery card in your hand has miracle {2}. (You may cast a card for its miracle cost when you draw it if it's the first card you drew this turn.)
At the beginning of each opponent's upkeep, you may discard a card. If you do, draw a card.

## Vohar, Vodalian Desecrator
{U}{B} — Legendary Creature — Phyrexian Merfolk Wizard — 1/2 — uncommon
{T}: Draw a card, then discard a card. If you discarded an instant or sorcery card this way, each opponent loses 1 life and you gain 1 life.
{2}, Sacrifice Vohar: You may cast target instant or sorcery card from your graveyard this turn. If that spell would be put into your graveyard, exile it instead. Activate only as a sorcery.

## Blood Host
{3}{B}{B} — Creature — Vampire — 3/3 — uncommon
{1}{B}, Sacrifice another creature: Put a +1/+1 counter on this creature and you gain 2 life.

## Mahadi, Emporium Master
{1}{B}{R} — Legendary Creature — Devil — 3/3 — uncommon
At the beginning of your end step, create a Treasure token for each creature that died this turn. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Gollum, Patient Plotter
{1}{B} — Legendary Creature — Halfling Horror — 3/1 — uncommon
When Gollum leaves the battlefield, the Ring tempts you.
{B}, Sacrifice a creature: Return this card from your graveyard to your hand. Activate only as a sorcery.

## Light the Way
{W} — Instant — common
Choose one —
• Put a +1/+1 counter on target creature or Vehicle. Untap it.
• Return target permanent you control to its owner's hand.

## Scarlet Witch, Chaotic Avenger
{2}{U}{R} — Legendary Creature — Mutant Warlock Hero — 3/3 — rare
Flying
Whenever Scarlet Witch deals combat damage to a player, look at the top two cards of your library, then exile them face down. Then you may cast a Hero or noncreature spell from among cards exiled with Scarlet Witch without paying its mana cost.

## Clever Impersonator
{2}{U}{U} — Creature — Shapeshifter — 0/0 — mythic
You may have this creature enter as a copy of any nonland permanent on the battlefield.

## Sawblade Scamp
{R} — Creature — Phyrexian Beast — 1/1 — common
Haste
Whenever you cast a noncreature spell, put an oil counter on this creature.
{T}, Remove an oil counter from this creature: It deals 1 damage to each opponent.

## Vulturous Aven
{3}{B} — Creature — Bird Shaman — 2/3 — common
Flying
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, you draw two cards and you lose 2 life.

## Casey Jones, Back Alley Brute
{3}{R} — Legendary Creature — Human Berserker — 4/2 — rare
Menace
Whenever Casey Jones attacks, put a +1/+1 counter on target attacking creature.
Whenever you put one or more +1/+1 counters on a creature you control, Casey Jones deals that much damage to target opponent.

## Burrog Barrage
{1}{G} — Instant — common
Target creature you control gets +1/+0 until end of turn if you've cast another instant or sorcery spell this turn. Then it deals damage equal to its power to up to one target creature an opponent controls.

## Tendrils of Despair
{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature.
Target opponent discards two cards.

## Alpharael, Stonechosen
{3}{B}{B} — Legendary Creature — Human Cleric — 3/3 — mythic
Ward—Discard a card at random.
Void — Whenever Alpharael attacks, if a nonland permanent left the battlefield this turn or a spell was warped this turn, defending player loses half their life, rounded up.

## Amphibian Downpour
{2}{U} — Enchantment — Aura — rare
Flash
Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies. Copies become tokens.)
Enchant creature
Enchanted creature loses all abilities and is a blue Frog creature with base power and toughness 1/1.

## Mazirek, Kraul Death Priest
{3}{B}{G} — Legendary Creature — Insect Shaman — 2/2 — rare
Flying
Whenever a player sacrifices another permanent, put a +1/+1 counter on each creature you control.

## Fuming Effigy
{3}{R} — Creature — Spirit — 4/3 — common
Whenever one or more cards leave your graveyard, this creature deals 1 damage to each opponent.

## Woodland Sleuth
{3}{G} — Creature — Human Scout — 2/3 — common
Morbid — When this creature enters, if a creature died this turn, return a creature card at random from your graveyard to your hand.

## Byrke, Long Ear of the Law
{4}{G}{W} — Legendary Creature — Rabbit Soldier — 4/4 — mythic
Vigilance
When Byrke enters, put a +1/+1 counter on each of up to two target creatures.
Whenever a creature you control with a +1/+1 counter on it attacks, double the number of +1/+1 counters on it.

## Gavony Unhallowed
{3}{B} — Creature — Zombie — 2/4 — common
Whenever another creature you control dies, put a +1/+1 counter on this creature.

## Aquatic Alchemist // Bubble Up
{1}{U} // {2}{U} — Creature — Elemental // Sorcery — Adventure — 1/3 — common
Whenever you cast your first instant or sorcery spell each turn, this creature gets +2/+0 until end of turn. // Put target instant or sorcery card from your graveyard on top of your library. (Then exile this card. You may cast the creature later from exile.)

## Feign Death
{B} — Instant — common
Until end of turn, target creature gains "When this creature dies, return it to the battlefield tapped under its owner's control with a +1/+1 counter on it."

## Naban, Dean of Iteration
{1}{U} — Legendary Creature — Human Wizard — 2/1 — rare
If a Wizard you control entering causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.

## Symmetry Sage
{U} — Creature — Human Wizard — 0/2 — uncommon
Flying
Magecraft — Whenever you cast or copy an instant or sorcery spell, target creature you control has base power 2 until end of turn.

## Mischievous Pup
{2}{W} — Creature — Dog — 3/1 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
When this creature enters, return up to one other target permanent you control to its owner's hand.

## Stalwart Successor
{1}{B}{G} — Creature — Human Warrior — 3/2 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Whenever one or more counters are put on a creature you control, if it's the first time counters have been put on that creature this turn, put a +1/+1 counter on that creature.

## Cosmic Intervention
{3}{W} — Instant — rare
If a permanent you control would be put into a graveyard from the battlefield this turn, exile it instead. Return it to the battlefield under its owner's control at the beginning of the next end step.
Foretell {1}{W} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Stenn, Paranoid Partisan
{W}{U} — Legendary Creature — Human Wizard — 2/2 — rare
As Stenn enters, choose a card type other than creature or land.
Spells you cast of the chosen type cost {1} less to cast.
{1}{W}{U}: Exile Stenn. Return it to the battlefield under its owner's control at the beginning of the next end step.

## Kiln Fiend
{1}{R} — Creature — Elemental Beast — 1/2 — common
Whenever you cast an instant or sorcery spell, this creature gets +3/+0 until end of turn.

## Elsha of the Infinite
{2}{U}{R}{W} — Legendary Creature — Djinn Monk — 3/3 — rare
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
You may look at the top card of your library any time.
You may cast noncreature spells from the top of your library. If you cast a spell this way, you may cast it as though it had flash.

## Guardian of Ghirapur
{2}{W} — Creature — Angel — 3/3 — rare
Flying
When this creature enters, exile up to one other target creature or artifact you control. Return it to the battlefield under its owner's control at the beginning of the next end step.

## Arnyn, Deathbloom Botanist
{2}{B} — Legendary Creature — Vampire Druid — 2/2 — uncommon
Deathtouch
Whenever a creature you control with power or toughness 1 or less dies, target opponent loses 2 life and you gain 2 life.

## Unruly Catapult
{2}{R} — Artifact Creature — Construct — 0/4 — common
Defender
{T}: This creature deals 1 damage to each opponent.
Whenever you cast an instant or sorcery spell, untap this creature.

## Kazuul's Fury // Kazuul's Cliffs
{2}{R} — Instant // Land — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Kazuul's Fury deals damage equal to the sacrificed creature's power to any target. // This land enters tapped.
{T}: Add {R}.

## Viridian Joiner
{2}{G} — Creature — Elf Druid — 1/2 — common
{T}: Add an amount of {G} equal to this creature's power.

## Activated Sleeper
{2}{B} — Creature — Phyrexian Shapeshifter — 0/0 — rare
Flash
You may have this creature enter as a copy of any creature card in a graveyard that was put there from the battlefield this turn, except it's a Phyrexian in addition to its other types.

## Malicious Affliction
{B}{B} — Instant — rare
Morbid — When you cast this spell, if a creature died this turn, you may copy Malicious Affliction and may choose a new target for the copy.
Destroy target nonblack creature.

## Will Kenrith
{4}{U}{U} — Legendary Planeswalker — Will — mythic
+2: Until your next turn, up to two target creatures each have base power and toughness 0/3 and lose all abilities.
−2: Target player draws two cards. Until your next turn, instant, sorcery, and planeswalker spells that player casts cost {2} less to cast.
−8: Target player gets an emblem with "Whenever you cast an instant or sorcery spell, copy it. You may choose new targets for the copy."
Partner with Rowan Kenrith
Will Kenrith can be your commander.

## Daru Stinger
{3}{W} — Creature — Soldier — 1/1 — common
Amplify 1 (As this creature enters, put a +1/+1 counter on it for each Soldier card you reveal in your hand.)
{T}: This creature deals damage equal to the number of +1/+1 counters on it to target attacking or blocking creature.

## Inquisitor Eisenhorn
{2}{U}{B} — Legendary Creature — Human Inquisitor — 2/3 — rare
You may reveal the first card you draw each turn as you draw it. Whenever you reveal an instant or sorcery card this way, create Cherubael, a legendary 4/4 black Demon creature token with flying.
Whenever Inquisitor Eisenhorn deals combat damage to a player, investigate that many times. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Voracious Dragon
{3}{R}{R} — Creature — Dragon — 4/4 — rare
Flying
Devour 1 (As this creature enters, you may sacrifice any number of creatures. It enters with that many +1/+1 counters on it.)
When this creature enters, it deals damage to any target equal to twice the number of Goblins it devoured.

## Broadside Bombardiers
{2}{R} — Creature — Goblin Pirate — 2/2 — rare
Menace, haste
Boast — Sacrifice another creature or artifact: This creature deals damage equal to 2 plus the sacrificed permanent's mana value to any target. (Activate only if this creature attacked this turn and only once each turn.)

## Send to Sleep
{1}{U} — Instant — common
Tap up to two target creatures.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, those creatures don't untap during their controllers' next untap steps.

## Karai's Technique
{1}{W}{B} — Sorcery — uncommon
Sneak {W}{B} (You may cast this spell for {W}{B} if you also return an unblocked attacker you control to hand during the declare blockers step.)
Choose one or both —
• Target creature gets +3/+3 until end of turn.
• Target creature gets -3/-3 until end of turn.

## Aggressive Biomancy
{X}{X}{G}{U} — Sorcery — rare
Create X tokens that are copies of target creature you control, except they have "When this token enters, it fights up to one target creature you don't control."

## Frenzied Devils
{4}{R} — Creature — Devil — 3/3 — uncommon
Haste
Whenever you cast a noncreature spell, this creature gets +2/+2 until end of turn.

## Capricious Hellraiser
{3}{R}{R}{R} — Creature — Phyrexian Dragon — 4/4 — mythic
This spell costs {3} less to cast if you have nine or more cards in your graveyard.
Flying
When this creature enters, exile three cards at random from your graveyard. Choose a noncreature, nonland card from among them and copy it. You may cast the copy without paying its mana cost.

## Chakra Meditation
{2}{U} — Enchantment — rare
When this enchantment enters, return up to one target instant or sorcery card from your graveyard to your hand.
Whenever you cast an instant or sorcery spell, draw a card. Then discard a card unless there are three or more Lesson cards in your graveyard.

## Evolutionary Leap
{1}{G} — Enchantment — rare
{G}, Sacrifice a creature: Reveal cards from the top of your library until you reveal a creature card. Put that card into your hand and the rest on the bottom of your library in a random order.

## Rise from the Nether
{6}{R} — Sorcery — Arcane — uncommon
Create a 3/1 black Mindless-One creature token for each noncreature, nonland card in your graveyard.

## Emberheart Challenger
{1}{R} — Creature — Mouse Warrior — 2/2 — rare
Haste
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, exile the top card of your library. Until end of turn, you may play that card.

## Namor, Atlantean King
{1}{W}{U} — Legendary Creature — Mutant Merfolk Noble — 2/2 — rare
Flying
Whenever you cast a noncreature spell, create a 1/1 blue Merfolk creature token.
Whenever Namor attacks a player who has more life than you, other creatures you control attacking that player get +2/+0 until end of turn.

## Sword of Wealth and Power
{3} — Artifact — Equipment — mythic
Equipped creature gets +2/+2 and has protection from instants and from sorceries.
Whenever equipped creature deals combat damage to a player, create a Treasure token. When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.
Equip {2}

## Deathgreeter
{B} — Creature — Human Shaman — 1/1 — common
Whenever another creature dies, you may gain 1 life.

## Zulaport Cutthroat
{1}{B} — Creature — Human Rogue Ally — 1/1 — uncommon
Whenever this creature or another creature you control dies, each opponent loses 1 life and you gain 1 life.

## Rockslide Elemental
{2}{R} — Creature — Elemental — 1/1 — uncommon
First strike
Whenever another creature dies, you may put a +1/+1 counter on this creature.

## Skywise Teachings
{3}{U} — Enchantment — uncommon
Whenever you cast a noncreature spell, you may pay {1}{U}. If you do, create a 2/2 blue Djinn Monk creature token with flying.

## Scurry Oak
{2}{G} — Creature — Treefolk — 1/2 — uncommon
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
Whenever one or more +1/+1 counters are put on this creature, you may create a 1/1 green Squirrel creature token.

## Scolding Administrator
{W}{B} — Creature — Dwarf Cleric — 2/2 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, put a +1/+1 counter on this creature.
When this creature dies, if it had counters on it, put those counters on up to one target creature.

## Bankrupt in Blood
{1}{B} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice two creatures.
Draw three cards.

## Lifecrafter's Gift
{3}{G} — Instant — common
Put a +1/+1 counter on target creature, then put a +1/+1 counter on each creature you control with a +1/+1 counter on it.

## Incinerator of the Guilty
{4}{R}{R} — Creature — Dragon — 6/6 — mythic
Flying, trample
Whenever this creature deals combat damage to a player, you may collect evidence X. When you do, this creature deals X damage to each creature and planeswalker that player controls. (To collect evidence X, exile cards with total mana value X or greater from your graveyard.)

## Dramatist's Puppet
{4} — Artifact Creature — Construct — 2/4 — common
When this creature enters, for each kind of counter on target permanent, put another counter of that kind on it or remove one from it.

## Necrosquito
{3}{B} — Creature — Phyrexian Insect — 0/0 — uncommon
Flying
This creature enters with two oil counters on it.
This creature gets +1/+1 for each oil counter on it.
Whenever another creature or artifact you control is put into a graveyard from the battlefield, put an oil counter on this creature.

## Return the Favor
{R}{R} — Instant — uncommon
Spree (Choose one or more additional costs.)
+ {1} — Copy target instant spell, sorcery spell, activated ability, or triggered ability. You may choose new targets for the copy.
+ {1} — Change the target of target spell or ability with a single target.

## Kinetic Augur
{3}{R} — Creature — Human Shaman — */4 — uncommon
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
Kinetic Augur's power is equal to the number of instant and sorcery cards in your graveyard.
When this creature enters, discard up to two cards, then draw that many cards.

## Scavenger's Talent
{B} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
Whenever one or more creatures you control die, create a Food token. This ability triggers only once each turn.
{1}{B}: Level 2
Whenever you sacrifice a permanent, target player mills two cards.
{2}{B}: Level 3
At the beginning of your end step, you may sacrifice three other nonland permanents. If you do, return a creature card from your graveyard to the battlefield with a finality counter on it.

## Phantom Train
{3}{B} — Artifact — Vehicle — 4/4 — uncommon
Trample
Sacrifice another artifact or creature: Put a +1/+1 counter on this Vehicle. It becomes a Spirit artifact creature in addition to its other types until end of turn.

## Satoru, the Infiltrator
{U}{B} — Legendary Creature — Human Ninja Rogue — 2/3 — rare
Menace
Whenever Satoru and/or one or more other nontoken creatures you control enter, if none of them were cast or no mana was spent to cast them, draw a card.

## Mistbind Clique
{3}{U} — Creature — Faerie Wizard — 4/4 — rare
Flash
Flying
Champion a Faerie (When this enters, sacrifice it unless you exile another Faerie you control. When this leaves the battlefield, that card returns to the battlefield.)
When a Faerie is championed with this creature, tap all lands target player controls.

## The Fantasticar
{3} — Legendary Artifact — Vehicle — 4/4 — rare
Flying
Whenever you cast a noncreature spell, you may have The Fantasticar become an artifact creature until end of turn.
Whenever you cast your fourth noncreature spell each turn, you may sacrifice The Fantasticar. If you do, create four 4/4 colorless Construct artifact creature tokens with flying and haste.

## Wardens of the Cycle
{1}{B}{G}{G} — Creature — Elf Warlock — 3/4 — uncommon
Morbid — At the beginning of your end step, if a creature died this turn, choose one —
• You gain 2 life.
• You draw a card and you lose 1 life.

## Molder Beast
{4}{G} — Creature — Beast — 5/3 — common
Trample
Whenever an artifact is put into a graveyard from the battlefield, this creature gets +2/+0 until end of turn.

## The Thirteenth Doctor
{1}{G}{U} — Legendary Creature — Time Lord Doctor — 2/2 — mythic
Paradox — Whenever you cast a spell from anywhere other than your hand, put a +1/+1 counter on target creature.
Team TARDIS — At the beginning of your end step, untap each creature you control with a counter on it.

## Invasion Submersible
{2}{U} — Artifact — Vehicle — 0/0 — uncommon
When this Vehicle enters, return up to one other target nonland permanent to its owner's hand.
Exhaust — Waterbend {3}: This Vehicle becomes an artifact creature. Put three +1/+1 counters on it. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}. Activate each exhaust ability only once.)

## Mage Duel
{2}{G} — Sorcery — common
This spell costs {2} less to cast if you've cast another instant or sorcery spell this turn.
Target creature you control gets +1/+2 until end of turn. Then it fights target creature you don't control. (Each deals damage equal to its power to the other.)

## Vengeful Devil
{1}{R} — Creature — Devil — 1/1 — uncommon
Haste
Morbid — {T}: This creature deals 1 damage to any target. Activate only if a creature died this turn.

## Rite of the Dragoncaller
{4}{R}{R} — Enchantment — mythic
Whenever you cast an instant or sorcery spell, create a 5/5 red Dragon creature token with flying.

## Evidence Examiner
{G}{U} — Creature — Merfolk Detective — 2/2 — uncommon
At the beginning of combat on your turn, you may collect evidence 4. (Exile cards with total mana value 4 or greater from your graveyard.)
Whenever you collect evidence, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Stir Up Trouble
{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice an artifact or creature or pay {4}.
Destroy target creature.

## Eshki Dragonclaw
{1}{G}{U}{R} — Legendary Creature — Human Warrior — 4/4 — rare
Vigilance, trample, ward {1}
At the beginning of combat on your turn, if you've cast both a creature spell and a noncreature spell this turn, draw a card and put two +1/+1 counters on Eshki Dragonclaw.

## Triton Wavebreaker
{U} — Enchantment Creature — Merfolk Wizard — 1/1 — uncommon
Bestow {1}{U} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
As long as this permanent is a creature, it has prowess. (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Enchanted creature gets +1/+1 and has prowess.

## Spontaneous Combustion
{1}{B}{R} — Instant — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Spontaneous Combustion deals 3 damage to each creature.

## Mistbreath Elder
{G} — Creature — Frog Warrior — 2/2 — rare
At the beginning of your upkeep, return another creature you control to its owner's hand. If you do, put a +1/+1 counter on this creature. Otherwise, you may return this creature to its owner's hand.
