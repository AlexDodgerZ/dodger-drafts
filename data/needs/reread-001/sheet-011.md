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

## Vault Robber
{1}{R} — Creature — Dwarf Rogue — 1/3 — common
{1}, {T}, Exile a creature card from your graveyard: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Guttersnipe
{2}{R} — Creature — Goblin Shaman — 2/2 — uncommon
Whenever you cast an instant or sorcery spell, this creature deals 2 damage to each opponent.

## Student of Ojutai
{3}{W} — Creature — Human Monk — 2/4 — common
Whenever you cast a noncreature spell, you gain 2 life.

## Storm Skreelix
{3}{U}{R} — Creature — Drake Horror — 2/4 — uncommon
Flying
Instant and sorcery spells you cast cost {1} less to cast.
Whenever you cast an instant or sorcery spell, this creature gets +2/+0 until end of turn.

## Chisei, Heart of Oceans
{2}{U}{U} — Legendary Creature — Spirit — 4/4 — rare
Flying
At the beginning of your upkeep, sacrifice Chisei unless you remove a counter from a permanent you control.

## Galvanoth
{3}{R}{R} — Creature — Beast — 3/3 — rare
At the beginning of your upkeep, you may look at the top card of your library. You may cast it without paying its mana cost if it's an instant or sorcery spell.

## Brought Back
{W}{W} — Instant — rare
Choose up to two target permanent cards in your graveyard that were put there from the battlefield this turn. Return them to the battlefield tapped.

## Kykar, Wind's Fury
{1}{U}{R}{W} — Legendary Creature — Bird Wizard — 3/3 — rare
Flying
Whenever you cast a noncreature spell, create a 1/1 white Spirit creature token with flying.
Sacrifice a Spirit: Add {R}.

## Dread Rider
{5}{B} — Creature — Spirit Knight — 3/7 — common
{1}{B}, {T}, Exile a creature card from your graveyard: Target opponent loses 3 life.

## Aberrant Mind Sorcerer
{4}{U} — Creature — Human Elf Shaman Sorcerer — 3/4 — uncommon
Psionic Spells — When this creature enters, choose target instant or sorcery card in your graveyard, then roll a d20.
1—9 | You may put that card on top of your library.
10—20 | Return that card to your hand.

## Scholar of the Lost Trove
{5}{U}{U} — Creature — Sphinx — 5/5 — rare
Flying
When this creature enters, you may cast target instant, sorcery, or artifact card from your graveyard without paying its mana cost. If an instant or sorcery spell cast this way would be put into your graveyard, exile it instead.

## Cavalier of Night
{2}{B}{B}{B} — Creature — Elemental Knight — 4/5 — mythic
Lifelink
When this creature enters, you may sacrifice another creature. When you do, destroy target creature an opponent controls.
When this creature dies, return target creature card with mana value 3 or less from your graveyard to the battlefield.

## Garna, the Bloodflame
{3}{B}{R} — Legendary Creature — Human Warrior — 3/3 — uncommon
Flash
When Garna enters, return to your hand all creature cards in your graveyard that were put there from anywhere this turn.
Other creatures you control have haste.

## Painwracker Oni
{3}{B}{B} — Creature — Demon Spirit — 5/4 — uncommon
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
At the beginning of your upkeep, sacrifice a creature if you don't control an Ogre.

## Demonic Taskmaster
{2}{B} — Creature — Demon — 4/3 — uncommon
Flying
At the beginning of your upkeep, sacrifice a creature other than this creature.

## Baloth Pup
{1}{G} — Creature — Beast — 3/1 — uncommon
This creature has trample as long as it has a +1/+1 counter on it.

## Dr. Joseph M'Benga
{2}{G}{G} — Legendary Creature — Human Doctor — 3/3 — mythic
Other creatures you control with counters on them have hexproof.
If you would put one or more counters on a creature you control, put twice that many of each of those kinds of counters on that creature instead.

## Haughty Djinn
{1}{U}{U} — Creature — Djinn — */4 — rare
Flying
Haughty Djinn's power is equal to the number of instant and sorcery cards in your graveyard.
Instant and sorcery spells you cast cost {1} less to cast.

## Offspring's Revenge
{2}{R}{W}{B} — Enchantment — rare
At the beginning of combat on your turn, exile target red, white, or black creature card from your graveyard. Create a token that's a copy of that card, except it's 1/1. It gains haste until your next turn.

## Augur of Bolas
{1}{U} — Creature — Merfolk Wizard — 1/3 — uncommon
When this creature enters, look at the top three cards of your library. You may reveal an instant or sorcery card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

## Redcap Gutter-Dweller
{2}{R}{R} — Creature — Goblin Warrior — 3/3 — rare
Menace
When this creature enters, create two 1/1 black Rat creature tokens with "This token can't block."
At the beginning of your upkeep, you may sacrifice another creature. If you do, put a +1/+1 counter on this creature and exile the top card of your library. You may play that card this turn.

## Cabal Patriarch
{3}{B}{B}{B} — Legendary Creature — Human Wizard — 5/5 — uncommon
{2}{B}, Sacrifice a creature: Target creature gets -2/-2 until end of turn.
{2}{B}, Exile a creature card from your graveyard: Target creature gets -2/-2 until end of turn.

## Conclave Mentor
{G}{W} — Creature — Centaur Cleric — 2/2 — uncommon
If one or more +1/+1 counters would be put on a creature you control, that many plus one +1/+1 counters are put on that creature instead.
When this creature dies, you gain life equal to its power.

## Retribution of the Ancients
{B} — Enchantment — rare
{B}, Remove X +1/+1 counters from among creatures you control: Target creature gets -X/-X until end of turn.

## Rayblade Trooper
{2}{W} — Creature — Human Soldier — 2/2 — uncommon
When this creature enters, put a +1/+1 counter on target creature you control.
Whenever a nontoken creature you control with a +1/+1 counter on it dies, create a 1/1 white Human Soldier creature token.
Warp {1}{W} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Another Round
{X}{X}{2}{W} — Sorcery — rare
Exile any number of creatures you control, then return them to the battlefield under their owner's control. Then repeat this process X more times.

## Exuberant Fuseling
{R} — Creature — Phyrexian Goblin Warrior — 0/1 — uncommon
Trample
This creature gets +1/+0 for each oil counter on it.
When this creature enters and whenever another creature or artifact you control is put into a graveyard from the battlefield, put an oil counter on this creature.

