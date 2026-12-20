# Tagging sheet: cycle-022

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
needs: tribe-whale
why: Some cards are supported if you just have one copy of a card you need. For example, HMS Bounty, Unlikely Timeship is well-supported even if you just have one Whale card because it's a tutor. (16 Dec 2026)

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

== Faerie Artisans
{3}{U} — Creature — Faerie Artificer — 2/2 — rare
Flying / Whenever a nontoken creature an opponent controls enters, create a token that's a copy of that creature except it's an artifact in addition to its other types. Then exile all other tokens created with this creature.

== Dauntless Dismantler
{1}{W} — Creature — Human Artificer — 1/4 — uncommon
Artifacts your opponents control enter tapped. / {X}{X}{W}, Sacrifice this creature: Destroy each artifact with mana value X.

== Noble Ox
{3}{W} — Creature — Noble Ox — 2/4 — rare
Flash / When Noble Ox enters the battlefield, all unblocked creatures attacking you become blocked by Noble Ox. / Noble Ox can block any number of creatures.

== Enlightened Maniac
{3}{U} — Creature — Human — 0/2 — common
When this creature enters, create a 3/2 colorless Eldrazi Horror creature token.

== Conqueror's Pledge
{2}{W}{W}{W} — Sorcery — rare
Kicker {6} (You may pay an additional {6} as you cast this spell.) / Create six 1/1 white Kor Soldier creature tokens. If this spell was kicked, create twelve of those tokens instead.

== Highspire Bell-Ringer
{2}{U} — Creature — Djinn Monk — 1/4 — common
Flying / The second spell you cast each turn costs {1} less to cast.

== Tomik, Distinguished Advokist
{W}{W} — Legendary Creature — Human Advisor — 2/3 — rare
Flying / Lands on the battlefield and land cards in graveyards can't be the targets of spells or abilities your opponents control. / Your opponents can't play land cards from graveyards.

== Bold Plagiarist
{3}{B} — Creature — Vampire Rogue — 2/2 — rare
Flash / Whenever an opponent puts one or more counters on a creature they control, they put the same number and kind of counters on this creature.

== Pathbreaker Wurm
{4}{G}{G} — Creature — Wurm — 6/4 — common
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.) / As long as this creature is paired with another creature, both creatures have trample.

== Spectral Gateguards
{4}{W} — Creature — Spirit Soldier — 2/5 — common
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.) / As long as this creature is paired with another creature, both creatures have vigilance.

== Sphere Grid
{1}{G} — Enchantment — rare
Whenever a creature you control deals combat damage to a player, put a +1/+1 counter on that creature. / Unlock Ability — Creatures you control with +1/+1 counters on them have reach and trample.

== Tragic Arrogance
{3}{W}{W} — Sorcery — rare
For each player, you choose from among the permanents that player controls an artifact, a creature, an enchantment, and a planeswalker. Then each player sacrifices all other nonland permanents they control.

== Land Tax
{W} — Enchantment — mythic
At the beginning of your upkeep, if an opponent controls more lands than you, you may search your library for up to three basic land cards, reveal them, put them into your hand, then shuffle.

