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

## Oracle of Bones
{2}{R}{R} — Creature — Minotaur Shaman — 3/1 — rare
Haste
Tribute 2 (As this creature enters, an opponent of your choice may put two +1/+1 counters on it.)
When this creature enters, if tribute wasn't paid, you may cast an instant or sorcery spell from your hand without paying its mana cost.

## Cleansing Wildfire
{1}{R} — Sorcery — common
Destroy target land. Its controller may search their library for a basic land card, put it onto the battlefield tapped, then shuffle.
Draw a card.

## Undergrowth Scavenger
{3}{G} — Creature — Fungus Horror — 0/0 — common
This creature enters with a number of +1/+1 counters on it equal to the number of creature cards in all graveyards.

## Garrison Cat
{W} — Creature — Cat — 1/1 — common
When this creature dies, create a 1/1 white Human Soldier creature token.

## Avengers: Under Siege
{2}{B}{R} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Create two 2/1 black Villain creature tokens with menace.
II — This Saga deals 2 damage to each non-Villain creature and each opponent.
III — Create a Treasure token for each Villain you control.

## Devoted Caretaker
{W} — Creature — Human Cleric — 1/2 — rare
{W}, {T}: Target permanent you control gains protection from instant spells and from sorcery spells until end of turn.

## Gatekeeper Gargoyle
{6} — Artifact Creature — Gargoyle — 3/3 — uncommon
Flying
This creature enters with a +1/+1 counter on it for each Gate you control.

## Tomik, Wielder of Law
{1}{W}{B} — Legendary Creature — Human Advisor — 2/4 — mythic
Affinity for planeswalkers (This spell costs {1} less to cast for each planeswalker you control.)
Flying, vigilance
Whenever an opponent attacks with creatures, if two or more of those creatures are attacking you and/or planeswalkers you control, that opponent loses 3 life and you draw a card.

## Psychic Pickpocket
{4}{U} — Creature — Octopus Rogue — 3/2 — uncommon
When this creature enters, it connives. When it connives this way, return up to one target nonland permanent to its owner's hand. (To have a creature connive, draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

## Gorma, the Gullet
{1}{B}{G} — Legendary Creature — Pest Frog — 1/1 — mythic
Lifelink
Whenever another creature you control dies, put a +1/+1 counter on Gorma.
Nontoken creatures you control enter with an additional +1/+1 counter on them for each creature that died under your control this turn.

## Guardian Idol
{2} — Artifact — uncommon
This artifact enters tapped.
{T}: Add {C}.
{2}: This artifact becomes a 2/2 Golem artifact creature until end of turn.

## Sage of Shaila's Claim
{1}{G} — Creature — Elf Druid — 2/1 — common
When this creature enters, you get {E}{E}{E} (three energy counters).

