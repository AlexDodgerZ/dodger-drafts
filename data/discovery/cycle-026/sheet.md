# Tagging sheet: cycle-026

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
needs: targets-opponent
why: (17 Dec 2026, asked whether this card should follow the other crime cards: "All crime buildarounds care about interaction that targets, which usually isn't sweepers. Maybe sweepers can theoretically commit crimes sometimes (Such as Avengers Disassembled)". His need here read `interaction` until then.) crime = a card that cares about committing crimes. Several crime cards in one deck make sense. Not required, but the engine should think "this person has a mana dork, their deck may want another mana dork"; same for landfall and so on. Matching isn't only is-to-needs: it can also be is-to-is or needs-to-needs.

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

== Loki, God of Mischief
is: -
needs: targeted-ability
why: Loki, God of Mischief is marked as needing ETB effects. There was clearly some attempt to use logic there, but it's not quite right because Loki needs *any* ability, not necessarily an ETB, that targets. For instance, Elvish Visionary does not synergize with Loki. Flametongue Kavu does. Blinding Mage does. Llanowar Elves does not. So it needs to look for cards, not just with an activated ability or a triggered ability, but either one of those that targets. Lots of cards might need a specific, more narrow set of synergies. (16 Dec 2026)

== H.M.S. Bounty, Unlikely Timeship
is: -
needs: tribe-whale, proliferate, big-creatures
why: Some cards are supported if you just have one copy of a card you need. For example, HMS Bounty, Unlikely Timeship is well-supported even if you just have one Whale card because it's a tutor. (16 Dec 2026) Proliferate added at his word, 23 Dec 2026, asked whether Station cards look for it: "Yes, Station does look for Proliferate. Sorry I missed that tag when tagging the card myself."; the Whale alone still supports it. Big creatures added at his word, 25 Dec 2026, asked whether the Bounty also looks for big creatures to station it: "Yes, HMS Bounty can also look for big creatures to station".

== Kor Duelist
is: -
needs: equipment
why: For a lot of cards their level of supported-ness depends on how many of the cards that they need are available. So for a card like Kor Duelist, I would say it's "supported" if you have like three Equipment in your deck because you only need one Equipment at the same time as it. But a card like a Prowess creature might need like seven noncreature spells at least to be supported because you might need to cast multiple noncreature spells in a game to get good value out of the prowess creature. (16 Dec 2026)

