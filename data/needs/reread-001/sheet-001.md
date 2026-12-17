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

## Whisper of the Dross
{B} — Instant — common
Target creature gets -1/-1 until end of turn. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Ravenous Harpy
{2}{B} — Creature — Harpy — 1/2 — uncommon
Flying
{1}, Sacrifice another creature: Put a +1/+1 counter on this creature.

## Growth Curve
{G}{U} — Sorcery — uncommon
Put a +1/+1 counter on target creature you control, then double the number of +1/+1 counters on that creature.

## Expansion // Explosion
{U/R}{U/R} // {X}{U}{U}{R}{R} — Instant // Instant — rare
Copy target instant or sorcery spell with mana value 4 or less. You may choose new targets for the copy. // Explosion deals X damage to any target. Target player draws X cards.

## Djinn of the Fountain
{4}{U}{U} — Creature — Djinn — 4/4 — uncommon
Flying
Whenever you cast an instant or sorcery spell, choose one —
• This creature gets +1/+1 until end of turn.
• Exile this creature. Return it to the battlefield under its owner's control at the beginning of the next end step.
• Scry 1.

## Sage's Knowledge
{2}{U} — Sorcery — common
Return target sorcery card from your graveyard to your hand.

## Flameshadow Conjuring
{3}{R} — Enchantment — rare
Whenever a nontoken creature you control enters, you may pay {R}. If you do, create a token that's a copy of that creature. That token gains haste. Exile it at the beginning of the next end step.

## Treetop Sentries
{3}{G} — Creature — Squirrel Archer — 2/4 — common
Reach
When this creature enters, you may forage. If you do, draw a card. (To forage, exile three cards from your graveyard or sacrifice a Food.)

## Sabertooth Mauler
{3}{G} — Creature — Cat — 3/3 — common
At the beginning of your end step, if a creature died this turn, put a +1/+1 counter on this creature and untap it.

## Invasive Species
{2}{G} — Creature — Insect — 3/3 — common
When this creature enters, return another permanent you control to its owner's hand.

## Lady Loki, Agent of Chaos
{5}{R} — Legendary Creature — God Sorcerer Villain — 5/5 — rare
Whenever you cast your first instant, sorcery, or Villain spell each turn, exile it, then exile cards from the top of your library until you exile a nonland card. Lady Loki deals damage to each opponent equal to the difference between that spell's mana value and that nonland card's mana value. You may cast that card without paying its mana cost.

## Battlefield Thaumaturge
{1}{U} — Creature — Human Wizard — 2/1 — rare
Each instant and sorcery spell you cast costs {1} less to cast for each creature it targets.
Heroic — Whenever you cast a spell that targets this creature, this creature gains hexproof until end of turn.

## Arachne, Psionic Weaver
{2}{W} — Legendary Creature — Spider Human Hero — 3/3 — rare
Web-slinging {W} (You may cast this spell for {W} if you also return a tapped creature you control to its owner's hand.)
As Arachne enters, look at an opponent's hand, then choose a card type other than creature.
Spells of the chosen type cost {1} more to cast.

## Seeker of the Way
{1}{W} — Creature — Human Warrior — 2/2 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever you cast a noncreature spell, this creature gains lifelink until end of turn.

## Stampeding Serow
{2}{G}{G} — Creature — Antelope Beast — 5/4 — uncommon
Trample
At the beginning of your upkeep, return a green creature you control to its owner's hand.

## Astral Steel
{2}{W} — Instant — common
Target creature gets +1/+2 until end of turn.
Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

## Gandalf, Friend of the Shire
{3}{U} — Legendary Creature — Avatar Wizard — 2/4 — uncommon
Flash
You may cast sorcery spells as though they had flash.
Whenever the Ring tempts you, if you chose a creature other than Gandalf as your Ring-bearer, draw a card.

## Exhibition Tidecaller
{U} — Creature — Djinn Wizard — 0/2 — rare
Opus — Whenever you cast an instant or sorcery spell, target player mills three cards. If five or more mana was spent to cast that spell, that player mills ten cards instead.

## Sword of Hearth and Home
{3} — Artifact — Equipment — mythic
Equipped creature gets +2/+2 and has protection from green and from white.
Whenever equipped creature deals combat damage to a player, exile up to one target creature you own, then search your library for a basic land card. Put both cards onto the battlefield under your control, then shuffle.
Equip {2}

## Synthetic Destiny
{4}{U}{U} — Instant — rare
Exile all creatures you control. At the beginning of the next end step, reveal cards from the top of your library until you reveal that many creature cards, put all creature cards revealed this way onto the battlefield, then shuffle the rest of the revealed cards into your library.

## Beast, Erudite Aerialist
{3}{G/U} — Legendary Creature — Mutant Scientist Hero — 3/3 — uncommon
As long as you've put one or more +1/+1 counters on Beast this turn, he has flying.
Whenever Beast deals combat damage to a player, draw a card.

## Shadows of the Past
{1}{B} — Enchantment — uncommon
Whenever a creature dies, scry 1. (Look at the top card of your library. You may put that card on the bottom.)
{4}{B}: Each opponent loses 2 life and you gain 2 life. Activate only if there are four or more creature cards in your graveyard.

## Whispering Wizard
{3}{U} — Creature — Human Wizard — 3/2 — uncommon
Whenever you cast a noncreature spell, create a 1/1 white Spirit creature token with flying. This ability triggers only once each turn.

## Silumgar Butcher
{4}{B} — Creature — Zombie Djinn — 3/3 — common
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, target creature gets -3/-3 until end of turn.

## Birthing Pod
{3}{G/P} — Artifact — rare
({G/P} can be paid with either {G} or 2 life.)
{1}{G/P}, {T}, Sacrifice a creature: Search your library for a creature card with mana value equal to 1 plus the sacrificed creature's mana value, put that card onto the battlefield, then shuffle. Activate only as a sorcery.

## Juri, Master of the Revue
{B}{R} — Legendary Creature — Human Shaman — 1/1 — uncommon
Whenever you sacrifice a permanent, put a +1/+1 counter on Juri.
When Juri dies, it deals damage equal to its power to any target.

## Michelangelo, Game Master
{2}{G} — Legendary Creature — Mutant Ninja Turtle — 3/3 — common
Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, put a +1/+1 counter on Michelangelo.

## Moss-Pit Skeleton
{B}{G} — Creature — Plant Skeleton — 2/2 — uncommon
Kicker {3} (You may pay an additional {3} as you cast this spell.)
If this creature was kicked, it enters with three +1/+1 counters on it.
Whenever one or more +1/+1 counters are put on a creature you control, if this card is in your graveyard, you may put this card on top of your library.

## Saheeli, the Sun's Brilliance
{U}{R} — Legendary Creature — Human Artificer — 2/2 — mythic
{U}{R}, {T}: Create a token that's a copy of another target creature or artifact you control, except it's an artifact in addition to its other types. It gains haste. Sacrifice it at the beginning of the next end step.

## Siren's Ruse
{1}{U} — Instant — common
Exile target creature you control, then return that card to the battlefield under its owner's control. If a Pirate was exiled this way, draw a card.

## Harness the Storm
{2}{R} — Enchantment — rare
Whenever you cast an instant or sorcery spell from your hand, you may cast target card with the same name as that spell from your graveyard. (You still pay its costs.)

## The First Tyrannic War
{2}{G}{U}{R} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — You may put a creature card from your hand onto the battlefield. If its mana cost contains {X}, it enters with a number of +1/+1 counters on it equal to the number of lands you control.
II, III — Double the number of each kind of counter on target creature you control.

## Phyrexian Soulgorger
{3} — Snow Artifact Creature — Phyrexian Construct — 8/8 — rare
Cumulative upkeep—Sacrifice a creature. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)

