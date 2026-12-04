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

## Takeno's Cavalry
{3}{W} — Creature — Human Samurai Archer — 1/1 — common
Bushido 1 (Whenever this creature blocks or becomes blocked, it gets +1/+1 until end of turn.)
{T}: This creature deals 1 damage to target attacking or blocking Spirit.

## Myr Adapter
{3} — Artifact Creature — Myr — 1/1 — common
This creature gets +1/+1 for each Equipment attached to it.

## Kinzu of the Bleak Coven
{4}{B} — Legendary Creature — Phyrexian Vampire — 5/4 — rare
Flying
Whenever another nontoken creature you control dies, you may pay 2 life and exile it. If you do, create a token that's a copy of that creature, except it's 1/1 and has toxic 1. (Players dealt combat damage by it also get a poison counter.)

## Thieving Varmint
{1}{B} — Creature — Varmint — 2/1 — rare
Deathtouch, lifelink
{T}, Pay 1 life: Add two mana of any one color. Spend this mana only to cast spells you don't own.

## Taeko, the Patient Avalanche
{3}{U} — Legendary Creature — Turtle Ninja — 4/5 — mythic
Taeko enters tapped.
Whenever another creature you control leaves the battlefield, if it didn't die, scry 1 and put a +1/+1 counter on Taeko.
Whenever Taeko attacks, you may pay {U/B}. When you do, target attacking creature can't be blocked this turn.

## Lotus Field
(no cost) — Land — rare
Hexproof
This land enters tapped.
When this land enters, sacrifice two lands.
{T}: Add three mana of any one color.

## Progenitor Mimic
{4}{G}{U} — Creature — Shapeshifter — 0/0 — rare
You may have this creature enter as a copy of any creature on the battlefield, except it has "At the beginning of your upkeep, if this creature isn't a token, create a token that's a copy of this creature."

## Architects of Will
{2}{U}{B} — Artifact Creature — Human Wizard — 3/3 — common
When this creature enters, look at the top three cards of target player's library, then put them back in any order.
Cycling {U/B} ({U/B}, Discard this card: Draw a card.)

## Eclipsed Elf
{B/G}{B/G}{B/G} — Creature — Elf Scout — 3/2 — uncommon
When this creature enters, look at the top four cards of your library. You may reveal an Elf, Swamp, or Forest card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Rag Man
{2}{B}{B} — Creature — Human Minion — 2/1 — rare
{B}{B}{B}, {T}: Target opponent reveals their hand and discards a creature card at random. Activate only during your turn.

## Dack Fayden
{1}{U}{R} — Legendary Planeswalker — Dack — mythic
+1: Target player draws two cards, then discards two cards.
−2: Gain control of target artifact.
−6: You get an emblem with "Whenever you cast a spell that targets one or more permanents, gain control of those permanents."

## Fantastic Elasticity
{2}{U} — Sorcery — rare
Choose one —
• Return target nonland permanent to its owner's hand.
• Return target instant or sorcery card from your graveyard to your hand.
Rebound (If you cast this spell from your hand, exile it as it resolves. At the beginning of your next upkeep, you may cast this card from exile without paying its mana cost.)

## Heritage Druid
{G} — Creature — Elf Druid — 1/1 — rare
Tap three untapped Elves you control: Add {G}{G}{G}.

## Opal Titan
{2}{W}{W} — Enchantment — rare
When an opponent casts a creature spell, if this permanent is an enchantment, it becomes a 4/4 Giant creature with protection from each of that spell's colors.

## Jamuraan Lion
{2}{W} — Creature — Cat — 3/1 — common
{W}, {T}: Target creature can't block this turn.

## Doomsday Specter
{2}{U}{B} — Creature — Specter — 2/3 — rare
Flying
When this creature enters, return a blue or black creature you control to its owner's hand.
Whenever this creature deals combat damage to a player, look at that player's hand and choose a card from it. The player discards that card.

## Duress
{B} — Sorcery — common
Target opponent reveals their hand. You choose a noncreature, nonland card from it. That player discards that card.

## Dimensional Exile
{1}{W} — Enchantment — Aura — uncommon
Enchant basic land you control
When this Aura enters, exile target creature an opponent controls until this Aura leaves the battlefield.

## Eldritch Immunity
{C} — Kindred Instant — Eldrazi — rare
Target creature you control gains protection from each color until end of turn.
Overload {4}{C} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Phenomenon Investigators
{2}{U}{B} — Creature — Human Detective — 3/4 — rare
As this creature enters, choose Believe or Doubt.
• Believe — Whenever a nontoken creature you control dies, create a 2/2 black Horror enchantment creature token.
• Doubt — At the beginning of your end step, you may return a nonland permanent you own to your hand. If you do, draw a card.

## Thalia's Lancers
{3}{W}{W} — Creature — Human Knight — 4/4 — rare
First strike
When this creature enters, you may search your library for a legendary card, reveal it, put it into your hand, then shuffle.

## Momentum Breaker
{1}{B} — Enchantment — uncommon
Start your engines! (If you have no speed, it starts at 1. It increases once on each of your turns when an opponent loses life. Max speed is 4.)
When this enchantment enters, each opponent sacrifices a creature or Vehicle of their choice. Each opponent who can't discards a card.
{2}, Sacrifice this enchantment: You gain life equal to your speed.

## Saheeli, the Sun's Brilliance
{U}{R} — Legendary Creature — Human Artificer — 2/2 — mythic
{U}{R}, {T}: Create a token that's a copy of another target creature or artifact you control, except it's an artifact in addition to its other types. It gains haste. Sacrifice it at the beginning of the next end step.

## The Destined White Mage
{2}{W} — Legendary Creature — Human Cleric — 2/3 — rare
Lifelink
{W}, {T}: Another target creature you control gains lifelink until end of turn.
Whenever you gain life, put a +1/+1 counter on target creature you control. If you have a full party, put three +1/+1 counters on that creature instead.

## Hydroelectric Specimen // Hydroelectric Laboratory
{2}{U} — Creature — Weird // Land — 1/4 — uncommon
Flash
When this creature enters, you may change the target of target instant or sorcery spell with a single target to this creature. // As this land enters, you may pay 3 life. If you don't, it enters tapped.
{T}: Add {U}.

## Ral's Dispersal
{3}{U}{U} — Instant — rare
Return target creature to its owner's hand. You may search your library and/or graveyard for a card named Ral, Caller of Storms, reveal it, and put it into your hand. If you search your library this way, shuffle.

## Refurbish
{3}{W} — Sorcery — uncommon
Return target artifact card from your graveyard to the battlefield.

