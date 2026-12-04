# Tagging sheet: cycle-003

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
- `steal`: Takes control of an opponent's permanent, for a turn or for good. A kind of interaction.
- `sac-outlet`: Lets you sacrifice your own creature or permanent on demand, as the cost of an ability or spell.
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

**Parents**: removal → interaction, burn → interaction, counterspell → interaction, sweeper → interaction, bounce → interaction, tapper → interaction, opp-discard → interaction, steal → interaction

## Cards (60)

== Bonecrusher Giant // Stomp
{2}{R} // {1}{R} — Creature — Giant // Instant — Adventure — 4/3 — rare
Whenever this creature becomes the target of a spell, this creature deals 2 damage to that spell's controller. // Damage can't be prevented this turn. Stomp deals 2 damage to any target.

== Say Its Name
{1}{G} — Sorcery — common
Mill three cards. Then you may return a creature or land card from your graveyard to your hand. / Exile this card and two other cards named Say Its Name from your graveyard: Search your graveyard, hand, and/or library for a card named Altanak, the Thrice-Called and put it onto the battlefield. If you search your library this way, shuffle. Activate only as a sorcery.

== Drake Haven
{2}{U} — Enchantment — rare
Whenever you cycle or discard a card, you may pay {1}. If you do, create a 2/2 blue Drake creature token with flying.

== Herald of Serra
{2}{W}{W} — Creature — Angel — 3/4 — rare
Flying, vigilance / Echo {2}{W}{W} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)

== Dark Suspicions
{2}{B}{B} — Enchantment — rare
At the beginning of each opponent's upkeep, that player loses X life, where X is the number of cards in that player's hand minus the number of cards in your hand.

== Hollowhenge Spirit
{3}{W} — Creature — Spirit — 2/2 — uncommon
Flash (You may cast this spell any time you could cast an instant.) / Flying / When this creature enters, remove target attacking or blocking creature from combat.

== Arcbound Slasher
{4}{R} — Artifact Creature — Cat — 0/0 — common
Modular 4 (This creature enters with four +1/+1 counters on it. When it dies, you may put its +1/+1 counters on target artifact creature.) / Riot (This creature enters with your choice of an additional +1/+1 counter or haste.)

