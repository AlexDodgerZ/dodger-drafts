# Tagging sheet: cycle-017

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
- `sacrifice`: Fodder of any kind to sacrifice: tokens, Treasure, Food, creatures that die well. A card that says "sacrifice a creature" asks for `tokens` and `death-trigger` instead (cycle 006). Joined to a type it is typed fodder: `has:goblin|goblin_token+sacrifice` (Goblin Turncoat; Alex, 15 Dec 2026).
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
- `evasion`: A creature that gets past blockers, by any means: flying, menace, trample, shadow, fear, intimidate, skulk, horsemanship, or "can't be blocked". The parent of `fliers` on the needs side (Alex, 15 Dec 2026). Asked for by Auras and Equipment that reward hitting the player.
- `fixing`: Mana fixing: lands and mana sources that make two or more colors. Asked for by gold cards with three or more colored mana symbols (hybrid symbols not counted). A want only: it pairs, and never carries a score gap unless it is the card's only need.

**Parents**: removal → interaction, burn → interaction, counterspell → interaction, sweeper → interaction, bounce → interaction, tapper → interaction, opp-discard → interaction, steal → interaction

## Cards (60)

== Pegasus Charger
{2}{W} — Creature — Pegasus — 2/1 — common
Flying (This creature can't be blocked except by creatures with flying or reach.) / First strike (This creature deals combat damage before creatures without first strike.)

== Heroes' Hangout
{R} — Sorcery — uncommon
Choose one — / • Date Night — Exile the top two cards of your library. Choose one of them. Until the end of your next turn, you may play that card. / • Patrol Night — One or two target creatures each get +1/+0 and gain first strike until end of turn.

== Carnage, Crimson Chaos
{2}{B}{R} — Legendary Creature — Symbiote Villain — 4/3 — rare
Trample / When Carnage enters, return target creature card with mana value 3 or less from your graveyard to the battlefield. It gains "This creature attacks each combat if able" and "When this creature deals combat damage to a player, sacrifice it." / Mayhem {B}{R}

== Wolfir Silverheart
{3}{G}{G} — Creature — Wolf Warrior — 4/4 — rare
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.) / As long as this creature is paired with another creature, each of those creatures gets +4/+4.

== Old Thrush
{2} — Creature — Bird — 1/2 — common
Flying / When this creature enters, you gain 2 life. You may search your library for a basic land card, reveal it, then shuffle and put that card on top.

== Crater Hellion
{4}{R}{R} — Creature — Hellion Beast — 6/6 — rare
Echo {4}{R}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.) / When this creature enters, it deals 4 damage to each other creature.

== Chittering Harvester
{5}{B} — Creature — Nightmare — 4/6 — uncommon
Mutate {4}{B} (If you cast this spell for its mutate cost, put it over or under target non-Human creature you own. They mutate into the creature on top plus all abilities from under it.) / Whenever this creature mutates, each opponent sacrifices a creature of their choice.

== Curiosity
{U} — Enchantment — Aura — uncommon
Enchant creature / Whenever enchanted creature deals damage to an opponent, you may draw a card.

