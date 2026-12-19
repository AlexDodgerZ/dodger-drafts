# Tagging sheet: cycle-021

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

## Cards (62)

== Nashi, Searcher in the Dark
{U}{B} — Legendary Creature — Rat Ninja Wizard — 2/2 — rare
Menace / Whenever Nashi deals combat damage to a player, you mill that many cards. You may put any number of legendary and/or enchantment cards from among them into your hand. If you put no cards into your hand this way, put a +1/+1 counter on Nashi.

== Skycoach Conductor // All Aboard
{2}{U} // {U} — Creature — Bird Pilot // Instant — 2/3 — rare
Flash / Flying, vigilance / This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Exile target non-Pilot creature you control, then return that card to the battlefield under its owner's control.

== Runescale Stormbrood // Chilling Screech
{3}{R} // {1}{U} — Creature — Dragon // Instant — Omen — 2/4 — uncommon
Flying / Whenever you cast a noncreature spell or a Dragon spell, this creature gets +2/+0 until end of turn. // Counter target spell with mana value 2 or less. (Then shuffle this card into its owner's library.)

== Sorin, Grim Nemesis
{4}{W}{B} — Legendary Planeswalker — Sorin — mythic
+1: Reveal the top card of your library and put that card into your hand. Each opponent loses life equal to its mana value. / −X: Sorin deals X damage to target creature or planeswalker and you gain X life. / −9: Create a number of 1/1 black Vampire Knight creature tokens with lifelink equal to the highest life total among all players.

== Raphael, the Nightwatcher
{2}{R}{R} — Legendary Creature — Mutant Ninja Turtle — 2/3 — rare
Sneak {1}{R}{R} (You may cast this spell for {1}{R}{R} if you also return an unblocked attacker you control to hand during the declare blockers step. He enters tapped and attacking.) / Attacking creatures you control have double strike.

