# Tagging sheet: cycle-016

Read `docs/tagger-brief.md` first. Tag every card below. The cards' current tags are deliberately not shown.

## How Alex tags (his examples and reasoning)

== Elvish Mystic
is: ramp, tap-ability
needs: -
why: Anything readable from Scryfall data (green, creature, Elf) needs no tag. Doesn't need anything specific to be good. tap-ability might matter for cards that untap creatures.

== Unsummon
is: bounce, interaction
needs: -
why: Interaction is a broad parent category for anything that lets you interact with your opponent; removal, bounce, counterspell and so on are its subcategories. A creature that cares about committing crimes might care about interaction.

== Hardbristle Bandit
is: ramp, tap-ability, fixing, crime
needs: interaction
why: crime = a card that cares about committing crimes. Several crime cards in one deck make sense. Not required, but the engine should think "this person has a mana dork, their deck may want another mana dork"; same for landfall and so on. Matching isn't only is-to-needs: it can also be is-to-is or needs-to-needs.

== Grave Titan
is: wincon, tokens, attack-trigger, etb
needs: -
why: Being expensive, it does get better with ramp or ways to delay the game, but that shouldn't be a tag on every expensive card. Synergy evaluation should be able to use criteria other than tags, read from Scryfall characteristics (here: mana value).

== Graf Rats
is: transform
needs: ?
why: Open question: cards that need one specific other card, or other dynamic rules, should be able to say "this does not work unless you have that card or those characteristics". Trinket Mage can't just care about artifacts; it needs an artifact with mana value 1 or less. The engine should pull that from Scryfall data.

== Beetle, Legacy Criminal
is: graveyard-ability, counters, buff, evasion-granting
needs: discard, mill, saboteur
why: Beetle, Legacy Criminal has an ability you can use from the graveyard. It gives things counters, it generally can buff your creatures, and it grants evasion which a card like Scroll Thief benefits from. It works well with self-discard effects that let you filter it into the graveyard, it's nice when you mill it into the graveyard, and it can go well with the aforementioned Scroll Thief (the saboteur tag).

== Chromatic Lantern
is: ramp, fixing
needs: multicolor
why: Unsure if the payoff makes sense here. But basically the engine should be able to recognize that Chromatic Lantern's strength is that it completely fixes your colors and lets you do whatever you want with your mana, making it great for five color decks paying lots of greedy costs. Maybe the engine can be capable of drawing that conclusion for Chromatic Lantern without having heavy-multicolor as a tag per se, you tell me what makes the most sense there.

## Tags that already exist (use these names when the idea is the same)

