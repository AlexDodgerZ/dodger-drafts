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

## Charnelhoard Wurm
{4}{B}{R}{G} — Creature — Wurm — 6/6 — rare
Trample
Whenever this creature deals damage to an opponent, you may return target card from your graveyard to your hand.

## Otherworldly Gaze
{U} — Instant — common
Surveil 3. (Look at the top three cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
Flashback {1}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## The Dalek Emperor
{5}{B}{R} — Legendary Artifact Creature — Dalek — 6/6 — rare
Affinity for Daleks (This spell costs {1} less to cast for each Dalek you control.)
Other Daleks you control have haste.
At the beginning of combat on your turn, each opponent faces a villainous choice — That player sacrifices a creature of their choice, or you create a 3/3 black Dalek artifact creature token with menace.

## Paragon of New Dawns
{3}{W} — Creature — Human Soldier — 2/2 — uncommon
Other white creatures you control get +1/+1.
{W}, {T}: Another target white creature you control gains vigilance until end of turn. (Attacking doesn't cause it to tap.)

## Gift of Paradise
{2}{G} — Enchantment — Aura — common
Enchant land
When this Aura enters, you gain 3 life.
Enchanted land has "{T}: Add two mana of any one color."

## Felothar the Steadfast
{1}{W}{B}{G} — Legendary Creature — Human Warrior — 0/5 — mythic
Each creature you control assigns combat damage equal to its toughness rather than its power.
Creatures you control can attack as though they didn't have defender.
{3}, {T}, Sacrifice another creature: Draw cards equal to the sacrificed creature's toughness, then discard cards equal to its power.

## Sinister Strength
{1}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +3/+1 and is black.

## Arden Angel
{4}{W}{W} — Creature — Angel — 4/4 — rare
Flying
At the beginning of your upkeep, if Arden Angel is in your graveyard, roll a four-sided die. If the result is 1, return Arden Angel from your graveyard to the battlefield.

## Cognivore
{6}{U}{U} — Creature — Lhurgoyf — */* — rare
Flying
Cognivore's power and toughness are each equal to the number of instant cards in all graveyards.

## Guardian Seraph
{2}{W}{W} — Creature — Angel — 3/4 — rare
Flying
If a source an opponent controls would deal damage to you, prevent 1 of that damage.

## Havenwood Battleground
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {G}.
{T}, Sacrifice this land: Add {G}{G}.

## Halo Hunter
{2}{B}{B}{B} — Creature — Demon — 6/3 — rare
Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
When this creature enters, destroy target Angel.

## Skywinder Drake
{2}{U} — Creature — Drake — 3/1 — common
Flying
This creature can block only creatures with flying.

## Spiders-Man, Heroic Horde
{1}{G} — Legendary Creature — Spider Hero — 2/3 — uncommon
Web-slinging {4}{G}{G} (You may cast this spell for {4}{G}{G} if you also return a tapped creature you control to its owner's hand.)
When Spiders-Man enters, if they were cast using web-slinging, you gain 3 life and create two 2/1 green Spider creature tokens with reach.

## Cenn's Tactician
{W} — Creature — Kithkin Soldier — 1/1 — uncommon
{W}, {T}: Put a +1/+1 counter on target Soldier creature.
Each creature you control with a +1/+1 counter on it can block an additional creature each combat.

## Congregate
{3}{W} — Instant — uncommon
Target player gains 2 life for each creature on the battlefield.

## Saruman of Many Colors
{3}{W}{U}{B} — Legendary Creature — Avatar Wizard — 5/4 — mythic
Ward—Discard an enchantment, instant, or sorcery card.
Whenever you cast your second spell each turn, each opponent mills two cards. When one or more cards are milled this way, exile target enchantment, instant, or sorcery card with equal or lesser mana value than that spell from an opponent's graveyard. Copy the exiled card. You may cast the copy without paying its mana cost.

## Auriok Edgewright
{W}{W} — Creature — Human Soldier — 2/2 — uncommon
Metalcraft — This creature has double strike as long as you control three or more artifacts.

## Hellhole Flailer
{1}{B}{R} — Creature — Ogre Warrior — 3/2 — uncommon
Unleash (You may have this creature enter with a +1/+1 counter on it. It can't block as long as it has a +1/+1 counter on it.)
{2}{B}{R}, Sacrifice this creature: It deals damage equal to its power to target player or planeswalker.

## Shield of the Avatar
{1} — Artifact — Equipment — rare
If a source would deal damage to equipped creature, prevent X of that damage, where X is the number of creatures you control.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Nantuko Husk
{2}{B} — Creature — Zombie Insect — 2/2 — common
Sacrifice a creature: This creature gets +2/+2 until end of turn.

## Mica, Reader of Ruins
{3}{R} — Legendary Creature — Human Artificer — 4/4 — uncommon
Ward—Pay 3 life. (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays 3 life.)
Whenever you cast an instant or sorcery spell, you may sacrifice an artifact. If you do, copy that spell and you may choose new targets for the copy.

## Meandered Towershell
{G} — Enchantment — Aura — rare
Enchant creature
Enchanted creature has islandwalk and "Whenever this creature attacks, exile it and Meandered Towershell. Return it to the battlefield under your control tapped and attacking at the beginning of the declare attackers step on your next turn, then return Meandered Towershell to the battlefield under its owner's control attached to that creature."

## Ubul Sar Gatekeepers
{3}{B} — Creature — Zombie Soldier — 2/4 — common
When this creature enters, if you control two or more Gates, target creature an opponent controls gets -2/-2 until end of turn.

## West Wind Avatar
{5}{G}{G} — Creature — Cat Spirit Avatar — 7/7 — uncommon
Trample
Whenever this creature enters or attacks, you may sacrifice a token or a land. If you do, you gain 3 life.
Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, draw a card.

## Ultimecia, Temporal Threat
{4}{U}{U} — Legendary Creature — Human Warlock — 4/4 — rare
When Ultimecia enters, tap all creatures your opponents control.
Whenever a creature you control deals combat damage to a player, draw a card.

## Peace of Mind
{1}{W} — Enchantment — uncommon
{W}, Discard a card: You gain 3 life.

## Tales of Master Seshiro // Seshiro's Living Legacy
{4}{G} — Enchantment — Saga // Enchantment Creature — Snake Warrior — common
(As this Saga enters and after your draw step, add a lore counter.)
I, II — Put a +1/+1 counter on target creature or Vehicle you control. It gains vigilance until end of turn.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Vigilance, haste

## Galvanic Giant // Storm Reading
{3}{U} // {5}{U}{U} — Creature — Giant Wizard // Instant — Adventure — 3/3 — uncommon
Whenever you cast a spell with mana value 5 or greater, tap target creature an opponent controls and put a stun counter on it. // Draw four cards, then discard two cards. (Then exile this card. You may cast the creature later from exile.)

## Borborygmos and Fblthp
{2}{G}{U}{R} — Legendary Creature — Cyclops Homunculus — 6/5 — mythic
Whenever Borborygmos and Fblthp enters or attacks, draw a card, then you may discard any number of land cards. When you discard one or more cards this way, Borborygmos and Fblthp deals twice that much damage to target creature.
{1}{U}: Put Borborygmos and Fblthp into its owner's library third from the top.

## Wickerfolk Indomitable
{3}{B} — Artifact Creature — Scarecrow — 4/3 — uncommon
You may cast this card from your graveyard by paying 2 life and sacrificing an artifact or creature in addition to paying its other costs.

## Navigator's Ruin
{2}{U} — Enchantment — uncommon
Raid — At the beginning of your end step, if you attacked this turn, target opponent mills four cards.

## Vesper Ghoul
{2}{B} — Creature — Zombie Druid — 1/1 — common
{T}, Pay 1 life: Add one mana of any color.

## Blustersquall
{U} — Instant — uncommon
Tap target creature you don't control.
Overload {3}{U} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Thieving Otter
{2}{U} — Creature — Otter — 2/2 — common
Whenever this creature deals damage to an opponent, draw a card.

## The Holodeck
{7} — Legendary Artifact — rare
Once during each of your turns, you may play a permanent card you own from outside the game or from your graveyard.

## Chorus of Might
{3}{G} — Instant — common
Until end of turn, target creature gets +1/+1 for each creature you control and gains trample.

## Invasion of Kylem // Valor's Reach Tag Team
{2}{R}{W} — Battle — Siege // Sorcery — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, up to two target creatures each get +2/+0 and gain vigilance and haste until end of turn. // Create two 3/2 red and white Warrior creature tokens with "Whenever this token and at least one other creature token attack, put a +1/+1 counter on this token."

## Soramaro, First to Dream
{4}{U}{U} — Legendary Creature — Spirit — */* — rare
Flying
Soramaro's power and toughness are each equal to the number of cards in your hand.
{4}, Return a land you control to its owner's hand: Draw a card.

## Grief Tyrant
{5}{B/R} — Creature — Horror — 8/8 — uncommon
This creature enters with four -1/-1 counters on it.
When this creature dies, put a -1/-1 counter on target creature for each -1/-1 counter on this creature.

## Iron Lance
{2} — Artifact — uncommon
{3}, {T}: Target creature gains first strike until end of turn.

## Nephilim Epochal
{U/R}{R/G}{G/W}{W/B} — Legendary Creature — Elder Nephilim — 4/4 — rare
When Nephilim Epochal enters, search your library for a Nephilim card, reveal it, put it into your hand, then shuffle.
Nephilim you control get +1/+1 for each other Nephilim you control and can't be blocked by monocolored creatures.

## Aerie Auxiliary
{3}{W} — Creature — Bird Soldier — 3/3 — common
Flying
When this creature enters, support 2. (Put a +1/+1 counter on each of up to two other target creatures.)

## Vat Emergence
{4}{B} — Sorcery — uncommon
Put target creature card from a graveyard onto the battlefield under your control. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Scythe of the Wretched
{2} — Artifact — Equipment — rare
Equipped creature gets +2/+2.
Whenever a creature dealt damage by equipped creature this turn dies, return that card to the battlefield under your control. Attach this Equipment to that creature.
Equip {4}

## Cacophodon
{3}{G} — Creature — Dinosaur — 2/5 — uncommon
Enrage — Whenever this creature is dealt damage, untap target permanent.

## Blossombind
{1}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature can't become untapped and can't have counters put on it.

## Deathbloom Gardener
{2}{G} — Creature — Elf Druid — 1/1 — common
Deathtouch
{T}: Add one mana of any color.

## Dreadful as the Storm
{2}{U} — Instant — common
Target creature has base power and toughness 5/5 until end of turn. The Ring tempts you.

## Castigate
{W}{B} — Sorcery — common
Target opponent reveals their hand. You choose a nonland card from it and exile that card.

## The Stone Brain
{2} — Legendary Artifact — rare
{2}, {T}, Exile The Stone Brain: Choose a card name. Search target opponent's graveyard, hand, and library for up to four cards with that name and exile them. That player shuffles, then draws a card for each card exiled from their hand this way. Activate only as a sorcery.

## Brass Infiniscope
{4} — Artifact — rare
{T}: Add {C}{C}. When you next cast a spell with {X} in its mana cost this turn, you draw a card and gain half X life, rounded down.

## Voracious Dragon
{3}{R}{R} — Creature — Dragon — 4/4 — rare
Flying
Devour 1 (As this creature enters, you may sacrifice any number of creatures. It enters with that many +1/+1 counters on it.)
When this creature enters, it deals damage to any target equal to twice the number of Goblins it devoured.

## Teferi's Response
{1}{U} — Instant — rare
Counter target spell or ability an opponent controls that targets a land you control. If a permanent's ability is countered this way, destroy that permanent.
Draw two cards.

## Timely Reinforcements
{2}{W} — Sorcery — uncommon
If you have less life than an opponent, you gain 6 life. If you control fewer creatures than an opponent, create three 1/1 white Soldier creature tokens.

## Gavony Dawnguard
{1}{W}{W} — Creature — Human Soldier — 3/3 — uncommon
Ward {1}
If it's neither day nor night, it becomes day as this creature enters.
Whenever day becomes night or night becomes day, look at the top four cards of your library. You may reveal a creature card with mana value 3 or less from among them and put it into your hand. Put the rest on the bottom of your library in any order.

## Orphans of the Wheat
{1}{W} — Creature — Human — 2/1 — uncommon
Whenever this creature attacks, tap any number of untapped creatures you control. This creature gets +1/+1 until end of turn for each creature tapped this way.

## Jhoira's Toolbox
{2} — Artifact Creature — Insect — 1/1 — uncommon
{2}: Regenerate target artifact creature.

## Midnight Clock
{2}{U} — Artifact — rare
{T}: Add {U}.
{2}{U}: Put an hour counter on this artifact.
At the beginning of each upkeep, put an hour counter on this artifact.
When the twelfth hour counter is put on this artifact, shuffle your hand and graveyard into your library, then draw seven cards. Exile this artifact.

## Daring Leap
{1}{W}{U} — Instant — common
Target creature gets +1/+1 and gains flying and first strike until end of turn.

## Diffusion Sliver
{1}{U} — Creature — Sliver — 1/1 — uncommon
Whenever a Sliver creature you control becomes the target of a spell or ability an opponent controls, counter that spell or ability unless its controller pays {2}.

## Capashen Knight
{1}{W} — Creature — Human Knight — 1/1 — common
First strike (This creature deals combat damage before creatures without first strike.)
{1}{W}: This creature gets +1/+0 until end of turn.

## The Darkness Crystal
{2}{B}{B} — Legendary Artifact — rare
Black spells you cast cost {1} less to cast.
If a nontoken creature an opponent controls would die, instead exile it and you gain 2 life.
{4}{B}{B}, {T}: Put target creature card exiled with The Darkness Crystal onto the battlefield tapped under your control with two additional +1/+1 counters on it.

## Fleeting Effigy
{R} — Creature — Elemental — 2/2 — uncommon
Haste
At the beginning of your end step, return this creature to its owner's hand. (Return it only if it's on the battlefield.)
{2}{R}: This creature gets +2/+0 until end of turn.

## Steelfin Whale
{5}{U} — Creature — Whale — 3/4 — common
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
Whenever an artifact you control enters, untap this creature.

## The Foretold Soldier
{2}{G}{G} — Creature — Alien Zombie Soldier — 6/6 — rare
This creature must be blocked if able.
This creature can't be blocked by more than one creature.
Whenever this creature deals damage, exile it face down. It becomes foretold.
Foretell {1}{G} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Rishadan Pawnshop
{2} — Artifact — rare
{2}, {T}: Shuffle target nontoken permanent you control into its owner's library.

## Response // Resurgence
{R/W}{R/W} // {3}{R}{W} — Instant // Sorcery — rare
Response deals 5 damage to target attacking or blocking creature. // Creatures you control gain first strike and vigilance until end of turn. After this main phase, there is an additional combat phase followed by an additional main phase.

## Oathsworn Giant
{4}{W}{W} — Creature — Giant Soldier — 3/4 — uncommon
Vigilance
Other creatures you control get +0/+2 and have vigilance.

## Nissa's Expedition
{4}{G} — Sorcery — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.

## Thran Vigil
{1}{B} — Enchantment — uncommon
Whenever one or more artifact and/or creature cards leave your graveyard during your turn, put a +1/+1 counter on target creature you control.

## Street Savvy
{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +0/+2 and can block creatures with landwalk abilities as though they didn't have those abilities.

## Ballynock Trapper
{3}{W} — Creature — Kithkin Soldier — 2/2 — common
{T}: Tap target creature.
Whenever you cast a white spell, you may untap this creature.

## The Unspeakable
{6}{U}{U}{U} — Legendary Creature — Spirit — 6/7 — rare
Flying, trample
Whenever The Unspeakable deals combat damage to a player, you may return target Arcane card from your graveyard to your hand.

## Dread Warlock
{1}{B}{B} — Creature — Human Wizard Warlock — 2/2 — common
This creature can't be blocked except by black creatures.

## Unstable Hulk
{1}{R}{R} — Creature — Goblin Mutant — 2/2 — rare
Morph {3}{R}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, it gets +6/+6 and gains trample until end of turn. You skip your next turn.

## Desperate Bloodseeker
{1}{B} — Creature — Vampire — 2/2 — common
Lifelink
When this creature enters, target player mills two cards. (They put the top two cards of their library into their graveyard.)

## Nim Grotesque
{6}{B} — Creature — Zombie — 3/6 — uncommon
This creature gets +1/+0 for each artifact you control.

## Sinister Starfish
{1}{B} — Creature — Starfish — 0/3 — common
{T}: Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Lu Su, Wu Advisor
{3}{U}{U} — Legendary Creature — Human Advisor — 1/2 — rare
{T}: Draw a card. Activate only during your turn, before attackers are declared.

## Zealous Inquisitor
{2}{W} — Creature — Human Cleric — 2/2 — uncommon
{1}{W}: The next 1 damage that would be dealt to this creature this turn is dealt to target creature instead.

## Blood-Chin Fanatic
{1}{B}{B} — Creature — Orc Warrior — 3/3 — rare
{1}{B}, Sacrifice another Warrior creature: Target player loses X life and you gain X life, where X is the sacrificed creature's power.

## Yahenni, Undying Partisan
{2}{B} — Legendary Creature — Aetherborn Vampire — 2/2 — rare
Haste
Whenever a creature an opponent controls dies, put a +1/+1 counter on Yahenni.
Sacrifice another creature: Yahenni gains indestructible until end of turn.

## Weight of Conscience
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack.
Tap two untapped creatures you control that share a creature type: Exile enchanted creature.

## Butcher of the Horde
{1}{R}{W}{B} — Creature — Demon — 5/4 — rare
Flying
Sacrifice another creature: This creature gains your choice of vigilance, lifelink, or haste until end of turn.

## Tragic Lesson
{2}{U} — Instant — common
Draw two cards. Then discard a card unless you return a land you control to its owner's hand.

## Lancers en-Kor
{3}{W}{W} — Creature — Kor Soldier — 3/3 — uncommon
Trample
{0}: The next 1 damage that would be dealt to this creature this turn is dealt to target creature you control instead.

## Bagel and Schmear
{1} — Artifact — Food — common
Share — {W}, {T}, Sacrifice this artifact: Put a +1/+1 counter on up to one target creature. Draw a card. Activate only as a sorcery.
Nosh — {2}, {T}, Sacrifice this artifact: You gain 3 life and draw a card.

## Costly Plunder
{1}{B} — Instant — common
As an additional cost to cast this spell, sacrifice an artifact or creature.
Draw two cards.

## Sphinx Sovereign
{4}{W}{U}{U}{B} — Artifact Creature — Sphinx — 6/6 — mythic
Flying
At the beginning of your end step, you gain 3 life if this creature is untapped. Otherwise, each opponent loses 3 life.

## Armored Kincaller
{2}{G} — Creature — Dinosaur — 3/3 — common
When this creature enters, you may reveal a Dinosaur card from your hand. If you do or if you control another Dinosaur, you gain 3 life.

## Shardmage's Rescue
{W} — Enchantment — Aura — uncommon
Flash
Enchant creature you control
As long as this Aura entered this turn, enchanted creature has hexproof.
Enchanted creature gets +1/+1.

## Seven of Nine, Tertiary Adjunct
{2}{U} — Legendary Artifact Creature — Borg — 1/4 — rare
That Is Irrelevant — {T}: Draw a card, then discard a card. When you discard a nonland card this way, put two charge counters on up to one target artifact.

## Gadget Technician
{2}{U}{R} — Creature — Goblin Artificer — 3/2 — common
When this creature enters or is turned face up, create a 1/1 colorless Thopter artifact creature token with flying.
Disguise {U/R}{U/R} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

## Psionic Ritual
{4}{U}{U} — Sorcery — rare
Replicate—Tap an untapped Horror you control. (When you cast this spell, copy it for each time you paid its replicate cost. You may choose new targets for the copies.)
Exile target instant or sorcery card from a graveyard and copy it. You may cast the copy without paying its mana cost.
Exile Psionic Ritual.

## Eclipsed Flamekin
{1}{U/R}{U/R} — Creature — Elemental Scout — 1/4 — uncommon
When this creature enters, look at the top four cards of your library. You may reveal an Elemental, Island, or Mountain card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Agent Venom
{2}{B} — Legendary Creature — Symbiote Soldier Hero — 2/3 — rare
Flash
Menace
Whenever another nontoken creature you control dies, you draw a card and lose 1 life.

## Wind Sail
{1}{U} — Sorcery — uncommon
One or two target creatures gain flying until end of turn.

## Bountiful Landscape
(no cost) — Land — common
{T}: Add {C}.
{T}, Sacrifice this land: Search your library for a basic Forest, Island, or Mountain card, put it onto the battlefield tapped, then shuffle.
Cycling {G}{U}{R} ({G}{U}{R}, Discard this card: Draw a card.)

## Leyline Immersion
{3}{G} — Enchantment — Aura — rare
Enchant legendary creature
Enchanted creature has ward {2} and "{T}: Add five mana in any combination of colors. Spend this mana only to cast spells."

## Wingspan Mentor
{2}{U} — Creature — Human Wizard — 1/3 — uncommon
When this creature enters, put a flying counter on target non-Human creature you control.
{2}{U}, {T}: Put a +1/+1 counter on each creature you control with flying.

## Sylvan Brushstrider
{2}{G} — Creature — Beast — 3/2 — common
When this creature enters, you gain 2 life.

## Giant's Boulder
{1} — Artifact — common
When this artifact enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
{1}, {T}: Add one mana of any color.
{7}, {T}, Sacrifice this artifact: Destroy target permanent.

## Obscura Interceptor
{1}{W}{U}{B} — Creature — Octopus Wizard — 3/1 — rare
Flash
Lifelink
When this creature enters, it connives. When it connives this way, return up to one target spell to its owner's hand. (To have a creature connive, draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

## Mercurial Geists
{2}{U}{R} — Creature — Spirit — 1/3 — uncommon
Flying
Whenever you cast an instant or sorcery spell, this creature gets +3/+0 until end of turn.

## Endless Swarm
{5}{G}{G}{G} — Sorcery — rare
Create a 1/1 green Snake creature token for each card in your hand.
Epic (For the rest of the game, you can't cast spells. At the beginning of each of your upkeeps, copy this spell except for its epic ability.)

## Phyrexian Gremlins
{2}{B} — Creature — Phyrexian Gremlin — 1/1 — common
You may choose not to untap this creature during your untap step.
{T}: Tap target artifact. It doesn't untap during its controller's untap step for as long as this creature remains tapped.

## Claws of Gix
{0} — Artifact — special
{1}, Sacrifice a permanent: You gain 1 life.

## Legolas, Master Archer
{1}{G}{G} — Legendary Creature — Elf Archer — 1/4 — rare
Reach
Whenever you cast a spell that targets Legolas, put a +1/+1 counter on Legolas.
Whenever you cast a spell that targets a creature you don't control, Legolas deals damage equal to its power to up to one target creature.

## Illuminate History
{2}{R}{R} — Sorcery — Lesson — rare
Discard any number of cards, then draw that many cards. Then if there are seven or more cards in your graveyard, create a 3/2 red and white Spirit creature token.

## Charmed Griffin
{3}{W} — Creature — Griffin — 3/3 — uncommon
Flying
When this creature enters, each other player may put an artifact or enchantment card onto the battlefield from their hand.

## Teeterpeak Ambusher
{1}{R} — Creature — Goblin Warrior — 1/3 — common
{2}{R}: This creature gets +2/+0 until end of turn.

## Galadriel, Gift-Giver
{3}{G}{G} — Legendary Creature — Elf Noble — 4/4 — rare
Whenever Galadriel enters or attacks, choose one —
• Put a +1/+1 counter on another target creature.
• Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
• Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Nylea, Keen-Eyed
{3}{G} — Legendary Enchantment Creature — God — 5/6 — mythic
Indestructible
As long as your devotion to green is less than five, Nylea isn't a creature.
Creature spells you cast cost {1} less to cast.
{2}{G}: Reveal the top card of your library. If it's a creature card, put it into your hand. Otherwise, you may put it into your graveyard.

## Vampire Interloper
{1}{B} — Creature — Vampire Scout — 2/1 — common
Flying
This creature can't block.

## Mishra, Artificer Prodigy
{1}{U}{B}{R} — Legendary Creature — Human Artificer — 4/4 — rare
Whenever you cast an artifact spell, you may search your graveyard, hand, and/or library for a card with the same name as that spell and put it onto the battlefield. If you search your library this way, shuffle.

## Tainted Pact
{1}{B} — Instant — rare
Exile the top card of your library. You may put that card into your hand unless it has the same name as another card exiled this way. Repeat this process until you put a card into your hand or you exile two cards with the same name, whichever comes first.

## Grovetender Druids
{2}{G}{W} — Creature — Elf Druid Ally — 3/3 — uncommon
Rally — Whenever this creature or another Ally you control enters, you may pay {1}. If you do, create a 1/1 green Plant creature token.

## Teneb, the Harvester
{3}{W}{B}{G} — Legendary Creature — Dragon — 6/6 — rare
Flying
Whenever Teneb deals combat damage to a player, you may pay {2}{B}. If you do, put target creature card from a graveyard onto the battlefield under your control.

## Dulcet Sirens
{2}{U} — Creature — Siren — 1/3 — rare
{U}, {T}: Target creature attacks target opponent this turn if able.
Morph {U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Garruk, Apex Predator
{5}{B}{G} — Legendary Planeswalker — Garruk — mythic
+1: Destroy another target planeswalker.
+1: Create a 3/3 black Beast creature token with deathtouch.
−3: Destroy target creature. You gain life equal to its toughness.
−8: Target opponent gets an emblem with "Whenever a creature attacks you, it gets +5/+5 and gains trample until end of turn."

## Cinderbones
{2}{B} — Creature — Elemental Skeleton — 1/1 — common
Wither (This deals damage to creatures in the form of -1/-1 counters.)
{1}{B}: Regenerate this creature.

## Teferi's Protege
{2}{U} — Creature — Human Wizard — 2/3 — common
{1}{U}, {T}: Draw a card, then discard a card.

## Memory Plunder
{U/B}{U/B}{U/B}{U/B} — Instant — rare
You may cast target instant or sorcery card from an opponent's graveyard without paying its mana cost.

## Matt Murdock, Justice Seeker
{1}{W} — Legendary Creature — Human Advisor Hero — 2/2 — rare
At the beginning of combat on your turn, you may pay {1}. When you do, put a +1/+1 counter on target creature you control.
Each creature you control with a counter on it has ward {1}. (Whenever it becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)

## Mistform Sliver
{1}{U} — Creature — Illusion Sliver — 1/1 — common
All Slivers have "{1}: This permanent becomes the creature type of your choice in addition to its other types until end of turn."

## Scalding Viper // Steam Clean
{1}{R} // {1}{U} — Creature — Elemental Snake // Sorcery — Adventure — 2/1 — rare
Whenever an opponent casts a spell with mana value 3 or less, this creature deals 1 damage to that player. // Return target nonland permanent to its owner's hand. (Then exile this card. You may cast the creature later from exile.)

## Candlegrove Witch
{1}{W} — Creature — Human Warlock — 2/2 — common
Coven — At the beginning of combat on your turn, if you control three or more creatures with different powers, this creature gains flying until end of turn.

## Iizuka the Ruthless
{3}{R}{R} — Legendary Creature — Human Samurai — 3/3 — rare
Bushido 2 (Whenever this creature blocks or becomes blocked, it gets +2/+2 until end of turn.)
{2}{R}, Sacrifice a Samurai: Samurai creatures you control gain double strike until end of turn.

## Kulrath Mystic
{2}{U} — Creature — Elemental Wizard — 2/4 — common
Whenever you cast a spell with mana value 4 or greater, this creature gets +2/+0 and gains vigilance until end of turn.

## Jester's Cap
{4} — Artifact — rare
{2}, {T}, Sacrifice this artifact: Search target player's library for three cards and exile them. Then that player shuffles.

## Rancorous Archaic
{5} — Creature — Avatar — 2/2 — common
Reach, trample
Converge — This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.

## Send in the Pest
{1}{B} — Sorcery — common
Each opponent discards a card. You create a 1/1 black and green Pest creature token with "Whenever this token attacks, you gain 1 life."

## Mindbreak Trap
{2}{U}{U} — Instant — Trap — mythic
If an opponent cast three or more spells this turn, you may pay {0} rather than pay this spell's mana cost.
Exile any number of target spells.

## Abyssal Gorestalker
{4}{B}{B} — Creature — Horror — 6/6 — uncommon
When this creature enters, each player sacrifices two creatures of their choice.

## Civic Wayfinder
{2}{G} — Creature — Elf Druid Warrior — 2/2 — common
When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

## Cheering Crowd
{1}{R/G} — Creature — Human Citizen — 2/2 — rare
At the beginning of each player's first main phase, that player may put a +1/+1 counter on this creature. If they do, they add {C} for each counter on it.

## Weigh Down
{B} — Sorcery — common
As an additional cost to cast this spell, exile a creature card from your graveyard.
Target creature gets -3/-3 until end of turn.

## Kill Shot
{2}{W} — Instant — common
Destroy target attacking creature.

## Extinguish the Light
{2}{B}{B} — Instant — common
Destroy target creature or planeswalker. If its mana value was 3 or less, you gain 3 life.

## Fading Hope
{U} — Instant — uncommon
Return target creature to its owner's hand. If its mana value was 3 or less, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Plated Geopede
{1}{R} — Creature — Insect — 1/1 — common
First strike
Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.

## Shed Weakness
{G} — Instant — common
Target creature gets +2/+2 until end of turn. You may remove a -1/-1 counter from it.

## Talion, the Kindly Lord
{2}{U}{B} — Legendary Creature — Faerie Noble — 3/4 — mythic
Flying
As Talion enters, choose a number between 1 and 10.
Whenever an opponent casts a spell with mana value, power, or toughness equal to the chosen number, that player loses 2 life and you draw a card.

## Fractal Summoning
{X}{G/U}{G/U} — Sorcery — Lesson — common
Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it.

## Triclopean Sight
{1}{W} — Enchantment — Aura — common
Flash
Enchant creature
When this Aura enters, untap enchanted creature.
Enchanted creature gets +1/+1 and has vigilance.

## Thunderscape Apprentice
{R} — Creature — Human Wizard — 1/1 — common
{B}, {T}: Target player loses 1 life.
{G}, {T}: Target creature gets +1/+1 until end of turn.

## Joyous Respite
{3}{G} — Sorcery — Arcane — common
You gain 1 life for each land you control.

## Jhoira's Timebug
{2} — Artifact Creature — Insect — 1/2 — common
{T}: Choose target permanent you control or suspended card you own. If that permanent or card has a time counter on it, you may remove a time counter from it or put another time counter on it.

## Selvala's Enforcer
{3}{G} — Creature — Elf Warrior — 2/2 — common
Parley — When this creature enters, each player reveals the top card of their library. For each nonland card revealed this way, put a +1/+1 counter on this creature. Then each player draws a card.

## Obsessive Pursuit
{1}{B} — Enchantment — rare
When this enchantment enters and at the beginning of your upkeep, you lose 1 life and create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Whenever you attack, put X +1/+1 counters on target attacking creature, where X is the number of permanents you've sacrificed this turn. If X is three or more, that creature gains lifelink until end of turn.

## Blood Baron of Vizkopa
{3}{W}{B} — Creature — Vampire — 4/4 — rare
Lifelink, protection from white and from black
As long as you have 30 or more life and an opponent has 10 or less life, this creature gets +6/+6 and has flying.

## Cenote Scout
{G} — Creature — Merfolk Scout — 1/1 — uncommon
When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Essence of the Wild
{3}{G}{G}{G} — Creature — Avatar — 6/6 — mythic
Creatures you control enter as a copy of this creature.

## Wild Pair
{4}{G}{G} — Enchantment — rare
Whenever a creature enters, if you cast it from your hand, you may search your library for a creature card with the same total power and toughness, put it onto the battlefield, then shuffle.

## Embalmer's Tools
{2} — Artifact — uncommon
Activated abilities of creature cards in your graveyard cost {1} less to activate.
Tap an untapped Zombie you control: Target player mills a card.

## Ramos, Dragon Engine
{6} — Legendary Artifact Creature — Dragon — 4/4 — mythic
Flying
Whenever you cast a spell, put a +1/+1 counter on Ramos for each of that spell's colors.
Remove five +1/+1 counters from Ramos: Add {W}{W}{U}{U}{B}{B}{R}{R}{G}{G}. Activate only once each turn.

## Encumbered Reejerey
{1}{W} — Creature — Merfolk Soldier — 5/4 — uncommon
This creature enters with three -1/-1 counters on it.
Whenever this creature becomes tapped while it has a -1/-1 counter on it, remove a -1/-1 counter from it.

## Efreet Flamepainter
{3}{R} — Creature — Efreet Shaman — 1/4 — rare
Double strike
Whenever this creature deals combat damage to a player, you may cast target instant or sorcery card from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

## Mindblaze
{5}{R} — Sorcery — rare
Choose a nonland card name and a number greater than 0. Target player reveals their library. If that library contains exactly the chosen number of cards with the chosen name, Mindblaze deals 8 damage to that player. Then that player shuffles.

## Aven Mimeomancer
{1}{W}{U} — Creature — Bird Wizard — 3/1 — rare
Flying
At the beginning of your upkeep, you may put a feather counter on target creature. If you do, that creature has base power and toughness 3/1 and has flying for as long as it has a feather counter on it.

## Gnarled Scarhide
{B} — Enchantment Creature — Minotaur — 2/1 — uncommon
Bestow {3}{B} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
This creature can't block.
Enchanted creature gets +2/+1 and can't block.

## Skullmead Cauldron
{4} — Artifact — uncommon
{T}: You gain 1 life.
{T}, Discard a card: You gain 3 life.

## Reckoner's Bargain
{1}{B} — Instant — common
As an additional cost to cast this spell, sacrifice an artifact or creature.
You gain life equal to the sacrificed permanent's mana value. Draw two cards.

## Become the Pilot
{3}{U}{U} — Enchantment — Aura — rare
Enchant noncommander creature
You control enchanted creature.
Enchanted creature gets +2/+2 and can't be blocked unless it's attacking its owner or a permanent its owner controls.

## Sharuum the Hegemon
{3}{W}{U}{B} — Legendary Artifact Creature — Sphinx — 5/5 — rare
Flying
When Sharuum enters, you may return target artifact card from your graveyard to the battlefield.

## Ritual of Restoration
{W} — Sorcery — common
Return target artifact card from your graveyard to your hand.

## Stock Up
{2}{U} — Sorcery — uncommon
Look at the top five cards of your library. Put two of them into your hand and the rest on the bottom of your library in any order.

## The Chase Is On
{2}{R} — Instant — common
Target creature gets +3/+0 and gains first strike until end of turn. Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Force Void
{2}{U} — Instant — uncommon
Counter target spell unless its controller pays {1}.
Draw a card at the beginning of the next turn's upkeep.

## God-Eternal Kefnet
{2}{U}{U} — Legendary Creature — Zombie God — 4/5 — mythic
Flying
You may reveal the first card you draw each turn as you draw it. Whenever you reveal an instant or sorcery card this way, copy that card and you may cast the copy. That copy costs {2} less to cast.
When God-Eternal Kefnet dies or is put into exile from the battlefield, you may put it into its owner's library third from the top.

## Tar Snare
{2}{B} — Instant — common
Target creature gets -3/-2 until end of turn.

## Nix
{U} — Instant — rare
Counter target spell if no mana was spent to cast it.

## Sakura-Tribe Springcaller
{3}{G} — Creature — Snake Shaman — 2/4 — common
At the beginning of your upkeep, add {G}. Until end of turn, you don't lose this mana as steps and phases end.

## Armada Wurm
{2}{G}{G}{W}{W} — Creature — Wurm — 5/5 — mythic
Trample
When this creature enters, create a 5/5 green Wurm creature token with trample.

## Terastodon
{6}{G}{G} — Creature — Elephant — 9/9 — rare
When this creature enters, you may destroy up to three target noncreature permanents. For each permanent put into a graveyard this way, its controller creates a 3/3 green Elephant creature token.

## Loch Mare
{1}{U} — Creature — Horse Serpent — 4/5 — mythic
This creature enters with three -1/-1 counters on it.
{1}{U}, Remove a counter from this creature: Draw a card.
{2}{U}, Remove two counters from this creature: Tap target creature. Put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Irenicus's Vile Duplication
{3}{U} — Sorcery — uncommon
Create a token that's a copy of target creature you control, except the token has flying and it isn't legendary.

## Dearly Departed
{4}{W}{W} — Creature — Spirit — 5/5 — rare
Flying
As long as this creature is in your graveyard, each Human creature you control enters with an additional +1/+1 counter on it.

## Arc Spitter
{1} — Artifact — Equipment — uncommon
Equipped creature has "{1}: This creature deals 1 damage to target creature that's blocking it."
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Surge of Strength
{R}{G} — Instant — uncommon
As an additional cost to cast this spell, discard a red or green card.
Target creature gains trample and gets +X/+0 until end of turn, where X is that creature's mana value.

## Wraith, Vicious Vigilante
{1}{W}{U} — Legendary Creature — Human Detective Hero — 1/1 — uncommon
Double strike
Fear Gas — Wraith can't be blocked.

## Anchor to Reality
{2}{U}{U} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice an artifact or creature.
Search your library for an Equipment or Vehicle card, put that card onto the battlefield, then shuffle. If it has mana value less than the sacrificed permanent's mana value, scry 2.

## Pteramander
{U} — Creature — Salamander Drake — 1/1 — uncommon
Flying
{7}{U}: Adapt 4. This ability costs {1} less to activate for each instant and sorcery card in your graveyard. (If this creature has no +1/+1 counters on it, put four +1/+1 counters on it.)

## Sakura-Tribe Scout
{G} — Creature — Snake Shaman Scout — 1/1 — common
{T}: You may put a land card from your hand onto the battlefield.

## Festerhide Boar
{3}{G} — Creature — Boar — 3/3 — common
Trample
Morbid — This creature enters with two +1/+1 counters on it if a creature died this turn.

## Ghost Ship
{2}{U}{U} — Creature — Spirit — 2/4 — common
Flying
{U}{U}{U}: Regenerate this creature.

## Withering Gaze
{2}{U} — Sorcery — uncommon
Target opponent reveals their hand. You draw a card for each Forest and green card in it.

## Mistform Wall
{2}{U} — Creature — Illusion Wall — 1/4 — common
This creature has defender as long as it's a Wall.
{1}: This creature becomes the creature type of your choice until end of turn.

## Boreal Outrider
{2}{G} — Snow Creature — Elf Warrior — 3/2 — uncommon
Whenever you cast a creature spell, if {S} of any of that spell's colors was spent to cast it, that creature enters with an additional +1/+1 counter on it. ({S} is mana from a snow source.)

## Infernal Plunge
{R} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature.
Add {R}{R}{R}.

## Captain America, Steve Rogers
{3}{W}{W} — Legendary Creature — Human Soldier Hero — 4/4 — rare
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
Whenever Captain America attacks, put a +1/+1 counter on another target creature you control. That creature gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Scalelord Reckoner
{3}{W}{W} — Creature — Dragon — 4/4 — rare
Flying
Whenever a Dragon you control becomes the target of a spell or ability an opponent controls, destroy target nonland permanent that player controls.

## Dawnhand Eulogist
{3}{B} — Creature — Elf Warlock — 3/3 — common
Menace (This creature can't be blocked except by two or more creatures.)
When this creature enters, mill three cards. Then if there is an Elf card in your graveyard, each opponent loses 2 life and you gain 2 life. (To mill three cards, put the top three cards of your library into your graveyard.)

## Cold-Blooded Crew
{4}{G}{G} — Creature — Gorn Warrior — 4/4 — common
When this creature enters, put two +1/+1 counters on target creature.
This creature can't be blocked by creatures with power 2 or less.
Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Farrelite Priest
{1}{W}{W} — Creature — Human Cleric — 1/3 — uncommon
{1}: Add {W}. If this ability has been activated four or more times this turn, sacrifice this creature at the beginning of the next end step.

## Expel
{2}{W} — Instant — common
Exile target tapped creature.

## The Last Ride
{B} — Legendary Artifact — Vehicle — 13/13 — mythic
The Last Ride gets -X/-X, where X is your life total.
{2}{B}, Pay 2 life: Draw a card.
Crew 2

## Obsidian Fireheart
{1}{R}{R}{R} — Creature — Elemental — 4/4 — mythic
{1}{R}{R}: Put a blaze counter on target land without a blaze counter on it. For as long as that land has a blaze counter on it, it has "At the beginning of your upkeep, this land deals 1 damage to you." (The land continues to burn after this creature has left the battlefield.)

## Lembas
{2} — Artifact — Food — common
When this artifact enters, scry 1, then draw a card.
{2}, {T}, Sacrifice this artifact: You gain 3 life.
When this artifact is put into a graveyard from the battlefield, its owner shuffles it into their library.

## Prism Array
{4}{U} — Enchantment — rare
Converge — This enchantment enters with a crystal counter on it for each color of mana spent to cast it.
Remove a crystal counter from this enchantment: Tap target creature.
{W}{U}{B}{R}{G}: Scry 3.

## Maverick Thopterist
{3}{U}{R} — Creature — Human Artificer — 2/2 — uncommon
Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
When this creature enters, create two 1/1 colorless Thopter artifact creature tokens with flying.

## Ogre Errant
{3}{R} — Creature — Ogre Knight — 3/4 — common
Whenever this creature attacks, another target attacking Knight gains menace until end of turn. (It can't be blocked except by two or more creatures.)

## Late to Dinner
{3}{W} — Sorcery — common
Return target creature card from your graveyard to the battlefield. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Phyrexian Triniform
{9} — Artifact Creature — Phyrexian Golem — 9/9 — mythic
When this creature dies, create three 3/3 colorless Phyrexian Golem artifact creature tokens.
Encore {12} ({12}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Espers to Magicite
{3}{B} — Instant — rare
Exile each opponent's graveyard. When you do, choose up to one target creature card exiled this way. Create a token that's a copy of that card, except it's an artifact and it loses all other card types.

## Herd Gnarr
{3}{G} — Creature — Beast — 2/2 — common
Whenever another creature you control enters, this creature gets +2/+2 until end of turn.

## Concordant Crossroads
{G} — World Enchantment — mythic
All creatures have haste.

## Faramir, Prince of Ithilien
{2}{W}{U} — Legendary Creature — Human Noble — 3/3 — rare
At the beginning of your end step, choose an opponent. At the beginning of that player's next end step, you draw a card if they didn't attack you that turn. Otherwise, create three 1/1 white Human Soldier creature tokens.

## Jace, Arcane Strategist
{4}{U}{U} — Legendary Planeswalker — Jace — mythic
Whenever you draw your second card each turn, put a +1/+1 counter on target creature you control.
+1: Draw a card.
−7: Creatures you control can't be blocked this turn.

## Magus of the Library
{G}{G} — Creature — Human Wizard — 1/1 — rare
{T}: Add {C}.
{T}: Draw a card. Activate only if you have exactly seven cards in hand.

## Grave Scrabbler
{3}{B} — Creature — Zombie — 2/2 — common
Madness {1}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)
When this creature enters, if its madness cost was paid, you may return target creature card from a graveyard to its owner's hand.

## Resounding Thunder
{2}{R} — Instant — common
Resounding Thunder deals 3 damage to any target.
Cycling {5}{B}{R}{G} ({5}{B}{R}{G}, Discard this card: Draw a card.)
When you cycle this card, it deals 6 damage to any target.

## Raptor Hatchling
{1}{R} — Creature — Dinosaur — 1/1 — uncommon
Enrage — Whenever this creature is dealt damage, create a 3/3 green Dinosaur creature token with trample.

## Hulk's Thunderclap
{1}{G} — Sorcery — uncommon
As an additional cost to cast this spell, you may behold a Gamma creature. (You may choose a Gamma creature you control or reveal a Gamma creature card from your hand.)
Target creature you control deals damage equal to its power to another target creature. If this spell's additional cost was paid, destroy target noncreature artifact or noncreature enchantment.

## Open Fire
{2}{R} — Instant — common
Open Fire deals 3 damage to any target.

## Stomping Slabs
{2}{R} — Sorcery — uncommon
Reveal the top seven cards of your library, then put those cards on the bottom of your library in any order. If a card named Stomping Slabs was revealed this way, Stomping Slabs deals 7 damage to any target.

## Unnatural Speed
{R} — Instant — Arcane — common
Target creature gains haste until end of turn.

## Chilling Shade
{2}{B} — Snow Creature — Shade — 1/1 — common
Flying
{S}: This creature gets +1/+1 until end of turn. ({S} can be paid with one mana from a snow source.)

## Possession Engine
{3}{U}{U} — Artifact — Vehicle — 5/5 — rare
When this Vehicle enters, gain control of target creature an opponent controls for as long as you control this Vehicle. That creature can't attack or block for as long as you control this Vehicle.
Crew 3

## Dakmor Sorceress
{5}{B} — Creature — Human Wizard Sorcerer — */4 — rare
Dakmor Sorceress's power is equal to the number of Swamps you control.

## Kingpin, Wilson Fisk
{3}{B} — Legendary Creature — Human Villain — 3/6 — rare
Menace
Whenever you sacrifice Kingpin or another creature, create two Treasure tokens. This ability triggers only once each turn. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

## Gríma Wormtongue
{2}{B} — Legendary Creature — Human Advisor — 1/4 — uncommon
Your opponents can't gain life.
{T}, Sacrifice another creature: Target player loses 1 life. If the sacrificed creature was legendary, amass Orcs 2.

## Battle for Bretagard
{1}{G}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Create a 1/1 white Human Warrior creature token.
II — Create a 1/1 green Elf Warrior creature token.
III — Choose any number of artifact tokens and/or creature tokens you control with different names. For each of them, create a token that's a copy of it.

## Bard Class
{R}{G} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
Legendary creatures you control enter with an additional +1/+1 counter on them.
{R}{G}: Level 2
Legendary spells you cast cost {R}{G} less to cast. This effect reduces only the amount of colored mana you pay.
{3}{R}{G}: Level 3
Whenever you cast a legendary spell, exile the top two cards of your library. You may play them this turn.

## Loot, the Anomaly
{2}{B} — Legendary Creature — Beast Horror — -2/4 — uncommon
If Loot's power is negative, he assigns combat damage as though his power were positive.
Threshold — Sacrifice another creature or planeswalker: Loot gets -2/-0 until end of turn. Activate only if there are seven or more cards in your graveyard.

## Juri, Master of the Revue
{B}{R} — Legendary Creature — Human Shaman — 1/1 — uncommon
Whenever you sacrifice a permanent, put a +1/+1 counter on Juri.
When Juri dies, it deals damage equal to its power to any target.

## Burrog Barrage
{1}{G} — Instant — common
Target creature you control gets +1/+0 until end of turn if you've cast another instant or sorcery spell this turn. Then it deals damage equal to its power to up to one target creature an opponent controls.

## Dust Stalker
{2}{B}{R} — Creature — Eldrazi — 5/3 — rare
Devoid (This card has no color.)
Haste
At the beginning of each end step, if you control no other colorless creatures, return this creature to its owner's hand.

## Twincast
{U}{U} — Instant — rare
Copy target instant or sorcery spell. You may choose new targets for the copy.

## Ill-Tempered Cyclops
{3}{R} — Creature — Cyclops — 3/3 — common
Trample
{5}{R}: Monstrosity 3. (If this creature isn't monstrous, put three +1/+1 counters on it and it becomes monstrous.)

## Rune-Cervin Rider
{3}{W} — Creature — Elf Knight — 2/2 — common
Flying
{G/W}{G/W}: This creature gets +1/+1 until end of turn.

## Warren Soultrader
{2}{B} — Creature — Zombie Goblin Wizard — 3/3 — rare
Pay 1 life, Sacrifice another creature: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Killer's Mask
{2}{B} — Artifact — Equipment — uncommon
When this Equipment enters, manifest dread, then attach this Equipment to that creature. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.)
Equipped creature has menace.
Equip {2}

## Coastal Discovery
{3}{U} — Sorcery — uncommon
Draw two cards.
Awaken 4—{5}{U} (If you cast this spell for {5}{U}, also put four +1/+1 counters on target land you control and it becomes a 0/0 Elemental creature with haste. It's still a land.)

## Flamerush Rider
{4}{R} — Creature — Human Warrior — 3/3 — rare
Whenever this creature attacks, create a token that's a copy of another target attacking creature and that's tapped and attacking. Exile the token at end of combat.
Dash {2}{R}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

## Cid, Timeless Artificer
{2}{W}{U} — Legendary Creature — Human Artificer — 4/4 — uncommon
Artifact creatures and Heroes you control get +1/+1 for each Artificer you control and each Artificer card in your graveyard.
A deck can have any number of cards named Cid, Timeless Artificer.
Cycling {W}{U} ({W}{U}, Discard this card: Draw a card.)

## Imprisoned in the Moon
{2}{U} — Enchantment — Aura — common
Enchant creature, land, or planeswalker
Enchanted permanent is a colorless land with "{T}: Add {C}" and loses all other card types and abilities.

## Cultist's Staff
{2} — Artifact — Equipment — common
Equipped creature gets +2/+2.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Imperial Lancer
{W} — Creature — Human Knight — 1/1 — uncommon
This creature has double strike as long as you control a Dinosaur.

## Razorgrass Ambush // Razorgrass Field
{1}{W} — Instant // Land — uncommon
Razorgrass Ambush deals 3 damage to target attacking or blocking creature. // As this land enters, you may pay 3 life. If you don't, it enters tapped.
{T}: Add {W}.

## Chain to Memory
{U} — Instant — common
Target creature gets -4/-0 until end of turn. Scry 2.

## Tallyman of Nurgle
{2}{B} — Creature — Astartes Warrior — 2/3 — rare
Lifelink
The Seven-fold Chant — At the beginning of your end step, if a creature died this turn, you draw a card and you lose 1 life. If seven or more creatures died this turn, instead you draw seven cards and you lose 7 life.

## Saw It Coming
{1}{U}{U} — Instant — uncommon
Counter target spell.
Foretell {1}{U} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Unblinking Observer
{1}{U} — Creature — Homunculus — 2/1 — common
{T}: Add {U}. Spend this mana only to pay a disturb cost or cast an instant or sorcery spell.

## Cockatrice
{3}{G}{G} — Creature — Cockatrice — 2/4 — special
Flying
Whenever this creature blocks or becomes blocked by a non-Wall creature, destroy that creature at end of combat.

## Feywild Trickster
{2}{U} — Creature — Gnome Warlock — 2/2 — uncommon
Whenever you roll one or more dice, create a 1/1 blue Faerie Dragon creature token with flying.

## Scourge Devil
{4}{R} — Creature — Devil — 3/3 — common
When this creature enters, creatures you control get +1/+0 until end of turn.
Unearth {2}{R} ({2}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Karn, Legacy Reforged
{5} — Legendary Artifact Creature — Golem — */* — mythic
Karn's power and toughness are each equal to the greatest mana value among artifacts you control.
At the beginning of your upkeep, add {C} for each artifact you control. This mana can't be spent to cast nonartifact spells. Until end of turn, you don't lose this mana as steps and phases end.

## Slithery Stalker
{1}{B}{B} — Creature — Nightmare Horror — 1/1 — uncommon
Swampwalk (This creature can't be blocked as long as defending player controls a Swamp.)
When this creature enters, exile target green or white creature an opponent controls.
When this creature leaves the battlefield, return the exiled card to the battlefield under its owner's control.

## Haunter of Nightveil
{3}{U}{B} — Creature — Spirit — 3/4 — uncommon
Creatures your opponents control get -1/-0.

## Shaman of Spring
{3}{G} — Creature — Elf Shaman — 2/2 — common
When this creature enters, draw a card.

## Outnumber
{R} — Instant — common
Outnumber deals damage to target creature equal to the number of creatures you control.

## Runed Servitor
{2} — Artifact Creature — Construct — 2/2 — common
When this creature dies, each player draws a card.

## Energize
{1}{U} — Sorcery — uncommon
Return target creature an opponent controls to its owner's hand.
Beam me up {3}{U} (You may cast this card from your graveyard for {3}{U} if you also return a creature you control to its owner's hand. Then exile this spell.)

## Seraph of the Masses
{5}{W}{W} — Creature — Angel — */* — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Flying
Seraph of the Masses's power and toughness are each equal to the number of creatures you control.

## Shrouded Shepherd // Cleave Shadows
{1}{W} // {1}{B} — Creature — Spirit Warrior // Sorcery — Adventure — 2/2 — uncommon
When this creature enters, target creature you control gets +2/+2 until end of turn. // Creatures your opponents control get -1/-1 until end of turn. (Then exile this card. You may cast the creature later from exile.)

## Nexus Wardens
{2}{G} — Creature — Satyr Archer — 1/4 — common
Reach
Constellation — Whenever an enchantment you control enters, you gain 2 life.

## Heroes Remembered
{6}{W}{W}{W} — Sorcery — rare
You gain 20 life.
Suspend 10—{W} (Rather than cast this card from your hand, you may pay {W} and exile it with ten time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

## Elemental Mascot
{1}{U}{R} — Creature — Elemental Bird — 1/4 — common
Flying, vigilance
Opus — Whenever you cast an instant or sorcery spell, this creature gets +1/+0 until end of turn. If five or more mana was spent to cast that spell, exile the top card of your library. You may play that card until the end of your next turn.

## Scrapyard Mongrel
{3}{R} — Creature — Dog — 3/3 — common
As long as you control an artifact, this creature gets +2/+0 and has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Evil Eye of Orms-by-Gore
{4}{B} — Creature — Eye — 3/6 — common
Non-Eye creatures you control can't attack.
This creature can't be blocked except by Walls.

## Bearer of the Heavens
{7}{R} — Creature — Giant — 10/10 — rare
When this creature dies, destroy all permanents at the beginning of the next end step.

## Tenacious Tosk
{3}{G} — Creature — Tosk Rogue — 4/4 — rare
This creature can't be blocked by more than one creature.
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

## Echo, Perceptive Prodigy
{2}{U} — Legendary Creature — Human Hero — 1/4 — uncommon
Vigilance
{1}, {T}: Copy target activated or triggered ability you control from a creature source. You may choose new targets for the copy. (Mana abilities can't be targeted.)

## Sunstrike Legionnaire
{1}{W} — Creature — Human Soldier — 1/2 — rare
This creature doesn't untap during your untap step.
Whenever another creature enters, untap this creature.
{T}: Tap target creature with mana value 3 or less.

## Nemesis Trap
{4}{B}{B} — Instant — Trap — uncommon
If a white creature is attacking, you may pay {B}{B} rather than pay this spell's mana cost.
Exile target attacking creature. Create a token that's a copy of that creature. Exile it at the beginning of the next end step.

## Quake, Agent of S.H.I.E.L.D.
{2}{W} — Legendary Creature — Inhuman Spy Hero — 3/3 — uncommon
Seismic Takedown — Whenever you cast a noncreature spell, tap target creature or land.

## Mad Prophet
{3}{R} — Creature — Human Shaman — 2/2 — common
Haste
{T}, Discard a card: Draw a card.

## Efflorescence
{2}{G} — Instant — common
Put two +1/+1 counters on target creature.
Infusion — If you gained life this turn, that creature also gains trample and indestructible until end of turn.

## Haze Frog
{3}{G}{G} — Creature — Frog — 2/1 — common
Flash (You may cast this spell any time you could cast an instant.)
When this creature enters, prevent all combat damage that other creatures would deal this turn.

## Extraordinary Journey
{X}{X}{U}{U} — Enchantment — rare
When this enchantment enters, exile up to X target creatures. For each of those cards, its owner may play it for as long as it remains exiled.
Whenever one or more nontoken creatures enter, if one or more of them entered from exile or was cast from exile, you draw a card. This ability triggers only once each turn.

## Wall of Runes
{U} — Creature — Wall — 0/4 — common
Defender (This creature can't attack.)
When this creature enters, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## No-Regrets Egret
{1}{U} — Creature — Bird Scout — 2/2 — rare
Flying
Any time you could mulligan and No-Regrets Egret is in your hand, you may reveal No-Regrets Egret. If you do, look at the top two cards of your library. (Put those cards back in the same order. You can still mulligan.)

## Kazarov, Sengir Pureblood
{5}{B}{B} — Legendary Creature — Vampire — 4/4 — rare
Flying
Whenever a creature an opponent controls is dealt damage, put a +1/+1 counter on Kazarov.
{3}{R}: Kazarov deals 2 damage to target creature.

## Tresserhorn's Lord, Returned
{2}{U}{B}{R} — Legendary Creature — Zombie Noble — 10/4 — rare
Trample, indestructible
When Tresserhorn's Lord enters, sacrifice him unless you sacrifice three creatures, pay 3 life, and have target opponent draw three cards.
Whenever you sacrifice a creature, draw a card.

## Moment of Heroism
{1}{W} — Instant — common
Target creature gets +2/+2 and gains lifelink until end of turn. (Damage dealt by the creature also causes its controller to gain that much life.)

## Lotleth Giant
{6}{B} — Creature — Zombie Giant — 6/5 — common
Undergrowth — When this creature enters, it deals 1 damage to target opponent for each creature card in your graveyard.

## Archaeological Dig
(no cost) — Land — uncommon
{T}: Add {C}.
{T}, Sacrifice this land: Add one mana of any color.

## Byway Courier
{2}{G} — Creature — Human Scout — 3/2 — common
When this creature dies, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Lock and Load
{2}{U} — Sorcery — rare
Draw a card, then draw a card for each other instant and sorcery spell you've cast this turn.
Plot {3}{U} (You may pay {3}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Glissa's Retriever
{5}{G} — Creature — Phyrexian Beast — 6/6 — rare
Haste, toxic 3 (Players dealt combat damage by this creature also get three poison counters.)
This creature can't be blocked by creatures with power 2 or less.
Corrupted — When this creature dies, exile it. When you do, return up to X target cards from your graveyard to your hand, where X is the number of opponents who have three or more poison counters.

## Angel of Renewal
{5}{W} — Creature — Angel Ally — 4/4 — uncommon
Flying
When this creature enters, you gain 1 life for each creature you control.

## Gisa, the Hellraiser
{3}{B}{B} — Legendary Creature — Human Warlock — 4/4 — mythic
Ward—{2}, Pay 2 life.
Skeletons and Zombies you control get +1/+1 and have menace.
Whenever you commit a crime, create two tapped 2/2 blue and black Zombie Rogue creature tokens. This ability triggers only once each turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## Traitorous Greed
{3}{R} — Sorcery — uncommon
Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. Add two mana of any one color. (The creature can attack and {T} this turn.)

## Biomathematician
{1}{G}{U} — Creature — Human Wizard — 2/2 — common
When this creature enters, create a 0/0 green and blue Fractal creature token. Put a +1/+1 counter on each Fractal you control.

## Goldwardens' Gambit
{6}{R}{R} — Sorcery — rare
Affinity for Equipment (This spell costs {1} less to cast for each Equipment you control.)
Create five 2/2 red Rebel creature tokens. They gain haste until end of turn. For each of those tokens, you may attach an Equipment you control to it.

## Team Pennant
{1} — Artifact — Equipment — uncommon
Equipped creature gets +1/+1 and has vigilance and trample.
Equip creature token {1}
Equip {3}

## Zabaz, the Glimmerwasp
{1} — Legendary Artifact Creature — Insect — 0/0 — rare
Modular 1
If a modular triggered ability would put one or more +1/+1 counters on a creature you control, that many plus one +1/+1 counters are put on it instead.
{R}: Destroy target artifact you control.
{W}: Zabaz gains flying until end of turn.

## Merfolk Looter
{1}{U} — Creature — Merfolk Rogue — 1/1 — uncommon
{T}: Draw a card, then discard a card.

## Sicken
{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -1/-1.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Great Divide Guide
{1}{G} — Creature — Human Scout Ally — 2/3 — rare
Each land and Ally you control has "{T}: Add one mana of any color."

## Chong and Lily, Nomads
{3}{R} — Legendary Creature — Human Bard Ally — 3/3 — rare
Whenever one or more Bards you control attack, choose one —
• Put a lore counter on each of any number of target Sagas you control.
• Creatures you control get +1/+0 until end of turn for each lore counter among Sagas you control.

## Dread Summons
{X}{B}{B} — Sorcery — rare
Each player mills X cards. For each creature card put into a graveyard this way, you create a tapped 2/2 black Zombie creature token. (To mill a card, a player puts the top card of their library into their graveyard.)

## Argivian Cavalier
{2}{W} — Creature — Orc Knight — 2/2 — common
Enlist (As this creature attacks, you may tap a nonattacking creature you control without summoning sickness. When you do, add its power to this creature's until end of turn.)
When this creature enters, create a 1/1 white Soldier creature token.

## In the Darkness Bind Them
{2}{U}{B}{R} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I, II, III — Create a 3/3 black Wraith creature token with menace. The Ring tempts you.
IV — For each opponent, gain control of up to one target creature that player controls until end of turn. Untap those creatures. They gain haste until end of turn. The Ring tempts you.

## Sleeper's Guile
{2}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature has fear. (It can't be blocked except by artifact creatures and/or black creatures.)
When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

## Petrified Wood-Kin
{6}{G} — Creature — Elemental Warrior — 3/3 — rare
This spell can't be countered.
Bloodthirst X (This creature enters with X +1/+1 counters on it, where X is the damage dealt to your opponents this turn.)
Protection from instants

## Cytoshape
{1}{G}{U} — Instant — rare
Choose a nonlegendary creature on the battlefield. Target creature becomes a copy of that creature until end of turn.

## Illuminated Wings
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature has flying.
{2}, Sacrifice this Aura: Draw a card.