## Bloated Contaminator
{2}{G} — Creature — Phyrexian Beast — 4/4 — rare
Trample
Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
Whenever this creature deals combat damage to a player, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Claws of Gix
{0} — Artifact — special
{1}, Sacrifice a permanent: You gain 1 life.

## Magmatic Channeler
{1}{R} — Creature — Human Wizard — 1/3 — rare
As long as there are four or more instant and/or sorcery cards in your graveyard, this creature gets +3/+1.
{T}, Discard a card: Exile the top two cards of your library, then choose one of them. You may play that card this turn.

## Black Waltz No. 3
{2}{B}{R} — Legendary Creature — Wizard — 2/2 — uncommon
Flying, deathtouch
Whenever you cast a noncreature spell, Black Waltz No. 3 deals 2 damage to each opponent.

## Verdant Rebirth
{1}{G} — Instant — uncommon
Until end of turn, target creature gains "When this creature dies, return it to its owner's hand."
Draw a card.

## Fell Shepherd
{5}{B}{B} — Creature — Avatar — 8/6 — rare
Whenever this creature deals combat damage to a player, you may return to your hand all creature cards that were put into your graveyard from the battlefield this turn.
{B}, Sacrifice another creature: Target creature gets -2/-2 until end of turn.

## Inspiring Paladin
{2}{W} — Creature — Human Knight — 3/3 — common
During your turn, this creature has first strike. (It deals combat damage before creatures without first strike.)
During your turn, creatures you control with +1/+1 counters on them have first strike.

## Quandrix, the Proof
{4}{G}{U} — Legendary Creature — Elder Dragon — 6/6 — mythic
Flying, trample
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
Instant and sorcery spells you cast from your hand have cascade.

## Bane, Lord of Darkness
{1}{W}{U}{B} — Legendary Creature — God — 5/2 — rare
As long as your life total is less than or equal to half your starting life total, Bane has indestructible.
Whenever another nontoken creature you control dies, target opponent may have you draw a card. If they don't, you may put a creature card with equal or lesser toughness from your hand onto the battlefield.

## Gleam of Authority
{1}{W} — Enchantment — Aura — rare
Enchant creature
Enchanted creature gets +1/+1 for each +1/+1 counter on other creatures you control.
Enchanted creature has vigilance and "{W}, {T}: Bolster 1." (To bolster 1, choose a creature with the least toughness among creatures you control and put a +1/+1 counter on it.)

## Flicker of Fate
{1}{W} — Instant — common
Exile target creature or enchantment, then return it to the battlefield under its owner's control.

## Uncovered Clues
{2}{U} — Sorcery — common
Look at the top four cards of your library. You may reveal up to two instant and/or sorcery cards from among them and put the revealed cards into your hand. Put the rest on the bottom of your library in any order.

## Volshe Tideturner
{1}{U} — Creature — Merfolk Wizard — 1/3 — common
{T}: Add {U}. Spend this mana only to cast an instant or sorcery spell or a kicked spell.

## Grim Haruspex
{2}{B} — Creature — Human Wizard — 3/2 — rare
Morph {B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
Whenever another nontoken creature you control dies, draw a card.

## Piston-Fist Cyclops
{1}{U/R}{U/R} — Creature — Cyclops — 4/3 — common
Defender
As long as you've cast an instant or sorcery spell this turn, this creature can attack as though it didn't have defender.

## Kaito, Dancing Shadow
{2}{U}{B} — Legendary Planeswalker — Kaito — rare
Whenever one or more creatures you control deal combat damage to a player, you may return one of them to its owner's hand. If you do, you may activate loyalty abilities of Kaito twice this turn rather than only once.
+1: Up to one target creature can't attack or block until your next turn.
0: Draw a card.
−2: Create a 2/2 colorless Drone artifact creature token with deathtouch and "When this token leaves the battlefield, each opponent loses 2 life and you gain 2 life."

## Naru Meha, Master Wizard
{2}{U}{U} — Legendary Creature — Human Wizard — 3/3 — mythic
Flash
When Naru Meha enters, copy target instant or sorcery spell you control. You may choose new targets for the copy.
Other Wizards you control get +1/+1.

## Waterbender's Restoration
{U}{U} — Instant — Lesson — rare
As an additional cost to cast this spell, waterbend {X}. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)
Exile X target creatures you control. Return those cards to the battlefield under their owner's control at the beginning of the next end step.

## Flickering Hound
{3}{W} — Creature — Dog — 2/2 — rare
Whenever you cast a creature spell, exile up to one other target creature you control, then return that card to the battlefield under its owner's control.

## Kethek, Crucible Goliath
{2}{B}{R} — Legendary Creature — Phyrexian Beast — 4/4 — rare
At the beginning of your end step, you may sacrifice another creature. If you do, reveal cards from the top of your library until you reveal a nonlegendary creature card with lesser mana value, put it onto the battlefield, then put the rest on the bottom of your library in a random order.

## Great Hall of Starnheim
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {B}.
{W}{W}{B}, {T}, Sacrifice this land and a creature you control: Create a 4/4 white Angel Warrior creature token with flying and vigilance. Activate only as a sorcery.

## Wizard's Spellbook
{5}{U}{U} — Artifact — Book — rare
{T}: Exile target instant or sorcery card from a graveyard. Roll a d20. Activate only as a sorcery.
1—9 | Copy that card. You may cast the copy.
10—19 | Copy that card. You may cast the copy by paying {1} rather than paying its mana cost.
20 | Copy each card exiled with this artifact. You may cast any number of the copies without paying their mana costs.

## Tokka & Rahzar, Unsupervised
{2}{R} — Legendary Creature — Turtle Wolf Mutant — 3/3 — rare
First strike
Whenever another nontoken creature you control leaves the battlefield, put a +1/+1 counter on Tokka & Rahzar and create a Treasure token. This ability triggers only once each turn.

## Rakshasa Gravecaller
{4}{B} — Creature — Demon — 3/6 — uncommon
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, create two 2/2 black Zombie creature tokens.

## Hullbreaker Horror
{5}{U}{U} — Creature — Kraken Horror — 7/8 — rare
Flash
This spell can't be countered.
Whenever you cast a spell, choose up to one —
• Return target spell you don't control to its owner's hand.
• Return target nonland permanent to its owner's hand.

## Elusive Spellfist
{1}{U} — Creature — Human Monk — 1/3 — common
Whenever you cast a noncreature spell, this creature gets +1/+0 until end of turn and can't be blocked this turn.

