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

## Teo, Spirited Glider
{3}{U} — Legendary Creature — Human Pilot Ally — 1/4 — uncommon
Flying
Whenever one or more creatures you control with flying attack, draw a card, then discard a card. When you discard a nonland card this way, put a +1/+1 counter on target creature you control.

## Pardic Collaborator
{3}{R} — Creature — Human Barbarian — 2/2 — uncommon
First strike
{B}: This creature gets +1/+1 until end of turn.

## Osgir, the Reconstructor
{2}{R}{W} — Legendary Creature — Giant Artificer — 4/4 — mythic
Vigilance
{1}, Sacrifice an artifact: Target creature you control gets +2/+0 until end of turn.
{X}, {T}, Exile an artifact card with mana value X from your graveyard: Create two tokens that are copies of the exiled card. Activate only as a sorcery.

## Arcane Endeavor
{5}{U}{U} — Sorcery — rare
Roll two d8 and choose one result. Draw cards equal to that result. Then you may cast an instant or sorcery spell with mana value less than or equal to the other result from your hand without paying its mana cost.

## Gristle Glutton
{1}{R} — Creature — Goblin Scout — 1/3 — common
{T}, Blight 1: Discard a card. If you do, draw a card. (To blight 1, put a -1/-1 counter on a creature you control.)

## Disarm
{U} — Instant — common
Unattach all Equipment from target creature.

## Quick-Draw Katana
{2} — Artifact — Equipment — common
During your turn, equipped creature gets +2/+0 and has first strike. (It deals combat damage before creatures without first strike.)
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Fireshrieker
{3} — Artifact — Equipment — uncommon
Equipped creature has double strike. (It deals both first-strike and regular combat damage.)
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Flood Plain
(no cost) — Land — uncommon
This land enters tapped.
{T}, Sacrifice this land: Search your library for a Plains or Island card, put it onto the battlefield, then shuffle.

## Permafrost Trap
{2}{U}{U} — Instant — Trap — uncommon
If an opponent had a green creature enter the battlefield under their control this turn, you may pay {U} rather than pay this spell's mana cost.
Tap up to two target creatures. Those creatures don't untap during their controller's next untap step.

## Disa the Restless
{2}{B}{R}{G} — Legendary Creature — Human Scout — 5/6 — mythic
Whenever a Lhurgoyf permanent card is put into your graveyard from anywhere other than the battlefield, put it onto the battlefield.
Whenever one or more creatures you control deal combat damage to a player, create a Tarmogoyf token.

## Arasta of the Endless Web
{2}{G}{G} — Legendary Enchantment Creature — Spider — 3/5 — rare
Reach
Whenever an opponent casts an instant or sorcery spell, create a 1/2 green Spider creature token with reach.

## Dino DNA
{1} — Artifact — rare
Imprint — {1}, {T}: Exile target creature card from a graveyard. Activate only as a sorcery.
{6}: Create a token that's a copy of target creature card exiled with this artifact, except it's a 6/6 green Dinosaur creature with trample. Activate only as a sorcery.

