# Tagging sheet: cycle-012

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

## Cards (60)

== Fatehold Charm
{W}{U} — Instant — uncommon
Choose one — / • Draw a card. Empower Jace 2. / • Return target spell or creature to its owner's hand. / • Creatures you control get +1/+2 until end of turn.

== Cloud Key
{3} — Artifact — rare
As this artifact enters, choose artifact, creature, enchantment, instant, or sorcery. / Spells you cast of the chosen type cost {1} less to cast.

== Cataclysmic Gearhulk
{3}{W}{W} — Artifact Creature — Construct — 4/5 — mythic
Vigilance / When this creature enters, each player chooses an artifact, a creature, an enchantment, and a planeswalker from among the nonland permanents they control, then sacrifices the rest.

== Lone Rider // It That Rides as One
{1}{W} — Creature — Human Knight // Creature — Eldrazi Horror — 1/1 — uncommon
First strike, lifelink / At the beginning of the end step, if you gained 3 or more life this turn, transform this creature. // First strike, trample, lifelink

== Soul Summons
{1}{W} — Sorcery — common
Manifest the top card of your library. (Put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

== Rite of the Moth
{1}{W}{B}{B} — Sorcery — uncommon
Return target creature card from your graveyard to the battlefield with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.) / Flashback {3}{W}{W}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

== Bronzeplate Boar
{2}{R} — Artifact Creature — Equipment Boar — 3/2 — uncommon
Trample / Equipped creature gets +3/+2 and has trample. / Reconfigure {5} ({5}: Attach to target creature you control; or unattach from a creature. Reconfigure only as a sorcery. While attached, this isn't a creature.)

== Professional Face-Breaker
{2}{R} — Creature — Human Warrior — 2/3 — rare
Menace / Whenever one or more creatures you control deal combat damage to a player, create a Treasure token. / Sacrifice a Treasure: Exile the top card of your library. You may play that card this turn.

== The Duras Sisters
{B/R}{B/R} — Legendary Creature — Klingon Warrior — 3/2 — uncommon
When The Duras Sisters die, create a 2/1 red Klingon Warrior creature token with haste.

== Admonition Angel
{3}{W}{W}{W} — Creature — Angel — 6/6 — mythic
Flying / Landfall — Whenever a land you control enters, you may exile target nonland permanent other than this creature. / When this creature leaves the battlefield, return all cards exiled with it to the battlefield under their owners' control.

== Serpent-Blade Assailant
{2}{G} — Creature — Elf Warrior — 2/1 — common
Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.) / Deathtouch

== Bramble Armor
{1}{G} — Artifact — Equipment — common
When this Equipment enters, attach it to target creature you control. / Equipped creature gets +2/+1. / Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)