## Ophiomancer
{2}{B} — Creature — Human Shaman — 2/2 — rare
At the beginning of each upkeep, if you control no Snakes, create a 1/1 black Snake creature token with deathtouch.

## Rat King, Verminister
{1}{B} — Legendary Creature — Rat Avatar — 1/1 — rare
Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, create a 1/1 black Rat creature token and put a +1/+1 counter on Rat King.
{T}, Sacrifice three Rats: Return target creature card and all other cards with the same name as that card from your graveyard to the battlefield tapped.

## Spiteful Prankster
{2}{R} — Creature — Devil — 3/2 — uncommon
During your turn, this creature has first strike.
Whenever another creature dies, this creature deals 1 damage to target player or planeswalker.

## Rakdos Riteknife
{2} — Artifact — Equipment — rare
Equipped creature gets +1/+0 for each blood counter on this Equipment and has "{T}, Sacrifice a creature: Put a blood counter on Rakdos Riteknife."
{B}{R}, Sacrifice this Equipment: Target player sacrifices a permanent of their choice for each blood counter on this Equipment.
Equip {2}

## Shessra, Death's Whisper
{2}{B}{G} — Legendary Creature — Human Elf Warlock — 1/3 — uncommon
Bewitching Whispers — When Shessra enters, target creature blocks this turn if able.
Whispers of the Grave — At the beginning of your end step, if a creature died this turn, you may pay 2 life. If you do, draw a card.

## Izzet Chronarch
{3}{U}{R} — Creature — Human Wizard — 2/2 — common
When this creature enters, return target instant or sorcery card from your graveyard to your hand.

## Mogg Raider
{R} — Creature — Goblin — 1/1 — common
Sacrifice a Goblin: Target creature gets +1/+1 until end of turn.

## Azorius Aethermage
{1}{W}{U} — Creature — Human Wizard — 1/1 — uncommon
Whenever a permanent is returned to your hand, you may pay {1}. If you do, draw a card.

## Kaho, Minamo Historian
{2}{U}{U} — Legendary Creature — Human Wizard — 2/2 — uncommon
When Kaho enters, search your library for up to three instant cards, exile them, then shuffle.
{X}, {T}: You may cast a spell with mana value X from among cards exiled with Kaho without paying its mana cost.

## Park Heights Maverick
{2}{G} — Creature — Human Soldier — 2/2 — rare
Dethrone (Whenever this creature attacks the player with the most life or tied for most life, put a +1/+1 counter on it.)
This creature can't be blocked by creatures with power 2 or less.
Whenever this creature deals combat damage to a player or dies, proliferate.

## Croaking Counterpart
{1}{G}{U} — Sorcery — rare
Create a token that's a copy of target non-Frog creature, except it's a 1/1 green Frog.
Flashback {3}{G}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Tenth District Hero
{1}{W} — Creature — Human — 2/3 — rare
{1}{W}, Collect evidence 2: This creature becomes a Human Detective with base power and toughness 4/4 and gains vigilance.
{2}{W}, Collect evidence 4: If this creature is a Detective, it becomes a legendary creature named Mileva, the Stalwart, it has base power and toughness 5/5, and it gains "Other creatures you control have indestructible."

## Fathom Mage
{2}{G}{U} — Creature — Human Wizard — 1/1 — rare
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
Whenever a +1/+1 counter is put on this creature, you may draw a card.

## Tempest Technique
{3}{W} — Enchantment — Aura — rare
Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies. Copies become tokens.)
Enchant creature you control
Enchanted creature gets +1/+1 for each enchantment you control.

## Settle Beyond Reality
{4}{W} — Sorcery — common
Choose one or both —
• Exile target creature you don't control.
• Exile target creature you control, then return it to the battlefield under its owner's control.

## Flesh Allergy
{2}{B}{B} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Destroy target creature. Its controller loses life equal to the number of creatures that died this turn.

## Oran-Rief Ooze
{2}{G} — Creature — Ooze — 2/2 — rare
When this creature enters, put a +1/+1 counter on target creature you control.
Whenever this creature attacks, put a +1/+1 counter on each attacking creature with a +1/+1 counter on it.

## Myth Realized
{W} — Enchantment — uncommon
Whenever you cast a noncreature spell, put a lore counter on this enchantment.
{2}{W}: Put a lore counter on this enchantment.
{W}: Until end of turn, this enchantment becomes a Monk Avatar creature in addition to its other types and gains "This creature's power and toughness are each equal to the number of lore counters on it."

## Samut, the Driving Force
{3}{R}{G}{W} — Legendary Creature — Human Warrior Cleric — 4/5 — rare
First strike, vigilance, haste
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
Other creatures you control get +X/+0, where X is your speed.
Noncreature spells you cast cost {X} less to cast, where X is your speed.

## Kor, Cause of Vengeance
{1}{R}{W}{B} — Legendary Creature — Klingon Warrior Officer — 4/4 — mythic
Whenever you attack, you may sacrifice another creature. If you do, draw a card, then Klingons and Warriors you control get +2/+2 until end of turn.