== Galvanic Blast
is: -
needs: artifacts
why: (17 Dec 2026) I'd also like to add a "threshold" consideration. An easy example of this is Metalcraft. E.g. Galvanic Blast is always unsupported unless you happen to have three artifacts when you play it. So for example Galvanic Blast should be counted as supported when you have like 9 ways of getting artifacts in your deck (whether those are actual artifacts, things that make artifact tokens, or cards that can become artifacts like Inkmoth Nexus). But that calculation is based on the metalcraft threshold being three.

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
- `mana-sink`: Something to spend spare mana on (computed). Alex's rule, 17 Dec 2026: "cards that either cost 7+, or give card advantage, have X in the mana cost, or have an activated ability that can be activated multiple times in a turn (doesn't say 'activate only once each turn' and doesn't cost a tap)". A card that only replaces itself once is left out.
- `speed`: Has "Start your engines!" or a max speed ability. Speed cards want each other in a fast deck.
- `graveyard-ability`: Does something from your own graveyard: cast from there (flashback, escape, disturb), returns by itself (unearth, embalm), or has an ability that works there (Beetle, Legacy Criminal).
- `evasion-granting`: Gives another creature a way past blockers: flying, menace, can't be blocked and the like.
- `saboteur`: A creature with a "whenever this deals combat damage to a player" payoff (Scroll Thief), or an Aura or Equipment that gives its creature one (Curiosity; Alex, 15 Dec 2026). (computed)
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
- `artifact-tokens`: Makes artifact tokens: Treasure, Food, Clues, Blood, Maps, Powerstones and the like, or any token that is an artifact (computed). Not a token handed to the opponent.
- `lands-in-graveyard`: Puts your own lands into your graveyard: sacrifices or discards a land, or is a land that cycles or sacrifices itself (computed).
- `vigilance`: Creatures and Vehicles with vigilance, their own or one they give themselves under a condition (computed from the keyword).
- `double-strike`: Creatures and Vehicles with double strike, their own or one they give themselves under a condition (computed from the keyword).
- `first-strike`: Creatures and Vehicles with first strike, their own or one they give themselves under a condition (computed from the keyword).
- `deathtouch`: Creatures and Vehicles with deathtouch, their own or one they give themselves under a condition (computed from the keyword).
- `haste`: Creatures and Vehicles with haste, their own or one they give themselves under a condition (computed from the keyword).
- `hexproof`: Creatures and Vehicles with hexproof, their own or one they give themselves under a condition (computed from the keyword).
- `indestructible`: Creatures and Vehicles with indestructible, their own or one they give themselves under a condition (computed from the keyword).
- `lifelink`: Creatures and Vehicles with lifelink, their own or one they give themselves under a condition (computed from the keyword).
- `menace`: Creatures and Vehicles with menace, their own or one they give themselves under a condition (computed from the keyword).
- `reach`: Creatures and Vehicles with reach, their own or one they give themselves under a condition (computed from the keyword).
- `trample`: Creatures and Vehicles with trample, their own or one they give themselves under a condition (computed from the keyword).
- `ward`: Creatures and Vehicles with ward, their own or one they give themselves under a condition (computed from the keyword).
- `discounted-highcost`: A card with mana value 4 or more that has a way to cost less: delve, affinity, convoke, improvise, emerge, evoke, madness, suspend, "this spell costs less", an alternative cost (computed).
- `freeze`: Keeps an opposing permanent tapped past this turn: stun counters, "doesn't untap during its controller's next untap step" (computed). A freeze that does not tap by itself asks for `tapper`.
- `land-creatures`: Turns your lands into creatures (earthbend, awaken, a land that becomes a creature) or rewards land creatures (computed). Like goes with like.
- `mutate`: Has mutate or rewards mutating (computed from the keyword). Mutate cards want each other and a non-Human creature to mutate onto (`has:creature+not:human`).
- `targeted-ability`: A permanent with an activated or triggered ability that targets (computed): Flametongue Kavu, Blinding Mage, Equipment. Not spells, not Auras.
- `kill`: Removal that makes a creature die (computed): destroy, damage, -X/-X, an edict, a fight. Not exile, not an Aura that pacifies.
- `enters-ability`: A noncreature permanent with an enters ability (computed): Oblivion Ring, Mesmerizing Dose. No need asks for it by name; the word `etb` inside a joined need reads it too, so `has:permanent+etb` brings these and plain `etb` (flicker) stays creatures.
- `taps-own`: Taps your own creatures as a cost or an effect (computed): convoke, crew, saddle, station, "tap an untapped creature you control".
- `pays-life`: Costs you life by its own text (computed): a life payment, "you lose N life", Phyrexian mana.
- `self-damage`: Deals damage to your own creatures (computed): a sweep that hits both sides, or a repeatable 1-damage ping.
- `sacrifice-fodder`: Something cheap to sacrifice (computed). Alex's rule, 17 Dec 2026: "creatures that cost 2 or less with an ETB or death trigger, and cards that make tokens that are 2/2 or smaller" (Baloth Cage Trap's 4/4 does not count).
- `repeatable-ability`: A permanent with an activated ability that costs mana, no tap, and can be used more than once a turn at instant speed (computed): the last clause of Alex's mana-sink rule, kept apart because firebending asks for exactly it. Asked for through `has:instant|flash|repeatable-ability`.
- `big-creatures`: A creature with power 4 or more (computed). Shown so the audit page says what the need `big-creatures` counts.
- `land-destruction`: Destroys, exiles or makes a player sacrifice lands (computed): Stone Rain, Pillage, Ghost Quarter, Invader Parasite. No need asks for it yet.
- `graveyard-exile`: Exiles cards from your own graveyard as a cost or an effect (computed): delve, escape, collect evidence, "exile two cards from your graveyard".
- `valiant-abilities`: A permanent with an activated or triggered ability that can target a creature of yours without harming it (computed): Devotee of Strength, Equipment, mentor, backup. Spells that do it are `heroic`.
- `targets-opponent`: Targets an opponent or something of theirs (computed): removal, burn, counterspells, discard, bounce, graveyard hate, and any sweeper that says "target". A sweeper that targets nothing does not.
- `five-color`: Makes mana of any color, or all five at once (computed): Iridescent Tiger, Chromatic Lantern, a land that taps for any color.
- `protection`: Has protection from something (computed from the keyword).
- `blink`: Flickers or bounces your own permanent (computed): exile-and-return, "return a creature you control to its owner's hand", ninjutsu, champion.
- `learn`: Has Learn (computed).
- `attackers`: A creature that is attacking by turn three (mana value 3 or less with power 2 or more, or haste), or a card that makes two or more creature tokens (computed). Broad: never a theme by supply.
- `hand-size`: Keeps a hand full (computed): no maximum hand size, or draws three or more cards at once. Light unless it lifts the maximum.
- `opp-draw`: Makes an opponent draw (computed): "each player draws", "target player draws". Light unless it does so every turn.
- `graveyard-types`: Puts an unusual card type into your graveyard (computed): a noncreature artifact, enchantment, land, planeswalker or battle that sacrifices itself, cycles, or is a Saga.
- `duplicate`: A second copy of a card already in the draft (computed, on the copy only): what cards that reward two cards of one name ask for.
- `coin-flip`: Flips a coin (computed).
- `cast-from-graveyard`: Is cast from your graveyard (computed): flashback, escape, disturb, jump-start, retrace, aftermath, harmonize.
- `big-tokens`: Makes a creature token with power 3 or more (computed).
- `cheat-into-play`: Puts a creature or permanent card onto the battlefield from hand, the top of the library or a search, with no small cap on its mana value (computed).
- `removal`: Kills, exiles, bounces or neutralizes opposing permanents.
- `burn`: Deals direct damage.
- `card-advantage`: Draws, looks at or generates extra cards.
- `fixing`: Helps cast other colors (nonland: any-color mana, land search). Multicolor lands are computed.
- `ramp`: Adds mana or extra lands.
- `evasion`: A creature that gets past blockers: flying, menace, trample, shadow, fear, intimidate, skulk, horsemanship, or its own "can't be blocked" (computed). Meets the need `evasion`.
- `combat-trick`: Instant-speed pump or protection.
- `recursion`: Returns cards from the graveyard.
- `counterspell`: Counters spells.
- `sweeper`: Hits many creatures at once.
- `tutor`: Searches the library for a nonland card.

