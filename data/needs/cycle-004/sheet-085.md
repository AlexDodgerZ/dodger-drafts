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

## Mystic Skull // Mystic Monstrosity
{2} — Artifact // Artifact Creature — Construct — uncommon
{1}, {T}: Add one mana of any color.
{5}, {T}: Transform this artifact. // Lands you control have "{T}: Add one mana of any color."

## Blossoming Calm
{W} — Instant — uncommon
You gain hexproof until your next turn. You gain 2 life.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Terror of the Peaks
{3}{R}{R} — Creature — Dragon — 5/4 — mythic
Flying
Spells your opponents cast that target this creature cost an additional 3 life to cast.
Whenever another creature you control enters, this creature deals damage equal to that creature's power to any target.

## Vivien's Jaguar
{2}{G} — Creature — Cat Spirit — 3/2 — uncommon
Reach (This creature can block creatures with flying.)
{2}{G}: Return this card from your graveyard to your hand. Activate only if you control a Vivien planeswalker.

## Primaris Chaplain
{2}{W}{B} — Creature — Astartes Cleric — 3/3 — uncommon
Battle cry (Whenever this creature attacks, each other attacking creature gets +1/+0 until end of turn.)
Rosarius — Whenever this creature attacks, it gains indestructible until end of turn.

## Befuddle
{2}{U} — Instant — common
Target creature gets -4/-0 until end of turn.
Draw a card.

## Optimus Prime, Hero // Optimus Prime, Autobot Leader
{3}{U}{R}{W} — Legendary Artifact Creature — Robot // Legendary Artifact — Vehicle — 4/8 — mythic
More Than Meets the Eye {2}{U}{R}{W} (You may cast this card converted for {2}{U}{R}{W}.)
At the beginning of each end step, bolster 1. (Choose a creature with the least toughness among creatures you control and put a +1/+1 counter on it.)
When Optimus Prime dies, return it to the battlefield converted under its owner's control. // Living metal (During your turn, this Vehicle is also a creature.)
Trample
Whenever you attack, bolster 2. The chosen creature gains trample until end of turn. When that creature deals combat damage to a player this turn, convert Optimus Prime.

## Thundermaw Hellkite
{3}{R}{R} — Creature — Dragon — 5/5 — mythic
Flying
Haste (This creature can attack and {T} as soon as it comes under your control.)
When this creature enters, it deals 1 damage to each creature with flying your opponents control. Tap those creatures.

## Lightning Coils
{3} — Artifact — rare
Whenever a nontoken creature you control dies, put a charge counter on this artifact.
At the beginning of your upkeep, if this artifact has five or more charge counters on it, remove all of them from it and create that many 3/1 red Elemental creature tokens with haste. Exile them at the beginning of the next end step.

## Faerie Trickery
{1}{U}{U} — Kindred Instant — Faerie — common
Counter target non-Faerie spell. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.

## Blaze
{X}{R} — Sorcery — uncommon
Blaze deals X damage to any target.

## Dance with Calamity
{7}{R} — Sorcery — rare
Shuffle your library. As many times as you choose, you may exile the top card of your library. If the total mana value of the cards exiled this way is 13 or less, you may cast any number of spells from among those cards without paying their mana costs.

## Fertile Imagination
{2}{G}{G} — Sorcery — uncommon
Choose a card type. Target opponent reveals their hand. Create two 1/1 green Saproling creature tokens for each card of the chosen type revealed this way. (Artifact, battle, creature, enchantment, instant, kindred, land, planeswalker, and sorcery are card types.)

## Shrapnel Slinger
{1}{R} — Artifact Creature — Phyrexian Beast — 2/2 — common
When this creature enters, you may sacrifice a creature. When you do, destroy target artifact an opponent controls.

