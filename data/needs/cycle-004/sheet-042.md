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

## Narset, Enlightened Exile
{1}{U}{R}{W} — Legendary Creature — Human Monk — 3/4 — mythic
Creatures you control have prowess.
Whenever Narset attacks, exile target noncreature, nonland card with mana value less than Narset's power from a graveyard and copy it. You may cast the copy without paying its mana cost.

## Quickbeam, Upstart Ent
{4}{G}{G} — Legendary Creature — Treefolk — 5/6 — uncommon
Whenever Quickbeam or another Treefolk you control enters, up to two target creatures each get +2/+2 and gain trample until end of turn.

## Crucible of Fire
{3}{R} — Enchantment — rare
Dragon creatures you control get +3/+3.

## U.S.S. Voyager, Lone Wanderer
{3}{G} — Legendary Artifact — Spacecraft — 3/3 — uncommon
When U.S.S. Voyager enters, reveal cards from the top of your library until you reveal two land cards. Put those land cards onto the battlefield tapped and the rest on the bottom of your library in a random order.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 8+.)
8+ | Flying, vigilance

## Confessor
{W} — Creature — Human Cleric — 1/1 — common
Whenever a player discards a card, you may gain 1 life.

## Gideon, the Oathsworn
{4}{W}{W} — Legendary Planeswalker — Gideon — mythic
Whenever you attack with two or more non-Gideon creatures, put a +1/+1 counter on each of those creatures.
+2: Until end of turn, Gideon becomes a 5/5 white Soldier creature that's still a planeswalker. Prevent all damage that would be dealt to him this turn. (He can't attack if he was cast this turn.)
−9: Exile Gideon and each creature your opponents control.

## Emissary of Sunrise
{2}{W} — Creature — Human Cleric — 2/1 — uncommon
First strike
When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Pillar of Light
{2}{W} — Instant — common
Exile target creature with toughness 4 or greater.

## Gruesome Slaughter
{6} — Sorcery — rare
Until end of turn, colorless creatures you control gain "{T}: This creature deals damage equal to its power to target creature."

## General Thunderbolt Ross
{W} — Legendary Creature — Human Soldier — 1/1 — uncommon
First strike
Battalion — Whenever General Thunderbolt Ross and at least two other creatures attack, attacking creatures get +1/+0 until end of turn.

## Stern Lesson
{2}{U} — Instant — common
Draw two cards, then discard a card. Create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

## Kolodin, Triumph Caster
{R}{W} — Legendary Creature — Human Pilot — 2/3 — rare
Mounts and Vehicles you control have haste.
Whenever a Mount you control enters, it becomes saddled until end of turn.
Whenever a Vehicle you control enters, it becomes an artifact creature until end of turn.

## Liliana's Other Contract // Liliana's Undead Minion
{4}{B} — Enchantment // Legendary Planeswalker — You — rare
When Liliana's Other Contract enters the battlefield, you draw three cards and you lose 3 life.
If you would lose the game, instead exile Liliana's Other Contract, then return it to the battlefield transformed under your control. // You can't lose the game.
+1: Each opponent loses 1 life.
−4: Destroy target creature.

## Mu Yanling, Celestial Wind
{4}{U}{U} — Legendary Planeswalker — Yanling — mythic
+1: Until your next turn, up to one target creature gets -5/-0.
−3: Return up to two target creatures to their owners' hands.
−7: Creatures you control with flying get +5/+5 until end of turn.

## Captain America, First Avenger
{R}{W}{U} — Legendary Creature — Human Soldier Hero — 4/4 — mythic
Throw ... — {3}, Unattach an Equipment from Captain America: He deals damage equal to that Equipment's mana value divided as you choose among one, two, or three targets.
... Catch — At the beginning of combat on your turn, attach up to one target Equipment you control to Captain America.

## Tetzimoc, Primal Death
{4}{B}{B} — Legendary Creature — Elder Dinosaur — 6/6 — rare
Deathtouch
{B}, Reveal this card from your hand: Put a prey counter on target creature. Activate only during your turn.
When Tetzimoc enters, destroy each creature your opponents control with a prey counter on it.

## Ether
{3}{U} — Artifact — uncommon
{T}, Exile this artifact: Add {U}. When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.

## Take Flight
{3}{U} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +1/+0 and has flying and "Whenever this creature attacks, draw a card."

## Absorbing Man
{1}{G}{U} — Legendary Creature — Human Villain — 4/4 — rare
Vigilance
At the beginning of your first main phase, until your next turn, Absorbing Man becomes a copy of up to one target artifact, non-Aura enchantment, or land, except his name is Absorbing Man, he's a legendary 4/4 Human Villain creature in addition to his other types, and he has vigilance.

## Brigone, Soldier of Meletis
{1}{W} — Legendary Creature — Human Soldier — 2/2 — rare
Vigilance
Heroic — Whenever you cast a spell that targets Brigone, put a +1/+1 counter on Brigone.
{T}, Remove a +1/+1 counter from Brigone: Draw a card.

## Haunted Hellride
{1}{U}{B} — Artifact — Vehicle — 3/3 — uncommon
Whenever you attack, target creature you control gets +1/+0 and gains deathtouch until end of turn. Untap it.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Rakdos Keyrune
{3} — Artifact — uncommon
{T}: Add {B} or {R}.
{B}{R}: This artifact becomes a 3/1 black and red Devil artifact creature with first strike until end of turn.

## Ossuary Rats
{5}{B} — Creature — Rat — 3/2 — common
When this creature enters, it deals X damage to target creature or planeswalker an opponent controls, where X is the number of creature cards in your graveyard.

## Donatello, Rad Scientist
{5}{U} — Legendary Creature — Mutant Ninja Turtle — 5/6 — mythic
Vigilance (Attacking doesn't cause this creature to tap.)
When Donatello enters, tap up to three target creatures your opponents control. Put a stun counter on each of them. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Murderous Redcap
{2}{B/R}{B/R} — Creature — Goblin Assassin — 2/2 — uncommon
When this creature enters, it deals damage equal to its power to any target.
Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## The Trickster-God's Heist
{2}{U}{B} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — You may exchange control of two target creatures.
II — You may exchange control of two target nonbasic, noncreature permanents that share a card type.
III — Target player loses 3 life and you gain 3 life.

## Dropkick Bomber
{2}{R} — Creature — Goblin Warrior — 2/3 — rare
Other Goblins you control get +1/+1.
{R}: Until end of turn, another target Goblin you control gains flying and "When this creature deals combat damage, sacrifice it."

## Silver Myr
{2} — Artifact Creature — Myr — 1/1 — common
{T}: Add {U}.

## Rally the Ranks
{1}{W} — Enchantment — rare
As this enchantment enters, choose a creature type.
Creatures you control of the chosen type get +1/+1.

## Heart Sliver
{1}{R} — Creature — Sliver — 1/1 — common
All Sliver creatures have haste.

## Mox Opal
{0} — Legendary Artifact — mythic
Metalcraft — {T}: Add one mana of any color. Activate only if you control three or more artifacts.

## Pollywog Prodigy
{1}{U} — Creature — Frog Wizard — 1/3 — rare
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
Whenever an opponent casts a noncreature spell with mana value less than this creature's power, draw a card.

## Spinewoods Armadillo
{4}{G}{G} — Creature — Armadillo — 7/7 — uncommon
Reach
Ward {3} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {3}.)
{1}{G}, Discard this card: Search your library for a basic land card or a Desert card, reveal it, put it into your hand, then shuffle. You gain 3 life.

## Splendor Mare
{2}{W} — Creature — Elk Unicorn — 3/3 — uncommon
Lifelink
Cycling {1}{W} ({1}{W}, Discard this card: Draw a card.)
When you cycle this card, put a lifelink counter on target creature you control.

## Harvester Druid
{1}{G} — Creature — Human Druid — 1/1 — common
{T}: Add one mana of any color that a land you control could produce.

## Gargos, Vicious Watcher
{3}{G}{G}{G} — Legendary Creature — Hydra — 8/7 — rare
Vigilance
Hydra spells you cast cost {4} less to cast.
Whenever a creature you control becomes the target of a spell, Gargos fights up to one target creature you don't control.

## Conclave Naturalists
{4}{G} — Creature — Dryad — 4/4 — common
When this creature enters, you may destroy target artifact or enchantment.

