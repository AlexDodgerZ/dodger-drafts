# Tagging sheet: trial-001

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
- `tap-ability`: Creature with an activated ability that costs {T} (computed). Need: untap effects.
- `attack-trigger`: Creature with a 'whenever this attacks' trigger (computed).
- `etb`: Permanent with an enters trigger (computed). Need: flicker, bounce-your-own and copy effects.
- `transform`: Transforming or melding card (computed).
- `crime`: Cares about committing crimes (computed from text; such cards also need interaction).
- `wincon`: Can win the game by itself if unanswered (curated).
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

**Parents**: removal → interaction, burn → interaction, counterspell → interaction, sweeper → interaction, bounce → interaction, tapper → interaction, opp-discard → interaction

## Cards (30)

== Kitnap
{2}{U}{U} — Enchantment — Aura — rare
Gift a card (You may promise an opponent a gift as you cast this spell. If you do, when it enters, they draw a card.) / Enchant creature / When this Aura enters, tap enchanted creature. If the gift wasn't promised, put three stun counters on it. / You control enchanted creature.

== Voracious Typhon
{2}{G}{G} — Creature — Snake Beast — 4/4 — common
Escape—{5}{G}{G}, Exile four other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.) / This creature escapes with three +1/+1 counters on it.

== Runed Crown
{3} — Artifact — Equipment — uncommon
When this Equipment enters, you may search your library, hand, and/or graveyard for a Rune card and put it onto the battlefield attached to this Equipment. If you search your library this way, shuffle. / Equipped creature gets +1/+1. / Equip {2}

== Jace, Reality Sculptor
{3}{U}{U} — Legendary Planeswalker — Jace — rare
+1: Empower Jace X, where X is the number of Islands you control. / −3: Until your next turn, whenever a creature attacks you or a planeswalker you control, it gets -5/-0 until end of turn. / 0: Exile all but the bottom card of each opponent's library. Activate only if there are twenty-five or more loyalty counters among Jaces you control.

== Automatic Librarian
{3} — Artifact Creature — Construct — 3/2 — common
When this creature enters, scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

== Toralf, God of Fury // Toralf's Hammer
{2}{R}{R} — Legendary Creature — God // Legendary Artifact — Equipment — 5/4 — mythic
Trample / Whenever a creature or planeswalker an opponent controls is dealt excess noncombat damage, Toralf deals damage equal to the excess to any target other than that permanent. // Equipped creature has "{1}{R}, {T}, Unattach Toralf's Hammer: It deals 3 damage to any target. Return Toralf's Hammer to its owner's hand." / Equipped creature gets +3/+0 as long as it's legendary. / Equip {1}{R}

== Overwrite the Multiverse
{4}{B}{B} — Sorcery — mythic
Exile all creatures. Empower Jace X, where X is the number of creatures exiled this way. (Put that many loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")

== Shambleshark
{G}{U} — Creature — Shark Crab — 2/1 — common
Flash (You may cast this spell any time you could cast an instant.) / Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)

== Bouncing Beebles
{2}{U} — Creature — Beeble — 2/2 — common
This creature can't be blocked as long as defending player controls an artifact.

== Hunting Moa
{2}{G} — Creature — Bird Beast — 3/2 — uncommon
Echo {2}{G} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.) / When this creature enters or dies, put a +1/+1 counter on target creature.

== Sinkhole Surveyor
{1}{B} — Creature — Bird Scout — 1/3 — rare
Flying / Whenever this creature attacks, you lose 1 life and this creature endures 1. (Put a +1/+1 counter on it or create a 1/1 white Spirit creature token.)

== Shard of Broken Glass
{1} — Artifact — Equipment — common
Equipped creature gets +1/+0. / Whenever equipped creature attacks, you may mill two cards. / Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

== Shady Traveler // Stalking Predator
{2}{B} — Creature — Human Werewolf // Creature — Werewolf — 2/3 — common
Menace (This creature can't be blocked except by two or more creatures.) / Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // Menace (This creature can't be blocked except by two or more creatures.) / Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

== Tadeas, Juniper Ascendant
{2}{G}{W} — Legendary Creature — Human Monk — 1/3 — rare
Reach / Tadeas has hexproof unless it's attacking. / Whenever a creature you control with reach attacks, untap it and it can't be blocked by creatures with greater power this combat. / Whenever one or more creatures you control deal combat damage to a player, draw a card.

