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

## Steppe Lynx
{W} — Creature — Cat — 0/1 — common
Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.

## Pride Sovereign
{2}{G} — Creature — Cat — 2/2 — rare
This creature gets +1/+1 for each other Cat you control.
{W}, {T}, Exert this creature: Create two 1/1 white Cat creature tokens with lifelink. (An exerted creature won't untap during your next untap step.)

## Serrated Arrows
{4} — Artifact — common
This artifact enters with three arrowhead counters on it.
At the beginning of your upkeep, if there are no arrowhead counters on this artifact, sacrifice it.
{T}, Remove an arrowhead counter from this artifact: Put a -1/-1 counter on target creature.

## Hans Eriksson
{2}{R}{G} — Legendary Creature — Human Scout — 1/4 — rare
Whenever Hans Eriksson attacks, reveal the top card of your library. If it's a creature card, put it onto the battlefield tapped and attacking defending player or a planeswalker they control. Otherwise, put that card into your hand. When you put a creature card onto the battlefield this way, it fights Hans Eriksson.

## Otherworldly Outburst
{R} — Instant — common
Target creature gets +1/+0 until end of turn. When that creature dies this turn, create a 3/2 colorless Eldrazi Horror creature token.

## Satsuki, the Living Lore
{G}{W} — Legendary Creature — Human Druid — 1/3 — rare
{T}: Put a lore counter on each Saga you control. Activate only as a sorcery.
When Satsuki dies, choose up to one —
• Return target Saga or enchantment creature you control to its owner's hand.
• Return target Saga card from your graveyard to your hand.

## Ghostform
{1}{U} — Sorcery — common
Up to two target creatures can't be blocked this turn.

## Hellcat, Undying Vigilante
{G}{G} — Legendary Creature — Human Hero — 2/2 — uncommon
Haste
When Hellcat dies, return her to the battlefield under her owner's control with a +1/+1 counter on her. She loses all abilities and gains haste.

## Pirate's Pillage
{3}{R} — Sorcery — common
As an additional cost to cast this spell, discard a card.
Draw two cards and create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

## Devils' Playground
{4}{R}{R} — Sorcery — rare
Create four 1/1 red Devil creature tokens. They have "When this token dies, it deals 1 damage to any target."

## Makindi Shieldmate
{2}{W} — Creature — Kor Soldier Ally — 0/3 — common
Defender
Whenever this creature or another Ally you control enters, you may put a +1/+1 counter on this creature.

## Bria, Riptide Rogue
{2}{U}{R} — Legendary Creature — Otter Rogue — 3/3 — mythic
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Other creatures you control have prowess. (If a creature has multiple instances of prowess, each triggers separately.)
Whenever you cast a noncreature spell, target creature you control can't be blocked this turn.

## Rubblebelt Runner
{1}{R}{G} — Creature — Lizard Warrior — 3/3 — common
This creature can't be blocked by creature tokens.

## Collective Blessing
{3}{G}{G}{W} — Enchantment — rare
Creatures you control get +3/+3.

## Appendage Amalgam
{2}{B} — Enchantment Creature — Horror — 3/2 — common
Flash
Whenever this creature attacks, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Khalni Hydra
{G}{G}{G}{G}{G}{G}{G}{G} — Creature — Hydra — 8/8 — mythic
This spell costs {G} less to cast for each green creature you control.
Trample

## Enclave Cryptologist
{U} — Creature — Merfolk Wizard — 0/1 — uncommon
Level up {1}{U} ({1}{U}: Put a level counter on this. Level up only as a sorcery.)
LEVEL 1-2
0/1
{T}: Draw a card, then discard a card.
LEVEL 3+
0/1
{T}: Draw a card.

## Striped Bears
{3}{G} — Creature — Bear — 2/2 — common
When this creature enters, draw a card.

## Steadfast Cathar
{1}{W} — Creature — Human Soldier — 2/1 — common
Whenever this creature attacks, it gets +0/+2 until end of turn.

## Gwaihir the Windlord
{4}{W}{U} — Legendary Creature — Bird Noble — 4/4 — uncommon
This spell costs {2} less to cast as long as you've drawn two or more cards this turn.
Flying, vigilance
Other Birds you control have vigilance.

## Alpha Brawl
{6}{R}{R} — Sorcery — rare
Target creature an opponent controls deals damage equal to its power to each other creature that player controls, then each of those creatures deals damage equal to its power to that creature.

## Kenku Artificer
{2}{U} — Creature — Bird Artificer — 1/1 — common
Homunculus Servant — When this creature enters, put three +1/+1 counters on up to one target noncreature artifact. That artifact becomes a 0/0 Homunculus artifact creature with flying.

## Betor, Kin to All
{2}{W}{B}{G} — Legendary Creature — Spirit Dragon — 5/7 — mythic
Flying
At the beginning of your end step, if creatures you control have total toughness 10 or greater, draw a card. Then if creatures you control have total toughness 20 or greater, untap each creature you control. Then if creatures you control have total toughness 40 or greater, each opponent loses half their life, rounded up.

## Final Vengeance
{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature or enchantment.
Exile target creature.

## Barbarian Lunatic
{2}{R} — Creature — Human Barbarian — 2/1 — common
{2}{R}, Sacrifice this creature: It deals 2 damage to target creature.

## Racecourse Fury
{R} — Enchantment — Aura — uncommon
Enchant land
Enchanted land has "{T}: Target creature gains haste until end of turn."

## Shrine Steward
{5} — Artifact Creature — Construct — 3/2 — common
When this creature enters, you may search your library for an Aura or Shrine card, reveal it, put it into your hand, then shuffle.

## Boneclad Necromancer
{3}{B}{B} — Creature — Human Wizard — 3/3 — common
When this creature enters, you may exile target creature card from a graveyard. If you do, create a 2/2 black Zombie creature token.

## Way of the Wildspeaker
{4}{G} — Legendary Enchantment — uncommon
When Way of the Wildspeaker enters, empower Jace 7. (Put seven loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
Planeswalkers you control have "[−4]: Create a 4/4 green Beast creature token with trample."

## Riders of the Mark
{6}{R} — Creature — Human Knight — 7/4 — rare
Affinity for Humans (This spell costs {1} less to cast for each Human you control.)
Trample, haste
At the beginning of your end step, if this creature attacked this turn, return it to its owner's hand. If you do, create a number of 1/1 white Human Soldier creature tokens equal to its toughness.

## Centaur Garden
(no cost) — Land — uncommon
{T}: Add {G}. This land deals 1 damage to you.
Threshold — {G}, {T}, Sacrifice this land: Target creature gets +3/+3 until end of turn. Activate only if there are seven or more cards in your graveyard.

## Dawn-Blessed Pennant
{1} — Artifact — uncommon
As this artifact enters, choose Elemental, Elf, Faerie, Giant, Goblin, Kithkin, Merfolk, or Treefolk.
Whenever a permanent you control of the chosen type enters, you gain 1 life.
{2}, {T}, Sacrifice this artifact: Return target card of the chosen type from your graveyard to your hand.

## Keep Safe
{1}{U} — Instant — common
Counter target spell that targets a permanent you control.
Draw a card.

## Burning Palm Efreet
{2}{R}{R} — Creature — Efreet — 2/2 — uncommon
{1}{R}{R}: This creature deals 2 damage to target creature with flying and that creature loses flying until end of turn.

## Lancer Sliver
{2}{W} — Creature — Sliver — 2/2 — common
Sliver creatures you control have first strike.

## Maddening Imp
{2}{B} — Creature — Imp — 1/1 — rare
Flying
{T}: Non-Wall creatures the active player controls attack this turn if able. At the beginning of the next end step, destroy each of those creatures that didn't attack this turn. Activate only during an opponent's turn and only before combat.

## Marath, Will of the Wild
{R}{G}{W} — Legendary Creature — Elemental Beast — 0/0 — mythic
Marath enters with a number of +1/+1 counters on it equal to the amount of mana spent to cast it.
{X}, Remove X +1/+1 counters from Marath: Choose one —
• Put X +1/+1 counters on target creature. X can't be 0.
• Marath deals X damage to any target. X can't be 0.
• Create an X/X green Elemental creature token. X can't be 0.

## Bottled Cloister
{4} — Artifact — rare
At the beginning of each opponent's upkeep, exile all cards from your hand face down.
At the beginning of your upkeep, return all cards you own exiled with this artifact to your hand, then draw a card.

## Elephant-Mandrill
{2}{G} — Creature — Elephant Monkey — 3/2 — uncommon
Reach
When this creature enters, each player creates a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
At the beginning of combat on your turn, this creature gets +1/+1 until end of turn for each artifact your opponents control.

## Baneful Omen
{4}{B}{B}{B} — Enchantment — rare
At the beginning of your end step, you may reveal the top card of your library. If you do, each opponent loses life equal to that card's mana value.

## Hellraiser Goblin
{2}{R} — Creature — Goblin Berserker — 2/2 — uncommon
Creatures you control have haste and attack each combat if able.

## Foot Chopper
{1}{B} — Artifact — Equipment — rare
When this Equipment enters, create a 1/1 black Ninja creature token, then attach this Equipment to it.
Equipped creature has flying.
Whenever equipped creature deals combat damage to a player, you may sacrifice it. If you do, draw cards equal to its power.
Equip {2}

## Train of Thought
{1}{U} — Sorcery — common
Replicate {1}{U} (When you cast this spell, copy it for each time you paid its replicate cost.)
Draw a card.

## Gruul War Plow
{4} — Artifact — rare
Creatures you control have trample.
{1}{R}{G}: This artifact becomes a 4/4 Juggernaut artifact creature until end of turn.

## Marauding Looter
{2}{U}{R} — Creature — Human Pirate — 4/3 — uncommon
Raid — At the beginning of your end step, if you attacked this turn, you may draw a card. If you do, discard a card.

## Death Frenzy
{3}{B}{G} — Sorcery — uncommon
All creatures get -2/-2 until end of turn. Whenever a creature dies this turn, you gain 1 life.

## Octopus Form
{U} — Instant — Lesson — common
Target creature you control gets +1/+1 and gains hexproof until end of turn. Untap it. (It can't be the target of spells or abilities your opponents control.)

## Winged Boots
{1}{U} — Artifact — Equipment — rare
Equipped creature has flying and ward {4}. (Whenever equipped creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {4}.)
Equip {1}

## One with the Stars
{3}{U} — Enchantment — Aura — uncommon
Enchant creature or enchantment
Enchanted permanent is an enchantment and loses all other card types. (It still has its abilities, but it's no longer a creature.)

## Temur Devotee
{1}{U} — Creature — Human Druid — 3/3 — common
Defender
{1}: Add {G}, {U}, or {R}. Activate only once each turn.

## Angelheart Vial
{5} — Artifact — rare
Whenever you're dealt damage, you may put that many charge counters on this artifact.
{2}, {T}, Remove four charge counters from this artifact: You gain 2 life and draw a card.

## Splinterfright
{2}{G} — Creature — Elemental — */* — uncommon
Trample
Splinterfright's power and toughness are each equal to the number of creature cards in your graveyard.
At the beginning of your upkeep, mill two cards. (Put the top two cards of your library into your graveyard.)

## Humbling Elder
{U} — Creature — Human Monk — 1/2 — common
Flash
When this creature enters, target creature an opponent controls gets -2/-0 until end of turn.

## Unity of Purpose
{3}{U} — Instant — uncommon
Support 2. (Put a +1/+1 counter on each of up to two target creatures.)
Untap each creature you control with a +1/+1 counter on it.

## Deathknell Kami
{1}{B} — Creature — Spirit — 0/1 — common
Flying
{2}: This creature gets +1/+1 until end of turn. Sacrifice it at the beginning of the next end step.
Soulshift 1 (When this creature dies, you may return target Spirit card with mana value 1 or less from your graveyard to your hand.)

## Cryptborn Horror
{1}{B/R}{B/R} — Creature — Horror — 0/0 — rare
Trample
This creature enters with X +1/+1 counters on it, where X is the total life lost by your opponents this turn.

## Gift of the Gargantuan
{2}{G} — Sorcery — common
Look at the top four cards of your library. You may reveal a creature card and/or a land card from among them and put the revealed cards into your hand. Put the rest on the bottom of your library in any order.

## Wall of Omens
{1}{W} — Creature — Wall — 0/4 — uncommon
Defender
When this creature enters, draw a card.

## Restoration Magic
{W} — Instant — uncommon
Tiered (Choose one additional cost.)
• Cure — {0} — Target permanent gains hexproof and indestructible until end of turn.
• Cura — {1} — Target permanent gains hexproof and indestructible until end of turn. You gain 3 life.
• Curaga — {3}{W} — Permanents you control gain hexproof and indestructible until end of turn. You gain 6 life.

## Caustic Bronco
{1}{B} — Creature — Snake Horse Mount — 2/2 — rare
Whenever this creature attacks, reveal the top card of your library and put it into your hand. You lose life equal to that card's mana value if this creature isn't saddled. Otherwise, each opponent loses that much life.
Saddle 3 (Tap any number of other creatures you control with total power 3 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Riddlesmith
{1}{U} — Creature — Human Artificer — 2/1 — uncommon
Whenever you cast an artifact spell, you may draw a card. If you do, discard a card.

## Kibo, Uktabi Prince
{2}{G} — Legendary Creature — Monkey Noble — 2/2 — mythic
{T}: Each player creates a colorless artifact token named Banana with "{T}, Sacrifice this token: Add {R} or {G}. You gain 2 life."
Whenever an artifact an opponent controls is put into a graveyard from the battlefield, put a +1/+1 counter on each creature you control that's an Ape or a Monkey.
Whenever Kibo attacks, defending player sacrifices an artifact of their choice.

## Darwin, Adaptive Mutant
{1}{G} — Legendary Creature — Mutant Hero — 2/1 — uncommon
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
Remove two +1/+1 counters from Darwin: He gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy him.)

## Prossh, Skyraider of Kher
{3}{B}{R}{G} — Legendary Creature — Dragon — 5/5 — mythic
When you cast this spell, create X 0/1 red Kobold creature tokens named Kobolds of Kher Keep, where X is the amount of mana spent to cast it.
Flying
Sacrifice another creature: Prossh gets +1/+0 until end of turn.

## Hour of Devastation
{3}{R}{R} — Sorcery — rare
All creatures lose indestructible until end of turn. Hour of Devastation deals 5 damage to each creature and each non-Bolas planeswalker.

## Power of Fire
{1}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature has "{T}: This creature deals 1 damage to any target."

## Mist of Stagnation
{3}{U}{U} — Enchantment — rare
Permanents don't untap during their controllers' untap steps.
At the beginning of each player's upkeep, that player chooses a permanent for each card in their graveyard, then untaps those permanents.

## Vex
{2}{U} — Instant — common
Counter target spell. That spell's controller may draw a card.

## Kindred Summons
{5}{G}{G} — Instant — rare
Choose a creature type. Reveal cards from the top of your library until you reveal X creature cards of the chosen type, where X is the number of creatures you control of that type. Put those cards onto the battlefield, then shuffle the rest of the revealed cards into your library.

## Unexpected Request
{2}{R} — Sorcery — uncommon
Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. You may attach an Equipment you control to that creature. If you do, unattach it at the beginning of the next end step.

## He's Dead, Jim
{3}{B} — Instant — common
Destroy target creature. Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## U.S.Agent, John Walker
{3}{W/B} — Legendary Creature — Human Soldier Hero — 3/2 — uncommon
When U.S.Agent enters, create a colorless Equipment artifact token named Sturdy Shield with "Equipped creature gets +1/+2" and equip {2}. Attach it to U.S.Agent.

## Silverquill Charm
{W}{B} — Instant — uncommon
Choose one —
• Put two +1/+1 counters on target creature.
• Exile target creature with power 2 or less.
• Each opponent loses 3 life and you gain 3 life.

## Warhorn Blast
{4}{W} — Instant — common
Creatures you control get +2/+1 until end of turn.
Foretell {2}{W} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Beguiler of Wills
{3}{U}{U} — Creature — Human Wizard — 1/1 — mythic
{T}: Gain control of target creature with power less than or equal to the number of creatures you control.

## Tephraderm
{4}{R} — Creature — Beast — 4/5 — rare
Whenever a creature deals damage to this creature, this creature deals that much damage to that creature.
Whenever a spell deals damage to this creature, this creature deals that much damage to that spell's controller.

## Iwamori of the Open Fist
{2}{G}{G} — Legendary Creature — Human Monk — 5/5 — uncommon
Trample
When Iwamori enters, each opponent may put a legendary creature card from their hand onto the battlefield.

## Naya Panorama
(no cost) — Land — common
{T}: Add {C}.
{1}, {T}, Sacrifice this land: Search your library for a basic Mountain, Forest, or Plains card, put it onto the battlefield tapped, then shuffle.

## Nylea's Forerunner
{4}{G} — Enchantment Creature — Beast — 5/3 — common
Trample
Other creatures you control have trample.

## Shriekwood Devourer
{5}{G}{G} — Creature — Treefolk — 7/5 — rare
Trample
Whenever you attack with one or more creatures, untap up to X lands, where X is the greatest power among those creatures.

## Aven Fateshaper
{6}{U} — Creature — Bird Wizard — 4/5 — uncommon
Flying
When this creature enters, look at the top four cards of your library, then put them back in any order.
{4}{U}: Look at the top four cards of your library, then put them back in any order.

## Blow Your House Down
{2}{R} — Sorcery — common
Up to three target creatures can't block this turn. Destroy any of them that are Walls.

## Rotlung Reanimator
{2}{B} — Creature — Zombie Cleric — 2/2 — rare
Whenever this creature or another Cleric dies, create a 2/2 black Zombie creature token.

## Kruin Striker
{1}{R} — Creature — Human Warrior — 2/1 — common
Whenever another creature you control enters, this creature gets +1/+0 and gains trample until end of turn. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Ondu Cleric
{1}{W} — Creature — Kor Cleric Ally — 1/1 — common
Whenever this creature or another Ally you control enters, you may gain life equal to the number of Allies you control.

## Cave of Temptation
(no cost) — Land — common
{T}: Add {C}.
{1}, {T}: Add one mana of any color.
{4}, {T}, Sacrifice this land: Put two +1/+1 counters on target creature. Activate only as a sorcery.

## Sabertooth Alley Cat
{1}{R}{R} — Creature — Cat — 2/1 — common
This creature attacks each combat if able.
{1}{R}: Creatures without defender can't block this creature this turn.

## Rousing Refrain
{3}{R}{R} — Sorcery — rare
Add {R} for each card in target opponent's hand. Until end of turn, you don't lose this mana as steps and phases end. Exile Rousing Refrain with three time counters on it.
Suspend 3—{1}{R} (Rather than cast this card from your hand, you may pay {1}{R} and exile it with three time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

## Without Weakness
{1}{B} — Instant — common
Target creature you control gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it. If its toughness is 0 or less, it still dies.)
Cycling {2} ({2}, Discard this card: Draw a card.)

## Azorius Skyguard
{4}{W}{U} — Creature — Human Knight — 3/3 — uncommon
Flying, first strike
Creatures your opponents control get -1/-0.

## Might of the Old Ways
{1}{G} — Instant — common
Target creature gets +2/+2 until end of turn.
Coven — Then if you control three or more creatures with different powers, draw a card.

## Postmortem Lunge
{X}{B/P} — Sorcery — uncommon
({B/P} can be paid with either {B} or 2 life.)
Return target creature card with mana value X from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step.

## Unwinding Clock
{4} — Artifact — rare
Untap all artifacts you control during each other player's untap step.

## Torpor Dust
{2}{U/B} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature gets -3/-0.

## Cunning Lethemancer
{2}{B} — Creature — Human Wizard — 2/2 — rare
At the beginning of your upkeep, each player discards a card.

## Suq'Ata Firewalker
{1}{U}{U} — Creature — Human Wizard — 0/1 — uncommon
This creature can't be the target of red spells or abilities from red sources.
{T}: This creature deals 1 damage to any target.

## Myr Retriever
{2} — Artifact Creature — Myr — 1/1 — common
When this creature dies, return another target artifact card from your graveyard to your hand.

## Ancestral Reminiscence
{3}{U} — Sorcery — common
Draw three cards, then discard a card.

## Maze Abomination
{5}{B} — Creature — Elemental — 4/5 — common
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
Multicolored creatures you control have deathtouch.

## Land Grant
{1}{G} — Sorcery — common
If you have no land cards in hand, you may reveal your hand rather than pay this spell's mana cost.
Search your library for a Forest card, reveal that card, put it into your hand, then shuffle.

## Jace, Vryn's Prodigy // Jace, Telepath Unbound
{1}{U} — Legendary Creature — Human Wizard // Legendary Planeswalker — Jace — 0/2 — mythic
{T}: Draw a card, then discard a card. If there are five or more cards in your graveyard, exile Jace, then return him to the battlefield transformed under his owner's control. // +1: Up to one target creature gets -2/-0 until your next turn.
−3: You may cast target instant or sorcery card from your graveyard this turn. If that spell would be put into your graveyard, exile it instead.
−9: You get an emblem with "Whenever you cast a spell, target opponent mills five cards."

## Horn of Plenty
{6} — Artifact — rare
Whenever a player casts a spell, they may pay {1}. If the player does, they draw a card at the beginning of the next end step.

## Lossarnach Captain
{3}{W} — Creature — Human Soldier — 3/1 — rare
First strike
Whenever this creature or another Human you control enters, tap target creature an opponent controls.
At the beginning of your upkeep, create a 1/1 white Human Soldier creature token.

## Pathbreaker Ibex
{4}{G}{G} — Creature — Goat — 3/3 — rare
Whenever this creature attacks, creatures you control gain trample and get +X/+X until end of turn, where X is the greatest power among creatures you control.

## Ohran Frostfang
{3}{G}{G} — Snow Creature — Snake — 2/6 — rare
Attacking creatures you control have deathtouch.
Whenever a creature you control deals combat damage to a player, draw a card.

## Verity Circle
{2}{U} — Enchantment — rare
Whenever a creature an opponent controls becomes tapped, if it isn't being declared as an attacker, you may draw a card.
{4}{U}: Tap target creature without flying.

## Bond of Agony
{X}{B} — Sorcery — uncommon
As an additional cost to cast this spell, pay X life.
Each other player loses X life.

## Blossoming Tortoise
{2}{G}{G} — Creature — Turtle — 3/3 — mythic
Whenever this creature enters or attacks, mill three cards, then return a land card from your graveyard to the battlefield tapped.
Activated abilities of lands you control cost {1} less to activate.
Land creatures you control get +1/+1.

## Bridge from Below
{B}{B}{B} — Enchantment — rare
Whenever a nontoken creature is put into your graveyard from the battlefield, if this card is in your graveyard, create a 2/2 black Zombie creature token.
When a creature is put into an opponent's graveyard from the battlefield, if this card is in your graveyard, exile this card.

## PuPu UFO
{2} — Artifact Creature — Construct Alien — 0/4 — uncommon
Flying
{T}: You may put a land card from your hand onto the battlefield.
{3}: Until end of turn, this creature's base power becomes equal to the number of Towns you control.

## Pearl of Wisdom
{2}{U} — Sorcery — common
This spell costs {1} less to cast if you control an Otter.
Draw two cards.

## Chance Encounter
{2}{R}{R} — Enchantment — rare
Whenever you win a coin flip, put a luck counter on this enchantment.
At the beginning of your upkeep, if this enchantment has ten or more luck counters on it, you win the game.

## Inverted Iceberg // Iceberg Titan
{1}{U} — Artifact // Artifact Creature — Golem — common
When this artifact enters, mill a card, then draw a card. (To mill a card, put the top card of your library into your graveyard.)
Craft with artifact {4}{U}{U} ({4}{U}{U}, Exile this artifact, Exile another artifact you control or an artifact card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Whenever this creature attacks, you may tap or untap target artifact or creature.

## United Front
{X}{W}{W} — Sorcery — mythic
Create X 1/1 white Ally creature tokens, then put a +1/+1 counter on each creature you control.

## Nightcreep
{B}{B} — Instant — uncommon
Until end of turn, all creatures become black and all lands become Swamps.

## Stunning Reversal
{3}{B} — Instant — mythic
The next time you would lose the game this turn, instead draw seven cards and your life total becomes 1.
Exile Stunning Reversal.

## The Thing, Ben Grimm
{5}{G} — Legendary Creature — Human Hero — 7/7 — uncommon
Trample
Whenever one or more Heroes you control deal damage to a player, put two +1/+1 counters on The Thing.

## Cryptwailing
{3}{B} — Enchantment — uncommon
{1}, Exile two creature cards from your graveyard: Target player discards a card. Activate only as a sorcery.

## Riders of Gavony
{2}{W}{W} — Creature — Human Knight — 3/3 — rare
Vigilance
As this creature enters, choose a creature type.
Human creatures you control have protection from creatures of the chosen type.

## Ghostly Dancers
{3}{W}{W} — Creature — Spirit — 2/5 — rare
Flying
When this creature enters, return an enchantment card from your graveyard to your hand or unlock a locked door of a Room you control.
Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, create a 3/1 white Spirit creature token with flying.

## Guiding Hydra
{X}{W} — Creature — Hydra Horror — 1/0 — rare
This creature enters with X +1/+1 counters on it.
At the beginning of combat on your turn, you may remove a +1/+1 counter from this creature. If you do, put a +1/+1 counter on each other creature you control.

## Scuttling Death
{4}{B} — Creature — Spirit — 4/2 — common
Sacrifice this creature: Target creature gets -1/-1 until end of turn.
Soulshift 4 (When this creature dies, you may return target Spirit card with mana value 4 or less from your graveyard to your hand.)

## Nissa, Leyline Tamer
{3}{W}{U}{B}{R} — Legendary Creature — Elf Wizard — 5/5 — mythic
Deathtouch, vigilance
Landfall — Whenever a land you control enters, draw a card. Then if this is the first time this ability has resolved this turn, reveal cards from the top of your library until you reveal a creature card. Put that card onto the battlefield and the rest on the bottom of your library in a random order.

## Myrsmith
{1}{W} — Creature — Human Artificer — 2/1 — common
Whenever you cast an artifact spell, you may pay {1}. If you do, create a 1/1 colorless Myr artifact creature token.

## Trail of Mystery
{1}{G} — Enchantment — rare
Whenever a face-down creature you control enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.
Whenever a permanent you control is turned face up, if it's a creature, it gets +2/+2 until end of turn.

## Ancient Vendetta
{3}{B} — Sorcery — uncommon
Choose a card name. Search target opponent's graveyard, hand, and library for up to four cards with that name and exile them. Then that player shuffles.

## It's Clobberin' Time!
{2}{G} — Sorcery — rare
Choose one —
• Target creature you control deals damage equal to its power to target creature an opponent controls.
• Destroy target artifact or enchantment.
Rebound

## Cunning Rhetoric
{2}{B} — Enchantment — rare
Whenever an opponent attacks you and/or one or more planeswalkers you control, exile the top card of that player's library. You may play that card for as long as it remains exiled, and you may spend mana as though it were mana of any color to cast it.

## Eladamri's Call
{G}{W} — Instant — rare
Search your library for a creature card, reveal that card, put it into your hand, then shuffle.

## Mirror Universe Intrusion
{1}{U}{B} — Sorcery — rare
Kicker {4}{U}{B} (You may pay an additional {4}{U}{B} as you cast this spell.)
Create a token that's a copy of target creature an opponent controls, except it has menace. If this spell was kicked, instead for each creature target opponent controls, create a token that's a copy of that creature, except it has menace.

## Onslaught
{R} — Enchantment — common
Whenever you cast a creature spell, tap target creature.

## Exile into Darkness
{4}{B} — Sorcery — uncommon
Target player sacrifices a creature of their choice with mana value 3 or less.
At the beginning of your upkeep, if you have more cards in hand than each opponent, you may return this card from your graveyard to your hand.

## News Helicopter
{3} — Artifact Creature — Construct — 1/1 — common
Flying
When this creature enters, create a 1/1 green and white Human Citizen creature token.

## Swashbuckler Extraordinaire
{2}{R} — Creature — Dragon Rogue Warrior — 2/2 — uncommon
When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Whenever you attack, you may sacrifice one or more Treasures. When you do, up to that many target creatures gain double strike until end of turn.

## Saprazzan Skerry
(no cost) — Land — common
This land enters tapped with two depletion counters on it.
{T}, Remove a depletion counter from this land: Add {U}{U}. If there are no depletion counters on this land, sacrifice it.

## Volcano Hellion
{2}{R}{R} — Creature — Hellion — 6/5 — rare
This creature has echo {X}, where X is your life total. (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature enters, it deals an amount of damage of your choice to you and target creature. The damage can't be prevented.

## Clear the Mind
{2}{U} — Sorcery — common
Target player shuffles their graveyard into their library.
Draw a card.

## Uncharted Voyage
{3}{U} — Instant — common
Target creature's owner puts it on their choice of the top or bottom of their library.
Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Mardu Ascendancy
{R}{W}{B} — Enchantment — rare
Whenever a nontoken creature you control attacks, create a 1/1 red Goblin creature token that's tapped and attacking.
Sacrifice this enchantment: Creatures you control get +0/+3 until end of turn.

## Harmless Assault
{2}{W}{W} — Instant — common
Prevent all combat damage that would be dealt this turn by attacking creatures.

## Stonybrook Schoolmaster
{2}{W} — Creature — Merfolk Wizard — 1/2 — common
Whenever this creature becomes tapped, you may create a 1/1 blue Merfolk Wizard creature token.

## Obelisk of Esper
{3} — Artifact — common
{T}: Add {W}, {U}, or {B}.

## Merrow Commerce
{1}{U} — Kindred Enchantment — Merfolk — uncommon
At the beginning of your end step, untap all Merfolk you control.

## Viashino Sandscout
{1}{R} — Creature — Lizard Scout — 2/1 — common
Haste (This creature can attack and {T} as soon as it comes under your control.)
At the beginning of the end step, return this creature to its owner's hand. (Return it only if it's on the battlefield.)

## Agate-Blade Assassin
{1}{B} — Creature — Lizard Assassin — 1/3 — common
Whenever this creature attacks, defending player loses 1 life and you gain 1 life.

## March of Otherworldly Light
{X}{W} — Instant — rare
As an additional cost to cast this spell, you may exile any number of white cards from your hand. This spell costs {2} less to cast for each card exiled this way.
Exile target artifact, creature, or enchantment with mana value X or less.

## Go-Shintai of Life's Origin
{3}{G} — Legendary Enchantment Creature — Shrine — 3/4 — mythic
{W}{U}{B}{R}{G}, {T}: Return target enchantment card from your graveyard to the battlefield.
Whenever Go-Shintai of Life's Origin or another nontoken Shrine you control enters, create a 1/1 colorless Shrine enchantment creature token.

## Oona's Prowler
{1}{B} — Creature — Faerie Rogue — 3/1 — rare
Flying
Discard a card: This creature gets -2/-0 until end of turn. Any player may activate this ability.

## Kiku, Night's Flower
{B}{B} — Legendary Creature — Human Assassin — 1/1 — rare
{2}{B}{B}, {T}: Target creature deals damage to itself equal to its power.

## Wrangle
{1}{R} — Sorcery — common
Gain control of target creature with power 4 or less until end of turn. Untap that creature. It gains haste until end of turn.

## Susur Secundi, Void Altar
(no cost) — Land — Planet — mythic
This land enters tapped.
{T}: Add {B}.
Station (Tap another creature you control: Put charge counters equal to its power on this Planet. Station only as a sorcery.)
12+ | {1}{B}, {T}, Pay 2 life, Sacrifice a creature: Draw cards equal to the sacrificed creature's power. Activate only as a sorcery.

## Shimmering Wings
{U} — Enchantment — Aura — common
Enchant creature (Target a creature as you cast this. This card enters attached to that creature.)
Enchanted creature has flying. (It can't be blocked except by creatures with flying or reach.)
{U}: Return this Aura to its owner's hand.

## Aang's Iceberg
{2}{W} — Enchantment — rare
Flash
When this enchantment enters, exile up to one other target nonland permanent until this enchantment leaves the battlefield.
Waterbend {3}: Sacrifice this enchantment. If you do, scry 2. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

## Protomatter Powder
{2}{U} — Artifact — uncommon
{4}{W}, {T}, Sacrifice this artifact: Return target artifact card from your graveyard to the battlefield.

## Tombstone Stairwell
{2}{B}{B} — World Enchantment — rare
Cumulative upkeep {1}{B} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
At the beginning of each upkeep, if this enchantment is on the battlefield, each player creates a 2/2 black Zombie creature token with haste named Tombspawn for each creature card in their graveyard.
At the beginning of each end step and when this enchantment leaves the battlefield, destroy all tokens created with this enchantment. They can't be regenerated.

## Voidwalk
{3}{U} — Sorcery — uncommon
Exile target creature. Return it to the battlefield under its owner's control at the beginning of the next end step.
Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

## Starnheim Memento
{3} — Artifact — uncommon
{T}: Add {W}.
{1}{W}, {T}: Target creature gets +1/+1 and gains flying until end of turn. Activate only as a sorcery.

## Synod Artificer
{2}{U} — Creature — Vedalken Artificer — 1/2 — rare
{X}, {T}: Tap X target noncreature artifacts.
{X}, {T}: Untap X target noncreature artifacts.

## Satyr Enchanter
{1}{G}{W} — Creature — Satyr Druid — 2/2 — uncommon
Whenever you cast an enchantment spell, draw a card.

## Spellbound Dragon
{3}{U}{R} — Creature — Dragon — 3/5 — rare
Flying
Whenever this creature attacks, draw a card, then discard a card. This creature gets +X/+0 until end of turn, where X is the discarded card's mana value.

## Zaffai and the Tempests
{5}{U}{R} — Legendary Creature — Human Bard Sorcerer — 5/7 — rare
Once during each of your turns, you may cast an instant or sorcery spell from your hand without paying its mana cost.

## Market Festival
{3}{G} — Enchantment — Aura — common
Enchant land
Whenever enchanted land is tapped for mana, its controller adds an additional two mana in any combination of colors.

## Airbender's Reversal
{1}{W} — Instant — Lesson — uncommon
Choose one —
• Destroy target attacking creature.
• Airbend target creature you control. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)

## Glinting Creeper
{4}{G} — Creature — Plant — 0/0 — uncommon
Converge — This creature enters with two +1/+1 counters on it for each color of mana spent to cast it.
This creature can't be blocked by creatures with power 2 or less.

## Mezzio Mugger
{4}{R} — Creature — Lizard Rogue — 3/3 — rare
Whenever this creature attacks, exile the top card of each player's library. You may play those cards this turn, and you may spend mana as though it were mana of any color to cast those spells.
Blitz {2}{R} (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)

## Felhide Spiritbinder
{3}{R} — Creature — Minotaur Shaman — 3/4 — rare
Inspired — Whenever this creature becomes untapped, you may pay {1}{R}. If you do, create a token that's a copy of another target creature, except it's an enchantment in addition to its other types. It gains haste. Exile it at the beginning of the next end step.

## Ashen-Skin Zubera
{1}{B} — Creature — Zubera Spirit — 1/2 — common
When this creature dies, target opponent discards a card for each Zubera that died this turn.

## Goldmane Griffin
{3}{W}{W} — Creature — Griffin — 3/2 — rare
Flying, vigilance
When this creature enters, you may search your library and/or graveyard for a card named Ajani, Inspiring Leader, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Turf Wound
{2}{R} — Instant — common
Target player can't play lands this turn.
Draw a card.

## Centaur's Herald
{G} — Creature — Elf Scout — 0/1 — common
{2}{G}, Sacrifice this creature: Create a 3/3 green Centaur creature token.

## Gravelighter
{2}{B} — Creature — Spirit — 2/2 — uncommon
Flying
When this creature enters, draw a card if a creature died this turn. Otherwise, each player sacrifices a creature of their choice.

## Morcant's Eyes
{1}{G} — Kindred Enchantment — Elf — uncommon
At the beginning of your upkeep, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
{4}{G}{G}, Sacrifice this enchantment: Create X 2/2 black and green Elf creature tokens, where X is the number of Elf cards in your graveyard. Activate only as a sorcery.

## Kurgadon
{4}{G} — Creature — Beast — 3/3 — uncommon
Whenever you cast a creature spell with mana value 6 or greater, put three +1/+1 counters on this creature.

## Razortip Whip
{2} — Artifact — common
{1}, {T}: This artifact deals 1 damage to target opponent or planeswalker.

## Valiant Knight
{3}{W} — Creature — Human Knight — 3/4 — rare
Other Knights you control get +1/+1.
{3}{W}{W}: Knights you control gain double strike until end of turn.

## Phyrexian Metamorph
{3}{U/P} — Artifact Creature — Phyrexian Shapeshifter — 0/0 — rare
({U/P} can be paid with either {U} or 2 life.)
You may have this creature enter as a copy of any artifact or creature on the battlefield, except it's an artifact in addition to its other types.

## Searchlight Companion
{3} — Artifact Creature — Drone — 1/1 — common
Flying
When this creature enters, create a 1/1 colorless Spirit creature token.

## Spined Fluke
{2}{B} — Creature — Worm Horror — 5/1 — uncommon
When this creature enters, sacrifice a creature.
{B}: Regenerate this creature.

## Jenny, Generated Anomaly
{2}{R}{W} — Legendary Creature — Time Lord Soldier — 2/3 — rare
Double strike
Whenever Jenny deals combat damage to a player, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Mirelurk Queen
{4}{U} — Creature — Crab Mutant — 4/4 — rare
Vigilance
When this creature enters, target player gets two rad counters.
Whenever one or more nonland cards are milled, draw a card, then put a +1/+1 counter on this creature. This ability triggers only once each turn.

## Nexos
{1}{G} — Creature — Human Tyranid Advisor — 2/2 — rare
Strategic Coordinator — Basic lands you control have "{T}: Add {C}{C}. Spend this mana only on costs that contain {X}."

## Endless Cockroaches
{1}{B}{B} — Creature — Insect — 1/1 — rare
When this creature dies, return it to its owner's hand.

## Darksteel Garrison
{2} — Artifact — Fortification — rare
Fortified land has indestructible.
Whenever fortified land becomes tapped, target creature gets +1/+1 until end of turn.
Fortify {3} ({3}: Attach to target land you control. Fortify only as a sorcery. This card enters unattached and stays on the battlefield if the land leaves.)

## Thought Nibbler
{U} — Creature — Beast — 1/1 — common
Flying
Your maximum hand size is reduced by two.

## Astral Steel
{2}{W} — Instant — common
Target creature gets +1/+2 until end of turn.
Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

## Arbalest Engineers
{1}{R}{G} — Creature — Human Artificer — 2/2 — uncommon
When this creature enters, choose one —
• This creature deals 1 damage to any target.
• Put a +1/+1 counter on target creature. It gains trample and haste until end of turn.
• Create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

## Valley Dasher
{1}{R} — Creature — Human Berserker — 2/2 — common
Haste
This creature attacks each combat if able.

## Synthesizer Labship
{U} — Artifact — Spacecraft — 4/4 — rare
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 9+.)
2+ | At the beginning of combat on your turn, up to one other target artifact you control becomes an artifact creature with base power and toughness 2/2 and gains flying until end of turn.
9+ | Flying, vigilance

## Kithkin Greatheart
{1}{W} — Creature — Kithkin Soldier — 2/1 — common
As long as you control a Giant, this creature gets +1/+1 and has first strike.

## Sultai Banner
{3} — Artifact — common
{T}: Add {B}, {G}, or {U}.
{B}{G}{U}, {T}, Sacrifice this artifact: Draw a card.

## Onakke Oathkeeper
{1}{W} — Creature — Ogre Spirit — 0/4 — rare
Creatures can't attack planeswalkers you control unless their controller pays {1} for each creature they control that's attacking a planeswalker you control.
{4}{W}{W}, Exile this card from your graveyard: Return target planeswalker card from your graveyard to the battlefield.

## Thought Reflection
{4}{U}{U}{U} — Enchantment — rare
If you would draw a card, draw two cards instead.

## Twisted Embrace
{2}{B}{B} — Enchantment — Aura — common
Enchant artifact or creature you control
When this Aura enters, destroy target creature or planeswalker an opponent controls.
As long as enchanted permanent is a creature, it gets +1/+1.

## Rith's Attendant
{5} — Artifact Creature — Golem — 3/3 — uncommon
{1}, Sacrifice this creature: Add {R}{G}{W}.

## Yuan Shao's Infantry
{3}{R} — Creature — Human Soldier — 2/2 — uncommon
Whenever this creature attacks alone, this creature can't be blocked this combat.

## Windscouter
{3}{U} — Creature — Human Scout — 3/3 — uncommon
Flying
When this creature attacks or blocks, return it to its owner's hand at end of combat. (Return it only if it's on the battlefield.)

## Mardu Hordechief
{2}{W} — Creature — Human Warrior — 2/3 — common
Raid — When this creature enters, if you attacked this turn, create a 1/1 white Warrior creature token.

## False Prophet
{2}{W}{W} — Creature — Human Cleric — 2/2 — rare
When this creature dies, exile all creatures.

## Llanowar Greenwidow
{2}{G} — Creature — Spider — 4/3 — rare
Reach, trample
Domain — {7}{G}: Return this card from your graveyard to the battlefield tapped. It gains "If this permanent would leave the battlefield, exile it instead of putting it anywhere else." This ability costs {1} less to activate for each basic land type among lands you control.

## Lilah, Undefeated Slickshot
{1}{U}{R} — Legendary Creature — Human Rogue — 3/3 — rare
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever you cast a multicolored instant or sorcery spell from your hand, exile that spell instead of putting it into your graveyard as it resolves. If you do, it becomes plotted. (You may cast it as a sorcery on a later turn without paying its mana cost.)

## Ares, God of War
{1}{B}{R} — Legendary Creature — God Warrior Villain — 4/3 — rare
Ares attacks each combat if able.
Whenever an attacking creature you control dies, return that card to its owner's hand.

## Pitiless Fists
{3}{G} — Enchantment — Aura — uncommon
Enchant creature you control
When this Aura enters, enchanted creature fights up to one target creature an opponent controls. (Each deals damage equal to its power to the other.)
Enchanted creature gets +2/+2.

## Fire Nation Cadets
{R} — Creature — Human Soldier — 1/2 — common
This creature has firebending 2 as long as there's a Lesson card in your graveyard. (Whenever this creature attacks, add {R}{R}. This mana lasts until end of combat.)
{2}: This creature gets +1/+0 until end of turn.

## Steel Dromedary
{3} — Artifact Creature — Camel — 2/2 — uncommon
This creature enters tapped with two +1/+1 counters on it.
This creature doesn't untap during your untap step if it has a +1/+1 counter on it.
At the beginning of combat on your turn, you may move a +1/+1 counter from this creature onto target creature.

## Marauder's Axe
{2} — Artifact — Equipment — common
Equipped creature gets +2/+0.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Depth Defiler
{3}{U}{U} — Creature — Eldrazi — 3/5 — uncommon
Devoid (This card has no color.)
Kicker {C} (You may pay an additional {C} as you cast this spell.)
When you cast this spell, choose one. If it was kicked, choose both instead.
• Return target creature to its owner's hand.
• Target player draws two cards, then discards a card.

## Consider
{U} — Instant — common
Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
Draw a card.

## Command the Stage
{2}{R} — Sorcery — uncommon
Create a 2/2 colorless Wizard Soldier creature token named Cadet, then put a +1/+1 counter on each other Wizard token you control.
At the beginning of each upkeep, if an opponent was dealt noncombat damage last turn, return this card from your graveyard to your hand.

## Tainted Sigil
{1}{W}{B} — Artifact — uncommon
{T}, Sacrifice this artifact: You gain life equal to the total life lost by all players this turn. (Damage causes loss of life.)

## Synod Sanctum
{1} — Artifact — uncommon
{2}, {T}: Exile target permanent you control.
{2}, Sacrifice this artifact: Return all cards exiled with this artifact to the battlefield under your control.

## Rushing-Tide Zubera
{2}{U}{U} — Creature — Zubera Spirit — 3/3 — uncommon
When this creature dies, if 4 or more damage was dealt to it this turn, draw three cards.

## Prodigal Pyromancer
{2}{R} — Creature — Human Wizard — 1/1 — uncommon
{T}: This creature deals 1 damage to any target.

## Savage Gorilla
{4}{G} — Creature — Ape — 3/3 — common
{U}{B}, {T}, Sacrifice this creature: Target creature gets -3/-3 until end of turn. Draw a card.

## Apostle's Blessing
{1}{W/P} — Instant — common
({W/P} can be paid with either {W} or 2 life.)
Target artifact or creature you control gains protection from artifacts or from the color of your choice until end of turn.

## Resonance Technician
{3}{U/R}{U/R} — Creature — Weird Detective — 4/4 — rare
Flying
When this creature enters, you may discard a card. If you do, investigate twice.
{T}, Tap X untapped artifacts you control: Copy target instant or sorcery spell you control with mana value X. You may choose new targets for the copy.

## Echo Inspector
{3}{U} — Creature — Bird Rogue — 2/3 — common
Flying
When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

## Aether Adept
{1}{U}{U} — Creature — Human Wizard — 2/2 — common
When this creature enters, return target creature to its owner's hand.

## Marshmist Titan
{6}{B} — Creature — Giant — 4/5 — common
This spell costs {X} less to cast, where X is your devotion to black. (Each {B} in the mana costs of permanents you control counts toward your devotion to black.)

## Strangle
{R} — Sorcery — common
Strangle deals 3 damage to target creature or planeswalker.

## Liege of the Pit
{5}{B}{B}{B} — Creature — Demon — 7/7 — rare
Flying, trample
At the beginning of your upkeep, sacrifice a creature other than this creature. If you can't, this creature deals 7 damage to you.
Morph {B}{B}{B}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Provisions Merchant
{2}{G}{G} — Creature — Beast Peasant — 3/3 — uncommon
When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Whenever this creature attacks, you may sacrifice a Food. If you do, attacking creatures get +1/+1 and gain trample until end of turn.

## Squee's Toy
{1} — Artifact — common
{T}: Prevent the next 1 damage that would be dealt to target creature this turn.

## Abrupt Decay
{B}{G} — Instant — rare
This spell can't be countered.
Destroy target nonland permanent with mana value 3 or less.

## Sphinx of the Guildpact
{7} — Artifact Creature — Sphinx — 5/5 — uncommon
Sphinx of the Guildpact is all colors.
Flying
Hexproof from monocolored (This creature can't be the target of monocolored spells or abilities your opponents control.)

## Ballroom Brawlers
{3}{W}{W} — Creature — Human Warrior — 3/5 — uncommon
Whenever this creature attacks, this creature and up to one other target creature you control both gain your choice of first strike or lifelink until end of turn.

## Living Laser
{4}{R} — Legendary Creature — Elemental Villain — 4/4 — rare
Haste
Whenever Living Laser attacks, for each card you've discarded this turn, create a token that's a copy of Living Laser, except the token isn't legendary. The tokens enter tapped and attacking. Exile the tokens at the beginning of the next end step.

## Bower Passage
{1}{G} — Enchantment — uncommon
Creatures with flying can't block creatures you control.

## Winds of Abandon
{1}{W} — Sorcery — rare
Exile target creature you don't control. For each creature exiled this way, its controller searches their library for a basic land card. Those players put those cards onto the battlefield tapped, then shuffle.
Overload {4}{W}{W} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Weary Prisoner // Wrathful Jailbreaker
{3}{R} — Creature — Human Werewolf // Creature — Werewolf — 2/6 — common
Defender
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // This creature attacks each combat if able.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Primordial Mist
{4}{U} — Enchantment — rare
At the beginning of your end step, you may manifest the top card of your library. (Put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)
Exile a face-down permanent you control face up: You may play that card this turn. (You still pay its costs. Timing rules still apply.)

## Leonin Bladetrap
{3} — Artifact — uncommon
Flash (You may cast this spell any time you could cast an instant.)
{2}, Sacrifice this artifact: It deals 2 damage to each attacking creature without flying.

## Gateway Plaza
(no cost) — Land — Gate — common
This land enters tapped.
When this land enters, sacrifice it unless you pay {1}.
{T}: Add one mana of any color.

## Laboratory Drudge
{3}{U} — Creature — Zombie Horror — 3/4 — rare
At the beginning of each end step, draw a card if you've cast a spell from a graveyard or activated an ability of a card in a graveyard this turn.

## Enthusiastic Study
{2}{R} — Instant — common
Target creature gets +3/+1 and gains trample until end of turn.
Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

## Planar Genesis
{G}{U} — Instant — uncommon
Look at the top four cards of your library. You may put a land card from among them onto the battlefield tapped. If you don't, put a card from among them into your hand. Put the rest on the bottom of your library in a random order.

## Orzhov Euthanist
{2}{B} — Creature — Human Assassin — 2/2 — common
Haunt (When this creature dies, exile it haunting target creature.)
When this creature enters or the creature it haunts dies, destroy target creature that was dealt damage this turn.

## Midnight Scavengers
{4}{B} — Creature — Human Rogue — 3/3 — common
When this creature enters, you may return target creature card with mana value 3 or less from your graveyard to your hand.
(Melds with Graf Rats.)

## Intermediate Chirography
{1}{B} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
When this Class enters, create a 2/1 white and black Inkling creature token with flying.
{1}{B}: Level 2
Whenever you lose life for the first time each turn, put a +1/+1 counter on target creature you control.
{2}{B}: Level 3
At the beginning of each end step, if a modified creature died under your control this turn, create a 2/1 white and black Inkling creature token with flying. (Equipment, Auras you control, and counters are modifications.)

## Shorecrasher Elemental
{U}{U}{U} — Creature — Elemental — 3/3 — mythic
{U}: Exile this creature, then return it to the battlefield face down under its owner's control.
{1}: This creature gets +1/-1 or -1/+1 until end of turn.
Megamorph {4}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)

## Thranduil's Decree
{4}{U}{U} — Instant — uncommon
Counter target spell. If a permanent spell is countered this way, exile it instead of putting it into its owner's graveyard. You may cast that card without paying its mana cost for as long as it remains exiled.

## Thundering Broodwagon
{2}{B}{B}{G}{G} — Artifact — Vehicle — 6/5 — uncommon
Reach, menace
When this Vehicle enters, destroy target nonland permanent an opponent controls with mana value 4 or less.
Crew 3
Cycling {2} ({2}, Discard this card: Draw a card.)

## Talion's Messenger
{2}{U} — Creature — Faerie Noble — 1/3 — rare
Flying
Whenever you attack with one or more Faeries, draw a card, then discard a card. When you discard a card this way, put a +1/+1 counter on target Faerie you control.

## Dissipate
{1}{U}{U} — Instant — uncommon
Counter target spell. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.

## Lys Alana Huntmaster
{2}{G}{G} — Creature — Elf Warrior — 3/3 — common
Whenever you cast an Elf spell, you may create a 1/1 green Elf Warrior creature token.

## Experimental Augury
{1}{U} — Instant — common
Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Elite Skirmisher
{2}{W} — Creature — Human Soldier — 3/1 — common
Heroic — Whenever you cast a spell that targets this creature, you may tap target creature.

## The Ozolith
{1} — Legendary Artifact — rare
Whenever a creature you control leaves the battlefield, if it had counters on it, put those counters on The Ozolith.
At the beginning of combat on your turn, if The Ozolith has counters on it, you may move all counters from The Ozolith onto target creature.

## Raph's Bravado
{1}{R} — Enchantment — uncommon
During your turn, attacking creatures get +1/+0.

## Orthion, Hero of Lavabrink
{3}{R} — Legendary Creature — Human Soldier — 3/3 — rare
{1}{R}, {T}: Create a token that's a copy of another target creature you control. It gains haste. Sacrifice it at the beginning of the next end step. Activate only as a sorcery.
{6}{R}{R}{R}, {T}: Create five tokens that are copies of another target creature you control. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.

## Whiplash, Vengeful Engineer
{B} — Legendary Creature — Human Artificer Villain — 2/2 — uncommon
Whiplash enters tapped.
Whenever Whiplash attacks, if he's equipped, each opponent loses X life and you gain X life, where X is the number of Equipment attached to him.

## O-Kagachi, Vengeful Kami
{1}{W}{U}{B}{R}{G} — Legendary Creature — Dragon Spirit — 6/6 — mythic
Flying, trample
Whenever O-Kagachi deals combat damage to a player, if that player attacked you during their last turn, exile target nonland permanent that player controls.

## Glistening Deluge
{1}{B}{B} — Sorcery — uncommon
All creatures get -1/-1 until end of turn. Creatures that are green and/or white get an additional -2/-2 until end of turn.

## Sparkshaper Visionary
{2}{U} — Creature — Human Wizard — 0/5 — rare
At the beginning of combat on your turn, choose any number of target planeswalkers you control. Until end of turn, they become 3/3 blue Bird creatures with flying, hexproof, and "Whenever this creature deals combat damage to a player, scry 1." (They're no longer planeswalkers. Loyalty abilities can still be activated.)

## Pitfall Trap
{2}{W} — Instant — Trap — common
If exactly one creature is attacking, you may pay {W} rather than pay this spell's mana cost.
Destroy target attacking creature without flying.

## Kona, Rescue Beastie
{3}{G} — Legendary Creature — Beast Survivor — 4/3 — rare
Survival — At the beginning of your second main phase, if Kona is tapped, you may put a permanent card from your hand onto the battlefield.

## Walking Ballista
{X}{X} — Artifact Creature — Construct — 0/0 — rare
This creature enters with X +1/+1 counters on it.
{4}: Put a +1/+1 counter on this creature.
Remove a +1/+1 counter from this creature: It deals 1 damage to any target.

## Webspinner Cuff
{2}{G} — Artifact Creature — Equipment Spider — 1/4 — uncommon
Reach
Equipped creature gets +1/+4 and has reach.
Reconfigure {4} ({4}: Attach to target creature you control; or unattach from a creature. Reconfigure only as a sorcery. While attached, this isn't a creature.)

## Wall of Resurgence
{2}{W} — Creature — Wall — 0/6 — uncommon
Defender
When this creature enters, you may put three +1/+1 counters on target land you control. If you do, that land becomes a 0/0 Elemental creature with haste that's still a land.

## Innocent Traveler // Malicious Invader
{2}{B}{B} — Creature — Human // Creature — Vampire — 1/3 — uncommon
At the beginning of your upkeep, any opponent may sacrifice a creature of their choice. If no one does, transform this creature. // Flying
This creature gets +2/+0 as long as an opponent controls a Human.

## Dimir Cluestone
{3} — Artifact — common
{T}: Add {U} or {B}.
{U}{B}, {T}, Sacrifice this artifact: Draw a card.

## Sunder
{3}{U}{U} — Instant — rare
Return all lands to their owners' hands.

## Glen Elendra's Answer
{2}{U}{U} — Instant — mythic
This spell can't be countered.
Counter all spells your opponents control and all abilities your opponents control. Create a 1/1 blue and black Faerie creature token with flying for each spell and ability countered this way.

## Tidal Kraken
{5}{U}{U}{U} — Creature — Kraken — 6/6 — rare
This creature can't be blocked.

## Everflame Eidolon
{1}{R} — Enchantment Creature — Spirit — 1/1 — uncommon
Bestow {2}{R} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
{R}: This creature gets +1/+0 until end of turn. If it's an Aura, enchanted creature gets +1/+0 until end of turn instead.
Enchanted creature gets +1/+1.

## Kamahl's Summons
{3}{G} — Sorcery — uncommon
Each player may reveal any number of creature cards from their hand. Then each player creates a 2/2 green Bear creature token for each card they revealed this way.

## Kuro's Taken
{1}{B} — Creature — Rat Samurai — 1/1 — common
Bushido 1 (Whenever this creature blocks or becomes blocked, it gets +1/+1 until end of turn.)
{1}{B}: Regenerate this creature.

## Wall of Nets
{1}{W}{W} — Creature — Wall — 0/7 — rare
Defender (This creature can't attack.)
At end of combat, exile all creatures blocked by this creature.
When this creature leaves the battlefield, return all cards exiled with it to the battlefield under their owners' control.

## Foundry Champion
{4}{R}{W} — Creature — Elemental Soldier — 4/4 — rare
When this creature enters, it deals damage to any target equal to the number of creatures you control.
{R}: This creature gets +1/+0 until end of turn.
{W}: This creature gets +0/+1 until end of turn.

## Jund Charm
{B}{R}{G} — Instant — uncommon
Choose one —
• Exile target player's graveyard.
• Jund Charm deals 2 damage to each creature.
• Put two +1/+1 counters on target creature.

## Beorn the Fierce
{3}{G}{G} — Legendary Creature — Bear Shapeshifter Warrior — 6/6 — mythic
Trample
Other Bears you control get +2/+2.
At the beginning of combat on your turn, put a trample counter on up to one target creature you control. It becomes a Bear in addition to its other types. Then if you control three or more Bears, draw two cards.

## Abandon Reason
{2}{R} — Instant — uncommon
Up to two target creatures each get +1/+0 and gain first strike until end of turn. (They deal combat damage before creatures without first strike.)
Madness {1}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Vanquish
{2}{W} — Instant — uncommon
Destroy target blocking creature.

## Captain Marvel, Earth's Protector
{3}{W}{W} — Legendary Creature — Human Kree Hero — 5/4 — mythic
Flash
Flying, lifelink
Power-up — {5}{W}{W}: Put a +1/+1 counter and an indestructible counter on Captain Marvel. (Activate each power-up ability only once. Reduce the cost by her mana cost if she entered this turn.)

## The Scorpion God
{3}{B}{R} — Legendary Creature — God — 6/5 — mythic
Whenever a creature with a -1/-1 counter on it dies, draw a card.
{1}{B}{R}: Put a -1/-1 counter on another target creature.
When The Scorpion God dies, return it to its owner's hand at the beginning of the next end step.

## Cultbrand Cinder
{4}{B/R} — Creature — Elemental Shaman — 3/3 — common
When this creature enters, put a -1/-1 counter on target creature.

## Crib Swap
{2}{W} — Kindred Instant — Shapeshifter — uncommon
Changeling (This card is every creature type.)
Exile target creature. Its controller creates a 1/1 colorless Shapeshifter creature token with changeling.

## Mad Auntie
{2}{B} — Creature — Goblin Shaman — 2/2 — uncommon
Other Goblin creatures you control get +1/+1.
{T}: Regenerate another target Goblin.

## Mass Polymorph
{5}{U} — Sorcery — rare
Exile all creatures you control, then reveal cards from the top of your library until you reveal that many creature cards. Put all creature cards revealed this way onto the battlefield, then shuffle the rest of the revealed cards into your library.

## Kusari-Gama
{3} — Artifact — Equipment — rare
Equipped creature has "{2}: This creature gets +1/+0 until end of turn."
Whenever equipped creature deals damage to a blocking creature, this Equipment deals that much damage to each other creature defending player controls.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Watchers of the Dead
{2} — Artifact Creature — Cat — 2/2 — uncommon
Exile this creature: Each opponent chooses two cards in their graveyard and exiles the rest.

## Dampen Thought
{1}{U} — Instant — Arcane — common
Target player mills four cards.
Splice onto Arcane {1}{U} (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Accelerated Evolution
{2}{G} — Enchantment — Aura — common
Flash
Enchant creature you control
When this Aura enters, enchanted creature gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)
Enchanted creature gets +2/+2.

## Burn Down the House
{3}{R}{R} — Sorcery — rare
Choose one —
• Burn Down the House deals 5 damage to each creature and each planeswalker.
• Create three 1/1 red Devil creature tokens with "When this token dies, it deals 1 damage to any target." They gain haste until end of turn.

## Loxodon Battle Priest
{4}{W} — Creature — Elephant Cleric — 3/5 — uncommon
At the beginning of combat on your turn, put a +1/+1 counter on another target creature you control.

## Hero's Downfall
{1}{B}{B} — Instant — uncommon
Destroy target creature or planeswalker.

## Amphin Mutineer
{3}{U} — Creature — Salamander Pirate — 3/3 — rare
When this creature enters, exile up to one target non-Salamander creature. That creature's controller creates a 4/3 blue Salamander Warrior creature token.
Encore {4}{U}{U} ({4}{U}{U}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Silvan Reveler
{2}{G}{U} — Creature — Elf Citizen — 3/2 — uncommon
When this creature enters, draw a card, then discard a card. If you discard a land card this way, put it from your graveyard onto the battlefield tapped.
Landfall — Whenever a land you control enters, you may pay {1}{G}{U}. If you do, return this card from your graveyard to your hand.

## Prosthetic Injector
{1} — Artifact — Equipment — uncommon
Equipped creature gets +0/+2 and has toxic 1. (Players dealt combat damage by equipped creature also get a poison counter.)
Equip {1}

## Salvaged Manaworker
{2} — Artifact Creature — Construct — 1/3 — common
{1}: Add one mana of any color. Activate only once each turn.

## Hoarder's Greed
{3}{B} — Sorcery — uncommon
You lose 2 life and draw two cards, then clash with an opponent. If you win, repeat this process. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Jackal, Genius Geneticist
{G}{U} — Legendary Creature — Human Scientist Villain — 1/1 — rare
Trample
Whenever you cast a creature spell with mana value equal to Jackal's power, copy that spell, except the copy isn't legendary. Then put a +1/+1 counter on Jackal. (The copy becomes a token.)

## Glyph Keeper
{3}{U}{U} — Creature — Sphinx — 5/3 — rare
Flying
Whenever this creature becomes the target of a spell or ability for the first time each turn, counter that spell or ability.
Embalm {5}{U}{U} ({5}{U}{U}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a white Zombie Sphinx with no mana cost. Embalm only as a sorcery.)

## Kill! Maim! Burn!
{3}{B}{R} — Instant — rare
Choose one or more —
• Destroy target artifact.
• Destroy target creature.
• Kill! Maim! Burn! deals 3 damage to target player.

## Neriv, Heart of the Storm
{1}{R}{W}{B} — Legendary Creature — Spirit Dragon — 4/5 — mythic
Flying
If a creature you control that entered this turn would deal damage, it deals twice that much damage instead.

## Ancient Ooze
{5}{G}{G} — Creature — Ooze — */* — rare
Ancient Ooze's power and toughness are each equal to the total mana value of other creatures you control.

## Emergency Powers
{5}{W}{U} — Instant — mythic
Each player shuffles their hand and graveyard into their library, then draws seven cards. Exile Emergency Powers.
Addendum — If you cast this spell during your main phase, you may put a permanent card with mana value 7 or less from your hand onto the battlefield.

## Numbing Dose
{3}{U}{U} — Enchantment — Aura — common
Enchant artifact or creature
Enchanted permanent doesn't untap during its controller's untap step.
At the beginning of the upkeep of enchanted permanent's controller, that player loses 1 life.

## Faerie Snoop
{1}{U}{B} — Creature — Faerie Detective — 1/4 — common
Flying
Disguise {1}{U/B}{U/B} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
When this creature is turned face up, look at the top two cards of your library. Put one into your hand and the other into your graveyard.

## Corroding Dragonstorm
{1}{B} — Enchantment — uncommon
When this enchantment enters, each opponent loses 2 life and you gain 2 life. Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
When a Dragon you control enters, return this enchantment to its owner's hand.

## Phyrexian Purge
{2}{B}{R} — Sorcery — rare
This spell costs 3 life more to cast for each target.
Destroy any number of target creatures.
