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

## Root Out
{2}{G} — Sorcery — common
Destroy target artifact or enchantment.
Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Ashes of the Abhorrent
{1}{W} — Enchantment — rare
Players can't cast spells from graveyards or activate abilities of cards in graveyards.
Whenever a creature dies, you gain 1 life.

## Dueling Coach
{3}{W} — Creature — Human Monk — 2/2 — uncommon
When this creature enters, put a +1/+1 counter on target creature.
{4}{W}, {T}: Put a +1/+1 counter on each creature you control with a +1/+1 counter on it.

## Intimidation
{2}{B}{B}{B} — Enchantment — uncommon
Creatures you control have fear. (They can't be blocked except by artifact creatures and/or black creatures.)

## Intervene
{U} — Instant — common
Counter target spell that targets a creature.

## Storm Entity
{1}{R} — Creature — Elemental — 1/1 — uncommon
Haste
This creature enters with a +1/+1 counter on it for each other spell cast this turn.

## Misty Palms Oasis
(no cost) — Land — common
This land enters tapped.
{T}: Add {W} or {B}.
{4}, {T}, Sacrifice this land: Draw a card.

## Viashino Fangtail
{2}{R}{R} — Creature — Lizard Warrior — 3/3 — common
{T}: This creature deals 1 damage to any target.

## Tolsimir, Midnight's Light
{2}{G}{W}{W} — Legendary Creature — Elf Scout — 3/2 — rare
Lifelink
When Tolsimir enters, create Voja Fenstalker, a legendary 5/5 green and white Wolf creature token with trample.
Whenever a Wolf you control attacks, if Tolsimir attacked this combat, target creature an opponent controls blocks that Wolf this combat if able.

## Girder Goons
{4}{B} — Creature — Ogre Warrior — 4/4 — common
When this creature dies, create a tapped 2/2 black Rogue creature token.
Blitz {3}{B} (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)

## Morbid Hunger
{4}{B}{B} — Sorcery — common
Morbid Hunger deals 3 damage to any target. You gain 3 life.
Flashback {7}{B}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Mighty Emergence
{2}{G} — Enchantment — uncommon
Whenever a creature you control with power 5 or greater enters, you may put two +1/+1 counters on it.

## World Shaper
{3}{G} — Creature — Merfolk Shaman — 3/3 — rare
Whenever this creature attacks, you may mill three cards.
When this creature dies, return all land cards from your graveyard to the battlefield tapped.

## Urborg Justice
{B}{B} — Instant — rare
Target opponent sacrifices a creature of their choice for each creature put into your graveyard from the battlefield this turn.

## Heart-Piercer Bow
{2} — Artifact — Equipment — common
Whenever equipped creature attacks, this Equipment deals 1 damage to target creature defending player controls.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Rebuild the City
{3}{B}{R}{G} — Sorcery — rare
Choose target land. Create three tokens that are copies of it, except they're 3/3 creatures in addition to their other types and they have vigilance and menace. (They're affected by summoning sickness.)

## Helvault
{3} — Legendary Artifact — rare
{1}, {T}: Exile target creature you control.
{7}, {T}: Exile target creature you don't control.
When Helvault is put into a graveyard from the battlefield, return all cards exiled with it to the battlefield under their owners' control.

## Basalt Gargoyle
{2}{R} — Creature — Gargoyle — 3/2 — uncommon
Flying
Echo {2}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
{R}: This creature gets +0/+1 until end of turn.

## The World Tree
(no cost) — Land — rare
This land enters tapped.
{T}: Add {G}.
As long as you control six or more lands, lands you control have "{T}: Add one mana of any color."
{W}{W}{U}{U}{B}{B}{R}{R}{G}{G}, {T}, Sacrifice this land: Search your library for any number of God cards, put them onto the battlefield, then shuffle.

