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

## Bold Defense
{2}{W} — Instant — common
Kicker {3}{W} (You may pay an additional {3}{W} as you cast this spell.)
Creatures you control get +1/+1 until end of turn. If this spell was kicked, instead creatures you control get +2/+2 and gain first strike until end of turn.

## Dog Umbra
{1}{W} — Enchantment — Aura — common
Flash
Enchant creature
As long as another player controls enchanted creature, it can't attack or block. Otherwise, this Aura has umbra armor. (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

## Nimble Larcenist
{W}{U}{B} — Creature — Bird Rogue — 2/1 — uncommon
Flying
When this creature enters, target opponent reveals their hand. You choose an artifact, instant, or sorcery card from it and exile that card.

## Elvish Eulogist
{G} — Creature — Elf Shaman — 1/1 — common
Sacrifice this creature: You gain 1 life for each Elf card in your graveyard.

## Spear Spewer
{R} — Creature — Goblin Warrior — 0/2 — common
Defender
{T}: This creature deals 1 damage to each player.

## Revel of the Fallen God
{3}{R}{R}{G}{G} — Sorcery — rare
Create four 2/2 red and green Satyr creature tokens with haste.

## Alpine Guide
{2}{R} — Snow Creature — Human Scout — 3/3 — uncommon
When this creature enters, you may search your library for a Mountain card, put that card onto the battlefield tapped, then shuffle.
This creature attacks each combat if able.
When this creature leaves the battlefield, sacrifice a Mountain.

## Glimmer Bairn
{G} — Creature — Ouphe — 1/2 — common
Sacrifice a token: This creature gets +2/+2 until end of turn.

## Fatal Lore
{2}{B}{B} — Sorcery — rare
An opponent chooses one —
• You draw three cards.
• You destroy up to two target creatures that player controls. They can't be regenerated. That player draws up to three cards.

## Demonic Pact
{2}{B}{B} — Enchantment — mythic
At the beginning of your upkeep, choose one that hasn't been chosen —
• This enchantment deals 4 damage to any target and you gain 4 life.
• Target opponent discards two cards.
• Draw two cards.
• You lose the game.

## Renowned Weaver
{G} — Creature — Human Shaman — 1/1 — common
{1}{G}, Sacrifice this creature: Create a 1/3 green Spider enchantment creature token with reach. (It can block creatures with flying.)

## Ilharg, the Raze-Boar
{3}{R}{R} — Legendary Creature — Boar God — 6/6 — mythic
Trample
Whenever Ilharg attacks, you may put a creature card from your hand onto the battlefield tapped and attacking. Return that creature to your hand at the beginning of the next end step.
When Ilharg dies or is put into exile from the battlefield, you may put it into its owner's library third from the top.

## Metalspinner's Puzzleknot
{2} — Artifact — common
When this artifact enters, you draw a card and you lose 1 life.
{2}{B}, Sacrifice this artifact: You draw a card and you lose 1 life.

## Subira, Tulzidi Caravanner
{2}{R} — Legendary Creature — Human Shaman — 2/3 — uncommon
Haste
{1}: Another target creature with power 2 or less can't be blocked this turn.
{1}{R}, {T}, Discard your hand: Until end of turn, whenever a creature you control with power 2 or less deals combat damage to a player, draw a card.

## Exotic Disease
{4}{B} — Sorcery — uncommon
Domain — Target player loses X life and you gain X life, where X is the number of basic land types among lands you control.

## Unbender Tine
{2}{W}{U} — Artifact — uncommon
{T}: Untap another target permanent.

## Balor
{3}{R}{R} — Creature — Demon — 5/5 — mythic
Flying
Whenever this creature attacks or dies, choose one or more. Each mode must target a different player.
• Target opponent draws three cards, then discards three cards at random.
• Target opponent sacrifices a nontoken artifact of their choice.
• This creature deals damage to target opponent equal to the number of cards in their hand.

## Herald of Dromoka
{1}{W} — Creature — Human Warrior — 2/2 — common
Vigilance
Other Warrior creatures you control have vigilance.

## Mindslicer
{2}{B}{B} — Creature — Horror — 4/3 — rare
When this creature dies, each player discards their hand.

## Pyre Zombie
{1}{B}{R} — Creature — Zombie — 2/1 — rare
At the beginning of your upkeep, if this card is in your graveyard, you may pay {1}{B}{B}. If you do, return it to your hand.
{1}{R}{R}, Sacrifice this creature: It deals 2 damage to any target.

## Krosan Tusker
{5}{G}{G} — Creature — Boar Beast — 6/5 — uncommon
Cycling {2}{G} ({2}{G}, Discard this card: Draw a card.)
When you cycle this card, you may search your library for a basic land card, reveal that card, put it into your hand, then shuffle. (Do this before you draw.)

## Vampiric Fury
{1}{R} — Instant — common
Vampire creatures you control get +2/+0 and gain first strike until end of turn. (They deal combat damage before creatures without first strike.)

