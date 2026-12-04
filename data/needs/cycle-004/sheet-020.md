# Needs reading sheet

Read docs/needs-brief.md first. One answer line per card, in this order:

    Card Name | need: tag, tag | want: tag, tag | why: a short clause

## Tags the engine can match

- `tokens`: Tokens.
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
- `scry`: Scry/surveil sources (computed). Need: payoffs that trigger on scry or surveil.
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
- `mana-sink`: A permanent with a reusable ability costing five or more mana, or X: something to spend spare mana on late.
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
- `sacrifice`: Fodder to sacrifice or creatures dying.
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
- `tribe-<type>`, `card:Exact_Name`, `has:type+mv<=N`, `devotion-W/U/B/R/G`; anything else after a question mark: `?plain words`

# Cards

## Collective Brutality
{1}{B} — Sorcery — rare
Escalate—Discard a card. (Pay this cost for each mode chosen beyond the first.)
Choose one or more —
• Target opponent reveals their hand. You choose an instant or sorcery card from it. That player discards that card.
• Target creature gets -2/-2 until end of turn.
• Target opponent loses 2 life and you gain 2 life.

## Slimefoot and Squee
{B}{R}{G} — Legendary Creature — Fungus Goblin — 3/3 — mythic
Whenever Slimefoot and Squee enters or attacks, create a 1/1 green Saproling creature token.
{1}{B}{R}{G}, Sacrifice a Saproling: Return this card and up to one other target creature card from your graveyard to the battlefield. Activate only as a sorcery.

## Protean Thaumaturge
{1}{U} — Creature — Human Wizard — 1/1 — rare
Constellation — Whenever an enchantment you control enters, you may have this creature become a copy of another target creature, except it has this ability.

## Naturalize
{1}{G} — Instant — common
Destroy target artifact or enchantment.

## Elderfang Venom
{2}{B}{G} — Enchantment — rare
Attacking Elves you control have deathtouch.
Whenever an Elf you control dies, each opponent loses 1 life and you gain 1 life.

## Adder-Staff Boggart
{1}{R} — Creature — Goblin Warrior — 2/1 — common
When this creature enters, clash with an opponent. If you win, put a +1/+1 counter on this creature. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Mirrormere Guardian
{2}{G} — Creature — Dwarf Soldier — 4/2 — common
When this creature dies, the Ring tempts you.

## Megatherium
{2}{G} — Creature — Beast — 4/4 — rare
Trample
When this creature enters, sacrifice it unless you pay {1} for each card in your hand.

## Arlinn Kord // Arlinn, Embraced by the Moon
{2}{R}{G} — Legendary Planeswalker — Arlinn // Legendary Planeswalker — Arlinn — mythic
+1: Until end of turn, up to one target creature gets +2/+2 and gains vigilance and haste.
0: Create a 2/2 green Wolf creature token. Transform Arlinn Kord. // +1: Creatures you control get +1/+1 and gain trample until end of turn.
−1: Arlinn deals 3 damage to any target. Transform Arlinn.
−6: You get an emblem with "Creatures you control have haste and '{T}: This creature deals damage equal to its power to any target.'"

## Catch // Release
{1}{U}{R} // {4}{R}{W} — Sorcery // Sorcery — rare
Gain control of target permanent until end of turn. Untap it. It gains haste until end of turn.
Fuse (You may cast one or both halves of this card from your hand.) // Each player sacrifices an artifact, a creature, an enchantment, a land, and a planeswalker of their choice.
Fuse (You may cast one or both halves of this card from your hand.)

## Sigiled Starfish
{1}{U} — Creature — Starfish — 0/3 — uncommon
{T}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Windfall
{2}{U} — Sorcery — uncommon
Each player discards their hand, then draws cards equal to the greatest number of cards a player discarded this way.

## Wrenn's Resolve
{1}{R} — Sorcery — common
Exile the top two cards of your library. Until the end of your next turn, you may play those cards.

