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

## Red Mage's Rapier
{1}{R} — Artifact — Equipment — common
Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
Equipped creature has "Whenever you cast a noncreature spell, this creature gets +2/+0 until end of turn" and is a Wizard in addition to its other types.
Equip {3}

## Radstorm
{3}{U} — Instant — rare
Storm (When you cast this spell, copy it for each spell cast before it this turn.)
Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Sharktocrab
{2}{G}{U} — Creature — Shark Octopus Crab — 4/4 — uncommon
{2}{G}{U}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
Whenever one or more +1/+1 counters are put on this creature, tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.

## Dwarven Forge-Chanter
{1}{R} — Creature — Dwarf Wizard — 1/3 — common
Ward—Pay 2 life. (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays 2 life.)
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)

## Gandalf's Sanction
{1}{U}{R} — Sorcery — uncommon
Gandalf's Sanction deals X damage to target creature, where X is the number of instant and sorcery cards in your graveyard. Excess damage is dealt to that creature's controller instead.

## Flame Channeler // Embodiment of Flame
{1}{R} — Creature — Human Wizard // Creature — Elemental Wizard — 2/2 — uncommon
When a spell you control deals damage, transform this creature. // Whenever a spell you control deals damage, put a flame counter on this creature.
{1}, Remove a flame counter from this creature: Exile the top card of your library. You may play that card this turn.

## Quest for the Gravelord
{B} — Enchantment — uncommon
Whenever a creature dies, you may put a quest counter on this enchantment.
Remove three quest counters from this enchantment and sacrifice it: Create a 5/5 black Zombie Giant creature token.

## Brago, King Eternal
{2}{W}{U} — Legendary Creature — Spirit Noble — 2/4 — rare
Flying
Whenever Brago deals combat damage to a player, exile any number of target nonland permanents you control, then return those cards to the battlefield under their owner's control.

## Shadowborn Demon
{3}{B}{B} — Creature — Demon — 5/6 — mythic
Flying
When this creature enters, destroy target non-Demon creature.
At the beginning of your upkeep, if there are fewer than six creature cards in your graveyard, sacrifice a creature.

## Galepowder Mage
{3}{W} — Creature — Kithkin Wizard — 3/3 — rare
Flying
Whenever this creature attacks, exile another target creature. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Photon, Lady of Light
{3}{W} — Legendary Creature — Human Hero — 3/3 — uncommon
Flying
Whenever Photon attacks, exile up to one other target creature you control, then return that card to the battlefield under its owner's control.

## Mirage Mockery
{2}{U} — Sorcery — rare
Choose one —
• Create a token that's a copy of target artifact creature you control.
• Create a token that's a copy of target nonartifact creature you control.
Entwine {2}{U} (Choose both if you pay the entwine cost.)

## Teysa, Orzhov Scion
{1}{W}{B} — Legendary Creature — Human Advisor — 2/3 — rare
Sacrifice three white creatures: Exile target creature.
Whenever another black creature you control dies, create a 1/1 white Spirit creature token with flying.

## Altar's Reap
{1}{B} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Draw two cards.

## Sleep of the Dead
{U} — Sorcery — common
Tap target creature. It doesn't untap during its controller's next untap step.
Escape—{2}{U}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

