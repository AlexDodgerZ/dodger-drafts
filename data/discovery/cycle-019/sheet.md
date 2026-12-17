# Tagging sheet: cycle-019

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

== Depths of Desire
{2}{U} — Instant — common
Return target creature to its owner's hand. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

== Invoke the Ancients
{1}{G}{G}{G}{G} — Sorcery — rare
Create two 4/5 green Spirit creature tokens. For each of them, put your choice of a reach counter, a vigilance counter, or a trample counter on it.

== June, Bounty Hunter
{1}{B} — Legendary Creature — Human Mercenary — 2/2 — uncommon
June can't be blocked as long as you've drawn two or more cards this turn. / {1}, Sacrifice another creature: Create a Clue token. Activate only during your turn. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

== Sigiled Skink
{1}{R} — Creature — Lizard — 2/1 — common
Whenever this creature attacks, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

== Kitnap
{2}{U}{U} — Enchantment — Aura — rare
Gift a card (You may promise an opponent a gift as you cast this spell. If you do, when it enters, they draw a card.) / Enchant creature / When this Aura enters, tap enchanted creature. If the gift wasn't promised, put three stun counters on it. / You control enchanted creature.

== Syr Gwyn, Hero of Ashvale
{3}{R}{W}{B} — Legendary Creature — Human Knight — 5/5 — mythic
Vigilance, menace / Whenever an equipped creature you control attacks, you draw a card and you lose 1 life. / Equipment you control have equip Knight {0}.

== Worldheart Phoenix
{3}{R} — Creature — Phoenix — 2/2 — uncommon
Flying / You may cast this card from your graveyard by paying {W}{U}{B}{R}{G} rather than paying its mana cost. If you do, it enters with two +1/+1 counters on it.

== Biogenic Ooze
{3}{G}{G} — Creature — Ooze — 2/2 — rare
When this creature enters, create a 2/2 green Ooze creature token. / At the beginning of your end step, put a +1/+1 counter on each Ooze you control. / {1}{G}{G}{G}: Create a 2/2 green Ooze creature token.

== Trusted Forcemage
{2}{G} — Creature — Human Shaman — 2/2 — common
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.) / As long as this creature is paired with another creature, each of those creatures gets +1/+1.

== Seht's Tiger
{2}{W}{W} — Creature — Cat — 3/3 — rare
Flash (You may cast this spell any time you could cast an instant.) / When this creature enters, you gain protection from the color of your choice until end of turn. (You can't be targeted, dealt damage, or enchanted by anything of the chosen color.)

== Herald of Serra
{2}{W}{W} — Creature — Angel — 3/4 — rare
Flying, vigilance / Echo {2}{W}{W} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)

== Sylvan Might
{1}{G} — Instant — common
Target creature gets +2/+2 and gains trample until end of turn. / Flashback {2}{G}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

== Cloud Key
{3} — Artifact — rare
As this artifact enters, choose artifact, creature, enchantment, instant, or sorcery. / Spells you cast of the chosen type cost {1} less to cast.

== Oblivion Sower
{6} — Creature — Eldrazi — 5/8 — mythic
When you cast this spell, target opponent exiles the top four cards of their library, then you may put any number of land cards that player owns from exile onto the battlefield under your control.

== Jeong Jeong, the Deserter
{2}{R} — Legendary Creature — Human Rebel Ally — 2/3 — uncommon
Firebending 1 (Whenever this creature attacks, add {R}. This mana lasts until end of combat.) / Exhaust — {3}: Put a +1/+1 counter on Jeong Jeong. When you next cast a Lesson spell this turn, copy it and you may choose new targets for the copy. (Activate each exhaust ability only once.)

== Alirios, Enraptured
{2}{U} — Legendary Creature — Human — 2/3 — uncommon
Alirios enters tapped. / Alirios doesn't untap during your untap step if you control a Reflection. / When Alirios enters, create a 3/2 blue Reflection creature token.

== Kalakscion, Hunger Tyrant
{1}{B}{B} — Legendary Creature — Crocodile — 7/2 — uncommon
(no rules text)

== Sokka's Sword Training
{1}{W} — Instant — Lesson — common
Target creature gets +2/+2 until end of turn. / Create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

== Jace, Architect of Thought
{2}{U}{U} — Legendary Planeswalker — Jace — mythic
+1: Until your next turn, whenever a creature an opponent controls attacks, it gets -1/-0 until end of turn. / −2: Reveal the top three cards of your library. An opponent separates those cards into two piles. Put one pile into your hand and the other on the bottom of your library in any order. / −8: For each player, search that player's library for a nonland card and exile it, then that player shuffles. You may cast those cards without paying their mana costs.

