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

## Generous Ent
{5}{G} — Creature — Treefolk — 5/7 — common
Reach
When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Forestcycling {1} ({1}, Discard this card: Search your library for a Forest card, reveal it, put it into your hand, then shuffle.)

## Aetherstorm Roc
{2}{W}{W} — Creature — Bird — 3/3 — rare
Flying
Whenever this creature or another creature you control enters, you get {E} (an energy counter).
Whenever this creature attacks, you may pay {E}{E}. If you do, put a +1/+1 counter on it and tap up to one target creature defending player controls.

## Audacity
{G} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+0 and has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)
When this Aura is put into a graveyard from the battlefield, draw a card.

## Olivia, Opulent Outlaw
{1}{R}{W}{B} — Legendary Creature — Vampire Assassin — 3/3 — mythic
Flying, lifelink
Whenever one or more outlaws you control deal combat damage to a player, create a Treasure token. (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)
{3}, Sacrifice two Treasures: Put two +1/+1 counters on each creature you control. Activate only as a sorcery.

## Cenn's Heir
{1}{W} — Creature — Kithkin Soldier — 1/1 — common
Whenever this creature attacks, it gets +1/+1 until end of turn for each other attacking Kithkin.

## Primal Prayers
{2}{G}{G} — Enchantment — rare
When this enchantment enters, you get {E}{E} (two energy counters).
You may cast creature spells with mana value 3 or less by paying {E} rather than paying their mana costs. If you cast a spell this way, you may cast it as though it had flash.

## Auriok Sunchaser
{1}{W} — Creature — Human Soldier — 1/1 — common
Metalcraft — As long as you control three or more artifacts, this creature gets +2/+2 and has flying.

## Jeskai Sage
{1}{U} — Creature — Human Monk — 1/1 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature dies, draw a card.

