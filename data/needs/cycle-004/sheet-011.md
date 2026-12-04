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

## Languish
{2}{B}{B} — Sorcery — rare
All creatures get -4/-4 until end of turn.

## Psychic Possession
{2}{U}{U} — Enchantment — Aura — rare
Enchant opponent
Skip your draw step.
Whenever enchanted opponent draws a card, you may draw a card.

## Simian Brawler
{3}{G} — Creature — Ape Warrior — 3/3 — common
Discard a land card: This creature gets +1/+1 until end of turn.

## Strix Serenade
{U} — Instant — rare
Counter target artifact, creature, or planeswalker spell. Its controller creates a 2/2 blue Bird creature token with flying.

## Sylvan Ranger
{1}{G} — Creature — Elf Scout Ranger — 1/1 — common
When this creature enters, you may search your library for a basic land card, reveal it, put it into your hand, then shuffle.

## Restless Fortress
(no cost) — Land — rare
This land enters tapped.
{T}: Add {W} or {B}.
{2}{W}{B}: This land becomes a 1/4 white and black Nightmare creature until end of turn. It's still a land.
Whenever this land attacks, defending player loses 2 life and you gain 2 life.

## Scotty, Miracle Worker
{1}{U}{U} — Legendary Creature — Human Artificer — 2/3 — mythic
During your main phase, each card in your graveyard has beam me up. The beam me up cost is equal to that spell's mana cost. Scotty can't be beamed up to cast a spell this way. (Only instant and sorcery spells can be cast this way. You may cast a card from your graveyard for its beam me up cost if you also return another creature you control to its owner's hand. Then exile that spell.)

## Strength of Arms
{W} — Instant — common
Target creature gets +2/+2 until end of turn. If you control an Equipment, create a 1/1 white Human Soldier creature token.

## The Arkenstone // Seek the Heart
{5} // {2}{W} — Legendary Artifact // Sorcery — Adventure — mythic
Creatures you control get +1/+1.
At the beginning of your end step, draw a card. // Search your library for a legendary creature card, reveal it, put it into your hand, then shuffle. (Then exile this card. You may cast the artifact later from exile.)

## Upheaval
{4}{U}{U} — Sorcery — rare
Return all permanents to their owners' hands.

## Bludgeon Brawl
{2}{R} — Enchantment — rare
Each noncreature, non-Equipment artifact is an Equipment with equip {X} and "Equipped creature gets +X/+0," where X is that artifact's mana value.

## Snapping Thragg
{4}{R} — Creature — Beast — 3/3 — uncommon
Whenever this creature deals combat damage to a player, you may have it deal 3 damage to target creature that player controls.
Morph {4}{R}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)

## Crash Landing
{2}{G} — Instant — uncommon
Target creature with flying loses flying until end of turn. Crash Landing deals damage to that creature equal to the number of Forests you control.

## Detention Vortex
{W} — Enchantment — Aura — uncommon
Enchant nonland permanent
Enchanted permanent can't attack or block, and its activated abilities can't be activated.
{3}: Destroy this Aura. Only your opponents may activate this ability and only as a sorcery.

## Tireless Missionaries
{4}{W} — Creature — Human Cleric — 2/3 — common
When this creature enters, you gain 3 life.

## Evanescent Intellect
{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature has "{1}{U}, {T}: Target player mills three cards."

## Old Flitterfang
{4}{B} — Legendary Creature — Rat Faerie — 3/4 — uncommon
Flying
At the beginning of each end step, if a creature died this turn, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
{2}{B}, Sacrifice another creature or artifact: Old Flitterfang gets +2/+2 until end of turn.

## Silvar, Devourer of the Free
{3}{B}{R} — Legendary Creature — Cat Nightmare — 4/2 — mythic
Partner with Trynn, Champion of Freedom (When this creature enters, target player may put Trynn into their hand from their library, then shuffle.)
Menace
Sacrifice a Human: Put a +1/+1 counter on Silvar. It gains indestructible until end of turn.

## Soldier of Fortune
{R} — Creature — Human Mercenary — 1/1 — uncommon
{R}, {T}: Target player shuffles their library.

## Lightning Reflexes
{1}{R} — Enchantment — Aura — common
You may cast this spell as though it had flash. If you cast it any time a sorcery couldn't have been cast, the controller of the permanent it becomes sacrifices it at the beginning of the next cleanup step.
Enchant creature
Enchanted creature gets +1/+0 and has first strike.

## Bloodthrone Vampire
{1}{B} — Creature — Vampire — 1/1 — common
Sacrifice a creature: This creature gets +2/+2 until end of turn.

## Leonardo, Cutting Edge
{1}{W} — Legendary Creature — Mutant Ninja Turtle — 1/1 — rare
Sneak {W} (You may cast this spell for {W} if you also return an unblocked attacker you control to hand during the declare blockers step. He enters tapped and attacking.)
Lifelink
Whenever you gain life, put a +1/+1 counter on Leonardo.

## Primordial Pachyderm
{3}{G} — Creature — Elephant Avatar — 4/4 — common
Reach, trample
When this creature enters, you gain 2 life.

## Heart of Bogardan
{2}{R}{R} — Enchantment — rare
Cumulative upkeep {2} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)
When a player doesn't pay this enchantment's cumulative upkeep, this enchantment deals X damage to target player or planeswalker and each creature that player or that planeswalker's controller controls, where X is twice the number of age counters on this enchantment minus 2.

## Grinning Ignus
{2}{R} — Creature — Elemental — 2/2 — uncommon
{R}, Return this creature to its owner's hand: Add {C}{C}{R}. Activate only as a sorcery.

## Swords to Plowshares
{W} — Instant — uncommon
Exile target creature. Its controller gains life equal to its power.

