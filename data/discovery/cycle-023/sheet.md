# Tagging sheet: cycle-023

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

== Unleash Shell
{3}{R}{R} — Instant — common
Unleash Shell deals 5 damage to target creature or planeswalker and 2 damage to that permanent's controller.

== Festering Wound
{1}{B} — Enchantment — Aura — uncommon
Enchant creature / At the beginning of your upkeep, you may put an infection counter on this Aura. / At the beginning of the upkeep of enchanted creature's controller, this Aura deals X damage to that player, where X is the number of infection counters on this Aura.

== Obosh, the Preypiercer
{3}{B/R}{B/R} — Legendary Creature — Hellion Horror — 3/5 — rare
Companion — Your starting deck contains only cards with odd mana values and land cards. (If this card is your chosen companion, you may put it into your hand from outside the game for {3} as a sorcery.) / If a source you control with an odd mana value would deal damage to a permanent or player, it deals double that damage to that permanent or player instead.

== Standing Troops
{2}{W} — Creature — Human Soldier — 1/4 — common
Vigilance

== Plasmancer
{2}{B}{B} — Artifact Creature — Necron Wizard — 3/3 — uncommon
Flying / Dynastic Advisor — When this creature enters, search your library for a basic Swamp card, reveal it, put it into your hand, then shuffle.