== Unable to Scream
{U} — Enchantment — Aura — common
Enchant creature / Enchanted creature loses all abilities and is a Toy artifact creature with base power and toughness 0/2 in addition to its other types. / As long as enchanted creature is face down, it can't be turned face up.

== Bound in Gold
{2}{W} — Enchantment — Aura — common
Enchant permanent / Enchanted permanent can't attack, block, or crew Vehicles, and its activated abilities can't be activated unless they're mana abilities.

== Harbinger of the Tides
{U}{U} — Creature — Merfolk Wizard — 2/2 — rare
You may cast this spell as though it had flash if you pay {2} more to cast it. (You may cast it any time you could cast an instant.) / When this creature enters, you may return target tapped creature an opponent controls to its owner's hand.

== Intercessor's Arrest
{2}{W} — Enchantment — Aura — common
Enchant permanent / Enchanted permanent can't attack, block, or crew Vehicles. Its activated abilities can't be activated unless they're mana abilities.

== Abiding Grace
{2}{W} — Enchantment — uncommon
At the beginning of your end step, choose one — / • You gain 1 life. / • Return target creature card with mana value 1 from your graveyard to the battlefield.

== Angelic Exaltation
{3}{W} — Enchantment — uncommon
Whenever a creature you control attacks alone, it gets +X/+X until end of turn, where X is the number of creatures you control.

== Morcant's Eyes
{1}{G} — Kindred Enchantment — Elf — uncommon
At the beginning of your upkeep, surveil 1. (Look at the top card of your library. You may put it into your graveyard.) / {4}{G}{G}, Sacrifice this enchantment: Create X 2/2 black and green Elf creature tokens, where X is the number of Elf cards in your graveyard. Activate only as a sorcery.

== Fumiko the Lowblood
{2}{R}{R} — Legendary Creature — Human Samurai — 3/2 — rare
Fumiko has bushido X, where X is the number of attacking creatures. (Whenever this creature blocks or becomes blocked, it gets +X/+X until end of turn.) / Creatures your opponents control attack each combat if able.

== Teval's Judgment
{2}{B} — Enchantment — rare
Whenever one or more cards leave your graveyard, choose one that hasn't been chosen this turn — / • Draw a card. / • Create a Treasure token. / • Create a 2/2 black Zombie Druid creature token.

== Lurking Deadeye
{3}{B} — Creature — Human Assassin — 4/2 — common
Flash / When this creature enters, destroy target creature that was dealt damage this turn.

== Iridescent Tiger
{4}{R} — Creature — Cat — 3/4 — uncommon
When this creature enters, if you cast it, add {W}{U}{B}{R}{G}.

== Reckless Waif // Merciless Predator
{R} — Creature — Human Rogue Werewolf // Creature — Werewolf — 1/1 — uncommon
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

== The Destined Thief
{2}{U} — Legendary Creature — Human Rogue — 2/2 — rare
The Destined Thief can't be blocked. / {U}, {T}: Another target creature you control can't be blocked this turn. / Whenever one or more creatures you control deal combat damage to one or more players, draw a card, then discard a card. If you have a full party, instead draw three cards.

== Rabid Rats
{1}{B} — Creature — Rat — 1/1 — common
{T}: Target blocking creature gets -1/-1 until end of turn.

== Galvanic Blast
{R} — Instant — uncommon
Galvanic Blast deals 2 damage to any target. / Metalcraft — Galvanic Blast deals 4 damage instead if you control three or more artifacts.