**Is-tags and roles**
- `tokens`: Creates creature tokens. A card that only makes Treasure, Food, Clues and the like is `sacrifice` fodder, not a token maker (cycle 006).
- `counters`: Puts +1/+1 counters on creatures.
- `graveyard`: Fills your own graveyard (computed since cycle 006): mill, surveil, looting and other discard outlets, cycling, dredge. Not making the opponent discard, and not graveyard hate.
- `artifacts`: Makes artifact tokens (Treasure, Clue, Food, Map...). Artifact cards are computed; only tag non-artifact cards that make artifacts.
- `enchantments`: Makes enchantment tokens or returns enchantments. Enchantment cards are computed.
- `lifegain`: Gains life (including lifelink and Food).
- `spells`: Copies or casts extra instants/sorceries. Instant and sorcery cards are computed.
- `equipment`: Makes or fetches Equipment. Equipment cards are computed.
- `vehicles`: Makes or fetches Vehicles. Vehicle cards are computed.
- `snow`: Is a snow permanent or makes snow mana (snow type line is not computed yet).
- `discard`: Your own discard outlets (computed): rummaging, looting, discard costs. Cycling discards only itself and has its own tag (cycle 006).
- `poison`: Infect/toxic/poison-counter cards (computed from text). Need: corrupted and poison payoffs.
- `venture`: Venture into the dungeon / initiative (computed). Need: dungeon-completion payoffs.
- `morph`: Face-down cards: morph, megamorph, disguise, manifest, cloak (computed). Need: face-down/turned-face-up payoffs.
- `scry`: Scry sources (computed). Surveil is not scry (cycle 006): a card that says "whenever you surveil" asks for has:card+surveil.
- `kicker`: Kicker cards (computed). Need: kicked-spell payoffs.
- `explore`: Explore cards (computed). Need: explore payoffs.
- `adventure`: Adventure cards (computed). Need: adventure payoffs.
- `reanimation`: Effects that put creature cards from a graveyard onto the battlefield (computed). Need: self-entomb/discard-a-fatty payoffs that want reanimation.
- `minus-counters`: Cards that put -1/-1 counters (computed). Need: -1/-1 counter payoffs (not +1/+1 counters).
- `heroic`: Noncreature spells/Auras that target or enchant your own creature (computed). Need: heroic / 'becomes the target' payoffs.
- `energy`: Gives energy (computed). A card that only spends energy supplies none (cycle 007).
- `lessons`: Lesson cards (computed). Need: learn payoffs.
- `x-spells`: Spells with {X} in their cost (computed). Need: X-spell payoffs.
- `oil`: Oil-counter cards (computed). Need: oil payoffs.
- `connive`: Connive cards (computed). Need: connive payoffs.
- `planeswalkers`: Planeswalker cards (computed). Need: planeswalker payoffs.
- `second-spell`: Cheap instants/sorceries, MV 2 or less (computed). Need: second-spell-each-turn payoffs.
- `colorless-mana`: Sources of {C}: lands/rocks producing colorless, Eldrazi Spawn/Scion makers (computed). Need: cards with {C} in the cost.
- `high-toughness`: A real backside (computed since cycle 007): toughness above power and either 4 or more, or at least twice the power (1/4, 2/4, 0/3). Not a 1/2 or a 4/5.
- `fliers`: Creatures with flying (computed). Need: flier payoffs.
- `mill`: Cards that mill (computed). Need: payoffs for cards in graveyards from milling.
- `interaction`: Parent tag: anything that interacts with the opponent's cards (removal, burn, counterspell, sweeper, bounce, tapper, opp-discard). Computed from its children.
- `bounce`: Returns opposing permanents or spells to hand (computed).
- `tapper`: Taps a target permanent (computed).
- `opp-discard`: Makes an opponent discard (computed).
- `tap-ability`: Creature with an activated ability that costs {T} (computed). Cards that untap your creatures should need this tag.
- `attack-trigger`: Creature with a 'whenever this attacks' trigger (computed).
- `etb`: Permanent with an enters trigger (computed). Need: flicker, bounce-your-own and copy effects.
- `transform`: Transforming or melding card (computed).
- `crime`: Cares about committing crimes (computed from text; such cards also need interaction).
- `wincon`: Can win the game by itself if unanswered (curated).
- `steal`: Takes control of an opponent's permanent, for a turn or for good. A kind of interaction.
- `sac-outlet`: Sacrifices your own creature or permanent on demand (computed). An outlet for artifacts only does not count (cycle 006).
- `mana-sink`: A permanent with a reusable ability costing five or more mana, or X: something to spend spare mana on late.
- `speed`: Has "Start your engines!" or a max speed ability. Speed cards want each other in a fast deck.
- `graveyard-ability`: Does something from your own graveyard: cast from there (flashback, escape, disturb), returns by itself (unearth, embalm), or has an ability that works there (Beetle, Legacy Criminal).
- `evasion-granting`: Gives another creature a way past blockers: flying, menace, can't be blocked and the like.
- `saboteur`: A creature with a "whenever this deals combat damage to a player" payoff (Scroll Thief).
- `buff`: Makes your creatures bigger, for a turn or for good: pump, +1/+1 counters on another creature, anthems.
- `death-trigger`: A creature that leaves value behind when it dies or leaves the battlefield. The best thing to sacrifice.
- `opp-exile`: Puts the opponent's cards into exile: exile removal, graveyard exile, ingest.
- `proliferate`: Proliferates: adds one more of each counter already there.
- `plot`: Has Plot or cares about plotted cards. Plot cards want each other.
- `food`: Creates Food tokens.
- `ring`: "The Ring tempts you" cards and Ring-bearer payoffs. They want each other.
- `cast-from-exile`: Lets you play cards from exile: impulse draw, foretell, plot.
- `auras`: Aura cards. (computed)
- `cycling`: Cards with cycling of any kind. (computed)
- `treasure`: Makes Treasure tokens. (computed)
- `defender`: Creatures with defender. (computed)
- `gold`: Multicolored nonland cards. (computed)
- `colorless`: A colorless nonland card: nothing colored in its cost, or devoid (computed).
- `untap`: Untaps your own creature or permanent on demand (computed; not a threaten effect).
- `flash`: Something to do on the opponent's turn: an instant, or a card with flash (computed).
- `activated-ability`: A creature with an ability you pay mana to use (computed; not a mana ability).
- `dice`: Rolls dice (computed).
- `counter-giver`: Puts +1/+1 counters on creatures other than itself (computed): on target or each creature, support, bolster, mentor, graft, modular, proliferate, moving counters.
- `time-counters`: Carries time counters (computed): suspend, vanishing, fading, impending, or text that puts time counters on itself.
- `clues`: Makes Clue tokens or investigates (computed).
- `blood`: Makes Blood tokens (computed).
- `prepare`: A creature with a prepare spell: while it is prepared you may cast a copy of that spell (computed).
- `opp-mill`: Mills an opponent (computed).
- `modal`: An instant or sorcery that has you choose modes (computed).
- `day-night`: Has daybound or nightbound, or turns day to night (computed). Several in one deck flip together.
- `attacks-alone`: Rewards a creature attacking alone: exalted and 'attacks alone' triggers (computed).
- `drain`: Makes an opponent lose life without an attack getting through: 'loses N life', damage aimed at a player (computed). One-shot effects are light suppliers.
- `top-manipulation`: Sets up the top of your library without drawing it: scry, surveil, 'in any order', a card put back from hand (computed). A single small scry is a light supplier.
- `extra-draw`: Draws you cards beyond the one each turn gives (computed from 'draw a card' and the like). A draw that happens once is a light supplier; one that repeats is a full one.
- `charge-counters`: An artifact that runs on charge counters (computed from the words).
- `death-payoff`: Rewards creatures dying or being sacrificed, whoever they are ('whenever a creature dies', 'whenever you sacrifice a creature'; computed).
- `empty-hand`: Wants your hand empty or nearly so: hellbent, "no cards in hand" (computed from the words). Like with like.
- `removal`: Kills, exiles, bounces or neutralizes opposing permanents.
- `burn`: Deals direct damage.
- `card-advantage`: Draws, looks at or generates extra cards.
- `fixing`: Helps cast other colors (nonland: any-color mana, land search). Multicolor lands are computed.
- `ramp`: Adds mana or extra lands.
- `evasion`: Hard to block beyond keywords (can't be blocked, trample-matters). Flying, menace, shadow etc. are computed from keywords.
- `combat-trick`: Instant-speed pump or protection.
- `recursion`: Returns cards from the graveyard.
- `counterspell`: Counters spells.
- `sweeper`: Hits many creatures at once.
- `tutor`: Searches the library for a nonland card.

**Needs** (also: `tribe-<type>` or `tribe-<a>|<b>`, `devotion-<color>`, `card:Card_Name`, `has:type+mv<=N`)
- `sacrifice`: Fodder of any kind to sacrifice: tokens, Treasure, Food, creatures that die well. A card that says "sacrifice a creature" asks for `tokens` and `death-trigger` instead (cycle 006).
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
- `removal`: Removal that kills ("whenever a creature an opponent controls dies"); supplied by the removal role.
- `noncreature`: Noncreature spells of any kind: instants, sorceries, Auras, Equipment, artifacts (prowess, "whenever you cast a noncreature spell"). A card that says "instant or sorcery" asks for `spells` instead.

**Parents**: removal → interaction, burn → interaction, counterspell → interaction, sweeper → interaction, bounce → interaction, tapper → interaction, opp-discard → interaction, steal → interaction

## Cards (60)

== Command the Stage
{2}{R} — Sorcery — uncommon
Create a 2/2 colorless Wizard Soldier creature token named Cadet, then put a +1/+1 counter on each other Wizard token you control. / At the beginning of each upkeep, if an opponent was dealt noncombat damage last turn, return this card from your graveyard to your hand.

== Loxodon Gatekeeper
{2}{W}{W} — Creature — Elephant Soldier — 2/3 — rare
Artifacts, creatures, and lands your opponents control enter tapped.

== Sandsteppe War Riders
{3}{G} — Creature — Human Warrior — 4/4 — rare
Trample / At the beginning of combat on your turn, bolster X, where X is the number of differently named artifact tokens you control. (Choose a creature with the least toughness among creatures you control and put X +1/+1 counters on it.)

== Soothing of Sméagol
{1}{U} — Instant — common
Return target nontoken creature to its owner's hand. The Ring tempts you.

== Prosperous Thief
{2}{U} — Creature — Human Ninja — 3/2 — uncommon
Ninjutsu {1}{U} ({1}{U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.) / Whenever one or more Ninja or Rogue creatures you control deal combat damage to a player, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

== Ultra Magnus, Tactician // Ultra Magnus, Armored Carrier
{4}{R}{G}{W} — Legendary Artifact Creature — Robot // Legendary Artifact — Vehicle — 7/7 — mythic
More Than Meets the Eye {2}{R}{G}{W} (You may cast this card converted for {2}{R}{G}{W}.) / Ward {2} / Whenever Ultra Magnus attacks, you may put an artifact creature card from your hand onto the battlefield tapped and attacking. If you do, convert Ultra Magnus at end of combat. // Living metal (During your turn, this Vehicle is also a creature.) / Haste / Formidable — Whenever Ultra Magnus attacks, attacking creatures you control gain indestructible until end of turn. If those creatures have total power 8 or greater, convert Ultra Magnus.

== Lutri, Pauper Otter
{3}{U/R}{U/R} — Legendary Creature — Elemental Otter — 3/4 — rare
Companion — Your starting deck contains no cards with a silver, gold, orange, or purple expansion symbol. (If this card is your chosen companion, you may put it into your hand from outside the game for {3} as a sorcery.) / When Lutri, Pauper Otter enters the battlefield, discard your hand, then draw three cards.

== Thran War Machine
{4} — Artifact Creature — Construct — 4/5 — uncommon
Echo {4} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.) / This creature attacks each combat if able.

== Sinuous Benthisaur
{5}{U} — Creature — Dinosaur — 4/4 — uncommon
When this creature enters, look at the top X cards of your library, where X is the number of Caves you control plus the number of Cave cards in your graveyard. Put two of those cards into your hand and the rest on the bottom of your library in a random order.

== Nyota Uhura, Communications
{2}{U} — Legendary Creature — Human Officer — 2/4 — rare
Hailing Frequencies — As Nyota Uhura enters, choose a number between 0 and 10. / Open a Channel — Whenever an opponent casts a spell with mana value equal to the chosen number, you draw a card.

== Casey Jones, Asphalt Hooligan
{2}{R} — Legendary Creature — Human Berserker — 2/2 — rare
Double strike (This creature deals both first-strike and regular combat damage.) / {4}: Double Casey Jones's power until end of turn. Any player may activate this ability.

== Sheltered by Ghosts
{1}{W} — Enchantment — Aura — uncommon
Enchant creature you control / When this Aura enters, exile target nonland permanent an opponent controls until this Aura leaves the battlefield. / Enchanted creature gets +1/+0 and has lifelink and ward {2}.

== Luxknight Breacher
{3}{W} — Creature — Human Knight — 2/2 — common
This creature enters with a +1/+1 counter on it for each other creature and/or artifact you control.

== Gideon Jura
{3}{W}{W} — Legendary Planeswalker — Gideon — mythic
+2: During target opponent's next turn, creatures that player controls attack Gideon Jura if able. / −2: Destroy target tapped creature. / 0: Until end of turn, Gideon Jura becomes a 6/6 Human Soldier creature that's still a planeswalker. Prevent all damage that would be dealt to him this turn.

== Runewing
{3}{U} — Creature — Bird — 2/2 — common
Flying / When this creature dies, draw a card.

== Coffin Queen
{2}{B} — Creature — Zombie Wizard — 1/1 — rare
You may choose not to untap this creature during your untap step. / {2}{B}, {T}: Put target creature card from a graveyard onto the battlefield under your control. When this creature becomes untapped or you lose control of this creature, exile that creature.

== Grizzly Bears
{1}{G} — Creature — Bear — 2/2 — common
(no rules text)

== Ethereal Valkyrie
{4}{W}{U} — Creature — Spirit Angel — 4/4 — rare
Flying / Whenever this creature enters or attacks, draw a card, then exile a card from your hand face down. It becomes foretold. Its foretell cost is its mana cost reduced by {2}. (On a later turn, you may cast it for its foretell cost, even if this creature has left the battlefield.)

== War-Name Aspirant
{1}{R} — Creature — Human Warrior — 2/1 — uncommon
Raid — This creature enters with a +1/+1 counter on it if you attacked this turn. / This creature can't be blocked by creatures with power 1 or less.

== Arashin War Beast
{5}{G}{G} — Creature — Beast — 6/6 — uncommon
Whenever this creature deals combat damage to one or more blocking creatures, manifest the top card of your library. (Put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

== Savage Swipe
{G} — Sorcery — common
Target creature you control gets +2/+2 until end of turn if its power is 2. Then it fights target creature you don't control. (Each deals damage equal to its power to the other.)

== Hunger of the Howlpack
{G} — Instant — common
Put a +1/+1 counter on target creature. / Morbid — Put three +1/+1 counters on that creature instead if a creature died this turn.

== Nimble Mongoose
{G} — Creature — Mongoose — 1/1 — common
Shroud (This creature can't be the target of spells or abilities.) / Threshold — This creature gets +2/+2 as long as there are seven or more cards in your graveyard.

== Bone Shredder
{2}{B} — Creature — Phyrexian Minion — 1/1 — uncommon
Flying / Echo {2}{B} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.) / When this creature enters, destroy target nonartifact, nonblack creature.

== Raised by Wolves
{3}{G}{G} — Enchantment — Aura — uncommon
Enchant creature / When this Aura enters, create two 2/2 green Wolf creature tokens. / Enchanted creature gets +1/+1 for each Wolf you control.

== Chaos Wand
{3} — Artifact — rare
{4}, {T}: Target opponent exiles cards from the top of their library until they exile an instant or sorcery card. You may cast that card without paying its mana cost. Then put the exiled cards that weren't cast this way on the bottom of that library in a random order.

== Nylea's Emissary
{3}{G} — Enchantment Creature — Cat — 3/3 — uncommon
Bestow {5}{G} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.) / Trample / Enchanted creature gets +3/+3 and has trample.

== Hexbane Tortoise
{2}{G} — Creature — Turtle — 3/2 — common
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.) / Enlist (As this creature attacks, you may tap a nonattacking creature you control without summoning sickness. When you do, add its power to this creature's until end of turn.)

== Azorius Herald
{2}{W} — Creature — Spirit — 2/1 — uncommon
This creature can't be blocked. / When this creature enters, you gain 4 life. / When this creature enters, sacrifice it unless {U} was spent to cast it.

== Hexgold Halberd
{1}{R} — Artifact — Equipment — uncommon
For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.) / During your turn, equipped creature has first strike and trample. / Equip {2}{R}

