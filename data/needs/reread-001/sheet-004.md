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

## Adipose Offspring
{3}{W} — Creature — Alien — 2/2 — rare
Emerge {5}{W} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When this creature enters, create a 2/2 white Alien creature token. If this creature's emerge cost was paid, instead create X of those tokens, where X is the sacrificed creature's toughness.

## Halo Forager
{1}{U}{B} — Creature — Faerie Rogue — 3/1 — uncommon
Flying
When this creature enters, you may pay {X}. When you do, you may cast target instant or sorcery card with mana value X from a graveyard without paying its mana cost. If that spell would be put into a graveyard, exile it instead.

## Luxior, Giada's Gift
{1} — Legendary Artifact — Equipment — mythic
Equipped creature gets +1/+1 for each counter on it.
Equipped permanent isn't a planeswalker and is a creature in addition to its other types. (Loyalty abilities can still be activated.)
Equip planeswalker {1}
Equip {3}

## Mark of Eviction
{U} — Enchantment — Aura — uncommon
Enchant creature
At the beginning of your upkeep, return enchanted creature and all Auras attached to that creature to their owners' hands.

## Kheru Lich Lord
{3}{B}{G}{U} — Creature — Zombie Wizard — 4/4 — rare
At the beginning of your upkeep, you may pay {2}{B}. If you do, return a creature card at random from your graveyard to the battlefield. It gains flying, trample, and haste. Exile that card at the beginning of your next end step. If it would leave the battlefield, exile it instead of putting it anywhere else.

## Ranar the Ever-Watchful
{2}{W}{U} — Legendary Creature — Spirit Warrior — 2/3 — mythic
Flying, vigilance
The first card you foretell each turn costs {0} to foretell.
Whenever one or more cards are put into exile from your hand or a spell or ability you control exiles one or more permanents from the battlefield, create a 1/1 white Spirit creature token with flying.

## Crowded Crypt
{2}{B} — Artifact — rare
{T}: Add {B}.
Whenever a creature you control dies, put a corpse counter on this artifact.
{4}{B}{B}, {T}, Sacrifice this artifact: Create a 2/2 black Zombie creature token with decayed for each corpse counter on this artifact. (A creature with decayed can't block. When it attacks, sacrifice it at end of combat.)

## Scarland Thrinax
{B}{R}{G} — Creature — Lizard — 2/2 — uncommon
Sacrifice a creature: Put a +1/+1 counter on this creature.

## Eldrazi Displacer
{2}{W} — Creature — Eldrazi — 3/3 — rare
Devoid (This card has no color.)
{2}{C}: Exile another target creature, then return it to the battlefield tapped under its owner's control. ({C} represents colorless mana.)

## The Destined Black Mage
{2}{B} — Legendary Creature — Human Wizard — 3/2 — rare
Deathtouch
{B}, {T}: Another target creature you control gains deathtouch until end of turn.
Whenever you cast a noncreature spell, The Destined Black Mage deals 1 damage to each opponent. If you have a full party, it deals 3 damage to each opponent instead.

## Ice Cream Kitty
{1}{B/G} — Artifact Creature — Food Cat Mutant — 1/3 — common
{2}, Sacrifice another creature or token: Draw a card. Activate only as a sorcery.
{2}, {T}, Sacrifice this creature: You gain 3 life.

## Vanish into Memory
{2}{W}{U} — Instant — uncommon
Exile target creature. You draw cards equal to that creature's power. At the beginning of your next upkeep, return that card to the battlefield under its owner's control. If you do, discard cards equal to that creature's toughness.

## Tragic Lesson
{2}{U} — Instant — common
Draw two cards. Then discard a card unless you return a land you control to its owner's hand.

## Glistening Sphere
{3} — Artifact — rare
This artifact enters tapped.
When this artifact enters, proliferate.
{T}: Add one mana of any color.
Corrupted — {T}: Add three mana of any one color. Activate only if an opponent has three or more poison counters.

## Maw of the Obzedat
{3}{W}{B} — Creature — Thrull — 3/3 — uncommon
Sacrifice a creature: Creatures you control get +1/+1 until end of turn.

## Marang River Regent // Coil and Catch
{4}{U}{U} // {3}{U} — Creature — Dragon // Instant — Omen — 6/7 — rare
Flying
When this creature enters, return up to two other target nonland permanents to their owners' hands. // Draw three cards, then discard a card. (Then shuffle this card into its owner's library.)

## Ghitu Lavarunner
{R} — Creature — Human Wizard — 1/2 — common
As long as there are two or more instant and/or sorcery cards in your graveyard, this creature gets +1/+0 and has haste. (It can attack and {T} as soon as it comes under your control.)

## Baral, Chief of Compliance
{1}{U} — Legendary Creature — Human Wizard — 1/3 — rare
Instant and sorcery spells you cast cost {1} less to cast.
Whenever a spell or ability you control counters a spell, you may draw a card. If you do, discard a card.

## Ugin's Construct
{4} — Artifact Creature — Construct — 4/5 — uncommon
When this creature enters, sacrifice a permanent that's one or more colors.

## Howl of the Horde
{2}{R} — Sorcery — rare
When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.
Raid — If you attacked this turn, when you next cast an instant or sorcery spell this turn, copy that spell an additional time. You may choose new targets for the copy.

## Vivisection
{3}{U} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Draw three cards.

## Innkeeper's Talent
{1}{G} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
At the beginning of combat on your turn, put a +1/+1 counter on target creature you control.
{G}: Level 2
Permanents you control with counters on them have ward {1}.
{3}{G}: Level 3
If you would put one or more counters on a permanent or player, put twice that many of each of those kinds of counters on that permanent or player instead.

## Silverquill Pledgemage
{1}{W/B}{W/B} — Creature — Vampire Cleric — 3/1 — common
Magecraft — Whenever you cast or copy an instant or sorcery spell, this creature gains your choice of flying or lifelink until end of turn.

## Knighted Myr
{2}{W} — Artifact Creature — Myr Knight — 2/2 — common
{2}{W}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
Whenever one or more +1/+1 counters are put on this creature, it gains double strike until end of turn.

