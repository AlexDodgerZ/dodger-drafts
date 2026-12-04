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

## Worldsoul's Rage
{X}{R}{G} — Sorcery — rare
Worldsoul's Rage deals X damage to any target. Put up to X land cards from your hand and/or graveyard onto the battlefield tapped.

## Mogis's Warhound
{1}{R} — Enchantment Creature — Dog — 2/2 — uncommon
Bestow {2}{R} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
This creature attacks each combat if able.
Enchanted creature gets +2/+2 and attacks each combat if able.

## Flailing Manticore
{3}{R} — Creature — Manticore — 3/3 — rare
Flying, first strike
{1}: This creature gets +1/+1 until end of turn. Any player may activate this ability.
{1}: This creature gets -1/-1 until end of turn. Any player may activate this ability.

## Implements of Sacrifice
{2} — Artifact — rare
{1}, {T}, Sacrifice this artifact: Add two mana of any one color.

## Rictus Robber
{3}{B} — Creature — Zombie Rogue — 4/3 — uncommon
When this creature enters, if a creature died this turn, create a 2/2 blue and black Zombie Rogue creature token.
Plot {2}{B} (You may pay {2}{B} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Grasping Shadows // Shadows' Lair
{3}{B} — Enchantment // Land — Cave — uncommon
Whenever a creature you control attacks alone, it gains deathtouch and lifelink until end of turn. Put a dread counter on this enchantment. Then if there are three or more dread counters on it, transform it. // (Transforms from Grasping Shadows.)
{T}: Add {B}.
{B}, {T}, Remove a dread counter from this land: You draw a card and you lose 1 life.

## Roxxon Brutes
{4}{B} — Creature — Human Berserker Villain — 4/4 — common
Menace (This creature can't be blocked except by two or more creatures.)
Whenever you draw your second card each turn, put a +1/+1 counter on target creature.
Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Shifting Sliver
{3}{U} — Creature — Sliver — 2/2 — uncommon
Slivers can't be blocked except by Slivers.

## Meria, Scholar of Antiquity
{1}{R}{G} — Legendary Creature — Elf Artificer — 3/3 — rare
Tap an untapped nontoken artifact you control: Add {G}.
Tap two untapped nontoken artifacts you control: Exile the top card of your library. You may play it this turn.

## Viashino Shanktail
{3}{R} — Creature — Lizard Warrior — 3/1 — uncommon
First strike
Bloodrush — {2}{R}, Discard this card: Target attacking creature gets +3/+1 and gains first strike until end of turn.

## Millikin
{2} — Artifact Creature — Construct — 0/1 — uncommon
{T}, Mill a card: Add {C}. (Activate only as an instant. To mill a card, put the top card of your library into your graveyard.)

## Wild Ride
{R} — Sorcery — common
Target creature gets +3/+0 and gains haste until end of turn.
Harmonize {4}{R} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

## Tempting Licid
{2}{G} — Creature — Licid — 2/2 — uncommon
{G}, {T}: This creature loses this ability and becomes an Aura enchantment with enchant creature. Attach it to target creature. You may pay {G} to end this effect.
All creatures able to block enchanted creature do so.

## Shade's Breath
{1}{B} — Instant — uncommon
Until end of turn, each creature you control becomes a black Shade and gains "{B}: This creature gets +1/+1 until end of turn."

## Into the Wilds
{3}{G} — Enchantment — rare
At the beginning of your upkeep, look at the top card of your library. If it's a land card, you may put it onto the battlefield.

## Divine Reckoning
{2}{W}{W} — Sorcery — rare
Each player chooses a creature they control. Destroy the rest.
Flashback {5}{W}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Cauldron Haze
{1}{W/B} — Instant — uncommon
Choose any number of target creatures. Each of those creatures gains persist until end of turn. (When it dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Suplex
{1}{R} — Sorcery — common
Choose one —
• Suplex deals 3 damage to target creature. If that creature would die this turn, exile it instead.
• Exile target artifact.

## Mask of the Jadecrafter
{2} — Artifact — uncommon
{X}, {T}, Sacrifice this artifact: Create an X/X colorless Golem artifact creature token. Activate only as a sorcery.
Unearth {2}{G} ({2}{G}: Return this card from your graveyard to the battlefield. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Rakdos Ickspitter
{1}{B}{R} — Creature — Thrull — 1/1 — common
{T}: This creature deals 1 damage to target creature and that creature's controller loses 1 life.

## Urza's Ruinous Blast
{4}{W} — Legendary Sorcery — rare
(You may cast a legendary sorcery only if you control a legendary creature or planeswalker.)
Exile all nonland permanents that aren't legendary.

## Uyo, Silent Prophet
{4}{U}{U} — Legendary Creature — Moonfolk Wizard — 4/4 — rare
Flying
{2}, Return two lands you control to their owner's hand: Copy target instant or sorcery spell. You may choose new targets for the copy.

## Embereth Shieldbreaker // Battle Display
{1}{R} // {R} — Creature — Human Knight // Sorcery — Adventure — 2/1 — uncommon
// Destroy target artifact. (Then exile this card. You may cast the creature later from exile.)

## Hulk, Always Angry
{5}{R}{R} — Legendary Creature — Gamma Berserker Hero — 9/9 — rare
Trample
When Hulk enters, destroy all artifacts.
Hulk attacks each combat if able.

## One with the Kami
{3}{G} — Enchantment — Aura — rare
Flash
Enchant creature you control
Whenever enchanted creature or another modified creature you control dies, create X 1/1 colorless Spirit creature tokens, where X is that creature's power. (Equipment, Auras you control, and counters are modifications.)

## Renounce
{1}{W} — Instant — uncommon
Sacrifice any number of permanents. You gain 2 life for each permanent sacrificed this way.

## Chant of Vitu-Ghazi
{6}{W}{W} — Instant — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Prevent all damage that would be dealt by creatures this turn. You gain life equal to the damage prevented this way.

## White Ward
{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has protection from white. This effect doesn't remove this Aura.

## Scorpion's Sting
{1}{B} — Instant — common
Target creature gets -3/-3 until end of turn.

## Touchstone
{2} — Artifact — uncommon
{T}: Tap target artifact you don't control.

## Jhoira of the Ghitu
{1}{U}{R} — Legendary Creature — Human Wizard — 2/2 — rare
{2}, Exile a nonland card from your hand: Put four time counters on the exiled card. If it doesn't have suspend, it gains suspend. (At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. If it's a creature, it has haste.)

## Eiganjo, Seat of the Empire
(no cost) — Legendary Land — rare
{T}: Add {W}.
Channel — {2}{W}, Discard this card: It deals 4 damage to target attacking or blocking creature. This ability costs {1} less to activate for each legendary creature you control.

## Mirror Sheen
{1}{U/R}{U/R} — Enchantment — rare
{1}{U/R}{U/R}: Copy target instant or sorcery spell that targets you. You may choose new targets for the copy.

## Kindle
{1}{R} — Instant — common
Kindle deals X damage to any target, where X is 2 plus the number of cards named Kindle in all graveyards.

## Battlefield Butcher
{2}{B} — Creature — Human Soldier — 1/4 — uncommon
{5}, {T}: Each opponent loses 2 life. This ability costs {1} less to activate for each creature card in your graveyard.

## Slickshot Vault-Buster
{2}{U} — Creature — Human Rogue — 1/4 — common
Vigilance
This creature gets +2/+0 as long as you've committed a crime this turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## Riptide Pilferer
{1}{U} — Creature — Merfolk Rogue — 1/1 — uncommon
Whenever this creature deals combat damage to a player, that player discards a card.
Morph {U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Nervous Gardener
{1}{G} — Creature — Dryad — 2/2 — common
Disguise {G} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
When this creature is turned face up, search your library for a land card with a basic land type, reveal it, put it into your hand, then shuffle.

## Octavia, Living Thesis
{8}{U}{U} — Legendary Creature — Elemental Octopus — 8/8 — rare
This spell costs {8} less to cast if you have eight or more instant and/or sorcery cards in your graveyard.
Ward {8}
Magecraft — Whenever you cast or copy an instant or sorcery spell, target creature has base power and toughness 8/8 until end of turn.

## Blood-Chin Rager
{1}{B} — Creature — Human Warrior — 2/2 — uncommon
Whenever this creature attacks, Warrior creatures you control gain menace until end of turn. (They can't be blocked except by two or more creatures.)

## Crash the Party
{5}{G} — Instant — rare
Create a tapped 4/4 green Rhino Warrior creature token for each tapped creature you control.

## Allure of the Unknown
{3}{B}{R} — Sorcery — rare
Reveal the top six cards of your library. An opponent exiles a nonland card from among them, then you put the rest into your hand. That opponent may cast the exiled card without paying its mana cost.

## Override
{2}{U} — Instant — common
Counter target spell unless its controller pays {1} for each artifact you control.

## Urborg Lhurgoyf
{1}{G} — Creature — Lhurgoyf — */1+* — rare
Kicker {U} and/or {B} (You may pay an additional {U} and/or {B} as you cast this spell.)
As this creature enters, mill three cards for each time it was kicked.
Urborg Lhurgoyf's power is equal to the number of creature cards in your graveyard and its toughness is equal to that number plus 1.

## Strip Bare
{W} — Instant — common
Destroy all Auras and Equipment attached to target creature.

## Oppressive Rays
{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block unless its controller pays {3}.
Activated abilities of enchanted creature cost {3} more to activate.

## Boros Guildmage
{R/W}{R/W} — Creature — Human Wizard — 2/2 — uncommon
{1}{R}: Target creature gains haste until end of turn.
{1}{W}: Target creature gains first strike until end of turn.

## Bladecoil Serpent
{X}{6} — Artifact Creature — Serpent — 5/4 — mythic
When this creature enters, for each {U}{U} spent to cast it, draw a card.
When this creature enters, for each {B}{B} spent to cast it, each opponent discards a card.
When this creature enters, for each {R}{R} spent to cast it, it gets +1/+0 and gains trample and haste until end of turn.

## Hunting Moa
{2}{G} — Creature — Bird Beast — 3/2 — uncommon
Echo {2}{G} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature enters or dies, put a +1/+1 counter on target creature.

## Dauthi Embrace
{2}{B} — Enchantment — uncommon
{B}{B}: Target creature gains shadow until end of turn. (It can block or be blocked by only creatures with shadow.)

## Soul Shatter
{2}{B} — Instant — rare
Each opponent sacrifices a creature or planeswalker with the greatest mana value among creatures and planeswalkers they control.

## Myr Battlesphere
{7} — Artifact Creature — Myr Construct — 4/7 — rare
When this creature enters, create four 1/1 colorless Myr artifact creature tokens.
Whenever this creature attacks, you may tap X untapped Myr you control. If you do, this creature gets +X/+0 until end of turn and deals X damage to the player or planeswalker it's attacking.

## Moss Diamond
{2} — Artifact — common
This artifact enters tapped.
{T}: Add {G}.

## Unified Front
{3}{W} — Sorcery — uncommon
Converge — Create a 1/1 white Kor Ally creature token for each color of mana spent to cast this spell.

## Acrobatic Cheerleader
{1}{W} — Creature — Human Survivor — 2/2 — common
Survival — At the beginning of your second main phase, if this creature is tapped, put a flying counter on it. This ability triggers only once.

## Forsaken Miner
{B} — Creature — Skeleton Rogue — 2/2 — uncommon
This creature can't block.
Whenever you commit a crime, you may pay {B}. If you do, return this card from your graveyard to the battlefield. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## Shatterskull Minotaur
{4}{R}{R} — Creature — Minotaur Warrior — 5/4 — uncommon
This spell costs {1} less to cast for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)
Haste

## Cadaver Imp
{1}{B}{B} — Creature — Imp — 1/1 — common
Flying
When this creature enters, you may return target creature card from your graveyard to your hand.

## Ob Nixilis, the Hate-Twisted
{3}{B}{B} — Legendary Planeswalker — Nixilis — uncommon
Whenever an opponent draws a card, Ob Nixilis deals 1 damage to that player.
−2: Destroy target creature. Its controller draws two cards.

## Dread Rider
{5}{B} — Creature — Spirit Knight — 3/7 — common
{1}{B}, {T}, Exile a creature card from your graveyard: Target opponent loses 3 life.

## Anchovy & Banana Pizza
{2}{B}{B} — Artifact — Food — common
When this artifact enters, destroy target creature.
{2}, {T}, Sacrifice this artifact: You gain 3 life.

## Felidar Cub
{1}{W} — Creature — Cat Beast — 2/2 — common
Sacrifice this creature: Destroy target enchantment.

## Roots of Wisdom
{1}{G} — Sorcery — common
Mill three cards, then return a land card or Elf card from your graveyard to your hand. If you can't, draw a card. (To mill a card, put the top card of your library into your graveyard.)

## Scavenged Brawler
{6} — Artifact Creature — Construct — 4/4 — rare
Flying, vigilance, trample, lifelink
{5}, Exile this card from your graveyard: Choose target creature. Put four +1/+1 counters, a flying counter, a vigilance counter, a trample counter, and a lifelink counter on that creature. Activate only as a sorcery.

## Stupefying Touch
{1}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, draw a card.
Enchanted creature's activated abilities can't be activated.

## Fathom Fleet Firebrand
{1}{R} — Creature — Human Pirate — 2/2 — common
{1}{R}: This creature gets +1/+0 until end of turn.

## Wintermoon Mesa
(no cost) — Land — rare
This land enters tapped.
{T}: Add {C}.
{2}, {T}, Sacrifice this land: Tap two target lands.

## Thor, Guardian of Midgard
{3}{R}{R} — Legendary Creature — God Warrior Hero — 5/5 — rare
Flying
Whenever a source you control deals noncombat damage to an opponent, you may exile that many cards from the top of your library. You may play those cards this turn.

## Conjured Currency
{5}{U} — Enchantment — rare
At the beginning of your upkeep, you may exchange control of this enchantment and target permanent you neither own nor control.

## Midnight Tilling
{1}{G} — Instant — common
Mill four cards, then you may return a permanent card from among them to your hand. (To mill four cards, put the top four cards of your library into your graveyard.)

## Hoarding Dragon
{3}{R}{R} — Creature — Dragon — 4/4 — uncommon
Flying
When this creature enters, you may search your library for an artifact card, exile it, then shuffle.
When this creature dies, you may put the exiled card into its owner's hand.

## Wayta, Trainer Prodigy
{R}{G}{W} — Legendary Creature — Human Warrior — 1/5 — mythic
Haste
{2}{G}, {T}: Target creature you control fights another target creature. This ability costs {2} less to activate if it targets two creatures you control.
If a creature you control being dealt damage causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.

## Quicksilver Wall
{2}{U} — Creature — Wall — 1/6 — uncommon
Defender (This creature can't attack.)
{4}: Return this creature to its owner's hand. Any player may activate this ability.

## Aetherwind Basker
{4}{G}{G}{G} — Creature — Lizard — 7/7 — mythic
Trample
Whenever this creature enters or attacks, you get {E} (an energy counter) for each creature you control.
Pay {E}: This creature gets +1/+1 until end of turn.

## Flamecache Gecko
{1}{R} — Creature — Lizard Warlock — 2/2 — uncommon
When this creature enters, if an opponent lost life this turn, add {B}{R}.
{1}{R}, Discard a card: Draw a card.

## Flame-Chain Mauler
{1}{R} — Creature — Elemental Warrior — 2/2 — common
{1}{R}: This creature gets +1/+0 and gains menace until end of turn. (It can't be blocked except by two or more creatures.)

## Invasion of Eldraine // Prickle Faeries
{3}{B} — Battle — Siege // Creature — Faerie — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, target opponent discards two cards. // Flying
At the beginning of each opponent's upkeep, if that player has two or fewer cards in hand, this creature deals 2 damage to them.

## Saskia the Unyielding
{B}{R}{G}{W} — Legendary Creature — Human Soldier — 3/4 — mythic
Vigilance, haste
As Saskia enters, choose a player.
Whenever a creature you control deals combat damage to a player, it deals that much damage to the chosen player.

## Pull from the Deep
{2}{U}{U} — Sorcery — uncommon
Return up to one target instant card and up to one target sorcery card from your graveyard to your hand. Exile Pull from the Deep.

## Echoing Assault
{4}{R} — Enchantment — rare
Creature tokens you control have menace.
Whenever you attack a player, choose target nontoken creature that's attacking that player. Create a token that's a copy of that creature, except it's 1/1. The token enters tapped and attacking that player. Sacrifice it at the beginning of the next end step.

## Riptide Survivor
{2}{U} — Creature — Human Wizard — 2/1 — uncommon
Morph {1}{U}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, discard two cards, then draw three cards.

## Bristlebud Farmer
{2}{G}{G} — Creature — Plant Druid — 5/5 — mythic
Trample
When this creature enters, create two Food tokens. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Whenever this creature attacks, you may sacrifice a Food. If you do, mill three cards. You may put a permanent card from among them into your hand.

## Quirion Beastcaller
{1}{G} — Creature — Dryad Warrior — 2/2 — rare
Whenever you cast a creature spell, put a +1/+1 counter on this creature.
When this creature dies, distribute X +1/+1 counters among any number of target creatures you control, where X is the number of +1/+1 counters on this creature.

## Tragic Poet
{W} — Creature — Human — 1/1 — common
{T}, Sacrifice this creature: Return target enchantment card from your graveyard to your hand.

## Triarch Praetorian
{1}{B} — Artifact Creature — Necron — 2/1 — uncommon
Flying
Dynastic Codes — When this creature enters from a graveyard, you draw two cards and you lose 2 life.
Unearth {4}{B} ({4}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Greater Gargadon
{9}{R} — Creature — Beast — 9/7 — rare
Suspend 10—{R}
Sacrifice an artifact, creature, or land: Remove a time counter from this card. Activate only if this card is suspended.

## Kiora's Dambreaker
{5}{U} — Creature — Leviathan — 5/6 — common
When this creature enters, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Murmuring Mystic
{3}{U} — Creature — Human Wizard — 1/5 — uncommon
Whenever you cast an instant or sorcery spell, create a 1/1 blue Bird Illusion creature token with flying.

## Boom Scholar
{1}{R}{G} — Creature — Goblin Advisor — 3/3 — uncommon
Exhaust abilities of other permanents you control cost {2} less to activate.
Exhaust — {4}{R}{G}: Creatures and Vehicles you control gain trample until end of turn. Put two +1/+1 counters on this creature. (Activate each exhaust ability only once.)

## Stensia Uprising
{2}{R}{R} — Enchantment — rare
At the beginning of your end step, create a 1/1 red Human creature token. Then if you control exactly thirteen permanents, you may sacrifice this enchantment. When you do, it deals 7 damage to any target.

## Complete the Circuit
{5}{U} — Instant — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
You may cast sorcery spells this turn as though they had flash.
When you next cast an instant or sorcery spell this turn, copy that spell twice. You may choose new targets for the copies.

## Exterminate!
{2}{B} — Sorcery — uncommon
Replicate—Tap an untapped Dalek you control. (When you cast this spell, copy it for each time you paid its replicate cost. You may choose new targets for the copies.)
Destroy target creature. Its controller loses 3 life.

## Liliana, Waker of the Dead
{2}{B}{B} — Legendary Planeswalker — Liliana — mythic
+1: Each player discards a card. Each opponent who can't loses 3 life.
−3: Target creature gets -X/-X until end of turn, where X is the number of cards in your graveyard.
−7: You get an emblem with "At the beginning of combat on your turn, put target creature card from a graveyard onto the battlefield under your control. It gains haste."

## Zhao Zilong, Tiger General
{3}{W}{W} — Legendary Creature — Human Soldier Warrior — 3/3 — rare
Horsemanship (This creature can't be blocked except by creatures with horsemanship.)
Whenever Zhao Zilong blocks, it gets +1/+1 until end of turn.

## Revenge of the Hunted
{4}{G}{G} — Sorcery — rare
Until end of turn, target creature gets +6/+6 and gains trample, and all creatures able to block it this turn do so.
Miracle {G} (You may cast this card for its miracle cost when you draw it if it's the first card you drew this turn.)

## Primal Visitation
{3}{R}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +3/+3 and has haste.

## Blind Fury
{2}{R}{R} — Instant — uncommon
All creatures lose trample until end of turn. If a creature would deal combat damage to a creature this turn, it deals double that damage to that creature instead.

## Hazardroot Herbalist
{2}{G} — Creature — Rabbit Druid — 1/4 — uncommon
Whenever you attack, target creature you control gets +1/+0 until end of turn. If that creature is a token, it also gains deathtouch until end of turn.

## Joint Exploration
{1}{U} — Instant — uncommon
Kicker {G} (You may pay an additional {G} as you cast this spell.)
Scry 2, then draw a card. If this spell was kicked, you may put a land card from your hand onto the battlefield.

## Olivia Voldaren
{2}{B}{R} — Legendary Creature — Vampire — 3/3 — mythic
Flying
{1}{R}: Olivia Voldaren deals 1 damage to another target creature. That creature becomes a Vampire in addition to its other types. Put a +1/+1 counter on Olivia Voldaren.
{3}{B}{B}: Gain control of target Vampire for as long as you control Olivia Voldaren.

## Bullseye, Death Dealer
{2}{B/R} — Legendary Creature — Human Assassin Villain — 2/3 — uncommon
When Bullseye enters, you may sacrifice an artifact or discard a nonland card. When you do, Bullseye deals 2 damage to any target.
{3}, {T}, Sacrifice an artifact or discard a nonland card: Bullseye deals 2 damage to any target.

## Kazuul's Toll Collector
{2}{R} — Creature — Ogre Warrior — 3/2 — common
{0}: Attach target Equipment you control to this creature. Activate only as a sorcery.

## Abzan Runemark
{2}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2.
Enchanted creature has vigilance as long as you control a black or green permanent.

## Tattermunge Duo
{2}{R/G} — Creature — Goblin Warrior Shaman — 2/3 — common
Whenever you cast a red spell, this creature gets +1/+1 until end of turn.
Whenever you cast a green spell, this creature gains forestwalk until end of turn. (It can't be blocked as long as defending player controls a Forest.)

## Zealot's Conviction
{W} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature gets +1/+1.
Corrupted — As long as an opponent has three or more poison counters, enchanted creature gets an additional +1/+0 and has first strike.

## Manaplasm
{2}{G} — Creature — Ooze — 1/1 — uncommon
Whenever you cast a spell, this creature gets +X/+X until end of turn, where X is that spell's mana value.

## Kellan's Lightblades
{1}{W} — Instant — common
Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
Kellan's Lightblades deals 3 damage to target attacking or blocking creature. If this spell was bargained, destroy that creature instead.

## Vandalize
{4}{R} — Sorcery — common
Choose one or both —
• Destroy target artifact.
• Destroy target land.

## Bound in Silence
{2}{W} — Kindred Enchantment — Rebel Aura — common
Enchant creature
Enchanted creature can't attack or block.

## Golem-Skin Gauntlets
{1} — Artifact — Equipment — common
Equipped creature gets +1/+0 for each Equipment attached to it.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Angelic Shield
{W}{U} — Enchantment — uncommon
Creatures you control get +0/+1.
Sacrifice this enchantment: Return target creature to its owner's hand.

## Tifa's Limit Break
{G} — Instant — uncommon
Tiered (Choose one additional cost.)
• Somersault — {0} — Target creature gets +2/+2 until end of turn.
• Meteor Strikes — {2} — Double target creature's power and toughness until end of turn.
• Final Heaven — {6}{G} — Triple target creature's power and toughness until end of turn.

## Scion of the Swarm
{3}{B}{B} — Creature — Vampire Cleric — 3/3 — uncommon
Flying
Whenever you gain life, put a +1/+1 counter on this creature.

## Urn of Godfire
{1} — Artifact — common
{2}: Add one mana of any color.
{6}, {T}, Sacrifice this artifact: Destroy target creature or enchantment.

## Riptide Crab
{1}{W}{U} — Creature — Crab — 1/3 — common
Vigilance
When this creature dies, draw a card.

## Bloodmark Mentor
{1}{R} — Creature — Goblin Warrior — 1/1 — uncommon
Red creatures you control have first strike.

## Collected Company
{3}{G} — Instant — rare
Look at the top six cards of your library. Put up to two creature cards with mana value 3 or less from among them onto the battlefield. Put the rest on the bottom of your library in any order.

## Devouring Light
{1}{W}{W} — Instant — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Exile target attacking or blocking creature.

## Control of the Court
{1}{R} — Sorcery — uncommon
Draw four cards, then discard three cards at random.

## Malevolent Awakening
{1}{B}{B} — Enchantment — uncommon
{1}{B}{B}, Sacrifice a creature: Return target creature card from your graveyard to your hand.

## Hidetsugu and Kairi
{2}{U}{U}{B} — Legendary Creature — Ogre Demon Dragon — 5/4 — rare
Flying
When Hidetsugu and Kairi enters, draw three cards, then put two cards from your hand on top of your library in any order.
When Hidetsugu and Kairi dies, exile the top card of your library. Target opponent loses life equal to its mana value. If it's an instant or sorcery card, you may cast it without paying its mana cost.

## Rhizome Lurcher
{2}{B}{G} — Creature — Fungus Zombie — 2/2 — common
Undergrowth — This creature enters with a number of +1/+1 counters on it equal to the number of creature cards in your graveyard.

## Gurmag Rakshasa
{4}{B}{B} — Creature — Demon — 5/5 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
When this creature enters, target creature an opponent controls gets -2/-2 until end of turn and target creature you control gets +2/+2 until end of turn.

## Craven Hulk
{3}{R} — Creature — Giant Coward — 4/4 — common
This creature can't block alone.

## Out of Bounds
{3}{U} — Instant — uncommon
Assist (Another player can pay up to {3} of this spell's cost.)
Counter target spell.

## Hoarder's Overflow
{1}{R} — Enchantment — uncommon
When this enchantment enters and whenever you expend 4, put a stash counter on it. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)
{1}{R}, Sacrifice this enchantment: Discard your hand, then draw cards equal to the number of stash counters on this enchantment.

## Grimgrin, Corpse-Born
{3}{U}{B} — Legendary Creature — Zombie Warrior — 5/5 — mythic
Grimgrin enters tapped and doesn't untap during your untap step.
Sacrifice another creature: Untap Grimgrin and put a +1/+1 counter on it.
Whenever Grimgrin attacks, destroy target creature defending player controls, then put a +1/+1 counter on Grimgrin.

## Oni-Cult Anvil
{B}{R} — Artifact — uncommon
Whenever one or more artifacts you control leave the battlefield during your turn, create a 1/1 colorless Construct artifact creature token. This ability triggers only once each turn.
{T}, Sacrifice an artifact: This artifact deals 1 damage to each opponent. You gain 1 life.

## Tyvar, Jubilant Brawler
{1}{B}{G} — Legendary Planeswalker — Tyvar — rare
You may activate abilities of creatures you control as though those creatures had haste.
+1: Untap up to one target creature.
−2: Mill three cards, then you may return a creature card with mana value 2 or less from your graveyard to the battlefield.

## Copycrook
{2}{U}{U} — Creature — Shapeshifter Rogue — 0/0 — uncommon
You may have this creature enter as a copy of any creature on the battlefield, except it has "Whenever this creature attacks, it connives." (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)

## Drowner Initiate
{U} — Creature — Merfolk Wizard — 1/1 — common
Whenever a player casts a blue spell, you may pay {1}. If you do, target player mills two cards.

## Perilous Research
{1}{U} — Instant — common
Draw two cards, then sacrifice a permanent.

## Titania's Boon
{3}{G} — Sorcery — uncommon
Put a +1/+1 counter on each creature you control.

## Innocent Bystander
{1}{R} — Creature — Goblin Citizen — 2/1 — common
Whenever this creature is dealt 3 or more damage, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Epic Fight
{2}{G} — Sorcery — rare
Choose one or both —
• Double target creature's power and toughness until end of turn.
• Target creature you control fights target creature an opponent controls.

## Howl from Beyond
{X}{B} — Instant — common
Target creature gets +X/+0 until end of turn.

## Glacial Grasp
{2}{U} — Instant — common
Tap target creature. Its controller mills two cards. That creature doesn't untap during its controller's next untap step. (They put the top two cards of their library into their graveyard.)
Draw a card.

## Inverter of Truth
{2}{B}{B} — Creature — Eldrazi — 6/6 — mythic
Devoid (This card has no color.)
Flying
When this creature enters, exile all cards from your library face down, then shuffle all cards from your graveyard into your library.

## Iroas, God of Victory
{2}{R}{W} — Legendary Enchantment Creature — God — 7/4 — mythic
Indestructible
As long as your devotion to red and white is less than seven, Iroas isn't a creature.
Creatures you control have menace.
Prevent all damage that would be dealt to attacking creatures you control.

## Commander Liara Portyr
{3}{R}{W} — Legendary Creature — Human Soldier — 5/3 — uncommon
Whenever you attack, spells you cast from exile this turn cost {X} less to cast, where X is the number of players being attacked. Exile the top X cards of your library. Until end of turn, you may cast spells from among those exiled cards.

## Flowstone Charger
{2}{R}{W} — Creature — Beast — 2/5 — uncommon
Whenever this creature attacks, it gets +3/-3 until end of turn.

## Crypt Angel
{4}{B} — Creature — Angel — 3/3 — rare
Flying, protection from white
When this creature enters, return target blue or red creature card from your graveyard to your hand.

## Shantotto, Tactician Magician
{1}{U}{R} — Legendary Creature — Dwarf Wizard — 0/4 — uncommon
Whenever you cast a noncreature spell, Shantotto gets +X/+0 until end of turn, where X is the amount of mana spent to cast that spell. If X is 4 or more, draw a card.

## Fortifying Draught
{G} — Instant — uncommon
You gain 2 life. Target creature gets +X/+X until end of turn, where X is the amount of life you gained this turn.

## Miles O'Brien, Transporter Ops
{2}{W} — Legendary Creature — Human Artificer — 3/3 — rare
When Miles O'Brien enters, return up to one other target creature or artifact you control to its owner's hand.
At the beginning of each end step, if a permanent was returned to your hand from the battlefield this turn, draw a card.

## Ob Nixilis Reignited
{3}{B}{B} — Legendary Planeswalker — Nixilis — mythic
+1: You draw a card and you lose 1 life.
−3: Destroy target creature.
−8: Target opponent gets an emblem with "Whenever a player draws a card, you lose 2 life."

## Resounding Wave
{2}{U} — Instant — common
Return target permanent to its owner's hand.
Cycling {5}{W}{U}{B} ({5}{W}{U}{B}, Discard this card: Draw a card.)
When you cycle this card, return two target permanents to their owners' hands.

## Vanguard Seraph
{3}{W} — Creature — Angel Warrior — 3/3 — common
Flying
Whenever you gain life for the first time each turn, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Omni-Cheese Pizza
{2} — Artifact — Food — common
When this artifact enters, draw a card.
{1}, {T}, Sacrifice this artifact: Add one mana of any color.
{2}, {T}, Sacrifice this artifact: You gain 3 life.

## Oscorp Research Team
{3}{U} — Creature — Human Scientist — 1/5 — common
{6}{U}: Draw two cards.

## Tanglespan Lookout
{2}{G} — Creature — Satyr — 2/3 — uncommon
Whenever an Aura you control enters, draw a card.

## Raka Sanctuary
{2}{R} — Enchantment — uncommon
At the beginning of your upkeep, if you control a white or blue permanent, this enchantment deals 1 damage to target creature. If you control a white permanent and a blue permanent, this enchantment deals 3 damage instead.

## Reflector Mage
{1}{W}{U} — Creature — Human Wizard — 2/3 — uncommon
When this creature enters, return target creature an opponent controls to its owner's hand. That creature's owner can't cast spells with the same name as that creature until your next turn.

## Thopter Assembly
{6} — Artifact Creature — Thopter — 5/5 — rare
Flying
At the beginning of your upkeep, if you control no Thopters other than this creature, return this creature to its owner's hand and create five 1/1 colorless Thopter artifact creature tokens with flying.

## Soul-Scar Mage
{R} — Creature — Human Wizard — 1/2 — rare
Prowess
If a source you control would deal noncombat damage to a creature an opponent controls, put that many -1/-1 counters on that creature instead.

## Glittering Stockpile
{2}{R} — Artifact — Treasure — uncommon
{T}: Add {R}. Put a stash counter on this artifact.
{T}, Sacrifice this artifact: Add X mana of any one color, where X is the number of stash counters on this artifact.

## Inspiring Unicorn
{2}{W}{W} — Creature — Unicorn — 2/2 — uncommon
Whenever this creature attacks, creatures you control get +1/+1 until end of turn.

## Glass-Cast Heart
{2}{B} — Artifact — rare
Whenever one or more Vampires you control attack, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")
{B}, {T}, Pay 1 life: Create a 1/1 white and black Vampire creature token with lifelink.
{B}{B}, {T}, Sacrifice this artifact and thirteen Blood tokens: Each opponent loses 13 life and you gain 13 life.

## Kalastria Nightwatch
{4}{B} — Creature — Vampire Warrior Ally — 4/5 — common
Whenever you gain life, this creature gains flying until end of turn.

## Flowering of the White Tree
{W}{W} — Legendary Enchantment — rare
Legendary creatures you control get +2/+1 and have ward {1}.
Nonlegendary creatures you control get +1/+1.

## Tor Wauki the Younger
{3}{B}{R} — Legendary Creature — Human Archer — 3/3 — uncommon
Reach, lifelink
If another source you control would deal noncombat damage to a permanent or player, it deals that much damage plus 1 to that permanent or player instead.
Whenever you cast an instant or sorcery spell, Tor Wauki deals 2 damage to any target.

## Heal the Scars
{3}{G} — Instant — common
Regenerate target creature. You gain life equal to that creature's toughness.

## Myr Sire
{2} — Artifact Creature — Phyrexian Myr — 1/1 — common
When this creature dies, create a 1/1 colorless Phyrexian Myr artifact creature token.

## Mystic Confluence
{3}{U}{U} — Instant — rare
Choose three. You may choose the same mode more than once.
• Counter target spell unless its controller pays {3}.
• Return target creature to its owner's hand.
• Draw a card.

## Free from Flesh
{R} — Instant — common
Target creature gets +2/+2 until end of turn. Put two oil counters on it.

## Live or Die
{3}{B}{B} — Instant — uncommon
Choose one —
• Return target creature card from your graveyard to the battlefield.
• Destroy target creature.

## Volley of Boulders
{8}{R} — Sorcery — rare
Volley of Boulders deals 6 damage divided as you choose among any number of targets.
Flashback {R}{R}{R}{R}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Avatar Destiny
{2}{G}{G} — Enchantment — Aura — rare
Enchant creature you control
Enchanted creature gets +1/+1 for each creature card in your graveyard and is an Avatar in addition to its other types.
When enchanted creature dies, mill cards equal to its power. Return this card to its owner's hand and up to one creature card milled this way to the battlefield under your control.

## Double Negative
{U}{U}{R} — Instant — uncommon
Counter up to two target spells.

## Briar Patch
{1}{G}{G} — Enchantment — uncommon
Whenever a creature attacks you, it gets -1/-0 until end of turn.

## Fiendish Panda
{2}{W}{B} — Creature — Bear Demon — 3/2 — uncommon
Whenever you gain life, put a +1/+1 counter on this creature.
When this creature dies, return another target non-Bear creature card with mana value less than or equal to this creature's power from your graveyard to the battlefield.

## Sandman, Shifting Scoundrel
{1}{G}{G} — Legendary Creature — Sand Elemental Villain — */* — rare
Sandman's power and toughness are each equal to the number of lands you control.
Sandman can't be blocked by creatures with power 2 or less.
{3}{G}{G}: Return this card and target land card from your graveyard to the battlefield tapped.

## Brokers Initiate
{W} — Creature — Cat Citizen — 0/4 — common
{4}{G/U}: This creature has base power and toughness 5/5 until end of turn.

## Consign to the Pit
{5}{B} — Sorcery — common
Destroy target creature. Consign to the Pit deals 2 damage to that creature's controller.

## Mindsplice Apparatus
{3}{U} — Artifact — rare
Flash
At the beginning of your upkeep, put an oil counter on this artifact.
Instant and sorcery spells you cast cost {1} less to cast for each oil counter on this artifact.

## Gin'tak Charge
{R} — Sorcery — common
Gin'tak Charge deals 2 damage to any target.

## Trial // Error
{W}{U} // {U}{B} — Instant // Instant — uncommon
Return all creatures blocking or blocked by target creature to their owner's hand. // Counter target multicolored spell.

## Ashen Rider
{4}{W}{W}{B}{B} — Creature — Archon — 5/5 — rare
Flying
When this creature enters or dies, exile target permanent.

## Clone Legion
{7}{U}{U} — Sorcery — mythic
For each creature target player controls, create a token that's a copy of that creature.

## Refraction Trap
{3}{W} — Instant — Trap — uncommon
If an opponent cast a red instant or sorcery spell this turn, you may pay {W} rather than pay this spell's mana cost.
Prevent the next 3 damage that a source of your choice would deal to you and/or permanents you control this turn. If damage is prevented this way, Refraction Trap deals that much damage to any target.

## Sygg, River Guide
{W}{U} — Legendary Creature — Merfolk Wizard — 2/2 — rare
Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
{1}{W}: Target Merfolk you control gains protection from the color of your choice until end of turn.

## Long-Term Plans
{2}{U} — Instant — uncommon
Search your library for a card, then shuffle and put that card third from the top.

## Higure, the Still Wind
{3}{U}{U} — Legendary Creature — Human Ninja — 3/4 — rare
Ninjutsu {2}{U}{U} ({2}{U}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever Higure deals combat damage to a player, you may search your library for a Ninja card, reveal it, put it into your hand, then shuffle.
{2}: Target Ninja creature can't be blocked this turn.

## Tower of Coireall
{2} — Artifact — uncommon
{T}: Target creature can't be blocked by Walls this turn.

## Ziatora, the Incinerator
{3}{B}{R}{G} — Legendary Creature — Demon Dragon — 6/6 — mythic
Flying
At the beginning of your end step, you may sacrifice another creature. When you do, Ziatora deals damage equal to that creature's power to any target and you create three Treasure tokens.

## Bonesplitter Sliver
{3}{R} — Creature — Sliver — 2/2 — common
All Sliver creatures get +2/+0.

## Burden of Guilt
{W} — Enchantment — Aura — common
Enchant creature
{1}: Tap enchanted creature.

## One with the Machine
{3}{U} — Sorcery — rare
Draw cards equal to the greatest mana value among artifacts you control.

## Unyielding Gatekeeper
{1}{W} — Creature — Elephant Cleric — 3/2 — rare
Disguise {1}{W} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)
When this creature is turned face up, exile another target nonland permanent. If you controlled it, return it to the battlefield tapped. Otherwise, its controller creates a 2/2 white and blue Detective creature token.

## Three Tragedies
{3}{B}{B} — Sorcery — Arcane — uncommon
Target player discards three cards.

## Kozilek, Compleated
{8}{C/P}{C/P} — Legendary Creature — Phyrexian Eldrazi — 12/12 — rare
({C/P} can be paid with either {C} or 2 life.)
When you cast this spell, each opponent gets two poison counters, then each opponent with more than two cards in hand discards cards equal to the difference.
Annihinfect (Whenever this creature attacks, defending player sacrifices a permanent for each poison counter they have.)

## Lyra Dawnbringer
{3}{W}{W} — Legendary Creature — Angel — 5/5 — mythic
Flying
First strike (This creature deals combat damage before creatures without first strike.)
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
Other Angels you control get +1/+1 and have lifelink.

## Challenger Troll
{4}{G} — Creature — Troll — 6/5 — uncommon
Each creature you control with power 4 or greater can't be blocked by more than one creature.

## Flubs, the Fool
{G}{U}{R} — Legendary Creature — Frog Scout — 0/5 — mythic
You may play an additional land on each of your turns.
Whenever you play a land or cast a spell, draw a card if you have no cards in hand. Otherwise, discard a card.

## Repel the Vile
{3}{W} — Instant — common
Choose one —
• Exile target creature with power 4 or greater.
• Exile target enchantment.

## Fanatic of Xenagos
{1}{R}{G} — Creature — Centaur Warrior — 3/3 — uncommon
Trample
Tribute 1 (As this creature enters, an opponent of your choice may put a +1/+1 counter on it.)
When this creature enters, if tribute wasn't paid, it gets +1/+1 and gains haste until end of turn.

## Myr Welder
{3} — Artifact Creature — Myr — 1/4 — rare
Imprint — {T}: Exile target artifact card from a graveyard.
This creature has all activated abilities of all cards exiled with it.

## Interdisciplinary Mascot
{6}{U}{U} — Creature — Elemental Fractal — 5/5 — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Ward {3}
When this creature enters, look at the top four cards of your library. Put one of them into your hand and the rest on the bottom of your library in a random order.

## Surveilling Sprite
{1}{U} — Creature — Faerie Rogue — 1/1 — common
Flying
When this creature dies, you may draw a card.

## Enlightened Maniac
{3}{U} — Creature — Human — 0/2 — common
When this creature enters, create a 3/2 colorless Eldrazi Horror creature token.

## Vaporkin
{1}{U} — Creature — Elemental — 2/1 — common
Flying
This creature can block only creatures with flying.

## Kitesail Apprentice
{W} — Creature — Kor Soldier — 1/1 — common
As long as this creature is equipped, it gets +1/+1 and has flying.

## Ivorytusk Fortress
{2}{W}{B}{G} — Creature — Elephant — 5/7 — rare
Untap each creature you control with a +1/+1 counter on it during each other player's untap step.

## Twinblade Assassins
{3}{B}{G} — Creature — Elf Assassin — 5/4 — uncommon
At the beginning of your end step, if a creature died this turn, draw a card.

## Legion's Judgment
{2}{W} — Sorcery — common
Destroy target creature with power 4 or greater.

## Mariposa Military Base
(no cost) — Land — rare
You may have this land enter tapped. If you do, you get two rad counters.
{T}: Add {C}.
{5}, {T}: Draw a card. This ability costs {1} less to activate for each rad counter you have.

## Saltskitter
{3}{W} — Creature — Wurm — 3/4 — common
Whenever another creature enters, exile this creature. Return this creature to the battlefield under its owner's control at the beginning of the next end step.

## Wellspring
{1}{G}{W} — Enchantment — Aura — rare
Enchant land
When this Aura enters, gain control of enchanted land until end of turn.
At the beginning of your upkeep, untap enchanted land. You gain control of that land until end of turn.

## Buoyancy
{1}{U} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature has flying.

## Blasting Station
{3} — Artifact — uncommon
{T}, Sacrifice a creature: This artifact deals 1 damage to any target.
Whenever a creature enters, you may untap this artifact.

## Doubling Chant
{5}{G} — Sorcery — rare
For each creature you control, you may search your library for a creature card with the same name as that creature. Put those cards onto the battlefield, then shuffle.

## Rusting Golem
{4} — Artifact Creature — Golem — */* — uncommon
Fading 5 (This creature enters with five fade counters on it. At the beginning of your upkeep, remove a fade counter from it. If you can't, sacrifice it.)
Rusting Golem's power and toughness are each equal to the number of fade counters on it.

## Multiply by Zero
{1}{B} — Instant — uncommon
Target creature has base power and toughness 0/0 until end of turn.

## Raven Eagle
{2}{B} — Creature — Bird Assassin — 2/3 — rare
Flying
Whenever this creature enters or attacks, exile up to one target card from a graveyard. If a creature card is exiled this way, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Whenever you draw your second card each turn, each opponent loses 1 life and you gain 1 life.

## Darkthicket Wolf
{1}{G} — Creature — Wolf — 2/2 — common
{2}{G}: This creature gets +2/+2 until end of turn. Activate only once each turn.

## Ringing Strike Mastery
{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.
Enchanted creature has "{5}: Untap this creature."

## Field of Dreams
{U} — World Enchantment — rare
Players play with the top card of their libraries revealed.

## Puffer Extract
{5} — Artifact — uncommon
{X}, {T}: Target creature you control gets +X/+X until end of turn. Destroy it at the beginning of the next end step.

## Eyes of Gitaxias
{2}{U} — Sorcery — common
Incubate 3. (Create an Incubator token with three +1/+1 counters on it and "{2}: Transform this token." It transforms into a 0/0 Phyrexian artifact creature.)
Draw a card.

## Gorm the Great
{3}{G} — Legendary Creature — Giant Warrior — 2/7 — rare
Partner with Virtus the Veiled (When this creature enters, target player may put Virtus into their hand from their library, then shuffle.)
Vigilance
Gorm must be blocked if able, and Gorm must be blocked by two or more creatures if able.

## Keensight Mentor
{2}{W} — Creature — Human Cleric — 1/4 — uncommon
When this creature enters, put a vigilance counter on target non-Human creature you control.
{1}{W}, {T}: Put a +1/+1 counter on each creature you control with vigilance.

## Creakwood Liege
{1}{B/G}{B/G}{B/G} — Creature — Horror — 2/2 — rare
Other black creatures you control get +1/+1.
Other green creatures you control get +1/+1.
At the beginning of your upkeep, you may create a 1/1 black and green Worm creature token.

## Colossal Whale
{5}{U}{U} — Creature — Whale — 5/5 — rare
Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
Whenever this creature attacks, you may exile target creature defending player controls until this creature leaves the battlefield. (That creature returns under its owner's control.)

## Pestilence Demon
{5}{B}{B}{B} — Creature — Demon — 7/6 — rare
Flying
{B}: This creature deals 1 damage to each creature and each player.

## Siege Rhino
{1}{W}{B}{G} — Creature — Rhino — 4/5 — rare
Trample
When this creature enters, each opponent loses 3 life and you gain 3 life.

## Mindstatic
{3}{U} — Instant — common
Counter target spell unless its controller pays {6}.

## Badgermole
{4}{G} — Creature — Badger Mole — 4/4 — common
When this creature enters, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)
Creatures you control with +1/+1 counters on them have trample.

## Feeding Frenzy
{2}{B} — Instant — uncommon
Target creature gets -X/-X until end of turn, where X is the number of Zombies on the battlefield.

## Aang, Swift Savior // Aang and La, Ocean's Fury
{1}{W}{U} — Legendary Creature — Human Avatar Ally // Legendary Creature — Avatar Spirit Ally — 2/3 — rare
Flash
Flying
When Aang enters, airbend up to one other target creature or spell. (Exile it. While it's exiled, its owner may cast it for {2} rather than its mana cost.)
Waterbend {8}: Transform Aang. // Reach, trample
Whenever Aang and La attack, put a +1/+1 counter on each tapped creature you control.

## Crosis's Attendant
{5} — Artifact Creature — Golem — 3/3 — uncommon
{1}, Sacrifice this creature: Add {U}{B}{R}.

## Capenna Express
{3}{G} — Artifact — Vehicle — 6/6 — common
Sacrifice a Treasure: This Vehicle becomes an artifact creature until end of turn.
Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

## Meltstrider's Gear
{G} — Artifact — Equipment — common
When this Equipment enters, attach it to target creature you control.
Equipped creature gets +2/+1 and has reach.
Equip {5} ({5}: Attach to target creature you control. Equip only as a sorcery.)

## Sages of the Anima
{3}{G}{U} — Creature — Elf Wizard — 3/4 — rare
If you would draw a card, instead reveal the top three cards of your library. Put all creature cards revealed this way into your hand and the rest on the bottom of your library in any order.

## Ally Encampment
(no cost) — Land — rare
{T}: Add {C}.
{T}: Add one mana of any color. Spend this mana only to cast an Ally spell.
{1}, {T}, Sacrifice this land: Return target Ally you control to its owner's hand.

## Three Blind Mice
{2}{W} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I — Create a 1/1 white Mouse creature token.
II, III — Create a token that's a copy of target token you control.
IV — Creatures you control get +1/+1 and gain vigilance until end of turn.

## Artificer's Intuition
{1}{U} — Enchantment — rare
{U}, Discard an artifact card: Search your library for an artifact card with mana value 1 or less, reveal it, put it into your hand, then shuffle.

## Mystical Tether
{2}{W} — Enchantment — common
You may cast this spell as though it had flash if you pay {2} more to cast it.
When this enchantment enters, exile target artifact or creature an opponent controls until this enchantment leaves the battlefield.

## Shuri, Wakandan Inventor
{1}{U} — Legendary Creature — Human Artificer Hero — 2/1 — uncommon
Artifact spells you cast cost {1} less to cast.
{1}, {T}: Target artifact you control becomes a copy of a second target artifact you control until end of turn, except it isn't legendary. Activate only as a sorcery.

## Compassionate Healer
{1}{W} — Creature — Human Cleric Ally — 2/2 — common
Whenever this creature becomes tapped, you gain 1 life and scry 1. (Look at the top card of your library. You may put it on the bottom.)

## Ashiok's Adept
{2}{B} — Creature — Human Wizard — 1/3 — uncommon
Heroic — Whenever you cast a spell that targets this creature, each opponent discards a card.

## Word of Seizing
{3}{R}{R} — Instant — rare
Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
Untap target permanent and gain control of it until end of turn. It gains haste until end of turn.

## Brago, King Eternal
{2}{W}{U} — Legendary Creature — Spirit Noble — 2/4 — rare
Flying
Whenever Brago deals combat damage to a player, exile any number of target nonland permanents you control, then return those cards to the battlefield under their owner's control.

## Bargaining Table
{5} — Artifact — rare
{X}, {T}: Draw a card. X is the number of cards in an opponent's hand.

## Sage of the Beyond
{5}{U}{U} — Creature — Spirit Giant — 5/5 — rare
Flying
Spells you cast from anywhere other than your hand cost {2} less to cast.
Foretell {4}{U} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Took Reaper
{1}{W} — Creature — Halfling Peasant — 2/1 — common
When this creature dies, the Ring tempts you.

## Selesnya Keyrune
{3} — Artifact — uncommon
{T}: Add {G} or {W}.
{G}{W}: This artifact becomes a 3/3 green and white Wolf artifact creature until end of turn.

## Beast Whisperer
{2}{G}{G} — Creature — Elf Druid — 2/3 — rare
Whenever you cast a creature spell, draw a card.

## Yamabushi's Storm
{1}{R} — Sorcery — common
Yamabushi's Storm deals 1 damage to each creature. If a creature dealt damage this way would die this turn, exile it instead.

## Ichor Shade
{2}{B} — Creature — Phyrexian Shade — 2/3 — common
At the beginning of your end step, if an artifact or creature was put into a graveyard from the battlefield this turn, put a +1/+1 counter on this creature.

## Darkling Stalker
{3}{B} — Creature — Shade Spirit — 1/1 — common
{B}: Regenerate this creature.
{B}: This creature gets +1/+1 until end of turn.

## Tempest Djinn
{U}{U}{U} — Creature — Djinn — 0/4 — rare
Flying
This creature gets +1/+0 for each basic Island you control.

## Lorehold Apprentice
{R}{W} — Creature — Human Cleric — 2/2 — uncommon
Magecraft — Whenever you cast or copy an instant or sorcery spell, until end of turn, Spirit creatures you control gain "{T}: This creature deals 1 damage to each opponent."

## Prodigal Sorcerer
{2}{U} — Creature — Human Wizard Sorcerer — 1/1 — uncommon
{T}: This creature deals 1 damage to any target.

## Bow of Nylea
{1}{G}{G} — Legendary Enchantment Artifact — rare
Attacking creatures you control have deathtouch.
{1}{G}, {T}: Choose one —
• Put a +1/+1 counter on target creature.
• Bow of Nylea deals 2 damage to target creature with flying.
• You gain 3 life.
• Put up to four target cards from your graveyard on the bottom of your library in any order.

## Assembled Alphas
{5}{R} — Creature — Wolf — 5/5 — rare
Whenever this creature blocks or becomes blocked by a creature, this creature deals 3 damage to that creature and 3 damage to that creature's controller.

## Pristine Talisman
{3} — Artifact — common
{T}: Add {C}. You gain 1 life.

## White Sun's Twilight
{X}{W}{W} — Sorcery — rare
You gain X life. Create X 1/1 colorless Phyrexian Mite artifact creature tokens with toxic 1 and "This token can't block." If X is 5 or more, destroy all other creatures. (Players dealt combat damage by a creature with toxic 1 also get a poison counter.)

## Murderer's Axe
{4} — Artifact — Equipment — uncommon
Equipped creature gets +2/+2.
Equip—Discard a card.

## Old Fat Spider Can't See Me
{2}{U} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I — Target creature you control gains hexproof for as long as this Saga remains on the battlefield.
II — Prevent all damage that would be dealt by up to one target creature for as long as this Saga remains on the battlefield.
III, IV — Draw a card.

## Silt Crawler
{2}{G} — Creature — Beast — 3/3 — common
When this creature enters, tap all lands you control.

## Ethereal Usher
{5}{U} — Creature — Spirit — 2/3 — uncommon
{U}, {T}: Target creature can't be blocked this turn.
Transmute {1}{U}{U} ({1}{U}{U}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

## Dragon Turtle
{1}{U}{U} — Creature — Dragon Turtle — 3/5 — rare
Flash
Drag Below — When this creature enters, tap it and up to one target creature an opponent controls. They don't untap during their controllers' next untap steps.

## Yedora, Grave Gardener
{4}{G} — Legendary Creature — Treefolk Druid — 5/5 — uncommon
Whenever another nontoken creature you control dies, you may return it to the battlefield face down under its owner's control. It's a Forest land. (It has no other types or abilities.)

## Frost Walker
{1}{U} — Creature — Elemental — 4/1 — uncommon
When this creature becomes the target of a spell or ability, sacrifice it.

## Nulldrifter
{7} — Creature — Eldrazi Elemental — 4/4 — rare
When you cast this spell, draw two cards.
Flying
Annihilator 1 (Whenever this creature attacks, defending player sacrifices a permanent of their choice.)
Evoke {2}{U} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

## Charming Scoundrel
{1}{R} — Creature — Human Rogue — 1/1 — rare
Haste
When this creature enters, choose one —
• Discard a card, then draw a card.
• Create a Treasure token.
• Create a Wicked Role token attached to target creature you control.

## Nimana Sell-Sword
{3}{B} — Creature — Human Warrior Ally — 2/2 — common
Whenever this creature or another Ally you control enters, you may put a +1/+1 counter on this creature.

## Tin Street Dodger
{R} — Creature — Goblin Rogue — 1/1 — common
Haste
{R}: This creature can't be blocked this turn except by creatures with defender.

## Convicted Killer // Branded Howler
{2}{R} — Creature — Human Werewolf // Creature — Werewolf — 2/2 — common
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Unyaro Bee Sting
{3}{G} — Sorcery — uncommon
Unyaro Bee Sting deals 2 damage to any target.

## Battleground Geist
{4}{U} — Creature — Spirit — 3/3 — common
Flying
Other Spirit creatures you control get +1/+0.

## Pain Distributor
{2}{R} — Creature — Devil Citizen — 2/3 — rare
Menace
Whenever a player casts their first spell each turn, they create a Treasure token.
Whenever an artifact an opponent controls is put into a graveyard from the battlefield, this creature deals 1 damage to that player.

## Sonic the Hedgehog
{1}{U}{R}{W} — Legendary Creature — Hedgehog Warrior — 2/4 — mythic
Haste
Gotta Go Fast — Whenever Sonic the Hedgehog attacks, put a +1/+1 counter on each creature you control with flash or haste.
Whenever a creature you control with flash or haste is dealt damage, create a tapped Treasure token.

## Quicksmith Genius
{2}{R} — Creature — Human Artificer — 3/2 — uncommon
Whenever an artifact you control enters, you may discard a card. If you do, draw a card.

## As Foretold
{2}{U} — Enchantment — mythic
At the beginning of your upkeep, put a time counter on this enchantment.
Once each turn, you may pay {0} rather than pay the mana cost for a spell you cast with mana value X or less, where X is the number of time counters on this enchantment.

## Emrakul, the Promised End
{13} — Legendary Creature — Eldrazi — 13/13 — mythic
This spell costs {1} less to cast for each card type among cards in your graveyard.
When you cast this spell, you gain control of target opponent during that player's next turn. After that turn, that player takes an extra turn.
Flying, trample, protection from instants

## Clockspinning
{U} — Instant — common
Buyback {3} (You may pay an additional {3} as you cast this spell. If you do, put this card into your hand as it resolves.)
Choose a counter on target permanent or suspended card. Remove that counter from that permanent or card or put another of those counters on it.

## Aura Barbs
{2}{R} — Instant — Arcane — uncommon
Each enchantment deals 2 damage to its controller, then each Aura attached to a creature deals 2 damage to the creature it's attached to.

## Inspiration from Beyond
{2}{U} — Sorcery — uncommon
Mill three cards, then return an instant or sorcery card from your graveyard to your hand.
Flashback {5}{U}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Raging River
{R}{R} — Enchantment — rare
Whenever one or more creatures you control attack, each defending player divides all creatures without flying they control into a "left" pile and a "right" pile. Then, for each attacking creature you control, choose "left" or "right." That creature can't be blocked this combat except by creatures with flying and creatures in a pile with the chosen label.

## Vaporous Djinn
{2}{U}{U} — Creature — Djinn — 3/4 — uncommon
Flying
At the beginning of your upkeep, this creature phases out unless you pay {U}{U}. (While it's phased out, it's treated as though it doesn't exist. It phases in before you untap during your next untap step.)

## Restorative Technique
{2}{G} — Sorcery — common
Target player gains 2 life, then searches their library for a basic land card, puts it onto the battlefield tapped, then shuffles. Put a +1/+1 counter on up to one target creature.

## Edgewall Innkeeper
{G} — Creature — Human Peasant — 1/1 — uncommon
Whenever you cast a creature spell that has an Adventure, draw a card. (It doesn't need to have gone on the adventure first.)

## Sylvan Bounty
{5}{G} — Instant — common
Target player gains 8 life.
Basic landcycling {1}{G} ({1}{G}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Helbrute
{3}{B}{R} — Artifact Creature — Astartes Dreadnought — 5/4 — rare
Haste
Sarcophagus — You may cast this card from your graveyard by exiling another creature card from your graveyard in addition to paying its other costs.

## Druids' Repository
{1}{G}{G} — Enchantment — rare
Whenever a creature you control attacks, put a charge counter on this enchantment.
Remove a charge counter from this enchantment: Add one mana of any color.

## Disease Carriers
{2}{B}{B} — Creature — Rat — 2/2 — common
When this creature dies, target creature gets -2/-2 until end of turn.

## Canoptek Wraith
{3} — Artifact Creature — Wraith — 2/1 — rare
Wraith Form — This creature can't be blocked.
Transdimensional Scout — When this creature deals combat damage to a player, you may pay {3} and sacrifice it. If you do, choose a land you control. Then search your library for up to two basic land cards which have the same name as the chosen land, put them onto the battlefield tapped, then shuffle.

## Big Game Hunter
{1}{B}{B} — Creature — Human Rebel Assassin — 1/1 — uncommon
When this creature enters, destroy target creature with power 4 or greater. It can't be regenerated.
Madness {B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Sunspire Gatekeepers
{3}{W} — Creature — Human Soldier — 2/4 — common
When this creature enters, if you control two or more Gates, create a 2/2 white Knight creature token with vigilance.

## Fireborn Knight
{R/W}{R/W}{R/W}{R/W} — Creature — Human Knight — 2/3 — uncommon
Double strike
{R/W}{R/W}{R/W}{R/W}: This creature gets +1/+1 until end of turn.

## Chemister's Trick
{U}{R} — Instant — common
Target creature you don't control gets -2/-0 until end of turn and attacks this turn if able.
Overload {3}{U}{R} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Sigardian Priest
{1}{W} — Creature — Human Cleric — 1/2 — common
{1}, {T}: Tap target non-Human creature.

## Theorist's Proxy
{1}{U} — Creature — Illusion — 0/3 — rare
Flash
When this creature enters, empower Jace 3. (Put three loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
{U}, Sacrifice this creature: The next spell you cast this turn can't be countered.

## Kellan, Daring Traveler // Journey On
{1}{W} // {G} — Legendary Creature — Human Faerie Scout // Sorcery — Adventure — 2/3 — rare
Whenever Kellan attacks, reveal the top card of your library. If it's a creature card with mana value 3 or less, put it into your hand. Otherwise, you may put it into your graveyard. // Create X Map tokens, where X is one plus the number of opponents who control an artifact. (Then exile this card. You may cast the creature later from exile.)

## Hexgold Halberd
{1}{R} — Artifact — Equipment — uncommon
For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.)
During your turn, equipped creature has first strike and trample.
Equip {2}{R}

## Map to Lorthos's Temple
{U} — Enchantment — Quest — rare
Whenever you complete one of the following objectives, check it off. If all three are checked off, sacrifice Map to Lorthos's Temple. If you do, create a Lorthos, the Tidemaker token.
☐ Diving Gear — An artifact enters the battlefield under your control.
☐ Merfolk — A Merfolk enters the battlefield under your control.
☐ Ritual — You cast an instant or sorcery spell.

## Ojutai's Breath
{2}{U} — Instant — common
Tap target creature. It doesn't untap during its controller's next untap step.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Pteron Ghost
{1}{W} — Creature — Dinosaur Spirit — 1/1 — common
Flying
Sacrifice this creature: Regenerate target artifact.

## Stern Proctor
{U}{U} — Creature — Human Wizard — 1/2 — uncommon
When this creature enters, return target artifact or enchantment to its owner's hand.
