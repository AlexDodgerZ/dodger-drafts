# Tagging sheet: cycle-020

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

== Elegy Acolyte
{2}{B}{B} — Creature — Human Cleric — 4/4 — rare
Lifelink / Whenever one or more creatures you control deal combat damage to a player, you draw a card and lose 1 life. / Void — At the beginning of your end step, if a nonland permanent left the battlefield this turn or a spell was warped this turn, create a 2/2 colorless Robot artifact creature token.

== Endless Evil
{2}{U} — Enchantment — Aura — rare
Enchant creature you control / At the beginning of your upkeep, create a token that's a copy of enchanted creature, except the token is 1/1. / When enchanted creature dies, if that creature was a Horror, return this card to its owner's hand.

== Faerie Bladecrafter
{2}{B} — Creature — Faerie Rogue — 2/2 — rare
Flying / Whenever one or more Faeries you control deal combat damage to a player, put a +1/+1 counter on this creature. / When this creature dies, each opponent loses X life and you gain X life, where X is its power.

== Peacewalker Colossus
{3} — Artifact — Vehicle — 6/6 — rare
{1}{W}: Another target Vehicle you control becomes an artifact creature until end of turn. / Crew 4 (Tap any number of creatures you control with total power 4 or more: This Vehicle becomes an artifact creature until end of turn.)

== Tataru Taru
{1}{W} — Legendary Creature — Dwarf Advisor — 0/3 — rare
When Tataru Taru enters, you draw a card and target opponent may draw a card. / Scions' Secretary — Whenever an opponent draws a card, if it isn't that player's turn, create a tapped Treasure token. This ability triggers only once each turn.

== Tempestra, Dame of Games
{1}{R} — Legendary Creature — Elemental Illusion — 1/3 — rare
{2}{R}, {T}, Sacrifice an artifact: Create a token that's a copy of another target creature you control, except it isn't legendary. It gains haste. Sacrifice it at the beginning of the next end step.

== Fiery Bombardment
{1}{R} — Enchantment — rare
Chroma — {2}, Sacrifice a creature: This enchantment deals damage to any target equal to the number of red mana symbols in the sacrificed creature's mana cost.

== Icebreaker Kraken
{10}{U}{U} — Snow Creature — Kraken — 8/8 — rare
Affinity for snow lands (This spell costs {1} less to cast for each snow land you control.) / When this creature enters, artifacts and creatures target opponent controls don't untap during that player's next untap step. / Return three snow lands you control to their owner's hand: Return this creature to its owner's hand.

== Mithril Coat
{3} — Legendary Artifact — Equipment — rare
Flash / Indestructible / When Mithril Coat enters, attach it to target legendary creature you control. / Equipped creature has indestructible. / Equip {3}

== Kaya the Inexorable
{3}{W}{B} — Legendary Planeswalker — Kaya — mythic
+1: Put a ghostform counter on up to one target nontoken creature. It gains "When this creature dies or is put into exile, return it to its owner's hand and create a 1/1 white Spirit creature token with flying." / −3: Exile target nonland permanent. / −7: You get an emblem with "At the beginning of your upkeep, you may cast a legendary spell from your hand, from your graveyard, or from among cards you own in exile without paying its mana cost."

== Grimoire of the Dead
{4} — Legendary Artifact — Book — mythic
{1}, {T}, Discard a card: Put a study counter on Grimoire of the Dead. / {T}, Remove three study counters from Grimoire of the Dead and sacrifice it: Put all creature cards from all graveyards onto the battlefield under your control. They're black Zombies in addition to their other colors and types.

== K'Vort-Class Raider
{4} — Artifact — Spacecraft — 5/3 — rare
During your turn, this Spacecraft and creatures you control have hexproof. / Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 4+.) / 4+ | Flying, menace, haste

== Dromoka, the Eternal
{3}{G}{W} — Legendary Creature — Dragon — 5/5 — rare
Flying / Whenever a Dragon you control attacks, bolster 2. (Choose a creature with the least toughness among creatures you control and put two +1/+1 counters on it.)

== Dragon Whisperer
{R}{R} — Creature — Human Shaman — 2/2 — mythic
{R}: This creature gains flying until end of turn. / {1}{R}: This creature gets +1/+0 until end of turn. / Formidable — {4}{R}{R}: Create a 4/4 red Dragon creature token with flying. Activate only if creatures you control have total power 8 or greater.