== Oblivion's Hunger
{1}{B} — Instant — common
Target creature you control gains indestructible until end of turn. Draw a card if that creature has a +1/+1 counter on it. (Damage and effects that say "destroy" don't destroy the creature.)

== Ominous Harvest
{2}{B} — Sorcery — rare
Gravestorm (When you cast this spell, copy it for each permanent put into a graveyard from the battlefield this turn.) / Target player draws a card and loses 1 life.

== Zodiac Tiger
{2}{G}{G} — Creature — Cat — 3/4 — uncommon
Forestwalk (This creature can't be blocked as long as defending player controls a Forest.)

== Suppressor Skyguard
{2}{W}{U} — Creature — Human Knight — 2/4 — rare
Flying / Whenever a player attacks you, if that player has another opponent who isn't being attacked, prevent all combat damage that would be dealt to you this combat.

== Jugan, the Rising Star
{3}{G}{G}{G} — Legendary Creature — Dragon Spirit — 5/5 — rare
Flying / When Jugan dies, you may distribute five +1/+1 counters among any number of target creatures.

== Azor's Elocutors
{3}{W/U}{W/U} — Creature — Human Advisor — 3/5 — rare
At the beginning of your upkeep, put a filibuster counter on this creature. Then if this creature has five or more filibuster counters on it, you win the game. / Whenever a source deals damage to you, remove a filibuster counter from this creature.

== Gearsmith Guardian
{5} — Artifact Creature — Construct — 3/5 — common
This creature gets +2/+0 as long as you control a blue creature.

== Lotleth Giant
{6}{B} — Creature — Zombie Giant — 6/5 — common
Undergrowth — When this creature enters, it deals 1 damage to target opponent for each creature card in your graveyard.

== Sower of Discord
{4}{B}{B} — Creature — Demon — 6/6 — rare
Flying / As this creature enters, choose two players. / Whenever damage is dealt to one of the chosen players, the other chosen player also loses that much life.

== Orzhov Advokist
{2}{W} — Creature — Human Advisor — 1/4 — uncommon
At the beginning of your upkeep, each player may put two +1/+1 counters on a creature they control. If a player does, creatures that player controls can't attack you or planeswalkers you control until your next turn.

== Pressure Point
{1}{W} — Instant — common
Tap target creature. / Draw a card.

== Leafdrake Roost
{3}{G}{U} — Enchantment — Aura — uncommon
Enchant land / Enchanted land has "{G}{U}, {T}: Create a 2/2 green and blue Drake creature token with flying."

== Icingdeath, Frost Tyrant
{2}{W}{W} — Legendary Creature — Dragon — 4/3 — mythic
Flying, vigilance / When Icingdeath, Frost Tyrant dies, create Icingdeath, Frost Tongue, a legendary white Equipment artifact token with "Equipped creature gets +2/+0," "Whenever equipped creature attacks, tap target creature defending player controls," and equip {2}.

== Swindler's Scheme
{2}{U} — Enchantment — rare
Whenever an opponent casts a spell from their hand, you may reveal the top card of your library. If it shares a card type with that spell, counter that spell and that opponent may cast the revealed card without paying its mana cost.

== Proctor of Potential
{W}{U} — Creature — Human Cleric — 3/1 — rare
Whenever this creature or another creature you control enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.) / {W}{U}: Return this card from your graveyard to the battlefield with a finality counter on it. Activate only if you've scried or surveilled this turn. (If a creature with a finality counter on it would die, exile it instead.)

== Athreos, God of Passage
{1}{W}{B} — Legendary Enchantment Creature — God — 5/4 — mythic
Indestructible / As long as your devotion to white and black is less than seven, Athreos isn't a creature. / Whenever another creature you own dies, return it to your hand unless target opponent pays 3 life.

== Sharkey, Tyrant of the Shire
{2}{U}{B} — Legendary Creature — Avatar Rogue — 2/4 — rare
Activated abilities of lands your opponents control can't be activated unless they're mana abilities. / Sharkey has all activated abilities of lands your opponents control except mana abilities. / Mana of any type can be spent to activate Sharkey's abilities.

== Spindrift Drake
{U} — Creature — Drake — 2/1 — common
Flying / At the beginning of your upkeep, sacrifice this creature unless you pay {U}.

== Augur il-Vec
{1}{W} — Creature — Human Cleric — 1/3 — common
Shadow (This creature can block or be blocked by only creatures with shadow.) / Sacrifice this creature: You gain 4 life. Activate only during your upkeep.

== Myojin of Seeing Winds
{7}{U}{U}{U} — Legendary Creature — Spirit — 3/3 — rare
Myojin of Seeing Winds enters with a divinity counter on it if you cast it from your hand. / Myojin of Seeing Winds has indestructible as long as it has a divinity counter on it. / Remove a divinity counter from Myojin of Seeing Winds: Draw a card for each permanent you control.

== Everybody Lives!
{1}{W} — Instant — rare
All creatures gain hexproof and indestructible until end of turn. Players gain hexproof until end of turn. Players can't lose life this turn and players can't lose the game or win the game this turn.

== Memory Vessel
{3}{R}{R} — Artifact — mythic
{T}, Exile this artifact: Each player exiles the top seven cards of their library. Until your next turn, players may play cards they exiled this way, and they can't play cards from their hand. Activate only as a sorcery.

== Retriever Phoenix
{3}{R} — Creature — Phoenix — 2/2 — rare
Flying, haste / When this creature enters, if you cast it, learn. (You may reveal a Lesson card you own from outside the game and put it into your hand, or discard a card to draw a card.) / As long as this card is in your graveyard, if you would learn, you may instead return this card to the battlefield.

== Hero of the Games
{2}{R} — Creature — Human Soldier — 3/2 — common
Whenever you cast a spell that targets this creature, creatures you control get +1/+0 until end of turn.

== Vampire Spawn
{2}{B} — Creature — Vampire — 2/3 — common
When this creature enters, each opponent loses 2 life and you gain 2 life.

== Inventive Wingsmith
{2}{W} — Creature — Dwarf Artificer — 2/4 — common
At the beginning of your end step, if you haven't cast a spell from your hand this turn and this creature doesn't have a flying counter on it, put a flying counter on it.

== Forbidding Spirit
{1}{W}{W} — Creature — Spirit Cleric — 3/3 — uncommon
When this creature enters, until your next turn, creatures can't attack you or planeswalkers you control unless their controller pays {2} for each of those creatures.

== Luxknight Breacher
{3}{W} — Creature — Human Knight — 2/2 — common
This creature enters with a +1/+1 counter on it for each other creature and/or artifact you control.

== Gaius van Baelsar
{2}{B}{B} — Legendary Creature — Human Soldier — 3/2 — uncommon
When Gaius van Baelsar enters, choose one — / • Each player sacrifices a creature token of their choice. / • Each player sacrifices a nontoken creature of their choice. / • Each player sacrifices an enchantment of their choice.

== Vivien's Arkbow
{1}{G} — Legendary Artifact — rare
{X}, {T}, Discard a card: Look at the top X cards of your library. You may put a creature card with mana value X or less from among them onto the battlefield. Put the rest on the bottom of your library in a random order.

== Bitter Feud
{4}{R} — Enchantment — rare
As this enchantment enters, choose two players. / If a source controlled by one of the chosen players would deal damage to the other chosen player or a permanent that player controls, that source deals double that damage to that player or permanent instead.

== Abiding Grace
{2}{W} — Enchantment — uncommon
At the beginning of your end step, choose one — / • You gain 1 life. / • Return target creature card with mana value 1 from your graveyard to the battlefield.

== Blightbeetle
{1}{B} — Creature — Insect — 1/1 — uncommon
Protection from green (This creature can't be blocked, targeted, dealt damage, enchanted, or equipped by anything green.) / Creatures your opponents control can't have +1/+1 counters put on them.

== Netherborn Phalanx
{5}{B} — Creature — Horror — 2/4 — uncommon
When this creature enters, each opponent loses 1 life for each creature they control. / Transmute {1}{B}{B} ({1}{B}{B}, Discard this card: Search your library for a card with the same mana value as this card, reveal it, put it into your hand, then shuffle. Transmute only as a sorcery.)

== Hope-Ender Coatl
{2}{U} — Creature — Eldrazi Snake — 2/2 — uncommon
Devoid (This card has no color.) / Flash / When you cast this spell, counter target spell an opponent controls unless they pay {1}. / Flying

== Dragonfly Suit
{2}{W} — Artifact — Vehicle — 3/2 — common
Flying / Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

== Master of Diversion
{2}{W} — Creature — Human Scout — 2/2 — common
Whenever this creature attacks, tap target creature defending player controls.

== Sulfuric Vortex
{1}{R}{R} — Enchantment — rare
At the beginning of each player's upkeep, this enchantment deals 2 damage to that player. / If a player would gain life, that player gains no life instead.

== Rathi Dragon
{2}{R}{R} — Creature — Dragon — 5/5 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.) / When this creature enters, sacrifice it unless you sacrifice two Mountains.

== Dominion Saboteur
{4}{U} — Creature — Shapeshifter — 3/3 — uncommon
You may have this creature enter as a copy of any artifact or creature on the battlefield, except it isn't legendary. If you do, it enters with additional counters on it equal to the same number and kinds of counters the copied permanent has on it.

== Goblin Patrol
{R} — Creature — Goblin — 2/1 — common
Echo {R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)

== Mardu Skullhunter
{1}{B} — Creature — Human Warrior — 2/1 — common
This creature enters tapped. / Raid — When this creature enters, if you attacked this turn, target opponent discards a card.

== Zhao Zilong, Tiger General
{3}{W}{W} — Legendary Creature — Human Soldier Warrior — 3/3 — rare
Horsemanship (This creature can't be blocked except by creatures with horsemanship.) / Whenever Zhao Zilong blocks, it gets +1/+1 until end of turn.

== Reaper of Flight Moonsilver
{3}{W}{W} — Creature — Angel — 3/3 — uncommon
Flying / Delirium — Sacrifice another creature: This creature gets +2/+1 until end of turn. Activate only if there are four or more card types among cards in your graveyard.

== Hidden Spider
{G} — Enchantment — common
When an opponent casts a creature spell with flying, if this permanent is an enchantment, it becomes a 3/5 Spider creature with reach. (It can block creatures with flying.)

== Warp World
{5}{R}{R}{R} — Sorcery — rare
Each player shuffles all permanents they own into their library, then reveals that many cards from the top of their library. Each player puts all artifact, creature, and land cards revealed this way onto the battlefield, then does the same for enchantment cards, then puts all cards revealed this way that weren't put onto the battlefield on the bottom of their library.

== Razormane Masticore
{5} — Artifact Creature — Masticore — 5/5 — rare
First strike (This creature deals combat damage before creatures without first strike.) / At the beginning of your upkeep, sacrifice this creature unless you discard a card. / At the beginning of your draw step, you may have this creature deal 3 damage to target creature.
