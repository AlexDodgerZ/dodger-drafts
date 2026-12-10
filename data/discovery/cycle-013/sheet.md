# Tagging sheet: cycle-013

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

## Cards (120)

== Full Steam Ahead
{3}{G}{G} — Sorcery — uncommon
Until end of turn, each creature you control gets +2/+2 and gains trample and "This creature can't be blocked by more than one creature."

== Tajuru Pathwarden
{4}{G} — Creature — Elf Warrior Ally — 5/4 — common
Vigilance (Attacking doesn't cause this creature to tap.) / Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)

== Burly Breaker // Dire-Strain Demolisher
{3}{G}{G} — Creature — Human Werewolf // Creature — Werewolf — 6/5 — uncommon
Ward {1} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {1}.) / Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Ward {3} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {3}.) / Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

== The Lunar Whale
{3}{U} — Legendary Artifact — Vehicle — 3/5 — rare
Flying / You may look at the top card of your library any time. / As long as The Lunar Whale attacked this turn, you may play the top card of your library. / Crew 1

== Moonglove Changeling
{2}{B} — Creature — Shapeshifter — 2/2 — common
Changeling (This card is every creature type.) / {B}: This creature gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy that creature.)

== Oath of Mages
{1}{R} — Enchantment — rare
At the beginning of each player's upkeep, that player chooses target player who has more life than they do and is their opponent. The first player may have this enchantment deal 1 damage to the second player.

== Luxknight Breacher
{3}{W} — Creature — Human Knight — 2/2 — common
This creature enters with a +1/+1 counter on it for each other creature and/or artifact you control.

== Rootwise Survivor
{3}{G}{G} — Creature — Human Survivor — 3/4 — uncommon
Haste / Survival — At the beginning of your second main phase, if this creature is tapped, put three +1/+1 counters on up to one target land you control. That land becomes a 0/0 Elemental creature in addition to its other types. It gains haste until your next turn.

== Plated Pegasus
{2}{W} — Creature — Pegasus — 1/2 — uncommon
Flash (You may cast this spell any time you could cast an instant.) / Flying / If a spell would deal damage to a permanent or player, prevent 1 damage that spell would deal to that permanent or player.

== Kosei, Penitent Warlord
{1}{G}{G} — Legendary Creature — Ogre Samurai — 0/5 — rare
As long as Kosei is enchanted, equipped, and has a counter on it, Kosei has "Whenever Kosei deals combat damage to an opponent, you draw that many cards and Kosei deals that much damage to each other opponent."

== Rowdy Research
{6}{U} — Instant — uncommon
This spell costs {1} less to cast for each creature that attacked this turn. / Draw three cards.

== Bloodstoke Howler
{5}{R} — Creature — Beast — 3/4 — common
Morph {6}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.) / When this creature is turned face up, Beast creatures you control get +3/+0 until end of turn.

== Etched Host Doombringer
{4}{B} — Creature — Phyrexian Demon — 3/5 — common
When this creature enters, choose one — / • Target opponent loses 2 life and you gain 2 life. / • Choose target battle. If an opponent protects it, remove three defense counters from it. Otherwise, put three defense counters on it.

