# Needs reading sheet

Read docs/needs-brief.md first. One answer line per card, in this order:

    Card Name | need: tag, tag | want: tag, tag | why: a short clause

## Tags the engine can match

- `tokens`: Tokens.
- `counters`: +1/+1 counters.
- `graveyard`: A full graveyard.
- `artifacts`: Artifacts.
- `enchantments`: Enchantments.
- `lifegain`: Life gain.
- `spells`: Instants and sorceries (prowess-style, flurry, magecraft).
- `equipment`: Equipment.
- `vehicles`: Vehicles to crew.
- `snow`: Snow permanents or snow mana.
- `discard`: Discard outlets (madness and similar).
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
- `interaction`: Wants cards that are 'interaction' (see the is-tag).
- `bounce`: Wants cards that are 'bounce' (see the is-tag).
- `tapper`: Taps a target permanent (computed).
- `opp-discard`: Effects that make the opponent discard (payoffs trigger on it or want an empty hand).
- `tap-ability`: Untap effects want creatures with tap abilities (see the is-tag).
- `attack-trigger`: Wants cards that are 'attack-trigger' (see the is-tag).
- `etb`: Flicker, self-bounce and copy effects that want permanents with enters triggers.
- `transform`: Wants cards that are 'transform' (see the is-tag).
- `crime`: Wants cards that are 'crime' (see the is-tag).
- `wincon`: Wants cards that are 'wincon' (see the is-tag).
- `steal`: Effects that take the opponent's permanents (cards that count permanents you don't own).
- `sac-outlet`: A way to sacrifice your own creatures on demand (temporary steal effects keep the creature this way).
- `mana-sink`: A permanent with a reusable ability costing five or more mana, or X: something to spend spare mana on late.
- `speed`: Other speed cards (and a deck that makes the opponent lose life every turn).
- `graveyard-ability`: Does something from your own graveyard: cast from there (flashback, escape, disturb), returns by itself (unearth, embalm), or has an ability that work
- `evasion-granting`: Ways to give a creature evasion (saboteurs without evasion of their own want them).
- `saboteur`: Creatures that pay off for hitting the player (evasion-granters want them).
- `buff`: Makes your creatures bigger, for a turn or for good: pump, +1/+1 counters on another creature, anthems.
- `death-trigger`: Creatures that leave value behind when they die (sacrifice outlets want them).
- `opp-exile`: Cards that exile the opponent's cards (processors spend them).
- `proliferate`: Proliferates: adds one more of each counter already there.
- `plot`: Has Plot or cares about plotted cards. Plot cards want each other.
- `food`: Food makers (cards that sacrifice or count Foods).
- `ring`: "The Ring tempts you" cards and Ring-bearer payoffs. They want each other.
- `cast-from-exile`: Ways to play cards from exile (payoffs for casting from exile or from outside your hand).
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
- `tribe-<type>`, `card:Exact_Name`, `has:type+mv<=N`, `devotion-W/U/B/R/G`; anything else after a question mark: `?plain words`

# Cards

## Ophidian
{2}{U} — Creature — Snake — 1/3 — common
Whenever this creature attacks and isn't blocked, you may draw a card. If you do, this creature assigns no combat damage this turn.

## Harsh Mercy
{2}{W} — Sorcery — rare
Each player chooses a creature type. Destroy all creatures that aren't of a type chosen this way. They can't be regenerated.