## Undercity Scrounger
{2}{B} — Artifact Creature — Human Rogue — 1/4 — common
{T}: Create a Treasure token. Activate only if a creature died this turn. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Peter Parker's Camera
{1} — Artifact — rare
This artifact enters with three film counters on it.
{2}, {T}, Remove a film counter from this artifact: Copy target activated or triggered ability you control. You may choose new targets for the copy.

## Soulquake
{3}{U}{U}{B}{B} — Sorcery — rare
Return all creatures on the battlefield and all creature cards in graveyards to their owners' hands.

## Scourge of Nel Toth
{5}{B}{B} — Creature — Zombie Dragon — 6/6 — rare
Flying
You may cast this creature from your graveyard by paying {B}{B} and sacrificing two creatures rather than paying its mana cost.

## Silumgar Scavenger
{4}{B} — Creature — Zombie Bird — 2/3 — common
Flying
Exploit (When this creature enters, you may sacrifice a creature.)
Whenever another creature you control dies, put a +1/+1 counter on this creature. It gains haste until end of turn if it exploited that creature.

## Phyrexian Broodlings
{1}{B}{B} — Creature — Phyrexian Minion — 2/2 — common
{1}, Sacrifice a creature: Put a +1/+1 counter on this creature.

## Mirror Room // Fractured Realm
{2}{U} // {5}{U}{U} — Enchantment — Room // Enchantment — Room — mythic
When you unlock this door, create a token that's a copy of target creature you control, except it's a Reflection in addition to its other creature types.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // If a triggered ability of a permanent you control triggers, that ability triggers an additional time.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Bartolomé del Presidio
{W}{B} — Legendary Creature — Vampire Knight — 2/1 — uncommon
Sacrifice another creature or artifact: Put a +1/+1 counter on Bartolomé del Presidio.

## Emet-Selch of the Third Seat
{2}{U}{B} — Legendary Creature — Elder Wizard — 3/4 — rare
Spells you cast from your graveyard cost {2} less to cast.
Whenever one or more opponents lose life, you may cast target instant or sorcery card from your graveyard. If that spell would be put into your graveyard, exile it instead. Do this only once each turn.

## Ruthless Knave
{2}{B} — Creature — Orc Pirate — 3/2 — uncommon
{2}{B}, Sacrifice a creature: Create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")
Sacrifice three Treasures: Draw a card.

## Dissection Tools
{5} — Artifact — Equipment — rare
When this Equipment enters, manifest dread, then attach this Equipment to that creature.
Equipped creature gets +2/+2 and has deathtouch and lifelink.
Equip—Sacrifice a creature.

## Stormclaw Rager
{1}{B}{R} — Creature — Ogre Warrior — 2/2 — uncommon
{1}, Sacrifice another creature or artifact: Put a +1/+1 counter on this creature and draw a card. Activate only as a sorcery.

## Leapfrog
{2}{U} — Creature — Frog — 3/1 — common
This creature has flying as long as you've cast an instant or sorcery spell this turn.

## Kylox's Voltstrider
{1}{U}{R} — Artifact — Vehicle — 4/4 — mythic
Collect evidence 6: This Vehicle becomes an artifact creature until end of turn.
Whenever this Vehicle attacks, you may cast an instant or sorcery spell from among cards exiled with it. If that spell would be put into a graveyard, put it on the bottom of its owner's library instead.
Crew 2

## Talent of the Telepath
{2}{U}{U} — Sorcery — rare
Target opponent reveals the top seven cards of their library. You may cast an instant or sorcery spell from among them without paying its mana cost. Then that player puts the rest into their graveyard.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, you may cast up to two instant and/or sorcery spells from among the revealed cards instead of one.

## Stirring Hopesinger
{2}{W} — Creature — Bird Bard — 1/3 — rare
Flying, lifelink
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, put a +1/+1 counter on each creature you control.

