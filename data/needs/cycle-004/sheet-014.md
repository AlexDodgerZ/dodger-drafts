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

## Crusher Zendikon
{2}{R} — Enchantment — Aura — common
Enchant land
Enchanted land is a 4/2 red Beast creature with trample. It's still a land.
When enchanted land dies, return that card to its owner's hand.

## Thieves' Fortune
{2}{U} — Kindred Instant — Rogue — uncommon
Prowl {U} (You may cast this for its prowl cost if you dealt combat damage to a player this turn with a Rogue.)
Look at the top four cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

## Marsh Lurker
{3}{B} — Creature — Beast — 3/2 — common
Sacrifice a Swamp: This creature gains fear until end of turn. (It can't be blocked except by artifact creatures and/or black creatures.)

## Dovin Baan
{2}{W}{U} — Legendary Planeswalker — Dovin — mythic
+1: Until your next turn, up to one target creature gets -3/-0 and its activated abilities can't be activated.
−1: You gain 2 life and draw a card.
−7: You get an emblem with "Your opponents can't untap more than two permanents during their untap steps."

## Resize
{1}{G} — Instant — uncommon
Target creature gets +3/+3 until end of turn.
Recover {1}{G} (When a creature is put into your graveyard from the battlefield, you may pay {1}{G}. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

## Omenpath Journey
{3}{G} — Enchantment — mythic
When this enchantment enters, search your library for up to five land cards that have different names, exile them, then shuffle.
At the beginning of your end step, choose a card at random exiled with this enchantment and put it onto the battlefield tapped.

## Kor Blademaster
{1}{W} — Creature — Kor Warrior — 1/1 — uncommon
Double strike
Equipped Warriors you control have double strike.

## Vash, Freelance Archaeologist
{1}{B}{G} — Legendary Creature — Human Rogue Scientist — 2/4 — uncommon
At the beginning of your upkeep, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
Whenever a card leaves your graveyard, draw a card. This ability triggers only once each turn.

## Skeletal Grimace
{1}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1 and has "{B}: Regenerate this creature."

## Dwarven Armory
{2}{R}{R} — Enchantment — rare
{2}, Sacrifice a land: Put a +2/+2 counter on target creature. Activate only during any upkeep step.

## Werewolf Pack Leader
{G}{G} — Creature — Human Werewolf — 3/3 — rare
Pack tactics — Whenever this creature attacks, if you attacked with creatures with total power 6 or greater this combat, draw a card.
{3}{G}: Until end of turn, this creature has base power and toughness 5/3, gains trample, and is a Werewolf.

## Crown of Fury
{1}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+0 and has first strike.
Sacrifice this Aura: Enchanted creature and other creatures that share a creature type with it get +1/+0 and gain first strike until end of turn.

## Chitin Gravestalker
{5}{B} — Creature — Insect Warrior — 5/4 — common
This spell costs {1} less to cast for each artifact and/or creature card in your graveyard.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Jaya's Immolating Inferno
{X}{R}{R} — Legendary Sorcery — rare
(You may cast a legendary sorcery only if you control a legendary creature or planeswalker.)
Jaya's Immolating Inferno deals X damage to each of up to three targets.

## Sea Gate Oracle
{2}{U} — Creature — Human Wizard — 1/3 — common
When this creature enters, look at the top two cards of your library. Put one of them into your hand and the other on the bottom of your library.

## Nimbleclaw Adept
{3}{U} — Creature — Dragon Wizard — 2/3 — common
Bigby's Hand — {T}: Untap two other target permanents. Activate only as a sorcery and only once each turn.

## Chandra, Heart of Fire
{3}{R}{R} — Legendary Planeswalker — Chandra — mythic
+1: Discard your hand, then exile the top three cards of your library. Until end of turn, you may play cards exiled this way.
+1: Chandra deals 2 damage to any target.
−9: Search your graveyard and library for any number of red instant and/or sorcery cards, exile them, then shuffle. You may cast them this turn. Add six {R}.

## Azusa, Lost but Seeking
{2}{G} — Legendary Creature — Human Monk — 1/2 — rare
You may play two additional lands on each of your turns.

## Battle-Mad Ronin
{1}{R} — Creature — Human Samurai — 1/1 — common
Bushido 2 (Whenever this creature blocks or becomes blocked, it gets +2/+2 until end of turn.)
This creature attacks each combat if able.

## Gibbering Hyenas
{2}{G} — Creature — Hyena — 3/2 — common
This creature can't block black creatures.

## Scout the City
{1}{G} — Sorcery — common
Choose one —
• Look Around — Mill three cards. You may put a permanent card from among them into your hand. You gain 3 life. (To mill three cards, put the top three cards of your library into your graveyard.)
• Bring Down — Destroy target creature with flying.

## Militia Rallier
{2}{W} — Creature — Human Soldier — 3/3 — common
This creature can't attack alone.
Whenever this creature attacks, untap target creature.

## Primordial Sage
{4}{G}{G} — Creature — Spirit — 4/5 — rare
Whenever you cast a creature spell, you may draw a card.

## Lazotep Quarry
(no cost) — Land — Desert — rare
{T}: Add {C}.
{T}, Sacrifice a creature: Add one mana of any color.
{X}{2}, {T}, Sacrifice a Desert: Exile target creature card with mana value X from your graveyard. Create a token that's a copy of it, except it's a 4/4 black Zombie. Activate only as a sorcery.

## Patchwork Crawler
{1}{U} — Creature — Zombie Horror — 1/2 — rare
{2}{U}: Exile target creature card from your graveyard and put a +1/+1 counter on this creature.
This creature has all activated abilities of all creature cards exiled with it.

## Orazca Relic
{3} — Artifact — common
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
{T}: Add {C}.
{T}, Sacrifice this artifact: You gain 3 life and draw a card. Activate only if you have the city's blessing.

## Falcon Abomination
{2}{U} — Creature — Zombie Bird — 2/2 — common
Flying
When this creature enters, create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)

## Nullmage Advocate
{2}{G} — Creature — Insect Druid — 2/3 — common
{T}: Return two target cards from an opponent's graveyard to their hand. Destroy target artifact or enchantment.

## Hobble
{2}{W} — Enchantment — Aura — common
Enchant creature
When this Aura enters, draw a card.
Enchanted creature can't attack.
Enchanted creature can't block if it's black.

## Silverback Shaman
{3}{G}{G} — Creature — Ape Shaman — 5/4 — common
Trample
When this creature dies, draw a card.

## Aclazotz, Deepest Betrayal // Temple of the Dead
{3}{B}{B} — Legendary Creature — Bat God // Land — 4/4 — mythic
Flying, lifelink
Whenever Aclazotz attacks, each opponent discards a card. For each opponent who can't, you draw a card.
Whenever an opponent discards a land card, create a 1/1 black Bat creature token with flying.
When Aclazotz dies, return it to the battlefield tapped and transformed under its owner's control. // (Transforms from Aclazotz, Deepest Betrayal.)
{T}: Add {B}.
{2}{B}, {T}: Transform this land. Activate only if a player has one or fewer cards in hand and only as a sorcery.

## Medomai's Prophecy
{1}{U} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I — Scry 2.
II — Choose a card name.
III — When you cast a spell with the chosen name for the first time this turn, draw two cards.
IV — Look at the top card of each player's library.

## Servant of the Scale
{G} — Creature — Human Soldier — 0/0 — common
This creature enters with a +1/+1 counter on it.
When this creature dies, put X +1/+1 counters on target creature you control, where X is the number of +1/+1 counters on this creature.

## Frodo, Determined Hero
{1}{W} — Legendary Creature — Halfling Warrior — 2/2 — rare
Whenever Frodo enters or attacks, you may attach target Equipment you control with mana value 2 or 3 to Frodo.
During your turn, prevent all damage that would be dealt to Frodo.

## Felonious Rage
{R} — Instant — common
Target creature you control gets +2/+0 and gains haste until end of turn. When that creature dies this turn, create a 2/2 white and blue Detective creature token.

## Metamorphic Alteration
{1}{U} — Enchantment — Aura — rare
Enchant creature
As this Aura enters, choose a creature.
Enchanted creature is a copy of the chosen creature.

## Fireslinger
{1}{R} — Creature — Human Wizard — 1/1 — common
{T}: This creature deals 1 damage to any target and 1 damage to you.

## Urborg Mindsucker
{2}{B} — Creature — Horror — 2/2 — common
{B}, Sacrifice this creature: Target opponent discards a card at random. Activate only as a sorcery.

## Shadow of the Enemy
{3}{B}{B}{B} — Sorcery — mythic
Exile all creature cards from target player's graveyard. You may cast spells from among those cards for as long as they remain exiled, and mana of any type can be spent to cast them.

## Sliver Legion
{W}{U}{B}{R}{G} — Legendary Creature — Sliver — 7/7 — mythic
All Sliver creatures get +1/+1 for each other Sliver on the battlefield.

## Flowstone Embrace
{1}{R} — Enchantment — Aura — common
Enchant creature
{T}: Enchanted creature gets +2/-2 until end of turn.

## Etched Monstrosity
{5} — Artifact Creature — Phyrexian Golem — 10/10 — rare
This creature enters with five -1/-1 counters on it.
{W}{U}{B}{R}{G}, Remove five -1/-1 counters from this creature: Target player draws three cards.

## Quicksand Whirlpool
{5}{W} — Instant — common
This spell costs {3} less to cast if it targets a tapped creature.
Exile target creature.

## Noggle Bandit
{1}{U/R}{U/R} — Creature — Noggle Rogue — 2/2 — common
This creature can't be blocked except by creatures with defender.

## Jareth, Leonine Titan
{3}{W}{W}{W} — Legendary Creature — Cat Giant — 4/7 — rare
Whenever Jareth blocks, it gets +7/+7 until end of turn.
{W}: Jareth gains protection from the color of your choice until end of turn.

## Empyrial Archangel
{4}{G}{W}{W}{U} — Creature — Angel — 5/8 — rare
Flying
Shroud (This creature can't be the target of spells or abilities.)
All damage that would be dealt to you is dealt to this creature instead.

## Witch-king, Sky Scourge
{5}{B}{R} — Legendary Creature — Wraith Noble — 5/5 — mythic
Flying
Whenever you attack with one or more Wraiths, exile the top X cards of your library, where X is their total power. You may play those cards this turn.
Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

## Ash Zealot
{R}{R} — Creature — Human Warrior — 2/2 — rare
First strike, haste
Whenever a player casts a spell from a graveyard, this creature deals 3 damage to that player.

## Safe Haven
(no cost) — Land — special
{2}, {T}: Exile target creature you control.
At the beginning of your upkeep, you may sacrifice this land. If you do, return each card exiled with this land to the battlefield under its owner's control.

## Lilting Refrain
{1}{U} — Enchantment — uncommon
At the beginning of your upkeep, you may put a verse counter on this enchantment.
Sacrifice this enchantment: Counter target spell unless its controller pays {X}, where X is the number of verse counters on this enchantment.

## Glorious Enforcer
{5}{W}{W} — Creature — Angel — 5/5 — uncommon
Flying, lifelink
At the beginning of each combat, if you have more life than an opponent, this creature gains double strike until end of turn.

## Rune of Mortality
{1}{B} — Enchantment — Aura Rune — uncommon
Enchant permanent
When this Aura enters, draw a card.
As long as enchanted permanent is a creature, it has deathtouch.
As long as enchanted permanent is an Equipment, it has "Equipped creature has deathtouch."

## Reconnaissance Partition
{4} — Artifact Creature — Borg — 3/3 — rare
This creature enters with two charge counters on it.
{T}, Remove a counter from this creature: Choose one —
• Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
• Draw a card.

## They Came from the Pipes
{4}{U} — Enchantment — rare
When this enchantment enters, manifest dread twice. (To manifest dread, look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)
Whenever a face-down creature you control enters, draw a card.

## Sanctum of Fruitful Harvest
{2}{G} — Legendary Enchantment — Shrine — uncommon
At the beginning of your first main phase, add X mana of any one color, where X is the number of Shrines you control.

## Explosive Vegetation
{3}{G} — Sorcery — uncommon
Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

## Lightwheel Enhancements
{W} — Enchantment — Aura — common
Enchant creature or Vehicle
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
Enchanted permanent gets +1/+1 and has vigilance.
Max speed — You may cast this card from your graveyard.

## Bad Deal
{4}{B}{B} — Sorcery — uncommon
You draw two cards and each opponent discards two cards. Each player loses 2 life.

## Proft's Eidetic Memory
{1}{U} — Legendary Enchantment — rare
When Proft's Eidetic Memory enters, draw a card.
You have no maximum hand size.
At the beginning of combat on your turn, if you've drawn more than one card this turn, put X +1/+1 counters on target creature you control, where X is the number of cards you've drawn this turn minus one.

## Yuki-Onna
{3}{R} — Creature — Spirit — 3/1 — uncommon
When this creature enters, destroy target artifact.
Whenever you cast a Spirit or Arcane spell, you may return this creature to its owner's hand.

## Skywing Aven
{2}{U} — Creature — Bird Soldier — 2/1 — common
Flying
Discard a card: Return this creature to its owner's hand.

## Argent Sphinx
{2}{U}{U} — Creature — Sphinx — 4/3 — rare
Flying
Metalcraft — {U}: Exile this creature. Return it to the battlefield under your control at the beginning of the next end step. Activate only if you control three or more artifacts.

## Slipstream Eel
{5}{U}{U} — Creature — Fish Beast — 6/6 — common
This creature can't attack unless defending player controls an Island.
Cycling {1}{U} ({1}{U}, Discard this card: Draw a card.)

## Kozilek's Unsealing
{2}{U} — Enchantment — uncommon
Devoid (This card has no color.)
Whenever you cast a creature spell with mana value 4, 5, or 6, create two 0/1 colorless Eldrazi Spawn creature tokens with "Sacrifice this token: Add {C}."
Whenever you cast a creature spell with mana value 7 or greater, draw three cards.

## Arcum's Weathervane
{2} — Artifact — uncommon
{2}, {T}: Target snow land is no longer snow.
{2}, {T}: Target nonsnow basic land becomes snow.

## Lazav, Dimir Mastermind
{U}{U}{B}{B} — Legendary Creature — Shapeshifter — 3/3 — mythic
Hexproof
Whenever a creature card is put into an opponent's graveyard from anywhere, you may have Lazav become a copy of that card, except its name is Lazav, Dimir Mastermind, it's legendary in addition to its other types, and it has hexproof and this ability.

## Cytospawn Shambler
{6}{G} — Creature — Elemental Mutant — 0/0 — common
Graft 6 (This creature enters with six +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
{G}: Target creature with a +1/+1 counter on it gains trample until end of turn.

## Eye of Ramos
{3} — Artifact — rare
{T}: Add {U}.
Sacrifice this artifact: Add {U}.

## Wingnut, Bat on the Belfry
{1}{R} — Legendary Creature — Bat Mutant — 1/2 — uncommon
Alliance — Whenever another creature you control enters, Wingnut gains your choice of flying, menace, or haste until end of turn.
Whenever Wingnut attacks, each other attacking creature gets +1/+0 until end of turn.

## Ruthless Waterbender
{1}{B} — Creature — Human Soldier Ally — 1/3 — uncommon
Waterbend {2}: This creature gets +1/+1 until end of turn. Activate only during your turn. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

## Ghalta the Immovable
{8}{W} — Legendary Creature — Elder Dinosaur — 0/7 — uncommon
This spell costs {X} less to cast, where X is the greatest toughness among creatures you control.
Creatures you control can attack as though they didn't have defender.
Each creature you control with toughness greater than its power assigns combat damage equal to its toughness rather than its power.

## Seismic Rupture
{2}{R} — Sorcery — uncommon
Seismic Rupture deals 2 damage to each creature without flying.

## Appa, the Vigilant
{5}{W}{W} — Legendary Creature — Bison Ally — 6/6 — rare
Flying, vigilance
Whenever Appa or another Ally you control enters, creatures you control get +1/+1 and gain flying and vigilance until end of turn.

## Font of Agonies
{B} — Enchantment — rare
Whenever you pay life, put that many blood counters on this enchantment.
{1}{B}, Remove four blood counters from this enchantment: Destroy target creature.

## Mistfolk
{U}{U} — Creature — Illusion — 1/2 — common
{U}: Counter target spell that targets this creature.

## Memory Vampire
{4}{U}{B} — Creature — Vampire Detective — 4/4 — rare
Flying
Whenever this creature deals combat damage to a player, any number of target players each mill that many cards. Then you may collect evidence 9. When you do, you may cast target nonland card from defending player's graveyard without paying its mana cost.

## Renegade Doppelganger
{1}{U} — Creature — Shapeshifter — 0/1 — rare
Whenever another creature you control enters, you may have this creature become a copy of that creature until end of turn. (If it does, it loses this ability for the rest of the turn.)

## Frodo, Sauron's Bane
{W} — Legendary Creature — Halfling Citizen — 1/2 — rare
{W/B}{W/B}: If Frodo is a Citizen, it becomes a Halfling Scout with base power and toughness 2/3 and lifelink.
{B}{B}{B}: If Frodo is a Scout, it becomes a Halfling Rogue with "Whenever this creature deals combat damage to a player, that player loses the game if the Ring has tempted you four or more times this game. Otherwise, the Ring tempts you."

## Chocobo Kick
{1}{G} — Sorcery — common
Kicker—Return a land you control to its owner's hand. (You may return a land you control to its owner's hand in addition to any other costs as you cast this spell.)
Target creature you control deals damage equal to its power to target creature an opponent controls. If this spell was kicked, the creature you control deals twice that much damage instead.

## Tyvar Kell
{2}{G}{G} — Legendary Planeswalker — Tyvar — mythic
Elves you control have "{T}: Add {B}."
+1: Put a +1/+1 counter on up to one target Elf. Untap it. It gains deathtouch until end of turn.
0: Create a 1/1 green Elf Warrior creature token.
−6: You get an emblem with "Whenever you cast an Elf spell, it gains haste until end of turn and you draw two cards."

## Brine Seer
{3}{U} — Creature — Human Wizard — 1/1 — uncommon
{2}{U}, {T}: Reveal any number of blue cards in your hand. Counter target spell unless its controller pays {1} for each card revealed this way.

## Khalni Ambush // Khalni Territory
{2}{G} — Instant // Land — uncommon
Target creature you control fights target creature you don't control. (Each deals damage equal to its power to the other.) // This land enters tapped.
{T}: Add {G}.

## Skyclave Plunder
{4}{U} — Sorcery — uncommon
Look at the top X cards of your library, where X is three plus the number of creatures in your party. Put three of those cards into your hand and the rest on the bottom of your library in a random order. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

## Nerd Rage
{2}{U} — Enchantment — Aura — uncommon
Enchant creature
When this Aura enters, draw two cards.
Enchanted creature has "You have no maximum hand size" and "Whenever this creature attacks, if you have ten or more cards in hand, it gets +10/+10 until end of turn."

## Deeproot Waters
{2}{U} — Enchantment — uncommon
Whenever you cast a Merfolk spell, create a 1/1 blue Merfolk creature token with hexproof. (A creature with hexproof can't be the target of spells or abilities your opponents control.)

## Ogre Gatecrasher
{3}{R} — Creature — Ogre Rogue — 3/3 — common
When this creature enters, destroy target creature with defender.

## Tainted Indulgence
{U}{B} — Instant — uncommon
Draw two cards. Then discard a card unless there are five or more mana values among cards in your graveyard.

## Sand Squid
{3}{U} — Creature — Squid Beast — 2/2 — rare
Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
You may choose not to untap this creature during your untap step.
{T}: Tap target creature. That creature doesn't untap during its controller's untap step for as long as this creature remains tapped.

## Fate Foretold
{1}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, draw a card.
When enchanted creature dies, its controller draws a card.

## Fleecemane Lion
{G}{W} — Creature — Cat — 3/3 — rare
{3}{G}{W}: Monstrosity 1. (If this creature isn't monstrous, put a +1/+1 counter on it and it becomes monstrous.)
As long as this creature is monstrous, it has hexproof and indestructible.

## Unscythe, Killer of Kings
{U}{B}{B}{R} — Legendary Artifact — Equipment — rare
Equipped creature gets +3/+3 and has first strike.
Whenever a creature dealt damage by equipped creature this turn dies, you may exile that card. If you do, create a 2/2 black Zombie creature token.
Equip {2}

## Nesting Bot
{W} — Artifact Creature — Robot — 1/1 — uncommon
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
When this creature dies, create a 1/1 colorless Servo artifact creature token.
Max speed — This creature gets +1/+0.

## Heliod, God of the Sun
{3}{W} — Legendary Enchantment Creature — God — 5/6 — mythic
Indestructible
As long as your devotion to white is less than five, Heliod isn't a creature. (Each {W} in the mana costs of permanents you control counts toward your devotion to white.)
Other creatures you control have vigilance.
{2}{W}{W}: Create a 2/1 white Cleric enchantment creature token.

## Sparkspitter
{2}{R} — Creature — Elemental Spellshaper — 1/3 — common
{R}, {T}, Discard a card: Create a 3/1 red Elemental creature token named Spark Elemental. It has trample, haste, and "At the beginning of the end step, sacrifice this token."

## Questing Beast
{2}{G}{G} — Legendary Creature — Beast — 4/4 — mythic
Vigilance, deathtouch, haste
Questing Beast can't be blocked by creatures with power 2 or less.
Combat damage that would be dealt by creatures you control can't be prevented.
Whenever Questing Beast deals combat damage to an opponent, it deals that much damage to target planeswalker that player controls.

## Stalking Drone
{1}{G} — Creature — Eldrazi Drone — 2/2 — common
Devoid (This card has no color.)
{C}: This creature gets +1/+2 until end of turn. Activate only once each turn. ({C} represents colorless mana.)

## Souls of the Lost
{1}{B} — Creature — Spirit — */*+1 — rare
As an additional cost to cast this spell, discard a card or sacrifice a permanent.
Fathomless descent — Souls of the Lost's power is equal to the number of permanent cards in your graveyard and its toughness is equal to that number plus 1.

## Earthen Arms
{1}{G} — Sorcery — common
Put two +1/+1 counters on target permanent.
Awaken 4—{6}{G} (If you cast this spell for {6}{G}, also put four +1/+1 counters on target land you control and it becomes a 0/0 Elemental creature with haste. It's still a land.)

## Puppet Strings
{3} — Artifact — uncommon
{2}, {T}: You may tap or untap target creature.

## Kor Hookmaster
{2}{W} — Creature — Kor Soldier — 2/2 — common
When this creature enters, tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.

## Shinechaser
{1}{W}{U} — Creature — Faerie — 1/1 — uncommon
Flying, vigilance
This creature gets +1/+1 as long as you control an artifact.
This creature gets +1/+1 as long as you control an enchantment.

## Earthcraft
{1}{G} — Enchantment — rare
Tap an untapped creature you control: Untap target basic land.

## Sigiled Contender
{3}{W} — Creature — Human Warrior — 3/3 — uncommon
This creature has lifelink as long as it has a +1/+1 counter on it. (Damage dealt by this creature also causes you to gain that much life.)

## Kavu Lair
{2}{G} — Enchantment — rare
Whenever a creature with power 4 or greater enters, its controller draws a card.

## Maul of the Skyclaves
{2}{W} — Artifact — Equipment — rare
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +2/+2 and has flying and first strike.(It deals combat damage before creatures without first strike.)
Equip {2}{W}{W}

## Cradle of Vitality
{3}{W} — Enchantment — rare
Whenever you gain life, you may pay {1}{W}. If you do, put a +1/+1 counter on target creature for each 1 life you gained.

## Mindmelter
{1}{U}{B} — Creature — Eldrazi Drone — 2/2 — uncommon
Devoid (This card has no color.)
This creature can't be blocked.
{3}{C}: Target opponent exiles a card from their hand. Activate only as a sorcery. ({C} represents colorless mana.)

## Balduvian Atrocity
{2}{B} — Creature — Phyrexian Berserker — 2/3 — uncommon
Kicker {R} (You may pay an additional {R} as you cast this spell.)
Menace
When this creature enters, if it was kicked, return target creature card with mana value 3 or less from your graveyard to the battlefield. It gains haste. Sacrifice it at the beginning of the next end step.

## Diamond Lion
{2} — Artifact Creature — Cat — 2/2 — rare
{T}, Discard your hand, Sacrifice this creature: Add three mana of any one color. Activate only as an instant.

## Soul Snare
{W} — Enchantment — uncommon
{W}, Sacrifice this enchantment: Exile target creature that's attacking you or a planeswalker you control.

## Carnage, Crimson Chaos
{2}{B}{R} — Legendary Creature — Symbiote Villain — 4/3 — rare
Trample
When Carnage enters, return target creature card with mana value 3 or less from your graveyard to the battlefield. It gains "This creature attacks each combat if able" and "When this creature deals combat damage to a player, sacrifice it."
Mayhem {B}{R}

## Chancellor of the Tangle
{4}{G}{G}{G} — Creature — Phyrexian Beast — 6/7 — rare
You may reveal this card from your opening hand. If you do, at the beginning of your first main phase of the game, add {G}.
Reach, vigilance

## Reyav, Master Smith
{R}{W} — Legendary Creature — Dwarf Artificer — 2/2 — uncommon
Whenever a creature you control that's enchanted or equipped attacks, that creature gains double strike until end of turn.

## Breaker of Armies
{8} — Creature — Eldrazi — 10/8 — uncommon
All creatures able to block this creature do so.

## Cyclops Electromancer
{4}{R} — Creature — Cyclops Wizard — 4/2 — common
When this creature enters, it deals X damage to target creature an opponent controls, where X is the number of instant and sorcery cards in your graveyard.

## Dragon's Prey
{2}{B} — Instant — common
This spell costs {2} more to cast if it targets a Dragon.
Destroy target creature.

## Multiform Wonder
{5} — Artifact Creature — Construct — 3/3 — rare
When this creature enters, you get {E}{E}{E} (three energy counters).
Pay {E}: This creature gains your choice of flying, vigilance, or lifelink until end of turn.
Pay {E}: This creature gets +2/-2 or -2/+2 until end of turn.

## Child of Alara
{W}{U}{B}{R}{G} — Legendary Creature — Avatar — 6/6 — rare
Trample
When Child of Alara dies, destroy all nonland permanents. They can't be regenerated.

## Mirror March
{5}{R} — Enchantment — rare
Whenever a nontoken creature you control enters, flip a coin until you lose a flip. For each flip you won, create a token that's a copy of that creature. Those tokens gain haste. Exile them at the beginning of the next end step.

## Stormcaller of Keranos
{2}{R} — Creature — Human Shaman — 2/2 — uncommon
Haste
{1}{U}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Solarium Sentry
{G}{W} — Creature — Cat Soldier — 3/3 — rare
Whenever an opponent casts a spell with mana value 2 or less, you gain 2 life.

## Into the Fray
{R} — Instant — Arcane — common
Target creature attacks this turn if able.
Splice onto Arcane {R} (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Out of the Tombs
{2}{B} — Enchantment — rare
At the beginning of your upkeep, put two eon counters on this enchantment, then mill cards equal to the number of eon counters on it.
If you would draw a card while your library has no cards in it, instead return a creature card from your graveyard to the battlefield. If you can't, you lose the game.

## Nine-Fingers Keene
{1}{B}{G}{U} — Legendary Creature — Human Rogue — 4/4 — rare
Menace
Ward—Pay 9 life.
Whenever Nine-Fingers Keene deals combat damage to a player, look at the top nine cards of your library. You may put a Gate card from among them onto the battlefield. Then if you control nine or more Gates, put the rest into your hand. Otherwise, put the rest on the bottom of your library in a random order.

## Sliversmith
{2} — Artifact Creature — Spellshaper — 1/1 — uncommon
{1}, {T}, Discard a card: Create a 1/1 colorless Sliver artifact creature token named Metallic Sliver.

## Marvel Boy, Noh-Varr
{1}{R/W} — Legendary Creature — Kree Soldier Hero — 1/1 — uncommon
Whenever another creature you control enters and whenever you activate a power-up ability, put a +1/+1 counter on Marvel Boy.

## Lavakin Brawler
{3}{R} — Creature — Elemental Warrior — 2/4 — common
Whenever this creature attacks, it gets +1/+0 until end of turn for each Elemental you control.

## Unnerving Grasp
{2}{U} — Sorcery — uncommon
Return up to one target nonland permanent to its owner's hand. Manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

## Dragon Whelp
{2}{R}{R} — Creature — Dragon — 2/3 — uncommon
Flying
{R}: This creature gets +1/+0 until end of turn. If this ability has been activated four or more times this turn, sacrifice this creature at the beginning of the next end step.

## Azula, Cunning Usurper
{2}{U}{B}{B} — Legendary Creature — Human Noble Rogue — 4/4 — rare
Firebending 2 (Whenever this creature attacks, add {R}{R}. This mana lasts until end of combat.)
When Azula enters, target opponent exiles a nontoken creature they control, then they exile a nonland card from their graveyard.
During your turn, you may cast cards exiled with Azula and you may cast them as though they had flash. Mana of any type can be spent to cast those spells.

## Stoneshock Giant
{3}{R}{R} — Creature — Giant — 5/4 — uncommon
{6}{R}{R}: Monstrosity 3. (If this creature isn't monstrous, put three +1/+1 counters on it and it becomes monstrous.)
When this creature becomes monstrous, creatures without flying your opponents control can't block this turn.

## Twist Reality
{1}{U}{U} — Instant — common
Choose one —
• Counter target spell.
• Manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)

## Embereth Skyblazer
{3}{R} — Creature — Human Knight — 4/3 — rare
During your turn, this creature has flying.
Whenever this creature attacks, you may pay {2}{R}. If you do, creatures you control get +X/+0 until end of turn, where X is the number of opponents you have.

## Leonin Arbiter
{1}{W} — Creature — Cat Cleric — 2/2 — rare
Players can't search libraries. Any player may pay {2} for that player to ignore this effect until end of turn.

## Razorfin Abolisher
{2}{U} — Creature — Merfolk Wizard — 2/2 — uncommon
{1}{U}, {T}: Return target creature with a counter on it to its owner's hand.

## Jade Idol
{4} — Artifact — uncommon
Whenever you cast a Spirit or Arcane spell, this artifact becomes a 4/4 Spirit artifact creature until end of turn.

## Awesome Presence
{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't be blocked unless defending player pays {3} for each creature they control that's blocking it.

## Yawning Fissure
{4}{R} — Sorcery — common
Each opponent sacrifices a land of their choice.

## Liliana's Reaver
{2}{B}{B} — Creature — Zombie — 4/3 — rare
Deathtouch
Whenever this creature deals combat damage to a player, that player discards a card and you create a tapped 2/2 black Zombie creature token.

## Robaran Mercenaries
{3}{W} — Creature — Human Mercenary — 3/4 — rare
Vigilance
This creature has all activated abilities of all legendary creatures you control.

## Devastating Summons
{R} — Sorcery — rare
As an additional cost to cast this spell, sacrifice X lands.
Create two X/X red Elemental creature tokens.

## Doomskar
{3}{W}{W} — Sorcery — rare
Destroy all creatures.
Foretell {1}{W}{W} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Summon: Primal Odin
{4}{B}{B} — Enchantment Creature — Saga Knight — 5/3 — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Gungnir — Destroy target creature an opponent controls.
II — Zantetsuken — This creature gains "Whenever this creature deals combat damage to a player, that player loses the game."
III — Hall of Sorrow — Draw two cards. Each player loses 2 life.

## River's Rebuke
{4}{U}{U} — Sorcery — rare
Return all nonland permanents target player controls to their owner's hand.

## Aethertorch Renegade
{2}{R} — Creature — Human Rogue — 1/2 — uncommon
When this creature enters, you get {E}{E}{E}{E} (four energy counters).
{T}, Pay {E}{E}: This creature deals 1 damage to target creature.
{T}, Pay eight {E}: This creature deals 6 damage to target player or planeswalker.

## Sage of Mysteries
{U} — Creature — Human Wizard — 0/2 — uncommon
Constellation — Whenever an enchantment you control enters, target player mills two cards.

## Spellbane Centaur
{2}{G} — Creature — Centaur — 3/2 — rare
Creatures you control can't be the targets of blue spells or abilities from blue sources.

## Iridescent Hornbeetle
{4}{G} — Creature — Insect — 3/4 — uncommon
At the beginning of your end step, create a 1/1 green Insect creature token for each +1/+1 counter you've put on creatures under your control this turn.

## Even the Score
{X}{U}{U}{U} — Instant — mythic
This spell costs {U}{U}{U} less to cast if an opponent has drawn four or more cards this turn.
Draw X cards.

## Donal, Herald of Wings
{2}{U}{U} — Legendary Creature — Human Wizard — 3/3 — mythic
Whenever you cast a nonlegendary creature spell with flying, you may copy it, except the copy is a 1/1 Spirit in addition to its other types. Do this only once each turn. (The copy becomes a token.)

## Feroz's Ban
{6} — Artifact — rare
Creature spells cost {2} more to cast.

## Vampire Scrivener
{4}{B} — Creature — Vampire Warlock — 2/2 — uncommon
Flying
Whenever you gain life during your turn, put a +1/+1 counter on this creature.
Whenever you lose life during your turn, put a +1/+1 counter on this creature.

## Glidedive Duo
{4}{B} — Creature — Bat Lizard — 3/3 — common
Flying
When this creature enters, each opponent loses 2 life and you gain 2 life.

## Rush of Ice
{U} — Sorcery — common
Tap target creature. It doesn't untap during its controller's next untap step.
Awaken 3—{4}{U} (If you cast this spell for {4}{U}, also put three +1/+1 counters on target land you control and it becomes a 0/0 Elemental creature with haste. It's still a land.)

## Jett Reno, Problem Solver
{1}{U} — Legendary Creature — Human Artificer — 1/2 — uncommon
Whenever Jett Reno becomes tapped, surveil 1. If her power is 4 or greater, instead draw a card.
Whenever you face a dilemma, put a +1/+1 counter on Jett Reno. (You face a dilemma as you choose one or more modes for a spell or ability.)

## Repopulate
{1}{G} — Instant — common
Shuffle all creature cards from target player's graveyard into that player's library.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Sunderflock
{7}{U}{U} — Creature — Elemental — 5/5 — rare
This spell costs {X} less to cast, where X is the greatest mana value among Elementals you control.
Flying
When this creature enters, if you cast it, return all non-Elemental creatures to their owners' hands.

## Gobland
(no cost) — Land Creature — Mountain Goblin — 2/1 — rare
(Gobland isn't a spell, it's affected by summoning sickness, and it has "{T}: Add {R}.")
Gobland can't block.

## Syphon Essence
{2}{U} — Instant — common
Counter target creature or planeswalker spell. Create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

## Malfegor
{2}{B}{B}{R}{R} — Legendary Creature — Demon Dragon — 6/6 — rare
Flying
When Malfegor enters, discard your hand. Each opponent sacrifices a creature of their choice for each card discarded this way.

## Sunscape Apprentice
{W} — Creature — Human Wizard — 1/1 — common
{G}, {T}: Target creature gets +1/+1 until end of turn.
{U}, {T}: Put target creature you control on top of its owner's library.

## Bogslither's Embrace
{1}{B} — Sorcery — common
As an additional cost to cast this spell, blight 1 or pay {3}. (To blight 1, put a -1/-1 counter on a creature you control.)
Exile target creature.

## Obosh, the Preypiercer
{3}{B/R}{B/R} — Legendary Creature — Hellion Horror — 3/5 — rare
Companion — Your starting deck contains only cards with odd mana values and land cards. (If this card is your chosen companion, you may put it into your hand from outside the game for {3} as a sorcery.)
If a source you control with an odd mana value would deal damage to a permanent or player, it deals double that damage to that permanent or player instead.

## Hold the Gates
{2}{W} — Enchantment — uncommon
Creatures you control get +0/+1 for each Gate you control and have vigilance.

## Song of Eärendil
{3}{G}{U} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Scry 2, then draw two cards.
II — Create a Treasure token and a 2/2 blue Bird creature token with flying.
III — Put a flying counter on each creature you control without flying.

## Sarkhan's Rage
{4}{R} — Instant — common
Sarkhan's Rage deals 5 damage to any target. If you control no Dragons, Sarkhan's Rage deals 2 damage to you.

## Political Triumph
{W} — Enchantment — Plan — uncommon
Whenever a creature you control enters, scry 1 and put a plan counter on this enchantment.
When the fourth plan counter is put on this enchantment, sacrifice it, draw a card, and put a +1/+1 counter on each creature you control.

## Sage of Hours
{1}{U} — Creature — Human Wizard — 1/1 — mythic
Heroic — Whenever you cast a spell that targets this creature, put a +1/+1 counter on it.
Remove all +1/+1 counters from this creature: For each five counters removed this way, take an extra turn after this one.

## Luke Cage, Hero for Hire
{2}{R}{R} — Legendary Creature — Human Mercenary Hero — 4/4 — rare
Trample
At the beginning of combat on your turn, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Proctor of Potential
{W}{U} — Creature — Human Cleric — 3/1 — rare
Whenever this creature or another creature you control enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
{W}{U}: Return this card from your graveyard to the battlefield with a finality counter on it. Activate only if you've scried or surveilled this turn. (If a creature with a finality counter on it would die, exile it instead.)

## Safeguard
{3}{W}{W} — Enchantment — rare
{2}{W}: Prevent all combat damage that would be dealt by target creature this turn.

## Throne of Geth
{2} — Artifact — uncommon
{T}, Sacrifice an artifact: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Titanium Golem
{5} — Artifact Creature — Golem — 3/3 — common
{1}{W}: This creature gains first strike until end of turn.

## Psychic Vortex
{2}{U}{U} — Enchantment — rare
Cumulative upkeep—Draw a card. (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
At the beginning of your end step, sacrifice a land and discard your hand.

## Teferi's Ageless Insight
{2}{U}{U} — Legendary Enchantment — rare
If you would draw a card except the first one you draw in each of your draw steps, draw two cards instead.

## Jaded Response
{1}{U} — Instant — common
Counter target spell if it shares a color with a creature you control.

## Serrated Scorpion
{B} — Creature — Scorpion — 1/2 — common
When this creature dies, it deals 2 damage to each opponent and you gain 2 life.

## Chancellor of the Forge
{4}{R}{R}{R} — Creature — Phyrexian Giant — 5/5 — rare
You may reveal this card from your opening hand. If you do, at the beginning of the first upkeep, create a 1/1 red Phyrexian Goblin creature token with haste.
When this creature enters, create X 1/1 red Phyrexian Goblin creature tokens with haste, where X is the number of creatures you control.

## Iymrith, Desert Doom
{3}{U}{U} — Legendary Creature — Dragon — 5/5 — mythic
Flying
Iymrith has ward {4} as long as it's untapped.
Whenever Iymrith deals combat damage to a player, draw a card. Then if you have fewer than three cards in hand, draw cards equal to the difference.

## Valiant Rescuer
{1}{W} — Creature — Human Soldier — 3/1 — uncommon
Whenever you cycle another card for the first time each turn, create a 1/1 white Human Soldier creature token.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Undying Evil
{B} — Instant — common
Target creature gains undying until end of turn. (When it dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

## The Eleventh Hour
{3}{U} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Search your library for a Doctor card, reveal it, put it into your hand, then shuffle.
II — Create a Food token and a 1/1 white Human creature token with "Doctor spells you cast cost {1} less to cast."
III — Create a token that's a copy of target creature, except it's a legendary Alien named Prisoner Zero.

## Merrow Grimeblotter
{3}{U/B} — Creature — Merfolk Wizard — 2/2 — uncommon
{1}{U/B}, {Q}: Target creature gets -2/-0 until end of turn. ({Q} is the untap symbol.)

## Packsong Pup
{1}{G} — Creature — Wolf — 1/1 — uncommon
At the beginning of combat on your turn, if you control another Wolf or Werewolf, put a +1/+1 counter on this creature.
When this creature dies, you gain life equal to its power.

## Curfew
{U} — Instant — common
Each player returns a creature they control to its owner's hand.

## Storm, Force of Nature
{1}{G}{U}{R} — Legendary Creature — Mutant Hero — 3/4 — mythic
Flying, vigilance
Ceaseless Tempest — Whenever Storm deals combat damage to a player, the next instant or sorcery spell you cast this turn has storm. (When you cast it, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

## Haunted Fengraf
(no cost) — Land — common
{T}: Add {C}.
{3}, {T}, Sacrifice this land: Return a creature card at random from your graveyard to your hand.

## Port Inspector
{1}{U} — Creature — Human — 1/2 — common
Whenever this creature becomes blocked, you may look at defending player's hand.

## Lunatic Pandora
{1} — Legendary Artifact — common
{2}, {T}: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
{6}, {T}, Sacrifice Lunatic Pandora: Destroy target nonland permanent.

## Traumatize
{3}{U}{U} — Sorcery — rare
Target player mills half their library, rounded down.

## Satyr Piper
{2}{G} — Creature — Satyr Rogue — 2/1 — uncommon
{3}{G}: Target creature must be blocked this turn if able.

## Benalish Heralds
{3}{W} — Creature — Human Soldier — 2/4 — uncommon
{3}{U}, {T}: Draw a card.

## Night Revelers
{4}{R} — Creature — Vampire — 4/4 — common
This creature has haste as long as an opponent controls a Human.

## Devourer of Memory
{U}{B} — Creature — Nightmare — 2/1 — uncommon
Whenever one or more cards are put into your graveyard from your library, this creature gets +1/+1 until end of turn and can't be blocked this turn.
{1}{U}{B}: Mill a card.

## Chalice of Life // Chalice of Death
{3} — Artifact // Artifact — uncommon
{T}: You gain 1 life. Then if you have at least 10 life more than your starting life total, transform this artifact. // {T}: Target player loses 5 life.

## Boros Charm
{R}{W} — Instant — uncommon
Choose one —
• Boros Charm deals 4 damage to target player or planeswalker.
• Permanents you control gain indestructible until end of turn.
• Target creature gains double strike until end of turn.

## Level Up
{1}{G} — Enchantment — Aura — rare
Enchant creature
When this Aura enters, put a +1/+1 counter on enchanted creature.
Enchanted creature has "Whenever this creature attacks, double the number of +1/+1 counters on it. Then if it has power 10 or greater, draw a card."

## Samite Elder
{2}{W} — Creature — Human Cleric — 1/2 — rare
{T}: Choose target permanent you control. Creatures you control gain protection from each of that permanent's colors until end of turn.

## Urban Evolution
{3}{G}{U} — Sorcery — uncommon
Draw three cards. You may play an additional land this turn.

## Metalworker
{3} — Artifact Creature — Construct — 1/2 — rare
{T}: Reveal any number of artifact cards in your hand. Add {C}{C} for each card revealed this way.

## Fatespinner
{1}{U}{U} — Creature — Human Wizard — 1/2 — rare
At the beginning of each opponent's upkeep, that player chooses draw step, main phase, or combat phase. The player skips each instance of the chosen step or phase this turn.

## Skatewing Spy
{3}{U} — Creature — Vedalken Rogue Mutant — 2/3 — uncommon
{5}{U}: Adapt 2. (If this creature has no +1/+1 counters on it, put two +1/+1 counters on it.)
Each creature you control with a +1/+1 counter on it has flying.

## Erratic Visionary
{1}{U} — Creature — Human Wizard — 1/3 — common
{1}{U}, {T}: Draw a card, then discard a card.

## Rune of Flight
{1}{U} — Enchantment — Aura Rune — uncommon
Enchant permanent
When this Aura enters, draw a card.
As long as enchanted permanent is a creature, it has flying.
As long as enchanted permanent is an Equipment, it has "Equipped creature has flying."

## Restore Balance
(no cost) — Sorcery — mythic
Suspend 6—{W}
Each player chooses a number of lands they control equal to the number of lands controlled by the player who controls the fewest, then sacrifices the rest. Players sacrifice creatures and discard cards the same way.

## Sisay's Ingenuity
{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, draw a card.
Enchanted creature has "{2}{U}: Target creature becomes the color of your choice until end of turn."

## Knollspine Dragon
{5}{R}{R} — Creature — Dragon — 7/5 — rare
Flying
When this creature enters, you may discard your hand and draw cards equal to the damage dealt to target opponent this turn.

## Tidal Wave
{2}{U} — Instant — common
Create a 5/5 blue Wall creature token with defender. Sacrifice it at the beginning of the next end step.

## Niv-Mizzet, Supreme
{W}{U}{B}{R}{G} — Legendary Creature — Dragon Avatar — 5/5 — rare
Flying, hexproof from monocolored
Each instant and sorcery card in your graveyard that's exactly two colors has jump-start. (You may cast that card from your graveyard by discarding a card in addition to paying its other costs. Then exile it.)

## Glacial Ray
{1}{R} — Instant — Arcane — common
Glacial Ray deals 2 damage to any target.
Splice onto Arcane {1}{R} (As you cast an Arcane spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Quench
{1}{U} — Instant — common
Counter target spell unless its controller pays {2}.

## Horizon Scholar
{5}{U} — Creature — Sphinx — 4/4 — uncommon
Flying
When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Adaptive Automaton
{3} — Artifact Creature — Construct — 2/2 — rare
As this creature enters, choose a creature type.
This creature is the chosen type in addition to its other types.
Other creatures you control of the chosen type get +1/+1.

## Drake Familiar
{1}{U} — Creature — Drake — 2/1 — common
Flying
When this creature enters, sacrifice it unless you return an enchantment to its owner's hand.

## Spirit of Resistance
{2}{W} — Enchantment — rare
As long as you control a permanent of each color, prevent all damage that would be dealt to you.

## Shivan Wumpus
{3}{R} — Creature — Beast — 6/6 — rare
Trample
When this creature enters, any player may sacrifice a land of their choice. If a player does, put this creature on top of its owner's library.

## Cho-Arrim Legate
{2}{W} — Creature — Human Soldier — 1/2 — uncommon
If an opponent controls a Swamp and you control a Plains, you may cast this spell without paying its mana cost.
Protection from black

## Goblin Glasswright // Craft with Pride
{1}{R} // {R} — Creature — Goblin Sorcerer // Sorcery — 2/2 — common
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Lone Wolf
{2}{G} — Creature — Wolf — 2/2 — common
You may have this creature assign its combat damage as though it weren't blocked.

## Uncle Istvan
{1}{B}{B}{B} — Creature — Human — 1/3 — special
Prevent all damage that would be dealt to this creature by creatures.

## Glimpse of Freedom
{1}{U} — Instant — uncommon
Draw a card.
Escape—{2}{U}, Exile five other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

## Earth-Cult Elemental
{4}{R}{R} — Creature — Elemental — 6/6 — common
Siege Monster — When this creature enters, roll a d20.
1—9 | Each player sacrifices a permanent of their choice.
10—19 | Each opponent sacrifices a permanent of their choice.
20 | Each opponent sacrifices two permanents of their choice.

## Goblin Morningstar
{1}{R} — Artifact — Equipment — uncommon
Equipped creature gets +1/+0 and has trample.
Equip {1}{R}
When this Equipment enters, roll a d20.
1—9 | Create a 1/1 red Goblin creature token.
10—20 | Create a 1/1 red Goblin creature token, then attach this Equipment to it.

## Rankle, Master of Pranks
{2}{B}{B} — Legendary Creature — Faerie Rogue — 3/3 — rare
Flying, haste
Whenever Rankle deals combat damage to a player, choose any number —
• Each player discards a card.
• Each player loses 1 life and draws a card.
• Each player sacrifices a creature of their choice.

## Cosmium Blast
{1}{W} — Instant — common
Cosmium Blast deals 4 damage to target attacking or blocking creature.

## Soul of Innistrad
{4}{B}{B} — Creature — Avatar — 6/6 — mythic
Deathtouch
{3}{B}{B}: Return up to three target creature cards from your graveyard to your hand.
{3}{B}{B}, Exile this card from your graveyard: Return up to three target creature cards from your graveyard to your hand.

## Reborn Hero
{2}{W} — Creature — Human Soldier — 2/2 — rare
Vigilance
Threshold — As long as there are seven or more cards in your graveyard, this creature has "When this creature dies, you may pay {W}{W}. If you do, return this card to the battlefield under your control."

## Shadow Guildmage
{B} — Creature — Human Wizard — 1/1 — special
{U}, {T}: Put target creature you control on top of its owner's library.
{R}, {T}: This creature deals 1 damage to any target and 1 damage to you.

## Silver Scrutiny
{X}{U}{U} — Sorcery — rare
You may cast this spell as though it had flash if X is 3 or less.
Draw X cards.

## Frolicking Familiar // Blow Off Steam
{2}{U} // {R} — Creature — Otter Wizard // Instant — Adventure — 2/2 — uncommon
Flying
Whenever you cast an instant or sorcery spell, this creature gets +1/+1 until end of turn. // Blow Off Steam deals 1 damage to any target. (Then exile this card. You may cast the creature later from exile.)

## Stone Idol Generator
{5} — Artifact — rare
Whenever a creature you control attacks, you get {E} (an energy counter).
{T}, Pay six {E}: Create a 6/12 colorless Construct artifact creature token with trample. Activate only as a sorcery.

## Bushy Bodyguard
{1}{G} — Creature — Squirrel Warrior — 2/1 — uncommon
Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
When this creature enters, you may forage. If you do, put two +1/+1 counters on it. (To forage, exile three cards from your graveyard or sacrifice a Food.)

## Squelching Leeches
{2}{B}{B} — Creature — Leech — */* — uncommon
Squelching Leeches's power and toughness are each equal to the number of Swamps you control.

## Gandalf's Sanction
{1}{U}{R} — Sorcery — uncommon
Gandalf's Sanction deals X damage to target creature, where X is the number of instant and sorcery cards in your graveyard. Excess damage is dealt to that creature's controller instead.

## From Under the Floorboards
{3}{B}{B} — Sorcery — rare
Madness {X}{B}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)
Create three tapped 2/2 black Zombie creature tokens and you gain 3 life. If this spell's madness cost was paid, instead create X of those tokens and you gain X life.

## Sunder Shaman
{R}{R}{G}{G} — Creature — Giant Shaman — 5/5 — uncommon
This creature can't be blocked by more than one creature.
Whenever this creature deals combat damage to a player, destroy target artifact or enchantment that player controls.

## Gravitic Punch
{3}{R} — Sorcery — common
Target creature you control deals damage equal to its power to target player.
Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

## Gollum, Scheming Guide
{1}{B} — Legendary Creature — Halfling Horror — 2/1 — rare
Whenever Gollum attacks, look at the top two cards of your library, put them back in any order, then choose land or nonland. An opponent guesses whether the top card of your library is the chosen kind. Reveal that card. If they guessed right, remove Gollum from combat. Otherwise, you draw a card and Gollum can't be blocked this turn.

## Bash to Bits
{3}{R} — Instant — uncommon
Destroy target artifact.
Flashback {4}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Muscle Burst
{1}{G} — Instant — common
Target creature gets +X/+X until end of turn, where X is 3 plus the number of cards named Muscle Burst in all graveyards.

## Raze the Effigy
{R} — Instant — common
Choose one —
• Destroy target artifact.
• Target attacking creature gets +2/+2 until end of turn.

## Shamanic Revelation
{3}{G}{G} — Sorcery — rare
Draw a card for each creature you control.
Ferocious — You gain 4 life for each creature you control with power 4 or greater.

## Checkpoint Officer
{1}{W} — Creature — Human Soldier — 1/2 — common
{1}{W}, {T}: Tap target creature.

## Beckon Apparition
{W/B} — Instant — common
Exile target card from a graveyard. Create a 1/1 white and black Spirit creature token with flying.

## Arenson's Aura
{2}{W} — Enchantment — uncommon
{W}, Sacrifice an enchantment: Destroy target enchantment.
{3}{U}{U}: Counter target enchantment spell.

## Harmonize
{2}{G}{G} — Sorcery — uncommon
Draw three cards.

## Grenzo's Rebuttal
{4}{R}{R} — Sorcery — rare
Create a 4/4 red Ogre creature token. Starting with you, each player chooses an artifact, a creature, and a land from among the permanents controlled by the player to their left. Destroy each permanent chosen this way.

## Omen
{1}{U} — Sorcery — common
Look at the top three cards of your library, then put them back in any order. You may shuffle.
Draw a card.

## Sands of Delirium
{3} — Artifact — rare
{X}, {T}: Target player mills X cards.

## Arcane Proxy
{7} — Artifact Creature — Wizard — 4/3 — mythic
Prototype {1}{U}{U} — 2/1 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
When this creature enters, if you cast it, exile target instant or sorcery card with mana value less than or equal to this creature's power from your graveyard. Copy that card. You may cast the copy without paying its mana cost.

## Curious Colossus
{5}{W}{W} — Creature — Giant Warrior — 7/7 — mythic
When this creature enters, each creature target opponent controls loses all abilities, becomes a Coward in addition to its other types, and has base power and toughness 1/1.

## Zuko, Firebending Master
{1}{R} — Legendary Creature — Human Noble Ally — 2/2 — mythic
First strike
Firebending X, where X is the number of experience counters you have. (Whenever this creature attacks, add X {R}. This mana lasts until end of combat.)
Whenever you cast a spell during combat, you get an experience counter.

## Blazing Volley
{R} — Sorcery — common
Blazing Volley deals 1 damage to each creature your opponents control.

## Mysterious Egg
{1} — Creature — Egg — 0/2 — common
Whenever this creature mutates, put a +1/+1 counter on it.

## Omenspeaker
{1}{U} — Creature — Human Wizard — 1/3 — common
When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Sorcerer of the Fang
{1}{B} — Creature — Human Wizard Sorcerer — 1/3 — common
{5}{B}, {T}: This creature deals 2 damage to target opponent or planeswalker.

## Null Summoner
{2}{U}{B} — Creature — Human Warlock — 4/2 — rare
When this creature enters, if you cast it, target opponent reveals their hand. You choose a nonland card from it. Exile that card.
Threshold — As long as there are seven or more cards in your graveyard, you may cast the exiled card, and mana of any type can be spent to cast that spell.

## Long Road Home
{1}{W} — Instant — uncommon
Exile target creature. At the beginning of the next end step, return that card to the battlefield under its owner's control with a +1/+1 counter on it.

## Dragoon's Lance
{1}{W} — Artifact — Equipment — uncommon
Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
Equipped creature gets +1/+0 and is a Knight in addition to its other types.
During your turn, equipped creature has flying.
Gae Bolg — Equip {4}

## Kentaro, the Smiling Cat
{1}{W} — Legendary Creature — Human Samurai — 2/1 — rare
Bushido 1 (Whenever this creature blocks or becomes blocked, it gets +1/+1 until end of turn.)
You may pay {X} rather than pay the mana cost for Samurai spells you cast, where X is that spell's mana value.

## Biogenic Upgrade
{4}{G}{G} — Sorcery — uncommon
Distribute three +1/+1 counters among one, two, or three target creatures, then double the number of +1/+1 counters on each of those creatures.

## Maze's Mantle
{2}{G} — Enchantment — Aura — common
Flash
Enchant creature
When this Aura enters, if enchanted creature has toxic, that creature gains hexproof until end of turn.
Enchanted creature gets +2/+2.

## Alchemist's Greeting
{4}{R} — Sorcery — common
Alchemist's Greeting deals 4 damage to target creature.
Madness {1}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Jolene, the Plunder Queen
{2}{R}{G} — Legendary Creature — Human Warrior — 2/2 — rare
Whenever a player attacks one or more of your opponents, that attacking player creates a Treasure token.
If you would create one or more Treasure tokens, instead create those tokens plus an additional Treasure token.
Sacrifice five Treasures: Put five +1/+1 counters on Jolene.

## Weaver of Blossoms // Blossom-Clad Werewolf
{2}{G} — Creature — Human Werewolf // Creature — Werewolf — 2/3 — common
{T}: Add one mana of any color.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // {T}: Add two mana of any one color.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Bloodstone Cameo
{3} — Artifact — uncommon
{T}: Add {B} or {R}.

## Sand Silos
(no cost) — Land — rare
This land enters tapped.
You may choose not to untap this land during your untap step.
At the beginning of your upkeep, if this land is tapped, put a storage counter on it.
{T}, Remove any number of storage counters from this land: Add {U} for each storage counter removed this way.

## Igneous Elemental
{4}{R}{R} — Creature — Elemental — 4/3 — common
This spell costs {2} less to cast if there is a land card in your graveyard.
When this creature enters, you may have it deal 2 damage to target creature.

## Bloodforged Battle-Axe
{1} — Artifact — Equipment — rare
Equipped creature gets +2/+0.
Whenever equipped creature deals combat damage to a player, create a token that's a copy of this Equipment.
Equip {2}

## Nezumi Prowler
{1}{B} — Artifact Creature — Rat Ninja — 3/1 — uncommon
Ninjutsu {1}{B} ({1}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
When this creature enters, target creature you control gains deathtouch and lifelink until end of turn.

## Splatter Goblin
{1}{B} — Creature — Phyrexian Goblin — 2/1 — common
When this creature dies, target creature an opponent controls gets -1/-1 until end of turn.

## Trial of Agony
{R} — Sorcery — uncommon
Choose two target creatures controlled by the same opponent. That player chooses one of those creatures. Trial of Agony deals 5 damage to that creature, and the other can't block this turn.

## Onakke Javelineer
{4}{R} — Creature — Ogre Spirit — 5/4 — common
Reach
{T}: This creature deals 2 damage to target player or battle.

## Kill Switch
{3} — Artifact — rare
{2}, {T}: Tap all other artifacts. They don't untap during their controllers' untap steps for as long as this artifact remains tapped.

## Illuminated Folio
{5} — Artifact — Book — uncommon
{1}, {T}, Reveal two cards from your hand that share a color: Draw a card.

## Worldspine Wurm
{8}{G}{G}{G} — Creature — Wurm — 15/15 — mythic
Trample
When this creature dies, create three 5/5 green Wurm creature tokens with trample.
When Worldspine Wurm is put into a graveyard from anywhere, shuffle it into its owner's library.

## Otrimi, the Ever-Playful
{3}{B}{G}{U} — Legendary Creature — Nightmare Beast — 6/6 — mythic
Mutate {1}{B}{G}{U} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Trample
Whenever this creature deals combat damage to a player, return target creature card with mutate from your graveyard to your hand.

## Skittering Precursor
{2}{R} — Creature — Eldrazi Drone — 3/3 — uncommon
Devoid (This card has no color.)
Menace
Whenever you sacrifice a nontoken permanent, create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

## Riveteers Requisitioner
{1}{R} — Creature — Lizard Rogue — 3/1 — uncommon
When this creature dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Blitz {2}{R} (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)

## Fallaji Vanguard
{2}{R}{W} — Creature — Human Soldier — 2/3 — uncommon
First strike
Whenever this creature or another creature you control enters, target creature gets +2/+0 until end of turn.

## Enigma Drake
{1}{U}{R} — Creature — Drake — */4 — uncommon
Flying
Enigma Drake's power is equal to the number of instant and sorcery cards in your graveyard.

## Polliwallop
{3}{G} — Instant — common
Affinity for Frogs (This spell costs {1} less to cast for each Frog you control.)
Target creature you control deals damage equal to twice its power to target creature you don't control.

## Vapor Snag
{U} — Instant — common
Return target creature to its owner's hand. Its controller loses 1 life.

## Suki, Kyoshi Captain
{2}{W} — Legendary Creature — Human Warrior Ally — 3/3 — rare
Other Warriors you control get +1/+1.
{3}{W}: Attacking Warriors you control gain double strike until end of turn.

## Saru, Unthreatened
{2}{G} — Legendary Creature — Kelpien Officer — 3/2 — uncommon
Flash
When Saru enters, another target creature you control gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)

## Seedcradle Witch
{G/W} — Creature — Elf Shaman — 1/1 — uncommon
{2}{G}{W}: Target creature gets +3/+3 until end of turn. Untap that creature.

## Tibor and Lumia
{2}{U}{R} — Legendary Creature — Human Wizard — 3/3 — rare
Whenever you cast a blue spell, target creature gains flying until end of turn.
Whenever you cast a red spell, Tibor and Lumia deals 1 damage to each creature without flying.

## Chalk Outline
{3}{G} — Enchantment — uncommon
Whenever one or more creature cards leave your graveyard, create a 2/2 white and blue Detective creature token, then investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Veilborn Ghoul
{4}{B} — Creature — Zombie — 4/1 — uncommon
This creature can't block.
Whenever a Swamp you control enters, you may return this card from your graveyard to your hand.

## Frenzied Tilling
{3}{R}{G} — Sorcery — uncommon
Destroy target land. Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

## Vines of Vastwood
{G} — Instant — common
Kicker {G} (You may pay an additional {G} as you cast this spell.)
Target creature can't be the target of spells or abilities your opponents control this turn. If this spell was kicked, that creature gets +4/+4 until end of turn.

## Specimen Collector
{4}{U} — Creature — Vedalken Wizard — 2/1 — uncommon
When this creature enters, create a 1/1 green Squirrel creature token and a 0/3 blue Crab creature token.
When this creature dies, create a token that's a copy of target token you control.

## Behemoth Sledge
{1}{G}{W} — Artifact — Equipment — uncommon
Equipped creature gets +2/+2 and has trample and lifelink.
Equip {3}

## Tandem Lookout
{2}{U} — Creature — Human Scout — 2/1 — common
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as Tandem Lookout is paired with another creature, each of those creatures has "Whenever this creature deals damage to an opponent, draw a card."

## Iceridge Serpent
{4}{U} — Creature — Serpent — 3/3 — common
When this creature enters, return target creature an opponent controls to its owner's hand.

## Invasion of Azgol // Ashen Reaper
{B}{R} — Battle — Siege // Creature — Zombie Elemental — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, target player sacrifices a creature or planeswalker of their choice and loses 1 life. // Menace
At the beginning of your end step, put a +1/+1 counter on this creature if a permanent was put into a graveyard from the battlefield this turn.

## Shared Summons
{3}{G}{G} — Instant — rare
Search your library for up to two creature cards with different names, reveal them, put them into your hand, then shuffle.

## Archangel of Tithes
{1}{W}{W}{W} — Creature — Angel — 3/5 — mythic
Flying
As long as this creature is untapped, creatures can't attack you or planeswalkers you control unless their controller pays {1} for each of those creatures.
As long as this creature is attacking, creatures can't block unless their controller pays {1} for each of those creatures.

## Swallowed by Leviathan
{2}{U} — Instant — uncommon
Choose target spell. Surveil 2, then counter the chosen spell unless its controller pays {1} for each card in your graveyard. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Rattleback Apothecary
{2}{B} — Creature — Gorgon Warlock — 3/2 — uncommon
Deathtouch
Whenever you commit a crime, target creature you control gains your choice of menace or lifelink until end of turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)
