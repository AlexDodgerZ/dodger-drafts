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

## Torrential Gearhulk
{4}{U}{U} — Artifact Creature — Construct — 5/6 — rare
Flash
When this creature enters, you may cast target instant card from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

## Perilous Forays
{3}{G}{G} — Enchantment — uncommon
{1}, Sacrifice a creature: Search your library for a land card with a basic land type, put it onto the battlefield tapped, then shuffle.

## Flamehold Grappler
{U}{R}{W} — Creature — Human Monk — 3/3 — rare
First strike
When this creature enters, copy the next spell you cast this turn when you cast it. You may choose new targets for the copy. (A copy of a permanent spell becomes a token.)

## Jill, Shiva's Dominant // Shiva, Warden of Ice
{2}{U} — Legendary Creature — Human Noble Warrior // Legendary Enchantment Creature — Saga Elemental — 2/2 — rare
When Jill enters, return up to one other target nonland permanent to its owner's hand.
{3}{U}{U}, {T}: Exile Jill, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery. // (As this Saga enters and after your draw step, add a lore counter.)
I, II — Mesmerize — Target creature can't be blocked this turn.
III — Cold Snap — Tap all lands your opponents control. Exile Shiva, then return it to the battlefield (front face up).

## Kor Skyfisher
{1}{W} — Creature — Kor Soldier — 2/3 — common
Flying
When this creature enters, return a permanent you control to its owner's hand.

## Ulvenwald Mysteries
{2}{G} — Enchantment — uncommon
Whenever a nontoken creature you control dies, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Whenever you sacrifice a Clue, create a 1/1 white Human Soldier creature token.

## Colonel Autumn
{1}{W}{B} — Legendary Creature — Human Soldier — 2/3 — rare
Lifelink
Exploit (When this creature enters, you may sacrifice a creature.)
Other legendary creatures you control have exploit.
Whenever a creature you control exploits a creature, put a +1/+1 counter on each creature you control.

## Chainflinger
{3}{R} — Creature — Beast — 2/2 — common
{1}{R}, {T}: This creature deals 1 damage to any target.
Threshold — {2}{R}, {T}: This creature deals 2 damage to any target. Activate only if there are seven or more cards in your graveyard.

## Edgar, Ancient Bloodlord
{W}{B} — Legendary Creature — Vampire Noble — 2/3 — uncommon
Whenever another creature or planeswalker you control dies, you gain 1 life.
{2}, Sacrifice another creature or planeswalker: Put a +1/+1 counter on Edgar. He gains menace until end of turn. (He can't be blocked except by two or more creatures.)

## Warlock Class
{B} — Enchantment — Class — uncommon
(Gain the next level as a sorcery to add its ability.)
At the beginning of your end step, if a creature died this turn, each opponent loses 1 life.
{1}{B}: Level 2
When this Class becomes level 2, look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
{6}{B}: Level 3
At the beginning of your end step, each opponent loses life equal to the life they lost this turn. (Damage causes loss of life.)

## Nymris, Oona's Trickster
{3}{U}{B} — Legendary Creature — Faerie Knight — 1/6 — rare
Flash
Flying
Whenever you cast your first spell during each opponent's turn, look at the top two cards of your library. Put one of those cards into your hand and the other into your graveyard.

## Extravagant Replication
{4}{U}{U} — Enchantment — rare
At the beginning of your upkeep, create a token that's a copy of another target nonland permanent you control.

## Glacierwood Siege
{1}{G}{U} — Enchantment — rare
As this enchantment enters, choose Temur or Sultai.
• Temur — Whenever you cast an instant or sorcery spell, target player mills four cards.
• Sultai — You may play lands from your graveyard.

## Overcharged Amalgam
{2}{U}{U} — Creature — Zombie Horror — 3/3 — rare
Flash
Flying
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, counter target spell, activated ability, or triggered ability.

## Vorel of the Hull Clade
{1}{G}{U} — Legendary Creature — Human Merfolk — 1/4 — rare
{G}{U}, {T}: Double the number of each kind of counter on target artifact, creature, or land.

## Mists of Lórien
{2}{U} — Sorcery — rare
Replicate {U} (When you cast this spell, copy it for each time you paid its replicate cost. You may choose new targets for the copies.)
Return target nonland permanent and each other nonland permanent with the same mana value as that permanent to their owners' hands.

## Plunge into Darkness
{1}{B} — Instant — rare
Choose one —
• Sacrifice any number of creatures. You gain 3 life for each creature sacrificed this way.
• Pay any amount of life, then look at that many cards from the top of your library. Put one of those cards into your hand and exile the rest.
Entwine {B} (Choose both if you pay the entwine cost.)

## Ravenous Cosmozoan
{5}{R} — Creature — Fish — 3/3 — uncommon
This spell costs {1} less to cast for each noncreature, nonland card in your graveyard.
Flying, haste

## Invasion of Regatha // Disciples of the Inferno
{2}{R} — Battle — Siege // Creature — Human Monk — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, it deals 4 damage to another target battle or opponent and 1 damage to up to one target creature. // Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
If a noncreature source you control would deal damage to a creature, battle, or opponent, it deals that much damage plus 2 instead.

## Epic Experiment
{X}{U}{R} — Sorcery — mythic
Exile the top X cards of your library. You may cast instant and sorcery spells with mana value X or less from among them without paying their mana costs. Then put all cards exiled this way that weren't cast into your graveyard.

## Urbis Protector
{4}{W}{W} — Creature — Human Cleric — 1/1 — uncommon
When this creature enters, create a 4/4 white Angel creature token with flying.

## Mister Fantastic
{2}{U} — Legendary Creature — Human Scientist Hero — 2/4 — mythic
Reach, vigilance
At the beginning of combat on your turn, if you've cast a noncreature spell this turn, draw a card.
{R}{G}{W}{U}, {T}: Copy target triggered ability you control twice. You may choose new targets for the copies.

## Indoctrination Attendant
{3}{W} — Creature — Phyrexian Cleric — 3/4 — common
Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
When this creature enters, you may return another permanent you control to its owner's hand. If you do, create a 1/1 colorless Phyrexian Mite artifact creature token with toxic 1 and "This token can't block."

## Dreg Recycler
{1}{B} — Creature — Phyrexian Beast — 2/2 — common
{T}, Sacrifice an artifact or creature: Each opponent loses 1 life and you gain 1 life.

## Voldaren Pariah // Abolisher of Bloodlines
{3}{B}{B} — Creature — Vampire Horror // Creature — Eldrazi Vampire — 3/3 — rare
Flying
Sacrifice three other creatures: Transform this creature.
Madness {B}{B}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.) // Flying
When this creature transforms into Abolisher of Bloodlines, target opponent sacrifices three creatures of their choice.