## Teferi's Imp
{2}{U} — Creature — Imp — 1/1 — rare
Flying
Phasing (This phases in or out before you untap during each of your untap steps. While it's phased out, it's treated as though it doesn't exist.)
Whenever this creature phases out, discard a card.
Whenever this creature phases in, draw a card.

## Griffnaut Tracker
{3}{W} — Creature — Human Detective — 3/2 — common
Flying
When this creature enters, exile up to two target cards from a single graveyard.

## Bruenor Battlehammer
{2}{R}{W} — Legendary Creature — Dwarf Warrior — 5/3 — uncommon
Each creature you control gets +2/+0 for each Equipment attached to it.
You may pay {0} rather than pay the equip cost of the first equip ability you activate each turn.

## Spined Megalodon
{5}{U}{U} — Creature — Shark — 5/7 — common
Hexproof (This creature can't be the target of spells or abilities your opponents control.)
Whenever this creature attacks, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Army Ants
{1}{B}{R} — Creature — Insect — 1/1 — uncommon
{T}, Sacrifice a land: Destroy target land.

## Northern Air Temple
{B} — Legendary Enchantment — Shrine — uncommon
When Northern Air Temple enters, each opponent loses X life and you gain X life, where X is the number of Shrines you control.
Whenever another Shrine you control enters, each opponent loses 1 life and you gain 1 life.

## Ebony Treefolk
{1}{B}{G} — Creature — Treefolk — 3/3 — uncommon
{B}{G}: This creature gets +1/+1 until end of turn.

## Empty-Shrine Kannushi
{W} — Creature — Human Cleric — 1/1 — uncommon
This creature has protection from each color among permanents you control.

## Typhoid Mary, Fractured
{1}{B}{R} — Legendary Creature — Mutant Villain — 3/3 — rare
Whenever Typhoid Mary attacks, choose one at random. If you discarded a card this turn, you choose one instead.
• Mary — Create a Treasure token.
• Typhoid Mary — Draw a card.
• Bloody Mary — Each opponent loses 2 life and you gain 2 life.

## Infernal Kirin
{2}{B}{B} — Legendary Creature — Kirin Spirit — 3/3 — rare
Flying
Whenever you cast a Spirit or Arcane spell, target player reveals their hand and discards all cards with that spell's mana value.

## Megrim
{2}{B} — Enchantment — uncommon
Whenever an opponent discards a card, this enchantment deals 2 damage to that player.

## Steamclaw
{2} — Artifact — uncommon
{3}, {T}: Exile target card from a graveyard.
{1}, Sacrifice this artifact: Exile target card from a graveyard.

## Crystal Shard
{3} — Artifact — uncommon
{3}, {T} or {U}, {T}: Return target creature to its owner's hand unless its controller pays {1}.

## Siege Zombie
{1}{B} — Creature — Zombie — 2/2 — common
Tap three untapped creatures you control: Each opponent loses 1 life.

## Undercity's Embrace
{2}{B} — Instant — common
Target opponent sacrifices a creature of their choice. If you control a creature with power 4 or greater, you gain 4 life.

## Nantuko Mentor
{2}{G} — Creature — Insect Druid — 1/1 — rare
{2}{G}, {T}: Target creature gets +X/+X until end of turn, where X is that creature's power.

## Glimpse the Impossible
{2}{R} — Sorcery — common
Exile the top three cards of your library. You may play those cards this turn. At the beginning of the next end step, if any of those cards remain exiled, put them into your graveyard, then create a 0/1 colorless Eldrazi Spawn creature token for each card put into your graveyard this way. Those tokens have "Sacrifice this token: Add {C}."

## Ultimate Magic: Holy
{2}{W} — Instant — rare
Permanents you control gain indestructible until end of turn. If this spell was cast from exile, prevent all damage that would be dealt to you this turn.
Foretell {2}{W} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Titanbones, Towering Heart
{3}{G} — Legendary Creature — Skeleton Druid — 4/3 — uncommon
Reach
Whenever you gain life, put two +1/+1 counters on Titanbones.
When you discard this card, you gain 3 life.

## Jhoira, Ageless Innovator
{U}{R} — Legendary Creature — Human Artificer — 2/3 — rare
{T}: Put two ingenuity counters on Jhoira, then you may put an artifact card with mana value X or less from your hand onto the battlefield, where X is the number of ingenuity counters on Jhoira.

## Type-2 Phaser
{2} — Artifact — Equipment — uncommon
When this Equipment enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Equipped creature gets +3/+0.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Quick Draw
{R} — Instant — common
Target creature you control gets +1/+1 and gains first strike until end of turn. Creatures target opponent controls lose first strike and double strike until end of turn.

## Cemetery Recruitment
{1}{B} — Sorcery — common
Return target creature card from your graveyard to your hand. If it's a Zombie card, draw a card.

## Tidewalker
{2}{U} — Creature — Elemental — */* — uncommon
This creature enters with a time counter on it for each Island you control.
Vanishing (At the beginning of your upkeep, remove a time counter from this creature. When the last is removed, sacrifice it.)
Tidewalker's power and toughness are each equal to the number of time counters on it.

## Ojer Taq, Deepest Foundation // Temple of Civilization
{4}{W}{W} — Legendary Creature — God // Land — 6/6 — mythic
Vigilance
If one or more creature tokens would be created under your control, three times that many of those tokens are created instead.
When Ojer Taq dies, return it to the battlefield tapped and transformed under its owner's control. // (Transforms from Ojer Taq, Deepest Foundation.)
{T}: Add {W}.
{2}{W}, {T}: Transform this land. Activate only if you attacked with three or more creatures this turn and only as a sorcery.

## Neurok Invisimancer
{1}{U}{U} — Creature — Human Wizard — 2/1 — common
This creature can't be blocked.
When this creature enters, target creature can't be blocked this turn.

## Monstrous Hound
{3}{R} — Creature — Dog — 4/4 — rare
This creature can't attack unless you control more lands than defending player.
This creature can't block unless you control more lands than attacking player.

## Goblin Assault Team
{3}{R} — Creature — Goblin Warrior — 4/1 — common
Haste
When this creature dies, put a +1/+1 counter on target creature you control.

## Airtight Alibi
{2}{G} — Enchantment — Aura — common
Flash
Enchant creature
When this Aura enters, untap enchanted creature. It gains hexproof until end of turn. If it's suspected, it's no longer suspected.
Enchanted creature gets +2/+2 and can't become suspected.

## Cho-Manno's Blessing
{W}{W} — Enchantment — Aura — common
Flash
Enchant creature
As this Aura enters, choose a color.
Enchanted creature has protection from the chosen color. This effect doesn't remove this Aura.

## Falkenrath Gorger
{R} — Creature — Vampire Berserker — 2/1 — rare
Each Vampire creature card you own that isn't on the battlefield has madness. The madness cost is equal to its mana cost. (If you discard a card with madness, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Chorus of Woe
{B} — Sorcery — common
Creatures you control get +1/+0 until end of turn.

## Blood Scrivener
{1}{B} — Creature — Zombie Wizard — 2/1 — rare
If you would draw a card while you have no cards in hand, instead you draw two cards and you lose 1 life.

## Voidmage Apprentice
{1}{U} — Creature — Human Wizard — 1/1 — common
Morph {2}{U}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, counter target spell.

## Cautery Sliver
{R}{W} — Creature — Sliver — 2/2 — uncommon
All Slivers have "{1}, Sacrifice this permanent: This permanent deals 1 damage to any target."
All Slivers have "{1}, Sacrifice this permanent: Prevent the next 1 damage that would be dealt to target player, planeswalker, or Sliver creature this turn."

## Flash Conscription
{5}{R} — Instant — uncommon
Untap target creature and gain control of it until end of turn. That creature gains haste until end of turn. If {W} was spent to cast this spell, the creature gains "Whenever this creature deals combat damage, you gain that much life" until end of turn.

## Square Up
{1}{G/U} — Instant — common
Target creature has base power and toughness 4/4 until end of turn.

## Hearthcage Giant
{6}{R}{R} — Creature — Giant Warrior — 5/5 — uncommon
When this creature enters, create two 3/1 red Elemental Shaman creature tokens.
Sacrifice an Elemental: Target Giant creature gets +3/+1 until end of turn.

## Yarus, Roar of the Old Gods
{2}{R}{G} — Legendary Creature — Centaur Druid — 4/4 — rare
Other creatures you control have haste.
Whenever one or more face-down creatures you control deal combat damage to a player, draw a card.
Whenever a face-down creature you control dies, return it to the battlefield face down under its owner's control if it's a permanent card, then turn it face up.

## Soul of Ravnica
{4}{U}{U} — Creature — Avatar — 6/6 — mythic
Flying
{5}{U}{U}: Draw a card for each color among permanents you control.
{5}{U}{U}, Exile this card from your graveyard: Draw a card for each color among permanents you control.

## Xira Arien
{B}{R}{G} — Legendary Creature — Insect Wizard — 1/2 — rare
Flying
{B}{R}{G}, {T}: Target player draws a card.

## Unearthly Blizzard
{2}{R} — Sorcery — Arcane — common
Up to three target creatures can't block this turn.

## Realms Uncharted
{2}{G} — Instant — rare
Search your library for up to four land cards with different names and reveal them. An opponent chooses two of those cards. Put the chosen cards into your graveyard and the rest into your hand. Then shuffle.

## Gnostro, Voice of the Crags
{1}{U}{R}{W} — Legendary Creature — Chimera — 3/3 — rare
{T}: Choose one. X is the number of spells you've cast this turn.
• Scry X.
• Gnostro deals X damage to target creature.
• You gain X life.

## Barkshell Blessing
{G/W} — Instant — common
Target creature gets +2/+2 until end of turn.
Conspire (As you cast this spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose a new target for the copy.)

## Noggle Hedge-Mage
{2}{U/R} — Creature — Noggle Wizard — 2/2 — uncommon
When this creature enters, if you control two or more Islands, you may tap two target permanents.
When this creature enters, if you control two or more Mountains, you may have this creature deal 2 damage to target player or planeswalker.

## Elsha, Threefold Master
{U}{R}{W} — Legendary Creature — Djinn Monk — 1/1 — mythic
Trample
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever Elsha deals combat damage to a player, create that many 1/1 white Monk creature tokens with prowess.

## Necroplasm
{1}{B}{B} — Creature — Ooze — 1/1 — rare
At the beginning of your upkeep, put a +1/+1 counter on this creature.
At the beginning of your end step, destroy each creature with mana value equal to the number of +1/+1 counters on this creature.
Dredge 2 (If you would draw a card, you may mill two cards instead. If you do, return this card from your graveyard to your hand.)

## Urza, Lord High Artificer
{2}{U}{U} — Legendary Creature — Human Artificer — 1/4 — mythic
When Urza enters, create a 0/0 colorless Construct artifact creature token with "This token gets +1/+1 for each artifact you control."
Tap an untapped artifact you control: Add {U}.
{5}: Shuffle your library, then exile the top card. Until end of turn, you may play that card without paying its mana cost.

## Benevolent Unicorn
{1}{W} — Creature — Unicorn — 1/2 — common
If a spell would deal damage to a permanent or player, it deals that much damage minus 1 to that permanent or player instead.

## Fortuitous Find
{2}{B} — Sorcery — common
Choose one or both —
• Return target artifact card from your graveyard to your hand.
• Return target creature card from your graveyard to your hand.

## Precipitous Drop
{2}{B} — Enchantment — Aura — common
Enchant creature
When this Aura enters, venture into the dungeon. (Enter the first room or advance to the next room.)
Enchanted creature gets -2/-2. It gets -5/-5 instead as long as you've completed a dungeon.

## Dramatist's Puppet
{4} — Artifact Creature — Construct — 2/4 — common
When this creature enters, for each kind of counter on target permanent, put another counter of that kind on it or remove one from it.

## Queen Kayla bin-Kroog
{1}{R}{W} — Legendary Creature — Human Noble — 2/3 — rare
{4}, {T}: Discard all the cards in your hand, then draw that many cards. You may choose an artifact or creature card with mana value 1 you discarded this way, then do the same for artifact or creature cards with mana values 2 and 3. Return those cards to the battlefield. Activate only as a sorcery.

## Mirror Mockery
{1}{U} — Enchantment — Aura — rare
Enchant creature
Whenever enchanted creature attacks, you may create a token that's a copy of that creature. Exile that token at end of combat.

## Kargan Warleader
{1}{R}{W} — Creature — Human Warrior — 3/3 — uncommon
Other Warriors you control get +1/+1.

## Malcolm, the Eyes
{U}{R} — Legendary Creature — Siren Pirate — 2/2 — rare
Flying, haste
Whenever you cast your second spell each turn, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Firewing Phoenix
{3}{R} — Creature — Phoenix — 4/2 — uncommon
Flying
{1}{R}{R}{R}: Return this card from your graveyard to your hand.

## Lunar Frenzy
{X}{R} — Instant — uncommon
Target creature you control gets +X/+0 and gains first strike and trample until end of turn.

## Withering Curse
{1}{B}{B} — Sorcery — mythic
All creatures get -2/-2 until end of turn.
Infusion — If you gained life this turn, destroy all creatures instead.

## Rayne, Academy Chancellor
{2}{U} — Legendary Creature — Human Wizard — 1/1 — rare
Whenever you or a permanent you control becomes the target of a spell or ability an opponent controls, you may draw a card. You may draw an additional card if Rayne is enchanted.

## Echo Tracer
{2}{U} — Creature — Human Wizard — 2/2 — common
Morph {2}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, return target creature to its owner's hand.

## Rush of Inspiration // Crackling Falls
{1}{U/R}{U/R} — Instant // Land — uncommon
Draw two cards. Then discard a card at random unless you pay {E}{E} (two energy counters). // This land enters tapped.
{T}: Add {U} or {R}.

## Katara, Seeking Revenge
{3}{U/B} — Legendary Creature — Human Warrior Ally — 3/3 — uncommon
As an additional cost to cast this spell, you may waterbend {2}. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)
When Katara enters, draw a card, then discard a card unless her additional cost was paid.
Katara gets +1/+1 for each Lesson card in your graveyard.

## Hell's Caretaker
{3}{B} — Creature — Horror — 1/1 — rare
{T}, Sacrifice a creature: Return target creature card from your graveyard to the battlefield. Activate only during your upkeep.

## Experiment One
{G} — Creature — Human Ooze — 1/1 — uncommon
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
Remove two +1/+1 counters from this creature: Regenerate it. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Anafenza, Kin-Tree Spirit
{W}{W} — Legendary Creature — Spirit Soldier — 2/2 — uncommon
Whenever another nontoken creature you control enters, bolster 1. (Choose a creature with the least toughness among creatures you control and put a +1/+1 counter on it.)

## Avatar of Discord
{B/R}{B/R}{B/R} — Creature — Avatar — 5/3 — rare
({B/R} can be paid with either {B} or {R}.)
Flying
When this creature enters, sacrifice it unless you discard two cards.

## The Mountain-king's Return
{2}{W} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)
II — Return target creature card with mana value 3 or less from your graveyard to the battlefield.
III — Put a +1/+1 counter on up to one target creature.

## Picklock Prankster // Free the Fae
{1}{U} // {1}{U} — Creature — Faerie Rogue // Instant — Adventure — 1/3 — uncommon
Flying, vigilance // Mill four cards. Then put an instant, sorcery, or Faerie card from among the milled cards into your hand.

## Fire Nation Palace
(no cost) — Land — rare
This land enters tapped unless you control a basic land.
{T}: Add {R}.
{1}{R}, {T}: Target creature you control gains firebending 4 until end of turn. (Whenever it attacks, add {R}{R}{R}{R}. This mana lasts until end of combat.)

## Wisedrafter's Will
{U} — Enchantment — rare
Your opponents play with their hands revealed.
{U}, Sacrifice Wisedrafter's Will: Draw a card.
{U}{U}, Sacrifice Wisedrafter's Will: Counter target spell.

## Lesser Masticore
{2} — Artifact Creature — Masticore — 2/2 — uncommon
As an additional cost to cast this spell, discard a card.
{4}: This creature deals 1 damage to target creature.
Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Larval Scoutlander
{2}{G} — Artifact — Spacecraft — 3/3 — uncommon
When this Spacecraft enters, you may sacrifice a land or Lander. If you do, search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 7+.)
7+ | Flying

## Exclusion Ritual
{4}{W}{W} — Enchantment — uncommon
Imprint — When this enchantment enters, exile target nonland permanent.
Players can't cast spells with the same name as the exiled card.

## Thief of Existence
{1}{C}{G} — Creature — Eldrazi — 3/4 — rare
Devoid (This card has no color.)
When you cast this spell, exile up to one target noncreature, nonland permanent an opponent controls with mana value 4 or less. If you do, Thief of Existence gains "When this creature leaves the battlefield, target opponent draws a card."

## Elvish Vanguard
{1}{G} — Creature — Elf Warrior — 1/1 — common
Whenever another Elf enters, put a +1/+1 counter on this creature.

## Graf Rats
{1}{B} — Creature — Rat — 2/1 — uncommon
At the beginning of combat on your turn, if you both own and control this creature and a creature named Midnight Scavengers, exile them, then meld them into Chittering Host.

## Ugin's Insight
{3}{U}{U} — Sorcery — rare
Scry X, where X is the greatest mana value among permanents you control, then draw three cards.

## Devouring Strossus
{5}{B}{B}{B} — Creature — Phyrexian Horror — 9/9 — rare
Flying, trample
At the beginning of your upkeep, sacrifice a creature.
Sacrifice a creature: Regenerate this creature.

## Watcher for Tomorrow
{1}{U} — Creature — Human Wizard — 2/1 — uncommon
Hideaway 4 (When this creature enters, look at the top four cards of your library, exile one face down, then put the rest on the bottom in a random order.)
This creature enters tapped.
When this creature leaves the battlefield, put the exiled card into its owner's hand.

## God-Eternal Rhonas
{3}{G}{G} — Legendary Creature — Zombie God — 5/5 — mythic
Deathtouch
When God-Eternal Rhonas enters, double the power of each other creature you control until end of turn. Those creatures gain vigilance until end of turn.
When God-Eternal Rhonas dies or is put into exile from the battlefield, you may put it into its owner's library third from the top.

## Hazoret, Godseeker
{1}{R} — Legendary Creature — God — 5/3 — mythic
Indestructible, haste
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
{1}, {T}: Target creature with power 2 or less can't be blocked this turn.
Hazoret can't attack or block unless you have max speed.

## Vryn Wingmare
{2}{W} — Creature — Pegasus — 2/1 — uncommon
Flying
Noncreature spells cost {1} more to cast.

## Ancient Bronze Dragon
{5}{G}{G} — Creature — Elder Dragon — 7/7 — mythic
Flying
Whenever this creature deals combat damage to a player, roll a d20. When you do, put X +1/+1 counters on each of up to two target creatures, where X is the result.

## Sliver of Hope
{3}{W} — Creature — Sliver — 3/3 — rare
Slivers you control have hope. (Prevent all damage that would be dealt to attacking creatures with hope.)

## Bloodsoaked Insight // Sanguine Morass
{5}{B/R}{B/R} — Sorcery // Land — uncommon
This spell costs {1} less to cast for each 1 life your opponents have lost this turn.
Target opponent exiles the top three cards of their library. Until the end of your next turn, you may play those cards. If you cast a spell this way, mana of any type can be spent to cast it. // This land enters tapped.
{T}: Add {B} or {R}.

## Kaito Shizuki
{1}{U}{B} — Legendary Planeswalker — Kaito — mythic
At the beginning of your end step, if Kaito entered this turn, he phases out.
+1: Draw a card. Then discard a card unless you attacked this turn.
−2: Create a 1/1 blue Ninja creature token with "This token can't be blocked."
−7: You get an emblem with "Whenever a creature you control deals combat damage to a player, search your library for a blue or black creature card, put it onto the battlefield, then shuffle."

## Loathsome Chimera
{2}{G} — Creature — Chimera — 4/1 — common
Escape—{4}{G}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
This creature escapes with a +1/+1 counter on it.

## Bloodthirsty Conqueror
{3}{B}{B} — Creature — Vampire Knight — 5/5 — mythic
Flying, deathtouch
Whenever an opponent loses life, you gain that much life. (Damage causes loss of life.)

## Neera, Wild Mage
{4}{U}{R} — Legendary Creature — Human Elf Shaman — 2/7 — rare
Whenever you cast a spell, you may put it on the bottom of its owner's library. If you do, reveal cards from the top of your library until you reveal a nonland card. You may cast that card without paying its mana cost. Then put all revealed cards not cast this way on the bottom of your library in a random order. This ability triggers only once each turn.

## Prismatic Lens
{2} — Artifact — uncommon
{T}: Add {C}.
{1}, {T}: Add one mana of any color.

## Weirding Wood
{2}{G} — Enchantment — Aura — uncommon
Enchant land
When this Aura enters, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Enchanted land has "{T}: Add two mana of any one color."

## Dragonwing Glider
{3}{R}{R} — Artifact — Equipment — rare
For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.)
Equipped creature gets +2/+2 and has flying and haste.
Equip {3}{R}{R}

## Vraska the Unseen
{3}{B}{G} — Legendary Planeswalker — Vraska — mythic
+1: Until your next turn, whenever a creature deals combat damage to Vraska, destroy that creature.
−3: Destroy target nonland permanent.
−7: Create three 1/1 black Assassin creature tokens with "Whenever this token deals combat damage to a player, that player loses the game."

## Mind Warp
{X}{3}{B} — Sorcery — uncommon
Look at target player's hand and choose X cards from it. That player discards those cards.

## Kabira Outrider
{3}{W} — Creature — Human Warrior — 3/3 — common
When this creature enters, target creature gets +1/+1 until end of turn for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

## Balin, Loremaster
{3}{R}{R} — Legendary Creature — Dwarf Bard — 4/4 — rare
Storied (If you control three or more artifacts, legendaries, and/or Sagas, you have an enduring story for the rest of the game.)
Whenever Balin or another Dwarf you control enters, you may discard your hand. Draw X cards, where X is the number of cards discarded this way. If you have an enduring story, Balin deals X damage to each opponent.

## Blood Spatter Analysis
{B}{R} — Enchantment — rare
When this enchantment enters, it deals 3 damage to target creature an opponent controls.
Whenever one or more creatures die, mill a card and put a bloodstain counter on this enchantment. Then sacrifice it if it has five or more bloodstain counters on it. When you do, return target creature card from your graveyard to your hand.

## Pia Nalaar, Chief Mechanic
{G}{U}{R} — Legendary Creature — Human Artificer — 2/4 — mythic
Whenever one or more artifact creatures you control deal combat damage to a player, you get {E}{E} (two energy counters).
At the beginning of your end step, you may pay one or more {E}. If you do, create an X/X colorless Vehicle artifact token named Nalaar Aetherjet with flying and crew 2, where X is the amount of {E} paid this way.

## Yume, Chronicler of Valor
{1}{W} — Legendary Creature — Human Druid — 1/2 — rare
The first spell you cast during each of your turns has assist. When you cast that spell, if another player spent mana to cast it, you and that player each draw a card. (As you cast a spell with assist, you may choose another player. They may pay some or all of the generic mana in the spell's cost.)

## Junk Golem
{4} — Artifact Creature — Golem — 0/0 — rare
This creature enters with three +1/+1 counters on it.
At the beginning of your upkeep, sacrifice this creature unless you remove a +1/+1 counter from it.
{1}, Discard a card: Put a +1/+1 counter on this creature.

## Eddymurk Crab
{5}{U}{U} — Creature — Elemental Crab — 5/5 — uncommon
Flash
This spell costs {1} less to cast for each instant and sorcery card in your graveyard.
This creature enters tapped if it's not your turn.
When this creature enters, tap up to two target creatures.

## Marsh Flats
(no cost) — Land — rare
{T}, Pay 1 life, Sacrifice this land: Search your library for a Plains or Swamp card, put it onto the battlefield, then shuffle.

## Sunset Strikemaster
{1}{R} — Creature — Human Monk — 3/1 — uncommon
{T}: Add {R}.
{2}{R}, {T}, Sacrifice this creature: It deals 6 damage to target creature with flying.

## Dimensional Breach
{5}{W}{W} — Sorcery — rare
Exile all permanents. For as long as any of those cards remain exiled, at the beginning of each player's upkeep, that player returns one of the exiled cards they own to the battlefield.

## Dusk Feaster
{5}{B}{B} — Creature — Vampire — 4/5 — uncommon
Delirium — This spell costs {2} less to cast if there are four or more card types among cards in your graveyard.
Flying

## Glimpse the Cosmos
{1}{U} — Sorcery — uncommon
Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.
As long as you control a Giant, you may cast this card from your graveyard by paying {U} rather than paying its mana cost. If you cast this card this way and it would be put into your graveyard, exile it instead.

## Hustle // Bustle
{U/R} // {4}{R/G}{R/G} — Instant // Sorcery — uncommon
Target creature attacks or blocks this turn if able. // Creatures you control get +2/+2 and gain trample until end of turn. You may turn a creature you control face up.

## Azorius Justiciar
{2}{W}{W} — Creature — Human Wizard — 2/2 — uncommon
When this creature enters, detain up to two target creatures your opponents control. (Until your next turn, those creatures can't attack or block and their activated abilities can't be activated.)

## Cleanfall
{2}{W} — Sorcery — Arcane — uncommon
Destroy all enchantments.

## Recruitment Officer
{W} — Creature — Human Soldier — 2/1 — uncommon
{3}{W}: Look at the top four cards of your library. You may reveal a creature card with mana value 3 or less from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Glory Bearers
{3}{W} — Enchantment Creature — Human Cleric — 3/4 — common
Whenever another creature you control attacks, it gets +0/+1 until end of turn.

## Glissa, Herald of Predation
{3}{B}{G} — Legendary Creature — Phyrexian Zombie Elf — 3/5 — rare
At the beginning of combat on your turn, choose one —
• Incubate 2 twice. (To incubate 2, create an Incubator token with two +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
• Transform all Incubator tokens you control.
• Phyrexians you control gain first strike and deathtouch until end of turn.

## Sparktongue Dragon
{3}{R}{R} — Creature — Dragon — 3/3 — common
Flying
When this creature enters, you may pay {2}{R}. When you do, it deals 3 damage to any target.

## Sorin's Thirst
{B}{B} — Instant — common
Sorin's Thirst deals 2 damage to target creature and you gain 2 life.

## Eidolon of Astral Winds
{2}{W} — Enchantment Creature — Spirit — 2/4 — rare
Vigilance
Constellation — Whenever this creature or another enchantment you control enters, choose target creature you control. Until end of turn, that creature has base power and toughness 4/4 and gains flying.

## Ludevic, Necrogenius // Olag, Ludevic's Hubris
{U}{B} — Legendary Creature — Human Wizard // Legendary Creature — Zombie — 2/3 — rare
Whenever Ludevic enters or attacks, mill a card.
{X}{U}{U}{B}{B}, Exile X creature cards from your graveyard: Transform Ludevic. X can't be 0. Activate only as a sorcery. // As this creature transforms into Olag, Ludevic's Hubris, it becomes a copy of a creature card exiled with it, except its name is Olag, Ludevic's Hubris, it's 4/4, and it's a legendary blue and black Zombie in addition to its other colors and types. Put a number of +1/+1 counters on Olag equal to the number of creature cards exiled with it.

## Butcher's Glee
{2}{B} — Instant — common
Target creature gets +3/+0 and gains lifelink until end of turn. Regenerate it. (Damage dealt by a creature with lifelink also causes its controller to gain that much life.)

## Oversimplify
{3}{G}{U} — Sorcery — rare
Exile all creatures. Each player creates a 0/0 green and blue Fractal creature token and puts a number of +1/+1 counters on it equal to the total power of creatures they controlled that were exiled this way.

## Sea Gate Restoration // Sea Gate, Reborn
{4}{U}{U}{U} — Sorcery // Land — mythic
Draw cards equal to the number of cards in your hand plus one. You have no maximum hand size for the rest of the game. // As this land enters, you may pay 3 life. If you don't, it enters tapped.
{T}: Add {U}.

## Devouring Rage
{4}{R} — Instant — Arcane — common
As an additional cost to cast this spell, you may sacrifice any number of Spirits.
Target creature gets +3/+0 until end of turn. For each Spirit sacrificed this way, that creature gets an additional +3/+0 until end of turn.

## Sam Kirk, Xenoanthropologist
{3}{U} — Legendary Creature — Human Scientist — 3/3 — rare
Whenever an opponent casts a creature spell, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Thwart the Enemy
{2}{G} — Instant — common
Prevent all damage that would be dealt this turn by creatures your opponents control.

## Akki Coalflinger
{1}{R}{R} — Creature — Goblin Shaman — 2/2 — uncommon
First strike
{R}, {T}: Attacking creatures gain first strike until end of turn.

## Cosmic Rebirth
{1}{G}{W} — Instant — uncommon
Choose target permanent card in your graveyard. If it has mana value 3 or less, you may put it onto the battlefield. If you don't put it onto the battlefield, put it into your hand.
You gain 3 life.

## Crash and Burn
{3}{R} — Instant — common
Choose one —
• Destroy target Vehicle.
• Crash and Burn deals 6 damage to target creature or planeswalker.

## Gruesome Scourger
{3}{B}{B} — Creature — Orc Warrior — 3/3 — uncommon
When this creature enters, it deals damage to target opponent or planeswalker equal to the number of creatures you control.

## Rhino, Barreling Brute
{3}{R}{R}{G}{G} — Legendary Creature — Human Villain — 6/7 — uncommon
Vigilance, trample, haste
Whenever Rhino attacks, if you've cast a spell with mana value 4 or greater this turn, draw a card.

## Ruinous Minotaur
{1}{R}{R} — Creature — Minotaur Warrior — 5/2 — common
Whenever this creature deals damage to an opponent, sacrifice a land.

## Ire Shaman
{1}{R} — Creature — Orc Shaman — 2/1 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Megamorph {R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
When this creature is turned face up, exile the top card of your library. Until end of turn, you may play that card.

## Artistic Process
{3}{R}{R} — Sorcery — uncommon
Choose one —
• Artistic Process deals 6 damage to target creature.
• Artistic Process deals 2 damage to each creature you don't control.
• Create a 3/3 blue and red Elemental creature token with flying. It gains haste until end of turn.

## Absolver Thrull
{3}{W} — Creature — Thrull Cleric — 2/3 — common
Haunt (When this creature dies, exile it haunting target creature.)
When this creature enters or the creature it haunts dies, destroy target enchantment.

## Abundant Maw
{8} — Creature — Eldrazi Leech — 6/4 — common
Emerge {6}{B} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When you cast this spell, target opponent loses 3 life and you gain 3 life.

## Sanctuary Smasher
{4}{R}{R} — Creature — Rhino Beast — 6/4 — uncommon
First strike
Cycling {2}{R} ({2}{R}, Discard this card: Draw a card.)
When you cycle this card, put a first strike counter on target creature you control.

## Outrageous Robbery
{X}{B}{B} — Instant — rare
Target opponent exiles the top X cards of their library face down. You may look at and play those cards for as long as they remain exiled. If you cast a spell this way, you may spend mana as though it were mana of any type to cast it.

## Abomination
{3}{B}{B} — Creature — Horror — 2/6 — uncommon
Whenever this creature blocks or becomes blocked by a green or white creature, destroy that creature at end of combat.

## Oust
{W} — Sorcery — uncommon
Put target creature into its owner's library second from the top. Its controller gains 3 life.

## Season of Loss
{3}{B}{B} — Sorcery — mythic
Choose up to five {P} worth of modes. You may choose the same mode more than once.
{P} — Each player sacrifices a creature of their choice.
{P}{P} — Draw a card for each creature that died under your control this turn.
{P}{P}{P} — Each opponent loses X life, where X is the number of creature cards in your graveyard.

## Wall of Tanglecord
{2} — Artifact Creature — Wall — 0/6 — common
Defender
{G}: This creature gains reach until end of turn. (It can block creatures with flying.)

## Leaf Gilder
{1}{G} — Creature — Elf Druid — 2/1 — common
{T}: Add {G}.

## Madame Web, Clairvoyant
{4}{U}{U} — Legendary Creature — Mutant Advisor — 4/4 — uncommon
You may look at the top card of your library any time.
You may cast Spider spells and noncreature spells from the top of your library.
Whenever you attack, you may mill a card. (You may put the top card of your library into your graveyard.)

## Abzan Kin-Guard
{3}{G} — Creature — Human Warrior — 3/3 — uncommon
This creature has lifelink as long as you control a white or black permanent.

## White Mana Battery
{4} — Artifact — rare
{2}, {T}: Put a charge counter on this artifact.
{T}, Remove any number of charge counters from this artifact: Add {W}, then add an additional {W} for each charge counter removed this way.

## Heightened Reflexes
{R} — Instant — common
Target creature gets +1/+0 until end of turn. Put a first strike counter on it.

## Primal Surge
{8}{G}{G} — Sorcery — mythic
Exile the top card of your library. If it's a permanent card, you may put it onto the battlefield. If you do, repeat this process.

## Viseling
{4} — Artifact Creature — Phyrexian Construct — 2/2 — uncommon
At the beginning of each opponent's upkeep, this creature deals X damage to that player, where X is the number of cards in their hand minus 4.

## Gleeful Arsonist
{2}{R} — Creature — Human Wizard — 1/2 — rare
Whenever an opponent casts a noncreature spell, this creature deals damage equal to its power to that player.
Undying (When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield under its owner's control with a +1/+1 counter on it.)

## Mutilate
{2}{B}{B} — Sorcery — rare
All creatures get -1/-1 until end of turn for each Swamp you control.

## Kira Nerys, Firebrand
{1}{R}{W} — Legendary Creature — Bajoran Soldier — 4/3 — rare
Trample
If a creature you control would enter while you control an attacking creature, instead it enters tapped and attacking.
Whenever another creature you control enters, it gets +1/+1 until end of turn.

## Starlight Snare
{2}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.

## Part in Friendship
{4}{G} — Enchantment — rare
Whenever a nontoken creature you control dies, reveal cards from the top of your library until you reveal a creature card. If its mana value is less than or equal to the number of lands you control, put it onto the battlefield. Otherwise, put it into your hand. Put the rest on the bottom of your library in a random order. This ability triggers only once each turn.

## Defiant Bloodlord
{5}{B}{B} — Creature — Vampire — 4/5 — rare
Flying
Whenever you gain life, target opponent loses that much life.

## Reckless Impulse
{1}{R} — Sorcery — common
Exile the top two cards of your library. Until the end of your next turn, you may play those cards.

## Screeching Buzzard
{3}{B} — Creature — Bird — 2/2 — common
Flying
When this creature dies, each opponent discards a card.

## Lucius the Eternal
{3}{B}{R} — Legendary Creature — Astartes Warrior — 5/3 — rare
Haste
Armour of Shrieking Souls — When Lucius the Eternal dies, exile it and choose target creature an opponent controls. When that creature leaves the battlefield, return this card from exile to the battlefield under its owner's control.

## Morgue Toad
{2}{B} — Creature — Frog — 2/2 — common
Sacrifice this creature: Add {U}{R}.

## Jund Battlemage
{2}{R} — Creature — Human Shaman — 2/2 — uncommon
{B}, {T}: Target player loses 1 life.
{G}, {T}: Create a 1/1 green Saproling creature token.

## Village Ironsmith // Ironfang
{1}{R} — Creature — Human Werewolf // Creature — Werewolf — 1/1 — common
First strike
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // First strike
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Grimoire of the Dead
{4} — Legendary Artifact — Book — mythic
{1}, {T}, Discard a card: Put a study counter on Grimoire of the Dead.
{T}, Remove three study counters from Grimoire of the Dead and sacrifice it: Put all creature cards from all graveyards onto the battlefield under your control. They're black Zombies in addition to their other colors and types.

## Nightdrinker Moroii
{3}{B} — Creature — Vampire — 4/2 — uncommon
Flying
When this creature enters, you lose 3 life.
Disguise {B}{B} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

## Akroma's Memorial
{7} — Legendary Artifact — mythic
Creatures you control have flying, first strike, vigilance, trample, haste, and protection from black and from red.

## Geological Appraiser
{2}{R}{R} — Creature — Human Artificer — 3/2 — uncommon
When this creature enters, if you cast it, discover 3. (Exile cards from the top of your library until you exile a nonland card with mana value 3 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Cost of Brilliance
{2}{B} — Sorcery — common
Target player draws two cards and loses 2 life. Put a +1/+1 counter on up to one target creature.

## Charcoal Diamond
{2} — Artifact — common
This artifact enters tapped.
{T}: Add {B}.

## Case of the Gorgon's Kiss
{B} — Enchantment — Case — uncommon
When this Case enters, destroy up to one target creature that was dealt damage this turn.
To solve — Three or more creature cards were put into graveyards from anywhere this turn. (If unsolved, solve at the beginning of your end step.)
Solved — This Case is a 4/4 Gorgon creature with deathtouch and lifelink in addition to its other types.

## Agrus Kos, Spirit of Justice
{2}{R}{W} — Legendary Creature — Spirit Detective — 2/4 — mythic
Double strike, vigilance
Whenever Agrus Kos enters or attacks, choose up to one target creature. If it's suspected, exile it. Otherwise, suspect it. (A suspected creature has menace and can't block.)

## Nebelgast Beguiler
{4}{W} — Creature — Spirit — 2/5 — common
{W}, {T}: Tap target creature.

## Pokey, the Scallywagg
{U}{R} — Legendary Creature — Brushwagg Pirate — 2/2 — rare
Menace
If you would flip a coin, you may instead roll a d20. 1−10 is tails and 11−20 is heads. (It counts as rolling a die, not flipping a coin.)
If you would roll a d20, you may instead flip a coin. Tails is 1 and heads is 20. (It counts as flipping a coin, not rolling a die.)

## Duskshell Crawler
{1}{G} — Creature — Insect — 0/3 — common
When this creature enters, put a +1/+1 counter on target creature.
Each creature you control with a +1/+1 counter on it has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Death-Mask Duplicant
{7} — Artifact Creature — Shapeshifter — 5/5 — uncommon
Imprint — {1}: Exile target creature card from your graveyard.
As long as a card exiled with this creature has flying, this creature has flying. The same is true for fear, first strike, double strike, haste, landwalk, protection, and trample.

## Leatherhead, Iron Gator
{5}{G}{G} — Legendary Creature — Crocodile Mutant Rogue — 5/5 — rare
Trample, haste
Whenever Leatherhead attacks, put two +1/+1 counters on each creature you control.

## Antagonist Incorporator
{1}{W} — Artifact Creature — Borg — 2/3 — rare
Artifact creatures you control have "Whenever this creature deals combat damage to a player, you may pay {1}. If you do, create a 1/1 colorless Borg artifact creature token."

## Moderation
{1}{W}{U} — Enchantment — rare
You can't cast more than one spell each turn.
Whenever you cast a spell, draw a card.

## Myr Turbine
{5} — Artifact — rare
{T}: Create a 1/1 colorless Myr artifact creature token.
{T}, Tap five untapped Myr you control: Search your library for a Myr creature card, put it onto the battlefield, then shuffle.

## Taunting Elf
{G} — Creature — Elf — 0/1 — common
All creatures able to block this creature do so.

## Angelic Ascension
{1}{W} — Instant — uncommon
Exile target creature or planeswalker. Its controller creates a 4/4 white Angel creature token with flying.

## Heart of Light
{2}{W} — Enchantment — Aura — common
Enchant creature (Target a creature as you cast this. This card enters attached to that creature.)
Prevent all damage that would be dealt to and dealt by enchanted creature.

## Wirewood Symbiote
{G} — Creature — Insect — 1/1 — uncommon
Return an Elf you control to its owner's hand: Untap target creature. Activate only once each turn.

## The Caves of Androzani
{3}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I — Put two stun counters on each of up to two target tapped creatures.
II, III — For each non-Saga permanent, choose a counter on it. You may put an additional counter of that kind on that permanent.
IV — Search your library for a Doctor card, reveal it, put it into your hand, then shuffle.

## Grixis Sojourners
{1}{U}{B}{R} — Creature — Zombie Ogre — 4/3 — common
When you cycle this card and when this creature dies, you may exile target card from a graveyard.
Cycling {2}{B} ({2}{B}, Discard this card: Draw a card.)

## Galvanic Arc
{2}{R} — Enchantment — Aura — common
Enchant creature
When this Aura enters, it deals 3 damage to any target.
Enchanted creature has first strike.

## Old Rutstein
{1}{B}{G} — Legendary Creature — Human Peasant — 1/4 — rare
When Old Rutstein enters and at the beginning of your upkeep, mill a card. If a land card is milled this way, create a Treasure token. If a creature card is milled this way, create a 1/1 green Insect creature token. If a noncreature, nonland card is milled this way, create a Blood token.

## Ponder
{U} — Sorcery — common
Look at the top three cards of your library, then put them back in any order. You may shuffle.
Draw a card.

## Patron of the Nezumi
{5}{B}{B} — Legendary Creature — Spirit — 6/6 — rare
Rat offering (You may cast this spell any time you could cast an instant by sacrificing a Rat and paying the difference in mana costs between this and the sacrificed Rat. Mana cost includes color.)
Whenever a permanent is put into an opponent's graveyard, that player loses 1 life.

## Ranger's Guile
{G} — Instant — common
Target creature you control gets +1/+1 and gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)

## Vermiculos
{4}{B} — Creature — Horror — 1/1 — rare
Whenever an artifact enters, this creature gets +4/+4 until end of turn.

## Eyes in the Skies
{3}{W} — Instant — common
Create a 1/1 white Bird creature token with flying, then populate. (Create a token that's a copy of a creature token you control.)

## Lo and Li, Royal Advisors
{2}{B}{B} — Legendary Creature — Human Advisor — 3/3 — rare
Whenever an opponent discards a card or mills one or more cards, put a +1/+1 counter on each Advisor you control.
{2}{U/B}: Target player mills four cards. (They put the top four cards of their library into their graveyard.)

## Dinosaur Egg
{1}{G} — Creature — Dinosaur Egg — 0/3 — rare
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)
When this creature dies, you may discover X, where X is its toughness.

## Jetfire, Ingenious Scientist // Jetfire, Air Guardian
{4}{U} — Legendary Artifact Creature — Robot // Legendary Artifact — Vehicle — 3/4 — mythic
More Than Meets the Eye {3}{U} (You may cast this card converted for {3}{U}.)
Flying
Remove one or more +1/+1 counters from among artifacts you control: Target player adds that much {C}. This mana can't be spent to cast nonartifact spells. Convert Jetfire. // Living metal (During your turn, this Vehicle is also a creature.)
Flying
{U}{U}{U}: Convert Jetfire, then adapt 3. (If it has no +1/+1 counters on it, put three +1/+1 counters on it.)

## Broadcast Rambler
{4}{W} — Artifact — Vehicle — 5/4 — common
When this Vehicle enters, create a 1/1 colorless Thopter artifact creature token with flying.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Phyrexian Furnace
{1} — Artifact — uncommon
{T}: Exile the bottom card of target player's graveyard.
{1}, Sacrifice this artifact: Exile target card from a graveyard. Draw a card.

## Leatherhead, Swamp Stalker
{2}{G}{G} — Legendary Creature — Crocodile Mutant Rogue — 5/4 — rare
Trample
Leatherhead enters with a hexproof counter on her.
Whenever Leatherhead deals combat damage to a player, you may remove a counter from her. When you do, destroy target artifact or enchantment that player controls.

## Leap of Flame
{U}{R} — Instant — common
Replicate {U}{R} (When you cast this spell, copy it for each time you paid its replicate cost. You may choose new targets for the copies.)
Target creature gets +1/+0 and gains flying and first strike until end of turn.

## Abomination, Irradiated Brute
{2}{G}{G} — Legendary Creature — Gamma Villain — 4/4 — rare
Trample
Whenever a Gamma or Villain you control deals combat damage to a player, put that many +1/+1 counters on Abomination.

## Captain America, Living Legend
{1}{W}{U} — Legendary Creature — Human Soldier Hero — 3/4 — uncommon
Vigilance
Whenever a creature you control becomes tapped during your turn, if it's the first time that creature has become tapped this turn, untap it.

## Jaddi Offshoot
{G} — Creature — Plant — 0/3 — uncommon
Defender
Landfall — Whenever a land you control enters, you gain 1 life.

## Security Blockade
{2}{W} — Enchantment — Aura — uncommon
Enchant land
When this Aura enters, create a 2/2 white Knight creature token with vigilance.
Enchanted land has "{T}: Prevent the next 1 damage that would be dealt to you this turn."

## Touch of Moonglove
{B} — Instant — common
Target creature you control gets +1/+0 and gains deathtouch until end of turn. Whenever a creature dealt damage by that creature dies this turn, its controller loses 2 life. (Any amount of damage a creature with deathtouch deals to a creature is enough to destroy it.)

## Zaxara, the Exemplary
{1}{B}{G}{U} — Legendary Creature — Nightmare Hydra — 2/3 — mythic
Deathtouch
{T}: Add two mana of any one color.
Whenever you cast a spell with {X} in its mana cost, create a 0/0 green Hydra creature token, then put X +1/+1 counters on it.

## Prishe's Wanderings
{2}{G} — Instant — common
Search your library for a basic land card or Town card, put it onto the battlefield tapped, then shuffle. When you search your library this way, put a +1/+1 counter on target creature you control.

## Weftstalker Ardent
{2}{R} — Creature — Drix Artificer — 2/3 — uncommon
Whenever another creature or artifact you control enters, this creature deals 1 damage to each opponent.
Warp {R} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Ashnod's Altar
{3} — Artifact — uncommon
Sacrifice a creature: Add {C}{C}.

## Hamlet Vanguard
{2}{G} — Creature — Human Warrior — 1/1 — rare
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
This creature enters with two +1/+1 counters on it for each other nontoken Human you control.

## Winter, Cynical Opportunist
{2}{B}{G} — Legendary Creature — Human Warlock — 2/5 — mythic
Deathtouch
Whenever Winter attacks, mill three cards.
Delirium — At the beginning of your end step, you may exile any number of cards from your graveyard with four or more card types among them. If you do, put a permanent card from among them onto the battlefield with a finality counter on it.

## Haazda Officer
{2}{W} — Creature — Human Soldier — 3/2 — common
When this creature enters, target creature you control gets +1/+1 until end of turn.

## Omnivorous Flytrap
{2}{G} — Creature — Plant — 2/4 — rare
Delirium — Whenever this creature enters or attacks, if there are four or more card types among cards in your graveyard, distribute two +1/+1 counters among one or two target creatures. Then if there are six or more card types among cards in your graveyard, double the number of +1/+1 counters on those creatures.

## Wall of One Thousand Cuts
{3}{W}{W} — Creature — Wall — 3/5 — common
Defender, flying
{W}: This creature can attack this turn as though it didn't have defender.

## Duskmantle Guildmage
{U}{B} — Creature — Human Wizard — 2/2 — uncommon
{1}{U}{B}: Whenever a card is put into an opponent's graveyard from anywhere this turn, that player loses 1 life.
{2}{U}{B}: Target player mills two cards.

## Laquatus's Champion
{4}{B}{B} — Creature — Nightmare Horror — 6/3 — rare
When this creature enters, target player loses 6 life.
When this creature leaves the battlefield, that player gains 6 life.
{B}: Regenerate this creature.

## Nomads' Assembly
{4}{W}{W} — Sorcery — rare
Create a 1/1 white Kor Soldier creature token for each creature you control.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Mega Flare
{2}{R} — Sorcery — rare
Kicker {3}{R}{R}
If this spell was kicked, create a 6/6 red Dragon creature token with flying.
For each opponent, choose up to one target creature that player controls. Mega Flare deals damage equal to the greatest power among creatures you control to each of the chosen creatures.

## Gorbag of Minas Morgul
{1}{B} — Legendary Creature — Orc Soldier — 2/2 — uncommon
Whenever a Goblin or Orc you control deals combat damage to a player, you may sacrifice it. When you do, choose one —
• Draw a card.
• Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Way of the Necromancer
{1}{B} — Legendary Enchantment — uncommon
When Way of the Necromancer enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
Whenever a creature you control dies, put a loyalty counter on each planeswalker you control.

## Compleated Huntmaster
{2}{B} — Creature — Phyrexian Elf Warrior — 2/3 — uncommon
{1}, {T}, Sacrifice another creature or artifact: Incubate 3. (Create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

## Soratami Mirror-Guard
{3}{U} — Creature — Moonfolk Wizard — 3/1 — common
Flying
{2}, Return a land you control to its owner's hand: Target creature with power 2 or less can't be blocked this turn.

## Marionette Apprentice
{1}{B} — Creature — Human Artificer — 1/2 — uncommon
Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.)
Whenever another creature or artifact you control is put into a graveyard from the battlefield, each opponent loses 1 life.

## Haunted Cadaver
{3}{B} — Creature — Zombie — 2/2 — common
Whenever this creature deals combat damage to a player, you may sacrifice it. If you do, that player discards three cards.
Morph {1}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Angel of Finality
{3}{W} — Creature — Angel — 3/4 — uncommon
Flying
When this creature enters, exile target player's graveyard.

## King of the Oathbreakers
{2}{W}{B} — Legendary Creature — Spirit Noble — 3/3 — rare
Flying
Whenever King of the Oathbreakers or another Spirit you control becomes the target of a spell, it phases out. (Treat it and anything attached to it as though they don't exist until your next turn.)
Whenever King of the Oathbreakers or another Spirit you control phases in, create a tapped 1/1 white Spirit creature token with flying.

## Impossible Man
{2}{U} — Legendary Creature — Alien Shapeshifter — 1/4 — uncommon
Flying
{2}{U}: Impossible Man becomes a copy of another target permanent until end of turn, except his name is Impossible Man.

## Contentious Plan
{1}{U} — Sorcery — common
Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)
Draw a card.

## Graf Mole
{2}{G} — Creature — Mole Beast — 2/4 — uncommon
Whenever you sacrifice a Clue, you gain 3 life.

## Morbius the Living Vampire
{2}{U}{B} — Legendary Creature — Vampire Scientist Villain — 3/1 — uncommon
Flying, vigilance, lifelink
{U}{B}, Exile this card from your graveyard: Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

## Torch Slinger
{2}{R} — Creature — Goblin Shaman — 2/2 — common
Kicker {1}{R} (You may pay an additional {1}{R} as you cast this spell.)
When this creature enters, if it was kicked, it deals 2 damage to target creature.

## Whirlwind Technique
{4}{U}{U} — Instant — Lesson — uncommon
Target player draws two cards, then discards a card.
Airbend up to two target creatures. (To airbend a creature, exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)

## Novijen Sages
{4}{U}{U} — Creature — Human Advisor Mutant — 0/0 — uncommon
Graft 4 (This creature enters with four +1/+1 counters on it. Whenever another creature enters, you may move a +1/+1 counter from this creature onto it.)
{1}, Remove two +1/+1 counters from among creatures you control: Draw a card.

## Scavenging Harpy
{2}{B} — Creature — Harpy — 2/1 — common
Flying
When this creature enters, exile target card from an opponent's graveyard.

## Hamlet Glutton
{5}{G}{G} — Creature — Giant — 6/6 — common
Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
This spell costs {2} less to cast if it's bargained.
Trample
When this creature enters, you gain 3 life.

## Bronzebeak Moa
{2}{G}{W} — Creature — Bird — 2/2 — uncommon
Whenever another creature you control enters, this creature gets +3/+3 until end of turn.

## Stingscourger
{1}{R} — Creature — Goblin Warrior — 2/2 — common
Echo {3}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature enters, return target creature an opponent controls to its owner's hand.

## Silent-Blade Oni
{3}{U}{U}{B}{B} — Creature — Demon Ninja — 6/5 — rare
Ninjutsu {4}{U}{B} ({4}{U}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever this creature deals combat damage to a player, look at that player's hand. You may cast a spell from among those cards without paying its mana cost.

## Codie, Ravenous Codex
{3} — Legendary Artifact Creature — Book Construct — 1/4 — rare
Whenever you cast a prepared spell, copy it. You may choose new targets for the copy.
{W}{U}{B}{R}{G}, {T}: Each creature you control becomes prepared. (Only creatures with prepare spells can become prepared.)

## Orah, Skyclave Hierophant
{2}{W}{B} — Legendary Creature — Kor Cleric — 3/3 — rare
Lifelink
Whenever Orah or another Cleric you control dies, return target Cleric card with lesser mana value from your graveyard to the battlefield.

## Jacob Hauken, Inspector // Hauken's Insight
{1}{U} — Legendary Creature — Human Advisor // Legendary Enchantment — 0/2 — mythic
{T}: Draw a card, then exile a card from your hand face down. You may look at that card for as long as it remains exiled. You may pay {4}{U}{U}. If you do, transform Jacob Hauken. // At the beginning of your upkeep, exile the top card of your library face down. You may look at that card for as long as it remains exiled.
Once during each of your turns, you may play a land or cast a spell from among the cards exiled with this permanent without paying its mana cost.

## Ensnared by the Mara
{2}{R}{R} — Sorcery — rare
Each opponent faces a villainous choice — They exile cards from the top of their library until they exile a nonland card, then you may cast that card without paying its mana cost, or that player exiles the top four cards of their library and Ensnared by the Mara deals damage equal to the total mana value of those exiled cards to that player.

## Durable Coilbug
{1}{B} — Creature — Insect — 2/2 — common
{4}{B}: Return this card from your graveyard to your hand.

## Tolarian Geyser
{2}{U} — Sorcery — common
Kicker {W} (You may pay an additional {W} as you cast this spell.)
Return target creature to its owner's hand. Draw a card. If this spell was kicked, you gain 3 life.

## Golden Urn
{1} — Artifact — common
At the beginning of your upkeep, you may put a charge counter on this artifact.
{T}, Sacrifice this artifact: You gain life equal to the number of charge counters on this artifact.

## Raised by Wolves
{3}{G}{G} — Enchantment — Aura — uncommon
Enchant creature
When this Aura enters, create two 2/2 green Wolf creature tokens.
Enchanted creature gets +1/+1 for each Wolf you control.

## Hexhaven Battalion
{4}{W}{W} — Sorcery — common
Create three 2/2 colorless Wizard Soldier creature tokens named Cadet. Empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Rakeclaw Gargantuan
{2}{R}{G}{W} — Creature — Beast — 5/3 — common
{1}: Target creature with power 5 or greater gains first strike until end of turn.

## Hedron Crab
{U} — Creature — Crab — 0/2 — uncommon
Landfall — Whenever a land you control enters, target player mills three cards. (They put the top three cards of their library into their graveyard.)

## Autarch Mammoth
{4}{G}{G} — Creature — Elephant Mount — 5/5 — uncommon
When this creature enters and whenever it attacks while saddled, create a 3/3 green Elephant creature token.
Saddle 5 (Tap any number of other creatures you control with total power 5 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Levitating Statue
{2} — Artifact — uncommon
Flying
Whenever you cast a noncreature spell, put a +1/+1 counter on this artifact.
{2}: This artifact becomes a 1/1 Construct artifact creature until end of turn.

## Gem of Becoming
{3} — Artifact — uncommon
{3}, {T}, Sacrifice this artifact: Search your library for an Island card, a Swamp card, and a Mountain card. Reveal those cards, put them into your hand, then shuffle.

## Battle Menu
{1}{W} — Instant — uncommon
Choose one —
• Attack — Create a 2/2 white Knight creature token.
• Ability — Target creature gets +0/+4 until end of turn.
• Magic — Destroy target creature with power 4 or greater.
• Item — You gain 4 life.

## Strands of Undeath
{3}{B} — Enchantment — Aura — common
Enchant creature
When this Aura enters, target player discards two cards.
{B}: Regenerate enchanted creature.

## Guidelight Optimizer
{1}{U} — Artifact Creature — Robot — 2/1 — common
{T}: Add {U}. Spend this mana only to cast an artifact spell or activate an ability.

## Ulvenwald Hydra
{4}{G}{G} — Creature — Hydra — */* — mythic
Reach
Ulvenwald Hydra's power and toughness are each equal to the number of lands you control.
When this creature enters, you may search your library for a land card, put it onto the battlefield tapped, then shuffle.

## Curse of Oblivion
{3}{B} — Enchantment — Aura Curse — common
Enchant player
At the beginning of enchanted player's upkeep, that player exiles two cards from their graveyard.

## Forgotten Harvest
{1}{G} — Enchantment — rare
At the beginning of your upkeep, you may exile a land card from your graveyard. If you do, put a +1/+1 counter on target creature.

## Fang, Roku's Companion
{3}{R}{R} — Legendary Creature — Dragon — 4/4 — rare
Flying
Whenever Fang attacks, another target legendary creature you control gets +X/+0 until end of turn, where X is Fang's power.
When Fang dies, if he wasn't a Spirit, return this card to the battlefield under your control. He's a Spirit in addition to his other types.

## Marching Duodrone
{2} — Artifact Creature — Construct — 2/2 — common
Whenever this creature attacks, each player creates a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Viashino Firstblade
{1}{R}{W} — Creature — Lizard Soldier — 2/2 — common
Haste
When this creature enters, it gets +2/+2 until end of turn.

## Sophia, Dogged Detective
{1}{G}{W}{U} — Legendary Creature — Human Detective — 3/4 — mythic
When Sophia enters, create Tiny, a legendary 2/2 green Dog Detective creature token with trample.
{1}, Sacrifice an artifact token: Put a +1/+1 counter on each Dog you control.
Whenever a Dog you control deals combat damage to a player, create a Food token, then investigate.

## Savage Hunger
{2}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+0 and has trample.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Sokenzan, Crucible of Defiance
(no cost) — Legendary Land — rare
{T}: Add {R}.
Channel — {3}{R}, Discard this card: Create two 1/1 colorless Spirit creature tokens. They gain haste until end of turn. This ability costs {1} less to activate for each legendary creature you control.

## Rapier Wit
{1}{W} — Instant — common
Tap target creature. If it's your turn, put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Draw a card.

## Shard of the Nightbringer
{5}{B}{B}{B} — Creature — C'tan — 8/8 — rare
Flying
Drain Life — When this creature enters, if you cast it, target opponent loses half their life, rounded up. You gain life equal to the life lost this way.

## Daring Apprentice
{1}{U}{U} — Creature — Human Wizard — 1/1 — rare
{T}, Sacrifice this creature: Counter target spell.

## Revealing Wind
{2}{G} — Instant — common
Prevent all combat damage that would be dealt this turn. You may look at each face-down creature that's attacking or blocking.

## Wave of Rats
{3}{B} — Creature — Rat — 4/2 — rare
Trample
When this creature dies, if it dealt combat damage to a player this turn, return it to the battlefield under its owner's control.
Blitz {4}{B} (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)

## Cleaving Skyrider
{2}{W} — Creature — Human Warrior — 2/2 — uncommon
Flash
Kicker {2}{R} (You may pay an additional {2}{R} as you cast this spell.)
Flying
When this creature enters, if it was kicked, it deals X damage to any target, where X is the number of attacking creatures.

## Thoughtrender Lamia
{4}{B}{B} — Enchantment Creature — Lamia — 5/3 — uncommon
Constellation — Whenever this creature or another enchantment you control enters, each opponent discards a card.

## Dangerous Wager
{1}{R} — Instant — common
Discard your hand, then draw two cards.

## Heat Stroke
{2}{R} — Enchantment — rare
At end of combat, destroy each creature that blocked or was blocked this turn.

## Tenderize
{1}{G} — Instant — common
Target creature you control deals damage equal to its power to target creature an opponent controls.

## Exemplar of Strength
{1}{G} — Creature — Human Warrior — 4/4 — uncommon
When this creature enters, put three -1/-1 counters on target creature you control.
Whenever this creature attacks, remove a -1/-1 counter from it. If you do, you gain 1 life.

## Lavamancer's Skill
{1}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature has "{T}: This creature deals 1 damage to target creature."
As long as enchanted creature is a Wizard, it has "{T}: This creature deals 2 damage to target creature."

## Ornery Kudu
{2}{G} — Creature — Antelope — 3/4 — common
When this creature enters, put a -1/-1 counter on target creature you control.

## Fateful End
{2}{R} — Instant — uncommon
Fateful End deals 3 damage to any target. Scry 1.

## Irma, Part-Time Mutant
{2}{U} — Legendary Creature — Human Mutant Shapeshifter — 1/1 — rare
At the beginning of combat on your turn, Irma becomes a copy of up to one other target creature you control, except her name is Irma, Part-Time Mutant and she has this ability. Then put a +1/+1 counter on her.

## Bishop of Rebirth
{3}{W}{W} — Creature — Vampire Cleric — 3/4 — rare
Vigilance
Whenever this creature attacks, you may return target creature card with mana value 3 or less from your graveyard to the battlefield.

## Braids's Frightful Return
{2}{B} — Enchantment — Saga — uncommon
Read ahead (Choose a chapter and start with that many lore counters. Add one after your draw step. Skipped chapters don't trigger. Sacrifice after III.)
I — You may sacrifice a creature. If you do, each opponent discards a card.
II — Return target creature card from your graveyard to your hand.
III — Target opponent may sacrifice a nonland, nontoken permanent of their choice. If they don't, they lose 2 life and you draw a card.

## Glarewielder
{4}{R} — Creature — Elemental Shaman — 3/1 — uncommon
Haste
When this creature enters, up to two target creatures can't block this turn.
Evoke {1}{R} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Soulblast
{3}{R}{R}{R} — Instant — rare
As an additional cost to cast this spell, sacrifice all creatures you control.
Soulblast deals damage to any target equal to the total power of the sacrificed creatures.