## Candletrap
{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature has defender.
Prevent all combat damage that would be dealt by enchanted creature.
Coven — {2}{W}, Sacrifice this Aura: Exile enchanted creature. Activate only if you control three or more creatures with different powers.

## Spinning Darkness
{4}{B}{B} — Instant — common
You may exile the top three black cards of your graveyard rather than pay this spell's mana cost.
Spinning Darkness deals 3 damage to target nonblack creature. You gain 3 life.

## Cessation
{2}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack.
When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

## Wrenn and Seven
{3}{G}{G} — Legendary Planeswalker — Wrenn — mythic
+1: Reveal the top four cards of your library. Put all land cards revealed this way into your hand and the rest into your graveyard.
0: Put any number of land cards from your hand onto the battlefield tapped.
−3: Create a green Treefolk creature token with reach and "This token's power and toughness are each equal to the number of lands you control."
−8: Return all permanent cards from your graveyard to your hand. You get an emblem with "You have no maximum hand size."

## Guardian of the Forgotten
{3}{W} — Creature — Elephant Warrior — 4/4 — uncommon
Vigilance
Whenever a modified creature you control dies, manifest the top card of your library. (Equipment, Auras you control, and counters are modifications. To manifest a card, put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

## Ambush Paratrooper
{1}{W} — Creature — Human Soldier — 1/2 — common
Flash
Flying
{5}: Creatures you control get +1/+1 until end of turn.

## Aegis Automaton
{2} — Artifact Creature — Construct — 0/3 — common
{4}{W}: Return another target creature you control to its owner's hand.

## Delina, Wild Mage
{3}{R} — Legendary Creature — Elf Shaman — 3/2 — rare
Whenever Delina attacks, choose target creature you control, then roll a d20.
1—14 | Create a tapped and attacking token that's a copy of that creature, except it's not legendary and it has "At end of combat, exile this token."
15—20 | Create one of those tokens. You may roll again.

## Prophetic Ravings
{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature has haste and "{T}, Discard a card: Draw a card."

## Intimidation Bolt
{1}{R}{W} — Instant — uncommon
Intimidation Bolt deals 3 damage to target creature. Other creatures can't attack this turn.

## Evil Reawakened
{4}{B} — Sorcery — uncommon
Return target creature card from your graveyard to the battlefield with two additional +1/+1 counters on it.

## Death Cultist
{B} — Creature — Human Wizard — 1/1 — common
Sacrifice this creature: Target player loses 1 life and you gain 1 life.

## Invocation of Saint Traft
{1}{W}{U} — Enchantment — Aura — rare
Enchant creature
Enchanted creature has "Whenever this creature attacks, create a 4/4 white Angel creature token with flying that's tapped and attacking. Exile that token at end of combat."

## Noble Panther
{1}{G}{W} — Creature — Cat — 3/3 — rare
{1}: This creature gains first strike until end of turn.

## Chainweb Aracnir
{G} — Creature — Spider — 1/2 — uncommon
Reach
When this creature enters, it deals damage equal to its power to target creature with flying an opponent controls.
Escape—{3}{G}{G}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
This creature escapes with three +1/+1 counters on it.

## Glowstone Recluse
{2}{G} — Creature — Spider — 2/3 — uncommon
Mutate {3}{G} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Reach
Whenever this creature mutates, put two +1/+1 counters on it.

## Lurking Jackals
{B} — Enchantment — uncommon
When an opponent has 10 or less life, if this permanent is an enchantment, it becomes a 3/2 Jackal creature.

## Flamestick Courier
{2}{R} — Creature — Goblin — 2/1 — uncommon
You may choose not to untap this creature during your untap step.
{2}{R}, {T}: Target Goblin creature gets +2/+2 and has haste for as long as this creature remains tapped.

## Deadbridge Chant
{4}{B}{G} — Enchantment — mythic
When this enchantment enters, mill ten cards.
At the beginning of your upkeep, choose a card at random in your graveyard. If it's a creature card, put it onto the battlefield. Otherwise, put it into your hand.

## Storm the Seedcore
{2}{G}{G} — Sorcery — uncommon
Distribute four +1/+1 counters among up to four target creatures you control. Creatures you control gain vigilance and trample until end of turn.

## Laquatus's Creativity
{4}{U} — Sorcery — uncommon
Target player draws cards equal to the number of cards in their hand, then discards that many cards.

## Riveteers Charm
{B}{R}{G} — Instant — uncommon
Choose one —
• Target opponent sacrifices a creature or planeswalker they control with the greatest mana value among creatures and planeswalkers they control.
• Exile the top three cards of your library. Until your next end step, you may play those cards.
• Exile target player's graveyard.

## Cao Ren, Wei Commander
{2}{B}{B} — Legendary Creature — Human Soldier Warrior — 3/3 — rare
Horsemanship (This creature can't be blocked except by creatures with horsemanship.)
When Cao Ren enters, you lose 3 life.

## Murmuration
{4}{W} — Enchantment — rare
Birds you control get +1/+1 and have vigilance.
At the beginning of your end step, for each spell you've cast this turn, create a 1/2 blue Bird creature token with flying named Storm Crow.

## Vigorspore Wurm
{5}{G} — Creature — Wurm — 6/4 — common
Undergrowth — When this creature enters, target creature gains vigilance and gets +X/+X until end of turn, where X is the number of creature cards in your graveyard.
This creature can't be blocked by more than one creature.

## Banishment Decree
{3}{W}{W} — Instant — common
Put target artifact, creature, or enchantment on top of its owner's library.

## Magic Damper
{U} — Instant — common
Target creature you control gets +1/+1 and gains hexproof until end of turn. Untap it.

## Spellbook Vendor
{1}{W} — Creature — Human Peasant — 2/2 — rare
Vigilance
At the beginning of combat on your turn, you may pay {1}. When you do, create a Sorcerer Role token attached to target creature you control. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1 and has "Whenever this creature attacks, scry 1.")

## Daxos, Blessed by the Sun
{W}{W} — Legendary Enchantment Creature — Demigod — 2/* — uncommon
Daxos's toughness is equal to your devotion to white. (Each {W} in the mana costs of permanents you control counts toward your devotion to white.)
Whenever another creature you control enters or dies, you gain 1 life.

## Annihilating Fire
{1}{R}{R} — Instant — common
Annihilating Fire deals 3 damage to any target. If a creature dealt damage this way would die this turn, exile it instead.

## Lakeshore Apothecary
{1}{U} — Creature — Human Cleric — 1/2 — common
Vigilance
Whenever you draw your second card each turn, put a +1/+1 counter on this creature.

## Reef Worm
{3}{U} — Creature — Worm — 0/1 — uncommon
When this creature dies, create a 3/3 blue Fish creature token with "When this token dies, create a 6/6 blue Whale creature token with 'When this token dies, create a 9/9 blue Kraken creature token.'"

## Diplomacy of the Wastes
{2}{B} — Sorcery — uncommon
Target opponent reveals their hand. You choose a nonland card from it. That player discards that card. If you control a Warrior, that player loses 2 life.

## Skemfar Elderhall
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {G}.
{2}{B}{B}{G}, {T}, Sacrifice this land: Up to one target creature you don't control gets -2/-2 until end of turn. Create two 1/1 green Elf Warrior creature tokens. Activate only as a sorcery.

## Uninvited Geist // Unimpeded Trespasser
{2}{U} — Creature — Spirit // Creature — Spirit — 2/2 — uncommon
Skulk (This creature can't be blocked by creatures with greater power.)
When this creature deals combat damage to a player, transform it. // This creature can't be blocked.

## Krovikan Whispers
{3}{U} — Enchantment — Aura — uncommon
Enchant creature
Cumulative upkeep {U} or {B} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
You control enchanted creature.
When this Aura is put into a graveyard from the battlefield, you lose 2 life for each age counter on it.

## Riddles in the Dark
{2}{U} — Instant — rare
Look at the top four cards of your library and separate them into a face-down pile and a face-up pile. An opponent chooses one of the piles. Put that pile into your hand and the other into your graveyard.

## The First Iroan Games
{2}{G} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I — Create a 1/1 white Human Soldier creature token.
II — Put three +1/+1 counters on target creature you control.
III — If you control a creature with power 4 or greater, draw two cards.
IV — Create a Gold token. (It's an artifact with "Sacrifice this token: Add one mana of any color.")

## Soliton
{5} — Artifact Creature — Construct — 3/4 — common
{U}: Untap this creature.

## Ad Nauseam
{3}{B}{B} — Instant — rare
Reveal the top card of your library and put that card into your hand. You lose life equal to its mana value. You may repeat this process any number of times.

## Rowan Kenrith
{4}{R}{R} — Legendary Planeswalker — Rowan — mythic
+2: During target player's next turn, each creature that player controls attacks if able.
−2: Rowan Kenrith deals 3 damage to each tapped creature target player controls.
−8: Target player gets an emblem with "Whenever you activate an ability that isn't a mana ability, copy it. You may choose new targets for the copy."
Partner with Will Kenrith
Rowan Kenrith can be your commander.

## Plundering Pirate
{2}{R} — Creature — Orc Pirate — 3/2 — common
When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Wavecrash Triton
{2}{U} — Creature — Merfolk Wizard — 1/4 — common
Heroic — Whenever you cast a spell that targets this creature, tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.

## Flame-Blessed Bolt
{R} — Instant — common
Flame-Blessed Bolt deals 2 damage to target creature or planeswalker. If that creature or planeswalker would die this turn, exile it instead.

## Scrib Nibblers
{2}{B} — Creature — Rat — 1/1 — uncommon
{T}: Exile the top card of target player's library. If it's a land card, you gain 1 life.
Landfall — Whenever a land you control enters, you may untap this creature.

## Valley Rally
{2}{R} — Instant — uncommon
Gift a Food (You may promise an opponent a gift as you cast this spell. If you do, they create a Food token before its other effects. It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Creatures you control get +2/+0 until end of turn. If the gift was promised, target creature you control gains first strike until end of turn.

## Urborg Emissary
{2}{B} — Creature — Human Wizard — 3/1 — uncommon
Kicker {1}{U} (You may pay an additional {1}{U} as you cast this spell.)
When this creature enters, if it was kicked, return target permanent to its owner's hand.

## Dreadwaters
{3}{U} — Sorcery — common
Target player mills X cards, where X is the number of lands you control.

## Dramatic Reversal
{1}{U} — Instant — common
Untap all nonland permanents you control.

## Elemental Masterpiece
{5}{U}{R} — Sorcery — common
Create two 4/4 blue and red Elemental creature tokens.
{U/R}{U/R}, Discard this card: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Second Harvest
{2}{G}{G} — Instant — rare
For each token you control, create a token that's a copy of that permanent.

## Lovisa Coldeyes
{3}{R}{R} — Legendary Creature — Human — 3/3 — mythic
Each creature that's a Barbarian, a Warrior, or a Berserker gets +2/+2 and has haste.

## Bard's Bow
{2}{G} — Artifact — Equipment — common
Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
Equipped creature gets +2/+2, has reach, and is a Bard in addition to its other types.
Perseus's Bow — Equip {6} ({6}: Attach to target creature you control. Equip only as a sorcery.)

## Hungry Lynx
{1}{G} — Creature — Cat — 2/2 — rare
Cats you control have protection from Rats. (They can't be blocked, targeted, or dealt damage by Rats.)
At the beginning of your end step, target opponent creates a 1/1 black Rat creature token with deathtouch.
Whenever a Rat dies, put a +1/+1 counter on each Cat you control.

## Tithe Taker
{1}{W} — Creature — Human Soldier — 2/1 — rare
During your turn, spells your opponents cast cost {1} more to cast and abilities your opponents activate cost {1} more to activate unless they're mana abilities.
Afterlife 1 (When this creature dies, create a 1/1 white and black Spirit creature token with flying.)

## Elven Palisade
{G} — Enchantment — uncommon
Sacrifice a Forest: Target attacking creature gets -3/-0 until end of turn.

## March of Burgeoning Life
{X}{G} — Instant — rare
As an additional cost to cast this spell, you may exile any number of green cards from your hand. This spell costs {2} less to cast for each card exiled this way.
Choose target creature with mana value less than X. Search your library for a creature card with the same name as that creature, put it onto the battlefield tapped, then shuffle.

## The Naked Time
{1}{R} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Search your library for a basic Mountain card, put it onto the battlefield tapped, then shuffle.
II — Whenever a creature you control enters this turn, put a +1/+1 counter on it and it gains haste until end of turn.
III — Sacrifice a land.

## Gideon's Triumph
{1}{W} — Instant — uncommon
Target opponent sacrifices a creature of their choice that attacked or blocked this turn. If you control a Gideon planeswalker, that player sacrifices two of those creatures of their choice instead.

## Noyan Dar, Roil Shaper
{3}{W}{U} — Legendary Creature — Merfolk Ally — 4/4 — rare
Whenever you cast an instant or sorcery spell, you may put three +1/+1 counters on target land you control. If you do, that land becomes a 0/0 Elemental creature with haste that's still a land.

## Magnus the Red
{3}{U}{R} — Legendary Creature — Demon Primarch — 4/5 — rare
Flying
Unearthly Power — Instant and sorcery spells you cast cost {1} less to cast for each creature token you control.
Blade of Magnus — Whenever Magnus the Red deals combat damage to a player, create a 3/3 red Spawn creature token.

## Memory Drain
{2}{U}{U} — Instant — common
Counter target spell. Scry 2.

## Bifur, Melodic Rider
{4}{R/W}{R/W} — Legendary Creature — Dwarf Bard — 4/5 — uncommon
Storied (If you control three or more artifacts, legendaries, and/or Sagas, you have an enduring story for the rest of the game.)
Whenever Bifur enters or attacks, put a +1/+1 counter on target creature.
As long as you have an enduring story, if a triggered ability of a Dwarf you control triggers, that ability triggers an additional time.

## Incinerator of the Guilty
{4}{R}{R} — Creature — Dragon — 6/6 — mythic
Flying, trample
Whenever this creature deals combat damage to a player, you may collect evidence X. When you do, this creature deals X damage to each creature and planeswalker that player controls. (To collect evidence X, exile cards with total mana value X or greater from your graveyard.)

## Be'lakor, the Dark Master
{3}{U}{B}{R} — Legendary Creature — Demon Noble — 6/5 — mythic
Flying
Prince of Chaos — When Be'lakor enters, you draw X cards and you lose X life, where X is the number of Demons you control.
Lord of Torment — Whenever another Demon you control enters, it deals damage equal to its power to any target.

## Baloth Prime
{3}{G} — Creature — Beast — 10/10 — rare
This creature enters tapped with six stun counters on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Whenever you sacrifice a land, create a tapped 4/4 green Beast creature token and untap this creature.
{4}, Sacrifice a land: You gain 2 life.

## Mystic Melting
{3}{G} — Instant — uncommon
Destroy target artifact or enchantment.
Draw a card at the beginning of the next turn's upkeep.

## Collective Defiance
{1}{R}{R} — Sorcery — rare
Escalate {1} (Pay this cost for each mode chosen beyond the first.)
Choose one or more —
• Target player discards all the cards in their hand, then draws that many cards.
• Collective Defiance deals 4 damage to target creature.
• Collective Defiance deals 3 damage to target opponent or planeswalker.

## Funeral Rites
{2}{B} — Sorcery — common
You draw two cards, lose 2 life, then mill two cards.

## Carrion
{1}{B}{B} — Instant — rare
As an additional cost to cast this spell, sacrifice a creature.
Create X 0/1 black Insect creature tokens, where X is the sacrificed creature's power.

## Reshape the Earth
{6}{G}{G}{G} — Sorcery — mythic
Search your library for up to ten land cards, put them onto the battlefield tapped, then shuffle.

## Muse Seeker
{1}{U} — Creature — Elf Wizard — 1/2 — uncommon
Opus — Whenever you cast an instant or sorcery spell, draw a card. Then discard a card unless five or more mana was spent to cast that spell.

## Horrific Assault
{G} — Sorcery — common
Target creature you control deals damage equal to its power to target creature or planeswalker you don't control. If you control an Eldrazi, you gain 3 life.

## Surreal Memoir
{3}{R} — Sorcery — uncommon
Return an instant card at random from your graveyard to your hand.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Tribal Golem
{6} — Artifact Creature — Golem — 4/4 — rare
This creature has trample as long as you control a Beast, haste as long as you control a Goblin, first strike as long as you control a Soldier, flying as long as you control a Wizard, and "{B}: Regenerate this creature" as long as you control a Zombie.

## Talruum Piper
{4}{R} — Creature — Minotaur — 3/3 — uncommon
All creatures with flying able to block this creature do so.

## Phantasmal Form
{2}{U} — Instant — common
Until end of turn, up to two target creatures each have base power and toughness 3/3, gain flying, and become blue Illusions in addition to their other colors and types.
Draw a card.

## Bilbo's Burglaring
{4}{U}{U} — Sorcery — rare
For each opponent, gain control of up to one target artifact that player controls.

## Battle Mammoth
{3}{G}{G} — Creature — Elephant — 6/5 — mythic
Trample
Whenever a permanent you control becomes the target of a spell or ability an opponent controls, you may draw a card.
Foretell {2}{G}{G} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Skullport Merchant
{2}{B} — Creature — Dwarf Citizen — 1/4 — uncommon
When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
{1}{B}, Sacrifice another creature or a Treasure: Draw a card.

## Archway Angel
{5}{W} — Creature — Angel — 3/4 — uncommon
Flying
When this creature enters, you gain 2 life for each Gate you control.

## Storyteller Pixie
{3}{U} — Creature — Faerie Wizard — 3/3 — uncommon
Flying
Whenever you cast an Adventure spell, draw a card.

## Ticket Tortoise
{2} — Artifact Creature — Turtle — 3/1 — common
Defender
When this creature enters, if an opponent controls more lands than you, you create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Mage Hunter
{3}{B} — Creature — Horror — 3/4 — uncommon
Whenever an opponent casts or copies an instant or sorcery spell, they lose 1 life.

## Channel the Suns
{3}{G} — Sorcery — uncommon
Add {W}{U}{B}{R}{G}.

## Armored Skaab
{2}{U} — Creature — Zombie Warrior — 1/4 — common
When this creature enters, mill four cards.

## Heartless Summoning
{1}{B} — Enchantment — rare
Creature spells you cast cost {2} less to cast.
Creatures you control get -1/-1.

## Jetmir, Nexus of Revels
{1}{R}{G}{W} — Legendary Creature — Cat Demon — 5/4 — mythic
Creatures you control get +1/+0 and have vigilance as long as you control three or more creatures.
Creatures you control also get +1/+0 and have trample as long as you control six or more creatures.
Creatures you control also get +1/+0 and have double strike as long as you control nine or more creatures.

## Arc Lightning
{2}{R} — Sorcery — uncommon
Arc Lightning deals 3 damage divided as you choose among one, two, or three targets.

## Intellect Devourer
{3}{B} — Creature — Horror — 2/4 — rare
Devour Intellect — When this creature enters, each opponent exiles a card from their hand until this creature leaves the battlefield.
Body Thief — You may play lands and cast spells from among cards exiled with this creature. If you cast a spell this way, you may spend mana as though it were mana of any color to cast it.

## Not Dead After All
{B} — Instant — common
Until end of turn, target creature you control gains "When this creature dies, return it to the battlefield tapped under its owner's control, then create a Wicked Role token attached to it." (Enchanted creature gets +1/+1. When this token is put into a graveyard, each opponent loses 1 life.)

## Sand Golem
{5} — Artifact Creature — Golem — 3/3 — uncommon
When a spell or ability an opponent controls causes you to discard this card, return this card from your graveyard to the battlefield with a +1/+1 counter on it at the beginning of the next end step.

## Krosan Archer
{3}{G} — Creature — Centaur Archer — 2/3 — common
Reach (This creature can block creatures with flying.)
{G}, Discard a card: This creature gets +0/+2 until end of turn.

## Daredevil Dragster
{3} — Artifact — Vehicle — 4/4 — uncommon
At end of combat, if this Vehicle attacked or blocked this combat, put a velocity counter on it. Then if it has two or more velocity counters on it, sacrifice it and draw two cards.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Mirran Banesplitter
{R} — Artifact — Equipment — common
Flash
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +2/+0.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Light from Within
{2}{W}{W} — Enchantment — rare
Chroma — Each creature you control gets +1/+1 for each white mana symbol in its mana cost.

## Dwarven Patrol
{2}{R} — Creature — Dwarf — 4/2 — uncommon
This creature doesn't untap during your untap step.
Whenever you cast a nonred spell, untap this creature.

## Voracious Cobra
{2}{R}{G} — Creature — Snake — 2/2 — uncommon
First strike
Whenever this creature deals combat damage to a creature, destroy that creature.

## Nobody
{1}{U/R}{U/R} — Artifact Creature — Human Hero — 3/2 — common
When this creature enters, return up to one other target artifact you control to its owner's hand. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Invasion of Dominaria // Serra Faithkeeper
{2}{W} — Battle — Siege // Creature — Angel — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, you gain 4 life and draw a card. // Flying, vigilance

## Appetite for the Unnatural
{2}{G} — Instant — common
Destroy target artifact or enchantment. You gain 2 life.

## Falkenrath Marauders
{3}{R}{R} — Creature — Vampire Warrior — 2/2 — rare
Flying
Haste (This creature can attack and {T} as soon as it comes under your control.)
Whenever this creature deals combat damage to a player, put two +1/+1 counters on it.

## Guidelight Synergist
{3}{W} — Artifact Creature — Robot Artificer — 0/4 — uncommon
Flying
This creature gets +1/+0 for each artifact you control.

## Spellweaver Duo
{6}{U} — Creature — Human Wizard — 4/4 — common
Assist (Another player can pay up to {6} of this spell's cost.)
When this creature enters, you may return target tapped creature to its owner's hand.

## Weatherseed Treefolk
{2}{G}{G}{G} — Creature — Treefolk — 5/3 — rare
Trample
When this creature dies, return it to its owner's hand.

## Path to the Festival
{2}{G} — Sorcery — common
Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle. Then if there are three or more basic land types among lands you control, scry 1. (Look at the top card of your library. You may put that card on the bottom.)
Flashback {4}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Honeymoon Hearse
{2}{R} — Artifact — Vehicle — 5/5 — uncommon
Trample
Tap two untapped creatures you control: This Vehicle becomes an artifact creature until end of turn.

## Goblin Taskmaster
{R} — Creature — Goblin — 1/1 — common
{1}{R}: Target Goblin creature gets +1/+0 until end of turn.
Morph {R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Brigid's Command
{1}{G}{W} — Kindred Sorcery — Kithkin — rare
Choose two —
• Create a token that's a copy of target Kithkin you control.
• Target player creates a 1/1 green and white Kithkin creature token.
• Target creature you control gets +3/+3 until end of turn.
• Target creature you control fights target creature an opponent controls.

## Merrow Wavebreakers
{4}{U} — Creature — Merfolk Soldier — 3/3 — common
{1}{U}, {Q}: This creature gains flying until end of turn. ({Q} is the untap symbol.)

## Heat Ray
{X}{R} — Instant — common
Heat Ray deals X damage to target creature.

## Etchings of the Chosen
{1}{W}{B} — Enchantment — uncommon
As this enchantment enters, choose a creature type.
Creatures you control of the chosen type get +1/+1.
{1}, Sacrifice a creature of the chosen type: Target creature you control gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Singe-Mind Ogre
{2}{B}{R} — Creature — Ogre Mutant — 3/2 — common
When this creature enters, target player reveals a card at random from their hand, then loses life equal to that card's mana value.

## Nighthowler
{1}{B}{B} — Enchantment Creature — Horror — 0/0 — rare
Bestow {2}{B}{B} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
This creature and enchanted creature each get +X/+X, where X is the number of creature cards in all graveyards.

## Spellweaver Volute
{3}{U}{U} — Enchantment — Aura — rare
Enchant instant card in a graveyard
Whenever you cast a sorcery spell, copy the enchanted instant card. You may cast the copy without paying its mana cost. If you do, exile the enchanted card and attach this Aura to another instant card in a graveyard.

## Grim Wanderer
{1}{B} — Creature — Goblin Warlock — 5/3 — uncommon
Flash
Tragic Backstory — Cast this spell only if a creature died this turn.

## Ashling, the Limitless
{2}{R} — Legendary Creature — Elemental Sorcerer — 2/3 — mythic
Elemental permanent spells you cast from your hand gain evoke {4} as you cast them. (If you cast a spell for its evoke cost, it's sacrificed when it enters.)
Whenever you sacrifice a nontoken Elemental, create a token that's a copy of it. The token gains haste until end of turn. At the beginning of your next end step, sacrifice it unless you pay {W}{U}{B}{R}{G}.

## Crowd of True Believers
{W} — Creature — Human Citizen — 1/2 — common
{T}: Target creature you control that's attacking alone gets +1/+0 until end of turn. You gain 1 life.

## Rescue Retriever
{3}{W}{W} — Creature — Dog Soldier — 3/3 — rare
Flash
When this creature enters, put a +1/+1 counter on each other Soldier you control.
Prevent all damage that would be dealt to other attacking Soldiers you control.

## Firebending Lesson
{R} — Instant — Lesson — common
Kicker {4} (You may pay an additional {4} as you cast this spell.)
Firebending Lesson deals 2 damage to target creature. If this spell was kicked, it deals 5 damage to that creature instead.

## Gurgling Anointer
{2}{B} — Creature — Phyrexian Horror — 1/3 — uncommon
Flying
Whenever you draw your second card each turn, put a +1/+1 counter on this creature.
When this creature dies, return another target creature card with mana value less than or equal to this creature's power from your graveyard to the battlefield.

## Dandân
{U}{U} — Creature — Fish — 4/1 — special
This creature can't attack unless defending player controls an Island.
When you control no Islands, sacrifice this creature.

## Welkin Hawk
{1}{W} — Creature — Bird — 1/1 — common
Flying
When this creature dies, you may search your library for a card named Welkin Hawk, reveal that card, put it into your hand, then shuffle.

## Hunting Velociraptor
{2}{R} — Creature — Dinosaur — 3/2 — rare
First strike
Dinosaur spells you cast have prowl {2}{R}. (You may cast a spell for its prowl cost if you dealt combat damage to a player this turn with a creature with any of its creature types.)

## Moopsy
{G} — Creature — Beast — 1/1 — common
Deathtouch
{2}: This creature gains reach until end of turn.

## Otarian Juggernaut
{4} — Artifact Creature — Juggernaut — 2/3 — rare
This creature can't be blocked by Walls.
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +3/+0 and attacks each combat if able.

## Captain America's Motorcycle
{1}{R} — Artifact — Vehicle — 3/1 — common
Flash
When this Vehicle enters, target creature or Vehicle gets +2/+0 until end of turn.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Nexus of Fate
{5}{U}{U} — Instant — mythic
Take an extra turn after this one.
If Nexus of Fate would be put into a graveyard from anywhere, reveal Nexus of Fate and shuffle it into its owner's library instead.

## Rings of Brighthearth
{3} — Artifact — rare
Whenever you activate an ability, if it isn't a mana ability, you may pay {2}. If you do, copy that ability. You may choose new targets for the copy.

## Workshop Assistant
{3} — Artifact Creature — Construct — 1/2 — common
When this creature dies, return another target artifact card from your graveyard to your hand.

## Soulless Revival
{1}{B} — Instant — Arcane — common
Return target creature card from your graveyard to your hand.
Splice onto Arcane {1}{B} (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Excavating Anurid
{4}{G} — Creature — Frog Beast — 4/4 — common
When this creature enters, you may sacrifice a land. If you do, draw a card.
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1 and has vigilance.

## Unforge
{2}{R} — Instant — common
Destroy target Equipment. If that Equipment was attached to a creature, Unforge deals 2 damage to that creature.

## Trusted Forcemage
{2}{G} — Creature — Human Shaman — 2/2 — common
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as this creature is paired with another creature, each of those creatures gets +1/+1.

## Biomantic Mastery
{4}{G/U}{G/U}{G/U} — Sorcery — rare
Draw a card for each creature target player controls, then draw a card for each creature another target player controls.

## Fear of Exposure
{2}{G} — Enchantment Creature — Nightmare — 5/4 — uncommon
As an additional cost to cast this spell, tap two untapped creatures and/or lands you control.
Trample

## Great Hall of Starnheim
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {B}.
{W}{W}{B}, {T}, Sacrifice this land and a creature you control: Create a 4/4 white Angel Warrior creature token with flying and vigilance. Activate only as a sorcery.

## Exhumer Thrull
{5}{B} — Creature — Thrull — 3/3 — uncommon
Haunt (When this creature dies, exile it haunting target creature.)
When this creature enters or the creature it haunts dies, return target creature card from your graveyard to your hand.

## Lightstall Inquisitor
{W} — Creature — Angel Wizard — 2/1 — rare
Vigilance
When this creature enters, each opponent exiles a card from their hand and may play that card for as long as it remains exiled. Each spell cast this way costs {1} more to cast. Each land played this way enters tapped.

## Tend the Pests
{B}{G} — Instant — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Create X 1/1 black and green Pest creature tokens with "When this token dies, you gain 1 life," where X is the sacrificed creature's power.

## Elusive Otter // Grove's Bounty
{U} // {X}{G} — Creature — Otter // Sorcery — Adventure — 1/1 — rare
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Creatures with power less than this creature's power can't block it. // Distribute X +1/+1 counters among any number of target creatures you control. (Then exile this card. You may cast the creature later from exile.)

## Dreamtide Whale
{2}{U} — Creature — Whale — 7/5 — rare
Vanishing 2 (This creature enters with two time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
Whenever a player casts their second spell each turn, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Reed Richards, Smartest Man
{5}{U} — Legendary Creature — Human Scientist Hero — 2/4 — rare
Reach
You have no maximum hand size.
The first time you would draw a card each turn except the first card you draw during each of your draw steps, you draw four cards instead.

## Prophetic Bolt
{3}{U}{R} — Instant — uncommon
Prophetic Bolt deals 4 damage to any target. Look at the top four cards of your library. Put one of those cards into your hand and the rest on the bottom of your library in any order.

## Lost Monarch of Ifnir
{3}{B} — Creature — Zombie Noble — 4/4 — rare
Afflict 3 (Whenever this creature becomes blocked, defending player loses 3 life.)
Other Zombies you control have afflict 3.
At the beginning of your second main phase, if a player was dealt combat damage by a Zombie this turn, mill three cards, then you may return a creature card from your graveyard to your hand.

## Rivaz of the Claw
{1}{B}{R} — Legendary Creature — Lizard Warlock — 3/3 — rare
Menace
{T}: Add two mana in any combination of colors. Spend this mana only to cast Dragon creature spells.
Once during each of your turns, you may cast a Dragon creature spell from your graveyard.
Whenever you cast a Dragon creature spell from your graveyard, it gains "When this creature dies, exile it."

## Isildur's Fateful Strike
{2}{B}{B} — Legendary Instant — rare
(You may cast a legendary instant only if you control a legendary creature or planeswalker.)
Destroy target creature. If its controller has more than four cards in hand, they exile cards from their hand equal to the difference.

## Scroll of Isildur
{2}{U} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Gain control of up to one target artifact for as long as you control this Saga. The Ring tempts you.
II — Tap up to two target creatures. Put a stun counter on each of them.
III — Draw a card for each tapped creature target opponent controls.

## Jelenn Sphinx
{3}{W}{U} — Creature — Sphinx — 1/5 — uncommon
Flying, vigilance
Whenever this creature attacks, other attacking creatures get +1/+1 until end of turn.

## Cracked Earth Technique
{4}{G} — Sorcery — Lesson — uncommon
Earthbend 3, then earthbend 3. You gain 3 life. (To earthbend 3, target land you control becomes a 0/0 creature with haste that's still a land. Put three +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

## Grave Robbers
{1}{B}{B} — Creature — Human Rogue — 1/1 — rare
{B}, {T}: Exile target artifact card from a graveyard. You gain 2 life.

## Bespoke Battlegarb
{1}{R} — Artifact — Equipment — common
Equipped creature gets +2/+0.
Celebration — At the beginning of combat on your turn, if two or more nonland permanents entered the battlefield under your control this turn, attach this Equipment to up to one target creature you control.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Decree of Annihilation
{8}{R}{R} — Sorcery — rare
Exile all artifacts, creatures, and lands from the battlefield, all cards from all graveyards, and all cards from all hands.
Cycling {5}{R}{R} ({5}{R}{R}, Discard this card: Draw a card.)
When you cycle this card, destroy all lands.

## Aven Gagglemaster
{3}{W}{W} — Creature — Bird Warrior — 4/3 — uncommon
Flying
When this creature enters, you gain 2 life for each creature you control with flying.

## Retrofitted Transmogrant
{B} — Artifact Creature — Zombie — 1/1 — common
{3}{B}: Return this card from your graveyard to the battlefield tapped with two +1/+1 counters on it.

## Root Snare
{1}{G} — Instant — common
Prevent all combat damage that would be dealt this turn.

## Search the Premises
{3}{W} — Enchantment — rare
Whenever a creature attacks you or a planeswalker you control, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Knacksaw Clique
{3}{U} — Creature — Faerie Rogue — 1/4 — rare
Flying
{1}{U}, {Q}: Target opponent exiles the top card of their library. Until end of turn, you may play that card. ({Q} is the untap symbol.)

## Fangs of Kalonia
{1}{G} — Sorcery — uncommon
Put a +1/+1 counter on target creature you control, then double the number of +1/+1 counters on each creature that had a +1/+1 counter put on it this way.
Overload {4}{G}{G} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Gaea's Gift
{1}{G} — Instant — common
Put a +1/+1 counter on target creature you control. It gains reach, trample, hexproof, and indestructible until end of turn. (It can't be the target of spells or abilities your opponents control. Damage and effects that say "destroy" don't destroy it.)

## Scourge of the Undercity
{1}{B} — Creature — Gorgon Vampire — 2/1 — common
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
When this creature enters, another target creature you control gains lifelink until end of turn.

## Cinder Pyromancer
{2}{R} — Creature — Elemental Shaman — 0/1 — common
{T}: This creature deals 1 damage to target player or planeswalker.
Whenever you cast a red spell, you may untap this creature.

## Uncanny Speed
{1}{R} — Instant — common
Target creature gets +3/+0 and gains haste until end of turn.

## Sigil Captain
{1}{G}{W}{W} — Creature — Rhino Soldier — 3/3 — uncommon
Whenever a creature you control enters, if that creature is 1/1, put two +1/+1 counters on it.

## Body of Knowledge
{3}{U}{U} — Creature — Avatar — */* — rare
Body of Knowledge's power and toughness are each equal to the number of cards in your hand.
You have no maximum hand size.
Whenever this creature is dealt damage, draw that many cards.

## Grove of the Guardian
(no cost) — Land — rare
{T}: Add {C}.
{3}{G}{W}, {T}, Tap two untapped creatures you control, Sacrifice this land: Create an 8/8 green and white Elemental creature token with vigilance.

## Radiant Lotus
{6} — Artifact — mythic
{T}, Sacrifice one or more artifacts: Choose a color. Target player adds three mana of the chosen color for each artifact sacrificed this way. (Activate only as an instant.)

## Hesitation
{1}{U} — Enchantment — uncommon
When a player casts a spell, sacrifice this enchantment and counter that spell.

## Fiery Mantle
{1}{R} — Enchantment — Aura — common
Enchant creature
{R}: Enchanted creature gets +1/+0 until end of turn.
When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

## Jhessian Infiltrator
{G}{U} — Creature — Human Rogue — 2/2 — uncommon
This creature can't be blocked.

## Benevolent River Spirit
{U}{U} — Creature — Spirit — 4/5 — uncommon
As an additional cost to cast this spell, waterbend {5}. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)
Flying, ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
When this creature enters, scry 2.

## Invasion of Fiora // Marchesa, Resolute Monarch
{4}{B}{B} — Battle — Siege // Legendary Creature — Human Noble — rare
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, choose one or both —
• Destroy all legendary creatures.
• Destroy all nonlegendary creatures. // Menace, deathtouch
Whenever Marchesa attacks, remove all counters from up to one target permanent.
At the beginning of your upkeep, if you haven't been dealt combat damage since your last turn, you draw a card and you lose 1 life.

## Inspire Awe
{3}{G} — Instant — common
Prevent all combat damage that would be dealt this turn except combat damage that would be dealt by enchanted creatures and enchantment creatures. Scry 2.

## Holy Strength
{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+2.

## Trusty Retriever
{3}{W} — Creature — Dog — 2/3 — common
When this creature enters, choose one —
• Put a +1/+1 counter on this creature.
• Return target artifact or enchantment card from your graveyard to your hand.

## Patron of the Valiant
{3}{W}{W} — Creature — Angel — 4/4 — uncommon
Flying
When this creature enters, put a +1/+1 counter on each creature you control with a +1/+1 counter on it.

## Black Sun's Twilight
{X}{B} — Instant — rare
Up to one target creature gets -X/-X until end of turn. If X is 5 or more, return a creature card with mana value X or less from your graveyard to the battlefield tapped.

## Dread Return
{2}{B}{B} — Sorcery — common
Return target creature card from your graveyard to the battlefield.
Flashback—Sacrifice three creatures. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Fast // Furious
{2}{R} // {3}{R}{R} — Instant // Sorcery — uncommon
Discard a card, then draw two cards. // Furious deals 3 damage to each creature without flying.

## Hulking Ogre
{2}{R} — Creature — Ogre — 3/3 — uncommon
This creature can't block.

## Trollbred Guardian
{4}{G} — Creature — Troll Frog Warrior — 5/5 — uncommon
{2}{G}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)
Each creature you control with a +1/+1 counter on it has trample.

## Hungering Hydra
{X}{G} — Creature — Hydra — 0/0 — rare
This creature enters with X +1/+1 counters on it.
This creature can't be blocked by more than one creature.
Whenever this creature is dealt damage, put that many +1/+1 counters on it. (It must survive the damage to get the counters.)

## Fog Bank
{1}{U} — Creature — Wall — 0/2 — uncommon
Defender (This creature can't attack.)
Flying
Prevent all combat damage that would be dealt to and dealt by this creature.

## Titanic Growth
{1}{G} — Instant — common
Target creature gets +4/+4 until end of turn.

## Bleeding Edge
{1}{B}{B} — Sorcery — uncommon
Up to one target creature gets -2/-2 until end of turn. Amass Zombies 2. (Put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

## War Flare
{2}{R}{W} — Instant — common
Creatures you control get +2/+1 until end of turn. Untap those creatures.

## Eclipsed Boggart
{B/R}{B/R}{B/R} — Creature — Goblin Scout — 2/3 — uncommon
When this creature enters, look at the top four cards of your library. You may reveal a Goblin, Swamp, or Mountain card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Airbender Ascension
{1}{W} — Enchantment — rare
When this enchantment enters, airbend up to one target creature.
Whenever a creature you control enters, put a quest counter on this enchantment.
At the beginning of your end step, if this enchantment has four or more quest counters on it, exile up to one target creature you control, then return it to the battlefield under its owner's control.

## Helionaut
{2}{W} — Creature — Human Soldier — 1/2 — common
Flying
{1}, {T}: Add one mana of any color.

## Temporary Insanity
{3}{R} — Instant — uncommon
Untap target creature with power less than the number of cards in your graveyard and gain control of it until end of turn. That creature gains haste until end of turn.

## Marshal's Anthem
{2}{W}{W} — Enchantment — rare
Multikicker {1}{W} (You may pay an additional {1}{W} any number of times as you cast this spell.)
Creatures you control get +1/+1.
When this enchantment enters, return up to X target creature cards from your graveyard to the battlefield, where X is the number of times this enchantment was kicked.

## Gandalf, Wandering Wizard
{4}{U} — Legendary Creature — Avatar Wizard — 4/5 — common
Ward {3} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {3}.)
{6}: Gandalf's owner shuffles him into their library and draws three cards.

## Geist of the Archives
{2}{U} — Creature — Spirit — 0/4 — uncommon
Defender
At the beginning of your upkeep, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Helldozer
{3}{B}{B}{B} — Creature — Zombie Giant — 6/5 — rare
{B}{B}{B}, {T}: Destroy target land. If that land was nonbasic, untap this creature.

## Hero of the Nyxborn
{1}{R}{W} — Enchantment Creature — Human Soldier — 2/2 — uncommon
When this creature enters, create a 1/1 white Human Soldier creature token.
Whenever you cast a spell that targets this creature, creatures you control get +1/+0 until end of turn.

## Break of Day
{1}{W} — Instant — common
Creatures you control get +1/+1 until end of turn.
Fateful hour — If you have 5 or less life, those creatures gain indestructible until end of turn. (Damage and effects that say "destroy" don't destroy them.)

## Thieving Skydiver
{1}{U} — Creature — Merfolk Rogue — 2/1 — rare
Kicker {X}. X can't be 0. (You may pay an additional {X} as you cast this spell.)
Flying
When this creature enters, if it was kicked, gain control of target artifact with mana value X or less. If that artifact is an Equipment, attach it to this creature.

## The Ancient One
{U}{B} — Legendary Creature — Spirit God — 8/8 — mythic
Descend 8 — The Ancient One can't attack or block unless there are eight or more permanent cards in your graveyard.
{2}{U}{B}: Draw a card, then discard a card. When you discard a card this way, target player mills cards equal to its mana value.

## Mourning Thrull
{1}{W/B} — Creature — Thrull — 1/1 — common
({W/B} can be paid with either {W} or {B}.)
Flying
Whenever this creature deals damage, you gain that much life.

## Etrata, the Silencer
{2}{U}{B} — Legendary Creature — Vampire Assassin — 3/5 — rare
Etrata can't be blocked.
Whenever Etrata deals combat damage to a player, exile target creature that player controls and put a hit counter on that card. That player loses the game if they own three or more exiled cards with hit counters on them. Etrata's owner shuffles Etrata into their library.

## Trade the Helm
{4}{U} — Sorcery — uncommon
Exchange control of target artifact or creature you control and target artifact or creature an opponent controls.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Break the Ice
{B}{B} — Sorcery — uncommon
Destroy target land that is snow or could produce {C}.
Overload {4}{B}{B} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Scourgemark
{1}{B} — Enchantment — Aura — common
Enchant creature
When this Aura enters, draw a card.
Enchanted creature gets +1/+0.

## Ninja's Kunai
{1} — Artifact — Equipment — common
Equipped creature has "{1}, {T}, Sacrifice Ninja's Kunai: Ninja's Kunai deals 3 damage to any target."
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Screamer-Killer
{4}{R} — Creature — Tyranid — 5/5 — rare
Trample
Bio-Plasmic Scream — Whenever you cast a creature spell with mana value 5 or greater, this creature deals 5 damage to any target.

## Shortcut Seeker
{3}{U} — Creature — Human Rogue — 2/5 — common
Whenever this creature deals combat damage to a player, venture into the dungeon. (Enter the first room or advance to the next room.)

## Thallid Shell-Dweller
{1}{G} — Creature — Fungus — 0/5 — common
Defender
At the beginning of your upkeep, put a spore counter on this creature.
Remove three spore counters from this creature: Create a 1/1 green Saproling creature token.

## Gideon's Reproach
{1}{W} — Instant — common
Gideon's Reproach deals 4 damage to target attacking or blocking creature.

## Leeching Bite
{1}{G} — Instant — common
Target creature gets +1/+1 until end of turn. Another target creature gets -1/-1 until end of turn.

## Monoist Circuit-Feeder
{4}{B}{B} — Artifact Creature — Nautilus — 4/4 — uncommon
Flying
When this creature enters, until end of turn, target creature you control gets +X/+0 and target creature an opponent controls gets -0/-X, where X is the number of artifacts you control.

## Primal Empathy
{1}{G}{U} — Enchantment — uncommon
At the beginning of your upkeep, draw a card if you control a creature with the greatest power among creatures on the battlefield. Otherwise, put a +1/+1 counter on a creature you control.

## Deathless Knight
{B/G}{B/G}{B/G}{B/G} — Creature — Skeleton Knight — 4/2 — uncommon
Haste
When you gain life for the first time each turn, return this card from your graveyard to your hand.

## Myr Prototype
{5} — Artifact Creature — Myr — 2/2 — uncommon
At the beginning of your upkeep, put a +1/+1 counter on this creature.
This creature can't attack or block unless you pay {1} for each +1/+1 counter on it.

## Darksteel Juggernaut
{5} — Artifact Creature — Juggernaut — */* — rare
Indestructible
Darksteel Juggernaut's power and toughness are each equal to the number of artifacts you control.
This creature attacks each combat if able.

## Katara, Bending Prodigy
{2}{U} — Legendary Creature — Human Warrior Ally — 2/3 — uncommon
At the beginning of your end step, if Katara is tapped, put a +1/+1 counter on her.
Waterbend {6}: Draw a card. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

## Grotesque Hybrid
{4}{B} — Creature — Zombie — 3/3 — uncommon
Whenever this creature deals combat damage to a creature, destroy that creature. It can't be regenerated.
Discard a card: This creature gains flying and protection from green and from white until end of turn.

## Fill with Fright
{3}{B} — Sorcery — common
Target player discards two cards. Scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Stoic Ephemera
{2}{W} — Creature — Spirit — 5/5 — uncommon
Defender (This creature can't attack.)
Flying
When this creature blocks, sacrifice it at end of combat.

## Meticulous Artisan
{3}{R} — Creature — Djinn Artificer — 3/3 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Metallic Mimic
{2} — Artifact Creature — Shapeshifter — 2/1 — rare
As this creature enters, choose a creature type.
This creature is the chosen type in addition to its other types.
Each other creature you control of the chosen type enters with an additional +1/+1 counter on it.

## Divine Verdict
{3}{W} — Instant — common
Destroy target attacking or blocking creature.

## Shared Fate
{4}{U} — Enchantment — rare
If a player would draw a card, that player exiles the top card of one of their opponents' libraries face down instead.
Each player may look at cards they exiled with this enchantment, and they may play lands and cast spells from among those cards.

## Cruel Reality
{5}{B}{B} — Enchantment — Aura Curse — mythic
Enchant player
At the beginning of enchanted player's upkeep, that player sacrifices a creature or planeswalker of their choice. If the player can't, they lose 5 life.

## Vedalken Anatomist
{2}{U} — Creature — Phyrexian Vedalken Wizard — 1/2 — uncommon
{2}{U}, {T}: Put a -1/-1 counter on target creature. You may tap or untap that creature.

## Nimraiser Paladin
{4}{B} — Creature — Phyrexian Knight — 4/4 — uncommon
Toxic 2 (Players dealt combat damage by this creature also get two poison counters.)
When this creature enters, return target creature card with mana value 3 or less from your graveyard to your hand.

## Bumi Bash
{3}{R} — Sorcery — common
Choose one —
• Bumi Bash deals damage equal to the number of lands you control to target creature.
• Destroy target land creature or nonbasic land.

## Giott, King of the Dwarves
{R}{W} — Legendary Creature — Dwarf Noble — 1/1 — uncommon
Double strike
Whenever Giott or another Dwarf you control enters and whenever an Equipment you control enters, you may discard a card. If you do, draw a card.

## Puca's Eye
{2} — Artifact — uncommon
When this artifact enters, draw a card, then choose a color. This artifact becomes the chosen color.
{3}, {T}: Draw a card. Activate only if there are five colors among permanents you control.

## Progenitor Exarch
{X}{X}{W} — Creature — Phyrexian Cat Cleric — 1/2 — rare
When this creature enters, incubate 3 X times. (To incubate 3, create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
{T}: Transform target Incubator token you control.

## Tam's Resistance
{1}{G/U} — Sorcery — common
Put a +1/+1 counter on up to one target creature. It gains vigilance until end of turn.
Empower Jace 4. (Put four loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

## Somnomancer
{1}{W/U} — Creature — Kithkin Wizard — 2/1 — common
When this creature enters, you may tap target creature.

## Prison Break
{4}{B} — Sorcery — uncommon
Return target creature card from your graveyard to the battlefield with an additional +1/+1 counter on it.
Mayhem {3}{B} (You may cast this card from your graveyard for {3}{B} if you discarded it this turn. Timing rules still apply.)

## Knight-Errant of Eos
{4}{W} — Creature — Human Knight — 4/4 — rare
Convoke
When this creature enters, look at the top six cards of your library. You may reveal up to two creature cards with mana value X or less from among them, where X is the number of creatures that convoked this creature. Put the revealed cards into your hand, then shuffle.

## Salinae, the Ocean Mother
{6}{U}{U} — Legendary Creature — Whale God — 5/7 — mythic
This spell costs {X} less to cast, where X is your devotion to blue. (Each {U} in the mana costs of permanents you control counts toward your devotion to blue.)
Trample
Whenever you cast an artifact or creature spell, copy it, except the copy is a 1/1 Fish creature in addition to its other types. (The copy becomes a token.)

## Hipparion
{1}{W} — Creature — Horse — 1/3 — common
This creature can't block creatures with power 3 or greater unless you pay {1}.

## Voice of the Vermin
{3}{G} — Creature — Human Citizen — 2/2 — uncommon
This creature enters with a shield counter on it. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)
Whenever this creature attacks, target creature you control has base power and toughness 4/4 until end of turn.

## Zombie Apocalypse
{3}{B}{B}{B} — Sorcery — rare
Return all Zombie creature cards from your graveyard to the battlefield tapped, then destroy all Humans.

## Wall of Frost
{1}{U}{U} — Creature — Wall — 0/7 — uncommon
Defender
Whenever this creature blocks a creature, that creature doesn't untap during its controller's next untap step.

## Erebos's Emissary
{3}{B} — Enchantment Creature — Snake — 3/3 — uncommon
Bestow {5}{B} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Discard a creature card: This creature gets +2/+2 until end of turn. If this permanent is an Aura, enchanted creature gets +2/+2 until end of turn instead.
Enchanted creature gets +3/+3.

## Krang, Master Mind
{6}{U}{U} — Legendary Artifact Creature — Utrom Warrior — 1/4 — rare
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
When Krang enters, if you have fewer than four cards in hand, draw cards equal to the difference.
Krang gets +1/+0 for each other artifact you control.

## Druid of the Spade
{2}{G} — Creature — Rabbit Druid — 2/3 — common
As long as you control a token, this creature gets +2/+0 and has trample.

## Acolyte of Affliction
{2}{B}{G} — Creature — Human Cleric — 2/3 — uncommon
When this creature enters, mill two cards, then you may return a permanent card from your graveyard to your hand.

## Octomancer
{3}{G}{U} — Creature — Frog Druid — 3/3 — rare
Gift an Octopus (You may promise an opponent a gift as you cast this spell. If you do, when it enters, they create an 8/8 blue Octopus creature token.)
At the beginning of each end step, create a token that's a copy of target creature token that entered the battlefield this turn.

## Agonizing Memories
{2}{B}{B} — Sorcery — uncommon
Look at target player's hand and choose two cards from it. Put them on top of that player's library in any order.

## Henrika Domnathi // Henrika, Infernal Seer
{2}{B}{B} — Legendary Creature — Vampire // Legendary Creature — Vampire — 1/3 — mythic
Flying
At the beginning of combat on your turn, choose one that hasn't been chosen —
• Each player sacrifices a creature of their choice.
• You draw a card and you lose 1 life.
• Transform Henrika. // Flying, deathtouch, lifelink
{1}{B}{B}: Each creature you control with flying, deathtouch, and/or lifelink gets +1/+0 until end of turn.

## Riptide Entrancer
{1}{U}{U} — Creature — Human Wizard — 1/1 — rare
Whenever this creature deals combat damage to a player, you may sacrifice it. If you do, gain control of target creature that player controls. (This effect lasts indefinitely.)
Morph {U}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## No Witnesses
{2}{W}{W} — Sorcery — rare
Each player who controls the most creatures investigates. Then destroy all creatures. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Tomik, Izzet Sparkmage
{1}{R} — Legendary Creature — Human Wizard — 1/2 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
If a source you control would deal noncombat damage to an opponent or a permanent an opponent controls, it deals that much damage plus 1 instead.

## Gadwick, the Wizened
{X}{U}{U}{U} — Legendary Creature — Human Wizard — 3/3 — rare
When Gadwick enters, draw X cards.
Whenever you cast a blue spell, tap target nonland permanent an opponent controls.

## Tilonalli's Summoner
{1}{R} — Creature — Human Shaman — 1/1 — rare
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
Whenever this creature attacks, you may pay {X}{R}. If you do, create X 1/1 red Elemental creature tokens that are tapped and attacking. At the beginning of the next end step, exile those tokens unless you have the city's blessing.

## Silumgar Monument
{3} — Artifact — uncommon
{T}: Add {U} or {B}.
{4}{U}{B}: This artifact becomes a 4/4 blue and black Dragon artifact creature with flying until end of turn.

## Captive Flame
{2}{R} — Enchantment — uncommon
{R}: Target creature gets +1/+0 until end of turn.

## Rakshasa's Bargain
{2/B}{2/G}{2/U} — Instant — uncommon
Look at the top four cards of your library. Put two of them into your hand and the rest into your graveyard.

## Cinderclasm
{1}{R} — Instant — uncommon
Kicker {R} (You may pay an additional {R} as you cast this spell.)
Cinderclasm deals 1 damage to each creature. If it was kicked, it deals 2 damage to each creature instead.

## Veteran's Powerblade
{3} — Artifact — Equipment — common
Equipped creature gets +2/+0.
Equip Soldier {W}
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Super-Soldier Serum
{1}{W} — Enchantment — Aura — rare
Enchant creature
Enchanted creature gets +2/+2, has first strike and vigilance, and is a legendary Soldier in addition to its other types.
Whenever enchanted creature attacks or blocks, attach any number of target Equipment you control to it.

## Hailstorm Valkyrie
{3}{B} — Snow Creature — Angel Wizard — 2/2 — uncommon
Flying, trample
{S}{S}: This creature gets +2/+2 until end of turn. ({S} can be paid with one mana from a snow source.)

## Lightning Talons
{2}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +3/+0 and has first strike. (It deals combat damage before creatures without first strike.)

## Choking Fumes
{2}{W} — Instant — uncommon
Put a -1/-1 counter on each attacking creature.

## Keldon Firebombers
{3}{R}{R} — Creature — Human Soldier — 3/3 — rare
When this creature enters, each player sacrifices all lands they control except for three.

## Skyswimmer Koi
{3}{U} — Creature — Fish — 3/3 — common
Flying
Whenever an artifact you control enters, you may draw a card. If you do, discard a card.

## Orb of Dreams
{3} — Artifact — rare
Permanents enter tapped.

## Festering Evil
{3}{B}{B} — Enchantment — uncommon
At the beginning of your upkeep, this enchantment deals 1 damage to each creature and each player.
{B}{B}, Sacrifice this enchantment: It deals 3 damage to each creature and each player.

## Stampede Driver
{G} — Creature — Human Spellshaper — 1/1 — uncommon
{1}{G}, {T}, Discard a card: Creatures you control get +1/+1 and gain trample until end of turn.

## Structural Collapse
{5}{R} — Sorcery — common
Target player sacrifices an artifact and a land of their choice. Structural Collapse deals 2 damage to that player.

## Portent of Betrayal
{3}{R} — Sorcery — common
Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Essenceknit Scholar
{B}{B/G}{G} — Creature — Dryad Warlock — 3/1 — uncommon
When this creature enters, create a 1/1 black and green Pest creature token with "Whenever this token attacks, you gain 1 life."
At the beginning of your end step, if a creature died under your control this turn, draw a card.

## Anafenza, the Foremost
{W}{B}{G} — Legendary Creature — Human Soldier — 4/4 — mythic
Whenever Anafenza attacks, put a +1/+1 counter on another target tapped creature you control.
If a nontoken creature an opponent owns would die or a creature card not on the battlefield would be put into an opponent's graveyard, exile that card instead.

## Black Sun's Zenith
{X}{B}{B} — Sorcery — rare
Put X -1/-1 counters on each creature. Shuffle Black Sun's Zenith into its owner's library.

## Foreboding Fruit
{2}{B} — Sorcery — common
Target player draws two cards and loses 2 life.
Adamant — If at least three black mana was spent to cast this spell, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Archon of Cruelty
{6}{B}{B} — Creature — Archon — 6/6 — mythic
Flying
Whenever this creature enters or attacks, target opponent sacrifices a creature or planeswalker of their choice, discards a card, and loses 3 life. You draw a card and gain 3 life.

## In the Pale Moonlight
{3}{B}{B} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Each opponent sacrifices a nontoken creature of their choice.
II — Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
III — You may sacrifice an artifact or creature. If you do, create two 2/2 black Romulan creature tokens.

## Reveille Squad
{2}{W}{W} — Creature — Human Rebel — 3/3 — uncommon
Whenever one or more creatures attack you, if this creature is untapped, you may untap all creatures you control.

## Firecannon Blast
{1}{R}{R} — Sorcery — common
Firecannon Blast deals 3 damage to target creature.
Raid — Firecannon Blast deals 6 damage instead if you attacked this turn.

## Archmage's Newt
{1}{U} — Creature — Salamander Mount — 2/2 — rare
Whenever this creature deals combat damage to a player, target instant or sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost. That card gains flashback {0} until end of turn instead if this creature is saddled. (You may cast that card from your graveyard for its flashback cost. Then exile it.)
Saddle 3

## Arrow Storm
{3}{R}{R} — Sorcery — common
Arrow Storm deals 4 damage to any target.
Raid — If you attacked this turn, instead Arrow Storm deals 5 damage to that permanent or player and the damage can't be prevented.

## Starseer Mentor
{3}{W}{B} — Creature — Bat Warlock — 3/5 — uncommon
Flying, vigilance
At the beginning of your end step, if you gained or lost life this turn, target opponent loses 3 life unless they sacrifice a nonland permanent of their choice or discard a card.

## Aspect of Manticore
{2}{R} — Enchantment — Aura — common
Flash
Enchant creature
When this Aura enters, enchanted creature gains first strike until end of turn.
Enchanted creature gets +2/+0.

## Stonebrow, Krosan Hero
{3}{R}{G} — Legendary Creature — Centaur Warrior — 4/4 — rare
Trample
Whenever a creature you control with trample attacks, it gets +2/+2 until end of turn.

## Snake Umbra
{2}{G} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +1/+1 and has "Whenever this creature deals damage to an opponent, you may draw a card."
Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

## Garruk, Veiled Butcher
{3}{B}{B} — Legendary Planeswalker — Garruk — mythic
If a creature an opponent controls would die, exile it instead.
+2: Up to one target creature gets -4/-1 until your next turn.
−2: Each player sacrifices a creature of their choice. If you sacrificed a creature this way, create a 4/4 green Beast creature token with trample.
−3: Each opponent discards two cards. For each opponent who didn't discard two nonland cards this way, you draw a card.

## Elementalist's Palette
{3} — Artifact — rare
Whenever you cast a spell with {X} in its mana cost, put two charge counters on this artifact.
{T}: Add one mana of any color.
{T}: Add {C} for each charge counter on this artifact. Spend this mana only on costs that contain {X}.

## Sinuous Benthisaur
{5}{U} — Creature — Dinosaur — 4/4 — uncommon
When this creature enters, look at the top X cards of your library, where X is the number of Caves you control plus the number of Cave cards in your graveyard. Put two of those cards into your hand and the rest on the bottom of your library in a random order.

## Hexgold Hoverwings
{3}{W} — Artifact — Equipment — uncommon
For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.)
Equipped creature has flying.
Creatures you control that are equipped get +1/+0.
Equip {2}{W}

## Scaretiller
{4} — Artifact Creature — Scarecrow — 1/4 — common
Whenever this creature becomes tapped, choose one —
• You may put a land card from your hand onto the battlefield tapped.
• Return target land card from your graveyard to the battlefield tapped.

## Starlit Mantle
{1}{U} — Enchantment — Aura — common
Flash (You may cast this spell any time you could cast an instant.)
Enchant creature you control
When this Aura enters, enchanted creature gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)
Enchanted creature gets +1/+1.

## Spitfire Handler
{1}{R} — Creature — Goblin — 1/1 — uncommon
This creature can't block creatures with power greater than this creature's power.
{R}: This creature gets +1/+0 until end of turn.

## Early Winter
{4}{B} — Instant — common
Choose one —
• Exile target creature.
• Target opponent exiles an enchantment they control.