## Elemental Expressionist
{U/R}{U/R}{U/R}{U/R} — Creature — Orc Wizard — 4/4 — rare
Magecraft — Whenever you cast or copy an instant or sorcery spell, choose target creature you control. Until end of turn, it gains "If this creature would leave the battlefield, exile it instead of putting it anywhere else" and "When this creature is put into exile, create a 4/4 blue and red Elemental creature token." (Each instance of that ability triggers separately.)

## Agent Venom
{2}{B} — Legendary Creature — Symbiote Soldier Hero — 2/3 — rare
Flash
Menace
Whenever another nontoken creature you control dies, you draw a card and lose 1 life.

## Axgard Artisan
{1}{R} — Creature — Dwarf Artificer — 2/1 — uncommon
Whenever one or more +1/+1 counters are put on this creature for the first time each turn, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Mercurial Pretender
{4}{U} — Creature — Shapeshifter — 0/0 — rare
You may have this creature enter as a copy of a creature you control, except it has "{2}{U}{U}: Return this creature to its owner's hand."

## Mortician Beetle
{B} — Creature — Insect — 1/1 — common
Whenever a player sacrifices a creature, you may put a +1/+1 counter on this creature.

## Hell's Caretaker
{3}{B} — Creature — Horror — 1/1 — rare
{T}, Sacrifice a creature: Return target creature card from your graveyard to the battlefield. Activate only during your upkeep.