## Mesmeric Sliver
{3}{U} — Creature — Sliver — 2/2 — common
All Slivers have "When this permanent enters, you may fateseal 1." (To fateseal 1, its controller looks at the top card of an opponent's library, then they may put that card on the bottom of that library.)

## Stonespeaker Crystal
{4} — Artifact — uncommon
{T}: Add {C}{C}.
{2}, {T}, Sacrifice this artifact: Exile any number of target players' graveyards. Draw a card.

## Laccolith Rig
{R} — Enchantment — Aura — common
Enchant creature
Whenever enchanted creature becomes blocked, you may have it deal damage equal to its power to target creature. If you do, the first creature assigns no combat damage this turn.

## Invasion of Zendikar // Awakened Skyclave
{3}{G} — Battle — Siege // Creature — Elemental — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle. // Vigilance, haste
As long as this creature is on the battlefield, it's a land in addition to its other types.
{T}: Add one mana of any color.

## Iron Spider, Stark Upgrade
{3} — Legendary Artifact Creature — Spider Hero — 2/3 — rare
Vigilance
{T}: Put a +1/+1 counter on each artifact creature and/or Vehicle you control.
{2}, Remove two +1/+1 counters from among artifacts you control: Draw a card.

## Ghostfire Blade
{1} — Artifact — Equipment — rare
Equipped creature gets +2/+2.
Equip {3}
This Equipment's equip ability costs {2} less to activate if it targets a colorless creature.

## Break Ties
{2}{W} — Instant — common
Choose one —
• Destroy target artifact.
• Destroy target enchantment.
• Exile target card from a graveyard.
Reinforce 1—{W} ({W}, Discard this card: Put a +1/+1 counter on target creature.)

## Rona, Herald of Invasion // Rona, Tolarian Obliterator
{1}{U} — Legendary Creature — Human Wizard // Legendary Creature — Phyrexian Wizard — 1/3 — rare
Whenever you cast a legendary spell, untap Rona.
{T}: Draw a card, then discard a card.
{5}{B/P}: Transform Rona. Activate only as a sorcery. ({B/P} can be paid with either {B} or 2 life.) // Trample
Whenever a source deals damage to Rona, that source's controller exiles a card from their hand at random. If it's a land card, you may put it onto the battlefield under your control. Otherwise, you may cast it without paying its mana cost.

## Kodama's Might
{G} — Instant — Arcane — common
Target creature gets +2/+2 until end of turn.
Splice onto Arcane {G} (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Bullwhip
{4} — Artifact — uncommon
{2}, {T}: This artifact deals 1 damage to target creature. That creature attacks this turn if able.

## Teysa Karlov
{2}{W}{B} — Legendary Creature — Human Advisor — 2/4 — rare
If a creature dying causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.
Creature tokens you control have vigilance and lifelink.

## Heroic Feast
{2}{G} — Enchantment — rare
When this enchantment enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Whenever you gain life, choose up to that many target creatures you control. Put a +1/+1 counter on each of them.

## Grell Philosopher
{2}{U} — Creature — Horror Wizard — 1/4 — rare
Aberrant Tinkering — When this creature enters and at the beginning of your upkeep, each Horror you control gains all activated abilities of target artifact an opponent controls until end of turn. You may spend blue mana as though it were mana of any color to activate those abilities.

## Meddling Youths
{3}{R}{W} — Creature — Human Detective — 4/5 — uncommon
Haste
Whenever you attack with three or more creatures, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Instill Infection
{3}{B} — Instant — common
Put a -1/-1 counter on target creature.
Draw a card.

## Words of Wilding
{2}{G} — Enchantment — rare
{1}: The next time you would draw a card this turn, create a 2/2 green Bear creature token instead.

## Dazzling Denial
{1}{U} — Instant — common
Counter target spell unless its controller pays {2}. If you control a Bird, counter that spell unless its controller pays {4} instead.

## Razing Snidd
{4}{B}{R} — Creature — Beast — 3/3 — uncommon
When this creature enters, return a black or red creature you control to its owner's hand.
When this creature enters, each player sacrifices a land of their choice.

## Basilisk Collar
{1} — Artifact — Equipment — rare
Equipped creature has deathtouch and lifelink. (Any amount of damage it deals to a creature is enough to destroy it. Damage dealt by this creature also causes you to gain that much life.)
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## EPF Point Squad
{1}{R/W}{R/W} — Creature — Human Soldier — 2/1 — common
Alliance — Whenever another creature you control enters, put a +1/+1 counter on this creature.

## Prize Pig
{1}{G} — Creature — Boar — 0/3 — rare
Whenever you gain life, put that many ribbon counters on this creature. Then if there are three or more ribbon counters on this creature, remove those counters and untap it.
{T}: Add one mana of any color.

## Junkyo Bell
{4} — Artifact — rare
At the beginning of your upkeep, you may have target creature you control get +X/+X until end of turn, where X is the number of creatures you control. If you do, sacrifice that creature at the beginning of the next end step.

## Stalking Yeti
{2}{R}{R} — Snow Creature — Yeti — 3/3 — uncommon
When this creature enters, if it's on the battlefield, it deals damage equal to its power to target creature an opponent controls and that creature deals damage equal to its power to this creature.
{2}{S}: Return this creature to its owner's hand. Activate only as a sorcery. ({S} can be paid with one mana from a snow source.)

## Temporal Firestorm
{3}{R}{R} — Sorcery — rare
Kicker {1}{W} and/or {1}{U} (You may pay an additional {1}{W} and/or {1}{U} as you cast this spell.)
Choose up to X creatures and/or planeswalkers you control, where X is the number of times this spell was kicked. Those permanents phase out.
Temporal Firestorm deals 5 damage to each creature and each planeswalker.

## Thrash of Raptors
{3}{R} — Creature — Dinosaur — 3/3 — common
As long as you control another Dinosaur, this creature gets +2/+0 and has trample.

## Belligerent of the Ball
{2}{R} — Creature — Ogre Warrior — 3/3 — uncommon
Celebration — At the beginning of combat on your turn, if two or more nonland permanents entered the battlefield under your control this turn, target creature you control gets +1/+0 and gains menace until end of turn. (It can't be blocked except by two or more creatures.)

## Joven and Chandler
{2}{R}{R}{R} — Legendary Creature — Human Rogue — 3/3 — rare
Whenever an artifact is put into a graveyard from the battlefield, put a number of +1/+1 counters equal to that artifact's mana value on Joven and Chandler.
{R}{R}{R}, {T}: Gain control of target artifact until end of turn. Untap it. It gains haste until end of turn.

## Kraul Harpooner
{1}{G} — Creature — Insect Warrior — 3/2 — uncommon
Reach
Undergrowth — When this creature enters, choose up to one target creature you don't control with flying. This creature gets +X/+0 until end of turn, where X is the number of creature cards in your graveyard, then you may have this creature fight that creature.

## Subterranean Shambler
{3}{R} — Creature — Elemental — 2/3 — common
Echo {3}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature enters or leaves the battlefield, it deals 1 damage to each creature without flying.

## Carnelian Orb of Dragonkind
{2}{R} — Artifact — common
{T}: Add {R}. If that mana is spent on a Dragon creature spell, it gains haste until end of turn.

## Stray from History
{2}{B} — Sorcery — common
Choose one —
• Rewrite the Past — Return one or two target creature and/or Spacecraft cards from your graveyard to your hand.
• Repair the Timeline — Target opponent reveals their hand. You choose a nonland card from it. Exile that card.

## Thriving Turtle
{U} — Creature — Turtle — 0/3 — common
When this creature enters, you get {E}{E} (two energy counters).
Whenever this creature attacks, you may pay {E}{E}. If you do, put a +1/+1 counter on it.

## Windreaver
{3}{W}{U} — Creature — Elemental — 1/3 — rare
Flying
{W}: This creature gains vigilance until end of turn.
{W}: This creature gets +0/+1 until end of turn.
{U}: Switch this creature's power and toughness until end of turn.
{U}: Return this creature to its owner's hand.

## Perrie, the Pulverizer
{1}{G}{W}{U} — Legendary Creature — Rhino Soldier — 3/3 — mythic
When Perrie enters, put a shield counter on target creature. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)
Whenever Perrie attacks, target creature you control gains trample and gets +X/+X until end of turn, where X is the number of different kinds of counters among permanents you control.

## Pirated Copy
{4}{U} — Creature — Shapeshifter Pirate — 0/0 — mythic
You may have this creature enter as a copy of any creature on the battlefield, except it's a Pirate in addition to its other types and it has "Whenever this creature or another creature with the same name deals combat damage to a player, you draw a card."

## Blood Vassal
{2}{B} — Creature — Thrull — 2/2 — common
Sacrifice this creature: Add {B}{B}.

## Referee Squad
{2}{U} — Creature — Homunculus — 2/2 — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Vigilance
When this creature enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Deepchannel Duelist
{W}{U} — Creature — Merfolk Soldier — 2/2 — uncommon
At the beginning of your end step, untap target Merfolk you control.
Other Merfolk you control get +1/+1.

## Garenbrig Carver // Shield's Might
{3}{G} // {1}{G} — Creature — Human Warrior // Instant — Adventure — 3/2 — common
// Target creature gets +2/+2 until end of turn. (Then exile this card. You may cast the creature later from exile.)

## Harrier Griffin
{5}{W} — Creature — Griffin — 3/3 — uncommon
Flying
At the beginning of your upkeep, tap target creature.

## Red Guardian, Super-Soldier
{2}{W} — Legendary Creature — Human Soldier Villain — 2/2 — uncommon
Flash
When Red Guardian enters, destroy target creature an opponent controls that dealt damage this turn.

## Beneath the Sands
{2}{G} — Sorcery — common
Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Cloak of the Bat
{2} — Artifact — Equipment — common
Equipped creature has flying and haste.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Not on My Watch
{1}{W} — Instant — uncommon
Exile target attacking creature.

## Ingenious Mastery
{X}{2}{U} — Sorcery — rare
You may pay {2}{U} rather than pay this spell's mana cost.
If the {2}{U} cost was paid, you draw three cards, then an opponent creates two Treasure tokens and they scry 2. If that cost wasn't paid, you draw X cards.

## Petravark
{3}{R} — Creature — Nightmare Beast — 2/2 — common
When this creature enters, exile target land.
When this creature leaves the battlefield, return the exiled card to the battlefield under its owner's control.

## Sentinel of the Pearl Trident
{4}{U} — Creature — Merfolk Soldier — 3/3 — uncommon
Flash
When this creature enters, you may exile target historic permanent you control. If you do, return that card to the battlefield under its owner's control at the beginning of the next end step. (Artifacts, legendaries, and Sagas are historic.)

## Grixis Illusionist
{U} — Creature — Human Wizard — 1/1 — common
{T}: Target land you control becomes the basic land type of your choice until end of turn.

## Mental Vapors
{3}{B} — Sorcery — uncommon
Target player discards a card.
Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

## Oath of Mages
{1}{R} — Enchantment — rare
At the beginning of each player's upkeep, that player chooses target player who has more life than they do and is their opponent. The first player may have this enchantment deal 1 damage to the second player.

## Kessig Dire Swine
{4}{G}{G} — Creature — Boar Horror — 6/6 — common
Delirium — This creature has trample as long as there are four or more card types among cards in your graveyard.

## The Weaver King
{4}{U}{B} — Legendary Creature — Horror Wizard — 3/6 — rare
Shadow (This creature can block or be blocked by only creatures with shadow.)
Whenever The Weaver King deals combat damage to a player, they mill that many cards. Then for each opponent, put a creature card from that player's graveyard that was put there from their library this turn onto the battlefield under your control.

## Icewrought Sentry
{2}{U} — Creature — Elemental Soldier — 2/3 — uncommon
Vigilance
Whenever this creature attacks, you may pay {1}{U}. When you do, tap target creature an opponent controls.
Whenever you tap an untapped creature an opponent controls, this creature gets +2/+1 until end of turn.

## The Lost and the Damned
{1}{U}{R} — Enchantment — uncommon
Whenever a land you control enters from anywhere other than your hand or you cast a spell from anywhere other than your hand, create a 3/3 red Spawn creature token.

## Opal Acrolith
{2}{W} — Enchantment — uncommon
Whenever an opponent casts a creature spell, if this permanent is an enchantment, it becomes a 2/4 Soldier creature.
{0}: This permanent becomes an enchantment.

## Courier's Capsule
{1}{U} — Artifact — common
{1}{U}, {T}, Sacrifice this artifact: Draw two cards.

## Creepy Puppeteer
{3}{R} — Creature — Human Rogue — 4/3 — rare
Haste
Whenever this creature attacks, if you attacked with exactly one other creature this combat, you may have that creature's base power and toughness become 4/3 until end of turn.

## Ramses, Assassin Lord
{2}{U}{B} — Legendary Creature — Human Assassin — 4/4 — rare
Deathtouch
Other Assassins you control get +1/+1.
Whenever a player loses the game, if they were attacked this turn by an Assassin you controlled, you win the game.

## Grotag Siege-Runner
{1}{R} — Creature — Goblin Rogue — 2/1 — common
{R}, Sacrifice this creature: Destroy target creature with defender. This creature deals 2 damage to that creature's controller.

## Martyr of Sands
{W} — Creature — Human Cleric — 1/1 — common
{1}, Reveal X white cards from your hand, Sacrifice this creature: You gain three times X life.

## Faith's Fetters
{3}{W} — Enchantment — Aura — common
Enchant permanent
When this Aura enters, you gain 4 life.
Enchanted permanent can't attack or block, and its activated abilities can't be activated unless they're mana abilities.

## Kargan Dragonlord
{R}{R} — Creature — Human Warrior — 2/2 — mythic
Level up {R} ({R}: Put a level counter on this. Level up only as a sorcery.)
LEVEL 4-7
4/4
Flying
LEVEL 8+
8/8
Flying, trample
{R}: This creature gets +1/+0 until end of turn.

## Unbreakable Formation
{2}{W} — Instant — rare
Creatures you control gain indestructible until end of turn.
Addendum — If you cast this spell during your main phase, put a +1/+1 counter on each of those creatures and they gain vigilance until end of turn.

## Lockjaw Snapper
{4} — Artifact Creature — Scarecrow — 2/2 — uncommon
Wither (This deals damage to creatures in the form of -1/-1 counters.)
When this creature dies, put a -1/-1 counter on each creature with a -1/-1 counter on it.

## Rewrite Regrets
{3}{B} — Sorcery — uncommon
Return target creature or planeswalker card with mana value 6 or less from your graveyard to the battlefield.
Empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

## Incendiary Command
{3}{R}{R} — Sorcery — rare
Choose two —
• Incendiary Command deals 4 damage to target player or planeswalker.
• Incendiary Command deals 2 damage to each creature.
• Destroy target nonbasic land.
• Each player discards all the cards in their hand, then draws that many cards.

## Scurrilous Sentry
{3}{B} — Creature — Human Knight Rogue — 2/3 — common
Menace
Whenever this creature enters or attacks, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

## Sickening Dreams
{1}{B} — Sorcery — uncommon
As an additional cost to cast this spell, discard X cards.
Sickening Dreams deals X damage to each creature and each player.

## Giantbaiting
{2}{R/G} — Sorcery — common
Create a 4/4 red and green Giant Warrior creature token with haste. Exile it at the beginning of the next end step.
Conspire (As you cast this spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it.)

## Broken Bond
{1}{G} — Sorcery — common
Destroy target artifact or enchantment. You may put a land card from your hand onto the battlefield.

## Hollow Trees
(no cost) — Land — rare
This land enters tapped.
You may choose not to untap this land during your untap step.
At the beginning of your upkeep, if this land is tapped, put a storage counter on it.
{T}, Remove any number of storage counters from this land: Add {G} for each storage counter removed this way.

## Dawn's Reflection
{3}{G} — Enchantment — Aura — common
Enchant land
Whenever enchanted land is tapped for mana, its controller adds an additional two mana in any combination of colors.

## Wrench Mind
{B}{B} — Sorcery — common
Target player discards two cards unless they discard an artifact card.

## Naru Meha, Master Wizard
{2}{U}{U} — Legendary Creature — Human Wizard — 3/3 — mythic
Flash
When Naru Meha enters, copy target instant or sorcery spell you control. You may choose new targets for the copy.
Other Wizards you control get +1/+1.

## Goring Ceratops
{5}{W}{W} — Creature — Dinosaur — 3/3 — rare
Double strike
Whenever this creature attacks, other creatures you control gain double strike until end of turn.

## Riot Gear
{2} — Artifact — Equipment — common
Equipped creature gets +1/+2.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Disruptive Pitmage
{2}{U} — Creature — Human Wizard — 1/1 — common
{T}: Counter target spell unless its controller pays {1}.
Morph {U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Forced Adaptation
{G} — Enchantment — Aura — common
Enchant creature
At the beginning of your upkeep, put a +1/+1 counter on enchanted creature.

## Nick Fury, Agent of S.H.I.E.L.D.
{W} — Legendary Creature — Human Spy Hero — 2/1 — rare
Power-up — {W}{U}{B}{R}{G}: Put two +1/+1 counters on Nick Fury, then look at the top seven cards of your library. You may put a Hero, Equipment, or Vehicle card from among them onto the battlefield. If it's a double-faced card, you may transform it. Put the rest on the bottom of your library in a random order. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

## Ruthless Negotiation
{B} — Sorcery — uncommon
Target opponent exiles a card from their hand. If this spell was cast from a graveyard, draw a card.
Flashback {4}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Crafty Cutpurse
{3}{U} — Creature — Human Pirate — 2/2 — rare
Flash
When this creature enters, each token that would be created under an opponent's control this turn is created under your control instead.

## Knife
{R} — Artifact — Clue Equipment — uncommon
During your turn, equipped creature gets +1/+0 and has first strike.
{2}, Sacrifice this Equipment: Draw a card.
Equip {2}

## Vile Manifestation
{1}{B} — Creature — Horror — 0/4 — uncommon
This creature gets +1/+0 for each card with cycling in your graveyard.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Sarkhan's Resolve
{1}{G} — Instant — common
Choose one —
• Target creature gets +3/+3 until end of turn.
• Destroy target creature with flying.

## Walking Atlas
{2} — Artifact Creature — Construct — 1/1 — common
{T}: You may put a land card from your hand onto the battlefield.

## Spike Worker
{2}{G} — Creature — Spike — 0/0 — common
This creature enters with two +1/+1 counters on it.
{2}, Remove a +1/+1 counter from this creature: Put a +1/+1 counter on target creature.

## Nim Shrieker
{3}{B} — Creature — Zombie — 0/1 — common
Flying
This creature gets +1/+0 for each artifact you control.

## War Cadence
{2}{R} — Enchantment — uncommon
{X}{R}: This turn, creatures can't block unless their controller pays {X} for each blocking creature they control.

## Benalish Sleeper
{1}{W} — Creature — Phyrexian Human Soldier — 3/1 — common
Kicker {B} (You may pay an additional {B} as you cast this spell.)
When this creature enters, if it was kicked, each player sacrifices a creature of their choice.

## Devil Dinosaur
{2}{G}{G} — Legendary Creature — Dinosaur — 5/5 — rare
Trample
Other Dinosaurs you control get +1/+1 and have hexproof. (They can't be the targets of spells or abilities your opponents control.)

## Well of Lost Dreams
{4} — Artifact — rare
Whenever you gain life, you may pay {X}, where X is less than or equal to the amount of life you gained. If you do, draw X cards.

## Anaba Shaman
{3}{R} — Creature — Minotaur Shaman — 2/2 — common
{R}, {T}: This creature deals 1 damage to any target.

## Robobrain War Mind
{3}{U} — Artifact Creature — Robot — */5 — uncommon
Robobrain War Mind's power is equal to the number of cards in your hand.
When this creature enters, you get an amount of {E} (energy counters) equal to the number of artifact creatures you control.
Whenever this creature attacks, you may pay {E}{E}{E}. If you do, draw a card.

## Pyre Hound
{3}{R} — Creature — Elemental Dog — 2/3 — common
Trample
Whenever you cast an instant or sorcery spell, put a +1/+1 counter on this creature.

## Soratami Rainshaper
{2}{U} — Creature — Moonfolk Wizard — 2/1 — common
Flying
{3}, Return a land you control to its owner's hand: Target creature you control gains shroud until end of turn. (It can't be the target of spells or abilities.)

## Gruul Spellbreaker
{1}{R}{G} — Creature — Ogre Warrior — 3/3 — rare
Riot (This creature enters with your choice of a +1/+1 counter or haste.)
Trample
During your turn, you and this creature have hexproof.

## Impede Momentum
{1}{U} — Sorcery — common
Tap target creature and put three stun counters on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Celestial Force
{5}{W}{W}{W} — Creature — Elemental — 7/7 — rare
At the beginning of each upkeep, you gain 3 life.

## Hewed Stone Retainers
{3} — Artifact Creature — Golem — 4/4 — uncommon
Cast this spell only if you've cast another spell this turn.

## Sylvan Caryatid
{1}{G} — Creature — Plant — 0/3 — rare
Defender, hexproof
{T}: Add one mana of any color.

## Predator, Flagship
{5} — Legendary Artifact — rare
{2}: Target creature gains flying until end of turn.
{5}, {T}: Destroy target creature with flying.

## Crackdown Construct
{4} — Artifact Creature — Construct — 2/2 — uncommon
Whenever you activate an ability of an artifact or creature that isn't a mana ability, this creature gets +1/+1 until end of turn.

## Thrun, the Last Troll
{2}{G}{G} — Legendary Creature — Troll Shaman — 4/4 — mythic
This spell can't be countered.
Hexproof (This creature can't be the target of spells or abilities your opponents control.)
{1}{G}: Regenerate Thrun.

## The Measure of a Man
{2}{W} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Exile up to one target nontoken artifact or creature.
II — Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
III — Return the exiled card to the battlefield under its owner's control. You gain 2 life.

## Spinehorn Minotaur
{2}{R} — Creature — Minotaur Berserker — 2/3 — common
As long as you've drawn two or more cards this turn, this creature has double strike.

## Towering Thunderfist
{4}{R} — Creature — Giant Soldier — 4/4 — common
{W}: This creature gains vigilance until end of turn.

## Ichor Wellspring
{2} — Artifact — common
When this artifact enters or is put into a graveyard from the battlefield, draw a card.

## Scrapwork Cohort
{4} — Artifact Creature — Soldier — 3/1 — common
When this creature enters, create a 1/1 colorless Soldier artifact creature token.
Unearth {2}{W} ({2}{W}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Skola Grovedancer
{1}{G} — Enchantment Creature — Satyr Druid — 2/2 — common
Whenever a land card is put into your graveyard from anywhere, you gain 1 life.
{2}{G}: Mill a card. (Put the top card of your library into your graveyard.)

## Citanul Woodreaders
{2}{G} — Creature — Human Druid — 1/4 — common
Kicker {2}{G} (You may pay an additional {2}{G} as you cast this spell.)
When this creature enters, if it was kicked, draw two cards.

## Dryad of the Ilysian Grove
{2}{G} — Enchantment Creature — Nymph Dryad — 2/4 — rare
You may play an additional land on each of your turns.
Lands you control are every basic land type in addition to their other types.

## Frostveil Ambush
{3}{U}{U} — Instant — common
Tap up to two target creatures. Those creatures don't untap during their controller's next untap step.
Cycling {1} ({1}, Discard this card: Draw a card.)

## River Boa
{1}{G} — Creature — Snake — 2/1 — uncommon
Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
{G}: Regenerate this creature.

## Thorn-Thrash Viashino
{3}{R} — Creature — Lizard Warrior — 2/2 — common
Devour 2 (As this creature enters, you may sacrifice any number of creatures. It enters with twice that many +1/+1 counters on it.)
{G}: This creature gains trample until end of turn.

## Orim's Cure
{1}{W} — Instant — common
If you control a Plains, you may tap an untapped creature you control rather than pay this spell's mana cost.
Prevent the next 4 damage that would be dealt to any target this turn.

## Cache Raiders
{3}{U}{U} — Creature — Merfolk Rogue — 4/4 — uncommon
At the beginning of your upkeep, return a permanent you control to its owner's hand.

## Furious Reprisal
{3}{R} — Sorcery — uncommon
Furious Reprisal deals 2 damage to each of two targets.

## Skaab Goliath
{5}{U} — Creature — Zombie Giant — 6/9 — common
As an additional cost to cast this spell, exile two creature cards from your graveyard.
Trample

## Phyrexian Ironworks
{2}{R} — Artifact — uncommon
Whenever you attack, you get {E} (an energy counter).
{T}, Pay {E}{E}{E}: Create a 3/3 colorless Phyrexian Golem artifact creature token. Activate only as a sorcery.

## Foggy Nelson, On Retainer
{2}{W} — Legendary Creature — Human Advisor — 1/3 — uncommon
Flash
When Foggy Nelson enters, put a +1/+1 counter on another target creature you control. It gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)

## Sunblade Samurai
{4}{W} — Enchantment Creature — Human Samurai — 4/4 — common
Vigilance (Attacking doesn't cause this creature to tap.)
Channel — {2}, Discard this card: Search your library for a basic Plains card, reveal it, put it into your hand, then shuffle. You gain 2 life.

## Kami of Terrible Secrets
{3}{B} — Creature — Spirit — 3/4 — common
When this creature enters, if you control an artifact and an enchantment, you draw a card and you gain 1 life.

## Ghitu War Cry
{2}{R} — Enchantment — uncommon
{R}: Target creature gets +1/+0 until end of turn.

## Bloodhunter Bat
{3}{B} — Creature — Bat — 2/2 — common
Flying
When this creature enters, target player loses 2 life and you gain 2 life.

## Draugr's Helm
{1}{B} — Artifact — Equipment — uncommon
When this Equipment enters, you may pay {2}{B}. If you do, create a 2/2 black Zombie Berserker creature token, then attach this Equipment to it.
Equipped creature gets +2/+2 and has menace. (It can't be blocked except by two or more creatures.)
Equip {4}

## Punishing Punch
{2}{G} — Instant — uncommon
This spell costs {2} less to cast if there are two or more creature cards in your graveyard.
Target creature you control deals damage equal to twice its power to target creature an opponent controls.

## Inner Sanctum
{1}{W}{W} — Enchantment — rare
Cumulative upkeep—Pay 2 life. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
Prevent all damage that would be dealt to creatures you control.

## Hellish Sideswipe
{B} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice an artifact or creature.
Destroy target creature or Vehicle. If the sacrificed permanent was a Vehicle, draw a card.

## Burn Bright
{2}{R} — Instant — common
Creatures you control get +2/+0 until end of turn.

## Spawning Breath
{1}{R} — Instant — common
Spawning Breath deals 1 damage to any target. Create a 0/1 colorless Eldrazi Spawn creature token. It has "Sacrifice this token: Add {C}."

## Molecular Modifier
{2}{R} — Creature — Kavu Artificer — 2/2 — uncommon
At the beginning of combat on your turn, target creature you control gets +1/+0 and gains first strike until end of turn.

## Ursine Monstrosity
{2}{G} — Creature — Bear Mutant — 3/3 — rare
Trample
At the beginning of combat on your turn, mill a card and choose an opponent at random. This creature attacks that player this combat if able. Until end of turn, this creature gains indestructible and gets +1/+1 for each card type among cards in your graveyard.

## Elspeth, Storm Slayer
{3}{W}{W} — Legendary Planeswalker — Elspeth — mythic
If one or more tokens would be created under your control, twice that many of those tokens are created instead.
+1: Create a 1/1 white Soldier creature token.
0: Put a +1/+1 counter on each creature you control. Those creatures gain flying until your next turn.
−3: Destroy target creature an opponent controls with mana value 3 or greater.

## Piracy
{U}{U} — Sorcery — rare
Until end of turn, you may tap lands you don't control for mana. Spend this mana only to cast spells.

## Dauntless River Marshal
{1}{W} — Creature — Human Soldier — 2/1 — uncommon
This creature gets +1/+1 as long as you control an Island.
{3}{U}: Tap target creature.

## Sokka and Suki
{U}{R}{W} — Legendary Creature — Human Warrior Ally — 3/3 — rare
Whenever Sokka and Suki or another Ally you control enters, attach up to one target Equipment you control to that creature.
Whenever an Equipment you control enters, create a 1/1 white Ally creature token.

## Scorching Dragonfire
{1}{R} — Instant — common
Scorching Dragonfire deals 3 damage to target creature or planeswalker. If that creature or planeswalker would die this turn, exile it instead.

## Sinister Concierge
{1}{U} — Creature — Human Wizard — 2/1 — rare
When this creature dies, you may exile it and put three time counters on it. If you do, exile up to one target creature and put three time counters on it. Each card exiled this way that doesn't have suspend gains suspend. (For each card with suspend, its owner removes a time counter from it at the beginning of their upkeep. When the last is removed, they may cast it without paying its mana cost. Those creature spells have haste.)

## Secret Arcade // Dusty Parlor
{4}{W} // {2}{W} — Enchantment — Room // Enchantment — Room — rare
Nonland permanents you control and permanent spells you control are enchantments in addition to their other types.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Whenever you cast an enchantment spell, put a number of +1/+1 counters equal to that spell's mana value on up to one target creature.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Confiscation Coup
{3}{U}{U} — Sorcery — rare
Choose target artifact or creature. You get {E}{E}{E}{E} (four energy counters), then you may pay an amount of {E} equal to that permanent's mana value. If you do, gain control of it.

## Two-Headed Sliver
{1}{R} — Creature — Sliver — 1/1 — common
All Sliver creatures have menace. (They can't be blocked except by two or more creatures.)

## Merciless Enforcers
{1}{B} — Creature — Human Mercenary Villain — 2/1 — common
Lifelink
{3}{B}: This creature deals 1 damage to each opponent.

## Frostbite Pyromental
{U}{R}{R} — Creature — Elemental — 4/4 — rare
Trample, haste
Whenever this creature deals combat damage to a player, draw two cards.
At the beginning of the end step, sacrifice this creature.

## Resolute Strike
{W} — Instant — common
Target creature gets +2/+2 until end of turn. If it's a Warrior, you may attach an Equipment you control to it.

## Goldbug, Humanity's Ally // Goldbug, Scrappy Scout
{1}{W}{U} — Legendary Artifact Creature — Robot // Legendary Artifact — Vehicle — 3/3 — mythic
More Than Meets the Eye {W}{U} (You may cast this card converted for {W}{U}.)
Prevent all combat damage that would be dealt to attacking Humans you control.
Whenever you cast your second spell each turn, convert Goldbug. // Living metal (During your turn, this Vehicle is also a creature.)
Human spells you control can't be countered.
Whenever Goldbug and at least one Human attack, draw a card and convert Goldbug.

## Waterbending Scroll
{1}{U} — Artifact — uncommon
{6}, {T}: Draw a card. This ability costs {1} less to activate for each Island you control.

## Plate Armor
{2}{W} — Artifact — Equipment — uncommon
Equipped creature gets +3/+3 and has ward {1}. (Whenever equipped creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
Equip {3}. This ability costs {1} less to activate for each other Equipment you control. ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Gathering Stone
{4} — Artifact — uncommon
As this artifact enters, choose a creature type.
Spells you cast of the chosen type cost {1} less to cast.
When this artifact enters and at the beginning of your upkeep, look at the top card of your library. If it's a card of the chosen type, you may reveal it and put it into your hand. If you don't put the card into your hand, you may put it into your graveyard.

## Gaze of Justice
{W} — Sorcery — common
As an additional cost to cast this spell, tap three untapped white creatures you control.
Exile target creature.
Flashback {5}{W} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

## Aggressive Negotiations
{2}{B} — Sorcery — common
Target opponent reveals their hand. You choose a nonland card from it and exile that card. Put a +1/+1 counter on up to one target creature you control.

## Grasping Tentacles
{1}{U}{B} — Sorcery — rare
Target opponent mills eight cards. You may put an artifact card from that player's graveyard onto the battlefield under your control.

## Monstrous Onslaught
{3}{G}{G} — Sorcery — uncommon
Monstrous Onslaught deals X damage divided as you choose among any number of target creatures, where X is the greatest power among creatures you control as you cast this spell.

## Ensign Harry Kim, Operations
{1}{W} — Legendary Creature — Human Officer — 1/2 — rare
Whenever another creature you control enters, if it has greater power than Ensign Kim, put a +1/+1 counter on Ensign Kim.
{2}, Remove two +1/+1 counters from among creatures you control: Draw a card.

## Fblthp, Impossibly Lost
{1}{U} — Legendary Creature — Homunculus — 1/1 — uncommon
When one or more of your opponents are dealt combat damage during your turn, draw two cards. If your library has no cards in it, you win the game. Fblthp's owner shuffles him into their library. (If you draw from an empty library this way, you still win the game.)

## Soul's Majesty
{4}{G} — Sorcery — rare
Draw cards equal to the power of target creature you control.

## Filigree Angel
{5}{W}{W}{U} — Artifact Creature — Angel — 4/4 — rare
Flying
When this creature enters, you gain 3 life for each artifact you control.

## Vaultborn Tyrant
{5}{G}{G} — Creature — Dinosaur — 6/6 — mythic
Trample
Whenever this creature or another creature you control with power 4 or greater enters, you gain 3 life and draw a card.
When this creature dies, if it's not a token, create a token that's a copy of it, except it's an artifact in addition to its other types.

## Chasm Skulker
{2}{U} — Creature — Squid Horror — 1/1 — rare
Whenever you draw a card, put a +1/+1 counter on this creature.
When this creature dies, create X 1/1 blue Squid creature tokens with islandwalk, where X is the number of +1/+1 counters on this creature. (They can't be blocked as long as defending player controls an Island.)

## Monstrify
{3}{G} — Sorcery — common
Target creature gets +4/+4 until end of turn.
Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

## Apostle of Purifying Light
{1}{W} — Creature — Human Cleric — 2/1 — uncommon
Protection from black (This creature can't be blocked, targeted, dealt damage, enchanted, or equipped by anything black.)
{2}: Exile target card from a graveyard.

## Indigo Faerie
{1}{U} — Creature — Faerie Wizard — 1/1 — uncommon
Flying
{U}: Target permanent becomes blue in addition to its other colors until end of turn.

## Cytoplast Root-Kin
{2}{G}{G} — Creature — Elemental Mutant — 0/0 — uncommon
Graft 4 (This creature enters with four +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
When this creature enters, put a +1/+1 counter on each other creature you control with a +1/+1 counter on it.
{2}: Move a +1/+1 counter from target creature you control onto this creature.

## Shrewd Negotiation
{4}{U} — Sorcery — uncommon
Exchange control of target artifact you control and target artifact or creature you don't control.

## Glen Elendra Pranksters
{3}{U} — Creature — Faerie Wizard — 1/3 — uncommon
Flying
Whenever you cast a spell during an opponent's turn, you may return target creature you control to its owner's hand.

## Ephemeral Shields
{1}{W} — Instant — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Target creature gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Silver Surfer, Cosmic Voyager
{4}{U}{U} — Legendary Creature — Alien Hero — 5/5 — rare
Flash
Flying
When Silver Surfer enters, exile any number of other target permanents you control. Return those cards to the battlefield under their owner's control at the beginning of the next end step. If a land enters this way, it enters tapped.

## Annex Sentry
{2}{W} — Artifact Creature — Phyrexian Cleric — 1/4 — uncommon
Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
When this creature enters, exile target artifact or creature an opponent controls with mana value 3 or less until this creature leaves the battlefield.

## Tractor Beam
{2}{U}{U} — Enchantment — Aura — uncommon
Enchant creature or Spacecraft
When this Aura enters, tap enchanted permanent.
You control enchanted permanent.
Enchanted permanent doesn't untap during its controller's untap step.

## Plunder
{4}{R} — Sorcery — common
Destroy target artifact or land.
Suspend 4—{1}{R} (Rather than cast this card from your hand, you may pay {1}{R} and exile it with four time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

## Lavalanche
{X}{B}{R}{G} — Sorcery — rare
Lavalanche deals X damage to target player or planeswalker and each creature that player or that planeswalker's controller controls.

## Misers' Cage
{3} — Artifact — rare
At the beginning of each opponent's upkeep, if that player has five or more cards in hand, this artifact deals 2 damage to that player.

## Uglúk of the White Hand
{2}{B}{R} — Legendary Creature — Orc Soldier — 3/3 — uncommon
Whenever another creature you control dies, put a +1/+1 counter on Uglúk. If that creature was a Goblin or Orc, put two +1/+1 counters on Uglúk instead.

## Social Climber
{2}{G} — Creature — Human Druid — 3/2 — common
Alliance — Whenever another creature you control enters, you gain 1 life.

## Aetheric Amplifier
{3} — Artifact — rare
{T}: Add one mana of any color.
{4}, {T}: Choose one. Activate only as a sorcery.
• Double the number of each kind of counter on target permanent.
• Double the number of each kind of counter you have.

## Wake to Slaughter
{3}{B}{R} — Sorcery — rare
Choose up to two target creature cards in your graveyard. An opponent chooses one of them. Return that card to your hand. Return the other to the battlefield under your control. It gains haste. Exile it at the beginning of the next end step.
Flashback {4}{B}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Esix, Fractal Bloom
{4}{G}{U} — Legendary Creature — Fractal — 4/4 — mythic
Flying
The first time you would create one or more tokens during each of your turns, you may instead choose a creature other than Esix and create that many tokens that are copies of that creature.

## Eden, Seat of the Sanctum
(no cost) — Land — Town — uncommon
{T}: Add {C}.
{5}, {T}: Mill two cards. Then you may sacrifice this land. When you do, return another target permanent card from your graveyard to your hand.

## Ruin Rat
{1}{B} — Creature — Rat — 1/1 — common
Deathtouch
When this creature dies, exile target card from an opponent's graveyard.

## Deep-Slumber Titan
{2}{R}{R} — Creature — Giant Warrior — 7/7 — rare
This creature enters tapped.
This creature doesn't untap during your untap step.
Whenever this creature is dealt damage, untap it.

## Phyrexian Ironfoot
{3} — Snow Artifact Creature — Phyrexian Construct — 3/4 — uncommon
This creature doesn't untap during your untap step.
{1}{S}: Untap this creature. ({S} can be paid with one mana from a snow source.)

## Burn the Accursed
{4}{R} — Instant — common
Burn the Accursed deals 5 damage to target creature and 2 damage to that creature's controller. If that creature would die this turn, exile it instead.

## Crabapple Cohort
{4}{G} — Creature — Treefolk Warrior — 4/4 — common
This creature gets +1/+1 as long as you control another green creature.

## Oni Possession
{2}{B} — Enchantment — Aura — uncommon
Enchant creature
At the beginning of your upkeep, sacrifice a creature.
Enchanted creature gets +3/+3 and has trample.
Enchanted creature is a Demon Spirit.

## Unnatural Endurance
{B} — Instant — common
Devoid (This card has no color.)
Target creature gets +2/+0 until end of turn. Regenerate it.

## Squall, Gunblade Duelist
{R}{W}{B} — Legendary Creature — Human Mercenary — 3/2 — rare
First strike
As Squall enters, choose a number.
Whenever one or more creatures attack one of your opponents, if any of those creatures have power or toughness equal to the chosen number, Squall deals damage equal to its power to defending player.

## Envoy of Okinec Ahau
{2}{W} — Creature — Cat Advisor — 3/3 — common
{4}{W}: Create a 1/1 colorless Gnome artifact creature token.

## Beast Within
{2}{G} — Instant — uncommon
Destroy target permanent. Its controller creates a 3/3 green Beast creature token.

## Hurloon Battle Hymn
{2}{R} — Instant — uncommon
Kicker {W} (You may pay an additional {W} as you cast this spell.)
Hurloon Battle Hymn deals 4 damage to target creature or planeswalker. If this spell was kicked, you gain 4 life.

## Enchantress's Presence
{2}{G} — Enchantment — rare
Whenever you cast an enchantment spell, draw a card.

## Cursed Windbreaker
{2}{U} — Artifact — Equipment — uncommon
When this Equipment enters, manifest dread, then attach this Equipment to that creature. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)
Equipped creature has flying.
Equip {3}

## Galerider Sliver
{U} — Creature — Sliver — 1/1 — rare
Sliver creatures you control have flying.

## Iron Suitcase
{1} — Artifact — uncommon
When this artifact enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
{3}: This artifact becomes a 3/3 Construct artifact creature with flying until end of turn.

## Shaun, Father of Synths
{3}{U}{R} — Legendary Creature — Human Scientist — 3/4 — rare
Whenever you attack, you may create a tapped and attacking token that's a copy of target attacking legendary creature you control other than Shaun, except it's not legendary and it's a Synth artifact creature in addition to its other types.
When Shaun leaves the battlefield, exile all Synth tokens you control.

## Predict
{1}{U} — Instant — uncommon
Choose a card name, then target player mills a card. If a card with the chosen name was milled this way, you draw two cards. Otherwise, you draw a card.

## Viridian Lorebearers
{3}{G} — Creature — Elf Shaman — 3/3 — uncommon
{3}{G}, {T}: Target creature gets +X/+X until end of turn, where X is the number of artifacts your opponents control.

## Redcap Gutter-Dweller
{2}{R}{R} — Creature — Goblin Warrior — 3/3 — rare
Menace
When this creature enters, create two 1/1 black Rat creature tokens with "This token can't block."
At the beginning of your upkeep, you may sacrifice another creature. If you do, put a +1/+1 counter on this creature and exile the top card of your library. You may play that card this turn.

## Oashra Cultivator
{G} — Creature — Human Druid — 0/3 — common
{2}{G}, {T}, Sacrifice this creature: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Karmic Justice
{2}{W} — Enchantment — rare
Whenever a spell or ability an opponent controls destroys a noncreature permanent you control, you may destroy target permanent that opponent controls.

## Captain James T. Kirk
{2}{R} — Legendary Creature — Human Officer — 2/2 — mythic
Whenever Captain Kirk enters or attacks, choose one. If you have no cards in hand, choose one or more instead.
• Discard a card, then draw a card.
• Create a 1/1 red Officer creature token.
• Creatures you control get +1/+0 until end of turn.

## Lethal Exploit
{1}{B} — Instant — common
Target creature gets -2/-2 until end of turn. It gets an additional -1/-1 until end of turn for each modified creature you controlled as you cast this spell. (Equipment, Auras you control, and counters are modifications.)

## Mind into Matter
{X}{G}{U} — Sorcery — rare
Draw X cards. Then you may put a permanent card with mana value X or less from your hand onto the battlefield tapped.

## Driven // Despair
{1}{G} // {1}{B} — Sorcery // Sorcery — rare
Until end of turn, creatures you control gain trample and "Whenever this creature deals combat damage to a player, draw a card." // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Until end of turn, creatures you control gain menace and "Whenever this creature deals combat damage to a player, that player discards a card."

## Dhund Operative
{1}{B} — Creature — Human Rogue — 2/2 — common
As long as you control an artifact, this creature gets +1/+0 and has deathtouch.

## Otherworldly Journey
{1}{W} — Instant — Arcane — common
Exile target creature. At the beginning of the next end step, return that card to the battlefield under its owner's control with a +1/+1 counter on it.

## Grab the Reins
{3}{R} — Instant — uncommon
Choose one —
• Until end of turn, you gain control of target creature and it gains haste.
• Sacrifice a creature. Grab the Reins deals damage equal to that creature's power to any target.
Entwine {2}{R} (Choose both if you pay the entwine cost.)

## The Crowd Goes Wild
{X}{G} — Sorcery — uncommon
Assist (Another player can pay up to {X} of this spell's cost. You choose the value of X.)
Support X. (Put a +1/+1 counter on each of up to X target creatures.)
Each creature with a +1/+1 counter on it gains trample until end of turn.

## Cowardice
{3}{U}{U} — Enchantment — rare
Whenever a creature becomes the target of a spell or ability, return that creature to its owner's hand. (It won't be affected by the spell or ability.)

## Ring of Xathrid
{2} — Artifact — Equipment — uncommon
{2}: Regenerate equipped creature. (The next time that creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)
At the beginning of your upkeep, put a +1/+1 counter on equipped creature if it's black.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Locke, Treasure Hunter
{1}{B}{R} — Legendary Creature — Human Rogue — 2/3 — rare
Locke can't be blocked by creatures with greater power.
Mug — Whenever Locke attacks, each player mills a card. If a land card was milled this way, create a Treasure token. Until end of turn, you may cast a spell from among those cards.

## Prismwake Merrow
{2}{U} — Creature — Merfolk Wizard — 2/1 — common
Flash
When this creature enters, target permanent becomes the color or colors of your choice until end of turn.

## Grimclaw Bats
{1}{B} — Creature — Bat — 1/1 — common
Flying
{B}, Pay 1 life: This creature gets +1/+1 until end of turn.

## Greater Werewolf
{4}{B} — Creature — Werewolf — 2/4 — uncommon
At end of combat, put a -0/-2 counter on each creature blocking or blocked by this creature.

## Heartless Conscription
{6}{B}{B} — Sorcery — rare
Exile all creatures. For each card exiled this way, you may play that card for as long as it remains exiled, and mana of any type can be spent to cast that spell. Exile Heartless Conscription.

## Ferocity of the Hunt
{1}{B/G} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature gets +1/+0 and has deathtouch.
When enchanted creature dies, return that card to the battlefield tapped under its owner's control.

## Ahn-Crop Invader
{2}{R} — Creature — Zombie Minotaur Warrior — 2/2 — common
During your turn, this creature has first strike.
{1}, Sacrifice another creature: This creature gets +2/+0 until end of turn.

## Recon Craft Theta
{4} — Artifact — Vehicle — 4/4 — rare
Flying
When this Vehicle enters, create a 0/0 blue Alien creature token. Put a +1/+1 counter on it.
Whenever this Vehicle attacks, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
Crew 2

## Phyrexia's Core
(no cost) — Land — uncommon
{T}: Add {C}.
{1}, {T}, Sacrifice an artifact: You gain 1 life.

## Ravenous Amulet
{2} — Artifact — uncommon
{1}, {T}, Sacrifice a creature: Draw a card and put a soul counter on this artifact. Activate only as a sorcery.
{4}, {T}, Sacrifice this artifact: Each opponent loses life equal to the number of soul counters on this artifact.

## Cautious Survivor
{3}{G} — Creature — Elf Survivor — 4/4 — common
Survival — At the beginning of your second main phase, if this creature is tapped, you gain 2 life.

## Wakandan Tusker
{1}{G/W} — Creature — Elephant — 2/3 — uncommon
Whenever this creature becomes tapped, you gain 1 life and scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Pain 101
{1}{B} — Instant — common
Until end of turn, target creature gains deathtouch and "When this creature dies, return it to the battlefield tapped under its owner's control."

## Survivors' Bond
{1}{G} — Sorcery — common
Choose one or both —
• Return target Human creature card from your graveyard to your hand.
• Return target non-Human creature card from your graveyard to your hand.

## Karumonix, the Rat King
{1}{B}{B} — Legendary Creature — Phyrexian Rat — 3/3 — rare
Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
Other Rats you control have toxic 1.
When Karumonix enters, look at the top five cards of your library. You may reveal any number of Rat cards from among them and put the revealed cards into your hand. Put the rest on the bottom of your library in a random order.

## Tolsimir Wolfblood
{4}{G}{W} — Legendary Creature — Elf Warrior — 3/4 — rare
Other green creatures you control get +1/+1.
Other white creatures you control get +1/+1.
{T}: Create Voja, a legendary 2/2 green and white Wolf creature token.

## Spirit of the Aldergard
{3}{G} — Snow Creature — Bear Spirit — 0/4 — uncommon
When this creature enters, search your library for a snow land card, reveal it, put it into your hand, then shuffle.
This creature gets +1/+0 for each other snow permanent you control.

## Whims of the Fates
{5}{R} — Sorcery — rare
Starting with you, each player separates all permanents they control into three piles. Then each player chooses one of their piles at random and sacrifices those permanents. (Piles can be empty.)

## Vampire's Bite
{B} — Instant — common
Kicker {2}{B} (You may pay an additional {2}{B} as you cast this spell.)
Target creature gets +3/+0 until end of turn. If this spell was kicked, that creature gains lifelink until end of turn. (Damage dealt by the creature also causes its controller to gain that much life.)

## Smothering Tithe
{3}{W} — Enchantment — mythic
Whenever an opponent draws a card, that player may pay {2}. If the player doesn't, you create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Echo of Dusk
{1}{B} — Creature — Vampire Spirit — 2/2 — common
Descend 4 — As long as there are four or more permanent cards in your graveyard, this creature gets +1/+1 and has lifelink.

## Vedalken Entrancer
{3}{U} — Creature — Vedalken Wizard — 1/4 — common
{U}, {T}: Target player mills two cards.

## Heartstone
{3} — Artifact — uncommon
Activated abilities of creatures cost {1} less to activate. This effect can't reduce the mana in that cost to less than one mana.

## Mind Bomb
{U} — Sorcery — uncommon
Each player may discard up to three cards. Mind Bomb deals damage to each player equal to 3 minus the number of cards they discarded this way.

## Umbra Mystic
{2}{W} — Creature — Human Wizard — 2/2 — rare
Auras attached to permanents you control have umbra armor. (If an enchanted permanent you control would be destroyed, instead remove all damage from it and destroy an Aura attached to it.)

## Archfiend of Sorrows
{5}{B}{B} — Creature — Demon — 4/5 — uncommon
Flying
When this creature enters, creatures your opponents control get -2/-2 until end of turn.
Unearth {3}{B}{B} ({3}{B}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Lightning Rift
{1}{R} — Enchantment — uncommon
Whenever a player cycles a card, you may pay {1}. If you do, this enchantment deals 2 damage to any target.

## Combat Tutorial
{2}{U} — Sorcery — common
Target player draws two cards. Put a +1/+1 counter on up to one target creature you control.

## Protean Raider
{1}{U}{R} — Creature — Shapeshifter Pirate — 2/2 — rare
Raid — If you attacked this turn, you may have this creature enter as a copy of any creature on the battlefield.

## Zoyowa's Justice
{1}{R} — Instant — uncommon
The owner of target artifact or creature with mana value 1 or greater shuffles it into their library. Then that player discovers X, where X is its mana value. (They exile cards from the top of their library until they exile a nonland card with that mana value or less. They cast it without paying its mana cost or put it into their hand. They put the rest on the bottom in a random order.)

## Akroan Mastiff
{3}{W} — Creature — Dog — 2/2 — common
{W}, {T}: Tap target creature.

## Kaya, Ghost Assassin
{2}{W}{B} — Legendary Planeswalker — Kaya — mythic
0: Exile Kaya or up to one target creature. Return that card to the battlefield under its owner's control at the beginning of your next upkeep. You lose 2 life.
−1: Each opponent loses 2 life and you gain 2 life.
−2: Each opponent discards a card and you draw a card.

## Obscuring Aether
{G} — Enchantment — rare
Face-down creature spells you cast cost {1} less to cast.
{1}{G}: Turn this enchantment face down. (It becomes a 2/2 creature.)

## Dispersing Orb
{3}{U}{U} — Enchantment — uncommon
{3}{U}, Sacrifice a permanent: Return target permanent to its owner's hand.

## Bonecrusher Giant // Stomp
{2}{R} // {1}{R} — Creature — Giant // Instant — Adventure — 4/3 — rare
Whenever this creature becomes the target of a spell, this creature deals 2 damage to that spell's controller. // Damage can't be prevented this turn. Stomp deals 2 damage to any target.

## Coppercoat Vanguard
{1}{W} — Creature — Human Soldier — 2/2 — uncommon
Each other Human you control gets +1/+0 and has ward {1}. (Whenever it becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)

## Clockwork Beetle
{1} — Artifact Creature — Insect — 0/0 — common
This creature enters with two +1/+1 counters on it.
Whenever this creature attacks or blocks, remove a +1/+1 counter from it at end of combat.

## Thermo-Alchemist
{1}{R} — Creature — Human Shaman — 0/3 — uncommon
Defender
{T}: This creature deals 1 damage to each opponent.
Whenever you cast an instant or sorcery spell, untap this creature.

## Heart Warden
{1}{G} — Creature — Elf Druid — 1/1 — common
{T}: Add {G}.
{2}, Sacrifice this creature: Draw a card.

## Estinien Varlineau
{2}{W}{B} — Legendary Creature — Elf Warrior — 3/3 — rare
Whenever you cast a noncreature spell, put a +1/+1 counter on Estinien Varlineau. It gains flying until end of turn.
At the beginning of your second main phase, you draw X cards and lose X life, where X is the number of your opponents who were dealt combat damage by Estinien Varlineau or a Dragon this turn.

## June, Bounty Hunter
{1}{B} — Legendary Creature — Human Mercenary — 2/2 — uncommon
June can't be blocked as long as you've drawn two or more cards this turn.
{1}, Sacrifice another creature: Create a Clue token. Activate only during your turn. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Rakdos Roustabout
{1}{B}{R} — Creature — Ogre Warrior — 3/2 — common
Whenever this creature becomes blocked, it deals 1 damage to the player or planeswalker it's attacking.

## Tale of Momo
{2}{W} — Sorcery — rare
This spell costs {2} less to cast if a creature left the battlefield under your control this turn.
Search your library and/or graveyard for an Ally creature card, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Roil's Retribution
{3}{W}{W} — Instant — uncommon
Roil's Retribution deals 5 damage divided as you choose among any number of target attacking or blocking creatures.

## Tezzeret's Gatebreaker
{4} — Artifact — rare
When this artifact enters, look at the top five cards of your library. You may reveal a blue or artifact card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
{5}{U}, {T}, Sacrifice this artifact: Creatures you control can't be blocked this turn.

## Memory Trap
{2}{W} — Enchantment — common
When this enchantment enters, exile target nonland permanent an opponent controls until this enchantment leaves the battlefield.

## Goblin Legionnaire
{R}{W} — Creature — Goblin Soldier — 2/2 — common
{R}, Sacrifice this creature: It deals 2 damage to any target.
{W}, Sacrifice this creature: Prevent the next 2 damage that would be dealt to any target this turn.

## Accursed Centaur
{B} — Creature — Zombie Centaur — 2/2 — common
When this creature enters, sacrifice a creature.

## Oona, Queen of the Fae
{3}{U/B}{U/B}{U/B} — Legendary Creature — Faerie Wizard — 5/5 — rare
Flying
{X}{U/B}: Choose a color. Target opponent exiles the top X cards of their library. For each card of the chosen color exiled this way, create a 1/1 blue and black Faerie Rogue creature token with flying.

## Temporal Mastery
{5}{U}{U} — Sorcery — mythic
Take an extra turn after this one. Exile Temporal Mastery.
Miracle {1}{U} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

## Anya, Merciless Angel
{3}{R}{W} — Legendary Creature — Angel — 4/4 — mythic
Flying
Anya gets +3/+3 for each opponent whose life total is less than half their starting life total.
As long as an opponent's life total is less than half their starting life total, Anya has indestructible.

## Fault Line
{X}{R}{R} — Instant — rare
Fault Line deals X damage to each creature without flying and each player.

## Respite
{1}{G} — Instant — common
Prevent all combat damage that would be dealt this turn. You gain 1 life for each attacking creature.

## Bond of Flourishing
{1}{G} — Sorcery — uncommon
Look at the top three cards of your library. You may reveal a permanent card from among them and put it into your hand. Put the rest on the bottom of your library in any order. You gain 3 life.

## Thunderblust
{2}{R}{R}{R} — Creature — Elemental — 7/2 — rare
Haste
This creature has trample as long as it has a -1/-1 counter on it.
Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Elrond, Master of Healing
{2}{G}{U} — Legendary Creature — Elf Noble — 4/4 — rare
Whenever you scry, put a +1/+1 counter on each of up to X target creatures, where X is the number of cards looked at while scrying this way.
Whenever a creature you control with a +1/+1 counter on it becomes the target of a spell or ability an opponent controls, you may draw a card.

## Twinblade Paladin
{3}{W} — Creature — Human Knight — 3/3 — uncommon
Whenever you gain life, put a +1/+1 counter on this creature.
As long as you have 25 or more life, this creature has double strike. (It deals both first-strike and regular combat damage.)

## Icon of Ancestry
{3} — Artifact — rare
As this artifact enters, choose a creature type.
Creatures you control of the chosen type get +1/+1.
{3}, {T}: Look at the top three cards of your library. You may reveal a creature card of the chosen type from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Scrapheap
{3} — Artifact — rare
Whenever an artifact or enchantment is put into your graveyard from the battlefield, you gain 1 life.

## Volrath, the Shapestealer
{2}{B}{G}{U} — Legendary Creature — Phyrexian Shapeshifter — 7/5 — mythic
At the beginning of combat on your turn, put a -1/-1 counter on up to one target creature.
{1}: Until your next turn, Volrath becomes a copy of target creature with a counter on it, except it's 7/5 and it has this ability.

## Akroan Jailer
{W} — Creature — Human Soldier — 1/1 — common
{2}{W}, {T}: Tap target creature.

## Feather, Radiant Arbiter
{R}{W}{W} — Legendary Creature — Angel — 4/3 — mythic
Flying, lifelink
Whenever you cast a noncreature spell that targets only Feather, you may choose any number of other creatures that spell could target and pay {2} for each of those creatures. If you do, for each of those creatures, copy that spell. The copy targets that creature. (Copies of permanent spells become tokens.)

## Fatal Grudge
{B}{R} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice a nonland permanent.
Each opponent chooses a permanent they control that shares a card type with the sacrificed permanent and sacrifices it.
Draw a card.

## Monkey Cage
{5} — Artifact — rare
When a creature enters, sacrifice this artifact and create X 2/2 green Monkey creature tokens, where X is that creature's mana value.

## Unholy Heat
{R} — Instant — common
Unholy Heat deals 2 damage to target creature or planeswalker.
Delirium — Unholy Heat deals 6 damage instead if there are four or more card types among cards in your graveyard.

## Guile
{3}{U}{U}{U} — Creature — Elemental Incarnation — 6/6 — rare
This creature can't be blocked except by three or more creatures.
If a spell or ability you control would counter a spell, instead exile that spell and you may play that card without paying its mana cost.
When Guile is put into a graveyard from anywhere, shuffle it into its owner's library.

## Mandible Justiciar
{1}{W} — Artifact Creature — Phyrexian Cleric — 2/1 — common
Lifelink
Whenever another artifact you control enters, this creature gets +1/+1 until end of turn.

## Infuriate
{R} — Instant — common
Target creature gets +3/+2 until end of turn.

## Kari Zev's Expertise
{1}{R}{R} — Sorcery — rare
Gain control of target creature or Vehicle until end of turn. Untap it. It gains haste until end of turn.
You may cast a spell with mana value 2 or less from your hand without paying its mana cost.

## Rat Out
{B} — Instant — common
Up to one target creature gets -1/-1 until end of turn. You create a 1/1 black Rat creature token with "This token can't block."

## Consecrate // Consume
{1}{W/B} // {2}{W}{B} — Instant // Sorcery — uncommon
Exile target card from a graveyard.
Draw a card. // Target player sacrifices a creature with the greatest power among creatures they control. You gain life equal to its power.

## Dream Tides
{2}{U}{U} — Enchantment — uncommon
Creatures don't untap during their controllers' untap steps.
At the beginning of each player's upkeep, that player may choose any number of tapped nongreen creatures they control and pay {2} for each creature chosen this way. If the player does, untap those creatures.

## Research Thief
{4}{U} — Artifact Creature — Moonfolk Wizard — 3/3 — rare
Flash
Flying
Whenever an artifact creature you control deals combat damage to a player, draw a card.

## Sawhorn Nemesis
{3}{R} — Creature — Dinosaur — 2/4 — rare
As this creature enters, choose a player.
If a source would deal damage to the chosen player or a permanent they control, it deals double that damage instead.

## Abuelo, Ancestral Echo
{1}{W}{U} — Legendary Creature — Spirit — 2/2 — rare
Flying, ward {2}
{1}{W}{U}: Exile another target creature or artifact you control. Return it to the battlefield under its owner's control at the beginning of the next end step.

## Copper-Leaf Angel
{5} — Artifact Creature — Angel — 2/2 — rare
Flying
{T}, Sacrifice X lands: Put X +1/+1 counters on this creature.

## Zefram Cochrane, Warp Pioneer
{2}{U} — Legendary Creature — Human Pilot — 2/3 — uncommon
You may look at the top card of your library any time.
Once during each of your turns, you may cast an artifact spell from the top of your library.
Spacecraft you control enter with two additional charge counters on them.

## Mysidian Elder
{2}{R} — Creature — Human Wizard — 1/3 — common
When this creature enters, create a 0/1 black Wizard creature token with "Whenever you cast a noncreature spell, this token deals 1 damage to each opponent."

## Rimescale Dragon
{5}{R}{R} — Snow Creature — Dragon — 5/5 — rare
Flying
{2}{S}: Tap target creature and put an ice counter on it. ({S} can be paid with one mana from a snow source.)
Creatures with ice counters on them don't untap during their controllers' untap steps.