== Unlicensed Hearse
{2} — Artifact — Vehicle — */* — rare
{T}: Exile up to two target cards from a single graveyard. / Unlicensed Hearse's power and toughness are each equal to the number of cards exiled with it. / Crew 2

== Rite of the Moth
{1}{W}{B}{B} — Sorcery — uncommon
Return target creature card from your graveyard to the battlefield with a finality counter on it. (If a creature with a finality counter on it would die, exile it instead.) / Flashback {3}{W}{W}{B} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

== Nissa, Resurgent Animist
{2}{G} — Legendary Creature — Elf Scout — 3/3 — mythic
Landfall — Whenever a land you control enters, add one mana of any color. Then if this is the second time this ability has resolved this turn, reveal cards from the top of your library until you reveal an Elf or Elemental card. Put that card into your hand and the rest on the bottom of your library in a random order.

== Voidstone Gargoyle
{3}{W}{W} — Creature — Gargoyle — 3/3 — rare
Flying / As this creature enters, choose a nonland card name. / Spells with the chosen name can't be cast. / Activated abilities of sources with the chosen name can't be activated.

== Abiding Grace
{2}{W} — Enchantment — uncommon
At the beginning of your end step, choose one — / • You gain 1 life. / • Return target creature card with mana value 1 from your graveyard to the battlefield.

== Binding Negotiation
{1}{B} — Sorcery — uncommon
Target opponent reveals their hand. You may choose a nonland card from it. If you do, they discard it. Otherwise, you may put a face-up exiled card they own into their graveyard.

== Kitnap
{2}{U}{U} — Enchantment — Aura — rare
Gift a card (You may promise an opponent a gift as you cast this spell. If you do, when it enters, they draw a card.) / Enchant creature / When this Aura enters, tap enchanted creature. If the gift wasn't promised, put three stun counters on it. / You control enchanted creature.

== Kor Duelist
{W} — Creature — Kor Soldier — 1/1 — uncommon
As long as this creature is equipped, it has double strike. (It deals both first-strike and regular combat damage.)

== Luxknight Breacher
{3}{W} — Creature — Human Knight — 2/2 — common
This creature enters with a +1/+1 counter on it for each other creature and/or artifact you control.

== Commanding Presence
{3}{W} — Enchantment — Aura — uncommon
Enchant creature / Enchanted creature gets +2/+2 and has first strike and "Whenever this creature deals combat damage to a player, create a 1/1 white Human Soldier creature token."

== Goblin Turncoat
{1}{B} — Creature — Goblin Mercenary — 2/1 — common
Sacrifice a Goblin: Regenerate this creature.

== Paladin en-Vec
{1}{W}{W} — Creature — Human Knight — 2/2 — rare
First strike, protection from black and from red (This creature deals combat damage before creatures without first strike. It can't be blocked, targeted, dealt damage, or enchanted by anything black or red.)

== Obelisk of Naya
{3} — Artifact — common
{T}: Add {R}, {G}, or {W}.

== Rowdy Snowballers
{2}{U} — Creature — Human Peasant Ally — 2/2 — common
When this creature enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

== Bark-Knuckle Boxer
{1}{G} — Creature — Raccoon Berserker — 3/2 — uncommon
Whenever you expend 4, this creature gains indestructible until end of turn. (You expend 4 as you spend your fourth total mana to cast spells during a turn.)

== Thoughtcutter Agent
{U}{B} — Artifact Creature — Human Rogue — 1/1 — uncommon
{U}{B}, {T}: Target player loses 1 life and reveals their hand.

== Slickshot Vault-Buster
{2}{U} — Creature — Human Rogue — 1/4 — common
Vigilance / This creature gets +2/+0 as long as you've committed a crime this turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

== Staunch Shieldmate
{W} — Creature — Dwarf Soldier — 1/3 — common
(no rules text)

== Karona's Zealot
{4}{W} — Creature — Human Cleric — 2/5 — uncommon
Morph {3}{W}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.) / When this creature is turned face up, all damage that would be dealt to it this turn is dealt to target creature instead.

== Professor Hulk
{4}{U}{U} — Legendary Creature — Gamma Scientist Hero — 6/6 — rare
Trample / Whenever Professor Hulk deals combat damage to a player, draw that many cards.

== Artist's Talent
{1}{R} — Enchantment — Class — rare
(Gain the next level as a sorcery to add its ability.) / Whenever you cast a noncreature spell, you may discard a card. If you do, draw a card. / {2}{R}: Level 2 / Noncreature spells you cast cost {1} less to cast. / {2}{R}: Level 3 / If a source you control would deal noncombat damage to an opponent or a permanent an opponent controls, it deals that much damage plus 2 instead.

== Conclave Cavalier
{G}{G}{W}{W} — Creature — Centaur Knight — 4/4 — uncommon
Vigilance / When this creature dies, create two 2/2 green and white Elf Knight creature tokens with vigilance.

== Lizard Blades
{1}{R} — Artifact Creature — Equipment Lizard — 1/1 — rare
Double strike / Equipped creature has double strike. / Reconfigure {2} ({2}: Attach to target creature you control; or unattach from a creature. Reconfigure only as a sorcery. While attached, this isn't a creature.)

== Earthbending Student
{2}{G} — Creature — Human Warrior Ally — 1/3 — uncommon
When this creature enters, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.) / Land creatures you control have vigilance. (Attacking doesn't cause them to tap.)

== Void Maw
{4}{B}{B} — Creature — Horror — 4/5 — rare
Trample / If another creature would die, exile it instead. / Put a card exiled with this creature into its owner's graveyard: This creature gets +2/+2 until end of turn.

== Temporal Extortion
{B}{B}{B}{B} — Sorcery — rare
When you cast this spell, any player may pay half their life, rounded up. If a player does, counter Temporal Extortion. / Take an extra turn after this one.

== Liesa, Forgotten Archangel
{2}{W}{W}{B} — Legendary Creature — Angel — 4/5 — rare
Flying, lifelink / Whenever another nontoken creature you control dies, return that card to its owner's hand at the beginning of the next end step. / If a creature an opponent controls would die, exile it instead.

== Patchwork Beastie
{G} — Artifact Creature — Beast — 3/3 — uncommon
Delirium — This creature can't attack or block unless there are four or more card types among cards in your graveyard. / At the beginning of your upkeep, you may mill a card. (You may put the top card of your library into your graveyard.)

== Frost Trickster
{2}{U} — Creature — Bird Wizard — 2/2 — common
Flying / When this creature enters, tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.

== Tyranid Prime
{1}{G}{U} — Creature — Tyranid — 0/4 — rare
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.) / Synapse Creature — Other creatures you control have evolve.

== Concentrated Fire
{3}{R} — Instant — common
Concentrated Fire deals 5 damage to target creature.

== Defender en-Vec
{3}{W} — Creature — Human Cleric — 2/4 — common
Fading 4 (This creature enters with four fade counters on it. At the beginning of your upkeep, remove a fade counter from it. If you can't, sacrifice it.) / Remove a fade counter from this creature: Prevent the next 2 damage that would be dealt to any target this turn.

== Fog Elemental
{2}{U} — Creature — Elemental — 4/4 — uncommon
Flying (This creature can't be blocked except by creatures with flying or reach.) / When this creature attacks or blocks, sacrifice it at end of combat.

== Iron Golem
{4} — Artifact Creature — Golem — 5/3 — uncommon
Vigilance / This creature attacks or blocks each combat if able.

== Willbender
{1}{U} — Creature — Human Wizard — 1/2 — uncommon
Morph {1}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.) / When this creature is turned face up, change the target of target spell or ability with a single target.

== Wingbeat Warrior
{2}{W} — Creature — Bird Soldier Warrior — 2/1 — common
Flying / Morph {2}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.) / When this creature is turned face up, target creature gains first strike until end of turn.

== Nath's Elite
{4}{G} — Creature — Elf Warrior — 4/2 — common
All creatures able to block this creature do so. / When this creature enters, clash with an opponent. If you win, put a +1/+1 counter on this creature. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

== Invasion of Tolvada // The Broken Sky
{3}{W}{B} — Battle — Siege // Enchantment — rare
(As a Siege enters, choose an opponent to protect it. You and others can attack it. When it's defeated, exile it, then cast it transformed.) / When this Siege enters, return target nonbattle permanent card from your graveyard to the battlefield. // Creature tokens you control get +1/+0 and have lifelink. / At the beginning of your end step, create a 1/1 white and black Spirit creature token with flying.

== Urza's Blueprints
{6} — Artifact — rare
Echo {6} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.) / {T}: Draw a card.

== Anticipate
{1}{U} — Instant — common
Look at the top three cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

== Sage Aven
{3}{U} — Creature — Bird Wizard — 1/3 — common
Flying (This creature can't be blocked except by creatures with flying or reach.) / When this creature enters, look at the top four cards of your library, then put them back in any order.

== Ramosian Sky Marshal
{3}{W}{W} — Creature — Human Rebel — 3/3 — rare
Flying / {7}, {T}: Search your library for a Rebel permanent card with mana value 6 or less, put it onto the battlefield, then shuffle.

== Tajic, Legion's Edge
{1}{R}{W} — Legendary Creature — Human Soldier — 3/2 — rare
Haste / Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.) / Prevent all noncombat damage that would be dealt to other creatures you control. / {R}{W}: Tajic gains first strike until end of turn.

== Nogi, Draco-Zealot
{1}{R}{R} — Legendary Creature — Kobold Shaman — 3/3 — mythic
Dragon spells you cast cost {1} less to cast. / Whenever Nogi attacks, if you control three or more Dragons, until end of turn, Nogi becomes a Dragon with base power and toughness 5/5 and gains flying.

== Morbid Curiosity
{1}{B}{B} — Sorcery — uncommon
As an additional cost to cast this spell, sacrifice an artifact or creature. / Draw cards equal to the mana value of the sacrificed permanent.

== Skyseer's Chariot
{1}{W} — Artifact — Vehicle — 3/3 — rare
Flying / As this Vehicle enters, choose a nonland card name. / Activated abilities of sources with the chosen name cost {2} more to activate. / Crew 2

== Fogwalker
{1}{U} — Creature — Spirit — 1/3 — common
Skulk (This creature can't be blocked by creatures with greater power.) / When this creature enters, target creature an opponent controls doesn't untap during its controller's next untap step.

== Spiral into Solitude
{1}{W} — Enchantment — Aura — common
Enchant creature / Enchanted creature can't attack or block. / {1}{W}, Blight 1, Sacrifice this Aura: Exile enchanted creature. (To blight 1, put a -1/-1 counter on a creature you control.)

== Netcaster Spider
{2}{G} — Creature — Spider — 2/3 — common
Reach (This creature can block creatures with flying.) / Whenever this creature blocks a creature with flying, this creature gets +2/+0 until end of turn.

== Wall of Junk
{2} — Artifact Creature — Wall — 0/7 — uncommon
Defender (This creature can't attack.) / When this creature blocks, return it to its owner's hand at end of combat. (Return it only if it's on the battlefield.)

== Arco-Flagellant
{2}{B} — Creature — Human — 3/1 — rare
Squad {2} (As an additional cost to cast this spell, you may pay {2} any number of times. When this creature enters, create that many tokens that are copies of it.) / This creature can't block. / Endurant — Pay 3 life: This creature gains indestructible until end of turn.

== Heirloom Mirror // Inherited Fiend
{1}{B} — Artifact // Creature — Demon — uncommon
{1}, {T}, Pay 1 life, Discard a card: Draw a card, mill a card, then put a ritual counter on this artifact. Then if it has three or more ritual counters on it, remove them and transform it. Activate only as a sorcery. // Flying / {2}{B}: Exile target creature card from a graveyard. Put a +1/+1 counter on this creature.
