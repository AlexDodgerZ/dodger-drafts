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

## Incandescent Soulstoke
{2}{R} — Creature — Elemental Shaman — 2/2 — uncommon
Other Elemental creatures you control get +1/+1.
{1}{R}, {T}: You may put an Elemental creature card from your hand onto the battlefield. That creature gains haste until end of turn. Sacrifice it at the beginning of the next end step.

## Eight-and-a-Half-Tails
{W}{W} — Legendary Creature — Fox Cleric — 2/2 — rare
{1}{W}: Target permanent you control gains protection from white until end of turn.
{1}: Target spell or permanent becomes white until end of turn.

## Banishment
{3}{W} — Enchantment — uncommon
Flash
When this enchantment enters, exile target nonland permanent an opponent controls and all other nonland permanents your opponents control with the same name as that permanent until this enchantment leaves the battlefield.

## Zof Shade
{3}{B} — Creature — Shade — 2/2 — common
{2}{B}: This creature gets +2/+2 until end of turn.

## Breath of Fire
{1}{R} — Instant — common
Breath of Fire deals 2 damage to target creature.

## Sarulf's Packmate
{3}{G} — Creature — Wolf — 3/3 — common
When this creature enters, draw a card.
Foretell {1}{G} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Deflection
{3}{U} — Instant — rare
Change the target of target spell with a single target.

## Walking Dead
{1}{B} — Creature — Zombie — 1/1 — common
{B}: Regenerate this creature.

## Denzilore Fatehold
{1}{W}{U}{U} — Legendary Creature — Elder Sphinx — 3/4 — mythic
Flash
Flying
Whenever you scry or surveil, put a +1/+1 counter on each creature you control.

## Noble Benefactor
{2}{U} — Creature — Human Cleric — 2/2 — uncommon
When this creature dies, each player may search their library for a card and put that card into their hand. Then each player who searched their library this way shuffles.