## Raphael, Tag Team Tough
{4}{R}{R} — Legendary Creature — Mutant Ninja Turtle — 5/6 — mythic
Menace (This creature can't be blocked except by two or more creatures.)
Whenever Raphael deals combat damage to a player for the first time each turn, untap all attacking creatures. After this combat phase, there is an additional combat phase.

## Vertigo Spawn
{1}{U} — Creature — Illusion — 0/3 — uncommon
Defender
Whenever this creature blocks a creature, tap that creature. That creature doesn't untap during its controller's next untap step.

## Kagemaro's Clutch
{3}{B} — Enchantment — Aura — common
Enchant creature
Enchanted creature gets -X/-X, where X is the number of cards in your hand.

## Glint Hawk Idol
{2} — Artifact — common
Whenever another artifact you control enters, you may have this artifact become a 2/2 Bird artifact creature with flying until end of turn.
{W}: This artifact becomes a 2/2 Bird artifact creature with flying until end of turn.

## Sunbathing Rootwalla
{1}{G} — Creature — Lizard — 2/2 — common
Domain — {3}{G}: Until end of turn, this creature gets +1/+1 for each basic land type among lands you control. Activate only once each turn.

## Sample Collector
{2}{G} — Creature — Troll Detective — 2/3 — uncommon
Whenever this creature attacks, you may collect evidence 3. When you do, put a +1/+1 counter on target creature you control. (To collect evidence 3, exile cards with total mana value 3 or greater from your graveyard.)

## Chandra, Flameshaper
{5}{R}{R} — Legendary Planeswalker — Chandra — mythic
+2: Add {R}{R}{R}. Exile the top three cards of your library. Choose one. You may play that card this turn.
+1: Create a token that's a copy of target creature you control, except it has haste and "At the beginning of the end step, sacrifice this token."
−4: Chandra deals 8 damage divided as you choose among any number of target creatures and/or planeswalkers.

## Cori-Steel Cutter
{1}{R} — Artifact — Equipment — rare
Equipped creature gets +1/+1 and has trample and haste.
Flurry — Whenever you cast your second spell each turn, create a 1/1 white Monk creature token with prowess. You may attach this Equipment to it. (Whenever you cast a noncreature spell, the token gets +1/+1 until end of turn.)
Equip {1}{R}

## Sea Troll
{2}{U} — Creature — Troll — 2/1 — uncommon
{U}: Regenerate this creature. Activate only if this creature blocked or was blocked by a blue creature this turn.

## Terrarion
{1} — Artifact — common
This artifact enters tapped.
{2}, {T}, Sacrifice this artifact: Add two mana in any combination of colors.
When this artifact is put into a graveyard from the battlefield, draw a card.

## Dire Mimic
{2} — Artifact — Treasure — common
Flash
{T}, Sacrifice this artifact: Add one mana of any color.
{3}: This artifact becomes a Shapeshifter artifact creature with base power and toughness 5/5 until end of turn.

## Ashiok, Sculptor of Fears
{4}{U}{B} — Legendary Planeswalker — Ashiok — mythic
+2: Draw a card. Each player mills two cards.
−5: Put target creature card from a graveyard onto the battlefield under your control.
−11: Gain control of all creatures target opponent controls.

## Ninja of the Hand
{2}{B} — Creature — Human Ninja Villain — 2/2 — common
Deathtouch
Power-up — {4}{B}: Each opponent discards a card. Put a +1/+1 counter on this creature. (Activate each power-up ability only once. Reduce the cost by its mana cost if it entered this turn.)

## One with Nature
{G} — Enchantment — Aura — uncommon
Enchant creature
Whenever enchanted creature deals combat damage to a player, you may search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.

## Lumberknot
{2}{G}{G} — Creature — Treefolk — 1/1 — uncommon
Hexproof (This creature can't be the target of spells or abilities your opponents control.)
Whenever a creature dies, put a +1/+1 counter on this creature.

## Careening Mine Cart
{3} — Artifact — Vehicle — 3/3 — uncommon
Whenever this Vehicle attacks, create a Treasure token. (It's an artifact with "{T}, Sacrifice this token: Add one mana of any color.")
Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)

## Tenacious Dead
{B} — Creature — Skeleton Warrior — 1/1 — uncommon
When this creature dies, you may pay {1}{B}. If you do, return it to the battlefield tapped under its owner's control.

## Psychotic Haze
{2}{B}{B} — Instant — common
Psychotic Haze deals 1 damage to each creature and each player.
Madness {1}{B} (If you discard this card, discard it into exile. When you do, cast it for its madness cost or put it into your graveyard.)

## Rhonas's Last Stand
{G}{G} — Sorcery — rare
Create a 5/4 green Snake creature token. Lands you control don't untap during your next untap step.

## The Destruction of Praxis
{3}{B}{B} — Sorcery — rare
Strange new worlds — All creatures get -X/-X until end of turn, where X is the number of differently named lands you control. If X is 6 or more, create two 2/1 red Klingon Warrior creature tokens with haste.

## Viscid Lemures
{4}{B} — Creature — Spirit — 4/3 — common
{0}: This creature gets -1/-0 and gains swampwalk until end of turn. (It can't be blocked as long as defending player controls a Swamp.)

## Nectar Faerie
{1}{B} — Creature — Faerie Wizard — 1/1 — uncommon
Flying
{B}, {T}: Target Faerie or Elf gains lifelink until end of turn. (Damage dealt by the creature also causes its controller to gain that much life.)

## Bloodtithe Collector
{4}{B} — Creature — Vampire Noble — 3/4 — uncommon
Flying
When this creature enters, if an opponent lost life this turn, each opponent discards a card.

## Synchronized Charge
{1}{G} — Sorcery — uncommon
Distribute two +1/+1 counters among one or two target creatures you control. Creatures you control with counters on them gain vigilance and trample until end of turn.
Harmonize {4}{G} (You may cast this card from your graveyard for its harmonize cost. You may tap a creature you control to reduce that cost by {X}, where X is its power. Then exile this spell.)

## Vraska, the Silencer
{1}{B}{G} — Legendary Creature — Gorgon Assassin — 3/3 — mythic
Deathtouch
Whenever a nontoken creature an opponent controls dies, you may pay {1}. If you do, return that card to the battlefield tapped under your control. It's a Treasure artifact with "{T}, Sacrifice this artifact: Add one mana of any color," and it loses all other card types.

## Faceless Devourer
{2}{B} — Creature — Nightmare Horror — 2/1 — uncommon
Shadow (This creature can block or be blocked by only creatures with shadow.)
When this creature enters, exile another target creature with shadow.
When this creature leaves the battlefield, return the exiled card to the battlefield under its owner's control.

## Flesh // Blood
{3}{B}{G} // {R}{G} — Sorcery // Sorcery — rare
Exile target creature card from a graveyard. Put X +1/+1 counters on target creature, where X is the power of the card you exiled.
Fuse (You may cast one or both halves of this card from your hand.) // Target creature you control deals damage equal to its power to any target.
Fuse (You may cast one or both halves of this card from your hand.)

## Frenzied Saddlebrute
{4}{R} — Creature — Orc Warrior — 5/4 — uncommon
Haste
All creatures can attack your opponents and planeswalkers your opponents control as though those creatures had haste.

## Pollen Lullaby
{1}{W} — Instant — uncommon
Prevent all combat damage that would be dealt this turn. Clash with an opponent. If you win, creatures that player controls don't untap during the player's next untap step. (Each clashing player reveals the top card of their library, then puts that card on their choice of the top or bottom. A player wins if their card had a greater mana value.)

## Mindwrack Harpy
{3}{B} — Enchantment Creature — Harpy — 3/2 — common
Flying
At the beginning of combat on your turn, each player mills three cards.

## Baylen, the Haymaker
{R}{G}{W} — Legendary Creature — Rabbit Warrior — 4/3 — rare
Tap two untapped tokens you control: Add one mana of any color.
Tap three untapped tokens you control: Draw a card.
Tap four untapped tokens you control: Put three +1/+1 counters on Baylen. It gains trample until end of turn.

## Inspiration
{3}{U} — Instant — common
Target player draws two cards.

## Midgar, City of Mako // Reactor Raid
{2}{B} — Land — Town // Sorcery — Adventure — rare
This land enters tapped.
{T}: Add {B}. // You may sacrifice an artifact or creature. If you do, draw two cards. (Then exile this card. You may play the land later from exile.)

## Drannith Healer
{1}{W} — Creature — Human Cleric — 2/2 — common
Whenever you cycle another card, you gain 1 life.
Cycling {1} ({1}, Discard this card: Draw a card.)

## Codespell Cleric
{W} — Creature — Human Cleric — 1/1 — common
Vigilance
When this creature enters, if it was the second spell you cast this turn, put a +1/+1 counter on target creature.

## Sunset Saboteur
{1}{B} — Creature — Human Rogue — 4/1 — rare
Menace
Ward—Discard a card.
Whenever this creature attacks, put a +1/+1 counter on target creature an opponent controls.

## Everlasting Torment
{2}{B/R} — Enchantment — rare
Players can't gain life.
Damage can't be prevented.
All damage is dealt as though its source had wither. (A source with wither deals damage to creatures in the form of -1/-1 counters.)

## Glint Raker
{3}{U} — Creature — Drake — 1/3 — rare
Flying
This creature gets +X/+0, where X is the greatest mana value among artifacts you control.
Whenever this creature deals combat damage to a player, you may reveal that many cards from the top of your library. Put an artifact card revealed this way into your hand and the rest into your graveyard.

## Sage of Days
{2}{U} — Creature — Human Wizard — 3/2 — common
When this creature enters, look at the top three cards of your library. You may put one of those cards back on top of your library. Put the rest into your graveyard.

## Witch's Mark
{1}{R} — Sorcery — common
You may discard a card. If you do, draw two cards.
Create a Wicked Role token attached to up to one target creature you control. (If you control another Role on it, put that one into the graveyard. Enchanted creature gets +1/+1. When this token is put into a graveyard, each opponent loses 1 life.)

## Stormwing Entity
{3}{U}{U} — Creature — Elemental — 3/3 — rare
This spell costs {2}{U} less to cast if you've cast an instant or sorcery spell this turn.
Flying
Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)
When this creature enters, scry 2.

## Alania's Pathmaker
{3}{R} — Creature — Otter Wizard — 4/2 — common
When this creature enters, exile the top card of your library. Until the end of your next turn, you may play that card.

## Wanderwine Prophets
{4}{U}{U} — Creature — Merfolk Wizard — 4/4 — rare
Champion a Merfolk (When this enters, sacrifice it unless you exile another Merfolk you control. When this leaves the battlefield, that card returns to the battlefield.)
Whenever this creature deals combat damage to a player, you may sacrifice a Merfolk. If you do, take an extra turn after this one.

## Ripjaw Raptor
{2}{G}{G} — Creature — Dinosaur — 4/5 — rare
Enrage — Whenever this creature is dealt damage, draw a card.

## Knight of Sorrows
{4}{W} — Creature — Human Knight — 3/3 — common
This creature can block an additional creature each combat.
Afterlife 1 (When this creature dies, create a 1/1 white and black Spirit creature token with flying.)

## Vraska, Scheming Gorgon
{4}{B}{B} — Legendary Planeswalker — Vraska — mythic
+2: Creatures you control get +1/+0 until end of turn.
−3: Destroy target creature.
−10: Until end of turn, creatures you control gain deathtouch and "Whenever this creature deals damage to an opponent, that player loses the game."

## Ob Nixilis, Captive Kingpin
{2}{B}{R} — Legendary Creature — Demon — 4/3 — mythic
Flying, trample
Whenever one or more opponents each lose exactly 1 life, put a +1/+1 counter on Ob Nixilis. Exile the top card of your library. Until your next end step, you may play that card.

## Flame Jab
{R} — Sorcery — uncommon
Flame Jab deals 1 damage to any target.
Retrace (You may cast this card from your graveyard by discarding a land card in addition to paying its other costs.)

## Sporeweb Weaver
{2}{G} — Creature — Spider — 1/4 — rare
Reach, hexproof from blue
Whenever this creature is dealt damage, you gain 1 life and create a 1/1 green Saproling creature token.

## Field of Ruin
(no cost) — Land — uncommon
{T}: Add {C}.
{2}, {T}, Sacrifice this land: Destroy target nonbasic land an opponent controls. Each player searches their library for a basic land card, puts it onto the battlefield, then shuffles.

## Narset, Jeskai Waymaster
{U}{R}{W} — Legendary Creature — Human Monk — 3/4 — rare
At the beginning of your end step, you may discard your hand. If you do, draw cards equal to the number of spells you've cast this turn.

## Watcher of Hours
{5}{U} — Creature — Sphinx — 6/6 — rare
Flying, ward {3}
Whenever you remove a time counter from this card while it's exiled, surveil 1.
Suspend 6—{1}{U} (Rather than cast this card from your hand, you may pay {1}{U} and exile it with six time counters on it. At the beginning of your upkeep, remove a time counter. When the last is removed, you may cast it without paying its mana cost. It has haste.)

## Ulrich's Kindred
{2}{R} — Creature — Wolf — 3/2 — uncommon
Trample
{3}{G}: Target attacking Wolf or Werewolf gains indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it.)

## Halo Fountain
{2}{W} — Artifact — mythic
{W}, {T}, Untap a tapped creature you control: Create a 1/1 green and white Citizen creature token.
{W}{W}, {T}, Untap two tapped creatures you control: Draw a card.
{W}{W}{W}{W}{W}, {T}, Untap fifteen tapped creatures you control: You win the game.

## Blockbuster
{3}{R}{R} — Enchantment — uncommon
{1}{R}, Sacrifice this enchantment: It deals 3 damage to each tapped creature and each player.

## Sarpadian Empires, Vol. VII
{3} — Artifact — Book — rare
As this artifact enters, choose white Citizen, blue Camarid, black Thrull, red Goblin, or green Saproling.
{3}, {T}: Create a 1/1 creature token of the chosen color and type.

## Quick-Draw Dagger
{3} — Artifact — Equipment — common
Flash
When this Equipment enters, attach it to target creature you control. That creature gains first strike until end of turn.
Equipped creature gets +1/+1.
Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)

