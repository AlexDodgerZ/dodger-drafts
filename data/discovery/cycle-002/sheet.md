# Tagging sheet: cycle-002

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

== Aloe Alchemist
{1}{G} — Creature — Plant Warlock — 3/2 — uncommon
Trample / When this card becomes plotted, target creature gets +3/+2 and gains trample until end of turn. / Plot {1}{G} (You may pay {1}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

== Perimeter Enforcer
{1}{W} — Creature — Human Detective — 1/1 — uncommon
Flying, lifelink / Whenever another Detective you control enters and whenever a Detective you control is turned face up, this creature gets +1/+1 until end of turn.

== Wakandan Royal Guard
{4}{G} — Creature — Human Soldier Hero — 4/4 — common
Vigilance / When this creature enters, put a +1/+1 counter on target creature. If that creature is another Hero, put two +1/+1 counters on it instead.

== Barreling Attack
{2}{R}{R} — Instant — rare
Target creature gains trample until end of turn. When that creature becomes blocked this turn, it gets +1/+1 until end of turn for each creature blocking it.

== Champion of Arashin
{3}{W} — Creature — Dog Warrior — 3/2 — common
Lifelink (Damage dealt by this creature also causes you to gain that much life.)

== Capricious Efreet
{4}{R}{R} — Creature — Efreet — 6/4 — rare
At the beginning of your upkeep, choose target nonland permanent you control and up to two target nonland permanents you don't control. Destroy one of them at random.

== Centaur Omenreader
{3}{G} — Snow Creature — Centaur Shaman — 3/3 — uncommon
As long as this creature is tapped, creature spells you cast cost {2} less to cast.

== Commando Raid
{2}{R} — Instant — uncommon
Until end of turn, target creature you control gains "When this creature deals combat damage to a player, you may have it deal damage equal to its power to target creature that player controls."

== Lucius the Eternal
{3}{B}{R} — Legendary Creature — Astartes Warrior — 5/3 — rare
Haste / Armour of Shrieking Souls — When Lucius the Eternal dies, exile it and choose target creature an opponent controls. When that creature leaves the battlefield, return this card from exile to the battlefield under its owner's control.

== Dovin, Grand Arbiter
{1}{W}{U} — Legendary Planeswalker — Dovin — mythic
+1: Until end of turn, whenever a creature you control deals combat damage to a player, put a loyalty counter on Dovin. / −1: Create a 1/1 colorless Thopter artifact creature token with flying. You gain 1 life. / −7: Look at the top ten cards of your library. Put three of them into your hand and the rest on the bottom of your library in a random order.

== Grim Return
{2}{B} — Instant — rare
Choose target creature card in a graveyard that was put there from the battlefield this turn. Put that card onto the battlefield under your control.

== Stampeding Wildebeests
{2}{G}{G} — Creature — Antelope Beast — 5/4 — uncommon
Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.) / At the beginning of your upkeep, return a green creature you control to its owner's hand.

== Survey Mechan
{4} — Artifact Creature — Robot — 1/3 — uncommon
Flying / Hexproof (This creature can't be the target of spells or abilities your opponents control.) / {10}, Sacrifice this creature: It deals 3 damage to any target. Target player draws three cards and gains 3 life. This ability costs {X} less to activate, where X is the number of differently named lands you control.

== Cavalier of Gales
{2}{U}{U}{U} — Creature — Elemental Knight — 5/5 — mythic
Flying / When this creature enters, draw three cards, then put two cards from your hand on top of your library in any order. / When this creature dies, shuffle it into its owner's library, then scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

== Assert Authority
{5}{U}{U} — Instant — uncommon
Affinity for artifacts (This spell costs {1} less to cast for each artifact you control.) / Counter target spell. If that spell is countered this way, exile it instead of putting it into its owner's graveyard.

== Baneblade Scoundrel // Baneclaw Marauder
{3}{B} — Creature — Human Rogue Werewolf // Creature — Werewolf — 4/3 — uncommon
Whenever this creature becomes blocked, each creature blocking it gets -1/-1 until end of turn. / Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Whenever this creature becomes blocked, each creature blocking it gets -1/-1 until end of turn. / Whenever a creature blocking this creature dies, that creature's controller loses 1 life. / Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

== Multiclass Baldric
{1} — Artifact — Equipment — rare
Equipped creature has lifelink if you control a Cleric, deathtouch if you control a Rogue, haste if you control a Warrior, and flying if you control a Wizard. / As long as you have a full party, prevent all damage that would be dealt to equipped creature. / Equip {2}

== Flawless Forgery
{3}{U}{U} — Sorcery — rare
Casualty 3 (As you cast this spell, you may sacrifice a creature with power 3 or greater. When you do, copy this spell and you may choose a new target for the copy.) / Exile target instant or sorcery card from an opponent's graveyard. Copy that card. You may cast the copy without paying its mana cost.

== Voracious Typhon
{2}{G}{G} — Creature — Snake Beast — 4/4 — common
Escape—{5}{G}{G}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.) / This creature escapes with three +1/+1 counters on it.