## Wall of Vapor
{3}{U} — Creature — Wall — 0/1 — common
Defender (This creature can't attack.)
Prevent all damage that would be dealt to this creature by creatures it's blocking.

## Crossbones, Malicious Mercenary
{3}{B} — Legendary Creature — Human Mercenary Villain — 3/3 — uncommon
Deathtouch
Whenever another Villain you control enters, put a +1/+1 counter on Crossbones. He deals 2 damage to each opponent. This ability triggers only once each turn.

## The Misty Mountains Cold
{2}{R} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I, II, III, IV — Create a Treasure token. Then if you control four or more Treasures, sacrifice this Saga. If you do, create a 6/6 red Dragon creature token with flying. (A Treasure token is an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Ridged Kusite
{B} — Creature — Horror Spellshaper — 1/1 — common
{1}{B}, {T}, Discard a card: Target creature gets +1/+0 and gains first strike until end of turn.

## Ghastly Demise
{B} — Instant — common
Destroy target nonblack creature if its toughness is less than or equal to the number of cards in your graveyard.

## Promise of Bunrei
{2}{W} — Enchantment — rare
When a creature you control dies, sacrifice this enchantment. If you do, create four 1/1 colorless Spirit creature tokens.

## Patron of the Akki
{4}{R}{R} — Legendary Creature — Spirit — 5/5 — rare
Goblin offering (You may cast this spell any time you could cast an instant by sacrificing a Goblin and paying the difference in mana costs between this and the sacrificed Goblin. Mana cost includes color.)
Whenever Patron of the Akki attacks, creatures you control get +2/+0 until end of turn.

## Holy Avenger
{2}{W} — Artifact — Equipment — rare
Equipped creature has double strike.
Whenever equipped creature deals combat damage, you may put an Aura card from your hand onto the battlefield attached to it.
Equip {2}{W}

## Sunblade Elf
{G} — Creature — Elf Warrior — 1/1 — uncommon
This creature gets +1/+1 as long as you control a Plains.
{4}{W}: Creatures you control get +1/+1 until end of turn.

## Horncaller's Chant
{7}{G} — Sorcery — common
Create a 4/4 green Rhino creature token with trample, then populate. (Create a token that's a copy of a creature token you control.)

## Lance
{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has first strike.

## Forked Bolt
{R} — Sorcery — common
Forked Bolt deals 2 damage divided as you choose among one or two targets.

## Blightspeaker
{1}{B} — Creature — Human Rebel Cleric — 1/1 — common
{T}: Target player loses 1 life.
{4}, {T}: Search your library for a Rebel permanent card with mana value 3 or less, put it onto the battlefield, then shuffle.

## Skirk Outrider
{3}{R} — Creature — Goblin — 2/2 — common
As long as you control a Beast, this creature gets +2/+2 and has trample.

## Legion Guildmage
{R}{W} — Creature — Human Wizard — 2/2 — uncommon
{5}{R}, {T}: This creature deals 3 damage to each opponent.
{2}{W}, {T}: Tap another target creature.

## Hexgold Slith
{1}{W} — Creature — Slith — 2/1 — common
When this creature enters, you get {E}{E} (two energy counters).
Whenever this creature attacks, you may pay {E}{E}. If you do, it gains first strike until end of turn.
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

## Dawnbringer Cleric
{1}{W} — Creature — Human Cleric — 1/3 — common
When this creature enters, choose one —
• Cure Wounds — You gain 2 life.
• Dispel Magic — Destroy target enchantment.
• Gentle Repose — Exile target card from a graveyard.

## Ghost Hounds
{1}{B} — Creature — Dog Spirit — 1/1 — uncommon
Vigilance
Whenever this creature blocks or becomes blocked by a white creature, this creature gains first strike until end of turn.

## Dispersal Technician
{4}{U} — Creature — Vedalken Artificer — 3/2 — common
When this creature enters, you may return target artifact to its owner's hand.

## Woodwork Prodigy // Soul Tether
{2}{R/G} // {2}{R/G} — Creature — Cat Druid // Sorcery — 3/3 — uncommon
At the beginning of your upkeep, if this creature isn't prepared, it becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Create a Heartwood token. (It's a red and green artifact with "{T}: Add {R} or {G}.")

## Raving Visionary
{1}{U} — Creature — Merfolk Wizard — 1/1 — uncommon
{U}, {T}: Draw a card, then discard a card.
Delirium — {2}{U}, {T}: Draw a card. Activate only if there are four or more card types among cards in your graveyard.

## Tornado Elemental
{5}{G}{G} — Creature — Elemental — 6/6 — rare
When this creature enters, it deals 6 damage to each creature with flying.
You may have this creature assign its combat damage as though it weren't blocked.

## The Council of Four
{3}{W}{U} — Legendary Creature — Human Noble — 0/8 — rare
Whenever a player draws their second card during their turn, you draw a card.
Whenever a player casts their second spell during their turn, you create a 2/2 white Knight creature token.

## Night Terrors
{2}{B} — Sorcery — common
Target player reveals their hand. You choose a nonland card from it. Exile that card.

## Thalia, Heretic Cathar
{2}{W} — Legendary Creature — Human Soldier — 3/2 — rare
First strike
Creatures and nonbasic lands your opponents control enter tapped.

## Raven Familiar
{2}{U} — Creature — Bird — 1/2 — uncommon
Flying
Echo {2}{U} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature enters, look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

## Midnight Snack
{2}{B} — Enchantment — uncommon
Raid — At the beginning of your end step, if you attacked this turn, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
{2}{B}, Sacrifice this enchantment: Target opponent loses X life, where X is the amount of life you gained this turn.

## Price of Betrayal
{B} — Sorcery — uncommon
Remove up to five counters from target artifact, creature, planeswalker, or opponent.

## Grave Endeavor
{5}{B}{B} — Instant — rare
Roll two d10 and choose one result. Return a creature card from your graveyard to the battlefield with a number of +1/+1 counters on it equal to that result. Then each opponent loses X life and you gain X life, where X is the other result.

## Skemfar Avenger
{1}{B} — Creature — Elf Berserker — 3/1 — rare
Whenever another nontoken Elf or Berserker you control dies, you draw a card and you lose 1 life.

## Treasure Dredger
{1}{B} — Creature — Human Rogue — 2/2 — uncommon
{1}, {T}, Pay 1 life: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Agency Coroner
{4}{B} — Creature — Ogre Cleric — 3/6 — common
{2}{B}, Sacrifice another creature: Draw a card. If the sacrificed creature was suspected, draw two cards instead.

## Voq, Torchbearer
{3}{B} — Legendary Creature — Klingon Spy — 4/3 — rare
Menace
ChoH'a' — You may have Voq enter as a copy of a creature card in a graveyard, except he's a Klingon Spy in addition to his other types and has menace.

## Unsubstantiate
{1}{U} — Instant — uncommon
Return target spell or creature to its owner's hand.

## Painter's Studio // Defaced Gallery
{2}{R} // {1}{R} — Enchantment — Room // Enchantment — Room — uncommon
When you unlock this door, exile the top two cards of your library. You may play them until the end of your next turn.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Whenever you attack, attacking creatures you control get +1/+0 until end of turn.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Honor the God-Pharaoh
{2}{R} — Sorcery — common
As an additional cost to cast this spell, discard a card.
Draw two cards. Amass Zombies 1. (Put a +1/+1 counter on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

## Cat-Gator
{6}{B} — Creature — Fish Crocodile — 3/2 — uncommon
Lifelink
When this creature enters, it deals damage equal to the number of Swamps you control to any target.

## Summoner's Sending
{1}{W} — Enchantment — rare
At the beginning of your end step, you may exile target creature card from a graveyard. If you do, create a 1/1 white Spirit creature token with flying. Put a +1/+1 counter on it if the exiled card's mana value is 4 or greater.

## Prismatic Geoscope
{5} — Artifact — rare
This artifact enters tapped.
Domain — {T}: Add X mana in any combination of colors, where X is the number of basic land types among lands you control.

## Ixhel, Scion of Atraxa
{1}{W}{B}{G} — Legendary Creature — Phyrexian Angel — 2/5 — mythic
Flying, vigilance, toxic 2
Corrupted — At the beginning of your end step, each opponent who has three or more poison counters exiles the top card of their library face down. You may look at and play those cards for as long as they remain exiled, and you may spend mana as though it were mana of any color to cast those spells.

## Halimar Excavator
{1}{U} — Creature — Human Wizard Ally — 1/3 — common
Whenever this creature or another Ally you control enters, target player mills X cards, where X is the number of Allies you control.

## Voltaic Servant
{2} — Artifact Creature — Construct — 1/3 — common
At the beginning of your end step, untap target artifact.

## Windcaller Aven
{4}{U}{U} — Creature — Bird Wizard — 4/3 — common
Flying
Cycling {U} ({U}, Discard this card: Draw a card.)
When you cycle this card, target creature gains flying until end of turn.

## Twisted Fealty
{2}{R} — Sorcery — uncommon
Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn.
Create a Wicked Role token attached to up to one target creature. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1. When this token is put into a graveyard, each opponent loses 1 life.)

## Grip of Phyresis
{2}{U} — Instant — uncommon
Gain control of target Equipment, then create a 0/0 black Phyrexian Germ creature token and attach that Equipment to it.

## Cellar Door
{2} — Artifact — uncommon
{3}, {T}: Target player puts the bottom card of their library into their graveyard. If it's a creature card, you create a 2/2 black Zombie creature token.

## Windreader Sphinx
{5}{U}{U} — Creature — Sphinx — 3/7 — rare
Flying
Whenever a creature with flying attacks, you may draw a card.

## Spark Jolt
{R} — Instant — common
Spark Jolt deals 1 damage to any target. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Bite Down on Crime
{3}{G} — Sorcery — common
As an additional cost to cast this spell, you may collect evidence 6. This spell costs {2} less to cast if evidence was collected. (To collect evidence 6, exile cards with total mana value 6 or greater from your graveyard.)
Target creature you control gets +2/+0 until end of turn. It deals damage equal to its power to target creature you don't control.

## Relic Retriever
{1}{R} — Creature — Spirit Monkey — 2/1 — rare
First strike
At the beginning of each end step, if a card left your graveyard this turn, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Return to Battle
{B} — Sorcery — common
Return target creature card from your graveyard to your hand.

## Vohar, Vodalian Desecrator
{U}{B} — Legendary Creature — Phyrexian Merfolk Wizard — 1/2 — uncommon
{T}: Draw a card, then discard a card. If you discarded an instant or sorcery card this way, each opponent loses 1 life and you gain 1 life.
{2}, Sacrifice Vohar: You may cast target instant or sorcery card from your graveyard this turn. If that spell would be put into your graveyard, exile it instead. Activate only as a sorcery.

## Spellbinder
{3} — Artifact — Equipment — rare
Imprint — When this Equipment enters, you may exile an instant card from your hand.
Whenever equipped creature deals combat damage to a player, you may copy the exiled card. If you do, you may cast the copy without paying its mana cost.
Equip {4}

## Pegasus Courser
{2}{W} — Creature — Pegasus — 1/3 — common
Flying
Whenever this creature attacks, another target attacking creature gains flying until end of turn.

## Primal Command
{3}{G}{G} — Sorcery — rare
Choose two —
• Target player gains 7 life.
• Put target noncreature permanent on top of its owner's library.
• Target player shuffles their graveyard into their library.
• Search your library for a creature card, reveal it, put it into your hand, then shuffle.

## Prism Ring
{1} — Artifact — uncommon
As this artifact enters, choose a color.
Whenever you cast a spell of the chosen color, you gain 1 life.

## Black Tom Cassidy
{1}{G} — Legendary Creature — Mutant Villain — 1/3 — common
{T}: Add {G}. If you control another Mutant, you gain 1 life.

## Painful Quandary
{3}{B}{B} — Enchantment — rare
Whenever an opponent casts a spell, that player loses 5 life unless they discard a card.

## Lightning Berserker
{R} — Creature — Human Berserker — 1/1 — uncommon
{R}: This creature gets +1/+0 until end of turn.
Dash {R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

## Legerdemain
{2}{U}{U} — Sorcery — uncommon
Exchange control of target artifact or creature and another target permanent that shares one of those types with it. (This effect lasts indefinitely.)

## Elemental Bond
{2}{G} — Enchantment — uncommon
Whenever a creature you control with power 3 or greater enters, draw a card.

## Neurok Spy
{2}{U} — Creature — Human Rogue — 2/2 — common
This creature can't be blocked as long as defending player controls an artifact.

## Strength of Cedars
{4}{G} — Instant — Arcane — uncommon
Target creature gets +X/+X until end of turn, where X is the number of lands you control.

## Clergy of the Holy Nimbus
{W} — Creature — Human Cleric — 1/1 — common
If this creature would be destroyed, regenerate it.
{1}: This creature can't be regenerated this turn. Only your opponents may activate this ability.

## Opaline Bracers
{4} — Artifact — Equipment — common
Sunburst (This artifact enters with a charge counter on it for each color of mana spent to cast it.)
Equipped creature gets +X/+X, where X is the number of charge counters on this Equipment.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Spawn-Gang Commander
{3}{R}{R} — Creature — Eldrazi Goblin — 2/2 — uncommon
Devoid (This card has no color.)
When you cast this spell, create three 0/1 colorless Eldrazi Spawn creature tokens with "Sacrifice this token: Add {C}."
{1}{C}, Sacrifice an Eldrazi: This creature deals 2 damage to any target.

## Watcher in the Web
{4}{G} — Creature — Spider — 2/5 — common
Reach (This creature can block creatures with flying.)
This creature can block an additional seven creatures each combat.

## Surge of Thoughtweft
{1}{W} — Kindred Instant — Kithkin — common
Creatures you control get +1/+1 until end of turn. If you control a Kithkin, draw a card.

## Kinetic Ooze
{X}{G} — Creature — Ooze — 0/0 — rare
This creature enters with X +1/+1 counters on it.
When this creature enters, destroy up to one target artifact or enchantment with mana value X or less. If X is 5 or more, you draw a card. If X is 10 or more, double the number of +1/+1 counters on any number of other target creatures.

## Ghoulsteed
{4}{B} — Creature — Zombie Horse — 4/4 — uncommon
{2}{B}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

## Restless Prairie
(no cost) — Land — rare
This land enters tapped.
{T}: Add {G} or {W}.
{2}{G}{W}: This land becomes a 3/3 green and white Llama creature until end of turn. It's still a land.
Whenever this land attacks, other creatures you control get +1/+1 until end of turn.

## Luminous Wake
{2}{W} — Enchantment — Aura — uncommon
Enchant creature
Whenever enchanted creature attacks or blocks, you gain 4 life.

## Summoned Dromedary
{3}{W} — Creature — Spirit Camel — 4/3 — uncommon
Vigilance
{1}{W}: Return this card from your graveyard to your hand. Activate only as a sorcery.

## Narnam Cobra
{2} — Artifact Creature — Snake — 2/1 — common
{G}: This creature gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy it.)

## Molten Disaster
{X}{R}{R} — Sorcery — rare
Kicker {R} (You may pay an additional {R} as you cast this spell.)
If this spell was kicked, it has split second. (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
Molten Disaster deals X damage to each creature without flying and each player.

## Talruum Champion
{4}{R} — Creature — Minotaur — 3/3 — common
First strike
Whenever this creature blocks or becomes blocked by a creature, that creature loses first strike until end of turn.

## Stagecoach Security
{4}{W} — Creature — Human Soldier — 4/5 — common
When this creature enters, creatures you control get +1/+1 and gain vigilance until end of turn.
Plot {3}{W} (You may pay {3}{W} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Underworld Coinsmith
{W}{B} — Enchantment Creature — Human Cleric — 2/2 — uncommon
Constellation — Whenever this creature or another enchantment you control enters, you gain 1 life.
{W}{B}, Pay 1 life: Each opponent loses 1 life.

## Mystic Speculation
{U} — Sorcery — uncommon
Buyback {2} (You may pay an additional {2} as you cast this spell. If you do, put this card into your hand as it resolves.)
Scry 3. (Look at the top three cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Aether Revolt
{2}{R}{R} — Enchantment — rare
Revolt — As long as a permanent left the battlefield under your control this turn, if a source you control would deal noncombat damage to an opponent or a permanent an opponent controls, it deals that much damage plus 2 instead.
Whenever you get one or more {E}, this enchantment deals that much damage to any target.

## Decoy Ploy
{1}{B} — Instant — common
Choose one or both —
• Return target Villain card from your graveyard to your hand.
• Return target Hero card from your graveyard to your hand.

## Scion of Stygia
{2}{U} — Creature — Tiefling Shaman — 2/1 — common
Flash
Cone of Cold — When this creature enters, choose target creature an opponent controls, then roll a d20.
1—9 | Tap that creature.
10—20 | Tap that creature. It doesn't untap during its controller's next untap step.

## Temur Monument
{2} — Artifact — uncommon
When this artifact enters, search your library for a basic Forest, Island, or Mountain card, reveal it, put it into your hand, then shuffle.
{3}{G}{U}{R}, {T}, Sacrifice this artifact: Create a 5/5 green Elephant creature token. Activate only as a sorcery.

## Glade Gnarr
{5}{G} — Creature — Beast — 4/4 — common
Whenever a player casts a blue spell, this creature gets +2/+2 until end of turn.

## The Destined Warrior
{1}{W}{U}{B} — Legendary Creature — Human Warrior — 3/3 — rare
First strike, vigilance, menace
Cleric, Rogue, Warrior, and Wizard spells you cast cost {1} less to cast.
At the beginning of combat on your turn, creatures you control get +1/+0 until end of turn. If you have a full party, creatures you control get +3/+0 until end of turn instead.

## Mind Burst
{1}{B} — Sorcery — common
Target player discards X cards, where X is one plus the number of cards named Mind Burst in all graveyards.

## Skin Invasion // Skin Shedder
{R} — Enchantment — Aura // Creature — Insect Horror — uncommon
Enchant creature
Enchanted creature attacks each combat if able.
When enchanted creature dies, return this card to the battlefield transformed under your control. //

## Marble Titan
{3}{W} — Creature — Giant — 3/3 — rare
Creatures with power 3 or greater don't untap during their controllers' untap steps.

## Confession Dial
{3} — Artifact — rare
When this artifact enters, surveil 3.
{T}: Target legendary creature card in your graveyard gains escape until end of turn. The escape cost is equal to its mana cost plus exile three other cards from your graveyard. (You may cast it from your graveyard for its escape cost this turn.)

## Noble Steeds
{2}{W} — Enchantment — common
{1}{W}: Target creature gains first strike until end of turn.

## Morska, Undersea Sleuth
{G}{W}{U} — Legendary Creature — Vedalken Fish Detective — 2/3 — mythic
You have no maximum hand size.
At the beginning of your upkeep, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Whenever you draw your second card each turn, put two +1/+1 counters on Morska.

## Windswept Heath
(no cost) — Land — rare
{T}, Pay 1 life, Sacrifice this land: Search your library for a Forest or Plains card, put it onto the battlefield, then shuffle.

## Brazen Wolves
{2}{R} — Creature — Wolf — 2/3 — common
Whenever this creature attacks, it gets +2/+0 until end of turn.

## Sanguine Sacrament
{X}{W}{W} — Instant — rare
You gain twice X life. Put Sanguine Sacrament on the bottom of its owner's library.

## Excruciator
{6}{R}{R} — Creature — Avatar — 7/7 — rare
Damage that would be dealt by this creature can't be prevented.

## Bewildering Blizzard
{4}{U}{U} — Instant — uncommon
Draw three cards. Creatures your opponents control get -3/-0 until end of turn.

## Dawnstrider
{1}{G} — Creature — Dryad Spellshaper — 1/1 — rare
{G}, {T}, Discard a card: Prevent all combat damage that would be dealt this turn.

## Amass the Components
{3}{U} — Sorcery — common
Draw three cards, then put a card from your hand on the bottom of your library.

## Rage of Purphoros
{4}{R} — Sorcery — common
Rage of Purphoros deals 4 damage to target creature. It can't be regenerated this turn. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Rise of the Dread Marn
{2}{B} — Instant — rare
Create X 2/2 black Zombie Berserker creature tokens, where X is the number of nontoken creatures that died this turn.
Foretell {B} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Slinza, the Spiked Stampede
{4}{G} — Legendary Creature — Beast — 5/5 — rare
Beast spells you cast cost {2} less to cast.
Each other Beast creature you control enters with an additional +1/+1 counter on it.
Whenever Slinza or another creature with power 4 or greater enters, you may pay {1}{R/G}. When you do, Slinza fights target creature you don't control.

## Karlov Watchdog
{3}{W} — Creature — Dog — 3/2 — uncommon
Vigilance
Permanents your opponents control can't be turned face up during your turn.
Whenever you attack with three or more creatures, creatures you control get +1/+1 until end of turn.

## Jean-Luc Picard, Luminary
{1}{U}{R}{W} — Legendary Creature — Human Officer — 2/4 — mythic
Whenever another historic permanent you control with mana value 3 or greater enters, draw a card. (Artifacts, legendaries, and Sagas are historic.)
Seek out — Whenever you draw your second card each turn, put a +1/+1 counter on up to one other target creature and two charge counters on up to one target Spacecraft.

## Cone of Cold
{3}{U} — Sorcery — uncommon
Roll a d20.
1—9 | Tap all creatures your opponents control.
10—19 | Tap all creatures your opponents control. Those creatures don't untap during their controllers' next untap steps.
20 | Tap all creatures your opponents control. Those creatures don't untap during their controllers' next untap steps. Until your next turn, creatures your opponents control enter tapped.

## Enlightened Ascetic
{1}{W} — Creature — Cat Monk — 1/1 — common
When this creature enters, you may destroy target enchantment.

## Laid to Rest
{3}{G} — Enchantment — uncommon
Whenever a Human you control dies, draw a card.
Whenever a creature you control with a +1/+1 counter on it dies, you gain 2 life.

## Hamato Ninpō
{1}{W} — Instant — common
Hamato Ninpō deals 4 damage to target attacking or blocking creature.

## Leering Gargoyle
{1}{W}{U} — Creature — Gargoyle — 2/2 — rare
Flying
{T}: This creature gets -2/+2 and loses flying until end of turn.

## Retched Wretch
{2}{B} — Creature — Goblin — 4/2 — uncommon
When this creature dies, if it had a -1/-1 counter on it, return it to the battlefield under its owner's control and it loses all abilities.

## Prismatic Undercurrents
{3}{G} — Enchantment — uncommon
Vivid — When this enchantment enters, search your library for up to X basic land cards, where X is the number of colors among permanents you control. Reveal those cards, put them into your hand, then shuffle.
You may play an additional land on each of your turns.

## Bone Pit Brute
{4}{R}{R} — Creature — Cyclops — 4/5 — common
Menace (This creature can't be blocked except by two or more creatures.)
When this creature enters, target creature gets +4/+0 until end of turn.

## Obyra, Dreaming Duelist
{U}{B} — Legendary Creature — Faerie Warrior — 2/2 — uncommon
Flash
Flying
Whenever another Faerie you control enters, each opponent loses 1 life.

## Magik, Illyana Rasputin // Darkchild, Demon Uncaged
{1}{B}{R} — Legendary Creature — Mutant Sorcerer Hero // Legendary Creature — Mutant Demon Sorcerer — 3/3 — mythic
At the beginning of your upkeep, exile the top card of your library. You may play that card this turn.
At the beginning of your end step, if you've sacrificed two or more permanents this turn, you may transform Magik. // At the beginning of your upkeep, exile cards from the top of your library until you exile a nonland card. You may play those cards this turn.
Pay 4 life: Darkchild gains indestructible until end of turn. Tap her.

## Thief of Sanity
{1}{U}{B} — Creature — Specter — 2/2 — rare
Flying
Whenever this creature deals combat damage to a player, look at the top three cards of that player's library, exile one of them face down, then put the rest into their graveyard. You may cast that card for as long as it remains exiled, and mana of any type can be spent to cast that spell.

## Opal Guardian
{W}{W}{W} — Enchantment — rare
When an opponent casts a creature spell, if this permanent is an enchantment, this enchantment becomes a 3/4 Gargoyle creature with flying and protection from red.

## Yavimaya Iconoclast
{1}{G} — Creature — Elf — 3/2 — uncommon
Kicker {R} (You may pay an additional {R} as you cast this spell.)
Trample
When this creature enters, if it was kicked, it gets +1/+1 and gains haste until end of turn.

## Deadly Wanderings
{3}{B}{B} — Enchantment — uncommon
As long as you control exactly one creature, that creature gets +2/+0 and has deathtouch and lifelink.

## Purge the Profane
{2}{W}{B} — Sorcery — common
Target opponent discards two cards and you gain 2 life.

## Mesmeric Fiend
{1}{B} — Creature — Nightmare Horror — 1/1 — uncommon
When this creature enters, target opponent reveals their hand and you choose a nonland card from it. Exile that card.
When this creature leaves the battlefield, return the exiled card to its owner's hand.

## Gandalf of the Secret Fire
{1}{U}{R}{W} — Legendary Creature — Avatar Wizard — 3/4 — mythic
Whenever you cast an instant or sorcery spell from your hand during an opponent's turn, exile that card with three time counters on it instead of putting it into your graveyard as it resolves. Then if the exiled card doesn't have suspend, it gains suspend. (At the beginning of your upkeep, remove a time counter. When the last is removed, you may play it without paying its mana cost.)

## Goblin Tinkerer
{1}{R} — Creature — Goblin Artificer — 1/2 — common
{R}, {T}: Destroy target artifact. That artifact deals damage equal to its mana value to this creature.

## Hunting Triad
{3}{G} — Kindred Sorcery — Elf — uncommon
Create three 1/1 green Elf Warrior creature tokens.
Reinforce 3—{3}{G} ({3}{G}, Discard this card: Put three +1/+1 counters on target creature.)

## Explosive Impact
{5}{R} — Instant — common
Explosive Impact deals 5 damage to any target.

## Dwarven Armorer
{R} — Creature — Dwarf — 0/2 — rare
{R}, {T}, Discard a card: Put a +0/+1 counter or a +1/+0 counter on target creature.

## Parallax Nexus
{2}{B} — Enchantment — rare
Fading 5 (This enchantment enters with five fade counters on it. At the beginning of your upkeep, remove a fade counter from it. If you can't, sacrifice it.)
Remove a fade counter from this enchantment: Target opponent exiles a card from their hand. Activate only as a sorcery.
When this enchantment leaves the battlefield, each player returns to their hand all cards they own exiled with it.

## Kemba's Skyguard
{1}{W}{W} — Creature — Cat Knight — 2/2 — common
Flying
When this creature enters, you gain 2 life.

## Reshape
{X}{U}{U} — Sorcery — rare
As an additional cost to cast this spell, sacrifice an artifact.
Search your library for an artifact card with mana value X or less, put it onto the battlefield, then shuffle.

## Stupor
{2}{B} — Sorcery — special
Target opponent discards a card at random, then discards a card.

## Jace, Architect of Thought
{2}{U}{U} — Legendary Planeswalker — Jace — mythic
+1: Until your next turn, whenever a creature an opponent controls attacks, it gets -1/-0 until end of turn.
−2: Reveal the top three cards of your library. An opponent separates those cards into two piles. Put one pile into your hand and the other on the bottom of your library in any order.
−8: For each player, search that player's library for a nonland card and exile it, then that player shuffles. You may cast those cards without paying their mana costs.

## Elim Garak, Simple Tailor
{2}{B} — Legendary Creature — Cardassian Rogue — 3/3 — rare
Menace
Whenever you face a dilemma, each opponent loses 2 life and you gain 2 life. (You face a dilemma as you choose one or more modes for a spell or ability.)

## Bard's Company
{2}{W}{U} — Creature — Human Citizen — 2/3 — rare
You may cast this spell as though it had flash if you control a Human.
Other creatures you control get +1/+1.
Whenever this creature enters or attacks, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

## Catapult Fodder // Catapult Captain
{2}{B} — Creature — Zombie // Creature — Zombie — 1/5 — uncommon
At the beginning of combat on your turn, if you control three or more creatures that each have toughness greater than their power, transform this creature. // {2}{B}, {T}, Sacrifice another creature: Target opponent loses life equal to the sacrificed creature's toughness.

## Cabal Therapist
{B} — Creature — Horror — 1/1 — rare
Menace
At the beginning of your first main phase, you may sacrifice a creature. When you do, choose a nonland card name, then target player reveals their hand and discards all cards with that name.

## Bone Shards
{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature or discard a card.
Destroy target creature or planeswalker.

## Solid Footing
{W} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature gets +1/+1.
As long as enchanted creature has vigilance, it assigns combat damage equal to its toughness rather than its power.

## Deathbringer Thoctar
{4}{B}{R} — Creature — Zombie Beast — 3/3 — rare
Whenever another creature dies, you may put a +1/+1 counter on this creature.
Remove a +1/+1 counter from this creature: It deals 1 damage to any target.

## Cruel Tutor
{2}{B} — Sorcery — rare
Search your library for a card, then shuffle and put that card on top. You lose 2 life.

## Orzhov Keyrune
{3} — Artifact — uncommon
{T}: Add {W} or {B}.
{W}{B}: This artifact becomes a 1/4 white and black Thrull artifact creature with lifelink until end of turn.

## Scholarship Sponsor
{3}{W} — Creature — Human Advisor — 3/3 — rare
When this creature enters, each player who controls fewer lands than the player who controls the most lands searches their library for a number of basic land cards less than or equal to the difference, puts those cards onto the battlefield tapped, then shuffles.

## Temur Sabertooth
{2}{G}{G} — Creature — Cat — 4/3 — uncommon
{1}{G}: You may return another creature you control to its owner's hand. If you do, this creature gains indestructible until end of turn.

## Cybership
{6} — Artifact — Vehicle — 8/8 — rare
Flying
Whenever this Vehicle deals combat damage to a player, put the top two cards of that player's library onto the battlefield face down under your control. They're 2/2 Cyberman artifact creatures.
Crew 4

## Necrotic Hex
{6}{B} — Sorcery — rare
Each player sacrifices six creatures of their choice. You create six tapped 2/2 black Zombie creature tokens.

## Mavren Fein, Dusk Apostle
{2}{W} — Legendary Creature — Vampire Cleric — 2/2 — rare
Whenever one or more nontoken Vampires you control attack, create a 1/1 white Vampire creature token with lifelink.

## Awe for the Guilds
{2}{R} — Sorcery — common
Monocolored creatures can't block this turn.

## Soulsworn Jury
{2}{W} — Creature — Spirit — 1/4 — common
Defender (This creature can't attack.)
{1}{U}, Sacrifice this creature: Counter target creature spell.

## Cleansing Nova
{3}{W}{W} — Sorcery — rare
Choose one —
• Destroy all creatures.
• Destroy all artifacts and enchantments.

## Ruin-Lurker Bat
{W} — Creature — Bat — 1/1 — uncommon
Flying, lifelink
At the beginning of your end step, if you descended this turn, scry 1. (You descended if a permanent card was put into your graveyard from anywhere.)

## Spire Mechcycle
{4}{R} — Artifact — Vehicle — 5/4 — uncommon
Haste
Exhaust — Tap another untapped Mount or Vehicle you control: This Vehicle becomes an artifact creature. Put a +1/+1 counter on it for each Mount and/or Vehicle you control other than this Vehicle. (Activate each exhaust ability only once.)
Crew 2

## Masako the Humorless
{2}{W} — Legendary Creature — Human Advisor — 2/1 — rare
Flash
Tapped creatures you control can block as though they were untapped.

## Deep-Sea Serpent
{4}{U}{U} — Creature — Serpent — 5/5 — uncommon
This creature can't attack unless defending player controls an Island.

## Spare from Evil
{1}{W} — Instant — common
Creatures you control gain protection from non-Human creatures until end of turn.

## Wanderwine Farewell
{5}{U}{U} — Kindred Sorcery — Merfolk — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Return one or two target nonland permanents to their owners' hands. Then if you control a Merfolk, create a 1/1 white and blue Merfolk creature token for each permanent returned to its owner's hand this way.

## Baki's Curse
{2}{U}{U} — Sorcery — rare
Baki's Curse deals 2 damage to each creature for each Aura attached to that creature.

## Goblin Diplomats
{1}{R} — Creature — Goblin — 2/1 — rare
{T}: Each creature attacks this turn if able.

## Skilled Animator
{2}{U} — Creature — Human Artificer — 1/3 — uncommon
When this creature enters, target artifact you control becomes an artifact creature with base power and toughness 5/5 for as long as this creature remains on the battlefield.

## Heron of Hope
{3}{W} — Creature — Bird — 2/3 — common
Flying
If you would gain life, you gain that much life plus 1 instead.
{1}{W}: This creature gains lifelink until end of turn.

## Valorous Steed
{4}{W} — Creature — Unicorn — 3/3 — common
Vigilance (Attacking doesn't cause this creature to tap.)
When this creature enters, create a 2/2 white Knight creature token with vigilance.

## Quiet Speculation
{1}{U} — Sorcery — uncommon
Search target player's library for up to three cards with flashback and put them into that player's graveyard. Then the player shuffles.

## Prismatic Vista
(no cost) — Land — rare
{T}, Pay 1 life, Sacrifice this land: Search your library for a basic land card, put it onto the battlefield, then shuffle.

## Syr Carah, the Bold
{3}{R}{R} — Legendary Creature — Human Knight — 3/3 — uncommon
Whenever Syr Carah or an instant or sorcery spell you control deals damage to a player, exile the top card of your library. You may play that card this turn.
{T}: Syr Carah deals 1 damage to any target.

## Curse of Chaos
{2}{R} — Enchantment — Aura Curse — uncommon
Enchant player
Whenever a player attacks enchanted player with one or more creatures, that attacking player may discard a card. If the player does, they draw a card.

## Timeless Lotus
{5} — Legendary Artifact — mythic
Timeless Lotus enters tapped.
{T}: Add {W}{U}{B}{R}{G}.

## Cresting Mosasaurus
{6}{U}{U} — Creature — Dinosaur — 4/8 — rare
Emerge {6}{U} (You may cast this spell by sacrificing a creature and paying the emerge cost reduced by that creature's mana value.)
When this creature enters, if you cast it, return each non-Dinosaur creature to its owner's hand.

## Stonewood Invoker
{1}{G} — Creature — Elf Mutant — 2/2 — common
{7}{G}: This creature gets +5/+5 until end of turn.

## Sultai Flayer
{3}{G} — Creature — Snake Shaman — 3/4 — uncommon
Whenever a creature you control with toughness 4 or greater dies, you gain 4 life.

## Seed Spark
{3}{W} — Instant — uncommon
Destroy target artifact or enchantment. If {G} was spent to cast this spell, create two 1/1 green Saproling creature tokens.

## Baton of Courage
{3} — Artifact — common
Flash
Sunburst (This artifact enters with a charge counter on it for each color of mana spent to cast it.)
Remove a charge counter from this artifact: Target creature gets +1/+1 until end of turn.

## Tyvar the Bellicose
{2}{B}{G} — Legendary Creature — Elf Warrior — 5/4 — mythic
Whenever one or more Elves you control attack, they gain deathtouch until end of turn.
Each creature you control has "Whenever a mana ability of this creature resolves, put a number of +1/+1 counters on it equal to the amount of mana this creature produced. This ability triggers only once each turn."

## Vorrac Battlehorns
{2} — Artifact — Equipment — common
Equipped creature has trample and can't be blocked by more than one creature.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Ajani Unrelenting
{4}{R}{R} — Legendary Planeswalker — Ajani — mythic
Whenever you activate a loyalty ability, create a 2/2 colorless Wizard Soldier creature token named Cadet.
+1: Creatures you control get +1/+0 and gain haste until end of turn.
−2: Discard your hand, then draw a card for each creature you control.
−3: Ajani deals 4 damage to each creature except for tokens you control.

## Minamo's Meddling
{2}{U}{U} — Instant — common
Counter target spell. That spell's controller reveals their hand, then discards each card with the same name as a card spliced onto that spell.

## Calamity of Cinders
{5}{R}{R} — Sorcery — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Calamity of Cinders deals 6 damage to each untapped creature.

## Sarkhan Vol
{2}{R}{G} — Legendary Planeswalker — Sarkhan — mythic
+1: Creatures you control get +1/+1 and gain haste until end of turn.
−2: Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn.
−6: Create five 4/4 red Dragon creature tokens with flying.

## Mire Blight
{B} — Enchantment — Aura — common
Enchant creature
When enchanted creature is dealt damage, destroy it.

## Lay of the Land
{G} — Sorcery — common
Search your library for a basic land card, reveal it, put it into your hand, then shuffle.

## Reckless Ransacking
{1}{R} — Instant — common
Target creature gets +3/+2 until end of turn. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Humbler of Mortals
{4}{G}{G} — Enchantment Creature — Elemental — 5/5 — common
Constellation — Whenever this creature or another enchantment you control enters, creatures you control gain trample until end of turn.

## Tamiyo's Immobilizer
{3}{U} — Artifact — uncommon
This artifact enters with four oil counters on it.
{T}, Remove an oil counter from this artifact: Tap target artifact or creature.

## Tenured Tethermage
{1}{R}{G} — Creature — Human Artificer — 1/1 — rare
When this creature enters, you may sacrifice a land. If you do, create two tapped Heartwood tokens. (They're red and green artifacts with "{T}: Add {R} or {G}.")
Tap two untapped artifacts you control: Put two +1/+1 counters on this creature.

## Myriad Landscape
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {C}.
{2}, {T}, Sacrifice this land: Search your library for up to two basic land cards that share a land type, put them onto the battlefield tapped, then shuffle.

## Catalyst Stone
{2} — Artifact — rare
Flashback costs you pay cost {2} less.
Flashback costs your opponents pay cost {2} more.

## Chandra, Bold Pyromancer
{4}{R}{R} — Legendary Planeswalker — Chandra — mythic
+1: Add {R}{R}. Chandra deals 2 damage to target player.
−3: Chandra deals 3 damage to target creature or planeswalker.
−7: Chandra deals 10 damage to target player and each creature and planeswalker they control.

## Triskelion
{6} — Artifact Creature — Construct — 1/1 — rare
This creature enters with three +1/+1 counters on it.
Remove a +1/+1 counter from this creature: It deals 1 damage to any target.

## Follow the Lumarets
{1}{G} — Sorcery — common
Infusion — Look at the top four cards of your library. You may reveal a creature or land card from among them and put it into your hand. If you gained life this turn, you may instead reveal two creature and/or land cards from among them and put them into your hand. Put the rest on the bottom of your library in a random order.

## Uthros Psionicist
{2}{U} — Creature — Jellyfish Scientist — 2/4 — uncommon
The second spell you cast each turn costs {2} less to cast.

## Fire-Belly Changeling
{1}{R} — Creature — Shapeshifter — 1/1 — common
Changeling (This card is every creature type.)
{R}: This creature gets +1/+0 until end of turn. Activate no more than twice each turn.

## Zelyon Sword
{3} — Artifact — rare
You may choose not to untap this artifact during your untap step.
{3}, {T}: Target creature gets +2/+0 for as long as this artifact remains tapped.

## Tazeem Raptor
{2}{W} — Creature — Bird — 2/2 — common
Flying
When this creature enters, you may return a land you control to its owner's hand.

## Defiling Tears
{2}{B} — Instant — uncommon
Until end of turn, target creature becomes black, gets +1/-1, and gains "{B}: Regenerate this creature."

## Prized Statue
{2} — Artifact — common
When this artifact enters or is put into a graveyard from the battlefield, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Viridian Joiner
{2}{G} — Creature — Elf Druid — 1/2 — common
{T}: Add an amount of {G} equal to this creature's power.

## Tezzeret, Master of the Bridge
{4}{U}{B} — Legendary Planeswalker — Tezzeret — mythic
Creature and planeswalker spells you cast have affinity for artifacts. (They cost {1} less to cast for each artifact you control.)
+2: Tezzeret deals X damage to each opponent, where X is the number of artifacts you control. You gain X life.
−3: Return target artifact card from your graveyard to your hand.
−8: Exile the top ten cards of your library. Put all artifact cards from among them onto the battlefield.

## Noctis, Heir Apparent
{W}{U}{B} — Legendary Creature — Human Noble — 2/3 — rare
Whenever a creature you control enters during combat, you may attach target Equipment you control to target creature you control.
Warp-Strike — {3}: Exile Noctis. Return it to the battlefield under its owner's control tapped and attacking at the beginning of that player's next declare attackers step. It can't be blocked that combat.

## Neyam Shai Murad
{2}{W}{B} — Legendary Creature — Human Rogue — 3/3 — rare
Rogue Trader — Whenever Neyam Shai Murad deals combat damage to a player, you may have that player return target permanent card from their graveyard to their hand. If you do, that player chooses a permanent card in your graveyard, then you put it onto the battlefield under your control.

## Sonic Screwdriver
{3} — Artifact — uncommon
{T}: Add one mana of any color.
{1}, {T}: Untap another target artifact.
{2}, {T}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)
{3}, {T}: Target creature can't be blocked this turn.

## Gutless Plunderer
{2}{B} — Creature — Skeleton Pirate — 2/2 — common
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
Raid — When this creature enters, if you attacked this turn, look at the top three cards of your library. You may put one of those cards back on top of your library. Put the rest into your graveyard.

## Extract from Darkness
{3}{U}{B} — Sorcery — uncommon
Each player mills two cards. Then you put a creature card from a graveyard onto the battlefield under your control.

## Artillerize
{3}{R} — Instant — common
As an additional cost to cast this spell, sacrifice an artifact or creature.
Artillerize deals 5 damage to any target.

## Beacon of Unrest
{3}{B}{B} — Sorcery — rare
Put target artifact or creature card from a graveyard onto the battlefield under your control. Shuffle Beacon of Unrest into its owner's library.

## Belligerent Yearling
{1}{R} — Creature — Dinosaur — 3/2 — uncommon
Trample
Whenever another Dinosaur you control enters, you may have this creature's base power become equal to that creature's power until end of turn.

## Woodwraith Strangler
{2}{B}{G} — Creature — Plant Zombie — 2/2 — common
Exile a creature card from your graveyard: Regenerate this creature.

## Nessian Wanderer
{1}{G} — Creature — Satyr Scout — 1/3 — uncommon
Constellation — Whenever an enchantment you control enters, look at the top three cards of your library. You may reveal a land card from among them and put that card into your hand. Put the rest on the bottom of your library in a random order.

## Savvy Profiteer
{1}{R} — Creature — Ferengi Rogue — 2/1 — common
{T}: Add {R}.
{3}, {T}: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Twilight Drover
{2}{W} — Creature — Spirit — 1/1 — rare
Whenever a creature token leaves the battlefield, put a +1/+1 counter on this creature.
{2}{W}, Remove a +1/+1 counter from this creature: Create two 1/1 white Spirit creature tokens with flying.

## Hornet Queen
{4}{G}{G}{G} — Creature — Insect — 2/2 — rare
Flying, deathtouch
When this creature enters, create four 1/1 green Insect creature tokens with flying and deathtouch.

## Council of Advisors
{2}{U} — Creature — Human Advisor — 1/1 — uncommon
When this creature enters, draw a card.

## Jade Statue
{4} — Artifact — rare
{2}: This artifact becomes a 3/6 Golem artifact creature until end of combat. Activate only during combat.

## Soul Strings
{X}{B} — Sorcery — common
Return two target creature cards from your graveyard to your hand unless any player pays {X}.

## Shaile, Dean of Radiance // Embrose, Dean of Shadow
{1}{W} — Legendary Creature — Bird Cleric // Legendary Creature — Human Warlock — 1/1 — rare
Flying, vigilance
{T}: Put a +1/+1 counter on each creature that entered the battlefield under your control this turn. // {T}: Put a +1/+1 counter on another target creature, then Embrose deals 2 damage to that creature.
Whenever a creature you control with a +1/+1 counter on it dies, draw a card.

## Tales of the Ancestors
{3}{U} — Sorcery — rare
Each player with fewer cards in hand than the player with the most cards in hand draws cards equal to the difference.
Foretell {1}{U} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Tribute to Urborg
{1}{B} — Instant — common
Kicker {1}{U} (You may pay an additional {1}{U} as you cast this spell.)
Target creature gets -2/-2 until end of turn. If this spell was kicked, that creature gets an additional -1/-1 until end of turn for each instant and sorcery card in your graveyard.

## Harvester Troll
{3}{G} — Creature — Troll — 2/3 — uncommon
When this creature enters, you may sacrifice a creature or land. If you do, put two +1/+1 counters on this creature.

## Cruel Feeding
{B} — Instant — common
Strive — This spell costs {2}{B} more to cast for each target beyond the first.
Any number of target creatures each get +1/+0 and gain lifelink until end of turn. (Damage dealt by a creature with lifelink also causes its controller to gain that much life.)

## Vampire's Zeal
{W} — Instant — common
Target creature gets +2/+2 until end of turn. If it's a Vampire, it gains first strike until end of turn.

## Cauldron of Essence
{1}{B}{G} — Artifact — rare
Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.
{1}{B}{G}, {T}, Sacrifice a creature: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery.

## Kessig Malcontents
{2}{R} — Creature — Human Warrior — 3/1 — uncommon
When this creature enters, it deals damage to target player or planeswalker equal to the number of Humans you control.

## Deranged Outcast
{1}{G} — Creature — Human Rogue — 2/1 — rare
{1}{G}, Sacrifice a Human: Put two +1/+1 counters on target creature.

## Miss Highwater
{2}{B}{B} — Legendary Creature — Demon Advisor — 5/3 — rare
Menace
Whenever Miss Highwater deals combat damage to a player who doesn't have a contract counter, they may discard their hand. If they do, they draw seven cards and get a contract counter. For as long as they have a contract counter, when they lose the game, for each artifact and creature they controlled, create a token that's a copy of it.

## The Dragon-Kami Reborn // Dragon-Kami's Egg
{2}{G} — Enchantment — Saga // Enchantment Creature — Egg — rare
(As this Saga enters and after your draw step, add a lore counter.)
I, II — You gain 2 life. Look at the top three cards of your library. Exile one of them face down with a hatching counter on it, then put the rest on the bottom of your library in any order.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Whenever this creature or a Dragon you control dies, you may cast a creature spell from among cards you own in exile with hatching counters on them without paying its mana cost.

## Relic of Legends
{3} — Artifact — uncommon
{T}: Add one mana of any color.
Tap an untapped legendary creature you control: Add one mana of any color.

## Hullbreaker Horror
{5}{U}{U} — Creature — Kraken Horror — 7/8 — rare
Flash
This spell can't be countered.
Whenever you cast a spell, choose up to one —
• Return target spell you don't control to its owner's hand.
• Return target nonland permanent to its owner's hand.

## Wing Shards
{1}{W}{W} — Instant — uncommon
Target player sacrifices an attacking creature of their choice.
Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

## Crazed Goblin
{R} — Creature — Goblin Warrior — 1/1 — common
This creature attacks each combat if able.

## Jar of Eyeballs
{3} — Artifact — rare
Whenever a creature you control dies, put two eyeball counters on this artifact.
{3}, {T}, Remove all eyeball counters from this artifact: Look at the top X cards of your library, where X is the number of eyeball counters removed this way. Put one of them into your hand and the rest on the bottom of your library in any order.

## Force of Vigor
{2}{G}{G} — Instant — rare
If it's not your turn, you may exile a green card from your hand rather than pay this spell's mana cost.
Destroy up to two target artifacts and/or enchantments.

## Shapeshifter's Marrow
{2}{U}{U} — Enchantment — rare
At the beginning of each opponent's upkeep, that player reveals the top card of their library. If it's a creature card, the player puts the card into their graveyard and this enchantment becomes a copy of that card. (If it does, it loses this ability.)

## Unnerve
{3}{B} — Sorcery — common
Each opponent discards two cards.

## Radha, Heir to Keld
{R}{G} — Legendary Creature — Elf Warrior — 2/2 — uncommon
Whenever Radha attacks, you may add {R}{R}.
{T}: Add {G}.

## Stream Hopper
{U/R} — Creature — Goblin — 1/1 — common
{U/R}: This creature gains flying until end of turn.

## Faerie Harbinger
{3}{U} — Creature — Faerie Wizard — 2/2 — uncommon
Flash
Flying
When this creature enters, you may search your library for a Faerie card, reveal it, then shuffle and put that card on top.

## Boros Reckoner
{R/W}{R/W}{R/W} — Creature — Minotaur Wizard — 3/3 — rare
Whenever this creature is dealt damage, it deals that much damage to any target.
{R/W}: This creature gains first strike until end of turn.

## Elvish Berserker
{G} — Creature — Elf Berserker — 1/1 — common
Whenever this creature becomes blocked, it gets +1/+1 until end of turn for each creature blocking it.

## Skophos Reaver
{2}{R} — Creature — Minotaur Warrior — 2/3 — common
During your turn, this creature gets +2/+0.
Madness {1}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Burner Rocket
{1}{R} — Artifact — Vehicle — 3/1 — common
Flash
When this Vehicle enters, target creature you control gets +2/+0 and gains trample until end of turn.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Plasmancer
{2}{B}{B} — Artifact Creature — Necron Wizard — 3/3 — uncommon
Flying
Dynastic Advisor — When this creature enters, search your library for a basic Swamp card, reveal it, put it into your hand, then shuffle.

## Hour of Glory
{3}{B} — Instant — rare
Exile target creature. If that creature was a God, its controller reveals their hand and exiles all cards from it with the same name as that creature.

## Ezri Dax, Newly Joined
{1}{W} — Legendary Creature — Trill Advisor — 2/2 — rare
Flash
You may have Ezri Dax enter as a copy of any creature card in your graveyard that was put there from the battlefield this turn, except her name is Ezri Dax, Newly Joined and she's a legendary Trill in addition to her other types.

## D'Avenant Healer
{1}{W}{W} — Creature — Human Cleric Archer — 1/2 — common
{T}: This creature deals 1 damage to target attacking or blocking creature.
{T}: Prevent the next 1 damage that would be dealt to any target this turn.

## Ghalta, Stampede Tyrant
{5}{G}{G}{G} — Legendary Creature — Elder Dinosaur — 12/12 — mythic
Trample
When Ghalta enters, put any number of creature cards from your hand onto the battlefield.

## General Jarkeld
{3}{W} — Legendary Creature — Human Soldier — 1/2 — rare
{T}: Choose two target blocked attacking creatures. If each of those creatures could be blocked by all creatures that the other is blocked by, each creature that's blocking exactly one of those attacking creatures stops blocking it and is blocking the other attacking creature. Activate only during the declare blockers step.

## Lord of Atlantis
{U}{U} — Creature — Merfolk — 2/2 — special
Other Merfolk get +1/+1 and have islandwalk. (They can't be blocked as long as defending player controls an Island.)

## Huntmaster of the Fells // Ravager of the Fells
{2}{R}{G} — Creature — Human Werewolf // Creature — Werewolf — 2/2 — rare
Whenever this creature enters or transforms into Huntmaster of the Fells, create a 2/2 green Wolf creature token and you gain 2 life.
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Trample
Whenever this creature transforms into Ravager of the Fells, it deals 2 damage to target opponent or planeswalker and 2 damage to up to one target creature that player or that planeswalker's controller controls.
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Resistance Reunited
{1}{W} — Instant — uncommon
Target creature gets +2/+2 until end of turn.
Equipped creatures you control gain indestructible until end of turn. (Damage and effects that say "destroy" don't destroy them.)

## Captain Jean-Luc Picard
{2}{W} — Legendary Creature — Human Officer — 2/3 — mythic
Other creatures you control get +1/+1.
Whenever you cast a creature or Spacecraft spell, create a 1/1 red Officer creature token.
Tap seven untapped Officers you control: Search your library for a Spacecraft card, put it onto the battlefield with seven charge counters on it, then shuffle.

## Selesnya Sagittars
{3}{G}{W} — Creature — Elf Archer — 2/5 — uncommon
Reach (This creature can block creatures with flying.)
This creature can block an additional creature each combat.

## Galactus, Devourer of Worlds
{10} — Legendary Creature — Elder Alien — 12/12 — rare
Flying, trample, indestructible
When Galactus enters, exile target permanent.
Insatiable Hunger — Galactus attacks an opponent with the most life among your opponents each combat if able unless you control a creature named Silver Surfer, Galactus's Herald.

## Hog-Monkey Rampage
{1}{R/G} — Instant — uncommon
Choose target creature you control and target creature an opponent controls. Put a +1/+1 counter on the creature you control if it has power 4 or greater. Then those creatures fight each other. (Each deals damage equal to its power to the other.)

## Aether Sting
{3}{R} — Enchantment — uncommon
Whenever an opponent casts a creature spell, this enchantment deals 1 damage to that player.

## Liliana, Death's Majesty
{3}{B}{B} — Legendary Planeswalker — Liliana — mythic
+1: Create a 2/2 black Zombie creature token. Mill two cards.
−3: Return target creature card from your graveyard to the battlefield. That creature is a black Zombie in addition to its other colors and types.
−7: Destroy all non-Zombie creatures.

## Mental Misstep
{U/P} — Instant — uncommon
({U/P} can be paid with either {U} or 2 life.)
Counter target spell with mana value 1.

## Silent Assassin
{B}{B} — Creature — Human Mercenary Assassin — 2/1 — rare
{3}{B}: Destroy target blocking creature at end of combat.

## Cantankerous Keepers
{5}{G} — Creature — Elf Soldier — 4/3 — rare
Affinity for Elves (This spell costs {1} less to cast for each Elf you control.)
When this creature enters, mill four cards, then put all Elf cards from among them into your hand.

## Goblin Sharpshooter
{2}{R} — Creature — Goblin — 1/1 — rare
This creature doesn't untap during your untap step.
Whenever a creature dies, untap this creature.
{T}: This creature deals 1 damage to any target.

## Doorkeeper
{1}{U} — Creature — Homunculus — 0/4 — common
Defender
{2}{U}, {T}: Target player mills X cards, where X is the number of creatures you control with defender.

## Spider-Man Noir
{4}{B} — Legendary Creature — Spider Human Hero — 4/4 — uncommon
Menace
Whenever a creature you control attacks alone, put a +1/+1 counter on it. Then surveil X, where X is the number of counters on it. (Look at the top X cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Dreampod Druid
{1}{G} — Creature — Human Druid — 2/2 — uncommon
At the beginning of each upkeep, if this creature is enchanted, create a 1/1 green Saproling creature token.

## Lava-Field Overlord
{7}{R}{R} — Creature — Dragon — 5/4 — uncommon
Assist (Another player can pay up to {7} of this spell's cost.)
Flying
When this creature enters, it deals 4 damage to target creature an opponent controls.

## Golgari Rotwurm
{3}{B}{G} — Creature — Zombie Wurm — 5/4 — common
{B}, Sacrifice a creature: Target player loses 1 life.

## Room of Refuge
(no cost) — Land — common
This land enters tapped. As it enters, choose a color.
{T}: Add one mana of the chosen color.
{5}, {T}, Sacrifice this land: Put two +1/+1 counters on target creature. Activate only as a sorcery.

## Silumgar, the Drifting Death
{4}{U}{B} — Legendary Creature — Dragon — 3/7 — rare
Flying, hexproof
Whenever a Dragon you control attacks, creatures defending player controls get -1/-1 until end of turn.

## Molten Hydra
{1}{R} — Creature — Hydra — 1/1 — rare
{1}{R}{R}: Put a +1/+1 counter on this creature.
{T}, Remove all +1/+1 counters from this creature: It deals damage to any target equal to the number of +1/+1 counters removed this way.

## Hinterland Drake
{2}{U} — Creature — Drake — 2/3 — common
Flying
This creature can't block artifact creatures.

## Dawn Charm
{1}{W} — Instant — uncommon
Choose one —
• Prevent all combat damage that would be dealt this turn.
• Regenerate target creature.
• Counter target spell that targets you.

## Knotvine Paladin
{G}{W} — Creature — Human Knight — 2/2 — rare
Whenever this creature attacks, it gets +1/+1 until end of turn for each untapped creature you control.

## That's Rough Buddy
{1}{W} — Instant — Lesson — uncommon
Put a +1/+1 counter on target creature. Put two +1/+1 counters on that creature instead if a creature left the battlefield under your control this turn.
Draw a card.

## Ojutai's Command
{2}{W}{U} — Instant — rare
Choose two —
• Return target creature card with mana value 2 or less from your graveyard to the battlefield.
• You gain 4 life.
• Counter target creature spell.
• Draw a card.

## Sephiroth, Planet's Heir
{4}{U}{B} — Legendary Creature — Human Avatar Soldier — 4/4 — mythic
Vigilance (Attacking doesn't cause this creature to tap.)
When Sephiroth enters, creatures your opponents control get -2/-2 until end of turn.
Whenever a creature an opponent controls dies, put a +1/+1 counter on Sephiroth.

## Stormfront Riders
{4}{W} — Creature — Human Soldier — 4/3 — uncommon
Flying
When this creature enters, return two creatures you control to their owner's hand.
Whenever this creature or another creature is returned to your hand from the battlefield, create a 1/1 white Soldier creature token.

## Obstinate Baloth
{2}{G}{G} — Creature — Beast — 4/4 — uncommon
When this creature enters, you gain 4 life.
If a spell or ability an opponent controls causes you to discard this card, put it onto the battlefield instead of putting it into your graveyard.

## Hateflayer
{5}{R}{R} — Creature — Elemental — 5/5 — rare
Wither (This deals damage to creatures in the form of -1/-1 counters.)
{2}{R}, {Q}: This creature deals damage equal to its power to any target. ({Q} is the untap symbol.)

## Hish of the Snake Cult
{2}{B}{G}{U} — Legendary Creature — Snake — 2/5 — rare
Nagas and Serpents you control are Snakes. (We'll errata this to be true.)
Snakes you control have daunt, deathtouch, and poisonous 2. (A creature with daunt can't be blocked by creatures with power 2 or less. Whenever a creature with poisonous 2 deals combat damage to a player, that player gets two poison counters.)

## Separatist Voidmage
{3}{U} — Creature — Human Wizard — 2/2 — common
When this creature enters, you may return target creature to its owner's hand.

## Ivory Crane Netsuke
{2} — Artifact — uncommon
At the beginning of your upkeep, if you have seven or more cards in hand, you gain 4 life.

## Opposition Agent
{2}{B} — Creature — Human Rogue — 3/2 — rare
Flash
You control your opponents while they're searching their libraries.
While an opponent is searching their library, they exile each card they find. You may play those cards for as long as they remain exiled, and you may spend mana as though it were mana of any color to cast them.

## Scale Up
{G} — Sorcery — uncommon
Until end of turn, target creature you control becomes a green Wurm with base power and toughness 6/4.
Overload {4}{G}{G} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Volcanic Spray
{1}{R} — Sorcery — uncommon
Volcanic Spray deals 1 damage to each creature without flying and each player.
Flashback {1}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Tide of War
{4}{R}{R} — Enchantment — rare
Whenever one or more creatures block, flip a coin. If you win the flip, each blocking creature is sacrificed by its controller. If you lose the flip, each blocked creature is sacrificed by its controller.

## Ravenous Chupacabra
{2}{B}{B} — Creature — Beast Horror — 2/2 — uncommon
When this creature enters, destroy target creature an opponent controls.

## Centaur Peacemaker
{1}{G}{W} — Creature — Centaur Cleric — 3/3 — common
When this creature enters, each player gains 4 life.

## Vrock
{3}{B}{B} — Creature — Bird Demon — 3/3 — uncommon
Flying
Toxic Spores — At the beginning of your end step, if a permanent you controlled left the battlefield this turn, each opponent loses 3 life.

## Overprotect
{1}{G} — Instant — uncommon
Target creature you control gets +3/+3 and gains trample, hexproof, and indestructible until end of turn.

## Wand of the Worldsoul
{2}{W} — Artifact — rare
This artifact enters tapped.
{T}: Add {W}.
{T}: The next spell you cast this turn has convoke.

## Ghirapur Guide
{2}{G} — Creature — Elf Scout — 3/2 — uncommon
{2}{G}: Target creature you control can't be blocked by creatures with power 2 or less this turn.

## The Cloning of Shredder
{4}{B}{B} — Enchantment — Saga — mythic
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Exile target creature card from your graveyard. Create a token that's a copy of it, except it isn't legendary and is a Mutant in addition to its other types.
II, III — Create a token that's a copy of a card exiled with this Saga, except it isn't legendary and is a Mutant in addition to its other types.

## Tidal Flats
{U} — Enchantment — common
{U}{U}: For each attacking creature without flying, its controller may pay {1}. If that player doesn't, creatures you control blocking that creature gain first strike until end of turn.

## Y'shtola Rhul
{4}{U}{U} — Legendary Creature — Cat Druid — 3/5 — mythic
At the beginning of your end step, exile target creature you control, then return it to the battlefield under its owner's control. Then if it's the first end step of the turn, there is an additional end step after this step.

## Abzan Ascendancy
{W}{B}{G} — Enchantment — rare
When this enchantment enters, put a +1/+1 counter on each creature you control.
Whenever a nontoken creature you control dies, create a 1/1 white Spirit creature token with flying.

## Poison-Blade Mentor
{1}{B} — Creature — Human Assassin — 2/1 — uncommon
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
Whenever this creature attacks, another target Assassin you control gains deathtouch until end of turn.

## Undercover Butler
{2}{U/B} — Creature — Human Rogue — 2/3 — uncommon
Whenever this creature attacks the player with the most life or tied for most life, it can't be blocked this turn.

## Bottle Golems
{4} — Artifact Creature — Golem — 3/3 — common
Trample
When this creature dies, you gain life equal to its power.