## Mana Chains
{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature has "Cumulative upkeep {1}." (At the beginning of its controller's upkeep, that player puts an age counter on it, then sacrifices it unless they pay its upkeep cost for each age counter on it.)

## Eternal Scourge
{3} — Creature — Eldrazi Horror — 3/3 — rare
You may cast this card from exile.
When this creature becomes the target of a spell or ability an opponent controls, exile this creature.

## Roadside Blowout
{2}{U} — Sorcery — uncommon
This spell costs {2} less to cast if it targets a permanent with mana value 1.
Return target creature or Vehicle an opponent controls to its owner's hand.
Draw a card.

## Ghostly Wings
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1 and has flying.
Discard a card: Return enchanted creature to its owner's hand.

## Treeshaker Chimera
{5}{G}{G} — Creature — Chimera — 8/5 — rare
All creatures able to block this creature do so.
When this creature dies, draw three cards.

## Zuran Orb
{0} — Artifact — uncommon
Sacrifice a land: You gain 2 life.

## Alistair, the Brigadier
{1}{G}{W}{U} — Legendary Creature — Human Soldier — 3/3 — rare
Whenever you cast a historic spell, create a 1/1 white Soldier creature token. (Artifacts, legendaries, and Sagas are historic.)
Whenever Alistair attacks, you may pay {8}. If you do, creatures you control get +X/+X until end of turn, where X is the number of historic permanents you control.

## Slice and Dice
{4}{R}{R} — Sorcery — uncommon
Slice and Dice deals 4 damage to each creature.
Cycling {2}{R} ({2}{R}, Discard this card: Draw a card.)
When you cycle this card, you may have it deal 1 damage to each creature.

## Strangling Spores
{3}{B} — Instant — common
Target creature gets -3/-3 until end of turn.

## Starting Town NPC
{2}{G} — Creature — Human Peasant — 3/3 — rare
Each creature card in your hand has a {1}{G} Adventure sorcery named Fetch Herbs with "You gain 2 life." (You may cast it as the Adventure for {1}{G}. Then exile it, and you may cast the creature later from exile.)
Each creature card you cast from exile enters the battlefield with an additional +1/+1 counter on it.

## Wingbeat Warrior
{2}{W} — Creature — Bird Soldier Warrior — 2/1 — common
Flying
Morph {2}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, target creature gains first strike until end of turn.

## Flamespeaker Adept
{2}{R} — Creature — Human Shaman — 2/3 — uncommon
Whenever you scry, this creature gets +2/+0 and gains first strike until end of turn.

## Scourge of Skola Vale
{2}{G} — Creature — Hydra — 0/0 — rare
Trample
This creature enters with two +1/+1 counters on it.
{T}, Sacrifice another creature: Put a number of +1/+1 counters on this creature equal to the sacrificed creature's toughness.

## Kaseto, Orochi Archmage
{1}{G}{U} — Legendary Creature — Snake Wizard — 2/2 — mythic
{G}{U}: Target creature can't be blocked this turn. If that creature is a Snake, it gets +2/+2 until end of turn.

## Aquatic Alchemist // Bubble Up
{1}{U} // {2}{U} — Creature — Elemental // Sorcery — Adventure — 1/3 — common
Whenever you cast your first instant or sorcery spell each turn, this creature gets +2/+0 until end of turn. // Put target instant or sorcery card from your graveyard on top of your library. (Then exile this card. You may cast the creature later from exile.)

## Dragonback Assault
{3}{G}{U}{R} — Enchantment — mythic
When this enchantment enters, it deals 3 damage to each creature and each planeswalker.
Landfall — Whenever a land you control enters, create a 4/4 red Dragon creature token with flying.

## Aerial Predation
{2}{G} — Instant — common
Destroy target creature with flying. You gain 2 life.

## Radagast, Wizard of Wilds
{2}{G}{U} — Legendary Creature — Avatar Wizard — 3/5 — rare
Ward {1}
Beasts and Birds you control have ward {1}.
Whenever you cast a spell with mana value 5 or greater, choose one —
• Create a 3/3 green Beast creature token.
• Create a 2/2 blue Bird creature token with flying.

## Silver Sable, Mercenary Leader
{2}{W} — Legendary Creature — Human Mercenary Hero — 2/3 — uncommon
When Silver Sable enters, put a +1/+1 counter on another target creature.
Whenever Silver Sable attacks, target modified creature you control gains lifelink until end of turn. (Equipment, Auras you control, and counters are modifications.)

## Molly Hayes, Runaway
{2}{R} — Legendary Creature — Mutant Hero — 3/3 — common
Power-up — {5}{R}: Put two +1/+1 counters on Molly Hayes. Exile the top card of your library. Until the end of your next turn, you may play that card. (Activate each power-up ability only once. Reduce the cost by her mana cost if she entered this turn.)

## Fraying Sanity
{2}{U} — Enchantment — Aura Curse — rare
Enchant player
At the beginning of each end step, enchanted player mills X cards, where X is the number of cards put into their graveyard from anywhere this turn.

## Nightscape Familiar
{1}{B} — Creature — Zombie — 1/1 — common
Blue spells and red spells you cast cost {1} less to cast.
{1}{B}: Regenerate this creature.

## Deadeye Plunderers
{3}{U}{B} — Creature — Human Pirate — 3/3 — uncommon
This creature gets +1/+1 for each artifact you control.
{2}{U}{B}: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Underworld Connections
{1}{B}{B} — Enchantment — Aura — rare
Enchant land
Enchanted land has "{T}, Pay 1 life: Draw a card."

## Improvised Armor
{3}{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+5.
Cycling {3} ({3}, Discard this card: Draw a card.)

## Bloodrock Cyclops
{2}{R} — Creature — Cyclops — 3/3 — common
This creature attacks each combat if able.

## My Precious // Allure of Power
{3} // {1}{B} — Legendary Artifact — Equipment // Instant — Adventure — rare
Equipped creature has hexproof and can't be blocked.
Equip—{2}, Pay 2 life. // As an additional cost to cast this spell, sacrifice a creature.
Draw two cards.

## Deadly Precision
{B} — Sorcery — common
As an additional cost to cast this spell, pay {4} or sacrifice an artifact or creature.
Destroy target creature.

## Federation Probe
{U} — Artifact Creature — Construct — 1/1 — common
Flying
When this creature enters, choose one —
• Target creature gets +1/+1 until end of turn.
• Surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Mistform Mask
{1}{U} — Enchantment — Aura — common
Enchant creature
{1}: Enchanted creature becomes the creature type of your choice until end of turn.

## Brainstorm
{U} — Instant — common
Draw three cards, then put two cards from your hand on top of your library in any order.

## Proft, Consulting Detective
{1}{U} — Legendary Creature — Human Detective — 2/2 — uncommon
Whenever you scry or surveil, you may pay {2}. If you do, put a +1/+1 counter on Proft and draw a card. (Draw after you scry or surveil.)

## Surtland Frostpyre
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {R}.
{2}{U}{U}{R}, {T}, Sacrifice this land: Scry 2. This land deals 2 damage to each creature. Activate only as a sorcery.

## Skyshroud Claim
{3}{G} — Sorcery — common
Search your library for up to two Forest cards, put them onto the battlefield, then shuffle.

## Nightmare Sower
{3}{B} — Creature — Faerie Assassin — 2/3 — uncommon
Flying, lifelink
Whenever you cast a spell during an opponent's turn, put a -1/-1 counter on up to one target creature.

## Sunpearl Kirin
{1}{W} — Creature — Kirin — 2/1 — uncommon
Flash
Flying
When this creature enters, return up to one other target nonland permanent you control to its owner's hand. If it was a token, draw a card.

## Zhang Liao, Hero of Hefei
{4}{B}{B} — Legendary Creature — Human Soldier — 3/3 — rare
Whenever Zhang Liao deals damage to an opponent, that opponent discards a card.

## Ezuri's Brigade
{2}{G}{G} — Creature — Elf Warrior — 4/4 — rare
Metalcraft — As long as you control three or more artifacts, this creature gets +4/+4 and has trample.

## Aura Flux
{2}{U} — Enchantment — common
Other enchantments have "At the beginning of your upkeep, sacrifice this enchantment unless you pay {2}."

## Dire Fleet Daredevil
{1}{R} — Creature — Human Pirate — 2/1 — rare
First strike
When this creature enters, exile target instant or sorcery card from an opponent's graveyard. You may cast it this turn, and mana of any type can be spent to cast that spell. If that spell would be put into a graveyard, exile it instead.

## Rogue Elephant
{G} — Creature — Elephant — 3/3 — common
When this creature enters, sacrifice it unless you sacrifice a Forest.

## Horned Stoneseeker
{1}{R} — Creature — Lizard — 2/2 — uncommon
Menace
When this creature enters, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
When this creature leaves the battlefield, sacrifice a Powerstone.

## Stealth Mission
{2}{U} — Sorcery — common
Put two +1/+1 counters on target creature you control. That creature can't be blocked this turn.

## Seeker's Folly
{2}{B} — Sorcery — uncommon
Choose one —
• Target opponent discards two cards.
• Creatures your opponents control get -1/-1 until end of turn.

## Unforgiving One
{2}{B} — Creature — Spirit — 2/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Whenever this creature attacks, return target creature card with mana value X or less from your graveyard to the battlefield, where X is the number of modified creatures you control. (Equipment, Auras you control, and counters are modifications.)

## Spider-Gwen, Free Spirit
{2}{R} — Legendary Creature — Spider Human Hero — 2/3 — common
Reach
Whenever Spider-Gwen becomes tapped, you may discard a card. If you do, draw a card.

## Divine Offering
{1}{W} — Instant — common
Destroy target artifact. You gain life equal to its mana value.

## Sheriff of Safe Passage
{2}{W} — Creature — Human Knight — 0/0 — uncommon
This creature enters with a +1/+1 counter on it plus an additional +1/+1 counter on it for each other creature you control.
Plot {1}{W} (You may pay {1}{W} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Illithid Harvester // Plant Tadpoles
{4}{U} // {X}{U}{U} — Creature — Horror // Sorcery — Adventure — 4/4 — rare
Ceremorphosis — When this creature enters, turn any number of target tapped nontoken creatures face down. They're 2/2 Horror creatures. // Tap X target creatures. They don't untap during their controllers' next untap steps. (Then exile this card. You may cast the creature later from exile.)

## Steelshaper's Gift
{W} — Sorcery — rare
Search your library for an Equipment card, reveal that card, put it into your hand, then shuffle.

## Angrath's Rampage
{B}{R} — Sorcery — uncommon
Choose one —
• Target player sacrifices an artifact of their choice.
• Target player sacrifices a creature of their choice.
• Target player sacrifices a planeswalker of their choice.

## Invasion of the Giants
{U}{R} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Scry 2.
II — Draw a card. Then you may reveal a Giant card from your hand. When you do, this Saga deals 2 damage to target opponent or planeswalker.
III — The next Giant spell you cast this turn costs {2} less to cast.

## Iron-Craw Crusher
{7} — Artifact Creature — Wurm — 4/6 — uncommon
Prototype {2}{G}{G} — 2/5 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
Whenever this creature attacks, target attacking creature gets +X/+0 until end of turn, where X is this creature's power.

## Aerith, Last Ancient
{2}{G}{W} — Legendary Creature — Human Cleric Druid — 3/5 — rare
Lifelink
Raise — At the beginning of your end step, if you gained life this turn, return target creature card from your graveyard to your hand. If you gained 7 or more life this turn, return that card to the battlefield instead.

## ED-E, Lonesome Eyebot
{3} — Legendary Artifact Creature — Robot — 2/1 — rare
Flying
ED-E My Love — Whenever you attack, if the number of attacking creatures is greater than the number of quest counters on ED-E, put a quest counter on it.
{2}, Sacrifice ED-E: Draw a card, then draw an additional card for each quest counter on ED-E.

## Jedit Ojanen, Mercenary
{1}{W}{U} — Legendary Creature — Cat Mercenary — 3/3 — mythic
Whenever Jedit Ojanen or another legendary creature you control enters, you may pay {G}. If you do, create a 2/2 green Cat Warrior creature token with forestwalk. (It can't be blocked as long as defending player controls a Forest.)

## Final Revels
{4}{B} — Sorcery — uncommon
Choose one —
• All creatures get +2/+0 until end of turn.
• All creatures get -0/-2 until end of turn.

## Viashino Sandstalker
{1}{R}{R} — Creature — Lizard Warrior — 4/2 — uncommon
Haste (This creature can attack and {T} as soon as it comes under your control.)
At the beginning of the end step, return this creature to its owner's hand. (Return it only if it's on the battlefield.)

## Shapers' Sanctuary
{G} — Enchantment — rare
Whenever a creature you control becomes the target of a spell or ability an opponent controls, you may draw a card.

## Go Blank
{2}{B} — Sorcery — uncommon
Target player discards two cards. Then exile that player's graveyard.

## Heartmender
{2}{G/W}{G/W} — Creature — Elemental — 2/2 — rare
At the beginning of your upkeep, remove a -1/-1 counter from each creature you control.
Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Spectral Searchlight
{3} — Artifact — uncommon
{T}: Choose a player. That player adds one mana of any color they choose.

## Viper, Cruel Conspirator
{1}{B} — Legendary Creature — Human Assassin Villain — 2/2 — rare
{B}: Target creature that's attacking alone gets +1/+1 until end of turn.
{B}: Target creature that's attacking alone gains your choice of deathtouch or lifelink until end of turn.

## Stonebound Mentor
{1}{R}{W} — Creature — Spirit Advisor — 3/3 — common
Whenever one or more cards leave your graveyard, scry 1.

## Angel's Mercy
{2}{W}{W} — Instant — common
You gain 7 life.

## Nightsnare
{3}{B} — Sorcery — common
Target opponent reveals their hand. You may choose a nonland card from it. If you do, that player discards that card. If you don't, that player discards two cards.

## Inquisitor Greyfax
{1}{W}{U}{B} — Legendary Creature — Human Inquisitor — 3/3 — mythic
Vigilance
Unquestionable Wisdom — Other creatures you control get +1/+0 and have vigilance.
Hunt for Heresy — {1}, {T}: Tap target creature an opponent controls. Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Neerdiv, Devious Diver
{2}{U} — Legendary Creature — Merfolk Rogue — 2/2 — rare
Whenever Neerdiv becomes tapped, target player mills cards equal to its power.
Whenever you cast a spell from your graveyard or activate an ability of a card in your graveyard, draw a card and put a +1/+1 counter on Neerdiv.

## Essence Drain
{4}{B} — Sorcery — common
Essence Drain deals 3 damage to any target and you gain 3 life.

## Splinter, Hamato Yoshi
{1}{B} — Legendary Creature — Mutant Ninja Rat — 1/3 — uncommon
Sneak {B} (You may cast this spell for {B} if you also return an unblocked attacker you control to hand during the declare blockers step. He enters tapped and attacking.)
Menace (This creature can't be blocked except by two or more creatures.)
Other Ninjas you control get +1/+1.

## Overcome
{3}{G}{G} — Sorcery — uncommon
Creatures you control get +2/+2 and gain trample until end of turn. (Each of those creatures can deal excess combat damage to the player or planeswalker it's attacking.)

## Stabbing Pain
{B} — Instant — common
Target creature gets -1/-1 until end of turn. Tap that creature.

## Daring Piracy
{2}{R} — Enchantment — uncommon
At the beginning of combat on your turn, create a 1/1 red Pirate creature token with menace and haste. Exile it at the beginning of the next end step.

## Coalstoke Gearhulk
{1}{B}{B}{R}{R} — Artifact Creature — Construct — 5/4 — mythic
Menace, deathtouch
When this creature enters, put target creature card with mana value 4 or less from a graveyard onto the battlefield under your control with a finality counter on it. That creature gains menace, deathtouch, and haste. At the beginning of your next end step, exile that creature.

## Hulk, Strongest There Is
{2}{G}{G} — Legendary Creature — Gamma Berserker Hero — 3/3 — rare
Trample
Hulk enters with a +1/+1 counter on him.
At the beginning of your upkeep, double the number of +1/+1 counters on each Gamma creature you control.

## Warping Wurm
{2}{G}{U} — Creature — Wurm — 1/1 — rare
Phasing (This phases in or out before you untap during each of your untap steps. While it's phased out, it's treated as though it doesn't exist.)
At the beginning of your upkeep, this creature phases out unless you pay {2}{G}{U}.
Whenever this creature phases in, put a +1/+1 counter on it.

## Carpet of Flowers
{G} — Enchantment — uncommon
At the beginning of each of your main phases, if you haven't added mana with this ability this turn, you may add X mana of any one color, where X is the number of Islands target opponent controls.

## Chaos Moon
{3}{R} — Enchantment — rare
At the beginning of each upkeep, count the number of permanents. If the number is odd, until end of turn, red creatures get +1/+1 and whenever a player taps a Mountain for mana, that player adds an additional {R}. If the number is even, until end of turn, red creatures get -1/-1 and if a player taps a Mountain for mana, that Mountain produces colorless mana instead of any other type.

## Voracious Wurm
{1}{G} — Creature — Wurm — 2/2 — uncommon
This creature enters with X +1/+1 counters on it, where X is the amount of life you've gained this turn.

## Witchstalker
{1}{G}{G} — Creature — Wolf — 3/3 — rare
Hexproof (This creature can't be the target of spells or abilities your opponents control.)
Whenever an opponent casts a blue or black spell during your turn, put a +1/+1 counter on this creature.

## Loxodon Restorer
{4}{W}{W} — Creature — Elephant Cleric — 3/4 — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
When this creature enters, you gain 4 life.

## Flaming Tyrannosaurus
{5}{R}{R} — Creature — Dinosaur — 5/5 — rare
Menace
Paradox — Whenever you cast a spell from anywhere other than your hand, this creature deals 3 damage to any target. Then put a +1/+1 counter on this creature.
When this creature dies, it deals damage equal to its power to each opponent.

## Something Worth Saving
{1}{G} — Instant — common
Mill four cards. You may put a permanent card from among them into your hand. You gain 1 life. (To mill four cards, put the top four cards of your library into your graveyard.)

## Harmonious Grovestrider
{3}{G}{G} — Creature — Beast — */* — uncommon
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
Harmonious Grovestrider's power and toughness are each equal to the number of lands you control.

## Avatar of Slaughter
{6}{R}{R} — Creature — Avatar — 8/8 — rare
All creatures have double strike and attack each combat if able.

## Harnessed Snubhorn
{3}{W} — Creature — Dinosaur — 2/5 — uncommon
Vigilance
Whenever this creature deals combat damage to a player, return target artifact or enchantment card from your graveyard to the battlefield.

## Skyfire Kirin
{2}{R}{R} — Legendary Creature — Kirin Spirit — 3/3 — rare
Flying
Whenever you cast a Spirit or Arcane spell, you may gain control of target creature with that spell's mana value until end of turn.

## Blood Seeker
{1}{B} — Creature — Vampire Shaman — 1/1 — common
Whenever a creature an opponent controls enters, you may have that player lose 1 life.

## Dragon's Hoard
{3} — Artifact — rare
Whenever a Dragon you control enters, put a gold counter on this artifact.
{T}, Remove a gold counter from this artifact: Draw a card.
{T}: Add one mana of any color.

## Venser, Corpse Puppet
{U}{B} — Legendary Creature — Phyrexian Zombie Wizard — 1/3 — rare
Lifelink, toxic 1
Whenever you proliferate, choose one —
• If you don't control a creature named The Hollow Sentinel, create The Hollow Sentinel, a legendary 3/3 colorless Phyrexian Golem artifact creature token.
• Target artifact creature you control gains flying and lifelink until end of turn.

## Captivating Unicorn
{4}{W} — Creature — Unicorn — 4/4 — common
Constellation — Whenever an enchantment you control enters, tap target creature an opponent controls.

## Gallifrey Stands
{4}{W}{U} — Legendary Enchantment — rare
When Gallifrey Stands enters, return all Doctor cards from your graveyard to your hand.
At the beginning of your upkeep, you may put a Doctor creature card from your hand onto the battlefield. Then if you control thirteen or more Doctors, you win the game.

## Merfolk Seastalkers
{3}{U} — Creature — Merfolk Scout — 2/3 — uncommon
Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
{2}{U}: Tap target creature without flying.

## Goblin Artisans
{R} — Creature — Goblin Artificer — 1/1 — uncommon
{T}: Flip a coin. If you win the flip, draw a card. If you lose the flip, counter target artifact spell you control that isn't the target of an ability from another creature named Goblin Artisans.

## Utter End
{2}{W}{B} — Instant — rare
Exile target nonland permanent.

## Shadows' Verdict
{3}{B}{B} — Sorcery — rare
Exile all creatures and planeswalkers with mana value 3 or less from the battlefield and all creature and planeswalker cards with mana value 3 or less from all graveyards.

## Over the Edge
{1}{G} — Sorcery — common
Choose one —
• Destroy target artifact or enchantment.
• Target creature you control explores, then it explores again. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on that creature, then put the card back or put it into your graveyard. Then repeat this process.)

## Traitor's Roar
{4}{B/R} — Sorcery — common
Tap target untapped creature. It deals damage equal to its power to its controller.
Conspire (As you cast this spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose a new target for the copy.)

## Final Death
{4}{B} — Instant — common
Exile target creature.

## Nosy Goblin
{2}{R} — Creature — Goblin — 2/1 — common
{T}, Sacrifice this creature: Destroy target face-down creature.

## Changeling Outcast
{B} — Creature — Shapeshifter — 1/1 — common
Changeling (This card is every creature type.)
This creature can't block and can't be blocked.

## Streambed Aquitects
{1}{U}{U} — Creature — Merfolk Scout — 2/3 — common
{T}: Target Merfolk creature gets +1/+1 and gains islandwalk until end of turn. (It can't be blocked as long as defending player controls an Island.)
{T}: Target land becomes an Island until end of turn.

## Squallmonger
{3}{G} — Creature — Monger — 3/3 — uncommon
{2}: This creature deals 1 damage to each creature with flying and each player. Any player may activate this ability.

## Mythic Proportions
{4}{G}{G}{G} — Enchantment — Aura — rare
Enchant creature
Enchanted creature gets +8/+8 and has trample.

## Crimson Mage
{1}{R} — Creature — Human Shaman — 2/1 — common
{R}: Target creature you control gains haste until end of turn. (It can attack and {T} this turn.)

## Castaway's Despair
{3}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.

## Summon: Anima
{4}{B}{B} — Enchantment Creature — Saga Horror — 4/4 — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I, II, III — Pain — You draw a card and you lose 1 life.
IV — Oblivion — Each opponent sacrifices a creature of their choice and loses 3 life.
Menace

## Ajani, Sleeper Agent
{1}{G}{G/W/P}{W} — Legendary Planeswalker — Ajani — mythic
Compleated ({G/W/P} can be paid with {G}, {W}, or 2 life. If life was paid, this planeswalker enters with two fewer loyalty counters.)
+1: Reveal the top card of your library. If it's a creature or planeswalker card, put it into your hand. Otherwise, you may put it on the bottom of your library.
−3: Distribute three +1/+1 counters among up to three target creatures. They gain vigilance until end of turn.
−6: You get an emblem with "Whenever you cast a creature or planeswalker spell, target opponent gets two poison counters."

## Floating-Dream Zubera
{1}{U} — Creature — Zubera Spirit — 1/2 — common
When this creature dies, draw a card for each Zubera that died this turn.

## Grizzled Outcasts // Krallenhorde Wantons
{4}{G} — Creature — Human Werewolf // Creature — Werewolf — 4/4 — common
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Air-Cult Elemental
{4}{U}{U} — Creature — Elemental — 2/5 — common
Flying
Whirlwind — When this creature enters, return up to one other target creature to its owner's hand.

## Light of Hope
{W} — Instant — common
Choose one —
• You gain 4 life.
• Destroy target enchantment.
• Put a +1/+1 counter on target creature.

## Vitalize
{G} — Instant — common
Untap all creatures you control.

## Radiant Epicure
{4}{B} — Creature — Vampire Wizard — 5/5 — uncommon
Converge — When this creature enters, each opponent loses X life and you gain X life, where X is the number of colors of mana spent to cast this spell.

## Temmet, Vizier of Naktamun
{W}{U} — Legendary Creature — Human Cleric — 2/2 — rare
At the beginning of combat on your turn, target creature token you control gets +1/+1 until end of turn and can't be blocked this turn.
Embalm {3}{W}{U} ({3}{W}{U}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a white Zombie Human Cleric with no mana cost. Embalm only as a sorcery.)

## Bloomvine Regent // Claim Territory
{3}{G}{G} // {2}{G} — Creature — Dragon // Sorcery — Omen — 4/5 — rare
Flying
Whenever this creature or another Dragon you control enters, you gain 3 life. // Search your library for up to two basic Forest cards, reveal them, put one onto the battlefield tapped and the other into your hand, then shuffle. (Also shuffle this card.)

## Way of the Thief
{3}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2.
Enchanted creature can't be blocked as long as you control a Gate.

## Martyrs' Tomb
{2}{W}{B} — Enchantment — uncommon
Pay 2 life: Prevent the next 1 damage that would be dealt to target creature this turn.

## Stadium Tidalmage
{2}{U}{R} — Creature — Djinn Sorcerer — 4/4 — common
Whenever this creature enters or attacks, you may draw a card. If you do, discard a card.

## Karn Liberated
{7} — Legendary Planeswalker — Karn — mythic
+4: Target player exiles a card from their hand.
−3: Exile target permanent.
−14: Restart the game, leaving in exile all non-Aura permanent cards exiled with Karn. Then put those cards onto the battlefield under your control.

## Vedalken Humiliator
{3}{U} — Creature — Vedalken Wizard — 3/4 — rare
Metalcraft — Whenever this creature attacks, if you control three or more artifacts, creatures your opponents control lose all abilities and have base power and toughness 1/1 until end of turn.

## Path to Exile
{W} — Instant — uncommon
Exile target creature. Its controller may search their library for a basic land card, put that card onto the battlefield tapped, then shuffle.

## Demand Answers
{1}{R} — Instant — common
As an additional cost to cast this spell, sacrifice an artifact or discard a card.
Draw two cards.

## Headsplitter
{1}{R} — Artifact — Equipment — common
When this Equipment enters, create a 1/1 black Assassin creature token with menace, then attach this Equipment to it.
Equipped creature gets +1/+0.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Myth Realized
{W} — Enchantment — uncommon
Whenever you cast a noncreature spell, put a lore counter on this enchantment.
{2}{W}: Put a lore counter on this enchantment.
{W}: Until end of turn, this enchantment becomes a Monk Avatar creature in addition to its other types and gains "This creature's power and toughness are each equal to the number of lore counters on it."

## Rally
{W}{W} — Instant — common
Blocking creatures get +1/+1 until end of turn.

## Weed-Pruner Poplar
{4}{B} — Creature — Treefolk Assassin — 3/3 — common
At the beginning of your upkeep, target creature other than this creature gets -1/-1 until end of turn.

## The Stasis Coffin
{3} — Legendary Artifact — rare
{2}, {T}, Exile The Stasis Coffin: You gain protection from everything until your next turn.

## Carapace Forger
{1}{G} — Creature — Elf Artificer — 2/2 — common
Metalcraft — This creature gets +2/+2 as long as you control three or more artifacts.

## Drifter il-Dal
{U} — Creature — Human Wizard — 2/1 — common
Shadow (This creature can block or be blocked by only creatures with shadow.)
At the beginning of your upkeep, sacrifice this creature unless you pay {U}.

## Ruric Thar, Magecrusher
{5}{G}{G} — Legendary Creature — Ogre Warrior — 7/7 — uncommon
This spell can't be countered.
Reach, vigilance, trample
Ruric Thar has hexproof as long as they haven't dealt combat damage yet. (They can't be the target of spells or abilities your opponents control.)

## Ordruun Veteran
{2}{R}{W} — Creature — Minotaur Soldier — 3/1 — uncommon
Battalion — Whenever this creature and at least two other creatures attack, this creature gains double strike until end of turn. (It deals both first-strike and regular combat damage.)

## Terravore
{1}{G}{G} — Creature — Lhurgoyf — */* — uncommon
Trample
Terravore's power and toughness are each equal to the number of land cards in all graveyards.

## Bounding Krasis
{1}{G}{U} — Creature — Fish Lizard — 3/3 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
When this creature enters, you may tap or untap target creature.

## Waking Nightmare
{2}{B} — Sorcery — Arcane — common
Target player discards two cards.

## Aether Rift
{1}{R}{G} — Enchantment — rare
At the beginning of your upkeep, discard a card at random. If you discard a creature card this way, return it from your graveyard to the battlefield unless any player pays 5 life.

## Matsu-Tribe Decoy
{2}{G} — Creature — Snake Warrior — 1/3 — common
{2}{G}: Target creature blocks this creature this turn if able.
Whenever this creature deals combat damage to a creature, tap that creature and it doesn't untap during its controller's next untap step.

## Taigam's Strike
{3}{U} — Sorcery — common
Target creature gets +2/+0 until end of turn and can't be blocked this turn.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Distorting Wake
{X}{U}{U}{U} — Sorcery — rare
Return X target nonland permanents to their owners' hands.

## Viv Vision, Teen Synthezoid
{3} — Legendary Artifact Creature — Robot Hero — 2/2 — uncommon
Flying
Cybernetic Senses — Whenever Viv Vision attacks, draw a card if her power is 4 or greater.
Power-up — {7}: Put two +1/+1 counters on Viv Vision. (Activate each power-up ability only once. Reduce the cost by her mana cost if she entered this turn.)

## Notion Thief
{2}{U}{B} — Creature — Human Rogue — 3/1 — rare
Flash
If an opponent would draw a card except the first one they draw in each of their draw steps, instead that player skips that draw and you draw a card.

## Vampire Nocturnus
{1}{B}{B}{B} — Creature — Vampire — 3/3 — mythic
Play with the top card of your library revealed.
As long as the top card of your library is black, this creature and other Vampire creatures you control get +2/+1 and have flying.

## Epic Struggle
{2}{G}{G} — Enchantment — rare
At the beginning of your upkeep, if you control twenty or more creatures, you win the game.

## Krark-Clan Grunt
{2}{R} — Creature — Goblin Warrior — 2/2 — common
Sacrifice an artifact: This creature gets +1/+0 and gains first strike until end of turn.

## Thought Dissector
{4} — Artifact — rare
{X}, {T}: Target opponent reveals cards from the top of their library until an artifact card or X cards are revealed, whichever comes first. If an artifact card is revealed this way, put it onto the battlefield under your control and sacrifice this artifact. Put the rest of the revealed cards into that player's graveyard.

## Feral Deceiver
{3}{G} — Creature — Spirit — 3/2 — common
{1}: Look at the top card of your library.
{2}: Reveal the top card of your library. If it's a land card, this creature gets +2/+2 and gains trample until end of turn. Activate only once each turn.

## Storm of Steel
{3}{R} — Sorcery — uncommon
Storm of Steel deals 2 damage to each of one or two targets.

## Winnowing
{4}{W}{W} — Sorcery — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
For each player, you choose a creature that player controls. Then each player sacrifices all other creatures they control that don't share a creature type with the chosen creature they control.

## Breathstealer's Crypt
{2}{U}{B} — Enchantment — rare
If a player would draw a card, instead they draw a card and reveal it. If it's a creature card, that player discards it unless they pay 3 life.

## Ichorid
{3}{B} — Creature — Horror — 3/1 — rare
Haste
At the beginning of the end step, sacrifice this creature.
At the beginning of your upkeep, if this card is in your graveyard, you may exile a black creature card other than this card from your graveyard. If you do, return this card to the battlefield.

## Pardic Lancer
{4}{R} — Creature — Human Barbarian — 3/2 — common
Discard a card at random: This creature gets +1/+0 and gains first strike until end of turn.

## Pompous Battlemage // Improvised Act
{R} // {R} — Creature — Goblin Sorcerer // Sorcery — 1/1 — rare
Prowess
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // You may discard a card. If you do, draw a card.

## Ethereal Guidance
{2}{W} — Sorcery — common
Creatures you control get +2/+1 until end of turn.

## Hidden Footblade
{R} — Artifact — Equipment — uncommon
Flash
When this Equipment enters, attach it to target creature you control. That creature gains first strike until end of turn.
Equipped creature gets +1/+0 and has haste.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Wilderness Reclamation
{3}{G} — Enchantment — uncommon
At the beginning of your end step, untap all lands you control.

## Akal Pakal, First Among Equals
{2}{U} — Legendary Creature — Human Advisor — 1/5 — rare
At the beginning of each player's end step, if an artifact entered the battlefield under your control this turn, look at the top two cards of your library. Put one of them into your hand and the other into your graveyard.

## Headlong Rush
{1}{R} — Instant — common
Attacking creatures gain first strike until end of turn.

## Trumpet Blast
{2}{R} — Instant — common
Attacking creatures get +2/+0 until end of turn.

## Zookeeper Mechan
{1}{R} — Artifact Creature — Robot — 1/3 — common
{T}: Add {R}.
{6}{R}: Target creature you control gets +4/+0 until end of turn. Activate only as a sorcery.

## Ice Cave
{3}{U}{U} — Enchantment — rare
Whenever a player casts a spell, any other player may pay that spell's mana cost. If a player does, counter the spell. (Mana cost includes color.)

## Curse of the Bloody Tome
{2}{U} — Enchantment — Aura Curse — common
Enchant player
At the beginning of enchanted player's upkeep, that player mills two cards.

## Dusk Rose Reliquary
{W} — Artifact — uncommon
As an additional cost to cast this spell, sacrifice an artifact or creature.
Ward {2}
When this artifact enters, exile target artifact or creature an opponent controls until this artifact leaves the battlefield.

## Vitalizing Wind
{8}{G} — Instant — rare
Creatures you control get +7/+7 until end of turn.

## Might of Oaks
{3}{G} — Instant — rare
Target creature gets +7/+7 until end of turn.

## Narstad Scrapper
{5} — Artifact Creature — Construct — 3/3 — common
{2}: This creature gets +1/+0 until end of turn.

## Aim High
{1}{G} — Instant — common
Untap target creature. It gets +2/+2 and gains reach until end of turn.

## Omen of the Forge
{1}{R} — Enchantment — common
Flash
When this enchantment enters, it deals 2 damage to any target.
{2}{R}, Sacrifice this enchantment: Scry 2.

## Aesi, Tyrant of Gyre Strait
{4}{G}{U} — Legendary Creature — Serpent — 5/5 — mythic
You may play an additional land on each of your turns.
Landfall — Whenever a land you control enters, you may draw a card.

## Serra Avatar
{4}{W}{W}{W} — Creature — Avatar — */* — mythic
Serra Avatar's power and toughness are each equal to your life total.
When Serra Avatar is put into a graveyard from anywhere, shuffle it into its owner's library.

## Ranging Raptors
{2}{G} — Creature — Dinosaur — 2/3 — uncommon
Enrage — Whenever this creature is dealt damage, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Lightfoot Technique
{1}{W} — Instant — common
Put a +1/+1 counter on target creature. It gains flying and indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Symbiotic Deployment
{2}{G} — Enchantment — rare
Skip your draw step.
{1}, Tap two untapped creatures you control: Draw a card.

## Bladed Battle-Fan
{1}{B} — Artifact — Equipment — common
Flash
When this Equipment enters, attach it to target creature you control. That creature gains indestructible until end of turn.
Equipped creature gets +1/+0.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Tataru Taru
{1}{W} — Legendary Creature — Dwarf Advisor — 0/3 — rare
When Tataru Taru enters, you draw a card and target opponent may draw a card.
Scions' Secretary — Whenever an opponent draws a card, if it isn't that player's turn, create a tapped Treasure token. This ability triggers only once each turn.

## Salvation Swan
{3}{W} — Creature — Bird Cleric — 3/3 — rare
Flash
Flying
Whenever this creature or another Bird you control enters, exile up to one target creature you control without flying. Return it to the battlefield under its owner's control with a flying counter on it at the beginning of the next end step.

## Blink
{2}{U}{B} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I, III — Choose target creature. Its owner shuffles it into their library, then investigates. (They create a Clue token.)
II, IV — Create a 2/2 black Alien Angel artifact creature token with first strike, vigilance, and "Whenever an opponent casts a creature spell, this token isn't a creature until end of turn."

## Saheeli's Directive
{X}{R}{R}{R} — Sorcery — rare
Improvise (Each artifact you tap after you're done activating mana abilities pays for {1}.)
Reveal the top X cards of your library. You may put any number of artifact cards with mana value X or less from among them onto the battlefield. Then put all cards revealed this way that weren't put onto the battlefield into your graveyard.

## Treefolk Seedlings
{2}{G} — Creature — Treefolk — 2/* — uncommon
Treefolk Seedlings's toughness is equal to the number of Forests you control.

## Extraction Specialist
{2}{W} — Creature — Human Rogue — 3/2 — rare
Lifelink
When this creature enters, return target creature card with mana value 2 or less from your graveyard to the battlefield. That creature can't attack or block for as long as you control this creature.

## Casal, Lurkwood Pathfinder // Casal, Pathbreaker Owlbear
{3}{G} — Legendary Creature — Tiefling Druid // Legendary Creature — Bird Bear — 3/3 — rare
Vigilance
When Casal enters, search your library for a Forest card, put it onto the battlefield tapped, then shuffle.
Whenever Casal attacks, you may pay {1}{G}. If you do, transform her. // Vigilance, trample
When this creature transforms into Casal, Pathbreaker Owlbear, other legendary creatures you control get +2/+2 and gain trample until end of turn.
At the beginning of your upkeep, transform Casal.

## Steady Aim
{1}{G} — Instant — common
Untap target creature. It gets +1/+4 and gains reach until end of turn.

## King T'Challa // Black Panther, Hope Enduring
{1}{W}{U} — Legendary Creature — Human Noble Hero // Legendary Creature — Human Warrior Hero — 3/2 — mythic
Flash
Whenever a player draws their second card each turn, you draw a card.
{4}{W}{U}: Transform King T'Challa. Activate only as a sorcery. // Flash
Double strike
Prevent all damage that would be dealt to Black Panther.
Whenever Black Panther deals combat damage to a player, draw a card.

## Test of Priorities
{1}{U} — Instant — uncommon
Choose one —
• Power to Engines — Surveil 2, then draw a card.
• Power to Life Support — Exile target creature you control. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Righteous Valkyrie
{2}{W} — Creature — Angel Cleric — 2/4 — rare
Flying
Whenever another Angel or Cleric you control enters, you gain life equal to that creature's toughness.
As long as you have at least 7 life more than your starting life total, creatures you control get +2/+2.

## Cowabunga!
{G} — Sorcery — common
Look at the top four cards of your library. You may reveal a Mutant, Ninja, Turtle, or land card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Rampaging Raptor
{2}{R}{R} — Creature — Dinosaur — 4/4 — rare
Trample, haste
{2}{R}: This creature gets +2/+0 until end of turn.
Whenever this creature deals combat damage to an opponent, it deals that much damage to target planeswalker that player controls or battle that player protects.

## Lich's Mastery
{3}{B}{B}{B} — Legendary Enchantment — rare
Hexproof
You can't lose the game.
Whenever you gain life, draw that many cards.
Whenever you lose life, for each 1 life you lost, exile a permanent you control or a card from your hand or graveyard.
When Lich's Mastery leaves the battlefield, you lose the game.

## Cathar's Shield
{0} — Artifact — Equipment — common
Equipped creature gets +0/+3 and has vigilance.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Spare Supplies
{2} — Artifact — common
This artifact enters tapped.
When this artifact enters, draw a card.
{2}, {T}, Sacrifice this artifact: Draw a card.

## Acclaimed Contender
{2}{W} — Creature — Human Knight — 3/3 — rare
When this creature enters, if you control another Knight, look at the top five cards of your library. You may reveal a Knight, Aura, Equipment, or legendary artifact card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Ur-Drago
{3}{U}{U}{B}{B} — Legendary Creature — Elemental — 4/4 — rare
First strike
Creatures with swampwalk can be blocked as though they didn't have swampwalk.

## Dual Strike
{R}{R} — Instant — uncommon
When you next cast an instant or sorcery spell with mana value 4 or less this turn, copy that spell. You may choose new targets for the copy.
Foretell {R} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Component Pouch
{3} — Artifact — uncommon
{T}, Remove a component counter from this artifact: Add two mana of different colors.
{T}: Roll a d20.
1—9 | Put a component counter on this artifact.
10—20 | Put two component counters on this artifact.

## Awaken the Woods
{X}{G}{G} — Sorcery — mythic
Create X 1/1 green Forest Dryad land creature tokens. (They're affected by summoning sickness.)

## Cleaving Reaper
{3}{B}{B} — Creature — Angel Berserker — 5/3 — rare
Flying, trample
Pay 3 life: Return this card from your graveyard to your hand. Activate only if you had an Angel or Berserker enter the battlefield under your control this turn.

## Drowner of Hope
{5}{U} — Creature — Eldrazi — 5/5 — rare
Devoid (This card has no color.)
When this creature enters, create two 1/1 colorless Eldrazi Scion creature tokens. They have "Sacrifice this token: Add {C}."
Sacrifice an Eldrazi Scion: Tap target creature.

## Breaking Point
{1}{R}{R} — Sorcery — rare
Any player may have Breaking Point deal 6 damage to them. If no one does, destroy all creatures. Creatures destroyed this way can't be regenerated.

## Unpredictable Cyclone
{3}{R}{R} — Enchantment — rare
If a cycling ability of another nonland card would cause you to draw a card, instead exile cards from the top of your library until you exile a card that shares a card type with the cycled card. You may cast that card without paying its mana cost. Then put the exiled cards that weren't cast this way on the bottom of your library in a random order.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Battle Squadron
{3}{R}{R} — Creature — Goblin — */* — uncommon
Flying
Battle Squadron's power and toughness are each equal to the number of creatures you control.

## Shauku's Minion
{1}{B}{R} — Creature — Human Minion — 2/2 — uncommon
{B}{R}, {T}: This creature deals 2 damage to target white creature.

## Skyshroud Sentinel
{2}{G} — Creature — Elf — 1/1 — common
When this creature enters, you may search your library for up to three cards named Skyshroud Sentinel, reveal them, put them into your hand, then shuffle.

## Fantastic Bounce
{3}{U} — Sorcery — common
This spell costs {2} less to cast if it targets a tapped creature.
Return target nonland permanent to its owner's hand.
Draw a card.

## Totally Lost
{4}{U} — Instant — common
Put target nonland permanent on top of its owner's library.

## Ondu Champion
{2}{R}{R} — Creature — Minotaur Warrior Ally — 4/3 — common
Rally — Whenever this creature or another Ally you control enters, creatures you control gain trample until end of turn.

## Littjara Mirrorlake
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {U}.
{2}{G}{G}{U}, {T}, Sacrifice this land: Create a token that's a copy of target creature you control, except it enters with an additional +1/+1 counter on it. Activate only as a sorcery.

## Irradiate
{3}{B} — Instant — common
Target creature gets -1/-1 until end of turn for each artifact you control.

## Momo, Playful Pet
{W} — Legendary Creature — Lemur Bat Ally — 1/1 — uncommon
Flying, vigilance
When Momo leaves the battlefield, choose one —
• Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
• Put a +1/+1 counter on target creature you control.
• Scry 2.

## Rottenmouth Viper
{5}{B} — Creature — Elemental Snake — 6/6 — mythic
As an additional cost to cast this spell, you may sacrifice any number of nonland permanents. This spell costs {1} less to cast for each permanent sacrificed this way.
Whenever this creature enters or attacks, put a blight counter on it. Then for each blight counter on it, each opponent loses 4 life unless that player sacrifices a nonland permanent of their choice or discards a card.

## Sovereign's Bite
{1}{B} — Sorcery — common
Target player loses 3 life and you gain 3 life.

## Endless Scream
{X}{B} — Enchantment — Aura — common
Enchant creature
This Aura enters with X scream counters on it.
Enchanted creature gets +1/+0 for each scream counter on this Aura.

## Nezumi Graverobber // Nighteyes the Desecrator
{1}{B} — Creature — Rat Rogue // Legendary Creature — Rat Wizard — 2/1 — uncommon
{1}{B}: Exile target card from an opponent's graveyard. If no cards are in that graveyard, flip this creature. // {4}{B}: Put target creature card from a graveyard onto the battlefield under your control.

## Badlands Revival
{3}{B}{G} — Sorcery — uncommon
Return up to one target creature card from your graveyard to the battlefield. Return up to one target permanent card from your graveyard to your hand.

## Flockchaser Phantom
{4}{W}{U} — Creature — Spirit — 5/5 — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Flying, vigilance
Whenever this creature attacks, the next spell you cast this turn has convoke.

## Haunted Dead
{3}{B} — Creature — Zombie — 2/2 — uncommon
When this creature enters, create a 1/1 white Spirit creature token with flying.
{1}{B}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

## Rukh Egg
{3}{R} — Creature — Bird Egg — 0/3 — rare
When this creature dies, create a 4/4 red Bird creature token with flying at the beginning of the next end step.

## Emerge Unscathed
{W} — Instant — common
Target creature you control gains protection from the color of your choice until end of turn.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Charmbreaker Devils
{5}{R} — Creature — Devil — 4/4 — rare
At the beginning of your upkeep, return an instant or sorcery card at random from your graveyard to your hand.
Whenever you cast an instant or sorcery spell, this creature gets +4/+0 until end of turn.

## Vaevictis Asmadi, the Dire
{3}{B}{R}{G} — Legendary Creature — Elder Dragon — 6/6 — mythic
Flying
Whenever Vaevictis Asmadi attacks, for each player, choose target permanent that player controls. Those players sacrifice those permanents. Each player who sacrificed a permanent this way reveals the top card of their library, then puts it onto the battlefield if it's a permanent card.

## Hazel of the Rootbloom
{2}{B}{G} — Legendary Creature — Squirrel Druid — 3/5 — mythic
{T}, Pay 2 life, Tap X untapped tokens you control: Add X mana in any combination of colors.
At the beginning of your end step, create a token that's a copy of target token you control. If that token is a Squirrel, instead create two tokens that are copies of it.

## Darksteel Angel
{9} — Artifact Creature — Angel — 4/4 — rare
Flying, indestructible
You can't lose the game and your opponents can't win the game.
Creatures you control can't have -1/-1 counters put on them.

## Swaggering Corsair
{2}{R} — Creature — Human Pirate — 2/2 — common
Raid — This creature enters with a +1/+1 counter on it if you attacked this turn.

## Shacklegeist
{1}{U} — Creature — Spirit — 2/2 — rare
Flying
This creature can block only creatures with flying.
Tap two untapped Spirits you control: Tap target creature you don't control.

## Monk Idealist
{2}{W} — Creature — Human Monk Cleric — 2/2 — common
When this creature enters, return target enchantment card from your graveyard to your hand.

## Maddening Cacophony
{1}{U} — Sorcery — rare
Kicker {3}{U}
Each opponent mills eight cards. If this spell was kicked, instead each opponent mills half their library, rounded up.

## Wall of Tears
{1}{U} — Creature — Wall — 0/4 — uncommon
Defender (This creature can't attack.)
Whenever this creature blocks a creature, return that creature to its owner's hand at end of combat.

## Reckless Endeavor
{5}{R}{R} — Sorcery — rare
Roll two d12 and choose one result. Reckless Endeavor deals damage equal to that result to each creature. Then create a number of Treasure tokens equal to the other result.

## Archetype of Imagination
{4}{U}{U} — Enchantment Creature — Human Wizard — 3/2 — uncommon
Creatures you control have flying.
Creatures your opponents control lose flying and can't have or gain flying.

## Tenacious Hunter
{2}{G}{G} — Creature — Crocodile — 4/4 — uncommon
As long as a creature has a -1/-1 counter on it, this creature has vigilance and deathtouch.

## Selhoff Occultist
{2}{U} — Creature — Human Rogue — 2/3 — common
Whenever this creature or another creature dies, target player mills a card.

## Golgari Brownscale
{1}{G}{G} — Creature — Lizard — 2/3 — common
When this card is put into your hand from your graveyard, you gain 2 life.
Dredge 2 (If you would draw a card, you may mill two cards instead. If you do, return this card from your graveyard to your hand.)

## Edgar's Awakening
{3}{B}{B} — Sorcery — uncommon
Return target creature card from your graveyard to the battlefield.
When you discard this card, you may pay {B}. When you do, return target creature card from your graveyard to your hand.

## River Sneak
{1}{U} — Creature — Merfolk Warrior — 1/1 — uncommon
This creature can't be blocked.
Whenever another Merfolk you control enters, this creature gets +1/+1 until end of turn.

## Tajuru Preserver
{1}{G} — Creature — Elf Shaman — 2/1 — rare
Spells and abilities your opponents control can't cause you to sacrifice permanents.

## Bramble Familiar // Fetch Quest
{1}{G} // {5}{G}{G} — Creature — Elemental Raccoon // Sorcery — Adventure — 2/2 — rare
{T}: Add {G}.
{1}{G}, {T}, Discard a card: Return this creature to its owner's hand. // Mill seven cards. Then put a creature, enchantment, or land card from among the milled cards onto the battlefield.

## Tasigur's Cruelty
{5}{B} — Sorcery — common
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Each opponent discards two cards.

## Excise the Imperfect
{1}{W}{W} — Instant — rare
Exile target nonland permanent. Its controller incubates X, where X is its mana value. (They create an Incubator token with X +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)

## Witch Enchanter // Witch-Blessed Meadow
{3}{W} — Creature — Human Warlock // Land — 2/2 — uncommon
When this creature enters, destroy target artifact or enchantment an opponent controls. // As this land enters, you may pay 3 life. If you don't, it enters tapped.
{T}: Add {W}.

## Hoodwink
{1}{U} — Instant — common
Return target artifact, enchantment, or land to its owner's hand.

## Skrelv, Defector Mite
{W} — Legendary Artifact Creature — Phyrexian Mite — 1/1 — rare
Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
Skrelv can't block.
{W/P}, {T}: Choose a color. Another target creature you control gains toxic 1 and hexproof from that color until end of turn. It can't be blocked by creatures of that color this turn. ({W/P} can be paid with either {W} or 2 life.)

## Shrill Howler // Howling Chorus
{2}{G} — Creature — Werewolf Horror // Creature — Eldrazi Werewolf — 3/1 — uncommon
Creatures with power less than this creature's power can't block it.
{5}{G}: Transform this creature. // Creatures with power less than this creature's power can't block it.
Whenever this creature deals combat damage to a player, create a 3/2 colorless Eldrazi Horror creature token.

## Cacophony Unleashed
{5}{B}{B} — Enchantment — rare
When this enchantment enters, if you cast it, destroy all nonenchantment creatures.
Whenever this enchantment or another enchantment you control enters, until end of turn, this enchantment becomes a legendary 6/6 Nightmare God creature with menace and deathtouch. It's still an enchantment.

## Treachery
{3}{U}{U} — Enchantment — Aura — rare
Enchant creature
When this Aura enters, untap up to five lands.
You control enchanted creature.

## Purple-Crystal Crab
{1}{U} — Creature — Crab — 1/1 — common
When this creature dies, draw a card.

## Butcher Orgg
{4}{R}{R}{R} — Creature — Orgg — 6/6 — rare
You may assign this creature's combat damage divided as you choose among defending player and/or any number of creatures they control.

## Infernal Harvest
{1}{B} — Sorcery — common
As an additional cost to cast this spell, return X Swamps you control to their owner's hand.
Infernal Harvest deals X damage divided as you choose among any number of target creatures.

## Deadwood Treefolk
{5}{G} — Creature — Treefolk — 3/6 — uncommon
Vanishing 3 (This creature enters with three time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
When this creature enters or leaves the battlefield, return another target creature card from your graveyard to your hand.

## Party Thrasher
{1}{R} — Creature — Lizard Wizard — 1/4 — rare
Noncreature spells you cast from exile have convoke. (Each creature you tap while casting a noncreature spell from exile pays for {1} or one mana of that creature's color.)
At the beginning of your first main phase, you may discard a card. If you do, exile the top two cards of your library, then choose one of them. You may play that card this turn.

## Viridian Emissary
{1}{G} — Creature — Phyrexian Elf Scout — 2/1 — common
When this creature dies, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Stoneforge Acolyte
{W} — Creature — Kor Artificer Ally — 1/2 — uncommon
Cohort — {T}, Tap an untapped Ally you control: Look at the top four cards of your library. You may reveal an Equipment card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

## Gerrard, Weatherlight Hero
{2}{R}{W} — Legendary Creature — Human Soldier — 3/3 — rare
First strike
When Gerrard dies, exile it and return to the battlefield all artifact and creature cards in your graveyard that were put there from the battlefield this turn.

## Thunder Lasso
{2}{W} — Artifact — Equipment — uncommon
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +1/+1.
Whenever equipped creature attacks, tap target creature defending player controls.
Equip {2}

## Friendly Rivalry
{R}{G} — Instant — uncommon
Target creature you control and up to one other target legendary creature you control each deal damage equal to their power to target creature you don't control.

## Fiery Intervention
{4}{R} — Sorcery — common
Choose one —
• Fiery Intervention deals 5 damage to target creature.
• Destroy target artifact.

## Masked Vandal
{1}{G} — Creature — Shapeshifter — 1/3 — common
Changeling (This card is every creature type.)
When this creature enters, you may exile a creature card from your graveyard. If you do, exile target artifact or enchantment an opponent controls.

## Summon: Esper Ramuh
{2}{R}{R} — Enchantment Creature — Saga Wizard — 3/3 — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Judgment Bolt — This creature deals damage equal to the number of noncreature, nonland cards in your graveyard to target creature an opponent controls.
II, III — Wizards you control get +1/+0 until end of turn.

## Kethek, Crucible Goliath
{2}{B}{R} — Legendary Creature — Phyrexian Beast — 4/4 — rare
At the beginning of your end step, you may sacrifice another creature. If you do, reveal cards from the top of your library until you reveal a nonlegendary creature card with lesser mana value, put it onto the battlefield, then put the rest on the bottom of your library in a random order.

## Grim Servant
{3}{B} — Creature — Zombie Warlock — 3/2 — uncommon
Menace
When this creature enters, search your library for a card with mana value less than or equal to your devotion to black, reveal it, put it into your hand, then shuffle. You lose 3 life. (Each {B} in the mana costs of permanents you control counts toward your devotion to black.)

## Necromantic Summons
{4}{B} — Sorcery — uncommon
Put target creature card from a graveyard onto the battlefield under your control.
Spell mastery — If there are two or more instant and/or sorcery cards in your graveyard, that creature enters with two additional +1/+1 counters on it.

## Steel Leaf Paladin
{4}{G}{W} — Creature — Elf Knight — 4/4 — common
First strike
When this creature enters, return a green or white creature you control to its owner's hand.

## Might Sliver
{4}{G} — Creature — Sliver — 2/2 — uncommon
All Sliver creatures get +2/+2.

## Purphoros, Bronze-Blooded
{4}{R} — Legendary Enchantment Creature — God — 7/6 — mythic
Indestructible
As long as your devotion to red is less than five, Purphoros isn't a creature.
Other creatures you control have haste.
{2}{R}: You may put a red creature card or an artifact creature card from your hand onto the battlefield. Sacrifice it at the beginning of the next end step.

## Uurg, Spawn of Turg
{B}{B}{G} — Legendary Creature — Frog Beast — */5 — uncommon
Uurg's power is equal to the number of land cards in your graveyard.
At the beginning of your upkeep, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)
{B}{G}, Sacrifice a land: You gain 2 life.

## Daru Healer
{2}{W} — Creature — Human Cleric — 1/2 — common
{T}: Prevent the next 1 damage that would be dealt to any target this turn.
Morph {W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Doors of Durin
{3}{R}{G} — Legendary Artifact — rare
Whenever you attack, scry 2, then you may reveal the top card of your library. If a creature card is revealed this way, put it onto the battlefield tapped and attacking. Until your next turn, it gains trample if you control a Dwarf and hexproof if you control an Elf.

## Scythe Leopard
{G} — Creature — Cat — 1/1 — uncommon
Landfall — Whenever a land you control enters, this creature gets +1/+1 until end of turn.

## Shanna, Purifying Blade
{G}{W}{U} — Legendary Creature — Human Warrior — 3/3 — mythic
Lifelink
At the beginning of your end step, you may pay {X}. If you do, draw X cards. X can't be greater than the amount of life you gained this turn.

## Resuscitate
{1}{G} — Instant — uncommon
Until end of turn, creatures you control gain "{1}: Regenerate this creature."

## Undead Servant
{3}{B} — Creature — Zombie — 3/2 — common
When this creature enters, create a 2/2 black Zombie creature token for each card named Undead Servant in your graveyard.

## Leonin Abunas
{3}{W} — Creature — Cat Cleric — 2/5 — rare
Artifacts you control have hexproof. (They can't be the targets of spells or abilities your opponents control.)

## Command Bridge
(no cost) — Land — common
This land enters tapped.
When this land enters, sacrifice it unless you tap an untapped permanent you control.
{T}: Add one mana of any color.

## Snubhorn Sentry
{W} — Creature — Dinosaur — 0/3 — common
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
This creature gets +3/+0 as long as you have the city's blessing.

## Guardian Project
{3}{G} — Enchantment — rare
Whenever a nontoken creature you control enters, if it doesn't have the same name as another creature you control or a creature card in your graveyard, draw a card.

## Predatory Focus
{3}{G}{G} — Sorcery — uncommon
You may have creatures you control assign their combat damage this turn as though they weren't blocked.

## Barrin's Codex
{4} — Artifact — Book — rare
At the beginning of your upkeep, you may put a page counter on this artifact.
{4}, {T}, Sacrifice this artifact: Draw X cards, where X is the number of page counters on this artifact.

## Wolfwillow Haven
{1}{G} — Enchantment — Aura — uncommon
Enchant land
Whenever enchanted land is tapped for mana, its controller adds an additional {G}.
{4}{G}, Sacrifice this Aura: Create a 2/2 green Wolf creature token. Activate only during your turn.

## Sulfur Vent
(no cost) — Land — common
This land enters tapped.
{T}: Add {B}.
{T}, Sacrifice this land: Add {U}{R}.

## Reno and Rude
{1}{B} — Legendary Creature — Human Assassin — 2/1 — uncommon
Menace
Whenever Reno and Rude deals combat damage to a player, exile the top card of that player's library. Then you may sacrifice another creature or artifact. If you do, you may play the exiled card this turn, and mana of any type can be spent to cast it.

## Implement of Combustion
{1} — Artifact — common
{R}, Sacrifice this artifact: It deals 1 damage to target player or planeswalker.
When this artifact is put into a graveyard from the battlefield, draw a card.

## Scrapper Champion
{3}{R} — Creature — Human Artificer — 2/2 — uncommon
Double strike (This creature deals both first-strike and regular combat damage.)
When this creature enters, you get {E}{E} (two energy counters).
Whenever this creature attacks, you may pay {E}{E}. If you do, put a +1/+1 counter on it.

## Leyline Invocation
{5}{G} — Sorcery — common
Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it, where X is the number of lands you control.

## Hologram Janeway
{2}{W} — Legendary Artifact Creature — Illusion Officer — 3/3 — uncommon
Whenever you attack while creatures you control have total power 8 or greater, put a +1/+1 counter on target creature.

## Forgotten Sentinel
{4} — Artifact Creature — Golem — 4/3 — common
This creature enters tapped.

## Shipwreck Sentry
{1}{U} — Creature — Human Pirate — 3/3 — common
Defender
As long as an artifact entered the battlefield under your control this turn, this creature can attack as though it didn't have defender.

## Holy Day
{W} — Instant — common
Prevent all combat damage that would be dealt this turn.

## Matzalantli, the Great Door // The Core
{3} — Legendary Artifact // Legendary Land — rare
{T}: Draw a card, then discard a card.
{4}, {T}: Transform Matzalantli. Activate only if there are four or more permanent types among cards in your graveyard. (Artifact, battle, creature, enchantment, land, and planeswalker are permanent types.) // (Transforms from Matzalantli.)
Fathomless descent — {T}: Add X mana of any one color, where X is the number of permanent cards in your graveyard.

## Munda's Vanguard
{4}{W} — Creature — Kor Knight Ally — 3/3 — rare
Cohort — {T}, Tap an untapped Ally you control: Put a +1/+1 counter on each creature you control.
