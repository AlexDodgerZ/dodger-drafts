# Tagging sheet: cycle-001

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

## Tags that already exist (use these names when the idea is the same)

**Is-tags and roles**
- `tokens`: Creates tokens.
- `counters`: Puts +1/+1 counters on creatures.
- `graveyard`: Fills your graveyard: mill, surveil, discard, cycling, self-sacrifice.
- `artifacts`: Makes artifact tokens (Treasure, Clue, Food, Map...). Artifact cards are computed; only tag non-artifact cards that make artifacts.
- `enchantments`: Makes enchantment tokens or returns enchantments. Enchantment cards are computed.
- `lifegain`: Gains life (including lifelink and Food).
- `spells`: Copies or casts extra instants/sorceries. Instant and sorcery cards are computed.
- `equipment`: Makes or fetches Equipment. Equipment cards are computed.
- `vehicles`: Makes or fetches Vehicles. Vehicle cards are computed.
- `snow`: Is a snow permanent or makes snow mana (snow type line is not computed yet).
- `discard`: Your own discard outlets: rummaging, looting, discard costs, cycling (computed; tag only unusual ones).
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

**Parents**: removal → interaction, burn → interaction, counterspell → interaction, sweeper → interaction, bounce → interaction, tapper → interaction, opp-discard → interaction

## Cards (60)

== Vexing Arcanix
{4} — Artifact — rare
{3}, {T}: Target player chooses a card name, then reveals the top card of their library. If that card has the chosen name, that player puts it into their hand. Otherwise, they put it into their graveyard and this artifact deals 2 damage to them.

== Mistfire Weaver
{3}{U} — Creature — Djinn Wizard — 3/1 — uncommon
Flying / Morph {2}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.) / When this creature is turned face up, target creature you control gains hexproof until end of turn.