== Thieving Magpie
{2}{U}{U} — Creature — Bird — 1/3 — uncommon
Flying (This creature can't be blocked except by creatures with flying or reach.) / Whenever this creature deals damage to an opponent, draw a card.

== Chainflail Centipede
{2}{B} — Artifact Creature — Equipment Insect — 2/2 — common
Whenever this creature or equipped creature attacks, it gets +2/+0 until end of turn. / Reconfigure {2} ({2}: Attach to target creature you control; or unattach from a creature. Reconfigure only as a sorcery. While attached, this isn't a creature.)

== Pulling Teeth
{1}{B} — Sorcery — common
Clash with an opponent. If you win, target player discards two cards. Otherwise, that player discards a card. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

== Nyxborn Shieldmate
{W} — Enchantment Creature — Human Soldier — 1/2 — common
Bestow {2}{W} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.) / Enchanted creature gets +1/+2.

== Luxknight Breacher
{3}{W} — Creature — Human Knight — 2/2 — common
This creature enters with a +1/+1 counter on it for each other creature and/or artifact you control.

== Hunter's Axe
{G} — Artifact — Equipment — uncommon
Equipped creature gets +2/+0 and has "Whenever this creature attacks, it gains your choice of trample or deathtouch until end of turn." / Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

== Soltari Trooper
{1}{W} — Creature — Soltari Soldier — 1/1 — common
Shadow (This creature can block or be blocked by only creatures with shadow.) / Whenever this creature attacks, it gets +1/+1 until end of turn.

== Dragonstorm Globe
{3} — Artifact — common
Each Dragon you control enters with an additional +1/+1 counter on it. / {T}: Add one mana of any color.

== Propagator Drone
{1}{G} — Creature — Eldrazi Drone — 2/2 — uncommon
Devoid (This card has no color.) / Creature tokens you control have evolve. (They have "Whenever a creature you control enters, if it has greater power or toughness than this token, put a +1/+1 counter on this token." They see this creature enter.) / {3}{G}: Create a 0/1 colorless Eldrazi Spawn creature token with "Sacrifice this token: Add {C}."

== Abbot of the Sacred Meeple
{1}{W} — Creature — Human Monk — 2/2 — rare
Sinecure (This creature can occupy a space two spaces higher on the Monk Track than its power.) / Once on each of your odd-numbered (beige) production phases, you may spend two additional sheep when constructing a building. If you do, you may activate the lesser production ability of any building of prestige 5 or lower you control. Exceptions: Apiary, Cobbler (but not Shoemaker), Wainwright.

== Haywire Mite
{1} — Artifact Creature — Insect — 1/1 — uncommon
When this creature dies, you gain 2 life. / {G}, Sacrifice this creature: Exile target noncreature artifact or noncreature enchantment.

== Voice of the Vermin
{3}{G} — Creature — Human Citizen — 2/2 — uncommon
This creature enters with a shield counter on it. (If it would be dealt damage or destroyed, remove a shield counter from it instead.) / Whenever this creature attacks, target creature you control has base power and toughness 4/4 until end of turn.

== Loxodon Battle Priest
{4}{W} — Creature — Elephant Cleric — 3/5 — uncommon
At the beginning of combat on your turn, put a +1/+1 counter on another target creature you control.

== Feed the Flames
{3}{R} — Instant — common
Feed the Flames deals 5 damage to target creature. If that creature would die this turn, exile it instead.

== Saffi Eriksdotter
{G}{W} — Legendary Creature — Human Scout — 2/2 — rare
Sacrifice Saffi Eriksdotter: When target creature is put into your graveyard this turn, return that card to the battlefield.

== Doc Aurlock, Grizzled Genius
{G}{U} — Legendary Creature — Bear Druid — 2/3 — uncommon
Spells you cast from your graveyard or from exile cost {2} less to cast. / Plotting cards from your hand costs {2} less.

== Etched Host Doombringer
{4}{B} — Creature — Phyrexian Demon — 3/5 — common
When this creature enters, choose one — / • Target opponent loses 2 life and you gain 2 life. / • Choose target battle. If an opponent protects it, remove three defense counters from it. Otherwise, put three defense counters on it.

== Land Tax
{W} — Enchantment — mythic
At the beginning of your upkeep, if an opponent controls more lands than you, you may search your library for up to three basic land cards, reveal them, put them into your hand, then shuffle.

== Fleshwrither
{2}{B}{B} — Creature — Horror — 3/3 — uncommon
Transfigure {1}{B}{B} ({1}{B}{B}, Sacrifice this creature: Search your library for a creature card with the same mana value as this creature, put that card onto the battlefield, then shuffle. Transfigure only as a sorcery.)

== Cavern Crawler
{2}{R} — Creature — Insect — 0/3 — common
Mountainwalk (This creature can't be blocked as long as defending player controls a Mountain.) / {R}: This creature gets +1/-1 until end of turn.

== Thraben Watcher
{2}{W}{W} — Creature — Angel — 2/2 — uncommon
Flying, vigilance / Other nontoken creatures you control get +1/+1 and have vigilance.

== Compy Swarm
{1}{B}{G} — Creature — Dinosaur — 2/2 — rare
At the beginning of your end step, if a creature died this turn, create a tapped token that's a copy of this creature.

== Nimraiser Paladin
{4}{B} — Creature — Phyrexian Knight — 4/4 — uncommon
Toxic 2 (Players dealt combat damage by this creature also get two poison counters.) / When this creature enters, return target creature card with mana value 3 or less from your graveyard to your hand.

== Turtle Blimp
{5} — Artifact — Vehicle — 3/4 — uncommon
Flying / When this Vehicle enters, create a 2/2 red Mutant creature token. / Crew 2 (Tap any number of creatures you control with total power 2 or more: This Vehicle becomes an artifact creature until end of turn.)

== Rooftop Nuisance
{2}{U} — Sorcery — common
Casualty 1 (As you cast this spell, you may sacrifice a creature with power 1 or greater. When you do, copy this spell and you may choose a new target for the copy.) / Tap target creature. It doesn't untap during its controller's next untap step. / Draw a card.

== Dack's Duplicate
{2}{U}{R} — Creature — Shapeshifter — 0/0 — rare
You may have this creature enter as a copy of any creature on the battlefield, except it has haste and dethrone. (Whenever it attacks the player with the most life or tied for most life, put a +1/+1 counter on it.)

== Guy in the Chair
{2}{G} — Creature — Human Advisor — 2/3 — common
{T}: Add one mana of any color. / Web Support — {2}{G}, {T}: Put a +1/+1 counter on target Spider. Activate only as a sorcery.

== Momentum Rumbler
{3}{R} — Creature — Dinosaur — 3/3 — uncommon
Whenever this creature attacks, if it doesn't have first strike, put a first strike counter on it. / Whenever this creature attacks, if it has first strike, it gains double strike until end of turn.

== Wakandan Drone Flock
{3}{W} — Artifact Creature — Robot — 3/3 — common
Flying / When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

== Akroan Sergeant
{2}{R} — Creature — Human Soldier — 2/2 — common
First strike (This creature deals combat damage before creatures without first strike.) / Renown 1 (When this creature deals combat damage to a player, if it isn't renowned, put a +1/+1 counter on it and it becomes renowned.)

== Grimoire of the Dead
{4} — Legendary Artifact — Book — mythic
{1}, {T}, Discard a card: Put a study counter on Grimoire of the Dead. / {T}, Remove three study counters from Grimoire of the Dead and sacrifice it: Put all creature cards from all graveyards onto the battlefield under your control. They're black Zombies in addition to their other colors and types.

== Goblin Guide
{R} — Creature — Goblin Scout — 2/2 — rare
Haste / Whenever this creature attacks, defending player reveals the top card of their library. If it's a land card, that player puts it into their hand.

== Hinterland Hermit // Hinterland Scourge
{1}{R} — Creature — Human Werewolf // Creature — Werewolf — 2/1 — common
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // This creature must be blocked if able. / At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

== Quill-Blade Laureate // Twofold Intent
{1}{W} // {1}{W} — Creature — Human Cleric // Sorcery — 1/1 — uncommon
Double strike / This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Target creature gets +1/+0 and gains double strike until end of turn.

== Ice Cage
{1}{U} — Enchantment — Aura — common
Enchant creature / Enchanted creature can't attack or block, and its activated abilities can't be activated. / When enchanted creature becomes the target of a spell or ability, destroy this Aura.

== Strefan, Maurer Progenitor
{2}{B}{R} — Legendary Creature — Vampire Noble — 3/2 — mythic
Flying / At the beginning of your end step, create a Blood token for each player who lost life this turn. / Whenever Strefan attacks, you may sacrifice two Blood tokens. If you do, you may put a Vampire card from your hand onto the battlefield tapped and attacking. It gains indestructible until end of turn.

== Quicksmith Rebel
{3}{R} — Creature — Human Artificer — 3/2 — rare
When this creature enters, target artifact you control gains "{T}: This artifact deals 2 damage to any target" for as long as you control this creature.

== Stronghold Overseer
{3}{B}{B}{B} — Creature — Demon — 5/5 — rare
Flying / Shadow (This creature can block or be blocked by only creatures with shadow.) / {B}{B}: Creatures with shadow get +1/+0 until end of turn and creatures without shadow get -1/-0 until end of turn.

== Abiding Grace
{2}{W} — Enchantment — uncommon
At the beginning of your end step, choose one — / • You gain 1 life. / • Return target creature card with mana value 1 from your graveyard to the battlefield.

== Questing Cosplayer
{1}{G} — Creature — Human Bard — 1/1 — rare
When Questing Cosplayer enters the battlefield, create a Questing Role token and attach it to target creature. (If you control another Role on it, put that one into the graveyard. Enchanted creature has all the abilities of Questing Beast.)

== Futurist Operative
{3}{U} — Creature — Human Ninja — 3/4 — uncommon
As long as this creature is tapped, it's a Human Citizen with base power and toughness 1/1 and can't be blocked. / {2}{U}: Untap this creature.

== Keen Duelist
{1}{B} — Creature — Human Wizard — 2/2 — rare
At the beginning of your upkeep, you and target opponent each reveal the top card of your library. You each lose life equal to the mana value of the card revealed by the other player. You each put the card you revealed into your hand.

== Biovisionary
{1}{G}{U} — Creature — Human Wizard — 2/3 — rare
At the beginning of the end step, if you control four or more creatures named Biovisionary, you win the game.

== Storm of Steel
{3}{R} — Sorcery — uncommon
Storm of Steel deals 2 damage to each of one or two targets.

== Convention Maro
{1}{G}{2/U}{2/R} — Legendary Creature — Elemental Gamer — 3/3 — rare
Whenever you cast a spell that [CHOICE A], create a green Elemental creature token named Maro with "This creature's power and toughness are each equal to the number of [CHOICE B]." / — As you create your deck, choose an [A] and a [B] — / • [A1] "is an Elemental" | [A2] "has a watermark or landscape orientation" | [A3] "targets a creature you control" / • [B1] "cards in your hand" | [B2] "card types among cards in your graveyard" | [B3] "artists among nonland, nontoken permanents you control"

== Uninvited Geist // Unimpeded Trespasser
{2}{U} — Creature — Spirit // Creature — Spirit — 2/2 — uncommon
Skulk (This creature can't be blocked by creatures with greater power.) / When this creature deals combat damage to a player, transform it. // This creature can't be blocked.

== Spectral Rider
{W}{W} — Creature — Spirit Knight — 2/2 — uncommon
Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.)

== Tainted Indulgence
{U}{B} — Instant — uncommon
Draw two cards. Then discard a card unless there are five or more mana values among cards in your graveyard.