## Moonsnare Specialist
{3}{U} — Creature — Human Ninja — 2/2 — common
Ninjutsu {2}{U} ({2}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
When this creature enters, return up to one target creature to its owner's hand.

## Cormela, Glamour Thief
{1}{U}{B}{R} — Legendary Creature — Vampire Rogue — 2/4 — uncommon
Haste
{1}, {T}: Add {U}{B}{R}. Spend this mana only to cast instant and/or sorcery spells.
When Cormela dies, return up to one target instant or sorcery card from your graveyard to your hand.

## Rescue, Pepper Potts
{1}{U} — Legendary Artifact Creature — Human Hero — 2/1 — uncommon
Flash
Flying
When Rescue enters, return up to one other target artifact or creature you control to its owner's hand. If it was an artifact, put a +1/+1 counter on Rescue.

## Y'shtola Rhul
{4}{U}{U} — Legendary Creature — Cat Druid — 3/5 — mythic
At the beginning of your end step, exile target creature you control, then return it to the battlefield under its owner's control. Then if it's the first end step of the turn, there is an additional end step after this step.

## Surge to Victory
{4}{R}{R} — Sorcery — rare
Exile target instant or sorcery card from your graveyard. Creatures you control get +X/+0 until end of turn, where X is that card's mana value. Whenever a creature you control deals combat damage to a player this turn, copy the exiled card. You may cast the copy without paying its mana cost.

## Blasting Station
{3} — Artifact — uncommon
{T}, Sacrifice a creature: This artifact deals 1 damage to any target.
Whenever a creature enters, you may untap this artifact.

## Jeskai Ascendancy
{U}{R}{W} — Enchantment — rare
Whenever you cast a noncreature spell, creatures you control get +1/+1 until end of turn. Untap those creatures.
Whenever you cast a noncreature spell, you may draw a card. If you do, discard a card.

## Invigorating Surge
{2}{G} — Instant — uncommon
Put a +1/+1 counter on target creature you control, then double the number of +1/+1 counters on that creature.

## Glorifier of Suffering
{2}{W} — Creature — Vampire Soldier — 3/2 — common
When this creature enters, you may sacrifice another creature or artifact. When you do, put a +1/+1 counter on each of up to two target creatures.

## April O'Neil, Human Element
{3}{U} — Legendary Creature — Human Detective — 2/5 — rare
Whenever a player casts an artifact, instant, or sorcery spell, you create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")

## Chrome Dome
{2} — Artifact Creature — Robot Ninja — 1/3 — rare
Other artifact creatures you control get +1/+0.
{5}: Create a token that's a copy of another target artifact you control. That token gains haste. Sacrifice it at the beginning of the next end step.

## Chameleon, Master of Disguise
{3}{U} — Legendary Creature — Human Shapeshifter Villain — 2/3 — uncommon
You may have Chameleon enter as a copy of a creature you control, except his name is Chameleon, Master of Disguise.
Mayhem {2}{U} (You may cast this card from your graveyard for {2}{U} if you discarded it this turn. Timing rules still apply.)

## Compleated Huntmaster
{2}{B} — Creature — Phyrexian Elf Warrior — 2/3 — uncommon
{1}, {T}, Sacrifice another creature or artifact: Incubate 3. (Create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

## Narnam Renegade
{G} — Creature — Elf Warrior — 1/2 — uncommon
Deathtouch
Revolt — This creature enters with a +1/+1 counter on it if a permanent left the battlefield under your control this turn.

## Abyssal Harvester
{1}{B}{B} — Creature — Demon Warlock — 3/2 — rare
{T}: Exile target creature card from a graveyard that was put there this turn. Create a token that's a copy of it, except it's a Nightmare in addition to its other types. Then exile all other Nightmare tokens you control.

## Grave Betrayal
{5}{B}{B} — Enchantment — rare
Whenever a creature you don't control dies, return it to the battlefield under your control with an additional +1/+1 counter on it at the beginning of the next end step. That creature is a black Zombie in addition to its other colors and types.

## Ravaging Blaze
{X}{R}{R} — Instant — uncommon
Ravaging Blaze deals X damage to target creature.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, Ravaging Blaze also deals X damage to that creature's controller.

## Vision, Spectral Synthezoid
{6}{U}{U} — Legendary Artifact Creature — Robot Hero — 2/5 — rare
Flying
Once during each of your turns, you may cast a noncreature or Robot spell from your hand without paying its mana cost.

## Thallid
{G} — Creature — Fungus — 1/1 — common
At the beginning of your upkeep, put a spore counter on this creature.
Remove three spore counters from this creature: Create a 1/1 green Saproling creature token.

## Blight Mound
{2}{B} — Enchantment — rare
Attacking Pests you control get +1/+0 and have menace.
Whenever a nontoken creature you control dies, create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."

## Chandra, Chill of Compliance
{1}{U}{U} — Legendary Planeswalker — Chandra — mythic
+1: Surveil 1. If you put a noncreature, nonland card into your graveyard this way, put that card into your hand.
+1: Add {U}. Spend this mana only to cast a noncreature spell.
−X: Tap target artifact or creature. Put X stun counters on it.
−6: You get an emblem with "Whenever you cast a spell, draw a card."

## Tidespout Tyrant
{5}{U}{U}{U} — Creature — Djinn — 5/5 — rare
Flying
Whenever you cast a spell, return target permanent to its owner's hand.

## Coruscation Mage
{1}{R} — Creature — Otter Wizard — 2/2 — uncommon
Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
Whenever you cast a noncreature spell, this creature deals 1 damage to each opponent.

## Spock, Always Your Friend
{U}{R} — Legendary Creature — Vulcan Human Scientist — 2/2 — uncommon
When Spock enters, look at the top four cards of your library. You may reveal a noncreature, nonland card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

## Cathedral Acolyte
{1}{G} — Creature — Human Cleric — 1/2 — uncommon
Each creature you control with a counter on it has ward {1}. (Whenever it becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
{T}: Put a +1/+1 counter on target creature that entered this turn.

## Controvert
{2}{U}{U} — Instant — uncommon
Counter target spell.
Recover {2}{U}{U} (When a creature is put into your graveyard from the battlefield, you may pay {2}{U}{U}. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

## Way of the Necromancer
{1}{B} — Legendary Enchantment — uncommon
When Way of the Necromancer enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
Whenever a creature you control dies, put a loyalty counter on each planeswalker you control.

## Saruman of Many Colors
{3}{W}{U}{B} — Legendary Creature — Avatar Wizard — 5/4 — mythic
Ward—Discard an enchantment, instant, or sorcery card.
Whenever you cast your second spell each turn, each opponent mills two cards. When one or more cards are milled this way, exile target enchantment, instant, or sorcery card with equal or lesser mana value than that spell from an opponent's graveyard. Copy the exiled card. You may cast the copy without paying its mana cost.

## Carnage Altar
{2} — Artifact — uncommon
{3}, Sacrifice a creature: Draw a card.

## Pitiless Carnage
{3}{B} — Sorcery — rare
Sacrifice any number of permanents you control, then draw that many cards.
Plot {1}{B}{B} (You may pay {1}{B}{B} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Bristly Bill, Spine Sower
{1}{G} — Legendary Creature — Plant Druid — 2/2 — mythic
Landfall — Whenever a land you control enters, put a +1/+1 counter on target creature.
{3}{G}{G}: Double the number of +1/+1 counters on each creature you control.

## Flesh Duplicate
{U}{U} — Creature — Shapeshifter Rebel — 0/0 — rare
You may have this creature enter as a copy of any creature on the battlefield, except it has vanishing 3 if that creature doesn't have vanishing. (A permanent with vanishing 3 enters with three time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)

## Follow the Bodies
{2}{U} — Sorcery — rare
Gravestorm (When you cast this spell, copy it for each permanent put into a graveyard from the battlefield this turn.)
Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Festive Funeral
{4}{B} — Instant — common
Target creature gets -X/-X until end of turn, where X is the number of cards in your graveyard.

## Swarm Culler
{3}{B} — Creature — Insect Warrior — 2/4 — common
Flying
Whenever this creature becomes tapped, you may sacrifice another creature or artifact. If you do, draw a card.

## Molten Lavamancer
{2}{R} — Creature — Elemental Warlock Villain — 2/3 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever a source you control deals noncombat damage to one or more of your opponents during your turn, you create a 1/1 red Elemental creature token. This ability triggers only once each turn.

## Johann, Apprentice Sorcerer
{2}{U}{R} — Legendary Creature — Human Wizard Sorcerer — 2/5 — uncommon
You may look at the top card of your library any time.
Once each turn, you may cast an instant or sorcery spell from the top of your library. (You still pay its costs. Timing rules still apply.)

## Meneldor, Swift Savior
{3}{U} — Legendary Creature — Bird Soldier — 3/3 — uncommon
Flying
Whenever Meneldor deals combat damage to a player, exile up to one target creature you own, then return it to the battlefield under your control.

## Eloise, Nephalia Sleuth
{3}{U}{B} — Legendary Creature — Human Rogue — 4/4 — mythic
Whenever another creature you control dies, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Whenever you sacrifice a token, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

## Cogwork Assembler
{3} — Artifact Creature — Assembly-Worker — 2/3 — uncommon
{7}: Create a token that's a copy of target artifact. That token gains haste. Exile it at the beginning of the next end step.

## Final Frontier
{2}{G} — Sorcery — common
Search your library for a basic land card or Planet card, put it onto the battlefield tapped, then shuffle.
Beam me up {1}{G} (You may cast this card from your graveyard for {1}{G} if you also return a creature you control to its owner's hand. Then exile this spell.)

## Contagious Vorrac
{2}{G} — Creature — Phyrexian Boar Beast — 3/3 — common
When this creature enters, look at the top four cards of your library. You may reveal a land card from among them and put it into your hand. Put the rest on the bottom of your library in a random order. If you didn't put a card into your hand this way, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Mistmeadow Witch
{1}{W/U} — Creature — Kithkin Wizard — 1/1 — uncommon
{2}{W}{U}: Exile target creature. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Not Dead After All
{B} — Instant — common
Until end of turn, target creature you control gains "When this creature dies, return it to the battlefield tapped under its owner's control, then create a Wicked Role token attached to it." (Enchanted creature gets +1/+1. When this token is put into a graveyard, each opponent loses 1 life.)

## Algae Gharial
{3}{G} — Creature — Crocodile — 1/1 — uncommon
Shroud (This creature can't be the target of spells or abilities.)
Whenever another creature dies, you may put a +1/+1 counter on this creature.

## Cauldron Haze
{1}{W/B} — Instant — uncommon
Choose any number of target creatures. Each of those creatures gains persist until end of turn. (When it dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Blood Spatter Analysis
{B}{R} — Enchantment — rare
When this enchantment enters, it deals 3 damage to target creature an opponent controls.
Whenever one or more creatures die, mill a card and put a bloodstain counter on this enchantment. Then sacrifice it if it has five or more bloodstain counters on it. When you do, return target creature card from your graveyard to your hand.

## Bedlam Reveler
{6}{R}{R} — Creature — Devil Horror — 3/4 — rare
This spell costs {1} less to cast for each instant and sorcery card in your graveyard.
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, discard your hand, then draw three cards.

## Cinder Pyromancer
{2}{R} — Creature — Elemental Shaman — 0/1 — common
{T}: This creature deals 1 damage to target player or planeswalker.
Whenever you cast a red spell, you may untap this creature.

## Trade Route Envoy
{3}{G} — Creature — Dog Soldier — 4/3 — common
When this creature enters, draw a card if you control a creature with a counter on it. If you don't draw a card this way, put a +1/+1 counter on this creature.

## H.E.R.B.I.E., Lovable Robot
{2} — Legendary Artifact Creature — Robot Scout — 1/1 — rare
Flying
At the beginning of combat on your turn, if you've cast a noncreature spell this turn, surveil 1.
{T}: Add {C}.
{1}, {T}: Add one mana of any color.

## Teval, Arbiter of Virtue
{2}{B}{G}{U} — Legendary Creature — Spirit Dragon — 6/6 — mythic
Flying, lifelink
Spells you cast have delve. (Each card you exile from your graveyard while casting those spells pays for {1}.)
Whenever you cast a spell, you lose life equal to its mana value.

## Aria of Flame
{2}{R} — Enchantment — rare
When this enchantment enters, each opponent gains 10 life.
Whenever you cast an instant or sorcery spell, put a verse counter on this enchantment, then it deals damage equal to the number of verse counters on it to target player or planeswalker.

## Spellkeeper Weird
{2}{U} — Creature — Weird — 1/4 — common
{2}, {T}, Sacrifice this creature: Return target instant or sorcery card from your graveyard to your hand.

## Pyre Rhymer // Molten Tide
{1}{R}{R} // {R} — Creature — Elemental Sorcerer // Instant — 3/3 — rare
Prowess
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Until end of turn, whenever you tap a Mountain for mana, add an additional {R}.

## Teferi's Time Twist
{1}{U} — Instant — common
Exile target permanent you control. Return that card to the battlefield under its owner's control at the beginning of the next end step. If it enters as a creature, it enters with an additional +1/+1 counter on it.

## Swift Reckoning
{1}{W} — Sorcery — uncommon
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, you may cast this spell as though it had flash. (You may cast it any time you could cast an instant.)
Destroy target tapped creature.

## Wakedancer
{2}{B} — Creature — Human Shaman — 2/2 — common
Morbid — When this creature enters, if a creature died this turn, create a 2/2 black Zombie creature token.

## Graceful Reprieve
{1}{W} — Instant — common
When target creature dies this turn, return that card to the battlefield under its owner's control.

## Mystic Crusader
{1}{W}{W} — Creature — Human Nomad Mystic — 2/1 — rare
Protection from black and from red
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1 and has flying.

## Summon: Esper Valigarmanda
{3}{R} — Enchantment Creature — Saga Drake — 3/3 — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I — Exile an instant or sorcery card from each graveyard.
II, III, IV — Add {R} for each lore counter on this Saga. You may cast an instant or sorcery card exiled with this Saga, and mana of any type can be spent to cast that spell.
Flying, haste

## Bribe Taker
{5}{G} — Creature — Rhino Warrior — 6/6 — rare
Trample
When this creature enters, for each kind of counter on permanents you control, you may put your choice of a +1/+1 counter or a counter of that kind on this creature.

## Dark Dabbling
{2}{B} — Instant — common
Regenerate target creature. Draw a card. (The next time the creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, also regenerate each other creature you control.

## Thalia and The Gitrog Monster
{1}{W}{B}{G} — Legendary Creature — Human Frog Horror — 4/4 — mythic
First strike, deathtouch
You may play an additional land on each of your turns.
Creatures and nonbasic lands your opponents control enter tapped.
Whenever Thalia and The Gitrog Monster attacks, sacrifice a creature or land, then draw a card.

## Gandalf, Goblins' Bane // Flameshape
{2}{R} // {1}{R} — Legendary Creature — Avatar Wizard // Sorcery — Adventure — 2/3 — mythic
Whenever you cast a noncreature spell, Gandalf gets +1/+1 until end of turn and deals 1 damage to each opponent. // Look at the top two cards of your library and exile them face down. For as long as they remain exiled, you may play them if you control a Wizard.

## Filigree Racer
{3}{R} — Artifact — Vehicle — 5/5 — rare
When this Vehicle enters, you get {E}{E}{E}{E} (four energy counters).
Whenever this Vehicle attacks, you may pay {E}{E}. When you do, target instant or sorcery card in your graveyard gains jump-start until end of turn. (You may cast that card from your graveyard by discarding a card in addition to paying its other costs. Then exile it.)
Crew 1

## Venser, the Sojourner
{3}{W}{U} — Legendary Planeswalker — Venser — mythic
+2: Exile target permanent you own. Return it to the battlefield under your control at the beginning of the next end step.
−1: Creatures can't be blocked this turn.
−8: You get an emblem with "Whenever you cast a spell, exile target permanent."

## The Vision and Scarlet Witch
{2}{R}{R} — Legendary Artifact Creature — Mutant Hero — 3/3 — mythic
Flying
Whenever you cast a spell, add {R} and put a +1/+1 counter on The Vision and Scarlet Witch.

## Ruthless Technomancer
{3}{B} — Creature — Human Wizard — 2/4 — rare
When this creature enters, you may sacrifice another creature you control. If you do, create a number of Treasure tokens equal to that creature's power.
{2}{B}, Sacrifice X artifacts: Return target creature card with power X or less from your graveyard to the battlefield. X can't be 0.

## Surtland Elementalist
{5}{U}{U} — Creature — Giant Wizard — 8/8 — rare
As an additional cost to cast this spell, reveal a Giant card from your hand or pay {2}.
Whenever this creature attacks, you may cast an instant or sorcery spell from your hand without paying its mana cost.

## Frenetic Sliver
{1}{U}{R} — Creature — Sliver — 2/2 — uncommon
All Slivers have "{0}: If this permanent is on the battlefield, flip a coin. If you win the flip, exile this permanent and return it to the battlefield under its owner's control at the beginning of the next end step. If you lose the flip, sacrifice it."

## Professor Onyx
{4}{B}{B} — Legendary Planeswalker — Liliana — mythic
Magecraft — Whenever you cast or copy an instant or sorcery spell, each opponent loses 2 life and you gain 2 life.
+1: You lose 1 life. Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.
−3: Each opponent sacrifices a creature with the greatest power among creatures that player controls.
−8: Each opponent may discard a card. If they don't, they lose 3 life. Repeat this process six more times.

## Betrayer's Bargain
{1}{R} — Instant — uncommon
As an additional cost to cast this spell, sacrifice a creature or enchantment or pay {2}.
Betrayer's Bargain deals 5 damage to target creature. If that creature would die this turn, exile it instead.

## Franklin Richards, Ascendant
{5}{R} — Legendary Creature — Mutant Hero — 6/6 — rare
At the beginning of combat on your turn, if you've cast a noncreature spell this turn, discover 6. (Exile cards from the top of your library until you exile a nonland card with mana value 6 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Hobblefiend
{1}{R} — Creature — Devil — 2/1 — common
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)
{1}, Sacrifice another creature: Put a +1/+1 counter on this creature.

## Aviary Mechanic
{1}{W} — Creature — Dwarf Artificer — 2/2 — common
When this creature enters, you may return another permanent you control to its owner's hand.

## The Scarlet Witch
{2}{R} — Legendary Creature — Mutant Warlock Hero — 2/3 — rare
Instant and sorcery spells you cast with mana value 4 or greater cost {X} less to cast, where X is The Scarlet Witch's power.

## Last-Ditch Effort
{R} — Instant — uncommon
Sacrifice any number of creatures. Last-Ditch Effort deals that much damage to any target.

## Ghave, Guru of Spores
{2}{W}{B}{G} — Legendary Creature — Fungus Shaman — 0/0 — mythic
Ghave enters with five +1/+1 counters on it.
{1}, Remove a +1/+1 counter from a creature you control: Create a 1/1 green Saproling creature token.
{1}, Sacrifice a creature: Put a +1/+1 counter on target creature.

## Costly Plunder
{1}{B} — Instant — common
As an additional cost to cast this spell, sacrifice an artifact or creature.
Draw two cards.

## Treason of Isengard
{2}{U} — Sorcery — common
Put up to one target instant or sorcery card from your graveyard on top of your library.
Amass Orcs 2. (To amass Orcs 2, put two +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

## Arcane Infusion
{U}{R} — Instant — uncommon
Look at the top four cards of your library. You may reveal an instant or sorcery card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
Flashback {3}{U}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Tenured Inkcaster
{4}{B} — Creature — Vampire Warlock — 2/2 — uncommon
When this creature enters, put a +1/+1 counter on target creature.
Whenever a creature you control with a +1/+1 counter on it attacks, each opponent loses 1 life and you gain 1 life.

## Reiterate
{1}{R}{R} — Instant — rare
Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
Copy target instant or sorcery spell. You may choose new targets for the copy.

## Eluge, the Shoreless Sea
{1}{U}{U}{U} — Legendary Creature — Elemental Fish — */* — mythic
Eluge's power and toughness are each equal to the number of Islands you control.
Whenever Eluge enters or attacks, put a flood counter on target land. It's an Island in addition to its other types for as long as it has a flood counter on it.
The first instant or sorcery spell you cast each turn costs {U} (or {1}) less to cast for each land you control with a flood counter on it.

## Ambrosia Whiteheart
{1}{W} — Legendary Creature — Bird — 2/2 — uncommon
Flash
When Ambrosia Whiteheart enters, you may return another permanent you control to its owner's hand.
Landfall — Whenever a land you control enters, Ambrosia Whiteheart gets +1/+0 until end of turn.

## Crackling Spellslinger
{3}{R}{R} — Creature — Human Wizard — 2/2 — rare
Flash
When this creature enters, if you cast it, the next instant or sorcery spell you cast this turn has storm. (When you cast that spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

## The Meep
{2}{B} — Legendary Creature — Alien — 0/4 — rare
Ward—Pay 3 life.
Whenever The Meep attacks, you may sacrifice another creature. If you do, creatures you control have base power and toughness X/X until end of turn, where X is the sacrificed creature's mana value.

## Cabal Therapist
{B} — Creature — Horror — 1/1 — rare
Menace
At the beginning of your first main phase, you may sacrifice a creature. When you do, choose a nonland card name, then target player reveals their hand and discards all cards with that name.

## Donnie & April, Adorkable Duo
{4}{U} — Legendary Creature — Mutant Ninja Human Turtle — 3/3 — rare
When Donnie & April enter, choose one or both. Each mode must target a different player.
• Target player draws two cards.
• Target player returns an artifact, instant, or sorcery card from their graveyard to their hand.

## Brenard, Ginger Sculptor
{1}{G}{W}{U} — Legendary Creature — Human Artificer — 3/3 — mythic
Each creature you control that's a Food or a Golem gets +2/+2 and has trample.
Whenever another nontoken creature you control dies, you may exile it. If you do, create a token that's a copy of that creature, except it's a 1/1 Food Golem artifact creature in addition to its other types and it has "{2}, {T}, Sacrifice this token: You gain 3 life."

## Heartfire
{1}{R} — Instant — common
As an additional cost to cast this spell, sacrifice a creature or planeswalker.
Heartfire deals 4 damage to any target.

## Inspired Skypainter // Maestro's Gift
{U}{R} // {3}{U}{R} — Creature — Lizard Wizard // Sorcery — 2/2 — rare
Flying
When this creature enters and whenever one or more creature tokens you control deal combat damage to a player, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Create a token that's a copy of target creature you control. That token gains haste until end of turn.

## Harvester Troll
{3}{G} — Creature — Troll — 2/3 — uncommon
When this creature enters, you may sacrifice a creature or land. If you do, put two +1/+1 counters on this creature.

## My Precious // Allure of Power
{3} // {1}{B} — Legendary Artifact — Equipment // Instant — Adventure — rare
Equipped creature has hexproof and can't be blocked.
Equip—{2}, Pay 2 life. // As an additional cost to cast this spell, sacrifice a creature.
Draw two cards.

## Uvilda, Dean of Perfection // Nassari, Dean of Expression
{2}{U} — Legendary Creature — Djinn Wizard // Legendary Creature — Efreet Shaman — 2/2 — rare
{T}: You may exile an instant or sorcery card from your hand and put three refine counters on it. It gains "At the beginning of your upkeep, if this card is exiled, remove a refine counter from it" and "When the last refine counter is removed from this card, if it's exiled, you may cast it. It costs {4} less to cast this way." // At the beginning of your upkeep, exile the top card of each opponent's library. Until end of turn, you may cast spells from among those exiled cards, and you may spend mana as though it were mana of any color to cast those spells.
Whenever you cast a spell from exile, put a +1/+1 counter on Nassari.

## Legion's Initiative
{R}{W} — Enchantment — rare
Red creatures you control get +1/+0.
White creatures you control get +0/+1.
{R}{W}, Exile this enchantment: Exile all creatures you control. At the beginning of the next combat, return those cards to the battlefield under their owner's control and those creatures gain haste until end of turn.

## Zimone and Dina
{B}{G}{U} — Legendary Creature — Human Dryad — 3/4 — mythic
Whenever you draw your second card each turn, target opponent loses 2 life and you gain 2 life.
{T}, Sacrifice another creature: Draw a card. You may put a land card from your hand onto the battlefield tapped. If you control eight or more lands, repeat this process once.

## Berta, Wise Extrapolator
{2}{G}{U} — Legendary Creature — Frog Druid — 1/4 — rare
Increment (Whenever you cast a spell, if the amount of mana you spent is greater than this creature's power or toughness, put a +1/+1 counter on this creature.)
Whenever one or more +1/+1 counters are put on Berta, add one mana of any color.
{X}, {T}: Create a 0/0 green and blue Fractal creature token and put X +1/+1 counters on it.

## Demonic Vigor
{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1.
When enchanted creature dies, return that card to its owner's hand.

## Lindblum, Industrial Regency // Mage Siege
{2}{R} — Land — Town // Instant — Adventure — rare
This land enters tapped.
{T}: Add {R}. // Create a 0/1 black Wizard creature token with "Whenever you cast a noncreature spell, this token deals 1 damage to each opponent."

## The Gitrog, Ravenous Ride
{3}{B}{G} — Legendary Creature — Frog Horror Mount — 6/5 — mythic
Trample, haste
Whenever The Gitrog deals combat damage to a player, you may sacrifice a creature that saddled it this turn. If you do, draw X cards, then put up to X land cards from your hand onto the battlefield tapped, where X is the sacrificed creature's power.
Saddle 1

## Agency Coroner
{4}{B} — Creature — Ogre Cleric — 3/6 — common
{2}{B}, Sacrifice another creature: Draw a card. If the sacrificed creature was suspected, draw two cards instead.

## Judith, Carnage Connoisseur
{3}{B}{R} — Legendary Creature — Human Shaman — 3/4 — rare
Whenever you cast an instant or sorcery spell, choose one —
• That spell gains deathtouch and lifelink.
• Create a 2/2 red Imp creature token with "When this token dies, it deals 2 damage to each opponent."

## Recon Craft Theta
{4} — Artifact — Vehicle — 4/4 — rare
Flying
When this Vehicle enters, create a 0/0 blue Alien creature token. Put a +1/+1 counter on it.
Whenever this Vehicle attacks, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
Crew 2

## Forgehammer Centurion
{2}{R} — Creature — Phyrexian Warrior — 3/2 — common
Whenever another creature or artifact you control is put into a graveyard from the battlefield, put an oil counter on this creature.
Whenever this creature attacks, you may remove two oil counters from it. When you do, target creature can't block this turn.

## Ornery Tumblewagg
{2}{G} — Creature — Brushwagg Mount — 2/2 — rare
At the beginning of combat on your turn, put a +1/+1 counter on target creature.
Whenever this creature attacks while saddled, double the number of +1/+1 counters on target creature.
Saddle 2 (Tap any number of other creatures you control with total power 2 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Felothar the Steadfast
{1}{W}{B}{G} — Legendary Creature — Human Warrior — 0/5 — mythic
Each creature you control assigns combat damage equal to its toughness rather than its power.
Creatures you control can attack as though they didn't have defender.
{3}, {T}, Sacrifice another creature: Draw cards equal to the sacrificed creature's toughness, then discard cards equal to its power.

## Mirage Phalanx
{4}{R}{R} — Creature — Human Soldier — 4/4 — rare
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as Mirage Phalanx is paired with another creature, each of those creatures has "At the beginning of combat on your turn, create a token that's a copy of this creature, except it has haste and loses soulbond. Exile it at end of combat."

## Adarkar Valkyrie
{4}{W}{W} — Snow Creature — Angel — 4/5 — rare
Flying, vigilance
{T}: When target creature other than this creature dies this turn, return that card to the battlefield under your control.

## Basri's Lieutenant
{3}{W} — Creature — Human Knight — 3/4 — rare
Vigilance, protection from multicolored
When this creature enters, put a +1/+1 counter on target creature you control.
Whenever this creature or another creature you control dies, if it had a +1/+1 counter on it, create a 2/2 white Knight creature token with vigilance.

## Light 'Em Up
{1}{R} — Sorcery — common
Casualty 2 (As you cast this spell, you may sacrifice a creature with power 2 or greater. When you do, copy this spell and you may choose a new target for the copy.)
Light 'Em Up deals 2 damage to target creature or planeswalker.

## Cauldron of Essence
{1}{B}{G} — Artifact — rare
Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.
{1}{B}{G}, {T}, Sacrifice a creature: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.

## Stomped by the Foot
{1}{B} — Instant — common
Kicker—Sacrifice an artifact or creature. (You may sacrifice an artifact or creature in addition to any other costs as you cast this spell.)
Target creature gets -2/-2 until end of turn. If this spell was kicked, that creature gets -5/-5 until end of turn instead.

## Bolg of the North
{3}{B}{R} — Legendary Creature — Goblin Soldier — 5/5 — uncommon
When Bolg enters, you may sacrifice another creature. When you do, Bolg deals damage equal to that creature's power to another target creature. If excess damage was dealt this way, amass Goblins X, where X is that excess damage. (Put X +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

## Blood Artist
{1}{B} — Creature — Vampire — 0/1 — uncommon
Whenever this creature or another creature dies, target player loses 1 life and you gain 1 life.

## Rona, Sheoldred's Faithful
{1}{U}{B}{B} — Legendary Creature — Human Wizard — 3/4 — uncommon
Whenever you cast an instant or sorcery spell, each opponent loses 1 life.
You may cast this card from your graveyard by discarding two cards in addition to paying its other costs.

## Ruric Thar, Biomagus
{4}{U}{U} — Legendary Creature — Ogre Crab Wizard — 4/6 — uncommon
Flying
Prowess, prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn twice.)
Whenever Ruric Thar becomes the target of a spell or ability an opponent controls, draw a card.

## Angelic Sleuth
{2}{W} — Creature — Angel Advisor — 2/3 — rare
Flying
Whenever another permanent you control leaves the battlefield, if it had counters on it, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## G'raha Tia
{4}{W} — Legendary Creature — Cat Archer — 3/5 — uncommon
Reach
The Allagan Eye — Whenever one or more other creatures and/or artifacts you control die, draw a card. This ability triggers only once each turn.

## Sek'Kuar, Deathkeeper
{2}{B}{R}{G} — Legendary Creature — Orc Shaman — 4/3 — rare
Whenever another nontoken creature you control dies, create a 3/1 black and red Graveborn creature token with haste.

## Rimekin Recluse
{2}{U} — Creature — Elemental Wizard — 3/2 — uncommon
When this creature enters, return up to one other target creature to its owner's hand.

## Generous Pup
{1}{W} — Creature — Dog — 2/2 — rare
Vigilance
Whenever one or more +1/+1 counters are put on this creature, put a +1/+1 counter on each other creature you control. This ability triggers only once each turn.

## Melancholic Poet
{1}{B} — Creature — Elf Bard — 2/2 — common
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, each opponent loses 1 life and you gain 1 life.

## Expressive Firedancer
{1}{R} — Creature — Human Sorcerer — 2/2 — common
Opus — Whenever you cast an instant or sorcery spell, this creature gets +1/+1 until end of turn. If five or more mana was spent to cast that spell, this creature also gains double strike until end of turn.

## Nim Deathmantle
{2} — Artifact — Equipment — rare
Equipped creature gets +2/+2, has intimidate, and is a black Zombie. (A creature with intimidate can't be blocked except by artifact creatures and/or creatures that share a color with it.)
Whenever a nontoken creature is put into your graveyard from the battlefield, you may pay {4}. If you do, return that card to the battlefield and attach this Equipment to it.
Equip {4}

## Canonized in Blood
{1}{B} — Enchantment — uncommon
At the beginning of your end step, if you descended this turn, put a +1/+1 counter on target creature you control. (You descended if a permanent card was put into your graveyard from anywhere.)
{5}{B}{B}, Sacrifice this enchantment: Create a 4/3 white and black Vampire Demon creature token with flying.

## Taigam, Master Opportunist
{1}{U} — Legendary Creature — Human Monk — 2/2 — mythic
Flurry — Whenever you cast your second spell each turn, copy it, then exile the spell you cast with four time counters on it. If it doesn't have suspend, it gains suspend. (At the beginning of its owner's upkeep, they remove a time counter. When the last is removed, they may play it without paying its mana cost. If it's a creature, it has haste.)

## Nephalia Smuggler
{U} — Creature — Human Rogue — 1/1 — uncommon
{3}{U}, {T}: Exile another target creature you control, then return that card to the battlefield under your control.

## Ulamog's Reclaimer
{4}{U} — Creature — Eldrazi Processor — 2/5 — uncommon
Devoid (This card has no color.)
When this creature enters, you may put a card an opponent owns from exile into that player's graveyard. If you do, return target instant or sorcery card from your graveyard to your hand.

## Eater of Hope
{5}{B}{B} — Creature — Demon — 6/4 — rare
Flying
{B}, Sacrifice another creature: Regenerate this creature.
{2}{B}, Sacrifice two other creatures: Destroy target creature.

## Abuelo, Ancestral Echo
{1}{W}{U} — Legendary Creature — Spirit — 2/2 — rare
Flying, ward {2}
{1}{W}{U}: Exile another target creature or artifact you control. Return it to the battlefield under its owner's control at the beginning of the next end step.

## Warrior's Blades
{2}{R}{W} — Artifact — Equipment — uncommon
When this Equipment enters, it deals 3 damage to any target and you gain 3 life.
Equipped creature gets +2/+1.
Equip {3}. This ability costs {1} less to activate for each +1/+1 counter on the creature it targets.

## Narset, Parter of Veils
{1}{U}{U} — Legendary Planeswalker — Narset — uncommon
Each opponent can't draw more than one card each turn.
−2: Look at the top four cards of your library. You may reveal a noncreature, nonland card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Mythos of Illuna
{2}{U}{U} — Sorcery — rare
Create a token that's a copy of target permanent. If {R}{G} was spent to cast this spell, instead create a token that's a copy of that permanent, except the token has "When this token enters, if it's a creature, it fights up to one target creature you don't control."

## Dual-Sun Technique
{1}{W} — Instant — uncommon
Target creature you control gains double strike until end of turn. If it has a +1/+1 counter on it, draw a card.

## Long Feng, Grand Secretariat
{1}{B/G}{B/G} — Legendary Creature — Human Advisor — 2/3 — uncommon
Whenever another creature you control or a land you control is put into a graveyard from the battlefield, put a +1/+1 counter on target creature you control.

## Centaur Garden
(no cost) — Land — uncommon
{T}: Add {G}. This land deals 1 damage to you.
Threshold — {G}, {T}, Sacrifice this land: Target creature gets +3/+3 until end of turn. Activate only if there are seven or more cards in your graveyard.

## Magmaw
{3}{R}{R} — Creature — Elemental — 4/4 — uncommon
{1}, Sacrifice a nonland permanent: This creature deals 1 damage to any target.

## The Earth Crystal
{2}{G}{G} — Legendary Artifact — rare
Green spells you cast cost {1} less to cast.
If one or more +1/+1 counters would be put on a creature you control, twice that many +1/+1 counters are put on that creature instead.
{4}{G}{G}, {T}: Distribute two +1/+1 counters among one or two target creatures you control.

## Kylox, Visionary Inventor
{5}{U}{R} — Legendary Creature — Lizard Artificer — 4/4 — rare
Menace, ward {2}, haste
Whenever Kylox attacks, sacrifice any number of other creatures, then exile the top X cards of your library, where X is their total power. You may cast any number of instant and/or sorcery spells from among the exiled cards without paying their mana costs.

## Urabrask // The Great Work
{2}{R}{R} — Legendary Creature — Phyrexian Praetor // Enchantment — Saga — 4/4 — mythic
First strike
Whenever you cast an instant or sorcery spell, Urabrask deals 1 damage to target opponent. Add {R}.
{R}: Exile Urabrask, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery and only if you've cast three or more instant and/or sorcery spells this turn. // (As this Saga enters and after your draw step, add a lore counter.)
I — This Saga deals 3 damage to target opponent and each creature they control.
II — Create three Treasure tokens.
III — Until end of turn, you may cast instant and sorcery spells from any graveyard. If a spell cast this way would be put into a graveyard, exile it instead. Exile this Saga, then return it to the battlefield (front face up).
