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

## Ruby, Daring Tracker
{R}{G} — Legendary Creature — Human Scout — 1/2 — uncommon
Haste (This creature can attack and {T} as soon as it comes under your control.)
Whenever Ruby attacks while you control a creature with power 4 or greater, Ruby gets +2/+2 until end of turn.
{T}: Add {R} or {G}.

## Jabari's Banner
{2} — Artifact — uncommon
{1}, {T}: Target creature gains flanking until end of turn. (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)

## Magus of the Jar
{3}{U}{U} — Creature — Human Wizard — 3/3 — rare
{T}, Sacrifice this creature: Each player exiles all cards from their hand face down and draws seven cards. At the beginning of the next end step, each player discards their hand and returns to their hand each card they exiled this way.

## Pyroclastic Elemental
{3}{R}{R} — Creature — Elemental — 5/4 — uncommon
{1}{R}{R}: This creature deals 1 damage to target player.

## Angel of Despair
{3}{W}{W}{B}{B} — Creature — Angel — 5/5 — uncommon
Flying
When this creature enters, destroy target permanent.

## Magefire Wings
{U}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+0 and has flying.

## Stifle
{U} — Instant — rare
Counter target activated or triggered ability. (Mana abilities can't be targeted.)

## Grim Reaper's Scythe
{2}{B} — Legendary Artifact — rare
Whenever one or more creature cards leave your graveyard, create a 2/2 black Zombie creature token.
{3}{B}, {T}, Sacrifice two creatures: Return target creature card from your graveyard to the battlefield with a finality counter on it. Activate only as a sorcery. (If a creature with a finality counter on it would die, exile it instead.)

## Wildfire Cerberus
{4}{R} — Creature — Dog — 4/3 — uncommon
{5}{R}{R}: Monstrosity 1. (If this creature isn't monstrous, put a +1/+1 counter on it and it becomes monstrous.)
When this creature becomes monstrous, it deals 2 damage to each opponent and each creature they control.

## Reinforced Bulwark
{3} — Artifact Creature — Wall — 0/4 — common
Defender
{T}: Prevent the next 1 damage that would be dealt to you this turn.

## Hypervolt Grasp
{2}{R} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has "{T}: This creature deals 1 damage to any target."
{1}{U}: Return this Aura to its owner's hand.

## Frostpyre Arcanist
{4}{U} — Creature — Giant Wizard — 2/5 — uncommon
This spell costs {1} less to cast if you control a Giant or a Wizard.
When this creature enters, search your library for an instant or sorcery card with the same name as a card in your graveyard, reveal it, put it into your hand, then shuffle.

## Duskwatch Recruiter // Krallenhorde Howler
{1}{G} — Creature — Human Warrior Werewolf // Creature — Werewolf — 2/2 — uncommon
{2}{G}: Look at the top three cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest on the bottom of your library in any order.
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Creature spells you cast cost {1} less to cast.
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Nimbus Swimmer
{X}{G}{U} — Creature — Leviathan — 0/0 — uncommon
Flying
This creature enters with X +1/+1 counters on it.

## Venomous Vines
{2}{G}{G} — Sorcery — common
Destroy target enchanted permanent.

## Dimir Spybug
{U}{B} — Creature — Insect — 1/1 — uncommon
Flying
Menace (This creature can't be blocked except by two or more creatures.)
Whenever you surveil, put a +1/+1 counter on this creature.

## Trail of Evidence
{2}{U} — Enchantment — uncommon
Whenever you cast an instant or sorcery spell, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Herbology Instructor // Malady Invoker
{1}{G} — Creature — Treefolk Druid // Creature — Phyrexian Treefolk — 1/3 — uncommon
When this creature enters, you gain 3 life.
{6}{B/P}: Transform this creature. Activate only as a sorcery. ({B/P} can be paid with either {B} or 2 life.) // When this creature transforms into Malady Invoker, target creature an opponent controls gets -0/-X until end of turn, where X is this creature's power.

## Ice Flan
{4}{U}{U} — Creature — Elemental Ooze — 5/4 — common
When this creature enters, tap target artifact or creature an opponent controls. Put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Islandcycling {2} ({2}, Discard this card: Search your library for an Island card, reveal it, put it into your hand, then shuffle.)

## Haradrim Spearmaster
{2}{R} — Creature — Human Warrior — 2/3 — common
Reach
At the beginning of combat on your turn, another target creature you control gets +1/+0 until end of turn.

## Kalain, Reclusive Painter
{B}{R} — Legendary Creature — Human Elf Bard — 1/2 — uncommon
When Kalain enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Other creatures you control enter with an additional +1/+1 counter on them for each mana from a Treasure spent to cast them.

## Essence Warden
{G} — Creature — Elf Shaman — 1/1 — common
Whenever another creature enters, you gain 1 life.

## Faithbound Judge // Sinner's Judgment
{1}{W}{W} — Creature — Spirit Soldier // Enchantment — Aura Curse — 4/4 — mythic
Defender, flying, vigilance
At the beginning of your upkeep, if this creature has two or fewer judgment counters on it, put a judgment counter on it.
As long as this creature has three or more judgment counters on it, it can attack as though it didn't have defender.
Disturb {5}{W}{W} // Enchant player
At the beginning of your upkeep, put a judgment counter on this Aura. Then if there are three or more judgment counters on it, enchanted player loses the game.
If Sinner's Judgment would be put into a graveyard from anywhere, exile it instead.

## Utter Insignificance
{1}{U} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature loses all abilities and has base power and toughness 1/1.
{2}{C}: Exile enchanted creature.

## Argothian Opportunist
{2}{G} — Creature — Human Scout — 3/2 — common
When this creature enters, create a tapped Powerstone token. (It's an artifact with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

## Pyretic Rebirth
{2}{B}{R} — Instant — uncommon
Return target artifact or creature card from your graveyard to your hand. Pyretic Rebirth deals damage equal to that card's mana value to up to one target creature or planeswalker.

## Perforating Artist
{1}{B}{R} — Creature — Devil — 3/2 — uncommon
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
Raid — At the beginning of your end step, if you attacked this turn, each opponent loses 3 life unless that player sacrifices a nonland permanent of their choice or discards a card.

## Slumbering Dragon
{R} — Creature — Dragon — 3/3 — rare
Flying
This creature can't attack or block unless it has five or more +1/+1 counters on it.
Whenever a creature attacks you or a planeswalker you control, put a +1/+1 counter on this creature.

## Rite of Oblivion
{W}{B} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice a nonland permanent.
Exile target nonland permanent.
Flashback {2}{W}{B} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)

## Spore Frog
{G} — Creature — Frog — 1/1 — common
Sacrifice this creature: Prevent all combat damage that would be dealt this turn.

## Blaster Mage
{2}{R} — Creature — Human Spellshaper — 2/2 — common
{R}, {T}, Discard a card: Destroy target Wall.

## Teyo, Diamondblade Mage
{3}{B} — Legendary Creature — Human Warlock — 3/1 — uncommon
Flash
When Teyo enters, target permanent you control gains deathtouch until end of turn. Put a +1/+1 counter on it if it's a creature. Put a loyalty counter on it if it's a planeswalker.

## Glimpse the Sun God
{X}{W} — Instant — uncommon
Tap X target creatures. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Weftwalking
{4}{U}{U} — Enchantment — mythic
When this enchantment enters, if you cast it, shuffle your hand and graveyard into your library, then draw seven cards.
The first spell each player casts during each of their turns may be cast without paying its mana cost.

## Loot, the Pathfinder
{2}{G}{U}{R} — Legendary Creature — Beast Noble — 2/4 — mythic
Double strike, vigilance, haste
Exhaust — {G}, {T}: Add three mana of any one color. (Activate each exhaust ability only once.)
Exhaust — {U}, {T}: Draw three cards.
Exhaust — {R}, {T}: Loot deals 3 damage to any target.

## Iron Fist, Living Weapon
{2}{R} — Legendary Creature — Human Warrior Hero — 2/3 — uncommon
Whenever you cast a spell that targets a creature you control, Iron Fist gains "{T}: Iron Fist deals damage equal to his power to any other target" until end of turn.

## Kayla's Command
{1}{W}{W} — Sorcery — rare
Choose two —
• Create a 2/2 colorless Construct artifact creature token.
• Put a +1/+1 counter on a creature you control. It gains double strike until end of turn.
• Search your library for a basic Plains card, reveal it, put it into your hand, then shuffle.
• You gain 2 life and scry 2.

## Vayne's Treachery
{1}{B} — Instant — common
Kicker—Sacrifice an artifact or creature. (You may sacrifice an artifact or creature in addition to any other costs as you cast this spell.)
Target creature gets -2/-2 until end of turn. If this spell was kicked, that creature gets -6/-6 until end of turn instead.

## Stampeding Scurryfoot
{G} — Creature — Mouse — 1/1 — common
Exhaust — {3}{G}: Put a +1/+1 counter on this creature. Create a 3/3 green Elephant creature token. (Activate each exhaust ability only once.)

## Rubblebelt Maverick
{G} — Creature — Human Detective — 1/1 — common
When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
{G}, Exile this card from your graveyard: Put a +1/+1 counter on target creature. Activate only as a sorcery.

## Primitive Etchings
{2}{G}{G} — Enchantment — rare
Reveal the first card you draw each turn. Whenever you reveal a creature card this way, draw a card.

## Nourishing Shoal
{X}{G}{G} — Instant — Arcane — rare
You may exile a green card with mana value X from your hand rather than pay this spell's mana cost.
You gain X life.

## Bilbo Baggins, Burglar // Take a Glance
{2}{U} // {U} — Legendary Creature — Halfling Rogue // Sorcery — Adventure — 2/1 — common
When Bilbo Baggins enters, draw a card. // Scry 2. (Then exile this card. You may cast the creature later from exile.)

## Osseous Sticktwister
{1}{B} — Artifact Creature — Scarecrow — 2/2 — uncommon
Lifelink
Delirium — At the beginning of your end step, if there are four or more card types among cards in your graveyard, each opponent may sacrifice a nonland permanent of their choice or discard a card. Then this creature deals damage equal to its power to each opponent who didn't sacrifice a permanent or discard a card this way.

## Steamcore Scholar
{2}{U} — Creature — Weird Detective — 2/2 — rare
Flying, vigilance
When this creature enters, draw two cards. Then discard two cards unless you discard an instant or sorcery card or a creature card with flying.

## Bounty Agent
{1}{W} — Creature — Human Soldier — 2/2 — rare
Vigilance
{T}, Sacrifice this creature: Destroy target legendary permanent that's an artifact, creature, or enchantment.

## God-Pharaoh's Faithful
{W} — Creature — Human Wizard — 0/4 — common
Whenever you cast a blue, black, or red spell, you gain 1 life.

## Fearless Fledgling
{1}{W} — Creature — Griffin — 1/1 — uncommon
Landfall — Whenever a land you control enters, put a +1/+1 counter on this creature. It gains flying until end of turn.

## Urborg Drake
{1}{U}{B} — Creature — Drake — 2/3 — common
Flying
This creature attacks each combat if able.

## Lagorin, Soul of Alacria
{G}{W} — Legendary Creature — Beast Mount — 1/1 — uncommon
Flying
Whenever Lagorin attacks while saddled, put a +1/+1 counter on each of up to two target Mounts and/or Vehicles.
Saddle 1 (Tap any number of other creatures you control with total power 1 or more: This Mount becomes saddled until end of turn. Saddle only as a sorcery.)

## Subterranean Scout
{1}{R} — Creature — Goblin Scout — 2/1 — common
When this creature enters, target creature with power 2 or less can't be blocked this turn.

## Wake the Dragon
{4}{B}{R} — Sorcery — rare
Create a 6/6 black and red Dragon creature token with flying, menace, and "Whenever this token deals combat damage to a player, gain control of target artifact that player controls."
Flashback {6}{B}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Culling Mark
{2}{G} — Sorcery — common
Target creature blocks this turn if able.

## Ancestral Tribute
{5}{W}{W} — Sorcery — rare
You gain 2 life for each card in your graveyard.
Flashback {9}{W}{W}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Zhang He, Wei General
{3}{B}{B} — Legendary Creature — Human Soldier — 4/2 — rare
Horsemanship (This creature can't be blocked except by creatures with horsemanship.)
Whenever Zhang He attacks, each other creature you control gets +1/+0 until end of turn.

## Snowmelt Stag
{3}{U} — Creature — Elemental Elk — 2/5 — common
Vigilance
During your turn, this creature has base power and toughness 5/2.
{5}{U}{U}: This creature can't be blocked this turn.

## Anointed Deacon
{4}{B} — Creature — Vampire Cleric — 3/3 — common
At the beginning of combat on your turn, you may have target Vampire get +2/+0 until end of turn.

## Mai and Zuko
{1}{U}{B}{R} — Legendary Creature — Human Noble Ally — 3/5 — rare
Firebending 3
You may cast Ally spells and artifact spells as though they had flash.

## Cloudblazer
{3}{W}{U} — Creature — Human Scout — 2/2 — uncommon
Flying
When this creature enters, you gain 2 life and draw two cards.

## Liliana's Spoils
{3}{B} — Sorcery — rare
Target opponent discards a card.
Look at the top five cards of your library. You may reveal a black card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Scion of Draco
{12} — Artifact Creature — Dragon — 4/4 — mythic
Domain — This spell costs {2} less to cast for each basic land type among lands you control.
Flying
Each creature you control has vigilance if it's white, hexproof if it's blue, lifelink if it's black, first strike if it's red, and trample if it's green.

## Scattering Stroke
{2}{U}{U} — Instant — uncommon
Counter target spell. Clash with an opponent. If you win, at the beginning of your next main phase, you may add an amount of {C} equal to that spell's mana value. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Egon, God of Death // Throne of Death
{2}{B} — Legendary Creature — God // Legendary Artifact — 6/6 — rare
Deathtouch
At the beginning of your upkeep, exile two cards from your graveyard. If you can't, sacrifice Egon and draw a card. // At the beginning of your upkeep, mill a card.
{2}{B}, {T}, Exile a creature card from your graveyard: Draw a card.

## Sakashima's Student
{2}{U}{U} — Creature — Human Ninja — 0/0 — rare
Ninjutsu {1}{U} ({1}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
You may have this creature enter as a copy of any creature on the battlefield, except it's a Ninja in addition to its other creature types.

## Shadowgrange Archfiend
{6}{B} — Creature — Demon — 8/4 — rare
When this creature enters, each opponent sacrifices a creature with the greatest power among creatures they control. You gain life equal to the greatest power among creatures sacrificed this way.
Madness—{2}{B}, Pay 8 life. (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Barrin, Tolarian Archmage
{1}{U}{U} — Legendary Creature — Human Wizard — 2/2 — rare
When Barrin enters, return up to one other target creature or planeswalker to its owner's hand.
At the beginning of your end step, if a permanent was put into your hand from the battlefield this turn, draw a card.

## Trickster's Talisman
{U} — Artifact — Equipment — uncommon
Invoke Duplicity — Equipped creature gets +1/+1 and has "Whenever this creature deals combat damage to a player, you may sacrifice Trickster's Talisman. If you do, create a token that's a copy of this creature."
Equip {2}

## Find // Finality
{B/G}{B/G} // {4}{B}{G} — Sorcery // Sorcery — rare
Return up to two target creature cards from your graveyard to your hand. // You may put two +1/+1 counters on a creature you control. Then all creatures get -4/-4 until end of turn.

## Medicine Bag
{3} — Artifact — uncommon
{1}, {T}, Discard a card: Regenerate target creature.

## Reigning Victor
{2/R}{2/W}{2/B} — Creature — Orc Warrior — 3/3 — common
Mobilize 1 (Whenever this creature attacks, create a tapped and attacking 1/1 red Warrior creature token. Sacrifice it at the beginning of the next end step.)
When this creature enters, target creature gets +1/+0 and gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Usher of the Fallen
{W} — Creature — Spirit Warrior — 2/1 — uncommon
Boast — {1}{W}: Create a 1/1 white Human Warrior creature token. (Activate only if this creature attacked this turn and only once each turn.)

## Arwen, Mortal Queen
{1}{G}{W} — Legendary Creature — Elf Noble — 2/2 — mythic
Arwen enters with an indestructible counter on her.
{1}, Remove an indestructible counter from Arwen: Another target creature gains indestructible until end of turn. Put a +1/+1 counter and a lifelink counter on that creature and a +1/+1 counter and a lifelink counter on Arwen.

## Ghired's Belligerence
{X}{R}{R} — Sorcery — rare
Ghired's Belligerence deals X damage divided as you choose among any number of target creatures. Whenever a creature dealt damage this way dies this turn, populate. (Create a token that's a copy of a creature token you control.)

## Toski, Bearer of Secrets
{3}{G} — Legendary Creature — Squirrel — 1/1 — rare
This spell can't be countered.
Indestructible
Toski attacks each combat if able.
Whenever a creature you control deals combat damage to a player, draw a card.

## Foul-Tongue Shriek
{B} — Instant — common
Target opponent loses 1 life for each attacking creature you control. You gain that much life.

## Arbor Colossus
{2}{G}{G}{G} — Creature — Giant — 6/6 — rare
Reach
{3}{G}{G}{G}: Monstrosity 3. (If this creature isn't monstrous, put three +1/+1 counters on it and it becomes monstrous.)
When this creature becomes monstrous, destroy target creature with flying an opponent controls.

## Excavated Wall
{1} — Artifact Creature — Wall — 0/4 — common
Defender
{1}, {T}: Mill a card. (Put the top card of your library into your graveyard.)

## Cloudpiercer
{4}{R} — Creature — Dinosaur — 5/4 — common
Mutate {3}{R} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Reach
Whenever this creature mutates, you may discard a card. If you do, draw a card.

## Warrior's Resolve
{2}{W} — Enchantment — rare
Creatures you control have training. (Whenever a creature you control attacks with another creature with greater power, put a +1/+1 counter on the creature with lesser power.)
At the beginning of your end step, if you control a creature with a +1/+1 counter on it that attacked this turn, draw a card.

## Out of Air
{2}{U}{U} — Instant — common
This spell costs {2} less to cast if it targets a creature spell.
Counter target spell.

## Wick, the Whorled Mind
{3}{B} — Legendary Creature — Rat Warlock — 2/4 — rare
Whenever Wick or another Rat you control enters, create a 1/1 black Snail creature token if you don't control a Snail. Otherwise, put a +1/+1 counter on a Snail you control.
{U}{B}{R}, Sacrifice a Snail: Wick deals damage equal to the sacrificed creature's power to each opponent. Then draw cards equal to the sacrificed creature's power.

## Strider, Ranger of the North
{2}{R}{G} — Legendary Creature — Human Ranger — 4/4 — uncommon
Landfall — Whenever a land you control enters, target creature gets +1/+1 until end of turn. Then if that creature has power 4 or greater, it gains first strike until end of turn.

## Seedship Impact
{1}{G} — Instant — uncommon
Destroy target artifact or enchantment. If its mana value was 2 or less, create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")

## Mild-Mannered Librarian
{G} — Creature — Human — 1/1 — uncommon
{3}{G}: This creature becomes a Werewolf. Put two +1/+1 counters on it and you draw a card. Activate only once.

## Diabolic Edict
{1}{B} — Instant — common
Target player sacrifices a creature of their choice.

## Shunt
{1}{R}{R} — Instant — rare
Change the target of target spell with a single target.

## Equal Treatment
{1}{W} — Instant — uncommon
If any source would deal 1 or more damage to a permanent or player this turn, it deals 2 damage to that permanent or player instead.
Draw a card.

## Exponential Growth
{X}{X}{G}{G} — Sorcery — rare
Until end of turn, double target creature's power X times.

## Scavenging Scarab
{3}{B} — Creature — Insect — 3/3 — common
This creature can't block.

## Torch Courier
{R} — Creature — Goblin — 1/1 — common
Haste
Sacrifice this creature: Another target creature gains haste until end of turn.

## Aladdin's Ring
{8} — Artifact — rare
{8}, {T}: This artifact deals 4 damage to any target.

## Memnarch, the Warden
{10} — Legendary Artifact Creature — Wizard — 8/9 — rare
Indestructible
When Memnarch enters, create two 1/1 colorless Myr artifact creature tokens.
Whenever Memnarch attacks, draw a card for each artifact you control.

## Outpace Oblivion
{2}{R} — Enchantment — uncommon
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
When this enchantment enters, it deals 5 damage to up to one target creature or planeswalker.
{2}, Sacrifice this enchantment: It deals 2 damage to each player who doesn't have max speed.

## Elemental Appeal
{R}{R}{R}{R} — Sorcery — rare
Kicker {5} (You may pay an additional {5} as you cast this spell.)
Create a 7/1 red Elemental creature token with trample and haste. Exile it at the beginning of the next end step. If this spell was kicked, that creature gets +7/+0 until end of turn.

## Porphyry Nodes
{W} — Enchantment — rare
At the beginning of your upkeep, destroy the creature with the least power. It can't be regenerated. If two or more creatures are tied for least power, you choose one of them.
When there are no creatures on the battlefield, sacrifice this enchantment.

## Soul Separator
{3} — Artifact — uncommon
{5}, {T}, Sacrifice this artifact: Exile target creature card from your graveyard. Create a token that's a copy of that card, except it's 1/1, it's a Spirit in addition to its other types, and it has flying. Create a black Zombie creature token with power equal to that card's power and toughness equal to that card's toughness.

## Molten Collapse
{B}{R} — Sorcery — rare
Choose one. If you descended this turn, you may choose both instead. (You descended if a permanent card was put into your graveyard from anywhere.)
• Destroy target creature or planeswalker.
• Destroy target noncreature, nonland permanent with mana value 1 or less.

## Welkin Guide
{4}{W} — Creature — Bird Cleric — 2/2 — common
Flying
When this creature enters, target creature gets +2/+2 and gains flying until end of turn.

## Ambush Krotiq
{5}{G} — Creature — Insect — 5/5 — common
Trample
When this creature enters, return another creature you control to its owner's hand.

## Manriki-Gusari
{2} — Artifact — Equipment — uncommon
Equipped creature gets +1/+2 and has "{T}: Destroy target Equipment."
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## For the Emperor!
{3}{W} — Sorcery — rare
Creatures you control get +2/+2 and gain vigilance and lifelink until end of turn.

## Hostile Takeover
{2}{U}{B}{R} — Sorcery — rare
Up to one target creature has base power and toughness 1/1 until end of turn. Up to one other target creature has base power and toughness 4/4 until end of turn. Then Hostile Takeover deals 3 damage to each creature.

## Varragoth, Bloodsky Sire
{2}{B} — Legendary Creature — Demon Rogue — 2/3 — rare
Deathtouch
Boast — {1}{B}: Target player searches their library for a card, then shuffles and puts that card on top. (Activate only if this creature attacked this turn and only once each turn.)

## Sower of Chaos
{3}{R} — Creature — Devil — 4/3 — common
{2}{R}: Target creature can't block this turn.

## Fable of the Mirror-Breaker // Reflection of Kiki-Jiki
{2}{R} — Enchantment — Saga // Enchantment Creature — Goblin Shaman — rare
(As this Saga enters and after your draw step, add a lore counter.)
I — Create a 2/2 red Goblin Shaman creature token with "Whenever this token attacks, create a Treasure token."
II — You may discard up to two cards. If you do, draw that many cards.
III — Exile this Saga, then return it to the battlefield transformed under your control. // {1}, {T}: Create a token that's a copy of another target nonlegendary creature you control, except it has haste. Sacrifice it at the beginning of the next end step.

## Avenger of the Fallen
{2}{B} — Creature — Human Warrior — 2/4 — rare
Deathtouch
Mobilize X, where X is the number of creature cards in your graveyard. (Whenever this creature attacks, create X tapped and attacking 1/1 red Warrior creature tokens. Sacrifice them at the beginning of the next end step.)

## Biophagus
{1}{G} — Creature — Human Tyranid Wizard — 1/3 — rare
Genomic Enhancement — {T}: Add one mana of any color. If this mana is spent to cast a creature spell, that creature enters with an additional +1/+1 counter on it.

## Coral Trickster
{1}{U} — Creature — Merfolk Rogue — 2/1 — common
Morph {U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, you may tap or untap target permanent.

## Cryptoplasm
{1}{U}{U} — Creature — Shapeshifter — 2/2 — rare
At the beginning of your upkeep, you may have this creature become a copy of another target creature, except it has this ability.

## Bre of Clan Stoutarm
{2}{R}{W} — Legendary Creature — Giant Warrior — 4/4 — rare
{1}{W}, {T}: Another target creature you control gains flying and lifelink until end of turn.
At the beginning of your end step, if you gained life this turn, exile cards from the top of your library until you exile a nonland card. You may cast that card without paying its mana cost if the spell's mana value is less than or equal to the amount of life you gained this turn. Otherwise, put it into your hand.

## Venarian Glimmer
{X}{U} — Instant — uncommon
Target player reveals their hand. You choose a nonland card with mana value X or less from it. That player discards that card.

## Professional Face-Breaker
{2}{R} — Creature — Human Warrior — 2/3 — rare
Menace
Whenever one or more creatures you control deal combat damage to a player, create a Treasure token.
Sacrifice a Treasure: Exile the top card of your library. You may play that card this turn.

## Ashenmoor Gouger
{B/R}{B/R}{B/R} — Creature — Elemental Warrior — 4/4 — uncommon
This creature can't block.

## Azusa's Many Journeys // Likeness of the Seeker
{1}{G} — Enchantment — Saga // Enchantment Creature — Human Monk — uncommon
(As this Saga enters and after your draw step, add a lore counter.)
I — You may play an additional land this turn.
II — You gain 3 life.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Whenever this creature becomes blocked, untap up to three lands you control.

## Oathsworn Vampire
{1}{B} — Creature — Vampire Knight — 2/2 — uncommon
This creature enters tapped.
You may cast this card from your graveyard if you gained life this turn.

## Magus of the Coffers
{4}{B} — Creature — Human Wizard — 4/4 — rare
{2}, {T}: Add {B} for each Swamp you control.

## Seek the Wilds
{1}{G} — Sorcery — common
Look at the top four cards of your library. You may reveal a creature or land card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

## Hunted Nightmare
{1}{B}{B} — Creature — Nightmare — 4/5 — rare
Menace
When this creature enters, target opponent puts a deathtouch counter on a creature they control.

## Wonder
{3}{U} — Creature — Incarnation — 2/2 — uncommon
Flying
As long as this card is in your graveyard and you control an Island, creatures you control have flying.

## Lacerate Flesh
{4}{R} — Sorcery — common
Lacerate Flesh deals 4 damage to target creature. Create a number of Blood tokens equal to the amount of excess damage dealt to that creature this way. (They're artifacts with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

## Izzet Charm
{U}{R} — Instant — uncommon
Choose one —
• Counter target noncreature spell unless its controller pays {2}.
• Izzet Charm deals 2 damage to target creature.
• Draw two cards, then discard two cards.

## Koth, Fire of Resistance
{2}{R}{R} — Legendary Planeswalker — Koth — rare
+2: Search your library for a basic Mountain card, reveal it, put it into your hand, then shuffle.
−3: Koth deals damage to target creature equal to the number of Mountains you control.
−7: You get an emblem with "Whenever a Mountain you control enters, this emblem deals 4 damage to any target."

## Emil, Vastlands Roamer
{2}{G} — Legendary Creature — Elf Druid — 3/3 — uncommon
Creatures you control with +1/+1 counters on them have trample.
{4}{G}, {T}: Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it, where X is the number of differently named lands you control.

## Gatta and Luzzu
{2}{W} — Legendary Creature — Human Soldier — 1/1 — rare
Flash
When Gatta and Luzzu enters, choose target creature you control. If damage would be dealt to that creature this turn, prevent that damage and put that many +1/+1 counters on it.

## Konda's Banner
{2} — Legendary Artifact — Equipment — rare
Konda's Banner can be attached only to a legendary creature.
Creatures that share a color with equipped creature get +1/+1.
Creatures that share a creature type with equipped creature get +1/+1.
Equip {2}

## Cryptic Serpent
{5}{U}{U} — Creature — Serpent — 6/5 — common
This spell costs {1} less to cast for each instant and sorcery card in your graveyard.

## Goldfury Strider
{4}{R} — Artifact Creature — Golem — 3/5 — uncommon
Trample
Tap two untapped artifacts and/or creatures you control: Target creature gets +2/+0 until end of turn. Activate only as a sorcery.

## Kangee, Sky Warden
{3}{W}{U} — Legendary Creature — Bird Wizard — 3/3 — uncommon
Flying, vigilance
Whenever Kangee attacks, attacking creatures with flying get +2/+0 until end of turn.
Whenever Kangee blocks, blocking creatures with flying get +0/+2 until end of turn.

## Reassembling Skeleton
{1}{B} — Creature — Skeleton Warrior — 1/1 — uncommon
{1}{B}: Return this card from your graveyard to the battlefield tapped.

## Orcish Spy
{R} — Creature — Orc Rogue — 1/1 — common
{T}: Look at the top three cards of target player's library.

## Strongarm Thug
{2}{B} — Creature — Human Mercenary — 1/1 — uncommon
When this creature enters, you may return target Mercenary card from your graveyard to your hand.

## Cunning Geysermage
{2}{U} — Creature — Human Wizard — 3/2 — common
Kicker {2}{U} (You may pay an additional {2}{U} as you cast this spell.)
When this creature enters, if it was kicked, return up to one other target creature to its owner's hand.

## Goblin Cadets
{R} — Creature — Goblin — 2/1 — uncommon
Whenever this creature blocks or becomes blocked, target opponent gains control of it. (This removes this creature from combat.)

## Peerless Recycling
{1}{G} — Instant — uncommon
Gift a card (You may promise an opponent a gift as you cast this spell. If you do, they draw a card before its other effects.)
Return target permanent card from your graveyard to your hand. If the gift was promised, instead return two target permanent cards from your graveyard to your hand.

## Retraced Image
{U} — Sorcery — rare
Reveal a card in your hand, then put that card onto the battlefield if it has the same name as a permanent.

## Dionus, Elvish Archdruid
{3}{G} — Legendary Creature — Elf Druid — 3/3 — uncommon
Elves you control have "Whenever this creature becomes tapped during your turn, untap it and put a +1/+1 counter on it. This ability triggers only once each turn."

## Dwarven Miner
{1}{R} — Creature — Dwarf — 1/2 — uncommon
{2}{R}, {T}: Destroy target nonbasic land.

## Deceive the Messenger
{U} — Instant — common
Target creature gets -3/-0 until end of turn.
Amass Orcs 1. (Put a +1/+1 counter on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

## Rhet-Crop Spearmaster
{2}{W} — Creature — Human Warrior — 3/1 — common
You may exert this creature as it attacks. When you do, it gets +1/+0 and gains first strike until end of turn. (An exerted creature won't untap during your next untap step.)

## Undo
{1}{U}{U} — Sorcery — uncommon
Return two target creatures to their owners' hands.

## Jund Panorama
(no cost) — Land — common
{T}: Add {C}.
{1}, {T}, Sacrifice this land: Search your library for a basic Swamp, Mountain, or Forest card, put it onto the battlefield tapped, then shuffle.

## Sandman's Quicksand
{1}{B}{B} — Sorcery — uncommon
Mayhem {3}{B} (You may cast this card from your graveyard for {3}{B} if you discarded it this turn. Timing rules still apply.)
All creatures get -2/-2 until end of turn. If this spell's mayhem cost was paid, creatures your opponents control get -2/-2 until end of turn instead.

## Weaver of Harmony
{1}{G} — Enchantment Creature — Snake Druid — 2/2 — rare
Other enchantment creatures you control get +1/+1.
{G}, {T}: Copy target activated or triggered ability you control from an enchantment source. You may choose new targets for the copy. (Mana abilities can't be targeted.)

## Serene Remembrance
{G} — Sorcery — uncommon
Shuffle Serene Remembrance and up to three target cards from a single graveyard into their owners' libraries.

## Orchard Strider
{4}{G}{G} — Creature — Treefolk — 6/4 — common
When this creature enters, create two Food tokens. (They're artifacts with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Basic landcycling {1}{G} ({1}{G}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Farideh, Devil's Chosen
{2}{U}{R} — Legendary Creature — Tiefling Warlock — 3/3 — uncommon
Dark One's Own Luck — Whenever you roll one or more dice, Farideh gains flying and menace until end of turn. If any of those results was 10 or higher, draw a card.

## Hanweir Garrison
{2}{R} — Creature — Human Soldier — 2/3 — rare
Whenever this creature attacks, create two 1/1 red Human creature tokens that are tapped and attacking.
(Melds with Hanweir Battlements.)

## Clay Golem
{4} — Artifact Creature — Golem — 4/4 — uncommon
{6}, Roll a d8: Monstrosity X, where X is the result. (If this creature isn't monstrous, put X +1/+1 counters on it and it becomes monstrous.)
Berserk — When this creature becomes monstrous, destroy target permanent.

## Surge Node
{1} — Artifact — common
This artifact enters with six charge counters on it.
{1}, {T}, Remove a charge counter from this artifact: Put a charge counter on target artifact.

## Sustainer of the Realm
{2}{W}{W} — Creature — Angel — 2/3 — common
Flying
Whenever this creature blocks, it gets +0/+2 until end of turn.

## Jace's Ruse
{3}{U}{U} — Sorcery — rare
Return up to two target creatures to their owner's hand. You may search your library and/or graveyard for a card named Jace, Arcane Strategist, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Collective Restraint
{3}{U} — Enchantment — rare
Domain — Creatures can't attack you unless their controller pays {X} for each creature they control that's attacking you, where X is the number of basic land types among lands you control.

## Feast of the Victorious Dead
{W}{B} — Enchantment — uncommon
At the beginning of your end step, if one or more creatures died this turn, you gain that much life and distribute that many +1/+1 counters among any number of creatures you control.

## Deus of Calamity
{R/G}{R/G}{R/G}{R/G}{R/G} — Creature — Spirit Avatar — 6/6 — rare
Trample
Whenever this creature deals 6 or more damage to an opponent, destroy target land that player controls.

## Lord Magnus
{3}{G}{W}{W} — Legendary Creature — Human Druid — 4/3 — uncommon
First strike
Creatures with plainswalk can be blocked as though they didn't have plainswalk.
Creatures with forestwalk can be blocked as though they didn't have forestwalk.

## Spider-Man, Brooklyn Visionary
{4}{G} — Legendary Creature — Spider Human Hero — 4/3 — common
Web-slinging {2}{G} (You may cast this spell for {2}{G} if you also return a tapped creature you control to its owner's hand.)
When Spider-Man enters, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Enduring Innocence
{1}{W}{W} — Enchantment Creature — Sheep Glimmer — 2/1 — rare
Lifelink
Whenever one or more other creatures you control with power 2 or less enter, draw a card. This ability triggers only once each turn.
When Enduring Innocence dies, if it was a creature, return it to the battlefield under its owner's control. It's an enchantment. (It's not a creature.)

## Yellow Scarves Troops
{1}{R} — Creature — Human Soldier — 2/2 — common
This creature can't block.

## Minotaur Illusionist
{3}{U}{R} — Creature — Minotaur Wizard — 3/4 — uncommon
{1}{U}: This creature gains shroud until end of turn. (It can't be the target of spells or abilities.)
{R}, Sacrifice this creature: It deals damage equal to its power to target creature.

## Restless Reef
(no cost) — Land — rare
This land enters tapped.
{T}: Add {U} or {B}.
{2}{U}{B}: Until end of turn, this land becomes a 4/4 blue and black Shark creature with deathtouch. It's still a land.
Whenever this land attacks, target player mills four cards.

## Breathstealer
{2}{B} — Creature — Nightstalker — 2/2 — common
{B}: This creature gets +1/-1 until end of turn.

## Vadrik, Astral Archmage
{1}{U}{R} — Legendary Creature — Human Wizard — 1/2 — rare
If it's neither day nor night, it becomes day as Vadrik enters.
Instant and sorcery spells you cast cost {X} less to cast, where X is Vadrik's power.
Whenever day becomes night or night becomes day, put a +1/+1 counter on Vadrik.

## Stern Marshal
{2}{W} — Creature — Human Soldier — 2/2 — rare
{T}: Target creature gets +2/+2 until end of turn. Activate only during your turn, before attackers are declared.

## Sawtooth Thresher
{6} — Artifact Creature — Construct — 1/1 — common
Sunburst (This creature enters with a +1/+1 counter on it for each color of mana spent to cast it.)
Remove two +1/+1 counters from this creature: It gets +4/+4 until end of turn.

## Outlaw Stitcher
{3}{U} — Creature — Human Warlock — 1/4 — uncommon
When this creature enters, create a 2/2 blue and black Zombie Rogue creature token, then put two +1/+1 counters on that token for each spell you've cast this turn other than the first.
Plot {4}{U} (You may pay {4}{U} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Cemetery Tampering
{2}{B} — Enchantment — rare
Hideaway 5 (When this enchantment enters, look at the top five cards of your library, exile one face down, then put the rest on the bottom in a random order.)
At the beginning of your upkeep, you may mill three cards. Then if there are twenty or more cards in your graveyard, you may play the exiled card without paying its mana cost.

## Crusade
{W}{W} — Enchantment — rare
White creatures get +1/+1.

## Fetid Imp
{1}{B} — Creature — Imp — 1/2 — common
Flying
{B}: This creature gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy it.)

## Scarecrone
{3} — Artifact Creature — Scarecrow — 1/2 — rare
{1}, Sacrifice a Scarecrow: Draw a card.
{4}, {T}: Return target artifact creature card from your graveyard to the battlefield.

## Soul Search
{W}{B} — Sorcery — uncommon
Target opponent reveals their hand. You choose a nonland card from it. Exile that card. If the card's mana value is 1 or less, create a 1/1 white and black Spirit creature token with flying.

## Fairgrounds Patrol
{1}{W} — Creature — Human Soldier — 2/1 — common
{1}{W}, Exile this card from your graveyard: Create a 1/1 colorless Thopter artifact creature token with flying. Activate only as a sorcery.

## Vexing Puzzlebox
{3} — Artifact — mythic
Whenever you roll one or more dice, put a number of charge counters on this artifact equal to the result.
{T}: Add one mana of any color. Roll a d20.
{T}, Remove 100 charge counters from this artifact: Search your library for an artifact card, put that card onto the battlefield, then shuffle.

## Alchemist's Apprentice
{1}{U} — Creature — Human Wizard — 1/1 — common
Sacrifice this creature: Draw a card.

## Alchemist's Assistant
{1}{B} — Creature — Monkey — 2/1 — uncommon
Lifelink
Renew — {1}{B}, Exile this card from your graveyard: Put a lifelink counter on target creature. Activate only as a sorcery.

## Deepwood Elder
{G}{G} — Creature — Dryad Spellshaper — 2/2 — rare
{X}{G}{G}, {T}, Discard a card: X target lands become Forests until end of turn.

## Zopandrel, Hunger Dominus
{5}{G}{G} — Legendary Creature — Phyrexian Horror — 4/6 — mythic
Reach
At the beginning of each combat, double the power and toughness of each creature you control until end of turn.
{G/P}{G/P}, Sacrifice two other creatures: Put an indestructible counter on Zopandrel. ({G/P} can be paid with either {G} or 2 life.)

## Najeela, the Blade-Blossom
{2}{R} — Legendary Creature — Human Warrior — 3/2 — mythic
Whenever a Warrior attacks, you may have its controller create a 1/1 white Warrior creature token that's tapped and attacking.
{W}{U}{B}{R}{G}: Untap all attacking creatures. They gain trample, lifelink, and haste until end of turn. After this phase, there is an additional combat phase. Activate only during combat.

## Merchant of Many Hats
{1}{B} — Creature — Human Peasant Ally — 2/2 — common
{2}{B}: Return this card from your graveyard to your hand.

## With Great Power . . .
{3}{W} — Enchantment — Aura — rare
Enchant creature you control
Enchanted creature gets +2/+2 for each Aura and Equipment attached to it.
All damage that would be dealt to you is dealt to enchanted creature instead.

## Hornbash Mentor
{2}{G} — Creature — Human Warrior — 3/3 — uncommon
When this creature enters, put a trample counter on target non-Human creature you control.
{2}{G}, {T}: Put a +1/+1 counter on each creature you control with trample.

## Gurzigost
{3}{G}{G} — Creature — Beast — 6/8 — rare
At the beginning of your upkeep, sacrifice this creature unless you put two cards from your graveyard on the bottom of your library.
{G}{G}, Discard a card: You may have this creature assign its combat damage this turn as though it weren't blocked.

## Sentinel
{4} — Artifact Creature — Shapeshifter — 1/1 — rare
{0}: This creature's base toughness becomes equal to 1 plus the power of target creature blocking or blocked by this creature. (This effect lasts indefinitely.)

## Oath of the Ancient Wood
{2}{G} — Enchantment — rare
Whenever this enchantment or another enchantment you control enters, you may put a +1/+1 counter on target creature.

## Arctic Merfolk
{1}{U} — Creature — Merfolk — 1/1 — common
Kicker—Return a creature you control to its owner's hand. (You may return a creature you control to its owner's hand in addition to any other costs as you cast this spell.)
If this creature was kicked, it enters with a +1/+1 counter on it.

## Soul of New Phyrexia
{6} — Artifact Creature — Phyrexian Avatar — 6/6 — mythic
Trample
{5}: Permanents you control gain indestructible until end of turn.
{5}, Exile this card from your graveyard: Permanents you control gain indestructible until end of turn.

## Spawnbed Protector
{7} — Creature — Eldrazi — 6/8 — rare
At the beginning of your end step, return up to one target Eldrazi creature card from your graveyard to your hand. Create two 1/1 colorless Eldrazi Scion creature tokens with "Sacrifice this token: Add {C}."

## Fabrication Module
{3} — Artifact — uncommon
Whenever you get one or more {E} (energy counters), put a +1/+1 counter on target creature you control.
{4}, {T}: You get {E}.

## Sage Aven
{3}{U} — Creature — Bird Wizard — 1/3 — common
Flying (This creature can't be blocked except by creatures with flying or reach.)
When this creature enters, look at the top four cards of your library, then put them back in any order.

## Andromedan Automatons
{2}{W} — Artifact Creature — Android — 3/1 — common
When this creature enters, you may search your library for any number of cards named Andromedan Automatons, reveal them, put them into your hand, then shuffle.

## Undercity Scavenger
{3}{B} — Creature — Ogre Warrior — 3/3 — common
When this creature enters, you may sacrifice another creature. If you do, put two +1/+1 counters on this creature, then scry 2.

## Cankerous Thirst
{3}{B/G} — Instant — uncommon
If {B} was spent to cast this spell, you may have target creature get -3/-3 until end of turn. If {G} was spent to cast this spell, you may have target creature get +3/+3 until end of turn. (Do both if {B}{G} was spent.)

## Mirkwood Bats
{3}{B} — Creature — Bat — 2/3 — common
Flying
Whenever you create or sacrifice a token, each opponent loses 1 life.

## Fruit of the First Tree
{3}{G} — Enchantment — Aura — uncommon
Enchant creature
When enchanted creature dies, you gain X life and draw X cards, where X is its toughness.

## Boiling Blood
{2}{R} — Instant — common
Target creature attacks this turn if able.
Draw a card.

## Sanctifier en-Vec
{W}{W} — Creature — Human Cleric — 2/2 — rare
Protection from black and from red
When this creature enters, exile all cards that are black or red from all graveyards.
If a black or red permanent, spell, or card not on the battlefield would be put into a graveyard, exile it instead.

## Bloodcrazed Neonate
{1}{R} — Creature — Vampire — 2/1 — common
This creature attacks each combat if able.
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.

## Vivien's Crocodile
{2}{G} — Creature — Crocodile Spirit — 3/3 — common
This creature gets +1/+1 as long as you control a Vivien planeswalker.

## Living Conundrum
{4}{U} — Creature — Elemental — 2/5 — uncommon
Hexproof
If you would draw a card while your library has no cards in it, skip that draw instead.
As long as there are no cards in your library, this creature has base power and toughness 10/10 and has flying and vigilance.

## Panharmonicon
{4} — Artifact — rare
If an artifact or creature entering causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.

## Soulless Jailer
{2} — Artifact Creature — Phyrexian Golem — 0/4 — rare
Permanent cards in graveyards can't enter the battlefield.
Players can't cast noncreature spells from graveyards or exile.

## Heroes for Hire
{3}{R}{R} — Enchantment — uncommon
When this enchantment enters, create three Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")
Sacrifice a Treasure: Exile the top card of your library. You may play it this turn.

## Nethergoyf
{B} — Creature — Lhurgoyf — */1+* — mythic
Nethergoyf's power is equal to the number of card types among cards in your graveyard and its toughness is equal to that number plus 1.
Escape—{2}{B}, Exile any number of other cards from your graveyard with four or more card types among them. (You may cast this card from your graveyard for its escape cost.)

## Network Disruptor
{U} — Artifact Creature — Moonfolk Rogue — 1/1 — common
Flying
When this creature enters, tap target permanent.

## Vengeful Bloodwitch
{1}{B} — Creature — Vampire Warlock — 1/1 — uncommon
Whenever this creature or another creature you control dies, target opponent loses 1 life and you gain 1 life.

## Permission Denied
{W}{U} — Instant — rare
Counter target noncreature spell. Your opponents can't cast noncreature spells this turn.

## Swiftfoot Boots
{2} — Artifact — Equipment — uncommon
Equipped creature has hexproof and haste. (It can't be the target of spells or abilities your opponents control. It can attack and {T} no matter when it came under your control.)
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Flourishing Grapple
{G} — Instant — uncommon
Target creature or planeswalker an opponent controls that's red or white loses all abilities until end of turn. Target creature you control deals damage equal to its power to that permanent.

## Krovikan Mist
{1}{U} — Creature — Illusion — */* — common
Flying
Krovikan Mist's power and toughness are each equal to the number of Illusions on the battlefield.

## Lumbering Worldwagon
{2}{G} — Artifact — Vehicle — */4 — rare
This Vehicle's power is equal to the number of lands you control.
Whenever this Vehicle enters or attacks, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
Crew 4

## Lithoform Engine
{4} — Legendary Artifact — mythic
{2}, {T}: Copy target activated or triggered ability you control. You may choose new targets for the copy.
{3}, {T}: Copy target instant or sorcery spell you control. You may choose new targets for the copy.
{4}, {T}: Copy target permanent spell you control. (The copy becomes a token.)

## Psychic Barrier
{U}{U} — Instant — common
Counter target creature spell. Its controller loses 1 life.

## Glory-Bound Initiate
{1}{W} — Creature — Human Warrior — 3/1 — rare
You may exert this creature as it attacks. When you do, it gets +1/+3 and gains lifelink until end of turn. (An exerted creature won't untap during your next untap step.)

## Invigorating Boon
{1}{G} — Enchantment — uncommon
Whenever a player cycles a card, you may put a +1/+1 counter on target creature.

## Axebane Guardian
{2}{G} — Creature — Human Druid — 0/3 — common
Defender
{T}: Add X mana in any combination of colors, where X is the number of creatures you control with defender.

## Dream Pillager
{5}{R}{R} — Creature — Dragon — 4/4 — rare
Flying
Whenever this creature deals combat damage to a player, exile that many cards from the top of your library. Until end of turn, you may cast spells from among those exiled cards.

## The Fugitive Doctor
{3}{R}{G} — Legendary Creature — Time Lord Doctor — 4/4 — rare
When The Fugitive Doctor enters, investigate.
Whenever The Fugitive Doctor attacks, you may sacrifice a Clue. When you do, target instant or sorcery card in your graveyard gains flashback {2}{R}{G} until end of turn. (You may cast that card from your graveyard for its flashback cost. Then exile it.)

## Ever-Watching Threshold
{2}{U} — Enchantment — rare
Whenever an opponent attacks, if they attacked you and/or a planeswalker you control, draw a card.

## Backfire
{U} — Enchantment — Aura — uncommon
Enchant creature
Whenever enchanted creature deals damage to you, this Aura deals that much damage to that creature's controller.

## Tamiyo, Inquisitive Student // Tamiyo, Seasoned Scholar
{U} — Legendary Creature — Moonfolk Wizard // Legendary Planeswalker — Tamiyo — 0/3 — mythic
Flying
Whenever Tamiyo attacks, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
When you draw your third card in a turn, exile Tamiyo, then return her to the battlefield transformed under her owner's control. // +2: Until your next turn, whenever a creature attacks you or a planeswalker you control, it gets -1/-0 until end of turn.
−3: Return target instant or sorcery card from your graveyard to your hand. If it's a green card, add one mana of any color.
−7: Draw cards equal to half the number of cards in your library, rounded up. You get an emblem with "You have no maximum hand size."

## West Coast Expansion
{X}{U}{U} — Sorcery — rare
Draw X cards. If X is 5 or more, you may cast a Hero spell from your hand without paying its mana cost.

## Renounce the Guilds
{1}{W} — Instant — rare
Each player sacrifices a multicolored permanent of their choice.

## Magmaw
{3}{R}{R} — Creature — Elemental — 4/4 — uncommon
{1}, Sacrifice a nonland permanent: This creature deals 1 damage to any target.

## Isshin, Two Heavens as One
{R}{W}{B} — Legendary Creature — Human Samurai — 3/4 — rare
If a creature attacking causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.

## Sawtooth Loon
{2}{W}{U} — Creature — Bird — 2/2 — uncommon
Flying
When this creature enters, return a white or blue creature you control to its owner's hand.
When this creature enters, draw two cards, then put two cards from your hand on the bottom of your library.

## Gandalf, Party Guest
{1}{U}{R}{W} — Legendary Creature — Avatar Wizard — 3/4 — rare
At the beginning of combat on your turn, you may cast an instant or sorcery spell with mana value X or less from your hand without paying its mana cost, where X is twice the number of legendary Wizards you control.

## Akki Raider
{1}{R} — Creature — Goblin Warrior — 2/1 — uncommon
Whenever a land is put into a graveyard from the battlefield, this creature gets +1/+0 until end of turn.

## Will of the Naga
{4}{U}{U} — Instant — common
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)
Tap up to two target creatures. Those creatures don't untap during their controller's next untap step.

## Reinterpret
{2}{U}{R} — Instant — rare
Counter target spell. You may cast a spell with equal or lesser mana value from your hand without paying its mana cost.

## Gilt-Leaf Ambush
{2}{G} — Kindred Instant — Elf — common
Create two 1/1 green Elf Warrior creature tokens. Clash with an opponent. If you win, those creatures gain deathtouch until end of turn. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value. Any amount of damage a creature with deathtouch deals to a creature is enough to destroy it.)

## Unflinching Hortimancer
{1}{W} — Creature — Human Cleric — 2/1 — common
Ward {1} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.)
Whenever you gain life, put a +1/+1 counter on this creature.

## Benalish Missionary
{W} — Creature — Human Cleric — 1/1 — common
{1}{W}, {T}: Prevent all combat damage that would be dealt by target blocked creature this turn.

## Skyship Plunderer
{1}{U} — Creature — Human Pirate — 2/1 — uncommon
Flying
Whenever this creature deals combat damage to a player, for each kind of counter on target permanent or player, give that permanent or player another counter of that kind.

## Tormented Hero
{B} — Creature — Human Warrior — 2/1 — uncommon
This creature enters tapped.
Heroic — Whenever you cast a spell that targets this creature, each opponent loses 1 life. You gain life equal to the life lost this way.

## Waltz of Rage
{3}{R}{R} — Sorcery — rare
Target creature you control deals damage equal to its power to each other creature. Until end of turn, whenever a creature you control dies, exile the top card of your library. You may play it until the end of your next turn.

## Jund 'Em Out
{B}{R}{G} — Sorcery — rare
Retrace (Sorry, no room for reminder text.)
Choose one at random. Create a copy of the chosen card. You may cast the copy without paying its mana cost.
• Abrupt Decay
• Blightning
• Bloodbraid Elf
• Lightning Bolt
• Liliana of the Veil
• Tarmogoyf

## Jaya's Firenado
{4}{R} — Sorcery — common
Jaya's Firenado deals 5 damage to target creature or planeswalker. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Shivan Meteor
{3}{R}{R} — Sorcery — uncommon
Shivan Meteor deals 13 damage to target creature.
Suspend 2—{1}{R}{R} (Rather than cast this card from your hand, you may pay {1}{R}{R} and exile it with two time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost.)

## Trusted Advisor
{U} — Creature — Human Advisor — 1/2 — uncommon
Your maximum hand size is increased by two.
At the beginning of your upkeep, return a blue creature you control to its owner's hand.

## Fire Servant
{3}{R}{R} — Creature — Elemental — 4/3 — uncommon
If a red instant or sorcery spell you control would deal damage, it deals double that damage instead.

## Kavu Climber
{3}{G}{G} — Creature — Kavu — 3/3 — common
When this creature enters, draw a card.

## Evershrike's Gift
{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +1/+0 and has flying.
{1}{W}, Blight 2: Return this card from your graveyard to your hand. Activate only as a sorcery. (To blight 2, put two -1/-1 counters on a creature you control.)

## Moonshadow
{B} — Creature — Elemental — 7/7 — mythic
Menace
This creature enters with six -1/-1 counters on it.
Whenever one or more permanent cards are put into your graveyard from anywhere while this creature has a -1/-1 counter on it, remove a -1/-1 counter from this creature.

## Keeper of Progenitus
{3}{G} — Creature — Elf Druid — 1/3 — rare
Whenever a player taps a Mountain, Forest, or Plains for mana, that player adds one mana of any type that land produced.

## Endrek Sahr, Master Breeder
{4}{B} — Legendary Creature — Human Wizard — 2/2 — rare
Whenever you cast a creature spell, create X 1/1 black Thrull creature tokens, where X is that spell's mana value.
When you control seven or more Thrulls, sacrifice Endrek Sahr.

## Ayesha Tanaka, Armorer
{3}{W}{U} — Legendary Creature — Human Artificer — 2/4 — rare
Whenever Ayesha Tanaka attacks, look at the top four cards of your library. You may put any number of artifact cards with mana value less than or equal to Ayesha Tanaka's power from among them onto the battlefield tapped. Put the rest on the bottom of your library in a random order.
Ayesha Tanaka can't be blocked as long as defending player controls three or more artifacts.

## Overgrown Armasaur
{3}{G}{G} — Creature — Dinosaur — 4/4 — common
Enrage — Whenever this creature is dealt damage, create a 1/1 green Saproling creature token.

## Carbonize
{2}{R} — Instant — common
Carbonize deals 3 damage to any target. If it's a creature, it can't be regenerated this turn, and if it would die this turn, exile it instead.

## Induce Paranoia
{2}{U}{U} — Instant — common
Counter target spell. If {B} was spent to cast this spell, that spell's controller mills X cards, where X is the spell's mana value.

## Curious Inquiry
{U} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +1/+1 and has "Whenever this creature deals combat damage to a player, investigate." (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Root Maze
{G} — Enchantment — rare
Artifacts and lands enter tapped.

## Pounce
{1}{G} — Instant — common
Target creature you control fights target creature you don't control. (Each deals damage equal to its power to the other.)

## Noctis, Prince of Lucis
{1}{W}{U}{B} — Legendary Creature — Human Noble — 4/3 — rare
Lifelink
You may cast artifact spells from your graveyard by paying 3 life in addition to paying their other costs. If you cast a spell this way, that artifact enters with a finality counter on it.

## Lucky Offering
{W} — Sorcery — common
Destroy target artifact with mana value 3 or less. You gain 3 life.

## Final-Sting Faerie
{3}{B} — Creature — Faerie Assassin — 2/2 — common
Flying
When this creature enters, destroy target creature that was dealt damage this turn.

## Finale of Promise
{X}{R}{R} — Sorcery — mythic
You may cast up to one target instant card and/or up to one target sorcery card from your graveyard each with mana value X or less without paying their mana costs. If a spell cast this way would be put into your graveyard, exile it instead. If X is 10 or more, copy each of those spells twice. You may choose new targets for the copies.

## Baleful Beholder
{4}{B}{B} — Creature — Beholder — 6/5 — common
When this creature enters, choose one —
• Antimagic Cone — Each opponent sacrifices an enchantment of their choice.
• Fear Ray — Creatures you control gain menace until end of turn. (A creature with menace can't be blocked except by two or more creatures.)

## Silverquill Pledgemage
{1}{W/B}{W/B} — Creature — Vampire Cleric — 3/1 — common
Magecraft — Whenever you cast or copy an instant or sorcery spell, this creature gains your choice of flying or lifelink until end of turn.

## Charforger
{1}{B}{R} — Creature — Phyrexian Beast — 2/3 — uncommon
When this creature enters, create a 1/1 red Phyrexian Goblin creature token.
Whenever another creature or artifact you control is put into a graveyard from the battlefield, put an oil counter on this creature.
Remove three oil counters from this creature: Exile the top card of your library. You may play that card this turn.

## Ayara, First of Locthwain
{B}{B}{B} — Legendary Creature — Elf Noble — 2/3 — rare
Whenever Ayara or another black creature you control enters, each opponent loses 1 life and you gain 1 life.
{T}, Sacrifice another black creature: Draw a card.

## Bloodline Bidding
{6}{B}{B} — Sorcery — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Choose a creature type. Return all creature cards of the chosen type from your graveyard to the battlefield.

## Kellan, the Kid
{G}{W}{U} — Legendary Creature — Human Faerie Rogue — 3/3 — mythic
Flying, lifelink
Whenever you cast a spell from anywhere other than your hand, you may cast a permanent spell with equal or lesser mana value from your hand without paying its mana cost. If you don't, you may put a land card from your hand onto the battlefield.

## Grim Discovery
{1}{B} — Sorcery — common
Choose one or both —
• Return target creature card from your graveyard to your hand.
• Return target land card from your graveyard to your hand.

## Sarulf, Realm Eater
{1}{B}{G} — Legendary Creature — Wolf — 3/3 — rare
Whenever a permanent an opponent controls is put into a graveyard from the battlefield, put a +1/+1 counter on Sarulf.
At the beginning of your upkeep, if Sarulf has one or more +1/+1 counters on it, you may remove all of them. If you do, exile each other nonland permanent with mana value less than or equal to the number of counters removed this way.

## Fortified Area
{1}{W}{W} — Enchantment — common
Wall creatures you control get +1/+0 and have banding. (Any creatures with banding, and up to one without, can attack in a band. Bands are blocked as a group. If any creatures with banding you control are blocking or being blocked by a creature, you divide that creature's combat damage, not its controller, among any of the creatures it's being blocked by or is blocking.)

## Whirlermaker
{3} — Artifact — uncommon
{4}, {T}: Create a 1/1 colorless Thopter artifact creature token with flying.

## Terraformer
{2}{U} — Creature — Human Wizard — 2/2 — common
{1}: Choose a basic land type. Each land you control becomes that type until end of turn.

## Nico Minoru, Runaway
{3}{R} — Legendary Creature — Human Warlock Hero — 2/4 — mythic
Whenever you cast a spell from anywhere other than your hand, Nico Minoru deals 2 damage to each opponent.
{2}{R}, {T}, Discard a card: Exile cards from the top of your library until you exile a nonland card. You may cast that card without paying its mana cost.

## Undercity Troll
{1}{G} — Creature — Troll — 2/2 — uncommon
Renown 1 (When this creature deals combat damage to a player, if it isn't renowned, put a +1/+1 counter on it and it becomes renowned.)
{2}{G}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Venom Blast
{2}{G}{G} — Sorcery — rare
Put two +1/+1 counters on target creature you control. It deals damage equal to its power to up to one other target creature.

## Elder Druid
{3}{G} — Creature — Elf Cleric Druid — 2/2 — rare
{3}{G}, {T}: You may tap or untap target artifact, creature, or land.

## Mabel, Valley Hero
{1}{R}{W} — Legendary Creature — Mouse Soldier — 1/2 — uncommon
Whenever Mabel or another creature you control enters, put a +1/+1 counter on target creature that entered this turn.

## Revenge of the Rats
{2}{B}{B} — Sorcery — uncommon
Create a tapped 1/1 black Rat creature token for each creature card in your graveyard.
Flashback {2}{B}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Silent Sentinel
{5}{W}{W} — Creature — Archon — 4/6 — rare
Flying
Whenever this creature attacks, you may return target enchantment card from your graveyard to the battlefield.

## Graceful Adept
{2}{U} — Creature — Human Wizard — 1/3 — uncommon
You have no maximum hand size.

## Mercenary Informer
{2}{W} — Creature — Human Rebel Mercenary — 2/1 — rare
This creature can't be the target of black spells or abilities from black sources.
{2}{W}: Put target nontoken Mercenary on the bottom of its owner's library.

## Furious Bellow
{1}{R} — Instant — common
Target creature gets +3/+0 and gains first strike until end of turn. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Ardent Electromancer
{2}{R} — Creature — Human Wizard — 3/2 — common
When this creature enters, add {R} for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

## Sturdy Hatchling
{3}{G/U} — Creature — Elemental — 6/6 — uncommon
This creature enters with four -1/-1 counters on it.
{G/U}: This creature gains shroud until end of turn. (It can't be the target of spells or abilities.)
Whenever you cast a green spell, remove a -1/-1 counter from this creature.
Whenever you cast a blue spell, remove a -1/-1 counter from this creature.

## Thrive
{X}{G} — Sorcery — common
Put a +1/+1 counter on each of X target creatures.

## Ib Halfheart, Goblin Tactician
{3}{R} — Legendary Creature — Goblin Advisor — 3/2 — rare
Whenever another Goblin you control becomes blocked, sacrifice it. If you do, it deals 4 damage to each creature blocking it.
Sacrifice two Mountains: Create two 1/1 red Goblin creature tokens.

## Hostile Negotiations
{3}{B} — Instant — rare
Exile the top three cards of your library in a face-down pile, then exile the top three cards of your library in another face-down pile. Look at the cards in each pile, then turn a pile of your choice face up. An opponent chooses one of those piles. Put that pile into your hand and the other into your graveyard. You lose 3 life.

## White Tiger, Ava Ayala
{1}{G} — Legendary Creature — Human Hero — 2/2 — uncommon
Power-up — {5}{G}: Put a +1/+1 counter on White Tiger and create The Tiger God, a legendary 4/4 green Cat God creature token with "The Tiger God can't be blocked by more than one creature." (Activate each power-up ability only once. Reduce the cost by her mana cost if she entered this turn.)

## Water Whip
{U}{U} — Sorcery — Lesson — rare
As an additional cost to cast this spell, waterbend {5}. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)
Return up to two target creatures to their owners' hands. Draw two cards.

## Last-Ditch Effort
{R} — Instant — uncommon
Sacrifice any number of creatures. Last-Ditch Effort deals that much damage to any target.

## Suspicious Bookcase
{2} — Artifact Creature — Wall — 0/4 — uncommon
Defender
{3}, {T}: Target creature can't be blocked this turn.

## Baboon Spirit
{2}{U} — Creature — Monkey Spirit — 2/4 — rare
Whenever another nontoken Spirit you control enters, create a 1/1 colorless Spirit creature token with "This token can't block or be blocked by non-Spirit creatures."
{3}{U}: Exile another target creature you control. Return it to the battlefield under its owner's control at the beginning of the next end step.

## Disturbing Plot
{1}{B} — Sorcery — common
Return target creature card from a graveyard to its owner's hand.
Conspire (As you cast this spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose a new target for the copy.)

## Celestial Dawn
{1}{W}{W} — Enchantment — special
Lands you control are Plains.
Nonland permanents you control are white. The same is true for spells you control and nonland cards you own that aren't on the battlefield.
You may spend white mana as though it were mana of any color. You may spend other mana only as though it were colorless mana.

## Intrepid Rabbit
{2}{W} — Creature — Rabbit Soldier — 3/2 — common
Offspring {1} (You may pay an additional {1} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
When this creature enters, target creature you control gets +1/+1 until end of turn.

## Feed the Cauldron
{2}{B} — Instant — common
Destroy target creature with mana value 3 or less. If it's your turn, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Krenko's Buzzcrusher
{2}{R}{R} — Artifact Creature — Insect Thopter — 4/4 — rare
Flying, trample
When this creature enters, for each player, destroy up to one nonbasic land that player controls. For each land destroyed this way, its controller may search their library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Sigarda, Font of Blessings
{2}{G}{W} — Legendary Creature — Angel — 4/4 — rare
Flying
Other permanents you control have hexproof.
You may look at the top card of your library any time.
You may cast Angel spells and Human spells from the top of your library.

## Ezuri, Stalker of Spheres
{2}{G}{U} — Legendary Creature — Phyrexian Elf Warrior — 3/3 — rare
When Ezuri enters, you may pay {3}. If you do, proliferate twice.
Whenever you proliferate, draw a card.

## Dalek Drone
{3}{B}{B} — Artifact Creature — Dalek — 3/3 — rare
Flying, menace
Exterminate! — When this creature enters, destroy target creature an opponent controls. That player loses 3 life.

## Academy Wall
{2}{U} — Creature — Wall — 0/5 — common
Defender
Whenever you cast an instant or sorcery spell, you may draw a card. If you do, discard a card. This ability triggers only once each turn.

## Ancestral Memories
{2}{U}{U}{U} — Sorcery — rare
Look at the top seven cards of your library. Put two of them into your hand and the rest into your graveyard.

## Ray of Command
{3}{U} — Instant — common
Untap target creature an opponent controls and gain control of it until end of turn. That creature gains haste until end of turn. When you lose control of the creature, tap it.

## Honest Rutstein
{1}{B}{G} — Legendary Creature — Human Warlock — 3/2 — uncommon
When Honest Rutstein enters, return target creature card from your graveyard to your hand.
Creature spells you cast cost {1} less to cast.

## Talisman of Resilience
{2} — Artifact — uncommon
{T}: Add {C}.
{T}: Add {B} or {G}. This artifact deals 1 damage to you.

## Charging Tuskodon
{3}{R}{R} — Creature — Dinosaur — 4/4 — uncommon
Trample
If this creature would deal combat damage to a player, it deals double that damage to that player instead.