## Snare Tactician
{2}{W} — Creature — Human Soldier — 2/3 — common
Whenever you cycle a card, tap target creature an opponent controls.

## Crosis's Charm
{U}{B}{R} — Instant — uncommon
Choose one —
• Return target permanent to its owner's hand.
• Destroy target nonblack creature. It can't be regenerated.
• Destroy target artifact.

## Luminous Bonds
{2}{W} — Enchantment — Aura — common
Enchant creature
Enchanted creature can't attack or block.

## Bristlebane Battler
{1}{G} — Creature — Kithkin Soldier — 6/6 — rare
Trample, ward {2}
This creature enters with five -1/-1 counters on it.
Whenever another creature you control enters while this creature has a -1/-1 counter on it, remove a -1/-1 counter from this creature.

## Corpses of the Lost
{2}{B} — Enchantment — rare
Skeletons you control get +1/+0 and have haste.
When this enchantment enters, create a 2/2 black Skeleton Pirate creature token.
At the beginning of your end step, if you descended this turn, you may pay 1 life. If you do, return this enchantment to its owner's hand. (You descended if a permanent card was put into your graveyard from anywhere.)

## Rite of Renewal
{3}{G} — Sorcery — uncommon
Return up to two target permanent cards from your graveyard to your hand. Target player shuffles up to four target cards from their graveyard into their library. Exile Rite of Renewal.

## Arborback Stomper
{3}{G}{G} — Creature — Beast — 5/4 — uncommon
Trample
When this creature enters, you gain 5 life.

## Uro, Titan of Nature's Wrath
{1}{G}{U} — Legendary Creature — Elder Giant — 6/6 — mythic
When Uro enters, sacrifice it unless it escaped.
Whenever Uro enters or attacks, you gain 3 life and draw a card, then you may put a land card from your hand onto the battlefield.
Escape—{G}{G}{U}{U}, Exile five other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)

## Sundial of the Infinite
{2} — Artifact — rare
{1}, {T}: End the turn. Activate only during your turn. (Exile all spells and abilities from the stack. Discard down to your maximum hand size. Damage wears off, and "this turn" and "until end of turn" effects end.)

## Path of Anger's Flame
{2}{R} — Instant — Arcane — common
Creatures you control get +2/+0 until end of turn.

