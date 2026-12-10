# Tagging sheet: cycle-014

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
- `day-night`: Has daybound or nightbound, or turns day to night (computed). Several in one deck flip together.
- `attacks-alone`: Rewards a creature attacking alone: exalted and 'attacks alone' triggers (computed).
- `drain`: Makes an opponent lose life without an attack getting through: 'loses N life', damage aimed at a player (computed). One-shot effects are light suppliers.
- `top-manipulation`: Sets up the top of your library without drawing it: scry, surveil, 'in any order', a card put back from hand (computed). A single small scry is a light supplier.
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

== Kindle the Inner Flame
{3}{R} — Kindred Sorcery — Elemental — uncommon
Create a token that's a copy of target creature you control, except it has haste and "At the beginning of the end step, sacrifice this token." / Flashback—{1}{R}, Behold three Elementals. (You may cast this card from your graveyard for its flashback cost. Then exile it. To behold an Elemental, choose an Elemental you control or reveal an Elemental card from your hand.)

== Luxknight Breacher
{3}{W} — Creature — Human Knight — 2/2 — common
This creature enters with a +1/+1 counter on it for each other creature and/or artifact you control.

== Tolarian Contempt
{3}{U}{U} — Enchantment — uncommon
When this enchantment enters, put a rejection counter on each creature your opponents control. / At the beginning of your end step, for each opponent, choose up to one target creature they control with a rejection counter on it. That creature's owner puts it on their choice of the top or bottom of their library.

== Surge Node
{1} — Artifact — common
This artifact enters with six charge counters on it. / {1}, {T}, Remove a charge counter from this artifact: Put a charge counter on target artifact.

== Ironroot Warlord
{1}{G}{W} — Creature — Treefolk Soldier — */5 — uncommon
Ironroot Warlord's power is equal to the number of creatures you control. / {3}{G}{W}: Create a 1/1 white Soldier creature token.

== Mindslaver
{6} — Legendary Artifact — mythic
{4}, {T}, Sacrifice Mindslaver: You control target player during that player's next turn. (You see all cards that player could see and make all decisions for them.)

== Nevinyrral, Urborg Tyrant
{3}{W}{U}{B} — Legendary Creature — Zombie Wizard — 3/6 — rare
Hexproof from artifacts, creatures, and enchantments / When Nevinyrral enters, create a tapped 2/2 black Zombie creature token for each creature that died this turn. / When Nevinyrral dies, you may pay {1}. When you do, destroy all artifacts, creatures, and enchantments.

== Aligned Hedron Network
{4} — Artifact — rare
When this artifact enters, exile all creatures with power 5 or greater until this artifact leaves the battlefield. (Those creatures return under their owners' control.)

== Shivan Wumpus
{3}{R} — Creature — Beast — 6/6 — rare
Trample / When this creature enters, any player may sacrifice a land of their choice. If a player does, put this creature on top of its owner's library.

== Rout
{3}{W}{W} — Sorcery — rare
You may cast this spell as though it had flash if you pay {2} more to cast it. (You may cast it any time you could cast an instant.) / Destroy all creatures. They can't be regenerated.

== Chomping Kavu
{3}{G} — Creature — Kavu — 3/3 — common
Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.) / This creature can't be blocked by creatures with power 2 or less.