== Phobian Phantasm
{1}{B}{B} — Creature — Illusion — 3/3 — uncommon
Flying; fear (This creature can't be blocked except by artifact creatures and/or black creatures.) / Cumulative upkeep {B} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)

== Zhao Zilong, Tiger General
{3}{W}{W} — Legendary Creature — Human Soldier Warrior — 3/3 — rare
Horsemanship (This creature can't be blocked except by creatures with horsemanship.) / Whenever Zhao Zilong blocks, it gets +1/+1 until end of turn.

== Diving Griffin
{1}{W}{W} — Creature — Griffin — 2/2 — common
Flying, vigilance

== Spara's Adjudicators
{2}{G}{W}{U} — Creature — Cat Citizen — 4/4 — common
When this creature enters, target creature an opponent controls can't attack or block until your next turn. / {2}, Exile this card from your hand: Target land gains "{T}: Add {G}, {W}, or {U}" until this card is cast from exile. You may cast this card for as long as it remains exiled.

== Kwende, Pride of Femeref
{3}{W} — Legendary Creature — Human Knight — 2/2 — uncommon
Double strike / Creatures you control with first strike have double strike.

== Drifter il-Dal
{U} — Creature — Human Wizard — 2/1 — common
Shadow (This creature can block or be blocked by only creatures with shadow.) / At the beginning of your upkeep, sacrifice this creature unless you pay {U}.

== Candletrap
{W} — Enchantment — Aura — common
Enchant creature / Enchanted creature has defender. / Prevent all combat damage that would be dealt by enchanted creature. / Coven — {2}{W}, Sacrifice this Aura: Exile enchanted creature. Activate only if you control three or more creatures with different powers.

== Shao Jun
{1}{U}{R} — Legendary Creature — Human Assassin — 3/3 — uncommon
Leap Strike — During your turn, Shao Jun has flying and first strike. / Rope Dart — Tap two untapped artifacts you control: Shao Jun deals 1 damage to each opponent.

== Cloud, Ex-SOLDIER
{2}{R}{G}{W} — Legendary Creature — Human Soldier Mercenary — 4/4 — mythic
Haste / When Cloud enters, attach up to one target Equipment you control to it. / Whenever Cloud attacks, draw a card for each equipped attacking creature you control. Then if Cloud has power 7 or greater, create two Treasure tokens.

== The Squadron Sinister
{5}{U}{R} — Legendary Creature — Human Villain — 5/5 — rare
Flying, haste / Other Villains you control get +2/+2 and have flying and haste. / Mayhem {3}{U}{R} (You may cast this card from your graveyard for {3}{U}{R} if you discarded it this turn. Timing rules still apply.)

== Arachnus Web
{2}{G} — Enchantment — Aura — common
Enchant creature / Enchanted creature can't attack or block, and its activated abilities can't be activated. / At the beginning of the end step, if enchanted creature's power is 4 or greater, destroy this Aura.

== Whiskerquill Scribe
{1}{R} — Creature — Mouse Citizen — 2/2 — common
Valiant — Whenever this creature becomes the target of a spell or ability you control for the first time each turn, you may discard a card. If you do, draw a card.

== Zuo Ci, the Mocking Sage
{1}{G}{G} — Legendary Creature — Human Advisor — 1/2 — rare
Hexproof (This creature can't be the target of spells or abilities your opponents control.) / Zuo Ci can't be blocked by creatures with horsemanship.

== Luxknight Breacher
{3}{W} — Creature — Human Knight — 2/2 — common
This creature enters with a +1/+1 counter on it for each other creature and/or artifact you control.

== Nahiri's Warcrafting
{1}{R}{R} — Sorcery — rare
Nahiri's Warcrafting deals 5 damage to target creature, planeswalker, or battle. Look at the top X cards of your library, where X is the excess damage dealt this way. You may exile one of those cards. Put the rest on the bottom of your library in a random order. You may play the exiled card this turn.

== Cerulean Wisps
{U} — Instant — common
Target creature becomes blue until end of turn. Untap that creature. / Draw a card.

== Invader Parasite
{3}{R}{R} — Creature — Phyrexian Insect — 3/2 — rare
Imprint — When this creature enters, exile target land. / Whenever a land an opponent controls with the same name as the exiled card enters, this creature deals 2 damage to that player.

== Three Tree City
(no cost) — Legendary Land — rare
As Three Tree City enters, choose a creature type. / {T}: Add {C}. / {2}, {T}: Choose a color. Add an amount of mana of that color equal to the number of creatures you control of the chosen type.

== Mosscoat Goriak
{2}{G} — Creature — Beast — 2/4 — common
Vigilance

== Armored Warhorse
{W}{W} — Creature — Horse — 2/3 — common
(no rules text)

== Scalpelexis
{4}{U} — Creature — Beast — 1/5 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.) / Whenever this creature deals combat damage to a player, that player exiles the top four cards of their library. If two or more of those cards have the same name, repeat this process.

== Zhur-Taa Ancient
{3}{R}{G} — Creature — Beast — 7/5 — rare
Whenever a player taps a land for mana, that player adds one mana of any type that land produced.

== Realmbreaker's Grasp
{1}{W} — Enchantment — Aura — common
Enchant artifact or creature / Enchanted permanent can't attack or block, and its activated abilities can't be activated unless they're mana abilities.

== Warp World
{5}{R}{R}{R} — Sorcery — rare
Each player shuffles all permanents they own into their library, then reveals that many cards from the top of their library. Each player puts all artifact, creature, and land cards revealed this way onto the battlefield, then does the same for enchantment cards, then puts all cards revealed this way that weren't put onto the battlefield on the bottom of their library.

== Slaughter Specialist
{1}{B} — Creature — Vampire Warrior — 3/3 — rare
When this creature enters, each opponent creates a 1/1 white Human creature token. / Whenever a creature an opponent controls dies, put a +1/+1 counter on this creature.

== Disciple of Phenax
{2}{B}{B} — Creature — Human Cleric — 1/3 — common
When this creature enters, target player reveals a number of cards from their hand equal to your devotion to black. You choose one of them. That player discards that card. (Each {B} in the mana costs of permanents you control counts toward your devotion to black.)