## Leshrac's Rite
{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has swampwalk. (It can't be blocked as long as defending player controls a Swamp.)

## Sydri, Galvanic Genius
{W}{U}{B} — Legendary Creature — Human Artificer — 2/2 — mythic
{U}: Target noncreature artifact becomes an artifact creature with power and toughness each equal to its mana value until end of turn.
{W}{B}: Target artifact creature gains deathtouch and lifelink until end of turn.

## Deepway Navigator
{W}{U} — Creature — Merfolk Wizard — 2/2 — rare
Flash
When this creature enters, untap each other Merfolk you control.
As long as you attacked with three or more Merfolk this turn, Merfolk you control get +1/+0.

## Reincarnation
{1}{G}{G} — Instant — uncommon
Choose target creature. When that creature dies this turn, return a creature card from its owner's graveyard to the battlefield under the control of that creature's owner.

## Corrupted Conscience
{3}{U}{U} — Enchantment — Aura — uncommon
Enchant creature
You control enchanted creature.
Enchanted creature has infect. (It deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

## Dragonkin Berserker
{1}{R} — Creature — Human Berserker — 2/2 — rare
First strike
Boast abilities you activate cost {1} less to activate for each Dragon you control.
Boast — {4}{R}: Create a 5/5 red Dragon creature token with flying. (Activate only if this creature attacked this turn and only once each turn.)

## On the Shoulders of Giants
{2}{U} — Enchantment — rare
Historic creatures you control have flying. (Artifacts, legendaries, and Sagas are historic.)

## Aether Tunnel
{1}{U} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +1/+0 and can't be blocked.

## Wretched Anurid
{1}{B} — Creature — Zombie Frog Beast — 3/3 — common
Whenever another creature enters, you lose 1 life.

## Crawl from the Cellar
{B} — Sorcery — common
Return target creature card from your graveyard to your hand. Put a +1/+1 counter on up to one target Zombie you control.
Flashback {3}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Nirkana Assassin
{2}{B} — Creature — Vampire Assassin Ally — 2/3 — common
Whenever you gain life, this creature gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy it.)

## Bard, King of Dale
{4}{W}{U} — Legendary Creature — Human Noble Archer — 3/5 — mythic
Reach, vigilance
If you would draw a card except the first one you draw in each of your draw steps, draw two cards instead.
If one or more tokens would be created under your control, twice that many of those tokens are created instead.

## Dross Scorpion
{4} — Artifact Creature — Scorpion — 3/1 — common
Whenever this creature or another artifact creature dies, you may untap target artifact.

## Phyrexian Totem
{3} — Artifact — uncommon
{T}: Add {B}.
{2}{B}: This artifact becomes a 5/5 black Phyrexian Horror artifact creature with trample until end of turn.
Whenever this permanent is dealt damage, if it's a creature, sacrifice that many permanents.

## Thor, God of Thunder
{3}{R}{R} — Legendary Creature — God Warrior Hero — 5/5 — mythic
Flying
When Thor enters, exile target Equipment, instant, or sorcery card from your graveyard. Until the end of your next turn, you may play that card.
Whenever you cast a noncreature spell, Thor deals damage equal to that spell's mana value to any target.

## Sagu Wildling // Roost Seek
{4}{G} // {G} — Creature — Dragon // Sorcery — Omen — 3/3 — common
Flying
When this creature enters, you gain 3 life. // Search your library for a basic land card, reveal it, put it into your hand, then shuffle. (Also shuffle this card.)

## Pyretic Charge
{4}{R} — Sorcery — rare
Discard your hand, then draw four cards. For each card discarded this way, creatures you control get +1/+0 until end of turn.
Plot {3}{R} (You may pay {3}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Bilbo, Birthday Celebrant
{W}{B}{G} — Legendary Creature — Halfling Rogue — 2/3 — rare
If you would gain life, you gain that much life plus 1 instead.
{2}{W}{B}{G}, {T}, Exile Bilbo: Search your library for any number of creature cards, put them onto the battlefield, then shuffle. Activate only if you have 111 or more life.

## Vivi Ornitier
{1}{U}{R} — Legendary Creature — Wizard — 0/3 — mythic
{0}: Add X mana in any combination of {U} and/or {R}, where X is Vivi Ornitier's power. Activate only during your turn and only once each turn.
Whenever you cast a noncreature spell, put a +1/+1 counter on Vivi Ornitier and it deals 1 damage to each opponent.

## Aqueous Form
{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't be blocked.
Whenever enchanted creature attacks, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Jandor's Saddlebags
{2} — Artifact — rare
{3}, {T}: Untap target creature.

## Unruly Krasis
{1}{G}{U} — Creature — Shark Octopus Lizard — 4/4 — rare
Trample
Whenever this creature attacks, you may have the base power and toughness of another target creature you control become X/X until end of turn, where X is this creature's power.
{3}{G}{U}: Adapt 3. (If this creature has no +1/+1 counters on it, put three +1/+1 counters on it.)

## Restore with Empathy
{2}{G} — Instant — uncommon
Return target permanent card from your graveyard to your hand. You gain 4 life.

## Fascination
{X}{U}{U} — Sorcery — uncommon
Choose one —
• Each player draws X cards.
• Each player mills X cards.

## Hoverstone Pilgrim
{5} — Artifact Creature — Golem — 2/5 — uncommon
Flying
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
{2}: Put target card from a graveyard on the bottom of its owner's library.

## Deliver Unto Evil
{2}{B} — Sorcery — rare
Choose up to four target cards in your graveyard. If you control a Bolas planeswalker, return those cards to your hand. Otherwise, an opponent chooses two of them. Leave the chosen cards in your graveyard and put the rest into your hand.
Exile Deliver Unto Evil.

## Compass Gnome
{2} — Artifact Creature — Gnome — 2/1 — common
When this creature enters, you may search your library for a basic land card or Cave card, reveal it, then shuffle and put that card on top.

## Gavi, Nest Warden
{2}{U}{R}{W} — Legendary Creature — Human Shaman — 2/5 — mythic
You may pay {0} rather than pay the cycling cost of the first card you cycle each turn.
Whenever you draw your second card each turn, create a 2/2 red and white Dinosaur Cat creature token.

## Khenra Scrapper
{2}{R} — Creature — Jackal Warrior — 2/3 — common
Menace
You may exert this creature as it attacks. When you do, it gets +2/+0 until end of turn. (An exerted creature won't untap during your next untap step.)

## Grollub
{2}{B} — Creature — Beast — 3/3 — common
Whenever this creature is dealt damage, each opponent gains that much life.

## Soothing Balm
{1}{W} — Instant — common
Target player gains 5 life.

## Self-Destruct
{1}{R} — Instant — uncommon
Target creature you control deals X damage to any other target and X damage to itself, where X is its power.

## Pest Rescuer
{2}{G} — Creature — Dryad Druid — 2/2 — rare
At the beginning of each upkeep, if you don't control a Pest creature token, create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."
If you would gain life, you gain that much life plus 1 instead.

## Stirring Hopesinger
{2}{W} — Creature — Bird Bard — 1/3 — rare
Flying, lifelink
Repartee — Whenever you cast an instant or sorcery spell that targets a creature, put a +1/+1 counter on each creature you control.

## Debtors' Knell
{4}{W/B}{W/B}{W/B} — Enchantment — rare
({W/B} can be paid with either {W} or {B}.)
At the beginning of your upkeep, put target creature card from a graveyard onto the battlefield under your control.

## Kiora, the Crashing Wave
{2}{G}{U} — Legendary Planeswalker — Kiora — mythic
+1: Until your next turn, prevent all damage that would be dealt to and dealt by target permanent an opponent controls.
−1: Draw a card. You may play an additional land this turn.
−5: You get an emblem with "At the beginning of your end step, create a 9/9 blue Kraken creature token."

## Illicit Masquerade
{3}{B} — Enchantment — rare
Flash
When this enchantment enters, put an impostor counter on each creature you control.
Whenever a creature you control with an impostor counter on it dies, exile it. Return up to one other target creature card from your graveyard to the battlefield.

## Burning Prophet
{1}{R} — Creature — Human Wizard — 1/3 — common
Whenever you cast a noncreature spell, this creature gets +1/+0 until end of turn, then scry 1.

## Femeref Enchantress
{G}{W} — Creature — Human Druid — 1/2 — rare
Whenever an enchantment is put into a graveyard from the battlefield, draw a card.

## Wellgabber Apothecary
{4}{W} — Creature — Merfolk Cleric — 2/3 — common
{1}{W}: Prevent all damage that would be dealt to target tapped Merfolk or Kithkin creature this turn.

## Venerable Monk
{2}{W} — Creature — Human Monk Cleric — 2/2 — common
When this creature enters, you gain 2 life.

## Intrepid Tenderfoot
{1}{G} — Creature — Insect Citizen — 2/2 — common
{3}: Put a +1/+1 counter on this creature. Activate only as a sorcery.

## Cinder Cloud
{3}{R}{R} — Instant — uncommon
Destroy target creature. If a white creature dies this way, Cinder Cloud deals damage to that creature's controller equal to the creature's power.

## Éowyn, Shieldmaiden
{2}{U}{R}{W} — Legendary Creature — Human Knight — 5/4 — mythic
First strike
At the beginning of combat on your turn, if another Human entered the battlefield under your control this turn, create two 2/2 red Human Knight creature tokens with trample and haste. Then if you control six or more Humans, draw a card.

## Pious Wayfarer
{W} — Creature — Human Scout — 1/2 — common
Constellation — Whenever an enchantment you control enters, target creature gets +1/+1 until end of turn.

## Slaughter Pact
{0} — Instant — rare
Destroy target nonblack creature.
At the beginning of your next upkeep, pay {2}{B}. If you don't, you lose the game.

## Barge In
{R} — Instant — common
Target attacking creature gets +2/+2 until end of turn. Each attacking non-Human creature gains trample until end of turn.

## War Report
{3}{W} — Instant — common
You gain life equal to the number of creatures on the battlefield plus the number of artifacts on the battlefield.

## Warrior Angel
{4}{W}{W} — Creature — Angel Warrior — 3/4 — rare
Flying
Whenever this creature deals damage, you gain that much life.

## Heart-Piercer Manticore
{2}{R}{R} — Creature — Manticore — 4/3 — rare
When this creature enters, you may sacrifice another creature. When you do, this creature deals damage equal to that creature's power to any target.
Embalm {5}{R} ({5}{R}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a white Zombie Manticore with no mana cost. Embalm only as a sorcery.)

## Goblin Guide
{R} — Creature — Goblin Scout — 2/2 — rare
Haste
Whenever this creature attacks, defending player reveals the top card of their library. If it's a land card, that player puts it into their hand.

## Incendiary Sabotage
{2}{R}{R} — Instant — uncommon
As an additional cost to cast this spell, sacrifice an artifact.
Incendiary Sabotage deals 3 damage to each creature.

## Glimpse the Future
{2}{U} — Sorcery — uncommon
Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

## Roar of Reclamation
{5}{W}{W} — Sorcery — rare
Each player returns all artifact cards from their graveyard to the battlefield.

## Emrakul's Messenger
{1}{U} — Creature — Eldrazi Faerie Rogue — 2/1 — uncommon
Devoid (This card has no color.)
Flying
Whenever you draw your second card each turn, create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

## Comeuppance
{3}{W} — Instant — rare
Prevent all damage that would be dealt to you and planeswalkers you control this turn by sources you don't control. If damage from a creature source is prevented this way, Comeuppance deals that much damage to that creature. If damage from a noncreature source is prevented this way, Comeuppance deals that much damage to the source's controller.

## Casey Jones, Jury-Rig Justiciar
{1}{R} — Legendary Creature — Human Berserker — 2/1 — uncommon
Haste
When Casey Jones enters, look at the top four cards of your library. You may reveal an artifact card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Shambling Suit
{3} — Artifact Creature — Construct — */3 — uncommon
Shambling Suit's power is equal to the number of artifacts and/or enchantments you control.

## Bitterblossom
{1}{B} — Kindred Enchantment — Faerie — mythic
At the beginning of your upkeep, you lose 1 life and create a 1/1 black Faerie Rogue creature token with flying.

## Quicken
{U} — Instant — uncommon
The next sorcery spell you cast this turn can be cast as though it had flash. (It can be cast any time you could cast an instant.)
Draw a card.

## Armillary Sphere
{2} — Artifact — common
{2}, {T}, Sacrifice this artifact: Search your library for up to two basic land cards, reveal them, put them into your hand, then shuffle.

## Steelburr Champion
{2}{W} — Creature — Mouse Soldier — 1/1 — rare
Offspring {1}{W} (You may pay an additional {1}{W} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
Vigilance
Whenever an opponent casts a noncreature spell, put a +1/+1 counter on this creature.

## Nylea's Intervention
{X}{G}{G} — Sorcery — rare
Choose one —
• Search your library for up to X land cards, reveal them, put them into your hand, then shuffle.
• Nylea's Intervention deals twice X damage to each creature with flying.

## Arbiter of Woe
{4}{B}{B} — Creature — Demon — 5/4 — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Flying
When this creature enters, each opponent discards a card and loses 2 life. You draw a card and gain 2 life.

## Champion's Victory
{U} — Instant — uncommon
Cast this spell only during the declare attackers step and only if you've been attacked this step.
Return target attacking creature to its owner's hand.

## Cephalid Illusionist
{1}{U} — Creature — Octopus Wizard — 1/1 — uncommon
Whenever this creature becomes the target of a spell or ability, mill three cards.
{2}{U}, {T}: Prevent all combat damage that would be dealt to and dealt by target creature you control this turn.

## Lullmage's Domination
{X}{U}{U}{U} — Sorcery — uncommon
This spell costs {3} less to cast if it targets a creature whose controller has eight or more cards in their graveyard.
Gain control of target creature with mana value X.

## Vigor Mortis
{2}{B}{B} — Sorcery — uncommon
Return target creature card from your graveyard to the battlefield. If {G} was spent to cast this spell, that creature enters with an additional +1/+1 counter on it.

## Marshaling Cry
{1}{W}{W} — Sorcery — common
Creatures you control get +1/+1 and gain vigilance until end of turn.
Cycling {2} ({2}, Discard this card: Draw a card.)
Flashback {3}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Hurkyl, Master Wizard
{1}{U}{U} — Legendary Creature — Human Wizard Advisor — 2/4 — rare
At the beginning of your end step, if you've cast a noncreature spell this turn, reveal the top five cards of your library. For each card type among noncreature spells you've cast this turn, you may put a card of that type from among the revealed cards into your hand. Put the rest on the bottom of your library in a random order.

## Tangle Kelp
{U} — Enchantment — Aura — uncommon
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step if it attacked during its controller's last turn.

## The Beast, Deathless Prince
{2}{B}{R} — Legendary Creature — Demon — 6/6 — rare
When you cast this spell, gain control of target creature until end of turn. Untap it. It gains menace and haste until end of turn.
The Beast enters tapped with six stun counters on it. (If it would become untapped, remove a stun counter from it instead.)
Whenever a creature deals combat damage to its owner, untap The Beast and draw a card.

## Goblin Bushwhacker
{R} — Creature — Goblin Warrior — 1/1 — common
Kicker {R} (You may pay an additional {R} as you cast this spell.)
When this creature enters, if it was kicked, creatures you control get +1/+0 and gain haste until end of turn.

## Multiversal Recruitment
{3}{U} — Sorcery — uncommon
Create a token that's a copy of target creature you control, except it isn't legendary.
Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Zhao, Ruthless Admiral
{2}{B/R}{B/R} — Legendary Creature — Human Soldier — 3/4 — uncommon
Firebending 2 (Whenever this creature attacks, add {R}{R}. This mana lasts until end of combat.)
Whenever you sacrifice another permanent, creatures you control get +1/+0 until end of turn.

## Neoform
{G}{U} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Search your library for a creature card with mana value equal to 1 plus the sacrificed creature's mana value, put that card onto the battlefield with an additional +1/+1 counter on it, then shuffle.

## Bloodchief Ascension
{B} — Enchantment — rare
At the beginning of each end step, if an opponent lost 2 or more life this turn, you may put a quest counter on this enchantment. (Damage causes loss of life.)
Whenever a card is put into an opponent's graveyard from anywhere, if this enchantment has three or more quest counters on it, you may have that player lose 2 life. If you do, you gain 2 life.

## Docent of Perfection // Final Iteration
{3}{U}{U} — Creature — Insect Horror // Creature — Eldrazi Insect — 5/4 — rare
Flying
Whenever you cast an instant or sorcery spell, create a 1/1 blue Human Wizard creature token. Then if you control three or more Wizards, transform this creature. // Flying
Wizards you control get +2/+1 and have flying.
Whenever you cast an instant or sorcery spell, create a 1/1 blue Human Wizard creature token.

## Marsh Casualties
{B}{B} — Sorcery — uncommon
Kicker {3} (You may pay an additional {3} as you cast this spell.)
Creatures target player controls get -1/-1 until end of turn. If this spell was kicked, those creatures get -2/-2 until end of turn instead.

## Wrecking Ball
{2}{B}{R} — Instant — common
Destroy target creature or land.

## Tomb Blade
{4}{B}{B} — Artifact Creature — Necron — 5/4 — rare
Flying
Whenever this creature deals combat damage to a player, that player loses life equal to the number of creatures they control unless they sacrifice a creature of their choice.
Unearth {6}{B}{B}

## Rubblebelt Rioters
{1}{R}{G} — Creature — Human Berserker — 0/4 — uncommon
Haste
Whenever this creature attacks, it gets +X/+0 until end of turn, where X is the greatest power among creatures you control.

## Threnody Singer
{1}{U} — Creature — Siren — 1/3 — uncommon
Flash
Flying
When this creature enters, target creature an opponent controls gets -X/-0 until end of turn, where X is your devotion to blue. (Each {U} in the mana costs of permanents you control counts toward your devotion to blue.)

## You See a Guard Approach
{U} — Instant — common
Choose one —
• Distract the Guard — Tap target creature.
• Hide — Target creature you control gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)

## Thraxodemon
{1}{B} — Creature — Demon — 2/2 — common
{3}, {T}, Sacrifice another creature or artifact: Draw a card.

## Thunderstaff
{3} — Artifact — uncommon
As long as this artifact is untapped, if a creature would deal combat damage to you, prevent 1 of that damage.
{2}, {T}: Attacking creatures get +1/+0 until end of turn.

## Feast of Blood
{1}{B} — Sorcery — uncommon
Cast this spell only if you control two or more Vampires.
Destroy target creature. You gain 4 life.

## Central Elevator // Promising Stairs
{3}{U} // {2}{U} — Enchantment — Room // Enchantment — Room — rare
When you unlock this door, search your library for a Room card that doesn't have the same name as a Room you control, reveal it, put it into your hand, then shuffle.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // At the beginning of your upkeep, surveil 1. You win the game if there are eight or more different names among unlocked doors of Rooms you control.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Macabre Reconstruction
{3}{B} — Sorcery — common
This spell costs {2} less to cast if a creature card was put into your graveyard from anywhere this turn.
Return up to two target creature cards from your graveyard to your hand.

## Wilhelt, the Rotcleaver
{2}{U}{B} — Legendary Creature — Zombie Warrior — 3/3 — mythic
Whenever another Zombie you control dies, if it didn't have decayed, create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)
At the beginning of your end step, you may sacrifice a Zombie. If you do, draw a card.

## Due Diligence
{2}{W} — Enchantment — Aura — common
Enchant creature
When this Aura enters, target creature you control other than enchanted creature gets +2/+2 and gains vigilance until end of turn.
Enchanted creature gets +2/+2 and has vigilance.

## Attune with Aether
{G} — Sorcery — common
Search your library for a basic land card, reveal it, put it into your hand, then shuffle. You get {E}{E} (two energy counters).

## Divine Sacrament
{1}{W}{W} — Enchantment — rare
White creatures get +1/+1.
Threshold — White creatures get an additional +1/+1 as long as there are seven or more cards in your graveyard.

## Futurist Forge
{1}{U} — Artifact — common
When this artifact enters, draw a card.
{3}{U}, Sacrifice this artifact: Draw two cards.

## Planar Engineering
{3}{G} — Sorcery — rare
Sacrifice two lands. Search your library for four basic land cards, put them onto the battlefield tapped, then shuffle.

## Goham Djinn
{5}{B} — Creature — Djinn — 5/5 — uncommon
{1}{B}: Regenerate this creature.
This creature gets -2/-2 as long as black is the most common color among all permanents or is tied for most common.

## Greenhouse // Rickety Gazebo
{2}{G} // {3}{G} — Enchantment — Room // Enchantment — Room — uncommon
Lands you control have "{T}: Add one mana of any color."
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, mill four cards, then return up to two permanent cards from among them to your hand.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Recursive Recruitment
{2}{U}{B} — Sorcery — uncommon
Create two 2/2 colorless Wizard Soldier creature tokens named Cadet. If this spell was cast from a graveyard, put a +1/+1 counter on each of them for every three cards in your graveyard.
Flashback {6}{U}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Voidwielder
{4}{U} — Creature — Human Wizard — 1/4 — common
When this creature enters, you may return target creature to its owner's hand.

## Inside Information
{X}{B}{B} — Sorcery — mythic
Exile the top X cards of target opponent's library. You may play those cards this turn. If you cast a spell this way, pay life equal to its mana value rather than pay its mana cost.

## Toucan-Puffin
{2}{W} — Creature — Bird — 2/2 — common
Flying
When this creature enters, target creature you control gets +2/+0 until end of turn.

## Legion's Initiative
{R}{W} — Enchantment — rare
Red creatures you control get +1/+0.
White creatures you control get +0/+1.
{R}{W}, Exile this enchantment: Exile all creatures you control. At the beginning of the next combat, return those cards to the battlefield under their owner's control and those creatures gain haste until end of turn.

## Selesnya Signet
{2} — Artifact — uncommon
{1}, {T}: Add {G}{W}.

## Imperious Mindbreaker
{1}{U}{U} — Creature — Human Wizard — 1/4 — rare
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as Imperious Mindbreaker is paired with another creature, each of those creatures has "Whenever this creature attacks, each opponent mills cards equal to its toughness."

## Ajani Unyielding
{4}{G}{W} — Legendary Planeswalker — Ajani — mythic
+2: Reveal the top three cards of your library. Put all nonland permanent cards revealed this way into your hand and the rest on the bottom of your library in any order.
−2: Exile target creature. Its controller gains life equal to its power.
−9: Put five +1/+1 counters on each creature you control and five loyalty counters on each other planeswalker you control.

## Destructive Urge
{1}{R}{R} — Enchantment — Aura — uncommon
Enchant creature
Whenever enchanted creature deals combat damage to a player, that player sacrifices a land of their choice.

## Thran Temporal Gateway
{4} — Legendary Artifact — rare
{4}, {T}: You may put a historic permanent card from your hand onto the battlefield. (Artifacts, legendaries, and Sagas are historic.)

## Cyclops Gladiator
{1}{R}{R}{R} — Creature — Cyclops Warrior — 4/4 — rare
Whenever this creature attacks, you may have it deal damage equal to its power to target creature defending player controls. If you do, that creature deals damage equal to its power to this creature.

## Destroy Evil
{1}{W} — Instant — common
Choose one —
• Destroy target creature with toughness 4 or greater.
• Destroy target enchantment.

## Luminous Angel
{4}{W}{W}{W} — Creature — Angel — 4/4 — rare
Flying
At the beginning of your upkeep, you may create a 1/1 white Spirit creature token with flying.

## Mizzium Meddler
{2}{U} — Creature — Vedalken Wizard — 1/4 — rare
Flash (You may cast this spell any time you could cast an instant.)
When this creature enters, you may change a target of target spell or ability to this creature.

## Crystal Slipper
{1}{R} — Artifact — Equipment — common
Equipped creature gets +1/+0 and has haste.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Shu Yun, the Silent Tempest
{2}{U} — Legendary Creature — Human Monk — 3/2 — rare
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever you cast a noncreature spell, you may pay {R/W}{R/W}. If you do, target creature gains double strike until end of turn.

## Tasha Yar, Out of Time
{1}{R} — Legendary Creature — Human Officer — 2/1 — rare
Haste
When Tasha Yar dies, exile the top card of your library. Until the end of your next turn, you may play that card.
{2}{R}, Exile this card from your graveyard: Create a token that's a copy of this card. Sacrifice it at the beginning of the next end step. Activate only as a sorcery.

## Ingenious Skaab
{2}{U} — Creature — Zombie Horror — 2/3 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
{U}: This creature gets +1/-1 until end of turn.

## Rebellion of the Flamekin
{3}{R} — Kindred Enchantment — Elemental — uncommon
Whenever you clash, you may pay {1}. If you do, create a 3/1 red Elemental Shaman creature token. If you won, that token gains haste until end of turn. (This ability triggers after the clash ends.)

## The Indomitable
{2}{U}{U} — Legendary Artifact — Vehicle — 6/6 — rare
Trample
Whenever a creature you control deals combat damage to a player, draw a card.
Crew 3
You may cast this card from your graveyard as long as you control three or more tapped Pirates and/or Vehicles.

## Endless Obedience
{4}{B}{B} — Sorcery — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Put target creature card from a graveyard onto the battlefield under your control.

## Mirri the Cursed
{2}{B}{B} — Legendary Creature — Vampire Cat — 3/2 — rare
Flying, first strike, haste
Whenever Mirri deals combat damage to a creature, put a +1/+1 counter on Mirri.

## Risen Riptide
{2}{U} — Creature — Elemental — 0/5 — common
Whenever you cast a kicked spell, this creature has base power and toughness 5/5 until end of turn.

## Ayula's Influence
{G}{G}{G} — Enchantment — rare
Discard a land card: Create a 2/2 green Bear creature token.

## The Seventh Doctor
{3}{W}{U} — Legendary Creature — Time Lord Doctor — 3/6 — rare
Whenever The Seventh Doctor attacks, choose a card in your hand. Defending player guesses whether that card's mana value is greater than the number of artifacts you control. If they guessed wrong, you may cast it without paying its mana cost. If you don't cast a spell this way, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Ranger's Longbow
{1}{G} — Artifact — Equipment — common
Equipped creature gets +2/+1 and has reach.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Frost Trickster
{2}{U} — Creature — Bird Wizard — 2/2 — common
Flying
When this creature enters, tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.

## Whiplash Trap
{3}{U}{U} — Instant — Trap — common
If an opponent had two or more creatures enter the battlefield under their control this turn, you may pay {U} rather than pay this spell's mana cost.
Return two target creatures to their owners' hands.

## Corpseweft
{2}{B} — Enchantment — rare
{1}{B}, Exile one or more creature cards from your graveyard: Create a tapped X/X black Zombie Horror creature token, where X is twice the number of cards exiled this way.

## Burrowguard Mentor
{G}{W} — Creature — Rabbit Soldier — */* — uncommon
Trample
Burrowguard Mentor's power and toughness are each equal to the number of creatures you control.

## Relentless X-ATM092
{6} — Artifact Creature — Robot Spider — 6/5 — uncommon
This creature can't be blocked except by three or more creatures.
{8}: Return this card from your graveyard to the battlefield tapped with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.)

## Stinkdrinker Daredevil
{2}{R} — Creature — Goblin Rogue — 1/3 — common
Giant spells you cast cost {2} less to cast.

## Angry Rabble
{1}{R} — Creature — Human Citizen — 2/2 — common
Trample
Whenever you cast a spell with mana value 4 or greater, this creature deals 1 damage to each opponent.
{5}{R}: Put two +1/+1 counters on this creature. Activate only as a sorcery.

## Copper Myr
{2} — Artifact Creature — Myr — 1/1 — common
{T}: Add {G}.

## Harvest Hand // Scrounged Scythe
{3} — Artifact Creature — Scarecrow // Artifact — Equipment — 2/2 — common
When this creature dies, return it to the battlefield transformed under your control. // Equipped creature gets +1/+1.
As long as equipped creature is a Human, it has menace. (It can't be blocked except by two or more creatures.)
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Abattoir Ghoul
{3}{B} — Creature — Zombie — 3/2 — uncommon
First strike
Whenever a creature dealt damage by this creature this turn dies, you gain life equal to that creature's toughness.

## Vineshaper Prodigy
{1}{G} — Creature — Elf Druid — 2/2 — common
Kicker {1}{U} (You may pay an additional {1}{U} as you cast this spell.)
When this creature enters, if it was kicked, look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

## Possessed Portal
{8} — Artifact — rare
If a player would draw a card, that player skips that draw instead.
At the beginning of each end step, each player sacrifices a permanent of their choice unless they discard a card.

## Pako, Arcane Retriever
{3}{R}{G} — Legendary Creature — Elemental Dog — 3/3 — mythic
Partner with Haldan, Avid Arcanist
Haste
Whenever Pako attacks, exile the top card of each player's library and put a fetch counter on each of them. Put a +1/+1 counter on Pako for each noncreature card exiled this way.

## Talus Paladin
{3}{W} — Creature — Human Knight Ally — 2/3 — rare
Whenever this creature or another Ally you control enters, you may have Allies you control gain lifelink until end of turn, and you may put a +1/+1 counter on this creature.

## False Memories
{1}{U} — Instant — rare
Mill seven cards. At the beginning of the next end step, exile seven cards from your graveyard.

## Kiora, Master of the Depths
{2}{G}{U} — Legendary Planeswalker — Kiora — mythic
+1: Untap up to one target creature and up to one target land.
−2: Reveal the top four cards of your library. You may put a creature card and/or a land card from among them into your hand. Put the rest into your graveyard.
−8: You get an emblem with "Whenever a creature you control enters, you may have it fight target creature." Then create three 8/8 blue Octopus creature tokens.

## Pensive Professor
{1}{U}{U} — Creature — Human Wizard — 0/2 — rare
Increment (Whenever you cast a spell, if the amount of mana you spent is greater than this creature's power or toughness, put a +1/+1 counter on this creature.)
Whenever one or more +1/+1 counters are put on this creature, draw a card.

## Tin-Wing Chimera
{4} — Artifact Creature — Chimera — 2/2 — uncommon
Flying
Sacrifice this creature: Put a +2/+2 counter on target Chimera creature. It gains flying. (This effect lasts indefinitely.)

## Sandskin
{2}{W} — Enchantment — Aura — common
Enchant creature
Prevent all combat damage that would be dealt to and dealt by enchanted creature.

## Ghost Vacuum
{1} — Artifact — rare
{T}: Exile target card from a graveyard.
{6}, {T}, Sacrifice this artifact: Put each creature card exiled with this artifact onto the battlefield under your control with a flying counter on it. Each of them is a 1/1 Spirit in addition to its other types. Activate only as a sorcery.

## Knight Rampager
{4}{R} — Artifact Creature — Knight — 6/5 — rare
Trample
Frenzied Rampage — At the beginning of combat on your turn, choose an opponent at random. This creature attacks that player this combat if able.
When this creature dies, it deals 4 damage to target opponent chosen at random.

## Vizier of the Scorpion
{2}{B} — Creature — Zombie Wizard — 1/1 — uncommon
When this creature enters, amass Zombies 1. (Put a +1/+1 counter on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)
Zombie tokens you control have deathtouch.

## Glorious Charge
{1}{W} — Instant — common
Creatures you control get +1/+1 until end of turn.

## Thornling
{3}{G}{G} — Creature — Elemental Shapeshifter — 4/4 — mythic
{G}: This creature gains haste until end of turn.
{G}: This creature gains trample until end of turn.
{G}: This creature gains indestructible until end of turn.
{1}: This creature gets +1/-1 until end of turn.
{1}: This creature gets -1/+1 until end of turn.

## Sterling Hound
{3} — Artifact Creature — Dog — 3/2 — common
When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Thief's Knife
{2}{U} — Artifact — Equipment — uncommon
Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
Equipped creature gets +1/+1, has "Whenever this creature deals combat damage to a player, draw a card," and is a Rogue in addition to its other types.
Equip {4}

## Vanquish the Foul
{5}{W} — Sorcery — uncommon
Destroy target creature with power 4 or greater. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Stadium Headliner
{R} — Creature — Goblin Warrior — 1/1 — rare
Mobilize 1 (Whenever this creature attacks, create a tapped and attacking 1/1 red Warrior creature token. Sacrifice it at the beginning of the next end step.)
{1}{R}, Sacrifice this creature: It deals damage equal to the number of creatures you control to target creature.

## Frostfist Strider
{3}{U}{U} — Creature — Elemental Giant — 4/4 — uncommon
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
When this creature enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Beloved Beggar // Generous Soul
{1}{W} — Creature — Human Peasant // Creature — Spirit — 0/4 — uncommon
Disturb {4}{W}{W} (You may cast this card from your graveyard transformed for its disturb cost.) // Flying, vigilance
If Generous Soul would be put into a graveyard from anywhere, exile it instead.

## Marina Vendrell
{W}{U}{B}{R}{G} — Legendary Creature — Human Warlock — 3/5 — rare
When Marina Vendrell enters, reveal the top seven cards of your library. Put all enchantment cards from among them into your hand and the rest on the bottom of your library in a random order.
{T}: Lock or unlock a door of target Room you control. Activate only as a sorcery.

## Nurturing Presence
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature has "Whenever a creature you control enters, this creature gets +1/+1 until end of turn."
When this Aura enters, create a 1/1 white Spirit creature token with flying.

## Treasure Vault
(no cost) — Artifact Land — rare
{T}: Add {C}.
{X}{X}, {T}, Sacrifice this land: Create X Treasure tokens.

## Chupacabra Echo
{2}{B}{B} — Creature — Beast Horror Spirit — 3/2 — uncommon
Fathomless descent — When this creature enters, target creature an opponent controls gets -X/-X until end of turn, where X is the number of permanent cards in your graveyard.

## Beledros Witherbloom
{5}{B}{G} — Legendary Creature — Elder Dragon — 4/4 — mythic
Flying
At the beginning of each upkeep, create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."
Pay 10 life: Untap all lands you control. Activate only once each turn.

## Deathmist Raptor
{1}{G}{G} — Creature — Dinosaur Beast — 3/3 — mythic
Deathtouch
Whenever a permanent you control is turned face up, you may return this card from your graveyard to the battlefield face up or face down.
Megamorph {4}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)

## Wickerbough Elder
{3}{G} — Creature — Treefolk Shaman — 4/4 — common
This creature enters with a -1/-1 counter on it.
{G}, Remove a -1/-1 counter from this creature: Destroy target artifact or enchantment.

## Serendib Efreet
{2}{U} — Creature — Efreet — 3/4 — rare
Flying
At the beginning of your upkeep, this creature deals 1 damage to you.

## River Darter
{2}{U} — Creature — Merfolk Warrior — 2/3 — common
This creature can't be blocked by Dinosaurs.

## Fallowsage
{3}{U} — Creature — Merfolk Wizard — 2/2 — uncommon
Whenever this creature becomes tapped, you may draw a card.

## Vedalken Aethermage
{1}{U} — Creature — Vedalken Wizard — 1/2 — common
Flash (You may cast this spell any time you could cast an instant.)
When this creature enters, return target Sliver to its owner's hand.
Wizardcycling {3} ({3}, Discard this card: Search your library for a Wizard card, reveal it, put it into your hand, then shuffle.)

## Ajani, Caller of the Pride
{1}{W}{W} — Legendary Planeswalker — Ajani — mythic
+1: Put a +1/+1 counter on up to one target creature.
−3: Target creature gains flying and double strike until end of turn.
−8: Create X 2/2 white Cat creature tokens, where X is your life total.

## Ember Weaver
{2}{G} — Creature — Spider — 2/3 — common
Reach (This creature can block creatures with flying.)
As long as you control a red permanent, this creature gets +1/+0 and has first strike.

## Queza, Augur of Agonies
{1}{W}{U}{B} — Legendary Creature — Octopus Advisor — 3/4 — uncommon
Whenever you draw a card, target opponent loses 1 life and you gain 1 life.

## Composer of Spring
{1}{G} — Creature — Satyr Bard — 1/3 — rare
Constellation — Whenever an enchantment you control enters, you may put a land card from your hand onto the battlefield tapped. If you control six or more enchantments, instead you may put a creature or land card from your hand onto the battlefield tapped.

## Silverfur Partisan
{2}{G} — Creature — Wolf Warrior — 2/2 — rare
Trample
Whenever a Wolf or Werewolf you control becomes the target of an instant or sorcery spell, create a 2/2 green Wolf creature token.

## Dai Li Indoctrination
{1}{B} — Sorcery — Lesson — common
Choose one —
• Target opponent reveals their hand. You choose a nonland permanent card from it. That player discards that card.
• Earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

## Bloodshot Cyclops
{5}{R} — Creature — Cyclops Giant — 4/4 — rare
{T}, Sacrifice a creature: This creature deals damage equal to the sacrificed creature's power to any target.

## Gideon's Company
{3}{W} — Creature — Human Soldier — 3/3 — uncommon
Whenever you gain life, put two +1/+1 counters on this creature.
{3}{W}: Put a loyalty counter on target Gideon planeswalker.

## Eon Frolicker
{2}{U}{U} — Creature — Elemental Otter — 5/5 — rare
Flying
When this creature enters, if you cast it, target opponent takes an extra turn after this one. Until your next turn, you and planeswalkers you control gain protection from that player. (You and planeswalkers you control can't be targeted, dealt damage, or enchanted by anything controlled by that player.)

## Troll of Khazad-dûm
{5}{B} — Creature — Troll — 6/5 — common
This creature can't be blocked except by three or more creatures.
Swampcycling {1} ({1}, Discard this card: Search your library for a Swamp card, reveal it, put it into your hand, then shuffle.)

## Shattering Spree
{R} — Sorcery — uncommon
Replicate {R} (When you cast this spell, copy it for each time you paid its replicate cost. You may choose new targets for the copies.)
Destroy target artifact.

## Shark Shredder, Killer Clone
{2}{B}{B} — Legendary Creature — Shark Octopus Ninja — 4/4 — rare
Sneak {3}{B}{B}
First strike
Whenever Shark Shredder deals combat damage to a player, put up to one target creature card from that player's graveyard onto the battlefield under your control. It enters tapped and attacking that player.

## Ballroom
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {W} or {B}.
{4}, {T}: Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Tenacious Underdog
{1}{B} — Creature — Human Warrior — 3/2 — rare
Blitz—{2}{B}{B}, Pay 2 life. (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)
You may cast this card from your graveyard using its blitz ability.

## Nazar, the Velvet Fang
{3}{B} — Legendary Creature — Vampire Warlock — 3/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Whenever you gain life, put a feeding counter on Nazar.
Whenever Nazar attacks, you may remove three feeding counters from it. If you do, you draw three cards and you lose 3 life.

## Torpor Orb
{2} — Artifact — mythic
Creatures entering don't cause abilities to trigger.

## Aeve, Progenitor Ooze
{2}{G}{G}{G} — Legendary Creature — Ooze — 2/2 — rare
Storm (When you cast this spell, copy it for each spell cast before it this turn. Copies become tokens.)
Aeve isn't legendary if it's a token.
Aeve enters with a +1/+1 counter on it for each other Ooze you control.

## Traverse Eternity
{2}{U}{U} — Sorcery — rare
Draw cards equal to the greatest mana value among historic permanents you control. (Artifacts, legendaries, and Sagas are historic.)

## Sugar Rush
{1}{B} — Instant — common
Target creature gets +3/+0 until end of turn.
Draw a card.

## Ivy Seer
{3}{G} — Creature — Elf Wizard — 1/1 — uncommon
{2}{G}, {T}: Reveal any number of green cards in your hand. Target creature gets +X/+X until end of turn, where X is the number of cards revealed this way.

## Genestealer Locus
{3}{U} — Creature — Tyranid Human — 3/3 — uncommon
Neurotraumal Rod — Whenever a creature attacks you, it gets -1/-0 until end of turn.
Whenever a creature attacks one of your opponents, it gets +0/+1 until end of turn.

## Wolfkin Outcast // Wedding Crasher
{5}{G} — Creature — Human Werewolf // Creature — Werewolf — 5/4 — uncommon
This spell costs {2} less to cast if you control a Wolf or Werewolf.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever this creature or another Wolf or Werewolf you control dies, draw a card.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Mighty Leap
{1}{W} — Instant — common
Target creature gets +2/+2 and gains flying until end of turn.

## Goblin Boarders
{2}{R} — Creature — Goblin Pirate — 3/2 — common
Raid — This creature enters with a +1/+1 counter on it if you attacked this turn.

## Lobber Crew
{2}{R} — Creature — Goblin Warrior — 0/4 — common
Defender
{T}: This creature deals 1 damage to each opponent.
Whenever you cast a multicolored spell, untap this creature.

## District Mascot
{G} — Creature — Dog Mount — 0/0 — rare
This creature enters with a +1/+1 counter on it.
{1}{G}, Remove two +1/+1 counters from this creature: Destroy target artifact.
Whenever this creature attacks while saddled, put a +1/+1 counter on it.
Saddle 1

## Donatello, Gadget Master
{2}{U} — Legendary Creature — Mutant Ninja Turtle — 3/2 — rare
Sneak {1}{U} (You may cast this spell for {1}{U} if you also return an unblocked attacker you control to hand during the declare blockers step. He enters tapped and attacking.)
Whenever Donatello deals combat damage to a player, create a token that's a copy of target artifact you control.

## Shredded Sails
{1}{R} — Instant — common
Choose one —
• Destroy target artifact.
• Shredded Sails deals 4 damage to target creature with flying.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Nature's Cloak
{2}{G} — Sorcery — rare
Green creatures you control gain forestwalk until end of turn. (They can't be blocked as long as defending player controls a Forest.)

## Fangren Marauder
{5}{G} — Creature — Beast — 5/5 — common
Whenever an artifact is put into a graveyard from the battlefield, you may gain 5 life.

## Lightkeeper of Emeria
{3}{W} — Creature — Angel — 2/4 — uncommon
Multikicker {W} (You may pay an additional {W} any number of times as you cast this spell.)
Flying
When this creature enters, you gain 2 life for each time it was kicked.

## Wall of Fire
{1}{R}{R} — Creature — Wall — 0/5 — common
Defender (This creature can't attack.)
{R}: This creature gets +1/+0 until end of turn.

## Wings of the Cosmos
{W} — Instant — common
Target creature gets +1/+3 and gains flying until end of turn. Untap it.

## Dragon Roost
{4}{R}{R} — Enchantment — rare
{5}{R}{R}: Create a 5/5 red Dragon creature token with flying. (It can't be blocked except by creatures with flying or reach.)

## Deathcap Marionette
{1}{B} — Creature — Fungus — 1/1 — common
Deathtouch
When this creature enters, you may mill two cards. (You may put the top two cards of your library into your graveyard.)

## Invigorated Rampage
{1}{R} — Instant — uncommon
Choose one —
• Target creature gets +4/+0 and gains trample until end of turn.
• Two target creatures each get +2/+0 and gain trample until end of turn.

## Rootpath Purifier
{3}{G} — Creature — Elf Druid — 3/4 — mythic
Lands you control and land cards in your library are basic.

## Comparative Analysis
{3}{U} — Instant — common
Surge {2}{U} (You may cast this spell for its surge cost if you or a teammate has cast another spell this turn.)
Target player draws two cards.

## Archangel of Strife
{5}{W}{W} — Creature — Angel — 6/6 — rare
Flying
As this creature enters, each player chooses war or peace.
Creatures controlled by players who chose war get +3/+0.
Creatures controlled by players who chose peace get +0/+3.

## Alms Beast
{2}{W}{B} — Creature — Beast — 6/6 — rare
Creatures blocking or blocked by this creature have lifelink.

## Heirloom Mirror // Inherited Fiend
{1}{B} — Artifact // Creature — Demon — uncommon
{1}, {T}, Pay 1 life, Discard a card: Draw a card, mill a card, then put a ritual counter on this artifact. Then if it has three or more ritual counters on it, remove them and transform it. Activate only as a sorcery. // Flying
{2}{B}: Exile target creature card from a graveyard. Put a +1/+1 counter on this creature.

## Automatic Librarian
{3} — Artifact Creature — Construct — 3/2 — common
When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Repudiate // Replicate
{G/U}{G/U} // {1}{G}{U} — Instant // Sorcery — rare
Counter target activated or triggered ability. (Mana abilities can't be targeted.) // Create a token that's a copy of target creature you control.

## Mirror Entity
{2}{W} — Creature — Shapeshifter — 1/1 — rare
Changeling (This card is every creature type.)
{X}: Until end of turn, creatures you control have base power and toughness X/X and gain all creature types.

## Goddric, Cloaked Reveler
{1}{R}{R} — Legendary Creature — Human Noble — 3/3 — rare
Haste
Celebration — As long as two or more nonland permanents entered the battlefield under your control this turn, Goddric is a Dragon with base power and toughness 4/4, flying, and "{R}: Dragons you control get +1/+0 until end of turn." (He loses all other creature types.)

## Zarda, the Power Princess
{3}{W} — Legendary Creature — Human Warrior Hero — 2/4 — uncommon
Flying
Other Heroes you control have exalted. (Whenever a creature you control attacks alone, it gets +1/+1 until end of turn for each instance of exalted among permanents you control.)

## Robotics Mastery
{4}{U} — Enchantment — Aura — uncommon
Flash
Enchant creature
When this Aura enters, create two 1/1 colorless Robot artifact creature tokens with flying.
Enchanted creature gets +2/+2.

## Wilderness Elemental
{1}{R}{G} — Creature — Elemental — */3 — uncommon
Trample
Wilderness Elemental's power is equal to the number of nonbasic lands your opponents control.

## Trap Runner
{2}{W}{W} — Creature — Human Soldier — 2/3 — uncommon
{T}: Target unblocked attacking creature becomes blocked. Activate only during combat after blockers are declared. (This ability works on creatures that can't be blocked.)

## Night of the Sweets' Revenge
{3}{G} — Enchantment — uncommon
When this enchantment enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Foods you control have "{T}: Add {G}."
{5}{G}{G}, Sacrifice this enchantment: Creatures you control get +X/+X until end of turn, where X is the number of Foods you control. Activate only as a sorcery.

## Boulderborn Dragon
{5} — Artifact Creature — Dragon — 3/3 — common
Flying, vigilance
Whenever this creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Opal-Eye, Konda's Yojimbo
{1}{W}{W} — Legendary Creature — Fox Samurai — 1/4 — rare
Defender (This creature can't attack.)
Bushido 1 (Whenever this creature blocks or becomes blocked, it gets +1/+1 until end of turn.)
{T}: The next time a source of your choice would deal damage this turn, that damage is dealt to Opal-Eye instead.
{1}{W}: Prevent the next 1 damage that would be dealt to Opal-Eye this turn.

## Pious Evangel // Wayward Disciple
{2}{W} — Creature — Human Cleric // Creature — Human Cleric — 2/2 — uncommon
Whenever this creature or another creature you control enters, you gain 1 life.
{2}, {T}, Sacrifice another permanent: Transform this creature. // Whenever this creature or another creature you control dies, target opponent loses 1 life and you gain 1 life.

## Iroas's Blessing
{3}{R} — Enchantment — Aura — common
Enchant creature you control
When this Aura enters, it deals 4 damage to target creature or planeswalker an opponent controls.
Enchanted creature gets +1/+1.

## Amrou Scout
{1}{W} — Creature — Kithkin Rebel Scout — 2/1 — common
{4}, {T}: Search your library for a Rebel permanent card with mana value 3 or less, put it onto the battlefield, then shuffle.

## Domri Rade
{1}{R}{G} — Legendary Planeswalker — Domri — mythic
+1: Look at the top card of your library. If it's a creature card, you may reveal it and put it into your hand.
−2: Target creature you control fights another target creature.
−7: You get an emblem with "Creatures you control have double strike, trample, hexproof, and haste."

## Femeref Healer
{1}{W} — Creature — Human Cleric — 1/1 — common
{T}: Prevent the next 1 damage that would be dealt to any target this turn.

## Horned Cheetah
{2}{G}{W} — Creature — Cat — 2/2 — uncommon
Whenever this creature deals damage, you gain that much life.

## Witch Hunt
{4}{R} — Enchantment — rare
Players can't gain life.
At the beginning of your upkeep, this enchantment deals 4 damage to you.
At the beginning of your end step, target opponent chosen at random gains control of this enchantment.

## Once and Future
{3}{G} — Instant — uncommon
Return target card from your graveyard to your hand. Put up to one other target card from your graveyard on top of your library. Exile Once and Future.
Adamant — If at least three green mana was spent to cast this spell, instead return those cards to your hand and exile Once and Future.

## Pilfered Plans
{1}{U}{B} — Sorcery — common
Target player mills two cards. Draw two cards.

## Runo Stromkirk // Krothuss, Lord of the Deep
{1}{U}{B} — Legendary Creature — Vampire Cleric // Legendary Creature — Kraken Horror — 1/4 — rare
Flying
When Runo enters, put up to one target creature card from your graveyard on top of your library.
At the beginning of your upkeep, look at the top card of your library. You may reveal that card. If a creature card with mana value 6 or greater is revealed this way, transform Runo. // Flying
Whenever Krothuss attacks, create a tapped and attacking token that's a copy of another target attacking creature. If that creature is a Kraken, Leviathan, Octopus, or Serpent, create two of those tokens instead.

## Entreat the Angels
{X}{X}{W}{W}{W} — Sorcery — mythic
Create X 4/4 white Angel creature tokens with flying.
Miracle {X}{W}{W} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

## Firehoof Cavalry
{W} — Creature — Human Berserker — 1/1 — common
{3}{R}: This creature gets +2/+0 and gains trample until end of turn.

## Neurok Commando
{1}{U}{U} — Creature — Human Rogue — 2/1 — uncommon
Shroud (This creature can't be the target of spells or abilities.)
Whenever this creature deals combat damage to a player, you may draw a card.

## You Come to a River
{1}{U} — Instant — common
Choose one —
• Fight the Current — Return target nonland permanent to its owner's hand.
• Find a Crossing — Target creature gets +1/+0 until end of turn and can't be blocked this turn.

## Hidden Courtyard
(no cost) — Land — Cave — common
This land enters tapped.
{T}: Add {W}.
{4}{W}, {T}, Sacrifice this land: Discover 4. Activate only as a sorcery. (Exile cards from the top of your library until you exile a nonland card with mana value 4 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Voice of Victory
{1}{W} — Creature — Human Bard — 1/3 — rare
Mobilize 2 (Whenever this creature attacks, create two tapped and attacking 1/1 red Warrior creature tokens. Sacrifice them at the beginning of the next end step.)
Your opponents can't cast spells during your turn.

## Tricorder
{1} — Artifact — Equipment — common
Equipped creature gets +1/+1.
Whenever equipped creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Thassa, Deep-Dwelling
{3}{U} — Legendary Enchantment Creature — God — 6/5 — mythic
Indestructible
As long as your devotion to blue is less than five, Thassa isn't a creature.
At the beginning of your end step, exile up to one other target creature you control, then return that card to the battlefield under your control.
{3}{U}: Tap another target creature.

## Determined Iteration
{1}{R} — Enchantment — rare
At the beginning of combat on your turn, populate. The token created this way gains haste. Sacrifice it at the beginning of the next end step. (To populate, create a token that's a copy of a creature token you control.)

## Triskelavus
{7} — Artifact Creature — Construct — 1/1 — rare
Flying
This creature enters with three +1/+1 counters on it.
{1}, Remove a +1/+1 counter from this creature: Create a 1/1 colorless Triskelavite artifact creature token with flying. It has "Sacrifice this token: This token deals 1 damage to any target."

## Dawnsire, Sunstar Dreadnought
{5} — Legendary Artifact — Spacecraft — 20/20 — mythic
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 20+.)
10+ | Whenever you attack, Dawnsire deals 100 damage to up to one target creature or planeswalker.
20+ | Flying

## Namor, Scourge of the Seas
{3}{U}{U} — Legendary Creature — Mutant Merfolk Villain — 4/4 — rare
Flying
Each other Merfolk you control with a +1/+1 counter on it has flying.
At the beginning of combat on your turn, target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

## Tropical Storm
{X}{G} — Sorcery — uncommon
Tropical Storm deals X damage to each creature with flying and 1 additional damage to each blue creature.

## Earthquake
{X}{R} — Sorcery — rare
Earthquake deals X damage to each creature without flying and each player.

## Geralf's Messenger
{B}{B}{B} — Creature — Zombie — 3/2 — rare
This creature enters tapped.
When this creature enters, target opponent loses 2 life.
Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

## Wail of the Nim
{2}{B} — Instant — common
Choose one —
• Regenerate each creature you control.
• Wail of the Nim deals 1 damage to each creature and each player.
Entwine {B} (Choose both if you pay the entwine cost.)

## Bloody Betrayal
{2}{R} — Sorcery — common
Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. Create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

## Spuzzem Strategist
{3}{G} — Creature — Spuzzem Advisor — 4/4 — rare
You make all choices for Spuzzems you control.

## Torrent of Souls
{4}{B/R} — Sorcery — uncommon
Return up to one target creature card from your graveyard to the battlefield if {B} was spent to cast this spell. Creatures target player controls get +2/+0 and gain haste until end of turn if {R} was spent to cast this spell. (Do both if {B}{R} was spent.)

## Acrobatic Leap
{W} — Instant — common
Target creature gets +1/+3 and gains flying until end of turn. Untap it.

## Gyome, Master Chef
{2}{B}{G} — Legendary Creature — Troll Warlock — 5/3 — mythic
Trample
At the beginning of your end step, create a number of Food tokens equal to the number of nontoken creatures you had enter the battlefield under your control this turn.
{1}, Sacrifice a Food: Target creature gains indestructible until end of turn. Tap it.

## Twice Upon a Time // Unlikely Meeting
{4}{U}{U} // {2}{U} — Sorcery // Sorcery — Adventure — rare
Cast this spell only if you control two or more Doctors.
Take an extra turn after this one. Exile Twice Upon a Time. // Search your library for a Doctor card, reveal it, put it into your hand, then shuffle.

## Neurok Familiar
{1}{U} — Creature — Bird — 1/1 — common
Flying
When this creature enters, reveal the top card of your library. If it's an artifact card, put it into your hand. Otherwise, put it into your graveyard.

## Marionette Master
{4}{B}{B} — Creature — Human Artificer — 1/3 — rare
Fabricate 3 (When this creature enters, put three +1/+1 counters on it or create three 1/1 colorless Servo artifact creature tokens.)
Whenever an artifact you control is put into a graveyard from the battlefield, target opponent loses life equal to this creature's power.

## Sandsteppe Outcast
{2}{W} — Creature — Human Warrior — 2/1 — common
When this creature enters, choose one —
• Put a +1/+1 counter on this creature.
• Create a 1/1 white Spirit creature token with flying.

## Wrenn and Six
{R}{G} — Legendary Planeswalker — Wrenn — mythic
+1: Return up to one target land card from your graveyard to your hand.
−1: Wrenn and Six deals 1 damage to any target.
−7: You get an emblem with "Instant and sorcery cards in your graveyard have retrace." (You may cast instant and sorcery cards from your graveyard by discarding a land card in addition to paying their other costs.)

## Betrayal of Flesh
{5}{B} — Instant — uncommon
Choose one —
• Destroy target creature.
• Return target creature card from your graveyard to the battlefield.
Entwine—Sacrifice three lands. (Choose both if you pay the entwine cost.)

## Saproling Cluster
{1}{G} — Enchantment — rare
{1}, Discard a card: Create a 1/1 green Saproling creature token. Any player may activate this ability.

## Celestial Archon
{3}{W}{W} — Enchantment Creature — Archon — 4/4 — rare
Bestow {5}{W}{W} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Flying, first strike
Enchanted creature gets +4/+4 and has flying and first strike.

## Pontiff of Blight
{4}{B}{B} — Creature — Zombie Cleric — 2/7 — rare
Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)
Other creatures you control have extort. (If a creature has multiple instances of extort, each triggers separately.)

## Rakka Mar
{2}{R}{R} — Legendary Creature — Human Shaman — 2/2 — uncommon
Haste
{R}, {T}: Create a 3/1 red Elemental creature token with haste.

## Lamplight Phoenix
{1}{R}{R} — Creature — Phoenix — 3/3 — rare
Flying
When this creature dies, you may exile it and collect evidence 4. If you do, return this card to the battlefield tapped. (To collect evidence 4, exile cards with total mana value 4 or greater from your graveyard.)

## Rescue Girl, First Responder
{2}{W} — Legendary Creature — Human Cleric — 1/3 — uncommon
Flying
{T}: Return another target permanent you control to its owner's hand. Activate only during your turn.

## Mr. House, President and CEO
{R}{W}{B} — Legendary Artifact Creature — Human — 0/4 — mythic
Whenever you roll a 4 or higher, create a 3/3 colorless Robot artifact creature token. If you rolled 6 or higher, instead create that token and a Treasure token.
{4}, {T}: Roll a six-sided die plus an additional six-sided die for each mana from Treasures spent to activate this ability.

## Huntmaster Liger
{3}{W} — Creature — Cat — 3/4 — uncommon
Mutate {2}{W} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Whenever this creature mutates, other creatures you control get +X/+X until end of turn, where X is the number of times this creature has mutated.

## Twilight's Call
{4}{B}{B} — Sorcery — rare
You may cast this spell as though it had flash if you pay {2} more to cast it. (You may cast it any time you could cast an instant.)
Each player returns all creature cards from their graveyard to the battlefield.

## Kird Ape
{R} — Creature — Ape — 1/1 — common
This creature gets +1/+2 as long as you control a Forest.
