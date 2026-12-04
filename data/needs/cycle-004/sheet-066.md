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

## Loathsome Curator
{4}{B} — Creature — Gorgon Wizard — 5/4 — common
Exploit (When this creature enters, you may sacrifice a creature.)
Menace
When this creature exploits a creature, destroy target creature you don't control with mana value 3 or less.

## Plundering Barbarian
{2}{R} — Creature — Dwarf Barbarian — 2/2 — common
When this creature enters, choose one —
• Smash the Chest — Destroy target artifact.
• Pry It Open — Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Mindlink Mech
{2}{U} — Artifact — Vehicle — 4/3 — rare
Flying
Whenever this Vehicle becomes crewed for the first time each turn, until end of turn, this Vehicle becomes a copy of target nonlegendary creature that crewed it this turn, except it's 4/3, it's a Vehicle artifact in addition to its other types, and it has flying.
Crew 1

## Clockwork Hydra
{5} — Artifact Creature — Hydra — 0/0 — uncommon
This creature enters with four +1/+1 counters on it.
Whenever this creature attacks or blocks, remove a +1/+1 counter from it. If you do, it deals 1 damage to any target.
{T}: Put a +1/+1 counter on this creature.

## Skeletal Wurm
{7}{B} — Creature — Skeleton Wurm — 7/6 — uncommon
{B}: Regenerate this creature.

## Hex
{4}{B}{B} — Sorcery — rare
Destroy six target creatures.

## Kalitas, Traitor of Ghet
{2}{B}{B} — Legendary Creature — Vampire Warrior — 3/4 — mythic
Lifelink
If a nontoken creature an opponent controls would die, instead exile that card and create a 2/2 black Zombie creature token.
{2}{B}, Sacrifice another Vampire or Zombie: Put two +1/+1 counters on Kalitas.

## Reaping the Graves
{2}{B} — Instant — common
Return target creature card from your graveyard to your hand.
Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

## Abzan Banner
{3} — Artifact — common
{T}: Add {W}, {B}, or {G}.
{W}{B}{G}, {T}, Sacrifice this artifact: Draw a card.

## Call to Glory
{1}{W} — Instant — common
Untap all creatures you control. Samurai creatures you control get +1/+1 until end of turn.

## Memory Lapse
{1}{U} — Instant — common
Counter target spell. If that spell is countered this way, put it on top of its owner's library instead of into that player's graveyard.

## City Pigeon
{W} — Creature — Bird — 1/1 — common
Flying
When this creature leaves the battlefield, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## High-Society Hunter
{3}{B}{B} — Creature — Vampire Noble — 5/3 — rare
Flying
Whenever this creature attacks, you may sacrifice another creature. If you do, put a +1/+1 counter on this creature.
Whenever another nontoken creature dies, draw a card.

## Goblin Gaveleer
{R} — Creature — Goblin Warrior — 1/1 — common
Trample
This creature gets +2/+0 for each Equipment attached to it.

## Plumecreed Mentor
{1}{W}{U} — Creature — Bird Scout — 2/3 — uncommon
Flying
Whenever this creature or another creature you control with flying enters, put a +1/+1 counter on target creature you control without flying.

## Murderous Betrayal
{B}{B}{B} — Enchantment — rare
{B}{B}, Pay half your life, rounded up: Destroy target nonblack creature. It can't be regenerated.

## Seam Rip
{W} — Enchantment — uncommon
When this enchantment enters, exile target nonland permanent an opponent controls with mana value 2 or less until this enchantment leaves the battlefield.

## Makeshift Battalion
{2}{W} — Creature — Human Soldier — 3/2 — common
Battalion — Whenever this creature and at least two other creatures attack, put a +1/+1 counter on this creature.

## Scuttletide
{1}{U} — Enchantment — uncommon
{1}, Discard a card: Create a 0/3 blue Crab creature token.
Delirium — Crabs you control get +1/+1 as long as there are four or more card types among cards in your graveyard.

## Chaos Warp
{2}{R} — Instant — rare
The owner of target permanent shuffles it into their library, then reveals the top card of their library. If it's a permanent card, they put it onto the battlefield.

## The Mirari Conjecture
{4}{U} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Return target instant card from your graveyard to your hand.
II — Return target sorcery card from your graveyard to your hand.
III — Until end of turn, whenever you cast an instant or sorcery spell, copy it. You may choose new targets for the copy.

## Slagstorm
{1}{R}{R} — Sorcery — rare
Choose one —
• Slagstorm deals 3 damage to each creature.
• Slagstorm deals 3 damage to each player.

## Scatter the Seeds
{3}{G}{G} — Instant — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Create three 1/1 green Saproling creature tokens.

## Starlit Soothsayer
{2}{B} — Creature — Bat Cleric — 2/2 — common
Flying
At the beginning of your end step, if you gained or lost life this turn, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Champion of Stray Souls
{4}{B}{B} — Creature — Skeleton Warrior — 4/4 — mythic
{3}{B}{B}, {T}, Sacrifice X other creatures: Return X target creature cards from your graveyard to the battlefield.
{5}{B}{B}: Put this card from your graveyard on top of your library.

## Sylvan Might
{1}{G} — Instant — common
Target creature gets +2/+2 and gains trample until end of turn.
Flashback {2}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Mirror of Life Trapping
{4} — Artifact — rare
Whenever a creature enters, if it was cast, exile it, then return all other permanent cards exiled with this artifact to the battlefield under their owners' control.

## Spitting Drake
{3}{R} — Creature — Drake — 2/2 — uncommon
Flying
{R}: This creature gets +1/+0 until end of turn. Activate only once each turn.

## Marit Lage's Slumber
{1}{U} — Legendary Snow Enchantment — rare
Whenever Marit Lage's Slumber or another snow permanent you control enters, scry 1.
At the beginning of your upkeep, if you control ten or more snow permanents, sacrifice Marit Lage's Slumber. If you do, create Marit Lage, a legendary 20/20 black Avatar creature token with flying and indestructible.

## Demonspine Whip
{B}{R} — Artifact — Equipment — uncommon
{X}: Equipped creature gets +X/+0 until end of turn.
Equip {1}

## Alicia Masters, Skilled Sculptor
{1}{R} — Legendary Creature — Human Artificer — 0/4 — rare
At the beginning of combat on your turn, if you've cast a noncreature spell this turn, create a Treasure token.
Sense the Good — At the beginning of your end step, each player gains control of all creatures they own.

## Battle Cry Goblin
{1}{R} — Creature — Goblin — 2/2 — uncommon
{1}{R}: Goblins you control get +1/+0 and gain haste until end of turn.
Pack tactics — Whenever this creature attacks, if you attacked with creatures with total power 6 or greater this combat, create a 1/1 red Goblin creature token that's tapped and attacking.

## Puppeteer
{2}{U} — Creature — Human Wizard — 1/2 — uncommon
{U}, {T}: You may tap or untap target creature.

## U.S.S. Enterprise-E, Sovereign
{3}{W}{W} — Legendary Artifact — Spacecraft — 7/7 — rare
When U.S.S. Enterprise-E enters, destroy all tapped creatures.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 8+.)
8+ | Flying, vigilance

## Gandalf, Westward Voyager
{3}{G}{U} — Legendary Creature — Avatar Wizard — 5/5 — mythic
Whenever you cast a spell with mana value 5 or greater, each opponent reveals the top card of their library. If any of those cards shares a card type with that spell, copy that spell, you may choose new targets for the copy, and each opponent draws a card. Otherwise, you draw a card. (A copy of a permanent spell becomes a token.)

## Possessed Skaab
{3}{U}{B} — Creature — Zombie — 3/2 — uncommon
When this creature enters, return target instant, sorcery, or creature card from your graveyard to your hand.
If this creature would die, exile it instead.

