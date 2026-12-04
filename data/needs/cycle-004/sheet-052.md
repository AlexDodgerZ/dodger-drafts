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

## Highspire Infusion
{1}{G} — Instant — common
Target creature gets +3/+3 until end of turn. You get {E}{E} (two energy counters).

## Selective Adaptation
{4}{G}{G} — Sorcery — rare
Reveal the top seven cards of your library. Choose from among them a card with flying, a card with first strike, and so on for double strike, deathtouch, haste, hexproof, indestructible, lifelink, menace, reach, trample, and vigilance. Put one of the chosen cards onto the battlefield, the other chosen cards into your hand, and the rest into your graveyard.

## Vodalian Illusionist
{2}{U} — Creature — Merfolk Wizard — 2/2 — uncommon
{U}{U}, {T}: Target creature phases out. (While it's phased out, it's treated as though it doesn't exist. It phases in before its controller untaps during their next untap step.)

## Hunted Dragon
{3}{R}{R} — Creature — Dragon — 6/6 — rare
Flying, haste
When this creature enters, target opponent creates three 2/2 white Knight creature tokens with first strike.

## Dismiss into Dream
{6}{U} — Enchantment — rare
Each creature your opponents control is an Illusion in addition to its other types and has "When this creature becomes the target of a spell or ability, sacrifice it."

## Magmatic Hellkite
{2}{R}{R} — Creature — Dragon — 4/5 — rare
Flying
When this creature enters, destroy target nonbasic land an opponent controls. Its controller searches their library for a basic land card, puts it onto the battlefield tapped with a stun counter on it, then shuffles. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Journey to the Lost City
{3}{G} — Enchantment — rare
At the beginning of your upkeep, exile the top four cards of your library, then roll a d20.
1—9 | You may put a land card from among those cards onto the battlefield.
10—19 | Create a 2/2 green Wolf creature token, then put a +1/+1 counter on it for each creature card among those cards.
20 | Put all permanent cards exiled with this enchantment onto the battlefield, then sacrifice it.

## Flame-Kin Zealot
{1}{R}{R}{W} — Creature — Elemental Berserker — 2/2 — uncommon
When this creature enters, creatures you control get +1/+1 and gain haste until end of turn.

## Thwart
{2}{U}{U} — Instant — uncommon
You may return three Islands you control to their owner's hand rather than pay this spell's mana cost.
Counter target spell.

## Dalakos, Crafter of Wonders
{1}{U}{R} — Legendary Creature — Merfolk Artificer — 2/4 — rare
{T}: Add {C}{C}. Spend this mana only to cast artifact spells or activate abilities of artifacts.
Equipped creatures you control have flying and haste.

## Stratosoarer
{4}{U} — Creature — Elemental — 3/5 — common
Flying
When this creature enters, target creature gains flying until end of turn.
Basic landcycling {1}{U} ({1}{U}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Ajani, Adversary of Tyrants
{2}{W}{W} — Legendary Planeswalker — Ajani — mythic
+1: Put a +1/+1 counter on each of up to two target creatures.
−2: Return target creature card with mana value 2 or less from your graveyard to the battlefield.
−7: You get an emblem with "At the beginning of your end step, create three 1/1 white Cat creature tokens with lifelink."

## Silumgar Spell-Eater
{2}{U} — Creature — Snake Wizard — 2/3 — uncommon
Megamorph {4}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
When this creature is turned face up, counter target spell unless its controller pays {3}.

## Ornithopter of Paradise
{2} — Artifact Creature — Thopter — 0/2 — common
Flying
{T}: Add one mana of any color.

## Nightwing Shade
{4}{B} — Creature — Shade — 2/2 — common
Flying
{1}{B}: This creature gets +1/+1 until end of turn.

## Felix Five-Boots
{2}{B}{G}{U} — Legendary Creature — Ooze Rogue — 5/4 — mythic
Menace, ward {2}
If a creature you control dealing combat damage to a player causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.

## Votary of the Conclave
{W} — Creature — Human Soldier — 1/1 — common
{2}{G}: Regenerate this creature.

## Knight of Doves
{2}{W} — Creature — Human Knight — 1/3 — uncommon
Whenever an enchantment you control is put into a graveyard from the battlefield, create a 1/1 white Bird creature token with flying.

## Desert Sandstorm
{2}{R} — Sorcery — common
Desert Sandstorm deals 1 damage to each creature.

## Garland, Knight of Cornelia // Chaos, the Endless
{B}{R} — Legendary Creature — Human Knight // Legendary Creature — Demon — 3/2 — uncommon
Whenever you cast a noncreature spell, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)
{3}{B}{B}{R}{R}: Return this card from your graveyard to the battlefield transformed. Activate only as a sorcery. // Flying
When Chaos dies, put it on the bottom of its owner's library.

## Thriving Ibex
{3}{W} — Creature — Goat — 2/4 — common
When this creature enters, you get {E}{E} (two energy counters).
Whenever this creature attacks, you may pay {E}{E}. If you do, put a +1/+1 counter on it.

## Dying Wail
{1}{B} — Enchantment — Aura — common
Enchant creature
When enchanted creature dies, target player discards two cards.

## Mangara of Corondor
{1}{W}{W} — Legendary Creature — Human Wizard — 1/1 — rare
{T}: Exile Mangara and target permanent.

## Haunt the Network
{3}{U}{B} — Sorcery — uncommon
Choose target opponent. Create two 1/1 colorless Thopter artifact creature tokens with flying. Then the chosen player loses X life and you gain X life, where X is the number of artifacts you control.

## Gollum, Obsessed Stalker
{1}{B} — Legendary Creature — Halfling Horror — 1/1 — rare
Skulk (This creature can't be blocked by creatures with greater power.)
At the beginning of your end step, each opponent dealt combat damage this game by a creature named Gollum, Obsessed Stalker loses life equal to the amount of life you gained this turn.

## Fraying Line
{4} — Artifact — rare
When this artifact enters, put a rope counter on target creature you control.
At the beginning of each player's upkeep, that player may pay {2}. If they do, they put a rope counter on a creature they control. Otherwise, exile this artifact and each creature without a rope counter on it, then remove all rope counters from all creatures.

## Shatter Assumptions
{1}{B}{B} — Sorcery — uncommon
Choose one —
• Target opponent reveals their hand and discards all colorless nonland cards.
• Target opponent reveals their hand and discards all multicolored cards.

## Chained Throatseeker
{5}{U} — Creature — Phyrexian Horror — 5/5 — common
Infect (This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.)
This creature can't attack unless defending player is poisoned.

## Last Laugh
{2}{B}{B} — Enchantment — rare
Whenever a permanent other than this enchantment is put into a graveyard from the battlefield, this enchantment deals 1 damage to each creature and each player.
When no creatures are on the battlefield, sacrifice this enchantment.

## Mikey & Leo, Chaos & Order
{G/W}{G/W} — Legendary Creature — Mutant Ninja Turtle — 2/2 — rare
Whenever you put a counter on a creature you control, draw a card. This ability triggers only once each turn.

## Canoptek Spyder
{5} — Artifact Creature — Spider — 4/4 — rare
Flying
Fabricator Claw Array — Whenever another nontoken artifact creature or Vehicle you control enters, draw a card.

## Purphoros, God of the Forge
{3}{R} — Legendary Enchantment Creature — God — 6/5 — mythic
Indestructible
As long as your devotion to red is less than five, Purphoros isn't a creature.
Whenever another creature you control enters, Purphoros deals 2 damage to each opponent.
{2}{R}: Creatures you control get +1/+0 until end of turn.

## Gallia, Tragic Host
{1}{B} — Legendary Creature — Zombie Satyr — 2/1 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
{4}{B}, Exile another creature card from your graveyard: Return this card from your graveyard to the battlefield tapped with a +1/+1 counter on her.

## Founding the Third Path
{1}{U} — Enchantment — Saga — uncommon
Read ahead (Choose a chapter and start with that many lore counters. Add one after your draw step. Skipped chapters don't trigger. Sacrifice after III.)
I — You may cast an instant or sorcery spell with mana value 1 or 2 from your hand without paying its mana cost.
II — Target player mills four cards.
III — Exile target instant or sorcery card from your graveyard. Copy it. You may cast the copy.

## Oath of Nissa
{G} — Legendary Enchantment — rare
When Oath of Nissa enters, look at the top three cards of your library. You may reveal a creature, land, or planeswalker card from among them and put it into your hand. Put the rest on the bottom of your library in any order.
You may spend mana as though it were mana of any color to cast planeswalker spells.

## Timbermare
{3}{G} — Creature — Elemental Horse — 5/5 — rare
Haste
Echo {5}{G} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature enters, tap all other creatures.

## Boneyard Scourge
{2}{B}{B} — Creature — Zombie Dragon — 4/3 — rare
Flying
Whenever a Dragon you control dies while this card is in your graveyard, you may pay {1}{B}. If you do, return this card from your graveyard to the battlefield.

## Waking the Trolls
{4}{R}{G} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Destroy target land.
II — Put target land card from a graveyard onto the battlefield under your control.
III — Choose target opponent. If they control fewer lands than you, create a number of 4/4 green Troll Warrior creature tokens with trample equal to the difference.

## Fire and Brimstone
{3}{W}{W} — Instant — uncommon
Fire and Brimstone deals 4 damage to target player who attacked this turn and 4 damage to you.

## Black Market Connections
{2}{B} — Enchantment — rare
At the beginning of your first main phase, choose one or more —
• Sell Contraband — Create a Treasure token. You lose 1 life.
• Buy Information — Draw a card. You lose 2 life.
• Hire a Mercenary — Create a 3/2 colorless Shapeshifter creature token with changeling. You lose 3 life. (It is every creature type.)

## Hornet Harasser
{2}{B}{B} — Creature — Goblin Shaman — 2/2 — common
When this creature dies, target creature gets -2/-2 until end of turn.

## Flashback
{R} — Instant — rare
Target instant or sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost. (You may cast that card from your graveyard for its flashback cost. Then exile it.)

## Boon of Erebos
{B} — Instant — common
Target creature gets +2/+0 until end of turn. Regenerate it. You lose 2 life.

## Drown in Filth
{B}{G} — Sorcery — common
Choose target creature. Mill four cards, then that creature gets -1/-1 until end of turn for each land card in your graveyard.

## Cut the Earthly Bond
{U} — Instant — Arcane — common
Return target enchanted permanent to its owner's hand.

## Soulknife Spy
{2}{U} — Creature — Elf Rogue — 3/2 — common
Whenever this creature deals combat damage to a player, draw a card.

## Boneyard Lurker
{2}{B}{G} — Creature — Nightmare Beast — 4/4 — uncommon
Mutate {2}{B/G}{B/G} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Whenever this creature mutates, return target permanent card from your graveyard to your hand.

## Craftwork Crusher
{3}{R}{R}{G}{G} — Artifact Creature — Boar Construct — 7/5 — uncommon
Trample
When this creature enters, choose two —
• This creature deals 4 damage to target creature or planeswalker.
• Create a 2/2 colorless Wizard Soldier creature token named Cadet.
• Draw a card.

## Sulu, Heroic Helmsman
{1}{W} — Legendary Creature — Human Pilot — 2/2 — rare
Sulu stations Spacecraft and crews Vehicles as though his power were tripled.

## Lashknife Barrier
{2}{W} — Enchantment — uncommon
When this enchantment enters, draw a card.
If a source would deal damage to a creature you control, it deals that much damage minus 1 to that creature instead.

## Infused Arrows
{4} — Artifact — uncommon
Sunburst (This artifact enters with a charge counter on it for each color of mana spent to cast it.)
{T}, Remove X charge counters from this artifact: Target creature gets -X/-X until end of turn.

## Go-Shintai of Lost Wisdom
{1}{U} — Legendary Enchantment Creature — Shrine — 0/4 — uncommon
Flying
At the beginning of your end step, you may pay {1}. When you do, target player mills X cards, where X is the number of Shrines you control. (To mill a card, a player puts the top card of their library into their graveyard.)

## Giant Crab
{4}{U} — Creature — Crab — 3/3 — common
{U}: This creature gains shroud until end of turn. (It can't be the target of spells or abilities.)

## Tuvok, Chief Tactical Officer
{2}{U} — Legendary Creature — Vulcan Officer — 2/3 — rare
Flash
When Tuvok enters during the declare attackers step, choose up to two target attacking creatures. For each of them, you may reselect which player or permanent that creature is attacking. (A creature can't attack its controller.)

## Grafted Butcher
{1}{B} — Creature — Phyrexian Samurai — 2/2 — rare
When this creature enters, Phyrexians you control gain menace until end of turn.
Other Phyrexians you control get +1/+1.
{3}{B}, Sacrifice an artifact or creature: Return this card from your graveyard to the battlefield. Activate only as a sorcery.

## Stormrider Rig
{2} — Artifact — Equipment — uncommon
Equipped creature gets +1/+1.
Whenever a creature you control enters, you may attach this Equipment to it.
Equip {2}

## Gift of Granite
{W} — Enchantment — Aura — common
Flash (You may cast this spell any time you could cast an instant.)
Enchant creature
Enchanted creature gets +0/+2.

## Young Deathclaws
{2}{B}{G} — Creature — Lizard Mutant — 4/2 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Each creature card in your graveyard has scavenge. The scavenge cost is equal to its mana cost. (Exile a creature card from your graveyard and pay its mana cost: Put a number of +1/+1 counters equal to that card's power on target creature. Scavenge only as a sorcery.)

## Elvish Guidance
{2}{G} — Enchantment — Aura — common
Enchant land
Whenever enchanted land is tapped for mana, its controller adds an additional {G} for each Elf on the battlefield.

## Voldaren Duelist
{3}{R} — Creature — Vampire Warrior — 3/2 — common
Haste
When this creature enters, target creature can't block this turn.

## Way of the Paradox
{2}{G} — Legendary Enchantment — uncommon
When Way of the Paradox enters, empower Jace 5. (Put five loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
Whenever you activate a loyalty ability, you gain 1 life. You may play an additional land this turn.

## Hopping Automaton
{3} — Artifact Creature — Construct — 2/2 — uncommon
{0}: This creature gets -1/-1 and gains flying until end of turn.

## Phthisis
{3}{B}{B}{B}{B} — Sorcery — uncommon
Destroy target creature. Its controller loses life equal to its power plus its toughness.
Suspend 5—{1}{B} (Rather than cast this card from your hand, you may pay {1}{B} and exile it with five time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

## Knighthood
{2}{W} — Enchantment — uncommon
Creatures you control have first strike.

## Lightning Phoenix
{2}{R} — Creature — Phoenix — 2/2 — rare
Flying, haste
This creature can't block.
At the beginning of your end step, if an opponent was dealt 3 or more damage this turn, you may pay {R}. If you do, return this card from your graveyard to the battlefield.

## Bright-Palm, Soul Awakener
{1}{R}{G}{W} — Legendary Creature — Fox Shaman — 4/3 — mythic
Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
Whenever this creature attacks, double the number of +1/+1 counters on target creature. That creature can't be blocked by creatures with power 2 or less this turn.

## Suspicious Shambler
{3}{B} — Creature — Zombie — 4/2 — common
{4}{B}{B}, Exile this card from your graveyard: Create two 2/2 black Zombie creature tokens. Activate only as a sorcery.

## Geistcatcher's Rig
{6} — Artifact Creature — Construct — 4/5 — uncommon
When this creature enters, you may have it deal 4 damage to target creature with flying.

## Vitu-Ghazi Inspector
{1}{G} — Creature — Elf Detective — 1/3 — common
As an additional cost to cast this spell, you may collect evidence 6. (Exile cards with total mana value 6 or greater from your graveyard.)
Reach
When this creature enters, if evidence was collected, put a +1/+1 counter on target creature and you gain 2 life.

## Powder Keg
{2} — Artifact — rare
At the beginning of your upkeep, you may put a fuse counter on this artifact.
{T}, Sacrifice this artifact: Destroy each artifact and creature with mana value equal to the number of fuse counters on this artifact.

## Arcbound Fiend
{6} — Artifact Creature — Horror — 0/0 — uncommon
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
At the beginning of your upkeep, you may move a +1/+1 counter from target creature onto this creature.
Modular 3 (This creature enters with three +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

## Feint
{R} — Instant — common
Tap all creatures blocking target attacking creature. Prevent all combat damage that would be dealt this turn by that creature and each creature blocking it.

## Deanna Troi, Psychic Counsel
{1}{W} — Legendary Creature — Betazoid Human Advisor — 2/2 — rare
Other creatures you control enter with an additional +1/+1 counter on them.

## Roughshod Duo
{2}{R} — Creature — Mouse Raccoon — 3/2 — common
Trample
Whenever you expend 4, target creature you control gets +1/+1 and gains trample until end of turn. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)

## Hana Kami
{G} — Creature — Spirit — 1/1 — common
{1}{G}, Sacrifice this creature: Return target Arcane card from your graveyard to your hand.

## Direct Current
{1}{R}{R} — Sorcery — common
Direct Current deals 2 damage to any target.
Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

## Loafing Giant
{4}{R} — Creature — Giant — 4/6 — rare
Whenever this creature attacks or blocks, mill a card. If a land card was milled this way, prevent all combat damage this creature would deal this turn.

## Raiders' Karve
{3} — Artifact — Vehicle — 4/4 — common
Whenever this Vehicle attacks, look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped.
Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

## Restless Spire
(no cost) — Land — rare
This land enters tapped.
{T}: Add {U} or {R}.
{U}{R}: Until end of turn, this land becomes a 2/1 blue and red Elemental creature with "During your turn, this creature has first strike." It's still a land.
Whenever this land attacks, scry 1.

## Tapestry Warden
{3}{G} — Artifact Creature — Robot Soldier — 3/4 — uncommon
Vigilance
Each creature you control with toughness greater than its power assigns combat damage equal to its toughness rather than its power.
Each creature you control with toughness greater than its power stations permanents using its toughness rather than its power.

## Smash to Dust
{1}{R} — Sorcery — common
Choose one —
• Destroy target artifact.
• Destroy target creature with defender.
• Smash to Dust deals 1 damage to each creature your opponents control.

## Opportunist
{2}{R} — Creature — Human Soldier — 2/2 — uncommon
{T}: This creature deals 1 damage to target creature that was dealt damage this turn.

## Azorius Charm
{W}{U} — Instant — uncommon
Choose one —
• Creatures you control gain lifelink until end of turn.
• Draw a card.
• Put target attacking or blocking creature on top of its owner's library.

## Spiketail Drake
{3}{U}{U} — Creature — Drake — 3/3 — uncommon
Flying
Sacrifice this creature: Counter target spell unless its controller pays {3}.

## Three Tree Rootweaver
{1}{G} — Creature — Mole Druid — 1/3 — common
{T}: Add one mana of any color.

## Tunnel Vision
{5}{U} — Sorcery — rare
Choose a card name. Target player reveals cards from the top of their library until a card with that name is revealed. If it is, that player puts the rest of the revealed cards into their graveyard and puts the card with the chosen name on top of their library. Otherwise, the player shuffles.

## Nils, Discipline Enforcer
{2}{W} — Legendary Creature — Human Cleric — 2/2 — rare
At the beginning of your end step, for each player, put a +1/+1 counter on up to one target creature that player controls.
Each creature with one or more counters on it can't attack you or planeswalkers you control unless its controller pays {X}, where X is the number of counters on that creature.

## Training Regimen
{3}{G} — Enchantment — uncommon
Creatures you control with +1/+1 counters on them have trample.
At the beginning of combat on your turn, put a +1/+1 counter on target creature you control.

## Burn from Within
{X}{R} — Sorcery — rare
Burn from Within deals X damage to any target. If a creature is dealt damage this way, it loses indestructible until end of turn. If that creature would die this turn, exile it instead.

## Wojek Bodyguard
{2}{R} — Creature — Human Soldier — 3/3 — common
Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.)
This creature can't attack or block alone.

## Omnispell Adept
{4}{U} — Creature — Human Wizard — 3/4 — rare
{2}{U}, {T}: You may cast an instant or sorcery spell from your hand without paying its mana cost.

## Miasmic Mummy
{1}{B} — Creature — Zombie Jackal — 2/2 — common
When this creature enters, each player discards a card.

## Syndicate Liquidators
{4}{G} — Creature — Orion Pirate — 4/4 — uncommon
Trample
Landfall — Whenever a land you control enters, put two +1/+1 counters on target creature you control.

## Shadrix Silverquill
{3}{W}{B} — Legendary Creature — Elder Dragon — 2/5 — mythic
Flying, double strike
At the beginning of combat on your turn, you may choose two. Each mode must target a different player.
• Target player creates a 2/1 white and black Inkling creature token with flying.
• Target player draws a card and loses 1 life.
• Target player puts a +1/+1 counter on each creature they control.

## Nesting Dragon
{3}{R}{R} — Creature — Dragon — 5/4 — rare
Flying
Landfall — Whenever a land you control enters, create a 0/2 red Dragon Egg creature token with defender and "When this token dies, create a 2/2 red Dragon creature token with flying and '{R}: This token gets +1/+0 until end of turn.'"

## Black Cat
{1}{B} — Creature — Zombie Cat — 1/1 — common
When this creature dies, target opponent discards a card at random.

## Metropolis Reformer
{2}{W} — Creature — Angel Cleric — 2/3 — rare
Flying, vigilance
You have hexproof.
Whenever this creature is dealt damage, you gain that much life.

## Mental Note
{U} — Instant — common
Mill two cards.
Draw a card.

## Clutch of Undeath
{3}{B}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +3/+3 as long as it's a Zombie. Otherwise, it gets -3/-3.

## S.H.I.E.L.D. Helicarrier
{4} — Artifact — Vehicle — 4/5 — uncommon
Flying
When this Vehicle enters, create two 1/1 white Soldier creature tokens.
Crew 6 (Tap any number of creatures you control with total power 6 or more: This Vehicle becomes an artifact creature until end of turn.)

## Adorned Crocodile
{4}{B} — Creature — Crocodile — 5/3 — common
When this creature dies, create a 2/2 black Zombie Druid creature token.
Renew — {B}, Exile this card from your graveyard: Put a +1/+1 counter on target creature. Activate only as a sorcery.

## Boggart Trawler // Boggart Bog
{2}{B} — Creature — Goblin // Land — 3/1 — uncommon
When this creature enters, exile target player's graveyard. // As this land enters, you may pay 3 life. If you don't, it enters tapped.
{T}: Add {B}.

## Psychosis Crawler
{5} — Artifact Creature — Phyrexian Horror — */* — rare
Psychosis Crawler's power and toughness are each equal to the number of cards in your hand.
Whenever you draw a card, each opponent loses 1 life.

## Return Upon the Tide
{4}{B} — Sorcery — uncommon
Return target creature card from your graveyard to the battlefield. If it's an Elf, create two 1/1 green Elf Warrior creature tokens.
Foretell {3}{B} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Krang & Shredder
{4}{U/B}{U/B} — Legendary Creature — Utrom Human Ninja — 6/7 — rare
Whenever Krang & Shredder enter or attack, each opponent exiles cards from the top of their library until they exile a nonland card.
Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, you may cast a card exiled with Krang & Shredder without paying its mana cost.

## Topography Tracker
{2}{G} — Creature — Merfolk Scout — 2/2 — rare
When this creature enters, create a Map token. (It's an artifact with "{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.")
If a creature you control would explore, instead it explores, then it explores again.

## Raubahn, Bull of Ala Mhigo
{1}{R} — Legendary Creature — Human Warrior — 2/2 — rare
Ward—Pay life equal to Raubahn's power.
Whenever Raubahn attacks, attach up to one target Equipment you control to target attacking creature.

## Thrun, Breaker of Silence
{3}{G}{G} — Legendary Creature — Troll Shaman — 5/5 — rare
This spell can't be countered.
Trample
Thrun can't be the target of nongreen spells your opponents control or abilities from nongreen sources your opponents control.
During your turn, Thrun has indestructible.

## Killer Instinct
{4}{R}{G} — Enchantment — rare
At the beginning of your upkeep, reveal the top card of your library. If it's a creature card, put it onto the battlefield. That creature gains haste until end of turn. Sacrifice it at the beginning of the next end step.

## Westvale Abbey // Ormendahl, Profane Prince
(no cost) — Land // Legendary Creature — Demon — rare
{T}: Add {C}.
{5}, {T}, Pay 1 life: Create a 1/1 white and black Human Cleric creature token.
{5}, {T}, Sacrifice five creatures: Transform this land, then untap it. // Flying, lifelink, indestructible, haste

## Gang of Elk
{5}{G} — Creature — Elk Beast — 5/4 — uncommon
Whenever this creature becomes blocked, it gets +2/+2 until end of turn for each creature blocking it.

## Basandra, Battle Seraph
{3}{R}{W} — Legendary Creature — Angel — 4/4 — rare
Flying
Players can't cast spells during combat.
{R}: Target creature attacks this turn if able.

## Hyperion's Atomic Vision
{1}{W} — Instant — uncommon
As an additional cost to cast this spell, you may behold a Hero. (You may choose a Hero you control or reveal a Hero card from your hand.)
Destroy target tapped creature. If a Hero was beheld, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Vengeful Possession
{2}{R} — Sorcery — uncommon
Gain control of target creature until end of turn. Untap it. It gains haste until end of turn. You may discard a card. If you do, draw a card.

## Imperial Subduer
{2}{W} — Creature — Human Samurai — 3/2 — common
Whenever a Samurai or Warrior you control attacks alone, tap target creature you don't control.

## Windstorm
{X}{G} — Instant — uncommon
Windstorm deals X damage to each creature with flying.

## Haazda Vigilante
{4}{W} — Creature — Giant Soldier — 4/4 — common
Whenever this creature enters or attacks, put a +1/+1 counter on target creature you control with power 2 or less.

## Hisoka's Guard
{1}{U} — Creature — Human Wizard — 1/1 — common
You may choose not to untap this creature during your untap step.
{1}{U}, {T}: Target creature you control other than this creature has shroud for as long as this creature remains tapped. (It can't be the target of spells or abilities.)

## Master's Rebuke
{1}{G} — Instant — common
Target creature you control deals damage equal to its power to target creature or planeswalker you don't control.

## Trumpeting Carnosaur
{4}{R}{R} — Creature — Dinosaur — 7/6 — rare
Trample
When this creature enters, discover 5.
{2}{R}, Discard this card: It deals 3 damage to target creature or planeswalker.

## Towering Titan
{4}{G}{G} — Creature — Giant — 0/0 — mythic
This creature enters with X +1/+1 counters on it, where X is the total toughness of other creatures you control.
Sacrifice a creature with defender: All creatures gain trample until end of turn.

## Crush the Weak
{2}{R} — Sorcery — uncommon
Crush the Weak deals 2 damage to each creature. If a creature dealt damage this way would die this turn, exile it instead.
Foretell {R} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Jerren, Corrupted Bishop // Ormendahl, the Corrupter
{2}{B} — Legendary Creature — Human Cleric // Legendary Creature — Demon — 2/3 — mythic
Whenever Jerren enters or another nontoken Human you control dies, you lose 1 life and create a 1/1 white Human creature token.
{2}: Target Human you control gains lifelink until end of turn.
At the beginning of your end step, if you have exactly 13 life, you may pay {4}{B}{B}. If you do, transform Jerren. // Flying, trample, lifelink
Sacrifice another creature: Draw a card.

## Terra Stomper
{3}{G}{G}{G} — Creature — Beast — 8/8 — rare
This spell can't be countered.
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)

## Tears of Rage
{2}{R}{R} — Instant — uncommon
Cast this spell only during the declare attackers step.
Attacking creatures you control get +X/+0 until end of turn, where X is the number of attacking creatures. Sacrifice those creatures at the beginning of the next end step.

## Pierce the Sky
{1}{G} — Instant — common
Pierce the Sky deals 7 damage to target creature with flying.

## Urza's Saga
(no cost) — Enchantment Land — Urza's Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — This Saga gains "{T}: Add {C}."
II — This Saga gains "{2}, {T}: Create a 0/0 colorless Construct artifact creature token with 'This token gets +1/+1 for each artifact you control.'"
III — Search your library for an artifact card with mana cost {0} or {1}, put it onto the battlefield, then shuffle.

## Sunspear Shikari
{1}{W} — Creature — Cat Soldier — 2/2 — common
As long as this creature is equipped, it has first strike and lifelink. (It deals combat damage before creatures without first strike. Damage dealt by it also causes you to gain that much life.)

## It Doesn't Add Up
{3}{B}{B} — Instant — uncommon
Return target creature card from your graveyard to the battlefield. Suspect it. (It has menace and can't block.)

## Spirit of Malevolence
{1}{B} — Creature — Spirit — 2/1 — common
When this creature dies, each opponent loses 1 life and you gain 1 life.

## Brave-Kin Duo
{W} — Creature — Rabbit Mouse — 1/1 — common
{1}, {T}: Target creature gets +1/+1 until end of turn. Activate only as a sorcery.

## Crush of Tentacles
{4}{U}{U} — Sorcery — mythic
Surge {3}{U}{U} (You may cast this spell for its surge cost if you or a teammate has cast another spell this turn.)
Return all nonland permanents to their owners' hands. If this spell's surge cost was paid, create an 8/8 blue Octopus creature token.

## Imperial Oath
{5}{W} — Sorcery — common
Create three 2/2 white Samurai creature tokens with vigilance. Scry 3.

## Blood Artist
{1}{B} — Creature — Vampire — 0/1 — uncommon
Whenever this creature or another creature dies, target player loses 1 life and you gain 1 life.

## Treva's Attendant
{5} — Artifact Creature — Golem — 3/3 — uncommon
{1}, Sacrifice this creature: Add {G}{W}{U}.

## Double Jump // Flying Kick
{1}{U} // {1}{R} — Instant // Instant — rare
Put a flying counter on target creature you control. Until end of turn, it has base power and toughness 5/5.
Fuse (You may cast one or both halves of this card from your hand.) // Target creature you control deals damage equal to its power to target creature an opponent controls.
Fuse (You may cast one or both halves of this card from your hand.)

## Rooftop Bypass
{1}{U}{B} — Enchantment — rare
Whenever one or more nontoken creatures you control deal combat damage to a player, create a 1/1 black Assassin creature token with menace. (It can't be blocked except by two or more creatures.)

## Lava Coil
{1}{R} — Sorcery — common
Lava Coil deals 4 damage to target creature. If that creature would die this turn, exile it instead.

## Glacial Revelation
{2}{G} — Sorcery — uncommon
Reveal the top six cards of your library. You may put any number of snow permanent cards from among them into your hand. Put the rest into your graveyard.

## Mistbreath Elder
{G} — Creature — Frog Warrior — 2/2 — rare
At the beginning of your upkeep, return another creature you control to its owner's hand. If you do, put a +1/+1 counter on this creature. Otherwise, you may return this creature to its owner's hand.

## Great Train Heist
{R} — Instant — rare
Spree (Choose one or more additional costs.)
+ {2}{R} — Untap all creatures you control. If it's your combat phase, there is an additional combat phase after this phase.
+ {2} — Creatures you control get +1/+0 and gain first strike until end of turn.
+ {R} — Choose target opponent. Whenever a creature you control deals combat damage to that player this turn, create a tapped Treasure token.

## Mordant Dragon
{3}{R}{R}{R} — Creature — Dragon — 5/5 — rare
Flying
{1}{R}: This creature gets +1/+0 until end of turn.
Whenever this creature deals combat damage to a player, you may have it deal that much damage to target creature that player controls.

## Riverwise Augur
{3}{U} — Creature — Merfolk Wizard — 2/2 — uncommon
When this creature enters, draw three cards, then put two cards from your hand on top of your library in any order.

## Death Wind
{X}{B} — Instant — common
Target creature gets -X/-X until end of turn.

## Kira, Great Glass-Spinner
{1}{U}{U} — Legendary Creature — Spirit — 2/2 — rare
Flying
Creatures you control have "Whenever this creature becomes the target of a spell or ability for the first time each turn, counter that spell or ability."

## Orcish Farmer
{1}{R}{R} — Creature — Orc — 2/2 — common
{T}: Target land becomes a Swamp until its controller's next untap step.

## Needlebite Trap
{5}{B}{B} — Instant — Trap — uncommon
If an opponent gained life this turn, you may pay {B} rather than pay this spell's mana cost.
Target player loses 5 life and you gain 5 life.

## Priest of the Blood Rite
{3}{B}{B} — Creature — Human Cleric — 2/2 — uncommon
When this creature enters, create a 5/5 black Demon creature token with flying.
At the beginning of your upkeep, you lose 2 life.

## Spectral Interference
{1}{U} — Instant — common
Counter target artifact or creature spell unless its controller pays {4}.

## Biomechan Engineer
{G}{U} — Creature — Insect Artificer — 2/2 — uncommon
When this creature enters, create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")
{8}: Draw two cards and create a 2/2 colorless Robot artifact creature token.

## Champion of the Flame
{1}{R} — Creature — Human Warrior — 1/1 — common
Trample
This creature gets +2/+2 for each Aura and Equipment attached to it.

## Betrayal
{U} — Enchantment — Aura — common
Enchant creature an opponent controls
Whenever enchanted creature becomes tapped, you draw a card.

## Invasive Maneuvers
{1}{R} — Instant — uncommon
Invasive Maneuvers deals 3 damage to target creature. It deals 5 damage instead if you control a Spacecraft.

## Liliana, Death Mage
{4}{B}{B} — Legendary Planeswalker — Liliana — mythic
+1: Return up to one target creature card from your graveyard to your hand.
−3: Destroy target creature. Its controller loses 2 life.
−7: Target opponent loses 2 life for each creature card in their graveyard.

## Cloudpost
(no cost) — Land — Locus — common
This land enters tapped.
{T}: Add {C} for each Locus on the battlefield.

## Disturbing Conversion
{1}{U} — Enchantment — Aura — common
Flash
Enchant creature
When this Aura enters, each player mills two cards.
Enchanted creature gets -X/-0, where X is the number of cards in its controller's graveyard.

## Dread
{3}{B}{B}{B} — Creature — Elemental Incarnation — 6/6 — rare
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.)
Whenever a creature deals damage to you, destroy it.
When Dread is put into a graveyard from anywhere, shuffle it into its owner's library.

## Writ of Return
{3}{B}{B} — Sorcery — rare
Return target creature card from your graveyard to the battlefield tapped.
Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

## Scale Blessing
{3}{W} — Instant — uncommon
Bolster 1, then put a +1/+1 counter on each creature you control with a +1/+1 counter on it. (To bolster 1, choose a creature with the least toughness among creatures you control and put a +1/+1 counter on it.)

## Lumbering Battlement
{4}{W} — Creature — Beast — 4/5 — rare
Vigilance
When this creature enters, exile any number of other nontoken creatures you control until it leaves the battlefield.
This creature gets +2/+2 for each card exiled with it.

## Nevermore
{1}{W}{W} — Enchantment — rare
As this enchantment enters, choose a nonland card name.
Spells with the chosen name can't be cast.

## Chittering Rats
{1}{B}{B} — Creature — Rat — 2/2 — common
When this creature enters, target opponent puts a card from their hand on top of their library.

## New Perspectives
{5}{U} — Enchantment — rare
When this enchantment enters, draw three cards.
As long as you have seven or more cards in hand, you may pay {0} rather than pay cycling costs.

## Vraska, Golgari Queen
{2}{B}{G} — Legendary Planeswalker — Vraska — mythic
+2: You may sacrifice another permanent. If you do, you gain 1 life and draw a card.
−3: Destroy target nonland permanent with mana value 3 or less.
−9: You get an emblem with "Whenever a creature you control deals combat damage to a player, that player loses the game."

## Viashino Racketeer
{2}{R} — Creature — Lizard Rogue — 2/1 — common
When this creature enters, you may discard a card. If you do, draw a card.

## Ravaging Horde
{3}{R}{R} — Creature — Human Soldier — 3/3 — uncommon
When this creature enters, destroy target land.

## Trusty Boomerang
{1} — Artifact — Equipment — uncommon
Equipped creature has "{1}, {T}: Tap target creature. Return Trusty Boomerang to its owner's hand."
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Tithing Blade // Consuming Sepulcher
{1}{B} — Artifact // Artifact — common
When this artifact enters, each opponent sacrifices a creature of their choice.
Craft with creature {4}{B} ({4}{B}, Exile this artifact, Exile a creature you control or a creature card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // At the beginning of your upkeep, each opponent loses 1 life and you gain 1 life.

## Sword of Kaldra
{4} — Legendary Artifact — Equipment — rare
Equipped creature gets +5/+5.
Whenever equipped creature deals damage to a creature, exile that creature. (Exile it only if it's still on the battlefield.)
Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

## Springleaf Parade
{X}{G}{G} — Enchantment — rare
When this enchantment enters, create X 1/1 colorless Shapeshifter creature tokens with changeling. (They're every creature type.)
Creature tokens you control have "{T}: Add one mana of any color."

## Llanowar Reborn
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {G}.
Graft 1 (This land enters with a +1/+1 counter on it. Whenever a creature enters, you may move a +1/+1 counter from this land onto it.)

## Hidden Ancients
{1}{G} — Enchantment — uncommon
When an opponent casts an enchantment spell, if this permanent is an enchantment, it becomes a 5/5 Treefolk creature.

## Pendrell Mists
{3}{U} — Enchantment — rare
All creatures have "At the beginning of your upkeep, sacrifice this creature unless you pay {1}."

## Donald Blake, Guise of Thor
{1}{W} — Legendary Creature — Human Doctor — 1/3 — uncommon
Lifelink
Power-up — {4}{W}{W}: Put two +1/+1 counters and a flying counter on Donald Blake. He becomes a God Warrior Hero. (He loses all other creature types. Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

## Artisan of Kozilek
{9} — Creature — Eldrazi — 10/9 — uncommon
When you cast this spell, you may return target creature card from your graveyard to the battlefield.
Annihilator 2 (Whenever this creature attacks, defending player sacrifices two permanents of their choice.)

## Ongoing Investigation
{1}{U} — Enchantment — uncommon
Whenever one or more creatures you control deal combat damage to a player, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
{1}{G}, Exile a creature card from your graveyard: Investigate. You gain 2 life.

## Jazal Goldmane
{2}{W}{W} — Legendary Creature — Cat Warrior — 4/4 — rare
First strike (This creature deals combat damage before creatures without first strike.)
{3}{W}{W}: Attacking creatures you control get +X/+X until end of turn, where X is the number of attacking creatures.

## Scuttlegator
{4}{G/U}{G/U} — Creature — Crab Turtle Crocodile — 6/6 — common
Defender
{6}{G/U}{G/U}: Adapt 3. (If this creature has no +1/+1 counters on it, put three +1/+1 counters on it.)
As long as this creature has a +1/+1 counter on it, it can attack as though it didn't have defender.

## Day of the Dragons
{4}{U}{U}{U} — Enchantment — rare
When this enchantment enters, exile all creatures you control. Then create that many 5/5 red Dragon creature tokens with flying.
When this enchantment leaves the battlefield, sacrifice all Dragons you control. Then return the exiled cards to the battlefield under your control.

## Overgrowth Elemental
{2}{G} — Creature — Elemental — 3/2 — uncommon
When this creature enters, put a +1/+1 counter on another target Elemental you control.
Whenever another creature you control dies, you gain 1 life. If that creature was an Elemental, put a +1/+1 counter on this creature.

## Archon of the Wild Rose
{2}{W}{W} — Creature — Archon — 4/4 — rare
Flying
Other creatures you control that are enchanted by Auras you control have base power and toughness 4/4 and have flying.

## Abstruse Appropriation
{2}{W}{B} — Instant — rare
Devoid (This card has no color.)
Exile target nonland permanent. You may cast that card for as long as it remains exiled, and you may spend colorless mana as though it were mana of any color to cast that spell.

## Herald of Slaanesh
{2}{R} — Creature — Demon — 2/2 — uncommon
Locus of Slaanesh — Demon spells you cast cost {2} less to cast.
Other Demons you control have haste.

## Sphinx of False Conclusions
{2}{U}{U} — Creature — Sphinx Illusion — 4/2 — rare
Flash
Flying
Whenever this creature attacks, draw a card, then discard a card.
When this creature dies, if it isn't a token, create a token that's a copy of it.

## Vraska Joins Up
{B}{G} — Legendary Enchantment — rare
When Vraska Joins Up enters, put a deathtouch counter on each creature you control.
Whenever a legendary creature you control deals combat damage to a player, draw a card.

## Collective Inferno
{3}{R}{R} — Enchantment — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
As this enchantment enters, choose a creature type.
Double all damage that sources you control of the chosen type would deal.

## Worldsoul Colossus
{X}{G}{W} — Creature — Elemental — 0/0 — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
This creature enters with X +1/+1 counters on it.

## Scorch Rider
{3}{R} — Creature — Human Warrior — 4/3 — common
Kicker {1}{R} (You may pay an additional {1}{R} as you cast this spell.)
When this creature enters, if it was kicked, it gains haste until end of turn.

## Mechanized Production
{2}{U}{U} — Enchantment — Aura — mythic
Enchant artifact you control
At the beginning of your upkeep, create a token that's a copy of enchanted artifact. Then if you control eight or more artifacts with the same name as one another, you win the game.

## Skyshroud Elite
{G} — Creature — Elf — 1/1 — uncommon
This creature gets +1/+2 as long as an opponent controls a nonbasic land.

## Doppelgang
{X}{X}{X}{G}{U} — Sorcery — rare
For each of X target permanents, create X tokens that are copies of that permanent.

## Izzet Chronarch
{3}{U}{R} — Creature — Human Wizard — 2/2 — common
When this creature enters, return target instant or sorcery card from your graveyard to your hand.

## Bogardan Rager
{5}{R} — Creature — Elemental — 3/4 — common
Flash (You may cast this spell any time you could cast an instant.)
When this creature enters, target creature gets +4/+0 until end of turn.

## Frontier Warmonger
{3}{R} — Creature — Human Warrior — 4/4 — rare
Whenever one or more creatures attack one of your opponents or a planeswalker they control, those creatures gain menace until end of turn.

## Talisman of Indulgence
{2} — Artifact — uncommon
{T}: Add {C}.
{T}: Add {B} or {R}. This artifact deals 1 damage to you.

## Body Count
{2}{B} — Instant — rare
Spectacle {B} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.)
Draw a card for each creature that died under your control this turn.

## Disrupting Shoal
{X}{U}{U} — Instant — Arcane — rare
You may exile a blue card with mana value X from your hand rather than pay this spell's mana cost.
Counter target spell if its mana value is X.

## Battle Sliver
{4}{R} — Creature — Sliver — 3/3 — uncommon
Sliver creatures you control get +2/+0.

## Devout Lightcaster
{W}{W}{W} — Creature — Kor Cleric — 2/2 — rare
Protection from black
When this creature enters, exile target black permanent.

## Contaminant Grafter
{4}{G} — Creature — Phyrexian Druid — 5/5 — rare
Trample, toxic 1
Whenever one or more creatures you control deal combat damage to one or more players, proliferate.
Corrupted — At the beginning of your end step, if an opponent has three or more poison counters, draw a card, then you may put a land card from your hand onto the battlefield.

## Flaring Flame-Kin
{2}{R} — Creature — Elemental Warrior — 2/2 — uncommon
As long as this creature is enchanted, it gets +2/+2, has trample, and has "{R}: This creature gets +1/+0 until end of turn."

## March of the Machines
{3}{U} — Enchantment — rare
Each noncreature artifact is an artifact creature with power and toughness each equal to its mana value. (Equipment that's a creature can't equip a creature.)

## Force of Rage
{1}{R}{R} — Instant — rare
If it's not your turn, you may exile a red card from your hand rather than pay this spell's mana cost.
Create two 3/1 red Elemental creature tokens with trample and haste. Sacrifice those tokens at the beginning of your next upkeep.

## Anthropological Mission
{2}{U} — Enchantment — uncommon
Whenever you cast a noncreature spell, put a quest counter on this enchantment. Draw a card. Then discard a card unless this enchantment has three or more quest counters on it.

## Boulder Salvo
{4}{R} — Sorcery — common
Surge {1}{R} (You may cast this spell for its surge cost if you or a teammate has cast another spell this turn.)
Boulder Salvo deals 4 damage to target creature.

## Stromkirk Condemned
{B}{B} — Creature — Vampire Horror — 2/2 — rare
Discard a card: Vampires you control get +1/+1 until end of turn. Activate only once each turn.

## Arcbound Tracker
{2}{R} — Artifact Creature — Dog — 0/0 — common
Menace
Modular 2 (This creature enters with two +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.)
Whenever you cast a spell other than your first spell each turn, put a +1/+1 counter on this creature.

## Weatherlight Compleated
{2} — Legendary Artifact — Vehicle — 5/5 — mythic
Flying
As long as Weatherlight Compleated has four or more phyresis counters on it, it's a Phyrexian creature in addition to its other types.
Whenever a creature you control dies, put a phyresis counter on Weatherlight Compleated. Then draw a card if it has seven or more phyresis counters on it. If it doesn't, scry 1.

## Manifestation Sage
{G/U}{G/U}{G/U}{G/U} — Creature — Human Wizard — 2/2 — rare
When this creature enters, create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it, where X is the number of cards in your hand.

## Sporemound
{3}{G}{G} — Creature — Fungus — 3/3 — common
Landfall — Whenever a land you control enters, create a 1/1 green Saproling creature token.

## Feasting Hobbit
{1}{G} — Creature — Halfling Citizen — 2/2 — rare
Devour Food 3 (As this creature enters, you may sacrifice any number of Foods. It enters with three times that many +1/+1 counters on it.)
Creatures with power less than this creature's power can't block it.

## Featherbrained Filcher
{W} — Creature — Bird Mutant — 0/2 — uncommon
Flying
When this creature leaves the battlefield, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Reckless Spite
{1}{B}{B} — Instant — uncommon
Destroy two target nonblack creatures. You lose 5 life.

## Ammit Eternal
{2}{B} — Creature — Zombie Crocodile Demon — 5/5 — rare
Afflict 3 (Whenever this creature becomes blocked, defending player loses 3 life.)
Whenever an opponent casts a spell, put a -1/-1 counter on this creature.
Whenever this creature deals combat damage to a player, remove all -1/-1 counters from it.

## Wizard Class
{U} — Enchantment — Class — uncommon
(Gain the next level as a sorcery to add its ability.)
You have no maximum hand size.
{2}{U}: Level 2
When this Class becomes level 2, draw two cards.
{4}{U}: Level 3
Whenever you draw a card, put a +1/+1 counter on target creature you control.

## Field Trip
{2}{G} — Sorcery — common
Search your library for a basic Forest card, put that card onto the battlefield tapped, then shuffle.
Learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

## Daring Waverider
{4}{U}{U} — Creature — Otter Wizard — 4/4 — uncommon
When this creature enters, you may cast target instant or sorcery card with mana value 4 or less from your graveyard without paying its mana cost. If that spell would be put into your graveyard, exile it instead.

## Argivian Find
{W} — Instant — uncommon
Return target artifact or enchantment card from your graveyard to your hand.

## Suus Mahna Practitioner
{2}{U} — Creature — Vulcan Officer — 3/2 — common
Strange new worlds — {4}{U}, {T}: Tap target creature. This ability costs {X} less to activate, where X is the number of differently named lands you control.

## You Come to the Gnoll Camp
{1}{R} — Instant — common
Choose one —
• Intimidate Them — Up to two target creatures can't block this turn.
• Fend Them Off — Target creature gets +3/+1 until end of turn.

## Alhammarret, High Arbiter
{5}{U}{U} — Legendary Creature — Sphinx — 5/5 — rare
Flying
As Alhammarret enters, each opponent reveals their hand. You choose the name of a nonland card revealed this way.
Your opponents can't cast spells with the chosen name (as long as this creature is on the battlefield).

## Exultant Cultist
{2}{U} — Creature — Human Wizard — 2/2 — common
When this creature dies, draw a card.

## Pyromancer's Goggles
{5} — Legendary Artifact — mythic
{T}: Add {R}. When that mana is spent to cast a red instant or sorcery spell, copy that spell and you may choose new targets for the copy.

## Dragon Broodmother
{2}{R}{R}{R}{G} — Creature — Dragon — 4/4 — mythic
Flying
At the beginning of each upkeep, create a 1/1 red and green Dragon creature token with flying and devour 2. (As the token enters, you may sacrifice any number of creatures. It enters with twice that many +1/+1 counters on it.)

## Scaled Herbalist
{1}{G} — Creature — Lizard Druid — 1/3 — common
{T}: You may put a land card from your hand onto the battlefield.

## Flameshot
{3}{R} — Sorcery — uncommon
You may discard a Mountain card rather than pay this spell's mana cost.
Flameshot deals 3 damage divided as you choose among one, two, or three target creatures.

## Frankenstein's Monster
{X}{B}{B} — Creature — Zombie — 0/1 — rare
As this creature enters, exile X creature cards from your graveyard. If you can't, put this creature into its owner's graveyard instead of onto the battlefield. For each creature card exiled this way, this creature enters with a +2/+0, +1/+1, or +0/+2 counter on it.

## Fylgja
{W} — Enchantment — Aura — common
Enchant creature
This Aura enters with four healing counters on it.
Remove a healing counter from this Aura: Prevent the next 1 damage that would be dealt to enchanted creature this turn.
{2}{W}: Put a healing counter on this Aura.

## Brackish Trudge
{2}{B} — Creature — Fungus Beast — 4/2 — uncommon
This creature enters tapped.
{1}{B}: Return this card from your graveyard to your hand. Activate only if you gained life this turn.

## The Locust God
{4}{U}{R} — Legendary Creature — God — 4/4 — mythic
Flying
Whenever you draw a card, create a 1/1 blue and red Insect creature token with flying and haste.
{2}{U}{R}: Draw a card, then discard a card.
When The Locust God dies, return it to its owner's hand at the beginning of the next end step.

## Angel of Serenity
{4}{W}{W}{W} — Creature — Angel — 5/6 — mythic
Flying
When this creature enters, you may exile up to three other target creatures from the battlefield and/or creature cards from graveyards.
When this creature leaves the battlefield, return the exiled cards to their owners' hands.

## Halo-Charged Skaab
{4}{U} — Creature — Zombie — 4/4 — common
When this creature enters, each player mills two cards. Then you may put an instant, sorcery, or battle card from your graveyard on top of your library. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

## Nathan Drake, Treasure Hunter
{U}{B}{R} — Legendary Creature — Human Rogue — 3/2 — mythic
First strike
You may spend mana as though it were mana of any color to cast spells you don't own or to activate abilities of permanents you control but don't own.
Whenever Nathan Drake attacks, exile the top card of each player's library. You may cast a spell from among those cards.

## Wall of Lava
{1}{R}{R} — Creature — Wall — 1/3 — uncommon
Defender (This creature can't attack.)
{R}: This creature gets +1/+1 until end of turn.

## Foul Play
{1}{B} — Sorcery — uncommon
Destroy target creature with power 2 or less. Investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Scrap
{2}{R} — Instant — common
Destroy target artifact.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Eidolon of Inspiration
{1}{W}{W} — Enchantment Creature — Spirit — 2/2 — uncommon
At the beginning of combat on your turn, target creature you control gets +2/+0 until end of turn.

## Clash of Realities
{3}{R} — Enchantment — rare
All Spirits have "When this permanent enters, you may have it deal 3 damage to target non-Spirit creature."
Non-Spirit creatures have "When this creature enters, you may have it deal 3 damage to target Spirit creature."

## Coastal Piracy
{2}{U}{U} — Enchantment — uncommon
Whenever a creature you control deals combat damage to an opponent, you may draw a card.

## Faldorn, Dread Wolf Herald
{1}{R}{G} — Legendary Creature — Human Druid — 3/3 — mythic
Whenever you cast a spell from exile or a land you control enters from exile, create a 2/2 green Wolf creature token.
{1}, {T}, Discard a card: Exile the top card of your library. You may play it this turn.

## Ink Dissolver
{1}{U} — Creature — Merfolk Wizard — 2/1 — common
Kinship — At the beginning of your upkeep, you may look at the top card of your library. If it shares a creature type with this creature, you may reveal it. If you do, each opponent mills three cards.

## Steel-Plume Marshal
{3}{W}{W} — Creature — Bird Soldier — 3/3 — rare
Flying
Whenever this creature attacks, other attacking creatures you control with flying get +2/+2 until end of turn.

## Cragplate Baloth
{5}{G}{G} — Creature — Beast — 6/6 — rare
Kicker {2}{G}
This spell can't be countered.
Hexproof, haste
If this creature was kicked, it enters with four +1/+1 counters on it.

## Fathom Fleet Cutthroat
{3}{B} — Creature — Human Pirate — 3/3 — common
When this creature enters, destroy target creature an opponent controls that was dealt damage this turn.

## Rise of the Hobgoblins
{R/W}{R/W} — Enchantment — rare
When this enchantment enters, you may pay {X}. If you do, create X 1/1 red and white Goblin Soldier creature tokens.
{R/W}: Red creatures and white creatures you control gain first strike until end of turn.

## Puresteel Paladin
{W}{W} — Creature — Human Knight — 2/2 — rare
Whenever an Equipment you control enters, you may draw a card.
Metalcraft — Equipment you control have equip {0} as long as you control three or more artifacts.

## Henge Guardian
{5} — Artifact Creature — Dragon Wurm — 3/4 — uncommon
{2}: This creature gains trample until end of turn.

## Dwarven Hold
(no cost) — Land — rare
This land enters tapped.
You may choose not to untap this land during your untap step.
At the beginning of your upkeep, if this land is tapped, put a storage counter on it.
{T}, Remove any number of storage counters from this land: Add {R} for each storage counter removed this way.

## Hypergenesis
(no cost) — Sorcery — mythic
Suspend 3—{1}{G}{G}
Starting with you, each player may put an artifact, creature, enchantment, or land card from their hand onto the battlefield. Repeat this process until no one puts a card onto the battlefield.

## Realm Seekers
{4}{G}{G} — Creature — Elf Scout — 0/0 — rare
This creature enters with X +1/+1 counters on it, where X is the total number of cards in all players' hands.
{2}{G}, Remove a +1/+1 counter from this creature: Search your library for a land card, reveal it, put it into your hand, then shuffle.

## Selesnya Guildmage
{G/W}{G/W} — Creature — Elf Wizard — 2/2 — uncommon
{3}{G}: Create a 1/1 green Saproling creature token.
{3}{W}: Creatures you control get +1/+1 until end of turn.

## Desperate Sentry
{2}{W} — Creature — Human Soldier — 1/2 — common
When this creature dies, create a 3/2 colorless Eldrazi Horror creature token.
Delirium — This creature gets +3/+0 as long as there are four or more card types among cards in your graveyard.

## Quicksilver Amulet
{4} — Artifact — rare
{4}, {T}: You may put a creature card from your hand onto the battlefield.

## Sealed Fate
{X}{U}{B} — Sorcery — uncommon
Look at the top X cards of target opponent's library. Exile one of those cards and put the rest back on top of that player's library in any order.

## Errant, Street Artist
{U} — Legendary Creature — Human Rogue — 0/3 — rare
Flash
Defender, haste
{1}{U}, {T}: Copy target spell you control that wasn't cast. You may choose new targets for the copy.

## Sky Scourer
{1}{B} — Creature — Eldrazi Drone — 1/2 — common
Devoid (This card has no color.)
Flying
Whenever you cast a colorless spell, this creature gets +1/+0 until end of turn.

## Nissa, Worldwaker
{3}{G}{G} — Legendary Planeswalker — Nissa — mythic
+1: Target land you control becomes a 4/4 Elemental creature with trample. It's still a land.
+1: Untap up to four target Forests.
−7: Search your library for any number of basic land cards, put them onto the battlefield, then shuffle. Those lands become 4/4 Elemental creatures with trample. They're still lands.

## Case of the Shattered Pact
{2} — Enchantment — Case — uncommon
When this Case enters, search your library for a basic land card, reveal it, put it into your hand, then shuffle.
To solve — There are five colors among permanents you control. (If unsolved, solve at the beginning of your end step.)
Solved — At the beginning of combat on your turn, target creature you control gains flying, double strike, and vigilance until end of turn.

## Seer's Lantern
{3} — Artifact — common
{T}: Add {C}.
{2}, {T}: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Champion of the Parish
{W} — Creature — Human Soldier — 1/1 — rare
Whenever another Human you control enters, put a +1/+1 counter on this creature.

## Trusty Machete
{1} — Artifact — Equipment — uncommon
Equipped creature gets +2/+1.
Equip {2}

## Donatello, Way with Machines
{2}{U} — Legendary Creature — Mutant Ninja Turtle — 1/2 — uncommon
Flying
Whenever an artifact you control enters, put a +1/+1 counter on Donatello.

## Oracle's Restoration
{G} — Sorcery — common
Target creature you control gets +1/+1 until end of turn. You draw a card and gain 1 life.

## Battlefront Krushok
{4}{G} — Creature — Beast — 3/4 — uncommon
This creature can't be blocked by more than one creature.
Each creature you control with a +1/+1 counter on it can't be blocked by more than one creature.

## Scute Swarm
{2}{G} — Creature — Insect — 1/1 — rare
Landfall — Whenever a land you control enters, create a 1/1 green Insect creature token. If you control six or more lands, create a token that's a copy of this creature instead.

## Maze Rusher
{5}{R} — Creature — Elemental — 6/3 — common
Haste
Multicolored creatures you control have haste.

## Memory Theft
{2}{B} — Sorcery — common
Target opponent reveals their hand. You choose a nonland card from it. That player discards that card. You may put a card that has an Adventure that player owns from exile into that player's graveyard.

## Vizier of Deferment
{2}{W} — Creature — Human Cleric — 2/2 — uncommon
Flash
When this creature enters, you may exile target creature if it attacked or blocked this turn. Return that card to the battlefield under its owner's control at the beginning of the next end step.

## Turn Aside
{U} — Instant — common
Counter target spell that targets a permanent you control.

## Warriors' Lesson
{G} — Instant — uncommon
Until end of turn, up to two target creatures you control each gain "Whenever this creature deals combat damage to a player, draw a card."

## Robe of the Archmagi
{2}{U} — Artifact — Equipment — rare
Whenever equipped creature deals combat damage to a player, you draw that many cards.
Equip {4}
Equip Shaman, Warlock, or Wizard {1}

## Putrid Pals
{2}{B/G}{B/G} — Creature — Human Ooze Mutant — 3/3 — common
Deathtouch
Disappear — This creature enters with two +1/+1 counters on it if a permanent left the battlefield under your control this turn.

## Yeva, Nature's Herald
{2}{G}{G} — Legendary Creature — Elf Shaman — 4/4 — rare
Flash (You may cast this spell any time you could cast an instant.)
You may cast green creature spells as though they had flash.

## Ninja Pizza
{2}{G} — Enchantment — rare
Foods you control have "{T}, Sacrifice this artifact: Add one mana of any color."
At the beginning of your second main phase, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Kyler, Sigardian Emissary
{3}{G}{W} — Legendary Creature — Human Cleric — 2/2 — mythic
Whenever another Human you control enters, put a +1/+1 counter on Kyler.
Other Humans you control get +1/+1 for each counter on Kyler.

## Garruk's Harbinger
{1}{G}{G} — Creature — Beast — 4/3 — rare
Hexproof from black
Whenever this creature deals combat damage to a player or planeswalker, look at that many cards from the top of your library. You may reveal a creature card or Garruk planeswalker card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Fickle Efreet
{3}{R} — Creature — Efreet — 5/2 — rare
Whenever this creature attacks or blocks, flip a coin at end of combat. If you lose the flip, an opponent gains control of this creature.

## Expert-Level Safe
{2} — Artifact — uncommon
When this artifact enters, exile the top two cards of your library face down.
{1}, {T}: You and target opponent each secretly choose 1, 2, or 3. Then those choices are revealed. If they match, sacrifice this artifact and put all cards exiled with it into their owners' hands. Otherwise, exile the top card of your library face down.

## Gallows Warden
{4}{W} — Creature — Spirit — 3/3 — uncommon
Flying
Other Spirit creatures you control get +0/+1.

## Linvala, Keeper of Silence
{2}{W}{W} — Legendary Creature — Angel — 3/4 — mythic
Flying
Activated abilities of creatures your opponents control can't be activated.

## Josu Vess, Lich Knight
{2}{B}{B} — Legendary Creature — Zombie Knight — 4/5 — rare
Kicker {5}{B} (You may pay an additional {5}{B} as you cast this spell.)
Menace
When Josu Vess enters, if he was kicked, create eight 2/2 black Zombie Knight creature tokens with menace.

## Major Teroh
{3}{W} — Legendary Creature — Bird Soldier — 2/3 — rare
Flying
{3}{W}{W}, Sacrifice Major Teroh: Exile all black creatures.

## Burnout Bashtronaut
{R} — Creature — Goblin Warrior — 1/1 — rare
Menace
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
{2}: This creature gets +1/+0 until end of turn.
Max speed — This creature has double strike.

## Briarknit Kami
{3}{G}{G} — Creature — Spirit — 3/3 — uncommon
Whenever you cast a Spirit or Arcane spell, put a +1/+1 counter on target creature.

## Sylvan Shepherd
{2}{G} — Creature — Human Druid — 2/3 — common
Vigilance
Whenever this creature attacks, roll a d20.
1—9 | You gain 1 life.
10—19 | You gain 2 life.
20 | You gain 5 life.

## Drown in Sorrow
{1}{B}{B} — Sorcery — common
All creatures get -2/-2 until end of turn. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Exhilarating Elocution
{2}{W}{B} — Sorcery — common
Put two +1/+1 counters on target creature you control. Other creatures you control get +1/+1 until end of turn.

## Truce
{2}{W} — Instant — rare
Each player may draw up to two cards. For each card less than two a player draws this way, that player gains 2 life.

## Rampaging Monument
{4} — Artifact Creature — Cleric — 0/0 — uncommon
Trample
This creature enters with three +1/+1 counters on it.
Whenever you cast a multicolored spell, put a +1/+1 counter on this creature.

## Spectral Hunt-Caller
{4}{G} — Creature — Wolf Spirit — 4/4 — common
{5}{G}: Creatures you control get +1/+1 and gain trample until end of turn.

## Mothrider Patrol
{W} — Creature — Fox Warrior — 1/1 — common
Flying
{3}{W}, {T}: Tap target creature.

## Humble Naturalist
{1}{G} — Creature — Human Druid — 1/3 — common
{T}: Add one mana of any color. Spend this mana only to cast a creature spell.

## Zealous Display
{2}{W} — Instant — common
Creatures you control get +2/+0 until end of turn. If it's not your turn, untap those creatures.

## Sunscape Familiar
{1}{W} — Creature — Wall — 0/3 — common
Defender (This creature can't attack.)
Green spells and blue spells you cast cost {1} less to cast.

## Unagi's Spray
{U} — Instant — common
Target creature gets -4/-0 until end of turn. If you control a Fish, Octopus, Otter, Seal, Serpent, or Whale, draw a card.

## Griffin Dreamfinder
{3}{W}{W} — Creature — Griffin — 1/4 — common
Flying
When this creature enters, return target enchantment card from your graveyard to your hand.

## Volatile Fault
(no cost) — Land — Cave — uncommon
{T}: Add {C}.
{1}, {T}, Sacrifice this land: Destroy target nonbasic land an opponent controls. That player may search their library for a basic land card, put it onto the battlefield, then shuffle. You create a Treasure token.

## Triumphant Chomp
{R} — Sorcery — uncommon
Triumphant Chomp deals damage to target creature equal to 2 or the greatest power among Dinosaurs you control, whichever is greater.

## Mount Doom
(no cost) — Legendary Land — mythic
{T}, Pay 1 life: Add {B} or {R}.
{1}{B}{R}, {T}: Mount Doom deals 1 damage to each opponent.
{5}{B}{R}, {T}, Sacrifice Mount Doom and a legendary artifact: Choose up to two creatures, then destroy the rest. Activate only as a sorcery.

## Aetherplasm
{2}{U}{U} — Creature — Illusion — 1/1 — uncommon
Whenever this creature blocks a creature, you may return this creature to its owner's hand. If you do, you may put a creature card from your hand onto the battlefield blocking that creature.
