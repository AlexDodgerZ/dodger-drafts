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

## Wrath of God
{2}{W}{W} — Sorcery — rare
Destroy all creatures. They can't be regenerated.

## Coldsteel Heart
{2} — Snow Artifact — uncommon
This artifact enters tapped.
As this artifact enters, choose a color.
{T}: Add one mana of the chosen color.

## Skyclave Shade
{1}{B} — Creature — Shade — 3/1 — rare
Kicker {2}{B}
This creature can't block.
If this creature was kicked, it enters with two +1/+1 counters on it.
Landfall — Whenever a land you control enters, if this card is in your graveyard and it's your turn, you may cast it from your graveyard this turn.

## Balamb T-Rexaur
{4}{G}{G} — Creature — Dinosaur — 6/6 — common
Trample
When this creature enters, you gain 3 life.
Forestcycling {2} ({2}, Discard this card: Search your library for a Forest card, reveal it, put it into your hand, then shuffle.)

## Invasion of Lorwyn // Winnowing Forces
{4}{B}{G} — Battle — Siege // Creature — Elf Warrior — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, destroy target non-Elf creature an opponent controls with power X or less, where X is the number of lands you control. // Winnowing Forces's power and toughness are each equal to the number of lands you control.

## Tormented Thoughts
{2}{B} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Target player discards a number of cards equal to the sacrificed creature's power.

## Gallifrey Falls // No More
{4}{R}{R} // {2}{W} — Instant // Instant — rare
Gallifrey Falls deals 4 damage to each creature. If a creature dealt damage this way would die this turn, exile it instead.
Fuse (You may cast one or both halves of this card from your hand.) // Any number of target creatures you control phase out.
Fuse (You may cast one or both halves of this card from your hand.)

## Death of a Thousand Stings
{4}{B} — Instant — Arcane — common
Target player loses 1 life and you gain 1 life.
At the beginning of your upkeep, if you have more cards in hand than each opponent, you may return this card from your graveyard to your hand.

## Steadfast Unicorn
{W} — Creature — Unicorn — 1/2 — common
{3}{W}: Creatures you control get +1/+1 and gain vigilance until end of turn. Activate only during your turn. (Attacking doesn't cause them to tap.)

## Vulshok Battlegear
{3} — Artifact — Equipment — common
Equipped creature gets +3/+3.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Deep Space 9
{9} — Legendary Artifact — Spacecraft — mythic
When Deep Space 9 enters and at the beginning of your upkeep, exile the top four cards of your library. Put all permanent cards exiled this way onto the battlefield.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery.)
9+ | Creatures you control get +3/+3.

## Warmonger Hellkite
{4}{R}{R} — Creature — Dragon — 5/5 — rare
Flying
All creatures attack each combat if able.
{1}{R}: Attacking creatures get +1/+0 until end of turn.

## Grave Consequences
{1}{B} — Instant — uncommon
Each player may exile any number of cards from their graveyard. Then each player loses 1 life for each card in their graveyard.
Draw a card.

## Dragon Throne of Tarkir
{4} — Legendary Artifact — Equipment — rare
Equipped creature has defender and "{2}, {T}: Other creatures you control gain trample and get +X/+X until end of turn, where X is this creature's power."
Equip {3}

## Desert Nomads
{2}{R} — Creature — Human Nomad — 2/2 — common
Desertwalk
Prevent all damage that would be dealt to this creature by Deserts.

## Battlefly Swarm
{B} — Creature — Phyrexian Insect — 1/1 — common
Flying
{B}: This creature gains deathtouch until end of turn.

## Initiates of the Ebon Hand
{B} — Creature — Cleric — 1/1 — common
{1}: Add {B}. If this ability has been activated four or more times this turn, sacrifice this creature at the beginning of the next end step.

## Destructive Tampering
{2}{R} — Sorcery — common
Choose one —
• Destroy target artifact.
• Creatures without flying can't block this turn.

## Alania, Divergent Storm
{3}{U}{R} — Legendary Creature — Otter Wizard — 3/5 — rare
Whenever you cast a spell, if it's the first instant spell, the first sorcery spell, or the first Otter spell other than Alania you've cast this turn, you may have target opponent draw a card. If you do, copy that spell. You may choose new targets for the copy.

## Furious Spinesplitter
{2}{R/G}{R/G} — Creature — Ogre Warrior — 3/3 — uncommon
Trample
At the beginning of your end step, put a +1/+1 counter on this creature for each opponent who was dealt damage this turn.

## Ainok Artillerist
{2}{G} — Creature — Dog Archer — 4/1 — common
This creature has reach as long as it has a +1/+1 counter on it. (It can block creatures with flying.)

## Festering Wound
{1}{B} — Enchantment — Aura — uncommon
Enchant creature
At the beginning of your upkeep, you may put an infection counter on this Aura.
At the beginning of the upkeep of enchanted creature's controller, this Aura deals X damage to that player, where X is the number of infection counters on this Aura.

## Frantic Purification
{2}{W} — Instant — common
Destroy target enchantment.
Madness {W} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Gastal Raider
{2}{B} — Creature — Vampire Rogue — 2/1 — uncommon
Start your engines!
When this creature enters, target opponent reveals their hand. You choose an instant or sorcery card from it. That player discards that card.
Max speed — This creature gets +1/+1 and has menace.

## Chaos Shrine's Black Crystal
{3}{B} — Legendary Artifact — rare
Whenever a nontoken creature you control dies, exile it.
At the beginning of your upkeep, you may put a creature card exiled with Chaos Shrine's Black Crystal onto the battlefield under your control with a finality counter on it.

## Mercy Killing
{2}{G/W} — Instant — uncommon
Target creature's controller sacrifices it, then creates X 1/1 green and white Elf Warrior creature tokens, where X is that creature's power.

## Pang Tong, "Young Phoenix"
{1}{W}{W} — Legendary Creature — Human Advisor — 1/2 — rare
{T}: Target creature gets +0/+2 until end of turn. Activate only during your turn, before attackers are declared.

## Hydrosurge
{U} — Instant — common
Target creature gets -5/-0 until end of turn.

