# Tagging sheet: cycle-008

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

== Deep-Sea Kraken
{7}{U}{U}{U} — Creature — Kraken — 6/6 — rare
This creature can't be blocked. / Suspend 9—{2}{U} (Rather than cast this card from your hand, you may pay {2}{U} and exile it with nine time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.) / Whenever an opponent casts a spell, if this card is suspended, remove a time counter from it.

== Nyx-Fleece Ram
{1}{W} — Enchantment Creature — Sheep — 0/5 — uncommon
At the beginning of your upkeep, you gain 1 life.

== Paperfin Rascal
{2}{U} — Creature — Merfolk Rogue — 2/2 — common
When this creature enters, clash with an opponent. If you win, put a +1/+1 counter on this creature. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

== Zanam Djinn
{5}{U} — Creature — Djinn — 5/6 — uncommon
Flying / This creature gets -2/-2 as long as blue is the most common color among all permanents or is tied for most common.

== Iroas, God of Victory
{2}{R}{W} — Legendary Enchantment Creature — God — 7/4 — mythic
Indestructible / As long as your devotion to red and white is less than seven, Iroas isn't a creature. / Creatures you control have menace. / Prevent all damage that would be dealt to attacking creatures you control.

== Teferi's Drake
{2}{U} — Creature — Drake — 3/2 — common
Flying / Phasing (This phases in or out before you untap during each of your untap steps. While it's phased out, it's treated as though it doesn't exist.)

== Woodcloaker
{5}{G} — Creature — Elf — 3/3 — common
Morph {2}{G}{G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.) / When this creature is turned face up, target creature gains trample until end of turn.

== Illicit Auction
{3}{R}{R} — Sorcery — rare
Each player may bid life for control of target creature. You start the bidding with a bid of 0. In turn order, each player may top the high bid. The bidding ends if the high bid stands. The high bidder loses life equal to the high bid and gains control of the creature. (This effect lasts indefinitely.)

== Fearful Villager // Fearsome Werewolf
{2}{R} — Creature — Human Werewolf // Creature — Werewolf — 2/3 — common
Menace (This creature can't be blocked except by two or more creatures.) / Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Menace (This creature can't be blocked except by two or more creatures.) / Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

== Crazed Armodon
{2}{G}{G} — Creature — Elephant — 3/3 — rare
{G}: This creature gets +3/+0 and gains trample until end of turn. Destroy this creature at the beginning of the next end step. Activate only once each turn.

== Farrelite Priest
{1}{W}{W} — Creature — Human Cleric — 1/3 — uncommon
{1}: Add {W}. If this ability has been activated four or more times this turn, sacrifice this creature at the beginning of the next end step.

== Ingot Chewer
{4}{R} — Creature — Elemental — 3/3 — common
When this creature enters, destroy target artifact. / Evoke {R} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

== Bone Pit Brute
{4}{R}{R} — Creature — Cyclops — 4/5 — common
Menace (This creature can't be blocked except by two or more creatures.) / When this creature enters, target creature gets +4/+0 until end of turn.

== Soratami Rainshaper
{2}{U} — Creature — Moonfolk Wizard — 2/1 — common
Flying / {3}, Return a land you control to its owner's hand: Target creature you control gains shroud until end of turn. (It can't be the target of spells or abilities.)

== Obsidian Charmaw
{3}{R}{R} — Creature — Dragon — 4/4 — rare
This spell costs {1} less to cast for each land your opponents control that could produce {C}. / Flying / When this creature enters, destroy target nonbasic land an opponent controls.

== Ravaging Riftwurm
{1}{G}{G} — Creature — Wurm — 6/6 — uncommon
Kicker {4} (You may pay an additional {4} as you cast this spell.) / Vanishing 2 (This creature enters with two time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.) / If this creature was kicked, it enters with three additional time counters on it.

== Pit Spawn
{4}{B}{B}{B} — Creature — Demon — 6/4 — rare
First strike / At the beginning of your upkeep, sacrifice this creature unless you pay {B}{B}. / Whenever this creature deals damage to a creature, exile that creature.

== Tomorrow, Azami's Familiar
{5}{U} — Legendary Creature — Spirit — 1/5 — rare
If you would draw a card, look at the top three cards of your library instead. Put one of those cards into your hand and the rest on the bottom of your library in any order.

== Thief's Knife
{2}{U} — Artifact — Equipment — uncommon
Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.) / Equipped creature gets +1/+1, has "Whenever this creature deals combat damage to a player, draw a card," and is a Rogue in addition to its other types. / Equip {4}