== Fire-Field Ogre
{1}{U}{B}{R} — Creature — Ogre Mutant — 4/2 — uncommon
First strike / Unearth {U}{B}{R} ({U}{B}{R}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

== Gutter Skulk
{1}{B} — Creature — Zombie Rat — 2/2 — common
(no rules text)

== Entropic Specter
{3}{B}{B} — Creature — Specter Spirit — */* — rare
Flying / As this creature enters, choose an opponent. / Entropic Specter's power and toughness are each equal to the number of cards in the chosen player's hand. / Whenever this creature deals damage to a player, that player discards a card.

== Trustworthy Scout
{1}{W} — Creature — Human Scout — 2/2 — common
{1}{W}, Exile this card from your graveyard: Search your library for a card named Trustworthy Scout, reveal it, put it into your hand, then shuffle.

== Blood Divination
{3}{B} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice a creature. / Draw three cards.

== Emeritus of Truce // Swords to Plowshares
{1}{W}{W} // {W} — Creature — Cat Cleric // Instant — 3/3 — mythic
When this creature enters, target player creates a 1/1 white and black Inkling creature token with flying. Then if an opponent controls more creatures than you, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Exile target creature. Its controller gains life equal to its power.

== Viewpoint Synchronization
{4}{G} — Sorcery — uncommon
Freerunning {2}{G} (You may cast this spell for its freerunning cost if you dealt combat damage to a player this turn with an Assassin or commander.) / Search your library for up to three basic land cards and reveal them. Put two of them onto the battlefield tapped and the other into your hand, then shuffle.

== Goblin Psychopath
{3}{R} — Creature — Goblin Mutant — 5/5 — uncommon
Whenever this creature attacks or blocks, flip a coin. If you lose the flip, the next time it would deal combat damage this turn, it deals that damage to you instead.

== Treacherous Urge
{4}{B} — Instant — uncommon
Target opponent reveals their hand. You may put a creature card from it onto the battlefield under your control. That creature gains haste. Sacrifice it at the beginning of the next end step.

== Kuroki, Thief of Talents
{4}{B} — Legendary Creature — Spirit — 4/4 — rare
Menace / At the beginning of your end step, target opponent may draw four cards. If they do, look at that player's hand and you may cast a spell from their hand without paying its mana cost. If they don't, put two +1/+1 counters on Kuroki.

== Inkwell Leviathan
{7}{U}{U} — Artifact Creature — Leviathan — 7/11 — rare
Trample / Islandwalk (This creature can't be blocked as long as defending player controls an Island.) / Shroud (This creature can't be the target of spells or abilities.)

== Giant Tortoise
{1}{U} — Creature — Turtle — 1/1 — common
This creature gets +0/+3 as long as it's untapped.

== Wretched Banquet
{B} — Sorcery — common
Destroy target creature if it has the least power or is tied for least power among creatures on the battlefield.

== Adult Gold Dragon
{3}{R}{W} — Creature — Dragon — 4/3 — rare
Flying, lifelink, haste

== Alpha Kavu
{2}{G} — Creature — Kavu — 2/2 — uncommon
{1}{G}: Target Kavu creature gets -1/+1 until end of turn.

== Dawn Charm
{1}{W} — Instant — uncommon
Choose one — / • Prevent all combat damage that would be dealt this turn. / • Regenerate target creature. / • Counter target spell that targets you.

== Wildheart Invoker
{2}{G}{G} — Creature — Elf Shaman — 4/3 — common
{8}: Target creature gets +5/+5 and gains trample until end of turn. (It can deal excess combat damage to the player or planeswalker it's attacking.)

== Wilson, Refined Grizzly
{1}{G} — Legendary Creature — Bear Warrior — 2/2 — uncommon
This spell can't be countered. / Reach, vigilance, trample / Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.) / Choose a Background (You can have a Background as a second commander.)

== Lifespark Spellbomb
{1} — Artifact — common
{G}, Sacrifice this artifact: Until end of turn, target land becomes a 3/3 creature that's still a land. / {1}, Sacrifice this artifact: Draw a card.

== Invasion of Moag // Bloomwielder Dryads
{2}{G}{W} — Battle — Siege // Creature — Dryad — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.) / When this Siege enters, put a +1/+1 counter on each creature you control. // Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.) / At the beginning of your end step, put a +1/+1 counter on target creature you control.

== Eyes Everywhere
{2}{U} — Enchantment — uncommon
At the beginning of your upkeep, scry 1. / {5}{U}: Exchange control of this enchantment and target nonland permanent. Activate only as a sorcery.

== Pitiless Gorgon
{1}{B/G}{B/G} — Creature — Gorgon — 2/2 — common
Deathtouch

== Satoru, the Infiltrator
{U}{B} — Legendary Creature — Human Ninja Rogue — 2/3 — rare
Menace / Whenever Satoru and/or one or more other nontoken creatures you control enter, if none of them were cast or no mana was spent to cast them, draw a card.

== Furnace Strider
{4}{R} — Creature — Phyrexian Beast — 4/5 — common
This creature enters with two oil counters on it. / Remove an oil counter from this creature: Target creature you control gains haste until end of turn.

== Celestial Archon
{3}{W}{W} — Enchantment Creature — Archon — 4/4 — rare
Bestow {5}{W}{W} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.) / Flying, first strike / Enchanted creature gets +4/+4 and has flying and first strike.

== Atris, Oracle of Half-Truths
{2}{U}{B} — Legendary Creature — Human Advisor — 3/2 — rare
Menace / When Atris enters, target opponent looks at the top three cards of your library and separates them into a face-down pile and a face-up pile. Put one pile into your hand and the other into your graveyard.

== Arrest
{2}{W} — Enchantment — Aura — common
Enchant creature / Enchanted creature can't attack or block, and its activated abilities can't be activated.

== Run for Your Life
{U}{R} — Instant — rare
One or two target creatures each gain haste until end of turn. They can't be blocked this turn except by creatures with haste. / Escape—{2}{U}{R}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

== Uncage the Menagerie
{X}{G}{G} — Sorcery — mythic
Search your library for up to X creature cards with different names that each have mana value X, reveal them, put them into your hand, then shuffle.

== Overbeing of Myth
{G/U}{G/U}{G/U}{G/U}{G/U} — Creature — Spirit Avatar — */* — rare
Overbeing of Myth's power and toughness are each equal to the number of cards in your hand. / At the beginning of your draw step, draw an additional card.

== Assassin Den
{3}{U} — Creature — Wall — 2/4 — uncommon
Defender (This creature can't attack.) / {3}{U}: Put a +1/+1 counter on target creature you control. It can't be blocked this turn. Activate only as a sorcery.

== Court Archers
{2}{G} — Creature — Human Archer — 1/3 — common
Reach (This creature can block creatures with flying.) / Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)

== Sire of Stagnation
{4}{U}{B} — Creature — Eldrazi — 5/7 — mythic
Devoid (This card has no color.) / Whenever a land an opponent controls enters, that player exiles the top two cards of their library and you draw two cards.

== Gilt-Leaf Winnower
{3}{B}{B} — Creature — Elf Warrior — 4/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.) / When this creature enters, you may destroy target non-Elf creature whose power and toughness aren't equal.

== Trial of Knowledge
{3}{U} — Enchantment — uncommon
When this enchantment enters, draw three cards, then discard a card. / When a Cartouche you control enters, return this enchantment to its owner's hand.

== Reckless Scholar
{2}{U} — Creature — Human Wizard — 2/1 — common
{T}: Target player draws a card, then discards a card.