== Hawkeye, Trick Shot
{3}{R} — Legendary Creature — Human Archer Hero — 3/4 — rare
Reach, first strike / Whenever Hawkeye or another Hero you control enters, it deals damage equal to the number of Heroes you control to any target.

== Kin-Tree Warden
{G} — Creature — Human Warrior — 1/1 — common
{2}: Regenerate this creature. / Morph {G} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

== Scarscale Ritual
{1}{U/B} — Sorcery — common
As an additional cost to cast this spell, put a -1/-1 counter on a creature you control. / Draw two cards.

== Moltensteel Dragon
{4}{R/P}{R/P} — Artifact Creature — Phyrexian Dragon — 4/4 — rare
({R/P} can be paid with either {R} or 2 life.) / Flying / {R/P}: This creature gets +1/+0 until end of turn.

== Charix, the Raging Isle
{2}{U}{U} — Legendary Creature — Leviathan Crab — 0/17 — rare
Spells your opponents cast that target Charix cost {2} more to cast. / {3}: Charix gets +X/-X until end of turn, where X is the number of Islands you control.

== Grisly Salvage
{B}{G} — Instant — common
Reveal the top five cards of your library. You may put a creature or land card from among them into your hand. Put the rest into your graveyard.

== Aven Liberator
{2}{W}{W} — Creature — Bird Soldier — 2/3 — common
Flying / Morph {3}{W} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.) / When this creature is turned face up, target creature you control gains protection from the color of your choice until end of turn.

== Bellowing Tanglewurm
{3}{G}{G} — Creature — Wurm — 4/4 — uncommon
Intimidate (This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.) / Other green creatures you control have intimidate.

== Bury in Books
{4}{U} — Instant — common
This spell costs {2} less to cast if it targets an attacking creature. / Put target creature into its owner's library second from the top.

== Nulldrifter
{7} — Creature — Eldrazi Elemental — 4/4 — rare
When you cast this spell, draw two cards. / Flying / Annihilator 1 (Whenever this creature attacks, defending player sacrifices a permanent of their choice.) / Evoke {2}{U} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

== Thundering Mightmare
{4}{G} — Creature — Horse Spirit — 3/3 — rare
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.) / As long as Thundering Mightmare is paired with another creature, each of those creatures has "Whenever an opponent casts a spell, put a +1/+1 counter on this creature."