## Kotose, the Silent Spider
{3}{U}{B} — Legendary Creature — Human Ninja — 4/4 — rare
When Kotose enters, exile target card other than a basic land card from an opponent's graveyard. Search that player's graveyard, hand, and library for any number of cards with the same name as that card and exile them. Then that player shuffles. For as long as you control Kotose, you may play one of the exiled cards, and you may spend mana as though it were mana of any color to cast it.

## Goblin Sappers
{1}{R} — Creature — Goblin — 1/1 — common
{R}{R}, {T}: Target creature you control can't be blocked this turn. Destroy it and this creature at end of combat.
{R}{R}{R}{R}, {T}: Target creature you control can't be blocked this turn. Destroy it at end of combat.

## Magistrate's Scepter
{3} — Artifact — rare
{4}, {T}: Put a charge counter on this artifact.
{T}, Remove three charge counters from this artifact: Take an extra turn after this one.

## New Prahv Guildmage
{W}{U} — Creature — Human Wizard — 2/2 — uncommon
{W}{U}: Target creature gains flying until end of turn.
{3}{W}{U}: Detain target nonland permanent an opponent controls. (Until your next turn, that permanent can't attack or block and its activated abilities can't be activated.)

## Goggles of Night
{1}{U} — Artifact — Equipment — common
Whenever equipped creature deals combat damage to a player, scry 1, then draw a card. (To scry 1, look at the top card of your library, then you may put that card on the bottom.)
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Kari Zev, Skyship Raider
{1}{R} — Legendary Creature — Human Pirate — 1/3 — rare
First strike, menace
Whenever Kari Zev attacks, create Ragavan, a legendary 2/1 red Monkey creature token. Ragavan enters tapped and attacking. Exile that token at end of combat.

## Liliana's Caress
{1}{B} — Enchantment — uncommon
Whenever an opponent discards a card, that player loses 2 life.

## Immortal Servitude
{X}{W/B}{W/B}{W/B} — Sorcery — rare
Return each creature card with mana value X from your graveyard to the battlefield.

## Magus of the Mirror
{4}{B}{B} — Creature — Human Wizard — 4/2 — rare
{T}, Sacrifice this creature: Exchange life totals with target opponent. Activate only during your upkeep.

## Meldweb Curator
{3}{U} — Creature — Phyrexian Wizard — 3/4 — common
When this creature enters, put up to one target instant or sorcery card from your graveyard on top of your library.

## Earthquake Dragon
{14}{G} — Creature — Elemental Dragon — 10/10 — rare
This spell costs {X} less to cast, where X is the total mana value of Dragons you control.
Flying, trample
{2}{G}, Sacrifice a land: Return this card from your graveyard to your hand.

## Underworld Rage-Hound
{1}{R} — Creature — Elemental Dog — 3/1 — common
This creature attacks each combat if able.
Escape—{3}{R}, Exile three other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)
This creature escapes with a +1/+1 counter on it.

## Spy Network
{U} — Instant — common
Look at target player's hand, the top card of that player's library, and any face-down creatures they control. Look at the top four cards of your library, then put them back in any order.

## Twinflame Travelers
{2}{U}{R} — Creature — Elemental Sorcerer — 3/3 — uncommon
Flying
If a triggered ability of another Elemental you control triggers, it triggers an additional time.

## Certain Death
{5}{B} — Sorcery — common
Destroy target creature. Its controller loses 2 life and you gain 2 life.

## Sultai Ascendancy
{B}{G}{U} — Enchantment — rare
At the beginning of your upkeep, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Scout's Warning
{W} — Instant — rare
The next creature card you play this turn can be played as though it had flash.
Draw a card.

## Crossbow Infantry
{1}{W} — Creature — Human Soldier Archer — 1/1 — common
{T}: This creature deals 1 damage to target attacking or blocking creature.

## Mana Drain
{U}{U} — Instant — mythic
Counter target spell. At the beginning of your next main phase, add an amount of {C} equal to that spell's mana value.

## Trickster Mage
{U} — Creature — Human Spellshaper — 1/1 — common
{U}, {T}, Discard a card: You may tap or untap target artifact, creature, or land.

## Waxing Moon
{1}{G} — Instant — common
Transform up to one target Werewolf you control. Creatures you control gain trample until end of turn.

## Culling Sun
{2}{W}{W}{B} — Sorcery — rare
Destroy each creature with mana value 3 or less.

## Violent Ultimatum
{B}{B}{R}{R}{R}{G}{G} — Sorcery — rare
Destroy three target permanents.

## Dowsing Shaman
{4}{G} — Creature — Centaur Shaman — 3/4 — uncommon
{2}{G}, {T}: Return target enchantment card from your graveyard to your hand.

## Swooping Protector
{3}{W} — Creature — Bird Citizen — 2/1 — uncommon
Flash
Flying
This creature enters with a shield counter on it. (If it would be dealt damage or destroyed, remove a shield counter from it instead.)

## Teferi's Wavecaster
{3}{U}{U} — Creature — Merfolk Wizard — 3/3 — rare
Flash
When this creature enters, you may search your library and/or graveyard for a card named Teferi, Timeless Voyager, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Item Shopkeep
{1}{R} — Creature — Human Citizen — 2/2 — common
Whenever you attack, target attacking equipped creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)

## Fortune Thief
{4}{R} — Creature — Human Rogue — 0/1 — rare
Damage that would reduce your life total to less than 1 reduces it to 1 instead.
Morph {R}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Tormod's Cryptkeeper
{3} — Artifact Creature — Golem — 3/2 — common
Vigilance
{T}, Sacrifice this creature: Exile target player's graveyard.

## End of the Hunt
{1}{B} — Sorcery — uncommon
Target opponent exiles a creature or planeswalker they control with the greatest mana value among creatures and planeswalkers they control.

## High Alert
{1}{W}{U} — Enchantment — uncommon
Each creature you control assigns combat damage equal to its toughness rather than its power.
Creatures you control can attack as though they didn't have defender.
{2}{W}{U}: Untap target creature.

## Sun-Collared Raptor
{1}{R} — Creature — Dinosaur — 1/2 — common
Trample
{2}{R}: This creature gets +3/+0 until end of turn.

## Snare the Skies
{G} — Instant — common
Target creature gets +1/+1 and gains reach until end of turn. (It can block creatures with flying.)

## Primeval Force
{2}{G}{G}{G} — Creature — Elemental — 8/8 — rare
When this creature enters, sacrifice it unless you sacrifice three Forests.

## Soulcoil Viper
{2}{B} — Creature — Snake — 2/3 — uncommon
{B}, {T}, Sacrifice this creature: Return target creature card from your graveyard to the battlefield with a finality counter on it. Activate only as a sorcery. (If a creature with a finality counter on it would die, exile it instead.)