== Sage Aven
{3}{U} — Creature — Bird Wizard — 1/3 — common
Flying (This creature can't be blocked except by creatures with flying or reach.) / When this creature enters, look at the top four cards of your library, then put them back in any order.

== Everybody Lives!
{1}{W} — Instant — rare
All creatures gain hexproof and indestructible until end of turn. Players gain hexproof until end of turn. Players can't lose life this turn and players can't lose the game or win the game this turn.

== Ribskiff
{4} — Artifact — Vehicle — 4/4 — uncommon
Toxic 2 (Players dealt combat damage by this creature also get two poison counters.) / When this Vehicle enters, draw a card. / Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

== Dapper Shieldmate
{3}{W} — Creature — Human Soldier — 2/2 — common
This creature enters with a shield counter on it. (If it would be dealt damage or destroyed, remove a shield counter from it instead.) / During your turn, this creature gets +2/+0.

== Pretending Poxbearers
{1}{W/B} — Creature — Human Citizen Ally — 2/1 — common
When this creature dies, create a 1/1 white Ally creature token.

== Genestealer Locus
{3}{U} — Creature — Tyranid Human — 3/3 — uncommon
Neurotraumal Rod — Whenever a creature attacks you, it gets -1/-0 until end of turn. / Whenever a creature attacks one of your opponents, it gets +0/+1 until end of turn.

== Arrow Volley Trap
{3}{W}{W} — Instant — Trap — uncommon
If four or more creatures are attacking, you may pay {1}{W} rather than pay this spell's mana cost. / Arrow Volley Trap deals 5 damage divided as you choose among any number of target attacking creatures.

== Weapon Surge
{R} — Instant — common
Target creature you control gets +1/+0 and gains first strike until end of turn. / Overload {1}{R} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

== Luxknight Breacher
{3}{W} — Creature — Human Knight — 2/2 — common
This creature enters with a +1/+1 counter on it for each other creature and/or artifact you control.

== Kiora, the Rising Tide
{2}{U} — Legendary Creature — Merfolk Noble — 3/2 — rare
When Kiora enters, draw two cards, then discard two cards. / Threshold — Whenever Kiora attacks, if there are seven or more cards in your graveyard, you may create Scion of the Deep, a legendary 8/8 blue Octopus creature token.

== Jeskai Banner
{3} — Artifact — common
{T}: Add {U}, {R}, or {W}. / {U}{R}{W}, {T}, Sacrifice this artifact: Draw a card.

== Unchained Berserker
{1}{R} — Creature — Human Berserker — 1/1 — uncommon
Protection from white (This creature can't be blocked, targeted, dealt damage, enchanted, or equipped by anything white.) / This creature gets +2/+0 as long as it's attacking.

== Consul's Shieldguard
{3}{W} — Creature — Dwarf Soldier — 3/4 — uncommon
When this creature enters, you get {E}{E} (two energy counters). / Whenever this creature attacks, you may pay {E}. If you do, another target attacking creature gains indestructible until end of turn.

== Ainok Guide
{1}{G} — Creature — Dog Scout — 1/1 — common
When this creature enters, choose one — / • Put a +1/+1 counter on this creature. / • Search your library for a basic land card, reveal it, then shuffle and put that card on top.

== Wild Slash
{R} — Instant — uncommon
Ferocious — If you control a creature with power 4 or greater, damage can't be prevented this turn. / Wild Slash deals 2 damage to any target.

== Kaya, Ghost Assassin
{2}{W}{B} — Legendary Planeswalker — Kaya — mythic
0: Exile Kaya or up to one target creature. Return that card to the battlefield under its owner's control at the beginning of your next upkeep. You lose 2 life. / −1: Each opponent loses 2 life and you gain 2 life. / −2: Each opponent discards a card and you draw a card.

== Bitter Feud
{4}{R} — Enchantment — rare
As this enchantment enters, choose two players. / If a source controlled by one of the chosen players would deal damage to the other chosen player or a permanent that player controls, that source deals double that damage to that player or permanent instead.

== Strategic Intervention
{1}{W} — Enchantment — uncommon
Whenever a creature you control attacks alone, it gets +1/+1 until end of turn. Tap up to one target creature defending player controls.

== Immersturm Battlefield
{1}{R} — Enchantment — Realm — rare
Hosted creatures get +2/+0 and have haste. / Host {1}{R} ({1}{R}: Host target creature at this Realm. A Realm can host any number of creatures. Host only as a sorcery.)

== Mandate of Peace
{1}{W} — Instant — rare
Cast this spell only during combat. / Your opponents can't cast spells this turn. / End the combat phase. (Remove all attackers and blockers from combat. Exile all spells and abilities from the stack, including this spell.)

== Awakener Druid
{2}{G} — Creature — Human Druid — 1/1 — uncommon
When this creature enters, target Forest becomes a 4/5 green Treefolk creature for as long as this creature remains on the battlefield. It's still a land.

== Fallen Askari
{1}{B} — Creature — Human Knight — 2/2 — common
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.) / This creature can't block.

== Zurgo Bellstriker
{R} — Legendary Creature — Orc Warrior — 2/2 — rare
Zurgo can't block creatures with power 2 or greater. / Dash {1}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

== River Kelpie
{3}{U}{U} — Creature — Beast — 3/3 — rare
Whenever this creature or another permanent enters from a graveyard, draw a card. / Whenever a player casts a spell from a graveyard, draw a card. / Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

== Abiding Grace
{2}{W} — Enchantment — uncommon
At the beginning of your end step, choose one — / • You gain 1 life. / • Return target creature card with mana value 1 from your graveyard to the battlefield.

== Shessra, Death's Whisper
{2}{B}{G} — Legendary Creature — Human Elf Warlock — 1/3 — uncommon
Bewitching Whispers — When Shessra enters, target creature blocks this turn if able. / Whispers of the Grave — At the beginning of your end step, if a creature died this turn, you may pay 2 life. If you do, draw a card.

== Quag Feast
{1}{B} — Sorcery — rare
Choose target creature, planeswalker, or Vehicle. Mill two cards, then destroy the chosen permanent if its mana value is less than or equal to the number of cards in your graveyard.

== Unworthy Dead
{1}{B} — Creature — Phyrexian Skeleton — 1/1 — common
{B}: Regenerate this creature.

== Defender of the Queue
{3}{W} — Creature — Centaur Soldier — 3/3 — rare
Positioning (As this creature enters, lock your creatures in order from left to right for as long as you control a creature with positioning. Each time a creature enters or comes under your control, position it to the left or right of another creature you control.) / Adjacent creatures to the left and right of Defender of the Queue get +1/+1 and have vigilance.

== Zhao Zilong, Tiger General
{3}{W}{W} — Legendary Creature — Human Soldier Warrior — 3/3 — rare
Horsemanship (This creature can't be blocked except by creatures with horsemanship.) / Whenever Zhao Zilong blocks, it gets +1/+1 until end of turn.

== Pulse of the Tangle
{1}{G}{G} — Sorcery — rare
Create a 3/3 green Beast creature token. Then if an opponent controls more creatures than you, return Pulse of the Tangle to its owner's hand.

== Future Flight
{2}{U}{U} — Enchantment — Aura — rare
Enchant creature / When this Aura enters, draw two cards. / Enchanted creature gets +2/+0 and has flying. (It can't be blocked except by creatures with flying or reach.)

== Abbot of the Sacred Meeple
{1}{W} — Creature — Human Monk — 2/2 — rare
Sinecure (This creature can occupy a space two spaces higher on the Monk Track than its power.) / Once on each of your odd-numbered (beige) production phases, you may spend two additional sheep when constructing a building. If you do, you may activate the lesser production ability of any building of prestige 5 or lower you control. Exceptions: Apiary, Cobbler (but not Shoemaker), Wainwright.

== Cloudskate
{1}{U} — Creature — Illusion — 2/2 — common
Flying / Fading 3 (This creature enters with three fade counters on it. At the beginning of your upkeep, remove a fade counter from it. If you can't, sacrifice it.)

== Fraying Omnipotence
{3}{B}{B} — Sorcery — rare
Each player loses half their life, then discards half the cards in their hand, then sacrifices half the creatures they control of their choice. Round up each time.

== Screamreach Brawler
{2}{R} — Creature — Orc Berserker — 2/3 — common
Dash {1}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

== Sorin, Lord of Innistrad
{2}{W}{B} — Legendary Planeswalker — Sorin — mythic
+1: Create a 1/1 black Vampire creature token with lifelink. / −2: You get an emblem with "Creatures you control get +1/+0." / −6: Destroy up to three target creatures and/or other planeswalkers. Return each card put into a graveyard this way to the battlefield under your control.

== Boros Fury-Shield
{2}{W} — Instant — common
Prevent all combat damage that would be dealt by target attacking or blocking creature this turn. If {R} was spent to cast this spell, Boros Fury-Shield deals damage to that creature's controller equal to the creature's power.

== Faerie Artisans
{3}{U} — Creature — Faerie Artificer — 2/2 — rare
Flying / Whenever a nontoken creature an opponent controls enters, create a token that's a copy of that creature except it's an artifact in addition to its other types. Then exile all other tokens created with this creature.

== Augury Raven
{3}{U} — Creature — Bird — 3/3 — common
Flying / Foretell {1}{U} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

== Warbringer
{3}{R} — Creature — Orc Berserker — 3/3 — uncommon
Dash costs you pay cost {2} less (as long as this creature is on the battlefield). / Dash {2}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

== Hidden Spider
{G} — Enchantment — common
When an opponent casts a creature spell with flying, if this permanent is an enchantment, it becomes a 3/5 Spider creature with reach. (It can block creatures with flying.)

== Sun Titan
{4}{W}{W} — Creature — Giant — 6/6 — mythic
Vigilance / Whenever this creature enters or attacks, you may return target permanent card with mana value 3 or less from your graveyard to the battlefield.

== Gitaxian Raptor
{2}{U} — Creature — Phyrexian Bird — 1/4 — common
Flying / This creature enters with three oil counters on it. / Remove an oil counter from this creature: This creature gets +1/-1 until end of turn.

== Free Borg Revolutionaries
{3}{W}{W} — Artifact Creature — Borg Rebel — 4/5 — common
When this creature enters, creatures you control get +1/+1 until end of turn. / Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

== Malignus
{3}{R}{R} — Creature — Elemental Spirit — */* — mythic
Malignus's power and toughness are each equal to half the highest life total among your opponents, rounded up. / Damage that would be dealt by this creature can't be prevented.

== Type-2 Phaser
{2} — Artifact — Equipment — uncommon
When this Equipment enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.) / Equipped creature gets +3/+0. / Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

== Souls of the Lost
{1}{B} — Creature — Spirit — */*+1 — rare
As an additional cost to cast this spell, discard a card or sacrifice a permanent. / Fathomless descent — Souls of the Lost's power is equal to the number of permanent cards in your graveyard and its toughness is equal to that number plus 1.

== New Perspectives
{5}{U} — Enchantment — rare
When this enchantment enters, draw three cards. / As long as you have seven or more cards in hand, you may pay {0} rather than pay cycling costs.

== Breeches, the Blastmaker
{1}{U}{R} — Legendary Creature — Goblin Pirate — 3/3 — rare
Menace / Whenever you cast your second spell each turn, you may sacrifice an artifact. If you do, flip a coin. When you win the flip, copy that spell. You may choose new targets for the copy. When you lose the flip, Breeches deals damage equal to that spell's mana value to any target.

== Orzhov Advokist
{2}{W} — Creature — Human Advisor — 1/4 — uncommon
At the beginning of your upkeep, each player may put two +1/+1 counters on a creature they control. If a player does, creatures that player controls can't attack you or planeswalkers you control until your next turn.

== Mardu Scout
{R}{R} — Creature — Goblin Scout — 3/1 — common
Dash {1}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)

== Goblin Razerunners
{2}{R}{R} — Creature — Goblin Warrior — 3/4 — rare
{1}{R}, Sacrifice a land: Put a +1/+1 counter on this creature. / At the beginning of your end step, you may have this creature deal damage equal to the number of +1/+1 counters on it to target player or planeswalker.

== Sinstriker's Will
{3}{W} — Enchantment — Aura — uncommon
Enchant creature / Enchanted creature has "{T}: This creature deals damage equal to its power to target attacking or blocking creature."

== Ronin Cliffrider
{3}{R}{R} — Creature — Human Samurai — 2/2 — uncommon
Bushido 1 (Whenever this creature blocks or becomes blocked, it gets +1/+1 until end of turn.) / Whenever this creature attacks, you may have it deal 1 damage to each creature defending player controls.