== Darksteel Reactor
{4} — Artifact — rare
Indestructible (Effects that say "destroy" don't destroy this artifact.) / At the beginning of your upkeep, you may put a charge counter on this artifact. / When this artifact has twenty or more charge counters on it, you win the game.

== Phantom Tiger
{2}{G} — Creature — Cat Spirit — 1/0 — common
This creature enters with two +1/+1 counters on it. / If damage would be dealt to this creature, prevent that damage. Remove a +1/+1 counter from this creature.

== Runes of the Deus
{4}{R/G} — Enchantment — Aura — common
Enchant creature / As long as enchanted creature is red, it gets +1/+1 and has double strike. (It deals both first-strike and regular combat damage.) / As long as enchanted creature is green, it gets +1/+1 and has trample.

== Fen Stalker
{3}{B} — Creature — Nightstalker — 3/2 — common
This creature has fear as long as you control no untapped lands. (It can't be blocked except by artifact creatures and/or black creatures.)

== Truck Toss
{2}{R}{R} — Instant — uncommon
This spell costs {2} less to cast if you control a Vehicle. / Truck Toss deals 4 damage to any target.

== Solitary Hunter // One of the Pack
{3}{G} — Creature — Human Warrior Werewolf // Creature — Werewolf — 3/4 — common
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

== Spire Patrol
{2}{W}{U} — Creature — Human Soldier — 3/2 — uncommon
Flying / When this creature enters, tap target creature an opponent controls. That creature doesn't untap during its controller's next untap step.

== Epiphany Storm
{R} — Enchantment — Aura — common
Enchant creature / Enchanted creature has "{R}, {T}, Discard a card: Draw a card."

== Venom, Deadly Devourer
{2}{B}{G} — Legendary Creature — Symbiote Villain — 4/4 — rare
Vigilance, menace / {3}: Exile target creature card from a graveyard. When you do, put X +1/+1 counters on target Symbiote, where X is the exiled card's toughness.

== Bringer of the White Dawn
{7}{W}{W} — Creature — Bringer — 5/5 — rare
You may pay {W}{U}{B}{R}{G} rather than pay this spell's mana cost. / Trample / At the beginning of your upkeep, you may return target artifact card from your graveyard to the battlefield.

== Lion Umbra
{G}{G} — Enchantment — Aura — uncommon
Enchant modified creature (Equipment, Auras its controller controls, and counters are modifications.) / Enchanted creature gets +3/+3 and has reach and vigilance. / Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

== Homura, Human Ascendant // Homura's Essence
{4}{R}{R} — Legendary Creature — Human Monk // Legendary Enchantment — 4/4 — rare
Homura can't block. / When Homura dies, return it to the battlefield flipped. // Creatures you control get +2/+2 and have flying and "{R}: This creature gets +1/+0 until end of turn."

== Charmed Stray
{W} — Creature — Cat — 1/1 — common
Lifelink / When this creature enters, put a +1/+1 counter on each other creature you control named Charmed Stray.

== Tivash, Gloom Summoner
{4}{B} — Legendary Creature — Human Warlock — 4/4 — rare
Lifelink / At the beginning of your end step, if you gained life this turn, you may pay X life, where X is the amount of life you gained this turn. If you do, create an X/X black Demon creature token with flying.

== Repository Skaab
{3}{U} — Creature — Zombie — 3/3 — common
Exploit (When this creature enters, you may sacrifice a creature.) / When this creature exploits a creature, return target instant or sorcery card from your graveyard to your hand.

== Seize the Soul
{2}{B}{B} — Instant — rare
Destroy target nonwhite, nonblack creature. Create a 1/1 white Spirit creature token with flying. / Haunt (When this spell card is put into a graveyard after resolving, exile it haunting target creature.) / When the creature this card haunts dies, destroy target nonwhite, nonblack creature. Create a 1/1 white Spirit creature token with flying.

== Orim's Chant
{W} — Instant — rare
Kicker {W} (You may pay an additional {W} as you cast this spell.) / Target player can't cast spells this turn. If this spell was kicked, creatures can't attack this turn.

== Curse of Unbinding
{6}{U} — Enchantment — Aura Curse — rare
Enchant player / At the beginning of enchanted player's upkeep, that player reveals cards from the top of their library until they reveal a creature card. Put that card onto the battlefield under your control. That player puts the rest of the revealed cards into their graveyard.

== Crystal Golem
{4} — Artifact Creature — Golem — 3/3 — uncommon
At the beginning of your end step, this creature phases out. (While it's phased out, it's treated as though it doesn't exist. It phases in before you untap during your next untap step.)

== Faerie Vandal
{1}{U} — Creature — Faerie Rogue — 1/2 — uncommon
Flash (You may cast this spell any time you could cast an instant.) / Flying / Whenever you draw your second card each turn, put a +1/+1 counter on this creature.

== Vizier of the True
{3}{W} — Creature — Human Cleric — 3/2 — uncommon
You may exert this creature as it attacks. (It won't untap during your next untap step.) / Whenever you exert a creature, tap target creature an opponent controls.

== Ulamog's Nullifier
{2}{U}{B} — Creature — Eldrazi Processor — 2/3 — uncommon
Devoid (This card has no color.) / Flash / Flying / When this creature enters, you may put two cards your opponents own from exile into their owners' graveyards. If you do, counter target spell.

== River Kaijin
{2}{U} — Creature — Spirit — 1/4 — common
(no rules text)

== Captivating Gyre
{4}{U}{U} — Sorcery — uncommon
Return up to three target creatures to their owners' hands.

== Ace's Baseball Bat
{2} — Legendary Artifact — Equipment — rare
Equipped creature gets +3/+0. / As long as equipped creature is attacking, it has first strike and must be blocked by a Dalek if able. / Equip legendary creature {1} / Equip {3}

== War Balloon
{2}{R} — Artifact — Vehicle — 4/3 — uncommon
Flying / {1}: Put a fire counter on this Vehicle. / As long as this Vehicle has three or more fire counters on it, it's an artifact creature. / Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

== Walker of the Grove
{6}{G}{G} — Creature — Elemental — 7/7 — common
When this creature leaves the battlefield, create a 4/4 green Elemental creature token. / Evoke {4}{G} (You may cast this spell for its evoke cost. If you do, it's sacrificed when it enters.)

== Petals of Insight
{4}{U} — Sorcery — Arcane — common
Look at the top three cards of your library. You may put those cards on the bottom of your library in any order. If you do, return Petals of Insight to its owner's hand. Otherwise, draw three cards.

== Thornscape Apprentice
{G} — Creature — Human Wizard — 1/1 — common
{R}, {T}: Target creature gains first strike until end of turn. / {W}, {T}: Tap target creature.

== Keeper of the Nine Gales
{2}{U} — Creature — Bird Wizard — 1/2 — rare
Flying / {T}, Tap two untapped Birds you control: Return target permanent to its owner's hand.