== Chromanticore
{W}{U}{B}{R}{G} — Enchantment Creature — Manticore — 4/4 — mythic
Bestow {2}{W}{U}{B}{R}{G} (If you cast this card for its bestow cost, it's an Aura spell with enchant creature. It becomes a creature again if it's not attached.) / Flying, first strike, vigilance, trample, lifelink / Enchanted creature gets +4/+4 and has flying, first strike, vigilance, trample, and lifelink.

== Ironheart, Clever Champion
{4}{U} — Legendary Artifact Creature — Human Hero — 3/4 — rare
Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.) / Flying / Noncreature spells you cast have improvise.

== Endless Horizons
{3}{W} — Enchantment — rare
When this enchantment enters, search your library for any number of Plains cards, exile them, then shuffle. / At the beginning of your upkeep, you may put a card you own exiled with this enchantment into your hand.

== Gandalf, Friend of the Shire
{3}{U} — Legendary Creature — Avatar Wizard — 2/4 — uncommon
Flash / You may cast sorcery spells as though they had flash. / Whenever the Ring tempts you, if you chose a creature other than Gandalf as your Ring-bearer, draw a card.

== Living Conundrum
{4}{U} — Creature — Elemental — 2/5 — uncommon
Hexproof / If you would draw a card while your library has no cards in it, skip that draw instead. / As long as there are no cards in your library, this creature has base power and toughness 10/10 and has flying and vigilance.

== Steeple Creeper
{2}{G} — Creature — Frog Snake — 4/2 — common
{3}{U}: This creature gains flying until end of turn.

== The Eleventh Doctor
{1}{W}{U} — Legendary Creature — Time Lord Doctor — 3/2 — rare
I. AM. TALKING! — Whenever The Eleventh Doctor deals combat damage to a player, you may exile a card from your hand with a number of time counters on it equal to its mana value. If it doesn't have suspend, it gains suspend. / {2}: Target creature with power 3 or less can't be blocked this turn.

== Splinterfright
{2}{G} — Creature — Elemental — */* — uncommon
Trample / Splinterfright's power and toughness are each equal to the number of creature cards in your graveyard. / At the beginning of your upkeep, mill two cards. (Put the top two cards of your library into your graveyard.)

== Flamespeaker's Will
{R} — Enchantment — Aura — common
Enchant creature you control / Enchanted creature gets +1/+1. / Whenever enchanted creature deals combat damage to a player, you may sacrifice this Aura. If you do, destroy target artifact.

== Kabira Outrider
{3}{W} — Creature — Human Warrior — 3/3 — common
When this creature enters, target creature gets +1/+1 until end of turn for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)

== Quest for Renewal
{1}{G} — Enchantment — uncommon
Whenever a creature you control becomes tapped, you may put a quest counter on this enchantment. / As long as there are four or more quest counters on this enchantment, untap all creatures you control during each other player's untap step.

== Kashi-Tribe Reaver
{3}{G} — Creature — Snake Warrior — 3/2 — uncommon
Whenever this creature deals combat damage to a creature, tap that creature and it doesn't untap during its controller's next untap step. / {1}{G}: Regenerate this creature.

== Mudbrawler Cohort
{1}{R} — Creature — Goblin Warrior — 1/1 — common
Haste / This creature gets +1/+1 as long as you control another red creature.

== Rat King, Verminister
{1}{B} — Legendary Creature — Rat Avatar — 1/1 — rare
Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, create a 1/1 black Rat creature token and put a +1/+1 counter on Rat King. / {T}, Sacrifice three Rats: Return target creature card and all other cards with the same name as that card from your graveyard to the battlefield tapped.

== Battlefly Swarm
{B} — Creature — Phyrexian Insect — 1/1 — common
Flying / {B}: This creature gains deathtouch until end of turn.

== Goldbug, Humanity's Ally // Goldbug, Scrappy Scout
{1}{W}{U} — Legendary Artifact Creature — Robot // Legendary Artifact — Vehicle — 3/3 — mythic
More Than Meets the Eye {W}{U} (You may cast this card converted for {W}{U}.) / Prevent all combat damage that would be dealt to attacking Humans you control. / Whenever you cast your second spell each turn, convert Goldbug. // Living metal (During your turn, this Vehicle is also a creature.) / Human spells you control can't be countered. / Whenever Goldbug and at least one Human attack, draw a card and convert Goldbug.
