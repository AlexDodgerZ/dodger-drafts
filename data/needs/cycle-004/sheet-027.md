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

## Mizzium Skin
{U} — Instant — common
Target creature you control gets +0/+1 and gains hexproof until end of turn.
Overload {1}{U} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Starfield Shepherd
{3}{W}{W} — Creature — Angel — 3/2 — uncommon
Flying
When this creature enters, search your library for a basic Plains card or a creature card with mana value 1 or less, reveal it, put it into your hand, then shuffle.
Warp {1}{W} (You may cast this card from your hand for its warp cost. Exile this creature at the beginning of the next end step, then you may cast it from exile on a later turn.)

## Gumato
{4}{G} — Creature — Ape Beast — 4/5 — uncommon
Vigilance (Attacking doesn't cause this creature to tap.)
{T}: Add {G}{G}{G}.

## Court Homunculus
{W} — Artifact Creature — Homunculus — 1/1 — common
This creature gets +1/+1 as long as you control another artifact.

## Hellcarver Demon
{3}{B}{B}{B} — Creature — Demon — 6/6 — mythic
Flying
Whenever this creature deals combat damage to a player, sacrifice all other permanents you control and discard your hand. Exile the top six cards of your library. You may cast any number of spells from among cards exiled this way without paying their mana costs.

## Blightbelly Rat
{1}{B} — Creature — Phyrexian Rat — 2/2 — common
Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
When this creature dies, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Sneaking Guide
{R} — Creature — Goblin Rogue — 1/1 — common
{2}, {T}: Target creature with power 2 or less can't be blocked this turn.

## Unleash Fury
{1}{R} — Instant — uncommon
Double the power of target creature until end of turn.

## Mishra's Onslaught
{3}{R} — Instant — common
Choose one —
• Create two 1/1 colorless Soldier artifact creature tokens.
• Creatures you control get +2/+0 until end of turn.

## Teyo, Geometric Tactician
{2}{W} — Legendary Planeswalker — Teyo — rare
When Teyo enters, create a 0/4 white Wall creature token with defender and flying.
+1: You and target opponent each draw a card.
−2: Choose left or right. Until your next turn, each player may attack only the nearest opponent in the last chosen direction and planeswalkers controlled by that opponent.

## Absolute Virtue
{6}{W}{U} — Legendary Creature — Avatar Warrior — 8/8 — mythic
This spell can't be countered.
Flying
You have protection from each of your opponents. (You can't be dealt damage, enchanted, or targeted by anything controlled by your opponents.)

## Bulwark
{3}{R}{R} — Enchantment — rare
At the beginning of your upkeep, this enchantment deals X damage to target opponent, where X is the number of cards in your hand minus the number of cards in that player's hand.

## Millstone
{2} — Artifact — uncommon
{2}, {T}: Target player mills two cards.

## Barbarian Outcast
{1}{R} — Creature — Human Barbarian Beast — 2/2 — common
When you control no Swamps, sacrifice this creature.

## Possessed Aven
{2}{U}{U} — Creature — Bird Soldier Horror — 3/3 — rare
Flying
Threshold — As long as there are seven or more cards in your graveyard, this creature gets +1/+1, is black, and has "{2}{B}, {T}: Destroy target blue creature."

## Slumbering Trudge
{X}{G} — Creature — Plant Beast — 6/6 — rare
This creature enters with a number of stun counters on it equal to three minus X. If X is 2 or less, it enters tapped. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Meddle
{1}{U} — Instant — uncommon
If target spell has only one target and that target is a creature, change that spell's target to another creature.

## Geothermal Kami
{3}{G} — Creature — Spirit — 4/3 — common
When this creature enters, you may return an enchantment you control to its owner's hand. If you do, you gain 3 life.

## Tempestra, Dame of Games
{1}{R} — Legendary Creature — Elemental Illusion — 1/3 — rare
{2}{R}, {T}, Sacrifice an artifact: Create a token that's a copy of another target creature you control, except it isn't legendary. It gains haste. Sacrifice it at the beginning of the next end step.

## Ghitu Chronicler
{1}{R} — Creature — Human Wizard — 1/3 — common
Kicker {3}{R} (You may pay an additional {3}{R} as you cast this spell.)
When this creature enters, if it was kicked, return target instant or sorcery card from your graveyard to your hand.

## Fistful of Force
{1}{G} — Instant — common
Target creature gets +2/+2 until end of turn. Clash with an opponent. If you win, that creature gets an additional +2/+2 and gains trample until end of turn. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Siege-Gang Commander
{3}{R}{R} — Creature — Goblin — 2/2 — rare
When this creature enters, create three 1/1 red Goblin creature tokens.
{1}{R}, Sacrifice a Goblin: This creature deals 2 damage to any target.

## Blim, Comedic Genius
{2}{B}{R} — Legendary Creature — Imp — 4/3 — rare
Flying
Whenever Blim deals combat damage to a player, that player gains control of target permanent you control. Then each player loses life and discards cards equal to the number of permanents they control but don't own.

## Lord of the Unreal
{U}{U} — Creature — Human Wizard — 2/2 — rare
Illusion creatures you control get +1/+1 and have hexproof. (They can't be the targets of spells or abilities your opponents control.)

## Kumena, Tyrant of Orazca
{1}{G}{U} — Legendary Creature — Merfolk Shaman — 2/4 — mythic
Tap another untapped Merfolk you control: Kumena can't be blocked this turn.
Tap three untapped Merfolk you control: Draw a card.
Tap five untapped Merfolk you control: Put a +1/+1 counter on each Merfolk you control.

## Bant Sureblade
{G/U}{W} — Creature — Human Soldier — 2/1 — common
As long as you control another multicolored permanent, this creature gets +1/+1 and has first strike.

## Beastie Beatdown
{R}{G} — Sorcery — uncommon
Choose target creature you control and target creature an opponent controls.
Delirium — If there are four or more card types among cards in your graveyard, put two +1/+1 counters on the creature you control.
The creature you control deals damage equal to its power to the creature an opponent controls.

## Vicious Shadows
{6}{R} — Enchantment — rare
Whenever a creature dies, you may have this enchantment deal damage to target player equal to the number of cards in that player's hand.

## Eriette's Lullaby
{1}{W} — Sorcery — common
Destroy target tapped creature. You gain 2 life.

## Terisiare's Devastation
{X}{2}{B}{B} — Sorcery — rare
You lose X life and create X tapped Powerstone tokens. Then all creatures get -1/-1 until end of turn for each artifact you control. (The tokens are artifacts with "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")

## Markov Baron
{2}{B} — Creature — Vampire Noble — 2/2 — uncommon
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Lifelink
Other Vampires you control get +1/+1.
Madness {2}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Torrent of Lava
{X}{R}{R} — Sorcery — rare
Torrent of Lava deals X damage to each creature without flying.
As long as Torrent of Lava is on the stack, each creature has "{T}: Prevent the next 1 damage that would be dealt to this creature by Torrent of Lava this turn."

## Bewilder
{2}{U} — Instant — common
Target creature gets -3/-0 until end of turn.
Draw a card.

## Rowan, Scholar of Sparks // Will, Scholar of Frost
{2}{R} — Legendary Planeswalker — Rowan // Legendary Planeswalker — Will — mythic
Instant and sorcery spells you cast cost {1} less to cast.
+1: Rowan deals 1 damage to each opponent. If you've drawn three or more cards this turn, she deals 3 damage to each opponent instead.
−4: You get an emblem with "Whenever you cast an instant or sorcery spell, you may pay {2}. If you do, copy that spell. You may choose new targets for the copy." // Instant and sorcery spells you cast cost {1} less to cast.
+1: Up to one target creature has base power and toughness 0/2 until your next turn.
−3: Draw two cards.
−7: Exile up to five target permanents. For each permanent exiled this way, its controller creates a 4/4 blue and red Elemental creature token.

## Bounteous Kirin
{5}{G}{G} — Legendary Creature — Kirin Spirit — 4/4 — rare
Flying
Whenever you cast a Spirit or Arcane spell, you may gain life equal to that spell's mana value.

## Rolling Stones
{1}{W} — Enchantment — rare
Wall creatures can attack as though they didn't have defender.

## Stall for Time
{2}{W} — Instant — common
Kicker {1}{U} (You may pay an additional {1}{U} as you cast this spell.)
Tap up to two target creatures. If this spell was kicked, put a stun counter on each of those creatures. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Draw a card.

## Ebondeath, Dracolich
{2}{B}{B} — Legendary Creature — Zombie Dragon — 5/2 — mythic
Flash
Flying
Ebondeath enters tapped.
You may cast this card from your graveyard if a creature not named Ebondeath, Dracolich died this turn.

## Teferi's Talent
{3}{U}{U} — Enchantment — Aura — rare
Enchant planeswalker
Enchanted planeswalker has "[−12]: You get an emblem with 'You may activate loyalty abilities of planeswalkers you control on any player's turn any time you could cast an instant.'"
Whenever you draw a card, put a loyalty counter on enchanted planeswalker.

## Leyline of Mutation
{2}{G}{G} — Enchantment — rare
If this card is in your opening hand, you may begin the game with it on the battlefield.
You may pay {W}{U}{B}{R}{G} rather than pay the mana cost for spells you cast.

## Teferi's Veil
{1}{U} — Enchantment — uncommon
Whenever a creature you control attacks, it phases out at end of combat. (While it's phased out, it's treated as though it doesn't exist. It phases in before you untap during your next untap step.)

## Izzet Staticaster
{1}{U}{R} — Creature — Human Wizard — 0/3 — uncommon
Flash (You may cast this spell any time you could cast an instant.)
Haste
{T}: This creature deals 1 damage to target creature and each other creature with the same name as that creature.

## Fungus Sliver
{3}{G} — Creature — Fungus Sliver — 2/2 — rare
All Sliver creatures have "Whenever this creature is dealt damage, put a +1/+1 counter on it." (It must survive the damage to get the counter.)

## Ultramarines Honour Guard
{3}{W} — Creature — Astartes Warrior — 2/2 — rare
Squad {2} (As an additional cost to cast this spell, you may pay {2} any number of times. When this creature enters, create that many tokens that are copies of it.)
Other creatures you control get +1/+1.

## Abjure
{U} — Instant — common
As an additional cost to cast this spell, sacrifice a blue permanent.
Counter target spell.

## Forecasting Fortune Teller
{1}{U} — Creature — Human Advisor Ally — 1/3 — common
When this creature enters, create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Statute of Denial
{2}{U}{U} — Instant — common
Counter target spell. If you control a blue creature, draw a card, then discard a card.

## Mercurial Spelldancer
{1}{U} — Creature — Phyrexian Rogue — 2/1 — rare
This creature can't be blocked.
Whenever you cast a noncreature spell, put an oil counter on this creature.
Whenever this creature deals combat damage to a player, you may remove two oil counters from it. If you do, when you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy.

## Djeru, With Eyes Open
{3}{W}{W} — Legendary Creature — Human Warrior — 4/3 — rare
Vigilance
When Djeru enters, you may search your library for a planeswalker card, reveal it, put it into your hand, then shuffle.
If a source would deal damage to a planeswalker you control, prevent 1 of that damage.

## Jadelight Ranger
{1}{G}{G} — Creature — Merfolk Scout Ranger — 2/1 — rare
When this creature enters, it explores, then it explores again. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard. Then repeat this process.)

## Coralhelm Guide
{1}{U} — Creature — Merfolk Scout Ally — 2/1 — common
{4}{U}: Target creature can't be blocked this turn.

## Rally the Monastery
{3}{W} — Instant — uncommon
This spell costs {2} less to cast if you've cast another spell this turn.
Choose one —
• Create two 1/1 white Monk creature tokens with prowess.
• Up to two target creatures you control each get +2/+2 until end of turn.
• Destroy target creature with power 4 or greater.

## Vance's Blasting Cannons // Spitfire Bastion
{3}{R} — Legendary Enchantment // Legendary Land — rare
At the beginning of your upkeep, exile the top card of your library. If it's a nonland card, you may cast that card this turn.
Whenever you cast your third spell in a turn, you may transform Vance's Blasting Cannons. // (Transforms from Vance's Blasting Cannons.)
{T}: Add {R}.
{2}{R}, {T}: Spitfire Bastion deals 3 damage to any target.

## Dire Downdraft
{3}{U} — Instant — common
This spell costs {1} less to cast if it targets an attacking or tapped creature.
Target creature's owner puts it on their choice of the top or bottom of their library.

## Cowed by Wisdom
{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block unless its controller pays {1} for each card in your hand.

## Champion of the Clachan
{3}{W} — Creature — Kithkin Knight — 4/5 — rare
Flash
As an additional cost to cast this spell, behold a Kithkin and exile it. (Exile a Kithkin you control or a Kithkin card from your hand.)
Other Kithkin you control get +1/+1.
When this creature leaves the battlefield, return the exiled card to its owner's hand.

## Portent of Calamity
{X}{U} — Sorcery — rare
Reveal the top X cards of your library. For each card type, you may exile a card of that type from among them. Put the rest into your graveyard. You may cast a spell from among the exiled cards without paying its mana cost if you exiled four or more cards this way. Then put the rest of the exiled cards into your hand.

## Vile Redeemer
{2}{G} — Creature — Eldrazi — 3/3 — rare
Devoid (This card has no color.)
Flash
When you cast this spell, you may pay {C}. If you do, create a 1/1 colorless Eldrazi Scion creature token for each nontoken creature that died under your control this turn. Those tokens have "Sacrifice this token: Add {C}."

## Thousand-Year Elixir
{3} — Artifact — rare
You may activate abilities of creatures you control as though those creatures had haste.
{1}, {T}: Untap target creature.

## Angel of Sanctions
{3}{W}{W} — Creature — Angel — 3/4 — mythic
Flying
When this creature enters, you may exile target nonland permanent an opponent controls until this creature leaves the battlefield.
Embalm {5}{W} ({5}{W}, Exile this card from your graveyard: Create a token that's a copy of it, except it's a white Zombie Angel with no mana cost. Embalm only as a sorcery.)

## Razia's Purification
{4}{R}{W} — Sorcery — rare
Each player chooses three permanents they control, then sacrifices the rest.

## Dire-Strain Rampage
{1}{R}{G} — Sorcery — rare
Destroy target artifact, enchantment, or land. If a land was destroyed this way, its controller may search their library for up to two basic land cards, put them onto the battlefield tapped, then shuffle. Otherwise, its controller may search their library for a basic land card, put it onto the battlefield tapped, then shuffle.
Flashback {3}{R}{G}

## Nivmagus Elemental
{U/R} — Creature — Elemental — 1/2 — rare
Exile an instant or sorcery spell you control: Put two +1/+1 counters on this creature. (That spell won't resolve.)

## Telling Time
{1}{U} — Instant — uncommon
Look at the top three cards of your library. Put one of those cards into your hand, one on top of your library, and one on the bottom of your library.

## Phytohydra
{2}{G}{W}{W} — Creature — Plant Hydra — 1/1 — rare
If damage would be dealt to this creature, put that many +1/+1 counters on it instead.

## Armament Corps
{2}{W}{B}{G} — Creature — Human Soldier — 4/4 — uncommon
When this creature enters, distribute two +1/+1 counters among one or two target creatures you control.

## Greed's Gambit
{3}{B} — Enchantment — mythic
When this enchantment enters, you draw three cards, gain 6 life, and create three 2/1 black Bat creature tokens with flying.
At the beginning of your end step, you discard a card, lose 2 life, and sacrifice a creature.
When this enchantment leaves the battlefield, you discard three cards, lose 6 life, and sacrifice three creatures.

## Way of the Cryomancer
{2}{U} — Legendary Enchantment — uncommon
When Way of the Cryomancer enters, empower Jace 5. (Put five loyalty counters on a Jace token you control. If you don't control one, first create a blue Jace planeswalker token with "[−1]: Surveil 1" and "[−3]: Draw a card.")
Planeswalkers you control have "[−3]: When you next cast an instant or sorcery spell this turn, copy that spell. You may choose new targets for the copy."

## Sledding Otter-Penguin
{2}{W} — Creature — Otter Bird — 2/3 — common
{3}: Put a +1/+1 counter on this creature.

## Submerge
{4}{U} — Instant — uncommon
If an opponent controls a Forest and you control an Island, you may cast this spell without paying its mana cost.
Put target creature on top of its owner's library.

## Titanic Brawl
{1}{G} — Instant — common
This spell costs {1} less to cast if it targets a creature you control with a +1/+1 counter on it.
Target creature you control fights target creature you don't control. (Each deals damage equal to its power to the other.)

## Winter, Tormented Loner
{2}{B} — Legendary Creature — Human Warlock — 0/3 — uncommon
When Winter enters, you may sacrifice a creature or planeswalker. When you do, each opponent sacrifices a creature of their choice.
Winter gets +1/+0 for each creature and planeswalker card in your graveyard.

## Soul Partition
{1}{W} — Instant — rare
Exile target nonland permanent. For as long as that card remains exiled, its owner may play it. A spell cast by an opponent this way costs {2} more to cast.

## Seasoned Warrenguard
{W} — Creature — Rabbit Warrior — 1/2 — uncommon
Whenever this creature attacks while you control a token, this creature gets +2/+0 until end of turn.

## Burden of Proof
{1}{U} — Enchantment — Aura — uncommon
Flash
Enchant creature
Enchanted creature gets +2/+2 as long as it's a Detective you control. Otherwise, it has base power and toughness 1/1 and can't block Detectives.

## Grave Betrayal
{5}{B}{B} — Enchantment — rare
Whenever a creature you don't control dies, return it to the battlefield under your control with an additional +1/+1 counter on it at the beginning of the next end step. That creature is a black Zombie in addition to its other colors and types.

## Clement, the Worrywort
{1}{G}{U} — Legendary Creature — Frog Druid — 3/3 — rare
Vigilance
Whenever Clement or another creature you control enters, return up to one target creature you control with lesser mana value to its owner's hand.
Frogs you control have "{T}: Add {G} or {U}. Spend this mana only to cast a creature spell."

## Ral Zarek, Guest Lecturer
{1}{B}{B} — Legendary Planeswalker — Ral — mythic
+1: Surveil 2.
−1: Any number of target players each discard a card.
−2: Return target creature card with mana value 3 or less from your graveyard to the battlefield.
−7: Flip five coins. Target opponent skips their next X turns, where X is the number of coins that came up heads.

## Final Showdown
{W} — Instant — mythic
Spree (Choose one or more additional costs.)
+ {1} — All creatures lose all abilities until end of turn.
+ {1} — Choose a creature you control. It gains indestructible until end of turn.
+ {3}{W}{W} — Destroy all creatures.

## Quicksmith Rebel
{3}{R} — Creature — Human Artificer — 3/2 — rare
When this creature enters, target artifact you control gains "{T}: This artifact deals 2 damage to any target" for as long as you control this creature.

## Celestial Armor
{2}{W} — Artifact — Equipment — rare
Flash (You may cast this spell any time you could cast an instant.)
When this Equipment enters, attach it to target creature you control. That creature gains hexproof and indestructible until end of turn.
Equipped creature gets +2/+0 and has flying.
Equip {3}{W} ({3}{W}: Attach to target creature you control. Equip only as a sorcery.)

## Stormscale Scion
{4}{R}{R} — Creature — Dragon — 4/4 — mythic
Flying
Other Dragons you control get +1/+1.
Storm (When you cast this spell, copy it for each spell cast before it this turn. Copies become tokens.)

## Lambholt Elder // Silverpelt Werewolf
{2}{G} — Creature — Human Werewolf // Creature — Werewolf — 1/2 — uncommon
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Whenever this creature deals combat damage to a player, draw a card.
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Pummeler for Hire
{4}{G} — Creature — Giant Mercenary — 4/4 — uncommon
Reach, vigilance
Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)
When this creature enters, you gain X life, where X is the greatest power among Giants you control.

## Great Fierce Bee
{2}{B} — Creature — Insect — 2/2 — common
Flying
Whenever one or more other creatures die, scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Rimehorn Aurochs
{4}{G} — Snow Creature — Aurochs — 3/3 — uncommon
Trample
Whenever this creature attacks, it gets +1/+0 until end of turn for each other attacking Aurochs.
{2}{S}: Target creature blocks target creature this turn if able. ({S} can be paid with one mana from a snow source.)

## Rubble Rouser
{2}{R} — Creature — Dwarf Sorcerer — 1/4 — common
When this creature enters, you may discard a card. If you do, draw a card.
{T}, Exile a card from your graveyard: Add {R}. When you do, this creature deals 1 damage to each opponent.

## Phyrexian Snowcrusher
{6} — Snow Artifact Creature — Phyrexian Juggernaut — 6/5 — uncommon
This creature attacks each combat if able.
{1}{S}: This creature gets +1/+0 until end of turn. ({S} can be paid with one mana from a snow source.)

## Shared Roots
{1}{G} — Sorcery — Lesson — uncommon
Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.

## Gumdrop Poisoner // Tempt with Treats
{2}{B} // {B} — Creature — Human Warlock // Instant — Adventure — 3/2 — rare
Lifelink
When this creature enters, up to one target creature gets -X/-X until end of turn, where X is the amount of life you gained this turn. // Create a Food token. (Then exile this card. You may cast the creature later from exile.)

## Firebolt
{R} — Sorcery — uncommon
Firebolt deals 2 damage to any target.
Flashback {4}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Basking Capybara
{1}{G} — Creature — Capybara — 1/3 — common
Descend 4 — This creature gets +3/+0 as long as there are four or more permanent cards in your graveyard.

## Smellerbee, Rebel Fighter
{3}{R} — Legendary Creature — Human Rebel Ally — 3/3 — rare
First strike
Other creatures you control have haste.
Whenever Smellerbee attacks, you may discard your hand. If you do, draw cards equal to the number of attacking creatures.

## Ravenous Trap
{2}{B}{B} — Instant — Trap — rare
If an opponent had three or more cards put into their graveyard from anywhere this turn, you may pay {0} rather than pay this spell's mana cost.
Exile target player's graveyard.

## Elvish Handservant
{G} — Creature — Elf Warrior — 1/1 — common
Whenever a player casts a Giant spell, you may put a +1/+1 counter on this creature.

## Inquisitor Eisenhorn
{2}{U}{B} — Legendary Creature — Human Inquisitor — 2/3 — rare
You may reveal the first card you draw each turn as you draw it. Whenever you reveal an instant or sorcery card this way, create Cherubael, a legendary 4/4 black Demon creature token with flying.
Whenever Inquisitor Eisenhorn deals combat damage to a player, investigate that many times. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Vampiric Rites
{B} — Enchantment — uncommon
{1}{B}, Sacrifice a creature: You gain 1 life and draw a card.

## Troll-Horn Cameo
{3} — Artifact — uncommon
{T}: Add {R} or {G}.

## Mortuary
{3}{B} — Enchantment — rare
Whenever a creature is put into your graveyard from the battlefield, put that card on top of your library.

## Spiteflame Witch
{1}{B/R} — Creature — Elemental Shaman — 2/1 — uncommon
{B}{R}: Each player loses 1 life.

## Multiversal Incursion
{5}{U}{U} — Sorcery — mythic
For each nontoken creature you control, create a token that's a copy of that creature, except it isn't legendary.

## Goblin Balloon Brigade
{R} — Creature — Goblin Warrior — 1/1 — common
{R}: This creature gains flying until end of turn.

## Abyssal Nocturnus
{1}{B}{B} — Creature — Horror — 2/2 — rare
Whenever an opponent discards a card, this creature gets +2/+2 and gains fear until end of turn. (It can't be blocked except by artifact creatures and/or black creatures.)

## Leveler
{5} — Artifact Creature — Juggernaut — 10/10 — rare
When this creature enters, exile all cards from your library.

## Meteoric Mace
{4}{R}{R} — Artifact — Equipment — uncommon
Equipped creature gets +4/+0 and has trample.
Equip {4}
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)

## Earth Village Ruffians
{2}{B/G} — Creature — Human Soldier Rogue — 3/1 — common
When this creature dies, earthbend 2. (Target land you control becomes a 0/0 creature with haste that's still a land. Put two +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

## Expedition Healer
{1}{W} — Creature — Kor Cleric — 2/2 — common
Vigilance
This creature has lifelink as long as you control another Cleric.

## Locust Swarm
{3}{G} — Creature — Insect — 1/1 — uncommon
Flying
{G}: Regenerate this creature.
{G}: Untap this creature. Activate only once each turn.

## Wave-Wing Elemental
{5}{U} — Creature — Elemental — 3/4 — common
Flying
Landfall — Whenever a land you control enters, this creature gets +2/+2 until end of turn.

## Somberwald Beastmaster
{6}{G} — Creature — Human Ranger — 1/1 — rare
When this creature enters, create a 2/2 green Wolf creature token, a 3/3 green Beast creature token, and a 4/4 green Beast creature token.
Creature tokens you control have deathtouch. (Any amount of damage they deal to a creature is enough to destroy it.)

## Dual Nature
{4}{G}{G} — Enchantment — rare
Whenever a nontoken creature enters, its controller creates a token that's a copy of that creature.
Whenever a nontoken creature leaves the battlefield, exile all tokens with the same name as that creature.
When this enchantment leaves the battlefield, exile all tokens created with this enchantment.

## Silumgar Scavenger
{4}{B} — Creature — Zombie Bird — 2/3 — common
Flying
Exploit (When this creature enters, you may sacrifice a creature.)
Whenever another creature you control dies, put a +1/+1 counter on this creature. It gains haste until end of turn if it exploited that creature.

## Grazing Gladehart
{2}{G} — Creature — Antelope — 2/2 — common
Landfall — Whenever a land you control enters, you may gain 2 life.

## Scream Puff
{4}{B} — Creature — Horror — 4/5 — common
Deathtouch
Whenever this creature deals combat damage to a player, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Druidic Satchel
{3} — Artifact — rare
{2}, {T}: Reveal the top card of your library. If it's a creature card, create a 1/1 green Saproling creature token. If it's a land card, put that card onto the battlefield under your control. If it's a noncreature, nonland card, you gain 2 life.

## Biolume Egg // Biolume Serpent
{2}{U} — Creature — Serpent Egg // Creature — Serpent — 0/4 — uncommon
Defender
When this creature enters, scry 2.
When you sacrifice this creature, return it to the battlefield transformed under its owner's control at the beginning of the next end step. // Sacrifice two Islands: This creature can't be blocked this turn.

## Ashmouth Hound
{1}{R} — Creature — Elemental Dog — 2/1 — common
Whenever this creature blocks or becomes blocked by a creature, this creature deals 1 damage to that creature.

## Reach for the Sky
{3}{G} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature gets +3/+2 and has reach.
When this Aura is put into a graveyard from the battlefield, draw a card.

## Nazgûl
{2}{B} — Creature — Wraith Knight — 1/2 — uncommon
Deathtouch
When this creature enters, the Ring tempts you.
Whenever the Ring tempts you, put a +1/+1 counter on each Wraith you control.
A deck can have up to nine cards named Nazgûl.

## Wrecking Ball Arm
{2} — Legendary Artifact — Equipment — rare
Equipped creature has base power and toughness 7/7 and can't be blocked by creatures with power 2 or less.
Equip legendary creature {3}
Equip {7}

## Amulet of Safekeeping
{2} — Artifact — rare
Whenever you become the target of a spell or ability an opponent controls, counter that spell or ability unless its controller pays {1}.
Creature tokens get -1/-0.

## Forbidden Ritual
{2}{B}{B} — Sorcery — rare
Sacrifice a nontoken permanent. If you do, target opponent loses 2 life unless that player sacrifices a permanent of their choice or discards a card. You may repeat this process any number of times.

## Darksteel Axe
{1} — Artifact — Equipment — common
Indestructible (Effects that say "destroy" don't destroy this Equipment.)
Equipped creature gets +2/+0.
Equip {2}

## Invoke Calamity
{1}{R}{R}{R}{R} — Instant — rare
You may cast up to two instant and/or sorcery spells with total mana value 6 or less from your graveyard and/or hand without paying their mana costs. If those spells would be put into your graveyard, exile them instead. Exile Invoke Calamity.

## Glarecaster
{4}{W}{W} — Creature — Bird Cleric — 3/3 — rare
Flying
{5}{W}: The next time damage would be dealt to this creature and/or you this turn, that damage is dealt to any target instead.

## Lumaret's Favor
{1}{G} — Instant — uncommon
Infusion — When you cast this spell, copy it if you gained life this turn. You may choose new targets for the copy.
Target creature gets +2/+4 until end of turn.

## Thada Adel, Acquisitor
{1}{U}{U} — Legendary Creature — Merfolk Rogue — 2/2 — rare
Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
Whenever Thada Adel deals combat damage to a player, search that player's library for an artifact card and exile it. Then that player shuffles. Until end of turn, you may play that card.

## Gravespawn Sovereign
{4}{B}{B} — Creature — Zombie — 3/3 — rare
Tap five untapped Zombies you control: Put target creature card from a graveyard onto the battlefield under your control.

## Telim'Tor's Darts
{2} — Artifact — uncommon
{2}, {T}: This artifact deals 1 damage to target player or planeswalker.

## Emerald Dragonfly
{1}{G} — Creature — Insect — 1/1 — common
Flying
{G}{G}: This creature gains first strike until end of turn.

## Wild Pack Squad
{2}{W} — Creature — Human Mercenary — 2/3 — common
At the beginning of combat on your turn, up to one target creature gains first strike and vigilance until end of turn.

## Relic Barrier
{2} — Artifact — uncommon
{T}: Tap target artifact.

## Extract a Confession
{1}{B} — Sorcery — common
As an additional cost to cast this spell, you may collect evidence 6. (Exile cards with total mana value 6 or greater from your graveyard.)
Each opponent sacrifices a creature of their choice. If evidence was collected, instead each opponent sacrifices a creature with the greatest power among creatures they control.

## Darigaaz's Attendant
{5} — Artifact Creature — Golem — 3/3 — uncommon
{1}, Sacrifice this creature: Add {B}{R}{G}.

## Reclusive Artificer
{2}{U}{R} — Creature — Human Artificer — 2/3 — uncommon
Haste (This creature can attack and {T} as soon as it comes under your control.)
When this creature enters, you may have it deal damage to target creature equal to the number of artifacts you control.

## Lotusguard Disciple
{2}{W} — Creature — Bird Cleric — 2/2 — common
Flying
When this creature enters, target creature or Vehicle gains lifelink and indestructible until end of turn.

## Cosmos Charger
{3}{U} — Creature — Horse Spirit — 3/3 — rare
Flash
Flying
Foretelling cards from your hand costs {1} less and can be done on any player's turn.
Foretell {2}{U} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Angel of Deliverance
{6}{W}{W} — Creature — Angel — 6/6 — rare
Flying
Delirium — Whenever this creature deals damage, if there are four or more card types among cards in your graveyard, exile target creature an opponent controls.

## Riku of Many Paths
{G}{U}{R} — Legendary Creature — Human Wizard — 3/3 — rare
Whenever you cast a modal spell, choose up to X, where X is the number of times you chose a mode for that spell —
• Exile the top card of your library. Until the end of your next turn, you may play it.
• Put a +1/+1 counter on Riku. It gains trample until end of turn.
• Create a 1/1 blue Bird creature token with flying.

## Dora Milaje Elite
{1}{W} — Creature — Human Warrior — 2/2 — rare
First strike
When this creature enters, if an opponent controls more lands than you, create a tapped Vibranium token. (It's an artifact with indestructible and "{T}: Add {C}. This mana can't be spent to cast a nonartifact spell.")
Sacrifice this creature: Legendary permanents you control gain indestructible until end of turn.

## Dauthi Trapper
{2}{B} — Creature — Dauthi Minion — 1/1 — uncommon
{T}: Target creature gains shadow until end of turn. (It can block or be blocked by only creatures with shadow.)

## Torture
{B} — Enchantment — Aura — common
Enchant creature
{1}{B}: Put a -1/-1 counter on enchanted creature.

## Spark Trooper
{1}{R}{R}{W} — Creature — Elemental Soldier — 6/1 — rare
Trample, lifelink, haste
At the beginning of the end step, sacrifice this creature.

## Authority of the Consuls
{W} — Enchantment — rare
Creatures your opponents control enter tapped.
Whenever a creature an opponent controls enters, you gain 1 life.

## Echoing Calm
{1}{W} — Instant — common
Destroy target enchantment and all other enchantments with the same name as that enchantment.

## It That Heralds the End
{1}{C} — Creature — Eldrazi Drone — 2/2 — uncommon
Colorless spells you cast with mana value 7 or greater cost {1} less to cast.
Other colorless creatures you control get +1/+1.

## Pyxis of Pandemonium
{1} — Artifact — rare
{T}: Each player exiles the top card of their library face down.
{7}, {T}, Sacrifice this artifact: Each player turns face up all cards they own exiled with this artifact, then puts all permanent cards among them onto the battlefield.

## Thousand-Year Storm
{4}{U}{R} — Enchantment — rare
Whenever you cast an instant or sorcery spell, copy it for each other instant and sorcery spell you've cast before it this turn. You may choose new targets for the copies.

## The Eagles Are Coming!
{1}{W} — Instant — rare
Kicker {2}{W}{W} (You may pay an additional {2}{W}{W} as you cast this spell.)
Choose target creature you own. If this spell was kicked, instead choose any number of target creatures you own. Return each chosen creature to your hand. At the beginning of the next upkeep, create a 4/4 white Bird Soldier creature token with flying for each creature returned to your hand this way.

## Slagdrill Scrapper
{R} — Artifact Creature — Robot Scout — 1/2 — common
{2}, {T}, Sacrifice another artifact or land: Draw a card.

## Clockwork Vorrac
{5} — Artifact Creature — Boar Beast — 0/0 — uncommon
Trample
This creature enters with four +1/+1 counters on it.
Whenever this creature attacks or blocks, remove a +1/+1 counter from it at end of combat.
{T}: Put a +1/+1 counter on this creature.

## Master Apothecary
{W}{W}{W} — Creature — Human Cleric — 2/2 — rare
Tap an untapped Cleric you control: Prevent the next 2 damage that would be dealt to any target this turn.

## Valiant Changeling
{5}{W}{W} — Creature — Shapeshifter — 3/3 — uncommon
This spell costs {1} less to cast for each creature type among creatures you control. This effect can't reduce the amount of mana this spell costs by more than {5}.
Changeling (This card is every creature type.)
Double strike

## Obstinate Gargoyle
{1}{W}{B} — Artifact Creature — Gargoyle — 2/2 — common
This creature has flying as long as it's modified. (Equipment, Auras you control, and counters are modifications.)
Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Subcommander T'Pol
{2}{U} — Legendary Creature — Vulcan Scientist — 3/1 — rare
Flash
When Subcommander T'Pol enters, choose one —
• Counter target activated or triggered ability.
• Tap up to one target artifact or creature. Put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Olivia, Mobilized for War
{1}{B}{R} — Legendary Creature — Vampire Knight — 3/3 — mythic
Flying
Whenever another creature you control enters, you may discard a card. If you do, put a +1/+1 counter on that creature, it gains haste until end of turn, and it becomes a Vampire in addition to its other types.

## Saproling Migration
{1}{G} — Sorcery — common
Kicker {4} (You may pay an additional {4} as you cast this spell.)
Create two 1/1 green Saproling creature tokens. If this spell was kicked, create four of those tokens instead.

## Pit Raptor
{2}{B}{B} — Creature — Bird Mercenary — 4/3 — uncommon
Flying, first strike
At the beginning of your upkeep, sacrifice this creature unless you pay {2}{B}{B}.

## Panicked Bystander // Cackling Culprit
{1}{W} — Creature — Human Peasant // Creature — Human Rogue — 2/2 — uncommon
Whenever this creature or another creature you control dies, you gain 1 life.
At the beginning of your end step, if you gained 3 or more life this turn, transform this creature. // Whenever this creature or another creature you control dies, you gain 1 life.
{1}{B}: This creature gains deathtouch until end of turn.

## Igneous Cur
{1}{R} — Creature — Elemental Dog — 1/2 — common
{1}{R}: This creature gets +2/+0 until end of turn.

## Rain of Tears
{1}{B}{B} — Sorcery — uncommon
Destroy target land.

## Lord of the Pit
{4}{B}{B}{B} — Creature — Demon — 7/7 — rare
Flying, trample
At the beginning of your upkeep, sacrifice a creature other than this creature. If you can't, this creature deals 7 damage to you.

## Goblin Tunneler
{1}{R} — Creature — Goblin Rogue — 1/1 — common
{T}: Target creature with power 2 or less can't be blocked this turn.

## Benthic Biomancer
{U} — Creature — Merfolk Wizard Mutant — 1/1 — rare
{1}{U}: Adapt 1. (If this creature has no +1/+1 counters on it, put a +1/+1 counter on it.)
Whenever one or more +1/+1 counters are put on this creature, draw a card, then discard a card.

## Goldmeadow Dodger
{W} — Creature — Kithkin Rogue — 1/1 — common
This creature can't be blocked by creatures with power 4 or greater.

## The Mighty Thor, Jane Foster
{1}{W}{U} — Legendary Creature — Human God Hero — 3/3 — rare
Flying
Whenever The Mighty Thor attacks, exile up to one target nontoken artifact or creature, then return that card to the battlefield tapped under its owner's control.
Whenever an Equipment you control enters, draw a card.

## Stand or Fall
{3}{R} — Enchantment — rare
At the beginning of combat on your turn, for each defending player, separate all creatures that player controls into two piles and that player chooses one. Only creatures in the chosen piles can block this turn.

## Trench Behemoth
{5}{U}{U} — Creature — Kraken — 7/7 — rare
Return a land you control to its owner's hand: Untap this creature. It gains hexproof until end of turn.
Landfall — Whenever a land you control enters, target creature an opponent controls attacks during its controller's next combat phase if able.

## Warmonger's Chariot
{2} — Artifact — Equipment — uncommon
Equipped creature gets +2/+2.
As long as equipped creature has defender, it can attack as though it didn't have defender.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Depths of Desire
{2}{U} — Instant — common
Return target creature to its owner's hand. Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Destined // Lead
{1}{B} // {3}{G} — Instant // Sorcery — uncommon
Target creature gets +1/+0 and gains indestructible until end of turn. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
All creatures able to block target creature this turn do so.

## Gloomwidow
{2}{G} — Creature — Spider — 3/3 — uncommon
Reach
This creature can block only creatures with flying.

## Awe Strike
{W} — Instant — common
The next time target creature would deal damage this turn, prevent that damage. You gain life equal to the damage prevented this way.

## Grievous Wound
{3}{B}{B} — Enchantment — Aura — rare
Enchant player
Enchanted player can't gain life.
Whenever enchanted player is dealt damage, they lose half their life, rounded up.

## Hurly-Burly
{1}{R} — Sorcery — common
Choose one —
• Hurly-Burly deals 1 damage to each creature without flying.
• Hurly-Burly deals 1 damage to each creature with flying.

## Hoof Skulkin
{3} — Artifact Creature — Scarecrow — 2/2 — common
{3}: Target green creature gets +1/+1 until end of turn.

## The First Sliver
{W}{U}{B}{R}{G} — Legendary Creature — Sliver — 7/7 — mythic
Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)
Sliver spells you cast have cascade.

## Revoke Demise
{4}{B} — Sorcery — common
This spell costs {2} less to cast if it targets a creature card with mana value 3 or less.
Return target creature card from your graveyard to the battlefield. You gain 2 life.

## Gaea's Blessing
{1}{G} — Sorcery — uncommon
Target player shuffles up to three target cards from their graveyard into their library.
Draw a card.
When this card is put into your graveyard from your library, shuffle your graveyard into your library.

## Kess, Dissident Mage
{1}{U}{B}{R} — Legendary Creature — Human Wizard — 3/4 — mythic
Flying
Once during each of your turns, you may cast an instant or sorcery spell from your graveyard. If a spell cast this way would be put into your graveyard, exile it instead.

## Minimus Containment
{2}{W} — Enchantment — Aura — common
Enchant nonland permanent
Enchanted permanent is a Treasure artifact with "{T}, Sacrifice this artifact: Add one mana of any color," and it loses all other abilities. (If it was a creature, it's no longer a creature.)

## Archaic's Agony
{4}{R} — Sorcery — uncommon
Converge — Archaic's Agony deals X damage to target creature, where X is the number of colors of mana spent to cast this spell. Exile cards from the top of your library equal to the excess damage dealt to that creature this way. You may play those cards until the end of your next turn.

## Cryogenic Stasis
{1}{U} — Instant — common
Tap target creature and put a stun counter on it. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Draw a card.

## Brazen Buccaneers
{3}{R} — Creature — Human Pirate — 2/2 — common
Haste
When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Gibbering Fiend
{1}{R} — Creature — Devil — 2/1 — uncommon
When this creature enters, it deals 1 damage to each opponent.
Delirium — At the beginning of each opponent's upkeep, if there are four or more card types among cards in your graveyard, this creature deals 1 damage to that player.

## Caesar, Legion's Emperor
{1}{R}{W}{B} — Legendary Creature — Human Soldier — 4/4 — mythic
Whenever you attack, you may sacrifice another creature. When you do, choose two —
• Create two 1/1 red and white Soldier creature tokens with haste that are tapped and attacking.
• You draw a card and you lose 1 life.
• Caesar deals damage equal to the number of creature tokens you control to target opponent.

## Galadhrim Bow
{2}{G} — Artifact — Equipment — common
Flash
When this Equipment enters, attach it to target creature you control. Untap that creature.
Equipped creature gets +1/+2 and has reach.
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Rolling Earthquake
{X}{R} — Sorcery — rare
Rolling Earthquake deals X damage to each creature without horsemanship and each player.

## Huskburster Swarm
{7}{B} — Creature — Elemental Insect — 6/6 — uncommon
This spell costs {1} less to cast for each creature card you own in exile and in your graveyard.
Menace, deathtouch

## Ravnica at War
{3}{W} — Sorcery — rare
Exile all multicolored permanents.

## Trickbind
{1}{U} — Instant — rare
Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
Counter target activated or triggered ability. If a permanent's ability is countered this way, activated abilities of that permanent can't be activated this turn. (Mana abilities can't be targeted.)

## Champions of the Perfect
{3}{G} — Creature — Elf Warrior — 6/6 — rare
As an additional cost to cast this spell, behold an Elf and exile it. (Exile an Elf you control or an Elf card from your hand.)
Whenever you cast a creature spell, draw a card.
When this creature leaves the battlefield, return the exiled card to its owner's hand.

## Giltspire Avenger
{G}{W}{U} — Creature — Human Soldier — 2/2 — rare
Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
{T}: Destroy target creature that dealt damage to you this turn.

## Slimebind
{1}{U} — Enchantment — Aura — common
Flash (You may cast this spell any time you could cast an instant.)
Enchant creature
Enchanted creature gets -4/-0.

## Invasion Reinforcements
{1}{W} — Creature — Human Warrior Ally — 1/1 — uncommon
Flash
When this creature enters, create a 1/1 white Ally creature token.

## Perimeter Captain
{W} — Creature — Human Soldier — 0/4 — uncommon
Defender
Whenever a creature you control with defender blocks, you may gain 2 life.

## Squash
{4}{R} — Instant — common
This spell costs {3} less to cast if you control a Giant.
Squash deals 6 damage to target creature or planeswalker.

## Zombie Mob
{2}{B}{B} — Creature — Zombie — 2/0 — uncommon
This creature enters with a +1/+1 counter on it for each creature card in your graveyard.
When this creature enters, exile all creature cards from your graveyard.

## Dismember
{1}{B/P}{B/P} — Instant — uncommon
({B/P} can be paid with either {B} or 2 life.)
Target creature gets -5/-5 until end of turn.

## Norritt
{3}{B} — Creature — Imp — 1/1 — common
{T}: Untap target blue creature.
{T}: Choose target non-Wall creature the active player has controlled continuously since the beginning of the turn. That creature attacks this turn if able. Destroy it at the beginning of the next end step if it didn't attack this turn. Activate only before attackers are declared.

## Rime Tender
{1}{G} — Snow Creature — Human Druid — 2/2 — common
{T}: Untap another target snow permanent.

## Twilight Prophet
{2}{B}{B} — Creature — Vampire Cleric — 2/4 — mythic
Flying
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
At the beginning of your upkeep, if you have the city's blessing, reveal the top card of your library and put it into your hand. Each opponent loses X life and you gain X life, where X is that card's mana value.

## Flowstone Armor
{3} — Artifact — uncommon
You may choose not to untap this artifact during your untap step.
{3}, {T}: Target creature gets +1/-1 for as long as this artifact remains tapped.

## Rejuvenate
{3}{G} — Sorcery — common
You gain 6 life.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Inflame
{R} — Instant — common
Inflame deals 2 damage to each creature dealt damage this turn.

## Rethink
{2}{U} — Instant — common
Counter target spell unless its controller pays {X}, where X is its mana value.

## Hexplate Wallbreaker
{3}{R}{R} — Artifact — Equipment — rare
For Mirrodin! (When this Equipment enters, create a 2/2 red Rebel creature token, then attach this to it.)
Equipped creature gets +2/+2.
Whenever equipped creature attacks, if it's the first combat phase of the turn, untap each attacking creature. After this phase, there is an additional combat phase.
Equip {3}{R}

## Countermand
{2}{U}{U} — Instant — common
Counter target spell. Its controller mills four cards.

## Questing Cosplayer
{1}{G} — Creature — Human Bard — 1/1 — rare
When Questing Cosplayer enters the battlefield, create a Questing Role token and attach it to target creature. (If you control another Role on it, put that one into the graveyard. Enchanted creature has all the abilities of Questing Beast.)

## The Best of Both Worlds
{4}{W}{U} — Enchantment — Saga — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Assimilate target nonartifact creature an opponent controls. (Gain control of it and put a +1/+1 counter on it. It's a Borg artifact creature and loses all other creature types.)
II — Artifact creatures you control get +2/+2 until end of turn.
III — Exile the Borg assimilated with this Saga, then return it to the battlefield under its owner's control.

## Lita, Mechanical Engineer
{2}{W} — Legendary Artifact Creature — Artificer — 3/3 — mythic
Vigilance
At the beginning of your end step, untap each other artifact creature you control.
{3}{W}, {T}: Create a 5/5 colorless Vehicle artifact token named Zeppelin with flying and crew 3. (It has "Tap any number of creatures you control with total power 3 or more: This token becomes an artifact creature until end of turn.")

## Portal to Phyrexia
{9} — Artifact — mythic
When this artifact enters, each opponent sacrifices three creatures of their choice.
At the beginning of your upkeep, put target creature card from a graveyard onto the battlefield under your control. It's a Phyrexian in addition to its other types.

## Phylactery Lich
{B}{B}{B} — Creature — Zombie — 5/5 — rare
Indestructible
As this creature enters, put a phylactery counter on an artifact you control.
When you control no permanents with phylactery counters on them, sacrifice this creature.

## Sauroform Hybrid
{1}{G} — Creature — Human Lizard Warrior — 2/2 — common
{4}{G}{G}: Adapt 4. (If this creature has no +1/+1 counters on it, put four +1/+1 counters on it.)

## Ascendant Packleader
{G} — Creature — Wolf — 2/1 — rare
This creature enters with a +1/+1 counter on it if you control a permanent with mana value 4 or greater.
Whenever you cast a spell with mana value 4 or greater, put a +1/+1 counter on this creature.

## Malcator's Watcher
{1}{U} — Artifact Creature — Phyrexian Drone — 1/1 — common
Flying, vigilance
When this creature dies, draw a card.

## Copper Carapace
{1} — Artifact — Equipment — common
Equipped creature gets +2/+2 and can't block.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Contortionist Troupe
{X}{G} — Creature — Human — 0/0 — uncommon
This creature enters with X +1/+1 counters on it.
Coven — At the beginning of your end step, if you control three or more creatures with different powers, put a +1/+1 counter on target creature you control.

## Full Steam Ahead
{3}{G}{G} — Sorcery — uncommon
Until end of turn, each creature you control gets +2/+2 and gains trample and "This creature can't be blocked by more than one creature."

## Maximize Altitude
{U} — Sorcery — common
Target creature gets +1/+1 and gains flying until end of turn.
Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

## Protect the Negotiators
{1}{U} — Instant — uncommon
Kicker {W} (You may pay an additional {W} as you cast this spell.)
If this spell was kicked, create a 1/1 white Soldier creature token.
Counter target spell unless its controller pays {1} for each creature you control.

## Time Spiral
{4}{U}{U} — Sorcery — rare
Exile Time Spiral. Each player shuffles their hand and graveyard into their library, then draws seven cards. You untap up to six lands.

## Shang-Chi, Martial Mentor
{3}{G}{G} — Legendary Creature — Human Warrior Hero — 4/4 — rare
If one or more +1/+1 counters would be put on a creature you control, twice that many +1/+1 counters are put on that creature instead.
Power-up — {5}{G}{G}: Put three +1/+1 counters on Shang-Chi. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

## Aang, A Lot to Learn
{2}{G/W} — Legendary Creature — Human Avatar Ally — 3/2 — uncommon
Aang has vigilance as long as there's a Lesson card in your graveyard.
Whenever another creature you control dies, put a +1/+1 counter on Aang.

## New Frontiers
{X}{G} — Sorcery — rare
Each player may search their library for up to X basic land cards and put them onto the battlefield tapped. Then each player who searched their library this way shuffles.

## Jhoira, Weatherlight Corsair
{4}{B}{B} — Legendary Creature — Human Pirate — 4/5 — rare
Whenever Jhoira enters or attacks, target opponent reveals cards from the top of their library until they reveal a historic permanent card. You put that card onto the battlefield under your control and lose life equal to that permanent's mana value. That player puts the rest of the revealed cards on the bottom of their library in a random order. (Artifacts, legendaries, and Sagas are historic.)

## Banishing Light
{2}{W} — Enchantment — uncommon
When this enchantment enters, exile target nonland permanent an opponent controls until this enchantment leaves the battlefield.

## Sunscourge Champion
{2}{W} — Creature — Human Wizard — 2/3 — uncommon
When this creature enters, you gain life equal to its power.
Eternalize—{2}{W}{W}, Discard a card. ({2}{W}{W}, Discard a card, Exile this card from your graveyard: Create a token that's a copy of it, except it's a 4/4 black Zombie Human Wizard with no mana cost. Eternalize only as a sorcery.)

## Astonishing Spider-Man
{2}{U/R}{U/R} — Legendary Creature — Spider Human Hero — 4/4 — rare
Reach
Whenever Astonishing Spider-Man attacks, you may discard your hand. If you do, draw a card for each card you've discarded this turn.

## Treetop Defense
{1}{G} — Instant — rare
Cast this spell only during the declare attackers step and only if you've been attacked this step.
Creatures you control gain reach until end of turn. (They can block creatures with flying.)

## Gustcloak Runner
{W} — Creature — Human Soldier — 1/1 — common
Whenever this creature becomes blocked, you may untap it and remove it from combat.

## Boommobile
{2}{R}{R} — Artifact — Vehicle — 5/5 — rare
When this Vehicle enters, add four mana of any one color. Spend this mana only to activate abilities.
Exhaust — {X}{2}{R}: This Vehicle deals X damage to any target. Put a +1/+1 counter on this Vehicle. (Activate each exhaust ability only once.)
Crew 2

## Rat King, Pale Piper
{3}{B} — Legendary Creature — Rat Avatar — 3/3 — rare
Menace
Whenever Rat King or another nontoken creature you control leaves the battlefield, create a 1/1 black Rat creature token.
{2}, Sacrifice a token: Draw a card.

## Experimental Armor
{2}{R} — Artifact — Equipment — uncommon
Equipped creature gets +1/+1 and has flying and haste. (It can't be blocked except by creatures with flying or reach. It can attack and {T} as soon as it comes under your control.)
Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)

## Facet Reader
{1}{U} — Creature — Human Wizard — 1/2 — common
{1}, {T}: Draw a card, then discard a card.

## Tetzin, Gnome Champion // The Golden-Gear Colossus
{U}{R}{W} — Legendary Artifact Creature — Gnome // Legendary Artifact Creature — Gnome — 2/2 — rare
Whenever Tetzin or another double-faced artifact you control enters, mill three cards. You may put an artifact card from among them into your hand.
Craft with six artifacts {4} ({4}, Exile this artifact, Exile the six from among other permanents you control and/or cards from your graveyard: Return this card transformed under its owner's control. Craft only as a sorcery.) // Vigilance, trample
Whenever The Golden-Gear Colossus enters or attacks, transform up to one other target double-faced artifact you control. Create two 1/1 colorless Gnome artifact creature tokens.

## Colossal Collision
{3}{G} — Sorcery — common
Put a +1/+1 counter on target creature you control. Then that creature deals damage equal to its power to target creature an opponent controls.
Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Ephara's Enlightenment
{1}{W}{U} — Enchantment — Aura — uncommon
Enchant creature
When this Aura enters, put a +1/+1 counter on enchanted creature.
Enchanted creature has flying.
Whenever a creature you control enters, you may return this Aura to its owner's hand.

## Thought Vessel
{2} — Artifact — uncommon
You have no maximum hand size.
{T}: Add {C}.

## Murasa Pyromancer
{4}{R}{R} — Creature — Human Shaman Ally — 3/2 — uncommon
Whenever this creature or another Ally you control enters, you may have this creature deal damage to target creature equal to the number of Allies you control.

## Rally of Wings
{1}{W} — Instant — uncommon
Untap all creatures you control. Creatures you control with flying get +2/+2 until end of turn.

## Nightshade Peddler
{1}{G} — Creature — Human Druid — 1/1 — common
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as this creature is paired with another creature, both creatures have deathtouch.

## Rise of the Dark Realms
{7}{B}{B} — Sorcery — mythic
Put all creature cards from all graveyards onto the battlefield under your control.

## Desperate Lunge
{1}{W} — Instant — common
Target creature gets +2/+2 and gains flying until end of turn. You gain 2 life.

## Xindi Surveyors
{2}{G} — Creature — Xindi Scientist — 3/2 — common
Landfall — Whenever a land you control enters, put a +1/+1 counter on this creature.

## Battle Cry
{2}{W} — Instant — uncommon
Untap all white creatures you control.
Whenever a creature blocks this turn, it gets +0/+1 until end of turn.

## Gold Rush
{1}{G} — Instant — uncommon
Create a Treasure token. Until end of turn, up to one target creature gets +2/+2 for each Treasure you control.

## Burrowing Razormaw
{2}{G} — Creature — Beast — 4/2 — common
When this creature dies, mill four cards. (Put the top four cards of your library into your graveyard.)

## Inside Source
{2}{W} — Creature — Human Citizen — 1/1 — common
When this creature enters, create a 2/2 white and blue Detective creature token.
{3}, {T}: Target Detective you control gets +2/+0 and gains vigilance until end of turn. Activate only as a sorcery.

## Torbran, Thane of Red Fell
{1}{R}{R}{R} — Legendary Creature — Dwarf Noble — 2/4 — rare
If a red source you control would deal damage to an opponent or a permanent an opponent controls, it deals that much damage plus 2 instead.

## The Celestus
{3} — Legendary Artifact — rare
If it's neither day nor night, it becomes day as The Celestus enters.
{T}: Add one mana of any color.
{3}, {T}: If it's night, it becomes day. Otherwise, it becomes night. Activate only as a sorcery.
Whenever day becomes night or night becomes day, you gain 1 life. You may draw a card. If you do, discard a card.

## Serum Sovereign
{4}{U} — Creature — Phyrexian Sphinx — 4/4 — rare
Flying
Whenever you cast a noncreature spell, put an oil counter on this creature.
{U}, Remove an oil counter from this creature: Draw a card, then scry 2.

## Kinsbaile Borderguard
{1}{W}{W} — Creature — Kithkin Soldier — 1/1 — rare
This creature enters with a +1/+1 counter on it for each other Kithkin you control.
When this creature dies, create a 1/1 white Kithkin Soldier creature token for each counter on it.

## Tayam, Luminous Enigma
{1}{W}{B}{G} — Legendary Creature — Nightmare Beast — 3/3 — mythic
Each other creature you control enters with an additional vigilance counter on it.
{3}, Remove three counters from among creatures you control: Mill three cards, then return a permanent card with mana value 3 or less from your graveyard to the battlefield.

## Hazduhr the Abbot
{3}{W}{W} — Legendary Creature — Human Cleric — 2/5 — rare
{X}, {T}: The next X damage that would be dealt this turn to target white creature you control is dealt to Hazduhr instead.

## Flashfreeze
{1}{U} — Instant — uncommon
Counter target red or green spell.

## Heroes' Reunion
{G}{W} — Instant — uncommon
Target player gains 7 life.

## Vengeance Mission
{2}{B} — Enchantment — uncommon
Whenever a creature dies, put a quest counter on this enchantment. Target opponent loses 1 life. That player loses 2 life instead if there are seven or more quest counters on this enchantment.

## Baru, Fist of Krosa
{3}{G}{G} — Legendary Creature — Human Druid — 4/4 — rare
Whenever a Forest enters, green creatures you control get +1/+1 and gain trample until end of turn.
Grandeur — Discard another card named Baru, Fist of Krosa: Create an X/X green Wurm creature token, where X is the number of lands you control.

## Beifong's Bounty Hunters
{2}{B}{G} — Creature — Human Mercenary — 4/4 — rare
Whenever a nonland creature you control dies, earthbend X, where X is that creature's power. (Target land you control becomes a 0/0 creature with haste that's still a land. Put X +1/+1 counters on it. When it dies or is exiled, return it to the battlefield tapped.)

## Cabal Archon
{2}{B} — Creature — Human Cleric — 2/2 — uncommon
{B}, Sacrifice a Cleric: Target player loses 2 life and you gain 2 life.

## Dutiful Attendant
{2}{B} — Creature — Human Warrior — 1/2 — common
When this creature dies, return another target creature card from your graveyard to your hand.

## Mischievous Catgeist // Catlike Curiosity
{1}{U} — Creature — Cat Spirit // Enchantment — Aura — 1/1 — uncommon
Whenever this creature deals combat damage to a player, draw a card.
Disturb {2}{U} (You may cast this card from your graveyard transformed for its disturb cost.) // Enchant creature
Enchanted creature has "Whenever this creature deals combat damage to a player, draw a card."
If Catlike Curiosity would be put into a graveyard from anywhere, exile it instead.

## Find the Path
{2}{G} — Enchantment — Aura — common
Enchant land
When this Aura enters, venture into the dungeon. (Enter the first room or advance to the next room.)
Enchanted land has "{T}: Add {G}{G}."

## Replicator
{2} — Artifact — rare
When this artifact enters, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
{2}, {T}: Create a tapped token that's a copy of target token you control.

## Minotaur Tactician
{3}{R} — Creature — Minotaur — 1/1 — common
Haste
This creature gets +1/+1 as long as you control a white creature.
This creature gets +1/+1 as long as you control a blue creature.

## Migration Path
{3}{G} — Sorcery — uncommon
Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Omen Hawker
{U} — Creature — Octopus Advisor — 1/1 — uncommon
{T}: Add {C}{U}. Spend this mana only to activate abilities.

## Crater's Claws
{X}{R} — Sorcery — rare
Crater's Claws deals X damage to any target.
Ferocious — Crater's Claws deals X plus 2 damage instead if you control a creature with power 4 or greater.

## The Hive
{5} — Artifact — rare
{5}, {T}: Create a 1/1 colorless Insect artifact creature token with flying named Wasp. (It can't be blocked except by creatures with flying or reach.)

## Mysterious Pathlighter
{2}{W} — Creature — Faerie — 2/2 — uncommon
Flying
Each creature you control that has an Adventure enters with an additional +1/+1 counter on it. (It doesn't need to have gone on the adventure first.)

## Disruption Aura
{2}{U} — Enchantment — Aura — uncommon
Enchant artifact
Enchanted artifact has "At the beginning of your upkeep, sacrifice this artifact unless you pay its mana cost."

## Circle of Flame
{1}{R} — Enchantment — uncommon
Whenever a creature without flying attacks you or a planeswalker you control, this enchantment deals 1 damage to that creature.

## Angelic Accord
{3}{W} — Enchantment — uncommon
At the beginning of each end step, if you gained 4 or more life this turn, create a 4/4 white Angel creature token with flying.

## Null Brooch
{4} — Artifact — rare
{2}, {T}, Discard your hand: Counter target noncreature spell.

## Karn's Sylex
{3} — Legendary Artifact — mythic
Karn's Sylex enters tapped.
Players can't pay life to cast spells or to activate abilities that aren't mana abilities.
{X}, {T}, Exile Karn's Sylex: Destroy each nonland permanent with mana value X or less. Activate only as a sorcery.

## General Leo Cristophe
{4}{W} — Legendary Creature — Human Soldier — 2/2 — rare
When General Leo Cristophe enters, return up to one target creature card with mana value 3 or less from your graveyard to the battlefield. Then put a +1/+1 counter on General Leo Cristophe for each creature you control.

## Ulamog, the Defiler
{10} — Legendary Creature — Eldrazi — 7/7 — mythic
When you cast this spell, target opponent exiles the top half of their library, rounded up.
Ward—Sacrifice two permanents.
Ulamog enters with a number of +1/+1 counters on it equal to the greatest mana value among cards in exile.
Ulamog has annihilator X, where X is the number of +1/+1 counters on it.

## Photon, Lady of Light
{3}{W} — Legendary Creature — Human Hero — 3/3 — uncommon
Flying
Whenever Photon attacks, exile up to one other target creature you control, then return that card to the battlefield under its owner's control.

## Chandra's Magmutt
{1}{R} — Creature — Elemental Dog — 2/2 — common
{T}: This creature deals 1 damage to target player or planeswalker.

## Vortex Runner
{2}{U} — Creature — Human Wizard — 2/3 — common
As long as you control eight or more lands, this creature gets +1/+0 and can't be blocked.

## Field Marshal
{1}{W}{W} — Creature — Human Soldier — 2/2 — rare
Other Soldier creatures get +1/+1 and have first strike. (They deal combat damage before creatures without first strike.)

## Specter of Mortality
{3}{B}{B} — Creature — Specter — 3/3 — rare
Flying
When this creature enters, you may exile one or more creature cards from your graveyard. When you do, each other creature gets -X/-X until end of turn, where X is the number of cards exiled this way.

## Words of Wind
{2}{U} — Enchantment — rare
{1}: The next time you would draw a card this turn, each player returns a permanent they control to its owner's hand instead.

## Noxious Field
{1}{B}{B} — Enchantment — Aura — uncommon
Enchant land
Enchanted land has "{T}: This land deals 1 damage to each creature and each player."

## You Look Upon the Tarrasque
{4}{G} — Instant — uncommon
Choose one —
• Run and Hide — Prevent all combat damage that would be dealt to you and creatures you control this turn.
• Gather Your Courage — Target creature gets +5/+5 and gains indestructible until end of turn. All creatures your opponents control able to block that creature this turn do so.

## Vexing Radgull
{1}{U} — Creature — Bird Mutant — 1/2 — uncommon
Flying
Whenever this creature deals combat damage to a player, that player gets two rad counters if they don't have any rad counters. Otherwise, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Lodestone Golem
{4} — Artifact Creature — Golem — 5/3 — rare
Nonartifact spells cost {1} more to cast.

## Reflections of Littjara
{4}{U} — Enchantment — rare
As this enchantment enters, choose a creature type.
Whenever you cast a spell of the chosen type, copy that spell. (A copy of a permanent spell becomes a token.)

## Cast into the Fire
{1}{R} — Instant — common
Choose one —
• Cast into the Fire deals 1 damage to each of up to two target creatures.
• Exile target artifact.

## Koya, Death from Above
{2}{W} — Legendary Creature — Mutant Ninja Bird — 2/1 — uncommon
Flying
When Koya enters, exile up to one other target creature. At the beginning of the next end step, you may pay {3}{B}. If you don't, return that card to the battlefield under its owner's control.

## Amorphous Axe
{2} — Artifact — Equipment — common
Equipped creature gets +3/+0 and is every creature type.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Supreme Will
{2}{U} — Instant — uncommon
Choose one —
• Counter target spell unless its controller pays {3}.
• Look at the top four cards of your library. Put one of them into your hand and the rest on the bottom of your library in any order.

## Basri's Solidarity
{1}{W} — Sorcery — uncommon
Put a +1/+1 counter on each creature you control.

## Thousand Moons Crackshot
{1}{W} — Creature — Human Soldier — 2/2 — common
Whenever this creature attacks, you may pay {2}{W}. When you do, tap target creature.

## Davros, Dalek Creator
{1}{U}{B}{R} — Legendary Artifact Creature — Alien Scientist — 3/4 — mythic
Menace
At the beginning of your end step, create a 3/3 black Dalek artifact creature token with menace if an opponent lost 3 or more life this turn. Then each opponent who lost 3 or more life this turn faces a villainous choice — You draw a card, or that player discards a card.

## Burning Sun's Fury
{1}{R} — Instant — common
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Up to two target creatures each get +2/+0 and gain haste until end of turn.

## Abu Ja'far
{W} — Creature — Human — 0/1 — uncommon
When this creature dies, destroy all creatures blocking or blocked by it. They can't be regenerated.

## Talara's Battalion
{1}{G} — Creature — Elf Warrior — 4/3 — rare
Cast this spell only if you've cast another green spell this turn.
Trample

## Spock, Voice of Reason
{2}{U} — Legendary Creature — Vulcan Human Scientist — 3/2 — rare
{2}, {T}: Draw a card for each nontoken permanent you control that entered this turn.