== Unlicensed Hearse
{2} — Artifact — Vehicle — */* — rare
{T}: Exile up to two target cards from a single graveyard. / Unlicensed Hearse's power and toughness are each equal to the number of cards exiled with it. / Crew 2

== Dream Thrush
{1}{U} — Creature — Bird — 1/1 — common
Flying / {T}: Target land becomes the basic land type of your choice until end of turn.

== Hildibrand Manderville // Gentleman's Rise
{1}{W} // {2}{B} — Legendary Creature — Human Detective // Instant — Adventure — 2/2 — rare
Creature tokens you control get +1/+1. / When Hildibrand Manderville dies, you may cast it from your graveyard as an Adventure until the end of your next turn. // Create a 2/2 black Zombie creature token. (Then exile this card. You may cast the creature later from exile.)

== Mercurial Transformation
{1}{U} — Sorcery — Lesson — uncommon
Until end of turn, target nonland permanent loses all abilities and becomes your choice of a blue Frog creature with base power and toughness 1/1 or a blue Octopus creature with base power and toughness 4/4.

== Clandestine Meddler
{2}{B} — Creature — Vampire Rogue — 3/2 — uncommon
When this creature enters, suspect up to one other target creature you control. (A suspected creature has menace and can't block.) / Whenever one or more suspected creatures you control attack, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

== Hierophant's Chalice
{3} — Artifact — common
When this artifact enters, target opponent loses 1 life and you gain 1 life. / {T}: Add {C}.

== Esper Cormorants
{2}{W}{U} — Artifact Creature — Bird — 3/3 — common
Flying

== The Foretold Soldier
{2}{G}{G} — Creature — Alien Zombie Soldier — 6/6 — rare
This creature must be blocked if able. / This creature can't be blocked by more than one creature. / Whenever this creature deals damage, exile it face down. It becomes foretold. / Foretell {1}{G} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

== Elderfang Ritualist
{2}{B} — Creature — Elf Cleric — 3/1 — uncommon
When this creature dies, return another target Elf card from your graveyard to your hand.

== Brontotherium
{4}{G}{G} — Creature — Beast — 5/3 — uncommon
Trample / Provoke (Whenever this creature attacks, you may have target creature defending player controls untap and block it if able.)

== Campus Crier
{1}{W} — Creature — Human Advisor — 3/1 — common
{1}, Exile this card from your graveyard: Empower Jace 2. (Put two loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

== Fortifying Provisions
{2}{W} — Enchantment — common
Creatures you control get +0/+1. / When this enchantment enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

== Barkweave Crusher
{3}{G} — Creature — Elemental Warrior — 2/5 — common
Enlist (As this creature attacks, you may tap a nonattacking creature you control without summoning sickness. When you do, add its power to this creature's until end of turn.)

== Paradise Mantle
{0} — Artifact — Equipment — uncommon
Equipped creature has "{T}: Add one mana of any color." / Equip {1}

== White Orchid Phantom
{W}{W} — Creature — Spirit Knight — 2/2 — rare
Flying, first strike / When this creature enters, destroy up to one target nonbasic land. Its controller may search their library for a basic land card, put it onto the battlefield tapped, then shuffle.

== Improbable Alliance
{U}{R} — Enchantment — uncommon
Whenever you draw your second card each turn, create a 1/1 blue Faerie creature token with flying. / {4}{U}{R}: Draw a card, then discard a card.

== Thrun, the Last Troll
{2}{G}{G} — Legendary Creature — Troll Shaman — 4/4 — mythic
This spell can't be countered. / Hexproof (This creature can't be the target of spells or abilities your opponents control.) / {1}{G}: Regenerate Thrun.

== Forbidding Spirit
{1}{W}{W} — Creature — Spirit Cleric — 3/3 — uncommon
When this creature enters, until your next turn, creatures can't attack you or planeswalkers you control unless their controller pays {2} for each of those creatures.

== Sea Gate Oracle
{2}{U} — Creature — Human Wizard — 1/3 — common
When this creature enters, look at the top two cards of your library. Put one of them into your hand and the other on the bottom of your library.

== Assemble the Entmoot
{3}{G} — Enchantment — rare
Creatures you control have reach. / Sacrifice this enchantment: Create three tapped X/X green Treefolk creature tokens, where X is the amount of life you gained this turn. Put a reach counter on each of them.

== Fumble
{1}{U} — Instant — uncommon
Return target creature to its owner's hand. Gain control of all Auras and Equipment that were attached to it, then attach them to another creature.

== Derelict Attic // Widow's Walk
{2}{B} // {3}{B} — Enchantment — Room // Enchantment — Room — common
When you unlock this door, you draw two cards and you lose 2 life. / (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Whenever a creature you control attacks alone, it gets +1/+0 and gains deathtouch until end of turn. / (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

== Garruk's Uprising
{2}{G} — Enchantment — uncommon
When this enchantment enters, if you control a creature with power 4 or greater, draw a card. / Creatures you control have trample. (Each of those creatures can deal excess combat damage to the player or planeswalker it's attacking.) / Whenever a creature you control with power 4 or greater enters, draw a card.

== Sourbread Auntie
{2}{R}{R} — Creature — Goblin Warrior — 4/3 — uncommon
When this creature enters, you may blight 2. If you do, create two 1/1 black and red Goblin creature tokens. (To blight 2, put two -1/-1 counters on a creature you control.)

== Tundra Tank
{2}{B} — Artifact — Vehicle — 4/4 — uncommon
Firebending 1 (Whenever this creature attacks, add {R}. This mana lasts until end of combat.) / When this Vehicle enters, target creature you control gains indestructible until end of turn. / Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

== Baleful Eidolon
{1}{B} — Enchantment Creature — Spirit — 1/1 — common
Bestow {4}{B} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.) / Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.) / Enchanted creature gets +1/+1 and has deathtouch.

== Inner-Flame Acolyte
{1}{R}{R} — Creature — Elemental Shaman — 2/2 — common
When this creature enters, target creature gets +2/+0 and gains haste until end of turn. / Evoke {R} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

== Hexplate Wallbreaker
{3}{R}{R} — Artifact — Equipment — rare
For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.) / Equipped creature gets +2/+2. / Whenever equipped creature attacks, if it's the first combat phase of the turn, untap each attacking creature. After this phase, there is an additional combat phase. / Equip {3}{R}

== Archon of Valor's Reach
{4}{G}{W} — Creature — Archon — 5/6 — rare
Flying, vigilance, trample / As this creature enters, choose artifact, enchantment, instant, sorcery, or planeswalker. / Players can't cast spells of the chosen type.

== Mouth of the Storm
{6}{U} — Creature — Elemental — 6/6 — uncommon
Flying / Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.) / When this creature enters, creatures your opponents control get -3/-0 until your next turn.

== Mind's Dilation
{5}{U}{U} — Enchantment — mythic
Whenever an opponent casts their first spell each turn, that player exiles the top card of their library. If it's a nonland card, you may cast it without paying its mana cost.

== Two-Headed Giant
{2}{R}{R} — Creature — Giant Warrior — 4/4 — rare
Whenever this creature attacks, flip two coins. If both coins come up heads, this creature gains double strike until end of turn. If both coins come up tails, this creature gains menace until end of turn.

== Cruelclaw's Heist
{B}{B} — Sorcery — rare
Gift a card (You may promise an opponent a gift as you cast this spell. If you do, they draw a card before its other effects.) / Target opponent reveals their hand. You choose a nonland card from it. Exile that card. If the gift was promised, you may cast that card for as long as it remains exiled, and mana of any type can be spent to cast it.

== Resurrected Cultist
{2}{B} — Creature — Human Cleric — 4/1 — common
Delirium — {2}{B}{B}: Return this card from your graveyard to the battlefield with a finality counter on it. Activate only if there are four or more card types among cards in your graveyard and only as a sorcery. (If a creature with a finality counter on it would die, exile it instead.)

== The Soul Stone
{1}{B} — Legendary Artifact — Infinity Stone — mythic
Indestructible / {T}: Add {B}. / {6}{B}, {T}, Exile a creature you control: Harness The Soul Stone. (Once harnessed, its ∞ ability is active.) / ∞ — At the beginning of your upkeep, return target creature card from your graveyard to the battlefield.

== Swashbuckling
{1}{R} — Enchantment — Aura — common
Enchant creature / Enchanted creature gets +2/+2 and has haste.

== Gideon's Battle Cry
{2}{W}{W} — Sorcery — rare
Put a +1/+1 counter on each creature you control. You may search your library and/or graveyard for a card named Gideon, the Oathsworn, reveal it, and put it into your hand. If you search your library this way, shuffle.

== Turnabout
{2}{U}{U} — Instant — uncommon
Choose artifact, creature, or land. Tap all untapped permanents of the chosen type target player controls, or untap all tapped permanents of that type that player controls.

== Chancellor of the Dross
{4}{B}{B}{B} — Creature — Phyrexian Vampire — 6/6 — rare
You may reveal this card from your opening hand. If you do, at the beginning of the first upkeep, each opponent loses 3 life, then you gain life equal to the life lost this way. / Flying, lifelink

== Culvert Ambusher
{3}{G}{G} — Creature — Wurm Horror — 4/5 — uncommon
When this creature enters or is turned face up, target creature blocks this turn if able. / Disguise {4}{G} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

== Dark Confidant
{1}{B} — Creature — Human Wizard — 2/1 — mythic
At the beginning of your upkeep, reveal the top card of your library and put that card into your hand. You lose life equal to its mana value.

== Faithful Pikemaster
{3}{W} — Creature — Rhino Monk Soldier — 3/4 — common
When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.) / As long as it's your turn, this creature has first strike.

== Sage Aven
{3}{U} — Creature — Bird Wizard — 1/3 — common
Flying (This creature can't be blocked except by creatures with flying or reach.) / When this creature enters, look at the top four cards of your library, then put them back in any order.

== Diregraf Colossus
{2}{B} — Creature — Zombie Giant — 2/2 — rare
This creature enters with a +1/+1 counter on it for each Zombie card in your graveyard. / Whenever you cast a Zombie spell, create a tapped 2/2 black Zombie creature token.

== Molecule Man
{6} — Legendary Creature — Human Villain — 5/5 — rare
Nonland cards in your hand have miracle {0}. (You may cast a card for its miracle cost when you draw it if it's the first card you drew this turn.)

== Shadowspear
{1} — Legendary Artifact — Equipment — rare
Equipped creature gets +1/+1 and has trample and lifelink. / {1}: Permanents your opponents control lose hexproof and indestructible until end of turn. / Equip {2}

== Frogify
{1}{U} — Enchantment — Aura — common
Enchant creature / Enchanted creature loses all abilities and is a blue Frog creature with base power and toughness 1/1. (It loses all other card types and creature types.)

== Creative Technique
{4}{R} — Sorcery — rare
Demonstrate (When you cast this spell, you may copy it. If you do, choose an opponent to also copy it.) / Shuffle your library, then reveal cards from the top of it until you reveal a nonland card. Exile that card and put the rest on the bottom of your library in a random order. You may cast the exiled card without paying its mana cost.

== Spikeshell Harrier
{4}{U} — Artifact Creature — Robot Turtle — 4/4 — uncommon
When this creature enters, return target creature or Vehicle an opponent controls to its owner's hand. If that opponent's speed is greater than each other player's speed, reduce that opponent's speed by 1. This effect can't reduce their speed below 1.

== Jaws of Stone
{5}{R} — Sorcery — uncommon
Jaws of Stone deals X damage divided as you choose among any number of targets, where X is the number of Mountains you control as you cast this spell.

== Drudge Skeletons
{1}{B} — Creature — Skeleton — 1/1 — common
{B}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

== Heralds of Tzeentch
{4}{U} — Creature — Demon — 3/3 — uncommon
Flying / Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)

== Uncaged Fury
{2}{R} — Instant — uncommon
Target creature gets +1/+1 and gains double strike until end of turn.

== Emergency Powers
{5}{W}{U} — Instant — mythic
Each player shuffles their hand and graveyard into their library, then draws seven cards. Exile Emergency Powers. / Addendum — If you cast this spell during your main phase, you may put a permanent card with mana value 7 or less from your hand onto the battlefield.

== Ghor-Clan Wrecker
{3}{R} — Creature — Human Warrior — 2/2 — common
Riot (This creature enters with your choice of a +1/+1 counter or haste.) / Menace (This creature can't be blocked except by two or more creatures.)

== Orzhov Advokist
{2}{W} — Creature — Human Advisor — 1/4 — uncommon
At the beginning of your upkeep, each player may put two +1/+1 counters on a creature they control. If a player does, creatures that player controls can't attack you or planeswalkers you control until your next turn.

== Sleep Paralysis
{3}{U} — Enchantment — Aura — common
Enchant creature / When this Aura enters, tap enchanted creature. / Enchanted creature doesn't untap during its controller's untap step.

== Abiding Grace
{2}{W} — Enchantment — uncommon
At the beginning of your end step, choose one — / • You gain 1 life. / • Return target creature card with mana value 1 from your graveyard to the battlefield.

== Bronzeplate Boar
{2}{R} — Artifact Creature — Equipment Boar — 3/2 — uncommon
Trample / Equipped creature gets +3/+2 and has trample. / Reconfigure {5} ({5}: Attach to target creature you control; or unattach from a creature. Reconfigure only as a sorcery. While attached, this isn't a creature.)

== Radiant's Dragoons
{3}{W} — Creature — Human Soldier — 2/5 — uncommon
Echo {3}{W} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.) / When this creature enters, you gain 5 life.

== Waterfall Aerialist
{3}{U} — Creature — Djinn Wizard — 3/1 — common
Flying / Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)

== Djinn of Wishes
{3}{U}{U} — Creature — Djinn — 4/4 — rare
Flying / This creature enters with three wish counters on it. / {2}{U}{U}, Remove a wish counter from this creature: Reveal the top card of your library. You may play that card without paying its mana cost. If you don't, exile it.

== Acridian
{1}{G} — Creature — Insect — 2/4 — common
Echo {1}{G} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)

== Rhox Pummeler
{5}{G} — Creature — Rhino Soldier — 6/3 — common
This creature enters with a shield counter on it. (If it would be dealt damage or destroyed, remove a shield counter from it instead.) / This creature has trample as long as it has a shield counter on it.

== Divine Resilience
{W} — Instant — uncommon
Kicker {2}{W} (You may pay an additional {2}{W} as you cast this spell.) / Target creature you control gains indestructible until end of turn. If this spell was kicked, instead any number of target creatures you control gain indestructible until end of turn. (Damage and effects that say "destroy" don't destroy them.)

== Vulshok Factory
{2}{R} — Artifact — rare
{T}: Add {R}. Put a charge counter on this artifact. / {2}{R}, {T}, Sacrifice this artifact: Create an X/X colorless Golem artifact creature token with haste, where X is the number of charge counters on Vulshok Factory. Activate only as a sorcery.

== Omen of the Sun
{2}{W} — Enchantment — common
Flash / When this enchantment enters, create two 1/1 white Human Soldier creature tokens and you gain 2 life. / {2}{W}, Sacrifice this enchantment: Scry 2.

== Plasmancer
{2}{B}{B} — Artifact Creature — Necron Wizard — 3/3 — uncommon
Flying / Dynastic Advisor — When this creature enters, search your library for a basic Swamp card, reveal it, put it into your hand, then shuffle.

== Ogre Battledriver
{2}{R}{R} — Creature — Ogre Warrior — 3/3 — rare
Whenever another creature you control enters, that creature gets +2/+0 and gains haste until end of turn. (It can attack and {T} this turn.)

== Seasoned Pyromancer
{1}{R}{R} — Creature — Human Shaman — 2/2 — mythic
When this creature enters, discard two cards, then draw two cards. For each nonland card discarded this way, create a 1/1 red Elemental creature token. / {3}{R}{R}, Exile this card from your graveyard: Create two 1/1 red Elemental creature tokens.

== Shardless Outlander
{7} — Artifact Creature — Construct Scout — 6/5 — common
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.) / Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

== Light the Way
{W} — Instant — common
Choose one — / • Put a +1/+1 counter on target creature or Vehicle. Untap it. / • Return target permanent you control to its owner's hand.

== Spiked Ripsaw
{2}{G} — Artifact — Equipment — uncommon
Equipped creature gets +3/+3. / Whenever equipped creature attacks, you may sacrifice a Forest. If you do, that creature gains trample until end of turn. / Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

== Deafening Clarion
{1}{R}{W} — Sorcery — rare
Choose one or both — / • Deafening Clarion deals 3 damage to each creature. / • Creatures you control gain lifelink until end of turn.

== Roc of Kher Ridges
{3}{R} — Creature — Bird — 3/3 — rare
Flying

== Keensight Mentor
{2}{W} — Creature — Human Cleric — 1/4 — uncommon
When this creature enters, put a vigilance counter on target non-Human creature you control. / {1}{W}, {T}: Put a +1/+1 counter on each creature you control with vigilance.

== Toxic Scorpion
{1}{G} — Creature — Scorpion — 1/1 — common
Deathtouch / When this creature enters, another target creature you control gains deathtouch until end of turn.

== Goblin Spymaster
{2}{R} — Creature — Goblin Rogue — 2/1 — rare
First strike / At the beginning of each opponent's end step, that player creates a 1/1 red Goblin creature token with "Creatures you control attack each combat if able."

== Dominion Saboteur
{4}{U} — Creature — Shapeshifter — 3/3 — uncommon
You may have this creature enter as a copy of any artifact or creature on the battlefield, except it isn't legendary. If you do, it enters with additional counters on it equal to the same number and kinds of counters the copied permanent has on it.

== Farewell
{4}{W}{W} — Sorcery — rare
Choose one or more — / • Exile all artifacts. / • Exile all creatures. / • Exile all enchantments. / • Exile all graveyards.

== Karona's Zealot
{4}{W} — Creature — Human Cleric — 2/5 — uncommon
Morph {3}{W}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.) / When this creature is turned face up, all damage that would be dealt to it this turn is dealt to target creature instead.

== Hanweir Lancer
{2}{R} — Creature — Human Knight — 2/2 — common
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.) / As long as this creature is paired with another creature, both creatures have first strike.

== Spotter Thopter
{8} — Artifact Creature — Thopter — 4/5 — uncommon
Prototype {3}{U} — 2/3 (You may cast this spell with different mana cost, color, and size. It keeps its abilities and types.) / Flying / When this creature enters, scry X, where X is its power.

== Treasure Keeper
{4} — Artifact Creature — Construct — 3/3 — uncommon
When this creature dies, reveal cards from the top of your library until you reveal a nonland card with mana value 3 or less. You may cast that card without paying its mana cost. Put all revealed cards not cast this way on the bottom of your library in a random order.

== Bloatfly Swarm
{3}{B} — Creature — Insect Mutant — 0/0 — uncommon
Flying / This creature enters with five +1/+1 counters on it. / If damage would be dealt to this creature while it has a +1/+1 counter on it, prevent that damage, remove that many +1/+1 counters from it, then give each player a rad counter for each +1/+1 counter removed this way.

== Tireless Hauler // Dire-Strain Brawler
{4}{G} — Creature — Human Werewolf // Creature — Werewolf — 4/5 — common
Vigilance / Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Vigilance / Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

== Flamescroll Celebrant // Revel in Silence
{1}{R} — Creature — Human Shaman // Instant — 2/1 — rare
Whenever an opponent activates an ability that isn't a mana ability, this creature deals 1 damage to that player. / {1}{R}: This creature gets +2/+0 until end of turn. // Your opponents can't cast spells or activate planeswalkers' loyalty abilities this turn. / Exile Revel in Silence.

== Scientist Supreme of A.I.M.
{U}{B} — Legendary Creature — Human Scientist Villain — 2/2 — rare
Pay 2 life: Copy target activated or triggered ability you control from an artifact source. You may choose new targets for the copy. Activate only during your turn and only once each turn. (Mana abilities can't be targeted.)

== Desolation Angel
{3}{B}{B} — Creature — Angel — 5/4 — rare
Kicker {W}{W} (You may pay an additional {W}{W} as you cast this spell.) / Flying / When this creature enters, destroy all lands you control. If it was kicked, destroy all lands instead.

== Tasigur, the Golden Fang
{5}{B} — Legendary Creature — Human Shaman — 4/5 — rare
Delve (Each card you exile from your graveyard while casting this spell pays for {1}.) / {2}{G/U}{G/U}: Mill two cards, then return a nonland card of an opponent's choice from your graveyard to your hand.

== Gingerbread Hunter // Puny Snack
{4}{G} // {2}{B} — Creature — Giant // Instant — Adventure — 5/5 — uncommon
When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.") // Target creature gets -2/-2 until end of turn. (Then exile this card. You may cast the creature later from exile.)

== Glowstone Recluse
{2}{G} — Creature — Spider — 2/3 — uncommon
Mutate {3}{G} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.) / Reach / Whenever this creature mutates, put two +1/+1 counters on it.

== Stormbeacon Blade
{1}{W} — Artifact — Equipment — uncommon
Equipped creature gets +3/+0. / Whenever equipped creature attacks, draw a card if you control three or more attacking creatures. / Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

== Battlegrace Angel
{3}{W}{W} — Creature — Angel — 4/4 — rare
Flying / Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.) / Whenever a creature you control attacks alone, it gains lifelink until end of turn.

== Lingering Tormentor
{3}{B} — Creature — Spirit — 2/2 — uncommon
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.) / Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

== Dovin's Acuity
{1}{W}{U} — Enchantment — uncommon
When this enchantment enters, you gain 2 life and draw a card. / Whenever you cast an instant spell during your main phase, you may return this enchantment to its owner's hand.

== Thrash of Raptors
{3}{R} — Creature — Dinosaur — 3/3 — common
As long as you control another Dinosaur, this creature gets +2/+0 and has trample.

== Alseid of Life's Bounty
{W} — Enchantment Creature — Nymph — 1/1 — uncommon
Lifelink / {1}, Sacrifice this creature: Target creature or enchantment you control gains protection from the color of your choice until end of turn.

== Vizier of the True
{3}{W} — Creature — Human Cleric — 3/2 — uncommon
You may exert this creature as it attacks. (It won't untap during your next untap step.) / Whenever you exert a creature, tap target creature an opponent controls.

== Wolfkin Outcast // Wedding Crasher
{5}{G} — Creature — Human Werewolf // Creature — Werewolf — 5/4 — uncommon
This spell costs {2} less to cast if you control a Wolf or Werewolf. / Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever this creature or another Wolf or Werewolf you control dies, draw a card. / Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

== Lion Vulture
{3}{B} — Creature — Cat Bird — 2/2 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.) / At the beginning of your end step, if an opponent lost life this turn, put a +1/+1 counter on this creature and draw a card. (Damage causes loss of life.)

== Crafty Cutpurse
{3}{U} — Creature — Human Pirate — 2/2 — rare
Flash / When this creature enters, each token that would be created under an opponent's control this turn is created under your control instead.

== Gleeful Sabotage
{1}{G} — Sorcery — common
Destroy target artifact or enchantment. / Conspire (As you cast this spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it and you may choose a new target for the copy.)

== Basalt Gargoyle
{2}{R} — Creature — Gargoyle — 3/2 — uncommon
Flying / Echo {2}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.) / {R}: This creature gets +0/+1 until end of turn.

== Damning Verdict
{3}{W}{W} — Sorcery — rare
Destroy all creatures with no counters on them.

== Kozilek's Predator
{3}{G} — Creature — Eldrazi Drone — 3/3 — common
When this creature enters, create two 0/1 colorless Eldrazi Spawn creature tokens. They have "Sacrifice this token: Add {C}."

== Access Denied
{3}{U}{U} — Instant — rare
Counter target spell. Create X 1/1 colorless Thopter artifact creature tokens with flying, where X is that spell's mana value.