## Troll Ascetic
{1}{G}{G} — Creature — Troll Shaman — 3/2 — rare
Hexproof (This creature can't be the target of spells or abilities your opponents control.)
{1}{G}: Regenerate this creature.

## Voltaic Whip
{2}{B} — Artifact — Equipment — common
Equipped creature gets +2/+0 and has "Whenever this creature attacks alone, you draw a card and lose 1 life."
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Bleeding Effect
{2}{W}{B} — Enchantment — uncommon
At the beginning of combat on your turn, creatures you control gain flying until end of turn if a creature card in your graveyard has flying. The same is true for first strike, double strike, deathtouch, hexproof, indestructible, lifelink, menace, reach, trample, and vigilance.

## Halimar Tidecaller
{2}{U} — Creature — Human Wizard Ally — 2/3 — uncommon
When this creature enters, you may return target card with awaken from your graveyard to your hand.
Land creatures you control have flying.

## Circle of Dreams Druid
{G}{G}{G} — Creature — Elf Druid — 2/1 — rare
{T}: Add {G} for each creature you control.

## Chimney Rabble
{3}{R} — Creature — Phyrexian Goblin Warrior — 3/3 — common
Haste
When this creature enters, create a 1/1 red Phyrexian Goblin creature token.

## Splendid Reclamation
{3}{G} — Sorcery — rare
Return all land cards from your graveyard to the battlefield tapped.

## Mask of Riddles
{U}{B} — Artifact — Equipment — uncommon
Equipped creature has fear. (It can't be blocked except by artifact creatures and/or black creatures.)
Whenever equipped creature deals combat damage to a player, you may draw a card.
Equip {2}

## Goldmeadow Harrier
{W} — Creature — Kithkin Soldier — 1/1 — common
{W}, {T}: Tap target creature.

## Woodweaver's Puzzleknot
{2} — Artifact — common
When this artifact enters, you gain 3 life and get {E}{E}{E} (three energy counters).
{2}{G}, Sacrifice this artifact: You gain 3 life and get {E}{E}{E}.

## Arrogant Outlaw
{2}{B} — Creature — Vampire Noble — 3/2 — common
When this creature enters, if an opponent lost life this turn, each opponent loses 2 life and you gain 2 life.

## Flaming Sword
{1}{R} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature gets +1/+0 and has first strike.

## Launch the Fleet
{W} — Sorcery — rare
Strive — This spell costs {1} more to cast for each target beyond the first.
Until end of turn, any number of target creatures each gain "Whenever this creature attacks, create a 1/1 white Soldier creature token that's tapped and attacking."

## Wispweaver Angel
{4}{W}{W} — Creature — Angel — 4/4 — uncommon
Flying
When this creature enters, you may exile another target creature you control, then return that card to the battlefield under its owner's control.

## Bitterthorn, Nissa's Animus
{3} — Legendary Artifact — Equipment — rare
Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
Equipped creature gets +1/+1.
Whenever equipped creature attacks, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.
Equip {3}

## Nath's Elite
{4}{G} — Creature — Elf Warrior — 4/2 — common
All creatures able to block this creature do so.
When this creature enters, clash with an opponent. If you win, put a +1/+1 counter on this creature. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Living Inferno
{6}{R}{R} — Creature — Elemental — 8/5 — rare
{T}: This creature deals damage equal to its power divided as you choose among any number of target creatures. Each of those creatures deals damage equal to its power to this creature.

## Multani's Harmony
{G} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has "{T}: Add one mana of any color."

## Appa, Aang's Companion
{3}{W} — Legendary Creature — Bison Ally — 2/4 — uncommon
Flying (This creature can't be blocked except by creatures with flying or reach.)
Whenever Appa attacks, another target attacking creature without flying gains flying until end of turn.

## Metathran Aerostat
{2}{U}{U} — Creature — Metathran — 2/2 — rare
Flying
{X}{U}: You may put a creature card with mana value X from your hand onto the battlefield. If you do, return this creature to its owner's hand.

## Krovikan Plague
{2}{B} — Enchantment — Aura — uncommon
Enchant non-Wall creature you control
When this Aura enters, draw a card at the beginning of the next turn's upkeep.
Tap enchanted creature: This Aura deals 1 damage to any target. Put a -0/-1 counter on enchanted creature. Activate only if enchanted creature is untapped.

## Gyrus, Waker of Corpses
{X}{B}{R}{G} — Legendary Creature — Hydra — 0/0 — mythic
Gyrus enters with a number of +1/+1 counters on it equal to the amount of mana spent to cast it.
Whenever Gyrus attacks, you may exile target creature card with lesser power from your graveyard. If you do, create a token that's a copy of that card and that's tapped and attacking. Exile the token at end of combat.

## Vampiric Spirit
{2}{B}{B} — Creature — Spirit — 4/3 — rare
Flying
When this creature enters, you lose 4 life.

## Tempered Steel
{1}{W}{W} — Enchantment — rare
Artifact creatures you control get +2/+2.

## Conscripted Infantry
{2}{R} — Creature — Human Soldier — 3/1 — common
When this creature dies, create a 1/1 colorless Soldier artifact creature token.

## Rhox
{4}{G}{G} — Creature — Rhino Beast — 5/5 — rare
You may have this creature assign its combat damage as though it weren't blocked.
{2}{G}: Regenerate this creature. (The next time this creature would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Relic of Sauron
{4} — Artifact — rare
{T}: Add two mana in any combination of {U}, {B}, and/or {R}.
{3}, {T}: Draw two cards, then discard a card.

## Invasion of Alara // Awaken the Maelstrom
{W}{U}{B}{R}{G} — Battle — Siege // Sorcery — rare
When this Siege enters, exile cards from the top of your library until you exile two nonland cards with mana value 4 or less. You may cast one of those two cards without paying its mana cost. Put one of them into your hand. Then put the other cards exiled this way on the bottom of your library in a random order. // Awaken the Maelstrom is all colors.
Target player draws two cards. You may put an artifact card from your hand onto the battlefield. Create a token that's a copy of a permanent you control. Distribute three +1/+1 counters among one, two, or three creatures you control. Destroy target permanent an opponent controls.

## Winter's Rest
{1}{U} — Snow Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature.
As long as you control another snow permanent, enchanted creature doesn't untap during its controller's untap step.

## Jefferies Tube
{1} — Artifact — rare
{2}, {T}: Put two charge counters on target artifact.
{3}, {T}: Target creature you control can't be blocked this turn.
{4}, {T}: Draw a card. You may put a land card from your hand onto the battlefield tapped.

## Locust Miser
{2}{B}{B} — Creature — Rat Shaman — 2/2 — uncommon
Each opponent's maximum hand size is reduced by two.

## Scrabbling Claws
{1} — Artifact — uncommon
{T}: Target player exiles a card from their graveyard.
{1}, Sacrifice this artifact: Exile target card from a graveyard. Draw a card.

## Borrowed Hostility
{R} — Instant — common
Escalate {3} (Pay this cost for each mode chosen beyond the first.)
Choose one or both —
• Target creature gets +3/+0 until end of turn.
• Target creature gains first strike until end of turn.

## Wildfire Wickerfolk
{R}{G} — Artifact Creature — Scarecrow — 3/2 — uncommon
Haste
Delirium — This creature gets +1/+1 and has trample as long as there are four or more card types among cards in your graveyard.

## Marketwatch Phantom
{1}{W} — Creature — Spirit Detective — 2/2 — common
Whenever another creature you control with power 2 or less enters, this creature gains flying until end of turn.

## Last Stand
{W}{U}{B}{R}{G} — Sorcery — rare
Target opponent loses 2 life for each Swamp you control. Last Stand deals damage to target creature equal to the number of Mountains you control. Create a 1/1 green Saproling creature token for each Forest you control. You gain 2 life for each Plains you control. Draw a card for each Island you control, then discard that many cards.

## Magmatic Core
{2}{R}{R} — Enchantment — uncommon
Cumulative upkeep {1} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
At the beginning of your end step, this enchantment deals X damage divided as you choose among any number of target creatures, where X is the number of age counters on it.

## Gavel of the Righteous
{2} — Artifact — Equipment — rare
At the beginning of combat on your turn, put a charge counter on this Equipment.
Equipped creature gets +1/+1 for each counter on this Equipment.
As long as this Equipment has four or more counters on it, equipped creature has double strike.
Equip—Pay {3} or remove a counter from this Equipment.

## Suppression Field
{1}{W} — Enchantment — uncommon
Activated abilities cost {2} more to activate unless they're mana abilities.

## Gempalm Incinerator
{2}{R} — Creature — Goblin — 2/1 — uncommon
Cycling {1}{R} ({1}{R}, Discard this card: Draw a card.)
When you cycle this card, you may have it deal X damage to target creature, where X is the number of Goblins on the battlefield.

## Surge of Salvation
{W} — Instant — uncommon
You and permanents you control gain hexproof until end of turn. Prevent all damage that black and/or red sources would deal to creatures you control this turn.

## Mirror Box
{3} — Artifact — rare
The "legend rule" doesn't apply to permanents you control.
Each legendary creature you control gets +1/+1.
Each nontoken creature you control gets +1/+1 for each other creature you control with the same name as that creature.

## Monastery Mentor
{2}{W} — Creature — Human Monk — 2/2 — mythic
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Whenever you cast a noncreature spell, create a 1/1 white Monk creature token with prowess.

## Isolation Zone
{2}{W}{W} — Enchantment — common
When this enchantment enters, exile target creature or enchantment an opponent controls until this enchantment leaves the battlefield. (That permanent returns under its owner's control.)

## Stormchaser Chimera
{2}{U}{R} — Creature — Chimera — 2/3 — uncommon
Flying
{2}{U}{R}: Scry 1, then reveal the top card of your library. This creature gets +X/+0 until end of turn, where X is that card's mana value. (To scry 1, look at the top card of your library, then you may put that card on the bottom.)

## Simulacrum Synthesizer
{2}{U} — Artifact — mythic
When this artifact enters, scry 2.
Whenever another artifact you control with mana value 3 or greater enters, create a 0/0 colorless Construct artifact creature token with "This token gets +1/+1 for each artifact you control."

## Poetic Ingenuity
{2}{R} — Enchantment — rare
Whenever one or more Dinosaurs you control attack, create that many Treasure tokens.
Whenever you cast an artifact spell, create a 3/1 red Dinosaur creature token. This ability triggers only once each turn.

## Complex Automaton
{4} — Artifact Creature — Golem — 4/4 — rare
At the beginning of your upkeep, if you control seven or more permanents, return this creature to its owner's hand.

## Storm, Queen of Wakanda
{3}{G}{W} — Legendary Creature — Mutant Noble Hero — 4/5 — rare
Flying
Whenever Storm attacks, until end of turn, another target attacking creature gains flying and gets +X/+0, where X is Storm's power.
Whenever a creature with flying attacks you, Storm deals damage equal to her power to that creature.

## Invoke the Winds
{1}{U}{U}{U}{U} — Sorcery — rare
Gain control of target artifact or creature. Untap it.

## Proclamation of Rebirth
{2}{W} — Sorcery — rare
Return up to three target creature cards with mana value 1 or less from your graveyard to the battlefield.
Forecast — {5}{W}, Reveal this card from your hand: Return target creature card with mana value 1 or less from your graveyard to the battlefield. (Activate only during your upkeep and only once each turn.)

## Underwater Tunnel // Slimy Aquarium
{U} // {3}{U} — Enchantment — Room // Enchantment — Room — common
When you unlock this door, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // When you unlock this door, manifest dread, then put a +1/+1 counter on that creature.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Controvert
{2}{U}{U} — Instant — uncommon
Counter target spell.
Recover {2}{U}{U} (When a creature is put into your graveyard from the battlefield, you may pay {2}{U}{U}. If you do, return this card from your graveyard to your hand. Otherwise, exile this card.)

## Slice from the Shadows
{X}{B} — Instant — common
This spell can't be countered. (This includes by the ward ability.)
Target creature gets -X/-X until end of turn.

## Raffine's Guidance
{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1.
You may cast this card from your graveyard by paying {2}{W} rather than paying its mana cost.

## Heroic Teamwork
{2}{W} — Instant — common
Teamwork 3 (As an additional cost to cast this spell, you may tap any number of creatures you control with total power 3 or more.)
One or two target creatures each get +2/+1 until end of turn. If this spell was cast using teamwork, draw a card.

## Watcher of the Wayside
{3} — Artifact Creature — Golem — 3/2 — common
When this creature enters, target player mills two cards. You gain 2 life. (To mill two cards, a player puts the top two cards of their library into their graveyard.)

## Eater of Hope
{5}{B}{B} — Creature — Demon — 6/4 — rare
Flying
{B}, Sacrifice another creature: Regenerate this creature.
{2}{B}, Sacrifice two other creatures: Destroy target creature.

## Dune Mover
{2} — Artifact Creature — Phyrexian Golem — 2/1 — common
Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

## Biotech Specialist
{R}{G} — Creature — Insect Scientist — 1/3 — rare
When this creature enters, create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")
Whenever you sacrifice an artifact, this creature deals 2 damage to target opponent.

## Nikara, Lair Scavenger
{2}{B} — Legendary Creature — Human Cleric — 2/2 — mythic
Partner with Yannik, Scavenging Sentinel (When this creature enters, target player may put Yannik into their hand from their library, then shuffle.)
Menace
Whenever another creature you control leaves the battlefield, if it had one or more counters on it, you draw a card and you lose 1 life.

## Chandra, Hope's Beacon
{4}{R}{R} — Legendary Planeswalker — Chandra — mythic
Whenever you cast an instant or sorcery spell, copy it. You may choose new targets for the copy. This ability triggers only once each turn.
+2: Add two mana in any combination of colors.
+1: Exile the top five cards of your library. Until the end of your next turn, you may cast an instant or sorcery spell from among those exiled cards.
−X: Chandra deals X damage to each of up to two targets.

## Brain in a Jar
{2} — Artifact — rare
{1}, {T}: Put a charge counter on this artifact, then you may cast an instant or sorcery spell with mana value equal to the number of charge counters on this artifact from your hand without paying its mana cost.
{3}, {T}, Remove X charge counters from this artifact: Scry X.

## Bogardan Phoenix
{2}{R}{R}{R} — Creature — Phoenix — 3/3 — rare
Flying
When this creature dies, exile it if it had a death counter on it. Otherwise, return it to the battlefield under your control and put a death counter on it.

## Tome Shredder
{2}{R} — Creature — Wolf — 2/2 — common
Haste
{T}, Exile an instant or sorcery card from your graveyard: Put a +1/+1 counter on this creature.

## Burning Shield Askari
{2}{R} — Creature — Human Knight — 2/2 — common
Flanking (Whenever a creature without flanking blocks this creature, the blocking creature gets -1/-1 until end of turn.)
{R}{R}: This creature gains first strike until end of turn.

## Elkin Lair
{3}{R} — World Enchantment — rare
At the beginning of each player's upkeep, that player exiles a card at random from their hand. The player may play that card this turn. At the beginning of the next end step, if the player hasn't played the card, they put it into their graveyard.

## Bouncer's Beatdown
{2}{G} — Instant — uncommon
This spell costs {2} less to cast if it targets a black permanent.
Bouncer's Beatdown deals X damage to target creature or planeswalker, where X is the greatest power among creatures you control. If that creature or planeswalker would die this turn, exile it instead.

## Reanimate
{B} — Sorcery — rare
Put target creature card from a graveyard onto the battlefield under your control. You lose life equal to that card's mana value.

## Essence Extraction
{1}{B}{B} — Instant — uncommon
Essence Extraction deals 3 damage to target creature and you gain 3 life.

## Kishla Trawlers
{2}{U} — Creature — Human Citizen — 3/2 — uncommon
When this creature enters, you may exile a creature card from your graveyard. When you do, return target instant or sorcery card from your graveyard to your hand.

## Arcane Flight
{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +1/+1 and has flying.

## Seashell Cameo
{3} — Artifact — uncommon
{T}: Add {W} or {U}.

## Foggy Swamp Spirit Keeper
{1}{U}{B} — Creature — Human Druid Ally — 2/4 — uncommon
Lifelink
Whenever you draw your second card each turn, create a 1/1 colorless Spirit creature token with "This token can't block or be blocked by non-Spirit creatures."

## Three Steps Ahead
{U} — Instant — rare
Spree (Choose one or more additional costs.)
+ {1}{U} — Counter target spell.
+ {3} — Create a token that's a copy of target artifact or creature you control.
+ {2} — Draw two cards, then discard a card.

## The Flesh Is Weak
{2}{W}{U}{B} — Enchantment — rare
When this enchantment enters, put a +1/+1 counter on each creature you control.
Creatures you control with +1/+1 counters on them are artifacts in addition to their other types.
Nonartifact creatures get -1/-1.

## Batterbone
{2} — Artifact — Equipment — uncommon
Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
Equipped creature gets +1/+1 and has vigilance and lifelink.
Equip {5}

## Hakbal of the Surging Soul
{2}{G}{U} — Legendary Creature — Merfolk Scout — 3/3 — mythic
At the beginning of combat on your turn, each Merfolk creature you control explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on the exploring creature, then put the card back or put it into your graveyard.)
Whenever Hakbal attacks, you may put a land card from your hand onto the battlefield. If you don't, draw a card.

## Doomwake Giant
{4}{B} — Enchantment Creature — Giant — 4/6 — rare
Constellation — Whenever this creature or another enchantment you control enters, creatures your opponents control get -1/-1 until end of turn.

## Battle-Scarred Goblin
{1}{R} — Creature — Goblin Warrior — 2/2 — common
Whenever this creature becomes blocked, it deals 1 damage to each creature blocking it.

## Severance Priest
{W}{B}{G} — Creature — Djinn Cleric — 3/3 — rare
Deathtouch
When this creature enters, target opponent reveals their hand. You may choose a nonland card from it. If you do, exile that card.
When this creature leaves the battlefield, the exiled card's owner creates an X/X white Spirit creature token, where X is the mana value of the exiled card.

## Koma, Cosmos Serpent
{3}{G}{G}{U}{U} — Legendary Creature — Serpent — 6/6 — mythic
This spell can't be countered.
At the beginning of each upkeep, create a 3/3 blue Serpent creature token named Koma's Coil.
Sacrifice another Serpent: Choose one —
• Tap target permanent. Its activated abilities can't be activated this turn.
• Koma gains indestructible until end of turn.

## Runescale Stormbrood // Chilling Screech
{3}{R} // {1}{U} — Creature — Dragon // Instant — Omen — 2/4 — uncommon
Flying
Whenever you cast a noncreature spell or a Dragon spell, this creature gets +2/+0 until end of turn. // Counter target spell with mana value 2 or less. (Then shuffle this card into its owner's library.)

## Scuttling Sentinel
{1}{G/U}{G/U} — Creature — Crab Elf — 3/2 — uncommon
Flash
Vigilance
When this creature enters, put a +1/+1 counter on another target creature you control. Until end of turn, that creature becomes a blue Crab in addition to its other types and gains hexproof. (It can't be the target of spells or abilities your opponents control.)

## Spectral Denial
{X}{U} — Instant — uncommon
This spell costs {1} less to cast for each creature you control with power 4 or greater.
Counter target spell unless its controller pays {X}.

## Healing Hands
{2}{W} — Sorcery — common
Target player gains 4 life.
Draw a card.

## Trench Stalker
{4}{B} — Creature — Beast Horror — 4/5 — common
As long as you've drawn two or more cards this turn, this creature has deathtouch and lifelink.

## Brink of Madness
{2}{B}{B} — Enchantment — rare
At the beginning of your upkeep, if you have no cards in hand, sacrifice this enchantment and target opponent discards their hand.

## Energy Tap
{U} — Sorcery — common
Tap target untapped creature you control. If you do, add an amount of {C} equal to that creature's mana value.

## Infiltration Lens
{1} — Artifact — Equipment — uncommon
Whenever equipped creature becomes blocked by a creature, you may draw two cards.
Equip {1}

## Hedge Shredder
{2}{G}{G} — Artifact — Vehicle — 5/5 — rare
Whenever this Vehicle attacks, you may mill two cards.
Whenever one or more land cards are put into your graveyard from your library, put them onto the battlefield tapped.
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Stromgald Crusader
{B}{B} — Creature — Zombie Knight — 2/1 — uncommon
Protection from white
{B}: This creature gains flying until end of turn.
{B}{B}: This creature gets +1/+0 until end of turn.

## Boros Fury-Shield
{2}{W} — Instant — common
Prevent all combat damage that would be dealt by target attacking or blocking creature this turn. If {R} was spent to cast this spell, Boros Fury-Shield deals damage to that creature's controller equal to the creature's power.

## Spitting Spider
{3}{G}{G} — Creature — Spider — 3/5 — uncommon
Reach (This creature can block creatures with flying.)
Sacrifice a land: This creature deals 1 damage to each creature with flying.

## Last Light of Durin's Day
{1}{R} — Enchantment — rare
Whenever a Mountain you control enters, put a quest counter on this enchantment. If it has six or more quest counters on it, sacrifice it. If you do, search your hand and/or library for a Dragon card and put it onto the battlefield. If you search your library this way, shuffle.
Mountaincycling {2} ({2}, Discard this card: Search your library for a Mountain card, reveal it, put it into your hand, then shuffle.)

## Knight of New Alara
{2}{G}{W} — Creature — Human Knight — 2/2 — rare
Each other multicolored creature you control gets +1/+1 for each of its colors.

## Backstreet Bruiser
{1}{U} — Creature — Octopus Rogue — 3/3 — common
Defender
As long as there are two or more counters among creatures you control, this creature can attack as though it didn't have defender.

## Call of the Herd
{2}{G} — Sorcery — uncommon
Create a 3/3 green Elephant creature token.
Flashback {3}{G} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## An-Havva Constable
{1}{G}{G} — Creature — Human — 2/1+* — rare
An-Havva Constable's toughness is equal to 1 plus the number of green creatures on the battlefield.

## Miraculous Recovery
{4}{W} — Instant — uncommon
Return target creature card from your graveyard to the battlefield. Put a +1/+1 counter on it.

## Call to the Grave
{4}{B} — Enchantment — rare
At the beginning of each player's upkeep, that player sacrifices a non-Zombie creature of their choice.
At the beginning of the end step, if no creatures are on the battlefield, sacrifice this enchantment.

## Wandering Eye
{2}{U} — Creature — Illusion — 1/3 — common
Flying
Players play with their hands revealed.

## Savage Thallid
{3}{G}{G} — Creature — Fungus — 5/2 — common
At the beginning of your upkeep, put a spore counter on this creature.
Remove three spore counters from this creature: Create a 1/1 green Saproling creature token.
Sacrifice a Saproling: Regenerate target Fungus.

## Naga Fleshcrafter
{3}{U} — Creature — Snake Shapeshifter — 0/0 — rare
You may have this creature enter as a copy of any creature on the battlefield.
Renew — {2}{U}, Exile this card from your graveyard: Put a +1/+1 counter on target nonlegendary creature you control. Each other creature you control becomes a copy of that creature until end of turn. Activate only as a sorcery.

## Transmogrify
{3}{R} — Sorcery — rare
Exile target creature. That creature's controller reveals cards from the top of their library until they reveal a creature card. That player puts that card onto the battlefield, then shuffles the rest into their library.

## Coat of Arms
{5} — Artifact — rare
Each creature gets +1/+1 for each other creature on the battlefield that shares at least one creature type with it. (For example, if two Goblin Warriors and a Goblin Shaman are on the battlefield, each gets +2/+2.)

## Tempting Witch
{2}{B} — Creature — Human Warlock — 1/3 — uncommon
When this creature enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
{2}, {T}, Sacrifice a Food: Target player loses 3 life.

## Blunt the Assault
{3}{G} — Instant — common
You gain 1 life for each creature on the battlefield. Prevent all combat damage that would be dealt this turn.

## Living Airship
{3}{U} — Creature — Metathran — 2/3 — common
Flying
{2}{G}: Regenerate this creature.

## Teachings of the Kirin // Kirin-Touched Orochi
{1}{G} — Enchantment — Saga // Enchantment Creature — Snake Monk — rare
(As this Saga enters and after your draw step, add a lore counter.)
I — Mill three cards. Create a 1/1 colorless Spirit creature token.
II — Put a +1/+1 counter on target creature you control.
III — Exile this Saga, then return it to the battlefield transformed under your control. // Whenever this creature attacks, choose one —
• Exile target creature card from a graveyard. When you do, create a 1/1 colorless Spirit creature token.
• Exile target noncreature card from a graveyard. When you do, put a +1/+1 counter on target creature you control.

## Deeproot Pilgrimage
{1}{U} — Enchantment — rare
Whenever one or more nontoken Merfolk you control become tapped, create a 1/1 blue Merfolk creature token with hexproof.

## Oath of Jace
{2}{U} — Legendary Enchantment — rare
When Oath of Jace enters, draw three cards, then discard two cards.
At the beginning of your upkeep, scry X, where X is the number of planeswalkers you control.

## Angelic Page
{1}{W} — Creature — Angel Spirit — 1/1 — common
Flying
{T}: Target attacking or blocking creature gets +1/+1 until end of turn.

## Gleancrawler
{3}{B/G}{B/G}{B/G} — Creature — Insect Horror — 6/6 — rare
({B/G} can be paid with either {B} or {G}.)
Trample
At the beginning of your end step, return to your hand all creature cards in your graveyard that were put there from the battlefield this turn.

## Jeskai Baller
{2}{W} — Creature — Human Athlete — 2/3 — rare
When you cast this spell, create a 1/1 white Athlete creature token.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Transit Mage
{2}{U} — Creature — Human Wizard — 2/2 — uncommon
When this creature enters, you may search your library for an artifact card with mana value 4 or 5, reveal it, put it into your hand, then shuffle.

## Thunderdrum Soloist
{1}{R} — Creature — Dwarf Bard — 1/3 — uncommon
Reach
Opus — Whenever you cast an instant or sorcery spell, this creature deals 1 damage to each opponent. If five or more mana was spent to cast that spell, this creature deals 3 damage to each opponent instead.

## Make a Stand
{2}{W} — Instant — uncommon
Creatures you control get +1/+0 and gain indestructible until end of turn. (Damage and effects that say "destroy" don't destroy them.)

## Karok Wrangler
{4}{G} — Creature — Elf Druid — 3/3 — uncommon
Magecraft — Whenever you cast or copy an instant or sorcery spell, put a +1/+1 counter on target creature you control.

## Veteran Armorer
{1}{W} — Creature — Human Soldier — 2/2 — common
Other creatures you control get +0/+1.

## Patron of the Vein
{4}{B}{B} — Creature — Vampire Shaman — 4/4 — rare
Flying
When this creature enters, destroy target creature an opponent controls.
Whenever a creature an opponent controls dies, exile it and put a +1/+1 counter on each Vampire you control.

## Write into Being
{2}{U} — Sorcery — common
Look at the top two cards of your library. Manifest one of those cards, then put the other on the top or bottom of your library. (To manifest a card, put it onto the battlefield face down as a 2/2 creature. Turn it face up any time for its mana cost if it's a creature card.)

## Cutthroat Contender
{B} — Creature — Vampire Warrior — 1/1 — common
Pay 1 life: This creature gets +1/+0 until end of turn. Activate only once each turn.

## Relic Crush
{4}{G} — Instant — common
Destroy target artifact or enchantment and up to one other target artifact or enchantment.

## Gold Pan
{2} — Artifact — Equipment — common
When this Equipment enters, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Equipped creature gets +1/+1.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Ajani Steadfast
{3}{W} — Legendary Planeswalker — Ajani — mythic
+1: Until end of turn, up to one target creature gets +1/+1 and gains first strike, vigilance, and lifelink.
−2: Put a +1/+1 counter on each creature you control and a loyalty counter on each other planeswalker you control.
−7: You get an emblem with "If a source would deal damage to you or a planeswalker you control, prevent all but 1 of that damage."

## Mindwarper
{2}{B}{B} — Creature — Spirit — 0/0 — rare
This creature enters with three +1/+1 counters on it.
{2}{B}, Remove a +1/+1 counter from this creature: Target player discards a card. Activate only as a sorcery.

## Fíli the Pathfinder
{3}{W} — Legendary Creature — Dwarf Scout — 2/2 — rare
Storied (If you control three or more artifacts, legendaries, and/or Sagas, you have an enduring story for the rest of the game.)
As long as you have an enduring story, creatures you control get +1/+1.
Whenever Fíli or another nontoken Dwarf you control enters, create a 2/2 red Dwarf creature token.

## Lingering Mirage
{1}{U} — Enchantment — Aura — uncommon
Enchant land
Enchanted land is an Island.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Teferi, Master of Time
{2}{U}{U} — Legendary Planeswalker — Teferi — mythic
You may activate loyalty abilities of Teferi on any player's turn any time you could cast an instant.
+1: Draw a card, then discard a card.
−3: Target creature you don't control phases out. (Treat it and anything attached to it as though they don't exist until its controller's next turn.)
−10: Take two extra turns after this one.

## Bomat Courier
{1} — Artifact Creature — Construct — 1/1 — rare
Haste
Whenever this creature attacks, exile the top card of your library face down. (You can't look at it.)
{R}, Discard your hand, Sacrifice this creature: Put all cards exiled with this creature into their owners' hands.

## Lord Dregg, Insect Invader
{3}{B} — Legendary Creature — Insect Warrior — 3/2 — uncommon
Flying
Disappear — At the beginning of your end step, if a permanent left the battlefield under your control this turn, create a 1/1 black Insect Warrior creature token with flying.
{3}{G}, Sacrifice a token: Draw a card.

## Mind Knives
{1}{B} — Sorcery — common
Target opponent discards a card at random.

## Constant Mists
{1}{G} — Instant — uncommon
Buyback—Sacrifice a land. (You may sacrifice a land in addition to any other costs as you cast this spell. If you do, put this card into your hand as it resolves.)
Prevent all combat damage that would be dealt this turn.

## Invisible Stalker
{1}{U} — Creature — Human Rogue — 1/1 — uncommon
Hexproof (This creature can't be the target of spells or abilities your opponents control.)
This creature can't be blocked.

## Zulaport Cutthroat
{1}{B} — Creature — Human Rogue Ally — 1/1 — uncommon
Whenever this creature or another creature you control dies, each opponent loses 1 life and you gain 1 life.

## Wedding Security
{3}{B}{B} — Creature — Vampire Soldier — 4/4 — uncommon
Whenever this creature attacks, you may sacrifice a Blood token. If you do, put a +1/+1 counter on this creature and draw a card.

## Llanowar Empath
{3}{G} — Creature — Elf Shaman — 2/2 — common
When this creature enters, scry 2, then reveal the top card of your library. If it's a creature card, put it into your hand. (To scry 2, look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Urza's Avenger
{6} — Artifact Creature — Shapeshifter — 4/4 — rare
{0}: This creature gets -1/-1 and gains your choice of banding, flying, first strike, or trample until end of turn. (Any creatures with banding, and up to one without, can attack in a band. Bands are blocked as a group. If any creatures with banding you control are blocking or being blocked by a creature, you divide that creature's combat damage, not its controller, among any of the creatures it's being blocked by or is blocking.)

## Over the Top
{5}{R}{R} — Sorcery — rare
Each player reveals a number of cards from the top of their library equal to the number of nonland permanents they control, puts all permanent cards they revealed this way onto the battlefield, and puts the rest into their graveyard.

## Leonardo's Technique
{3}{W} — Sorcery — rare
Sneak {1}{W} (You may cast this spell for {1}{W} if you also return an unblocked attacker you control to hand during the declare blockers step.)
Return one or two target creature cards each with mana value 3 or less from your graveyard to the battlefield.

## Consult the Star Charts
{1}{U} — Instant — rare
Kicker {1}{U} (You may pay an additional {1}{U} as you cast this spell.)
Look at the top X cards of your library, where X is the number of lands you control. Put one of those cards into your hand. If this spell was kicked, put two of those cards into your hand instead. Put the rest on the bottom of your library in a random order.

## Mirkwood Nurturer
{2}{G/U} — Creature — Elf Ranger — 3/2 — common
When this creature enters, return up to one other target permanent you control to its owner's hand. If you do, put a +1/+1 counter on this creature.

## Archwing Dragon
{2}{R}{R} — Creature — Dragon — 4/4 — rare
Flying, haste
At the beginning of the end step, return this creature to its owner's hand.

## Resolute Rider
{W/B}{W/B}{W/B}{W/B} — Creature — Human Knight — 4/2 — uncommon
{W/B}{W/B}: This creature gains lifelink until end of turn.
{W/B}{W/B}{W/B}: This creature gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Alela, Artful Provocateur
{1}{W}{U}{B} — Legendary Creature — Faerie Warlock — 2/3 — mythic
Flying, deathtouch, lifelink
Other creatures you control with flying get +1/+0.
Whenever you cast an artifact or enchantment spell, create a 1/1 blue Faerie creature token with flying.

## Y'shtola, Night's Blessed
{1}{W}{U}{B} — Legendary Creature — Cat Warlock — 2/4 — mythic
Vigilance
At the beginning of each end step, if a player lost 4 or more life this turn, you draw a card.
Whenever you cast a noncreature spell with mana value 3 or greater, Y'shtola deals 2 damage to each opponent and you gain 2 life.

## Dour Port-Mage
{1}{U} — Creature — Frog Wizard — 1/3 — rare
Whenever one or more other creatures you control leave the battlefield without dying, draw a card.
{1}{U}, {T}: Return another target creature you control to its owner's hand.

## Mirage Phalanx
{4}{R}{R} — Creature — Human Soldier — 4/4 — rare
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as Mirage Phalanx is paired with another creature, each of those creatures has "At the beginning of combat on your turn, create a token that's a copy of this creature, except it has haste and loses soulbond. Exile it at end of combat."

## Lorehold Pledgemage
{1}{R/W}{R/W} — Creature — Kor Shaman — 2/2 — common
First strike
Magecraft — Whenever you cast or copy an instant or sorcery spell, this creature gets +1/+0 until end of turn.

## Zoanthrope
{X}{U}{R} — Creature — Tyranid — 0/0 — rare
Ravenous (This creature enters with X +1/+1 counters on it. If X is 5 or more, draw a card when it enters.)
Flying, ward {2}
Warp Blast — When this creature enters, it deals X damage to any target.

## Molten Primordial
{5}{R}{R} — Creature — Avatar — 6/4 — rare
Haste
When this creature enters, for each opponent, gain control of up to one target creature that player controls until end of turn. Untap those creatures. They gain haste until end of turn.

## Honden of Seeing Winds
{4}{U} — Legendary Enchantment — Shrine — uncommon
At the beginning of your upkeep, draw a card for each Shrine you control.

## Reversal of Fortune
{4}{R}{R} — Sorcery — rare
Target opponent reveals their hand. You may copy an instant or sorcery card in it. If you do, you may cast the copy without paying its mana cost.

## Gimli of the Glittering Caves
{2}{R} — Legendary Creature — Dwarf Warrior — 1/1 — rare
Double strike
Whenever another legendary creature you control enters, put a +1/+1 counter on Gimli.
Whenever Gimli deals combat damage to a player, create a Treasure token.

## Fluxcharger
{2}{U}{R} — Creature — Weird — 1/5 — uncommon
Flying
Whenever you cast an instant or sorcery spell, you may switch this creature's power and toughness until end of turn.

## Stromkirk Bloodthief
{2}{B} — Creature — Vampire Rogue — 2/2 — uncommon
At the beginning of your end step, if an opponent lost life this turn, put a +1/+1 counter on target Vampire you control.

## White Orchid Phantom
{W}{W} — Creature — Spirit Knight — 2/2 — rare
Flying, first strike
When this creature enters, destroy up to one target nonbasic land. Its controller may search their library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Blue Marvel, Adam Brashear
{3}{U}{U} — Legendary Creature — Human Scientist Hero — 3/5 — uncommon
Flying (This creature can't be blocked except by creatures with flying or reach.)
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
Whenever you draw your second card each turn, put a +1/+1 counter on Blue Marvel.

## Goblin War Party
{3}{R} — Sorcery — common
Choose one —
• Create three 1/1 red Goblin creature tokens.
• Creatures you control get +1/+1 and gain haste until end of turn.
Entwine {2}{R} (Choose both if you pay the entwine cost.)

## Umbral Mantle
{3} — Artifact — Equipment — uncommon
Equipped creature has "{3}, {Q}: This creature gets +2/+2 until end of turn." ({Q} is the untap symbol.)
Equip {0}

## Basalt Monolith
{3} — Artifact — uncommon
This artifact doesn't untap during your untap step.
{T}: Add {C}{C}{C}.
{3}: Untap this artifact.

## Sram's Expertise
{2}{W}{W} — Sorcery — rare
Create three 1/1 colorless Servo artifact creature tokens.
You may cast a spell with mana value 3 or less from your hand without paying its mana cost.

## Violent Eruption
{1}{R}{R}{R} — Instant — uncommon
Violent Eruption deals 4 damage divided as you choose among any number of targets.
Madness {1}{R}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Lorehold Archivist // Restore Relic
{1}{R}{W} // {2}{R}{W} — Creature — Dwarf Artificer // Sorcery — 3/2 — rare
First strike
At the beginning of your upkeep, if there are three or more artifact and/or creature cards in your graveyard, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Exile target artifact or creature card from your graveyard. Create a token that's a copy of it.

## Nanogene Conversion
{3}{U} — Sorcery — rare
Choose target creature you control. Each other creature becomes a copy of that creature until end of turn, except it isn't legendary.

## Celestial Flare
{W}{W} — Instant — common
Target player sacrifices an attacking or blocking creature of their choice.

## Nim Deathmantle
{2} — Artifact — Equipment — rare
Equipped creature gets +2/+2, has intimidate, and is a black Zombie. (A creature with intimidate can't be blocked except by artifact creatures and/or creatures that share a color with it.)
Whenever a nontoken creature is put into your graveyard from the battlefield, you may pay {4}. If you do, return that card to the battlefield and attach this Equipment to it.
Equip {4}

## Star Whale
{6}{U}{U} — Creature — Alien Whale — 8/8 — uncommon
Flying, vigilance
Other creatures you control have ward {2}.
Suspend 6—{1}{U} (Rather than cast this card from your hand, you may pay {1}{U} and exile it with six time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)

## Daretti, Ingenious Iconoclast
{1}{B}{R} — Legendary Planeswalker — Daretti — mythic
+1: Create a 1/1 colorless Construct artifact creature token with defender.
−1: You may sacrifice an artifact. If you do, destroy target artifact or creature.
−6: Choose target artifact card in a graveyard or artifact on the battlefield. Create three tokens that are copies of it.

## Genju of the Falls
{U} — Enchantment — Aura — uncommon
Enchant Island
{2}: Enchanted Island becomes a 3/2 blue Spirit creature with flying until end of turn. It's still a land.
When enchanted Island is put into a graveyard, you may return this card from your graveyard to your hand.

## Planar Incision
{1}{U} — Instant — common
Exile target artifact or creature, then return it to the battlefield under its owner's control with a +1/+1 counter on it.

## Sunmane Pegasus
{3}{W} — Creature — Pegasus — 2/3 — common
Flying
{1}{W}: This creature gains vigilance and lifelink until end of turn. (Attacking doesn't cause it to tap. Damage dealt by it also causes you to gain that much life.)

## Ghastly Discovery
{2}{U} — Sorcery — common
Draw two cards, then discard a card.
Conspire (As you cast this spell, you may tap two untapped creatures you control that share a color with it. When you do, copy it.)

## Neck Snap
{3}{W} — Instant — common
Destroy target attacking or blocking creature.

## Hatching Plans
{1}{U} — Enchantment — rare
When this enchantment is put into a graveyard from the battlefield, draw three cards.

## Secret Rendezvous
{1}{W}{W} — Sorcery — uncommon
You and target opponent each draw three cards.

## Ghoultree
{7}{G} — Creature — Zombie Treefolk — 10/10 — uncommon
This spell costs {1} less to cast for each creature card in your graveyard.

## Churning Eddy
{3}{U} — Sorcery — common
Return target creature and target land to their owners' hands.

## Seismic Stomp
{1}{R} — Sorcery — common
Creatures without flying can't block this turn.

## Klaw, Sonic Subjugator
{2}{B} — Legendary Creature — Human Rogue Villain — 2/2 — uncommon
Sonic Attack — When Klaw enters, target player reveals a number of cards from their hand equal to one plus the number of creature cards in your graveyard. You choose one of them. That player discards that card.

## Thantis, the Warweaver
{3}{B}{R}{G} — Legendary Creature — Spider — 5/5 — mythic
Reach, vigilance
All creatures attack each combat if able.
Whenever a creature attacks you or a planeswalker you control, put a +1/+1 counter on Thantis.

## Petrifying Meddler
{4}{U} — Creature — Eldrazi — 4/5 — common
Devoid (This card has no color.)
When you cast this spell, tap up to one target creature and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Reach

## Confront the Past
{X}{B} — Sorcery — Lesson — rare
Choose one —
• Return target planeswalker card with mana value X or less from your graveyard to the battlefield.
• Remove twice X loyalty counters from target planeswalker an opponent controls.

## Moonlight Bargain
{3}{B}{B} — Instant — rare
Look at the top five cards of your library. For each card, put that card into your graveyard unless you pay 2 life. Then put the rest into your hand.

## Scattered Thoughts
{3}{U} — Instant — common
Look at the top four cards of your library. Put two of those cards into your hand and the rest into your graveyard.

## Nighthowl Pursuer
{B} — Creature — Wolf — 1/1 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
Ferocious — Whenever this creature attacks while you control a creature with power 4 or greater, this creature gets +2/+2 until end of turn.

## Turntimber Symbiosis // Turntimber, Serpentine Wood
{4}{G}{G}{G} — Sorcery // Land — mythic
Look at the top seven cards of your library. You may put a creature card from among them onto the battlefield. If that card has mana value 3 or less, it enters with three additional +1/+1 counters on it. Put the rest on the bottom of your library in a random order. // As this land enters, you may pay 3 life. If you don't, it enters tapped.
{T}: Add {G}.

## Slow Motion
{2}{U} — Enchantment — Aura — common
Enchant creature
At the beginning of the upkeep of enchanted creature's controller, that player sacrifices that creature unless they pay {2}.
When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.

## Necron Overlord
{2}{B}{B} — Artifact Creature — Necron Noble — 2/5 — rare
Relentless March — {X}, {T}, Tap X untapped artifacts you control: Target opponent loses X life.

## Krark-Clan Ironworks
{4} — Artifact — uncommon
Sacrifice an artifact: Add {C}{C}.

## Canoptek Tomb Sentinel
{4} — Artifact Creature — Insect — 4/3 — rare
Vigilance
Exile Cannon — When this creature enters from a graveyard, exile up to one target nonland permanent.
Unearth {7} ({7}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Obelisk of Grixis
{3} — Artifact — common
{T}: Add {U}, {B}, or {R}.

## Elephant Resurgence
{1}{G} — Sorcery — rare
Each player creates a green Elephant creature token. Those creatures have "This token's power and toughness are each equal to the number of creature cards in its controller's graveyard."

## Tocatli Honor Guard
{1}{W} — Creature — Human Soldier — 1/3 — rare
Creatures entering don't cause abilities to trigger.

## Spectral Grasp
{1}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack you or planeswalkers you control.
Enchanted creature can't block creatures you control.

## Catacomb Sifter
{1}{B}{G} — Creature — Eldrazi Drone — 2/3 — uncommon
Devoid (This card has no color.)
When this creature enters, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."
Whenever another creature you control dies, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Griselbrand
{4}{B}{B}{B}{B} — Legendary Creature — Demon — 7/7 — mythic
Flying, lifelink
Pay 7 life: Draw seven cards.

## Golem's Heart
{2} — Artifact — uncommon
Whenever a player casts an artifact spell, you may gain 1 life.

## Clavileño, First of the Blessed
{1}{W}{B} — Legendary Creature — Vampire Cleric — 2/2 — mythic
Whenever you attack, target attacking Vampire that isn't a Demon becomes a Demon in addition to its other types. It gains "When this creature dies, draw a card and create a tapped 4/3 white and black Vampire Demon creature token with flying."

## Emergency Phytomedic // Seed Suture
{G/W} // {G/W} — Creature — Dryad Cleric // Sorcery — 1/1 — common
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Put a +1/+1 counter on target creature. You gain 1 life.

## Lyse Hext
{1}{W}{U} — Legendary Creature — Human Rebel Monk — 2/2 — rare
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
Noncreature spells you cast cost {1} less to cast.
As long as you've cast two or more noncreature spells this turn, Lyse Hext has double strike.

## Harsh Deceiver
{3}{W} — Creature — Spirit — 1/4 — common
{1}: Look at the top card of your library.
{2}: Reveal the top card of your library. If it's a land card, untap this creature and it gets +1/+1 until end of turn. Activate only once each turn.

## Summon: Kujata
{5}{R} — Enchantment Creature — Saga Ox — 7/5 — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Lightning — This creature deals 3 damage to each of up to two target creatures.
II — Ice — Up to three target creatures can't block this turn.
III — Fire — Discard a card, then draw two cards. When you discard a card this way, this creature deals damage equal to that card's mana value to each opponent.
Trample, haste

## Driver of the Dead
{3}{B} — Creature — Vampire — 3/2 — common
When this creature dies, return target creature card with mana value 2 or less from your graveyard to the battlefield.

## Sardian Cliffstomper
{1}{R} — Creature — Minotaur Barbarian — 0/4 — uncommon
As long as it's your turn and you control four or more Mountains, this creature gets +X/+0, where X is the number of Mountains you control.

## Soaring Stoneglider
{2}{W} — Creature — Elephant Cleric — 4/3 — uncommon
As an additional cost to cast this spell, exile two cards from your graveyard or pay {1}{W}.
Flying, vigilance

## Soul's Attendant
{W} — Creature — Human Cleric — 1/1 — common
Whenever another creature enters, you may gain 1 life.

## Pradesh Gypsies
{2}{G} — Creature — Human Nomad — 1/1 — common
{1}{G}, {T}: Target creature gets -2/-0 until end of turn.

## Hivis of the Scale
{3}{R}{R} — Legendary Creature — Lizard Shaman — 3/4 — rare
You may choose not to untap Hivis during your untap step.
{T}: Gain control of target Dragon for as long as you control Hivis and Hivis remains tapped.

## Azor, the Lawbringer
{2}{W}{W}{U}{U} — Legendary Creature — Sphinx — 6/6 — mythic
Flying
When Azor enters, each opponent can't cast instant or sorcery spells during that player's next turn.
Whenever Azor attacks, you may pay {X}{W}{U}{U}. If you do, you gain X life and draw X cards.

## Dragon's Herald
{R} — Creature — Goblin Shaman — 1/1 — uncommon
{2}{R}, {T}, Sacrifice a black creature, a red creature, and a green creature: Search your library for a card named Hellkite Overlord, put it onto the battlefield, then shuffle.

## Balustrade Wurm
{3}{G}{G} — Creature — Wurm — 5/5 — rare
This spell can't be countered.
Trample, haste
Delirium — {2}{G}{G}: Return this card from your graveyard to the battlefield with a finality counter on it. Activate only if there are four or more card types among cards in your graveyard and only as a sorcery.

## Reconstruct History
{2}{R}{W} — Sorcery — uncommon
Return up to one target artifact card, up to one target enchantment card, up to one target instant card, up to one target sorcery card, and up to one target planeswalker card from your graveyard to your hand.
Exile Reconstruct History.

## Serra's Sanctum
(no cost) — Legendary Land — rare
{T}: Add {W} for each enchantment you control.

## Pick Your Poison
{G} — Sorcery — common
Choose one —
• Each opponent sacrifices an artifact of their choice.
• Each opponent sacrifices an enchantment of their choice.
• Each opponent sacrifices a creature with flying of their choice.

## Goblin Smuggler
{2}{R} — Creature — Goblin Rogue — 2/2 — common
Haste (This creature can attack and {T} as soon as it comes under your control.)
{T}: Another target creature with power 2 or less can't be blocked this turn.

## Spelljack
{3}{U}{U}{U} — Instant — rare
Counter target spell. If that spell is countered this way, exile it instead of putting it into its owner's graveyard. You may play it without paying its mana cost for as long as it remains exiled. (If it has X in its mana cost, X is 0.)

## Silence the Echo
{1}{B} — Sorcery — common
As an additional cost to cast this spell, sacrifice a creature or planeswalker or pay {3}.
Destroy target creature or planeswalker.

## Seahunter
{2}{U}{U} — Creature — Human Mercenary — 2/2 — rare
{3}, {T}: Search your library for a Merfolk permanent card, put it onto the battlefield, then shuffle.

## Rampaging Ceratops
{4}{R} — Creature — Dinosaur — 5/4 — uncommon
This creature can't be blocked except by three or more creatures.

## Ajani, Strength of the Pride
{2}{W}{W} — Legendary Planeswalker — Ajani — mythic
+1: You gain life equal to the number of creatures you control plus the number of planeswalkers you control.
−2: Create a 2/2 white Cat Soldier creature token named Ajani's Pridemate with "Whenever you gain life, put a +1/+1 counter on this token."
0: If you have at least 15 life more than your starting life total, exile Ajani and each artifact and creature your opponents control.

## The Borg Queen
{4}{W}{U}{B} — Legendary Artifact Creature — Borg Noble — 4/4 — mythic
Artifact creatures you control get +2/+2.
Whenever The Borg Queen enters or attacks, target opponent exiles cards from the top of their library until they exile a creature card. Assimilate that card. They put the rest on the bottom in a random order. (To assimilate a card, put it onto the battlefield under your control with a +1/+1 counter. It's a Borg artifact creature and loses all other creature types.)

## Experimental Overload
{2}{U}{R} — Sorcery — uncommon
Create an X/X blue and red Weird creature token, where X is the number of instant and sorcery cards in your graveyard. Then you may return an instant or sorcery card from your graveyard to your hand. Exile Experimental Overload.

## Doomgape
{4}{B/G}{B/G}{B/G} — Creature — Elemental — 10/10 — rare
Trample
At the beginning of your upkeep, sacrifice a creature. You gain life equal to that creature's toughness.

## Gowron, Eager for Battle
{2}{B}{R} — Legendary Creature — Klingon Warrior — 3/3 — rare
Whenever another creature dies, put a +1/+1 counter on Gowron.
Sacrifice another creature: Gowron gains trample until end of turn. If you sacrificed a Klingon this way, you draw a card and lose 1 life.

## Urza, Lord Protector
{1}{W}{U} — Legendary Creature — Human Artificer — 2/4 — mythic
Artifact, instant, and sorcery spells you cast cost {1} less to cast.
{7}: If you both own and control Urza, Lord Protector and an artifact named The Mightstone and Weakstone, exile them, then meld them into Urza, Planeswalker. Activate only as a sorcery.

## Yuna, Grand Summoner
{1}{G}{W}{U} — Legendary Creature — Human Cleric — 1/5 — mythic
Grand Summon — {T}: Add one mana of any color. When you next cast a creature spell this turn, that creature enters with two additional +1/+1 counters on it.
Whenever another permanent you control is put into a graveyard from the battlefield, if it had one or more counters on it, you may put that number of +1/+1 counters on target creature.

## Magus Lucea Kane
{1}{G}{U}{R} — Legendary Creature — Human Tyranid Wizard — 1/1 — mythic
Spiritual Leader — At the beginning of combat on your turn, put a +1/+1 counter on target creature.
Psychic Stimulus — {T}: Add {C}{C}. When you next cast a spell with {X} in its mana cost or activate an ability with {X} in its activation cost this turn, copy that spell or ability. You may choose new targets for the copy. (A copy of a permanent spell becomes a token.)

## Dazzling Theater // Prop Room
{3}{W} // {2}{W} — Enchantment — Room // Enchantment — Room — rare
Creature spells you cast have convoke. (Your creatures can help cast those spells. Each creature you tap while casting a creature spell pays for {1} or one mana of that creature's color.)
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.) // Untap each creature you control during each other player's untap step.
(You may cast either half. That door unlocks on the battlefield. As a sorcery, you may pay the mana cost of a locked door to unlock it.)

## Skirge Familiar
{4}{B} — Creature — Phyrexian Imp — 3/2 — uncommon
Flying
Discard a card: Add {B}.

## Volcanic Rambler
{5}{R} — Creature — Elemental — 6/4 — common
{2}{R}: This creature deals 1 damage to target player or planeswalker.

## Rodolf Duskbringer
{5}{B} — Legendary Creature — Vampire Angel — 4/4 — rare
Flying, deathtouch, lifelink
Whenever you gain life, Rodolf Duskbringer gains indestructible until end of turn.
At the beginning of your end step, you may pay {1}{W/B}. When you do, return target creature card with mana value X or less from your graveyard to the battlefield, where X is the amount of life you gained this turn.

## Favored Hoplite
{W} — Creature — Human Soldier — 1/2 — uncommon
Heroic — Whenever you cast a spell that targets this creature, put a +1/+1 counter on this creature and prevent all damage that would be dealt to it this turn.

## Rocco, Street Chef
{R}{G}{W} — Legendary Creature — Elf Druid — 2/4 — rare
At the beginning of your end step, each player exiles the top card of their library. Until your next end step, each player may play the card they exiled this way.
Whenever a player plays a land from exile or casts a spell from exile, you put a +1/+1 counter on target creature and create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Fall of Cair Andros
{2}{R} — Enchantment — rare
Whenever a creature an opponent controls is dealt excess noncombat damage, amass Orcs X, where X is that excess damage. (Put X +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)
{7}{R}: This enchantment deals 7 damage to target creature.

## Scepter of Celebration
{2}{G} — Artifact — Equipment — rare
Equipped creature gets +2/+0 and has trample.
Whenever equipped creature deals combat damage to a player, create that many 1/1 green and white Citizen creature tokens.
Equip {3}

## Ghired, Conclave Exile
{2}{R}{G}{W} — Legendary Creature — Human Shaman — 2/5 — mythic
When Ghired enters, create a 4/4 green Rhino creature token with trample.
Whenever Ghired attacks, populate. The token enters tapped and attacking. (To populate, create a token that's a copy of a creature token you control.)

## Stolen Identity
{4}{U}{U} — Sorcery — rare
Create a token that's a copy of target artifact or creature.
Cipher (Then you may exile this spell card encoded on a creature you control. Whenever that creature deals combat damage to a player, its controller may cast a copy of the encoded card without paying its mana cost.)

## Uphill Battle
{2}{R} — Enchantment — uncommon
Creatures played by your opponents enter tapped.

## Fated Clash
{3}{W}{W} — Sorcery — rare
You may cast this spell as though it had flash if a creature is attacking and a creature is blocking.
Target creature you control and target creature an opponent controls each gain indestructible until end of turn. Then destroy all creatures.

## Nettlecyst
{3} — Artifact — Equipment — rare
Living weapon (When this Equipment enters, create a 0/0 black Phyrexian Germ creature token, then attach this to it.)
Equipped creature gets +1/+1 for each artifact and/or enchantment you control.
Equip {2}

## Tail Slash
{2}{R} — Instant — common
Target creature you control deals damage equal to its power to target creature you don't control.

## Reckless Brute
{2}{R} — Creature — Ogre Warrior — 3/1 — common
Haste (This creature can attack and {T} as soon as it comes under your control.)
This creature attacks each combat if able.

## Surtland Flinger
{3}{R}{R} — Creature — Giant Berserker — 4/6 — rare
Whenever this creature attacks, you may sacrifice another creature. When you do, this creature deals damage equal to the sacrificed creature's power to any target. If the sacrificed creature was a Giant, this creature deals twice that much damage instead.

## Paperfin Rascal
{2}{U} — Creature — Merfolk Rogue — 2/2 — common
When this creature enters, clash with an opponent. If you win, put a +1/+1 counter on this creature. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Super Shredder
{1}{B} — Legendary Creature — Mutant Ninja Human — 1/1 — mythic
Menace
Whenever another permanent leaves the battlefield, put a +1/+1 counter on Super Shredder.

## Kindled Fury
{R} — Instant — common
Target creature gets +1/+0 and gains first strike until end of turn. (It deals combat damage before creatures without first strike.)

## Thran Turbine
{1} — Artifact — uncommon
At the beginning of your upkeep, you may add {C}{C}. This mana can't be spent to cast spells.

## Theoretical Duplication
{2}{U} — Instant — rare
Whenever a nontoken creature an opponent controls enters this turn, create a token that's a copy of that creature.

## Crimson Hellkite
{6}{R}{R}{R} — Creature — Dragon — 6/6 — rare
Flying
{X}, {T}: This creature deals X damage to target creature. Spend only red mana on X.

## Drumhunter
{3}{G} — Creature — Human Druid Warrior — 2/2 — uncommon
At the beginning of your end step, if you control a creature with power 5 or greater, you may draw a card.
{T}: Add {C}.

## Spread the Sickness
{4}{B} — Sorcery — uncommon
Destroy target creature, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Iron Golem
{4} — Artifact Creature — Golem — 5/3 — uncommon
Vigilance
This creature attacks or blocks each combat if able.

## Wakening Sun's Avatar
{5}{W}{W}{W} — Creature — Dinosaur Avatar — 7/7 — mythic
When this creature enters, if you cast it from your hand, destroy all non-Dinosaur creatures.

## Indatha Crystal
{3} — Artifact — uncommon
{T}: Add {W}, {B}, or {G}.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Ruination Rioter
{R}{G} — Creature — Human Berserker — 2/2 — uncommon
When this creature dies, you may have it deal damage to any target equal to the number of land cards in your graveyard.

## La Forge, Thoughtful as Ever
{3}{U} — Legendary Creature — Human Artificer — 2/4 — rare
{T}: For each permanent you control that you've put a counter on this turn, create a 1/1 blue Faerie creature token with flying.

## Hedge Whisperer
{G} — Creature — Elf Druid Detective — 0/3 — uncommon
You may choose not to untap this creature during your untap step.
{3}{G}, {T}, Collect evidence 4: Target land you control becomes a 5/5 green Plant Boar creature with haste for as long as this creature remains tapped. It's still a land. Activate only as a sorcery. (To collect evidence 4, exile cards with total mana value 4 or greater from your graveyard.)

## Wildwood Scourge
{X}{G} — Creature — Hydra — 0/0 — uncommon
This creature enters with X +1/+1 counters on it.
Whenever one or more +1/+1 counters are put on another non-Hydra creature you control, put a +1/+1 counter on this creature.

## Stonebinder's Familiar
{W} — Creature — Spirit Dog — 1/1 — uncommon
Whenever one or more cards are put into exile during your turn, put a +1/+1 counter on this creature. This ability triggers only once each turn.

## Treefolk Umbra
{2}{G} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +0/+2 and assigns combat damage equal to its toughness rather than its power.
Umbra armor (If enchanted creature would be destroyed, instead remove all damage from it and destroy this Aura.)

## Weather Maker
{3} — Artifact — rare
Landfall — Whenever a land you control enters, put a charge counter on this artifact.
{T}: Add one mana of any color.
{T}, Remove two charge counters from this artifact: Add {C}{C}.
{T}, Remove three charge counters from this artifact: It deals 3 damage to any target.

## Facevaulter
{B} — Creature — Goblin Warrior — 1/1 — common
{B}, Sacrifice a Goblin: This creature gets +2/+2 until end of turn.

## Containment Protocol
{2}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.

## Unesh, Criosphinx Sovereign
{4}{U}{U} — Legendary Creature — Sphinx — 4/4 — mythic
Flying
Sphinx spells you cast cost {2} less to cast.
Whenever Unesh or another Sphinx you control enters, reveal the top four cards of your library. An opponent separates those cards into two piles. Put one pile into your hand and the other into your graveyard.

## Tippy-Toe, Terrific Partner
{3}{G} — Legendary Creature — Squirrel Hero — 2/4 — uncommon
If you would create one or more tokens, instead create those tokens plus an additional Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
At the beginning of your end step, if you gained life this turn, draw a card.

## Bill Ferny, Bree Swindler
{1}{U} — Legendary Creature — Human Rogue — 2/1 — uncommon
Whenever Bill Ferny becomes blocked, choose one —
• Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
• Target opponent gains control of target Horse you control. If they do, remove Bill Ferny from combat and create three Treasure tokens.

## Sedgemoor Witch
{2}{B} — Creature — Human Warlock — 3/2 — rare
Menace
Ward—Pay 3 life. (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays 3 life.)
Magecraft — Whenever you cast or copy an instant or sorcery spell, create a 1/1 black and green Pest creature token with "When this token dies, you gain 1 life."

## Rise of the Varmints
{3}{G} — Sorcery — uncommon
Create X 2/1 green Varmint creature tokens, where X is the number of creature cards in your graveyard.
Plot {2}{G} (You may pay {2}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Territorial Dispute
{4}{R}{R} — Enchantment — rare
At the beginning of your upkeep, sacrifice this enchantment unless you sacrifice a land.
Players can't play lands.

## Frenetic Efreet
{1}{U}{R} — Creature — Efreet — 2/1 — rare
Flying
{0}: Flip a coin. If you win the flip, this creature phases out. If you lose the flip, sacrifice this creature. (While it's phased out, it's treated as though it doesn't exist. It phases in before you untap during your next untap step.)

## Ertai Resurrected
{2}{U}{B} — Legendary Creature — Phyrexian Human Wizard — 3/2 — rare
Flash
When Ertai Resurrected enters, choose up to one —
• Counter target spell, activated ability, or triggered ability. Its controller draws a card.
• Destroy another target creature or planeswalker. Its controller draws a card.

## Mobilizer Mech
{1}{U} — Artifact — Vehicle — 3/4 — uncommon
Flying
Whenever this Vehicle becomes crewed, up to one other target Vehicle you control becomes an artifact creature until end of turn.
Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)

## Revival of the Ancestors
{1}{W}{B}{G} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Create three 1/1 white Spirit creature tokens.
II — Distribute three +1/+1 counters among one, two, or three target creatures you control.
III — Creatures you control gain trample and lifelink until end of turn.

## Sudden Edict
{1}{B} — Instant — uncommon
Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
Target player sacrifices a creature of their choice.

## Lead Golem
{5} — Artifact Creature — Golem — 3/5 — uncommon
Whenever this creature attacks, it doesn't untap during its controller's next untap step.

## Oakheart Dryads
{2}{G} — Enchantment Creature — Nymph Dryad — 2/3 — common
Constellation — Whenever this creature or another enchantment you control enters, target creature gets +1/+1 until end of turn.

## Grub, Storied Matriarch // Grub, Notorious Auntie
{2}{B} — Legendary Creature — Goblin Warlock // Legendary Creature — Goblin Warrior — 2/1 — rare
Menace
Whenever this creature enters or transforms into Grub, Storied Matriarch, return up to one target Goblin card from your graveyard to your hand.
At the beginning of your first main phase, you may pay {R}. If you do, transform Grub. // Menace
Whenever Grub attacks, you may blight 1. If you do, create a tapped and attacking token that's a copy of the blighted creature, except it has "At the beginning of the end step, sacrifice this token."
At the beginning of your first main phase, you may pay {B}. If you do, transform Grub.

## Enduring Bondwarden
{W} — Creature — Human Scout — 0/1 — common
Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
When this creature dies, put its counters on target creature you control.

## Snuff Out
{3}{B} — Instant — common
If you control a Swamp, you may pay 4 life rather than pay this spell's mana cost.
Destroy target nonblack creature. It can't be regenerated.

## Lighthouse Chronologist
{1}{U} — Creature — Human Wizard — 1/3 — mythic
Level up {U} ({U}: Put a level counter on this. Level up only as a sorcery.)
LEVEL 4-6
2/4
LEVEL 7+
3/5
At the beginning of each end step, if it's not your turn, take an extra turn after this one.

## Troyan, Gutsy Explorer
{1}{G}{U} — Legendary Creature — Vedalken Scout — 1/3 — uncommon
{T}: Add {G}{U}. Spend this mana only to cast spells with mana value 5 or greater or spells with {X} in their mana costs.
{U}, {T}: Draw a card, then discard a card.

## Commune with Lava
{X}{R}{R} — Instant — rare
Exile the top X cards of your library. Until the end of your next turn, you may play those cards.

## Goblin Locksmith
{1}{R} — Creature — Goblin Rogue — 2/1 — common
Whenever this creature attacks, creatures with defender can't block this turn.

## Soul Channeling
{2}{B} — Enchantment — Aura — common
Enchant creature
Pay 2 life: Regenerate enchanted creature.

## Din of the Fireherd
{5}{B/R}{B/R}{B/R} — Sorcery — rare
Create a 5/5 black and red Elemental creature token. Target opponent sacrifices a creature of their choice for each black creature you control, then sacrifices a land of their choice for each red creature you control.

## Auriok Windwalker
{3}{W} — Creature — Human Wizard — 2/3 — rare
Flying
{T}: Attach target Equipment you control to target creature you control.

## Lantern Flare
{1}{W} — Instant — rare
Cleave {X}{R}{W} (You may cast this spell for its cleave cost. If you do, remove the words in square brackets.)
Lantern Flare deals X damage to target creature or planeswalker and you gain X life. [X is the number of creatures you control.]

## Perennation
{3}{W}{B}{G} — Sorcery — mythic
Return target permanent card from your graveyard to the battlefield with a hexproof counter and an indestructible counter on it.

## Edgar, Master Machinist
{2}{R}{W} — Legendary Creature — Human Artificer Noble — 2/4 — rare
Once during each of your turns, you may cast an artifact spell from your graveyard. If you cast a spell this way, that artifact enters tapped.
Tools — Whenever Edgar attacks, it gets +X/+0 until end of turn, where X is the greatest mana value among artifacts you control.

## Alaborn Veteran
{2}{W} — Creature — Human Knight — 2/2 — rare
{T}: Target creature gets +2/+2 until end of turn. Activate only during your turn, before attackers are declared.

## Royal Herbalist
{W} — Creature — Human Cleric — 1/1 — common
{2}, Exile the top card of your library: You gain 1 life.

## Painbringer
{2}{B}{B} — Creature — Human Minion — 1/1 — uncommon
{T}, Exile any number of cards from your graveyard: Target creature gets -X/-X until end of turn, where X is the number of cards exiled this way.

## Cerebral Vortex
{1}{U}{R} — Instant — rare
Target player draws two cards, then Cerebral Vortex deals damage to that player equal to the number of cards they've drawn this turn.

## Zask, Skittering Swarmlord
{3}{G}{G} — Legendary Creature — Insect — 5/5 — rare
You may play lands and cast Insect spells from your graveyard.
Whenever another Insect you control dies, put it on the bottom of its owner's library, then mill two cards. (Put the top two cards of your library into your graveyard.)
{1}{B/G}: Target Insect gets +1/+0 and gains deathtouch until end of turn. ({B/G} can be paid with either {B} or {G}.)

## Blood Petal Celebrant
{1}{R} — Creature — Vampire — 2/1 — common
This creature has first strike as long as it's attacking.
When this creature dies, create a Blood token. (It's an artifact with "{1}, {T}, Discard a card, Sacrifice this token: Draw a card.")

## Freyalise Supplicant
{1}{G} — Creature — Human Cleric — 1/1 — uncommon
{T}, Sacrifice a red or white creature: This creature deals damage to any target equal to half the sacrificed creature's power, rounded down.