## Solar Array
{3} — Artifact — rare
{T}: Add one mana of any color. When you next cast an artifact spell this turn, that spell gains sunburst. (If it's a creature, it enters with a +1/+1 counter on it for each color of mana spent to cast it. Otherwise, it enters with that many charge counters on it.)

## Nissa, Voice of Zendikar
{1}{G}{G} — Legendary Planeswalker — Nissa — mythic
+1: Create a 0/1 green Plant creature token.
−2: Put a +1/+1 counter on each creature you control.
−7: You gain X life and draw X cards, where X is the number of lands you control.

## Thunderous Snapper
{G/U}{G/U}{G/U}{G/U} — Creature — Turtle Hydra — 4/4 — uncommon
Whenever you cast a spell with mana value 5 or greater, draw a card.

## Carrion Beetles
{B} — Creature — Insect — 1/1 — common
{2}{B}, {T}: Exile up to three target cards from a single graveyard.

## Phyrexian Plaguelord
{3}{B}{B} — Creature — Phyrexian Carrier — 4/4 — rare
{T}, Sacrifice this creature: Target creature gets -4/-4 until end of turn.
Sacrifice a creature: Target creature gets -1/-1 until end of turn.

## Aven Riftwatcher
{2}{W} — Creature — Bird Rebel Soldier — 2/3 — common
Flying
Vanishing 3 (This creature enters with three time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
When this creature enters or leaves the battlefield, you gain 2 life.

## Healer's Headdress
{2} — Artifact — Equipment — common
Equipped creature gets +0/+2 and has "{T}: Prevent the next 1 damage that would be dealt to any target this turn."
{W}{W}: Attach this Equipment to target creature you control.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## The Golden Throne
{4} — Legendary Artifact — rare
Arcane Life-support — If you would lose the game, instead exile The Golden Throne and your life total becomes 1.
A Thousand Souls Die Every Day — {T}, Sacrifice a creature: Add three mana in any combination of colors.

## Dunerider Outlaw
{B}{B} — Creature — Human Rebel Rogue — 1/1 — uncommon
Protection from green
At the beginning of each end step, if this creature dealt damage to an opponent this turn, put a +1/+1 counter on it.

## Razorkin Needlehead
{R}{R} — Creature — Human Assassin — 2/2 — rare
This creature has first strike during your turn.
Whenever an opponent draws a card, this creature deals 1 damage to them.

## Hugh, First of Many
{1}{W}{U}{B} — Legendary Artifact Creature — Borg — 3/4 — rare
Artifact spells you cast have replicate {2}{U}. (Whenever you cast an artifact spell, copy it for each time you paid its replicate cost. Each copy becomes a token.)

## Grow Extra Arms
{1}{G} — Instant — common
This spell costs {1} less to cast if it targets a Spider.
Target creature gets +4/+4 until end of turn.

## The Doctor, EMH
{3}{G/W}{G/W} — Legendary Artifact Creature — Illusion Doctor — 3/3 — uncommon
When The Doctor enters, put a +1/+1 counter on target creature. Then put a +1/+1 counter on each creature you control with a counter on it.

## Transguild Promenade
(no cost) — Land — common
This land enters tapped.
When this land enters, sacrifice it unless you pay {1}.
{T}: Add one mana of any color.

## Skinwing
{4} — Artifact — Equipment — common
Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
Equipped creature gets +2/+2 and has flying.
Equip {6}

## Kuldotha Forgemaster
{5} — Artifact Creature — Construct — 3/5 — rare
{T}, Sacrifice three artifacts: Search your library for an artifact card, put it onto the battlefield, then shuffle.

## Wicked Visitor
{1}{B} — Creature — Nightmare — 2/2 — common
Whenever an enchantment you control is put into a graveyard from the battlefield, each opponent loses 1 life.

## Malakir Cullblade
{1}{B} — Creature — Vampire Warrior — 1/1 — uncommon
Whenever a creature an opponent controls dies, put a +1/+1 counter on this creature.

## Dross Hopper
{1}{B} — Creature — Phyrexian Insect Horror — 2/1 — common
Sacrifice a creature: This creature gains flying until end of turn.

## Spiritual Sanctuary
{2}{W}{W} — Enchantment — rare
At the beginning of each player's upkeep, if that player controls a Plains, they gain 1 life.

## Set Phasers to . . .
{W} — Instant — common
Choose one —
• Stun — Tap target creature and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
• Kill — This spell deals 3 damage to target attacking creature.

## Squee, the Immortal
{1}{R}{R} — Legendary Creature — Goblin — 2/1 — rare
You may cast this card from your graveyard or from exile.

## Shieldhide Dragon
{5}{W} — Creature — Dragon — 3/3 — uncommon
Flying, lifelink
Megamorph {5}{W}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
When this creature is turned face up, put a +1/+1 counter on each other Dragon creature you control.

## Mechan Assembler
{4}{U} — Artifact Creature — Robot Artificer — 4/4 — uncommon
Whenever another artifact you control enters, create a 2/2 colorless Robot artifact creature token. This ability triggers only once each turn.

## True Believer
{W}{W} — Creature — Human Cleric — 2/2 — rare
You have shroud. (You can't be the target of spells or abilities.)

## Bontu the Glorified
{2}{B} — Legendary Creature — God — 4/6 — mythic
Menace, indestructible
Bontu can't attack or block unless a creature died under your control this turn.
{1}{B}, Sacrifice another creature: Scry 1. Each opponent loses 1 life and you gain 1 life.

## Owlbear Cub
{2}{G} — Creature — Bird Bear — 3/3 — rare
Mama's Coming — Whenever this creature attacks a player who controls eight or more lands, look at the top eight cards of your library. You may put a creature card from among them onto the battlefield tapped and attacking that player. Put the rest on the bottom of your library in a random order.

## Sauron, the Necromancer
{3}{B}{B} — Legendary Creature — Avatar Horror — 4/4 — rare
Menace
Whenever Sauron attacks, exile target creature card from your graveyard. Create a tapped and attacking token that's a copy of that card, except it's a 3/3 black Wraith with menace. At the beginning of the next end step, exile that token unless Sauron is your Ring-bearer.

## Hexhaven Invigorator
{G}{G}{G}{G} — Creature — Chimera Horror — 6/6 — mythic
Vigilance
Whenever this creature is dealt damage, you may search your library for up to that many land cards, put them onto the battlefield tapped, then shuffle.

## Invasion of New Phyrexia // Teferi Akosa of Zhalfir
{X}{W}{U} — Battle — Siege // Legendary Planeswalker — Teferi — mythic
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.)
When this Siege enters, create X 2/2 white and blue Knight creature tokens with vigilance. // +1: Draw two cards. Then discard two cards unless you discard a creature card.
−2: You get an emblem with "Knights you control get +1/+0 and have ward {1}."
−3: Tap any number of untapped creatures you control. When you do, shuffle target nonland permanent an opponent controls with mana value X or less into its owner's library, where X is the number of creatures tapped this way.

## Entomb
{B} — Instant — rare
Search your library for a card, put that card into your graveyard, then shuffle.

## Marauding Boneslasher
{2}{B} — Creature — Zombie Minotaur — 3/3 — common
This creature can't block unless you control another Zombie.

## Poxwalkers
{2}{B} — Creature — Zombie — 3/1 — rare
Deathtouch
Curse of the Walking Pox — Whenever you cast a spell from anywhere other than your hand, return this card from your graveyard to the battlefield tapped.

## Bog Down
{2}{B} — Sorcery — common
Kicker—Sacrifice two lands. (You may sacrifice two lands in addition to any other costs as you cast this spell.)
Target player discards two cards. If this spell was kicked, that player discards three cards instead.

## Jace's Erasure
{1}{U} — Enchantment — common
Whenever you draw a card, you may have target player mill a card.

## Honorbound Page // Forum's Favor
{3}{W} // {W} — Creature — Cat Cleric // Sorcery — 3/3 — common
First strike
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Target creature gets +1/+0 and gains flying until end of turn.

## Batterhorn
{4}{R} — Creature — Beast — 4/3 — common
When this creature enters, you may destroy target artifact.

## Snapback
{1}{U} — Instant — common
You may exile a blue card from your hand rather than pay this spell's mana cost.
Return target creature to its owner's hand.

## Horribly Awry
{1}{U} — Instant — uncommon
Devoid (This card has no color.)
Counter target creature spell with mana value 4 or less. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.

## Barricade Breaker
{7} — Artifact Creature — Juggernaut — 7/5 — uncommon
Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
This creature attacks each combat if able.

## Scar
{B/R} — Instant — common
Put a -1/-1 counter on target creature.

## Glorifier of Dusk
{3}{W}{W} — Creature — Vampire Soldier — 4/4 — uncommon
Pay 2 life: This creature gains flying until end of turn.
Pay 2 life: This creature gains vigilance until end of turn.

## Unbound Flourishing
{2}{G} — Enchantment — mythic
Whenever you cast a permanent spell with a mana cost that contains {X}, double the value of X.
Whenever you cast an instant or sorcery spell or activate an ability, if that spell's mana cost or that ability's activation cost contains {X}, copy that spell or ability. You may choose new targets for the copy.

## Sunscape Master
{2}{W}{W} — Creature — Human Wizard — 2/2 — rare
{G}{G}, {T}: Creatures you control get +2/+2 until end of turn.
{U}{U}, {T}: Return target creature to its owner's hand.

## Snake of the Golden Grove
{4}{G} — Creature — Snake — 4/4 — common
Tribute 3 (As this creature enters, an opponent of your choice may put three +1/+1 counters on it.)
When this creature enters, if tribute wasn't paid, you gain 4 life.

## Suspend Aggression
{1}{R}{W} — Instant — rare
Exile target nonland permanent and the top card of your library. For each of those cards, its owner may play it until the end of their next turn.

## Flamewar, Brash Veteran // Flamewar, Streetwise Operative
{1}{B}{R} — Legendary Artifact Creature — Robot // Legendary Artifact — Vehicle — 3/2 — mythic
More Than Meets the Eye {B}{R} (You may cast this card converted for {B}{R}.)
Sacrifice another artifact: Put a +1/+1 counter on Flamewar and convert it. Activate only as a sorcery.
{1}, Discard your hand: Put all exiled cards you own with intel counters on them into your hand. // Living metal (During your turn, this Vehicle is also a creature.)
Menace, deathtouch
Whenever Flamewar deals combat damage to a player, exile that many cards from the top of your library face down. Put an intel counter on each of them. Convert Flamewar.

## Cocoon
{G} — Enchantment — Aura — uncommon
Enchant creature you control
When this Aura enters, tap enchanted creature and put three pupa counters on this Aura.
Enchanted creature doesn't untap during your untap step if this Aura has a pupa counter on it.
At the beginning of your upkeep, remove a pupa counter from this Aura. If you can't, sacrifice it, put a +1/+1 counter on enchanted creature, and that creature gains flying.

## Champion of Dusan
{2}{G} — Creature — Human Warrior — 4/2 — common
Trample
Renew — {1}{G}, Exile this card from your graveyard: Put a +1/+1 counter and a trample counter on target creature. Activate only as a sorcery.

## Delusions of Mediocrity
{3}{U} — Enchantment — rare
When this enchantment enters, you gain 10 life.
When this enchantment leaves the battlefield, you lose 10 life.

## Gustrider Exuberant
{2}{W} — Creature — Human Wizard — 1/2 — common
Flying
Sacrifice this creature: Creatures you control with power 5 or greater gain flying until end of turn.

## Disciple of Griselbrand
{1}{B} — Creature — Human Cleric — 1/1 — uncommon
{1}, Sacrifice a creature: You gain life equal to the sacrificed creature's toughness.

## Angel of Condemnation
{2}{W}{W} — Creature — Angel — 3/3 — rare
Flying, vigilance
{2}{W}, {T}: Exile another target creature. Return that card to the battlefield under its owner's control at the beginning of the next end step.
{2}{W}, {T}, Exert this creature: Exile another target creature until this creature leaves the battlefield. (An exerted creature won't untap during your next untap step.)

## Park Heights Maverick
{2}{G} — Creature — Human Soldier — 2/2 — rare
Dethrone (Whenever this creature attacks the player with the most life or tied for most life, put a +1/+1 counter on it.)
This creature can't be blocked by creatures with power 2 or less.
Whenever this creature deals combat damage to a player or dies, proliferate.

## Embermage Goblin
{3}{R} — Creature — Goblin Wizard — 1/1 — uncommon
When this creature enters, you may search your library for a card named Embermage Goblin, reveal it, put it into your hand, then shuffle.
{T}: This creature deals 1 damage to any target.

## Dream Trawler
{2}{W}{W}{U}{U} — Creature — Sphinx — 3/5 — rare
Flying, lifelink
Whenever you draw a card, this creature gets +1/+0 until end of turn.
Whenever this creature attacks, draw a card.
Discard a card: This creature gains hexproof until end of turn. Tap it.

## Cry of the Carnarium
{1}{B}{B} — Sorcery — uncommon
All creatures get -2/-2 until end of turn. Exile all creature cards in all graveyards that were put there from the battlefield this turn. If a creature would die this turn, exile it instead.

## Verduran Emissary
{2}{G} — Creature — Human Wizard — 2/3 — uncommon
Kicker {1}{R} (You may pay an additional {1}{R} as you cast this spell.)
When this creature enters, if it was kicked, destroy target artifact. It can't be regenerated.

## Dwarven Nomad
{2}{R} — Creature — Dwarf Nomad — 1/1 — common
{T}: Target creature with power 2 or less can't be blocked this turn.

## Pile On
{3}{B} — Instant — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Destroy target creature or planeswalker. Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Dingus Egg
{4} — Artifact — rare
Whenever a land is put into a graveyard from the battlefield, this artifact deals 2 damage to that land's controller.

## Loki Laufeyson
{1}{R} — Legendary Creature — God Sorcerer Villain — 2/1 — uncommon
{1}, {T}: When you next cast an instant or sorcery spell with mana value less than or equal to Loki's power this turn, copy that spell. You may choose new targets for the copy.
Power-up — {4}{R}: Put two +1/+1 counters on Loki. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

## Magma Rift
{2}{R} — Sorcery — common
As an additional cost to cast this spell, sacrifice a land.
Magma Rift deals 5 damage to target creature.

## Desperate Plea
{1}{B} — Sorcery — Lesson — rare
As an additional cost to cast this spell, sacrifice a creature.
Choose one or both —
• Return target creature card from your graveyard to the battlefield if its power is less than or equal to the sacrificed creature's power.
• Destroy target creature.

## Hidden Dragonslayer
{1}{W} — Creature — Human Warrior — 2/1 — rare
Lifelink
Megamorph {2}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)
When this creature is turned face up, destroy target creature with power 4 or greater an opponent controls.

## Smog Elemental
{4}{B}{B} — Creature — Elemental — 3/3 — uncommon
Flying
Creatures with flying your opponents control get -1/-1.

## Scroll of Fate
{3} — Artifact — rare
{T}: Manifest a card from your hand. (Put that card onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

## Terrasymbiosis
{2}{G} — Enchantment — rare
Whenever you put one or more +1/+1 counters on a creature you control, you may draw that many cards. Do this only once each turn.

## Knight of Dawn's Light
{1}{W} — Creature — Human Knight — 2/2 — uncommon
First strike
If you would gain life, you gain that much life plus 1 instead.
{1}{W}: This creature gets +1/+1 until end of turn.

## Levitation
{2}{U}{U} — Enchantment — uncommon
Creatures you control have flying.

## Pip-Boy 3000
{1} — Artifact — Equipment — rare
Whenever equipped creature attacks, choose one —
• Sort Inventory — Draw a card, then discard a card.
• Pick a Perk — Put a +1/+1 counter on that creature.
• Check Map — Untap up to two target lands.
Equip {2}

## Hazardous Blast
{3}{R} — Sorcery — common
Hazardous Blast deals 1 damage to each creature your opponents control. Creatures your opponents control can't block this turn.

## Spell Satchel
{2} — Artifact — uncommon
Magecraft — Whenever you cast or copy an instant or sorcery spell, put a book counter on this artifact.
{T}, Remove a book counter from this artifact: Add {C}.
{3}, {T}, Remove three book counters from this artifact: Draw a card.

## Fend Off
{1}{W} — Instant — common
Prevent all combat damage that would be dealt by target creature this turn.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Balancing Act
{2}{W}{W} — Sorcery — rare
Each player chooses a number of permanents they control equal to the number of permanents controlled by the player who controls the fewest, then sacrifices the rest. Each player discards cards the same way.

## Crowned Ceratok
{3}{G} — Creature — Rhino — 4/3 — common
Trample
Each creature you control with a +1/+1 counter on it has trample.

## Three Visits
{1}{G} — Sorcery — uncommon
Search your library for a Forest card, put it onto the battlefield, then shuffle.

## Inferno Fist
{1}{R} — Enchantment — Aura — common
Enchant creature you control
Enchanted creature gets +2/+0.
{R}, Sacrifice this Aura: This Aura deals 2 damage to any target.

## Sabertooth Mauler
{3}{G} — Creature — Cat — 3/3 — common
At the beginning of your end step, if a creature died this turn, put a +1/+1 counter on this creature and untap it.

## Breach the Multiverse
{5}{B}{B} — Sorcery — rare
Each player mills ten cards. For each player, choose a creature or planeswalker card in that player's graveyard. Put those cards onto the battlefield under your control. Then each creature you control becomes a Phyrexian in addition to its other types.

## Pin to the Earth
{1}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -6/-0.

## True-Faith Censer
{2} — Artifact — Equipment — common
Equipped creature gets +1/+1 and has vigilance.
As long as equipped creature is a Human, it gets an additional +1/+0.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Mistform Skyreaver
{5}{U}{U} — Creature — Illusion — 6/6 — rare
Flying
{1}: This creature becomes the creature type of your choice until end of turn.

## Foxfire
{2}{G} — Instant — common
Untap target attacking creature. Prevent all combat damage that would be dealt to and dealt by that creature this turn.
Draw a card at the beginning of the next turn's upkeep.

## Trial of Zeal
{2}{R} — Enchantment — uncommon
When this enchantment enters, it deals 3 damage to any target.
When a Cartouche you control enters, return this enchantment to its owner's hand.

## Lagonna-Band Trailblazer
{W} — Creature — Centaur Scout — 0/4 — common
Heroic — Whenever you cast a spell that targets this creature, put a +1/+1 counter on it.

## Pharagax Giant
{4}{R} — Creature — Giant — 3/3 — common
Tribute 2 (As this creature enters, an opponent of your choice may put two +1/+1 counters on it.)
When this creature enters, if tribute wasn't paid, this creature deals 5 damage to each opponent.

## Piercing Light
{W} — Instant — common
Piercing Light deals 2 damage to target attacking or blocking creature. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Down in the Valley
{2}{G} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I — Search your library for a basic land card, reveal it, put it into your hand, then shuffle.
II — This Saga gains "Landfall — Whenever a land you control enters, create a 1/1 green Elf creature token."
III, IV — Elves you control get +1/+0 and gain vigilance until end of turn.

## Triumph of Cruelty
{2}{B} — Enchantment — uncommon
At the beginning of your upkeep, target opponent discards a card if you control the creature with the greatest power or tied for the greatest power.

## Dance of the Tumbleweeds
{1}{G} — Sorcery — common
Spree (Choose one or more additional costs.)
+ {1} — Search your library for a basic land card or a Desert card, put it onto the battlefield, then shuffle.
+ {3} — Create an X/X green Elemental creature token, where X is the number of lands you control.

## Strife Scholar // Awaken the Ages
{2}{R} // {5}{R} — Creature — Orc Sorcerer // Sorcery — 3/2 — common
Ward—Pay 2 life.
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Create two 2/2 red and white Spirit creature tokens.

## Nightmare Shepherd
{2}{B}{B} — Enchantment Creature — Demon — 4/4 — rare
Flying
Whenever another nontoken creature you control dies, you may exile it. If you do, create a token that's a copy of that creature, except it's 1/1 and it's a Nightmare in addition to its other types.

## Origin of Iron Man
{4}{U} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Tap up to one target creature. It doesn't untap during its controller's untap step for as long as this Saga remains on the battlefield.
II — Draw two cards.
III — You may put an artifact card with mana value 5 or less from your hand onto the battlefield.

## Goblin Javelineer
{R} — Creature — Goblin Warrior — 1/1 — common
Haste
Whenever this creature becomes blocked, it deals 1 damage to target creature blocking it.

## Barbed Lightning
{2}{R} — Instant — common
Choose one —
• Barbed Lightning deals 3 damage to target creature.
• Barbed Lightning deals 3 damage to target player or planeswalker.
Entwine {2} (Choose both if you pay the entwine cost.)

## Maskwood Nexus
{4} — Artifact — rare
Creatures you control are every creature type. The same is true for creature spells you control and creature cards you own that aren't on the battlefield.
{3}, {T}: Create a 2/2 blue Shapeshifter creature token with changeling. (It is every creature type.)

## Ransack the Lab
{1}{B} — Sorcery — common
Look at the top three cards of your library. Put one of them into your hand and the rest into your graveyard.

## Frost Raptor
{2}{U} — Snow Creature — Bird — 2/2 — common
Flying
{S}{S}: This creature gains shroud until end of turn. ({S} can be paid with one mana from a snow source. A creature with shroud can't be the target of spells or abilities.)

## Pyramids
{6} — Artifact — rare
{2}: Choose one —
• Destroy target Aura attached to a land.
• The next time target land would be destroyed this turn, remove all damage marked on it instead.

## Blitzwing, Cruel Tormentor // Blitzwing, Adaptive Assailant
{5}{B} — Legendary Artifact Creature — Robot // Legendary Artifact — Vehicle — 6/5 — mythic
More Than Meets the Eye {3}{B} (You may cast this card converted for {3}{B}.)
At the beginning of your end step, target opponent loses life equal to the life that player lost this turn. If no life is lost this way, convert Blitzwing. // Living metal (During your turn, this Vehicle is also a creature.)
At the beginning of combat on your turn, choose flying or indestructible at random. Blitzwing gains that ability until end of turn.
Whenever Blitzwing deals combat damage to a player, convert it.

## Obliterating Bolt
{1}{R} — Sorcery — uncommon
Obliterating Bolt deals 4 damage to target creature or planeswalker. If that creature or planeswalker would die this turn, exile it instead.

## Killian's Confidence
{W}{B} — Sorcery — uncommon
Target creature gets +1/+1 until end of turn. Draw a card.
Whenever one or more creatures you control deal combat damage to a player, you may pay {W/B}. If you do, return this card from your graveyard to your hand.

## Rakdos's Return
{X}{B}{R} — Sorcery — mythic
Rakdos's Return deals X damage to target opponent or planeswalker. That player or that planeswalker's controller discards X cards.

## Cemetery Prowler
{1}{G}{G} — Creature — Wolf — 3/4 — mythic
Vigilance
Whenever this creature enters or attacks, exile a card from a graveyard.
Spells you cast cost {1} less to cast for each card type they share with cards exiled with this creature.

## Decree of Savagery
{7}{G}{G} — Instant — rare
Put four +1/+1 counters on each creature you control.
Cycling {4}{G}{G} ({4}{G}{G}, Discard this card: Draw a card.)
When you cycle this card, you may put four +1/+1 counters on target creature.

## Genesis
{4}{G} — Creature — Incarnation — 4/4 — rare
At the beginning of your upkeep, if this creature is in your graveyard, you may pay {2}{G}. If you do, return target creature card from your graveyard to your hand.

## Curse of Misfortunes
{4}{B} — Enchantment — Aura Curse — rare
Enchant player
At the beginning of your upkeep, you may search your library for a Curse card that doesn't have the same name as a Curse attached to enchanted player, put it onto the battlefield attached to that player, then shuffle.

## Arrester's Zeal
{W} — Instant — common
Target creature gets +2/+2 until end of turn.
Addendum — If you cast this spell during your main phase, that creature gains flying until end of turn.

## Arashin War Beast
{5}{G}{G} — Creature — Beast — 6/6 — uncommon
Whenever this creature deals combat damage to one or more blocking creatures, manifest the top card of your library. (Put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

## Thran Quarry
(no cost) — Land — rare
At the beginning of the end step, if you control no creatures, sacrifice this land.
{T}: Add one mana of any color.

## Frantic Strength
{2}{G} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature gets +2/+2 and has trample.

## Ulamog's Crusher
{8} — Creature — Eldrazi — 8/8 — common
Annihilator 2 (Whenever this creature attacks, defending player sacrifices two permanents of their choice.)
This creature attacks each combat if able.

## Grasp of Phantoms
{3}{U} — Sorcery — common
Put target creature on top of its owner's library.
Flashback {7}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Awakening of Vitu-Ghazi
{3}{G}{G} — Instant — rare
Put nine +1/+1 counters on target land you control. It becomes a legendary 0/0 Elemental creature with haste named Vitu-Ghazi. It's still a land.

## Force of Virtue
{2}{W}{W} — Enchantment — rare
If it's not your turn, you may exile a white card from your hand rather than pay this spell's mana cost.
Flash
Creatures you control get +1/+1.

## Keldon Strike Team
{2}{R} — Creature — Human Warrior — 3/1 — common
Kicker {1}{W} (You may pay an additional {1}{W} as you cast this spell.)
When this creature enters, if it was kicked, create two 1/1 white Soldier creature tokens.
As long as this creature entered this turn, creatures you control have haste.

## Razaketh's Rite
{3}{B}{B} — Sorcery — uncommon
Search your library for a card, put that card into your hand, then shuffle.
Cycling {B} ({B}, Discard this card: Draw a card.)

## Alpha Authority
{1}{G} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has hexproof and can't be blocked by more than one creature.

## Wailing Ghoul
{1}{B} — Creature — Zombie — 1/3 — common
When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)

## Endure
{3}{W}{W} — Instant — uncommon
Prevent all damage that would be dealt to you and permanents you control this turn.

## Gysahl Greens
{1}{G} — Sorcery — common
Create a 2/2 green Bird creature token with "Whenever a land you control enters, this token gets +1/+0 until end of turn."
Flashback {6}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Spitting Image
{4}{G/U}{G/U} — Sorcery — rare
Create a token that's a copy of target creature.
Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

## The Bath Song
{3}{U} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Draw two cards, then discard a card.
III — Shuffle any number of target cards from your graveyard into your library. Add {U}{U}.

## Innkeeper's Talent
{1}{G} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
At the beginning of combat on your turn, put a +1/+1 counter on target creature you control.
{G}: Level 2
Permanents you control with counters on them have ward {1}.
{3}{G}: Level 3
If you would put one or more counters on a permanent or player, put twice that many of each of those kinds of counters on that permanent or player instead.

## Mary Jane Watson
{1}{G/W} — Legendary Creature — Human Performer — 2/2 — rare
Whenever a Spider you control enters, draw a card. This ability triggers only once each turn.

## Haze of Pollen
{1}{G} — Instant — common
Prevent all combat damage that would be dealt this turn.
Cycling {3} ({3}, Discard this card: Draw a card.)

## Frantic Confrontation
{X}{R} — Instant — uncommon
Target creature you control gets +X/+0 and gains first strike and trample until end of turn.

## Djinni Windseer
{3}{U} — Creature — Djinn — 3/3 — common
Flying
When this creature enters, roll a d20.
1—9 | Scry 1.
10—19 | Scry 2.
20 | Scry 3.

## Canopy Gargantuan
{5}{G}{G} — Creature — Dragon — 7/7 — rare
Flying, ward {2}
At the beginning of your upkeep, put a number of +1/+1 counters on each other creature you control equal to that creature's toughness.

## Summon: Leviathan
{4}{U}{U} — Enchantment Creature — Saga Leviathan — 6/6 — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Return each creature that isn't a Kraken, Leviathan, Merfolk, Octopus, or Serpent to its owner's hand.
II, III — Until end of turn, whenever a Kraken, Leviathan, Merfolk, Octopus, or Serpent attacks, draw a card.
Ward {2}

## Weatherlight
{4} — Legendary Artifact — Vehicle — 4/5 — mythic
Flying
Whenever Weatherlight deals combat damage to a player, look at the top five cards of your library. You may reveal a historic card from among them and put it into your hand. Put the rest on the bottom of your library in a random order. (Artifacts, legendaries, and Sagas are historic.)
Crew 3

## Broken Dam
{U} — Sorcery — common
Tap one or two target creatures without horsemanship.

## Reduce in Stature
{2}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature has base power and toughness 0/2.

## Read the Runes
{X}{U} — Instant — rare
Draw X cards. For each card drawn this way, discard a card unless you sacrifice a permanent.

## Ronin Cliffrider
{3}{R}{R} — Creature — Human Samurai — 2/2 — uncommon
Bushido 1 (Whenever this creature blocks or becomes blocked, it gets +1/+1 until end of turn.)
Whenever this creature attacks, you may have it deal 1 damage to each creature defending player controls.

## Kavu Monarch
{2}{R}{R} — Creature — Kavu — 3/3 — rare
Kavu creatures have trample.
Whenever another Kavu enters, put a +1/+1 counter on this creature.

## Vampire Warlord
{4}{B} — Creature — Vampire Warrior — 4/2 — uncommon
Sacrifice another creature: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Swarming of Moria
{2}{R} — Sorcery — common
Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Amass Orcs 2. (Put two +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

## Arm-Mounted Anchor
{3} — Artifact — Equipment — rare
Equipped creature gets +2/+2 and has menace.
Whenever equipped creature deals combat damage to a player, draw two cards. Then discard two cards unless you discard a Pirate card.
Equip {2}. This ability costs {2} less to activate if you have one or fewer cards in hand.

## Damn
{B}{B} — Sorcery — rare
Destroy target creature. A creature destroyed this way can't be regenerated.
Overload {2}{W}{W} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Treacherous Urge
{4}{B} — Instant — uncommon
Target opponent reveals their hand. You may put a creature card from it onto the battlefield under your control. That creature gains haste. Sacrifice it at the beginning of the next end step.

## Bident of Thassa
{2}{U}{U} — Legendary Enchantment Artifact — rare
Whenever a creature you control deals combat damage to a player, you may draw a card.
{1}{U}, {T}: Creatures your opponents control attack this turn if able.

## Reality Acid
{2}{U} — Enchantment — Aura — common
Enchant permanent
Vanishing 3 (This Aura enters with three time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.)
When this Aura leaves the battlefield, enchanted permanent's controller sacrifices it.

## Cursed Land
{2}{B}{B} — Enchantment — Aura — uncommon
Enchant land
At the beginning of the upkeep of enchanted land's controller, this Aura deals 1 damage to that player.

## Gallant Strike
{1}{W} — Instant — uncommon
Destroy target creature with toughness 4 or greater.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Patron of the Wild
{G} — Creature — Elf — 1/1 — common
Morph {2}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, target creature gets +3/+3 until end of turn.

## The Wrath of Khan
{2}{R} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — This Saga deals 4 damage to target creature an opponent controls. At the beginning of the next combat this turn, gain control of that creature until end of turn. Untap it. It gains haste until end of turn.
II — You may exile a card from your hand. If you do, draw a card.
III — Each opponent sacrifices a nontoken permanent of their choice.

## Arcbound Ravager
{2} — Artifact Creature — Beast — 0/0 — rare
Sacrifice an artifact: Put a +1/+1 counter on this creature.
Modular 1 (This creature enters with a +1/+1 counter on it. When it dies, you may put its +1/+1 counters on target artifact creature.)

## Attuned Hunter
{2}{G} — Creature — Human Ranger — 3/3 — uncommon
Trample
Whenever one or more cards leave your graveyard during your turn, put a +1/+1 counter on this creature.

## Fractal Anomaly
{U} — Instant — uncommon
Create a 0/0 green and blue Fractal creature token and put X +1/+1 counters on it, where X is the number of cards you've drawn this turn.

## Icebind Pillar
{2}{U} — Snow Artifact — uncommon
{S}, {T}: Tap target artifact or creature. ({S} can be paid with one mana from a snow source.)

## Gonti's Aether Heart
{6} — Legendary Artifact — mythic
Whenever Gonti's Aether Heart or another artifact you control enters, you get {E}{E} (two energy counters).
Pay eight {E}, Exile Gonti's Aether Heart: Take an extra turn after this one.

## Tower of Calamities
{4} — Artifact — rare
{8}, {T}: This artifact deals 12 damage to target creature.

## Horror of the Dim
{4}{B} — Creature — Horror — 3/4 — common
{U}: This creature gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)

## Swat Away
{2}{U}{U} — Instant — uncommon
This spell costs {2} less to cast if a creature is attacking you.
The owner of target spell or creature puts it on their choice of the top or bottom of their library.

## Slith Predator
{G}{G} — Creature — Slith — 1/1 — uncommon
Trample
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

## Luminous Guardian
{3}{W} — Creature — Human Nomad — 1/4 — uncommon
{W}: This creature gets +0/+1 until end of turn.
{2}: This creature can block an additional creature this turn.

## Energy Refractor
{2} — Artifact — common
When this artifact enters, draw a card.
{2}: Add one mana of any color.

## Alisaie Leveilleur
{2}{W} — Legendary Creature — Elf Wizard — 3/2 — rare
Partner with Alphinaud Leveilleur (When this creature enters, target player may put Alphinaud Leveilleur into their hand from their library, then shuffle.)
First strike
Dualcast — The second spell you cast each turn costs {2} less to cast.

## Thoughtweft Lieutenant
{G}{W} — Creature — Kithkin Soldier — 2/2 — uncommon
Whenever this creature or another Kithkin you control enters, target creature you control gets +1/+1 and gains trample until end of turn.

## Vengeful Warchief
{4}{B} — Creature — Orc Warrior — 4/4 — uncommon
Whenever you lose life for the first time each turn, put a +1/+1 counter on this creature. (Damage causes loss of life.)

## Wildest Dreams
{X}{X}{G} — Sorcery — rare
Return X target cards from your graveyard to your hand. Exile Wildest Dreams.

## Ancestral Anger
{R} — Sorcery — common
Target creature gains trample and gets +X/+0 until end of turn, where X is 1 plus the number of cards named Ancestral Anger in your graveyard.
Draw a card.

## Peter Parker's Camera
{1} — Artifact — rare
This artifact enters with three film counters on it.
{2}, {T}, Remove a film counter from this artifact: Copy target activated or triggered ability you control. You may choose new targets for the copy.

## Lurking Arynx
{4}{G} — Creature — Cat Beast — 3/5 — uncommon
Formidable — {2}{G}: Target creature blocks this creature this turn if able. Activate only if creatures you control have total power 8 or greater.

## Cutthroat Maneuver
{3}{B} — Instant — uncommon
Up to two target creatures each get +1/+1 and gain lifelink until end of turn.

## Safe Passage
{2}{W} — Instant — common
Prevent all damage that would be dealt to you and creatures you control this turn.

## Fíli and Kíli, Joyous
{2}{R} — Legendary Creature — Dwarf Bard — 3/3 — rare
Haste
{T}: Add {R}{R}. Spend this mana only to cast Dwarf, Equipment, and Saga spells.

## Balance of Power
{3}{U}{U} — Sorcery — rare
If target opponent has more cards in hand than you, draw cards equal to the difference.

## Splicer's Skill
{2}{W} — Sorcery — uncommon
Create a 3/3 colorless Phyrexian Golem artifact creature token.
Splice onto instant or sorcery {3}{W} (As you cast an instant or sorcery spell, you may reveal this card from your hand and pay its splice cost. If you do, add this card's effects to that spell.)

## Touch of the Eternal
{5}{W}{W} — Enchantment — rare
At the beginning of your upkeep, count the number of permanents you control. Your life total becomes that number.

## Drake Umbra
{4}{U} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +3/+3 and has flying.
Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

## Champion's Drake
{1}{U} — Creature — Drake — 1/1 — common
Flying
This creature gets +3/+3 as long as you control a creature with three or more level counters on it.

## Desolation
{1}{B}{B} — Enchantment — uncommon
At the beginning of each end step, each player who tapped a land for mana this turn sacrifices a land of their choice. This enchantment deals 2 damage to each player who sacrificed a Plains this way.

## Eldrazi Monument
{5} — Artifact — mythic
Creatures you control get +1/+1 and have flying and indestructible.
At the beginning of your upkeep, sacrifice a creature. If you can't, sacrifice this artifact.

## Agatha's Champion
{4}{G} — Creature — Human Knight — 4/4 — uncommon
Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
Trample
When this creature enters, if it was bargained, it fights up to one target creature you don't control. (Each deals damage equal to its power to the other.)

## Spiteful Returned
{1}{B} — Enchantment Creature — Zombie — 1/1 — uncommon
Bestow {3}{B} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Whenever this creature or enchanted creature attacks, defending player loses 2 life.
Enchanted creature gets +1/+1.

## Soul-Guide Gryff
{4}{W} — Creature — Hippogriff Spirit — 3/4 — common
Flying
When this creature enters, exile up to one target card from a graveyard.

## Bebop & Rocksteady
{1}{B/G}{B/G} — Legendary Creature — Boar Rhino Mutant — 7/5 — rare
Whenever Bebop & Rocksteady attack or block, sacrifice a permanent unless you discard a card.

## Vivisection Evangelist
{3}{W}{B} — Creature — Phyrexian Cleric — 4/4 — uncommon
Vigilance
Corrupted — When this creature enters, if an opponent has three or more poison counters, destroy target creature or planeswalker an opponent controls.

## Molten Rebuke
{4}{R} — Sorcery — common
Choose one or both —
• Molten Rebuke deals 5 damage to target creature or planeswalker.
• Destroy target Equipment.

## Foundry Screecher
{2}{B} — Creature — Bat — 2/1 — common
Flying
This creature gets +1/+0 as long as you control an artifact.

## Spidersilk Net
{0} — Artifact — Equipment — common
Equipped creature gets +0/+2 and has reach. (It can block creatures with flying.)
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Dream's Grip
{U} — Instant — common
Choose one —
• Tap target permanent.
• Untap target permanent.
Entwine {1} (Choose both if you pay the entwine cost.)

## Explosive Shot
{1}{R} — Sorcery — common
Explosive Shot deals 4 damage to target creature.

## Ambush Gigapede
{4}{B}{B} — Creature — Insect — 6/2 — common
Flash
When this creature enters, target creature an opponent controls gets -2/-2 until end of turn.

## Stingcaster Mage
{1}{R} — Creature — Human Wizard — 2/1 — mythic
Haste
When this creature enters, target instant or sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost. (You may cast that card from your graveyard for its flashback cost. Then exile it.)

## Carry Away
{U}{U} — Enchantment — Aura — uncommon
Enchant Equipment
When this Aura enters, unattach enchanted Equipment.
You control enchanted Equipment.

## Abundance
{2}{G}{G} — Enchantment — rare
If you would draw a card, you may instead choose land or nonland and reveal cards from the top of your library until you reveal a card of the chosen kind. Put that card into your hand and put all other cards revealed this way on the bottom of your library in any order.

## Folio of Fancies
{1}{U} — Artifact — Book — rare
Players have no maximum hand size.
{X}{X}, {T}: Each player draws X cards.
{2}{U}, {T}: Each opponent mills cards equal to the number of cards in their hand.

## Psychic Allergy
{3}{U}{U} — Enchantment — rare
As this enchantment enters, choose a color.
At the beginning of each opponent's upkeep, this enchantment deals X damage to that player, where X is the number of nontoken permanents of the chosen color they control.
At the beginning of your upkeep, destroy this enchantment unless you sacrifice two Islands.

## Energy Vortex
{3}{U}{U} — Enchantment — rare
As this enchantment enters, choose an opponent.
At the beginning of your upkeep, remove all vortex counters from this enchantment.
At the beginning of the chosen player's upkeep, this enchantment deals 3 damage to that player unless they pay {1} for each vortex counter on this enchantment.
{X}: Put X vortex counters on this enchantment. Activate only during your upkeep.

## Copy Land
{2}{U} — Enchantment — rare
You may have this enchantment enter as a copy of any land on the battlefield, except it's an enchantment in addition to its other types.

## Ghost-Lit Nourisher
{2}{G} — Creature — Spirit — 2/1 — uncommon
{2}{G}, {T}: Target creature gets +2/+2 until end of turn.
Channel — {3}{G}, Discard this card: Target creature gets +4/+4 until end of turn.

## Mountain Valley
(no cost) — Land — uncommon
This land enters tapped.
{T}, Sacrifice this land: Search your library for a Mountain or Forest card, put it onto the battlefield, then shuffle.

## Ensign Pavel Chekov
{3}{U} — Legendary Creature — Human Pilot — 1/5 — uncommon
Strange new worlds — When Ensign Chekov enters, each opponent exiles the top X cards of their library, where X is the number of differently named lands you control. For each opponent, choose a land card that player owns exiled this way. You may play the chosen cards for as long as they remain exiled.

## Bestial Menace
{3}{G}{G} — Sorcery — uncommon
Create a 1/1 green Snake creature token, a 2/2 green Wolf creature token, and a 3/3 green Elephant creature token.

## Browbeat
{2}{R} — Sorcery — uncommon
Any player may have Browbeat deal 5 damage to them. If no one does, target player draws three cards.

## Vizier of the Anointed
{3}{U} — Creature — Human Cleric — 2/4 — uncommon
When this creature enters, you may search your library for a creature card with eternalize or embalm, put that card into your graveyard, then shuffle.
Whenever you activate an eternalize or embalm ability, draw a card.

## Righteous War
{1}{W}{B} — Enchantment — rare
White creatures you control have protection from black.
Black creatures you control have protection from white.

## Witch-king, Bringer of Ruin
{4}{B}{B} — Legendary Creature — Wraith Noble — 5/3 — rare
Flying
Whenever Witch-king attacks, defending player sacrifices a creature with the least power among creatures they control.

## Cleric Class
{W} — Enchantment — Class — uncommon
(Gain the next level as a sorcery to add its ability.)
If you would gain life, you gain that much life plus 1 instead.
{3}{W}: Level 2
Whenever you gain life, put a +1/+1 counter on target creature you control.
{4}{W}: Level 3
When this Class becomes level 3, return target creature card from your graveyard to the battlefield. You gain life equal to that creature's toughness.

## Officious Interrogation
{W}{U} — Instant — rare
This spell costs {W}{U} more to cast for each target beyond the first.
Choose any number of target players. Investigate X times, where X is the total number of creatures those players control.

## Dust Bowl
(no cost) — Land — rare
{T}: Add {C}.
{3}, {T}, Sacrifice a land: Destroy target nonbasic land.

## Frenzied Goblin
{R} — Creature — Goblin Berserker — 1/1 — uncommon
Whenever this creature attacks, you may pay {R}. If you do, target creature can't block this turn.

## Sorcerous Spyglass
{2} — Artifact — uncommon
As this artifact enters, look at an opponent's hand, then choose any card name.
Activated abilities of sources with the chosen name can't be activated unless they're mana abilities.

## Spirit of the Hunt
{1}{G}{G} — Creature — Wolf Spirit — 3/3 — rare
Flash
When this creature enters, each other creature you control that's a Wolf or a Werewolf gets +0/+3 until end of turn.

## Rage Weaver
{1}{R} — Creature — Human Wizard — 2/1 — uncommon
{2}: Target black or green creature gains haste until end of turn. (It can attack and {T} this turn.)

## Gnarlid Colony
{1}{G} — Creature — Beast — 2/2 — common
Kicker {2}{G} (You may pay an additional {2}{G} as you cast this spell.)
If this creature was kicked, it enters with two +1/+1 counters on it.
Each creature you control with a +1/+1 counter on it has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)

## Silverskin Armor
{2} — Artifact — Equipment — uncommon
Equipped creature gets +1/+1 and is an artifact in addition to its other types.
Equip {2}

## Sudden Insight
{4}{U}{U} — Instant — uncommon
Draw a card for each different mana value among nonland cards in your graveyard.

## Canopy Stalker
{3}{G} — Creature — Cat — 4/2 — uncommon
This creature must be blocked if able.
When this creature dies, you gain 1 life for each creature that died this turn.

## Reach of Branches
{4}{G} — Kindred Instant — Treefolk — uncommon
Create a 2/5 green Treefolk Shaman creature token.
Whenever a Forest you control enters, you may return this card from your graveyard to your hand.

## Tendrils of Despair
{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature.
Target opponent discards two cards.

## Cavern Stomper
{4}{G}{G} — Creature — Dinosaur — 7/7 — common
When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)
{3}{G}: This creature can't be blocked by creatures with power 2 or less this turn.

## Estwald Shieldbasher
{3}{W} — Creature — Human Soldier — 4/2 — common
Whenever this creature attacks, you may pay {1}. If you do, it gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Samwise the Stouthearted
{1}{W} — Legendary Creature — Halfling Peasant — 2/1 — uncommon
Flash
When Samwise enters, choose up to one target permanent card in your graveyard that was put there from the battlefield this turn. Return it to your hand. Then the Ring tempts you.

## Frenzied Fugue
{3}{R} — Enchantment — Aura — uncommon
Enchant permanent
When this Aura enters and at the beginning of your upkeep, gain control of enchanted permanent until end of turn. Untap that permanent. It gains haste until end of turn.

## Regrowth
{1}{G} — Sorcery — uncommon
Return target card from your graveyard to your hand.

## Declaration in Stone
{1}{W} — Sorcery — rare
Exile target creature and all other creatures its controller controls with the same name as that creature. That player investigates for each nontoken creature exiled this way.

## Mythos of Illuna
{2}{U}{U} — Sorcery — rare
Create a token that's a copy of target permanent. If {R}{G} was spent to cast this spell, instead create a token that's a copy of that permanent, except the token has "When this token enters, if it's a creature, it fights up to one target creature you don't control."

## Rise of the Deathbringer
{4}{B} — Instant — rare
Choose one —
• Draw cards equal to the greatest power among creatures you control. You lose life equal to the number of cards drawn this way.
• All creatures get -3/-3 until end of turn.

## Weatherseed Elf
{G} — Creature — Elf — 1/1 — common
{T}: Target creature gains forestwalk until end of turn. (It can't be blocked as long as defending player controls a Forest.)

## Oath of Druids
{1}{G} — Enchantment — rare
At the beginning of each player's upkeep, that player chooses target player who controls more creatures than they do and is their opponent. The first player may reveal cards from the top of their library until they reveal a creature card. If the first player does, that player puts that card onto the battlefield and all other cards revealed this way into their graveyard.

## Isperia the Inscrutable
{1}{W}{W}{U}{U} — Legendary Creature — Sphinx — 3/6 — rare
Flying
Whenever Isperia deals combat damage to a player, choose a card name. That player reveals their hand. If a card with the chosen name is revealed this way, search your library for a creature card with flying, reveal it, put it into your hand, then shuffle.

## Sephiroth, Fallen Hero
{3}{R}{W} — Legendary Creature — Human Avatar Soldier — 7/5 — rare
Jenova Cells — Whenever Sephiroth attacks, you may put a cell counter on target creature. Until end of turn, each modified creature you control has base power and toughness 7/5. (Equipment, Auras you control, and counters are modifications.)
The Reunion — {3}, Sacrifice a modified creature: Return this card from your graveyard to the battlefield tapped.

## Match the Odds
{2}{G} — Sorcery — Lesson — uncommon
Create a 1/1 white Ally creature token. Put a +1/+1 counter on it for each creature your opponents control.

## Wild Defiance
{2}{G} — Enchantment — rare
Whenever a creature you control becomes the target of an instant or sorcery spell, that creature gets +3/+3 until end of turn.