## Blizzard Strix
{4}{U} — Snow Creature — Bird — 3/2 — uncommon
Flash
Flying
When this creature enters, if you control another snow permanent, exile target permanent other than this creature. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Intimidation Campaign
{1}{U}{B} — Enchantment — uncommon
When this enchantment enters, each opponent loses 1 life, you gain 1 life, and you draw a card.
Whenever you commit a crime, you may return this enchantment to its owner's hand. (It returns only from the battlefield. Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## Hunting Pack
{5}{G}{G} — Instant — uncommon
Create a 4/4 green Beast creature token.
Storm (When you cast this spell, copy it for each spell cast before it this turn.)

## Flash Photography
{2}{U}{U} — Sorcery — rare
You may cast this spell as though it had flash if it targets a permanent you control.
Create a token that's a copy of target permanent.
Flashback {4}{U}{U}

## Decoction Module
{2} — Artifact — uncommon
Whenever a creature you control enters, you get {E} (an energy counter).
{4}, {T}: Return target creature you control to its owner's hand.

## Shortcut to Mushrooms
{1}{G} — Enchantment — uncommon
When this enchantment enters, the Ring tempts you.
At the beginning of your end step, if a permanent you controlled left the battlefield this turn, put a +1/+1 counter on target creature you control.

## Undercity Eliminator
{3}{B}{B} — Creature — Gorgon Assassin — 3/3 — uncommon
When this creature enters, you may sacrifice an artifact or creature. When you do, exile target creature an opponent controls.

## Pillardrop Warden
{3}{R} — Creature — Spirit Dwarf — 1/5 — common
Reach
{2}, {T}, Sacrifice this creature: Return target instant or sorcery card from your graveyard to your hand. Activate only as a sorcery.