== Shriekmaw
{4}{B} — Creature — Elemental — 3/2 — uncommon
Fear (This creature can't be blocked except by artifact creatures and/or black creatures.) / When this creature enters, destroy target nonartifact, nonblack creature. / Evoke {1}{B} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

== Phyrexian Ingester
{6}{U} — Creature — Phyrexian Beast — 3/3 — uncommon
Imprint — When this creature enters, you may exile target nontoken creature. / This creature gets +X/+Y, where X is the exiled creature card's power and Y is its toughness.

== Blade of the Bloodchief
{1} — Artifact — Equipment — rare
Whenever a creature dies, put a +1/+1 counter on equipped creature. If equipped creature is a Vampire, put two +1/+1 counters on it instead. / Equip {1}

== Sting-Slinger
{2}{R} — Creature — Goblin Warrior — 3/3 — uncommon
{1}{R}, {T}, Blight 1: This creature deals 2 damage to each opponent. (To blight 1, put a -1/-1 counter on a creature you control.)

== Guul Draz Mucklord
{2}{B} — Creature — Crocodile — 2/3 — common
When this creature dies, put a +1/+1 counter on target creature you control.

== Olinda the Oblivious
{3}{B} — Legendary Creature — Skunk Rogue — 3/3 — rare
Whenever Olinda enters or attacks, for each opponent, put an odor counter on up to one target creature that player controls without an odor counter on it. Each of those creatures has "At the beginning of your upkeep, you lose 2 life" for as long as it has an odor counter on it. (They continue to smell after Olinda has left the battlefield.)

== Bothersome Noisemaker
{1}{R} — Creature — Goblin Bard — 2/2 — uncommon
Whenever you cast a noncreature spell, amass Goblins 1. (Put a +1/+1 counter on an Army you control. It's also a Goblin. If you don't control an Army, create a 0/0 black Goblin Army creature token first.)

== T'Pol, Vulcan Representative
{4}{U} — Legendary Creature — Vulcan Scientist — 4/3 — uncommon
When T'Pol enters, tap target creature an opponent controls and put two stun counters on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

== Lotleth Giant
{6}{B} — Creature — Zombie Giant — 6/5 — common
Undergrowth — When this creature enters, it deals 1 damage to target opponent for each creature card in your graveyard.

== Dragon Turtle
{1}{U}{U} — Creature — Dragon Turtle — 3/5 — rare
Flash / Drag Below — When this creature enters, tap it and up to one target creature an opponent controls. They don't untap during their controllers' next untap steps.

== Drifter il-Dal
{U} — Creature — Human Wizard — 2/1 — common
Shadow (This creature can block or be blocked by only creatures with shadow.) / At the beginning of your upkeep, sacrifice this creature unless you pay {U}.

== Obstinate Baloth
{2}{G}{G} — Creature — Beast — 4/4 — uncommon
When this creature enters, you gain 4 life. / If a spell or ability an opponent controls causes you to discard this card, put it onto the battlefield instead of putting it into your graveyard.

== Steel Wrecking Ball
{5} — Artifact — common
When this artifact enters, it deals 5 damage to target creature. / {1}{R}, Discard this card: Destroy target artifact.

== Nascent Metamorph
{1}{U} — Creature — Shapeshifter — 1/1 — rare
Whenever this creature attacks or blocks, target opponent reveals cards from the top of their library until they reveal a creature card. This creature becomes a copy of that card until end of turn. Then that player puts all cards revealed this way on the bottom of their library in a random order.

== Foundation Breaker
{3}{G} — Creature — Elemental — 2/2 — uncommon
When this creature enters, you may destroy target artifact or enchantment. / Evoke {1}{G} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

== Diregraf Captain
{1}{U}{B} — Creature — Zombie Soldier — 2/2 — uncommon
Deathtouch / Other Zombie creatures you control get +1/+1. / Whenever another Zombie you control dies, target opponent loses 1 life.

== Berserkers' Onslaught
{3}{R}{R} — Enchantment — rare
Attacking creatures you control have double strike.

== Xanathar, Guild Kingpin
{4}{U}{B} — Legendary Creature — Beholder — 5/6 — mythic
At the beginning of your upkeep, choose target opponent. Until end of turn, that player can't cast spells, you may look at the top card of their library any time, you may play the top card of their library, and you may spend mana as though it were mana of any color to cast spells this way.

== Alchemax Slayer-Bots
{2}{U} — Artifact Creature — Robot Villain — 2/2 — common
When this creature enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

== Abiding Grace
{2}{W} — Enchantment — uncommon
At the beginning of your end step, choose one — / • You gain 1 life. / • Return target creature card with mana value 1 from your graveyard to the battlefield.

== Sword-Point Diplomacy
{2}{B} — Sorcery — rare
Reveal the top three cards of your library. For each of those cards, put that card into your hand unless any opponent pays 3 life. Then exile the rest.

== Twinblade Slasher
{G} — Creature — Elf Warrior — 1/1 — uncommon
Wither (This deals damage to creatures in the form of -1/-1 counters.) / {1}{G}: This creature gets +2/+2 until end of turn. Activate only once each turn.

== Phantom Ninja
{1}{U}{U} — Creature — Illusion Ninja — 2/2 — common
This creature can't be blocked.

== Aether Spellbomb
{1} — Artifact — common
{U}, Sacrifice this artifact: Return target creature to its owner's hand. / {1}, Sacrifice this artifact: Draw a card.

== Memory Theft
{2}{B} — Sorcery — common
Target opponent reveals their hand. You choose a nonland card from it. That player discards that card. You may put a card that has an Adventure that player owns from exile into that player's graveyard.

== Singing Bell Strike
{1}{U} — Enchantment — Aura — common
Enchant creature / When this Aura enters, tap enchanted creature. / Enchanted creature doesn't untap during its controller's untap step. / Enchanted creature has "{6}: Untap this creature."

== Insolent Neonate
{R} — Creature — Vampire — 1/1 — common
Menace (This creature can't be blocked except by two or more creatures.) / Discard a card, Sacrifice this creature: Draw a card.

== Dread Return
{2}{B}{B} — Sorcery — common
Return target creature card from your graveyard to the battlefield. / Flashback—Sacrifice three creatures. (You may cast this card from your graveyard for its flashback cost. Then exile it.)

== Ezio, Brash Novice
{1}{R/W} — Legendary Creature — Human — 1/1 — uncommon
Whenever Ezio attacks, put a +1/+1 counter on it. / As long as Ezio has two or more counters on it, it has first strike and is an Assassin in addition to its other types.

== Perplexing Chimera
{4}{U} — Enchantment Creature — Chimera — 3/3 — rare
Whenever an opponent casts a spell, you may exchange control of this creature and that spell. If you do, you may choose new targets for the spell. (If the spell becomes a permanent, you control that permanent.)

== Cursed Scroll
{1} — Artifact — rare
{3}, {T}: Choose a card name, then reveal a card at random from your hand. If that card has the chosen name, this artifact deals 2 damage to any target.

== In the Presence of Ages
{2}{G} — Instant — common
Reveal the top four cards of your library. You may put a creature card and/or a land card from among them into your hand. Put the rest into your graveyard.

== Thopter Mechanic
{1}{U} — Creature — Human Artificer — 2/1 — uncommon
Whenever you draw your second card each turn, put a +1/+1 counter on this creature. / When this creature dies, create a 1/1 colorless Thopter artifact creature token with flying.

== Azorius Herald
{2}{W} — Creature — Spirit — 2/1 — uncommon
This creature can't be blocked. / When this creature enters, you gain 4 life. / When this creature enters, sacrifice it unless {U} was spent to cast it.

== Inspired Fire
{3}{R} — Instant — common
This spell costs {1} less to cast for each card you've drawn this turn. / Inspired Fire deals 4 damage to target creature.

== Merchant of Venom
{3}{B} — Creature — Cat Warlock — 1/1 — rare
Menace / When this creature enters, each player sacrifices a creature of their choice. / Whenever a player sacrifices a permanent, put a +1/+1 counter on this creature.

== Shimmering Efreet
{2}{U} — Creature — Efreet — 2/2 — uncommon
Flying / Phasing (This phases in or out before you untap during each of your untap steps. While it's phased out, it's treated as though it doesn't exist.) / Whenever this creature phases in, target creature phases out. (It phases in before its controller untaps during their next untap step.)

== Trelane, Squire of Gothos
{5}{U} — Legendary Creature — Q — 4/5 — rare
Vigilance (Attacking doesn't cause this creature to tap.) / Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.) / Trelane can't be blocked.

== Ensnaring Bridge
{3} — Artifact — mythic
Creatures with power greater than the number of cards in your hand can't attack.

== Chong and Lily, Nomads
{3}{R} — Legendary Creature — Human Bard Ally — 3/3 — rare
Whenever one or more Bards you control attack, choose one — / • Put a lore counter on each of any number of target Sagas you control. / • Creatures you control get +1/+0 until end of turn for each lore counter among Sagas you control.

== Thundering Chariot
{4} — Artifact — Vehicle — 3/3 — uncommon
First strike, trample, haste / Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

== Inquisitor's Flail
{2} — Artifact — Equipment — uncommon
If equipped creature would deal combat damage, it deals double that damage instead. / If another creature would deal combat damage to equipped creature, it deals double that damage to equipped creature instead. / Equip {2}

== The Wind Crystal
{2}{W}{W} — Legendary Artifact — rare
White spells you cast cost {1} less to cast. / If you would gain life, you gain twice that much life instead. / {4}{W}{W}, {T}: Creatures you control gain flying and lifelink until end of turn.

== Lace with Moonglove
{2}{G} — Instant — common
Target creature gains deathtouch until end of turn. (Any amount of damage it deals to a creature is enough to destroy that creature.) / Draw a card.

== Juvenile Mist Dragon
{3}{U}{U} — Creature — Dragon — 4/3 — uncommon
Flying / Confounding Clouds — When this creature enters, for each opponent, tap up to one target creature that player controls. Each of those creatures doesn't untap during its controller's next untap step.

== Pack Hunt
{3}{G} — Sorcery — rare
Search your library for up to three cards with the same name as target creature, reveal them, put them into your hand, then shuffle.

== Practiced Tactics
{W} — Instant — common
Choose target attacking or blocking creature. Practiced Tactics deals damage to that creature equal to twice the number of creatures in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

== Redeem the Lost
{1}{W} — Instant — uncommon
Target creature you control gains protection from the color of your choice until end of turn. Clash with an opponent. If you win, return Redeem the Lost to its owner's hand. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

== Boggart Birth Rite
{B} — Kindred Sorcery — Goblin — common
Return target Goblin card from your graveyard to your hand.