== Rush of Knowledge
{4}{U} — Sorcery — uncommon
Draw cards equal to the greatest mana value among permanents you control.

== Roc Hatchling
{R} — Creature — Bird — 0/1 — uncommon
This creature enters with four shell counters on it. / At the beginning of your upkeep, remove a shell counter from this creature. / As long as this creature has no shell counters on it, it gets +3/+2 and has flying.

== Runehorn Hellkite
{5}{R} — Creature — Dragon — 5/5 — rare
Flying / {5}{R}, Exile this card from your graveyard: Each player discards their hand, then draws seven cards.

== Rubinia Soulsinger
{2}{G}{W}{U} — Legendary Creature — Faerie — 2/3 — rare
You may choose not to untap Rubinia Soulsinger during your untap step. / {T}: Gain control of target creature for as long as you control Rubinia Soulsinger and Rubinia Soulsinger remains tapped.

== Chilling Grasp
{2}{U} — Instant — uncommon
Tap up to two target creatures. Those creatures don't untap during their controller's next untap step. / Madness {3}{U} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

== Agent of Masks
{3}{W}{B} — Creature — Human Advisor — 2/3 — uncommon
At the beginning of your upkeep, each opponent loses 1 life. You gain life equal to the life lost this way.

== Insectoid Exterminator
{2}{B} — Creature — Insect Mutant — 2/2 — common
Flying / Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

== Finale of Eternity
{X}{B}{B} — Sorcery — mythic
Destroy up to three target creatures with toughness X or less. If X is 10 or more, return all creature cards from your graveyard to the battlefield.

== Teleportal
{U}{R} — Sorcery — uncommon
Target creature you control gets +1/+0 until end of turn and can't be blocked this turn. / Overload {3}{U}{R} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

== Ivy Seer
{3}{G} — Creature — Elf Wizard — 1/1 — uncommon
{2}{G}, {T}: Reveal any number of green cards in your hand. Target creature gets +X/+X until end of turn, where X is the number of cards revealed this way.

== Toxic Scorpion
{1}{G} — Creature — Scorpion — 1/1 — common
Deathtouch / When this creature enters, another target creature you control gains deathtouch until end of turn.

== Katabatic Winds
{2}{G} — Enchantment — rare
Phasing (This phases in or out before you untap during each of your untap steps. While it's phased out, it's treated as though it doesn't exist.) / Creatures with flying can't attack or block, and their activated abilities with {T} in their costs can't be activated.

== Snake Basket
{4} — Artifact — rare
{X}, Sacrifice this artifact: Create X 1/1 green Snake creature tokens. Activate only as a sorcery.

== Akul the Unrepentant
{B}{B}{R}{R} — Legendary Creature — Scorpion Dragon Rogue — 5/5 — rare
Flying, trample / Sacrifice three other creatures: You may put a creature card from your hand onto the battlefield. Activate only as a sorcery and only once each turn.

== Sphinx of Clear Skies
{3}{U}{U} — Creature — Sphinx — 5/5 — mythic
Flying, ward {2} / Domain — Whenever this creature deals combat damage to a player, reveal the top X cards of your library, where X is the number of basic land types among lands you control. An opponent separates those cards into two piles. Put one pile into your hand and the other into your graveyard. (Piles can be empty.)

== Mind Drain
{2}{B} — Sorcery — common
Target opponent discards two cards, mills a card, and loses 1 life. You gain 1 life. (To mill a card, a player puts the top card of their library into their graveyard.)

== Curious Pair // Treats to Share
{1}{G} // {G} — Creature — Human Peasant // Sorcery — Adventure — 1/3 — common
 // Create a Food token. (Then exile this card. You may cast the creature later from exile. A Food token is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

== Razorgrass Invoker
{3}{G} — Creature — Elf Scout — 4/3 — common
Vigilance (Attacking doesn't cause this creature to tap.) / {8}: This creature and up to one other target creature each get +3/+3 until end of turn.

== Druid of Purification
{3}{G} — Creature — Human Druid — 2/3 — rare
When this creature enters, starting with you, each player may choose an artifact or enchantment you don't control. Destroy each permanent chosen this way.

== Dream Thrush
{1}{U} — Creature — Bird — 1/1 — common
Flying / {T}: Target land becomes the basic land type of your choice until end of turn.

== Frenzied Arynx
{2}{R}{G} — Creature — Cat Beast — 3/3 — common
Riot (This creature enters with your choice of a +1/+1 counter or haste.) / Trample / {4}{R}{G}: This creature gets +3/+0 until end of turn.

== Windrider Eel
{3}{U} — Creature — Fish — 2/2 — common
Flying / Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.
