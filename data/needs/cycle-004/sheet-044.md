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

## Indomitable Creativity
{X}{R}{R}{R} — Sorcery — mythic
Destroy X target artifacts and/or creatures. For each permanent destroyed this way, its controller reveals cards from the top of their library until an artifact or creature card is revealed and exiles that card. Those players put the exiled cards onto the battlefield, then shuffle.

## Spirit of Resilience
{2}{R} — Creature — Spirit Warrior — 2/2 — rare
Whenever one or more cards leave your graveyard, put a +1/+1 counter on this creature, then you may have this creature become a copy of an artifact or creature card from among those cards until end of turn.

## Enfeeblement
{B}{B} — Enchantment — Aura — common
Enchant creature (Target a creature as you cast this. This card enters attached to that creature.)
Enchanted creature gets -2/-2.

## Nylea's Disciple
{2}{G}{G} — Creature — Centaur Archer — 3/3 — common
When this creature enters, you gain life equal to your devotion to green. (Each {G} in the mana costs of permanents you control counts toward your devotion to green.)

## Empty the Laboratory
{X}{U}{U} — Sorcery — rare
Sacrifice X Zombies, then reveal cards from the top of your library until you reveal a number of Zombie creature cards equal to the number of Zombies sacrificed this way. Put those cards onto the battlefield and the rest on the bottom of your library in a random order.

## Huatli, Radiant Champion
{2}{G}{W} — Legendary Planeswalker — Huatli — mythic
+1: Put a loyalty counter on Huatli for each creature you control.
−1: Target creature gets +X/+X until end of turn, where X is the number of creatures you control.
−8: You get an emblem with "Whenever a creature you control enters, you may draw a card."

