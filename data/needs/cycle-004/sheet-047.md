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

## Ring of Kalonia
{2} — Artifact — Equipment — uncommon
Equipped creature has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)
At the beginning of your upkeep, put a +1/+1 counter on equipped creature if it's green.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Liliana's Triumph
{1}{B} — Instant — uncommon
Each opponent sacrifices a creature of their choice. If you control a Liliana planeswalker, each opponent also discards a card.

## Diviner's Portent
{X}{U}{U}{U} — Instant — rare
Roll a d20 and add the number of cards in your hand.
1—14 | Draw X cards.
15+ | Scry X, then draw X cards.

## Pinnacle of Rage
{4}{R}{R} — Sorcery — uncommon
Pinnacle of Rage deals 3 damage to each of two targets.

## Lux Artillery
{4} — Artifact — rare
Whenever you cast an artifact creature spell, it gains sunburst. (It enters with a +1/+1 counter on it for each color of mana spent to cast it.)
At the beginning of your end step, if there are thirty or more counters among artifacts and creatures you control, this artifact deals 10 damage to each opponent.

## Inspired Charge
{2}{W}{W} — Instant — common
Creatures you control get +2/+1 until end of turn.

## Kitesail Skirmisher
{3}{U} — Creature — Human Pirate — 3/1 — common
Flying
Whenever this creature attacks, another target creature attacking the same player or planeswalker gains flying until end of turn.
Encore {4}{U} ({4}{U}, Exile this card from your graveyard: For each opponent, create a token copy that attacks that opponent this turn if able. They gain haste. Sacrifice them at the beginning of the next end step. Activate only as a sorcery.)

## Feline Sovereign
{2}{G} — Creature — Cat — 2/3 — rare
Other Cats you control get +1/+1 and have protection from Dogs.
Whenever one or more Cats you control deal combat damage to a player, destroy up to one target artifact or enchantment that player controls.

## Minister of Inquiries
{U} — Creature — Vedalken Advisor — 1/2 — uncommon
When this creature enters, you get {E}{E} (two energy counters).
{T}, Pay {E}: Target player mills three cards.

## Demonic Gifts
{1}{B} — Instant — common
Until end of turn, target creature gets +2/+0 and gains "When this creature dies, return it to the battlefield under its owner's control."

## Class-4 Tactical Cube
{4} — Artifact — Spacecraft — 4/4 — rare
When this Spacecraft enters, create two 1/1 colorless Borg artifact creature tokens.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 7+.)
7+ | Flying
Artifact creatures you control get +1/+1.

## Jorubai Murk Lurker
{2}{U} — Creature — Leech — 1/3 — uncommon
This creature gets +1/+1 as long as you control a Swamp.
{1}{B}: Target creature gains lifelink until end of turn. (Damage dealt by the creature also causes its controller to gain that much life.)

## Gaze of Granite
{X}{B}{B}{G} — Sorcery — rare
Destroy each nonland permanent with mana value X or less.

## Dromad Purebred
{4}{W} — Creature — Camel Beast — 1/5 — common
Whenever this creature is dealt damage, you gain 1 life.

## Miles Morales // Ultimate Spider-Man
{1}{G} — Legendary Creature — Human Citizen Hero // Legendary Creature — Spider Human Hero — 1/2 — mythic
When Miles Morales enters, put a +1/+1 counter on each of up to two target creatures.
{3}{R}{G}{W}: Transform Miles Morales. Activate only as a sorcery. // First strike, haste
Camouflage — {2}: Put a +1/+1 counter on Ultimate Spider-Man. He gains hexproof and becomes colorless until end of turn.
Whenever you attack, double the number of each kind of counter on each Spider and legendary creature you control.

## Reckless Barbarian
{1}{R} — Creature — Dragon Barbarian — 2/2 — common
Sacrifice this creature: Add {R}{R}.

## Case of the Crimson Pulse
{2}{R} — Enchantment — Case — rare
When this Case enters, discard a card, then draw two cards.
To solve — You have no cards in hand. (If unsolved, solve at the beginning of your end step.)
Solved — At the beginning of your upkeep, discard your hand, then draw two cards.

## Jolene, Plundering Pugilist
{1}{R}{G} — Legendary Creature — Human Mercenary — 4/2 — uncommon
Whenever you attack with one or more creatures with power 4 or greater, create a Treasure token.
{1}{R}, Sacrifice a Treasure: Jolene deals 1 damage to any target.

## Annex
{2}{U}{U} — Enchantment — Aura — uncommon
Enchant land (Target a land as you cast this. This card enters attached to that land.)
You control enchanted land.