== Thantis, the Warweaver
{3}{B}{R}{G} — Legendary Creature — Spider — 5/5 — mythic
Reach, vigilance / All creatures attack each combat if able. / Whenever a creature attacks you or a planeswalker you control, put a +1/+1 counter on Thantis.

== Marshal's Anthem
{2}{W}{W} — Enchantment — rare
Multikicker {1}{W} (You may pay an additional {1}{W} any number of times as you cast this spell.) / Creatures you control get +1/+1. / When this enchantment enters, return up to X target creature cards from your graveyard to the battlefield, where X is the number of times this enchantment was kicked.

== Colfenor, the Last Yew
{3}{W}{B}{G} — Legendary Creature — Treefolk Shaman — 3/7 — rare
Reach, vigilance / Whenever Colfenor or another creature you control dies, return up to one other target creature card with lesser toughness from your graveyard to your hand.

== Ghostly Dancers
{3}{W}{W} — Creature — Spirit — 2/5 — rare
Flying / When this creature enters, return an enchantment card from your graveyard to your hand or unlock a locked door of a Room you control. / Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, create a 3/1 white Spirit creature token with flying.

== Gaze of Granite
{X}{B}{B}{G} — Sorcery — rare
Destroy each nonland permanent with mana value X or less.

== Tishana, Voice of Thunder
{5}{G}{U} — Legendary Creature — Merfolk Shaman — */* — mythic
Tishana's power and toughness are each equal to the number of cards in your hand. / You have no maximum hand size. / When Tishana enters, draw a card for each creature you control.

== Altar of Bhaal // Bone Offering
{1}{B} // {2}{B} — Artifact // Sorcery — Adventure — rare
{2}{B}, {T}, Exile a creature you control: Return target creature card from your graveyard to the battlefield. Activate only as a sorcery. // Create a tapped 4/1 black Skeleton creature token with menace. (Then exile this card. You may cast the artifact later from exile.)

== Kraven the Hunter
{1}{B}{G} — Legendary Creature — Human Warrior Villain — 4/3 — rare
Trample / Whenever a creature an opponent controls with the greatest power among creatures that player controls dies, draw a card and put a +1/+1 counter on Kraven the Hunter.

== Emperor of Bones
{1}{B} — Creature — Skeleton Noble — 2/2 — rare
At the beginning of combat on your turn, exile up to one target card from a graveyard. / {1}{B}: Adapt 2. / Whenever one or more +1/+1 counters are put on this creature, put a creature card exiled with this creature onto the battlefield under your control with a finality counter on it. It gains haste. Sacrifice it at the beginning of the next end step.

== The Meep
{2}{B} — Legendary Creature — Alien — 0/4 — rare
Ward—Pay 3 life. / Whenever The Meep attacks, you may sacrifice another creature. If you do, creatures you control have base power and toughness X/X until end of turn, where X is the sacrificed creature's mana value.

== Sandsteppe Mastodon
{5}{G}{G} — Creature — Elephant — 5/5 — rare
Reach / When this creature enters, bolster 5. (Choose a creature with the least toughness among creatures you control and put five +1/+1 counters on it.)

== Force of Will
{3}{U}{U} — Instant — mythic
You may pay 1 life and exile a blue card from your hand rather than pay this spell's mana cost. / Counter target spell.

== Godsend
{1}{W}{W} — Legendary Artifact — Equipment — mythic
Equipped creature gets +3/+3. / Whenever equipped creature blocks or becomes blocked by one or more creatures, you may exile one of those creatures. / Your opponents can't cast spells with the same name as a card exiled with Godsend. / Equip {3}

== Mizzix, Replica Rider
{4}{R} — Legendary Creature — Goblin Wizard — 4/5 — rare
Flying / Whenever you cast a spell from anywhere other than your hand, you may pay {1}{U/R}. If you do, copy that spell and you may choose new targets for the copy. If the copy is a permanent spell, it gains haste and "At the beginning of your end step, sacrifice this permanent." (A copy of a permanent spell becomes a token.)

== Raphael, Fiendish Savior
{3}{B}{R} — Legendary Creature — Devil Noble — 4/4 — rare
Flying / Other Demons, Devils, Imps, and Tieflings you control get +1/+1 and have lifelink. / At the beginning of each end step, if a creature card was put into your graveyard from anywhere this turn, create a 1/1 red Devil creature token with "When this token dies, it deals 1 damage to any target."

== Faldorn, Dread Wolf Herald
{1}{R}{G} — Legendary Creature — Human Druid — 3/3 — mythic
Whenever you cast a spell from exile or a land you control enters from exile, create a 2/2 green Wolf creature token. / {1}, {T}, Discard a card: Exile the top card of your library. You may play it this turn.

== Ghostly Pilferer
{1}{U} — Creature — Spirit Rogue — 2/1 — rare
Whenever this creature becomes untapped, you may pay {2}. If you do, draw a card. / Whenever an opponent casts a spell from anywhere other than their hand, draw a card. / Discard a card: This creature can't be blocked this turn.

== Trostani, Three Whispers
{G}{G/W}{W} — Legendary Creature — Dryad — 4/4 — mythic
{1}{G}: Target creature gains deathtouch until end of turn. / {G/W}: Target creature gains vigilance until end of turn. / {2}{W}: Target creature gains double strike until end of turn.

== Yawgmoth's Vile Offering
{4}{B} — Legendary Sorcery — rare
(You may cast a legendary sorcery only if you control a legendary creature or planeswalker.) / Put up to one target creature or planeswalker card from a graveyard onto the battlefield under your control. Destroy up to one target creature or planeswalker. Exile Yawgmoth's Vile Offering.

== Desdemona, Freedom's Edge
{2}{R}{W} — Legendary Creature — Human Rogue — 3/4 — rare
Vigilance / Whenever Desdemona attacks, target creature card in your graveyard that's an artifact or that has mana value 3 or less gains escape until end of turn. The escape cost is equal to its mana cost plus exile two other cards from your graveyard. (You may cast it from your graveyard for its escape cost this turn.)

== Tender Wildguide
{1}{G} — Creature — Possum Druid — 2/2 — rare
Offspring {2} (You may pay an additional {2} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.) / {T}: Add one mana of any color. / {T}: Put a +1/+1 counter on this creature.

== Kinsbaile Cavalier
{3}{W} — Creature — Kithkin Knight — 2/2 — rare
Knight creatures you control have double strike.

== Lutri, the Spellchaser
{1}{U/R}{U/R} — Legendary Creature — Elemental Otter — 3/2 — rare
Companion — Each nonland card in your starting deck has a different name. (If this card is your chosen companion, you may put it into your hand from outside the game for {3} as a sorcery.) / Flash / When Lutri enters, if you cast it, copy target instant or sorcery spell you control. You may choose new targets for the copy.

== Deepglow Skate
{4}{U} — Creature — Fish — 3/3 — rare
When this creature enters, double the number of each kind of counter on any number of target permanents.

== Katara, the Fearless
{G}{W}{U} — Legendary Creature — Human Warrior Ally — 3/3 — rare
If a triggered ability of an Ally you control triggers, that ability triggers an additional time.

== Overlord of the Balemurk
{3}{B}{B} — Enchantment Creature — Avatar Horror — 5/5 — mythic
Impending 5—{1}{B} (If you cast this spell for its impending cost, it enters with five time counters and isn't a creature until the last is removed. At the beginning of your end step, remove a time counter from it.) / Whenever this permanent enters or attacks, mill four cards, then you may return a non-Avatar creature card or a planeswalker card from your graveyard to your hand.

== Esika's Chariot
{3}{G} — Legendary Artifact — Vehicle — 4/4 — rare
When Esika's Chariot enters, create two 2/2 green Cat creature tokens. / Whenever Esika's Chariot attacks, create a token that's a copy of target token you control. / Crew 4

== Don't Move
{3}{W}{W} — Sorcery — mythic
Destroy all tapped creatures. Until your next turn, whenever a creature becomes tapped, destroy it.

== Soul Foundry
{4} — Artifact — rare
Imprint — When this artifact enters, you may exile a creature card from your hand. / {X}, {T}: Create a token that's a copy of the exiled card. X is the mana value of that card.

== Theoretical Duplication
{2}{U} — Instant — rare
Whenever a nontoken creature an opponent controls enters this turn, create a token that's a copy of that creature.

== Zoraline, Cosmos Caller
{1}{W}{B} — Legendary Creature — Bat Cleric — 3/3 — rare
Flying, vigilance / Whenever a Bat you control attacks, you gain 1 life. / Whenever Zoraline enters or attacks, you may pay {W}{B} and 2 life. When you do, return target nonland permanent card with mana value 3 or less from your graveyard to the battlefield with a finality counter on it.

== Garruk's Horde
{5}{G}{G} — Creature — Beast — 7/7 — rare
Trample / Play with the top card of your library revealed. / You may cast creature spells from the top of your library. (Do this only any time you could cast that creature spell. You still pay the spell's costs.)

== Mnemonic Deluge
{6}{U}{U}{U} — Sorcery — mythic
Exile target instant or sorcery card from a graveyard. Copy that card three times. You may cast the copies without paying their mana costs. Exile Mnemonic Deluge.

== Defiler of Faith
{3}{W}{W} — Creature — Phyrexian Human — 5/5 — rare
Vigilance / As an additional cost to cast white permanent spells, you may pay 2 life. Those spells cost {W} less to cast if you paid life this way. This effect reduces only the amount of white mana you pay. / Whenever you cast a white permanent spell, create a 1/1 white Soldier creature token.

== Gorion, Wise Mentor
{G}{W}{U} — Legendary Creature — Human Wizard — 3/4 — rare
Vigilance / Whenever you cast an Adventure spell, you may copy it. You may choose new targets for the copy.

== Metallic Mimic
{2} — Artifact Creature — Shapeshifter — 2/1 — rare
As this creature enters, choose a creature type. / This creature is the chosen type in addition to its other types. / Each other creature you control of the chosen type enters with an additional +1/+1 counter on it.

== Luxknight Breacher
{3}{W} — Creature — Human Knight — 2/2 — common
This creature enters with a +1/+1 counter on it for each other creature and/or artifact you control.

== Guiltfeeder
{3}{B}{B} — Creature — Horror — 0/4 — rare
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.) / Whenever this creature attacks and isn't blocked, defending player loses 1 life for each card in their graveyard.

== Underworld Breach
{1}{R} — Enchantment — rare
Each nonland card in your graveyard has escape. The escape cost is equal to the card's mana cost plus exile three other cards from your graveyard. (You may cast cards from your graveyard for their escape cost.) / At the beginning of the end step, sacrifice this enchantment.

== Aven Courier
{1}{U} — Creature — Bird Advisor — 1/1 — rare
Flying / Whenever this creature attacks, choose a counter on a permanent you control. Put a counter of that kind on target permanent you control if it doesn't have a counter of that kind on it.

== Abiding Grace
{2}{W} — Enchantment — uncommon
At the beginning of your end step, choose one — / • You gain 1 life. / • Return target creature card with mana value 1 from your graveyard to the battlefield.

== Dust Animus
{1}{W} — Creature — Spirit — 2/3 — rare
Flying / If you control five or more untapped lands, this creature enters with two +1/+1 counters and a lifelink counter on it. / Plot {1}{W} (You may pay {1}{W} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

== Shaun, Father of Synths
{3}{U}{R} — Legendary Creature — Human Scientist — 3/4 — rare
Whenever you attack, you may create a tapped and attacking token that's a copy of target attacking legendary creature you control other than Shaun, except it's not legendary and it's a Synth artifact creature in addition to its other types. / When Shaun leaves the battlefield, exile all Synth tokens you control.

== Foggy Swamp Visions
{1}{B}{B} — Sorcery — rare
As an additional cost to cast this spell, waterbend {X}. (While paying a waterbend cost, you can tap your artifacts and creatures to help. Each one pays for {1}.) / Exile X target creature cards from graveyards. For each creature card exiled this way, create a token that's a copy of it. At the beginning of your next end step, sacrifice those tokens.

== Golos, Tireless Pilgrim
{5} — Legendary Artifact Creature — Scout — 3/5 — rare
When Golos enters, you may search your library for a land card, put that card onto the battlefield tapped, then shuffle. / {2}{W}{U}{B}{R}{G}: Exile the top three cards of your library. You may play them this turn without paying their mana costs.

== Five Hundred Year Diary
{3}{U} — Legendary Artifact — Book Clue — rare
Five Hundred Year Diary enters tapped. / {T}: Add {U} for each Clue you control. / {2}, Sacrifice Five Hundred Year Diary: Draw a card.

== The Battle of Bywater
{1}{W}{W} — Sorcery — rare
Destroy all creatures with power 3 or greater. Then create a Food token for each creature you control. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

== Declaration in Stone
{1}{W} — Sorcery — rare
Exile target creature and all other creatures its controller controls with the same name as that creature. That player investigates for each nontoken creature exiled this way.