## Order of the Stars
{W} — Creature — Human Cleric — 0/1 — uncommon
Defender (This creature can't attack.)
As this creature enters, choose a color.
This creature has protection from the chosen color.

## Sejiri Merfolk
{1}{U} — Creature — Merfolk Soldier — 2/1 — uncommon
As long as you control a Plains, this creature has first strike and lifelink. (Damage dealt by a creature with lifelink also causes its controller to gain that much life.)

## Doom Cannon
{6} — Artifact — rare
As this artifact enters, choose a creature type.
{3}, {T}, Sacrifice a creature of the chosen type: This artifact deals 3 damage to any target.

## Palladia-Mors, the Ruiner
{3}{R}{G}{W} — Legendary Creature — Elder Dragon — 6/6 — mythic
Flying, vigilance, trample
Palladia-Mors has hexproof as long as it hasn't dealt damage yet.

## Shrouded Lore
{B} — Sorcery — uncommon
Target opponent chooses a card in your graveyard. You may pay {B}. If you do, repeat this process except that opponent can't choose a card already chosen for Shrouded Lore. Then put the last chosen card into your hand.

## Olog-hai Crusher
{3}{R} — Creature — Troll Soldier — 4/4 — common
Trample
This creature can't block unless you control a Goblin or Orc.

## Crash of Rhino Beetles
{4}{G} — Creature — Insect — 5/5 — common
Trample
This creature gets +10/+10 as long as you control ten or more lands.

## Lupine Prototype
{2} — Artifact Creature — Wolf Construct — 5/5 — uncommon
This creature can't attack or block unless a player has no cards in hand.

## Profane Command
{X}{B}{B} — Sorcery — rare
Choose two —
• Target player loses X life.
• Return target creature card with mana value X or less from your graveyard to the battlefield.
• Target creature gets -X/-X until end of turn.
• Up to X target creatures gain fear until end of turn. (They can't be blocked except by artifact creatures and/or black creatures.)

## Once Upon a Time
{1}{G} — Instant — rare
If this spell is the first spell you've cast this game, you may cast it without paying its mana cost.
Look at the top five cards of your library. You may reveal a creature or land card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Unliving Legionnaire
{3}{B} — Creature — Vampire Villain — 3/2 — common
Flying
Power-up — {5}{B}{B}: Return up to one target creature card from your graveyard to your hand. Put two +1/+1 counters on this creature. (Activate each power-up ability only once. Reduce the cost by its mana cost if it entered this turn.)

## Perception Bobblehead
{3} — Artifact — Bobblehead — uncommon
{T}: Add one mana of any color.
{3}, {T}: Look at the top X cards of your library, where X is the number of Bobbleheads you control. You may cast a spell with mana value 3 or less from among them without paying its mana cost. Put the rest on the bottom of your library in a random order.

## Anzrag, the Quake-Mole
{2}{R}{G} — Legendary Creature — Mole God — 8/4 — mythic
Whenever Anzrag becomes blocked, untap each creature you control. After this phase, there is an additional combat phase.
{3}{R}{R}{G}{G}: Anzrag must be blocked each combat this turn if able.

## Nullmage Shepherd
{3}{G} — Creature — Elf Shaman — 2/4 — uncommon
Tap four untapped creatures you control: Destroy target artifact or enchantment.

## Perennial Behemoth
{5} — Artifact Creature — Beast — 2/7 — rare
You may play lands from your graveyard.
Unearth {G}{G} ({G}{G}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Research // Development
{G}{U} // {3}{U}{R} — Instant // Instant — rare
Shuffle up to four cards you own from outside the game into your library. // Create a 3/1 red Elemental creature token unless any opponent has you draw a card. Repeat this process two more times.

## Calming Licid
{2}{W} — Creature — Licid — 2/2 — uncommon
{W}, {T}: This creature loses this ability and becomes an Aura enchantment with enchant creature. Attach it to target creature. You may pay {W} to end this effect.
Enchanted creature can't attack.

## Dark Suspicions
{2}{B}{B} — Enchantment — rare
At the beginning of each opponent's upkeep, that player loses X life, where X is the number of cards in that player's hand minus the number of cards in your hand.

## Dormant Gomazoa
{1}{U}{U} — Creature — Jellyfish — 5/5 — rare
Flying
This creature enters tapped.
This creature doesn't untap during your untap step.
Whenever you become the target of a spell, you may untap this creature.

## Curie, Emergent Intelligence
{1}{U} — Legendary Artifact Creature — Robot — 1/3 — rare
Whenever Curie deals combat damage to a player, draw cards equal to its base power.
{1}{U}, Exile another nontoken artifact creature you control: Curie becomes a copy of the exiled creature, except it has "Whenever this creature deals combat damage to a player, draw cards equal to its base power."

## Thought-Stalker Warlock
{2}{B} — Creature — Lizard Warlock — 2/2 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
When this creature enters, choose target opponent. If they lost life this turn, they reveal their hand, you choose a nonland card from it, and they discard that card. Otherwise, they discard a card.

## Jace's Phantasm
{U} — Creature — Illusion — 1/1 — common
Flying
This creature gets +4/+4 as long as an opponent has ten or more cards in their graveyard.

## Lantern of Insight
{1} — Artifact — uncommon
Players play with the top card of their libraries revealed.
{T}, Sacrifice this artifact: Target player shuffles.

## Aspect of Gorgon
{2}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+3 and has deathtouch. (Any amount of damage it deals to a creature is enough to destroy it.)

## Ulvenwald Mystics // Ulvenwald Primordials
{2}{G}{G} — Creature — Human Shaman Werewolf // Creature — Werewolf — 3/3 — uncommon
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // {G}: Regenerate this creature.
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Fanatical Firebrand
{R} — Creature — Goblin Pirate — 1/1 — common
Haste (This creature can attack and {T} as soon as it comes under your control.)
{T}, Sacrifice this creature: It deals 1 damage to any target.

## Gideon's Resolve
{4}{W} — Enchantment — rare
When this enchantment enters, you may search your library and/or graveyard for a card named Gideon, Martial Paragon, reveal it, and put it into your hand. If you search your library this way, shuffle.
Creatures you control get +1/+1.

## Stampeding Horncrest
{4}{R} — Creature — Dinosaur — 4/4 — common
This creature has haste as long as you control another Dinosaur.

## Slimefoot, the Stowaway
{1}{B}{G} — Legendary Creature — Fungus — 2/3 — uncommon
Whenever a Saproling you control dies, Slimefoot deals 1 damage to each opponent and you gain 1 life.
{4}: Create a 1/1 green Saproling creature token.

## Atmospheric Greenhouse
{4}{G} — Artifact — Spacecraft — 5/4 — uncommon
When this Spacecraft enters, put a +1/+1 counter on each creature you control.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 8+.)
8+ | Flying, trample

## Plague of Vermin
{6}{B} — Sorcery — rare
Starting with you, each player may pay any amount of life. Repeat this process until no one pays life. Each player creates a 1/1 black Rat creature token for each 1 life they paid this way.

## Saproling Symbiosis
{3}{G} — Sorcery — rare
You may cast this spell as though it had flash if you pay {2} more to cast it. (You may cast it any time you could cast an instant.)
Create a 1/1 green Saproling creature token for each creature you control.

## Noxious Dragon
{4}{B}{B} — Creature — Dragon — 4/4 — uncommon
Flying
When this creature dies, you may destroy target creature with mana value 3 or less.

## Mutant Town Musicians
{2}{R} — Creature — Mutant Bard Performer — 2/4 — common
Trample
Alliance — Whenever another creature you control enters, this creature gets +1/+0 until end of turn.

## Quarum Trench Gnomes
{3}{R} — Creature — Gnome — 1/1 — rare
{T}: If target Plains is tapped for mana, it produces colorless mana instead of white mana. (This effect lasts indefinitely.)

## Illvoi Galeblade
{U} — Creature — Jellyfish Warrior — 1/1 — common
Flash
Flying
{2}, Sacrifice this creature: Draw a card.

## Quarrel's End
{2}{R} — Sorcery — common
As an additional cost to cast this spell, discard a card.
Draw two cards and create a 1/1 white Human Soldier creature token.

## Joint Assault
{G} — Instant — common
Target creature gets +2/+2 until end of turn. If it's paired with a creature, that creature also gets +2/+2 until end of turn.

## Skullsnatcher
{1}{B} — Creature — Rat Ninja — 2/1 — common
Ninjutsu {B} ({B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever this creature deals combat damage to a player, exile up to two target cards from that player's graveyard.

## Wesley Crusher, Starfleet Cadet
{2}{U}{U} — Legendary Creature — Human Officer — 2/2 — rare
Flash
When Wesley Crusher enters, choose two —
• Counter target noncreature spell unless its controller pays {2}.
• Return target creature with mana value 2 or less to its owner's hand.
• Target creature can't be blocked this turn.
• Target player draws two cards, then discards two cards.

## Glacial Plating
{2}{W}{W} — Snow Enchantment — Aura — uncommon
Enchant creature
Cumulative upkeep {S} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it. {S} can be paid with one mana from a snow source.)
Enchanted creature gets +3/+3 for each age counter on this Aura.

## Spire Owl
{1}{U} — Creature — Bird — 1/1 — common
Flying
When this creature enters, look at the top four cards of your library, then put them back in any order.

## Thorin, King of Durin's Folk
{3}{R}{W} — Legendary Creature — Dwarf Noble — 4/4 — rare
Whenever Thorin or another Dwarf you control enters, create a Treasure token.
Other Dwarves you control get +1/+0 for each artifact token you control.

## Dryad Militant
{G/W} — Creature — Dryad Soldier — 2/1 — uncommon
({G/W} can be paid with either {G} or {W}.)
If an instant or sorcery card would be put into a graveyard from anywhere, exile it instead.

## Zealous Persecution
{W}{B} — Instant — uncommon
Until end of turn, creatures you control get +1/+1 and creatures your opponents control get -1/-1.

## Warmth
{1}{W} — Enchantment — uncommon
Whenever an opponent casts a red spell, you gain 2 life.

## Lobelia, Defender of Bag End
{2}{B} — Legendary Creature — Halfling Citizen — 2/2 — rare
When Lobelia enters, look at the top card of each opponent's library and exile those cards face down.
{T}, Sacrifice an artifact: Choose one —
• Until end of turn, you may play a card exiled with Lobelia without paying its mana cost.
• Each opponent loses 2 life and you gain 2 life.

## Frenzied Arynx
{2}{R}{G} — Creature — Cat Beast — 3/3 — common
Riot (This creature enters with your choice of a +1/+1 counter or haste.)
Trample
{4}{R}{G}: This creature gets +3/+0 until end of turn.

## Join the Dance
{G}{W} — Sorcery — uncommon
Create two 1/1 white Human creature tokens.
Flashback {3}{G}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Embrace the Paradox
{3}{G}{U} — Instant — common
Draw three cards. You may put a land card from your hand onto the battlefield tapped.

## Volcanic Fallout
{1}{R}{R} — Instant — uncommon
This spell can't be countered.
Volcanic Fallout deals 2 damage to each creature and each player.

## Interplanar Beacon
(no cost) — Land — uncommon
Whenever you cast a planeswalker spell, you gain 1 life.
{T}: Add {C}.
{1}, {T}: Add two mana of different colors. Spend this mana only to cast planeswalker spells.

## It'll Quench Ya!
{1}{U} — Instant — Lesson — common
Counter target spell unless its controller pays {2}.

## Mire Triton
{1}{B} — Creature — Zombie Merfolk — 2/1 — common
Deathtouch
When this creature enters, mill two cards and you gain 2 life. (To mill two cards, put the top two cards of your library into your graveyard.)

## Farseek
{1}{G} — Sorcery — common
Search your library for a Plains, Island, Swamp, or Mountain card, put it onto the battlefield tapped, then shuffle.

## Baloth Gorger
{2}{G}{G} — Creature — Beast — 4/4 — common
Kicker {4} (You may pay an additional {4} as you cast this spell.)
If this creature was kicked, it enters with three +1/+1 counters on it.

## Clutch of Currents
{U} — Sorcery — common
Return target creature to its owner's hand.
Awaken 3—{4}{U} (If you cast this spell for {4}{U}, also put three +1/+1 counters on target land you control and it becomes a 0/0 Elemental creature with haste. It's still a land.)

## Wilt
{1}{G} — Instant — common
Destroy target artifact or enchantment.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Kithkin Mourncaller
{2}{G} — Creature — Kithkin Scout — 2/2 — uncommon
Whenever an attacking Kithkin or Elf is put into your graveyard from the battlefield, you may draw a card.

## Rise to Glory
{3}{W}{B} — Sorcery — uncommon
Choose one or both —
• Return target creature card from your graveyard to the battlefield.
• Return target Aura card from your graveyard to the battlefield.

## Shaleskin Plower
{3}{R} — Creature — Beast — 3/2 — common
Morph {4}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, destroy target land.

## Zhalfirin Shapecraft
{1}{U} — Instant — common
Target creature has base power and toughness 4/3 until end of turn.
Draw a card.

## Incite Hysteria
{2}{R} — Sorcery — common
Radiance — Until end of turn, target creature and each other creature that shares a color with it gain "This creature can't block."

## No Admittance
{1}{R} — Sorcery — common
No Admittance deals 3 damage to any target.
Empower Jace 1. (Put a loyalty counter on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

## Risen Reef
{1}{G}{U} — Creature — Elemental — 1/1 — uncommon
Whenever this creature or another Elemental you control enters, look at the top card of your library. If it's a land card, you may put it onto the battlefield tapped. If you don't put the card onto the battlefield, put it into your hand.

## Map the Wastes
{2}{G} — Sorcery — common
Search your library for a basic land card, put it onto the battlefield tapped, then shuffle. Bolster 1. (Choose a creature with the least toughness among creatures you control and put a +1/+1 counter on it.)

## Mindslaver
{6} — Legendary Artifact — mythic
{4}, {T}, Sacrifice Mindslaver: You control target player during that player's next turn. (You see all cards that player could see and make all decisions for them.)

## Screams of the Damned
{3}{B}{B} — Enchantment — uncommon
{1}{B}, Exile a card from your graveyard: This enchantment deals 1 damage to each creature and each player.

## Dawntreader Elk
{1}{G} — Creature — Elk — 2/2 — common
{G}, Sacrifice this creature: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Seek the Horizon
{3}{G} — Sorcery — uncommon
Search your library for up to three basic land cards, reveal them, put them into your hand, then shuffle.

## Frenzied Devils
{4}{R} — Creature — Devil — 3/3 — uncommon
Haste
Whenever you cast a noncreature spell, this creature gets +2/+2 until end of turn.

## Carrier Pigeons
{3}{W} — Creature — Bird — 1/1 — common
Flying
When this creature enters, draw a card at the beginning of the next turn's upkeep.

## Pariah
{2}{W} — Enchantment — Aura — rare
Enchant creature
All damage that would be dealt to you is dealt to enchanted creature instead.

## Loot, the Nexus
{2}{G} — Legendary Creature — Beast Noble — 2/1 — uncommon
{T}: Choose a color. Add one mana of that color for each different power among creatures you control.

## Seer of the Last Tomorrow
{2}{U} — Creature — Snake Cleric — 1/4 — common
{U}, {T}, Discard a card: Target player mills three cards.

## Henchfiend of Ukor
{3}{R} — Creature — Ogre — 3/2 — uncommon
Haste
Echo {1}{B} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
{B/R}: This creature gets +1/+0 until end of turn.

## Juvenile Mist Dragon
{3}{U}{U} — Creature — Dragon — 4/3 — uncommon
Flying
Confounding Clouds — When this creature enters, for each opponent, tap up to one target creature that player controls. Each of those creatures doesn't untap during its controller's next untap step.

## Lys Alana Bowmaster
{2}{G} — Creature — Elf Archer — 2/2 — common
Reach
Whenever you cast an Elf spell, you may have this creature deal 2 damage to target creature with flying.

## Frostweb Spider
{2}{G} — Snow Creature — Spider — 1/3 — common
Reach (This creature can block creatures with flying.)
Whenever this creature blocks a creature with flying, put a +1/+1 counter on this creature at end of combat.

## Windshaper Planetar
{4}{W} — Creature — Angel — 4/4 — rare
Flash
Flying
When this creature enters during the declare attackers step, for each attacking creature, you may reselect which player or permanent that creature is attacking. (It can't attack its controller or their permanents.)

## Shields Up!
{1}{W} — Instant — common
Target artifact or creature you control gains hexproof and indestructible until end of turn. If it's a creature, put a +1/+1 counter on it. (It can't be the target of spells or abilities your opponents control. Damage and effects that say "destroy" don't destroy it.)

## Lazotep Plating
{1}{U} — Instant — uncommon
Amass Zombies 1. (Put a +1/+1 counter on an Army you control. It's also a Zombie. If you don't control an Army, create a 0/0 black Zombie Army creature token first.)
You and permanents you control gain hexproof until end of turn. (You and they can't be the targets of spells or abilities your opponents control.)

## Mystic Denial
{1}{U}{U} — Instant — uncommon
Counter target creature or sorcery spell.

## Sun-Blessed Guardian // Furnace-Blessed Conqueror
{1}{W} — Creature — Human Cleric // Creature — Phyrexian Cleric — 2/2 — uncommon
{5}{R/P}: Transform this creature. Activate only as a sorcery. ({R/P} can be paid with either {R} or 2 life.) // Whenever this creature attacks, create a tapped and attacking token that's a copy of it. Put a +1/+1 counter on that token for each +1/+1 counter on this creature. Sacrifice that token at the beginning of the next end step.

## Agency Outfitter
{4}{U}{U} — Creature — Sphinx Detective — 4/3 — uncommon
Flying
When this creature enters, you may search your graveyard, hand and/or library for a card named Magnifying Glass and/or a card named Thinking Cap and put them onto the battlefield. If you search your library this way, shuffle.

## Hurkyl's Final Meditation
{4}{U}{U}{U} — Instant — rare
During turns other than yours, this spell costs {3} more to cast.
Return all nonland permanents to their owners' hands. End the turn. (Exile all spells and abilities from the stack, including this card. The player whose turn it is discards down to their maximum hand size. Damage wears off, and "this turn" and "until end of turn" effects end.)

## Liliana of the Veil
{1}{B}{B} — Legendary Planeswalker — Liliana — mythic
+1: Each player discards a card.
−2: Target player sacrifices a creature.
−6: Separate all permanents target player controls into two piles. That player sacrifices all permanents in the pile of their choice.

## Ray of Enfeeblement
{B} — Instant — uncommon
Target creature gets -4/-1 until end of turn. If that creature is white, it gets -4/-4 until end of turn instead.

## Kor Line-Slinger
{1}{W} — Creature — Kor Scout — 0/1 — common
{T}: Tap target creature with power 3 or less.

## Tether Technician
{4}{R} — Creature — Minotaur Artificer — 4/5 — common
Reach
When this creature enters, you may discard a card. When you do, this creature deals 2 damage to any target.

## Asha's Favor
{2}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature has flying, first strike, and vigilance.

## Illuna, Apex of Wishes
{2}{G}{U}{R} — Legendary Creature — Beast Elemental Dinosaur — 6/6 — mythic
Mutate {3}{R/G}{U}{U} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Flying, trample
Whenever this creature mutates, exile cards from the top of your library until you exile a nonland permanent card. Put that card onto the battlefield or into your hand.

## Corrosive Ooze
{1}{G} — Creature — Ooze — 2/2 — common
Whenever this creature blocks or becomes blocked by an equipped creature, destroy all Equipment attached to that creature at end of combat.

## Nimble Mongoose
{G} — Creature — Mongoose — 1/1 — common
Shroud (This creature can't be the target of spells or abilities.)
Threshold — This creature gets +2/+2 as long as there are seven or more cards in your graveyard.

## Gemstone Mine
(no cost) — Land — rare
This land enters with three mining counters on it.
{T}, Remove a mining counter from this land: Add one mana of any color. If there are no mining counters on this land, sacrifice it.

## Void Winnower
{9} — Creature — Eldrazi — 11/9 — mythic
Your opponents can't cast spells with even mana values. (Zero is even.)
Your opponents can't block with creatures with even mana values.

## Vent Sentinel
{3}{R} — Creature — Elemental — 2/4 — common
Defender
{1}{R}, {T}: This creature deals damage to target player or planeswalker equal to the number of creatures you control with defender.

## Jolted Awake
{W} — Sorcery — common
Choose up to one target artifact or creature card in your graveyard. You get {E}{E} (two energy counters). Then you may pay an amount of {E} equal to that card's mana value. If you do, return it from your graveyard to the battlefield.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Razor Boomerang
{3} — Artifact — Equipment — uncommon
Equipped creature has "{T}, Unattach Razor Boomerang: It deals 1 damage to any target. Return Razor Boomerang to its owner's hand."
Equip {2}

## Forbidding Spirit
{1}{W}{W} — Creature — Spirit Cleric — 3/3 — uncommon
When this creature enters, until your next turn, creatures can't attack you or planeswalkers you control unless their controller pays {2} for each of those creatures.

## Thundering Rebuke
{1}{R} — Sorcery — uncommon
Thundering Rebuke deals 4 damage to target creature or planeswalker.

## Lotho, Corrupt Shirriff
{W}{B} — Legendary Creature — Halfling Rogue — 2/1 — rare
Whenever a player casts their second spell each turn, you lose 1 life and create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Evolution Vat
{3} — Artifact — rare
{3}, {T}: Tap target creature and put a +1/+1 counter on it. Until end of turn, that creature gains "{2}{G}{U}: Double the number of +1/+1 counters on this creature."

## Onyx Talisman
{2} — Artifact — uncommon
Whenever a player casts a black spell, you may pay {3}. If you do, untap target permanent.

## Curator's Ward
{2}{U} — Enchantment — Aura — uncommon
Enchant permanent
Enchanted permanent has hexproof.
When enchanted permanent leaves the battlefield, if it was historic, draw two cards. (Artifacts, legendaries, and Sagas are historic.)

## Runadi, Behemoth Caller
{2}{G} — Legendary Creature — Cat Shaman — 1/3 — rare
Whenever you cast a creature spell with mana value 5 or greater, that creature enters with X additional +1/+1 counters on it, where X is its mana value minus 4.
Creatures you control with three or more +1/+1 counters on them have haste.
{T}: Add {G}.

## Zimone, All-Questioning
{1}{G}{U} — Legendary Creature — Human Wizard — 1/1 — rare
At the beginning of your end step, if a land entered the battlefield under your control this turn and you control a prime number of lands, create Primo, the Indivisible, a legendary 0/0 green and blue Fractal creature token, then put that many +1/+1 counters on it. (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, and 31 are prime numbers.)

## Gird for Battle
{W} — Sorcery — uncommon
Put a +1/+1 counter on each of up to two target creatures.

## Norin the Wary
{R} — Legendary Creature — Human Warrior — 2/1 — rare
When a player casts a spell or a creature attacks, exile Norin. Return it to the battlefield under its owner's control at the beginning of the next end step.

## Summoning Station
{7} — Artifact — rare
{T}: Create a 2/2 colorless Pincher creature token.
Whenever an artifact is put into a graveyard from the battlefield, you may untap this artifact.

## Wilderness Hypnotist
{2}{U}{U} — Creature — Merfolk Wizard — 1/3 — common
{T}: Target red or green creature gets -2/-0 until end of turn.

## Sejiri Shelter // Sejiri Glacier
{1}{W} — Instant // Land — uncommon
Target creature you control gains protection from the color of your choice until end of turn. // This land enters tapped.
{T}: Add {W}.

## Katara, the Fearless
{G}{W}{U} — Legendary Creature — Human Warrior Ally — 3/3 — rare
If a triggered ability of an Ally you control triggers, that ability triggers an additional time.

## Sacred Armory
{2} — Artifact — uncommon
{2}: Target creature gets +1/+0 until end of turn.

## Fateful Showdown
{2}{R}{R} — Instant — rare
Fateful Showdown deals damage to any target equal to the number of cards in your hand. Discard all the cards in your hand, then draw that many cards.

## Pouncing Shoreshark
{4}{U} — Creature — Shark Beast — 4/3 — uncommon
Mutate {3}{U} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.)
Flash
Whenever this creature mutates, you may return target creature an opponent controls to its owner's hand.

## Sun-Blessed Healer
{1}{W} — Creature — Human Cleric — 3/1 — uncommon
Kicker {1}{W} (You may pay an additional {1}{W} as you cast this spell.)
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
When this creature enters, if it was kicked, return target nonland permanent card with mana value 2 or less from your graveyard to the battlefield.

## Demon Wall
{1}{B} — Artifact Creature — Demon Wall — 3/3 — uncommon
Defender
Menace (This creature can't be blocked except by two or more creatures.)
As long as this creature has a counter on it, it can attack as though it didn't have defender.
{5}{B}: Put two +1/+1 counters on this creature.

## Warbringer
{3}{R} — Creature — Orc Berserker — 3/3 — uncommon
Dash costs you pay cost {2} less (as long as this creature is on the battlefield).
Dash {2}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

## Glimmerlight
{2} — Artifact — Equipment — common
When this Equipment enters, create a 1/1 white Glimmer enchantment creature token.
Equipped creature gets +1/+1.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Kirk, Commanding Officer
{1}{R}{W} — Legendary Creature — Human Officer — 3/3 — uncommon
Whenever you attack while creatures you control have total power 8 or greater, exile the top card of your library. You may play that card this turn.
{2}, Sacrifice Kirk: Destroy target artifact or enchantment.

## Turntimber Sower
{2}{G} — Creature — Elf Druid — 3/3 — rare
Whenever one or more land cards are put into your graveyard from anywhere, create a 0/1 green Plant creature token.
{G}, Sacrifice three creatures: Return target land card from your graveyard to your hand.

## Blade of the Swarm
{3}{B} — Creature — Insect Assassin — 3/1 — uncommon
When this creature enters, choose one —
• Put two +1/+1 counters on this creature.
• Put target exiled card with warp on the bottom of its owner's library.

## Vault Robber
{1}{R} — Creature — Dwarf Rogue — 1/3 — common
{1}, {T}, Exile a creature card from your graveyard: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Thanos, the Mad Titan
{R}{W}{B} — Legendary Creature — Eternal Villain — 4/4 — mythic
Deathtouch, lifelink
Power-up — {C}{W}{U}{B}{R}{G}: Put two +1/+1 counters on Thanos. Choose odd or even. Destroy each other creature with mana value of the chosen quality. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn. Zero is even.)

## Hammerhand
{R} — Enchantment — Aura — common
Enchant creature
When this Aura enters, target creature can't block this turn.
Enchanted creature gets +1/+1 and has haste.

## Destructive Flow
{B}{R}{G} — Enchantment — rare
At the beginning of each player's upkeep, that player sacrifices a nonbasic land of their choice.

## Terror Tide
{2}{B}{B} — Sorcery — rare
Fathomless descent — All creatures get -X/-X until end of turn, where X is the number of permanent cards in your graveyard.

## Qiqirn Merchant
{2}{U} — Creature — Beast Citizen — 1/4 — common
{1}, {T}: Draw a card, then discard a card.
{7}, {T}, Sacrifice this creature: Draw three cards. This ability costs {1} less to activate for each Town you control.

## Cosmic Hunger
{1}{G} — Instant — common
Target creature you control deals damage equal to its power to another target creature, planeswalker, or battle.

## Vindicate
{1}{W}{B} — Sorcery — rare
Destroy target permanent.

## Vampire Socialite
{B}{R} — Creature — Vampire Noble — 2/2 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
When this creature enters, if an opponent lost life this turn, put a +1/+1 counter on each other Vampire you control.
As long as an opponent lost life this turn, each other Vampire you control enters with an additional +1/+1 counter on it.

## Jhessian Thief
{2}{U} — Creature — Human Rogue — 1/3 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever this creature deals combat damage to a player, draw a card.

## Boros Cluestone
{3} — Artifact — common
{T}: Add {R} or {W}.
{R}{W}, {T}, Sacrifice this artifact: Draw a card.

## Lightning-Core Excavator
{1} — Artifact Creature — Golem — 0/3 — common
{5}, {T}, Sacrifice this creature: It deals 3 damage to any target.

## Cradle Clearcutter
{6} — Artifact Creature — Golem — 3/6 — uncommon
Prototype {2}{G} — 1/3 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.)
{T}: Add an amount of {G} equal to this creature's power.

## Oran-Rief Recluse
{2}{G} — Creature — Spider — 1/3 — common
Kicker {2}{G} (You may pay an additional {2}{G} as you cast this spell.)
Reach (This creature can block creatures with flying.)
When this creature enters, if it was kicked, destroy target creature with flying.

## Hunt Down
{G} — Sorcery — common
Target creature blocks target creature this turn if able.

## Prophecy
{W} — Sorcery — common
Reveal the top card of target opponent's library. If it's a land, you gain 1 life. Then that player shuffles.
Draw a card at the beginning of the next turn's upkeep.

## Damage Control Crew
{3}{G} — Creature — Human Citizen — 3/3 — uncommon
When this creature enters, choose one —
• Repair — Return target card with mana value 4 or greater from your graveyard to your hand.
• Impound — Exile target artifact or enchantment.

## Orca, Siege Demon
{5}{B}{R} — Legendary Creature — Demon — 5/5 — rare
Trample
Whenever another creature dies, put a +1/+1 counter on Orca.
When Orca dies, it deals damage equal to its power divided as you choose among any number of targets.

## Marshaling the Troops
{1}{G} — Sorcery — rare
Tap any number of untapped creatures you control. You gain 4 life for each creature tapped this way.

## Kithkin Shielddare
{1}{W} — Creature — Kithkin Soldier — 1/1 — common
{W}, {T}: Target blocking creature gets +2/+2 until end of turn.

## Upriser Renegade
{1}{R} — Creature — Human Samurai — 1/3 — uncommon
This creature gets +2/+0 for each other modified creature you control. (Equipment, Auras you control, and counters are modifications.)

## Frontline Devastator
{3}{R} — Creature — Zombie Minotaur Warrior — 3/3 — common
Afflict 2 (Whenever this creature becomes blocked, defending player loses 2 life.)
{1}{R}: This creature gets +1/+0 until end of turn.

## I Am Iron Man
{2}{U} — Instant — common
Until end of turn, target artifact or creature becomes an artifact creature with base power and toughness 4/4 and gains flying.
Draw a card.

## Volcanic Awakening
{4}{R}{R} — Sorcery — uncommon
Destroy target land.
Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)

## Null Elemental Blast
{C} — Instant — uncommon
Choose one —
• Counter target multicolored spell.
• Destroy target multicolored permanent.

## Sevinne, the Chronoclasm
{2}{U}{R}{W} — Legendary Creature — Human Wizard — 2/2 — mythic
Prevent all damage that would be dealt to Sevinne.
Whenever you cast your first instant or sorcery spell from your graveyard each turn, copy that spell. You may choose new targets for the copy.

## Artificial Anomaly
(no cost) — Land — uncommon
{T}: Add {C}.
{3}{B}, {T}, Sacrifice this land: Each opponent loses 2 life and you gain 2 life. Create a tapped Planet land token named New Planet with "{T}: Add one mana of any color."

## Regna, the Redeemer
{5}{W} — Legendary Creature — Angel — 4/4 — rare
Partner with Krav, the Unredeemed (When this creature enters, target player may put Krav into their hand from their library, then shuffle.)
Flying
At the beginning of each end step, if your team gained life this turn, create two 1/1 white Warrior creature tokens.

## Whiptail Moloch
{4}{R} — Creature — Lizard — 6/3 — common
When this creature enters, it deals 3 damage to target creature you control.

## Knight of Wundagore
{1}{G} — Creature — Cat Knight Villain — 2/1 — common
Trample
Whenever you put a +1/+1 counter on another creature, put a +1/+1 counter on this creature. This ability triggers only once each turn.

## Kutzil's Flanker
{2}{W} — Creature — Cat Warrior — 3/1 — rare
Flash
When this creature enters, choose one —
• Put a +1/+1 counter on this creature for each creature that left the battlefield under your control this turn.
• You gain 2 life and scry 2.
• Exile target player's graveyard.

## Fear
{B}{B} — Enchantment — Aura — common
Enchant creature (Target a creature as you cast this. This card enters attached to that creature.)
Enchanted creature has fear. (It can't be blocked except by artifact creatures and/or black creatures.)

## Axgard Armory
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {W}.
{1}{R}{R}{W}, {T}, Sacrifice this land: Search your library for an Aura card and/or an Equipment card, reveal them, put them into your hand, then shuffle.

## Bog Gnarr
{4}{G} — Creature — Beast — 2/2 — common
Whenever a player casts a black spell, this creature gets +2/+2 until end of turn.

## Thrill-Kill Disciple
{2}{R} — Creature — Human Mercenary — 3/2 — rare
Squad—{1}, Discard a card. (As an additional cost to cast this spell, you may pay its squad cost any number of times. When this creature enters, create that many tokens that are copies of it.)
When this creature dies, create a Junk token.

## Sanctum Weaver
{1}{G} — Enchantment Creature — Dryad — 0/2 — rare
{T}: Add X mana of any one color, where X is the number of enchantments you control.

## Ilysian Caryatid
{1}{G} — Creature — Plant — 1/1 — common
{T}: Add one mana of any color. If you control a creature with power 4 or greater, add two mana of any one color instead.

## Almighty Brushwagg
{G} — Creature — Brushwagg — 1/1 — common
Trample
{3}{G}: This creature gets +3/+3 until end of turn.

## Dingus Staff
{4} — Artifact — uncommon
Whenever a creature dies, this artifact deals 2 damage to that creature's controller.

## Orzhov Racketeers
{4}{B} — Creature — Human Rogue — 3/2 — uncommon
Whenever this creature deals combat damage to a player, that player discards a card.
Afterlife 2 (When this creature dies, create two 1/1 white and black Spirit creature tokens with flying.)

## Brilliant Restoration
{3}{W}{W}{W}{W} — Sorcery — rare
Return all artifact and enchantment cards from your graveyard to the battlefield.

## Barbed Foliage
{2}{G}{G} — Enchantment — uncommon
Whenever a creature attacks you, it loses flanking until end of turn.
Whenever a creature without flying attacks you, this enchantment deals 1 damage to it.

## Dovin's Acuity
{1}{W}{U} — Enchantment — uncommon
When this enchantment enters, you gain 2 life and draw a card.
Whenever you cast an instant spell during your main phase, you may return this enchantment to its owner's hand.

## Eagle's Rescue
{2}{W/U}{W/U} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/+2 and has flying.
{2}{W/U}{W/U}: Return this card from your graveyard to the battlefield attached to target creature you control with power 1 or less. Activate only as a sorcery.

## Drowner of Truth // Drowned Jungle
{5}{G/U}{G/U} — Creature — Eldrazi // Land — 7/6 — uncommon
Devoid (This card has no color.)
When you cast this spell, if {C} was spent to cast it, create two 0/1 colorless Eldrazi Spawn creature tokens with "Sacrifice this token: Add {C}." // This land enters tapped.
{T}: Add {G} or {U}.

## Prosperous Thief
{2}{U} — Creature — Human Ninja — 3/2 — uncommon
Ninjutsu {1}{U} ({1}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
Whenever one or more Ninja or Rogue creatures you control deal combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Norika Yamazaki, the Poet
{2}{W} — Legendary Creature — Human Samurai — 3/2 — uncommon
Vigilance
Whenever a Samurai or Warrior you control attacks alone, you may cast target enchantment card from your graveyard this turn.

## Grave-Shell Scarab
{2}{B}{G}{G} — Creature — Insect — 4/4 — rare
{1}, Sacrifice this creature: Draw a card.
Dredge 1 (If you would draw a card, you may mill a card instead. If you do, return this card from your graveyard to your hand.)

## Parting Thoughts
{2}{B} — Sorcery — uncommon
Destroy target creature. You draw X cards and you lose X life, where X is the number of counters on that creature.

## Silumgar Sorcerer
{1}{U}{U} — Creature — Human Wizard Sorcerer — 2/1 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Flying
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, counter target creature spell.

## Jade Bearer
{G} — Creature — Merfolk Shaman — 1/1 — common
When this creature enters, put a +1/+1 counter on another target Merfolk you control.

## Clearwater Goblet
{5} — Artifact — rare
Sunburst (This artifact enters with a charge counter on it for each color of mana spent to cast it.)
At the beginning of your upkeep, you may gain life equal to the number of charge counters on this artifact.

## Fluctuator
{2} — Artifact — rare
Cycling abilities you activate cost {2} less to activate.

## Confounding Conundrum
{1}{U} — Enchantment — rare
When this enchantment enters, draw a card.
Whenever a land an opponent controls enters, if that player had another land enter the battlefield under their control this turn, they return a land they control to its owner's hand.

## Thoughtcutter Agent
{U}{B} — Artifact Creature — Human Rogue — 1/1 — uncommon
{U}{B}, {T}: Target player loses 1 life and reveals their hand.

## Form of the Dragon
{4}{R}{R}{R} — Enchantment — rare
At the beginning of your upkeep, this enchantment deals 5 damage to any target.
At the beginning of each end step, your life total becomes 5.
Creatures without flying can't attack you.

## Abyssal Gatekeeper
{1}{B} — Creature — Horror — 1/1 — common
When this creature dies, each player sacrifices a creature of their choice.

## Skyshroud Troopers
{3}{G} — Creature — Elf Druid Warrior — 3/3 — common
{T}: Add {G}.

## Braidwood Sextant
{1} — Artifact — uncommon
{2}, {T}, Sacrifice this artifact: Search your library for a basic land card, reveal that card, put it into your hand, then shuffle.

## Static Snare
{4}{W} — Enchantment — uncommon
Flash
This spell costs {1} less to cast for each attacking creature.
When this enchantment enters, exile target artifact or creature an opponent controls until this enchantment leaves the battlefield.

## Field Research
{2}{U} — Sorcery — common
Kicker {2}{U} (You may pay an additional {2}{U} as you cast this spell.)
Draw two cards. If this spell was kicked, draw three cards instead.

## Come Back Wrong
{2}{B} — Sorcery — rare
Destroy target creature. If a creature card is put into a graveyard this way, return it to the battlefield under your control. Sacrifice it at the beginning of your next end step.

## Quagnoth
{5}{G} — Creature — Beast — 4/5 — rare
Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
Shroud (This creature can't be the target of spells or abilities.)
When a spell or ability an opponent controls causes you to discard this card, return it to your hand.

## Fate Forgotten
{2}{W} — Instant — common
Exile target artifact or enchantment.

## Excalbian Gamemaster
{5}{W} — Creature — Excalbian — 6/6 — mythic
Strange new worlds — When this creature enters, create X 1/1 red Officer creature tokens, where X is the number of differently named lands you control.
Whenever this creature or another creature you control dies, put a +1/+1 counter on target creature you control.

## Pitiless Horde
{2}{B} — Creature — Orc Berserker — 5/3 — rare
At the beginning of your upkeep, you lose 2 life.
Dash {2}{B}{B} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

## Meandering Towershell
{3}{G}{G} — Creature — Turtle — 5/9 — rare
Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
Whenever this creature attacks, exile it. Return it to the battlefield under your control tapped and attacking at the beginning of the declare attackers step on your next turn.

## Willbreaker
{3}{U}{U} — Creature — Human Wizard — 2/3 — rare
Whenever a creature an opponent controls becomes the target of a spell or ability you control, gain control of that creature for as long as you control this creature.

## Stoic Grove-Guide
{4}{B/G} — Creature — Elf Druid — 5/4 — common
{1}{B/G}, Exile this card from your graveyard: Create a 2/2 black and green Elf creature token. Activate only as a sorcery.

## Hanweir Lancer
{2}{R} — Creature — Human Knight — 2/2 — common
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as this creature is paired with another creature, both creatures have first strike.

## Wren's Run Packmaster
{3}{G} — Creature — Elf Warrior — 5/5 — rare
Champion an Elf (When this creature enters, sacrifice it unless you exile another Elf you control. When this creature leaves the battlefield, that card returns to the battlefield.)
{2}{G}: Create a 2/2 green Wolf creature token.
Wolves you control have deathtouch.

## Disappearing Act
{1}{U}{U} — Instant — uncommon
As an additional cost to cast this spell, return a permanent you control to its owner's hand.
Counter target spell.

## Breaking of the Fellowship
{1}{R} — Sorcery — common
Target creature an opponent controls deals damage equal to its power to another target creature that player controls. The Ring tempts you.

## Guardian Archon
{4}{W}{W} — Creature — Archon — 5/5 — rare
Flying
As this creature enters, secretly choose an opponent.
Reveal the player you chose: You and target permanent you control each gain protection from the chosen player until end of turn. Activate only once.

## Silhana Wayfinder
{1}{G} — Creature — Elf Scout — 2/1 — uncommon
When this creature enters, look at the top four cards of your library. You may reveal a creature or land card from among them and put it on top of your library. Put the rest on the bottom of your library in a random order.

## Rescue from the Underworld
{4}{B} — Instant — uncommon
As an additional cost to cast this spell, sacrifice a creature.
Choose target creature card in your graveyard. Return that card and the sacrificed card to the battlefield under your control at the beginning of your next upkeep. Exile Rescue from the Underworld.

## Zalto, Fire Giant Duke
{3}{R}{R} — Legendary Creature — Giant Barbarian — 7/3 — rare
Trample
Whenever Zalto is dealt damage, venture into the dungeon. (Enter the first room or advance to the next room.)

## Aerial Engineer
{2}{W}{U} — Creature — Human Artificer — 2/4 — uncommon
As long as you control an artifact, this creature gets +2/+0 and has flying.

## Preston, the Vanisher
{3}{W} — Legendary Creature — Rabbit Wizard — 2/5 — rare
Whenever another nontoken creature you control enters, if it wasn't cast, create a token that's a copy of that creature, except it's a 0/1 white Illusion.
{1}{W}, Sacrifice five Illusions: Exile target nonland permanent.

## Gnarlroot Trapper
{B} — Creature — Elf Druid — 1/1 — uncommon
{T}, Pay 1 life: Add {G}. Spend this mana only to cast an Elf creature spell.
{T}: Target attacking Elf you control gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy it.)

## Birchlore Rangers
{G} — Creature — Elf Druid Ranger — 1/1 — common
Tap two untapped Elves you control: Add one mana of any color.
Morph {G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Life Burst
{1}{W} — Instant — common
Target player gains 4 life, then gains 4 life for each card named Life Burst in each graveyard.

## Boon Reflection
{4}{W} — Enchantment — rare
If you would gain life, you gain twice that much life instead.

## Heart of Ramos
{3} — Artifact — rare
{T}: Add {R}.
Sacrifice this artifact: Add {R}.

## Narnam Renegade
{G} — Creature — Elf Warrior — 1/2 — uncommon
Deathtouch
Revolt — This creature enters with a +1/+1 counter on it if a permanent left the battlefield under your control this turn.

## Locutus of Borg
{1}{W}{U}{B} — Legendary Artifact Creature — Borg — 3/3 — mythic
Lifelink
Artifact creatures you control have "Whenever this creature deals combat damage to a player, create a 1/1 colorless Borg artifact creature token."

## Discerning Financier
{2}{W} — Creature — Human Noble — 2/3 — uncommon
At the beginning of your upkeep, if an opponent controls more lands than you, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
{2}{W}: Choose another player. That player gains control of target Treasure you control. You draw a card.

## Down, Down to Goblin-town
{2}{B} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.)
I — Target opponent reveals their hand. You choose a nonland card from it. That player discards that card.
II — Amass Goblins 1. (Put a +1/+1 counter on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)
III, IV — Target opponent loses 1 life and you gain 1 life.

## Fight On!
{2}{B} — Instant — common
Return up to two target creature cards from your graveyard to your hand.

## Paragon of Fierce Defiance
{3}{R} — Creature — Human Warrior — 2/2 — uncommon
Other red creatures you control get +1/+1.
{R}, {T}: Another target red creature you control gains haste until end of turn. (It can attack and {T} this turn.)

## Together Forever
{W}{W} — Enchantment — rare
When this enchantment enters, support 2. (Put a +1/+1 counter on each of up to two target creatures.)
{1}: Choose target creature with a counter on it. When that creature dies this turn, return that card to its owner's hand.

## Battlewise Valor
{1}{W} — Instant — common
Target creature gets +2/+2 until end of turn. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Turn to Slag
{3}{R}{R} — Sorcery — common
Turn to Slag deals 5 damage to target creature. Destroy all Equipment attached to that creature.

## Goblin King
{1}{R}{R} — Creature — Goblin — 2/2 — rare
Other Goblins get +1/+1 and have mountainwalk.

## Skyshroud War Beast
{1}{G} — Creature — Beast — */* — rare
Trample
As this creature enters, choose an opponent.
Skyshroud War Beast's power and toughness are each equal to the number of nonbasic lands the chosen player controls.

## Arwen, Weaver of Hope
{1}{G}{G} — Legendary Creature — Elf Noble — 2/1 — rare
Each other creature you control enters with a number of additional +1/+1 counters on it equal to Arwen's toughness.

## Obsidian Order Operative
{3}{B} — Creature — Cardassian Officer Spy — 2/5 — common
Whenever you face a dilemma, each opponent loses 1 life and you gain 1 life. (You face a dilemma as you choose one or more modes for a spell or ability.)

## Vorpal Sword
{B} — Artifact — Equipment — rare
Equipped creature gets +2/+0 and has deathtouch.
{5}{B}{B}{B}: Until end of turn, this Equipment gains "Whenever equipped creature deals combat damage to a player, that player loses the game."
Equip {B}{B}

## Fold into Aether
{2}{U}{U} — Instant — uncommon
Counter target spell. If that spell is countered this way, its controller may put a creature card from their hand onto the battlefield.

## Daredevil, Fearless Fighter
{2}{R} — Legendary Creature — Human Hero — 3/3 — rare
Whenever a source you control deals damage to you, Daredevil deals that much damage to target opponent.
Whenever Daredevil attacks, exile the top card of your library. Daredevil deals damage to you equal to that card's mana value. You may play it this turn.

## Limits of Solidarity
{3}{R} — Sorcery — uncommon
Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Haazda Snare Squad
{2}{W} — Creature — Human Soldier — 1/4 — common
Whenever this creature attacks, you may pay {W}. If you do, tap target creature an opponent controls.

## Draconautics Engineer
{1}{R} — Creature — Goblin Artificer — 2/2 — rare
Exhaust — {R}: Other creatures you control gain haste until end of turn. Put a +1/+1 counter on this creature. (Activate each exhaust ability only once.)
Exhaust — {3}{R}: Create a 4/4 red Dinosaur Dragon creature token with flying.

## Shifting Sky
{2}{U} — Enchantment — rare
As this enchantment enters, choose a color.
All nonland permanents are the chosen color.

## The Reaver Cleaver
{2}{R} — Legendary Artifact — Equipment — rare
Equipped creature gets +1/+1 and has trample and "Whenever this creature deals combat damage to a player or planeswalker, create that many Treasure tokens."
Equip {3}

## Clash of Elements
{1}{U}{R} — Instant — uncommon
Choose target nonland permanent. Its owner may put it on top of their library. If they do, Clash of Elements deals 2 damage to them. If they didn't put the card on top of their library, they put it on the bottom.

## Broadside Bombardiers
{2}{R} — Creature — Goblin Pirate — 2/2 — rare
Menace, haste
Boast — Sacrifice another creature or artifact: This creature deals damage equal to 2 plus the sacrificed permanent's mana value to any target. (Activate only if this creature attacked this turn and only once each turn.)

## Tragedy Feaster
{2}{B}{B} — Creature — Demon — 7/6 — rare
Trample
Ward—Discard a card.
Infusion — At the beginning of your end step, sacrifice a permanent unless you gained life this turn.

## Careful Study
{U} — Sorcery — common
Draw two cards, then discard two cards.

## Roadside Assistance
{2}{W} — Enchantment — Aura — uncommon
Enchant creature or Vehicle
When this Aura enters, create a 1/1 colorless Pilot creature token with "This token saddles Mounts and crews Vehicles as though its power were 2 greater."
Enchanted permanent gets +1/+1 and has lifelink.

## Sundering Eruption // Volcanic Fissure
{2}{R} — Sorcery // Land — uncommon
Destroy target land. Its controller may search their library for a basic land card, put it onto the battlefield tapped, then shuffle. Creatures without flying can't block this turn. // As this land enters, you may pay 3 life. If you don't, it enters tapped.
{T}: Add {R}.

## Esper Battlemage
{2}{U} — Artifact Creature — Human Wizard — 2/2 — uncommon
{W}, {T}: Prevent the next 2 damage that would be dealt to you this turn.
{B}, {T}: Target creature gets -1/-1 until end of turn.

## Voracious Brood
{2}{G} — Creature — Alien Insect — 1/1 — uncommon
This creature enters with a +1/+1 counter on it for each creature card in your graveyard.
Whenever one or more creature cards are put into your graveyard from anywhere, put that many +1/+1 counters on this creature.

## Consign to Dream
{2}{U} — Instant — common
Return target permanent to its owner's hand. If that permanent is red or green, put it on top of its owner's library instead.

## Weathered Sentinels
{3} — Artifact Creature — Wall — 2/5 — rare
Defender, reach, vigilance, trample
This creature can attack players who attacked you during their last turn as though it didn't have defender.
Whenever this creature attacks, it gets +3/+3 and gains indestructible until end of turn.

## Rabid Bite
{1}{G} — Sorcery — common
Target creature you control deals damage equal to its power to target creature you don't control.

## Lyra, Tolarian Archangel
{1}{U}{U} — Legendary Creature — Angel Wizard — 3/3 — rare
Flying
At the beginning of each end step, if you've drawn three or more cards this turn, create a 3/3 blue Angel creature token with flying.
{3}{U}{U}: Until end of turn, whenever Lyra deals combat damage to a player, draw two cards.

## Arctic Nishoba
{5}{G} — Creature — Cat Warrior — 6/6 — uncommon
Trample
Cumulative upkeep {G} or {W} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
When this creature dies, you gain 2 life for each age counter on it.

## Sawblade Skinripper
{1}{B}{R} — Creature — Human Assassin — 3/2 — uncommon
Menace
{2}, Sacrifice another creature or enchantment: Put a +1/+1 counter on this creature.
At the beginning of your end step, if you sacrificed one or more permanents this turn, this creature deals that much damage to any target.

## Sliver Hivelord
{W}{U}{B}{R}{G} — Legendary Creature — Sliver — 5/5 — mythic
Sliver creatures you control have indestructible. (Damage and effects that say "destroy" don't destroy them.)

## Kolaghan's Command
{1}{B}{R} — Instant — rare
Choose two —
• Return target creature card from your graveyard to your hand.
• Target player discards a card.
• Destroy target artifact.
• Kolaghan's Command deals 2 damage to any target.

## Spring Cleaning
{1}{G} — Instant — common
Destroy target enchantment. Clash with an opponent. If you win, destroy all enchantments your opponents control. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Twins of Discord
{7} — Creature — Eldrazi — 8/6 — rare
Whenever you attack, choose odd or even. Creatures with mana value of that quality can't block this turn. (Zero is even.)
Each other colorless creature you control has bloodthirst 2. (If an opponent was dealt damage this turn, that creature enters with two additional +1/+1 counters on it.)

## Koth of the Hammer
{2}{R}{R} — Legendary Planeswalker — Koth — mythic
+1: Untap target Mountain. It becomes a 4/4 red Elemental creature until end of turn. It's still a land.
−2: Add {R} for each Mountain you control.
−5: You get an emblem with "Mountains you control have '{T}: This land deals 1 damage to any target.'"

## Sea God's Revenge
{5}{U} — Sorcery — uncommon
Return up to three target creatures your opponents control to their owners' hands. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Hunted Wumpus
{3}{G} — Creature — Beast — 6/6 — uncommon
When this creature enters, each other player may put a creature card from their hand onto the battlefield.

## Vigilant Sentry
{1}{W}{W} — Creature — Human Nomad — 2/2 — common
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1 and has "{T}: Target attacking or blocking creature gets +3/+3 until end of turn."

## Earthen Goo
{2}{R} — Creature — Ooze — 2/2 — uncommon
Trample
Cumulative upkeep {R} or {G} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
This creature gets +1/+1 for each age counter on it.

## Whip of Erebos
{2}{B}{B} — Legendary Enchantment Artifact — rare
Creatures you control have lifelink.
{2}{B}{B}, {T}: Return target creature card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step. If it would leave the battlefield, exile it instead of putting it anywhere else. Activate only as a sorcery.

## Yannik, Scavenging Sentinel
{2}{G}{W} — Legendary Creature — Hyena Beast — 3/3 — mythic
Partner with Nikara, Lair Scavenger
Vigilance
When Yannik enters, exile another creature you control until Yannik leaves the battlefield. When you do, distribute X +1/+1 counters among any number of target creatures, where X is the exiled creature's power.

## Kagha, Shadow Archdruid
{2}{B}{G} — Legendary Creature — Elf Druid — 1/4 — uncommon
Whenever Kagha attacks, it gains deathtouch until end of turn. Mill two cards. (Put the top two cards of your library into your graveyard.)
Once during each of your turns, you may play a land or cast a permanent spell from among cards in your graveyard that were put there from your library this turn.

## Rotwidow Pack
{2}{B}{G} — Creature — Spider — 2/4 — uncommon
Reach
{3}{B}{G}, Exile a creature card from your graveyard: Create a 1/2 green Spider creature token with reach, then each opponent loses 1 life for each Spider you control.

## Champion of Dusk
{3}{B}{B} — Creature — Vampire Knight — 4/4 — rare
When this creature enters, you draw X cards and you lose X life, where X is the number of Vampires you control.

## Carrion Howler
{3}{B} — Creature — Zombie Wolf — 2/2 — uncommon
Pay 1 life: This creature gets +2/-1 until end of turn.

## Lost Jitte
{1} — Legendary Artifact — Equipment — mythic
Whenever equipped creature deals combat damage, put a charge counter on Lost Jitte.
Remove a charge counter from Lost Jitte: Choose one —
• Untap target land.
• Target creature can't block this turn.
• Put a +1/+1 counter on equipped creature.
Equip {1}

## Drove of Elves
{3}{G} — Creature — Elf — */* — uncommon
Hexproof
Drove of Elves's power and toughness are each equal to the number of green permanents you control.

## Nikko-Onna
{2}{W} — Creature — Spirit — 2/2 — uncommon
When this creature enters, destroy target enchantment.
Whenever you cast a Spirit or Arcane spell, you may return this creature to its owner's hand.

## Render Inert
{2}{B} — Sorcery — uncommon
Remove up to five counters from target permanent.
Draw a card.

## Red Herring
{1}{R} — Artifact Creature — Clue Fish — 2/2 — common
Haste
This creature attacks each combat if able.
{2}, Sacrifice this creature: Draw a card.

## Darigaaz's Caldera
(no cost) — Land — Lair — uncommon
When this land enters, sacrifice it unless you return a non-Lair land you control to its owner's hand.
{T}: Add {B}, {R}, or {G}.

## Bolshack Dragon
{5}{R} — Creature — Armored Dragon — 6/6 — rare
Double b̶r̶e̶a̶k̶e̶r̶ strike
While attacking, this creature gets +10̶0̶0̶ power for each f̶i̶r̶e̶ red card in your graveyard.

## Your Temple Is Under Attack
{2}{W} — Instant — common
Choose one —
• Pray for Protection — Creatures you control gain indestructible until end of turn.
• Strike a Deal — You and target opponent each draw two cards.

## Goldspan Dragon
{3}{R}{R} — Creature — Dragon — 4/4 — mythic
Flying, haste
Whenever this creature attacks or becomes the target of a spell, create a Treasure token.
Treasures you control have "{T}, Sacrifice this artifact: Add two mana of any one color."

## Vilis, Broker of Blood
{5}{B}{B}{B} — Legendary Creature — Demon — 8/8 — rare
Flying
{B}, Pay 2 life: Target creature gets -1/-1 until end of turn.
Whenever you lose life, draw that many cards. (Damage causes loss of life.)

## Leonin of the Lost Pride
{1}{W} — Creature — Cat Warrior — 3/1 — common
When this creature dies, exile target card from an opponent's graveyard.

## Bess, Soul Nourisher
{1}{G}{W} — Legendary Creature — Human Citizen — 1/1 — rare
Whenever one or more other creatures you control with base power and toughness 1/1 enter, put a +1/+1 counter on Bess.
Whenever Bess attacks, each other creature you control with base power and toughness 1/1 gets +X/+X until end of turn, where X is the number of +1/+1 counters on Bess.

## Blackblade Reforged
{2} — Legendary Artifact — Equipment — rare
Equipped creature gets +1/+1 for each land you control.
Equip legendary creature {3}
Equip {7}

## Diversion Unit
{1}{U} — Artifact Creature — Robot — 2/1 — uncommon
Flying
{U}, Sacrifice this creature: Counter target instant or sorcery spell unless its controller pays {3}.

## Deathless Behemoth
{6} — Creature — Eldrazi — 6/6 — uncommon
Vigilance
Sacrifice two Eldrazi Scions: Return this card from your graveyard to your hand. Activate only as a sorcery.

## Harabaz Druid
{1}{G} — Creature — Human Druid Ally — 0/1 — rare
{T}: Add X mana of any one color, where X is the number of Allies you control.

## Aerial Boost
{1}{W} — Instant — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Target creature gets +2/+2 and gains flying until end of turn.

## Nulltread Gargantuan
{1}{G}{U} — Creature — Beast — 5/6 — uncommon
When this creature enters, put a creature you control on top of its owner's library.

## Kindred Discovery
{3}{U}{U} — Enchantment — rare
As this enchantment enters, choose a creature type.
Whenever a creature you control of the chosen type enters or attacks, draw a card.

## Specter of the Fens
{3}{B} — Creature — Specter — 2/3 — common
Flying
{5}{B}: Target opponent loses 2 life and you gain 2 life.

## Bumi, Unleashed
{3}{R}{G} — Legendary Creature — Human Noble Ally — 5/4 — mythic
Trample
When Bumi enters, earthbend 4.
Whenever Bumi deals combat damage to a player, untap all lands you control. After this phase, there is an additional combat phase. Only land creatures can attack during that combat phase.

## Chase Stein, Runaway
{1}{R} — Legendary Creature — Human Hero — 2/2 — common
{T}, Discard a card: Exile the top card of your library. Until the end of your next turn, you may play that card.

## Familiar Ground
{2}{G} — Enchantment — uncommon
Each creature you control can't be blocked by more than one creature.

## Random Encounter
{4}{R}{R} — Sorcery — uncommon
Shuffle your library, then mill four cards. Put each creature card milled this way onto the battlefield. They gain haste. At the beginning of the next end step, return those creatures to their owner's hand.
Flashback {6}{R}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Warlord's Axe
{3} — Artifact — Equipment — uncommon
Equipped creature gets +3/+1.
Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

## Squawkroaster
{3}{R} — Creature — Elemental — */4 — uncommon
Double strike
Vivid — Squawkroaster's power is equal to the number of colors among permanents you control.

## Loxodon Lifechanter
{5}{W} — Creature — Elephant Cleric — 4/6 — rare
When this creature enters, you may have your life total become the total toughness of creatures you control.
{5}{W}: This creature gets +X/+X until end of turn, where X is your life total.

## Infectious Rage
{1}{R} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +2/-1.
When enchanted creature dies, choose a creature at random this Aura can enchant. Return this card to the battlefield attached to that creature.

## Mishra, Tamer of Mak Fawa
{3}{B}{R} — Legendary Creature — Human Artificer — 4/4 — rare
Permanents you control have "Ward—Sacrifice a permanent."
Each artifact card in your graveyard has unearth {1}{B}{R}. ({1}{B}{R}: Return the card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Shuttlecraft Galileo
{3}{W} — Legendary Artifact — Spacecraft — 3/3 — rare
Landfall — Whenever a land you control enters, create a 1/1 red Officer creature token.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 6+.)
6+ | Flying
Whenever Shuttlecraft Galileo attacks, up to seven target attacking creatures gain flying until end of turn.

## Ben-Ben, Akki Hermit
{2}{R}{R} — Legendary Creature — Goblin Shaman — 1/1 — rare
{T}: Ben-Ben deals damage to target attacking creature equal to the number of untapped Mountains you control.

## Dead Revels
{3}{B} — Sorcery — common
Spectacle {1}{B} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.)
Return up to two target creature cards from your graveyard to your hand.

## Myojin of Blooming Dawn
{5}{W}{W}{W} — Legendary Creature — Spirit — 4/6 — rare
Myojin of Blooming Dawn enters with an indestructible counter on it if you cast it from your hand.
Remove an indestructible counter from Myojin of Blooming Dawn: Create a 1/1 colorless Spirit creature token for each permanent you control.

## Shuri, the Black Panther
{G}{W} — Legendary Creature — Human Noble Hero — 2/3 — mythic
Lifelink
Whenever Shuri attacks, draw a card if you control three or more artifacts. Then if you control six or more artifacts, creatures you control get +2/+2 until end of turn.

## Daydream
{W} — Sorcery — uncommon
Exile target creature you control, then return that card to the battlefield under its owner's control with a +1/+1 counter on it.
Flashback {2}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Rock Soldiers
{3}{R} — Artifact Creature — Elemental Soldier — 4/3 — common
When this creature enters, destroy up to one target noncreature artifact.

## Rassilon, the War President
{3}{U}{B} — Legendary Creature — Time Lord Noble — 3/4 — rare
At the beginning of your upkeep, you lose 2 life and exile the top card of your library. You may play that card for as long as it remains exiled.
Each noncreature spell you cast from exile has conspire. (As you cast that spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose new targets for the copy.)