## Fiery Fall
{5}{R} — Instant — common
Fiery Fall deals 5 damage to target creature.
Basic landcycling {1}{R} ({1}{R}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Lone Missionary
{1}{W} — Creature — Kor Monk — 2/1 — common
When this creature enters, you gain 4 life.

## Sphinx of Magosi
{3}{U}{U}{U} — Creature — Sphinx — 6/6 — rare
Flying
{2}{U}: Draw a card, then put a +1/+1 counter on this creature.

## Cycle of Life
{1}{G}{G} — Enchantment — rare
Return this enchantment to its owner's hand: Target creature you cast this turn has base power and toughness 0/1 until your next upkeep. At the beginning of your next upkeep, put a +1/+1 counter on that creature.

## Hail of Arrows
{X}{W} — Instant — uncommon
Hail of Arrows deals X damage divided as you choose among any number of target attacking creatures.

## Vedalken Mastermind
{U}{U} — Creature — Vedalken Wizard — 1/2 — uncommon
{U}, {T}: Return target permanent you control to its owner's hand.

## Private Research
{U} — Enchantment — Aura — uncommon
Enchant creature
At the beginning of your upkeep, you may put a page counter on this Aura.
When enchanted creature dies, draw a card for each page counter on this Aura.

## Tidy Conclusion
{3}{B}{B} — Instant — common
Destroy target creature. You gain 1 life for each artifact you control.

## Krav, the Unredeemed
{4}{B} — Legendary Creature — Demon — 3/3 — rare
Partner with Regna, the Redeemer (When this creature enters, target player may put Regna into their hand from their library, then shuffle.)
{B}, Sacrifice X creatures: Target player draws X cards and gains X life. Put X +1/+1 counters on Krav.

## Thunderhead Gunner
{4}{R} — Creature — Shark Pirate — 4/5 — common
Reach
Discard a card: Draw a card. Activate only as a sorcery and only once each turn.

## Reckless Ogre
{3}{R} — Creature — Ogre — 3/2 — common
Whenever this creature attacks alone, it gets +3/+0 until end of turn.

## Abstruse Archaic
{4} — Creature — Avatar — 3/4 — rare
Vigilance
{1}, {T}: Copy target activated or triggered ability you control from a colorless source. You may choose new targets for the copy. (Mana abilities can't be targeted.)

## Chilling Trap
{U} — Instant — common
Target creature gets -4/-0 until end of turn. If you control a Wizard, draw a card.

## Funeral Pyre
{W} — Instant — common
Exile target card from a graveyard. Its owner creates a 1/1 white Spirit creature token with flying.

## Genju of the Realm
{W}{U}{B}{R}{G} — Legendary Enchantment — Aura — rare
Enchant land
{2}: Enchanted land becomes a legendary 8/12 Spirit creature with trample until end of turn. It's still a land.
When enchanted land is put into a graveyard, you may return Genju of the Realm from your graveyard to your hand.

## Rise from the Wreck
{2}{G} — Sorcery — uncommon
Return up to one target creature card, up to one target Mount card, up to one target Vehicle card, and up to one target creature card with no abilities from your graveyard to your hand.

## Militant Inquisitor
{2}{W} — Creature — Human Cleric — 2/3 — common
This creature gets +1/+0 for each Equipment you control.

## Moonlace
{U} — Instant — rare
Target spell or permanent becomes colorless.

## Madame Vastra
{2}{G}{U} — Legendary Creature — Lizard Detective — 3/3 — rare
Partner with Jenny Flint (When this creature enters, target player may put Jenny Flint into their hand from their library, then shuffle.)
Madame Vastra must be blocked if able.
Whenever a creature dealt damage by Madame Vastra this turn dies, create a Clue token and a Food token.

## Welcome to . . . // Jurassic Park
{1}{G}{G} — Enchantment — Saga // Legendary Land — rare
(As this Saga enters and after your draw step, add a lore counter.)
I — For each opponent, up to one target noncreature artifact they control becomes a 0/4 Wall artifact creature with defender for as long as you control this Saga.
II — Create a 3/3 green Dinosaur creature token with trample. It gains haste until end of turn.
III — Destroy all Walls. Exile this Saga, then return it to the battlefield transformed under your control. // (Transforms from Welcome to ....)
Each Dinosaur card in your graveyard has escape. The escape cost is equal to the card's mana cost plus exile three other cards from your graveyard. (You may cast cards from your graveyard for their escape cost.)
{T}: Add {G} for each Dinosaur you control.

## Burst of Energy
{W} — Instant — common
Untap target permanent.

## Starbreach Whale
{4}{U} — Creature — Whale — 3/5 — common
Flying
When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
Warp {1}{U} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Wake the Reflections
{W} — Sorcery — common
Populate. (Create a token that's a copy of a creature token you control.)

## Hurl into History
{3}{U}{U} — Instant — uncommon
Counter target artifact or creature spell. Discover X, where X is that spell's mana value. (Exile cards from the top of your library until you exile a nonland card with that mana value or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Take Heart
{W} — Instant — common
Target creature gets +2/+2 until end of turn. You gain 1 life for each attacking creature you control.

## Dining Room
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {R} or {G}.
{4}, {T}: Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Sphere of Annihilation
{X}{B} — Artifact — rare
This artifact enters with X void counters on it.
At the beginning of your upkeep, exile this artifact, all creatures and planeswalkers with mana value less than or equal to the number of void counters on it, and all creature and planeswalker cards in graveyards with mana value less than or equal to the number of void counters on it.

## High Perfect Morcant
{2}{B}{G} — Legendary Creature — Elf Noble — 4/4 — rare
Whenever High Perfect Morcant or another Elf you control enters, each opponent blights 1. (They each put a -1/-1 counter on a creature they control.)
Tap three untapped Elves you control: Proliferate. Activate only as a sorcery. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Capashen Unicorn
{1}{W} — Creature — Unicorn — 1/2 — common
{1}{W}, {T}, Sacrifice this creature: Destroy target artifact or enchantment.

## Quicksilver Geyser
{4}{U} — Instant — common
Return up to two target nonland permanents to their owners' hands.

## Essence Fracture
{3}{U}{U} — Sorcery — uncommon
Return two target creatures to their owners' hands.
Cycling {2}{U} ({2}{U}, Discard this card: Draw a card.)

## Goblin Firebomb
{1} — Artifact — common
Flash
{7}, {T}, Sacrifice this artifact: Destroy target permanent.

## Ashnod's Battle Gear
{2} — Artifact — uncommon
You may choose not to untap this artifact during your untap step.
{2}, {T}: Target creature you control gets +2/-2 for as long as this artifact remains tapped.

## Mirror of Fate
{5} — Artifact — rare
{T}, Sacrifice this artifact: Choose up to seven face-up exiled cards you own. Exile all the cards from your library, then put the chosen cards on top of your library.

## Fungal Behemoth
{3}{G} — Creature — Fungus — */* — rare
Fungal Behemoth's power and toughness are each equal to the number of +1/+1 counters on creatures you control.
Suspend X—{X}{G}{G}. X can't be 0. (Rather than cast this card from your hand, you may pay {X}{G}{G} and exile it with X time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)
Whenever a time counter is removed from this card while it's exiled, you may put a +1/+1 counter on target creature.

## Deadeye Rig-Hauler
{3}{U} — Creature — Human Pirate — 3/2 — common
Raid — When this creature enters, if you attacked this turn, you may return target creature to its owner's hand.

## Aethermage's Touch
{2}{W}{U} — Instant — uncommon
Reveal the top four cards of your library. You may put a creature card from among them onto the battlefield. It gains "At the beginning of your end step, return this creature to its owner's hand." Then put the rest of the cards revealed this way on the bottom of your library in any order.

## Ember Swallower
{2}{R}{R} — Creature — Elemental — 4/5 — rare
{5}{R}{R}: Monstrosity 3. (If this creature isn't monstrous, put three +1/+1 counters on it and it becomes monstrous.)
When this creature becomes monstrous, each player sacrifices three lands of their choice.

## Hurkyl's Recall
{1}{U} — Instant — rare
Return all artifacts target player owns to their hand.

## Phantasmal Bear
{U} — Creature — Bear Illusion — 2/2 — common
When this creature becomes the target of a spell or ability, sacrifice it.

## Crowd Favorites
{6}{W} — Creature — Human Soldier — 4/4 — uncommon
{3}{W}: Tap target creature.
{3}{W}: This creature gets +0/+5 until end of turn.

## No-Dachi
{2} — Artifact — Equipment — uncommon
Equipped creature gets +2/+0 and has first strike.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Krosan Restorer
{2}{G} — Creature — Human Druid — 1/2 — common
{T}: Untap target land.
Threshold — {T}: Untap up to three target lands. Activate only if there are seven or more cards in your graveyard.

## Duneblast
{4}{W}{B}{G} — Sorcery — rare
Choose up to one creature. Destroy the rest.

## Lingering Death
{1}{B} — Enchantment — Aura — common
Enchant creature
At the beginning of the end step of enchanted creature's controller, that player sacrifices that creature.

## Firefly
{3}{R} — Creature — Insect — 1/1 — uncommon
Flying
{R}: This creature gets +1/+0 until end of turn.

## Drill Too Deep
{1}{R} — Instant — common
Choose one —
• Put five charge counters on target Spacecraft or Planet you control.
• Destroy target artifact.

## Dawnwing Marshal
{1}{W} — Creature — Cat Soldier — 2/2 — uncommon
Flying
{4}{W}: Creatures you control get +1/+1 until end of turn.

## Zenith Festival
{X}{R}{R} — Sorcery — rare
Exile the top X cards of your library. You may play them until the end of your next turn.
Harmonize {X}{R}{R} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by an amount of generic mana equal to its power. Then exile this spell.)

## Dodecapod
{4} — Artifact Creature — Golem — 3/3 — uncommon
If a spell or ability an opponent controls causes you to discard this card, put it onto the battlefield with two +1/+1 counters on it instead of putting it into your graveyard.

## Paladin Class
{W} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
Spells your opponents cast during your turn cost {1} more to cast.
{2}{W}: Level 2
Creatures you control get +1/+1.
{4}{W}: Level 3
Whenever you attack, until end of turn, target attacking creature gets +1/+1 for each other attacking creature and gains double strike.

## Sultai Runemark
{2}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2.
Enchanted creature has deathtouch as long as you control a green or blue permanent. (Any amount of damage it deals to a creature is enough to destroy it.)

## Humble
{1}{W} — Instant — common
Until end of turn, target creature loses all abilities and has base power and toughness 0/1.

## Doorman
{1}{G} — Legendary Creature — Mutant Hero — 2/3 — uncommon
{T}: Until end of turn, target creature can't be blocked by creatures with power 2 or less and/or Walls.

## Gretchen Titchwillow
{G}{U} — Legendary Creature — Halfling Druid — 0/4 — uncommon
{2}{G}{U}: Draw a card. You may put a land card from your hand onto the battlefield.

## Haunting Echoes
{3}{B}{B} — Sorcery — rare
Exile all cards from target player's graveyard other than basic land cards. For each card exiled this way, search that player's library for all cards with the same name as that card and exile them. Then that player shuffles.

## End Hostilities
{3}{W}{W} — Sorcery — rare
Destroy all creatures and all permanents attached to creatures.

## Repulsor Blast
{3}{R} — Sorcery — common
Teamwork 2 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 2 or more.)
Repulsor Blast deals 5 damage to target creature. If this spell was cast using teamwork, it also deals 2 damage to that creature's controller.

## Lara Croft, Tomb Raider
{G}{U}{R} — Legendary Creature — Human Ranger — 3/4 — mythic
First strike, reach
Whenever Lara Croft attacks, exile up to one target legendary artifact card or legendary land card from a graveyard and put a discovery counter on it. You may play a card from exile with a discovery counter on it this turn.
Raid — At end of combat on your turn, if you attacked this turn, create a Treasure token.

## Cosi's Trickster
{U} — Creature — Merfolk Wizard — 1/1 — rare
Whenever an opponent shuffles their library, you may put a +1/+1 counter on this creature.

## Mardu Banner
{3} — Artifact — common
{T}: Add {R}, {W}, or {B}.
{R}{W}{B}, {T}, Sacrifice this artifact: Draw a card.

## Keldon Raider
{2}{R}{R} — Creature — Human Warrior — 4/3 — common
When this creature enters, you may discard a card. If you do, draw a card.

## Flayer Husk
{1} — Artifact — Equipment — common
Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
Equipped creature gets +1/+1.
Equip {2}

## Dauthi Cutthroat
{1}{B} — Creature — Dauthi Minion — 1/1 — uncommon
Shadow (This creature can block or be blocked by only creatures with shadow.)
{1}{B}, {T}: Destroy target creature with shadow.

## Chaos Terminator Lord
{3}{R} — Creature — Astartes Warrior — 3/3 — uncommon
Lord of Chaos — At the beginning of combat on your turn, another target creature you control gains double strike until end of turn.

## Sludge Monster
{3}{U}{U} — Creature — Horror — 5/5 — rare
Whenever this creature enters or attacks, put a slime counter on up to one other target creature.
Non-Horror creatures with slime counters on them lose all abilities and have base power and toughness 2/2.

## Titanoth Rex
{7}{G}{G} — Creature — Dinosaur Beast — 11/11 — uncommon
Trample
Cycling {1}{G} ({1}{G}, Discard this card: Draw a card.)
When you cycle this card, put a trample counter on target creature you control.

## Geometric Nexus
{2} — Artifact — rare
Whenever a player casts an instant or sorcery spell, put a number of charge counters on this artifact equal to that spell's mana value.
{6}, {T}, Remove all charge counters from this artifact: Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it, where X is the number of charge counters removed this way.

## Bump in the Night
{B} — Sorcery — common
Target opponent loses 3 life.
Flashback {5}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Memory Sluice
{U/B} — Sorcery — common
Target player mills four cards.
Conspire (As you cast this spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose a new target for the copy.)

## Fabled Hero
{1}{W}{W} — Creature — Human Soldier — 2/2 — rare
Double strike
Heroic — Whenever you cast a spell that targets this creature, put a +1/+1 counter on it.

## Domri's Ambush
{R}{G} — Sorcery — uncommon
Put a +1/+1 counter on target creature you control. Then that creature deals damage equal to its power to target creature or planeswalker you don't control.

## Grafted Identity
{2}{U}{U} — Enchantment — Aura — rare
As an additional cost to cast this spell, sacrifice a creature.
Enchant creature
You control enchanted creature.
Enchanted creature gets +1/+1.

## Ascendant Acolyte
{4}{G} — Creature — Human Monk — 1/1 — rare
This creature enters with a +1/+1 counter on it for each +1/+1 counter among other creatures you control.
At the beginning of your upkeep, double the number of +1/+1 counters on this creature.

## Rooftop Assassin
{3}{B} — Creature — Vampire Assassin — 2/2 — common
Flash
Flying, lifelink
When this creature enters, destroy target creature an opponent controls that was dealt damage this turn.

## Fleshpulper Giant
{5}{R}{R} — Creature — Giant — 4/4 — uncommon
When this creature enters, you may destroy target creature with toughness 2 or less.

## Demon's Grasp
{4}{B} — Sorcery — common
Target creature gets -5/-5 until end of turn.

## Haphazard Bombardment
{5}{R} — Enchantment — rare
When this enchantment enters, choose four nonenchantment permanents you don't control and put an aim counter on each of them.
At the beginning of your end step, if two or more permanents you don't control have an aim counter on them, destroy one of those permanents at random.

## Slaughter Games
{2}{B}{R} — Sorcery — rare
This spell can't be countered.
Choose a nonland card name. Search target opponent's graveyard, hand, and library for any number of cards with that name and exile them. Then that player shuffles.

## Shredding Winds
{2}{G} — Instant — common
Shredding Winds deals 7 damage to target creature with flying.

## Scarab of the Unseen
{2} — Artifact — uncommon
{T}, Sacrifice this artifact: Return all Auras attached to target permanent you own to their owners' hands. Draw a card at the beginning of the next turn's upkeep.

## Reborn Hope
{G}{W} — Sorcery — uncommon
Return target multicolored card from your graveyard to your hand.

## Unhallowed Pact
{2}{B} — Enchantment — Aura — common
Enchant creature
When enchanted creature dies, return that card to the battlefield under your control.

## Goldnight Commander
{3}{W} — Creature — Human Cleric Soldier — 2/2 — uncommon
Whenever another creature you control enters, creatures you control get +1/+1 until end of turn.

## Martyr of Dusk
{1}{W} — Creature — Vampire Soldier — 2/1 — common
When this creature dies, create a 1/1 white Vampire creature token with lifelink.

## Hit // Run
{1}{B}{R} // {3}{R}{G} — Instant // Instant — uncommon
Target player sacrifices an artifact or creature of their choice. Hit deals damage to that player equal to that permanent's mana value. // Attacking creatures you control get +1/+0 until end of turn for each other attacking creature.

## Prophetic Prism
{2} — Artifact — common
When this artifact enters, draw a card.
{1}, {T}: Add one mana of any color.

## Debt to the Deathless
{X}{W}{W}{B}{B} — Sorcery — uncommon
Each opponent loses two times X life. You gain life equal to the life lost this way.

## Bebop, Skull & Crossbones
{1}{B} — Legendary Creature — Boar Mutant — 2/1 — rare
Partner with Rocksteady, Mutant Marauder (When this creature enters, target player may put Rocksteady into their hand from their library, then shuffle.)
Deathtouch
Whenever Bebop deals combat damage to a player, you may draw X cards, where X is the number of counters on Bebop. If you do, you lose X life.

## Disciple of Kangee
{2}{W} — Creature — Human Wizard — 2/2 — common
{U}, {T}: Target creature gains flying and becomes blue until end of turn.

## Sinuous Vermin
{1}{B} — Creature — Rat Horror — 2/2 — common
{3}{B}{B}: Monstrosity 3. (If this creature isn't monstrous, put three +1/+1 counters on it and it becomes monstrous.)
As long as this creature is monstrous, it has menace. (It can't be blocked except by two or more creatures.)

## Shire Shirriff
{1}{W} — Creature — Halfling Soldier — 2/2 — uncommon
Vigilance
When this creature enters, you may sacrifice a token. When you do, exile target creature an opponent controls until this creature leaves the battlefield.

## March of Wretched Sorrow
{X}{B} — Instant — rare
As an additional cost to cast this spell, you may exile any number of black cards from your hand. This spell costs {2} less to cast for each card exiled this way.
March of Wretched Sorrow deals X damage to target creature or planeswalker and you gain X life.

## Shinra Reinforcements
{2}{B} — Creature — Human Soldier — 2/3 — common
When this creature enters, mill three cards and you gain 3 life. (To mill three cards, put the top three cards of your library into your graveyard.)

## Infernal Scarring
{1}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+0 and has "When this creature dies, draw a card."

## Sen Triplets
{2}{W}{U}{B} — Legendary Artifact Creature — Human Wizard — 3/3 — mythic
At the beginning of your upkeep, choose target opponent. This turn, that player can't cast spells or activate abilities and plays with their hand revealed. You may play lands and cast spells from that player's hand this turn.

## Blood Rites
{3}{R}{R} — Enchantment — uncommon
{1}{R}, Sacrifice a creature: This enchantment deals 2 damage to any target.

## Role Reversal
{U}{U}{R} — Sorcery — rare
Exchange control of two target permanents that share a permanent type.

## Dark Nourishment
{4}{B} — Instant — uncommon
Dark Nourishment deals 3 damage to any target. You gain 3 life.

## Thornplate Intimidator
{3}{B} — Creature — Rat Rogue — 4/3 — common
Offspring {3} (You may pay an additional {3} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
When this creature enters, target opponent loses 3 life unless they sacrifice a nonland permanent of their choice or discard a card.

## Oracle of Tragedy
{1}{U} — Creature — Human Wizard — 1/3 — uncommon
When this creature enters or dies, choose one —
• Draw a card, then discard a card.
• Shuffle up to four target cards with mana value 3 or greater from your graveyard into your library.

## Leashling
{6} — Artifact Creature — Dog — 3/3 — uncommon
Put a card from your hand on top of your library: Return this creature to its owner's hand.

## Ettercap // Web Shot
{4}{G} // {2}{G} — Creature — Spider Beast // Instant — Adventure — 2/5 — common
Reach // Destroy target creature with flying. (Then exile this card. You may cast the creature later from exile.)

## Ashcloud Phoenix
{2}{R}{R} — Creature — Phoenix — 4/1 — mythic
Flying
When this creature dies, return it to the battlefield face down under your control.
Morph {4}{R}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, it deals 2 damage to each player.

## Arixmethes, Slumbering Isle
{2}{G}{U} — Legendary Creature — Kraken — 12/12 — rare
Arixmethes enters tapped with five slumber counters on it.
As long as Arixmethes has a slumber counter on it, it's a land. (It's not a creature.)
Whenever you cast a spell, you may remove a slumber counter from Arixmethes.
{T}: Add {G}{U}.

## Titan's Strength
{R} — Instant — common
Target creature gets +3/+1 until end of turn. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Night Market Lookout
{B} — Creature — Human Rogue — 1/1 — common
Whenever this creature becomes tapped, each opponent loses 1 life and you gain 1 life.

## Despark
{W}{B} — Instant — uncommon
Exile target permanent with mana value 4 or greater.

## Apex of Power
{7}{R}{R}{R} — Sorcery — mythic
Exile the top seven cards of your library. Until end of turn, you may cast spells from among them.
If this spell was cast from your hand, add ten mana of any one color.

## Porcuparrot
{3}{R} — Creature — Bird Beast — 3/4 — uncommon
Mutate {2}{R} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
{T}: This creature deals X damage to any target, where X is the number of times this creature has mutated.

## Spectacle Mage
{1}{U}{R} — Creature — Bird Shaman — 2/2 — common
Flying
Instant and sorcery spells you cast with mana value 5 or greater cost {1} less to cast.

## Blech, Loafing Pest
{1}{B}{G} — Legendary Creature — Pest — 3/4 — rare
Whenever you gain life, put a +1/+1 counter on each Pest, Bat, Insect, Snake, and Spider you control.

## Act of Heroism
{1}{W} — Instant — common
Untap target creature. It gets +2/+2 until end of turn and can block an additional creature this turn.

## Setzer, Wandering Gambler
{1}{B}{R} — Legendary Creature — Human Rogue Pilot — 2/2 — rare
When Setzer enters, create The Blackjack, a legendary 3/3 colorless Vehicle artifact token with flying and crew 2.
Whenever a Vehicle you control deals combat damage to a player, flip a coin.
Whenever you win a coin flip, create two tapped Treasure tokens.

## Jolly Gerbils
{1}{W} — Creature — Hamster Citizen — 2/3 — uncommon
Whenever you give a gift, draw a card.

## Kasmina's Transmutation
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature loses all abilities and has base power and toughness 1/1.

## Atemsis, All-Seeing
{3}{U}{U}{U} — Legendary Creature — Sphinx — 4/5 — rare
Flying
{2}{U}, {T}: Draw two cards, then discard a card.
Whenever Atemsis deals damage to an opponent, you may reveal your hand. If cards with at least six different mana values are revealed this way, that player loses the game.

## Quiet Contemplation
{2}{U} — Enchantment — uncommon
Whenever you cast a noncreature spell, you may pay {1}. If you do, tap target creature an opponent controls and it doesn't untap during its controller's next untap step.

## Bonds of Faith
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2 as long as it's a Human. Otherwise, it can't attack or block.

## Wizened Snitches
{3}{U} — Creature — Faerie Rogue — 1/3 — uncommon
Flying
Players play with the top card of their libraries revealed.

## Kaya's Ghostform
{B} — Enchantment — Aura — common
Enchant creature or planeswalker you control
When enchanted permanent dies or is put into exile, return that card to the battlefield under your control.

## Bear Umbra
{2}{G}{G} — Enchantment — Aura — rare
Enchant creature
Enchanted creature gets +2/+2 and has "Whenever this creature attacks, untap all lands you control."
Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

## Dragon's Smile
{5}{R}{R} — Legendary Artifact — Vehicle — 4/5 — rare
Flying
Once during each of your turns, you may pay {0} rather than pay the mana cost for a spell you cast from exile.
Whenever Dragon's Smile deals combat damage to a player, that player exiles that many cards from the top of their library. You may play those cards this turn.
Crew 3

## Gorehorn Raider
{4}{R} — Creature — Minotaur Pirate — 4/4 — common
Raid — When this creature enters, if you attacked this turn, this creature deals 2 damage to any target.

## Gavony Unhallowed
{3}{B} — Creature — Zombie — 2/4 — common
Whenever another creature you control dies, put a +1/+1 counter on this creature.

## Groffskithur
{5}{G} — Creature — Beast — 3/3 — common
Whenever this creature becomes blocked, you may return target card named Groffskithur from your graveyard to your hand.

## Batroc the Leaper
{1}{R} — Legendary Creature — Human Villain — 2/2 — rare
Multikicker {2} (You may pay an additional {2} any number of times as you cast this spell.)
Batroc enters with a +1/+1 counter on him for each time he was kicked.
When Batroc enters, he deals damage equal to his power to each of up to X targets, where X is the number of times he was kicked.

## Oskar, Rubbish Reclaimer
{3}{U}{B} — Legendary Creature — Human Wizard — 3/3 — rare
This spell costs {1} less to cast for each different mana value among cards in your graveyard.
Whenever you discard a nonland card, you may cast it from your graveyard.

## Steamflogger Boss
{3}{R} — Creature — Goblin Rigger — 3/3 — rare
Other Riggers you control get +1/+0 and have haste.
If a Rigger you control would assemble a Contraption, it assembles two Contraptions instead.

## U.S.S. Prometheus, Prototype
{5} — Legendary Artifact — Spacecraft — 6/6 — rare
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 4+.)
4+ | Flying
8+ | Multivector Assault Mode — Whenever U.S.S. Prometheus deals combat damage to an opponent, it deals that much damage to each other opponent.

## Knight of Malice
{1}{B} — Creature — Human Knight — 2/2 — uncommon
First strike (This creature deals combat damage before creatures without first strike.)
Hexproof from white (This creature can't be the target of white spells or abilities your opponents control.)
This creature gets +1/+0 as long as any player controls a white permanent.

## Corrupted Grafstone
{2} — Artifact — rare
This artifact enters tapped.
{T}: Choose a color of a card in your graveyard. Add one mana of that color.

## Urborg Shambler
{2}{B}{B} — Creature — Horror — 4/3 — uncommon
Other black creatures get -1/-1.

## Kraul Foragers
{4}{G} — Creature — Insect Scout — 4/4 — common
Undergrowth — When this creature enters, you gain 1 life for each creature card in your graveyard.

## Strength of the Harvest // Haven of the Harvest
{2}{G/W} — Enchantment — Aura // Land — uncommon
Enchant creature
Enchanted creature gets +1/+1 for each creature and/or enchantment you control. // This land enters tapped.
{T}: Add {G} or {W}.

## Nagging Thoughts
{1}{U} — Sorcery — common
Look at the top two cards of your library. Put one of them into your hand and the other into your graveyard.
Madness {1}{U} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Mournwillow
{1}{B}{G} — Creature — Plant Skeleton — 3/2 — uncommon
Haste
Delirium — When this creature enters, if there are four or more card types among cards in your graveyard, creatures with power 2 or less can't block this turn.

## Voltaic Brawler
{R}{G} — Creature — Human Warrior — 3/2 — uncommon
When this creature enters, you get {E}{E} (two energy counters).
Whenever this creature attacks, you may pay {E}. If you do, it gets +1/+1 and gains trample until end of turn.

## Shimmer
{2}{U}{U} — Enchantment — rare
As this enchantment enters, choose a land type.
Each land of the chosen type has phasing. (It phases in or out before its controller untaps during each of their untap steps. While it's phased out, it's treated as though it doesn't exist.)

## Gollum, Patient Plotter
{1}{B} — Legendary Creature — Halfling Horror — 3/1 — uncommon
When Gollum leaves the battlefield, the Ring tempts you.
{B}, Sacrifice a creature: Return this card from your graveyard to your hand. Activate only as a sorcery.

## Elvish Skysweeper
{G} — Creature — Elf Warrior — 1/1 — common
{4}{G}, Sacrifice a creature: Destroy target creature with flying.

## Tomb Hex
{2}{B} — Instant — common
Target creature gets -2/-2 until end of turn.
Landfall — If you had a land enter the battlefield under your control this turn, that creature gets -4/-4 until end of turn instead.

## Evernight Shade
{3}{B} — Creature — Shade — 1/1 — uncommon
{B}: This creature gets +1/+1 until end of turn.
Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

## Terrifying Presence
{1}{G} — Instant — common
Prevent all combat damage that would be dealt by creatures other than target creature this turn.

## Shipbreaker Kraken
{4}{U}{U} — Creature — Kraken — 6/6 — rare
{6}{U}{U}: Monstrosity 4. (If this creature isn't monstrous, put four +1/+1 counters on it and it becomes monstrous.)
When this creature becomes monstrous, tap up to four target creatures. Those creatures don't untap during their controllers' untap steps for as long as you control this creature.

## Deepglow Skate
{4}{U} — Creature — Fish — 3/3 — rare
When this creature enters, double the number of each kind of counter on any number of target permanents.

## Emrakul, the Aeons Torn
{15} — Legendary Creature — Eldrazi — 15/15 — mythic
This spell can't be countered.
When you cast this spell, take an extra turn after this one.
Flying, protection from spells that are one or more colors, annihilator 6
When Emrakul is put into a graveyard from anywhere, its owner shuffles their graveyard into their library.

## Ramunap Excavator
{2}{G} — Creature — Snake Cleric — 2/3 — rare
You may play lands from your graveyard.

## Cabal Torturer
{1}{B}{B} — Creature — Human Minion — 1/1 — common
{B}, {T}: Target creature gets -1/-1 until end of turn.
Threshold — {3}{B}{B}, {T}: Target creature gets -2/-2 until end of turn. Activate only if there are seven or more cards in your graveyard.

## Gadwick's First Duel
{1}{U} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Create a Cursed Role token attached to up to one target creature. (If you control another Role on it, put that one into the graveyard. Enchanted creature is 1/1.)
II — Scry 2.
III — When you next cast an instant or sorcery spell with mana value 3 or less this turn, copy that spell. You may choose new targets for the copy.

## Wall of Caltrops
{1}{W} — Creature — Wall — 2/1 — common
Defender (This creature can't attack.)
Whenever this creature blocks a creature, if at least one other Wall creature is blocking that creature and no non-Wall creatures are blocking that creature, this creature gains banding until end of turn. (If any creatures with banding you control are blocking a creature, you divide that creature's combat damage, not its controller, among any of the creatures it's being blocked by.)

## Bloodlord of Vaasgoth
{3}{B}{B} — Creature — Vampire Warrior — 3/3 — mythic
Bloodthirst 3 (If an opponent was dealt damage this turn, this creature enters with three +1/+1 counters on it.)
Flying
Whenever you cast a Vampire creature spell, it gains bloodthirst 3.

## Boar-q-pine
{2}{R} — Creature — Boar Porcupine — 2/2 — common
Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

## Fear of Infinity
{1}{U}{B} — Enchantment Creature — Nightmare — 2/2 — uncommon
Flying, lifelink
This creature can't block.
Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, you may return this card from your graveyard to your hand.

## Umara Raptor
{2}{U} — Creature — Bird Ally — 1/1 — common
Flying
Whenever this creature or another Ally you control enters, you may put a +1/+1 counter on this creature.

## Skull Prophet
{B}{G} — Creature — Human Druid — 3/1 — uncommon
{T}: Add {B} or {G}.
{T}: Mill two cards. (Put the top two cards of your library into your graveyard.)

## Foul Roads
(no cost) — Land — uncommon
This land enters tapped unless you control a Mount or Vehicle.
{T}: Add {B}.
{1}{B}, {T}, Sacrifice this land: Create a 1/1 colorless Pilot creature token with "This token saddles Mounts and crews Vehicles as though its power were 2 greater." Activate only as a sorcery.

## Berserk
{G} — Instant — mythic
Cast this spell only before the combat damage step.
Target creature gains trample and gets +X/+0 until end of turn, where X is its power. At the beginning of the next end step, destroy that creature if it attacked this turn.

## Extract the Truth
{1}{B} — Sorcery — common
Choose one —
• Target opponent reveals their hand. You may choose a creature, enchantment, or planeswalker card from it. That player discards that card.
• Target opponent sacrifices an enchantment of their choice.

## Hissing Iguanar
{2}{R} — Creature — Lizard — 3/1 — common
Whenever another creature dies, you may have this creature deal 1 damage to target player or planeswalker.

## Neheb, the Worthy
{1}{B}{R} — Legendary Creature — Minotaur Warrior — 2/2 — rare
First strike
Other Minotaurs you control have first strike.
As long as you have one or fewer cards in hand, Minotaurs you control get +2/+0.
Whenever Neheb deals combat damage to a player, each player discards a card.

## Pyroconvergence
{4}{R} — Enchantment — uncommon
Whenever you cast a multicolored spell, this enchantment deals 2 damage to any target.

## The Mind Stone
{1}{W} — Legendary Artifact — Infinity Stone — mythic
Indestructible
{T}: Add {W}.
{5}{W}, {T}: Harness The Mind Stone. (Once harnessed, its ∞ ability is active.)
∞ — At the beginning of your end step, exile up to one other target nonland permanent you control, then return that card to the battlefield under its owner's control.

## Grotag Thrasher
{4}{R} — Creature — Lizard — 3/3 — common
Whenever this creature attacks, target creature can't block this turn.

## Taster of Wares
{2}{B} — Creature — Goblin Warlock — 3/2 — rare
When this creature enters, target opponent reveals X cards from their hand, where X is the number of Goblins you control. You choose one of those cards. That player exiles it. If an instant or sorcery card is exiled this way, you may cast it for as long as you control this creature, and mana of any type can be spent to cast that spell.

## Big Mother Mouser
{4} — Artifact Creature — Robot — 0/0 — rare
This creature enters with two +1/+1 counters on it.
Whenever this creature attacks, double the number of +1/+1 counters on it.
When this creature dies, create a number of 1/1 colorless Robot artifact creature tokens equal to the number of +1/+1 counters on this creature.

## Vitalizing Cascade
{X}{G}{W} — Instant — uncommon
You gain X plus 3 life.

## Force of Negation
{1}{U}{U} — Instant — rare
If it's not your turn, you may exile a blue card from your hand rather than pay this spell's mana cost.
Counter target noncreature spell. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.

## Cloud of Faeries
{1}{U} — Creature — Faerie — 1/1 — common
Flying
When this creature enters, untap up to two lands.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Legions to Ashes
{1}{W}{B} — Sorcery — rare
Exile target nonland permanent an opponent controls and all tokens that player controls with the same name as that permanent.

## Kamahl, Pit Fighter
{4}{R}{R} — Legendary Creature — Human Barbarian — 6/1 — rare
Haste (This creature can attack and {T} as soon as it comes under your control.)
{T}: Kamahl deals 3 damage to any target.

## Cumber Stone
{3}{U} — Artifact — uncommon
Creatures your opponents control get -1/-0.

## Conflagrate
{X}{X}{R} — Sorcery — uncommon
Conflagrate deals X damage divided as you choose among any number of targets.
Flashback—{R}{R}, Discard X cards. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Reciprocate
{W} — Instant — uncommon
Exile target creature that dealt damage to you this turn.

## Loran's Escape
{W} — Instant — common
Target artifact or creature gains hexproof and indestructible until end of turn. Scry 1.

## Lantern of Revealing
{3} — Artifact — common
{T}: Add one mana of any color.
{4}, {T}: Look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped. If you don't put the card onto the battlefield, you may put it on the bottom of your library.

## Mesa Cavalier
{2}{W} — Creature — Human Knight — 2/1 — common
Flying
When this creature enters, you gain 2 life.

## Defiler of Faith
{3}{W}{W} — Creature — Phyrexian Human — 5/5 — rare
Vigilance
As an additional cost to cast white permanent spells, you may pay 2 life. Those spells cost {W} less to cast if you paid life this way. This effect reduces only the amount of white mana you pay.
Whenever you cast a white permanent spell, create a 1/1 white Soldier creature token.

## Ogre Leadfoot
{4}{R} — Creature — Ogre — 3/3 — common
Whenever this creature becomes blocked by an artifact creature, destroy that creature.

## You Happen On a Glade
{2}{G} — Instant — uncommon
Choose one —
• Journey On — Search your library for up to two basic land cards, reveal them, put them into your hand, then shuffle.
• Make Camp — Return target permanent card from your graveyard to your hand.

## Morkrut Behemoth
{4}{B} — Creature — Zombie Giant — 7/6 — common
As an additional cost to cast this spell, sacrifice a creature or pay {1}{B}.
Menace (This creature can't be blocked except by two or more creatures.)

## Consulate Surveillance
{3}{W} — Enchantment — uncommon
When this enchantment enters, you get {E}{E}{E}{E} (four energy counters).
Pay {E}{E}: Prevent all damage that would be dealt to you this turn by a source of your choice.

## Kor Spiritdancer
{1}{W} — Creature — Kor Wizard — 0/2 — rare
This creature gets +2/+2 for each Aura attached to it.
Whenever you cast an Aura spell, you may draw a card.

## Discerning Peddler
{1}{R} — Creature — Human Rogue — 2/2 — common
When this creature enters, you may discard a card. If you do, draw a card.

## Avatar of Burgeoning Echoes
{G}{U} — Creature — Avatar — 2/3 — mythic
Landfall — Whenever a land you control enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
Planeswalkers you control have "[−10]: Put a +1/+1 counter on target creature for each land you control."

## Still Life
{1}{G}{G} — Enchantment — uncommon
{G}{G}: This enchantment becomes a 4/3 Centaur creature in addition to its other types until end of turn.

## Feast or Famine
{3}{B} — Instant — common
Choose one —
• Create a 2/2 black Zombie creature token.
• Destroy target nonartifact, nonblack creature. It can't be regenerated.

## Recalibrate
{1}{U} — Instant — common
Return target creature to its owner's hand. If you've discarded a card this turn, draw a card.

## Spiteful Squad
{2}{W}{B} — Creature — Human Warlock — 0/0 — common
Deathtouch
This creature enters with two +1/+1 counters on it.
When this creature dies, put its counters on target creature you control.

## Terry Pin, Turboturtle
{2}{U}{R} — Legendary Creature — Turtle Athlete — 4/3 — rare
Flash
Haste
You may ignore the words "Activate only as a sorcery" while activating abilities.

## Impetuous Sunchaser
{1}{R} — Creature — Human Soldier — 1/1 — common
Flying, haste
This creature attacks each combat if able.

## Flame Channeler // Embodiment of Flame
{1}{R} — Creature — Human Wizard // Creature — Elemental Wizard — 2/2 — uncommon
When a spell you control deals damage, transform this creature. // Whenever a spell you control deals damage, put a flame counter on this creature.
{1}, Remove a flame counter from this creature: Exile the top card of your library. You may play that card this turn.

## Zagoth Crystal
{3} — Artifact — uncommon
{T}: Add {B}, {G}, or {U}.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Bring Low
{3}{R} — Instant — common
Bring Low deals 3 damage to target creature. If that creature has a +1/+1 counter on it, Bring Low deals 5 damage to it instead.

## Rites of Refusal
{1}{U} — Instant — common
Discard any number of cards. Counter target spell unless its controller pays {3} for each card discarded this way.

## Grim Affliction
{2}{B} — Instant — common
Put a -1/-1 counter on target creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Regal Leosaur
{R}{W} — Creature — Dinosaur Cat — 2/2 — uncommon
Mutate {1}{R/W}{R/W} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Whenever this creature mutates, other creatures you control get +2/+1 until end of turn.

## Fruition
{G} — Sorcery — common
You gain 1 life for each Forest on the battlefield.

## Lantern of the Lost
{1} — Artifact — uncommon
When this artifact enters, exile target card from a graveyard.
{1}, {T}, Exile this artifact: Exile all cards from all graveyards, then draw a card.

## Quest for the Gravelord
{B} — Enchantment — uncommon
Whenever a creature dies, you may put a quest counter on this enchantment.
Remove three quest counters from this enchantment and sacrifice it: Create a 5/5 black Zombie Giant creature token.

## Breathkeeper Seraph
{4}{W}{W} — Creature — Angel — 4/4 — rare
Flying, soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as Breathkeeper Seraph is paired with another creature, each of those creatures has "When this creature dies, you may return it to the battlefield under its owner's control at the beginning of your next upkeep."

## Cloakwood Swarmkeeper
{G} — Creature — Elf Ranger — 1/1 — common
Gathered Swarm — Whenever one or more tokens you control enter, put a +1/+1 counter on this creature.

## Nogi, Draco-Zealot
{1}{R}{R} — Legendary Creature — Kobold Shaman — 3/3 — mythic
Dragon spells you cast cost {1} less to cast.
Whenever Nogi attacks, if you control three or more Dragons, until end of turn, Nogi becomes a Dragon with base power and toughness 5/5 and gains flying.

## Anowon, the Ruin Sage
{3}{B}{B} — Legendary Creature — Vampire Shaman — 4/3 — rare
At the beginning of your upkeep, each player sacrifices a non-Vampire creature of their choice.

## Myojin of Life's Web
{6}{G}{G}{G} — Legendary Creature — Spirit — 8/8 — rare
Myojin of Life's Web enters with a divinity counter on it if you cast it from your hand.
Myojin of Life's Web has indestructible as long as it has a divinity counter on it.
Remove a divinity counter from Myojin of Life's Web: Put any number of creature cards from your hand onto the battlefield.

## Thoughtflare
{3}{U}{R} — Instant — uncommon
Draw four cards, then discard two cards.

## Flailing Drake
{3}{G} — Creature — Drake — 2/3 — uncommon
Flying
Whenever this creature blocks or becomes blocked by a creature, that creature gets +1/+1 until end of turn.

## Bronzeplate Boar
{2}{R} — Artifact Creature — Equipment Boar — 3/2 — uncommon
Trample
Equipped creature gets +3/+2 and has trample.
Reconfigure {5} ({5}: Attach to target creature you control; or unattach from a creature. Reconfigure only as a sorcery. While attached, this isn't a creature.)

## Deranged Assistant
{1}{U} — Creature — Human Wizard — 1/1 — common
{T}, Mill a card: Add {C}. (Activate only as an instant. To mill a card, put the top card of your library into your graveyard.)

## Aggravate
{3}{R}{R} — Instant — uncommon
Aggravate deals 1 damage to each creature target player controls. Each creature dealt damage this way attacks this turn if able.

## Hapatra, Vizier of Poisons
{B}{G} — Legendary Creature — Human Cleric — 2/2 — rare
Whenever Hapatra deals combat damage to a player, you may put a -1/-1 counter on target creature.
Whenever you put one or more -1/-1 counters on a creature, create a 1/1 green Snake creature token with deathtouch.

## Trophy Mage
{2}{U} — Creature — Human Wizard — 2/2 — uncommon
When this creature enters, you may search your library for an artifact card with mana value 3, reveal it, put it into your hand, then shuffle.

## Impulsive Pilferer
{R} — Creature — Goblin Pirate — 1/1 — common
When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Encore {3}{R} ({3}{R}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Gogo, Master of Mimicry
{2}{U} — Legendary Creature — Wizard — 2/4 — mythic
{X}{X}, {T}: Copy target activated or triggered ability you control X times. You may choose new targets for the copies. This ability can't be copied and X can't be 0. (Mana abilities can't be targeted.)

## Essence Depleter
{2}{B} — Creature — Eldrazi Drone — 2/3 — uncommon
Devoid (This card has no color.)
{1}{C}: Target opponent loses 1 life and you gain 1 life. ({C} represents colorless mana.)

## Voldaren Bloodcaster // Bloodbat Summoner
{1}{B} — Creature — Vampire Wizard // Creature — Vampire Wizard — 2/1 — rare
Flying
Whenever this creature or another nontoken creature you control dies, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
Whenever you create a Blood token, if you control five or more Blood tokens, transform this creature. // Flying
At the beginning of combat on your turn, up to one target Blood token you control becomes a 2/2 black Bat creature with flying and haste in addition to its other types.

## Groundchuck & Dirtbag
{4}{G}{G} — Legendary Creature — Ox Mole Mutant — 8/8 — rare
Trample
Whenever you tap a land for mana, add {G}.

## Moonveil Dragon
{3}{R}{R}{R} — Creature — Dragon — 5/5 — mythic
Flying
{R}: Each creature you control gets +1/+0 until end of turn.

## Koskun Falls
{2}{B}{B} — World Enchantment — rare
At the beginning of your upkeep, sacrifice this enchantment unless you tap an untapped creature you control.
Creatures can't attack you unless their controller pays {2} for each creature they control that's attacking you.

## Saprazzan Heir
{1}{U} — Creature — Merfolk — 1/1 — rare
Whenever this creature becomes blocked, you may draw three cards.

## Ill-Gotten Inheritance
{3}{B} — Enchantment — common
At the beginning of your upkeep, this enchantment deals 1 damage to each opponent and you gain 1 life.
{5}{B}, Sacrifice this enchantment: It deals 4 damage to target opponent and you gain 4 life.

## Relentless Assault
{2}{R}{R} — Sorcery — rare
Untap all creatures that attacked this turn. After this main phase, there is an additional combat phase followed by an additional main phase.

## Titania, Rugged Rumbler
{2}{B/G} — Legendary Creature — Human Villain — 5/5 — uncommon
As an additional cost to cast this spell, discard a card or pay {2}.
Ward—Discard a card or pay {2}. (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player discards a card or pays {2}.)

## Horn of Valhalla // Ysgard's Call
{1}{W} // {X}{W}{W} — Artifact — Equipment // Sorcery — Adventure — rare
Equipped creature gets +1/+1 for each creature you control.
Equip {3} // Create X 1/1 white Soldier creature tokens. (Then exile this card. You may cast the artifact later from exile.)

## Gnathosaur
{4}{R}{R} — Creature — Dinosaur — 5/4 — common
Sacrifice an artifact: This creature gains trample until end of turn.

## Heavyweight Demolisher
{7} — Artifact Creature — Construct — 8/6 — uncommon
Menace
At the beginning of your upkeep, tap this creature unless you pay {3}.
Unearth {6}{R}{R} ({6}{R}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Agrus Kos, Wojek Veteran
{3}{R}{W} — Legendary Creature — Human Soldier — 3/3 — rare
Whenever Agrus Kos attacks, attacking red creatures get +2/+0 and attacking white creatures get +0/+2 until end of turn.

## Common Bond
{1}{G}{W} — Instant — common
Put a +1/+1 counter on target creature.
Put a +1/+1 counter on target creature.

## Crossroads Consecrator
{G} — Creature — Human Cleric — 1/2 — common
{G}, {T}: Target attacking Human gets +1/+1 until end of turn.

## Lich's Tomb
{4} — Artifact — rare
You don't lose the game for having 0 or less life.
Whenever you lose life, sacrifice a permanent for each 1 life you lost. (Damage causes loss of life.)

## Chainbreaker
{2} — Artifact Creature — Scarecrow — 3/3 — common
This creature enters with two -1/-1 counters on it.
{3}, {T}: Remove a -1/-1 counter from target creature.

## Farm // Market
{2}{W} // {2}{U} — Instant // Sorcery — uncommon
Destroy target attacking or blocking creature. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Draw two cards, then discard two cards.

## Apes of Rath
{2}{G}{G} — Creature — Ape — 5/4 — uncommon
Whenever this creature attacks, it doesn't untap during its controller's next untap step.

## Howl of the Hunt
{2}{G} — Enchantment — Aura — common
Flash
Enchant creature
When this Aura enters, if enchanted creature is a Wolf or Werewolf, untap that creature.
Enchanted creature gets +2/+2 and has vigilance.

## Sowing Mycospawn
{3}{G} — Creature — Eldrazi Fungus — 3/3 — rare
Devoid (This card has no color.)
Kicker {1}{C} (You may pay an additional {1}{C} as you cast this spell.)
When you cast this spell, search your library for a land card, put it onto the battlefield, then shuffle.
When you cast this spell, if it was kicked, exile target land.

## Caged Zombie
{2}{B} — Creature — Zombie — 2/3 — common
{1}{B}, {T}: Each opponent loses 2 life. Activate only if a creature died this turn.

## Hazy Homunculus
{1}{U} — Creature — Homunculus Illusion — 1/1 — common
This creature can't be blocked as long as defending player controls an untapped land.

## Feast of Flesh
{B} — Sorcery — common
Feast of Flesh deals X damage to target creature and you gain X life, where X is 1 plus the number of cards named Feast of Flesh in all graveyards.

## Apex Hawks
{2}{W} — Creature — Bird — 2/2 — common
Multikicker {1}{W} (You may pay an additional {1}{W} any number of times as you cast this spell.)
Flying
This creature enters with a +1/+1 counter on it for each time it was kicked.

## Open the Omenpaths
{2}{R} — Instant — common
Choose one —
• Add two mana of any one color and two mana of any other color. Spend this mana only to cast creature or enchantment spells.
• Creatures you control get +1/+0 until end of turn.

## Paranormal Analyst
{1}{U} — Creature — Human Detective — 1/3 — uncommon
Whenever you manifest dread, put a card you put into your graveyard this way into your hand.

## Wasitora, Nekoru Queen
{2}{B}{R}{G} — Legendary Creature — Cat Dragon — 5/4 — rare
Flying, trample
Whenever Wasitora deals combat damage to a player, that player sacrifices a creature of their choice. If the player can't, you create a 3/3 black, red, and green Cat Dragon creature token with flying.

## Mjölnir, Storm Hammer
{4} — Legendary Artifact — Equipment — rare
When Mjölnir enters, attach it to target legendary creature you control.
Whenever equipped creature attacks, tap target creature defending player controls and put a stun counter on it. Then Mjölnir deals damage to each opponent equal to the number of tapped creatures that opponent controls.
Equip {4}

## Shackles of Treachery
{2}{R} — Sorcery — common
Gain control of target creature until end of turn. Untap that creature. Until end of turn, it gains haste and "Whenever this creature deals damage, destroy target Equipment attached to it."

## Sound the Call
{2}{G} — Sorcery — common
Create a 1/1 green Wolf creature token. It has "This token gets +1/+1 for each card named Sound the Call in each graveyard."

## Far // Away
{1}{U} // {2}{B} — Instant // Instant — uncommon
Return target creature to its owner's hand.
Fuse (You may cast one or both halves of this card from your hand.) // Target player sacrifices a creature of their choice.
Fuse (You may cast one or both halves of this card from your hand.)

## Cryogen Relic
{1}{U} — Artifact — common
When this artifact enters or leaves the battlefield, draw a card.
{1}{U}, Sacrifice this artifact: Put a stun counter on up to one target tapped creature. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Sarkhan, the Dragonspeaker
{3}{R}{R} — Legendary Planeswalker — Sarkhan — mythic
+1: Until end of turn, Sarkhan becomes a legendary 4/4 red Dragon creature with flying, indestructible, and haste. (He doesn't lose loyalty while he's not a planeswalker.)
−3: Sarkhan deals 4 damage to target creature.
−6: You get an emblem with "At the beginning of your draw step, draw two additional cards" and "At the beginning of your end step, discard your hand."

## Foundry Street Denizen
{R} — Creature — Goblin Warrior — 1/1 — common
Whenever another red creature you control enters, this creature gets +1/+0 until end of turn.

## Sigarda's Vanguard
{4}{W} — Creature — Angel — 3/3 — rare
Flash
Flying
Whenever this creature enters or attacks, choose any number of creatures with different powers. Those creatures gain double strike until end of turn.

## Beast Walkers
{1}{W}{W} — Creature — Human Beast Soldier — 2/2 — rare
{G}: This creature gains banding until end of turn. (Any creatures with banding, and up to one without, can attack in a band. Bands are blocked as a group. If any creatures with banding you control are blocking or being blocked by a creature, you divide that creature's combat damage, not its controller, among any of the creatures it's being blocked by or is blocking.)

## Sagu Pummeler
{3}{G} — Creature — Beast — 4/4 — common
Reach
Renew — {4}{G}, Exile this card from your graveyard: Put two +1/+1 counters and a reach counter on target creature. Activate only as a sorcery.

## Filigree Attendant
{2}{U}{U} — Artifact Creature — Homunculus — */3 — uncommon
Flying
Filigree Attendant's power is equal to the number of artifacts you control.

## Awaken the Sky Tyrant
{3}{R} — Enchantment — rare
When a source an opponent controls deals damage to you, sacrifice this enchantment. If you do, create a 5/5 red Dragon creature token with flying.

## Leech Collector // Bloodletting
{1}{B} // {B} — Creature — Human Warlock // Sorcery — 2/2 — uncommon
Whenever you gain life for the first time each turn, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Each opponent loses 2 life.

## Horizon Seed
{4}{W} — Creature — Spirit — 2/1 — uncommon
Whenever you cast a Spirit or Arcane spell, regenerate target creature.

## Aquitect's Defenses
{1}{U} — Enchantment — Aura — common
Flash
Enchant creature you control
When this Aura enters, enchanted creature gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)
Enchanted creature gets +1/+2.

## Imps' Taunt
{1}{B} — Instant — uncommon
Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
Target creature attacks this turn if able.

## Skyshooter
{1}{G} — Creature — Centaur Archer — 1/2 — uncommon
Reach (This creature can block creatures with flying.)
{T}, Sacrifice this creature: Destroy target attacking or blocking creature with flying.

## Author of Shadows
{4}{B} — Creature — Shade Warlock — 3/3 — rare
When this creature enters, exile all opponents' graveyards. Choose a nonland card exiled this way. You may cast that card for as long as it remains exiled, and you may spend mana as though it were mana of any color to cast that spell.

## Leyline Dowser
{2} — Artifact — rare
{1}, {T}: Mill a card. You may put an instant or sorcery card milled this way into your hand.
Tap an untapped legendary creature you control: Untap this artifact.

## Nimbus Wings
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+2 and has flying.

## Howler's Heavy
{3}{U} — Creature — Seal Pirate — 3/4 — common
Cycling {1}{U} ({1}{U}, Discard this card: Draw a card.)
When you cycle this card, target creature or Vehicle an opponent controls gets -3/-0 until end of turn.

## Mana Crypt
{0} — Artifact — mythic
At the beginning of your upkeep, flip a coin. If you lose the flip, this artifact deals 3 damage to you.
{T}: Add {C}{C}.

## Open the Vaults
{4}{W}{W} — Sorcery — rare
Return all artifact and enchantment cards from all graveyards to the battlefield under their owners' control. (Auras with nothing to enchant remain in graveyards.)

## Breya, Etherium Shaper
{W}{U}{B}{R} — Legendary Artifact Creature — Human — 4/4 — mythic
When Breya enters, create two 1/1 blue Thopter artifact creature tokens with flying.
{2}, Sacrifice two artifacts: Choose one —
• Breya deals 3 damage to target player or planeswalker.
• Target creature gets -4/-4 until end of turn.
• You gain 5 life.

## Twiddle
{U} — Instant — common
You may tap or untap target artifact, creature, or land.

## Eternal Taskmaster
{1}{B} — Creature — Zombie — 2/3 — uncommon
This creature enters tapped.
Whenever this creature attacks, you may pay {2}{B}. If you do, return target creature card from your graveyard to your hand.

## Mutated Cultist
{2}{B} — Creature — Eldrazi Horror — 1/3 — rare
Devoid (This card has no color.)
When you cast this spell, remove all counters from up to one target permanent or opponent. The next spell you cast this turn costs {1} less to cast for each counter removed this way.
Deathtouch

## Grow from the Ashes
{2}{G} — Sorcery — common
Kicker {2} (You may pay an additional {2} as you cast this spell.)
Search your library for a basic land card, put it onto the battlefield, then shuffle. If this spell was kicked, instead search your library for two basic land cards, put them onto the battlefield, then shuffle.

## Whisper, Blood Liturgist
{3}{B} — Legendary Creature — Human Cleric — 2/2 — uncommon
{T}, Sacrifice two creatures: Return target creature card from your graveyard to the battlefield.

## Bar the Gate
{2}{U} — Instant — common
Counter target creature or planeswalker spell. Venture into the dungeon. (Enter the first room or advance to the next room.)
