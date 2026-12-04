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

## Drain the Well
{2}{B/G}{B/G} — Sorcery — common
Destroy target land. You gain 2 life.

## Celestine, the Living Saint
{4}{W} — Legendary Creature — Human Warrior — 3/4 — rare
Flying, lifelink
Healing Tears — At the beginning of your end step, return target creature card with mana value X or less from your graveyard to the battlefield, where X is the amount of life you gained this turn.

## Ulvenwald Captive // Ulvenwald Abomination
{1}{G} — Creature — Werewolf Horror // Creature — Eldrazi Werewolf — 1/2 — common
Defender
{T}: Add {G}.
{5}{G}{G}: Transform this creature. // {T}: Add {C}{C}.

## Mangara's Equity
{1}{W}{W} — Enchantment — uncommon
As this enchantment enters, choose black or red.
At the beginning of your upkeep, sacrifice this enchantment unless you pay {1}{W}.
Whenever a creature of the chosen color deals damage to you or a white creature you control, this enchantment deals that much damage to that creature.

## Battering Ram
{2} — Artifact Creature — Construct — 1/1 — common
At the beginning of combat on your turn, this creature gains banding until end of combat. (Any creatures with banding, and up to one without, can attack in a band. Bands are blocked as a group. If any creatures with banding you control are being blocked by a creature, you divide that creature's combat damage, not its controller, among any of the creatures it's blocking.)
Whenever this creature becomes blocked by a Wall, destroy that Wall at end of combat.

## Seismic Shudder
{1}{R} — Instant — common
Seismic Shudder deals 1 damage to each creature without flying.

## Dark Maze
{4}{U} — Creature — Wall — 4/5 — common
Defender (This creature can't attack.)
{0}: This creature can attack this turn as though it didn't have defender. Exile it at the beginning of the next end step.

## Markov Enforcer
{4}{R}{R} — Creature — Vampire Soldier — 6/6 — rare
Whenever this creature or another Vampire you control enters, this creature fights up to one target creature an opponent controls.
Whenever a creature dealt damage by this creature this turn dies, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

## Susurian Dirgecraft
{4}{B} — Artifact — Spacecraft — 4/3 — uncommon
When this Spacecraft enters, each opponent sacrifices a nontoken creature of their choice.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 7+.)
7+ | Flying