## Storm, Force of Nature
{1}{G}{U}{R} — Legendary Creature — Mutant Hero — 3/4 — mythic
Flying, vigilance
Ceaseless Tempest — Whenever Storm deals combat damage to a player, the next instant or sorcery spell you cast this turn has storm. (When you cast it, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

## Archmage Emeritus
{2}{U}{U} — Creature — Human Wizard — 2/2 — rare
Magecraft — Whenever you cast or copy an instant or sorcery spell, draw a card.

## Dragonfly Swarm
{1}{U}{R} — Creature — Dragon Insect — */3 — uncommon
Flying, ward {1} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
This creature's power is equal to the number of noncreature, nonland cards in your graveyard.
When this creature dies, if there's a Lesson card in your graveyard, draw a card.

## Divergent Equation
{X}{X}{U} — Instant — uncommon
Return up to X target instant and/or sorcery cards from your graveyard to your hand.
Exile Divergent Equation.

## Sigil Tracer
{1}{U}{U} — Creature — Merfolk Wizard — 2/2 — rare
{1}{U}, Tap two untapped Wizards you control: Copy target instant or sorcery spell. You may choose new targets for the copy.

## Ghoulish Procession
{1}{B} — Enchantment — uncommon
Whenever one or more nontoken creatures die, create a 2/2 black Zombie creature token with decayed. This ability triggers only once each turn. (A creature with decayed can't block. When it attacks, sacrifice it at end of combat.)

## Storm Sculptor
{3}{U} — Creature — Merfolk Wizard — 3/2 — common
This creature can't be blocked.
When this creature enters, return a creature you control to its owner's hand.

## Repulsor Bots
{4}{U}{U} — Artifact Creature — Robot Hero — 4/4 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.)
When this creature enters, return up to two other target artifacts and/or creatures to their owners' hands.

## Topiary Lecturer
{2}{G} — Creature — Elf Druid — 1/2 — uncommon
Increment (Whenever you cast a spell, if the amount of mana you spent is greater than this creature's power or toughness, put a +1/+1 counter on this creature.)
{T}: Add an amount of {G} equal to this creature's power.

## Case of the Ransacked Lab
{2}{U} — Enchantment — Case — rare
Instant and sorcery spells you cast cost {1} less to cast.
To solve — You've cast four or more instant and sorcery spells this turn. (If unsolved, solve at the beginning of your end step.)
Solved — Whenever you cast an instant or sorcery spell, draw a card.

## Laid to Rest
{3}{G} — Enchantment — uncommon
Whenever a Human you control dies, draw a card.
Whenever a creature you control with a +1/+1 counter on it dies, you gain 2 life.

## River Serpent
{5}{U} — Creature — Serpent — 5/5 — common
This creature can't attack unless there are five or more cards in your graveyard.
Cycling {U} ({U}, Discard this card: Draw a card.)

## New Generation's Technique
{3}{G} — Sorcery — uncommon
Sneak {2}{G} (You may cast this spell for {2}{G} if you also return an unblocked attacker you control to hand during the declare blockers step.)
Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

## Academy Wall
{2}{U} — Creature — Wall — 0/5 — common
Defender
Whenever you cast an instant or sorcery spell, you may draw a card. If you do, discard a card. This ability triggers only once each turn.

## Kiora's Dambreaker
{5}{U} — Creature — Leviathan — 5/6 — common
When this creature enters, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Murder of Crows
{3}{U}{U} — Creature — Bird — 4/4 — uncommon
Flying
Whenever another creature dies, you may draw a card. If you do, discard a card.

## Visage Bandit
{3}{U} — Creature — Shapeshifter Rogue — 2/2 — uncommon
You may have this creature enter as a copy of a creature you control, except it's a Shapeshifter Rogue in addition to its other types.
Plot {2}{U} (You may pay {2}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Benthic Biomancer
{U} — Creature — Merfolk Wizard Mutant — 1/1 — rare
{1}{U}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
Whenever one or more +1/+1 counters are put on this creature, draw a card, then discard a card.

## Curious Homunculus // Voracious Reader
{1}{U} — Creature — Homunculus // Creature — Eldrazi Homunculus — 1/1 — uncommon
{T}: Add {C}. Spend this mana only to cast an instant or sorcery spell.
At the beginning of your upkeep, if there are three or more instant and/or sorcery cards in your graveyard, transform this creature. // Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Instant and sorcery spells you cast cost {1} less to cast.

## Species Specialist
{2}{B}{B} — Creature — Human Warrior — 2/3 — rare
As this creature enters, choose a creature type.
Whenever a creature of the chosen type dies, you may draw a card.

## Dragonsguard Elite
{1}{G} — Creature — Human Druid — 2/2 — rare
Magecraft — Whenever you cast or copy an instant or sorcery spell, put a +1/+1 counter on this creature.
{4}{G}{G}: Double the number of +1/+1 counters on this creature.

## Eerie Interlude
{2}{W} — Instant — rare
Exile any number of target creatures you control. Return those cards to the battlefield under their owner's control at the beginning of the next end step.

## Nimble Mongoose
{G} — Creature — Mongoose — 1/1 — common
Shroud (This creature can't be the target of spells or abilities.)
Threshold — This creature gets +2/+2 as long as there are seven or more cards in your graveyard.

## Garna, Bloodfist of Keld
{1}{B}{R}{R} — Legendary Creature — Human Berserker — 4/3 — uncommon
Whenever another creature you control dies, draw a card if it was attacking. Otherwise, Garna deals 1 damage to each opponent.

## Maulfist Revolutionary
{1}{G}{G} — Creature — Human Warrior — 3/3 — uncommon
Trample
When this creature enters or dies, for each kind of counter on target permanent or player, give that permanent or player another counter of that kind.

## Lutri, the Spellchaser
{1}{U/R}{U/R} — Legendary Creature — Elemental Otter — 3/2 — rare
Companion — Each nonland card in your starting deck has a different name. (If this card is your chosen companion, you may put it into your hand from outside the game for {3} as a sorcery.)
Flash
When Lutri enters, if you cast it, copy target instant or sorcery spell you control. You may choose new targets for the copy.

## Ennis, Debate Moderator
{1}{W} — Legendary Creature — Human Cleric — 1/1 — uncommon
When Ennis enters, exile up to one other target creature you control. Return that card to the battlefield under its owner's control at the beginning of the next end step.
At the beginning of your end step, if one or more cards were put into exile this turn, put a +1/+1 counter on Ennis.

## First Responder
{3}{G} — Creature — Ogre Citizen — 3/3 — rare
Vigilance
At the beginning of your end step, you may return another creature you control to its owner's hand, then put a number of +1/+1 counters equal to that creature's power on this creature.

## Deepglow Skate
{4}{U} — Creature — Fish — 3/3 — rare
When this creature enters, double the number of each kind of counter on any number of target permanents.

## Pain 101
{1}{B} — Instant — common
Until end of turn, target creature gains deathtouch and "When this creature dies, return it to the battlefield tapped under its owner's control."

## Atmosphere Surgeon
{1}{U} — Creature — Phyrexian Wizard — 2/1 — uncommon
Whenever you cast a noncreature spell, put an oil counter on this creature.
Remove an oil counter from this creature: Target creature gains flying until end of turn. Activate only as a sorcery.

## Witherbloom, the Balancer
{6}{B}{G} — Legendary Creature — Elder Dragon — 5/5 — mythic
Affinity for creatures (This spell costs {1} less to cast for each creature you control.)
Flying, deathtouch
Instant and sorcery spells you cast have affinity for creatures.

## Killmonger, Scourge of Wakanda
{2}{B}{G} — Legendary Creature — Human Mercenary Villain — 3/3 — uncommon
When Killmonger enters, you may sacrifice another creature. When you do, destroy target nonland permanent an opponent controls.
As long as there are two or more creature cards in your graveyard, Killmonger gets +2/+1.

## Bone Dragon
{3}{B}{B} — Creature — Dragon Skeleton — 5/4 — mythic
Flying
{3}{B}{B}, Exile seven other cards from your graveyard: Return this card from your graveyard to the battlefield tapped.

## Phyrexian Altar
{3} — Artifact — rare
Sacrifice a creature: Add one mana of any color.

## Doppelgang
{X}{X}{X}{G}{U} — Sorcery — rare
For each of X target permanents, create X tokens that are copies of that permanent.

## Botanical Brawler
{G}{W} — Creature — Elemental Warrior — 0/0 — uncommon
Trample
This creature enters with two +1/+1 counters on it.
Whenever one or more +1/+1 counters are put on another permanent you control, if it's the first time +1/+1 counters have been put on that permanent this turn, put a +1/+1 counter on this creature.

## Scholar of the Ages
{5}{U}{U} — Creature — Human Wizard — 3/3 — uncommon
When this creature enters, return up to two target instant and/or sorcery cards from your graveyard to your hand.

## Chishiro, the Shattered Blade
{2}{R}{G} — Legendary Creature — Snake Samurai — 4/4 — mythic
Whenever an Aura or Equipment you control enters, create a 2/2 red Spirit creature token with menace.
At the beginning of your end step, put a +1/+1 counter on each modified creature you control. (Equipment, Auras you control, and counters are modifications.)

## Spark Reaper
{2}{B} — Creature — Zombie — 2/3 — common
{3}, Sacrifice a creature or planeswalker: You gain 1 life and draw a card.

## Planar Incision
{1}{U} — Instant — common
Exile target artifact or creature, then return it to the battlefield under its owner's control with a +1/+1 counter on it.

## Satya, Aetherflux Genius
{1}{U}{R}{W} — Legendary Creature — Human Artificer — 3/5 — mythic
Menace, haste
Whenever Satya attacks, create a tapped and attacking token that's a copy of up to one other target nontoken creature you control. You get {E}{E} (two energy counters). At the beginning of the next end step, sacrifice that token unless you pay an amount of {E} equal to its mana value.

## Sigardian Paladin
{2}{G}{W} — Creature — Human Knight — 4/4 — uncommon
As long as you've put one or more +1/+1 counters on a creature this turn, this creature has trample and lifelink.
{1}{G}{W}: Target creature you control with a +1/+1 counter on it gains trample and lifelink until end of turn.

## Yahenni, Undying Partisan
{2}{B} — Legendary Creature — Aetherborn Vampire — 2/2 — rare
Haste
Whenever a creature an opponent controls dies, put a +1/+1 counter on Yahenni.
Sacrifice another creature: Yahenni gains indestructible until end of turn.

## Hurkyl, Master Wizard
{1}{U}{U} — Legendary Creature — Human Wizard Advisor — 2/4 — rare
At the beginning of your end step, if you've cast a noncreature spell this turn, reveal the top five cards of your library. For each card type among noncreature spells you've cast this turn, you may put a card of that type from among the revealed cards into your hand. Put the rest on the bottom of your library in a random order.

## Leering Emblem
{2} — Artifact — Equipment — rare
Whenever you cast a spell, equipped creature gets +2/+2 until end of turn.
Equip {2}

## Aven Wind Mage
{2}{U} — Creature — Bird Wizard — 2/2 — common
Flying
Whenever you cast an instant or sorcery spell, this creature gets +1/+1 until end of turn.

## Cleaver Skaab
{3}{U} — Creature — Zombie Horror — 2/4 — rare
{3}, {T}, Sacrifice another Zombie: Create two tokens that are copies of the sacrificed creature.

## Mirrorhall Mimic // Ghastly Mimicry
{3}{U} — Creature — Spirit // Enchantment — Aura — 0/0 — rare
You may have this creature enter as a copy of any creature on the battlefield, except it's a Spirit in addition to its other types.
Disturb {3}{U}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
At the beginning of your upkeep, create a token that's a copy of enchanted creature, except it's a Spirit in addition to its other types.
If Ghastly Mimicry would be put into a graveyard from anywhere, exile it instead.

## Conjurer's Closet
{5} — Artifact — rare
At the beginning of your end step, you may exile target creature you control, then return that card to the battlefield under your control.

## Battlefield Butcher
{2}{B} — Creature — Human Soldier — 1/4 — uncommon
{5}, {T}: Each opponent loses 2 life. This ability costs {1} less to activate for each creature card in your graveyard.

## Prototype Portal
{4} — Artifact — rare
Imprint — When this artifact enters, you may exile an artifact card from your hand.
{X}, {T}: Create a token that's a copy of the exiled card. X is the mana value of that card.

## Storm of Memories
{2}{R}{R}{R} — Sorcery — rare
Storm (When you cast this spell, copy it for each spell cast before it this turn.)
Exile an instant or sorcery card with mana value 3 or less from your graveyard at random. You may cast it without paying its mana cost. If that spell would be put into a graveyard, exile it instead.

## Iroh, Grand Lotus
{3}{G}{U}{R} — Legendary Creature — Human Noble Ally — 5/5 — rare
Firebending 2
During your turn, each non-Lesson instant and sorcery card in your graveyard has flashback. The flashback cost is equal to that card's mana cost. (You may cast a card from your graveyard for its flashback cost. Then exile it.)
During your turn, each Lesson card in your graveyard has flashback {1}.

## Annihilating Glare
{B} — Sorcery — common
As an additional cost to cast this spell, pay {4} or sacrifice an artifact or creature.
Destroy target creature or planeswalker.

## Synod Sanctum
{1} — Artifact — uncommon
{2}, {T}: Exile target permanent you control.
{2}, Sacrifice this artifact: Return all cards exiled with this artifact to the battlefield under your control.

## Sarcophagus, Ship of the Dead
{2}{R} — Legendary Artifact — Spacecraft — 4/4 — uncommon
Other creatures you control get +1/+0.
Whenever a creature dies, if Sarcophagus isn't a creature, put a charge counter on it.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 10+.)
10+ | Flying

## Loathsome Curator
{4}{B} — Creature — Gorgon Wizard — 5/4 — common
Exploit (When this creature enters, you may sacrifice a creature.)
Menace
When this creature exploits a creature, destroy target creature you don't control with mana value 3 or less.

## Valkyrie's Call
{3}{W}{W} — Enchantment — mythic
Whenever a nontoken, non-Angel creature you control dies, return that card to the battlefield under its owner's control with a +1/+1 counter on it. It has flying and is an Angel in addition to its other types.

## Umara Mystic
{1}{U}{R} — Creature — Merfolk Wizard — 1/3 — uncommon
Flying
Whenever you cast an instant, sorcery, or Wizard spell, this creature gets +2/+0 until end of turn.

## Martyr for the Cause
{1}{W} — Creature — Human Soldier — 2/2 — common
When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Pinnacle Monk // Mystic Peak
{3}{R}{R} — Creature — Djinn Monk // Land — 2/2 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, return target instant or sorcery card from your graveyard to your hand. // As this land enters, you may pay 3 life. If you don't, it enters tapped.
{T}: Add {R}.

## Drake Hatcher
{1}{U} — Creature — Human Wizard — 1/3 — rare
Vigilance, prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever this creature deals combat damage to a player, put that many incubation counters on it.
Remove three incubation counters from this creature: Create a 2/2 blue Drake creature token with flying.

## Transporter Malfunction
{1}{R} — Sorcery — uncommon
Transporter Malfunction deals 3 damage to any target.
Beam me up {3}{R}{R}{R} (You may cast this card from your graveyard for {3}{R}{R}{R} if you also return a creature you control to its owner's hand. Then exile this spell.)

## Prime Speaker Vannifar
{2}{G}{U} — Legendary Creature — Elf Ooze Wizard — 2/4 — mythic
{T}, Sacrifice another creature: Search your library for a creature card with mana value equal to 1 plus the sacrificed creature's mana value, put that card onto the battlefield, then shuffle. Activate only as a sorcery.

## Erebor Flamesmith
{1}{R} — Creature — Dwarf Artificer — 2/1 — common
Whenever you cast an instant or sorcery spell, this creature deals 1 damage to each opponent.

## Phantasmal Image
{1}{U} — Creature — Illusion — 0/0 — rare
You may have this creature enter as a copy of any creature on the battlefield, except it's an Illusion in addition to its other types and it has "When this creature becomes the target of a spell or ability, sacrifice it."

## Jugan Defends the Temple // Remnant of the Rising Star
{2}{G} — Enchantment — Saga // Enchantment Creature — Dragon Spirit — mythic
(As this Saga enters and after your draw step, add a lore counter.)
I — Create a 1/1 green Human Monk creature token with "{T}: Add {G}."
II — Put a +1/+1 counter on each of up to two target creatures.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Flying
Whenever another creature you control enters, you may pay {X}. When you do, put X +1/+1 counters on that creature.
As long as you control five or more modified creatures, this creature gets +5/+5 and has trample. (Equipment, Auras you control, and counters are modifications.)

## Baboon Spirit
{2}{U} — Creature — Monkey Spirit — 2/4 — rare
Whenever another nontoken Spirit you control enters, create a 1/1 colorless Spirit creature token with "This token can't block or be blocked by non-Spirit creatures."
{3}{U}: Exile another target creature you control. Return it to the battlefield under its owner's control at the beginning of the next end step.

## Rescuer Sphinx
{2}{U}{U} — Creature — Sphinx — 3/2 — uncommon
Flying
As this creature enters, you may return a nonland permanent you control to its owner's hand. If you do, this creature enters with a +1/+1 counter on it.

## Barrensteppe Siege
{2}{W}{B} — Enchantment — rare
As this enchantment enters, choose Abzan or Mardu.
• Abzan — At the beginning of your end step, put a +1/+1 counter on each creature you control.
• Mardu — At the beginning of your end step, if a creature died under your control this turn, each opponent sacrifices a creature of their choice.

## Emeritus of Conflict // Lightning Bolt
{1}{R} // {R} — Creature — Human Wizard // Instant — 2/2 — mythic
First strike
Whenever you cast your third spell each turn, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Lightning Bolt deals 3 damage to any target.

## The Immortal Weapons
{4}{R} — Legendary Creature — Human Warrior Hero — 4/4 — rare
When The Immortal Weapons enter, return target instant or sorcery card from your graveyard to your hand.
Whenever you cast a noncreature spell, target creature gets +2/+0 and gains menace until end of turn. (It can't be blocked except by two or more creatures.)

## Culling the Weak
{B} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Add {B}{B}{B}{B}.

## Open the Graves
{3}{B}{B} — Enchantment — rare
Whenever a nontoken creature you control dies, create a 2/2 black Zombie creature token.

## Diabolic Intent
{1}{B} — Sorcery — rare
As an additional cost to cast this spell, sacrifice a creature.
Search your library for a card, put that card into your hand, then shuffle.

## Krile Baldesion
{W}{U} — Legendary Creature — Dwarf Wizard — 2/1 — rare
Lifelink
Trace Aether — Whenever you cast a noncreature spell, you may return target creature card with mana value equal to that spell's mana value from your graveyard to your hand. Do this only once each turn.

## Footsteps of the Goryo
{2}{B} — Sorcery — Arcane — uncommon
Return target creature card from your graveyard to the battlefield. Sacrifice that creature at the beginning of the next end step.

## Sporoloth Ancient
{3}{G}{G} — Creature — Fungus — 4/4 — common
At the beginning of your upkeep, put a spore counter on this creature.
Creatures you control have "Remove two spore counters from this creature: Create a 1/1 green Saproling creature token."

## Prescient Chimera
{3}{U}{U} — Creature — Chimera — 3/4 — common
Flying
Whenever you cast an instant or sorcery spell, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Bloodwater Entity
{1}{U}{R} — Creature — Elemental — 2/2 — common
Flying
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, you may put target instant or sorcery card from your graveyard on top of your library.

## Dreamtide Whale
{2}{U} — Creature — Whale — 7/5 — rare
Vanishing 2 (This creature enters with two time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
Whenever a player casts their second spell each turn, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Specimen Freighter
{5}{U} — Artifact — Spacecraft — 4/7 — uncommon
When this Spacecraft enters, return up to two target non-Spacecraft creatures to their owners' hands.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 9+.)
9+ | Flying
Whenever this Spacecraft attacks, defending player mills four cards.

## Ichor Shade
{2}{B} — Creature — Phyrexian Shade — 2/3 — common
At the beginning of your end step, if an artifact or creature was put into a graveyard from the battlefield this turn, put a +1/+1 counter on this creature.

## Temporal Trespass
{8}{U}{U}{U} — Sorcery — mythic
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Take an extra turn after this one. Exile Temporal Trespass.

## Magnus the Red
{3}{U}{R} — Legendary Creature — Demon Primarch — 4/5 — rare
Flying
Unearthly Power — Instant and sorcery spells you cast cost {1} less to cast for each creature token you control.
Blade of Magnus — Whenever Magnus the Red deals combat damage to a player, create a 3/3 red Spawn creature token.

## Kindlespark Duo
{2}{R} — Creature — Lizard Otter — 1/3 — common
{T}: This creature deals 1 damage to target opponent.
Whenever you cast a noncreature spell, untap this creature.

## Felhide Spiritbinder
{3}{R} — Creature — Minotaur Shaman — 3/4 — rare
Inspired — Whenever this creature becomes untapped, you may pay {1}{R}. If you do, create a token that's a copy of another target creature, except it's an enchantment in addition to its other types. It gains haste. Exile it at the beginning of the next end step.

## Cavern Harpy
{U}{B} — Creature — Harpy Beast — 2/1 — common
Flying
When this creature enters, return a blue or black creature you control to its owner's hand.
Pay 1 life: Return this creature to its owner's hand.

## Sandbender Scavengers
{W}{B} — Creature — Human Rogue — 1/1 — rare
Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.
When this creature dies, you may exile it. When you do, return target creature card with mana value less than or equal to this creature's power from your graveyard to the battlefield.

## Ichormoon Gauntlet
{2}{U} — Artifact — mythic
Planeswalkers you control have "[0]: Proliferate" and "[−12]: Take an extra turn after this one."
Whenever you cast a noncreature spell, choose a counter on target permanent. Put an additional counter of that kind on that permanent.

## Magus of the Mind
{4}{U}{U} — Creature — Human Wizard — 4/5 — rare
{U}, {T}, Sacrifice this creature: Shuffle your library, then exile the top X cards, where X is one plus the number of spells cast this turn. Until end of turn, you may play lands and cast spells from among cards exiled this way without paying their mana costs.

## Slickshot Show-Off
{1}{R} — Creature — Bird Wizard — 1/2 — rare
Flying, haste
Whenever you cast a noncreature spell, this creature gets +2/+0 until end of turn.
Plot {1}{R} (You may pay {1}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Plagued Rusalka
{B} — Creature — Spirit — 1/1 — common
{B}, Sacrifice a creature: Target creature gets -1/-1 until end of turn.

## Gift of Immortality
{2}{W} — Enchantment — Aura — rare
Enchant creature
When enchanted creature dies, return that card to the battlefield under its owner's control. Return this card to the battlefield attached to that creature at the beginning of the next end step.

## Fledgling Dragon
{2}{R}{R} — Creature — Dragon — 2/2 — uncommon
Flying
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +3/+3 and has "{R}: This creature gets +1/+0 until end of turn."

## Sepulcher Ghoul
{1}{B} — Creature — Zombie — 2/1 — common
Sacrifice another creature: This creature gets +2/+2 until end of turn. Activate only once each turn.

## Time Wipe
{2}{W}{W}{U} — Sorcery — rare
Return a creature you control to its owner's hand, then destroy all creatures.

## Soulherder
{1}{W}{U} — Creature — Spirit — 1/1 — uncommon
Whenever a creature is exiled from the battlefield, put a +1/+1 counter on this creature.
At the beginning of your end step, you may exile another target creature you control, then return that card to the battlefield under its owner's control.

## Spymaster's Vault
(no cost) — Land — rare
This land enters tapped unless you control a Swamp.
{T}: Add {B}.
{B}, {T}: Target creature you control connives X, where X is the number of creatures that died this turn. (Draw X cards, then discard X cards. Put a +1/+1 counter on that creature for each nonland card discarded this way.)

## Barter in Blood
{2}{B}{B} — Sorcery — uncommon
Each player sacrifices two creatures of their choice.

## Dour Port-Mage
{1}{U} — Creature — Frog Wizard — 1/3 — rare
Whenever one or more other creatures you control leave the battlefield without dying, draw a card.
{1}{U}, {T}: Return another target creature you control to its owner's hand.

## Lolth, Spider Queen
{3}{B}{B} — Legendary Planeswalker — Lolth — mythic
Whenever a creature you control dies, put a loyalty counter on Lolth.
0: You draw a card and you lose 1 life.
−3: Create two 2/1 black Spider creature tokens with reach and menace.
−8: You get an emblem with "Whenever an opponent is dealt combat damage by one or more creatures you control, if that player lost less than 8 life this turn, they lose life equal to the difference."

## General Chang, Cold Warrior
{B} — Legendary Creature — Klingon Warrior Officer — 1/2 — rare
{1}, Sacrifice a creature: Put a +1/+1 counter on each Klingon you control.

## Vadrok, Apex of Thunder
{U}{R}{W} — Legendary Creature — Elemental Dinosaur Cat — 3/3 — mythic
Mutate {1}{W/U}{R}{R} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Flying, first strike
Whenever this creature mutates, you may cast target noncreature card with mana value 3 or less from your graveyard without paying its mana cost.

## Temperamental Oozewagg
{3}{G} — Creature — Ooze Brushwagg — 4/4 — common
{2}{G}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)
Modified creatures you control have trample. (Equipment, Auras you control, and counters are modifications.)

## Tolls of War
{W}{B} — Enchantment — uncommon
When this enchantment enters, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Whenever you sacrifice a permanent during your turn, create a 1/1 white Ally creature token. This ability triggers only once each turn.

## Ayara, First of Locthwain
{B}{B}{B} — Legendary Creature — Elf Noble — 2/3 — rare
Whenever Ayara or another black creature you control enters, each opponent loses 1 life and you gain 1 life.
{T}, Sacrifice another black creature: Draw a card.

## Molten-Core Maestro
{1}{R} — Creature — Goblin Bard — 2/2 — rare
Menace
Opus — Whenever you cast an instant or sorcery spell, put a +1/+1 counter on this creature. If five or more mana was spent to cast that spell, add an amount of {R} equal to this creature's power.

## Essence Reliquary
{2}{W} — Artifact — uncommon
{T}: Return another target permanent you control and all Auras you control attached to it to their owner's hand. Activate only during your turn.

## Vengeance Mission
{2}{B} — Enchantment — uncommon
Whenever a creature dies, put a quest counter on this enchantment. Target opponent loses 1 life. That player loses 2 life instead if there are seven or more quest counters on this enchantment.

## Ominous Harvest
{2}{B} — Sorcery — rare
Gravestorm (When you cast this spell, copy it for each permanent put into a graveyard from the battlefield this turn.)
Target player draws a card and loses 1 life.

## Ripples of Potential
{1}{U} — Instant — rare
Proliferate, then choose any number of permanents you control that had a counter put on them this way. Those permanents phase out. (To proliferate, choose any number of permanents and/or players, then give each another counter of each kind already there. Treat phased-out permanents and anything attached to them as though they don't exist until their controller's next turn.)

## Malevolent Noble
{1}{B} — Creature — Human Noble — 2/2 — common
{2}, Sacrifice an artifact or another creature: Put a +1/+1 counter on this creature.

## Loyal Gryff
{2}{W} — Creature — Hippogriff — 2/2 — uncommon
Flash
Flying
When this creature enters, you may return another creature you control to its owner's hand.

## Chaos Shrine's Black Crystal
{3}{B} — Legendary Artifact — rare
Whenever a nontoken creature you control dies, exile it.
At the beginning of your upkeep, you may put a creature card exiled with Chaos Shrine's Black Crystal onto the battlefield under your control with a finality counter on it.

## Immortus, Master of Eternity
{2}{U}{U} — Legendary Creature — Human Hero Villain — 2/2 — mythic
{T}: Add {U} for each card you've drawn this turn. Spend this mana only to cast noncreature spells.
Power-up — {5}{U}{U}: Each player shuffles their hand and graveyard into their library, then draws seven cards. Put a +1/+1 counter on Immortus. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

## Final Flourish
{1}{B} — Instant — common
Kicker—Sacrifice an artifact or creature. (You may sacrifice an artifact or creature in addition to any other costs as you cast this spell.)
Target creature gets -2/-2 until end of turn. If this spell was kicked, that creature gets -6/-6 until end of turn instead.

## Estrid's Invocation
{2}{U} — Enchantment — rare
You may have this enchantment enter as a copy of an enchantment you control, except it has "At the beginning of your upkeep, you may exile this enchantment. If you do, return it to the battlefield under its owner's control."

## Biblioplex Kraken
{4}{U} — Creature — Kraken — 4/5 — uncommon
When this creature enters, scry 3. (Look at the top three cards of your library, then put any number of them on the bottom and the rest on top in any order.)
Whenever this creature attacks, you may return another creature you control to its owner's hand. If you do, this creature can't be blocked this turn.

## Dreadmalkin
{B} — Creature — Zombie Cat — 1/1 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
{2}{B}, Sacrifice another creature or planeswalker: Put two +1/+1 counters on this creature.

## Erayo, Soratami Ascendant // Erayo's Essence
{1}{U} — Legendary Creature — Moonfolk Monk // Legendary Enchantment — 1/1 — rare
Flying
Whenever the fourth spell of a turn is cast, flip Erayo. // Whenever an opponent casts their first spell each turn, counter that spell.

## Lethal Throwdown
{B} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice a creature or sacrifice a modified creature. (Equipment, Auras you control, and counters are modifications.)
Destroy target creature or planeswalker. If the modified creature was sacrificed, draw a card.

## Blood Divination
{3}{B} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Draw three cards.

## Don & Leo, Problem Solvers
{3}{W/U}{W/U} — Legendary Creature — Mutant Ninja Turtle — 4/6 — rare
Vigilance
At the beginning of your end step, exile up to one target artifact you control and up to one target creature you control. Then return them to the battlefield under their owners' control.

## Starfleet Spanner Jockey
{1}{U} — Creature — Human Artificer — 3/3 — common
Defender
As long as you've cast a noncreature spell this turn, this creature can attack as though it didn't have defender.

## Medusa, Inhuman Queen
{2}{G} — Legendary Creature — Inhuman Noble Hero — 2/2 — rare
Reach, vigilance
Whenever a player casts a noncreature spell, put a +1/+1 counter on Medusa.

## Those Old Scientists
{2}{U} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw
step, add a lore counter. Sacrifice after III.)
I — Draw two cards, then discard two cards.
II — Return up to one target artifact, instant, or sorcery card from your graveyard to your hand.
III — Choose up to two target cards in graveyards. The owners of those cards shuffle them into their libraries.

## Shadow Urchin
{2}{B/R} — Creature — Ouphe — 3/4 — rare
Whenever this creature attacks, blight 1. (Put a -1/-1 counter on a creature you control.)
Whenever a creature you control with one or more counters on it dies, exile that many cards from the top of your library. Until your next end step, you may play those cards.

## Bloom Hulk
{3}{G} — Creature — Plant Elemental — 4/4 — common
When this creature enters, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Warfire Javelineer
{3}{R} — Creature — Minotaur Warrior — 2/3 — uncommon
When this creature enters, it deals X damage to target creature an opponent controls, where X is the number of instant and sorcery cards in your graveyard.

## Kirol, Attentive First-Year
{1}{R/W}{R/W} — Legendary Creature — Vampire Cleric — 3/3 — rare
Tap two untapped creatures you control: Copy target triggered ability you control. You may choose new targets for the copy. Activate only once each turn.

## Nezumi Bone-Reader
{1}{B} — Creature — Rat Shaman — 1/1 — uncommon
{B}, Sacrifice a creature: Target player discards a card. Activate only as a sorcery.

## Eject the Warp Core
{1}{B} — Instant — common
Kicker—Sacrifice an artifact or creature. (You may sacrifice an artifact or creature in addition to any other costs as you cast this spell.)
Target creature gets -2/-2 until end of turn. If this spell was kicked, that creature gets -6/-6 until end of turn instead.

## Leave // Chance
{1}{W} // {3}{R} — Instant // Sorcery — rare
Return any number of target permanents you own to your hand. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Discard any number of cards, then draw that many cards.

## Sentinel of the Pearl Trident
{4}{U} — Creature — Merfolk Soldier — 3/3 — uncommon
Flash
When this creature enters, you may exile target historic permanent you control. If you do, return that card to the battlefield under its owner's control at the beginning of the next end step. (Artifacts, legendaries, and Sagas are historic.)

## Namazu Trader
{3}{B} — Creature — Fish Citizen — 3/4 — common
When this creature enters, you lose 1 life and create a Treasure token.
Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Coastal Wizard
{2}{U}{U} — Creature — Human Wizard — 1/1 — rare
{T}: Return this creature and another target creature to their owners' hands. Activate only during your turn, before attackers are declared.

## Salvage Scuttler
{4}{U} — Creature — Crab — 4/4 — uncommon
Whenever this creature attacks, return an artifact you control to its owner's hand.

## Peel from Reality
{1}{U} — Instant — common
Return target creature you control and target creature you don't control to their owners' hands.

## Saheeli, Radiant Creator
{1}{G}{U}{R} — Legendary Creature — Human Artificer — 4/4 — mythic
Whenever you cast an Artificer or artifact spell, you get {E} (an energy counter).
At the beginning of combat on your turn, you may pay {E}{E}{E}. When you do, create a token that's a copy of target permanent you control, except it's a 5/5 artifact creature in addition to its other types and has haste. Sacrifice it at the beginning of the next end step.

## Jin-Gitaxias, Progress Tyrant
{5}{U}{U} — Legendary Creature — Phyrexian Praetor — 5/5 — mythic
Whenever you cast an artifact, instant, or sorcery spell, copy that spell. You may choose new targets for the copy. This ability triggers only once each turn. (A copy of a permanent spell becomes a token.)
Whenever an opponent casts an artifact, instant, or sorcery spell, counter that spell. This ability triggers only once each turn.

## Fell Stinger
{2}{B} — Creature — Zombie Scorpion — 3/2 — uncommon
Deathtouch
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, target player draws two cards and loses 2 life.

## Chittering Witch
{3}{B} — Creature — Human Warlock — 2/2 — rare
When this creature enters, create a number of 1/1 black Rat creature tokens equal to the number of opponents you have.
{1}{B}, Sacrifice a creature: Target creature gets -2/-2 until end of turn.

## Wild Beastmaster
{2}{G} — Creature — Human Shaman — 1/1 — rare
Whenever this creature attacks, each other creature you control gets +X/+X until end of turn, where X is this creature's power.

## Vexing Radgull
{1}{U} — Creature — Bird Mutant — 1/2 — uncommon
Flying
Whenever this creature deals combat damage to a player, that player gets two rad counters if they don't have any rad counters. Otherwise, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Heroic Sacrifice
{1}{W} — Instant — rare
Choose target creature you control. Until end of turn, all damage that would be dealt to you and creatures you control is dealt to the chosen creature instead (if it's still on the battlefield). When that creature dies this turn, put its counters on up to one target creature you control and draw a card.

## Fleeting Spirit
{1}{W} — Creature — Spirit — 3/1 — uncommon
{W}, Exile three cards from your graveyard: This creature gains first strike until end of turn.
Discard a card: Exile this creature. Return it to the battlefield under its owner's control at the beginning of the next end step.

## Thirsting Roots
{G} — Sorcery — common
Choose one —
• Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
• Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Said // Done
{2}{U} // {3}{U} — Sorcery // Instant — uncommon
Return target instant or sorcery card from your graveyard to your hand. // Tap up to two target creatures. Those creatures don't untap during their controller's next untap step.

## Sloppity Bilepiper
{3}{B} — Creature — Demon — 3/3 — rare
Jolly Gutpipes — {2}, {T}, Sacrifice a creature: The next creature spell you cast this turn has cascade. (When you next cast a creature spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)

## Dual Strike
{R}{R} — Instant — uncommon
When you next cast an instant or sorcery spell with mana value 4 or less this turn, copy that spell. You may choose new targets for the copy.
Foretell {R} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Grim Backwoods
(no cost) — Land — rare
{T}: Add {C}.
{2}{B}{G}, {T}, Sacrifice a creature: Draw a card.

## Surreal Memoir
{3}{R} — Sorcery — uncommon
Return an instant card at random from your graveyard to your hand.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Bandit's Haul
{3} — Artifact — uncommon
Whenever you commit a crime, put a loot counter on this artifact. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)
{T}: Add one mana of any color.
{2}, {T}, Remove two loot counters from this artifact: Draw a card.

## Shambling Cie'th
{2}{B} — Creature — Mutant Horror — 3/3 — uncommon
This creature enters tapped.
Whenever you cast a noncreature spell, you may pay {B}. If you do, return this card from your graveyard to your hand.

## Forger's Foundry
{2}{U} — Artifact — rare
{T}: Add {U}. When you spend this mana to cast an instant or sorcery spell with mana value 3 or less, you may exile that spell instead of putting it into its owner's graveyard as it resolves.
{3}{U}{U}, {T}: You may cast any number of spells from among cards exiled with this artifact without paying their mana costs. Activate only as a sorcery.

## Plaguemaw Beast
{3}{G}{G} — Creature — Phyrexian Beast — 4/3 — uncommon
{T}, Sacrifice a creature: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Expansion Algorithm
{X}{U}{U} — Sorcery — rare
Proliferate X times. (To proliferate, choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Blood Hustler
{1}{B} — Creature — Vampire Rogue — 1/1 — uncommon
Whenever you commit a crime, put a +1/+1 counter on this creature. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)
{3}{B}: Target opponent loses 1 life and you gain 1 life.

## Identity Echo
{2}{R} — Enchantment — rare
{3}{R}: Exile target creature or planeswalker you control. Reveal cards from the top of your library until you reveal a creature or planeswalker card. Put that card onto the battlefield and the rest on the bottom of your library in a random order. Activate only as a sorcery.

## Explorer's Cache
{1}{G} — Artifact — uncommon
This artifact enters with two +1/+1 counters on it.
Whenever a creature you control with a +1/+1 counter on it dies, put a +1/+1 counter on this artifact.
{T}: Move a +1/+1 counter from this artifact onto target creature. Activate only as a sorcery.

## Sengir Connoisseur
{3}{B}{B} — Creature — Vampire — 3/3 — uncommon
Flying
Whenever one or more other creatures die, put a +1/+1 counter on this creature. This ability triggers only once each turn.

## Yue, the Moon Spirit
{3}{U} — Legendary Creature — Spirit Ally — 3/3 — rare
Flying, vigilance
Waterbend {5}, {T}: You may cast a noncreature spell from your hand without paying its mana cost. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

## Stormcatch Mentor
{U}{R} — Creature — Otter Wizard — 1/1 — uncommon
Haste
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Instant and sorcery spells you cast cost {1} less to cast.

## Seize the Storm
{4}{R} — Sorcery — common
Create a red Elemental creature token with trample and "This token's power and toughness are each equal to the number of instant and sorcery cards in your graveyard plus the number of cards with flashback you own in exile."
Flashback {6}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Monk Class
{W}{U} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
The second spell you cast each turn costs {1} less to cast.
{W}{U}: Level 2
When this Class becomes level 2, return up to one target nonland permanent to its owner's hand.
{1}{W}{U}: Level 3
At the beginning of your upkeep, exile the top card of your library. For as long as it remains exiled, it has "You may cast this card from exile as long as you've cast another spell this turn."

## God-Eternal Bontu
{3}{B}{B} — Legendary Creature — Zombie God — 5/6 — mythic
Menace
When God-Eternal Bontu enters, sacrifice any number of other permanents, then draw that many cards.
When God-Eternal Bontu dies or is put into exile from the battlefield, you may put her into her owner's library third from the top.