## Bone Shards
{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature or discard a card.
Destroy target creature or planeswalker.

## Loki Laufeyson
{1}{R} — Legendary Creature — God Sorcerer Villain — 2/1 — uncommon
{1}, {T}: When you next cast an instant or sorcery spell with mana value less than or equal to Loki's power this turn, copy that spell. You may choose new targets for the copy.
Power-up — {4}{R}: Put two +1/+1 counters on Loki. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

## Gowron, Eager for Battle
{2}{B}{R} — Legendary Creature — Klingon Warrior — 3/3 — rare
Whenever another creature dies, put a +1/+1 counter on Gowron.
Sacrifice another creature: Gowron gains trample until end of turn. If you sacrificed a Klingon this way, you draw a card and lose 1 life.

## Arcade Cabinet
{3} — Artifact — rare
When this artifact enters, put a +1/+1 counter on each of up to four target creatures.
{2}, {T}, Sacrifice a token: Double the number of each kind of counter on target creature.

## Spellrune Painter // Spellrune Howler
{2}{R} — Creature — Human Shaman Werewolf // Creature — Werewolf — 2/3 — uncommon
Whenever you cast an instant or sorcery spell, this creature gets +1/+1 until end of turn.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever you cast an instant or sorcery spell, this creature gets +2/+2 until end of turn.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Undercity Informer
{2}{B} — Creature — Human Rogue — 2/3 — uncommon
{1}, Sacrifice a creature: Target player reveals cards from the top of their library until they reveal a land card, then puts those cards into their graveyard.

## Roaming Ghostlight
{3}{U}{U} — Creature — Spirit — 3/2 — common
Flying
When this creature enters, return up to one target non-Spirit creature to its owner's hand.

## Nahiri's Resolve
{3}{R}{W} — Enchantment — rare
Creatures you control get +1/+0 and have haste.
At the beginning of your end step, exile any number of nontoken artifacts and/or creatures you control. Return those cards to the battlefield under their owner's control at the beginning of your next upkeep.

## War Machine, Avenging Arsenal
{4}{R} — Legendary Artifact Creature — Human Hero — 3/5 — rare
Flying
Whenever War Machine attacks, attacking modified creatures you control gain double strike until end of turn. (Equipment, Auras you control, and counters are modifications.)

## Smokestack
{4} — Artifact — rare
At the beginning of your upkeep, you may put a soot counter on this artifact.
At the beginning of each player's upkeep, that player sacrifices a permanent of their choice for each soot counter on this artifact.

## Angelic Purge
{2}{W} — Sorcery — common
As an additional cost to cast this spell, sacrifice a permanent.
Exile target artifact, creature, or enchantment.

## Wort, the Raidmother
{4}{R/G}{R/G} — Legendary Creature — Goblin Shaman — 3/3 — rare
When Wort enters, create two 1/1 red and green Goblin Warrior creature tokens.
Each red or green instant or sorcery spell you cast has conspire. (As you cast the spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose new targets for the copy.)

## Mockery of Nature
{9} — Creature — Eldrazi Beast — 6/5 — uncommon
Emerge {7}{G} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When you cast this spell, you may destroy target artifact or enchantment.

## Warrior's Resolve
{2}{W} — Enchantment — rare
Creatures you control have training. (Whenever a creature you control attacks with another creature with greater power, put a +1/+1 counter on the creature with lesser power.)
At the beginning of your end step, if you control a creature with a +1/+1 counter on it that attacked this turn, draw a card.

## Blood for the Blood God!
{8}{B}{B}{R} — Instant — rare
This spell costs {1} less to cast for each creature that died this turn.
Discard your hand, then draw eight cards. Blood for the Blood God! deals 8 damage to each opponent. Exile Blood for the Blood God!

## Formation Breaker
{1}{G} — Creature — Beast — 2/1 — uncommon
Creatures with power less than this creature's power can't block it.
As long as you control a creature with a counter on it, this creature gets +1/+2.

## Syr Konrad, the Grim
{3}{B}{B} — Legendary Creature — Human Knight — 5/4 — uncommon
Whenever another creature dies, or a creature card is put into a graveyard from anywhere other than the battlefield, or a creature card leaves your graveyard, Syr Konrad deals 1 damage to each opponent.
{1}{B}: Each player mills a card. (They each put the top card of their library into their graveyard.)

## Unrooted Ancestor
{2}{B} — Creature — Spirit Cleric — 3/2 — uncommon
Flash
{1}, Sacrifice another creature: This creature gains indestructible until end of turn. Tap it. (Damage and effects that say "destroy" don't destroy it.)

## Narset Transcendent
{2}{W}{U} — Legendary Planeswalker — Narset — mythic
+1: Look at the top card of your library. If it's a noncreature, nonland card, you may reveal it and put it into your hand.
−2: When you next cast an instant or sorcery spell from your hand this turn, it gains rebound. (Exile the spell as it resolves. At the beginning of your next upkeep, you may cast that card from exile without paying its mana cost.)
−9: You get an emblem with "Your opponents can't cast noncreature spells."

## Baron Bertram Graywater
{2}{W}{B} — Legendary Creature — Vampire Noble — 3/4 — uncommon
Whenever one or more tokens you control enter, create a 1/1 black Vampire Rogue creature token with lifelink. This ability triggers only once each turn.
{1}{B}, Sacrifice another creature or artifact: Draw a card.

## Cemetery Desecrator
{4}{B}{B} — Creature — Zombie — 4/4 — mythic
Menace
When this creature enters or dies, exile another card from a graveyard. When you do, choose one —
• Remove X counters from target permanent, where X is the mana value of the exiled card.
• Target creature an opponent controls gets -X/-X until end of turn, where X is the mana value of the exiled card.

## Copycrook
{2}{U}{U} — Creature — Shapeshifter Rogue — 0/0 — uncommon
You may have this creature enter as a copy of any creature on the battlefield, except it has "Whenever this creature attacks, it connives." (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

## Roving Actuator
{3}{R} — Artifact Creature — Robot — 3/4 — uncommon
Void — When this creature enters, if a nonland permanent left the battlefield this turn or a spell was warped this turn, exile up to one target instant or sorcery card with mana value 2 or less from your graveyard. Copy it. You may cast the copy without paying its mana cost.

## Felisa, Fang of Silverquill
{2}{W}{B} — Legendary Creature — Vampire Wizard — 3/2 — mythic
Flying
Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
Whenever a nontoken creature you control dies, if it had counters on it, create X tapped 2/1 white and black Inkling creature tokens with flying, where X is the number of counters it had on it.

## Moonblade Shinobi
{3}{U} — Creature — Human Ninja — 3/2 — common
Ninjutsu {2}{U} ({2}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever this creature deals combat damage to a player, create a 1/1 blue Illusion creature token with flying.

## Gate to the Afterlife
{3} — Artifact — uncommon
Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
{2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

## Brokers Confluence
{2}{G}{W}{U} — Instant — rare
Choose three. You may choose the same mode more than once.
• Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
• Target creature phases out. (Treat it and anything attached to it as though they don't exist until its controller's next turn.)
• Counter target activated or triggered ability.

## Undying Evil
{B} — Instant — common
Target creature gains undying until end of turn. (When it dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

## Rot Shambler
{1}{G} — Creature — Fungus — 1/1 — common
Whenever another creature you control dies, put a +1/+1 counter on this creature.

## Prismari Apprentice
{U}{R} — Creature — Human Shaman — 2/2 — uncommon
Magecraft — Whenever you cast or copy an instant or sorcery spell, this creature can't be blocked this turn. If that spell has mana value 5 or greater, put a +1/+1 counter on this creature.

## Heir of the Ancient Fang
{2}{G} — Creature — Snake Samurai — 2/3 — common
This creature enters with a +1/+1 counter on it if you control a modified creature. (Equipment, Auras you control, and counters are modifications.)

## Sunforger
{3} — Artifact — Equipment — rare
Equipped creature gets +4/+0.
{R}{W}, Unattach this Equipment: Search your library for a red or white instant card with mana value 4 or less and cast that card without paying its mana cost. Then shuffle.
Equip {3}

## This Town Ain't Big Enough
{4}{U} — Instant — uncommon
This spell costs {3} less to cast if it targets a permanent you control.
Return up to two target nonland permanents to their owners' hands.

## Thraben Sentry // Thraben Militia
{3}{W} — Creature — Human Soldier // Creature — Human Soldier — 2/2 — common
Vigilance
Whenever another creature you control dies, you may transform this creature. // Trample

## Fiend Artisan
{B/G}{B/G} — Creature — Nightmare — 1/1 — mythic
This creature gets +1/+1 for each creature card in your graveyard.
{X}{B/G}, {T}, Sacrifice another creature: Search your library for a creature card with mana value X or less, put it onto the battlefield, then shuffle. Activate only as a sorcery.

## Experimental Overload
{2}{U}{R} — Sorcery — uncommon
Create an X/X blue and red Weird creature token, where X is the number of instant and sorcery cards in your graveyard. Then you may return an instant or sorcery card from your graveyard to your hand. Exile Experimental Overload.

## Odric's Outrider
{3}{W} — Creature — Human Knight — 2/4 — uncommon
Whenever this creature or another creature you control dies, put a +1/+1 counter on target creature you control.

## Slick Imitator
{1}{U} — Creature — Ooze — 1/3 — uncommon
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
Max speed — {1}, Sacrifice this creature: Copy target spell you control. You may choose new targets for the copy. (A copy of a permanent spell becomes a token.)

## Steppe Glider
{4}{W} — Creature — Elemental — 2/4 — uncommon
Flying, vigilance
{1}{W}: Target creature with a +1/+1 counter on it gains flying and vigilance until end of turn.

## Chandra, Flame's Catalyst
{4}{R}{R} — Legendary Planeswalker — Chandra — mythic
+1: Chandra deals 3 damage to each opponent.
−2: You may cast target red instant or sorcery card from your graveyard. If that spell would be put into your graveyard, exile it instead.
−8: Discard your hand, then draw seven cards. Until end of turn, you may cast spells from your hand without paying their mana costs.

## Sally Sparrow
{2}{W}{U} — Legendary Creature — Human Detective — 2/3 — rare
You may cast creature spells as though they had flash.
Whenever one or more other creatures you control leave the battlefield, investigate. This ability triggers only once each turn. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Daemogoth Titan
{B/G}{B/G}{B/G}{B/G} — Creature — Demon — 11/10 — rare
Whenever this creature attacks or blocks, sacrifice a creature.

## Vraska, Soul of Stone
{U}{R}{W} — Legendary Creature — Gorgon Wizard — 3/3 — rare
Artifact creatures you control have vigilance.
Whenever you cast a noncreature spell, create a 1/1 colorless Sculpture Treasure artifact creature token with "{T}, Sacrifice this token: Add one mana of any color."

## Lagomos, Hand of Hatred
{1}{B}{R} — Legendary Creature — Human Shaman — 1/3 — uncommon
At the beginning of combat on your turn, create a 2/1 red Elemental creature token with trample and haste. Sacrifice it at the beginning of the next end step.
{T}: Search your library for a card, put it into your hand, then shuffle. Activate only if five or more creatures died this turn.

## Scavenging Ooze
{1}{G} — Creature — Ooze — 2/2 — rare
{G}: Exile target card from a graveyard. If it was a creature card, put a +1/+1 counter on this creature and you gain 1 life.

## Kami's Flare
{1}{R} — Instant — common
Kami's Flare deals 3 damage to target creature or planeswalker. Kami's Flare also deals 2 damage to that permanent's controller if you control a modified creature. (Equipment, Auras you control, and counters are modifications.)

## Sigil of the New Dawn
{3}{W} — Enchantment — uncommon
Whenever a creature is put into your graveyard from the battlefield, you may pay {1}{W}. If you do, return that card to your hand.

## Self-Reflection
{4}{U}{U} — Sorcery — uncommon
Create a token that's a copy of target creature you control.
Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Marcus, Mutant Mayor
{3}{G}{U} — Legendary Creature — Mutant Advisor — 4/4 — rare
Vigilance, trample
Whenever a creature you control deals combat damage to a player, draw a card if that creature has a +1/+1 counter on it. If it doesn't, put a +1/+1 counter on it.

## Steamcore Scholar
{2}{U} — Creature — Weird Detective — 2/2 — rare
Flying, vigilance
When this creature enters, draw two cards. Then discard two cards unless you discard an instant or sorcery card or a creature card with flying.

## Vraska, Golgari Queen
{2}{B}{G} — Legendary Planeswalker — Vraska — mythic
+2: You may sacrifice another permanent. If you do, you gain 1 life and draw a card.
−3: Destroy target nonland permanent with mana value 3 or less.
−9: You get an emblem with "Whenever a creature you control deals combat damage to a player, that player loses the game."

## Abundant Maw
{8} — Creature — Eldrazi Leech — 6/4 — common
Emerge {6}{B} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When you cast this spell, target opponent loses 3 life and you gain 3 life.

## Eirdu, Carrier of Dawn // Isilu, Carrier of Twilight
{3}{W}{W} — Legendary Creature — Elemental God // Legendary Creature — Elemental God — 5/5 — mythic
Flying, lifelink
Creature spells you cast have convoke. (Your creatures can help cast those spells. Each creature you tap while casting a creature spell pays for {1} or one mana of that creature's color.)
At the beginning of your first main phase, you may pay {B}. If you do, transform Eirdu. // Flying, lifelink
Each other nontoken creature you control has persist. (When it dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)
At the beginning of your first main phase, you may pay {W}. If you do, transform Isilu.

## Ygra, Eater of All
{3}{B}{G} — Legendary Creature — Elemental Cat — 6/6 — mythic
Ward—Sacrifice a Food.
Other creatures are Food artifacts in addition to their other types and have "{2}, {T}, Sacrifice this permanent: You gain 3 life."
Whenever a Food is put into a graveyard from the battlefield, put two +1/+1 counters on Ygra.

## Ogre Slumlord
{3}{B}{B} — Creature — Ogre Rogue — 3/3 — rare
Whenever another nontoken creature dies, you may create a 1/1 black Rat creature token.
Rats you control have deathtouch.

## Faramir, Field Commander
{3}{W} — Legendary Creature — Human Soldier — 3/3 — uncommon
At the beginning of your end step, if a creature died under your control this turn, draw a card.
Whenever the Ring tempts you, if you chose a creature other than Faramir as your Ring-bearer, create a 1/1 white Human Soldier creature token.

## Jin-Gitaxias // The Great Synthesis
{3}{U}{U} — Legendary Creature — Phyrexian Praetor // Enchantment — Saga — 5/5 — mythic
Ward {2}
Whenever you cast a noncreature spell with mana value 3 or greater, draw a card.
{3}{U}: Exile Jin-Gitaxias, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery and only if you have seven or more cards in hand. // (As this Saga enters and after your draw step, add a lore counter.)
I — Draw cards equal to the number of cards in your hand. You have no maximum hand size for as long as you control this Saga.
II — Return all non-Phyrexian creatures to their owners' hands.
III — You may cast any number of spells from your hand without paying their mana costs. Exile this Saga, then return it to the battlefield (front face up).

## Whirlwing Stormbrood // Dynamic Soar
{4}{U} // {2}{G} — Creature — Dragon // Sorcery — Omen — 4/3 — uncommon
Flash
Flying
You may cast sorcery spells and Dragon spells as though they had flash. // Put three +1/+1 counters on target creature you control. (Then shuffle this card into its owner's library.)

## Draconic Intervention
{2}{R}{R} — Sorcery — rare
As an additional cost to cast this spell, exile an instant or sorcery card from your graveyard.
Draconic Intervention deals X damage to each non-Dragon creature, where X is the exiled card's mana value. If a creature dealt damage this way would die this turn, exile it instead.
Exile Draconic Intervention.

## Pyroceratops
{3}{R} — Creature — Elemental Dinosaur — 2/3 — common
Trample
Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

## Werefox Bodyguard
{1}{W}{W} — Creature — Elf Fox Knight — 2/2 — rare
Flash
When this creature enters, exile up to one other target non-Fox creature until this creature leaves the battlefield.
{1}{W}, Sacrifice this creature: You gain 2 life.

## Ayli, Eternal Pilgrim
{W}{B} — Legendary Creature — Kor Cleric — 2/3 — rare
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
{1}, Sacrifice another creature: You gain life equal to the sacrificed creature's toughness.
{1}{W}{B}, Sacrifice another creature: Exile target nonland permanent. Activate only if you have at least 10 life more than your starting life total.

## Drafna, Founder of Lat-Nam
{1}{U} — Legendary Creature — Human Artificer Advisor — 2/1 — rare
{1}{U}: Return target artifact you control to its owner's hand.
{3}, {T}: Copy target artifact spell you control. (The copy becomes a token.)

## Boneyard Wurm
{1}{G} — Creature — Wurm — */* — uncommon
Boneyard Wurm's power and toughness are each equal to the number of creature cards in your graveyard.

## Mycoloth
{3}{G}{G} — Creature — Fungus — 4/4 — rare
Devour 2 (As this creature enters, you may sacrifice any number of creatures. It enters with twice that many +1/+1 counters on it.)
At the beginning of your upkeep, create a 1/1 green Saproling creature token for each +1/+1 counter on this creature.

## Attrition
{1}{B}{B} — Enchantment — rare
{B}, Sacrifice a creature: Destroy target nonblack creature.

## Slumbering Cerberus
{1}{R} — Creature — Dog — 4/2 — uncommon
This creature doesn't untap during your untap step.
Morbid — At the beginning of each end step, if a creature died this turn, untap this creature.

## Revivify
{2}{W} — Instant — rare
Roll a d20 and add the number of creature cards in your graveyard that were put there from the battlefield this turn.
1—14 | Return all creature cards in your graveyard that were put there from the battlefield this turn to your hand.
15+ | Return those cards from your graveyard to the battlefield.

## Westvale Abbey // Ormendahl, Profane Prince
(no cost) — Land // Legendary Creature — Demon — rare
{T}: Add {C}.
{5}, {T}, Pay 1 life: Create a 1/1 white and black Human Cleric creature token.
{5}, {T}, Sacrifice five creatures: Transform this land, then untap it. // Flying, lifelink, indestructible, haste

## Blaster, Combat DJ // Blaster, Morale Booster
{3}{R}{G} — Legendary Artifact Creature — Robot // Legendary Artifact — 3/3 — mythic
More Than Meets the Eye {1}{R}{G} (You may cast this card converted for {1}{R}{G}.)
Other nontoken artifact creatures and Vehicles you control have modular 1. (They enter with an additional +1/+1 counter on them. When they die, you may put their +1/+1 counters on target artifact creature.)
Whenever you put one or more +1/+1 counters on Blaster, convert it. // Modular 3
{X}, {T}: Move X +1/+1 counters from Blaster onto another target artifact. That artifact gains haste until end of turn. If Blaster has no +1/+1 counters on it, convert it. Activate only as a sorcery.

## Drownyard Behemoth
{9} — Creature — Eldrazi Crab — 5/7 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Emerge {7}{U} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
This creature has hexproof as long as it entered this turn.

## Fungal Behemoth
{3}{G} — Creature — Fungus — */* — rare
Fungal Behemoth's power and toughness are each equal to the number of +1/+1 counters on creatures you control.
Suspend X—{X}{G}{G}. X can't be 0. (Rather than cast this card from your hand, you may pay {X}{G}{G} and exile it with X time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)
Whenever a time counter is removed from this card while it's exiled, you may put a +1/+1 counter on target creature.

## Skycoach Conductor // All Aboard
{2}{U} // {U} — Creature — Bird Pilot // Instant — 2/3 — rare
Flash
Flying, vigilance
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Exile target non-Pilot creature you control, then return that card to the battlefield under its owner's control.

## Artillerize
{3}{R} — Instant — common
As an additional cost to cast this spell, sacrifice an artifact or creature.
Artillerize deals 5 damage to any target.

## Dark Apostle
{3}{R} — Creature — Astartes Warlock — 3/3 — rare
Gift of Chaos — {3}, {T}: The next noncreature spell you cast this turn has cascade. (When you cast that spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)

## Wildfire Eternal
{3}{R} — Creature — Zombie Jackal Cleric — 1/4 — rare
Afflict 4 (Whenever this creature becomes blocked, defending player loses 4 life.)
Whenever this creature attacks and isn't blocked, you may cast an instant or sorcery spell from your hand without paying its mana cost.

## Cruel Witness
{2}{U}{U} — Creature — Bird Horror — 3/3 — common
Flying
Whenever you cast a noncreature spell, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Animation Module
{1} — Artifact — rare
Whenever one or more +1/+1 counters are put on a permanent you control, you may pay {1}. If you do, create a 1/1 colorless Servo artifact creature token.
{3}, {T}: Choose a counter on target permanent or player. Give that permanent or player another counter of that kind.

## Niambi, Esteemed Speaker
{W}{U} — Legendary Creature — Human Cleric — 2/1 — rare
Flash
When Niambi enters, you may return another target creature you control to its owner's hand. If you do, you gain life equal to that creature's mana value.
{1}{W}{U}, {T}, Discard a legendary card: Draw two cards.

## Picklock Prankster // Free the Fae
{1}{U} // {1}{U} — Creature — Faerie Rogue // Instant — Adventure — 1/3 — uncommon
Flying, vigilance // Mill four cards. Then put an instant, sorcery, or Faerie card from among the milled cards into your hand.

## Nivmagus Elemental
{U/R} — Creature — Elemental — 1/2 — rare
Exile an instant or sorcery spell you control: Put two +1/+1 counters on this creature. (That spell won't resolve.)

## Nightstalker Engine
{4}{B} — Creature — Nightstalker — */3 — rare
Nightstalker Engine's power is equal to the number of creature cards in your graveyard.

## Songs of the Damned
{B} — Instant — uncommon
Add {B} for each creature card in your graveyard.

## Incubation Druid
{1}{G} — Creature — Elf Druid — 0/2 — rare
{T}: Add one mana of any type that a land you control could produce. If this creature has a +1/+1 counter on it, add three mana of that type instead.
{3}{G}{G}: Adapt 3. (If this creature has no +1/+1 counters on it, put three +1/+1 counters on it.)

## Sweet Oblivion
{1}{U} — Sorcery — uncommon
Target player mills four cards.
Escape—{3}{U}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

## June, Bounty Hunter
{1}{B} — Legendary Creature — Human Mercenary — 2/2 — uncommon
June can't be blocked as long as you've drawn two or more cards this turn.
{1}, Sacrifice another creature: Create a Clue token. Activate only during your turn. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Syndicate Infiltrator
{2}{U}{B} — Creature — Vampire Wizard — 3/3 — uncommon
Flying
As long as there are five or more mana values among cards in your graveyard, this creature gets +2/+2.

## Oni Possession
{2}{B} — Enchantment — Aura — uncommon
Enchant creature
At the beginning of your upkeep, sacrifice a creature.
Enchanted creature gets +3/+3 and has trample.
Enchanted creature is a Demon Spirit.

## Displace
{2}{U} — Instant — common
Exile up to two target creatures you control, then return those cards to the battlefield under their owner's control.

## Ojutai Exemplars
{2}{W}{W} — Creature — Human Monk — 4/4 — mythic
Whenever you cast a noncreature spell, choose one —
• Tap target creature.
• This creature gains first strike and lifelink until end of turn.
• Exile this creature, then return it to the battlefield tapped under its owner's control.

## Delney, Streetwise Lookout
{2}{W} — Legendary Creature — Human Scout — 2/2 — mythic
Creatures you control with power 2 or less can't be blocked by creatures with power 3 or greater.
If a triggered ability of a creature you control with power 2 or less triggers, that ability triggers an additional time.

## Season of Gathering
{4}{G}{G} — Sorcery — mythic
Choose up to five {P} worth of modes. You may choose the same mode more than once.
{P} — Put a +1/+1 counter on a creature you control. It gains vigilance and trample until end of turn.
{P}{P} — Choose artifact or enchantment. Destroy all permanents of the chosen type.
{P}{P}{P} — Draw cards equal to the greatest power among creatures you control.

## Samut, Tyrant of Naktamun
{1}{U} — Legendary Creature — Human Wizard — 2/1 — rare
Instant and sorcery spells you control have split second. (As long as a spell with split second is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)

## Hallowed Healer
{2}{W} — Creature — Human Cleric — 1/1 — common
{T}: Prevent the next 2 damage that would be dealt to any target this turn.
Threshold — {T}: Prevent the next 4 damage that would be dealt to any target this turn. Activate only if there are seven or more cards in your graveyard.

## Aven Courier
{1}{U} — Creature — Bird Advisor — 1/1 — rare
Flying
Whenever this creature attacks, choose a counter on a permanent you control. Put a counter of that kind on target permanent you control if it doesn't have a counter of that kind on it.

## Mystical Tutor
{U} — Instant — rare
Search your library for an instant or sorcery card, reveal it, then shuffle and put that card on top.

## Saving Grasp
{U} — Instant — common
Return target creature you own to your hand.
Flashback {W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Requiem Angel
{5}{W} — Creature — Angel — 5/5 — rare
Flying
Whenever another non-Spirit creature you control dies, create a 1/1 white Spirit creature token with flying.

## Fork
{R}{R} — Instant — rare
Copy target instant or sorcery spell, except that the copy is red. You may choose new targets for the copy.

## Child of the Volcano
{3}{R} — Creature — Elemental — 3/3 — common
Trample
At the beginning of your end step, if you descended this turn, put a +1/+1 counter on this creature. (You descended if a permanent card was put into your graveyard from anywhere.)

## Gyre Sage
{1}{G} — Creature — Elf Druid — 1/2 — rare
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
{T}: Add {G} for each +1/+1 counter on this creature.

## Wormfang Drake
{2}{U} — Creature — Nightmare Drake — 3/4 — common
Flying
When this creature enters, sacrifice it unless you exile a creature you control other than this creature.
When this creature leaves the battlefield, return the exiled card to the battlefield under its owner's control.

## Embrace Oblivion
{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice an artifact or creature.
Destroy target creature or Spacecraft.

## Cyclops Superconductor
{1}{U}{R} — Creature — Cyclops Wizard — 2/2 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, you get {E}{E}{E} (three energy counters).
When this creature dies, you may pay {E}{E}{E}. When you do, this creature deals damage equal to its power to any target.

## Acrobatic Maneuver
{2}{W} — Instant — common
Exile target creature you control, then return that card to the battlefield under its owner's control.
Draw a card.

## Bayou Groff
{1}{G} — Creature — Plant Dog — 5/4 — common
As an additional cost to cast this spell, sacrifice a creature or pay {3}.

## Invisible Woman, Sue Storm
{4}{W} — Legendary Creature — Human Hero — 2/5 — uncommon
Lifelink
Whenever you put one or more +1/+1 counters on one or more other Heroes you control, you may create a 0/4 colorless Wall creature token with defender.

## Brazen Bluff
{R}{R} — Instant — rare
Choose target noncreature spell an opponent controls. That player may exile it. If they don't, you may cast a noncreature spell from your hand without paying its mana cost.

## Thousand-Faced Shadow
{U} — Creature — Human Ninja — 1/1 — rare
Ninjutsu {2}{U}{U} ({2}{U}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Flying
When this creature enters from your hand, if it's attacking, create a token that's a copy of another target attacking creature. The token enters tapped and attacking.

## Fire Nation Salvagers
{3}{B}{B} — Creature — Human Soldier — 3/3 — rare
Menace
When this creature enters, put a +1/+1 counter on target creature or Vehicle you control.
Whenever one or more creatures you control with counters on them deal combat damage to a player, put target creature or Vehicle card from that player's graveyard onto the battlefield under your control.

## Illusionist's Stratagem
{3}{U} — Instant — uncommon
Exile up to two target creatures you control, then return those cards to the battlefield under their owner's control.
Draw a card.

## Applied Geometry
{2}{G}{U} — Sorcery — rare
Create a token that's a copy of target non-Aura permanent you control, except it's a 0/0 Fractal creature in addition to its other types. Put six +1/+1 counters on it.

## Caravan Vigil
{G} — Sorcery — common
Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
Morbid — You may put that card onto the battlefield instead of putting it into your hand if a creature died this turn.

## The Master, Formed Anew
{U}{B} — Legendary Creature — Time Lord Rogue — 0/1 — rare
Body Thief — When you cast this spell, you may exile a creature you control and put a takeover counter on it.
You may have The Master enter as a copy of a creature card in exile with a takeover counter on it.

## Abzan Ascendancy
{W}{B}{G} — Enchantment — rare
When this enchantment enters, put a +1/+1 counter on each creature you control.
Whenever a nontoken creature you control dies, create a 1/1 white Spirit creature token with flying.

## Colorstorm Stallion
{1}{U}{R} — Creature — Elemental Horse — 3/3 — rare
Ward {1}, haste
Opus — Whenever you cast an instant or sorcery spell, this creature gets +1/+1 until end of turn. If five or more mana was spent to cast that spell, create a token that's a copy of this creature.

## Crescent Island Temple
{3}{R} — Legendary Enchantment — Shrine — uncommon
When Crescent Island Temple enters, for each Shrine you control, create a 1/1 red Monk creature token with prowess. (Whenever you cast a noncreature spell, it gets +1/+1 until end of turn.)
Whenever another Shrine you control enters, create a 1/1 red Monk creature token with prowess.

## Disorder in the Court
{X}{W}{U} — Instant — rare
Exile X target creatures, then investigate X times. Return the exiled cards to the battlefield tapped under their owners' control at the beginning of the next end step. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Mister Hyde, Monster Within
{2}{G} — Legendary Creature — Human Villain — 2/2 — uncommon
At the beginning of your upkeep, choose one —
• Put a +1/+1 counter on Mister Hyde.
• Remove a counter from a creature you control. If you do, draw a card.

## Gnawing Zombie
{1}{B} — Creature — Zombie — 1/3 — common
{1}{B}, Sacrifice a creature: Target player loses 1 life and you gain 1 life.

## Gandalf of the Secret Fire
{1}{U}{R}{W} — Legendary Creature — Avatar Wizard — 3/4 — mythic
Whenever you cast an instant or sorcery spell from your hand during an opponent's turn, exile that card with three time counters on it instead of putting it into your graveyard as it resolves. Then if the exiled card doesn't have suspend, it gains suspend. (At the beginning of your upkeep, remove a time counter. When the last is removed, you may play it without paying its mana cost.)

## Caldera Hellion
{3}{R}{R} — Creature — Hellion — 3/3 — rare
Devour 1 (As this creature enters, you may sacrifice any number of creatures. It enters with that many +1/+1 counters on it.)
When this creature enters, it deals 3 damage to each creature.

## Wiccan, Young Avenger
{3}{R} — Legendary Creature — Mutant Warlock Hero — 3/3 — uncommon
Whenever you cast a noncreature spell, exile the top card of your library. Until your next end step, you may play that card.

## Narset, Enlightened Exile
{1}{U}{R}{W} — Legendary Creature — Human Monk — 3/4 — mythic
Creatures you control have prowess.
Whenever Narset attacks, exile target noncreature, nonland card with mana value less than Narset's power from a graveyard and copy it. You may cast the copy without paying its mana cost.

## Lashweed Lurker
{8} — Creature — Eldrazi Horror — 5/4 — uncommon
Emerge {5}{G}{U} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When you cast this spell, you may put target nonland permanent on top of its owner's library.

## Sprite Dragon
{U}{R} — Creature — Faerie Dragon — 1/1 — uncommon
Flying, haste
Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

## Hardened Scales
{G} — Enchantment — rare
If one or more +1/+1 counters would be put on a creature you control, that many plus one +1/+1 counters are put on it instead.

## Getaway Car
{3} — Artifact — Vehicle — 4/3 — rare
Haste
Whenever this Vehicle attacks or blocks, return up to one target creature that crewed it this turn to its owner's hand.
Crew 1

## Ivorytusk Fortress
{2}{W}{B}{G} — Creature — Elephant — 5/7 — rare
Untap each creature you control with a +1/+1 counter on it during each other player's untap step.

## Promise of Bunrei
{2}{W} — Enchantment — rare
When a creature you control dies, sacrifice this enchantment. If you do, create four 1/1 colorless Spirit creature tokens.

## Serpent of the Pass
{5}{U}{U} — Creature — Serpent — 6/5 — uncommon
If there are three or more Lesson cards in your graveyard, you may cast this spell as though it had flash.
This spell costs {1} less to cast for each noncreature, nonland card in your graveyard.

## Elder Deep-Fiend
{8} — Creature — Eldrazi Octopus — 5/6 — rare
Flash
Emerge {5}{U}{U} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When you cast this spell, tap up to four target permanents.

## Glorious Protector
{2}{W}{W} — Creature — Angel Cleric — 3/4 — rare
Flash
Flying
When this creature enters, you may exile any number of non-Angel creatures you control until this creature leaves the battlefield.
Foretell {2}{W}

## Mirror Image
{2}{U} — Creature — Shapeshifter — 0/0 — uncommon
You may have this creature enter as a copy of a creature you control.

## Supper for Spiders
{1}{B} — Instant — rare
Put onto the battlefield under your control all creature cards in your opponents' graveyards that were put there from the battlefield this turn. They are Food artifacts with "{2}, {T}, Sacrifice this artifact: You gain 3 life." (They lose all other types and subtypes.)

## Goblin Electromancer
{U}{R} — Creature — Goblin Wizard — 2/2 — common
Instant and sorcery spells you cast cost {1} less to cast.

## Warteye Witch
{2}{B} — Creature — Goblin Shaman — 3/2 — common
Whenever this creature or another creature you control dies, scry 1.

## Thancred Waters
{4}{W} — Legendary Creature — Human Warrior — 3/5 — rare
Flash
Royal Guard — When Thancred Waters enters, another target legendary permanent you control gains indestructible for as long as you control Thancred Waters.
Whenever you cast a noncreature spell, Thancred Waters gains indestructible until end of turn.

## Liliana's Devotee
{2}{B} — Creature — Human Warlock — 2/3 — uncommon
Zombies you control get +1/+0.
At the beginning of your end step, if a creature died this turn, you may pay {1}{B}. If you do, create a 2/2 black Zombie creature token.

## Savra, Queen of the Golgari
{2}{B}{G} — Legendary Creature — Elf Shaman — 2/2 — rare
Whenever you sacrifice a black creature, you may pay 2 life. If you do, each other player sacrifices a creature of their choice.
Whenever you sacrifice a green creature, you may gain 2 life.

## Bastion of Remembrance
{2}{B} — Enchantment — uncommon
When this enchantment enters, create a 1/1 white Human Soldier creature token.
Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.

## Golgari Germination
{1}{B}{G} — Enchantment — uncommon
Whenever a nontoken creature you control dies, create a 1/1 green Saproling creature token.

## Cartel Aristocrat
{W}{B} — Creature — Human Advisor — 2/2 — uncommon
Sacrifice another creature: This creature gains protection from the color of your choice until end of turn.

## Vengeful Villagers
{3}{W} — Creature — Human Citizen — 3/3 — uncommon
Whenever this creature attacks, choose target creature an opponent controls. Tap it, then you may sacrifice an artifact or creature. If you do, put a stun counter on the chosen creature. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Michelangelo, Mutant BFF
{2}{G}{G} — Legendary Creature — Mutant Ninja Turtle — 4/4 — uncommon
Each creature you control with a counter on it can't be blocked by more than one creature.
Whenever Michelangelo enters or attacks, create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")

## Eager First-Year
{1}{W} — Creature — Human Wizard — 2/2 — common
Magecraft — Whenever you cast or copy an instant or sorcery spell, this creature gets +1/+0 until end of turn.

## Caradora, Heart of Alacria
{2}{G}{W} — Legendary Creature — Human Knight — 4/2 — rare
When Caradora enters, you may search your library for a Mount or Vehicle card, reveal it, put it into your hand, then shuffle.
If one or more +1/+1 counters would be put on a creature or Vehicle you control, that many plus one +1/+1 counters are put on it instead.

## Calculated Dismissal
{2}{U} — Instant — common
Counter target spell unless its controller pays {3}.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, scry 2. (To scry 2, look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Bereaved Survivor // Dauntless Avenger
{2}{W} — Creature — Human Peasant // Creature — Human Soldier — 2/1 — uncommon
When another creature you control dies, transform this creature. // Whenever this creature attacks, return target creature card with mana value 2 or less from your graveyard to the battlefield tapped and attacking.

## Tar Fiend
{5}{B} — Creature — Elemental — 4/4 — rare
Devour 2 (As this creature enters, you may sacrifice any number of creatures. It enters with twice that many +1/+1 counters on it.)
When this creature enters, target player discards a card for each creature it devoured.

## Dominion Supervisor
{2}{G} — Creature — Vorta Doctor — 3/1 — common
When this creature enters, put a +1/+1 counter on target creature.
Creatures you control with counters on them have trample.

## Evin, Waterdeep Opportunist
{3}{B} — Legendary Creature — Human Rogue — 2/4 — rare
Menace
Ward—Sacrifice a creature.
Evin gets +2/+0 for each Treasure you control.
Whenever one or more players sacrifice one or more creatures, you create a tapped Treasure token. This ability triggers only once each turn.

## Rotting Giant
{1}{B} — Creature — Zombie Giant — 3/3 — uncommon
Whenever this creature attacks or blocks, sacrifice it unless you exile a card from your graveyard.

## Rootha, Mercurial Artist
{1}{U}{R} — Legendary Creature — Orc Shaman — 1/4 — uncommon
{2}, Return Rootha to its owner's hand: Copy target instant or sorcery spell you control. You may choose new targets for the copy.

## Release to the Wind
{2}{U} — Instant — rare
Exile target nonland permanent. For as long as that card remains exiled, its owner may cast it without paying its mana cost.

## Michelangelo, Weirdness to 11
{1}{G} — Legendary Creature — Mutant Ninja Turtle — 1/1 — rare
When Michelangelo enters, create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")
If one or more +1/+1 counters would be put on a creature you control, that many plus one +1/+1 counters are put on it instead.

## Marauding Sphinx
{3}{U}{U} — Creature — Sphinx Rogue — 3/5 — uncommon
Flying, vigilance, ward {2}
Whenever you commit a crime, surveil 2. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## Salvaging Station
{6} — Artifact — rare
{T}: Return target noncreature artifact card with mana value 1 or less from your graveyard to the battlefield.
Whenever a creature dies, you may untap this artifact.

## Tuskguard Captain
{2}{G} — Creature — Human Warrior — 2/3 — common
Outlast {G} ({G}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)
Each creature you control with a +1/+1 counter on it has trample.

## Body Count
{2}{B} — Instant — rare
Spectacle {B} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.)
Draw a card for each creature that died under your control this turn.

## Springheart Nantuko
{1}{G} — Enchantment Creature — Insect Monk — 1/1 — rare
Bestow {1}{G}
Enchanted creature gets +1/+1.
Landfall — Whenever a land you control enters, you may pay {1}{G} if this permanent is attached to a creature you control. If you do, create a token that's a copy of that creature. If you didn't create a token this way, create a 1/1 green Insect creature token.