== Nightmare
{5}{B} — Creature — Nightmare Horse — */* — rare
Flying (This creature can't be blocked except by creatures with flying or reach.) / Nightmare's power and toughness are each equal to the number of Swamps you control.

== Reinterpret
{2}{U}{R} — Instant — rare
Counter target spell. You may cast a spell with equal or lesser mana value from your hand without paying its mana cost.

== Maga, Traitor to Mortals
{X}{B}{B}{B} — Legendary Creature — Human Wizard — 0/0 — rare
Maga enters with X +1/+1 counters on it. / When Maga enters, target player loses life equal to the number of +1/+1 counters on it.

== Flying Crane Technique
{3}{U}{R}{W} — Instant — rare
Untap all creatures you control. They gain flying and double strike until end of turn.

== Ardbert, Warrior of Darkness
{1}{W}{B} — Legendary Creature — Spirit Warrior — 2/2 — rare
Whenever you cast a white spell, put a +1/+1 counter on each legendary creature you control. They gain vigilance until end of turn. / Whenever you cast a black spell, put a +1/+1 counter on each legendary creature you control. They gain menace until end of turn.

== Dirge Bat
{2}{B}{B} — Creature — Bat — 3/3 — rare
Mutate {4}{B}{B} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.) / Flash / Flying / Whenever this creature mutates, destroy target creature or planeswalker an opponent controls.

== Obelisk Spider
{1}{B}{G} — Creature — Spider — 1/4 — uncommon
Reach / Whenever this creature deals combat damage to a creature, put a -1/-1 counter on that creature. / Whenever you put one or more -1/-1 counters on a creature, each opponent loses 1 life and you gain 1 life.

== Allure of the Unknown
{3}{B}{R} — Sorcery — rare
Reveal the top six cards of your library. An opponent exiles a nonland card from among them, then you put the rest into your hand. That opponent may cast the exiled card without paying its mana cost.

== Luxknight Breacher
{3}{W} — Creature — Human Knight — 2/2 — common
This creature enters with a +1/+1 counter on it for each other creature and/or artifact you control.

== Nahiri's Wrath
{2}{R} — Sorcery — mythic
As an additional cost to cast this spell, discard X cards. / Nahiri's Wrath deals damage equal to the total mana value of the discarded cards to each of up to X target creatures and/or planeswalkers.

== Nykthos Paragon
{4}{W}{W} — Enchantment Creature — Human Soldier — 4/6 — rare
Whenever you gain life, you may put that many +1/+1 counters on each creature you control. Do this only once each turn.

== Invasion of Kylem // Valor's Reach Tag Team
{2}{R}{W} — Battle — Siege // Sorcery — uncommon
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.) / When this Siege enters, up to two target creatures each get +2/+0 and gain vigilance and haste until end of turn. // Create two 3/2 red and white Warrior creature tokens with "Whenever this token and at least one other creature token attack, put a +1/+1 counter on this token."

== Istvan, Butcher of Eln
{1}{B}{B}{B} — Legendary Creature — Human — 1/3 — rare
Istvan attacks each combat if able. / Prevent all damage that would be dealt to Istvan by creatures. / Whenever a creature an opponent controls dies, put two +1/+1 counters on Istvan.

== Hua Tuo, Honored Physician
{1}{G}{G} — Legendary Creature — Human — 1/2 — rare
{T}: Put target creature card from your graveyard on top of your library. Activate only during your turn, before attackers are declared.

== Damning Verdict
{3}{W}{W} — Sorcery — rare
Destroy all creatures with no counters on them.

== Hovel Hurler
{3}{R/W}{R/W} — Creature — Giant Warrior — 6/7 — uncommon
This creature enters with two -1/-1 counters on it. / {R/W}{R/W}, Remove a counter from this creature: Another target creature you control gets +1/+0 and gains flying until end of turn. Activate only as a sorcery.

== Wrecking Ogre
{4}{R} — Creature — Ogre Warrior — 3/3 — rare
Double strike / Bloodrush — {3}{R}{R}, Discard this card: Target attacking creature gets +3/+3 and gains double strike until end of turn.

== Surrak, Elusive Hunter
{2}{G} — Legendary Creature — Human Warrior — 4/3 — rare
This spell can't be countered. / Trample / Whenever a creature you control or a creature spell you control becomes the target of a spell or ability an opponent controls, draw a card.

== Xenagos, God of Revels
{3}{R}{G} — Legendary Enchantment Creature — God — 6/5 — mythic
Indestructible / As long as your devotion to red and green is less than seven, Xenagos isn't a creature. / At the beginning of combat on your turn, another target creature you control gains haste and gets +X/+X until end of turn, where X is that creature's power.

== Felidar Retreat
{3}{W} — Enchantment — rare
Landfall — Whenever a land you control enters, choose one — / • Create a 2/2 white Cat Beast creature token. / • Put a +1/+1 counter on each creature you control. Those creatures gain vigilance until end of turn.

== Garruk, Caller of Beasts
{4}{G}{G} — Legendary Planeswalker — Garruk — mythic
+1: Reveal the top five cards of your library. Put all creature cards revealed this way into your hand and the rest on the bottom of your library in any order. / −3: You may put a green creature card from your hand onto the battlefield. / −7: You get an emblem with "Whenever you cast a creature spell, you may search your library for a creature card, put it onto the battlefield, then shuffle."

== Chatzuk, Mighty Guitarist
{1}{G}{W} — Legendary Creature — Human Bard — 2/2 — rare
Banding (Just ask around until you find someone who knows.) / Creature spells you cast with banding cost {2} less to cast. / Whenever two or more creatures you control attack in a band, each creature in that band gets +1/+1 until end of turn for each creature in that band.

== Demon of Catastrophes
{2}{B}{B} — Creature — Demon — 6/6 — rare
As an additional cost to cast this spell, sacrifice a creature. / Flying, trample

== Fleetfeather Cockatrice
{3}{G}{U} — Creature — Cockatrice — 3/3 — uncommon
Flash (You may cast this spell any time you could cast an instant.) / Flying, deathtouch / {5}{G}{U}: Monstrosity 3. (If this creature isn't monstrous, put three +1/+1 counters on it and it becomes monstrous.)

== Captain America's Shield
{2} — Legendary Artifact — Equipment — rare
Indestructible / Equipped creature gets +0/+8 and has vigilance. / Whenever equipped creature attacks, tap target creature defending player controls. / Equip {2}

== Drag to the Roots
{2}{B}{G} — Instant — uncommon
Delirium — This spell costs {2} less to cast as long as there are four or more card types among cards in your graveyard. / Destroy target nonland permanent.

== Konstrari Charm
{R}{G} — Instant — uncommon
Choose one — / • Konstrari Charm deals 6 damage to target creature with flying. / • Put two +1/+1 counters on target creature. It gains trample until end of turn. / • Add {C}{C}{C}.

== Venomthrope
{1}{G}{U} — Creature — Tyranid — 2/2 — uncommon
Flying, deathtouch, hexproof

== Wrenn and Six
{R}{G} — Legendary Planeswalker — Wrenn — mythic
+1: Return up to one target land card from your graveyard to your hand. / −1: Wrenn and Six deals 1 damage to any target. / −7: You get an emblem with "Instant and sorcery cards in your graveyard have retrace." (You may cast instant and sorcery cards from your graveyard by discarding a land card in addition to paying their other costs.)

== Hostile Takeover
{2}{U}{B}{R} — Sorcery — rare
Up to one target creature has base power and toughness 1/1 until end of turn. Up to one other target creature has base power and toughness 4/4 until end of turn. Then Hostile Takeover deals 3 damage to each creature.

== Coerced to Kill
{3}{U}{B} — Enchantment — Aura — uncommon
Enchant creature / You control enchanted creature. / Enchanted creature has base power and toughness 1/1, has deathtouch, and is an Assassin in addition to its other types.

== Yeva, Nature's Herald
{2}{G}{G} — Legendary Creature — Elf Shaman — 4/4 — rare
Flash (You may cast this spell any time you could cast an instant.) / You may cast green creature spells as though they had flash.

== Narset, Jeskai Waymaster
{U}{R}{W} — Legendary Creature — Human Monk — 3/4 — rare
At the beginning of your end step, you may discard your hand. If you do, draw cards equal to the number of spells you've cast this turn.

== Cloudblazer
{3}{W}{U} — Creature — Human Scout — 2/2 — uncommon
Flying / When this creature enters, you gain 2 life and draw two cards.

== Ashenmoor Gouger
{B/R}{B/R}{B/R} — Creature — Elemental Warrior — 4/4 — uncommon
This creature can't block.

== Golbez, Crystal Collector
{U}{B} — Legendary Creature — Human Wizard — 1/4 — rare
Whenever an artifact you control enters, surveil 1. / At the beginning of your end step, if you control four or more artifacts, return target creature card from your graveyard to your hand. Then if you control eight or more artifacts, each opponent loses life equal to that card's power.

== Sporogenesis
{3}{G} — Enchantment — rare
At the beginning of your upkeep, you may put a fungus counter on target nontoken creature. / Whenever a creature with a fungus counter on it dies, create a 1/1 green Saproling creature token for each fungus counter on that creature. / When this enchantment leaves the battlefield, remove all fungus counters from all creatures.

== Emeritus of Truce // Swords to Plowshares
{1}{W}{W} // {W} — Creature — Cat Cleric // Instant — 3/3 — mythic
When this creature enters, target player creates a 1/1 white and black Inkling creature token with flying. Then if an opponent controls more creatures than you, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Exile target creature. Its controller gains life equal to its power.

== Abiding Grace
{2}{W} — Enchantment — uncommon
At the beginning of your end step, choose one — / • You gain 1 life. / • Return target creature card with mana value 1 from your graveyard to the battlefield.

== Minthara, Merciless Soul
{2}{W}{B} — Legendary Creature — Elf Cleric — 2/2 — uncommon
Minthara has ward {X}, where X is the number of experience counters you have. / At the beginning of your end step, if a permanent you controlled left the battlefield this turn, you get an experience counter. / Creatures you control get +1/+0 for each experience counter you have.

== Silence the Believers
{2}{B}{B} — Instant — rare
Strive — This spell costs {2}{B} more to cast for each target beyond the first. / Exile any number of target creatures and all Auras attached to them.

== Bast, Panther Goddess
{2}{G}{W} — Legendary Creature — Cat God — 4/4 — rare
Reach, trample, indestructible / Bast can't attack or block unless you control three or more creatures. / Whenever you attack, target attacking creature gets +X/+X until end of turn, where X is the number of creatures you control.

== Belisarius Cawl
{2}{W}{U} — Legendary Artifact Creature — Human — 2/4 — rare
Ultima Founding — {T}, Tap two untapped artifacts you control: Create a 2/2 white Astartes Warrior creature token with vigilance. / Master of Machines — {T}, Tap X untapped creatures you control: Look at the top X cards of your library. You may reveal an artifact card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

== Arctic Aven
{2}{U} — Creature — Bird Wizard — 2/1 — uncommon
Flying / This creature gets +1/+1 as long as you control a Plains. / {W}: This creature gains lifelink until end of turn. (Damage dealt by this creature also causes you to gain that much life.)

== Tiger Shark, Abyssal Hunter
{2}{U/B}{U/B} — Legendary Creature — Shark Human Villain — 2/3 — uncommon
Whenever Tiger Shark enters or attacks, he connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.) / {4}{U/B}: Tiger Shark can't be blocked this turn.

== Neyali, Suns' Vanguard
{2}{R}{W} — Legendary Creature — Human Rebel — 3/3 — mythic
Attacking tokens you control have double strike. / Whenever one or more tokens you control attack a player, exile the top card of your library. During any turn you attacked with a token, you may play that card.

== Frontier Warmonger
{3}{R} — Creature — Human Warrior — 4/4 — rare
Whenever one or more creatures attack one of your opponents or a planeswalker they control, those creatures gain menace until end of turn.

== Ethersworn Sphinx
{7}{W}{U} — Artifact Creature — Sphinx — 4/4 — uncommon
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.) / Flying / Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card with lesser mana value. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)

== Sarcatog
{1}{B}{R} — Creature — Atog — 1/2 — uncommon
Exile two cards from your graveyard: This creature gets +1/+1 until end of turn. / Sacrifice an artifact: This creature gets +1/+1 until end of turn.

== Selesnya Sagittars
{3}{G}{W} — Creature — Elf Archer — 2/5 — uncommon
Reach (This creature can block creatures with flying.) / This creature can block an additional creature each combat.

== Death's Presence
{5}{G} — Enchantment — rare
Whenever a creature you control dies, put X +1/+1 counters on target creature you control, where X is the power of the creature that died.

== Storm Fleet Sprinter
{1}{U}{R} — Creature — Human Pirate — 2/2 — uncommon
Haste / This creature can't be blocked.

== Champions from Beyond
{X}{W}{W} — Enchantment — rare
When this enchantment enters, create X 1/1 colorless Hero creature tokens. / Light Party — Whenever you attack with four or more creatures, scry 2, then draw a card. / Full Party — Whenever you attack with eight or more creatures, those creatures get +4/+4 until end of turn.

== Maraleaf Pixie
{G}{U} — Creature — Faerie — 2/2 — uncommon
Flying / {T}: Add {G} or {U}.

== Cayth, Famed Mechanist
{1}{U}{R}{W} — Legendary Creature — Dwarf Artificer — 3/3 — mythic
Fabricate 1 (When this creature enters, put a +1/+1 counter on it or create a 1/1 colorless Servo artifact creature token.) / Other nontoken creatures you control have fabricate 1. / {2}, {T}: Choose one — / • Populate. / • Proliferate.

== Horn of the Mark
{2} — Legendary Artifact — rare
Whenever two or more creatures you control attack a player, look at the top five cards of your library. You may reveal a creature card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

== Black Waltz No. 3
{2}{B}{R} — Legendary Creature — Wizard — 2/2 — uncommon
Flying, deathtouch / Whenever you cast a noncreature spell, Black Waltz No. 3 deals 2 damage to each opponent.