## Bebop, Skull & Crossbones
{1}{B} — Legendary Creature — Boar Mutant — 2/1 — rare
Partner with Rocksteady, Mutant Marauder (When this creature enters, target player may put Rocksteady into their hand from their library, then shuffle.)
Deathtouch
Whenever Bebop deals combat damage to a player, you may draw X cards, where X is the number of counters on Bebop. If you do, you lose X life.

## Pollenbright Druid
{1}{G} — Creature — Elf Druid — 1/1 — common
When this creature enters, choose one —
• Put a +1/+1 counter on target creature.
• Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Mutational Advantage
{1}{G}{U} — Instant — rare
Permanents you control with counters on them gain hexproof and indestructible until end of turn. Prevent all damage that would be dealt to those permanents this turn. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Elegy Acolyte
{2}{B}{B} — Creature — Human Cleric — 4/4 — rare
Lifelink
Whenever one or more creatures you control deal combat damage to a player, you draw a card and lose 1 life.
Void — At the beginning of your end step, if a nonland permanent left the battlefield this turn or a spell was warped this turn, create a 2/2 colorless Robot artifact creature token.

## Aron, Benalia's Ruin
{W}{W}{B} — Legendary Creature — Phyrexian Human — 3/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
{W}{B}, {T}, Sacrifice another creature: Put a +1/+1 counter on each creature you control.

## Reprocess
{2}{B}{B} — Sorcery — rare
Sacrifice any number of artifacts, creatures, and/or lands. Draw a card for each permanent sacrificed this way.

## Riveteers Ascendancy
{B}{R}{G} — Enchantment — rare
Whenever you sacrifice a creature, you may return target creature card with lesser mana value from your graveyard to the battlefield tapped. Do this only once each turn.

## Displacer Kitten
{3}{U} — Creature — Cat Beast — 2/2 — rare
Avoidance — Whenever you cast a noncreature spell, exile up to one target nonland permanent you control, then return that card to the battlefield under its owner's control.

## Razaketh, the Foulblooded
{5}{B}{B}{B} — Legendary Creature — Demon — 8/8 — mythic
Flying, trample
Pay 2 life, Sacrifice another creature: Search your library for a card, put that card into your hand, then shuffle.

## Dreadhorde Arcanist
{1}{R} — Creature — Zombie Wizard — 1/3 — rare
Trample
Whenever this creature attacks, you may cast target instant or sorcery card with mana value less than or equal to this creature's power from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

## Storm Entity
{1}{R} — Creature — Elemental — 1/1 — uncommon
Haste
This creature enters with a +1/+1 counter on it for each other spell cast this turn.

## Thorn-Thrash Viashino
{3}{R} — Creature — Lizard Warrior — 2/2 — common
Devour 2 (As this creature enters, you may sacrifice any number of creatures. It enters with twice that many +1/+1 counters on it.)
{G}: This creature gains trample until end of turn.

## Empty the Pits
{X}{X}{B}{B}{B}{B} — Instant — mythic
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Create X tapped 2/2 black Zombie creature tokens.

## Hulkling, Young Avenger
{2}{R}{R} — Legendary Creature — Kree Skrull Hero — 4/4 — rare
Flying
Whenever you cast a noncreature spell, Hulkling becomes a copy of up to one other target creature until end of turn, except his name is Hulkling, Young Avenger, he's 4/4, and he has flying and this ability.

## Tenacious Tomeseeker
{2}{U} — Creature — Human Knight — 3/2 — uncommon
Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
When this creature enters, if it was bargained, return target instant or sorcery card from your graveyard to your hand.

## Wickerfolk Thresher
{3}{G} — Artifact Creature — Scarecrow — 5/4 — uncommon
Delirium — Whenever this creature attacks, if there are four or more card types among cards in your graveyard, look at the top card of your library. If it's a land card, you may put it onto the battlefield. If you don't put the card onto the battlefield, put it into your hand.

## Twitching Doll
{1}{G} — Artifact Creature — Spider Toy — 2/2 — rare
{T}: Add one mana of any color. Put a nest counter on this creature.
{T}, Sacrifice this creature: Create a 2/2 green Spider creature token with reach for each counter on this creature. Activate only as a sorcery.

## Grim Repriser
{B}{R} — Creature — Zombie Bard — 2/2 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
{B}{R}: Return this card from your graveyard to the battlefield with a finality counter on it. Activate only if an opponent has been dealt noncombat damage this turn. (If a creature with a finality counter on it would die, exile it instead.)