## Person of Interest
{3}{R} — Creature — Human Rogue — 2/2 — common
When this creature enters, suspect it. Create a 2/2 white and blue Detective creature token. (A suspected creature has menace and can't block.)

## Oracle of Dust
{4}{U} — Creature — Eldrazi Processor — 3/5 — common
Devoid (This card has no color.)
{2}, Put a card an opponent owns from exile into that player's graveyard: Draw a card, then discard a card.

## Merfolk Sovereign
{1}{U}{U} — Creature — Merfolk Noble — 2/2 — rare
Other Merfolk creatures you control get +1/+1.
{T}: Target Merfolk creature can't be blocked this turn.

## Harsh Sustenance
{1}{W}{B} — Instant — common
Harsh Sustenance deals X damage to any target and you gain X life, where X is the number of creatures you control.

## Purging Stormbrood // Absorb Essence
{4}{B} // {1}{W} — Creature — Dragon // Instant — Omen — 4/4 — uncommon
Flying
Ward—Pay 2 life.
When this creature enters, remove all counters from up to one target creature. // Target creature gets +2/+2 and gains lifelink and hexproof until end of turn. (Then shuffle this card into its owner's library.)

## Aerid Konstrari
{1}{R}{G}{G} — Legendary Creature — Elder Sphinx — 5/4 — mythic
Flying
When Aerid Konstrari enters or dies, create a Heartwood token. (It's a red and green artifact with "{T}: Add {R} or {G}.")
{6}: Create a Heartwood token. Then Aerid Konstrari gets +X/+0 until end of turn, where X is the number of artifacts you control.

## Gilt-Leaf's Embrace
{2}{G} — Enchantment — Aura — common
Flash
Enchant creature
When this Aura enters, enchanted creature gains trample and indestructible until end of turn. (Damage and effects that say "destroy" don't destroy it. If its toughness is 0 or less, it still dies.)
Enchanted creature gets +2/+0.

## Mitotic Manipulation
{1}{U}{U} — Sorcery — rare
Look at the top seven cards of your library. You may put one of those cards onto the battlefield if it has the same name as a permanent. Put the rest on the bottom of your library in any order.

## Phyrexian Gargantua
{4}{B}{B} — Creature — Phyrexian Horror — 4/4 — common
When this creature enters, you draw two cards and you lose 2 life.

## Venture Forth
{3}{G} — Sorcery — rare
Exile cards from the top of your library until you exile a land card. Put that card onto the battlefield and the rest on the bottom of your library in a random order. Exile Venture Forth with three time counters on it.
Suspend 3—{1}{G}

## Tidehollow Sculler
{W}{B} — Artifact Creature — Zombie — 2/2 — uncommon
When this creature enters, target opponent reveals their hand and you choose a nonland card from it. Exile that card.
When this creature leaves the battlefield, return the exiled card to its owner's hand.

## Flowstone Kavu
{2}{R} — Creature — Kavu — 2/3 — common
Menace (This creature can't be blocked except by two or more creatures.)
{R}: This creature gets +1/-1 until end of turn.

## Glacier Godmaw
{5}{G}{G} — Creature — Leviathan — 6/6 — uncommon
Trample
When this creature enters, create a Lander token. (It's an artifact with "{2}, {T}, Sacrifice this token: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.")
Landfall — Whenever a land you control enters, creatures you control get +1/+1 and gain vigilance and haste until end of turn.

## Walltop Sentries
{2}{G} — Creature — Human Soldier Ally — 2/3 — common
Reach, deathtouch
When this creature dies, if there's a Lesson card in your graveyard, you gain 2 life.

## Gavony Silversmith
{3}{W} — Creature — Human Soldier — 2/3 — common
When this creature enters, put a +1/+1 counter on each of up to two target creatures.

## Go for the Throat
{1}{B} — Instant — uncommon
Destroy target nonartifact creature.

## Conquest Mission
{2}{W} — Enchantment — uncommon
Whenever a nontoken artifact you control enters, put a quest counter on this enchantment. Create a 1/1 colorless Borg artifact creature token. If this enchantment has six or more quest counters on it, create two of those tokens instead.

## Boggart Harbinger
{2}{B} — Creature — Goblin Shaman — 2/1 — uncommon
When this creature enters, you may search your library for a Goblin card, reveal it, then shuffle and put that card on top.

## Scorn-Blade Berserker
{B} — Creature — Human Berserker — 0/1 — uncommon
Backup 1 (When this creature enters, put a +1/+1 counter on target creature. If that's another creature, it gains the following ability until end of turn.)
{1}, Sacrifice this creature: Draw a card.

## Doomfall
{2}{B} — Sorcery — uncommon
Choose one —
• Target opponent exiles a creature they control.
• Target opponent reveals their hand. You choose a nonland card from it. Exile that card.

## Talisman of Hierarchy
{2} — Artifact — uncommon
{T}: Add {C}.
{T}: Add {W} or {B}. This artifact deals 1 damage to you.

## The Capitoline Triad
{10} — Legendary Creature — God Artificer — 7/7 — mythic
Those Who Came Before — This spell costs {1} less to cast for each historic card in your graveyard. (Artifacts, legendaries, and Sagas are historic.)
Exile any number of historic cards from your graveyard with total mana value 30 or greater: You get an emblem with "Creatures you control have base power and toughness 9/9."

## Skeletal Changeling
{1}{B} — Creature — Shapeshifter — 1/1 — common
Changeling (This card is every creature type.)
{1}{B}: Regenerate this creature.

## Christine Chapel, Combat Medic
{3}{G} — Legendary Creature — Human Doctor — 2/2 — rare
Strange new worlds — When Christine Chapel enters, you gain life equal to the number of differently named lands you control.
Whenever you gain life, put two +1/+1 counters on Christine Chapel.

## Tilonalli's Knight
{1}{R} — Creature — Human Knight — 2/2 — common
Whenever this creature attacks, if you control a Dinosaur, this creature gets +1/+1 until end of turn.

## Brotherhood Vertibird
{3} — Artifact — Vehicle — */4 — rare
Flying
Brotherhood Vertibird's power is equal to the number of artifacts you control.
Crew 2 (Tap any number of creatures you control with total power 2 or greater: This Vehicle becomes an artifact creature until end of turn.)

## Glint
{1}{U} — Instant — common
Target creature you control gets +0/+3 and gains hexproof until end of turn. (It can't be the target of spells or abilities your opponents control.)

## Creeping Bloodsucker
{1}{B} — Creature — Vampire — 1/2 — common
At the beginning of your upkeep, this creature deals 1 damage to each opponent. You gain life equal to the damage dealt this way.

## Wharf Infiltrator
{1}{U} — Creature — Human Horror — 1/1 — rare
Skulk (This creature can't be blocked by creatures with greater power.)
Whenever this creature deals combat damage to a player, you may draw a card. If you do, discard a card.
Whenever you discard a creature card, you may pay {2}. If you do, create a 3/2 colorless Eldrazi Horror creature token.

## Doran, Besieged by Time
{1}{W}{B}{G} — Legendary Creature — Treefolk Druid — 0/5 — rare
Each creature spell you cast with toughness greater than its power costs {1} less to cast.
Whenever a creature you control attacks or blocks, it gets +X/+X until end of turn, where X is the difference between its power and toughness.

## Scorchwalker
{3}{R} — Creature — Elemental — 5/1 — common
Bloodrush — {1}{R}{R}, Discard this card: Target attacking creature gets +5/+1 until end of turn.

## Sorin, Lord of Innistrad
{2}{W}{B} — Legendary Planeswalker — Sorin — mythic
+1: Create a 1/1 black Vampire creature token with lifelink.
−2: You get an emblem with "Creatures you control get +1/+0."
−6: Destroy up to three target creatures and/or other planeswalkers. Return each card put into a graveyard this way to the battlefield under your control.

## Guff Rewrites History
{2}{R} — Instant — rare
For each player, choose target nonenchantment, nonland permanent that player controls. Those permanents' owners shuffle them into their libraries. Each player who controlled one of those permanents exiles cards from the top of their library until they exile a nonland card, then puts the rest on the bottom of their library in a random order. Each player may cast the nonland card they exiled without paying its mana cost.

## Wishmonger
{3}{W} — Creature — Unicorn Monger — 3/3 — uncommon
{2}: Target creature gains protection from the color of its controller's choice until end of turn. Any player may activate this ability.

## Migloz, Maze Crusher
{1}{R}{G} — Legendary Creature — Phyrexian Beast — 4/4 — rare
Migloz enters with five oil counters on it.
{1}, Remove an oil counter from Migloz: It gains vigilance and menace until end of turn.
{2}, Remove two oil counters from Migloz: It gets +2/+2 until end of turn.
{3}, Remove three oil counters from Migloz: Destroy target artifact or enchantment.

## Titan's Presence
{3} — Instant — uncommon
As an additional cost to cast this spell, reveal a colorless creature card from your hand.
Exile target creature if its power is less than or equal to the revealed card's power.

## True Ancestry
{1}{G} — Sorcery — Lesson — uncommon
Return up to one target permanent card from your graveyard to your hand.
Create a Clue token. (It's an artifact with "{2}, Sacrifice this token: Draw a card.")

## Flooded Shoreline
{U}{U} — Enchantment — rare
{U}{U}, Return two Islands you control to their owner's hand: Return target creature to its owner's hand.

## Throw from the Saddle
{1}{G} — Sorcery — common
Target creature you control gets +1/+1 until end of turn. Put a +1/+1 counter on it instead if it's a Mount. Then it deals damage equal to its power to target creature you don't control.

## Bladewing's Thrall
{2}{B}{B} — Creature — Zombie — 3/3 — uncommon
This creature has flying as long as you control a Dragon.
When a Dragon enters, you may return this card from your graveyard to the battlefield.

## Me, the Immortal
{2}{G}{U}{R} — Legendary Creature — Human Rogue — 3/3 — rare
At the beginning of combat on your turn, put your choice of a +1/+1, first strike, vigilance, or menace counter on Me.
Counters remain on Me as it moves to any zone other than a player's hand or library.
You may cast this card from your graveyard by discarding two cards in addition to paying its other costs.

## Stinkweed Imp
{2}{B} — Creature — Imp — 1/2 — common
Flying
Whenever this creature deals combat damage to a creature, destroy that creature.
Dredge 5 (If you would draw a card, you may mill five cards instead. If you do, return this card from your graveyard to your hand.)

## Samite Pilgrim
{1}{W} — Creature — Human Cleric — 1/1 — common
Domain — {T}: Prevent the next X damage that would be dealt to target creature this turn, where X is the number of basic land types among lands you control.

## Reverse Engineer
{3}{U}{U} — Sorcery — common
Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.)
Draw three cards.

## Bearer of Silence
{1}{B} — Creature — Eldrazi — 2/1 — rare
Devoid (This card has no color.)
When you cast this spell, you may pay {1}{C}. If you do, target opponent sacrifices a creature. ({C} represents colorless mana.)
Flying
This creature can't block.

## Bubble Matrix
{4} — Artifact — rare
Prevent all damage that would be dealt to creatures.

## Witch-king of Angmar
{3}{B}{B} — Legendary Creature — Wraith Noble — 5/3 — mythic
Flying
Whenever one or more creatures deal combat damage to you, each opponent sacrifices a creature of their choice that dealt combat damage to you this turn. The Ring tempts you.
Discard a card: Witch-king of Angmar gains indestructible until end of turn. Tap him.

## Gruesome Discovery
{2}{B}{B} — Sorcery — common
Target player discards two cards.
Morbid — If a creature died this turn, instead that player reveals their hand, you choose two cards from it, then that player discards those cards.

## Silvergill Peddler
{2}{U} — Creature — Merfolk Citizen — 2/3 — common
Whenever this creature becomes tapped, draw a card, then discard a card.

## Infesting Radroach
{2}{B} — Creature — Insect Mutant — 2/2 — uncommon
Flying
This creature can't block.
Whenever this creature deals combat damage to a player, they get that many rad counters.
Whenever an opponent mills a nonland card, if this creature is in your graveyard, you may return it to your hand.

## Drainpipe Vermin
{B} — Creature — Rat — 1/1 — common
When this creature dies, you may pay {B}. If you do, target player discards a card.

## Kenrith's Transformation
{1}{G} — Enchantment — Aura — uncommon
Enchant creature
When this Aura enters, draw a card.
Enchanted creature loses all abilities and is a green Elk creature with base power and toughness 3/3. (It loses all other card types and creature types.)

## Momir Vig, Simic Visionary
{3}{G}{U} — Legendary Creature — Elf Wizard — 2/2 — rare
Whenever you cast a green creature spell, you may search your library for a creature card, reveal it, then shuffle and put that card on top.
Whenever you cast a blue creature spell, reveal the top card of your library. If it's a creature card, put that card into your hand.

## Scrawling Crawler
{3} — Artifact Creature — Phyrexian Construct — 3/2 — rare
At the beginning of your upkeep, each player draws a card.
Whenever an opponent draws a card, that player loses 1 life.

## Landroval, Horizon Witness
{4}{W} — Legendary Creature — Bird Noble — 3/4 — uncommon
Flying
Whenever two or more creatures you control attack a player, target attacking creature without flying gains flying until end of turn.

## Goliath, Mass Manipulator
{1}{G} — Legendary Creature — Human Scientist Hero — 2/2 — uncommon
Reach (This creature can block creatures with flying.)
Power-up — {4}{G}: Put two +1/+1 counters on Goliath. Then draw a card for each creature you control with power 4 or greater. (Activate each power-up ability only once. Reduce the cost by his mana cost if he entered this turn.)

## Sazh's Chocobo
{G} — Creature — Bird — 0/1 — uncommon
Landfall — Whenever a land you control enters, put a +1/+1 counter on this creature.

## Yellowjacket, Heartless Marauder
{1}{B} — Legendary Creature — Human Rogue Villain — 1/2 — uncommon
Flying
Whenever another Villain you control enters, Yellowjacket gets +1/+0 and gains lifelink until end of turn.

## Yoke of the Damned
{1}{B} — Enchantment — Aura — common
Enchant creature
When a creature dies, destroy enchanted creature.

## Nyx-Fleece Ram
{1}{W} — Enchantment Creature — Sheep — 0/5 — uncommon
At the beginning of your upkeep, you gain 1 life.

## Unsettled Mariner
{W}{U} — Creature — Shapeshifter — 2/2 — rare
Changeling (This card is every creature type.)
Whenever you or a permanent you control becomes the target of a spell or ability an opponent controls, counter that spell or ability unless its controller pays {1}.

## Sanguine Glorifier
{3}{W} — Creature — Vampire Cleric — 3/3 — common
When this creature enters, put a +1/+1 counter on another target Vampire you control.

## Keldon Champion
{2}{R}{R} — Creature — Human Barbarian — 3/2 — uncommon
Haste
Echo {2}{R}{R} (At the beginning of your upkeep, if this came under your control since the beginning of your last upkeep, sacrifice it unless you pay its echo cost.)
When this creature enters, it deals 3 damage to target player or planeswalker.

## Noble Purpose
{3}{W}{W} — Enchantment — rare
Whenever a creature you control deals combat damage, you gain that much life.

## Lava Zombie
{1}{B}{R} — Creature — Zombie — 4/3 — common
When this creature enters, return a black or red creature you control to its owner's hand.
{2}: This creature gets +1/+0 until end of turn.

## Lost in the Maze
{X}{U}{U} — Enchantment — rare
Flash
When this enchantment enters, tap X target creatures. Put a stun counter on each of those creatures you don't control. (If a permanent with a stun counter would become untapped, remove one from it instead.)
Tapped creatures you control have hexproof.

## Meteorite
{5} — Artifact — common
When this artifact enters, it deals 2 damage to any target.
{T}: Add one mana of any color.

## Triumph of Ferocity
{2}{G} — Enchantment — uncommon
At the beginning of your upkeep, draw a card if you control the creature with the greatest power or tied for the greatest power.

## Tiger Claws
{2}{G} — Enchantment — Aura — common
Flash
Enchant creature
Enchanted creature gets +1/+1 and has trample.

## Tahngarth's Rage
{R} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature gets +3/+0 as long as it's attacking. Otherwise, it gets -2/-1.

## Lupinflower Village
(no cost) — Land — uncommon
{T}: Add {C}.
{T}: Add {W}. Spend this mana only to cast a creature spell.
{1}{W}, {T}, Sacrifice this land: Look at the top six cards of your library. You may reveal a Bat, Bird, Mouse, or Rabbit card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Caller of the Hunt
{2}{G} — Creature — Human — */* — rare
As an additional cost to cast this spell, choose a creature type.
Caller of the Hunt's power and toughness are each equal to the number of creatures of the chosen type on the battlefield.

## Words of Worship
{2}{W} — Enchantment — rare
{1}: The next time you would draw a card this turn, you gain 5 life instead.

## Mage's Guile
{1}{U} — Instant — common
Target creature gains shroud until end of turn. (It can't be the target of spells or abilities.)
Cycling {U} ({U}, Discard this card: Draw a card.)

## Twisted Spider-Clone
{3}{G} — Creature — Spider Human — 4/4 — common
When this creature enters, put a +1/+1 counter on each creature you control with a +1/+1 counter on it.

## Bearded Axe
{2}{R} — Artifact — Equipment — uncommon
Equipped creature gets +1/+1 for each Dwarf, Equipment, and/or Vehicle you control.
Equip {2}

## Ant-Man's Army
{2}{G} — Creature — Insect — 3/2 — common
When this creature enters, create a Food token or a Treasure token. (A Food token is an artifact with "{2}, {T}, Sacrifice this token: You gain 3 life." A Treasure token is an artifact with "{T}, Sacrifice this token: Add one mana of any color.")

## Time of Ice
{3}{U} — Enchantment — Saga — uncommon
(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)
I, II — Tap target creature an opponent controls. It doesn't untap during its controller's untap step for as long as you control this Saga.
III — Return all tapped creatures to their owners' hands.

## Confusion in the Ranks
{3}{R}{R} — Enchantment — rare
Whenever an artifact, creature, or enchantment enters, its controller chooses target permanent another player controls that shares a card type with it. Exchange control of those permanents.

## Sage's Nouliths
{1}{U} — Artifact — Equipment — common
Job select (When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it.)
Equipped creature gets +1/+0, has "Whenever this creature attacks, untap target attacking creature," and is a Cleric in addition to its other types.
Hagneia — Equip {3}

## Xenagos, the Reveler
{2}{R}{G} — Legendary Planeswalker — Xenagos — mythic
+1: Add X mana in any combination of {R} and/or {G}, where X is the number of creatures you control.
0: Create a 2/2 red and green Satyr creature token with haste.
−6: Exile the top seven cards of your library. You may put any number of creature and/or land cards from among them onto the battlefield.

## Reliquary Monk
{2}{W} — Creature — Human Monk Cleric — 2/2 — common
When this creature dies, destroy target artifact or enchantment.

## Orim's Thunder
{2}{W} — Instant — common
Kicker {R} (You may pay an additional {R} as you cast this spell.)
Destroy target artifact or enchantment. If this spell was kicked, it deals damage equal to that permanent's mana value to target creature.

## Baron Vladimir Harkonnen
{3}{U}{B}{R} — Legendary Creature — Human Noble — 3/5 — mythic
Whenever an opponent sacrifices a nontoken creature, you draw a card.
{T}, Sacrifice another legendary creature: Target opponent sacrifices a nontoken creature of their choice and loses 3 life.

## Aphetto Dredging
{3}{B} — Sorcery — common
Return up to three target creature cards of the creature type of your choice from your graveyard to your hand.

## Sengir Connoisseur
{3}{B}{B} — Creature — Vampire — 3/3 — uncommon
Flying
Whenever one or more other creatures die, put a +1/+1 counter on this creature. This ability triggers only once each turn.

## Taigam, Ojutai Master
{2}{W}{U} — Legendary Creature — Human Monk — 3/4 — rare
Instant, sorcery, and Dragon spells you control can't be countered.
Whenever you cast an instant or sorcery spell from your hand, if Taigam attacked this turn, that spell gains rebound. (Exile the spell as it resolves. At the beginning of your next upkeep, you may cast that card from exile without paying its mana cost.)

## Maalfeld Twins
{5}{B} — Creature — Zombie — 4/4 — uncommon
When this creature dies, create two 2/2 black Zombie creature tokens.

## Candlekeep Inspiration
{4}{U} — Sorcery — uncommon
Until end of turn, creatures you control have base power and toughness X/X, where X is the number of cards you own in exile and in your graveyard that are instant cards, are sorcery cards, and/or have an Adventure.

## Ultimate Alliance
{W} — Instant — common
Ultimate Alliance deals damage equal to the number of creatures you control to target creature.

## Akki Ember-Keeper
{1}{R} — Enchantment Creature — Goblin Warrior — 2/1 — common
Whenever a nontoken modified creature you control dies, create a 1/1 colorless Spirit creature token. (Equipment, Auras you control, and counters are modifications.)

## Druid's Familiar
{3}{G} — Creature — Bear — 2/2 — uncommon
Soulbond (You may pair this creature with another unpaired creature when either enters. They remain paired for as long as you control both of them.)
As long as this creature is paired with another creature, each of those creatures gets +2/+2.

## Sméagol, Helpful Guide
{1}{B}{G} — Legendary Creature — Halfling Horror — 4/2 — rare
At the beginning of your end step, if a creature died under your control this turn, the Ring tempts you.
Whenever the Ring tempts you, target opponent reveals cards from the top of their library until they reveal a land card. Put that card onto the battlefield tapped under your control and the rest into their graveyard.

## Teval, Arbiter of Virtue
{2}{B}{G}{U} — Legendary Creature — Spirit Dragon — 6/6 — mythic
Flying, lifelink
Spells you cast have delve. (Each card you exile from your graveyard while casting those spells pays for {1}.)
Whenever you cast a spell, you lose life equal to its mana value.

## Green Goblin, Nemesis
{2}{B}{R} — Legendary Creature — Goblin Human Villain — 3/3 — rare
Flying
Whenever you discard a nonland card, put a +1/+1 counter on target Goblin you control.
Whenever you discard a land card, create a tapped Treasure token.

## Buried Alive
{2}{B} — Sorcery — uncommon
Search your library for up to three creature cards, put them into your graveyard, then shuffle.

## Ondu Rising
{1}{W} — Sorcery — uncommon
Whenever a creature attacks this turn, it gains lifelink until end of turn.
Awaken 4—{4}{W} (If you cast this spell for {4}{W}, also put four +1/+1 counters on target land you control and it becomes a 0/0 Elemental creature with haste. It's still a land.)

## Detective's Satchel
{2}{U}{R} — Artifact — uncommon
When this artifact enters, investigate twice. (To investigate, create a Clue token. It's an artifact with "{2}, Sacrifice this token: Draw a card.")
{T}: Create a 1/1 colorless Thopter artifact creature token with flying. Activate only if you've sacrificed an artifact this turn.

## Coming In Hot
{R} — Instant — common
Target creature gets +1/+0 and gains first strike until end of turn. Scry 1. (Look at the top card of your library. You may put that card on the bottom.)

## Ray Fillet, Man Ray
{3}{U} — Legendary Creature — Fish Mutant — 3/3 — uncommon
Flying
When Ray Fillet enters, create a Mutagen token. (It's an artifact with "{1}, {T}, Sacrifice this token: Put a +1/+1 counter on target creature. Activate only as a sorcery.")
{2}, Remove a +1/+1 counter from a creature you control: Draw a card.

## Earthblighter
{1}{B} — Creature — Human Cleric — 1/1 — uncommon
{2}{B}, {T}, Sacrifice a Goblin: Destroy target land.

## Silkguard
{X}{G} — Instant — rare
Put a +1/+1 counter on each of up to X target creatures you control.
Auras, Equipment, and modified creatures you control gain hexproof until end of turn. (Equipment, Auras you control, and counters are modifications.)

## Missy
{3}{U}{B}{R} — Legendary Creature — Time Lord Rogue — 4/5 — rare
Whenever another nonartifact creature dies, return it to the battlefield under your control face down and tapped. It's a 2/2 Cyberman artifact creature.
At the beginning of your end step, each opponent faces a villainous choice — Each artifact creature you control deals 1 damage to that opponent, or you draw a card and chaos ensues.

## Goblin Archaeologist
{1}{R} — Creature — Goblin Artificer — 1/2 — uncommon
{R}, {T}: Flip a coin. If you win the flip, destroy target artifact and untap this creature. If you lose the flip, sacrifice this creature.

## Wave Elemental
{2}{U}{U} — Creature — Elemental — 2/3 — uncommon
{U}, {T}, Sacrifice this creature: Tap up to three target creatures without flying.

## Hithlain Knots
{1}{U} — Instant — common
Tap target creature. Scry 1.
Draw a card.

## Nurgle's Conscription
{4}{B} — Instant — rare
Put target creature card from an opponent's graveyard onto the battlefield tapped under your control, then exile that player's graveyard.

## Slither Blade
{U} — Creature — Snake Rogue — 1/2 — common
This creature can't be blocked.

## Rise and Shine
{1}{U} — Sorcery — rare
Target noncreature artifact you control becomes a 0/0 artifact creature. Put four +1/+1 counters on each artifact that became a creature this way.
Overload {4}{U}{U} (You may cast this spell for its overload cost. If you do, change "target" in its text to "each.")

## Death Mutation
{6}{B}{G} — Sorcery — uncommon
Destroy target nonblack creature. It can't be regenerated. Create X 1/1 green Saproling creature tokens, where X is that creature's mana value.

## Spiritcall Enthusiast // Scrollboost
{2}{W} // {1}{W} — Creature — Cat Cleric // Sorcery — 3/3 — uncommon
Whenever one or more tokens you control enter, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // One or two target creatures each get +2/+2 until end of turn.

## Wine of Blood and Iron
{3} — Artifact — rare
{4}: Target creature gets +X/+0 until end of turn, where X is its power. Sacrifice this artifact at the beginning of the next end step.

## A Killer Among Us
{4}{G} — Enchantment — uncommon
When this enchantment enters, create a 1/1 white Human creature token, a 1/1 blue Merfolk creature token, and a 1/1 red Goblin creature token. Then secretly choose Human, Merfolk, or Goblin.
Sacrifice this enchantment, Reveal the creature type you chose: If target attacking creature token is the chosen type, put three +1/+1 counters on it and it gains deathtouch until end of turn.

## Sarkhan Unbroken
{2}{G}{U}{R} — Legendary Planeswalker — Sarkhan — mythic
+1: Draw a card, then add one mana of any color.
−2: Create a 4/4 red Dragon creature token with flying.
−8: Search your library for any number of Dragon creature cards, put them onto the battlefield, then shuffle.

## Liege of the Tangle
{6}{G}{G} — Creature — Elemental — 8/8 — rare
Trample
Whenever this creature deals combat damage to a player, you may choose any number of target lands you control and put an awakening counter on each of them. Each of those lands is an 8/8 green Elemental creature for as long as it has an awakening counter on it. They're still lands.

## Campus Composer // Aqueous Aria
{3}{U} // {4}{U} — Creature — Merfolk Bard // Sorcery — 3/4 — uncommon
Ward {2}
This creature enters prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.) // Create a 3/3 blue and red Elemental creature token with flying.

## Inferno Titan
{4}{R}{R} — Creature — Giant — 6/6 — mythic
{R}: This creature gets +1/+0 until end of turn.
Whenever this creature enters or attacks, it deals 3 damage divided as you choose among one, two, or three targets.

## Spectral Adversary
{1}{U} — Creature — Spirit — 2/1 — mythic
Flash
Flying
When this creature enters, you may pay {1}{U} any number of times. When you pay this cost one or more times, put that many +1/+1 counters on this creature, then up to that many other target artifacts, creatures, and/or enchantments phase out.

## Asceticism
{3}{G}{G} — Enchantment — rare
Creatures you control have hexproof.
{1}{G}: Regenerate target creature. (The next time it would be destroyed this turn, instead tap it, remove it from combat, and heal all damage on it.)

## Hexgold Slash
{R} — Instant — common
Hexgold Slash deals 2 damage to target creature. If that creature has toxic, Hexgold Slash deals 4 damage to that creature instead.

## Elesh Norn, Mother of Machines
{4}{W} — Legendary Creature — Phyrexian Praetor — 4/7 — mythic
Vigilance
If a permanent entering causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.
Permanents entering don't cause abilities of permanents your opponents control to trigger.

## Ugin, the Ineffable
{6} — Legendary Planeswalker — Ugin — rare
Colorless spells you cast cost {2} less to cast.
+1: Exile the top card of your library face down and look at it. Create a 2/2 colorless Spirit creature token. When that token leaves the battlefield, put the exiled card into your hand.
−3: Destroy target permanent that's one or more colors.

## Delaying Shield
{3}{W} — Enchantment — rare
If damage would be dealt to you, put that many delay counters on this enchantment instead.
At the beginning of your upkeep, remove all delay counters from this enchantment. For each delay counter removed this way, you lose 1 life unless you pay {1}{W}.

## Oxidda Daredevil
{1}{R} — Creature — Goblin Artificer — 2/1 — common
Sacrifice an artifact: This creature gains haste until end of turn.

## Tempest Technique
{3}{W} — Enchantment — Aura — rare
Storm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies. Copies become tokens.)
Enchant creature you control
Enchanted creature gets +1/+1 for each enchantment you control.

## Mark of Sakiko
{1}{G} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature has "Whenever this creature deals combat damage to a player, add that much {G}. Until end of turn, you don't lose this mana as steps and phases end."

## Torgal, A Fine Hound
{1}{G} — Legendary Creature — Wolf — 2/2 — uncommon
Whenever you cast your first Human creature spell each turn, that creature enters with an additional +1/+1 counter on it for each Dog and/or Wolf you control.
{T}: Add one mana of any color.

## Aladdin's Lamp
{10} — Artifact — rare
{X}, {T}: The next time you would draw a card this turn, instead look at the top X cards of your library, put all but one of them on the bottom of your library in a random order, then draw a card. X can't be 0.

## Cleansing
{W}{W}{W} — Sorcery — rare
For each land, destroy that land unless any player pays 1 life.

## Spectral Deluge
{4}{U}{U} — Sorcery — rare
Return each creature your opponents control with toughness X or less to its owner's hand, where X is the number of Islands you control.
Foretell {1}{U}{U} (During your turn, you may pay {2} and exile this card from your hand face down. Cast it on a later turn for its foretell cost.)

## Hornet Cannon
{4} — Artifact — uncommon
{3}, {T}: Create a 1/1 colorless Insect artifact creature token with flying and haste named Hornet. Destroy it at the beginning of the next end step.

## Thornscape Master
{2}{G}{G} — Creature — Human Wizard — 2/2 — rare
{R}{R}, {T}: This creature deals 2 damage to target creature.
{W}{W}, {T}: Target creature gains protection from the color of your choice until end of turn.

## Strength from the Fallen
{1}{G} — Enchantment — uncommon
Constellation — Whenever this enchantment or another enchantment you control enters, target creature gets +X/+X until end of turn, where X is the number of creature cards in your graveyard.

## Pit Spawn
{4}{B}{B}{B} — Creature — Demon — 6/4 — rare
First strike
At the beginning of your upkeep, sacrifice this creature unless you pay {B}{B}.
Whenever this creature deals damage to a creature, exile that creature.

## Bloodborn Scoundrels
{5}{B} — Creature — Vampire Rogue — 4/4 — common
Assist (Another player can pay up to {5} of this spell's cost.)
When this creature enters, target opponent loses 2 life and you gain 2 life.

## Nemesis Mask
{3} — Artifact — Equipment — uncommon
All creatures able to block equipped creature do so.
Equip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)

## Keen Glidemaster
{1}{U} — Creature — Human Soldier — 2/1 — common
{2}{U}: Target creature gains flying until end of turn.

## Cloaked Cadet
{4}{G} — Creature — Human Ranger — 2/4 — uncommon
Training (Whenever this creature attacks with another creature with greater power, put a +1/+1 counter on this creature.)
Whenever one or more +1/+1 counters are put on one or more Humans you control, draw a card. This ability triggers only once each turn.

## Jeskai Banner
{3} — Artifact — common
{T}: Add {U}, {R}, or {W}.
{U}{R}{W}, {T}, Sacrifice this artifact: Draw a card.

## Brown Ouphe
{G} — Creature — Ouphe — 1/1 — uncommon
{1}{G}, {T}: Counter target activated ability from an artifact source. (Mana abilities can't be targeted.)

## Hellfire Mongrel
{2}{R} — Creature — Elemental Dog — 2/2 — uncommon
At the beginning of each opponent's upkeep, if that player has two or fewer cards in hand, this creature deals 2 damage to that player.

## Curator of Destinies
{4}{U}{U} — Creature — Sphinx — 5/5 — rare
This spell can't be countered.
Flying
When this creature enters, look at the top five cards of your library and separate them into a face-down pile and a face-up pile. An opponent chooses one of those piles. Put that pile into your hand and the other into your graveyard.

## Ardbert, Warrior of Darkness
{1}{W}{B} — Legendary Creature — Spirit Warrior — 2/2 — rare
Whenever you cast a white spell, put a +1/+1 counter on each legendary creature you control. They gain vigilance until end of turn.
Whenever you cast a black spell, put a +1/+1 counter on each legendary creature you control. They gain menace until end of turn.

## Pewter Golem
{5} — Artifact Creature — Golem — 4/2 — common
{1}{B}: Regenerate this creature.

## Rhys, the Evermore
{1}{W} — Legendary Creature — Elf Warrior — 2/2 — rare
Flash
When Rhys enters, another target creature you control gains persist until end of turn. (When it dies, if it had no -1/-1 counters on it, return it to the battlefield under its owner's control with a -1/-1 counter on it.)
{W}, {T}: Remove any number of counters from target creature you control. Activate only as a sorcery.

## Feral Instinct
{1}{G} — Instant — common
Target creature gets +1/+1 until end of turn.
Draw a card at the beginning of the next turn's upkeep.

## Karona, False God
{1}{W}{U}{B}{R}{G} — Legendary Creature — Avatar — 5/5 — rare
Haste
At the beginning of each player's upkeep, that player untaps Karona and gains control of it.
Whenever Karona attacks, creatures of the creature type of your choice get +3/+3 until end of turn.

## Mindleech Mass
{5}{U}{B}{B} — Creature — Horror — 6/6 — rare
Trample
Whenever this creature deals combat damage to a player, you may look at that player's hand. If you do, you may cast a spell from among those cards without paying its mana cost.

## Emberwilde Djinn
{2}{R}{R} — Creature — Djinn — 5/4 — rare
Flying
At the beginning of each player's upkeep, that player may pay {R}{R} or 2 life. If the player does, they gain control of this creature.

## Grand Melee
{3}{R} — Enchantment — rare
All creatures attack each combat if able.
All creatures block each combat if able.

## Goblin Gathering
{2}{R} — Sorcery — common
Create a number of 1/1 red Goblin creature tokens equal to two plus the number of cards named Goblin Gathering in your graveyard.

## Lobotomy
{2}{U}{B} — Sorcery — uncommon
Target player reveals their hand, then you choose a card other than a basic land card from it. Search that player's graveyard, hand, and library for all cards with the same name as the chosen card and exile them. Then that player shuffles.

## Grasping Dunes
(no cost) — Land — Desert — uncommon
{T}: Add {C}.
{1}, {T}, Sacrifice this land: Put a -1/-1 counter on target creature. Activate only as a sorcery.

## Krasis Incubation
{2}{G}{U} — Enchantment — Aura — uncommon
Enchant creature
Enchanted creature can't attack or block, and its activated abilities can't be activated.
{1}{G}{U}, Return this Aura to its owner's hand: Put two +1/+1 counters on enchanted creature.

## Profane Memento
{1} — Artifact — uncommon
Whenever a creature card is put into an opponent's graveyard from anywhere, you gain 1 life.

## Rot-Tide Gargantua
{3}{B}{B} — Creature — Zombie Kraken — 5/4 — common
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, each opponent sacrifices a creature of their choice.

## Frozen in Ice
{2}{U} — Enchantment — Aura — common
Enchant creature
When this Aura enters, tap enchanted creature.
Enchanted creature loses all abilities and can't become untapped.

## Vulshok War Boar
{2}{R}{R} — Creature — Boar Beast — 5/5 — uncommon
When this creature enters, sacrifice it unless you sacrifice an artifact.

## Withering Hex
{B} — Enchantment — Aura — uncommon
Enchant creature
Whenever a player cycles a card, put a plague counter on this Aura.
Enchanted creature gets -1/-1 for each plague counter on this Aura.

## Expedited Inheritance
{R}{R} — Enchantment — mythic
Whenever a creature is dealt damage, its controller may exile that many cards from the top of their library. They may play those cards until the end of their next turn.

## U.S.S. Stargazer, Here and There
{3} — Legendary Artifact — Spacecraft — 4/3 — rare
Station (Tap another creature you control: Put charge counters equal to its power on this Spacecraft. Station only as a sorcery. It's an artifact creature at 6+.)
6+ | Flying
Picard Maneuver — Whenever U.S.S. Stargazer attacks, create a tapped and attacking 4/3 colorless Spacecraft Illusion artifact creature token with flying. Exile that token at end of combat.

## Spinewoods Paladin
{4}{G} — Creature — Human Knight — 5/4 — common
Trample
When this creature enters, you gain 3 life.
Plot {3}{G} (You may pay {3}{G} and exile this card from your hand. Cast it as a sorcery on a later turn without paying its mana cost. Plot only as a sorcery.)

## Stonybrook Banneret
{1}{U} — Creature — Merfolk Wizard — 1/1 — common
Islandwalk (This creature can't be blocked as long as defending player controls an Island.)
Merfolk spells and Wizard spells you cast cost {1} less to cast.

## Voidwing Hybrid
{U}{B} — Creature — Phyrexian Bat — 2/1 — uncommon
Flying
Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)
When you proliferate, return this card from your graveyard to your hand.

## Curse of Clinging Webs
{2}{G} — Enchantment — Aura Curse — rare
Enchant player
Whenever a nontoken creature enchanted player controls dies, exile it and you create a 1/2 green Spider creature token with reach.

## Benevolent Blessing
{1}{W} — Enchantment — Aura — common
Flash
Enchant creature
As this Aura enters, choose a color.
Enchanted creature has protection from the chosen color. This effect doesn't remove Auras and Equipment you control that are already attached to it.

## Volcanic Rush
{4}{R} — Instant — common
Attacking creatures get +2/+0 and gain trample until end of turn.

## Jackal Pup
{R} — Creature — Jackal — 2/1 — common
Whenever this creature is dealt damage, it deals that much damage to you.

## Fire Bowman
{R} — Creature — Human Soldier Archer — 1/1 — uncommon
Sacrifice this creature: It deals 1 damage to any target. Activate only during your turn, before attackers are declared.

## Scrabbling Skullcrab
{U} — Creature — Crab Skeleton — 0/3 — uncommon
Eerie — Whenever an enchantment you control enters and whenever you fully unlock a Room, target player mills two cards. (They put the top two cards of their library into their graveyard.)

## Gladehart Cavalry
{5}{G}{G} — Creature — Elf Knight — 6/6 — rare
When this creature enters, support 6. (Put a +1/+1 counter on each of up to six other target creatures.)
Whenever a creature you control with a +1/+1 counter on it dies, you gain 2 life.

## Clandestine Meddler
{2}{B} — Creature — Vampire Rogue — 3/2 — uncommon
When this creature enters, suspect up to one other target creature you control. (A suspected creature has menace and can't block.)
Whenever one or more suspected creatures you control attack, surveil 1. (Look at the top card of your library. You may put it into your graveyard.)

## Deathless Ancient
{4}{B}{B} — Creature — Vampire Knight — 4/4 — uncommon
Flying
Tap three untapped Vampires you control: Return this card from your graveyard to your hand.

## Swan Song
{U} — Instant — rare
Counter target enchantment, instant, or sorcery spell. Its controller creates a 2/2 blue Bird creature token with flying.

## Choking Miasma
{1}{B}{B} — Sorcery — uncommon
Kicker {G} (You may pay an additional {G} as you cast this spell.)
If this spell was kicked, put a +1/+1 counter on a creature you control.
All creatures get -2/-2 until end of turn.

## Hatchery Sliver
{1}{G} — Creature — Sliver — 2/2 — rare
Replicate {1}{G} (When you cast this spell, copy it for each time you paid its replicate cost.)
Each Sliver spell you cast has replicate. The replicate cost is equal to its mana cost. (A copy of a permanent spell becomes a token.)

## Thundertrap Trainer
{1}{U} — Creature — Otter Wizard — 1/2 — rare
Offspring {4} (You may pay an additional {4} as you cast this spell. If you do, when this creature enters, create a 1/1 token copy of it.)
When this creature enters, look at the top four cards of your library. You may reveal a noncreature, nonland card from among them and put it into your hand. Put the rest on the bottom of your library in a random order.

## Dream Devourer
{1}{B} — Creature — Demon Cleric — 0/3 — rare
Each nonland card in your hand without foretell has foretell. Its foretell cost is equal to its mana cost reduced by {2}. (During your turn, you may pay {2} and exile it from your hand face down. Cast it on a later turn for its foretell cost.)
Whenever you foretell a card, this creature gets +2/+0 until end of turn.

## Hide in Plain Sight
{3}{G} — Sorcery — rare
Look at the top five cards of your library, cloak two of them, and put the rest on the bottom of your library in a random order. (To cloak a card, put it onto the battlefield face down as a 2/2 creature with ward {2}. Turn it face up any time for its mana cost if it's a creature card.)

## Earthshaker
{4}{R}{R} — Creature — Spirit — 4/5 — uncommon
Whenever you cast a Spirit or Arcane spell, this creature deals 2 damage to each creature without flying.

## Stoic Angel
{1}{G}{W}{U} — Creature — Angel — 3/4 — rare
Flying, vigilance
Players can't untap more than one creature during their untap steps.

## Pathfinding Axejaw
{3}{G} — Creature — Dinosaur — 4/3 — common
When this creature enters, it explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)

## Radiant Destiny
{2}{W} — Enchantment — rare
Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)
As this enchantment enters, choose a creature type.
Creatures you control of the chosen type get +1/+1. As long as you have the city's blessing, they also have vigilance.

## Soldevi Adnate
{1}{B} — Creature — Human Cleric — 1/2 — common
{T}, Sacrifice a black or artifact creature: Add an amount of {B} equal to the sacrificed creature's mana value.

## Stormplain Detainment
{2}{W} — Enchantment — common
When this enchantment enters, exile target nonland permanent an opponent controls until this enchantment leaves the battlefield.

## Putrid Cyclops
{2}{B} — Creature — Zombie Cyclops — 3/3 — common
When this creature enters, scry 1, then reveal the top card of your library. This creature gets -X/-X until end of turn, where X is that card's mana value. (To scry 1, look at the top card of your library, then you may put that card on the bottom.)

## Twenty-Toed Toad
{3}{U} — Creature — Frog Wizard — 3/3 — rare
Your maximum hand size is twenty.
Whenever you attack with two or more creatures, put a +1/+1 counter on this creature and draw a card.
Whenever this creature attacks, you win the game if there are twenty or more counters on it or you have twenty or more cards in hand.

## Deepwood Legate
{3}{B} — Creature — Shade — 1/1 — uncommon
If an opponent controls a Forest and you control a Swamp, you may cast this spell without paying its mana cost.
{B}: This creature gets +1/+1 until end of turn.

## Hickory Woodlot
(no cost) — Land — common
This land enters tapped with two depletion counters on it.
{T}, Remove a depletion counter from this land: Add {G}{G}. If there are no depletion counters on this land, sacrifice it.

## Return Triumphant
{1}{W} — Sorcery — common
Return target creature card with mana value 3 or less from your graveyard to the battlefield. Create a Young Hero Role token attached to it. (Enchanted creature has "Whenever this creature attacks, if its toughness is 3 or less, put a +1/+1 counter on it." If you put another Role on the creature later, put this one into the graveyard.)

## Hour of Reckoning
{4}{W}{W}{W} — Sorcery — rare
Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.)
Destroy all nontoken creatures.

## Nimble Thopterist
{3}{U} — Creature — Vedalken Artificer — 3/2 — common
When this creature enters, create a 1/1 colorless Thopter artifact creature token with flying.

## Charge the Sanctum
{2}{R/W} — Instant — common
Choose one —
• Creatures you control get +2/+0 until end of turn.
• Target creature gets +2/+0 and gains first strike until end of turn. Put a +1/+1 counter on it.

## Planeswalker's Mirth
{2}{W} — Enchantment — rare
{3}{W}: Target opponent reveals a card at random from their hand. You gain life equal to that card's mana value.

## Sidisi's Faithful
{U} — Creature — Snake Wizard — 0/4 — common
Exploit (When this creature enters, you may sacrifice a creature.)
When this creature exploits a creature, return target creature to its owner's hand.

## Deathcult Rogue
{1}{U/B}{U/B} — Creature — Human Rogue — 2/2 — common
This creature can't be blocked except by Rogues.

## Oppression
{1}{B}{B} — Enchantment — rare
Whenever a player casts a spell, that player discards a card.

## Halvar, God of Battle // Sword of the Realms
{2}{W}{W} — Legendary Creature — God // Legendary Artifact — Equipment — 4/4 — mythic
Creatures you control that are enchanted or equipped have double strike.
At the beginning of each combat, you may attach target Aura or Equipment attached to a creature you control to target creature you control. // Equipped creature gets +2/+0 and has vigilance.
Whenever equipped creature dies, return it to its owner's hand.
Equip {1}{W}

## Soldier On
{2}{W} — Instant — common
Put two +1/+1 counters on target creature. Untap it.

## Scorching Missile
{3}{R} — Sorcery — common
Scorching Missile deals 4 damage to target player or planeswalker.
Flashback {9}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)

## Angelic Sell-Sword
{4}{W} — Creature — Angel Mercenary — 4/4 — rare
Flying, vigilance
Whenever this creature or another nontoken creature you control enters, create a 1/1 red Mercenary creature token with "{T}: Target creature you control gets +1/+0 until end of turn. Activate only as a sorcery."
Whenever this creature attacks, if its power is 6 or greater, draw a card.

## Commit // Memory
{3}{U} // {4}{U}{U} — Instant // Sorcery — rare
Put target spell or nonland permanent into its owner's library second from the top. // Aftermath (Cast this spell only from your graveyard. Then exile it.)
Each player shuffles their hand and graveyard into their library, then draws seven cards.

## Imperious Inkmage
{1}{W}{B} — Creature — Orc Warlock — 3/3 — common
Vigilance
When this creature enters, surveil 2. (Look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)

## Wakestone Gargoyle
{3}{W} — Creature — Gargoyle — 3/4 — rare
Defender, flying
{1}{W}: Creatures you control with defender can attack this turn as though they didn't have defender.

## Gate to the Afterlife
{3} — Artifact — uncommon
Whenever a nontoken creature you control dies, you gain 1 life. Then you may draw a card. If you do, discard a card.
{2}, {T}, Sacrifice this artifact: Search your graveyard, hand, and/or library for a card named God-Pharaoh's Gift and put it onto the battlefield. If you search your library this way, shuffle. Activate only if there are six or more creature cards in your graveyard.

## Shadowborn Demon
{3}{B}{B} — Creature — Demon — 5/6 — mythic
Flying
When this creature enters, destroy target non-Demon creature.
At the beginning of your upkeep, if there are fewer than six creature cards in your graveyard, sacrifice a creature.