## Finch Formation
{2}{U} — Creature — Bird Scout — 2/2 — common
Offspring {3} (You may pay an additional {3} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
Flying
When this creature enters, target creature you control gains flying until end of turn.

## Red XIII, Proud Warrior
{1}{R}{G} — Legendary Creature — Beast Warrior — 3/3 — rare
Vigilance, trample
Other modified creatures you control have vigilance and trample. (Equipment, Auras you control, and counters are modifications.)
Cosmo Memory — When Red XIII enters, return target Aura or Equipment card from your graveyard to your hand.

## Rona, Disciple of Gix
{1}{U}{B} — Legendary Creature — Human Artificer — 2/2 — uncommon
When Rona enters, you may exile target historic card from your graveyard. (Artifacts, legendaries, and Sagas are historic.)
You may cast spells from among cards exiled with Rona.
{4}, {T}: Exile the top card of your library.

## Coveted Jewel
{6} — Artifact — rare
When this artifact enters, draw three cards.
{T}: Add three mana of any one color.
Whenever one or more creatures an opponent controls attack you and aren't blocked, that player draws three cards and gains control of this artifact. Untap it.

## Shifty Doppelganger
{2}{U} — Creature — Shapeshifter — 1/1 — rare
{3}{U}, Exile this creature: You may put a creature card from your hand onto the battlefield. If you do, that creature gains haste until end of turn. At the beginning of the next end step, sacrifice that creature. If you do, return this card to the battlefield.

## Cryptic Coat
{2}{U} — Artifact — Equipment — rare
When this Equipment enters, cloak the top card of your library, then attach this Equipment to it. (To cloak a card, put it onto the battlefield face down as a 2/2 creature with ward {2}. Turn it face up any time for its mana cost if it's a creature card.)
Equipped creature gets +1/+0 and can't be blocked.
{1}{U}: Return this Equipment to its owner's hand.

## Brutalizer Exarch
{5}{G} — Creature — Phyrexian Cleric — 3/3 — uncommon
When this creature enters, choose one —
• Search your library for a creature card, reveal it, then shuffle and put that card on top.
• Put target noncreature permanent on the bottom of its owner's library.

## Defeat
{1}{B} — Sorcery — common
Destroy target creature with power 2 or less.

## The Girl in the Fireplace
{2}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Create a 1/1 white Human Noble creature token with vanishing 3 and "Prevent all damage that would be dealt to this token."
II — Create a 2/2 white Horse creature token with "Doctors you control have horsemanship." (They can't be blocked except by creatures with horsemanship.)
III — Whenever a creature you control deals combat damage to a player this turn, time travel.

## Voice of the Provinces
{4}{W}{W} — Creature — Angel — 3/3 — common
Flying
When this creature enters, create a 1/1 white Human creature token.

## Tajuru Paragon
{1}{G} — Creature — Elf — 3/2 — rare
Tajuru Paragon is also a Cleric, Rogue, Warrior, and Wizard.
Kicker {3}
When this creature enters, if it was kicked, reveal the top six cards of your library. You may put a card that shares a creature type with it from among them into your hand. Put the rest on the bottom of your library in a random order.

## Chandra, Flame's Fury
{4}{R}{R} — Legendary Planeswalker — Chandra — mythic
+1: Chandra deals 2 damage to any target.
−2: Chandra deals 4 damage to target creature and 2 damage to that creature's controller.
−8: Chandra deals 10 damage to target player and each creature that player controls.

## Ondu Greathorn
{3}{W} — Creature — Beast — 2/3 — common
First strike
Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.

## Deathpact Angel
{3}{W}{B}{B} — Creature — Angel — 5/5 — mythic
Flying
When this creature dies, create a 1/1 white and black Cleric creature token. It has "{3}{W}{B}{B}, {T}, Sacrifice this token: Return a card named Deathpact Angel from your graveyard to the battlefield."

## Savvy Hunter
{1}{B}{G} — Creature — Human Warrior — 3/3 — uncommon
Whenever this creature attacks or blocks, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Sacrifice two Foods: Draw a card.

## Monument to Perfection
{2} — Artifact — rare
{3}, {T}: Search your library for a basic, Sphere, or Locus land card, reveal it, put it into your hand, then shuffle.
{3}: This artifact becomes a 9/9 Phyrexian Construct artifact creature, loses all abilities, and gains indestructible and toxic 9. Activate only if there are nine or more lands with different names among the basic, Sphere, and Locus lands you control.

## Collision of Realms
{6}{R} — Sorcery — rare
Each player shuffles all creatures they own into their library. Each player who shuffled a nontoken creature into their library this way reveals cards from the top of their library until they reveal a creature card, then puts that card onto the battlefield and the rest on the bottom of their library in a random order.

## Kessig Wolfrider
{R} — Creature — Human Knight — 1/2 — rare
Menace
{2}{R}, {T}, Exile three cards from your graveyard: Create a 3/2 red Wolf creature token.

## Control Magic
{2}{U}{U} — Enchantment — Aura — uncommon
Enchant creature
You control enchanted creature.

## Prowling Felidar
{3}{W} — Creature — Cat Beast — 2/3 — common
Vigilance
Landfall — Whenever a land you control enters, put a +1/+1 counter on this creature.

## Eager First-Year
{1}{W} — Creature — Human Wizard — 2/2 — common
Magecraft — Whenever you cast or copy an instant or sorcery spell, this creature gets +1/+0 until end of turn.

## Stern Dismissal
{U} — Instant — common
Return target creature or enchantment an opponent controls to its owner's hand.

## Zegana, Utopian Speaker
{2}{G}{U} — Legendary Creature — Merfolk Wizard — 4/4 — rare
When Zegana enters, if you control another creature with a +1/+1 counter on it, draw a card.
{4}{G}{U}: Adapt 4. (If this creature has no +1/+1 counters on it, put four +1/+1 counters on it.)
Each creature you control with a +1/+1 counter on it has trample.

## Curious Farm Animals
{W} — Creature — Boar Elk Bird Ox — 1/1 — common
When this creature dies, you gain 3 life.
{2}, Sacrifice this creature: Destroy up to one target artifact or enchantment.

## Goro-Goro, Disciple of Ryusei
{1}{R} — Legendary Creature — Goblin Samurai — 2/2 — rare
{R}: Creatures you control gain haste until end of turn.
{3}{R}{R}: Create a 5/5 red Dragon Spirit creature token with flying. Activate only if you control an attacking modified creature. (Equipment, Auras you control, and counters are modifications.)

## Dragon Fangs
{1}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1 and has trample.
When a creature with mana value 6 or greater enters, you may return this card from your graveyard to the battlefield attached to that creature.

## Hell's Thunder
{1}{R}{R} — Creature — Elemental — 4/4 — rare
Flying, haste
At the beginning of the end step, sacrifice this creature.
Unearth {4}{R} ({4}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Agents of HYDRA
{1}{B} — Creature — Human Spy Villain — 1/1 — common
When this creature dies, create a 2/1 black Villain creature token with menace. (It can't be blocked except by two or more creatures.)

## Damnation
{2}{B}{B} — Sorcery — rare
Destroy all creatures. They can't be regenerated.

## Cloudhoof Kirin
{3}{U}{U} — Legendary Creature — Kirin Spirit — 4/4 — rare
Flying
Whenever you cast a Spirit or Arcane spell, you may have target player mill X cards, where X is that spell's mana value.

## Iron Hills Blacksmith
{1}{W} — Creature — Dwarf Artificer — 1/1 — uncommon
Double strike
When this creature enters, create a colorless Equipment artifact token named Axe with "Equipped creature gets +1/+0" and equip {2}.

## Arctic Wolves
{3}{G}{G} — Creature — Wolf — 4/5 — uncommon
Cumulative upkeep {2} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
When this creature enters, draw a card.

## Brute Strength
{1}{R} — Instant — common
Target creature gets +3/+1 and gains trample until end of turn. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Bend or Break
{3}{R} — Sorcery — rare
Each player separates all nontoken lands they control into two piles. For each player, one of their piles is chosen by one of their opponents of their choice. Destroy all lands in the chosen piles. Tap all lands in the other piles.

## Rith's Grove
(no cost) — Land — Lair — uncommon
When this land enters, sacrifice it unless you return a non-Lair land you control to its owner's hand.
{T}: Add {R}, {G}, or {W}.

## Sunseed Nurturer
{2}{W} — Creature — Human Druid Wizard — 1/1 — uncommon
At the beginning of your end step, if you control a creature with power 5 or greater, you may gain 2 life.
{T}: Add {C}.

## Sedraxis Specter
{U}{B}{R} — Creature — Specter — 3/2 — uncommon
Flying
Whenever this creature deals combat damage to a player, that player discards a card.
Unearth {1}{B} ({1}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Zedruu the Greathearted
{1}{U}{R}{W} — Legendary Creature — Minotaur Monk — 2/4 — mythic
At the beginning of your upkeep, you gain X life and draw X cards, where X is the number of permanents you own that your opponents control.
{U}{R}{W}: Target opponent gains control of target permanent you control.

## Fractured Identity
{3}{W}{U} — Sorcery — rare
Exile target nonland permanent. Each player other than its controller creates a token that's a copy of it.

## Moonring Mirror
{5} — Artifact — rare
Whenever you draw a card, exile the top card of your library face down.
At the beginning of your upkeep, you may exile all cards from your hand face down. If you do, put all other cards you own exiled with this artifact into your hand.

## Wolfkin Bond
{4}{G} — Enchantment — Aura — common
Enchant creature
When this Aura enters, create a 2/2 green Wolf creature token.
Enchanted creature gets +2/+2.

## Urza Assembles the Titans
{3}{W}{W} — Enchantment — Saga — rare
Read ahead (Choose a chapter and start with that many lore counters. Add one after your draw step. Skipped chapters don't trigger. Sacrifice after III.)
I — Scry 4, then you may reveal the top card of your library. If a planeswalker card is revealed this way, put it into your hand.
II — You may put a planeswalker card with mana value 6 or less from your hand onto the battlefield.
III — You may activate the loyalty abilities of planeswalkers you control twice this turn rather than only once.

## Vineshaper Mystic
{2}{G} — Creature — Merfolk Shaman — 1/3 — uncommon
When this creature enters, put a +1/+1 counter on each of up to two target Merfolk you control.

## Rootwater Matriarch
{2}{U}{U} — Creature — Merfolk — 2/3 — rare
{T}: Gain control of target creature for as long as that creature is enchanted.

## Knight of the White Orchid
{W}{W} — Creature — Human Knight — 2/2 — rare
First strike
When this creature enters, if an opponent controls more lands than you, you may search your library for a Plains card, put it onto the battlefield, then shuffle.

## Lotus Ring
{3} — Artifact — Equipment — mythic
Indestructible
Equipped creature gets +3/+3 and has vigilance and "{T}, Sacrifice this creature: Add three mana of any one color."
Equip {3}

## Firefist Striker
{1}{R} — Creature — Human Soldier — 2/1 — uncommon
Battalion — Whenever this creature and at least two other creatures attack, target creature can't block this turn.

## Discontinuity
{3}{U}{U}{U} — Instant — mythic
During your turn, this spell costs {2}{U}{U} less to cast.
End the turn. (Exile all spells and abilities from the stack, including this card. The player whose turn it is discards down to their maximum hand size. Damage wears off, and "this turn" and "until end of turn" effects end.)

## Foundry Inspector
{3} — Artifact Creature — Construct — 3/2 — common
Artifact spells you cast cost {1} less to cast.

## Starting Column
{3} — Artifact — common
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
{T}: Add one mana of any color.
Max speed — {T}, Sacrifice this artifact: Draw two cards, then discard a card.

## Terror of Mount Velus
{5}{R}{R} — Creature — Dragon — 5/5 — rare
Flying
Double strike (This creature deals both first-strike and regular combat damage.)
When this creature enters, creatures you control gain double strike until end of turn.

## Urabrask the Hidden
{3}{R}{R} — Legendary Creature — Phyrexian Praetor — 4/4 — mythic
Creatures you control have haste.
Creatures your opponents control enter tapped.

## Death's-Head Buzzard
{1}{B}{B} — Creature — Bird — 2/1 — common
Flying
When this creature dies, all creatures get -1/-1 until end of turn.

## Bonded Fetch
{2}{U} — Creature — Homunculus — 0/2 — uncommon
Defender, haste
{T}: Draw a card, then discard a card.

## Screams from Within
{1}{B}{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets -1/-1.
When enchanted creature dies, return this card from your graveyard to the battlefield.

## Sutina, Speaker of the Tajuru
{2}{G} — Legendary Creature — Elf Scout — 2/2 — uncommon
When Sutina enters, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
Whenever Sutina attacks, you may return a land you control to its owner's hand. When you do, put a +1/+1 counter on target creature.

## Wings of Hope
{W}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+3 and has flying.

## Tolarian Emissary
{2}{U} — Creature — Human Wizard — 1/2 — uncommon
Kicker {1}{W} (You may pay an additional {1}{W} as you cast this spell.)
Flying
When this creature enters, if it was kicked, destroy target enchantment.

## Wu Spy
{1}{U} — Creature — Human Soldier Rogue — 1/1 — uncommon
When this creature enters, look at the top two cards of target player's library. Put one of them into their graveyard.

## Trial of Strength
{2}{G} — Enchantment — uncommon
When this enchantment enters, create a 4/2 green Beast creature token.
When a Cartouche you control enters, return this enchantment to its owner's hand.

## Yuan-Ti Malison
{1}{U} — Creature — Snake Rogue — 2/1 — rare
This creature can't be blocked as long as it's attacking alone.
Whenever this creature deals combat damage to a player, venture into the dungeon. (Enter the first room or advance to the next room.)

## Strago and Relm
{2}{R} — Legendary Creature — Human Wizard — 1/3 — rare
Sketch and Lore — {2}{R}, {T}: Target opponent exiles cards from the top of their library until they exile an instant, sorcery, or creature card. You may cast that card without paying its mana cost. If you cast a creature spell this way, it gains haste and "At the beginning of the end step, sacrifice this creature." Activate only as a sorcery.

## The Lord of Pain
{3}{B}{R} — Legendary Creature — Human Assassin — 5/5 — mythic
Menace
Your opponents can't gain life.
Whenever a player casts their first spell each turn, choose another target player. The Lord of Pain deals damage equal to that spell's mana value to the chosen player.

## Jin-Gitaxias, Core Augur
{8}{U}{U} — Legendary Creature — Phyrexian Praetor — 5/4 — mythic
Flash
At the beginning of your end step, draw seven cards.
Each opponent's maximum hand size is reduced by seven.

## Rally the Horde
{5}{R} — Sorcery — rare
Exile the top card of your library. Exile the top card of your library. Exile the top card of your library. If the last card exiled isn't a land card, repeat this process. Create a 1/1 red Warrior creature token for each nonland card exiled this way.

## Skirk Marauder
{1}{R} — Creature — Goblin — 2/1 — common
Morph {2}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, it deals 2 damage to any target.

## Gibbering Descent
{4}{B}{B} — Enchantment — rare
At the beginning of each player's upkeep, that player loses 1 life and discards a card.
Hellbent — Skip your upkeep step if you have no cards in hand.
Madness {2}{B}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Fate Transfer
{1}{U/B} — Instant — common
Move all counters from target creature onto another target creature.

## Fates' Reversal
{1}{B} — Sorcery — common
Return up to one target creature card from your graveyard to your hand. Venture into the dungeon. (Enter the first room or advance to the next room.)

## Khenra Charioteer
{1}{R}{G} — Creature — Jackal Warrior — 3/3 — uncommon
Trample
Other creatures you control have trample.

## Dawnglow Infusion
{X}{G/W} — Sorcery — uncommon
You gain X life if {G} was spent to cast this spell and X life if {W} was spent to cast this spell. (Do both if {G}{W} was spent.)

## Cascade Seer
{3}{U} — Creature — Merfolk Wizard — 3/3 — common
When this creature enters, scry X, where X is the number of creatures in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

## Rejuvenation Chamber
{3} — Artifact — uncommon
Fading 2 (This artifact enters with two fade counters on it. At the beginning of your upkeep, remove a fade counter from it. If you can't, sacrifice it.)
{T}: You gain 2 life.

## Ruinous Path
{1}{B}{B} — Sorcery — rare
Destroy target creature or planeswalker.
Awaken 4—{5}{B}{B} (If you cast this spell for {5}{B}{B}, also put four +1/+1 counters on target land you control and it becomes a 0/0 Elemental creature with haste. It's still a land.)

## Beacon Hawk
{1}{W} — Creature — Bird — 1/1 — common
Flying
Whenever this creature deals combat damage to a player, you may untap target creature.
{W}: This creature gets +0/+1 until end of turn.

## Swarmborn Giant
{2}{G}{G} — Creature — Giant — 6/6 — uncommon
When you're dealt combat damage, sacrifice this creature.
{4}{G}{G}: Monstrosity 2. (If this creature isn't monstrous, put two +1/+1 counters on it and it becomes monstrous.)
As long as this creature is monstrous, it has reach.

## Flameskull
{1}{R}{R} — Creature — Skeleton — 3/1 — mythic
Flying
This creature can't block.
Rejuvenation — When this creature dies, exile it. If you do, exile the top card of your library. Until the end of your next turn, you may play one of those cards. (If you cast Flameskull this way, you can't play the other card, and vice versa.)

## Doc Samson, Super Psychiatrist
{4}{G} — Legendary Creature — Gamma Doctor Hero — 3/6 — uncommon
If you would put one or more counters on a permanent you control, put that many plus one of each of those kinds of counters on that permanent instead.
{T}: Add X mana of any one color, where X is Doc Samson's power.

## Fumigate
{3}{W}{W} — Sorcery — rare
Destroy all creatures. You gain 1 life for each creature destroyed this way.

## Kolaghan Stormsinger
{R} — Creature — Human Shaman — 1/1 — common
Haste
Megamorph {R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
When this creature is turned face up, target creature gains haste until end of turn.

## Urza, Prince of Kroog
{2}{W}{U} — Legendary Creature — Human Artificer — 2/3 — rare
Artifact creatures you control get +2/+2.
{6}: Create a token that's a copy of target artifact you control, except it's a 1/1 Soldier creature in addition to its other types.

## Silverquill Apprentice
{W}{B} — Creature — Human Warlock — 2/2 — uncommon
Magecraft — Whenever you cast or copy an instant or sorcery spell, target creature gets +1/+0 until end of turn.

## Serpentine Spike
{5}{R}{R} — Sorcery — rare
Devoid (This card has no color.)
Serpentine Spike deals 2 damage to target creature, 3 damage to another target creature, and 4 damage to a third target creature. If a creature dealt damage this way would die this turn, exile it instead.

## Contemplation
{1}{W}{W} — Enchantment — uncommon
Whenever you cast a spell, you gain 1 life.

## Stitched Drake
{1}{U}{U} — Creature — Zombie Drake — 3/4 — common
As an additional cost to cast this spell, exile a creature card from your graveyard.
Flying

## Stalwart Pathlighter
{2}{W} — Creature — Human Soldier — 3/1 — rare
Vigilance
Coven — At the beginning of combat on your turn, if you control three or more creatures with different powers, creatures you control gain indestructible until end of turn.

## Brand
{R} — Instant — rare
Gain control of all permanents you own. (This effect lasts indefinitely.)
Cycling {2} ({2}, Discard this card: Draw a card.)

## Angelic Favor
{3}{W} — Instant — uncommon
If you control a Plains, you may tap an untapped creature you control rather than pay this spell's mana cost.
Cast this spell only during combat.
Create a 4/4 white Angel creature token with flying. Exile it at the beginning of the next end step.

## Chrome Cat
{3} — Artifact Creature — Cat — 3/2 — common
When this creature enters, scry 1.

## Sanctum of Ugin
(no cost) — Land — rare
{T}: Add {C}.
Whenever you cast a colorless spell with mana value 7 or greater, you may sacrifice this land. If you do, search your library for a colorless creature card, reveal it, put it into your hand, then shuffle.

## Cauldron of Souls
{5} — Artifact — rare
{T}: Choose any number of target creatures. Each of those creatures gains persist until end of turn. (When it dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Hollowhead Sliver
{2}{R} — Creature — Sliver — 2/2 — uncommon
Sliver creatures you control have "{T}, Discard a card: Draw a card."

## Elektra, Daughter of the Hand
{2}{B}{B} — Legendary Creature — Human Ninja Villain — 3/3 — rare
Sneak {1}{B}{B} (You may cast this spell for {1}{B}{B} if you also return an unblocked attacker you control to hand during the declare blockers step. She enters tapped and attacking.)
When Elektra enters, destroy target creature an opponent controls with power 3 or less.

## Spike Drone
{G} — Creature — Spike Drone — 0/0 — common
This creature enters with a +1/+1 counter on it.
{2}, Remove a +1/+1 counter from this creature: Put a +1/+1 counter on target creature.

## Bonecaller Cleric
{1}{B} — Creature — Human Cleric — 2/1 — uncommon
{3}{B}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.

## Darigaaz's Charm
{B}{R}{G} — Instant — uncommon
Choose one —
• Return target creature card from your graveyard to your hand.
• Darigaaz's Charm deals 3 damage to any target.
• Target creature gets +3/+3 until end of turn.

## Trained Condor
{2}{U} — Creature — Bird — 2/1 — common
Flying
Whenever this creature attacks, another target creature you control gains flying until end of turn.

## Amanda Grayson, Logic's Link
{3}{G} — Legendary Creature — Human Advisor — 2/3 — rare
Affinity for Vulcans (This spell costs {1} less to cast for each Vulcan you control.)
Landfall — Whenever a land you control enters, put two +1/+1 counters on target creature you control.

## Epitaph Golem
{5} — Artifact Creature — Golem — 3/5 — common
{2}: Put target card from your graveyard on the bottom of your library.

## Runeflare Trap
{4}{R}{R} — Instant — Trap — uncommon
If an opponent drew three or more cards this turn, you may pay {R} rather than pay this spell's mana cost.
Runeflare Trap deals damage to target player equal to the number of cards in that player's hand.

## Teferi's Sentinel
{5} — Artifact Creature — Golem — 2/6 — uncommon
As long as you control a Teferi planeswalker, this creature gets +4/+0.

## Ian Malcolm, Chaotician
{1}{U}{R} — Legendary Creature — Human Scientist — 2/2 — rare
Whenever a player draws their second card each turn, that player exiles the top card of their library.
During each player's turn, that player may cast a spell from among the cards they don't own exiled with Ian Malcolm, and mana of any type can be spent to cast it.

## Angelic Armaments
{3} — Artifact — Equipment — uncommon
Equipped creature gets +2/+2, has flying, and is a white Angel in addition to its other colors and types.
Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

## Stiltzkin, Moogle Merchant
{W} — Legendary Creature — Moogle — 1/2 — rare
Lifelink
{2}, {T}: Target opponent gains control of another target permanent you control. If they do, you draw a card.

## Hekma Sentinels
{2}{U} — Creature — Human Cleric — 2/3 — common
Whenever you cycle or discard a card, this creature gets +1/+1 until end of turn.

## Kavu Runner
{3}{R} — Creature — Kavu — 3/3 — uncommon
This creature has haste as long as no opponent controls a white or blue creature.

## Sigil Tracer
{1}{U}{U} — Creature — Merfolk Wizard — 2/2 — rare
{1}{U}, Tap two untapped Wizards you control: Copy target instant or sorcery spell. You may choose new targets for the copy.

## Chandra, Flamecaller
{4}{R}{R} — Legendary Planeswalker — Chandra — mythic
+1: Create two 3/1 red Elemental creature tokens with haste. Exile them at the beginning of the next end step.
0: Discard all the cards in your hand, then draw that many cards plus one.
−X: Chandra deals X damage to each creature.

## Biomancer's Familiar
{G}{U} — Creature — Mutant — 2/2 — rare
Activated abilities of creatures you control cost {2} less to activate. This effect can't reduce the mana in that cost to less than one mana.
{T}: The next time target creature adapts this turn, it adapts as though it had no +1/+1 counters on it.

## Snap
{1}{U} — Instant — common
Return target creature to its owner's hand. Untap up to two lands.

## Foriysian Totem
{3} — Artifact — uncommon
{T}: Add {R}.
{4}{R}: This artifact becomes a 4/4 red Giant artifact creature with trample until end of turn.
As long as this artifact is a creature, it can block an additional creature each combat.

## Coiling Stalker
{1}{G} — Creature — Snake Ninja — 2/1 — common
Ninjutsu {1}{G} ({1}{G}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever this creature deals combat damage to a player, put a +1/+1 counter on target creature you control that doesn't have a +1/+1 counter on it.

## Corrupted Resolve
{1}{U} — Instant — uncommon
Counter target spell if its controller is poisoned.

## Kirol, Attentive First-Year
{1}{R/W}{R/W} — Legendary Creature — Vampire Cleric — 3/3 — rare
Tap two untapped creatures you control: Copy target triggered ability you control. You may choose new targets for the copy. Activate only once each turn.

## Everquill Phoenix
{2}{R}{R} — Creature — Phoenix — 4/4 — rare
Mutate {3}{R} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Flying
Whenever this creature mutates, create a red artifact token named Feather with "{1}, Sacrifice this token: Return target Phoenix card from your graveyard to the battlefield tapped."

## Council of Reeds
{2}{U} — Legendary Creature — Human Scientist Hero — 2/2 — rare
The "legend rule" doesn't apply to creatures you control.
At the beginning of combat on your turn, if you've cast a noncreature spell this turn, create a token that's a copy of Council of Reeds.

## Galadriel's Dismissal
{W} — Instant — rare
Kicker {2}{W} (You may pay an additional {2}{W} as you cast this spell.)
Target creature phases out. If this spell was kicked, each creature target player controls phases out instead. (Treat phased-out creatures and anything attached to them as though they don't exist until their controller's next turn.)

## Magus of the Tabernacle
{3}{W} — Creature — Human Wizard — 2/6 — rare
All creatures have "At the beginning of your upkeep, sacrifice this creature unless you pay {1}."

## Buccaneer's Bravado
{1}{R} — Instant — common
Choose one —
• Target creature gets +1/+1 and gains first strike until end of turn.
• Target Pirate gets +1/+1 and gains double strike until end of turn.

## Bushwhack
{G} — Sorcery — common
Choose one —
• Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
• Target creature you control fights target creature you don't control. (Each deals damage equal to its power to the other.)

## Silvergill Adept
{1}{U} — Creature — Merfolk Wizard — 2/1 — uncommon
As an additional cost to cast this spell, reveal a Merfolk card from your hand or pay {3}.
When this creature enters, draw a card.

## Kalonian Hydra
{3}{G}{G} — Creature — Hydra — 0/0 — mythic
Trample
This creature enters with four +1/+1 counters on it.
Whenever this creature attacks, double the number of +1/+1 counters on each creature you control.

## Moratorium Stone
{1} — Artifact — rare
{2}, {T}: Exile target card from a graveyard.
{2}{W}{B}, {T}, Sacrifice this artifact: Exile target nonland card from a graveyard, all other cards from graveyards with the same name as that card, and all permanents with that name.

## Plaguecrafter
{2}{B} — Creature — Human Shaman — 3/2 — uncommon
When this creature enters, each player sacrifices a creature or planeswalker of their choice. Each player who can't discards a card.

## Venom Connoisseur
{1}{G} — Creature — Human Druid — 2/2 — uncommon
Alliance — Whenever another creature you control enters, this creature gains deathtouch until end of turn. If this is the second time this ability has resolved this turn, all creatures you control gain deathtouch until end of turn.

## First-Time Flyer
{1}{U} — Creature — Human Pilot Ally — 1/2 — common
Flying
This creature gets +1/+1 as long as there's a Lesson card in your graveyard.

## Pulsemage Advocate
{2}{W} — Creature — Human Cleric — 1/3 — rare
{T}: Return three target cards from an opponent's graveyard to their hand. Return target creature card from your graveyard to the battlefield.

## Bark of Doran
{1}{W} — Artifact — Equipment — uncommon
Equipped creature gets +0/+1.
As long as equipped creature's toughness is greater than its power, it assigns combat damage equal to its toughness rather than its power.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Ranger en-Vec
{1}{G}{W} — Creature — Human Soldier Archer Ranger — 2/2 — uncommon
First strike
{G}: Regenerate this creature.

## Karona's Zealot
{4}{W} — Creature — Human Cleric — 2/5 — uncommon
Morph {3}{W}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, all damage that would be dealt to it this turn is dealt to target creature instead.

## Sonic Burst
{1}{R} — Instant — common
As an additional cost to cast this spell, discard a card at random.
Sonic Burst deals 4 damage to any target.

## Intrepid Stablemaster
{1}{G} — Creature — Human Scout — 2/2 — uncommon
Reach
{T}: Add {G}.
{T}: Add two mana of any one color. Spend this mana only to cast Mount or Vehicle spells.

## Mardu Woe-Reaper
{W} — Creature — Human Warrior — 2/1 — uncommon
Whenever this creature or another Warrior you control enters, you may exile target creature card from a graveyard. If you do, you gain 1 life.

## Goblin Swine-Rider
{R} — Creature — Goblin — 1/1 — common
Whenever this creature becomes blocked, it deals 2 damage to each attacking creature and each blocking creature.

## Dauntless Dourbark
{3}{G} — Creature — Treefolk Warrior — */* — rare
Dauntless Dourbark's power and toughness are each equal to the number of Forests you control plus the number of Treefolk you control.
This creature has trample as long as you control another Treefolk.

## Galvanic Juggernaut
{4} — Artifact Creature — Juggernaut — 5/5 — uncommon
This creature attacks each combat if able.
This creature doesn't untap during your untap step.
Whenever another creature dies, untap this creature.

## Cornered Market
{2}{W} — Enchantment — rare
Players can't cast spells with the same name as a nontoken permanent.
Players can't play nonbasic lands with the same name as a nontoken permanent.

## Sculpted Perfection
{2}{W}{B} — Enchantment — uncommon
When this enchantment enters, incubate 2. (Create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
Phyrexians you control get +1/+1.

## Combustible Gearhulk
{4}{R}{R} — Artifact Creature — Construct — 6/6 — mythic
First strike
When this creature enters, target opponent may have you draw three cards. If the player doesn't, you mill three cards, then this creature deals damage to that player equal to the total mana value of those cards.

## Font of Fortunes
{1}{U} — Enchantment — common
{1}{U}, Sacrifice this enchantment: Draw two cards.

## Doomed Dissenter
{1}{B} — Creature — Human — 1/1 — common
When this creature dies, create a 2/2 black Zombie creature token.

## Red Mana Battery
{4} — Artifact — rare
{2}, {T}: Put a charge counter on this artifact.
{T}, Remove any number of charge counters from this artifact: Add {R}, then add an additional {R} for each charge counter removed this way.

## Converter Beast
{3}{G} — Creature — Phyrexian Beast — 0/1 — common
When this creature enters, incubate 5. (Create an Incubator token with five +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

## Suspended Sentence
{3}{B} — Instant — rare
Destroy target creature an opponent controls. That player loses 3 life. Exile Suspended Sentence with three time counters on it.
Suspend 3—{1}{B} (Rather than cast this card from your hand, you may pay {1}{B} and exile it with three time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

## Ollenbock Escort
{W} — Creature — Human Cleric — 1/1 — uncommon
Vigilance
Sacrifice this creature: Target creature you control with a +1/+1 counter on it gains lifelink and indestructible until end of turn.

## Archmage of Runes
{3}{U}{U} — Creature — Giant Wizard — 3/6 — rare
Instant and sorcery spells you cast cost {1} less to cast.
Whenever you cast an instant or sorcery spell, draw a card.

## Kill-Suit Cultist
{R} — Creature — Goblin Berserker — 1/1 — common
This creature attacks each combat if able.
{B}, Sacrifice this creature: The next time damage would be dealt to target creature this turn, destroy that creature instead.

## Cunning Nightbonder
{U/B}{U/B} — Creature — Human Rogue — 2/2 — uncommon
Flash
Spells with flash you cast cost {1} less to cast and can't be countered.

## Vampire Aristocrat
{2}{B} — Creature — Vampire Rogue Noble — 2/2 — common
Sacrifice a creature: This creature gets +2/+2 until end of turn.

## Nivix Guildmage
{U}{R} — Creature — Human Wizard — 2/2 — uncommon
{1}{U}{R}: Draw a card, then discard a card.
{2}{U}{R}: Copy target instant or sorcery spell you control. You may choose new targets for the copy.

## Grim Draugr
{2}{B} — Snow Creature — Zombie Berserker — 3/2 — common
{1}{S}: This creature gets +1/+0 and gains menace until end of turn. (It can't be blocked except by two or more creatures. {S} can be paid with one mana from a snow source.)

## Scuttling Doom Engine
{6} — Artifact Creature — Construct — 6/6 — rare
This creature can't be blocked by creatures with power 2 or less.
When this creature dies, it deals 6 damage to target opponent or planeswalker.

## Storm Caller
{2}{R} — Creature — Ogre Shaman — 3/2 — common
When this creature enters, it deals 2 damage to each opponent.

## Overcharged Amalgam
{2}{U}{U} — Creature — Zombie Horror — 3/3 — rare
Flash
Flying
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, counter target spell, activated ability, or triggered ability.

## Ramosian Lieutenant
{1}{W} — Creature — Human Rebel — 1/2 — common
{4}, {T}: Search your library for a Rebel permanent card with mana value 3 or less, put it onto the battlefield, then shuffle.

## Jeska, Warrior Adept
{2}{R}{R} — Legendary Creature — Human Barbarian Warrior — 3/1 — rare
First strike, haste
{T}: Jeska deals 1 damage to any target.

## Verdant Haven
{2}{G} — Enchantment — Aura — common
Enchant land
When this Aura enters, you gain 2 life.
Whenever enchanted land is tapped for mana, its controller adds an additional one mana of any color.

## Inspired Ultimatum
{U}{U}{R}{R}{R}{W}{W} — Sorcery — rare
Target player gains 5 life, Inspired Ultimatum deals 5 damage to any target, then you draw five cards.

## Sakura-Tribe Elder
{1}{G} — Creature — Snake Shaman — 1/1 — common
Sacrifice this creature: Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

## Lion Umbra
{G}{G} — Enchantment — Aura — uncommon
Enchant modified creature (Equipment, Auras its controller controls, and counters are modifications.)
Enchanted creature gets +3/+3 and has reach and vigilance.
Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

## Unsummon
{U} — Instant — common
Return target creature to its owner's hand.

## Appeal to Eirdu
{3}{W} — Instant — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
One or two target creatures each get +2/+1 until end of turn.

## Emblazoned Golem
{2} — Artifact Creature — Golem — 1/2 — uncommon
Kicker {X} (You may pay an additional {X} as you cast this spell.)
Spend only colored mana on X. No more than one mana of each color may be spent this way.
If this creature was kicked, it enters with X +1/+1 counters on it.

## Rising Populace
{2}{W} — Creature — Human — 2/2 — common
Whenever another creature or planeswalker you control dies, put a +1/+1 counter on this creature.

## Tenth District Guard
{1}{W} — Creature — Human Soldier — 2/2 — common
When this creature enters, target creature gets +0/+1 until end of turn.

## Greater Auramancy
{1}{W} — Enchantment — rare
Other enchantments you control have shroud. (A permanent with shroud can't be the target of spells or abilities.)
Enchanted creatures you control have shroud.

## Spirit Mascot
{R}{W} — Creature — Spirit Ox — 2/2 — common
Whenever one or more cards leave your graveyard, put a +1/+1 counter on this creature.

## Jackal Familiar
{R} — Creature — Jackal — 2/2 — common
This creature can't attack or block alone.

## Orochi Eggwatcher // Shidako, Broodmistress
{2}{G} — Creature — Snake Shaman // Legendary Creature — Snake Shaman — 1/1 — uncommon
{2}{G}, {T}: Create a 1/1 green Snake creature token. If you control ten or more creatures, flip this creature. // {G}, Sacrifice a creature: Target creature gets +3/+3 until end of turn.

## Song of the Worldsoul
{4}{W}{W} — Enchantment — rare
Whenever you cast a spell, populate. (Create a token that's a copy of a creature token you control.)

## Vorinclex, Monstrous Raider
{4}{G}{G} — Legendary Creature — Phyrexian Praetor — 6/6 — mythic
Trample, haste
If you would put one or more counters on a permanent or player, put twice that many of each of those kinds of counters on that permanent or player instead.
If an opponent would put one or more counters on a permanent or player, they put half that many of each of those kinds of counters on that permanent or player instead, rounded down.

## Funeral Room // Awakening Hall
{2}{B} // {6}{B}{B} — Enchantment — Room // Enchantment — Room — mythic
Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, return all creature cards from your graveyard to the battlefield.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Parallax Dementia
{1}{B} — Enchantment — Aura — common
Enchant creature
Fading 1 (This enchantment enters with one fade counter on it. At the beginning of your upkeep, remove a fade counter from it. If you can't, sacrifice it.)
Enchanted creature gets +3/+2.
When this Aura leaves the battlefield, destroy enchanted creature. That creature can't be regenerated.

## Multani's Acolyte
{G}{G} — Creature — Elf — 2/1 — common
Echo {G}{G} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature enters, draw a card.

## Viashino Sandswimmer
{2}{R}{R} — Creature — Lizard — 3/2 — rare
{R}: Flip a coin. If you win the flip, return this creature to its owner's hand. If you lose the flip, sacrifice this creature.

## Razorfield Ripper
{2}{W} — Artifact Creature — Equipment Rhino — 3/3 — rare
Whenever this creature or equipped creature attacks, you get {E} (an energy counter), then it gets +X/+X until end of turn, where X is the amount of {E} you have.
Reconfigure—Pay {2} or {E}{E}{E}. (Pay {2} or {E}{E}{E}: Attach to target creature you control; or unattach from a creature. Reconfigure only as a sorcery. While attached, this isn't a creature.)

## Relic Robber
{2}{R} — Creature — Goblin Rogue — 2/2 — rare
Haste
Whenever this creature deals combat damage to a player, that player creates a 0/1 colorless Goblin Construct artifact creature token with "This token can't block" and "At the beginning of your upkeep, this token deals 1 damage to you."

## Curse of Fool's Wisdom
{4}{B}{B} — Enchantment — Aura Curse — rare
Enchant player
Whenever enchanted player draws a card, they lose 2 life and you gain 2 life.
Madness {3}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Bellows Lizard
{R} — Creature — Lizard — 1/1 — common
{1}{R}: This creature gets +1/+0 until end of turn.

## Golos, Tireless Pilgrim
{5} — Legendary Artifact Creature — Scout — 3/5 — rare
When Golos enters, you may search your library for a land card, put that card onto the battlefield tapped, then shuffle.
{2}{W}{U}{B}{R}{G}: Exile the top three cards of your library. You may play them this turn without paying their mana costs.

## Decree of Silence
{6}{U}{U} — Enchantment — rare
Whenever an opponent casts a spell, counter that spell and put a depletion counter on this enchantment. If there are three or more depletion counters on this enchantment, sacrifice it.
Cycling {4}{U}{U} ({4}{U}{U}, Discard this card: Draw a card.)
When you cycle this card, you may counter target spell.

## Maelstrom Archangel
{W}{U}{B}{R}{G} — Creature — Angel — 5/5 — mythic
Flying
Whenever this creature deals combat damage to a player, you may cast a spell from your hand without paying its mana cost.

## Pheres-Band Warchief
{3}{G} — Creature — Centaur Warrior — 3/3 — rare
Vigilance, trample
Other Centaur creatures you control get +1/+1 and have vigilance and trample.

## Transgress the Mind
{1}{B} — Sorcery — uncommon
Devoid (This card has no color.)
Target player reveals their hand. You choose a card from it with mana value 3 or greater and exile that card.

## Ragamuffin Raptor
{4}{G} — Creature — Dinosaur — 4/3 — common
When this creature enters, return up to one target creature or Food card from your graveyard to your hand.

## Chrome Replicator
{5} — Artifact Creature — Construct — 4/4 — uncommon
When this creature enters, if you control two or more nonland, nontoken permanents with the same name as one another, create a 4/4 colorless Construct artifact creature token.

## Elvish Pioneer
{G} — Creature — Elf Druid — 1/1 — common
When this creature enters, you may put a basic land card from your hand onto the battlefield tapped.

## Speed, Young Avenger
{1}{R} — Legendary Creature — Mutant Hero — 2/2 — uncommon
Haste
Whenever you cast a noncreature spell, you may pay {1}. When you do, target creature with haste can't be blocked this turn except by creatures with haste.

## Vine Snare
{2}{G} — Instant — common
Prevent all combat damage that would be dealt this turn by creatures with power 4 or less.

## Plow Through
{G} — Sorcery — uncommon
Choose one —
• Target creature you control fights target creature an opponent controls. (Each deals damage equal to its power to the other.)
• Destroy target Vehicle.

## Blightreaper Thallid // Blightsower Thallid
{1}{B} — Creature — Fungus // Creature — Phyrexian Fungus — 2/2 — uncommon
{3}{G/P}: Transform this creature. Activate only as a sorcery. ({G/P} can be paid with either {G} or 2 life.) // When this creature transforms into Blightsower Thallid or dies, create a 1/1 green Phyrexian Saproling creature token.

## Vampire Opportunist
{1}{B} — Creature — Vampire — 2/1 — common
{6}{B}: Each opponent loses 2 life and you gain 2 life.

## Wakandan Drone Flock
{3}{W} — Artifact Creature — Robot — 3/3 — common
Flying
When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Arcades, the Strategist
{1}{G}{W}{U} — Legendary Creature — Elder Dragon — 3/5 — mythic
Flying, vigilance
Whenever a creature you control with defender enters, draw a card.
Each creature you control with defender assigns combat damage equal to its toughness rather than its power and can attack as though it didn't have defender.

## March of the Returned
{3}{B} — Sorcery — common
Return up to two target creature cards from your graveyard to your hand.

## Tui and La, Moon and Ocean
{3}{U} — Legendary Creature — Fish Spirit — 3/3 — rare
Whenever Tui and La become tapped, draw a card.
Whenever Tui and La become untapped, put a +1/+1 counter on them.

## Uncage the Menagerie
{X}{G}{G} — Sorcery — mythic
Search your library for up to X creature cards with different names that each have mana value X, reveal them, put them into your hand, then shuffle.

## Acolyte of the Inferno
{2}{R} — Creature — Human Monk — 3/1 — uncommon
Renown 1 (When this creature deals combat damage to a player, if it isn't renowned, put a +1/+1 counter on it and it becomes renowned.)
Whenever this creature becomes blocked by a creature, it deals 2 damage to that creature.

## Family Reunion
{1}{W} — Instant — common
Choose one —
• Creatures you control get +1/+1 until end of turn.
• Creatures you control gain hexproof until end of turn. (They can't be the targets of spells or abilities your opponents control.)

## Taunting Arbormage
{2}{G} — Creature — Elf Wizard — 2/3 — uncommon
Kicker {3} (You may pay an additional {3} as you cast this spell.)
When this creature enters, if it was kicked, all creatures able to block target creature this turn do so.

## Sliver Gravemother
{W}{U}{B}{R}{G} — Legendary Creature — Sliver — 6/6 — mythic
The "legend rule" doesn't apply to Slivers you control.
Each Sliver creature card in your graveyard has encore {X}, where X is its mana value.
Encore {5} ({5}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Temmet, Naktamun's Will
{2}{W}{U}{B} — Legendary Creature — Zombie Wizard — 4/4 — mythic
Vigilance, menace
Whenever you attack, draw a card, then discard a card.
Whenever you draw a card, Zombies you control get +1/+1 until end of turn.

## Siphon Insight
{U}{B} — Instant — rare
Look at the top two cards of target opponent's library. Exile one of them face down and put the other on the bottom of that library. You may play the exiled card for as long as it remains exiled, and you may spend mana as though it were mana of any color to cast that spell.
Flashback {1}{U}{B}

## Master of Predicaments
{3}{U}{U} — Creature — Sphinx — 4/4 — rare
Flying
Whenever this creature deals combat damage to a player, choose a card in your hand. That player guesses whether the card's mana value is greater than 4. If the player guessed wrong, you may cast the card without paying its mana cost.

## All-Out Assault
{2}{R}{W}{B} — Enchantment — mythic
Creatures you control get +1/+1 and have deathtouch.
When this enchantment enters, if it's your main phase, there is an additional combat phase after this phase followed by an additional main phase. When you next attack this turn, untap each creature you control.

## Grapeshot
{1}{R} — Sorcery — common
Grapeshot deals 1 damage to any target.
Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

## Chronomaton
{1} — Artifact Creature — Golem — 1/1 — uncommon
{1}, {T}: Put a +1/+1 counter on this creature.

## Prowess of the Fair
{1}{B} — Kindred Enchantment — Elf — uncommon
Whenever another nontoken Elf is put into your graveyard from the battlefield, you may create a 1/1 green Elf Warrior creature token.

## Banefire
{X}{R} — Sorcery — rare
Banefire deals X damage to any target.
If X is 5 or more, this spell can't be countered and the damage can't be prevented.

## Purple Worm
{5}{G}{G} — Creature — Worm — 8/7 — uncommon
This spell costs {2} less to cast if a creature died this turn.
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)

## Sylvan Hierophant
{1}{G} — Creature — Human Cleric — 1/2 — uncommon
When this creature dies, exile it, then return another target creature card from your graveyard to your hand.

## Call of the Full Moon
{1}{R} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +3/+2 and has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)
At the beginning of each upkeep, if a player cast two or more spells last turn, sacrifice this Aura.

## Ogre-Head Helm
{1}{R} — Artifact Creature — Equipment Ogre — 2/2 — rare
Equipped creature gets +2/+2.
Whenever this creature or equipped creature deals combat damage to a player, you may sacrifice it. If you do, discard your hand, then draw three cards.
Reconfigure {3} ({3}: Attach to target creature you control; or unattach from a creature. Reconfigure only as a sorcery. While attached, this isn't a creature.)

## Kargan Intimidator
{1}{R} — Creature — Human Warrior — 3/1 — rare
Cowards can't block Warriors.
{1}: Choose one that hasn't been chosen this turn —
• This creature gets +1/+1 until end of turn.
• Target creature becomes a Coward until end of turn.
• Target Warrior gains trample until end of turn.

## Greater Good
{2}{G}{G} — Enchantment — rare
Sacrifice a creature: Draw cards equal to the sacrificed creature's power, then discard three cards.

## Glimmerpost
(no cost) — Land — Locus — common
When this land enters, you gain 1 life for each Locus on the battlefield.
{T}: Add {C}.

## Dread Slag
{3}{B}{R} — Creature — Horror — 9/9 — rare
Trample
This creature gets -4/-4 for each card in your hand.

## Tura Kennerüd, Skyknight
{2}{W}{U}{U} — Legendary Creature — Human Knight — 3/3 — uncommon
Flying
Whenever you cast an instant or sorcery spell, create a 1/1 white Soldier creature token.

## Scion of Oona
{2}{U} — Creature — Faerie Soldier — 1/1 — rare
Flash
Flying
Other Faerie creatures you control get +1/+1.
Other Faeries you control have shroud. (They can't be the targets of spells or abilities.)

## Complicate
{2}{U} — Instant — uncommon
Counter target spell unless its controller pays {3}.
Cycling {2}{U} ({2}{U}, Discard this card: Draw a card.)
When you cycle this card, you may counter target spell unless its controller pays {1}.

## Venom
{1}{G}{G} — Enchantment — Aura — common
Enchant creature
Whenever enchanted creature blocks or becomes blocked by a non-Wall creature, destroy the other creature at end of combat.

## Kalonian Twingrove
{5}{G} — Creature — Treefolk Warrior — */* — rare
Kalonian Twingrove's power and toughness are each equal to the number of Forests you control.
When this creature enters, create a green Treefolk Warrior creature token with "This token's power and toughness are each equal to the number of Forests you control."

## March of the Multitudes
{X}{G}{W}{W} — Instant — mythic
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Create X 1/1 white Soldier creature tokens with lifelink.

## Tidal Courier
{3}{U} — Creature — Merfolk — 1/2 — uncommon
When this creature enters, reveal the top four cards of your library. Put all Merfolk cards revealed this way into your hand and the rest on the bottom of your library in any order.
{3}{U}: This creature gains flying until end of turn.

## Merciless Eternal
{2}{B} — Creature — Zombie Cleric — 2/2 — uncommon
Afflict 2 (Whenever this creature becomes blocked, defending player loses 2 life.)
{2}{B}, Discard a card: This creature gets +2/+2 until end of turn.

## Unexpected Fangs
{1}{B} — Instant — common
Put a +1/+1 counter and a lifelink counter on target creature.

## Tovolar's Huntmaster // Tovolar's Packleader
{4}{G}{G} — Creature — Human Werewolf // Creature — Werewolf — 6/6 — rare
When this creature enters, create two 2/2 green Wolf creature tokens.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever this creature enters or attacks, create two 2/2 green Wolf creature tokens.
{2}{G}{G}: Another target Wolf or Werewolf you control fights target creature you don't control.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Suki, Courageous Rescuer
{1}{W}{W} — Legendary Creature — Human Warrior Ally — 2/4 — rare
Other creatures you control get +1/+0.
Whenever another permanent you control leaves the battlefield during your turn, create a 1/1 white Ally creature token. This ability triggers only once each turn.

## Unlicensed Hearse
{2} — Artifact — Vehicle — */* — rare
{T}: Exile up to two target cards from a single graveyard.
Unlicensed Hearse's power and toughness are each equal to the number of cards exiled with it.
Crew 2

## Stratagem Emulator
{2}{W} — Artifact Creature — Borg — 2/1 — rare
When this creature dies, create X 1/1 colorless Borg artifact creature tokens, where X is its power.

## Immobilizer Eldrazi
{1}{R} — Creature — Eldrazi Drone — 2/1 — uncommon
Devoid (This card has no color.)
{2}{C}: Each creature with toughness greater than its power can't block this turn. ({C} represents colorless mana.)

## Razorlash Transmogrant
{2} — Artifact Creature — Zombie — 3/1 — rare
This creature can't block.
{4}{B}{B}: Return this card from your graveyard to the battlefield with a +1/+1 counter on it. This ability costs {4} less to activate if an opponent controls four or more nonbasic lands.

## Ponyback Brigade
{3}{R}{W}{B} — Creature — Goblin Warrior — 2/2 — common
When this creature enters or is turned face up, create three 1/1 red Goblin creature tokens.
Morph {2}{R}{W}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Sludge Titan
{4}{B/G}{B/G} — Creature — Zombie Giant — 6/6 — rare
Trample
Whenever this creature enters or attacks, mill five cards. You may put a creature card and/or a land card from among them into your hand.

## Aether Spellbomb
{1} — Artifact — common
{U}, Sacrifice this artifact: Return target creature to its owner's hand.
{1}, Sacrifice this artifact: Draw a card.

## Bombard
{2}{R} — Instant — common
Bombard deals 4 damage to target creature.

## Ojutai, Soul of Winter
{5}{W}{U} — Legendary Creature — Dragon — 5/6 — rare
Flying, vigilance
Whenever a Dragon you control attacks, tap target nonland permanent an opponent controls. That permanent doesn't untap during its controller's next untap step.

## Edge of the Divinity
{W/B} — Enchantment — Aura — common
Enchant creature
As long as enchanted creature is white, it gets +1/+2.
As long as enchanted creature is black, it gets +2/+1.

## Discreet Retreat
{3}{B} — Enchantment — Aura — rare
Enchant land
Enchanted land has "{T}: Add two mana of any one color. Spend this mana only to cast outlaw spells or activate abilities of outlaw sources." (Assassins, Mercenaries, Pirates, Rogues, and Warlocks are outlaws.)
Whenever you cast your first outlaw spell each turn, you draw a card and you lose 1 life.

## Sefris of the Hidden Ways
{W}{U}{B} — Legendary Creature — Human Wizard — 2/3 — mythic
Whenever one or more creature cards are put into your graveyard from anywhere, venture into the dungeon. This ability triggers only once each turn. (To venture into the dungeon, enter the first room or advance to the next room.)
Create Undead — Whenever you complete a dungeon, return target creature card from your graveyard to the battlefield.

## Imodane's Recruiter // Train Troops
{2}{R} // {4}{W} — Creature — Human Knight // Sorcery — Adventure — 2/2 — uncommon
When this creature enters, creatures you control get +1/+0 and gain haste until end of turn. // Create two 2/2 white Knight creature tokens with vigilance. (Then exile this card. You may cast the creature later from exile.)

## Rhet-Tomb Mystic
{1}{U} — Creature — Zombie Bird Wizard — 2/1 — rare
Flying
Each creature card in your hand has cycling {1}{U}. ({1}{U}, Discard that card: Draw a card.)

## Gorgon Flail
{2} — Artifact — Equipment — uncommon
Equipped creature gets +1/+1 and has deathtouch. (Any amount of damage it deals to a creature is enough to destroy that creature.)
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Impending Doom
{2}{R} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +3/+3 and attacks each combat if able.
When enchanted creature dies, this Aura deals 3 damage to that creature's controller.

## Hildibrand Manderville // Gentleman's Rise
{1}{W} // {2}{B} — Legendary Creature — Human Detective // Instant — Adventure — 2/2 — rare
Creature tokens you control get +1/+1.
When Hildibrand Manderville dies, you may cast it from your graveyard as an Adventure until the end of your next turn. // Create a 2/2 black Zombie creature token. (Then exile this card. You may cast the creature later from exile.)

## Fountain of Ichor
{3} — Artifact — common
{T}: Add one mana of any color.
{3}: This artifact becomes a 3/3 Dinosaur artifact creature until end of turn.

## Sheltered Aerie
{2}{G} — Enchantment — Aura — common
Enchant land
Enchanted land has "{T}: Add two mana of any one color."

## Geothermal Crevice
(no cost) — Land — common
This land enters tapped.
{T}: Add {R}.
{T}, Sacrifice this land: Add {B}{G}.

## Honor-Worn Shaku
{3} — Artifact — uncommon
{T}: Add {C}.
Tap an untapped legendary permanent you control: Untap this artifact.

## Calix, Guided by Fate
{1}{G}{W} — Legendary Enchantment Creature — Human Druid — 2/2 — mythic
Constellation — Whenever Calix or another enchantment you control enters, put a +1/+1 counter on target creature.
Whenever Calix or an enchanted creature you control deals combat damage to a player, you may create a token that's a copy of a nonlegendary enchantment you control. Do this only once each turn.

## Volatile Chimera
{2}{R} — Creature — Elemental Chimera — 3/2 — rare
Before you shuffle your deck to start the game, you may reveal this card from your deck and exile three or more creature cards you drafted that aren't in your deck.
{1}{R}: Choose a card at random you exiled with cards named Volatile Chimera. This creature becomes a copy of that card, except it has this ability.

## Beast, Erudite Aerialist
{3}{G/U} — Legendary Creature — Mutant Scientist Hero — 3/3 — uncommon
As long as you've put one or more +1/+1 counters on Beast this turn, he has flying.
Whenever Beast deals combat damage to a player, draw a card.

## Carnage Tyrant
{4}{G}{G} — Creature — Dinosaur — 7/6 — mythic
This spell can't be countered.
Trample, hexproof

## Blisterpod
{G} — Creature — Eldrazi Drone — 1/1 — common
Devoid (This card has no color.)
When this creature dies, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."

## Dragon Egg
{2}{R} — Creature — Dragon Egg — 0/2 — common
Defender
When this creature dies, create a 2/2 red Dragon creature token with flying and "{R}: This token gets +1/+0 until end of turn."

## Liliana's Standard Bearer
{2}{B} — Creature — Zombie Knight — 3/1 — rare
Flash
When this creature enters, draw X cards, where X is the number of creatures that died under your control this turn.

## Defibrillating Current
{2/R}{2/W}{2/B} — Sorcery — uncommon
Defibrillating Current deals 4 damage to target creature or planeswalker and you gain 2 life.

## Heronblade Elite
{2}{G} — Creature — Human Warrior — 1/1 — rare
Vigilance
Whenever another Human you control enters, put a +1/+1 counter on this creature.
{T}: Add X mana of any one color, where X is this creature's power.

## Goblin Grenadiers
{3}{R} — Creature — Goblin — 2/2 — uncommon
Whenever this creature attacks and isn't blocked, you may sacrifice it. If you do, destroy target creature and target land.

## Marauding Sphinx
{3}{U}{U} — Creature — Sphinx Rogue — 3/5 — uncommon
Flying, vigilance, ward {2}
Whenever you commit a crime, surveil 2. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## Anointed Procession
{3}{W} — Enchantment — rare
If an effect would create one or more tokens under your control, it creates twice that many of those tokens instead.

## Cabal Patriarch
{3}{B}{B}{B} — Legendary Creature — Human Wizard — 5/5 — uncommon
{2}{B}, Sacrifice a creature: Target creature gets -2/-2 until end of turn.
{2}{B}, Exile a creature card from your graveyard: Target creature gets -2/-2 until end of turn.

## Diviner Spirit
{4}{U} — Creature — Spirit — 2/4 — uncommon
Whenever this creature deals combat damage to a player, you and that player each draw that many cards.

## Shifting Ceratops
{2}{G}{G} — Creature — Dinosaur — 5/4 — rare
This spell can't be countered.
Protection from blue (This creature can't be blocked, targeted, dealt damage, enchanted, or equipped by anything blue.)
{G}: This creature gains your choice of reach, trample, or haste until end of turn.

## Zar Ojanen, Scion of Efrava
{3}{G}{W} — Legendary Creature — Cat Warrior — 4/4 — uncommon
Domain — Whenever Zar Ojanen becomes tapped, put a +1/+1 counter on each creature you control with toughness less than the number of basic land types among lands you control.

## Mockingbird, Ace Agent
{3}{W} — Legendary Creature — Human Spy Hero — 2/2 — uncommon
Double strike
Whenever you cast a spell that targets a creature you control, put a +1/+1 counter on Mockingbird.

## Debris Beetle
{2}{B}{G} — Artifact — Vehicle — 6/6 — rare
Trample
When this Vehicle enters, each opponent loses 3 life and you gain 3 life.
Crew 2

## Confidence from Strength
{2}{G} — Sorcery — common
Target creature gets +4/+4 and gains trample until end of turn. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Forceful Denial
{3}{U}{U} — Instant — common
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
Counter target spell.

## Invasion of Amonkhet // Lazotep Convert
{1}{U}{B} — Battle — Siege // Creature — Zombie — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, each player mills three cards, then each opponent discards a card and you draw a card. (To mill three cards, a player puts the top three cards of their library into their graveyard.) // You may have this creature enter as a copy of any creature card in a graveyard, except it's a 4/4 black Zombie in addition to its other colors and types.

## Vampire Spawn
{2}{B} — Creature — Vampire — 2/3 — common
When this creature enters, each opponent loses 2 life and you gain 2 life.

## Teferi's Reproach
{2}{W} — Instant — rare
Choose target opponent. Until that player's next turn, they gain protection from everything and their life total can't change. All nonland permanents they control phase out. (While they're phased out, they're treated as though they don't exist. They phase in before that player untaps during their next untap step.)
Exile Teferi's Reproach.

## Blessed Defiance
{W} — Instant — common
Target creature you control gets +2/+0 and gains lifelink until end of turn. When that creature dies this turn, create a 1/1 white Spirit creature token with flying.

## Kappa Cannoneer
{5}{U} — Artifact Creature — Turtle Warrior — 4/4 — rare
Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
Ward {4}
Whenever this creature or another artifact you control enters, put a +1/+1 counter on this creature. It can't be blocked this turn.

## Krumar Initiate
{1}{B} — Creature — Human Cleric — 2/2 — uncommon
{X}{B}, {T}, Pay X life: This creature endures X. Activate only as a sorcery. (Put X +1/+1 counters on it or create an X/X white Spirit creature token.)

## Lord Skitter's Butcher
{2}{B} — Creature — Rat Peasant — 2/3 — uncommon
When this creature enters, choose one —
• Create a 1/1 black Rat creature token with "This token can't block."
• You may sacrifice another creature. If you do, scry 2, then draw a card.
• Creatures you control gain menace until end of turn.

## Summon: Primal Garuda
{3}{W} — Enchantment Creature — Saga Harpy — 3/3 — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Aerial Blast — This creature deals 4 damage to target tapped creature an opponent controls.
II, III — Slipstream — Another target creature you control gets +1/+0 and gains flying until end of turn.
Flying

## Chain of Silence
{1}{W} — Instant — uncommon
Prevent all damage target creature would deal this turn. That creature's controller may sacrifice a land of their choice. If the player does, they may copy this spell and may choose a new target for that copy.

## Winter Moon
{2} — Artifact — rare
Players can't untap more than one nonbasic land during their untap steps.

## Ashling's Command
{3}{U}{R} — Kindred Instant — Elemental — rare
Choose two —
• Create a token that's a copy of target Elemental you control.
• Target player draws two cards.
• Ashling's Command deals 2 damage to each creature target player controls.
• Target player creates two Treasure tokens.

## Swooping Pteranodon
{3}{R}{W} — Creature — Dinosaur — 3/3 — rare
Flying, haste
Whenever this creature or another Dinosaur you control with flying enters, gain control of target creature an opponent controls until end of turn. Untap that creature. It gains flying and haste until end of turn. At the beginning of the next end step, target land deals 3 damage to that creature.

## Bramblefort Fink
{1}{G} — Creature — Ouphe — 2/2 — uncommon
{8}: This creature has base power and toughness 10/10 until end of turn. Activate only if you control an Oko planeswalker.

## Centaur Vinecrasher
{3}{G} — Creature — Plant Centaur — 1/1 — rare
Trample
This creature enters with a number of +1/+1 counters on it equal to the number of land cards in all graveyards.
Whenever a land card is put into a graveyard from anywhere, you may pay {G}{G}. If you do, return this card from your graveyard to your hand.

## Resourceful Return
{1}{B} — Sorcery — common
Return target creature card from your graveyard to your hand. If you control an artifact, draw a card.

## Temporal Fissure
{4}{U} — Sorcery — common
Return target permanent to its owner's hand.
Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

## Kodama of the South Tree
{2}{G}{G} — Legendary Creature — Spirit — 4/4 — rare
Whenever you cast a Spirit or Arcane spell, each other creature you control gets +1/+1 and gains trample until end of turn.

## King Macar, the Gold-Cursed
{2}{B}{B} — Legendary Creature — Human Noble — 2/3 — rare
Inspired — Whenever King Macar becomes untapped, you may exile target creature. If you do, create a Gold token. (It's an artifact with "Sacrifice this token: Add one mana of any color.")

## Credit Voucher
{2} — Artifact — uncommon
{2}, {T}, Sacrifice this artifact: Shuffle any number of cards from your hand into your library, then draw that many cards.

## Qala, Ajani's Pridemate
{3}{W} — Legendary Creature — Cat Warrior — 3/3 — uncommon
Whenever Qala attacks, other attacking creatures you control get +X/+0 until end of turn, where X is the number of counters on Qala.
Whenever you gain life, put a +1/+1 counter on Qala.
{3}{W}: You gain 1 life.

## Scytheclaw Raptor
{2}{R} — Creature — Dinosaur — 4/3 — uncommon
Whenever a player casts a spell, if it's not their turn, this creature deals 4 damage to them.

## Broadside Barrage
{1}{U}{R} — Instant — uncommon
Broadside Barrage deals 5 damage to target creature or planeswalker. Draw a card, then discard a card.

## Grave Exchange
{4}{B}{B} — Sorcery — common
Return target creature card from your graveyard to your hand. Target player sacrifices a creature of their choice.