== Homarid Warrior
{4}{U} — Creature — Homarid Warrior — 3/3 — common
{U}: This creature gains shroud until end of turn and doesn't untap during your next untap step. Tap it. (A creature with shroud can't be the target of spells or abilities.)

== Divinity of Pride
{W/B}{W/B}{W/B}{W/B}{W/B} — Creature — Spirit Avatar — 4/4 — rare
Flying, lifelink / This creature gets +4/+4 as long as you have 25 or more life.

== Alchemax Slayer-Bots
{2}{U} — Artifact Creature — Robot Villain — 2/2 — common
When this creature enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

== Luxknight Breacher
{3}{W} — Creature — Human Knight — 2/2 — common
This creature enters with a +1/+1 counter on it for each other creature and/or artifact you control.

== Veiled Apparition
{1}{U} — Enchantment — uncommon
When an opponent casts a spell, if this permanent is an enchantment, it becomes a 3/3 Illusion creature with flying and "At the beginning of your upkeep, sacrifice this creature unless you pay {1}{U}."

== Spinning Darkness
{4}{B}{B} — Instant — common
You may exile the top three black cards of your graveyard rather than pay this spell's mana cost. / Spinning Darkness deals 3 damage to target nonblack creature. You gain 3 life.

== Seashell Cameo
{3} — Artifact — uncommon
{T}: Add {W} or {U}.

== Feral Invocation
{2}{G} — Enchantment — Aura — common
Flash (You may cast this spell any time you could cast an instant.) / Enchant creature / Enchanted creature gets +2/+2.

== Soulblade Renewer
{4}{G} — Creature — Elf Warrior — 2/2 — uncommon
Partner with Soulblade Corrupter (When this creature enters, target player may put Soulblade Corrupter into their hand from their library, then shuffle.) / When this creature enters, support 2. (Put a +1/+1 counter on each of up to two other target creatures.)

== Glarewielder
{4}{R} — Creature — Elemental Shaman — 3/1 — uncommon
Haste / When this creature enters, up to two target creatures can't block this turn. / Evoke {1}{R} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

== Kinsbaile Balloonist
{3}{W} — Creature — Kithkin Soldier — 2/2 — common
Flying / Whenever this creature attacks, you may have target creature gain flying until end of turn.

== Pinnacle Emissary
{1}{U}{R} — Artifact Creature — Robot — 3/3 — rare
Whenever you cast an artifact spell, create a 1/1 colorless Drone artifact creature token with flying and "This token can block only creatures with flying." / Warp {U/R} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

== Opal Titan
{2}{W}{W} — Enchantment — rare
When an opponent casts a creature spell, if this permanent is an enchantment, it becomes a 4/4 Giant creature with protection from each of that spell's colors.

== Frostfist Strider
{3}{U}{U} — Creature — Elemental Giant — 4/4 — uncommon
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.) / When this creature enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

== Kasmina, Enigma Sage
{1}{G}{U} — Legendary Planeswalker — Kasmina — mythic
Each other planeswalker you control has the loyalty abilities of Kasmina. / +2: Scry 1. / −X: Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it. / −8: Search your library for an instant or sorcery card that shares a color with this planeswalker, exile that card, then shuffle. You may cast that card without paying its mana cost.