**Needs** (also: `tribe-<type>` or `tribe-<a>|<b>`, `devotion-<color>`, `card:Card_Name`, `has:type+mv<=N`)
- `landfall`: Lands entering beyond one per turn.
- `creatures`: Lots of creatures.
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
- `evasion`: A creature that gets past blockers, by any means: flying, menace, trample, shadow, fear, intimidate, skulk, horsemanship, or "can't be blocked". The parent of `fliers` on the needs side (Alex, 15 Dec 2026). Asked for by Auras and Equipment that reward hitting the player.
- `fixing`: Mana fixing: lands and mana sources that make two or more colors. Asked for by gold cards with three or more colored mana symbols (hybrid symbols not counted). A want only: it pairs, and never carries a score gap unless it is the card's only need.
- `recursion`: Returns cards from your graveyard to your hand or to play (the role `recursion`), for "whenever one or more cards leave your graveyard" (Alex on Teval's Judgment, 17 Dec 2026).

**Parents**: removal → interaction, burn → interaction, counterspell → interaction, sweeper → interaction, bounce → interaction, tapper → interaction, opp-discard → interaction, steal → interaction

## Cards (60)

== Land Tax
{W} — Enchantment — mythic
At the beginning of your upkeep, if an opponent controls more lands than you, you may search your library for up to three basic land cards, reveal them, put them into your hand, then shuffle.

== Abiding Grace
{2}{W} — Enchantment — uncommon
At the beginning of your end step, choose one — / • You gain 1 life. / • Return target creature card with mana value 1 from your graveyard to the battlefield.

== Living Terrain
{2}{G}{G} — Enchantment — Aura — uncommon
Enchant land / Enchanted land is a 5/6 green Treefolk creature that's still a land.

== Curator of Sun's Creation
{3}{R} — Creature — Human Artificer — 3/3 — uncommon
Whenever you discover, discover again for the same value. This ability triggers only once each turn.

== No-Regrets Egret
{1}{U} — Creature — Bird Scout — 2/2 — rare
Flying / Any time you could mulligan and No-Regrets Egret is in your hand, you may reveal No-Regrets Egret. If you do, look at the top two cards of your library. (Put those cards back in the same order. You can still mulligan.)

== Opal Guardian
{W}{W}{W} — Enchantment — rare
When an opponent casts a creature spell, if this permanent is an enchantment, this enchantment becomes a 3/4 Gargoyle creature with flying and protection from red.

== Trickster's Stratagem
{3}{U} — Sorcery — common
The owner of target creature an opponent controls puts it into their library second from the top or on the bottom. Then up to one target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)