## Fin-Clade Fugitives
{5}{G} — Creature — Elf Salamander Rogue — 7/4 — common
This creature can't be blocked by creatures with power 2 or less.
Encore {4}{G} ({4}{G}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Armed Response
{2}{W} — Instant — common
Armed Response deals damage to target attacking creature equal to the number of Equipment you control.

## Ogre Recluse
{3}{R} — Creature — Ogre Warrior — 5/4 — uncommon
Whenever a player casts a spell, tap this creature.

## Mole Worms
{2}{B} — Creature — Worm — 1/1 — uncommon
You may choose not to untap this creature during your untap step.
{T}: Tap target land. It doesn't untap during its controller's untap step for as long as this creature remains tapped.

## Captain of the Mists
{2}{U} — Creature — Human Wizard — 2/3 — rare
Whenever another Human you control enters, untap this creature.
{1}{U}, {T}: You may tap or untap target permanent.

## Humble the Brute
{4}{W} — Instant — uncommon
Destroy target creature with power 4 or greater.
Investigate.(Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Heartstabber Mosquito
{3}{B} — Creature — Insect — 2/2 — common
Kicker {2}{B} (You may pay an additional {2}{B} as you cast this spell.)
Flying
When this creature enters, if it was kicked, destroy target creature.

## Elite Scaleguard
{4}{W} — Creature — Human Soldier — 2/3 — uncommon
When this creature enters, bolster 2. (Choose a creature with the least toughness among creatures you control and put two +1/+1 counters on it.)
Whenever a creature you control with a +1/+1 counter on it attacks, tap target creature defending player controls.

## Warren Pilferers
{4}{B} — Creature — Goblin Rogue — 3/3 — common
When this creature enters, return target creature card from your graveyard to your hand. If that card is a Goblin card, this creature gains haste until end of turn.

## Eladamri's Vineyard
{G} — Enchantment — rare
At the beginning of each player's first main phase, that player adds {G}{G}.

## Rith's Charm
{R}{G}{W} — Instant — uncommon
Choose one —
• Destroy target nonbasic land.
• Create three 1/1 green Saproling creature tokens.
• Prevent all damage a source of your choice would deal this turn.

## Call from the Grave
{2}{B} — Sorcery — rare
Put a random creature from a random graveyard into play under your control. Call from the Grave deals to you an amount of damage equal to that creature's casting cost.

## Elektra, Femme Fatale
{3}{R} — Legendary Creature — Human Assassin Hero — 3/2 — uncommon
When Elektra enters, you may have her deal 2 damage to you. When you do, she deals 4 damage to target creature.

## Gladewalker Ritualist
{2}{G} — Creature — Shapeshifter — 3/3 — uncommon
Changeling (This card is every creature type.)
Whenever another creature you control named Gladewalker Ritualist enters, draw a card.

## V.A.T.S.
{2}{B}{B} — Instant — rare
Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
Choose any number of target creatures with equal toughness. Destroy the chosen creatures.

## Cabal Coffers
(no cost) — Land — mythic
{2}, {T}: Add {B} for each Swamp you control.

## Magus of the Chains
{1}{B} — Creature — Human Wizard — 2/2 — rare
If a player would draw a card except the first one they draw in each of their draw steps, that player discards a card instead. If the player discards a card this way, they draw a card. If the player doesn't discard a card this way, they mill a card.

## Wand of Vertebrae
{1} — Artifact — uncommon
{T}: Mill a card.
{2}, {T}, Exile this artifact: Shuffle up to five target cards from your graveyard into your library.

## Angel of Invention
{3}{W}{W} — Creature — Angel — 2/1 — mythic
Flying, vigilance, lifelink
Fabricate 2 (When this creature enters, put two +1/+1 counters on it or create two 1/1 colorless Servo artifact creature tokens.)
Other creatures you control get +1/+1.

## Scattershot Archer
{G} — Creature — Elf Archer — 1/2 — common
{T}: This creature deals 1 damage to each creature with flying.

## Smoldering Tar
{2}{B}{R} — Enchantment — uncommon
At the beginning of your upkeep, target player loses 1 life.
Sacrifice this enchantment: It deals 4 damage to target creature. Activate only as a sorcery.

## Loathsome Catoblepas
{5}{B} — Creature — Beast — 3/3 — common
{2}{G}: This creature must be blocked this turn if able.
When this creature dies, target creature an opponent controls gets -3/-3 until end of turn.

## Momentum Rumbler
{3}{R} — Creature — Dinosaur — 3/3 — uncommon
Whenever this creature attacks, if it doesn't have first strike, put a first strike counter on it.
Whenever this creature attacks, if it has first strike, it gains double strike until end of turn.

## Pouncing Wurm
{3}{G} — Creature — Wurm — 3/3 — uncommon
Kicker {2}{G} (You may pay an additional {2}{G} as you cast this spell.)
If this creature was kicked, it enters with three +1/+1 counters on it and with haste.

## Clan Guildmage
{R}{G} — Creature — Human Shaman — 2/2 — uncommon
{1}{R}, {T}: Target creature can't block this turn.
{2}{G}, {T}: Target land you control becomes a 4/4 Elemental creature with haste until end of turn. It's still a land.

## Giant Killer // Chop Down
{W} // {2}{W} — Creature — Human Peasant // Instant — Adventure — 1/2 — rare
{1}{W}, {T}: Tap target creature. // Destroy target creature with power 4 or greater. (Then exile this card. You may cast the creature later from exile.)

## Fated Infatuation
{U}{U}{U} — Instant — rare
Create a token that's a copy of target creature you control. If it's your turn, scry 2.

## Symbiote Spawn
{2}{B} — Creature — Symbiote Villain — 3/2 — common
When this creature dies, each opponent loses 2 life and you gain 2 life.

## Exclude
{2}{U} — Instant — common
Counter target creature spell.
Draw a card.

## Sandstorm
{G} — Instant — common
Sandstorm deals 1 damage to each attacking creature.

## Tyrite Sanctum
(no cost) — Land — rare
{T}: Add {C}.
{2}, {T}: Target legendary creature becomes a God in addition to its other types. Put a +1/+1 counter on it.
{4}, {T}, Sacrifice this land: Put an indestructible counter on target God.

## Lava Blister
{1}{R} — Sorcery — uncommon
Destroy target nonbasic land unless its controller has Lava Blister deal 6 damage to them.

## Impending Flux
{2}{R} — Sorcery — rare
Paradox — Impending Flux deals X damage to each opponent and each creature they control, where X is 1 plus the number of spells you've cast from anywhere other than your hand this turn.
Foretell {1}{R}{R} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Charging War Boar
{1}{R}{G} — Creature — Boar — 3/1 — uncommon
Haste (This creature can attack and {T} as soon as it comes under your control.)
As long as you control a Domri planeswalker, this creature gets +1/+1 and has trample. (It can deal excess damage to the player or planeswalker it's attacking.)

## Ranger of Eos
{3}{W} — Creature — Human Soldier Ranger — 3/2 — rare
When this creature enters, you may search your library for up to two creature cards with mana value 1 or less, reveal them, put them into your hand, then shuffle.

## Sulfuric Vortex
{1}{R}{R} — Enchantment — rare
At the beginning of each player's upkeep, this enchantment deals 2 damage to that player.
If a player would gain life, that player gains no life instead.

## Long Lake Nuisance
{3}{U} — Creature — Bird — 3/1 — common
Flying
When this creature enters, recruit. (Draw a card, then discard a card. If you discarded a nonland card, create a 1/1 white Human Soldier creature token.)

## Instant Ramen
{2} — Artifact — Food — common
Flash
When this artifact enters, draw a card.
{2}, {T}, Sacrifice this artifact: You gain 3 life.

## Street Riot
{4}{R} — Enchantment — uncommon
During your turn, creatures you control get +1/+0 and have trample.

## Acolyte's Reward
{1}{W} — Instant — uncommon
Prevent the next X damage that would be dealt to target creature this turn, where X is your devotion to white. If damage is prevented this way, Acolyte's Reward deals that much damage to any target. (Each {W} in the mana costs of permanents you control counts toward your devotion to white.)

## Campus Crier
{1}{W} — Creature — Human Advisor — 3/1 — common
{1}, Exile this card from your graveyard: Empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

## End the Festivities
{R} — Sorcery — common
End the Festivities deals 1 damage to each opponent and each creature and planeswalker they control.

## Gruul Keyrune
{3} — Artifact — uncommon
{T}: Add {R} or {G}.
{R}{G}: This artifact becomes a 3/2 red and green Beast artifact creature with trample until end of turn.

## Sundering Archaic
{6} — Creature — Avatar — 3/3 — uncommon
Converge — When this creature enters, exile target nonland permanent an opponent controls with mana value less than or equal to the number of colors of mana spent to cast this creature.
{2}: Put target card from a graveyard on the bottom of its owner's library.

## Grey Havens Navigator
{2}{U} — Creature — Elf Pilot — 3/2 — common
Flash
When this creature enters, scry 1.

## Sorin of House Markov // Sorin, Ravenous Neonate
{1}{B} — Legendary Creature — Human Noble // Legendary Planeswalker — Sorin — 1/4 — mythic
Lifelink
Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)
At the beginning of each of your postcombat main phases, if you gained 3 or more life this turn, exile Sorin, then return him to the battlefield transformed under his owner's control. // Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)
+2: Create a Food token.
−1: Sorin deals damage equal to the amount of life you gained this turn to any target.
−6: Gain control of target creature. It becomes a Vampire in addition to its other types. Put a lifelink counter on it if you control a white permanent other than that creature or Sorin.

## Moonglove Extract
{3} — Artifact — common
Sacrifice this artifact: It deals 2 damage to any target.

## Tilonalli's Crown
{1}{R} — Enchantment — Aura — common
Enchant creature
When this Aura enters, it deals 1 damage to enchanted creature.
Enchanted creature gets +3/+0 and has trample.

## Carnivorous Canopy
{2}{G} — Sorcery — common
Destroy target artifact, enchantment, or creature with flying. If that permanent's mana value was 3 or less, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Basri, Tomorrow's Champion
{W} — Legendary Creature — Human Knight — 2/1 — rare
{W}, {T}, Exert Basri: Create a 1/1 white Cat creature token with lifelink. (An exerted creature won't untap during your next untap step.)
Cycling {2}{W} ({2}{W}, Discard this card: Draw a card.)
When you cycle this card, Cats you control gain hexproof and indestructible until end of turn.

## Dimir Charm
{U}{B} — Instant — uncommon
Choose one —
• Counter target sorcery spell.
• Destroy target creature with power 2 or less.
• Look at the top three cards of target player's library. Put one back and the rest into that player's graveyard.

## Dreadhorde Arcanist
{1}{R} — Creature — Zombie Wizard — 1/3 — rare
Trample
Whenever this creature attacks, you may cast target instant or sorcery card with mana value less than or equal to this creature's power from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

## Zuberi, Golden Feather
{4}{W} — Legendary Creature — Griffin — 3/3 — rare
Flying
Other Griffin creatures get +1/+1.

## Sanity Gnawers
{1}{B}{R} — Creature — Rat — 1/1 — uncommon
When this creature enters, target player discards a card at random.

## Thassa's Devourer
{4}{U} — Enchantment Creature — Elemental — 2/6 — common
Constellation — Whenever this creature or another enchantment you control enters, target player mills two cards.

## Boarding Action
{1}{R} — Sorcery — common
Create a 2/1 red Klingon Warrior creature token with haste.
Beam me up {2}{R} (You may cast this card from your graveyard for {2}{R} if you also return a creature you control to its owner's hand. Then exile this spell.)

## Take Up the Shield
{1}{W} — Instant — common
Put a +1/+1 counter on target creature. It gains lifelink and indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Loamcrafter Faun
{2}{G} — Creature — Satyr Druid — 3/3 — rare
When this creature enters, you may discard one or more land cards. When you do, return up to that many target nonland permanent cards from your graveyard to your hand.

## Brighthearth Banneret
{1}{R} — Creature — Elemental Warrior — 1/1 — common
Elemental spells and Warrior spells you cast cost {1} less to cast.
Reinforce 1—{1}{R} ({1}{R}, Discard this card: Put a +1/+1 counter on target creature.)

## Great Intelligence's Plan
{4}{U}{B} — Sorcery — uncommon
Draw three cards. Then target opponent faces a villainous choice — They discard three cards, or you may cast a spell from your hand without paying its mana cost.

## Shielded Aether Thief
{1}{U} — Creature — Vedalken Rogue — 0/4 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Whenever this creature blocks, you get {E} (an energy counter).
{T}, Pay {E}{E}{E}: Draw a card.

## Dragon's Eye Savants
{1}{U} — Creature — Human Wizard — 0/6 — common
Morph—Reveal a blue card in your hand. (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, look at target opponent's hand.

## Invulnerability
{1}{W} — Instant — uncommon
Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
The next time a source of your choice would deal damage to you this turn, prevent that damage.

## Bookwurm
{7}{G} — Creature — Wurm — 7/7 — uncommon
Trample
When this creature enters, you gain 3 life and draw a card.
{2}{G}: Put this card from your graveyard into your library third from the top.

## Gray Merchant of Asphodel
{3}{B}{B} — Creature — Zombie — 2/4 — common
When this creature enters, each opponent loses X life, where X is your devotion to black. You gain life equal to the life lost this way. (Each {B} in the mana costs of permanents you control counts toward your devotion to black.)

## Bladed Pinions
{2} — Artifact — Equipment — common
Equipped creature has flying and first strike.
Equip {2}

## Genesis Wave
{X}{G}{G}{G} — Sorcery — rare
Reveal the top X cards of your library. You may put any number of permanent cards with mana value X or less from among them onto the battlefield. Then put all cards revealed this way that weren't put onto the battlefield into your graveyard.

## Goldmeadow Nomad
{W} — Creature — Kithkin Scout — 1/2 — common
{W}, Exile this card from your graveyard: Create a 1/1 green and white Kithkin creature token. Activate only as a sorcery.

## Fledgling Dragon
{2}{R}{R} — Creature — Dragon — 2/2 — uncommon
Flying
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +3/+3 and has "{R}: This creature gets +1/+0 until end of turn."

## Cephalid Shrine
{1}{U}{U} — Enchantment — rare
Whenever a player casts a spell, counter that spell unless that player pays {X}, where X is the number of cards in all graveyards with the same name as the spell.

## Tinybones, Pocket Nuisance
{2}{B} — Legendary Creature — Skeleton Rogue — 2/1 — uncommon
When Tinybones enters, each opponent discards a card.
Whenever a player discards one or more cards, Tinybones deals 1 damage to each opponent.

## Rampaging Cyclops
{3}{R} — Creature — Cyclops — 4/4 — common
This creature gets -2/-0 as long as two or more creatures are blocking it.

## Sunstar Chaplain
{1}{W} — Creature — Human Cleric — 3/2 — rare
At the beginning of your end step, if you control two or more tapped creatures, put a +1/+1 counter on target creature you control.
{2}, Remove a +1/+1 counter from a creature you control: Tap target artifact or creature.

## Umbris, Fear Manifest
{3}{U}{B} — Legendary Creature — Nightmare Horror — 1/1 — mythic
Umbris gets +1/+1 for each card your opponents own in exile.
Whenever Umbris or another Nightmare or Horror you control enters, target opponent exiles cards from the top of their library until they exile a land card.

## Barbarian Class
{R} — Enchantment — Class — uncommon
(Gain the next level as a sorcery to add its ability.)
If you would roll one or more dice, instead roll that many dice plus one and ignore the lowest roll.
{1}{R}: Level 2
Whenever you roll one or more dice, target creature you control gets +2/+0 and gains menace until end of turn.
{2}{R}: Level 3
Creatures you control have haste.

## Eye of Jace
{1} — Artifact — uncommon
At the beginning of your upkeep, surveil 1. Then if there are seven or more cards in your graveyard, sacrifice this artifact, it deals 2 damage to each opponent, and you gain 2 life. (To surveil 1, look at the top card of your library. You may put it into your graveyard.)

## Nashi, Searcher in the Dark
{U}{B} — Legendary Creature — Rat Ninja Wizard — 2/2 — rare
Menace
Whenever Nashi deals combat damage to a player, you mill that many cards. You may put any number of legendary and/or enchantment cards from among them into your hand. If you put no cards into your hand this way, put a +1/+1 counter on Nashi.

## Attended Healer
{3}{W} — Creature — Kor Cleric — 2/3 — uncommon
Whenever you gain life for the first time each turn, create a 1/1 white Cat creature token.
{2}{W}: Another target Cleric gains lifelink until end of turn.

## Roots
{3}{G} — Enchantment — Aura — common
Enchant creature without flying
When this Aura enters, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.

## Thassa's Emissary
{3}{U} — Enchantment Creature — Crab — 3/3 — uncommon
Bestow {5}{U} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Whenever this creature or enchanted creature deals combat damage to a player, draw a card.
Enchanted creature gets +3/+3.

## Origin Spellbomb
{1} — Artifact — common
{1}, {T}, Sacrifice this artifact: Create a 1/1 colorless Myr artifact creature token.
When this artifact is put into a graveyard from the battlefield, you may pay {W}. If you do, draw a card.

## Voldaren Estate
(no cost) — Land — rare
{T}: Add {C}.
{T}, Pay 1 life: Add one mana of any color. Spend this mana only to cast a Vampire spell.
{5}, {T}: Create a Blood token. This ability costs {1} less to activate for each Vampire you control. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

## Giant Ox
{1}{W} — Creature — Ox — 0/6 — common
This creature crews Vehicles using its toughness rather than its power.

## Kolaghan Aspirant
{1}{R} — Creature — Human Warrior — 2/1 — common
Whenever this creature becomes blocked by a creature, this creature deals 1 damage to that creature.

## Parasitic Bond
{3}{B} — Enchantment — Aura — uncommon
Enchant creature
At the beginning of the upkeep of enchanted creature's controller, this Aura deals 2 damage to that player.

## Psychic Intrusion
{3}{U}{B} — Sorcery — rare
Target opponent reveals their hand. You choose a nonland card from that player's graveyard or hand and exile it. You may cast that card for as long as it remains exiled, and you may spend mana as though it were mana of any color to cast that spell.

## Knight Paladin
{5} — Artifact — Vehicle — 6/6 — rare
Trample
Rapid-fire Battle Cannon — When this Vehicle enters, it deals 4 damage to each opponent.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Thousand Moons Infantry
{2}{W} — Creature — Human Soldier — 2/4 — common
Untap this creature during each other player's untap step.

## Hall Monitor
{R} — Creature — Lizard Shaman — 1/1 — uncommon
Haste
{1}{R}, {T}: Target creature can't block this turn.

## Alchemist's Gift
{B} — Instant — common
Target creature gets +1/+1 and gains your choice of deathtouch or lifelink until end of turn. (Any amount of damage a creature with deathtouch deals to a creature is enough to destroy it. Damage dealt by a creature with lifelink also causes its controller to gain that much life.)

## War Squeak
{R} — Enchantment — Aura — common
Enchant creature
When this Aura enters, target creature an opponent controls can't block this turn.
Enchanted creature gets +1/+1 and has haste.

## Treva's Charm
{G}{W}{U} — Instant — uncommon
Choose one —
• Destroy target enchantment.
• Exile target attacking creature.
• Draw a card, then discard a card.

## Flood
{U} — Enchantment — common
{U}{U}: Tap target creature without flying.

## Undying Malice
{B} — Instant — common
Until end of turn, target creature gains "When this creature dies, return it to the battlefield tapped under its owner's control with a +1/+1 counter on it."

## Hunting Grounds
{G}{W} — Enchantment — mythic
Threshold — As long as there are seven or more cards in your graveyard, this enchantment has "Whenever an opponent casts a spell, you may put a creature card from your hand onto the battlefield."

## Act of Authority
{1}{W}{W} — Enchantment — rare
When this enchantment enters, you may exile target artifact or enchantment.
At the beginning of your upkeep, you may exile target artifact or enchantment. If you do, its controller gains control of this enchantment.

## New Blood
{2}{B}{B} — Sorcery — rare
As an additional cost to cast this spell, tap an untapped Vampire you control.
Gain control of target creature. Change the text of that creature by replacing all instances of one creature type with Vampire.

## Thistledown Players
{2}{W} — Creature — Mouse Bard — 3/3 — common
Whenever this creature attacks, untap target nonland permanent.

## Curiosity
{U} — Enchantment — Aura — uncommon
Enchant creature
Whenever enchanted creature deals damage to an opponent, you may draw a card.

## Glass Asp
{1}{G}{G} — Creature — Snake — 2/1 — common
Whenever this creature deals combat damage to a player, that player loses 2 life at the beginning of their next draw step unless they pay {2} before that step.

## Aquamoeba
{1}{U} — Creature — Elemental Beast — 1/3 — common
Discard a card: Switch this creature's power and toughness until end of turn.

## Familiar's Ruse
{U}{U} — Instant — uncommon
As an additional cost to cast this spell, return a creature you control to its owner's hand.
Counter target spell.

## Hazoret's Monument
{3} — Legendary Artifact — uncommon
Red creature spells you cast cost {1} less to cast.
Whenever you cast a creature spell, you may discard a card. If you do, draw a card.

## Sylvok Replica
{3} — Artifact Creature — Shaman — 1/3 — common
{G}, Sacrifice this creature: Destroy target artifact or enchantment.

## Indulgent Tormentor
{3}{B}{B} — Creature — Demon — 5/3 — uncommon
Flying
At the beginning of your upkeep, draw a card unless target opponent sacrifices a creature of their choice or pays 3 life.

## Cactarantula
{4}{G}{G} — Creature — Plant Spider — 6/5 — common
This spell costs {1} less to cast if you control a Desert.
Reach
Whenever this creature becomes the target of a spell or ability an opponent controls, you may draw a card.

## Roalesk, Apex Hybrid
{2}{G}{G}{U} — Legendary Creature — Human Mutant — 4/5 — mythic
Flying, trample
When Roalesk enters, put two +1/+1 counters on another target creature you control.
When Roalesk dies, proliferate, then proliferate again. (Choose any number of permanents and/or players, then give each another counter of each kind already there. Then do it again.)

## Mortarpod
{2} — Artifact — Equipment — uncommon
Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
Equipped creature gets +0/+1 and has "Sacrifice this creature: This creature deals 1 damage to any target."
Equip {2}

## Iron Lad, Diverging Destiny
{2}{U} — Legendary Artifact Creature — Human Hero — 2/2 — uncommon
Flying, vigilance
You may look at the top card of your library any time.
{T}: Reveal the top card of your library. If it's an artifact card, draw a card.

## Creakwood Safewright
{1}{B} — Creature — Elf Warrior — 5/5 — uncommon
This creature enters with three -1/-1 counters on it.
At the beginning of your end step, if there is an Elf card in your graveyard and this creature has a -1/-1 counter on it, remove a -1/-1 counter from this creature.

## Eye of Duskmantle
{5}{B}{B} — Creature — Eye — 3/8 — rare
Flying, lifelink
You may play lands and cast spells from among cards in your graveyard you've surveilled this turn. If you cast a spell this way, you pay life equal to its mana value rather than paying its mana cost.

## Start Your Engines
{3}{R} — Sorcery — uncommon
Vehicles you control become artifact creatures until end of turn. Creatures you control get +2/+0 until end of turn.

## Rage Nimbus
{2}{R} — Creature — Elemental — 5/3 — rare
Defender, flying
{1}{R}: Target creature attacks this turn if able.

## Kindred Charge
{4}{R}{R} — Sorcery — rare
Choose a creature type. For each creature you control of the chosen type, create a token that's a copy of that creature. Those tokens gain haste. Exile them at the beginning of the next end step.

## Shielded Passage
{W} — Instant — common
Prevent all damage that would be dealt to target creature this turn.

## Hackrobat
{1}{B}{R} — Creature — Human Rogue — 2/3 — uncommon
Spectacle {B}{R} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.)
{B}: This creature gains deathtouch until end of turn.
{R}: This creature gets +2/-2 until end of turn.

## Bellowing Tanglewurm
{3}{G}{G} — Creature — Wurm — 4/4 — uncommon
Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)
Other green creatures you control have intimidate.

## Dualcaster Mage
{1}{R}{R} — Creature — Human Wizard — 2/2 — rare
Flash
When this creature enters, copy target instant or sorcery spell. You may choose new targets for the copy.

## Opal Avenger
{2}{W} — Enchantment — rare
When you have 10 or less life, if this permanent is an enchantment, it becomes a 3/5 Soldier creature.

## Riptide Shapeshifter
{3}{U}{U} — Creature — Shapeshifter — 3/3 — uncommon
{2}{U}{U}, Sacrifice this creature: Choose a creature type. Reveal cards from the top of your library until you reveal a creature card of that type. Put that card onto the battlefield and shuffle the rest into your library.

## Spell Queller
{1}{W}{U} — Creature — Spirit — 2/3 — rare
Flash
Flying
When this creature enters, exile target spell with mana value 4 or less.
When this creature leaves the battlefield, the exiled card's owner may cast that card without paying its mana cost.

## Sanctuary Warden
{4}{W}{W} — Creature — Angel Soldier — 5/5 — mythic
Flying
This creature enters with two shield counters on it.
Whenever this creature enters or attacks, you may remove a counter from a creature or planeswalker you control. If you do, draw a card and create a 1/1 green and white Citizen creature token.

## Rakdos Pit Dragon
{2}{R}{R} — Creature — Dragon — 3/3 — uncommon
{R}{R}: This creature gains flying until end of turn.
{R}: This creature gets +1/+0 until end of turn.
Hellbent — This creature has double strike as long as you have no cards in hand.

## Grime Gorger
{2}{B}{G} — Creature — Horror — 3/3 — rare
Menace
Whenever this creature attacks, exile up to one card of each card type from defending player's graveyard. Put a +1/+1 counter on this creature for each card exiled this way.

## Crovax, Ascendant Hero
{4}{W}{W} — Legendary Creature — Human Noble — 4/4 — mythic
Other white creatures get +1/+1.
Nonwhite creatures get -1/-1.
Pay 2 life: Return Crovax to its owner's hand.

## Misery's Shadow
{1}{B} — Creature — Shade — 2/2 — rare
If a creature an opponent controls would die, exile it instead.
{1}: This creature gets +1/+1 until end of turn.

## Darksteel Mutation
{1}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature is an Insect artifact creature with base power and toughness 0/1 and has indestructible, and it loses all other abilities, card types, and creature types.

## Run Behind
{3}{U} — Instant — common
This spell costs {1} less to cast if it targets an attacking creature.
Target creature's owner puts it on their choice of the top or bottom of their library.

## Reckoner Shakedown
{2}{B} — Sorcery — common
Target opponent reveals their hand. You may choose a nonland card from it. If you do, that player discards that card. If you don't, put two +1/+1 counters on a creature or Vehicle you control.

## Lluwen, Imperfect Naturalist
{B/G}{B/G} — Legendary Creature — Elf Druid — 1/3 — rare
When Lluwen enters, mill four cards, then you may put a creature or land card from among the milled cards on top of your library.
{2}{B/G}{B/G}{B/G}, {T}, Discard a land card: Create a 1/1 black and green Worm creature token for each land card in your graveyard.

## Nicanzil, Current Conductor
{G}{U} — Legendary Creature — Merfolk Scout — 2/3 — uncommon
Whenever a creature you control explores a land card, you may put a land card from your hand onto the battlefield tapped.
Whenever a creature you control explores a nonland card, put a +1/+1 counter on Nicanzil.

## Carrion Feeder
{B} — Creature — Zombie — 1/1 — uncommon
This creature can't block.
Sacrifice a creature: Put a +1/+1 counter on this creature.

## Mystic Meditation
{3}{U} — Sorcery — common
Draw three cards. Then discard two cards unless you discard a creature card.

## Ambrosia Whiteheart
{1}{W} — Legendary Creature — Bird — 2/2 — uncommon
Flash
When Ambrosia Whiteheart enters, you may return another permanent you control to its owner's hand.
Landfall — Whenever a land you control enters, Ambrosia Whiteheart gets +1/+0 until end of turn.

## Exhibition Magician
{2}{R} — Creature — Human Wizard — 2/1 — common
When this creature enters, choose one —
• Create a 1/1 green and white Citizen creature token.
• Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Hired Giant
{3}{R} — Creature — Giant — 4/4 — uncommon
When this creature enters, each other player may search their library for a land card and put that card onto the battlefield. Then each player who searched their library this way shuffles.

## Springsage Ritual
{3}{G} — Instant — common
Destroy target artifact or enchantment. You gain 4 life.

## Fallow Earth
{2}{G} — Sorcery — uncommon
Put target land on top of its owner's library.

## Manhole Cover
{2} — Artifact — uncommon
Flash (You may cast this spell any time you could cast an instant.)
When this artifact enters, target creature gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)
{2}, Sacrifice this artifact: Target player draws a card.

## Lavacore Elemental
{2}{R} — Creature — Elemental — 5/3 — uncommon
Vanishing 1 (This creature enters with a time counter on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
Whenever a creature you control deals combat damage to a player, put a time counter on this creature.

## Corrupted Harvester
{4}{B}{B} — Creature — Phyrexian Horror — 6/3 — uncommon
{B}, Sacrifice a creature: Regenerate this creature.

## Volshe Tideturner
{1}{U} — Creature — Merfolk Wizard — 1/3 — common
{T}: Add {U}. Spend this mana only to cast an instant or sorcery spell or a kicked spell.

## Beastmaster Ascension
{2}{G} — Enchantment — rare
Whenever a creature you control attacks, you may put a quest counter on this enchantment.
As long as this enchantment has seven or more quest counters on it, creatures you control get +5/+5.

## Volcanic Vision
{5}{R}{R} — Sorcery — rare
Return target instant or sorcery card from your graveyard to your hand. Volcanic Vision deals damage equal to that card's mana value to each creature your opponents control. Exile Volcanic Vision.

## Muse's Encouragement
{4}{U} — Instant — common
Create a 3/3 blue and red Elemental creature token with flying.
Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Final Flourish
{1}{B} — Instant — common
Kicker—Sacrifice an artifact or creature. (You may sacrifice an artifact or creature in addition to any other costs as you cast this spell.)
Target creature gets -2/-2 until end of turn. If this spell was kicked, that creature gets -6/-6 until end of turn instead.

## Survivor of the Unseen
{2}{U} — Creature — Human Wizard — 2/1 — common
Cumulative upkeep {2} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
{T}: Draw two cards, then put a card from your hand on top of your library.

## Tome Scour
{U} — Sorcery — common
Target player mills five cards.

## Jeskai Revelation
{4}{U}{R}{W} — Instant — mythic
Return target spell or permanent to its owner's hand. Jeskai Revelation deals 4 damage to any target. Create two 1/1 white Monk creature tokens with prowess. Draw two cards. You gain 4 life.

## Indulgent Aristocrat
{B} — Creature — Vampire Noble — 1/1 — uncommon
Lifelink
{2}, Sacrifice a creature: Put a +1/+1 counter on each Vampire you control.

## Wurmwall Sweeper
{2} — Artifact — Spacecraft — 2/2 — common
When this Spacecraft enters, surveil 2.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 4+.)
4+ | Flying

## Yore-Tiller Nephilim
{W}{U}{B}{R} — Creature — Nephilim — 2/2 — rare
Whenever this creature attacks, return target creature card from your graveyard to the battlefield tapped and attacking.

## Assassin Den
{3}{U} — Creature — Wall — 2/4 — uncommon
Defender (This creature can't attack.)
{3}{U}: Put a +1/+1 counter on target creature you control. It can't be blocked this turn. Activate only as a sorcery.

## Carrion Imp
{3}{B} — Creature — Imp — 2/3 — common
Flying
When this creature enters, you may exile target creature card from a graveyard. If you do, you gain 2 life.

## Malcolm, Alluring Scoundrel
{1}{U} — Legendary Creature — Siren Pirate — 2/1 — rare
Flash
Flying
Whenever Malcolm deals combat damage to a player, put a chorus counter on it. Draw a card, then discard a card. If there are four or more chorus counters on Malcolm, you may cast the discarded card without paying its mana cost.

## Knight of Dusk
{1}{B}{B} — Creature — Human Knight — 2/2 — uncommon
{B}{B}: Destroy target creature blocking this creature.

## Ceta Sanctuary
{2}{U} — Enchantment — uncommon
At the beginning of your upkeep, if you control a red or green permanent, draw a card, then discard a card. If you control a red permanent and a green permanent, instead draw two cards, then discard a card.

## Devouring Hellion
{2}{R} — Creature — Hellion — 2/2 — uncommon
As this creature enters, you may sacrifice any number of creatures and/or planeswalkers. If you do, it enters with twice that many +1/+1 counters on it.

## Moonstone Eulogist
{3}{B}{B} — Creature — Bat Warlock — 4/4 — rare
Flying
Whenever a creature an opponent controls dies, you create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
Whenever you sacrifice an artifact, put a +1/+1 counter on this creature and you gain 1 life.

## Magnivore
{2}{R}{R} — Creature — Lhurgoyf — */* — rare
Haste (This creature can attack and {T} as soon as it comes under your control.)
Magnivore's power and toughness are each equal to the number of sorcery cards in all graveyards.

## Frog Tongue
{G} — Enchantment — Aura — common
Enchant creature
When this Aura enters, draw a card.
Enchanted creature has reach. (It can block creatures with flying.)

## Q, Stacking the Deck
{2}{R}{R} — Legendary Creature — Q — 4/4 — mythic
When Q enters, shuffle your library, then exile cards from the top of your library until you exile a nonland card. That nonland card gains "Exile a card from your hand: Create a copy of this card. You may cast the copy. Activate only during your turn and only if this card is exiled."

## Tranquil Path
{4}{G} — Sorcery — common
Destroy all enchantments.
Draw a card.

## Silundi Vision // Silundi Isle
{2}{U} — Instant // Land — uncommon
Look at the top six cards of your library. You may reveal an instant or sorcery card from among them and put it into your hand. Put the rest on the bottom of your library in a random order. // This land enters tapped.
{T}: Add {U}.

## Granite Shard
{3} — Artifact — uncommon
{3}, {T} or {R}, {T}: This artifact deals 1 damage to any target.

## Stress Dream
{3}{U}{R} — Instant — uncommon
Stress Dream deals 5 damage to up to one target creature. Look at the top two cards of your library. Put one of those cards into your hand and the other on the bottom of your library.

## Nefarious Lich
{B}{B}{B}{B} — Enchantment — rare
If damage would be dealt to you, exile that many cards from your graveyard instead. If you can't, you lose the game.
If you would gain life, draw that many cards instead.
When this enchantment leaves the battlefield, you lose the game.

## Amped Raptor
{1}{R} — Creature — Dinosaur — 2/1 — uncommon
First strike
When this creature enters, you get {E}{E} (two energy counters). Then if you cast it from your hand, exile cards from the top of your library until you exile a nonland card. You may cast that card by paying an amount of {E} equal to its mana value rather than paying its mana cost.

## Gerrard's Command
{G}{W} — Instant — common
Untap target creature. It gets +3/+3 until end of turn.

## Verdant Sun's Avatar
{5}{G}{G} — Creature — Dinosaur Avatar — 5/5 — rare
Whenever this creature or another creature you control enters, you gain life equal to that creature's toughness.

## Ebonblade Reaper
{2}{B} — Creature — Human Cleric — 1/1 — rare
Whenever this creature attacks, you lose half your life, rounded up.
Whenever this creature deals combat damage to a player, that player loses half their life, rounded up.
Morph {3}{B}{B} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Vedalken Infiltrator
{1}{U} — Creature — Vedalken Rogue — 1/3 — uncommon
This creature can't be blocked.
Metalcraft — This creature gets +1/+0 as long as you control three or more artifacts.

## Valley Flamecaller
{2}{R} — Creature — Lizard Warlock — 3/3 — rare
If a Lizard, Mouse, Otter, or Raccoon you control would deal damage to a permanent or player, it deals that much damage plus 1 instead.

## Gilded Scuttler
{2}{U} — Artifact Creature — Crab — 1/3 — common
This creature can't be blocked.
When this creature enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Urza's Blueprints
{6} — Artifact — rare
Echo {6} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
{T}: Draw a card.

## Eternal Isolation
{1}{W} — Sorcery — uncommon
Put target creature with power 4 or greater on the bottom of its owner's library.

## Torch Gauntlet
{2} — Artifact — Equipment — common
Equipped creature gets +2/+0.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Novice Knight
{W} — Creature — Human Knight — 2/3 — uncommon
Defender (This creature can't attack.)
As long as this creature is enchanted or equipped, it can attack as though it didn't have defender.

## Witching Well
{U} — Artifact — common
When this artifact enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
{3}{U}, Sacrifice this artifact: Draw two cards.

## Reverse the Sands
{6}{W}{W} — Sorcery — rare
Redistribute any number of players' life totals. (Each of those players gets one life total back.)

## Xenobotanist
{1}{G} — Creature — Vulcan Scientist — 1/3 — common
{T}: Add one mana of any color.

## Seismic Elemental
{3}{R}{R} — Creature — Elemental — 4/4 — uncommon
When this creature enters, creatures without flying can't block this turn.

## Ozolith, the Shattered Spire
{1}{G} — Legendary Artifact — rare
If one or more +1/+1 counters would be put on an artifact or creature you control, that many plus one +1/+1 counters are put on it instead.
{1}{G}, {T}: Put a +1/+1 counter on target artifact or creature you control. Activate only as a sorcery.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Induced Amnesia
{2}{U} — Enchantment — rare
When this enchantment enters, target player exiles all cards from their hand face down, then draws that many cards.
When this enchantment is put into a graveyard from the battlefield, return the exiled cards to their owner's hand.

## Claim // Fame
{B} // {1}{R} — Sorcery // Sorcery — uncommon
Return target creature card with mana value 2 or less from your graveyard to the battlefield. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Target creature gets +2/+0 and gains haste until end of turn.

## Cryotheory Adept
{1}{U} — Creature — Human Wizard — 2/1 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
{3}{U}, Exile this card from your graveyard: Tap target creature and put a stun counter on it. Activate only as a sorcery. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Spike Weaver
{2}{G}{G} — Creature — Spike — 0/0 — rare
This creature enters with three +1/+1 counters on it.
{2}, Remove a +1/+1 counter from this creature: Put a +1/+1 counter on target creature.
{1}, Remove a +1/+1 counter from this creature: Prevent all combat damage that would be dealt this turn.

## Longhorn Sharpshooter
{2}{R} — Creature — Minotaur Rogue — 3/3 — uncommon
Reach
When this card becomes plotted, it deals 2 damage to any target.
Plot {3}{R} (You may pay {3}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Soultether Golem
{2} — Artifact Creature — Golem — 3/3 — uncommon
Vanishing 1 (This creature enters with a time counter on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
Whenever another creature you control enters, put a time counter on this creature.

## Altanak, the Thrice-Called
{5}{G}{G} — Legendary Creature — Insect Beast — 9/9 — uncommon
Trample
Whenever Altanak becomes the target of a spell or ability an opponent controls, draw a card.
{1}{G}, Discard this card: Return target land card from your graveyard to the battlefield tapped.

## Toddler's Rage
{1}{R} — Enchantment — Aura — rare
Flash
Enchant creature
Enchanted creature gets +2/+1 and has tantrum. (It's like trample but for blocking.)

## Retrieve the Esper
{3}{U} — Sorcery — common
Create a 3/3 blue Robot Warrior artifact creature token. Then if this spell was cast from a graveyard, put two +1/+1 counters on that token.
Flashback {5}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Trelane, Squire of Gothos
{5}{U} — Legendary Creature — Q — 4/5 — rare
Vigilance (Attacking doesn't cause this creature to tap.)
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
Trelane can't be blocked.

## Ral, Monsoon Mage // Ral, Leyline Prodigy
{1}{R} — Legendary Creature — Human Wizard // Legendary Planeswalker — Ral — 1/3 — mythic
Instant and sorcery spells you cast cost {1} less to cast.
Whenever you cast an instant or sorcery spell during your turn, flip a coin. If you lose the flip, Ral deals 1 damage to you. If you win the flip, you may exile Ral. If you do, return him to the battlefield transformed under his owner's control. // Ral enters with an additional loyalty counter on him for each instant and sorcery spell you've cast this turn.
+1: Until your next turn, instant and sorcery spells you cast cost {1} less to cast.
−2: Ral deals 2 damage divided as you choose among one or two targets. Draw a card if you control a blue permanent other than Ral.
−8: Exile the top eight cards of your library. You may cast instant and sorcery spells from among them this turn without paying their mana costs.

## Talas Warrior
{1}{U}{U} — Creature — Human Pirate Warrior — 2/2 — rare
This creature can't be blocked.

## Murasa Ranger
{3}{G} — Creature — Human Warrior Ranger — 3/3 — uncommon
Landfall — Whenever a land you control enters, you may pay {3}{G}. If you do, put two +1/+1 counters on this creature.

## In the Trenches
{1}{W}{W} — Enchantment — mythic
Creatures you control get +1/+1.
{5}{W}: Exile target nonland permanent you don't control until this enchantment leaves the battlefield. Activate only as a sorcery and only once.

## Faithful Squire // Kaiso, Memory of Loyalty
{1}{W}{W} — Creature — Human Soldier // Legendary Creature — Spirit — 2/2 — uncommon
Whenever you cast a Spirit or Arcane spell, you may put a ki counter on this creature.
At the beginning of the end step, if there are two or more ki counters on this creature, you may flip it. // Flying
Remove a ki counter from Kaiso: Prevent all damage that would be dealt to target creature this turn.

## Icetill Explorer
{2}{G}{G} — Creature — Insect Scout — 2/4 — rare
You may play an additional land on each of your turns.
You may play lands from your graveyard.
Landfall — Whenever a land you control enters, mill a card.

## Strixhaven Stadium
{3} — Artifact — rare
{T}: Add {C}. Put a point counter on this artifact.
Whenever a creature deals combat damage to you, remove a point counter from this artifact.
Whenever a creature you control deals combat damage to an opponent, put a point counter on this artifact. Then if it has ten or more point counters on it, remove them all and that player loses the game.

## Molten Influence
{1}{R} — Instant — rare
Counter target instant or sorcery spell unless its controller has Molten Influence deal 4 damage to them.

## Rith, the Awakener
{3}{R}{G}{W} — Legendary Creature — Dragon — 6/6 — rare
Flying
Whenever Rith deals combat damage to a player, you may pay {2}{G}. If you do, choose a color, then create a 1/1 green Saproling creature token for each permanent of that color.

## Flicker of Fate
{1}{W} — Instant — common
Exile target creature or enchantment, then return it to the battlefield under its owner's control.

## Realm Razer
{3}{R}{G}{W} — Creature — Beast — 4/2 — rare
When this creature enters, exile all lands.
When this creature leaves the battlefield, return the exiled cards to the battlefield tapped under their owners' control.

## Vindictive Lich
{3}{B} — Creature — Zombie Wizard — 4/1 — rare
When this creature dies, choose one or more. Each mode must target a different player.
• Target opponent sacrifices a creature of their choice.
• Target opponent discards two cards.
• Target opponent loses 5 life.

## Callow Jushi // Jaraku the Interloper
{1}{U}{U} — Creature — Human Wizard // Legendary Creature — Spirit — 2/2 — uncommon
Whenever you cast a Spirit or Arcane spell, you may put a ki counter on this creature.
At the beginning of the end step, if there are two or more ki counters on this creature, you may flip it. // Remove a ki counter from Jaraku: Counter target spell unless its controller pays {2}.

## Bamboozle
{2}{U} — Sorcery — uncommon
Target player reveals the top four cards of their library. You choose two of those cards and put them into that player's graveyard. Put the rest on top of their library in any order.

## Sunbond
{3}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has "Whenever you gain life, put that many +1/+1 counters on this creature."

## Lifecraft Cavalry
{4}{G} — Creature — Elf Warrior — 4/4 — common
Trample
Revolt — This creature enters with two +1/+1 counters on it if a permanent left the battlefield under your control this turn.

## Fissure Wizard
{1}{R} — Creature — Goblin Wizard — 2/1 — common
When this creature enters, you may discard a card. If you do, draw a card.

## Anathemancer
{1}{B}{R} — Creature — Zombie Wizard — 2/2 — uncommon
When this creature enters, it deals damage to target player equal to the number of nonbasic lands that player controls.
Unearth {5}{B}{R} ({5}{B}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## This Town Ain't Big Enough
{4}{U} — Instant — uncommon
This spell costs {3} less to cast if it targets a permanent you control.
Return up to two target nonland permanents to their owners' hands.

## Dawn's Truce
{1}{W} — Instant — rare
Gift a card (You may promise an opponent a gift as you cast this spell. If you do, they draw a card before its other effects.)
You and permanents you control gain hexproof until end of turn. If the gift was promised, permanents you control also gain indestructible until end of turn.

## Necropolis
{5} — Artifact Creature — Wall — 0/1 — uncommon
Defender (This creature can't attack.)
Exile a creature card from your graveyard: Put X +0/+1 counters on this creature, where X is the exiled card's mana value.

## Bellowing Elk
{3}{G} — Creature — Elk — 4/2 — common
As long as you had another creature enter the battlefield under your control this turn, this creature has trample and indestructible.

## Gimli, Mournful Avenger
{1}{R}{G} — Legendary Creature — Dwarf Warrior — 3/2 — rare
Gimli has indestructible as long as two or more creatures died under your control this turn.
Whenever another creature you control dies, put a +1/+1 counter on Gimli. When this ability resolves for the third time this turn, Gimli fights up to one target creature you don't control.

## Thieves' Guild Enforcer
{B} — Creature — Human Rogue — 1/1 — rare
Flash
Whenever this creature or another Rogue you control enters, each opponent mills two cards.
As long as an opponent has eight or more cards in their graveyard, this creature gets +2/+1 and has deathtouch.

## Kairi, the Swirling Sky
{4}{U}{U} — Legendary Creature — Dragon Spirit — 6/6 — mythic
Flying, ward {3}
When Kairi dies, choose one —
• Return any number of target nonland permanents with total mana value 6 or less to their owners' hands.
• Mill six cards, then return up to two instant and/or sorcery cards from your graveyard to your hand.

## Chime of Night
{1}{B} — Enchantment — Aura — common
Enchant creature
When this Aura is put into a graveyard from the battlefield, destroy target nonblack creature.

## Keeper of the Quiet Hour
{3} — Artifact Creature — Chimera — 3/2 — common
When this creature enters, empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

## Ogre Marauder
{1}{B}{B} — Creature — Ogre Warrior — 3/1 — uncommon
Whenever this creature attacks, it gains "this creature can't be blocked" until end of turn unless defending player sacrifices a creature of their choice.

## Ghitu Journeymage
{2}{R} — Creature — Human Wizard — 3/2 — common
When this creature enters, if you control another Wizard, this creature deals 2 damage to each opponent.

## Windrider Wizard
{2}{U} — Creature — Human Wizard — 2/2 — common
Flying
Whenever you cast an instant, sorcery, or Wizard spell, you may draw a card. If you do, discard a card.

## Vision Skeins
{1}{U} — Instant — common
Each player draws two cards.

## Eyeblight Cullers
{4}{B} — Creature — Elf Warrior — 3/3 — common
When this creature dies, create three 1/1 green Elf Warrior creature tokens, then mill three cards. (Put the top three cards of your library into your graveyard.)

## Shaleskin Bruiser
{6}{R} — Creature — Beast — 4/4 — uncommon
Trample
Whenever this creature attacks, it gets +3/+0 until end of turn for each other attacking Beast.

## Hagra Sharpshooter
{2}{B} — Creature — Human Assassin Ally — 2/2 — uncommon
{4}{B}: Target creature gets -1/-1 until end of turn.

## Machine Man, Model X-51
{4} — Legendary Artifact Creature — Robot Hero — 2/3 — uncommon
Whenever you cast a noncreature spell, put a +1/+1 counter on Machine Man and he gains flying until end of turn.

## Dragon Tempest
{1}{R} — Enchantment — uncommon
Whenever a creature you control with flying enters, it gains haste until end of turn.
Whenever a Dragon you control enters, it deals X damage to any target, where X is the number of Dragons you control.

## Fervent Charge
{1}{R}{W}{B} — Enchantment — rare
Whenever a creature you control attacks, it gets +2/+2 until end of turn.

## Genesis Chamber
{2} — Artifact — uncommon
Whenever a nontoken creature enters, if this artifact is untapped, that creature's controller creates a 1/1 colorless Myr artifact creature token.

## Embereth Paladin
{3}{R} — Creature — Human Knight — 4/1 — common
Haste
Adamant — If at least three red mana was spent to cast this spell, this creature enters with a +1/+1 counter on it.

## Kitsune Bonesetter
{2}{W} — Creature — Fox Cleric — 0/1 — common
{T}: Prevent the next 3 damage that would be dealt to target creature this turn. Activate only if you have more cards in hand than each opponent.

## Root Greevil
{3}{G} — Creature — Beast — 2/3 — common
{2}{G}, {T}, Sacrifice this creature: Destroy all enchantments of the color of your choice.

## Werewhat
{3}{G} — Creature — Werewolf — 4/3 — rare
Daybound
As Werewhat enters the battlefield, you may exile a creature card from your graveyard or hand. If you do, that card becomes this creature's back face and that back face has nightbound. If you exiled a card from your hand this way, draw a card.

## Survive the Night
{2}{W} — Instant — common
Target creature gets +1/+0 and gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)
Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Wrath of Leknif
{1}{W}{W}{U} — Sorcery — rare
Destroy all creatures. They can't be regenerated. Untap up to four lands you control.

## Twinblade Blessing
{1}{W}{W} — Enchantment — Aura — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Enchant creature
Enchanted creature has double strike. (It deals both first-strike and regular combat damage.)

## Sunstar Lightsmith
{3}{W} — Creature — Human Artificer — 3/3 — uncommon
Whenever you cast your second spell each turn, put a +1/+1 counter on this creature and draw a card.

## Fountain of Renewal
{1} — Artifact — uncommon
At the beginning of your upkeep, you gain 1 life.
{3}, Sacrifice this artifact: Draw a card.

## Get Lost
{1}{W} — Instant — rare
Destroy target creature, enchantment, or planeswalker. Its controller creates two Map tokens. (They're artifacts with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")

## Brotherhood Outcast
{2}{W} — Creature — Human Soldier — 3/2 — uncommon
When this creature enters, choose one —
• Return target Aura or Equipment card with mana value 3 or less from your graveyard to the battlefield.
• Put a shield counter on target creature. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)

## Mogg War Marshal
{1}{R} — Creature — Goblin Warrior — 1/1 — common
Echo {1}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature enters or dies, create a 1/1 red Goblin creature token.

## Song of Creation
{1}{G}{U}{R} — Enchantment — rare
You may play an additional land on each of your turns.
Whenever you cast a spell, draw two cards.
At the beginning of your end step, discard your hand.

## Revenge of the Drowned
{3}{U} — Instant — common
Target creature's owner puts it on their choice of the top or bottom of their library. You create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.)

## Warteye Witch
{2}{B} — Creature — Goblin Shaman — 3/2 — common
Whenever this creature or another creature you control dies, scry 1.

## Sundering Titan
{8} — Artifact Creature — Golem — 7/10 — rare
When this creature enters or leaves the battlefield, choose a land of each basic land type, then destroy those lands.

## Dragoon's Wyvern
{2}{U} — Creature — Drake — 2/1 — common
Flying
When this creature enters, create a 1/1 colorless Hero creature token.

## Leyline of Hope
{2}{W}{W} — Enchantment — rare
If this card is in your opening hand, you may begin the game with it on the battlefield.
If you would gain life, you gain that much life plus 1 instead.
As long as you have at least 7 life more than your starting life total, creatures you control get +2/+2.

## Unidentified Hovership
{1}{W}{W} — Artifact — Vehicle — 2/2 — rare
Flying
When this Vehicle enters, exile up to one target creature with toughness 5 or less.
When this Vehicle leaves the battlefield, the exiled card's owner manifests dread.
Crew 1

## Awaken the Sleeper
{3}{R} — Sorcery — uncommon
Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn. If it's equipped, you may destroy all Equipment attached to that creature.

## Marvo, Deep Operative
{3}{U}{B} — Legendary Creature — Octopus Rogue — 1/8 — mythic
Whenever Marvo attacks, clash with defending player. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)
Whenever you win a clash, draw a card. Then you may cast a spell from your hand with mana value 8 or less without paying its mana cost.

## Fiend Hunter
{1}{W}{W} — Creature — Human Cleric — 1/3 — uncommon
When this creature enters, you may exile another target creature.
When this creature leaves the battlefield, return the exiled card to the battlefield under its owner's control.

## Icatian Moneychanger
{W} — Creature — Human — 0/2 — common
This creature enters with three credit counters on it.
When this creature enters, it deals 3 damage to you.
At the beginning of your upkeep, put a credit counter on this creature.
Sacrifice this creature: You gain 1 life for each credit counter on this creature. Activate only during your upkeep.

## Kirtar's Wrath
{4}{W}{W} — Sorcery — uncommon
Destroy all creatures. They can't be regenerated.
Threshold — If there are seven or more cards in your graveyard, instead destroy all creatures, then create two 1/1 white Spirit creature tokens with flying. Creatures destroyed this way can't be regenerated.

## Tamiyo, the Moon Sage
{3}{U}{U} — Legendary Planeswalker — Tamiyo — mythic
+1: Tap target permanent. It doesn't untap during its controller's next untap step.
−2: Draw a card for each tapped creature target player controls.
−8: You get an emblem with "You have no maximum hand size" and "Whenever a card is put into your graveyard from anywhere, you may return it to your hand."

## Screaming Fury
{2}{R} — Sorcery — common
Target creature gets +5/+0 and gains haste until end of turn.

## Kaito, Dancing Shadow
{2}{U}{B} — Legendary Planeswalker — Kaito — rare
Whenever one or more creatures you control deal combat damage to a player, you may return one of them to its owner's hand. If you do, you may activate loyalty abilities of Kaito twice this turn rather than only once.
+1: Up to one target creature can't attack or block until your next turn.
0: Draw a card.
−2: Create a 2/2 colorless Drone artifact creature token with deathtouch and "When this token leaves the battlefield, each opponent loses 2 life and you gain 2 life."

## Jarad, Golgari Lich Lord
{B}{B}{G}{G} — Legendary Creature — Zombie Elf — 2/2 — mythic
Jarad gets +1/+1 for each creature card in your graveyard.
{1}{B}{G}, Sacrifice another creature: Each opponent loses life equal to the sacrificed creature's power.
Sacrifice a Swamp and a Forest: Return this card from your graveyard to your hand.

## Counterbore
{3}{U}{U} — Instant — rare
Counter target spell. Search its controller's graveyard, hand, and library for all cards with the same name as that spell and exile them. Then that player shuffles.

## Blighted Gorge
(no cost) — Land — uncommon
{T}: Add {C}.
{4}{R}, {T}, Sacrifice this land: It deals 2 damage to any target.

## Geometer's Arthropod
{G}{U} — Creature — Fractal Crab — 1/4 — rare
Whenever you cast a spell with {X} in its mana cost, look at the top X cards of your library. Put one of them into your hand and the rest on the bottom of your library in a random order.

## Desperate Measures
{B} — Instant — uncommon
Target creature gets +1/-1 until end of turn. When it dies under your control this turn, draw two cards.

## Thundering Spineback
{5}{G}{G} — Creature — Dinosaur — 5/5 — uncommon
Other Dinosaurs you control get +1/+1.
{5}{G}: Create a 3/3 green Dinosaur creature token with trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Fledgling Griffin
{1}{W} — Creature — Griffin — 2/2 — common
Landfall — Whenever a land you control enters, this creature gains flying until end of turn.

## Survival Cache
{2}{W} — Sorcery — common
You gain 2 life. Then if you have more life than an opponent, draw a card.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Jet, Freedom Fighter
{2}{R/W}{R/W}{R/W} — Legendary Creature — Human Rebel Ally — 3/1 — uncommon
When Jet enters, he deals damage equal to the number of creatures you control to target creature an opponent controls.
When Jet dies, put a +1/+1 counter on each of up to two target creatures.

## Ravenous Harpy
{2}{B} — Creature — Harpy — 1/2 — uncommon
Flying
{1}, Sacrifice another creature: Put a +1/+1 counter on this creature.

## Veteran Dungeoneer
{3}{W} — Creature — Human Warrior — 3/4 — common
When this creature enters, venture into the dungeon. (Enter the first room or advance to the next room.)

## Wanderer's Strike
{4}{W} — Sorcery — common
Exile target creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Elspeth's Nightmare
{2}{B} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Destroy target creature an opponent controls with power 2 or less.
II — Target opponent reveals their hand. You choose a noncreature, nonland card from it. That player discards that card.
III — Exile target opponent's graveyard.

## Pink Horror
{3}{U}{R} — Creature — Demon Horror — 4/4 — rare
Coruscating Flames — Whenever you cast an instant or sorcery spell, this creature deals 2 damage to any target.
Split — When this creature dies, create two 2/2 blue and red Demon Horror creature tokens named Blue Horror with "Whenever you cast an instant or sorcery spell, this token deals 1 damage to any target."

## Quicksilver, Speedster
{3}{U}{R} — Legendary Creature — Mutant Hero — 3/4 — rare
Flash
Double strike, haste
As long as Quicksilver is tapped, you may cast spells as though they had flash.

## Arachnoform
{1}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2, has reach, and is every creature type.

## Bogardan Hellkite
{6}{R}{R} — Creature — Dragon — 5/5 — mythic
Flash
Flying
When this creature enters, it deals 5 damage divided as you choose among any number of targets.

## Spirit en-Dal
{2}{W} — Creature — Spirit — 2/1 — uncommon
Shadow (This creature can block or be blocked by only creatures with shadow.)
Forecast — {1}{W}, Reveal this creature from your hand: Target creature gains shadow until end of turn. (Activate only during your upkeep and only once each turn.)

## Faith's Reward
{3}{W} — Instant — rare
Return to the battlefield all permanent cards in your graveyard that were put there from the battlefield this turn.

## Megaton's Fate
{5}{R} — Sorcery — rare
Choose one —
• Disarm — Destroy target artifact. Create four Treasure tokens.
• Detonate — Megaton's Fate deals 8 damage to each creature. Each player gets four rad counters.

## Cephalid Broker
{3}{U} — Creature — Octopus — 2/2 — uncommon
{T}: Target player draws two cards, then discards two cards.

## Domri, Chaos Bringer
{2}{R}{G} — Legendary Planeswalker — Domri — mythic
+1: Add {R} or {G}. If that mana is spent on a creature spell, it gains riot. (It enters with your choice of a +1/+1 counter or haste.)
−3: Look at the top four cards of your library. You may reveal up to two creature cards from among them and put them into your hand. Put the rest on the bottom of your library in a random order.
−8: You get an emblem with "At the beginning of each end step, create a 4/4 red and green Beast creature token with trample."

## Faerie Seer
{U} — Creature — Faerie Wizard — 1/1 — common
Flying
When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Lurking Green Dragon
{3}{G} — Creature — Dragon — 4/4 — common
Flying
This creature can't attack unless defending player controls a creature with flying.

## The One Ring
{4} — Legendary Artifact — mythic
Indestructible
When The One Ring enters, if you cast it, you gain protection from everything until your next turn.
At the beginning of your upkeep, you lose 1 life for each burden counter on The One Ring.
{T}: Put a burden counter on The One Ring, then draw a card for each burden counter on The One Ring.

## Bob, Reluctant HYDRA Agent
{1}{B} — Legendary Creature — Human Coward Villain — 2/2 — uncommon
Whenever Bob attacks alone, return him to his owner's hand. If you do, each opponent loses 2 life and you gain 2 life.

## Vedalken Dismisser
{5}{U} — Creature — Vedalken Wizard — 2/2 — common
When this creature enters, put target creature on top of its owner's library.

## Quirion Dryad
{1}{G} — Creature — Dryad — 1/1 — uncommon
Whenever you cast a spell that's white, blue, black, or red, put a +1/+1 counter on this creature.

## Daru Stinger
{3}{W} — Creature — Soldier — 1/1 — common
Amplify 1 (As this creature enters, put a +1/+1 counter on it for each Soldier card you reveal in your hand.)
{T}: This creature deals damage equal to the number of +1/+1 counters on it to target attacking or blocking creature.