## Gobhobbler Rats
{B}{R} — Creature — Rat — 2/2 — common
Hellbent — As long as you have no cards in hand, this creature gets +1/+0 and has "{B}: Regenerate this creature." (The next time it would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Agrus Kos, Eternal Soldier
{3}{W} — Legendary Creature — Spirit Soldier — 3/4 — rare
Vigilance
Whenever Agrus Kos becomes the target of an ability that targets only it, you may pay {1}{R/W}. If you do, copy that ability for each other creature you control that ability could target. Each copy targets a different one of those creatures. ({R/W} can be paid with either {R} or {W}.)

## Alluring Siren
{1}{U} — Creature — Siren — 1/1 — uncommon
{T}: Target creature an opponent controls attacks you this turn if able.

## Horizon Stone
{5} — Artifact — rare
If you would lose unspent mana, that mana becomes colorless instead.

## Anthropede
{3}{G} — Creature — Insect — 3/4 — common
Reach
When this creature enters, you may discard a card or pay {2}. When you do, destroy target Room.

## Return from the Wilds
{2}{G} — Sorcery — common
Choose two —
• Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
• Create a 1/1 white Human creature token.
• Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Champions from Beyond
{X}{W}{W} — Enchantment — rare
When this enchantment enters, create X 1/1 colorless Hero creature tokens.
Light Party — Whenever you attack with four or more creatures, scry 2, then draw a card.
Full Party — Whenever you attack with eight or more creatures, those creatures get +4/+4 until end of turn.

## Iron Man, Master of Machines
{2}{U}{R} — Legendary Artifact Creature — Human Hero — 1/4 — uncommon
Flying, vigilance
Iron Man gets +1/+0 for each other artifact you control.
Whenever Iron Man attacks, if an artifact entered the battlefield under your control this turn, draw a card.

## Restless Ridgeline
(no cost) — Land — rare
This land enters tapped.
{T}: Add {R} or {G}.
{2}{R}{G}: This land becomes a 3/4 red and green Dinosaur creature until end of turn. It's still a land.
Whenever this land attacks, another target attacking creature gets +2/+0 until end of turn. Untap that creature.

## Bandit's Talent
{1}{B} — Enchantment — Class — uncommon
(Gain the next level as a sorcery to add its ability.)
When this Class enters, each opponent discards two cards unless they discard a nonland card.
{B}: Level 2
At the beginning of each opponent's upkeep, if that player has one or fewer cards in hand, they lose 2 life.
{3}{B}: Level 3
At the beginning of your draw step, draw an additional card for each opponent who has one or fewer cards in hand.

## Opalescence
{2}{W}{W} — Enchantment — rare
Each other non-Aura enchantment is a creature in addition to its other types and has base power and base toughness each equal to its mana value.

## Auroral Procession
{G}{U} — Instant — uncommon
Return target card from your graveyard to your hand.

## Serene Heart
{1}{G} — Instant — common
Destroy all Auras.

## Gilt-Leaf Seer
{2}{G} — Creature — Elf Shaman — 2/2 — common
{G}, {T}: Look at the top two cards of your library, then put them back in any order.

## Corrupted Zendikon
{1}{B} — Enchantment — Aura — common
Enchant land
Enchanted land is a 3/3 black Ooze creature. It's still a land.
When enchanted land dies, return that card to its owner's hand.

## Lightning Dart
{1}{R} — Instant — uncommon
Lightning Dart deals 1 damage to target creature. If that creature is white or blue, Lightning Dart deals 4 damage to it instead.

## Crater Hellion
{4}{R}{R} — Creature — Hellion Beast — 6/6 — rare
Echo {4}{R}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature enters, it deals 4 damage to each other creature.

## Cait, Cage Brawler
{R}{G} — Legendary Creature — Human Warrior — 1/1 — rare
During your turn, Cait has indestructible.
Whenever Cait attacks, you and defending player each draw a card, then discard a card. Put two +1/+1 counters on Cait if you discarded the card with the greatest mana value among those cards or tied for greatest.

## Lena, Selfless Champion
{4}{W}{W} — Legendary Creature — Human Knight — 3/3 — rare
When Lena enters, create a 1/1 white Soldier creature token for each nontoken creature you control.
Sacrifice Lena: Creatures you control with power less than Lena's power gain indestructible until end of turn.

## Dimensional Infiltrator
{1}{U} — Creature — Eldrazi — 2/1 — rare
Devoid (This card has no color.)
Flash
Flying
{1}{C}: Target opponent exiles the top card of their library. If it's a land card, you may return this creature to its owner's hand. ({C} represents colorless mana.)

## Assassin Gauntlet
{2}{U} — Artifact — Equipment — uncommon
When this Equipment enters, attach it to up to one target creature you control. Tap all creatures target opponent controls.
Equipped creature gets +1/+1 and has "Whenever this creature deals combat damage to a player, draw a card, then discard a card."
Equip {2}

## Mana Cache
{1}{R}{R} — Enchantment — rare
At the beginning of each player's end step, put a charge counter on this enchantment for each untapped land that player controls.
Remove a charge counter from this enchantment: Add {C}. Any player may activate this ability but only during their turn before the end step.

## Garruk, Cursed Huntsman
{4}{B}{G} — Legendary Planeswalker — Garruk — mythic
0: Create two 2/2 black and green Wolf creature tokens with "When this token dies, put a loyalty counter on each Garruk you control."
−3: Destroy target creature. Draw a card.
−6: You get an emblem with "Creatures you control get +3/+3 and have trample."

## Awaken the Erstwhile
{3}{B}{B} — Sorcery — rare
Each player discards all the cards in their hand, then creates that many 2/2 black Zombie creature tokens.

## Time Stop
{4}{U}{U} — Instant — rare
End the turn. (Exile all spells and abilities, including this spell. The player whose turn it is discards down to their maximum hand size. Damage heals and "this turn" and "until end of turn" effects end.)

## House Cartographer
{1}{G} — Creature — Human Scout Survivor — 2/2 — uncommon
Survival — At the beginning of your second main phase, if this creature is tapped, reveal cards from the top of your library until you reveal a land card. Put that card into your hand and the rest on the bottom of your library in a random order.

## All Good Things...
{3}{G}{U} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I, II, III — Draw two cards, then exile a card from your hand.
IV — If all cards exiled with this Saga share a card type, you gain 10 life.

## Viashino Slasher
{1}{R} — Creature — Lizard Warrior — 1/2 — common
{R}: This creature gets +1/-1 until end of turn.

## Matopi Golem
{5} — Artifact Creature — Golem — 3/3 — uncommon
{1}: Regenerate this creature. When it regenerates this way, put a -1/-1 counter on it.

## Quinjet Technician
{1}{R} — Creature — Human Artificer — 2/1 — common
{T}: Add {R}.
{T}: Add {R}{R}. Spend this mana only to activate power-up abilities.

## Caustic Wasps
{2}{G} — Creature — Insect — 1/1 — uncommon
Flying
Whenever this creature deals combat damage to a player, you may destroy target artifact that player controls.

## Shield of Duty and Reason
{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature has protection from green and from blue.

## Decorum Dissertation
{3}{B}{B} — Sorcery — Lesson — mythic
Target player draws two cards and loses 2 life.
Paradigm (Then exile this spell. After you first resolve a spell with this name, you may cast a copy of it from exile without paying its mana cost at the beginning of each of your first main phases.)

## Plague Fiend
{1}{B} — Creature — Insect — 1/1 — common
Whenever this creature deals combat damage to a creature, destroy that creature unless its controller pays {2}.

## Roilmage's Trick
{3}{U} — Instant — common
Converge — Creatures your opponents control get -X/-0 until end of turn, where X is the number of colors of mana spent to cast this spell.
Draw a card.

## Jace, the Living Guildpact
{2}{U}{U} — Legendary Planeswalker — Jace — mythic
+1: Look at the top two cards of your library. Put one of them into your graveyard.
−3: Return another target nonland permanent to its owner's hand.
−8: Each player shuffles their hand and graveyard into their library. You draw seven cards.

## Asphodel Wanderer
{B} — Creature — Skeleton Soldier — 1/1 — common
{2}{B}: Regenerate this creature.

## Prescient Chimera
{3}{U}{U} — Creature — Chimera — 3/4 — common
Flying
Whenever you cast an instant or sorcery spell, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Isu the Abominable
{3}{U}{U} — Legendary Snow Creature — Yeti — 5/5 — mythic
You may look at the top card of your library any time.
You may play snow lands and cast snow spells from the top of your library.
Whenever another snow permanent you control enters, you may pay {G}, {W}, or {U}. If you do, put a +1/+1 counter on Isu.

## Demonic Tutor
{1}{B} — Sorcery — mythic
Search your library for a card, put that card into your hand, then shuffle.

## March of the Canonized
{X}{W}{W} — Enchantment — rare
When this enchantment enters, create X 1/1 white Vampire creature tokens with lifelink.
At the beginning of your upkeep, if your devotion to white and black is seven or greater, create a 4/3 white and black Vampire Demon creature token with flying.

## Energy Bolt
{X}{R}{W} — Sorcery — rare
Choose one —
• Energy Bolt deals X damage to target player or planeswalker.
• Target player gains X life.

## Wild Leotau
{2}{G}{G} — Creature — Cat — 5/4 — common
At the beginning of your upkeep, sacrifice this creature unless you pay {G}.

## Giant Harbinger
{4}{R} — Creature — Giant Shaman — 3/4 — uncommon
When this creature enters, you may search your library for a Giant card, reveal it, then shuffle and put that card on top.

## Skullcrack
{1}{R} — Instant — uncommon
Players can't gain life this turn. Damage can't be prevented this turn. Skullcrack deals 3 damage to target player or planeswalker.

## Collation Trimatrix
{B} — Artifact Creature — Borg — 1/1 — rare
Tap three untapped artifact creatures you control: You draw a card and lose 1 life.

## Debris Field Crusher
{4}{R} — Artifact — Spacecraft — 1/5 — uncommon
When this Spacecraft enters, it deals 3 damage to any target.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 8+.)
8+ | Flying
{1}{R}: This Spacecraft gets +2/+0 until end of turn.

## Mask of the Schemer
{2}{U} — Artifact — Equipment — rare
Whenever equipped creature deals combat damage to a player, it connives X, where X is the amount of damage it dealt to that player. (Draw X cards, then discard X cards. Put a +1/+1 counter on that creature for each nonland card discarded this way.)
Equip {2}

## Captured by Lagacs
{1}{G}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block.
When this Aura enters, support 2. (Put a +1/+1 counter on each of up to two target creatures.)

## March from the Tomb
{3}{W}{B} — Sorcery — rare
Return any number of target Ally creature cards with total mana value 8 or less from your graveyard to the battlefield.

## Jump Scare
{W} — Instant — common
Until end of turn, target creature gets +2/+2, gains flying, and becomes a Horror enchantment creature in addition to its other types.

## Emberhorn Minotaur
{3}{R} — Creature — Minotaur Warrior — 4/3 — common
You may exert this creature as it attacks. When you do, it gets +1/+1 and gains menace until end of turn. (An exerted creature won't untap during your next untap step. A creature with menace can't be blocked except by two or more creatures.)

## Decorated Griffin
{4}{W} — Creature — Griffin — 2/3 — uncommon
Flying
{1}{W}: Prevent the next 1 combat damage that would be dealt to you this turn.

## Academy Journeymage
{4}{U} — Creature — Human Wizard — 3/2 — common
This spell costs {1} less to cast if you control a Wizard.
When this creature enters, return target creature an opponent controls to its owner's hand.

## Eye of the Storm
{5}{U}{U} — Enchantment — rare
Whenever a player casts an instant or sorcery card, exile it. Then that player copies each instant or sorcery card exiled with this enchantment. For each copy, the player may cast the copy without paying its mana cost.

## Center Soul
{1}{W} — Instant — common
Target creature you control gains protection from the color of your choice until end of turn.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Glimpse the Core
{1}{G} — Sorcery — uncommon
Choose one —
• Search your library for a basic Forest card, put that card onto the battlefield tapped, then shuffle.
• Return target Cave card from your graveyard to the battlefield tapped.

## Dwarven Priest
{3}{W} — Creature — Dwarf Cleric — 2/4 — common
When this creature enters, you gain 1 life for each creature you control.

## Lat-Nam Adept
{3}{U} — Creature — Human Wizard — 3/3 — common
Whenever you draw your second card each turn, put a +1/+1 counter on this creature.

## High-Flying Ace
{2}{W} — Creature — Bird Mutant — 2/3 — common
Flying
{3}{W}: Target creature without flying gains flying until end of turn. Activate only as a sorcery.

## Icy Reception
{1}{U} — Instant — common
Choose one —
• Counter target creature or legendary spell unless its controller pays {3}.
• Target creature gets -5/-0 until end of turn.

## Jadzia Dax, Living Legacy
{1}{G} — Legendary Creature — Trill Scientist — 0/1 — mythic
At the beginning of your first main phase, put a +1/+1 counter on Jadzia Dax, then add an amount of {G} equal to the number of counters on her.
Transfer Symbiont — {2}{G}, Discard this card: Put two +1/+1 counters on target creature.

## Scute Mob
{G} — Creature — Insect — 1/1 — rare
At the beginning of your upkeep, if you control five or more lands, put four +1/+1 counters on this creature.

## Rotisserie Elemental
{R} — Creature — Elemental — 1/1 — rare
Menace
Whenever this creature deals combat damage to a player, put a skewer counter on this creature. Then you may sacrifice it. If you do, exile the top X cards of your library, where X is the number of skewer counters on this creature. You may play those cards this turn.

## Lead by Example
{1}{G} — Instant — common
Support 2. (Put a +1/+1 counter on each of up to two target creatures.)

## Pouncing Lynx
{1}{W} — Creature — Cat — 2/1 — common
During your turn, this creature has first strike.

## Pentarch Paladin
{2}{W}{W}{W} — Creature — Human Knight — 3/3 — rare
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
As this creature enters, choose a color.
{W}{W}, {T}: Destroy target permanent of the chosen color.

## Imperial Hellkite
{5}{R}{R} — Creature — Dragon — 6/6 — rare
Flying
Morph {6}{R}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, you may search your library for a Dragon card, reveal it, put it into your hand, then shuffle.

## Saruman's Trickery
{1}{U}{U} — Instant — uncommon
Counter target spell.
Amass Orcs 1. (Put a +1/+1 counter on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

## Raiders' Wake
{3}{B} — Enchantment — uncommon
Whenever an opponent discards a card, that player loses 2 life.
Raid — At the beginning of your end step, if you attacked this turn, target opponent discards a card.

## Akki Rockspeaker
{1}{R} — Creature — Goblin Shaman — 1/1 — common
When this creature enters, add {R}.

## Gisa and Geralf
{2}{U}{B} — Legendary Creature — Human Wizard — 4/4 — rare
When Gisa and Geralf enters, mill four cards.
Once during each of your turns, you may cast a Zombie creature spell from your graveyard.

## Mob Rule
{4}{R}{R} — Sorcery — rare
Choose one —
• Gain control of all creatures with power 4 or greater until end of turn. Untap those creatures. They gain haste until end of turn.
• Gain control of all creatures with power 3 or less until end of turn. Untap those creatures. They gain haste until end of turn.

## Raise the Past
{2}{W}{W} — Sorcery — rare
Return all creature cards with mana value 2 or less from your graveyard to the battlefield.

## Darkwater Egg
{1} — Artifact — uncommon
{2}, {T}, Sacrifice this artifact: Add {U}{B}. Draw a card. (Activate only as an instant.)

## Eye Collector
{B} — Creature — Faerie — 1/1 — common
Flying
Whenever this creature deals combat damage to a player, each player mills a card. (Each player puts the top card of their library into their graveyard.)

## Steelclad Serpent
{5}{U} — Artifact Creature — Serpent — 4/5 — common
This creature can't attack unless you control another artifact.

## Torrent Sculptor // Flamethrower Sonata
{2}{U}{U} — Creature — Merfolk Wizard // Sorcery — 2/2 — rare
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
When this creature enters, exile an instant or sorcery card from your graveyard. Put a number of +1/+1 counters on this creature equal to half that card's mana value, rounded up. // Discard a card, then draw a card. When you discard an instant or sorcery card this way, Flamethrower Sonata deals damage equal to that card's mana value to target creature or planeswalker you don't control.

## Cromat
{W}{U}{B}{R}{G} — Legendary Creature — Illusion — 5/5 — rare
{W}{B}: Destroy target creature blocking or blocked by Cromat.
{U}{R}: Cromat gains flying until end of turn.
{B}{G}: Regenerate Cromat.
{R}{W}: Cromat gets +1/+1 until end of turn.
{G}{U}: Put Cromat on top of its owner's library.

## Irresistible Prey
{G} — Sorcery — uncommon
Target creature must be blocked this turn if able.
Draw a card.

## First Family
{2}{G}{U} — Instant — rare
You draw X cards and gain X life, where X is the number of colors among permanents you control and spells you've cast this turn.

## Ember-Eye Wolf
{1}{R} — Creature — Wolf — 1/2 — common
Haste
{1}{R}: This creature gets +2/+0 until end of turn.

## Infinite Diversity
{7}{R}{R} — Sorcery — mythic
Federation — Exile target instant or sorcery card from your graveyard. Copy that card X times, where X is the number of creature types among non-Borg creatures you control. You may cast the copies without paying their mana costs. Exile Infinite Diversity.

## Clot Sliver
{1}{B} — Creature — Sliver — 1/1 — common
All Slivers have "{2}: Regenerate this permanent."

## Arcane Subtraction
{1}{U} — Instant — common
Target creature gets -4/-0 until end of turn.
Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

## Country Roads
(no cost) — Land — uncommon
This land enters tapped unless you control a Mount or Vehicle.
{T}: Add {W}.
{1}{W}, {T}, Sacrifice this land: Create a 1/1 colorless Pilot creature token with "This token saddles Mounts and crews Vehicles as though its power were 2 greater." Activate only as a sorcery.

## Tempest Angler
{1}{U/R}{U/R} — Creature — Otter Wizard — 2/2 — common
Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

## Festerleech
{B} — Creature — Zombie Leech — 1/1 — uncommon
Whenever this creature deals combat damage to a player, you mill two cards.
{1}{B}: This creature gets +2/+2 until end of turn. Activate only once each turn.

## Ramosian Sky Marshal
{3}{W}{W} — Creature — Human Rebel — 3/3 — rare
Flying
{7}, {T}: Search your library for a Rebel permanent card with mana value 6 or less, put it onto the battlefield, then shuffle.

## Warmaker Gunship
{2}{R} — Artifact — Spacecraft — 4/3 — rare
When this Spacecraft enters, it deals damage equal to the number of artifacts you control to target creature an opponent controls.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 6+.)
6+ | Flying

## Skyward Eye Prophets
{3}{G}{W}{U} — Creature — Human Wizard — 3/3 — uncommon
Vigilance
{T}: Reveal the top card of your library. If it's a land card, put it onto the battlefield. Otherwise, put it into your hand.

## Lapis Orb of Dragonkind
{2}{U} — Artifact — common
{T}: Add {U}. When you spend this mana to cast a Dragon creature spell, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Hooded Brawler
{2}{G} — Creature — Snake Warrior — 3/2 — common
You may exert this creature as it attacks. When you do, it gets +2/+2 until end of turn. (An exerted creature won't untap during your next untap step.)

## Beck // Call
{G}{U} // {4}{W}{U} — Sorcery // Sorcery — rare
Whenever a creature enters this turn, you may draw a card.
Fuse (You may cast one or both halves of this card from your hand.) // Create four 1/1 white Bird creature tokens with flying.
Fuse (You may cast one or both halves of this card from your hand.)

## Mirari's Wake
{3}{G}{W} — Enchantment — mythic
Creatures you control get +1/+1.
Whenever you tap a land for mana, add one mana of any type that land produced.

## Ceaseless Conflict
{3}{W}{W} — Sorcery — rare
Destroy all creatures. Then create a 3/2 red and white Spirit creature token for each nontoken creature you controlled that was destroyed this way.

## Worf, Son of Mogh
{1}{R}{W} — Legendary Creature — Klingon Warrior Officer — 3/3 — rare
Menace
Other Officers you control get +1/+1.
Seek out — Whenever you draw your second card each turn, create a 1/1 red Officer creature token.

## Ghoulcaller's Chant
{B} — Sorcery — common
Choose one —
• Return target creature card from your graveyard to your hand.
• Return two target Zombie cards from your graveyard to your hand.

## Karplusan Strider
{3}{G} — Creature — Yeti — 3/4 — uncommon
This creature can't be the target of blue or black spells.

## Werebear
{1}{G} — Creature — Human Bear Druid — 1/1 — common
{T}: Add {G}.
Threshold — This creature gets +3/+3 as long as there are seven or more cards in your graveyard.

## Zenith Seeker
{3}{U} — Creature — Bird Wizard — 2/2 — uncommon
Flying
Whenever you cycle or discard a card, target creature gains flying until end of turn.

## Hemosymbic Mite
{G} — Creature — Mite — 1/1 — uncommon
Whenever this creature becomes tapped, another target creature you control gets +X/+X until end of turn, where X is this creature's power.

## Doomsday
{B}{B}{B} — Sorcery — rare
Search your library and graveyard for five cards and exile the rest. Put the chosen cards on top of your library in any order. You lose half your life, rounded up.

## Star Pupil
{W} — Creature — Human Wizard — 0/0 — common
This creature enters with a +1/+1 counter on it.
When this creature dies, put its counters on target creature you control.

## Thief of Blood
{4}{B}{B} — Creature — Vampire — 1/1 — uncommon
Flying
As this creature enters, remove all counters from all permanents. This creature enters with a +1/+1 counter on it for each counter removed this way.

## Skyclave Shadowcat
{3}{B} — Creature — Cat Horror — 3/3 — uncommon
{1}{B}, Sacrifice another creature: Put a +1/+1 counter on this creature.
Whenever a creature you control with a +1/+1 counter on it dies, draw a card.

## Reito Lantern
{2} — Artifact — uncommon
{3}: Put target card from a graveyard on the bottom of its owner's library.

## Undercity Eliminator
{3}{B}{B} — Creature — Gorgon Assassin — 3/3 — uncommon
When this creature enters, you may sacrifice an artifact or creature. When you do, exile target creature an opponent controls.

## Research the Deep
{1}{U} — Sorcery — uncommon
Draw a card. Clash with an opponent. If you win, return Research the Deep to its owner's hand. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Sinister Possession
{B} — Enchantment — Aura — common
Enchant creature
Whenever enchanted creature attacks or blocks, its controller loses 2 life.

## Minamo Sightbender
{1}{U} — Creature — Human Wizard — 1/2 — uncommon
{X}, {T}: Target creature with power X or less can't be blocked this turn.

## Eternal Thirst
{1}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature has lifelink and "Whenever a creature an opponent controls dies, put a +1/+1 counter on this creature." (Damage dealt by a creature with lifelink also causes its controller to gain that much life.)

## Chastise
{3}{W} — Instant — uncommon
Destroy target attacking creature. You gain life equal to its power.

## Noxious Toad
{2}{B} — Creature — Frog — 1/1 — uncommon
When this creature dies, each opponent discards a card.

## Gift of Fangs
{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2 as long as it's a Vampire. Otherwise, it gets -2/-2.

## Sardian Avenger
{1}{R} — Creature — Goblin Warrior — 1/1 — rare
First strike, trample
Whenever this creature attacks, it gets +X/+0 until end of turn, where X is the number of artifacts your opponents control.
Whenever an artifact an opponent controls is put into a graveyard from the battlefield, this creature deals 1 damage to that player.

## Bag of Holding
{1} — Artifact — uncommon
Whenever you discard a card, exile that card from your graveyard.
{2}, {T}: Draw a card, then discard a card.
{4}, {T}, Sacrifice this artifact: Return all cards exiled with this artifact to their owner's hand.

## Bolt Hound
{2}{R} — Creature — Elemental Dog — 2/2 — uncommon
Haste (This creature can attack and {T} as soon as it comes under your control.)
Whenever this creature attacks, other creatures you control get +1/+0 until end of turn.

## Paladin's Shield
{1}{W} — Artifact — Equipment — common
Flash
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +0/+2.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Vrondiss, Rage of Ancients
{3}{R}{G} — Legendary Creature — Dragon Barbarian — 5/4 — mythic
Enrage — Whenever Vrondiss is dealt damage, you may create a 5/4 red and green Dragon Spirit creature token with "When this token deals damage, sacrifice it."
Whenever you roll one or more dice, you may have Vrondiss deal 1 damage to itself.

## Vigean Hydropon
{1}{G}{U} — Creature — Plant Mutant — 0/0 — common
Graft 5 (This creature enters with five +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
This creature can't attack or block.

## Vanishment
{4}{U} — Instant — uncommon
Put target nonland permanent on top of its owner's library.
Miracle {U} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

## Invigorating Falls
{2}{G}{G} — Sorcery — common
You gain life equal to the number of creature cards in all graveyards.

## Thirst for Knowledge
{2}{U} — Instant — uncommon
Draw three cards. Then discard two cards unless you discard an artifact card.

## Sorcerous Sight
{U} — Sorcery — common
Look at target opponent's hand.
Draw a card.

## Hour of Defeat
{3}{B} — Instant — common
Destroy target creature. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Down // Dirty
{3}{B} // {2}{G} — Sorcery // Sorcery — uncommon
Target player discards two cards.
Fuse (You may cast one or both halves of this card from your hand.) // Return target card from your graveyard to your hand.
Fuse (You may cast one or both halves of this card from your hand.)

## Surrounded by Orcs
{3}{U} — Sorcery — common
Amass Orcs 3, then target player mills X cards, where X is the amassed Army's power. (To amass Orcs 3, put three +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

## Jötun Owl Keeper
{2}{W} — Creature — Giant — 3/3 — uncommon
Cumulative upkeep {W} or {U} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
When this creature dies, create a 1/1 white Bird creature token with flying for each age counter on it.

## Unconventional Tactics
{2}{W} — Sorcery — uncommon
Target creature gets +3/+3 and gains flying until end of turn.
Whenever a Zombie you control enters, you may pay {W}. If you do, return this card from your graveyard to your hand.

## Steampath Charger
{1}{R} — Creature — Lizard Warlock — 2/1 — common
Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
When this creature dies, it deals 1 damage to target player.

## Ulamog's Reclaimer
{4}{U} — Creature — Eldrazi Processor — 2/5 — uncommon
Devoid (This card has no color.)
When this creature enters, you may put a card an opponent owns from exile into that player's graveyard. If you do, return target instant or sorcery card from your graveyard to your hand.

## Goblin Shortcutter
{1}{R} — Creature — Goblin Scout — 2/1 — common
When this creature enters, target creature can't block this turn.

## Bloodbraid Marauder
{1}{R} — Creature — Human Berserker — 3/1 — rare
This creature can't block.
Delirium — This spell has cascade as long as there are four or more card types among cards in your graveyard. (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)

## Nessian Demolok
{3}{G}{G} — Creature — Beast — 3/3 — uncommon
Tribute 3 (As this creature enters, an opponent of your choice may put three +1/+1 counters on it.)
When this creature enters, if tribute wasn't paid, destroy target noncreature permanent.

## Bio-Asset Allocator
{3}{B}{B} — Artifact Creature — Borg — 3/4 — rare
Artifact creatures you control have "Whenever this creature attacks, each opponent loses 1 life and you gain 1 life."

## Boltfire
{R} — Sorcery — rare
Boltfire deals 2 damage to any target.
Flashforward {4}{R} (You may cast this card from exile for its flashforward cost. Then put it on the bottom of your library.)

## Quicksilver Fountain
{3} — Artifact — rare
At the beginning of each player's upkeep, that player puts a flood counter on target non-Island land they control of their choice. That land is an Island for as long as it has a flood counter on it.
At the beginning of each end step, if all lands on the battlefield are Islands, remove all flood counters from them.

## Mobilization
{2}{W} — Enchantment — rare
Soldier creatures have vigilance.
{2}{W}: Create a 1/1 white Soldier creature token.

## Moonlit Wake
{2}{W} — Enchantment — uncommon
Whenever a creature dies, you gain 1 life.

## Moriok Rigger
{2}{B} — Creature — Human Rogue Rigger — 2/2 — rare
Whenever an artifact is put into a graveyard from the battlefield, you may put a +1/+1 counter on this creature.

## Malfunction
{3}{U} — Enchantment — Aura — common
Enchant artifact or creature
When this Aura enters, tap enchanted permanent.
Enchanted permanent doesn't untap during its controller's untap step.

## Sporogenesis
{3}{G} — Enchantment — rare
At the beginning of your upkeep, you may put a fungus counter on target nontoken creature.
Whenever a creature with a fungus counter on it dies, create a 1/1 green Saproling creature token for each fungus counter on that creature.
When this enchantment leaves the battlefield, remove all fungus counters from all creatures.

## Fractured Loyalty
{1}{R} — Enchantment — Aura — uncommon
Enchant creature
Whenever enchanted creature becomes the target of a spell or ability, that spell or ability's controller gains control of that creature. (This effect lasts indefinitely.)

## Hunger of the Nim
{1}{B} — Sorcery — common
Target creature gets +1/+0 until end of turn for each artifact you control.

## Slash of Talons
{W} — Instant — common
Slash of Talons deals 2 damage to target attacking or blocking creature.

## Slime Molding
{X}{G} — Sorcery — common
Create an X/X green Ooze creature token.

## Fortifying Provisions
{2}{W} — Enchantment — common
Creatures you control get +0/+1.
When this enchantment enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Guild Summit
{2}{U} — Enchantment — uncommon
When this enchantment enters, you may tap any number of untapped Gates you control. Draw a card for each Gate tapped this way.
Whenever a Gate you control enters, draw a card.

## Ichorplate Golem
{3} — Artifact Creature — Phyrexian Golem — 2/3 — uncommon
Whenever a creature you control enters, if it has one or more oil counters on it, put an oil counter on it.
Creatures you control with oil counters on them get +1/+1.

## Guidance Failure
{3}{U} — Instant — common
This spell costs {1} less to cast if it targets an attacking creature.
Target creature or Spacecraft's owner puts it on their choice of the top or bottom of their library.

## Village Messenger // Moonrise Intruder
{R} — Creature — Human Werewolf // Creature — Werewolf — 1/1 — common
Haste
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Menace (This creature can't be blocked except by two or more creatures.)
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Rhystic Scrying
{2}{U}{U} — Sorcery — uncommon
Draw three cards. Then if any player pays {2}, discard three cards.

## Airlift Chaplain
{2}{W} — Creature — Human Cleric — 1/1 — common
Flying
When this creature enters, mill three cards. You may put a Plains card or a creature card with mana value 3 or less from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

## Avengers Quinjet
{5} — Artifact — Vehicle — 4/4 — rare
Flying
Whenever this Vehicle enters or attacks, choose one —
• You may put a Hero creature card from your hand onto the battlefield.
• Return target Hero creature card from your graveyard to your hand.
Crew 3

## Infectious Horror
{3}{B} — Creature — Zombie Horror — 2/2 — common
Whenever this creature attacks, each opponent loses 2 life.

## Meltstrider's Resolve
{G} — Enchantment — Aura — uncommon
Enchant creature you control
When this Aura enters, enchanted creature fights up to one target creature an opponent controls. (Each deals damage equal to its power to the other.)
Enchanted creature gets +0/+2 and can't be blocked by more than one creature.

## Vindictive Flamestoker
{R} — Creature — Phyrexian Wizard — 1/2 — rare
Whenever you cast a noncreature spell, put an oil counter on this creature.
{6}{R}, Sacrifice this creature: Discard your hand, then draw four cards. This ability costs {1} less to activate for each oil counter on this creature.

## Primal Vigor
{4}{G} — Enchantment — rare
If one or more tokens would be created, twice that many of those tokens are created instead.
If one or more +1/+1 counters would be put on a creature, twice that many +1/+1 counters are put on that creature instead.

## Mistcaller
{U} — Creature — Merfolk Wizard — 1/1 — rare
Sacrifice this creature: Until end of turn, if a nontoken creature would enter and it wasn't cast, exile it instead.

## Danitha, New Benalia's Light
{1}{G}{W} — Legendary Creature — Human Knight — 2/2 — rare
Vigilance, trample, lifelink
Once during each of your turns, you may cast an Aura or Equipment spell from your graveyard.

## Death Tyrant
{4}{B} — Creature — Beholder Skeleton — 4/6 — rare
Menace
Negative Energy Cone — Whenever an attacking creature you control or a blocking creature an opponent controls dies, create a 2/2 black Zombie creature token.
{5}{B}: Return this card from your graveyard to the battlefield tapped.

## Boneyard Desecrator
{3}{B} — Creature — Zombie Mercenary — 3/4 — common
Menace
{1}{B}, Sacrifice another creature: Put a +1/+1 counter on this creature. If an outlaw was sacrificed this way, create a Treasure token. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)

## Futurist Operative
{3}{U} — Creature — Human Ninja — 3/4 — uncommon
As long as this creature is tapped, it's a Human Citizen with base power and toughness 1/1 and can't be blocked.
{2}{U}: Untap this creature.

## Slayer's Cleaver
{3} — Artifact — Equipment — uncommon
Equipped creature gets +3/+1 and must be blocked by an Eldrazi if able.
Equip {4}

## Vedalken Infuser
{3}{U} — Creature — Vedalken Wizard — 1/4 — common
At the beginning of your upkeep, you may put a charge counter on target artifact.

## Immolation Shaman
{1}{R} — Creature — Lizard Shaman — 1/3 — rare
Whenever an opponent activates an ability of an artifact, creature, or land that isn't a mana ability, this creature deals 1 damage to that player.
{3}{R}{R}: This creature gets +3/+3 and gains menace until end of turn.

## Mind Peel
{B} — Sorcery — uncommon
Buyback {2}{B}{B} (You may pay an additional {2}{B}{B} as you cast this spell. If you do, put this card into your hand as it resolves.)
Target player discards a card.

## Dwarven Song
{R} — Instant — uncommon
One or more target creatures become red until end of turn.

## Spiritual Asylum
{2}{W}{W} — Enchantment — rare
Creatures and lands you control have shroud. (They can't be the targets of spells or abilities.)
When a creature you control attacks, sacrifice this enchantment.

## Arcane Investigator
{1}{U} — Creature — Elf Wizard — 2/1 — common
Search the Room — {5}{U}: Roll a d20.
1—9 | Draw a card.
10—20 | Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

## Glaive of the Guildpact
{2} — Artifact — Equipment — uncommon
Equipped creature gets +1/+0 for each Gate you control and has vigilance and menace. (A creature with menace can't be blocked except by two or more creatures.)
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Insectoid Exterminator
{2}{B} — Creature — Insect Mutant — 2/2 — common
Flying
Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Ardoz, Cobbler of War
{1}{R} — Legendary Creature — Goblin Shaman — 1/1 — rare
Haste
Whenever Ardoz or another creature you control enters, that creature gets +2/+0 until end of turn.
{3}{R}: Create a 1/1 red Goblin creature token with haste. Activate only as a sorcery.

## Kyoki, Sanity's Eclipse
{4}{B}{B} — Legendary Creature — Demon Spirit — 6/4 — rare
Whenever you cast a Spirit or Arcane spell, target opponent exiles a card from their hand.

## Moraug, Fury of Akoum
{4}{R}{R} — Legendary Creature — Minotaur Warrior — 6/6 — mythic
Each creature you control gets +1/+0 for each time it has attacked this turn.
Landfall — Whenever a land you control enters, if it's your main phase, there's an additional combat phase after this phase. At the beginning of that combat, untap all creatures you control.

## Master of the Pearl Trident
{U}{U} — Creature — Merfolk — 2/2 — rare
Other Merfolk creatures you control get +1/+1 and have islandwalk. (They can't be blocked as long as defending player controls an Island.)

## Light of the Legion
{4}{W}{W} — Creature — Angel — 5/5 — rare
Flying
Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
When this creature dies, put a +1/+1 counter on each white creature you control.

## Drownyard Behemoth
{9} — Creature — Eldrazi Crab — 5/7 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Emerge {7}{U} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
This creature has hexproof as long as it entered this turn.

## Baleful Eidolon
{1}{B} — Enchantment Creature — Spirit — 1/1 — common
Bestow {4}{B} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
Enchanted creature gets +1/+1 and has deathtouch.

## Azorius Arrester
{1}{W} — Creature — Human Soldier — 2/1 — common
When this creature enters, detain target creature an opponent controls. (Until your next turn, that creature can't attack or block and its activated abilities can't be activated.)

## High Fae Trickster
{3}{U} — Creature — Faerie Wizard — 4/2 — rare
Flash (You may cast this spell any time you could cast an instant.)
Flying
You may cast spells as though they had flash.

## Excalibur, Sword of Eden
{12} — Legendary Artifact — Equipment — rare
This spell costs {X} less to cast, where X is the total mana value of historic permanents you control. (Artifacts, legendaries, and Sagas are historic.)
Equipped creature gets +10/+0 and has vigilance.
Equip legendary creature {2}

## Tamiyo's Logbook
{2}{U} — Artifact — Book — uncommon
{5}{U}, {T}: Draw a card. This ability costs {1} less to activate for each other artifact you control.

## Quarry Colossus
{5}{W}{W} — Creature — Giant — 5/6 — uncommon
When this creature enters, put target creature into its owner's library just beneath the top X cards of that library, where X is the number of Plains you control.

## Chaos Lord
{4}{R}{R}{R} — Creature — Human — 7/7 — rare
First strike
At the beginning of your upkeep, target opponent gains control of this creature if the number of permanents is even.
This creature can attack as though it had haste unless it entered this turn.

## Dwarven Hammer
{2}{R} — Artifact — Equipment — common
When this Equipment enters, you may pay {2}. If you do, create a 2/1 red Dwarf Berserker creature token, then attach this Equipment to it.
Equipped creature gets +3/+0 and has trample.
Equip {3}

## Noggle Ransacker
{2}{U/R} — Creature — Noggle Rogue — 2/1 — uncommon
When this creature enters, each player draws two cards, then discards a card at random.

## Valgavoth, Harrower of Souls
{2}{B}{R} — Legendary Creature — Elder Demon — 4/4 — mythic
Flying
Ward—Pay 2 life.
Whenever an opponent loses life for the first time during each of their turns, put a +1/+1 counter on Valgavoth and draw a card.

## The Night of the Doctor
{4}{W}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after II.)
I — Destroy all creatures.
II — Return target legendary creature card from your graveyard to the battlefield. Put your choice of a first strike, vigilance, or lifelink counter on it.

## Rain of Revelation
{3}{U} — Instant — uncommon
Draw three cards, then discard a card.

## Ornate Kanzashi
{5} — Artifact — rare
{2}, {T}: Target opponent exiles the top card of their library. You may play that card this turn.

## Flamewright
{R}{W} — Creature — Human Artificer — 1/1 — uncommon
{1}, {T}: Create a 1/1 colorless Construct artifact creature token with defender.
{T}, Sacrifice a creature with defender: This creature deals 1 damage to any target.

## Cinder Hellion
{4}{R} — Creature — Hellion — 4/4 — common
Trample
When this creature enters, it deals 2 damage to target opponent or planeswalker.

## Boggart Loggers
{2}{B} — Creature — Goblin Rogue — 2/1 — common
Forestwalk (This creature can't be blocked as long as defending player controls a Forest.)
{2}{B}, Sacrifice this creature: Destroy target Treefolk or Forest.

## Prophetic Titan
{4}{U}{R} — Creature — Giant Wizard — 4/4 — uncommon
Delirium — When this creature enters, choose one. If there are four or more card types among cards in your graveyard, choose both instead.
• This creature deals 4 damage to any target.
• Look at the top four cards of your library. Put one of them into your hand and the rest on the bottom of your library in a random order.

## Goblin Wizardry
{3}{R} — Instant — common
Create two 1/1 red Goblin Wizard creature tokens with prowess. (Whenever you cast a noncreature spell, they get +1/+1 until end of turn.)

## Bituminous Blast
{3}{B}{R} — Instant — uncommon
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
Bituminous Blast deals 4 damage to target creature.

## Korvold, Gleeful Glutton
{5}{B}{R}{G} — Legendary Creature — Dragon Noble — 4/4 — mythic
This spell costs {1} less to cast for each card type among permanents you've sacrificed this turn.
Flying, trample, haste
Whenever Korvold deals combat damage to a player, put X +1/+1 counters on Korvold and draw X cards, where X is the number of permanent types among cards in your graveyard.

## Revolutionist
{5}{R} — Creature — Human Wizard — 3/3 — common
When this creature enters, return target instant or sorcery card from your graveyard to your hand.
Madness {3}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Well of Life
{4} — Artifact — uncommon
At the beginning of your end step, if you control no untapped lands, you gain 2 life.

## Increasing Confusion
{X}{U} — Sorcery — rare
Target player mills X cards. If this spell was cast from a graveyard, that player mills twice that many cards instead.
Flashback {X}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Elderfang Ritualist
{2}{B} — Creature — Elf Cleric — 3/1 — uncommon
When this creature dies, return another target Elf card from your graveyard to your hand.

## Warren Weirding
{1}{B} — Kindred Sorcery — Goblin — common
Target player sacrifices a creature of their choice. If a Goblin is sacrificed this way, that player creates two 1/1 black Goblin Rogue creature tokens, and those tokens gain haste until end of turn.

## Mechtitan Core
{2} — Artifact — Vehicle — 2/4 — rare
{5}, Exile this Vehicle and four other artifact creatures and/or Vehicles you control: Create Mechtitan, a legendary 10/10 Construct artifact creature token with flying, vigilance, trample, lifelink, and haste that's all colors. When that token leaves the battlefield, return all cards exiled with this Vehicle except this card to the battlefield tapped under their owners' control.
Crew 2

## Fugitive Codebreaker
{1}{R} — Creature — Goblin Rogue — 2/1 — rare
Prowess, haste
Disguise {5}{R}. This cost is reduced by {1} for each instant and sorcery card in your graveyard. (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
When this creature is turned face up, discard your hand, then draw three cards.

## Nighthawk Scavenger
{1}{B}{B} — Creature — Vampire Rogue — 1+*/3 — rare
Flying, deathtouch, lifelink
Nighthawk Scavenger's power is equal to 1 plus the number of card types among cards in your opponents' graveyards.

## Glissa's Scorn
{1}{G} — Instant — common
Destroy target artifact. Its controller loses 1 life.

## Sure Strike
{1}{R} — Instant — common
Target creature gets +3/+0 and gains first strike until end of turn. (It deals combat damage before creatures without first strike.)

## Doomskar Oracle
{2}{W} — Creature — Human Cleric — 3/2 — common
Whenever you cast your second spell each turn, you gain 2 life.
Foretell {W} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Skittering Heartstopper
{B} — Creature — Insect — 1/2 — common
{B}: This creature gains deathtouch until end of turn.

## Moonlit Strider
{3}{W} — Creature — Spirit — 1/4 — common
Sacrifice this creature: Target creature you control gains protection from the color of your choice until end of turn.
Soulshift 3 (When this creature dies, you may return target Spirit card with mana value 3 or less from your graveyard to your hand.)

## Vine Dryad
{3}{G} — Creature — Dryad — 1/3 — rare
You may exile a green card from your hand rather than pay this spell's mana cost.
Flash
Forestwalk (This creature can't be blocked as long as defending player controls a Forest.)

## Skyrider Patrol
{2}{G}{U} — Creature — Elf Scout — 2/3 — uncommon
Flying
At the beginning of combat on your turn, you may pay {G}{U}. When you do, put a +1/+1 counter on another target creature you control, and that creature gains flying until end of turn.

## Unexpected Results
{2}{G}{U} — Sorcery — rare
Shuffle your library, then reveal the top card. If it's a nonland card, you may cast it without paying its mana cost. If it's a land card, you may put it onto the battlefield and return Unexpected Results to its owner's hand.

## Windrider Eel
{3}{U} — Creature — Fish — 2/2 — common
Flying
Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.

## Lydia Frye
{2}{U/B} — Legendary Creature — Human Assassin — 3/2 — uncommon
Lydia Frye can't be blocked by creatures with power 3 or greater.
At the beginning of your end step, surveil X, where X is the number of tapped Assassins you control. (Look at the top X cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Shadow Puppeteers
{6}{U} — Creature — Faerie Wizard — 4/4 — rare
Flying, ward {2}
When this creature enters, create two 1/1 black Faerie Rogue creature tokens with flying.
Whenever a creature you control with flying attacks, you may have it become a red Dragon with base power and toughness 4/4 in addition to its other colors and types until end of turn.

## Open into Wonder
{X}{U}{U} — Sorcery — uncommon
X target creatures can't be blocked this turn. Until end of turn, those creatures gain "Whenever this creature deals combat damage to a player, draw a card."

## Titans' Vanguard
{3}{R}{G} — Creature — Eldrazi — 5/5 — uncommon
Devoid (This card has no color.)
When you cast this spell and whenever this creature attacks, put a +1/+1 counter on each colorless creature you control.
Trample

## Escaped Experiment
{1}{U} — Artifact Creature — Phyrexian Beast — 2/1 — common
Whenever this creature attacks, target creature an opponent controls gets -X/-0 until end of turn, where X is the number of artifacts you control.

## Wit's End
{5}{B}{B} — Sorcery — rare
Target player discards their hand.

## Rummaging Wizard
{3}{U} — Creature — Human Wizard — 2/2 — uncommon
{2}{U}: Surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)

## Tightening Coils
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -6/-0 and loses flying.

## Grim Reaper, Lethal Legionnaire
{3}{B} — Legendary Creature — Human Villain — 3/4 — uncommon
Whenever Grim Reaper attacks, you may pay {3}{B}. When you do, return target creature card from your graveyard to the battlefield tapped and attacking with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)

## Cloak of Mists
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't be blocked.

## Living Totem
{3}{G} — Creature — Plant Elemental — 2/3 — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
When this creature enters, you may put a +1/+1 counter on another target creature.

## Knotvine Mystic
{R}{G}{W} — Creature — Elf Druid — 2/2 — uncommon
{1}, {T}: Add {R}{G}{W}.

## Wild Might
{1}{G} — Instant — common
Target creature gets +1/+1 until end of turn. That creature gets an additional +4/+4 until end of turn unless any player pays {2}.

## Crimson Caravaneer
{2}{R} — Creature — Human Scout — 1/2 — uncommon
Double strike, trample
Whenever this creature deals combat damage to a player, create a Junk token. (It's an artifact with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")

## Shopkeeper's Bane
{2}{G} — Creature — Badger Pest — 4/2 — common
Trample
Whenever this creature attacks, you gain 2 life.

## Gelid Shackles
{W} — Snow Enchantment — Aura — common
Enchant creature
Enchanted creature can't block, and its activated abilities can't be activated.
{S}: Enchanted creature gains defender until end of turn. ({S} can be paid with one mana from a snow source.)

## Scavenged Weaponry
{2}{B} — Enchantment — Aura — common
Enchant creature
When this Aura enters, draw a card.
Enchanted creature gets +1/+1.

## Feed the Cycle
{1}{B} — Instant — uncommon
As an additional cost to cast this spell, forage or pay {B}. (To forage, exile three cards from your graveyard or sacrifice a Food.)
Destroy target creature or planeswalker.

## Temporal Anomaly
(no cost) — Land — uncommon
{T}: Add {C}.
{3}{G}, {T}, Sacrifice this land: Mill four cards. You may put a permanent card from among them into your hand. Create a tapped Planet land token named New Planet with "{T}: Add one mana of any color."

## Memory Crystal
{3} — Artifact — rare
Buyback costs cost {2} less.

## Runic Armasaur
{1}{G}{G} — Creature — Dinosaur — 2/5 — rare
Whenever an opponent activates an ability of a creature or land that isn't a mana ability, you may draw a card.

## Goblin Rimerunner
{2}{R} — Snow Creature — Goblin Warrior — 2/2 — common
{T}: Target creature can't block this turn.
{S}: This creature gains haste until end of turn. ({S} can be paid with one mana from a snow source.)

## Defense Grid
{2} — Artifact — rare
Each spell costs {3} more to cast except during its controller's turn.

## Lluwen, Exchange Student // Pest Friend
{2}{B}{G} // {B/G} — Legendary Creature — Elf Druid // Sorcery — 3/4 — uncommon
Lluwen enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)
Exile a creature card from your graveyard: Lluwen becomes prepared. Activate only as a sorcery. // Create a 1/1 black and green Pest creature token with "Whenever this token attacks, you gain 1 life."

## Great Desert Prospector
{4}{W} — Creature — Human Artificer — 3/2 — uncommon
When this creature enters, create a tapped Powerstone token for each other creature you control. (They're artifacts with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

## Spark Mage
{R} — Creature — Dwarf Wizard — 1/1 — uncommon
Whenever this creature deals combat damage to a player, you may have this creature deal 1 damage to target creature that player controls.

## Cephalid Inkshrouder
{2}{U} — Creature — Octopus — 2/1 — uncommon
Discard a card: This creature gains shroud until end of turn and can't be blocked this turn. (A creature with shroud can't be the target of spells or abilities.)

## Become Anonymous
{2}{U}{U} — Instant — uncommon
Exile target nontoken creature you own and the top two cards of your library in a face-down pile, shuffle that pile, then cloak those cards. They enter tapped. (To cloak a card, put it onto the battlefield face down as a 2/2 creature with ward {2}. Turn it face up any time for its mana cost if it's a creature card.)

## Harbin, Vanguard Aviator
{W}{U} — Legendary Creature — Human Soldier — 3/2 — rare
Flying
Whenever you attack with five or more Soldiers, creatures you control get +1/+1 and gain flying until end of turn.

## Mugging
{R} — Sorcery — common
Mugging deals 2 damage to target creature. That creature can't block this turn.

## Macabre Waltz
{1}{B} — Sorcery — common
Return up to two target creature cards from your graveyard to your hand, then discard a card.

## Reverse Damage
{1}{W}{W} — Instant — rare
The next time a source of your choice would deal damage to you this turn, prevent that damage. You gain life equal to the damage prevented this way.

## Kuja, Genome Sorcerer // Trance Kuja, Fate Defied
{2}{B}{R} — Legendary Creature — Human Mutant Wizard // Legendary Creature — Avatar Wizard — 3/4 — rare
At the beginning of your end step, create a tapped 0/1 black Wizard creature token with "Whenever you cast a noncreature spell, this token deals 1 damage to each opponent." Then if you control four or more Wizards, transform Kuja. // Flare Star — If a Wizard you control would deal damage to a permanent or player, it deals double that damage instead.

## Order // Chaos
{3}{W} // {2}{R} — Instant // Instant — uncommon
Exile target attacking creature. // Creatures can't block this turn.

## Moan of the Unhallowed
{2}{B}{B} — Sorcery — uncommon
Create two 2/2 black Zombie creature tokens.
Flashback {5}{B}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Shepherd of the Flock // Usher to Safety
{1}{W} // {W} — Creature — Human Peasant // Instant — Adventure — 3/1 — uncommon
// Return target permanent you control to its owner's hand. (Then exile this card. You may cast the creature later from exile.)

## Wanderer's Twig
{1} — Artifact — common
{1}, Sacrifice this artifact: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.

## Rohgahh, Kher Keep Overlord
{3}{B}{R} — Legendary Creature — Kobold Warrior — 4/4 — rare
Other Kobolds you control get +2/+2.
Whenever you cast a Kobold spell, you may pay {2}. If you do, create a 4/4 red Dragon creature token with flying.
Whenever you cast a Dragon spell, create a 0/1 red Kobold creature token named Kobolds of Kher Keep.

## Undead Gladiator
{1}{B}{B} — Creature — Zombie Barbarian — 3/1 — uncommon
{1}{B}, Discard a card: Return this card from your graveyard to your hand. Activate only during your upkeep.
Cycling {1}{B} ({1}{B}, Discard this card: Draw a card.)

## Ride Down
{R}{W} — Instant — uncommon
Destroy target blocking creature. Creatures that were blocked by that creature this combat gain trample until end of turn.

## Feather, the Redeemed
{R}{W}{W} — Legendary Creature — Angel — 3/4 — rare
Flying
Whenever you cast an instant or sorcery spell that targets a creature you control, exile that card instead of putting it into your graveyard as it resolves. If you do, return it to your hand at the beginning of the next end step.

## Afflicted Deserter // Werewolf Ransacker
{3}{R} — Creature — Human Werewolf // Creature — Werewolf — 3/2 — uncommon
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Whenever this creature transforms into Werewolf Ransacker, you may destroy target artifact. If that artifact is put into a graveyard this way, this creature deals 3 damage to that artifact's controller.
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Hallar, the Firefletcher
{1}{R}{G} — Legendary Creature — Elf Archer — 3/3 — uncommon
Trample
Whenever you cast a spell, if that spell was kicked, put a +1/+1 counter on Hallar, then Hallar deals damage equal to the number of +1/+1 counters on it to each opponent.

## Chandra, Pyromaster
{2}{R}{R} — Legendary Planeswalker — Chandra — mythic
+1: Chandra deals 1 damage to target player or planeswalker and 1 damage to up to one target creature that player or that planeswalker's controller controls. That creature can't block this turn.
0: Exile the top card of your library. You may play it this turn.
−7: Exile the top ten cards of your library. Choose an instant or sorcery card exiled this way and copy it three times. You may cast the copies without paying their mana costs.

## Puppet's Verdict
{1}{R}{R} — Instant — rare
Flip a coin. If you win the flip, destroy all creatures with power 2 or less. If you lose the flip, destroy all creatures with power 3 or greater.

## Darksteel Forge
{9} — Artifact — mythic
Artifacts you control have indestructible. (Effects that say "destroy" don't destroy them. Artifact creatures with indestructible can't be destroyed by damage.)

## Hunter of Eyeblights
{3}{B}{B} — Creature — Elf Assassin — 3/3 — uncommon
When this creature enters, put a +1/+1 counter on target creature you don't control.
{2}{B}, {T}: Destroy target creature with a counter on it.

## Wave of Indifference
{X}{R} — Sorcery — common
X target creatures can't block this turn.

## Planar Despair
{3}{B}{B} — Sorcery — rare
Domain — All creatures get -1/-1 until end of turn for each basic land type among lands you control.

## Nefarious Imp
{2}{B} — Creature — Imp — 2/1 — common
Flying
Whenever one or more permanents you control leave the battlefield, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Flay Essence
{1}{B}{B} — Sorcery — uncommon
Exile target creature or planeswalker. You gain life equal to the number of counters on it.

## Worf, Intelligence Contractor
{2}{R} — Legendary Creature — Klingon Warrior Spy — 3/2 — rare
When Worf enters, for each opponent, gain control of up to one target creature that player controls with mana value 3 or less until end of turn. Untap those creatures. Until end of turn, they become Warriors in addition to their other types and gain haste.

## Pixie Queen
{2}{G}{G} — Creature — Faerie — 1/1 — rare
Flying
{G}{G}{G}, {T}: Target creature gains flying until end of turn.

## The Revelations of Ezio
{2}{B} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Destroy target tapped creature an opponent controls.
II — Whenever an Assassin you control attacks this turn, put a +1/+1 counter on it.
III — Return target Assassin creature card from your graveyard to the battlefield with an additional +1/+1 counter on it.

## Ultimate Magic: Meteor
{5}{R} — Sorcery — rare
Ultimate Magic: Meteor deals 7 damage to each creature. If this spell was cast from exile, for each opponent, choose an artifact or land that player controls. Destroy the chosen permanents.
Foretell {5}{R} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Raucous Entertainer
{1}{G} — Creature — Plant Bard — 2/2 — uncommon
{1}, {T}: Put a +1/+1 counter on each creature you control that entered this turn.

## Moonlit Lamenter
{2}{W} — Creature — Treefolk Cleric — 2/5 — uncommon
This creature enters with a -1/-1 counter on it.
{1}{W}, Remove a counter from this creature: Draw a card. Activate only as a sorcery.

## Cruel Ultimatum
{U}{U}{B}{B}{B}{R}{R} — Sorcery — rare
Target opponent sacrifices a creature of their choice, discards three cards, then loses 5 life. You return a creature card from your graveyard to your hand, draw three cards, then gain 5 life.

## Enduring Scalelord
{4}{G}{W} — Creature — Dragon — 4/4 — uncommon
Flying
Whenever one or more +1/+1 counters are put on another creature you control, you may put a +1/+1 counter on this creature.

## Ichorclaw Myr
{2} — Artifact Creature — Phyrexian Myr — 1/1 — common
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
Whenever this creature becomes blocked, it gets +2/+2 until end of turn.

## Michelangelo, On the Scene
{4}{G}{G} — Legendary Creature — Mutant Ninja Turtle — 2/2 — mythic
Trample (This creature can deal excess combat damage to the player it's attacking.)
Michelangelo enters with a +1/+1 counter on him for each land you control.
When Michelangelo dies, return this card to your hand.

## Hew the Entwood
{3}{R}{R} — Sorcery — mythic
Sacrifice any number of lands. Reveal the top X cards of your library, where X is the number of lands sacrificed this way. Choose any number of artifact and/or land cards revealed this way. Put all nonland cards chosen this way onto the battlefield, then put all land cards chosen this way onto the battlefield tapped, then put the rest on the bottom of your library in a random order.

## Expose Evil
{1}{W} — Instant — common
Tap up to two target creatures.
Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Cirith Ungol Patrol
{4}{B} — Creature — Orc Soldier — 4/5 — common
{1}, {T}, Sacrifice another creature: Draw a card, then create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Rosethorn Halberd
{G} — Artifact — Equipment — common
When this Equipment enters, attach it to target non-Human creature you control.
Equipped creature gets +2/+1.
Equip {5} ({5}: Attach to target creature you control. Equip only as a sorcery.)

## Crowd of Cinders
{3}{B} — Creature — Elemental — */* — uncommon
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
Crowd of Cinders's power and toughness are each equal to the number of black permanents you control.

## Voice of the Woods
{3}{G}{G} — Creature — Elf — 2/2 — rare
Tap five untapped Elves you control: Create a 7/7 green Elemental creature token with trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Soothsayer Adept
{1}{U} — Creature — Merfolk Wizard — 1/3 — common
{1}{U}, {T}: Draw a card, then discard a card.

## Kapow!
{2}{G} — Sorcery — common
Put a +1/+1 counter on target creature you control. It fights target creature an opponent controls. (Each deals damage equal to its power to the other.)

## Blind with Anger
{3}{R} — Instant — Arcane — uncommon
Untap target nonlegendary creature and gain control of it until end of turn. That creature gains haste until end of turn.

## Wary Thespian
{1}{G} — Creature — Cat Druid — 3/1 — common
When this creature enters or dies, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Augury Owl
{1}{U} — Creature — Bird — 1/1 — common
Flying
When this creature enters, scry 3. (Look at the top three cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Fist of Suns
{3} — Artifact — rare
You may pay {W}{U}{B}{R}{G} rather than pay the mana cost for spells you cast.

## Crimson Muckwader
{1}{R} — Creature — Lizard — 2/1 — uncommon
This creature gets +1/+1 as long as you control a Swamp.
{2}{B}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Firdoch Core
{3} — Kindred Artifact — Shapeshifter — common
Changeling (This card is every creature type.)
{T}: Add one mana of any color.
{4}: This artifact becomes a 4/4 artifact creature until end of turn.