## Novijen Sages
{4}{U}{U} — Creature — Human Advisor Mutant — 0/0 — uncommon
Graft 4 (This creature enters with four +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
{1}, Remove two +1/+1 counters from among creatures you control: Draw a card.

## Kami of Celebration
{4}{R} — Creature — Spirit — 3/3 — rare
Whenever a modified creature you control attacks, exile the top card of your library. You may play that card this turn. (Equipment, Auras you control, and counters are modifications.)
Whenever you cast a spell from exile, put a +1/+1 counter on target creature you control.

## Sage-Eye Avengers
{4}{U}{U} — Creature — Djinn Monk — 4/5 — rare
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever this creature attacks, you may return target creature to its owner's hand if its power is less than this creature's power.

## Oracle of Bones
{2}{R}{R} — Creature — Minotaur Shaman — 3/1 — rare
Haste
Tribute 2 (As this creature enters, an opponent of your choice may put two +1/+1 counters on it.)
When this creature enters, if tribute wasn't paid, you may cast an instant or sorcery spell from your hand without paying its mana cost.

## Artist's Talent
{1}{R} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
Whenever you cast a noncreature spell, you may discard a card. If you do, draw a card.
{2}{R}: Level 2
Noncreature spells you cast cost {1} less to cast.
{2}{R}: Level 3
If a source you control would deal noncombat damage to an opponent or a permanent an opponent controls, it deals that much damage plus 2 instead.

## Matterbending Mage
{2}{U} — Creature — Human Wizard — 2/2 — uncommon
When this creature enters, return up to one other target creature to its owner's hand.
Whenever you cast a spell with {X} in its mana cost, this creature can't be blocked this turn.

## Strionic Resonator
{2} — Artifact — rare
{2}, {T}: Copy target triggered ability you control. You may choose new targets for the copy. (A triggered ability uses the words "when," "whenever," or "at.")

## Helium Squirter
{4}{U} — Creature — Beast Mutant — 0/0 — common
Graft 3 (This creature enters with three +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
{1}: Target creature with a +1/+1 counter on it gains flying until end of turn.

## Semester's End
{3}{W} — Instant — rare
Exile any number of target creatures and/or planeswalkers you control. At the beginning of the next end step, return each of them to the battlefield under its owner's control. Each of them enters with an additional +1/+1 counter on it if it's a creature and an additional loyalty counter on it if it's a planeswalker.

## Vogar, Necropolis Tyrant
{3}{B}{B} — Legendary Creature — Zombie Giant — 4/4 — mythic
Menace
Whenever another creature dies during your turn, put a +1/+1 counter on Vogar.
When Vogar dies, draw a card for each +1/+1 counter on it.

## Loading Zone
{3}{G} — Enchantment — rare
If one or more counters would be put on a creature, Spacecraft, or Planet you control, twice that many of each of those kinds of counters are put on it instead.
Warp {G} (You may cast this card from your hand for its warp cost. Exile this enchantment at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Cadric, Soul Kindler
{2}{R}{W} — Legendary Creature — Dwarf Wizard — 4/3 — rare
The "legend rule" doesn't apply to tokens you control.
Whenever another nontoken legendary permanent you control enters, you may pay {1}. If you do, create a token that's a copy of it. That token gains haste. Sacrifice it at the beginning of the next end step.

## Hopeful Initiate
{W} — Creature — Human Warlock — 1/2 — rare
Training (Whenever this creature attacks with another creature with greater power, put a +1/+1 counter on this creature.)
{2}{W}, Remove two +1/+1 counters from among creatures you control: Destroy target artifact or enchantment.

## Blood Bairn
{2}{B} — Creature — Vampire — 2/2 — common
Sacrifice another creature: This creature gets +2/+2 until end of turn.

## Indulgent Aristocrat
{B} — Creature — Vampire Noble — 1/1 — uncommon
Lifelink
{2}, Sacrifice a creature: Put a +1/+1 counter on each Vampire you control.

## Astrologian's Planisphere
{1}{U} — Artifact — Equipment — rare
Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
Equipped creature is a Wizard in addition to its other types and has "Whenever you cast a noncreature spell and whenever you draw your third card each turn, put a +1/+1 counter on this creature."
Diana — Equip {2}

## Battlefront Krushok
{4}{G} — Creature — Beast — 3/4 — uncommon
This creature can't be blocked by more than one creature.
Each creature you control with a +1/+1 counter on it can't be blocked by more than one creature.

## Rubble Rouser
{2}{R} — Creature — Dwarf Sorcerer — 1/4 — common
When this creature enters, you may discard a card. If you do, draw a card.
{T}, Exile a card from your graveyard: Add {R}. When you do, this creature deals 1 damage to each opponent.

## Targ Wrangler
{2}{R} — Creature — Klingon Warrior — 5/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
At the beginning of your end step, if this creature attacked this turn, sacrifice a nonland permanent.

## Roon of the Hidden Realm
{2}{G}{W}{U} — Legendary Creature — Rhino Soldier — 4/4 — rare
Vigilance, trample
{2}, {T}: Exile another target creature. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Ayara, Widow of the Realm // Ayara, Furnace Queen
{1}{B}{B} — Legendary Creature — Elf Noble // Legendary Creature — Phyrexian Elf Noble — 3/3 — rare
{T}, Sacrifice another creature or artifact: Ayara deals X damage to target opponent or battle and you gain X life, where X is the sacrificed permanent's mana value.
{5}{R/P}: Transform Ayara. Activate only as a sorcery. ({R/P} can be paid with either {R} or 2 life.) // At the beginning of combat on your turn, return up to one target artifact or creature card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step.

## Murmuration
{4}{W} — Enchantment — rare
Birds you control get +1/+1 and have vigilance.
At the beginning of your end step, for each spell you've cast this turn, create a 1/2 blue Bird creature token with flying named Storm Crow.

## Shantotto, Tactician Magician
{1}{U}{R} — Legendary Creature — Dwarf Wizard — 0/4 — uncommon
Whenever you cast a noncreature spell, Shantotto gets +X/+0 until end of turn, where X is the amount of mana spent to cast that spell. If X is 4 or more, draw a card.

## Skyship Plunderer
{1}{U} — Creature — Human Pirate — 2/1 — uncommon
Flying
Whenever this creature deals combat damage to a player, for each kind of counter on target permanent or player, give that permanent or player another counter of that kind.

## Leonin Lightscribe
{1}{W} — Creature — Cat Cleric — 2/2 — rare
Magecraft — Whenever you cast or copy an instant or sorcery spell, creatures you control get +1/+1 until end of turn.

## Death to Our Enemies
{2}{R} — Enchantment — Plan — uncommon
Whenever you cast a noncreature spell, create a tapped Treasure token and put a plan counter on this enchantment.
When the fourth plan counter is put on this enchantment, sacrifice it. When you do, it deals 7 damage divided as you choose among one or two targets.

## Explosive Getaway
{3}{R}{W} — Sorcery — rare
Exile up to one target artifact or creature. Return it to the battlefield under its owner's control at the beginning of the next end step.
Explosive Getaway deals 4 damage to each creature.

## Wave Goodbye
{2}{U}{U} — Sorcery — rare
Return each creature without a +1/+1 counter on it to its owner's hand.

## Nick Valentine, Private Eye
{2}{U} — Legendary Artifact Creature — Synth Detective — 2/2 — rare
Nick Valentine can't be blocked except by artifact creatures.
Whenever Nick Valentine or another artifact creature you control dies, you may investigate. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Food Chain
{2}{G} — Enchantment — mythic
Exile a creature you control: Add X mana of any one color, where X is 1 plus the exiled creature's mana value. Spend this mana only to cast creature spells.

## Scrappy Bruiser
{3}{R} — Creature — Raccoon Warrior — 3/4 — uncommon
Whenever this creature attacks, up to one target attacking creature gets +2/+0 and gains trample until end of turn. Return that creature to its owner's hand at end of combat. (Return it only if it's on the battlefield.)

## Eris, Roar of the Storm
{8}{U}{R} — Legendary Creature — Elemental Warlock — 4/4 — mythic
This spell costs {2} less to cast for each different mana value among instant and sorcery cards in your graveyard.
Flying, prowess
Whenever you cast your second spell each turn, create a 4/4 red Dragon Elemental creature token with flying and prowess.

## Braids, Arisen Nightmare
{1}{B}{B} — Legendary Creature — Nightmare — 3/3 — rare
At the beginning of your end step, you may sacrifice an artifact, creature, enchantment, land, or planeswalker. If you do, each opponent may sacrifice a permanent of their choice that shares a card type with it. For each opponent who doesn't, that player loses 2 life and you draw a card.

## Voracious Vermin
{2}{B} — Creature — Rat — 2/1 — common
When this creature enters, create a 1/1 black Rat creature token with "This token can't block."
Whenever another creature you control dies, put a +1/+1 counter on this creature.

## Ancestral Tribute
{5}{W}{W} — Sorcery — rare
You gain 2 life for each card in your graveyard.
Flashback {9}{W}{W}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Galvanic Iteration
{U}{R} — Instant — rare
When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.
Flashback {1}{U}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Kykar, Zephyr Awakener
{2}{W}{U} — Legendary Creature — Bird Wizard — 3/4 — rare
Flying
Whenever you cast a noncreature spell, choose one —
• Exile another target creature you control. Return that card to the battlefield under its owner's control at the beginning of the next end step.
• Create a 1/1 white Spirit creature token with flying.

## The Doctor, EMH
{3}{G/W}{G/W} — Legendary Artifact Creature — Illusion Doctor — 3/3 — uncommon
When The Doctor enters, put a +1/+1 counter on target creature. Then put a +1/+1 counter on each creature you control with a counter on it.

## Rancid Earth
{1}{B}{B} — Sorcery — common
Destroy target land.
Threshold — If there are seven or more cards in your graveyard, instead destroy that land and Rancid Earth deals 1 damage to each creature and each player.

## Soulblade Djinn
{3}{U}{U} — Creature — Djinn — 4/3 — rare
Flying
Whenever you cast a noncreature spell, creatures you control get +1/+1 until end of turn.

## Skatewing Spy
{3}{U} — Creature — Vedalken Rogue Mutant — 2/3 — uncommon
{5}{U}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)
Each creature you control with a +1/+1 counter on it has flying.

## Martyred Rusalka
{W} — Creature — Spirit — 1/1 — uncommon
{W}, Sacrifice a creature: Target creature can't attack this turn.

## Scourge of Skola Vale
{2}{G} — Creature — Hydra — 0/0 — rare
Trample
This creature enters with two +1/+1 counters on it.
{T}, Sacrifice another creature: Put a number of +1/+1 counters on this creature equal to the sacrificed creature's toughness.

## Vein Ripper
{3}{B}{B}{B} — Creature — Vampire Assassin — 6/5 — mythic
Flying
Ward—Sacrifice a creature.
Whenever a creature dies, target opponent loses 2 life and you gain 2 life.

## Tempered Veteran
{1}{W} — Creature — Human Knight — 1/2 — uncommon
{W}, {T}: Put a +1/+1 counter on target creature with a +1/+1 counter on it.
{4}{W}{W}, {T}: Put a +1/+1 counter on target creature.

## Inkling Mascot
{W}{B} — Creature — Inkling Cat — 2/2 — common
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, this creature gains flying until end of turn. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Childhood Horror
{3}{B} — Creature — Horror — 2/2 — uncommon
Flying
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +2/+2 and can't block.

## Twisted Riddlekeeper
{8} — Creature — Eldrazi Sphinx — 5/5 — uncommon
Emerge {5}{C}{U} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When you cast this spell, tap up to two target permanents. Put a stun counter on each of them. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Flying

## Barrage of Expendables
{R} — Enchantment — uncommon
{R}, Sacrifice a creature: This enchantment deals 1 damage to any target.

## Long River Lurker
{2}{U} — Creature — Frog Scout — 2/3 — uncommon
Ward {1}
Other Frogs you control have ward {1}.
When this creature enters, target creature you control can't be blocked this turn. Whenever that creature deals combat damage this turn, you may exile it. If you do, return it to the battlefield under its owner's control.

## Exosuit Savior
{2}{W} — Creature — Human Soldier — 2/2 — common
Flying
When this creature enters, return up to one other target permanent you control to its owner's hand.

## Gollum the Abandoned
{1}{B} — Legendary Creature — Halfling Horror — 2/2 — uncommon
Gollum can't block.
When Gollum enters, exile up to one target card from an opponent's graveyard. Each opponent loses 2 life.
{2}, Sacrifice an artifact or creature: Return this card from your graveyard to your hand. Activate only as a sorcery.

## Immersturm Predator
{2}{B}{R} — Creature — Vampire Dragon — 3/3 — rare
Flying
Whenever this creature becomes tapped, exile up to one target card from a graveyard and put a +1/+1 counter on this creature.
Sacrifice another creature: This creature gains indestructible until end of turn. Tap it.

## Darigaaz's Caldera
(no cost) — Land — Lair — uncommon
When this land enters, sacrifice it unless you return a non-Lair land you control to its owner's hand.
{T}: Add {B}, {R}, or {G}.

## Sakashima's Protege
{4}{U}{U} — Creature — Shapeshifter — 3/1 — rare
Flash
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
You may have this creature enter as a copy of any permanent that entered this turn.

## Beetle-Headed Merchants
{4}{B} — Creature — Human Citizen — 5/4 — common
Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, draw a card and put a +1/+1 counter on this creature.

## Treasure Cruise
{7}{U} — Sorcery — common
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Draw three cards.

## Sazh Katzroy
{3}{G} — Legendary Creature — Human Pilot — 3/3 — rare
When Sazh Katzroy enters, you may search your library for a Bird or basic land card, reveal it, put it into your hand, then shuffle.
Whenever Sazh Katzroy attacks, put a +1/+1 counter on target creature, then double the number of +1/+1 counters on that creature.

## Resonating Lute
{2}{U}{R} — Artifact — rare
Lands you control have "{T}: Add two mana of any one color. Spend this mana only to cast instant and sorcery spells."
{T}: Draw a card. Activate only if you have seven or more cards in your hand.

## Spelleater Wolverine
{2}{R} — Creature — Wolverine — 3/2 — common
This creature has double strike as long as there are three or more instant and/or sorcery cards in your graveyard.

## Presumed Dead
{1}{B} — Instant — uncommon
Until end of turn, target creature gets +2/+0 and gains "When this creature dies, return it to the battlefield under its owner's control and suspect it." (A suspected creature has menace and can't block.)

## Aethermage's Touch
{2}{W}{U} — Instant — uncommon
Reveal the top four cards of your library. You may put a creature card from among them onto the battlefield. It gains "At the beginning of your end step, return this creature to its owner's hand." Then put the rest of the cards revealed this way on the bottom of your library in any order.

## There's Coffee in that Nebula
{1}{W} — Sorcery — uncommon
Look at the top five cards of your library. You may reveal a Plains card or nonland permanent card with mana value 3 or less from among them and put it into your hand. Put the rest on the bottom in a random order.
Beam me up {2}{W} (You may cast this card from your graveyard for {2}{W} if you also return a creature you control to its owner's hand. Then exile this spell.)

## Ghost Lantern // Bind Spirit
{B} // {1}{B} — Artifact — Equipment // Instant — Adventure — uncommon
Whenever a creature you control dies, put a +1/+1 counter on equipped creature.
Equip {1} // Return target creature card from your graveyard to your hand. (Then exile this card. You may cast the artifact later from exile.)

## Way of the Cryomancer
{2}{U} — Legendary Enchantment — uncommon
When Way of the Cryomancer enters, empower Jace 5. (Put five loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
Planeswalkers you control have "[−3]: When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy."

## Sorceress's Schemes
{3}{R} — Sorcery — uncommon
Return target instant or sorcery card from your graveyard or exiled card with flashback you own to your hand. Add {R}.
Flashback {4}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## One with the Kami
{3}{G} — Enchantment — Aura — rare
Flash
Enchant creature you control
Whenever enchanted creature or another modified creature you control dies, create X 1/1 colorless Spirit creature tokens, where X is that creature's power. (Equipment, Auras you control, and counters are modifications.)

## Riddleform
{1}{U} — Enchantment — uncommon
Whenever you cast a noncreature spell, you may have this enchantment become a 3/3 Sphinx creature with flying in addition to its other types until end of turn.
{2}{U}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Iroh, Dragon of the West
{2}{R}{R} — Legendary Creature — Human Noble Ally — 4/4 — rare
Haste
Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
At the beginning of combat on your turn, each creature you control with a counter on it gains firebending 2 until end of turn. (Whenever it attacks, add {R}{R}. This mana lasts until end of combat.)

## Charming Prince
{1}{W} — Creature — Human Noble — 2/2 — rare
When this creature enters, choose one —
• Scry 2.
• You gain 3 life.
• Exile another target creature you own. Return it to the battlefield under your control at the beginning of the next end step.

## Ral, Monsoon Mage // Ral, Leyline Prodigy
{1}{R} — Legendary Creature — Human Wizard // Legendary Planeswalker — Ral — 1/3 — mythic
Instant and sorcery spells you cast cost {1} less to cast.
Whenever you cast an instant or sorcery spell during your turn, flip a coin. If you lose the flip, Ral deals 1 damage to you. If you win the flip, you may exile Ral. If you do, return him to the battlefield transformed under his owner's control. // Ral enters with an additional loyalty counter on him for each instant and sorcery spell you've cast this turn.
+1: Until your next turn, instant and sorcery spells you cast cost {1} less to cast.
−2: Ral deals 2 damage divided as you choose among one or two targets. Draw a card if you control a blue permanent other than Ral.
−8: Exile the top eight cards of your library. You may cast instant and sorcery spells from among them this turn without paying their mana costs.

## Clement, the Worrywort
{1}{G}{U} — Legendary Creature — Frog Druid — 3/3 — rare
Vigilance
Whenever Clement or another creature you control enters, return up to one target creature you control with lesser mana value to its owner's hand.
Frogs you control have "{T}: Add {G} or {U}. Spend this mana only to cast a creature spell."

## Mage-Ring Bully
{1}{R} — Creature — Human Warrior — 2/2 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
This creature attacks each combat if able.

## Norn's Wellspring
{1}{W} — Artifact — rare
Whenever a creature you control dies, scry 1 and put an oil counter on this artifact.
{1}, {T}, Remove two oil counters from this artifact: Draw a card.

## Yuna's Decision
{3}{G} — Sorcery — rare
Choose one —
• Continue the Pilgrimage — Sacrifice a creature. If you do, draw a card, then you may put a creature card and/or a land card from your hand onto the battlefield.
• Find Another Way — Return one or two target permanent cards from your graveyard to your hand.

## Personal Tutor
{U} — Sorcery — rare
Search your library for a sorcery card, reveal it, then shuffle and put that card on top.

## Grim Affliction
{2}{B} — Instant — common
Put a -1/-1 counter on target creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Uyo, Silent Prophet
{4}{U}{U} — Legendary Creature — Moonfolk Wizard — 4/4 — rare
Flying
{2}, Return two lands you control to their owner's hand: Copy target instant or sorcery spell. You may choose new targets for the copy.

## Promising Duskmage
{2}{B} — Creature — Human Warlock — 2/3 — common
When this creature dies, if it had a +1/+1 counter on it, draw a card.

## All of History, All at Once
{2}{U}{U} — Sorcery — rare
Time travel. (For each suspended card you own and each permanent you control with a time counter on it, you may add or remove a time counter.)
Storm (When you cast this spell, copy it for each spell cast before it this turn.)

## Dyadrine, Synthesis Amalgam
{X}{G}{W} — Legendary Artifact Creature — Construct — 0/1 — rare
Trample
Dyadrine enters with a number of +1/+1 counters on it equal to the amount of mana spent to cast it.
Whenever you attack, you may remove a +1/+1 counter from each of two creatures you control. If you do, draw a card and create a 2/2 colorless Robot artifact creature token.

## Smoldering Egg // Ashmouth Dragon
{1}{R} — Creature — Dragon Egg // Creature — Dragon — 0/4 — rare
Defender
Whenever you cast an instant or sorcery spell, put a number of ember counters on this creature equal to the amount of mana spent to cast that spell. Then if this creature has seven or more ember counters on it, remove them and transform this creature. // Flying
Whenever you cast an instant or sorcery spell, this creature deals 2 damage to any target.

## Gixian Infiltrator
{1}{B} — Creature — Phyrexian Human — 2/1 — common
Whenever you sacrifice another permanent, put a +1/+1 counter on this creature.

## Rob the Archives
{1}{R} — Sorcery — uncommon
Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell.)
Exile the top two cards of your library. You may play those cards this turn.

## Deeproot Champion
{1}{G} — Creature — Merfolk Shaman — 1/1 — rare
Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

## Ulvenwald Bear
{2}{G} — Creature — Bear — 2/2 — common
Morbid — When this creature enters, if a creature died this turn, put two +1/+1 counters on target creature.

## Double Major
{G}{U} — Instant — rare
Copy target creature spell you control, except it isn't legendary if the spell is legendary. (A copy of a creature spell becomes a token.)

## Quantum Misalignment
{4}{U} — Sorcery — rare
Create a token that's a copy of target creature you control, except it isn't legendary.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Jaya Ballard
{2}{R}{R}{R} — Legendary Planeswalker — Jaya — mythic
+1: Add {R}{R}{R}. Spend this mana only to cast instant or sorcery spells.
+1: Discard up to three cards, then draw that many cards.
−8: You get an emblem with "You may cast instant and sorcery spells from your graveyard. If a spell cast this way would be put into your graveyard, exile it instead."

## Iridescent Hornbeetle
{4}{G} — Creature — Insect — 3/4 — uncommon
At the beginning of your end step, create a 1/1 green Insect creature token for each +1/+1 counter you've put on creatures under your control this turn.

## Vanguard of the Rose
{1}{W} — Creature — Vampire Knight — 3/1 — uncommon
{1}, Sacrifice another creature or artifact: This creature gains indestructible until end of turn. Tap it.

## Evereth, Viceroy of Plunder
{2}{B} — Legendary Creature — Vampire Soldier — 2/2 — rare
Flying
Sacrifice another creature or artifact: Put a +1/+1 counter on Evereth. If the sacrificed permanent was a Treasure, Evereth gains lifelink until end of turn. Activate only as a sorcery.
When Evereth dies, you may pay {1}{B/R}. When you do, Evereth deals damage equal to its power to each opponent.

## De-evolve
{1}{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets -4/-0, can't block, and is a Salamander. (It loses all other creature types.)
Threshold — At the beginning of each upkeep, if there are seven or more cards in your graveyard, exile enchanted creature.

## Quiet Contemplation
{2}{U} — Enchantment — uncommon
Whenever you cast a noncreature spell, you may pay {1}. If you do, tap target creature an opponent controls and it doesn't untap during its controller's next untap step.

## Nita, Forum Conciliator
{1}{W}{B} — Legendary Creature — Human Advisor — 2/3 — rare
Whenever you cast a spell you don't own, put a +1/+1 counter on each creature you control.
{2}, Sacrifice another creature: Exile target instant or sorcery card from an opponent's graveyard. You may cast it this turn, and mana of any type can be spent to cast that spell. If that spell would be put into a graveyard, exile it instead. Activate only as a sorcery.

## Scale Blessing
{3}{W} — Instant — uncommon
Bolster 1, then put a +1/+1 counter on each creature you control with a +1/+1 counter on it. (To bolster 1, choose a creature with the least toughness among creatures you control and put a +1/+1 counter on it.)

## Cursed Recording
{2}{R}{R} — Artifact — rare
Whenever you cast an instant or sorcery spell, put a time counter on this artifact. Then if there are seven or more time counters on it, remove those counters and it deals 20 damage to you.
{T}: When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.

## Lorehold Pledgemage
{1}{R/W}{R/W} — Creature — Kor Shaman — 2/2 — common
First strike
Magecraft — Whenever you cast or copy an instant or sorcery spell, this creature gets +1/+0 until end of turn.

## Everdream
{1}{U} — Instant — uncommon
Draw a card.
Splice onto instant or sorcery {2}{U} (As you cast an instant or sorcery spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Uglúk of the White Hand
{2}{B}{R} — Legendary Creature — Orc Soldier — 3/3 — uncommon
Whenever another creature you control dies, put a +1/+1 counter on Uglúk. If that creature was a Goblin or Orc, put two +1/+1 counters on Uglúk instead.

## Novice Dissector
{3}{B} — Creature — Troll Warlock — 3/3 — common
{1}, Sacrifice another creature: Put a +1/+1 counter on target creature. Activate only as a sorcery.

## Heat Shimmer
{2}{R} — Sorcery — rare
Create a token that's a copy of target creature, except it has haste and "At the beginning of the end step, exile this token."

## Virtue of Knowledge // Vantress Visions
{4}{U} // {1}{U} — Enchantment // Instant — Adventure — mythic
If a permanent entering causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time. // Copy target activated or triggered ability you control. You may choose new targets for the copy.

## Blood Clock
{4} — Artifact — rare
At the beginning of each player's upkeep, that player returns a permanent they control to its owner's hand unless they pay 2 life.

## Sunpearl Kirin
{1}{W} — Creature — Kirin — 2/1 — uncommon
Flash
Flying
When this creature enters, return up to one other target nonland permanent you control to its owner's hand. If it was a token, draw a card.

## The Tale of Tamiyo
{2}{U} — Legendary Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I, II, III — Mill two cards. If two cards that share a card type were milled this way, draw a card and repeat this process.
IV — Exile any number of target instant, sorcery, and/or Tamiyo planeswalker cards from your graveyard. Copy them. You may cast any number of the copies.

## Fangs of Kalonia
{1}{G} — Sorcery — uncommon
Put a +1/+1 counter on target creature you control, then double the number of +1/+1 counters on each creature that had a +1/+1 counter put on it this way.
Overload {4}{G}{G} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Geistflame Reservoir
{2}{R} — Artifact — rare
Whenever you cast an instant or sorcery spell, put a charge counter on this artifact.
{1}{R}, {T}, Remove any number of charge counters from this artifact: It deals that much damage to any target.
{1}{R}, {T}: Exile the top card of your library. You may play that card this turn.

## Cackling Prowler
{3}{G} — Creature — Hyena Rogue — 4/3 — common
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
Morbid — At the beginning of your end step, if a creature died this turn, put a +1/+1 counter on this creature.

## Mask of the Mimic
{U} — Instant — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Search your library for a card with the same name as target nontoken creature, put that card onto the battlefield, then shuffle.

## Count Nefaria
{6}{B} — Legendary Creature — Human Villain — 6/6 — uncommon
This spell costs {3} less to cast if you've sacrificed a permanent this turn.
Flying

## Lava Zombie
{1}{B}{R} — Creature — Zombie — 4/3 — common
When this creature enters, return a black or red creature you control to its owner's hand.
{2}: This creature gets +1/+0 until end of turn.

## Calamity, Galloping Inferno
{4}{R}{R} — Legendary Creature — Horse Mount — 4/6 — rare
Haste
Whenever Calamity attacks while saddled, choose a nonlegendary creature that saddled it this turn and create a tapped and attacking token that's a copy of it. Sacrifice that token at the beginning of the next end step. Repeat this process once.
Saddle 1

## Emrakul's Evangel
{2}{G} — Creature — Human Horror — 3/2 — rare
{T}, Sacrifice this creature and any number of other non-Eldrazi creatures: Create a 3/2 colorless Eldrazi Horror creature token for each creature sacrificed this way.

## Will of the Naga
{4}{U}{U} — Instant — common
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Tap up to two target creatures. Those creatures don't untap during their controller's next untap step.

## Saw
{2} — Artifact — Equipment — uncommon
Equipped creature gets +2/+0.
Whenever equipped creature attacks, you may sacrifice a permanent other than that creature or this Equipment. If you do, draw a card.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Kill-Zone Acrobat
{2}{B} — Creature — Human Soldier — 3/2 — common
Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, this creature gains flying until end of turn.

## Night Nurse, Healer of Heroes
{1}{W} — Legendary Creature — Human Doctor Hero — 2/1 — uncommon
Flash
Lifelink
When Night Nurse enters, choose target permanent card in your graveyard that was put there from anywhere this turn. Return it to your hand.

## Saheeli's Artistry
{4}{U}{U} — Sorcery — rare
Choose one or both —
• Create a token that's a copy of target artifact.
• Create a token that's a copy of target creature, except it's an artifact in addition to its other types.

## Callous Sell-Sword // Burn Together
{1}{B} // {R} — Creature — Human Soldier // Sorcery — Adventure — 2/2 — uncommon
This creature enters with a +1/+1 counter on it for each creature that died under your control this turn. // Target creature you control deals damage equal to its power to any other target. Then sacrifice it.

## Dina, Essence Brewer
{1}{B}{G} — Legendary Creature — Dryad Druid — 2/3 — mythic
Whenever you sacrifice a creature, draw a card. This ability triggers only once each turn.
{2}, {T}, Sacrifice another creature: You gain X life and put X +1/+1 counters on target creature you control, where X is the sacrificed creature's power.

## Soldevi Adnate
{1}{B} — Creature — Human Cleric — 1/2 — common
{T}, Sacrifice a black or artifact creature: Add an amount of {B} equal to the sacrificed creature's mana value.

## Bontu the Glorified
{2}{B} — Legendary Creature — God — 4/6 — mythic
Menace, indestructible
Bontu can't attack or block unless a creature died under your control this turn.
{1}{B}, Sacrifice another creature: Scry 1. Each opponent loses 1 life and you gain 1 life.

## Solve the Equation
{2}{U} — Sorcery — uncommon
Search your library for an instant or sorcery card, reveal it, put it into your hand, then shuffle.

## Yathan Tombguard
{2}{B} — Creature — Human Warrior — 2/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Whenever a creature you control with a counter on it deals combat damage to a player, you draw a card and you lose 1 life.

## Demon Wall
{1}{B} — Artifact Creature — Demon Wall — 3/3 — uncommon
Defender
Menace (This creature can't be blocked except by two or more creatures.)
As long as this creature has a counter on it, it can attack as though it didn't have defender.
{5}{B}: Put two +1/+1 counters on this creature.

## Ambitious Assault
{2}{R} — Instant — common
Creatures you control get +2/+0 until end of turn. If you control a modified creature, draw a card. (Equipment, Auras you control, and counters are modifications.)

## Eradicator Valkyrie
{2}{B}{B} — Creature — Angel Berserker — 4/3 — mythic
Flying, lifelink, hexproof from planeswalkers
Boast — {1}{B}, Sacrifice a creature: Each opponent sacrifices a creature or planeswalker. (Activate only if this creature attacked this turn and only once each turn.)

## Eldrazi Monument
{5} — Artifact — mythic
Creatures you control get +1/+1 and have flying and indestructible.
At the beginning of your upkeep, sacrifice a creature. If you can't, sacrifice this artifact.

## Mona Lisa, Science Geek
{2}{G} — Legendary Creature — Lizard Mutant — 1/3 — uncommon
Reach
{T}: Add X mana of any one color, where X is Mona Lisa's power.

## Dark Prophecy
{B}{B}{B} — Enchantment — rare
Whenever a creature you control dies, you draw a card and you lose 1 life.

## Denizen of the Deep
{6}{U}{U} — Creature — Serpent — 11/11 — rare
When this creature enters, return each other creature you control to its owner's hand.

## Mukotai Soulripper
{1}{B} — Artifact — Vehicle — 4/3 — rare
Whenever this Vehicle attacks, you may sacrifice another artifact or creature. If you do, put a +1/+1 counter on this Vehicle and it gains menace until end of turn.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Slippery Bogbonder
{3}{G} — Creature — Human Druid — 3/3 — rare
Flash
Hexproof
When this creature enters, put a hexproof counter on target creature. Then move any number of counters from among creatures you control onto that creature.

## Meticulous Excavation
{W} — Enchantment — uncommon
{2}{W}: Return target permanent you control to its owner's hand. If it has unearth, instead exile it, then return that card to its owner's hand. Activate only during your turn.

## Elektra, Daughter of the Hand
{2}{B}{B} — Legendary Creature — Human Ninja Villain — 3/3 — rare
Sneak {1}{B}{B} (You may cast this spell for {1}{B}{B} if you also return an unblocked attacker you control to hand during the declare blockers step. She enters tapped and attacking.)
When Elektra enters, destroy target creature an opponent controls with power 3 or less.

## Pull from the Deep
{2}{U}{U} — Sorcery — uncommon
Return up to one target instant card and up to one target sorcery card from your graveyard to your hand. Exile Pull from the Deep.

## Vengeful Bloodwitch
{1}{B} — Creature — Vampire Warlock — 1/1 — uncommon
Whenever this creature or another creature you control dies, target opponent loses 1 life and you gain 1 life.

## Patriot, Young Avenger
{2}{R/W} — Legendary Creature — Human Hero — 3/2 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
As long as Patriot is equipped, other creatures you control get +1/+0.

## The Neutrinos
{2}{R}{W} — Legendary Creature — Elf Rebel — 2/4 — uncommon
Flying
Alliance — Whenever another creature you control enters, The Neutrinos get +1/+0 until end of turn.
Whenever The Neutrinos attack, exile up to one target creature you own, then return it to the battlefield under your control tapped and attacking.

## Winter Eladrin
{2}{U} — Creature — Faerie Elf Wizard — 2/2 — common
Gust of Wind — When this creature enters, return up to one other target creature to its owner's hand.

## Benalish Sleeper
{1}{W} — Creature — Phyrexian Human Soldier — 3/1 — common
Kicker {B} (You may pay an additional {B} as you cast this spell.)
When this creature enters, if it was kicked, each player sacrifices a creature of their choice.

## Agatha's Soul Cauldron
{2} — Legendary Artifact — mythic
You may spend mana as though it were mana of any color to activate abilities of creatures you control.
Creatures you control with +1/+1 counters on them have all activated abilities of all creature cards exiled with Agatha's Soul Cauldron.
{T}: Exile target card from a graveyard. When a creature card is exiled this way, put a +1/+1 counter on target creature you control.

## Fecundity
{2}{G} — Enchantment — uncommon
Whenever a creature dies, that creature's controller may draw a card.

## Soulblade Corrupter
{4}{B} — Creature — Human Warrior — 3/3 — uncommon
Partner with Soulblade Renewer (When this creature enters, target player may put Soulblade Renewer into their hand from their library, then shuffle.)
Deathtouch
Whenever a creature with a +1/+1 counter on it attacks one of your opponents, that creature gains deathtouch until end of turn.

## Cabal Ritual
{1}{B} — Instant — common
Add {B}{B}{B}.
Threshold — Add {B}{B}{B}{B}{B} instead if there are seven or more cards in your graveyard.

## Greven, Predator Captain
{3}{B}{R} — Legendary Creature — Phyrexian Human Warrior — 5/5 — mythic
Menace
Greven gets +X/+0, where X is the amount of life you've lost this turn.
Whenever Greven attacks, you may sacrifice another creature. If you do, you draw cards equal to that creature's power and you lose life equal to that creature's toughness.

## Wretched Gryff
{7} — Creature — Eldrazi Hippogriff — 3/4 — common
Emerge {5}{U} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When you cast this spell, draw a card.
Flying

## Undercity Necrolisk
{3}{B} — Creature — Zombie Lizard — 3/3 — uncommon
{1}, Sacrifice another creature: Put a +1/+1 counter on this creature. It gains menace until end of turn. Activate only as a sorcery. (It can't be blocked except by two or more creatures.)

## Baba Lysaga, Night Witch
{1}{B}{G} — Legendary Creature — Human Warlock — 3/3 — rare
{T}, Sacrifice up to three permanents: If there were three or more card types among the sacrificed permanents, each opponent loses 3 life, you gain 3 life, and you draw three cards.

## Living Lightning
{3}{R} — Creature — Elemental Shaman — 3/2 — uncommon
When this creature dies, return target instant or sorcery card from your graveyard to your hand.

## Meldweb Curator
{3}{U} — Creature — Phyrexian Wizard — 3/4 — common
When this creature enters, put up to one target instant or sorcery card from your graveyard on top of your library.

## Puca's Covenant
{2}{G} — Enchantment — rare
Whenever a creature you control with a counter on it dies, you may return another target permanent card with mana value less than or equal to the number of counters on that creature from your graveyard to your hand. Do this only once each turn.

## Velomachus Lorehold
{5}{R}{W} — Legendary Creature — Elder Dragon — 5/5 — mythic
Flying, vigilance, haste
Whenever Velomachus Lorehold attacks, look at the top seven cards of your library. You may cast an instant or sorcery spell with mana value less than or equal to Velomachus Lorehold's power from among them without paying its mana cost. Put the rest on the bottom of your library in a random order.

## Rimefire Torque
{1}{U} — Artifact — rare
As this artifact enters, choose a creature type.
Whenever a permanent you control of the chosen type enters, put a charge counter on this artifact.
{T}, Remove three charge counters from this artifact: When you next cast an instant or sorcery spell this turn, copy it. You may choose new targets for the copy.

## Monoskelion
{2} — Artifact Creature — Construct — 1/1 — uncommon
This creature enters with a +1/+1 counter on it.
{1}, Remove a +1/+1 counter from this creature: It deals 1 damage to any target.

## Pillar Tombs of Aku
{2}{B}{B} — World Enchantment — rare
At the beginning of each player's upkeep, that player may sacrifice a creature of their choice. If that player doesn't, they lose 5 life and you sacrifice this enchantment.

## Zegana, Utopian Speaker
{2}{G}{U} — Legendary Creature — Merfolk Wizard — 4/4 — rare
When Zegana enters, if you control another creature with a +1/+1 counter on it, draw a card.
{4}{G}{U}: Adapt 4. (If this creature has no +1/+1 counters on it, put four +1/+1 counters on it.)
Each creature you control with a +1/+1 counter on it has trample.

## Clever Lumimancer
{W} — Creature — Human Wizard — 0/1 — uncommon
Magecraft — Whenever you cast or copy an instant or sorcery spell, this creature gets +2/+2 until end of turn.

## Molten Echoes
{2}{R}{R} — Enchantment — rare
As this enchantment enters, choose a creature type.
Whenever a nontoken creature you control of the chosen type enters, create a token that's a copy of that creature. That token gains haste. Exile it at the beginning of the next end step.

## Skophos Warleader
{4}{R} — Creature — Minotaur Warrior — 4/5 — common
{R}, Sacrifice another creature or an enchantment: This creature gets +1/+0 and gains menace until end of turn. (It can't be blocked except by two or more creatures.)

## Comet Crawler
{2}{B} — Creature — Insect Horror — 2/3 — common
Lifelink
Whenever this creature attacks, you may sacrifice another creature or artifact. If you do, this creature gets +2/+0 until end of turn.

## Gitaxian Anatomist
{3}{U} — Creature — Phyrexian Wizard — 2/5 — common
When this creature enters, you may tap it. If you do, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Desperate Farmer // Depraved Harvester
{2}{B} — Creature — Human Peasant // Creature — Human Knight — 2/2 — common
Lifelink
When another creature you control dies, transform this creature. // Lifelink

## Primal Amulet // Primal Wellspring
{4} — Artifact // Land — rare
Instant and sorcery spells you cast cost {1} less to cast.
Whenever you cast an instant or sorcery spell, put a charge counter on this artifact. Then if there are four or more charge counters on it, you may remove those counters and transform it. // (Transforms from Primal Amulet.)
{T}: Add one mana of any color. When that mana is spent to cast an instant or sorcery spell, copy that spell and you may choose new targets for the copy.

## Raff, Weatherlight Stalwart
{W}{U} — Legendary Creature — Human Wizard — 1/3 — uncommon
Whenever you cast an instant or sorcery spell, you may tap two untapped creatures you control. If you do, draw a card.
{3}{W}{W}: Creatures you control get +1/+1 and gain vigilance until end of turn.

## Marchesa, the Black Rose
{1}{U}{B}{R} — Legendary Creature — Human Wizard — 3/3 — rare
Dethrone (Whenever this creature attacks the player with the most life or tied for most life, put a +1/+1 counter on it.)
Other creatures you control have dethrone.
Whenever a creature you control with a +1/+1 counter on it dies, return that card to the battlefield under your control at the beginning of the next end step.

## Tal Shiar Analyst
{2}{R} — Creature — Romulan Scientist — 3/2 — common
{T}: This creature deals 1 damage to each opponent.
Whenever you cast a noncreature spell, untap this creature.

## Rielle, the Everwise
{1}{U}{R} — Legendary Creature — Human Wizard — 0/3 — mythic
Rielle gets +1/+0 for each instant and sorcery card in your graveyard.
Whenever you discard one or more cards for the first time each turn, draw that many cards.

## Disciple of Bolas
{3}{B} — Creature — Human Wizard — 2/1 — rare
When this creature enters, sacrifice another creature. You gain X life and draw X cards, where X is that creature's power.

## Exquisite Firecraft
{1}{R}{R} — Sorcery — rare
Exquisite Firecraft deals 4 damage to any target.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, this spell can't be countered.

## Bespoke Bō
{2}{U} — Artifact — Equipment — uncommon
When this Equipment enters, return up to one other target nonland permanent to its owner's hand.
Equipped creature gets +2/+1 and has vigilance.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Shinewend
{1}{W} — Creature — Elemental — 0/0 — common
Flying
This creature enters with a +1/+1 counter on it.
{1}{W}, Remove a +1/+1 counter from this creature: Destroy target enchantment.

## Hidetsugu, Devouring Chaos
{3}{B} — Legendary Creature — Ogre Demon — 4/4 — rare
{B}, Sacrifice a creature: Scry 2.
{2}{R}, {T}: Exile the top card of your library. You may play that card this turn. When you exile a nonland card this way, Hidetsugu deals damage equal to the exiled card's mana value to any target.

## Slumbering Dragon
{R} — Creature — Dragon — 3/3 — rare
Flying
This creature can't attack or block unless it has five or more +1/+1 counters on it.
Whenever a creature attacks you or a planeswalker you control, put a +1/+1 counter on this creature.

## A Little Chat
{1}{U} — Instant — uncommon
Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell.)
Look at the top two cards of your library. Put one of them into your hand and the other on the bottom of your library.

## Resonance Technician
{3}{U/R}{U/R} — Creature — Weird Detective — 4/4 — rare
Flying
When this creature enters, you may discard a card. If you do, investigate twice.
{T}, Tap X untapped artifacts you control: Copy target instant or sorcery spell you control with mana value X. You may choose new targets for the copy.

## Lorcan, Warlock Collector
{5}{B}{B} — Legendary Creature — Devil — 6/6 — rare
Flying
Whenever a creature card is put into an opponent's graveyard from anywhere, you may pay life equal to its mana value. If you do, put it onto the battlefield under your control. It's a Warlock in addition to its other types.
If a Warlock you control would die, exile it instead.

## Akki Ember-Keeper
{1}{R} — Enchantment Creature — Goblin Warrior — 2/1 — common
Whenever a nontoken modified creature you control dies, create a 1/1 colorless Spirit creature token. (Equipment, Auras you control, and counters are modifications.)

## Massacre Girl, Most Wanted
{4}{B} — Legendary Creature — Human Assassin — 4/4 — uncommon
Whenever another creature or planeswalker you control dies, Massacre Girl deals 1 damage to target opponent and you gain 1 life.
Whenever an opponent is dealt noncombat damage, put a +1/+1 counter on Massacre Girl.

## Thallid Omnivore
{3}{B} — Creature — Fungus — 3/3 — common
{1}, Sacrifice another creature: This creature gets +2/+2 until end of turn. If a Saproling was sacrificed this way, you gain 2 life.

## Portal of Sanctuary
{2}{U} — Artifact — uncommon
{1}, {T}: Return target creature you control and each Aura attached to it to their owners' hands. Activate only during your turn.

## Terror Ballista
{7} — Artifact Creature — Construct — 5/3 — rare
Menace
Whenever this creature attacks, you may sacrifice another creature. When you do, destroy target creature an opponent controls.
Unearth {3}{B}{B} ({3}{B}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Conciliator's Duelist
{W}{W}{B}{B} — Creature — Kor Warlock — 4/3 — rare
When this creature enters, draw a card. Each player loses 1 life.
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, exile up to one target creature. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Docent of Perfection // Final Iteration
{3}{U}{U} — Creature — Insect Horror // Creature — Eldrazi Insect — 5/4 — rare
Flying
Whenever you cast an instant or sorcery spell, create a 1/1 blue Human Wizard creature token. Then if you control three or more Wizards, transform this creature. // Flying
Wizards you control get +2/+1 and have flying.
Whenever you cast an instant or sorcery spell, create a 1/1 blue Human Wizard creature token.

## Jalira, Master Polymorphist
{3}{U} — Legendary Creature — Human Wizard — 2/2 — uncommon
{2}{U}, {T}, Sacrifice another creature: Reveal cards from the top of your library until you reveal a nonlegendary creature card. Put that card onto the battlefield and the rest on the bottom of your library in a random order.
