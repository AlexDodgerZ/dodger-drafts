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

## Wall of Junk
{2} — Artifact Creature — Wall — 0/7 — uncommon
Defender (This creature can't attack.)
When this creature blocks, return it to its owner's hand at end of combat. (Return it only if it's on the battlefield.)

## Cartel Aristocrat
{W}{B} — Creature — Human Advisor — 2/2 — uncommon
Sacrifice another creature: This creature gains protection from the color of your choice until end of turn.

## Piracy Charm
{U} — Instant — common
Choose one —
• Target creature gains islandwalk until end of turn. (It can't be blocked as long as defending player controls an Island.)
• Target creature gets +2/-1 until end of turn.
• Target player discards a card.

## Fellwar Stone
{2} — Artifact — uncommon
{T}: Add one mana of any color that a land an opponent controls could produce.

## Ferocious Charge
{2}{G} — Instant — common
Target creature gets +4/+4 until end of turn. Scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Plunder the Trollshaws
{1}{U} — Instant — common
Draw a card. If this spell was cast from a graveyard, draw two cards instead.
Flashback {3}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Stigma Lasher
{R}{R} — Creature — Elemental Shaman — 2/2 — rare
Wither (This deals damage to creatures in the form of -1/-1 counters.)
Whenever this creature deals damage to a player, that player can't gain life for the rest of the game.

## Archpriest of Iona
{W} — Creature — Human Cleric — */2 — rare
Archpriest of Iona's power is equal to the number of creatures in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)
At the beginning of combat on your turn, if you have a full party, target creature gets +1/+1 and gains flying until end of turn.

## Endless One
{X} — Creature — Eldrazi — 0/0 — rare
This creature enters with X +1/+1 counters on it.

## Lash of Malice
{B} — Instant — common
Target creature gets +2/-2 until end of turn.

## Explosive Apparatus
{1} — Artifact — common
{3}, {T}, Sacrifice this artifact: It deals 2 damage to any target.

## Wayward Swordtooth
{2}{G} — Creature — Dinosaur — 5/5 — rare
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
You may play an additional land on each of your turns.
This creature can't attack or block unless you have the city's blessing.

## Gelectrode
{1}{U}{R} — Creature — Weird — 0/1 — uncommon
{T}: This creature deals 1 damage to any target.
Whenever you cast an instant or sorcery spell, you may untap this creature.

## Joined Researchers // Secret Rendezvous
{1}{W} // {1}{W}{W} — Creature — Human Cleric Wizard // Sorcery — 2/2 — rare
First strike
At the beginning of each end step, if an opponent has more cards in hand than you, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // You and target opponent each draw three cards.

## Spark Reaper
{2}{B} — Creature — Zombie — 2/3 — common
{3}, Sacrifice a creature or planeswalker: You gain 1 life and draw a card.

## Auriok Siege Sled
{6} — Artifact Creature — Juggernaut — 3/5 — uncommon
{1}: Target artifact creature blocks this creature this turn if able.
{1}: Target artifact creature can't block this creature this turn.

## Frontline War-Rager
{2}{R} — Creature — Kavu Soldier — 2/3 — common
At the beginning of your end step, if you control two or more tapped creatures, put a +1/+1 counter on this creature.

## Metamorphosis Fanatic
{4}{B}{B} — Creature — Human Cleric — 4/4 — rare
Lifelink
When this creature enters, return up to one target creature card from your graveyard to the battlefield with a lifelink counter on it.
Miracle {1}{B} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

## Underfoot Underdogs
{2}{R} — Creature — Goblin Warrior — 1/2 — common
When this creature enters, create a 1/1 red Goblin creature token.
{1}, {T}: Target creature you control with power 2 or less can't be blocked this turn.

## One with the Multiverse
{6}{U}{U} — Enchantment — mythic
You may look at the top card of your library any time.
You may play lands and cast spells from the top of your library.
Once during each of your turns, you may cast a spell from your hand or the top of your library without paying its mana cost.

## Seedborn Muse
{3}{G}{G} — Creature — Spirit — 2/4 — rare
Untap all permanents you control during each other player's untap step.

## Pillar of Origins
{2} — Artifact — uncommon
As this artifact enters, choose a creature type.
{T}: Add one mana of any color. Spend this mana only to cast a creature spell of the chosen type.

## Earth Kingdom General
{3}{G} — Creature — Human Soldier Ally — 2/2 — uncommon
When this creature enters, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)
Whenever you put one or more +1/+1 counters on a creature, you may gain that much life. Do this only once each turn.

## Mausoleum Harpy
{4}{B} — Creature — Harpy — 3/3 — uncommon
Flying
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
Whenever another creature you control dies, if you have the city's blessing, put a +1/+1 counter on this creature.

## Maelstrom Pulse
{1}{B}{G} — Sorcery — rare
Destroy target nonland permanent and all other permanents with the same name as that permanent.

## Torchling
{3}{R}{R} — Creature — Shapeshifter — 3/3 — rare
{R}: Untap this creature.
{R}: Target creature blocks this creature this turn if able.
{R}: Change the target of target spell that targets only this creature.
{1}: This creature gets +1/-1 until end of turn.
{1}: This creature gets -1/+1 until end of turn.

## Thunderbolt
{1}{R} — Instant — common
Choose one —
• Thunderbolt deals 3 damage to target player or planeswalker.
• Thunderbolt deals 4 damage to target creature with flying.