## Federation Resupply
{1}{W} — Sorcery — rare
Search your library for an Aura, Equipment, or Spacecraft card, reveal it, put it into your hand, then shuffle.
Beam me up {3}{W} (You may cast this card from your graveyard for {3}{W} if you also return a creature you control to its owner's hand. Then exile this spell.)

## Ezuri, Stalker of Spheres
{2}{G}{U} — Legendary Creature — Phyrexian Elf Warrior — 3/3 — rare
When Ezuri enters, you may pay {3}. If you do, proliferate twice.
Whenever you proliferate, draw a card.

## Living Lore
{3}{U} — Creature — Avatar — */* — uncommon
As this creature enters, exile an instant or sorcery card from your graveyard.
Living Lore's power and toughness are each equal to the exiled card's mana value.
Whenever this creature deals combat damage, you may sacrifice it. If you do, you may cast the exiled card without paying its mana cost.

## Bubbling Cauldron
{2} — Artifact — uncommon
{1}, {T}, Sacrifice a creature: You gain 4 life.
{1}, {T}, Sacrifice a creature named Festering Newt: Each opponent loses 4 life. You gain life equal to the life lost this way.

## Nobody
{1}{U/R}{U/R} — Artifact Creature — Human Hero — 3/2 — common
When this creature enters, return up to one other target artifact you control to its owner's hand. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Dross Hopper
{1}{B} — Creature — Phyrexian Insect Horror — 2/1 — common
Sacrifice a creature: This creature gains flying until end of turn.

## Rite of Replication
{2}{U}{U} — Sorcery — rare
Kicker {5} (You may pay an additional {5} as you cast this spell.)
Create a token that's a copy of target creature. If this spell was kicked, create five of those tokens instead.

## Chief Miles O'Brien
{2}{U} — Legendary Creature — Human Artificer — 2/4 — rare
Seek out — Whenever you draw your second card each turn, double the number of each kind of counter on target artifact or creature you control.

## Gutter Grime
{4}{G} — Enchantment — rare
Whenever a nontoken creature you control dies, put a slime counter on this enchantment, then create a green Ooze creature token with "This token's power and toughness are each equal to the number of slime counters on Gutter Grime."

## Stella Lee, Wild Card
{1}{U}{R} — Legendary Creature — Human Rogue — 2/4 — mythic
Whenever you cast your second spell each turn, exile the top card of your library. Until the end of your next turn, you may play that card.
{T}: Copy target instant or sorcery spell you control. You may choose new targets for the copy. Activate only if you've cast three or more spells this turn.

## Yawgmoth, Thran Physician
{2}{B}{B} — Legendary Creature — Human Cleric — 2/4 — mythic
Protection from Humans
Pay 1 life, Sacrifice another creature: Put a -1/-1 counter on up to one target creature and draw a card.
{B}{B}, Discard a card: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## The Emperor of Palamecia // The Lord Master of Hell
{U}{R} — Legendary Creature — Human Noble Wizard // Legendary Creature — Demon Noble Wizard — 2/2 — uncommon
{T}: Add {U} or {R}. Spend this mana only to cast a noncreature spell.
Whenever you cast a noncreature spell, if at least four mana was spent to cast it, put a +1/+1 counter on The Emperor of Palamecia. Then if it has three or more +1/+1 counters on it, transform it. // Starfall — Whenever The Lord Master of Hell attacks, it deals X damage to each opponent, where X is the number of noncreature, nonland cards in your graveyard.

## Chorale of the Void
{3}{B} — Enchantment — Aura — rare
Enchant creature you control
Whenever enchanted creature attacks, put target creature card from defending player's graveyard onto the battlefield under your control tapped and attacking.
Void — At the beginning of your end step, sacrifice this Aura unless a nonland permanent left the battlefield this turn or a spell was warped this turn.

## Corpse Traders
{3}{B} — Creature — Human Rogue — 3/3 — uncommon
{2}{B}, Sacrifice a creature: Target opponent reveals their hand. You choose a card from it. That player discards that card. Activate only as a sorcery.

## Flood of Tears
{4}{U}{U} — Sorcery — rare
Return all nonland permanents to their owners' hands. If you return four or more nontoken permanents you control this way, you may put a permanent card from your hand onto the battlefield.

## Darklight Phoenix
{3}{B} — Creature — Phoenix — 3/2 — mythic
Flying, haste
At the beginning of combat on your turn, if two or more creatures died this turn, return this card from your graveyard to the battlefield.

## Korozda Gorgon
{3}{B}{G} — Creature — Gorgon — 2/5 — uncommon
Deathtouch
{2}, Remove a +1/+1 counter from a creature you control: Target creature gets -1/-1 until end of turn.

## Quilled Greatwurm
{4}{G}{G} — Creature — Wurm — 7/7 — mythic
Trample
Whenever a creature you control deals combat damage during your turn, put that many +1/+1 counters on it. (It must survive to get the counters.)
You may cast this card from your graveyard by removing six counters from among creatures you control in addition to paying its other costs.

## Nim Shambler
{2}{B}{B} — Creature — Zombie — 2/1 — uncommon
This creature gets +1/+0 for each artifact you control.
Sacrifice a creature: Regenerate this creature.

## Biorganic Carapace
{2}{W}{U} — Artifact — Equipment — rare
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +2/+2 and has "Whenever this creature deals combat damage to a player, draw a card for each modified creature you control." (Equipment, Auras you control, and counters are modifications.)
Equip {2}

## Khenra Spellspear // Gitaxian Spellstalker
{1}{R} — Creature — Jackal Warrior // Creature — Phyrexian Jackal — 2/2 — uncommon
Trample
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
{3}{U/P}: Transform this creature. Activate only as a sorcery. ({U/P} can be paid with either {U} or 2 life.) // Trample, ward {2}, prowess, prowess (Each instance of prowess triggers separately.)

## Aven Augur
{3}{U} — Creature — Bird Wizard — 2/2 — common
Flying
Sacrifice this creature: Return up to two target creatures to their owners' hands. Activate only during your upkeep.

## Diviner of Mist
{4}{U} — Creature — Dragon — 4/5 — rare
Flying
Whenever this creature attacks, mill four cards. You may cast an instant or sorcery spell from your graveyard with mana value 4 or less without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

## Strongarm Monk
{4}{W} — Creature — Human Monk — 3/3 — uncommon
Whenever you cast a noncreature spell, creatures you control get +1/+1 until end of turn.

## Hunting Grounds
{G}{W} — Enchantment — mythic
Threshold — As long as there are seven or more cards in your graveyard, this enchantment has "Whenever an opponent casts a spell, you may put a creature card from your hand onto the battlefield."

## Ainok Bond-Kin
{1}{W} — Creature — Dog Soldier — 2/1 — common
Outlast {1}{W} ({1}{W}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
Each creature you control with a +1/+1 counter on it has first strike.

## Kingpin, Wilson Fisk
{3}{B} — Legendary Creature — Human Villain — 3/6 — rare
Menace
Whenever you sacrifice Kingpin or another creature, create two Treasure tokens. This ability triggers only once each turn. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

## Cinderhaze Wretch
{4}{B} — Creature — Elemental Shaman — 3/2 — common
{T}: Target player discards a card. Activate only during your turn.
Put a -1/-1 counter on this creature: Untap this creature.

## Twinblade Assassins
{3}{B}{G} — Creature — Elf Assassin — 5/4 — uncommon
At the beginning of your end step, if a creature died this turn, draw a card.

## Sidisi, Undead Vizier
{3}{B}{B} — Legendary Creature — Zombie Snake — 4/6 — rare
Deathtouch
Exploit (When this creature enters, you may sacrifice a creature.)
When Sidisi exploits a creature, you may search your library for a card, put it into your hand, then shuffle.

## Charmbreaker Devils
{5}{R} — Creature — Devil — 4/4 — rare
At the beginning of your upkeep, return an instant or sorcery card at random from your graveyard to your hand.
Whenever you cast an instant or sorcery spell, this creature gets +4/+0 until end of turn.

## Pawn of Ulamog
{1}{B}{B} — Creature — Vampire Shaman — 2/2 — uncommon
Whenever this creature or another nontoken creature you control dies, you may create a 0/1 colorless Eldrazi Spawn creature token. It has "Sacrifice this token: Add {C}."

## Tura Kennerüd, Skyknight
{2}{W}{U}{U} — Legendary Creature — Human Knight — 3/3 — uncommon
Flying
Whenever you cast an instant or sorcery spell, create a 1/1 white Soldier creature token.

## Ghost Council of Orzhova
{W}{W}{B}{B} — Legendary Creature — Spirit — 4/4 — rare
When Ghost Council of Orzhova enters, target opponent loses 1 life and you gain 1 life.
{1}, Sacrifice a creature: Exile Ghost Council of Orzhova. Return it to the battlefield under its owner's control at the beginning of the next end step.

## Moldervine Reclamation
{3}{B}{G} — Enchantment — uncommon
Whenever a creature you control dies, you gain 1 life and draw a card.

## Ghitu Chronicler
{1}{R} — Creature — Human Wizard — 1/3 — common
Kicker {3}{R} (You may pay an additional {3}{R} as you cast this spell.)
When this creature enters, if it was kicked, return target instant or sorcery card from your graveyard to your hand.

## Kid Loki
{U} — Legendary Creature — God Hero Villain — 1/1 — uncommon
Each creature you control that you've put one or more +1/+1 counters on this turn has hexproof.
Whenever you draw your second card each turn, put a +1/+1 counter on Kid Loki.

## Dig Through Time
{6}{U}{U} — Instant — rare
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Look at the top seven cards of your library. Put two of them into your hand and the rest on the bottom of your library in any order.

## Pyromancer Ascension
{1}{R} — Enchantment — rare
Whenever you cast an instant or sorcery spell that has the same name as a card in your graveyard, you may put a quest counter on this enchantment.
Whenever you cast an instant or sorcery spell while this enchantment has two or more quest counters on it, you may copy that spell. You may choose new targets for the copy.

## Stunt Double
{3}{U} — Creature — Shapeshifter — 0/0 — rare
Flash
You may have this creature enter as a copy of any creature on the battlefield.

## Prehistoric Turtlesaurus
{4}{G} — Creature — Mutant Ninja Turtle Dinosaur — 4/5 — common
This spell costs {1} less to cast if you control a creature with a +1/+1 counter on it.
Vigilance (Attacking doesn't cause this creature to tap.)

## Tibor and Lumia
{2}{U}{R} — Legendary Creature — Human Wizard — 3/3 — rare
Whenever you cast a blue spell, target creature gains flying until end of turn.
Whenever you cast a red spell, Tibor and Lumia deals 1 damage to each creature without flying.

## Xathrid Demon
{3}{B}{B}{B} — Creature — Demon — 7/7 — mythic
Flying, trample
At the beginning of your upkeep, sacrifice a creature other than this creature, then each opponent loses life equal to the sacrificed creature's power. If you can't sacrifice a creature, tap this creature and you lose 7 life.

## Sokka, Tenacious Tactician
{1}{U}{R}{W} — Legendary Creature — Human Warrior Ally — 3/3 — rare
Menace, prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Other Allies you control have menace and prowess.
Whenever you cast a noncreature spell, create a 1/1 white Ally creature token.

## Popular Egotist
{2}{B} — Creature — Human Rogue — 3/2 — uncommon
{1}{B}, Sacrifice another creature or enchantment: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it.)
Whenever you sacrifice a permanent, target opponent loses 1 life and you gain 1 life.

## Estinien Varlineau
{2}{W}{B} — Legendary Creature — Elf Warrior — 3/3 — rare
Whenever you cast a noncreature spell, put a +1/+1 counter on Estinien Varlineau. It gains flying until end of turn.
At the beginning of your second main phase, you draw X cards and lose X life, where X is the number of your opponents who were dealt combat damage by Estinien Varlineau or a Dragon this turn.

## Showdown of the Skalds
{2}{R}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Exile the top four cards of your library. Until the end of your next turn, you may play those cards.
II, III — Whenever you cast a spell this turn, put a +1/+1 counter on target creature you control.

## Cast Through Time
{4}{U}{U}{U} — Enchantment — mythic
Instant and sorcery spells you control have rebound. (Exile the spell as it resolves if you cast it from your hand. At the beginning of your next upkeep, you may cast that card from exile without paying its mana cost.)

## Sovereign Okinec Ahau
{2}{G}{W} — Legendary Creature — Cat Noble — 3/4 — mythic
Ward {2}
Whenever Sovereign Okinec Ahau attacks, for each creature you control with power greater than that creature's base power, put a number of +1/+1 counters on that creature equal to the difference.

## Gigantoplasm
{3}{U} — Creature — Shapeshifter — 0/0 — rare
You may have this creature enter as a copy of any creature on the battlefield, except it has "{X}: This creature has base power and toughness X/X."

## Seer of Stolen Sight
{2}{B} — Creature — Phyrexian Warlock — 2/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Whenever one or more artifacts and/or creatures you control are put into a graveyard from the battlefield, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

## Moriok Rigger
{2}{B} — Creature — Human Rogue Rigger — 2/2 — rare
Whenever an artifact is put into a graveyard from the battlefield, you may put a +1/+1 counter on this creature.

## Devouring Swarm
{1}{B}{B} — Creature — Insect — 2/1 — common
Flying
Sacrifice a creature: This creature gets +1/+1 until end of turn.

## Wavebreak Hippocamp
{2}{U} — Enchantment Creature — Horse Fish — 2/2 — rare
Whenever you cast your first spell during each opponent's turn, draw a card.

## Fandaniel, Telophoroi Ascian
{4}{B} — Legendary Creature — Elder Wizard — 4/5 — rare
Whenever you cast an instant or sorcery spell, surveil 1.
At the beginning of your end step, each opponent may sacrifice a nontoken creature of their choice. Each opponent who doesn't loses 2 life for each instant and sorcery card in your graveyard.

## Quarry Hauler
{3}{G} — Creature — Camel — 4/3 — common
When this creature enters, for each kind of counter on target permanent, put another counter of that kind on it or remove one from it.

## Greater Harvester
{2}{B}{B}{B} — Creature — Horror — 5/6 — rare
At the beginning of your upkeep, sacrifice a permanent.
Whenever this creature deals combat damage to a player, that player sacrifices two permanents of their choice.

## Legolas, Counter of Kills
{2}{G}{U} — Legendary Creature — Elf Archer — 2/3 — uncommon
Reach
Whenever you scry, if Legolas is tapped, you may untap it. Do this only once each turn.
Whenever a creature an opponent controls dies, put a +1/+1 counter on Legolas.

## Frostpyre Arcanist
{4}{U} — Creature — Giant Wizard — 2/5 — uncommon
This spell costs {1} less to cast if you control a Giant or a Wizard.
When this creature enters, search your library for an instant or sorcery card with the same name as a card in your graveyard, reveal it, put it into your hand, then shuffle.

## Iron Man, Tony Stark
{3}{R}{R} — Legendary Artifact Creature — Human Hero — 3/3 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.)
Attacking creatures you control get +1/+0.
Whenever you cast a red spell, create a 2/1 colorless Robot Hero artifact creature token with flying.

## Contaminant Grafter
{4}{G} — Creature — Phyrexian Druid — 5/5 — rare
Trample, toxic 1
Whenever one or more creatures you control deal combat damage to one or more players, proliferate.
Corrupted — At the beginning of your end step, if an opponent has three or more poison counters, draw a card, then you may put a land card from your hand onto the battlefield.

## Tribute to Horobi // Echo of Death's Wail
{1}{B} — Enchantment — Saga // Enchantment Creature — Spirit — rare
(As this Saga enters and after your draw step, add a lore counter.)
I, II — Each opponent creates a 1/1 black Rat Rogue creature token.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Flying, haste
When this creature enters, gain control of all Rat tokens.
Whenever this creature attacks, you may sacrifice another creature. If you do, draw a card.

## Gastal Blockbuster
{2}{R} — Creature — Human Berserker — 3/2 — common
When this creature enters, you may sacrifice a creature or Vehicle. When you do, destroy target artifact an opponent controls.

## Council of Echoes
{4}{U}{U} — Creature — Spirit Advisor — 4/4 — uncommon
Flying
Descend 4 — When this creature enters, if there are four or more permanent cards in your graveyard, return up to one target nonland permanent other than this creature to its owner's hand.

## Grand Nagus Zek
{2}{B} — Legendary Creature — Ferengi Noble — 1/1 — rare
Grand Nagus Zek gets +1/+1 for each Treasure you control.
Whenever another creature dies, create a Treasure token. This ability triggers only once each turn. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Envoy of the Ancestors
{2}{W} — Creature — Human Cleric — 2/3 — uncommon
Outlast {W} ({W}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
Modified creatures you control have lifelink. (Equipment, Auras you control, and counters are modifications.)

## Lurking Skirge
{1}{B} — Enchantment — rare
When a creature is put into an opponent's graveyard from the battlefield, if this permanent is an enchantment, it becomes a 3/2 Phyrexian Imp creature with flying.

## Profaner of the Dead
{3}{U} — Creature — Snake Wizard — 3/3 — rare
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, return to their owners' hands all creatures your opponents control with toughness less than the exploited creature's toughness.

## Dai Li Censor
{1}{B} — Creature — Human Soldier Advisor — 2/1 — common
{1}, Sacrifice another creature: This creature gets +2/+2 until end of turn. Activate only once each turn.

## Escape Protocol
{1}{U} — Enchantment — uncommon
Whenever you cycle a card, you may pay {1}. When you do, exile target artifact or creature you control, then return it to the battlefield under its owner's control.

## Seton's Desire
{2}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2.
Threshold — As long as there are seven or more cards in your graveyard, all creatures able to block enchanted creature do so.

## Catacomb Sifter
{1}{B}{G} — Creature — Eldrazi Drone — 2/3 — uncommon
Devoid (This card has no color.)
When this creature enters, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."
Whenever another creature you control dies, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Airbender Ascension
{1}{W} — Enchantment — rare
When this enchantment enters, airbend up to one target creature.
Whenever a creature you control enters, put a quest counter on this enchantment.
At the beginning of your end step, if this enchantment has four or more quest counters on it, exile up to one target creature you control, then return it to the battlefield under its owner's control.

## Soulfire Grand Master
{1}{W} — Creature — Human Monk — 2/2 — mythic
Lifelink
Instant and sorcery spells you control have lifelink.
{2}{U/R}{U/R}: The next time you cast an instant or sorcery spell from your hand this turn, put that card into your hand instead of into your graveyard as it resolves.

## Rhovanion Rampager
{2}{B} — Creature — Wolf — 3/2 — rare
Whenever this creature attacks, you may sacrifice another creature. If you do, put a number of +1/+1 counters on this creature equal to the sacrificed creature's power.
When this creature dies, amass Goblins X, where X is this creature's power. (Put X +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

## Drooling Groodion
{3}{B}{B}{G} — Creature — Beast — 4/3 — uncommon
{2}{B}{G}, Sacrifice a creature: Target creature gets +2/+2 until end of turn. Another target creature gets -2/-2 until end of turn.

## Surge Conductor
{3} — Artifact Creature — Robot — 3/2 — rare
Whenever another nontoken artifact you control enters, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Kinzu of the Bleak Coven
{4}{B} — Legendary Creature — Phyrexian Vampire — 5/4 — rare
Flying
Whenever another nontoken creature you control dies, you may pay 2 life and exile it. If you do, create a token that's a copy of that creature, except it's 1/1 and has toxic 1. (Players dealt combat damage by it also get a poison counter.)

## Unity of Purpose
{3}{U} — Instant — uncommon
Support 2. (Put a +1/+1 counter on each of up to two target creatures.)
Untap each creature you control with a +1/+1 counter on it.

## Rooftop Nuisance
{2}{U} — Sorcery — common
Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell and you may choose a new target for the copy.)
Tap target creature. It doesn't untap during its controller's next untap step.
Draw a card.

## Titan Hunter
{4}{B} — Creature — Human Warrior — 4/5 — rare
At the beginning of each player's end step, if no creatures died this turn, this creature deals 4 damage to that player.
{1}{B}, Sacrifice a creature: You gain 4 life.

## Saheeli, Sublime Artificer
{1}{U/R}{U/R} — Legendary Planeswalker — Saheeli — uncommon
Whenever you cast a noncreature spell, create a 1/1 colorless Servo artifact creature token.
−2: Target artifact you control becomes a copy of another target artifact or creature you control until end of turn, except it's an artifact in addition to its other types.

## Hermes, Overseer of Elpis
{3}{U} — Legendary Creature — Elder Wizard — 2/4 — rare
Whenever you cast a noncreature spell, create a 1/1 blue Bird creature token with flying and vigilance.
Whenever you attack with one or more Birds, scry 2.

## Grim Wanderer
{1}{B} — Creature — Goblin Warlock — 5/3 — uncommon
Flash
Tragic Backstory — Cast this spell only if a creature died this turn.

## Magik, Illyana Rasputin // Darkchild, Demon Uncaged
{1}{B}{R} — Legendary Creature — Mutant Sorcerer Hero // Legendary Creature — Mutant Demon Sorcerer — 3/3 — mythic
At the beginning of your upkeep, exile the top card of your library. You may play that card this turn.
At the beginning of your end step, if you've sacrificed two or more permanents this turn, you may transform Magik. // At the beginning of your upkeep, exile cards from the top of your library until you exile a nonland card. You may play those cards this turn.
Pay 4 life: Darkchild gains indestructible until end of turn. Tap her.

## Izzet Chemister
{2}{R} — Creature — Goblin Wizard — 1/3 — rare
Haste
{R}, {T}: Exile target instant or sorcery card from your graveyard.
{1}{R}, {T}, Sacrifice this creature: Cast any number of cards exiled with this creature without paying their mana costs.

## Erebos, Bleak-Hearted
{3}{B} — Legendary Enchantment Creature — God — 5/6 — mythic
Indestructible
As long as your devotion to black is less than five, Erebos isn't a creature.
Whenever another creature you control dies, you may pay 2 life. If you do, draw a card.
{1}{B}, Sacrifice another creature: Target creature gets -2/-1 until end of turn.

## Ashnod, Flesh Mechanist
{B} — Legendary Creature — Human Artificer — 1/1 — rare
Deathtouch
Whenever Ashnod attacks, you may sacrifice another creature. If you do, create a tapped Powerstone token.
{5}, Exile a creature card from your graveyard: Create a tapped 3/3 colorless Zombie artifact creature token.

## Invasion of Segovia // Caetus, Sea Tyrant of Segovia
{2}{U} — Battle — Siege // Legendary Creature — Serpent — rare
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, create two 1/1 blue Kraken creature tokens with trample. // Noncreature spells you cast have convoke. (Your creatures can help cast those spells. Each creature you tap while casting a noncreature spell pays for {1} or one mana of that creature's color.)
At the beginning of your end step, untap up to four target creatures.

## Chained Brute
{1}{R} — Creature — Devil — 4/3 — uncommon
This creature doesn't untap during your untap step.
{1}, Sacrifice another creature: Untap this creature. Activate only during your turn.

## Elusive Otter // Grove's Bounty
{U} // {X}{G} — Creature — Otter // Sorcery — Adventure — 1/1 — rare
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Creatures with power less than this creature's power can't block it. // Distribute X +1/+1 counters among any number of target creatures you control. (Then exile this card. You may cast the creature later from exile.)

## Sorcerer Class
{U}{R} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
When this Class enters, draw two cards, then discard two cards.
{U}{R}: Level 2
Creatures you control have "{T}: Add {U} or {R}. Spend this mana only to cast an instant or sorcery spell or to gain a Class level."
{3}{U}{R}: Level 3
Whenever you cast an instant or sorcery spell, that spell deals damage to each opponent equal to the number of instant and sorcery spells you've cast this turn.

## Astral Drift
{2}{W} — Enchantment — rare
Whenever you cycle this card or cycle another card while this enchantment is on the battlefield, you may exile target creature. If you do, return that card to the battlefield under its owner's control at the beginning of the next end step.
Cycling {2}{W} ({2}{W}, Discard this card: Draw a card.)

## Cunning Breezedancer
{4}{W}{U} — Creature — Dragon — 4/4 — uncommon
Flying
Whenever you cast a noncreature spell, this creature gets +2/+2 until end of turn.

## Outlaw Stitcher
{3}{U} — Creature — Human Warlock — 1/4 — uncommon
When this creature enters, create a 2/2 blue and black Zombie Rogue creature token, then put two +1/+1 counters on that token for each spell you've cast this turn other than the first.
Plot {4}{U} (You may pay {4}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Necrogen Communion
{1}{B} — Enchantment — Aura — uncommon
Enchant creature you control
Enchanted creature has toxic 2. (Players dealt combat damage by it also get two poison counters.)
When enchanted creature dies, return that card to the battlefield under your control.

## Crackling Drake
{U}{U}{R}{R} — Creature — Drake — */4 — uncommon
Flying
Crackling Drake's power is equal to the total number of instant and sorcery cards you own in exile and in your graveyard.
When this creature enters, draw a card.

## Abzan Battle Priest
{3}{W} — Creature — Human Cleric — 3/2 — uncommon
Outlast {W} ({W}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
Each creature you control with a +1/+1 counter on it has lifelink.

## Bottomless Pool // Locker Room
{U} // {4}{U} — Enchantment — Room // Enchantment — Room — uncommon
When you unlock this door, return up to one target creature to its owner's hand.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Whenever one or more creatures you control deal combat damage to a player, draw a card.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Snooping Page
{1}{W}{B} — Creature — Human Cleric — 2/3 — uncommon
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, this creature can't be blocked this turn.
Whenever this creature deals combat damage to a player, you draw a card and lose 1 life.

## Preyseizer Dragon
{4}{R}{R} — Creature — Dragon — 4/4 — rare
Flying
Devour 2 (As this creature enters, you may sacrifice any number of creatures. It enters with twice that many +1/+1 counters on it.)
Whenever this creature attacks, it deals damage to any target equal to the number of +1/+1 counters on this creature.

## Garland, Knight of Cornelia // Chaos, the Endless
{B}{R} — Legendary Creature — Human Knight // Legendary Creature — Demon — 3/2 — uncommon
Whenever you cast a noncreature spell, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
{3}{B}{B}{R}{R}: Return this card from your graveyard to the battlefield transformed. Activate only as a sorcery. // Flying
When Chaos dies, put it on the bottom of its owner's library.

## Hazoret's Favor
{2}{R} — Enchantment — rare
At the beginning of combat on your turn, you may have target creature you control get +2/+0 and gain haste until end of turn. If you do, sacrifice it at the beginning of the next end step.

## Quintorius, Loremaster
{3}{R}{W} — Legendary Creature — Elephant Cleric — 3/5 — rare
Vigilance
At the beginning of your end step, exile target noncreature, nonland card from your graveyard. Create a 3/2 red and white Spirit creature token.
{1}{R}{W}, {T}, Sacrifice a Spirit: Choose target card exiled with Quintorius. You may cast that card this turn without paying its mana cost. If that spell would be put into a graveyard, put it on the bottom of its owner's library instead.

## Super Shredder
{1}{B} — Legendary Creature — Mutant Ninja Human — 1/1 — mythic
Menace
Whenever another permanent leaves the battlefield, put a +1/+1 counter on Super Shredder.

## Hatchery Spider
{5}{G}{G} — Creature — Spider — 5/7 — rare
Reach
Undergrowth — When you cast this spell, reveal the top X cards of your library, where X is the number of creature cards in your graveyard. You may put a green permanent card with mana value X or less from among them onto the battlefield. Put the rest on the bottom of your library in a random order.

## Black Market
{3}{B}{B} — Enchantment — rare
Whenever a creature dies, put a charge counter on this enchantment.
At the beginning of your first main phase, add {B} for each charge counter on this enchantment.

## Shimmerwing Chimera
{3}{U} — Enchantment Creature — Chimera — 3/2 — uncommon
Flying
At the beginning of your upkeep, return up to one other target enchantment you control to its owner's hand.

## Sailors' Bane
{7}{U}{U} — Creature — Dragon Turtle — 7/7 — uncommon
This spell costs {1} less to cast for each card you own in exile and in your graveyard that's an instant card, a sorcery card, or a card that has an Adventure.
Ward {4} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {4}.)

## Venerated Stormsinger
{3}{B} — Creature — Orc Cleric — 3/3 — uncommon
Mobilize 1 (Whenever this creature attacks, create a tapped and attacking 1/1 red Warrior creature token. Sacrifice it at the beginning of the next end step.)
Whenever this creature or another creature you control dies, each opponent loses 1 life and you gain 1 life.

## Rehearsed Debater
{2}{W} — Creature — Djinn Bard — 3/3 — common
Vigilance
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, this creature gets +1/+1 until end of turn.

## Echo, Perceptive Prodigy
{2}{U} — Legendary Creature — Human Hero — 1/4 — uncommon
Vigilance
{1}, {T}: Copy target activated or triggered ability you control from a creature source. You may choose new targets for the copy. (Mana abilities can't be targeted.)

## Nantuko Husk
{2}{B} — Creature — Zombie Insect — 2/2 — common
Sacrifice a creature: This creature gets +2/+2 until end of turn.

## Skeletal Swarming
{3}{B}{G} — Enchantment — rare
Each Skeleton you control has trample, attacks each combat if able, and gets +X/+0, where X is the number of other Skeletons you control.
At the beginning of your end step, create a tapped 1/1 black Skeleton creature token. If a creature died this turn, create two of those tokens instead.

## Tor Wauki the Younger
{3}{B}{R} — Legendary Creature — Human Archer — 3/3 — uncommon
Reach, lifelink
If another source you control would deal noncombat damage to a permanent or player, it deals that much damage plus 1 to that permanent or player instead.
Whenever you cast an instant or sorcery spell, Tor Wauki deals 2 damage to any target.

## Mold Folk
{1}{B} — Creature — Fungus Warrior — 1/1 — common
Lifelink
Mold Harvest — {1}, Sacrifice another creature or an artifact: Put a +1/+1 counter on this creature.

## Pristine Skywise
{4}{W}{U} — Creature — Dragon — 6/4 — rare
Flying
Whenever you cast a noncreature spell, untap this creature. It gains protection from the color of your choice until end of turn.

## Test of Priorities
{1}{U} — Instant — uncommon
Choose one —
• Power to Engines — Surveil 2, then draw a card.
• Power to Life Support — Exile target creature you control. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Meticulous Artisan
{3}{R} — Creature — Djinn Artificer — 3/3 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Relic Amulet
{2} — Artifact — uncommon
Whenever you cast an instant, sorcery, or Wizard spell, put a charge counter on this artifact.
{2}, {T}, Remove all charge counters from this artifact: It deals that much damage to target creature.

## Barrowgoyf
{2}{B} — Creature — Lhurgoyf — */1+* — rare
Deathtouch, lifelink
Barrowgoyf's power is equal to the number of card types among cards in all graveyards and its toughness is equal to that number plus 1.
Whenever this creature deals combat damage to a player, you may mill that many cards. If you do, you may put a creature card from among them into your hand.

## Phyrexian Tower
(no cost) — Legendary Land — mythic
{T}: Add {C}.
{T}, Sacrifice a creature: Add {B}{B}.

## Blistercoil Weird
{U/R} — Creature — Weird — 1/1 — uncommon
Whenever you cast an instant or sorcery spell, this creature gets +1/+1 until end of turn. Untap it.

## Ral and the Implicit Maze
{3}{R}{R} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — This Saga deals 2 damage to each creature and planeswalker your opponents control.
II — You may discard a card. If you do, exile the top two cards of your library. You may play them until the end of your next turn.
III — Create a Spellgorger Weird token. (It's a {2}{R} 2/2 Weird creature with "Whenever you cast a noncreature spell, put a +1/+1 counter on Spellgorger Weird.")

## Aberrant Researcher // Perfected Form
{3}{U} — Creature — Human Insect // Creature — Insect Horror — 3/2 — uncommon
Flying
At the beginning of your upkeep, mill a card. If an instant or sorcery card was milled this way, transform this creature. (To mill a card, put the top card of your library into your graveyard.) // Flying

## Turn to Mist
{1}{W/U} — Instant — common
Exile target creature. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Daghatar the Adamant
{3}{W} — Legendary Creature — Human Warrior — 0/0 — rare
Vigilance
Daghatar enters with four +1/+1 counters on it.
{1}{B/G}{B/G}: Move a +1/+1 counter from target creature onto a second target creature.

## Denethor, Ruling Steward
{1}{W}{B} — Legendary Creature — Human Noble — 2/4 — uncommon
At the beginning of your end step, if a creature died under your control this turn, create a 1/1 white Human Soldier creature token.
{2}, Sacrifice another creature: Each opponent loses 1 life and you gain 1 life.

## Gas Guzzler
{B} — Creature — Vampire Rogue — 2/1 — rare
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
This creature enters tapped.
Max speed — {B}, Sacrifice another creature or Vehicle: Draw a card.

## Coiling Rebirth
{3}{B}{B} — Sorcery — rare
Gift a card (You may promise an opponent a gift as you cast this spell. If you do, they draw a card before its other effects.)
Return target creature card from your graveyard to the battlefield. Then if the gift was promised and that creature isn't legendary, create a token that's a copy of that creature, except it's 1/1.