## Stormbreath Dragon
{3}{R}{R} — Creature — Dragon — 4/4 — mythic
Flying, haste, protection from white
{5}{R}{R}: Monstrosity 3. (If this creature isn't monstrous, put three +1/+1 counters on it and it becomes monstrous.)
When this creature becomes monstrous, it deals damage to each opponent equal to the number of cards in that player's hand.

## Fated Intervention
{2}{G}{G}{G} — Instant — rare
Create two 3/3 green Centaur enchantment creature tokens. If it's your turn, scry 2.

## Shattered Landscape
(no cost) — Land — common
{T}: Add {C}.
{T}, Sacrifice this land: Search your library for a basic Mountain, Plains, or Swamp card, put it onto the battlefield tapped, then shuffle.
Cycling {R}{W}{B} ({R}{W}{B}, Discard this card: Draw a card.)

## Berta, Wise Extrapolator
{2}{G}{U} — Legendary Creature — Frog Druid — 1/4 — rare
Increment (Whenever you cast a spell, if the amount of mana you spent is greater than this creature's power or toughness, put a +1/+1 counter on this creature.)
Whenever one or more +1/+1 counters are put on Berta, add one mana of any color.
{X}, {T}: Create a 0/0 green and blue Fractal creature token and put X +1/+1 counters on it.

## Angelic Benediction
{3}{W} — Enchantment — uncommon
Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
Whenever a creature you control attacks alone, you may tap target creature.

## Blood Host
{3}{B}{B} — Creature — Vampire — 3/3 — uncommon
{1}{B}, Sacrifice another creature: Put a +1/+1 counter on this creature and you gain 2 life.

## Mordor Trebuchet
{2}{B} — Artifact Creature — Wall — 1/4 — common
Defender
Whenever you attack with one or more Goblins and/or Orcs, create a 2/1 colorless Construct artifact creature token with flying named Ballistic Boulder that's tapped and attacking. Sacrifice that token at end of combat.

## Zhou Yu, Chief Commander
{5}{U}{U} — Legendary Creature — Human Soldier — 8/8 — rare
Zhou Yu can't attack unless defending player controls an Island.

## Makeshift Mauler
{3}{U} — Creature — Zombie Horror — 4/5 — common
As an additional cost to cast this spell, exile a creature card from your graveyard.

## Noble Hierarch
{G} — Creature — Human Druid — 0/1 — rare
Exalted (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn.)
{T}: Add {G}, {W}, or {U}.

## Sudden Shock
{1}{R} — Instant — uncommon
Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.)
Sudden Shock deals 2 damage to any target.

## Dúnedain Rangers
{3}{G} — Creature — Human Ranger — 4/4 — uncommon
Landfall — Whenever a land you control enters, if you don't control a Ring-bearer, the Ring tempts you.

## Plague Wind
{7}{B}{B} — Sorcery — rare
Destroy all creatures you don't control. They can't be regenerated.

## Ethereal Armor
{W} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +1/+1 for each enchantment you control and has first strike.

## Omenport Vigilante
{1}{W} — Creature — Human Mercenary — 2/2 — uncommon
This creature has double strike as long as you've committed a crime this turn. (Targeting opponents, anything they control, and/or cards in their graveyards is a crime.)

## Fault Riders
{2}{R} — Creature — Human Soldier — 2/2 — common
Sacrifice a land: This creature gets +2/+0 and gains first strike until end of turn. Activate only once each turn.

## Archetype of Aggression
{1}{R}{R} — Enchantment Creature — Human Warrior — 3/2 — uncommon
Creatures you control have trample.
Creatures your opponents control lose trample and can't have or gain trample.

## Compelling Argument
{1}{U} — Sorcery — common
Target player mills five cards.
Cycling {U} ({U}, Discard this card: Draw a card.)

## Shield Dancer
{2}{W} — Creature — Human Rebel — 1/3 — uncommon
{2}{W}: The next time target attacking creature would deal combat damage to this creature this turn, that creature deals that damage to itself instead.

## Miscalculation
{1}{U} — Instant — common
Counter target spell unless its controller pays {2}.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Hela, Mistress of Darkness // Dark Tutor
{4}{B}{B} // {1}{B}{B} — Legendary Creature — God Sorcerer Villain // Sorcery — Vengeance — 6/6 — mythic
Whenever a player loses life during your turn, you may create that many tapped 2/2 black Zombie creature tokens. Do this only once each turn. // (Cast only from your graveyard. Then exile it.)
Search your library for a card, put it into your hand or graveyard, then shuffle. You lose 3 life.

## Enthusiastic Mechanaut
{U}{R} — Artifact Creature — Goblin Artificer — 2/2 — uncommon
Flying
Artifact spells you cast cost {1} less to cast.

## Djinn of Wishes
{3}{U}{U} — Creature — Djinn — 4/4 — rare
Flying
This creature enters with three wish counters on it.
{2}{U}{U}, Remove a wish counter from this creature: Reveal the top card of your library. You may play that card without paying its mana cost. If you don't, exile it.

## Gates Ablaze
{2}{R} — Sorcery — uncommon
Gates Ablaze deals X damage to each creature, where X is the number of Gates you control.

## Trip Up
{3}{U} — Instant — common
Target nonland permanent's owner puts it on their choice of the top or bottom of their library.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Restless Dreams
{B} — Sorcery — common
As an additional cost to cast this spell, discard X cards.
Return X target creature cards from your graveyard to your hand.

## The Cabbage Merchant
{2}{G} — Legendary Creature — Human Citizen — 2/2 — rare
Whenever an opponent casts a noncreature spell, create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")
Whenever a creature deals combat damage to you, sacrifice a Food token.
Tap two untapped Foods you control: Add one mana of any color.

## Captain Kirk, Boldly Going
{1}{G}{W}{U} — Legendary Creature — Human Officer — 3/4 — mythic
Vigilance
Spacecraft creatures you control get +3/+3.
Whenever Captain Kirk enters or attacks, search your library and/or graveyard for a basic land card or a card named Starship Enterprise, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Wolverine Riders
{4}{G}{G} — Creature — Elf Warrior — 4/4 — rare
At the beginning of each upkeep, create a 1/1 green Elf Warrior creature token.
Whenever another Elf you control enters, you gain life equal to its toughness.

## Rosheen, Roaring Prophet
{2}{R}{G} — Legendary Creature — Giant Shaman — 4/4 — rare
When Rosheen enters, mill six cards. You may put a card with {X} in its mana cost from among them into your hand.
{T}: Reveal any number of cards with {X} in their mana cost in your hand. Add {C}{C} for each card revealed this way. Spend this mana only on costs that contain {X}.

## Hop to It
{2}{W} — Sorcery — uncommon
Create three 1/1 white Rabbit creature tokens.

## Kavaron Turbodrone
{2}{R} — Artifact Creature — Robot Scout — 2/3 — common
{T}: Target creature you control gets +1/+1 and gains haste until end of turn. Activate only as a sorcery.

## Blazing Effigy
{1}{R} — Creature — Elemental — 0/3 — common
When this creature dies, it deals X damage to target creature, where X is 3 plus the amount of damage dealt to this creature this turn by other sources named Blazing Effigy.

## Shield Mate
{W} — Creature — Human Soldier — 1/1 — common
Sacrifice this creature: Target creature gets +0/+4 until end of turn.

## Fiend Artisan
{B/G}{B/G} — Creature — Nightmare — 1/1 — mythic
This creature gets +1/+1 for each creature card in your graveyard.
{X}{B/G}, {T}, Sacrifice another creature: Search your library for a creature card with mana value X or less, put it onto the battlefield, then shuffle. Activate only as a sorcery.

## Arvad the Cursed
{3}{W}{B} — Legendary Creature — Vampire Knight — 3/3 — uncommon
Deathtouch, lifelink
Other legendary creatures you control get +2/+2.

## Lava Storm
{3}{R}{R} — Instant — common
Lava Storm deals 2 damage to each attacking creature or Lava Storm deals 2 damage to each blocking creature.

## Serra Redeemer
{3}{W}{W} — Creature — Angel Soldier — 2/4 — rare
Flying
Whenever another creature you control with power 2 or less enters, put two +1/+1 counters on that creature.

## Vault Plunderer
{2}{B} — Creature — Human Rogue — 3/1 — common
When this creature enters, target player draws a card and loses 1 life.

## High-Rise Sawjack
{2}{G} — Creature — Elf Citizen — 2/3 — common
Reach (This creature can block creatures with flying.)
Whenever this creature blocks a creature with flying, this creature gets +2/+0 until end of turn.

## Armored Skyhunter
{3}{W} — Creature — Cat Knight — 3/3 — rare
Flying
Whenever this creature attacks, look at the top six cards of your library. You may put an Aura or Equipment card from among them onto the battlefield. If an Equipment is put onto the battlefield this way, you may attach it to a creature you control. Put the rest of those cards on the bottom of your library in a random order.

## Declaration of Naught
{U}{U} — Enchantment — rare
As this enchantment enters, choose a card name.
{U}: Counter target spell with the chosen name.

## Young Blue Dragon // Sand Augury
{4}{U} // {1}{U} — Creature — Dragon // Sorcery — Adventure — 3/3 — common
Flying // Scry 1, then draw a card. (Then exile this card. You may cast the creature later from exile.)

## Etherium Spinner
{2}{U} — Artifact Creature — Human Wizard — 2/1 — common
Whenever you cast a spell with mana value 4 or greater, create a 1/1 colorless Thopter artifact creature token with flying.

## Takeno, Samurai General
{5}{W} — Legendary Creature — Human Samurai — 3/3 — rare
Bushido 2 (Whenever this creature blocks or becomes blocked, it gets +2/+2 until end of turn.)
Each other Samurai creature you control gets +1/+1 for each point of bushido it has.

## Mogg Assassin
{2}{R} — Creature — Goblin Assassin — 2/1 — uncommon
{T}: You choose target creature an opponent controls, and that opponent chooses target creature. Flip a coin. If you win the flip, destroy the creature you chose. If you lose the flip, destroy the creature your opponent chose.

## Molecule Man
{6} — Legendary Creature — Human Villain — 5/5 — rare
Nonland cards in your hand have miracle {0}. (You may cast a card for its miracle cost when you draw it if it's the first card you drew this turn.)

## Silversmote Ghoul
{2}{B} — Creature — Zombie Vampire — 3/1 — uncommon
At the beginning of your end step, if you gained 3 or more life this turn, return this card from your graveyard to the battlefield tapped.
{1}{B}, Sacrifice this creature: Draw a card.

## From Beyond
{3}{G} — Enchantment — rare
Devoid (This card has no color.)
At the beginning of your upkeep, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."
{1}{G}, Sacrifice this enchantment: Search your library for an Eldrazi card, reveal it, put it into your hand, then shuffle.

## Brass's Bounty
{6}{R} — Sorcery — rare
For each land you control, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Larger Than Life
{1}{G} — Sorcery — common
Target creature gets +4/+4 and gains trample until end of turn.

## Brass Herald
{6} — Artifact Creature — Golem — 2/2 — uncommon
As this creature enters, choose a creature type.
When this creature enters, reveal the top four cards of your library. Put all creature cards of the chosen type revealed this way into your hand and the rest on the bottom of your library in any order.
Creatures of the chosen type get +1/+1.

## Dashing Bloodsucker
{3}{B} — Creature — Vampire Warrior — 2/5 — uncommon
Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, this creature gets +2/+0 and gains lifelink until end of turn.

## Light of Judgment
{4}{R} — Instant — common
Light of Judgment deals 6 damage to target creature. Destroy up to one Equipment attached to that creature.

## Pollywog Symbiote
{1}{U} — Creature — Frog — 1/3 — uncommon
Each creature spell you cast costs {1} less to cast if it has mutate.
Whenever you cast a creature spell, if it has mutate, draw a card, then discard a card.

## Emissary of Despair
{1}{B}{B} — Creature — Spirit — 2/1 — uncommon
Flying
Whenever this creature deals combat damage to a player, that player loses 1 life for each artifact they control.

## Cast Away Doubt
{2}{B} — Sorcery — common
Draw two cards. Cast Away Doubt deals 2 damage to each player.

## Vizkopa Confessor
{3}{W}{B} — Creature — Human Cleric — 1/3 — uncommon
Extort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)
When this creature enters, pay any amount of life. Target opponent reveals that many cards from their hand. You choose one of them and exile it.

## Pith Driller
{4}{B/P} — Artifact Creature — Phyrexian Horror — 2/4 — common
({B/P} can be paid with either {B} or 2 life.)
When this creature enters, put a -1/-1 counter on target creature.

## Woebringer Demon
{3}{B}{B} — Creature — Demon — 4/4 — uncommon
Flying
At the beginning of each player's upkeep, that player sacrifices a creature of their choice. If the player can't, sacrifice this creature.

## Dovescape
{3}{W/U}{W/U}{W/U} — Enchantment — rare
({W/U} can be paid with either {W} or {U}.)
Whenever a player casts a noncreature spell, counter that spell. That player creates X 1/1 white and blue Bird creature tokens with flying, where X is the spell's mana value.

## Trade Route Envoy
{3}{G} — Creature — Dog Soldier — 4/3 — common
When this creature enters, draw a card if you control a creature with a counter on it. If you don't draw a card this way, put a +1/+1 counter on this creature.

## Wild Hypothesis
{X}{G} — Sorcery — common
Create a 0/0 green and blue Fractal creature token. Put X +1/+1 counters on it.
Surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Galecaster Colossus
{5}{U}{U} — Creature — Giant Wizard — 5/6 — rare
Tap an untapped Wizard you control: Return target nonland permanent you don't control to its owner's hand.

## Red Alert!
{2}{R} — Instant — uncommon
This spell costs {2} less to cast if a creature is attacking you.
Creatures you control get +2/+0 until end of turn.

## Sewer Nemesis
{3}{B} — Creature — Horror — */* — rare
As this creature enters, choose a player.
Sewer Nemesis's power and toughness are each equal to the number of cards in the chosen player's graveyard.
Whenever the chosen player casts a spell, that player mills a card.

## The Art of Tea
{1}{G} — Instant — Lesson — common
Put a +1/+1 counter on up to one target creature you control. Create a Food token. (It's an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life.")

## Extinguisher Battleship
{8} — Artifact — Spacecraft — 10/10 — rare
When this Spacecraft enters, destroy target noncreature permanent. Then this Spacecraft deals 4 damage to each creature.
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 5+.)
5+ | Flying, trample

## Evra, Halcyon Witness
{4}{W}{W} — Legendary Creature — Avatar — 4/4 — rare
Lifelink
{4}: Exchange your life total with Evra's power.

## Panic Spellbomb
{1} — Artifact — common
{T}, Sacrifice this artifact: Target creature can't block this turn.
When this artifact is put into a graveyard from the battlefield, you may pay {R}. If you do, draw a card.

## Kindle the Carnage
{1}{R}{R} — Sorcery — uncommon
Discard a card at random. If you do, Kindle the Carnage deals damage equal to that card's mana value to each creature. You may repeat this process any number of times.

## Seize the Storm
{4}{R} — Sorcery — common
Create a red Elemental creature token with trample and "This token's power and toughness are each equal to the number of instant and sorcery cards in your graveyard plus the number of cards with flashback you own in exile."
Flashback {6}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Goblin Gang Leader
{2}{R}{R} — Creature — Goblin Warrior — 2/2 — uncommon
When this creature enters, create two 1/1 red Goblin creature tokens.

## Singularity Rupture
{3}{U}{B}{B} — Sorcery — rare
Destroy all creatures, then any number of target players each mill half their library, rounded down.

## Iron Monger, Sadistic Tycoon
{2}{B} — Legendary Artifact Creature — Human Villain — 2/2 — rare
Flying
Whenever a creature you control connives, put a +1/+1 counter on each Villain you control.

## Unshakable Tail
{2}{B} — Creature — Zombie Detective — 3/2 — rare
When this creature enters and at the beginning of your upkeep, surveil 1.
Whenever one or more creature cards are put into your graveyard from your library, investigate. (Create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
{2}, Sacrifice a Clue: Return this card from your graveyard to your hand.

## Out Cold
{3}{U} — Instant — common
This spell can't be countered. (This includes by the ward ability.)
Tap up to two target creatures and put a stun counter on each of them. Investigate. (If a permanent with a stun counter would become untapped, remove one from it instead.)

## Scroll of Avacyn
{1} — Artifact — common
{1}, Sacrifice this artifact: Draw a card. If you control an Angel, you gain 5 life.

## Infirmary Healer // Stream of Life
{1}{G} // {X}{G} — Creature — Cat Cleric // Sorcery — 2/3 — uncommon
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Target player gains X life.

## Jade Guardian
{3}{G} — Creature — Merfolk Shaman — 2/2 — common
Hexproof (This creature can't be the target of spells or abilities your opponents control.)
When this creature enters, put a +1/+1 counter on target Merfolk you control.

## Pack Rat
{1}{B} — Creature — Rat — */* — rare
Pack Rat's power and toughness are each equal to the number of Rats you control.
{2}{B}, Discard a card: Create a token that's a copy of this creature.

## Tamiyo, Compleated Sage
{2}{G}{G/U/P}{U} — Legendary Planeswalker — Tamiyo — mythic
Compleated ({G/U/P} can be paid with {G}, {U}, or 2 life. If life was paid, this planeswalker enters with two fewer loyalty counters.)
+1: Tap up to one target artifact or creature. It doesn't untap during its controller's next untap step.
−X: Exile target nonland permanent card with mana value X from your graveyard. Create a token that's a copy of that card.
−7: Create Tamiyo's Notebook, a legendary colorless Book artifact token with "Spells you cast cost {2} less to cast" and "{T}: Draw a card."

## Project Deathlok Soldier
{B} — Artifact Creature — Zombie Soldier — 1/2 — common
{2}{B}: Return this card from your graveyard to your hand.

## Zimone and Dina
{B}{G}{U} — Legendary Creature — Human Dryad — 3/4 — mythic
Whenever you draw your second card each turn, target opponent loses 2 life and you gain 2 life.
{T}, Sacrifice another creature: Draw a card. You may put a land card from your hand onto the battlefield tapped. If you control eight or more lands, repeat this process once.

## Artful Maneuver
{1}{W} — Instant — common
Target creature gets +2/+2 until end of turn.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Faerie Swarm
{3}{U} — Creature — Faerie — */* — uncommon
Flying
Faerie Swarm's power and toughness are each equal to the number of blue permanents you control.

## Sunken Field
{1}{U} — Enchantment — Aura — uncommon
Enchant land
Enchanted land has "{T}: Counter target spell unless its controller pays {1}."

## Promise of Tomorrow
{2}{W} — Enchantment — rare
Whenever a creature you control dies, exile it.
At the beginning of each end step, if you control no creatures, sacrifice this enchantment and return all cards exiled with it to the battlefield under your control.

## Treasure Trove
{2}{U}{U} — Enchantment — uncommon
{2}{U}{U}: Draw a card.

## Diversion Specialist
{3}{R} — Creature — Human Warrior — 4/3 — uncommon
Menace (This creature can't be blocked except by two or more creatures.)
{1}, Sacrifice another creature or enchantment: Exile the top card of your library. You may play it this turn.

## Advanced Hoverguard
{3}{U} — Creature — Drone — 2/2 — common
Flying
{U}: This creature gains shroud until end of turn. (It can't be the target of spells or abilities.)

## Unexpectedly Absent
{X}{W}{W} — Instant — rare
Put target nonland permanent into its owner's library just beneath the top X cards of that library.

## Ashiok's Skulker
{4}{U} — Creature — Nightmare — 3/5 — common
{3}{U}: This creature can't be blocked this turn.

## Hellkite Tyrant
{4}{R}{R} — Creature — Dragon — 6/5 — rare
Flying, trample
Whenever this creature deals combat damage to a player, gain control of all artifacts that player controls.
At the beginning of your upkeep, if you control twenty or more artifacts, you win the game.

## Shade of Trokair
{3}{W} — Creature — Shade — 1/2 — common
{W}: This creature gets +1/+1 until end of turn.
Suspend 3—{W} (Rather than cast this card from your hand, you may pay {W} and exile it with three time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)

## Midnight Crusader Shuttle
{4} — Artifact — Vehicle — 3/4 — uncommon
Midnight Entity — Whenever this Vehicle attacks, defending player faces a villainous choice — That player sacrifices a creature of their choice, or you gain control of a creature of your choice that player controls until end of turn. If you gain control of a creature this way, tap it, and it's attacking that player.
Crew 2

## Godo, Bandit Warlord
{5}{R} — Legendary Creature — Human Barbarian — 3/3 — rare
When Godo enters, you may search your library for an Equipment card, put it onto the battlefield, then shuffle.
Whenever Godo attacks for the first time each turn, untap it and all Samurai you control. After this phase, there is an additional combat phase.

## Rampant Elephant
{3}{W} — Creature — Elephant — 2/2 — common
{G}: Target creature blocks this creature this turn if able.

## Dream-Thief's Bandana
{2} — Artifact — Equipment — rare
Whenever equipped creature deals combat damage to a player, look at the top card of their library, then exile it face down. For as long as it remains exiled, you may play it, and mana of any type can be spent to cast that spell.
Equip {1}

## Deadly Alliance
{4}{B} — Instant — common
This spell costs {1} less to cast for each creature in your party. (Your party consists of up to one each of Cleric, Rogue, Warrior, and Wizard.)
Destroy target creature or planeswalker.

## Mystic Restraints
{2}{U}{U} — Enchantment — Aura — common
Flash
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature doesn't untap during its controller's untap step.

## Justiciar's Portal
{1}{W} — Instant — common
Exile target creature you control, then return that card to the battlefield under its owner's control. It gains first strike until end of turn.

## Brood Butcher
{3}{B}{G} — Creature — Eldrazi Drone — 3/3 — rare
Devoid (This card has no color.)
When this creature enters, create a 1/1 colorless Eldrazi Scion creature token. It has "Sacrifice this token: Add {C}."
{B}{G}, Sacrifice a creature: Target creature gets -2/-2 until end of turn.

## Quilled Greatwurm
{4}{G}{G} — Creature — Wurm — 7/7 — mythic
Trample
Whenever a creature you control deals combat damage during your turn, put that many +1/+1 counters on it. (It must survive to get the counters.)
You may cast this card from your graveyard by removing six counters from among creatures you control in addition to paying its other costs.

## Deconstruction Hammer
{W} — Artifact — Equipment — common
Equipped creature gets +1/+1 and has "{3}, {T}, Sacrifice Deconstruction Hammer: Destroy target artifact or enchantment."
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Feral Encounter
{G}{G} — Sorcery — rare
Look at the top five cards of your library. You may exile a creature card from among them. Put the rest on the bottom of your library in a random order. You may cast the exiled card this turn. At the beginning of the next combat phase this turn, target creature you control deals damage equal to its power to up to one target creature you don't control.

## Illusory Wrappings
{2}{U} — Enchantment — Aura — common
Enchant creature
Enchanted creature has base power and toughness 0/2.

## Angelic Destiny
{2}{W}{W} — Enchantment — Aura — mythic
Enchant creature
Enchanted creature gets +4/+4, has flying and first strike, and is an Angel in addition to its other types.
When enchanted creature dies, return this card to its owner's hand.

## Kadena's Silencer
{1}{U} — Creature — Snake Wizard — 2/1 — rare
When this creature is turned face up, counter all abilities your opponents control.
Megamorph {1}{U} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its megamorph cost and put a +1/+1 counter on it.)

## Blacklance Paragon
{1}{B} — Creature — Human Knight — 3/1 — rare
Flash
When this creature enters, target Knight gains deathtouch and lifelink until end of turn.

## Cyclopean Snare
{2} — Artifact — uncommon
{3}, {T}: Tap target creature, then return this artifact to its owner's hand.

## Defender of the Queue
{3}{W} — Creature — Centaur Soldier — 3/3 — rare
Positioning (As this creature enters, lock your creatures in order from left to right for as long as you control a creature with positioning. Each time a creature enters or comes under your control, position it to the left or right of another creature you control.)
Adjacent creatures to the left and right of Defender of the Queue get +1/+1 and have vigilance.

## Merchant of Truth
{2}{W}{W} — Creature — Angel Detective — 2/5 — rare
Flying
Whenever a nontoken creature you control dies, investigate.
Clues you control have exalted. (Whenever a creature you control attacks alone, that creature gets +1/+1 until end of turn for each instance of exalted among permanents you control.)

## Devour Flesh
{1}{B} — Instant — common
Target player sacrifices a creature of their choice, then gains life equal to that creature's toughness.

## Arcade Cabinet
{3} — Artifact — rare
When this artifact enters, put a +1/+1 counter on each of up to four target creatures.
{2}, {T}, Sacrifice a token: Double the number of each kind of counter on target creature.

## Repulsor Bots
{4}{U}{U} — Artifact Creature — Robot Hero — 4/4 — rare
Flying (This creature can't be blocked except by creatures with flying or reach.)
When this creature enters, return up to two other target artifacts and/or creatures to their owners' hands.

## You Hear Something on Watch
{1}{W} — Instant — common
Choose one —
• Rouse the Party — Creatures you control get +1/+1 until end of turn.
• Set Off Traps — This spell deals 5 damage to target attacking creature.

## Impaler Shrike
{2}{U}{U} — Creature — Phyrexian Bird — 3/1 — common
Flying
Whenever this creature deals combat damage to a player, you may sacrifice it. If you do, draw three cards.

## Junk Winder
{5}{U}{U} — Creature — Serpent — 5/6 — uncommon
Affinity for tokens (This spell costs {1} less to cast for each token you control.)
Whenever a token you control enters, tap target nonland permanent an opponent controls. It doesn't untap during its controller's next untap step.

## Start the TARDIS
{1}{U} — Sorcery — uncommon
Surveil 2, then draw a card. You may planeswalk. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)
Jump-start (You may cast this card from your graveyard by discarding a card in addition to paying its other costs. Then exile this card.)

## Patriot, Young Avenger
{2}{R/W} — Legendary Creature — Human Hero — 3/2 — uncommon
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
As long as Patriot is equipped, other creatures you control get +1/+0.

## Rhonas's Stalwart
{1}{G} — Creature — Human Warrior — 2/2 — common
You may exert this creature as it attacks. When you do, it gets +1/+1 until end of turn and can't be blocked by creatures with power 2 or less this turn. (An exerted creature won't untap during your next untap step.)

## Moriok Replica
{3} — Artifact Creature — Warrior — 2/2 — common
{1}{B}, Sacrifice this creature: You draw two cards and you lose 2 life.

## Ancient Stirrings
{G} — Sorcery — common
Look at the top five cards of your library. You may reveal a colorless card from among them and put it into your hand. Then put the rest on the bottom of your library in any order.

## Mighty Mutanimals
{2}{W}{W} — Creature — Mutant Rebel — 2/1 — uncommon
When this creature enters, create a 2/2 red Mutant creature token.
Alliance — Whenever another creature you control enters, put a +1/+1 counter on target creature you control.

## Diregraf Horde
{4}{B} — Creature — Zombie — 3/4 — common
When this creature enters, create two 2/2 black Zombie creature tokens with decayed. When you do, exile up to two target cards from graveyards. (A creature with decayed can't block. When it attacks, sacrifice it at end of combat.)

## Ahriman
{2}{B} — Creature — Eye Horror — 2/2 — common
Flying, deathtouch
{3}, Sacrifice another creature or artifact: Draw a card.

## Blastoneuron
{3}{B} — Creature — Jellyfish Leech — 2/2 — uncommon
Flying
When this creature enters, exile target creature card with mana value 3 or less from your graveyard. Create a token that's a copy of it. That token gains haste. Sacrifice it at the beginning of the next end step.
Whenever one or more cards leave your graveyard, each opponent loses 1 life and you gain 1 life.

## Orcish Medicine
{1}{B} — Instant — common
Target creature gains your choice of lifelink or indestructible until end of turn.
Amass Orcs 1. (Put a +1/+1 counter on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

## Shepherd of the Cosmos
{4}{W}{W} — Creature — Angel Warrior — 3/3 — uncommon
Flying
When this creature enters, return target permanent card with mana value 2 or less from your graveyard to the battlefield.
Foretell {3}{W} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Dune Chanter
{2}{G} — Creature — Plant Druid — 2/3 — rare
Reach
Lands you control and land cards you own that aren't on the battlefield are Deserts in addition to their other types.
Lands you control have "{T}: Add one mana of any color."
{T}: Mill two cards. You gain 1 life for each land card milled this way.

## Deeproot Elite
{1}{G} — Creature — Merfolk Warrior — 1/1 — rare
Whenever another Merfolk you control enters, put a +1/+1 counter on target Merfolk you control.

## Vigilante Justice
{3}{R} — Enchantment — uncommon
Whenever a Human you control enters, this enchantment deals 1 damage to any target.

## Fissure Vent
{3}{R}{R} — Sorcery — common
Choose one or both —
• Destroy target artifact.
• Destroy target nonbasic land.

## Manaforge Cinder
{B/R} — Creature — Elemental Shaman — 1/1 — common
{1}: Add {B} or {R}. Activate no more than three times each turn.

## Flesh to Dust
{3}{B}{B} — Instant — common
Destroy target creature. It can't be regenerated.

## Smite the Monstrous
{3}{W} — Instant — common
Destroy target creature with power 4 or greater.

## Sudden Breakthrough
{1}{R} — Instant — common
Target creature gets +2/+0 and gains first strike until end of turn.
Create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Crystal Ball
{3} — Artifact — uncommon
{1}, {T}: Scry 2. (Look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)

## Domestication
{2}{U}{U} — Enchantment — Aura — uncommon
Enchant creature
You control enchanted creature.
At the beginning of your end step, if enchanted creature's power is 4 or greater, sacrifice this Aura.

## Rushwood Herbalist
{2}{G} — Creature — Human Spellshaper — 2/2 — common
{G}, {T}, Discard a card: Regenerate target creature.

## Rufus Shinra
{1}{W}{B} — Legendary Creature — Human Noble — 2/4 — uncommon
Whenever Rufus Shinra attacks, if you don't control a creature named Darkstar, create Darkstar, a legendary 2/2 white and black Dog creature token.

## Love on the Battlefield
{1}{U}{R} — Enchantment — rare
Whenever you attack with exactly two creatures, those creatures gain first strike until end of turn, then draw a card. Whenever either of those creatures deals combat damage to a player this combat, put a +1/+1 counter on it.

## Whetstone
{3} — Artifact — rare
{3}: Each player mills two cards.

## Ferocity of the Wilds
{2}{R} — Enchantment — uncommon
Attacking non-Human creatures you control get +1/+0 and have trample.

## Merieke Ri Berit
{W}{U}{B} — Legendary Creature — Human — 1/1 — special
Merieke Ri Berit doesn't untap during your untap step.
{T}: Gain control of target creature for as long as you control Merieke Ri Berit. When Merieke Ri Berit leaves the battlefield or becomes untapped, destroy that creature. It can't be regenerated.

## Genghis Frog
{G}{U} — Legendary Creature — Frog Mutant Rogue — 1/3 — uncommon
Trample
Whenever Genghis Frog or another Mutant you control enters, create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")

## Bloodgift Demon
{3}{B}{B} — Creature — Demon — 5/4 — rare
Flying
At the beginning of your upkeep, target player draws a card and loses 1 life.

## Ratchet Bomb
{2} — Artifact — rare
{T}: Put a charge counter on this artifact.
{T}, Sacrifice this artifact: Destroy each nonland permanent with mana value equal to the number of charge counters on this artifact.

## Caldera Kavu
{2}{R} — Creature — Kavu — 2/2 — common
{1}{B}: This creature gets +1/+1 until end of turn.
{G}: This creature becomes the color of your choice until end of turn.

## Crazed Firecat
{5}{R}{R} — Creature — Elemental Cat — 4/4 — uncommon
When this creature enters, flip a coin until you lose a flip. Put a +1/+1 counter on this creature for each flip you won.

## Éomer, Marshal of Rohan
{2}{R}{R} — Legendary Creature — Human Knight — 4/4 — rare
Haste
Whenever one or more other attacking legendary creatures you control die, untap all creatures you control. After this phase, there is an additional combat phase. This ability triggers only once each turn.

## Amethyst Dragon // Explosive Crystal
{4}{R}{R} // {4}{R} — Creature — Dragon // Sorcery — Adventure — 4/4 — uncommon
Flying, haste // Explosive Crystal deals 4 damage divided as you choose among any number of targets. (Then exile this card. You may cast the creature later from exile.)

## Flame-Wreathed Phoenix
{2}{R}{R} — Creature — Phoenix — 3/3 — mythic
Flying
Tribute 2 (As this creature enters, an opponent of your choice may put two +1/+1 counters on it.)
When this creature enters, if tribute wasn't paid, it gains haste and "When this creature dies, return it to its owner's hand."

## Aethersquall Ancient
{5}{U}{U} — Creature — Leviathan — 6/6 — rare
Flying
At the beginning of your upkeep, you get {E}{E}{E} (three energy counters).
Pay eight {E}: Return all other creatures to their owners' hands. Activate only as a sorcery.

## Dawnstrike Vanguard
{5}{W} — Creature — Human Knight — 4/5 — uncommon
Lifelink
At the beginning of your end step, if you control two or more tapped creatures, put a +1/+1 counter on each creature you control other than this creature.

## Sire of the Storm
{4}{U}{U} — Creature — Spirit — 3/3 — uncommon
Flying
Whenever you cast a Spirit or Arcane spell, you may draw a card.

## Megatron, Tyrant // Megatron, Destructive Force
{3}{R}{W}{B} — Legendary Artifact Creature — Robot // Legendary Artifact — Vehicle — 7/5 — mythic
More Than Meets the Eye {1}{R}{W}{B} (You may cast this card converted for {1}{R}{W}{B}.)
Your opponents can't cast spells during combat.
At the beginning of each of your postcombat main phases, you may convert Megatron. If you do, add {C} for each 1 life your opponents have lost this turn. // Living metal (During your turn, this Vehicle is also a creature.)
Whenever Megatron attacks, you may sacrifice another artifact. When you do, Megatron deals damage equal to the sacrificed artifact's mana value to target creature. If excess damage would be dealt to that creature this way, instead that damage is dealt to that creature's controller and you convert Megatron.

## Scoria Cat
{3}{R}{R} — Creature — Cat — 3/3 — uncommon
This creature gets +3/+3 as long as you control no untapped lands.

## Razorkin Hordecaller
{4}{R} — Creature — Human Clown Berserker — 4/4 — uncommon
Haste
Whenever you attack, create a 1/1 red Gremlin creature token.

## Inquisitive Puppet
{1} — Artifact Creature — Construct — 0/2 — uncommon
When this creature enters, scry 1.
Exile this creature: Create a 1/1 white Human creature token.

## Neverwinter Hydra
{X}{X}{G}{G} — Creature — Hydra — 0/0 — rare
As this creature enters, roll X d6. It enters with a number of +1/+1 counters on it equal to the total of those results.
Trample
Ward {4} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {4}.)

## Cruel Somnophage // Can't Wake Up
{1}{B} // {1}{U} — Creature — Nightmare // Sorcery — Adventure — */* — rare
Cruel Somnophage's power and toughness are each equal to the number of creature cards in all graveyards. // Target player mills four cards. (Then exile this card. You may cast the creature later from exile.)

## Chain Reaction
{2}{R}{R} — Sorcery — rare
Chain Reaction deals X damage to each creature, where X is the number of creatures on the battlefield.

## Malakir Soothsayer
{4}{B} — Creature — Vampire Shaman Ally — 4/4 — uncommon
Cohort — {T}, Tap an untapped Ally you control: You draw a card and you lose 1 life.

## Dunland Crebain
{2}{B} — Creature — Bird Horror — 1/1 — common
Flying
When this creature enters, amass Orcs 2. (Put two +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

## Marble Diamond
{2} — Artifact — common
This artifact enters tapped.
{T}: Add {W}.

## Brainsurge
{2}{U} — Instant — uncommon
Draw four cards, then put two cards from your hand on top of your library in any order.

## Graf Harvest
{B} — Enchantment — uncommon
Zombies you control have menace. (They can't be blocked except by two or more creatures.)
{3}{B}, Exile a creature card from your graveyard: Create a 2/2 black Zombie creature token.

## Necropolis Regent
{3}{B}{B}{B} — Creature — Vampire — 6/5 — mythic
Flying
Whenever a creature you control deals combat damage to a player, put that many +1/+1 counters on it.

## Wanda's Vision
{3}{R}{R} — Enchantment — rare
Whenever you cast your second spell each turn, exile cards from the top of your library until you exile a nonland card. You may cast that card without paying its mana cost.

## Spider-Bot
{2} — Artifact Creature — Spider Robot Scout — 2/1 — common
Reach
When this creature enters, you may search your library for a basic land card, reveal it, then shuffle and put that card on top.

## Bomber Corps
{1}{R} — Creature — Human Soldier — 1/2 — common
Battalion — Whenever this creature and at least two other creatures attack, this creature deals 1 damage to any target.

## Stitchwing Skaab
{3}{U} — Creature — Zombie Horror — 3/1 — uncommon
Flying
{1}{U}, Discard two cards: Return this card from your graveyard to the battlefield tapped.

## Solemn Doomguide
{3}{B}{B} — Creature — Tiefling Cleric — 4/5 — rare
Flying
Each creature card in your graveyard that's a Cleric, Rogue, Warrior, and/or Wizard has unearth {1}{B}. ({1}{B}: Return the card to the battlefield. The creature gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)

## Tandem Takedown
{1}{G}{G} — Instant — uncommon
Up to two target creatures you control each get +1/+0 until end of turn. They each deal damage equal to their power to another target creature, planeswalker, or battle.

## Scion of Darkness
{5}{B}{B}{B} — Creature — Avatar — 6/6 — uncommon
Trample
Whenever this creature deals combat damage to a player, you may put target creature card from that player's graveyard onto the battlefield under your control.
Cycling {3} ({3}, Discard this card: Draw a card.)

## Setessan Oathsworn
{1}{G}{G} — Creature — Satyr Warrior — 1/1 — common
Heroic — Whenever you cast a spell that targets this creature, put two +1/+1 counters on this creature.

## Glen Elendra Archmage
{3}{U} — Creature — Faerie Wizard — 2/2 — rare
Flying
{U}, Sacrifice this creature: Counter target noncreature spell.
Persist (When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)

## Demon's Jester
{3}{B} — Creature — Imp — 2/2 — common
Flying
Hellbent — This creature gets +2/+1 as long as you have no cards in hand.

## Helix Pinnacle
{G} — Enchantment — rare
Shroud (This enchantment can't be the target of spells or abilities.)
{X}: Put X tower counters on this enchantment.
At the beginning of your upkeep, if there are 100 or more tower counters on this enchantment, you win the game.

## Daring Discovery
{4}{R} — Sorcery — common
Up to three target creatures can't block this turn.
Discover 4. (Exile cards from the top of your library until you exile a nonland card with mana value 4 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)

## Jace's Sentinel
{1}{U} — Creature — Merfolk Warrior — 1/3 — uncommon
As long as you control a Jace planeswalker, this creature gets +1/+0 and can't be blocked.

## Runeforge Champion
{2}{W} — Creature — Dwarf Warrior — 2/3 — rare
When this creature enters, you may search your library and/or graveyard for a Rune card, reveal it, and put it into your hand. If you search your library this way, shuffle.
You may pay {1} rather than pay the mana cost for Rune spells you cast.

## Volatile Wanderglyph
{1}{R} — Artifact Creature — Golem — 2/2 — common
Whenever this creature becomes tapped, you may discard a card. If you do, draw a card.

## Feral Contest
{3}{G} — Sorcery — common
Put a +1/+1 counter on target creature you control. Another target creature blocks it this turn if able.

## Teferi, Hero of Dominaria
{3}{W}{U} — Legendary Planeswalker — Teferi — mythic
+1: Draw a card. At the beginning of the next end step, untap up to two lands.
−3: Put target nonland permanent into its owner's library third from the top.
−8: You get an emblem with "Whenever you draw a card, exile target permanent an opponent controls."

## Gwyndala, the Progeny
{1}{U} — Legendary Creature — Vau-N'Akat Advisor — 1/1 — rare
When Gwyndala enters, create a colorless Equipment artifact token named Neuroflux Heirloom with "Equipped creature gets +1/+1" and equip {2}. Attach it to Gwyndala.
{2}: Each Equipment token you control becomes a copy of target Equipment you control until end of turn.

## Faerie Bladecrafter
{2}{B} — Creature — Faerie Rogue — 2/2 — rare
Flying
Whenever one or more Faeries you control deal combat damage to a player, put a +1/+1 counter on this creature.
When this creature dies, each opponent loses X life and you gain X life, where X is its power.

## March of Reckless Joy
{X}{R} — Instant — rare
As an additional cost to cast this spell, you may exile any number of red cards from your hand. This spell costs {2} less to cast for each card exiled this way.
Exile the top X cards of your library. You may play up to two of those cards until the end of your next turn.

## Bedlam
{2}{R}{R} — Enchantment — rare
Creatures can't block.

## Strider Harness
{3} — Artifact — Equipment — common
Equipped creature gets +1/+1 and has haste.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Cho-Manno, Revolutionary
{2}{W}{W} — Legendary Creature — Human Rebel — 2/2 — rare
Prevent all damage that would be dealt to Cho-Manno.

## Faunsbane Troll
{2}{B}{G} — Creature — Troll — 4/4 — rare
When this creature enters, create a Monster Role token attached to it. (Enchanted creature gets +1/+1 and has trample.)
{1}, Sacrifice an Aura attached to this creature: This creature fights target creature you don't control. If that creature would die this turn, exile it instead. Activate only as a sorcery.

## Hunted by The Family
{5}{U}{U} — Sorcery — rare
Choose up to four target creatures you don't control. For each of them, that creature's controller faces a villainous choice — That creature becomes a 1/1 white Human creature and loses all abilities, or you create a token that's a copy of it.

## Tomorrow, Azami's Familiar
{5}{U} — Legendary Creature — Spirit — 1/5 — rare
If you would draw a card, look at the top three cards of your library instead. Put one of those cards into your hand and the rest on the bottom of your library in any order.

## Phyrexian Vindicator
{W}{W}{W}{W} — Creature — Phyrexian Horror — 5/5 — mythic
Flying
If damage would be dealt to this creature, prevent that damage. When damage is prevented this way, this creature deals that much damage to any other target.

## Armed with Proof
{2}{W} — Enchantment — rare
When this enchantment enters, investigate twice. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
Clues you control are Equipment in addition to their other types and have "Equipped creature gets +2/+0" and equip {2}.

## Su-Chi Cave Guard
{8} — Artifact Creature — Construct — 8/8 — uncommon
Vigilance
Ward {4} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {4}.)
When this creature dies, add eight {C}. Until end of turn, you don't lose this mana as steps and phases end.

## Ice Cream Kitty
{1}{B/G} — Artifact Creature — Food Cat Mutant — 1/3 — common
{2}, Sacrifice another creature or token: Draw a card. Activate only as a sorcery.
{2}, {T}, Sacrifice this creature: You gain 3 life.

## Thallid Germinator
{2}{G} — Creature — Fungus — 2/2 — common
At the beginning of your upkeep, put a spore counter on this creature.
Remove three spore counters from this creature: Create a 1/1 green Saproling creature token.
Sacrifice a Saproling: Target creature gets +1/+1 until end of turn.

## Windbrisk Raptor
{5}{W}{W} — Creature — Bird — 5/7 — rare
Flying
Attacking creatures you control have lifelink.

## Reclaiming Vines
{2}{G}{G} — Sorcery — common
Destroy target artifact, enchantment, or land.

## Mindful Biomancer
{1}{G} — Creature — Dryad Druid — 2/2 — common
When this creature enters, you gain 1 life.
{2}{G}: This creature gets +2/+2 until end of turn. Activate only once each turn.

## Blood Frenzy
{1}{R} — Instant — common
Cast this spell only before the combat damage step.
Target attacking or blocking creature gets +4/+0 until end of turn. Destroy that creature at the beginning of the next end step.

## Wandering Champion
{1}{W} — Creature — Human Monk — 3/1 — common
Whenever this creature deals combat damage to a player, if you control a blue or red permanent, you may discard a card. If you do, draw a card.

## Resourceful Defense
{2}{W} — Enchantment — rare
Whenever a permanent you control leaves the battlefield, if it had counters on it, put those counters on target permanent you control.
{4}{W}: Move any number of counters from target permanent you control onto a second target permanent you control.

## Super Combo
{1}{G} — Sorcery — rare
Replicate {2} (When you cast this spell, copy it for each time you paid its replicate cost. You may choose new targets for the copies.)
Target creature you control deals damage equal to its power to target creature an opponent controls.

## Crucible of Worlds
{3} — Artifact — mythic
You may play lands from your graveyard.

## Cantivore
{1}{W}{W} — Creature — Lhurgoyf — */* — rare
Vigilance
Cantivore's power and toughness are each equal to the number of enchantment cards in all graveyards.

## Gang of Devils
{5}{R} — Creature — Devil — 3/3 — uncommon
When this creature dies, it deals 3 damage divided as you choose among one, two, or three targets.

## Squirrel Sanctuary
{G} — Enchantment — uncommon
When this enchantment enters, create a 1/1 green Squirrel creature token.
Whenever a nontoken creature you control dies, you may pay {1}. If you do, return this enchantment to its owner's hand.

## Odric, Master Tactician
{2}{W}{W} — Legendary Creature — Human Soldier — 3/4 — rare
First strike (This creature deals combat damage before creatures without first strike.)
Whenever Odric and at least three other creatures attack, you choose which creatures block this combat and how those creatures block.

## Kindled Heroism
{R} — Instant — common
Target creature gets +1/+0 and gains first strike until end of turn. Scry 1.

## Glorifier of Suffering
{2}{W} — Creature — Vampire Soldier — 3/2 — common
When this creature enters, you may sacrifice another creature or artifact. When you do, put a +1/+1 counter on each of up to two target creatures.

## Biogenic Ooze
{3}{G}{G} — Creature — Ooze — 2/2 — rare
When this creature enters, create a 2/2 green Ooze creature token.
At the beginning of your end step, put a +1/+1 counter on each Ooze you control.
{1}{G}{G}{G}: Create a 2/2 green Ooze creature token.

## Geier Reach Bandit // Vildin-Pack Alpha
{2}{R} — Creature — Human Rogue Werewolf // Creature — Werewolf — 3/2 — uncommon
Haste
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // Whenever a Werewolf you control enters, you may transform it.
At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Idol of Endurance
{2}{W} — Artifact — rare
When this artifact enters, exile all creature cards with mana value 3 or less from your graveyard until this artifact leaves the battlefield.
{1}{W}, {T}: Until end of turn, you may cast a creature spell from among cards exiled with this artifact without paying its mana cost.

## Bretagard Stronghold
(no cost) — Land — uncommon
This land enters tapped.
{T}: Add {G}.
{G}{W}{W}, {T}, Sacrifice this land: Put a +1/+1 counter on each of up to two target creatures you control. They gain vigilance and lifelink until end of turn. Activate only as a sorcery.

## Chancellor of the Dross
{4}{B}{B}{B} — Creature — Phyrexian Vampire — 6/6 — rare
You may reveal this card from your opening hand. If you do, at the beginning of the first upkeep, each opponent loses 3 life, then you gain life equal to the life lost this way.
Flying, lifelink

## Marsh Flitter
{3}{B} — Creature — Faerie Rogue — 1/1 — uncommon
Flying
When this creature enters, create two 1/1 black Goblin Rogue creature tokens.
Sacrifice a Goblin: This creature has base power and toughness 3/3 until end of turn.

## Aether Syphon
{1}{U}{U} — Artifact — uncommon
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
{2}, {T}: Draw a card.
Max speed — Whenever you draw a card, each opponent mills two cards. (Each opponent puts the top two cards of their library into their graveyard.)

## Distant Memories
{2}{U}{U} — Sorcery — rare
Search your library for a card, exile it, then shuffle. Any opponent may have you put that card into your hand. If no player does, you draw three cards.

## Setessan Petitioner
{1}{G}{G} — Creature — Human Druid — 2/2 — uncommon
When this creature enters, you gain life equal to your devotion to green. (Each {G} in the mana costs of permanents you control counts toward your devotion to green.)

## Midnight Oil
{2}{B}{B} — Enchantment — rare
This enchantment enters with seven hour counters on it.
At the beginning of your draw step, draw an additional card and remove two hour counters from this enchantment.
Your maximum hand size is equal to the number of hour counters on this enchantment.
Whenever you discard a card, you lose 1 life.

## Ramosian Rally
{3}{W} — Instant — common
If you control a Plains, you may tap an untapped creature you control rather than pay this spell's mana cost.
Creatures you control get +1/+1 until end of turn.

## Snarling Gorehound
{B} — Creature — Dog — 1/1 — common
Menace
Whenever another creature you control with power 2 or less enters, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Vivisurgeon's Insight
{3}{U}{U} — Sorcery — common
Draw three cards. Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)

## Predator Ooze
{G}{G}{G} — Creature — Ooze — 1/1 — rare
Indestructible (Damage and effects that say "destroy" don't destroy this creature.)
Whenever this creature attacks, put a +1/+1 counter on it.
Whenever a creature dealt damage by this creature this turn dies, put a +1/+1 counter on this creature.

## Don't Move
{3}{W}{W} — Sorcery — mythic
Destroy all tapped creatures. Until your next turn, whenever a creature becomes tapped, destroy it.

## Thoughtpicker Witch
{B} — Creature — Human Wizard — 1/1 — common
{1}, Sacrifice a creature: Look at the top two cards of target opponent's library, then exile one of them.

## Last Kiss
{2}{B} — Instant — common
Last Kiss deals 2 damage to target creature and you gain 2 life.

## Senseless Rage
{1}{R} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets +2/+2.
Madness {1}{R} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Mystic Forge
{4} — Artifact — rare
You may look at the top card of your library any time.
You may cast artifact spells and colorless spells from the top of your library.
{T}, Pay 1 life: Exile the top card of your library.

## Abuelo's Awakening
{X}{3}{W} — Sorcery — rare
Return target artifact or non-Aura enchantment card from your graveyard to the battlefield with X additional +1/+1 counters on it. It's a 1/1 Spirit creature with flying in addition to its other types.

## Bilbo, Fellow Conspirator
{2}{G} — Legendary Creature — Halfling Citizen — 2/3 — rare
If you would create a Food token, instead create a Food token and a Treasure token.

## Cradle to Grave
{1}{B} — Instant — common
Destroy target nonblack creature that entered this turn.

## Snooping Newsie
{U}{B} — Creature — Human Rogue — 2/2 — common
When this creature enters, mill two cards. (Put the top two cards of your library into your graveyard.)
As long as there are five or more mana values among cards in your graveyard, this creature gets +1/+1 and has lifelink.

## Oviya Pashiri, Sage Lifecrafter
{G} — Legendary Creature — Human Artificer — 1/2 — uncommon
{2}{G}, {T}: Create a 1/1 colorless Servo artifact creature token.
{4}{G}, {T}: Create an X/X colorless Construct artifact creature token, where X is the number of creatures you control.

## Saltfield Recluse
{2}{W} — Creature — Human Rebel Cleric — 1/2 — uncommon
{T}: Target creature gets -2/-0 until end of turn.

## Brutal Cathar // Moonrage Brute
{2}{W} — Creature — Human Soldier Werewolf // Creature — Werewolf — 2/2 — rare
Whenever this creature enters or transforms into Brutal Cathar, exile target creature an opponent controls until this creature leaves the battlefield.
Daybound (If a player casts no spells during their own turn, it becomes night next turn.) // First strike
Ward—Pay 3 life.
Nightbound (If a player casts at least two spells during their own turn, it becomes day next turn.)

## Turn Against
{4}{R} — Instant — uncommon
Devoid (This card has no color.)
Gain control of target creature until end of turn. Untap that creature. It gains haste until end of turn.

## Rottenheart Ghoul
{3}{B} — Creature — Zombie — 2/4 — common
When this creature dies, target player discards a card.

## Sublime Epiphany
{4}{U}{U} — Instant — rare
Choose one or more —
• Counter target spell.
• Counter target activated or triggered ability.
• Return target nonland permanent to its owner's hand.
• Create a token that's a copy of target creature you control.
• Target player draws a card.

## Hama Pashar, Ruin Seeker
{1}{W}{U} — Legendary Creature — Human Wizard — 2/3 — uncommon
Room abilities of dungeons you own trigger an additional time.

## Havengul Vampire
{3}{R} — Creature — Vampire — 2/2 — uncommon
Whenever this creature deals combat damage to a player, put a +1/+1 counter on it.
Whenever another creature dies, put a +1/+1 counter on this creature.

## Merciless Executioner
{2}{B} — Creature — Orc Warrior — 3/1 — uncommon
When this creature enters, each player sacrifices a creature of their choice.

## Overrule
{X}{W}{U} — Instant — common
Counter target spell unless its controller pays {X}. You gain X life.

## Mob Justice
{1}{R} — Sorcery — common
Mob Justice deals damage to target player or planeswalker equal to the number of creatures you control.

## Shield-Wall Sentinel
{4} — Artifact Creature — Golem — 1/3 — common
Defender
When this creature enters, you may search your library for a creature card with defender, reveal it, put it into your hand, then shuffle.

## Marang River Prowler
{2}{U} — Creature — Human Rogue — 2/1 — uncommon
This creature can't block and can't be blocked.
You may cast this card from your graveyard as long as you control a black or green permanent.

## Jeering Instigator
{1}{R} — Creature — Goblin Rogue — 2/1 — rare
Morph {2}{R} (You may cast this card face down as a 2/2 creature for {3}. Turn it face up any time for its morph cost.)
When this creature is turned face up, if it's your turn, gain control of another target creature until end of turn. Untap that creature. It gains haste until end of turn.

## Tomebound Lich
{1}{U}{B} — Creature — Zombie Wizard — 1/3 — uncommon
Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)
Lifelink (Damage dealt by this creature also causes you to gain that much life.)
Whenever this creature enters or deals combat damage to a player, draw a card, then discard a card.

## Wrenn and One
(no cost) — Land Planeswalker — Wrenn — rare
+1: Wrenn and One gains "{T}: Add {G}" until your next turn.
−1: Create a 1/1 green Squirrel creature token.
−4: You get an emblem with "At the beginning of your precombat main phase, add {G} for each creature you control."

## Keening Stone
{6} — Artifact — rare
{5}, {T}: Target player mills X cards, where X is the number of cards in that player's graveyard.

## Tormented Pariah // Rampaging Werewolf
{3}{R} — Creature — Human Warrior Werewolf // Creature — Werewolf — 3/2 — common
At the beginning of each upkeep, if no spells were cast last turn, transform this creature. // At the beginning of each upkeep, if a player cast two or more spells last turn, transform this creature.

## Blood Celebrant
{B} — Creature — Human Cleric — 1/1 — common
{B}, Pay 1 life: Add one mana of any color.

## Heiko Yamazaki, the General
{3}{R} — Legendary Creature — Human Samurai — 3/3 — uncommon
Trample
Whenever a Samurai or Warrior you control attacks alone, you may cast target artifact card from your graveyard this turn.

## H.M.S. Bounty, Unlikely Timeship
{4}{U} — Legendary Artifact — Spacecraft — 3/4 — rare
When H.M.S. Bounty enters, you may search your library for a Whale card, reveal it, put it into your hand, then shuffle.
Station
8+ | Flying
Whenever H.M.S. Bounty deals combat damage to a player, draw a card. If you control a Whale and haven't begun an extra turn this game, take an extra turn after this one.

## Scavenger Grounds
(no cost) — Land — Desert — rare
{T}: Add {C}.
{2}, {T}, Sacrifice a Desert: Exile all graveyards.

## Chaos Charm
{R} — Instant — common
Choose one —
• Destroy target Wall.
• Chaos Charm deals 1 damage to target creature.
• Target creature gains haste until end of turn.

## A.I.M. Scientists
{3}{U} — Creature — Human Scientist Villain — 3/3 — common
When this creature enters, it connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)
Basic landcycling {2} ({2}, Discard this card: Search your library for a basic land card, reveal it, put it into your hand, then shuffle.)

## Breeches, Eager Pillager
{2}{R} — Legendary Creature — Goblin Pirate — 3/3 — rare
First strike
Whenever a Pirate you control attacks, choose one that hasn't been chosen this turn —
• Create a Treasure token.
• Target creature can't block this turn.
• Exile the top card of your library. You may play it this turn.

## Friendly Ghost
{3}{W} — Creature — Spirit — 2/4 — common
Flying
When this creature enters, target creature gets +2/+4 until end of turn.

## Warbeast of Gorgoroth
{4}{R} — Creature — Beast — 5/4 — common
Whenever this creature or another creature you control with power 4 or greater dies, amass Orcs 2. (Put two +1/+1 counters on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)

## Archive Arbiter
{6} — Artifact Creature — Sphinx — 4/4 — uncommon
Flying
When this creature enters, choose one —
• Destroy target noncreature, nonland permanent.
• You gain 4 life.

## Raking Claws
{1}{R} — Instant — common
Target creature gains double strike until end of turn.
Cycling {2} ({2}, Discard this card: Draw a card.)

## Markov Retribution
{2}{R} — Sorcery — uncommon
Choose one or both —
• Creatures you control get +1/+0 until end of turn.
• Target Vampire you control deals damage equal to its power to another target creature.

## Dinrova Horror
{4}{U}{B} — Creature — Horror — 4/4 — uncommon
When this creature enters, return target permanent to its owner's hand, then that player discards a card.

## Dragonbroods' Relic
{1}{G} — Artifact — uncommon
{T}, Tap an untapped creature you control: Add one mana of any color.
{3}{W}{U}{B}{R}{G}, Sacrifice this artifact: Create a 4/4 Dragon creature token named Reliquary Dragon that's all colors. It has flying, lifelink, and "When this token enters, it deals 3 damage to any target." Activate only as a sorcery.

## Summon: Ixion
{2}{W} — Enchantment Creature — Saga Unicorn — 3/3 — rare
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I — Aerospark — Exile target creature an opponent controls until this Saga leaves the battlefield.
II, III — Put a +1/+1 counter on each of up to two target creatures you control. You gain 2 life.
First strike

## Sentinel Totem
{1} — Artifact — uncommon
When this artifact enters, scry 1. (Look at the top card of your library. You may put that card on the bottom.)
{T}, Exile this artifact: Exile all graveyards.

## Conspicuous Snoop
{R}{R} — Creature — Goblin Rogue — 2/2 — rare
Play with the top card of your library revealed.
You may cast Goblin spells from the top of your library.
As long as the top card of your library is a Goblin card, this creature has all activated abilities of that card.

## Territorial Hellkite
{2}{R}{R} — Creature — Dragon — 6/5 — rare
Flying, haste
At the beginning of combat on your turn, choose an opponent at random that this creature didn't attack during your last combat. This creature attacks that player this combat if able. If you can't choose an opponent this way, tap this creature.