== Charging Griffin
{3}{W} — Creature — Griffin — 2/2 — common
Flying (This creature can't be blocked except by creatures with flying or reach.) / Whenever this creature attacks, it gets +1/+1 until end of turn.

== Rethink
{2}{U} — Instant — common
Counter target spell unless its controller pays {X}, where X is its mana value.

== Skyhunter Prowler
{2}{W} — Creature — Cat Knight — 1/3 — common
Flying, vigilance (This creature can't be blocked except by creatures with flying or reach, and attacking doesn't cause this creature to tap.)

== Elgaud Shieldmate
{3}{U} — Creature — Human Soldier — 2/3 — common
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.) / As long as this creature is paired with another creature, both creatures have hexproof. (They can't be the targets of spells or abilities your opponents control.)

== Disturbed Slumber
{1}{G} — Instant — common
Until end of turn, target land you control becomes a 4/4 Dinosaur creature with reach and haste. It's still a land. It must be blocked this turn if able.

== As Foretold
{2}{U} — Enchantment — mythic
At the beginning of your upkeep, put a time counter on this enchantment. / Once each turn, you may pay {0} rather than pay the mana cost for a spell you cast with mana value X or less, where X is the number of time counters on this enchantment.

== Grendel, Spawn of Knull
{3}{B} — Legendary Creature — Symbiote Dragon Villain — 3/3 — uncommon
Flying (This creature can't be blocked except by creatures with flying or reach.) / Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)

== Blightbeetle
{1}{B} — Creature — Insect — 1/1 — uncommon
Protection from green (This creature can't be blocked, targeted, dealt damage, enchanted, or equipped by anything green.) / Creatures your opponents control can't have +1/+1 counters put on them.

== Gathering of Darkness
{3}{B} — Sorcery — uncommon
Return up to one target creature card from your graveyard to your hand. / Amass Goblins 3. (Put three +1/+1 counters on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

== Erica Ortegas, Plucky Pilot
{3}{R} — Legendary Creature — Human Pilot — 3/3 — uncommon
Haste / Whenever Erica Ortegas becomes tapped, you may put a land card from your hand onto the battlefield. If you do, return a land you control to its owner's hand at the beginning of the next end step.

== Luxknight Breacher
{3}{W} — Creature — Human Knight — 2/2 — common
This creature enters with a +1/+1 counter on it for each other creature and/or artifact you control.

== Osai Vultures
{1}{W} — Creature — Bird — 1/1 — common
Flying / At the beginning of each end step, if a creature died this turn, put a carrion counter on this creature. / Remove two carrion counters from this creature: This creature gets +1/+1 until end of turn.

== Voidstone Gargoyle
{3}{W}{W} — Creature — Gargoyle — 3/3 — rare
Flying / As this creature enters, choose a nonland card name. / Spells with the chosen name can't be cast. / Activated abilities of sources with the chosen name can't be activated.

== Hydro-Man, Fluid Felon
{U}{U} — Legendary Creature — Elemental Villain — 2/2 — rare
Whenever you cast a blue spell, if Hydro-Man is a creature, he gets +1/+1 until end of turn. / At the beginning of your end step, untap Hydro-Man. Until your next turn, he becomes a land and gains "{T}: Add {U}." (He's not a creature during that time.)

== Waterlogged Hulk // Watertight Gondola
{U} — Artifact // Artifact — Vehicle — uncommon
{T}: Mill a card. (Put the top card of your library into your graveyard.) / Craft with Island {3}{U} ({3}{U}, Exile this artifact, Exile an Island you control or an Island card from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Vigilance / Descend 8 — This Vehicle can't be blocked as long as there are eight or more permanent cards in your graveyard. / Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

== Coral Colony
{1}{U} — Creature — Wall — 1/4 — uncommon
Defender / {1}{U}, {T}: Target player mills X cards, where X is the number of creatures you control with defender. (To mill a card, a player puts the top card of their library into their graveyard.)

== Cryptic Coat
{2}{U} — Artifact — Equipment — rare
When this Equipment enters, cloak the top card of your library, then attach this Equipment to it. (To cloak a card, put it onto the battlefield face down as a 2/2 creature with ward {2}. Turn it face up any time for its mana cost if it's a creature card.) / Equipped creature gets +1/+0 and can't be blocked. / {1}{U}: Return this Equipment to its owner's hand.

== Hungry Graffalon
{3}{G} — Creature — Giraffe — 3/4 — common
Reach / Increment (Whenever you cast a spell, if the amount of mana you spent is greater than this creature's power or toughness, put a +1/+1 counter on this creature.)

== Seht's Tiger
{2}{W}{W} — Creature — Cat — 3/3 — rare
Flash (You may cast this spell any time you could cast an instant.) / When this creature enters, you gain protection from the color of your choice until end of turn. (You can't be targeted, dealt damage, or enchanted by anything of the chosen color.)

== Dominion Saboteur
{4}{U} — Creature — Shapeshifter — 3/3 — uncommon
You may have this creature enter as a copy of any artifact or creature on the battlefield, except it isn't legendary. If you do, it enters with additional counters on it equal to the same number and kinds of counters the copied permanent has on it.

== Prosperous Pirates
{4}{U} — Creature — Human Pirate — 3/4 — common
When this creature enters, create two Treasure tokens. (They're artifacts with "{T}, Sacrifice this token: Add one mana of any color.")

== Swampbenders
{4}{G}{G} — Creature — Human Druid Ally — */* — rare
Swampbenders's power and toughness are each equal to the number of Swamps on the battlefield. / Lands you control are Swamps in addition to their other types.

== Privileged Position
{2}{G/W}{G/W}{G/W} — Enchantment — rare
({G/W} can be paid with either {G} or {W}.) / Other permanents you control have hexproof. (They can't be the targets of spells or abilities your opponents control.)

== Haze Frog
{3}{G}{G} — Creature — Frog — 2/1 — common
Flash (You may cast this spell any time you could cast an instant.) / When this creature enters, prevent all combat damage that other creatures would deal this turn.

== Rebuke
{2}{W} — Instant — common
Destroy target attacking creature.

== Vraska's Finisher
{2}{B} — Creature — Gorgon Assassin — 3/2 — common
When this creature enters, destroy target creature or planeswalker an opponent controls that was dealt damage this turn.

== Skulking Knight
{2}{B} — Creature — Zombie Knight — 3/3 — common
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.) / When this creature becomes the target of a spell or ability, sacrifice it.

== Breya's Apprentice
{2}{R} — Artifact Creature — Human Artificer — 2/3 — rare
When this creature enters, create a 1/1 colorless Thopter artifact creature token with flying. / {T}, Sacrifice an artifact: Choose one — / • Exile the top card of your library. Until the end of your next turn, you may play that card. / • Target creature gets +2/+0 until end of turn.

== Growing Dread
{G}{U} — Enchantment — uncommon
Flash / When this enchantment enters, manifest dread. (Look at the top two cards of your library. Put one onto the battlefield face down as a 2/2 creature and the other into your graveyard. Turn it face up any time for its mana cost if it's a creature card.) / Whenever you turn a permanent face up, put a +1/+1 counter on it.

== Dread Slaver
{3}{B}{B} — Creature — Zombie Horror — 3/5 — rare
Whenever a creature dealt damage by this creature this turn dies, return it to the battlefield under your control. That creature is a black Zombie in addition to its other colors and types.

== Stormwild Capridor
{2}{W} — Creature — Bird Goat — 1/3 — uncommon
Flying / If noncombat damage would be dealt to this creature, prevent that damage. Put a +1/+1 counter on this creature for each 1 damage prevented this way.

== Sea Gate Restoration // Sea Gate, Reborn
{4}{U}{U}{U} — Sorcery // Land — mythic
Draw cards equal to the number of cards in your hand plus one. You have no maximum hand size for the rest of the game. // As this land enters, you may pay 3 life. If you don't, it enters tapped. / {T}: Add {U}.

== Abbot of the Sacred Meeple
{1}{W} — Creature — Human Monk — 2/2 — rare
Sinecure (This creature can occupy a space two spaces higher on the Monk Track than its power.) / Once on each of your odd-numbered (beige) production phases, you may spend two additional sheep when constructing a building. If you do, you may activate the lesser production ability of any building of prestige 5 or lower you control. Exceptions: Apiary, Cobbler (but not Shoemaker), Wainwright.

== Balduvian Bears
{1}{G} — Creature — Bear — 2/2 — common
(no rules text)

== Sulfuric Vortex
{1}{R}{R} — Enchantment — rare
At the beginning of each player's upkeep, this enchantment deals 2 damage to that player. / If a player would gain life, that player gains no life instead.

== Lowland Tracker
{4}{W} — Creature — Human Soldier — 2/2 — common
First strike / Provoke (Whenever this creature attacks, you may have target creature defending player controls untap and block it if able.)

== Stream of Acid
{2}{B}{B} — Sorcery — uncommon
Destroy target land or nonblack creature.

== Tallyman of Nurgle
{2}{B} — Creature — Astartes Warrior — 2/3 — rare
Lifelink / The Seven-fold Chant — At the beginning of your end step, if a creature died this turn, you draw a card and you lose 1 life. If seven or more creatures died this turn, instead you draw seven cards and you lose 7 life.

== Tomik, Distinguished Advokist
{W}{W} — Legendary Creature — Human Advisor — 2/3 — rare
Flying / Lands on the battlefield and land cards in graveyards can't be the targets of spells or abilities your opponents control. / Your opponents can't play land cards from graveyards.

== Voice of Resurgence
{G}{W} — Creature — Elemental — 2/2 — rare
Whenever an opponent casts a spell during your turn and when this creature dies, create a green and white Elemental creature token with "This token's power and toughness are each equal to the number of creatures you control."

== Gitaxian Raptor
{2}{U} — Creature — Phyrexian Bird — 1/4 — common
Flying / This creature enters with three oil counters on it. / Remove an oil counter from this creature: This creature gets +1/-1 until end of turn.

== Fey Steed
{2}{W}{W} — Creature — Elk — 4/4 — rare
Whenever this creature attacks, another target attacking creature you control gains indestructible until end of turn. / Whenever a creature or planeswalker you control becomes the target of a spell or ability an opponent controls, you may draw a card.

== Dawnray Archer
{2}{U} — Creature — Human Archer — 1/1 — uncommon
Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.) / {W}, {T}: This creature deals 1 damage to target attacking or blocking creature.

== Drakuseth, Maw of Flames
{4}{R}{R}{R} — Legendary Creature — Dragon — 7/7 — rare
Flying / Whenever Drakuseth attacks, Drakuseth deals 4 damage to any target and 3 damage to each of up to two other targets.

== Visions of Brutality
{1}{B} — Enchantment — Aura — uncommon
Devoid (This card has no color.) / Enchant creature / Enchanted creature can't block. / Whenever enchanted creature deals damage, its controller loses that much life.

== Together as One
{6} — Sorcery — rare
Converge — Target player draws X cards, Together as One deals X damage to any target, and you gain X life, where X is the number of colors of mana spent to cast this spell.

== Steal the Show
{2}{R} — Sorcery — rare
Choose one or both — / • Target player discards any number of cards, then draws that many cards. / • Steal the Show deals damage equal to the number of instant and sorcery cards in your graveyard to target creature or planeswalker.

== Sunspine Lynx
{2}{R}{R} — Creature — Elemental Cat — 5/4 — rare
Players can't gain life. / Damage can't be prevented. / When this creature enters, it deals damage to each player equal to the number of nonbasic lands that player controls.

== Longhorn Sharpshooter
{2}{R} — Creature — Minotaur Rogue — 3/3 — uncommon
Reach / When this card becomes plotted, it deals 2 damage to any target. / Plot {3}{R} (You may pay {3}{R} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

== Awakening of Vitu-Ghazi
{3}{G}{G} — Instant — rare
Put nine +1/+1 counters on target land you control. It becomes a legendary 0/0 Elemental creature with haste named Vitu-Ghazi. It's still a land.

== Scalpelexis
{4}{U} — Creature — Beast — 1/5 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.) / Whenever this creature deals combat damage to a player, that player exiles the top four cards of their library. If two or more of those cards have the same name, repeat this process.

== Aurification
{2}{W}{W} — Enchantment — rare
Whenever a creature deals damage to you, put a gold counter on it. / Each creature with a gold counter on it is a Wall in addition to its other creature types and has defender. (Those creatures can't attack.) / When this enchantment leaves the battlefield, remove all gold counters from all creatures.

== Kellan, the Kid
{G}{W}{U} — Legendary Creature — Human Faerie Rogue — 3/3 — mythic
Flying, lifelink / Whenever you cast a spell from anywhere other than your hand, you may cast a permanent spell with equal or lesser mana value from your hand without paying its mana cost. If you don't, you may put a land card from your hand onto the battlefield.
