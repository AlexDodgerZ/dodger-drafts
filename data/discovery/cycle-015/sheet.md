# Tagging sheet: cycle-015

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

== No-Regrets Egret
{1}{U} — Creature — Bird Scout — 2/2 — rare
Flying / Any time you could mulligan and No-Regrets Egret is in your hand, you may reveal No-Regrets Egret. If you do, look at the top two cards of your library. (Put those cards back in the same order. You can still mulligan.)

== Abiding Grace
{2}{W} — Enchantment — uncommon
At the beginning of your end step, choose one — / • You gain 1 life. / • Return target creature card with mana value 1 from your graveyard to the battlefield.

== Deadly Riposte
{1}{W} — Instant — common
Deadly Riposte deals 3 damage to target tapped creature and you gain 2 life.

== Grizzled Outcasts // Krallenhorde Wantons
{4}{G} — Creature — Human Werewolf // Creature — Werewolf — 4/4 — common
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

== Luxknight Breacher
{3}{W} — Creature — Human Knight — 2/2 — common
This creature enters with a +1/+1 counter on it for each other creature and/or artifact you control.

== Huatli's Snubhorn
{1}{W} — Creature — Dinosaur — 2/2 — common
Vigilance (Attacking doesn't cause this creature to tap.)

== Meddling Youths
{3}{R}{W} — Creature — Human Detective — 4/5 — uncommon
Haste / Whenever you attack with three or more creatures, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

== Ashiok, Nightmare Weaver
{1}{U}{B} — Legendary Planeswalker — Ashiok — mythic
+2: Exile the top three cards of target opponent's library. / −X: Put a creature card with mana value X exiled with Ashiok onto the battlefield under your control. That creature is a Nightmare in addition to its other types. / −10: Exile all cards from all opponents' hands and graveyards.

== Smuggler's Buggy
{4} — Artifact — Vehicle — 5/5 — rare
Hideaway 4 (When this artifact enters, look at the top four cards of your library, exile one face down, then put the rest on the bottom in a random order.) / Whenever this Vehicle deals combat damage to a player, you may cast the exiled card without paying its mana cost. If you do, return this Vehicle to its owner's hand. / Crew 2

== Fearless Pup
{R} — Creature — Wolf — 1/1 — common
First strike / Boast — {2}{R}: This creature gets +2/+0 until end of turn. (Activate only if this creature attacked this turn and only once each turn.)

== Alexios, Deimos of Kosmos
{3}{R} — Legendary Creature — Human Berserker — 4/4 — uncommon
Trample / Alexios attacks each combat if able, can't be sacrificed, and can't attack its owner. / At the beginning of each player's upkeep, that player gains control of Alexios, untaps it, and puts a +1/+1 counter on it. It gains haste until end of turn.

== Gilded Scuttler
{2}{U} — Artifact Creature — Crab — 1/3 — common
This creature can't be blocked. / When this creature enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

== Rhox Pummeler
{5}{G} — Creature — Rhino Soldier — 6/3 — common
This creature enters with a shield counter on it. (If it would be dealt damage or destroyed, remove a shield counter from it instead.) / This creature has trample as long as it has a shield counter on it.

== Borrowed Grace
{2}{W} — Instant — common
Escalate {1}{W} (Pay this cost for each mode chosen beyond the first.) / Choose one or both — / • Creatures you control get +2/+0 until end of turn. / • Creatures you control get +0/+2 until end of turn.

== Johann, Apprentice Sorcerer
{2}{U}{R} — Legendary Creature — Human Wizard Sorcerer — 2/5 — uncommon
You may look at the top card of your library any time. / Once each turn, you may cast an instant or sorcery spell from the top of your library. (You still pay its costs. Timing rules still apply.)

== Blanchwood Prowler
{1}{G} — Creature — Elemental — 1/1 — common
When this creature enters, mill three cards. You may put a land card from among the cards milled this way into your hand. If you don't, put a +1/+1 counter on this creature. (To mill a card, put the top card of your library into your graveyard.)

== Shimmering Efreet
{2}{U} — Creature — Efreet — 2/2 — uncommon
Flying / Phasing (This phases in or out before you untap during each of your untap steps. While it's phased out, it's treated as though it doesn't exist.) / Whenever this creature phases in, target creature phases out. (It phases in before its controller untaps during their next untap step.)

== Dire Fleet Interloper
{3}{B} — Creature — Human Pirate — 2/2 — common
Menace / When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

== Ravenous Squirrel
{B/G} — Creature — Squirrel — 1/1 — uncommon
Whenever you sacrifice an artifact or creature, put a +1/+1 counter on this creature. / {1}{B}{G}, Sacrifice an artifact or creature: You gain 1 life and draw a card.

== Seismic Tutelage
{3}{G} — Enchantment — Aura — rare
Enchant creature / When this Aura enters, put a +1/+1 counter on enchanted creature. / Whenever enchanted creature attacks, double the number of +1/+1 counters on it.

== Skyship Plunderer
{1}{U} — Creature — Human Pirate — 2/1 — uncommon
Flying / Whenever this creature deals combat damage to a player, for each kind of counter on target permanent or player, give that permanent or player another counter of that kind.

== T'Pol, Vulcan Representative
{4}{U} — Legendary Creature — Vulcan Scientist — 4/3 — uncommon
When T'Pol enters, tap target creature an opponent controls and put two stun counters on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

== Pharika's Disciple
{3}{G} — Creature — Centaur Warrior — 2/3 — common
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.) / Renown 1 (When this creature deals combat damage to a player, if it isn't renowned, put a +1/+1 counter on it and it becomes renowned.)

== Hightide Hermit
{4}{U} — Creature — Crab — 4/4 — common
Defender / When this creature enters, you get {E}{E}{E}{E} (four energy counters). / Pay {E}{E}: This creature can attack this turn as though it didn't have defender.

== Gatstaf Shepherd // Gatstaf Howler
{1}{G} — Creature — Human Werewolf // Creature — Werewolf — 2/2 — uncommon
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.) / At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

== Slithering Shade
{B} — Creature — Shade — 0/1 — uncommon
Defender (This creature can't attack.) / {B}: This creature gets +1/+1 until end of turn. / Hellbent — This creature can attack as though it didn't have defender as long as you have no cards in hand.

== Bolrac-Clan Basher
{4}{R}{R} — Creature — Cyclops Warrior — 3/2 — uncommon
Double strike, trample / Disguise {3}{R}{R} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

== Refocus
{1}{U} — Instant — common
Untap target creature. / Draw a card.

== Mardu Scout
{R}{R} — Creature — Goblin Scout — 3/1 — common
Dash {1}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

== Hedonist's Trove
{5}{B}{B} — Enchantment — rare
When this enchantment enters, exile target opponent's graveyard. / You may play lands from among cards exiled with this enchantment. / You may cast spells from among cards exiled with this enchantment. You can't cast more than one spell this way each turn.

== Lightning Berserker
{R} — Creature — Human Berserker — 1/1 — uncommon
{R}: This creature gets +1/+0 until end of turn. / Dash {R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

== Hellfire Mongrel
{2}{R} — Creature — Elemental Dog — 2/2 — uncommon
At the beginning of each opponent's upkeep, if that player has two or fewer cards in hand, this creature deals 2 damage to that player.

== Condescend
{X}{U} — Instant — uncommon
Counter target spell unless its controller pays {X}. Scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

== Smuggler's Copter
{2} — Artifact — Vehicle — 3/3 — rare
Flying / Whenever this Vehicle attacks or blocks, you may draw a card. If you do, discard a card. / Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

== Squealing Devil
{1}{R} — Creature — Devil — 2/1 — uncommon
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.) / When this creature enters, you may pay {X}. If you do, target creature gets +X/+0 until end of turn. / When this creature enters, sacrifice it unless {B} was spent to cast it.

== Blurry Visionary
{3}{U} — Creature — Human Wizard — 3/2 — rare
When Blurry Visionary enters the battlefield, look at the top two cards of your library and put them back-to-back in the same sleeve with either card in front. They become a modal double-faced card for the rest of the game. Then put that card into your hand. (You can play either face of that double-faced card. Make sure to reset it when the game ends.)

== Violent Outburst
{1}{R}{G} — Instant — common
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.) / Creatures you control get +1/+0 until end of turn.

== Skyclave Plunder
{4}{U} — Sorcery — uncommon
Look at the top X cards of your library, where X is three plus the number of creatures in your party. Put three of those cards into your hand and the rest on the bottom of your library in a random order. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

== Serra's Guardian
{4}{W}{W} — Creature — Angel — 5/5 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.) / Vigilance (Attacking doesn't cause this creature to tap.) / Other creatures you control have vigilance.

== Gisela, Blade of Goldnight
{4}{R}{W}{W} — Legendary Creature — Angel — 5/5 — mythic
Flying, first strike / If a source would deal damage to an opponent or a permanent an opponent controls, that source deals double that damage to that player or permanent instead. / If a source would deal damage to you or a permanent you control, prevent half that damage, rounded up.

== Pharika, God of Affliction
{1}{B}{G} — Legendary Enchantment Creature — God — 5/5 — mythic
Indestructible / As long as your devotion to black and green is less than seven, Pharika isn't a creature. / {B}{G}: Exile target creature card from a graveyard. Its owner creates a 1/1 black and green Snake enchantment creature token with deathtouch.

== Forbidding Spirit
{1}{W}{W} — Creature — Spirit Cleric — 3/3 — uncommon
When this creature enters, until your next turn, creatures can't attack you or planeswalkers you control unless their controller pays {2} for each of those creatures.

== Awakener Druid
{2}{G} — Creature — Human Druid — 1/1 — uncommon
When this creature enters, target Forest becomes a 4/5 green Treefolk creature for as long as this creature remains on the battlefield. It's still a land.

== Thrun, the Last Troll
{2}{G}{G} — Legendary Creature — Troll Shaman — 4/4 — mythic
This spell can't be countered. / Hexproof (This creature can't be the target of spells or abilities your opponents control.) / {1}{G}: Regenerate Thrun.