== Call the Skybreaker
{5}{U/R}{U/R} — Sorcery — rare
Create a 5/5 blue and red Elemental creature token with flying. / Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

== Shimmering Efreet
{2}{U} — Creature — Efreet — 2/2 — uncommon
Flying / Phasing (This phases in or out before you untap during each of your untap steps. While it's phased out, it's treated as though it doesn't exist.) / Whenever this creature phases in, target creature phases out. (It phases in before its controller untaps during their next untap step.)

== Desolation Prowler
{1}{B} — Creature — Wolf — 2/2 — uncommon
Pay 2 life: This creature gets +2/+2 until end of turn. Activate only once each turn.

== Sea-Dasher Octopus
{1}{U}{U} — Creature — Octopus — 2/2 — rare
Mutate {1}{U} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.) / Flash / Whenever this creature deals combat damage to a player, draw a card.

== Family Reunion
{1}{W} — Instant — common
Choose one — / • Creatures you control get +1/+1 until end of turn. / • Creatures you control gain hexproof until end of turn. (They can't be the targets of spells or abilities your opponents control.)

== Alania, Divergent Storm
{3}{U}{R} — Legendary Creature — Otter Wizard — 3/5 — rare
Whenever you cast a spell, if it's the first instant spell, the first sorcery spell, or the first Otter spell other than Alania you've cast this turn, you may have target opponent draw a card. If you do, copy that spell. You may choose new targets for the copy.

== Everybody Lives!
{1}{W} — Instant — rare
All creatures gain hexproof and indestructible until end of turn. Players gain hexproof until end of turn. Players can't lose life this turn and players can't lose the game or win the game this turn.

== Tolarian Winds
{1}{U} — Instant — common
Discard all the cards in your hand, then draw that many cards.

== Trial of Knowledge
{3}{U} — Enchantment — uncommon
When this enchantment enters, draw three cards, then discard a card. / When a Cartouche you control enters, return this enchantment to its owner's hand.

== Tragic Banshee
{4}{B} — Creature — Spirit — 5/3 — uncommon
Morbid — When this creature enters, target creature an opponent controls gets -1/-1 until end of turn. If a creature died this turn, that creature gets -13/-13 until end of turn instead.

== Ascending Aven
{2}{U}{U} — Creature — Bird Soldier — 3/2 — common
Flying / This creature can block only creatures with flying. / Morph {2}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

== Letter of Acceptance
{3} — Artifact — common
{T}: Add one mana of any color. / {2}, {T}, Sacrifice this artifact: Draw a card.

== Warren Weirding
{1}{B} — Kindred Sorcery — Goblin — common
Target player sacrifices a creature of their choice. If a Goblin is sacrificed this way, that player creates two 1/1 black Goblin Rogue creature tokens, and those tokens gain haste until end of turn.

== Earthen Arms
{1}{G} — Sorcery — common
Put two +1/+1 counters on target permanent. / Awaken 4—{6}{G} (If you cast this spell for {6}{G}, also put four +1/+1 counters on target land you control and it becomes a 0/0 Elemental creature with haste. It's still a land.)

== Muraganda Eldrazi
{4}{W} — Creature — Eldrazi Dinosaur — 6/5 — rare
Devoid (This card has no color.) / Deworded (This creature counts as having no abilities.) / When you cast this spell, put a primeval counter on target creature. (A creature with a primeval counter loses all abilities and can't gain abilities.)

== Giant Space Amoeba
{4}{U} — Creature — Germ — 3/3 — rare
Flying / Whenever this creature attacks, target creature defending player controls gets -3/-0 until end of turn, then create a token that's a copy of this creature.

== Pestilent Kathari
{2}{B} — Creature — Bird Warrior — 1/1 — common
Flying / Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.) / {2}{R}: This creature gains first strike until end of turn.

== Warbringer
{3}{R} — Creature — Orc Berserker — 3/3 — uncommon
Dash costs you pay cost {2} less (as long as this creature is on the battlefield). / Dash {2}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

== Yargle, Glutton of Urborg
{4}{B} — Legendary Creature — Frog Spirit — 9/3 — uncommon
(no rules text)

== Albino Troll
{1}{G} — Creature — Troll — 3/3 — uncommon
Echo {1}{G} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.) / {1}{G}: Regenerate this creature.

== Kashi-Tribe Reaver
{3}{G} — Creature — Snake Warrior — 3/2 — uncommon
Whenever this creature deals combat damage to a creature, tap that creature and it doesn't untap during its controller's next untap step. / {1}{G}: Regenerate this creature.

== Lotus Cobra
{1}{G} — Creature — Snake — 2/1 — rare
Landfall — Whenever a land you control enters, add one mana of any color.

== Abiding Grace
{2}{W} — Enchantment — uncommon
At the beginning of your end step, choose one — / • You gain 1 life. / • Return target creature card with mana value 1 from your graveyard to the battlefield.

== Realmwalker
{2}{G} — Creature — Shapeshifter — 2/3 — rare
Changeling (This card is every creature type.) / As this creature enters, choose a creature type. / You may look at the top card of your library any time. / You may cast creature spells of the chosen type from the top of your library.

== Moon-Circuit Hacker
{1}{U} — Enchantment Creature — Human Ninja — 2/1 — common
Ninjutsu {U} ({U}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand tapped and attacking.) / Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card unless this creature entered this turn.

== Dread Fugue
{B} — Sorcery — uncommon
Cleave {2}{B} (You may cast this spell for its cleave cost. If you do, remove the words in square brackets.) / Target player reveals their hand. You choose a nonland card from it [with mana value 2 or less]. That player discards that card.

== Phantom Flock
{3}{W}{W} — Creature — Bird Soldier Spirit — 0/0 — common
Flying / This creature enters with three +1/+1 counters on it. / If damage would be dealt to this creature, prevent that damage. Remove a +1/+1 counter from this creature.

== Vorpal Sword
{B} — Artifact — Equipment — rare
Equipped creature gets +2/+0 and has deathtouch. / {5}{B}{B}{B}: Until end of turn, this Equipment gains "Whenever equipped creature deals combat damage to a player, that player loses the game." / Equip {B}{B}

== Thwart the Grave
{4}{B}{B} — Sorcery — uncommon
This spell costs {1} less to cast for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.) / Return target creature card and up to one target Cleric, Rogue, Warrior, or Wizard creature card from your graveyard to the battlefield.

== Swampbenders
{4}{G}{G} — Creature — Human Druid Ally — */* — rare
Swampbenders's power and toughness are each equal to the number of Swamps on the battlefield. / Lands you control are Swamps in addition to their other types.