## Brawler's Plate
{3} — Artifact — Equipment — uncommon
Equipped creature gets +2/+2 and has trample. (It can deal excess combat damage to the player or planeswalker it's attacking.)
Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

## Contagion Clasp
{2} — Artifact — uncommon
When this artifact enters, put a -1/-1 counter on target creature.
{4}, {T}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Primal Plasma
{3}{U} — Creature — Elemental Shapeshifter — */* — common
As this creature enters, it becomes your choice of a 3/3 creature, a 2/2 creature with flying, or a 1/6 creature with defender.

## Scurrid Colony
{1}{G} — Creature — Squirrel — 2/2 — common
Reach
This creature gets +2/+2 as long as you control eight or more lands.

## Attack-in-the-Box
{3} — Artifact Creature — Toy — 2/4 — uncommon
Whenever this creature attacks, you may have it get +4/+0 until end of turn. If you do, sacrifice it at the beginning of the next end step.

## Up the Beanstalk
{1}{G} — Enchantment — uncommon
When this enchantment enters and whenever you cast a spell with mana value 5 or greater, draw a card.

## Grimdancer
{1}{B}{B} — Creature — Nightmare — 3/3 — uncommon
This creature enters with your choice of two different counters on it from among menace, deathtouch, and lifelink.

## Sylvok Explorer
{1}{G} — Creature — Human Druid — 1/1 — common
{T}: Add one mana of any color that a land an opponent controls could produce.

## Jace, the Mind Sculptor
{2}{U}{U} — Legendary Planeswalker — Jace — mythic
+2: Look at the top card of target player's library. You may put that card on the bottom of that player's library.
0: Draw three cards, then put two cards from your hand on top of your library in any order.
−1: Return target creature to its owner's hand.
−12: Exile all cards from target player's library, then that player shuffles their hand into their library.

## Grasping Thrull
{3}{W}{B} — Creature — Thrull — 3/3 — common
Flying
When this creature enters, it deals 2 damage to each opponent and you gain 2 life.

## First Sliver's Chosen
{4}{W} — Creature — Sliver — 3/3 — uncommon
Sliver creatures you control have exalted. (Whenever a creature you control attacks alone, it gets +1/+1 until end of turn for each instance of exalted among permanents you control.)

## Inga Rune-Eyes
{3}{U} — Legendary Creature — Human Wizard — 3/3 — uncommon
When Inga Rune-Eyes enters, scry 3.
When Inga Rune-Eyes dies, draw three cards if three or more creatures died this turn.

## Sadistic Slash
{3}{B} — Instant — uncommon
Target creature gets -5/-5 until end of turn.
Mayhem {1}{B} (You may cast this card from your graveyard for {1}{B} if you discarded it this turn.)

## Spitting Sliver
{4}{B} — Creature — Sliver — 3/3 — common
All Sliver creatures have first strike.

## Rowdy Crew
{2}{R}{R} — Creature — Human Pirate — 3/3 — mythic
Trample
When this creature enters, draw three cards, then discard two cards at random. If two cards that share a card type are discarded this way, put two +1/+1 counters on this creature.

## Generous Revival
{2}{W} — Sorcery — uncommon
Return target creature card with mana value 3 or less from your graveyard to the battlefield with an additional +1/+1 counter on it.
Flashback {4}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Midnight Arsonist
{3}{R} — Creature — Vampire — 3/2 — rare
When this creature enters, destroy up to X target artifacts without mana abilities, where X is the number of Vampires you control.

## One-Eyed Scarecrow
{3} — Artifact Creature — Scarecrow — 2/3 — common
Defender
Creatures with flying your opponents control get -1/-0.

## Detective's Phoenix
{2}{R} — Enchantment Creature — Phoenix — 2/2 — rare
Bestow—{R}, Collect evidence 6. (To pay this bestow cost, pay {R} and exile cards with total mana value 6 or greater from your graveyard.)
Flying, haste
Enchanted creature gets +2/+2 and has flying and haste.
You may cast this card from your graveyard using its bestow ability.

## Demonic Counsel
{1}{B} — Sorcery — rare
Search your library for a Demon card, reveal it, put it into your hand, then shuffle.
Delirium — If there are four or more card types among cards in your graveyard, instead search your library for any card, put it into your hand, then shuffle.

## Leonin Armorguard
{2}{G}{W} — Creature — Cat Soldier — 3/3 — common
When this creature enters, creatures you control get +1/+1 until end of turn.

## Void Maw
{4}{B}{B} — Creature — Horror — 4/5 — rare
Trample
If another creature would die, exile it instead.
Put a card exiled with this creature into its owner's graveyard: This creature gets +2/+2 until end of turn.

## Noose Constrictor
{1}{G} — Creature — Snake — 2/2 — uncommon
Reach
Discard a card: This creature gets +1/+1 until end of turn.

## Guild Feud
{5}{R} — Enchantment — rare
At the beginning of your upkeep, target opponent reveals the top three cards of their library, may put a creature card from among them onto the battlefield, then puts the rest into their graveyard. You do the same with the top three cards of your library. If two creatures are put onto the battlefield this way, those creatures fight each other.

## Dragonlord Atarka
{5}{R}{G} — Legendary Creature — Elder Dragon — 8/8 — mythic
Flying, trample
When Dragonlord Atarka enters, it deals 5 damage divided as you choose among any number of target creatures and/or planeswalkers your opponents control.

## Elegant Entourage
{3}{G} — Creature — Elf Druid — 4/4 — uncommon
Alliance — Whenever another creature you control enters, target creature other than this creature gets +1/+1 and gains trample until end of turn.

## Sheoldred // The True Scriptures
{3}{B}{B} — Legendary Creature — Phyrexian Praetor // Enchantment — Saga — 4/5 — mythic
Menace
When Sheoldred enters, each opponent sacrifices a nontoken creature or planeswalker of their choice.
{4}{B}: Exile Sheoldred, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery and only if an opponent has eight or more cards in their graveyard. // (As this Saga enters and after your draw step, add a lore counter.)
I — For each opponent, destroy up to one target creature or planeswalker that player controls.
II — Each opponent discards three cards, then mills three cards.
III — Put all creature cards from all graveyards onto the battlefield under your control. Exile this Saga, then return it to the battlefield (front face up).

## Careful Cultivation
{2}{G} — Enchantment — Aura — common
Enchant artifact or creature
As long as enchanted permanent is a creature, it gets +1/+3 and has reach and "{T}: Add {G}{G}."
Channel — {1}{G}, Discard this card: Create a 1/1 green Human Monk creature token with "{T}: Add {G}."

## Carnivorous Cultivator // Enroot
{1}{G} // {G} — Creature — Elf Warlock // Sorcery — 2/3 — rare
Deathtouch
This creature enters prepared.
Whenever this creature deals combat damage to a player, return target land card from your graveyard to your hand. // Search your library for a land card, put it into your graveyard, then shuffle.

## Sandals of Abdallah
{4} — Artifact — uncommon
{2}, {T}: Target creature gains islandwalk until end of turn. When that creature dies this turn, destroy this artifact. (A creature with islandwalk can't be blocked as long as defending player controls an Island.)

## Asmira, Holy Avenger
{2}{G}{W} — Legendary Creature — Human Cleric — 2/3 — rare
Flying
At the beginning of each end step, put a +1/+1 counter on Asmira for each creature put into your graveyard from the battlefield this turn.

## Vow of Wildness
{2}{G} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +3/+3, has trample, and can't attack you or planeswalkers you control.

## Didact Echo
{4}{U} — Creature — Spirit Cleric — 3/2 — common
When this creature enters, draw a card.
Descend 4 — This creature has flying as long as there are four or more permanent cards in your graveyard.

## Marble Priest
{5} — Artifact Creature — Cleric — 3/3 — uncommon
All Walls able to block this creature do so.
Prevent all combat damage that would be dealt to this creature by Walls.

## Theorix Charm
{U}{B} — Instant — uncommon
Choose one —
• Counter target noncreature spell unless its controller pays {2}.
• Target creature gets -2/-2 until end of turn.
• Mill three cards, then draw a card. (To mill three cards, put the top three cards of your library into your graveyard.)

## Companion of the Trials
{2}{W} — Creature — Bird Soldier — 2/2 — uncommon
Flying
{1}{W}: Untap target creature. Activate only if you control a Gideon planeswalker.

## Korozda Guildmage
{B}{G} — Creature — Elf Shaman — 2/2 — uncommon
{1}{B}{G}: Target creature gets +1/+1 and gains intimidate until end of turn. (It can't be blocked except by artifact creatures and/or creatures that share a color with it.)
{2}{B}{G}, Sacrifice a nontoken creature: Create X 1/1 green Saproling creature tokens, where X is the sacrificed creature's toughness.

## Overlord of the Hauntwoods
{3}{G}{G} — Enchantment Creature — Avatar Horror — 6/5 — mythic
Impending 4—{1}{G}{G} (If you cast this spell for its impending cost, it enters with four time counters and isn't a creature until the last is removed. At the beginning of your end step, remove a time counter from it.)
Whenever this permanent enters or attacks, create a tapped colorless land token named Everywhere that is every basic land type.

## Kinsbaile Skirmisher
{1}{W} — Creature — Kithkin Soldier — 2/2 — common
When this creature enters, target creature gets +1/+1 until end of turn.

## Drill-Skimmer
{4} — Artifact Creature — Thopter — 2/1 — common
Flying
This creature has shroud as long as you control another artifact creature. (It can't be the target of spells or abilities.)

## Accumulate Wisdom
{1}{U} — Instant — Lesson — uncommon
Look at the top three cards of your library. Put one of those cards into your hand and the rest on the bottom of your library in any order. Put each of those cards into your hand instead if there are three or more Lesson cards in your graveyard.

## Sunspring Expedition
{W} — Enchantment — common
Landfall — Whenever a land you control enters, you may put a quest counter on this enchantment.
Remove three quest counters from this enchantment and sacrifice it: You gain 8 life.

## Aven Flock
{4}{W} — Creature — Bird Soldier — 2/3 — common
Flying (This creature can't be blocked except by creatures with flying or reach.)
{W}: This creature gets +0/+1 until end of turn.

## Solve the Equation
{2}{U} — Sorcery — uncommon
Search your library for an instant or sorcery card, reveal it, put it into your hand, then shuffle.

## Jaxis, the Troublemaker
{3}{R} — Legendary Creature — Human Warrior — 2/3 — rare
{R}, {T}, Discard a card: Create a token that's a copy of another target creature you control. It gains haste and "When this token dies, draw a card." Sacrifice it at the beginning of the next end step. Activate only as a sorcery.
Blitz {1}{R} (If you cast this spell for its blitz cost, it gains haste and "When this creature dies, draw a card." Sacrifice it at the beginning of the next end step.)

## Tree of Redemption
{3}{G} — Creature — Plant — 0/13 — mythic
Defender
{T}: Exchange your life total with this creature's toughness.

## Tajuru Warcaller
{3}{G}{G} — Creature — Elf Warrior Ally — 2/1 — uncommon
Rally — Whenever this creature or another Ally you control enters, creatures you control get +2/+2 until end of turn.

## Pure // Simple
{1}{R}{G} // {1}{G}{W} — Sorcery // Sorcery — uncommon
Destroy target multicolored permanent. // Destroy all Auras and Equipment.

## Skarrgan Pit-Skulk
{G} — Creature — Human Warrior — 1/1 — common
Bloodthirst 1 (If an opponent was dealt damage this turn, this creature enters with a +1/+1 counter on it.)
Creatures with power less than this creature's power can't block it.

## Gloomlance
{3}{B}{B} — Sorcery — common
Destroy target creature. If that creature was green or white, its controller discards a card.

## Purphoros's Emissary
{3}{R} — Enchantment Creature — Ox — 3/3 — common
Bestow {6}{R} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.)
Menace (This creature can't be blocked except by two or more creatures.)
Enchanted creature gets +3/+3 and has menace.

## Roiling Waters
{5}{U}{U} — Sorcery — uncommon
Return up to two target creatures your opponents control to their owners' hands. Target player draws two cards.

## Embodiment of Spring
{U} — Creature — Elemental — 0/3 — common
{1}{G}, {T}, Sacrifice this creature: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Guul Draz Overseer
{4}{B}{B} — Creature — Vampire — 3/4 — rare
Flying
Landfall — Whenever a land you control enters, other creatures you control get +1/+0 until end of turn. If that land is a Swamp, those creatures get +2/+0 until end of turn instead.

## Timeline Culler
{B}{B} — Creature — Drix Warlock — 2/2 — uncommon
Haste
You may cast this card from your graveyard using its warp ability.
Warp—{B}, Pay 2 life. (You may cast this card from your hand or graveyard for its warp cost. If you do, exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Inga and Esika
{2}{G}{U} — Legendary Creature — Human God — 4/4 — rare
Creatures you control have vigilance and "{T}: Add one mana of any color. Spend this mana only to cast a creature spell."
Whenever you cast a creature spell, if three or more mana from creatures was spent to cast it, draw a card.

## Sauron, the Lidless Eye
{3}{B}{R} — Legendary Creature — Avatar Horror — 4/4 — mythic
When Sauron enters, gain control of target creature an opponent controls until end of turn. Untap it. It gains haste until end of turn.
{1}{B}{R}: Creatures you control get +2/+0 until end of turn. Each opponent loses 2 life.

## Aven Tactician
{4}{W} — Creature — Bird Soldier — 2/3 — common
Flying
When this creature enters, bolster 1. (Choose a creature with the least toughness among creatures you control and put a +1/+1 counter on it.)

## Keldon Arsonist
{2}{R} — Creature — Human Soldier — 1/1 — uncommon
{1}, Sacrifice two lands: Destroy target land.

## Staff of Compleation
{3} — Artifact — mythic
{T}, Pay 1 life: Destroy target permanent you own.
{T}, Pay 2 life: Add one mana of any color.
{T}, Pay 3 life: Proliferate.
{T}, Pay 4 life: Draw a card.
{5}: Untap this artifact.

## Caregiver
{W} — Creature — Human Cleric — 1/1 — common
{W}, Sacrifice a creature: Prevent the next 1 damage that would be dealt to any target this turn.

## Pharika's Mender
{3}{B}{G} — Creature — Gorgon — 4/3 — uncommon
When this creature enters, you may return target creature or enchantment card from your graveyard to your hand.

## Deliberate
{1}{U} — Instant — common
Scry 2, then draw a card.

## Unseen Walker
{1}{G} — Creature — Dryad — 1/1 — uncommon
Forestwalk (This creature can't be blocked as long as defending player controls a Forest.)
{1}{G}{G}: Target creature gains forestwalk until end of turn.

## Tangle Hulk
{5} — Artifact Creature — Phyrexian Beast — 5/3 — common
{2}{G}: Regenerate this creature.

## Grotesque Mutation
{1}{B} — Instant — common
Target creature gets +3/+1 and gains lifelink until end of turn. (Damage dealt by the creature also causes its controller to gain that much life.)

## The Black Breath
{2}{B} — Sorcery — common
Creatures your opponents control get -1/-1 until end of turn. The Ring tempts you.

## Saltwater Stalwart
{3}{U} — Creature — Merfolk Warrior — 2/4 — common
Whenever this creature deals damage to an opponent, target player draws a card.

## Taste of Paradise
{3}{G} — Sorcery — common
As an additional cost to cast this spell, you may pay {1}{G} any number of times.
You gain 3 life plus an additional 3 life for each additional {1}{G} you paid.

## Consul's Lieutenant
{W}{W} — Creature — Human Soldier — 2/1 — uncommon
First strike
Renown 1 (When this creature deals combat damage to a player, if it isn't renowned, put a +1/+1 counter on it and it becomes renowned.)
Whenever this creature attacks, if it's renowned, other attacking creatures you control get +1/+1 until end of turn.

## Chandra's Emberling
{2}{R} — Creature — Gremlin Elemental — 2/2 — common
Haste
Whenever you cast a noncreature spell, put a +1/+1 counter on this creature.

## Sure-Footed Infiltrator
{3}{U} — Creature — Merfolk Rogue — 2/3 — uncommon
Tap another untapped Rogue you control: This creature can't be blocked this turn.
Whenever this creature deals combat damage to a player, draw a card.

## Simic Guildmage
{G/U}{G/U} — Creature — Elf Wizard — 2/2 — uncommon
({G/U} can be paid with either {G} or {U}.)
{1}{G}: Move a +1/+1 counter from target creature onto another target creature with the same controller.
{1}{U}: Attach target Aura attached to a permanent to another permanent with the same controller.

## Ice Out
{1}{U}{U} — Instant — common
Bargain (You may sacrifice an artifact, enchantment, or token as you cast this spell.)
This spell costs {1} less to cast if it's bargained.
Counter target spell.

## Scytheclaw
{5} — Artifact — Equipment — rare
Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
Equipped creature gets +1/+1.
Whenever equipped creature deals combat damage to a player, that player loses half their life, rounded up.
Equip {3}

## Voracious Greatshark
{3}{U}{U} — Creature — Shark — 5/4 — rare
Flash (You may cast this spell any time you could cast an instant.)
When this creature enters, counter target artifact or creature spell.

## Isolation Cell
{4} — Artifact — uncommon
Whenever an opponent casts a creature spell, that player loses 2 life unless they pay {2}.

## Extortion
{3}{B}{B} — Sorcery — rare
Look at target player's hand and choose up to two cards from it. That player discards those cards.

## Chrome Prowler
{2}{U} — Artifact Creature — Phyrexian Cat — 3/2 — common
Flash
When this creature enters, tap target creature an opponent controls.

## Greasefang, Okiba Boss
{1}{W}{B} — Legendary Creature — Rat Pilot — 4/3 — rare
At the beginning of combat on your turn, return target Vehicle card from your graveyard to the battlefield. It gains haste. Return it to its owner's hand at the beginning of your next end step.

## Necrosynthesis
{1}{B} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has "Whenever another creature dies, put a +1/+1 counter on this creature."
When enchanted creature dies, look at the top X cards of your library, where X is its power. Put one of those cards into your hand and the rest on the bottom of your library in a random order.

## Neheb, the Eternal
{3}{R}{R} — Legendary Creature — Zombie Minotaur Warrior — 4/6 — mythic
Afflict 3 (Whenever this creature becomes blocked, defending player loses 3 life.)
At the beginning of each of your postcombat main phases, add {R} for each 1 life your opponents have lost this turn.

## Arc Trail
{1}{R} — Sorcery — uncommon
Arc Trail deals 2 damage to any target and 1 damage to any other target.

## Advanced Reconstruction
{3}{R} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.)
At the beginning of your first main phase, mill a card, then exile a card from your graveyard at random. You may play the exiled card this turn.
{1}{R}: Level 2
Whenever one or more cards leave your graveyard, this Class deals 2 damage to each opponent.
{1}{R}: Level 3
Spells you cast from anywhere other than your hand cost {2} less to cast.

## Mortician Beetle
{B} — Creature — Insect — 1/1 — common
Whenever a player sacrifices a creature, you may put a +1/+1 counter on this creature.

## Goblin Ruinblaster
{2}{R} — Creature — Goblin Shaman — 2/1 — uncommon
Kicker {R} (You may pay an additional {R} as you cast this spell.)
Haste
When this creature enters, if it was kicked, destroy target nonbasic land.

## Fog of Gnats
{B}{B} — Creature — Insect — 1/1 — common
Flying
{B}: Regenerate this creature.

## Searing Spear Askari
{2}{R} — Creature — Human Knight — 2/2 — common
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
{1}{R}: This creature gains menace until end of turn. (It can't be blocked except by two or more creatures.)

## Old Gnawbone
{5}{G}{G} — Legendary Creature — Dragon — 7/7 — mythic
Flying
Whenever a creature you control deals combat damage to a player, create that many Treasure tokens.

## Sunlit Hoplite
{1}{W} — Creature — Human Soldier — 2/1 — common
During your turn, this creature has first strike.
This creature gets +1/+0 as long as you control an Elspeth planeswalker.

## Frilled Cave-Wurm
{3}{U} — Creature — Salamander Wurm — 2/5 — common
Descend 4 — This creature gets +2/+0 as long as there are four or more permanent cards in your graveyard.

## Urza's Rage
{2}{R} — Instant — uncommon
Kicker {8}{R} (You may pay an additional {8}{R} as you cast this spell.)
This spell can't be countered.
Urza's Rage deals 3 damage to any target. If this spell was kicked, instead it deals 10 damage to that permanent or player and the damage can't be prevented.

## Amulet of Unmaking
{5} — Artifact — rare
{5}, {T}, Exile this artifact: Exile target artifact, creature, or land. Activate only as a sorcery.

## Return to the Sewers
{3}{U} — Instant — common
Target creature's owner puts it on their choice of the top or bottom of their library. You create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")

## Knollspine Invocation
{1}{R}{R} — Enchantment — rare
{X}, Discard a card with mana value X: This enchantment deals X damage to any target.

## Lively Dirge
{1}{B} — Sorcery — uncommon
Spree (Choose one or more additional costs.)
+ {1} — Search your library for a card, put it into your graveyard, then shuffle.
+ {2} — Return up to two creature cards with total mana value 4 or less from your graveyard to the battlefield.

## Stream of Acid
{2}{B}{B} — Sorcery — uncommon
Destroy target land or nonblack creature.

## Bonus Round
{1}{R}{R} — Sorcery — rare
Until end of turn, whenever a player casts an instant or sorcery spell, that player copies it and may choose new targets for the copy.

## Gaea's Might
{G} — Instant — common
Domain — Target creature gets +1/+1 until end of turn for each basic land type among lands you control.

## Savage Twister
{X}{R}{G} — Sorcery — uncommon
Savage Twister deals X damage to each creature.

## Brutal Nightstalker
{3}{B}{B} — Creature — Nightstalker — 3/2 — uncommon
When this creature enters, you may have target opponent discard a card.

## Hada Freeblade
{W} — Creature — Human Soldier Ally — 0/1 — uncommon
Whenever this creature or another Ally you control enters, you may put a +1/+1 counter on this creature.

## Plague Dogs
{4}{B} — Creature — Phyrexian Zombie Dog — 3/3 — uncommon
When this creature dies, all creatures get -1/-1 until end of turn.
{2}, Sacrifice this creature: Draw a card.

## Bake into a Pie
{2}{B}{B} — Instant — common
Destroy target creature. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Servant of Tymaret
{2}{B} — Creature — Zombie — 1/3 — common
Inspired — Whenever this creature becomes untapped, each opponent loses 1 life. You gain life equal to the life lost this way.
{2}{B}: Regenerate this creature.

## Guildpact Informant
{2}{U} — Creature — Faerie Rogue — 1/1 — common
Flying
Whenever this creature deals combat damage to a player or planeswalker, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Gluttonous Cyclops
{5}{R} — Creature — Cyclops — 5/4 — common
{5}{R}{R}: Monstrosity 3. (If this creature isn't monstrous, put three +1/+1 counters on it and it becomes monstrous.)

## Mobile Fort
{4} — Artifact Creature — Wall — 0/6 — uncommon
Defender (This creature can't attack.)
{3}: This creature gets +3/-1 until end of turn and can attack this turn as though it didn't have defender. Activate only once each turn.

## Razorclaw Bear
{2}{G}{G} — Creature — Bear — 3/3 — rare
Whenever this creature becomes blocked, it gets +2/+2 until end of turn.

## Filigree Racer
{3}{R} — Artifact — Vehicle — 5/5 — rare
When this Vehicle enters, you get {E}{E}{E}{E} (four energy counters).
Whenever this Vehicle attacks, you may pay {E}{E}. When you do, target instant or sorcery card in your graveyard gains jump-start until end of turn. (You may cast that card from your graveyard by discarding a card in addition to paying its other costs. Then exile it.)
Crew 1

## Elanor Gardner
{3}{G} — Legendary Creature — Halfling Scout — 2/4 — rare
When Elanor enters, create a Food token.
At the beginning of your end step, if you sacrificed a Food this turn, you may search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

## Silverquill Silencer
{W}{B} — Creature — Human Cleric — 3/2 — rare
As this creature enters, choose a nonland card name.
Whenever an opponent casts a spell with the chosen name, they lose 3 life and you draw a card.

## High Noon
{1}{W} — Enchantment — rare
Each player can't cast more than one spell each turn.
{4}{R}, Sacrifice this enchantment: It deals 5 damage to any target.

## Efreet Weaponmaster
{3}{U}{R}{W} — Creature — Efreet Monk — 4/3 — common
First strike
When this creature enters or is turned face up, another target creature you control gets +3/+0 until end of turn.
Morph {2}{U}{R}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Scepter of Dominance
{1}{W}{W} — Artifact — rare
{W}, {T}: Tap target permanent.

## Hunter's Axe
{G} — Artifact — Equipment — uncommon
Equipped creature gets +2/+0 and has "Whenever this creature attacks, it gains your choice of trample or deathtouch until end of turn."
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Not of This World
{7} — Kindred Instant — Eldrazi — uncommon
Counter target spell or ability that targets a permanent you control.
This spell costs {7} less to cast if it targets a spell or ability that targets a creature you control with power 7 or greater.

## Shadowed Caravel
{2} — Artifact — Vehicle — 2/2 — rare
Whenever a creature you control explores, put a +1/+1 counter on this Vehicle.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Trail of Crumbs
{1}{G} — Enchantment — uncommon
When this enchantment enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Whenever you sacrifice a Food, you may pay {1}. If you do, look at the top two cards of your library. You may reveal a permanent card from among them and put it into your hand. Put the rest on the bottom of your library in any order.

## Resplendent Marshal
{1}{W}{W} — Creature — Angel Warrior — 3/3 — mythic
Flying
When this creature enters or dies, you may exile another creature card from your graveyard. When you do, put a +1/+1 counter on each creature you control other than this creature that shares a creature type with the exiled card.

## Nahiri's Machinations
{1}{W} — Enchantment — uncommon
At the beginning of combat on your turn, target creature you control gains indestructible until end of turn.
{1}{R}: This enchantment deals 1 damage to target blocking creature.

## Rathi Fiend
{3}{B} — Creature — Phyrexian Horror Mercenary — 2/2 — uncommon
When this creature enters, each player loses 3 life.
{3}, {T}: Search your library for a Mercenary permanent card with mana value 3 or less, put it onto the battlefield, then shuffle.

## Maelstrom Muse
{1}{U}{U/R}{R} — Creature — Djinn Wizard — 2/4 — uncommon
Flying
Whenever this creature attacks, the next instant or sorcery spell you cast this turn costs {X} less to cast, where X is this creature's power as this ability resolves.

## Cerebral Download
{4}{U} — Instant — uncommon
Surveil X, where X is the number of artifacts you control. Then draw three cards. (To surveil X, look at the top X cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Tandem Tactics
{1}{W} — Instant — common
Up to two target creatures each get +1/+2 until end of turn. You gain 2 life.

## Planar Birth
{1}{W} — Sorcery — rare
Return all basic land cards from all graveyards to the battlefield tapped under their owners' control.

## Boots of Speed
{R} — Artifact — Equipment — common
Equipped creature gets +1/+0 and has haste.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Dig Up the Body
{2}{B} — Instant — common
Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell.)
Mill two cards, then you may return a creature card from your graveyard to your hand. (To mill a card, put the top card of your library into your graveyard.)

## Comforting Counsel
{1}{G} — Enchantment — rare
Whenever you gain life, put a growth counter on this enchantment.
As long as there are five or more growth counters on this enchantment, creatures you control get +3/+3.

## Bruse Tarl, Roving Rancher
{2}{R}{W} — Legendary Creature — Human Warrior — 4/3 — rare
Oxen you control have double strike.
Whenever Bruse Tarl enters or attacks, exile the top card of your library. If it's a land card, create a 2/2 white Ox creature token. Otherwise, you may cast it until the end of your next turn.

## Glowing One
{2}{G} — Creature — Zombie Mutant — 2/2 — uncommon
Deathtouch
Whenever this creature deals combat damage to a player, they get four rad counters.
Whenever a player mills a nonland card, you gain 1 life.

## Mind Spring
{X}{U}{U} — Sorcery — rare
Draw X cards.

## Contact Other Plane
{3}{U} — Instant — common
Roll a d20.
1—9 | Draw two cards.
10—19 | Scry 2, then draw two cards.
20 | Scry 3, then draw three cards.

## Dominion Infiltration
{X}{R}{R}{R} — Sorcery — rare
Choose X target creatures your opponents control. For each of them, create a token that's a copy of that creature, except it has changeling. Those tokens gain haste. Exile those tokens at the beginning of the next end step. (They're every creature type.)

## Shieldmage Elder
{5}{W} — Creature — Human Cleric Wizard — 2/3 — uncommon
Tap two untapped Clerics you control: Prevent all damage target creature would deal this turn.
Tap two untapped Wizards you control: Prevent all damage target spell would deal this turn.

## Anrakyr the Traveller
{4}{B} — Legendary Artifact Creature — Necron — 4/4 — rare
Lord of the Pyrrhian Legions — Whenever Anrakyr the Traveller attacks, you may cast an artifact spell from your hand or graveyard by paying life equal to its mana value rather than paying its mana cost.

## Willow-Wind
{4}{U} — Creature — Elemental — 3/4 — common
Flying
When this creature enters, scry 2.

## Predator's Gambit
{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+1.
Enchanted creature has intimidate as long as its controller controls no other creatures. (It can't be blocked except by artifact creatures and/or creatures that share a color with it.)

## Sakashima the Impostor
{2}{U}{U} — Legendary Creature — Human Rogue — 3/1 — rare
You may have Sakashima the Impostor enter as a copy of any creature on the battlefield, except its name is Sakashima the Impostor, it's legendary in addition to its other types, and it has "{2}{U}{U}: Return Sakashima the Impostor to its owner's hand at the beginning of the next end step."

## Mold Folk
{1}{B} — Creature — Fungus Warrior — 1/1 — common
Lifelink
Mold Harvest — {1}, Sacrifice another creature or an artifact: Put a +1/+1 counter on this creature.

## Oviya, Automech Artisan
{3}{G} — Legendary Creature — Human Artificer — 1/2 — rare
Each creature that's attacking one of your opponents has trample.
{G}, {T}: You may put a creature or Vehicle card from your hand onto the battlefield. If you put an artifact onto the battlefield this way, put two +1/+1 counters on it.

## Pursuit of Flight
{1}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2 and has "{U}: This creature gains flying until end of turn."

## Kor Outfitter
{W}{W} — Creature — Kor Soldier — 2/2 — common
When this creature enters, you may attach target Equipment you control to target creature you control.

## Connive // Concoct
{2}{U/B}{U/B} // {3}{U}{B} — Sorcery // Sorcery — rare
Gain control of target creature with power 2 or less. // Surveil 3, then return a creature card from your graveyard to the battlefield.

## Karn, Scion of Urza
{4} — Legendary Planeswalker — Karn — mythic
+1: Reveal the top two cards of your library. An opponent chooses one of them. Put that card into your hand and exile the other with a silver counter on it.
−1: Put a card you own with a silver counter on it from exile into your hand.
−2: Create a 0/0 colorless Construct artifact creature token with "This token gets +1/+1 for each artifact you control."

## Advancing the Spirit
{2}{G} — Enchantment — uncommon
When this enchantment enters, draw a card.
You may pay {0} rather than pay the power-up cost of the first power-up ability you activate during each of your turns.

## Stark Industries Executive
{R} — Creature — Human Advisor — 1/2 — common
{2}, {T}: Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Mind Swords
{1}{B} — Sorcery — common
If you control a Swamp, you may sacrifice a creature rather than pay this spell's mana cost.
Each player exiles two cards from their hand.

## Seeker of Sunlight
{G} — Creature — Merfolk Scout — 1/1 — common
{2}{G}: This creature explores. Activate only as a sorcery. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Lightshell Duo
{3}{U} — Creature — Rat Otter — 3/4 — common
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Kotori, Pilot Prodigy
{1}{W}{U} — Legendary Creature — Moonfolk Pilot — 2/4 — mythic
Vehicles you control have crew 2.
At the beginning of combat on your turn, target artifact creature you control gains lifelink and vigilance until end of turn.

## Thoughtcast
{4}{U} — Sorcery — common
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.)
Draw two cards.

## Kíli the Resourceful
{1}{W} — Legendary Creature — Dwarf Scout — 1/2 — rare
Storied (If you control three or more artifacts, legendaries, and/or Sagas, you have an enduring story for the rest of the game.)
As long as you have an enduring story, you may pay {0} rather than pay the equip cost of the first equip ability you activate each turn.
Whenever another Dwarf or Equipment you control enters, draw a card. This ability triggers only once each turn.

## Draconian Cylix
{3} — Artifact — rare
{2}, {T}, Discard a card at random: Regenerate target creature.

## Meletis Charlatan
{2}{U} — Creature — Human Wizard — 2/3 — rare
{2}{U}, {T}: The controller of target instant or sorcery spell copies it. That player may choose new targets for the copy.

## Reality Ripple
{1}{U} — Instant — common
Target artifact, creature, or land phases out. (While it's phased out, it's treated as though it doesn't exist. It phases in before its controller untaps during their next untap step.)

## Tenacity
{3}{W} — Instant — uncommon
Creatures you control get +1/+1 and gain lifelink until end of turn. Untap those creatures. (Damage dealt by those creatures also causes you to gain that much life.)

## Preacher of the Schism
{2}{B} — Creature — Vampire Cleric — 2/4 — rare
Deathtouch
Whenever this creature attacks the player with the most life or tied for most life, create a 1/1 white Vampire creature token with lifelink.
Whenever this creature attacks while you have the most life or are tied for most life, you draw a card and you lose 1 life.

## I'm a Doctor, Not a . . .
{G} — Instant — common
Put a +1/+1 counter on target creature you control. Untap it. Until end of turn, it gets +1/+1 and becomes a Doctor. (It loses all other creature types.)

## Warden of Evos Isle
{2}{U} — Creature — Bird Wizard — 2/2 — uncommon
Flying
Creature spells with flying you cast cost {1} less to cast.

## Heroic Charge
{2}{W}{W} — Instant — common
Kicker {1}{R} (You may pay an additional {1}{R} as you cast this spell.)
Creatures you control get +2/+1 until end of turn. If this spell was kicked, those creatures also gain trample until end of turn.

## Moonrise Cleric
{1}{W/B}{W/B} — Creature — Bat Cleric — 2/3 — common
Flying
Whenever this creature attacks, you gain 1 life.

## Sage's Reverie
{3}{W} — Enchantment — Aura — uncommon
Enchant creature
When this Aura enters, draw a card for each Aura you control that's attached to a creature.
Enchanted creature gets +1/+1 for each Aura you control that's attached to a creature.

## Temur Battlecrier
{G}{U}{R} — Creature — Orc Ranger — 4/3 — rare
During your turn, spells you cast cost {1} less to cast for each creature you control with power 4 or greater.

## Cranial Archive
{2} — Artifact — uncommon
{2}, Exile this artifact: Target player shuffles their graveyard into their library. Draw a card.

## Gadrak, the Crown-Scourge
{2}{R} — Legendary Creature — Dragon — 5/4 — rare
Flying
Gadrak can't attack unless you control four or more artifacts.
At the beginning of your end step, create a Treasure token for each nontoken creature that died this turn. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Wall of Putrid Flesh
{2}{B} — Creature — Wall — 2/4 — uncommon
Defender (This creature can't attack.)
Protection from white
Prevent all damage that would be dealt to this creature by enchanted creatures.

## Collective Nightmare
{2}{B} — Instant — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Target creature gets -3/-3 until end of turn.

## Dream Twist
{U} — Instant — common
Target player mills three cards.
Flashback {1}{U} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Seasoned Marshal
{2}{W}{W} — Creature — Human Soldier — 2/2 — uncommon
Whenever this creature attacks, you may tap target creature.

## Ripples of Potential
{1}{U} — Instant — rare
Proliferate, then choose any number of permanents you control that had a counter put on them this way. Those permanents phase out. (To proliferate, choose any number of permanents and/or players, then give each another counter of each kind already there. Treat phased-out permanents and anything attached to them as though they don't exist until their controller's next turn.)

## Void Grafter
{1}{G}{U} — Creature — Eldrazi Drone — 2/4 — uncommon
Devoid (This card has no color.)
Flash (You may cast this spell any time you could cast an instant.)
When this creature enters, another target creature you control gains hexproof until end of turn.

## Temporal Machinations
{2}{U} — Sorcery — common
Return target creature to its owner's hand. If you control an artifact, draw a card.

## Lairwatch Giant
{5}{W} — Creature — Giant Warrior — 5/3 — common
This creature can block an additional creature each combat.
Whenever this creature blocks two or more creatures, it gains first strike until end of turn.

## Water Tribe Rallier
{1}{W} — Creature — Human Soldier Ally — 2/2 — uncommon
Waterbend {5}: Look at the top four cards of your library. You may reveal a creature card with power 3 or less from among them and put it into your hand. Put the rest on the bottom of your library in a random order. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.)

## Bomat Bazaar Barge
{4} — Artifact — Vehicle — 5/5 — uncommon
When this Vehicle enters, draw a card.
Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

## Liliana, Dreadhorde General
{4}{B}{B} — Legendary Planeswalker — Liliana — mythic
Whenever a creature you control dies, draw a card.
+1: Create a 2/2 black Zombie creature token.
−4: Each player sacrifices two creatures of their choice.
−9: Each opponent chooses a permanent they control of each permanent type and sacrifices the rest.

## Yellow Scarves Cavalry
{1}{R} — Creature — Human Soldier — 1/1 — common
Horsemanship (This creature can't be blocked except by creatures with horsemanship.)
This creature can't block.

## Ripclaw Wrangler
{3}{B} — Artifact — Vehicle — 4/3 — common
When this Vehicle enters, each opponent discards a card.
Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

## Unite the Coalition
{2}{W}{U}{B}{R}{G} — Instant — rare
Choose five. You may choose the same mode more than once.
• Target permanent phases out.
• Target player draws a card.
• Exile target player's graveyard.
• Unite the Coalition deals 2 damage to any target.
• Destroy target artifact or enchantment.

## Goldmeadow Lookout
{3}{W} — Creature — Kithkin Spellshaper — 2/2 — uncommon
{W}, {T}, Discard a card: Create a 1/1 white Kithkin Soldier creature token named Goldmeadow Harrier. It has "{W}, {T}: Tap target creature."

## Trinket Mage
{2}{U} — Creature — Human Wizard — 2/2 — common
When this creature enters, you may search your library for an artifact card with mana value 1 or less, reveal that card, put it into your hand, then shuffle.

## The First Eruption
{2}{R} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — This Saga deals 1 damage to each creature without flying.
II — Add {R}{R}.
III — Sacrifice a Mountain. If you do, this Saga deals 3 damage to each creature.

## Slingshot Goblin
{2}{R} — Creature — Goblin — 2/2 — common
{R}, {T}: This creature deals 2 damage to target blue creature.

## Professor of Symbology
{1}{W} — Creature — Kor Cleric — 2/1 — uncommon
When this creature enters, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.)

## Yavimaya Sapherd
{2}{G} — Creature — Fungus — 2/2 — common
When this creature enters, create a 1/1 green Saproling creature token.

## Cruel Celebrant
{W}{B} — Creature — Vampire — 1/2 — uncommon
Whenever this creature or another creature or planeswalker you control dies, each opponent loses 1 life and you gain 1 life.

## New Horizons
{2}{G} — Enchantment — Aura — common
Enchant land
When this Aura enters, put a +1/+1 counter on target creature you control.
Enchanted land has "{T}: Add two mana of any one color."

## Overseer of Vault 76
{2}{W} — Legendary Creature — Human Advisor — 3/3 — rare
First Contact — Whenever Overseer of Vault 76 or another creature you control with power 3 or less enters, put a quest counter on Overseer of Vault 76.
At the beginning of combat on your turn, you may remove three quest counters from among permanents you control. When you do, put a +1/+1 counter on each creature you control and they gain vigilance until end of turn.

## Waxmane Baku
{2}{W} — Creature — Spirit — 2/2 — common
Whenever you cast a Spirit or Arcane spell, you may put a ki counter on this creature.
{1}, Remove X ki counters from this creature: Tap X target creatures.

## Gatekeeper of Malakir
{B}{B} — Creature — Vampire Warrior — 2/2 — uncommon
Kicker {B} (You may pay an additional {B} as you cast this spell.)
When this creature enters, if it was kicked, target player sacrifices a creature of their choice.

## Anodet Lurker
{5} — Artifact Creature — Construct — 3/3 — common
When this creature dies, you gain 3 life.

## Mob Lookout
{1}{U/B} — Creature — Human Rogue Villain — 0/3 — common
When this creature enters, target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

## Kulrath Zealot
{5}{R} — Creature — Elemental Warrior — 6/5 — common
When this creature enters, exile the top card of your library. Until the end of your next turn, you may play that card.
Basic landcycling {1}{R} ({1}{R}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Guilty Conscience
{W} — Enchantment — Aura — common
Enchant creature
Whenever enchanted creature deals damage, this Aura deals that much damage to that creature.

## Springjaw Trap
{1} — Artifact — common
Flash
{4}, {T}, Sacrifice this artifact: It deals 3 damage to any target.

## Gallant Citizen
{G/W}{G/W} — Creature — Human Citizen — 1/1 — common
When this creature enters, draw a card.

## Aeromoeba
{3}{U} — Creature — Elemental Beast — 2/4 — common
Flying
Discard a card: Switch this creature's power and toughness until end of turn.

## Valakut Invoker
{2}{R} — Creature — Human Shaman — 2/3 — common
{8}: This creature deals 3 damage to any target.

## Rebellious Strike
{1}{W} — Instant — common
Target creature gets +3/+0 until end of turn.
Draw a card.

## Seedguide Ash
{4}{G} — Creature — Treefolk Druid — 4/4 — uncommon
When this creature dies, you may search your library for up to three Forest cards, put them onto the battlefield tapped, then shuffle.

## Preordain
{U} — Sorcery — common
Scry 2, then draw a card. (To scry 2, look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Endurance Bobblehead
{3} — Artifact — Bobblehead — uncommon
{T}: Add one mana of any color.
{3}, {T}: Up to X target creatures you control get +1/+0 and gain indestructible until end of turn, where X is the number of Bobbleheads you control as you activate this ability. Activate only as a sorcery.

## Scuttling Sliver
{2}{U} — Creature — Sliver Trilobite — 2/2 — uncommon
Sliver creatures you control have "{2}: Untap this creature."

## Memoricide
{3}{B} — Sorcery — rare
Choose a nonland card name. Search target player's graveyard, hand, and library for any number of cards with that name and exile them. Then that player shuffles.

## Quark, Humble Proprietor
{2}{R} — Legendary Creature — Ferengi Rogue — 1/2 — mythic
You can't sacrifice Treasure tokens.
At the beginning of each upkeep, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Kunoros, Hound of Athreos
{1}{W}{B} — Legendary Creature — Dog — 3/3 — rare
Vigilance, menace, lifelink
Creature cards in graveyards can't enter the battlefield.
Players can't cast spells from graveyards.

## Voracious Vampire
{2}{B} — Creature — Vampire Knight — 2/2 — common
Menace
When this creature enters, target Vampire you control gets +1/+1 and gains menace until end of turn.

## Access Denied
{3}{U}{U} — Instant — rare
Counter target spell. Create X 1/1 colorless Thopter artifact creature tokens with flying, where X is that spell's mana value.

## The Modern Age // Vector Glider
{1}{U} — Enchantment — Saga // Enchantment Creature — Spirit — common
(As this Saga enters and after your draw step, add a lore counter.)
I, II — Draw a card, then discard a card.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Flying

## Crawling Sensation
{2}{G} — Enchantment — uncommon
At the beginning of your upkeep, you may mill two cards. (You may put the top two cards of your library into your graveyard.)
Whenever one or more land cards are put into your graveyard from anywhere for the first time each turn, create a 1/1 green Insect creature token.

## Cynical Loner
{1}{B} — Creature — Human Survivor — 3/1 — uncommon
This creature can't be blocked by Glimmers.
Survival — At the beginning of your second main phase, if this creature is tapped, you may search your library for a card, put it into your graveyard, then shuffle.

## Moonhold
{2}{R/W} — Instant — uncommon
Target player can't play lands this turn if {R} was spent to cast this spell and can't cast creature spells this turn if {W} was spent to cast this spell. (Do both if {R}{W} was spent.)

## Wolverine, Claws Out
{3}{G} — Legendary Creature — Mutant Berserker Hero — 2/5 — rare
You may have Wolverine assign his combat damage as though he weren't blocked.
Whenever a Mutant you control attacks, double its power until end of turn.

## Llanowar Sentinel
{2}{G} — Creature — Elf — 2/3 — common
When this creature enters, you may pay {1}{G}. If you do, search your library for a card named Llanowar Sentinel, put that card onto the battlefield, then shuffle.

## Flunk
{1}{B} — Instant — uncommon
Target creature gets -X/-X until end of turn, where X is 7 minus the number of cards in that creature's controller's hand.

## Decoction Module
{2} — Artifact — uncommon
Whenever a creature you control enters, you get {E} (an energy counter).
{4}, {T}: Return target creature you control to its owner's hand.

## Sign in Blood
{B}{B} — Sorcery — common
Target player draws two cards and loses 2 life.

## Noggle Robber
{1}{R/G}{R/G} — Creature — Noggle Rogue — 3/3 — uncommon
When this creature enters or dies, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Alaundo the Seer
{2}{G}{U} — Legendary Creature — Human Shaman — 3/5 — rare
{T}: Draw a card, then exile a card from your hand and put a number of time counters on it equal to its mana value. It gains "When the last time counter is removed from this card, if it's exiled, you may cast it without paying its mana cost. If you cast a creature spell this way, it gains haste until end of turn." Then remove a time counter from each other card you own in exile.

## Jousting Dummy
{2} — Artifact Creature — Scarecrow Knight — 2/1 — common
{3}: This creature gets +1/+0 until end of turn.

## Bladewing the Risen
{3}{B}{B}{R}{R} — Legendary Creature — Zombie Dragon — 4/4 — uncommon
Flying
When Bladewing enters, you may return target Dragon permanent card from your graveyard to the battlefield.
{B}{R}: Dragon creatures get +1/+1 until end of turn.

## Thorough Investigation
{2}{W} — Enchantment — rare
Whenever you attack, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Whenever you sacrifice a Clue, venture into the dungeon. (Enter the first room or advance to the next room.)

## Woodland Guidance
{3}{G} — Sorcery — uncommon
Return target card from your graveyard to your hand. Clash with an opponent. If you win, untap all Forests you control. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)
Exile Woodland Guidance.

## Surge of Zeal
{R} — Instant — common
Radiance — Target creature and each other creature that shares a color with it gain haste until end of turn.

## Seven Dwarves
{1}{R} — Creature — Dwarf — 2/2 — common
This creature gets +1/+1 for each other creature named Seven Dwarves you control.
A deck can have up to seven cards named Seven Dwarves.

## Electrify
{3}{R} — Instant — common
Electrify deals 4 damage to target creature.

## Vantress Gargoyle
{1}{U} — Artifact Creature — Gargoyle — 5/4 — rare
Flying
This creature can't attack unless defending player has seven or more cards in their graveyard.
This creature can't block unless you have four or more cards in hand.
{T}: Each player mills a card.

## Hypersonic Dragon
{3}{U}{R} — Creature — Dragon — 4/4 — rare
Flying, haste
You may cast sorcery spells as though they had flash. (You may cast them any time you could cast an instant.)

## Compulsion
{1}{U} — Enchantment — uncommon
{1}{U}, Discard a card: Draw a card.
{1}{U}, Sacrifice this enchantment: Draw a card.

## Chromatic Orrery
{7} — Legendary Artifact — mythic
You may spend mana as though it were mana of any color.
{T}: Add {C}{C}{C}{C}{C}.
{5}, {T}: Draw a card for each color among permanents you control.

## Clear
{1}{W} — Instant — uncommon
Destroy target enchantment.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Treasure Keeper
{4} — Artifact Creature — Construct — 3/3 — uncommon
When this creature dies, reveal cards from the top of your library until you reveal a nonland card with mana value 3 or less. You may cast that card without paying its mana cost. Put all revealed cards not cast this way on the bottom of your library in a random order.

## Skywarp Skaab
{3}{U}{U} — Creature — Zombie Drake — 2/5 — common
Flying
When this creature enters, you may exile two creature cards from your graveyard. If you do, draw a card.

## Cori Mountain Stalwart
{1}{R}{W} — Creature — Human Monk — 3/3 — uncommon
Flurry — Whenever you cast your second spell each turn, this creature deals 2 damage to each opponent and you gain 2 life.

## Open Communications
{U} — Sorcery — common
Draw a card.
Beam me up {2}{U} (You may cast this card from your graveyard for {2}{U} if you also return a creature you control to its owner's hand. Then exile this spell.)

## Fire-Omen Crane
{3}{R}{R} — Creature — Bird Spirit — 3/3 — uncommon
Flying (This creature can't be blocked except by creatures with flying or reach.)
Whenever this creature attacks, it deals 1 damage to target creature an opponent controls.

## Ghost Quarter
(no cost) — Land — uncommon
{T}: Add {C}.
{T}, Sacrifice this land: Destroy target land. Its controller may search their library for a basic land card, put it onto the battlefield, then shuffle.

## Rhox Oracle
{4}{G} — Creature — Rhino Monk — 4/2 — common
When this creature enters, draw a card.

## Wirefly Hive
{3} — Artifact — uncommon
{3}, {T}: Flip a coin. If you win the flip, create a 2/2 colorless Insect artifact creature token with flying named Wirefly. If you lose the flip, destroy all permanents named Wirefly.

## Ultra Magnus, Tactician // Ultra Magnus, Armored Carrier
{4}{R}{G}{W} — Legendary Artifact Creature — Robot // Legendary Artifact — Vehicle — 7/7 — mythic
More Than Meets the Eye {2}{R}{G}{W} (You may cast this card converted for {2}{R}{G}{W}.)
Ward {2}
Whenever Ultra Magnus attacks, you may put an artifact creature card from your hand onto the battlefield tapped and attacking. If you do, convert Ultra Magnus at end of combat. // Living metal (During your turn, this Vehicle is also a creature.)
Haste
Formidable — Whenever Ultra Magnus attacks, attacking creatures you control gain indestructible until end of turn. If those creatures have total power 8 or greater, convert Ultra Magnus.

## Moonsnare Specialist
{3}{U} — Creature — Human Ninja — 2/2 — common
Ninjutsu {2}{U} ({2}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.)
When this creature enters, return up to one target creature to its owner's hand.

## Bolt of Keranos
{1}{R}{R} — Sorcery — common
Bolt of Keranos deals 3 damage to any target. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Falkenrath Torturer
{2}{B} — Creature — Vampire — 2/1 — common
Sacrifice a creature: This creature gains flying until end of turn. If the sacrificed creature was a Human, put a +1/+1 counter on this creature.

## Pitchstone Wall
{2}{R} — Creature — Wall — 2/5 — uncommon
Defender (This creature can't attack.)
Whenever you discard a card, you may sacrifice this creature. If you do, return the discarded card from your graveyard to your hand.

## The Eternal Wanderer
{4}{W}{W} — Legendary Planeswalker — rare
No more than one creature can attack The Eternal Wanderer each combat.
+1: Exile up to one target artifact or creature. Return that card to the battlefield under its owner's control at the beginning of that player's next end step.
0: Create a 2/2 white Samurai creature token with double strike.
−4: For each player, choose a creature that player controls. Each player sacrifices all creatures they control not chosen this way.

## Foreboding Statue // Forsaken Thresher
{3} — Artifact Creature — Construct // Artifact Creature — Construct — 1/2 — uncommon
{T}: Add one mana of any color. Put an omen counter on this creature.
At the beginning of your end step, if there are three or more omen counters on this creature, untap it, then transform it. // At the beginning of your first main phase, add one mana of any color.

## Thraben Exorcism
{1}{W} — Instant — common
Exile target Spirit, creature with disturb, or enchantment.

## Teferi, Druid of Argoth
{2}{G}{G}{G} — Legendary Creature — Human Druid — 3/4 — rare
Flash
Creature cards you own that aren't on the battlefield have flash.
Each opponent can cast spells only any time they could cast a sorcery.

## Elven Chorus
{3}{G} — Enchantment — rare
You may look at the top card of your library any time.
You may cast creature spells from the top of your library.
Creatures you control have "{T}: Add one mana of any color."

## Elda, Conjurer of Spectacle
{2}{G}{W} — Legendary Creature — Human Wizard — 2/2 — rare
The first nonlegendary creature spell you cast each turn has demonstrate. (When you cast that spell, you may copy it. If you do, choose an opponent to also copy it. Each copy becomes a token.)

## Chaosphere
{2}{R} — World Enchantment — rare
Creatures with flying can block only creatures with flying.
Creatures without flying have reach. (They can block creatures with flying.)

## Tenacious Drone
{1}{B} — Artifact Creature — Borg — 2/1 — common
When this creature dies, create a 1/1 colorless Borg artifact creature token.

## Hall of Storm Giants
(no cost) — Land — rare
If you control two or more other lands, this land enters tapped.
{T}: Add {U}.
{5}{U}: Until end of turn, this land becomes a 7/7 blue Giant creature with ward {3}. It's still a land. (Whenever it becomes the target of a spell or ability an opponent controls, counter it unless that player pays {3}.)

## Grim Captain's Call
{2}{B} — Sorcery — uncommon
Return a Pirate card from your graveyard to your hand, then do the same for Vampire, Dinosaur, and Merfolk.

## Grappling Hook
{4} — Artifact — Equipment — rare
Equipped creature has double strike.
Whenever equipped creature attacks, you may have target creature block it this turn if able.
Equip {4}

## Guardian of Pilgrims
{1}{W} — Creature — Spirit Cleric — 2/2 — common
When this creature enters, target creature gets +1/+1 until end of turn.

## Hellspark Elemental
{1}{R} — Creature — Elemental — 3/1 — uncommon
Trample, haste
At the beginning of the end step, sacrifice this creature.
Unearth {1}{R} ({1}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Verduran Enchantress
{1}{G}{G} — Creature — Human Druid — 0/2 — rare
Whenever you cast an enchantment spell, you may draw a card.

## Last Caress
{2}{B} — Sorcery — common
Target player loses 1 life and you gain 1 life.
Draw a card.

## Cateran Persuader
{B}{B} — Creature — Human Mercenary — 2/1 — common
{1}, {T}: Search your library for a Mercenary permanent card with mana value 1 or less, put it onto the battlefield, then shuffle.

## Kalastria Healer
{1}{B} — Creature — Vampire Cleric Ally — 1/2 — common
Rally — Whenever this creature or another Ally you control enters, each opponent loses 1 life and you gain 1 life.

## Endrider Spikespitter
{3}{R} — Creature — Human Mercenary — 3/4 — uncommon
Reach
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
Max speed — At the beginning of your upkeep, exile the top card of your library. You may play that card this turn.

## Ovalchase Daredevil
{3}{B} — Creature — Human Pilot — 4/2 — uncommon
Whenever an artifact you control enters, you may return this card from your graveyard to your hand.

## Suture Priest
{1}{W} — Creature — Phyrexian Cleric — 1/1 — common
Whenever another creature you control enters, you may gain 1 life.
Whenever a creature an opponent controls enters, you may have that player lose 1 life.

## Reaper's Scythe
{2}{B} — Artifact — Equipment — rare
Job select
At the beginning of your end step, put a soul counter on this Equipment for each player who lost life this turn.
Equipped creature gets +1/+1 for each soul counter on this Equipment and is an Assassin in addition to its other types.
Death Sickle — Equip {2}

## Frantic Inventory
{1}{U} — Instant — common
Draw a card, then draw cards equal to the number of cards named Frantic Inventory in your graveyard.

## Thing Swing
{3}{G} — Instant — common
This spell costs {2} less to cast if it targets a Hero you control.
Target creature you control deals damage equal to twice its power to target creature an opponent controls.

## Defiant Greatmaw
{2}{G} — Creature — Hippo — 4/5 — uncommon
When this creature enters, put two -1/-1 counters on target creature you control.
Whenever you put one or more -1/-1 counters on this creature, remove a -1/-1 counter from another target creature you control.

## Master Biomancer
{2}{G}{U} — Creature — Elf Wizard — 2/4 — mythic
Each other creature you control enters with a number of additional +1/+1 counters on it equal to this creature's power and as a Mutant in addition to its other types.

## Zidane, Tantalus Thief
{3}{R}{W} — Legendary Creature — Human Mutant Scout — 3/3 — uncommon
When Zidane enters, gain control of target creature an opponent controls until end of turn. Untap it. It gains lifelink and haste until end of turn.
Whenever an opponent gains control of a permanent from you, you create a Treasure token.

## Bog Badger
{2}{G} — Creature — Badger — 3/3 — common
Kicker {B} (You may pay an additional {B} as you cast this spell.)
When this creature enters, if it was kicked, creatures you control gain menace until end of turn. (A creature with menace can't be blocked except by two or more creatures.)

## Locke Cole
{1}{U}{B} — Legendary Creature — Human Rogue — 2/3 — uncommon
Deathtouch, lifelink
Whenever Locke Cole deals combat damage to a player, draw a card, then discard a card.

## Sisters of Stone Death
{4}{B}{B}{G}{G} — Legendary Creature — Gorgon — 7/5 — rare
{G}: Target creature blocks Sisters of Stone Death this turn if able.
{B}{G}: Exile target creature blocking or blocked by Sisters of Stone Death.
{2}{B}: Put a creature card exiled with Sisters of Stone Death onto the battlefield under your control.

## Bilbo's Gambit
{1}{W} — Instant — rare
Gift a Treasure (You may promise an opponent a gift as you cast this spell. If you do, they create a Treasure token before its other effects. It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Return target spell to its owner's hand. If the gift was promised, players can't cast spells this turn.

## Raving Dead
{4}{B} — Creature — Zombie — 2/6 — rare
Deathtouch
At the beginning of combat on your turn, choose an opponent at random. This creature attacks that player this combat if able.
Whenever this creature deals combat damage to a player, that player loses half their life, rounded down.

## Ravenhill Flock
{3}{U} — Creature — Bird — 1/2 — uncommon
Flying
Whenever you draw a card, put a +1/+1 counter on this creature.

## Blight Keeper
{B} — Creature — Bat Imp — 1/1 — common
Flying
{7}{B}, {T}, Sacrifice this creature: Target opponent loses 4 life and you gain 4 life.

## Onward // Victory
{2}{R} // {2}{W} — Instant // Sorcery — uncommon
Target creature gets +X/+0 until end of turn, where X is its power. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Target creature gains double strike until end of turn.

## Shielded by Faith
{1}{W}{W} — Enchantment — Aura — rare
Enchant creature
Enchanted creature has indestructible.
Whenever a creature enters, you may attach this Aura to that creature.

## Spike Cannibal
{1}{B}{B} — Creature — Spike — 0/0 — uncommon
This creature enters with a +1/+1 counter on it.
When this creature enters, move all +1/+1 counters from all creatures onto it.