== Alicia Masters, Skilled Sculptor
{1}{R} — Legendary Creature — Human Artificer — 0/4 — rare
At the beginning of combat on your turn, if you've cast a noncreature spell this turn, create a Treasure token. / Sense the Good — At the beginning of your end step, each player gains control of all creatures they own.

== Gravelgill Scoundrel
{1}{U} — Creature — Merfolk Rogue — 1/3 — common
Vigilance / Whenever this creature attacks, you may tap another untapped creature you control. If you do, this creature can't be blocked this turn.

== Chittering Harvester
{5}{B} — Creature — Nightmare — 4/6 — uncommon
Mutate {4}{B} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.) / Whenever this creature mutates, each opponent sacrifices a creature of their choice.

== Miner's Bane
{4}{R}{R} — Creature — Elemental — 6/3 — common
{2}{R}: This creature gets +1/+0 and gains trample until end of turn. (It can deal excess combat damage to the player or planeswalker it's attacking.)

== Akroan Sergeant
{2}{R} — Creature — Human Soldier — 2/2 — common
First strike (This creature deals combat damage before creatures without first strike.) / Renown 1 (When this creature deals combat damage to a player, if it isn't renowned, put a +1/+1 counter on it and it becomes renowned.)

== Harbinger of the Seas
{1}{U}{U} — Creature — Merfolk Wizard — 2/2 — rare
Nonbasic lands are Islands.

== Rune Snag
{1}{U} — Instant — common
Counter target spell unless its controller pays {2} plus an additional {2} for each card named Rune Snag in each graveyard.

== Crystal Barricade
{1}{W} — Artifact Creature — Wall — 0/4 — rare
Defender (This creature can't attack.) / You have hexproof. (You can't be the target of spells or abilities your opponents control.) / Prevent all noncombat damage that would be dealt to other creatures you control.

== Haphazard Bombardment
{5}{R} — Enchantment — rare
When this enchantment enters, choose four nonenchantment permanents you don't control and put an aim counter on each of them. / At the beginning of your end step, if two or more permanents you don't control have an aim counter on them, destroy one of those permanents at random.

== Suppression Bonds
{3}{W} — Enchantment — Aura — common
Enchant nonland permanent / Enchanted permanent can't attack or block, and its activated abilities can't be activated.

== Draugr Necromancer
{3}{B} — Snow Creature — Zombie Cleric — 4/4 — rare
If a nontoken creature an opponent controls would die, exile that card with an ice counter on it instead. / You may cast spells from among cards in exile your opponents own with ice counters on them, and you may spend mana from snow sources as though it were mana of any color to cast those spells.

== Grotesque Demise
{2}{B} — Instant — common
Exile target creature with power 3 or less.

== Eager Trufflesnout
{2}{G} — Creature — Boar — 4/2 — uncommon
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.) / Whenever this creature deals combat damage to a player, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

== Heaven // Earth
{X}{G} // {X}{R}{R} — Instant // Sorcery — rare
Heaven deals X damage to each creature with flying. // Aftermath (Cast this spell only from your graveyard. Then exile it.) / Earth deals X damage to each creature without flying.

== Spawn of Mayhem
{2}{B}{B} — Creature — Demon — 4/4 — mythic
Spectacle {1}{B}{B} (You may cast this spell for its spectacle cost rather than its mana cost if an opponent lost life this turn.) / Flying, trample / At the beginning of your upkeep, this creature deals 1 damage to each player. Then if you have 10 or less life, put a +1/+1 counter on this creature.

== Cauldron Haze
{1}{W/B} — Instant — uncommon
Choose any number of target creatures. Each of those creatures gains persist until end of turn. (When it dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)