== Outland Colossus
{3}{G}{G} — Creature — Giant — 6/6 — rare
Renown 6 (When this creature deals combat damage to a player, if it isn't renowned, put six +1/+1 counters on it and it becomes renowned.) / This creature can't be blocked by more than one creature.

== Zurgo's Vanguard
{2}{R} — Creature — Dog Soldier — */3 — uncommon
Mobilize 1 (Whenever this creature attacks, create a tapped and attacking 1/1 red Warrior creature token. Sacrifice it at the beginning of the next end step.) / Zurgo's Vanguard's power is equal to the number of creatures you control.

== Triskaidekaphile
{1}{U} — Creature — Human Wizard — 1/3 — rare
You have no maximum hand size. / At the beginning of your upkeep, if you have exactly thirteen cards in your hand, you win the game. / {3}{U}: Draw a card.

== Syr Elenora, the Discerning
{3}{U}{U} — Legendary Creature — Human Knight — */4 — uncommon
Syr Elenora's power is equal to the number of cards in your hand. / When Syr Elenora enters, draw a card. / Spells your opponents cast that target Syr Elenora cost {2} more to cast.

== Shrapnel Blast
{1}{R} — Instant — uncommon
As an additional cost to cast this spell, sacrifice an artifact. / Shrapnel Blast deals 5 damage to any target.

== Abiding Grace
{2}{W} — Enchantment — uncommon
At the beginning of your end step, choose one — / • You gain 1 life. / • Return target creature card with mana value 1 from your graveyard to the battlefield.

== Frodo, Sauron's Bane
{W} — Legendary Creature — Halfling Citizen — 1/2 — rare
{W/B}{W/B}: If Frodo is a Citizen, it becomes a Halfling Scout with base power and toughness 2/3 and lifelink. / {B}{B}{B}: If Frodo is a Scout, it becomes a Halfling Rogue with "Whenever this creature deals combat damage to a player, that player loses the game if the Ring has tempted you four or more times this game. Otherwise, the Ring tempts you."

== Commander Liara Portyr
{3}{R}{W} — Legendary Creature — Human Soldier — 5/3 — uncommon
Whenever you attack, spells you cast from exile this turn cost {X} less to cast, where X is the number of players being attacked. Exile the top X cards of your library. Until end of turn, you may cast spells from among those exiled cards.

== Mycosynth Wellspring
{2} — Artifact — common
When this artifact enters or is put into a graveyard from the battlefield, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

== Jolrael's Centaur
{1}{G}{G} — Creature — Centaur Archer — 2/2 — common
Shroud (This creature can't be the target of spells or abilities.) / Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)

== Polymorphous Rush
{2}{U} — Instant — rare
Strive — This spell costs {1}{U} more to cast for each target beyond the first. / Choose a creature on the battlefield. Any number of target creatures you control each become a copy of that creature until end of turn.

== Oketra's Avenger
{1}{W} — Creature — Human Warrior — 3/1 — common
You may exert this creature as it attacks. When you do, prevent all combat damage that would be dealt to it this turn. (An exerted creature won't untap during your next untap step.)

== Wasteland Scorpion
{2}{B} — Creature — Scorpion — 2/2 — common
Deathtouch / Cycling {2} ({2}, Discard this card: Draw a card.)

== Defender en-Vec
{3}{W} — Creature — Human Cleric — 2/4 — common
Fading 4 (This creature enters with four fade counters on it. At the beginning of your upkeep, remove a fade counter from it. If you can't, sacrifice it.) / Remove a fade counter from this creature: Prevent the next 2 damage that would be dealt to any target this turn.

== Law-Rune Enforcer
{W} — Creature — Human Soldier — 1/2 — common
{1}, {T}: Tap target creature with mana value 2 or greater.

== Charred Foyer // Warped Space
{3}{R} // {4}{R}{R} — Enchantment — Room // Enchantment — Room — mythic
At the beginning of your upkeep, exile the top card of your library. You may play it this turn. / (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Once each turn, you may pay {0} rather than pay the mana cost for a spell you cast from exile. / (You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

== Sigil of the Empty Throne
{3}{W}{W} — Enchantment — rare
Whenever you cast an enchantment spell, create a 4/4 white Angel creature token with flying.

== Deep-Sea Kraken
{7}{U}{U}{U} — Creature — Kraken — 6/6 — rare
This creature can't be blocked. / Suspend 9—{2}{U} (Rather than cast this card from your hand, you may pay {2}{U} and exile it with nine time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.) / Whenever an opponent casts a spell, if this card is suspended, remove a time counter from it.

== Bushi Tenderfoot // Kenzo the Hardhearted
{W} — Creature — Human Soldier // Legendary Creature — Human Samurai — 1/1 — uncommon
When a creature dealt damage by this creature this turn dies, flip this creature. // Double strike; bushido 2 (Whenever this creature blocks or becomes blocked, it gets +2/+2 until end of turn.)

== Sylvia Brightspear
{2}{W} — Legendary Creature — Human Knight — 2/2 — rare
Partner with Khorvath Brightflame (When this creature enters, target player may put Khorvath into their hand from their library, then shuffle.) / Double strike / Dragons your team controls have double strike.

== Spara's Adjudicators
{2}{G}{W}{U} — Creature — Cat Citizen — 4/4 — common
When this creature enters, target creature an opponent controls can't attack or block until your next turn. / {2}, Exile this card from your hand: Target land gains "{T}: Add {G}, {W}, or {U}" until this card is cast from exile. You may cast this card for as long as it remains exiled.

== Carrion Wurm
{3}{B}{B} — Creature — Zombie Wurm — 6/5 — uncommon
Whenever this creature attacks or blocks, any player may exile three cards from their graveyard. If a player does, this creature assigns no combat damage this turn.

== Accumulated Knowledge
{1}{U} — Instant — common
Draw a card, then draw cards equal to the number of cards named Accumulated Knowledge in all graveyards.

== Haktos the Unscarred
{R}{R}{W}{W} — Legendary Creature — Human Warrior — 6/1 — rare
Haktos attacks each combat if able. / As Haktos enters, choose 2, 3, or 4 at random. / Haktos has protection from each mana value other than the chosen number.

== Reviving Dose
{2}{W} — Instant — common
You gain 3 life. / Draw a card.

== Slogurk, the Overslime
{1}{G}{U} — Legendary Creature — Ooze — 3/3 — rare
Trample / Whenever a land card is put into your graveyard from anywhere, put a +1/+1 counter on Slogurk. / Remove three +1/+1 counters from Slogurk: Return it to its owner's hand. / When Slogurk leaves the battlefield, return up to three target land cards from your graveyard to your hand.

== Weight of Conscience
{1}{W} — Enchantment — Aura — common
Enchant creature / Enchanted creature can't attack. / Tap two untapped creatures you control that share a creature type: Exile enchanted creature.

== Lumbering Laundry
{5} — Artifact Creature — Golem — 4/5 — uncommon
{2}: Until end of turn, you may look at face-down creatures you don't control any time. / Disguise {5} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.)

== Oreskos Sun Guide
{1}{W} — Creature — Cat Monk — 2/2 — common
Inspired — Whenever this creature becomes untapped, you gain 2 life.

== Adaptive Snapjaw
{4}{G} — Creature — Lizard Beast — 6/2 — common
Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)

== Arisen Gorgon
{1}{B}{B} — Creature — Zombie Gorgon — 3/3 — uncommon
This creature has deathtouch as long as you control a Liliana planeswalker. (Any amount of damage this deals to a creature is enough to destroy it.)

== Guild Thief
{1}{U} — Creature — Orc Rogue — 1/1 — uncommon
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it. / Cunning Action — {3}{U}: This creature can't be blocked this turn.

== Startle
{1}{U} — Instant — common
Target creature gets -2/-0 until end of turn. Create a 2/2 black Zombie creature token with decayed. (It can't block. When it attacks, sacrifice it at end of combat.) / Draw a card.

== Blustersquall
{U} — Instant — uncommon
Tap target creature you don't control. / Overload {3}{U} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

== Shipwreck Patrol
{3}{U} — Creature — Merfolk Warrior — 3/3 — common
When this creature enters, tap target creature an opponent controls and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

== Kalamax, the Stormsire
{1}{G}{U}{R} — Legendary Creature — Elemental Dinosaur — 4/4 — mythic
Whenever you cast your first instant spell each turn, if Kalamax is tapped, copy that spell. You may choose new targets for the copy. / Whenever you copy an instant spell, put a +1/+1 counter on Kalamax.

== Four Knocks
{2}{W} — Enchantment — rare
Vanishing 4 (This enchantment enters with four time counters on it. At the beginning of your upkeep, remove a time counter from it. When the last is removed, sacrifice it.) / At the beginning of your first main phase, draw a card.

== Balduvian Warlord
{3}{R} — Creature — Human Barbarian — 3/2 — uncommon
{T}: Remove target blocking creature from combat. Creatures it was blocking that hadn't become blocked by another creature this combat become unblocked, then it blocks an attacking creature of your choice. Activate only during the declare blockers step.

== Serra's Liturgy
{2}{W}{W} — Enchantment — rare
At the beginning of your upkeep, you may put a verse counter on this enchantment. / {W}, Sacrifice this enchantment: Destroy up to X target artifacts and/or enchantments, where X is the number of verse counters on this enchantment.

== Glacial Crasher
{4}{U}{U} — Creature — Elemental — 5/5 — common
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.) / This creature can't attack unless there is a Mountain on the battlefield.

== Essence of Antiquity
{3}{W}{W} — Artifact Creature — Golem — 1/10 — uncommon
Disguise {2}{W} (You may cast this card face down for {3} as a 2/2 creature with ward {2}. Turn it face up any time for its disguise cost.) / When this creature is turned face up, creatures you control gain hexproof until end of turn. Untap them.

== Flowstone Charger
{2}{R}{W} — Creature — Beast — 2/5 — uncommon
Whenever this creature attacks, it gets +3/-3 until end of turn.

== Shadow Stinger
{2}{B} — Creature — Vampire Rogue — 1/4 — uncommon
Tap another untapped Rogue you control: This creature gains deathtouch until end of turn. / Whenever this creature deals combat damage to a player, that player mills three cards. (They put the top three cards of their library into their graveyard.)

== Dutiful Knowledge Seeker
{2}{U} — Creature — Fox Spirit — 2/2 — uncommon
Whenever one or more cards are put into a library from anywhere, put a +1/+1 counter on this creature. / {3}: Put target card from a graveyard on the bottom of its owner's library.

== Fates' Reversal
{1}{B} — Sorcery — common
Return up to one target creature card from your graveyard to your hand. Venture into the dungeon. (Enter the first room or advance to the next room.)

== Crimson Muckwader
{1}{R} — Creature — Lizard — 2/1 — uncommon
This creature gets +1/+1 as long as you control a Swamp. / {2}{B}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

== Warren Elder
{1}{W} — Creature — Rabbit Cleric — 2/2 — common
{3}{W}: Creatures you control get +1/+1 until end of turn.

== Pako, Arcane Retriever
{3}{R}{G} — Legendary Creature — Elemental Dog — 3/3 — mythic
Partner with Haldan, Avid Arcanist / Haste / Whenever Pako attacks, exile the top card of each player's library and put a fetch counter on each of them. Put a +1/+1 counter on Pako for each noncreature card exiled this way.

== Leaping Ambush
{G} — Instant — common
Target creature gets +1/+3 and gains reach until end of turn. Untap it.

== Mnemonic Betrayal
{1}{U}{B} — Sorcery — mythic
Exile all opponents' graveyards. You may cast spells from among those cards this turn, and mana of any type can be spent to cast them. At the beginning of the next end step, if any of those cards remain exiled, return them to their owners' graveyards. / Exile Mnemonic Betrayal.

== Brand of Ill Omen
{3}{R} — Enchantment — Aura — rare
Enchant creature / Cumulative upkeep {R} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.) / Enchanted creature's controller can't cast creature spells.

== Iron Man, Futurist Paragon
{4}{U}{U} — Legendary Artifact Creature — Human Hero — 5/5 — rare
Flying / At the beginning of combat on your turn, target artifact or creature becomes an artifact creature with base power and toughness 5/5 and gains flying.

== Luxknight Breacher
{3}{W} — Creature — Human Knight — 2/2 — common
This creature enters with a +1/+1 counter on it for each other creature and/or artifact you control.