## Covert Technician
{2}{U} — Artifact Creature — Human Ninja — 2/4 — uncommon
Ninjutsu {1}{U} ({1}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever this creature deals combat damage to a player, you may put an artifact card with mana value less than or equal to that damage from your hand onto the battlefield.

## Royal Assassin
{1}{B}{B} — Creature — Human Assassin — 1/1 — rare
{T}: Destroy target tapped creature.

## Fortitude
{1}{G} — Enchantment — Aura — common
Enchant creature
Sacrifice a Forest: Regenerate enchanted creature.
When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

## North Star
{4} — Artifact — rare
{4}, {T}: For one spell this turn, you may spend mana as though it were mana of any type to pay that spell's mana cost. (Additional costs are still paid normally.)

## Altar of Bone
{G}{W} — Sorcery — rare
As an additional cost to cast this spell, sacrifice a creature.
Search your library for a creature card, reveal it, put it into your hand, then shuffle.

## Guard Duty
{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature has defender.

## Saprazzan Breaker
{4}{U} — Creature — Beast — 3/3 — uncommon
{U}: Mill a card. If a land card was milled this way, this creature can't be blocked this turn.

## Spiked Corridor // Torture Pit
{3}{R} // {3}{R} — Enchantment — Room // Enchantment — Room — rare
When you unlock this door, create three 1/1 red Devil creature tokens with "When this token dies, it deals 1 damage to any target."
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // If a source you control would deal noncombat damage to an opponent, it deals that much damage plus 2 instead.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Thassa, God of the Sea
{2}{U} — Legendary Enchantment Creature — God — 5/5 — mythic
Indestructible
As long as your devotion to blue is less than five, Thassa isn't a creature. (Each {U} in the mana costs of permanents you control counts toward your devotion to blue.)
At the beginning of your upkeep, scry 1.
{1}{U}: Target creature you control can't be blocked this turn.

## Carth the Lion
{2}{B}{G} — Legendary Creature — Human Warrior — 3/5 — rare
Whenever Carth enters or a planeswalker you control dies, look at the top seven cards of your library. You may reveal a planeswalker card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.
Planeswalkers' loyalty abilities you activate cost an additional [+1] to activate.

## Professor of Zoomancy
{3}{G} — Creature — Bear Druid — 4/3 — common
When this creature enters, create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."

## Overwhelming Encounter
{3}{G}{G} — Sorcery — uncommon
Creatures you control gain vigilance and trample until end of turn. Roll a d20.
1—9 | Creatures you control get +2/+2 until end of turn.
10—19 | Put two +1/+1 counters on each creature you control.
20 | Put four +1/+1 counters on each creature you control.

## Ultimo, Civilization's End
{4}{B}{B} — Legendary Artifact Creature — Robot Villain — 6/5 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
When Ultimo enters, each opponent sacrifices a creature of their choice.
{2}{B}, Discard this card: Each opponent sacrifices a creature of their choice.

## Pulse of the Tangle
{1}{G}{G} — Sorcery — rare
Create a 3/3 green Beast creature token. Then if an opponent controls more creatures than you, return Pulse of the Tangle to its owner's hand.

## The Odd Acorn Gang
{3}{B}{G} — Legendary Creature — Squirrel Warrior — 5/5 — mythic
Reach, menace, trample
Squirrels you control have "{T}: Target Squirrel gets +2/+2 and gains trample until end of turn. Activate only as a sorcery."
Whenever one or more Squirrels you control deal combat damage to a player, draw a card.

## Waylay
{2}{W} — Instant — uncommon
Create three 2/2 white Knight creature tokens. Exile them at the beginning of the next cleanup step.

## Glen Elendra Liege
{1}{U/B}{U/B}{U/B} — Creature — Faerie Knight — 2/3 — rare
Flying
Other blue creatures you control get +1/+1.
Other black creatures you control get +1/+1.

## Toils of Night and Day
{2}{U} — Instant — Arcane — common
You may tap or untap target permanent, then you may tap or untap another target permanent.

## Fresh Meat
{3}{G} — Instant — rare
Create a 3/3 green Beast creature token for each creature put into your graveyard from the battlefield this turn.

## Consuming Vapors
{3}{B} — Sorcery — rare
Target player sacrifices a creature of their choice. You gain life equal to that creature's toughness.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Geyser Leaper
{4}{U} — Creature — Human Warrior Ally — 4/3 — common
Flying
Waterbend {4}: Draw a card, then discard a card. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

## Turncoat Kunoichi
{2}{W} — Creature — Mutant Ninja Fox — 3/2 — rare
Sneak {2}{W}{B} (You may cast this spell for {2}{W}{B} if you also return an unblocked attacker you control to hand during the declare blockers step. It enters tapped and attacking.)
When this creature enters, choose target creature an opponent controls. Exile that creature until this creature leaves the battlefield. If this creature's sneak cost was paid, instead exile the chosen creature.

## Release to Memory
{3}{W} — Instant — rare
Exile target opponent's graveyard. For each creature card exiled this way, create a 1/1 colorless Spirit creature token.

## Kinnan, Bonder Prodigy
{G}{U} — Legendary Creature — Human Druid — 2/2 — mythic
Whenever you tap a nonland permanent for mana, add one mana of any type that permanent produced.
{5}{G}{U}: Look at the top five cards of your library. You may put a non-Human creature card from among them onto the battlefield. Put the rest on the bottom of your library in a random order.

## Briber's Purse
{X} — Artifact — uncommon
This artifact enters with X gem counters on it.
{1}, {T}, Remove a gem counter from this artifact: Target creature can't attack or block this turn.

## Arashin Sovereign
{5}{G}{W} — Creature — Dragon — 6/6 — rare
Flying
When this creature dies, you may put it on your choice of the top or bottom of its owner's library.

## Kabira Evangel
{2}{W} — Creature — Human Cleric Ally — 2/3 — rare
Whenever this creature or another Ally you control enters, you may choose a color. If you do, Allies you control gain protection from the chosen color until end of turn.

## Bala Ged Thief
{3}{B} — Creature — Human Rogue Ally — 2/2 — rare
Whenever this creature or another Ally you control enters, target player reveals a number of cards from their hand equal to the number of Allies you control. You choose one of them. That player discards that card.

## Sick and Tired
{2}{B} — Instant — common
Two target creatures each get -1/-1 until end of turn.

## Crypt Feaster
{3}{B} — Creature — Zombie — 3/4 — common
Menace (This creature can't be blocked except by two or more creatures.)
Threshold — Whenever this creature attacks, if there are seven or more cards in your graveyard, this creature gets +2/+0 until end of turn.

## Spectacular Tactics
{1}{W} — Instant — common
Choose one —
• Put a +1/+1 counter on target creature you control. It gains hexproof until end of turn.
• Destroy target creature with power 4 or greater.

## Anep, Vizier of Hazoret
{2}{R} — Legendary Creature — Jackal Warrior — 4/2 — uncommon
Trample
You may exert Anep as it attacks. When you do, exile the top two cards of your library. Until the end of your next turn, you may play those cards. (An exerted creature won't untap during your next untap step.)

## Gor Muldrak, Amphinologist
{1}{G}{U} — Legendary Creature — Human Scout — 3/2 — rare
You and permanents you control have protection from Salamanders.
At the beginning of your end step, each player who controls the fewest creatures creates a 4/3 blue Salamander Warrior creature token.

## Leyline of Vitality
{2}{G}{G} — Enchantment — rare
If this card is in your opening hand, you may begin the game with it on the battlefield.
Creatures you control get +0/+1.
Whenever a creature you control enters, you may gain 1 life.

## Roxanne, Starfall Savant
{3}{R}{G} — Legendary Creature — Cat Druid — 4/3 — rare
Whenever Roxanne enters or attacks, create a tapped colorless artifact token named Meteorite with "When this token enters, it deals 2 damage to any target" and "{T}: Add one mana of any color."
Whenever you tap an artifact token for mana, add one mana of any type that artifact token produced.

## Don & Raph, Hard Science
{1}{U/R}{U/R} — Legendary Creature — Mutant Ninja Turtle — 2/4 — rare
Menace
Whenever Don & Raph attack, the next noncreature spell you cast this turn has affinity for artifacts. (It costs {1} less to cast for each artifact you control.)

## Axebane Ferox
{2}{G}{G} — Creature — Beast — 4/4 — rare
Deathtouch, haste
Ward—Collect evidence 4. (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player exiles cards with total mana value 4 or greater from their graveyard.)

## Aven Warcraft
{2}{W} — Instant — uncommon
Creatures you control get +0/+2 until end of turn.
Threshold — If there are seven or more cards in your graveyard, choose a color. Creatures you control also gain protection from the chosen color until end of turn.

## Luxurious Locomotive
{5} — Artifact — Vehicle — 6/5 — uncommon
Whenever this Vehicle attacks, create a Treasure token for each creature that crewed it this turn. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")
Crew 1. Activate only once each turn. (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Optimization Annex
{1}{U} — Artifact Creature — Borg — 1/3 — rare
If one or more charge counters would be put on an artifact you control, that many plus one charge counters are put on it instead.

## Kor Dirge
{2}{B} — Instant — uncommon
All damage that would be dealt this turn to target creature you control by a source of your choice is dealt to another target creature instead.

## Kjeldoran Guard
{1}{W} — Creature — Human Soldier — 1/1 — common
{T}: Target creature gets +1/+1 until end of turn. When that creature leaves the battlefield this turn, sacrifice this creature. Activate only during combat and only if defending player controls no snow lands.

## Guardian Kirin
{3}{W} — Creature — Kirin — 2/3 — common
Flying
Whenever another creature you control dies, put a +1/+1 counter on this creature.

## Aloe Alchemist
{1}{G} — Creature — Plant Warlock — 3/2 — uncommon
Trample
When this card becomes plotted, target creature gets +3/+2 and gains trample until end of turn.
Plot {1}{G} (You may pay {1}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Family's Favor
{2}{G} — Enchantment — rare
Whenever you attack, put a shield counter on target attacking creature. Until end of turn, it gains "Whenever this creature deals combat damage to a player, remove a shield counter from it. If you do, draw a card." (If a creature with a shield counter on it would be dealt damage or destroyed, remove a shield counter from it instead.)

## Paradox Haze
{2}{U} — Enchantment — Aura — uncommon
Enchant player
At the beginning of enchanted player's first upkeep each turn, that player gets an additional upkeep step after this step.

## D'Ghor Bloodletter
{2}{B} — Creature — Klingon Assassin — 2/2 — uncommon
When this creature enters, choose one —
• All other creatures get -1/-1 until end of turn.
• Each player sacrifices a creature of their choice.

## Case of the Filched Falcon
{U} — Enchantment — Case — uncommon
When this Case enters, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
To solve — You control three or more artifacts. (If unsolved, solve at the beginning of your end step.)
Solved — {2}{U}, Sacrifice this Case: Put four +1/+1 counters on target noncreature artifact. It becomes a 0/0 Bird creature with flying in addition to its other types.

## Flowering Field
{1}{W} — Enchantment — Aura — uncommon
Enchant land
Enchanted land has "{T}: Prevent the next 1 damage that would be dealt to any target this turn."

## Gastal Thrillseeker
{B}{R} — Creature — Lizard Berserker — 2/3 — uncommon
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
When this creature enters, it deals 1 damage to target opponent and you gain 1 life.
Max speed — This creature has deathtouch and haste.

## Rowdy Research
{6}{U} — Instant — uncommon
This spell costs {1} less to cast for each creature that attacked this turn.
Draw three cards.

## Hearth Charm
{R} — Instant — common
Choose one —
• Destroy target artifact creature.
• Attacking creatures get +1/+0 until end of turn.
• Target creature with power 2 or less can't be blocked this turn.

## Honor of the Pure
{1}{W} — Enchantment — rare
White creatures you control get +1/+1.

## Species Specialist
{2}{B}{B} — Creature — Human Warrior — 2/3 — rare
As this creature enters, choose a creature type.
Whenever a creature of the chosen type dies, you may draw a card.

## Beacon of Destruction
{3}{R}{R} — Instant — rare
Beacon of Destruction deals 5 damage to any target. Shuffle Beacon of Destruction into its owner's library.

## Temporal Eddy
{2}{U}{U} — Sorcery — common
Put target creature or land on top of its owner's library.

## Forsaken Wastes
{2}{B} — World Enchantment — rare
Players can't gain life.
At the beginning of each player's upkeep, that player loses 1 life.
Whenever this enchantment becomes the target of a spell, that spell's controller loses 5 life.

## Serra's Emissary
{4}{W}{W}{W} — Creature — Angel — 7/7 — mythic
Flying
As this creature enters, choose a card type.
You and creatures you control have protection from the chosen card type.

## Dreadhorde Invasion
{1}{B} — Enchantment — rare
At the beginning of your upkeep, you lose 1 life and amass Zombies 1. (Put a +1/+1 counter on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)
Whenever a Zombie token you control with power 6 or greater attacks, it gains lifelink until end of turn.

## Deadeye Harpooner
{2}{W} — Creature — Dwarf Warrior — 2/2 — uncommon
Revolt — When this creature enters, if a permanent left the battlefield under your control this turn, destroy target tapped creature an opponent controls.

## Elite Spellbinder
{2}{W} — Creature — Human Cleric — 3/1 — rare
Flying
When this creature enters, look at target opponent's hand. You may exile a nonland card from it. For as long as that card remains exiled, its owner may play it. A spell cast this way costs {2} more to cast.

## Tribune of Rot
{1}{B/G}{B/G} — Creature — Elf Shaman — 3/3 — uncommon
Whenever this creature attacks, mill two cards. For each creature card milled this way, create a 1/1 green Saproling creature token.

## Curious Forager
{2}{G} — Creature — Squirrel Druid — 3/2 — uncommon
When this creature enters, you may forage. When you do, return target permanent card from your graveyard to your hand. (To forage, exile three cards from your graveyard or sacrifice a Food.)

## Parcelbeast
{2}{G}{U} — Creature — Elemental Beast — 2/4 — uncommon
Mutate {G}{U} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
{1}, {T}: Look at the top card of your library. If it's a land card, you may put it onto the battlefield. If you don't put the card onto the battlefield, put it into your hand.

## Heirloom Epic
{1} — Artifact — Book — uncommon
{4}, {T}: Draw a card. For each mana in this ability's activation cost, you may tap an untapped creature you control rather than pay that mana. Activate only as a sorcery.

## Viscerid Deepwalker
{4}{U} — Creature — Homarid Warrior — 2/3 — common
{U}: This creature gets +1/+0 until end of turn.
Suspend 4—{U} (Rather than cast this card from your hand, you may pay {U} and exile it with four time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)

## Ranger's Hawk
{W} — Creature — Bird — 1/1 — common
Flying
{3}, {T}, Tap another untapped creature you control: Venture into the dungeon. Activate only as a sorcery. (Enter the first room or advance to the next room.)

## Fractalize
{X}{U} — Instant — uncommon
Until end of turn, target creature becomes a green and blue Fractal with base power and toughness each equal to X plus 1. (It loses all other colors and creature types.)

## Eidolon of Obstruction
{1}{W} — Enchantment Creature — Spirit — 2/1 — rare
First strike
Loyalty abilities of planeswalkers your opponents control cost {1} more to activate.

## Life Finds a Way
{2}{G} — Enchantment — rare
Whenever a nontoken creature you control with power 4 or greater enters, populate. (Create a token that's a copy of a creature token you control.)

## Illusionary Presence
{1}{U}{U} — Creature — Illusion — 2/2 — rare
Cumulative upkeep {U} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
At the beginning of your upkeep, choose a land type. This creature gains landwalk of the chosen type until end of turn. (It can't be blocked as long as defending player controls a land of that type.)

## Quandrix Command
{1}{G}{U} — Instant — rare
Choose two —
• Return target creature or planeswalker to its owner's hand.
• Counter target artifact or enchantment spell.
• Put two +1/+1 counters on target creature.
• Target player shuffles up to three target cards from their graveyard into their library.

## Magus of the Will
{2}{B} — Creature — Human Wizard — 3/3 — rare
{2}{B}, {T}, Exile this creature: Until end of turn, you may play lands and cast spells from your graveyard. If a card would be put into your graveyard from anywhere this turn, exile that card instead.

## Lifecreed Duo
{1}{W} — Creature — Bat Bird — 1/2 — common
Flying
Whenever another creature you control enters, you gain 1 life.

## The Serpent Society
{1}{B}{G} — Legendary Creature — Human Snake Villain — 3/4 — rare
Deathtouch
Ward—Get five poison counters. (A player with ten or more poison counters loses the game.)
Whenever another creature you control with deathtouch dies, each opponent sacrifices a nontoken creature of their choice.

## Krosan Beast
{3}{G} — Creature — Squirrel Beast — 1/1 — rare
Threshold — This creature gets +7/+7 as long as there are seven or more cards in your graveyard.

## Shinewend
{1}{W} — Creature — Elemental — 0/0 — common
Flying
This creature enters with a +1/+1 counter on it.
{1}{W}, Remove a +1/+1 counter from this creature: Destroy target enchantment.

## Inquisitor's Flail
{2} — Artifact — Equipment — uncommon
If equipped creature would deal combat damage, it deals double that damage instead.
If another creature would deal combat damage to equipped creature, it deals double that damage to equipped creature instead.
Equip {2}

## Lightning Skelemental
{B}{R}{R} — Creature — Elemental Skeleton — 6/1 — rare
Trample, haste
Whenever this creature deals combat damage to a player, that player discards two cards.
At the beginning of the end step, sacrifice this creature.

## Mark for Death
{3}{R} — Sorcery — uncommon
Target creature an opponent controls blocks this turn if able. Untap that creature. Other creatures that player controls can't block this turn.

## Perplexing Test
{3}{U}{U} — Instant — rare
Choose one —
• Return all creature tokens to their owners' hands.
• Return all nontoken creatures to their owners' hands.

## Teroh's Vanguard
{3}{W} — Creature — Human Nomad — 2/3 — uncommon
Flash
Threshold — As long as there are seven or more cards in your graveyard, this creature has "When this creature enters, creatures you control gain protection from black until end of turn."

## Mistmeadow Vanisher
{2}{W/U} — Creature — Kithkin Wizard — 3/2 — rare
Whenever this creature becomes tapped, exile up to one target nonland, nontoken permanent. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Battlewise Aven
{3}{W} — Creature — Bird Soldier — 2/2 — common
Flying
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1 and has first strike.

## Stick, Fearless Mentor
{1}{R} — Legendary Creature — Human Monk Hero — 2/1 — uncommon
First strike
Whenever a source you control deals damage to you, exile the top card of your library. You may play it until the end of your next turn. This ability triggers only once each turn.

## Assimilation Assessor
{4}{B} — Artifact Creature — Borg — 5/5 — rare
When this creature enters, exile target opponent's graveyard.
Whenever this creature attacks, assimilate a creature card exiled with it. (Put it onto the battlefield under your control with a +1/+1 counter. It's a Borg artifact creature and loses all other creature types.)

## Quarry Beetle
{4}{G} — Creature — Insect — 4/5 — uncommon
When this creature enters, you may return target land card from your graveyard to the battlefield.

## Dori, Bearer of Friends
{2}{R} — Legendary Creature — Dwarf Warrior — 3/2 — common
Trample
When Dori enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Sigil Blessing
{G}{W} — Instant — uncommon
Until end of turn, target creature you control gets +3/+3 and other creatures you control get +1/+1.

## Bringer of the White Dawn
{7}{W}{W} — Creature — Bringer — 5/5 — rare
You may pay {W}{U}{B}{R}{G} rather than pay this spell's mana cost.
Trample
At the beginning of your upkeep, you may return target artifact card from your graveyard to the battlefield.

## Jetmir's Fixer
{R}{G} — Creature — Cat Warrior — 2/2 — common
{R}{G}: This creature gets +1/+1 until end of turn. If mana from a Treasure was spent to activate this ability, put a +1/+1 counter on this creature instead.

## Hollow Specter
{1}{B}{B} — Creature — Specter — 2/2 — rare
Flying
Whenever this creature deals combat damage to a player, you may pay {X}. If you do, that player reveals X cards from their hand and you choose one of them. That player discards that card.

## Honored Hierarch
{G} — Creature — Human Druid — 1/1 — rare
Renown 1 (When this creature deals combat damage to a player, if it isn't renowned, put a +1/+1 counter on it and it becomes renowned.)
As long as this creature is renowned, it has vigilance and "{T}: Add one mana of any color."

## Consecrated by Blood
{2}{B}{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2 and has flying and "Sacrifice two other creatures: Regenerate this creature." (The next time the creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Threadbind Clique // Rip the Seams
{3}{U} // {2}{W} — Creature — Faerie // Instant — Adventure — 3/3 — uncommon
Flying // Destroy target tapped creature. (Then exile this card. You may cast the creature later from exile.)

## Klauth, Unrivaled Ancient
{5}{R}{G} — Legendary Creature — Dragon — 4/4 — mythic
Flying, haste
Whenever Klauth attacks, add X mana in any combination of colors, where X is the total power of attacking creatures. Spend this mana only to cast spells. Until end of turn, you don't lose this mana as steps and phases end.

## Coerced to Kill
{3}{U}{B} — Enchantment — Aura — uncommon
Enchant creature
You control enchanted creature.
Enchanted creature has base power and toughness 1/1, has deathtouch, and is an Assassin in addition to its other types.

## Bushmaster, Coiled Henchman
{1}{G} — Legendary Creature — Snake Human Villain — 2/1 — common
Deathtouch
Each other creature you control with a +1/+1 counter on it has deathtouch.

## Kurkesh, Onakke Ancient
{2}{R}{R} — Legendary Creature — Ogre Spirit — 4/3 — rare
Whenever you activate an ability of an artifact, if it isn't a mana ability, you may pay {R}. If you do, copy that ability. You may choose new targets for the copy.

## Resolute Archangel
{5}{W}{W} — Creature — Angel — 4/4 — rare
Flying
When this creature enters, if your life total is less than your starting life total, it becomes equal to your starting life total.

## Myriad Construct
{4} — Artifact Creature — Construct — 4/4 — rare
Kicker {3}
If this creature was kicked, it enters with a +1/+1 counter on it for each nonbasic land your opponents control.
When this creature becomes the target of a spell, sacrifice it and create a number of 1/1 colorless Construct artifact creature tokens equal to its power.

## Glamdring
{2} — Legendary Artifact — Equipment — mythic
Equipped creature has first strike and gets +1/+0 for each instant and sorcery card in your graveyard.
Whenever equipped creature deals combat damage to a player, you may cast an instant or sorcery spell from your hand with mana value less than or equal to that damage without paying its mana cost.
Equip {3}

## Quickchange
{1}{U} — Instant — common
Target creature becomes the color or colors of your choice until end of turn.
Draw a card.

## Greater Stone Spirit
{4}{R}{R} — Creature — Elemental Spirit — 4/4 — uncommon
This creature can't be blocked by creatures with flying.
{2}{R}: Until end of turn, target creature gets +0/+2 and gains "{R}: This creature gets +1/+0 until end of turn."

## Vega, the Watcher
{1}{W}{U} — Legendary Creature — Bird Spirit — 2/2 — uncommon
Flying
Whenever you cast a spell from anywhere other than your hand, draw a card.

## Surveyor's Scope
{2} — Artifact — rare
{T}, Exile this artifact: Search your library for up to X basic land cards, where X is the number of players who control at least two more lands than you. Put those cards onto the battlefield, then shuffle.

## Blurry Visionary
{3}{U} — Creature — Human Wizard — 3/2 — rare
When Blurry Visionary enters the battlefield, look at the top two cards of your library and put them back-to-back in the same sleeve with either card in front. They become a modal double-faced card for the rest of the game. Then put that card into your hand. (You can play either face of that double-faced card. Make sure to reset it when the game ends.)

## Iname, Life Aspect
{4}{G}{G} — Legendary Creature — Spirit — 4/4 — rare
When Iname dies, you may exile it. If you do, return any number of target Spirit cards from your graveyard to your hand.

## Primaris Eliminator
{4}{B} — Creature — Astartes Warrior — 3/2 — rare
When this creature enters, choose one —
• Executioner Round — Destroy target creature.
• Hyperfrag Round — Creatures target player controls get -2/-2 until end of turn.

## Ria Ivor, Bane of Bladehold
{2}{W}{B} — Legendary Creature — Phyrexian Knight — 3/4 — rare
Battle cry (Whenever this creature attacks, each other attacking creature gets +1/+0 until end of turn.)
At the beginning of combat on your turn, the next time target creature would deal combat damage to one or more players this combat, prevent that damage. If damage is prevented this way, create that many 1/1 colorless Phyrexian Mite artifact creature tokens with toxic 1 and "This token can't block."

## Stenn, Paranoid Partisan
{W}{U} — Legendary Creature — Human Wizard — 2/2 — rare
As Stenn enters, choose a card type other than creature or land.
Spells you cast of the chosen type cost {1} less to cast.
{1}{W}{U}: Exile Stenn. Return it to the battlefield under its owner's control at the beginning of the next end step.

## Combat Celebrant
{2}{R} — Creature — Human Warrior — 4/1 — mythic
If this creature hasn't been exerted this turn, you may exert it as it attacks. When you do, untap all other creatures you control and after this phase, there is an additional combat phase. (An exerted creature won't untap during your next untap step.)

## Marrow Chomper
{3}{B}{G} — Creature — Zombie Lizard — 3/3 — uncommon
Devour 2 (As this creature enters, you may sacrifice any number of creatures. It enters with twice that many +1/+1 counters on it.)
When this creature enters, you gain 2 life for each creature it devoured.

## Rocky Roads
(no cost) — Land — uncommon
This land enters tapped unless you control a Mount or Vehicle.
{T}: Add {R}.
{1}{R}, {T}, Sacrifice this land: Create a 1/1 colorless Pilot creature token with "This token saddles Mounts and crews Vehicles as though its power were 2 greater." Activate only as a sorcery.

## Legolas Greenleaf
{2}{G} — Legendary Creature — Elf Archer — 2/2 — rare
Reach
Legolas can't be blocked by creatures with power 2 or less.
Whenever another legendary creature you control enters, put a +1/+1 counter on Legolas.
Whenever Legolas deals combat damage to a player, draw a card.

## Extinguish All Hope
{4}{B}{B} — Sorcery — uncommon
Destroy all nonenchantment creatures.

## Leafkin Druid
{1}{G} — Creature — Elemental Druid — 0/3 — common
{T}: Add {G}. If you control four or more creatures, add {G}{G} instead.

## Mishra's Juggernaut
{5} — Artifact Creature — Juggernaut — 5/3 — common
Trample
This creature attacks each combat if able.
Unearth {5}{R} ({5}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Reprobation
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature loses all abilities and is a Coward creature with base power and toughness 0/1. (It keeps all supertypes but loses all other types and creature types.)

## Premature Burial
{1}{B} — Sorcery — uncommon
Destroy target nonblack creature that entered since your last turn ended.

## Goblin Glider
{1}{R} — Creature — Goblin — 1/1 — uncommon
Flying
This creature can't block.

## Kithkin Harbinger
{2}{W} — Creature — Kithkin Wizard — 1/3 — uncommon
When this creature enters, you may search your library for a Kithkin card, reveal it, then shuffle and put that card on top.

## Isochron Scepter
{2} — Artifact — rare
Imprint — When this artifact enters, you may exile an instant card with mana value 2 or less from your hand.
{2}, {T}: You may copy the exiled card. If you do, you may cast the copy without paying its mana cost.

## Kylox's Voltstrider
{1}{U}{R} — Artifact — Vehicle — 4/4 — mythic
Collect evidence 6: This Vehicle becomes an artifact creature until end of turn.
Whenever this Vehicle attacks, you may cast an instant or sorcery spell from among cards exiled with it. If that spell would be put into a graveyard, put it on the bottom of its owner's library instead.
Crew 2

## Daru Sanctifier
{3}{W} — Creature — Human Cleric — 1/4 — common
Morph {1}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, destroy target enchantment.

## Matoc, Lavamancer
{3}{R} — Legendary Creature — Human Barbarian Wizard — 2/3 — rare
Whenever a source you control deals damage, if at least one permanent or player was dealt exactly 2 of that damage, exile the top card of your library. You may play it until the end of your next turn.
{R}, {T}, Exile two cards from your graveyard: Matoc deals 2 damage to any other target.

## Dusk Legion Sergeant
{1}{B} — Creature — Vampire Soldier — 2/2 — rare
Menace
{1}{B}, Sacrifice this creature: Each nontoken Vampire creature you control gains persist until end of turn. (When it dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Sunscape Battlemage
{2}{W} — Creature — Human Wizard — 2/2 — uncommon
Kicker {1}{G} and/or {2}{U} (You may pay an additional {1}{G} and/or {2}{U} as you cast this spell.)
When this creature enters, if it was kicked with its {1}{G} kicker, destroy target creature with flying.
When this creature enters, if it was kicked with its {2}{U} kicker, draw two cards.

## Spell Pierce
{U} — Instant — uncommon
Counter target noncreature spell unless its controller pays {2}.

## Fiery Impulse
{R} — Instant — common
Fiery Impulse deals 2 damage to target creature.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, Fiery Impulse deals 3 damage instead.

## Weatherseed Totem
{3} — Artifact — uncommon
{T}: Add {G}.
{2}{G}{G}{G}: This artifact becomes a 5/3 green Treefolk artifact creature with trample until end of turn.
When this artifact is put into a graveyard from the battlefield, if it was a creature, return this card to its owner's hand.

## Fists of the Anvil
{1}{R} — Instant — common
Target creature gets +4/+0 until end of turn.

## Dauntless Dismantler
{1}{W} — Creature — Human Artificer — 1/4 — uncommon
Artifacts your opponents control enter tapped.
{X}{X}{W}, Sacrifice this creature: Destroy each artifact with mana value X.

## Blue Sun's Zenith
{X}{U}{U}{U} — Instant — rare
Target player draws X cards. Shuffle Blue Sun's Zenith into its owner's library.

## Willowdusk, Essence Seer
{1}{B}{G} — Legendary Creature — Dryad Druid — 3/3 — mythic
{1}, {T}: Choose another target creature. Put a number of +1/+1 counters on it equal to the amount of life you gained this turn or the amount of life you lost this turn, whichever is greater. Activate only as a sorcery.

## Warped Physique
{U}{B} — Instant — uncommon
Target creature gets +X/-X until end of turn, where X is the number of cards in your hand.

## Let's Play a Game
{3}{B} — Sorcery — uncommon
Delirium — Choose one. If there are four or more card types among cards in your graveyard, choose one or more instead.
• Creatures your opponents control get -1/-1 until end of turn.
• Each opponent discards two cards.
• Each opponent loses 3 life and you gain 3 life.

## Ghost Warden
{1}{W} — Creature — Spirit — 1/1 — common
{T}: Target creature gets +1/+1 until end of turn.

## Traitor's Clutch
{4}{B} — Instant — common
Target creature gets +1/+0, becomes black, and gains shadow until end of turn. (It can block or be blocked by only creatures with shadow.)
Flashback {1}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Nicol Bolas, the Deceiver
{5}{U}{B}{R} — Legendary Planeswalker — Bolas — mythic
+3: Each opponent loses 3 life unless that player sacrifices a nonland permanent of their choice or discards a card.
−3: Destroy target creature. Draw a card.
−11: Nicol Bolas deals 7 damage to each opponent. You draw seven cards.

## Unstoppable Plan
{2}{U} — Enchantment — rare
At the beginning of your end step, untap all nonland permanents you control.

## Summon: Shiva
{3}{U}{U} — Enchantment Creature — Saga Elemental — 4/5 — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Heavenly Strike — Tap target creature an opponent controls. Put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
III — Diamond Dust — Draw a card for each tapped creature your opponents control.

## Didn't Say Please
{1}{U}{U} — Instant — common
Counter target spell. Its controller mills three cards.

## Cleon, Merry Champion
{2}{R} — Legendary Creature — Human Soldier — 2/2 — uncommon
Double strike
Heroic — Whenever you cast a spell that targets Cleon, exile the top card of your library. You may play that card until the end of your next turn.

## Duchess, Wayward Tavernkeep
{3}{R} — Legendary Creature — Human Citizen — 4/3 — rare
Hunters for Hire — Whenever a creature you control deals combat damage to a player, put a quest counter on it.
{1}, Remove a quest counter from a permanent you control: Create a Junk token. (It's an artifact with "{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.")

## Friendly Fire
{3}{R} — Instant — uncommon
Target creature's controller reveals a card at random from their hand. Friendly Fire deals damage to that creature and that player equal to the revealed card's mana value.

## Conduit Goblin
{R}{W} — Creature — Goblin Warrior — 2/2 — common
When this creature enters, you get {E}{E} (two energy counters).
At the beginning of combat on your turn, you may pay {E}. If you do, another target creature you control gets +1/+0 and gains haste until end of turn.

## Repository Skaab
{3}{U} — Creature — Zombie — 3/3 — common
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, return target instant or sorcery card from your graveyard to your hand.

## Hydraulic Helper
{1}{U} — Artifact Creature — Robot — 2/3 — common
Defender
{T}: Add {U}. This mana can't be spent to cast a nonartifact spell.

## Thalia's Lieutenant
{1}{W} — Creature — Human Soldier — 1/1 — rare
When this creature enters, put a +1/+1 counter on each other Human you control.
Whenever another Human you control enters, put a +1/+1 counter on this creature.

## Atraxa's Fall
{1}{G} — Sorcery — common
Destroy target artifact, battle, enchantment, or creature with flying.

## Toxic Stench
{1}{B} — Instant — common
Target nonblack creature gets -1/-1 until end of turn.
Threshold — If there are seven or more cards in your graveyard, instead destroy that creature. It can't be regenerated.

## Teferi's Care
{2}{W} — Enchantment — uncommon
{W}, Sacrifice an enchantment: Destroy target enchantment.
{3}{U}{U}: Counter target enchantment spell.

## Sacred Nectar
{1}{W} — Sorcery — common
You gain 4 life.

## Vish Kal, Blood Arbiter
{4}{W}{B}{B} — Legendary Creature — Vampire — 5/5 — rare
Flying, lifelink
Sacrifice a creature: Put X +1/+1 counters on Vish Kal, where X is the sacrificed creature's power.
Remove all +1/+1 counters from Vish Kal: Target creature gets -1/-1 until end of turn for each +1/+1 counter removed this way.

## Fighter Class
{R}{W} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
When this Class enters, search your library for an Equipment card, reveal it, put it into your hand, then shuffle.
{1}{R}{W}: Level 2
Equip abilities you activate cost {2} less to activate.
{3}{R}{W}: Level 3
Whenever a creature you control attacks, up to one target creature blocks it this combat if able.

## Venomous Hierophant
{3}{B} — Creature — Gorgon Cleric — 3/3 — common
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
When this creature enters, mill three cards. (Put the top three cards of your library into your graveyard.)

## Footsteps of the Goryo
{2}{B} — Sorcery — Arcane — uncommon
Return target creature card from your graveyard to the battlefield. Sacrifice that creature at the beginning of the next end step.

## Shadowbane
{1}{W} — Instant — uncommon
The next time a source of your choice would deal damage to you and/or creatures you control this turn, prevent that damage. If damage from a black source is prevented this way, you gain that much life.

## Cryptic Gateway
{5} — Artifact — rare
Tap two untapped creatures you control: You may put a creature card from your hand that shares a creature type with each creature tapped this way onto the battlefield.

## Izzet Signet
{2} — Artifact — uncommon
{1}, {T}: Add {U}{R}.

## Dwynen's Elite
{1}{G} — Creature — Elf Warrior — 2/2 — common
When this creature enters, if you control another Elf, create a 1/1 green Elf Warrior creature token.

## Attended Knight
{2}{W} — Creature — Human Knight — 2/2 — common
First strike
When this creature enters, create a 1/1 white Soldier creature token.

## Araña, Heart of the Spider
{1}{R}{W} — Legendary Creature — Spider Human Hero — 3/3 — rare
Whenever you attack, put a +1/+1 counter on target attacking creature.
Whenever a modified creature you control deals combat damage to a player, exile the top card of your library. You may play that card this turn. (Equipment, Auras you control, and counters are modifications.)

## Sram, Senior Edificer
{1}{W} — Legendary Creature — Dwarf Advisor — 2/2 — rare
Whenever you cast an Aura, Equipment, or Vehicle spell, draw a card.

## Pistus Strike
{2}{G} — Instant — common
Destroy target creature with flying. Its controller gets a poison counter.

## Jugan Defends the Temple // Remnant of the Rising Star
{2}{G} — Enchantment — Saga // Enchantment Creature — Dragon Spirit — mythic
(As this Saga enters and after your draw step, add a lore counter.)
I — Create a 1/1 green Human Monk creature token with "{T}: Add {G}."
II — Put a +1/+1 counter on each of up to two target creatures.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Flying
Whenever another creature you control enters, you may pay {X}. When you do, put X +1/+1 counters on that creature.
As long as you control five or more modified creatures, this creature gets +5/+5 and has trample. (Equipment, Auras you control, and counters are modifications.)

## Jade Seedstones // Jadeheart Attendant
{3}{G} — Artifact // Artifact Creature — Golem — uncommon
When this artifact enters, distribute three +1/+1 counters among one, two, or three target creatures you control.
Craft with creature {5}{G}{G} ({5}{G}{G}, Exile this artifact, Exile a creature you control or a creature card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // When this creature enters, you gain life equal to the mana value of the exiled card used to craft it.

## Blaring Captain
{3}{B} — Creature — Azra Warrior — 2/2 — uncommon
Partner with Blaring Recruiter (When this creature enters, target player may put Blaring Recruiter into their hand from their library, then shuffle.)
Whenever this creature attacks, attacking Warriors get +1/+1 until end of turn.

## Brushfire Elemental
{R}{G} — Creature — Elemental — 1/1 — uncommon
Haste
This creature can't be blocked by creatures with power 2 or less.
Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.

## Pyroclast Consul
{3}{R}{R} — Creature — Elemental Shaman — 3/3 — uncommon
Kinship — At the beginning of your upkeep, you may look at the top card of your library. If it shares a creature type with this creature, you may reveal it. If you do, this creature deals 2 damage to each creature.

## Ob Nixilis, Unshackled
{4}{B}{B} — Legendary Creature — Demon — 4/4 — rare
Flying, trample
Whenever an opponent searches their library, that player sacrifices a creature of their choice and loses 10 life.
Whenever another creature dies, put a +1/+1 counter on Ob Nixilis.

## Howling Wolf
{2}{G}{G} — Creature — Wolf — 2/2 — common
When this creature enters, you may search your library for up to three cards named Howling Wolf, reveal them, put them into your hand, then shuffle.

## Fleet-Footed Monk
{1}{W} — Creature — Human Monk — 1/1 — common
This creature can't be blocked by creatures with power 2 or greater.

## Venom Sliver
{1}{G} — Creature — Sliver — 1/1 — uncommon
Sliver creatures you control have deathtouch. (Any amount of damage a creature with deathtouch deals to a creature is enough to destroy it.)

## Burnt Offering
{B} — Instant — common
As an additional cost to cast this spell, sacrifice a creature.
Add X mana in any combination of {B} and/or {R}, where X is the sacrificed creature's mana value.

## Mosstodon
{4}{G} — Creature — Plant Elephant — 5/3 — common
{1}: Target creature with power 5 or greater gains trample until end of turn.

## Scandalmonger
{3}{B} — Creature — Boar Monger — 3/3 — uncommon
{2}: Target player discards a card. Any player may activate this ability but only as a sorcery.

## Wurmcalling
{X}{G} — Sorcery — rare
Buyback {2}{G} (You may pay an additional {2}{G} as you cast this spell. If you do, put this card into your hand as it resolves.)
Create an X/X green Wurm creature token.

## Relic Bane
{1}{B}{B} — Enchantment — Aura — uncommon
Enchant artifact
Enchanted artifact has "At the beginning of your upkeep, you lose 2 life."

## Dismantling Blow
{2}{W} — Instant — uncommon
Kicker {2}{U} (You may pay an additional {2}{U} as you cast this spell.)
Destroy target artifact or enchantment. If this spell was kicked, draw two cards.

## Tooth and Nail
{5}{G}{G} — Sorcery — rare
Choose one —
• Search your library for up to two creature cards, reveal them, put them into your hand, then shuffle.
• Put up to two creature cards from your hand onto the battlefield.
Entwine {2} (Choose both if you pay the entwine cost.)

## Jecht, Reluctant Guardian // Braska's Final Aeon
{3}{B} — Legendary Creature — Human Warrior // Legendary Enchantment Creature — Saga Nightmare — 4/3 — rare
Menace
Whenever Jecht deals combat damage to a player, you may exile it, then return it to the battlefield transformed under its owner's control. // (As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Jecht Beam — Each opponent discards a card and you draw a card.
III — Ultimate Jecht Shot — Each opponent sacrifices two creatures of their choice.
Menace

## Vectis Agents
{3}{U}{B} — Artifact Creature — Human Rogue — 4/3 — common
{U}{B}: This creature gets -2/-0 until end of turn and can't be blocked this turn.

## Crafty Pathmage
{2}{U} — Creature — Human Wizard — 1/1 — common
{T}: Target creature with power 2 or less can't be blocked this turn.

## Nog, Ambitious Cadet
{B}{G} — Legendary Creature — Ferengi Rogue — 2/2 — rare
Menace
{1}: If Nog is a Rogue, he becomes a Ferengi Scout with base power and toughness 3/4 and gains "Whenever Nog becomes tapped, surveil 2."
{3}: If Nog is a Scout, he becomes a Ferengi Officer and gains "You may play lands from your graveyard" and "You may play an additional land on each of your turns."

## Raphael, the Nightwatcher
{2}{R}{R} — Legendary Creature — Mutant Ninja Turtle — 2/3 — rare
Sneak {1}{R}{R} (You may cast this spell for {1}{R}{R} if you also return an unblocked attacker you control to hand during the declare blockers step. He enters tapped and attacking.)
Attacking creatures you control have double strike.

## Gala Greeters
{1}{G} — Creature — Elf Druid — 1/1 — rare
Alliance — Whenever another creature you control enters, choose one that hasn't been chosen this turn —
• Put a +1/+1 counter on this creature.
• Create a tapped Treasure token.
• You gain 2 life.

## Mummy Paramount
{1}{W} — Creature — Zombie — 2/2 — common
Whenever another Zombie you control enters, this creature gets +1/+1 until end of turn.

## Transpose
{2}{B} — Instant — rare
Draw a card, then discard a card. You lose 1 life. If this spell was cast from your hand, create a 0/1 black Wizard creature token with "Whenever you cast a noncreature spell, this token deals 1 damage to each opponent."
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Filigree Sages
{3}{U} — Artifact Creature — Vedalken Wizard — 2/3 — uncommon
{2}{U}: Untap target artifact.

## Mercurial Kite
{3}{U} — Creature — Bird — 2/2 — common
Flying
Whenever this creature deals combat damage to a creature, tap that creature. That creature doesn't untap during its controller's next untap step.

## Prized Amalgam
{1}{U}{B} — Creature — Zombie — 3/3 — rare
Whenever a creature enters, if it entered from your graveyard or you cast it from your graveyard, return this card from your graveyard to the battlefield tapped at the beginning of the next end step.

## Seeker of Insight
{1}{U} — Creature — Human Wizard — 1/3 — common
{T}: Draw a card, then discard a card. Activate only if you've cast a noncreature spell this turn.

## Idolized
{1}{W} — Enchantment — Aura — rare
Enchant creature
Enchanted creature has "Whenever this creature attacks alone, it gets +X/+X until end of turn, where X is the number of nonland permanents you control."

## Swallowing Plague
{X}{B}{B} — Sorcery — Arcane — uncommon
Swallowing Plague deals X damage to target creature and you gain X life.

## Chameleon Blur
{3}{G} — Instant — common
Prevent all damage that creatures would deal to players this turn.

## Unliving Psychopath
{2}{B}{B} — Creature — Zombie Assassin — 0/4 — rare
{B}: This creature gets +1/-1 until end of turn.
{B}, {T}: Destroy target creature with power less than this creature's power.

## Lattice-Blade Mantis
{3}{G} — Creature — Phyrexian Insect — 4/3 — common
This creature enters with two oil counters on it.
Whenever this creature attacks, you may remove an oil counter from it. If you do, untap it and it gets +1/+1 until end of turn.

## Origin of Metalbending
{1}{G} — Instant — Lesson — common
Choose one —
• Destroy target artifact or enchantment.
• Put a +1/+1 counter on target creature you control. It gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Curse of Echoes
{4}{U} — Enchantment — Aura Curse — rare
Enchant player
Whenever enchanted player casts an instant or sorcery spell, each other player may copy that spell and may choose new targets for the copy they control.

## Shatterskull Smashing // Shatterskull, the Hammer Pass
{X}{R}{R} — Sorcery // Land — mythic
Shatterskull Smashing deals X damage divided as you choose among up to two target creatures and/or planeswalkers. If X is 6 or more, Shatterskull Smashing deals twice X damage divided as you choose among them instead. // As this land enters, you may pay 3 life. If you don't, it enters tapped.
{T}: Add {R}.

## Widespread Brutality
{1}{B}{R}{R} — Sorcery — rare
Amass Zombies 2, then the Army you amassed deals damage equal to its power to each non-Army creature. (To amass Zombies 2, put two +1/+1 counters on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)

## Mythos of Snapdax
{2}{W}{W} — Sorcery — rare
Each player chooses an artifact, a creature, an enchantment, and a planeswalker from among the nonland permanents they control, then sacrifices the rest. If {B}{R} was spent to cast this spell, you choose the permanents for each player instead.

## Nahiri's Binding
{1}{W}{W} — Enchantment — Aura — common
Enchant creature or planeswalker
Enchanted permanent can't attack or block, and its activated abilities can't be activated.

## Kolaghan Forerunners
{2}{R} — Creature — Human Berserker — */3 — uncommon
Trample
Kolaghan Forerunners's power is equal to the number of creatures you control.
Dash {2}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

## Roaring Furnace // Steaming Sauna
{1}{R} // {3}{U}{U} — Enchantment — Room // Enchantment — Room — rare
When you unlock this door, this Room deals damage equal to the number of cards in your hand to target creature an opponent controls.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // You have no maximum hand size.
At the beginning of your end step, draw a card.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Quilled Sliver
{1}{W} — Creature — Sliver — 1/1 — uncommon
All Slivers have "{T}: This permanent deals 1 damage to target attacking or blocking creature."

## Seeker
{2}{W}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't be blocked except by artifact creatures and/or white creatures.

## Toxic Deluge
{2}{B} — Sorcery — rare
As an additional cost to cast this spell, pay X life.
All creatures get -X/-X until end of turn.

## Skymark Roc
{2}{W}{U} — Creature — Bird — 3/3 — uncommon
Flying
Whenever this creature attacks, you may return target creature defending player controls with toughness 2 or less to its owner's hand.

## The Mycotyrant
{1}{B}{G} — Legendary Creature — Elder Fungus — */* — mythic
Trample
The Mycotyrant's power and toughness are each equal to the number of creatures you control that are Fungi and/or Saprolings.
At the beginning of your end step, create X 1/1 black Fungus creature tokens with "This token can't block," where X is the number of times you descended this turn. (You descend each time a permanent card is put into your graveyard from anywhere.)

## Call the Spirit Dragons
{W}{U}{B}{R}{G} — Enchantment — mythic
Dragons you control have indestructible.
At the beginning of your upkeep, for each color, put a +1/+1 counter on a Dragon you control of that color. If you put +1/+1 counters on five Dragons this way, you win the game.

## Burn the Impure
{1}{R} — Instant — common
Burn the Impure deals 3 damage to target creature. If that creature has infect, Burn the Impure deals 3 damage to that creature's controller.

## Call In a Professional
{2}{R} — Instant — uncommon
Players can't gain life this turn. Damage can't be prevented this turn. Call In a Professional deals 3 damage to any target. (Shield counters don't prevent this damage as they're removed.)

## Nylea's Presence
{1}{G} — Enchantment — Aura — common
Enchant land
When this Aura enters, draw a card.
Enchanted land is every basic land type in addition to its other types.

## Lorehold Command
{3}{R}{W} — Instant — rare
Choose two —
• Create a 3/2 red and white Spirit creature token.
• Creatures you control get +1/+0 and gain indestructible and haste until end of turn.
• Lorehold Command deals 3 damage to any target. Target player gains 3 life.
• Sacrifice a permanent, then draw two cards.

## Idle Thoughts
{3}{U} — Enchantment — uncommon
{2}: Draw a card if you have no cards in hand.

## Rooftop Percher
{5} — Creature — Shapeshifter — 3/3 — common
Changeling (This card is every creature type.)
Flying
When this creature enters, exile up to two target cards from graveyards. You gain 3 life.

## Cosmotronic Wave
{3}{R} — Sorcery — common
Cosmotronic Wave deals 1 damage to each creature your opponents control. Creatures your opponents control can't block this turn.

## Rishkar's Expertise
{4}{G}{G} — Sorcery — rare
Draw cards equal to the greatest power among creatures you control.
You may cast a spell with mana value 5 or less from your hand without paying its mana cost.

## Carrion Call
{3}{G} — Instant — uncommon
Create two 1/1 green Phyrexian Insect creature tokens with infect. (They deal damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)

## Screaming Phantom
{2}{B} — Creature — Spirit — 2/2 — common
Flying
Whenever this creature attacks, mill a card. (Put the top card of your library into your graveyard.)

## Augur of Skulls
{1}{B} — Creature — Skeleton Wizard — 1/1 — common
{1}{B}: Regenerate this creature.
Sacrifice this creature: Target player discards two cards. Activate only during your upkeep.

## Lily Bowen, Raging Grandma
{3}{G} — Legendary Creature — Mutant Warrior — 0/0 — rare
Vigilance
Lily Bowen enters with two +1/+1 counters on it.
At the beginning of your upkeep, double the number of +1/+1 counters on Lily Bowen if its power is 16 or less. Otherwise, remove all but one +1/+1 counter from it, then you gain 1 life for each +1/+1 counter removed this way.

## Martyr for the Cause
{1}{W} — Creature — Human Soldier — 2/2 — common
When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Eladamri, Korvecdal
{1}{G}{G} — Legendary Creature — Elf Warrior — 3/3 — mythic
You may look at the top card of your library any time.
You may cast creature spells from the top of your library.
{G}, {T}, Tap two untapped creatures you control: Reveal a card from your hand or the top card of your library. If you reveal a creature card this way, put it onto the battlefield. Activate only during your turn.

## Throat Slitter
{4}{B} — Creature — Rat Ninja — 2/2 — uncommon
Ninjutsu {2}{B} ({2}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever this creature deals combat damage to a player, destroy target nonblack creature that player controls.

## Rock Jockey
{2}{R} — Creature — Goblin — 3/3 — common
You can't cast Rock Jockey if you've played a land this turn.
You can't play lands if this creature was cast this turn.

## Earth Surge
{3}{G} — Enchantment — rare
Each land gets +2/+2 as long as it's a creature.

## Celestial Unicorn
{2}{W} — Creature — Unicorn — 3/2 — common
Whenever you gain life, put a +1/+1 counter on this creature.

## Mischievous Chimera
{U}{R} — Enchantment Creature — Chimera — 2/2 — uncommon
Flying
Whenever you cast your first spell during each opponent's turn, this creature deals 1 damage to each opponent. Scry 1.

## Haldan, Avid Arcanist
{2}{U} — Legendary Creature — Human Wizard — 1/4 — mythic
Partner with Pako, Arcane Retriever (When this creature enters, target player may put Pako into their hand from their library, then shuffle.)
You may play lands and cast noncreature spells from among cards you exiled that have fetch counters on them, and you may spend mana as though it were mana of any color to cast those spells.

## Sosuke, Son of Seshiro
{2}{G}{G} — Legendary Creature — Snake Warrior — 3/4 — uncommon
Other Snake creatures you control get +1/+0.
Whenever a Warrior you control deals combat damage to a creature, destroy that creature at end of combat.

## Darkslick Drake
{2}{U}{U} — Creature — Phyrexian Drake — 2/4 — uncommon
Flying
When this creature dies, draw a card.

## Bedrock Tortoise
{3}{G} — Creature — Turtle — 0/6 — rare
During your turn, creatures you control have hexproof.
Each creature you control with toughness greater than its power assigns combat damage equal to its toughness rather than its power.

## Bushmeat Poacher
{3}{B} — Creature — Human Soldier — 2/4 — common
{1}, {T}, Sacrifice another creature: You gain life equal to the sacrificed creature's toughness. Draw a card.

## Thresher Lizard
{2}{R} — Creature — Lizard — 3/2 — common
This creature gets +1/+2 as long as you have one or fewer cards in hand.

## H.E.R.B.I.E. Scout Unit
{4} — Artifact Creature — Robot Scout — 2/1 — common
Flying
When this creature enters, draw a card, then you may put a land card from your hand onto the battlefield tapped.

## Diminishing Returns
{2}{U}{U} — Sorcery — rare
Each player shuffles their hand and graveyard into their library. You exile the top ten cards of your library. Then each player draws up to seven cards.

## Upwelling
{3}{G} — Enchantment — rare
Players don't lose unspent mana as steps and phases end.

## Vein Ripper
{3}{B}{B}{B} — Creature — Vampire Assassin — 6/5 — mythic
Flying
Ward—Sacrifice a creature.
Whenever a creature dies, target opponent loses 2 life and you gain 2 life.

## Congregation Gryff
{1}{G}{W} — Creature — Hippogriff Mount — 1/4 — uncommon
Flying, lifelink
Whenever this creature attacks while saddled, it gets +X/+X until end of turn, where X is the number of Mounts you control.
Saddle 3 (Tap any number of other creatures you control with total power 3 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Koth, the Geomancer
{2}{R} — Legendary Creature — Human Warrior — 3/2 — uncommon
Reach
Landfall — Whenever a land you control enters, Koth deals 1 damage to each opponent. If that land is a Mountain, add {R}.

## Skullclamp
{1} — Artifact — Equipment — rare
Equipped creature gets +1/-1.
Whenever equipped creature dies, draw two cards.
Equip {1}

## Cabal Initiate
{1}{B} — Creature — Human Warlock — 2/1 — common
Discard a card: This creature gains lifelink until end of turn.
Threshold — This creature gets +1/+2 as long as there are seven or more cards in your graveyard.

## Aven Redeemer
{3}{W} — Creature — Bird Cleric — 2/2 — common
Flying
{T}: Prevent the next 2 damage that would be dealt to any target this turn.

## Aethershield Artificer
{3}{W} — Creature — Dwarf Artificer — 3/3 — uncommon
At the beginning of combat on your turn, target artifact creature you control gets +2/+2 and gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Spikeshot Elder
{R} — Creature — Goblin Shaman — 1/1 — rare
{1}{R}{R}: This creature deals damage equal to its power to any target.

## Huang Zhong, Shu General
{2}{W}{W} — Legendary Creature — Human Soldier — 2/3 — rare
Huang Zhong can't be blocked by more than one creature.

## Scour from Existence
{7} — Instant — common
Exile target permanent.

## Sigil of the New Dawn
{3}{W} — Enchantment — uncommon
Whenever a creature is put into your graveyard from the battlefield, you may pay {1}{W}. If you do, return that card to your hand.

## Martial Law
{2}{W}{W} — Enchantment — rare
At the beginning of your upkeep, detain target creature an opponent controls. (Until your next turn, that creature can't attack or block and its activated abilities can't be activated.)

## Turntimber Ascetic
{4}{G} — Creature — Giant Cleric — 5/4 — common
When this creature enters, you gain 3 life.

## Orochi Leafcaller
{G} — Creature — Snake Shaman — 1/1 — common
{G}: Add one mana of any color.

## Peace and Quiet
{1}{W} — Instant — uncommon
Destroy two target enchantments.

## Leyline Phantom
{4}{U} — Creature — Illusion — 5/5 — common
When this creature deals combat damage, return it to its owner's hand. (Return it only if it survived combat.)

## Questing Phelddagrif
{1}{G}{W}{U} — Creature — Phelddagrif — 4/4 — rare
{G}: This creature gets +1/+1 until end of turn. Target opponent creates a 1/1 green Hippo creature token.
{W}: This creature gains protection from black and from red until end of turn. Target opponent gains 2 life.
{U}: This creature gains flying until end of turn. Target opponent may draw a card.

## Honden of Cleansing Fire
{3}{W} — Legendary Enchantment — Shrine — uncommon
At the beginning of your upkeep, you gain 2 life for each Shrine you control.

## Barbarian Ring
(no cost) — Land — uncommon
{T}: Add {R}. This land deals 1 damage to you.
Threshold — {R}, {T}, Sacrifice this land: It deals 2 damage to any target. Activate only if there are seven or more cards in your graveyard.

## Ochre Jelly
{X}{G} — Creature — Ooze — 0/0 — rare
Trample
This creature enters with X +1/+1 counters on it.
Split — When this creature dies, if it had two or more +1/+1 counters on it, create a token that's a copy of it at the beginning of the next end step. The token enters with half that many +1/+1 counters on it, rounded down.

## Severed Strands
{1}{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature.
You gain life equal to the sacrificed creature's toughness. Destroy target creature an opponent controls.

## Nightmare
{5}{B} — Creature — Nightmare Horse — */* — rare
Flying (This creature can't be blocked except by creatures with flying or reach.)
Nightmare's power and toughness are each equal to the number of Swamps you control.

## Beamtown Beatstick
{R} — Artifact — Equipment — common
Equipped creature gets +1/+0 and has menace. (It can't be blocked except by two or more creatures.)
Whenever equipped creature deals combat damage to a player or battle, create a Treasure token.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Dokuchi Silencer
{1}{B} — Creature — Human Ninja — 2/1 — uncommon
Ninjutsu {1}{B} ({1}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever this creature deals combat damage to a player, you may discard a creature card. When you do, destroy target creature or planeswalker that player controls.

## Novice Dissector
{3}{B} — Creature — Troll Warlock — 3/3 — common
{1}, Sacrifice another creature: Put a +1/+1 counter on target creature. Activate only as a sorcery.

## Morgue Theft
{1}{B} — Sorcery — common
Return target creature card from your graveyard to your hand.
Flashback {4}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Lullmage Mentor
{1}{U}{U} — Creature — Merfolk Wizard — 2/2 — rare
Whenever a spell or ability you control counters a spell, you may create a 1/1 blue Merfolk creature token.
Tap seven untapped Merfolk you control: Counter target spell.

## Dakmor Lancer
{4}{B}{B} — Creature — Human Knight — 3/3 — uncommon
When this creature enters, destroy target nonblack creature.

## Ratonhnhaké꞉ton
{W}{U}{B} — Legendary Creature — Human Assassin — 3/3 — rare
As long as Ratonhnhaké꞉ton hasn't dealt damage yet, it has hexproof and can't be blocked.
Whenever Ratonhnhaké꞉ton deals combat damage to a player, create a 1/1 black Assassin creature token with menace. When you do, return target Equipment card from your graveyard to the battlefield, then attach it to that token.

## War-Wing Siren
{2}{U} — Creature — Siren Soldier — 1/3 — common
Flying
Heroic — Whenever you cast a spell that targets this creature, put a +1/+1 counter on this creature.

## Multani, Maro-Sorcerer
{4}{G}{G} — Legendary Creature — Elemental Sorcerer — */* — rare
Shroud (This creature can't be the target of spells or abilities.)
Multani's power and toughness are each equal to the total number of cards in all players' hands.

## Deceiver Exarch
{2}{U} — Creature — Phyrexian Cleric — 1/4 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
When this creature enters, choose one —
• Untap target permanent you control.
• Tap target permanent an opponent controls.