## Frontline Strategist
{W} — Creature — Human Soldier — 1/1 — common
Morph {W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, prevent all combat damage non-Soldier creatures would deal this turn.

## Bloatfly Swarm
{3}{B} — Creature — Insect Mutant — 0/0 — uncommon
Flying
This creature enters with five +1/+1 counters on it.
If damage would be dealt to this creature while it has a +1/+1 counter on it, prevent that damage, remove that many +1/+1 counters from it, then give each player a rad counter for each +1/+1 counter removed this way.

## Dawnbreak Reclaimer
{4}{W}{W} — Creature — Angel — 5/5 — rare
Flying
At the beginning of your end step, choose a creature card in an opponent's graveyard, then that player chooses a creature card in your graveyard. You may return those cards to the battlefield under their owners' control.

## Defiant Ogre
{5}{R} — Creature — Ogre Warrior — 3/5 — common
When this creature enters, choose one —
• Put a +1/+1 counter on this creature.
• Destroy target artifact.

## Brothers Yamazaki
{2}{R} — Legendary Creature — Human Samurai — 2/1 — uncommon
Bushido 1 (Whenever this creature blocks or becomes blocked, it gets +1/+1 until end of turn.)
If there are exactly two permanents named Brothers Yamazaki on the battlefield, the "legend rule" doesn't apply to them.
Each other creature named Brothers Yamazaki gets +2/+2 and has haste.

## Ulvenwald Observer
{4}{G}{G} — Creature — Treefolk — 6/6 — rare
Whenever a creature you control with toughness 4 or greater dies, draw a card.

## Quick Study
{2}{U} — Instant — common
Draw two cards.

## Gauntlets of Light
{2}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +0/+2 and assigns combat damage equal to its toughness rather than its power.
Enchanted creature has "{2}{W}: Untap this creature."

## Possessed Centaur
{2}{G}{G} — Creature — Centaur Horror — 3/3 — rare
Trample
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1, is black, and has "{2}{B}, {T}: Destroy target green creature."

## Minion of the Wastes
{3}{B}{B}{B} — Creature — Minion — */* — rare
Trample
As this creature enters, pay any amount of life.
Minion of the Wastes's power and toughness are each equal to the life paid as it entered.

## Celestial Messenger
{2}{U}{U} — Creature — Bird Spirit — 3/2 — common
Flash (You may cast this card any time you could cast an instant.)
Flying
This creature gets +1/+1 as long as you control a Yanling planeswalker.

## Ceremonious Rejection
{U} — Instant — uncommon
Counter target colorless spell.

## Auspicious Aquarium
{5} — Artifact — rare
Each creature you control that's a Clamfolk, Crab, Crocodile, Fish, Homarid, Jellyfish, Kraken, Leviathan, Lobster, Merfolk, Nautilus, Octopus, Otter, Oyster, Seal, Serpent, Shark, Shrimp, Sponge, Squid, Starfish, Trilobite, Turtle, Walrus, or Whale gets +2/+2.
At the beginning of your upkeep, if you control twelve different creatures from the above list and don't control a Brushwagg, you win the game.

## Hollow Scavenger // Bakery Raid
{2}{G} // {G} — Creature — Wolf // Sorcery — Adventure — 3/2 — common
{1}, Sacrifice a Food: This creature gets +2/+2 until end of turn. Activate only once each turn. // Create a Food token. (Then exile this card. You may cast the creature later from exile.)

## Breaking // Entering
{U}{B} // {4}{B}{R} — Sorcery // Sorcery — rare
Target player mills eight cards.
Fuse (You may cast one or both halves of this card from your hand.) // Put a creature card from a graveyard onto the battlefield under your control. It gains haste until end of turn.
Fuse (You may cast one or both halves of this card from your hand.)

## Gate to the Aether
{6} — Artifact — rare
At the beginning of each player's upkeep, that player reveals the top card of their library. If it's an artifact, creature, enchantment, or land card, the player may put it onto the battlefield.

## Griffin Rider
{1}{W} — Creature — Human Knight — 1/1 — common
As long as you control a Griffin creature, this creature gets +3/+3 and has flying.

## Gift of Strands
{3}{G} — Enchantment — Aura — uncommon
Flash
Enchant creature
When this Aura enters, scry 2.
Enchanted creature gets +3/+3.

## Mourning Patrol // Morning Apparition
{2}{W} — Creature — Human Soldier // Creature — Spirit Soldier — 2/3 — common
Vigilance
Disturb {3}{W} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying, vigilance
If Morning Apparition would be put into a graveyard from anywhere, exile it instead.

## Austere Command
{4}{W}{W} — Sorcery — rare
Choose two —
• Destroy all artifacts.
• Destroy all enchantments.
• Destroy all creatures with mana value 3 or less.
• Destroy all creatures with mana value 4 or greater.

## Mechanozoa
{4}{U}{U} — Artifact Creature — Robot Jellyfish — 5/5 — common
When this creature enters, tap target artifact or creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Warp {2}{U} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Balamb Garden, SeeD Academy // Balamb Garden, Airborne
(no cost) — Land — Town // Legendary Artifact — Vehicle — rare
This land enters tapped.
{T}: Add {G} or {U}.
{5}{G}{U}, {T}: Transform this land. This ability costs {1} less to activate for each other Town you control. // Flying
Whenever Balamb Garden attacks, draw a card.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Rewrite History
{2}{U} — Enchantment — Plan — uncommon
Whenever one or more creatures you control become tapped, draw a card, then discard a card and put a plan counter on this enchantment.
When the fourth plan counter is put on this enchantment, sacrifice it. When you do, return up to two target instant and/or sorcery cards from your graveyard to your hand.

## Lothlórien Blade
{3} — Artifact — Equipment — rare
Whenever equipped creature attacks, it deals damage equal to its power to target creature defending player controls.
Equip Elf {2}
Equip {5}

## Pious Warrior
{3}{W} — Creature — Human Rebel Warrior — 2/3 — common
Whenever this creature is dealt combat damage, you gain that much life.

## Ivy Elemental
{X}{G} — Creature — Elemental — 0/0 — uncommon
This creature enters with X +1/+1 counters on it.

## Bloodfire Mentor
{2}{R} — Creature — Efreet Shaman — 0/5 — common
{2}{U}, {T}: Draw a card, then discard a card.

## Transmutation Font
{5} — Artifact — mythic
{T}: Create your choice of a Blood token, a Clue token, or a Food token.
{3}, {T}, Sacrifice three artifact tokens with different names: Search your library for an artifact card, put it onto the battlefield, then shuffle. Activate only as a sorcery.

## Incriminate
{1}{B} — Sorcery — common
Choose two target creatures controlled by the same player. That player sacrifices one of them of their choice.

## Chief Kyle, Transporter Tech
{2}{W}{U} — Legendary Creature — Human Artificer — 3/2 — rare
Landfall — Whenever a land you control enters, exile up to one other target creature you control. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Mangara's Blessing
{2}{W} — Instant — uncommon
You gain 5 life.
When a spell or ability an opponent controls causes you to discard this card, you gain 2 life, and you return this card from your graveyard to your hand at the beginning of the next end step.

## Eternal Flame
{2}{R}{R} — Sorcery — rare
Eternal Flame deals X damage to target opponent or planeswalker and half X damage, rounded up, to you, where X is the number of Mountains you control.

## Polluted Delta
(no cost) — Land — rare
{T}, Pay 1 life, Sacrifice this land: Search your library for an Island or Swamp card, put it onto the battlefield, then shuffle.

## Gorilla Chieftain
{2}{G}{G} — Creature — Ape — 3/3 — common
{1}{G}: Regenerate this creature.

## Dead-Iron Sledge
{1} — Artifact — Equipment — uncommon
Whenever equipped creature blocks or becomes blocked by a creature, destroy both creatures.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Evelyn, the Covetous
{2}{U/B}{B}{B/R} — Legendary Creature — Vampire Rogue — 2/5 — rare
Flash
Whenever Evelyn or another Vampire you control enters, exile the top card of each player's library with a collection counter on it.
Once each turn, you may play a card from exile with a collection counter on it if it was exiled by an ability you controlled, and you may spend mana as though it were mana of any color to cast it.

## Pyrewood Gearhulk
{2}{R}{R}{G}{G} — Artifact Creature — Construct — 7/7 — mythic
Vigilance, menace
When this creature enters, other creatures you control get +2/+2 and gain vigilance and menace until end of turn. Damage can't be prevented this turn.

## Cut of the Profits
{X}{B}{B} — Sorcery — rare
Casualty 3 (As you cast this spell, you may sacrifice a creature with power 3 or greater. When you do, copy this spell.)
You draw X cards and you lose X life.

## Tooth and Claw
{3}{R} — Enchantment — uncommon
Sacrifice two creatures: Create a 3/1 red Beast creature token named Carnivore.

## Bone Miser
{4}{B} — Creature — Zombie Wizard — 4/4 — rare
Whenever you discard a creature card, create a 2/2 black Zombie creature token.
Whenever you discard a land card, add {B}{B}.
Whenever you discard a noncreature, nonland card, draw a card.

## Greenhilt Trainee
{3}{G} — Creature — Elf Warrior — 2/3 — uncommon
{T}: Target creature gets +4/+4 until end of turn. Activate only if this creature's power is 4 or greater.

## Earth Servant
{5}{R} — Creature — Elemental — 4/4 — uncommon
This creature gets +0/+1 for each Mountain you control.

## Well-Laid Plans
{2}{U} — Enchantment — rare
Prevent all damage that would be dealt to a creature by another creature if they share a color.

## Sorin, Solemn Visitor
{2}{W}{B} — Legendary Planeswalker — Sorin — mythic
+1: Until your next turn, creatures you control get +1/+0 and gain lifelink.
−2: Create a 2/2 black Vampire creature token with flying.
−6: You get an emblem with "At the beginning of each opponent's upkeep, that player sacrifices a creature of their choice."

## Recommission
{1}{W} — Sorcery — common
Return target artifact or creature card with mana value 3 or less from your graveyard to the battlefield. If a creature enters this way, it enters with an additional +1/+1 counter on it.

## Szadek, Lord of Secrets
{3}{U}{U}{B}{B} — Legendary Creature — Vampire — 5/5 — rare
Flying
If Szadek would deal combat damage to a player, instead put that many +1/+1 counters on Szadek and that player mills that many cards.

## Cephalid Inkmage
{2}{U} — Creature — Octopus Wizard — 2/2 — uncommon
When this creature enters, surveil 3. (Look at the top three cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
Threshold — This creature can't be blocked as long as there are seven or more cards in your graveyard.

## Time Beetle
{1}{U} — Creature — Alien Insect — 1/1 — uncommon
Skulk (This creature can't be blocked by creatures with greater power.)
Parallel Universe — Whenever this creature deals combat damage to a player, time travel. (For each suspended card you own and each permanent you control with a time counter on it, you may add or remove a time counter.)

## Ignition Team
{5}{R}{R} — Creature — Goblin Warrior — 0/0 — rare
This creature enters with X +1/+1 counters on it, where X is the number of tapped lands on the battlefield.
{2}{R}, Remove a +1/+1 counter from this creature: Target land becomes a 4/4 red Elemental creature until end of turn. It's still a land.

## Thought Eater
{1}{U} — Creature — Beast — 2/2 — uncommon
Flying
Your maximum hand size is reduced by three.

## Grafted Wargear
{3} — Artifact — Equipment — uncommon
Equipped creature gets +3/+2.
Whenever this Equipment becomes unattached from a permanent, sacrifice that permanent.
Equip {0} ({0}: Attach to target creature you control. Equip only as a sorcery.)

## Space Marine Devastator
{3}{W} — Creature — Astartes Warrior — 3/3 — rare
Squad {2} (As an additional cost to cast this spell, you may pay {2} any number of times. When this creature enters, create that many tokens that are copies of it.)
Grav-cannon — When this creature enters, destroy up to one target artifact or enchantment.

## Orb of Origin
{0} — Poly Artifact — rare
{2}: Add one mana of any color.
Other noncreature artifacts are mono and continuous. (Each activated ability of mono artifacts costs an additional {T} to activate if its cost doesn't already include {T}. As long as a continuous artifact is tapped, it loses all abilities.)

## Wanderlight Spirit
{2}{U} — Creature — Spirit — 2/3 — common
Flying
This creature can block only creatures with flying.

## Infernal Genesis
{4}{B}{B} — Enchantment — rare
At the beginning of each player's upkeep, that player mills a card. Then they create X 1/1 black Minion creature tokens, where X is the milled card's mana value.

## Maze Glider
{5}{U} — Creature — Elemental — 3/5 — common
Flying
Multicolored creatures you control have flying.

## Caller of Gales
{U} — Creature — Merfolk Wizard — 1/1 — common
{1}{U}, {T}: Target creature gains flying until end of turn.

## Sultai Emissary
{1}{B} — Creature — Zombie Warrior — 1/1 — common
When this creature dies, manifest the top card of your library. (Put that card onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

## Blazethorn Scarecrow
{5} — Artifact Creature — Scarecrow — 3/3 — common
This creature has haste as long as you control a red creature.
This creature has wither as long as you control a green creature. (It deals damage to creatures in the form of -1/-1 counters.)

## Puncturing Blow
{2}{R}{R} — Sorcery — common
Puncturing Blow deals 5 damage to target creature. If that creature would die this turn, exile it instead.

## Chaos Maw
{5}{R}{R} — Creature — Hellion — 6/6 — rare
When this creature enters, it deals 3 damage to each other creature.

## Elas il-Kor, Sadistic Pilgrim
{W}{B} — Legendary Creature — Phyrexian Kor Cleric — 2/2 — uncommon
Deathtouch
Whenever another creature you control enters, you gain 1 life.
Whenever another creature you control dies, each opponent loses 1 life.

## Thanos, Death's Consort
{2}{B}{B} — Legendary Creature — Eternal Villain — 3/3 — rare
Lifelink
Whenever another creature dies, put a +1/+1 counter on Thanos.

## Derelict Attic // Widow's Walk
{2}{B} // {3}{B} — Enchantment — Room // Enchantment — Room — common
When you unlock this door, you draw two cards and you lose 2 life.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Whenever a creature you control attacks alone, it gets +1/+0 and gains deathtouch until end of turn.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Watchful Automaton
{3} — Artifact Creature — Construct — 2/2 — common
{2}{U}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Divide by Zero
{2}{U} — Instant — uncommon
Return target spell or permanent with mana value 1 or greater to its owner's hand.
Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

## Enatu Golem
{6} — Artifact Creature — Golem — 3/5 — uncommon
When this creature dies, you gain 4 life.

## Kiri-Onna
{4}{U} — Creature — Spirit — 2/2 — uncommon
When this creature enters, return target creature to its owner's hand.
Whenever you cast a Spirit or Arcane spell, you may return this creature to its owner's hand.

## Priest of the Wakening Sun
{W} — Creature — Human Cleric — 1/1 — rare
At the beginning of your upkeep, you may reveal a Dinosaur card from your hand. If you do, you gain 2 life.
{3}{W}{W}, Sacrifice this creature: Search your library for a Dinosaur card, reveal it, put it into your hand, then shuffle.

## Summon: Esper Valigarmanda
{3}{R} — Enchantment Creature — Saga Drake — 3/3 — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I — Exile an instant or sorcery card from each graveyard.
II, III, IV — Add {R} for each lore counter on this Saga. You may cast an instant or sorcery card exiled with this Saga, and mana of any type can be spent to cast that spell.
Flying, haste

## Gruul Scrapper
{3}{G} — Creature — Human Berserker — 3/2 — common
When this creature enters, if {R} was spent to cast it, it gains haste until end of turn.

## Torgaar, Famine Incarnate
{6}{B}{B} — Legendary Creature — Avatar — 7/6 — rare
As an additional cost to cast this spell, you may sacrifice any number of creatures. This spell costs {2} less to cast for each creature sacrificed this way.
When Torgaar enters, up to one target player's life total becomes half their starting life total, rounded down.

## Timber Protector
{4}{G} — Creature — Treefolk Warrior — 4/6 — rare
Other Treefolk creatures you control get +1/+1.
Other Treefolk and Forests you control have indestructible.

## Old-Growth Educator
{2}{B}{G} — Creature — Treefolk Druid — 4/4 — uncommon
Reach, vigilance
Infusion — When this creature enters, put two +1/+1 counters on it if you gained life this turn.

## Bane, Lord of Darkness
{1}{W}{U}{B} — Legendary Creature — God — 5/2 — rare
As long as your life total is less than or equal to half your starting life total, Bane has indestructible.
Whenever another nontoken creature you control dies, target opponent may have you draw a card. If they don't, you may put a creature card with equal or lesser toughness from your hand onto the battlefield.

## Ephemerate
{W} — Instant — common
Exile target creature you control, then return it to the battlefield under its owner's control.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Adaptive Gemguard
{3}{W} — Artifact Creature — Gnome — 3/3 — common
Tap two untapped artifacts and/or creatures you control: Put a +1/+1 counter on this creature. Activate only as a sorcery.

## Elite Javelineer
{2}{W} — Creature — Human Soldier — 2/2 — uncommon
Whenever this creature blocks, it deals 1 damage to target attacking creature.

## Mutable Explorer
{2}{G} — Creature — Shapeshifter — 1/1 — rare
Changeling (This card is every creature type.)
When this creature enters, create a tapped Mutavault token. (It's a land with "{T}: Add {C}" and "{1}: This token becomes a 2/2 creature with all creature types until end of turn. It's still a land.")

## Germinating Wurm
{4}{G} — Creature — Plant Wurm — 5/5 — common
When this creature enters, you gain 2 life.
Warp {1}{G} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Goblin Kaboomist
{1}{R} — Creature — Goblin Warrior — 1/2 — rare
At the beginning of your upkeep, create a colorless artifact token named Land Mine with "{R}, Sacrifice this token: This token deals 2 damage to target attacking creature without flying." Then flip a coin. If you lose the flip, this creature deals 2 damage to itself.

## Myrel, Shield of Argive
{3}{W} — Legendary Creature — Human Soldier — 3/4 — mythic
During your turn, your opponents can't cast spells or activate abilities of artifacts, creatures, or enchantments.
Whenever Myrel attacks, create X 1/1 colorless Soldier artifact creature tokens, where X is the number of Soldiers you control.

## Dark Petition
{3}{B}{B} — Sorcery — rare
Search your library for a card, put that card into your hand, then shuffle.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, add {B}{B}{B}.

## The Infamous Cruelclaw
{1}{B}{R} — Legendary Creature — Weasel Mercenary — 3/3 — mythic
Menace
Whenever The Infamous Cruelclaw deals combat damage to a player, exile cards from the top of your library until you exile a nonland card. You may cast that card by discarding a card rather than paying its mana cost.

## Tizerus Charger
{2}{B} — Creature — Pegasus — 3/2 — common
Escape—{4}{B}, Exile five other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
This creature escapes with your choice of a +1/+1 counter or a flying counter on it.

## Wakanda Forever!
{4}{G}{G} — Sorcery — rare
Reveal the top six cards of your library. You may put a permanent card from among them onto the battlefield with an indestructible counter on it. You may put a permanent card from among them into your hand. Put the rest into your graveyard.

## Spotter Thopter
{8} — Artifact Creature — Thopter — 4/5 — uncommon
Prototype {3}{U} — 2/3 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
Flying
When this creature enters, scry X, where X is its power.

## Umbilicus
{4} — Artifact — rare
At the beginning of each player's upkeep, that player may pay 2 life. If they don't, they return a permanent they control to its owner's hand.

## Elspeth Conquers Death
{3}{W}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Exile target permanent an opponent controls with mana value 3 or greater.
II — Noncreature spells your opponents cast cost {2} more to cast until your next turn.
III — Return target creature or planeswalker card from your graveyard to the battlefield. Put a +1/+1 counter or a loyalty counter on it.

## Gnoll Hunter
{1}{G} — Creature — Gnoll — 2/2 — common
Pack tactics — Whenever this creature attacks, if you attacked with creatures with total power 6 or greater this combat, put a +1/+1 counter on this creature.

## Bond of Discipline
{4}{W} — Sorcery — uncommon
Tap all creatures your opponents control. Creatures you control gain lifelink until end of turn.

## Michelangelo, Improviser
{3}{G} — Legendary Creature — Mutant Ninja Turtle — 4/4 — mythic
Sneak {2}{G}{G} (You may cast this spell for {2}{G}{G} if you also return an unblocked attacker you control to hand during the declare blockers step. He enters tapped and attacking.)
Whenever Michelangelo deals combat damage to a player, you may put a creature card and/or a land card from your hand onto the battlefield.

## Gev, Scaled Scorch
{B}{R} — Legendary Creature — Lizard Mercenary — 3/2 — rare
Ward—Pay 2 life.
Other creatures you control enter with an additional +1/+1 counter on them for each opponent who lost life this turn.
Whenever you cast a Lizard spell, Gev deals 1 damage to target opponent.

## Frostwalla
{2}{G} — Snow Creature — Lizard — 2/2 — common
{S}: This creature gets +2/+2 until end of turn. Activate only once each turn. ({S} can be paid with one mana from a snow source.)

## Shattered Ego
{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -3/-0.
{3}{U}{U}: Put enchanted creature into its owner's library third from the top.

## Essence Symbiote
{1}{G} — Creature — Beast — 2/2 — common
Whenever a creature you control mutates, put a +1/+1 counter on that creature and you gain 2 life.

## Earthshape
{2}{W} — Instant — rare
Earthbend 3. Then each creature you control with power less than or equal to that land's power gains hexproof and indestructible until end of turn. You gain hexproof until end of turn.

## Death Is Irrelevant
{6}{B}{B} — Enchantment — mythic
Artifact creatures you control have indestructible.
At the beginning of your end step, assimilate target creature card from a graveyard. (Put it onto the battlefield under your control with a +1/+1 counter. It's a Borg artifact creature and loses all other creature types.)

## Nightsky Mimic
{1}{W/B} — Creature — Shapeshifter — 2/1 — common
Whenever you cast a spell that's both white and black, this creature has base power and toughness 4/4 until end of turn and gains flying until end of turn.

## Geist Snatch
{2}{U}{U} — Instant — common
Counter target creature spell. Create a 1/1 blue Spirit creature token with flying.

## Elvish Lyrist
{G} — Creature — Elf — 1/1 — uncommon
{G}, {T}, Sacrifice this creature: Destroy target enchantment.

## Transplant Theorist
{3}{U} — Artifact Creature — Phyrexian Artificer — 2/4 — uncommon
Whenever this creature or another artifact you control enters, you may draw a card. If you do, discard a card.
{2}: Put target card from your graveyard on the bottom of your library.

## Vedalken Ghoul
{U}{B} — Creature — Vedalken Zombie — 1/1 — common
Whenever this creature becomes blocked, defending player loses 4 life.

## Basri Ket
{1}{W}{W} — Legendary Planeswalker — Basri — mythic
+1: Put a +1/+1 counter on up to one target creature. It gains indestructible until end of turn.
−2: Whenever one or more nontoken creatures attack this turn, create that many 1/1 white Soldier creature tokens that are tapped and attacking.
−6: You get an emblem with "At the beginning of combat on your turn, create a 1/1 white Soldier creature token, then put a +1/+1 counter on each creature you control."

## Pramikon, Sky Rampart
{U}{R}{W} — Legendary Creature — Wall — 1/5 — mythic
Flying, defender
As Pramikon enters, choose left or right.
Each player may attack only the nearest opponent in the chosen direction and planeswalkers controlled by that opponent.

## Leyline of Transformation
{2}{U}{U} — Enchantment — rare
If this card is in your opening hand, you may begin the game with it on the battlefield.
As this enchantment enters, choose a creature type.
Creatures you control are the chosen type in addition to their other types. The same is true for creature spells you control and creature cards you own that aren't on the battlefield.

## Treasure Nabber
{2}{R} — Creature — Goblin Rogue — 3/2 — rare
Whenever an opponent taps an artifact for mana, gain control of that artifact until the end of your next turn.

## Mind Control
{3}{U}{U} — Enchantment — Aura — uncommon
Enchant creature
You control enchanted creature.

## Teval, the Balanced Scale
{1}{B}{G}{U} — Legendary Creature — Spirit Dragon — 4/4 — mythic
Flying
Whenever Teval attacks, mill three cards. Then you may return a land card from your graveyard to the battlefield tapped.
Whenever one or more cards leave your graveyard, create a 2/2 black Zombie Druid creature token.

## Shard Convergence
{3}{G} — Sorcery — uncommon
Search your library for a Plains card, an Island card, a Swamp card, and a Mountain card. Reveal those cards, put them into your hand, then shuffle.

## Dragonlord Kolaghan
{4}{B}{R} — Legendary Creature — Elder Dragon — 6/5 — mythic
Flying, haste
Other creatures you control have haste.
Whenever an opponent casts a creature or planeswalker spell with the same name as a card in their graveyard, that player loses 10 life.

## Staff of the Storyteller
{1}{W} — Artifact — rare
When this artifact enters, create a 1/1 white Spirit creature token with flying.
Whenever you create one or more creature tokens, put a story counter on this artifact.
{W}, {T}, Remove a story counter from this artifact: Draw a card.

## Origin of the Hidden Ones
{3}{R} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — This Saga deals 4 damage to any target.
II — Create two 1/1 black Assassin creature tokens with menace.
III — Whenever an Assassin you control attacks this turn, create a 1/1 black Assassin creature token with menace that's tapped and attacking.

## Smelt
{R} — Instant — common
Destroy target artifact.

## Water Wings
{1}{U} — Instant — common
Until end of turn, target creature you control has base power and toughness 4/4 and gains flying and hexproof. (It can't be the target of spells or abilities your opponents control.)

## Woodland Liege
{2}{G} — Creature — Elf Druid Noble — 2/2 — common
Whenever a Beast you control enters, draw a card.

## Predatory Sliver
{1}{G} — Creature — Sliver — 1/1 — common
Sliver creatures you control get +1/+1.

## Clockwork Percussionist
{R} — Artifact Creature — Monkey Toy — 1/1 — common
Haste
When this creature dies, exile the top card of your library. You may play it until the end of your next turn.

## Retether
{3}{W} — Sorcery — rare
Return each Aura card from your graveyard to the battlefield. Only creatures can be enchanted this way. (Aura cards that can't enchant a creature on the battlefield remain in your graveyard.)

## Mudflat Village
(no cost) — Land — uncommon
{T}: Add {C}.
{T}: Add {B}. Spend this mana only to cast a creature spell.
{1}{B}, {T}, Sacrifice this land: Return target Bat, Lizard, Rat, or Squirrel card from your graveyard to your hand.

## Storm the Citadel
{4}{G} — Sorcery — uncommon
Until end of turn, creatures you control get +2/+2 and gain "Whenever this creature deals combat damage to a player or planeswalker, destroy target artifact or enchantment defending player controls."

## Avatar of the Resolute
{G}{G} — Creature — Avatar — 3/2 — rare
Reach, trample
This creature enters with a +1/+1 counter on it for each other creature you control with a +1/+1 counter on it.

## Shadow of Mortality
{13}{B}{B} — Creature — Avatar — 7/7 — rare
If your life total is less than your starting life total, this spell costs {X} less to cast, where X is the difference.

## The Eldest Reborn
{4}{B} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Each opponent sacrifices a creature or planeswalker of their choice.
II — Each opponent discards a card.
III — Put target creature or planeswalker card from a graveyard onto the battlefield under your control.

## Fires of Yavimaya
{1}{R}{G} — Enchantment — uncommon
Creatures you control have haste.
Sacrifice this enchantment: Target creature gets +2/+2 until end of turn.

## Ash, Party Crasher
{R}{W} — Legendary Creature — Human Peasant — 2/2 — uncommon
Haste
Celebration — Whenever Ash attacks, if two or more nonland permanents entered the battlefield under your control this turn, put a +1/+1 counter on Ash.

## Krovikan Rot
{2}{B} — Instant — uncommon
Destroy target creature with power 2 or less.
Recover {1}{B}{B} (When a creature is put into your graveyard from the battlefield, you may pay {1}{B}{B}. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

## Rescue
{U} — Instant — common
Return target permanent you control to its owner's hand.

## Hoofprints of the Stag
{1}{W} — Kindred Enchantment — Elemental — rare
Whenever you draw a card, you may put a hoofprint counter on this enchantment.
{2}{W}, Remove four hoofprint counters from this enchantment: Create a 4/4 white Elemental creature token with flying. Activate only during your turn.

## Vile Requiem
{2}{B}{B} — Enchantment — uncommon
At the beginning of your upkeep, you may put a verse counter on this enchantment.
{1}{B}, Sacrifice this enchantment: Destroy up to X target nonblack creatures, where X is the number of verse counters on this enchantment. They can't be regenerated.

## Uproot
{3}{G} — Sorcery — Arcane — common
Put target land on top of its owner's library.

## Bellowing Mauler
{4}{B} — Creature — Ogre Warrior — 4/6 — rare
At the beginning of your end step, each player loses 4 life unless they sacrifice a nontoken creature of their choice.

## Protocol Knight
{3}{U} — Creature — Human Knight — 3/4 — common
When this creature enters, tap target creature an opponent controls. Put a stun counter on that creature if you control another Knight. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Kimahri, Valiant Guardian
{2}{G}{U} — Legendary Creature — Cat Warrior — 3/3 — rare
Vigilance
Ronso Rage — At the beginning of combat on your turn, put a +1/+1 counter on Kimahri and tap target creature an opponent controls. Then you may have Kimahri become a copy of that creature, except its name is Kimahri, Valiant Guardian and it has vigilance and this ability.

## Not Forgotten
{1}{W} — Sorcery — uncommon
Put target card from a graveyard on your choice of the top or bottom of its owner's library. Create a 1/1 white Spirit creature token with flying.

## Disciples of Gix
{4}{B}{B} — Creature — Phyrexian Human — 4/4 — uncommon
When this creature enters, search your library for up to three artifact cards, put them into your graveyard, then shuffle.

## Agent Maria Hill
{W} — Legendary Creature — Human Spy Hero — 2/1 — uncommon
Whenever Agent Maria Hill becomes tapped to pay a teamwork cost, put a +1/+1 counter on her and draw a card.

## Pawpatch Recruit
{G} — Creature — Rabbit Warrior — 2/1 — rare
Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
Trample
Whenever a creature you control becomes the target of a spell or ability an opponent controls, put a +1/+1 counter on target creature you control other than that creature.

## Skeleton Scavengers
{2}{B} — Creature — Skeleton — 0/0 — rare
This creature enters with a +1/+1 counter on it.
Pay {1} for each +1/+1 counter on this creature: Regenerate this creature. When it regenerates this way, put a +1/+1 counter on it.

## Simian Sling
{R} — Artifact Creature — Equipment Monkey — 1/1 — common
Equipped creature gets +1/+1.
Whenever this creature or equipped creature becomes blocked, it deals 1 damage to defending player.
Reconfigure {2} ({2}: Attach to target creature you control; or unattach from a creature. Reconfigure only as a sorcery. While attached, this isn't a creature.)

## Valorous Stance
{1}{W} — Instant — uncommon
Choose one —
• Target creature gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)
• Destroy target creature with toughness 4 or greater.

## Ichormoon Gauntlet
{2}{U} — Artifact — mythic
Planeswalkers you control have "[0]: Proliferate" and "[−12]: Take an extra turn after this one."
Whenever you cast a noncreature spell, choose a counter on target permanent. Put an additional counter of that kind on that permanent.

## Dismissive Pyromancer
{1}{R} — Creature — Human Wizard — 2/2 — rare
{R}, {T}, Discard a card: Draw a card.
{2}{R}, {T}, Sacrifice this creature: It deals 4 damage to target creature.

## Cursed Mirror
{2}{R} — Artifact — rare
{T}: Add {R}.
As this artifact enters, you may have it become a copy of any creature on the battlefield until end of turn, except it has haste.

## Doomed Traveler
{W} — Creature — Human Soldier — 1/1 — common
When this creature dies, create a 1/1 white Spirit creature token with flying.

## Flower // Flourish
{G/W} // {4}{G}{W} — Sorcery // Sorcery — uncommon
Search your library for a basic Forest or Plains card, reveal it, put it into your hand, then shuffle. // Creatures you control get +2/+2 until end of turn.

## Swift Maneuver
{1}{W} — Instant — common
Prevent the next 2 damage that would be dealt to any target this turn.
Draw a card at the beginning of the next turn's upkeep.

## Igneous Inspiration
{2}{R} — Sorcery — uncommon
Igneous Inspiration deals 3 damage to any target.
Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

## Goblin Piledriver
{1}{R} — Creature — Goblin Warrior — 1/2 — rare
Protection from blue (This creature can't be blocked, targeted, dealt damage, or enchanted by anything blue.)
Whenever this creature attacks, it gets +2/+0 until end of turn for each other attacking Goblin.

## Fierce Retribution
{1}{W} — Instant — common
Cleave {5}{W} (You may cast this spell for its cleave cost. If you do, remove the words in square brackets.)
Destroy target [attacking] creature.

## Conqueror's Galleon // Conqueror's Foothold
{4} — Artifact — Vehicle // Land — 2/10 — rare
When this Vehicle attacks, exile it at end of combat, then return it to the battlefield transformed under your control.
Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.) // (Transforms from Conqueror's Galleon.)
{T}: Add {C}.
{2}, {T}: Draw a card, then discard a card.
{4}, {T}: Draw a card.
{6}, {T}: Return target card from your graveyard to your hand.

## Caterwauling Boggart
{3}{R} — Creature — Goblin Shaman — 2/2 — common
Goblins you control and Elementals you control have menace. (They can't be blocked except by two or more creatures.)

## Lethal Sting
{2}{B} — Sorcery — common
As an additional cost to cast this spell, put a -1/-1 counter on a creature you control.
Destroy target creature.

## Run for Your Life
{U}{R} — Instant — rare
One or two target creatures each gain haste until end of turn. They can't be blocked this turn except by creatures with haste.
Escape—{2}{U}{R}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

## Veiled Crocodile
{2}{U} — Enchantment — rare
When a player has no cards in hand, if this permanent is an enchantment, it becomes a 4/4 Crocodile creature.

## Pond Prophet
{G/U}{G/U} — Creature — Frog Advisor — 1/1 — common
When this creature enters, draw a card.

## Sally Sparrow
{2}{W}{U} — Legendary Creature — Human Detective — 2/3 — rare
You may cast creature spells as though they had flash.
Whenever one or more other creatures you control leave the battlefield, investigate. This ability triggers only once each turn. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Revitalize
{1}{W} — Instant — common
You gain 3 life.
Draw a card.

## Sachi, Daughter of Seshiro
{2}{G}{G} — Legendary Creature — Snake Shaman — 1/3 — uncommon
Other Snake creatures you control get +0/+1.
Shamans you control have "{T}: Add {G}{G}."

## Deal Gone Bad
{3}{B} — Instant — common
Target creature gets -3/-3 until end of turn. Target player mills three cards. (They put the top three cards of their library into their graveyard.)

## Gallia, the Merrymaker
{1}{R} — Legendary Creature — Satyr — 2/1 — uncommon
Haste
Each other creature you control with a +1/+1 counter on it has haste.
{1}{R}, {T}: Put a +1/+1 counter on target creature that entered this turn.

## Glasspool Mimic // Glasspool Shore
{2}{U} — Creature — Shapeshifter Rogue // Land — 0/0 — rare
You may have this creature enter as a copy of a creature you control, except it's a Shapeshifter Rogue in addition to its other types. // This land enters tapped.
{T}: Add {U}.

## Quintorius, Loremaster
{3}{R}{W} — Legendary Creature — Elephant Cleric — 3/5 — rare
Vigilance
At the beginning of your end step, exile target noncreature, nonland card from your graveyard. Create a 3/2 red and white Spirit creature token.
{1}{R}{W}, {T}, Sacrifice a Spirit: Choose target card exiled with Quintorius. You may cast that card this turn without paying its mana cost. If that spell would be put into a graveyard, put it on the bottom of its owner's library instead.

## Cloudspire Skycycle
{2}{R}{W} — Artifact — Vehicle — 2/3 — uncommon
Flying
When this Vehicle enters, distribute two +1/+1 counters among one or two other target Vehicles and/or creatures you control.
Crew 1

## Bosco, Just a Bear
{4}{G} — Legendary Creature — Bear — 4/4 — uncommon
When Bosco enters, create a Food token for each legendary creature you control. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
{2}{G}, Sacrifice a Food: Put two +1/+1 counters on Bosco. He gains trample until end of turn.

## Elvenking's Halls
(no cost) — Land — common
This land enters tapped.
{T}: Add {G} or {U}.
{2}{G}{U}, {T}, Sacrifice this land: Put two +1/+1 counters on target Elf you control. Activate only as a sorcery.

## Aspect of Wolf
{1}{G} — Enchantment — Aura — rare
Enchant creature
Enchanted creature gets +X/+Y, where X is half the number of Forests you control, rounded down, and Y is half the number of Forests you control, rounded up.

## Sonic Assault
{1}{U}{R} — Instant — common
Tap target creature. Sonic Assault deals 2 damage to that creature's controller.
Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

## Entish Restoration
{2}{G} — Instant — uncommon
Sacrifice a land. Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle. If you control a creature with power 4 or greater, instead search your library for up to three basic land cards, put them onto the battlefield tapped, then shuffle.

## Eastern Paladin
{2}{B}{B} — Creature — Phyrexian Zombie Knight — 3/3 — rare
{B}{B}, {T}: Destroy target green creature.

## Melek, Reforged Researcher
{3}{U}{R} — Legendary Creature — Weird Detective — */* — mythic
Melek's power and toughness are each equal to twice the number of instant and sorcery cards in your graveyard.
The first instant or sorcery spell you cast each turn costs {3} less to cast.

## Neelix, Moral Support
{1}{G} — Legendary Creature — Talaxian Advisor — 1/1 — uncommon
When Neelix enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Whenever you gain life, put a +1/+1 counter on Neelix.

## Shadewing Laureate
{W}{W/B}{B} — Creature — Human Warlock — 2/2 — uncommon
Flying
Whenever another creature you control with flying dies, put a +1/+1 counter on target creature you control.

## Neva, Stalked by Nightmares
{2}{W}{B} — Legendary Creature — Human Noble — 2/2 — uncommon
Menace
When Neva enters, return target creature or enchantment card from your graveyard to your hand.
Whenever an enchantment you control is put into a graveyard from the battlefield, put a +1/+1 counter on Neva, then scry 1.

## Angler Drake
{4}{U}{U} — Creature — Drake — 4/4 — uncommon
Flying
When this creature enters, you may return target creature to its owner's hand.

## Fallaji Archaeologist
{1}{U} — Creature — Human Scout — 0/3 — common
When this creature enters, mill three cards. You may put a noncreature, nonland card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

## Horde of Boggarts
{3}{R} — Creature — Goblin — */* — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Horde of Boggarts's power and toughness are each equal to the number of red permanents you control.

## Digsite Engineer
{2}{W} — Creature — Dwarf Artificer — 3/3 — rare
Whenever you cast an artifact spell, you may pay {2}. If you do, create a 0/0 colorless Construct artifact creature token with "This token gets +1/+1 for each artifact you control."

## Martyr of Frost
{U} — Creature — Human Wizard — 1/1 — common
{2}, Reveal X blue cards from your hand, Sacrifice this creature: Counter target spell unless its controller pays {X}.

## Audacious Swap
{3}{R} — Instant — rare
Casualty 2 (As you cast this spell, you may sacrifice a creature with power 2 or greater. When you do, copy this spell and you may choose a new target for the copy.)
The owner of target nonenchantment permanent shuffles it into their library, then exiles the top card of their library. If it's a land card, they put it onto the battlefield. Otherwise, they may cast it without paying its mana cost.

## Stronghold Overseer
{3}{B}{B}{B} — Creature — Demon — 5/5 — rare
Flying
Shadow (This creature can block or be blocked by only creatures with shadow.)
{B}{B}: Creatures with shadow get +1/+0 until end of turn and creatures without shadow get -1/-0 until end of turn.

## Subjugator Angel
{4}{W}{W} — Creature — Angel — 4/3 — uncommon
Flying
When this creature enters, tap all creatures your opponents control.

## Stronghold Arena
{1}{B} — Enchantment — rare
Kicker {G} and/or {W} (You may pay an additional {G} and/or {W} as you cast this spell.)
When this enchantment enters, you gain 3 life for each time it was kicked.
Whenever one or more creatures you control deal combat damage to a player, you may reveal the top card of your library and put it into your hand. If you do, you lose life equal to its mana value.

## Implement of Malice
{2} — Artifact — common
{B}, Sacrifice this artifact: Target player discards a card. Activate only as a sorcery.
When this artifact is put into a graveyard from the battlefield, draw a card.

## Yawgmoth's Vile Offering
{4}{B} — Legendary Sorcery — rare
(You may cast a legendary sorcery only if you control a legendary creature or planeswalker.)
Put up to one target creature or planeswalker card from a graveyard onto the battlefield under your control. Destroy up to one target creature or planeswalker. Exile Yawgmoth's Vile Offering.

## Osseous Exhale
{1}{W} — Instant — common
As an additional cost to cast this spell, you may behold a Dragon. (You may choose a Dragon you control or reveal a Dragon card from your hand.)
Osseous Exhale deals 5 damage to target attacking or blocking creature. If a Dragon was beheld, you gain 2 life.

## Herald of the Sun
{4}{W}{W} — Creature — Angel — 4/4 — uncommon
Flying
{3}{W}: Put a +1/+1 counter on another target creature with flying.

## Temporal Spring
{1}{G}{U} — Sorcery — common
Put target permanent on top of its owner's library.

## Liliana of the Dark Realms
{2}{B}{B} — Legendary Planeswalker — Liliana — mythic
+1: Search your library for a Swamp card, reveal it, put it into your hand, then shuffle.
−3: Target creature gets +X/+X or -X/-X until end of turn, where X is the number of Swamps you control.
−6: You get an emblem with "Swamps you control have '{T}: Add {B}{B}{B}{B}.'"

## Ticking Gnomes
{3} — Artifact Creature — Gnome — 3/3 — uncommon
Echo {3} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
Sacrifice this creature: It deals 1 damage to any target.

## Utopia Mycon
{G} — Creature — Fungus — 0/2 — uncommon
At the beginning of your upkeep, put a spore counter on this creature.
Remove three spore counters from this creature: Create a 1/1 green Saproling creature token.
Sacrifice a Saproling: Add one mana of any color.

## Verdant Kraken
{4}{G}{G}{G} — Creature — Plant Kraken — 6/6 — rare
At the beginning of each player's upkeep, you create a 3/3 green Forest Tentacle land creature token. (It has "{T}: Add {G}." It's affected by summoning sickness until your next turn.)

## Wolfir Silverheart
{3}{G}{G} — Creature — Wolf Warrior — 4/4 — rare
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as this creature is paired with another creature, each of those creatures gets +4/+4.

## Pearlspear Courier
{2}{W} — Creature — Human Soldier — 2/1 — uncommon
You may choose not to untap this creature during your untap step.
{2}{W}, {T}: Target Soldier creature gets +2/+2 and has vigilance for as long as this creature remains tapped.

## Pyromancy 101
{R} — Sorcery — Lesson — rare
Pyromancy 101 deals 1 damage to any target.
Teach {1}{R} (Then exile this spell taught to a creature you control. For as long as this card remains exiled, that creature has "{T}: Copy the exiled card. You may cast the copy for its teach cost.")

## Mystic Subdual
{1}{U} — Enchantment — Aura — uncommon
Flash
Enchant creature
Enchanted creature gets -2/-0 and loses all abilities. (Mutating onto the creature won't give it new abilities. It can gain abilities in other ways.)

## Ancestral Vision
(no cost) — Sorcery — rare
Suspend 4—{U} (Rather than cast this card from your hand, pay {U} and exile it with four time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)
Target player draws three cards.

## Silvos, Rogue Elemental
{3}{G}{G}{G} — Legendary Creature — Elemental — 8/5 — rare
Trample
{G}: Regenerate Silvos.

## Artistic Refusal
{4}{U}{U} — Instant — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Choose one or both —
• Counter target spell.
• Draw two cards, then discard a card.

## Glister Bairn
{2}{G/U}{G/U}{G/U} — Creature — Ouphe — 1/4 — uncommon
Vivid — At the beginning of combat on your turn, another target creature you control gets +X/+X until end of turn, where X is the number of colors among permanents you control.

## Natural Balance
{2}{G}{G} — Sorcery — rare
Each player who controls six or more lands chooses five lands they control and sacrifices the rest. Each player who controls four or fewer lands may search their library for up to X basic land cards and put them onto the battlefield, where X is five minus the number of lands they control. Then each player who searched their library this way shuffles.

## Stingerquill Voxmancer // Vicious Verse
{B/R} // {B/R} — Creature — Goblin Sorcerer // Sorcery — 1/2 — uncommon
At the beginning of your upkeep, if this creature isn't prepared, it becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Vicious Verse deals 1 damage to target opponent.

## Big Wheel
{2}{R} — Artifact — Vehicle — 4/4 — common
Trample
When this Vehicle enters, you may discard a card. If you do, draw a card.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Catacomb Dragon
{4}{B}{B} — Creature — Dragon — 4/4 — rare
Flying
Whenever this creature becomes blocked by a nonartifact, non-Dragon creature, that creature gets -X/-0 until end of turn, where X is half the creature's power, rounded down.

## Wildfire
{4}{R}{R} — Sorcery — rare
Each player sacrifices four lands of their choice. Wildfire deals 4 damage to each creature.

## Crippling Fatigue
{1}{B}{B} — Sorcery — common
Target creature gets -2/-2 until end of turn.
Flashback—{1}{B}, Pay 3 life. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Hermetic Study
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature has "{T}: This creature deals 1 damage to any target."

## Noxious Ghoul
{3}{B}{B} — Creature — Zombie — 3/3 — uncommon
Whenever this creature or another Zombie enters, all non-Zombie creatures get -1/-1 until end of turn.

## Konstrari Charm
{R}{G} — Instant — uncommon
Choose one —
• Konstrari Charm deals 6 damage to target creature with flying.
• Put two +1/+1 counters on target creature. It gains trample until end of turn.
• Add {C}{C}{C}.

## Flameblade Adept
{R} — Creature — Jackal Warrior — 1/2 — uncommon
Menace
Whenever you cycle or discard a card, this creature gets +1/+0 until end of turn.

## Gallia of the Endless Dance
{R}{G} — Legendary Creature — Satyr — 2/2 — rare
Haste
Other Satyrs you control get +1/+1 and have haste.
Whenever you attack with three or more creatures, you may discard a card at random. If you do, draw two cards.

## Renegade Krasis
{1}{G}{G} — Creature — Beast Mutant — 3/2 — rare
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
Whenever this creature evolves, put a +1/+1 counter on each other creature you control with a +1/+1 counter on it.

## Consuming Sinkhole
{3}{R} — Instant — common
Devoid (This card has no color.)
Choose one —
• Exile target land creature.
• Consuming Sinkhole deals 4 damage to target player or planeswalker.

## Hecteyes
{1}{B} — Creature — Ooze Horror — 1/1 — common
When this creature enters, each opponent discards a card.

## Blood Mist
{3}{R} — Enchantment — uncommon
At the beginning of combat on your turn, target creature you control gains double strike until end of turn.

## Ms. Bumbleflower
{1}{G}{W}{U} — Legendary Creature — Rabbit Citizen — 1/5 — mythic
Vigilance
Whenever you cast a spell, target opponent draws a card. Put a +1/+1 counter on target creature. It gains flying until end of turn. If this is the second time this ability has resolved this turn, you draw two cards.

## Chandra's Outrage
{2}{R}{R} — Instant — common
Chandra's Outrage deals 4 damage to target creature and 2 damage to that creature's controller.

## Kin-Tree Severance
{2/W}{2/B}{2/G} — Instant — uncommon
Exile target permanent with mana value 3 or greater.

## Caged Sun
{6} — Artifact — rare
As this artifact enters, choose a color.
Creatures you control of the chosen color get +1/+1.
Whenever a land's ability causes you to add one or more mana of the chosen color, add an additional one mana of that color.

## Bag End Banquet
{6} — Artifact — rare
When this artifact enters, create three Food tokens.
{T}: Add {C} for each Food you control.

## Mercadian Lift
{2} — Artifact — rare
{1}, {T}: Put a winch counter on this artifact.
{T}, Remove X winch counters from this artifact: You may put a creature card with mana value X from your hand onto the battlefield.

## Hope Estheim
{W}{U} — Legendary Creature — Human Wizard — 2/2 — rare
Lifelink
At the beginning of your end step, each opponent mills X cards, where X is the amount of life you gained this turn.

## Ambush
{3}{R} — Instant — common
Blocking creatures gain first strike until end of turn.

## Hazel's Brewmaster
{3}{B} — Creature — Squirrel Warlock — 3/4 — rare
Menace
Whenever this creature enters or attacks, exile up to one target card from a graveyard and create a Food token.
Foods you control have all activated abilities of all creature cards exiled with this creature.

## Mirror-Mad Phantasm
{3}{U}{U} — Creature — Spirit — 5/1 — mythic
Flying
{1}{U}: This creature's owner shuffles it into their library. If that player does, they reveal cards from the top of that library until a card named Mirror-Mad Phantasm is revealed. The player puts that card onto the battlefield and all other cards revealed this way into their graveyard.

## Pack Attack
{2}{R} — Instant — common
Attacking creatures get +X/+0 until end of turn, where X is the number of players being attacked.
Draw a card.

## Champion of the Path
{3}{R} — Creature — Elemental Sorcerer — 7/3 — rare
As an additional cost to cast this spell, behold an Elemental and exile it. (Exile an Elemental you control or an Elemental card from your hand.)
Whenever another Elemental you control enters, it deals damage equal to its power to each opponent.
When this creature leaves the battlefield, return the exiled card to its owner's hand.

## Orcish Vandal
{1}{R} — Creature — Orc Warrior — 1/1 — common
{T}, Sacrifice an artifact: This creature deals 2 damage to any target.

## Invert the Skies
{3}{G/U} — Instant — uncommon
Creatures your opponents control lose flying until end of turn if {G} was spent to cast this spell, and creatures you control gain flying until end of turn if {U} was spent to cast this spell. (Do both if {G}{U} was spent.)

## Kozilek's Translator
{4}{B} — Creature — Eldrazi Drone — 3/5 — common
Devoid (This card has no color.)
Pay 1 life: Add {C}. Activate only once each turn. ({C} represents colorless mana.)

## Tolarian Entrancer
{1}{U} — Creature — Human Wizard — 1/1 — rare
Whenever this creature becomes blocked by a creature, gain control of that creature at end of combat.

## Flowstone Infusion
{R} — Instant — common
Target creature gets +2/-2 until end of turn.

## Vision Quest
{X}{U}{R} — Sorcery — rare
Search your library and/or graveyard for an artifact creature card with mana value X or less and put it onto the battlefield with X additional +1/+1 counters on it. If X is 4 or greater, it gains haste until end of turn. If you search your library this way, shuffle.

## Squeaking Pie Grubfellows
{3}{B} — Creature — Goblin Shaman — 3/2 — common
Kinship — At the beginning of your upkeep, you may look at the top card of your library. If it shares a creature type with this creature, you may reveal it. If you do, each opponent discards a card.

## Deep-Sea Terror
{4}{U}{U} — Creature — Serpent — 6/6 — common
This creature can't attack unless there are seven or more cards in your graveyard.

## Adverse Conditions
{3}{U} — Instant — uncommon
Devoid (This card has no color.)
Tap up to two target creatures. Those creatures don't untap during their controller's next untap step. Create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."

## Wither and Bloom
{1}{B} — Instant — common
Target creature gets -3/-3 until end of turn.
{1}{B}, Exile this card from your graveyard: Put a +1/+1 counter on target creature you control. Activate only as a sorcery.

## Glimmerpoint Stag
{2}{W}{W} — Creature — Elk — 3/3 — uncommon
Vigilance
When this creature enters, exile another target permanent. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Agility
{1}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1 and has flanking. (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)

## Plasma Cascade
{2}{R} — Instant — common
Plasma Cascade deals 3 damage to any target. You may discard a card. If you do, draw a card.

## Strange Inversion
{2}{R} — Instant — Arcane — uncommon
Switch target creature's power and toughness until end of turn.
Splice onto Arcane {1}{R} (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Skaab Wrangler
{1}{U} — Creature — Human Wizard — 2/1 — uncommon
Tap three untapped creatures you control: Tap target creature.

## Hard-Hitting Question
{G} — Sorcery — uncommon
Target creature you control deals damage equal to its power to target creature or planeswalker you don't control.

## Shrine of Burning Rage
{2} — Artifact — uncommon
At the beginning of your upkeep and whenever you cast a red spell, put a charge counter on this artifact.
{3}, {T}, Sacrifice this artifact: It deals damage equal to the number of charge counters on it to any target.

## Unearth
{B} — Sorcery — common
Return target creature card with mana value 3 or less from your graveyard to the battlefield.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Sister Repentia
{3}{W}{B} — Creature — Human Warrior — 5/1 — rare
Martyrdom — When this creature dies, you gain 2 life and draw two cards.
Miracle {W}{B} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

## Consuming Aberration
{3}{U}{B} — Creature — Horror — */* — rare
Consuming Aberration's power and toughness are each equal to the number of cards in your opponents' graveyards.
Whenever you cast a spell, each opponent reveals cards from the top of their library until they reveal a land card, then puts those cards into their graveyard.

## Crush Dissent
{3}{U} — Instant — common
Counter target spell unless its controller pays {2}.
Amass Zombies 2. (Put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

## Ascend from Avernus
{X}{W}{W}{W} — Sorcery — rare
Return all creature and planeswalker cards with mana value X or less from your graveyard to the battlefield. Exile Ascend from Avernus.

## Frenzied Raider
{1}{R} — Creature — Demon Berserker — 2/2 — uncommon
Whenever you activate a boast ability, put a +1/+1 counter on this creature.

## Birthing Hulk
{6}{G} — Creature — Eldrazi Drone — 5/4 — uncommon
Devoid (This card has no color.)
When this creature enters, create two 1/1 colorless Eldrazi Scion creature tokens. They have "Sacrifice this token: Add {C}." ({C} represents colorless mana.)
{1}{C}: Regenerate this creature.

## Slate Street Ruffian
{2}{B} — Creature — Human Warrior — 2/2 — common
Whenever this creature becomes blocked, defending player discards a card.

## Gift of Strength
{1}{G} — Instant — common
Target creature gets +3/+3 and gains reach until end of turn.

## Guidelight Matrix
{2} — Artifact — common
When this artifact enters, draw a card.
{2}, {T}: Target Mount you control becomes saddled until end of turn. Activate only as a sorcery.
{2}, {T}: Target Vehicle you control becomes an artifact creature until end of turn.

## The Ever-Changing 'Dane
{W}{U}{B} — Legendary Creature — Shapeshifter — 3/3 — rare
{1}, Sacrifice another creature: The Ever-Changing 'Dane becomes a copy of the sacrificed creature, except it has this ability.

## Brightfield Glider
{W} — Creature — Possum Mount — 1/1 — common
Vigilance
Whenever this creature attacks while saddled, it gets +1/+2 and gains flying until end of turn.
Saddle 3 (Tap any number of other creatures you control with total power 3 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Stone of Erech
{1} — Legendary Artifact — uncommon
If a creature an opponent controls would die, exile it instead.
{2}, {T}, Sacrifice Stone of Erech: Exile target player's graveyard. Draw a card.

## Morophon, the Boundless
{7} — Legendary Creature — Shapeshifter — 6/6 — mythic
Changeling (This card is every creature type.)
As Morophon enters, choose a creature type.
Spells of the chosen type you cast cost {W}{U}{B}{R}{G} less to cast. This effect reduces only the amount of colored mana you pay.
Other creatures you control of the chosen type get +1/+1.

## Golgari Charm
{B}{G} — Instant — uncommon
Choose one —
• All creatures get -1/-1 until end of turn.
• Destroy target enchantment.
• Regenerate each creature you control.

## Beastcaller Savant
{1}{G} — Creature — Elf Shaman Ally — 1/1 — rare
Haste
{T}: Add one mana of any color. Spend this mana only to cast a creature spell.

## Zur the Enchanter
{1}{W}{U}{B} — Legendary Creature — Human Wizard — 1/4 — rare
Flying
Whenever Zur attacks, you may search your library for an enchantment card with mana value 3 or less, put it onto the battlefield, then shuffle.

## Kite Shield
{0} — Artifact — Equipment — uncommon
Equipped creature gets +0/+3.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Aggressive Mining
{3}{R} — Enchantment — rare
You can't play lands.
Sacrifice a land: Draw two cards. Activate only once each turn.

## Minion Missile
{1}{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature or discard a card.
Destroy target creature. Minion Missile deals 2 damage to that creature's controller.

## Embersmith
{1}{R} — Creature — Human Artificer — 2/1 — uncommon
Whenever you cast an artifact spell, you may pay {1}. If you do, this creature deals 1 damage to any target.

## Diregraf Colossus
{2}{B} — Creature — Zombie Giant — 2/2 — rare
This creature enters with a +1/+1 counter on it for each Zombie card in your graveyard.
Whenever you cast a Zombie spell, create a tapped 2/2 black Zombie creature token.

## Remembrance
{3}{W} — Enchantment — rare
Whenever a nontoken creature you control dies, you may search your library for a card with the same name as that creature, reveal it, put it into your hand, then shuffle.

## Jori En, Ruin Diver
{1}{U}{R} — Legendary Creature — Merfolk Wizard — 2/3 — rare
Whenever you cast your second spell each turn, draw a card.

## Cradle of Safety
{1}{U} — Enchantment — Aura — common
Flash
Enchant creature you control
When this Aura enters, enchanted creature gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)
Enchanted creature gets +1/+1.

## Vigor
{3}{G}{G}{G} — Creature — Elemental Incarnation — 6/6 — rare
Trample
If damage would be dealt to another creature you control, prevent that damage. Put a +1/+1 counter on that creature for each 1 damage prevented this way.
When Vigor is put into a graveyard from anywhere, shuffle it into its owner's library.

## Diabolic Vision
{U}{B} — Sorcery — uncommon
Look at the top five cards of your library. Put one of them into your hand and the rest on top of your library in any order.

## Phyrexian Vatmother
{2}{B}{B} — Creature — Phyrexian Horror — 4/5 — rare
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
At the beginning of your upkeep, you get a poison counter.

## Deathsprout
{1}{B}{B}{G} — Instant — uncommon
Destroy target creature. Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Norn's Decree
{2}{W} — Enchantment — rare
Whenever one or more creatures an opponent controls deal combat damage to you, that opponent gets a poison counter.
Whenever a player attacks, if one or more players being attacked are poisoned, the attacking player draws a card.

## Belbe's Armor
{3} — Artifact — uncommon
{X}, {T}: Target creature gets -X/+X until end of turn.

## Epistolary Librarian
{2}{W}{U} — Creature — Astartes Wizard — 3/4 — rare
Veil of Time — Whenever this creature attacks, you may cast a spell with mana value X or less from your hand without paying its mana cost, where X is the number of attacking creatures.

## Witch's Oven
{1} — Artifact — uncommon
{T}, Sacrifice a creature: Create a Food token. If the sacrificed creature's toughness was 4 or greater, create two Food tokens instead. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Void Rend
{W}{U}{B} — Instant — rare
This spell can't be countered.
Destroy target nonland permanent.

## Crushing Vines
{2}{G} — Instant — common
Choose one —
• Destroy target creature with flying.
• Destroy target artifact.

## Subterranean Schooner
{1}{U} — Artifact — Vehicle — 3/4 — rare
Whenever this Vehicle attacks, target creature that crewed it this turn explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on that creature, then put the card back or put it into your graveyard.)
Crew 1

## General's Kabuto
{4} — Artifact — Equipment — rare
Equipped creature has shroud. (It can't be the target of spells or abilities.)
Prevent all combat damage that would be dealt to equipped creature.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)