== Stormtide Leviathan
{5}{U}{U}{U} — Creature — Leviathan — 8/8 — rare
Islandwalk (This creature can't be blocked as long as defending player controls an Island.) / All lands are Islands in addition to their other types. / Creatures without flying or islandwalk can't attack.

== Kaldra Compleat
{7} — Legendary Artifact — Equipment — mythic
Living weapon / Indestructible / Equipped creature gets +5/+5 and has first strike, trample, indestructible, haste, and "Whenever this creature deals combat damage to a creature, exile that creature." / Equip {7}

== Quilled Sliver
{1}{W} — Creature — Sliver — 1/1 — uncommon
All Slivers have "{T}: This permanent deals 1 damage to target attacking or blocking creature."

== Dream Devourer
{1}{B} — Creature — Demon Cleric — 0/3 — rare
Each nonland card in your hand without foretell has foretell. Its foretell cost is equal to its mana cost reduced by {2}. (During your turn, you may pay {2} and exile it from your hand face down. Cast it on a later turn for its foretell cost.) / Whenever you foretell a card, this creature gets +2/+0 until end of turn.

== Wall of Heat
{2}{R} — Creature — Wall — 2/6 — common
Defender (This creature can't attack.)

== Abiding Grace
{2}{W} — Enchantment — uncommon
At the beginning of your end step, choose one — / • You gain 1 life. / • Return target creature card with mana value 1 from your graveyard to the battlefield.

== Breezekeeper
{3}{U} — Creature — Djinn — 4/4 — common
Flying / Phasing (This phases in or out before you untap during each of your untap steps. While it's phased out, it's treated as though it doesn't exist.)

== Battering Wurm
{6}{G} — Creature — Wurm — 4/3 — uncommon
Bloodthirst 1 (If an opponent was dealt damage this turn, this creature enters with a +1/+1 counter on it.) / Creatures with power less than this creature's power can't block it.

== Rally Maneuver
{2}{W} — Instant — uncommon
Target creature gets +2/+0 and gains first strike until end of turn. Up to one other target creature gets +0/+2 and gains lifelink until end of turn.

== Artful Takedown
{2}{U}{B} — Instant — common
Choose one or both — / • Tap target creature. / • Target creature gets -2/-4 until end of turn.

== Forbidding Spirit
{1}{W}{W} — Creature — Spirit Cleric — 3/3 — uncommon
When this creature enters, until your next turn, creatures can't attack you or planeswalkers you control unless their controller pays {2} for each of those creatures.

== March of Otherworldly Light
{X}{W} — Instant — rare
As an additional cost to cast this spell, you may exile any number of white cards from your hand. This spell costs {2} less to cast for each card exiled this way. / Exile target artifact, creature, or enchantment with mana value X or less.

== Squadron Hawk
{1}{W} — Creature — Bird — 1/1 — common
Flying / When this creature enters, you may search your library for up to three cards named Squadron Hawk, reveal them, put them into your hand, then shuffle.

== Garza's Assassin
{B}{B}{B} — Creature — Human Assassin — 2/2 — rare
Sacrifice this creature: Destroy target nonblack creature. / Recover—Pay half your life, rounded up. (When another creature is put into your graveyard from the battlefield, you may pay half your life, rounded up. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

== Relentless Rats
{1}{B}{B} — Creature — Rat — 2/2 — common
This creature gets +1/+1 for each other creature on the battlefield named Relentless Rats. / A deck can have any number of cards named Relentless Rats.

== Skystreak Engineer
{1}{U} — Creature — Human Pilot — 1/3 — common
Flying / Exhaust — {4}{U}: Put two +1/+1 counters on this creature. (Activate each exhaust ability only once.)

== Cryogen Relic
{1}{U} — Artifact — common
When this artifact enters or leaves the battlefield, draw a card. / {1}{U}, Sacrifice this artifact: Put a stun counter on up to one target tapped creature. (If a permanent with a stun counter would become untapped, remove one from it instead.)

== Magmaw
{3}{R}{R} — Creature — Elemental — 4/4 — uncommon
{1}, Sacrifice a nonland permanent: This creature deals 1 damage to any target.

== Eight-and-a-Half-Tails
{W}{W} — Legendary Creature — Fox Cleric — 2/2 — rare
{1}{W}: Target permanent you control gains protection from white until end of turn. / {1}: Target spell or permanent becomes white until end of turn.

== Sunder Shaman
{R}{R}{G}{G} — Creature — Giant Shaman — 5/5 — uncommon
This creature can't be blocked by more than one creature. / Whenever this creature deals combat damage to a player, destroy target artifact or enchantment that player controls.

== Pouncing Jaguar
{G} — Creature — Cat — 2/2 — common
Echo {G} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)

== Contract Hero
{2}{R} — Creature — Human Mercenary Hero — 2/3 — common
When this creature enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.") / Whenever this creature attacks, you may sacrifice an artifact or discard a card. If you do, this creature gets +2/+0 until end of turn.

== Thromok the Insatiable
{3}{R}{G} — Legendary Creature — Hellion — 0/0 — mythic
Devour X, where X is the number of creatures devoured this way (As this creature enters, you may sacrifice any number of creatures. It enters with X +1/+1 counters on it for each of those creatures.)

== Tide Shaper
{U} — Creature — Merfolk Wizard — 1/1 — uncommon
Kicker {1} (You may pay an additional {1} as you cast this spell.) / When this creature enters, if it was kicked, target land becomes an Island for as long as this creature remains on the battlefield. / This creature gets +1/+1 as long as an opponent controls an Island.

== Zo-Zu the Punisher
{1}{R}{R} — Legendary Creature — Goblin Warrior — 2/2 — rare
Whenever a land enters, Zo-Zu deals 2 damage to that land's controller.

== The Mightstone and Weakstone
{5} — Legendary Artifact — Powerstone — rare
When The Mightstone and Weakstone enters, choose one — / • Draw two cards. / • Target creature gets -5/-5 until end of turn. / {T}: Add {C}{C}. This mana can't be spent to cast nonartifact spells. / (Melds with Urza, Lord Protector.)
